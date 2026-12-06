export const id = 309;
export const ids = [309];
export const modules = {
  43149: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Sh,
      h: () => dq
    });
    const ks = "0.9.4",
      os = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: ks
      };
    var Es = os;
    const Ps = "$early_access_features",
      Os = "$active_feature_flags",
      zs = "$feature_flag_details",
      hs = "$feature_flag_errors",
      ps = "$feature_flag_evaluated_at",
      xs = "$feature_flag_request_id",
      Ds = "$minimal_flag_called_events",
      qs = "$enabled_feature_flags",
      fs = "$stored_group_properties",
      Hs = "$stored_person_properties",
      Ts = "$flag_call_reported",
      Ms = "$flag_call_reported_session_id",
      ws = "$feature_flag_payloads",
      Xs = "$override_feature_flags",
      As = "$override_feature_flag_payloads",
      Ss = "visibilitychange",
      us = "$people_distinct_id",
      ns = "distinct_id",
      vs = "$device_id",
      ls = "$device_model",
      Vs = "__alias",
      Gs = "__cmpns",
      as = "$fbc",
      Fs = "$fbc_persistence",
      Bs = "$fbp",
      bs = "$fbp_persistence",
      cs = "__timers",
      Ks = "$autocapture_disabled_server_side",
      Rs = "$heatmaps_enabled_server_side",
      Ls = "$exception_capture_enabled_server_side",
      gs = "$error_tracking_suppression_rules",
      Us = "$error_tracking_capture_extension_exceptions",
      ys = "$web_vitals_enabled_server_side",
      Ws = "$dead_clicks_enabled_server_side",
      is = "$product_tours_enabled_server_side",
      rs = "$logs_capture_enabled_server_side",
      Zs = "$web_vitals_allowed_metrics",
      Qs = "$session_recording_remote_config",
      Is = "$session_recording_enabled_server_side",
      Ys = "$replay_sample_rate",
      ds = "$replay_override_sampling",
      es = "$replay_override_linked_flag",
      Ns = "$replay_override_url_trigger",
      ms = "$replay_override_event_trigger",
      sC = "$sesid",
      CC = "$session_is_sampled",
      tC = "$session_past_minimum_duration",
      kC = "$session_recording_url_trigger_activated_session",
      oC = "$session_recording_event_trigger_activated_session",
      EC = "$debug_first_full_snapshot_timestamp",
      PC = "$sess_rec_flush_size",
      OC = "$groups",
      zC = "$surveys",
      hC = "$surveys_loaded_at",
      pC = "$surveys_activated",
      xC = "$surveys_activated_session",
      DC = "$surveys_activated_timestamps",
      qC = "ph_product_tours",
      fC = "$product_tours_activated",
      HC = "$product_tours_activated_session",
      TC = "$conversations_widget_session_id",
      MC = "$conversations_ticket_id",
      wC = "$conversations_widget_state",
      XC = "$conversations_user_traits",
      AC = "$user_state",
      SC = "$client_session_props",
      uC = "$capture_rate_limit",
      nC = "$initial_campaign_params",
      vC = "$initial_referrer_info",
      lC = "$initial_person_info",
      VC = "$epp",
      GC = "$posthog_cookieless",
      aC = "$cookieless_mode",
      FC = "$sdk_debug_extensions_init_method",
      BC = "$sdk_debug_extensions_init_time_ms",
      bC = "$sdk_debug_recording_script_not_loaded",
      cC = "$sdk_debug_replay_stale_config",
      KC = "$sdk_debug_replay_event_trigger_status",
      RC = "$sdk_debug_replay_linked_flag_trigger_status",
      LC = "$sdk_debug_replay_matched_recording_trigger_groups",
      gC = "$sdk_debug_replay_pending_trigger_conditions",
      UC = "$sdk_debug_replay_remote_trigger_matching_config",
      yC = "$sdk_debug_replay_trigger_groups_count",
      WC = "$sdk_debug_replay_url_trigger_status",
      iC = "$session_recording_start_reason",
      rC = "PostHog loadExternalDependency extension not found.",
      ZC = "anonymous",
      QC = "identified",
      JC = "identified_only",
      IC = "beforeunload",
      YC = "$pageview",
      dC = "$pageleave",
      eC = "$identify",
      NC = "$groupidentify",
      mC = "u" > typeof window ? window : void 0,
      jC = "u" > typeof globalThis ? globalThis : mC,
      st = null == jC ? void 0 : jC.navigator,
      Ct = null == jC ? void 0 : jC.document,
      tt = null == jC ? void 0 : jC.location,
      kt = null == jC ? void 0 : jC.fetch,
      ot = (null == jC ? void 0 : jC.XMLHttpRequest) && "withCredentials" in new jC.XMLHttpRequest ? jC.XMLHttpRequest : void 0,
      Et = null == jC ? void 0 : jC.AbortController,
      Pt = null == jC ? void 0 : jC.CompressionStream,
      Ot = null == st ? void 0 : st.userAgent,
      zt = "undefined" != typeof globalThis ? globalThis : mC;
    zt && "undefined" == typeof self && (zt.self = zt), zt && "undefined" == typeof File && (zt.File = function() {});
    const ht = null != mC ? mC : {};
    var pt = function(ss) {
        return ss.AnonymousId = "anonymous_id", ss.DistinctId = "distinct_id", ss.Props = "props", ss.EnablePersonProcessing = "enable_person_processing", ss.PersonMode = "person_mode", ss.FeatureFlagDetails = "feature_flag_details", ss.FeatureFlags = "feature_flags", ss.FeatureFlagPayloads = "feature_flag_payloads", ss.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", ss.BootstrapFeatureFlags = "bootstrap_feature_flags", ss.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", ss.OverrideFeatureFlags = "override_feature_flags", ss.Queue = "queue", ss.AiQueue = "ai_queue", ss.AiCaptureQueue = "ai_capture_queue", ss.LogsQueue = "logs_queue", ss.OptedOut = "opted_out", ss.SessionId = "session_id", ss.SessionStartTimestamp = "session_start_timestamp", ss.SessionLastTimestamp = "session_timestamp", ss.PersonProperties = "person_properties", ss.GroupProperties = "group_properties", ss.InstalledAppBuild = "installed_app_build", ss.InstalledAppVersion = "installed_app_version", ss.SessionReplay = "session_replay", ss.PushRegistered = "push_registered", ss.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", ss.SurveyLastSeenDate = "survey_last_seen_date", ss.SurveysInProgress = "surveys_in_progress", ss.SurveysSeen = "surveys_seen", ss.Surveys = "surveys", ss.RemoteConfig = "remote_config", ss.FlagsEndpointWasHit = "flags_endpoint_was_hit", ss.DeviceId = "device_id", ss
      }({}),
      xt = function(ss) {
        return ss.GZipJS = "gzip-js", ss.Base64 = "base64", ss
      }({});
    const Dt = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      qt = ["token"];

    function ft(ss, Cs) {
      return -1 !== ss.indexOf(Cs)
    }
    const Ht = function(ss) {
        return ss.trim()
      },
      Tt = function(ss) {
        return ss.replace(/^\$/, "")
      };

    function Mt(ss) {
      var Cs;
      const ts = [];
      return null !== (Cs = JSON.stringify(ss, (function(ss, Cs) {
        if ("bigint" == typeof Cs) return Cs.toString();
        if ("function" != typeof Cs && "symbol" != typeof Cs) {
          if (Cs instanceof Error) return {
            name: Cs.name,
            message: Cs.message,
            stack: Cs.stack
          };
          if (Cs && "object" == typeof Cs) {
            for (; ts.length > 0 && ts[ts.length - 1] !== this;) ts.pop();
            if (ts.includes(Cs)) return "[Circular]";
            ts.push(Cs)
          }
          return Cs
        }
      }))) && void 0 !== Cs ? Cs : "null"
    }
    const wt = Object.prototype,
      Xt = wt.hasOwnProperty,
      At = wt.toString,
      St = Array.isArray || function(ss) {
        return "[object Array]" === At.call(ss)
      },
      ut = ss => "function" == typeof ss,
      nt = ss => ss === Object(ss) && !St(ss),
      vt = ss => {
        if (nt(ss)) {
          for (const Cs in ss)
            if (Xt.call(ss, Cs)) return !1;
          return !0
        }
        return !1
      },
      lt = ss => void 0 === ss,
      Vt = ss => "[object String]" == At.call(ss),
      Gt = ss => Vt(ss) && 0 === ss.trim().length,
      Ft = ss => null === ss,
      Bt = ss => lt(ss) || Ft(ss),
      bt = ss => "[object Number]" == At.call(ss) && ss == ss,
      ct = ss => bt(ss) && ss > 0,
      Kt = ss => "[object Boolean]" === At.call(ss),
      Rt = ss => ft(Dt, ss),
      Lt = ss => ft(qt, ss);

    function gt(ss) {
      return null === ss || "object" != typeof ss
    }

    function Ut(ss, Cs) {
      return {}.toString.call(ss) === `[object ${Cs}]`
    }

    function yt(ss) {
      switch ({}.toString.call(ss)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return it(ss, Error)
      }
    }

    function Wt(ss) {
      return "u" > typeof Event && it(ss, Event)
    }

    function it(ss, Cs) {
      try {
        return ss instanceof Cs
      } catch (ss) {
        return !1
      }
    }
    const rt = [!0, "true", 1, "1", "yes"],
      Zt = ss => ft(rt, ss),
      Qt = [!1, "false", 0, "0", "no"];

    function Jt(ss, Cs, ts, ks, os, Es, Ps) {
      try {
        var Os = ss[Es](Ps),
          zs = Os.value
      } catch (ss) {
        return void ts(ss)
      }
      Os.done ? Cs(zs) : Promise.resolve(zs).then(ks, os)
    }

    function It(ss) {
      return function() {
        var Cs = this,
          ts = arguments;
        return new Promise((function(ks, os) {
          var Es = ss.apply(Cs, ts);

          function Ps(ss) {
            Jt(Es, ks, os, Ps, Os, "next", ss)
          }

          function Os(ss) {
            Jt(Es, ks, os, Ps, Os, "throw", ss)
          }
          Ps(void 0)
        }))
      }
    }
    const Yt = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      dt = new Map,
      et = function(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!ss) return !1;
        const ts = function(ss, Cs) {
            let ts = "";
            for (let ks = 0; Cs.length > ks; ks++) {
              const ss = Cs[ks];
              ts += ss.length + ":" + ss
            }
            return ss.length + ":" + ss + "|" + Cs.length + ":" + ts
          }(ss, Cs),
          ks = dt.get(ts);
        if (void 0 !== ks) return ks;
        const os = ss.toLowerCase(),
          Es = Yt.concat(Cs).some((ss => -1 !== os.indexOf(ss.toLowerCase())));
        return 256 > dt.size || dt.clear(), dt.set(ts, Es), Es
      };

    function Nt(ss, Cs, ts, ks, os) {
      return Cs > ts && (ks.warn("min cannot be greater than max."), Cs = ts), bt(ss) ? ss > ts ? (ks.warn(" cannot be  greater than max: " + ts + ". Using max value instead."), ts) : Cs > ss ? (ks.warn(" cannot be less than min: " + Cs + ". Using min value instead."), Cs) : ss : (ks.warn(" must be a number. using max or fallback. max: " + ts + ", fallback: " + os), Nt(null != os ? os : ts, Cs, ts, ks))
    }
    var mt = class {
      constructor(ss) {
        this._buckets = {}, this._onBucketRateLimited = ss._onBucketRateLimited, this._bucketSize = Nt(ss.bucketSize, 0, 100, ss._logger), this._refillRate = Nt(ss.refillRate, 0, this._bucketSize, ss._logger), this._refillInterval = Nt(ss.refillInterval, 0, 864e5, ss._logger)
      }
      _applyRefill(ss, Cs) {
        const ts = Math.floor((Cs - ss.lastAccess) / this._refillInterval);
        ts > 0 && (ss.tokens = Math.min(ss.tokens + ts * this._refillRate, this._bucketSize), ss.lastAccess = ss.lastAccess + ts * this._refillInterval)
      }
      consumeRateLimit(ss) {
        var Cs;
        const ts = Date.now(),
          ks = String(ss);
        let os = this._buckets[ks];
        return os ? this._applyRefill(os, ts) : (os = {
          tokens: this._bucketSize,
          lastAccess: ts
        }, this._buckets[ks] = os), 0 === os.tokens || (os.tokens--, 0 === os.tokens && (null === (Cs = this._onBucketRateLimited) || void 0 === Cs || Cs.call(this, ss)), 0 === os.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const jt = "Mobile",
      sk = "Android",
      Ck = "Tablet",
      tk = "Android Tablet",
      kk = "iPad",
      Ek = "Apple Watch",
      Pk = "Safari",
      Ok = "BlackBerry",
      zk = "Samsung Internet",
      hk = "Chrome",
      pk = "Chrome iOS",
      xk = "Internet Explorer",
      Dk = "Internet Explorer Mobile",
      qk = "Opera",
      fk = "Microsoft Edge",
      Hk = "Firefox",
      Tk = "Firefox iOS",
      Mk = "Nintendo",
      wk = "PlayStation",
      Xk = "Xbox",
      Ak = "Android Mobile",
      Sk = "Mobile Safari",
      uk = "Windows",
      nk = "Windows Phone",
      vk = "Nokia",
      lk = "Ouya",
      Vk = "Generic " + jt.toLowerCase(),
      Gk = "Generic " + Ck.toLowerCase(),
      ak = "Konqueror",
      Fk = "Oculus Browser",
      Bk = "Vivaldi",
      bk = "Yandex",
      ck = "Whale",
      Kk = "DuckDuckGo",
      Rk = "Pale Moon",
      Lk = "Waterfox",
      gk = "Brave",
      Uk = "Claude",
      yk = "Codex",
      Wk = "ChatGPT",
      ik = "Google Search App",
      rk = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      Zk = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      Qk = new RegExp(Xk, "i"),
      Jk = new RegExp("PlayStation \\w+", "i"),
      Ik = new RegExp("Nintendo \\w+", "i"),
      Yk = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      dk = {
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
      ek = function(ss, Cs, ts, ks) {
        Cs = Cs || "";
        const os = function(ss) {
          return (null == ss ? void 0 : ss.brave) ? gk : null
        }(ts);
        return os || ((null == ks ? void 0 : ks.detectGoogleSearchApp) && ft(ss, "GSA/") ? ik : ft(ss, " OPR/") && ft(ss, "Mini") ? "Opera Mini" : ft(ss, " OPR/") ? qk : Yk.test(ss) ? Ok : ft(ss, "IEMobile") || ft(ss, "WPDesktop") ? Dk : ft(ss, "OculusBrowser") ? Fk : ft(ss, "SamsungBrowser") ? zk : ft(ss, "Edge") || ft(ss, "Edg/") ? fk : ft(ss, "Vivaldi/") ? Bk : ft(ss, "YaBrowser/") ? bk : ft(ss, "Whale/") ? ck : ft(ss, "DuckDuckGo/") || ft(ss, "Ddg/") ? Kk : ft(ss, "Claude/") ? Uk : ft(ss, "Codex/") ? yk : ft(ss, "ChatGPT/") ? Wk : ft(ss, "FBIOS") ? "Facebook Mobile" : ft(ss, "UCWEB") || ft(ss, "UCBrowser") ? "UC Browser" : ft(ss, "CriOS") ? pk : ft(ss, "CrMo") || ft(ss, hk) ? hk : ft(ss, sk) && ft(ss, Pk) ? Ak : ft(ss, "FxiOS") ? Tk : ft(ss.toLowerCase(), ak.toLowerCase()) ? ak : ft(ss, "Brave/") ? gk : ((ss, Cs) => Cs && ft(Cs, "Apple") || function(ss) {
          return ft(ss, Pk) && !ft(ss, hk) && !ft(ss, sk)
        }(ss))(ss, Cs) ? ft(ss, jt) ? Sk : Pk : ft(ss, "PaleMoon/") ? Rk : ft(ss, "Waterfox/") ? Lk : ft(ss, Hk) ? Hk : ft(ss, "MSIE") || ft(ss, "Trident/") ? xk : ft(ss, "Gecko") ? Hk : "")
      },
      Nk = {
        [Dk]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [fk]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [hk]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [pk]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [Pk]: [rk],
        [Sk]: [rk],
        [qk]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [Hk]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [Tk]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [ak]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [Ok]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), rk],
        [Ak]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [zk]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [Fk]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [Bk]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [bk]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [ck]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [gk]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [Uk]: [Zk],
        [yk]: [Zk],
        [Wk]: [Zk],
        [Kk]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [Rk]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [Lk]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [ik]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [xk]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      mk = function(ss, Cs, ts, ks) {
        const os = ek(ss, Cs, ts, ks),
          Es = Nk[os];
        if (lt(Es)) return null;
        for (let Ps = 0; Es.length > Ps; Ps++) {
          const Cs = ss.match(Es[Ps]);
          if (Cs) return parseFloat(Cs[Cs.length - 2])
        }
        return null
      },
      jk = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), ss => [Xk, ss && ss[1] || ""]],
        [new RegExp(Mk, "i"), [Mk, ""]],
        [new RegExp(wk, "i"), [wk, ""]],
        [Yk, [Ok, ""]],
        [new RegExp(uk, "i"), (ss, Cs) => {
          if (/Phone/.test(Cs) || /WPDesktop/.test(Cs)) return [nk, ""];
          if (new RegExp(jt).test(Cs) && !/IEMobile\b/.test(Cs)) return ["Windows Mobile", ""];
          const ts = /Windows NT ([0-9.]+)/i.exec(Cs);
          if (ts && ts[1]) {
            let ss = dk[ts[1]] || "";
            return /arm/i.test(Cs) && (ss = "RT"), [uk, ss]
          }
          return [uk, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, ss => ss && ss[3] ? ["iOS", [ss[3], ss[4], ss[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, ss => {
          let Cs = "";
          return ss && ss.length >= 3 && (Cs = lt(ss[2]) ? ss[3] : ss[2]), ["watchOS", Cs]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), ss => ss && ss[2] ? [sk, [ss[2], ss[3], ss[4] || "0"].join(".")] : [sk, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, ss => {
          const Cs = ["Mac OS X", ""];
          return ss && ss[1] && (Cs[1] = [ss[1], ss[2], ss[3] || "0"].join(".")), Cs
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      so = function(ss) {
        for (let Cs = 0; jk.length > Cs; Cs++) {
          const [ts, ks] = jk[Cs], os = ts.exec(ss), Es = os && (ut(ks) ? ks(os, ss) : ks);
          if (Es) return Es
        }
        return ["", ""]
      },
      Co = function(ss) {
        return Ik.test(ss) ? Mk : Jk.test(ss) ? wk : Qk.test(ss) ? Xk : new RegExp(lk, "i").test(ss) ? lk : new RegExp("(Windows Phone|WPDesktop)", "i").test(ss) ? nk : /iPad/.test(ss) ? kk : /iPod/.test(ss) ? "iPod Touch" : /iPhone/.test(ss) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(ss) ? Ek : Yk.test(ss) ? Ok : /(kobo)\s(ereader|touch)/i.test(ss) ? "Kobo" : new RegExp(vk, "i").test(ss) ? vk : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(ss) || /(kf[a-z]+)( bui|\)).+silk\//i.test(ss) ? "Kindle Fire" : /(Android|ZTE)/i.test(ss) ? new RegExp(jt).test(ss) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(ss) || /pixel[\daxl ]{1,6}/i.test(ss) && !/pixel c/i.test(ss) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(ss) || /lmy47v/i.test(ss) && !/QTAQZ3/i.test(ss) ? sk : tk : new RegExp("(pda|Mobile)", "i").test(ss) ? Vk : new RegExp(Ck, "i").test(ss) && !new RegExp("Tablet pc", "i").test(ss) ? Gk : ""
      },
      to = function(ss, Cs) {
        var ts;
        const ks = Co(ss);
        return ks === kk || ks === tk || "Kobo" === ks || "Kindle Fire" === ks || ks === Gk ? Ck : ks === Mk || ks === Xk || ks === wk || ks === lk ? "Console" : ks === Ek ? "Wearable" : ks ? jt : "Android" === (null == Cs ? void 0 : Cs.userAgentDataPlatform) && (null !== (ts = null == Cs ? void 0 : Cs.maxTouchPoints) && void 0 !== ts ? ts : 0) > 0 ? 600 > Math.min(null !== (os = null == Cs ? void 0 : Cs.screenWidth) && void 0 !== os ? os : 0, null !== (Es = null == Cs ? void 0 : Cs.screenHeight) && void 0 !== Es ? Es : 0) / (null !== (Ps = null == Cs ? void 0 : Cs.devicePixelRatio) && void 0 !== Ps ? Ps : 1) ? jt : Ck : "Desktop";
        var os, Es, Ps
      },
      ko = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      oo = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", ko],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", ko],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", ko],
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
      Eo = "[Truncated]",
      Po = "[Unserializable]";

    function Oo(ss) {
      let Cs = "";
      for (let ts = 0; ss.length > ts; ts++) {
        const ks = ss.charCodeAt(ts);
        if (55296 > ks || ks > 56319) Cs += 56320 > ks || ks > 57343 ? ss[ts] : "\ufffd";
        else {
          const ks = ss.charCodeAt(ts + 1);
          56320 > ks || ks > 57343 ? Cs += "\ufffd" : (Cs += ss[ts] + ss[ts + 1], ts++)
        }
      }
      return Cs
    }

    function zo(ss, Cs) {
      if (!Cs) return ss;
      let ts = [];
      try {
        ts = Object.keys(Cs)
      } catch (ss) {
        ts = []
      }
      for (const ks of ts) {
        let ts;
        try {
          ts = Cs[ks]
        } catch (ss) {
          ts = Po
        }
        Object.defineProperty(ss, ks, {
          value: ts,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return ss
    }
    Date, Date;
    const ho = 3e5;
    var po = class {
      record(ss) {
        if ("too-large" === ss.kind) return;
        if ("retry-later" !== ss.kind) return void this.reset();
        if (!ss.retryAfterMs) return;
        const Cs = this.isOpen(),
          ts = Date.now(),
          ks = Math.min(ss.retryAfterMs, ho);
        if (!Cs) return this._installedAt = ts, void(this._until = ts + ks);
        this._until = Math.max(this._until, Math.min(ts + ks, this._installedAt + ho))
      }
      remainingMs() {
        const ss = Date.now();
        if (this._installedAt - 5e3 > ss) return this.reset(), 0;
        const Cs = Math.min(ho, Math.max(0, this._until - ss));
        return 0 === Cs && this.reset(), Cs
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
    const xo = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function Do(ss, Cs) {
      return "string" == typeof(ts = ss) && xo.test(ts) ? ss : Cs();
      var ts
    }

    function qo(ss, Cs) {
      const ts = new Error(Cs);
      try {
        Object.defineProperty(ts, "name", {
          value: ss,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (ss) {}
      return ts
    }

    function fo(ss) {
      return ss ? ss.split("#")[0] : ss
    }

    function Ho(ss) {
      try {
        return ss()
      } catch (ss) {
        return
      }
    }

    function To(ss, Cs) {
      const ts = setTimeout(ss, Cs);
      return null != ts && ts.unref && (null == ts || ts.unref()), ts
    }

    function Mo(ss, Cs, ts) {
      return wo.apply(this, arguments)
    }

    function wo() {
      return (wo = It((function*(ss, Cs, ts) {
        let ks;
        try {
          return yield Promise.race([ss, new Promise(((ss, os) => {
            ks = To((() => {
              try {
                null == ts || ts(), ss()
              } catch (ss) {
                os(ss)
              }
            }), Cs)
          }))])
        } finally {
          clearTimeout(ks)
        }
      }))).apply(this, arguments)
    }

    function Xo(ss) {
      return Xo = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Xo(ss)
    }

    function Ao(ss, Cs, ts) {
      return (Cs = function(ss) {
        var Cs = function(ss) {
          if ("object" != Xo(ss) || !ss) return ss;
          var Cs = ss[Symbol.toPrimitive];
          if (void 0 !== Cs) {
            var ts = Cs.call(ss, "string");
            if ("object" != Xo(ts)) return ts;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(ss)
        }(ss);
        return "symbol" == Xo(Cs) ? Cs : Cs + ""
      }(Cs)) in ss ? Object.defineProperty(ss, Cs, {
        value: ts,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Cs] = ts, ss
    }

    function So(ss, Cs) {
      var ts = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var ks = Object.getOwnPropertySymbols(ss);
        Cs && (ks = ks.filter((function(Cs) {
          return Object.getOwnPropertyDescriptor(ss, Cs).enumerable
        }))), ts.push.apply(ts, ks)
      }
      return ts
    }

    function uo(ss) {
      for (var Cs = 1; arguments.length > Cs; Cs++) {
        var ts = null != arguments[Cs] ? arguments[Cs] : {};
        Cs % 2 ? So(Object(ts), !0).forEach((function(Cs) {
          Ao(ss, Cs, ts[Cs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(ts)) : So(Object(ts)).forEach((function(Cs) {
          Object.defineProperty(ss, Cs, Object.getOwnPropertyDescriptor(ts, Cs))
        }))
      }
      return ss
    }
    let no, vo, Vo, Go;

    function ao(ss) {
      var Cs;
      const ts = globalThis._posthogChunkIds,
        ks = globalThis._debugIds;
      if (!ts && !ks) return;
      const os = ts ? Object.keys(ts) : [],
        Es = ks ? Object.keys(ks) : [];
      if (Go && Fo(ts, os, vo) && Fo(ks, Es, Vo)) return Go;
      vo = ts ? uo({}, ts) : void 0, Vo = ks ? uo({}, ks) : void 0, Go = {}, null !== (Cs = no) && void 0 !== Cs || (no = {});
      const Ps = (Cs, ts) => {
        for (const os of Cs) {
          const Cs = ts[os];
          if (!Cs) continue;
          const Es = null == no ? void 0 : no[os];
          if (Es) {
            Go[Es] = Cs;
            continue
          }
          const Ps = ss(os);
          for (let ss = Ps.length - 1; ss >= 0; ss--) {
            var ks;
            const ts = null === (ks = Ps[ss]) || void 0 === ks ? void 0 : ks.filename;
            if (ts) {
              Go[ts] = Cs, no[os] = ts;
              break
            }
          }
        }
      };
      return ks && Ps(Es, ks), ts && Ps(os, ts), Go
    }

    function Fo(ss, Cs, ts) {
      return ss && ts ? Cs.length === Object.keys(ts).length && Cs.every((Cs => ss[Cs] === ts[Cs])) : ss === ts
    }
    var Bo = class {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = ss, this.stackParser = Cs, this.modifiers = ts
      }
      buildFromUnknown(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const ts = Cs && Cs.mechanism || {
            handled: !0,
            type: "generic"
          },
          ks = this.buildCoercingContext(ts, Cs, 0).apply(ss),
          os = this.buildParsingContext(Cs),
          Es = this.parseStacktrace(ks, os);
        return {
          $exception_list: this.convertToExceptionList(Es, ts),
          $exception_level: "error"
        }
      }
      modifyFrames(ss) {
        var Cs = this;
        return It((function*() {
          for (const ts of ss) ts.stacktrace && ts.stacktrace.frames && St(ts.stacktrace.frames) && (ts.stacktrace.frames = yield Cs.applyModifiers(ts.stacktrace.frames));
          return ss
        }))()
      }
      coerceFallback(ss) {
        var Cs;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (Cs = ss.syntheticException) || void 0 === Cs ? void 0 : Cs.stack,
          synthetic: !0
        }
      }
      parseStacktrace(ss, Cs) {
        var ts;
        let ks, os;
        if (null != ss.cause && (ks = this.parseStacktrace(ss.cause, Cs)), "" != ss.stack && null != ss.stack) try {
          os = this.applyChunkIds(this.stackParser(ss.stack, ss.synthetic ? Cs.skipFirstLines : 0), Cs.chunkIdMap)
        } catch (ss) {}
        return uo(uo({}, ss), {}, {
          cause: ks,
          stack: os,
          errors: null === (ts = ss.errors) || void 0 === ts ? void 0 : ts.map((ss => this.parseStacktrace(ss, Cs)))
        })
      }
      applyChunkIds(ss, Cs) {
        return ss.map((ss => (ss.filename && Cs && (ss.chunk_id = Cs[ss.filename]), ss)))
      }
      applyCoercers(ss, Cs) {
        for (const ts of this.coercers)
          if (ts.match(ss)) return ts.coerce(ss, Cs);
        return this.coerceFallback(Cs)
      }
      applyModifiers(ss) {
        var Cs = this;
        return It((function*() {
          let ts = ss;
          for (const ss of Cs.modifiers) ts = yield ss(ts);
          return ts
        }))()
      }
      convertToExceptionList(ss, Cs) {
        const ts = [],
          ks = (ss, os, Es) => {
            var Ps;
            const Os = ts.length,
              zs = void 0 === os ? uo(uo({
                type: "string" == typeof Cs.type && Cs.type.length > 0 ? Cs.type : "generic"
              }, "boolean" == typeof Cs.handled ? {
                handled: Cs.handled
              } : void 0 === Cs.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof Cs.synthetic ? Cs.synthetic : ss.synthetic,
                exception_id: Os
              }) : {
                type: "chained",
                source: Es,
                synthetic: ss.synthetic,
                exception_id: Os,
                parent_id: os
              },
              hs = {
                type: ss.type,
                value: ss.value,
                mechanism: zs
              };
            ss.stack && (hs.stacktrace = {
              type: "raw",
              frames: ss.stack
            }), ts.push(hs), ss.cause && ks(ss.cause, Os, "cause");
            for (const Cs of null !== (Ps = ss.errors) && void 0 !== Ps ? Ps : []) ks(Cs, Os, "member")
          };
        return ks(ss), ts
      }
      buildParsingContext(ss) {
        var Cs;
        return {
          chunkIdMap: ao(this.stackParser),
          skipFirstLines: null !== (Cs = ss.skipFirstLines) && void 0 !== Cs ? Cs : 1
        }
      }
      getAggregateErrors(ss) {
        try {
          if (yt(ss)) {
            let ts = Object.getPrototypeOf(ss);
            for (let ks = 0; ts && 100 > ks; ks++) {
              var Cs;
              const ks = null === (Cs = Object.getOwnPropertyDescriptor(ts, "constructor")) || void 0 === Cs ? void 0 : Cs.value;
              if ("function" == typeof ks && "AggregateError" === ks.name) {
                const Cs = ss.errors;
                return St(Cs) ? Cs : void 0
              }
              ts = Object.getPrototypeOf(ts)
            }
          }
        } catch (ss) {}
      }
      buildCoercingContext(ss, Cs) {
        var ts = this;
        let ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          os = 0,
          Es = 0,
          Ps = !1;
        const Os = new Set,
          zs = [],
          hs = {},
          ps = function(ss, Cs) {
            let ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const ps = xs(Cs, ks),
              Ds = ps.apply;
            if (ps.apply = Cs => {
                zs.push(ss);
                try {
                  return Ds(Cs)
                } finally {
                  zs.pop()
                }
              }, ks > 4 || ks > 0 && -1 !== zs.indexOf(ss)) return ts.coerceFallback(ps);
            const qs = "object" == typeof ss && null !== ss || "function" == typeof ss;
            if (0 === ks && os >= 50 || qs && Os.has(ss)) return;
            qs && Os.add(ss), 0 === ks && os++;
            const fs = ts.getAggregateErrors(ss);
            let Hs, Ts;
            Ps || (Ps = !!fs);
            try {
              if (Hs = ts.applyCoercers(ss, ps), !Hs) throw hs
            } catch (ss) {
              if (ss === hs) return void(0 === ks && os--);
              if (!Ps) throw ss;
              Hs = ts.coerceFallback(ps)
            }
            if (!fs || os >= 50) return Hs;
            try {
              Ts = fs.length
            } catch (ss) {
              return Hs
            }
            if (!Number.isInteger(Ts) || 0 > Ts || Ts > 4294967295) return Hs;
            const Ms = [];
            for (let Ps = 0; 50 > os && 1e3 > Es && Ts > Ps; Ps++) {
              let ks;
              Es++;
              try {
                ks = ps.next(fs[Ps])
              } catch (ss) {
                os++, ks = ts.coerceFallback(xs(Cs + 1))
              }
              ks && Ms.push(ks)
            }
            return uo(uo({}, Hs), {}, {
              errors: Ms
            })
          },
          xs = function(ts) {
            let ks = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return uo(uo({}, Cs), {}, {
              syntheticException: 0 == ts ? Cs.syntheticException : void 0,
              mechanism: 0 == ts ? ss : {},
              apply(ss) {
                const Cs = ps(ss, ts, ks + 1);
                if (!Cs) throw hs;
                return Cs
              },
              next: ss => ps(ss, ts + 1)
            })
          },
          Ds = xs(ks);
        return uo(uo({}, Ds), {}, {
          apply: ss => {
            var Cs;
            return null !== (Cs = ps(ss, ks)) && void 0 !== Cs ? Cs : this.coerceFallback(Ds)
          }
        })
      }
    };
    const bo = /^([a-z][a-z0-9.+-]+):/i,
      co = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function Ko(ss) {
      if (!ss || "<anonymous>" === ss) return !1;
      const Cs = bo.exec(ss);
      return !Cs || co.includes(Cs[1].toLowerCase())
    }

    function Ro(ss, Cs, ts, ks, os) {
      const Es = {
        platform: ss,
        filename: Cs,
        function: "<anonymous>" === ts ? "?" : ts,
        in_app: Ko(Cs)
      };
      return lt(ks) || (Es.lineno = ks), lt(os) || (Es.colno = os), Es
    }
    const Lo = (ss, Cs) => {
        const ts = -1 !== ss.indexOf("safari-extension"),
          ks = -1 !== ss.indexOf("safari-web-extension");
        return ts || ks ? [-1 !== ss.indexOf("@") ? ss.split("@")[0] : "?", ts ? `safari-extension:${Cs}` : `safari-web-extension:${Cs}`] : [ss, Cs]
      },
      go = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      Uo = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      yo = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      Wo = (ss, Cs) => {
        const ts = go.exec(ss);
        if (ts) {
          const [, ss, ks, os] = ts;
          return Ro(Cs, ss, "?", +ks, +os)
        }
        const ks = Uo.exec(ss);
        if (ks) {
          if (ks[2] && 0 === ks[2].indexOf("eval")) {
            const ss = yo.exec(ks[2]);
            ss && (ks[2] = ss[1], ks[3] = ss[2], ks[4] = ss[3])
          }
          const [ss, ts] = Lo(ks[1] || "?", ks[2]);
          return Ro(Cs, ts, ss, ks[3] ? +ks[3] : void 0, ks[4] ? +ks[4] : void 0)
        }
      },
      io = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      ro = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      Zo = (ss, Cs) => {
        const ts = io.exec(ss);
        if (ts) {
          if (ts[3] && ts[3].indexOf(" > eval") > -1) {
            const ss = ro.exec(ts[3]);
            ss && (ts[1] = ts[1] || "eval", ts[3] = ss[1], ts[4] = ss[2], ts[5] = "")
          }
          let ss = ts[3],
            ks = ts[1] || "?";
          return [ks, ss] = Lo(ks, ss), Ro(Cs, ss, ks, ts[4] ? +ts[4] : void 0, ts[5] ? +ts[5] : void 0)
        }
      },
      Qo = /\(error: (.*)\)/;

    function Jo(ss, Cs) {
      return ss.filename === Cs.filename && ss.function === Cs.function && ss.module === Cs.module && ss.lineno === Cs.lineno && ss.colno === Cs.colno
    }

    function Io(ss) {
      for (let Cs = 1; 10 >= Cs; Cs++) {
        const ts = ss.length - 2 * Cs;
        if (0 > ts) break;
        let ks = !0;
        for (let os = 0; Cs > os; os++)
          if (!Jo(ss[ts + os], ss[ts + Cs + os])) {
            ks = !1;
            break
          } if (ks) {
          for (let ks = 0; Cs > ks; ks++) ss[ts + ks] = ss[ts + Cs + ks];
          return ss.length = ts + Cs, {
            start: ts,
            length: Cs
          }
        }
      }
    }

    function Yo(ss, Cs) {
      const ts = Cs.start + Cs.length,
        ks = No(ss, Cs);
      ks && ss.splice(ts + ks === ss.length ? ts : Cs.start, ks)
    }

    function eo(ss, Cs) {
      let ts = Cs.start;
      for (; ts > 0 && Jo(ss[ts - 1], ss[ts - 1 + Cs.length]);) ts--;
      return Cs.start - ts
    }

    function No(ss, Cs) {
      const ts = Cs.start + Cs.length;
      let ks = ts;
      for (; ss.length > ks && Jo(ss[ks], ss[ks - Cs.length]);) ks++;
      return ks - ts
    }

    function mo(ss, Cs) {
      const ts = Cs[0];
      let ks = ss.length - (ts ? eo(ss, ts) : 0);
      for (const os of Cs) ks -= No(ss, os);
      return ks
    }

    function jo(ss, Cs, ts) {
      for (let ks = 0; ss.length > ks; ks++) {
        const os = ss[(Cs + ks) % ss.length],
          Es = ss[(ts + ks) % ss.length];
        if (os !== Es) return Es > os
      }
      return !1
    }
    var sE = class {
        match(ss) {
          return this.isDOMException(ss) || this.isDOMError(ss)
        }
        coerce(ss, Cs) {
          const ts = Vt(ss.stack);
          return {
            type: this.getType(ss),
            value: this.getValue(ss),
            stack: ts ? ss.stack : void 0,
            cause: ss.cause ? Cs.next(ss.cause) : void 0,
            synthetic: !1
          }
        }
        getType(ss) {
          return this.isDOMError(ss) ? "DOMError" : "DOMException"
        }
        getValue(ss) {
          const Cs = ss.name || (this.isDOMError(ss) ? "DOMError" : "DOMException");
          return ss.message ? `${Cs}: ${ss.message}` : Cs
        }
        isDOMException(ss) {
          return Ut(ss, "DOMException")
        }
        isDOMError(ss) {
          return Ut(ss, "DOMError")
        }
      },
      CE = class {
        match(ss) {
          return yt(ss)
        }
        coerce(ss, Cs) {
          var ts;
          const ks = this.getStack(ss),
            os = void 0 === ks ? null === (ts = Cs.syntheticException) || void 0 === ts ? void 0 : ts.stack : void 0,
            Es = !!os;
          return {
            type: this.getType(ss),
            value: this.getMessage(ss, Cs),
            stack: null != ks ? ks : os,
            cause: ss.cause ? Cs.next(ss.cause) : void 0,
            synthetic: Es
          }
        }
        getType(ss) {
          return ss.name || ss.constructor.name
        }
        getMessage(ss, Cs) {
          const ts = ss.message;
          return String(ts.error && "string" == typeof ts.error.message ? ts.error.message : ts)
        }
        getStack(ss) {
          try {
            const Cs = ss.stacktrace;
            if ("string" == typeof Cs && Cs.length > 0) return Cs;
            const ts = ss.stack;
            return "string" == typeof ts && ts.length > 0 ? ts : void 0
          } catch (ss) {
            return
          }
        }
      },
      tE = class {
        match(ss) {
          return !!Ut(ss, "ErrorEvent") && (null != ss.error || this._hasUsableMessage(ss))
        }
        coerce(ss, Cs) {
          var ts;
          if (null != ss.error) return Cs.apply(ss.error);
          const ks = Cs.apply(ss.message);
          return uo(uo({}, ks), {}, {
            stack: null !== (ts = this._buildLocationStack(ss)) && void 0 !== ts ? ts : ks.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(ss) {
          return Vt(ss.message) && ss.message.length > 0
        }
        _buildLocationStack(ss) {
          var Cs, ts;
          const ks = ss,
            os = null !== (Cs = ks.lineno) && void 0 !== Cs ? Cs : 0,
            Es = null !== (ts = ks.colno) && void 0 !== ts ? ts : 0;
          if (Vt(ks.filename) && 0 !== ks.filename.length && 0 !== os) return `Error\n    at ${ks.filename}:${os}:${Es}`
        }
      };
    const kE = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var oE = class {
      match(ss) {
        return "string" == typeof ss
      }
      coerce(ss, Cs) {
        var ts;
        const [ks, os] = this.getInfos(ss);
        return {
          type: null != ks ? ks : "Error",
          value: null != os ? os : ss,
          stack: null === (ts = Cs.syntheticException) || void 0 === ts ? void 0 : ts.stack,
          synthetic: !0
        }
      }
      getInfos(ss) {
        let Cs = "Error",
          ts = ss;
        const ks = ss.match(kE);
        return ks && (Cs = ks[1], ts = ks[2]), [Cs, ts]
      }
    };
    const EE = ["fatal", "error", "warning", "log", "info", "debug"];

    function PE(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const ts = Object.keys(ss);
      if (ts.sort(), !ts.length) return "[object has no keys]";
      for (let ks = ts.length; ks > 0; ks--) {
        const ss = ts.slice(0, ks).join(", ");
        if (Cs >= ss.length) return ks === ts.length ? ss : ss.length > Cs ? `${ss.slice(0,Cs)}...` : ss
      }
      return ""
    }
    var OE = class {
        match(ss) {
          return "object" == typeof ss && null !== ss
        }
        coerce(ss, Cs) {
          var ts, ks;
          const os = this.getErrorPropertyFromObject(ss);
          return os ? Cs.apply(os) : {
            type: this.getType(ss),
            value: this.getValue(ss),
            stack: null !== (ts = this.getStack(ss)) && void 0 !== ts ? ts : null === (ks = Cs.syntheticException) || void 0 === ks ? void 0 : ks.stack,
            level: this.isSeverityLevel(ss.level) ? ss.level : "error",
            synthetic: !0
          }
        }
        getType(ss) {
          if (Wt(ss)) return ss.constructor.name;
          const Cs = "name" in ss ? ss.name : void 0;
          return Vt(Cs) && !Gt(Cs) ? Cs : "Error"
        }
        getValue(ss) {
          if ("name" in ss && "string" == typeof ss.name) {
            let Cs = `'${ss.name}' captured as exception`;
            return "message" in ss && "string" == typeof ss.message && (Cs += ` with message: '${ss.message}'`), Cs
          }
          if ("message" in ss && "string" == typeof ss.message) return ss.message;
          const Cs = this.getObjectClassName(ss);
          return `${Cs&&"Object"!==Cs?`'${Cs}'`:"Object"} captured as exception with keys: ${PE(ss)}`
        }
        isSeverityLevel(ss) {
          return Vt(ss) && !Gt(ss) && EE.indexOf(ss) >= 0
        }
        getStack(ss) {
          try {
            return Vt(ss.stacktrace) && ss.stacktrace.length > 0 ? ss.stacktrace : Vt(ss.stack) && ss.stack.length > 0 ? ss.stack : void 0
          } catch (ss) {
            return
          }
        }
        getErrorPropertyFromObject(ss) {
          for (const Cs in ss)
            if ({}.hasOwnProperty.call(ss, Cs)) {
              const ts = ss[Cs];
              if (yt(ts)) return ts
            }
        }
        getObjectClassName(ss) {
          try {
            const Cs = Object.getPrototypeOf(ss);
            return Cs ? Cs.constructor.name : void 0
          } catch (ss) {
            return
          }
        }
      },
      zE = class {
        match(ss) {
          return Wt(ss)
        }
        coerce(ss, Cs) {
          var ts;
          const ks = ss.constructor.name;
          return {
            type: ks,
            value: `${ks} captured as exception with keys: ${PE(ss)}`,
            stack: null === (ts = Cs.syntheticException) || void 0 === ts ? void 0 : ts.stack,
            synthetic: !0
          }
        }
      },
      hE = class {
        match(ss) {
          return gt(ss)
        }
        coerce(ss, Cs) {
          var ts;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(ss)}`,
            stack: null === (ts = Cs.syntheticException) || void 0 === ts ? void 0 : ts.stack,
            synthetic: !0
          }
        }
      },
      pE = class {
        match(ss) {
          return Ut(ss, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(ss)
        }
        isCustomEventWrappingRejection(ss) {
          if (!Wt(ss)) return !1;
          try {
            const Cs = ss.detail;
            return null != Cs && "object" == typeof Cs && "reason" in Cs
          } catch (ss) {
            return !1
          }
        }
        coerce(ss, Cs) {
          var ts;
          const ks = this.getUnhandledRejectionReason(ss);
          return gt(ks) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(ks)}`,
            stack: null === (ts = Cs.syntheticException) || void 0 === ts ? void 0 : ts.stack,
            synthetic: !0
          } : Cs.apply(ks)
        }
        getUnhandledRejectionReason(ss) {
          try {
            if ("reason" in ss) return ss.reason;
            if ("detail" in ss && null != ss.detail && "object" == typeof ss.detail && "reason" in ss.detail) return ss.detail.reason
          } catch (ss) {}
          return ss
        }
      };
    const xE = "$message",
      DE = "$timestamp",
      qE = new Set([xE, DE]),
      fE = {
        enabled: !0,
        max_bytes: 32768
      };

    function HE(ss) {
      var Cs;
      return ss ? {
        enabled: null !== (Cs = ss.enabled) && void 0 !== Cs ? Cs : fE.enabled,
        max_bytes: ME(ss.max_bytes, fE.max_bytes)
      } : uo({}, fE)
    }
    var TE = class {
      constructor(ss) {
        this._entries = [], this._totalBytes = 0, this._config = HE(ss)
      }
      setConfig(ss) {
        this._config = HE(ss), this._trimToMaxBytes()
      }
      add(ss) {
        const Cs = function(ss) {
          let Cs;
          try {
            Cs = Mt(ss)
          } catch (ss) {
            return
          }
          try {
            const ss = JSON.parse(Cs);
            if (!nt(ss)) return;
            const ts = ss,
              ks = ts[xE],
              os = ts[DE];
            if (!Vt(ks) || 0 === ks.trim().length) return;
            if (!Vt(os) && !bt(os)) return;
            return {
              step: ts,
              json: Cs
            }
          } catch (ss) {
            return
          }
        }(ss);
        if (!Cs) return;
        const ts = function(ss) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(ss).length;
          const Cs = encodeURIComponent(ss);
          let ts = 0;
          for (let ks = 0; Cs.length > ks; ks++) "%" === Cs[ks] ? (ts += 1, ks += 2) : ts += 1;
          return ts
        }(Cs.json);
        ts > this._config.max_bytes || (this._entries.push({
          step: Cs.step,
          bytes: ts
        }), this._totalBytes += ts, this._trimToMaxBytes())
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

    function ME(ss, Cs) {
      if (!bt(ss) || 1 / 0 === ss || -1 / 0 === ss) return Cs;
      const ts = Math.floor(ss);
      return 0 > ts ? Cs : ts
    }
    const wE = ss => {
      if ("string" != typeof ss) return ss;
      try {
        return JSON.parse(ss)
      } catch (os) {
        return ss
      }
    };

    function XE(ss) {
      return "string" == typeof ss || ss
    }

    function AE(ss) {
      return "string" == typeof ss ? ss : void 0
    }
    const SE = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      uE = "NativeGzipValidationError",
      nE = ss => ss.length >= 2 && 31 === ss[0] && 139 === ss[1],
      vE = (ss, Cs) => ss === xt.GZipJS || Cs === xt.GZipJS || "gzip" === Cs,
      lE = ss => !(!ss || "object" != typeof ss) && "NotReadableError" === ("name" in ss ? String(ss.name) : "");
    let VE;
    const GE = ss => {
        throw qo(uE, `Native gzip produced invalid output: ${ss}`)
      },
      aE = (FE = It((function*(ss, Cs) {
        18 > ss.size && GE("too-short");
        const ts = new Uint8Array(yield ss.slice(0, 10).arrayBuffer());
        nE(ts) && 8 === ts[2] || GE("invalid-header");
        const ks = new DataView(yield ss.slice(ss.size - 8).arrayBuffer());
        ks.getUint32(0, !0) !== (ss => {
          const Cs = (() => {
            if (VE) return VE;
            VE = [];
            for (let ss = 0; 256 > ss; ss++) {
              let Cs = ss;
              for (let ss = 0; 8 > ss; ss++) Cs = 1 & Cs ? 3988292384 ^ Cs >>> 1 : Cs >>> 1;
              VE[ss] = Cs >>> 0
            }
            return VE
          })();
          let ts = 4294967295;
          for (let ks = 0; ss.length > ks; ks++) ts = Cs[255 & (ts ^ ss[ks])] ^ ts >>> 8;
          return (4294967295 ^ ts) >>> 0
        })(Cs) && GE("invalid-crc");
        const os = Cs.length >>> 0;
        ks.getUint32(4, !0) !== os && GE("invalid-size")
      })), function(ss, Cs) {
        return FE.apply(this, arguments)
      });
    var FE;

    function BE() {
      return BE = It((function*(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          ts = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const Cs = (new TextEncoder).encode(ss),
            ts = new globalThis.CompressionStream("gzip"),
            os = ts.writable.getWriter(),
            Es = os.write(Cs).then((() => os.close())).catch((ks = It((function*(ss) {
              try {
                yield os.abort(ss)
              } catch (ss) {}
              throw ss
            })), function(ss) {
              return ks.apply(this, arguments)
            })),
            Ps = new Response(ts.readable).blob(),
            [Os] = yield Promise.all([Ps, Es]);
          return yield aE(Os, Cs), Os
        } catch (ss) {
          if (null == ts ? void 0 : ts.rethrow) throw ss;
          return Cs && console.error("Failed to gzip compress data", ss), null
        }
        var ks
      })), BE.apply(this, arguments)
    }

    function bE(ss, Cs) {
      if (null == ss) return {};
      var ts, ks, os = function(ss, Cs) {
        if (null == ss) return {};
        var ts = {};
        for (var ks in ss)
          if ({}.hasOwnProperty.call(ss, ks)) {
            if (Cs.includes(ks)) continue;
            ts[ks] = ss[ks]
          } return ts
      }(ss, Cs);
      if (Object.getOwnPropertySymbols) {
        var Es = Object.getOwnPropertySymbols(ss);
        for (ks = 0; Es.length > ks; ks++) Cs.includes(ts = Es[ks]) || {}.propertyIsEnumerable.call(ss, ts) && (os[ts] = ss[ts])
      }
      return os
    }
    const cE = "[redacted]",
      KE = /^[A-Za-z0-9+/\n\r]+=*$/,
      RE = /^[A-Za-z0-9_-]+={0,2}$/,
      LE = /[-_]/,
      gE = /^data:[^,\s]*;base64,/i,
      UE = /^[A-Za-z0-9+/_-]+={0,2}$/,
      yE = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      WE = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      iE = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      rE = /[\s<>"]/,
      ZE = new RegExp(iE.source, "i"),
      QE = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      JE = new RegExp(`^${QE.source}`, "i"),
      IE = new RegExp(QE.source, "gi"),
      YE = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      dE = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      eE = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      NE = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      mE = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      jE = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      sP = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      CP = /\b\d(?:[ ./-]?\d){12,}\b/g,
      tP = /\d+/g,
      kP = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      oP = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function EP(ss) {
      return function(ss) {
        return WE.test(ss)
      }(ss) || YE.test(ss) || dE.test(ss)
    }

    function PP(ss) {
      return ss.split("&", 129).length > 128
    }

    function OP(ss, Cs, ts) {
      return EP(ss) || Cs.includes(";") && function(ss) {
        return ss.split(";").some((ss => EP(ss.split("=", 1)[0])))
      }(Cs) ? cE : ZE.test(Cs) ? ts ? qP(Cs, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : cE : Cs
    }

    function zP(ss, Cs) {
      const ts = new URLSearchParams;
      let ks = !1,
        os = !1;
      for (const [Es, Ps] of new URLSearchParams(ss)) {
        const ss = fP(Es),
          Os = fP(Ps);
        ks || (ks = ss !== Es || Os !== Ps);
        const zs = OP(ss, Os, Cs);
        ks || (ks = zs !== Os), os = EP(ss) || zs !== Os, ts.append(ss, zs)
      }
      return {
        changed: ks,
        lastFieldSensitive: os,
        serialized: ts.toString()
      }
    }

    function hP(ss, Cs) {
      if (!ss.includes("=")) return {
        value: pP(ss, Cs),
        lastFieldSensitive: !1
      };
      const ts = zP(ss, Cs);
      return {
        value: ts.changed ? ts.serialized : ss,
        lastFieldSensitive: ts.lastFieldSensitive
      }
    }

    function pP(ss, Cs) {
      return Cs ? qP(ss, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : ZE.test(ss) ? cE : ss
    }

    function xP(ss, Cs, ts) {
      return "#" === ss ? !Cs.fragment && (Cs.fragment = !0) : "?" === ss && (Cs.fragment ? "=" !== ts && !Cs.fragmentQuery && (Cs.fragmentQuery = !0) : !Cs.query && (Cs.query = !0))
    }

    function DP(ss, Cs) {
      var ts;
      if (ss.length > 8192 && JE.test(ss)) return cE;
      const {
        address: ks,
        suffix: os
      } = Cs.stripPunctuation ? function(ss) {
        let Cs = ss.length;
        for (; Cs > 0 && ".,;:!?)]}'".includes(ss[Cs - 1]);) Cs--;
        return {
          address: ss.slice(0, Cs),
          suffix: ss.slice(Cs)
        }
      }(ss) : {
        address: ss,
        suffix: ""
      };
      let Es;
      try {
        Es = new URL(ks)
      } catch (ss) {
        return cE + os
      }
      const Ps = Es.search.slice(1),
        Os = "" !== Es.hash,
        zs = function(ss) {
          const Cs = ss.slice(1),
            ts = Cs.indexOf("?");
          return 0 > ts ? {
            head: Cs,
            tail: null
          } : {
            head: Cs.slice(0, ts),
            tail: Cs.slice(ts + 1)
          }
        }(Es.hash);
      if (PP(Ps) || PP(zs.head) || PP(null !== (ts = zs.tail) && void 0 !== ts ? ts : "")) return cE + os;
      let hs = !1;
      (Es.username || Es.password) && (Es.username = cE, Es.password = "", hs = !0);
      const ps = zP(Ps, Cs.allowNestedUrls);
      ps.changed && (Es.search = ps.serialized, hs = !0);
      const xs = hP(zs.head, Cs.allowNestedUrls),
        Ds = null === zs.tail ? null : (qs = zs.tail, xs.lastFieldSensitive ? {
          value: "" === qs ? "" : cE,
          lastFieldSensitive: !0
        } : hP(qs, Cs.allowNestedUrls));
      var qs;
      const fs = null === Ds ? xs.value : `${xs.value}?${Ds.value}`;
      fs !== Es.hash.slice(1) && (Es.hash = fs, hs = !0);
      const Hs = Os ? null != Ds ? Ds : xs : ps;
      return (hs ? fP(Es.toString()) : ks) + (Hs.lastFieldSensitive ? "" : os)
    }

    function qP(ss, Cs) {
      return ss.replace(iE, (ts => function(ss, Cs) {
        const ts = function(ss) {
          if (!ss.includes("://")) return [];
          const Cs = [...ss.matchAll(IE)].map((ss => ss.index)),
            ts = [],
            ks = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let os = 0,
            Es = !1,
            Ps = "";
          for (let Os = 0; ss.length > Os && Cs.length > os; Os++) {
            Cs[os] === Os && (Os > 0 && "=" !== Ps && ts.push(Os), os++);
            const zs = ss[Os];
            xP(zs, ks, Ps) ? (Ps = zs, Es = !0) : Es && "=&".includes(zs) && (Ps = zs)
          }
          return ts
        }(ss);
        if (0 === ts.length) return DP(ss, Cs);
        let ks = "",
          os = 0;
        for (const Es of ts) ks += DP(ss.slice(os, Es), uo(uo({}, Cs), {}, {
          stripPunctuation: !1
        })), os = Es;
        return ks + DP(ss.slice(os), Cs)
      }(ts, uo(uo({}, Cs), {}, {
        stripPunctuation: Cs.stripPunctuation && ts.length !== ss.length
      }))))
    }

    function fP(ss) {
      return ss.replace(yE, cE)
    }

    function HP(ss) {
      let Cs = 0,
        ts = !1;
      for (let ks = ss.length - 1; ks >= 0; ks--) {
        let os = ss.charCodeAt(ks) - 48;
        if (0 > os || os > 9) return !1;
        ts && (os *= 2, os > 9 && (os -= 9)), Cs += os, ts = !ts
      }
      return Cs % 10 == 0
    }

    function TP(ss) {
      const Cs = [];
      for (let Es = tP.exec(ss); null !== Es; Es = tP.exec(ss)) Cs.push({
        digits: Es[0],
        start: Es.index,
        end: Es.index + Es[0].length
      });
      let ts = "",
        ks = 0,
        os = 0;
      for (; Cs.length > os;) {
        let Es = "",
          Ps = -1;
        for (let ss = os; Cs.length > ss && (Es += Cs[ss].digits, 19 >= Es.length); ss++) Es.length >= 13 && HP(Es) && (Ps = ss);
        0 > Ps ? os++ : (ts += ss.slice(ks, Cs[os].start) + cE, ks = Cs[Ps].end, os = Ps + 1)
      }
      return ts + ss.slice(ks)
    }
    const MP = {}.propertyIsEnumerable;

    function wP(ss, Cs) {
      try {
        return SP(ss, Cs, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (ss) {
        return []
      }
    }

    function XP(ss, Cs, ts, ks) {
      if (0 >= ts.remainingNodes) return {
        stringValue: Eo
      };
      if (ts.remainingNodes--, Kt(ss)) return {
        boolValue: ss
      };
      if ("bigint" == typeof ss) return function(ss, Cs) {
        const ts = ss.toString(),
          ks = BigInt("9223372036854775808");
        return ss >= ks || -ks > ss ? (null == Cs || Cs.debug(`Attribute ${ts} is outside the int64 range; encoding it as a string`), {
          stringValue: ts
        }) : {
          intValue: ts
        }
      }(ss, Cs);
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
          const ts = BigInt(ss).toString();
          return ss >= 0x8000000000000000 || -0x8000000000000000 > ss ? (null == Cs || Cs.debug(`Attribute ${ts} is outside the int64 range; encoding it as a string`), {
            stringValue: ts
          }) : {
            intValue: ts
          }
        }
        return {
          doubleValue: ss
        }
      }
      if ("string" == typeof ss) return {
        stringValue: Oo(ss)
      };
      if ("function" == typeof ss) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof ss) return {
        stringValue: String(ss)
      };
      if ("object" == typeof ss && null !== ss) {
        if (ts.ancestors.has(ss)) return {
          stringValue: "[Circular]"
        };
        if (ks >= 20) return {
          stringValue: Eo
        };
        if (ss instanceof Date) {
          const Cs = ss.getTime(),
            ts = Number.isFinite(Cs) ? ss.toISOString() : String(ss);
          return {
            stringValue: "string" == typeof ts ? Oo(ts) : String(ts)
          }
        }
        ts.ancestors.add(ss);
        try {
          try {
            const os = ss.toJSON;
            if ("function" == typeof os) return XP(os.call(ss), Cs, ts, ks + 1)
          } catch (ss) {}
          return St(ss) ? {
            arrayValue: {
              values: AP(ss, Cs, ts, ks + 1)
            }
          } : {
            kvlistValue: {
              values: SP(ss, Cs, ts, ks + 1)
            }
          }
        } finally {
          ts.ancestors.delete(ss)
        }
      }
      return {
        stringValue: Oo(String(ss))
      }
    }

    function AP(ss, Cs, ts, ks) {
      const os = [],
        Es = Math.min(ss.length, 1e3);
      let Ps = 0;
      for (; Es > Ps && ts.remainingNodes > 0; Ps++) try {
        const Es = Ps in ss ? ss[Ps] : void 0;
        if (Bt(Es)) continue;
        os.push(XP(Es, Cs, ts, ks))
      } catch (ss) {
        os.push({
          stringValue: Po
        })
      }
      return ss.length > Ps && os.push({
        stringValue: Eo
      }), os
    }

    function SP(ss, Cs, ts, ks) {
      const os = [];
      for (const Es in ss)
        if (MP.call(ss, Es)) {
          if (!Es) {
            null == Cs || Cs.debug("Dropping an attribute with an empty key");
            continue
          }
          if (os.length >= 1e3 || 0 >= ts.remainingNodes) {
            null == Cs || Cs.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const Ps = ss[Es];
            if (Ft(Ps) || lt(Ps)) continue;
            os.push({
              key: Oo(Es),
              value: XP(Ps, Cs, ts, ks)
            })
          } catch (ss) {
            os.push({
              key: Oo(Es),
              value: {
                stringValue: Po
              }
            })
          }
        } return os
    }

    function uP(ss, Cs, ts) {
      return uo(uo(uo(uo({}, zo({}, ss.resourceAttributes)), {}, {
        "service.name": ss.serviceName || "unknown_service"
      }, ss.environment && {
        "deployment.environment": ss.environment
      }), ss.serviceVersion && {
        "service.version": ss.serviceVersion
      }), {}, {
        "telemetry.sdk.name": Cs,
        "telemetry.sdk.version": ts
      })
    }
    const nP = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function vP(ss, Cs) {
      const ts = zo({}, ss),
        ks = {};
      for (const os of nP)({}).hasOwnProperty.call(ts, os) && (ks[os] = ts[os], delete ts[os]);
      return [...wP(ts, Cs), ...wP(ks, Cs)]
    }
    const lP = {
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
      VP = {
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
      GP = VP.info;

    function aP(ss) {
      try {
        return Oo(String(ss))
      } catch (ss) {
        return Po
      }
    }

    function FP(ss, Cs, ts, ks) {
      const os = ss.level || "info",
        {
          text: Es,
          number: Ps
        } = VP[os] || GP,
        Os = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(ss) + "000000"
        }(bt(ks) ? ks : void 0),
        zs = {};
      Cs.distinctId && (zs.posthogDistinctId = Cs.distinctId), Cs.sessionId && (zs.sessionId = Cs.sessionId), Cs.windowId && (zs["window.id"] = Cs.windowId), Bt(Cs.sessionStartTimestamp) || (zs.sessionStartTimestamp = String(Cs.sessionStartTimestamp)), Bt(Cs.lastActivityTimestamp) || (zs.lastActivityTimestamp = String(Cs.lastActivityTimestamp)), Cs.currentUrl && (zs["url.full"] = Cs.currentUrl), Cs.screenName && (zs["screen.name"] = Cs.screenName), Cs.appState && (zs["app.state"] = Cs.appState), Cs.activeFeatureFlags && Cs.activeFeatureFlags.length > 0 && (zs.feature_flags = Cs.activeFeatureFlags);
      const hs = uo({}, zs),
        ps = ss.attributes;
      if (ps) {
        let ss = [];
        try {
          ss = Object.keys(ps)
        } catch (Cs) {
          ss = []
        }
        for (const ts of ss) {
          let ss;
          try {
            ss = ps[ts]
          } catch (Cs) {
            ss = Po
          }
          Object.defineProperty(hs, ts, {
            value: ss,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const xs = {
        timeUnixNano: Os,
        observedTimeUnixNano: Os,
        severityNumber: Ps,
        severityText: Es,
        body: {
          stringValue: aP(ss.body)
        },
        attributes: wP(hs, ts)
      };
      return ss.trace_id && (xs.traceId = ss.trace_id), ss.span_id && (xs.spanId = ss.span_id), lt(ss.trace_flags) || (xs.flags = ss.trace_flags), xs
    }

    function BP(ss, Cs, ts) {
      return uP(ss, Cs, ts)
    }

    function bP(ss, Cs, ts, ks) {
      return {
        resourceLogs: [{
          resource: {
            attributes: vP(Cs)
          },
          scopeLogs: [{
            scope: {
              name: ts,
              version: ks
            },
            logRecords: ss
          }]
        }]
      }
    }
    var cP = class {
      constructor(ss) {
        this._onFire = ss, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(ss) {
        this.clear(), this._firesAt = Date.now() + ss, this._timer = To((() => {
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

    function KP() {
      return .75 + .5 * Math.random()
    }

    function RP(ss, Cs, ts, ks) {
      const os = Math.min(Math.max(0, Cs - 1), 6),
        Es = ss * Math.pow(2, os);
      return Math.round((void 0 === ks ? Es : Math.min(Es, Math.max(ks, ss))) * ts)
    }
    var LP = class {
      constructor(ss, Cs, ts, ks, os) {
        let Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          Ps = arguments.length > 6 ? arguments[6] : void 0;
        var Os;
        this._instance = ss, this._config = Cs, this._logger = ts, this._getContext = ks, this._onReady = os, this._waitForStoragePersist = Es, this._scopeName = Ps, this._flushTimer = new cP((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new po, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = Cs.maxBufferSize, this._maxQueueSize = Math.max(null !== (Os = Cs.maxQueueSize) && void 0 !== Os ? Os : Cs.maxBufferSize, Cs.maxBufferSize), this._flushIntervalMs = Cs.flushIntervalMs, this._maxBatchRecordsPerPost = Cs.maxBatchRecordsPerPost, this._rateCapWindowMs = Cs.rateCapWindowMs, this._maxLogsPerInterval = Cs.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(pt.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(ss, Cs) {
        var ts;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == ss ? void 0 : ss.body)) return;
        const ks = this._runBeforeSend(ss);
        if (null === ks) return;
        if (!ks.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const os = {
          record: FP(ks, null !== (ts = null == Cs ? void 0 : Cs.context) && void 0 !== ts ? ts : this._getContext(), this._logger, null == Cs ? void 0 : Cs.occurredAtMs)
        };
        this._onReady((() => this._enqueue(os)))
      }
      _runBeforeSend(ss) {
        const Cs = this._config.beforeSend;
        if (!Cs) return ss;
        const ts = St(Cs) ? Cs : [Cs];
        let ks = ss;
        for (const os of ts) try {
          const ss = os(ks);
          if (!ss) return this._logger.info("Log was rejected in beforeSend function"), null;
          ks = ss
        } catch (ss) {
          return this._logger.error("Error in beforeSend function for log:", ss), null
        }
        return ks
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const ss = Date.now(),
          Cs = ss - this._intervalWindowStart;
        return this._rateCapWindowMs > Cs && Cs >= 0 || (this._intervalWindowStart = ss, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var ss = this;
        return It((function*() {
          if (!ss._instance.isDisabled) return ss._flushPromise || (ss._flushPromise = ss._flushInner().finally((() => {
            ss._flushPromise = null
          }))), ss._flushPromise
        }))()
      }
      _flushInner() {
        var ss = this;
        return It((function*() {
          var Cs;
          ss._flushTimer.clear();
          let ts = null !== (Cs = ss._instance.getPersistedProperty(pt.LogsQueue)) && void 0 !== Cs ? Cs : [];
          if (0 === ts.length) return;
          const ks = ts.length;
          let os = 0;
          for (; ts.length > 0 && ks > os;) {
            var Es, Ps;
            const Cs = ss._queueGeneration;
            ss._evictedSinceAdvance = 0;
            const ks = Math.min(ts.length, ss._maxBatchRecordsPerPost),
              Os = ts.slice(0, ks),
              zs = bP(Os.map((ss => ss.record)), ss._buildResourceAttributes(), null !== (Es = ss._scopeName) && void 0 !== Es ? Es : ss._instance.getLibraryId(), ss._instance.getLibraryVersion()),
              hs = yield ss._instance._sendLogsBatch(zs);
            if (ss._queueGeneration !== Cs) return;
            if ("too-large" === hs.kind && Os.length > 1) ss._maxBatchRecordsPerPost = Math.max(1, Math.floor(Os.length / 2)), ss._logger.warn(`Logs batch of size ${Os.length} was too large for the ingestion endpoint, reducing batch size to ${ss._maxBatchRecordsPerPost}`);
            else {
              if (ss._retryAfter.record(hs), ss._flushTimer.pending && ss._flushTimer.arm(Math.max(ss._flushIntervalMs, ss._retryAfter.remainingMs())), "retry-later" === hs.kind) throw hs.error;
              if ("too-large" === hs.kind ? ss._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === hs.kind && ss._config.maxBatchRecordsPerPost > ss._maxBatchRecordsPerPost && (ss._maxBatchRecordsPerPost = Math.min(ss._config.maxBatchRecordsPerPost, ss._maxBatchRecordsPerPost + 1)), yield ss._persistQueueAdvance(Os.length), ts = null !== (Ps = ss._instance.getPersistedProperty(pt.LogsQueue)) && void 0 !== Ps ? Ps : [], os += Os.length, "fatal" === hs.kind) throw hs.error
            }
          }
        }))()
      }
      _persistQueueAdvance(ss) {
        var Cs = this;
        return It((function*() {
          var ts;
          const ks = Math.max(0, ss - Cs._evictedSinceAdvance),
            os = null !== (ts = Cs._instance.getPersistedProperty(pt.LogsQueue)) && void 0 !== ts ? ts : [];
          Cs._instance.setPersistedProperty(pt.LogsQueue, os.slice(ks)), yield Cs._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return BP(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(ss) {
        var Cs;
        if (this._instance.optedOut) return;
        const ts = null !== (Cs = this._instance.getPersistedProperty(pt.LogsQueue)) && void 0 !== Cs ? Cs : [];
        this._maxQueueSize > ts.length || (ts.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), ts.push(ss), this._instance.setPersistedProperty(pt.LogsQueue, ts), this._maxBufferSize > ts.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(RP(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const ss = this._instance.getPersistedProperty(pt.LogsQueue);
        return !!ss && ss.length > 0
      }
      shutdown(ss) {
        var Cs = this;
        return It((function*() {
          Cs._flushTimer.clear();
          const ts = Cs.flush().catch((() => {}));
          void 0 !== ss ? yield Mo(ts, ss): yield ts
        }))()
      }
      flushWithTimeout(ss) {
        var Cs = this;
        return It((function*() {
          const ts = Cs.flush();
          yield Mo(ts, ss, (() => {
            ts.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (ss => {
          this._consecutiveFlushFailures++, this._flushJitter = KP(), this._logger.error("PostHog logs flush failed:", ss)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const gP = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function UP(ss) {
      return String(ss) + "000000"
    }

    function yP(ss, Cs, ts, ks) {
      let os = "";
      return ks && (os = Object.keys(ks).sort().map((ss => `${JSON.stringify(ss)}:${JSON.stringify(ks[ss])}`)).join(",")), `${ss}\0${Cs}\0${null!=ts?ts:""}\0${os}`
    }
    var WP = class {
      constructor(ss, Cs, ts) {
        this._instance = ss, this._config = Cs, this._logger = ts, this._series = new Map, this._flushTimer = new cP((() => this.flush().catch((ss => {
          this._logger.error("Metrics flush failed:", ss)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new po, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: ss,
          type: "count",
          value: Cs,
          unit: null == ts ? void 0 : ts.unit,
          attributes: null == ts ? void 0 : ts.attributes
        })
      }
      gauge(ss, Cs, ts) {
        this._capture({
          name: ss,
          type: "gauge",
          value: Cs,
          unit: null == ts ? void 0 : ts.unit,
          attributes: null == ts ? void 0 : ts.attributes
        })
      }
      histogram(ss, Cs, ts) {
        this._capture({
          name: ss,
          type: "histogram",
          value: Cs,
          unit: null == ts ? void 0 : ts.unit,
          attributes: null == ts ? void 0 : ts.attributes
        })
      }
      flush() {
        var ss = this;
        const Cs = this._flushPromise,
          ts = function() {
            var ts = It((function*() {
              Cs && (yield Cs.catch((() => {}))), yield ss._doFlush()
            }));
            return function() {
              return ts.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === ts && (this._flushPromise = null)
          }));
        return this._flushPromise = ts, ts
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
        const Cs = this._runBeforeSend(ss);
        if (null === Cs) return;
        if (!Cs.name || "string" != typeof Cs.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof Cs.value || !Number.isFinite(Cs.value)) return void this._logger.warn(`Dropping metric '${Cs.name}': value must be a finite number`);
        if ("count" === Cs.type && 0 > Cs.value) return void this._logger.warn(`Dropping count '${Cs.name}': counters are monotonic, value must be >= 0`);
        let ts, ks;
        try {
          ts = Cs.attributes ? uo({}, Cs.attributes) : void 0, ks = yP(Cs.type, Cs.name, Cs.unit, ts)
        } catch (ss) {
          return void this._logger.warn(`Dropping metric '${Cs.name}': attributes could not be serialized`, ss)
        }
        let os = this._series.get(ks);
        if (!os) {
          if (!this._admitNewSeries()) return;
          os = {
            name: Cs.name,
            type: Cs.type,
            unit: Cs.unit,
            attributes: ts,
            windowStartMs: Date.now()
          }, this._series.set(ks, os)
        }
        const Es = this._typeByName.get(Cs.name);
        void 0 === Es ? this._typeByName.set(Cs.name, Cs.type) : Es === Cs.type || this._typeCollisionWarned.has(Cs.name) || (this._typeCollisionWarned.add(Cs.name), this._logger.warn(`Metric name '${Cs.name}' is already used as a ${Es}; recording it as a ${Cs.type} too will blend both series in charts. Use a distinct name.`)), this._fold(os, Cs.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(ss, Cs) {
        switch (ss.type) {
          case "count":
            var ts;
            ss.total = (null !== (ts = ss.total) && void 0 !== ts ? ts : 0) + Cs;
            break;
          case "gauge":
            ss.last = Cs;
            break;
          case "histogram": {
            ss.hist || (ss.hist = {
              count: 0,
              sum: 0,
              min: Cs,
              max: Cs,
              bucketCounts: new Array(gP.length + 1).fill(0)
            });
            const ts = ss.hist;
            ts.count += 1, ts.sum += Cs, ts.min = Math.min(ts.min, Cs), ts.max = Math.max(ts.max, Cs), ts.bucketCounts[function(ss, Cs) {
              for (let ts = 0; Cs.length > ts; ts++)
                if (Cs[ts] >= ss) return ts;
              return Cs.length
            }(Cs, gP)] += 1;
            break
          }
        }
      }
      _runBeforeSend(ss) {
        const Cs = this._config.beforeSend;
        if (!Cs) return ss;
        const ts = St(Cs) ? Cs : [Cs];
        let ks = ss;
        for (const os of ts) try {
          const ss = os(ks);
          if (!ss) return this._logger.info("Metric was rejected in beforeSend function"), null;
          ks = ss
        } catch (ss) {
          return this._logger.error("Error in beforeSend function for metric:", ss), null
        }
        return ks
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(RP(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var ss = this;
        return It((function*() {
          if (ss._flushTimer.clear(), 0 === ss._series.size) return;
          const Cs = ss._series;
          ss._series = new Map, ss._seriesCapWarned = !1, ss._typeByName = new Map, ss._typeCollisionWarned = new Set;
          const ts = ss._generation,
            ks = yield ss._instance._sendMetricsBatch(ss._buildPayload(Cs));
          if (ts === ss._generation) switch (ss._retryAfter.record(ks), "retry-later" === ks.kind ? (ss._consecutiveFlushFailures++, ss._flushJitter = KP()) : (ss._consecutiveFlushFailures = 0, ss._flushJitter = 1), ss._flushTimer.pending && ss._flushTimer.arm(ss._nextFlushDelay()), ks.kind) {
            case "ok":
              return;
            case "retry-later":
              return ss._mergeWindowBack(Cs), void ss._flushTimer.armNoEarlierThan(ss._nextFlushDelay());
            case "too-large":
              return void ss._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void ss._logger.error("Failed to send metrics batch:", ks.error)
          }
        }))()
      }
      _buildPayload(ss) {
        return Cs = this._buildMetrics(ss), ts = function(ss, Cs, ts) {
          return uP(ss, Cs, ts)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), ks = this._instance.getLibraryId(), os = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: vP(ts)
            },
            scopeMetrics: [{
              scope: {
                name: ks,
                version: os
              },
              metrics: Cs
            }]
          }]
        };
        var Cs, ts, ks, os
      }
      _buildMetrics(ss) {
        const Cs = UP(Date.now()),
          ts = new Map;
        for (const Ps of ss.values()) {
          var ks;
          const ss = yP(Ps.type, Ps.name, Ps.unit, void 0);
          let Os = ts.get(ss);
          Os || (Os = uo({
            name: Ps.name
          }, Ps.unit && {
            unit: Ps.unit
          }), "count" === Ps.type ? Os.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === Ps.type ? Os.gauge = {
            dataPoints: []
          } : Os.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, ts.set(ss, Os));
          const zs = wP(null !== (ks = Ps.attributes) && void 0 !== ks ? ks : {}, this._logger),
            hs = UP(Ps.windowStartMs);
          if ("count" === Ps.type) {
            var os;
            const ss = {
              attributes: zs,
              startTimeUnixNano: hs,
              timeUnixNano: Cs,
              asDouble: null !== (os = Ps.total) && void 0 !== os ? os : 0
            };
            Os.sum.dataPoints.push(ss)
          } else if ("gauge" === Ps.type) {
            var Es;
            const ss = {
              attributes: zs,
              timeUnixNano: Cs,
              asDouble: null !== (Es = Ps.last) && void 0 !== Es ? Es : 0
            };
            Os.gauge.dataPoints.push(ss)
          } else Ps.hist && Os.histogram.dataPoints.push({
            attributes: zs,
            startTimeUnixNano: hs,
            timeUnixNano: Cs,
            count: Ps.hist.count,
            sum: Ps.hist.sum,
            min: Ps.hist.min,
            max: Ps.hist.max,
            bucketCounts: Ps.hist.bucketCounts,
            explicitBounds: gP
          })
        }
        return Array.from(ts.values())
      }
      _mergeWindowBack(ss) {
        for (const [ks, os] of ss) {
          const ss = this._series.get(ks);
          if (ss) switch (ss.windowStartMs = Math.min(ss.windowStartMs, os.windowStartMs), ss.type) {
            case "count":
              var Cs, ts;
              ss.total = (null !== (Cs = ss.total) && void 0 !== Cs ? Cs : 0) + (null !== (ts = os.total) && void 0 !== ts ? ts : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (os.hist)
                if (ss.hist) {
                  ss.hist.count += os.hist.count, ss.hist.sum += os.hist.sum, ss.hist.min = Math.min(ss.hist.min, os.hist.min), ss.hist.max = Math.max(ss.hist.max, os.hist.max);
                  for (let Cs = 0; ss.hist.bucketCounts.length > Cs; Cs++) ss.hist.bucketCounts[Cs] += os.hist.bucketCounts[Cs]
                } else ss.hist = os.hist
          } else this._admitNewSeries() && this._series.set(ks, os)
        }
      }
    };
    const iP = function(ss) {
        let {
          debugEnabled: Cs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const ts = {
          _log(ts) {
            let ks;
            try {
              ks = typeof window > "u" ? void 0 : window
            } catch (ss) {
              return
            }
            for (var Es = arguments.length, Ps = new Array(Es > 1 ? Es - 1 : 0), Os = 1; Os < Es; Os++) Ps[Os - 1] = arguments[Os];
            ks && (os.DEBUG || ks.POSTHOG_DEBUG || Cs) && !lt(ks.console) && ks.console && ("__rrweb_original__" in ks.console[ts] ? ks.console[ts].__rrweb_original__ : ks.console[ts])(ss, ...Ps)
          },
          debug() {
            for (var ss = arguments.length, Cs = new Array(ss), ks = 0; ks < ss; ks++) Cs[ks] = arguments[ks];
            ts._log("debug", ...Cs)
          },
          info() {
            for (var ss = arguments.length, Cs = new Array(ss), ks = 0; ks < ss; ks++) Cs[ks] = arguments[ks];
            ts._log("log", ...Cs)
          },
          warn() {
            for (var ss = arguments.length, Cs = new Array(ss), ks = 0; ks < ss; ks++) Cs[ks] = arguments[ks];
            ts._log("warn", ...Cs)
          },
          error() {
            for (var ss = arguments.length, Cs = new Array(ss), ks = 0; ks < ss; ks++) Cs[ks] = arguments[ks];
            ts._log("error", ...Cs)
          },
          critical() {
            for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
            console.error(ss, ...ts)
          },
          uninitializedWarning(ss) {
            ts.error(`You must initialize PostHog before calling ${ss}`)
          },
          createLogger: (Cs, ts) => iP(`${ss} ${Cs}`, ts)
        };
        return ts
      },
      rP = iP("[PostHog.js]"),
      ZP = rP.createLogger;

    function QP(ss, Cs) {
      St(ss) && ss.forEach(Cs)
    }

    function JP(ss, Cs) {
      if (!Bt(ss))
        if (St(ss)) ss.forEach(Cs);
        else if ((ss => ss instanceof FormData)(ss)) ss.forEach(((ss, ts) => Cs(ss, ts)));
      else
        for (const ts in ss) Xt.call(ss, ts) && Cs(ss[ts], ts)
    }
    const IP = function(ss) {
      for (var Cs = arguments.length, ts = new Array(Cs > 1 ? Cs - 1 : 0), ks = 1; ks < Cs; ks++) ts[ks - 1] = arguments[ks];
      for (const os of ts)
        for (const Cs in os) void 0 !== os[Cs] && (ss[Cs] = os[Cs]);
      return ss
    };

    function YP(ss) {
      const Cs = Object.keys(ss);
      let ts = Cs.length;
      const ks = new Array(ts);
      for (; ts--;) ks[ts] = [Cs[ts], ss[Cs[ts]]];
      return ks
    }
    const dP = function(ss) {
        return function() {
          try {
            for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
            return ss.apply(this, ts)
          } catch (ss) {
            rP.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), rP.critical(ss)
          }
        }
      },
      eP = function(ss) {
        const Cs = {};
        return JP(ss, (function(ss, ts) {
          (Vt(ss) && ss.length > 0 || bt(ss)) && (Cs[ts] = ss)
        })), Cs
      };

    function NP(ss) {
      const Cs = uo({}, ss);
      for (const ts of ["name", "message", "stack", "cause", "errors"]) try {
        ts in ss && (Cs[ts] = ss[ts])
      } catch (ss) {}
      return Cs
    }
    const mP = ["herokuapp.com", "vercel.app", "netlify.app"];

    function jP(ss) {
      const Cs = null == ss ? void 0 : ss.hostname;
      if (!Vt(Cs)) return !1;
      const ts = Cs.split(".").slice(-2).join(".");
      for (const ks of mP)
        if (ts === ks) return !1;
      return !0
    }

    function sO(ss, Cs, ts, ks) {
      const {
        capture: os = !1,
        passive: Es = !0
      } = null != ks ? ks : {};
      null == ss || ss.addEventListener(Cs, ts, {
        capture: os,
        passive: Es
      })
    }

    function CO(ss) {
      return "ph_toolbar_internal" === ss.name
    }
    const tO = ss => {
      if (Ct) {
        try {
          const Cs = ss + "=",
            ts = Ct.cookie.split(";").filter((ss => ss.length));
          for (let ss = 0; ts.length > ss; ss++) {
            let ks = ts[ss];
            for (;
              " " == ks.charAt(0);) ks = ks.substring(1, ks.length);
            if (0 === ks.indexOf(Cs)) return decodeURIComponent(ks.substring(Cs.length, ks.length))
          }
        } catch (ss) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(ss) {
      return 0 > ss ? Math.ceil(ss) : Math.floor(ss)
    }), Number.isInteger || (Number.isInteger = function(ss) {
      return bt(ss) && isFinite(ss) && Math.floor(ss) === ss
    });
    var kO = class ss {
        constructor(ss) {
          if (this.bytes = ss, 16 !== ss.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(Cs, ts, ks, os) {
          if (!Number.isInteger(Cs) || !Number.isInteger(ts) || !Number.isInteger(ks) || !Number.isInteger(os) || 0 > Cs || 0 > ts || 0 > ks || 0 > os || Cs > 0xffffffffffff || ts > 4095 || ks > 1073741823 || os > 4294967295) throw new RangeError("invalid field value");
          const Es = new Uint8Array(16);
          return Es[0] = Cs / Math.pow(2, 40), Es[1] = Cs / Math.pow(2, 32), Es[2] = Cs / Math.pow(2, 24), Es[3] = Cs / Math.pow(2, 16), Es[4] = Cs / 256, Es[5] = Cs, Es[6] = 112 | ts >>> 8, Es[7] = ts, Es[8] = 128 | ks >>> 24, Es[9] = ks >>> 16, Es[10] = ks >>> 8, Es[11] = ks, Es[12] = os >>> 24, Es[13] = os >>> 16, Es[14] = os >>> 8, Es[15] = os, new ss(Es)
        }
        toString() {
          let ss = "";
          for (let Cs = 0; this.bytes.length > Cs; Cs++) ss = ss + (this.bytes[Cs] >>> 4).toString(16) + (15 & this.bytes[Cs]).toString(16), 3 !== Cs && 5 !== Cs && 7 !== Cs && 9 !== Cs || (ss += "-");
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
          for (let Cs = 0; 16 > Cs; Cs++) {
            const ts = this.bytes[Cs] - ss.bytes[Cs];
            if (0 !== ts) return Math.sign(ts)
          }
          return 0
        }
      },
      oO = class {
        generate() {
          const ss = this.generateOrAbort();
          if (!lt(ss)) return ss;
          {
            this._timestamp = 0;
            const ss = this.generateOrAbort();
            if (lt(ss)) throw new Error("Could not generate UUID after timestamp reset");
            return ss
          }
        }
        generateOrAbort() {
          const ss = (() => {
            const ss = Date.now();
            return bt(ss) && isFinite(ss) ? Math.min(Math.max(Math.floor(ss), 0), 0xffffffffffff) : 0
          })();
          if (ss > this._timestamp) this._timestamp = ss, this._resetCounter();
          else {
            if (this._timestamp >= ss + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return kO.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new PO
        }
      };
    let EO = ss => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let Cs = 0; ss.length > Cs; Cs++) ss[Cs] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return ss
    };
    mC && !lt(mC.crypto) && crypto.getRandomValues && (EO = ss => crypto.getRandomValues(ss));
    var PO = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (EO(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let OO;
    const zO = () => hO().toString(),
      hO = () => (OO || (OO = new oO)).generate();
    let pO = "";
    const xO = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let DO = null;
    const qO = {
      _is_supported() {
        if (!Ft(DO)) return DO;
        if (DO = !1, Ct) try {
          const ss = `__ph_cookie_support_${zO()}`;
          qO._set(ss, "xyz"), DO = '"xyz"' === tO(ss), qO._remove(ss)
        } catch (ks) {
          DO = !1
        }
        return DO
      },
      _error(ss) {
        rP.error("cookieStore error: " + ss)
      },
      _get: tO,
      _parse(ss) {
        let Cs;
        try {
          Cs = JSON.parse(qO._get(ss)) || {}
        } catch (ss) {}
        return Cs
      },
      _set(ss, Cs, ts, ks, os) {
        if (!Ct) return !1;
        try {
          let Es = "",
            Ps = "";
          const Os = function(ss, Cs) {
            if (Cs) {
              let Cs = function(ss) {
                let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ct;
                if (pO) return pO;
                if (!Cs) return "";
                if (["localhost", "127.0.0.1"].includes(ss)) return "";
                const ts = ss.split(".");
                let ks = Math.min(ts.length, 8);
                const os = "dmn_chk_" + zO();
                for (; !pO && ks--;) {
                  const ss = ts.slice(ks).join("."),
                    Es = os + "=1;domain=." + ss + ";path=/";
                  Cs.cookie = Es + ";max-age=3", Cs.cookie.includes(os) && (Cs.cookie = Es + ";max-age=0", pO = ss)
                }
                return pO
              }(ss);
              if (!Cs) {
                const ts = (ss => {
                  const Cs = ss.match(xO);
                  return Cs ? Cs[0] : ""
                })(ss);
                ts !== Cs && rP.info("Warning: cookie subdomain discovery mismatch", ts, Cs), Cs = ts
              }
              return Cs ? "; domain=." + Cs : ""
            }
            return ""
          }(Ct.location.hostname, ks);
          if (ts) {
            const ss = new Date;
            ss.setTime(ss.getTime() + 864e5 * ts), Es = "; expires=" + ss.toUTCString()
          }
          os && (Ps = "; secure");
          const zs = ss + "=" + encodeURIComponent(JSON.stringify(Cs)) + Es + "; SameSite=Lax; path=/" + Os + Ps;
          return zs.length > 3686.4 && rP.warn("cookieStore warning: large cookie, len=" + zs.length), Ct.cookie = zs, !0
        } catch (ss) {
          return !1
        }
      },
      _remove(ss, Cs) {
        if ((null == Ct ? void 0 : Ct.cookie) && (!Cs || !Ft(tO(ss)))) try {
          qO._set(ss, "", -1, Cs)
        } catch (ss) {
          return
        }
      }
    };
    let fO = null;
    const HO = {
        _is_supported() {
          if (!Ft(fO)) return fO;
          let ss = !0;
          if (lt(mC)) ss = !1;
          else try {
            const Cs = "__mplssupport__";
            HO._set(Cs, "xyz"), '"xyz"' !== HO._get(Cs) && (ss = !1), HO._remove(Cs)
          } catch (os) {
            ss = !1
          }
          return ss || rP.error("localStorage unsupported; falling back to cookie store"), fO = ss, ss
        },
        _error(ss) {
          rP.error("localStorage error: " + ss)
        },
        _get(ss) {
          try {
            return null == mC ? void 0 : mC.localStorage.getItem(ss)
          } catch (ss) {
            HO._error(ss)
          }
          return null
        },
        _parse(ss) {
          try {
            return JSON.parse(HO._get(ss)) || {}
          } catch (ss) {}
          return null
        },
        _set(ss, Cs) {
          try {
            return null == mC || mC.localStorage.setItem(ss, JSON.stringify(Cs)), !0
          } catch (ss) {
            HO._error(ss)
          }
          return !1
        },
        _remove(ss) {
          try {
            null == mC || mC.localStorage.removeItem(ss)
          } catch (ss) {
            HO._error(ss)
          }
        }
      },
      TO = [Hs, Os, qs, zs, ws, xs, ps, hs, Ts],
      MO = [vs, ns, sC, CC, VC, lC, Fs, AC],
      wO = ss => ss + "_cpm",
      XO = ["__proto__", "constructor", "prototype"],
      AO = ss => {
        if (!nt(ss)) return {};
        const Cs = {};
        return Object.keys(ss).forEach((ts => {
          -1 === XO.indexOf(ts) && (Cs[ts] = ss[ts])
        })), Cs
      },
      SO = function(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const ts = {};
        return [...MO, ...Cs].forEach((Cs => {
          const ks = ss[Cs];
          lt(ks) || Ft(ks) || "" === ks || (ts[Cs] = ks)
        })), ts
      },
      uO = ss => {
        let Cs = 5381,
          ts = 2166136261;
        for (let ks = 0; ss.length > ks; ks++) {
          const os = ss.charCodeAt(ks);
          Cs = 33 * Cs ^ os, ts = Math.imul(ts ^ os, 16777619)
        }
        return ss.length.toString(36) + "." + (Cs >>> 0).toString(36) + "." + (ts >>> 0).toString(36)
      },
      nO = (ss, Cs) => ({
        p: Cs,
        f: uO(JSON.stringify(ss))
      }),
      vO = (ss, Cs) => {
        if (!Cs) return {
          properties: [],
          isValid: !1
        };
        try {
          const ts = qO._parse(wO(ss)),
            ks = (null == ts ? void 0 : ts.f) === uO(Cs) && St(ts.p);
          return {
            properties: ks ? ts.p : [],
            isValid: ks
          }
        } catch (ss) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      lO = (ss, Cs) => Cs + "|" + (qO._get(wO(ss)) || ""),
      VO = {},
      GO = {
        _is_supported: () => !0,
        _error(ss) {
          rP.error("memoryStorage error: " + ss)
        },
        _get: ss => ss in VO ? VO[ss] : null,
        _parse: ss => ss in VO ? VO[ss] : null,
        _set: (ss, Cs) => (VO[ss] = Cs, !0),
        _remove(ss) {
          delete VO[ss]
        }
      };
    let aO = null;
    const FO = {
      _is_supported() {
        if (!Ft(aO)) return aO;
        if (aO = !0, lt(mC)) aO = !1;
        else try {
          const ss = "__support__";
          FO._set(ss, "xyz"), '"xyz"' !== FO._get(ss) && (aO = !1), FO._remove(ss)
        } catch (ks) {
          aO = !1
        }
        return aO
      },
      _error(ss) {
        rP.error("sessionStorage error: ", ss)
      },
      _get(ss) {
        try {
          return null == mC ? void 0 : mC.sessionStorage.getItem(ss)
        } catch (ss) {
          FO._error(ss)
        }
        return null
      },
      _parse(ss) {
        try {
          return JSON.parse(FO._get(ss)) || null
        } catch (ss) {}
        return null
      },
      _set(ss, Cs) {
        try {
          return null == mC || mC.sessionStorage.setItem(ss, JSON.stringify(Cs)), !0
        } catch (ss) {
          FO._error(ss)
        }
        return !1
      },
      _remove(ss) {
        try {
          null == mC || mC.sessionStorage.removeItem(ss)
        } catch (ss) {
          FO._error(ss)
        }
      }
    };
    var BO = class {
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
        this.IH._set(this._storageKey, ss ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.IH._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: ss,
          opt_out_capturing_cookie_prefix: Cs,
          consent_persistence_name: ts
        } = this._instance.config;
        return ts || (Cs ? Cs + ss : "__ph_opt_in_out_" + ss)
      }
      get _storedConsent() {
        const ss = this.IH._get(this._storageKey);
        return Zt(ss) ? 1 : ft(Qt, ss) ? 0 : -1
      }
      get IH() {
        const ss = this._config.opt_out_capturing_persistence_type,
          Cs = "localStorage" === ss ? HO : qO,
          ts = Cs._is_supported() ? Cs : GO;
        if (!this._persistentStore || this._persistentStore !== ts) {
          this._persistentStore = ts;
          const Cs = "localStorage" === ss ? qO : HO;
          Cs._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(Zt(Cs._get(this._storageKey))), Cs._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == st ? void 0 : st.doNotTrack, null == st ? void 0 : st.msDoNotTrack, ht.doNotTrack, null == st ? void 0 : st.globalPrivacyControl].some((ss => Zt(ss)))
      }
    };

    function bO(ss, Cs) {
      var ts;
      const ks = null == ss || null === (ts = ss.config) || void 0 === ts ? void 0 : ts.get_current_url;
      if (!ut(ks)) return Cs;
      try {
        const ss = ks(Cs);
        return Vt(ss) && ss ? ss : Cs
      } catch (ss) {
        return rP.error("Error in get_current_url, falling back to window.location.href", ss), Cs
      }
    }

    function cO(ss) {
      var Cs;
      return ss instanceof Element && ("__POSTHOG_TOOLBAR__" === ss.id || !!(null === (Cs = ss.closest) || void 0 === Cs ? void 0 : Cs.call(ss, ".toolbar-global-fade-container")))
    }

    function KO(ss) {
      return !!ss && 1 === ss.nodeType
    }

    function RO(ss, Cs) {
      return !!ss && !!ss.tagName && ss.tagName.toLowerCase() === Cs.toLowerCase()
    }

    function LO(ss) {
      return !!ss && 3 === ss.nodeType
    }

    function gO(ss) {
      return !!ss && 11 === ss.nodeType && KO(ss.host)
    }

    function UO(ss) {
      return ss ? Ht(ss).split(/\s+/) : []
    }

    function yO(ss, Cs) {
      const ts = function(ss) {
        var Cs;
        const ts = null == mC || null === (Cs = mC.location) || void 0 === Cs ? void 0 : Cs.href;
        return lt(ts) ? void 0 : bO(ss, ts)
      }(Cs);
      return !!(ts && ss && ss.some((ss => ts.match(ss))))
    }

    function WO(ss) {
      let Cs = "";
      switch (typeof ss.className) {
        case "string":
          Cs = ss.className;
          break;
        case "object":
          Cs = (ss.className && "baseVal" in ss.className ? ss.className.baseVal : null) || ss.getAttribute("class") || "";
          break;
        default:
          Cs = ""
      }
      return UO(Cs)
    }

    function iO(ss) {
      return Bt(ss) ? null : Ht(ss).split(/(\s+)/).filter((ss => wz(ss))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function rO(ss) {
      let Cs = "";
      return hz(ss) && !pz(ss) && ss.childNodes && ss.childNodes.length && JP(ss.childNodes, (function(ss) {
        var ts;
        LO(ss) && ss.textContent && (Cs += null !== (ts = iO(ss.textContent)) && void 0 !== ts ? ts : "")
      })), Ht(Cs)
    }

    function ZO(ss) {
      var Cs;
      return lt(ss.target) ? ss.srcElement || null : (null === (Cs = ss.target) || void 0 === Cs ? void 0 : Cs.shadowRoot) ? ss.composedPath()[0] || null : ss.target || null
    }
    const QO = ["a", "button", "form", "input", "select", "textarea", "label"];

    function JO(ss, Cs) {
      const ts = ss.matches || ss.matchesSelector || ss.msMatchesSelector || ss.mozMatchesSelector || ss.webkitMatchesSelector || ss.oMatchesSelector;
      try {
        return !!ts && ts.call(ss, Cs)
      } catch (ss) {
        return !1
      }
    }

    function IO(ss, Cs) {
      if (lt(Cs)) return !0;
      for (const ts of ss)
        if (Cs.some((ss => JO(ts, ss)))) return !0;
      return !1
    }

    function YO(ss) {
      const Cs = ss.parentNode;
      return !(!Cs || !KO(Cs)) && Cs
    }
    const dO = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      eO = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      NO = [...eO, "+", "-", "\u2212", "\u2013"],
      mO = NO.length + 10,
      jO = ["button", "a", "input", "select", "textarea", "label"],
      sz = ["button", "link", "tab", "menuitem", "option"],
      Cz = (ss, Cs) => /[a-z0-9]/i.test(Cs) ? ft(NO, Cs) ? new RegExp(`\\b${Cs}\\b`).test(ss) : ss.includes(Cs) : ss === Cs,
      tz = ss => ft(jO, ss.tagName.toLowerCase()) || ft(sz, (ss.getAttribute("role") || "").toLowerCase());

    function kz(ss) {
      let Cs = "",
        ts = "";
      const ks = ss => {
        KO(ss) && hz(ss) && !pz(ss) && (Cs += ` ${rO(ss)}`, ts = ts || ss.getAttribute("aria-label") || "", JP(ss.childNodes, ks))
      };
      ks(ss), Cs = Ht(Cs.replace(/\s+/g, " "));
      const os = (wz(Cs) ? Cs : "").toLowerCase(),
        Es = ss.getAttribute("aria-label") || (os ? "" : ts);
      return {
        safeText: os,
        ariaLabel: Ht(Es).toLowerCase()
      }
    }
    const oz = [".ph-no-rageclick", ".ph-no-capture"],
      Ez = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function Pz(ss, Cs) {
      if (!mC || Oz(ss)) return !1;
      let ts, ks, os;
      var Es, Ps;
      if (Kt(Cs) ? (ts = !!Cs && oz, ks = void 0, os = !1) : (ts = null !== (Es = null == Cs ? void 0 : Cs.css_selector_ignorelist) && void 0 !== Es ? Es : oz, ks = null == Cs ? void 0 : Cs.content_ignorelist, os = null !== (Ps = null == Cs ? void 0 : Cs.ignore_text_selection) && void 0 !== Ps && Ps), !1 === ts) return !1;
      if (os && function(ss) {
          return !(!ss || !KO(ss)) && (!!RO(ss, "textarea") || (RO(ss, "input") ? ft(Ez, (ss.getAttribute("type") || "").toLowerCase()) : function(ss) {
            var Cs;
            if (ss.isContentEditable) return !0;
            const ts = null === (Cs = ss.getAttribute) || void 0 === Cs ? void 0 : Cs.call(ss, "contenteditable");
            return "true" === ts || "" === ts
          }(ss)))
        }(ss)) return !1;
      const {
        targetElementList: Os
      } = zz(ss, !1);
      return !(ks && function(ss, Cs) {
        let ts, {
          safeText: ks,
          ariaLabel: os
        } = Cs;
        if (!0 === ss) ts = eO;
        else {
          if (!St(ss)) return !1;
          if (ss.length > mO) return rP.error(`[PostHog] content_ignorelist array cannot exceed ${mO} items. Use css_selector_ignorelist for more complex matching.`), !1;
          ts = ss.map((ss => ss.toLowerCase()))
        }
        return ts.some((ss => Cz(ks, ss) || Cz(os, ss)))
      }(ks, function(ss, Cs) {
        for (const ts of Cs)
          if (tz(ts)) return kz(ts);
        for (const ts of Cs) {
          try {
            if ("pointer" !== (null == mC ? void 0 : mC.getComputedStyle(ts).getPropertyValue("cursor"))) break
          } catch (ss) {
            break
          }
          const Cs = kz(ts);
          if (Cs.safeText || Cs.ariaLabel) return Cs
        }
        return kz(ss)
      }(ss, Os)) || IO(Os, ts))
    }
    const Oz = ss => !ss || RO(ss, "html") || !KO(ss),
      zz = (ss, Cs) => {
        if (!mC || Oz(ss)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let ts = !1;
        const ks = [ss];
        let os = ss;
        for (; os.parentNode && !RO(os, "body");) {
          if (gO(os.parentNode)) {
            ks.push(os.parentNode.host), os = os.parentNode.host;
            continue
          }
          const Es = YO(os);
          if (!Es) break;
          if (Cs || QO.indexOf(Es.tagName.toLowerCase()) > -1) ts = !0;
          else try {
            const ss = mC.getComputedStyle(Es);
            ss && "pointer" === ss.getPropertyValue("cursor") && (ts = !0)
          } catch (ss) {}
          ks.push(Es), os = Es
        }
        return {
          parentIsUsefulElement: ts,
          targetElementList: ks
        }
      };

    function hz(ss) {
      const Cs = new Set;
      let ts = 0;
      for (let Es = ss; Es.parentNode && !RO(Es, "body"); Es = Es.parentNode) {
        if (ts++ >= 1e3 || Cs.has(Es)) return !1;
        Cs.add(Es);
        const ss = WO(Es);
        if (ft(ss, "ph-sensitive") || ft(ss, "ph-no-capture")) return !1
      }
      if (ft(WO(ss), "ph-include")) return !0;
      const ks = ss.type || "";
      if (Vt(ks)) switch (ks.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const os = ss.name || ss.id || "";
      return !Vt(os) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(os.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function pz(ss) {
      return !!(RO(ss, "input") && !["button", "checkbox", "submit", "reset"].includes(ss.type) || RO(ss, "select") || RO(ss, "textarea") || "true" === ss.getAttribute("contenteditable"))
    }
    const xz = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      Dz = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      qz = [16, 15, 14, 13],
      fz = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      Hz = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      Tz = /[0-9A-Za-z_]/;

    function Mz(ss) {
      let Cs = 0,
        ts = !1;
      for (let ks = ss.length - 1; ks >= 0; ks--) {
        let os = ss.charCodeAt(ks) - 48;
        ts && (os *= 2, os > 9 && (os -= 9)), Cs += os, ts = !ts
      }
      return Cs % 10 == 0
    }

    function wz(ss) {
      let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (Bt(ss)) return !1;
      if (Vt(ss)) {
        if (ss = Ht(ss), Cs ? xz.test((ss || "").replace(/[- ]/g, "")) : function(ss) {
            let Cs;
            for (Dz.lastIndex = 0; Cs = Dz.exec(ss);) {
              const ss = Cs[2];
              if (!ss) continue;
              const ts = ss.replace(/[- ]/g, "");
              for (let Cs = 0; ts.length > Cs; Cs++)
                for (const ss of qz) {
                  const ks = Cs + ss;
                  if (ts.length >= ks) {
                    const ss = ts.slice(Cs, ks);
                    if (xz.test(ss) && Mz(ss)) return !0
                  }
                }
            }
            return !1
          }(ss)) return !1;
        if (Cs ? fz.test(ss) : function(ss) {
            let Cs;
            for (Hz.lastIndex = 0; Cs = Hz.exec(ss);) {
              const ss = Cs[1],
                ts = Cs[3];
              if (!(ss && ts && Tz.test(ss) && Tz.test(ts))) return !0
            }
            return !1
          }(ss)) return !1
      }
      return !0
    }

    function Xz(ss) {
      let Cs = rO(ss);
      return Cs = `${Cs} ${Az(ss)}`.trim(), wz(Cs) ? Cs : ""
    }

    function Az(ss) {
      let Cs = "";
      return ss && ss.childNodes && ss.childNodes.length && JP(ss.childNodes, (function(ss) {
        var ts;
        if (ss && "span" === (null === (ts = ss.tagName) || void 0 === ts ? void 0 : ts.toLowerCase())) try {
          const ts = rO(ss);
          Cs = `${Cs} ${ts}`.trim(), ss.childNodes && ss.childNodes.length && (Cs = `${Cs} ${Az(ss)}`.trim())
        } catch (ss) {
          rP.error("[AutoCapture]", ss)
        }
      })), Cs
    }

    function Sz(ss) {
      return ss.replace(/"|\\"/g, '\\"')
    }

    function uz(ss) {
      const Cs = ss.attr__class;
      if (Cs) return St(Cs) ? Cs : UO(Cs)
    }
    const nz = ZP("[Dead Clicks]"),
      vz = () => !0,
      lz = ss => {
        var Cs;
        const ts = !!(null === (Cs = ss.instance.persistence) || void 0 === Cs ? void 0 : Cs.get_property(Ws)),
          ks = ss.instance.config.capture_dead_clicks;
        return Kt(ks) ? ks : !!nt(ks) || ts
      };
    var Vz = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(ss, Cs, ts) {
        this.instance = ss, this.isEnabled = Cs, this.onCapture = ts, this.startIfEnabledOrStop()
      }
      onRemoteConfig(ss) {
        if (!ss.ok) return;
        const Cs = ss.config;
        "captureDeadClicks" in Cs && (this.instance.persistence && this.instance.persistence.register({
          [Ws]: Cs.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(ss) {
        var Cs, ts, ks;
        (null === (Cs = ht.__PosthogExtensions__) || void 0 === Cs ? void 0 : Cs.initDeadClicksAutocapture) ? ss(): null === (ts = ht.__PosthogExtensions__) || void 0 === ts || null === (ks = ts.loadExternalDependency) || void 0 === ks || ks.call(ts, this.instance, "dead-clicks-autocapture", (Cs => {
          Cs ? nz.error("failed to load script", Cs) : ss()
        }))
      }
      _start() {
        var ss;
        if (Ct) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (ss = ht.__PosthogExtensions__) || void 0 === ss ? void 0 : ss.initDeadClicksAutocapture)) {
            const ss = nt(this.instance.config.capture_dead_clicks) ? uo({}, this.instance.config.capture_dead_clicks) : {};
            ss.__onCapture = this.onCapture, this.onCapture && (ss.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = ht.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, ss), this._lazyLoadedDeadClicksAutocapture.start(Ct), nz.info("starting...")
          }
        } else nz.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, nz.info("stopping..."))
      }
    };
    const Gz = ZP("[SegmentIntegration]");

    function az(ss, Cs) {
      let ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const ks = ss.config.segment;
      if (!ks) return Cs();
      const {
        analytics: os,
        filterProperties: Es
      } = (ss => ut(ss.register))(Ps = ks) ? {
        analytics: Ps
      } : Ps;
      var Ps;
      ! function(ss, Cs, ts, ks) {
        const os = Cs => {
            const os = () => Cs.anonymousId() || zO();
            ss.config.get_device_id = os, ks && Cs.id() && (ss.register({
              distinct_id: Cs.id(),
              $device_id: os()
            }), ss.persistence.set_property(AC, QC)), ts(ks ? void 0 : Cs.anonymousId() || void 0)
          },
          Es = Cs.user();
        "then" in Es && ut(Es.then) ? Es.then(os) : os(Es)
      }(ss, os, (ts => {
        os.register(function(ss, Cs) {
          let {
            filterProperties: ts
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || Gz.warn("This browser does not have Promise support, and can not use the segment integration");
          const ks = (ks, os) => {
            if (!os) return ks;
            const Es = !!Cs && ks.event.anonymousId === Cs && !ks.event.userId;
            Es || ks.event.userId || ks.event.anonymousId === ss.get_distinct_id() || (Gz.info("No userId set, resetting PostHog"), ss.reset()), Es || (Cs = void 0), ks.event.userId && ks.event.userId !== ss.get_distinct_id() && (Gz.info("UserId set, identifying with PostHog"), ss.identify(ks.event.userId));
            let Ps = ss.calculateEventProperties(os, ks.event.properties);
            if (!Bt(ts)) {
              const ss = ks.event.properties || {},
                Cs = {};
              for (const ts of Object.keys(Ps)) Xt.call(ss, ts) || (Cs[ts] = Ps[ts]);
              const os = ((ss, Cs) => {
                const ts = St(ss) ? ss : [ss];
                let ks = uo({}, Cs);
                for (const os of ts) try {
                  if (ks = os(ks), Bt(ks)) return null
                } catch (ss) {
                  return Gz.error("Error in Segment filterProperties:", ss), null
                }
                return ks
              })(ts, Cs);
              if (Bt(os)) return ks;
              Ps = os
            }
            return ks.event.properties = Object.assign({}, Ps, ks.event.properties), ks
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: ss => ks(ss, ss.event.event),
            page: ss => ks(ss, YC),
            identify: ss => ks(ss, eC),
            screen: ss => ks(ss, "$screen")
          }
        }(ss, ts, {
          filterProperties: Es
        })).then((() => {
          Cs()
        }), (ss => {
          Gz.error("Failed to register the Segment integration", ss), Cs()
        }))
      }), ts)
    }
    const Fz = "posthog-js";

    function Bz(ss) {
      let {
        organization: Cs,
        projectId: ts,
        prefix: ks,
        severityAllowList: os = ["error"],
        sendExceptionsToPostHog: Es = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return Ps => {
        var Os, zs, hs, ps, xs;
        if ("*" !== os && !os.includes(Ps.level) || !ss.__loaded) return Ps;
        Ps.tags || (Ps.tags = {});
        const Ds = ss.requestRouter.endpointFor("ui", `/project/${ss.config.token}/person/${ss.get_distinct_id()}`);
        Ps.tags["PostHog Person URL"] = Ds, ss.sessionRecordingStarted() && (Ps.tags["PostHog Recording URL"] = ss.get_session_replay_url({
          withTimestamp: !0
        }));
        const qs = (null === (Os = Ps.exception) || void 0 === Os ? void 0 : Os.values) || [],
          fs = qs.map((ss => uo(uo({}, ss), {}, {
            stacktrace: ss.stacktrace ? uo(uo({}, ss.stacktrace), {}, {
              type: "raw",
              frames: (ss.stacktrace.frames || []).map((ss => uo(uo({}, ss), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          Hs = {
            $exception_message: (null === (zs = qs[0]) || void 0 === zs ? void 0 : zs.value) || Ps.message,
            $exception_type: null === (hs = qs[0]) || void 0 === hs ? void 0 : hs.type,
            $exception_level: Ps.level,
            $exception_list: fs,
            $sentry_event_id: Ps.event_id,
            $sentry_exception: Ps.exception,
            $sentry_exception_message: (null === (ps = qs[0]) || void 0 === ps ? void 0 : ps.value) || Ps.message,
            $sentry_exception_type: null === (xs = qs[0]) || void 0 === xs ? void 0 : xs.type,
            $sentry_tags: Ps.tags
          };
        var Ts;
        return Cs && ts && (Hs.$sentry_url = (ks || "https://sentry.io/organizations/") + Cs + "/issues/?project=" + ts + "&query=" + Ps.event_id), Es && (null === (Ts = ss.exceptions) || void 0 === Ts || Ts.sendExceptionEvent(Hs)), Ps
      }
    }
    var bz = class {
        constructor(ss, Cs, ts, ks, os, Es) {
          this.name = Fz, this.setupOnce = function(Ps) {
            Ps(Bz(ss, {
              organization: Cs,
              projectId: ts,
              prefix: ks,
              severityAllowList: os,
              sendExceptionsToPostHog: null == Es || Es
            }))
          }
        }
      },
      cz = class {
        constructor(ss) {
          this._onSessionIdChange = (ss, Cs, ts) => {
            ts && (ts.noSessionId || ts.activityTimeout || ts.sessionPastMaximumLength || ts.crossTabAdoption) && (rP.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: ss,
              changeReason: ts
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
        doPageView(ss, Cs) {
          var ts;
          const ks = this._previousPageViewProperties(ss, Cs);
          return this._currentPageview = {
            pathname: null !== (ts = null == mC ? void 0 : mC.location.pathname) && void 0 !== ts ? ts : "",
            pageViewId: Cs,
            timestamp: ss
          }, this._instance.scrollManager.resetContext(), ks
        }
        doPageLeave(ss) {
          var Cs;
          return this._previousPageViewProperties(ss, null === (Cs = this._currentPageview) || void 0 === Cs ? void 0 : Cs.pageViewId)
        }
        doEvent() {
          var ss;
          return {
            $pageview_id: null === (ss = this._currentPageview) || void 0 === ss ? void 0 : ss.pageViewId
          }
        }
        _previousPageViewProperties(ss, Cs) {
          const ts = this._currentPageview;
          if (!ts) return {
            $pageview_id: Cs
          };
          let ks = {
            $pageview_id: Cs,
            $prev_pageview_id: ts.pageViewId
          };
          const os = this._instance.scrollManager.getContext();
          if (os && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: ss,
              lastScrollY: Cs,
              maxScrollY: ts,
              maxContentHeight: Es,
              lastContentY: Ps,
              maxContentY: Os
            } = os;
            if (!(lt(ss) || lt(Cs) || lt(ts) || lt(Es) || lt(Ps) || lt(Os))) {
              ss = Math.ceil(ss), Cs = Math.ceil(Cs), ts = Math.ceil(ts), Es = Math.ceil(Es), Ps = Math.ceil(Ps), Os = Math.ceil(Os);
              const os = ss > 1 ? Nt(Cs / ss, 0, 1, rP) : 1,
                zs = ss > 1 ? Nt(ts / ss, 0, 1, rP) : 1,
                hs = Es > 1 ? Nt(Ps / Es, 0, 1, rP) : 1,
                ps = Es > 1 ? Nt(Os / Es, 0, 1, rP) : 1;
              ks = IP(ks, {
                $prev_pageview_last_scroll: Cs,
                $prev_pageview_last_scroll_percentage: os,
                $prev_pageview_max_scroll: ts,
                $prev_pageview_max_scroll_percentage: zs,
                $prev_pageview_last_content: Ps,
                $prev_pageview_last_content_percentage: hs,
                $prev_pageview_max_content: Os,
                $prev_pageview_max_content_percentage: ps
              })
            }
          }
          return ts.pathname && (ks.$prev_pageview_pathname = ts.pathname), ts.timestamp && (ks.$prev_pageview_duration = (ss.getTime() - ts.timestamp.getTime()) / 1e3), ks
        }
      };
    const Kz = ["flags", "surveys"],
      Rz = {
        [us]: {
          exposure: "hidden"
        },
        [Vs]: {
          exposure: "hidden"
        },
        [Gs]: {
          exposure: "hidden"
        },
        [cs]: {
          exposure: "hidden"
        },
        [Fs]: {
          exposure: "hidden"
        },
        [bs]: {
          exposure: "hidden"
        },
        [Ks]: {
          exposure: "event"
        },
        [Rs]: {
          exposure: "hidden"
        },
        [rs]: {
          exposure: "hidden"
        },
        [Ls]: {
          exposure: "event"
        },
        [gs]: {
          exposure: "hidden"
        },
        [Us]: {
          exposure: "event"
        },
        [ys]: {
          exposure: "event"
        },
        [Ws]: {
          exposure: "event"
        },
        [is]: {
          exposure: "hidden"
        },
        [Zs]: {
          exposure: "event"
        },
        [Qs]: {
          exposure: "hidden"
        },
        [Is]: {
          exposure: "hidden"
        },
        [sC]: {
          exposure: "hidden"
        },
        [CC]: {
          exposure: "event"
        },
        [Ys]: {
          exposure: "event",
          shouldSkipFromEventProperties: ss => Ft(ss)
        },
        [tC]: {
          exposure: "event"
        },
        [kC]: {
          exposure: "event"
        },
        [oC]: {
          exposure: "event"
        },
        [EC]: {
          exposure: "event"
        },
        [PC]: {
          exposure: "hidden"
        },
        [qs]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Os]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Ps]: {
          exposure: "hidden"
        },
        [zs]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [ws]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [xs]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [Ds]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Xs]: {
          exposure: "hidden"
        },
        [As]: {
          exposure: "hidden"
        },
        [Hs]: {
          exposure: "hidden"
        },
        [fs]: {
          exposure: "hidden"
        },
        [zC]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [hC]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [pC]: {
          exposure: "event"
        },
        [xC]: {
          exposure: "hidden"
        },
        [DC]: {
          exposure: "hidden"
        },
        [qC]: {
          exposure: "hidden"
        },
        [fC]: {
          exposure: "hidden"
        },
        [HC]: {
          exposure: "hidden"
        },
        [TC]: {
          exposure: "event"
        },
        [MC]: {
          exposure: "event"
        },
        [wC]: {
          exposure: "event"
        },
        [XC]: {
          exposure: "event"
        },
        [Ts]: {
          exposure: "hidden"
        },
        [Ms]: {
          exposure: "hidden"
        },
        [OC]: {
          exposure: "event"
        },
        [hs]: {
          exposure: "hidden"
        },
        [ps]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [AC]: {
          exposure: "hidden"
        },
        [SC]: {
          exposure: "hidden"
        },
        [uC]: {
          exposure: "hidden"
        },
        [nC]: {
          exposure: "hidden"
        },
        [vC]: {
          exposure: "hidden"
        },
        [lC]: {
          exposure: "hidden"
        },
        [VC]: {
          exposure: "hidden"
        },
        [ds]: {
          exposure: "event"
        },
        [es]: {
          exposure: "event"
        },
        [Ns]: {
          exposure: "event"
        },
        [ms]: {
          exposure: "event"
        },
        [FC]: {
          exposure: "event"
        },
        [BC]: {
          exposure: "event"
        },
        [bC]: {
          exposure: "hidden"
        },
        [cC]: {
          exposure: "hidden"
        },
        [KC]: {
          exposure: "hidden"
        },
        [RC]: {
          exposure: "hidden"
        },
        [LC]: {
          exposure: "hidden"
        },
        [gC]: {
          exposure: "hidden"
        },
        [UC]: {
          exposure: "hidden"
        },
        [yC]: {
          exposure: "hidden"
        },
        [WC]: {
          exposure: "hidden"
        },
        [iC]: {
          exposure: "event"
        }
      },
      Lz = [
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
      gz = ss => {
        const Cs = Rz[ss];
        if (Cs) return Cs;
        for (const [ts, ks] of Lz)
          if (0 === ss.indexOf(ts)) return ks
      };

    function Uz() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (ks) {
        return
      }
    }
    const yz = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (ks) {
          return !1
        }
      },
      Wz = (ss, Cs) => ss >= Cs && yz(),
      iz = (ss, Cs, ts, ks) => {
        if (0 === ss) {
          if (yz()) {
            const ss = Cs + 1;
            return ss === ts && ks(), ss
          }
          return Cs
        }
        return 0
      },
      rz = (ss, Cs) => {
        try {
          let ts;
          return JSON.stringify(ss, ((ss, Cs) => {
            var ks;
            return yt(Cs) ? (null !== (ks = ts) && void 0 !== ks || (ts = new WeakMap), ts.has(Cs) || ts.set(Cs, NP(Cs)), ts.get(Cs)) : "bigint" == typeof Cs ? Cs.toString() : Cs
          }), Cs)
        } catch (Cs) {
          return Mt(ss)
        }
      },
      Zz = ss => {
        const Cs = null == Ct ? void 0 : Ct.createElement("a");
        return lt(Cs) ? null : (Cs.href = ss, Cs)
      },
      Qz = function(ss, Cs) {
        const ts = ((ss.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let ks;
        for (let os = 0; ts.length > os; os++) {
          const ss = ts[os].split("=");
          if (ss[0] === Cs) {
            ks = ss;
            break
          }
        }
        if (!St(ks) || 2 > ks.length) return "";
        {
          let ss = ks[1];
          try {
            ss = decodeURIComponent(ss)
          } catch (Cs) {
            rP.error("Skipping decoding for malformed query param: " + ss)
          }
          return ss.replace(/\+/g, " ")
        }
      },
      Jz = function(ss, Cs, ts) {
        if (!ss || !Cs || !Cs.length) return ss;
        const ks = ss.split("#"),
          os = ks[1],
          Es = (ks[0] || "").split("?"),
          Ps = Es[1],
          Os = Es[0],
          zs = (Ps || "").split("&"),
          hs = [];
        for (let xs = 0; zs.length > xs; xs++) {
          const ss = zs[xs].split("=");
          St(ss) && (Cs.includes(ss[0]) ? hs.push(ss[0] + "=" + ts) : hs.push(zs[xs]))
        }
        let ps = Os;
        return null != Ps && (ps += "?" + hs.join("&")), null != os && (ps += "#" + os), ps
      },
      Iz = function(ss, Cs) {
        const ts = ss.match(new RegExp(Cs + "=([^&]*)"));
        return ts ? ts[1] : null
      },
      Yz = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      dz = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...Yz],
      ez = "<masked>",
      Nz = ["li_fat_id"];

    function mz(ss, Cs, ts) {
      if (!Ct) return {};
      const ks = Cs ? [...Yz, ...ts || []] : [],
        os = jz(Jz(Ct.URL, ks, ez), ss),
        Es = function() {
          const ss = {};
          return JP(Nz, (function(Cs) {
            const ts = tO(Cs);
            ss[Cs] = ts || null
          })), ss
        }();
      return IP(Es, os)
    }

    function jz(ss, Cs) {
      const ts = dz.concat(Cs || []),
        ks = {};
      return JP(ts, (function(Cs) {
        const ts = Qz(ss, Cs);
        ks[Cs] = ts || null
      })), ks
    }

    function sh(ss) {
      const Cs = function(ss) {
          return ss ? 0 === ss.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === ss.search("https?://(.*)bing.com") ? "bing" : 0 === ss.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === ss.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(ss),
        ts = "yahoo" != Cs ? "q" : "p",
        ks = {};
      if (!Ft(Cs)) {
        ks.$search_engine = Cs;
        const ss = Ct ? Qz(Ct.referrer, ts) : "";
        ss.length && (ks.ph_keyword = ss)
      }
      return ks
    }

    function Ch() {
      return navigator.language || navigator.userLanguage
    }

    function th() {
      const ss = Ch();
      return "string" == typeof ss ? ss.split("-")[0] : void 0
    }
    const kh = "$direct";

    function oh() {
      return (null == Ct ? void 0 : Ct.referrer) || kh
    }

    function Eh(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const ks = ss ? [...Yz, ...Cs || []] : [],
        os = ts ? fo(null == tt ? void 0 : tt.href) : null == tt ? void 0 : tt.href,
        Es = null == os ? void 0 : os.substring(0, 1e3);
      return {
        r: oh().substring(0, 1e3),
        u: Es ? Jz(Es, ks, ez) : void 0
      }
    }

    function Ph(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var ts;
      const {
        r: ks,
        u: os
      } = ss, Es = Cs ? fo(os) : os, Ps = {
        $referrer: ks,
        $referring_domain: null == ks ? void 0 : ks == kh ? kh : null === (ts = Zz(ks)) || void 0 === ts ? void 0 : ts.host
      };
      if (Es) {
        Ps.$current_url = Es;
        const ss = Zz(Es);
        Ps.$host = null == ss ? void 0 : ss.host, Ps.$pathname = null == ss ? void 0 : ss.pathname;
        const Cs = jz(Es);
        IP(Ps, Cs)
      }
      if (ks) {
        const ss = sh(ks);
        IP(Ps, ss)
      }
      return Ps
    }

    function Oh() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (ks) {
        return
      }
    }
    const zh = {
        flags: ps,
        surveys: hC
      },
      hh = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      ph = ss => `${ss}_cookie_identity_change_pending`,
      xh = ss => {
        let Cs = "",
          ts = 0;
        for (const ks of ss) {
          const ss = encodeURIComponent(JSON.stringify(ks).slice(1, -1)).length;
          if (ts + ss > 1e3) break;
          Cs += ks, ts += ss
        }
        return Cs
      },
      Dh = "main",
      qh = [qs, Os, zs, ws, xs, ps, Ds, Hs],
      fh = ss => -1 !== qh.indexOf(ss),
      Hh = [Fs, bs],
      Th = ss => -1 !== Hh.indexOf(ss),
      Mh = (ss, Cs) => {
        try {
          return JSON.stringify(ss) === JSON.stringify(Cs)
        } catch (Es) {
          return ss === Cs
        }
      },
      wh = ss => {
        if (!ss) return {};
        const Cs = JSON.parse(ss);
        return nt(Cs) ? Cs : {}
      },
      Xh = (ss, Cs) => {
        JP(ss, ((ts, ks) => {
          const os = gz(ks);
          os && "event" !== os.exposure || {}.hasOwnProperty.call(Cs, ks) || delete ss[ks]
        }))
      };
    var Ah = class {
      constructor(ss, Cs) {
        let ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !ss.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = ss, this._ownsSplitStorage = ts, this.props = {}, this._campaign_params_url = void 0, this._name = (ss => {
            let Cs = "";
            return ss.token && (Cs = ss.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), ss.persistence_name ? "ph_" + ss.persistence_name : "ph_" + Cs + "_posthog"
          })(ss), this._disabled = ss.disable_persistence || !!Cs, this.IH = this._buildStorage(ss), this._splitStorage = this._resolveSplitStorage(ss), this.load(ks), this._markLoadedCrossTabFeatureFlagChangesPending(), ss.debug && rP.info("Persistence loaded", ss.persistence, uo({}, this.props)), this.update_config(ss, ss, Cs), this.save(), mC) {
          const ss = () => this.flush();
          sO(mC, "beforeunload", ss, {
            capture: !1
          }), sO(mC, "pagehide", ss, {
            capture: !1
          }), this._onStorage = ss => {
            if (this._splitStorageEligible && (!ss.storageArea || ss.storageArea === (null == mC ? void 0 : mC.localStorage)) && ss.key)
              if (ss.key !== this._name) {
                if (this._splitStorage) {
                  const Cs = Kz.find((Cs => ss.key === this._groupEntryName(Cs)));
                  Cs && this._syncCrossTabFeatureFlagProperties(ss.key, Cs)
                }
              } else this._syncCrossTabFeatureFlagProperties(ss.key, Dh)
          }, sO(mC, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(ss) {
        Object.entries(ss).forEach((ss => {
          let [Cs, ts] = ss;
          const ks = this._pendingCrossTabFeatureFlagChanges.get(Cs);
          if (!fh(Cs) || !0 === ks) return;
          if (!0 === ts) return void this._setCrossTabFeatureFlagChangesPending(Cs, !0);
          const os = new Set(ks || []);
          ts.forEach((ss => os.add(ss))), os.size && this._setCrossTabFeatureFlagChangesPending(Cs, os)
        }))
      }
      onCrossTabFeatureFlagChange(ss) {
        return this._crossTabFeatureFlagHandlers.add(ss), () => this._crossTabFeatureFlagHandlers.delete(ss)
      }
      destroy() {
        this._onStorage && mC && (mC.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(ss, Cs) {
        let ts, ks, os = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (ks = HO._get(ss), Ft(ks)) {
            const ss = this._slotWriteState(Cs);
            return ss.storageValue = null, Cs !== Dh && (ss.persisted = !1), !1
          }
          ts = wh(ks)
        } catch (ss) {
          return !1
        }
        const Es = Cs === Dh ? ts : HO._parse(this._name);
        if (Es && this._hasCrossTabFeatureFlagIdentityMismatch(Es)) return !1;
        const Ps = this._mergeCrossTabFeatureFlagProperties(ts, Cs, os);
        return Cs === Dh && this._splitStorage && !Mh(this._partitionProps().main, ts) || this._rememberCrossTabStorageFingerprint(ts, Cs, !0, ks), Ps
      }
      _hasCrossTabFeatureFlagIdentityMismatch(ss) {
        const Cs = this.props[ns],
          ts = ss[ns];
        return !lt(Cs) && !lt(ts) && Cs !== ts
      }
      _rememberCrossTabStorageFingerprint(ss, Cs, ts, ks) {
        const os = this._slotWriteState(Cs);
        os.storageValue = ks, Cs !== Dh && (os.persisted = ts);
        try {
          os.fingerprint = this._entryFingerprint(ss, Cs)
        } catch (ss) {
          os.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(ss, Cs, ts) {
        let ks = !1;
        return qh.forEach((ts => {
          var os;
          const Es = null === (os = gz(ts)) || void 0 === os ? void 0 : os.storageGroup;
          if (Cs === Dh && this._splitStorage && Es || Cs !== Dh && Es !== Cs) return;
          const Ps = ts in ss,
            Os = this._mergePendingCrossTabFeatureFlagChanges(ts, Ps ? ss[ts] : void 0),
            zs = this._pendingCrossTabFeatureFlagChanges.has(ts) ? ts in this.props : Ps;
          zs === ts in this.props && Mh(Os, this.props[ts]) || (zs ? this._setProp(ts, Os, !1) : this._deleteProp(ts, !1), ks = !0)
        })), ks && ts && this._crossTabFeatureFlagHandlers.forEach((ss => ss())), ks
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const ss = HO._get(this._name),
            Cs = this._slotWriteState(Dh);
          let ts, ks = !1,
            os = !1;
          if (ss !== Cs.storageValue)
            if (Ft(ss)) Cs.storageValue = null;
            else {
              if (ts = wh(ss), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(ts), this._crossTabFeatureFlagIdentityMismatch) return !1;
              os = this._mergeCrossTabFeatureFlagProperties(ts, Dh, !1), !this._splitStorage || Mh(this._partitionProps().main, ts) ? this._rememberCrossTabStorageFingerprint(ts, Dh, !0, ss) : Cs.storageValue = ss, ks = !0
            } return this._splitStorage && Kz.forEach((ss => {
            const Cs = HO._get(this._groupEntryName(ss)),
              Es = this._slotWriteState(ss),
              Ps = ts || {},
              Os = ks && qh.some((Cs => {
                var ts;
                return (null === (ts = gz(Cs)) || void 0 === ts ? void 0 : ts.storageGroup) === ss && Cs in Ps
              }));
            if (Cs === Es.storageValue && !Os) return;
            if (Ft(Cs)) return Es.storageValue = null, Es.persisted = !1, void(Os && (os = this._mergeCrossTabFeatureFlagProperties(Ps, ss, !1) || os));
            const zs = wh(Cs);
            os = this._mergeCrossTabFeatureFlagProperties(zs, ss, !1) || os, this._rememberCrossTabStorageFingerprint(zs, ss, !0, Cs)
          })), os
        } catch (ks) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(ss, Cs) {
        this._pendingCrossTabFeatureFlagChanges.set(ss, Cs);
        const ts = gz(ss);
        (null == ts ? void 0 : ts.volatile) || (this._slotWriteState((this._splitStorage ? null == ts ? void 0 : ts.storageGroup : void 0) || Dh).fingerprint = void 0, this._markGroupDirty(ss))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        qh.forEach((ss => this._pendingCrossTabFeatureFlagChanges.set(ss, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const ss = HO._get(this._name),
            Cs = wh(ss);
          this._slotWriteState(Dh).storageValue = ss, qh.forEach((ss => {
            var ts;
            const ks = this._splitStorage ? null === (ts = gz(ss)) || void 0 === ts ? void 0 : ts.storageGroup : void 0,
              os = ks ? HO._get(this._groupEntryName(ks)) : null;
            if (ks) {
              const ss = this._slotWriteState(ks);
              ss.storageValue = os, ss.persisted = !Ft(os)
            }
            const Es = ks && !Ft(os) ? wh(os) : Cs;
            ss in this.props ? this._markPendingCrossTabFeatureFlagChanges(ss, Es[ss], this.props[ss]) : ss in Es && this._setCrossTabFeatureFlagChangesPending(ss, !0)
          }))
        } catch (ks) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(ss, Cs) {
        const ts = this._pendingCrossTabFeatureFlagChanges.get(ss);
        if (!ts) return Cs;
        if (!0 === ts) return this.props[ss];
        if ("$active_feature_flags" === ss) {
          const ks = new Set(St(Cs) ? Cs : []),
            os = new Set(St(this.props[ss]) ? this.props[ss] : []);
          return ts.forEach((ss => os.has(ss) ? ks.add(ss) : ks.delete(ss))), Array.from(ks)
        }
        const ks = nt(Cs) ? uo({}, Cs) : {},
          os = nt(this.props[ss]) ? this.props[ss] : {};
        return ts.forEach((ss => {
          ss in os ? ks[ss] = os[ss] : delete ks[ss]
        })), ks
      }
      _markPendingCrossTabFeatureFlagChanges(ss, Cs, ts) {
        if (!fh(ss)) return;
        const ks = this._pendingCrossTabFeatureFlagChanges.get(ss);
        if (!0 === ks) return;
        let os = Cs;
        if (this._splitStorageEligible) try {
          var Es;
          const Cs = this._splitStorage ? null === (Es = gz(ss)) || void 0 === Es ? void 0 : Es.storageGroup : void 0,
            ts = Cs ? this._groupEntryName(Cs) : this._name;
          os = wh(HO._get(ts))[ss]
        } catch (ss) {}
        const Ps = new Set(ks || []);
        if ("$active_feature_flags" === ss) {
          if (!lt(Cs) && !St(Cs) || !lt(os) && !St(os) || !St(ts)) return void this._setCrossTabFeatureFlagChangesPending(ss, !0);
          const ks = new Set(Cs || []),
            Es = new Set(os || []),
            Os = new Set(ts);
          new Set([...ks, ...Os]).forEach((ss => {
            ks.has(ss) !== Os.has(ss) && Ps.add(ss)
          })), Ps.forEach((ss => {
            Es.has(ss) === Os.has(ss) && Ps.delete(ss)
          }))
        } else {
          if (!nt(ts)) return void(Mh(os, ts) ? this._pendingCrossTabFeatureFlagChanges.delete(ss) : this._setCrossTabFeatureFlagChangesPending(ss, !0));
          {
            if (!lt(Cs) && !nt(Cs) || lt(Cs) && vt(ts) && lt(os)) return void this._setCrossTabFeatureFlagChangesPending(ss, !0);
            const ks = nt(Cs) ? Cs : {},
              Es = nt(os) ? os : {};
            new Set([...Object.keys(ks), ...Object.keys(ts)]).forEach((ss => {
              ss in ks == ss in ts && Mh(ks[ss], ts[ss]) || Ps.add(ss)
            })), Ps.forEach((ss => {
              ss in Es == ss in ts && Mh(Es[ss], ts[ss]) && Ps.delete(ss)
            }))
          }
        }
        Ps.size ? this._setCrossTabFeatureFlagChangesPending(ss, Ps) : this._pendingCrossTabFeatureFlagChanges.delete(ss)
      }
      _saveDebounceMs() {
        var ss;
        const Cs = null === (ss = this._config) || void 0 === ss ? void 0 : ss.persistence_save_debounce_ms;
        return bt(Cs) && Cs > 0 ? Cs : 0
      }
      _rememberCurrentCookieProperties(ss) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (ss) try {
            const Cs = SO(ss, this._config.cookie_persisted_properties || []),
              ts = nO(Cs, this._config.cookie_persisted_properties || []),
              ks = JSON.stringify(Cs) + "|" + JSON.stringify(ts),
              os = qO._get(this._name) || void 0;
            os && lO(this._name, os) === ks && (this._lastSeenCookiePropertiesFingerprint = ks, this._lastSeenMainCookieValue = os)
          } catch (ss) {} else try {
            const ss = qO._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = ss ? lO(this._name, ss) : void 0, this._lastSeenMainCookieValue = ss
          } catch (ss) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(ss) {
        let Cs, ts = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !ts || this._cookieSyncSuppressed || !ss.cookieWinsOnConflict || "localstorage+cookie" !== ss.persistence.toLowerCase()) return !1;
        try {
          Cs = qO._get(this._name) || void 0
        } catch (ss) {}
        if (!Cs || Cs === this._lastSeenMainCookieValue) return !1;
        const ks = lO(this._name, Cs);
        let os;
        try {
          os = AO(JSON.parse(Cs))
        } catch (ss) {
          return !1
        }
        if ((qO._get(this._name) || void 0) !== Cs) return !1;
        this._lastSeenCookiePropertiesFingerprint = ks, this._lastSeenMainCookieValue = Cs;
        const Es = vO(this._name, Cs),
          Ps = [...MO, ...Es.properties],
          Ds = {};
        if (Object.keys(os).forEach((ss => {
            const Cs = os[ss];
            (lt(Cs) || Ft(Cs) || "" === Cs || "$user_state" === ss && "anonymous" !== Cs && "identified" !== Cs) && (Ds[ss] = !0, delete os[ss])
          })), vt(os)) return !1;
        const Ms = "distinct_id" in os || "anonymous" === os.$user_state || "identified" === os.$user_state,
          Xs = this.props,
          As = Xs[ns],
          Ss = Xs[AC],
          us = IP({}, Xs);
        [...MO, ...ss.cookie_persisted_properties || []].forEach((ss => {
          if (-1 !== Ps.indexOf(ss) && !(ss in os) && !Ds[ss] && (Ms || "distinct_id" !== ss && "$user_state" !== ss)) {
            const Cs = us[ss];
            (Es.isValid || -1 === MO.indexOf(ss) || !1 !== Cs && 0 !== Cs) && delete us[ss]
          }
        })), this.props = IP(us, os), qh.forEach((ss => {
          const Cs = ss in this.props;
          ss in Xs === Cs && Mh(Xs[ss], this.props[ss]) || (Cs ? this._markPendingCrossTabFeatureFlagChanges(ss, Xs[ss], this.props[ss]) : this._setCrossTabFeatureFlagChangesPending(ss, !0))
        })), !Ms || "$user_state" in os || "$user_state" in this.props || this._setProp(AC, ZC);
        const vs = this.props[ns],
          ls = this.props[AC];
        return !Ms || vs === As && ls === Ss || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, FO._set(ph(this._name), !0), this._deleteProp(Hs), this._deleteProp(Os), this._deleteProp(qs), this._deleteProp(zs), this._deleteProp(ws), this._deleteProp(xs), this._deleteProp(ps), this._deleteProp(hs), this._deleteProp(Ts), "anonymous" !== ls || "identified" !== Ss && "anonymous" !== os.$user_state && (lt(As) || vs === As) || (Xh(this.props, os), this._deleteProp(fs)), "identified" === ls ? this.props.$user_id = vs : delete this.props.$user_id, this._deleteProp(Vs)), !0
      }
      consumeCookieIdentityChange() {
        const ss = ph(this._name),
          Cs = this._cookieIdentityChangePending || !!FO._get(ss);
        return this._cookieIdentityChangePending = !1, Cs && FO._remove(ss), Cs
      }
      _beginCookieSyncSuppression() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !ss || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (lt(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[Dh], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          ss ? this._publishSuppressedCookieSnapshot() : lt(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(ss) {
        -1 === hh.indexOf(ss.persistence.toLowerCase()) && (rP.critical("Unknown persistence type " + ss.persistence + "; falling back to localStorage+cookie"), ss.persistence = "localStorage+cookie");
        const Cs = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const ks = [...MO, ...ss];
          return uo(uo({}, HO), {}, {
            _parse(ss) {
              try {
                let Es, Ps = {};
                try {
                  Es = qO._get(ss) || void 0, Ps = Es ? AO(JSON.parse(Es)) : {}
                } catch (ss) {}
                const Os = JSON.parse(HO._get(ss) || "{}");
                let zs;
                if (Cs) {
                  const Cs = vO(ss, Es),
                    ts = [...MO, ...Cs.properties],
                    hs = {};
                  Object.keys(Ps).forEach((ss => {
                    const Cs = Ps[ss];
                    Ft(Cs) || "" === Cs || "$user_state" === ss && "anonymous" !== Cs && "identified" !== Cs || (hs[ss] = Cs)
                  }));
                  const ps = "distinct_id" in hs || "anonymous" === hs.$user_state || "identified" === hs.$user_state;
                  if (Object.keys(hs).length > 0) {
                    var os;
                    const ss = Os[ns],
                      Es = null !== (os = Os.$user_state) && void 0 !== os ? os : ZC;
                    ks.forEach((ss => {
                      if (-1 !== ts.indexOf(ss) && !(ss in Ps) && (ps || "distinct_id" !== ss && "$user_state" !== ss)) {
                        const ts = Os[ss];
                        (Cs.isValid || -1 === MO.indexOf(ss) || !1 !== ts && 0 !== ts) && delete Os[ss]
                      }
                    })), !ps || "$user_state" in Ps || "$user_state" in Os || (Os[AC] = ZC), !ps || ("distinct_id" in hs ? hs[ns] : Os[ns]) === ss && ("$user_state" in hs ? hs[AC] : Os[AC]) === Es || (TO.forEach((ss => delete Os[ss])), "identified" === hs.$user_state && "distinct_id" in hs ? Os.$user_id = hs[ns] : delete Os.$user_id, "identified" !== hs.$user_state && (delete Os[OC], delete Os[fs]), delete Os.__alias)
                  }
                  zs = IP(Os, hs)
                } else zs = IP(Ps, Os);
                return ts() || HO._set(ss, zs), zs
              } catch (ss) {}
              return null
            },
            _set(ts, ks, os, Es, Ps, Os) {
              const zs = HO._set(ts, ks, void 0, void 0, Os);
              try {
                const hs = SO(ks, ss);
                if (Object.keys(hs).length) {
                  if (Cs) {
                    const Cs = wO(ts),
                      ps = nO(hs, ss);
                    if (qO._set(Cs, ps, os, Es, Ps, Os), qO._get(Cs) !== JSON.stringify(ps)) {
                      qO._remove(Cs, Es);
                      const ss = SO(ks);
                      return qO._set(ts, ss, os, Es, Ps, Os), zs
                    }
                  }
                  qO._set(ts, hs, os, Es, Ps, Os)
                }
              } catch (ss) {
                HO._error(ss)
              }
              return zs
            },
            _remove(ss, Cs) {
              try {
                null == mC || mC.localStorage.removeItem(ss), qO._remove(ss, Cs), qO._remove(wO(ss), Cs)
              } catch (ss) {
                HO._error(ss)
              }
            }
          })
        }(ss.cookie_persisted_properties || [], ss.cookieWinsOnConflict, (() => !!this._disabled));
        let ts, ks = !1,
          os = !1;
        const Es = ss.persistence.toLowerCase();
        return "localstorage" === Es && HO._is_supported() ? (ts = HO, os = !0) : "localstorage+cookie" === Es && Cs._is_supported() ? (ts = Cs, os = !0, ks = !0) : "sessionstorage" === Es && FO._is_supported() ? ts = FO : "memory" === Es ? ts = GO : "cookie" === Es && qO._is_supported() ? (ts = qO, ks = !0) : Cs._is_supported() ? (ts = Cs, os = !0, ks = !0) : qO._is_supported() ? (ts = qO, ks = !0) : ts = GO, this._splitStorageEligible = os, this._storesIdentityInCookie = ks, ts
      }
      _groupEntryName(ss) {
        return `${this._name}__${ss}`
      }
      _resolveSplitStorage(ss) {
        return this._splitStorageEligible && !!ss.split_storage
      }
      properties() {
        const ss = {};
        return JP(this.props, ((Cs, ts) => {
          const ks = gz(ts);
          if (!ks || "event" === ks.exposure) {
            var os;
            if (null == ks || null === (os = ks.shouldSkipFromEventProperties) || void 0 === os ? void 0 : os.call(ks, Cs)) return;
            ss[ts] = Cs
          }
        })), ss
      }
      load() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !ss) return;
        const Cs = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          ts = Cs ? HO._parse(this._name) : null;
        let ks = {};
        if (Cs) try {
          ks = AO(qO._parse(this._name)), JP(ks, ((ss, Cs) => {
            (lt(ss) || Ft(ss) || "" === ss) && delete ks[Cs]
          }))
        } catch (ss) {}
        const os = this.IH._parse(this._name);
        if (os && (this.props = IP({}, os)), this._splitStorage && this._loadGroupEntries(), Cs && os) {
          var Es, Ps;
          const ss = null == ts ? void 0 : ts[ns],
            Cs = null !== (Es = null == ts ? void 0 : ts.$user_state) && void 0 !== Es ? Es : ZC,
            Os = os[ns],
            zs = null !== (Ps = os.$user_state) && void 0 !== Ps ? Ps : ZC;
          if (Os !== ss || zs !== Cs) {
            this._cookieIdentityChangePending = !0, this._disabled || FO._set(ph(this._name), !0);
            const ts = IP({}, this.props);
            TO.forEach((ss => delete ts[ss])), "anonymous" !== zs || "identified" !== Cs && "anonymous" !== ks.$user_state && (lt(ss) || Os === ss) || (Xh(ts, ks), delete ts[fs]), this.props = ts;
            const os = new Set;
            TO.forEach((ss => {
              var Cs;
              const ts = null === (Cs = gz(ss)) || void 0 === Cs ? void 0 : Cs.storageGroup;
              ts && os.add(ts)
            })), os.forEach((ss => {
              if (this._disabled) return;
              const Cs = {};
              JP(this.props, ((ts, ks) => {
                var os;
                (null === (os = gz(ks)) || void 0 === os ? void 0 : os.storageGroup) === ss && (Cs[ks] = ts)
              })), vt(Cs) ? (HO._remove(this._groupEntryName(ss)), this._slotState[ss] = {}) : HO._set(this._groupEntryName(ss), Cs) && (this._slotState[ss] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(Cs, ss)
              })
            }))
          }
        }
        FO._get(ph(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const ss of Kz) {
          const Cs = HO._parse(this._groupEntryName(ss));
          if (Cs && !vt(Cs)) {
            const ts = this._slotWriteState(ss);
            ts.persisted = !0, this._mainCarriesGroupKey(ss) || (ts.fingerprint = this._entryFingerprint(Cs, ss)), this._groupEntryIsStale(ss, Cs) || IP(this.props, Cs)
          }
        }
      }
      _mainCarriesGroupKey(ss) {
        return Object.keys(this.props).some((Cs => {
          var ts;
          return (null === (ts = gz(Cs)) || void 0 === ts ? void 0 : ts.storageGroup) === ss
        }))
      }
      _groupEntryIsStale(ss, Cs) {
        const ts = zh[ss];
        if (!ts) return !1;
        const ks = Cs[ts],
          os = this.props[ts];
        return bt(ks) && bt(os) && os > ks
      }
      refreshKey(ss) {
        var Cs;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(ss)) return;
        const ts = this._splitStorage ? null === (Cs = gz(ss)) || void 0 === Cs ? void 0 : Cs.storageGroup : void 0,
          ks = ts ? HO._parse(this._groupEntryName(ts)) : this.IH._parse(this._name);
        if (ks && ss in ks) this._setProp(ss, ks[ss], !1);
        else {
          if (ts) {
            const Cs = this.IH._parse(this._name);
            if (Cs && ss in Cs) return void this._setProp(ss, Cs[ss], !1)
          }
          this._deleteProp(ss, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const ss = this._saveDebounceMs();
        ss > 0 ? lt(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), ss)) : this._writeNow()
      }
      flush() {
        lt(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !ss) return;
        ss || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || Hh.forEach((ss => this.refreshKey(ss))));
        const Cs = !ss && !this._storageMigrationInProgress;
        Cs || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const ts = !!Cs && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && rP.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(ts && this._crossTabFeatureFlagHandlers.forEach((ss => ss())));
        const ks = this._writeEntry(this.IH, this._name, this.props, Dh);
        "written" === ks && this._rememberCurrentCookieProperties(this.props), "failed" !== ks && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), ts && this._crossTabFeatureFlagHandlers.forEach((ss => ss()))
      }
      _writeNowSplit() {
        const {
          main: ss,
          groups: Cs
        } = this._partitionProps(), ts = this._writeEntry(this.IH, this._name, ss, Dh);
        "written" === ts && this._rememberCurrentCookieProperties(ss), "failed" !== ts && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), qh.forEach((ss => {
          var Cs;
          (null === (Cs = gz(ss)) || void 0 === Cs ? void 0 : Cs.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(ss)
        })));
        for (const os of Kz) {
          var ks;
          const ss = Cs[os];
          if (vt(ss) && !(null === (ks = this._slotState[os]) || void 0 === ks ? void 0 : ks.persisted)) {
            qh.forEach((ss => {
              var Cs;
              (null === (Cs = gz(ss)) || void 0 === Cs ? void 0 : Cs.storageGroup) === os && this._pendingCrossTabFeatureFlagChanges.delete(ss)
            }));
            continue
          }
          const ts = this._writeEntry(HO, this._groupEntryName(os), ss, os);
          "failed" !== ts && qh.forEach((ss => {
            const Cs = gz(ss);
            (null == Cs ? void 0 : Cs.storageGroup) !== os || "written" !== ts && Cs.volatile || this._pendingCrossTabFeatureFlagChanges.delete(ss)
          }))
        }
      }
      _partitionProps() {
        const ss = {},
          Cs = {
            flags: {},
            surveys: {}
          };
        return JP(this.props, ((ts, ks) => {
          var os;
          const Es = null === (os = gz(ks)) || void 0 === os ? void 0 : os.storageGroup;
          Es ? Cs[Es][ks] = ts : ss[ks] = ts
        })), {
          main: ss,
          groups: Cs
        }
      }
      _entryFingerprint(ss, Cs) {
        if (Cs === Dh) return JSON.stringify(ss) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const ts = {};
        return JP(ss, ((ss, Cs) => {
          var ks;
          ts[Cs] = (null === (ks = gz(Cs)) || void 0 === ks ? void 0 : ks.volatile) ? "__volatile__" : ss
        })), JSON.stringify(ts)
      }
      _writeEntry(ss, Cs, ts, ks) {
        const os = this._slotWriteState(ks);
        if (ks !== Dh && !os.HH && !lt(os.fingerprint)) return "skipped";
        let Es;
        try {
          if (Es = this._entryFingerprint(ts, ks), Es === os.fingerprint) return os.HH = !1, "skipped"
        } catch (ss) {
          Es = void 0
        }
        return ss._set(Cs, ts, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (os.HH = !1, ks !== Dh && (os.persisted = !0), lt(Es) || (os.fingerprint = Es), this._splitStorageEligible && (os.storageValue = HO._get(Cs)), "written") : (this._config.debug && rP.warn(`failed to persist storage entry "${Cs}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: ss = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), lt(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.IH._remove(this._name, !1), this.IH._remove(this._name, !0), !ss && this._ownsSplitStorage)
          for (const Cs of Kz) HO._remove(this._groupEntryName(Cs));
        ss ? delete this._slotState[Dh] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(ss, Cs, ts) {
        if (nt(ss)) {
          this.syncCookieProperties(), lt(Cs) && (Cs = "None"), this._expire_days = lt(ts) ? this._default_expiry : ts;
          let ks = !1;
          if (JP(ss, ((ss, ts) => {
              this.props.hasOwnProperty(ts) && this.props[ts] !== Cs || (this._setProp(ts, ss), ks = !0)
            })), ks) return this.save(), !0
        }
        return !1
      }
      register(ss, Cs) {
        if (nt(ss)) {
          this.syncCookieProperties(), this._expire_days = lt(Cs) ? this._default_expiry : Cs;
          let ts = !1;
          if (JP(ss, ((Cs, ks) => {
              ss.hasOwnProperty(ks) && (this.props[ks] !== Cs || nt(Cs) || St(Cs)) && (this._setProp(ks, Cs), ts = !0)
            })), ts) return this.save(), !0
        }
        return !1
      }
      unregister(ss) {
        this.syncCookieProperties();
        const Cs = "string" == typeof ss ? [ss] : ss;
        let ts = !1;
        for (const ks of Cs) ks in this.props && (this._deleteProp(ks), ts = !0);
        ts && this.save()
      }
      update_campaign_params() {
        const ss = null == Ct ? void 0 : Ct.URL;
        if (ss === this._campaign_params_url) return;
        const Cs = mz(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          ts = !vt(eP(Cs));
        return ts && this.register(Cs), this._campaign_params_url = ss, ts ? Cs : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const ss = null == Ct ? void 0 : Ct.referrer;
          return ss ? sh(ss) : {}
        }())
      }
      update_referrer_info() {
        var ss;
        this.register_once({
          $referrer: oh(),
          $referring_domain: (null == Ct ? void 0 : Ct.referrer) && (null === (ss = Zz(Ct.referrer)) || void 0 === ss ? void 0 : ss.host) || kh
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const ss = Eh(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [lC]: this._storesIdentityInCookie ? {
            r: xh(ss.r),
            u: ss.u ? xh(ss.u) : void 0
          } : ss
        }, void 0)
      }
      get_initial_props() {
        const ss = {};
        JP([vC, nC], (Cs => {
          const ts = this.props[Cs];
          ts && JP(ts, (function(Cs, ts) {
            ss["$initial_" + Tt(ts)] = Cs
          }))
        }));
        const Cs = this.props[lC];
        if (Cs) {
          const ts = function(ss) {
            const Cs = Ph(ss, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              ts = {};
            return JP(Cs, (function(ss, Cs) {
              ts[`$initial_${Tt(Cs)}`] = ss
            })), ts
          }(Cs, this._config.disable_capture_url_hashes);
          IP(ss, ts)
        }
        return ss
      }
      safe_merge(ss) {
        return JP(this.props, (function(Cs, ts) {
          ts in ss || (ss[ts] = Cs)
        })), ss
      }
      update_config(ss, Cs, ts) {
        const ks = ss.persistence !== Cs.persistence,
          os = !((ss, Cs) => {
            if (ss.length !== Cs.length) return !1;
            const ts = [...ss].sort(),
              ks = [...Cs].sort();
            return ts.every(((ss, Cs) => ss === ks[Cs]))
          })(ss.cookie_persisted_properties || [], Cs.cookie_persisted_properties || []),
          Es = ks || os,
          Ps = ss.cookieWinsOnConflict !== Cs.cookieWinsOnConflict,
          Os = ss.disable_persistence || !!ts,
          zs = !!this._disabled && !Os;
        Os || this._syncCookieProperties(Cs, zs), this._config = ss, !Os && (ks || os || Ps) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(uo(uo({}, ss), {}, {
          cookie_persisted_properties: Cs.cookie_persisted_properties
        }), zs));
        const hs = Es || Ps ? this._buildStorage(ss) : this.IH;
        this._truncateExistingPersonInfoForCookie();
        const ps = this._resolveSplitStorage(ss),
          xs = Es || ps !== this._splitStorage,
          Ds = !Os && (xs || ss.cross_subdomain_cookie !== this._cross_subdomain || ss.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(zs);
        this._storageMigrationInProgress = xs;
        try {
          if (this._default_expiry = this._expire_days = ss.cookie_expiration, this.set_disabled(Os), this.set_cross_subdomain(ss.cross_subdomain_cookie), this.set_secure(ss.secure_cookie), xs) {
            const ss = this.props;
            this.clear(), this.IH = hs, this._splitStorage = ps, this.props = ss, this.save()
          } else Ps && (this.IH = hs, Os || (delete this._slotState[Dh], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, Ds && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const ss = this.props[lC];
        if (!this._storesIdentityInCookie || !nt(ss) || "string" != typeof ss.r) return;
        const Cs = xh(ss.r),
          ts = "string" == typeof ss.u ? xh(ss.u) : ss.u;
        Cs === ss.r && ts === ss.u || this._setProp(lC, uo(uo({}, ss), {}, {
          r: Cs,
          u: ts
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
      set_event_timer(ss, Cs) {
        const ts = this.props.__timers || {};
        ts[ss] = Cs, this._setProp(cs, ts), this.save()
      }
      remove_event_timer(ss) {
        const Cs = this.props.__timers || {},
          ts = Cs[ss];
        return lt(ts) || (delete Cs[ss], this._setProp(cs, Cs), this.save()), ts
      }
      get_property(ss) {
        return this.props[ss]
      }
      set_property(ss, Cs) {
        this._setProp(ss, Cs), this.save()
      }
      _setProp(ss, Cs) {
        let ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var ks;
        const os = this.props[ss];
        this.props[ss] = Cs, ts && ("distinct_id" !== ss && "$user_state" !== ss || os === Cs || (this._localIdentityChangePending = !0), Th(ss) && !Mh(os, Cs) && this._metaIdentifierChangePending.add(ss), this._markPendingCrossTabFeatureFlagChanges(ss, os, Cs), (null === (ks = gz(ss)) || void 0 === ks ? void 0 : ks.volatile) || this._markGroupDirty(ss))
      }
      _deleteProp(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[ss], Cs && (fh(ss) && this._setCrossTabFeatureFlagChangesPending(ss, !0), Th(ss) && this._metaIdentifierChangePending.add(ss), this._markGroupDirty(ss))
      }
      _markGroupDirty(ss) {
        var Cs;
        const ts = null === (Cs = gz(ss)) || void 0 === Cs ? void 0 : Cs.storageGroup;
        ts && (this._slotWriteState(ts).HH = !0)
      }
      _slotWriteState(ss) {
        return this._slotState[ss] || (this._slotState[ss] = {})
      }
    };
    const Sh = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      uh = "events",
      nh = "cancelEvents",
      vh = "popover",
      lh = "api",
      Vh = "widget",
      Gh = "survey shown",
      ah = "survey dismissed",
      Fh = "survey sent",
      Bh = "$survey_id",
      bh = "$survey_iteration",
      ch = "$survey_last_seen_date",
      Kh = "popover",
      Rh = "inline";

    function Lh(ss) {
      let Cs = !0;
      return {
        dispose() {
          if (Cs) {
            Cs = !1;
            const ts = ss();
            ts && ut(ts.then) && ts.then(void 0, (() => {}))
          }
        }
      }
    }
    const gh = "product tour shown",
      Uh = "$product_tour_last_seen_date",
      yh = "$product_tour_type",
      Wh = ZP("[RateLimiter]");
    var ih = class {
      constructor(ss) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = ss => {
          const Cs = ss.text;
          if (Cs && Cs.length) try {
            (JSON.parse(Cs).quota_limited || []).forEach((ss => {
              Wh.info(`${ss||"events"} is quota limited.`), this.serverLimits[ss] = (new Date).getTime() + 6e4
            }))
          } catch (ss) {
            return void Wh.warn(`could not rate limit - continuing. Error: "${null==ss?void 0:ss.message}"`, {
              text: Cs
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
        var Cs, ts, ks;
        const {
          captureEventsBurstLimit: os,
          captureEventsPerSecond: Es
        } = this, Ps = (new Date).getTime(), Os = null !== (Cs = null === (ts = this.instance.persistence) || void 0 === ts ? void 0 : ts.get_property("$capture_rate_limit")) && void 0 !== Cs ? Cs : {
          tokens: os,
          last: Ps
        };
        Os.tokens += (Ps - Os.last) / 1e3 * Es, Os.last = Ps, Os.tokens > os && (Os.tokens = os);
        const zs = 1 > Os.tokens;
        if (zs || ss || (Os.tokens = Math.max(0, Os.tokens - 1)), zs && !ss) {
          const ss = (bt(Os.dropped) ? Os.dropped : 0) + 1;
          Os.dropped = ss, !this.lastEventRateLimited && this._captureWarning(ss) && (Os.dropped = 0)
        }
        return this.lastEventRateLimited = zs, null === (ks = this.instance.persistence) || void 0 === ks || ks.set_property("$capture_rate_limit", Os), {
          isRateLimited: zs,
          remainingTokens: Os.tokens
        }
      }
      _isPropertyAllowed(ss) {
        const Cs = this.instance.config.property_denylist;
        return !St(Cs) || !Cs.includes(ss)
      }
      _triggeringPage() {
        var ss;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == tt ? void 0 : tt.pathname)) return `${null!==(ss=tt.origin)&&void 0!==ss?ss:""}${tt.pathname}`
      }
      _captureWarning(ss) {
        var Cs, ts;
        const {
          captureEventsBurstLimit: ks,
          captureEventsPerSecond: os
        } = this, Es = this._triggeringPage(), Ps = this._isPropertyAllowed("$session_id") ? null === (Cs = (ts = this.instance).get_session_id) || void 0 === Cs ? void 0 : Cs.call(ts) : void 0, Os = [`${ss} event(s) dropped since the last warning`, Es ? `triggered on ${Es}` : void 0, Ps ? `session ${Ps}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${Os}. Config is set to ${os} events per second and ${ks} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(ss) {
        const Cs = this.serverLimits[ss || "events"] || !1;
        return !1 !== Cs && (new Date).getTime() < Cs
      }
    };
    const rh = ZP("[RemoteConfig]");
    var Zh = class {
      constructor(ss) {
        this._instance = ss
      }
      get remoteConfig() {
        var ss;
        return null === (ss = ht._POSTHOG_REMOTE_CONFIG) || void 0 === ss || null === (ss = ss[this._instance.config.token]) || void 0 === ss ? void 0 : ss.config
      }
      _loadRemoteConfigJs(ss) {
        var Cs, ts, ks;
        (null === (Cs = ht.__PosthogExtensions__) || void 0 === Cs ? void 0 : Cs.loadExternalDependency) ? null === (ts = ht.__PosthogExtensions__) || void 0 === ts || null === (ks = ts.loadExternalDependency) || void 0 === ks || ks.call(ts, this._instance, "remote-config", (() => ss(this.remoteConfig))): ss()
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
          if (this.remoteConfig) return rh.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void rh.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((ss => {
            if (!ss) return rh.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((ss => {
              this._onRemoteConfig(ss.json, ss)
            }));
            this._onRemoteConfig(ss)
          }))
        } catch (ks) {
          rh.error("Error loading remote config", ks), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(ss, Cs) {
        !ss && Cs && (0 === Cs.statusCode ? Cs.error || rh.warn("Failed to fetch remote config from PostHog.") : rh.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(ss ? {
            ok: !0,
            config: ss
          } : {
            ok: !1
          })
        } catch (ss) {
          rh.error("Error applying remote config", ss)
        }
        if (!1 !== (null == ss ? void 0 : ss.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var ts;
          null === (ts = this._instance.featureFlags) || void 0 === ts || ts.ensureFlagsLoaded()
        } catch (ss) {
          rh.error("Error loading feature flags", ss)
        }
      }
    };
    var Qh = Uint8Array,
      Jh = Uint16Array,
      Ih = Uint32Array,
      Yh = new Qh([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      dh = new Qh([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      eh = new Qh([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      Nh = function(ss, Cs) {
        for (var ts = new Jh(31), ks = 0; 31 > ks; ++ks) ts[ks] = Cs += 1 << ss[ks - 1];
        var os = new Ih(ts[30]);
        for (ks = 1; 30 > ks; ++ks)
          for (var Es = ts[ks]; ts[ks + 1] > Es; ++Es) os[Es] = Es - ts[ks] << 5 | ks;
        return [ts, os]
      },
      mh = Nh(Yh, 2),
      jh = mh[1];
    mh[0][28] = 258, jh[258] = 28;
    for (var sp = Nh(dh, 0)[1], Cp = new Jh(32768), tp = 0; 32768 > tp; ++tp) {
      var kp = (43690 & tp) >>> 1 | (21845 & tp) << 1;
      Cp[tp] = ((65280 & (kp = (61680 & (kp = (52428 & kp) >>> 2 | (13107 & kp) << 2)) >>> 4 | (3855 & kp) << 4)) >>> 8 | (255 & kp) << 8) >>> 1
    }
    var op = function(ss, Cs, ts) {
        for (var ks = ss.length, os = 0, Es = new Jh(Cs); ks > os; ++os) ++Es[ss[os] - 1];
        var Ps, Os = new Jh(Cs);
        for (os = 0; Cs > os; ++os) Os[os] = Os[os - 1] + Es[os - 1] << 1;
        if (ts) {
          Ps = new Jh(1 << Cs);
          var zs = 15 - Cs;
          for (os = 0; ks > os; ++os)
            if (ss[os])
              for (var hs = os << 4 | ss[os], ps = Cs - ss[os], xs = Os[ss[os] - 1]++ << ps, Ds = xs | (1 << ps) - 1; Ds >= xs; ++xs) Ps[Cp[xs] >>> zs] = hs
        } else
          for (Ps = new Jh(ks), os = 0; ks > os; ++os) Ps[os] = Cp[Os[ss[os] - 1]++] >>> 15 - ss[os];
        return Ps
      },
      Ep = new Qh(288);
    for (tp = 0; 144 > tp; ++tp) Ep[tp] = 8;
    for (tp = 144; 256 > tp; ++tp) Ep[tp] = 9;
    for (tp = 256; 280 > tp; ++tp) Ep[tp] = 7;
    for (tp = 280; 288 > tp; ++tp) Ep[tp] = 8;
    var Pp = new Qh(32);
    for (tp = 0; 32 > tp; ++tp) Pp[tp] = 5;
    var Op = op(Ep, 9, 0),
      zp = op(Pp, 5, 0),
      hp = function(ss) {
        return (ss / 8 | 0) + (7 & ss && 1)
      },
      pp = function(ss, Cs, ts) {
        (null == Cs || 0 > Cs) && (Cs = 0), (null == ts || ts > ss.length) && (ts = ss.length);
        var ks = new(ss instanceof Jh ? Jh : ss instanceof Ih ? Ih : Qh)(ts - Cs);
        return ks.set(ss.subarray(Cs, ts)), ks
      },
      xp = function(ss, Cs, ts) {
        var ks = Cs / 8 | 0;
        ss[ks] |= ts <<= 7 & Cs, ss[ks + 1] |= ts >>> 8
      },
      Dp = function(ss, Cs, ts) {
        var ks = Cs / 8 | 0;
        ss[ks] |= ts <<= 7 & Cs, ss[ks + 1] |= ts >>> 8, ss[ks + 2] |= ts >>> 16
      },
      qp = function(ss, Cs) {
        for (var ts = [], ks = 0; ss.length > ks; ++ks) ss[ks] && ts.push({
          s: ks,
          f: ss[ks]
        });
        var os = ts.length,
          Es = ts.slice();
        if (!os) return [new Qh(0), 0];
        if (1 == os) {
          var Ps = new Qh(ts[0].s + 1);
          return Ps[ts[0].s] = 1, [Ps, 1]
        }
        ts.sort((function(ss, Cs) {
          return ss.f - Cs.f
        })), ts.push({
          s: -1,
          f: 25001
        });
        var Os = ts[0],
          zs = ts[1],
          hs = 0,
          ps = 1,
          xs = 2;
        for (ts[0] = {
            s: -1,
            f: Os.f + zs.f,
            l: Os,
            r: zs
          }; ps != os - 1;) Os = ts[ts[xs].f > ts[hs].f ? hs++ : xs++], zs = ts[hs != ps && ts[xs].f > ts[hs].f ? hs++ : xs++], ts[ps++] = {
          s: -1,
          f: Os.f + zs.f,
          l: Os,
          r: zs
        };
        var Ds = Es[0].s;
        for (ks = 1; os > ks; ++ks) Es[ks].s > Ds && (Ds = Es[ks].s);
        var qs = new Jh(Ds + 1),
          fs = fp(ts[ps - 1], qs, 0);
        if (fs > Cs) {
          ks = 0;
          var Hs = 0,
            Ts = fs - Cs,
            Ms = 1 << Ts;
          for (Es.sort((function(ss, Cs) {
              return qs[Cs.s] - qs[ss.s] || ss.f - Cs.f
            })); os > ks; ++ks) {
            var ws = Es[ks].s;
            if (Cs >= qs[ws]) break;
            Hs += Ms - (1 << fs - qs[ws]), qs[ws] = Cs
          }
          for (Hs >>>= Ts; Hs > 0;) {
            var Xs = Es[ks].s;
            Cs > qs[Xs] ? Hs -= 1 << Cs - qs[Xs]++ - 1 : ++ks
          }
          for (; ks >= 0 && Hs; --ks) {
            var As = Es[ks].s;
            qs[As] == Cs && (--qs[As], ++Hs)
          }
          fs = Cs
        }
        return [new Qh(qs), fs]
      },
      fp = function(ss, Cs, ts) {
        return -1 == ss.s ? Math.max(fp(ss.l, Cs, ts + 1), fp(ss.r, Cs, ts + 1)) : Cs[ss.s] = ts
      },
      Hp = function(ss) {
        for (var Cs = ss.length; Cs && !ss[--Cs];);
        for (var ts = new Jh(++Cs), ks = 0, os = ss[0], Es = 1, Ps = function(ss) {
            ts[ks++] = ss
          }, Os = 1; Cs >= Os; ++Os)
          if (ss[Os] == os && Os != Cs) ++Es;
          else {
            if (!os && Es > 2) {
              for (; Es > 138; Es -= 138) Ps(32754);
              Es > 2 && (Ps(Es > 10 ? Es - 11 << 5 | 28690 : Es - 3 << 5 | 12305), Es = 0)
            } else if (Es > 3) {
              for (Ps(os), --Es; Es > 6; Es -= 6) Ps(8304);
              Es > 2 && (Ps(Es - 3 << 5 | 8208), Es = 0)
            }
            for (; Es--;) Ps(os);
            Es = 1, os = ss[Os]
          } return [ts.subarray(0, ks), Cs]
      },
      Tp = function(ss, Cs) {
        for (var ts = 0, ks = 0; Cs.length > ks; ++ks) ts += ss[ks] * Cs[ks];
        return ts
      },
      Mp = function(ss, Cs, ts) {
        var ks = ts.length,
          os = hp(Cs + 2);
        ss[os] = 255 & ks, ss[os + 1] = ks >>> 8, ss[os + 2] = 255 ^ ss[os], ss[os + 3] = 255 ^ ss[os + 1];
        for (var Es = 0; ks > Es; ++Es) ss[os + Es + 4] = ts[Es];
        return 8 * (os + 4 + ks)
      },
      wp = function(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps) {
        xp(Cs, ps++, ts), ++os[256];
        for (var xs = qp(os, 15), Ds = xs[0], qs = xs[1], fs = qp(Es, 15), Hs = fs[0], Ts = fs[1], Ms = Hp(Ds), ws = Ms[0], Xs = Ms[1], As = Hp(Hs), Ss = As[0], us = As[1], ns = new Jh(19), vs = 0; ws.length > vs; ++vs) ns[31 & ws[vs]]++;
        for (vs = 0; Ss.length > vs; ++vs) ns[31 & Ss[vs]]++;
        for (var ls = qp(ns, 7), Vs = ls[0], Gs = ls[1], as = 19; as > 4 && !Vs[eh[as - 1]]; --as);
        var Fs, Bs, bs, cs, Ks = hs + 5 << 3,
          Rs = Tp(os, Ep) + Tp(Es, Pp) + Ps,
          Ls = Tp(os, Ds) + Tp(Es, Hs) + Ps + 14 + 3 * as + Tp(ns, Vs) + (2 * ns[16] + 3 * ns[17] + 7 * ns[18]);
        if (Rs >= Ks && Ls >= Ks) return Mp(Cs, ps, ss.subarray(zs, zs + hs));
        if (xp(Cs, ps, 1 + (Rs > Ls)), ps += 2, Rs > Ls) {
          Fs = op(Ds, qs, 0), Bs = Ds, bs = op(Hs, Ts, 0), cs = Hs;
          var gs = op(Vs, Gs, 0);
          for (xp(Cs, ps, Xs - 257), xp(Cs, ps + 5, us - 1), xp(Cs, ps + 10, as - 4), ps += 14, vs = 0; as > vs; ++vs) xp(Cs, ps + 3 * vs, Vs[eh[vs]]);
          ps += 3 * as;
          for (var Us = [ws, Ss], ys = 0; 2 > ys; ++ys) {
            var Ws = Us[ys];
            for (vs = 0; Ws.length > vs; ++vs) xp(Cs, ps, gs[is = 31 & Ws[vs]]), ps += Vs[is], is > 15 && (xp(Cs, ps, Ws[vs] >>> 5 & 127), ps += Ws[vs] >>> 12)
          }
        } else Fs = Op, Bs = Ep, bs = zp, cs = Pp;
        for (vs = 0; Os > vs; ++vs)
          if (ks[vs] > 255) {
            var is;
            Dp(Cs, ps, Fs[257 + (is = ks[vs] >>> 18 & 31)]), ps += Bs[is + 257], is > 7 && (xp(Cs, ps, ks[vs] >>> 23 & 31), ps += Yh[is]);
            var rs = 31 & ks[vs];
            Dp(Cs, ps, bs[rs]), ps += cs[rs], rs > 3 && (Dp(Cs, ps, ks[vs] >>> 5 & 8191), ps += dh[rs])
          } else Dp(Cs, ps, Fs[ks[vs]]), ps += Bs[ks[vs]];
        return Dp(Cs, ps, Fs[256]), ps + Bs[256]
      },
      Xp = new Ih([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      Ap = (new Qh(0), function() {
        for (var ss = new Ih(256), Cs = 0; 256 > Cs; ++Cs) {
          for (var ts = Cs, ks = 9; --ks;) ts = (1 & ts && 3988292384) ^ ts >>> 1;
          ss[Cs] = ts
        }
        return ss
      }()),
      Sp = function(ss, Cs, ts) {
        for (; ts; ++Cs) ss[Cs] = ts, ts >>>= 8
      };
    const np = !!ot || !!kt,
      vp = new WeakMap,
      lp = "text/plain";
    let Vp = 0,
      Gp = !1;
    const ap = (ss, Cs) => {
        const [ts, ks] = ss.split("#"), [os, Es] = ts.split("?");
        if (!Es) return ss;
        const Ps = Es.split("&").filter((ss => ss.split("=")[0] !== Cs)).join("&");
        return `${os}${Ps?`?${Ps}`:""}${ks?`#${ks}`:""}`
      },
      Fp = function(ss, Cs) {
        let ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var ks;
        const [os, Es] = ss.split("?"), Ps = uo({}, Cs), Os = null !== (ks = null == Es ? void 0 : Es.split("&").map((ss => {
          var Cs;
          const [ks, os] = ss.split("="), Es = ts && null !== (Cs = Ps[ks]) && void 0 !== Cs ? Cs : os;
          return delete Ps[ks], `${ks}=${Es}`
        }))) && void 0 !== ks ? ks : [], zs = function(ss) {
          let Cs, ts, ks = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const os = [];
          return JP(ss, (function(ss, ks) {
            lt(ss) || lt(ks) || "undefined" === ks || (Cs = encodeURIComponent((ss => ss instanceof File)(ss) ? ss.name : ss.toString()), ts = encodeURIComponent(ks), os[os.length] = ts + "=" + Cs)
          })), os.join(ks)
        }(Ps);
        return zs && Os.push(zs), Os.length > 0 ? `${os}?${Os.join("&")}` : os
      },
      Bp = ss => {
        if (ss._encodedBody) return ss._encodedBody;
        const {
          data: Cs,
          compression: ts
        } = ss;
        if (!Cs) return;
        if (ts === Sh.GZipJS) {
          const ss = function(ss, Cs) {
            void 0 === Cs && (Cs = {});
            var ts = function() {
                var ss = 4294967295;
                return {
                  p(Cs) {
                    for (var ts = ss, ks = 0; Cs.length > ks; ++ks) ts = Ap[255 & ts ^ Cs[ks]] ^ ts >>> 8;
                    ss = ts
                  },
                  d: () => 4294967295 ^ ss
                }
              }(),
              ks = ss.length;
            ts.p(ss);
            var os, Es, Ps, Os, zs = (Os = 10 + ((os = Cs).filename && os.filename.length + 1 || 0), function(ss, Cs, ts, ks, os, Es) {
                var Ps = ss.length,
                  Os = new Qh(ks + Ps + 5 * (1 + Math.floor(Ps / 7e3)) + 8),
                  zs = Os.subarray(ks, Os.length - 8),
                  hs = 0;
                if (!Cs || 8 > Ps)
                  for (var ps = 0; Ps >= ps; ps += 65535) {
                    var xs = ps + 65535;
                    Ps > xs ? hs = Mp(zs, hs, ss.subarray(ps, xs)) : (zs[ps] = Es, hs = Mp(zs, hs, ss.subarray(ps, Ps)))
                  } else {
                    for (var Ds = Xp[Cs - 1], qs = Ds >>> 13, fs = 8191 & Ds, Hs = (1 << ts) - 1, Ts = new Jh(32768), Ms = new Jh(Hs + 1), ws = Math.ceil(ts / 3), Xs = 2 * ws, As = function(Cs) {
                        return (ss[Cs] ^ ss[Cs + 1] << ws ^ ss[Cs + 2] << Xs) & Hs
                      }, Ss = new Ih(25e3), us = new Jh(288), ns = new Jh(32), vs = 0, ls = 0, Vs = (ps = 0, 0), Gs = 0, as = 0; Ps > ps; ++ps) {
                      var Fs = As(ps),
                        Bs = 32767 & ps,
                        bs = Ms[Fs];
                      if (Ts[Bs] = bs, Ms[Fs] = Bs, ps >= Gs) {
                        var cs = Ps - ps;
                        if ((vs > 7e3 || Vs > 24576) && cs > 423) {
                          hs = wp(ss, zs, 0, Ss, us, ns, ls, Vs, as, ps - as, hs), Vs = vs = ls = 0, as = ps;
                          for (var Ks = 0; 286 > Ks; ++Ks) us[Ks] = 0;
                          for (Ks = 0; 30 > Ks; ++Ks) ns[Ks] = 0
                        }
                        var Rs = 2,
                          Ls = 0,
                          gs = fs,
                          Us = Bs - bs & 32767;
                        if (cs > 2 && Fs == As(ps - Us))
                          for (var ys = Math.min(qs, cs) - 1, Ws = Math.min(32767, ps), is = Math.min(258, cs); Ws >= Us && --gs && Bs != bs;) {
                            if (ss[ps + Rs] == ss[ps + Rs - Us]) {
                              for (var rs = 0; is > rs && ss[ps + rs] == ss[ps + rs - Us]; ++rs);
                              if (rs > Rs) {
                                if (Rs = rs, Ls = Us, rs > ys) break;
                                var Zs = Math.min(Us, rs - 2),
                                  Qs = 0;
                                for (Ks = 0; Zs > Ks; ++Ks) {
                                  var Is = ps - Us + Ks + 32768 & 32767,
                                    Ys = Is - Ts[Is] + 32768 & 32767;
                                  Ys > Qs && (Qs = Ys, bs = Is)
                                }
                              }
                            }
                            Us += (Bs = bs) - (bs = Ts[Bs]) + 32768 & 32767
                          }
                        if (Ls) {
                          Ss[Vs++] = 268435456 | jh[Rs] << 18 | sp[Ls];
                          var ds = 31 & jh[Rs],
                            es = 31 & sp[Ls];
                          ls += Yh[ds] + dh[es], ++us[257 + ds], ++ns[es], Gs = ps + Rs, ++vs
                        } else Ss[Vs++] = ss[ps], ++us[ss[ps]]
                      }
                    }
                    hs = wp(ss, zs, Es, Ss, us, ns, ls, Vs, as, ps - as, hs)
                  }
                return pp(Os, 0, ks + hp(hs) + 8)
              }(Es = ss, null == (Ps = Cs).level ? 6 : Ps.level, null == Ps.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Es.length)))) : 12 + Ps.mem, Os, 0, !0)),
              hs = zs.length;
            return function(ss, Cs) {
              var ts = Cs.filename;
              if (ss[0] = 31, ss[1] = 139, ss[2] = 8, ss[8] = 2 > Cs.level ? 4 : 9 == Cs.level ? 2 : 0, ss[9] = 3, 0 != Cs.mtime && Sp(ss, 4, Math.floor(new Date(Cs.mtime || Date.now()) / 1e3)), ts) {
                ss[3] = 8;
                for (var ks = 0; ts.length >= ks; ++ks) ss[ks + 10] = ts.charCodeAt(ks)
              }
            }(zs, Cs), Sp(zs, hs - 8, ts.d()), Sp(zs, hs - 4, ks), zs
          }(function(ss) {
            var Cs = ss.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(ss);
            for (var ts = new Qh(ss.length + (ss.length >>> 1)), ks = 0, os = function(ss) {
                ts[ks++] = ss
              }, Es = 0; Cs > Es; ++Es) {
              if (ks + 5 > ts.length) {
                var Ps = new Qh(ks + 8 + (Cs - Es << 1));
                Ps.set(ts), ts = Ps
              }
              var Os = ss.charCodeAt(Es);
              128 > Os ? os(Os) : 2048 > Os ? (os(192 | Os >>> 6), os(128 | 63 & Os)) : Os > 55295 && 57344 > Os ? (os(240 | (Os = 65536 + (1047552 & Os) | 1023 & ss.charCodeAt(++Es)) >>> 18), os(128 | Os >>> 12 & 63), os(128 | Os >>> 6 & 63), os(128 | 63 & Os)) : (os(224 | Os >>> 12), os(128 | Os >>> 6 & 63), os(128 | 63 & Os))
            }
            return pp(ts, 0, ks)
          }(rz(Cs)), {
            mtime: 0
          });
          return {
            contentType: lp,
            body: ss.buffer.slice(ss.byteOffset, ss.byteOffset + ss.byteLength),
            estimatedSize: ss.byteLength
          }
        }
        if (ts === Sh.Base64) {
          const ss = function(ss) {
              return ss ? btoa(encodeURIComponent(ss).replace(/%([0-9A-F]{2})/g, ((ss, Cs) => String.fromCharCode(parseInt(Cs, 16))))) : ss
            }(rz(Cs)),
            ts = (ss => "data=" + encodeURIComponent("string" == typeof ss ? ss : rz(ss)))(ss);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: ts,
            estimatedSize: new Blob([ts]).size
          }
        }
        const ks = rz(Cs);
        return {
          contentType: "application/json",
          body: ks,
          estimatedSize: new Blob([ks]).size
        }
      },
      bp = ss => {
        const Cs = () => "sendBeacon" === ss.transport ? {
          url: Fp(ss.url, {
            compression: Sh.Base64
          }),
          encodedBody: Bp(uo(uo({}, ss), {}, {
            compression: Sh.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: ap(ss.url, "compression"),
          encodedBody: Bp(uo(uo({}, ss), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let ts;
        try {
          ts = Bp(ss)
        } catch (ts) {
          if (vE(ss.compression, Qz(ss.url, "compression"))) return rP.error("Failed to gzip request body, sending uncompressed payload", ts), Cs();
          throw ts
        }
        return ts && vE(ss.compression, Qz(ss.url, "compression")) && !((ks = ts.body) instanceof ArrayBuffer ? nE(new Uint8Array(ks)) : ArrayBuffer.isView(ks) && nE(new Uint8Array(ks.buffer, ks.byteOffset, ks.byteLength))) ? (Gp = !0, Cs()) : {
          url: ss.url,
          encodedBody: ts
        };
        var ks
      },
      cp = ss => {
        try {
          return bp(ss)
        } catch (Es) {
          var Cs;
          return rP.error(Es), void(null === (Cs = ss.callback) || void 0 === Cs || Cs.call(ss, {
            statusCode: 0,
            error: Es
          }))
        }
      },
      Kp = function() {
        var ss = It((function*(ss) {
          const Cs = yield function(ss) {
            return BE.apply(this, arguments)
          }(rz(ss.data), Es.DEBUG, {
            rethrow: !0
          });
          if (!Cs) return ss;
          const ts = yield Cs.arrayBuffer();
          return uo(uo({}, ss), {}, {
            _encodedBody: {
              contentType: lp,
              body: ts,
              estimatedSize: ts.byteLength
            }
          })
        }));
        return function(Cs) {
          return ss.apply(this, arguments)
        }
      }(),
      Rp = /Failed to fetch|NetworkError|Load failed/i,
      Lp = ss => "TypeError" === (null == ss ? void 0 : ss.name) && Rp.test((null == ss ? void 0 : ss.message) || ""),
      gp = ss => {
        try {
          const Cs = function(ss) {
            let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof ss || !ss) return;
            const ts = ss.trim(),
              ks = /^\d+\s*,/.test(ts) ? ts.slice(0, ts.indexOf(",")).trim() : ts;
            if (/^\d+$/.test(ks)) {
              const ss = 1e3 * Math.min(Number(ks), 300);
              return ss > 0 ? ss : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(ks)) return;
            const os = /^\w{3} \w{3} /.test(ks) ? ks + " GMT" : ks,
              Es = Date.parse(os) - Cs;
            return Number.isFinite(Es) && Es > 0 ? Math.min(Es, ho) : void 0
          }(ss());
          return lt(Cs) ? void 0 : Math.min(Cs, 3e4)
        } catch (ss) {
          return
        }
      },
      Up = ss => {
        const Cs = cp(ss);
        if (!Cs) return;
        const ts = new ot;
        vp.set(ts, !0);
        const {
          url: ks,
          encodedBody: os
        } = Cs;
        ts.open(ss.method || "GET", ks, !0);
        const {
          contentType: Es,
          body: Ps
        } = null != os ? os : {};
        JP(ss.headers, (function(ss, Cs) {
          ts.setRequestHeader(Cs, ss)
        })), Es && ts.setRequestHeader("Content-Type", Es), ss.timeout && (ts.timeout = ss.timeout), ts.onreadystatechange = () => {
          if (4 === ts.readyState) {
            var Cs;
            const ks = {
              statusCode: ts.status,
              text: ts.responseText
            };
            if (200 === ts.status) try {
              ks.json = JSON.parse(ts.responseText)
            } catch (ss) {}
            null === (Cs = ss.callback) || void 0 === Cs || Cs.call(ss, ks, gp((() => ts.getResponseHeader("Retry-After"))))
          }
        }, ts.send(Ps)
      },
      yp = ss => {
        const Cs = cp(ss);
        if (!Cs) return;
        const {
          url: ts,
          encodedBody: ks
        } = Cs, {
          contentType: os,
          body: Es,
          estimatedSize: Ps
        } = null != ks ? ks : {}, Os = new Headers;
        JP(ss.headers, (function(ss, Cs) {
          Os.append(Cs, ss)
        })), os && Os.append("Content-Type", os);
        let zs = null,
          hs = !1;
        if (Et) {
          const Cs = new Et;
          zs = {
            signal: Cs.signal,
            timeout: setTimeout((() => {
              hs = !0;
              try {
                Cs.abort(qo("AbortError", "PostHog request timed out" + ((ts = ss.timeout) ? ` after ${ts}ms` : "")))
              } catch (ss) {
                xs(ss)
              }
              var ts
            }), ss.timeout)
          }
        }
        let ps = !1;
        const xs = Cs => {
          var ts;
          ps || (ps = !0, hs && "AbortError" === (null == Cs ? void 0 : Cs.name) || Lp(Cs) ? rP.warn(Cs) : rP.error(Cs), null === (ts = ss.callback) || void 0 === ts || ts.call(ss, {
            statusCode: 0,
            error: Cs
          }))
        };
        let Ds = 0;
        const qs = () => {
          Vp -= Ds, Ds = 0, zs && clearTimeout(zs.timeout)
        };
        try {
          const Cs = uo({
              method: (null == ss ? void 0 : ss.method) || "GET",
              headers: Os,
              referrerPolicy: "strict-origin",
              body: Es,
              signal: null == zs ? void 0 : zs.signal
            }, ss.fetchOptions),
            ks = null != Ps ? Ps : lt(Es) ? 0 : void 0;
          Cs.keepalive = "POST" === Cs.method && !ss._keepaliveDisabled && !1 !== Cs.keepalive && Cs.body === Es && !lt(ks) && ks >= 0 && 52428.8 > Vp + ks, Cs.keepalive && (Ds = ks, Vp += Ds), kt(ts, Cs).then((Cs => Cs.text().then((ts => {
            var ks;
            if (ps) return;
            const os = {
              statusCode: Cs.status,
              text: ts
            };
            if (200 === Cs.status) try {
              os.json = JSON.parse(ts)
            } catch (ss) {
              rP.error(ss)
            }
            ps = !0, qs(), null === (ks = ss.callback) || void 0 === ks || ks.call(ss, os, gp((() => Cs.headers.get("Retry-After"))))
          })))).catch((ss => {
            qs(), xs(ss)
          })).finally(qs)
        } catch (ss) {
          qs(), xs(ss)
        }
      },
      Wp = ss => {
        try {
          var Cs;
          const {
            url: ts,
            encodedBody: ks
          } = bp(ss), {
            contentType: os,
            body: Es,
            estimatedSize: Ps
          } = null != ks ? ks : {};
          if (!Es) return;
          const Os = Es instanceof Blob ? Es : new Blob([Es], {
            type: os
          });
          if (st.sendBeacon(ts, Os)) return;
          const zs = St(ss.data) ? ss.data : null === (Cs = ss.data) || void 0 === Cs ? void 0 : Cs.batch;
          if (St(zs) && zs.length > 1 && (null != Ps ? Ps : 0) > 16384) {
            const Cs = Math.ceil(zs.length / 2),
              ts = Cs => St(ss.data) ? Cs : uo(uo({}, ss.data), {}, {
                batch: Cs
              });
            return Wp(uo(uo({}, ss), {}, {
              data: ts(zs.slice(0, Cs))
            })), void Wp(uo(uo({}, ss), {}, {
              data: ts(zs.slice(Cs))
            }))
          }
          rP.warn(`Beacon of ~${null!=Ps?Ps:0} bytes was rejected by the browser, falling back to ${kt?"fetch":"XHR"}`), kt ? yp(uo(uo({}, ss), {}, {
            _keepaliveDisabled: !0
          })) : Up(ss)
        } catch (ss) {
          rP.warn("Beacon send failed", ss)
        }
      },
      ip = (ss, Cs, ts, ks) => {
        const os = "query" === ks ? "POST" === Cs ? "sent_at" : "_" : void 0;
        return Fp(ts === Sh.GZipJS ? ap(ss, "compression") : ss, uo(uo({}, os ? {
          [os]: Date.now().toString()
        } : {}), ts === Sh.GZipJS ? {} : {
          compression: ts
        }))
      },
      rp = (() => {
        const ss = [];
        return kt && ss.push({
          transport: "fetch",
          method: yp
        }), ot && ss.push({
          transport: "XHR",
          method: Up
        }), (null == st ? void 0 : st.sendBeacon) && ss.push({
          transport: "sendBeacon",
          method: Wp
        }), ss
      })();
    let Zp = !np && -1 === (null == Ot ? void 0 : Ot.indexOf("MSIE")) && -1 === (null == Ot ? void 0 : Ot.indexOf("Mozilla"));

    function Qp(ss, Cs, ts) {
      var ks, os, Es;
      ts && (Cs = uo(uo({}, Cs), {}, {
        callback: ss => ts(ss)
      })), ss.__loaded ? Zp ? ss.__request_queue.push(Cs) : ss.rateLimiter.isServerRateLimited(Cs.batchKey) ? Cs.fireCallbackOnDrop && (null === (os = Cs.callback) || void 0 === os || os.call(Cs, {
        statusCode: 429
      })) : (Cs.transport = Cs.transport || ss.config.api_transport, Cs.headers = uo(uo({}, ss.config.request_headers), Cs.headers), Cs.compression = "best-available" === Cs.compression ? null !== (ks = ss.compression) && void 0 !== ks ? ks : Cs.compressionFallback : Cs.compression, (lt(ss.config.disable_beacon) ? ss.config.__preview_disable_beacon : ss.config.disable_beacon) && (Cs.disableTransport = ["sendBeacon"]), Cs.fetchOptions = Cs.fetchOptions || ss.config.fetch_options, ((ss, Cs) => {
        var ts, ks, os;
        const Es = uo(uo({}, ss), {}, {
          callback: null != Cs ? Cs : Cs => {
            var ts;
            return null === (ts = ss.callback) || void 0 === ts ? void 0 : ts.call(ss, Cs)
          }
        });
        Es.timeout = Es.timeout || 6e4;
        const Ps = null !== (ts = Es.transport) && void 0 !== ts ? ts : "fetch";
        "sendBeacon" === Ps && lt(Es.compression) && Es.data && (Es.compression = Sh.Base64), "POST" === Es.method && Es.data && ("capture-body" === Es.timestampMode ? Es.data = (ss => {
          var Cs, ts;
          const ks = (St(ss) ? ss : [ss]).map((ss => uo(uo({}, ss), ss.timestamp instanceof Date && !isNaN(ss.timestamp.getTime()) ? {
              timestamp: ss.timestamp.toISOString()
            } : {}))),
            os = ks[0];
          return {
            api_key: null !== (Cs = null == os || null === (ts = os.properties) || void 0 === ts ? void 0 : ts.token) && void 0 !== Cs ? Cs : null == os ? void 0 : os.token,
            batch: ks,
            sent_at: (new Date).toISOString()
          }
        })(Es.data) : "body" === Es.timestampMode && (Es.data = function(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return St(ss) ? ss.map((ss => uo(uo({}, ss), {}, {
            sent_at: Cs
          }))) : uo(uo({}, ss), {}, {
            sent_at: Cs
          })
        }(Es.data))), Es.url = ip(Es.url, Es.method, Es.compression, Es.timestampMode);
        const Os = rp.filter((ss => !Es.disableTransport || !ss.transport || !Es.disableTransport.includes(ss.transport))),
          zs = null !== (ks = null === (os = function(ss, Cs) {
            for (let ts = 0; ss.length > ts; ts++)
              if (Cs(ss[ts])) return ss[ts]
          }(Os, (ss => ss.transport === Ps))) || void 0 === os ? void 0 : os.method) && void 0 !== ks ? ks : Os[0].method;
        if (!zs) throw new Error("No available transport method");
        const hs = ss => {
          try {
            zs(ss)
          } catch (ss) {
            var Cs;
            Lp(ss) ? rP.warn(ss) : rP.error(ss), null === (Cs = Es.callback) || void 0 === Cs || Cs.call(Es, {
              statusCode: 0,
              error: ss
            })
          }
        };
        "sendBeacon" !== Ps && !Es.preferSyncCompression && Es.data && Es.compression === Sh.GZipJS && Pt && "undefined" != typeof Promise && !Gp ? Kp(Es).then((ss => {
          hs(ss)
        })).catch((Cs => {
          if (lE(Cs)) return Gp = !0, void hs(uo(uo({}, Es), {}, {
            compression: void 0,
            url: ip(ss.url, ss.method, void 0, ss.timestampMode)
          }));
          (ss => {
            if (!ss || "object" != typeof ss) return !1;
            const Cs = "name" in ss ? String(ss.name) : "";
            return lE(ss) || Cs === uE
          })(Cs) && (Gp = !0), hs(Es)
        })) : hs(Es)
      })(Cs, ((ks, os) => {
        var Es, Ps, Os;
        ss.rateLimiter.checkForLimiting(ks), 400 > ks.statusCode || null === (Es = (Ps = ss.config).on_request_error) || void 0 === Es || Es.call(Ps, ks), ts ? ts(ks, os) : null === (Os = Cs.callback) || void 0 === Os || Os.call(Cs, ks)
      }))) : Cs.fireCallbackOnDrop && (null === (Es = Cs.callback) || void 0 === Es || Es.call(Cs, {
        statusCode: 0
      }))
    }
    var Jp = class {
      constructor(ss, Cs) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = Nt((null == Cs ? void 0 : Cs.flush_interval_ms) || 3e3, 250, 5e3, rP.createLogger("flush interval"), 3e3), this._sendRequest = ss
      }
      enqueue(ss) {
        this._queue.push(ss), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const ss = this._queue.length > 0 ? this._formatQueue() : {},
          Cs = Object.values(ss);
        [...Cs.filter((ss => 0 === ss.url.indexOf("/e"))), ...Cs.filter((ss => 0 !== ss.url.indexOf("/e")))].map((ss => {
          this._sendRequestSafely(uo(uo({}, ss), {}, {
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
          for (const Cs in ss) this._sendRequestSafely(ss[Cs])
        }
      }
      _sendRequestSafely(ss, Cs) {
        try {
          this._sendRequest(ss, Cs)
        } catch (ss) {
          rP.error(ss)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const ss = {},
          Cs = {};
        JP(this._queue, (ts => {
          var ks;
          const os = ts,
            Es = ((os ? os.batchKey : null) || os.url) + (os.batchGroup ? `:${os.batchGroup}` : "");
          lt(ss[Es]) && (ss[Es] = uo(uo({}, os), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), Cs[Es] = []), null === (ks = ss[Es].data) || void 0 === ks || ks.push(os.data), os.callback && Cs[Es].push(os.callback)
        }));
        for (const ts in Cs) {
          const ks = Cs[ts];
          ks.length && (ss[ts].callback = ss => {
            for (const Cs of ks) Cs(ss)
          })
        }
        return this._queue = [], ss
      }
    };
    const Ip = ["retriesPerformedSoFar"];
    var Yp = class {
        constructor(ss) {
          this._instance = ss, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!lt(mC) && "onLine" in mC.navigator) {
            if (this._areWeOnline = mC.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, sO(mC, "online", this._onlineListener), sO(mC, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(ss, Cs) {
          let {
            retriesPerformedSoFar: ts
          } = ss, ks = bE(ss, Ip);
          ct(ts) && (ks.url = Fp(ks.url, {
            retry_count: ts
          })), Qp(this._instance, Cs ? uo(uo({}, ks), {}, {
            transport: Cs
          }) : ks, ((ss, Cs) => {
            var os;
            if (200 !== ss.statusCode && (400 > ss.statusCode || ss.statusCode >= 500)) {
              if ((0 === ss.statusCode ? 3 : 10) > (null != ts ? ts : 0)) return void this._enqueue(uo({
                retriesPerformedSoFar: ts
              }, ks), Cs);
              0 === ss.statusCode && rP.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=ts?ts:0} retries.`)
            }
            null === (os = ks.callback) || void 0 === os || os.call(ks, ss)
          }))
        }
        _enqueue(ss, Cs) {
          const ts = ss.retriesPerformedSoFar || 0;
          ss.retriesPerformedSoFar = ts + 1;
          const ks = Math.max(function(ss) {
              const Cs = 3e3 * Math.pow(2, ss),
                ts = Cs / 2,
                ks = Math.min(18e5, Cs),
                os = (Math.random() - .5) * (ks - ts);
              return Math.ceil(ks + os)
            }(ts), null != Cs ? Cs : 0),
            os = Date.now() + ks;
          this._queue.push({
            retryAt: os,
            requestOptions: ss
          });
          let Es = `Enqueued failed request for retry in ${ks}`;
          navigator.onLine || (Es += " (Browser is offline)"), rP.warn(Es), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const ss = Date.now(),
            Cs = [],
            ts = this._queue.filter((ts => ss > ts.retryAt || (Cs.push(ts), !1)));
          if (this._queue = Cs, ts.length > 0)
            for (const {
                requestOptions: ks
              }
              of ts) this.retriableRequest(ks)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, lt(mC) || (this._onlineListener && (mC.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (mC.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: ss
            }
            of this._queue) try {
            this._instance._send_request(uo(uo({}, ss), {}, {
              callback: St(ss.data) ? void 0 : ss.callback,
              transport: "sendBeacon"
            }))
          } catch (ks) {
            rP.error(ks)
          }
          this._queue = []
        }
      },
      dp = class {
        constructor(ss) {
          this._instance = ss, this._updateScrollData = () => {
            var ss, Cs, ts, ks;
            this._context || (this._context = {});
            const os = this.scrollElement(),
              Es = this.scrollY(),
              Ps = os ? Math.max(0, os.scrollHeight - os.clientHeight) : 0,
              Os = Es + ((null == os ? void 0 : os.clientHeight) || 0),
              zs = (null == os ? void 0 : os.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(Es), this._context.maxScrollY = Math.max(Es, null !== (ss = this._context.maxScrollY) && void 0 !== ss ? ss : 0), this._context.maxScrollHeight = Math.max(Ps, null !== (Cs = this._context.maxScrollHeight) && void 0 !== Cs ? Cs : 0), this._context.lastContentY = Os, this._context.maxContentY = Math.max(Os, null !== (ts = this._context.maxContentY) && void 0 !== ts ? ts : 0), this._context.maxContentHeight = Math.max(zs, null !== (ks = this._context.maxContentHeight) && void 0 !== ks ? ks : 0)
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
          sO(mC, "scroll", this._updateScrollData, {
            capture: !0
          }), sO(mC, "scrollend", this._updateScrollData, {
            capture: !0
          }), sO(mC, "resize", this._updateScrollData)
        }
        scrollElement() {
          var ss;
          if (!this._scrollRoot) return null == mC || null === (ss = mC.document) || void 0 === ss ? void 0 : ss.documentElement;
          {
            const ss = St(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const ts of ss) {
              var Cs;
              const ss = null == mC || null === (Cs = mC.document) || void 0 === Cs ? void 0 : Cs.querySelector(ts);
              if (ss) return ss
            }
          }
        }
        _scrollPosition(ss) {
          var Cs, ts;
          const ks = "y" === ss ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const ss = this.scrollElement();
            return ss && ss[ks] || 0
          }
          return mC ? "y" === ss ? mC.scrollY || mC.pageYOffset || (null === (Cs = mC.document) || void 0 === Cs || null === (Cs = Cs.documentElement) || void 0 === Cs ? void 0 : Cs.scrollTop) || 0 : mC.scrollX || mC.pageXOffset || (null === (ts = mC.document) || void 0 === ts || null === (ts = ts.documentElement) || void 0 === ts ? void 0 : ts.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const ep = ss => Eh(null == ss ? void 0 : ss.config.mask_personal_data_properties, null == ss ? void 0 : ss.config.custom_personal_data_properties, null == ss ? void 0 : ss.config.disable_capture_url_hashes);
    var Np = class {
        constructor(ss, Cs, ts, ks) {
          this._onSessionIdCallback = ss => {
            const Cs = this._getStored();
            if (Cs && Cs.sessionId === ss) return;
            const ts = {
              sessionId: ss,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [SC]: ts
            })
          }, this._instance = ss, this._sessionIdManager = Cs, this._persistence = ts, this._sessionSourceParamGenerator = ks || ep, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[SC]
        }
        getSetOnceProps() {
          var ss;
          const Cs = null === (ss = this._getStored()) || void 0 === ss ? void 0 : ss.props;
          return Cs ? "r" in Cs ? Ph(Cs, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: Cs.referringDomain,
            $pathname: Cs.initialPathName,
            utm_source: Cs.utm_source,
            utm_campaign: Cs.utm_campaign,
            utm_medium: Cs.utm_medium,
            utm_content: Cs.utm_content,
            utm_term: Cs.utm_term
          } : {}
        }
        getSessionProps() {
          const ss = {};
          return JP(eP(this.getSetOnceProps()), ((Cs, ts) => {
            "$current_url" === ts && (ts = "url"), ss[`$session_entry_${Tt(ts)}`] = Cs
          })), ss
        }
      },
      mp = class {
        on(ss, Cs) {
          return this._events[ss] || (this._events[ss] = []), this._events[ss].push(Cs), () => {
            this._events[ss] = this._events[ss].filter((ss => ss !== Cs))
          }
        }
        emit(ss, Cs) {
          for (const ts of this._events[ss] || []) ts(Cs);
          for (const ts of this._events["*"] || []) ts(ss, Cs)
        }
        constructor() {
          this._events = {}
        }
      };
    const jp = ZP("[SessionId]"),
      sx = 864e5;
    var Cx = class {
      on(ss, Cs) {
        return this._eventEmitter.on(ss, Cs)
      }
      constructor(ss, Cs, ts) {
        var ks;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new mp, this._sessionHasBeenIdleTooLong = (ss, Cs) => !(!ct(ss) || !ct(Cs)) && Math.abs(ss - Cs) > this.sessionTimeoutMs, !ss.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === ss.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = ss.config, this._persistence = ss.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = Cs || zO, this._windowIdGenerator = ts || zO;
        const os = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * Nt(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, jp.createLogger("session_idle_timeout_seconds"), 1800), ss.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + os + "_window_id", this._primary_window_exists_storage_key = "ph_" + os + "_primary_window_exists", this._canUseSessionStorage()) {
          const ss = FO._parse(this._window_id_storage_key),
            Cs = FO._parse(this._primary_window_exists_storage_key);
          ss && !Cs ? this._windowId = ss : FO._remove(this._window_id_storage_key), FO._set(this._primary_window_exists_storage_key, !0)
        }(null === (ks = this._config.bootstrap) || void 0 === ks ? void 0 : ks.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(ss) {
        return lt(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(ss), this._sessionId && ss(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((Cs => Cs !== ss))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && FO._is_supported()
      }
      _setWindowId(ss) {
        ss !== this._windowId && (this._windowId = ss, this._canUseSessionStorage() && FO._set(this._window_id_storage_key, ss))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? FO._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(ss) {
        const Cs = this._lastPersistedActivityTimestamp;
        return !Ft(Cs) && !Ft(ss) && 5e3 > Math.abs(ss - Cs)
      }
      _setSessionId(ss, Cs, ts) {
        const ks = Cs !== this._sessionActivityTimestamp,
          os = !(ss !== this._sessionId || ts !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = ts, this._sessionActivityTimestamp = Cs, this._sessionId = ss, os && !ks || os && this._isActivityChangeBelowGranularity(Cs) || (this._lastPersistedActivityTimestamp = Cs, this._persistence.register({
          [sC]: [Cs, ss, ts]
        }))
      }
      _useCrossTabRefreshHardening() {
        var ss;
        const Cs = null === (ss = this._config) || void 0 === ss ? void 0 : ss.persistence_save_debounce_ms;
        return ct(Cs) && Cs > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(sC) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var ss;
        if (Ft(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, Cs, ts] = this._getSessionId();
        Cs === this._sessionId && ts === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [sC]: [this._sessionActivityTimestamp, null !== (ss = this._sessionId) && void 0 !== ss ? ss : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [ss] = this._getSessionId(), Cs = ct(ss) ? ss : 0, ts = ct(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(Cs, ts)
      }
      _isSessionIdleAfterCrossTabRefresh(ss) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(ss, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const ss = this._persistence.props[sC];
        return St(ss) && 2 === ss.length && ss.push(ss[0]), ss || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const ts = function(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const ts = (ss => {
              const Cs = ss.replace(/-/g, "");
              if (32 !== Cs.length) throw new Error("Not a valid UUID");
              if ("7" !== Cs[12]) throw new Error("Not a UUIDv7");
              return parseInt(Cs.substring(0, 12), 16)
            })(ss);
            return ts > Cs + 6e4 ? void jp.error("Bootstrap sessionID cannot be in the future") : ts
          } catch (ss) {
            return void jp.error("Invalid sessionID in bootstrap", ss)
          }
        }(ss);
        return !lt(ts) && (Cs ? this._pendingBootstrapSession = {
          sessionId: ss,
          sessionStartTimestamp: ts
        } : this._setSessionId(ss, (new Date).getTime(), ts), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && mC && (mC.removeEventListener(IC, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && FO._remove(this._primary_window_exists_storage_key)
        }, sO(mC, IC, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const ks = Cs || (new Date).getTime(),
          os = this._sessionId;
        if (ts) this._lastCookieSyncTimestamp = ks;
        else if (Ft(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > ks || ks - this._lastCookieSyncTimestamp >= 1e3) {
          var Es, Ps;
          null === (Es = (Ps = this._persistence).syncCookieProperties) || void 0 === Es || Es.call(Ps), this._lastCookieSyncTimestamp = ks
        }
        let [, Os, zs] = this._getSessionId();
        const hs = !lt(os) && Os !== os,
          ps = this._freshestActivityTimestamp();
        let xs = this._getWindowId();
        const Ds = this._pendingBootstrapSession,
          qs = !!Ds && (Ds.sessionStartTimestamp > ks + 6e4 || ks - Ds.sessionStartTimestamp > sx),
          fs = Ds ? qs : ct(zs) && Math.abs(ks - zs) > sx;
        let Hs = !1,
          Ts = hs,
          Ms = !Os || !!Ds;
        const ws = Os;
        let Xs = !Ms && !ss && this._sessionHasBeenIdleTooLong(ks, ps);
        if (Xs && (Xs = this._isSessionIdleAfterCrossTabRefresh(ks), Xs || jp.info("cross-tab refresh kept the session alive", {
            sessionId: Os
          }), [, Os, zs] = this._getSessionId(), Xs || (Ms = !Os || !!Ds)), Ms || Xs || fs) {
          Ts = !1;
          const ss = Ds && !qs;
          Os = ss ? Ds.sessionId : this._sessionIdGenerator(), xs = this._windowIdGenerator(), jp.info("new session ID assigned", {
            sessionId: Os,
            windowId: xs,
            bootstrapped: !!ss,
            changeReason: {
              noSessionId: Ms,
              activityTimeout: Xs,
              sessionPastMaximumLength: fs
            }
          }), zs = ss ? Ds.sessionStartTimestamp : ks, this._pendingBootstrapSession = void 0, Hs = !0
        } else xs || (xs = this._windowIdGenerator(), Hs = !0), Ts = Ts || Os !== ws, Ts && (jp.info("adopted cross-tab session id", {
          sessionId: Os,
          windowId: xs
        }), Hs = !0);
        const As = ct(ps) && ss && !fs ? ps : ks,
          Ss = ct(zs) ? zs : (new Date).getTime();
        this._setWindowId(xs), this._setSessionId(Os, As, Ss), ss || this._resetIdleTimer();
        const us = {
          noSessionId: Ms,
          activityTimeout: Xs,
          sessionPastMaximumLength: fs,
          crossTabAdoption: Ts
        };
        return Hs && this._sessionIdChangedHandlers.forEach((ss => ss(Os, xs, us))), {
          sessionId: Os,
          windowId: xs,
          sessionStartTimestamp: Ss,
          changeReason: Hs ? us : void 0,
          lastActivityTimestamp: ps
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
    const tx = function(ss, Cs) {
      if (!ss) return !1;
      const ts = ss.userAgent;
      if (ts && et(ts, Cs)) return !0;
      try {
        const ts = null == ss ? void 0 : ss.userAgentData;
        if ((null == ts ? void 0 : ts.brands) && ts.brands.some((ss => et(null == ss ? void 0 : ss.brand, Cs)))) return !0
      } catch (ss) {}
      return !!ss.webdriver
    };

    function kx() {
      return (kx = It((function*() {
        const ss = null == st ? void 0 : st.userAgentData;
        if (null == ss ? void 0 : ss.getHighEntropyValues) try {
          const Cs = yield ss.getHighEntropyValues(["model"]), ts = null == Cs ? void 0 : Cs.model;
          return Vt(ts) && ts.length > 0 ? ts : void 0
        } catch (ss) {
          return void rP.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", ss)
        }
      }))).apply(this, arguments)
    }

    function ox(ss, Cs) {
      let ts = `$survey_${Cs}/${ss.id}`;
      return ss.current_iteration && ss.current_iteration > 0 && (ts = `$survey_${Cs}/${ss.id}/${ss.current_iteration}`), ts
    }

    function Ex(ss) {
      var Cs;
      return !!(null === (Cs = ss.conditions) || void 0 === Cs || null === (Cs = Cs.events) || void 0 === Cs || null === (Cs = Cs.values) || void 0 === Cs ? void 0 : Cs.length)
    }
    const Px = (ss, Cs) => {
        if (!(ss => {
            try {
              new RegExp(ss)
            } catch (ss) {
              return !1
            }
            return !0
          })(Cs)) return !1;
        try {
          return new RegExp(Cs).test(ss)
        } catch (ss) {
          return !1
        }
      },
      Ox = ss => ss.toLowerCase(),
      zx = {
        exact: (ss, Cs) => Cs.some((Cs => ss.some((ss => Cs === ss)))),
        is_not: (ss, Cs) => Cs.every((Cs => ss.every((ss => Cs !== ss)))),
        regex: (ss, Cs) => Cs.some((Cs => ss.some((ss => Px(Cs, ss))))),
        not_regex: (ss, Cs) => Cs.every((Cs => ss.every((ss => !Px(Cs, ss))))),
        icontains: (ss, Cs) => Cs.map(Ox).some((Cs => ss.map(Ox).some((ss => Cs.includes(ss))))),
        not_icontains: (ss, Cs) => Cs.map(Ox).every((Cs => ss.map(Ox).every((ss => !Cs.includes(ss))))),
        gt: (ss, Cs) => Cs.some((Cs => {
          const ts = parseFloat(Cs);
          return !isNaN(ts) && ss.some((ss => ts > parseFloat(ss)))
        })),
        lt: (ss, Cs) => Cs.some((Cs => {
          const ts = parseFloat(Cs);
          return !isNaN(ts) && ss.some((ss => ts < parseFloat(ss)))
        }))
      };

    function hx(ss, Cs) {
      return !ss || Object.entries(ss).every((ss => {
        let [ts, ks] = ss;
        const os = null == Cs ? void 0 : Cs[ts];
        if (null == os) return !1;
        const Es = zx[ks.operator];
        return !!Es && Es(ks.values.map(String), [String(os)])
      }))
    }

    function px(ss, Cs, ts) {
      return rz({
        distinct_id: ss,
        userPropertiesToSet: Cs,
        userPropertiesToSetOnce: ts
      })
    }
    const xx = "custom",
      Dx = "i.posthog.com",
      qx = /^\/static\//,
      fx = ["/s/", "/e/", "/i/"];
    var Hx = class {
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
        let Cs = null === (ss = this.instance.config.ui_host) || void 0 === ss ? void 0 : ss.replace(/\/$/, "");
        return Cs || (Cs = this.apiHost.replace(`.${Dx}`, ".posthog.com")), "https://app.posthog.com" === Cs ? "https://us.posthog.com" : Cs
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : xx), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(ss) {
        if (!qx.test(ss)) return;
        const Cs = this.instance.config.asset_host;
        return "string" == typeof Cs && Cs.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(ss) {
        const Cs = Zz(ss);
        return Cs ? Cs.protocol + "//" + Cs.host + Cs.pathname : void 0
      }
      _prepareEndpoint(ss, Cs, ts) {
        if ("ui" === ss) return ts;
        let ks = ts;
        const os = this.instance.config.rewriteRequestPath;
        if (os) {
          var Es;
          const ss = (null === (Es = Zz(ts)) || void 0 === Es ? void 0 : Es.href) || ts;
          ks = os(new URL(ss)).toString()
        }
        if (os && "api" === ss && fx.some((ss => 0 === Cs.indexOf(ss)))) {
          const ss = this._urlKey(ks);
          if (ss) {
            const Cs = this.apiHost;
            let ts = this._ingestionEndpoints;
            (null == ts ? void 0 : ts.apiHost) === Cs && ts.rewriteRequestPath === os || (ts = {
              apiHost: Cs,
              rewriteRequestPath: os,
              urls: new Set
            }, this._ingestionEndpoints = ts), ts.urls.add(ss)
          }
        }
        return ks
      }
      isIngestionEndpoint(ss) {
        const Cs = this._ingestionEndpoints,
          ts = this._urlKey(ss);
        return (null == Cs ? void 0 : Cs.apiHost) === this.apiHost && Cs.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!ts && Cs.urls.has(ts)
      }
      endpointFor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (Cs && (Cs = "/" === Cs[0] ? Cs : `/${Cs}`), "ui" === ss) return this._prepareEndpoint(ss, Cs, this.uiHost + Cs);
        if ("flags" === ss) return this._prepareEndpoint(ss, Cs, this.flagsApiHost + Cs);
        if ("assets" === ss) {
          const ts = this._staticAssetHostOverride(Cs);
          if (ts) return this._prepareEndpoint(ss, Cs, `${ts}${Cs}`)
        }
        if (this.region === xx) return this._prepareEndpoint(ss, Cs, this.apiHost + Cs);
        const ts = Dx + Cs;
        switch (ss) {
          case "assets":
            return this._prepareEndpoint(ss, Cs, `https://${this.region}-assets.${ts}`);
          case "api":
            return this._prepareEndpoint(ss, Cs, `https://${this.region}.${ts}`)
        }
      }
    };
    const Tx = ZP("[Surveys]"),
      Mx = ss => {
        try {
          const Cs = (ss => ((ss, Cs) => `seenSurvey_${function(ss){return ss.current_iteration&&ss.current_iteration>0?`${ss.id}_${ss.current_iteration}`:ss.id}(Cs)}`)(0, ss))(ss);
          if (localStorage.getItem(Cs)) return;
          localStorage.setItem(Cs, "true")
        } catch (ss) {
          Tx.error("Failed to persist survey seen state", ss)
        }
      },
      wx = [vh, Vh, lh],
      Xx = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: Kh
      },
      Ax = ZP("[PostHog ExternalIntegrations]"),
      Sx = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var ux = class {
      constructor(ss) {
        this._instance = ss
      }
      _loadScript(ss, Cs) {
        var ts, ks;
        null === (ts = ht.__PosthogExtensions__) || void 0 === ts || null === (ks = ts.loadExternalDependency) || void 0 === ks || ks.call(ts, this._instance, ss, (ss => {
          if (ss) return Ax.error("failed to load script", ss);
          Cs()
        }))
      }
      startIfEnabledOrStop() {
        var ss;
        for (const [os, Es] of Object.entries(null !== (ss = this._instance.config.integrations) && void 0 !== ss ? ss : {})) {
          var Cs, ts, ks;
          Es && !(null === (Cs = ht.__PosthogExtensions__) || void 0 === Cs || null === (Cs = Cs.integrations) || void 0 === Cs ? void 0 : Cs[os]) && this._loadScript(Sx[os], (() => {
            var ss;
            null === (ss = ht.__PosthogExtensions__) || void 0 === ss || null === (ss = ss.integrations) || void 0 === ss || null === (ss = ss[os]) || void 0 === ss || ss.start(this._instance)
          })), !Es && (null === (ts = ht.__PosthogExtensions__) || void 0 === ts || null === (ts = ts.integrations) || void 0 === ts ? void 0 : ts[os]) && (null === (ks = ht.__PosthogExtensions__) || void 0 === ks || null === (ks = ks.integrations) || void 0 === ks || null === (ks = ks[os]) || void 0 === ks || ks.stop())
        }
      }
    };
    const nx = "autocapture",
      vx = "featureFlags",
      lx = "logs",
      Vx = "surveys";
    var Gx = class {
        constructor(ss) {
          this._instance = ss
        }
        initialize() {}
        get(ss) {
          const Cs = this._instance.persistence;
          if ("string" == typeof ss) return null == Cs ? void 0 : Cs.get_property(ss);
          const ts = {};
          for (const ks of ss) {
            const ss = null == Cs ? void 0 : Cs.get_property(ks);
            lt(ss) || (ts[ks] = ss)
          }
          return ts
        }
        set(ss, Cs) {
          var ts;
          null === (ts = this._instance.persistence) || void 0 === ts || ts.register("string" == typeof ss ? {
            [ss]: Cs
          } : ss)
        }
        remove(ss) {
          var Cs;
          null === (Cs = this._instance.persistence) || void 0 === Cs || Cs.unregister(ss)
        }
      },
      ax = class {
        constructor(ss) {
          this.instance = ss, this._logger = rP, this.kv = new Gx(ss), this.onEvent = ss => Lh(this.instance._addCaptureHook(((Cs, ts) => {
            if (ts) try {
              ss({
                event: Cs,
                properties: ts.properties
              })
            } catch (ss) {
              this._logger.error("Browser extension event listener failed", ss)
            }
          }))), this.onRemoteConfig = ss => {
            const Cs = Cs => {
                try {
                  ss(Cs)
                } catch (ss) {
                  this._logger.error("Browser extension remote config listener failed", ss)
                }
              },
              ts = this.instance._internalEventEmitter.on("extensionsRemoteConfig", Cs);
            return this.instance._lastRemoteConfig && Cs(this.instance._lastRemoteConfig), Lh(ts)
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
          const ss = this.instance.get_property(vs);
          return "string" == typeof ss ? ss : void 0
        }
        get library() {
          return {
            name: Es.LIB_NAME,
            version: Es.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var ss, Cs;
          return null !== (ss = null === (Cs = this.instance.persistence) || void 0 === Cs ? void 0 : Cs.get_initial_props()) && void 0 !== ss ? ss : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var ss, Cs, ts, ks, os;
            const Es = null === (ss = this.instance.sessionManager) || void 0 === ss ? void 0 : ss.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (Cs = null == Es ? void 0 : Es.sessionId) && void 0 !== Cs ? Cs : "",
              windowId: null !== (ts = null == Es ? void 0 : Es.windowId) && void 0 !== ts ? ts : "",
              sessionStartTimestamp: null !== (ks = null == Es ? void 0 : Es.sessionStartTimestamp) && void 0 !== ks ? ks : 0,
              lastActivityTimestamp: null !== (os = null == Es ? void 0 : Es.lastActivityTimestamp) && void 0 !== os ? os : 0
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
          return ut(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(ss) {
          let Cs;
          switch (ss) {
            case vx:
            case "featureFlagsCommon":
              Cs = this.instance.featureFlags;
              break;
            case lx:
              Cs = this.instance.logs;
              break;
            case Vx:
              Cs = this.instance.surveys;
              break;
            case nx:
              Cs = this.instance.autocapture
          }
          return Cs
        }
        capture(ss, Cs, ts) {
          ts ? this.instance.capture(ss, Cs, {
            timestamp: ts.timestamp,
            uuid: ts.uuid,
            $set: ts.set,
            $set_once: ts.setOnce
          }) : this.instance.capture(ss, Cs)
        }
        registerDynamicEventProperties(ss) {
          return Lh(this.instance._registerExtensionEventProperties(ss))
        }
        sendRequest(ss) {
          var Cs = this;
          return It((function*(ss) {
            let ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var ks;
            const os = null !== (ks = ts.target) && void 0 !== ks ? ks : "api",
              Es = Cs.instance.requestRouter.endpointFor(os, ss),
              Ps = "api" === os && "/i/v1/logs" === ss,
              Os = {
                method: ts.method,
                url: ts.query ? Fp(Es, ts.query) : Es,
                data: ts.body,
                headers: ts.headers,
                timeout: ts.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: ts.transport,
                compression: ts.compression,
                compressionFallback: "flags" === ts.target && "best-available" === ts.compression ? xt.Base64 : void 0,
                timestampMode: ts.sentAt
              };
            return Ps && (Os.batchKey = "logs"), "sendBeacon" === ts.transport ? (Cs.instance._send_request(Os), {
              statusCode: 202
            }) : new Promise((ss => {
              Os.callback = ss, Cs.instance._send_request(Os)
            }))
          })).apply(this, arguments)
        }
      };
    const Fx = {};
    let Bx = 0;
    const bx = () => {},
      cx = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      Kx = "Surveys module not available",
      Rx = "sanitize_properties is deprecated. Use before_send instead",
      Lx = "Invalid value for property_denylist config: ",
      gx = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      Ux = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      yx = ss => "$" === ss.charAt(0) && !ft(Ux, ss),
      Wx = /^[A-Za-z0-9_-]{1,400}$/,
      ix = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      rx = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      Zx = ["token", "distinct_id", aC],
      Qx = "posthog",
      Jx = ss => {
        const Cs = {};
        return ss && "unset" !== ss ? ("2025-11-30" > ss || (Cs.strictMinimumDuration = !0), "2026-05-30" > ss || (Cs.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > ss || (Cs.streamNetworkBody = !0), "2026-08-30" > ss || (Cs.captureJsonLd = !0), Cs) : Cs
      },
      Ix = ss => {
        var Cs;
        return uo({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: jP(null == Ct ? void 0 : Ct.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: bx,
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
          debug: tt && Vt(null == tt ? void 0 : tt.search) && -1 !== tt.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == mC || null === (Cs = mC.location) || void 0 === Cs ? void 0 : Cs.protocol),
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
            rP.error("Bad HTTP status: " + ss.statusCode + " " + ss.text)
          },
          get_device_id: ss => ss,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: JC,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: bx
        }, (ss => ({
          rageclick: ss && ss >= "2026-05-30" ? {
            content_ignorelist: NO,
            ignore_text_selection: !0
          } : !ss || "2025-11-30" > ss || {
            content_ignorelist: !0
          },
          capture_pageview: !ss || "2025-05-24" > ss || "history_change",
          session_recording: Jx(ss),
          external_scripts_inject_target: ss && ss >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: ss && ss >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: ss && ss >= "2026-05-30" ? 250 : 0,
          split_storage: !(!ss || "2026-05-30" > ss),
          detect_google_search_app: !(!ss || "2026-05-30" > ss),
          disable_capture_url_hashes: !(!ss || "2026-06-25" > ss),
          cookieWinsOnConflict: !(!ss || "unset" === ss || "2026-08-29" > ss)
        }))(ss))
      },
      Yx = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      dx = ss => {
        const Cs = {};
        for (const [os, Es] of Yx) lt(ss[os]) || (Cs[Es] = ss[os]);
        const ts = IP({}, Cs, ss),
          ks = ss.__preview_external_dependency_versioned_paths;
        return lt(ks) || (lt(ss.strict_script_versioning) && (ts.strict_script_versioning = !!ks), Vt(ks) && lt(ss.asset_host) && (ts.asset_host = ks)), St(ss.property_blacklist) && (lt(ss.property_denylist) ? ts.property_denylist = ss.property_blacklist : St(ss.property_denylist) ? ts.property_denylist = [...ss.property_blacklist, ...ss.property_denylist] : rP.error(Lx + ss.property_denylist)), ts
      };
    var ex = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(ss) {
          rP.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = ss
        }
      },
      Nx = class ss {
        _removeExtension(ss) {
          if (!ss) return;
          const Cs = this._extensions.indexOf(ss); - 1 !== Cs && this._extensions.splice(Cs, 1)
        }
        _replaceExtension(ss, Cs) {
          var ts;
          return this._removeExtension(ss), this._extensions.push(Cs), null === (ts = Cs.initialize) || void 0 === ts || ts.call(Cs), Cs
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
          let Cs, ts, ks;
          ss ? (Cs = `persistence is set to '${this.config.persistence}'`, ts = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", ks = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (Cs = "persistence is disabled (disable_persistence is true)", ts = "on every page load", ks = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${Cs} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${ts}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${ks}`)
        }
        _syncCookielessIdentity() {
          const ss = this.persistence;
          if (!ss || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || ss.load(!0);
          const Cs = this.get_distinct_id();
          if (!Cs || "$posthog_cookieless" === Cs) {
            const Cs = this.config.get_device_id(zO());
            this.register({
              distinct_id: Cs,
              $device_id: Cs
            }), ss.set_property(AC, ZC)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var ss, Cs;
          return null !== (ss = null === (Cs = this.featureFlags) || void 0 === Cs ? void 0 : Cs.hasLoadedFlags) && void 0 !== ss && ss
        }
        get flagsEndpointWasHit() {
          var ss, Cs;
          return null !== (ss = null === (Cs = this.featureFlags) || void 0 === Cs ? void 0 : Cs.hasLoadedFlags) && void 0 !== ss && ss
        }
        constructor() {
          var Cs;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new ex, this._personProcessingSetOncePropertiesSent = !1, this.version = Es.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new mp, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = Ix(), this.SentryIntegration = bz, this.sentryIntegration = ss => function(ss, Cs) {
            const ts = Bz(ss, Cs);
            return {
              name: Fz,
              processEvent: ss => ts(ss)
            }
          }(this, ss), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new dp(this), this.pageViewManager = new cz(this), this.rateLimiter = new ih(this), this.requestRouter = new Hx(this), this.consent = new BO(this), this.externalIntegrations = new ux(this);
          const ts = null !== (Cs = ss.__defaultExtensionClasses) && void 0 !== Cs ? Cs : {};
          this.featureFlags = ts.featureFlags && new ts.featureFlags(this), this.toolbar = ts.toolbar && new ts.toolbar(this), this.surveys = ts.surveys && new ts.surveys(this), this.conversations = ts.conversations && new ts.conversations(this), this.logs = ts.logs && new ts.logs(this), this.metrics = ts.metrics && new ts.metrics(this), this.experiments = ts.experiments && new ts.experiments(this), this.exceptions = ts.exceptions && new ts.exceptions(this), this.people = {
            set: (ss, Cs, ts) => {
              const ks = Vt(ss) ? {
                [ss]: Cs
              } : ss;
              this.setPersonProperties(ks), null == ts || ts({})
            },
            set_once: (ss, Cs, ts) => {
              const ks = Vt(ss) ? {
                [ss]: Cs
              } : ss;
              this.setPersonProperties(void 0, ks), null == ts || ts({})
            }
          }, this.on("eventCaptured", (ss => rP.info(`send "${null==ss?void 0:ss.event}"`, ss)))
        }
        init(Cs, ts, ks) {
          if (ks && ks !== Qx) {
            var os;
            const Es = null !== (os = Fx[ks]) && void 0 !== os ? os : new ss;
            return Es._init(Cs, ts, ks), Fx[ks] = Es, Fx[Qx][ks] = Es, Es
          }
          return this._init(Cs, ts, ks)
        }
        _init(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            ts = arguments.length > 2 ? arguments[2] : void 0;
          var ks, os, Ps;
          const Os = Vt(ss) ? ss.trim() : "";
          if (!Os) return rP.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var zs;
          if (this.__loaded) return Os !== (null === (zs = this.config) || void 0 === zs ? void 0 : zs.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${Os}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = Ix(Cs.defaults), Cs.debug = this._checkLocalStorageForDebug(Cs.debug), this._originalUserConfig = Cs, this._triggered_notifs = [], Cs.person_profiles ? this._initialPersonProfilesConfig = Cs.person_profiles : Cs.process_person && (this._initialPersonProfilesConfig = Cs.process_person);
          const hs = Ix(Cs.defaults),
            ps = dx(Cs),
            xs = IP({}, hs, ps, {
              name: ts,
              token: Os
            });
          nt(hs.rageclick) && nt(ps.rageclick) && (xs.rageclick = IP({}, hs.rageclick, ps.rageclick)), nt(hs.session_recording) && nt(ps.session_recording) && (xs.session_recording = IP({}, hs.session_recording, ps.session_recording)), this.set_config(xs), this.config.on_xhr_error && rP.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = Cs.disable_compression ? void 0 : Sh.GZipJS;
          const Ds = this._is_persistence_disabled(),
            qs = !this._inCookielessMode();
          if (this.persistence = new Ah(this.config, Ds, !0, qs), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new Ah(uo(uo({}, this.config), {}, {
              persistence: "sessionStorage"
            }), Ds, !1, qs), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !Ds && FO._is_supported()) {
            const ss = FO._parse(this._sessionRegisteredPropertiesStorageKey);
            St(ss) && ss.forEach((ss => {
              Vt(ss) && this._sessionRegisteredPropKeys.add(ss)
            }))
          } else FO._remove(this._sessionRegisteredPropertiesStorageKey);
          const fs = uo({}, this.persistence.props),
            Hs = uo({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new Jp(((ss, Cs) => this._send_retriable_request(ss, Cs)), this.config.request_queue_config), this._retryQueue = new Yp(this), this.__request_queue = [];
          const Ts = this._inCookielessMode();
          Ts || (this.sessionManager = new Cx(this), this.sessionPropsManager = new Np(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((ss, Cs, ts) => {
            ((null == ts ? void 0 : ts.activityTimeout) || (null == ts ? void 0 : ts.sessionPastMaximumLength) || (null == ts ? void 0 : ts.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (rP.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(Ts)
          }), 0)) : (rP.info("Initializing extensions synchronously"), this._initExtensions(Ts)), Es.DEBUG = Es.DEBUG || this.config.debug, Es.DEBUG && rP.info("Starting in debug mode", {
            this: this,
            config: Cs,
            thisC: uo({}, this.config),
            p: fs,
            s: Hs
          }), this.config.identity_distinct_id && !(null === (ks = Cs.bootstrap) || void 0 === ks ? void 0 : ks.distinctID) && (Cs.bootstrap = uo(uo({}, Cs.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const Ms = null === (os = Cs.bootstrap) || void 0 === os ? void 0 : os.distinctID;
          if (this._hasStableInitialDistinctId = !!Ms && !Gt(Ms), null === (Ps = Cs.bootstrap) || void 0 === Ps ? void 0 : Ps.distinctID) {
            const ss = Cs.bootstrap.distinctID,
              ts = this.get_distinct_id(),
              ks = this.persistence.get_property(AC);
            if (Cs.bootstrap.isIdentifiedID && null != ts && ts !== ss && "anonymous" === ks) this.identify(ss);
            else if (Cs.bootstrap.isIdentifiedID && null != ts && ts !== ss && "identified" === ks) rP.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const ts = this.config.get_device_id(zO()),
                ks = Cs.bootstrap.isIdentifiedID ? ts : ss;
              this.persistence.set_property(AC, Cs.bootstrap.isIdentifiedID ? QC : ZC), this.register({
                distinct_id: ss,
                $device_id: ks
              })
            }
          }
          if (Ts) this.register_once({
            distinct_id: GC,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const ss = this.config.get_device_id(zO());
            this.register_once({
              distinct_id: ss,
              $device_id: ss
            }, ""), this.persistence.set_property(AC, ZC)
          }
          return sO(mC, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), sO(mC, "pageshow", (() => {
            var ss;
            this._isPageUnloading = !1, this._isShutdown || null === (ss = this._retryQueue) || void 0 === ss || ss.resume()
          })), Cs.segment ? az(this, (() => this._loaded())) : this._loaded(), ut(this.config._onCapture) && this.config._onCapture !== bx && (rP.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (ss => this.config._onCapture(ss.event, ss)))), this.config.ip && rP.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return kx.apply(this, arguments)
          }().then((ss => {
            ss && this.register({
              [ls]: ss
            })
          })).catch(bx), this
        }
        _isSharedExtension(ss) {
          const Cs = ss;
          return Vt(Cs.name) && ut(Cs.setup)
        }
        _enrollExtension(ss, Cs) {
          var ts = this;
          this._isSharedExtension(ss) ? Cs.push(It((function*() {
            try {
              yield ss.setup(ts._getBrowserClientAdapter())
            } catch (ts) {
              rP.error(`Failed to set up extension "${ss.name}"`, ts);
              try {
                var Cs;
                yield null === (Cs = ss.dispose) || void 0 === Cs ? void 0 : Cs.call(ss)
              } catch (Cs) {
                rP.error(`Failed to dispose extension "${ss.name}"`, Cs)
              }
            }
          }))) : this._extensions.push(ss)
        }
        _enrollFeatureFlags() {
          var Cs, ts, ks, os = this;
          const Es = null !== (Cs = null === (ts = this.config.__extensionClasses) || void 0 === ts ? void 0 : ts.featureFlags) && void 0 !== Cs ? Cs : null === (ks = ss.__defaultExtensionClasses) || void 0 === ks ? void 0 : ks.featureFlags;
          var Ps, Os, zs;
          if (Es)
            if (this.featureFlags && this.featureFlags instanceof Es || (null === (Ps = this._featureFlagsReloadingUnsubscribe) || void 0 === Ps || Ps.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new Es(this)), ut(this.featureFlags.onReloading) && ut(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const ss = this.featureFlags;
                It((function*() {
                  try {
                    yield ss.setup(os._getBrowserClientAdapter())
                  } catch (Cs) {
                    rP.error("Failed to set up feature flags", Cs);
                    const ks = os._featureFlagsReloadingUnsubscribe;
                    os._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == ks || ks()
                    } catch (ss) {
                      rP.error("Failed to unsubscribe feature flag reloading", ss)
                    }
                    try {
                      yield ss.dispose()
                    } catch (ss) {
                      rP.error("Failed to dispose feature flags", ss)
                    }
                  }
                }))()
              }
            } else null === (Os = (zs = this.featureFlags).initialize) || void 0 === Os || Os.call(zs)
        }
        _initExtensions(Cs) {
          const ts = performance.now(),
            ks = uo(uo({}, ss.__defaultExtensionClasses), this.config.__extensionClasses),
            os = [];
          var Es, Ps, Os, zs, hs, ps, xs, Ds;
          ks.exceptions && this._extensions.push(this.exceptions = null !== (Es = this.exceptions) && void 0 !== Es ? Es : new ks.exceptions(this)), ks.historyAutocapture && this._extensions.push(this.historyAutocapture = new ks.historyAutocapture(this)), ks.tracingHeaders && this._extensions.push(this.tracingHeaders = new ks.tracingHeaders(this)), ks.siteApps && this._extensions.push(this.siteApps = new ks.siteApps(this)), ks.sessionRecording && !Cs && this._extensions.push(this.sessionRecording = new ks.sessionRecording(this)), this.config.disable_scroll_properties || os.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), ks.autocapture && this._enrollExtension(this.autocapture = new ks.autocapture(this), os), ks.surveys && this._enrollExtension(this.surveys = null !== (Ps = this.surveys) && void 0 !== Ps ? Ps : new ks.surveys(this), os), ks.logs && this._enrollExtension(this.logs = null !== (Os = this.logs) && void 0 !== Os ? Os : new ks.logs(this), os), ks.metrics && this._extensions.push(this.metrics = null !== (zs = this.metrics) && void 0 !== zs ? zs : new ks.metrics(this)), ks.conversations && this._extensions.push(this.conversations = null !== (hs = this.conversations) && void 0 !== hs ? hs : new ks.conversations(this)), ks.productTours && this._extensions.push(this.productTours = new ks.productTours(this)), ks.heatmaps && this._extensions.push(this.heatmaps = new ks.heatmaps(this)), ks.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new ks.webVitalsAutocapture(this)), ks.exceptionObserver && this._extensions.push(this.exceptionObserver = new ks.exceptionObserver(this)), ks.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new ks.deadClicksAutocapture(this, lz)), ks.toolbar && this._extensions.push(this.toolbar = null !== (ps = this.toolbar) && void 0 !== ps ? ps : new ks.toolbar(this)), ks.experiments && this._extensions.push(this.experiments = null !== (xs = this.experiments) && void 0 !== xs ? xs : new ks.experiments(this)), ks.webMCP && this._extensions.push(this.webMCP = null !== (Ds = this.webMCP) && void 0 !== Ds ? Ds : new ks.webMCP(this)), this._extensions.forEach((ss => {
            ss.initialize && os.push((() => {
              var Cs;
              null === (Cs = ss.initialize) || void 0 === Cs || Cs.call(ss)
            }))
          })), os.push((() => {
            if (this._pendingRemoteConfig) {
              const ss = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((Cs => {
                var ts;
                return null === (ts = Cs.onRemoteConfig) || void 0 === ts ? void 0 : ts.call(Cs, ss)
              }))
            }
          })), this._processInitTaskQueue(os, ts)
        }
        _processInitTaskQueue(ss, Cs) {
          for (; ss.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - Cs >= 30 && ss.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(ss, Cs)
            }), 0));
            const ts = ss.shift();
            if (ts) try {
              ts()
            } catch (ss) {
              rP.error("Error initializing extension:", ss)
            }
          }
          const ts = Math.round(performance.now() - Cs);
          this.register_for_session({
            [FC]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [BC]: ts
          }), this.config.__preview_deferred_init_extensions && rP.info(`PostHog extensions initialized (${ts}ms)`)
        }
        _onRemoteConfig(ss) {
          if (!Ct || !Ct.body) return rP.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(ss)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = ss), this._lastRemoteConfig = ss, this.compression = void 0, ss.ok) {
            var Cs;
            const ts = ss.config;
            ts.supportedCompression && !this.config.disable_compression && (this.compression = ft(ts.supportedCompression, Sh.GZipJS) ? Sh.GZipJS : ft(ts.supportedCompression, Sh.Base64) ? Sh.Base64 : void 0), (null === (Cs = ts.analytics) || void 0 === Cs ? void 0 : Cs.endpoint) && (this.analyticsDefaultEndpoint = ts.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : JC
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", ss), this._extensions.forEach((Cs => {
            var ts;
            return null === (ts = Cs.onRemoteConfig) || void 0 === ts ? void 0 : ts.call(Cs, ss)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (ss) {
            rP.critical("`loaded` function failed", ss)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == tt ? void 0 : tt.hostname)) {
            const ss = tt.hostname,
              Cs = this.config.internal_or_test_user_hostname;
            ("string" == typeof Cs ? ss === Cs : Cs.test(ss)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new Zh(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var ss;
          this.is_capturing() && this.config.request_batching && (null === (ss = this._requestQueue) || void 0 === ss || ss.enable())
        }
        _dom_loaded() {
          this.is_capturing() && QP(this.__request_queue, (ss => this._send_retriable_request(ss))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var ss, Cs, ts, ks, os, Es;
          this._isPageUnloading = !0, null === (ss = this.surveys) || void 0 === ss || null === (Cs = ss.handlePageUnload) || void 0 === Cs || Cs.call(ss), null === (ts = this.metrics) || void 0 === ts || ts.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(dC), null === (ks = this.logs) || void 0 === ks || ks.flushLogs("sendBeacon"), null === (os = this._requestQueue) || void 0 === os || os.unload(), null === (Es = this._retryQueue) || void 0 === Es || Es.unload()) : this._shouldCapturePageleave() && this.capture(dC, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(ss) {
          Qp(this, ss)
        }
        _send_retriable_request(ss, Cs) {
          this._retryQueue ? this._retryQueue.retriableRequest(ss, Cs) : this._send_request(Cs ? uo(uo({}, ss), {}, {
            transport: Cs
          }) : ss)
        }
        _execute_array(ss) {
          Bx++;
          try {
            let Cs;
            const ts = [],
              ks = [],
              os = [];
            QP(ss, (ss => {
              if (ss)
                if (Cs = ss[0], St(Cs)) os.push(ss);
                else if (ut(ss)) try {
                ss.call(this)
              } catch (Cs) {
                rP.error("Error executing queued PostHog call", ss, Cs)
              } else St(ss) && "alias" === Cs ? ts.push(ss) : St(ss) && -1 !== Cs.indexOf("capture") && ut(this[Cs]) ? os.push(ss) : ks.push(ss)
            }));
            const Es = function(ss, Cs) {
              QP(ss, (function(ss) {
                try {
                  if (St(ss[0])) {
                    let ts = Cs;
                    JP(ss, (function(ss) {
                      ts = ts[ss[0]].apply(ts, ss.slice(1))
                    }))
                  } else Cs[ss[0]].apply(Cs, ss.slice(1))
                } catch (Cs) {
                  rP.error("Error executing queued PostHog call", ss, Cs)
                }
              }))
            };
            Es(ts, this), Es(ks, this), Es(os, this)
          } finally {
            Bx--
          }
        }
        push(Cs) {
          if (Bx > 0 && St(Cs) && Vt(Cs[0])) {
            const ts = ss.prototype[Cs[0]];
            ut(ts) && ts.apply(this, Cs.slice(1))
          } else this._execute_array([Cs])
        }
        get _facebookClickIdChannel() {
          return {
            property: as,
            persistenceKey: Fs,
            cookieName: "_fbc",
            pattern: ix,
            register: (ss, Cs) => {
              var ts;
              return null === (ts = this.persistence) || void 0 === ts ? void 0 : ts.register({
                [Fs]: {
                  value: ss,
                  delivered: Cs
                }
              })
            },
            unregister: () => {
              var ss;
              return null === (ss = this.persistence) || void 0 === ss ? void 0 : ss.unregister(Fs)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: Bs,
            persistenceKey: bs,
            cookieName: "_fbp",
            pattern: rx,
            register: (ss, Cs) => {
              var ts;
              return null === (ts = this.persistence) || void 0 === ts ? void 0 : ts.register({
                [bs]: {
                  value: ss,
                  delivered: Cs
                }
              })
            },
            unregister: () => {
              var ss;
              return null === (ss = this.persistence) || void 0 === ss ? void 0 : ss.unregister(bs)
            }
          }
        }
        _getPersistedMetaIdentifier(ss) {
          var Cs;
          const ts = null === (Cs = this.persistence) || void 0 === Cs ? void 0 : Cs.get_property(ss.persistenceKey);
          return Vt(ts) && ss.pattern.test(ts) ? {
            value: ts,
            delivered: !1
          } : nt(ts) && Vt(ts.value) && ss.pattern.test(ts.value) ? {
            value: ts.value,
            delivered: !0 === ts.delivered
          } : void 0
        }
        _storeMetaIdentifier(ss, Cs, ts) {
          return Cs === (null == ts ? void 0 : ts.value) ? {
            value: Cs,
            pending: !ts.delivered
          } : (ss.register(Cs, !1), {
            value: Cs,
            pending: !0
          })
        }
        _readMetaCookie(ss) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const Cs = tO(ss.cookieName);
          return Vt(Cs) && ss.pattern.test(Cs) ? Cs : void 0
        }
        _updateFacebookClickId(ss, Cs, ts, ks) {
          if (!this.persistence) return;
          const os = this._facebookClickIdChannel;
          this.persistence.refreshKey(os.persistenceKey);
          const Es = this._getPersistedMetaIdentifier(os);
          if (ks) return void os.unregister();
          if (ts) return Vt(Cs) && ix.test(Cs) ? this._storeMetaIdentifier(os, Cs, Es) : void os.unregister();
          const Ps = Vt(ss) && Wx.test(ss) ? ss : void 0,
            Os = this._readMetaCookie(os);
          return Os && ((ss, Cs, ts) => {
            const ks = ss.split(".");
            if (Cs) return ks[3] === Cs;
            if (!ts) return !0;
            const os = ts.value.split(".");
            return ks[3] === os[3] || Number(ks[2]) > Number(os[2])
          })(Os, Ps, Es) ? this._storeMetaIdentifier(os, Os, Es) : Ps ? (null == Es ? void 0 : Es.value.split(".")[3]) === Ps ? {
            value: Es.value,
            pending: !Es.delivered
          } : this._storeMetaIdentifier(os, `fb.1.${Date.now()}.${Ps}`, Es) : Es ? {
            value: Es.value,
            pending: !Es.delivered
          } : void 0
        }
        _updateFacebookBrowserId(ss, Cs, ts) {
          if (!this.persistence) return;
          const ks = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(ks.persistenceKey);
          const os = this._getPersistedMetaIdentifier(ks);
          if (ts) return void ks.unregister();
          if (Cs) return Vt(ss) && rx.test(ss) ? this._storeMetaIdentifier(ks, ss, os) : void ks.unregister();
          const Es = this._readMetaCookie(ks);
          return Es ? this._storeMetaIdentifier(ks, Es, os) : os ? {
            value: os.value,
            pending: !os.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(ss, Cs) {
          if (!this.persistence) return;
          this.persistence.refreshKey(ss.persistenceKey);
          const ts = this._getPersistedMetaIdentifier(ss);
          (null == ts ? void 0 : ts.value) !== Cs || ts.delivered || ss.register(Cs, !0)
        }
        capture(ss, Cs, ts) {
          var ks, os;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void rP.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (lt(ss) || !Vt(ss)) return void rP.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === ss && this._inCookielessMode()) return;
          const Es = !this.config.opt_out_useragent_filter && this._is_bot();
          if (Es && !this.config.__preview_capture_bot_pageviews) return;
          const Ps = (null == ts ? void 0 : ts.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == Ps ? void 0 : Ps.isRateLimited) return void rP.critical("This capture call is ignored due to client rate limiting.");
          let Os;
          (null == Cs ? void 0 : Cs.$current_url) && !Vt(null == Cs ? void 0 : Cs.$current_url) && (rP.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == Cs || delete Cs.$current_url), "$exception" !== ss || (null == ts ? void 0 : ts._originatedFromCaptureException) || rP.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (Os = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const zs = new Date,
            hs = (null == ts ? void 0 : ts.timestamp) || zs,
            ps = Do(null == ts ? void 0 : ts.uuid, zO);
          let xs = {
            uuid: ps,
            event: ss,
            properties: this.calculateEventProperties(ss, Cs || {}, hs, ps)
          };
          "$pageview" === ss && this.config.__preview_capture_bot_pageviews && Es && (xs.event = "$bot_pageview", xs.properties.$browser_type = "bot"), Ps && (xs.properties.$lib_rate_limit_remaining_tokens = Ps.remainingTokens);
          const Ds = "$feature_flag_called" === ss && !1 === xs.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == ts ? void 0 : ts.$set) && !Ds && (xs.$set = null == ts ? void 0 : ts.$set);
          const qs = nt(null == Cs ? void 0 : Cs.$set) ? Cs.$set : void 0,
            fs = St(null == Cs ? void 0 : Cs.$unset) ? Cs.$unset : [],
            Hs = (null == ts ? void 0 : ts.$unset) || [],
            Ts = ss => {
              var Cs;
              const ks = !!(null == ts ? void 0 : ts.$set) && ss in ts.$set;
              return {
                hasProvided: ks || !!qs && ss in qs,
                provided: ks ? null == ts || null === (Cs = ts.$set) || void 0 === Cs ? void 0 : Cs[ss] : null == qs ? void 0 : qs[ss],
                unset: -1 !== fs.indexOf(ss) || -1 !== Hs.indexOf(ss)
              }
            },
            Ms = Ts(as),
            ws = Ts(Bs),
            Xs = [{
              channel: this._facebookClickIdChannel,
              hasProvided: Ms.hasProvided,
              update: this._updateFacebookClickId(null == Os ? void 0 : Os.fbclid, Ms.provided, Ms.hasProvided, Ms.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: ws.hasProvided,
              update: this._updateFacebookBrowserId(ws.provided, ws.hasProvided, ws.unset)
            }];
          for (const {
              channel: as,
              hasProvided: Bs,
              update: bs
            }
            of Xs) bs && !0 === xs.properties.$process_person_profile && bs.pending && !Bs && !Ds && (xs.$set = uo({
            [as.property]: bs.value
          }, xs.$set));
          const As = null == ts ? void 0 : ts.$unset;
          As && (xs.$unset = As);
          const Ss = Ds ? void 0 : this._calculate_set_once_properties(null == ts ? void 0 : ts.$set_once, ss !== NC, ss === eC);
          if (Ss && (xs.$set_once = Ss), (null == ts ? void 0 : ts._noTruncate) || (us = this.config.properties_string_max_length, xs = function(ss, Cs) {
              const ts = new Set;
              return function ss(ks, os) {
                if (ks !== Object(ks)) return Cs ? Cs(ks) : ks;
                if (ts.has(ks)) return;
                let Es;
                if (ts.add(ks), St(ks)) Es = [], QP(ks, (Cs => {
                  Es.push(ss(Cs))
                }));
                else {
                  const Cs = {};
                  JP(yt(ks) ? NP(ks) : ks, ((ks, os) => {
                    ts.has(ks) || (Cs[os] = ss(ks, os))
                  })), Es = Cs
                }
                return Es
              }(ss)
            }(xs, (ss => Vt(ss) ? ss.slice(0, us) : ss))), xs.timestamp = hs, lt(null == ts ? void 0 : ts.timestamp) || (xs.properties.$event_time_override_provided = !0, xs.properties.$event_time_override_system_time = zs), Ds && (xs.properties = function(ss) {
              let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const ts = {},
                ks = Cs => {
                  void 0 !== ss[Cs] && (ts[Cs] = ss[Cs])
                };
              return SE.forEach(ks), Cs.forEach(ks), ts
            }(xs.properties, Zx)), ss === ah || ss === Fh) {
            const ts = null == Cs ? void 0 : Cs[Bh],
              ks = null == Cs ? void 0 : Cs[bh];
            Mx({
              id: ts,
              current_iteration: ks
            }), xs.$set = uo(uo({}, xs.$set), {}, {
              [ox({
                id: ts,
                current_iteration: ks
              }, ss === Fh ? "responded" : "dismissed")]: !0
            })
          } else ss === Gh && (xs.$set = uo(uo({}, xs.$set), {}, {
            [ch]: (new Date).toISOString()
          }));
          var us;
          if (ss === gh) {
            const ss = null == Cs ? void 0 : Cs[yh];
            ss && (xs.$set = uo(uo({}, xs.$set), {}, {
              [`${Uh}/${ss}`]: (new Date).toISOString()
            }))
          }
          const ns = uo(uo({}, xs.properties.$set), xs.$set);
          if (vt(ns) || this.setPersonPropertiesForFlags(ns), !Bt(this.config.before_send)) {
            const ss = this._runBeforeSend(xs);
            if (!ss) return;
            xs = ss, xs.uuid = Do(xs.uuid, zO)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && yx(ss) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const vs = Xs.filter((ss => {
            let {
              channel: Cs,
              update: ts
            } = ss;
            var ks, os, Es;
            const Ps = null !== (ks = null === (os = xs.$set) || void 0 === os ? void 0 : os[Cs.property]) && void 0 !== ks ? ks : nt(null === (Es = xs.properties) || void 0 === Es ? void 0 : Es.$set) ? xs.properties.$set[Cs.property] : void 0;
            return (null == ts ? void 0 : ts.pending) && Ps === ts.value
          }));
          this._internalEventEmitter.emit("eventCaptured", xs);
          const ls = null !== (ks = null == ts ? void 0 : ts._url) && void 0 !== ks ? ks : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            Vs = "recordings" === (null == ts ? void 0 : ts._batchKey) || /\/s\/(?:\?|$)/.test(ls),
            Gs = uo(uo(uo({
              method: "POST",
              url: ls,
              data: xs,
              compression: "best-available",
              preferSyncCompression: null == ts ? void 0 : ts.send_instantly,
              timestampMode: Vs ? "body" : "capture-body",
              batchKey: null == ts ? void 0 : ts._batchKey
            }, Vs && (null === (os = xs.properties) || void 0 === os ? void 0 : os.$session_id) ? {
              batchGroup: xs.properties.$session_id + (xs.properties.$window_id ? `-${xs.properties.$window_id}` : "")
            } : {}), (null == ts ? void 0 : ts.transport) ? {
              transport: ts.transport
            } : {}), vs.length ? {
              fireCallbackOnDrop: !0,
              callback: ss => {
                if (ss.statusCode >= 200 && 300 > ss.statusCode)
                  for (const {
                      channel: Cs,
                      update: ts
                    }
                    of vs) this._markMetaIdentifierDelivered(Cs, ts.value)
              }
            } : {});
          if (!this.config.request_batching || ts && !(null == ts ? void 0 : ts._batchKey) || (null == ts ? void 0 : ts.send_instantly)) {
            var Fs;
            let ss;
            !Gs.transport && !Gs.callback && vt(null !== (Fs = this.config.request_headers) && void 0 !== Fs ? Fs : {}) && this._isPageUnloading && (ss = "sendBeacon"), this._send_retriable_request(Gs, ss)
          } else this._requestQueue.enqueue(Gs);
          return xs
        }
        _addCaptureHook(ss) {
          return this.on("eventCaptured", (Cs => ss(Cs.event, Cs)))
        }
        getExtension(ss) {
          var Cs;
          return null === (Cs = this._browserClientAdapter) || void 0 === Cs ? void 0 : Cs.getExtension(ss)
        }
        _getBrowserClientAdapter() {
          var ss;
          return null !== (ss = this._browserClientAdapter) && void 0 !== ss ? ss : this._browserClientAdapter = new ax(this)
        }
        _registerExtensionEventProperties(ss) {
          this._extensionEventPropertyProducers.push(ss);
          let Cs = !0;
          return () => {
            if (!Cs) return;
            Cs = !1;
            const ts = this._extensionEventPropertyProducers.indexOf(ss); - 1 !== ts && this._extensionEventPropertyProducers.splice(ts, 1)
          }
        }
        _processCookieIdentityChange() {
          let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var Cs, ts, ks;
          return !!(null === (Cs = this.persistence) || void 0 === Cs ? void 0 : Cs.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (ks = this.sessionPersistence) || void 0 === ks || ks.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (ts = this.featureFlags) || void 0 === ts || ts.reset(), ss && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(ss, Cs, ts, ks, Es) {
          if (ts = ts || new Date, !this.persistence || !this.sessionPersistence) return Cs;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const Ps = Es ? void 0 : this.persistence.remove_event_timer(ss);
          let Os = uo({}, Cs);
          if (Os.token = this.config.token, Os.$config_defaults = this.config.defaults, this._inCookielessMode() && (Os[aC] = !0), "$snapshot" === ss) {
            const ss = uo(uo({}, this.persistence.properties()), this.sessionPersistence.properties());
            return Os.distinct_id = ss.distinct_id, (!Vt(Os.distinct_id) && !bt(Os.distinct_id) || Gt(Os.distinct_id)) && rP.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), Os
          }
          const zs = function(ss, Cs, ts) {
            let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var Es, Ps, Os, zs;
            if (!Ot) return {};
            const hs = ss ? [...Yz, ...Cs || []] : [],
              [ps, xs] = so(Ot),
              [Ds, qs] = function(ss) {
                for (let Cs = 0; oo.length > Cs; Cs++) {
                  const [ts, ks, os] = oo[Cs], Es = ss.match(ts);
                  if (Es) {
                    const Cs = os && ss.match(os) || Es;
                    return [ks, (null == Cs ? void 0 : Cs[1]) || ""]
                  }
                }
                return ["", ""]
              }(Ot),
              fs = function() {
                const ss = "u" > typeof navigator ? navigator : void 0;
                return (null == ss ? void 0 : ss.brave) ? {
                  brave: !0
                } : {}
              }(),
              Hs = {};
            lt(ts) || (Hs.detectGoogleSearchApp = ts);
            const Ts = {},
              Ms = null === (Es = navigator) || void 0 === Es || null === (Es = Es.userAgentData) || void 0 === Es ? void 0 : Es.platform,
              ws = null === (Ps = navigator) || void 0 === Ps ? void 0 : Ps.maxTouchPoints,
              Xs = null == mC || null === (Os = mC.screen) || void 0 === Os ? void 0 : Os.width,
              As = null == mC || null === (zs = mC.screen) || void 0 === zs ? void 0 : zs.height,
              Ss = null == mC ? void 0 : mC.devicePixelRatio;
            lt(Ms) || (Ts.userAgentDataPlatform = Ms), lt(ws) || (Ts.maxTouchPoints = ws), lt(Xs) || (Ts.screenWidth = Xs), lt(As) || (Ts.screenHeight = As), lt(Ss) || (Ts.devicePixelRatio = Ss);
            const us = IP(eP({
              $os: ps,
              $os_version: xs,
              $browser: ek(Ot, navigator.vendor, fs, Hs),
              $webview_app: Ds,
              $webview_app_version: qs,
              $device: Co(Ot),
              $device_type: to(Ot, Ts),
              $timezone: Uz(),
              $timezone_offset: Oh()
            }), {
              $current_url: Jz(ks ? fo(null == tt ? void 0 : tt.href) : null == tt ? void 0 : tt.href, hs, ez),
              $host: null == tt ? void 0 : tt.host,
              $pathname: null == tt ? void 0 : tt.pathname,
              $raw_user_agent: Ot.length > 1e3 ? Ot.substring(0, 997) + "..." : Ot,
              $browser_version: mk(Ot, navigator.vendor, fs, Hs),
              $browser_language: Ch(),
              $browser_language_prefix: th(),
              $screen_height: null == mC ? void 0 : mC.screen.height,
              $screen_width: null == mC ? void 0 : mC.screen.width,
              $viewport_height: null == mC ? void 0 : mC.innerHeight,
              $viewport_width: null == mC ? void 0 : mC.innerWidth,
              $lib: os.LIB_NAME,
              $lib_version: os.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return os.SDK_DIST_CHANNEL && (us.$sdk_dist_channel = os.SDK_DIST_CHANNEL), us
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: ss,
              windowId: Cs
            } = this.sessionManager.checkAndGetSessionAndWindowId(Es, ts.getTime(), !0);
            Os.$session_id = ss, Os.$window_id = Cs
          }
          this.sessionPropsManager && IP(Os, this.sessionPropsManager.getSessionProps());
          try {
            var hs;
            if (this.sessionRecording) {
              const Cs = this.sessionRecording.sdkDebugProperties,
                ts = !this._replayDebugPropertiesPaused && yx(ss);
              for (const ss in Cs)(ts || ft(gx, ss)) && (Os[ss] = Cs[ss])
            }
            Os.$sdk_debug_retry_queue_size = null === (hs = this._retryQueue) || void 0 === hs ? void 0 : hs.length
          } catch (ss) {
            Os.$sdk_debug_error_capturing_properties = String(ss)
          }
          let ps;
          if (this.requestRouter.region === xx && (Os.$lib_custom_api_host = this.config.api_host), ps = "$pageview" !== ss || Es ? "$pageleave" !== ss || Es ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(ts) : this.pageViewManager.doPageView(ts, ks), Os = IP(Os, ps), "$pageview" === ss && Ct && (Os.title = Ct.title), !lt(Ps)) {
            const ss = ts.getTime() - Ps;
            Os.$duration = parseFloat((ss / 1e3).toFixed(3))
          }
          Ot && this.config.opt_out_useragent_filter && (Os.$browser_type = this._is_bot() ? "bot" : "browser");
          const xs = this.persistence.properties(),
            Ds = this.sessionPersistence.properties(),
            qs = Os.$groups,
            fs = xs.$groups;
          nt(qs) && !vt(qs) && (Os.$groups = uo(uo({}, nt(fs) ? fs : {}), qs)), JP(["$referrer", "$referring_domain"], (ss => {
            ss in xs && delete Ds[ss]
          }));
          const Hs = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const os of this._extensionEventPropertyProducers.slice()) try {
              IP(Hs, os())
            } catch (ss) {
              rP.error("Failed to produce browser extension event properties", ss)
            }
          Os = IP({}, zs, xs, Ds, uo(uo({}, Hs), Os)), Os.$is_identified = this._isIdentified(), St(this.config.property_denylist) ? JP(this.config.property_denylist, (function(ss) {
            delete Os[ss]
          })) : rP.error(Lx + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const Ts = this.config.sanitize_properties;
          Ts && (rP.error(Rx), Os = Ts(Os, ss));
          const Ms = this._hasPersonProcessing();
          return Os.$process_person_profile = Ms, Ms && !Es && this._requirePersonProcessing("_calculate_event_properties"), Os
        }
        _calculate_set_once_properties(ss) {
          let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var ks;
          if (!this.persistence || !this._hasPersonProcessing()) return ss;
          if (this._personProcessingSetOncePropertiesSent && !ts) return ss;
          const os = this.persistence.get_initial_props(),
            Es = null === (ks = this.sessionPropsManager) || void 0 === ks ? void 0 : ks.getSetOnceProps();
          let Ps = IP({}, os, Es || {}, ss || {});
          const Os = this.config.sanitize_properties;
          return Os && (rP.error(Rx), Ps = Os(Ps, "$set_once")), Cs && (this._personProcessingSetOncePropertiesSent = !0), vt(Ps) ? void 0 : Ps
        }
        register(ss, Cs) {
          var ts;
          null === (ts = this.persistence) || void 0 === ts || ts.register(ss, Cs)
        }
        register_once(ss, Cs, ts) {
          var ks;
          null === (ks = this.persistence) || void 0 === ks || ks.register_once(ss, Cs, ts)
        }
        register_for_session(ss) {
          var Cs, ts;
          null === (Cs = this.persistence) || void 0 === Cs || Cs.syncCookieProperties(), this._processCookieIdentityChange(), null === (ts = this.sessionPersistence) || void 0 === ts || ts.register(ss), Object.keys(ss).forEach((ss => this._sessionRegisteredPropKeys.add(ss))), this._persistSessionRegisteredPropKeys()
        }
        unregister(ss) {
          var Cs;
          null === (Cs = this.persistence) || void 0 === Cs || Cs.unregister(ss)
        }
        unregister_for_session(ss) {
          var Cs;
          null === (Cs = this.sessionPersistence) || void 0 === Cs || Cs.unregister(ss), this._sessionRegisteredPropKeys.delete(ss), this._persistSessionRegisteredPropKeys()
        }
        _register_single(ss, Cs) {
          this.register({
            [ss]: Cs
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((ss => {
            var Cs;
            null === (Cs = this.sessionPersistence) || void 0 === Cs || Cs.unregister(ss)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var ss;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (ss = this.sessionPersistence) || void 0 === ss ? void 0 : ss._disabled) || !FO._is_supported()) return void FO._remove(this._sessionRegisteredPropertiesStorageKey);
          const Cs = [];
          this._sessionRegisteredPropKeys.forEach((ss => Cs.push(ss))), Cs.length > 0 ? FO._set(this._sessionRegisteredPropertiesStorageKey, Cs) : FO._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(ss, Cs) {
          var ts;
          return null === (ts = this.featureFlags) || void 0 === ts ? void 0 : ts.getFeatureFlag(ss, Cs)
        }
        getFeatureFlagPayload(ss) {
          var Cs;
          return null === (Cs = this.featureFlags) || void 0 === Cs ? void 0 : Cs.getFeatureFlagPayload(ss)
        }
        getFeatureFlagResult(ss, Cs) {
          var ts;
          return null === (ts = this.featureFlags) || void 0 === ts ? void 0 : ts.getFeatureFlagResult(ss, Cs)
        }
        getAllFeatureFlags() {
          var ss, Cs;
          return null !== (ss = null === (Cs = this.featureFlags) || void 0 === Cs ? void 0 : Cs.getAllFeatureFlags()) && void 0 !== ss ? ss : []
        }
        isFeatureEnabled(ss, Cs) {
          var ts, ks;
          return null !== (ts = null === (ks = this.featureFlags) || void 0 === ks ? void 0 : ks.isFeatureEnabled(ss, Cs)) && void 0 !== ts ? ts : null == Cs ? void 0 : Cs.defaultValue
        }
        reloadFeatureFlags() {
          var ss;
          null === (ss = this.featureFlags) || void 0 === ss || ss.reloadFeatureFlags()
        }
        updateFlags(ss, Cs, ts) {
          var ks;
          null === (ks = this.featureFlags) || void 0 === ks || ks.updateFlags(ss, Cs, ts)
        }
        updateEarlyAccessFeatureEnrollment(ss, Cs, ts) {
          var ks;
          null === (ks = this.featureFlags) || void 0 === ks || ks.updateEarlyAccessFeatureEnrollment(ss, Cs, ts)
        }
        getEarlyAccessFeatures(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            ts = arguments.length > 2 ? arguments[2] : void 0;
          var ks;
          return null === (ks = this.featureFlags) || void 0 === ks ? void 0 : ks.getEarlyAccessFeatures(ss, Cs, ts)
        }
        on(ss, Cs) {
          return this._internalEventEmitter.on(ss, Cs)
        }
        onFeatureFlags(ss) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(ss) : (ss([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(ss) {
          return this.surveys ? this.surveys.onSurveysLoaded(ss) : (ss([], {
            isLoaded: !1,
            error: Kx
          }), () => {})
        }
        onSessionId(ss) {
          var Cs, ts;
          return null !== (Cs = null === (ts = this.sessionManager) || void 0 === ts ? void 0 : ts.onSessionId(ss)) && void 0 !== Cs ? Cs : () => {}
        }
        getSurveys(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(ss, Cs) : ss([], {
            isLoaded: !1,
            error: Kx
          })
        }
        getActiveMatchingSurveys(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(ss, Cs) : ss([], {
            isLoaded: !1,
            error: Kx
          })
        }
        onActiveMatchingSurveysChanged(ss) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(ss) : (ss([], {
            isLoaded: !1,
            error: Kx
          }), () => {})
        }
        renderSurvey(ss, Cs) {
          var ts;
          null === (ts = this.surveys) || void 0 === ts || ts.renderSurvey(ss, Cs)
        }
        displaySurvey(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xx;
          var ts;
          null === (ts = this.surveys) || void 0 === ts || ts.displaySurvey(ss, Cs)
        }
        cancelPendingSurvey(ss) {
          var Cs;
          null === (Cs = this.surveys) || void 0 === Cs || Cs.cancelPendingSurvey(ss)
        }
        canRenderSurvey(ss) {
          var Cs, ts;
          return null !== (Cs = null === (ts = this.surveys) || void 0 === ts ? void 0 : ts.canRenderSurvey(ss)) && void 0 !== Cs ? Cs : {
            visible: !1,
            disabledReason: Kx
          }
        }
        canRenderSurveyAsync(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var ts, ks;
          return null !== (ts = null === (ks = this.surveys) || void 0 === ks ? void 0 : ks.canRenderSurveyAsync(ss, Cs)) && void 0 !== ts ? ts : Promise.resolve({
            visible: !1,
            disabledReason: Kx
          })
        }
        _validateIdentifyId(ss) {
          return !ss || Gt(ss) ? (rP.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === ss ? (rP.critical(`The string "${ss}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(ss.toLowerCase()) && !["undefined", "null"].includes(ss.toLowerCase()) || (rP.critical(`The string "${ss}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(ss, Cs, ts) {
          if (!this.__loaded || !this.persistence) return rP.uninitializedWarning("posthog.identify");
          if (bt(ss) && (ss = ss.toString(), rP.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(ss)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const ks = this.get_distinct_id(),
            os = this.persistence.syncCookieProperties() && this.get_distinct_id() !== ks,
            Es = this._processCookieIdentityChange(!1),
            Ps = this.persistence._beginCookieSyncSuppression();
          let Os = !1;
          try {
            const ks = this.get_distinct_id();
            this.register({
              $user_id: ss
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: ks
            }, ""), ss !== ks && ss !== this.get_property("__alias") && (this.unregister(Vs), this.register({
              distinct_id: ss
            }));
            const Ps = (this.persistence.get_property("$user_state") || "anonymous") === ZC,
              hs = ss !== ks,
              ps = !hs && Ps;
            if (hs && Ps) {
              var zs;
              const os = this.config.reuseAnonymousId ? {
                distinct_id: ss
              } : {
                distinct_id: ss,
                $anon_distinct_id: ks
              };
              this.persistence.set_property(AC, QC), this.setPersonPropertiesForFlags({
                $set: Cs || {},
                $set_once: ts || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", os, {
                $set: Cs || {},
                $set_once: ts || {}
              }) && (this._cachedPersonProperties = px(ss, Cs, ts)), null === (zs = this.featureFlags) || void 0 === zs || zs.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : ks)
            } else if (ps) {
              this.persistence.set_property(AC, QC);
              const ks = Cs || {},
                os = ts || {};
              this.setPersonPropertiesForFlags({
                $set: ks,
                $set_once: os
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: ks,
                $set_once: os
              }) && (this._cachedPersonProperties = px(ss, Cs, ts))
            } else(Cs || ts) && this.setPersonProperties(Cs, ts);
            hs || os || Es ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(Ts)) : ps && (Cs || ts) && this.reloadFeatureFlags(), Os = !0
          } finally {
            Ps && this.persistence._endCookieSyncSuppression(Os)
          }
        }
        setPersonProperties(ss, Cs) {
          if (!ss && !Cs) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const ts = px(this.get_distinct_id(), ss, Cs);
          this._cachedPersonProperties !== ts ? (this.setPersonPropertiesForFlags({
            $set: ss || {},
            $set_once: Cs || {}
          }, !0), this.capture("$set", {
            $set: ss || {},
            $set_once: Cs || {}
          }) && (this._cachedPersonProperties = ts)) : rP.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(ss) {
          var Cs;
          const ts = (St(ss) ? ss : [ss]).filter((ss => Vt(ss) && ss.length > 0));
          0 !== ts.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (Cs = this.featureFlags) || void 0 === Cs || Cs.unsetPersonPropertiesForFlags(ts, !0), this.capture("$set", {
            $unset: ts
          }), this._cachedPersonProperties = null)
        }
        group(ss, Cs, ts) {
          var ks;
          if (!ss || !Cs) return void rP.error("posthog.group requires a group type and group key");
          null === (ks = this.persistence) || void 0 === ks || ks.syncCookieProperties(), this._processCookieIdentityChange();
          const os = this.getGroups(),
            Es = os[ss] !== Cs;
          if (Es && this.resetGroupPropertiesForFlags(ss), this.register({
              $groups: uo(uo({}, os), {}, {
                [ss]: Cs
              })
            }), (Es || ts) && this._hasPersonProcessing()) {
            const ks = {
              $group_type: ss,
              $group_key: Cs
            };
            ts && (ks.$group_set = ts), this.capture(NC, ks)
          }
          ts && this.setGroupPropertiesForFlags({
            [ss]: ts
          }), Es && !ts && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(ss) {
          let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var ts;
          null === (ts = this.featureFlags) || void 0 === ts || ts.setPersonPropertiesForFlags(ss, Cs)
        }
        resetPersonPropertiesForFlags() {
          let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var Cs;
          null === (Cs = this.featureFlags) || void 0 === Cs || Cs.resetPersonPropertiesForFlags(ss)
        }
        setGroupPropertiesForFlags(ss) {
          let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var ts;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (ts = this.featureFlags) || void 0 === ts || ts.setGroupPropertiesForFlags(ss, Cs))
        }
        resetGroupPropertiesForFlags(ss) {
          var Cs;
          null === (Cs = this.featureFlags) || void 0 === Cs || Cs.resetGroupPropertiesForFlags(ss)
        }
        reset(ss) {
          const Cs = Kt(ss) ? ss : null == ss ? void 0 : ss.resetDeviceID,
            ts = Kt(ss) || null == ss ? void 0 : ss.bootstrap;
          this._reset(Cs, !1, ts)
        }
        _reset(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            ts = arguments.length > 2 ? arguments[2] : void 0;
          var ks, os, Es, Ps, Os, zs;
          if (rP.info("reset"), !this.__loaded) return rP.uninitializedWarning("posthog.reset");
          const hs = null == ts ? void 0 : ts.sessionID;
          this.config.bootstrap = ts || (null === (ks = this._originalUserConfig) || void 0 === ks ? void 0 : ks.bootstrap) || {}, null === (os = this.featureFlags) || void 0 === os || null === (Es = os.updateConfig) || void 0 === Es || Es.call(os, this.config, this._shouldDisableFlags());
          const ps = this.get_property(vs),
            xs = this.get_property(ls),
            Ds = this.get_property(Qs);
          null === (Ps = this.sessionRecording) || void 0 === Ps || Ps.flushBeforeIdentityReset();
          const qs = this.is_capturing();
          Cs || this.consent.reset(), Cs || !qs || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const fs = null === (Os = this.persistence) || void 0 === Os || null === (zs = Os._beginCookieSyncSuppression) || void 0 === zs ? void 0 : zs.call(Os),
            Hs = this._isConsentTransition;
          this._isConsentTransition = Hs || Cs;
          let Ts = !1;
          try {
            var Ms, ws, Xs, As, Ss, us, ns, Vs, Gs, as, Fs, Bs, bs;
            if (null === (Ms = this.persistence) || void 0 === Ms || Ms.clear(), null === (ws = this.sessionPersistence) || void 0 === ws || ws.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), lt(Ds) || null === (as = this.persistence) || void 0 === as || as.register({
                $session_recording_remote_config: Ds
              }), null === (Xs = this.surveys) || void 0 === Xs || Xs.reset(), null === (As = this.featureFlags) || void 0 === As || As.reset(), null === (Ss = this.conversations) || void 0 === Ss || Ss.reset(), null === (us = this.logs) || void 0 === us || us.reset(), null === (ns = this.metrics) || void 0 === ns || ns.reset(), null === (Vs = this.persistence) || void 0 === Vs || Vs.set_property("$user_state", "anonymous"), null === (Gs = this.sessionManager) || void 0 === Gs || Gs.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: GC,
              $device_id: null
            }, "");
            else {
              const Cs = this.config.get_device_id(zO());
              this.register_once({
                distinct_id: Cs,
                $device_id: ss ? Cs : ps
              }, ""), ss || lt(xs) || this.register({
                [ls]: xs
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), ts && (ts.distinctID && !this._inCookielessMode() && (null === (bs = this.persistence) || void 0 === bs || bs.set_property("$user_state", ts.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: ts.distinctID
              })), null === (Fs = this.featureFlags) || void 0 === Fs || Fs.initialize(), !Bt(hs) && !(null === (Bs = this.sessionManager) || void 0 === Bs ? void 0 : Bs.setBootstrapSessionId(hs, !0)))) {
              const ss = uo({}, ts);
              delete ss.sessionID, this.config.bootstrap = ss
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, Ts = !0
          } finally {
            var cs, Ks;
            this._isConsentTransition = Hs, fs && (null === (cs = this.persistence) || void 0 === cs || null === (Ks = cs._endCookieSyncSuppression) || void 0 === Ks || Ks.call(cs, Ts))
          }
          this.reloadFeatureFlags()
        }
        shutdown(ss) {
          var Cs = this;
          return It((function*() {
            if (!Cs.__loaded) return void rP.uninitializedWarning("posthog.shutdown");
            Cs._isShutdown = !0, clearTimeout(Cs._extensionInitTimeout), Cs._extensionInitTimeout = void 0;
            const ss = Cs._featureFlagsReloadingUnsubscribe;
            Cs._featureFlagsReloadingUnsubscribe = void 0;
            for (const ts of [() => {
                var ss;
                return null === (ss = Cs.sessionRecording) || void 0 === ss ? void 0 : ss.dispose()
              }, () => {
                var ss;
                return null === (ss = Cs.logs) || void 0 === ss ? void 0 : ss.flushLogs("sendBeacon")
              }, () => {
                var ss;
                return null === (ss = Cs.metrics) || void 0 === ss ? void 0 : ss.flush("sendBeacon")
              }, () => {
                var ss;
                return null === (ss = Cs.metrics) || void 0 === ss ? void 0 : ss.dispose()
              }, () => {
                var ss;
                return null === (ss = Cs.logs) || void 0 === ss ? void 0 : ss.dispose()
              }, () => {
                var ss;
                return null === (ss = Cs.surveys) || void 0 === ss ? void 0 : ss.dispose()
              }, () => {
                var ss;
                return null === (ss = Cs.autocapture) || void 0 === ss ? void 0 : ss.dispose()
              }, () => null == ss ? void 0 : ss(), () => {
                var ss;
                return null === (ss = Cs._requestQueue) || void 0 === ss ? void 0 : ss.unload()
              }, () => {
                var ss;
                return null === (ss = Cs._retryQueue) || void 0 === ss ? void 0 : ss.unload()
              }, () => {
                var ss;
                return null === (ss = Cs.featureFlags) || void 0 === ss ? void 0 : ss.destroy()
              }, () => {
                var ss;
                return null === (ss = Cs.persistence) || void 0 === ss ? void 0 : ss.destroy()
              }, () => {
                var ss;
                return null === (ss = Cs.sessionPersistence) || void 0 === ss ? void 0 : ss.destroy()
              }]) try {
              const ss = ts();
              ss && ut(ss.then) && ss.then(void 0, (ss => {
                rP.error("Error during shutdown", ss)
              }))
            } catch (ss) {
              rP.error("Error during shutdown", ss)
            }
          }))()
        }
        setIdentity(ss, Cs) {
          var ts;
          delete this.config.identity_claims, this.config.identity_distinct_id = ss, this.config.identity_hash = Cs, this.alias(ss), null === (ts = this.conversations) || void 0 === ts || ts._onIdentityChanged()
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
          var ss, Cs;
          return null !== (ss = null === (Cs = this.sessionManager) || void 0 === Cs ? void 0 : Cs.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== ss ? ss : ""
        }
        get_session_replay_url(ss) {
          if (!this.sessionManager) return "";
          const {
            sessionId: Cs,
            sessionStartTimestamp: ts
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let ks = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${Cs}`);
          if ((null == ss ? void 0 : ss.withTimestamp) && ts) {
            var os;
            const Cs = null !== (os = ss.timestampLookBack) && void 0 !== os ? os : 10;
            if (!ts) return ks;
            ks += `?t=${Math.max(Math.floor(((new Date).getTime()-ts)/1e3)-Cs,0)}`
          }
          return ks
        }
        alias(ss, Cs) {
          return ss === this.get_property("$people_distinct_id") ? (rP.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (lt(Cs) && (Cs = this.get_distinct_id()), ss !== Cs ? (this._register_single(Vs, ss), this.capture("$create_alias", {
            alias: ss,
            distinct_id: Cs
          })) : (rP.warn("alias matches current distinct_id - skipping api call."), this.identify(ss), -1)) : void 0
        }
        set_config(ss) {
          const Cs = uo({}, this.config);
          if (nt(ss)) {
            var ts, ks, os, Ps, Os, zs, hs, ps, xs, Ds, qs, fs, Hs, Ts;
            IP(this.config, dx(ss));
            const Ss = this._is_persistence_disabled();
            if (this.persistence) {
              const ss = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var Ms, ws;
              if (ss && this.sessionPersistence !== this.persistence && (null === (Ms = this.sessionPersistence) || void 0 === Ms || Ms.remove(), null === (ws = this.sessionPersistence) || void 0 === ws || ws.destroy()), this.persistence.update_config(this.config, Cs, Ss), ss) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new Ah(uo(uo({}, this.config), {}, {
                persistence: "sessionStorage"
              }), Ss, !1);
              else {
                var Xs;
                null === (Xs = this.sessionPersistence) || void 0 === Xs || Xs.update_config(uo(uo({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), uo(uo({}, Cs), {}, {
                  persistence: "sessionStorage"
                }), Ss)
              }
            }
            const us = this._checkLocalStorageForDebug(this.config.debug);
            var As;
            Kt(us) && (this.config.debug = us), Kt(this.config.debug) && (this.config.debug ? (Es.DEBUG = !0, HO._is_supported() && HO._set("ph_debug", !0), rP.info("set_config", {
              config: ss,
              oldConfig: Cs,
              newConfig: uo({}, this.config)
            })) : (Es.DEBUG = !1, HO._is_supported() && HO._remove("ph_debug"))), null === (ts = this.featureFlags) || void 0 === ts || null === (ks = ts.updateConfig) || void 0 === ks || ks.call(ts, this.config, this._shouldDisableFlags()), null === (os = this.exceptionObserver) || void 0 === os || os.onConfigChange(), null === (Ps = this.exceptions) || void 0 === Ps || Ps.onConfigChange(), null === (Os = this.metrics) || void 0 === Os || Os.onConfigChange(), null === (zs = this.webMCP) || void 0 === zs || zs.startIfEnabled(), null === (hs = this.sessionRecording) || void 0 === hs || hs.startIfEnabledOrStop(), null === (ps = this.tracingHeaders) || void 0 === ps || ps.startIfEnabledOrStop(), null === (xs = this.autocapture) || void 0 === xs || xs.startIfEnabled(), null === (Ds = this.heatmaps) || void 0 === Ds || Ds.startIfEnabled(), ("capture_pageview" in ss || "disable_capture_url_hashes" in ss) && (null === (As = this.historyAutocapture) || void 0 === As || As.startIfEnabledOrStop()), null === (qs = this.exceptionObserver) || void 0 === qs || qs.startIfEnabledOrStop(), null === (fs = this.deadClicksAutocapture) || void 0 === fs || fs.startIfEnabledOrStop(), null === (Hs = this.surveys) || void 0 === Hs || Hs.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (Ts = this.externalIntegrations) || void 0 === Ts || Ts.startIfEnabledOrStop(), !Cs.segment && this.config.segment && this.persistence && az(this, bx, !1)
          }
        }
        _overrideSDKInfo(ss, Cs) {
          Es.LIB_NAME = ss, Es.LIB_VERSION = Cs
        }
        startSessionRecording(ss) {
          const Cs = !0 === ss,
            ts = {
              sampling: Cs || !!(null == ss ? void 0 : ss.sampling),
              linked_flag: Cs || !!(null == ss ? void 0 : ss.linked_flag),
              url_trigger: Cs || !!(null == ss ? void 0 : ss.url_trigger),
              event_trigger: Cs || !!(null == ss ? void 0 : ss.event_trigger)
            };
          var ks, os, Es, Ps, Os;
          Object.values(ts).some(Boolean) && (null === (ks = this.sessionManager) || void 0 === ks || ks.checkAndGetSessionAndWindowId(), ts.sampling && (null === (os = this.sessionRecording) || void 0 === os || os.overrideSampling()), ts.linked_flag && (null === (Es = this.sessionRecording) || void 0 === Es || Es.overrideLinkedFlag()), ts.url_trigger && (null === (Ps = this.sessionRecording) || void 0 === Ps || Ps.overrideTrigger("url")), ts.event_trigger && (null === (Os = this.sessionRecording) || void 0 === Os || Os.overrideTrigger("event"))), this.set_config({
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
        captureException(ss, Cs) {
          try {
            if (!this.exceptions) return;
            const ts = this.exceptions.buildProperties(ss, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(uo(uo({}, ts), Cs))
          } catch (ss) {
            return
          }
        }
        addExceptionStep(ss, Cs) {
          var ts;
          null === (ts = this.exceptions) || void 0 === ts || ts.addExceptionStep(ss, Cs)
        }
        captureLog(ss) {
          var Cs;
          null === (Cs = this.logs) || void 0 === Cs || Cs.captureLog(ss)
        }
        get logger() {
          var Cs, ts;
          return null !== (Cs = null === (ts = this.logs) || void 0 === ts ? void 0 : ts.logger) && void 0 !== Cs ? Cs : ss._noopLogger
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
          var Cs, ts;
          return null !== (Cs = null === (ts = this.toolbar) || void 0 === ts ? void 0 : ts.loadToolbar(ss)) && void 0 !== Cs && Cs
        }
        get_property(ss) {
          var Cs;
          return null === (Cs = this.persistence) || void 0 === Cs ? void 0 : Cs.props[ss]
        }
        getSessionProperty(ss) {
          var Cs;
          return null === (Cs = this.sessionPersistence) || void 0 === Cs ? void 0 : Cs.props[ss]
        }
        toString() {
          var ss;
          let Cs = null !== (ss = this.config.name) && void 0 !== ss ? ss : Qx;
          return Cs !== Qx && (Cs = "posthog." + Cs), Cs
        }
        _isIdentified() {
          var ss, Cs;
          return "identified" === (null === (ss = this.persistence) || void 0 === ss ? void 0 : ss.get_property("$user_state")) || "identified" === (null === (Cs = this.sessionPersistence) || void 0 === Cs ? void 0 : Cs.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var ss, Cs;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && vt(this.getGroups()) && !(null === (ss = this.persistence) || void 0 === ss || null === (ss = ss.props) || void 0 === ss ? void 0 : ss.__alias) && !(null === (Cs = this.persistence) || void 0 === Cs || null === (Cs = Cs.props) || void 0 === Cs ? void 0 : Cs.$epp))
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
          return "never" === this.config.person_profiles ? (rP.error(ss + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(VC, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const ss = this.consent.isOptedOut();
          return this.config.disable_persistence || ss && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var ss, Cs;
          const ts = this._is_persistence_disabled();
          var ks, os, Es;
          return this.is_capturing() || null === (ks = this.logs) || void 0 === ks || ks._onOptOut(), (null === (ss = this.persistence) || void 0 === ss ? void 0 : ss._disabled) !== ts && (null === (os = this.persistence) || void 0 === os || os.set_disabled(ts)), (null === (Cs = this.sessionPersistence) || void 0 === Cs ? void 0 : Cs._disabled) !== ts && (null === (Es = this.sessionPersistence) || void 0 === Es || Es.set_disabled(ts)), this._persistSessionRegisteredPropKeys(), ts
        }
        opt_in_capturing(Cs) {
          var ts;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var ks, os, Es, Ps, Os, zs;
              null === (ks = this.sessionRecording) || void 0 === ks || ks.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (os = this.sessionManager) || void 0 === os || os.destroy(), null === (Es = this.pageViewManager) || void 0 === Es || Es.destroy(), this.sessionManager = new Cx(this), this.pageViewManager = new cz(this), this.persistence && (this.sessionPropsManager = new Np(this, this.sessionManager, this.persistence));
              const Cs = null !== (Ps = null === (Os = this.config.__extensionClasses) || void 0 === Os ? void 0 : Os.sessionRecording) && void 0 !== Ps ? Ps : null === (zs = ss.__defaultExtensionClasses) || void 0 === zs ? void 0 : zs.sessionRecording;
              var hs, ps;
              Cs && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new Cs(this)), this._lastRemoteConfig && (null === (hs = this.sessionRecording) || void 0 === hs || null === (ps = hs.onRemoteConfig) || void 0 === ps || ps.call(hs, this._lastRemoteConfig)))
            }
            var xs, Ds;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (ts = this.sessionRecording) || void 0 === ts || ts.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (xs = this.surveys) || void 0 === xs || xs.loadIfEnabled()), (lt(null == Cs ? void 0 : Cs.captureEventName) || (null == Cs ? void 0 : Cs.captureEventName)) && this.capture(null !== (Ds = null == Cs ? void 0 : Cs.captureEventName) && void 0 !== Ds ? Ds : "$opt_in", null == Cs ? void 0 : Cs.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else rP.warn(cx)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : rP.warn(cx)
        }
        _enterCookielessMode() {
          var ss, Cs;
          const ts = this.sessionRecording;
          null == ts || ts.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: GC,
            $device_id: null
          }), this._removeExtension(ts), this.sessionRecording = void 0, null === (ss = this.sessionManager) || void 0 === ss || ss.destroy(), null === (Cs = this.pageViewManager) || void 0 === Cs || Cs.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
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
          return st ? tx(st, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          Ct && ("visible" === Ct.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(YC, {
            title: Ct.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (Ct.removeEventListener(Ss, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), sO(Ct, Ss, this._visibilityStateListener)))
        }
        debug(ss) {
          !1 === ss ? (null == mC || mC.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == mC || mC.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const ss = this._originalUserConfig || {};
          return "advanced_disable_flags" in ss ? !!ss.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (rP.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(ss, Cs, ts, ks, os) {
            const Es = Cs in ss && !Bt(ss[Cs]),
              Ps = ts in ss && !Bt(ss[ts]);
            return Es ? ss[Cs] : !!Ps && (os && os.warn(`Config field '${ts}' is deprecated. Please use '${Cs}' instead. The old field will be removed in a future major version.`), ss[ts])
          }(ss, "advanced_disable_flags", "advanced_disable_decide", 0, rP)
        }
        _runBeforeSend(ss) {
          var Cs;
          if (Bt(this.config.before_send)) return ss;
          const ts = Object.keys(null !== (Cs = ss.properties) && void 0 !== Cs ? Cs : {}).filter(Lt),
            ks = St(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let os = ss;
          for (const Es of ks) try {
            if (os = Es(os), Bt(os)) {
              const Cs = `Event '${ss.event}' was rejected in beforeSend function`;
              return Rt(ss.event) ? rP.warn(`${Cs}. This can cause unexpected behavior.`) : rP.info(Cs), null
            }
            os.properties && !vt(os.properties) || rP.warn(`Event '${ss.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (Cs) {
            return rP.error(`Error in beforeSend function for event '${ss.event}':`, Cs), null
          }
          for (const Es of ts)
            if (os.properties && Bt(os.properties[Es])) return rP.warn(`Event '${ss.event}' had its '${Es}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return os
        }
        getPageViewId() {
          var ss;
          return null === (ss = this.pageViewManager._currentPageview) || void 0 === ss ? void 0 : ss.pageViewId
        }
        captureTraceFeedback(ss, Cs) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(ss),
            $ai_feedback_text: Cs
          })
        }
        captureTraceMetric(ss, Cs, ts) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(ss),
            $ai_metric_name: Cs,
            $ai_metric_value: String(ts)
          })
        }
        _checkLocalStorageForDebug(ss) {
          const Cs = Kt(ss) && !ss,
            ts = HO._is_supported() && "true" === HO._get("ph_debug");
          return !Cs && (!!ts || ss)
        }
      };
    Nx.__defaultExtensionClasses = {}, Nx._noopLogger = (() => {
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
      function(ss, Cs) {
        for (let ts = 0; Cs.length > ts; ts++) ss.prototype[Cs[ts]] = dP(ss.prototype[Cs[ts]])
      }(Nx, ["identify"]);
    var mx = class {
      constructor(ss) {
        this.disabled = !1 === ss;
        const Cs = nt(ss) ? ss : {};
        this.thresholdPx = Cs.threshold_px || 30, this.timeoutMs = Cs.timeout_ms || 1e3, this.clickCount = Cs.click_count || 3, this.clicks = []
      }
      isRageClick(ss, Cs, ts) {
        if (this.disabled) return !1;
        const ks = this.clicks[this.clicks.length - 1];
        if (ks && Math.abs(ss - ks.x) + Math.abs(Cs - ks.y) < this.thresholdPx && this.timeoutMs > ts - ks.timestamp) {
          if (this.clicks.push({
              x: ss,
              y: Cs,
              timestamp: ts
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: ss,
          y: Cs,
          timestamp: ts
        }];
        return !1
      }
    };
    const jx = "$copy_autocapture",
      sD = ZP("[AutoCapture]");

    function CD(ss, Cs) {
      return Cs.length > ss ? Cs.slice(0, ss) + "..." : Cs
    }

    function tD(ss) {
      if (ss.previousElementSibling) return ss.previousElementSibling;
      let Cs = ss;
      do {
        Cs = Cs.previousSibling
      } while (Cs && !KO(Cs));
      return Cs
    }
    var kD = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(ss) {
          var Cs;
          if (!hz(ss)) return !0;
          const ts = null !== (Cs = this._refreshConfig().css_selector_ignorelist) && void 0 !== Cs ? Cs : dO,
            ks = new Set;
          let os = ss;
          for (; os;) {
            if (ks.size >= 1e3 || ks.has(os)) return !0;
            ks.add(os);
            const ss = os,
              Cs = WO(ss);
            if (ft(Cs, "ph-no-capture") || ft(Cs, "ph-sensitive") || pz(ss) || ts.some((Cs => JO(ss, Cs)))) return !0;
            const Es = os.parentNode;
            os = gO(Es) ? Es.host : Es && KO(Es) ? Es : null
          }
          return !1
        }
        _trackPointer(ss) {
          if (!this.isEnabled || "pointercancel" === ss.type) return void this._clearPointer();
          if ("pointerdown" === ss.type) {
            this._clearPointer();
            const ts = ZO(ss);
            var Cs;
            return void(ss.isPrimary && 0 === ss.button && !ss.ctrlKey && ts && KO(ts) && (this._pointerDown = {
              target: ts,
              excluded: this._isExcludedPointerTarget(ts),
              id: ss.pointerId,
              x: ss.clientX,
              y: ss.clientY,
              released: !1,
              distinctId: null === (Cs = this._client) || void 0 === Cs ? void 0 : Cs.distinctId
            }))
          }
          const ts = this._pointerDown;
          ts && (ss.pointerId !== ts.id || Math.abs(ss.clientX - ts.x) > 5 || Math.abs(ss.clientY - ts.y) > 5 ? this._clearPointer() : "pointerup" === ss.type && (ts.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(ss) {
          var Cs;
          const ts = this._pointerDown;
          this._clearPointer();
          const ks = ZO(ss);
          if ((null == ts ? void 0 : ts.released) && ts.target.isConnected && ts.distinctId === (null === (Cs = this._client) || void 0 === Cs ? void 0 : Cs.distinctId) && ss.pointerId === ts.id && (ss.detail > 0 || "touch" === ss.pointerType || "pen" === ss.pointerType) && 0 === ss.button && 5 >= Math.abs(ss.clientX - ts.x) && 5 >= Math.abs(ss.clientY - ts.y) && ks && (RO(ks, "html") || RO(ks, "body"))) {
            var os;
            if (ts.excluded) return null;
            const ss = null !== (os = this._refreshConfig().css_selector_ignorelist) && void 0 !== os ? os : dO;
            return [ks, null == Ct ? void 0 : Ct.documentElement, null == Ct ? void 0 : Ct.body].some((Cs => {
              if (!Cs) return !1;
              const ts = WO(Cs);
              return ft(ts, "ph-no-capture") || ft(ts, "ph-sensitive") || !hz(Cs) || pz(Cs) || ss.some((ss => JO(Cs, ss)))
            })) ? null : ts.target
          }
        }
        constructor(ss) {
          this._configSource = ss, this.name = nx, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new mx(this._config.rageclick), this._elementSelectors = null
        }
        setup(ss) {
          this._compileUrlPatterns(), this._client = ss;
          const Cs = ss.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? Cs.dispose() : (this._remoteConfigSubscription = Cs, this.startIfEnabled())
        }
        dispose() {
          var ss;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (ss = this._remoteConfigSubscription) || void 0 === ss || ss.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var ss, Cs;
          return this._refreshConfig(), this._config.url_allowlist = null === (ss = this._config.url_allowlist) || void 0 === ss ? void 0 : ss.map((ss => new RegExp(ss))), this._config.url_ignorelist = null === (Cs = this._config.url_ignorelist) || void 0 === Cs ? void 0 : Cs.map((ss => new RegExp(ss))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void sD.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!mC || !Ct) return;
          const ss = this._domEventHandler = ss => {
            ss = ss || (null == mC ? void 0 : mC.event);
            try {
              if ("blur" === ss.type) return void this._clearPointer();
              if (0 === ss.type.indexOf("pointer")) return void this._trackPointer(ss);
              const Cs = "click" === ss.type ? this._recoverClickTarget(ss) : void 0;
              if (Ft(Cs)) return;
              this._captureEvent(ss, "$autocapture", Cs)
            } catch (ss) {
              sD.error("Failed to capture event", ss)
            }
          };
          if (sO(mC, "blur", ss), sO(Ct, "submit", ss, {
              capture: !0
            }), sO(Ct, "change", ss, {
              capture: !0
            }), sO(Ct, "click", ss, {
              capture: !0
            }), JP(["pointerdown", "pointermove", "pointerup", "pointercancel"], (Cs => {
              sO(Ct, Cs, ss, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const ss = this._copiedTextHandler = ss => {
              ss = ss || (null == mC ? void 0 : mC.event);
              try {
                this._captureEvent(ss, jx)
              } catch (ss) {
                sD.error("Failed to capture clipboard event", ss)
              }
            };
            sO(Ct, "copy", ss, {
              capture: !0
            }), sO(Ct, "cut", ss, {
              capture: !0
            }), sO(Ct, "paste", ss, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == mC || mC.removeEventListener("blur", this._domEventHandler), JP(["pointerdown", "pointermove", "pointerup", "pointercancel"], (ss => {
            null == Ct || Ct.removeEventListener(ss, this._domEventHandler, !0)
          })), null == Ct || Ct.removeEventListener("submit", this._domEventHandler, !0), null == Ct || Ct.removeEventListener("change", this._domEventHandler, !0), null == Ct || Ct.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == Ct || Ct.removeEventListener("copy", this._copiedTextHandler, !0), null == Ct || Ct.removeEventListener("cut", this._copiedTextHandler, !0), null == Ct || Ct.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(ss) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !ss.ok) return void this.startIfEnabled();
          const Cs = ss.config;
          Cs.elementsChainAsString && (this._elementsChainAsString = Cs.elementsChainAsString);
          const ts = Cs.autocapture_opt_out;
          var ks;
          Kt(ts) && (null === (ks = this._client) || void 0 === ks || ks.kv.set("$autocapture_disabled_server_side", ts), this._isDisabledServerSide = ts), this.startIfEnabled()
        }
        setElementSelectors(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          ss.size ? this._elementSelectorsByOwner.set(Cs, new Set(ss)) : this._elementSelectorsByOwner.delete(Cs);
          const ts = new Set;
          this._elementSelectorsByOwner.forEach((ss => {
            ss.forEach((ss => ts.add(ss)))
          })), this._elementSelectors = ts
        }
        getElementSelectors(ss, Cs) {
          var ts;
          const ks = [];
          return null === (ts = this._elementSelectors) || void 0 === ts || ts.forEach((ts => {
            const os = null == Ct ? void 0 : Ct.querySelectorAll(ts);
            null == os || os.forEach((os => {
              ss !== os && Cs !== os || ft(ks, ts) || ks.push(ts)
            }))
          })), ks
        }
        get isEnabled() {
          var ss, Cs;
          if (this._disposed) return !1;
          const ts = null === (ss = this._client) || void 0 === ss ? void 0 : ss.kv.get(Ks),
            ks = this._isDisabledServerSide,
            os = this._refreshConfig();
          if (!os.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const Es = os.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (Ft(ks) && !Kt(ts) && !Es) return !1;
          const Ps = null !== (Cs = this._isDisabledServerSide) && void 0 !== Cs ? Cs : !!ts;
          return !!os.enabled && !Ps
        }
        _captureEvent(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            ts = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let ks = ts || ZO(ss);
          LO(ks) && (ks = ks.parentNode || null);
          const os = this._compileUrlPatterns();
          var Es;
          "$autocapture" === Cs && "click" === ss.type && ss instanceof MouseEvent && os.rageclick && (null === (Es = this.rageclicks) || void 0 === Es ? void 0 : Es.isRageClick(ss.clientX, ss.clientY, ss.timeStamp || (new Date).getTime())) && Pz(ks, os.rageclick) && this._captureEvent(ss, "$rageclick", ts);
          const Ps = Cs === jx,
            Os = Ps ? uo(uo({}, os), {}, {
              dom_event_allowlist: void 0
            }) : os;
          if (ks && function(ss, Cs, ts, ks, os, Es) {
              var Ps;
              if (!mC || Oz(ss)) return !1;
              if ((null == ts ? void 0 : ts.url_allowlist) && !yO(ts.url_allowlist, Es)) return !1;
              if ((null == ts ? void 0 : ts.url_ignorelist) && yO(ts.url_ignorelist, Es)) return !1;
              if (null == ts ? void 0 : ts.dom_event_allowlist) {
                const ss = ts.dom_event_allowlist;
                if (ss && !ss.some((ss => Cs.type === ss))) return !1
              }
              const {
                parentIsUsefulElement: Os,
                targetElementList: zs
              } = zz(ss, ks);
              if (! function(ss, Cs) {
                  const ts = null == Cs ? void 0 : Cs.element_allowlist;
                  if (lt(ts)) return !0;
                  for (const ks of ss)
                    if (ts.some((ss => ks.tagName.toLowerCase() === ss))) return !0;
                  return !1
                }(zs, ts)) return !1;
              if (!IO(zs, null == ts ? void 0 : ts.css_selector_allowlist)) return !1;
              if (IO(zs, null !== (Ps = null == ts ? void 0 : ts.css_selector_ignorelist) && void 0 !== Ps ? Ps : dO)) return !1;
              try {
                const ts = mC.getComputedStyle(ss);
                if (ts && "pointer" === ts.getPropertyValue("cursor") && "click" === Cs.type) return !0
              } catch (ss) {}
              const hs = ss.tagName.toLowerCase();
              switch (hs) {
                case "html":
                  return !1;
                case "form":
                  return (os || ["submit"]).indexOf(Cs.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (os || ["change", "click"]).indexOf(Cs.type) >= 0;
                default:
                  return Os ? (os || ["click"]).indexOf(Cs.type) >= 0 : (os || ["click"]).indexOf(Cs.type) >= 0 && (QO.indexOf(hs) > -1 || "true" === ss.getAttribute("contenteditable"))
              }
            }(ks, ss, Os, Ps, Ps ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: os.getCurrentUrl
              }
            })) {
            var zs;
            const {
              props: ts,
              explicitNoCapture: Es,
              target: Ps
            } = function(ss, Cs) {
              let {
                e: ts,
                maskAllElementAttributes: ks,
                maskAllText: os,
                elementAttributeIgnoreList: Es,
                elementsChainAsString: Ps,
                disableCaptureUrlHashes: Os
              } = Cs;
              var zs, hs;
              if (!KO(ss)) return {
                props: {}
              };
              const ps = [ss],
                xs = new Set([ss]);
              let Ds = ss;
              for (; Ds.parentNode && !RO(Ds, "body") && 1e3 > ps.length;)
                if (gO(Ds.parentNode)) {
                  const ss = Ds.parentNode.host;
                  if (xs.has(ss)) break;
                  xs.add(ss), ps.push(ss), Ds = ss
                } else {
                  if (!KO(Ds.parentNode)) break;
                  if (xs.has(Ds.parentNode)) break;
                  xs.add(Ds.parentNode), ps.push(Ds.parentNode), Ds = Ds.parentNode
                } const qs = "click" === ts.type && "http://www.w3.org/2000/svg" === ss.namespaceURI ? ps.findIndex((ss => RO(ss, "button") || RO(ss, "a"))) : -1;
              qs > 0 && (os = os || ps.slice(0, qs + 1).some((ss => !hz(ss) || pz(ss))));
              const fs = [],
                Hs = {};
              let Ts, Ms = !1,
                ws = !1;
              if (JP(ps, (ss => {
                  const Cs = hz(ss);
                  if (RO(ss, "a") && !ks && !(null == Es ? void 0 : Es.includes("href"))) {
                    const ts = ss.getAttribute("href");
                    Ms = !!(Cs && ts && wz(ts)) && (Os ? fo(ts) : ts)
                  }
                  ft(WO(ss), "ph-no-capture") && (ws = !0), fs.push(function(ss, Cs, ts, ks) {
                    let os = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const Es = ss.tagName.toLowerCase(),
                      Ps = {
                        tag_name: Es
                      };
                    QO.indexOf(Es) > -1 && !ts && (Ps.$el_text = "a" === Es.toLowerCase() || "button" === Es.toLowerCase() ? CD(1024, Xz(ss)) : CD(1024, rO(ss)));
                    const Os = WO(ss);
                    Cs || (null == ks ? void 0 : ks.includes("class")) || 0 >= Os.length || (Ps.classes = Os.filter((function(ss) {
                      return "" !== ss
                    }))), JP(ss.attributes, (function(ts) {
                      var Es;
                      if ((!pz(ss) || -1 !== ["name", "id", "class", "aria-label"].indexOf(ts.name)) && !(null == ks ? void 0 : ks.includes(ts.name)) && !Cs && wz(ts.value) && (!Vt(Es = ts.name) || "_ngcontent" !== Es.substring(0, 10) && "_nghost" !== Es.substring(0, 7))) {
                        let ss = ts.value;
                        "class" === ts.name && (ss = UO(ss).join(" ")), Ps["attr__" + ts.name] = CD(1024, "href" === ts.name && os ? fo(ss) : ss)
                      }
                    }));
                    let zs = 1,
                      hs = 1,
                      ps = ss;
                    for (; ps = tD(ps);) zs++, ps.tagName === ss.tagName && hs++;
                    return Ps.nth_child = zs, Ps.nth_of_type = hs, Ps
                  }(ss, ks, os, Es, Os)), JP(function(ss) {
                    if (!hz(ss)) return {};
                    const Cs = {};
                    return JP(ss.attributes, (function(ss) {
                      if (ss.name && 0 === ss.name.indexOf("data-ph-capture-attribute")) {
                        const ts = ss.name.replace("data-ph-capture-attribute-", ""),
                          ks = ss.value;
                        ts && ks && wz(ks) && (Cs[ts] = ks)
                      }
                    })), Cs
                  }(ss), ((ss, Cs) => {
                    ({}).hasOwnProperty.call(Hs, Cs) || (Hs[Cs] = ss)
                  }))
                })), ws) return {
                props: {},
                explicitNoCapture: ws
              };
              if (qs > 0 && (ss = ps[qs], fs.splice(0, qs)), os || (fs[0].$el_text = RO(ss, "a") || RO(ss, "button") ? Xz(ss) : rO(ss)), Ms) {
                var Xs, As;
                fs[0].attr__href = Ms;
                const ss = null === (Xs = Zz(Ms)) || void 0 === Xs ? void 0 : Xs.host,
                  Cs = null == mC || null === (As = mC.location) || void 0 === As ? void 0 : As.host;
                ss && Cs && ss !== Cs && (Ts = Ms)
              }
              return {
                props: IP((us = ts.type, {
                  $event_type: us,
                  $ce_version: 1
                }), Ps ? {} : {
                  $elements: fs
                }, {
                  $elements_chain: (Ss = fs, St(Ss) ? function(ss) {
                    return ss.map((ss => {
                      var Cs, ts;
                      let ks = "";
                      if (ss.tag_name && (ks += ss.tag_name), ss.attr_class) {
                        ss.attr_class.sort();
                        for (const Cs of ss.attr_class) ks += `.${Cs.replace(/"/g,"")}`
                      }
                      const os = uo(uo(uo(uo({}, ss.text ? {
                          text: ss.text
                        } : {}), {}, {
                          "nth-child": null !== (Cs = ss.nth_child) && void 0 !== Cs ? Cs : 0,
                          "nth-of-type": null !== (ts = ss.nth_of_type) && void 0 !== ts ? ts : 0
                        }, ss.href ? {
                          href: ss.href
                        } : {}), ss.attr_id ? {
                          attr_id: ss.attr_id
                        } : {}), ss.attributes),
                        Es = {};
                      return YP(os).sort(((ss, Cs) => {
                        let [ts] = ss, [ks] = Cs;
                        return function(ss, Cs) {
                          return Cs > ss ? -1 : ss > Cs ? 1 : 0
                        }(ts, ks)
                      })).forEach((ss => {
                        let [Cs, ts] = ss;
                        return Es[Sz(Cs.toString())] = Sz(ts.toString())
                      })), ks += ":", ks += YP(Es).map((ss => {
                        let [Cs, ts] = ss;
                        return `${Cs}="${ts}"`
                      })).join(""), ks
                    })).join(";")
                  }(function(ss) {
                    return ss.map((ss => {
                      var Cs, ts;
                      const ks = {
                        text: null === (Cs = ss.$el_text) || void 0 === Cs ? void 0 : Cs.slice(0, 400),
                        tag_name: ss.tag_name,
                        href: null === (ts = ss.attr__href) || void 0 === ts ? void 0 : ts.slice(0, 2048),
                        attr_class: uz(ss),
                        attr_id: ss.attr__id,
                        nth_child: ss.nth_child,
                        nth_of_type: ss.nth_of_type,
                        attributes: {}
                      };
                      return YP(ss).filter((ss => {
                        let [Cs] = ss;
                        return 0 === Cs.indexOf("attr__")
                      })).forEach((ss => {
                        let [Cs, ts] = ss;
                        return ks.attributes[Cs] = ts
                      })), ks
                    }))
                  }(Ss)) : "")
                }, (null === (zs = fs[0]) || void 0 === zs ? void 0 : zs.$el_text) ? {
                  $el_text: null === (hs = fs[0]) || void 0 === hs ? void 0 : hs.$el_text
                } : {}, Ts && "click" === ts.type ? {
                  $external_click_url: Ts
                } : {}, Hs),
                target: ss
              };
              var Ss, us
            }(ks, {
              e: ss,
              maskAllElementAttributes: os.maskAllElementAttributes,
              maskAllText: os.maskAllText,
              elementAttributeIgnoreList: os.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: os.disableCaptureUrlHashes
            });
            if (Es) return !1;
            const Os = this.getElementSelectors(ks, Ps);
            if (Os && Os.length > 0 && (ts.$element_selectors = Os), Cs === jx) {
              const Cs = ss.type || "clipboard";
              if ("paste" !== Cs) {
                var hs, ps;
                const ss = null == mC || null === (hs = mC.getSelection()) || void 0 === hs ? void 0 : hs.toString(),
                  Cs = iO(ss);
                if (!Cs) return !1;
                ts.$selected_content = Cs, ts.$clipboard_text_length = null !== (ps = null == ss ? void 0 : ss.length) && void 0 !== ps ? ps : 0
              }
              ts.$copy_type = Cs
            }
            return null === (zs = this._client) || void 0 === zs || zs.capture(Cs, ts), !0
          }
        }
        isBrowserSupported() {
          return ut(null == Ct ? void 0 : Ct.querySelectorAll)
        }
      },
      oD = class {
        constructor(ss) {
          this._instance = ss
        }
        refresh(ss) {
          const Cs = this._instance.config,
            ts = nt(Cs.autocapture) ? Cs.autocapture : void 0;
          ss.enabled = !!Cs.autocapture, ss.rageclick = Cs.rageclick, ss.maskAllElementAttributes = Cs.mask_all_element_attributes, ss.maskAllText = Cs.mask_all_text, ss.disableCaptureUrlHashes = Cs.disable_capture_url_hashes, ss.getCurrentUrl = Cs.get_current_url, ss.remoteRequestsDisabled = this._instance._shouldDisableFlags(), ss.url_allowlist = null == ts ? void 0 : ts.url_allowlist, ss.url_ignorelist = null == ts ? void 0 : ts.url_ignorelist, ss.dom_event_allowlist = null == ts ? void 0 : ts.dom_event_allowlist, ss.element_allowlist = null == ts ? void 0 : ts.element_allowlist, ss.css_selector_allowlist = null == ts ? void 0 : ts.css_selector_allowlist, ss.css_selector_ignorelist = null == ts ? void 0 : ts.css_selector_ignorelist, ss.element_attribute_ignorelist = null == ts ? void 0 : ts.element_attribute_ignorelist, ss.capture_copied_text = null == ts ? void 0 : ts.capture_copied_text
        }
      };
    const ED = ZP("[ExceptionAutocapture]"),
      PD = () => {},
      OD = ss => {
        var Cs;
        if (ut(ss)) return null !== (Cs = ss.__posthog_layer__) && void 0 !== Cs ? Cs : ss.__rrweb_layer__
      };

    function zD(ss, Cs, ts) {
      try {
        if (!(Cs in ss)) return PD;
        const ks = {
            next: ss[Cs]
          },
          os = ts((function() {
            for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
            return ks.next.apply(this, Cs)
          }));
        return ut(os) && (os.prototype = os.prototype || {}, Object.defineProperties(os, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: ks
          }
        })), ss[Cs] = os, () => {
          if (ss[Cs] === os) return void(ss[Cs] = ks.next);
          let ts = ss[Cs],
            Es = OD(ts);
          for (; Es;) {
            if (Es.next === os) return void(Es.next = ks.next);
            ts = Es.next, Es = OD(ts)
          }
        }
      } catch (ss) {
        return PD
      }
    }
    const hD = ZP("[TracingHeaders]"),
      pD = ZP("[Web Vitals]"),
      xD = 9e5,
      DD = ["CLS", "FCP", "INP", "LCP"],
      qD = ["INP", "LCP"],
      fD = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      HD = "disabled",
      TD = "lazy_loading",
      MD = ZP("[SessionRecording]"),
      wD = [bC, cC, KC, RC, LC, gC, UC, yC, WC],
      XD = ZP("[Heatmaps]");

    function AD(ss) {
      return nt(ss) && "clientX" in ss && "clientY" in ss && bt(ss.clientX) && bt(ss.clientY)
    }
    const SD = ZP("[Product Tours]"),
      uD = ss => {
        var Cs;
        return !ss.config.disable_product_tours && !!(null === (Cs = ss.persistence) || void 0 === Cs ? void 0 : Cs.get_property(is))
      },
      nD = ["$set_once", "$set"],
      vD = ZP("[SiteApps]"),
      lD = "Error while initializing PostHog app with config id ",
      VD = (ss, Cs) => (null == ss ? void 0 : ss.then) ? ss.then(Cs) : Cs(ss),
      GD = "SDK is not enabled or survey functionality is not yet loaded",
      aD = "Disabled. Not loading surveys.";
    var FD = class {
      constructor(ss, Cs) {
        this._configSource = ss, this._initialClientState = Cs, this.name = Vx, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = ss => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!ss.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), Tx.warn("Remote config unavailable. Not loading surveys.");
          const Cs = ss.config.surveys;
          if (Bt(Cs)) return Tx.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = Kt(Cs) ? Cs : Cs.length > 0, Tx.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = ss => {
          this._activeMatchingSurveyCallbacks.slice().forEach((Cs => this._notifyActiveMatchingSurveyCallback(Cs, ss)))
        }
      }
      setup(ss) {
        if (!this._disposed) return this._initializingClient = ss, VD(ss.kv.initialize(), (() => {
          if (this._initializingClient !== ss || this._disposed) return;
          this._initializingClient = void 0, this._client = ss;
          const Cs = ss.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? Cs.dispose() : (this._remoteConfigSubscription = Cs, this.loadIfEnabled())
        }))
      }
      dispose() {
        var ss, Cs, ts, ks, os;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (ss = this._remoteConfigSubscription) || void 0 === ss || ss.dispose(), this._remoteConfigSubscription = void 0, null === (Cs = this._surveyEventReceiver) || void 0 === Cs || Cs.dispose(), this._surveyEventReceiver = null, null === (ts = this._surveyManager) || void 0 === ts || null === (ks = ts.dispose) || void 0 === ks || ks.call(ts), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((ss => {
          ss.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (os = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === os || os.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((ss => clearTimeout(ss))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var ss, Cs;
        null === (ss = this._surveyManager) || void 0 === ss || null === (Cs = ss.clearInMemoryInProgressSurveyState) || void 0 === Cs || Cs.call(ss);
        try {
          var ts;
          null === (ts = this._surveyEventReceiver) || void 0 === ts || ts.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const ss = [];
          for (let Cs = 0; Cs < localStorage.length; Cs++) {
            const ts = localStorage.key(Cs);
            ((null == ts ? void 0 : ts.startsWith("seenSurvey_")) || (null == ts ? void 0 : ts.startsWith("inProgressSurvey_"))) && ss.push(ts)
          }
          ss.forEach((ss => localStorage.removeItem(ss)))
        } catch (ss) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const ss = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void Tx.info("Already initializing surveys, skipping...");
        if (ss.disableSurveys) return void Tx.info(aD);
        if (ss.cookielessMode && this._configSource.isOptedOut()) return void Tx.info("Not loading surveys in cookieless mode without consent.");
        const Cs = this._configSource.getExtensions();
        if (!Cs) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (lt(this._isSurveysEnabled) && !ss.advancedEnableSurveys) return;
        const ts = this._isSurveysEnabled || ss.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const ss = Cs.generateSurveys;
          if (ss) return this._completeSurveyInitialization(ss, ts), void(this._isInitializingSurveys = !1);
          const ks = Cs.loadExternalDependency;
          if (!ks) return this._handleSurveyLoadError(rC), void(this._isInitializingSurveys = !1);
          ks((ss => {
            try {
              if (this._disposed) return;
              const Cs = this._configSource.getExtensions();
              ss || !(null == Cs ? void 0 : Cs.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", ss) : this._completeSurveyInitialization(Cs.generateSurveys, ts)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (ss) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", ss), ss
        }
      }
      _completeSurveyInitialization(ss, Cs) {
        var ts, ks;
        if (this._disposed) return;
        this._surveyManager = ss(Cs), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const os = null === (ts = null !== (ks = this._client) && void 0 !== ks ? ks : this._initialClientState) || void 0 === ts ? void 0 : ts.kv.get(zC);
        os && this._registerEventOrActionBasedSurveys(os), Tx.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(ss, Cs) {
        this._surveyInitializationFailed = !0, Tx.error(ss, Cs), this._notifyActiveMatchingSurveyCallbacks({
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
          this._surveyCallbacks = this._surveyCallbacks.filter((Cs => Cs !== ss))
        }
      }
      getSurveys(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var ts;
        const ks = null !== (ts = this._client) && void 0 !== ts ? ts : this._initialClientState;
        if (!ks || this._disposed) return;
        if (this._config.disableSurveys) return Tx.info(aD), ss([]);
        const os = ks.kv.get(zC);
        if (os && !Cs) return ss(os, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((Cs => {
          let {
            surveys: ts,
            context: ks
          } = Cs;
          this._disposed || ss(ts, ks)
        })).catch((ss => Tx.error("Error in survey callback", ss)));
        const Es = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: ks.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((ss => {
          try {
            return this._handleSurveyResponse(ks, ss)
          } catch (ss) {
            return Tx.error("Error processing surveys response", ss), this._handleSurveyResponse(ks, {
              statusCode: 0,
              error: ss
            })
          }
        }), (ss => this._handleSurveyResponse(ks, {
          statusCode: 0,
          error: ss
        })));
        this._getSurveysInFlightPromise = Es;
        const Ps = () => {
          this._getSurveysInFlightPromise === Es && (this._getSurveysInFlightPromise = null)
        };
        Es.then((Cs => {
          Ps(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(Cs.context), ss(Cs.surveys, Cs.context))
        }), Ps).catch((ss => Tx.error("Error in survey callback", ss)))
      }
      _sendSurveysRequest(ss, Cs) {
        const ts = this._client;
        return ts ? ts.sendRequest(ss, Cs) : new Promise((ss => ss({
          statusCode: 0,
          error: new Error(GD)
        })))
      }
      _handleSurveyResponse(ss, Cs) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: GD
          }
        };
        const ts = Cs.statusCode;
        if (200 !== ts || !Cs.json) {
          const ss = `Surveys API could not be loaded, status: ${ts}`;
          return 0 !== ts ? Tx.error(ss) : Cs.error || Tx.warn(ss), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: ss
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const ks = Cs.json.surveys || [];
        return ss.kv.set({
          [zC]: ks,
          [hC]: Date.now()
        }), this._registerEventOrActionBasedSurveys(ks), {
          surveys: ks,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(ss) {
        var Cs;
        const ts = ss.filter((ss => function(ss) {
          return !(!ss.start_date || ss.end_date)
        }(ss) && (Ex(ss) || function(ss) {
          var Cs;
          return !!(null === (Cs = ss.conditions) || void 0 === Cs || null === (Cs = Cs.actions) || void 0 === Cs || null === (Cs = Cs.values) || void 0 === Cs ? void 0 : Cs.length)
        }(ss))));
        null === (Cs = this._surveyEventReceiver) || void 0 === Cs || Cs.replace(ts)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var ss, Cs;
        const ts = null === (ss = null !== (Cs = this._client) && void 0 !== Cs ? Cs : this._initialClientState) || void 0 === ss ? void 0 : ss.kv.get(hC);
        return bt(ts) && Date.now() - ts > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return bt(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(ss, Cs) {
        var ts;
        const ks = {
          id: ss,
          current_iteration: null !== (ts = null == Cs ? void 0 : Cs.iteration) && void 0 !== ts ? ts : null
        };
        Mx(ks);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (ss) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(ss) {
        for (const Cs of this._surveyCallbacks) try {
          if (!ss.isLoaded) return Cs([], ss);
          this.getSurveys(Cs)
        } catch (ss) {
          Tx.error("Error in survey callback", ss)
        }
      }
      getActiveMatchingSurveys(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!Bt(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(ss, Cs);
        Tx.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(ss) {
        var Cs, ts;
        if (this._disposed) return () => {};
        const ks = {
          callback: ss,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(ks), this._startActiveMatchingSurveyConditions();
        const os = null === (Cs = null !== (ts = this._client) && void 0 !== ts ? ts : this._initialClientState) || void 0 === Cs ? void 0 : Cs.kv.get(zC);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !os && !Bt(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(ks, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(ks), () => {
          var ss;
          ks.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((ss => ss !== ks)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (ss = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === ss || ss.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var ss, Cs, ts;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (ss = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== ss || (this._activeMatchingSurveyConditionsUnsubscribe = null === (Cs = (ts = this._configSource).onMatchingConditionsChanged) || void 0 === Cs ? void 0 : Cs.call(ts, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(ss, Cs) {
        if (this._disposed || !ss.active) return;
        const ts = ++ss.revision,
          ks = ks => {
            if (!this._disposed && ss.active && ts === ss.revision) try {
              const ts = null != Cs ? Cs : {
                  isLoaded: !0
                },
                os = JSON.stringify([ks, ts]);
              if (os === ss.lastResult) return;
              ss.lastResult = os, ss.callback(ks, ts)
            } catch (ss) {
              Tx.error("Error in active matching surveys callback", ss)
            }
          };
        try {
          Cs && !Cs.isLoaded ? ks([]) : this.getActiveMatchingSurveys(ks)
        } catch (ss) {
          Tx.error("Error in active matching surveys callback", ss)
        }
      }
      _getSurveyById(ss) {
        let Cs = null;
        return this.getSurveys((ts => {
          var ks;
          Cs = null !== (ks = ts.find((Cs => Cs.id === ss))) && void 0 !== ks ? ks : null
        })), Cs
      }
      _checkSurveyEligibility(ss) {
        if (Bt(this._surveyManager)) return {
          eligible: !1,
          reason: GD
        };
        const Cs = "string" == typeof ss ? this._getSurveyById(ss) : ss;
        return Cs ? this._surveyManager.checkSurveyEligibility(Cs) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(ss) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (Bt(this._surveyManager)) return {
          eligible: !1,
          reason: GD
        };
        const Cs = "string" == typeof ss ? this._getSurveyById(ss) : ss;
        return Cs ? this._surveyManager.checkSurveyRenderability(Cs) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(ss) {
        if (Bt(this._surveyManager)) return Tx.warn("init was not called"), {
          visible: !1,
          disabledReason: GD
        };
        const Cs = this._checkSurveyRenderability(ss);
        return {
          visible: Cs.eligible,
          disabledReason: Cs.reason
        }
      }
      canRenderSurveyAsync(ss, Cs) {
        return Bt(this._surveyManager) ? (Tx.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: GD
        })) : new Promise((ts => {
          this.getSurveys((Cs => {
            var ks;
            const os = null !== (ks = Cs.find((Cs => Cs.id === ss))) && void 0 !== ks ? ks : null;
            if (os) {
              const ss = this._checkSurveyRenderability(os);
              ts({
                visible: ss.eligible,
                disabledReason: ss.reason
              })
            } else ts({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), Cs)
        }))
      }
      renderSurvey(ss, Cs, ts) {
        var ks;
        if (!this._configSource.isCapturing()) return;
        if (Bt(this._surveyManager)) return void Tx.warn("init was not called");
        const os = "string" == typeof ss ? this._getSurveyById(ss) : ss;
        if (!(null == os ? void 0 : os.id)) return void Tx.warn("Survey not found");
        if (!wx.includes(os.type)) return void Tx.warn(`Surveys of type ${os.type} cannot be rendered in the app`);
        const Es = null == Ct ? void 0 : Ct.querySelector(Cs);
        if (Es) {
          if (null === (ks = os.appearance) || void 0 === ks ? void 0 : ks.surveyPopupDelaySeconds) {
            Tx.info(`Rendering survey ${os.id} with delay of ${os.appearance.surveyPopupDelaySeconds} seconds`);
            const ss = setTimeout((() => {
              var Cs, ks;
              this._renderTimeouts.delete(ss), !this._disposed && this._configSource.isCapturing() && (Tx.info(`Rendering survey ${os.id} with delay of ${null===(Cs=os.appearance)||void 0===Cs?void 0:Cs.surveyPopupDelaySeconds} seconds`), null === (ks = this._surveyManager) || void 0 === ks || ks.renderSurvey(os, Es, ts), Tx.info(`Survey ${os.id} rendered`))
            }), 1e3 * os.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(ss)
          }
          this._surveyManager.renderSurvey(os, Es, ts)
        } else Tx.warn("Survey element not found")
      }
      displaySurvey(ss, Cs) {
        var ts;
        if (!this._configSource.isCapturing()) return;
        if (Bt(this._surveyManager)) return void Tx.warn("init was not called");
        const ks = this._getSurveyById(ss);
        if (!ks) return void Tx.warn("Survey not found");
        let os = ks;
        if ((null === (ts = ks.appearance) || void 0 === ts ? void 0 : ts.surveyPopupDelaySeconds) && Cs.ignoreDelay && (os = uo(uo({}, ks), {}, {
            appearance: uo(uo({}, ks.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), Cs.displayType !== Kh && Cs.initialResponses && Tx.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === Cs.ignoreConditions) {
          const ss = this._checkSurveyEligibility(ks);
          if (!ss.eligible) return void Tx.warn("Survey is not eligible to be displayed: ", ss.reason)
        }
        Cs.displayType !== Rh ? this._surveyManager.handlePopoverSurvey(os, Cs) : this.renderSurvey(os, Cs.selector, Cs.properties)
      }
      cancelPendingSurvey(ss) {
        Bt(this._surveyManager) ? Tx.warn("init was not called") : this._surveyManager.cancelSurvey(ss)
      }
      handlePageUnload() {
        var ss, Cs;
        null === (ss = this._surveyManager) || void 0 === ss || null === (Cs = ss.handlePageUnload) || void 0 === Cs || Cs.call(ss)
      }
    };

    function BD(ss, Cs, ts) {
      if (Bt(ss)) return !1;
      switch (ts) {
        case "exact":
          return ss === Cs;
        case "contains": {
          const ts = Cs.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(ts, "i").test(ss)
        }
        case "regex":
          try {
            return new RegExp(Cs).test(ss)
          } catch (ss) {
            return !1
          }
        default:
          return !1
      }
    }
    var bD = class {
        constructor(ss) {
          this._instance = ss, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new mp, this._checkStep = (ss, Cs) => this._checkStepEvent(ss, Cs) && this._checkStepUrl(ss, Cs) && this._checkStepElement(ss, Cs) && this._checkStepProperties(ss, Cs), this._checkStepEvent = (ss, Cs) => !(null == Cs ? void 0 : Cs.event) || (null == ss ? void 0 : ss.event) === (null == Cs ? void 0 : Cs.event)
        }
        init() {
          var ss, Cs;
          lt(null === (ss = this._instance) || void 0 === ss ? void 0 : ss._addCaptureHook) || (this._captureHookUnsubscribe = null === (Cs = this._instance) || void 0 === Cs ? void 0 : Cs._addCaptureHook(((ss, Cs) => {
            this.on(ss, Cs)
          })))
        }
        dispose() {
          var ss, Cs;
          null === (ss = this._captureHookUnsubscribe) || void 0 === ss || ss.call(this), this._captureHookUnsubscribe = void 0, null === (Cs = this._instance) || void 0 === Cs || null === (Cs = Cs.autocapture) || void 0 === Cs || Cs.setElementSelectors(new Set, this), this._debugEventEmitter = new mp
        }
        register(ss) {
          var Cs, ts;
          if (!lt(null === (Cs = this._instance) || void 0 === Cs ? void 0 : Cs._addCaptureHook) && (ss.forEach((ss => {
              var Cs;
              this._actionRegistry.add(ss), null === (Cs = ss.steps) || void 0 === Cs || Cs.forEach((ss => {
                this._actionEvents.add((null == ss ? void 0 : ss.event) || "")
              }))
            })), null === (ts = this._instance) || void 0 === ts ? void 0 : ts.autocapture)) {
            const ss = new Set;
            this._actionRegistry.forEach((Cs => {
              var ts;
              null === (ts = Cs.steps) || void 0 === ts || ts.forEach((Cs => {
                (null == Cs ? void 0 : Cs.selector) && ss.add(Cs.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(ss, this)
          }
        }
        replace(ss) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(ss)
        }
        on(ss, Cs) {
          null != Cs && 0 != ss.length && (this._actionEvents.has(ss) || this._actionEvents.has(Cs.event)) && this._actionRegistry.forEach((ss => {
            this._checkAction(Cs, ss) && this._debugEventEmitter.emit("actionCaptured", ss.name)
          }))
        }
        _addActionHook(ss) {
          this.onAction("actionCaptured", (Cs => ss(Cs)))
        }
        _checkAction(ss, Cs) {
          if (null == (null == Cs ? void 0 : Cs.steps)) return !1;
          for (const ts of Cs.steps)
            if (this._checkStep(ss, ts)) return !0;
          return !1
        }
        onAction(ss, Cs) {
          return this._debugEventEmitter.on(ss, Cs)
        }
        _checkStepUrl(ss, Cs) {
          if (null == Cs ? void 0 : Cs.url) {
            var ts;
            const ks = null == ss || null === (ts = ss.properties) || void 0 === ts ? void 0 : ts.$current_url;
            if (!ks || "string" != typeof ks) return !1;
            if (!BD(ks, Cs.url, Cs.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(ss, Cs) {
          return !!this._checkStepHref(ss, Cs) && !!this._checkStepText(ss, Cs) && !!this._checkStepSelector(ss, Cs)
        }
        _checkStepHref(ss, Cs) {
          var ts;
          if (!(null == Cs ? void 0 : Cs.href)) return !0;
          const ks = this._getElementsList(ss);
          if (ks.length > 0) return ks.some((ss => BD(ss.href, Cs.href, Cs.href_matching || "exact")));
          const os = (null == ss || null === (ts = ss.properties) || void 0 === ts ? void 0 : ts.$elements_chain) || "";
          return !!os && BD(function(ss) {
            const Cs = ss.match(/(?::|")href="(.*?)"/);
            return Cs ? Cs[1] : ""
          }(os), Cs.href, Cs.href_matching || "exact")
        }
        _checkStepText(ss, Cs) {
          var ts;
          if (!(null == Cs ? void 0 : Cs.text)) return !0;
          const ks = this._getElementsList(ss);
          if (ks.length > 0) return ks.some((ss => BD(ss.text, Cs.text, Cs.text_matching || "exact") || BD(ss.$el_text, Cs.text, Cs.text_matching || "exact")));
          const os = (null == ss || null === (ts = ss.properties) || void 0 === ts ? void 0 : ts.$elements_chain) || "";
          return !!os && (Es = function(ss) {
            const Cs = [],
              ts = /(?::|")text="(.*?)"/g;
            let ks;
            for (; !Bt(ks = ts.exec(ss));) Cs.includes(ks[1]) || Cs.push(ks[1]);
            return Cs
          }(os), Ps = Cs.text, Os = Cs.text_matching || "exact", Es.some((ss => BD(ss, Ps, Os))));
          var Es, Ps, Os
        }
        _checkStepSelector(ss, Cs) {
          var ts, ks;
          if (!(null == Cs ? void 0 : Cs.selector)) return !0;
          const os = null == ss || null === (ts = ss.properties) || void 0 === ts ? void 0 : ts.$element_selectors;
          if (null == os ? void 0 : os.includes(Cs.selector)) return !0;
          const Es = (null == ss || null === (ks = ss.properties) || void 0 === ks ? void 0 : ks.$elements_chain) || "";
          if (Cs.selector_regex && Es) try {
            return new RegExp(Cs.selector_regex).test(Es)
          } catch (ss) {
            return !1
          }
          return !1
        }
        _getElementsList(ss) {
          var Cs;
          return null == (null == ss || null === (Cs = ss.properties) || void 0 === Cs ? void 0 : Cs.$elements) ? [] : null == ss ? void 0 : ss.properties.$elements
        }
        _checkStepProperties(ss, Cs) {
          return !(null == Cs ? void 0 : Cs.properties) || 0 === Cs.properties.length || hx(Cs.properties.reduce(((ss, Cs) => {
            const ts = St(Cs.value) ? Cs.value.map(String) : null != Cs.value ? [String(Cs.value)] : [];
            return ss[Cs.key] = {
              values: ts,
              operator: Cs.operator || "exact"
            }, ss
          }), {}), null == ss ? void 0 : ss.properties)
        }
      },
      cD = class {
        constructor(ss, Cs) {
          var ts, ks;
          this._pendingActivatedItems = [], this._instance = ss, this._onActivationChanged = Cs, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (ts = this._instance) || void 0 === ts || null === (ks = ts.onSessionId) || void 0 === ks ? void 0 : ks.call(ts, (ss => this._onSessionIdChanged(ss)))
        }
        _shouldPersistArmedActivation(ss) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(ss) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(ss, Cs) {
          return !!ss && hx(ss.propertyFilters, null == Cs ? void 0 : Cs.properties)
        }
        _buildEventToItemMap(ss, Cs) {
          const ts = new Map;
          return ss.forEach((ss => {
            var ks;
            null === (ks = ss.conditions) || void 0 === ks || null === (ks = ks[Cs]) || void 0 === ks || null === (ks = ks.values) || void 0 === ks || ks.forEach((Cs => {
              if (null == Cs ? void 0 : Cs.name) {
                const ks = ts.get(Cs.name) || [];
                ks.push(ss.id), ts.set(Cs.name, ks)
              }
            }))
          })), ts
        }
        _getMatchingItems(ss, Cs, ts) {
          const ks = (ts === uh ? this._eventToItems : this._cancelEventToItems).get(ss);
          let os = [];
          return this._getItems((ss => {
            os = ss.filter((ss => null == ks ? void 0 : ks.includes(ss.id)))
          })), os.filter((ks => {
            var os;
            const Es = null === (os = ks.conditions) || void 0 === os || null === (os = os[ts]) || void 0 === os || null === (os = os.values) || void 0 === os ? void 0 : os.find((Cs => Cs.name === ss));
            return this._doesEventMatchFilter(Es, Cs)
          }))
        }
        register(ss) {
          this._register(ss, !1)
        }
        replace(ss) {
          this._register(ss, !0)
        }
        _register(ss, Cs) {
          var ts;
          lt(null === (ts = this._instance) || void 0 === ts ? void 0 : ts._addCaptureHook) || (this._setupEventBasedItems(ss, Cs), this._setupActionBasedItems(ss, Cs))
        }
        _setupActionBasedItems(ss, Cs) {
          const ts = ss.filter((ss => {
            var Cs;
            return null === (Cs = ss.conditions) || void 0 === Cs || null === (Cs = Cs.actions) || void 0 === Cs || null === (Cs = Cs.values) || void 0 === Cs ? void 0 : Cs.length
          }));
          var ks;
          if (Cs && this._actionToItems.clear(), 0 === ts.length) return void(Cs && (null === (ks = this._actionMatcher) || void 0 === ks || ks.replace([])));
          this._actionMatcher || (this._actionMatcher = new bD(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((ss => this.onAction(ss))));
          const os = [];
          ts.forEach((ss => {
            var Cs;
            null === (Cs = ss.conditions) || void 0 === Cs || null === (Cs = Cs.actions) || void 0 === Cs || Cs.values.forEach((Cs => {
              if (os.push(Cs), Cs.name) {
                var ts;
                const ks = null !== (ts = this._actionToItems.get(Cs.name)) && void 0 !== ts ? ts : [];
                ks.includes(ss.id) || ks.push(ss.id), this._actionToItems.set(Cs.name, ks)
              }
            }))
          })), Cs ? this._actionMatcher.replace(os) : this._actionMatcher.register(os)
        }
        _mergeItemMaps(ss, Cs) {
          Cs.forEach(((Cs, ts) => {
            var ks;
            const os = null !== (ks = ss.get(ts)) && void 0 !== ks ? ks : [];
            Cs.forEach((ss => {
              os.includes(ss) || os.push(ss)
            })), ss.set(ts, os)
          }))
        }
        _setupEventBasedItems(ss, Cs) {
          var ts, ks;
          const os = ss.filter((ss => {
              var Cs, ts;
              return (null === (Cs = ss.conditions) || void 0 === Cs ? void 0 : Cs.events) && (null === (ts = ss.conditions) || void 0 === ts || null === (ts = ts.events) || void 0 === ts || null === (ts = ts.values) || void 0 === ts ? void 0 : ts.length) > 0
            })),
            Es = ss.filter((ss => {
              var Cs, ts;
              return (null === (Cs = ss.conditions) || void 0 === Cs ? void 0 : Cs.cancelEvents) && (null === (ts = ss.conditions) || void 0 === ts || null === (ts = ts.cancelEvents) || void 0 === ts || null === (ts = ts.values) || void 0 === ts ? void 0 : ts.length) > 0
            })),
            Ps = this._buildEventToItemMap(ss, uh),
            Os = this._buildEventToItemMap(ss, nh);
          Cs ? (this._eventToItems = Ps, this._cancelEventToItems = Os) : (this._mergeItemMaps(this._eventToItems, Ps), this._mergeItemMaps(this._cancelEventToItems, Os)), (0 !== os.length || 0 !== Es.length || ss.some((ss => {
            var Cs;
            return null === (Cs = ss.conditions) || void 0 === Cs || null === (Cs = Cs.actions) || void 0 === Cs || null === (Cs = Cs.values) || void 0 === Cs ? void 0 : Cs.length
          }))) && (null !== (ts = this._captureHookUnsubscribe) && void 0 !== ts || (this._captureHookUnsubscribe = null === (ks = this._instance) || void 0 === ks ? void 0 : ks._addCaptureHook(((ss, Cs) => {
            this.onEvent(ss, Cs)
          }))))
        }
        onEvent(ss, Cs) {
          var ts, ks;
          const os = this._getLogger(),
            Es = (null == Cs || null === (ts = Cs.properties) || void 0 === ts ? void 0 : ts.$survey_id) || (null == Cs || null === (ks = Cs.properties) || void 0 === ks ? void 0 : ks.$product_tour_id);
          if (Es && this.getActivatedIds().includes(Es)) {
            const ts = this._activationOutcome(ss, Es, Cs);
            if ("consume" === ts) return os.info("event consumed activated item, removing it", {
              event: ss,
              itemId: Es
            }), void this._deactivateItems([Es]);
            if ("persist" === ts) return os.info("shown item promoted to persisted activation", {
              event: ss,
              itemId: Es
            }), this._persistActivation(Es), void this._clearActivationTimestamps([Es])
          }
          if (this._cancelEventToItems.has(ss)) {
            const ts = this._getMatchingItems(ss, Cs, nh);
            ts.length > 0 && (os.info("cancel event matched, cancelling items", {
              event: ss,
              itemsToCancel: ts.map((ss => ss.id))
            }), this._deactivateItems(ts.map((ss => ss.id))), ts.forEach((ss => this._cancelPendingItem(ss.id))))
          }
          if (!this._eventToItems.has(ss)) return;
          os.info("event name matched", {
            event: ss,
            eventPayload: Cs,
            items: this._eventToItems.get(ss)
          });
          const Ps = this._getMatchingItems(ss, Cs, uh);
          this._activateItems(Ps.map((ss => ss.id)))
        }
        onAction(ss) {
          this._actionToItems.has(ss) && this._activateItems(this._actionToItems.get(ss) || [])
        }
        _activateItems(ss) {
          var Cs, ts;
          if (0 === ss.length) return;
          const ks = !!(null === (Cs = this._instance) || void 0 === Cs || null === (ts = Cs.get_session_id) || void 0 === ts ? void 0 : ts.call(Cs)),
            os = [];
          for (const Es of ss) ks && this._shouldPersistArmedActivation(Es) ? this._persistActivation(Es) && this._recordActivationTimestamp(Es) : os.push(Es);
          os.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...os])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(ss) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((Cs => Cs !== ss));
          const Cs = this._getPersistedActivatedIds();
          return !Cs.includes(ss) && (this._setActivatedItems([...Cs, ss]), this._stampActivationSession(), !0)
        }
        _deactivateItems(ss) {
          const Cs = new Set(ss);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((ss => !Cs.has(ss)));
          const ts = this._getRawPersistedActivatedIds(),
            ks = ts.filter((ss => !Cs.has(ss)));
          ks.length !== ts.length && (this._setActivatedItems(ks), 0 === ks.length && this._clearActivationSession()), this._clearActivationTimestamps(ss), this._notifyActivationChanged()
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
          const Cs = this._getActivationTimestampsKey();
          if (!Cs) return {};
          const ts = null === (ss = this._instance) || void 0 === ss || null === (ss = ss.persistence) || void 0 === ss ? void 0 : ss.props[Cs];
          return ts && "object" == typeof ts ? ts : {}
        }
        _recordActivationTimestamp(ss) {
          if (!this._getActivationTimestampsKey()) return;
          const Cs = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(uo(uo({}, Cs), {}, {
            [ss]: Date.now()
          }))
        }
        _clearActivationTimestamps(ss) {
          if (!this._getActivationTimestampsKey()) return;
          const Cs = this._getRawActivationTimestamps(),
            ts = {};
          let ks = !1;
          for (const [os, Es] of Object.entries(Cs)) ss.includes(os) ? ks = !0 : ts[os] = Es;
          ks && (vt(ts) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(ts))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(ss) {
          if (!this._getPersistedActivatedIds().includes(ss)) return;
          const Cs = this._getRawActivationTimestamps()[ss];
          return bt(Cs) ? Cs : void 0
        }
        _getRawPersistedActivatedIds() {
          var ss;
          const Cs = this._getActivatedKey();
          return (null === (ss = this._instance) || void 0 === ss || null === (ss = ss.persistence) || void 0 === ss ? void 0 : ss.props[Cs]) || []
        }
        _getPersistedActivatedIds() {
          var ss, Cs, ts;
          const ks = this._getRawPersistedActivatedIds();
          if (0 === ks.length) return [];
          const os = null === (ss = this._instance) || void 0 === ss || null === (ss = ss.persistence) || void 0 === ss ? void 0 : ss.props[this._getActivatedSessionKey()],
            Es = null === (Cs = this._instance) || void 0 === Cs || null === (ts = Cs.get_session_id) || void 0 === ts ? void 0 : ts.call(Cs);
          return Es && os === Es ? ks : []
        }
        _stampActivationSession() {
          var ss, Cs;
          const ts = null === (ss = this._instance) || void 0 === ss || null === (Cs = ss.get_session_id) || void 0 === Cs ? void 0 : Cs.call(ss);
          ts && this._setActivatedSession(ts)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(ss) {
          var Cs;
          const ts = null === (Cs = this._instance) || void 0 === Cs || null === (Cs = Cs.persistence) || void 0 === Cs ? void 0 : Cs.props[this._getActivatedSessionKey()];
          if (ts && ts !== ss) {
            const ss = this._getRawPersistedActivatedIds(),
              Cs = this._getRawActivationTimestamps();
            ss.length > 0 && (this._setActivatedItems([]), ss.filter((ss => bt(Cs[ss]))).forEach((ss => this._cancelPendingItem(ss)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), ss.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((ss => !this._isItemPermanentlyIneligible(ss)))
        }
        dispose() {
          var ss, Cs, ts;
          null === (ss = this._sessionIdUnsubscribe) || void 0 === ss || ss.call(this), this._sessionIdUnsubscribe = void 0, null === (Cs = this._captureHookUnsubscribe) || void 0 === Cs || Cs.call(this), this._captureHookUnsubscribe = void 0, null === (ts = this._actionMatcher) || void 0 === ts || ts.dispose(), this._actionMatcher = void 0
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
      KD = class extends cD {
        constructor(ss, Cs) {
          super(ss, Cs)
        }
        _getActivatedKey() {
          return pC
        }
        _getActivatedSessionKey() {
          return xC
        }
        _getActivationTimestampsKey() {
          return DC
        }
        _writeActivationTimestamps(ss) {
          var Cs;
          null === (Cs = this._instance) || void 0 === Cs || null === (Cs = Cs.persistence) || void 0 === Cs || Cs.register({
            $surveys_activated_timestamps: ss
          })
        }
        _clearActivationTimestampsStore() {
          var ss;
          null === (ss = this._instance) || void 0 === ss || null === (ss = ss.persistence) || void 0 === ss || ss.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(ss) {
          var Cs;
          let ts;
          this._getItems((Cs => {
            ts = Cs.find((Cs => Cs.id === ss))
          }));
          const ks = null == ts || null === (Cs = ts.appearance) || void 0 === Cs ? void 0 : Cs.surveyPopupDelaySeconds;
          return bt(ks) && ks > 0
        }
        _getShownEventName() {
          return Gh
        }
        _getItems(ss) {
          var Cs;
          null === (Cs = this._instance) || void 0 === Cs || Cs.getSurveys(ss)
        }
        _cancelPendingItem(ss) {
          var Cs;
          null === (Cs = this._instance) || void 0 === Cs || Cs.cancelPendingSurvey(ss)
        }
        _getLogger() {
          return Tx
        }
        _setActivatedItems(ss) {
          var Cs;
          null === (Cs = this._instance) || void 0 === Cs || null === (Cs = Cs.persistence) || void 0 === Cs || Cs.register({
            $surveys_activated: ss
          })
        }
        _setActivatedSession(ss) {
          var Cs;
          null === (Cs = this._instance) || void 0 === Cs || null === (Cs = Cs.persistence) || void 0 === Cs || Cs.register({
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
        _activationOutcome(ss, Cs, ts) {
          var ks;
          if (ss === Fh && !1 === (null == ts || null === (ks = ts.properties) || void 0 === ks ? void 0 : ks.$survey_completed)) return "ignore";
          let os;
          return this._getItems((ss => {
            os = ss.find((ss => ss.id === Cs))
          })), !os || function(ss) {
            var Cs;
            return Ex(ss) && !!(null === (Cs = ss.conditions) || void 0 === Cs || null === (Cs = Cs.events) || void 0 === Cs ? void 0 : Cs.repeatedActivation) || "always" === ss.schedule
          }(os) ? ss === Gh ? "consume" : "ignore" : ss === Gh ? "persist" : ss === ah || ss === Fh ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      RD = class {
        constructor(ss) {
          this._instance = ss
        }
        initialize() {}
        get(ss) {
          if ("string" == typeof ss) return this._instance.get_property(ss);
          const Cs = {};
          for (const ts of ss) {
            const ss = this._instance.get_property(ts);
            lt(ss) || (Cs[ts] = ss)
          }
          return Cs
        }
        set(ss, Cs) {
          this._instance.register("string" == typeof ss ? {
            [ss]: Cs
          } : ss)
        }
        remove(ss) {
          "string" != typeof ss ? ss.forEach((ss => this._instance.unregister(ss))) : this._instance.unregister(ss)
        }
      },
      LD = class {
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
          const ss = null == ht ? void 0 : ht.__PosthogExtensions__;
          if (!ss) return;
          const {
            generateSurveys: Cs,
            loadExternalDependency: ts
          } = ss;
          return {
            generateSurveys: Cs ? ss => Cs(this._instance, ss) : void 0,
            loadExternalDependency: ts ? ss => ts(this._instance, "surveys", ss) : void 0
          }
        }
        createEventReceiver(ss) {
          return new KD(this._instance, ss)
        }
        onMatchingConditionsChanged(ss) {
          const Cs = this._instance._addCaptureHook((Cs => {
              "$pageview" !== Cs && Cs !== Gh && Cs !== ah && Cs !== Fh || ss()
            })),
            ts = () => ss();
          sO(mC, "PHSurveyShown", ts);
          let ks = !1;
          const os = this._instance.onFeatureFlags((() => {
            ks && ss()
          }));
          return ks = !0, () => {
            ks = !1, Cs(), os(), null == mC || mC.removeEventListener("PHSurveyShown", ts)
          }
        }
      };
    const gD = (null == mC ? void 0 : mC.location) ? Iz(mC.location.hash, "__posthog") || Iz(location.hash, "state") : null,
      UD = "_postHogToolbarParams",
      yD = ZP("[Toolbar]"),
      WD = ZP("[FeatureFlags]"),
      iD = ZP("[FeatureFlags]", {
        debugEnabled: !0
      }),
      rD = "\" failed. Feature flags didn't load in time.",
      ZD = [502, 504],
      QD = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      JD = "connection_error",
      ID = ss => {
        const Cs = {};
        for (let ts = 0; ss.length > ts; ts++) Cs[ss[ts]] = !0;
        return Cs
      },
      YD = ss => {
        const Cs = {};
        for (const [ts, ks] of YP(ss || {})) ks && (Cs[ts] = ks);
        return Cs
      };
    var dD = class {
      constructor(ss) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = WD, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const ss = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, ss && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var ss, Cs;
          const ts = this._refreshIntervalMs,
            ks = null !== (ss = this._dueRefreshIntervalMs) && void 0 !== ss ? ss : ts;
          lt(ts) || lt(ks) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (Cs = this._lastRefreshAt) && void 0 !== Cs ? Cs : 0) < ks || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? ts : Math.min(2 * ks, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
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
        return this._initializingClient = ss, this._logger = ss.logger.createLogger("[FeatureFlags]"), VD(ss.kv.initialize(), (() => {
          this._initializingClient === ss && (this._initializingClient = void 0, this._client = ss, this._finishSetup(ss))
        }))
      }
      _finishSetup(ss) {
        var Cs;
        if (this._client === ss) return this._window && sO(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = ss.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (Cs = this._crossTabPersistence) || void 0 === Cs ? void 0 : Cs.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var ss;
        const Cs = this._config.refreshIntervalMs,
          ts = !this._config.remoteRequestsDisabled && this._document && !lt(Cs) && Cs > 0 ? Cs : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = ts), ts !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), lt(ts) || (this._refreshIntervalMs = ts, this._dueRefreshIntervalMs = ts, this._scheduleNextRefresh(), (null === (ss = this._document) || void 0 === ss ? void 0 : ss.addEventListener) && (sO(this._document, Ss, this._onVisibilityChange), QP(QD, (ss => {
          sO(this._document, ss, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        lt(this._refreshIntervalMs) || (lt(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var ss, Cs;
        lt(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (ss = this._document) || void 0 === ss || null === (Cs = ss.removeEventListener) || void 0 === Cs || Cs.call(ss, "visibilitychange", this._onVisibilityChange), QP(QD, (ss => {
          var Cs, ts;
          null === (Cs = this._document) || void 0 === Cs || null === (ts = Cs.removeEventListener) || void 0 === ts || ts.call(Cs, ss, this._onUserInteraction, {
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
        var ss, Cs, ts;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "kC"), this._settleReloads(this._activeReloads, "kC"), this._client && (this._clearDebouncer(), null === (ss = this._dynamicProperties) || void 0 === ss || ss.dispose(), this._dynamicProperties = void 0, null === (Cs = this._crossTabPersistenceUnsubscribe) || void 0 === Cs || Cs.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (ts = this._window) || void 0 === ts || ts.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(ss) {
        var Cs;
        return this._bootstrapState && ss in this._bootstrapState ? this._bootstrapState[ss] : null === (Cs = this._client) || void 0 === Cs ? void 0 : Cs.kv.get(ss)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var ss;
        return !lt(null === (ss = this._client) || void 0 === ss ? void 0 : ss.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(ss) {
        this._persist((() => {
          var Cs;
          return null === (Cs = this._client) || void 0 === Cs ? void 0 : Cs.kv.set(ss)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(ss, Cs, ts) {
        if (!this._crossTabPersistence || !ss.$enabled_feature_flags) return;
        const ks = this._prop("$enabled_feature_flags") || {},
          os = ss.$enabled_feature_flags || {},
          Es = Cs.flags || Cs.featureFlags,
          Ps = Cs.flags ? Object.entries(Cs.flags).filter((ss => {
            let [, Cs] = ss;
            return !(null == Cs ? void 0 : Cs.failed)
          })).map((ss => {
            let [Cs] = ss;
            return Cs
          })) : [],
          hs = !!Cs.errorsWhileComputingFlags && !!Cs.flags,
          fs = hs ? Ps : ts && !St(Es) ? Object.keys(Es || {}) : Array.from(new Set([...Object.keys(ks), ...Object.keys(os)])),
          Hs = this._prop("$feature_flag_payloads") || {},
          Ts = ss.$feature_flag_payloads || {},
          Ms = hs || ts ? fs : Array.from(new Set([...Object.keys(Hs), ...Object.keys(Ts)])),
          Xs = !hs && !ts,
          As = !!Xs || fs,
          Ss = !!Xs || Ms,
          us = {
            [Os]: As,
            [qs]: As,
            [ws]: Ss
          };
        ss.$feature_flag_details && (us[zs] = As);
        for (const Os of [xs, ps, Ds]) lt(ss[Os]) || (us[Os] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(us)
      }
      _remove(ss) {
        this._persist((() => {
          var Cs;
          return null === (Cs = this._client) || void 0 === Cs ? void 0 : Cs.kv.remove(ss)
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
        for (const ks of [Os, ws, xs, Xs]) {
          const Cs = this._prop(ks);
          lt(Cs) || (ss[ks] = Cs)
        }
        this._baseEventProperties = ss;
        const Cs = uo({}, ss),
          ts = this._prop(qs);
        if (ts)
          for (const [ks, os] of Object.entries(ts)) Cs[`$feature/${ks}`] = os;
        this._eventPropertiesWithFlagValues = Cs
      }
      _isCacheStale() {
        const ss = this._config.cacheTtlMs;
        if (!ss || 0 >= ss) return !1;
        const Cs = this._prop(ps);
        return "number" != typeof Cs || Date.now() - Cs > ss
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const ss = this._config.evaluationContexts;
        return (null == ss ? void 0 : ss.length) ? ss.filter((ss => {
          const Cs = ss && "string" == typeof ss && ss.trim().length > 0;
          return Cs || this._logger.error("Invalid evaluation context found:", ss, "Expected non-empty string"), Cs
        })) : []
      }
      _getValidFlagKeys() {
        const ss = this._config.flagKeys;
        if (!lt(ss)) return ss.filter((ss => {
          const Cs = ss && "string" == typeof ss && ss.trim().length > 0;
          return Cs || this._logger.error("Invalid flag key found:", ss, "Expected non-empty string"), Cs
        }))
      }
      initialize() {
        var ss, Cs;
        const ts = this._config,
          ks = null !== (ss = null === (Cs = ts.bootstrap) || void 0 === Cs ? void 0 : Cs.featureFlags) && void 0 !== ss ? ss : {};
        if (Object.keys(ks).length) {
          var os, Es;
          const ss = null !== (os = null === (Es = ts.bootstrap) || void 0 === Es ? void 0 : Es.featureFlagPayloads) && void 0 !== os ? os : {},
            Cs = Object.keys(ks).filter((ss => !lt(ks[ss]))).reduce(((ss, Cs) => (ss[Cs] = ks[Cs], ss)), {}),
            Ps = Object.keys(ss).filter((ss => Cs[ss])).reduce(((Cs, ts) => (Cs[ts] = ss[ts], Cs)), {});
          return this._receivedFeatureFlags({
            featureFlags: Cs,
            featureFlagPayloads: Ps
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(ss, Cs, ts) {
        var ks, os;
        const Es = (null == ts ? void 0 : ts.merge) && null !== (ks = this._prop("$enabled_feature_flags")) && void 0 !== ks ? ks : {},
          Ps = (null == ts ? void 0 : ts.merge) && null !== (os = this._prop("$feature_flag_payloads")) && void 0 !== os ? os : {},
          Os = uo(uo({}, Es), ss),
          zs = uo(uo({}, Ps), Cs),
          hs = {};
        for (const [ps, xs] of Object.entries(Os)) hs[ps] = {
          key: ps,
          enabled: XE(xs),
          variant: AE(xs),
          reason: void 0,
          metadata: lt(null == zs ? void 0 : zs[ps]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: zs[ps]
          }
        };
        this._receivedFeatureFlags({
          flags: hs
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const ss = this._prop(zs),
          Cs = this._prop(Xs),
          ts = this._prop(As);
        if (!ts && !Cs) return ss || {};
        const ks = IP({}, ss || {}),
          os = [...new Set([...Object.keys(ts || {}), ...Object.keys(Cs || {})])];
        for (const Os of os) {
          var Es, Ps;
          const ss = ks[Os],
            os = null == Cs ? void 0 : Cs[Os],
            zs = lt(os) ? null !== (Es = null == ss ? void 0 : ss.enabled) && void 0 !== Es && Es : !!os,
            hs = lt(os) ? null == ss ? void 0 : ss.variant : "string" == typeof os ? os : void 0,
            ps = null == ts ? void 0 : ts[Os],
            xs = uo(uo({}, ss), {}, {
              enabled: zs,
              variant: zs ? null != hs ? hs : null == ss ? void 0 : ss.variant : void 0
            });
          zs !== (null == ss ? void 0 : ss.enabled) && (xs.original_enabled = null == ss ? void 0 : ss.enabled), hs !== (null == ss ? void 0 : ss.variant) && (xs.original_variant = null == ss ? void 0 : ss.variant), ps && (xs.metadata = uo(uo({}, null == ss ? void 0 : ss.metadata), {}, {
            payload: ps,
            original_payload: null == ss || null === (Ps = ss.metadata) || void 0 === Ps ? void 0 : Ps.payload
          })), ks[Os] = xs
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: ss,
          overriddenPayloads: ts,
          finalDetails: ks
        }), this._override_warning = !0), ks
      }
      getAllFeatureFlags() {
        const ss = this.getFlagVariants(),
          Cs = this.getFlagPayloads();
        return Object.keys(ss).map((ts => {
          const ks = ss[ts];
          return {
            key: ts,
            enabled: XE(ks),
            variant: AE(ks),
            payload: wE(Cs[ts])
          }
        }))
      }
      getFlagVariants() {
        const ss = this._prop(qs),
          Cs = this._prop(Xs);
        if (!Cs) return ss || {};
        const ts = IP({}, ss || {}),
          ks = Object.keys(Cs);
        for (let os = 0; ks.length > os; os++) ts[ks[os]] = Cs[ks[os]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: ss,
          overriddenFlags: Cs,
          finalFlags: ts
        }), this._override_warning = !0), ts
      }
      getFlagPayloads() {
        const ss = this._prop(ws),
          Cs = this._prop(As);
        if (!Cs) return ss || {};
        const ts = IP({}, ss || {}),
          ks = Object.keys(Cs);
        for (let os = 0; ks.length > os; os++) ts[ks[os]] = Cs[ks[os]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: ss,
          overriddenPayloads: Cs,
          finalPayloads: ts
        }), this._override_warning = !0), ts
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
      _settleReloads(ss, Cs) {
        ss.forEach((ss => ss({
          status: Cs
        }))), ss.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(ss) {
        return this._reloadingHandlers.push(ss), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((Cs => Cs !== ss))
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
        this._remove(Ts)
      }
      _callFlagsEndpoint(ss) {
        var Cs;
        this._clearDebouncer();
        const ts = this._client;
        if (!ts || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const ks = {
          token: ts.projectToken,
          distinct_id: ts.distinctId,
          groups: ts.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: uo(uo(uo({}, ts.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: ts.library.name,
            $lib_version: ts.library.version
          }),
          group_properties: this._prop(fs),
          timezone: Uz()
        };
        lt(ts.deviceId) || (ks.$device_id = ts.deviceId), ((null == ss ? void 0 : ss.disableFlags) || this._config.featureFlagsDisabled) && (ks.disable_flags = !0);
        const os = this._getValidEvaluationEnvironments();
        os.length && (ks.evaluation_contexts = os);
        const Es = this._getValidFlagKeys();
        lt(Es) || (ks.flag_keys = Es);
        const Ps = this._config.onlyEvaluateSurveyFeatureFlags,
          Os = "/flags/?v=2" + (Ps ? "&only_evaluate_survey_feature_flags=true" : ""),
          zs = this._requestGeneration,
          ps = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = ps, this._requestInFlight = !0;
        const xs = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          Ds = ss => {
            var Cs, ts;
            const os = null !== (Cs = ss.json) && void 0 !== Cs ? Cs : {},
              Es = 200 !== ss.statusCode;
            if (this._requestInFlight = !1, zs !== this._requestGeneration) return void xs();
            if (this._trackStatusZeroReachability(ss.statusCode), Es || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), ks.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(ps, "skipped");
            this._flagsLoadedFromRemote = !Es;
            const Os = [];
            ss.error ? Os.push(ss.error instanceof Error && "AbortError" === ss.error.name ? "timeout" : ss.error instanceof Error ? JD : "unknown_error") : 200 !== ss.statusCode && Os.push(`api_error_${ss.statusCode}`), os.errorsWhileComputingFlags && Os.push("errors_while_computing_flags");
            const Ds = !!(null === (ts = os.quotaLimited) || void 0 === ts ? void 0 : ts.includes("feature_flags"));
            Ds && Os.push("quota_limited"), this._set({
              [hs]: Os
            }), Ds ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : ks.disable_flags || this._receivedFeatureFlags(os, Es, {
              partialResponse: Ps
            }), this._settleReloads(ps, ks.disable_flags ? "skipped" : Os.length || !os.flags && !os.featureFlags ? "error" : "loaded"), xs()
          },
          qs = ss => {
            this._requestInFlight = !1, zs === this._requestGeneration ? (this._set({
              [hs]: [JD]
            }), this._logger.error("Feature flag request failed", ss), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(ps, "error"), xs()) : xs()
          };
        let Hs = null !== (Cs = this._config.requestMaxRetries) && void 0 !== Cs ? Cs : 1;
        const Ts = () => Hs > 0 && zs === this._requestGeneration,
          Ms = () => {
            if (zs !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(ps, "skipped"), void xs();
            try {
              ts.sendRequest(Os, {
                target: "flags",
                method: "POST",
                body: ks,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((ss => {
                if ((ss => ZD.includes(ss.statusCode) || (ss => 0 === ss.statusCode && ss.error instanceof Error && "AbortError" === ss.error.name)(ss))(ss) && Ts()) return Hs--, void setTimeout(Ms, 500);
                Ds(ss)
              })).catch(qs)
            } catch (ss) {
              qs(ss)
            }
          };
        Ms()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return Wz(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(ss) {
        this._consecutiveStatusZeroFailures = iz(ss, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var ts;
        if (Cs.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + ss + rD);
        if (this._checkAndTriggerStaleRefresh()) return;
        const ks = this.getFeatureFlagResult(ss, Cs);
        return null !== (ts = null == ks ? void 0 : ks.variant) && void 0 !== ts ? ts : null == ks ? void 0 : ks.enabled
      }
      getFeatureFlagDetails(ss) {
        return this.getFlagsWithDetails()[ss]
      }
      getFeatureFlagPayload(ss) {
        const Cs = this.getFeatureFlagResult(ss, {
          send_event: !1
        });
        return null == Cs ? void 0 : Cs.payload
      }
      getFeatureFlagResult(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Cs.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + ss + rD);
        if (this._checkAndTriggerStaleRefresh()) return;
        const ts = this.getFlagVariants(),
          ks = ss in ts,
          os = ts[ss],
          Es = this.getFlagPayloads()[ss],
          Ps = String(os),
          Os = this._prop("$feature_flag_request_id") || void 0,
          zs = this._prop("$feature_flag_evaluated_at") || void 0;
        let hs, ps = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var xs;
          const ss = null === (xs = this._client) || void 0 === xs || null === (xs = xs.session) || void 0 === xs ? void 0 : xs.sessionId,
            Cs = this._prop(Ms);
          ss && ss !== Cs && (ps = {}, hs = ss)
        }
        if (!Cs.send_event && "send_event" in Cs) hs && this._set({
          [Ts]: ps,
          [Ms]: hs
        });
        else if (ss in ps && ps[ss].includes(Ps)) hs && this._set({
          [Ts]: ps,
          [Ms]: hs
        });
        else {
          var Ds, qs, fs, Hs, ws, Xs, As, Ss, us, ns, vs, ls, Vs;
          St(ps[ss]) ? ps[ss].push(Ps) : ps[ss] = [Ps], this._set(uo({
            [Ts]: ps
          }, hs ? {
            [Ms]: hs
          } : {}));
          const Cs = this.getFeatureFlagDetails(ss),
            ts = [...null !== (Ds = this._prop("$feature_flag_errors")) && void 0 !== Ds ? Ds : []];
          lt(os) && ts.push("flag_missing");
          const ks = {
            $feature_flag: ss,
            $feature_flag_response: os,
            $feature_flag_payload: null != Es ? Es : null,
            $feature_flag_request_id: Os,
            $feature_flag_evaluated_at: zs,
            $feature_flag_bootstrapped_response: null !== (qs = null === (fs = this._config.bootstrap) || void 0 === fs || null === (fs = fs.featureFlags) || void 0 === fs ? void 0 : fs[ss]) && void 0 !== qs ? qs : null,
            $feature_flag_bootstrapped_payload: null !== (Hs = null === (ws = this._config.bootstrap) || void 0 === ws || null === (ws = ws.featureFlagPayloads) || void 0 === ws ? void 0 : ws[ss]) && void 0 !== Hs ? Hs : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          lt(null == Cs || null === (Xs = Cs.metadata) || void 0 === Xs ? void 0 : Xs.has_experiment) || (ks.$feature_flag_has_experiment = Cs.metadata.has_experiment), lt(null == Cs || null === (As = Cs.metadata) || void 0 === As ? void 0 : As.version) || (ks.$feature_flag_version = Cs.metadata.version);
          const xs = null !== (Ss = null == Cs || null === (us = Cs.reason) || void 0 === us ? void 0 : us.description) && void 0 !== Ss ? Ss : null == Cs || null === (ns = Cs.reason) || void 0 === ns ? void 0 : ns.code;
          xs && (ks.$feature_flag_reason = xs), (null == Cs || null === (vs = Cs.metadata) || void 0 === vs ? void 0 : vs.id) && (ks.$feature_flag_id = Cs.metadata.id), lt(null == Cs ? void 0 : Cs.original_variant) && lt(null == Cs ? void 0 : Cs.original_enabled) || (ks.$feature_flag_original_response = lt(Cs.original_variant) ? Cs.original_enabled : Cs.original_variant), (null == Cs || null === (ls = Cs.metadata) || void 0 === ls ? void 0 : ls.original_payload) && (ks.$feature_flag_original_payload = null == Cs || null === (Vs = Cs.metadata) || void 0 === Vs ? void 0 : Vs.original_payload), ts.length && (ks.$feature_flag_error = ts.join(",")), this._captureFeatureFlagCalled(ks)
        }
        return ks ? {
          key: ss,
          enabled: !!os,
          variant: "string" == typeof os ? os : void 0,
          payload: wE(Es)
        } : void 0
      }
      _captureFeatureFlagCalled(ss) {
        try {
          var Cs;
          null === (Cs = this._client) || void 0 === Cs || Cs.capture("$feature_flag_called", ss)
        } catch (ss) {
          this._logger.error("Failed to capture feature flag call", ss)
        }
      }
      getRemoteConfigPayload(ss, Cs) {
        this._getRemoteConfigPayload(ss, Cs)
      }
      _getRemoteConfigPayload(ss, Cs) {
        var ts = this;
        return It((function*() {
          const ks = ts._client;
          if (!ks) return;
          const os = {
              distinct_id: ks.distinctId,
              token: ks.projectToken,
              person_properties: {
                $lib: ks.library.name,
                $lib_version: ks.library.version
              }
            },
            Es = ts._getValidEvaluationEnvironments();
          Es.length && (os.evaluation_contexts = Es);
          const Ps = ts._getValidFlagKeys();
          let Os;
          lt(Ps) || (os.flag_keys = Ps);
          try {
            var zs;
            const Cs = null === (zs = (yield ks.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: os,
              compression: ts._config.compression,
              sentAt: "body",
              timeoutMs: ts._config.requestTimeoutMs
            })).json) || void 0 === zs ? void 0 : zs.featureFlagPayloads;
            Os = (null == Cs ? void 0 : Cs[ss]) || void 0
          } catch (ss) {
            return void ts._logger.error("Remote config feature flag request failed", ss)
          }
          try {
            Cs(Os)
          } catch (ss) {
            ts._logger.error("Remote config feature flag callback failed", ss)
          }
        }))()
      }
      isFeatureEnabled(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Cs.fresh && !this._flagsLoadedFromRemote) return Cs.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + ss + rD), Cs.defaultValue;
        const ts = this.getFeatureFlag(ss, Cs);
        return lt(ts) ? Cs.defaultValue : !!ts
      }
      addFeatureFlagsHandler(ss) {
        this.featureFlagEventHandlers.push(ss)
      }
      removeFeatureFlagsHandler(ss) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((Cs => Cs !== ss))
      }
      receivedFeatureFlags(ss, Cs, ts) {
        this._receivedFeatureFlags(ss, Cs, ts)
      }
      _receivedFeatureFlags(ss, Cs, ts) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const ks = function(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            os = arguments.length > 4 ? arguments[4] : void 0,
            Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : WD;
          const Ps = ((ss, Cs) => {
              const ts = ss.flags;
              if (ts) {
                const Cs = Object.fromEntries(Object.keys(ts).map((ss => {
                    var Cs;
                    return [ss, null !== (Cs = ts[ss].variant) && void 0 !== Cs ? Cs : ts[ss].enabled]
                  }))),
                  ks = Object.fromEntries(Object.keys(ts).filter((ss => ts[ss].enabled)).filter((ss => {
                    var Cs;
                    return !lt(null === (Cs = ts[ss].metadata) || void 0 === Cs ? void 0 : Cs.payload)
                  })).map((ss => {
                    var Cs;
                    return [ss, null === (Cs = ts[ss].metadata) || void 0 === Cs ? void 0 : Cs.payload]
                  })));
                return uo(uo({}, ss), {}, {
                  featureFlags: Cs,
                  featureFlagPayloads: ks
                })
              }
              return ss.featureFlags && Cs.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), ss
            })(ss, Es),
            hs = Ps.flags,
            fs = Ps.featureFlags,
            Hs = Ps.featureFlagPayloads;
          if (!fs) return;
          const Ts = ss.requestId,
            Ms = ss.evaluatedAt;
          if (St(fs)) {
            Es.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const ss = {};
            if (fs)
              for (let Cs = 0; fs.length > Cs; Cs++) ss[fs[Cs]] = !0;
            return {
              [Os]: fs,
              [qs]: ss,
              [Ds]: !1
            }
          }
          let Xs = fs,
            As = Hs,
            Ss = hs;
          if (null == os ? void 0 : os.partialResponse) {
            const ss = Object.keys(Xs),
              os = As || {};
            Xs = uo(uo({}, Cs), Xs), As = uo(uo({}, ts), os), ss.forEach((ss => {
              ss in os || null == As || delete As[ss]
            })), Ss = uo(uo({}, ks), Ss)
          } else if (ss.errorsWhileComputingFlags)
            if (hs) {
              const ss = new Set(Object.keys(hs).filter((ss => {
                var Cs;
                return !(null === (Cs = hs[ss]) || void 0 === Cs ? void 0 : Cs.failed)
              })));
              Xs = uo(uo({}, Cs), Object.fromEntries(Object.entries(Xs).filter((Cs => {
                let [ts] = Cs;
                return ss.has(ts)
              }))));
              const os = Object.fromEntries(Object.entries(As || {}).filter((Cs => {
                let [ts] = Cs;
                return ss.has(ts)
              })));
              As = uo(uo({}, ts), os), ss.forEach((ss => {
                ss in os || null == As || delete As[ss]
              })), Ss = uo(uo({}, ks), Object.fromEntries(Object.entries(Ss || {}).filter((Cs => {
                let [ts] = Cs;
                return ss.has(ts)
              }))))
            } else Xs = uo(uo({}, Cs), Xs), As = uo(uo({}, ts), As), Ss = uo(uo({}, ks), Ss);
          return uo(uo({
            [Os]: Object.keys(YD(Xs)),
            [qs]: Xs || {},
            [ws]: As || {},
            [zs]: Ss || {},
            [Ds]: !0 === ss.minimalFlagCalledEvents
          }, Ts ? {
            [xs]: Ts
          } : {}), Ms ? {
            [ps]: Ms
          } : {})
        }(ss, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), ts, this._logger);
        if (ks)
          if (!1 === (null == ts ? void 0 : ts.persist)) {
            const ss = !lt(this._client.kv.get(qs));
            this._bootstrapState = ks, ss || this._set(ks)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(ks, ss, !!(null == ts ? void 0 : ts.partialResponse)), this._set(ks);
        else Cs && this._fallBackToPersistedFlags();
        Cs || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(Cs)
      }
      override(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: ss,
          suppressWarning: Cs
        })
      }
      overrideFeatureFlags(ss) {
        this._overrideFeatureFlags(ss)
      }
      _overrideFeatureFlags(ss) {
        if (this._client) {
          if (!1 === ss) return this._remove([Xs, As]), this._fireFeatureFlagsCallbacks(), void iD.info("All overrides cleared");
          if (St(ss)) return this._set({
            [Xs]: ID(ss)
          }), this._fireFeatureFlagsCallbacks(), void iD.info("Flag overrides set", {
            flags: ss
          });
          if (ss && "object" == typeof ss && ("flags" in ss || "payloads" in ss)) {
            var Cs;
            const ts = ss;
            this._override_warning = Boolean(null !== (Cs = ts.suppressWarning) && void 0 !== Cs && Cs);
            const ks = {},
              os = ts.flags,
              Es = ts.payloads;
            return os && (ks[Xs] = St(os) ? ID(os) : os), Es && (ks[As] = Es), Object.keys(ks).length && this._set(ks), !1 === os && !1 === Es ? this._remove([Xs, As]) : !1 === os ? this._remove(Xs) : !1 === Es && this._remove(As), this._fireFeatureFlagsCallbacks(), !1 === os ? iD.info("Flag overrides cleared") : os && iD.info("Flag overrides set", {
              flags: os
            }), void(!1 === Es ? iD.info("Payload overrides cleared") : Es && iD.info("Payload overrides set", {
              payloads: Es
            }))
          }
          if (ss && "object" == typeof ss) return this._set({
            [Xs]: ss
          }), this._fireFeatureFlagsCallbacks(), void iD.info("Flag overrides set", {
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
            flags: Cs,
            flagVariants: ts
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            ss(Cs, ts)
          } catch (ss) {
            this._logger.error("Error while running feature flags callback", ss)
          }
        }
        return () => this.removeFeatureFlagsHandler(ss)
      }
      updateEarlyAccessFeatureEnrollment(ss, Cs, ts) {
        var ks;
        const os = (this._prop("$early_access_features") || []).find((Cs => Cs.flagKey === ss)),
          Es = {
            [`$feature_enrollment/${ss}`]: Cs
          },
          Ps = {
            $feature_flag: ss,
            $feature_enrollment: Cs,
            $set: Es
          };
        os && (Ps.$early_access_feature_name = os.name), ts && (Ps.$feature_enrollment_stage = ts);
        const zs = uo(uo({}, this.getFlagVariants()), {}, {
          [ss]: Cs
        });
        null === (ks = this._crossTabPersistence) || void 0 === ks || ks.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [ss],
          $enabled_feature_flags: [ss],
          $stored_person_properties: Object.keys(Es)
        }), this._set({
          [Os]: Object.keys(YD(zs)),
          [qs]: zs,
          [Hs]: uo(uo({}, this._prop("$stored_person_properties") || {}), Es)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var hs;
          null === (hs = this._client) || void 0 === hs || hs.capture("$feature_enrollment_update", Ps)
        } catch (ss) {
          this._logger.error("Failed to capture early access feature enrollment", ss)
        }
      }
      getEarlyAccessFeatures(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ts = arguments.length > 2 ? arguments[2] : void 0;
        const ks = this._prop(Ps);
        !ks || Cs ? this._getEarlyAccessFeatures(ss, ts) : ss(ks)
      }
      _getEarlyAccessFeatures(ss, Cs) {
        var ts = this;
        return It((function*() {
          const ks = ts._client;
          if (!ks) return;
          const os = Cs ? `&${Cs.map((ss=>`stage=${ss}`)).join("&")}` : "";
          let Es;
          try {
            const ss = yield ks.sendRequest(`/api/early_access_features/?token=${ks.projectToken}${os}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!ss.json) return;
            Es = ss.json.earlyAccessFeatures, ts._set({
              [Ps]: Es
            })
          } catch (ss) {
            return void ts._logger.error("Early access feature request failed", ss)
          }
          try {
            ss(Es)
          } catch (ss) {
            ts._logger.error("Early access feature callback failed", ss)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const ss = this.getFlags(),
          Cs = this.getFlagVariants();
        return {
          flags: ss.filter((ss => Cs[ss])),
          flagVariants: Object.keys(Cs).filter((ss => Cs[ss])).reduce(((ss, ts) => (ss[ts] = Cs[ts], ss)), {})
        }
      }
      _fireFeatureFlagsCallbacks(ss) {
        this._rebuildEventProperties();
        const {
          flags: Cs,
          flagVariants: ts
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((ks => {
          try {
            ks(Cs, ts, {
              errorsLoading: ss
            })
          } catch (ss) {
            this._logger.error("Error while running feature flags callback", ss)
          }
        }))
      }
      setPersonPropertiesForFlags(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(ss, Cs)
      }
      _setPersonPropertiesForFlags(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const ts = this._prop("$stored_person_properties") || {},
          ks = (null == ss ? void 0 : ss.$set) || ((null == ss ? void 0 : ss.$set_once) ? {} : ss),
          os = null == ss ? void 0 : ss.$set_once,
          Es = {};
        if (os)
          for (const Ps in os)({}).hasOwnProperty.call(os, Ps) && (Ps in ts || (Es[Ps] = os[Ps]));
        this._set({
          [Hs]: uo(uo(uo({}, ts), Es), ks)
        }), Cs && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const ts = uo({}, this._prop("$stored_person_properties") || {});
        ss.forEach((ss => {
          delete ts[ss]
        })), this._set({
          [Hs]: ts
        }), Cs && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(Hs), ss && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const ts = this._prop("$stored_group_properties") || {},
          ks = uo({}, ts);
        for (const os of Object.keys(ss)) ks[os] = uo(uo({}, ts[os]), ss[os]);
        this._set({
          [fs]: ks
        }), Cs && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(ss) {
        if (ss) {
          const Cs = this._prop("$stored_group_properties") || {};
          this._set({
            [fs]: uo(uo({}, Cs), {}, {
              [ss]: {}
            })
          })
        } else this._remove(fs)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "kC"), this._settleReloads(this._activeReloads, "kC"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const eD = ZP("[FeatureFlags]");
    var ND = class {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(ss, Cs)
      }
      update(ss, Cs) {
        this._snapshot = ((ss, Cs) => {
          var ts, ks, os, Es, Ps, Os, zs, hs;
          return {
            bootstrap: {
              featureFlags: null !== (ts = null === (ks = ss.bootstrap) || void 0 === ks ? void 0 : ks.featureFlags) && void 0 !== ts ? ts : void 0,
              featureFlagPayloads: null !== (os = null === (Es = ss.bootstrap) || void 0 === Es ? void 0 : Es.featureFlagPayloads) && void 0 !== os ? os : void 0
            },
            remoteRequestsDisabled: Cs,
            featureFlagsDisabled: !!ss.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!ss.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!ss.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: ss.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (Ps = ss.remote_config_refresh_interval_ms) && void 0 !== Ps ? Ps : 3e5,
            idleRefreshBackoff: lt(ss.remote_config_refresh_interval_ms),
            requestTimeoutMs: ss.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (Os = ss.feature_flag_request_max_retries) && void 0 !== Os ? Os : 1),
            compression: ss.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (zs = null !== (hs = ss.evaluation_contexts) && void 0 !== hs ? hs : ss.evaluation_environments) && void 0 !== zs ? zs : [],
            flagKeys: St(ss.flag_keys) ? ss.flag_keys : void 0
          }
        })(ss, Cs), !ss.evaluation_environments || ss.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (eD.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), lt(ss.flag_keys) || St(ss.flag_keys) || eD.error("Invalid flag_keys found:", ss.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const mD = ss => yt(ss) && ("RangeError" === ss.name && 0 === ss.message.indexOf("Maximum call stack size exceeded") || "InternalError" === ss.name && "too much recursion" === ss.message),
      jD = ZP("[Error tracking]"),
      sq = "webkit-masked-url:",
      Cq = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      tq = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", sq],
      kq = ["__firefox__", "__gCrWeb"],
      oq = "Refusing to render web experiment since the viewer is a likely bot",
      Eq = {
        icontains: (ss, Cs) => Cs.toLowerCase().indexOf(ss.toLowerCase()) > -1,
        not_icontains: (ss, Cs) => -1 === Cs.toLowerCase().indexOf(ss.toLowerCase()),
        regex: (ss, Cs) => Px(Cs, ss),
        not_regex: (ss, Cs) => !Px(Cs, ss),
        exact: (ss, Cs) => Cs === ss,
        is_not: (ss, Cs) => Cs !== ss
      },
      Pq = ZP("[Conversations]"),
      Oq = "Conversations not available yet.";

    function zq(ss, Cs) {
      var ts, ks, os, Es, Ps, Os, zs;
      const hs = null !== (ts = null == ss ? void 0 : ss.flushIntervalMs) && void 0 !== ts ? ts : 3e3,
        ps = null !== (ks = null == ss ? void 0 : ss.maxBufferSize) && void 0 !== ks ? ks : 100,
        xs = (null == Cs ? void 0 : Cs.consoleCapture) ? void 0 : null !== (os = null == ss ? void 0 : ss.maxLogsPerInterval) && void 0 !== os ? os : 1e3,
        Ds = lt(xs) ? Math.max(ps, 2048) : Math.max(ps, xs),
        qs = uo(uo({}, function() {
          let ss = "",
            Cs = "";
          try {
            var ts;
            const ks = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              os = null == ks || null === (ts = ks.navigator) || void 0 === ts ? void 0 : ts.userAgent;
            os && ([ss, Cs] = so(os))
          } catch (ss) {}
          return function(ss, Cs) {
            const ts = function(ss) {
              if (ss) return {}.hasOwnProperty.call(lP, ss) ? lP[ss] : ss
            }(ss);
            return uo(uo({}, ts ? {
              "os.name": ts
            } : {}), Cs ? {
              "os.version": Cs
            } : {})
          }(ss, Cs)
        }()), null == ss ? void 0 : ss.resourceAttributes);
      return {
        serviceName: null !== (Es = null !== (Ps = null == qs ? void 0 : qs["service.name"]) && void 0 !== Ps ? Ps : null == ss ? void 0 : ss.serviceName) && void 0 !== Es ? Es : null == Cs ? void 0 : Cs.serviceNameDefault,
        serviceVersion: null !== (Os = null == qs ? void 0 : qs["service.version"]) && void 0 !== Os ? Os : null == ss ? void 0 : ss.serviceVersion,
        environment: null !== (zs = null == qs ? void 0 : qs["deployment.environment"]) && void 0 !== zs ? zs : null == ss ? void 0 : ss.environment,
        resourceAttributes: qs,
        beforeSend: null == ss ? void 0 : ss.beforeSend,
        flushIntervalMs: hs,
        maxBufferSize: ps,
        maxQueueSize: Ds,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: hs,
        maxLogsPerInterval: xs,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const hq = ["debug", "log", "warn", "error", "info"],
      pq = ss => {
        for (; null == ss ? void 0 : ss.__rrweb_original__;) ss = ss.__rrweb_original__;
        return ss
      },
      xq = "console",
      Dq = "__posthogHandledLogsRequestError",
      qq = (ss, Cs) => {
        const ts = ss instanceof Error ? ss : new Error(Cs);
        return ts[Dq] = !0, ts
      },
      fq = ss => !!ss && "object" == typeof ss && !0 === ss[Dq];
    var Hq = class {
      get _coreLogger() {
        var ss = this;
        return uo(uo({}, this._logger), {}, {
          error: function() {
            for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
            ts.some(fq) || ss._logger.error(...ts)
          }
        })
      }
      constructor(ss, Cs) {
        var ts;
        this._configSource = ss, this._getSdkContext = Cs, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = ZP("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var ss, Cs;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (ss = this._core) || void 0 === ss || ss.onReconnect(), null === (Cs = this._consoleCore) || void 0 === Cs || Cs.onReconnect())
        }, this._isLogsEnabled = !!(null === (ts = ss.get()) || void 0 === ts ? void 0 : ts.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (ks) {
            this._window = void 0
          }
          this._window && (sO(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(ss, Cs, ts, ks) {
        this._listenForReconnect();
        const os = zq(this._configSource.get(), ts);
        return [new LP(this._createHost(ss, Cs), os, this._coreLogger, (() => this._getSdkContext()), (ss => ss()), void 0, ks), os]
      }
      _getCore() {
        const ss = this._configSource.get();
        var Cs;
        return this._core && this._resolvedFrom === ss || (null === (Cs = this._core) || void 0 === Cs || Cs.reset(), this._resolvedFrom = ss, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (ss => {
          this._queue = ss
        }))), this._core
      }
      _getConsoleCore() {
        const ss = this._configSource.get();
        var Cs;
        return this._consoleCore && this._consoleResolvedFrom === ss || (null === (Cs = this._consoleCore) || void 0 === Cs || Cs.reset(), this._consoleResolvedFrom = ss, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (ss => {
          this._consoleQueue = ss
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, xq)), this._consoleCore
      }
      setup(ss) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = ss, this._logger = ss.logger.createLogger("[logs]"), VD(ss.kv.initialize(), (() => {
          this._disposed || this._finishSetup(ss)
        }))
      }
      _finishSetup(ss) {
        var Cs;
        this._listenForReconnect(), (null === (Cs = this._configSource.get()) || void 0 === Cs ? void 0 : Cs.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && ss.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let ts = !1;
        const ks = ss.onRemoteConfig((ss => {
          var Cs;
          ts = ss.ok && !0 === (null === (Cs = ss.config.logs) || void 0 === Cs ? void 0 : Cs.captureConsoleLogs), this.onRemoteConfig(ss)
        }));
        this._disposed ? ks.dispose() : (this._remoteConfigSubscription = ks, ts || this.loadIfEnabled())
      }
      dispose() {
        var ss, Cs, ts, ks, os, Es, Ps;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (ss = this._remoteConfigSubscription) || void 0 === ss || ss.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (Cs = this._window) || void 0 === Cs || Cs.removeEventListener("online", this._onReconnect), null === (ts = this._consoleLogsDispose) || void 0 === ts || ts.call(this), this._consoleLogsDispose = void 0, null === (ks = this._core) || void 0 === ks || ks.clearQueue(), null === (os = this._consoleCore) || void 0 === os || os.clearQueue(), null === (Es = this._core) || void 0 === Es || Es.reset(), null === (Ps = this._consoleCore) || void 0 === Ps || Ps.reset())
      }
      onRemoteConfig(ss) {
        var Cs, ts;
        if (this._disposed) return;
        const ks = ss.ok ? null === (Cs = ss.config.logs) || void 0 === Cs ? void 0 : Cs.captureConsoleLogs : void 0;
        Bt(ks) ? this._stopRecorderStartedByPersistedHint() : (null === (ts = this._client) || void 0 === ts || ts.kv.set(this._configSource.captureHintKey, !!ks), ks ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var ss, Cs, ts, ks;
        this._stopConsoleRecorder(), null === (ss = this._core) || void 0 === ss || ss.clearQueue(), this._queue = [], null === (Cs = this._core) || void 0 === Cs || Cs.reset(), null === (ts = this._consoleCore) || void 0 === ts || ts.clearQueue(), this._consoleQueue = [], null === (ks = this._consoleCore) || void 0 === ks || ks.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(ss) {
        !this._disposed && this._client && this._getCore().captureLog(ss)
      }
      captureConsoleLog(ss) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(ss)
      }
      captureBufferedConsoleLog(ss, Cs, ts) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(ss, {
          context: Cs,
          occurredAtMs: ts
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
        var ss, Cs = this;
        if (this._isRecordingConsole || !(null === (ss = this._window) || void 0 === ss ? void 0 : ss.console)) return;
        const ts = zq(this._configSource.get()).maxBufferSize;
        let ks = !0;
        this._consoleRecorderUnpatchers.push((() => {
          ks = !1
        }));
        for (const os of hq) {
          let Es;
          try {
            Es = pq(this._window.console[os])
          } catch (ss) {
            continue
          }
          Es && this._consoleRecorderUnpatchers.push(zD(this._window.console, os, (ss => {
            const Ps = function() {
              for (var Es = arguments.length, Ps = new Array(Es), Os = 0; Os < Es; Os++) Ps[Os] = arguments[Os];
              try {
                ks && Cs._recordConsoleEntry(os, Ps, ts)
              } catch (os) {}
              return ss.apply(Cs._window.console, Ps)
            };
            return Ps.__rrweb_original__ = Es, Ps
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(ss, Cs, ts) {
        var ks;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== Cs.length)
          if (null === (ks = this._client) || void 0 === ks ? void 0 : ks.canCapture) {
            if (ts > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: ss,
                  args: Cs,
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
          trace: (ss, Cs) => this.captureLog({
            body: ss,
            level: "trace",
            attributes: Cs
          }),
          debug: (ss, Cs) => this.captureLog({
            body: ss,
            level: "debug",
            attributes: Cs
          }),
          info: (ss, Cs) => this.captureLog({
            body: ss,
            level: "info",
            attributes: Cs
          }),
          warn: (ss, Cs) => this.captureLog({
            body: ss,
            level: "warn",
            attributes: Cs
          }),
          error: (ss, Cs) => this.captureLog({
            body: ss,
            level: "error",
            attributes: Cs
          }),
          fatal: (ss, Cs) => this.captureLog({
            body: ss,
            level: "fatal",
            attributes: Cs
          })
        }), this._capture_logger
      }
      flushLogs(ss) {
        this._client && (ss ? this._flushViaTransport(ss) : (this._core && this._core.flush().catch((ss => this._logFlushError(ss))), this._consoleCore && this._consoleCore.flush().catch((ss => this._logFlushError(ss)))))
      }
      flush() {
        var ss = this;
        return It((function*() {
          var Cs, ts;
          const ks = null === (Cs = ss._core) || void 0 === Cs ? void 0 : Cs.flush().catch((Cs => ss._logFlushError(Cs))),
            os = null === (ts = ss._consoleCore) || void 0 === ts ? void 0 : ts.flush().catch((Cs => ss._logFlushError(Cs)));
          yield ks, yield os
        }))()
      }
      _logFlushError(ss) {
        fq(ss) || this._logger.error("PostHog logs flush failed:", ss)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const ss = this._getConsoleLoader();
        if (ss) {
          this._isLoading = !0;
          try {
            ss(((ss, Cs) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (ss || !Cs) this._logger.error("Could not load logs script", ss), this._stopConsoleRecorder();
                else {
                  const ss = this._takeConsoleBuffer();
                  this._consoleLogsDispose = Cs.initialize(this._client), this._isLoaded = !0, ss.length > 0 && Cs.replay(this._client, ss)
                }
            }))
          } catch (ss) {
            throw this._isLoading = !1, ss
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(ss, Cs) {
        const ts = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !ts.canCapture
          },
          getPersistedProperty: Cs => Cs === pt.LogsQueue ? ss() : void 0,
          setPersistedProperty(ss, ts) {
            ss === pt.LogsQueue && Cs(null != ts ? ts : [])
          },
          _sendLogsBatch: ss => this._sendLogsBatch(ss),
          getLibraryId: () => ts.library.name,
          getLibraryVersion: () => ts.library.version
        }
      }
      _sendLogsBatch(ss) {
        return new Promise((Cs => {
          if (Wz(this._consecutiveStatusZeroFailures, 3)) return void Cs({
            kind: "fatal",
            error: qq(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let ts = !1;
          const ks = ss => {
              ts || (ts = !0, clearTimeout(os), Cs(ss))
            },
            os = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), ks({
                kind: "retry-later",
                error: qq(void 0, "logs request timed out")
              })
            }), 9e4),
            Es = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: ss,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((ss => {
            var Cs;
            const ts = ss.statusCode;
            this._trackEndpointReachability(ts, Es), ts >= 200 && 300 > ts ? ks({
              kind: "ok"
            }) : 413 === ts ? ks({
              kind: "too-large"
            }) : 0 !== ts && 408 !== ts && 429 !== ts && 500 > ts ? ks({
              kind: "fatal",
              error: new Error(`logs request failed with status ${ts}`)
            }) : 0 === ts ? (ss.error || this._logger.warn("Logs request failed before receiving an HTTP response"), ks({
              kind: "retry-later",
              error: qq(ss.error, "logs request failed before receiving an HTTP response")
            })) : ks({
              kind: "retry-later",
              error: null !== (Cs = ss.error) && void 0 !== Cs ? Cs : new Error(`logs request failed with status ${ts}`)
            })
          }), (ss => {
            ks({
              kind: "retry-later",
              error: ss
            })
          }))
        }))
      }
      _trackEndpointReachability(ss, Cs) {
        (0 !== ss || Cs) && (this._consecutiveStatusZeroFailures = iz(ss, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(ss) {
        this._queue.length > 0 && this._drainQueueViaTransport(ss, this._queue, this._resolvedConfig, this._client.library.name, (ss => {
          this._queue = ss
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(ss, this._consoleQueue, this._consoleResolvedConfig, xq, (ss => {
          this._consoleQueue = ss
        }))
      }
      _drainQueueViaTransport(ss, Cs, ts, ks, os) {
        if (0 === Cs.length) return;
        const Es = Cs.map((ss => ss.record));
        os([]);
        const Ps = bP(Es, BP(ts, this._client.library.name, this._client.library.version), ks, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: Ps,
          compression: "best-available",
          transport: ss,
          timeoutMs: 6e4
        }).catch((ss => this._logFlushError(ss)))
      }
    };
    const Tq = ZP("[NetworkMetrics]"),
      Mq = () => {
        var ss;
        return (null == mC || null === (ss = mC.performance) || void 0 === ss ? void 0 : ss.now) ? mC.performance.now() : Date.now()
      },
      wq = {
        "http:": 80,
        "https:": 443
      },
      Xq = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      Aq = (ss, Cs) => {
        var ts;
        const ks = String(Cs);
        return {
          method: String(ss).toUpperCase(),
          url: (null === (ts = Zz(ks)) || void 0 === ts ? void 0 : ts.href) || ks
        }
      },
      Sq = function(ss, Cs, ts, ks, os, Es) {
        let Ps = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var Os, zs;
          const hs = os();
          if (!hs) return;
          const ps = ts || void 0,
            xs = Mq() - ks,
            Ds = Zz(Cs.url);
          if (Ds && "http:" !== Ds.protocol && "https:" !== Ds.protocol) return;
          const qs = {
              url: (null == Ds ? void 0 : Ds.href) || Cs.url,
              method: Cs.method
            },
            fs = ut(hs.name) ? hs.name(qs) : Vt(hs.name) ? hs.name : "http.client.request.duration";
          if (!fs) return;
          const Hs = Ps && !ps ? void 0 : ((ss, Cs) => ss ? 400 > ss ? void 0 : String(ss) : (null == Cs ? void 0 : Cs.name) || "_OTHER")(ps, Es),
            Ts = uo(uo(uo(uo(uo({}, (ss => {
              const Cs = Xq.has(ss) ? ss : "_OTHER";
              return uo({
                "http.request.method": Cs
              }, "_OTHER" === Cs && ss !== Cs ? {
                "http.request.method_original": ss
              } : {})
            })(qs.method)), Ds ? (ss => {
              return {
                "server.address": ss.hostname.startsWith("[") && ss.hostname.endsWith("]") ? ss.hostname.slice(1, -1) : ss.hostname,
                "server.port": Number(ss.port) || wq[ss.protocol],
                "url.scheme": ss.protocol.slice(0, -1),
                "url.template": (Cs = ss.pathname, Cs.split("/").map((ss => (ss => /^\d+$/.test(ss) || ss.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(ss))(ss) ? ":id" : ss)).join("/"))
              };
              var Cs
            })(Ds) : {}), ps ? {
              "http.response.status_code": ps
            } : {}), Hs ? {
              "error.type": Hs
            } : {}), null === (Os = hs.attributes) || void 0 === Os ? void 0 : Os.call(hs, qs, {
              status: ps,
              durationMs: xs
            }));
          null === (zs = ss.metrics) || void 0 === zs || zs.histogram(fs, xs, {
            unit: "ms",
            attributes: Ts
          })
        } catch (ss) {
          Tq.error("Failed to record network metric", ss)
        }
      },
      uq = () => {},
      nq = (ss, Cs) => ut(null == mC ? void 0 : mC.fetch) ? zD(mC, "fetch", (ts => function() {
        for (var ks = arguments.length, os = new Array(ks), Es = 0; Es < ks; Es++) os[Es] = arguments[Es];
        const Ps = Mq(),
          Os = ts.apply(this, os);
        if (!Cs()) return Os;
        try {
          var zs, hs, ps;
          const [ts, ks] = os, Es = Aq(null !== (zs = null !== (hs = null == ks ? void 0 : ks.method) && void 0 !== hs ? hs : null == ts ? void 0 : ts.method) && void 0 !== zs ? zs : "GET", null !== (ps = null == ts ? void 0 : ts.url) && void 0 !== ps ? ps : ts);
          return Os.then((ts => (Sq(ss, Es, null == ts ? void 0 : ts.status, Ps, Cs, void 0, !0), ts)), (ts => {
            throw Sq(ss, Es, void 0, Ps, Cs, ts), ts
          }))
        } catch (ss) {
          return Tq.error("Failed to observe fetch", ss), Os
        }
      })) : uq,
      vq = (ss, Cs) => {
        var ts;
        const ks = null == mC || null === (ts = mC.XMLHttpRequest) || void 0 === ts ? void 0 : ts.prototype;
        if (!ks) return uq;
        const os = new WeakMap,
          Es = zD(ks, "open", (ss => function() {
            for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
            try {
              (() => vp.has(this))() || os.set(this, Aq(ts[0], ts[1]))
            } catch (ss) {
              Tq.error("Failed to observe XHR open", ss)
            }
            return ss.apply(this, ts)
          })),
          Ps = zD(ks, "send", (ts => function() {
            let ks;
            try {
              const ts = os.get(this);
              if (ts && Cs()) {
                const os = Mq();
                ks = () => {
                  this.removeEventListener("loadend", ks), Sq(ss, ts, this.status, os, Cs)
                }, sO(this, "loadend", ks)
              }
            } catch (ss) {
              Tq.error("Failed to observe XHR send", ss)
            }
            try {
              for (var Es = arguments.length, Ps = new Array(Es), Os = 0; Os < Es; Os++) Ps[Os] = arguments[Os];
              return ts.apply(this, Ps)
            } catch (ss) {
              throw ks && this.removeEventListener("loadend", ks), ss
            }
          }));
        return () => {
          Es(), Ps()
        }
      },
      lq = new WeakMap,
      Vq = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      Gq = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function aq(ss) {
      if (ss) return !0 === ss ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== ss.intent,
        model: !1 !== ss.model
      }
    }

    function Fq(ss, Cs) {
      return {}.hasOwnProperty.call(ss, Cs)
    }

    function Bq(ss, Cs) {
      const ts = Object.create(ss);
      return Cs && Object.defineProperty(ts, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: Cs
      }), ts
    }

    function bq(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!Vt(ss)) return;
      const ks = ss.trim();
      return ks ? (ts ? function(ss, Cs) {
        return function(ss) {
          return ss.length >= 10240 && (KE.test(ss) || function(ss) {
            const Cs = gE.exec(ss);
            if (!Cs) return !1;
            let ts;
            try {
              ts = decodeURIComponent(ss.slice(Cs[0].length))
            } catch (ss) {
              return !1
            }
            return UE.test(ts.replace(/[\r\n]/g, ""))
          }(ss) || LE.test(ss) && RE.test(ss))
        }(ss) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(ss, Cs, ts) {
          const ks = 4 * ts.maxStringLength;
          if (ss.length > ks) {
            const os = Cs(ss.slice(0, function(ss, Cs) {
              let ts = Cs;
              for (; ts > 0 && !rE.test(ss[ts - 1]);) ts--;
              return ts
            }(ss, ks)));
            if (os.length >= 2 * ts.maxStringLength) return os + ts.truncationSuffix
          }
          return Cs(ss)
        }(ss, (ss => function(ss) {
          return qP(ss, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(ss) {
          let Cs = ss.replace(eE, " ");
          return Cs = Cs.replace(NE, cE), Cs = Cs.replace(mE, cE), Cs = Cs.replace(jE, `$1${cE}`), Cs = Cs.replace(CP, TP), Cs = Cs.replace(sP, cE), Cs = Cs.replace(kP, `$1${cE}`), Cs = Cs.replace(oP, `$1${cE}`), Cs
        }(fP(ss)))), Cs)
      }(ks, Gq) : ks).slice(0, Cs) : void 0
    }

    function cq(ss) {
      try {
        return nt(ss) && !0 === ss.isError
      } catch (ss) {
        return !1
      }
    }
    const Kq = {
        featureFlags: class extends dD {
          constructor(ss) {
            const Cs = new ND(ss.config, ss._shouldDisableFlags());
            super(Cs), this.name = vx, this._instance = ss, this._mutableConfigSource = Cs
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(ss, Cs) {
            this._mutableConfigSource.update(ss, Cs), this._onConfigUpdated()
          }
        }
      },
      Rq = {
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
            var ss, Cs;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (ss = null === (Cs = this._lazyLoadedSessionRecording) || void 0 === Cs ? void 0 : Cs.status) && void 0 !== ss ? ss : this._recordingStatus
          }
          constructor(ss) {
            if (this._instance = ss, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = HD, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var ss, Cs;
                if (!(null == Ct ? void 0 : Ct.visibilityState) || "visible" === Ct.visibilityState) return !0;
                const ts = null == mC || null === (ss = mC.performance) || void 0 === ss || null === (Cs = ss.getEntriesByType) || void 0 === Cs ? void 0 : Cs.call(ss, "visibility-state");
                return !(null == ts ? void 0 : ts.length) || ts.some((ss => "visible" === ss.name))
              })(), this._onVisibilityChange = () => {
                var ss, Cs;
                "visible" === (null == Ct ? void 0 : Ct.visibilityState) && (this._documentWasEverVisible = !0, null === (ss = this._lazyLoadedSessionRecording) || void 0 === ss || null === (Cs = ss.setDocumentWasEverVisible) || void 0 === Cs || Cs.call(ss, !0))
              }, !this._instance.sessionManager) throw MD.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == Ct ? void 0 : Ct.addEventListener) && sO(Ct, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: ss = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var Cs;
            this._sessionRecordingDisposed = !0, null == Ct || null === (Cs = Ct.removeEventListener) || void 0 === Cs || Cs.call(Ct, "visibilitychange", this._onVisibilityChange), ss ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var ss;
            const Cs = !!(null === (ss = this._instance.get_property("$session_recording_remote_config")) || void 0 === ss ? void 0 : ss.enabled),
              ts = !this._config.disable_session_recording,
              ks = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return mC && Cs && ts && !ks
          }
          startIfEnabledOrStop(ss) {
            var Cs;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (Cs = this._lazyLoadedSessionRecording) || void 0 === Cs ? void 0 : Cs.isStarted)) return;
            const ts = !lt(Object.assign) && !lt(Array.from);
            this._isRecordingEnabled && ts ? (this._lazyLoadAndStart(ss), MD.info("starting")) : (this._recordingStatus = HD, this.stopRecording())
          }
          _lazyLoadAndStart(ss) {
            var Cs, ts;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = TD), (null == ht || null === (Cs = ht.__PosthogExtensions__) || void 0 === Cs || null === (Cs = Cs.rrweb) || void 0 === Cs ? void 0 : Cs.record) && (null === (ts = ht.__PosthogExtensions__) || void 0 === ts ? void 0 : ts.initSessionRecording)) this._onScriptLoaded(ss);
              else {
                var ks, os;
                const Cs = this._instance.sessionManager;
                null === (ks = ht.__PosthogExtensions__) || void 0 === ks || null === (os = ks.loadExternalDependency) || void 0 === os || os.call(ks, this._instance, this._scriptName, (ts => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === Cs) return ts ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), MD.error("could not load recorder", ts)) : void this._onScriptLoaded(ss);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var ss, Cs;
            null === (ss = this._persistFlagsOnSessionListener) || void 0 === ss || ss.call(this), this._persistFlagsOnSessionListener = void 0, null === (Cs = this._lazyLoadedSessionRecording) || void 0 === Cs || Cs.stop()
          }
          _discardRecording() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var Cs, ts;
            null === (Cs = this._persistFlagsOnSessionListener) || void 0 === Cs || Cs.call(this), this._persistFlagsOnSessionListener = void 0, null === (ts = this._lazyLoadedSessionRecording) || void 0 === ts || ts.discard({
              discardProducerEvents: ss
            })
          }
          _resetSampling() {
            var ss, Cs;
            null === (ss = this._persistence) || void 0 === ss || ss.unregister("$session_is_sampled"), null === (Cs = this._persistence) || void 0 === Cs || Cs.unregister("$replay_sample_rate")
          }
          _validateSampleRate(ss, Cs) {
            if (Bt(ss)) return null;
            const ts = bt(ss) ? ss : parseFloat(ss);
            return "number" != typeof(ks = ts) || !Number.isFinite(ks) || 0 > ks || ks > 1 ? (MD.warn(`${Cs} must be between 0 and 1. Ignoring invalid value:`, ss), null) : ts;
            var ks
          }
          _persistRemoteConfig(ss) {
            if (this._persistence) {
              var Cs, ts;
              const ks = this._persistence,
                os = () => {
                  var Cs;
                  const ts = !1 === ss.sessionRecording ? void 0 : ss.sessionRecording,
                    os = this._validateSampleRate(null === (Cs = this._config.session_recording) || void 0 === Cs ? void 0 : Cs.sampleRate, "session_recording.sampleRate"),
                    Es = this._validateSampleRate(null == ts ? void 0 : ts.sampleRate, "remote config sampleRate"),
                    Ps = null != os ? os : Es;
                  Bt(Ps) && this._resetSampling();
                  const Os = null == ts ? void 0 : ts.minimumDurationMilliseconds;
                  ks.register({
                    [Qs]: uo(uo({
                      cache_timestamp: Date.now(),
                      enabled: !!ts
                    }, ts), {}, {
                      networkPayloadCapture: uo({
                        capturePerformance: ss.capturePerformance
                      }, null == ts ? void 0 : ts.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == ts ? void 0 : ts.recordCanvas,
                        fps: null == ts ? void 0 : ts.canvasFps,
                        quality: null == ts ? void 0 : ts.canvasQuality
                      },
                      sampleRate: Ps,
                      minimumDurationMilliseconds: lt(Os) ? null : Os,
                      endpoint: null == ts ? void 0 : ts.endpoint,
                      triggerMatchType: null == ts ? void 0 : ts.triggerMatchType,
                      masking: null == ts ? void 0 : ts.masking,
                      urlTriggers: null == ts ? void 0 : ts.urlTriggers,
                      version: null == ts ? void 0 : ts.version,
                      triggerGroups: null == ts ? void 0 : ts.triggerGroups
                    })
                  })
                };
              os(), null === (Cs = this._persistFlagsOnSessionListener) || void 0 === Cs || Cs.call(this), this._persistFlagsOnSessionListener = null === (ts = this._instance.sessionManager) || void 0 === ts ? void 0 : ts.onSessionId(os)
            }
          }
          onRemoteConfig(ss) {
            const Cs = ss.ok ? ss.config : void 0;
            return Cs && "sessionRecording" in Cs ? !1 === Cs.sessionRecording ? (this._persistRemoteConfig(Cs), void this._discardRecording()) : (this._persistRemoteConfig(Cs), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [cC]: !0
            }), MD.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(ss) {
            let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var ts;
            (null === (ts = this._lazyLoadedSessionRecording) || void 0 === ts ? void 0 : ts.log) ? this._lazyLoadedSessionRecording.log(ss, Cs): MD.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var ss, Cs;
            const ts = null === (ss = this._instance) || void 0 === ss || null === (ss = ss.persistence) || void 0 === ss ? void 0 : ss.get_property(Qs);
            return (null == ts || null === (Cs = ts.scriptConfig) || void 0 === Cs ? void 0 : Cs.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const ss = this._instance.get_property(Qs);
            if (!ss) return !1;
            let Cs;
            try {
              Cs = "object" == typeof ss ? ss : JSON.parse(ss)
            } catch (ss) {
              return MD.warn("persisted remote config for session recording is invalid and will be ignored", ss), !1
            }
            return !Bt(Cs.cache_timestamp) && 36e5 >= Date.now() - Cs.cache_timestamp
          }
          _onScriptLoaded(ss) {
            var Cs, ts, ks;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (Cs = ht.__PosthogExtensions__) || void 0 === Cs ? void 0 : Cs.initSessionRecording)) return MD.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [bC]: !0
              });
              var os;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (os = ht.__PosthogExtensions__) || void 0 === os ? void 0 : os.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", MD.info("persisted remote config is stale, requesting fresh config before starting"), void new Zh(this._instance).load()
              }
              this._recordingStatus = TD, null === (ts = (ks = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === ts || ts.call(ks, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(ss)
            } else this._recordingStatus = HD
          }
          onRRwebEmit(ss) {
            var Cs, ts;
            null === (Cs = this._lazyLoadedSessionRecording) || void 0 === Cs || null === (ts = Cs.onRRwebEmit) || void 0 === ts || ts.call(Cs, ss)
          }
          overrideLinkedFlag() {
            var ss, Cs;
            this._lazyLoadedSessionRecording || null === (Cs = this._persistence) || void 0 === Cs || Cs.register({
              $replay_override_linked_flag: !0
            }), null === (ss = this._lazyLoadedSessionRecording) || void 0 === ss || ss.overrideLinkedFlag()
          }
          overrideSampling() {
            var ss, Cs;
            this._lazyLoadedSessionRecording || null === (Cs = this._persistence) || void 0 === Cs || Cs.register({
              $replay_override_sampling: !0
            }), null === (ss = this._lazyLoadedSessionRecording) || void 0 === ss || ss.overrideSampling()
          }
          overrideTrigger(ss) {
            var Cs, ts;
            this._lazyLoadedSessionRecording || null === (ts = this._persistence) || void 0 === ts || ts.register({
              ["url" === ss ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (Cs = this._lazyLoadedSessionRecording) || void 0 === Cs || Cs.overrideTrigger(ss)
          }
          get sdkDebugProperties() {
            var ss;
            const Cs = {};
            for (const ks of wD) {
              var ts;
              const ss = null === (ts = this._instance.sessionPersistence) || void 0 === ts ? void 0 : ts.get_property(ks);
              lt(ss) || (Cs[ks] = ss)
            }
            return uo(uo({}, Cs), (null === (ss = this._lazyLoadedSessionRecording) || void 0 === ss ? void 0 : ss.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(ss, Cs) {
            var ts;
            return !!(null === (ts = this._lazyLoadedSessionRecording) || void 0 === ts ? void 0 : ts.tryAddCustomEvent(ss, Cs))
          }
          flushBeforeIdentityReset() {
            var ss, Cs;
            null === (ss = this._lazyLoadedSessionRecording) || void 0 === ss || null === (Cs = ss.flushBeforeIdentityReset) || void 0 === Cs || Cs.call(ss)
          }
        }
      },
      Lq = {
        autocapture: class extends kD {
          constructor(ss) {
            super(new oD(ss)), this.instance = ss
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
            this.isEnabled && (rP.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, rP.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            mC && mC.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(ss) {
            var Cs;
            if (!mC || (null === (Cs = mC.history[ss]) || void 0 === Cs ? void 0 : Cs.__posthog_wrapped__)) return;
            const ts = this;
            zD(mC.history, ss, (Cs => function(ks, os, Es) {
              var Ps;
              ts._isUrlChanging(Es) && ts._flushPendingPageview(), Cs.call(this, ks, os, Es), ts._capturePageview(ss, !ts._isFlushingPageview && "popstate" !== (null == mC || null === (Ps = mC.event) || void 0 === Ps ? void 0 : Ps.type))
            }))
          }
          _getCurrentLocation() {
            const ss = null == mC ? void 0 : mC.location;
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
            } : nt(ss) ? ss : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(ss) {
            const Cs = this._getCaptureOptions(),
              ts = this._lastLocation;
            return !(!ts || !(Cs.path && ss.pathname !== ts.pathname || Cs.search && ss.search !== ts.search || this._shouldCaptureHashChanges(Cs) && ss.hash !== ts.hash))
          }
          _capturePageview(ss) {
            let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              Cs || this._flushPendingPageview();
              const ts = this._getCurrentLocation();
              if (!ts) return;
              if (this._hasLocationChanged(ts)) {
                const ts = () => this._instance.capture(YC, {
                  navigation_type: ss
                });
                Cs ? (this._pendingPageview = ts, Promise.resolve().then((() => this._flushPendingPageview()))) : ts()
              }
              this._lastLocation = ts
            } catch (Cs) {
              rP.error(`Error capturing ${ss} pageview`, Cs)
            }
          }
          _isUrlChanging(ss) {
            var Cs, ts;
            return !(Bt(ss) || !mC) && (null === (Cs = Zz(String(ss))) || void 0 === Cs ? void 0 : Cs.href) !== (null === (ts = mC.location) || void 0 === ts ? void 0 : ts.href)
          }
          _flushPendingPageview() {
            const ss = this._pendingPageview;
            if (ss) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                ss()
              } catch (ss) {
                rP.error("Error capturing deferred pageview", ss)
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
            sO(mC, "popstate", ss), this._popstateListener = () => {
              mC && mC.removeEventListener("popstate", ss)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const ss = () => {
              this._capturePageview("hashchange")
            };
            sO(mC, "hashchange", ss), this._hashchangeListener = () => {
              mC && mC.removeEventListener("hashchange", ss)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(ss) {
            var Cs;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = ss, this._enabledServerSide = !!(null === (Cs = this.instance.persistence) || void 0 === Cs ? void 0 : Cs.props[Rs]), this.rageclicks = new mx(ss.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let ss = 5e3;
            return nt(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (ss = this._config.capture_heatmaps.flush_interval_milliseconds), ss
          }
          get isEnabled() {
            return Bt(this._config.capture_heatmaps) ? Bt(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              XD.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var ss;
              clearInterval(null !== (ss = this._flushInterval) && void 0 !== ss ? ss : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(ss) {
            if (!ss.ok) return;
            const Cs = ss.config;
            if (!("heatmaps" in Cs)) return;
            const ts = !!Cs.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [Rs]: ts
            }), this._enabledServerSide = ts, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const ss = this._buffer;
            return this._buffer = void 0, ss
          }
          _onDeadClick(ss) {
            AD(ss.originalEvent) && this._onClick(ss.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == Ct ? void 0 : Ct.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            mC && Ct && (this._flushHandler = this._flush.bind(this), sO(mC, IC, this._flushHandler), this._onClickHandler = ss => this._onClick(ss || (null == mC ? void 0 : mC.event)), sO(Ct, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = ss => this._onMouseMove(ss || (null == mC ? void 0 : mC.event)), sO(Ct, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new Vz(this.instance, vz, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), sO(Ct, Ss, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var ss;
            mC && Ct && (this._flushHandler && mC.removeEventListener(IC, this._flushHandler), this._onClickHandler && Ct.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && Ct.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && Ct.removeEventListener(Ss, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (ss = this._deadClicksCapture) || void 0 === ss || ss.stop(), this._initialized = !1)
          }
          _getProperties(ss, Cs) {
            const ts = this.instance.scrollManager.scrollY(),
              ks = this.instance.scrollManager.scrollX(),
              os = this.instance.scrollManager.scrollElement(),
              Es = function(ss, Cs, ts) {
                let ks = ss;
                for (; ks && KO(ks) && !RO(ks, "body");) {
                  if (ks === ts) return !1;
                  let Os;
                  try {
                    var os, Es, Ps;
                    Os = null === (os = null !== (Es = null === (Ps = ks.ownerDocument) || void 0 === Ps ? void 0 : Ps.defaultView) && void 0 !== Es ? Es : mC) || void 0 === os ? void 0 : os.getComputedStyle(ks).position
                  } catch (ss) {
                    return !1
                  }
                  if (ft(Cs, Os)) return !0;
                  ks = YO(ks)
                }
                return !1
              }(ZO(ss), ["fixed", "sticky"], os);
            return {
              x: ss.clientX + (Es ? 0 : ks),
              y: ss.clientY + (Es ? 0 : ts),
              target_fixed: Es,
              type: Cs
            }
          }
          _onClick(ss) {
            let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var ts;
            if (cO(ss.target) || !AD(ss)) return;
            const ks = this._getProperties(ss, Cs);
            (null === (ts = this.rageclicks) || void 0 === ts ? void 0 : ts.isRageClick(ss.clientX, ss.clientY, (new Date).getTime())) && Pz(ZO(ss), this.instance.config.rageclick) && this._capture(uo(uo({}, ks), {}, {
              type: "rageclick"
            })), this._capture(ks)
          }
          _onMouseMove(ss) {
            !cO(ss.target) && AD(ss) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(ss, "mousemove"))
            }), 500))
          }
          _capture(ss) {
            if (!mC) return;
            const Cs = this._config.disable_capture_url_hashes ? fo(mC.location.href) : mC.location.href,
              ts = this._config.custom_personal_data_properties,
              ks = this._config.mask_personal_data_properties ? [...Yz, ...ts || []] : [],
              os = Jz(Cs, ks, ez);
            this._buffer = this._buffer || {}, this._buffer[os] || (this._buffer[os] = []), this._buffer[os].push(ss)
          }
          _flush() {
            this._buffer && !vt(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: Vz,
        webVitalsAutocapture: class {
          constructor(ss) {
            var Cs;
            this._instance = ss, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", uo({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((ss, Cs) => uo(uo({}, ss), {}, {
                [`$web_vitals_${Cs.name}_event`]: uo({}, Cs),
                [`$web_vitals_${Cs.name}_value`]: Cs.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = ss => {
              var Cs;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, Bt(null == ss ? void 0 : ss.name) || Bt(null == ss ? void 0 : ss.value)) return void pD.error("Invalid metric received", ss);
              const ts = "string" == typeof ss.navigationURL ? ss.navigationURL : void 0,
                ks = this._maskedURL(ts);
              if (lt(ks)) return;
              const os = bt(ss.navigationId) || "string" == typeof ss.navigationId ? `navigation:${ss.navigationId}` : `url:${ks}`;
              if (this._maxAllowedValue && ss.value >= this._maxAllowedValue) return void pD.error("Ignoring metric with value >= " + this._maxAllowedValue, ss);
              this._buffer.navigationKey !== os && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), lt(this._buffer.navigationKey) && (this._buffer.navigationKey = os, this._buffer.url = ks), this._buffer.firstMetricTimestamp = lt(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const Es = null === (Cs = this._instance.sessionManager) || void 0 === Cs ? void 0 : Cs.checkAndGetSessionAndWindowId(!0),
                Ps = uo(uo(uo({}, ss), ts ? {
                  navigationURL: ks
                } : {}), {}, {
                  $current_url: ks,
                  timestamp: Date.now()
                });
              if (delete Ps.entries, nt(ss.attribution) && this.attributionMetrics.indexOf(ss.name) > -1) {
                const Cs = {};
                for (const ts of fD) {
                  const ks = "url" === ts && "string" == typeof ss.attribution[ts] ? this._maskedURL(ss.attribution[ts]) : ss.attribution[ts];
                  lt(ks) || (Cs[ts] = ks)
                }
                Ps.attribution = Cs
              } else delete Ps.attribution;
              lt(Es) || (Ps.$session_id = Es.sessionId, Ps.$window_id = Es.windowId), this._buffer.metrics.push(Ps), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let ss, Cs, ts, ks, os = !1;
              const Es = ht.__PosthogExtensions__,
                Ps = null == Es ? void 0 : Es.postHogWebVitalsCallbacksByFlavor,
                Os = (null == Ps ? void 0 : Ps[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && lt(Ps) ? null == Es ? void 0 : Es.postHogWebVitalsCallbacks : void 0);
              if (!lt(Os)) {
                const Es = Os.withoutAttribution,
                  Ps = this.attributionMetrics;
                os = !lt(Es), ss = Ps.indexOf("LCP") > -1 ? Os.onLCP : (null == Es ? void 0 : Es.onLCP) || Os.onLCP, Cs = Ps.indexOf("CLS") > -1 ? Os.onCLS : (null == Es ? void 0 : Es.onCLS) || Os.onCLS, ts = Ps.indexOf("FCP") > -1 ? Os.onFCP : (null == Es ? void 0 : Es.onFCP) || Os.onFCP, ks = Ps.indexOf("INP") > -1 ? Os.onINP : (null == Es ? void 0 : Es.onINP) || Os.onINP
              }
              if (!(ss && Cs && ts && ks)) return void pD.error("web vitals callbacks not loaded - not starting");
              const zs = {
                  reportSoftNavs: this.useSoftNavs
                },
                hs = os && this.attributionMetrics.indexOf("INP") > -1 ? uo(uo({}, zs), {}, {
                  includeProcessedEventEntries: !1
                }) : zs;
              this.allowedMetrics.indexOf("LCP") > -1 && ss(this._addToBuffer.bind(this), zs), this.allowedMetrics.indexOf("CLS") > -1 && Cs(this._addToBuffer.bind(this), zs), this.allowedMetrics.indexOf("FCP") > -1 && ts(this._addToBuffer.bind(this), zs), this.allowedMetrics.indexOf("INP") > -1 && ks(this._addToBuffer.bind(this), hs), this._initialized = !0
            }, this._enabledServerSide = !!(null === (Cs = this._instance.persistence) || void 0 === Cs ? void 0 : Cs.props[ys]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var ss, Cs;
            const ts = nt(this._perfConfig) ? null === (ss = this._perfConfig) || void 0 === ss ? void 0 : ss.web_vitals_allowed_metrics : void 0;
            return Bt(ts) ? (null === (Cs = this._instance.persistence) || void 0 === Cs ? void 0 : Cs.props.$web_vitals_allowed_metrics) || DD : ts
          }
          get flushToCaptureTimeoutMs() {
            return (nt(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const ss = nt(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return Kt(ss) ? ss ? DD : [] : St(ss) ? ss : qD
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const ss = nt(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != ss && ss
          }
          get _maxAllowedValue() {
            const ss = nt(this._perfConfig) && bt(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : xD;
            return ss > 0 && 6e4 >= ss ? xD : ss
          }
          get isEnabled() {
            const ss = null == tt ? void 0 : tt.protocol;
            if ("http:" !== ss && "https:" !== ss) return pD.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const Cs = nt(this._perfConfig) ? this._perfConfig.web_vitals : Kt(this._perfConfig) ? this._perfConfig : void 0;
            return Kt(Cs) ? Cs : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (pD.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(ss) {
            if (!ss.ok) return;
            const Cs = ss.config;
            if (!("capturePerformance" in Cs)) return;
            const ts = nt(Cs.capturePerformance) && !!Cs.capturePerformance.web_vitals,
              ks = nt(Cs.capturePerformance) ? Cs.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [ys]: ts
            }), this._instance.persistence.register({
              [Zs]: ks
            })), this._enabledServerSide = ts, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(ss) {
            var Cs;
            const ts = ht.__PosthogExtensions__,
              ks = this._callbackFlavor,
              os = null == ts ? void 0 : ts.postHogWebVitalsCallbacksByFlavor;
            (null == os ? void 0 : os[ks]) || "web-vitals" === ks && lt(os) && (null == ts ? void 0 : ts.postHogWebVitalsCallbacks) ? ss() : null == ts || null === (Cs = ts.loadExternalDependency) || void 0 === Cs || Cs.call(ts, this._instance, ks, (Cs => {
              Cs ? pD.error("failed to load script", Cs) : ss()
            }))
          }
          _maskedURL(ss) {
            const Cs = ss || (null == mC ? void 0 : mC.location.href);
            if (!Cs) return void pD.error("Could not determine current URL");
            const ts = this._instance.config.disable_capture_url_hashes ? fo(Cs) : Cs,
              ks = this._instance.config.custom_personal_data_properties,
              os = this._instance.config.mask_personal_data_properties ? [...Yz, ...ks || []] : [];
            return Jz(ts, os, ez)
          }
        }
      },
      gq = {
        exceptionObserver: class {
          constructor(ss) {
            var Cs;
            this._startCapturing = () => {
              var ss;
              if (!mC || !this.isEnabled || !(null === (ss = ht.__PosthogExtensions__) || void 0 === ss ? void 0 : ss.errorWrappingFunctions)) return;
              const Cs = ht.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                ts = ht.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                ks = ht.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = Cs(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = ts(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = ks(this.captureException.bind(this)))
              } catch (ss) {
                ED.error("failed to start", ss), this._stopCapturing()
              }
            }, this._instance = ss, this._remoteEnabled = !!(null === (Cs = this._instance.persistence) || void 0 === Cs ? void 0 : Cs.props[Ls]), this._rateLimiter = new mt(uo(uo({}, function() {
              let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var Cs, ts, ks, os;
              return {
                refillRate: null !== (Cs = null !== (ts = ss.exceptionRateLimiterRefillRate) && void 0 !== ts ? ts : ss.__exceptionRateLimiterRefillRate) && void 0 !== Cs ? Cs : 1,
                bucketSize: null !== (ks = null !== (os = ss.exceptionRateLimiterBucketSize) && void 0 !== os ? os : ss.__exceptionRateLimiterBucketSize) && void 0 !== ks ? ks : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: ED
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const ss = this._instance.config.capture_exceptions;
            let Cs = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return nt(ss) ? Cs = uo(uo({}, Cs), ss) : (lt(ss) ? this._remoteEnabled : ss) && (Cs = uo(uo({}, Cs), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), Cs
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (ED.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(ss) {
            var Cs, ts, ks;
            (null === (Cs = ht.__PosthogExtensions__) || void 0 === Cs ? void 0 : Cs.errorWrappingFunctions) ? ss(): null === (ts = ht.__PosthogExtensions__) || void 0 === ts || null === (ks = ts.loadExternalDependency) || void 0 === ks || ks.call(ts, this._instance, "exception-autocapture", (Cs => {
              if (Cs) return ED.error("failed to load script", Cs);
              ss()
            }))
          }
          _stopCapturing() {
            var ss, Cs, ts;
            null === (ss = this._unwrapOnError) || void 0 === ss || ss.call(this), this._unwrapOnError = void 0, null === (Cs = this._unwrapUnhandledRejection) || void 0 === Cs || Cs.call(this), this._unwrapUnhandledRejection = void 0, null === (ts = this._unwrapConsoleError) || void 0 === ts || ts.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(ss) {
            if (!ss.ok) return;
            const Cs = ss.config;
            "autocaptureExceptions" in Cs && (this._remoteEnabled = !!Cs.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [Ls]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(ss) {
            try {
              var Cs, ts, ks;
              const os = null !== (Cs = null == ss || null === (ts = ss.$exception_list) || void 0 === ts || null === (ts = ts[0]) || void 0 === ts ? void 0 : ts.type) && void 0 !== Cs ? Cs : "Exception";
              if (this._rateLimiter.consumeRateLimit(os)) return void ED.info("Skipping exception capture because of client rate limiting.", {
                exception: os
              });
              null === (ks = this._instance.exceptions) || void 0 === ks || ks.sendExceptionEvent(ss)
            } catch (ss) {}
          }
        },
        exceptions: class {
          constructor(ss) {
            var Cs, ts;
            this._suppressionRules = [], this._errorPropertiesBuilder = new Bo([new sE, new pE, new tE, new CE, new zE, new OE, new oE, new hE], function(ss) {
              for (var Cs = arguments.length, ts = new Array(Cs > 1 ? Cs - 1 : 0), ks = 1; ks < Cs; ks++) ts[ks - 1] = arguments[ks];
              return function(Cs) {
                let ks = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const os = [],
                  Es = Cs.split("\n"),
                  Ps = Math.min(Es.length, ks + 1e3),
                  Os = [];
                for (let ps = ks; Ps > ps; ps++) {
                  const Cs = Es[ps];
                  if (Cs.length > 1024) continue;
                  const ks = Qo.test(Cs) ? Cs.replace(Qo, "$1") : Cs;
                  if (!ks.match(/\S*Error: /)) {
                    for (const Cs of ts) {
                      const ts = Cs(ks, ss);
                      if (ts) {
                        os.push(ts);
                        const ss = Io(os);
                        if (ss) {
                          for (let Cs = Os.length - 1; Cs >= 0; Cs--) {
                            const ts = Os[Cs];
                            if (ss.start >= ts.start + ts.length) break;
                            Os.pop()
                          }
                          Os.push(ss)
                        }
                        break
                      }
                    }
                    if (mo(os, Os) >= 50) break
                  }
                }
                const zs = [...Os].sort(((ss, Cs) => Cs.start - ss.start)),
                  hs = zs[zs.length - 1];
                if (hs) {
                  const ss = eo(os, hs);
                  os.splice(hs.start - ss, ss);
                  for (const Cs of zs) Cs.start -= ss
                }
                for (const ss of zs) Yo(os, ss);
                return Os.some((ss => 0 === ss.start && os.length === ss.length)) && function(ss) {
                    const Cs = ss.map((ss => `${ss.function}|${ss.filename}|${ss.lineno}|${ss.colno}|${ss.module}`));
                    let ts = 0;
                    for (let ks = 1; Cs.length > ks; ks++) jo(Cs, ks, ts) && (ts = ks);
                    ss.push(...ss.splice(0, ts))
                  }(os),
                  function(ss) {
                    if (!ss.length) return [];
                    const Cs = Array.from(ss);
                    return Cs.reverse(), Cs.slice(0, 50).map((ss => {
                      return uo(uo({}, ss), {}, {
                        filename: ss.filename || (ts = Cs, ts[ts.length - 1] || {}).filename,
                        function: ss.function || "?"
                      });
                      var ts
                    }))
                  }(os)
              }
            }("web:javascript", Wo, Zo)), this._instance = ss, this._suppressionRules = null !== (Cs = null === (ts = this._instance.persistence) || void 0 === ts ? void 0 : ts.get_property("$error_tracking_suppression_rules")) && void 0 !== Cs ? Cs : [], this._exceptionStepsConfig = HE(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new TE(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = HE(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(ss) {
            var Cs, ts, ks;
            if (!ss.ok) return;
            const os = ss.config;
            if (!("errorTracking" in os)) return;
            const Es = null !== (Cs = null === (ts = os.errorTracking) || void 0 === ts ? void 0 : ts.suppressionRules) && void 0 !== Cs ? Cs : [],
              Ps = null === (ks = os.errorTracking) || void 0 === ks ? void 0 : ks.captureExtensionExceptions;
            this._suppressionRules = Es, this._instance.persistence && this._instance.persistence.register({
              [gs]: this._suppressionRules,
              [Us]: Ps
            })
          }
          get _captureExtensionExceptions() {
            var ss;
            const Cs = !!this._instance.get_property(Us),
              ts = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (ss = null != ts ? ts : Cs) && void 0 !== ss && ss
          }
          buildProperties(ss, Cs) {
            return this._errorPropertiesBuilder.buildFromUnknown(ss, {
              syntheticException: null == Cs ? void 0 : Cs.syntheticException,
              mechanism: {
                handled: null == Cs ? void 0 : Cs.handled
              }
            })
          }
          addExceptionStep(ss, Cs) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!Vt(ss) || 0 === ss.trim().length) return void jD.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: ts,
                droppedKeys: ks
              } = function(ss) {
                if (!ss) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const Cs = [];
                return {
                  sanitizedProperties: Object.keys(ss).reduce(((ts, ks) => qE.has(ks) ? (Cs.push(ks), ts) : (ts[ks] = ss[ks], ts)), {}),
                  droppedKeys: Cs
                }
              }(this._coerceExceptionStepProperties(Cs));
              ks.length > 0 && jD.warn("Ignoring reserved exception step fields", {
                droppedKeys: ks
              }), this._exceptionStepsBuffer.add(uo({
                [xE]: ss,
                [DE]: (new Date).toISOString()
              }, ts))
            } catch (ss) {
              jD.error("Failed to add exception step. Ignoring breadcrumb.", ss)
            }
          }
          sendExceptionEvent(ss) {
            try {
              const Cs = ss.$exception_list;
              if (this._isExceptionList(Cs)) {
                if (this._matchesSuppressionRule(Cs)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void jD.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(Cs)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void jD.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(Cs)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void jD.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(Cs)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void jD.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const ts = this._exceptionStepsConfig.enabled && Bt(ss.$exception_steps) ? this._addBufferedExceptionSteps(ss) : ss,
                ks = function() {
                  if ("u" > typeof process) {
                    var ss;
                    const Cs = null === (ss = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === ss ? void 0 : ss.trim();
                    if (Cs) return Cs
                  }
                  const Cs = globalThis._posthogReleaseId;
                  return "string" == typeof Cs && Cs.length > 0 ? Cs : void 0
                }();
              ks && (ts.$release_id = ks);
              try {
                const ss = this._instance.capture("$exception", ts, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return ss && this._exceptionStepsBuffer.clear(), ss
              } catch (ss) {
                return mD(ss) || jD.error("Failed to capture exception event. Dropping this exception.", ss), void this._exceptionStepsBuffer.clear()
              }
            } catch (ss) {
              return void(mD(ss) || jD.error("Failed to process exception event. Ignoring this exception.", ss))
            }
          }
          _addBufferedExceptionSteps(ss) {
            try {
              const Cs = this._exceptionStepsBuffer.getAttachable();
              return 0 === Cs.length ? ss : uo(uo({}, ss), {}, {
                $exception_steps: Cs
              })
            } catch (os) {
              return jD.error("Failed to read buffered exception steps. Capturing exception without steps.", os), ss
            }
          }
          _addDroppedExceptionStep(ss) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [xE]: ss,
              [DE]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(ss) {
            return nt(ss) ? uo({}, ss) : {}
          }
          _getExceptionStepsConfig() {
            var ss, Cs;
            return null !== (ss = null === (Cs = this._instance.config.error_tracking) || void 0 === Cs ? void 0 : Cs.exception_steps) && void 0 !== ss ? ss : {}
          }
          _matchesSuppressionRule(ss) {
            if (0 === ss.length) return !1;
            try {
              const Cs = ss.reduce(((ss, Cs) => {
                let {
                  type: ts,
                  value: ks
                } = Cs;
                return Vt(ts) && ts.length > 0 && ss.$exception_types.push(ts), Vt(ks) && ks.length > 0 && ss.$exception_values.push(ks), ss
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((ss => {
                const ts = ss.values.map((ss => {
                  const ts = zx[ss.operator],
                    ks = Cs[ss.key];
                  if (!ts || !ks) return !1;
                  const os = St(ss.value) ? ss.value : [ss.value];
                  return os.length > 0 && ts(os, ks)
                }));
                return "OR" === ss.type ? ts.some(Boolean) : ts.every(Boolean)
              }))
            } catch (ss) {
              return jD.warn("Failed to evaluate suppression rules. Capturing the exception.", ss), !1
            }
          }
          _isExtensionException(ss) {
            const Cs = ss.flatMap((ss => {
                var Cs, ts;
                return null !== (Cs = null === (ts = ss.stacktrace) || void 0 === ts ? void 0 : ts.frames) && void 0 !== Cs ? Cs : []
              })),
              ts = Cs.filter((ss => {
                let {
                  filename: Cs
                } = ss;
                return !!Cs && tq.some((ss => Cs.startsWith(ss)))
              }));
            return 0 !== ts.length && (!ts.every((ss => {
              let {
                filename: Cs
              } = ss;
              return !!Cs && Cs.startsWith(sq)
            })) || ss.some((ss => {
              let {
                type: Cs,
                value: ts
              } = ss;
              return "NoResponse" === Cs || Vt(ts) && Cq.some((ss => {
                let {
                  value: Cs,
                  exact: ks
                } = ss;
                return ks ? ts === Cs : ts.includes(Cs)
              }))
            })) && !Cs.some((ss => {
              let {
                in_app: Cs,
                filename: ts
              } = ss;
              return Cs && !(null == ts ? void 0 : ts.startsWith(sq))
            })))
          }
          _isInjectedBrowserScriptException(ss) {
            return ss.some((ss => {
              let {
                value: Cs
              } = ss;
              return Vt(Cs) && kq.some((ss => Cs.includes(ss)))
            }))
          }
          _isPostHogException(ss) {
            if (ss.length > 0) {
              var Cs, ts, ks, os;
              const Es = null !== (Cs = null === (ts = ss[0].stacktrace) || void 0 === ts ? void 0 : ts.frames) && void 0 !== Cs ? Cs : [],
                Ps = Es[Es.length - 1];
              return null !== (ks = null == Ps || null === (os = Ps.filename) || void 0 === os ? void 0 : os.includes("posthog.com/static")) && void 0 !== ks && ks
            }
            return !1
          }
          _isExceptionList(ss) {
            return !Bt(ss) && St(ss)
          }
        }
      },
      Uq = uo({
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
            const Cs = ss.config;
            if ("productTours" in Cs) {
              var ts, ks;
              if (this._persistence && this._persistence.register({
                  [is]: !!Cs.productTours
                }), !uD(this._instance)) return !this._productTourManager && Bt(null === (ts = this._persistence) || void 0 === ts ? void 0 : ts.props.ph_product_tours) || SD.info("product tours disabled; stopping and clearing cached tours"), null === (ks = this._productTourManager) || void 0 === ks || ks.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && uD(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(ss) {
            var Cs, ts, ks;
            (null === (Cs = ht.__PosthogExtensions__) || void 0 === Cs ? void 0 : Cs.generateProductTours) ? ss(): null === (ts = ht.__PosthogExtensions__) || void 0 === ts || null === (ks = ts.loadExternalDependency) || void 0 === ks || ks.call(ts, this._instance, "product-tours", (Cs => {
              Cs ? SD.error("Could not load product tours script", Cs) : ss()
            }))
          }
          _startProductTours() {
            var ss;
            !this._productTourManager && (null === (ss = ht.__PosthogExtensions__) || void 0 === ss ? void 0 : ss.generateProductTours) && (this._productTourManager = ht.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(ss) {
            let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (St(this._cachedTours) && !Cs) return void ss(this._cachedTours, {
              isLoaded: !0
            });
            const ts = this._persistence;
            if (ts) {
              const ks = ts.props[qC];
              if (St(ks) && !Cs) return this._cachedTours = ks, void ss(ks, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: Cs => {
                if (!uD(this._instance)) return void ss([], {
                  isLoaded: !0
                });
                const ks = Cs.statusCode;
                if (200 !== ks || !Cs.json) {
                  const ts = `Product Tours API could not be loaded, status: ${ks}`;
                  return 0 === ks ? Cs.error || SD.warn(ts) : SD.error(ts), void ss([], {
                    isLoaded: !1,
                    error: ts
                  })
                }
                const os = St(Cs.json.product_tours) ? Cs.json.product_tours : [];
                this._cachedTours = os, ts && ts.register({
                  [qC]: os
                }), ss(os, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(ss) {
            Bt(this._productTourManager) ? ss([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(ss)
          }
          showProductTour(ss) {
            var Cs;
            null === (Cs = this._productTourManager) || void 0 === Cs || Cs.showTourById(ss)
          }
          previewTour(ss) {
            this._productTourManager ? this._productTourManager.previewTour(ss) : this._loadScript((() => {
              var Cs;
              this._startProductTours(), null === (Cs = this._productTourManager) || void 0 === Cs || Cs.previewTour(ss)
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
            var Cs;
            null === (Cs = this._productTourManager) || void 0 === Cs || Cs.resetTour(ss)
          }
          resetAllTours() {
            var ss;
            null === (ss = this._productTourManager) || void 0 === ss || ss.resetAllTours()
          }
          cancelPendingTour(ss) {
            var Cs;
            null === (Cs = this._productTourManager) || void 0 === Cs || Cs.cancelPendingTour(ss)
          }
        }
      }, Kq),
      yq = {
        siteApps: class {
          constructor(ss) {
            this._instance = ss, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(ss, Cs) {
            if (!Cs) return;
            const ts = this.globalsForEvent(Cs);
            this._bufferedInvocations.push(ts), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var ss;
            return null === (ss = ht._POSTHOG_REMOTE_CONFIG) || void 0 === ss || null === (ss = ss[this._instance.config.token]) || void 0 === ss ? void 0 : ss.siteApps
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
            var Cs, ts, ks, os, Es, Ps, Os;
            if (!ss) throw new Error("Event payload is required");
            const zs = {},
              hs = this._instance.get_property("$groups") || [],
              ps = this._instance.get_property("$stored_group_properties") || {};
            for (const [qs, fs] of Object.entries(ps)) zs[qs] = {
              id: hs[qs],
              type: qs,
              properties: fs
            };
            const {
              $set_once: xs,
              $set: Ds
            } = ss;
            return {
              event: uo(uo({}, bE(ss, nD)), {}, {
                properties: uo(uo(uo({}, ss.properties), Ds ? {
                  $set: uo(uo({}, null !== (Cs = null === (ts = ss.properties) || void 0 === ts ? void 0 : ts.$set) && void 0 !== Cs ? Cs : {}), Ds)
                } : {}), xs ? {
                  $set_once: uo(uo({}, null !== (ks = null === (os = ss.properties) || void 0 === os ? void 0 : os.$set_once) && void 0 !== ks ? ks : {}), xs)
                } : {}),
                elements_chain: null !== (Es = null === (Ps = ss.properties) || void 0 === Ps ? void 0 : Ps.$elements_chain) && void 0 !== Es ? Es : "",
                distinct_id: null === (Os = ss.properties) || void 0 === Os ? void 0 : Os.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: zs
            }
          }
          _prepareElementForSiteApp(ss) {
            var Cs;
            const ts = null === (Cs = ss.tagName) || void 0 === Cs ? void 0 : Cs.toLowerCase();
            return "style" === ts && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(ss) || (vD.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === ts && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(ss) || (vD.error("prepare_external_dependency_script returned null"), null) : ss
          }
          _patchSiteAppElementInsertionMethods() {
            var ss, Cs, ts, ks, os, Es, Ps, Os;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const zs = null == Ct ? void 0 : Ct.defaultView,
              hs = null == zs || null === (ss = zs.Node) || void 0 === ss ? void 0 : ss.prototype;
            if (!zs || !hs) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const ps = [],
              xs = this,
              Ds = new WeakSet,
              qs = (ss, Cs, ts) => {
                if (!(null == ss ? void 0 : ss[Cs])) return;
                const ks = ss[Cs];
                ss[Cs] = ts(ks), ps.push((() => {
                  ss[Cs] = ks
                }))
              },
              fs = ss => {
                if (Ds.has(ss)) return ss;
                const Cs = xs._prepareElementForSiteApp(ss);
                return Cs && Ds.add(Cs), Cs
              },
              Hs = ss => ss.map((ss => "string" == typeof ss ? ss : fs(ss))).filter((ss => !Ft(ss)));
            return qs(hs, "appendChild", (ss => function(Cs) {
              const ts = fs(Cs);
              return ts ? ss.call(this, ts) : Cs
            })), qs(hs, "insertBefore", (ss => function(Cs, ts) {
              const ks = fs(Cs);
              return ks ? ss.call(this, ks, ts) : Cs
            })), qs(hs, "replaceChild", (ss => function(Cs, ts) {
              const ks = fs(Cs);
              return ks ? ss.call(this, ks, ts) : ts
            })), [null === (Cs = zs.Element) || void 0 === Cs ? void 0 : Cs.prototype, null === (ts = zs.Document) || void 0 === ts ? void 0 : ts.prototype, null === (ks = zs.DocumentFragment) || void 0 === ks ? void 0 : ks.prototype].forEach((ss => {
              qs(ss, "append", (ss => function() {
                for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
                return ss.apply(this, Hs(ts))
              })), qs(ss, "prepend", (ss => function() {
                for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
                return ss.apply(this, Hs(ts))
              }))
            })), [null === (os = zs.Element) || void 0 === os ? void 0 : os.prototype, null === (Es = zs.CharacterData) || void 0 === Es ? void 0 : Es.prototype, null === (Ps = zs.DocumentType) || void 0 === Ps ? void 0 : Ps.prototype].forEach((ss => {
              qs(ss, "before", (ss => function() {
                for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
                return ss.apply(this, Hs(ts))
              })), qs(ss, "after", (ss => function() {
                for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
                return ss.apply(this, Hs(ts))
              })), qs(ss, "replaceWith", (ss => function() {
                for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
                const os = Hs(ts);
                return ts.length && !os.length ? void 0 : ss.apply(this, os)
              }))
            })), qs(null === (Os = zs.Element) || void 0 === Os ? void 0 : Os.prototype, "insertAdjacentElement", (ss => function(Cs, ts) {
              const ks = fs(ts);
              return ks ? ss.call(this, Cs, ks) : null
            })), this._restoreSiteAppElementPatches = () => {
              ps.forEach((ss => ss())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let ss = !1;
            return () => {
              var Cs;
              ss || (ss = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (Cs = this._restoreSiteAppElementPatches) || void 0 === Cs || Cs.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(ss) {
            let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const ts = this._patchSiteAppElementInsertionMethods();
            try {
              const ks = ss(ts);
              return Cs && ts(), ks
            } catch (ss) {
              throw ts(), ss
            }
          }
          setupSiteApp(ss) {
            const Cs = this.apps[ss.id],
              ts = () => {
                var ts;
                !Cs.errored && this._bufferedInvocations.length && (vD.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${ss.id}`), this._bufferedInvocations.forEach((ss => this._runWithPreparedSiteAppElements((() => {
                  var ts;
                  return null === (ts = Cs.processEvent) || void 0 === ts ? void 0 : ts.call(Cs, ss)
                })))), Cs.processedBuffer = !0), Object.values(this.apps).every((ss => ss.processedBuffer || ss.errored)) && (null === (ts = this._stopBuffering) || void 0 === ts || ts.call(this))
              };
            let ks = !1;
            const os = os => {
              Cs.errored = !os, Cs.loaded = !0, vD.info(`Site app with id ${ss.id} ${os?"loaded":"errored"}`), ks && ts()
            };
            try {
              const {
                processEvent: ts
              } = this._runWithPreparedSiteAppElements((Cs => ss.init({
                posthog: this._instance,
                callback(ss) {
                  Cs(), os(ss)
                }
              })), !1);
              ts && (Cs.processEvent = ts), ks = !0
            } catch (Cs) {
              vD.error(lD + ss.id, Cs), os(!1)
            }
            if (ks && Cs.loaded) try {
              ts()
            } catch (ts) {
              vD.error(`Error while processing buffered events PostHog app with config id ${ss.id}`, ts), Cs.errored = !0
            }
          }
          _setupSiteApps() {
            const ss = this.siteAppLoaders || [];
            for (const Cs of ss) this.apps[Cs.id] = {
              id: Cs.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const Cs of ss) this.setupSiteApp(Cs)
          }
          _onCapturedEvent(ss) {
            if (0 === Object.keys(this.apps).length) return;
            const Cs = this.globalsForEvent(ss);
            for (const ts of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var ss;
                return null === (ss = ts.processEvent) || void 0 === ss ? void 0 : ss.call(ts, Cs)
              }))
            } catch (Cs) {
              vD.error(`Error while processing event ${ss.event} for site app ${ts.id}`, Cs)
            }
          }
          onRemoteConfig(ss) {
            var Cs, ts, ks;
            if (null === (Cs = this.siteAppLoaders) || void 0 === Cs ? void 0 : Cs.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (ss => this._onCapturedEvent(ss)))) : void vD.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (ts = this._stopBuffering) || void 0 === ts || ts.call(this), !ss.ok) return;
            const os = ss.config;
            if (null === (ks = os.siteApps) || void 0 === ks ? void 0 : ks.length)
              if (this.isEnabled)
                for (const {
                    id: Os,
                    url: zs
                  }
                  of os.siteApps) {
                  var Es, Ps;
                  ht[`__$$ph_site_app_${Os}`] = this._instance, null === (Es = ht.__PosthogExtensions__) || void 0 === Es || null === (Ps = Es.loadSiteApp) || void 0 === Ps || Ps.call(Es, this._instance, zs, (ss => {
                    if (ss) return vD.error(lD + Os, ss)
                  }))
                } else vD.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      Wq = {
        tracingHeaders: class {
          constructor(ss) {
            this._instance = ss, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const ss = this._syncHostnamesForPatch();
              var Cs, ts;
              ss ? (lt(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (Cs = ht.__PosthogExtensions__) || void 0 === Cs || null === (Cs = Cs.tracingHeadersPatchFns) || void 0 === Cs ? void 0 : Cs._patchXHR(ss, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), lt(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (ts = ht.__PosthogExtensions__) || void 0 === ts || null === (ts = ts.tracingHeadersPatchFns) || void 0 === ts ? void 0 : ts._patchFetch(ss, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(ss) {
            var Cs, ts, ks;
            (null === (Cs = ht.__PosthogExtensions__) || void 0 === Cs ? void 0 : Cs.tracingHeadersPatchFns) ? ss(): null === (ts = ht.__PosthogExtensions__) || void 0 === ts || null === (ks = ts.loadExternalDependency) || void 0 === ks || ks.call(ts, this._instance, "tracing-headers", (Cs => {
              if (Cs) return hD.error("failed to load script", Cs);
              ss()
            }))
          }
          _getConfiguredHostnames() {
            var ss, Cs;
            return null !== (ss = null !== (Cs = this._instance.config.tracing_headers) && void 0 !== Cs ? Cs : this._instance.config.addTracingHeaders) && void 0 !== ss ? ss : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const ss = this._getConfiguredHostnames();
            return St(ss) ? (St(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...ss) : this._hostnamesForPatch = [...ss], ss.length > 0 ? this._hostnamesForPatch : void 0) : (St(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = ss || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var ss, Cs;
            null === (ss = this._restoreXHRPatch) || void 0 === ss || ss.call(this), null === (Cs = this._restoreFetchPatch) || void 0 === Cs || Cs.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      iq = uo({
        surveys: class extends FD {
          constructor(ss) {
            var Cs;
            super(new LD(ss), (Cs = ss, {
              get projectToken() {
                return Cs.config.token
              },
              kv: new RD(Cs)
            })), this._instance = ss
          }
          _sendSurveysRequest(ss, Cs) {
            const ts = Cs.query ? Fp(ss, Cs.query) : ss;
            return new Promise((ss => {
              var ks;
              this._instance._send_request({
                method: Cs.method,
                url: this._instance.requestRouter.endpointFor(null !== (ks = Cs.target) && void 0 !== ks ? ks : "api", ts),
                data: Cs.body,
                headers: Cs.headers,
                timeout: Cs.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: Cs.transport,
                compression: Cs.compression,
                timestampMode: Cs.sentAt,
                callback: ss
              })
            }))
          }
        }
      }, Kq),
      rq = {
        toolbar: class {
          constructor(ss) {
            this.instance = ss
          }
          _setToolbarState(ss) {
            ht.ph_toolbar_state = ss
          }
          _getToolbarState() {
            var ss;
            return null !== (ss = ht.ph_toolbar_state) && void 0 !== ss ? ss : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var ks, os;
            if (CO(this.instance.config)) return !1;
            if (!mC || !Ct) return !1;
            ss = null !== (ks = ss) && void 0 !== ks ? ks : mC.location, ts = null !== (os = ts) && void 0 !== os ? os : mC.history;
            try {
              if (!Cs) {
                try {
                  mC.localStorage.setItem("test", "test"), mC.localStorage.removeItem("test")
                } catch (ss) {
                  return !1
                }
                Cs = null == mC ? void 0 : mC.localStorage
              }
              const ks = gD || Iz(ss.hash, "__posthog") || Iz(ss.hash, "state");
              let os;
              const Es = ks ? Ho((() => JSON.parse(atob(decodeURIComponent(ks))))) || Ho((() => JSON.parse(decodeURIComponent(ks)))) : null;
              return Es && "ph_authorize" === Es.action ? (os = Es, os.source = "url", os && Object.keys(os).length > 0 && (Es.desiredHash ? ss.hash = Es.desiredHash : ts ? ts.replaceState(ts.state, "", ss.pathname + ss.search) : ss.hash = "")) : (os = JSON.parse(Cs.getItem(UD) || "{}"), os.source = "localstorage", delete os.userIntent), !(!os.token || this.instance.config.token !== os.token || (this.loadToolbar(os), 0))
            } catch (ss) {
              return !1
            }
          }
          _callLoadToolbar(ss) {
            const Cs = ht.ph_load_toolbar || ht.ph_load_editor;
            !Bt(Cs) && ut(Cs) ? Cs(ss, this.instance) : yD.warn("No toolbar load function found")
          }
          loadToolbar(ss) {
            const Cs = !!(null == Ct ? void 0 : Ct.getElementById("__POSTHOG_TOOLBAR__"));
            if (!mC || Cs) return !1;
            const ts = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              ks = uo(uo({
                token: this.instance.config.token
              }, ss), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, ts ? {
                instrument: !1
              } : {});
            if (mC.localStorage.setItem(UD, JSON.stringify(uo(uo({}, ks), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(ks);
            else if (0 === this._getToolbarState()) {
              var os, Es;
              this._setToolbarState(1), null === (os = ht.__PosthogExtensions__) || void 0 === os || null === (Es = os.loadExternalDependency) || void 0 === Es || Es.call(os, this.instance, "toolbar", (ss => {
                if (ss) return yD.error("[Toolbar] Failed to load", ss), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(ks)
              })), sO(mC, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(ks)
              }))
            }
            return !0
          }
          _loadEditor(ss) {
            return this.loadToolbar(ss)
          }
          maybeLoadEditor() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(ss, Cs, ts)
          }
        }
      },
      Zq = uo({
        experiments: class ss {
          get _config() {
            return this._instance.config
          }
          constructor(Cs) {
            var ts = this;
            this._instance = Cs, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let Cs = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              ts.getWebExperiments((Cs => {
                ss._logInfo("retrieved web experiments from the server"), ts._flagToExperiments = new Map, Cs.forEach((Cs => {
                  if (Cs.feature_flag_key) {
                    var ks;
                    ts._flagToExperiments && (ss._logInfo("setting flag key ", Cs.feature_flag_key, " to web experiment ", Cs), null === (ks = ts._flagToExperiments) || void 0 === ks || ks.set(Cs.feature_flag_key, Cs));
                    const os = ts._instance.getFeatureFlag(Cs.feature_flag_key);
                    Vt(os) && Cs.variants[os] && ts._applyTransforms(Cs.name, os, Cs.variants[os].transforms)
                  } else if (Cs.variants)
                    for (const os in Cs.variants) {
                      const ks = Cs.variants[os];
                      ss._matchesTestVariant(ks, ts._instance) && ts._applyTransforms(Cs.name, os, ks.transforms)
                    }
                }))
              }), Cs)
            }, this._instance.onFeatureFlags((ss => {
              this.onFeatureFlags(ss)
            }))
          }
          initialize() {}
          onFeatureFlags(Cs) {
            if (this._is_bot()) ss._logInfo(oq);
            else if (!this._config.disable_web_experiments) {
              if (Bt(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              ss._logInfo("applying feature flags", Cs), Cs.forEach((ss => {
                var Cs;
                if (this._flagToExperiments && (null === (Cs = this._flagToExperiments) || void 0 === Cs ? void 0 : Cs.has(ss))) {
                  var ts;
                  const Cs = this._instance.getFeatureFlag(ss),
                    ks = null === (ts = this._flagToExperiments) || void 0 === ts ? void 0 : ts.get(ss);
                  Cs && (null == ks ? void 0 : ks.variants[Cs]) && this._applyTransforms(ks.name, Cs, ks.variants[Cs].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const Cs = ss.getWindowLocation();
            if (null == Cs ? void 0 : Cs.search) {
              const ts = Qz(null == Cs ? void 0 : Cs.search, "__experiment_id"),
                ks = Qz(null == Cs ? void 0 : Cs.search, "__experiment_variant");
              ts && ks && (ss._logInfo(`previewing web experiments ${ts} && ${ks}`), this.getWebExperiments((ss => {
                this._showPreviewWebExperiment(parseInt(ts), ks, ss)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(ss, Cs, ts) {
            if (this._config.disable_web_experiments && !ts) return ss([]);
            const ks = this._instance.get_property("$web_experiments");
            if (ks && !Cs) return ss(ks);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: Cs => ss(200 === Cs.statusCode && Cs.json && Cs.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(Cs, ts, ks) {
            const os = ks.filter((ss => ss.id === Cs));
            os && os.length > 0 && (ss._logInfo(`Previewing web experiment [${os[0].name}] with variant [${ts}]`), this._applyTransforms(os[0].name, ts, os[0].variants[ts].transforms))
          }
          static _matchesTestVariant(Cs, ts) {
            return !Bt(Cs.conditions) && ss._matchUrlConditions(Cs, ts) && ss._matchUTMConditions(Cs)
          }
          static _matchUrlConditions(Cs, ts) {
            var ks;
            if (Bt(Cs.conditions) || Bt(null === (ks = Cs.conditions) || void 0 === ks ? void 0 : ks.url)) return !0;
            const os = ss.getWindowLocation();
            if (os) {
              var Es, Ps, Os;
              const ss = bO(ts, os.href);
              return !(null === (Es = Cs.conditions) || void 0 === Es ? void 0 : Es.url) || Eq[null !== (Ps = null === (Os = Cs.conditions) || void 0 === Os ? void 0 : Os.urlMatchType) && void 0 !== Ps ? Ps : "icontains"](Cs.conditions.url, ss)
            }
            return !1
          }
          static getWindowLocation() {
            return null == mC ? void 0 : mC.location
          }
          static _matchUTMConditions(ss) {
            var Cs;
            if (Bt(ss.conditions) || Bt(null === (Cs = ss.conditions) || void 0 === Cs ? void 0 : Cs.utm)) return !0;
            const ts = mz();
            if (ts.utm_source) {
              var ks, os, Es, Ps, Os, zs, hs, ps;
              const Cs = !(null === (ks = ss.conditions) || void 0 === ks || null === (ks = ks.utm) || void 0 === ks ? void 0 : ks.utm_campaign) || (null === (os = ss.conditions) || void 0 === os || null === (os = os.utm) || void 0 === os ? void 0 : os.utm_campaign) == ts.utm_campaign,
                xs = !(null === (Es = ss.conditions) || void 0 === Es || null === (Es = Es.utm) || void 0 === Es ? void 0 : Es.utm_source) || (null === (Ps = ss.conditions) || void 0 === Ps || null === (Ps = Ps.utm) || void 0 === Ps ? void 0 : Ps.utm_source) == ts.utm_source,
                Ds = !(null === (Os = ss.conditions) || void 0 === Os || null === (Os = Os.utm) || void 0 === Os ? void 0 : Os.utm_medium) || (null === (zs = ss.conditions) || void 0 === zs || null === (zs = zs.utm) || void 0 === zs ? void 0 : zs.utm_medium) == ts.utm_medium,
                qs = !(null === (hs = ss.conditions) || void 0 === hs || null === (hs = hs.utm) || void 0 === hs ? void 0 : hs.utm_term) || (null === (ps = ss.conditions) || void 0 === ps || null === (ps = ps.utm) || void 0 === ps ? void 0 : ps.utm_term) == ts.utm_term;
              return Cs && Ds && qs && xs
            }
            return !1
          }
          static _logInfo(ss) {
            for (var Cs = arguments.length, ts = new Array(Cs > 1 ? Cs - 1 : 0), ks = 1; ks < Cs; ks++) ts[ks - 1] = arguments[ks];
            rP.info(`[WebExperiments] ${ss}`, ts)
          }
          _applyTransforms(Cs, ts, ks) {
            this._is_bot() ? ss._logInfo(oq) : "control" !== ts ? ks.forEach((ks => {
              if (ks.selector) {
                var os;
                ss._logInfo(`applying transform of variant ${ts} for experiment ${Cs} `, ks);
                const Es = null === (os = document) || void 0 === os ? void 0 : os.querySelectorAll(ks.selector);
                null == Es || Es.forEach((ss => {
                  const Cs = ss;
                  ks.html && (Cs.innerHTML = ks.html), ks.css && Cs.setAttribute("style", ks.css)
                }))
              }
            })) : ss._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return st && this._instance ? tx(st, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, Kq),
      Qq = {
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
            const Cs = ss.config.conversations;
            Bt(Cs) || (Kt(Cs) ? this._isConversationsEnabled = Cs : (this._isConversationsEnabled = Cs.enabled, this._remoteConfig = Cs), this.loadIfEnabled())
          }
          reset() {
            var ss;
            null === (ss = this._conversationsManager) || void 0 === ss || ss.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (CO(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const ss = null == ht ? void 0 : ht.__PosthogExtensions__;
            if (ss && !lt(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const Cs = ss.initConversations;
                  if (Cs) return this._completeInitialization(Cs), void(this._isInitializing = !1);
                  const ts = ss.loadExternalDependency;
                  if (!ts) return void this._handleLoadError(rC);
                  ts(this._instance, "conversations", (Cs => {
                    Cs || !ss.initConversations ? this._handleLoadError("Could not load conversations script", Cs) : this._completeInitialization(ss.initConversations), this._isInitializing = !1
                  }))
                } catch (ss) {
                  this._handleLoadError("Error initializing conversations", ss), this._isInitializing = !1
                }
              } else Pq.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(ss) {
            if (this._remoteConfig) try {
              this._conversationsManager = ss(this._remoteConfig, this._instance), this._loadFailed = !1, Pq.info("Conversations loaded successfully")
            } catch (ss) {
              this._handleLoadError("Error completing conversations initialization", ss)
            } else Pq.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(ss, Cs) {
            Pq.error(ss, Cs), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : Pq.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !Ft(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : CO(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : lt(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? Bt(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == ht ? void 0 : ht.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var ss, Cs;
            return null !== (ss = null === (Cs = this._conversationsManager) || void 0 === Cs ? void 0 : Cs.isVisible()) && void 0 !== ss && ss
          }
          sendMessage(ss, Cs, ts) {
            var ks = this;
            return It((function*() {
              return ks._conversationsManager ? ks._conversationsManager.sendMessage(ss, Cs, ts) : (Pq.warn(Oq), null)
            }))()
          }
          getMessages(ss, Cs) {
            var ts = this;
            return It((function*() {
              return ts._conversationsManager ? ts._conversationsManager.getMessages(ss, Cs) : (Pq.warn(Oq), null)
            }))()
          }
          markAsRead(ss) {
            var Cs = this;
            return It((function*() {
              return Cs._conversationsManager ? Cs._conversationsManager.markAsRead(ss) : (Pq.warn(Oq), null)
            }))()
          }
          getTickets(ss) {
            var Cs = this;
            return It((function*() {
              return Cs._conversationsManager ? Cs._conversationsManager.getTickets(ss) : (Pq.warn(Oq), null)
            }))()
          }
          requestRestoreLink(ss) {
            var Cs = this;
            return It((function*() {
              return Cs._conversationsManager ? Cs._conversationsManager.requestRestoreLink(ss) : (Pq.warn(Oq), null)
            }))()
          }
          restoreFromToken(ss) {
            var Cs = this;
            return It((function*() {
              return Cs._conversationsManager ? Cs._conversationsManager.restoreFromToken(ss) : (Pq.warn(Oq), null)
            }))()
          }
          restoreFromUrlToken() {
            var ss = this;
            return It((function*() {
              return ss._conversationsManager ? ss._conversationsManager.restoreFromUrlToken() : (Pq.warn(Oq), null)
            }))()
          }
          getCurrentTicketId() {
            var ss, Cs;
            return null !== (ss = null === (Cs = this._conversationsManager) || void 0 === Cs ? void 0 : Cs.getCurrentTicketId()) && void 0 !== ss ? ss : null
          }
          getWidgetSessionId() {
            var ss, Cs;
            return null !== (ss = null === (Cs = this._conversationsManager) || void 0 === Cs ? void 0 : Cs.getWidgetSessionId()) && void 0 !== ss ? ss : null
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
      Jq = {
        logs: class extends Hq {
          constructor(ss) {
            super({
              get() {
                var Cs;
                return null == ss || null === (Cs = ss.config) || void 0 === Cs ? void 0 : Cs.logs
              },
              captureHintKey: rs,
              get remoteConfigWillArrive() {
                var Cs, ts;
                return !(null === (Cs = ss._shouldDisableFlags) || void 0 === Cs ? void 0 : Cs.call(ss)) || !!(null === (ts = ht._POSTHOG_REMOTE_CONFIG) || void 0 === ts || null === (ts = ts[ss.config.token]) || void 0 === ts ? void 0 : ts.config)
              }
            }, (() => function(ss) {
              var Cs;
              const ts = {};
              if (ts.distinctId = ss.get_distinct_id(), ss.sessionManager) {
                const {
                  sessionId: Cs,
                  windowId: ks,
                  sessionStartTimestamp: os,
                  lastActivityTimestamp: Es
                } = ss.sessionManager.checkAndGetSessionAndWindowId(!0);
                ts.sessionId = Cs, ts.windowId = ks, Bt(os) || (ts.sessionStartTimestamp = os), Bt(Es) || (ts.lastActivityTimestamp = Es)
              }
              if ((null == ht || null === (Cs = ht.location) || void 0 === Cs ? void 0 : Cs.href) && (ts.currentUrl = ss.config.disable_capture_url_hashes ? fo(ht.location.href) : ht.location.href), ss.featureFlags) {
                const Cs = ss.featureFlags.getFlags();
                Cs && Cs.length > 0 && (ts.activeFeatureFlags = Cs)
              }
              return ts
            }(ss))), this._instance = ss, this.name = lx, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const ss = ZP("[logs]"),
              Cs = null == ht ? void 0 : ht.__PosthogExtensions__;
            if (!Cs) return void ss.error("PostHog Extensions not found.");
            const ts = Cs.loadExternalDependency;
            if (ts) return ss => {
              ts(this._instance, "logs", (ts => {
                const ks = Cs.logs;
                ss(ts, (null == ks ? void 0 : ks.initializeLogs) ? {
                  initialize: ss => ks.initializeLogs(ss),
                  replay(ss, Cs) {
                    var ts;
                    return null === (ts = ks.replayConsoleBuffer) || void 0 === ts ? void 0 : ts.call(ks, ss, Cs)
                  }
                } : void 0)
              }))
            };
            ss.error(rC)
          }
        }
      },
      Iq = {
        metrics: class {
          constructor(ss) {
            this._instance = ss, this._logger = ZP("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var ss;
            if (this._disposed) return;
            const Cs = !!(null === (ss = this._instance.config.metrics) || void 0 === ss ? void 0 : ss.network);
            Cs && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (ss => {
              let Cs = !0;
              const ts = () => Cs ? (ss => {
                  var Cs;
                  const ts = null === (Cs = ss.config.metrics) || void 0 === Cs ? void 0 : Cs.network;
                  return !0 === ts ? {} : ts || void 0
                })(ss) : void 0,
                ks = nq(ss, ts),
                os = vq(ss, ts);
              return () => {
                Cs = !1, ks(), os()
              }
            })(this._instance) : !Cs && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var ss;
            const Cs = null === (ss = this._instance) || void 0 === ss || null === (ss = ss.config) || void 0 === ss ? void 0 : ss.metrics;
            var ts;
            return this._core && this._resolvedFrom === Cs || (null === (ts = this._core) || void 0 === ts || ts.reset(), this._resolvedFrom = Cs, this._core = new WP(this._createHost(), function(ss) {
              var Cs, ts, ks, os, Es;
              const Ps = null == ss ? void 0 : ss.resourceAttributes;
              return {
                serviceName: null !== (Cs = null == Ps ? void 0 : Ps["service.name"]) && void 0 !== Cs ? Cs : null == ss ? void 0 : ss.serviceName,
                serviceVersion: null !== (ts = null == Ps ? void 0 : Ps["service.version"]) && void 0 !== ts ? ts : null == ss ? void 0 : ss.serviceVersion,
                environment: null !== (ks = null == Ps ? void 0 : Ps["deployment.environment"]) && void 0 !== ks ? ks : null == ss ? void 0 : ss.environment,
                resourceAttributes: Ps,
                beforeSend: null == ss ? void 0 : ss.beforeSend,
                flushIntervalMs: null !== (os = null == ss ? void 0 : ss.flushIntervalMs) && void 0 !== os ? os : 1e4,
                maxSeriesPerFlush: null !== (Es = null == ss ? void 0 : ss.maxSeriesPerFlush) && void 0 !== Es ? Es : 1e3
              }
            }(Cs), this._logger)), this._core
          }
          count(ss) {
            let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              ts = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(ss, Cs, ts)
          }
          gauge(ss, Cs, ts) {
            this._getCore().gauge(ss, Cs, ts)
          }
          histogram(ss, Cs, ts) {
            this._getCore().histogram(ss, Cs, ts)
          }
          flush(ss) {
            if (!this._core) return Promise.resolve();
            if (ss) {
              const Cs = this._core.drainWindow();
              return Cs && this._sendMetricsBatch(Cs, ss), Promise.resolve()
            }
            return this._core.flush().catch((ss => this._logger.error("PostHog metrics flush failed:", ss)))
          }
          reset() {
            var ss;
            null === (ss = this._core) || void 0 === ss || ss.reset()
          }
          dispose() {
            var ss, Cs;
            this._disposed = !0, null === (ss = this._stopNetworkMetrics) || void 0 === ss || ss.call(this), this._stopNetworkMetrics = void 0, null === (Cs = this._core) || void 0 === Cs || Cs.reset()
          }
          _createHost() {
            const ss = this._instance,
              Cs = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !ss.is_capturing()
              },
              _sendMetricsBatch: ss => Cs._sendMetricsBatch(ss),
              getLibraryId: () => Es.LIB_NAME,
              getLibraryVersion: () => Es.LIB_VERSION
            }
          }
          _sendMetricsBatch(ss, Cs) {
            return new Promise((ts => {
              let ks = !1;
              const os = ss => {
                  ks || (ks = !0, clearTimeout(Es), ts(ss))
                },
                Es = setTimeout((() => os({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(uo(uo({
                method: "POST",
                url: this._metricsUrl(),
                data: ss,
                compression: "best-available",
                batchKey: "metrics"
              }, Cs && {
                transport: Cs
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(ss) {
                  const Cs = ss.statusCode;
                  if (Cs >= 200 && 300 > Cs) os({
                    kind: "ok"
                  });
                  else if (413 === Cs) os({
                    kind: "too-large"
                  });
                  else if (0 !== Cs && 408 !== Cs && 429 !== Cs && 500 > Cs) os({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${Cs}`)
                  });
                  else {
                    var ts;
                    os({
                      kind: "retry-later",
                      error: null !== (ts = ss.error) && void 0 !== ts ? ts : new Error(`metrics request failed with status ${Cs}`)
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
      Yq = {
        webMCP: class {
          constructor(ss) {
            this._instance = ss, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const ss = null == Ct ? void 0 : Ct.modelContext;
            if (!ss || !ut(ss.registerTool)) return;
            const Cs = lq.get(ss);
            if (Cs) return Cs.instances.add(this._instance), void(this._isPatched = !0);
            const ts = {
                instances: new Set([this._instance])
              },
              ks = ss.registerTool,
              os = this;
            zD(ss, "registerTool", (ss => {
              const Cs = ss;
              return function(ss) {
                let ks = ss;
                for (var Es = arguments.length, Ps = new Array(Es > 1 ? Es - 1 : 0), Os = 1; Os < Es; Os++) Ps[Os - 1] = arguments[Os];
                try {
                  ks = os._wrapTool(ss, ts)
                } catch (ts) {
                  return Cs.call(this, ss, ...Ps)
                }
                return Cs.call(this, ks, ...Ps)
              }
            })), ss.registerTool !== ks && (lq.set(ss, ts), this._isPatched = !0)
          }
          _wrapTool(ss, Cs) {
            if (!ss || !ut(ss.execute)) return ss;
            const ts = ss.execute,
              ks = this,
              {
                tool: os,
                injected: Es
              } = function(ss, Cs) {
                const ts = {
                    intent: !1,
                    model: !1
                  },
                  ks = ss.inputSchema;
                if (! function(ss) {
                    return !!lt(ss) || nt(ss) && Object.keys(ss).every((ss => Vq.has(ss) || ss.startsWith("x-"))) && !0 !== ss.additionalProperties && !nt(ss.additionalProperties) && (!ss.type || "object" === ss.type) && (!ss.properties || nt(ss.properties)) && (!ss.required || St(ss.required))
                  }(ks)) return {
                  tool: Bq(ss),
                  injected: ts
                };
                const os = (null == ks ? void 0 : ks.properties) || {},
                  Es = ss => Fq(os, ss) || St(null == ks ? void 0 : ks.required) && ks.required.includes(ss);
                if (ts.intent = Cs.intent && !Es("context"), ts.model = Cs.model && !Es("llm_model"), !ts.intent && !ts.model) return {
                  tool: Bq(ss),
                  injected: ts
                };
                const Ps = uo({}, os),
                  Os = St(null == ks ? void 0 : ks.required) ? [...ks.required] : [];
                return ts.intent && (Ps.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, Os.includes("context") || Os.push("context")), ts.model && (Ps.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, Os.includes("llm_model") || Os.push("llm_model")), {
                  tool: Bq(ss, uo(uo({}, ks), {}, {
                    type: (null == ks ? void 0 : ks.type) || "object",
                    properties: Ps,
                    required: Os
                  })),
                  injected: ts
                }
              }(ss, function(ss) {
                const Cs = {
                  intent: !1,
                  model: !1
                };
                for (const ts of ss.instances) {
                  const ss = aq(ts.config.capture_webmcp);
                  Cs.intent || (Cs.intent = !0 === (null == ss ? void 0 : ss.intent)), Cs.model || (Cs.model = !0 === (null == ss ? void 0 : ss.model))
                }
                return Cs
              }(Cs));
            return Object.defineProperty(os, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var Ps = arguments.length, Os = new Array(Ps), zs = 0; zs < Ps; zs++) Os[zs] = arguments[zs];
                const hs = new Date,
                  ps = function(ss, Cs) {
                    if (!nt(ss)) return {};
                    try {
                      const ts = Cs.intent ? bq(ss.context, 2048, !0) : void 0,
                        ks = Cs.model ? bq(ss.llm_model, 256) : void 0;
                      return uo(uo({}, ts && "{}" !== ts ? {
                        intent: ts
                      } : {}), ks && "unknown" !== ks.toLowerCase() ? {
                        model: ks
                      } : {})
                    } catch (ss) {
                      return {}
                    }
                  }(Os[0], Es),
                  xs = function(ss, Cs) {
                    const ts = ss[0];
                    if (!nt(ts)) return ss;
                    try {
                      const ks = Cs.intent && Fq(ts, "context"),
                        os = Cs.model && Fq(ts, "llm_model");
                      if (!ks && !os) return ss;
                      const Es = uo({}, ts);
                      return ks && delete Es.context, os && delete Es.llm_model, [Es, ...ss.slice(1)]
                    } catch (Cs) {
                      return ss
                    }
                  }(Os, Es);
                let Ds;
                try {
                  Ds = ts.apply(this === os ? ss : this, xs)
                } catch (ss) {
                  throw ks._captureToolCall(Cs, os, hs, !0, ps), ss
                }
                return (qs = Ds) && "function" == typeof qs.then ? Promise.resolve(Ds).then((ss => (ks._captureToolCall(Cs, os, hs, cq(ss), ps), ss)), (ss => {
                  throw ks._captureToolCall(Cs, os, hs, !0, ps), ss
                })) : (ks._captureToolCall(Cs, os, hs, cq(Ds), ps), Ds);
                var qs
              }
            }), os
          }
          _captureToolCall(ss, Cs, ts, ks, os) {
            const Es = Date.now() - ts.getTime();
            for (const Ps of ss.instances) {
              const Os = aq(Ps.config.capture_webmcp);
              if (Os) try {
                Ps.capture("$mcp_tool_call", uo(uo({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: Cs.name,
                  $mcp_resource_name: Cs.name,
                  $mcp_tool_description: Cs.description,
                  $mcp_server_name: null == tt ? void 0 : tt.hostname,
                  $mcp_duration_ms: Es,
                  $mcp_is_error: ks
                }, Os.intent && os.intent ? {
                  $mcp_intent: os.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), Os.model && os.model ? {
                  $mcp_llm_model: os.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: ts
                })
              } catch (ss) {
                continue
              }
            }
          }
        }
      };
    Nx.__defaultExtensionClasses = uo({}, uo(uo(uo(uo(uo(uo(uo(uo(uo(uo(uo(uo(uo(uo({}, Kq), Rq), Lq), gq), Uq), yq), iq), Wq), rq), Zq), Qq), Jq), Iq), Yq));
    const dq = function() {
      Es.SDK_DIST_CHANNEL = "npm";
      const ss = Fx[Qx] = new Nx;
      return function() {
        function ss() {
          ss.done || (ss.done = !0, Zp = !1, JP(Fx, (function(ss) {
            ss._dom_loaded()
          })))
        }(null == Ct ? void 0 : Ct.addEventListener) ? "complete" === Ct.readyState ? ss() : sO(Ct, "DOMContentLoaded", ss, {
          capture: !1
        }): mC && rP.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), ss
    }()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);