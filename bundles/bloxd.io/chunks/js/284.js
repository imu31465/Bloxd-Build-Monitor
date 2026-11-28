export const id = 284;
export const ids = [284];
export const modules = {
  41356: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => rQ,
      g: () => Ep
    });
    const dt = "0.9.4",
      qt = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: dt
      };
    var Kt = qt;
    const Wt = "$early_access_features",
      Dt = "$active_feature_flags",
      Qt = "$feature_flag_details",
      Ct = "$feature_flag_errors",
      Jt = "$feature_flag_evaluated_at",
      Vt = "$feature_flag_request_id",
      pt = "$minimal_flag_called_events",
      It = "$enabled_feature_flags",
      Tt = "$stored_group_properties",
      nt = "$stored_person_properties",
      ot = "$flag_call_reported",
      rt = "$flag_call_reported_session_id",
      it = "$feature_flag_payloads",
      Rt = "$override_feature_flags",
      zt = "$override_feature_flag_payloads",
      lt = "visibilitychange",
      Bt = "$people_distinct_id",
      Yt = "distinct_id",
      Nt = "$device_id",
      vt = "$device_model",
      Ot = "__alias",
      St = "__cmpns",
      Mt = "$fbc",
      Ht = "$fbc_persistence",
      ct = "$fbp",
      st = "$fbp_persistence",
      mt = "__timers",
      et = "$autocapture_disabled_server_side",
      Ut = "$heatmaps_enabled_server_side",
      Gt = "$exception_capture_enabled_server_side",
      xt = "$error_tracking_suppression_rules",
      ht = "$error_tracking_capture_extension_exceptions",
      Zt = "$web_vitals_enabled_server_side",
      Pt = "$dead_clicks_enabled_server_side",
      ut = "$product_tours_enabled_server_side",
      gt = "$logs_capture_enabled_server_side",
      Xt = "$web_vitals_allowed_metrics",
      Et = "$session_recording_remote_config",
      Ft = "$session_recording_enabled_server_side",
      yt = "$replay_sample_rate",
      Lt = "$replay_override_sampling",
      kt = "$replay_override_linked_flag",
      ft = "$replay_override_url_trigger",
      wt = "$replay_override_event_trigger",
      At = "$sesid",
      tj = "$session_is_sampled",
      jj = "$session_past_minimum_duration",
      bj = "$session_recording_url_trigger_activated_session",
      dj = "$session_recording_event_trigger_activated_session",
      qj = "$debug_first_full_snapshot_timestamp",
      Kj = "$sess_rec_flush_size",
      Wj = "$groups",
      Dj = "$surveys",
      aj = "$surveys_loaded_at",
      Qj = "$surveys_activated",
      Cj = "$surveys_activated_session",
      Jj = "$surveys_activated_timestamps",
      Vj = "ph_product_tours",
      pj = "$product_tours_activated",
      Ij = "$product_tours_activated_session",
      Tj = "$conversations_widget_session_id",
      nj = "$conversations_ticket_id",
      oj = "$conversations_widget_state",
      rj = "$conversations_user_traits",
      ij = "$user_state",
      Rj = "$client_session_props",
      zj = "$capture_rate_limit",
      lj = "$initial_campaign_params",
      Bj = "$initial_referrer_info",
      Yj = "$initial_person_info",
      Nj = "$epp",
      vj = "$posthog_cookieless",
      Oj = "$cookieless_mode",
      Sj = "$sdk_debug_extensions_init_method",
      Mj = "$sdk_debug_extensions_init_time_ms",
      Hj = "$sdk_debug_recording_script_not_loaded",
      cj = "$sdk_debug_replay_stale_config",
      sj = "$sdk_debug_replay_event_trigger_status",
      mj = "$sdk_debug_replay_linked_flag_trigger_status",
      ej = "$sdk_debug_replay_matched_recording_trigger_groups",
      Uj = "$sdk_debug_replay_pending_trigger_conditions",
      Gj = "$sdk_debug_replay_remote_trigger_matching_config",
      xj = "$sdk_debug_replay_trigger_groups_count",
      hj = "$sdk_debug_replay_url_trigger_status",
      Zj = "$session_recording_start_reason",
      Pj = "PostHog loadExternalDependency extension not found.",
      uj = "anonymous",
      gj = "identified",
      Xj = "identified_only",
      Ej = "beforeunload",
      Fj = "$pageview",
      yj = "$pageleave",
      Lj = "$identify",
      kj = "$groupidentify",
      fj = "u" > typeof window ? window : void 0,
      wj = "u" > typeof globalThis ? globalThis : fj,
      Aj = null == wj ? void 0 : wj.navigator,
      tb = null == wj ? void 0 : wj.document,
      jb = null == wj ? void 0 : wj.location,
      bb = null == wj ? void 0 : wj.fetch,
      db = (null == wj ? void 0 : wj.XMLHttpRequest) && "withCredentials" in new wj.XMLHttpRequest ? wj.XMLHttpRequest : void 0,
      qb = null == wj ? void 0 : wj.AbortController,
      Kb = null == wj ? void 0 : wj.CompressionStream,
      Wb = null == Aj ? void 0 : Aj.userAgent,
      Db = "undefined" != typeof globalThis ? globalThis : fj;
    Db && "undefined" == typeof self && (Db.self = Db), Db && "undefined" == typeof File && (Db.File = function() {});
    const ab = null != fj ? fj : {};
    var Qb = function(tt) {
        return tt.AnonymousId = "anonymous_id", tt.DistinctId = "distinct_id", tt.Props = "props", tt.EnablePersonProcessing = "enable_person_processing", tt.PersonMode = "person_mode", tt.FeatureFlagDetails = "feature_flag_details", tt.FeatureFlags = "feature_flags", tt.FeatureFlagPayloads = "feature_flag_payloads", tt.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", tt.BootstrapFeatureFlags = "bootstrap_feature_flags", tt.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", tt.OverrideFeatureFlags = "override_feature_flags", tt.Queue = "queue", tt.AiQueue = "ai_queue", tt.AiCaptureQueue = "ai_capture_queue", tt.LogsQueue = "logs_queue", tt.OptedOut = "opted_out", tt.SessionId = "session_id", tt.SessionStartTimestamp = "session_start_timestamp", tt.SessionLastTimestamp = "session_timestamp", tt.PersonProperties = "person_properties", tt.GroupProperties = "group_properties", tt.InstalledAppBuild = "installed_app_build", tt.InstalledAppVersion = "installed_app_version", tt.SessionReplay = "session_replay", tt.PushRegistered = "push_registered", tt.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", tt.SurveyLastSeenDate = "survey_last_seen_date", tt.SurveysInProgress = "surveys_in_progress", tt.SurveysSeen = "surveys_seen", tt.Surveys = "surveys", tt.RemoteConfig = "remote_config", tt.FlagsEndpointWasHit = "flags_endpoint_was_hit", tt.DeviceId = "device_id", tt
      }({}),
      Cb = function(tt) {
        return tt.GZipJS = "gzip-js", tt.Base64 = "base64", tt
      }({});
    const Jb = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      Vb = ["token"];

    function pb(tt, jt) {
      return -1 !== tt.indexOf(jt)
    }
    const Ib = function(tt) {
        return tt.trim()
      },
      Tb = function(tt) {
        return tt.replace(/^\$/, "")
      };

    function nb(tt) {
      var jt;
      const bt = [];
      return null !== (jt = JSON.stringify(tt, (function(tt, jt) {
        if ("bigint" == typeof jt) return jt.toString();
        if ("function" != typeof jt && "symbol" != typeof jt) {
          if (jt instanceof Error) return {
            name: jt.name,
            message: jt.message,
            stack: jt.stack
          };
          if (jt && "object" == typeof jt) {
            for (; bt.length > 0 && bt[bt.length - 1] !== this;) bt.pop();
            if (bt.includes(jt)) return "[Circular]";
            bt.push(jt)
          }
          return jt
        }
      }))) && void 0 !== jt ? jt : "null"
    }
    const ob = Object.prototype,
      rb = ob.hasOwnProperty,
      ib = ob.toString,
      Rb = Array.isArray || function(tt) {
        return "[object Array]" === ib.call(tt)
      },
      zb = tt => "function" == typeof tt,
      lb = tt => tt === Object(tt) && !Rb(tt),
      Bb = tt => {
        if (lb(tt)) {
          for (const jt in tt)
            if (rb.call(tt, jt)) return !1;
          return !0
        }
        return !1
      },
      Yb = tt => void 0 === tt,
      Nb = tt => "[object String]" == ib.call(tt),
      vb = tt => Nb(tt) && 0 === tt.trim().length,
      Ob = tt => null === tt,
      Sb = tt => Yb(tt) || Ob(tt),
      Mb = tt => "[object Number]" == ib.call(tt) && tt == tt,
      Hb = tt => Mb(tt) && tt > 0,
      cb = tt => "[object Boolean]" === ib.call(tt),
      sb = tt => pb(Jb, tt),
      mb = tt => pb(Vb, tt);

    function eb(tt) {
      return null === tt || "object" != typeof tt
    }

    function Ub(tt, jt) {
      return {}.toString.call(tt) === `[object ${jt}]`
    }

    function Gb(tt) {
      switch ({}.toString.call(tt)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return hb(tt, Error)
      }
    }

    function xb(tt) {
      return "u" > typeof Event && hb(tt, Event)
    }

    function hb(tt, jt) {
      try {
        return tt instanceof jt
      } catch (tt) {
        return !1
      }
    }
    const Zb = [!0, "true", 1, "1", "yes"],
      Pb = tt => pb(Zb, tt),
      ub = [!1, "false", 0, "0", "no"];

    function gb(tt, jt, bt, dt, qt, Kt, Wt) {
      try {
        var Dt = tt[Kt](Wt),
          Qt = Dt.value
      } catch (tt) {
        return void bt(tt)
      }
      Dt.done ? jt(Qt) : Promise.resolve(Qt).then(dt, qt)
    }

    function Xb(tt) {
      return function() {
        var jt = this,
          bt = arguments;
        return new Promise((function(dt, qt) {
          var Kt = tt.apply(jt, bt);

          function Wt(tt) {
            gb(Kt, dt, qt, Wt, Dt, "next", tt)
          }

          function Dt(tt) {
            gb(Kt, dt, qt, Wt, Dt, "throw", tt)
          }
          Wt(void 0)
        }))
      }
    }
    const Eb = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      Fb = new Map,
      yb = function(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!tt) return !1;
        const bt = function(tt, jt) {
            let bt = "";
            for (let dt = 0; jt.length > dt; dt++) {
              const tt = jt[dt];
              bt += tt.length + ":" + tt
            }
            return tt.length + ":" + tt + "|" + jt.length + ":" + bt
          }(tt, jt),
          dt = Fb.get(bt);
        if (void 0 !== dt) return dt;
        const qt = tt.toLowerCase(),
          Kt = Eb.concat(jt).some((tt => -1 !== qt.indexOf(tt.toLowerCase())));
        return 256 > Fb.size || Fb.clear(), Fb.set(bt, Kt), Kt
      };

    function Lb(tt, jt, bt, dt, qt) {
      return jt > bt && (dt.warn("min cannot be greater than max."), jt = bt), Mb(tt) ? tt > bt ? (dt.warn(" cannot be  greater than max: " + bt + ". Using max value instead."), bt) : jt > tt ? (dt.warn(" cannot be less than min: " + jt + ". Using min value instead."), jt) : tt : (dt.warn(" must be a number. using max or fallback. max: " + bt + ", fallback: " + qt), Lb(null != qt ? qt : bt, jt, bt, dt))
    }
    var kb = class {
      constructor(tt) {
        this._buckets = {}, this._onBucketRateLimited = tt._onBucketRateLimited, this._bucketSize = Lb(tt.bucketSize, 0, 100, tt._logger), this._refillRate = Lb(tt.refillRate, 0, this._bucketSize, tt._logger), this._refillInterval = Lb(tt.refillInterval, 0, 864e5, tt._logger)
      }
      _applyRefill(tt, jt) {
        const bt = Math.floor((jt - tt.lastAccess) / this._refillInterval);
        bt > 0 && (tt.tokens = Math.min(tt.tokens + bt * this._refillRate, this._bucketSize), tt.lastAccess = tt.lastAccess + bt * this._refillInterval)
      }
      consumeRateLimit(tt) {
        var jt;
        const bt = Date.now(),
          dt = String(tt);
        let qt = this._buckets[dt];
        return qt ? this._applyRefill(qt, bt) : (qt = {
          tokens: this._bucketSize,
          lastAccess: bt
        }, this._buckets[dt] = qt), 0 === qt.tokens || (qt.tokens--, 0 === qt.tokens && (null === (jt = this._onBucketRateLimited) || void 0 === jt || jt.call(this, tt)), 0 === qt.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const fb = "Mobile",
      wb = "Android",
      Ab = "Tablet",
      td = "Android Tablet",
      jd = "iPad",
      bd = "Apple Watch",
      dd = "Safari",
      qd = "BlackBerry",
      Kd = "Samsung Internet",
      Wd = "Chrome",
      Dd = "Chrome iOS",
      Qd = "Internet Explorer",
      Cd = "Internet Explorer Mobile",
      Jd = "Opera",
      Vd = "Microsoft Edge",
      pd = "Firefox",
      Id = "Firefox iOS",
      Td = "Nintendo",
      nd = "PlayStation",
      od = "Xbox",
      rd = "Android Mobile",
      Rd = "Mobile Safari",
      zd = "Windows",
      ld = "Windows Phone",
      Bd = "Nokia",
      Yd = "Ouya",
      Nd = "Generic " + fb.toLowerCase(),
      vd = "Generic " + Ab.toLowerCase(),
      Od = "Konqueror",
      Sd = "Oculus Browser",
      Md = "Vivaldi",
      Hd = "Yandex",
      cd = "Whale",
      sd = "DuckDuckGo",
      md = "Pale Moon",
      ed = "Waterfox",
      Ud = "Brave",
      Gd = "Claude",
      xd = "Codex",
      hd = "ChatGPT",
      Zd = "Google Search App",
      Pd = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      ud = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      gd = new RegExp(od, "i"),
      Xd = new RegExp("PlayStation \\w+", "i"),
      Ed = new RegExp("Nintendo \\w+", "i"),
      Fd = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      yd = {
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
      Ld = function(tt, jt, bt, dt) {
        jt = jt || "";
        const qt = function(tt) {
          return (null == tt ? void 0 : tt.brave) ? Ud : null
        }(bt);
        return qt || ((null == dt ? void 0 : dt.detectGoogleSearchApp) && pb(tt, "GSA/") ? Zd : pb(tt, " OPR/") && pb(tt, "Mini") ? "Opera Mini" : pb(tt, " OPR/") ? Jd : Fd.test(tt) ? qd : pb(tt, "IEMobile") || pb(tt, "WPDesktop") ? Cd : pb(tt, "OculusBrowser") ? Sd : pb(tt, "SamsungBrowser") ? Kd : pb(tt, "Edge") || pb(tt, "Edg/") ? Vd : pb(tt, "Vivaldi/") ? Md : pb(tt, "YaBrowser/") ? Hd : pb(tt, "Whale/") ? cd : pb(tt, "DuckDuckGo/") || pb(tt, "Ddg/") ? sd : pb(tt, "Claude/") ? Gd : pb(tt, "Codex/") ? xd : pb(tt, "ChatGPT/") ? hd : pb(tt, "FBIOS") ? "Facebook Mobile" : pb(tt, "UCWEB") || pb(tt, "UCBrowser") ? "UC Browser" : pb(tt, "CriOS") ? Dd : pb(tt, "CrMo") || pb(tt, Wd) ? Wd : pb(tt, wb) && pb(tt, dd) ? rd : pb(tt, "FxiOS") ? Id : pb(tt.toLowerCase(), Od.toLowerCase()) ? Od : pb(tt, "Brave/") ? Ud : ((tt, jt) => jt && pb(jt, "Apple") || function(tt) {
          return pb(tt, dd) && !pb(tt, Wd) && !pb(tt, wb)
        }(tt))(tt, jt) ? pb(tt, fb) ? Rd : dd : pb(tt, "PaleMoon/") ? md : pb(tt, "Waterfox/") ? ed : pb(tt, pd) ? pd : pb(tt, "MSIE") || pb(tt, "Trident/") ? Qd : pb(tt, "Gecko") ? pd : "")
      },
      kd = {
        [Cd]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [Vd]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [Wd]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [Dd]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [dd]: [Pd],
        [Rd]: [Pd],
        [Jd]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [pd]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [Id]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [Od]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [qd]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), Pd],
        [rd]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [Kd]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [Sd]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [Md]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [Hd]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [cd]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [Ud]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [Gd]: [ud],
        [xd]: [ud],
        [hd]: [ud],
        [sd]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [md]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [ed]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [Zd]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [Qd]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      fd = function(tt, jt, bt, dt) {
        const qt = Ld(tt, jt, bt, dt),
          Kt = kd[qt];
        if (Yb(Kt)) return null;
        for (let Wt = 0; Kt.length > Wt; Wt++) {
          const jt = tt.match(Kt[Wt]);
          if (jt) return parseFloat(jt[jt.length - 2])
        }
        return null
      },
      wd = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), tt => [od, tt && tt[1] || ""]],
        [new RegExp(Td, "i"), [Td, ""]],
        [new RegExp(nd, "i"), [nd, ""]],
        [Fd, [qd, ""]],
        [new RegExp(zd, "i"), (tt, jt) => {
          if (/Phone/.test(jt) || /WPDesktop/.test(jt)) return [ld, ""];
          if (new RegExp(fb).test(jt) && !/IEMobile\b/.test(jt)) return ["Windows Mobile", ""];
          const bt = /Windows NT ([0-9.]+)/i.exec(jt);
          if (bt && bt[1]) {
            let tt = yd[bt[1]] || "";
            return /arm/i.test(jt) && (tt = "RT"), [zd, tt]
          }
          return [zd, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, tt => tt && tt[3] ? ["iOS", [tt[3], tt[4], tt[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, tt => {
          let jt = "";
          return tt && tt.length >= 3 && (jt = Yb(tt[2]) ? tt[3] : tt[2]), ["watchOS", jt]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), tt => tt && tt[2] ? [wb, [tt[2], tt[3], tt[4] || "0"].join(".")] : [wb, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, tt => {
          const jt = ["Mac OS X", ""];
          return tt && tt[1] && (jt[1] = [tt[1], tt[2], tt[3] || "0"].join(".")), jt
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      Ad = function(tt) {
        for (let jt = 0; wd.length > jt; jt++) {
          const [bt, dt] = wd[jt], qt = bt.exec(tt), Kt = qt && (zb(dt) ? dt(qt, tt) : dt);
          if (Kt) return Kt
        }
        return ["", ""]
      },
      tq = function(tt) {
        return Ed.test(tt) ? Td : Xd.test(tt) ? nd : gd.test(tt) ? od : new RegExp(Yd, "i").test(tt) ? Yd : new RegExp("(Windows Phone|WPDesktop)", "i").test(tt) ? ld : /iPad/.test(tt) ? jd : /iPod/.test(tt) ? "iPod Touch" : /iPhone/.test(tt) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(tt) ? bd : Fd.test(tt) ? qd : /(kobo)\s(ereader|touch)/i.test(tt) ? "Kobo" : new RegExp(Bd, "i").test(tt) ? Bd : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(tt) || /(kf[a-z]+)( bui|\)).+silk\//i.test(tt) ? "Kindle Fire" : /(Android|ZTE)/i.test(tt) ? new RegExp(fb).test(tt) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(tt) || /pixel[\daxl ]{1,6}/i.test(tt) && !/pixel c/i.test(tt) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(tt) || /lmy47v/i.test(tt) && !/QTAQZ3/i.test(tt) ? wb : td : new RegExp("(pda|Mobile)", "i").test(tt) ? Nd : new RegExp(Ab, "i").test(tt) && !new RegExp("Tablet pc", "i").test(tt) ? vd : ""
      },
      jq = function(tt, jt) {
        var bt;
        const dt = tq(tt);
        return dt === jd || dt === td || "Kobo" === dt || "Kindle Fire" === dt || dt === vd ? Ab : dt === Td || dt === od || dt === nd || dt === Yd ? "Console" : dt === bd ? "Wearable" : dt ? fb : "Android" === (null == jt ? void 0 : jt.userAgentDataPlatform) && (null !== (bt = null == jt ? void 0 : jt.maxTouchPoints) && void 0 !== bt ? bt : 0) > 0 ? 600 > Math.min(null !== (qt = null == jt ? void 0 : jt.screenWidth) && void 0 !== qt ? qt : 0, null !== (Kt = null == jt ? void 0 : jt.screenHeight) && void 0 !== Kt ? Kt : 0) / (null !== (Wt = null == jt ? void 0 : jt.devicePixelRatio) && void 0 !== Wt ? Wt : 1) ? fb : Ab : "Desktop";
        var qt, Kt, Wt
      },
      bq = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      dq = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", bq],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", bq],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", bq],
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
      qq = "[Truncated]",
      Kq = "[Unserializable]";

    function Wq(tt) {
      let jt = "";
      for (let bt = 0; tt.length > bt; bt++) {
        const dt = tt.charCodeAt(bt);
        if (55296 > dt || dt > 56319) jt += 56320 > dt || dt > 57343 ? tt[bt] : "\ufffd";
        else {
          const dt = tt.charCodeAt(bt + 1);
          56320 > dt || dt > 57343 ? jt += "\ufffd" : (jt += tt[bt] + tt[bt + 1], bt++)
        }
      }
      return jt
    }

    function Dq(tt, jt) {
      if (!jt) return tt;
      let bt = [];
      try {
        bt = Object.keys(jt)
      } catch (tt) {
        bt = []
      }
      for (const dt of bt) {
        let bt;
        try {
          bt = jt[dt]
        } catch (tt) {
          bt = Kq
        }
        Object.defineProperty(tt, dt, {
          value: bt,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return tt
    }
    Date, Date;
    const aq = 3e5;
    var Qq = class {
      record(tt) {
        if ("too-large" === tt.kind) return;
        if ("retry-later" !== tt.kind) return void this.reset();
        if (!tt.retryAfterMs) return;
        const jt = this.isOpen(),
          bt = Date.now(),
          dt = Math.min(tt.retryAfterMs, aq);
        if (!jt) return this._installedAt = bt, void(this._until = bt + dt);
        this._until = Math.max(this._until, Math.min(bt + dt, this._installedAt + aq))
      }
      remainingMs() {
        const tt = Date.now();
        if (this._installedAt - 5e3 > tt) return this.reset(), 0;
        const jt = Math.min(aq, Math.max(0, this._until - tt));
        return 0 === jt && this.reset(), jt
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
    const Cq = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function Jq(tt, jt) {
      return "string" == typeof(bt = tt) && Cq.test(bt) ? tt : jt();
      var bt
    }

    function Vq(tt, jt) {
      const bt = new Error(jt);
      try {
        Object.defineProperty(bt, "name", {
          value: tt,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (tt) {}
      return bt
    }

    function pq(tt) {
      return tt ? tt.split("#")[0] : tt
    }

    function Iq(tt) {
      try {
        return tt()
      } catch (tt) {
        return
      }
    }

    function Tq(tt, jt) {
      const bt = setTimeout(tt, jt);
      return null != bt && bt.unref && (null == bt || bt.unref()), bt
    }

    function nq(tt, jt, bt) {
      return oq.apply(this, arguments)
    }

    function oq() {
      return (oq = Xb((function*(tt, jt, bt) {
        let dt;
        try {
          return yield Promise.race([tt, new Promise(((tt, qt) => {
            dt = Tq((() => {
              try {
                null == bt || bt(), tt()
              } catch (tt) {
                qt(tt)
              }
            }), jt)
          }))])
        } finally {
          clearTimeout(dt)
        }
      }))).apply(this, arguments)
    }

    function rq(tt) {
      return rq = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, rq(tt)
    }

    function iq(tt, jt, bt) {
      return (jt = function(tt) {
        var jt = function(tt) {
          if ("object" != rq(tt) || !tt) return tt;
          var jt = tt[Symbol.toPrimitive];
          if (void 0 !== jt) {
            var bt = jt.call(tt, "string");
            if ("object" != rq(bt)) return bt;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(tt)
        }(tt);
        return "symbol" == rq(jt) ? jt : jt + ""
      }(jt)) in tt ? Object.defineProperty(tt, jt, {
        value: bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[jt] = bt, tt
    }

    function Rq(tt, jt) {
      var bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var dt = Object.getOwnPropertySymbols(tt);
        jt && (dt = dt.filter((function(jt) {
          return Object.getOwnPropertyDescriptor(tt, jt).enumerable
        }))), bt.push.apply(bt, dt)
      }
      return bt
    }

    function zq(tt) {
      for (var jt = 1; arguments.length > jt; jt++) {
        var bt = null != arguments[jt] ? arguments[jt] : {};
        jt % 2 ? Rq(Object(bt), !0).forEach((function(jt) {
          iq(tt, jt, bt[jt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(bt)) : Rq(Object(bt)).forEach((function(jt) {
          Object.defineProperty(tt, jt, Object.getOwnPropertyDescriptor(bt, jt))
        }))
      }
      return tt
    }
    let lq, Bq, Yq, Nq;

    function vq(tt) {
      var jt;
      const bt = globalThis._posthogChunkIds,
        dt = globalThis._debugIds;
      if (!bt && !dt) return;
      const qt = bt ? Object.keys(bt) : [],
        Kt = dt ? Object.keys(dt) : [];
      if (Nq && Oq(bt, qt, Bq) && Oq(dt, Kt, Yq)) return Nq;
      Bq = bt ? zq({}, bt) : void 0, Yq = dt ? zq({}, dt) : void 0, Nq = {}, null !== (jt = lq) && void 0 !== jt || (lq = {});
      const Wt = (jt, bt) => {
        for (const qt of jt) {
          const jt = bt[qt];
          if (!jt) continue;
          const Kt = null == lq ? void 0 : lq[qt];
          if (Kt) {
            Nq[Kt] = jt;
            continue
          }
          const Wt = tt(qt);
          for (let tt = Wt.length - 1; tt >= 0; tt--) {
            var dt;
            const bt = null === (dt = Wt[tt]) || void 0 === dt ? void 0 : dt.filename;
            if (bt) {
              Nq[bt] = jt, lq[qt] = bt;
              break
            }
          }
        }
      };
      return dt && Wt(Kt, dt), bt && Wt(qt, bt), Nq
    }

    function Oq(tt, jt, bt) {
      return tt && bt ? jt.length === Object.keys(bt).length && jt.every((jt => tt[jt] === bt[jt])) : tt === bt
    }
    var Sq = class {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = tt, this.stackParser = jt, this.modifiers = bt
      }
      buildFromUnknown(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const bt = jt && jt.mechanism || {
            handled: !0,
            type: "generic"
          },
          dt = this.buildCoercingContext(bt, jt, 0).apply(tt),
          qt = this.buildParsingContext(jt),
          Kt = this.parseStacktrace(dt, qt);
        return {
          $exception_list: this.convertToExceptionList(Kt, bt),
          $exception_level: "error"
        }
      }
      modifyFrames(tt) {
        var jt = this;
        return Xb((function*() {
          for (const bt of tt) bt.stacktrace && bt.stacktrace.frames && Rb(bt.stacktrace.frames) && (bt.stacktrace.frames = yield jt.applyModifiers(bt.stacktrace.frames));
          return tt
        }))()
      }
      coerceFallback(tt) {
        var jt;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (jt = tt.syntheticException) || void 0 === jt ? void 0 : jt.stack,
          synthetic: !0
        }
      }
      parseStacktrace(tt, jt) {
        var bt;
        let dt, qt;
        if (null != tt.cause && (dt = this.parseStacktrace(tt.cause, jt)), "" != tt.stack && null != tt.stack) try {
          qt = this.applyChunkIds(this.stackParser(tt.stack, tt.synthetic ? jt.skipFirstLines : 0), jt.chunkIdMap)
        } catch (tt) {}
        return zq(zq({}, tt), {}, {
          cause: dt,
          stack: qt,
          errors: null === (bt = tt.errors) || void 0 === bt ? void 0 : bt.map((tt => this.parseStacktrace(tt, jt)))
        })
      }
      applyChunkIds(tt, jt) {
        return tt.map((tt => (tt.filename && jt && (tt.chunk_id = jt[tt.filename]), tt)))
      }
      applyCoercers(tt, jt) {
        for (const bt of this.coercers)
          if (bt.match(tt)) return bt.coerce(tt, jt);
        return this.coerceFallback(jt)
      }
      applyModifiers(tt) {
        var jt = this;
        return Xb((function*() {
          let bt = tt;
          for (const tt of jt.modifiers) bt = yield tt(bt);
          return bt
        }))()
      }
      convertToExceptionList(tt, jt) {
        const bt = [],
          dt = (tt, qt, Kt) => {
            var Wt;
            const Dt = bt.length,
              Qt = void 0 === qt ? zq(zq({
                type: "string" == typeof jt.type && jt.type.length > 0 ? jt.type : "generic"
              }, "boolean" == typeof jt.handled ? {
                handled: jt.handled
              } : void 0 === jt.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof jt.synthetic ? jt.synthetic : tt.synthetic,
                exception_id: Dt
              }) : {
                type: "chained",
                source: Kt,
                synthetic: tt.synthetic,
                exception_id: Dt,
                parent_id: qt
              },
              Ct = {
                type: tt.type,
                value: tt.value,
                mechanism: Qt
              };
            tt.stack && (Ct.stacktrace = {
              type: "raw",
              frames: tt.stack
            }), bt.push(Ct), tt.cause && dt(tt.cause, Dt, "cause");
            for (const jt of null !== (Wt = tt.errors) && void 0 !== Wt ? Wt : []) dt(jt, Dt, "member")
          };
        return dt(tt), bt
      }
      buildParsingContext(tt) {
        var jt;
        return {
          chunkIdMap: vq(this.stackParser),
          skipFirstLines: null !== (jt = tt.skipFirstLines) && void 0 !== jt ? jt : 1
        }
      }
      getAggregateErrors(tt) {
        try {
          if (Gb(tt)) {
            let bt = Object.getPrototypeOf(tt);
            for (let dt = 0; bt && 100 > dt; dt++) {
              var jt;
              const dt = null === (jt = Object.getOwnPropertyDescriptor(bt, "constructor")) || void 0 === jt ? void 0 : jt.value;
              if ("function" == typeof dt && "AggregateError" === dt.name) {
                const jt = tt.errors;
                return Rb(jt) ? jt : void 0
              }
              bt = Object.getPrototypeOf(bt)
            }
          }
        } catch (tt) {}
      }
      buildCoercingContext(tt, jt) {
        var bt = this;
        let dt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          qt = 0,
          Kt = 0,
          Wt = !1;
        const Dt = new Set,
          Qt = [],
          Ct = {},
          Jt = function(tt, jt) {
            let dt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Jt = Vt(jt, dt),
              pt = Jt.apply;
            if (Jt.apply = jt => {
                Qt.push(tt);
                try {
                  return pt(jt)
                } finally {
                  Qt.pop()
                }
              }, dt > 4 || dt > 0 && -1 !== Qt.indexOf(tt)) return bt.coerceFallback(Jt);
            const It = "object" == typeof tt && null !== tt || "function" == typeof tt;
            if (0 === dt && qt >= 50 || It && Dt.has(tt)) return;
            It && Dt.add(tt), 0 === dt && qt++;
            const Tt = bt.getAggregateErrors(tt);
            let nt, ot;
            Wt || (Wt = !!Tt);
            try {
              if (nt = bt.applyCoercers(tt, Jt), !nt) throw Ct
            } catch (tt) {
              if (tt === Ct) return void(0 === dt && qt--);
              if (!Wt) throw tt;
              nt = bt.coerceFallback(Jt)
            }
            if (!Tt || qt >= 50) return nt;
            try {
              ot = Tt.length
            } catch (tt) {
              return nt
            }
            if (!Number.isInteger(ot) || 0 > ot || ot > 4294967295) return nt;
            const rt = [];
            for (let Wt = 0; 50 > qt && 1e3 > Kt && ot > Wt; Wt++) {
              let dt;
              Kt++;
              try {
                dt = Jt.next(Tt[Wt])
              } catch (tt) {
                qt++, dt = bt.coerceFallback(Vt(jt + 1))
              }
              dt && rt.push(dt)
            }
            return zq(zq({}, nt), {}, {
              errors: rt
            })
          },
          Vt = function(bt) {
            let dt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return zq(zq({}, jt), {}, {
              syntheticException: 0 == bt ? jt.syntheticException : void 0,
              mechanism: 0 == bt ? tt : {},
              apply(tt) {
                const jt = Jt(tt, bt, dt + 1);
                if (!jt) throw Ct;
                return jt
              },
              next: tt => Jt(tt, bt + 1)
            })
          },
          pt = Vt(dt);
        return zq(zq({}, pt), {}, {
          apply: tt => {
            var jt;
            return null !== (jt = Jt(tt, dt)) && void 0 !== jt ? jt : this.coerceFallback(pt)
          }
        })
      }
    };
    const Mq = /^([a-z][a-z0-9.+-]+):/i,
      Hq = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function cq(tt) {
      if (!tt || "<anonymous>" === tt) return !1;
      const jt = Mq.exec(tt);
      return !jt || Hq.includes(jt[1].toLowerCase())
    }

    function sq(tt, jt, bt, dt, qt) {
      const Kt = {
        platform: tt,
        filename: jt,
        function: "<anonymous>" === bt ? "?" : bt,
        in_app: cq(jt)
      };
      return Yb(dt) || (Kt.lineno = dt), Yb(qt) || (Kt.colno = qt), Kt
    }
    const mq = (tt, jt) => {
        const bt = -1 !== tt.indexOf("safari-extension"),
          dt = -1 !== tt.indexOf("safari-web-extension");
        return bt || dt ? [-1 !== tt.indexOf("@") ? tt.split("@")[0] : "?", bt ? `safari-extension:${jt}` : `safari-web-extension:${jt}`] : [tt, jt]
      },
      eq = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      Uq = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Gq = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      xq = (tt, jt) => {
        const bt = eq.exec(tt);
        if (bt) {
          const [, tt, dt, qt] = bt;
          return sq(jt, tt, "?", +dt, +qt)
        }
        const dt = Uq.exec(tt);
        if (dt) {
          if (dt[2] && 0 === dt[2].indexOf("eval")) {
            const tt = Gq.exec(dt[2]);
            tt && (dt[2] = tt[1], dt[3] = tt[2], dt[4] = tt[3])
          }
          const [tt, bt] = mq(dt[1] || "?", dt[2]);
          return sq(jt, bt, tt, dt[3] ? +dt[3] : void 0, dt[4] ? +dt[4] : void 0)
        }
      },
      hq = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      Zq = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      Pq = (tt, jt) => {
        const bt = hq.exec(tt);
        if (bt) {
          if (bt[3] && bt[3].indexOf(" > eval") > -1) {
            const tt = Zq.exec(bt[3]);
            tt && (bt[1] = bt[1] || "eval", bt[3] = tt[1], bt[4] = tt[2], bt[5] = "")
          }
          let tt = bt[3],
            dt = bt[1] || "?";
          return [dt, tt] = mq(dt, tt), sq(jt, tt, dt, bt[4] ? +bt[4] : void 0, bt[5] ? +bt[5] : void 0)
        }
      },
      uq = /\(error: (.*)\)/;

    function gq(tt, jt) {
      return tt.filename === jt.filename && tt.function === jt.function && tt.module === jt.module && tt.lineno === jt.lineno && tt.colno === jt.colno
    }

    function Xq(tt) {
      for (let jt = 1; 10 >= jt; jt++) {
        const bt = tt.length - 2 * jt;
        if (0 > bt) break;
        let dt = !0;
        for (let qt = 0; jt > qt; qt++)
          if (!gq(tt[bt + qt], tt[bt + jt + qt])) {
            dt = !1;
            break
          } if (dt) {
          for (let dt = 0; jt > dt; dt++) tt[bt + dt] = tt[bt + jt + dt];
          return tt.length = bt + jt, {
            start: bt,
            length: jt
          }
        }
      }
    }

    function Eq(tt, jt) {
      const bt = jt.start + jt.length,
        dt = yq(tt, jt);
      dt && tt.splice(bt + dt === tt.length ? bt : jt.start, dt)
    }

    function Fq(tt, jt) {
      let bt = jt.start;
      for (; bt > 0 && gq(tt[bt - 1], tt[bt - 1 + jt.length]);) bt--;
      return jt.start - bt
    }

    function yq(tt, jt) {
      const bt = jt.start + jt.length;
      let dt = bt;
      for (; tt.length > dt && gq(tt[dt], tt[dt - jt.length]);) dt++;
      return dt - bt
    }

    function Lq(tt, jt) {
      const bt = jt[0];
      let dt = tt.length - (bt ? Fq(tt, bt) : 0);
      for (const qt of jt) dt -= yq(tt, qt);
      return dt
    }

    function kq(tt, jt, bt) {
      for (let dt = 0; tt.length > dt; dt++) {
        const qt = tt[(jt + dt) % tt.length],
          Kt = tt[(bt + dt) % tt.length];
        if (qt !== Kt) return Kt > qt
      }
      return !1
    }
    var fq = class {
        match(tt) {
          return this.isDOMException(tt) || this.isDOMError(tt)
        }
        coerce(tt, jt) {
          const bt = Nb(tt.stack);
          return {
            type: this.getType(tt),
            value: this.getValue(tt),
            stack: bt ? tt.stack : void 0,
            cause: tt.cause ? jt.next(tt.cause) : void 0,
            synthetic: !1
          }
        }
        getType(tt) {
          return this.isDOMError(tt) ? "DOMError" : "DOMException"
        }
        getValue(tt) {
          const jt = tt.name || (this.isDOMError(tt) ? "DOMError" : "DOMException");
          return tt.message ? `${jt}: ${tt.message}` : jt
        }
        isDOMException(tt) {
          return Ub(tt, "DOMException")
        }
        isDOMError(tt) {
          return Ub(tt, "DOMError")
        }
      },
      wq = class {
        match(tt) {
          return Gb(tt)
        }
        coerce(tt, jt) {
          var bt;
          const dt = this.getStack(tt),
            qt = void 0 === dt ? null === (bt = jt.syntheticException) || void 0 === bt ? void 0 : bt.stack : void 0,
            Kt = !!qt;
          return {
            type: this.getType(tt),
            value: this.getMessage(tt, jt),
            stack: null != dt ? dt : qt,
            cause: tt.cause ? jt.next(tt.cause) : void 0,
            synthetic: Kt
          }
        }
        getType(tt) {
          return tt.name || tt.constructor.name
        }
        getMessage(tt, jt) {
          const bt = tt.message;
          return String(bt.error && "string" == typeof bt.error.message ? bt.error.message : bt)
        }
        getStack(tt) {
          try {
            const jt = tt.stacktrace;
            if ("string" == typeof jt && jt.length > 0) return jt;
            const bt = tt.stack;
            return "string" == typeof bt && bt.length > 0 ? bt : void 0
          } catch (tt) {
            return
          }
        }
      },
      Aq = class {
        match(tt) {
          return !!Ub(tt, "ErrorEvent") && (null != tt.error || this._hasUsableMessage(tt))
        }
        coerce(tt, jt) {
          var bt;
          if (null != tt.error) return jt.apply(tt.error);
          const dt = jt.apply(tt.message);
          return zq(zq({}, dt), {}, {
            stack: null !== (bt = this._buildLocationStack(tt)) && void 0 !== bt ? bt : dt.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(tt) {
          return Nb(tt.message) && tt.message.length > 0
        }
        _buildLocationStack(tt) {
          var jt, bt;
          const dt = tt,
            qt = null !== (jt = dt.lineno) && void 0 !== jt ? jt : 0,
            Kt = null !== (bt = dt.colno) && void 0 !== bt ? bt : 0;
          if (Nb(dt.filename) && 0 !== dt.filename.length && 0 !== qt) return `Error\n    at ${dt.filename}:${qt}:${Kt}`
        }
      };
    const tK = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var jK = class {
      match(tt) {
        return "string" == typeof tt
      }
      coerce(tt, jt) {
        var bt;
        const [dt, qt] = this.getInfos(tt);
        return {
          type: null != dt ? dt : "Error",
          value: null != qt ? qt : tt,
          stack: null === (bt = jt.syntheticException) || void 0 === bt ? void 0 : bt.stack,
          synthetic: !0
        }
      }
      getInfos(tt) {
        let jt = "Error",
          bt = tt;
        const dt = tt.match(tK);
        return dt && (jt = dt[1], bt = dt[2]), [jt, bt]
      }
    };
    const bK = ["fatal", "error", "warning", "log", "info", "debug"];

    function dK(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const bt = Object.keys(tt);
      if (bt.sort(), !bt.length) return "[object has no keys]";
      for (let dt = bt.length; dt > 0; dt--) {
        const tt = bt.slice(0, dt).join(", ");
        if (jt >= tt.length) return dt === bt.length ? tt : tt.length > jt ? `${tt.slice(0,jt)}...` : tt
      }
      return ""
    }
    var qK = class {
        match(tt) {
          return "object" == typeof tt && null !== tt
        }
        coerce(tt, jt) {
          var bt, dt;
          const qt = this.getErrorPropertyFromObject(tt);
          return qt ? jt.apply(qt) : {
            type: this.getType(tt),
            value: this.getValue(tt),
            stack: null !== (bt = this.getStack(tt)) && void 0 !== bt ? bt : null === (dt = jt.syntheticException) || void 0 === dt ? void 0 : dt.stack,
            level: this.isSeverityLevel(tt.level) ? tt.level : "error",
            synthetic: !0
          }
        }
        getType(tt) {
          if (xb(tt)) return tt.constructor.name;
          const jt = "name" in tt ? tt.name : void 0;
          return Nb(jt) && !vb(jt) ? jt : "Error"
        }
        getValue(tt) {
          if ("name" in tt && "string" == typeof tt.name) {
            let jt = `'${tt.name}' captured as exception`;
            return "message" in tt && "string" == typeof tt.message && (jt += ` with message: '${tt.message}'`), jt
          }
          if ("message" in tt && "string" == typeof tt.message) return tt.message;
          const jt = this.getObjectClassName(tt);
          return `${jt&&"Object"!==jt?`'${jt}'`:"Object"} captured as exception with keys: ${dK(tt)}`
        }
        isSeverityLevel(tt) {
          return Nb(tt) && !vb(tt) && bK.indexOf(tt) >= 0
        }
        getStack(tt) {
          try {
            return Nb(tt.stacktrace) && tt.stacktrace.length > 0 ? tt.stacktrace : Nb(tt.stack) && tt.stack.length > 0 ? tt.stack : void 0
          } catch (tt) {
            return
          }
        }
        getErrorPropertyFromObject(tt) {
          for (const jt in tt)
            if ({}.hasOwnProperty.call(tt, jt)) {
              const bt = tt[jt];
              if (Gb(bt)) return bt
            }
        }
        getObjectClassName(tt) {
          try {
            const jt = Object.getPrototypeOf(tt);
            return jt ? jt.constructor.name : void 0
          } catch (tt) {
            return
          }
        }
      },
      KK = class {
        match(tt) {
          return xb(tt)
        }
        coerce(tt, jt) {
          var bt;
          const dt = tt.constructor.name;
          return {
            type: dt,
            value: `${dt} captured as exception with keys: ${dK(tt)}`,
            stack: null === (bt = jt.syntheticException) || void 0 === bt ? void 0 : bt.stack,
            synthetic: !0
          }
        }
      },
      WK = class {
        match(tt) {
          return eb(tt)
        }
        coerce(tt, jt) {
          var bt;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(tt)}`,
            stack: null === (bt = jt.syntheticException) || void 0 === bt ? void 0 : bt.stack,
            synthetic: !0
          }
        }
      },
      DK = class {
        match(tt) {
          return Ub(tt, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(tt)
        }
        isCustomEventWrappingRejection(tt) {
          if (!xb(tt)) return !1;
          try {
            const jt = tt.detail;
            return null != jt && "object" == typeof jt && "reason" in jt
          } catch (tt) {
            return !1
          }
        }
        coerce(tt, jt) {
          var bt;
          const dt = this.getUnhandledRejectionReason(tt);
          return eb(dt) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(dt)}`,
            stack: null === (bt = jt.syntheticException) || void 0 === bt ? void 0 : bt.stack,
            synthetic: !0
          } : jt.apply(dt)
        }
        getUnhandledRejectionReason(tt) {
          try {
            if ("reason" in tt) return tt.reason;
            if ("detail" in tt && null != tt.detail && "object" == typeof tt.detail && "reason" in tt.detail) return tt.detail.reason
          } catch (tt) {}
          return tt
        }
      };
    const aK = "$message",
      QK = "$timestamp",
      CK = new Set([aK, QK]),
      JK = {
        enabled: !0,
        max_bytes: 32768
      };

    function VK(tt) {
      var jt;
      return tt ? {
        enabled: null !== (jt = tt.enabled) && void 0 !== jt ? jt : JK.enabled,
        max_bytes: IK(tt.max_bytes, JK.max_bytes)
      } : zq({}, JK)
    }
    var pK = class {
      constructor(tt) {
        this._entries = [], this._totalBytes = 0, this._config = VK(tt)
      }
      setConfig(tt) {
        this._config = VK(tt), this._trimToMaxBytes()
      }
      add(tt) {
        const jt = function(tt) {
          let jt;
          try {
            jt = nb(tt)
          } catch (tt) {
            return
          }
          try {
            const tt = JSON.parse(jt);
            if (!lb(tt)) return;
            const bt = tt,
              dt = bt[aK],
              qt = bt[QK];
            if (!Nb(dt) || 0 === dt.trim().length) return;
            if (!Nb(qt) && !Mb(qt)) return;
            return {
              step: bt,
              json: jt
            }
          } catch (tt) {
            return
          }
        }(tt);
        if (!jt) return;
        const bt = function(tt) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(tt).length;
          const jt = encodeURIComponent(tt);
          let bt = 0;
          for (let dt = 0; jt.length > dt; dt++) "%" === jt[dt] ? (bt += 1, dt += 2) : bt += 1;
          return bt
        }(jt.json);
        bt > this._config.max_bytes || (this._entries.push({
          step: jt.step,
          bytes: bt
        }), this._totalBytes += bt, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((tt => tt.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const tt = this._entries.shift();
          tt && (this._totalBytes -= tt.bytes)
        }
      }
    };

    function IK(tt, jt) {
      if (!Mb(tt) || 1 / 0 === tt || -1 / 0 === tt) return jt;
      const bt = Math.floor(tt);
      return 0 > bt ? jt : bt
    }
    const TK = tt => {
      if ("string" != typeof tt) return tt;
      try {
        return JSON.parse(tt)
      } catch (qt) {
        return tt
      }
    };

    function nK(tt) {
      return "string" == typeof tt || tt
    }

    function oK(tt) {
      return "string" == typeof tt ? tt : void 0
    }
    const rK = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      iK = "NativeGzipValidationError",
      RK = tt => tt.length >= 2 && 31 === tt[0] && 139 === tt[1],
      zK = (tt, jt) => tt === Cb.GZipJS || jt === Cb.GZipJS || "gzip" === jt,
      lK = tt => !(!tt || "object" != typeof tt) && "NotReadableError" === ("name" in tt ? String(tt.name) : "");
    let BK;
    const YK = tt => {
        throw Vq(iK, `Native gzip produced invalid output: ${tt}`)
      },
      NK = (vK = Xb((function*(tt, jt) {
        18 > tt.size && YK("too-short");
        const bt = new Uint8Array(yield tt.slice(0, 10).arrayBuffer());
        RK(bt) && 8 === bt[2] || YK("invalid-header");
        const dt = new DataView(yield tt.slice(tt.size - 8).arrayBuffer());
        dt.getUint32(0, !0) !== (tt => {
          const jt = (() => {
            if (BK) return BK;
            BK = [];
            for (let tt = 0; 256 > tt; tt++) {
              let jt = tt;
              for (let tt = 0; 8 > tt; tt++) jt = 1 & jt ? 3988292384 ^ jt >>> 1 : jt >>> 1;
              BK[tt] = jt >>> 0
            }
            return BK
          })();
          let bt = 4294967295;
          for (let dt = 0; tt.length > dt; dt++) bt = jt[255 & (bt ^ tt[dt])] ^ bt >>> 8;
          return (4294967295 ^ bt) >>> 0
        })(jt) && YK("invalid-crc");
        const qt = jt.length >>> 0;
        dt.getUint32(4, !0) !== qt && YK("invalid-size")
      })), function(tt, jt) {
        return vK.apply(this, arguments)
      });
    var vK;

    function OK() {
      return OK = Xb((function*(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          bt = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const jt = (new TextEncoder).encode(tt),
            bt = new globalThis.CompressionStream("gzip"),
            qt = bt.writable.getWriter(),
            Kt = qt.write(jt).then((() => qt.close())).catch((dt = Xb((function*(tt) {
              try {
                yield qt.abort(tt)
              } catch (tt) {}
              throw tt
            })), function(tt) {
              return dt.apply(this, arguments)
            })),
            Wt = new Response(bt.readable).blob(),
            [Dt] = yield Promise.all([Wt, Kt]);
          return yield NK(Dt, jt), Dt
        } catch (tt) {
          if (null == bt ? void 0 : bt.rethrow) throw tt;
          return jt && console.error("Failed to gzip compress data", tt), null
        }
        var dt
      })), OK.apply(this, arguments)
    }

    function SK(tt, jt) {
      if (null == tt) return {};
      var bt, dt, qt = function(tt, jt) {
        if (null == tt) return {};
        var bt = {};
        for (var dt in tt)
          if ({}.hasOwnProperty.call(tt, dt)) {
            if (jt.includes(dt)) continue;
            bt[dt] = tt[dt]
          } return bt
      }(tt, jt);
      if (Object.getOwnPropertySymbols) {
        var Kt = Object.getOwnPropertySymbols(tt);
        for (dt = 0; Kt.length > dt; dt++) jt.includes(bt = Kt[dt]) || {}.propertyIsEnumerable.call(tt, bt) && (qt[bt] = tt[bt])
      }
      return qt
    }
    const MK = "[redacted]",
      HK = /^[A-Za-z0-9+/\n\r]+=*$/,
      cK = /^[A-Za-z0-9_-]+={0,2}$/,
      sK = /[-_]/,
      mK = /^data:[^,\s]*;base64,/i,
      eK = /^[A-Za-z0-9+/_-]+={0,2}$/,
      UK = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      GK = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      xK = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      hK = /[\s<>"]/,
      ZK = new RegExp(xK.source, "i"),
      PK = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      uK = new RegExp(`^${PK.source}`, "i"),
      gK = new RegExp(PK.source, "gi"),
      XK = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      EK = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      FK = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      yK = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      LK = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      kK = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      fK = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      wK = /\b\d(?:[ ./-]?\d){12,}\b/g,
      AK = /\d+/g,
      tW = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      jW = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function bW(tt) {
      return function(tt) {
        return GK.test(tt)
      }(tt) || XK.test(tt) || EK.test(tt)
    }

    function dW(tt) {
      return tt.split("&", 129).length > 128
    }

    function qW(tt, jt, bt) {
      return bW(tt) || jt.includes(";") && function(tt) {
        return tt.split(";").some((tt => bW(tt.split("=", 1)[0])))
      }(jt) ? MK : ZK.test(jt) ? bt ? CW(jt, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : MK : jt
    }

    function KW(tt, jt) {
      const bt = new URLSearchParams;
      let dt = !1,
        qt = !1;
      for (const [Kt, Wt] of new URLSearchParams(tt)) {
        const tt = JW(Kt),
          Dt = JW(Wt);
        dt || (dt = tt !== Kt || Dt !== Wt);
        const Qt = qW(tt, Dt, jt);
        dt || (dt = Qt !== Dt), qt = bW(tt) || Qt !== Dt, bt.append(tt, Qt)
      }
      return {
        changed: dt,
        lastFieldSensitive: qt,
        serialized: bt.toString()
      }
    }

    function WW(tt, jt) {
      if (!tt.includes("=")) return {
        value: DW(tt, jt),
        lastFieldSensitive: !1
      };
      const bt = KW(tt, jt);
      return {
        value: bt.changed ? bt.serialized : tt,
        lastFieldSensitive: bt.lastFieldSensitive
      }
    }

    function DW(tt, jt) {
      return jt ? CW(tt, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : ZK.test(tt) ? MK : tt
    }

    function aW(tt, jt, bt) {
      return "#" === tt ? !jt.fragment && (jt.fragment = !0) : "?" === tt && (jt.fragment ? "=" !== bt && !jt.fragmentQuery && (jt.fragmentQuery = !0) : !jt.query && (jt.query = !0))
    }

    function QW(tt, jt) {
      var bt;
      if (tt.length > 8192 && uK.test(tt)) return MK;
      const {
        address: dt,
        suffix: qt
      } = jt.stripPunctuation ? function(tt) {
        let jt = tt.length;
        for (; jt > 0 && ".,;:!?)]}'".includes(tt[jt - 1]);) jt--;
        return {
          address: tt.slice(0, jt),
          suffix: tt.slice(jt)
        }
      }(tt) : {
        address: tt,
        suffix: ""
      };
      let Kt;
      try {
        Kt = new URL(dt)
      } catch (tt) {
        return MK + qt
      }
      const Wt = Kt.search.slice(1),
        Dt = "" !== Kt.hash,
        Qt = function(tt) {
          const jt = tt.slice(1),
            bt = jt.indexOf("?");
          return 0 > bt ? {
            head: jt,
            tail: null
          } : {
            head: jt.slice(0, bt),
            tail: jt.slice(bt + 1)
          }
        }(Kt.hash);
      if (dW(Wt) || dW(Qt.head) || dW(null !== (bt = Qt.tail) && void 0 !== bt ? bt : "")) return MK + qt;
      let Ct = !1;
      (Kt.username || Kt.password) && (Kt.username = MK, Kt.password = "", Ct = !0);
      const Jt = KW(Wt, jt.allowNestedUrls);
      Jt.changed && (Kt.search = Jt.serialized, Ct = !0);
      const Vt = WW(Qt.head, jt.allowNestedUrls),
        pt = null === Qt.tail ? null : (It = Qt.tail, Vt.lastFieldSensitive ? {
          value: "" === It ? "" : MK,
          lastFieldSensitive: !0
        } : WW(It, jt.allowNestedUrls));
      var It;
      const Tt = null === pt ? Vt.value : `${Vt.value}?${pt.value}`;
      Tt !== Kt.hash.slice(1) && (Kt.hash = Tt, Ct = !0);
      const nt = Dt ? null != pt ? pt : Vt : Jt;
      return (Ct ? JW(Kt.toString()) : dt) + (nt.lastFieldSensitive ? "" : qt)
    }

    function CW(tt, jt) {
      return tt.replace(xK, (bt => function(tt, jt) {
        const bt = function(tt) {
          if (!tt.includes("://")) return [];
          const jt = [...tt.matchAll(gK)].map((tt => tt.index)),
            bt = [],
            dt = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let qt = 0,
            Kt = !1,
            Wt = "";
          for (let Dt = 0; tt.length > Dt && jt.length > qt; Dt++) {
            jt[qt] === Dt && (Dt > 0 && "=" !== Wt && bt.push(Dt), qt++);
            const Qt = tt[Dt];
            aW(Qt, dt, Wt) ? (Wt = Qt, Kt = !0) : Kt && "=&".includes(Qt) && (Wt = Qt)
          }
          return bt
        }(tt);
        if (0 === bt.length) return QW(tt, jt);
        let dt = "",
          qt = 0;
        for (const Kt of bt) dt += QW(tt.slice(qt, Kt), zq(zq({}, jt), {}, {
          stripPunctuation: !1
        })), qt = Kt;
        return dt + QW(tt.slice(qt), jt)
      }(bt, zq(zq({}, jt), {}, {
        stripPunctuation: jt.stripPunctuation && bt.length !== tt.length
      }))))
    }

    function JW(tt) {
      return tt.replace(UK, MK)
    }

    function VW(tt) {
      let jt = 0,
        bt = !1;
      for (let dt = tt.length - 1; dt >= 0; dt--) {
        let qt = tt.charCodeAt(dt) - 48;
        if (0 > qt || qt > 9) return !1;
        bt && (qt *= 2, qt > 9 && (qt -= 9)), jt += qt, bt = !bt
      }
      return jt % 10 == 0
    }

    function pW(tt) {
      const jt = [];
      for (let Kt = AK.exec(tt); null !== Kt; Kt = AK.exec(tt)) jt.push({
        digits: Kt[0],
        start: Kt.index,
        end: Kt.index + Kt[0].length
      });
      let bt = "",
        dt = 0,
        qt = 0;
      for (; jt.length > qt;) {
        let Kt = "",
          Wt = -1;
        for (let tt = qt; jt.length > tt && (Kt += jt[tt].digits, 19 >= Kt.length); tt++) Kt.length >= 13 && VW(Kt) && (Wt = tt);
        0 > Wt ? qt++ : (bt += tt.slice(dt, jt[qt].start) + MK, dt = jt[Wt].end, qt = Wt + 1)
      }
      return bt + tt.slice(dt)
    }
    const IW = {}.propertyIsEnumerable;

    function TW(tt, jt) {
      try {
        return rW(tt, jt, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (tt) {
        return []
      }
    }

    function nW(tt, jt, bt, dt) {
      if (0 >= bt.remainingNodes) return {
        stringValue: qq
      };
      if (bt.remainingNodes--, cb(tt)) return {
        boolValue: tt
      };
      if ("bigint" == typeof tt) return function(tt, jt) {
        const bt = tt.toString(),
          dt = BigInt("9223372036854775808");
        return tt >= dt || -dt > tt ? (null == jt || jt.debug(`Attribute ${bt} is outside the int64 range; encoding it as a string`), {
          stringValue: bt
        }) : {
          intValue: bt
        }
      }(tt, jt);
      if ("number" == typeof tt) {
        if (!Number.isFinite(tt)) return {
          stringValue: String(tt)
        };
        if (Number.isInteger(tt)) {
          if (Number.isSafeInteger(tt)) return {
            intValue: String(tt)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(tt)
          };
          const bt = BigInt(tt).toString();
          return tt >= 0x8000000000000000 || -0x8000000000000000 > tt ? (null == jt || jt.debug(`Attribute ${bt} is outside the int64 range; encoding it as a string`), {
            stringValue: bt
          }) : {
            intValue: bt
          }
        }
        return {
          doubleValue: tt
        }
      }
      if ("string" == typeof tt) return {
        stringValue: Wq(tt)
      };
      if ("function" == typeof tt) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof tt) return {
        stringValue: String(tt)
      };
      if ("object" == typeof tt && null !== tt) {
        if (bt.ancestors.has(tt)) return {
          stringValue: "[Circular]"
        };
        if (dt >= 20) return {
          stringValue: qq
        };
        if (tt instanceof Date) {
          const jt = tt.getTime(),
            bt = Number.isFinite(jt) ? tt.toISOString() : String(tt);
          return {
            stringValue: "string" == typeof bt ? Wq(bt) : String(bt)
          }
        }
        bt.ancestors.add(tt);
        try {
          try {
            const qt = tt.toJSON;
            if ("function" == typeof qt) return nW(qt.call(tt), jt, bt, dt + 1)
          } catch (tt) {}
          return Rb(tt) ? {
            arrayValue: {
              values: oW(tt, jt, bt, dt + 1)
            }
          } : {
            kvlistValue: {
              values: rW(tt, jt, bt, dt + 1)
            }
          }
        } finally {
          bt.ancestors.delete(tt)
        }
      }
      return {
        stringValue: Wq(String(tt))
      }
    }

    function oW(tt, jt, bt, dt) {
      const qt = [],
        Kt = Math.min(tt.length, 1e3);
      let Wt = 0;
      for (; Kt > Wt && bt.remainingNodes > 0; Wt++) try {
        const Kt = Wt in tt ? tt[Wt] : void 0;
        if (Sb(Kt)) continue;
        qt.push(nW(Kt, jt, bt, dt))
      } catch (tt) {
        qt.push({
          stringValue: Kq
        })
      }
      return tt.length > Wt && qt.push({
        stringValue: qq
      }), qt
    }

    function rW(tt, jt, bt, dt) {
      const qt = [];
      for (const Kt in tt)
        if (IW.call(tt, Kt)) {
          if (!Kt) {
            null == jt || jt.debug("Dropping an attribute with an empty key");
            continue
          }
          if (qt.length >= 1e3 || 0 >= bt.remainingNodes) {
            null == jt || jt.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const Wt = tt[Kt];
            if (Ob(Wt) || Yb(Wt)) continue;
            qt.push({
              key: Wq(Kt),
              value: nW(Wt, jt, bt, dt)
            })
          } catch (tt) {
            qt.push({
              key: Wq(Kt),
              value: {
                stringValue: Kq
              }
            })
          }
        } return qt
    }

    function iW(tt, jt, bt) {
      return zq(zq(zq(zq({}, Dq({}, tt.resourceAttributes)), {}, {
        "service.name": tt.serviceName || "unknown_service"
      }, tt.environment && {
        "deployment.environment": tt.environment
      }), tt.serviceVersion && {
        "service.version": tt.serviceVersion
      }), {}, {
        "telemetry.sdk.name": jt,
        "telemetry.sdk.version": bt
      })
    }
    const RW = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function zW(tt, jt) {
      const bt = Dq({}, tt),
        dt = {};
      for (const qt of RW)({}).hasOwnProperty.call(bt, qt) && (dt[qt] = bt[qt], delete bt[qt]);
      return [...TW(bt, jt), ...TW(dt, jt)]
    }
    const lW = {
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
      BW = {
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
      YW = BW.info;

    function NW(tt) {
      try {
        return Wq(String(tt))
      } catch (tt) {
        return Kq
      }
    }

    function vW(tt, jt, bt, dt) {
      const qt = tt.level || "info",
        {
          text: Kt,
          number: Wt
        } = BW[qt] || YW,
        Dt = function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(tt) + "000000"
        }(Mb(dt) ? dt : void 0),
        Qt = {};
      jt.distinctId && (Qt.posthogDistinctId = jt.distinctId), jt.sessionId && (Qt.sessionId = jt.sessionId), jt.windowId && (Qt["window.id"] = jt.windowId), Sb(jt.sessionStartTimestamp) || (Qt.sessionStartTimestamp = String(jt.sessionStartTimestamp)), Sb(jt.lastActivityTimestamp) || (Qt.lastActivityTimestamp = String(jt.lastActivityTimestamp)), jt.currentUrl && (Qt["url.full"] = jt.currentUrl), jt.screenName && (Qt["screen.name"] = jt.screenName), jt.appState && (Qt["app.state"] = jt.appState), jt.activeFeatureFlags && jt.activeFeatureFlags.length > 0 && (Qt.feature_flags = jt.activeFeatureFlags);
      const Ct = zq({}, Qt),
        Jt = tt.attributes;
      if (Jt) {
        let tt = [];
        try {
          tt = Object.keys(Jt)
        } catch (jt) {
          tt = []
        }
        for (const bt of tt) {
          let tt;
          try {
            tt = Jt[bt]
          } catch (jt) {
            tt = Kq
          }
          Object.defineProperty(Ct, bt, {
            value: tt,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const Vt = {
        timeUnixNano: Dt,
        observedTimeUnixNano: Dt,
        severityNumber: Wt,
        severityText: Kt,
        body: {
          stringValue: NW(tt.body)
        },
        attributes: TW(Ct, bt)
      };
      return tt.trace_id && (Vt.traceId = tt.trace_id), tt.span_id && (Vt.spanId = tt.span_id), Yb(tt.trace_flags) || (Vt.flags = tt.trace_flags), Vt
    }

    function OW(tt, jt, bt) {
      return iW(tt, jt, bt)
    }

    function SW(tt, jt, bt, dt) {
      return {
        resourceLogs: [{
          resource: {
            attributes: zW(jt)
          },
          scopeLogs: [{
            scope: {
              name: bt,
              version: dt
            },
            logRecords: tt
          }]
        }]
      }
    }
    var MW = class {
      constructor(tt) {
        this._onFire = tt, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(tt) {
        this.clear(), this._firesAt = Date.now() + tt, this._timer = Tq((() => {
          this._timer = void 0, this._onFire()
        }), tt)
      }
      armNoEarlierThan(tt) {
        this._timer && Date.now() + tt <= this._firesAt || this.arm(tt)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function HW() {
      return .75 + .5 * Math.random()
    }

    function cW(tt, jt, bt, dt) {
      const qt = Math.min(Math.max(0, jt - 1), 6),
        Kt = tt * Math.pow(2, qt);
      return Math.round((void 0 === dt ? Kt : Math.min(Kt, Math.max(dt, tt))) * bt)
    }
    var sW = class {
      constructor(tt, jt, bt, dt, qt) {
        let Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          Wt = arguments.length > 6 ? arguments[6] : void 0;
        var Dt;
        this._instance = tt, this._config = jt, this._logger = bt, this._getContext = dt, this._onReady = qt, this._waitForStoragePersist = Kt, this._scopeName = Wt, this._flushTimer = new MW((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new Qq, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = jt.maxBufferSize, this._maxQueueSize = Math.max(null !== (Dt = jt.maxQueueSize) && void 0 !== Dt ? Dt : jt.maxBufferSize, jt.maxBufferSize), this._flushIntervalMs = jt.flushIntervalMs, this._maxBatchRecordsPerPost = jt.maxBatchRecordsPerPost, this._rateCapWindowMs = jt.rateCapWindowMs, this._maxLogsPerInterval = jt.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(Qb.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(tt, jt) {
        var bt;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == tt ? void 0 : tt.body)) return;
        const dt = this._runBeforeSend(tt);
        if (null === dt) return;
        if (!dt.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const qt = {
          record: vW(dt, null !== (bt = null == jt ? void 0 : jt.context) && void 0 !== bt ? bt : this._getContext(), this._logger, null == jt ? void 0 : jt.occurredAtMs)
        };
        this._onReady((() => this._enqueue(qt)))
      }
      _runBeforeSend(tt) {
        const jt = this._config.beforeSend;
        if (!jt) return tt;
        const bt = Rb(jt) ? jt : [jt];
        let dt = tt;
        for (const qt of bt) try {
          const tt = qt(dt);
          if (!tt) return this._logger.info("Log was rejected in beforeSend function"), null;
          dt = tt
        } catch (tt) {
          return this._logger.error("Error in beforeSend function for log:", tt), null
        }
        return dt
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const tt = Date.now(),
          jt = tt - this._intervalWindowStart;
        return this._rateCapWindowMs > jt && jt >= 0 || (this._intervalWindowStart = tt, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var tt = this;
        return Xb((function*() {
          if (!tt._instance.isDisabled) return tt._flushPromise || (tt._flushPromise = tt._flushInner().finally((() => {
            tt._flushPromise = null
          }))), tt._flushPromise
        }))()
      }
      _flushInner() {
        var tt = this;
        return Xb((function*() {
          var jt;
          tt._flushTimer.clear();
          let bt = null !== (jt = tt._instance.getPersistedProperty(Qb.LogsQueue)) && void 0 !== jt ? jt : [];
          if (0 === bt.length) return;
          const dt = bt.length;
          let qt = 0;
          for (; bt.length > 0 && dt > qt;) {
            var Kt, Wt;
            const jt = tt._queueGeneration;
            tt._evictedSinceAdvance = 0;
            const dt = Math.min(bt.length, tt._maxBatchRecordsPerPost),
              Dt = bt.slice(0, dt),
              Qt = SW(Dt.map((tt => tt.record)), tt._buildResourceAttributes(), null !== (Kt = tt._scopeName) && void 0 !== Kt ? Kt : tt._instance.getLibraryId(), tt._instance.getLibraryVersion()),
              Ct = yield tt._instance._sendLogsBatch(Qt);
            if (tt._queueGeneration !== jt) return;
            if ("too-large" === Ct.kind && Dt.length > 1) tt._maxBatchRecordsPerPost = Math.max(1, Math.floor(Dt.length / 2)), tt._logger.warn(`Logs batch of size ${Dt.length} was too large for the ingestion endpoint, reducing batch size to ${tt._maxBatchRecordsPerPost}`);
            else {
              if (tt._retryAfter.record(Ct), tt._flushTimer.pending && tt._flushTimer.arm(Math.max(tt._flushIntervalMs, tt._retryAfter.remainingMs())), "retry-later" === Ct.kind) throw Ct.error;
              if ("too-large" === Ct.kind ? tt._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === Ct.kind && tt._config.maxBatchRecordsPerPost > tt._maxBatchRecordsPerPost && (tt._maxBatchRecordsPerPost = Math.min(tt._config.maxBatchRecordsPerPost, tt._maxBatchRecordsPerPost + 1)), yield tt._persistQueueAdvance(Dt.length), bt = null !== (Wt = tt._instance.getPersistedProperty(Qb.LogsQueue)) && void 0 !== Wt ? Wt : [], qt += Dt.length, "fatal" === Ct.kind) throw Ct.error
            }
          }
        }))()
      }
      _persistQueueAdvance(tt) {
        var jt = this;
        return Xb((function*() {
          var bt;
          const dt = Math.max(0, tt - jt._evictedSinceAdvance),
            qt = null !== (bt = jt._instance.getPersistedProperty(Qb.LogsQueue)) && void 0 !== bt ? bt : [];
          jt._instance.setPersistedProperty(Qb.LogsQueue, qt.slice(dt)), yield jt._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return OW(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(tt) {
        var jt;
        if (this._instance.optedOut) return;
        const bt = null !== (jt = this._instance.getPersistedProperty(Qb.LogsQueue)) && void 0 !== jt ? jt : [];
        this._maxQueueSize > bt.length || (bt.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), bt.push(tt), this._instance.setPersistedProperty(Qb.LogsQueue, bt), this._maxBufferSize > bt.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(cW(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const tt = this._instance.getPersistedProperty(Qb.LogsQueue);
        return !!tt && tt.length > 0
      }
      shutdown(tt) {
        var jt = this;
        return Xb((function*() {
          jt._flushTimer.clear();
          const bt = jt.flush().catch((() => {}));
          void 0 !== tt ? yield nq(bt, tt): yield bt
        }))()
      }
      flushWithTimeout(tt) {
        var jt = this;
        return Xb((function*() {
          const bt = jt.flush();
          yield nq(bt, tt, (() => {
            bt.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (tt => {
          this._consecutiveFlushFailures++, this._flushJitter = HW(), this._logger.error("PostHog logs flush failed:", tt)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const mW = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function eW(tt) {
      return String(tt) + "000000"
    }

    function UW(tt, jt, bt, dt) {
      let qt = "";
      return dt && (qt = Object.keys(dt).sort().map((tt => `${JSON.stringify(tt)}:${JSON.stringify(dt[tt])}`)).join(",")), `${tt}\0${jt}\0${null!=bt?bt:""}\0${qt}`
    }
    var GW = class {
      constructor(tt, jt, bt) {
        this._instance = tt, this._config = jt, this._logger = bt, this._series = new Map, this._flushTimer = new MW((() => this.flush().catch((tt => {
          this._logger.error("Metrics flush failed:", tt)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new Qq, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: tt,
          type: "count",
          value: jt,
          unit: null == bt ? void 0 : bt.unit,
          attributes: null == bt ? void 0 : bt.attributes
        })
      }
      gauge(tt, jt, bt) {
        this._capture({
          name: tt,
          type: "gauge",
          value: jt,
          unit: null == bt ? void 0 : bt.unit,
          attributes: null == bt ? void 0 : bt.attributes
        })
      }
      histogram(tt, jt, bt) {
        this._capture({
          name: tt,
          type: "histogram",
          value: jt,
          unit: null == bt ? void 0 : bt.unit,
          attributes: null == bt ? void 0 : bt.attributes
        })
      }
      flush() {
        var tt = this;
        const jt = this._flushPromise,
          bt = function() {
            var bt = Xb((function*() {
              jt && (yield jt.catch((() => {}))), yield tt._doFlush()
            }));
            return function() {
              return bt.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === bt && (this._flushPromise = null)
          }));
        return this._flushPromise = bt, bt
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const tt = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(tt)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(tt) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const jt = this._runBeforeSend(tt);
        if (null === jt) return;
        if (!jt.name || "string" != typeof jt.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof jt.value || !Number.isFinite(jt.value)) return void this._logger.warn(`Dropping metric '${jt.name}': value must be a finite number`);
        if ("count" === jt.type && 0 > jt.value) return void this._logger.warn(`Dropping count '${jt.name}': counters are monotonic, value must be >= 0`);
        let bt, dt;
        try {
          bt = jt.attributes ? zq({}, jt.attributes) : void 0, dt = UW(jt.type, jt.name, jt.unit, bt)
        } catch (tt) {
          return void this._logger.warn(`Dropping metric '${jt.name}': attributes could not be serialized`, tt)
        }
        let qt = this._series.get(dt);
        if (!qt) {
          if (!this._admitNewSeries()) return;
          qt = {
            name: jt.name,
            type: jt.type,
            unit: jt.unit,
            attributes: bt,
            windowStartMs: Date.now()
          }, this._series.set(dt, qt)
        }
        const Kt = this._typeByName.get(jt.name);
        void 0 === Kt ? this._typeByName.set(jt.name, jt.type) : Kt === jt.type || this._typeCollisionWarned.has(jt.name) || (this._typeCollisionWarned.add(jt.name), this._logger.warn(`Metric name '${jt.name}' is already used as a ${Kt}; recording it as a ${jt.type} too will blend both series in charts. Use a distinct name.`)), this._fold(qt, jt.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(tt, jt) {
        switch (tt.type) {
          case "count":
            var bt;
            tt.total = (null !== (bt = tt.total) && void 0 !== bt ? bt : 0) + jt;
            break;
          case "gauge":
            tt.last = jt;
            break;
          case "histogram": {
            tt.hist || (tt.hist = {
              count: 0,
              sum: 0,
              min: jt,
              max: jt,
              bucketCounts: new Array(mW.length + 1).fill(0)
            });
            const bt = tt.hist;
            bt.count += 1, bt.sum += jt, bt.min = Math.min(bt.min, jt), bt.max = Math.max(bt.max, jt), bt.bucketCounts[function(tt, jt) {
              for (let bt = 0; jt.length > bt; bt++)
                if (jt[bt] >= tt) return bt;
              return jt.length
            }(jt, mW)] += 1;
            break
          }
        }
      }
      _runBeforeSend(tt) {
        const jt = this._config.beforeSend;
        if (!jt) return tt;
        const bt = Rb(jt) ? jt : [jt];
        let dt = tt;
        for (const qt of bt) try {
          const tt = qt(dt);
          if (!tt) return this._logger.info("Metric was rejected in beforeSend function"), null;
          dt = tt
        } catch (tt) {
          return this._logger.error("Error in beforeSend function for metric:", tt), null
        }
        return dt
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(cW(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var tt = this;
        return Xb((function*() {
          if (tt._flushTimer.clear(), 0 === tt._series.size) return;
          const jt = tt._series;
          tt._series = new Map, tt._seriesCapWarned = !1, tt._typeByName = new Map, tt._typeCollisionWarned = new Set;
          const bt = tt._generation,
            dt = yield tt._instance._sendMetricsBatch(tt._buildPayload(jt));
          if (bt === tt._generation) switch (tt._retryAfter.record(dt), "retry-later" === dt.kind ? (tt._consecutiveFlushFailures++, tt._flushJitter = HW()) : (tt._consecutiveFlushFailures = 0, tt._flushJitter = 1), tt._flushTimer.pending && tt._flushTimer.arm(tt._nextFlushDelay()), dt.kind) {
            case "ok":
              return;
            case "retry-later":
              return tt._mergeWindowBack(jt), void tt._flushTimer.armNoEarlierThan(tt._nextFlushDelay());
            case "too-large":
              return void tt._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void tt._logger.error("Failed to send metrics batch:", dt.error)
          }
        }))()
      }
      _buildPayload(tt) {
        return jt = this._buildMetrics(tt), bt = function(tt, jt, bt) {
          return iW(tt, jt, bt)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), dt = this._instance.getLibraryId(), qt = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: zW(bt)
            },
            scopeMetrics: [{
              scope: {
                name: dt,
                version: qt
              },
              metrics: jt
            }]
          }]
        };
        var jt, bt, dt, qt
      }
      _buildMetrics(tt) {
        const jt = eW(Date.now()),
          bt = new Map;
        for (const Wt of tt.values()) {
          var dt;
          const tt = UW(Wt.type, Wt.name, Wt.unit, void 0);
          let Dt = bt.get(tt);
          Dt || (Dt = zq({
            name: Wt.name
          }, Wt.unit && {
            unit: Wt.unit
          }), "count" === Wt.type ? Dt.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === Wt.type ? Dt.gauge = {
            dataPoints: []
          } : Dt.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, bt.set(tt, Dt));
          const Qt = TW(null !== (dt = Wt.attributes) && void 0 !== dt ? dt : {}, this._logger),
            Ct = eW(Wt.windowStartMs);
          if ("count" === Wt.type) {
            var qt;
            const tt = {
              attributes: Qt,
              startTimeUnixNano: Ct,
              timeUnixNano: jt,
              asDouble: null !== (qt = Wt.total) && void 0 !== qt ? qt : 0
            };
            Dt.sum.dataPoints.push(tt)
          } else if ("gauge" === Wt.type) {
            var Kt;
            const tt = {
              attributes: Qt,
              timeUnixNano: jt,
              asDouble: null !== (Kt = Wt.last) && void 0 !== Kt ? Kt : 0
            };
            Dt.gauge.dataPoints.push(tt)
          } else Wt.hist && Dt.histogram.dataPoints.push({
            attributes: Qt,
            startTimeUnixNano: Ct,
            timeUnixNano: jt,
            count: Wt.hist.count,
            sum: Wt.hist.sum,
            min: Wt.hist.min,
            max: Wt.hist.max,
            bucketCounts: Wt.hist.bucketCounts,
            explicitBounds: mW
          })
        }
        return Array.from(bt.values())
      }
      _mergeWindowBack(tt) {
        for (const [dt, qt] of tt) {
          const tt = this._series.get(dt);
          if (tt) switch (tt.windowStartMs = Math.min(tt.windowStartMs, qt.windowStartMs), tt.type) {
            case "count":
              var jt, bt;
              tt.total = (null !== (jt = tt.total) && void 0 !== jt ? jt : 0) + (null !== (bt = qt.total) && void 0 !== bt ? bt : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (qt.hist)
                if (tt.hist) {
                  tt.hist.count += qt.hist.count, tt.hist.sum += qt.hist.sum, tt.hist.min = Math.min(tt.hist.min, qt.hist.min), tt.hist.max = Math.max(tt.hist.max, qt.hist.max);
                  for (let jt = 0; tt.hist.bucketCounts.length > jt; jt++) tt.hist.bucketCounts[jt] += qt.hist.bucketCounts[jt]
                } else tt.hist = qt.hist
          } else this._admitNewSeries() && this._series.set(dt, qt)
        }
      }
    };
    const xW = function(tt) {
        let {
          debugEnabled: jt
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const bt = {
          _log(bt) {
            let dt;
            try {
              dt = typeof window > "u" ? void 0 : window
            } catch (tt) {
              return
            }
            for (var Kt = arguments.length, Wt = new Array(Kt > 1 ? Kt - 1 : 0), Dt = 1; Dt < Kt; Dt++) Wt[Dt - 1] = arguments[Dt];
            dt && (qt.DEBUG || dt.POSTHOG_DEBUG || jt) && !Yb(dt.console) && dt.console && ("__rrweb_original__" in dt.console[bt] ? dt.console[bt].__rrweb_original__ : dt.console[bt])(tt, ...Wt)
          },
          debug() {
            for (var tt = arguments.length, jt = new Array(tt), dt = 0; dt < tt; dt++) jt[dt] = arguments[dt];
            bt._log("debug", ...jt)
          },
          info() {
            for (var tt = arguments.length, jt = new Array(tt), dt = 0; dt < tt; dt++) jt[dt] = arguments[dt];
            bt._log("log", ...jt)
          },
          warn() {
            for (var tt = arguments.length, jt = new Array(tt), dt = 0; dt < tt; dt++) jt[dt] = arguments[dt];
            bt._log("warn", ...jt)
          },
          error() {
            for (var tt = arguments.length, jt = new Array(tt), dt = 0; dt < tt; dt++) jt[dt] = arguments[dt];
            bt._log("error", ...jt)
          },
          critical() {
            for (var jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
            console.error(tt, ...bt)
          },
          uninitializedWarning(tt) {
            bt.error(`You must initialize PostHog before calling ${tt}`)
          },
          createLogger: (jt, bt) => xW(`${tt} ${jt}`, bt)
        };
        return bt
      },
      hW = xW("[PostHog.js]"),
      ZW = hW.createLogger;

    function PW(tt, jt) {
      Rb(tt) && tt.forEach(jt)
    }

    function uW(tt, jt) {
      if (!Sb(tt))
        if (Rb(tt)) tt.forEach(jt);
        else if ((tt => tt instanceof FormData)(tt)) tt.forEach(((tt, bt) => jt(tt, bt)));
      else
        for (const bt in tt) rb.call(tt, bt) && jt(tt[bt], bt)
    }
    const gW = function(tt) {
      for (var jt = arguments.length, bt = new Array(jt > 1 ? jt - 1 : 0), dt = 1; dt < jt; dt++) bt[dt - 1] = arguments[dt];
      for (const qt of bt)
        for (const jt in qt) void 0 !== qt[jt] && (tt[jt] = qt[jt]);
      return tt
    };

    function XW(tt) {
      const jt = Object.keys(tt);
      let bt = jt.length;
      const dt = new Array(bt);
      for (; bt--;) dt[bt] = [jt[bt], tt[jt[bt]]];
      return dt
    }
    const EW = function(tt) {
        return function() {
          try {
            for (var jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
            return tt.apply(this, bt)
          } catch (tt) {
            hW.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), hW.critical(tt)
          }
        }
      },
      FW = function(tt) {
        const jt = {};
        return uW(tt, (function(tt, bt) {
          (Nb(tt) && tt.length > 0 || Mb(tt)) && (jt[bt] = tt)
        })), jt
      };

    function yW(tt) {
      const jt = zq({}, tt);
      for (const bt of ["name", "message", "stack", "cause", "errors"]) try {
        bt in tt && (jt[bt] = tt[bt])
      } catch (tt) {}
      return jt
    }
    const LW = ["herokuapp.com", "vercel.app", "netlify.app"];

    function kW(tt) {
      const jt = null == tt ? void 0 : tt.hostname;
      if (!Nb(jt)) return !1;
      const bt = jt.split(".").slice(-2).join(".");
      for (const dt of LW)
        if (bt === dt) return !1;
      return !0
    }

    function fW(tt, jt, bt, dt) {
      const {
        capture: qt = !1,
        passive: Kt = !0
      } = null != dt ? dt : {};
      null == tt || tt.addEventListener(jt, bt, {
        capture: qt,
        passive: Kt
      })
    }

    function wW(tt) {
      return "ph_toolbar_internal" === tt.name
    }
    const AW = tt => {
      if (tb) {
        try {
          const jt = tt + "=",
            bt = tb.cookie.split(";").filter((tt => tt.length));
          for (let tt = 0; bt.length > tt; tt++) {
            let dt = bt[tt];
            for (;
              " " == dt.charAt(0);) dt = dt.substring(1, dt.length);
            if (0 === dt.indexOf(jt)) return decodeURIComponent(dt.substring(jt.length, dt.length))
          }
        } catch (tt) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(tt) {
      return 0 > tt ? Math.ceil(tt) : Math.floor(tt)
    }), Number.isInteger || (Number.isInteger = function(tt) {
      return Mb(tt) && isFinite(tt) && Math.floor(tt) === tt
    });
    var tD = class tt {
        constructor(tt) {
          if (this.bytes = tt, 16 !== tt.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(jt, bt, dt, qt) {
          if (!Number.isInteger(jt) || !Number.isInteger(bt) || !Number.isInteger(dt) || !Number.isInteger(qt) || 0 > jt || 0 > bt || 0 > dt || 0 > qt || jt > 0xffffffffffff || bt > 4095 || dt > 1073741823 || qt > 4294967295) throw new RangeError("invalid field value");
          const Kt = new Uint8Array(16);
          return Kt[0] = jt / Math.pow(2, 40), Kt[1] = jt / Math.pow(2, 32), Kt[2] = jt / Math.pow(2, 24), Kt[3] = jt / Math.pow(2, 16), Kt[4] = jt / 256, Kt[5] = jt, Kt[6] = 112 | bt >>> 8, Kt[7] = bt, Kt[8] = 128 | dt >>> 24, Kt[9] = dt >>> 16, Kt[10] = dt >>> 8, Kt[11] = dt, Kt[12] = qt >>> 24, Kt[13] = qt >>> 16, Kt[14] = qt >>> 8, Kt[15] = qt, new tt(Kt)
        }
        toString() {
          let tt = "";
          for (let jt = 0; this.bytes.length > jt; jt++) tt = tt + (this.bytes[jt] >>> 4).toString(16) + (15 & this.bytes[jt]).toString(16), 3 !== jt && 5 !== jt && 7 !== jt && 9 !== jt || (tt += "-");
          if (36 !== tt.length) throw new Error("Invalid UUIDv7 was generated");
          return tt
        }
        clone() {
          return new tt(this.bytes.slice(0))
        }
        equals(tt) {
          return 0 === this.compareTo(tt)
        }
        compareTo(tt) {
          for (let jt = 0; 16 > jt; jt++) {
            const bt = this.bytes[jt] - tt.bytes[jt];
            if (0 !== bt) return Math.sign(bt)
          }
          return 0
        }
      },
      jD = class {
        generate() {
          const tt = this.generateOrAbort();
          if (!Yb(tt)) return tt;
          {
            this._timestamp = 0;
            const tt = this.generateOrAbort();
            if (Yb(tt)) throw new Error("Could not generate UUID after timestamp reset");
            return tt
          }
        }
        generateOrAbort() {
          const tt = (() => {
            const tt = Date.now();
            return Mb(tt) && isFinite(tt) ? Math.min(Math.max(Math.floor(tt), 0), 0xffffffffffff) : 0
          })();
          if (tt > this._timestamp) this._timestamp = tt, this._resetCounter();
          else {
            if (this._timestamp >= tt + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return tD.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new dD
        }
      };
    let bD = tt => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let jt = 0; tt.length > jt; jt++) tt[jt] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return tt
    };
    fj && !Yb(fj.crypto) && crypto.getRandomValues && (bD = tt => crypto.getRandomValues(tt));
    var dD = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (bD(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let qD;
    const KD = () => WD().toString(),
      WD = () => (qD || (qD = new jD)).generate();
    let DD = "";
    const aD = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let QD = null;
    const CD = {
      _is_supported() {
        if (!Ob(QD)) return QD;
        if (QD = !1, tb) try {
          const tt = `__ph_cookie_support_${KD()}`;
          CD._set(tt, "xyz"), QD = '"xyz"' === AW(tt), CD._remove(tt)
        } catch (dt) {
          QD = !1
        }
        return QD
      },
      _error(tt) {
        hW.error("cookieStore error: " + tt)
      },
      _get: AW,
      _parse(tt) {
        let jt;
        try {
          jt = JSON.parse(CD._get(tt)) || {}
        } catch (tt) {}
        return jt
      },
      _set(tt, jt, bt, dt, qt) {
        if (!tb) return !1;
        try {
          let Kt = "",
            Wt = "";
          const Dt = function(tt, jt) {
            if (jt) {
              let jt = function(tt) {
                let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tb;
                if (DD) return DD;
                if (!jt) return "";
                if (["localhost", "127.0.0.1"].includes(tt)) return "";
                const bt = tt.split(".");
                let dt = Math.min(bt.length, 8);
                const qt = "dmn_chk_" + KD();
                for (; !DD && dt--;) {
                  const tt = bt.slice(dt).join("."),
                    Kt = qt + "=1;domain=." + tt + ";path=/";
                  jt.cookie = Kt + ";max-age=3", jt.cookie.includes(qt) && (jt.cookie = Kt + ";max-age=0", DD = tt)
                }
                return DD
              }(tt);
              if (!jt) {
                const bt = (tt => {
                  const jt = tt.match(aD);
                  return jt ? jt[0] : ""
                })(tt);
                bt !== jt && hW.info("Warning: cookie subdomain discovery mismatch", bt, jt), jt = bt
              }
              return jt ? "; domain=." + jt : ""
            }
            return ""
          }(tb.location.hostname, dt);
          if (bt) {
            const tt = new Date;
            tt.setTime(tt.getTime() + 864e5 * bt), Kt = "; expires=" + tt.toUTCString()
          }
          qt && (Wt = "; secure");
          const Qt = tt + "=" + encodeURIComponent(JSON.stringify(jt)) + Kt + "; SameSite=Lax; path=/" + Dt + Wt;
          return Qt.length > 3686.4 && hW.warn("cookieStore warning: large cookie, len=" + Qt.length), tb.cookie = Qt, !0
        } catch (tt) {
          return !1
        }
      },
      _remove(tt, jt) {
        if ((null == tb ? void 0 : tb.cookie) && (!jt || !Ob(AW(tt)))) try {
          CD._set(tt, "", -1, jt)
        } catch (tt) {
          return
        }
      }
    };
    let JD = null;
    const VD = {
        _is_supported() {
          if (!Ob(JD)) return JD;
          let tt = !0;
          if (Yb(fj)) tt = !1;
          else try {
            const jt = "__mplssupport__";
            VD._set(jt, "xyz"), '"xyz"' !== VD._get(jt) && (tt = !1), VD._remove(jt)
          } catch (qt) {
            tt = !1
          }
          return tt || hW.error("localStorage unsupported; falling back to cookie store"), JD = tt, tt
        },
        _error(tt) {
          hW.error("localStorage error: " + tt)
        },
        _get(tt) {
          try {
            return null == fj ? void 0 : fj.localStorage.getItem(tt)
          } catch (tt) {
            VD._error(tt)
          }
          return null
        },
        _parse(tt) {
          try {
            return JSON.parse(VD._get(tt)) || {}
          } catch (tt) {}
          return null
        },
        _set(tt, jt) {
          try {
            return null == fj || fj.localStorage.setItem(tt, JSON.stringify(jt)), !0
          } catch (tt) {
            VD._error(tt)
          }
          return !1
        },
        _remove(tt) {
          try {
            null == fj || fj.localStorage.removeItem(tt)
          } catch (tt) {
            VD._error(tt)
          }
        }
      },
      pD = [nt, Dt, It, Qt, it, Vt, Jt, Ct, ot],
      ID = [Nt, Yt, At, tj, Nj, Yj, Ht, ij],
      TD = tt => tt + "_cpm",
      nD = ["__proto__", "constructor", "prototype"],
      oD = tt => {
        if (!lb(tt)) return {};
        const jt = {};
        return Object.keys(tt).forEach((bt => {
          -1 === nD.indexOf(bt) && (jt[bt] = tt[bt])
        })), jt
      },
      rD = function(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const bt = {};
        return [...ID, ...jt].forEach((jt => {
          const dt = tt[jt];
          Yb(dt) || Ob(dt) || "" === dt || (bt[jt] = dt)
        })), bt
      },
      iD = tt => {
        let jt = 5381,
          bt = 2166136261;
        for (let dt = 0; tt.length > dt; dt++) {
          const qt = tt.charCodeAt(dt);
          jt = 33 * jt ^ qt, bt = Math.imul(bt ^ qt, 16777619)
        }
        return tt.length.toString(36) + "." + (jt >>> 0).toString(36) + "." + (bt >>> 0).toString(36)
      },
      RD = (tt, jt) => ({
        p: jt,
        f: iD(JSON.stringify(tt))
      }),
      zD = (tt, jt) => {
        if (!jt) return {
          properties: [],
          isValid: !1
        };
        try {
          const bt = CD._parse(TD(tt)),
            dt = (null == bt ? void 0 : bt.f) === iD(jt) && Rb(bt.p);
          return {
            properties: dt ? bt.p : [],
            isValid: dt
          }
        } catch (tt) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      lD = (tt, jt) => jt + "|" + (CD._get(TD(tt)) || ""),
      BD = {},
      YD = {
        _is_supported: () => !0,
        _error(tt) {
          hW.error("memoryStorage error: " + tt)
        },
        _get: tt => tt in BD ? BD[tt] : null,
        _parse: tt => tt in BD ? BD[tt] : null,
        _set: (tt, jt) => (BD[tt] = jt, !0),
        _remove(tt) {
          delete BD[tt]
        }
      };
    let ND = null;
    const vD = {
      _is_supported() {
        if (!Ob(ND)) return ND;
        if (ND = !0, Yb(fj)) ND = !1;
        else try {
          const tt = "__support__";
          vD._set(tt, "xyz"), '"xyz"' !== vD._get(tt) && (ND = !1), vD._remove(tt)
        } catch (dt) {
          ND = !1
        }
        return ND
      },
      _error(tt) {
        hW.error("sessionStorage error: ", tt)
      },
      _get(tt) {
        try {
          return null == fj ? void 0 : fj.sessionStorage.getItem(tt)
        } catch (tt) {
          vD._error(tt)
        }
        return null
      },
      _parse(tt) {
        try {
          return JSON.parse(vD._get(tt)) || null
        } catch (tt) {}
        return null
      },
      _set(tt, jt) {
        try {
          return null == fj || fj.sessionStorage.setItem(tt, JSON.stringify(jt)), !0
        } catch (tt) {
          vD._error(tt)
        }
        return !1
      },
      _remove(tt) {
        try {
          null == fj || fj.sessionStorage.removeItem(tt)
        } catch (tt) {
          vD._error(tt)
        }
      }
    };
    var OD = class {
      constructor(tt) {
        this._instance = tt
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
      optInOut(tt) {
        this.nT._set(this._storageKey, tt ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.nT._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: tt,
          opt_out_capturing_cookie_prefix: jt,
          consent_persistence_name: bt
        } = this._instance.config;
        return bt || (jt ? jt + tt : "__ph_opt_in_out_" + tt)
      }
      get _storedConsent() {
        const tt = this.nT._get(this._storageKey);
        return Pb(tt) ? 1 : pb(ub, tt) ? 0 : -1
      }
      get nT() {
        const tt = this._config.opt_out_capturing_persistence_type,
          jt = "localStorage" === tt ? VD : CD,
          bt = jt._is_supported() ? jt : YD;
        if (!this._persistentStore || this._persistentStore !== bt) {
          this._persistentStore = bt;
          const jt = "localStorage" === tt ? CD : VD;
          jt._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(Pb(jt._get(this._storageKey))), jt._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == Aj ? void 0 : Aj.doNotTrack, null == Aj ? void 0 : Aj.msDoNotTrack, ab.doNotTrack, null == Aj ? void 0 : Aj.globalPrivacyControl].some((tt => Pb(tt)))
      }
    };

    function SD(tt, jt) {
      var bt;
      const dt = null == tt || null === (bt = tt.config) || void 0 === bt ? void 0 : bt.get_current_url;
      if (!zb(dt)) return jt;
      try {
        const tt = dt(jt);
        return Nb(tt) && tt ? tt : jt
      } catch (tt) {
        return hW.error("Error in get_current_url, falling back to window.location.href", tt), jt
      }
    }

    function MD(tt) {
      var jt;
      return tt instanceof Element && ("__POSTHOG_TOOLBAR__" === tt.id || !!(null === (jt = tt.closest) || void 0 === jt ? void 0 : jt.call(tt, ".toolbar-global-fade-container")))
    }

    function HD(tt) {
      return !!tt && 1 === tt.nodeType
    }

    function cD(tt, jt) {
      return !!tt && !!tt.tagName && tt.tagName.toLowerCase() === jt.toLowerCase()
    }

    function sD(tt) {
      return !!tt && 3 === tt.nodeType
    }

    function mD(tt) {
      return !!tt && 11 === tt.nodeType && HD(tt.host)
    }

    function eD(tt) {
      return tt ? Ib(tt).split(/\s+/) : []
    }

    function UD(tt, jt) {
      const bt = function(tt) {
        var jt;
        const bt = null == fj || null === (jt = fj.location) || void 0 === jt ? void 0 : jt.href;
        return Yb(bt) ? void 0 : SD(tt, bt)
      }(jt);
      return !!(bt && tt && tt.some((tt => bt.match(tt))))
    }

    function GD(tt) {
      let jt = "";
      switch (typeof tt.className) {
        case "string":
          jt = tt.className;
          break;
        case "object":
          jt = (tt.className && "baseVal" in tt.className ? tt.className.baseVal : null) || tt.getAttribute("class") || "";
          break;
        default:
          jt = ""
      }
      return eD(jt)
    }

    function xD(tt) {
      return Sb(tt) ? null : Ib(tt).split(/(\s+)/).filter((tt => Ta(tt))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function hD(tt) {
      let jt = "";
      return Wa(tt) && !Da(tt) && tt.childNodes && tt.childNodes.length && uW(tt.childNodes, (function(tt) {
        var bt;
        sD(tt) && tt.textContent && (jt += null !== (bt = xD(tt.textContent)) && void 0 !== bt ? bt : "")
      })), Ib(jt)
    }

    function ZD(tt) {
      var jt;
      return Yb(tt.target) ? tt.srcElement || null : (null === (jt = tt.target) || void 0 === jt ? void 0 : jt.shadowRoot) ? tt.composedPath()[0] || null : tt.target || null
    }
    const PD = ["a", "button", "form", "input", "select", "textarea", "label"];

    function uD(tt, jt) {
      const bt = tt.matches || tt.matchesSelector || tt.msMatchesSelector || tt.mozMatchesSelector || tt.webkitMatchesSelector || tt.oMatchesSelector;
      try {
        return !!bt && bt.call(tt, jt)
      } catch (tt) {
        return !1
      }
    }

    function gD(tt, jt) {
      if (Yb(jt)) return !0;
      for (const bt of tt)
        if (jt.some((tt => uD(bt, tt)))) return !0;
      return !1
    }

    function XD(tt) {
      const jt = tt.parentNode;
      return !(!jt || !HD(jt)) && jt
    }
    const ED = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      FD = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      yD = [...FD, "+", "-", "\u2212", "\u2013"],
      LD = yD.length + 10,
      kD = ["button", "a", "input", "select", "textarea", "label"],
      fD = ["button", "link", "tab", "menuitem", "option"],
      wD = (tt, jt) => /[a-z0-9]/i.test(jt) ? pb(yD, jt) ? new RegExp(`\\b${jt}\\b`).test(tt) : tt.includes(jt) : tt === jt,
      AD = tt => pb(kD, tt.tagName.toLowerCase()) || pb(fD, (tt.getAttribute("role") || "").toLowerCase());

    function ta(tt) {
      let jt = "",
        bt = "";
      const dt = tt => {
        HD(tt) && Wa(tt) && !Da(tt) && (jt += ` ${hD(tt)}`, bt = bt || tt.getAttribute("aria-label") || "", uW(tt.childNodes, dt))
      };
      dt(tt), jt = Ib(jt.replace(/\s+/g, " "));
      const qt = (Ta(jt) ? jt : "").toLowerCase(),
        Kt = tt.getAttribute("aria-label") || (qt ? "" : bt);
      return {
        safeText: qt,
        ariaLabel: Ib(Kt).toLowerCase()
      }
    }
    const ja = [".ph-no-rageclick", ".ph-no-capture"],
      ba = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function da(tt, jt) {
      if (!fj || qa(tt)) return !1;
      let bt, dt, qt;
      var Kt, Wt;
      if (cb(jt) ? (bt = !!jt && ja, dt = void 0, qt = !1) : (bt = null !== (Kt = null == jt ? void 0 : jt.css_selector_ignorelist) && void 0 !== Kt ? Kt : ja, dt = null == jt ? void 0 : jt.content_ignorelist, qt = null !== (Wt = null == jt ? void 0 : jt.ignore_text_selection) && void 0 !== Wt && Wt), !1 === bt) return !1;
      if (qt && function(tt) {
          return !(!tt || !HD(tt)) && (!!cD(tt, "textarea") || (cD(tt, "input") ? pb(ba, (tt.getAttribute("type") || "").toLowerCase()) : function(tt) {
            var jt;
            if (tt.isContentEditable) return !0;
            const bt = null === (jt = tt.getAttribute) || void 0 === jt ? void 0 : jt.call(tt, "contenteditable");
            return "true" === bt || "" === bt
          }(tt)))
        }(tt)) return !1;
      const {
        targetElementList: Dt
      } = Ka(tt, !1);
      return !(dt && function(tt, jt) {
        let bt, {
          safeText: dt,
          ariaLabel: qt
        } = jt;
        if (!0 === tt) bt = FD;
        else {
          if (!Rb(tt)) return !1;
          if (tt.length > LD) return hW.error(`[PostHog] content_ignorelist array cannot exceed ${LD} items. Use css_selector_ignorelist for more complex matching.`), !1;
          bt = tt.map((tt => tt.toLowerCase()))
        }
        return bt.some((tt => wD(dt, tt) || wD(qt, tt)))
      }(dt, function(tt, jt) {
        for (const bt of jt)
          if (AD(bt)) return ta(bt);
        for (const bt of jt) {
          try {
            if ("pointer" !== (null == fj ? void 0 : fj.getComputedStyle(bt).getPropertyValue("cursor"))) break
          } catch (tt) {
            break
          }
          const jt = ta(bt);
          if (jt.safeText || jt.ariaLabel) return jt
        }
        return ta(tt)
      }(tt, Dt)) || gD(Dt, bt))
    }
    const qa = tt => !tt || cD(tt, "html") || !HD(tt),
      Ka = (tt, jt) => {
        if (!fj || qa(tt)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let bt = !1;
        const dt = [tt];
        let qt = tt;
        for (; qt.parentNode && !cD(qt, "body");) {
          if (mD(qt.parentNode)) {
            dt.push(qt.parentNode.host), qt = qt.parentNode.host;
            continue
          }
          const Kt = XD(qt);
          if (!Kt) break;
          if (jt || PD.indexOf(Kt.tagName.toLowerCase()) > -1) bt = !0;
          else try {
            const tt = fj.getComputedStyle(Kt);
            tt && "pointer" === tt.getPropertyValue("cursor") && (bt = !0)
          } catch (tt) {}
          dt.push(Kt), qt = Kt
        }
        return {
          parentIsUsefulElement: bt,
          targetElementList: dt
        }
      };

    function Wa(tt) {
      const jt = new Set;
      let bt = 0;
      for (let Kt = tt; Kt.parentNode && !cD(Kt, "body"); Kt = Kt.parentNode) {
        if (bt++ >= 1e3 || jt.has(Kt)) return !1;
        jt.add(Kt);
        const tt = GD(Kt);
        if (pb(tt, "ph-sensitive") || pb(tt, "ph-no-capture")) return !1
      }
      if (pb(GD(tt), "ph-include")) return !0;
      const dt = tt.type || "";
      if (Nb(dt)) switch (dt.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const qt = tt.name || tt.id || "";
      return !Nb(qt) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(qt.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function Da(tt) {
      return !!(cD(tt, "input") && !["button", "checkbox", "submit", "reset"].includes(tt.type) || cD(tt, "select") || cD(tt, "textarea") || "true" === tt.getAttribute("contenteditable"))
    }
    const aa = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      Qa = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      Ca = [16, 15, 14, 13],
      Ja = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      Va = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      pa = /[0-9A-Za-z_]/;

    function Ia(tt) {
      let jt = 0,
        bt = !1;
      for (let dt = tt.length - 1; dt >= 0; dt--) {
        let qt = tt.charCodeAt(dt) - 48;
        bt && (qt *= 2, qt > 9 && (qt -= 9)), jt += qt, bt = !bt
      }
      return jt % 10 == 0
    }

    function Ta(tt) {
      let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (Sb(tt)) return !1;
      if (Nb(tt)) {
        if (tt = Ib(tt), jt ? aa.test((tt || "").replace(/[- ]/g, "")) : function(tt) {
            let jt;
            for (Qa.lastIndex = 0; jt = Qa.exec(tt);) {
              const tt = jt[2];
              if (!tt) continue;
              const bt = tt.replace(/[- ]/g, "");
              for (let jt = 0; bt.length > jt; jt++)
                for (const tt of Ca) {
                  const dt = jt + tt;
                  if (bt.length >= dt) {
                    const tt = bt.slice(jt, dt);
                    if (aa.test(tt) && Ia(tt)) return !0
                  }
                }
            }
            return !1
          }(tt)) return !1;
        if (jt ? Ja.test(tt) : function(tt) {
            let jt;
            for (Va.lastIndex = 0; jt = Va.exec(tt);) {
              const tt = jt[1],
                bt = jt[3];
              if (!(tt && bt && pa.test(tt) && pa.test(bt))) return !0
            }
            return !1
          }(tt)) return !1
      }
      return !0
    }

    function na(tt) {
      let jt = hD(tt);
      return jt = `${jt} ${oa(tt)}`.trim(), Ta(jt) ? jt : ""
    }

    function oa(tt) {
      let jt = "";
      return tt && tt.childNodes && tt.childNodes.length && uW(tt.childNodes, (function(tt) {
        var bt;
        if (tt && "span" === (null === (bt = tt.tagName) || void 0 === bt ? void 0 : bt.toLowerCase())) try {
          const bt = hD(tt);
          jt = `${jt} ${bt}`.trim(), tt.childNodes && tt.childNodes.length && (jt = `${jt} ${oa(tt)}`.trim())
        } catch (tt) {
          hW.error("[AutoCapture]", tt)
        }
      })), jt
    }

    function ra(tt) {
      return tt.replace(/"|\\"/g, '\\"')
    }

    function ia(tt) {
      const jt = tt.attr__class;
      if (jt) return Rb(jt) ? jt : eD(jt)
    }
    const Ra = ZW("[Dead Clicks]"),
      za = () => !0,
      la = tt => {
        var jt;
        const bt = !!(null === (jt = tt.instance.persistence) || void 0 === jt ? void 0 : jt.get_property(Pt)),
          dt = tt.instance.config.capture_dead_clicks;
        return cb(dt) ? dt : !!lb(dt) || bt
      };
    var Ba = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(tt, jt, bt) {
        this.instance = tt, this.isEnabled = jt, this.onCapture = bt, this.startIfEnabledOrStop()
      }
      onRemoteConfig(tt) {
        if (!tt.ok) return;
        const jt = tt.config;
        "captureDeadClicks" in jt && (this.instance.persistence && this.instance.persistence.register({
          [Pt]: jt.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(tt) {
        var jt, bt, dt;
        (null === (jt = ab.__PosthogExtensions__) || void 0 === jt ? void 0 : jt.initDeadClicksAutocapture) ? tt(): null === (bt = ab.__PosthogExtensions__) || void 0 === bt || null === (dt = bt.loadExternalDependency) || void 0 === dt || dt.call(bt, this.instance, "dead-clicks-autocapture", (jt => {
          jt ? Ra.error("failed to load script", jt) : tt()
        }))
      }
      _start() {
        var tt;
        if (tb) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (tt = ab.__PosthogExtensions__) || void 0 === tt ? void 0 : tt.initDeadClicksAutocapture)) {
            const tt = lb(this.instance.config.capture_dead_clicks) ? zq({}, this.instance.config.capture_dead_clicks) : {};
            tt.__onCapture = this.onCapture, this.onCapture && (tt.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = ab.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, tt), this._lazyLoadedDeadClicksAutocapture.start(tb), Ra.info("starting...")
          }
        } else Ra.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, Ra.info("stopping..."))
      }
    };
    const Ya = ZW("[SegmentIntegration]");

    function Na(tt, jt) {
      let bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const dt = tt.config.segment;
      if (!dt) return jt();
      const {
        analytics: qt,
        filterProperties: Kt
      } = (tt => zb(tt.register))(Wt = dt) ? {
        analytics: Wt
      } : Wt;
      var Wt;
      ! function(tt, jt, bt, dt) {
        const qt = jt => {
            const qt = () => jt.anonymousId() || KD();
            tt.config.get_device_id = qt, dt && jt.id() && (tt.register({
              distinct_id: jt.id(),
              $device_id: qt()
            }), tt.persistence.set_property(ij, gj)), bt(dt ? void 0 : jt.anonymousId() || void 0)
          },
          Kt = jt.user();
        "then" in Kt && zb(Kt.then) ? Kt.then(qt) : qt(Kt)
      }(tt, qt, (bt => {
        qt.register(function(tt, jt) {
          let {
            filterProperties: bt
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || Ya.warn("This browser does not have Promise support, and can not use the segment integration");
          const dt = (dt, qt) => {
            if (!qt) return dt;
            const Kt = !!jt && dt.event.anonymousId === jt && !dt.event.userId;
            Kt || dt.event.userId || dt.event.anonymousId === tt.get_distinct_id() || (Ya.info("No userId set, resetting PostHog"), tt.reset()), Kt || (jt = void 0), dt.event.userId && dt.event.userId !== tt.get_distinct_id() && (Ya.info("UserId set, identifying with PostHog"), tt.identify(dt.event.userId));
            let Wt = tt.calculateEventProperties(qt, dt.event.properties);
            if (!Sb(bt)) {
              const tt = dt.event.properties || {},
                jt = {};
              for (const bt of Object.keys(Wt)) rb.call(tt, bt) || (jt[bt] = Wt[bt]);
              const qt = ((tt, jt) => {
                const bt = Rb(tt) ? tt : [tt];
                let dt = zq({}, jt);
                for (const qt of bt) try {
                  if (dt = qt(dt), Sb(dt)) return null
                } catch (tt) {
                  return Ya.error("Error in Segment filterProperties:", tt), null
                }
                return dt
              })(bt, jt);
              if (Sb(qt)) return dt;
              Wt = qt
            }
            return dt.event.properties = Object.assign({}, Wt, dt.event.properties), dt
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: tt => dt(tt, tt.event.event),
            page: tt => dt(tt, Fj),
            identify: tt => dt(tt, Lj),
            screen: tt => dt(tt, "$screen")
          }
        }(tt, bt, {
          filterProperties: Kt
        })).then((() => {
          jt()
        }), (tt => {
          Ya.error("Failed to register the Segment integration", tt), jt()
        }))
      }), bt)
    }
    const va = "posthog-js";

    function Oa(tt) {
      let {
        organization: jt,
        projectId: bt,
        prefix: dt,
        severityAllowList: qt = ["error"],
        sendExceptionsToPostHog: Kt = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return Wt => {
        var Dt, Qt, Ct, Jt, Vt;
        if ("*" !== qt && !qt.includes(Wt.level) || !tt.__loaded) return Wt;
        Wt.tags || (Wt.tags = {});
        const pt = tt.requestRouter.endpointFor("ui", `/project/${tt.config.token}/person/${tt.get_distinct_id()}`);
        Wt.tags["PostHog Person URL"] = pt, tt.sessionRecordingStarted() && (Wt.tags["PostHog Recording URL"] = tt.get_session_replay_url({
          withTimestamp: !0
        }));
        const It = (null === (Dt = Wt.exception) || void 0 === Dt ? void 0 : Dt.values) || [],
          Tt = It.map((tt => zq(zq({}, tt), {}, {
            stacktrace: tt.stacktrace ? zq(zq({}, tt.stacktrace), {}, {
              type: "raw",
              frames: (tt.stacktrace.frames || []).map((tt => zq(zq({}, tt), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          nt = {
            $exception_message: (null === (Qt = It[0]) || void 0 === Qt ? void 0 : Qt.value) || Wt.message,
            $exception_type: null === (Ct = It[0]) || void 0 === Ct ? void 0 : Ct.type,
            $exception_level: Wt.level,
            $exception_list: Tt,
            $sentry_event_id: Wt.event_id,
            $sentry_exception: Wt.exception,
            $sentry_exception_message: (null === (Jt = It[0]) || void 0 === Jt ? void 0 : Jt.value) || Wt.message,
            $sentry_exception_type: null === (Vt = It[0]) || void 0 === Vt ? void 0 : Vt.type,
            $sentry_tags: Wt.tags
          };
        var ot;
        return jt && bt && (nt.$sentry_url = (dt || "https://sentry.io/organizations/") + jt + "/issues/?project=" + bt + "&query=" + Wt.event_id), Kt && (null === (ot = tt.exceptions) || void 0 === ot || ot.sendExceptionEvent(nt)), Wt
      }
    }
    var Sa = class {
        constructor(tt, jt, bt, dt, qt, Kt) {
          this.name = va, this.setupOnce = function(Wt) {
            Wt(Oa(tt, {
              organization: jt,
              projectId: bt,
              prefix: dt,
              severityAllowList: qt,
              sendExceptionsToPostHog: null == Kt || Kt
            }))
          }
        }
      },
      Ma = class {
        constructor(tt) {
          this._onSessionIdChange = (tt, jt, bt) => {
            bt && (bt.noSessionId || bt.activityTimeout || bt.sessionPastMaximumLength || bt.crossTabAdoption) && (hW.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: tt,
              changeReason: bt
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = tt, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var tt;
          this._unsubscribeSessionId = null === (tt = this._instance.sessionManager) || void 0 === tt ? void 0 : tt.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var tt;
          null === (tt = this._unsubscribeSessionId) || void 0 === tt || tt.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(tt, jt) {
          var bt;
          const dt = this._previousPageViewProperties(tt, jt);
          return this._currentPageview = {
            pathname: null !== (bt = null == fj ? void 0 : fj.location.pathname) && void 0 !== bt ? bt : "",
            pageViewId: jt,
            timestamp: tt
          }, this._instance.scrollManager.resetContext(), dt
        }
        doPageLeave(tt) {
          var jt;
          return this._previousPageViewProperties(tt, null === (jt = this._currentPageview) || void 0 === jt ? void 0 : jt.pageViewId)
        }
        doEvent() {
          var tt;
          return {
            $pageview_id: null === (tt = this._currentPageview) || void 0 === tt ? void 0 : tt.pageViewId
          }
        }
        _previousPageViewProperties(tt, jt) {
          const bt = this._currentPageview;
          if (!bt) return {
            $pageview_id: jt
          };
          let dt = {
            $pageview_id: jt,
            $prev_pageview_id: bt.pageViewId
          };
          const qt = this._instance.scrollManager.getContext();
          if (qt && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: tt,
              lastScrollY: jt,
              maxScrollY: bt,
              maxContentHeight: Kt,
              lastContentY: Wt,
              maxContentY: Dt
            } = qt;
            if (!(Yb(tt) || Yb(jt) || Yb(bt) || Yb(Kt) || Yb(Wt) || Yb(Dt))) {
              tt = Math.ceil(tt), jt = Math.ceil(jt), bt = Math.ceil(bt), Kt = Math.ceil(Kt), Wt = Math.ceil(Wt), Dt = Math.ceil(Dt);
              const qt = tt > 1 ? Lb(jt / tt, 0, 1, hW) : 1,
                Qt = tt > 1 ? Lb(bt / tt, 0, 1, hW) : 1,
                Ct = Kt > 1 ? Lb(Wt / Kt, 0, 1, hW) : 1,
                Jt = Kt > 1 ? Lb(Dt / Kt, 0, 1, hW) : 1;
              dt = gW(dt, {
                $prev_pageview_last_scroll: jt,
                $prev_pageview_last_scroll_percentage: qt,
                $prev_pageview_max_scroll: bt,
                $prev_pageview_max_scroll_percentage: Qt,
                $prev_pageview_last_content: Wt,
                $prev_pageview_last_content_percentage: Ct,
                $prev_pageview_max_content: Dt,
                $prev_pageview_max_content_percentage: Jt
              })
            }
          }
          return bt.pathname && (dt.$prev_pageview_pathname = bt.pathname), bt.timestamp && (dt.$prev_pageview_duration = (tt.getTime() - bt.timestamp.getTime()) / 1e3), dt
        }
      };
    const Ha = ["flags", "surveys"],
      ca = {
        [Bt]: {
          exposure: "hidden"
        },
        [Ot]: {
          exposure: "hidden"
        },
        [St]: {
          exposure: "hidden"
        },
        [mt]: {
          exposure: "hidden"
        },
        [Ht]: {
          exposure: "hidden"
        },
        [st]: {
          exposure: "hidden"
        },
        [et]: {
          exposure: "event"
        },
        [Ut]: {
          exposure: "hidden"
        },
        [gt]: {
          exposure: "hidden"
        },
        [Gt]: {
          exposure: "event"
        },
        [xt]: {
          exposure: "hidden"
        },
        [ht]: {
          exposure: "event"
        },
        [Zt]: {
          exposure: "event"
        },
        [Pt]: {
          exposure: "event"
        },
        [ut]: {
          exposure: "hidden"
        },
        [Xt]: {
          exposure: "event"
        },
        [Et]: {
          exposure: "hidden"
        },
        [Ft]: {
          exposure: "hidden"
        },
        [At]: {
          exposure: "hidden"
        },
        [tj]: {
          exposure: "event"
        },
        [yt]: {
          exposure: "event",
          shouldSkipFromEventProperties: tt => Ob(tt)
        },
        [jj]: {
          exposure: "event"
        },
        [bj]: {
          exposure: "event"
        },
        [dj]: {
          exposure: "event"
        },
        [qj]: {
          exposure: "event"
        },
        [Kj]: {
          exposure: "hidden"
        },
        [It]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Dt]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Wt]: {
          exposure: "hidden"
        },
        [Qt]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [it]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Vt]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [pt]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Rt]: {
          exposure: "hidden"
        },
        [zt]: {
          exposure: "hidden"
        },
        [nt]: {
          exposure: "hidden"
        },
        [Tt]: {
          exposure: "hidden"
        },
        [Dj]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [aj]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [Qj]: {
          exposure: "event"
        },
        [Cj]: {
          exposure: "hidden"
        },
        [Jj]: {
          exposure: "hidden"
        },
        [Vj]: {
          exposure: "hidden"
        },
        [pj]: {
          exposure: "hidden"
        },
        [Ij]: {
          exposure: "hidden"
        },
        [Tj]: {
          exposure: "event"
        },
        [nj]: {
          exposure: "event"
        },
        [oj]: {
          exposure: "event"
        },
        [rj]: {
          exposure: "event"
        },
        [ot]: {
          exposure: "hidden"
        },
        [rt]: {
          exposure: "hidden"
        },
        [Wj]: {
          exposure: "event"
        },
        [Ct]: {
          exposure: "hidden"
        },
        [Jt]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [ij]: {
          exposure: "hidden"
        },
        [Rj]: {
          exposure: "hidden"
        },
        [zj]: {
          exposure: "hidden"
        },
        [lj]: {
          exposure: "hidden"
        },
        [Bj]: {
          exposure: "hidden"
        },
        [Yj]: {
          exposure: "hidden"
        },
        [Nj]: {
          exposure: "hidden"
        },
        [Lt]: {
          exposure: "event"
        },
        [kt]: {
          exposure: "event"
        },
        [ft]: {
          exposure: "event"
        },
        [wt]: {
          exposure: "event"
        },
        [Sj]: {
          exposure: "event"
        },
        [Mj]: {
          exposure: "event"
        },
        [Hj]: {
          exposure: "hidden"
        },
        [cj]: {
          exposure: "hidden"
        },
        [sj]: {
          exposure: "hidden"
        },
        [mj]: {
          exposure: "hidden"
        },
        [ej]: {
          exposure: "hidden"
        },
        [Uj]: {
          exposure: "hidden"
        },
        [Gj]: {
          exposure: "hidden"
        },
        [xj]: {
          exposure: "hidden"
        },
        [hj]: {
          exposure: "hidden"
        },
        [Zj]: {
          exposure: "event"
        }
      },
      sa = [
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
      ma = tt => {
        const jt = ca[tt];
        if (jt) return jt;
        for (const [bt, dt] of sa)
          if (0 === tt.indexOf(bt)) return dt
      };

    function ea() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (dt) {
        return
      }
    }
    const Ua = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (dt) {
          return !1
        }
      },
      Ga = (tt, jt) => tt >= jt && Ua(),
      xa = (tt, jt, bt, dt) => {
        if (0 === tt) {
          if (Ua()) {
            const tt = jt + 1;
            return tt === bt && dt(), tt
          }
          return jt
        }
        return 0
      },
      ha = (tt, jt) => {
        try {
          let bt;
          return JSON.stringify(tt, ((tt, jt) => {
            var dt;
            return Gb(jt) ? (null !== (dt = bt) && void 0 !== dt || (bt = new WeakMap), bt.has(jt) || bt.set(jt, yW(jt)), bt.get(jt)) : "bigint" == typeof jt ? jt.toString() : jt
          }), jt)
        } catch (jt) {
          return nb(tt)
        }
      },
      Za = tt => {
        const jt = null == tb ? void 0 : tb.createElement("a");
        return Yb(jt) ? null : (jt.href = tt, jt)
      },
      Pa = function(tt, jt) {
        const bt = ((tt.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let dt;
        for (let qt = 0; bt.length > qt; qt++) {
          const tt = bt[qt].split("=");
          if (tt[0] === jt) {
            dt = tt;
            break
          }
        }
        if (!Rb(dt) || 2 > dt.length) return "";
        {
          let tt = dt[1];
          try {
            tt = decodeURIComponent(tt)
          } catch (jt) {
            hW.error("Skipping decoding for malformed query param: " + tt)
          }
          return tt.replace(/\+/g, " ")
        }
      },
      ua = function(tt, jt, bt) {
        if (!tt || !jt || !jt.length) return tt;
        const dt = tt.split("#"),
          qt = dt[1],
          Kt = (dt[0] || "").split("?"),
          Wt = Kt[1],
          Dt = Kt[0],
          Qt = (Wt || "").split("&"),
          Ct = [];
        for (let Vt = 0; Qt.length > Vt; Vt++) {
          const tt = Qt[Vt].split("=");
          Rb(tt) && (jt.includes(tt[0]) ? Ct.push(tt[0] + "=" + bt) : Ct.push(Qt[Vt]))
        }
        let Jt = Dt;
        return null != Wt && (Jt += "?" + Ct.join("&")), null != qt && (Jt += "#" + qt), Jt
      },
      ga = function(tt, jt) {
        const bt = tt.match(new RegExp(jt + "=([^&]*)"));
        return bt ? bt[1] : null
      },
      Xa = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      Ea = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...Xa],
      Fa = "<masked>",
      ya = ["li_fat_id"];

    function La(tt, jt, bt) {
      if (!tb) return {};
      const dt = jt ? [...Xa, ...bt || []] : [],
        qt = ka(ua(tb.URL, dt, Fa), tt),
        Kt = function() {
          const tt = {};
          return uW(ya, (function(jt) {
            const bt = AW(jt);
            tt[jt] = bt || null
          })), tt
        }();
      return gW(Kt, qt)
    }

    function ka(tt, jt) {
      const bt = Ea.concat(jt || []),
        dt = {};
      return uW(bt, (function(jt) {
        const bt = Pa(tt, jt);
        dt[jt] = bt || null
      })), dt
    }

    function fa(tt) {
      const jt = function(tt) {
          return tt ? 0 === tt.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === tt.search("https?://(.*)bing.com") ? "bing" : 0 === tt.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === tt.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(tt),
        bt = "yahoo" != jt ? "q" : "p",
        dt = {};
      if (!Ob(jt)) {
        dt.$search_engine = jt;
        const tt = tb ? Pa(tb.referrer, bt) : "";
        tt.length && (dt.ph_keyword = tt)
      }
      return dt
    }

    function wa() {
      return navigator.language || navigator.userLanguage
    }

    function Aa() {
      const tt = wa();
      return "string" == typeof tt ? tt.split("-")[0] : void 0
    }
    const tQ = "$direct";

    function jQ() {
      return (null == tb ? void 0 : tb.referrer) || tQ
    }

    function bQ(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const dt = tt ? [...Xa, ...jt || []] : [],
        qt = bt ? pq(null == jb ? void 0 : jb.href) : null == jb ? void 0 : jb.href,
        Kt = null == qt ? void 0 : qt.substring(0, 1e3);
      return {
        r: jQ().substring(0, 1e3),
        u: Kt ? ua(Kt, dt, Fa) : void 0
      }
    }

    function dQ(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var bt;
      const {
        r: dt,
        u: qt
      } = tt, Kt = jt ? pq(qt) : qt, Wt = {
        $referrer: dt,
        $referring_domain: null == dt ? void 0 : dt == tQ ? tQ : null === (bt = Za(dt)) || void 0 === bt ? void 0 : bt.host
      };
      if (Kt) {
        Wt.$current_url = Kt;
        const tt = Za(Kt);
        Wt.$host = null == tt ? void 0 : tt.host, Wt.$pathname = null == tt ? void 0 : tt.pathname;
        const jt = ka(Kt);
        gW(Wt, jt)
      }
      if (dt) {
        const tt = fa(dt);
        gW(Wt, tt)
      }
      return Wt
    }

    function qQ() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (dt) {
        return
      }
    }
    const KQ = {
        flags: Jt,
        surveys: aj
      },
      WQ = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      DQ = tt => `${tt}_cookie_identity_change_pending`,
      aQ = tt => {
        let jt = "",
          bt = 0;
        for (const dt of tt) {
          const tt = encodeURIComponent(JSON.stringify(dt).slice(1, -1)).length;
          if (bt + tt > 1e3) break;
          jt += dt, bt += tt
        }
        return jt
      },
      QQ = "main",
      CQ = [It, Dt, Qt, it, Vt, Jt, pt, nt],
      JQ = tt => -1 !== CQ.indexOf(tt),
      VQ = [Ht, st],
      pQ = tt => -1 !== VQ.indexOf(tt),
      IQ = (tt, jt) => {
        try {
          return JSON.stringify(tt) === JSON.stringify(jt)
        } catch (Kt) {
          return tt === jt
        }
      },
      TQ = tt => {
        if (!tt) return {};
        const jt = JSON.parse(tt);
        return lb(jt) ? jt : {}
      },
      nQ = (tt, jt) => {
        uW(tt, ((bt, dt) => {
          const qt = ma(dt);
          qt && "event" !== qt.exposure || {}.hasOwnProperty.call(jt, dt) || delete tt[dt]
        }))
      };
    var oQ = class {
      constructor(tt, jt) {
        let bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !tt.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = tt, this._ownsSplitStorage = bt, this.props = {}, this._campaign_params_url = void 0, this._name = (tt => {
            let jt = "";
            return tt.token && (jt = tt.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), tt.persistence_name ? "ph_" + tt.persistence_name : "ph_" + jt + "_posthog"
          })(tt), this._disabled = tt.disable_persistence || !!jt, this.nT = this._buildStorage(tt), this._splitStorage = this._resolveSplitStorage(tt), this.load(dt), this._markLoadedCrossTabFeatureFlagChangesPending(), tt.debug && hW.info("Persistence loaded", tt.persistence, zq({}, this.props)), this.update_config(tt, tt, jt), this.save(), fj) {
          const tt = () => this.flush();
          fW(fj, "beforeunload", tt, {
            capture: !1
          }), fW(fj, "pagehide", tt, {
            capture: !1
          }), this._onStorage = tt => {
            if (this._splitStorageEligible && (!tt.storageArea || tt.storageArea === (null == fj ? void 0 : fj.localStorage)) && tt.key)
              if (tt.key !== this._name) {
                if (this._splitStorage) {
                  const jt = Ha.find((jt => tt.key === this._groupEntryName(jt)));
                  jt && this._syncCrossTabFeatureFlagProperties(tt.key, jt)
                }
              } else this._syncCrossTabFeatureFlagProperties(tt.key, QQ)
          }, fW(fj, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(tt) {
        Object.entries(tt).forEach((tt => {
          let [jt, bt] = tt;
          const dt = this._pendingCrossTabFeatureFlagChanges.get(jt);
          if (!JQ(jt) || !0 === dt) return;
          if (!0 === bt) return void this._setCrossTabFeatureFlagChangesPending(jt, !0);
          const qt = new Set(dt || []);
          bt.forEach((tt => qt.add(tt))), qt.size && this._setCrossTabFeatureFlagChangesPending(jt, qt)
        }))
      }
      onCrossTabFeatureFlagChange(tt) {
        return this._crossTabFeatureFlagHandlers.add(tt), () => this._crossTabFeatureFlagHandlers.delete(tt)
      }
      destroy() {
        this._onStorage && fj && (fj.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(tt, jt) {
        let bt, dt, qt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (dt = VD._get(tt), Ob(dt)) {
            const tt = this._slotWriteState(jt);
            return tt.storageValue = null, jt !== QQ && (tt.persisted = !1), !1
          }
          bt = TQ(dt)
        } catch (tt) {
          return !1
        }
        const Kt = jt === QQ ? bt : VD._parse(this._name);
        if (Kt && this._hasCrossTabFeatureFlagIdentityMismatch(Kt)) return !1;
        const Wt = this._mergeCrossTabFeatureFlagProperties(bt, jt, qt);
        return jt === QQ && this._splitStorage && !IQ(this._partitionProps().main, bt) || this._rememberCrossTabStorageFingerprint(bt, jt, !0, dt), Wt
      }
      _hasCrossTabFeatureFlagIdentityMismatch(tt) {
        const jt = this.props[Yt],
          bt = tt[Yt];
        return !Yb(jt) && !Yb(bt) && jt !== bt
      }
      _rememberCrossTabStorageFingerprint(tt, jt, bt, dt) {
        const qt = this._slotWriteState(jt);
        qt.storageValue = dt, jt !== QQ && (qt.persisted = bt);
        try {
          qt.fingerprint = this._entryFingerprint(tt, jt)
        } catch (tt) {
          qt.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(tt, jt, bt) {
        let dt = !1;
        return CQ.forEach((bt => {
          var qt;
          const Kt = null === (qt = ma(bt)) || void 0 === qt ? void 0 : qt.storageGroup;
          if (jt === QQ && this._splitStorage && Kt || jt !== QQ && Kt !== jt) return;
          const Wt = bt in tt,
            Dt = this._mergePendingCrossTabFeatureFlagChanges(bt, Wt ? tt[bt] : void 0),
            Qt = this._pendingCrossTabFeatureFlagChanges.has(bt) ? bt in this.props : Wt;
          Qt === bt in this.props && IQ(Dt, this.props[bt]) || (Qt ? this._setProp(bt, Dt, !1) : this._deleteProp(bt, !1), dt = !0)
        })), dt && bt && this._crossTabFeatureFlagHandlers.forEach((tt => tt())), dt
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const tt = VD._get(this._name),
            jt = this._slotWriteState(QQ);
          let bt, dt = !1,
            qt = !1;
          if (tt !== jt.storageValue)
            if (Ob(tt)) jt.storageValue = null;
            else {
              if (bt = TQ(tt), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(bt), this._crossTabFeatureFlagIdentityMismatch) return !1;
              qt = this._mergeCrossTabFeatureFlagProperties(bt, QQ, !1), !this._splitStorage || IQ(this._partitionProps().main, bt) ? this._rememberCrossTabStorageFingerprint(bt, QQ, !0, tt) : jt.storageValue = tt, dt = !0
            } return this._splitStorage && Ha.forEach((tt => {
            const jt = VD._get(this._groupEntryName(tt)),
              Kt = this._slotWriteState(tt),
              Wt = bt || {},
              Dt = dt && CQ.some((jt => {
                var bt;
                return (null === (bt = ma(jt)) || void 0 === bt ? void 0 : bt.storageGroup) === tt && jt in Wt
              }));
            if (jt === Kt.storageValue && !Dt) return;
            if (Ob(jt)) return Kt.storageValue = null, Kt.persisted = !1, void(Dt && (qt = this._mergeCrossTabFeatureFlagProperties(Wt, tt, !1) || qt));
            const Qt = TQ(jt);
            qt = this._mergeCrossTabFeatureFlagProperties(Qt, tt, !1) || qt, this._rememberCrossTabStorageFingerprint(Qt, tt, !0, jt)
          })), qt
        } catch (dt) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(tt, jt) {
        this._pendingCrossTabFeatureFlagChanges.set(tt, jt);
        const bt = ma(tt);
        (null == bt ? void 0 : bt.volatile) || (this._slotWriteState((this._splitStorage ? null == bt ? void 0 : bt.storageGroup : void 0) || QQ).fingerprint = void 0, this._markGroupDirty(tt))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        CQ.forEach((tt => this._pendingCrossTabFeatureFlagChanges.set(tt, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const tt = VD._get(this._name),
            jt = TQ(tt);
          this._slotWriteState(QQ).storageValue = tt, CQ.forEach((tt => {
            var bt;
            const dt = this._splitStorage ? null === (bt = ma(tt)) || void 0 === bt ? void 0 : bt.storageGroup : void 0,
              qt = dt ? VD._get(this._groupEntryName(dt)) : null;
            if (dt) {
              const tt = this._slotWriteState(dt);
              tt.storageValue = qt, tt.persisted = !Ob(qt)
            }
            const Kt = dt && !Ob(qt) ? TQ(qt) : jt;
            tt in this.props ? this._markPendingCrossTabFeatureFlagChanges(tt, Kt[tt], this.props[tt]) : tt in Kt && this._setCrossTabFeatureFlagChangesPending(tt, !0)
          }))
        } catch (dt) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(tt, jt) {
        const bt = this._pendingCrossTabFeatureFlagChanges.get(tt);
        if (!bt) return jt;
        if (!0 === bt) return this.props[tt];
        if ("$active_feature_flags" === tt) {
          const dt = new Set(Rb(jt) ? jt : []),
            qt = new Set(Rb(this.props[tt]) ? this.props[tt] : []);
          return bt.forEach((tt => qt.has(tt) ? dt.add(tt) : dt.delete(tt))), Array.from(dt)
        }
        const dt = lb(jt) ? zq({}, jt) : {},
          qt = lb(this.props[tt]) ? this.props[tt] : {};
        return bt.forEach((tt => {
          tt in qt ? dt[tt] = qt[tt] : delete dt[tt]
        })), dt
      }
      _markPendingCrossTabFeatureFlagChanges(tt, jt, bt) {
        if (!JQ(tt)) return;
        const dt = this._pendingCrossTabFeatureFlagChanges.get(tt);
        if (!0 === dt) return;
        let qt = jt;
        if (this._splitStorageEligible) try {
          var Kt;
          const jt = this._splitStorage ? null === (Kt = ma(tt)) || void 0 === Kt ? void 0 : Kt.storageGroup : void 0,
            bt = jt ? this._groupEntryName(jt) : this._name;
          qt = TQ(VD._get(bt))[tt]
        } catch (tt) {}
        const Wt = new Set(dt || []);
        if ("$active_feature_flags" === tt) {
          if (!Yb(jt) && !Rb(jt) || !Yb(qt) && !Rb(qt) || !Rb(bt)) return void this._setCrossTabFeatureFlagChangesPending(tt, !0);
          const dt = new Set(jt || []),
            Kt = new Set(qt || []),
            Dt = new Set(bt);
          new Set([...dt, ...Dt]).forEach((tt => {
            dt.has(tt) !== Dt.has(tt) && Wt.add(tt)
          })), Wt.forEach((tt => {
            Kt.has(tt) === Dt.has(tt) && Wt.delete(tt)
          }))
        } else {
          if (!lb(bt)) return void(IQ(qt, bt) ? this._pendingCrossTabFeatureFlagChanges.delete(tt) : this._setCrossTabFeatureFlagChangesPending(tt, !0));
          {
            if (!Yb(jt) && !lb(jt) || Yb(jt) && Bb(bt) && Yb(qt)) return void this._setCrossTabFeatureFlagChangesPending(tt, !0);
            const dt = lb(jt) ? jt : {},
              Kt = lb(qt) ? qt : {};
            new Set([...Object.keys(dt), ...Object.keys(bt)]).forEach((tt => {
              tt in dt == tt in bt && IQ(dt[tt], bt[tt]) || Wt.add(tt)
            })), Wt.forEach((tt => {
              tt in Kt == tt in bt && IQ(Kt[tt], bt[tt]) && Wt.delete(tt)
            }))
          }
        }
        Wt.size ? this._setCrossTabFeatureFlagChangesPending(tt, Wt) : this._pendingCrossTabFeatureFlagChanges.delete(tt)
      }
      _saveDebounceMs() {
        var tt;
        const jt = null === (tt = this._config) || void 0 === tt ? void 0 : tt.persistence_save_debounce_ms;
        return Mb(jt) && jt > 0 ? jt : 0
      }
      _rememberCurrentCookieProperties(tt) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (tt) try {
            const jt = rD(tt, this._config.cookie_persisted_properties || []),
              bt = RD(jt, this._config.cookie_persisted_properties || []),
              dt = JSON.stringify(jt) + "|" + JSON.stringify(bt),
              qt = CD._get(this._name) || void 0;
            qt && lD(this._name, qt) === dt && (this._lastSeenCookiePropertiesFingerprint = dt, this._lastSeenMainCookieValue = qt)
          } catch (tt) {} else try {
            const tt = CD._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = tt ? lD(this._name, tt) : void 0, this._lastSeenMainCookieValue = tt
          } catch (tt) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(tt) {
        let jt, bt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !bt || this._cookieSyncSuppressed || !tt.cookieWinsOnConflict || "localstorage+cookie" !== tt.persistence.toLowerCase()) return !1;
        try {
          jt = CD._get(this._name) || void 0
        } catch (tt) {}
        if (!jt || jt === this._lastSeenMainCookieValue) return !1;
        const dt = lD(this._name, jt);
        let qt;
        try {
          qt = oD(JSON.parse(jt))
        } catch (tt) {
          return !1
        }
        if ((CD._get(this._name) || void 0) !== jt) return !1;
        this._lastSeenCookiePropertiesFingerprint = dt, this._lastSeenMainCookieValue = jt;
        const Kt = zD(this._name, jt),
          Wt = [...ID, ...Kt.properties],
          pt = {};
        if (Object.keys(qt).forEach((tt => {
            const jt = qt[tt];
            (Yb(jt) || Ob(jt) || "" === jt || "$user_state" === tt && "anonymous" !== jt && "identified" !== jt) && (pt[tt] = !0, delete qt[tt])
          })), Bb(qt)) return !1;
        const rt = "distinct_id" in qt || "anonymous" === qt.$user_state || "identified" === qt.$user_state,
          Rt = this.props,
          zt = Rt[Yt],
          lt = Rt[ij],
          Bt = gW({}, Rt);
        [...ID, ...tt.cookie_persisted_properties || []].forEach((tt => {
          if (-1 !== Wt.indexOf(tt) && !(tt in qt) && !pt[tt] && (rt || "distinct_id" !== tt && "$user_state" !== tt)) {
            const jt = Bt[tt];
            (Kt.isValid || -1 === ID.indexOf(tt) || !1 !== jt && 0 !== jt) && delete Bt[tt]
          }
        })), this.props = gW(Bt, qt), CQ.forEach((tt => {
          const jt = tt in this.props;
          tt in Rt === jt && IQ(Rt[tt], this.props[tt]) || (jt ? this._markPendingCrossTabFeatureFlagChanges(tt, Rt[tt], this.props[tt]) : this._setCrossTabFeatureFlagChangesPending(tt, !0))
        })), !rt || "$user_state" in qt || "$user_state" in this.props || this._setProp(ij, uj);
        const Nt = this.props[Yt],
          vt = this.props[ij];
        return !rt || Nt === zt && vt === lt || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, vD._set(DQ(this._name), !0), this._deleteProp(nt), this._deleteProp(Dt), this._deleteProp(It), this._deleteProp(Qt), this._deleteProp(it), this._deleteProp(Vt), this._deleteProp(Jt), this._deleteProp(Ct), this._deleteProp(ot), "anonymous" !== vt || "identified" !== lt && "anonymous" !== qt.$user_state && (Yb(zt) || Nt === zt) || (nQ(this.props, qt), this._deleteProp(Tt)), "identified" === vt ? this.props.$user_id = Nt : delete this.props.$user_id, this._deleteProp(Ot)), !0
      }
      consumeCookieIdentityChange() {
        const tt = DQ(this._name),
          jt = this._cookieIdentityChangePending || !!vD._get(tt);
        return this._cookieIdentityChangePending = !1, jt && vD._remove(tt), jt
      }
      _beginCookieSyncSuppression() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !tt || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (Yb(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[QQ], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          tt ? this._publishSuppressedCookieSnapshot() : Yb(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(tt) {
        -1 === WQ.indexOf(tt.persistence.toLowerCase()) && (hW.critical("Unknown persistence type " + tt.persistence + "; falling back to localStorage+cookie"), tt.persistence = "localStorage+cookie");
        const jt = function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const dt = [...ID, ...tt];
          return zq(zq({}, VD), {}, {
            _parse(tt) {
              try {
                let Kt, Wt = {};
                try {
                  Kt = CD._get(tt) || void 0, Wt = Kt ? oD(JSON.parse(Kt)) : {}
                } catch (tt) {}
                const Dt = JSON.parse(VD._get(tt) || "{}");
                let Qt;
                if (jt) {
                  const jt = zD(tt, Kt),
                    bt = [...ID, ...jt.properties],
                    Ct = {};
                  Object.keys(Wt).forEach((tt => {
                    const jt = Wt[tt];
                    Ob(jt) || "" === jt || "$user_state" === tt && "anonymous" !== jt && "identified" !== jt || (Ct[tt] = jt)
                  }));
                  const Jt = "distinct_id" in Ct || "anonymous" === Ct.$user_state || "identified" === Ct.$user_state;
                  if (Object.keys(Ct).length > 0) {
                    var qt;
                    const tt = Dt[Yt],
                      Kt = null !== (qt = Dt.$user_state) && void 0 !== qt ? qt : uj;
                    dt.forEach((tt => {
                      if (-1 !== bt.indexOf(tt) && !(tt in Wt) && (Jt || "distinct_id" !== tt && "$user_state" !== tt)) {
                        const bt = Dt[tt];
                        (jt.isValid || -1 === ID.indexOf(tt) || !1 !== bt && 0 !== bt) && delete Dt[tt]
                      }
                    })), !Jt || "$user_state" in Wt || "$user_state" in Dt || (Dt[ij] = uj), !Jt || ("distinct_id" in Ct ? Ct[Yt] : Dt[Yt]) === tt && ("$user_state" in Ct ? Ct[ij] : Dt[ij]) === Kt || (pD.forEach((tt => delete Dt[tt])), "identified" === Ct.$user_state && "distinct_id" in Ct ? Dt.$user_id = Ct[Yt] : delete Dt.$user_id, "identified" !== Ct.$user_state && (delete Dt[Wj], delete Dt[Tt]), delete Dt.__alias)
                  }
                  Qt = gW(Dt, Ct)
                } else Qt = gW(Wt, Dt);
                return bt() || VD._set(tt, Qt), Qt
              } catch (tt) {}
              return null
            },
            _set(bt, dt, qt, Kt, Wt, Dt) {
              const Qt = VD._set(bt, dt, void 0, void 0, Dt);
              try {
                const Ct = rD(dt, tt);
                if (Object.keys(Ct).length) {
                  if (jt) {
                    const jt = TD(bt),
                      Jt = RD(Ct, tt);
                    if (CD._set(jt, Jt, qt, Kt, Wt, Dt), CD._get(jt) !== JSON.stringify(Jt)) {
                      CD._remove(jt, Kt);
                      const tt = rD(dt);
                      return CD._set(bt, tt, qt, Kt, Wt, Dt), Qt
                    }
                  }
                  CD._set(bt, Ct, qt, Kt, Wt, Dt)
                }
              } catch (tt) {
                VD._error(tt)
              }
              return Qt
            },
            _remove(tt, jt) {
              try {
                null == fj || fj.localStorage.removeItem(tt), CD._remove(tt, jt), CD._remove(TD(tt), jt)
              } catch (tt) {
                VD._error(tt)
              }
            }
          })
        }(tt.cookie_persisted_properties || [], tt.cookieWinsOnConflict, (() => !!this._disabled));
        let bt, dt = !1,
          qt = !1;
        const Kt = tt.persistence.toLowerCase();
        return "localstorage" === Kt && VD._is_supported() ? (bt = VD, qt = !0) : "localstorage+cookie" === Kt && jt._is_supported() ? (bt = jt, qt = !0, dt = !0) : "sessionstorage" === Kt && vD._is_supported() ? bt = vD : "memory" === Kt ? bt = YD : "cookie" === Kt && CD._is_supported() ? (bt = CD, dt = !0) : jt._is_supported() ? (bt = jt, qt = !0, dt = !0) : CD._is_supported() ? (bt = CD, dt = !0) : bt = YD, this._splitStorageEligible = qt, this._storesIdentityInCookie = dt, bt
      }
      _groupEntryName(tt) {
        return `${this._name}__${tt}`
      }
      _resolveSplitStorage(tt) {
        return this._splitStorageEligible && !!tt.split_storage
      }
      properties() {
        const tt = {};
        return uW(this.props, ((jt, bt) => {
          const dt = ma(bt);
          if (!dt || "event" === dt.exposure) {
            var qt;
            if (null == dt || null === (qt = dt.shouldSkipFromEventProperties) || void 0 === qt ? void 0 : qt.call(dt, jt)) return;
            tt[bt] = jt
          }
        })), tt
      }
      load() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !tt) return;
        const jt = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          bt = jt ? VD._parse(this._name) : null;
        let dt = {};
        if (jt) try {
          dt = oD(CD._parse(this._name)), uW(dt, ((tt, jt) => {
            (Yb(tt) || Ob(tt) || "" === tt) && delete dt[jt]
          }))
        } catch (tt) {}
        const qt = this.nT._parse(this._name);
        if (qt && (this.props = gW({}, qt)), this._splitStorage && this._loadGroupEntries(), jt && qt) {
          var Kt, Wt;
          const tt = null == bt ? void 0 : bt[Yt],
            jt = null !== (Kt = null == bt ? void 0 : bt.$user_state) && void 0 !== Kt ? Kt : uj,
            Dt = qt[Yt],
            Qt = null !== (Wt = qt.$user_state) && void 0 !== Wt ? Wt : uj;
          if (Dt !== tt || Qt !== jt) {
            this._cookieIdentityChangePending = !0, this._disabled || vD._set(DQ(this._name), !0);
            const bt = gW({}, this.props);
            pD.forEach((tt => delete bt[tt])), "anonymous" !== Qt || "identified" !== jt && "anonymous" !== dt.$user_state && (Yb(tt) || Dt === tt) || (nQ(bt, dt), delete bt[Tt]), this.props = bt;
            const qt = new Set;
            pD.forEach((tt => {
              var jt;
              const bt = null === (jt = ma(tt)) || void 0 === jt ? void 0 : jt.storageGroup;
              bt && qt.add(bt)
            })), qt.forEach((tt => {
              if (this._disabled) return;
              const jt = {};
              uW(this.props, ((bt, dt) => {
                var qt;
                (null === (qt = ma(dt)) || void 0 === qt ? void 0 : qt.storageGroup) === tt && (jt[dt] = bt)
              })), Bb(jt) ? (VD._remove(this._groupEntryName(tt)), this._slotState[tt] = {}) : VD._set(this._groupEntryName(tt), jt) && (this._slotState[tt] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(jt, tt)
              })
            }))
          }
        }
        vD._get(DQ(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const tt of Ha) {
          const jt = VD._parse(this._groupEntryName(tt));
          if (jt && !Bb(jt)) {
            const bt = this._slotWriteState(tt);
            bt.persisted = !0, this._mainCarriesGroupKey(tt) || (bt.fingerprint = this._entryFingerprint(jt, tt)), this._groupEntryIsStale(tt, jt) || gW(this.props, jt)
          }
        }
      }
      _mainCarriesGroupKey(tt) {
        return Object.keys(this.props).some((jt => {
          var bt;
          return (null === (bt = ma(jt)) || void 0 === bt ? void 0 : bt.storageGroup) === tt
        }))
      }
      _groupEntryIsStale(tt, jt) {
        const bt = KQ[tt];
        if (!bt) return !1;
        const dt = jt[bt],
          qt = this.props[bt];
        return Mb(dt) && Mb(qt) && qt > dt
      }
      refreshKey(tt) {
        var jt;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(tt)) return;
        const bt = this._splitStorage ? null === (jt = ma(tt)) || void 0 === jt ? void 0 : jt.storageGroup : void 0,
          dt = bt ? VD._parse(this._groupEntryName(bt)) : this.nT._parse(this._name);
        if (dt && tt in dt) this._setProp(tt, dt[tt], !1);
        else {
          if (bt) {
            const jt = this.nT._parse(this._name);
            if (jt && tt in jt) return void this._setProp(tt, jt[tt], !1)
          }
          this._deleteProp(tt, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const tt = this._saveDebounceMs();
        tt > 0 ? Yb(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), tt)) : this._writeNow()
      }
      flush() {
        Yb(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !tt) return;
        tt || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || VQ.forEach((tt => this.refreshKey(tt))));
        const jt = !tt && !this._storageMigrationInProgress;
        jt || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const bt = !!jt && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && hW.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(bt && this._crossTabFeatureFlagHandlers.forEach((tt => tt())));
        const dt = this._writeEntry(this.nT, this._name, this.props, QQ);
        "written" === dt && this._rememberCurrentCookieProperties(this.props), "failed" !== dt && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), bt && this._crossTabFeatureFlagHandlers.forEach((tt => tt()))
      }
      _writeNowSplit() {
        const {
          main: tt,
          groups: jt
        } = this._partitionProps(), bt = this._writeEntry(this.nT, this._name, tt, QQ);
        "written" === bt && this._rememberCurrentCookieProperties(tt), "failed" !== bt && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), CQ.forEach((tt => {
          var jt;
          (null === (jt = ma(tt)) || void 0 === jt ? void 0 : jt.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(tt)
        })));
        for (const qt of Ha) {
          var dt;
          const tt = jt[qt];
          if (Bb(tt) && !(null === (dt = this._slotState[qt]) || void 0 === dt ? void 0 : dt.persisted)) {
            CQ.forEach((tt => {
              var jt;
              (null === (jt = ma(tt)) || void 0 === jt ? void 0 : jt.storageGroup) === qt && this._pendingCrossTabFeatureFlagChanges.delete(tt)
            }));
            continue
          }
          const bt = this._writeEntry(VD, this._groupEntryName(qt), tt, qt);
          "failed" !== bt && CQ.forEach((tt => {
            const jt = ma(tt);
            (null == jt ? void 0 : jt.storageGroup) !== qt || "written" !== bt && jt.volatile || this._pendingCrossTabFeatureFlagChanges.delete(tt)
          }))
        }
      }
      _partitionProps() {
        const tt = {},
          jt = {
            flags: {},
            surveys: {}
          };
        return uW(this.props, ((bt, dt) => {
          var qt;
          const Kt = null === (qt = ma(dt)) || void 0 === qt ? void 0 : qt.storageGroup;
          Kt ? jt[Kt][dt] = bt : tt[dt] = bt
        })), {
          main: tt,
          groups: jt
        }
      }
      _entryFingerprint(tt, jt) {
        if (jt === QQ) return JSON.stringify(tt) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const bt = {};
        return uW(tt, ((tt, jt) => {
          var dt;
          bt[jt] = (null === (dt = ma(jt)) || void 0 === dt ? void 0 : dt.volatile) ? "__volatile__" : tt
        })), JSON.stringify(bt)
      }
      _writeEntry(tt, jt, bt, dt) {
        const qt = this._slotWriteState(dt);
        if (dt !== QQ && !qt.xI && !Yb(qt.fingerprint)) return "skipped";
        let Kt;
        try {
          if (Kt = this._entryFingerprint(bt, dt), Kt === qt.fingerprint) return qt.xI = !1, "skipped"
        } catch (tt) {
          Kt = void 0
        }
        return tt._set(jt, bt, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (qt.xI = !1, dt !== QQ && (qt.persisted = !0), Yb(Kt) || (qt.fingerprint = Kt), this._splitStorageEligible && (qt.storageValue = VD._get(jt)), "written") : (this._config.debug && hW.warn(`failed to persist storage entry "${jt}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: tt = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), Yb(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.nT._remove(this._name, !1), this.nT._remove(this._name, !0), !tt && this._ownsSplitStorage)
          for (const jt of Ha) VD._remove(this._groupEntryName(jt));
        tt ? delete this._slotState[QQ] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(tt, jt, bt) {
        if (lb(tt)) {
          this.syncCookieProperties(), Yb(jt) && (jt = "None"), this._expire_days = Yb(bt) ? this._default_expiry : bt;
          let dt = !1;
          if (uW(tt, ((tt, bt) => {
              this.props.hasOwnProperty(bt) && this.props[bt] !== jt || (this._setProp(bt, tt), dt = !0)
            })), dt) return this.save(), !0
        }
        return !1
      }
      register(tt, jt) {
        if (lb(tt)) {
          this.syncCookieProperties(), this._expire_days = Yb(jt) ? this._default_expiry : jt;
          let bt = !1;
          if (uW(tt, ((jt, dt) => {
              tt.hasOwnProperty(dt) && (this.props[dt] !== jt || lb(jt) || Rb(jt)) && (this._setProp(dt, jt), bt = !0)
            })), bt) return this.save(), !0
        }
        return !1
      }
      unregister(tt) {
        this.syncCookieProperties();
        const jt = "string" == typeof tt ? [tt] : tt;
        let bt = !1;
        for (const dt of jt) dt in this.props && (this._deleteProp(dt), bt = !0);
        bt && this.save()
      }
      update_campaign_params() {
        const tt = null == tb ? void 0 : tb.URL;
        if (tt === this._campaign_params_url) return;
        const jt = La(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          bt = !Bb(FW(jt));
        return bt && this.register(jt), this._campaign_params_url = tt, bt ? jt : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const tt = null == tb ? void 0 : tb.referrer;
          return tt ? fa(tt) : {}
        }())
      }
      update_referrer_info() {
        var tt;
        this.register_once({
          $referrer: jQ(),
          $referring_domain: (null == tb ? void 0 : tb.referrer) && (null === (tt = Za(tb.referrer)) || void 0 === tt ? void 0 : tt.host) || tQ
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const tt = bQ(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [Yj]: this._storesIdentityInCookie ? {
            r: aQ(tt.r),
            u: tt.u ? aQ(tt.u) : void 0
          } : tt
        }, void 0)
      }
      get_initial_props() {
        const tt = {};
        uW([Bj, lj], (jt => {
          const bt = this.props[jt];
          bt && uW(bt, (function(jt, bt) {
            tt["$initial_" + Tb(bt)] = jt
          }))
        }));
        const jt = this.props[Yj];
        if (jt) {
          const bt = function(tt) {
            const jt = dQ(tt, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              bt = {};
            return uW(jt, (function(tt, jt) {
              bt[`$initial_${Tb(jt)}`] = tt
            })), bt
          }(jt, this._config.disable_capture_url_hashes);
          gW(tt, bt)
        }
        return tt
      }
      safe_merge(tt) {
        return uW(this.props, (function(jt, bt) {
          bt in tt || (tt[bt] = jt)
        })), tt
      }
      update_config(tt, jt, bt) {
        const dt = tt.persistence !== jt.persistence,
          qt = !((tt, jt) => {
            if (tt.length !== jt.length) return !1;
            const bt = [...tt].sort(),
              dt = [...jt].sort();
            return bt.every(((tt, jt) => tt === dt[jt]))
          })(tt.cookie_persisted_properties || [], jt.cookie_persisted_properties || []),
          Kt = dt || qt,
          Wt = tt.cookieWinsOnConflict !== jt.cookieWinsOnConflict,
          Dt = tt.disable_persistence || !!bt,
          Qt = !!this._disabled && !Dt;
        Dt || this._syncCookieProperties(jt, Qt), this._config = tt, !Dt && (dt || qt || Wt) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(zq(zq({}, tt), {}, {
          cookie_persisted_properties: jt.cookie_persisted_properties
        }), Qt));
        const Ct = Kt || Wt ? this._buildStorage(tt) : this.nT;
        this._truncateExistingPersonInfoForCookie();
        const Jt = this._resolveSplitStorage(tt),
          Vt = Kt || Jt !== this._splitStorage,
          pt = !Dt && (Vt || tt.cross_subdomain_cookie !== this._cross_subdomain || tt.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(Qt);
        this._storageMigrationInProgress = Vt;
        try {
          if (this._default_expiry = this._expire_days = tt.cookie_expiration, this.set_disabled(Dt), this.set_cross_subdomain(tt.cross_subdomain_cookie), this.set_secure(tt.secure_cookie), Vt) {
            const tt = this.props;
            this.clear(), this.nT = Ct, this._splitStorage = Jt, this.props = tt, this.save()
          } else Wt && (this.nT = Ct, Dt || (delete this._slotState[QQ], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, pt && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const tt = this.props[Yj];
        if (!this._storesIdentityInCookie || !lb(tt) || "string" != typeof tt.r) return;
        const jt = aQ(tt.r),
          bt = "string" == typeof tt.u ? aQ(tt.u) : tt.u;
        jt === tt.r && bt === tt.u || this._setProp(Yj, zq(zq({}, tt), {}, {
          r: jt,
          u: bt
        }))
      }
      set_disabled(tt) {
        this._disabled = tt, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(tt) {
        tt !== this._cross_subdomain && (this._cross_subdomain = tt, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(tt) {
        tt !== this._secure && (this._secure = tt, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(tt, jt) {
        const bt = this.props.__timers || {};
        bt[tt] = jt, this._setProp(mt, bt), this.save()
      }
      remove_event_timer(tt) {
        const jt = this.props.__timers || {},
          bt = jt[tt];
        return Yb(bt) || (delete jt[tt], this._setProp(mt, jt), this.save()), bt
      }
      get_property(tt) {
        return this.props[tt]
      }
      set_property(tt, jt) {
        this._setProp(tt, jt), this.save()
      }
      _setProp(tt, jt) {
        let bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var dt;
        const qt = this.props[tt];
        this.props[tt] = jt, bt && ("distinct_id" !== tt && "$user_state" !== tt || qt === jt || (this._localIdentityChangePending = !0), pQ(tt) && !IQ(qt, jt) && this._metaIdentifierChangePending.add(tt), this._markPendingCrossTabFeatureFlagChanges(tt, qt, jt), (null === (dt = ma(tt)) || void 0 === dt ? void 0 : dt.volatile) || this._markGroupDirty(tt))
      }
      _deleteProp(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[tt], jt && (JQ(tt) && this._setCrossTabFeatureFlagChangesPending(tt, !0), pQ(tt) && this._metaIdentifierChangePending.add(tt), this._markGroupDirty(tt))
      }
      _markGroupDirty(tt) {
        var jt;
        const bt = null === (jt = ma(tt)) || void 0 === jt ? void 0 : jt.storageGroup;
        bt && (this._slotWriteState(bt).xI = !0)
      }
      _slotWriteState(tt) {
        return this._slotState[tt] || (this._slotState[tt] = {})
      }
    };
    const rQ = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      iQ = "events",
      RQ = "cancelEvents",
      zQ = "popover",
      lQ = "api",
      BQ = "widget",
      YQ = "survey shown",
      NQ = "survey dismissed",
      vQ = "survey sent",
      OQ = "$survey_id",
      SQ = "$survey_iteration",
      MQ = "$survey_last_seen_date",
      HQ = "popover",
      cQ = "inline";

    function sQ(tt) {
      let jt = !0;
      return {
        dispose() {
          if (jt) {
            jt = !1;
            const bt = tt();
            bt && zb(bt.then) && bt.then(void 0, (() => {}))
          }
        }
      }
    }
    const mQ = "product tour shown",
      eQ = "$product_tour_last_seen_date",
      UQ = "$product_tour_type",
      GQ = ZW("[RateLimiter]");
    var xQ = class {
      constructor(tt) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = tt => {
          const jt = tt.text;
          if (jt && jt.length) try {
            (JSON.parse(jt).quota_limited || []).forEach((tt => {
              GQ.info(`${tt||"events"} is quota limited.`), this.serverLimits[tt] = (new Date).getTime() + 6e4
            }))
          } catch (tt) {
            return void GQ.warn(`could not rate limit - continuing. Error: "${null==tt?void 0:tt.message}"`, {
              text: jt
            })
          }
        }, this.instance = tt, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var tt;
        return (null === (tt = this.instance.config.rate_limiting) || void 0 === tt ? void 0 : tt.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var tt;
        return Math.max((null === (tt = this.instance.config.rate_limiting) || void 0 === tt ? void 0 : tt.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var jt, bt, dt;
        const {
          captureEventsBurstLimit: qt,
          captureEventsPerSecond: Kt
        } = this, Wt = (new Date).getTime(), Dt = null !== (jt = null === (bt = this.instance.persistence) || void 0 === bt ? void 0 : bt.get_property("$capture_rate_limit")) && void 0 !== jt ? jt : {
          tokens: qt,
          last: Wt
        };
        Dt.tokens += (Wt - Dt.last) / 1e3 * Kt, Dt.last = Wt, Dt.tokens > qt && (Dt.tokens = qt);
        const Qt = 1 > Dt.tokens;
        if (Qt || tt || (Dt.tokens = Math.max(0, Dt.tokens - 1)), Qt && !tt) {
          const tt = (Mb(Dt.dropped) ? Dt.dropped : 0) + 1;
          Dt.dropped = tt, !this.lastEventRateLimited && this._captureWarning(tt) && (Dt.dropped = 0)
        }
        return this.lastEventRateLimited = Qt, null === (dt = this.instance.persistence) || void 0 === dt || dt.set_property("$capture_rate_limit", Dt), {
          isRateLimited: Qt,
          remainingTokens: Dt.tokens
        }
      }
      _isPropertyAllowed(tt) {
        const jt = this.instance.config.property_denylist;
        return !Rb(jt) || !jt.includes(tt)
      }
      _triggeringPage() {
        var tt;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == jb ? void 0 : jb.pathname)) return `${null!==(tt=jb.origin)&&void 0!==tt?tt:""}${jb.pathname}`
      }
      _captureWarning(tt) {
        var jt, bt;
        const {
          captureEventsBurstLimit: dt,
          captureEventsPerSecond: qt
        } = this, Kt = this._triggeringPage(), Wt = this._isPropertyAllowed("$session_id") ? null === (jt = (bt = this.instance).get_session_id) || void 0 === jt ? void 0 : jt.call(bt) : void 0, Dt = [`${tt} event(s) dropped since the last warning`, Kt ? `triggered on ${Kt}` : void 0, Wt ? `session ${Wt}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${Dt}. Config is set to ${qt} events per second and ${dt} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(tt) {
        const jt = this.serverLimits[tt || "events"] || !1;
        return !1 !== jt && (new Date).getTime() < jt
      }
    };
    const hQ = ZW("[RemoteConfig]");
    var ZQ = class {
      constructor(tt) {
        this._instance = tt
      }
      get remoteConfig() {
        var tt;
        return null === (tt = ab._POSTHOG_REMOTE_CONFIG) || void 0 === tt || null === (tt = tt[this._instance.config.token]) || void 0 === tt ? void 0 : tt.config
      }
      _loadRemoteConfigJs(tt) {
        var jt, bt, dt;
        (null === (jt = ab.__PosthogExtensions__) || void 0 === jt ? void 0 : jt.loadExternalDependency) ? null === (bt = ab.__PosthogExtensions__) || void 0 === bt || null === (dt = bt.loadExternalDependency) || void 0 === dt || dt.call(bt, this._instance, "remote-config", (() => tt(this.remoteConfig))): tt()
      }
      _loadRemoteConfigJSON(tt) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: tt
        })
      }
      load() {
        try {
          if (this.remoteConfig) return hQ.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void hQ.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((tt => {
            if (!tt) return hQ.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((tt => {
              this._onRemoteConfig(tt.json, tt)
            }));
            this._onRemoteConfig(tt)
          }))
        } catch (dt) {
          hQ.error("Error loading remote config", dt), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(tt, jt) {
        !tt && jt && (0 === jt.statusCode ? jt.error || hQ.warn("Failed to fetch remote config from PostHog.") : hQ.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(tt ? {
            ok: !0,
            config: tt
          } : {
            ok: !1
          })
        } catch (tt) {
          hQ.error("Error applying remote config", tt)
        }
        if (!1 !== (null == tt ? void 0 : tt.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var bt;
          null === (bt = this._instance.featureFlags) || void 0 === bt || bt.ensureFlagsLoaded()
        } catch (tt) {
          hQ.error("Error loading feature flags", tt)
        }
      }
    };
    var PQ = Uint8Array,
      uQ = Uint16Array,
      gQ = Uint32Array,
      XQ = new PQ([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      EQ = new PQ([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      FQ = new PQ([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      yQ = function(tt, jt) {
        for (var bt = new uQ(31), dt = 0; 31 > dt; ++dt) bt[dt] = jt += 1 << tt[dt - 1];
        var qt = new gQ(bt[30]);
        for (dt = 1; 30 > dt; ++dt)
          for (var Kt = bt[dt]; bt[dt + 1] > Kt; ++Kt) qt[Kt] = Kt - bt[dt] << 5 | dt;
        return [bt, qt]
      },
      LQ = yQ(XQ, 2),
      kQ = LQ[1];
    LQ[0][28] = 258, kQ[258] = 28;
    for (var fQ = yQ(EQ, 0)[1], wQ = new uQ(32768), AQ = 0; 32768 > AQ; ++AQ) {
      var tC = (43690 & AQ) >>> 1 | (21845 & AQ) << 1;
      wQ[AQ] = ((65280 & (tC = (61680 & (tC = (52428 & tC) >>> 2 | (13107 & tC) << 2)) >>> 4 | (3855 & tC) << 4)) >>> 8 | (255 & tC) << 8) >>> 1
    }
    var jC = function(tt, jt, bt) {
        for (var dt = tt.length, qt = 0, Kt = new uQ(jt); dt > qt; ++qt) ++Kt[tt[qt] - 1];
        var Wt, Dt = new uQ(jt);
        for (qt = 0; jt > qt; ++qt) Dt[qt] = Dt[qt - 1] + Kt[qt - 1] << 1;
        if (bt) {
          Wt = new uQ(1 << jt);
          var Qt = 15 - jt;
          for (qt = 0; dt > qt; ++qt)
            if (tt[qt])
              for (var Ct = qt << 4 | tt[qt], Jt = jt - tt[qt], Vt = Dt[tt[qt] - 1]++ << Jt, pt = Vt | (1 << Jt) - 1; pt >= Vt; ++Vt) Wt[wQ[Vt] >>> Qt] = Ct
        } else
          for (Wt = new uQ(dt), qt = 0; dt > qt; ++qt) Wt[qt] = wQ[Dt[tt[qt] - 1]++] >>> 15 - tt[qt];
        return Wt
      },
      bC = new PQ(288);
    for (AQ = 0; 144 > AQ; ++AQ) bC[AQ] = 8;
    for (AQ = 144; 256 > AQ; ++AQ) bC[AQ] = 9;
    for (AQ = 256; 280 > AQ; ++AQ) bC[AQ] = 7;
    for (AQ = 280; 288 > AQ; ++AQ) bC[AQ] = 8;
    var dC = new PQ(32);
    for (AQ = 0; 32 > AQ; ++AQ) dC[AQ] = 5;
    var qC = jC(bC, 9, 0),
      KC = jC(dC, 5, 0),
      WC = function(tt) {
        return (tt / 8 | 0) + (7 & tt && 1)
      },
      DC = function(tt, jt, bt) {
        (null == jt || 0 > jt) && (jt = 0), (null == bt || bt > tt.length) && (bt = tt.length);
        var dt = new(tt instanceof uQ ? uQ : tt instanceof gQ ? gQ : PQ)(bt - jt);
        return dt.set(tt.subarray(jt, bt)), dt
      },
      aC = function(tt, jt, bt) {
        var dt = jt / 8 | 0;
        tt[dt] |= bt <<= 7 & jt, tt[dt + 1] |= bt >>> 8
      },
      QC = function(tt, jt, bt) {
        var dt = jt / 8 | 0;
        tt[dt] |= bt <<= 7 & jt, tt[dt + 1] |= bt >>> 8, tt[dt + 2] |= bt >>> 16
      },
      CC = function(tt, jt) {
        for (var bt = [], dt = 0; tt.length > dt; ++dt) tt[dt] && bt.push({
          s: dt,
          f: tt[dt]
        });
        var qt = bt.length,
          Kt = bt.slice();
        if (!qt) return [new PQ(0), 0];
        if (1 == qt) {
          var Wt = new PQ(bt[0].s + 1);
          return Wt[bt[0].s] = 1, [Wt, 1]
        }
        bt.sort((function(tt, jt) {
          return tt.f - jt.f
        })), bt.push({
          s: -1,
          f: 25001
        });
        var Dt = bt[0],
          Qt = bt[1],
          Ct = 0,
          Jt = 1,
          Vt = 2;
        for (bt[0] = {
            s: -1,
            f: Dt.f + Qt.f,
            l: Dt,
            r: Qt
          }; Jt != qt - 1;) Dt = bt[bt[Vt].f > bt[Ct].f ? Ct++ : Vt++], Qt = bt[Ct != Jt && bt[Vt].f > bt[Ct].f ? Ct++ : Vt++], bt[Jt++] = {
          s: -1,
          f: Dt.f + Qt.f,
          l: Dt,
          r: Qt
        };
        var pt = Kt[0].s;
        for (dt = 1; qt > dt; ++dt) Kt[dt].s > pt && (pt = Kt[dt].s);
        var It = new uQ(pt + 1),
          Tt = JC(bt[Jt - 1], It, 0);
        if (Tt > jt) {
          dt = 0;
          var nt = 0,
            ot = Tt - jt,
            rt = 1 << ot;
          for (Kt.sort((function(tt, jt) {
              return It[jt.s] - It[tt.s] || tt.f - jt.f
            })); qt > dt; ++dt) {
            var it = Kt[dt].s;
            if (jt >= It[it]) break;
            nt += rt - (1 << Tt - It[it]), It[it] = jt
          }
          for (nt >>>= ot; nt > 0;) {
            var Rt = Kt[dt].s;
            jt > It[Rt] ? nt -= 1 << jt - It[Rt]++ - 1 : ++dt
          }
          for (; dt >= 0 && nt; --dt) {
            var zt = Kt[dt].s;
            It[zt] == jt && (--It[zt], ++nt)
          }
          Tt = jt
        }
        return [new PQ(It), Tt]
      },
      JC = function(tt, jt, bt) {
        return -1 == tt.s ? Math.max(JC(tt.l, jt, bt + 1), JC(tt.r, jt, bt + 1)) : jt[tt.s] = bt
      },
      VC = function(tt) {
        for (var jt = tt.length; jt && !tt[--jt];);
        for (var bt = new uQ(++jt), dt = 0, qt = tt[0], Kt = 1, Wt = function(tt) {
            bt[dt++] = tt
          }, Dt = 1; jt >= Dt; ++Dt)
          if (tt[Dt] == qt && Dt != jt) ++Kt;
          else {
            if (!qt && Kt > 2) {
              for (; Kt > 138; Kt -= 138) Wt(32754);
              Kt > 2 && (Wt(Kt > 10 ? Kt - 11 << 5 | 28690 : Kt - 3 << 5 | 12305), Kt = 0)
            } else if (Kt > 3) {
              for (Wt(qt), --Kt; Kt > 6; Kt -= 6) Wt(8304);
              Kt > 2 && (Wt(Kt - 3 << 5 | 8208), Kt = 0)
            }
            for (; Kt--;) Wt(qt);
            Kt = 1, qt = tt[Dt]
          } return [bt.subarray(0, dt), jt]
      },
      pC = function(tt, jt) {
        for (var bt = 0, dt = 0; jt.length > dt; ++dt) bt += tt[dt] * jt[dt];
        return bt
      },
      IC = function(tt, jt, bt) {
        var dt = bt.length,
          qt = WC(jt + 2);
        tt[qt] = 255 & dt, tt[qt + 1] = dt >>> 8, tt[qt + 2] = 255 ^ tt[qt], tt[qt + 3] = 255 ^ tt[qt + 1];
        for (var Kt = 0; dt > Kt; ++Kt) tt[qt + Kt + 4] = bt[Kt];
        return 8 * (qt + 4 + dt)
      },
      TC = function(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt) {
        aC(jt, Jt++, bt), ++qt[256];
        for (var Vt = CC(qt, 15), pt = Vt[0], It = Vt[1], Tt = CC(Kt, 15), nt = Tt[0], ot = Tt[1], rt = VC(pt), it = rt[0], Rt = rt[1], zt = VC(nt), lt = zt[0], Bt = zt[1], Yt = new uQ(19), Nt = 0; it.length > Nt; ++Nt) Yt[31 & it[Nt]]++;
        for (Nt = 0; lt.length > Nt; ++Nt) Yt[31 & lt[Nt]]++;
        for (var vt = CC(Yt, 7), Ot = vt[0], St = vt[1], Mt = 19; Mt > 4 && !Ot[FQ[Mt - 1]]; --Mt);
        var Ht, ct, st, mt, et = Ct + 5 << 3,
          Ut = pC(qt, bC) + pC(Kt, dC) + Wt,
          Gt = pC(qt, pt) + pC(Kt, nt) + Wt + 14 + 3 * Mt + pC(Yt, Ot) + (2 * Yt[16] + 3 * Yt[17] + 7 * Yt[18]);
        if (Ut >= et && Gt >= et) return IC(jt, Jt, tt.subarray(Qt, Qt + Ct));
        if (aC(jt, Jt, 1 + (Ut > Gt)), Jt += 2, Ut > Gt) {
          Ht = jC(pt, It, 0), ct = pt, st = jC(nt, ot, 0), mt = nt;
          var xt = jC(Ot, St, 0);
          for (aC(jt, Jt, Rt - 257), aC(jt, Jt + 5, Bt - 1), aC(jt, Jt + 10, Mt - 4), Jt += 14, Nt = 0; Mt > Nt; ++Nt) aC(jt, Jt + 3 * Nt, Ot[FQ[Nt]]);
          Jt += 3 * Mt;
          for (var ht = [it, lt], Zt = 0; 2 > Zt; ++Zt) {
            var Pt = ht[Zt];
            for (Nt = 0; Pt.length > Nt; ++Nt) aC(jt, Jt, xt[ut = 31 & Pt[Nt]]), Jt += Ot[ut], ut > 15 && (aC(jt, Jt, Pt[Nt] >>> 5 & 127), Jt += Pt[Nt] >>> 12)
          }
        } else Ht = qC, ct = bC, st = KC, mt = dC;
        for (Nt = 0; Dt > Nt; ++Nt)
          if (dt[Nt] > 255) {
            var ut;
            QC(jt, Jt, Ht[257 + (ut = dt[Nt] >>> 18 & 31)]), Jt += ct[ut + 257], ut > 7 && (aC(jt, Jt, dt[Nt] >>> 23 & 31), Jt += XQ[ut]);
            var gt = 31 & dt[Nt];
            QC(jt, Jt, st[gt]), Jt += mt[gt], gt > 3 && (QC(jt, Jt, dt[Nt] >>> 5 & 8191), Jt += EQ[gt])
          } else QC(jt, Jt, Ht[dt[Nt]]), Jt += ct[dt[Nt]];
        return QC(jt, Jt, Ht[256]), Jt + ct[256]
      },
      nC = new gQ([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      oC = (new PQ(0), function() {
        for (var tt = new gQ(256), jt = 0; 256 > jt; ++jt) {
          for (var bt = jt, dt = 9; --dt;) bt = (1 & bt && 3988292384) ^ bt >>> 1;
          tt[jt] = bt
        }
        return tt
      }()),
      rC = function(tt, jt, bt) {
        for (; bt; ++jt) tt[jt] = bt, bt >>>= 8
      };
    const iC = !!db || !!bb,
      RC = new WeakMap,
      zC = "text/plain";
    let lC = 0,
      BC = !1;
    const YC = (tt, jt) => {
        const [bt, dt] = tt.split("#"), [qt, Kt] = bt.split("?");
        if (!Kt) return tt;
        const Wt = Kt.split("&").filter((tt => tt.split("=")[0] !== jt)).join("&");
        return `${qt}${Wt?`?${Wt}`:""}${dt?`#${dt}`:""}`
      },
      NC = function(tt, jt) {
        let bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var dt;
        const [qt, Kt] = tt.split("?"), Wt = zq({}, jt), Dt = null !== (dt = null == Kt ? void 0 : Kt.split("&").map((tt => {
          var jt;
          const [dt, qt] = tt.split("="), Kt = bt && null !== (jt = Wt[dt]) && void 0 !== jt ? jt : qt;
          return delete Wt[dt], `${dt}=${Kt}`
        }))) && void 0 !== dt ? dt : [], Qt = function(tt) {
          let jt, bt, dt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const qt = [];
          return uW(tt, (function(tt, dt) {
            Yb(tt) || Yb(dt) || "undefined" === dt || (jt = encodeURIComponent((tt => tt instanceof File)(tt) ? tt.name : tt.toString()), bt = encodeURIComponent(dt), qt[qt.length] = bt + "=" + jt)
          })), qt.join(dt)
        }(Wt);
        return Qt && Dt.push(Qt), Dt.length > 0 ? `${qt}?${Dt.join("&")}` : qt
      },
      vC = tt => {
        if (tt._encodedBody) return tt._encodedBody;
        const {
          data: jt,
          compression: bt
        } = tt;
        if (!jt) return;
        if (bt === rQ.GZipJS) {
          const tt = function(tt, jt) {
            void 0 === jt && (jt = {});
            var bt = function() {
                var tt = 4294967295;
                return {
                  p(jt) {
                    for (var bt = tt, dt = 0; jt.length > dt; ++dt) bt = oC[255 & bt ^ jt[dt]] ^ bt >>> 8;
                    tt = bt
                  },
                  d: () => 4294967295 ^ tt
                }
              }(),
              dt = tt.length;
            bt.p(tt);
            var qt, Kt, Wt, Dt, Qt = (Dt = 10 + ((qt = jt).filename && qt.filename.length + 1 || 0), function(tt, jt, bt, dt, qt, Kt) {
                var Wt = tt.length,
                  Dt = new PQ(dt + Wt + 5 * (1 + Math.floor(Wt / 7e3)) + 8),
                  Qt = Dt.subarray(dt, Dt.length - 8),
                  Ct = 0;
                if (!jt || 8 > Wt)
                  for (var Jt = 0; Wt >= Jt; Jt += 65535) {
                    var Vt = Jt + 65535;
                    Wt > Vt ? Ct = IC(Qt, Ct, tt.subarray(Jt, Vt)) : (Qt[Jt] = Kt, Ct = IC(Qt, Ct, tt.subarray(Jt, Wt)))
                  } else {
                    for (var pt = nC[jt - 1], It = pt >>> 13, Tt = 8191 & pt, nt = (1 << bt) - 1, ot = new uQ(32768), rt = new uQ(nt + 1), it = Math.ceil(bt / 3), Rt = 2 * it, zt = function(jt) {
                        return (tt[jt] ^ tt[jt + 1] << it ^ tt[jt + 2] << Rt) & nt
                      }, lt = new gQ(25e3), Bt = new uQ(288), Yt = new uQ(32), Nt = 0, vt = 0, Ot = (Jt = 0, 0), St = 0, Mt = 0; Wt > Jt; ++Jt) {
                      var Ht = zt(Jt),
                        ct = 32767 & Jt,
                        st = rt[Ht];
                      if (ot[ct] = st, rt[Ht] = ct, Jt >= St) {
                        var mt = Wt - Jt;
                        if ((Nt > 7e3 || Ot > 24576) && mt > 423) {
                          Ct = TC(tt, Qt, 0, lt, Bt, Yt, vt, Ot, Mt, Jt - Mt, Ct), Ot = Nt = vt = 0, Mt = Jt;
                          for (var et = 0; 286 > et; ++et) Bt[et] = 0;
                          for (et = 0; 30 > et; ++et) Yt[et] = 0
                        }
                        var Ut = 2,
                          Gt = 0,
                          xt = Tt,
                          ht = ct - st & 32767;
                        if (mt > 2 && Ht == zt(Jt - ht))
                          for (var Zt = Math.min(It, mt) - 1, Pt = Math.min(32767, Jt), ut = Math.min(258, mt); Pt >= ht && --xt && ct != st;) {
                            if (tt[Jt + Ut] == tt[Jt + Ut - ht]) {
                              for (var gt = 0; ut > gt && tt[Jt + gt] == tt[Jt + gt - ht]; ++gt);
                              if (gt > Ut) {
                                if (Ut = gt, Gt = ht, gt > Zt) break;
                                var Xt = Math.min(ht, gt - 2),
                                  Et = 0;
                                for (et = 0; Xt > et; ++et) {
                                  var Ft = Jt - ht + et + 32768 & 32767,
                                    yt = Ft - ot[Ft] + 32768 & 32767;
                                  yt > Et && (Et = yt, st = Ft)
                                }
                              }
                            }
                            ht += (ct = st) - (st = ot[ct]) + 32768 & 32767
                          }
                        if (Gt) {
                          lt[Ot++] = 268435456 | kQ[Ut] << 18 | fQ[Gt];
                          var Lt = 31 & kQ[Ut],
                            kt = 31 & fQ[Gt];
                          vt += XQ[Lt] + EQ[kt], ++Bt[257 + Lt], ++Yt[kt], St = Jt + Ut, ++Nt
                        } else lt[Ot++] = tt[Jt], ++Bt[tt[Jt]]
                      }
                    }
                    Ct = TC(tt, Qt, Kt, lt, Bt, Yt, vt, Ot, Mt, Jt - Mt, Ct)
                  }
                return DC(Dt, 0, dt + WC(Ct) + 8)
              }(Kt = tt, null == (Wt = jt).level ? 6 : Wt.level, null == Wt.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Kt.length)))) : 12 + Wt.mem, Dt, 0, !0)),
              Ct = Qt.length;
            return function(tt, jt) {
              var bt = jt.filename;
              if (tt[0] = 31, tt[1] = 139, tt[2] = 8, tt[8] = 2 > jt.level ? 4 : 9 == jt.level ? 2 : 0, tt[9] = 3, 0 != jt.mtime && rC(tt, 4, Math.floor(new Date(jt.mtime || Date.now()) / 1e3)), bt) {
                tt[3] = 8;
                for (var dt = 0; bt.length >= dt; ++dt) tt[dt + 10] = bt.charCodeAt(dt)
              }
            }(Qt, jt), rC(Qt, Ct - 8, bt.d()), rC(Qt, Ct - 4, dt), Qt
          }(function(tt) {
            var jt = tt.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(tt);
            for (var bt = new PQ(tt.length + (tt.length >>> 1)), dt = 0, qt = function(tt) {
                bt[dt++] = tt
              }, Kt = 0; jt > Kt; ++Kt) {
              if (dt + 5 > bt.length) {
                var Wt = new PQ(dt + 8 + (jt - Kt << 1));
                Wt.set(bt), bt = Wt
              }
              var Dt = tt.charCodeAt(Kt);
              128 > Dt ? qt(Dt) : 2048 > Dt ? (qt(192 | Dt >>> 6), qt(128 | 63 & Dt)) : Dt > 55295 && 57344 > Dt ? (qt(240 | (Dt = 65536 + (1047552 & Dt) | 1023 & tt.charCodeAt(++Kt)) >>> 18), qt(128 | Dt >>> 12 & 63), qt(128 | Dt >>> 6 & 63), qt(128 | 63 & Dt)) : (qt(224 | Dt >>> 12), qt(128 | Dt >>> 6 & 63), qt(128 | 63 & Dt))
            }
            return DC(bt, 0, dt)
          }(ha(jt)), {
            mtime: 0
          });
          return {
            contentType: zC,
            body: tt.buffer.slice(tt.byteOffset, tt.byteOffset + tt.byteLength),
            estimatedSize: tt.byteLength
          }
        }
        if (bt === rQ.Base64) {
          const tt = function(tt) {
              return tt ? btoa(encodeURIComponent(tt).replace(/%([0-9A-F]{2})/g, ((tt, jt) => String.fromCharCode(parseInt(jt, 16))))) : tt
            }(ha(jt)),
            bt = (tt => "data=" + encodeURIComponent("string" == typeof tt ? tt : ha(tt)))(tt);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: bt,
            estimatedSize: new Blob([bt]).size
          }
        }
        const dt = ha(jt);
        return {
          contentType: "application/json",
          body: dt,
          estimatedSize: new Blob([dt]).size
        }
      },
      OC = tt => {
        const jt = () => "sendBeacon" === tt.transport ? {
          url: NC(tt.url, {
            compression: rQ.Base64
          }),
          encodedBody: vC(zq(zq({}, tt), {}, {
            compression: rQ.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: YC(tt.url, "compression"),
          encodedBody: vC(zq(zq({}, tt), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let bt;
        try {
          bt = vC(tt)
        } catch (bt) {
          if (zK(tt.compression, Pa(tt.url, "compression"))) return hW.error("Failed to gzip request body, sending uncompressed payload", bt), jt();
          throw bt
        }
        return bt && zK(tt.compression, Pa(tt.url, "compression")) && !((dt = bt.body) instanceof ArrayBuffer ? RK(new Uint8Array(dt)) : ArrayBuffer.isView(dt) && RK(new Uint8Array(dt.buffer, dt.byteOffset, dt.byteLength))) ? (BC = !0, jt()) : {
          url: tt.url,
          encodedBody: bt
        };
        var dt
      },
      SC = tt => {
        try {
          return OC(tt)
        } catch (Kt) {
          var jt;
          return hW.error(Kt), void(null === (jt = tt.callback) || void 0 === jt || jt.call(tt, {
            statusCode: 0,
            error: Kt
          }))
        }
      },
      MC = function() {
        var tt = Xb((function*(tt) {
          const jt = yield function(tt) {
            return OK.apply(this, arguments)
          }(ha(tt.data), Kt.DEBUG, {
            rethrow: !0
          });
          if (!jt) return tt;
          const bt = yield jt.arrayBuffer();
          return zq(zq({}, tt), {}, {
            _encodedBody: {
              contentType: zC,
              body: bt,
              estimatedSize: bt.byteLength
            }
          })
        }));
        return function(jt) {
          return tt.apply(this, arguments)
        }
      }(),
      HC = /Failed to fetch|NetworkError|Load failed/i,
      cC = tt => "TypeError" === (null == tt ? void 0 : tt.name) && HC.test((null == tt ? void 0 : tt.message) || ""),
      sC = tt => {
        try {
          const jt = function(tt) {
            let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof tt || !tt) return;
            const bt = tt.trim(),
              dt = /^\d+\s*,/.test(bt) ? bt.slice(0, bt.indexOf(",")).trim() : bt;
            if (/^\d+$/.test(dt)) {
              const tt = 1e3 * Math.min(Number(dt), 300);
              return tt > 0 ? tt : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(dt)) return;
            const qt = /^\w{3} \w{3} /.test(dt) ? dt + " GMT" : dt,
              Kt = Date.parse(qt) - jt;
            return Number.isFinite(Kt) && Kt > 0 ? Math.min(Kt, aq) : void 0
          }(tt());
          return Yb(jt) ? void 0 : Math.min(jt, 3e4)
        } catch (tt) {
          return
        }
      },
      mC = tt => {
        const jt = SC(tt);
        if (!jt) return;
        const bt = new db;
        RC.set(bt, !0);
        const {
          url: dt,
          encodedBody: qt
        } = jt;
        bt.open(tt.method || "GET", dt, !0);
        const {
          contentType: Kt,
          body: Wt
        } = null != qt ? qt : {};
        uW(tt.headers, (function(tt, jt) {
          bt.setRequestHeader(jt, tt)
        })), Kt && bt.setRequestHeader("Content-Type", Kt), tt.timeout && (bt.timeout = tt.timeout), bt.onreadystatechange = () => {
          if (4 === bt.readyState) {
            var jt;
            const dt = {
              statusCode: bt.status,
              text: bt.responseText
            };
            if (200 === bt.status) try {
              dt.json = JSON.parse(bt.responseText)
            } catch (tt) {}
            null === (jt = tt.callback) || void 0 === jt || jt.call(tt, dt, sC((() => bt.getResponseHeader("Retry-After"))))
          }
        }, bt.send(Wt)
      },
      eC = tt => {
        const jt = SC(tt);
        if (!jt) return;
        const {
          url: bt,
          encodedBody: dt
        } = jt, {
          contentType: qt,
          body: Kt,
          estimatedSize: Wt
        } = null != dt ? dt : {}, Dt = new Headers;
        uW(tt.headers, (function(tt, jt) {
          Dt.append(jt, tt)
        })), qt && Dt.append("Content-Type", qt);
        let Qt = null,
          Ct = !1;
        if (qb) {
          const jt = new qb;
          Qt = {
            signal: jt.signal,
            timeout: setTimeout((() => {
              Ct = !0;
              try {
                jt.abort(Vq("AbortError", "PostHog request timed out" + ((bt = tt.timeout) ? ` after ${bt}ms` : "")))
              } catch (tt) {
                Vt(tt)
              }
              var bt
            }), tt.timeout)
          }
        }
        let Jt = !1;
        const Vt = jt => {
          var bt;
          Jt || (Jt = !0, Ct && "AbortError" === (null == jt ? void 0 : jt.name) || cC(jt) ? hW.warn(jt) : hW.error(jt), null === (bt = tt.callback) || void 0 === bt || bt.call(tt, {
            statusCode: 0,
            error: jt
          }))
        };
        let pt = 0;
        const It = () => {
          lC -= pt, pt = 0, Qt && clearTimeout(Qt.timeout)
        };
        try {
          const jt = zq({
              method: (null == tt ? void 0 : tt.method) || "GET",
              headers: Dt,
              referrerPolicy: "strict-origin",
              body: Kt,
              signal: null == Qt ? void 0 : Qt.signal
            }, tt.fetchOptions),
            dt = null != Wt ? Wt : Yb(Kt) ? 0 : void 0;
          jt.keepalive = "POST" === jt.method && !tt._keepaliveDisabled && !1 !== jt.keepalive && jt.body === Kt && !Yb(dt) && dt >= 0 && 52428.8 > lC + dt, jt.keepalive && (pt = dt, lC += pt), bb(bt, jt).then((jt => jt.text().then((bt => {
            var dt;
            if (Jt) return;
            const qt = {
              statusCode: jt.status,
              text: bt
            };
            if (200 === jt.status) try {
              qt.json = JSON.parse(bt)
            } catch (tt) {
              hW.error(tt)
            }
            Jt = !0, It(), null === (dt = tt.callback) || void 0 === dt || dt.call(tt, qt, sC((() => jt.headers.get("Retry-After"))))
          })))).catch((tt => {
            It(), Vt(tt)
          })).finally(It)
        } catch (tt) {
          It(), Vt(tt)
        }
      },
      UC = tt => {
        try {
          var jt;
          const {
            url: bt,
            encodedBody: dt
          } = OC(tt), {
            contentType: qt,
            body: Kt,
            estimatedSize: Wt
          } = null != dt ? dt : {};
          if (!Kt) return;
          const Dt = Kt instanceof Blob ? Kt : new Blob([Kt], {
            type: qt
          });
          if (Aj.sendBeacon(bt, Dt)) return;
          const Qt = Rb(tt.data) ? tt.data : null === (jt = tt.data) || void 0 === jt ? void 0 : jt.batch;
          if (Rb(Qt) && Qt.length > 1 && (null != Wt ? Wt : 0) > 16384) {
            const jt = Math.ceil(Qt.length / 2),
              bt = jt => Rb(tt.data) ? jt : zq(zq({}, tt.data), {}, {
                batch: jt
              });
            return UC(zq(zq({}, tt), {}, {
              data: bt(Qt.slice(0, jt))
            })), void UC(zq(zq({}, tt), {}, {
              data: bt(Qt.slice(jt))
            }))
          }
          hW.warn(`Beacon of ~${null!=Wt?Wt:0} bytes was rejected by the browser, falling back to ${bb?"fetch":"XHR"}`), bb ? eC(zq(zq({}, tt), {}, {
            _keepaliveDisabled: !0
          })) : mC(tt)
        } catch (tt) {
          hW.warn("Beacon send failed", tt)
        }
      },
      GC = (tt, jt, bt, dt) => {
        const qt = "query" === dt ? "POST" === jt ? "sent_at" : "_" : void 0;
        return NC(bt === rQ.GZipJS ? YC(tt, "compression") : tt, zq(zq({}, qt ? {
          [qt]: Date.now().toString()
        } : {}), bt === rQ.GZipJS ? {} : {
          compression: bt
        }))
      },
      xC = (() => {
        const tt = [];
        return bb && tt.push({
          transport: "fetch",
          method: eC
        }), db && tt.push({
          transport: "XHR",
          method: mC
        }), (null == Aj ? void 0 : Aj.sendBeacon) && tt.push({
          transport: "sendBeacon",
          method: UC
        }), tt
      })();
    let hC = !iC && -1 === (null == Wb ? void 0 : Wb.indexOf("MSIE")) && -1 === (null == Wb ? void 0 : Wb.indexOf("Mozilla"));

    function ZC(tt, jt, bt) {
      var dt, qt, Kt;
      bt && (jt = zq(zq({}, jt), {}, {
        callback: tt => bt(tt)
      })), tt.__loaded ? hC ? tt.__request_queue.push(jt) : tt.rateLimiter.isServerRateLimited(jt.batchKey) ? jt.fireCallbackOnDrop && (null === (qt = jt.callback) || void 0 === qt || qt.call(jt, {
        statusCode: 429
      })) : (jt.transport = jt.transport || tt.config.api_transport, jt.headers = zq(zq({}, tt.config.request_headers), jt.headers), jt.compression = "best-available" === jt.compression ? null !== (dt = tt.compression) && void 0 !== dt ? dt : jt.compressionFallback : jt.compression, (Yb(tt.config.disable_beacon) ? tt.config.__preview_disable_beacon : tt.config.disable_beacon) && (jt.disableTransport = ["sendBeacon"]), jt.fetchOptions = jt.fetchOptions || tt.config.fetch_options, ((tt, jt) => {
        var bt, dt, qt;
        const Kt = zq(zq({}, tt), {}, {
          callback: null != jt ? jt : jt => {
            var bt;
            return null === (bt = tt.callback) || void 0 === bt ? void 0 : bt.call(tt, jt)
          }
        });
        Kt.timeout = Kt.timeout || 6e4;
        const Wt = null !== (bt = Kt.transport) && void 0 !== bt ? bt : "fetch";
        "sendBeacon" === Wt && Yb(Kt.compression) && Kt.data && (Kt.compression = rQ.Base64), "POST" === Kt.method && Kt.data && ("capture-body" === Kt.timestampMode ? Kt.data = (tt => {
          var jt, bt;
          const dt = (Rb(tt) ? tt : [tt]).map((tt => zq(zq({}, tt), tt.timestamp instanceof Date && !isNaN(tt.timestamp.getTime()) ? {
              timestamp: tt.timestamp.toISOString()
            } : {}))),
            qt = dt[0];
          return {
            api_key: null !== (jt = null == qt || null === (bt = qt.properties) || void 0 === bt ? void 0 : bt.token) && void 0 !== jt ? jt : null == qt ? void 0 : qt.token,
            batch: dt,
            sent_at: (new Date).toISOString()
          }
        })(Kt.data) : "body" === Kt.timestampMode && (Kt.data = function(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return Rb(tt) ? tt.map((tt => zq(zq({}, tt), {}, {
            sent_at: jt
          }))) : zq(zq({}, tt), {}, {
            sent_at: jt
          })
        }(Kt.data))), Kt.url = GC(Kt.url, Kt.method, Kt.compression, Kt.timestampMode);
        const Dt = xC.filter((tt => !Kt.disableTransport || !tt.transport || !Kt.disableTransport.includes(tt.transport))),
          Qt = null !== (dt = null === (qt = function(tt, jt) {
            for (let bt = 0; tt.length > bt; bt++)
              if (jt(tt[bt])) return tt[bt]
          }(Dt, (tt => tt.transport === Wt))) || void 0 === qt ? void 0 : qt.method) && void 0 !== dt ? dt : Dt[0].method;
        if (!Qt) throw new Error("No available transport method");
        const Ct = tt => {
          try {
            Qt(tt)
          } catch (tt) {
            var jt;
            cC(tt) ? hW.warn(tt) : hW.error(tt), null === (jt = Kt.callback) || void 0 === jt || jt.call(Kt, {
              statusCode: 0,
              error: tt
            })
          }
        };
        "sendBeacon" !== Wt && !Kt.preferSyncCompression && Kt.data && Kt.compression === rQ.GZipJS && Kb && "undefined" != typeof Promise && !BC ? MC(Kt).then((tt => {
          Ct(tt)
        })).catch((jt => {
          if (lK(jt)) return BC = !0, void Ct(zq(zq({}, Kt), {}, {
            compression: void 0,
            url: GC(tt.url, tt.method, void 0, tt.timestampMode)
          }));
          (tt => {
            if (!tt || "object" != typeof tt) return !1;
            const jt = "name" in tt ? String(tt.name) : "";
            return lK(tt) || jt === iK
          })(jt) && (BC = !0), Ct(Kt)
        })) : Ct(Kt)
      })(jt, ((dt, qt) => {
        var Kt, Wt, Dt;
        tt.rateLimiter.checkForLimiting(dt), 400 > dt.statusCode || null === (Kt = (Wt = tt.config).on_request_error) || void 0 === Kt || Kt.call(Wt, dt), bt ? bt(dt, qt) : null === (Dt = jt.callback) || void 0 === Dt || Dt.call(jt, dt)
      }))) : jt.fireCallbackOnDrop && (null === (Kt = jt.callback) || void 0 === Kt || Kt.call(jt, {
        statusCode: 0
      }))
    }
    var PC = class {
      constructor(tt, jt) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = Lb((null == jt ? void 0 : jt.flush_interval_ms) || 3e3, 250, 5e3, hW.createLogger("flush interval"), 3e3), this._sendRequest = tt
      }
      enqueue(tt) {
        this._queue.push(tt), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const tt = this._queue.length > 0 ? this._formatQueue() : {},
          jt = Object.values(tt);
        [...jt.filter((tt => 0 === tt.url.indexOf("/e"))), ...jt.filter((tt => 0 !== tt.url.indexOf("/e")))].map((tt => {
          this._sendRequestSafely(zq(zq({}, tt), {}, {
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
          const tt = this._formatQueue();
          for (const jt in tt) this._sendRequestSafely(tt[jt])
        }
      }
      _sendRequestSafely(tt, jt) {
        try {
          this._sendRequest(tt, jt)
        } catch (tt) {
          hW.error(tt)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const tt = {},
          jt = {};
        uW(this._queue, (bt => {
          var dt;
          const qt = bt,
            Kt = ((qt ? qt.batchKey : null) || qt.url) + (qt.batchGroup ? `:${qt.batchGroup}` : "");
          Yb(tt[Kt]) && (tt[Kt] = zq(zq({}, qt), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), jt[Kt] = []), null === (dt = tt[Kt].data) || void 0 === dt || dt.push(qt.data), qt.callback && jt[Kt].push(qt.callback)
        }));
        for (const bt in jt) {
          const dt = jt[bt];
          dt.length && (tt[bt].callback = tt => {
            for (const jt of dt) jt(tt)
          })
        }
        return this._queue = [], tt
      }
    };
    const uC = ["retriesPerformedSoFar"];
    var gC = class {
        constructor(tt) {
          this._instance = tt, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!Yb(fj) && "onLine" in fj.navigator) {
            if (this._areWeOnline = fj.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, fW(fj, "online", this._onlineListener), fW(fj, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(tt, jt) {
          let {
            retriesPerformedSoFar: bt
          } = tt, dt = SK(tt, uC);
          Hb(bt) && (dt.url = NC(dt.url, {
            retry_count: bt
          })), ZC(this._instance, jt ? zq(zq({}, dt), {}, {
            transport: jt
          }) : dt, ((tt, jt) => {
            var qt;
            if (200 !== tt.statusCode && (400 > tt.statusCode || tt.statusCode >= 500)) {
              if ((0 === tt.statusCode ? 3 : 10) > (null != bt ? bt : 0)) return void this._enqueue(zq({
                retriesPerformedSoFar: bt
              }, dt), jt);
              0 === tt.statusCode && hW.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=bt?bt:0} retries.`)
            }
            null === (qt = dt.callback) || void 0 === qt || qt.call(dt, tt)
          }))
        }
        _enqueue(tt, jt) {
          const bt = tt.retriesPerformedSoFar || 0;
          tt.retriesPerformedSoFar = bt + 1;
          const dt = Math.max(function(tt) {
              const jt = 3e3 * Math.pow(2, tt),
                bt = jt / 2,
                dt = Math.min(18e5, jt),
                qt = (Math.random() - .5) * (dt - bt);
              return Math.ceil(dt + qt)
            }(bt), null != jt ? jt : 0),
            qt = Date.now() + dt;
          this._queue.push({
            retryAt: qt,
            requestOptions: tt
          });
          let Kt = `Enqueued failed request for retry in ${dt}`;
          navigator.onLine || (Kt += " (Browser is offline)"), hW.warn(Kt), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const tt = Date.now(),
            jt = [],
            bt = this._queue.filter((bt => tt > bt.retryAt || (jt.push(bt), !1)));
          if (this._queue = jt, bt.length > 0)
            for (const {
                requestOptions: dt
              }
              of bt) this.retriableRequest(dt)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, Yb(fj) || (this._onlineListener && (fj.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (fj.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: tt
            }
            of this._queue) try {
            this._instance._send_request(zq(zq({}, tt), {}, {
              callback: Rb(tt.data) ? void 0 : tt.callback,
              transport: "sendBeacon"
            }))
          } catch (dt) {
            hW.error(dt)
          }
          this._queue = []
        }
      },
      XC = class {
        constructor(tt) {
          this._instance = tt, this._updateScrollData = () => {
            var tt, jt, bt, dt;
            this._context || (this._context = {});
            const qt = this.scrollElement(),
              Kt = this.scrollY(),
              Wt = qt ? Math.max(0, qt.scrollHeight - qt.clientHeight) : 0,
              Dt = Kt + ((null == qt ? void 0 : qt.clientHeight) || 0),
              Qt = (null == qt ? void 0 : qt.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(Kt), this._context.maxScrollY = Math.max(Kt, null !== (tt = this._context.maxScrollY) && void 0 !== tt ? tt : 0), this._context.maxScrollHeight = Math.max(Wt, null !== (jt = this._context.maxScrollHeight) && void 0 !== jt ? jt : 0), this._context.lastContentY = Dt, this._context.maxContentY = Math.max(Dt, null !== (bt = this._context.maxContentY) && void 0 !== bt ? bt : 0), this._context.maxContentHeight = Math.max(Qt, null !== (dt = this._context.maxContentHeight) && void 0 !== dt ? dt : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const tt = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), tt
        }
        startMeasuringScrollPosition() {
          fW(fj, "scroll", this._updateScrollData, {
            capture: !0
          }), fW(fj, "scrollend", this._updateScrollData, {
            capture: !0
          }), fW(fj, "resize", this._updateScrollData)
        }
        scrollElement() {
          var tt;
          if (!this._scrollRoot) return null == fj || null === (tt = fj.document) || void 0 === tt ? void 0 : tt.documentElement;
          {
            const tt = Rb(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const bt of tt) {
              var jt;
              const tt = null == fj || null === (jt = fj.document) || void 0 === jt ? void 0 : jt.querySelector(bt);
              if (tt) return tt
            }
          }
        }
        _scrollPosition(tt) {
          var jt, bt;
          const dt = "y" === tt ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const tt = this.scrollElement();
            return tt && tt[dt] || 0
          }
          return fj ? "y" === tt ? fj.scrollY || fj.pageYOffset || (null === (jt = fj.document) || void 0 === jt || null === (jt = jt.documentElement) || void 0 === jt ? void 0 : jt.scrollTop) || 0 : fj.scrollX || fj.pageXOffset || (null === (bt = fj.document) || void 0 === bt || null === (bt = bt.documentElement) || void 0 === bt ? void 0 : bt.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const EC = tt => bQ(null == tt ? void 0 : tt.config.mask_personal_data_properties, null == tt ? void 0 : tt.config.custom_personal_data_properties, null == tt ? void 0 : tt.config.disable_capture_url_hashes);
    var FC = class {
        constructor(tt, jt, bt, dt) {
          this._onSessionIdCallback = tt => {
            const jt = this._getStored();
            if (jt && jt.sessionId === tt) return;
            const bt = {
              sessionId: tt,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [Rj]: bt
            })
          }, this._instance = tt, this._sessionIdManager = jt, this._persistence = bt, this._sessionSourceParamGenerator = dt || EC, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[Rj]
        }
        getSetOnceProps() {
          var tt;
          const jt = null === (tt = this._getStored()) || void 0 === tt ? void 0 : tt.props;
          return jt ? "r" in jt ? dQ(jt, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: jt.referringDomain,
            $pathname: jt.initialPathName,
            utm_source: jt.utm_source,
            utm_campaign: jt.utm_campaign,
            utm_medium: jt.utm_medium,
            utm_content: jt.utm_content,
            utm_term: jt.utm_term
          } : {}
        }
        getSessionProps() {
          const tt = {};
          return uW(FW(this.getSetOnceProps()), ((jt, bt) => {
            "$current_url" === bt && (bt = "url"), tt[`$session_entry_${Tb(bt)}`] = jt
          })), tt
        }
      },
      yC = class {
        on(tt, jt) {
          return this._events[tt] || (this._events[tt] = []), this._events[tt].push(jt), () => {
            this._events[tt] = this._events[tt].filter((tt => tt !== jt))
          }
        }
        emit(tt, jt) {
          for (const bt of this._events[tt] || []) bt(jt);
          for (const bt of this._events["*"] || []) bt(tt, jt)
        }
        constructor() {
          this._events = {}
        }
      };
    const LC = ZW("[SessionId]"),
      kC = 864e5;
    var fC = class {
      on(tt, jt) {
        return this._eventEmitter.on(tt, jt)
      }
      constructor(tt, jt, bt) {
        var dt;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new yC, this._sessionHasBeenIdleTooLong = (tt, jt) => !(!Hb(tt) || !Hb(jt)) && Math.abs(tt - jt) > this.sessionTimeoutMs, !tt.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === tt.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = tt.config, this._persistence = tt.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = jt || KD, this._windowIdGenerator = bt || KD;
        const qt = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * Lb(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, LC.createLogger("session_idle_timeout_seconds"), 1800), tt.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + qt + "_window_id", this._primary_window_exists_storage_key = "ph_" + qt + "_primary_window_exists", this._canUseSessionStorage()) {
          const tt = vD._parse(this._window_id_storage_key),
            jt = vD._parse(this._primary_window_exists_storage_key);
          tt && !jt ? this._windowId = tt : vD._remove(this._window_id_storage_key), vD._set(this._primary_window_exists_storage_key, !0)
        }(null === (dt = this._config.bootstrap) || void 0 === dt ? void 0 : dt.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(tt) {
        return Yb(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(tt), this._sessionId && tt(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((jt => jt !== tt))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && vD._is_supported()
      }
      _setWindowId(tt) {
        tt !== this._windowId && (this._windowId = tt, this._canUseSessionStorage() && vD._set(this._window_id_storage_key, tt))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? vD._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(tt) {
        const jt = this._lastPersistedActivityTimestamp;
        return !Ob(jt) && !Ob(tt) && 5e3 > Math.abs(tt - jt)
      }
      _setSessionId(tt, jt, bt) {
        const dt = jt !== this._sessionActivityTimestamp,
          qt = !(tt !== this._sessionId || bt !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = bt, this._sessionActivityTimestamp = jt, this._sessionId = tt, qt && !dt || qt && this._isActivityChangeBelowGranularity(jt) || (this._lastPersistedActivityTimestamp = jt, this._persistence.register({
          [At]: [jt, tt, bt]
        }))
      }
      _useCrossTabRefreshHardening() {
        var tt;
        const jt = null === (tt = this._config) || void 0 === tt ? void 0 : tt.persistence_save_debounce_ms;
        return Hb(jt) && jt > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(At) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var tt;
        if (Ob(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, jt, bt] = this._getSessionId();
        jt === this._sessionId && bt === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [At]: [this._sessionActivityTimestamp, null !== (tt = this._sessionId) && void 0 !== tt ? tt : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [tt] = this._getSessionId(), jt = Hb(tt) ? tt : 0, bt = Hb(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(jt, bt)
      }
      _isSessionIdleAfterCrossTabRefresh(tt) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(tt, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const tt = this._persistence.props[At];
        return Rb(tt) && 2 === tt.length && tt.push(tt[0]), tt || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const bt = function(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const bt = (tt => {
              const jt = tt.replace(/-/g, "");
              if (32 !== jt.length) throw new Error("Not a valid UUID");
              if ("7" !== jt[12]) throw new Error("Not a UUIDv7");
              return parseInt(jt.substring(0, 12), 16)
            })(tt);
            return bt > jt + 6e4 ? void LC.error("Bootstrap sessionID cannot be in the future") : bt
          } catch (tt) {
            return void LC.error("Invalid sessionID in bootstrap", tt)
          }
        }(tt);
        return !Yb(bt) && (jt ? this._pendingBootstrapSession = {
          sessionId: tt,
          sessionStartTimestamp: bt
        } : this._setSessionId(tt, (new Date).getTime(), bt), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && fj && (fj.removeEventListener(Ej, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && vD._remove(this._primary_window_exists_storage_key)
        }, fW(fj, Ej, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const dt = jt || (new Date).getTime(),
          qt = this._sessionId;
        if (bt) this._lastCookieSyncTimestamp = dt;
        else if (Ob(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > dt || dt - this._lastCookieSyncTimestamp >= 1e3) {
          var Kt, Wt;
          null === (Kt = (Wt = this._persistence).syncCookieProperties) || void 0 === Kt || Kt.call(Wt), this._lastCookieSyncTimestamp = dt
        }
        let [, Dt, Qt] = this._getSessionId();
        const Ct = !Yb(qt) && Dt !== qt,
          Jt = this._freshestActivityTimestamp();
        let Vt = this._getWindowId();
        const pt = this._pendingBootstrapSession,
          It = !!pt && (pt.sessionStartTimestamp > dt + 6e4 || dt - pt.sessionStartTimestamp > kC),
          Tt = pt ? It : Hb(Qt) && Math.abs(dt - Qt) > kC;
        let nt = !1,
          ot = Ct,
          rt = !Dt || !!pt;
        const it = Dt;
        let Rt = !rt && !tt && this._sessionHasBeenIdleTooLong(dt, Jt);
        if (Rt && (Rt = this._isSessionIdleAfterCrossTabRefresh(dt), Rt || LC.info("cross-tab refresh kept the session alive", {
            sessionId: Dt
          }), [, Dt, Qt] = this._getSessionId(), Rt || (rt = !Dt || !!pt)), rt || Rt || Tt) {
          ot = !1;
          const tt = pt && !It;
          Dt = tt ? pt.sessionId : this._sessionIdGenerator(), Vt = this._windowIdGenerator(), LC.info("new session ID assigned", {
            sessionId: Dt,
            windowId: Vt,
            bootstrapped: !!tt,
            changeReason: {
              noSessionId: rt,
              activityTimeout: Rt,
              sessionPastMaximumLength: Tt
            }
          }), Qt = tt ? pt.sessionStartTimestamp : dt, this._pendingBootstrapSession = void 0, nt = !0
        } else Vt || (Vt = this._windowIdGenerator(), nt = !0), ot = ot || Dt !== it, ot && (LC.info("adopted cross-tab session id", {
          sessionId: Dt,
          windowId: Vt
        }), nt = !0);
        const zt = Hb(Jt) && tt && !Tt ? Jt : dt,
          lt = Hb(Qt) ? Qt : (new Date).getTime();
        this._setWindowId(Vt), this._setSessionId(Dt, zt, lt), tt || this._resetIdleTimer();
        const Bt = {
          noSessionId: rt,
          activityTimeout: Rt,
          sessionPastMaximumLength: Tt,
          crossTabAdoption: ot
        };
        return nt && this._sessionIdChangedHandlers.forEach((tt => tt(Dt, Vt, Bt))), {
          sessionId: Dt,
          windowId: Vt,
          sessionStartTimestamp: lt,
          changeReason: nt ? Bt : void 0,
          lastActivityTimestamp: Jt
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const tt = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: tt
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const wC = function(tt, jt) {
      if (!tt) return !1;
      const bt = tt.userAgent;
      if (bt && yb(bt, jt)) return !0;
      try {
        const bt = null == tt ? void 0 : tt.userAgentData;
        if ((null == bt ? void 0 : bt.brands) && bt.brands.some((tt => yb(null == tt ? void 0 : tt.brand, jt)))) return !0
      } catch (tt) {}
      return !!tt.webdriver
    };

    function AC() {
      return (AC = Xb((function*() {
        const tt = null == Aj ? void 0 : Aj.userAgentData;
        if (null == tt ? void 0 : tt.getHighEntropyValues) try {
          const jt = yield tt.getHighEntropyValues(["model"]), bt = null == jt ? void 0 : jt.model;
          return Nb(bt) && bt.length > 0 ? bt : void 0
        } catch (tt) {
          return void hW.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", tt)
        }
      }))).apply(this, arguments)
    }

    function tJ(tt, jt) {
      let bt = `$survey_${jt}/${tt.id}`;
      return tt.current_iteration && tt.current_iteration > 0 && (bt = `$survey_${jt}/${tt.id}/${tt.current_iteration}`), bt
    }

    function jJ(tt) {
      var jt;
      return !!(null === (jt = tt.conditions) || void 0 === jt || null === (jt = jt.events) || void 0 === jt || null === (jt = jt.values) || void 0 === jt ? void 0 : jt.length)
    }
    const bJ = (tt, jt) => {
        if (!(tt => {
            try {
              new RegExp(tt)
            } catch (tt) {
              return !1
            }
            return !0
          })(jt)) return !1;
        try {
          return new RegExp(jt).test(tt)
        } catch (tt) {
          return !1
        }
      },
      dJ = tt => tt.toLowerCase(),
      qJ = {
        exact: (tt, jt) => jt.some((jt => tt.some((tt => jt === tt)))),
        is_not: (tt, jt) => jt.every((jt => tt.every((tt => jt !== tt)))),
        regex: (tt, jt) => jt.some((jt => tt.some((tt => bJ(jt, tt))))),
        not_regex: (tt, jt) => jt.every((jt => tt.every((tt => !bJ(jt, tt))))),
        icontains: (tt, jt) => jt.map(dJ).some((jt => tt.map(dJ).some((tt => jt.includes(tt))))),
        not_icontains: (tt, jt) => jt.map(dJ).every((jt => tt.map(dJ).every((tt => !jt.includes(tt))))),
        gt: (tt, jt) => jt.some((jt => {
          const bt = parseFloat(jt);
          return !isNaN(bt) && tt.some((tt => bt > parseFloat(tt)))
        })),
        lt: (tt, jt) => jt.some((jt => {
          const bt = parseFloat(jt);
          return !isNaN(bt) && tt.some((tt => bt < parseFloat(tt)))
        }))
      };

    function KJ(tt, jt) {
      return !tt || Object.entries(tt).every((tt => {
        let [bt, dt] = tt;
        const qt = null == jt ? void 0 : jt[bt];
        if (null == qt) return !1;
        const Kt = qJ[dt.operator];
        return !!Kt && Kt(dt.values.map(String), [String(qt)])
      }))
    }

    function WJ(tt, jt, bt) {
      return ha({
        distinct_id: tt,
        userPropertiesToSet: jt,
        userPropertiesToSetOnce: bt
      })
    }
    const DJ = "custom",
      aJ = "i.posthog.com",
      QJ = /^\/static\//,
      CJ = ["/s/", "/e/", "/i/"];
    var JJ = class {
      constructor(tt) {
        this._regionCache = {}, this.instance = tt
      }
      get apiHost() {
        const tt = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === tt ? "https://us.i.posthog.com" : tt
      }
      get flagsApiHost() {
        const tt = this.instance.config.flags_api_host;
        return tt ? tt.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var tt;
        let jt = null === (tt = this.instance.config.ui_host) || void 0 === tt ? void 0 : tt.replace(/\/$/, "");
        return jt || (jt = this.apiHost.replace(`.${aJ}`, ".posthog.com")), "https://app.posthog.com" === jt ? "https://us.posthog.com" : jt
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : DJ), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(tt) {
        if (!QJ.test(tt)) return;
        const jt = this.instance.config.asset_host;
        return "string" == typeof jt && jt.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(tt) {
        const jt = Za(tt);
        return jt ? jt.protocol + "//" + jt.host + jt.pathname : void 0
      }
      _prepareEndpoint(tt, jt, bt) {
        if ("ui" === tt) return bt;
        let dt = bt;
        const qt = this.instance.config.rewriteRequestPath;
        if (qt) {
          var Kt;
          const tt = (null === (Kt = Za(bt)) || void 0 === Kt ? void 0 : Kt.href) || bt;
          dt = qt(new URL(tt)).toString()
        }
        if (qt && "api" === tt && CJ.some((tt => 0 === jt.indexOf(tt)))) {
          const tt = this._urlKey(dt);
          if (tt) {
            const jt = this.apiHost;
            let bt = this._ingestionEndpoints;
            (null == bt ? void 0 : bt.apiHost) === jt && bt.rewriteRequestPath === qt || (bt = {
              apiHost: jt,
              rewriteRequestPath: qt,
              urls: new Set
            }, this._ingestionEndpoints = bt), bt.urls.add(tt)
          }
        }
        return dt
      }
      isIngestionEndpoint(tt) {
        const jt = this._ingestionEndpoints,
          bt = this._urlKey(tt);
        return (null == jt ? void 0 : jt.apiHost) === this.apiHost && jt.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!bt && jt.urls.has(bt)
      }
      endpointFor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (jt && (jt = "/" === jt[0] ? jt : `/${jt}`), "ui" === tt) return this._prepareEndpoint(tt, jt, this.uiHost + jt);
        if ("flags" === tt) return this._prepareEndpoint(tt, jt, this.flagsApiHost + jt);
        if ("assets" === tt) {
          const bt = this._staticAssetHostOverride(jt);
          if (bt) return this._prepareEndpoint(tt, jt, `${bt}${jt}`)
        }
        if (this.region === DJ) return this._prepareEndpoint(tt, jt, this.apiHost + jt);
        const bt = aJ + jt;
        switch (tt) {
          case "assets":
            return this._prepareEndpoint(tt, jt, `https://${this.region}-assets.${bt}`);
          case "api":
            return this._prepareEndpoint(tt, jt, `https://${this.region}.${bt}`)
        }
      }
    };
    const VJ = ZW("[Surveys]"),
      pJ = tt => {
        try {
          const jt = (tt => ((tt, jt) => `seenSurvey_${function(tt){return tt.current_iteration&&tt.current_iteration>0?`${tt.id}_${tt.current_iteration}`:tt.id}(jt)}`)(0, tt))(tt);
          if (localStorage.getItem(jt)) return;
          localStorage.setItem(jt, "true")
        } catch (tt) {
          VJ.error("Failed to persist survey seen state", tt)
        }
      },
      IJ = [zQ, BQ, lQ],
      TJ = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: HQ
      },
      nJ = ZW("[PostHog ExternalIntegrations]"),
      oJ = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var rJ = class {
      constructor(tt) {
        this._instance = tt
      }
      _loadScript(tt, jt) {
        var bt, dt;
        null === (bt = ab.__PosthogExtensions__) || void 0 === bt || null === (dt = bt.loadExternalDependency) || void 0 === dt || dt.call(bt, this._instance, tt, (tt => {
          if (tt) return nJ.error("failed to load script", tt);
          jt()
        }))
      }
      startIfEnabledOrStop() {
        var tt;
        for (const [qt, Kt] of Object.entries(null !== (tt = this._instance.config.integrations) && void 0 !== tt ? tt : {})) {
          var jt, bt, dt;
          Kt && !(null === (jt = ab.__PosthogExtensions__) || void 0 === jt || null === (jt = jt.integrations) || void 0 === jt ? void 0 : jt[qt]) && this._loadScript(oJ[qt], (() => {
            var tt;
            null === (tt = ab.__PosthogExtensions__) || void 0 === tt || null === (tt = tt.integrations) || void 0 === tt || null === (tt = tt[qt]) || void 0 === tt || tt.start(this._instance)
          })), !Kt && (null === (bt = ab.__PosthogExtensions__) || void 0 === bt || null === (bt = bt.integrations) || void 0 === bt ? void 0 : bt[qt]) && (null === (dt = ab.__PosthogExtensions__) || void 0 === dt || null === (dt = dt.integrations) || void 0 === dt || null === (dt = dt[qt]) || void 0 === dt || dt.stop())
        }
      }
    };
    const iJ = "autocapture",
      RJ = "featureFlags",
      zJ = "logs",
      lJ = "surveys";
    var BJ = class {
        constructor(tt) {
          this._instance = tt
        }
        initialize() {}
        get(tt) {
          const jt = this._instance.persistence;
          if ("string" == typeof tt) return null == jt ? void 0 : jt.get_property(tt);
          const bt = {};
          for (const dt of tt) {
            const tt = null == jt ? void 0 : jt.get_property(dt);
            Yb(tt) || (bt[dt] = tt)
          }
          return bt
        }
        set(tt, jt) {
          var bt;
          null === (bt = this._instance.persistence) || void 0 === bt || bt.register("string" == typeof tt ? {
            [tt]: jt
          } : tt)
        }
        remove(tt) {
          var jt;
          null === (jt = this._instance.persistence) || void 0 === jt || jt.unregister(tt)
        }
      },
      YJ = class {
        constructor(tt) {
          this.instance = tt, this._logger = hW, this.kv = new BJ(tt), this.onEvent = tt => sQ(this.instance._addCaptureHook(((jt, bt) => {
            if (bt) try {
              tt({
                event: jt,
                properties: bt.properties
              })
            } catch (tt) {
              this._logger.error("Browser extension event listener failed", tt)
            }
          }))), this.onRemoteConfig = tt => {
            const jt = jt => {
                try {
                  tt(jt)
                } catch (tt) {
                  this._logger.error("Browser extension remote config listener failed", tt)
                }
              },
              bt = this.instance._internalEventEmitter.on("extensionsRemoteConfig", jt);
            return this.instance._lastRemoteConfig && jt(this.instance._lastRemoteConfig), sQ(bt)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var tt;
          return null !== (tt = this.instance.get_property("$device_id")) && void 0 !== tt ? tt : this.distinctId
        }
        get deviceId() {
          const tt = this.instance.get_property(Nt);
          return "string" == typeof tt ? tt : void 0
        }
        get library() {
          return {
            name: Kt.LIB_NAME,
            version: Kt.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var tt, jt;
          return null !== (tt = null === (jt = this.instance.persistence) || void 0 === jt ? void 0 : jt.get_initial_props()) && void 0 !== tt ? tt : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var tt, jt, bt, dt, qt;
            const Kt = null === (tt = this.instance.sessionManager) || void 0 === tt ? void 0 : tt.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (jt = null == Kt ? void 0 : Kt.sessionId) && void 0 !== jt ? jt : "",
              windowId: null !== (bt = null == Kt ? void 0 : Kt.windowId) && void 0 !== bt ? bt : "",
              sessionStartTimestamp: null !== (dt = null == Kt ? void 0 : Kt.sessionStartTimestamp) && void 0 !== dt ? dt : 0,
              lastActivityTimestamp: null !== (qt = null == Kt ? void 0 : Kt.lastActivityTimestamp) && void 0 !== qt ? qt : 0
            }
          } catch (tt) {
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
          return zb(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(tt) {
          let jt;
          switch (tt) {
            case RJ:
            case "featureFlagsCommon":
              jt = this.instance.featureFlags;
              break;
            case zJ:
              jt = this.instance.logs;
              break;
            case lJ:
              jt = this.instance.surveys;
              break;
            case iJ:
              jt = this.instance.autocapture
          }
          return jt
        }
        capture(tt, jt, bt) {
          bt ? this.instance.capture(tt, jt, {
            timestamp: bt.timestamp,
            uuid: bt.uuid,
            $set: bt.set,
            $set_once: bt.setOnce
          }) : this.instance.capture(tt, jt)
        }
        registerDynamicEventProperties(tt) {
          return sQ(this.instance._registerExtensionEventProperties(tt))
        }
        sendRequest(tt) {
          var jt = this;
          return Xb((function*(tt) {
            let bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var dt;
            const qt = null !== (dt = bt.target) && void 0 !== dt ? dt : "api",
              Kt = jt.instance.requestRouter.endpointFor(qt, tt),
              Wt = "api" === qt && "/i/v1/logs" === tt,
              Dt = {
                method: bt.method,
                url: bt.query ? NC(Kt, bt.query) : Kt,
                data: bt.body,
                headers: bt.headers,
                timeout: bt.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: bt.transport,
                compression: bt.compression,
                compressionFallback: "flags" === bt.target && "best-available" === bt.compression ? Cb.Base64 : void 0,
                timestampMode: bt.sentAt
              };
            return Wt && (Dt.batchKey = "logs"), "sendBeacon" === bt.transport ? (jt.instance._send_request(Dt), {
              statusCode: 202
            }) : new Promise((tt => {
              Dt.callback = tt, jt.instance._send_request(Dt)
            }))
          })).apply(this, arguments)
        }
      };
    const NJ = {};
    let vJ = 0;
    const OJ = () => {},
      SJ = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      MJ = "Surveys module not available",
      HJ = "sanitize_properties is deprecated. Use before_send instead",
      cJ = "Invalid value for property_denylist config: ",
      sJ = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      mJ = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      eJ = tt => "$" === tt.charAt(0) && !pb(mJ, tt),
      UJ = /^[A-Za-z0-9_-]{1,400}$/,
      GJ = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      xJ = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      hJ = ["token", "distinct_id", Oj],
      ZJ = "posthog",
      PJ = tt => {
        const jt = {};
        return tt && "unset" !== tt ? ("2025-11-30" > tt || (jt.strictMinimumDuration = !0), "2026-05-30" > tt || (jt.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > tt || (jt.streamNetworkBody = !0), "2026-08-30" > tt || (jt.captureJsonLd = !0), jt) : jt
      },
      uJ = tt => {
        var jt;
        return zq({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: kW(null == tb ? void 0 : tb.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: OJ,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != tt ? tt : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: jb && Nb(null == jb ? void 0 : jb.search) && -1 !== jb.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == fj || null === (jt = fj.location) || void 0 === jt ? void 0 : jt.protocol),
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
          on_request_error(tt) {
            hW.error("Bad HTTP status: " + tt.statusCode + " " + tt.text)
          },
          get_device_id: tt => tt,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: Xj,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: OJ
        }, (tt => ({
          rageclick: tt && tt >= "2026-05-30" ? {
            content_ignorelist: yD,
            ignore_text_selection: !0
          } : !tt || "2025-11-30" > tt || {
            content_ignorelist: !0
          },
          capture_pageview: !tt || "2025-05-24" > tt || "history_change",
          session_recording: PJ(tt),
          external_scripts_inject_target: tt && tt >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: tt && tt >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: tt && tt >= "2026-05-30" ? 250 : 0,
          split_storage: !(!tt || "2026-05-30" > tt),
          detect_google_search_app: !(!tt || "2026-05-30" > tt),
          disable_capture_url_hashes: !(!tt || "2026-06-25" > tt),
          cookieWinsOnConflict: !(!tt || "unset" === tt || "2026-08-29" > tt)
        }))(tt))
      },
      gJ = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      XJ = tt => {
        const jt = {};
        for (const [qt, Kt] of gJ) Yb(tt[qt]) || (jt[Kt] = tt[qt]);
        const bt = gW({}, jt, tt),
          dt = tt.__preview_external_dependency_versioned_paths;
        return Yb(dt) || (Yb(tt.strict_script_versioning) && (bt.strict_script_versioning = !!dt), Nb(dt) && Yb(tt.asset_host) && (bt.asset_host = dt)), Rb(tt.property_blacklist) && (Yb(tt.property_denylist) ? bt.property_denylist = tt.property_blacklist : Rb(tt.property_denylist) ? bt.property_denylist = [...tt.property_blacklist, ...tt.property_denylist] : hW.error(cJ + tt.property_denylist)), bt
      };
    var EJ = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(tt) {
          hW.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = tt
        }
      },
      FJ = class tt {
        _removeExtension(tt) {
          if (!tt) return;
          const jt = this._extensions.indexOf(tt); - 1 !== jt && this._extensions.splice(jt, 1)
        }
        _replaceExtension(tt, jt) {
          var bt;
          return this._removeExtension(tt), this._extensions.push(jt), null === (bt = jt.initialize) || void 0 === bt || bt.call(jt), jt
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const tt = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!tt && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let jt, bt, dt;
          tt ? (jt = `persistence is set to '${this.config.persistence}'`, bt = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", dt = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (jt = "persistence is disabled (disable_persistence is true)", bt = "on every page load", dt = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${jt} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${bt}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${dt}`)
        }
        _syncCookielessIdentity() {
          const tt = this.persistence;
          if (!tt || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || tt.load(!0);
          const jt = this.get_distinct_id();
          if (!jt || "$posthog_cookieless" === jt) {
            const jt = this.config.get_device_id(KD());
            this.register({
              distinct_id: jt,
              $device_id: jt
            }), tt.set_property(ij, uj)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var tt, jt;
          return null !== (tt = null === (jt = this.featureFlags) || void 0 === jt ? void 0 : jt.hasLoadedFlags) && void 0 !== tt && tt
        }
        get flagsEndpointWasHit() {
          var tt, jt;
          return null !== (tt = null === (jt = this.featureFlags) || void 0 === jt ? void 0 : jt.hasLoadedFlags) && void 0 !== tt && tt
        }
        constructor() {
          var jt;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new EJ, this._personProcessingSetOncePropertiesSent = !1, this.version = Kt.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new yC, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = uJ(), this.SentryIntegration = Sa, this.sentryIntegration = tt => function(tt, jt) {
            const bt = Oa(tt, jt);
            return {
              name: va,
              processEvent: tt => bt(tt)
            }
          }(this, tt), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new XC(this), this.pageViewManager = new Ma(this), this.rateLimiter = new xQ(this), this.requestRouter = new JJ(this), this.consent = new OD(this), this.externalIntegrations = new rJ(this);
          const bt = null !== (jt = tt.__defaultExtensionClasses) && void 0 !== jt ? jt : {};
          this.featureFlags = bt.featureFlags && new bt.featureFlags(this), this.toolbar = bt.toolbar && new bt.toolbar(this), this.surveys = bt.surveys && new bt.surveys(this), this.conversations = bt.conversations && new bt.conversations(this), this.logs = bt.logs && new bt.logs(this), this.metrics = bt.metrics && new bt.metrics(this), this.experiments = bt.experiments && new bt.experiments(this), this.exceptions = bt.exceptions && new bt.exceptions(this), this.people = {
            set: (tt, jt, bt) => {
              const dt = Nb(tt) ? {
                [tt]: jt
              } : tt;
              this.setPersonProperties(dt), null == bt || bt({})
            },
            set_once: (tt, jt, bt) => {
              const dt = Nb(tt) ? {
                [tt]: jt
              } : tt;
              this.setPersonProperties(void 0, dt), null == bt || bt({})
            }
          }, this.on("eventCaptured", (tt => hW.info(`send "${null==tt?void 0:tt.event}"`, tt)))
        }
        init(jt, bt, dt) {
          if (dt && dt !== ZJ) {
            var qt;
            const Kt = null !== (qt = NJ[dt]) && void 0 !== qt ? qt : new tt;
            return Kt._init(jt, bt, dt), NJ[dt] = Kt, NJ[ZJ][dt] = Kt, Kt
          }
          return this._init(jt, bt, dt)
        }
        _init(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            bt = arguments.length > 2 ? arguments[2] : void 0;
          var dt, qt, Wt;
          const Dt = Nb(tt) ? tt.trim() : "";
          if (!Dt) return hW.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var Qt;
          if (this.__loaded) return Dt !== (null === (Qt = this.config) || void 0 === Qt ? void 0 : Qt.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${Dt}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = uJ(jt.defaults), jt.debug = this._checkLocalStorageForDebug(jt.debug), this._originalUserConfig = jt, this._triggered_notifs = [], jt.person_profiles ? this._initialPersonProfilesConfig = jt.person_profiles : jt.process_person && (this._initialPersonProfilesConfig = jt.process_person);
          const Ct = uJ(jt.defaults),
            Jt = XJ(jt),
            Vt = gW({}, Ct, Jt, {
              name: bt,
              token: Dt
            });
          lb(Ct.rageclick) && lb(Jt.rageclick) && (Vt.rageclick = gW({}, Ct.rageclick, Jt.rageclick)), lb(Ct.session_recording) && lb(Jt.session_recording) && (Vt.session_recording = gW({}, Ct.session_recording, Jt.session_recording)), this.set_config(Vt), this.config.on_xhr_error && hW.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = jt.disable_compression ? void 0 : rQ.GZipJS;
          const pt = this._is_persistence_disabled(),
            It = !this._inCookielessMode();
          if (this.persistence = new oQ(this.config, pt, !0, It), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new oQ(zq(zq({}, this.config), {}, {
              persistence: "sessionStorage"
            }), pt, !1, It), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !pt && vD._is_supported()) {
            const tt = vD._parse(this._sessionRegisteredPropertiesStorageKey);
            Rb(tt) && tt.forEach((tt => {
              Nb(tt) && this._sessionRegisteredPropKeys.add(tt)
            }))
          } else vD._remove(this._sessionRegisteredPropertiesStorageKey);
          const Tt = zq({}, this.persistence.props),
            nt = zq({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new PC(((tt, jt) => this._send_retriable_request(tt, jt)), this.config.request_queue_config), this._retryQueue = new gC(this), this.__request_queue = [];
          const ot = this._inCookielessMode();
          ot || (this.sessionManager = new fC(this), this.sessionPropsManager = new FC(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((tt, jt, bt) => {
            ((null == bt ? void 0 : bt.activityTimeout) || (null == bt ? void 0 : bt.sessionPastMaximumLength) || (null == bt ? void 0 : bt.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (hW.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(ot)
          }), 0)) : (hW.info("Initializing extensions synchronously"), this._initExtensions(ot)), Kt.DEBUG = Kt.DEBUG || this.config.debug, Kt.DEBUG && hW.info("Starting in debug mode", {
            this: this,
            config: jt,
            thisC: zq({}, this.config),
            p: Tt,
            s: nt
          }), this.config.identity_distinct_id && !(null === (dt = jt.bootstrap) || void 0 === dt ? void 0 : dt.distinctID) && (jt.bootstrap = zq(zq({}, jt.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const rt = null === (qt = jt.bootstrap) || void 0 === qt ? void 0 : qt.distinctID;
          if (this._hasStableInitialDistinctId = !!rt && !vb(rt), null === (Wt = jt.bootstrap) || void 0 === Wt ? void 0 : Wt.distinctID) {
            const tt = jt.bootstrap.distinctID,
              bt = this.get_distinct_id(),
              dt = this.persistence.get_property(ij);
            if (jt.bootstrap.isIdentifiedID && null != bt && bt !== tt && "anonymous" === dt) this.identify(tt);
            else if (jt.bootstrap.isIdentifiedID && null != bt && bt !== tt && "identified" === dt) hW.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const bt = this.config.get_device_id(KD()),
                dt = jt.bootstrap.isIdentifiedID ? bt : tt;
              this.persistence.set_property(ij, jt.bootstrap.isIdentifiedID ? gj : uj), this.register({
                distinct_id: tt,
                $device_id: dt
              })
            }
          }
          if (ot) this.register_once({
            distinct_id: vj,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const tt = this.config.get_device_id(KD());
            this.register_once({
              distinct_id: tt,
              $device_id: tt
            }, ""), this.persistence.set_property(ij, uj)
          }
          return fW(fj, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), fW(fj, "pageshow", (() => {
            var tt;
            this._isPageUnloading = !1, this._isShutdown || null === (tt = this._retryQueue) || void 0 === tt || tt.resume()
          })), jt.segment ? Na(this, (() => this._loaded())) : this._loaded(), zb(this.config._onCapture) && this.config._onCapture !== OJ && (hW.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (tt => this.config._onCapture(tt.event, tt)))), this.config.ip && hW.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return AC.apply(this, arguments)
          }().then((tt => {
            tt && this.register({
              [vt]: tt
            })
          })).catch(OJ), this
        }
        _isSharedExtension(tt) {
          const jt = tt;
          return Nb(jt.name) && zb(jt.setup)
        }
        _enrollExtension(tt, jt) {
          var bt = this;
          this._isSharedExtension(tt) ? jt.push(Xb((function*() {
            try {
              yield tt.setup(bt._getBrowserClientAdapter())
            } catch (bt) {
              hW.error(`Failed to set up extension "${tt.name}"`, bt);
              try {
                var jt;
                yield null === (jt = tt.dispose) || void 0 === jt ? void 0 : jt.call(tt)
              } catch (jt) {
                hW.error(`Failed to dispose extension "${tt.name}"`, jt)
              }
            }
          }))) : this._extensions.push(tt)
        }
        _enrollFeatureFlags() {
          var jt, bt, dt, qt = this;
          const Kt = null !== (jt = null === (bt = this.config.__extensionClasses) || void 0 === bt ? void 0 : bt.featureFlags) && void 0 !== jt ? jt : null === (dt = tt.__defaultExtensionClasses) || void 0 === dt ? void 0 : dt.featureFlags;
          var Wt, Dt, Qt;
          if (Kt)
            if (this.featureFlags && this.featureFlags instanceof Kt || (null === (Wt = this._featureFlagsReloadingUnsubscribe) || void 0 === Wt || Wt.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new Kt(this)), zb(this.featureFlags.onReloading) && zb(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const tt = this.featureFlags;
                Xb((function*() {
                  try {
                    yield tt.setup(qt._getBrowserClientAdapter())
                  } catch (jt) {
                    hW.error("Failed to set up feature flags", jt);
                    const dt = qt._featureFlagsReloadingUnsubscribe;
                    qt._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == dt || dt()
                    } catch (tt) {
                      hW.error("Failed to unsubscribe feature flag reloading", tt)
                    }
                    try {
                      yield tt.dispose()
                    } catch (tt) {
                      hW.error("Failed to dispose feature flags", tt)
                    }
                  }
                }))()
              }
            } else null === (Dt = (Qt = this.featureFlags).initialize) || void 0 === Dt || Dt.call(Qt)
        }
        _initExtensions(jt) {
          const bt = performance.now(),
            dt = zq(zq({}, tt.__defaultExtensionClasses), this.config.__extensionClasses),
            qt = [];
          var Kt, Wt, Dt, Qt, Ct, Jt, Vt, pt;
          dt.exceptions && this._extensions.push(this.exceptions = null !== (Kt = this.exceptions) && void 0 !== Kt ? Kt : new dt.exceptions(this)), dt.historyAutocapture && this._extensions.push(this.historyAutocapture = new dt.historyAutocapture(this)), dt.tracingHeaders && this._extensions.push(this.tracingHeaders = new dt.tracingHeaders(this)), dt.siteApps && this._extensions.push(this.siteApps = new dt.siteApps(this)), dt.sessionRecording && !jt && this._extensions.push(this.sessionRecording = new dt.sessionRecording(this)), this.config.disable_scroll_properties || qt.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), dt.autocapture && this._enrollExtension(this.autocapture = new dt.autocapture(this), qt), dt.surveys && this._enrollExtension(this.surveys = null !== (Wt = this.surveys) && void 0 !== Wt ? Wt : new dt.surveys(this), qt), dt.logs && this._enrollExtension(this.logs = null !== (Dt = this.logs) && void 0 !== Dt ? Dt : new dt.logs(this), qt), dt.metrics && this._extensions.push(this.metrics = null !== (Qt = this.metrics) && void 0 !== Qt ? Qt : new dt.metrics(this)), dt.conversations && this._extensions.push(this.conversations = null !== (Ct = this.conversations) && void 0 !== Ct ? Ct : new dt.conversations(this)), dt.productTours && this._extensions.push(this.productTours = new dt.productTours(this)), dt.heatmaps && this._extensions.push(this.heatmaps = new dt.heatmaps(this)), dt.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new dt.webVitalsAutocapture(this)), dt.exceptionObserver && this._extensions.push(this.exceptionObserver = new dt.exceptionObserver(this)), dt.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new dt.deadClicksAutocapture(this, la)), dt.toolbar && this._extensions.push(this.toolbar = null !== (Jt = this.toolbar) && void 0 !== Jt ? Jt : new dt.toolbar(this)), dt.experiments && this._extensions.push(this.experiments = null !== (Vt = this.experiments) && void 0 !== Vt ? Vt : new dt.experiments(this)), dt.webMCP && this._extensions.push(this.webMCP = null !== (pt = this.webMCP) && void 0 !== pt ? pt : new dt.webMCP(this)), this._extensions.forEach((tt => {
            tt.initialize && qt.push((() => {
              var jt;
              null === (jt = tt.initialize) || void 0 === jt || jt.call(tt)
            }))
          })), qt.push((() => {
            if (this._pendingRemoteConfig) {
              const tt = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((jt => {
                var bt;
                return null === (bt = jt.onRemoteConfig) || void 0 === bt ? void 0 : bt.call(jt, tt)
              }))
            }
          })), this._processInitTaskQueue(qt, bt)
        }
        _processInitTaskQueue(tt, jt) {
          for (; tt.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - jt >= 30 && tt.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(tt, jt)
            }), 0));
            const bt = tt.shift();
            if (bt) try {
              bt()
            } catch (tt) {
              hW.error("Error initializing extension:", tt)
            }
          }
          const bt = Math.round(performance.now() - jt);
          this.register_for_session({
            [Sj]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [Mj]: bt
          }), this.config.__preview_deferred_init_extensions && hW.info(`PostHog extensions initialized (${bt}ms)`)
        }
        _onRemoteConfig(tt) {
          if (!tb || !tb.body) return hW.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(tt)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = tt), this._lastRemoteConfig = tt, this.compression = void 0, tt.ok) {
            var jt;
            const bt = tt.config;
            bt.supportedCompression && !this.config.disable_compression && (this.compression = pb(bt.supportedCompression, rQ.GZipJS) ? rQ.GZipJS : pb(bt.supportedCompression, rQ.Base64) ? rQ.Base64 : void 0), (null === (jt = bt.analytics) || void 0 === jt ? void 0 : jt.endpoint) && (this.analyticsDefaultEndpoint = bt.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : Xj
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", tt), this._extensions.forEach((jt => {
            var bt;
            return null === (bt = jt.onRemoteConfig) || void 0 === bt ? void 0 : bt.call(jt, tt)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (tt) {
            hW.critical("`loaded` function failed", tt)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == jb ? void 0 : jb.hostname)) {
            const tt = jb.hostname,
              jt = this.config.internal_or_test_user_hostname;
            ("string" == typeof jt ? tt === jt : jt.test(tt)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new ZQ(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var tt;
          this.is_capturing() && this.config.request_batching && (null === (tt = this._requestQueue) || void 0 === tt || tt.enable())
        }
        _dom_loaded() {
          this.is_capturing() && PW(this.__request_queue, (tt => this._send_retriable_request(tt))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var tt, jt, bt, dt, qt, Kt;
          this._isPageUnloading = !0, null === (tt = this.surveys) || void 0 === tt || null === (jt = tt.handlePageUnload) || void 0 === jt || jt.call(tt), null === (bt = this.metrics) || void 0 === bt || bt.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(yj), null === (dt = this.logs) || void 0 === dt || dt.flushLogs("sendBeacon"), null === (qt = this._requestQueue) || void 0 === qt || qt.unload(), null === (Kt = this._retryQueue) || void 0 === Kt || Kt.unload()) : this._shouldCapturePageleave() && this.capture(yj, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(tt) {
          ZC(this, tt)
        }
        _send_retriable_request(tt, jt) {
          this._retryQueue ? this._retryQueue.retriableRequest(tt, jt) : this._send_request(jt ? zq(zq({}, tt), {}, {
            transport: jt
          }) : tt)
        }
        _execute_array(tt) {
          vJ++;
          try {
            let jt;
            const bt = [],
              dt = [],
              qt = [];
            PW(tt, (tt => {
              if (tt)
                if (jt = tt[0], Rb(jt)) qt.push(tt);
                else if (zb(tt)) try {
                tt.call(this)
              } catch (jt) {
                hW.error("Error executing queued PostHog call", tt, jt)
              } else Rb(tt) && "alias" === jt ? bt.push(tt) : Rb(tt) && -1 !== jt.indexOf("capture") && zb(this[jt]) ? qt.push(tt) : dt.push(tt)
            }));
            const Kt = function(tt, jt) {
              PW(tt, (function(tt) {
                try {
                  if (Rb(tt[0])) {
                    let bt = jt;
                    uW(tt, (function(tt) {
                      bt = bt[tt[0]].apply(bt, tt.slice(1))
                    }))
                  } else jt[tt[0]].apply(jt, tt.slice(1))
                } catch (jt) {
                  hW.error("Error executing queued PostHog call", tt, jt)
                }
              }))
            };
            Kt(bt, this), Kt(dt, this), Kt(qt, this)
          } finally {
            vJ--
          }
        }
        push(jt) {
          if (vJ > 0 && Rb(jt) && Nb(jt[0])) {
            const bt = tt.prototype[jt[0]];
            zb(bt) && bt.apply(this, jt.slice(1))
          } else this._execute_array([jt])
        }
        get _facebookClickIdChannel() {
          return {
            property: Mt,
            persistenceKey: Ht,
            cookieName: "_fbc",
            pattern: GJ,
            register: (tt, jt) => {
              var bt;
              return null === (bt = this.persistence) || void 0 === bt ? void 0 : bt.register({
                [Ht]: {
                  value: tt,
                  delivered: jt
                }
              })
            },
            unregister: () => {
              var tt;
              return null === (tt = this.persistence) || void 0 === tt ? void 0 : tt.unregister(Ht)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: ct,
            persistenceKey: st,
            cookieName: "_fbp",
            pattern: xJ,
            register: (tt, jt) => {
              var bt;
              return null === (bt = this.persistence) || void 0 === bt ? void 0 : bt.register({
                [st]: {
                  value: tt,
                  delivered: jt
                }
              })
            },
            unregister: () => {
              var tt;
              return null === (tt = this.persistence) || void 0 === tt ? void 0 : tt.unregister(st)
            }
          }
        }
        _getPersistedMetaIdentifier(tt) {
          var jt;
          const bt = null === (jt = this.persistence) || void 0 === jt ? void 0 : jt.get_property(tt.persistenceKey);
          return Nb(bt) && tt.pattern.test(bt) ? {
            value: bt,
            delivered: !1
          } : lb(bt) && Nb(bt.value) && tt.pattern.test(bt.value) ? {
            value: bt.value,
            delivered: !0 === bt.delivered
          } : void 0
        }
        _storeMetaIdentifier(tt, jt, bt) {
          return jt === (null == bt ? void 0 : bt.value) ? {
            value: jt,
            pending: !bt.delivered
          } : (tt.register(jt, !1), {
            value: jt,
            pending: !0
          })
        }
        _readMetaCookie(tt) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const jt = AW(tt.cookieName);
          return Nb(jt) && tt.pattern.test(jt) ? jt : void 0
        }
        _updateFacebookClickId(tt, jt, bt, dt) {
          if (!this.persistence) return;
          const qt = this._facebookClickIdChannel;
          this.persistence.refreshKey(qt.persistenceKey);
          const Kt = this._getPersistedMetaIdentifier(qt);
          if (dt) return void qt.unregister();
          if (bt) return Nb(jt) && GJ.test(jt) ? this._storeMetaIdentifier(qt, jt, Kt) : void qt.unregister();
          const Wt = Nb(tt) && UJ.test(tt) ? tt : void 0,
            Dt = this._readMetaCookie(qt);
          return Dt && ((tt, jt, bt) => {
            const dt = tt.split(".");
            if (jt) return dt[3] === jt;
            if (!bt) return !0;
            const qt = bt.value.split(".");
            return dt[3] === qt[3] || Number(dt[2]) > Number(qt[2])
          })(Dt, Wt, Kt) ? this._storeMetaIdentifier(qt, Dt, Kt) : Wt ? (null == Kt ? void 0 : Kt.value.split(".")[3]) === Wt ? {
            value: Kt.value,
            pending: !Kt.delivered
          } : this._storeMetaIdentifier(qt, `fb.1.${Date.now()}.${Wt}`, Kt) : Kt ? {
            value: Kt.value,
            pending: !Kt.delivered
          } : void 0
        }
        _updateFacebookBrowserId(tt, jt, bt) {
          if (!this.persistence) return;
          const dt = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(dt.persistenceKey);
          const qt = this._getPersistedMetaIdentifier(dt);
          if (bt) return void dt.unregister();
          if (jt) return Nb(tt) && xJ.test(tt) ? this._storeMetaIdentifier(dt, tt, qt) : void dt.unregister();
          const Kt = this._readMetaCookie(dt);
          return Kt ? this._storeMetaIdentifier(dt, Kt, qt) : qt ? {
            value: qt.value,
            pending: !qt.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(tt, jt) {
          if (!this.persistence) return;
          this.persistence.refreshKey(tt.persistenceKey);
          const bt = this._getPersistedMetaIdentifier(tt);
          (null == bt ? void 0 : bt.value) !== jt || bt.delivered || tt.register(jt, !0)
        }
        capture(tt, jt, bt) {
          var dt, qt;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void hW.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (Yb(tt) || !Nb(tt)) return void hW.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === tt && this._inCookielessMode()) return;
          const Kt = !this.config.opt_out_useragent_filter && this._is_bot();
          if (Kt && !this.config.__preview_capture_bot_pageviews) return;
          const Wt = (null == bt ? void 0 : bt.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == Wt ? void 0 : Wt.isRateLimited) return void hW.critical("This capture call is ignored due to client rate limiting.");
          let Dt;
          (null == jt ? void 0 : jt.$current_url) && !Nb(null == jt ? void 0 : jt.$current_url) && (hW.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == jt || delete jt.$current_url), "$exception" !== tt || (null == bt ? void 0 : bt._originatedFromCaptureException) || hW.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (Dt = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const Qt = new Date,
            Ct = (null == bt ? void 0 : bt.timestamp) || Qt,
            Jt = Jq(null == bt ? void 0 : bt.uuid, KD);
          let Vt = {
            uuid: Jt,
            event: tt,
            properties: this.calculateEventProperties(tt, jt || {}, Ct, Jt)
          };
          "$pageview" === tt && this.config.__preview_capture_bot_pageviews && Kt && (Vt.event = "$bot_pageview", Vt.properties.$browser_type = "bot"), Wt && (Vt.properties.$lib_rate_limit_remaining_tokens = Wt.remainingTokens);
          const pt = "$feature_flag_called" === tt && !1 === Vt.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == bt ? void 0 : bt.$set) && !pt && (Vt.$set = null == bt ? void 0 : bt.$set);
          const It = lb(null == jt ? void 0 : jt.$set) ? jt.$set : void 0,
            Tt = Rb(null == jt ? void 0 : jt.$unset) ? jt.$unset : [],
            nt = (null == bt ? void 0 : bt.$unset) || [],
            ot = tt => {
              var jt;
              const dt = !!(null == bt ? void 0 : bt.$set) && tt in bt.$set;
              return {
                hasProvided: dt || !!It && tt in It,
                provided: dt ? null == bt || null === (jt = bt.$set) || void 0 === jt ? void 0 : jt[tt] : null == It ? void 0 : It[tt],
                unset: -1 !== Tt.indexOf(tt) || -1 !== nt.indexOf(tt)
              }
            },
            rt = ot(Mt),
            it = ot(ct),
            Rt = [{
              channel: this._facebookClickIdChannel,
              hasProvided: rt.hasProvided,
              update: this._updateFacebookClickId(null == Dt ? void 0 : Dt.fbclid, rt.provided, rt.hasProvided, rt.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: it.hasProvided,
              update: this._updateFacebookBrowserId(it.provided, it.hasProvided, it.unset)
            }];
          for (const {
              channel: Mt,
              hasProvided: ct,
              update: st
            }
            of Rt) st && !0 === Vt.properties.$process_person_profile && st.pending && !ct && !pt && (Vt.$set = zq({
            [Mt.property]: st.value
          }, Vt.$set));
          const zt = null == bt ? void 0 : bt.$unset;
          zt && (Vt.$unset = zt);
          const lt = pt ? void 0 : this._calculate_set_once_properties(null == bt ? void 0 : bt.$set_once, tt !== kj, tt === Lj);
          if (lt && (Vt.$set_once = lt), (null == bt ? void 0 : bt._noTruncate) || (Bt = this.config.properties_string_max_length, Vt = function(tt, jt) {
              const bt = new Set;
              return function tt(dt, qt) {
                if (dt !== Object(dt)) return jt ? jt(dt) : dt;
                if (bt.has(dt)) return;
                let Kt;
                if (bt.add(dt), Rb(dt)) Kt = [], PW(dt, (jt => {
                  Kt.push(tt(jt))
                }));
                else {
                  const jt = {};
                  uW(Gb(dt) ? yW(dt) : dt, ((dt, qt) => {
                    bt.has(dt) || (jt[qt] = tt(dt, qt))
                  })), Kt = jt
                }
                return Kt
              }(tt)
            }(Vt, (tt => Nb(tt) ? tt.slice(0, Bt) : tt))), Vt.timestamp = Ct, Yb(null == bt ? void 0 : bt.timestamp) || (Vt.properties.$event_time_override_provided = !0, Vt.properties.$event_time_override_system_time = Qt), pt && (Vt.properties = function(tt) {
              let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const bt = {},
                dt = jt => {
                  void 0 !== tt[jt] && (bt[jt] = tt[jt])
                };
              return rK.forEach(dt), jt.forEach(dt), bt
            }(Vt.properties, hJ)), tt === NQ || tt === vQ) {
            const bt = null == jt ? void 0 : jt[OQ],
              dt = null == jt ? void 0 : jt[SQ];
            pJ({
              id: bt,
              current_iteration: dt
            }), Vt.$set = zq(zq({}, Vt.$set), {}, {
              [tJ({
                id: bt,
                current_iteration: dt
              }, tt === vQ ? "responded" : "dismissed")]: !0
            })
          } else tt === YQ && (Vt.$set = zq(zq({}, Vt.$set), {}, {
            [MQ]: (new Date).toISOString()
          }));
          var Bt;
          if (tt === mQ) {
            const tt = null == jt ? void 0 : jt[UQ];
            tt && (Vt.$set = zq(zq({}, Vt.$set), {}, {
              [`${eQ}/${tt}`]: (new Date).toISOString()
            }))
          }
          const Yt = zq(zq({}, Vt.properties.$set), Vt.$set);
          if (Bb(Yt) || this.setPersonPropertiesForFlags(Yt), !Sb(this.config.before_send)) {
            const tt = this._runBeforeSend(Vt);
            if (!tt) return;
            Vt = tt, Vt.uuid = Jq(Vt.uuid, KD)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && eJ(tt) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const Nt = Rt.filter((tt => {
            let {
              channel: jt,
              update: bt
            } = tt;
            var dt, qt, Kt;
            const Wt = null !== (dt = null === (qt = Vt.$set) || void 0 === qt ? void 0 : qt[jt.property]) && void 0 !== dt ? dt : lb(null === (Kt = Vt.properties) || void 0 === Kt ? void 0 : Kt.$set) ? Vt.properties.$set[jt.property] : void 0;
            return (null == bt ? void 0 : bt.pending) && Wt === bt.value
          }));
          this._internalEventEmitter.emit("eventCaptured", Vt);
          const vt = null !== (dt = null == bt ? void 0 : bt._url) && void 0 !== dt ? dt : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            Ot = "recordings" === (null == bt ? void 0 : bt._batchKey) || /\/s\/(?:\?|$)/.test(vt),
            St = zq(zq(zq({
              method: "POST",
              url: vt,
              data: Vt,
              compression: "best-available",
              preferSyncCompression: null == bt ? void 0 : bt.send_instantly,
              timestampMode: Ot ? "body" : "capture-body",
              batchKey: null == bt ? void 0 : bt._batchKey
            }, Ot && (null === (qt = Vt.properties) || void 0 === qt ? void 0 : qt.$session_id) ? {
              batchGroup: Vt.properties.$session_id + (Vt.properties.$window_id ? `-${Vt.properties.$window_id}` : "")
            } : {}), (null == bt ? void 0 : bt.transport) ? {
              transport: bt.transport
            } : {}), Nt.length ? {
              fireCallbackOnDrop: !0,
              callback: tt => {
                if (tt.statusCode >= 200 && 300 > tt.statusCode)
                  for (const {
                      channel: jt,
                      update: bt
                    }
                    of Nt) this._markMetaIdentifierDelivered(jt, bt.value)
              }
            } : {});
          if (!this.config.request_batching || bt && !(null == bt ? void 0 : bt._batchKey) || (null == bt ? void 0 : bt.send_instantly)) {
            var Ht;
            let tt;
            !St.transport && !St.callback && Bb(null !== (Ht = this.config.request_headers) && void 0 !== Ht ? Ht : {}) && this._isPageUnloading && (tt = "sendBeacon"), this._send_retriable_request(St, tt)
          } else this._requestQueue.enqueue(St);
          return Vt
        }
        _addCaptureHook(tt) {
          return this.on("eventCaptured", (jt => tt(jt.event, jt)))
        }
        getExtension(tt) {
          var jt;
          return null === (jt = this._browserClientAdapter) || void 0 === jt ? void 0 : jt.getExtension(tt)
        }
        _getBrowserClientAdapter() {
          var tt;
          return null !== (tt = this._browserClientAdapter) && void 0 !== tt ? tt : this._browserClientAdapter = new YJ(this)
        }
        _registerExtensionEventProperties(tt) {
          this._extensionEventPropertyProducers.push(tt);
          let jt = !0;
          return () => {
            if (!jt) return;
            jt = !1;
            const bt = this._extensionEventPropertyProducers.indexOf(tt); - 1 !== bt && this._extensionEventPropertyProducers.splice(bt, 1)
          }
        }
        _processCookieIdentityChange() {
          let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var jt, bt, dt;
          return !!(null === (jt = this.persistence) || void 0 === jt ? void 0 : jt.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (dt = this.sessionPersistence) || void 0 === dt || dt.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (bt = this.featureFlags) || void 0 === bt || bt.reset(), tt && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(tt, jt, bt, dt, Kt) {
          if (bt = bt || new Date, !this.persistence || !this.sessionPersistence) return jt;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const Wt = Kt ? void 0 : this.persistence.remove_event_timer(tt);
          let Dt = zq({}, jt);
          if (Dt.token = this.config.token, Dt.$config_defaults = this.config.defaults, this._inCookielessMode() && (Dt[Oj] = !0), "$snapshot" === tt) {
            const tt = zq(zq({}, this.persistence.properties()), this.sessionPersistence.properties());
            return Dt.distinct_id = tt.distinct_id, (!Nb(Dt.distinct_id) && !Mb(Dt.distinct_id) || vb(Dt.distinct_id)) && hW.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), Dt
          }
          const Qt = function(tt, jt, bt) {
            let dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var Kt, Wt, Dt, Qt;
            if (!Wb) return {};
            const Ct = tt ? [...Xa, ...jt || []] : [],
              [Jt, Vt] = Ad(Wb),
              [pt, It] = function(tt) {
                for (let jt = 0; dq.length > jt; jt++) {
                  const [bt, dt, qt] = dq[jt], Kt = tt.match(bt);
                  if (Kt) {
                    const jt = qt && tt.match(qt) || Kt;
                    return [dt, (null == jt ? void 0 : jt[1]) || ""]
                  }
                }
                return ["", ""]
              }(Wb),
              Tt = function() {
                const tt = "u" > typeof navigator ? navigator : void 0;
                return (null == tt ? void 0 : tt.brave) ? {
                  brave: !0
                } : {}
              }(),
              nt = {};
            Yb(bt) || (nt.detectGoogleSearchApp = bt);
            const ot = {},
              rt = null === (Kt = navigator) || void 0 === Kt || null === (Kt = Kt.userAgentData) || void 0 === Kt ? void 0 : Kt.platform,
              it = null === (Wt = navigator) || void 0 === Wt ? void 0 : Wt.maxTouchPoints,
              Rt = null == fj || null === (Dt = fj.screen) || void 0 === Dt ? void 0 : Dt.width,
              zt = null == fj || null === (Qt = fj.screen) || void 0 === Qt ? void 0 : Qt.height,
              lt = null == fj ? void 0 : fj.devicePixelRatio;
            Yb(rt) || (ot.userAgentDataPlatform = rt), Yb(it) || (ot.maxTouchPoints = it), Yb(Rt) || (ot.screenWidth = Rt), Yb(zt) || (ot.screenHeight = zt), Yb(lt) || (ot.devicePixelRatio = lt);
            const Bt = gW(FW({
              $os: Jt,
              $os_version: Vt,
              $browser: Ld(Wb, navigator.vendor, Tt, nt),
              $webview_app: pt,
              $webview_app_version: It,
              $device: tq(Wb),
              $device_type: jq(Wb, ot),
              $timezone: ea(),
              $timezone_offset: qQ()
            }), {
              $current_url: ua(dt ? pq(null == jb ? void 0 : jb.href) : null == jb ? void 0 : jb.href, Ct, Fa),
              $host: null == jb ? void 0 : jb.host,
              $pathname: null == jb ? void 0 : jb.pathname,
              $raw_user_agent: Wb.length > 1e3 ? Wb.substring(0, 997) + "..." : Wb,
              $browser_version: fd(Wb, navigator.vendor, Tt, nt),
              $browser_language: wa(),
              $browser_language_prefix: Aa(),
              $screen_height: null == fj ? void 0 : fj.screen.height,
              $screen_width: null == fj ? void 0 : fj.screen.width,
              $viewport_height: null == fj ? void 0 : fj.innerHeight,
              $viewport_width: null == fj ? void 0 : fj.innerWidth,
              $lib: qt.LIB_NAME,
              $lib_version: qt.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return qt.SDK_DIST_CHANNEL && (Bt.$sdk_dist_channel = qt.SDK_DIST_CHANNEL), Bt
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: tt,
              windowId: jt
            } = this.sessionManager.checkAndGetSessionAndWindowId(Kt, bt.getTime(), !0);
            Dt.$session_id = tt, Dt.$window_id = jt
          }
          this.sessionPropsManager && gW(Dt, this.sessionPropsManager.getSessionProps());
          try {
            var Ct;
            if (this.sessionRecording) {
              const jt = this.sessionRecording.sdkDebugProperties,
                bt = !this._replayDebugPropertiesPaused && eJ(tt);
              for (const tt in jt)(bt || pb(sJ, tt)) && (Dt[tt] = jt[tt])
            }
            Dt.$sdk_debug_retry_queue_size = null === (Ct = this._retryQueue) || void 0 === Ct ? void 0 : Ct.length
          } catch (tt) {
            Dt.$sdk_debug_error_capturing_properties = String(tt)
          }
          let Jt;
          if (this.requestRouter.region === DJ && (Dt.$lib_custom_api_host = this.config.api_host), Jt = "$pageview" !== tt || Kt ? "$pageleave" !== tt || Kt ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(bt) : this.pageViewManager.doPageView(bt, dt), Dt = gW(Dt, Jt), "$pageview" === tt && tb && (Dt.title = tb.title), !Yb(Wt)) {
            const tt = bt.getTime() - Wt;
            Dt.$duration = parseFloat((tt / 1e3).toFixed(3))
          }
          Wb && this.config.opt_out_useragent_filter && (Dt.$browser_type = this._is_bot() ? "bot" : "browser");
          const Vt = this.persistence.properties(),
            pt = this.sessionPersistence.properties(),
            It = Dt.$groups,
            Tt = Vt.$groups;
          lb(It) && !Bb(It) && (Dt.$groups = zq(zq({}, lb(Tt) ? Tt : {}), It)), uW(["$referrer", "$referring_domain"], (tt => {
            tt in Vt && delete pt[tt]
          }));
          const nt = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const qt of this._extensionEventPropertyProducers.slice()) try {
              gW(nt, qt())
            } catch (tt) {
              hW.error("Failed to produce browser extension event properties", tt)
            }
          Dt = gW({}, Qt, Vt, pt, zq(zq({}, nt), Dt)), Dt.$is_identified = this._isIdentified(), Rb(this.config.property_denylist) ? uW(this.config.property_denylist, (function(tt) {
            delete Dt[tt]
          })) : hW.error(cJ + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const ot = this.config.sanitize_properties;
          ot && (hW.error(HJ), Dt = ot(Dt, tt));
          const rt = this._hasPersonProcessing();
          return Dt.$process_person_profile = rt, rt && !Kt && this._requirePersonProcessing("_calculate_event_properties"), Dt
        }
        _calculate_set_once_properties(tt) {
          let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var dt;
          if (!this.persistence || !this._hasPersonProcessing()) return tt;
          if (this._personProcessingSetOncePropertiesSent && !bt) return tt;
          const qt = this.persistence.get_initial_props(),
            Kt = null === (dt = this.sessionPropsManager) || void 0 === dt ? void 0 : dt.getSetOnceProps();
          let Wt = gW({}, qt, Kt || {}, tt || {});
          const Dt = this.config.sanitize_properties;
          return Dt && (hW.error(HJ), Wt = Dt(Wt, "$set_once")), jt && (this._personProcessingSetOncePropertiesSent = !0), Bb(Wt) ? void 0 : Wt
        }
        register(tt, jt) {
          var bt;
          null === (bt = this.persistence) || void 0 === bt || bt.register(tt, jt)
        }
        register_once(tt, jt, bt) {
          var dt;
          null === (dt = this.persistence) || void 0 === dt || dt.register_once(tt, jt, bt)
        }
        register_for_session(tt) {
          var jt, bt;
          null === (jt = this.persistence) || void 0 === jt || jt.syncCookieProperties(), this._processCookieIdentityChange(), null === (bt = this.sessionPersistence) || void 0 === bt || bt.register(tt), Object.keys(tt).forEach((tt => this._sessionRegisteredPropKeys.add(tt))), this._persistSessionRegisteredPropKeys()
        }
        unregister(tt) {
          var jt;
          null === (jt = this.persistence) || void 0 === jt || jt.unregister(tt)
        }
        unregister_for_session(tt) {
          var jt;
          null === (jt = this.sessionPersistence) || void 0 === jt || jt.unregister(tt), this._sessionRegisteredPropKeys.delete(tt), this._persistSessionRegisteredPropKeys()
        }
        _register_single(tt, jt) {
          this.register({
            [tt]: jt
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((tt => {
            var jt;
            null === (jt = this.sessionPersistence) || void 0 === jt || jt.unregister(tt)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var tt;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (tt = this.sessionPersistence) || void 0 === tt ? void 0 : tt._disabled) || !vD._is_supported()) return void vD._remove(this._sessionRegisteredPropertiesStorageKey);
          const jt = [];
          this._sessionRegisteredPropKeys.forEach((tt => jt.push(tt))), jt.length > 0 ? vD._set(this._sessionRegisteredPropertiesStorageKey, jt) : vD._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(tt, jt) {
          var bt;
          return null === (bt = this.featureFlags) || void 0 === bt ? void 0 : bt.getFeatureFlag(tt, jt)
        }
        getFeatureFlagPayload(tt) {
          var jt;
          return null === (jt = this.featureFlags) || void 0 === jt ? void 0 : jt.getFeatureFlagPayload(tt)
        }
        getFeatureFlagResult(tt, jt) {
          var bt;
          return null === (bt = this.featureFlags) || void 0 === bt ? void 0 : bt.getFeatureFlagResult(tt, jt)
        }
        getAllFeatureFlags() {
          var tt, jt;
          return null !== (tt = null === (jt = this.featureFlags) || void 0 === jt ? void 0 : jt.getAllFeatureFlags()) && void 0 !== tt ? tt : []
        }
        isFeatureEnabled(tt, jt) {
          var bt, dt;
          return null !== (bt = null === (dt = this.featureFlags) || void 0 === dt ? void 0 : dt.isFeatureEnabled(tt, jt)) && void 0 !== bt ? bt : null == jt ? void 0 : jt.defaultValue
        }
        reloadFeatureFlags() {
          var tt;
          null === (tt = this.featureFlags) || void 0 === tt || tt.reloadFeatureFlags()
        }
        updateFlags(tt, jt, bt) {
          var dt;
          null === (dt = this.featureFlags) || void 0 === dt || dt.updateFlags(tt, jt, bt)
        }
        updateEarlyAccessFeatureEnrollment(tt, jt, bt) {
          var dt;
          null === (dt = this.featureFlags) || void 0 === dt || dt.updateEarlyAccessFeatureEnrollment(tt, jt, bt)
        }
        getEarlyAccessFeatures(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            bt = arguments.length > 2 ? arguments[2] : void 0;
          var dt;
          return null === (dt = this.featureFlags) || void 0 === dt ? void 0 : dt.getEarlyAccessFeatures(tt, jt, bt)
        }
        on(tt, jt) {
          return this._internalEventEmitter.on(tt, jt)
        }
        onFeatureFlags(tt) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(tt) : (tt([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(tt) {
          return this.surveys ? this.surveys.onSurveysLoaded(tt) : (tt([], {
            isLoaded: !1,
            error: MJ
          }), () => {})
        }
        onSessionId(tt) {
          var jt, bt;
          return null !== (jt = null === (bt = this.sessionManager) || void 0 === bt ? void 0 : bt.onSessionId(tt)) && void 0 !== jt ? jt : () => {}
        }
        getSurveys(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(tt, jt) : tt([], {
            isLoaded: !1,
            error: MJ
          })
        }
        getActiveMatchingSurveys(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(tt, jt) : tt([], {
            isLoaded: !1,
            error: MJ
          })
        }
        onActiveMatchingSurveysChanged(tt) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(tt) : (tt([], {
            isLoaded: !1,
            error: MJ
          }), () => {})
        }
        renderSurvey(tt, jt) {
          var bt;
          null === (bt = this.surveys) || void 0 === bt || bt.renderSurvey(tt, jt)
        }
        displaySurvey(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TJ;
          var bt;
          null === (bt = this.surveys) || void 0 === bt || bt.displaySurvey(tt, jt)
        }
        cancelPendingSurvey(tt) {
          var jt;
          null === (jt = this.surveys) || void 0 === jt || jt.cancelPendingSurvey(tt)
        }
        canRenderSurvey(tt) {
          var jt, bt;
          return null !== (jt = null === (bt = this.surveys) || void 0 === bt ? void 0 : bt.canRenderSurvey(tt)) && void 0 !== jt ? jt : {
            visible: !1,
            disabledReason: MJ
          }
        }
        canRenderSurveyAsync(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var bt, dt;
          return null !== (bt = null === (dt = this.surveys) || void 0 === dt ? void 0 : dt.canRenderSurveyAsync(tt, jt)) && void 0 !== bt ? bt : Promise.resolve({
            visible: !1,
            disabledReason: MJ
          })
        }
        _validateIdentifyId(tt) {
          return !tt || vb(tt) ? (hW.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === tt ? (hW.critical(`The string "${tt}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(tt.toLowerCase()) && !["undefined", "null"].includes(tt.toLowerCase()) || (hW.critical(`The string "${tt}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(tt, jt, bt) {
          if (!this.__loaded || !this.persistence) return hW.uninitializedWarning("posthog.identify");
          if (Mb(tt) && (tt = tt.toString(), hW.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(tt)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const dt = this.get_distinct_id(),
            qt = this.persistence.syncCookieProperties() && this.get_distinct_id() !== dt,
            Kt = this._processCookieIdentityChange(!1),
            Wt = this.persistence._beginCookieSyncSuppression();
          let Dt = !1;
          try {
            const dt = this.get_distinct_id();
            this.register({
              $user_id: tt
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: dt
            }, ""), tt !== dt && tt !== this.get_property("__alias") && (this.unregister(Ot), this.register({
              distinct_id: tt
            }));
            const Wt = (this.persistence.get_property("$user_state") || "anonymous") === uj,
              Ct = tt !== dt,
              Jt = !Ct && Wt;
            if (Ct && Wt) {
              var Qt;
              const qt = this.config.reuseAnonymousId ? {
                distinct_id: tt
              } : {
                distinct_id: tt,
                $anon_distinct_id: dt
              };
              this.persistence.set_property(ij, gj), this.setPersonPropertiesForFlags({
                $set: jt || {},
                $set_once: bt || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", qt, {
                $set: jt || {},
                $set_once: bt || {}
              }) && (this._cachedPersonProperties = WJ(tt, jt, bt)), null === (Qt = this.featureFlags) || void 0 === Qt || Qt.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : dt)
            } else if (Jt) {
              this.persistence.set_property(ij, gj);
              const dt = jt || {},
                qt = bt || {};
              this.setPersonPropertiesForFlags({
                $set: dt,
                $set_once: qt
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: dt,
                $set_once: qt
              }) && (this._cachedPersonProperties = WJ(tt, jt, bt))
            } else(jt || bt) && this.setPersonProperties(jt, bt);
            Ct || qt || Kt ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(ot)) : Jt && (jt || bt) && this.reloadFeatureFlags(), Dt = !0
          } finally {
            Wt && this.persistence._endCookieSyncSuppression(Dt)
          }
        }
        setPersonProperties(tt, jt) {
          if (!tt && !jt) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const bt = WJ(this.get_distinct_id(), tt, jt);
          this._cachedPersonProperties !== bt ? (this.setPersonPropertiesForFlags({
            $set: tt || {},
            $set_once: jt || {}
          }, !0), this.capture("$set", {
            $set: tt || {},
            $set_once: jt || {}
          }) && (this._cachedPersonProperties = bt)) : hW.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(tt) {
          var jt;
          const bt = (Rb(tt) ? tt : [tt]).filter((tt => Nb(tt) && tt.length > 0));
          0 !== bt.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (jt = this.featureFlags) || void 0 === jt || jt.unsetPersonPropertiesForFlags(bt, !0), this.capture("$set", {
            $unset: bt
          }), this._cachedPersonProperties = null)
        }
        group(tt, jt, bt) {
          var dt;
          if (!tt || !jt) return void hW.error("posthog.group requires a group type and group key");
          null === (dt = this.persistence) || void 0 === dt || dt.syncCookieProperties(), this._processCookieIdentityChange();
          const qt = this.getGroups(),
            Kt = qt[tt] !== jt;
          if (Kt && this.resetGroupPropertiesForFlags(tt), this.register({
              $groups: zq(zq({}, qt), {}, {
                [tt]: jt
              })
            }), (Kt || bt) && this._hasPersonProcessing()) {
            const dt = {
              $group_type: tt,
              $group_key: jt
            };
            bt && (dt.$group_set = bt), this.capture(kj, dt)
          }
          bt && this.setGroupPropertiesForFlags({
            [tt]: bt
          }), Kt && !bt && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(tt) {
          let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var bt;
          null === (bt = this.featureFlags) || void 0 === bt || bt.setPersonPropertiesForFlags(tt, jt)
        }
        resetPersonPropertiesForFlags() {
          let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var jt;
          null === (jt = this.featureFlags) || void 0 === jt || jt.resetPersonPropertiesForFlags(tt)
        }
        setGroupPropertiesForFlags(tt) {
          let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var bt;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (bt = this.featureFlags) || void 0 === bt || bt.setGroupPropertiesForFlags(tt, jt))
        }
        resetGroupPropertiesForFlags(tt) {
          var jt;
          null === (jt = this.featureFlags) || void 0 === jt || jt.resetGroupPropertiesForFlags(tt)
        }
        reset(tt) {
          const jt = cb(tt) ? tt : null == tt ? void 0 : tt.resetDeviceID,
            bt = cb(tt) || null == tt ? void 0 : tt.bootstrap;
          this._reset(jt, !1, bt)
        }
        _reset(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            bt = arguments.length > 2 ? arguments[2] : void 0;
          var dt, qt, Kt, Wt, Dt, Qt;
          if (hW.info("reset"), !this.__loaded) return hW.uninitializedWarning("posthog.reset");
          const Ct = null == bt ? void 0 : bt.sessionID;
          this.config.bootstrap = bt || (null === (dt = this._originalUserConfig) || void 0 === dt ? void 0 : dt.bootstrap) || {}, null === (qt = this.featureFlags) || void 0 === qt || null === (Kt = qt.updateConfig) || void 0 === Kt || Kt.call(qt, this.config, this._shouldDisableFlags());
          const Jt = this.get_property(Nt),
            Vt = this.get_property(vt),
            pt = this.get_property(Et);
          null === (Wt = this.sessionRecording) || void 0 === Wt || Wt.flushBeforeIdentityReset();
          const It = this.is_capturing();
          jt || this.consent.reset(), jt || !It || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const Tt = null === (Dt = this.persistence) || void 0 === Dt || null === (Qt = Dt._beginCookieSyncSuppression) || void 0 === Qt ? void 0 : Qt.call(Dt),
            nt = this._isConsentTransition;
          this._isConsentTransition = nt || jt;
          let ot = !1;
          try {
            var rt, it, Rt, zt, lt, Bt, Yt, Ot, St, Mt, Ht, ct, st;
            if (null === (rt = this.persistence) || void 0 === rt || rt.clear(), null === (it = this.sessionPersistence) || void 0 === it || it.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), Yb(pt) || null === (Mt = this.persistence) || void 0 === Mt || Mt.register({
                $session_recording_remote_config: pt
              }), null === (Rt = this.surveys) || void 0 === Rt || Rt.reset(), null === (zt = this.featureFlags) || void 0 === zt || zt.reset(), null === (lt = this.conversations) || void 0 === lt || lt.reset(), null === (Bt = this.logs) || void 0 === Bt || Bt.reset(), null === (Yt = this.metrics) || void 0 === Yt || Yt.reset(), null === (Ot = this.persistence) || void 0 === Ot || Ot.set_property("$user_state", "anonymous"), null === (St = this.sessionManager) || void 0 === St || St.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: vj,
              $device_id: null
            }, "");
            else {
              const jt = this.config.get_device_id(KD());
              this.register_once({
                distinct_id: jt,
                $device_id: tt ? jt : Jt
              }, ""), tt || Yb(Vt) || this.register({
                [vt]: Vt
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), bt && (bt.distinctID && !this._inCookielessMode() && (null === (st = this.persistence) || void 0 === st || st.set_property("$user_state", bt.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: bt.distinctID
              })), null === (Ht = this.featureFlags) || void 0 === Ht || Ht.initialize(), !Sb(Ct) && !(null === (ct = this.sessionManager) || void 0 === ct ? void 0 : ct.setBootstrapSessionId(Ct, !0)))) {
              const tt = zq({}, bt);
              delete tt.sessionID, this.config.bootstrap = tt
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, ot = !0
          } finally {
            var mt, et;
            this._isConsentTransition = nt, Tt && (null === (mt = this.persistence) || void 0 === mt || null === (et = mt._endCookieSyncSuppression) || void 0 === et || et.call(mt, ot))
          }
          this.reloadFeatureFlags()
        }
        shutdown(tt) {
          var jt = this;
          return Xb((function*() {
            if (!jt.__loaded) return void hW.uninitializedWarning("posthog.shutdown");
            jt._isShutdown = !0, clearTimeout(jt._extensionInitTimeout), jt._extensionInitTimeout = void 0;
            const tt = jt._featureFlagsReloadingUnsubscribe;
            jt._featureFlagsReloadingUnsubscribe = void 0;
            for (const bt of [() => {
                var tt;
                return null === (tt = jt.sessionRecording) || void 0 === tt ? void 0 : tt.dispose()
              }, () => {
                var tt;
                return null === (tt = jt.logs) || void 0 === tt ? void 0 : tt.flushLogs("sendBeacon")
              }, () => {
                var tt;
                return null === (tt = jt.metrics) || void 0 === tt ? void 0 : tt.flush("sendBeacon")
              }, () => {
                var tt;
                return null === (tt = jt.metrics) || void 0 === tt ? void 0 : tt.dispose()
              }, () => {
                var tt;
                return null === (tt = jt.logs) || void 0 === tt ? void 0 : tt.dispose()
              }, () => {
                var tt;
                return null === (tt = jt.surveys) || void 0 === tt ? void 0 : tt.dispose()
              }, () => {
                var tt;
                return null === (tt = jt.autocapture) || void 0 === tt ? void 0 : tt.dispose()
              }, () => null == tt ? void 0 : tt(), () => {
                var tt;
                return null === (tt = jt._requestQueue) || void 0 === tt ? void 0 : tt.unload()
              }, () => {
                var tt;
                return null === (tt = jt._retryQueue) || void 0 === tt ? void 0 : tt.unload()
              }, () => {
                var tt;
                return null === (tt = jt.featureFlags) || void 0 === tt ? void 0 : tt.destroy()
              }, () => {
                var tt;
                return null === (tt = jt.persistence) || void 0 === tt ? void 0 : tt.destroy()
              }, () => {
                var tt;
                return null === (tt = jt.sessionPersistence) || void 0 === tt ? void 0 : tt.destroy()
              }]) try {
              const tt = bt();
              tt && zb(tt.then) && tt.then(void 0, (tt => {
                hW.error("Error during shutdown", tt)
              }))
            } catch (tt) {
              hW.error("Error during shutdown", tt)
            }
          }))()
        }
        setIdentity(tt, jt) {
          var bt;
          delete this.config.identity_claims, this.config.identity_distinct_id = tt, this.config.identity_hash = jt, this.alias(tt), null === (bt = this.conversations) || void 0 === bt || bt._onIdentityChanged()
        }
        clearIdentity() {
          var tt;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (tt = this.conversations) || void 0 === tt || tt._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var tt, jt;
          return null !== (tt = null === (jt = this.sessionManager) || void 0 === jt ? void 0 : jt.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== tt ? tt : ""
        }
        get_session_replay_url(tt) {
          if (!this.sessionManager) return "";
          const {
            sessionId: jt,
            sessionStartTimestamp: bt
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let dt = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${jt}`);
          if ((null == tt ? void 0 : tt.withTimestamp) && bt) {
            var qt;
            const jt = null !== (qt = tt.timestampLookBack) && void 0 !== qt ? qt : 10;
            if (!bt) return dt;
            dt += `?t=${Math.max(Math.floor(((new Date).getTime()-bt)/1e3)-jt,0)}`
          }
          return dt
        }
        alias(tt, jt) {
          return tt === this.get_property("$people_distinct_id") ? (hW.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (Yb(jt) && (jt = this.get_distinct_id()), tt !== jt ? (this._register_single(Ot, tt), this.capture("$create_alias", {
            alias: tt,
            distinct_id: jt
          })) : (hW.warn("alias matches current distinct_id - skipping api call."), this.identify(tt), -1)) : void 0
        }
        set_config(tt) {
          const jt = zq({}, this.config);
          if (lb(tt)) {
            var bt, dt, qt, Wt, Dt, Qt, Ct, Jt, Vt, pt, It, Tt, nt, ot;
            gW(this.config, XJ(tt));
            const lt = this._is_persistence_disabled();
            if (this.persistence) {
              const tt = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var rt, it;
              if (tt && this.sessionPersistence !== this.persistence && (null === (rt = this.sessionPersistence) || void 0 === rt || rt.remove(), null === (it = this.sessionPersistence) || void 0 === it || it.destroy()), this.persistence.update_config(this.config, jt, lt), tt) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new oQ(zq(zq({}, this.config), {}, {
                persistence: "sessionStorage"
              }), lt, !1);
              else {
                var Rt;
                null === (Rt = this.sessionPersistence) || void 0 === Rt || Rt.update_config(zq(zq({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), zq(zq({}, jt), {}, {
                  persistence: "sessionStorage"
                }), lt)
              }
            }
            const Bt = this._checkLocalStorageForDebug(this.config.debug);
            var zt;
            cb(Bt) && (this.config.debug = Bt), cb(this.config.debug) && (this.config.debug ? (Kt.DEBUG = !0, VD._is_supported() && VD._set("ph_debug", !0), hW.info("set_config", {
              config: tt,
              oldConfig: jt,
              newConfig: zq({}, this.config)
            })) : (Kt.DEBUG = !1, VD._is_supported() && VD._remove("ph_debug"))), null === (bt = this.featureFlags) || void 0 === bt || null === (dt = bt.updateConfig) || void 0 === dt || dt.call(bt, this.config, this._shouldDisableFlags()), null === (qt = this.exceptionObserver) || void 0 === qt || qt.onConfigChange(), null === (Wt = this.exceptions) || void 0 === Wt || Wt.onConfigChange(), null === (Dt = this.metrics) || void 0 === Dt || Dt.onConfigChange(), null === (Qt = this.webMCP) || void 0 === Qt || Qt.startIfEnabled(), null === (Ct = this.sessionRecording) || void 0 === Ct || Ct.startIfEnabledOrStop(), null === (Jt = this.tracingHeaders) || void 0 === Jt || Jt.startIfEnabledOrStop(), null === (Vt = this.autocapture) || void 0 === Vt || Vt.startIfEnabled(), null === (pt = this.heatmaps) || void 0 === pt || pt.startIfEnabled(), ("capture_pageview" in tt || "disable_capture_url_hashes" in tt) && (null === (zt = this.historyAutocapture) || void 0 === zt || zt.startIfEnabledOrStop()), null === (It = this.exceptionObserver) || void 0 === It || It.startIfEnabledOrStop(), null === (Tt = this.deadClicksAutocapture) || void 0 === Tt || Tt.startIfEnabledOrStop(), null === (nt = this.surveys) || void 0 === nt || nt.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (ot = this.externalIntegrations) || void 0 === ot || ot.startIfEnabledOrStop(), !jt.segment && this.config.segment && this.persistence && Na(this, OJ, !1)
          }
        }
        _overrideSDKInfo(tt, jt) {
          Kt.LIB_NAME = tt, Kt.LIB_VERSION = jt
        }
        startSessionRecording(tt) {
          const jt = !0 === tt,
            bt = {
              sampling: jt || !!(null == tt ? void 0 : tt.sampling),
              linked_flag: jt || !!(null == tt ? void 0 : tt.linked_flag),
              url_trigger: jt || !!(null == tt ? void 0 : tt.url_trigger),
              event_trigger: jt || !!(null == tt ? void 0 : tt.event_trigger)
            };
          var dt, qt, Kt, Wt, Dt;
          Object.values(bt).some(Boolean) && (null === (dt = this.sessionManager) || void 0 === dt || dt.checkAndGetSessionAndWindowId(), bt.sampling && (null === (qt = this.sessionRecording) || void 0 === qt || qt.overrideSampling()), bt.linked_flag && (null === (Kt = this.sessionRecording) || void 0 === Kt || Kt.overrideLinkedFlag()), bt.url_trigger && (null === (Wt = this.sessionRecording) || void 0 === Wt || Wt.overrideTrigger("url")), bt.event_trigger && (null === (Dt = this.sessionRecording) || void 0 === Dt || Dt.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var tt;
          return !!(null === (tt = this.sessionRecording) || void 0 === tt ? void 0 : tt.started)
        }
        captureException(tt, jt) {
          try {
            if (!this.exceptions) return;
            const bt = this.exceptions.buildProperties(tt, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(zq(zq({}, bt), jt))
          } catch (tt) {
            return
          }
        }
        addExceptionStep(tt, jt) {
          var bt;
          null === (bt = this.exceptions) || void 0 === bt || bt.addExceptionStep(tt, jt)
        }
        captureLog(tt) {
          var jt;
          null === (jt = this.logs) || void 0 === jt || jt.captureLog(tt)
        }
        get logger() {
          var jt, bt;
          return null !== (jt = null === (bt = this.logs) || void 0 === bt ? void 0 : bt.logger) && void 0 !== jt ? jt : tt._noopLogger
        }
        startExceptionAutocapture(tt) {
          this.set_config({
            capture_exceptions: null == tt || tt
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(tt) {
          var jt, bt;
          return null !== (jt = null === (bt = this.toolbar) || void 0 === bt ? void 0 : bt.loadToolbar(tt)) && void 0 !== jt && jt
        }
        get_property(tt) {
          var jt;
          return null === (jt = this.persistence) || void 0 === jt ? void 0 : jt.props[tt]
        }
        getSessionProperty(tt) {
          var jt;
          return null === (jt = this.sessionPersistence) || void 0 === jt ? void 0 : jt.props[tt]
        }
        toString() {
          var tt;
          let jt = null !== (tt = this.config.name) && void 0 !== tt ? tt : ZJ;
          return jt !== ZJ && (jt = "posthog." + jt), jt
        }
        _isIdentified() {
          var tt, jt;
          return "identified" === (null === (tt = this.persistence) || void 0 === tt ? void 0 : tt.get_property("$user_state")) || "identified" === (null === (jt = this.sessionPersistence) || void 0 === jt ? void 0 : jt.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var tt, jt;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && Bb(this.getGroups()) && !(null === (tt = this.persistence) || void 0 === tt || null === (tt = tt.props) || void 0 === tt ? void 0 : tt.__alias) && !(null === (jt = this.persistence) || void 0 === jt || null === (jt = jt.props) || void 0 === jt ? void 0 : jt.$epp))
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
        _requirePersonProcessing(tt) {
          return "never" === this.config.person_profiles ? (hW.error(tt + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(Nj, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const tt = this.consent.isOptedOut();
          return this.config.disable_persistence || tt && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var tt, jt;
          const bt = this._is_persistence_disabled();
          var dt, qt, Kt;
          return this.is_capturing() || null === (dt = this.logs) || void 0 === dt || dt._onOptOut(), (null === (tt = this.persistence) || void 0 === tt ? void 0 : tt._disabled) !== bt && (null === (qt = this.persistence) || void 0 === qt || qt.set_disabled(bt)), (null === (jt = this.sessionPersistence) || void 0 === jt ? void 0 : jt._disabled) !== bt && (null === (Kt = this.sessionPersistence) || void 0 === Kt || Kt.set_disabled(bt)), this._persistSessionRegisteredPropKeys(), bt
        }
        opt_in_capturing(jt) {
          var bt;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var dt, qt, Kt, Wt, Dt, Qt;
              null === (dt = this.sessionRecording) || void 0 === dt || dt.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (qt = this.sessionManager) || void 0 === qt || qt.destroy(), null === (Kt = this.pageViewManager) || void 0 === Kt || Kt.destroy(), this.sessionManager = new fC(this), this.pageViewManager = new Ma(this), this.persistence && (this.sessionPropsManager = new FC(this, this.sessionManager, this.persistence));
              const jt = null !== (Wt = null === (Dt = this.config.__extensionClasses) || void 0 === Dt ? void 0 : Dt.sessionRecording) && void 0 !== Wt ? Wt : null === (Qt = tt.__defaultExtensionClasses) || void 0 === Qt ? void 0 : Qt.sessionRecording;
              var Ct, Jt;
              jt && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new jt(this)), this._lastRemoteConfig && (null === (Ct = this.sessionRecording) || void 0 === Ct || null === (Jt = Ct.onRemoteConfig) || void 0 === Jt || Jt.call(Ct, this._lastRemoteConfig)))
            }
            var Vt, pt;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (bt = this.sessionRecording) || void 0 === bt || bt.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (Vt = this.surveys) || void 0 === Vt || Vt.loadIfEnabled()), (Yb(null == jt ? void 0 : jt.captureEventName) || (null == jt ? void 0 : jt.captureEventName)) && this.capture(null !== (pt = null == jt ? void 0 : jt.captureEventName) && void 0 !== pt ? pt : "$opt_in", null == jt ? void 0 : jt.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else hW.warn(SJ)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : hW.warn(SJ)
        }
        _enterCookielessMode() {
          var tt, jt;
          const bt = this.sessionRecording;
          null == bt || bt.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: vj,
            $device_id: null
          }), this._removeExtension(bt), this.sessionRecording = void 0, null === (tt = this.sessionManager) || void 0 === tt || tt.destroy(), null === (jt = this.pageViewManager) || void 0 === jt || jt.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const tt = this.consent.consent;
          return 1 === tt ? "granted" : 0 === tt ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return Aj ? wC(Aj, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          tb && ("visible" === tb.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(Fj, {
            title: tb.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (tb.removeEventListener(lt, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), fW(tb, lt, this._visibilityStateListener)))
        }
        debug(tt) {
          !1 === tt ? (null == fj || fj.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == fj || fj.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const tt = this._originalUserConfig || {};
          return "advanced_disable_flags" in tt ? !!tt.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (hW.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(tt, jt, bt, dt, qt) {
            const Kt = jt in tt && !Sb(tt[jt]),
              Wt = bt in tt && !Sb(tt[bt]);
            return Kt ? tt[jt] : !!Wt && (qt && qt.warn(`Config field '${bt}' is deprecated. Please use '${jt}' instead. The old field will be removed in a future major version.`), tt[bt])
          }(tt, "advanced_disable_flags", "advanced_disable_decide", 0, hW)
        }
        _runBeforeSend(tt) {
          var jt;
          if (Sb(this.config.before_send)) return tt;
          const bt = Object.keys(null !== (jt = tt.properties) && void 0 !== jt ? jt : {}).filter(mb),
            dt = Rb(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let qt = tt;
          for (const Kt of dt) try {
            if (qt = Kt(qt), Sb(qt)) {
              const jt = `Event '${tt.event}' was rejected in beforeSend function`;
              return sb(tt.event) ? hW.warn(`${jt}. This can cause unexpected behavior.`) : hW.info(jt), null
            }
            qt.properties && !Bb(qt.properties) || hW.warn(`Event '${tt.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (jt) {
            return hW.error(`Error in beforeSend function for event '${tt.event}':`, jt), null
          }
          for (const Kt of bt)
            if (qt.properties && Sb(qt.properties[Kt])) return hW.warn(`Event '${tt.event}' had its '${Kt}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return qt
        }
        getPageViewId() {
          var tt;
          return null === (tt = this.pageViewManager._currentPageview) || void 0 === tt ? void 0 : tt.pageViewId
        }
        captureTraceFeedback(tt, jt) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(tt),
            $ai_feedback_text: jt
          })
        }
        captureTraceMetric(tt, jt, bt) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(tt),
            $ai_metric_name: jt,
            $ai_metric_value: String(bt)
          })
        }
        _checkLocalStorageForDebug(tt) {
          const jt = cb(tt) && !tt,
            bt = VD._is_supported() && "true" === VD._get("ph_debug");
          return !jt && (!!bt || tt)
        }
      };
    FJ.__defaultExtensionClasses = {}, FJ._noopLogger = (() => {
        const tt = () => {};
        return {
          trace: tt,
          debug: tt,
          info: tt,
          warn: tt,
          error: tt,
          fatal: tt
        }
      })(),
      function(tt, jt) {
        for (let bt = 0; jt.length > bt; bt++) tt.prototype[jt[bt]] = EW(tt.prototype[jt[bt]])
      }(FJ, ["identify"]);
    var yJ = class {
      constructor(tt) {
        this.disabled = !1 === tt;
        const jt = lb(tt) ? tt : {};
        this.thresholdPx = jt.threshold_px || 30, this.timeoutMs = jt.timeout_ms || 1e3, this.clickCount = jt.click_count || 3, this.clicks = []
      }
      isRageClick(tt, jt, bt) {
        if (this.disabled) return !1;
        const dt = this.clicks[this.clicks.length - 1];
        if (dt && Math.abs(tt - dt.x) + Math.abs(jt - dt.y) < this.thresholdPx && this.timeoutMs > bt - dt.timestamp) {
          if (this.clicks.push({
              x: tt,
              y: jt,
              timestamp: bt
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: tt,
          y: jt,
          timestamp: bt
        }];
        return !1
      }
    };
    const LJ = "$copy_autocapture",
      kJ = ZW("[AutoCapture]");

    function fJ(tt, jt) {
      return jt.length > tt ? jt.slice(0, tt) + "..." : jt
    }

    function wJ(tt) {
      if (tt.previousElementSibling) return tt.previousElementSibling;
      let jt = tt;
      do {
        jt = jt.previousSibling
      } while (jt && !HD(jt));
      return jt
    }
    var AJ = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(tt) {
          var jt;
          if (!Wa(tt)) return !0;
          const bt = null !== (jt = this._refreshConfig().css_selector_ignorelist) && void 0 !== jt ? jt : ED,
            dt = new Set;
          let qt = tt;
          for (; qt;) {
            if (dt.size >= 1e3 || dt.has(qt)) return !0;
            dt.add(qt);
            const tt = qt,
              jt = GD(tt);
            if (pb(jt, "ph-no-capture") || pb(jt, "ph-sensitive") || Da(tt) || bt.some((jt => uD(tt, jt)))) return !0;
            const Kt = qt.parentNode;
            qt = mD(Kt) ? Kt.host : Kt && HD(Kt) ? Kt : null
          }
          return !1
        }
        _trackPointer(tt) {
          if (!this.isEnabled || "pointercancel" === tt.type) return void this._clearPointer();
          if ("pointerdown" === tt.type) {
            this._clearPointer();
            const bt = ZD(tt);
            var jt;
            return void(tt.isPrimary && 0 === tt.button && !tt.ctrlKey && bt && HD(bt) && (this._pointerDown = {
              target: bt,
              excluded: this._isExcludedPointerTarget(bt),
              id: tt.pointerId,
              x: tt.clientX,
              y: tt.clientY,
              released: !1,
              distinctId: null === (jt = this._client) || void 0 === jt ? void 0 : jt.distinctId
            }))
          }
          const bt = this._pointerDown;
          bt && (tt.pointerId !== bt.id || Math.abs(tt.clientX - bt.x) > 5 || Math.abs(tt.clientY - bt.y) > 5 ? this._clearPointer() : "pointerup" === tt.type && (bt.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(tt) {
          var jt;
          const bt = this._pointerDown;
          this._clearPointer();
          const dt = ZD(tt);
          if ((null == bt ? void 0 : bt.released) && bt.target.isConnected && bt.distinctId === (null === (jt = this._client) || void 0 === jt ? void 0 : jt.distinctId) && tt.pointerId === bt.id && (tt.detail > 0 || "touch" === tt.pointerType || "pen" === tt.pointerType) && 0 === tt.button && 5 >= Math.abs(tt.clientX - bt.x) && 5 >= Math.abs(tt.clientY - bt.y) && dt && (cD(dt, "html") || cD(dt, "body"))) {
            var qt;
            if (bt.excluded) return null;
            const tt = null !== (qt = this._refreshConfig().css_selector_ignorelist) && void 0 !== qt ? qt : ED;
            return [dt, null == tb ? void 0 : tb.documentElement, null == tb ? void 0 : tb.body].some((jt => {
              if (!jt) return !1;
              const bt = GD(jt);
              return pb(bt, "ph-no-capture") || pb(bt, "ph-sensitive") || !Wa(jt) || Da(jt) || tt.some((tt => uD(jt, tt)))
            })) ? null : bt.target
          }
        }
        constructor(tt) {
          this._configSource = tt, this.name = iJ, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new yJ(this._config.rageclick), this._elementSelectors = null
        }
        setup(tt) {
          this._compileUrlPatterns(), this._client = tt;
          const jt = tt.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? jt.dispose() : (this._remoteConfigSubscription = jt, this.startIfEnabled())
        }
        dispose() {
          var tt;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (tt = this._remoteConfigSubscription) || void 0 === tt || tt.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var tt, jt;
          return this._refreshConfig(), this._config.url_allowlist = null === (tt = this._config.url_allowlist) || void 0 === tt ? void 0 : tt.map((tt => new RegExp(tt))), this._config.url_ignorelist = null === (jt = this._config.url_ignorelist) || void 0 === jt ? void 0 : jt.map((tt => new RegExp(tt))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void kJ.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!fj || !tb) return;
          const tt = this._domEventHandler = tt => {
            tt = tt || (null == fj ? void 0 : fj.event);
            try {
              if ("blur" === tt.type) return void this._clearPointer();
              if (0 === tt.type.indexOf("pointer")) return void this._trackPointer(tt);
              const jt = "click" === tt.type ? this._recoverClickTarget(tt) : void 0;
              if (Ob(jt)) return;
              this._captureEvent(tt, "$autocapture", jt)
            } catch (tt) {
              kJ.error("Failed to capture event", tt)
            }
          };
          if (fW(fj, "blur", tt), fW(tb, "submit", tt, {
              capture: !0
            }), fW(tb, "change", tt, {
              capture: !0
            }), fW(tb, "click", tt, {
              capture: !0
            }), uW(["pointerdown", "pointermove", "pointerup", "pointercancel"], (jt => {
              fW(tb, jt, tt, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const tt = this._copiedTextHandler = tt => {
              tt = tt || (null == fj ? void 0 : fj.event);
              try {
                this._captureEvent(tt, LJ)
              } catch (tt) {
                kJ.error("Failed to capture clipboard event", tt)
              }
            };
            fW(tb, "copy", tt, {
              capture: !0
            }), fW(tb, "cut", tt, {
              capture: !0
            }), fW(tb, "paste", tt, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == fj || fj.removeEventListener("blur", this._domEventHandler), uW(["pointerdown", "pointermove", "pointerup", "pointercancel"], (tt => {
            null == tb || tb.removeEventListener(tt, this._domEventHandler, !0)
          })), null == tb || tb.removeEventListener("submit", this._domEventHandler, !0), null == tb || tb.removeEventListener("change", this._domEventHandler, !0), null == tb || tb.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == tb || tb.removeEventListener("copy", this._copiedTextHandler, !0), null == tb || tb.removeEventListener("cut", this._copiedTextHandler, !0), null == tb || tb.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(tt) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !tt.ok) return void this.startIfEnabled();
          const jt = tt.config;
          jt.elementsChainAsString && (this._elementsChainAsString = jt.elementsChainAsString);
          const bt = jt.autocapture_opt_out;
          var dt;
          cb(bt) && (null === (dt = this._client) || void 0 === dt || dt.kv.set("$autocapture_disabled_server_side", bt), this._isDisabledServerSide = bt), this.startIfEnabled()
        }
        setElementSelectors(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          tt.size ? this._elementSelectorsByOwner.set(jt, new Set(tt)) : this._elementSelectorsByOwner.delete(jt);
          const bt = new Set;
          this._elementSelectorsByOwner.forEach((tt => {
            tt.forEach((tt => bt.add(tt)))
          })), this._elementSelectors = bt
        }
        getElementSelectors(tt, jt) {
          var bt;
          const dt = [];
          return null === (bt = this._elementSelectors) || void 0 === bt || bt.forEach((bt => {
            const qt = null == tb ? void 0 : tb.querySelectorAll(bt);
            null == qt || qt.forEach((qt => {
              tt !== qt && jt !== qt || pb(dt, bt) || dt.push(bt)
            }))
          })), dt
        }
        get isEnabled() {
          var tt, jt;
          if (this._disposed) return !1;
          const bt = null === (tt = this._client) || void 0 === tt ? void 0 : tt.kv.get(et),
            dt = this._isDisabledServerSide,
            qt = this._refreshConfig();
          if (!qt.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const Kt = qt.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (Ob(dt) && !cb(bt) && !Kt) return !1;
          const Wt = null !== (jt = this._isDisabledServerSide) && void 0 !== jt ? jt : !!bt;
          return !!qt.enabled && !Wt
        }
        _captureEvent(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            bt = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let dt = bt || ZD(tt);
          sD(dt) && (dt = dt.parentNode || null);
          const qt = this._compileUrlPatterns();
          var Kt;
          "$autocapture" === jt && "click" === tt.type && tt instanceof MouseEvent && qt.rageclick && (null === (Kt = this.rageclicks) || void 0 === Kt ? void 0 : Kt.isRageClick(tt.clientX, tt.clientY, tt.timeStamp || (new Date).getTime())) && da(dt, qt.rageclick) && this._captureEvent(tt, "$rageclick", bt);
          const Wt = jt === LJ,
            Dt = Wt ? zq(zq({}, qt), {}, {
              dom_event_allowlist: void 0
            }) : qt;
          if (dt && function(tt, jt, bt, dt, qt, Kt) {
              var Wt;
              if (!fj || qa(tt)) return !1;
              if ((null == bt ? void 0 : bt.url_allowlist) && !UD(bt.url_allowlist, Kt)) return !1;
              if ((null == bt ? void 0 : bt.url_ignorelist) && UD(bt.url_ignorelist, Kt)) return !1;
              if (null == bt ? void 0 : bt.dom_event_allowlist) {
                const tt = bt.dom_event_allowlist;
                if (tt && !tt.some((tt => jt.type === tt))) return !1
              }
              const {
                parentIsUsefulElement: Dt,
                targetElementList: Qt
              } = Ka(tt, dt);
              if (! function(tt, jt) {
                  const bt = null == jt ? void 0 : jt.element_allowlist;
                  if (Yb(bt)) return !0;
                  for (const dt of tt)
                    if (bt.some((tt => dt.tagName.toLowerCase() === tt))) return !0;
                  return !1
                }(Qt, bt)) return !1;
              if (!gD(Qt, null == bt ? void 0 : bt.css_selector_allowlist)) return !1;
              if (gD(Qt, null !== (Wt = null == bt ? void 0 : bt.css_selector_ignorelist) && void 0 !== Wt ? Wt : ED)) return !1;
              try {
                const bt = fj.getComputedStyle(tt);
                if (bt && "pointer" === bt.getPropertyValue("cursor") && "click" === jt.type) return !0
              } catch (tt) {}
              const Ct = tt.tagName.toLowerCase();
              switch (Ct) {
                case "html":
                  return !1;
                case "form":
                  return (qt || ["submit"]).indexOf(jt.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (qt || ["change", "click"]).indexOf(jt.type) >= 0;
                default:
                  return Dt ? (qt || ["click"]).indexOf(jt.type) >= 0 : (qt || ["click"]).indexOf(jt.type) >= 0 && (PD.indexOf(Ct) > -1 || "true" === tt.getAttribute("contenteditable"))
              }
            }(dt, tt, Dt, Wt, Wt ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: qt.getCurrentUrl
              }
            })) {
            var Qt;
            const {
              props: bt,
              explicitNoCapture: Kt,
              target: Wt
            } = function(tt, jt) {
              let {
                e: bt,
                maskAllElementAttributes: dt,
                maskAllText: qt,
                elementAttributeIgnoreList: Kt,
                elementsChainAsString: Wt,
                disableCaptureUrlHashes: Dt
              } = jt;
              var Qt, Ct;
              if (!HD(tt)) return {
                props: {}
              };
              const Jt = [tt],
                Vt = new Set([tt]);
              let pt = tt;
              for (; pt.parentNode && !cD(pt, "body") && 1e3 > Jt.length;)
                if (mD(pt.parentNode)) {
                  const tt = pt.parentNode.host;
                  if (Vt.has(tt)) break;
                  Vt.add(tt), Jt.push(tt), pt = tt
                } else {
                  if (!HD(pt.parentNode)) break;
                  if (Vt.has(pt.parentNode)) break;
                  Vt.add(pt.parentNode), Jt.push(pt.parentNode), pt = pt.parentNode
                } const It = "click" === bt.type && "http://www.w3.org/2000/svg" === tt.namespaceURI ? Jt.findIndex((tt => cD(tt, "button") || cD(tt, "a"))) : -1;
              It > 0 && (qt = qt || Jt.slice(0, It + 1).some((tt => !Wa(tt) || Da(tt))));
              const Tt = [],
                nt = {};
              let ot, rt = !1,
                it = !1;
              if (uW(Jt, (tt => {
                  const jt = Wa(tt);
                  if (cD(tt, "a") && !dt && !(null == Kt ? void 0 : Kt.includes("href"))) {
                    const bt = tt.getAttribute("href");
                    rt = !!(jt && bt && Ta(bt)) && (Dt ? pq(bt) : bt)
                  }
                  pb(GD(tt), "ph-no-capture") && (it = !0), Tt.push(function(tt, jt, bt, dt) {
                    let qt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const Kt = tt.tagName.toLowerCase(),
                      Wt = {
                        tag_name: Kt
                      };
                    PD.indexOf(Kt) > -1 && !bt && (Wt.$el_text = "a" === Kt.toLowerCase() || "button" === Kt.toLowerCase() ? fJ(1024, na(tt)) : fJ(1024, hD(tt)));
                    const Dt = GD(tt);
                    jt || (null == dt ? void 0 : dt.includes("class")) || 0 >= Dt.length || (Wt.classes = Dt.filter((function(tt) {
                      return "" !== tt
                    }))), uW(tt.attributes, (function(bt) {
                      var Kt;
                      if ((!Da(tt) || -1 !== ["name", "id", "class", "aria-label"].indexOf(bt.name)) && !(null == dt ? void 0 : dt.includes(bt.name)) && !jt && Ta(bt.value) && (!Nb(Kt = bt.name) || "_ngcontent" !== Kt.substring(0, 10) && "_nghost" !== Kt.substring(0, 7))) {
                        let tt = bt.value;
                        "class" === bt.name && (tt = eD(tt).join(" ")), Wt["attr__" + bt.name] = fJ(1024, "href" === bt.name && qt ? pq(tt) : tt)
                      }
                    }));
                    let Qt = 1,
                      Ct = 1,
                      Jt = tt;
                    for (; Jt = wJ(Jt);) Qt++, Jt.tagName === tt.tagName && Ct++;
                    return Wt.nth_child = Qt, Wt.nth_of_type = Ct, Wt
                  }(tt, dt, qt, Kt, Dt)), uW(function(tt) {
                    if (!Wa(tt)) return {};
                    const jt = {};
                    return uW(tt.attributes, (function(tt) {
                      if (tt.name && 0 === tt.name.indexOf("data-ph-capture-attribute")) {
                        const bt = tt.name.replace("data-ph-capture-attribute-", ""),
                          dt = tt.value;
                        bt && dt && Ta(dt) && (jt[bt] = dt)
                      }
                    })), jt
                  }(tt), ((tt, jt) => {
                    ({}).hasOwnProperty.call(nt, jt) || (nt[jt] = tt)
                  }))
                })), it) return {
                props: {},
                explicitNoCapture: it
              };
              if (It > 0 && (tt = Jt[It], Tt.splice(0, It)), qt || (Tt[0].$el_text = cD(tt, "a") || cD(tt, "button") ? na(tt) : hD(tt)), rt) {
                var Rt, zt;
                Tt[0].attr__href = rt;
                const tt = null === (Rt = Za(rt)) || void 0 === Rt ? void 0 : Rt.host,
                  jt = null == fj || null === (zt = fj.location) || void 0 === zt ? void 0 : zt.host;
                tt && jt && tt !== jt && (ot = rt)
              }
              return {
                props: gW((Bt = bt.type, {
                  $event_type: Bt,
                  $ce_version: 1
                }), Wt ? {} : {
                  $elements: Tt
                }, {
                  $elements_chain: (lt = Tt, Rb(lt) ? function(tt) {
                    return tt.map((tt => {
                      var jt, bt;
                      let dt = "";
                      if (tt.tag_name && (dt += tt.tag_name), tt.attr_class) {
                        tt.attr_class.sort();
                        for (const jt of tt.attr_class) dt += `.${jt.replace(/"/g,"")}`
                      }
                      const qt = zq(zq(zq(zq({}, tt.text ? {
                          text: tt.text
                        } : {}), {}, {
                          "nth-child": null !== (jt = tt.nth_child) && void 0 !== jt ? jt : 0,
                          "nth-of-type": null !== (bt = tt.nth_of_type) && void 0 !== bt ? bt : 0
                        }, tt.href ? {
                          href: tt.href
                        } : {}), tt.attr_id ? {
                          attr_id: tt.attr_id
                        } : {}), tt.attributes),
                        Kt = {};
                      return XW(qt).sort(((tt, jt) => {
                        let [bt] = tt, [dt] = jt;
                        return function(tt, jt) {
                          return jt > tt ? -1 : tt > jt ? 1 : 0
                        }(bt, dt)
                      })).forEach((tt => {
                        let [jt, bt] = tt;
                        return Kt[ra(jt.toString())] = ra(bt.toString())
                      })), dt += ":", dt += XW(Kt).map((tt => {
                        let [jt, bt] = tt;
                        return `${jt}="${bt}"`
                      })).join(""), dt
                    })).join(";")
                  }(function(tt) {
                    return tt.map((tt => {
                      var jt, bt;
                      const dt = {
                        text: null === (jt = tt.$el_text) || void 0 === jt ? void 0 : jt.slice(0, 400),
                        tag_name: tt.tag_name,
                        href: null === (bt = tt.attr__href) || void 0 === bt ? void 0 : bt.slice(0, 2048),
                        attr_class: ia(tt),
                        attr_id: tt.attr__id,
                        nth_child: tt.nth_child,
                        nth_of_type: tt.nth_of_type,
                        attributes: {}
                      };
                      return XW(tt).filter((tt => {
                        let [jt] = tt;
                        return 0 === jt.indexOf("attr__")
                      })).forEach((tt => {
                        let [jt, bt] = tt;
                        return dt.attributes[jt] = bt
                      })), dt
                    }))
                  }(lt)) : "")
                }, (null === (Qt = Tt[0]) || void 0 === Qt ? void 0 : Qt.$el_text) ? {
                  $el_text: null === (Ct = Tt[0]) || void 0 === Ct ? void 0 : Ct.$el_text
                } : {}, ot && "click" === bt.type ? {
                  $external_click_url: ot
                } : {}, nt),
                target: tt
              };
              var lt, Bt
            }(dt, {
              e: tt,
              maskAllElementAttributes: qt.maskAllElementAttributes,
              maskAllText: qt.maskAllText,
              elementAttributeIgnoreList: qt.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: qt.disableCaptureUrlHashes
            });
            if (Kt) return !1;
            const Dt = this.getElementSelectors(dt, Wt);
            if (Dt && Dt.length > 0 && (bt.$element_selectors = Dt), jt === LJ) {
              const jt = tt.type || "clipboard";
              if ("paste" !== jt) {
                var Ct, Jt;
                const tt = null == fj || null === (Ct = fj.getSelection()) || void 0 === Ct ? void 0 : Ct.toString(),
                  jt = xD(tt);
                if (!jt) return !1;
                bt.$selected_content = jt, bt.$clipboard_text_length = null !== (Jt = null == tt ? void 0 : tt.length) && void 0 !== Jt ? Jt : 0
              }
              bt.$copy_type = jt
            }
            return null === (Qt = this._client) || void 0 === Qt || Qt.capture(jt, bt), !0
          }
        }
        isBrowserSupported() {
          return zb(null == tb ? void 0 : tb.querySelectorAll)
        }
      },
      tV = class {
        constructor(tt) {
          this._instance = tt
        }
        refresh(tt) {
          const jt = this._instance.config,
            bt = lb(jt.autocapture) ? jt.autocapture : void 0;
          tt.enabled = !!jt.autocapture, tt.rageclick = jt.rageclick, tt.maskAllElementAttributes = jt.mask_all_element_attributes, tt.maskAllText = jt.mask_all_text, tt.disableCaptureUrlHashes = jt.disable_capture_url_hashes, tt.getCurrentUrl = jt.get_current_url, tt.remoteRequestsDisabled = this._instance._shouldDisableFlags(), tt.url_allowlist = null == bt ? void 0 : bt.url_allowlist, tt.url_ignorelist = null == bt ? void 0 : bt.url_ignorelist, tt.dom_event_allowlist = null == bt ? void 0 : bt.dom_event_allowlist, tt.element_allowlist = null == bt ? void 0 : bt.element_allowlist, tt.css_selector_allowlist = null == bt ? void 0 : bt.css_selector_allowlist, tt.css_selector_ignorelist = null == bt ? void 0 : bt.css_selector_ignorelist, tt.element_attribute_ignorelist = null == bt ? void 0 : bt.element_attribute_ignorelist, tt.capture_copied_text = null == bt ? void 0 : bt.capture_copied_text
        }
      };
    const jV = ZW("[ExceptionAutocapture]"),
      bV = () => {},
      dV = tt => {
        var jt;
        if (zb(tt)) return null !== (jt = tt.__posthog_layer__) && void 0 !== jt ? jt : tt.__rrweb_layer__
      };

    function qV(tt, jt, bt) {
      try {
        if (!(jt in tt)) return bV;
        const dt = {
            next: tt[jt]
          },
          qt = bt((function() {
            for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
            return dt.next.apply(this, jt)
          }));
        return zb(qt) && (qt.prototype = qt.prototype || {}, Object.defineProperties(qt, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: dt
          }
        })), tt[jt] = qt, () => {
          if (tt[jt] === qt) return void(tt[jt] = dt.next);
          let bt = tt[jt],
            Kt = dV(bt);
          for (; Kt;) {
            if (Kt.next === qt) return void(Kt.next = dt.next);
            bt = Kt.next, Kt = dV(bt)
          }
        }
      } catch (tt) {
        return bV
      }
    }
    const KV = ZW("[TracingHeaders]"),
      WV = ZW("[Web Vitals]"),
      DV = 9e5,
      aV = ["CLS", "FCP", "INP", "LCP"],
      QV = ["INP", "LCP"],
      CV = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      JV = "disabled",
      VV = "lazy_loading",
      pV = ZW("[SessionRecording]"),
      IV = [Hj, cj, sj, mj, ej, Uj, Gj, xj, hj],
      TV = ZW("[Heatmaps]");

    function nV(tt) {
      return lb(tt) && "clientX" in tt && "clientY" in tt && Mb(tt.clientX) && Mb(tt.clientY)
    }
    const oV = ZW("[Product Tours]"),
      rV = tt => {
        var jt;
        return !tt.config.disable_product_tours && !!(null === (jt = tt.persistence) || void 0 === jt ? void 0 : jt.get_property(ut))
      },
      iV = ["$set_once", "$set"],
      RV = ZW("[SiteApps]"),
      zV = "Error while initializing PostHog app with config id ",
      lV = (tt, jt) => (null == tt ? void 0 : tt.then) ? tt.then(jt) : jt(tt),
      BV = "SDK is not enabled or survey functionality is not yet loaded",
      YV = "Disabled. Not loading surveys.";
    var NV = class {
      constructor(tt, jt) {
        this._configSource = tt, this._initialClientState = jt, this.name = lJ, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = tt => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!tt.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), VJ.warn("Remote config unavailable. Not loading surveys.");
          const jt = tt.config.surveys;
          if (Sb(jt)) return VJ.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = cb(jt) ? jt : jt.length > 0, VJ.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = tt => {
          this._activeMatchingSurveyCallbacks.slice().forEach((jt => this._notifyActiveMatchingSurveyCallback(jt, tt)))
        }
      }
      setup(tt) {
        if (!this._disposed) return this._initializingClient = tt, lV(tt.kv.initialize(), (() => {
          if (this._initializingClient !== tt || this._disposed) return;
          this._initializingClient = void 0, this._client = tt;
          const jt = tt.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? jt.dispose() : (this._remoteConfigSubscription = jt, this.loadIfEnabled())
        }))
      }
      dispose() {
        var tt, jt, bt, dt, qt;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (tt = this._remoteConfigSubscription) || void 0 === tt || tt.dispose(), this._remoteConfigSubscription = void 0, null === (jt = this._surveyEventReceiver) || void 0 === jt || jt.dispose(), this._surveyEventReceiver = null, null === (bt = this._surveyManager) || void 0 === bt || null === (dt = bt.dispose) || void 0 === dt || dt.call(bt), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((tt => {
          tt.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (qt = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === qt || qt.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((tt => clearTimeout(tt))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var tt, jt;
        null === (tt = this._surveyManager) || void 0 === tt || null === (jt = tt.clearInMemoryInProgressSurveyState) || void 0 === jt || jt.call(tt);
        try {
          var bt;
          null === (bt = this._surveyEventReceiver) || void 0 === bt || bt.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const tt = [];
          for (let jt = 0; jt < localStorage.length; jt++) {
            const bt = localStorage.key(jt);
            ((null == bt ? void 0 : bt.startsWith("seenSurvey_")) || (null == bt ? void 0 : bt.startsWith("inProgressSurvey_"))) && tt.push(bt)
          }
          tt.forEach((tt => localStorage.removeItem(tt)))
        } catch (tt) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const tt = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void VJ.info("Already initializing surveys, skipping...");
        if (tt.disableSurveys) return void VJ.info(YV);
        if (tt.cookielessMode && this._configSource.isOptedOut()) return void VJ.info("Not loading surveys in cookieless mode without consent.");
        const jt = this._configSource.getExtensions();
        if (!jt) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (Yb(this._isSurveysEnabled) && !tt.advancedEnableSurveys) return;
        const bt = this._isSurveysEnabled || tt.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const tt = jt.generateSurveys;
          if (tt) return this._completeSurveyInitialization(tt, bt), void(this._isInitializingSurveys = !1);
          const dt = jt.loadExternalDependency;
          if (!dt) return this._handleSurveyLoadError(Pj), void(this._isInitializingSurveys = !1);
          dt((tt => {
            try {
              if (this._disposed) return;
              const jt = this._configSource.getExtensions();
              tt || !(null == jt ? void 0 : jt.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", tt) : this._completeSurveyInitialization(jt.generateSurveys, bt)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (tt) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", tt), tt
        }
      }
      _completeSurveyInitialization(tt, jt) {
        var bt, dt;
        if (this._disposed) return;
        this._surveyManager = tt(jt), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const qt = null === (bt = null !== (dt = this._client) && void 0 !== dt ? dt : this._initialClientState) || void 0 === bt ? void 0 : bt.kv.get(Dj);
        qt && this._registerEventOrActionBasedSurveys(qt), VJ.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(tt, jt) {
        this._surveyInitializationFailed = !0, VJ.error(tt, jt), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: tt
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: tt
        })
      }
      onSurveysLoaded(tt) {
        return this._surveyCallbacks.push(tt), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((jt => jt !== tt))
        }
      }
      getSurveys(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var bt;
        const dt = null !== (bt = this._client) && void 0 !== bt ? bt : this._initialClientState;
        if (!dt || this._disposed) return;
        if (this._config.disableSurveys) return VJ.info(YV), tt([]);
        const qt = dt.kv.get(Dj);
        if (qt && !jt) return tt(qt, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((jt => {
          let {
            surveys: bt,
            context: dt
          } = jt;
          this._disposed || tt(bt, dt)
        })).catch((tt => VJ.error("Error in survey callback", tt)));
        const Kt = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: dt.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((tt => {
          try {
            return this._handleSurveyResponse(dt, tt)
          } catch (tt) {
            return VJ.error("Error processing surveys response", tt), this._handleSurveyResponse(dt, {
              statusCode: 0,
              error: tt
            })
          }
        }), (tt => this._handleSurveyResponse(dt, {
          statusCode: 0,
          error: tt
        })));
        this._getSurveysInFlightPromise = Kt;
        const Wt = () => {
          this._getSurveysInFlightPromise === Kt && (this._getSurveysInFlightPromise = null)
        };
        Kt.then((jt => {
          Wt(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(jt.context), tt(jt.surveys, jt.context))
        }), Wt).catch((tt => VJ.error("Error in survey callback", tt)))
      }
      _sendSurveysRequest(tt, jt) {
        const bt = this._client;
        return bt ? bt.sendRequest(tt, jt) : new Promise((tt => tt({
          statusCode: 0,
          error: new Error(BV)
        })))
      }
      _handleSurveyResponse(tt, jt) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: BV
          }
        };
        const bt = jt.statusCode;
        if (200 !== bt || !jt.json) {
          const tt = `Surveys API could not be loaded, status: ${bt}`;
          return 0 !== bt ? VJ.error(tt) : jt.error || VJ.warn(tt), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: tt
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const dt = jt.json.surveys || [];
        return tt.kv.set({
          [Dj]: dt,
          [aj]: Date.now()
        }), this._registerEventOrActionBasedSurveys(dt), {
          surveys: dt,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(tt) {
        var jt;
        const bt = tt.filter((tt => function(tt) {
          return !(!tt.start_date || tt.end_date)
        }(tt) && (jJ(tt) || function(tt) {
          var jt;
          return !!(null === (jt = tt.conditions) || void 0 === jt || null === (jt = jt.actions) || void 0 === jt || null === (jt = jt.values) || void 0 === jt ? void 0 : jt.length)
        }(tt))));
        null === (jt = this._surveyEventReceiver) || void 0 === jt || jt.replace(bt)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var tt, jt;
        const bt = null === (tt = null !== (jt = this._client) && void 0 !== jt ? jt : this._initialClientState) || void 0 === tt ? void 0 : tt.kv.get(aj);
        return Mb(bt) && Date.now() - bt > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return Mb(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(tt, jt) {
        var bt;
        const dt = {
          id: tt,
          current_iteration: null !== (bt = null == jt ? void 0 : jt.iteration) && void 0 !== bt ? bt : null
        };
        pJ(dt);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (tt) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(tt) {
        for (const jt of this._surveyCallbacks) try {
          if (!tt.isLoaded) return jt([], tt);
          this.getSurveys(jt)
        } catch (tt) {
          VJ.error("Error in survey callback", tt)
        }
      }
      getActiveMatchingSurveys(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!Sb(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(tt, jt);
        VJ.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(tt) {
        var jt, bt;
        if (this._disposed) return () => {};
        const dt = {
          callback: tt,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(dt), this._startActiveMatchingSurveyConditions();
        const qt = null === (jt = null !== (bt = this._client) && void 0 !== bt ? bt : this._initialClientState) || void 0 === jt ? void 0 : jt.kv.get(Dj);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !qt && !Sb(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(dt, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(dt), () => {
          var tt;
          dt.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((tt => tt !== dt)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (tt = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === tt || tt.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var tt, jt, bt;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (tt = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== tt || (this._activeMatchingSurveyConditionsUnsubscribe = null === (jt = (bt = this._configSource).onMatchingConditionsChanged) || void 0 === jt ? void 0 : jt.call(bt, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(tt, jt) {
        if (this._disposed || !tt.active) return;
        const bt = ++tt.revision,
          dt = dt => {
            if (!this._disposed && tt.active && bt === tt.revision) try {
              const bt = null != jt ? jt : {
                  isLoaded: !0
                },
                qt = JSON.stringify([dt, bt]);
              if (qt === tt.lastResult) return;
              tt.lastResult = qt, tt.callback(dt, bt)
            } catch (tt) {
              VJ.error("Error in active matching surveys callback", tt)
            }
          };
        try {
          jt && !jt.isLoaded ? dt([]) : this.getActiveMatchingSurveys(dt)
        } catch (tt) {
          VJ.error("Error in active matching surveys callback", tt)
        }
      }
      _getSurveyById(tt) {
        let jt = null;
        return this.getSurveys((bt => {
          var dt;
          jt = null !== (dt = bt.find((jt => jt.id === tt))) && void 0 !== dt ? dt : null
        })), jt
      }
      _checkSurveyEligibility(tt) {
        if (Sb(this._surveyManager)) return {
          eligible: !1,
          reason: BV
        };
        const jt = "string" == typeof tt ? this._getSurveyById(tt) : tt;
        return jt ? this._surveyManager.checkSurveyEligibility(jt) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(tt) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (Sb(this._surveyManager)) return {
          eligible: !1,
          reason: BV
        };
        const jt = "string" == typeof tt ? this._getSurveyById(tt) : tt;
        return jt ? this._surveyManager.checkSurveyRenderability(jt) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(tt) {
        if (Sb(this._surveyManager)) return VJ.warn("init was not called"), {
          visible: !1,
          disabledReason: BV
        };
        const jt = this._checkSurveyRenderability(tt);
        return {
          visible: jt.eligible,
          disabledReason: jt.reason
        }
      }
      canRenderSurveyAsync(tt, jt) {
        return Sb(this._surveyManager) ? (VJ.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: BV
        })) : new Promise((bt => {
          this.getSurveys((jt => {
            var dt;
            const qt = null !== (dt = jt.find((jt => jt.id === tt))) && void 0 !== dt ? dt : null;
            if (qt) {
              const tt = this._checkSurveyRenderability(qt);
              bt({
                visible: tt.eligible,
                disabledReason: tt.reason
              })
            } else bt({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), jt)
        }))
      }
      renderSurvey(tt, jt, bt) {
        var dt;
        if (!this._configSource.isCapturing()) return;
        if (Sb(this._surveyManager)) return void VJ.warn("init was not called");
        const qt = "string" == typeof tt ? this._getSurveyById(tt) : tt;
        if (!(null == qt ? void 0 : qt.id)) return void VJ.warn("Survey not found");
        if (!IJ.includes(qt.type)) return void VJ.warn(`Surveys of type ${qt.type} cannot be rendered in the app`);
        const Kt = null == tb ? void 0 : tb.querySelector(jt);
        if (Kt) {
          if (null === (dt = qt.appearance) || void 0 === dt ? void 0 : dt.surveyPopupDelaySeconds) {
            VJ.info(`Rendering survey ${qt.id} with delay of ${qt.appearance.surveyPopupDelaySeconds} seconds`);
            const tt = setTimeout((() => {
              var jt, dt;
              this._renderTimeouts.delete(tt), !this._disposed && this._configSource.isCapturing() && (VJ.info(`Rendering survey ${qt.id} with delay of ${null===(jt=qt.appearance)||void 0===jt?void 0:jt.surveyPopupDelaySeconds} seconds`), null === (dt = this._surveyManager) || void 0 === dt || dt.renderSurvey(qt, Kt, bt), VJ.info(`Survey ${qt.id} rendered`))
            }), 1e3 * qt.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(tt)
          }
          this._surveyManager.renderSurvey(qt, Kt, bt)
        } else VJ.warn("Survey element not found")
      }
      displaySurvey(tt, jt) {
        var bt;
        if (!this._configSource.isCapturing()) return;
        if (Sb(this._surveyManager)) return void VJ.warn("init was not called");
        const dt = this._getSurveyById(tt);
        if (!dt) return void VJ.warn("Survey not found");
        let qt = dt;
        if ((null === (bt = dt.appearance) || void 0 === bt ? void 0 : bt.surveyPopupDelaySeconds) && jt.ignoreDelay && (qt = zq(zq({}, dt), {}, {
            appearance: zq(zq({}, dt.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), jt.displayType !== HQ && jt.initialResponses && VJ.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === jt.ignoreConditions) {
          const tt = this._checkSurveyEligibility(dt);
          if (!tt.eligible) return void VJ.warn("Survey is not eligible to be displayed: ", tt.reason)
        }
        jt.displayType !== cQ ? this._surveyManager.handlePopoverSurvey(qt, jt) : this.renderSurvey(qt, jt.selector, jt.properties)
      }
      cancelPendingSurvey(tt) {
        Sb(this._surveyManager) ? VJ.warn("init was not called") : this._surveyManager.cancelSurvey(tt)
      }
      handlePageUnload() {
        var tt, jt;
        null === (tt = this._surveyManager) || void 0 === tt || null === (jt = tt.handlePageUnload) || void 0 === jt || jt.call(tt)
      }
    };

    function vV(tt, jt, bt) {
      if (Sb(tt)) return !1;
      switch (bt) {
        case "exact":
          return tt === jt;
        case "contains": {
          const bt = jt.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(bt, "i").test(tt)
        }
        case "regex":
          try {
            return new RegExp(jt).test(tt)
          } catch (tt) {
            return !1
          }
        default:
          return !1
      }
    }
    var OV = class {
        constructor(tt) {
          this._instance = tt, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new yC, this._checkStep = (tt, jt) => this._checkStepEvent(tt, jt) && this._checkStepUrl(tt, jt) && this._checkStepElement(tt, jt) && this._checkStepProperties(tt, jt), this._checkStepEvent = (tt, jt) => !(null == jt ? void 0 : jt.event) || (null == tt ? void 0 : tt.event) === (null == jt ? void 0 : jt.event)
        }
        init() {
          var tt, jt;
          Yb(null === (tt = this._instance) || void 0 === tt ? void 0 : tt._addCaptureHook) || (this._captureHookUnsubscribe = null === (jt = this._instance) || void 0 === jt ? void 0 : jt._addCaptureHook(((tt, jt) => {
            this.on(tt, jt)
          })))
        }
        dispose() {
          var tt, jt;
          null === (tt = this._captureHookUnsubscribe) || void 0 === tt || tt.call(this), this._captureHookUnsubscribe = void 0, null === (jt = this._instance) || void 0 === jt || null === (jt = jt.autocapture) || void 0 === jt || jt.setElementSelectors(new Set, this), this._debugEventEmitter = new yC
        }
        register(tt) {
          var jt, bt;
          if (!Yb(null === (jt = this._instance) || void 0 === jt ? void 0 : jt._addCaptureHook) && (tt.forEach((tt => {
              var jt;
              this._actionRegistry.add(tt), null === (jt = tt.steps) || void 0 === jt || jt.forEach((tt => {
                this._actionEvents.add((null == tt ? void 0 : tt.event) || "")
              }))
            })), null === (bt = this._instance) || void 0 === bt ? void 0 : bt.autocapture)) {
            const tt = new Set;
            this._actionRegistry.forEach((jt => {
              var bt;
              null === (bt = jt.steps) || void 0 === bt || bt.forEach((jt => {
                (null == jt ? void 0 : jt.selector) && tt.add(jt.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(tt, this)
          }
        }
        replace(tt) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(tt)
        }
        on(tt, jt) {
          null != jt && 0 != tt.length && (this._actionEvents.has(tt) || this._actionEvents.has(jt.event)) && this._actionRegistry.forEach((tt => {
            this._checkAction(jt, tt) && this._debugEventEmitter.emit("actionCaptured", tt.name)
          }))
        }
        _addActionHook(tt) {
          this.onAction("actionCaptured", (jt => tt(jt)))
        }
        _checkAction(tt, jt) {
          if (null == (null == jt ? void 0 : jt.steps)) return !1;
          for (const bt of jt.steps)
            if (this._checkStep(tt, bt)) return !0;
          return !1
        }
        onAction(tt, jt) {
          return this._debugEventEmitter.on(tt, jt)
        }
        _checkStepUrl(tt, jt) {
          if (null == jt ? void 0 : jt.url) {
            var bt;
            const dt = null == tt || null === (bt = tt.properties) || void 0 === bt ? void 0 : bt.$current_url;
            if (!dt || "string" != typeof dt) return !1;
            if (!vV(dt, jt.url, jt.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(tt, jt) {
          return !!this._checkStepHref(tt, jt) && !!this._checkStepText(tt, jt) && !!this._checkStepSelector(tt, jt)
        }
        _checkStepHref(tt, jt) {
          var bt;
          if (!(null == jt ? void 0 : jt.href)) return !0;
          const dt = this._getElementsList(tt);
          if (dt.length > 0) return dt.some((tt => vV(tt.href, jt.href, jt.href_matching || "exact")));
          const qt = (null == tt || null === (bt = tt.properties) || void 0 === bt ? void 0 : bt.$elements_chain) || "";
          return !!qt && vV(function(tt) {
            const jt = tt.match(/(?::|")href="(.*?)"/);
            return jt ? jt[1] : ""
          }(qt), jt.href, jt.href_matching || "exact")
        }
        _checkStepText(tt, jt) {
          var bt;
          if (!(null == jt ? void 0 : jt.text)) return !0;
          const dt = this._getElementsList(tt);
          if (dt.length > 0) return dt.some((tt => vV(tt.text, jt.text, jt.text_matching || "exact") || vV(tt.$el_text, jt.text, jt.text_matching || "exact")));
          const qt = (null == tt || null === (bt = tt.properties) || void 0 === bt ? void 0 : bt.$elements_chain) || "";
          return !!qt && (Kt = function(tt) {
            const jt = [],
              bt = /(?::|")text="(.*?)"/g;
            let dt;
            for (; !Sb(dt = bt.exec(tt));) jt.includes(dt[1]) || jt.push(dt[1]);
            return jt
          }(qt), Wt = jt.text, Dt = jt.text_matching || "exact", Kt.some((tt => vV(tt, Wt, Dt))));
          var Kt, Wt, Dt
        }
        _checkStepSelector(tt, jt) {
          var bt, dt;
          if (!(null == jt ? void 0 : jt.selector)) return !0;
          const qt = null == tt || null === (bt = tt.properties) || void 0 === bt ? void 0 : bt.$element_selectors;
          if (null == qt ? void 0 : qt.includes(jt.selector)) return !0;
          const Kt = (null == tt || null === (dt = tt.properties) || void 0 === dt ? void 0 : dt.$elements_chain) || "";
          if (jt.selector_regex && Kt) try {
            return new RegExp(jt.selector_regex).test(Kt)
          } catch (tt) {
            return !1
          }
          return !1
        }
        _getElementsList(tt) {
          var jt;
          return null == (null == tt || null === (jt = tt.properties) || void 0 === jt ? void 0 : jt.$elements) ? [] : null == tt ? void 0 : tt.properties.$elements
        }
        _checkStepProperties(tt, jt) {
          return !(null == jt ? void 0 : jt.properties) || 0 === jt.properties.length || KJ(jt.properties.reduce(((tt, jt) => {
            const bt = Rb(jt.value) ? jt.value.map(String) : null != jt.value ? [String(jt.value)] : [];
            return tt[jt.key] = {
              values: bt,
              operator: jt.operator || "exact"
            }, tt
          }), {}), null == tt ? void 0 : tt.properties)
        }
      },
      SV = class {
        constructor(tt, jt) {
          var bt, dt;
          this._pendingActivatedItems = [], this._instance = tt, this._onActivationChanged = jt, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (bt = this._instance) || void 0 === bt || null === (dt = bt.onSessionId) || void 0 === dt ? void 0 : dt.call(bt, (tt => this._onSessionIdChanged(tt)))
        }
        _shouldPersistArmedActivation(tt) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(tt) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(tt, jt) {
          return !!tt && KJ(tt.propertyFilters, null == jt ? void 0 : jt.properties)
        }
        _buildEventToItemMap(tt, jt) {
          const bt = new Map;
          return tt.forEach((tt => {
            var dt;
            null === (dt = tt.conditions) || void 0 === dt || null === (dt = dt[jt]) || void 0 === dt || null === (dt = dt.values) || void 0 === dt || dt.forEach((jt => {
              if (null == jt ? void 0 : jt.name) {
                const dt = bt.get(jt.name) || [];
                dt.push(tt.id), bt.set(jt.name, dt)
              }
            }))
          })), bt
        }
        _getMatchingItems(tt, jt, bt) {
          const dt = (bt === iQ ? this._eventToItems : this._cancelEventToItems).get(tt);
          let qt = [];
          return this._getItems((tt => {
            qt = tt.filter((tt => null == dt ? void 0 : dt.includes(tt.id)))
          })), qt.filter((dt => {
            var qt;
            const Kt = null === (qt = dt.conditions) || void 0 === qt || null === (qt = qt[bt]) || void 0 === qt || null === (qt = qt.values) || void 0 === qt ? void 0 : qt.find((jt => jt.name === tt));
            return this._doesEventMatchFilter(Kt, jt)
          }))
        }
        register(tt) {
          this._register(tt, !1)
        }
        replace(tt) {
          this._register(tt, !0)
        }
        _register(tt, jt) {
          var bt;
          Yb(null === (bt = this._instance) || void 0 === bt ? void 0 : bt._addCaptureHook) || (this._setupEventBasedItems(tt, jt), this._setupActionBasedItems(tt, jt))
        }
        _setupActionBasedItems(tt, jt) {
          const bt = tt.filter((tt => {
            var jt;
            return null === (jt = tt.conditions) || void 0 === jt || null === (jt = jt.actions) || void 0 === jt || null === (jt = jt.values) || void 0 === jt ? void 0 : jt.length
          }));
          var dt;
          if (jt && this._actionToItems.clear(), 0 === bt.length) return void(jt && (null === (dt = this._actionMatcher) || void 0 === dt || dt.replace([])));
          this._actionMatcher || (this._actionMatcher = new OV(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((tt => this.onAction(tt))));
          const qt = [];
          bt.forEach((tt => {
            var jt;
            null === (jt = tt.conditions) || void 0 === jt || null === (jt = jt.actions) || void 0 === jt || jt.values.forEach((jt => {
              if (qt.push(jt), jt.name) {
                var bt;
                const dt = null !== (bt = this._actionToItems.get(jt.name)) && void 0 !== bt ? bt : [];
                dt.includes(tt.id) || dt.push(tt.id), this._actionToItems.set(jt.name, dt)
              }
            }))
          })), jt ? this._actionMatcher.replace(qt) : this._actionMatcher.register(qt)
        }
        _mergeItemMaps(tt, jt) {
          jt.forEach(((jt, bt) => {
            var dt;
            const qt = null !== (dt = tt.get(bt)) && void 0 !== dt ? dt : [];
            jt.forEach((tt => {
              qt.includes(tt) || qt.push(tt)
            })), tt.set(bt, qt)
          }))
        }
        _setupEventBasedItems(tt, jt) {
          var bt, dt;
          const qt = tt.filter((tt => {
              var jt, bt;
              return (null === (jt = tt.conditions) || void 0 === jt ? void 0 : jt.events) && (null === (bt = tt.conditions) || void 0 === bt || null === (bt = bt.events) || void 0 === bt || null === (bt = bt.values) || void 0 === bt ? void 0 : bt.length) > 0
            })),
            Kt = tt.filter((tt => {
              var jt, bt;
              return (null === (jt = tt.conditions) || void 0 === jt ? void 0 : jt.cancelEvents) && (null === (bt = tt.conditions) || void 0 === bt || null === (bt = bt.cancelEvents) || void 0 === bt || null === (bt = bt.values) || void 0 === bt ? void 0 : bt.length) > 0
            })),
            Wt = this._buildEventToItemMap(tt, iQ),
            Dt = this._buildEventToItemMap(tt, RQ);
          jt ? (this._eventToItems = Wt, this._cancelEventToItems = Dt) : (this._mergeItemMaps(this._eventToItems, Wt), this._mergeItemMaps(this._cancelEventToItems, Dt)), (0 !== qt.length || 0 !== Kt.length || tt.some((tt => {
            var jt;
            return null === (jt = tt.conditions) || void 0 === jt || null === (jt = jt.actions) || void 0 === jt || null === (jt = jt.values) || void 0 === jt ? void 0 : jt.length
          }))) && (null !== (bt = this._captureHookUnsubscribe) && void 0 !== bt || (this._captureHookUnsubscribe = null === (dt = this._instance) || void 0 === dt ? void 0 : dt._addCaptureHook(((tt, jt) => {
            this.onEvent(tt, jt)
          }))))
        }
        onEvent(tt, jt) {
          var bt, dt;
          const qt = this._getLogger(),
            Kt = (null == jt || null === (bt = jt.properties) || void 0 === bt ? void 0 : bt.$survey_id) || (null == jt || null === (dt = jt.properties) || void 0 === dt ? void 0 : dt.$product_tour_id);
          if (Kt && this.getActivatedIds().includes(Kt)) {
            const bt = this._activationOutcome(tt, Kt, jt);
            if ("consume" === bt) return qt.info("event consumed activated item, removing it", {
              event: tt,
              itemId: Kt
            }), void this._deactivateItems([Kt]);
            if ("persist" === bt) return qt.info("shown item promoted to persisted activation", {
              event: tt,
              itemId: Kt
            }), this._persistActivation(Kt), void this._clearActivationTimestamps([Kt])
          }
          if (this._cancelEventToItems.has(tt)) {
            const bt = this._getMatchingItems(tt, jt, RQ);
            bt.length > 0 && (qt.info("cancel event matched, cancelling items", {
              event: tt,
              itemsToCancel: bt.map((tt => tt.id))
            }), this._deactivateItems(bt.map((tt => tt.id))), bt.forEach((tt => this._cancelPendingItem(tt.id))))
          }
          if (!this._eventToItems.has(tt)) return;
          qt.info("event name matched", {
            event: tt,
            eventPayload: jt,
            items: this._eventToItems.get(tt)
          });
          const Wt = this._getMatchingItems(tt, jt, iQ);
          this._activateItems(Wt.map((tt => tt.id)))
        }
        onAction(tt) {
          this._actionToItems.has(tt) && this._activateItems(this._actionToItems.get(tt) || [])
        }
        _activateItems(tt) {
          var jt, bt;
          if (0 === tt.length) return;
          const dt = !!(null === (jt = this._instance) || void 0 === jt || null === (bt = jt.get_session_id) || void 0 === bt ? void 0 : bt.call(jt)),
            qt = [];
          for (const Kt of tt) dt && this._shouldPersistArmedActivation(Kt) ? this._persistActivation(Kt) && this._recordActivationTimestamp(Kt) : qt.push(Kt);
          qt.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...qt])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(tt) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((jt => jt !== tt));
          const jt = this._getPersistedActivatedIds();
          return !jt.includes(tt) && (this._setActivatedItems([...jt, tt]), this._stampActivationSession(), !0)
        }
        _deactivateItems(tt) {
          const jt = new Set(tt);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((tt => !jt.has(tt)));
          const bt = this._getRawPersistedActivatedIds(),
            dt = bt.filter((tt => !jt.has(tt)));
          dt.length !== bt.length && (this._setActivatedItems(dt), 0 === dt.length && this._clearActivationSession()), this._clearActivationTimestamps(tt), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var tt;
            null === (tt = this._onActivationChanged) || void 0 === tt || tt.call(this)
          } catch (tt) {
            this._getLogger().error("Error while handling activated items change", tt)
          }
        }
        _getRawActivationTimestamps() {
          var tt;
          const jt = this._getActivationTimestampsKey();
          if (!jt) return {};
          const bt = null === (tt = this._instance) || void 0 === tt || null === (tt = tt.persistence) || void 0 === tt ? void 0 : tt.props[jt];
          return bt && "object" == typeof bt ? bt : {}
        }
        _recordActivationTimestamp(tt) {
          if (!this._getActivationTimestampsKey()) return;
          const jt = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(zq(zq({}, jt), {}, {
            [tt]: Date.now()
          }))
        }
        _clearActivationTimestamps(tt) {
          if (!this._getActivationTimestampsKey()) return;
          const jt = this._getRawActivationTimestamps(),
            bt = {};
          let dt = !1;
          for (const [qt, Kt] of Object.entries(jt)) tt.includes(qt) ? dt = !0 : bt[qt] = Kt;
          dt && (Bb(bt) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(bt))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(tt) {
          if (!this._getPersistedActivatedIds().includes(tt)) return;
          const jt = this._getRawActivationTimestamps()[tt];
          return Mb(jt) ? jt : void 0
        }
        _getRawPersistedActivatedIds() {
          var tt;
          const jt = this._getActivatedKey();
          return (null === (tt = this._instance) || void 0 === tt || null === (tt = tt.persistence) || void 0 === tt ? void 0 : tt.props[jt]) || []
        }
        _getPersistedActivatedIds() {
          var tt, jt, bt;
          const dt = this._getRawPersistedActivatedIds();
          if (0 === dt.length) return [];
          const qt = null === (tt = this._instance) || void 0 === tt || null === (tt = tt.persistence) || void 0 === tt ? void 0 : tt.props[this._getActivatedSessionKey()],
            Kt = null === (jt = this._instance) || void 0 === jt || null === (bt = jt.get_session_id) || void 0 === bt ? void 0 : bt.call(jt);
          return Kt && qt === Kt ? dt : []
        }
        _stampActivationSession() {
          var tt, jt;
          const bt = null === (tt = this._instance) || void 0 === tt || null === (jt = tt.get_session_id) || void 0 === jt ? void 0 : jt.call(tt);
          bt && this._setActivatedSession(bt)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(tt) {
          var jt;
          const bt = null === (jt = this._instance) || void 0 === jt || null === (jt = jt.persistence) || void 0 === jt ? void 0 : jt.props[this._getActivatedSessionKey()];
          if (bt && bt !== tt) {
            const tt = this._getRawPersistedActivatedIds(),
              jt = this._getRawActivationTimestamps();
            tt.length > 0 && (this._setActivatedItems([]), tt.filter((tt => Mb(jt[tt]))).forEach((tt => this._cancelPendingItem(tt)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), tt.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((tt => !this._isItemPermanentlyIneligible(tt)))
        }
        dispose() {
          var tt, jt, bt;
          null === (tt = this._sessionIdUnsubscribe) || void 0 === tt || tt.call(this), this._sessionIdUnsubscribe = void 0, null === (jt = this._captureHookUnsubscribe) || void 0 === jt || jt.call(this), this._captureHookUnsubscribe = void 0, null === (bt = this._actionMatcher) || void 0 === bt || bt.dispose(), this._actionMatcher = void 0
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
      MV = class extends SV {
        constructor(tt, jt) {
          super(tt, jt)
        }
        _getActivatedKey() {
          return Qj
        }
        _getActivatedSessionKey() {
          return Cj
        }
        _getActivationTimestampsKey() {
          return Jj
        }
        _writeActivationTimestamps(tt) {
          var jt;
          null === (jt = this._instance) || void 0 === jt || null === (jt = jt.persistence) || void 0 === jt || jt.register({
            $surveys_activated_timestamps: tt
          })
        }
        _clearActivationTimestampsStore() {
          var tt;
          null === (tt = this._instance) || void 0 === tt || null === (tt = tt.persistence) || void 0 === tt || tt.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(tt) {
          var jt;
          let bt;
          this._getItems((jt => {
            bt = jt.find((jt => jt.id === tt))
          }));
          const dt = null == bt || null === (jt = bt.appearance) || void 0 === jt ? void 0 : jt.surveyPopupDelaySeconds;
          return Mb(dt) && dt > 0
        }
        _getShownEventName() {
          return YQ
        }
        _getItems(tt) {
          var jt;
          null === (jt = this._instance) || void 0 === jt || jt.getSurveys(tt)
        }
        _cancelPendingItem(tt) {
          var jt;
          null === (jt = this._instance) || void 0 === jt || jt.cancelPendingSurvey(tt)
        }
        _getLogger() {
          return VJ
        }
        _setActivatedItems(tt) {
          var jt;
          null === (jt = this._instance) || void 0 === jt || null === (jt = jt.persistence) || void 0 === jt || jt.register({
            $surveys_activated: tt
          })
        }
        _setActivatedSession(tt) {
          var jt;
          null === (jt = this._instance) || void 0 === jt || null === (jt = jt.persistence) || void 0 === jt || jt.register({
            $surveys_activated_session: tt
          })
        }
        _clearActivatedSession() {
          var tt;
          null === (tt = this._instance) || void 0 === tt || null === (tt = tt.persistence) || void 0 === tt || tt.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(tt, jt, bt) {
          var dt;
          if (tt === vQ && !1 === (null == bt || null === (dt = bt.properties) || void 0 === dt ? void 0 : dt.$survey_completed)) return "ignore";
          let qt;
          return this._getItems((tt => {
            qt = tt.find((tt => tt.id === jt))
          })), !qt || function(tt) {
            var jt;
            return jJ(tt) && !!(null === (jt = tt.conditions) || void 0 === jt || null === (jt = jt.events) || void 0 === jt ? void 0 : jt.repeatedActivation) || "always" === tt.schedule
          }(qt) ? tt === YQ ? "consume" : "ignore" : tt === YQ ? "persist" : tt === NQ || tt === vQ ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      HV = class {
        constructor(tt) {
          this._instance = tt
        }
        initialize() {}
        get(tt) {
          if ("string" == typeof tt) return this._instance.get_property(tt);
          const jt = {};
          for (const bt of tt) {
            const tt = this._instance.get_property(bt);
            Yb(tt) || (jt[bt] = tt)
          }
          return jt
        }
        set(tt, jt) {
          this._instance.register("string" == typeof tt ? {
            [tt]: jt
          } : tt)
        }
        remove(tt) {
          "string" != typeof tt ? tt.forEach((tt => this._instance.unregister(tt))) : this._instance.unregister(tt)
        }
      },
      cV = class {
        constructor(tt) {
          this._instance = tt
        }
        get() {
          const tt = this._instance.config;
          return {
            disableSurveys: tt.disable_surveys,
            cookielessMode: !!tt.cookieless_mode,
            advancedEnableSurveys: tt.advanced_enable_surveys,
            requestTimeoutMs: tt.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const tt = null == ab ? void 0 : ab.__PosthogExtensions__;
          if (!tt) return;
          const {
            generateSurveys: jt,
            loadExternalDependency: bt
          } = tt;
          return {
            generateSurveys: jt ? tt => jt(this._instance, tt) : void 0,
            loadExternalDependency: bt ? tt => bt(this._instance, "surveys", tt) : void 0
          }
        }
        createEventReceiver(tt) {
          return new MV(this._instance, tt)
        }
        onMatchingConditionsChanged(tt) {
          const jt = this._instance._addCaptureHook((jt => {
              "$pageview" !== jt && jt !== YQ && jt !== NQ && jt !== vQ || tt()
            })),
            bt = () => tt();
          fW(fj, "PHSurveyShown", bt);
          let dt = !1;
          const qt = this._instance.onFeatureFlags((() => {
            dt && tt()
          }));
          return dt = !0, () => {
            dt = !1, jt(), qt(), null == fj || fj.removeEventListener("PHSurveyShown", bt)
          }
        }
      };
    const sV = (null == fj ? void 0 : fj.location) ? ga(fj.location.hash, "__posthog") || ga(location.hash, "state") : null,
      mV = "_postHogToolbarParams",
      eV = ZW("[Toolbar]"),
      UV = ZW("[FeatureFlags]"),
      GV = ZW("[FeatureFlags]", {
        debugEnabled: !0
      }),
      xV = "\" failed. Feature flags didn't load in time.",
      hV = [502, 504],
      ZV = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      PV = "connection_error",
      uV = tt => {
        const jt = {};
        for (let bt = 0; tt.length > bt; bt++) jt[tt[bt]] = !0;
        return jt
      },
      gV = tt => {
        const jt = {};
        for (const [bt, dt] of XW(tt || {})) dt && (jt[bt] = dt);
        return jt
      };
    var XV = class {
      constructor(tt) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = UV, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const tt = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, tt && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var tt, jt;
          const bt = this._refreshIntervalMs,
            dt = null !== (tt = this._dueRefreshIntervalMs) && void 0 !== tt ? tt : bt;
          Yb(bt) || Yb(dt) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (jt = this._lastRefreshAt) && void 0 !== jt ? jt : 0) < dt || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? bt : Math.min(2 * dt, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var tt;
          "visible" === (null === (tt = this._document) || void 0 === tt ? void 0 : tt.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = tt
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(tt) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (tt) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = tt, this._logger = tt.logger.createLogger("[FeatureFlags]"), lV(tt.kv.initialize(), (() => {
          this._initializingClient === tt && (this._initializingClient = void 0, this._client = tt, this._finishSetup(tt))
        }))
      }
      _finishSetup(tt) {
        var jt;
        if (this._client === tt) return this._window && fW(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = tt.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (jt = this._crossTabPersistence) || void 0 === jt ? void 0 : jt.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var tt;
        const jt = this._config.refreshIntervalMs,
          bt = !this._config.remoteRequestsDisabled && this._document && !Yb(jt) && jt > 0 ? jt : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = bt), bt !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), Yb(bt) || (this._refreshIntervalMs = bt, this._dueRefreshIntervalMs = bt, this._scheduleNextRefresh(), (null === (tt = this._document) || void 0 === tt ? void 0 : tt.addEventListener) && (fW(this._document, lt, this._onVisibilityChange), PW(ZV, (tt => {
          fW(this._document, tt, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        Yb(this._refreshIntervalMs) || (Yb(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var tt, jt;
        Yb(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (tt = this._document) || void 0 === tt || null === (jt = tt.removeEventListener) || void 0 === jt || jt.call(tt, "visibilitychange", this._onVisibilityChange), PW(ZV, (tt => {
          var jt, bt;
          null === (jt = this._document) || void 0 === jt || null === (bt = jt.removeEventListener) || void 0 === bt || bt.call(jt, tt, this._onUserInteraction, {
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
        var tt, jt, bt;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "Gt"), this._settleReloads(this._activeReloads, "Gt"), this._client && (this._clearDebouncer(), null === (tt = this._dynamicProperties) || void 0 === tt || tt.dispose(), this._dynamicProperties = void 0, null === (jt = this._crossTabPersistenceUnsubscribe) || void 0 === jt || jt.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (bt = this._window) || void 0 === bt || bt.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(tt) {
        var jt;
        return this._bootstrapState && tt in this._bootstrapState ? this._bootstrapState[tt] : null === (jt = this._client) || void 0 === jt ? void 0 : jt.kv.get(tt)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var tt;
        return !Yb(null === (tt = this._client) || void 0 === tt ? void 0 : tt.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(tt) {
        this._persist((() => {
          var jt;
          return null === (jt = this._client) || void 0 === jt ? void 0 : jt.kv.set(tt)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(tt, jt, bt) {
        if (!this._crossTabPersistence || !tt.$enabled_feature_flags) return;
        const dt = this._prop("$enabled_feature_flags") || {},
          qt = tt.$enabled_feature_flags || {},
          Kt = jt.flags || jt.featureFlags,
          Wt = jt.flags ? Object.entries(jt.flags).filter((tt => {
            let [, jt] = tt;
            return !(null == jt ? void 0 : jt.failed)
          })).map((tt => {
            let [jt] = tt;
            return jt
          })) : [],
          Ct = !!jt.errorsWhileComputingFlags && !!jt.flags,
          Tt = Ct ? Wt : bt && !Rb(Kt) ? Object.keys(Kt || {}) : Array.from(new Set([...Object.keys(dt), ...Object.keys(qt)])),
          nt = this._prop("$feature_flag_payloads") || {},
          ot = tt.$feature_flag_payloads || {},
          rt = Ct || bt ? Tt : Array.from(new Set([...Object.keys(nt), ...Object.keys(ot)])),
          Rt = !Ct && !bt,
          zt = !!Rt || Tt,
          lt = !!Rt || rt,
          Bt = {
            [Dt]: zt,
            [It]: zt,
            [it]: lt
          };
        tt.$feature_flag_details && (Bt[Qt] = zt);
        for (const Dt of [Vt, Jt, pt]) Yb(tt[Dt]) || (Bt[Dt] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(Bt)
      }
      _remove(tt) {
        this._persist((() => {
          var jt;
          return null === (jt = this._client) || void 0 === jt ? void 0 : jt.kv.remove(tt)
        }))
      }
      _persist(tt) {
        try {
          tt()
        } catch (tt) {
          this._logger.error("Failed to update feature flag persistence", tt)
        }
      }
      _rebuildEventProperties() {
        const tt = {};
        for (const dt of [Dt, it, Vt, Rt]) {
          const jt = this._prop(dt);
          Yb(jt) || (tt[dt] = jt)
        }
        this._baseEventProperties = tt;
        const jt = zq({}, tt),
          bt = this._prop(It);
        if (bt)
          for (const [dt, qt] of Object.entries(bt)) jt[`$feature/${dt}`] = qt;
        this._eventPropertiesWithFlagValues = jt
      }
      _isCacheStale() {
        const tt = this._config.cacheTtlMs;
        if (!tt || 0 >= tt) return !1;
        const jt = this._prop(Jt);
        return "number" != typeof jt || Date.now() - jt > tt
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const tt = this._config.evaluationContexts;
        return (null == tt ? void 0 : tt.length) ? tt.filter((tt => {
          const jt = tt && "string" == typeof tt && tt.trim().length > 0;
          return jt || this._logger.error("Invalid evaluation context found:", tt, "Expected non-empty string"), jt
        })) : []
      }
      _getValidFlagKeys() {
        const tt = this._config.flagKeys;
        if (!Yb(tt)) return tt.filter((tt => {
          const jt = tt && "string" == typeof tt && tt.trim().length > 0;
          return jt || this._logger.error("Invalid flag key found:", tt, "Expected non-empty string"), jt
        }))
      }
      initialize() {
        var tt, jt;
        const bt = this._config,
          dt = null !== (tt = null === (jt = bt.bootstrap) || void 0 === jt ? void 0 : jt.featureFlags) && void 0 !== tt ? tt : {};
        if (Object.keys(dt).length) {
          var qt, Kt;
          const tt = null !== (qt = null === (Kt = bt.bootstrap) || void 0 === Kt ? void 0 : Kt.featureFlagPayloads) && void 0 !== qt ? qt : {},
            jt = Object.keys(dt).filter((tt => !Yb(dt[tt]))).reduce(((tt, jt) => (tt[jt] = dt[jt], tt)), {}),
            Wt = Object.keys(tt).filter((tt => jt[tt])).reduce(((jt, bt) => (jt[bt] = tt[bt], jt)), {});
          return this._receivedFeatureFlags({
            featureFlags: jt,
            featureFlagPayloads: Wt
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(tt, jt, bt) {
        var dt, qt;
        const Kt = (null == bt ? void 0 : bt.merge) && null !== (dt = this._prop("$enabled_feature_flags")) && void 0 !== dt ? dt : {},
          Wt = (null == bt ? void 0 : bt.merge) && null !== (qt = this._prop("$feature_flag_payloads")) && void 0 !== qt ? qt : {},
          Dt = zq(zq({}, Kt), tt),
          Qt = zq(zq({}, Wt), jt),
          Ct = {};
        for (const [Jt, Vt] of Object.entries(Dt)) Ct[Jt] = {
          key: Jt,
          enabled: nK(Vt),
          variant: oK(Vt),
          reason: void 0,
          metadata: Yb(null == Qt ? void 0 : Qt[Jt]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: Qt[Jt]
          }
        };
        this._receivedFeatureFlags({
          flags: Ct
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const tt = this._prop(Qt),
          jt = this._prop(Rt),
          bt = this._prop(zt);
        if (!bt && !jt) return tt || {};
        const dt = gW({}, tt || {}),
          qt = [...new Set([...Object.keys(bt || {}), ...Object.keys(jt || {})])];
        for (const Dt of qt) {
          var Kt, Wt;
          const tt = dt[Dt],
            qt = null == jt ? void 0 : jt[Dt],
            Qt = Yb(qt) ? null !== (Kt = null == tt ? void 0 : tt.enabled) && void 0 !== Kt && Kt : !!qt,
            Ct = Yb(qt) ? null == tt ? void 0 : tt.variant : "string" == typeof qt ? qt : void 0,
            Jt = null == bt ? void 0 : bt[Dt],
            Vt = zq(zq({}, tt), {}, {
              enabled: Qt,
              variant: Qt ? null != Ct ? Ct : null == tt ? void 0 : tt.variant : void 0
            });
          Qt !== (null == tt ? void 0 : tt.enabled) && (Vt.original_enabled = null == tt ? void 0 : tt.enabled), Ct !== (null == tt ? void 0 : tt.variant) && (Vt.original_variant = null == tt ? void 0 : tt.variant), Jt && (Vt.metadata = zq(zq({}, null == tt ? void 0 : tt.metadata), {}, {
            payload: Jt,
            original_payload: null == tt || null === (Wt = tt.metadata) || void 0 === Wt ? void 0 : Wt.payload
          })), dt[Dt] = Vt
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: tt,
          overriddenPayloads: bt,
          finalDetails: dt
        }), this._override_warning = !0), dt
      }
      getAllFeatureFlags() {
        const tt = this.getFlagVariants(),
          jt = this.getFlagPayloads();
        return Object.keys(tt).map((bt => {
          const dt = tt[bt];
          return {
            key: bt,
            enabled: nK(dt),
            variant: oK(dt),
            payload: TK(jt[bt])
          }
        }))
      }
      getFlagVariants() {
        const tt = this._prop(It),
          jt = this._prop(Rt);
        if (!jt) return tt || {};
        const bt = gW({}, tt || {}),
          dt = Object.keys(jt);
        for (let qt = 0; dt.length > qt; qt++) bt[dt[qt]] = jt[dt[qt]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: tt,
          overriddenFlags: jt,
          finalFlags: bt
        }), this._override_warning = !0), bt
      }
      getFlagPayloads() {
        const tt = this._prop(it),
          jt = this._prop(zt);
        if (!jt) return tt || {};
        const bt = gW({}, tt || {}),
          dt = Object.keys(jt);
        for (let qt = 0; dt.length > qt; qt++) bt[dt[qt]] = jt[dt[qt]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: tt,
          overriddenPayloads: jt,
          finalPayloads: bt
        }), this._override_warning = !0), bt
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((tt => {
          try {
            tt()
          } catch (tt) {
            this._logger.error("Error while running feature flags reloading callback", tt)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((tt => {
          this._pendingReloads.add(tt), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(tt, jt) {
        tt.forEach((tt => tt({
          status: jt
        }))), tt.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(tt) {
        return this._reloadingHandlers.push(tt), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((jt => jt !== tt))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(tt) {
        this.$anon_distinct_id = tt
      }
      setReloadingPaused(tt) {
        this._reloadingDisabled = tt
      }
      resetFlagCallReported() {
        this._remove(ot)
      }
      _callFlagsEndpoint(tt) {
        var jt;
        this._clearDebouncer();
        const bt = this._client;
        if (!bt || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const dt = {
          token: bt.projectToken,
          distinct_id: bt.distinctId,
          groups: bt.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: zq(zq(zq({}, bt.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: bt.library.name,
            $lib_version: bt.library.version
          }),
          group_properties: this._prop(Tt),
          timezone: ea()
        };
        Yb(bt.deviceId) || (dt.$device_id = bt.deviceId), ((null == tt ? void 0 : tt.disableFlags) || this._config.featureFlagsDisabled) && (dt.disable_flags = !0);
        const qt = this._getValidEvaluationEnvironments();
        qt.length && (dt.evaluation_contexts = qt);
        const Kt = this._getValidFlagKeys();
        Yb(Kt) || (dt.flag_keys = Kt);
        const Wt = this._config.onlyEvaluateSurveyFeatureFlags,
          Dt = "/flags/?v=2" + (Wt ? "&only_evaluate_survey_feature_flags=true" : ""),
          Qt = this._requestGeneration,
          Jt = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = Jt, this._requestInFlight = !0;
        const Vt = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          pt = tt => {
            var jt, bt;
            const qt = null !== (jt = tt.json) && void 0 !== jt ? jt : {},
              Kt = 200 !== tt.statusCode;
            if (this._requestInFlight = !1, Qt !== this._requestGeneration) return void Vt();
            if (this._trackStatusZeroReachability(tt.statusCode), Kt || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), dt.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(Jt, "skipped");
            this._flagsLoadedFromRemote = !Kt;
            const Dt = [];
            tt.error ? Dt.push(tt.error instanceof Error && "AbortError" === tt.error.name ? "timeout" : tt.error instanceof Error ? PV : "unknown_error") : 200 !== tt.statusCode && Dt.push(`api_error_${tt.statusCode}`), qt.errorsWhileComputingFlags && Dt.push("errors_while_computing_flags");
            const pt = !!(null === (bt = qt.quotaLimited) || void 0 === bt ? void 0 : bt.includes("feature_flags"));
            pt && Dt.push("quota_limited"), this._set({
              [Ct]: Dt
            }), pt ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : dt.disable_flags || this._receivedFeatureFlags(qt, Kt, {
              partialResponse: Wt
            }), this._settleReloads(Jt, dt.disable_flags ? "skipped" : Dt.length || !qt.flags && !qt.featureFlags ? "error" : "loaded"), Vt()
          },
          It = tt => {
            this._requestInFlight = !1, Qt === this._requestGeneration ? (this._set({
              [Ct]: [PV]
            }), this._logger.error("Feature flag request failed", tt), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(Jt, "error"), Vt()) : Vt()
          };
        let nt = null !== (jt = this._config.requestMaxRetries) && void 0 !== jt ? jt : 1;
        const ot = () => nt > 0 && Qt === this._requestGeneration,
          rt = () => {
            if (Qt !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(Jt, "skipped"), void Vt();
            try {
              bt.sendRequest(Dt, {
                target: "flags",
                method: "POST",
                body: dt,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((tt => {
                if ((tt => hV.includes(tt.statusCode) || (tt => 0 === tt.statusCode && tt.error instanceof Error && "AbortError" === tt.error.name)(tt))(tt) && ot()) return nt--, void setTimeout(rt, 500);
                pt(tt)
              })).catch(It)
            } catch (tt) {
              It(tt)
            }
          };
        rt()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return Ga(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(tt) {
        this._consecutiveStatusZeroFailures = xa(tt, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var bt;
        if (jt.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + tt + xV);
        if (this._checkAndTriggerStaleRefresh()) return;
        const dt = this.getFeatureFlagResult(tt, jt);
        return null !== (bt = null == dt ? void 0 : dt.variant) && void 0 !== bt ? bt : null == dt ? void 0 : dt.enabled
      }
      getFeatureFlagDetails(tt) {
        return this.getFlagsWithDetails()[tt]
      }
      getFeatureFlagPayload(tt) {
        const jt = this.getFeatureFlagResult(tt, {
          send_event: !1
        });
        return null == jt ? void 0 : jt.payload
      }
      getFeatureFlagResult(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (jt.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + tt + xV);
        if (this._checkAndTriggerStaleRefresh()) return;
        const bt = this.getFlagVariants(),
          dt = tt in bt,
          qt = bt[tt],
          Kt = this.getFlagPayloads()[tt],
          Wt = String(qt),
          Dt = this._prop("$feature_flag_request_id") || void 0,
          Qt = this._prop("$feature_flag_evaluated_at") || void 0;
        let Ct, Jt = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var Vt;
          const tt = null === (Vt = this._client) || void 0 === Vt || null === (Vt = Vt.session) || void 0 === Vt ? void 0 : Vt.sessionId,
            jt = this._prop(rt);
          tt && tt !== jt && (Jt = {}, Ct = tt)
        }
        if (!jt.send_event && "send_event" in jt) Ct && this._set({
          [ot]: Jt,
          [rt]: Ct
        });
        else if (tt in Jt && Jt[tt].includes(Wt)) Ct && this._set({
          [ot]: Jt,
          [rt]: Ct
        });
        else {
          var pt, It, Tt, nt, it, Rt, zt, lt, Bt, Yt, Nt, vt, Ot;
          Rb(Jt[tt]) ? Jt[tt].push(Wt) : Jt[tt] = [Wt], this._set(zq({
            [ot]: Jt
          }, Ct ? {
            [rt]: Ct
          } : {}));
          const jt = this.getFeatureFlagDetails(tt),
            bt = [...null !== (pt = this._prop("$feature_flag_errors")) && void 0 !== pt ? pt : []];
          Yb(qt) && bt.push("flag_missing");
          const dt = {
            $feature_flag: tt,
            $feature_flag_response: qt,
            $feature_flag_payload: null != Kt ? Kt : null,
            $feature_flag_request_id: Dt,
            $feature_flag_evaluated_at: Qt,
            $feature_flag_bootstrapped_response: null !== (It = null === (Tt = this._config.bootstrap) || void 0 === Tt || null === (Tt = Tt.featureFlags) || void 0 === Tt ? void 0 : Tt[tt]) && void 0 !== It ? It : null,
            $feature_flag_bootstrapped_payload: null !== (nt = null === (it = this._config.bootstrap) || void 0 === it || null === (it = it.featureFlagPayloads) || void 0 === it ? void 0 : it[tt]) && void 0 !== nt ? nt : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          Yb(null == jt || null === (Rt = jt.metadata) || void 0 === Rt ? void 0 : Rt.has_experiment) || (dt.$feature_flag_has_experiment = jt.metadata.has_experiment), Yb(null == jt || null === (zt = jt.metadata) || void 0 === zt ? void 0 : zt.version) || (dt.$feature_flag_version = jt.metadata.version);
          const Vt = null !== (lt = null == jt || null === (Bt = jt.reason) || void 0 === Bt ? void 0 : Bt.description) && void 0 !== lt ? lt : null == jt || null === (Yt = jt.reason) || void 0 === Yt ? void 0 : Yt.code;
          Vt && (dt.$feature_flag_reason = Vt), (null == jt || null === (Nt = jt.metadata) || void 0 === Nt ? void 0 : Nt.id) && (dt.$feature_flag_id = jt.metadata.id), Yb(null == jt ? void 0 : jt.original_variant) && Yb(null == jt ? void 0 : jt.original_enabled) || (dt.$feature_flag_original_response = Yb(jt.original_variant) ? jt.original_enabled : jt.original_variant), (null == jt || null === (vt = jt.metadata) || void 0 === vt ? void 0 : vt.original_payload) && (dt.$feature_flag_original_payload = null == jt || null === (Ot = jt.metadata) || void 0 === Ot ? void 0 : Ot.original_payload), bt.length && (dt.$feature_flag_error = bt.join(",")), this._captureFeatureFlagCalled(dt)
        }
        return dt ? {
          key: tt,
          enabled: !!qt,
          variant: "string" == typeof qt ? qt : void 0,
          payload: TK(Kt)
        } : void 0
      }
      _captureFeatureFlagCalled(tt) {
        try {
          var jt;
          null === (jt = this._client) || void 0 === jt || jt.capture("$feature_flag_called", tt)
        } catch (tt) {
          this._logger.error("Failed to capture feature flag call", tt)
        }
      }
      getRemoteConfigPayload(tt, jt) {
        this._getRemoteConfigPayload(tt, jt)
      }
      _getRemoteConfigPayload(tt, jt) {
        var bt = this;
        return Xb((function*() {
          const dt = bt._client;
          if (!dt) return;
          const qt = {
              distinct_id: dt.distinctId,
              token: dt.projectToken,
              person_properties: {
                $lib: dt.library.name,
                $lib_version: dt.library.version
              }
            },
            Kt = bt._getValidEvaluationEnvironments();
          Kt.length && (qt.evaluation_contexts = Kt);
          const Wt = bt._getValidFlagKeys();
          let Dt;
          Yb(Wt) || (qt.flag_keys = Wt);
          try {
            var Qt;
            const jt = null === (Qt = (yield dt.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: qt,
              compression: bt._config.compression,
              sentAt: "body",
              timeoutMs: bt._config.requestTimeoutMs
            })).json) || void 0 === Qt ? void 0 : Qt.featureFlagPayloads;
            Dt = (null == jt ? void 0 : jt[tt]) || void 0
          } catch (tt) {
            return void bt._logger.error("Remote config feature flag request failed", tt)
          }
          try {
            jt(Dt)
          } catch (tt) {
            bt._logger.error("Remote config feature flag callback failed", tt)
          }
        }))()
      }
      isFeatureEnabled(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (jt.fresh && !this._flagsLoadedFromRemote) return jt.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + tt + xV), jt.defaultValue;
        const bt = this.getFeatureFlag(tt, jt);
        return Yb(bt) ? jt.defaultValue : !!bt
      }
      addFeatureFlagsHandler(tt) {
        this.featureFlagEventHandlers.push(tt)
      }
      removeFeatureFlagsHandler(tt) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((jt => jt !== tt))
      }
      receivedFeatureFlags(tt, jt, bt) {
        this._receivedFeatureFlags(tt, jt, bt)
      }
      _receivedFeatureFlags(tt, jt, bt) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const dt = function(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            qt = arguments.length > 4 ? arguments[4] : void 0,
            Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : UV;
          const Wt = ((tt, jt) => {
              const bt = tt.flags;
              if (bt) {
                const jt = Object.fromEntries(Object.keys(bt).map((tt => {
                    var jt;
                    return [tt, null !== (jt = bt[tt].variant) && void 0 !== jt ? jt : bt[tt].enabled]
                  }))),
                  dt = Object.fromEntries(Object.keys(bt).filter((tt => bt[tt].enabled)).filter((tt => {
                    var jt;
                    return !Yb(null === (jt = bt[tt].metadata) || void 0 === jt ? void 0 : jt.payload)
                  })).map((tt => {
                    var jt;
                    return [tt, null === (jt = bt[tt].metadata) || void 0 === jt ? void 0 : jt.payload]
                  })));
                return zq(zq({}, tt), {}, {
                  featureFlags: jt,
                  featureFlagPayloads: dt
                })
              }
              return tt.featureFlags && jt.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), tt
            })(tt, Kt),
            Ct = Wt.flags,
            Tt = Wt.featureFlags,
            nt = Wt.featureFlagPayloads;
          if (!Tt) return;
          const ot = tt.requestId,
            rt = tt.evaluatedAt;
          if (Rb(Tt)) {
            Kt.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const tt = {};
            if (Tt)
              for (let jt = 0; Tt.length > jt; jt++) tt[Tt[jt]] = !0;
            return {
              [Dt]: Tt,
              [It]: tt,
              [pt]: !1
            }
          }
          let Rt = Tt,
            zt = nt,
            lt = Ct;
          if (null == qt ? void 0 : qt.partialResponse) {
            const tt = Object.keys(Rt),
              qt = zt || {};
            Rt = zq(zq({}, jt), Rt), zt = zq(zq({}, bt), qt), tt.forEach((tt => {
              tt in qt || null == zt || delete zt[tt]
            })), lt = zq(zq({}, dt), lt)
          } else if (tt.errorsWhileComputingFlags)
            if (Ct) {
              const tt = new Set(Object.keys(Ct).filter((tt => {
                var jt;
                return !(null === (jt = Ct[tt]) || void 0 === jt ? void 0 : jt.failed)
              })));
              Rt = zq(zq({}, jt), Object.fromEntries(Object.entries(Rt).filter((jt => {
                let [bt] = jt;
                return tt.has(bt)
              }))));
              const qt = Object.fromEntries(Object.entries(zt || {}).filter((jt => {
                let [bt] = jt;
                return tt.has(bt)
              })));
              zt = zq(zq({}, bt), qt), tt.forEach((tt => {
                tt in qt || null == zt || delete zt[tt]
              })), lt = zq(zq({}, dt), Object.fromEntries(Object.entries(lt || {}).filter((jt => {
                let [bt] = jt;
                return tt.has(bt)
              }))))
            } else Rt = zq(zq({}, jt), Rt), zt = zq(zq({}, bt), zt), lt = zq(zq({}, dt), lt);
          return zq(zq({
            [Dt]: Object.keys(gV(Rt)),
            [It]: Rt || {},
            [it]: zt || {},
            [Qt]: lt || {},
            [pt]: !0 === tt.minimalFlagCalledEvents
          }, ot ? {
            [Vt]: ot
          } : {}), rt ? {
            [Jt]: rt
          } : {})
        }(tt, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), bt, this._logger);
        if (dt)
          if (!1 === (null == bt ? void 0 : bt.persist)) {
            const tt = !Yb(this._client.kv.get(It));
            this._bootstrapState = dt, tt || this._set(dt)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(dt, tt, !!(null == bt ? void 0 : bt.partialResponse)), this._set(dt);
        else jt && this._fallBackToPersistedFlags();
        jt || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(jt)
      }
      override(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: tt,
          suppressWarning: jt
        })
      }
      overrideFeatureFlags(tt) {
        this._overrideFeatureFlags(tt)
      }
      _overrideFeatureFlags(tt) {
        if (this._client) {
          if (!1 === tt) return this._remove([Rt, zt]), this._fireFeatureFlagsCallbacks(), void GV.info("All overrides cleared");
          if (Rb(tt)) return this._set({
            [Rt]: uV(tt)
          }), this._fireFeatureFlagsCallbacks(), void GV.info("Flag overrides set", {
            flags: tt
          });
          if (tt && "object" == typeof tt && ("flags" in tt || "payloads" in tt)) {
            var jt;
            const bt = tt;
            this._override_warning = Boolean(null !== (jt = bt.suppressWarning) && void 0 !== jt && jt);
            const dt = {},
              qt = bt.flags,
              Kt = bt.payloads;
            return qt && (dt[Rt] = Rb(qt) ? uV(qt) : qt), Kt && (dt[zt] = Kt), Object.keys(dt).length && this._set(dt), !1 === qt && !1 === Kt ? this._remove([Rt, zt]) : !1 === qt ? this._remove(Rt) : !1 === Kt && this._remove(zt), this._fireFeatureFlagsCallbacks(), !1 === qt ? GV.info("Flag overrides cleared") : qt && GV.info("Flag overrides set", {
              flags: qt
            }), void(!1 === Kt ? GV.info("Payload overrides cleared") : Kt && GV.info("Payload overrides set", {
              payloads: Kt
            }))
          }
          if (tt && "object" == typeof tt) return this._set({
            [Rt]: tt
          }), this._fireFeatureFlagsCallbacks(), void GV.info("Flag overrides set", {
            flags: tt
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: tt
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(tt) {
        if (this.addFeatureFlagsHandler(tt), this._hasLoadedFlags) {
          const {
            flags: jt,
            flagVariants: bt
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            tt(jt, bt)
          } catch (tt) {
            this._logger.error("Error while running feature flags callback", tt)
          }
        }
        return () => this.removeFeatureFlagsHandler(tt)
      }
      updateEarlyAccessFeatureEnrollment(tt, jt, bt) {
        var dt;
        const qt = (this._prop("$early_access_features") || []).find((jt => jt.flagKey === tt)),
          Kt = {
            [`$feature_enrollment/${tt}`]: jt
          },
          Wt = {
            $feature_flag: tt,
            $feature_enrollment: jt,
            $set: Kt
          };
        qt && (Wt.$early_access_feature_name = qt.name), bt && (Wt.$feature_enrollment_stage = bt);
        const Qt = zq(zq({}, this.getFlagVariants()), {}, {
          [tt]: jt
        });
        null === (dt = this._crossTabPersistence) || void 0 === dt || dt.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [tt],
          $enabled_feature_flags: [tt],
          $stored_person_properties: Object.keys(Kt)
        }), this._set({
          [Dt]: Object.keys(gV(Qt)),
          [It]: Qt,
          [nt]: zq(zq({}, this._prop("$stored_person_properties") || {}), Kt)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var Ct;
          null === (Ct = this._client) || void 0 === Ct || Ct.capture("$feature_enrollment_update", Wt)
        } catch (tt) {
          this._logger.error("Failed to capture early access feature enrollment", tt)
        }
      }
      getEarlyAccessFeatures(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bt = arguments.length > 2 ? arguments[2] : void 0;
        const dt = this._prop(Wt);
        !dt || jt ? this._getEarlyAccessFeatures(tt, bt) : tt(dt)
      }
      _getEarlyAccessFeatures(tt, jt) {
        var bt = this;
        return Xb((function*() {
          const dt = bt._client;
          if (!dt) return;
          const qt = jt ? `&${jt.map((tt=>`stage=${tt}`)).join("&")}` : "";
          let Kt;
          try {
            const tt = yield dt.sendRequest(`/api/early_access_features/?token=${dt.projectToken}${qt}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!tt.json) return;
            Kt = tt.json.earlyAccessFeatures, bt._set({
              [Wt]: Kt
            })
          } catch (tt) {
            return void bt._logger.error("Early access feature request failed", tt)
          }
          try {
            tt(Kt)
          } catch (tt) {
            bt._logger.error("Early access feature callback failed", tt)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const tt = this.getFlags(),
          jt = this.getFlagVariants();
        return {
          flags: tt.filter((tt => jt[tt])),
          flagVariants: Object.keys(jt).filter((tt => jt[tt])).reduce(((tt, bt) => (tt[bt] = jt[bt], tt)), {})
        }
      }
      _fireFeatureFlagsCallbacks(tt) {
        this._rebuildEventProperties();
        const {
          flags: jt,
          flagVariants: bt
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((dt => {
          try {
            dt(jt, bt, {
              errorsLoading: tt
            })
          } catch (tt) {
            this._logger.error("Error while running feature flags callback", tt)
          }
        }))
      }
      setPersonPropertiesForFlags(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(tt, jt)
      }
      _setPersonPropertiesForFlags(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const bt = this._prop("$stored_person_properties") || {},
          dt = (null == tt ? void 0 : tt.$set) || ((null == tt ? void 0 : tt.$set_once) ? {} : tt),
          qt = null == tt ? void 0 : tt.$set_once,
          Kt = {};
        if (qt)
          for (const Wt in qt)({}).hasOwnProperty.call(qt, Wt) && (Wt in bt || (Kt[Wt] = qt[Wt]));
        this._set({
          [nt]: zq(zq(zq({}, bt), Kt), dt)
        }), jt && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const bt = zq({}, this._prop("$stored_person_properties") || {});
        tt.forEach((tt => {
          delete bt[tt]
        })), this._set({
          [nt]: bt
        }), jt && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(nt), tt && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const bt = this._prop("$stored_group_properties") || {},
          dt = zq({}, bt);
        for (const qt of Object.keys(tt)) dt[qt] = zq(zq({}, bt[qt]), tt[qt]);
        this._set({
          [Tt]: dt
        }), jt && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(tt) {
        if (tt) {
          const jt = this._prop("$stored_group_properties") || {};
          this._set({
            [Tt]: zq(zq({}, jt), {}, {
              [tt]: {}
            })
          })
        } else this._remove(Tt)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "Gt"), this._settleReloads(this._activeReloads, "Gt"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const EV = ZW("[FeatureFlags]");
    var FV = class {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(tt, jt)
      }
      update(tt, jt) {
        this._snapshot = ((tt, jt) => {
          var bt, dt, qt, Kt, Wt, Dt, Qt, Ct;
          return {
            bootstrap: {
              featureFlags: null !== (bt = null === (dt = tt.bootstrap) || void 0 === dt ? void 0 : dt.featureFlags) && void 0 !== bt ? bt : void 0,
              featureFlagPayloads: null !== (qt = null === (Kt = tt.bootstrap) || void 0 === Kt ? void 0 : Kt.featureFlagPayloads) && void 0 !== qt ? qt : void 0
            },
            remoteRequestsDisabled: jt,
            featureFlagsDisabled: !!tt.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!tt.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!tt.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: tt.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (Wt = tt.remote_config_refresh_interval_ms) && void 0 !== Wt ? Wt : 3e5,
            idleRefreshBackoff: Yb(tt.remote_config_refresh_interval_ms),
            requestTimeoutMs: tt.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (Dt = tt.feature_flag_request_max_retries) && void 0 !== Dt ? Dt : 1),
            compression: tt.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (Qt = null !== (Ct = tt.evaluation_contexts) && void 0 !== Ct ? Ct : tt.evaluation_environments) && void 0 !== Qt ? Qt : [],
            flagKeys: Rb(tt.flag_keys) ? tt.flag_keys : void 0
          }
        })(tt, jt), !tt.evaluation_environments || tt.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (EV.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), Yb(tt.flag_keys) || Rb(tt.flag_keys) || EV.error("Invalid flag_keys found:", tt.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const yV = tt => Gb(tt) && ("RangeError" === tt.name && 0 === tt.message.indexOf("Maximum call stack size exceeded") || "InternalError" === tt.name && "too much recursion" === tt.message),
      LV = ZW("[Error tracking]"),
      kV = "webkit-masked-url:",
      fV = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      wV = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", kV],
      AV = ["__firefox__", "__gCrWeb"],
      tp = "Refusing to render web experiment since the viewer is a likely bot",
      jp = {
        icontains: (tt, jt) => jt.toLowerCase().indexOf(tt.toLowerCase()) > -1,
        not_icontains: (tt, jt) => -1 === jt.toLowerCase().indexOf(tt.toLowerCase()),
        regex: (tt, jt) => bJ(jt, tt),
        not_regex: (tt, jt) => !bJ(jt, tt),
        exact: (tt, jt) => jt === tt,
        is_not: (tt, jt) => jt !== tt
      },
      bp = ZW("[Conversations]"),
      dp = "Conversations not available yet.";

    function qp(tt, jt) {
      var bt, dt, qt, Kt, Wt, Dt, Qt;
      const Ct = null !== (bt = null == tt ? void 0 : tt.flushIntervalMs) && void 0 !== bt ? bt : 3e3,
        Jt = null !== (dt = null == tt ? void 0 : tt.maxBufferSize) && void 0 !== dt ? dt : 100,
        Vt = (null == jt ? void 0 : jt.consoleCapture) ? void 0 : null !== (qt = null == tt ? void 0 : tt.maxLogsPerInterval) && void 0 !== qt ? qt : 1e3,
        pt = Yb(Vt) ? Math.max(Jt, 2048) : Math.max(Jt, Vt),
        It = zq(zq({}, function() {
          let tt = "",
            jt = "";
          try {
            var bt;
            const dt = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              qt = null == dt || null === (bt = dt.navigator) || void 0 === bt ? void 0 : bt.userAgent;
            qt && ([tt, jt] = Ad(qt))
          } catch (tt) {}
          return function(tt, jt) {
            const bt = function(tt) {
              if (tt) return {}.hasOwnProperty.call(lW, tt) ? lW[tt] : tt
            }(tt);
            return zq(zq({}, bt ? {
              "os.name": bt
            } : {}), jt ? {
              "os.version": jt
            } : {})
          }(tt, jt)
        }()), null == tt ? void 0 : tt.resourceAttributes);
      return {
        serviceName: null !== (Kt = null !== (Wt = null == It ? void 0 : It["service.name"]) && void 0 !== Wt ? Wt : null == tt ? void 0 : tt.serviceName) && void 0 !== Kt ? Kt : null == jt ? void 0 : jt.serviceNameDefault,
        serviceVersion: null !== (Dt = null == It ? void 0 : It["service.version"]) && void 0 !== Dt ? Dt : null == tt ? void 0 : tt.serviceVersion,
        environment: null !== (Qt = null == It ? void 0 : It["deployment.environment"]) && void 0 !== Qt ? Qt : null == tt ? void 0 : tt.environment,
        resourceAttributes: It,
        beforeSend: null == tt ? void 0 : tt.beforeSend,
        flushIntervalMs: Ct,
        maxBufferSize: Jt,
        maxQueueSize: pt,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: Ct,
        maxLogsPerInterval: Vt,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const Kp = ["debug", "log", "warn", "error", "info"],
      Wp = tt => {
        for (; null == tt ? void 0 : tt.__rrweb_original__;) tt = tt.__rrweb_original__;
        return tt
      },
      Dp = "console",
      ap = "__posthogHandledLogsRequestError",
      Qp = (tt, jt) => {
        const bt = tt instanceof Error ? tt : new Error(jt);
        return bt[ap] = !0, bt
      },
      Cp = tt => !!tt && "object" == typeof tt && !0 === tt[ap];
    var Jp = class {
      get _coreLogger() {
        var tt = this;
        return zq(zq({}, this._logger), {}, {
          error: function() {
            for (var jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
            bt.some(Cp) || tt._logger.error(...bt)
          }
        })
      }
      constructor(tt, jt) {
        var bt;
        this._configSource = tt, this._getSdkContext = jt, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = ZW("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var tt, jt;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (tt = this._core) || void 0 === tt || tt.onReconnect(), null === (jt = this._consoleCore) || void 0 === jt || jt.onReconnect())
        }, this._isLogsEnabled = !!(null === (bt = tt.get()) || void 0 === bt ? void 0 : bt.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (dt) {
            this._window = void 0
          }
          this._window && (fW(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(tt, jt, bt, dt) {
        this._listenForReconnect();
        const qt = qp(this._configSource.get(), bt);
        return [new sW(this._createHost(tt, jt), qt, this._coreLogger, (() => this._getSdkContext()), (tt => tt()), void 0, dt), qt]
      }
      _getCore() {
        const tt = this._configSource.get();
        var jt;
        return this._core && this._resolvedFrom === tt || (null === (jt = this._core) || void 0 === jt || jt.reset(), this._resolvedFrom = tt, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (tt => {
          this._queue = tt
        }))), this._core
      }
      _getConsoleCore() {
        const tt = this._configSource.get();
        var jt;
        return this._consoleCore && this._consoleResolvedFrom === tt || (null === (jt = this._consoleCore) || void 0 === jt || jt.reset(), this._consoleResolvedFrom = tt, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (tt => {
          this._consoleQueue = tt
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, Dp)), this._consoleCore
      }
      setup(tt) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = tt, this._logger = tt.logger.createLogger("[logs]"), lV(tt.kv.initialize(), (() => {
          this._disposed || this._finishSetup(tt)
        }))
      }
      _finishSetup(tt) {
        var jt;
        this._listenForReconnect(), (null === (jt = this._configSource.get()) || void 0 === jt ? void 0 : jt.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && tt.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let bt = !1;
        const dt = tt.onRemoteConfig((tt => {
          var jt;
          bt = tt.ok && !0 === (null === (jt = tt.config.logs) || void 0 === jt ? void 0 : jt.captureConsoleLogs), this.onRemoteConfig(tt)
        }));
        this._disposed ? dt.dispose() : (this._remoteConfigSubscription = dt, bt || this.loadIfEnabled())
      }
      dispose() {
        var tt, jt, bt, dt, qt, Kt, Wt;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (tt = this._remoteConfigSubscription) || void 0 === tt || tt.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (jt = this._window) || void 0 === jt || jt.removeEventListener("online", this._onReconnect), null === (bt = this._consoleLogsDispose) || void 0 === bt || bt.call(this), this._consoleLogsDispose = void 0, null === (dt = this._core) || void 0 === dt || dt.clearQueue(), null === (qt = this._consoleCore) || void 0 === qt || qt.clearQueue(), null === (Kt = this._core) || void 0 === Kt || Kt.reset(), null === (Wt = this._consoleCore) || void 0 === Wt || Wt.reset())
      }
      onRemoteConfig(tt) {
        var jt, bt;
        if (this._disposed) return;
        const dt = tt.ok ? null === (jt = tt.config.logs) || void 0 === jt ? void 0 : jt.captureConsoleLogs : void 0;
        Sb(dt) ? this._stopRecorderStartedByPersistedHint() : (null === (bt = this._client) || void 0 === bt || bt.kv.set(this._configSource.captureHintKey, !!dt), dt ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var tt, jt, bt, dt;
        this._stopConsoleRecorder(), null === (tt = this._core) || void 0 === tt || tt.clearQueue(), this._queue = [], null === (jt = this._core) || void 0 === jt || jt.reset(), null === (bt = this._consoleCore) || void 0 === bt || bt.clearQueue(), this._consoleQueue = [], null === (dt = this._consoleCore) || void 0 === dt || dt.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(tt) {
        !this._disposed && this._client && this._getCore().captureLog(tt)
      }
      captureConsoleLog(tt) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(tt)
      }
      captureBufferedConsoleLog(tt, jt, bt) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(tt, {
          context: jt,
          occurredAtMs: bt
        })
      }
      _onOptOut() {
        var tt;
        this._stopConsoleRecorder(), null === (tt = this._consoleCore) || void 0 === tt || tt.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var tt, jt = this;
        if (this._isRecordingConsole || !(null === (tt = this._window) || void 0 === tt ? void 0 : tt.console)) return;
        const bt = qp(this._configSource.get()).maxBufferSize;
        let dt = !0;
        this._consoleRecorderUnpatchers.push((() => {
          dt = !1
        }));
        for (const qt of Kp) {
          let Kt;
          try {
            Kt = Wp(this._window.console[qt])
          } catch (tt) {
            continue
          }
          Kt && this._consoleRecorderUnpatchers.push(qV(this._window.console, qt, (tt => {
            const Wt = function() {
              for (var Kt = arguments.length, Wt = new Array(Kt), Dt = 0; Dt < Kt; Dt++) Wt[Dt] = arguments[Dt];
              try {
                dt && jt._recordConsoleEntry(qt, Wt, bt)
              } catch (qt) {}
              return tt.apply(jt._window.console, Wt)
            };
            return Wt.__rrweb_original__ = Kt, Wt
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(tt, jt, bt) {
        var dt;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== jt.length)
          if (null === (dt = this._client) || void 0 === dt ? void 0 : dt.canCapture) {
            if (bt > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: tt,
                  args: jt,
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
          for (const tt of this._consoleRecorderUnpatchers) tt();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const tt = this._consoleBuffer;
        return this._stopConsoleRecorder(), tt
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (tt, jt) => this.captureLog({
            body: tt,
            level: "trace",
            attributes: jt
          }),
          debug: (tt, jt) => this.captureLog({
            body: tt,
            level: "debug",
            attributes: jt
          }),
          info: (tt, jt) => this.captureLog({
            body: tt,
            level: "info",
            attributes: jt
          }),
          warn: (tt, jt) => this.captureLog({
            body: tt,
            level: "warn",
            attributes: jt
          }),
          error: (tt, jt) => this.captureLog({
            body: tt,
            level: "error",
            attributes: jt
          }),
          fatal: (tt, jt) => this.captureLog({
            body: tt,
            level: "fatal",
            attributes: jt
          })
        }), this._capture_logger
      }
      flushLogs(tt) {
        this._client && (tt ? this._flushViaTransport(tt) : (this._core && this._core.flush().catch((tt => this._logFlushError(tt))), this._consoleCore && this._consoleCore.flush().catch((tt => this._logFlushError(tt)))))
      }
      flush() {
        var tt = this;
        return Xb((function*() {
          var jt, bt;
          const dt = null === (jt = tt._core) || void 0 === jt ? void 0 : jt.flush().catch((jt => tt._logFlushError(jt))),
            qt = null === (bt = tt._consoleCore) || void 0 === bt ? void 0 : bt.flush().catch((jt => tt._logFlushError(jt)));
          yield dt, yield qt
        }))()
      }
      _logFlushError(tt) {
        Cp(tt) || this._logger.error("PostHog logs flush failed:", tt)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const tt = this._getConsoleLoader();
        if (tt) {
          this._isLoading = !0;
          try {
            tt(((tt, jt) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (tt || !jt) this._logger.error("Could not load logs script", tt), this._stopConsoleRecorder();
                else {
                  const tt = this._takeConsoleBuffer();
                  this._consoleLogsDispose = jt.initialize(this._client), this._isLoaded = !0, tt.length > 0 && jt.replay(this._client, tt)
                }
            }))
          } catch (tt) {
            throw this._isLoading = !1, tt
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(tt, jt) {
        const bt = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !bt.canCapture
          },
          getPersistedProperty: jt => jt === Qb.LogsQueue ? tt() : void 0,
          setPersistedProperty(tt, bt) {
            tt === Qb.LogsQueue && jt(null != bt ? bt : [])
          },
          _sendLogsBatch: tt => this._sendLogsBatch(tt),
          getLibraryId: () => bt.library.name,
          getLibraryVersion: () => bt.library.version
        }
      }
      _sendLogsBatch(tt) {
        return new Promise((jt => {
          if (Ga(this._consecutiveStatusZeroFailures, 3)) return void jt({
            kind: "fatal",
            error: Qp(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let bt = !1;
          const dt = tt => {
              bt || (bt = !0, clearTimeout(qt), jt(tt))
            },
            qt = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), dt({
                kind: "retry-later",
                error: Qp(void 0, "logs request timed out")
              })
            }), 9e4),
            Kt = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: tt,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((tt => {
            var jt;
            const bt = tt.statusCode;
            this._trackEndpointReachability(bt, Kt), bt >= 200 && 300 > bt ? dt({
              kind: "ok"
            }) : 413 === bt ? dt({
              kind: "too-large"
            }) : 0 !== bt && 408 !== bt && 429 !== bt && 500 > bt ? dt({
              kind: "fatal",
              error: new Error(`logs request failed with status ${bt}`)
            }) : 0 === bt ? (tt.error || this._logger.warn("Logs request failed before receiving an HTTP response"), dt({
              kind: "retry-later",
              error: Qp(tt.error, "logs request failed before receiving an HTTP response")
            })) : dt({
              kind: "retry-later",
              error: null !== (jt = tt.error) && void 0 !== jt ? jt : new Error(`logs request failed with status ${bt}`)
            })
          }), (tt => {
            dt({
              kind: "retry-later",
              error: tt
            })
          }))
        }))
      }
      _trackEndpointReachability(tt, jt) {
        (0 !== tt || jt) && (this._consecutiveStatusZeroFailures = xa(tt, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(tt) {
        this._queue.length > 0 && this._drainQueueViaTransport(tt, this._queue, this._resolvedConfig, this._client.library.name, (tt => {
          this._queue = tt
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(tt, this._consoleQueue, this._consoleResolvedConfig, Dp, (tt => {
          this._consoleQueue = tt
        }))
      }
      _drainQueueViaTransport(tt, jt, bt, dt, qt) {
        if (0 === jt.length) return;
        const Kt = jt.map((tt => tt.record));
        qt([]);
        const Wt = SW(Kt, OW(bt, this._client.library.name, this._client.library.version), dt, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: Wt,
          compression: "best-available",
          transport: tt,
          timeoutMs: 6e4
        }).catch((tt => this._logFlushError(tt)))
      }
    };
    const Vp = ZW("[NetworkMetrics]"),
      pp = () => {
        var tt;
        return (null == fj || null === (tt = fj.performance) || void 0 === tt ? void 0 : tt.now) ? fj.performance.now() : Date.now()
      },
      Ip = {
        "http:": 80,
        "https:": 443
      },
      Tp = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      np = (tt, jt) => {
        var bt;
        const dt = String(jt);
        return {
          method: String(tt).toUpperCase(),
          url: (null === (bt = Za(dt)) || void 0 === bt ? void 0 : bt.href) || dt
        }
      },
      op = function(tt, jt, bt, dt, qt, Kt) {
        let Wt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var Dt, Qt;
          const Ct = qt();
          if (!Ct) return;
          const Jt = bt || void 0,
            Vt = pp() - dt,
            pt = Za(jt.url);
          if (pt && "http:" !== pt.protocol && "https:" !== pt.protocol) return;
          const It = {
              url: (null == pt ? void 0 : pt.href) || jt.url,
              method: jt.method
            },
            Tt = zb(Ct.name) ? Ct.name(It) : Nb(Ct.name) ? Ct.name : "http.client.request.duration";
          if (!Tt) return;
          const nt = Wt && !Jt ? void 0 : ((tt, jt) => tt ? 400 > tt ? void 0 : String(tt) : (null == jt ? void 0 : jt.name) || "_OTHER")(Jt, Kt),
            ot = zq(zq(zq(zq(zq({}, (tt => {
              const jt = Tp.has(tt) ? tt : "_OTHER";
              return zq({
                "http.request.method": jt
              }, "_OTHER" === jt && tt !== jt ? {
                "http.request.method_original": tt
              } : {})
            })(It.method)), pt ? (tt => {
              return {
                "server.address": tt.hostname.startsWith("[") && tt.hostname.endsWith("]") ? tt.hostname.slice(1, -1) : tt.hostname,
                "server.port": Number(tt.port) || Ip[tt.protocol],
                "url.scheme": tt.protocol.slice(0, -1),
                "url.template": (jt = tt.pathname, jt.split("/").map((tt => (tt => /^\d+$/.test(tt) || tt.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(tt))(tt) ? ":id" : tt)).join("/"))
              };
              var jt
            })(pt) : {}), Jt ? {
              "http.response.status_code": Jt
            } : {}), nt ? {
              "error.type": nt
            } : {}), null === (Dt = Ct.attributes) || void 0 === Dt ? void 0 : Dt.call(Ct, It, {
              status: Jt,
              durationMs: Vt
            }));
          null === (Qt = tt.metrics) || void 0 === Qt || Qt.histogram(Tt, Vt, {
            unit: "ms",
            attributes: ot
          })
        } catch (tt) {
          Vp.error("Failed to record network metric", tt)
        }
      },
      rp = () => {},
      ip = (tt, jt) => zb(null == fj ? void 0 : fj.fetch) ? qV(fj, "fetch", (bt => function() {
        for (var dt = arguments.length, qt = new Array(dt), Kt = 0; Kt < dt; Kt++) qt[Kt] = arguments[Kt];
        const Wt = pp(),
          Dt = bt.apply(this, qt);
        if (!jt()) return Dt;
        try {
          var Qt, Ct, Jt;
          const [bt, dt] = qt, Kt = np(null !== (Qt = null !== (Ct = null == dt ? void 0 : dt.method) && void 0 !== Ct ? Ct : null == bt ? void 0 : bt.method) && void 0 !== Qt ? Qt : "GET", null !== (Jt = null == bt ? void 0 : bt.url) && void 0 !== Jt ? Jt : bt);
          return Dt.then((bt => (op(tt, Kt, null == bt ? void 0 : bt.status, Wt, jt, void 0, !0), bt)), (bt => {
            throw op(tt, Kt, void 0, Wt, jt, bt), bt
          }))
        } catch (tt) {
          return Vp.error("Failed to observe fetch", tt), Dt
        }
      })) : rp,
      Rp = (tt, jt) => {
        var bt;
        const dt = null == fj || null === (bt = fj.XMLHttpRequest) || void 0 === bt ? void 0 : bt.prototype;
        if (!dt) return rp;
        const qt = new WeakMap,
          Kt = qV(dt, "open", (tt => function() {
            for (var jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
            try {
              (() => RC.has(this))() || qt.set(this, np(bt[0], bt[1]))
            } catch (tt) {
              Vp.error("Failed to observe XHR open", tt)
            }
            return tt.apply(this, bt)
          })),
          Wt = qV(dt, "send", (bt => function() {
            let dt;
            try {
              const bt = qt.get(this);
              if (bt && jt()) {
                const qt = pp();
                dt = () => {
                  this.removeEventListener("loadend", dt), op(tt, bt, this.status, qt, jt)
                }, fW(this, "loadend", dt)
              }
            } catch (tt) {
              Vp.error("Failed to observe XHR send", tt)
            }
            try {
              for (var Kt = arguments.length, Wt = new Array(Kt), Dt = 0; Dt < Kt; Dt++) Wt[Dt] = arguments[Dt];
              return bt.apply(this, Wt)
            } catch (tt) {
              throw dt && this.removeEventListener("loadend", dt), tt
            }
          }));
        return () => {
          Kt(), Wt()
        }
      },
      zp = new WeakMap,
      lp = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      Bp = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function Yp(tt) {
      if (tt) return !0 === tt ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== tt.intent,
        model: !1 !== tt.model
      }
    }

    function Np(tt, jt) {
      return {}.hasOwnProperty.call(tt, jt)
    }

    function vp(tt, jt) {
      const bt = Object.create(tt);
      return jt && Object.defineProperty(bt, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: jt
      }), bt
    }

    function Op(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!Nb(tt)) return;
      const dt = tt.trim();
      return dt ? (bt ? function(tt, jt) {
        return function(tt) {
          return tt.length >= 10240 && (HK.test(tt) || function(tt) {
            const jt = mK.exec(tt);
            if (!jt) return !1;
            let bt;
            try {
              bt = decodeURIComponent(tt.slice(jt[0].length))
            } catch (tt) {
              return !1
            }
            return eK.test(bt.replace(/[\r\n]/g, ""))
          }(tt) || sK.test(tt) && cK.test(tt))
        }(tt) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(tt, jt, bt) {
          const dt = 4 * bt.maxStringLength;
          if (tt.length > dt) {
            const qt = jt(tt.slice(0, function(tt, jt) {
              let bt = jt;
              for (; bt > 0 && !hK.test(tt[bt - 1]);) bt--;
              return bt
            }(tt, dt)));
            if (qt.length >= 2 * bt.maxStringLength) return qt + bt.truncationSuffix
          }
          return jt(tt)
        }(tt, (tt => function(tt) {
          return CW(tt, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(tt) {
          let jt = tt.replace(FK, " ");
          return jt = jt.replace(yK, MK), jt = jt.replace(LK, MK), jt = jt.replace(kK, `$1${MK}`), jt = jt.replace(wK, pW), jt = jt.replace(fK, MK), jt = jt.replace(tW, `$1${MK}`), jt = jt.replace(jW, `$1${MK}`), jt
        }(JW(tt)))), jt)
      }(dt, Bp) : dt).slice(0, jt) : void 0
    }

    function Sp(tt) {
      try {
        return lb(tt) && !0 === tt.isError
      } catch (tt) {
        return !1
      }
    }
    const Mp = {
        featureFlags: class extends XV {
          constructor(tt) {
            const jt = new FV(tt.config, tt._shouldDisableFlags());
            super(jt), this.name = RJ, this._instance = tt, this._mutableConfigSource = jt
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(tt, jt) {
            this._mutableConfigSource.update(tt, jt), this._onConfigUpdated()
          }
        }
      },
      Hp = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var tt;
            return !!(null === (tt = this._lazyLoadedSessionRecording) || void 0 === tt ? void 0 : tt.isStarted)
          }
          get status() {
            var tt, jt;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (tt = null === (jt = this._lazyLoadedSessionRecording) || void 0 === jt ? void 0 : jt.status) && void 0 !== tt ? tt : this._recordingStatus
          }
          constructor(tt) {
            if (this._instance = tt, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = JV, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var tt, jt;
                if (!(null == tb ? void 0 : tb.visibilityState) || "visible" === tb.visibilityState) return !0;
                const bt = null == fj || null === (tt = fj.performance) || void 0 === tt || null === (jt = tt.getEntriesByType) || void 0 === jt ? void 0 : jt.call(tt, "visibility-state");
                return !(null == bt ? void 0 : bt.length) || bt.some((tt => "visible" === tt.name))
              })(), this._onVisibilityChange = () => {
                var tt, jt;
                "visible" === (null == tb ? void 0 : tb.visibilityState) && (this._documentWasEverVisible = !0, null === (tt = this._lazyLoadedSessionRecording) || void 0 === tt || null === (jt = tt.setDocumentWasEverVisible) || void 0 === jt || jt.call(tt, !0))
              }, !this._instance.sessionManager) throw pV.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == tb ? void 0 : tb.addEventListener) && fW(tb, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: tt = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var jt;
            this._sessionRecordingDisposed = !0, null == tb || null === (jt = tb.removeEventListener) || void 0 === jt || jt.call(tb, "visibilitychange", this._onVisibilityChange), tt ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var tt;
            const jt = !!(null === (tt = this._instance.get_property("$session_recording_remote_config")) || void 0 === tt ? void 0 : tt.enabled),
              bt = !this._config.disable_session_recording,
              dt = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return fj && jt && bt && !dt
          }
          startIfEnabledOrStop(tt) {
            var jt;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (jt = this._lazyLoadedSessionRecording) || void 0 === jt ? void 0 : jt.isStarted)) return;
            const bt = !Yb(Object.assign) && !Yb(Array.from);
            this._isRecordingEnabled && bt ? (this._lazyLoadAndStart(tt), pV.info("starting")) : (this._recordingStatus = JV, this.stopRecording())
          }
          _lazyLoadAndStart(tt) {
            var jt, bt;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = VV), (null == ab || null === (jt = ab.__PosthogExtensions__) || void 0 === jt || null === (jt = jt.rrweb) || void 0 === jt ? void 0 : jt.record) && (null === (bt = ab.__PosthogExtensions__) || void 0 === bt ? void 0 : bt.initSessionRecording)) this._onScriptLoaded(tt);
              else {
                var dt, qt;
                const jt = this._instance.sessionManager;
                null === (dt = ab.__PosthogExtensions__) || void 0 === dt || null === (qt = dt.loadExternalDependency) || void 0 === qt || qt.call(dt, this._instance, this._scriptName, (bt => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === jt) return bt ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), pV.error("could not load recorder", bt)) : void this._onScriptLoaded(tt);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var tt, jt;
            null === (tt = this._persistFlagsOnSessionListener) || void 0 === tt || tt.call(this), this._persistFlagsOnSessionListener = void 0, null === (jt = this._lazyLoadedSessionRecording) || void 0 === jt || jt.stop()
          }
          _discardRecording() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var jt, bt;
            null === (jt = this._persistFlagsOnSessionListener) || void 0 === jt || jt.call(this), this._persistFlagsOnSessionListener = void 0, null === (bt = this._lazyLoadedSessionRecording) || void 0 === bt || bt.discard({
              discardProducerEvents: tt
            })
          }
          _resetSampling() {
            var tt, jt;
            null === (tt = this._persistence) || void 0 === tt || tt.unregister("$session_is_sampled"), null === (jt = this._persistence) || void 0 === jt || jt.unregister("$replay_sample_rate")
          }
          _validateSampleRate(tt, jt) {
            if (Sb(tt)) return null;
            const bt = Mb(tt) ? tt : parseFloat(tt);
            return "number" != typeof(dt = bt) || !Number.isFinite(dt) || 0 > dt || dt > 1 ? (pV.warn(`${jt} must be between 0 and 1. Ignoring invalid value:`, tt), null) : bt;
            var dt
          }
          _persistRemoteConfig(tt) {
            if (this._persistence) {
              var jt, bt;
              const dt = this._persistence,
                qt = () => {
                  var jt;
                  const bt = !1 === tt.sessionRecording ? void 0 : tt.sessionRecording,
                    qt = this._validateSampleRate(null === (jt = this._config.session_recording) || void 0 === jt ? void 0 : jt.sampleRate, "session_recording.sampleRate"),
                    Kt = this._validateSampleRate(null == bt ? void 0 : bt.sampleRate, "remote config sampleRate"),
                    Wt = null != qt ? qt : Kt;
                  Sb(Wt) && this._resetSampling();
                  const Dt = null == bt ? void 0 : bt.minimumDurationMilliseconds;
                  dt.register({
                    [Et]: zq(zq({
                      cache_timestamp: Date.now(),
                      enabled: !!bt
                    }, bt), {}, {
                      networkPayloadCapture: zq({
                        capturePerformance: tt.capturePerformance
                      }, null == bt ? void 0 : bt.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == bt ? void 0 : bt.recordCanvas,
                        fps: null == bt ? void 0 : bt.canvasFps,
                        quality: null == bt ? void 0 : bt.canvasQuality
                      },
                      sampleRate: Wt,
                      minimumDurationMilliseconds: Yb(Dt) ? null : Dt,
                      endpoint: null == bt ? void 0 : bt.endpoint,
                      triggerMatchType: null == bt ? void 0 : bt.triggerMatchType,
                      masking: null == bt ? void 0 : bt.masking,
                      urlTriggers: null == bt ? void 0 : bt.urlTriggers,
                      version: null == bt ? void 0 : bt.version,
                      triggerGroups: null == bt ? void 0 : bt.triggerGroups
                    })
                  })
                };
              qt(), null === (jt = this._persistFlagsOnSessionListener) || void 0 === jt || jt.call(this), this._persistFlagsOnSessionListener = null === (bt = this._instance.sessionManager) || void 0 === bt ? void 0 : bt.onSessionId(qt)
            }
          }
          onRemoteConfig(tt) {
            const jt = tt.ok ? tt.config : void 0;
            return jt && "sessionRecording" in jt ? !1 === jt.sessionRecording ? (this._persistRemoteConfig(jt), void this._discardRecording()) : (this._persistRemoteConfig(jt), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [cj]: !0
            }), pV.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(tt) {
            let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var bt;
            (null === (bt = this._lazyLoadedSessionRecording) || void 0 === bt ? void 0 : bt.log) ? this._lazyLoadedSessionRecording.log(tt, jt): pV.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var tt, jt;
            const bt = null === (tt = this._instance) || void 0 === tt || null === (tt = tt.persistence) || void 0 === tt ? void 0 : tt.get_property(Et);
            return (null == bt || null === (jt = bt.scriptConfig) || void 0 === jt ? void 0 : jt.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const tt = this._instance.get_property(Et);
            if (!tt) return !1;
            let jt;
            try {
              jt = "object" == typeof tt ? tt : JSON.parse(tt)
            } catch (tt) {
              return pV.warn("persisted remote config for session recording is invalid and will be ignored", tt), !1
            }
            return !Sb(jt.cache_timestamp) && 36e5 >= Date.now() - jt.cache_timestamp
          }
          _onScriptLoaded(tt) {
            var jt, bt, dt;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (jt = ab.__PosthogExtensions__) || void 0 === jt ? void 0 : jt.initSessionRecording)) return pV.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [Hj]: !0
              });
              var qt;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (qt = ab.__PosthogExtensions__) || void 0 === qt ? void 0 : qt.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", pV.info("persisted remote config is stale, requesting fresh config before starting"), void new ZQ(this._instance).load()
              }
              this._recordingStatus = VV, null === (bt = (dt = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === bt || bt.call(dt, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(tt)
            } else this._recordingStatus = JV
          }
          onRRwebEmit(tt) {
            var jt, bt;
            null === (jt = this._lazyLoadedSessionRecording) || void 0 === jt || null === (bt = jt.onRRwebEmit) || void 0 === bt || bt.call(jt, tt)
          }
          overrideLinkedFlag() {
            var tt, jt;
            this._lazyLoadedSessionRecording || null === (jt = this._persistence) || void 0 === jt || jt.register({
              $replay_override_linked_flag: !0
            }), null === (tt = this._lazyLoadedSessionRecording) || void 0 === tt || tt.overrideLinkedFlag()
          }
          overrideSampling() {
            var tt, jt;
            this._lazyLoadedSessionRecording || null === (jt = this._persistence) || void 0 === jt || jt.register({
              $replay_override_sampling: !0
            }), null === (tt = this._lazyLoadedSessionRecording) || void 0 === tt || tt.overrideSampling()
          }
          overrideTrigger(tt) {
            var jt, bt;
            this._lazyLoadedSessionRecording || null === (bt = this._persistence) || void 0 === bt || bt.register({
              ["url" === tt ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (jt = this._lazyLoadedSessionRecording) || void 0 === jt || jt.overrideTrigger(tt)
          }
          get sdkDebugProperties() {
            var tt;
            const jt = {};
            for (const dt of IV) {
              var bt;
              const tt = null === (bt = this._instance.sessionPersistence) || void 0 === bt ? void 0 : bt.get_property(dt);
              Yb(tt) || (jt[dt] = tt)
            }
            return zq(zq({}, jt), (null === (tt = this._lazyLoadedSessionRecording) || void 0 === tt ? void 0 : tt.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(tt, jt) {
            var bt;
            return !!(null === (bt = this._lazyLoadedSessionRecording) || void 0 === bt ? void 0 : bt.tryAddCustomEvent(tt, jt))
          }
          flushBeforeIdentityReset() {
            var tt, jt;
            null === (tt = this._lazyLoadedSessionRecording) || void 0 === tt || null === (jt = tt.flushBeforeIdentityReset) || void 0 === jt || jt.call(tt)
          }
        }
      },
      cp = {
        autocapture: class extends AJ {
          constructor(tt) {
            super(new tV(tt)), this.instance = tt
          }
        },
        historyAutocapture: class {
          constructor(tt) {
            this._isFlushingPageview = !1, this._instance = tt, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const tt = this._getCaptureOptions();
            return !!(tt.path || tt.search || this._shouldCaptureHashChanges(tt))
          }
          startIfEnabled() {
            this.isEnabled && (hW.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, hW.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            fj && fj.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(tt) {
            var jt;
            if (!fj || (null === (jt = fj.history[tt]) || void 0 === jt ? void 0 : jt.__posthog_wrapped__)) return;
            const bt = this;
            qV(fj.history, tt, (jt => function(dt, qt, Kt) {
              var Wt;
              bt._isUrlChanging(Kt) && bt._flushPendingPageview(), jt.call(this, dt, qt, Kt), bt._capturePageview(tt, !bt._isFlushingPageview && "popstate" !== (null == fj || null === (Wt = fj.event) || void 0 === Wt ? void 0 : Wt.type))
            }))
          }
          _getCurrentLocation() {
            const tt = null == fj ? void 0 : fj.location;
            if (null == tt ? void 0 : tt.pathname) return {
              pathname: tt.pathname,
              search: tt.search,
              hash: tt.hash
            }
          }
          _getCaptureOptions() {
            const tt = this._instance.config.capture_pageview;
            return "history_change" === tt ? {
              path: !0
            } : lb(tt) ? tt : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(tt) {
            const jt = this._getCaptureOptions(),
              bt = this._lastLocation;
            return !(!bt || !(jt.path && tt.pathname !== bt.pathname || jt.search && tt.search !== bt.search || this._shouldCaptureHashChanges(jt) && tt.hash !== bt.hash))
          }
          _capturePageview(tt) {
            let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              jt || this._flushPendingPageview();
              const bt = this._getCurrentLocation();
              if (!bt) return;
              if (this._hasLocationChanged(bt)) {
                const bt = () => this._instance.capture(Fj, {
                  navigation_type: tt
                });
                jt ? (this._pendingPageview = bt, Promise.resolve().then((() => this._flushPendingPageview()))) : bt()
              }
              this._lastLocation = bt
            } catch (jt) {
              hW.error(`Error capturing ${tt} pageview`, jt)
            }
          }
          _isUrlChanging(tt) {
            var jt, bt;
            return !(Sb(tt) || !fj) && (null === (jt = Za(String(tt))) || void 0 === jt ? void 0 : jt.href) !== (null === (bt = fj.location) || void 0 === bt ? void 0 : bt.href)
          }
          _flushPendingPageview() {
            const tt = this._pendingPageview;
            if (tt) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                tt()
              } catch (tt) {
                hW.error("Error capturing deferred pageview", tt)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const tt = () => {
              this._capturePageview("popstate")
            };
            fW(fj, "popstate", tt), this._popstateListener = () => {
              fj && fj.removeEventListener("popstate", tt)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const tt = () => {
              this._capturePageview("hashchange")
            };
            fW(fj, "hashchange", tt), this._hashchangeListener = () => {
              fj && fj.removeEventListener("hashchange", tt)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(tt) {
            var jt;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = tt, this._enabledServerSide = !!(null === (jt = this.instance.persistence) || void 0 === jt ? void 0 : jt.props[Ut]), this.rageclicks = new yJ(tt.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let tt = 5e3;
            return lb(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (tt = this._config.capture_heatmaps.flush_interval_milliseconds), tt
          }
          get isEnabled() {
            return Sb(this._config.capture_heatmaps) ? Sb(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              TV.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var tt;
              clearInterval(null !== (tt = this._flushInterval) && void 0 !== tt ? tt : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(tt) {
            if (!tt.ok) return;
            const jt = tt.config;
            if (!("heatmaps" in jt)) return;
            const bt = !!jt.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [Ut]: bt
            }), this._enabledServerSide = bt, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const tt = this._buffer;
            return this._buffer = void 0, tt
          }
          _onDeadClick(tt) {
            nV(tt.originalEvent) && this._onClick(tt.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == tb ? void 0 : tb.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            fj && tb && (this._flushHandler = this._flush.bind(this), fW(fj, Ej, this._flushHandler), this._onClickHandler = tt => this._onClick(tt || (null == fj ? void 0 : fj.event)), fW(tb, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = tt => this._onMouseMove(tt || (null == fj ? void 0 : fj.event)), fW(tb, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new Ba(this.instance, za, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), fW(tb, lt, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var tt;
            fj && tb && (this._flushHandler && fj.removeEventListener(Ej, this._flushHandler), this._onClickHandler && tb.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && tb.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && tb.removeEventListener(lt, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (tt = this._deadClicksCapture) || void 0 === tt || tt.stop(), this._initialized = !1)
          }
          _getProperties(tt, jt) {
            const bt = this.instance.scrollManager.scrollY(),
              dt = this.instance.scrollManager.scrollX(),
              qt = this.instance.scrollManager.scrollElement(),
              Kt = function(tt, jt, bt) {
                let dt = tt;
                for (; dt && HD(dt) && !cD(dt, "body");) {
                  if (dt === bt) return !1;
                  let Dt;
                  try {
                    var qt, Kt, Wt;
                    Dt = null === (qt = null !== (Kt = null === (Wt = dt.ownerDocument) || void 0 === Wt ? void 0 : Wt.defaultView) && void 0 !== Kt ? Kt : fj) || void 0 === qt ? void 0 : qt.getComputedStyle(dt).position
                  } catch (tt) {
                    return !1
                  }
                  if (pb(jt, Dt)) return !0;
                  dt = XD(dt)
                }
                return !1
              }(ZD(tt), ["fixed", "sticky"], qt);
            return {
              x: tt.clientX + (Kt ? 0 : dt),
              y: tt.clientY + (Kt ? 0 : bt),
              target_fixed: Kt,
              type: jt
            }
          }
          _onClick(tt) {
            let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var bt;
            if (MD(tt.target) || !nV(tt)) return;
            const dt = this._getProperties(tt, jt);
            (null === (bt = this.rageclicks) || void 0 === bt ? void 0 : bt.isRageClick(tt.clientX, tt.clientY, (new Date).getTime())) && da(ZD(tt), this.instance.config.rageclick) && this._capture(zq(zq({}, dt), {}, {
              type: "rageclick"
            })), this._capture(dt)
          }
          _onMouseMove(tt) {
            !MD(tt.target) && nV(tt) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(tt, "mousemove"))
            }), 500))
          }
          _capture(tt) {
            if (!fj) return;
            const jt = this._config.disable_capture_url_hashes ? pq(fj.location.href) : fj.location.href,
              bt = this._config.custom_personal_data_properties,
              dt = this._config.mask_personal_data_properties ? [...Xa, ...bt || []] : [],
              qt = ua(jt, dt, Fa);
            this._buffer = this._buffer || {}, this._buffer[qt] || (this._buffer[qt] = []), this._buffer[qt].push(tt)
          }
          _flush() {
            this._buffer && !Bb(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: Ba,
        webVitalsAutocapture: class {
          constructor(tt) {
            var jt;
            this._instance = tt, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", zq({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((tt, jt) => zq(zq({}, tt), {}, {
                [`$web_vitals_${jt.name}_event`]: zq({}, jt),
                [`$web_vitals_${jt.name}_value`]: jt.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = tt => {
              var jt;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, Sb(null == tt ? void 0 : tt.name) || Sb(null == tt ? void 0 : tt.value)) return void WV.error("Invalid metric received", tt);
              const bt = "string" == typeof tt.navigationURL ? tt.navigationURL : void 0,
                dt = this._maskedURL(bt);
              if (Yb(dt)) return;
              const qt = Mb(tt.navigationId) || "string" == typeof tt.navigationId ? `navigation:${tt.navigationId}` : `url:${dt}`;
              if (this._maxAllowedValue && tt.value >= this._maxAllowedValue) return void WV.error("Ignoring metric with value >= " + this._maxAllowedValue, tt);
              this._buffer.navigationKey !== qt && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), Yb(this._buffer.navigationKey) && (this._buffer.navigationKey = qt, this._buffer.url = dt), this._buffer.firstMetricTimestamp = Yb(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const Kt = null === (jt = this._instance.sessionManager) || void 0 === jt ? void 0 : jt.checkAndGetSessionAndWindowId(!0),
                Wt = zq(zq(zq({}, tt), bt ? {
                  navigationURL: dt
                } : {}), {}, {
                  $current_url: dt,
                  timestamp: Date.now()
                });
              if (delete Wt.entries, lb(tt.attribution) && this.attributionMetrics.indexOf(tt.name) > -1) {
                const jt = {};
                for (const bt of CV) {
                  const dt = "url" === bt && "string" == typeof tt.attribution[bt] ? this._maskedURL(tt.attribution[bt]) : tt.attribution[bt];
                  Yb(dt) || (jt[bt] = dt)
                }
                Wt.attribution = jt
              } else delete Wt.attribution;
              Yb(Kt) || (Wt.$session_id = Kt.sessionId, Wt.$window_id = Kt.windowId), this._buffer.metrics.push(Wt), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let tt, jt, bt, dt, qt = !1;
              const Kt = ab.__PosthogExtensions__,
                Wt = null == Kt ? void 0 : Kt.postHogWebVitalsCallbacksByFlavor,
                Dt = (null == Wt ? void 0 : Wt[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && Yb(Wt) ? null == Kt ? void 0 : Kt.postHogWebVitalsCallbacks : void 0);
              if (!Yb(Dt)) {
                const Kt = Dt.withoutAttribution,
                  Wt = this.attributionMetrics;
                qt = !Yb(Kt), tt = Wt.indexOf("LCP") > -1 ? Dt.onLCP : (null == Kt ? void 0 : Kt.onLCP) || Dt.onLCP, jt = Wt.indexOf("CLS") > -1 ? Dt.onCLS : (null == Kt ? void 0 : Kt.onCLS) || Dt.onCLS, bt = Wt.indexOf("FCP") > -1 ? Dt.onFCP : (null == Kt ? void 0 : Kt.onFCP) || Dt.onFCP, dt = Wt.indexOf("INP") > -1 ? Dt.onINP : (null == Kt ? void 0 : Kt.onINP) || Dt.onINP
              }
              if (!(tt && jt && bt && dt)) return void WV.error("web vitals callbacks not loaded - not starting");
              const Qt = {
                  reportSoftNavs: this.useSoftNavs
                },
                Ct = qt && this.attributionMetrics.indexOf("INP") > -1 ? zq(zq({}, Qt), {}, {
                  includeProcessedEventEntries: !1
                }) : Qt;
              this.allowedMetrics.indexOf("LCP") > -1 && tt(this._addToBuffer.bind(this), Qt), this.allowedMetrics.indexOf("CLS") > -1 && jt(this._addToBuffer.bind(this), Qt), this.allowedMetrics.indexOf("FCP") > -1 && bt(this._addToBuffer.bind(this), Qt), this.allowedMetrics.indexOf("INP") > -1 && dt(this._addToBuffer.bind(this), Ct), this._initialized = !0
            }, this._enabledServerSide = !!(null === (jt = this._instance.persistence) || void 0 === jt ? void 0 : jt.props[Zt]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var tt, jt;
            const bt = lb(this._perfConfig) ? null === (tt = this._perfConfig) || void 0 === tt ? void 0 : tt.web_vitals_allowed_metrics : void 0;
            return Sb(bt) ? (null === (jt = this._instance.persistence) || void 0 === jt ? void 0 : jt.props.$web_vitals_allowed_metrics) || aV : bt
          }
          get flushToCaptureTimeoutMs() {
            return (lb(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const tt = lb(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return cb(tt) ? tt ? aV : [] : Rb(tt) ? tt : QV
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const tt = lb(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != tt && tt
          }
          get _maxAllowedValue() {
            const tt = lb(this._perfConfig) && Mb(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : DV;
            return tt > 0 && 6e4 >= tt ? DV : tt
          }
          get isEnabled() {
            const tt = null == jb ? void 0 : jb.protocol;
            if ("http:" !== tt && "https:" !== tt) return WV.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const jt = lb(this._perfConfig) ? this._perfConfig.web_vitals : cb(this._perfConfig) ? this._perfConfig : void 0;
            return cb(jt) ? jt : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (WV.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(tt) {
            if (!tt.ok) return;
            const jt = tt.config;
            if (!("capturePerformance" in jt)) return;
            const bt = lb(jt.capturePerformance) && !!jt.capturePerformance.web_vitals,
              dt = lb(jt.capturePerformance) ? jt.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [Zt]: bt
            }), this._instance.persistence.register({
              [Xt]: dt
            })), this._enabledServerSide = bt, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(tt) {
            var jt;
            const bt = ab.__PosthogExtensions__,
              dt = this._callbackFlavor,
              qt = null == bt ? void 0 : bt.postHogWebVitalsCallbacksByFlavor;
            (null == qt ? void 0 : qt[dt]) || "web-vitals" === dt && Yb(qt) && (null == bt ? void 0 : bt.postHogWebVitalsCallbacks) ? tt() : null == bt || null === (jt = bt.loadExternalDependency) || void 0 === jt || jt.call(bt, this._instance, dt, (jt => {
              jt ? WV.error("failed to load script", jt) : tt()
            }))
          }
          _maskedURL(tt) {
            const jt = tt || (null == fj ? void 0 : fj.location.href);
            if (!jt) return void WV.error("Could not determine current URL");
            const bt = this._instance.config.disable_capture_url_hashes ? pq(jt) : jt,
              dt = this._instance.config.custom_personal_data_properties,
              qt = this._instance.config.mask_personal_data_properties ? [...Xa, ...dt || []] : [];
            return ua(bt, qt, Fa)
          }
        }
      },
      sp = {
        exceptionObserver: class {
          constructor(tt) {
            var jt;
            this._startCapturing = () => {
              var tt;
              if (!fj || !this.isEnabled || !(null === (tt = ab.__PosthogExtensions__) || void 0 === tt ? void 0 : tt.errorWrappingFunctions)) return;
              const jt = ab.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                bt = ab.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                dt = ab.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = jt(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = bt(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = dt(this.captureException.bind(this)))
              } catch (tt) {
                jV.error("failed to start", tt), this._stopCapturing()
              }
            }, this._instance = tt, this._remoteEnabled = !!(null === (jt = this._instance.persistence) || void 0 === jt ? void 0 : jt.props[Gt]), this._rateLimiter = new kb(zq(zq({}, function() {
              let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var jt, bt, dt, qt;
              return {
                refillRate: null !== (jt = null !== (bt = tt.exceptionRateLimiterRefillRate) && void 0 !== bt ? bt : tt.__exceptionRateLimiterRefillRate) && void 0 !== jt ? jt : 1,
                bucketSize: null !== (dt = null !== (qt = tt.exceptionRateLimiterBucketSize) && void 0 !== qt ? qt : tt.__exceptionRateLimiterBucketSize) && void 0 !== dt ? dt : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: jV
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const tt = this._instance.config.capture_exceptions;
            let jt = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return lb(tt) ? jt = zq(zq({}, jt), tt) : (Yb(tt) ? this._remoteEnabled : tt) && (jt = zq(zq({}, jt), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), jt
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (jV.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(tt) {
            var jt, bt, dt;
            (null === (jt = ab.__PosthogExtensions__) || void 0 === jt ? void 0 : jt.errorWrappingFunctions) ? tt(): null === (bt = ab.__PosthogExtensions__) || void 0 === bt || null === (dt = bt.loadExternalDependency) || void 0 === dt || dt.call(bt, this._instance, "exception-autocapture", (jt => {
              if (jt) return jV.error("failed to load script", jt);
              tt()
            }))
          }
          _stopCapturing() {
            var tt, jt, bt;
            null === (tt = this._unwrapOnError) || void 0 === tt || tt.call(this), this._unwrapOnError = void 0, null === (jt = this._unwrapUnhandledRejection) || void 0 === jt || jt.call(this), this._unwrapUnhandledRejection = void 0, null === (bt = this._unwrapConsoleError) || void 0 === bt || bt.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(tt) {
            if (!tt.ok) return;
            const jt = tt.config;
            "autocaptureExceptions" in jt && (this._remoteEnabled = !!jt.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [Gt]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(tt) {
            try {
              var jt, bt, dt;
              const qt = null !== (jt = null == tt || null === (bt = tt.$exception_list) || void 0 === bt || null === (bt = bt[0]) || void 0 === bt ? void 0 : bt.type) && void 0 !== jt ? jt : "Exception";
              if (this._rateLimiter.consumeRateLimit(qt)) return void jV.info("Skipping exception capture because of client rate limiting.", {
                exception: qt
              });
              null === (dt = this._instance.exceptions) || void 0 === dt || dt.sendExceptionEvent(tt)
            } catch (tt) {}
          }
        },
        exceptions: class {
          constructor(tt) {
            var jt, bt;
            this._suppressionRules = [], this._errorPropertiesBuilder = new Sq([new fq, new DK, new Aq, new wq, new KK, new qK, new jK, new WK], function(tt) {
              for (var jt = arguments.length, bt = new Array(jt > 1 ? jt - 1 : 0), dt = 1; dt < jt; dt++) bt[dt - 1] = arguments[dt];
              return function(jt) {
                let dt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const qt = [],
                  Kt = jt.split("\n"),
                  Wt = Math.min(Kt.length, dt + 1e3),
                  Dt = [];
                for (let Jt = dt; Wt > Jt; Jt++) {
                  const jt = Kt[Jt];
                  if (jt.length > 1024) continue;
                  const dt = uq.test(jt) ? jt.replace(uq, "$1") : jt;
                  if (!dt.match(/\S*Error: /)) {
                    for (const jt of bt) {
                      const bt = jt(dt, tt);
                      if (bt) {
                        qt.push(bt);
                        const tt = Xq(qt);
                        if (tt) {
                          for (let jt = Dt.length - 1; jt >= 0; jt--) {
                            const bt = Dt[jt];
                            if (tt.start >= bt.start + bt.length) break;
                            Dt.pop()
                          }
                          Dt.push(tt)
                        }
                        break
                      }
                    }
                    if (Lq(qt, Dt) >= 50) break
                  }
                }
                const Qt = [...Dt].sort(((tt, jt) => jt.start - tt.start)),
                  Ct = Qt[Qt.length - 1];
                if (Ct) {
                  const tt = Fq(qt, Ct);
                  qt.splice(Ct.start - tt, tt);
                  for (const jt of Qt) jt.start -= tt
                }
                for (const tt of Qt) Eq(qt, tt);
                return Dt.some((tt => 0 === tt.start && qt.length === tt.length)) && function(tt) {
                    const jt = tt.map((tt => `${tt.function}|${tt.filename}|${tt.lineno}|${tt.colno}|${tt.module}`));
                    let bt = 0;
                    for (let dt = 1; jt.length > dt; dt++) kq(jt, dt, bt) && (bt = dt);
                    tt.push(...tt.splice(0, bt))
                  }(qt),
                  function(tt) {
                    if (!tt.length) return [];
                    const jt = Array.from(tt);
                    return jt.reverse(), jt.slice(0, 50).map((tt => {
                      return zq(zq({}, tt), {}, {
                        filename: tt.filename || (bt = jt, bt[bt.length - 1] || {}).filename,
                        function: tt.function || "?"
                      });
                      var bt
                    }))
                  }(qt)
              }
            }("web:javascript", xq, Pq)), this._instance = tt, this._suppressionRules = null !== (jt = null === (bt = this._instance.persistence) || void 0 === bt ? void 0 : bt.get_property("$error_tracking_suppression_rules")) && void 0 !== jt ? jt : [], this._exceptionStepsConfig = VK(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new pK(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = VK(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(tt) {
            var jt, bt, dt;
            if (!tt.ok) return;
            const qt = tt.config;
            if (!("errorTracking" in qt)) return;
            const Kt = null !== (jt = null === (bt = qt.errorTracking) || void 0 === bt ? void 0 : bt.suppressionRules) && void 0 !== jt ? jt : [],
              Wt = null === (dt = qt.errorTracking) || void 0 === dt ? void 0 : dt.captureExtensionExceptions;
            this._suppressionRules = Kt, this._instance.persistence && this._instance.persistence.register({
              [xt]: this._suppressionRules,
              [ht]: Wt
            })
          }
          get _captureExtensionExceptions() {
            var tt;
            const jt = !!this._instance.get_property(ht),
              bt = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (tt = null != bt ? bt : jt) && void 0 !== tt && tt
          }
          buildProperties(tt, jt) {
            return this._errorPropertiesBuilder.buildFromUnknown(tt, {
              syntheticException: null == jt ? void 0 : jt.syntheticException,
              mechanism: {
                handled: null == jt ? void 0 : jt.handled
              }
            })
          }
          addExceptionStep(tt, jt) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!Nb(tt) || 0 === tt.trim().length) return void LV.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: bt,
                droppedKeys: dt
              } = function(tt) {
                if (!tt) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const jt = [];
                return {
                  sanitizedProperties: Object.keys(tt).reduce(((bt, dt) => CK.has(dt) ? (jt.push(dt), bt) : (bt[dt] = tt[dt], bt)), {}),
                  droppedKeys: jt
                }
              }(this._coerceExceptionStepProperties(jt));
              dt.length > 0 && LV.warn("Ignoring reserved exception step fields", {
                droppedKeys: dt
              }), this._exceptionStepsBuffer.add(zq({
                [aK]: tt,
                [QK]: (new Date).toISOString()
              }, bt))
            } catch (tt) {
              LV.error("Failed to add exception step. Ignoring breadcrumb.", tt)
            }
          }
          sendExceptionEvent(tt) {
            try {
              const jt = tt.$exception_list;
              if (this._isExceptionList(jt)) {
                if (this._matchesSuppressionRule(jt)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void LV.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(jt)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void LV.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(jt)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void LV.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(jt)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void LV.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const bt = this._exceptionStepsConfig.enabled && Sb(tt.$exception_steps) ? this._addBufferedExceptionSteps(tt) : tt,
                dt = function() {
                  if ("u" > typeof process) {
                    var tt;
                    const jt = null === (tt = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === tt ? void 0 : tt.trim();
                    if (jt) return jt
                  }
                  const jt = globalThis._posthogReleaseId;
                  return "string" == typeof jt && jt.length > 0 ? jt : void 0
                }();
              dt && (bt.$release_id = dt);
              try {
                const tt = this._instance.capture("$exception", bt, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return tt && this._exceptionStepsBuffer.clear(), tt
              } catch (tt) {
                return yV(tt) || LV.error("Failed to capture exception event. Dropping this exception.", tt), void this._exceptionStepsBuffer.clear()
              }
            } catch (tt) {
              return void(yV(tt) || LV.error("Failed to process exception event. Ignoring this exception.", tt))
            }
          }
          _addBufferedExceptionSteps(tt) {
            try {
              const jt = this._exceptionStepsBuffer.getAttachable();
              return 0 === jt.length ? tt : zq(zq({}, tt), {}, {
                $exception_steps: jt
              })
            } catch (qt) {
              return LV.error("Failed to read buffered exception steps. Capturing exception without steps.", qt), tt
            }
          }
          _addDroppedExceptionStep(tt) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [aK]: tt,
              [QK]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(tt) {
            return lb(tt) ? zq({}, tt) : {}
          }
          _getExceptionStepsConfig() {
            var tt, jt;
            return null !== (tt = null === (jt = this._instance.config.error_tracking) || void 0 === jt ? void 0 : jt.exception_steps) && void 0 !== tt ? tt : {}
          }
          _matchesSuppressionRule(tt) {
            if (0 === tt.length) return !1;
            try {
              const jt = tt.reduce(((tt, jt) => {
                let {
                  type: bt,
                  value: dt
                } = jt;
                return Nb(bt) && bt.length > 0 && tt.$exception_types.push(bt), Nb(dt) && dt.length > 0 && tt.$exception_values.push(dt), tt
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((tt => {
                const bt = tt.values.map((tt => {
                  const bt = qJ[tt.operator],
                    dt = jt[tt.key];
                  if (!bt || !dt) return !1;
                  const qt = Rb(tt.value) ? tt.value : [tt.value];
                  return qt.length > 0 && bt(qt, dt)
                }));
                return "OR" === tt.type ? bt.some(Boolean) : bt.every(Boolean)
              }))
            } catch (tt) {
              return LV.warn("Failed to evaluate suppression rules. Capturing the exception.", tt), !1
            }
          }
          _isExtensionException(tt) {
            const jt = tt.flatMap((tt => {
                var jt, bt;
                return null !== (jt = null === (bt = tt.stacktrace) || void 0 === bt ? void 0 : bt.frames) && void 0 !== jt ? jt : []
              })),
              bt = jt.filter((tt => {
                let {
                  filename: jt
                } = tt;
                return !!jt && wV.some((tt => jt.startsWith(tt)))
              }));
            return 0 !== bt.length && (!bt.every((tt => {
              let {
                filename: jt
              } = tt;
              return !!jt && jt.startsWith(kV)
            })) || tt.some((tt => {
              let {
                type: jt,
                value: bt
              } = tt;
              return "NoResponse" === jt || Nb(bt) && fV.some((tt => {
                let {
                  value: jt,
                  exact: dt
                } = tt;
                return dt ? bt === jt : bt.includes(jt)
              }))
            })) && !jt.some((tt => {
              let {
                in_app: jt,
                filename: bt
              } = tt;
              return jt && !(null == bt ? void 0 : bt.startsWith(kV))
            })))
          }
          _isInjectedBrowserScriptException(tt) {
            return tt.some((tt => {
              let {
                value: jt
              } = tt;
              return Nb(jt) && AV.some((tt => jt.includes(tt)))
            }))
          }
          _isPostHogException(tt) {
            if (tt.length > 0) {
              var jt, bt, dt, qt;
              const Kt = null !== (jt = null === (bt = tt[0].stacktrace) || void 0 === bt ? void 0 : bt.frames) && void 0 !== jt ? jt : [],
                Wt = Kt[Kt.length - 1];
              return null !== (dt = null == Wt || null === (qt = Wt.filename) || void 0 === qt ? void 0 : qt.includes("posthog.com/static")) && void 0 !== dt && dt
            }
            return !1
          }
          _isExceptionList(tt) {
            return !Sb(tt) && Rb(tt)
          }
        }
      },
      mp = zq({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(tt) {
            this._productTourManager = null, this._cachedTours = null, this._instance = tt
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(tt) {
            if (!tt.ok) return;
            const jt = tt.config;
            if ("productTours" in jt) {
              var bt, dt;
              if (this._persistence && this._persistence.register({
                  [ut]: !!jt.productTours
                }), !rV(this._instance)) return !this._productTourManager && Sb(null === (bt = this._persistence) || void 0 === bt ? void 0 : bt.props.ph_product_tours) || oV.info("product tours disabled; stopping and clearing cached tours"), null === (dt = this._productTourManager) || void 0 === dt || dt.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && rV(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(tt) {
            var jt, bt, dt;
            (null === (jt = ab.__PosthogExtensions__) || void 0 === jt ? void 0 : jt.generateProductTours) ? tt(): null === (bt = ab.__PosthogExtensions__) || void 0 === bt || null === (dt = bt.loadExternalDependency) || void 0 === dt || dt.call(bt, this._instance, "product-tours", (jt => {
              jt ? oV.error("Could not load product tours script", jt) : tt()
            }))
          }
          _startProductTours() {
            var tt;
            !this._productTourManager && (null === (tt = ab.__PosthogExtensions__) || void 0 === tt ? void 0 : tt.generateProductTours) && (this._productTourManager = ab.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(tt) {
            let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (Rb(this._cachedTours) && !jt) return void tt(this._cachedTours, {
              isLoaded: !0
            });
            const bt = this._persistence;
            if (bt) {
              const dt = bt.props[Vj];
              if (Rb(dt) && !jt) return this._cachedTours = dt, void tt(dt, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: jt => {
                if (!rV(this._instance)) return void tt([], {
                  isLoaded: !0
                });
                const dt = jt.statusCode;
                if (200 !== dt || !jt.json) {
                  const bt = `Product Tours API could not be loaded, status: ${dt}`;
                  return 0 === dt ? jt.error || oV.warn(bt) : oV.error(bt), void tt([], {
                    isLoaded: !1,
                    error: bt
                  })
                }
                const qt = Rb(jt.json.product_tours) ? jt.json.product_tours : [];
                this._cachedTours = qt, bt && bt.register({
                  [Vj]: qt
                }), tt(qt, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(tt) {
            Sb(this._productTourManager) ? tt([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(tt)
          }
          showProductTour(tt) {
            var jt;
            null === (jt = this._productTourManager) || void 0 === jt || jt.showTourById(tt)
          }
          previewTour(tt) {
            this._productTourManager ? this._productTourManager.previewTour(tt) : this._loadScript((() => {
              var jt;
              this._startProductTours(), null === (jt = this._productTourManager) || void 0 === jt || jt.previewTour(tt)
            }))
          }
          dismissProductTour() {
            var tt;
            null === (tt = this._productTourManager) || void 0 === tt || tt.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var tt;
            null === (tt = this._productTourManager) || void 0 === tt || tt.nextStep()
          }
          previousStep() {
            var tt;
            null === (tt = this._productTourManager) || void 0 === tt || tt.previousStep()
          }
          clearCache() {
            var tt;
            this._cachedTours = null, null === (tt = this._persistence) || void 0 === tt || tt.unregister("ph_product_tours")
          }
          resetTour(tt) {
            var jt;
            null === (jt = this._productTourManager) || void 0 === jt || jt.resetTour(tt)
          }
          resetAllTours() {
            var tt;
            null === (tt = this._productTourManager) || void 0 === tt || tt.resetAllTours()
          }
          cancelPendingTour(tt) {
            var jt;
            null === (jt = this._productTourManager) || void 0 === jt || jt.cancelPendingTour(tt)
          }
        }
      }, Mp),
      ep = {
        siteApps: class {
          constructor(tt) {
            this._instance = tt, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(tt, jt) {
            if (!jt) return;
            const bt = this.globalsForEvent(jt);
            this._bufferedInvocations.push(bt), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var tt;
            return null === (tt = ab._POSTHOG_REMOTE_CONFIG) || void 0 === tt || null === (tt = tt[this._instance.config.token]) || void 0 === tt ? void 0 : tt.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const tt = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                tt(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(tt) {
            var jt, bt, dt, qt, Kt, Wt, Dt;
            if (!tt) throw new Error("Event payload is required");
            const Qt = {},
              Ct = this._instance.get_property("$groups") || [],
              Jt = this._instance.get_property("$stored_group_properties") || {};
            for (const [It, Tt] of Object.entries(Jt)) Qt[It] = {
              id: Ct[It],
              type: It,
              properties: Tt
            };
            const {
              $set_once: Vt,
              $set: pt
            } = tt;
            return {
              event: zq(zq({}, SK(tt, iV)), {}, {
                properties: zq(zq(zq({}, tt.properties), pt ? {
                  $set: zq(zq({}, null !== (jt = null === (bt = tt.properties) || void 0 === bt ? void 0 : bt.$set) && void 0 !== jt ? jt : {}), pt)
                } : {}), Vt ? {
                  $set_once: zq(zq({}, null !== (dt = null === (qt = tt.properties) || void 0 === qt ? void 0 : qt.$set_once) && void 0 !== dt ? dt : {}), Vt)
                } : {}),
                elements_chain: null !== (Kt = null === (Wt = tt.properties) || void 0 === Wt ? void 0 : Wt.$elements_chain) && void 0 !== Kt ? Kt : "",
                distinct_id: null === (Dt = tt.properties) || void 0 === Dt ? void 0 : Dt.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: Qt
            }
          }
          _prepareElementForSiteApp(tt) {
            var jt;
            const bt = null === (jt = tt.tagName) || void 0 === jt ? void 0 : jt.toLowerCase();
            return "style" === bt && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(tt) || (RV.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === bt && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(tt) || (RV.error("prepare_external_dependency_script returned null"), null) : tt
          }
          _patchSiteAppElementInsertionMethods() {
            var tt, jt, bt, dt, qt, Kt, Wt, Dt;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const Qt = null == tb ? void 0 : tb.defaultView,
              Ct = null == Qt || null === (tt = Qt.Node) || void 0 === tt ? void 0 : tt.prototype;
            if (!Qt || !Ct) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const Jt = [],
              Vt = this,
              pt = new WeakSet,
              It = (tt, jt, bt) => {
                if (!(null == tt ? void 0 : tt[jt])) return;
                const dt = tt[jt];
                tt[jt] = bt(dt), Jt.push((() => {
                  tt[jt] = dt
                }))
              },
              Tt = tt => {
                if (pt.has(tt)) return tt;
                const jt = Vt._prepareElementForSiteApp(tt);
                return jt && pt.add(jt), jt
              },
              nt = tt => tt.map((tt => "string" == typeof tt ? tt : Tt(tt))).filter((tt => !Ob(tt)));
            return It(Ct, "appendChild", (tt => function(jt) {
              const bt = Tt(jt);
              return bt ? tt.call(this, bt) : jt
            })), It(Ct, "insertBefore", (tt => function(jt, bt) {
              const dt = Tt(jt);
              return dt ? tt.call(this, dt, bt) : jt
            })), It(Ct, "replaceChild", (tt => function(jt, bt) {
              const dt = Tt(jt);
              return dt ? tt.call(this, dt, bt) : bt
            })), [null === (jt = Qt.Element) || void 0 === jt ? void 0 : jt.prototype, null === (bt = Qt.Document) || void 0 === bt ? void 0 : bt.prototype, null === (dt = Qt.DocumentFragment) || void 0 === dt ? void 0 : dt.prototype].forEach((tt => {
              It(tt, "append", (tt => function() {
                for (var jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
                return tt.apply(this, nt(bt))
              })), It(tt, "prepend", (tt => function() {
                for (var jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
                return tt.apply(this, nt(bt))
              }))
            })), [null === (qt = Qt.Element) || void 0 === qt ? void 0 : qt.prototype, null === (Kt = Qt.CharacterData) || void 0 === Kt ? void 0 : Kt.prototype, null === (Wt = Qt.DocumentType) || void 0 === Wt ? void 0 : Wt.prototype].forEach((tt => {
              It(tt, "before", (tt => function() {
                for (var jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
                return tt.apply(this, nt(bt))
              })), It(tt, "after", (tt => function() {
                for (var jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
                return tt.apply(this, nt(bt))
              })), It(tt, "replaceWith", (tt => function() {
                for (var jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
                const qt = nt(bt);
                return bt.length && !qt.length ? void 0 : tt.apply(this, qt)
              }))
            })), It(null === (Dt = Qt.Element) || void 0 === Dt ? void 0 : Dt.prototype, "insertAdjacentElement", (tt => function(jt, bt) {
              const dt = Tt(bt);
              return dt ? tt.call(this, jt, dt) : null
            })), this._restoreSiteAppElementPatches = () => {
              Jt.forEach((tt => tt())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let tt = !1;
            return () => {
              var jt;
              tt || (tt = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (jt = this._restoreSiteAppElementPatches) || void 0 === jt || jt.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(tt) {
            let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const bt = this._patchSiteAppElementInsertionMethods();
            try {
              const dt = tt(bt);
              return jt && bt(), dt
            } catch (tt) {
              throw bt(), tt
            }
          }
          setupSiteApp(tt) {
            const jt = this.apps[tt.id],
              bt = () => {
                var bt;
                !jt.errored && this._bufferedInvocations.length && (RV.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${tt.id}`), this._bufferedInvocations.forEach((tt => this._runWithPreparedSiteAppElements((() => {
                  var bt;
                  return null === (bt = jt.processEvent) || void 0 === bt ? void 0 : bt.call(jt, tt)
                })))), jt.processedBuffer = !0), Object.values(this.apps).every((tt => tt.processedBuffer || tt.errored)) && (null === (bt = this._stopBuffering) || void 0 === bt || bt.call(this))
              };
            let dt = !1;
            const qt = qt => {
              jt.errored = !qt, jt.loaded = !0, RV.info(`Site app with id ${tt.id} ${qt?"loaded":"errored"}`), dt && bt()
            };
            try {
              const {
                processEvent: bt
              } = this._runWithPreparedSiteAppElements((jt => tt.init({
                posthog: this._instance,
                callback(tt) {
                  jt(), qt(tt)
                }
              })), !1);
              bt && (jt.processEvent = bt), dt = !0
            } catch (jt) {
              RV.error(zV + tt.id, jt), qt(!1)
            }
            if (dt && jt.loaded) try {
              bt()
            } catch (bt) {
              RV.error(`Error while processing buffered events PostHog app with config id ${tt.id}`, bt), jt.errored = !0
            }
          }
          _setupSiteApps() {
            const tt = this.siteAppLoaders || [];
            for (const jt of tt) this.apps[jt.id] = {
              id: jt.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const jt of tt) this.setupSiteApp(jt)
          }
          _onCapturedEvent(tt) {
            if (0 === Object.keys(this.apps).length) return;
            const jt = this.globalsForEvent(tt);
            for (const bt of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var tt;
                return null === (tt = bt.processEvent) || void 0 === tt ? void 0 : tt.call(bt, jt)
              }))
            } catch (jt) {
              RV.error(`Error while processing event ${tt.event} for site app ${bt.id}`, jt)
            }
          }
          onRemoteConfig(tt) {
            var jt, bt, dt;
            if (null === (jt = this.siteAppLoaders) || void 0 === jt ? void 0 : jt.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (tt => this._onCapturedEvent(tt)))) : void RV.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (bt = this._stopBuffering) || void 0 === bt || bt.call(this), !tt.ok) return;
            const qt = tt.config;
            if (null === (dt = qt.siteApps) || void 0 === dt ? void 0 : dt.length)
              if (this.isEnabled)
                for (const {
                    id: Dt,
                    url: Qt
                  }
                  of qt.siteApps) {
                  var Kt, Wt;
                  ab[`__$$ph_site_app_${Dt}`] = this._instance, null === (Kt = ab.__PosthogExtensions__) || void 0 === Kt || null === (Wt = Kt.loadSiteApp) || void 0 === Wt || Wt.call(Kt, this._instance, Qt, (tt => {
                    if (tt) return RV.error(zV + Dt, tt)
                  }))
                } else RV.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      Up = {
        tracingHeaders: class {
          constructor(tt) {
            this._instance = tt, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const tt = this._syncHostnamesForPatch();
              var jt, bt;
              tt ? (Yb(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (jt = ab.__PosthogExtensions__) || void 0 === jt || null === (jt = jt.tracingHeadersPatchFns) || void 0 === jt ? void 0 : jt._patchXHR(tt, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), Yb(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (bt = ab.__PosthogExtensions__) || void 0 === bt || null === (bt = bt.tracingHeadersPatchFns) || void 0 === bt ? void 0 : bt._patchFetch(tt, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(tt) {
            var jt, bt, dt;
            (null === (jt = ab.__PosthogExtensions__) || void 0 === jt ? void 0 : jt.tracingHeadersPatchFns) ? tt(): null === (bt = ab.__PosthogExtensions__) || void 0 === bt || null === (dt = bt.loadExternalDependency) || void 0 === dt || dt.call(bt, this._instance, "tracing-headers", (jt => {
              if (jt) return KV.error("failed to load script", jt);
              tt()
            }))
          }
          _getConfiguredHostnames() {
            var tt, jt;
            return null !== (tt = null !== (jt = this._instance.config.tracing_headers) && void 0 !== jt ? jt : this._instance.config.addTracingHeaders) && void 0 !== tt ? tt : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const tt = this._getConfiguredHostnames();
            return Rb(tt) ? (Rb(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...tt) : this._hostnamesForPatch = [...tt], tt.length > 0 ? this._hostnamesForPatch : void 0) : (Rb(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = tt || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var tt, jt;
            null === (tt = this._restoreXHRPatch) || void 0 === tt || tt.call(this), null === (jt = this._restoreFetchPatch) || void 0 === jt || jt.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      Gp = zq({
        surveys: class extends NV {
          constructor(tt) {
            var jt;
            super(new cV(tt), (jt = tt, {
              get projectToken() {
                return jt.config.token
              },
              kv: new HV(jt)
            })), this._instance = tt
          }
          _sendSurveysRequest(tt, jt) {
            const bt = jt.query ? NC(tt, jt.query) : tt;
            return new Promise((tt => {
              var dt;
              this._instance._send_request({
                method: jt.method,
                url: this._instance.requestRouter.endpointFor(null !== (dt = jt.target) && void 0 !== dt ? dt : "api", bt),
                data: jt.body,
                headers: jt.headers,
                timeout: jt.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: jt.transport,
                compression: jt.compression,
                timestampMode: jt.sentAt,
                callback: tt
              })
            }))
          }
        }
      }, Mp),
      xp = {
        toolbar: class {
          constructor(tt) {
            this.instance = tt
          }
          _setToolbarState(tt) {
            ab.ph_toolbar_state = tt
          }
          _getToolbarState() {
            var tt;
            return null !== (tt = ab.ph_toolbar_state) && void 0 !== tt ? tt : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var dt, qt;
            if (wW(this.instance.config)) return !1;
            if (!fj || !tb) return !1;
            tt = null !== (dt = tt) && void 0 !== dt ? dt : fj.location, bt = null !== (qt = bt) && void 0 !== qt ? qt : fj.history;
            try {
              if (!jt) {
                try {
                  fj.localStorage.setItem("test", "test"), fj.localStorage.removeItem("test")
                } catch (tt) {
                  return !1
                }
                jt = null == fj ? void 0 : fj.localStorage
              }
              const dt = sV || ga(tt.hash, "__posthog") || ga(tt.hash, "state");
              let qt;
              const Kt = dt ? Iq((() => JSON.parse(atob(decodeURIComponent(dt))))) || Iq((() => JSON.parse(decodeURIComponent(dt)))) : null;
              return Kt && "ph_authorize" === Kt.action ? (qt = Kt, qt.source = "url", qt && Object.keys(qt).length > 0 && (Kt.desiredHash ? tt.hash = Kt.desiredHash : bt ? bt.replaceState(bt.state, "", tt.pathname + tt.search) : tt.hash = "")) : (qt = JSON.parse(jt.getItem(mV) || "{}"), qt.source = "localstorage", delete qt.userIntent), !(!qt.token || this.instance.config.token !== qt.token || (this.loadToolbar(qt), 0))
            } catch (tt) {
              return !1
            }
          }
          _callLoadToolbar(tt) {
            const jt = ab.ph_load_toolbar || ab.ph_load_editor;
            !Sb(jt) && zb(jt) ? jt(tt, this.instance) : eV.warn("No toolbar load function found")
          }
          loadToolbar(tt) {
            const jt = !!(null == tb ? void 0 : tb.getElementById("__POSTHOG_TOOLBAR__"));
            if (!fj || jt) return !1;
            const bt = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              dt = zq(zq({
                token: this.instance.config.token
              }, tt), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, bt ? {
                instrument: !1
              } : {});
            if (fj.localStorage.setItem(mV, JSON.stringify(zq(zq({}, dt), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(dt);
            else if (0 === this._getToolbarState()) {
              var qt, Kt;
              this._setToolbarState(1), null === (qt = ab.__PosthogExtensions__) || void 0 === qt || null === (Kt = qt.loadExternalDependency) || void 0 === Kt || Kt.call(qt, this.instance, "toolbar", (tt => {
                if (tt) return eV.error("[Toolbar] Failed to load", tt), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(dt)
              })), fW(fj, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(dt)
              }))
            }
            return !0
          }
          _loadEditor(tt) {
            return this.loadToolbar(tt)
          }
          maybeLoadEditor() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(tt, jt, bt)
          }
        }
      },
      hp = zq({
        experiments: class tt {
          get _config() {
            return this._instance.config
          }
          constructor(jt) {
            var bt = this;
            this._instance = jt, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let jt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              bt.getWebExperiments((jt => {
                tt._logInfo("retrieved web experiments from the server"), bt._flagToExperiments = new Map, jt.forEach((jt => {
                  if (jt.feature_flag_key) {
                    var dt;
                    bt._flagToExperiments && (tt._logInfo("setting flag key ", jt.feature_flag_key, " to web experiment ", jt), null === (dt = bt._flagToExperiments) || void 0 === dt || dt.set(jt.feature_flag_key, jt));
                    const qt = bt._instance.getFeatureFlag(jt.feature_flag_key);
                    Nb(qt) && jt.variants[qt] && bt._applyTransforms(jt.name, qt, jt.variants[qt].transforms)
                  } else if (jt.variants)
                    for (const qt in jt.variants) {
                      const dt = jt.variants[qt];
                      tt._matchesTestVariant(dt, bt._instance) && bt._applyTransforms(jt.name, qt, dt.transforms)
                    }
                }))
              }), jt)
            }, this._instance.onFeatureFlags((tt => {
              this.onFeatureFlags(tt)
            }))
          }
          initialize() {}
          onFeatureFlags(jt) {
            if (this._is_bot()) tt._logInfo(tp);
            else if (!this._config.disable_web_experiments) {
              if (Sb(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              tt._logInfo("applying feature flags", jt), jt.forEach((tt => {
                var jt;
                if (this._flagToExperiments && (null === (jt = this._flagToExperiments) || void 0 === jt ? void 0 : jt.has(tt))) {
                  var bt;
                  const jt = this._instance.getFeatureFlag(tt),
                    dt = null === (bt = this._flagToExperiments) || void 0 === bt ? void 0 : bt.get(tt);
                  jt && (null == dt ? void 0 : dt.variants[jt]) && this._applyTransforms(dt.name, jt, dt.variants[jt].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const jt = tt.getWindowLocation();
            if (null == jt ? void 0 : jt.search) {
              const bt = Pa(null == jt ? void 0 : jt.search, "__experiment_id"),
                dt = Pa(null == jt ? void 0 : jt.search, "__experiment_variant");
              bt && dt && (tt._logInfo(`previewing web experiments ${bt} && ${dt}`), this.getWebExperiments((tt => {
                this._showPreviewWebExperiment(parseInt(bt), dt, tt)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(tt, jt, bt) {
            if (this._config.disable_web_experiments && !bt) return tt([]);
            const dt = this._instance.get_property("$web_experiments");
            if (dt && !jt) return tt(dt);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: jt => tt(200 === jt.statusCode && jt.json && jt.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(jt, bt, dt) {
            const qt = dt.filter((tt => tt.id === jt));
            qt && qt.length > 0 && (tt._logInfo(`Previewing web experiment [${qt[0].name}] with variant [${bt}]`), this._applyTransforms(qt[0].name, bt, qt[0].variants[bt].transforms))
          }
          static _matchesTestVariant(jt, bt) {
            return !Sb(jt.conditions) && tt._matchUrlConditions(jt, bt) && tt._matchUTMConditions(jt)
          }
          static _matchUrlConditions(jt, bt) {
            var dt;
            if (Sb(jt.conditions) || Sb(null === (dt = jt.conditions) || void 0 === dt ? void 0 : dt.url)) return !0;
            const qt = tt.getWindowLocation();
            if (qt) {
              var Kt, Wt, Dt;
              const tt = SD(bt, qt.href);
              return !(null === (Kt = jt.conditions) || void 0 === Kt ? void 0 : Kt.url) || jp[null !== (Wt = null === (Dt = jt.conditions) || void 0 === Dt ? void 0 : Dt.urlMatchType) && void 0 !== Wt ? Wt : "icontains"](jt.conditions.url, tt)
            }
            return !1
          }
          static getWindowLocation() {
            return null == fj ? void 0 : fj.location
          }
          static _matchUTMConditions(tt) {
            var jt;
            if (Sb(tt.conditions) || Sb(null === (jt = tt.conditions) || void 0 === jt ? void 0 : jt.utm)) return !0;
            const bt = La();
            if (bt.utm_source) {
              var dt, qt, Kt, Wt, Dt, Qt, Ct, Jt;
              const jt = !(null === (dt = tt.conditions) || void 0 === dt || null === (dt = dt.utm) || void 0 === dt ? void 0 : dt.utm_campaign) || (null === (qt = tt.conditions) || void 0 === qt || null === (qt = qt.utm) || void 0 === qt ? void 0 : qt.utm_campaign) == bt.utm_campaign,
                Vt = !(null === (Kt = tt.conditions) || void 0 === Kt || null === (Kt = Kt.utm) || void 0 === Kt ? void 0 : Kt.utm_source) || (null === (Wt = tt.conditions) || void 0 === Wt || null === (Wt = Wt.utm) || void 0 === Wt ? void 0 : Wt.utm_source) == bt.utm_source,
                pt = !(null === (Dt = tt.conditions) || void 0 === Dt || null === (Dt = Dt.utm) || void 0 === Dt ? void 0 : Dt.utm_medium) || (null === (Qt = tt.conditions) || void 0 === Qt || null === (Qt = Qt.utm) || void 0 === Qt ? void 0 : Qt.utm_medium) == bt.utm_medium,
                It = !(null === (Ct = tt.conditions) || void 0 === Ct || null === (Ct = Ct.utm) || void 0 === Ct ? void 0 : Ct.utm_term) || (null === (Jt = tt.conditions) || void 0 === Jt || null === (Jt = Jt.utm) || void 0 === Jt ? void 0 : Jt.utm_term) == bt.utm_term;
              return jt && pt && It && Vt
            }
            return !1
          }
          static _logInfo(tt) {
            for (var jt = arguments.length, bt = new Array(jt > 1 ? jt - 1 : 0), dt = 1; dt < jt; dt++) bt[dt - 1] = arguments[dt];
            hW.info(`[WebExperiments] ${tt}`, bt)
          }
          _applyTransforms(jt, bt, dt) {
            this._is_bot() ? tt._logInfo(tp) : "control" !== bt ? dt.forEach((dt => {
              if (dt.selector) {
                var qt;
                tt._logInfo(`applying transform of variant ${bt} for experiment ${jt} `, dt);
                const Kt = null === (qt = document) || void 0 === qt ? void 0 : qt.querySelectorAll(dt.selector);
                null == Kt || Kt.forEach((tt => {
                  const jt = tt;
                  dt.html && (jt.innerHTML = dt.html), dt.css && jt.setAttribute("style", dt.css)
                }))
              }
            })) : tt._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return Aj && this._instance ? wC(Aj, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, Mp),
      Zp = {
        conversations: class {
          constructor(tt) {
            this._instance = tt, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(tt) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = tt.ok, !tt.ok) return;
            const jt = tt.config.conversations;
            Sb(jt) || (cb(jt) ? this._isConversationsEnabled = jt : (this._isConversationsEnabled = jt.enabled, this._remoteConfig = jt), this.loadIfEnabled())
          }
          reset() {
            var tt;
            null === (tt = this._conversationsManager) || void 0 === tt || tt.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (wW(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const tt = null == ab ? void 0 : ab.__PosthogExtensions__;
            if (tt && !Yb(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const jt = tt.initConversations;
                  if (jt) return this._completeInitialization(jt), void(this._isInitializing = !1);
                  const bt = tt.loadExternalDependency;
                  if (!bt) return void this._handleLoadError(Pj);
                  bt(this._instance, "conversations", (jt => {
                    jt || !tt.initConversations ? this._handleLoadError("Could not load conversations script", jt) : this._completeInitialization(tt.initConversations), this._isInitializing = !1
                  }))
                } catch (tt) {
                  this._handleLoadError("Error initializing conversations", tt), this._isInitializing = !1
                }
              } else bp.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(tt) {
            if (this._remoteConfig) try {
              this._conversationsManager = tt(this._remoteConfig, this._instance), this._loadFailed = !1, bp.info("Conversations loaded successfully")
            } catch (tt) {
              this._handleLoadError("Error completing conversations initialization", tt)
            } else bp.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(tt, jt) {
            bp.error(tt, jt), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : bp.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !Ob(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : wW(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : Yb(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? Sb(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == ab ? void 0 : ab.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var tt, jt;
            return null !== (tt = null === (jt = this._conversationsManager) || void 0 === jt ? void 0 : jt.isVisible()) && void 0 !== tt && tt
          }
          sendMessage(tt, jt, bt) {
            var dt = this;
            return Xb((function*() {
              return dt._conversationsManager ? dt._conversationsManager.sendMessage(tt, jt, bt) : (bp.warn(dp), null)
            }))()
          }
          getMessages(tt, jt) {
            var bt = this;
            return Xb((function*() {
              return bt._conversationsManager ? bt._conversationsManager.getMessages(tt, jt) : (bp.warn(dp), null)
            }))()
          }
          markAsRead(tt) {
            var jt = this;
            return Xb((function*() {
              return jt._conversationsManager ? jt._conversationsManager.markAsRead(tt) : (bp.warn(dp), null)
            }))()
          }
          getTickets(tt) {
            var jt = this;
            return Xb((function*() {
              return jt._conversationsManager ? jt._conversationsManager.getTickets(tt) : (bp.warn(dp), null)
            }))()
          }
          requestRestoreLink(tt) {
            var jt = this;
            return Xb((function*() {
              return jt._conversationsManager ? jt._conversationsManager.requestRestoreLink(tt) : (bp.warn(dp), null)
            }))()
          }
          restoreFromToken(tt) {
            var jt = this;
            return Xb((function*() {
              return jt._conversationsManager ? jt._conversationsManager.restoreFromToken(tt) : (bp.warn(dp), null)
            }))()
          }
          restoreFromUrlToken() {
            var tt = this;
            return Xb((function*() {
              return tt._conversationsManager ? tt._conversationsManager.restoreFromUrlToken() : (bp.warn(dp), null)
            }))()
          }
          getCurrentTicketId() {
            var tt, jt;
            return null !== (tt = null === (jt = this._conversationsManager) || void 0 === jt ? void 0 : jt.getCurrentTicketId()) && void 0 !== tt ? tt : null
          }
          getWidgetSessionId() {
            var tt, jt;
            return null !== (tt = null === (jt = this._conversationsManager) || void 0 === jt ? void 0 : jt.getWidgetSessionId()) && void 0 !== tt ? tt : null
          }
          _onIdentityChanged() {
            var tt;
            null === (tt = this._conversationsManager) || void 0 === tt || tt.setIdentity()
          }
          _onIdentityCleared() {
            var tt;
            null === (tt = this._conversationsManager) || void 0 === tt || tt.clearIdentity()
          }
        }
      },
      Pp = {
        logs: class extends Jp {
          constructor(tt) {
            super({
              get() {
                var jt;
                return null == tt || null === (jt = tt.config) || void 0 === jt ? void 0 : jt.logs
              },
              captureHintKey: gt,
              get remoteConfigWillArrive() {
                var jt, bt;
                return !(null === (jt = tt._shouldDisableFlags) || void 0 === jt ? void 0 : jt.call(tt)) || !!(null === (bt = ab._POSTHOG_REMOTE_CONFIG) || void 0 === bt || null === (bt = bt[tt.config.token]) || void 0 === bt ? void 0 : bt.config)
              }
            }, (() => function(tt) {
              var jt;
              const bt = {};
              if (bt.distinctId = tt.get_distinct_id(), tt.sessionManager) {
                const {
                  sessionId: jt,
                  windowId: dt,
                  sessionStartTimestamp: qt,
                  lastActivityTimestamp: Kt
                } = tt.sessionManager.checkAndGetSessionAndWindowId(!0);
                bt.sessionId = jt, bt.windowId = dt, Sb(qt) || (bt.sessionStartTimestamp = qt), Sb(Kt) || (bt.lastActivityTimestamp = Kt)
              }
              if ((null == ab || null === (jt = ab.location) || void 0 === jt ? void 0 : jt.href) && (bt.currentUrl = tt.config.disable_capture_url_hashes ? pq(ab.location.href) : ab.location.href), tt.featureFlags) {
                const jt = tt.featureFlags.getFlags();
                jt && jt.length > 0 && (bt.activeFeatureFlags = jt)
              }
              return bt
            }(tt))), this._instance = tt, this.name = zJ, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const tt = ZW("[logs]"),
              jt = null == ab ? void 0 : ab.__PosthogExtensions__;
            if (!jt) return void tt.error("PostHog Extensions not found.");
            const bt = jt.loadExternalDependency;
            if (bt) return tt => {
              bt(this._instance, "logs", (bt => {
                const dt = jt.logs;
                tt(bt, (null == dt ? void 0 : dt.initializeLogs) ? {
                  initialize: tt => dt.initializeLogs(tt),
                  replay(tt, jt) {
                    var bt;
                    return null === (bt = dt.replayConsoleBuffer) || void 0 === bt ? void 0 : bt.call(dt, tt, jt)
                  }
                } : void 0)
              }))
            };
            tt.error(Pj)
          }
        }
      },
      gp = {
        metrics: class {
          constructor(tt) {
            this._instance = tt, this._logger = ZW("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var tt;
            if (this._disposed) return;
            const jt = !!(null === (tt = this._instance.config.metrics) || void 0 === tt ? void 0 : tt.network);
            jt && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (tt => {
              let jt = !0;
              const bt = () => jt ? (tt => {
                  var jt;
                  const bt = null === (jt = tt.config.metrics) || void 0 === jt ? void 0 : jt.network;
                  return !0 === bt ? {} : bt || void 0
                })(tt) : void 0,
                dt = ip(tt, bt),
                qt = Rp(tt, bt);
              return () => {
                jt = !1, dt(), qt()
              }
            })(this._instance) : !jt && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var tt;
            const jt = null === (tt = this._instance) || void 0 === tt || null === (tt = tt.config) || void 0 === tt ? void 0 : tt.metrics;
            var bt;
            return this._core && this._resolvedFrom === jt || (null === (bt = this._core) || void 0 === bt || bt.reset(), this._resolvedFrom = jt, this._core = new GW(this._createHost(), function(tt) {
              var jt, bt, dt, qt, Kt;
              const Wt = null == tt ? void 0 : tt.resourceAttributes;
              return {
                serviceName: null !== (jt = null == Wt ? void 0 : Wt["service.name"]) && void 0 !== jt ? jt : null == tt ? void 0 : tt.serviceName,
                serviceVersion: null !== (bt = null == Wt ? void 0 : Wt["service.version"]) && void 0 !== bt ? bt : null == tt ? void 0 : tt.serviceVersion,
                environment: null !== (dt = null == Wt ? void 0 : Wt["deployment.environment"]) && void 0 !== dt ? dt : null == tt ? void 0 : tt.environment,
                resourceAttributes: Wt,
                beforeSend: null == tt ? void 0 : tt.beforeSend,
                flushIntervalMs: null !== (qt = null == tt ? void 0 : tt.flushIntervalMs) && void 0 !== qt ? qt : 1e4,
                maxSeriesPerFlush: null !== (Kt = null == tt ? void 0 : tt.maxSeriesPerFlush) && void 0 !== Kt ? Kt : 1e3
              }
            }(jt), this._logger)), this._core
          }
          count(tt) {
            let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              bt = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(tt, jt, bt)
          }
          gauge(tt, jt, bt) {
            this._getCore().gauge(tt, jt, bt)
          }
          histogram(tt, jt, bt) {
            this._getCore().histogram(tt, jt, bt)
          }
          flush(tt) {
            if (!this._core) return Promise.resolve();
            if (tt) {
              const jt = this._core.drainWindow();
              return jt && this._sendMetricsBatch(jt, tt), Promise.resolve()
            }
            return this._core.flush().catch((tt => this._logger.error("PostHog metrics flush failed:", tt)))
          }
          reset() {
            var tt;
            null === (tt = this._core) || void 0 === tt || tt.reset()
          }
          dispose() {
            var tt, jt;
            this._disposed = !0, null === (tt = this._stopNetworkMetrics) || void 0 === tt || tt.call(this), this._stopNetworkMetrics = void 0, null === (jt = this._core) || void 0 === jt || jt.reset()
          }
          _createHost() {
            const tt = this._instance,
              jt = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !tt.is_capturing()
              },
              _sendMetricsBatch: tt => jt._sendMetricsBatch(tt),
              getLibraryId: () => Kt.LIB_NAME,
              getLibraryVersion: () => Kt.LIB_VERSION
            }
          }
          _sendMetricsBatch(tt, jt) {
            return new Promise((bt => {
              let dt = !1;
              const qt = tt => {
                  dt || (dt = !0, clearTimeout(Kt), bt(tt))
                },
                Kt = setTimeout((() => qt({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(zq(zq({
                method: "POST",
                url: this._metricsUrl(),
                data: tt,
                compression: "best-available",
                batchKey: "metrics"
              }, jt && {
                transport: jt
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(tt) {
                  const jt = tt.statusCode;
                  if (jt >= 200 && 300 > jt) qt({
                    kind: "ok"
                  });
                  else if (413 === jt) qt({
                    kind: "too-large"
                  });
                  else if (0 !== jt && 408 !== jt && 429 !== jt && 500 > jt) qt({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${jt}`)
                  });
                  else {
                    var bt;
                    qt({
                      kind: "retry-later",
                      error: null !== (bt = tt.error) && void 0 !== bt ? bt : new Error(`metrics request failed with status ${jt}`)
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
      Xp = {
        webMCP: class {
          constructor(tt) {
            this._instance = tt, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const tt = null == tb ? void 0 : tb.modelContext;
            if (!tt || !zb(tt.registerTool)) return;
            const jt = zp.get(tt);
            if (jt) return jt.instances.add(this._instance), void(this._isPatched = !0);
            const bt = {
                instances: new Set([this._instance])
              },
              dt = tt.registerTool,
              qt = this;
            qV(tt, "registerTool", (tt => {
              const jt = tt;
              return function(tt) {
                let dt = tt;
                for (var Kt = arguments.length, Wt = new Array(Kt > 1 ? Kt - 1 : 0), Dt = 1; Dt < Kt; Dt++) Wt[Dt - 1] = arguments[Dt];
                try {
                  dt = qt._wrapTool(tt, bt)
                } catch (bt) {
                  return jt.call(this, tt, ...Wt)
                }
                return jt.call(this, dt, ...Wt)
              }
            })), tt.registerTool !== dt && (zp.set(tt, bt), this._isPatched = !0)
          }
          _wrapTool(tt, jt) {
            if (!tt || !zb(tt.execute)) return tt;
            const bt = tt.execute,
              dt = this,
              {
                tool: qt,
                injected: Kt
              } = function(tt, jt) {
                const bt = {
                    intent: !1,
                    model: !1
                  },
                  dt = tt.inputSchema;
                if (! function(tt) {
                    return !!Yb(tt) || lb(tt) && Object.keys(tt).every((tt => lp.has(tt) || tt.startsWith("x-"))) && !0 !== tt.additionalProperties && !lb(tt.additionalProperties) && (!tt.type || "object" === tt.type) && (!tt.properties || lb(tt.properties)) && (!tt.required || Rb(tt.required))
                  }(dt)) return {
                  tool: vp(tt),
                  injected: bt
                };
                const qt = (null == dt ? void 0 : dt.properties) || {},
                  Kt = tt => Np(qt, tt) || Rb(null == dt ? void 0 : dt.required) && dt.required.includes(tt);
                if (bt.intent = jt.intent && !Kt("context"), bt.model = jt.model && !Kt("llm_model"), !bt.intent && !bt.model) return {
                  tool: vp(tt),
                  injected: bt
                };
                const Wt = zq({}, qt),
                  Dt = Rb(null == dt ? void 0 : dt.required) ? [...dt.required] : [];
                return bt.intent && (Wt.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, Dt.includes("context") || Dt.push("context")), bt.model && (Wt.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, Dt.includes("llm_model") || Dt.push("llm_model")), {
                  tool: vp(tt, zq(zq({}, dt), {}, {
                    type: (null == dt ? void 0 : dt.type) || "object",
                    properties: Wt,
                    required: Dt
                  })),
                  injected: bt
                }
              }(tt, function(tt) {
                const jt = {
                  intent: !1,
                  model: !1
                };
                for (const bt of tt.instances) {
                  const tt = Yp(bt.config.capture_webmcp);
                  jt.intent || (jt.intent = !0 === (null == tt ? void 0 : tt.intent)), jt.model || (jt.model = !0 === (null == tt ? void 0 : tt.model))
                }
                return jt
              }(jt));
            return Object.defineProperty(qt, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var Wt = arguments.length, Dt = new Array(Wt), Qt = 0; Qt < Wt; Qt++) Dt[Qt] = arguments[Qt];
                const Ct = new Date,
                  Jt = function(tt, jt) {
                    if (!lb(tt)) return {};
                    try {
                      const bt = jt.intent ? Op(tt.context, 2048, !0) : void 0,
                        dt = jt.model ? Op(tt.llm_model, 256) : void 0;
                      return zq(zq({}, bt && "{}" !== bt ? {
                        intent: bt
                      } : {}), dt && "unknown" !== dt.toLowerCase() ? {
                        model: dt
                      } : {})
                    } catch (tt) {
                      return {}
                    }
                  }(Dt[0], Kt),
                  Vt = function(tt, jt) {
                    const bt = tt[0];
                    if (!lb(bt)) return tt;
                    try {
                      const dt = jt.intent && Np(bt, "context"),
                        qt = jt.model && Np(bt, "llm_model");
                      if (!dt && !qt) return tt;
                      const Kt = zq({}, bt);
                      return dt && delete Kt.context, qt && delete Kt.llm_model, [Kt, ...tt.slice(1)]
                    } catch (jt) {
                      return tt
                    }
                  }(Dt, Kt);
                let pt;
                try {
                  pt = bt.apply(this === qt ? tt : this, Vt)
                } catch (tt) {
                  throw dt._captureToolCall(jt, qt, Ct, !0, Jt), tt
                }
                return (It = pt) && "function" == typeof It.then ? Promise.resolve(pt).then((tt => (dt._captureToolCall(jt, qt, Ct, Sp(tt), Jt), tt)), (tt => {
                  throw dt._captureToolCall(jt, qt, Ct, !0, Jt), tt
                })) : (dt._captureToolCall(jt, qt, Ct, Sp(pt), Jt), pt);
                var It
              }
            }), qt
          }
          _captureToolCall(tt, jt, bt, dt, qt) {
            const Kt = Date.now() - bt.getTime();
            for (const Wt of tt.instances) {
              const Dt = Yp(Wt.config.capture_webmcp);
              if (Dt) try {
                Wt.capture("$mcp_tool_call", zq(zq({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: jt.name,
                  $mcp_resource_name: jt.name,
                  $mcp_tool_description: jt.description,
                  $mcp_server_name: null == jb ? void 0 : jb.hostname,
                  $mcp_duration_ms: Kt,
                  $mcp_is_error: dt
                }, Dt.intent && qt.intent ? {
                  $mcp_intent: qt.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), Dt.model && qt.model ? {
                  $mcp_llm_model: qt.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: bt
                })
              } catch (tt) {
                continue
              }
            }
          }
        }
      };
    FJ.__defaultExtensionClasses = zq({}, zq(zq(zq(zq(zq(zq(zq(zq(zq(zq(zq(zq(zq(zq({}, Mp), Hp), cp), sp), mp), ep), Gp), Up), xp), hp), Zp), Pp), gp), Xp));
    const Ep = function() {
      Kt.SDK_DIST_CHANNEL = "npm";
      const tt = NJ[ZJ] = new FJ;
      return function() {
        function tt() {
          tt.done || (tt.done = !0, hC = !1, uW(NJ, (function(tt) {
            tt._dom_loaded()
          })))
        }(null == tb ? void 0 : tb.addEventListener) ? "complete" === tb.readyState ? tt() : fW(tb, "DOMContentLoaded", tt, {
          capture: !1
        }): fj && hW.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), tt
    }()
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);