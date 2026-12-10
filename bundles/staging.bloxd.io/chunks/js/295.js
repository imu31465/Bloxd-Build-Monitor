export const id = 295;
export const ids = [295];
export const modules = {
  40949: (ff, tf, If) => {
    If.d(tf, {
      c: () => Td,
      g: () => Fz
    });
    const bf = "0.9.4",
      ef = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: bf
      };
    var Lf = ef;
    const nf = "$early_access_features",
      Ef = "$active_feature_flags",
      af = "$feature_flag_details",
      df = "$feature_flag_errors",
      sf = "$feature_flag_evaluated_at",
      Df = "$feature_flag_request_id",
      zf = "$minimal_flag_called_events",
      uf = "$enabled_feature_flags",
      Xf = "$stored_group_properties",
      of = "$stored_person_properties",
      Cf = "$flag_call_reported",
      wf = "$flag_call_reported_session_id",
      Uf = "$feature_flag_payloads",
      Jf = "$override_feature_flags",
      rf = "$override_feature_flag_payloads",
      Tf = "visibilitychange",
      Of = "$people_distinct_id",
      kf = "distinct_id",
      Kf = "$device_id",
      lf = "$device_model",
      Bf = "__alias",
      Qf = "__cmpns",
      Yf = "$fbc",
      Af = "$fbc_persistence",
      Sf = "$fbp",
      Vf = "$fbp_persistence",
      jf = "__timers",
      Rf = "$autocapture_disabled_server_side",
      Pf = "$heatmaps_enabled_server_side",
      yf = "$exception_capture_enabled_server_side",
      mf = "$error_tracking_suppression_rules",
      hf = "$error_tracking_capture_extension_exceptions",
      vf = "$web_vitals_enabled_server_side",
      Nf = "$dead_clicks_enabled_server_side",
      Gf = "$product_tours_enabled_server_side",
      Zf = "$logs_capture_enabled_server_side",
      xf = "$web_vitals_allowed_metrics",
      Mf = "$session_recording_remote_config",
      Wf = "$session_recording_enabled_server_side",
      qf = "$replay_sample_rate",
      gf = "$replay_override_sampling",
      pf = "$replay_override_linked_flag",
      Ff = "$replay_override_url_trigger",
      Hf = "$replay_override_event_trigger",
      ft = "$sesid",
      tt = "$session_is_sampled",
      It = "$session_past_minimum_duration",
      bt = "$session_recording_url_trigger_activated_session",
      et = "$session_recording_event_trigger_activated_session",
      Lt = "$debug_first_full_snapshot_timestamp",
      nt = "$sess_rec_flush_size",
      Et = "$groups",
      dt = "$surveys",
      ct = "$surveys_loaded_at",
      st = "$surveys_activated",
      Dt = "$surveys_activated_session",
      zt = "$surveys_activated_timestamps",
      ut = "ph_product_tours",
      Xt = "$product_tours_activated",
      ot = "$product_tours_activated_session",
      Ct = "$conversations_widget_session_id",
      wt = "$conversations_ticket_id",
      Ut = "$conversations_widget_state",
      Jt = "$conversations_user_traits",
      rt = "$user_state",
      Tt = "$client_session_props",
      Ot = "$capture_rate_limit",
      kt = "$initial_campaign_params",
      Kt = "$initial_referrer_info",
      lt = "$initial_person_info",
      Bt = "$epp",
      Qt = "$posthog_cookieless",
      Yt = "$cookieless_mode",
      At = "$sdk_debug_extensions_init_method",
      St = "$sdk_debug_extensions_init_time_ms",
      Vt = "$sdk_debug_recording_script_not_loaded",
      jt = "$sdk_debug_replay_stale_config",
      Rt = "$sdk_debug_replay_event_trigger_status",
      Pt = "$sdk_debug_replay_linked_flag_trigger_status",
      yt = "$sdk_debug_replay_matched_recording_trigger_groups",
      mt = "$sdk_debug_replay_pending_trigger_conditions",
      ht = "$sdk_debug_replay_remote_trigger_matching_config",
      vt = "$sdk_debug_replay_trigger_groups_count",
      Nt = "$sdk_debug_replay_url_trigger_status",
      Gt = "$session_recording_start_reason",
      Zt = "PostHog loadExternalDependency extension not found.",
      xt = "anonymous",
      it = "identified",
      Mt = "identified_only",
      Wt = "beforeunload",
      qt = "$pageview",
      gt = "$pageleave",
      pt = "$identify",
      Ft = "$groupidentify",
      Ht = "u" > typeof window ? window : void 0,
      fI = "u" > typeof globalThis ? globalThis : Ht,
      tI = null == fI ? void 0 : fI.navigator,
      II = null == fI ? void 0 : fI.document,
      bI = null == fI ? void 0 : fI.location,
      eI = null == fI ? void 0 : fI.fetch,
      LI = (null == fI ? void 0 : fI.XMLHttpRequest) && "withCredentials" in new fI.XMLHttpRequest ? fI.XMLHttpRequest : void 0,
      nI = null == fI ? void 0 : fI.AbortController,
      EI = null == fI ? void 0 : fI.CompressionStream,
      aI = null == tI ? void 0 : tI.userAgent,
      dI = "undefined" != typeof globalThis ? globalThis : Ht;
    dI && "undefined" == typeof self && (dI.self = dI), dI && "undefined" == typeof File && (dI.File = function() {});
    const cI = null != Ht ? Ht : {};
    var sI = function(ff) {
        return ff.AnonymousId = "anonymous_id", ff.DistinctId = "distinct_id", ff.Props = "props", ff.EnablePersonProcessing = "enable_person_processing", ff.PersonMode = "person_mode", ff.FeatureFlagDetails = "feature_flag_details", ff.FeatureFlags = "feature_flags", ff.FeatureFlagPayloads = "feature_flag_payloads", ff.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", ff.BootstrapFeatureFlags = "bootstrap_feature_flags", ff.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", ff.OverrideFeatureFlags = "override_feature_flags", ff.Queue = "queue", ff.AiQueue = "ai_queue", ff.AiCaptureQueue = "ai_capture_queue", ff.LogsQueue = "logs_queue", ff.OptedOut = "opted_out", ff.SessionId = "session_id", ff.SessionStartTimestamp = "session_start_timestamp", ff.SessionLastTimestamp = "session_timestamp", ff.PersonProperties = "person_properties", ff.GroupProperties = "group_properties", ff.InstalledAppBuild = "installed_app_build", ff.InstalledAppVersion = "installed_app_version", ff.SessionReplay = "session_replay", ff.PushRegistered = "push_registered", ff.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", ff.SurveyLastSeenDate = "survey_last_seen_date", ff.SurveysInProgress = "surveys_in_progress", ff.SurveysSeen = "surveys_seen", ff.Surveys = "surveys", ff.RemoteConfig = "remote_config", ff.FlagsEndpointWasHit = "flags_endpoint_was_hit", ff.DeviceId = "device_id", ff
      }({}),
      DI = function(ff) {
        return ff.GZipJS = "gzip-js", ff.Base64 = "base64", ff
      }({});
    const zI = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      uI = ["token"];

    function XI(ff, tf) {
      return -1 !== ff.indexOf(tf)
    }
    const oI = function(ff) {
        return ff.trim()
      },
      CI = function(ff) {
        return ff.replace(/^\$/, "")
      };

    function wI(ff) {
      var tf;
      const If = [];
      return null !== (tf = JSON.stringify(ff, (function(ff, tf) {
        if ("bigint" == typeof tf) return tf.toString();
        if ("function" != typeof tf && "symbol" != typeof tf) {
          if (tf instanceof Error) return {
            name: tf.name,
            message: tf.message,
            stack: tf.stack
          };
          if (tf && "object" == typeof tf) {
            for (; If.length > 0 && If[If.length - 1] !== this;) If.pop();
            if (If.includes(tf)) return "[Circular]";
            If.push(tf)
          }
          return tf
        }
      }))) && void 0 !== tf ? tf : "null"
    }
    const UI = Object.prototype,
      JI = UI.hasOwnProperty,
      rI = UI.toString,
      TI = Array.isArray || function(ff) {
        return "[object Array]" === rI.call(ff)
      },
      OI = ff => "function" == typeof ff,
      kI = ff => ff === Object(ff) && !TI(ff),
      KI = ff => {
        if (kI(ff)) {
          for (const tf in ff)
            if (JI.call(ff, tf)) return !1;
          return !0
        }
        return !1
      },
      lI = ff => void 0 === ff,
      BI = ff => "[object String]" == rI.call(ff),
      QI = ff => BI(ff) && 0 === ff.trim().length,
      YI = ff => null === ff,
      AI = ff => lI(ff) || YI(ff),
      SI = ff => "[object Number]" == rI.call(ff) && ff == ff,
      VI = ff => SI(ff) && ff > 0,
      jI = ff => "[object Boolean]" === rI.call(ff),
      RI = ff => XI(zI, ff),
      PI = ff => XI(uI, ff);

    function yI(ff) {
      return null === ff || "object" != typeof ff
    }

    function mI(ff, tf) {
      return {}.toString.call(ff) === `[object ${tf}]`
    }

    function hI(ff) {
      switch ({}.toString.call(ff)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return NI(ff, Error)
      }
    }

    function vI(ff) {
      return "u" > typeof Event && NI(ff, Event)
    }

    function NI(ff, tf) {
      try {
        return ff instanceof tf
      } catch (ff) {
        return !1
      }
    }
    const GI = [!0, "true", 1, "1", "yes"],
      ZI = ff => XI(GI, ff),
      xI = [!1, "false", 0, "0", "no"];

    function iI(ff, tf, If, bf, ef, Lf, nf) {
      try {
        var Ef = ff[Lf](nf),
          af = Ef.value
      } catch (ff) {
        return void If(ff)
      }
      Ef.done ? tf(af) : Promise.resolve(af).then(bf, ef)
    }

    function MI(ff) {
      return function() {
        var tf = this,
          If = arguments;
        return new Promise((function(bf, ef) {
          var Lf = ff.apply(tf, If);

          function nf(ff) {
            iI(Lf, bf, ef, nf, Ef, "next", ff)
          }

          function Ef(ff) {
            iI(Lf, bf, ef, nf, Ef, "throw", ff)
          }
          nf(void 0)
        }))
      }
    }
    const WI = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      qI = new Map,
      gI = function(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!ff) return !1;
        const If = function(ff, tf) {
            let If = "";
            for (let bf = 0; tf.length > bf; bf++) {
              const ff = tf[bf];
              If += ff.length + ":" + ff
            }
            return ff.length + ":" + ff + "|" + tf.length + ":" + If
          }(ff, tf),
          bf = qI.get(If);
        if (void 0 !== bf) return bf;
        const ef = ff.toLowerCase(),
          Lf = WI.concat(tf).some((ff => -1 !== ef.indexOf(ff.toLowerCase())));
        return 256 > qI.size || qI.clear(), qI.set(If, Lf), Lf
      };

    function pI(ff, tf, If, bf, ef) {
      return tf > If && (bf.warn("min cannot be greater than max."), tf = If), SI(ff) ? ff > If ? (bf.warn(" cannot be  greater than max: " + If + ". Using max value instead."), If) : tf > ff ? (bf.warn(" cannot be less than min: " + tf + ". Using min value instead."), tf) : ff : (bf.warn(" must be a number. using max or fallback. max: " + If + ", fallback: " + ef), pI(null != ef ? ef : If, tf, If, bf))
    }
    var FI = class {
      constructor(ff) {
        this._buckets = {}, this._onBucketRateLimited = ff._onBucketRateLimited, this._bucketSize = pI(ff.bucketSize, 0, 100, ff._logger), this._refillRate = pI(ff.refillRate, 0, this._bucketSize, ff._logger), this._refillInterval = pI(ff.refillInterval, 0, 864e5, ff._logger)
      }
      _applyRefill(ff, tf) {
        const If = Math.floor((tf - ff.lastAccess) / this._refillInterval);
        If > 0 && (ff.tokens = Math.min(ff.tokens + If * this._refillRate, this._bucketSize), ff.lastAccess = ff.lastAccess + If * this._refillInterval)
      }
      consumeRateLimit(ff) {
        var tf;
        const If = Date.now(),
          bf = String(ff);
        let ef = this._buckets[bf];
        return ef ? this._applyRefill(ef, If) : (ef = {
          tokens: this._bucketSize,
          lastAccess: If
        }, this._buckets[bf] = ef), 0 === ef.tokens || (ef.tokens--, 0 === ef.tokens && (null === (tf = this._onBucketRateLimited) || void 0 === tf || tf.call(this, ff)), 0 === ef.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const HI = "Mobile",
      fb = "Android",
      tb = "Tablet",
      Ib = "Android Tablet",
      bb = "iPad",
      eb = "Apple Watch",
      Lb = "Safari",
      nb = "BlackBerry",
      Eb = "Samsung Internet",
      ab = "Chrome",
      db = "Chrome iOS",
      cb = "Internet Explorer",
      sb = "Internet Explorer Mobile",
      Db = "Opera",
      zb = "Microsoft Edge",
      ub = "Firefox",
      Xb = "Firefox iOS",
      ob = "Nintendo",
      Cb = "PlayStation",
      wb = "Xbox",
      Ub = "Android Mobile",
      Jb = "Mobile Safari",
      rb = "Windows",
      Tb = "Windows Phone",
      Ob = "Nokia",
      kb = "Ouya",
      Kb = "Generic " + HI.toLowerCase(),
      lb = "Generic " + tb.toLowerCase(),
      Bb = "Konqueror",
      Qb = "Oculus Browser",
      Yb = "Vivaldi",
      Ab = "Yandex",
      Sb = "Whale",
      Vb = "DuckDuckGo",
      jb = "Pale Moon",
      Rb = "Waterfox",
      Pb = "Brave",
      yb = "Claude",
      mb = "Codex",
      hb = "ChatGPT",
      vb = "Google Search App",
      Nb = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      Gb = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      Zb = new RegExp(wb, "i"),
      xb = new RegExp("PlayStation \\w+", "i"),
      ib = new RegExp("Nintendo \\w+", "i"),
      Mb = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      Wb = {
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
      qb = function(ff, tf, If, bf) {
        tf = tf || "";
        const ef = function(ff) {
          return (null == ff ? void 0 : ff.brave) ? Pb : null
        }(If);
        return ef || ((null == bf ? void 0 : bf.detectGoogleSearchApp) && XI(ff, "GSA/") ? vb : XI(ff, " OPR/") && XI(ff, "Mini") ? "Opera Mini" : XI(ff, " OPR/") ? Db : Mb.test(ff) ? nb : XI(ff, "IEMobile") || XI(ff, "WPDesktop") ? sb : XI(ff, "OculusBrowser") ? Qb : XI(ff, "SamsungBrowser") ? Eb : XI(ff, "Edge") || XI(ff, "Edg/") ? zb : XI(ff, "Vivaldi/") ? Yb : XI(ff, "YaBrowser/") ? Ab : XI(ff, "Whale/") ? Sb : XI(ff, "DuckDuckGo/") || XI(ff, "Ddg/") ? Vb : XI(ff, "Claude/") ? yb : XI(ff, "Codex/") ? mb : XI(ff, "ChatGPT/") ? hb : XI(ff, "FBIOS") ? "Facebook Mobile" : XI(ff, "UCWEB") || XI(ff, "UCBrowser") ? "UC Browser" : XI(ff, "CriOS") ? db : XI(ff, "CrMo") || XI(ff, ab) ? ab : XI(ff, fb) && XI(ff, Lb) ? Ub : XI(ff, "FxiOS") ? Xb : XI(ff.toLowerCase(), Bb.toLowerCase()) ? Bb : XI(ff, "Brave/") ? Pb : ((ff, tf) => tf && XI(tf, "Apple") || function(ff) {
          return XI(ff, Lb) && !XI(ff, ab) && !XI(ff, fb)
        }(ff))(ff, tf) ? XI(ff, HI) ? Jb : Lb : XI(ff, "PaleMoon/") ? jb : XI(ff, "Waterfox/") ? Rb : XI(ff, ub) ? ub : XI(ff, "MSIE") || XI(ff, "Trident/") ? cb : XI(ff, "Gecko") ? ub : "")
      },
      gb = {
        [sb]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [zb]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [ab]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [db]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [Lb]: [Nb],
        [Jb]: [Nb],
        [Db]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [ub]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [Xb]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [Bb]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [nb]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), Nb],
        [Ub]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [Eb]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [Qb]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [Yb]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [Ab]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [Sb]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [Pb]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [yb]: [Gb],
        [mb]: [Gb],
        [hb]: [Gb],
        [Vb]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [jb]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [Rb]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [vb]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [cb]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      pb = function(ff, tf, If, bf) {
        const ef = qb(ff, tf, If, bf),
          Lf = gb[ef];
        if (lI(Lf)) return null;
        for (let nf = 0; Lf.length > nf; nf++) {
          const tf = ff.match(Lf[nf]);
          if (tf) return parseFloat(tf[tf.length - 2])
        }
        return null
      },
      Fb = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), ff => [wb, ff && ff[1] || ""]],
        [new RegExp(ob, "i"), [ob, ""]],
        [new RegExp(Cb, "i"), [Cb, ""]],
        [Mb, [nb, ""]],
        [new RegExp(rb, "i"), (ff, tf) => {
          if (/Phone/.test(tf) || /WPDesktop/.test(tf)) return [Tb, ""];
          if (new RegExp(HI).test(tf) && !/IEMobile\b/.test(tf)) return ["Windows Mobile", ""];
          const If = /Windows NT ([0-9.]+)/i.exec(tf);
          if (If && If[1]) {
            let ff = Wb[If[1]] || "";
            return /arm/i.test(tf) && (ff = "RT"), [rb, ff]
          }
          return [rb, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, ff => ff && ff[3] ? ["iOS", [ff[3], ff[4], ff[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, ff => {
          let tf = "";
          return ff && ff.length >= 3 && (tf = lI(ff[2]) ? ff[3] : ff[2]), ["watchOS", tf]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), ff => ff && ff[2] ? [fb, [ff[2], ff[3], ff[4] || "0"].join(".")] : [fb, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, ff => {
          const tf = ["Mac OS X", ""];
          return ff && ff[1] && (tf[1] = [ff[1], ff[2], ff[3] || "0"].join(".")), tf
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      Hb = function(ff) {
        for (let tf = 0; Fb.length > tf; tf++) {
          const [If, bf] = Fb[tf], ef = If.exec(ff), Lf = ef && (OI(bf) ? bf(ef, ff) : bf);
          if (Lf) return Lf
        }
        return ["", ""]
      },
      fe = function(ff) {
        return ib.test(ff) ? ob : xb.test(ff) ? Cb : Zb.test(ff) ? wb : new RegExp(kb, "i").test(ff) ? kb : new RegExp("(Windows Phone|WPDesktop)", "i").test(ff) ? Tb : /iPad/.test(ff) ? bb : /iPod/.test(ff) ? "iPod Touch" : /iPhone/.test(ff) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(ff) ? eb : Mb.test(ff) ? nb : /(kobo)\s(ereader|touch)/i.test(ff) ? "Kobo" : new RegExp(Ob, "i").test(ff) ? Ob : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(ff) || /(kf[a-z]+)( bui|\)).+silk\//i.test(ff) ? "Kindle Fire" : /(Android|ZTE)/i.test(ff) ? new RegExp(HI).test(ff) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(ff) || /pixel[\daxl ]{1,6}/i.test(ff) && !/pixel c/i.test(ff) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(ff) || /lmy47v/i.test(ff) && !/QTAQZ3/i.test(ff) ? fb : Ib : new RegExp("(pda|Mobile)", "i").test(ff) ? Kb : new RegExp(tb, "i").test(ff) && !new RegExp("Tablet pc", "i").test(ff) ? lb : ""
      },
      te = function(ff, tf) {
        var If;
        const bf = fe(ff);
        return bf === bb || bf === Ib || "Kobo" === bf || "Kindle Fire" === bf || bf === lb ? tb : bf === ob || bf === wb || bf === Cb || bf === kb ? "Console" : bf === eb ? "Wearable" : bf ? HI : "Android" === (null == tf ? void 0 : tf.userAgentDataPlatform) && (null !== (If = null == tf ? void 0 : tf.maxTouchPoints) && void 0 !== If ? If : 0) > 0 ? 600 > Math.min(null !== (ef = null == tf ? void 0 : tf.screenWidth) && void 0 !== ef ? ef : 0, null !== (Lf = null == tf ? void 0 : tf.screenHeight) && void 0 !== Lf ? Lf : 0) / (null !== (nf = null == tf ? void 0 : tf.devicePixelRatio) && void 0 !== nf ? nf : 1) ? HI : tb : "Desktop";
        var ef, Lf, nf
      },
      Ie = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      be = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", Ie],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", Ie],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", Ie],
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
      ee = "[Truncated]",
      Le = "[Unserializable]";

    function ne(ff) {
      let tf = "";
      for (let If = 0; ff.length > If; If++) {
        const bf = ff.charCodeAt(If);
        if (55296 > bf || bf > 56319) tf += 56320 > bf || bf > 57343 ? ff[If] : "\ufffd";
        else {
          const bf = ff.charCodeAt(If + 1);
          56320 > bf || bf > 57343 ? tf += "\ufffd" : (tf += ff[If] + ff[If + 1], If++)
        }
      }
      return tf
    }

    function Ee(ff, tf) {
      if (!tf) return ff;
      let If = [];
      try {
        If = Object.keys(tf)
      } catch (ff) {
        If = []
      }
      for (const bf of If) {
        let If;
        try {
          If = tf[bf]
        } catch (ff) {
          If = Le
        }
        Object.defineProperty(ff, bf, {
          value: If,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return ff
    }
    Date, Date;
    const ae = 3e5;
    var de = class {
      record(ff) {
        if ("too-large" === ff.kind) return;
        if ("retry-later" !== ff.kind) return void this.reset();
        if (!ff.retryAfterMs) return;
        const tf = this.isOpen(),
          If = Date.now(),
          bf = Math.min(ff.retryAfterMs, ae);
        if (!tf) return this._installedAt = If, void(this._until = If + bf);
        this._until = Math.max(this._until, Math.min(If + bf, this._installedAt + ae))
      }
      remainingMs() {
        const ff = Date.now();
        if (this._installedAt - 5e3 > ff) return this.reset(), 0;
        const tf = Math.min(ae, Math.max(0, this._until - ff));
        return 0 === tf && this.reset(), tf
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
    const ce = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function se(ff, tf) {
      return "string" == typeof(If = ff) && ce.test(If) ? ff : tf();
      var If
    }

    function De(ff, tf) {
      const If = new Error(tf);
      try {
        Object.defineProperty(If, "name", {
          value: ff,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (ff) {}
      return If
    }

    function ze(ff) {
      return ff ? ff.split("#")[0] : ff
    }

    function ue(ff) {
      try {
        return ff()
      } catch (ff) {
        return
      }
    }

    function Xe(ff, tf) {
      const If = setTimeout(ff, tf);
      return null != If && If.unref && (null == If || If.unref()), If
    }

    function oe(ff, tf, If) {
      return Ce.apply(this, arguments)
    }

    function Ce() {
      return (Ce = MI((function*(ff, tf, If) {
        let bf;
        try {
          return yield Promise.race([ff, new Promise(((ff, ef) => {
            bf = Xe((() => {
              try {
                null == If || If(), ff()
              } catch (ff) {
                ef(ff)
              }
            }), tf)
          }))])
        } finally {
          clearTimeout(bf)
        }
      }))).apply(this, arguments)
    }

    function we(ff) {
      return we = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, we(ff)
    }

    function Ue(ff, tf, If) {
      return (tf = function(ff) {
        var tf = function(ff) {
          if ("object" != we(ff) || !ff) return ff;
          var tf = ff[Symbol.toPrimitive];
          if (void 0 !== tf) {
            var If = tf.call(ff, "string");
            if ("object" != we(If)) return If;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(ff)
        }(ff);
        return "symbol" == we(tf) ? tf : tf + ""
      }(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function Je(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function re(ff) {
      for (var tf = 1; arguments.length > tf; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? Je(Object(If), !0).forEach((function(tf) {
          Ue(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : Je(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }
    let Te, Oe, ke, Ke;

    function le(ff) {
      var tf;
      const If = globalThis._posthogChunkIds,
        bf = globalThis._debugIds;
      if (!If && !bf) return;
      const ef = If ? Object.keys(If) : [],
        Lf = bf ? Object.keys(bf) : [];
      if (Ke && Be(If, ef, Oe) && Be(bf, Lf, ke)) return Ke;
      Oe = If ? re({}, If) : void 0, ke = bf ? re({}, bf) : void 0, Ke = {}, null !== (tf = Te) && void 0 !== tf || (Te = {});
      const nf = (tf, If) => {
        for (const ef of tf) {
          const tf = If[ef];
          if (!tf) continue;
          const Lf = null == Te ? void 0 : Te[ef];
          if (Lf) {
            Ke[Lf] = tf;
            continue
          }
          const nf = ff(ef);
          for (let ff = nf.length - 1; ff >= 0; ff--) {
            var bf;
            const If = null === (bf = nf[ff]) || void 0 === bf ? void 0 : bf.filename;
            if (If) {
              Ke[If] = tf, Te[ef] = If;
              break
            }
          }
        }
      };
      return bf && nf(Lf, bf), If && nf(ef, If), Ke
    }

    function Be(ff, tf, If) {
      return ff && If ? tf.length === Object.keys(If).length && tf.every((tf => ff[tf] === If[tf])) : ff === If
    }
    var Qe = class {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = ff, this.stackParser = tf, this.modifiers = If
      }
      buildFromUnknown(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const If = tf && tf.mechanism || {
            handled: !0,
            type: "generic"
          },
          bf = this.buildCoercingContext(If, tf, 0).apply(ff),
          ef = this.buildParsingContext(tf),
          Lf = this.parseStacktrace(bf, ef);
        return {
          $exception_list: this.convertToExceptionList(Lf, If),
          $exception_level: "error"
        }
      }
      modifyFrames(ff) {
        var tf = this;
        return MI((function*() {
          for (const If of ff) If.stacktrace && If.stacktrace.frames && TI(If.stacktrace.frames) && (If.stacktrace.frames = yield tf.applyModifiers(If.stacktrace.frames));
          return ff
        }))()
      }
      coerceFallback(ff) {
        var tf;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (tf = ff.syntheticException) || void 0 === tf ? void 0 : tf.stack,
          synthetic: !0
        }
      }
      parseStacktrace(ff, tf) {
        var If;
        let bf, ef;
        if (null != ff.cause && (bf = this.parseStacktrace(ff.cause, tf)), "" != ff.stack && null != ff.stack) try {
          ef = this.applyChunkIds(this.stackParser(ff.stack, ff.synthetic ? tf.skipFirstLines : 0), tf.chunkIdMap)
        } catch (ff) {}
        return re(re({}, ff), {}, {
          cause: bf,
          stack: ef,
          errors: null === (If = ff.errors) || void 0 === If ? void 0 : If.map((ff => this.parseStacktrace(ff, tf)))
        })
      }
      applyChunkIds(ff, tf) {
        return ff.map((ff => (ff.filename && tf && (ff.chunk_id = tf[ff.filename]), ff)))
      }
      applyCoercers(ff, tf) {
        for (const If of this.coercers)
          if (If.match(ff)) return If.coerce(ff, tf);
        return this.coerceFallback(tf)
      }
      applyModifiers(ff) {
        var tf = this;
        return MI((function*() {
          let If = ff;
          for (const ff of tf.modifiers) If = yield ff(If);
          return If
        }))()
      }
      convertToExceptionList(ff, tf) {
        const If = [],
          bf = (ff, ef, Lf) => {
            var nf;
            const Ef = If.length,
              af = void 0 === ef ? re(re({
                type: "string" == typeof tf.type && tf.type.length > 0 ? tf.type : "generic"
              }, "boolean" == typeof tf.handled ? {
                handled: tf.handled
              } : void 0 === tf.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof tf.synthetic ? tf.synthetic : ff.synthetic,
                exception_id: Ef
              }) : {
                type: "chained",
                source: Lf,
                synthetic: ff.synthetic,
                exception_id: Ef,
                parent_id: ef
              },
              df = {
                type: ff.type,
                value: ff.value,
                mechanism: af
              };
            ff.stack && (df.stacktrace = {
              type: "raw",
              frames: ff.stack
            }), If.push(df), ff.cause && bf(ff.cause, Ef, "cause");
            for (const tf of null !== (nf = ff.errors) && void 0 !== nf ? nf : []) bf(tf, Ef, "member")
          };
        return bf(ff), If
      }
      buildParsingContext(ff) {
        var tf;
        return {
          chunkIdMap: le(this.stackParser),
          skipFirstLines: null !== (tf = ff.skipFirstLines) && void 0 !== tf ? tf : 1
        }
      }
      getAggregateErrors(ff) {
        try {
          if (hI(ff)) {
            let If = Object.getPrototypeOf(ff);
            for (let bf = 0; If && 100 > bf; bf++) {
              var tf;
              const bf = null === (tf = Object.getOwnPropertyDescriptor(If, "constructor")) || void 0 === tf ? void 0 : tf.value;
              if ("function" == typeof bf && "AggregateError" === bf.name) {
                const tf = ff.errors;
                return TI(tf) ? tf : void 0
              }
              If = Object.getPrototypeOf(If)
            }
          }
        } catch (ff) {}
      }
      buildCoercingContext(ff, tf) {
        var If = this;
        let bf = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          ef = 0,
          Lf = 0,
          nf = !1;
        const Ef = new Set,
          af = [],
          df = {},
          sf = function(ff, tf) {
            let bf = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const sf = Df(tf, bf),
              zf = sf.apply;
            if (sf.apply = tf => {
                af.push(ff);
                try {
                  return zf(tf)
                } finally {
                  af.pop()
                }
              }, bf > 4 || bf > 0 && -1 !== af.indexOf(ff)) return If.coerceFallback(sf);
            const uf = "object" == typeof ff && null !== ff || "function" == typeof ff;
            if (0 === bf && ef >= 50 || uf && Ef.has(ff)) return;
            uf && Ef.add(ff), 0 === bf && ef++;
            const Xf = If.getAggregateErrors(ff);
            let of, Cf;
            nf || (nf = !!Xf);
            try {
              if (of = If.applyCoercers(ff, sf), !of) throw df
            } catch (ff) {
              if (ff === df) return void(0 === bf && ef--);
              if (!nf) throw ff;
              of = If.coerceFallback(sf)
            }
            if (!Xf || ef >= 50) return of;
            try {
              Cf = Xf.length
            } catch (ff) {
              return of
            }
            if (!Number.isInteger(Cf) || 0 > Cf || Cf > 4294967295) return of;
            const wf = [];
            for (let nf = 0; 50 > ef && 1e3 > Lf && Cf > nf; nf++) {
              let bf;
              Lf++;
              try {
                bf = sf.next(Xf[nf])
              } catch (ff) {
                ef++, bf = If.coerceFallback(Df(tf + 1))
              }
              bf && wf.push(bf)
            }
            return re(re({}, of), {}, {
              errors: wf
            })
          },
          Df = function(If) {
            let bf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return re(re({}, tf), {}, {
              syntheticException: 0 == If ? tf.syntheticException : void 0,
              mechanism: 0 == If ? ff : {},
              apply(ff) {
                const tf = sf(ff, If, bf + 1);
                if (!tf) throw df;
                return tf
              },
              next: ff => sf(ff, If + 1)
            })
          },
          zf = Df(bf);
        return re(re({}, zf), {}, {
          apply: ff => {
            var tf;
            return null !== (tf = sf(ff, bf)) && void 0 !== tf ? tf : this.coerceFallback(zf)
          }
        })
      }
    };
    const Ye = /^([a-z][a-z0-9.+-]+):/i,
      Ae = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function Se(ff) {
      if (!ff || "<anonymous>" === ff) return !1;
      const tf = Ye.exec(ff);
      return !tf || Ae.includes(tf[1].toLowerCase())
    }

    function Ve(ff, tf, If, bf, ef) {
      const Lf = {
        platform: ff,
        filename: tf,
        function: "<anonymous>" === If ? "?" : If,
        in_app: Se(tf)
      };
      return lI(bf) || (Lf.lineno = bf), lI(ef) || (Lf.colno = ef), Lf
    }
    const je = (ff, tf) => {
        const If = -1 !== ff.indexOf("safari-extension"),
          bf = -1 !== ff.indexOf("safari-web-extension");
        return If || bf ? [-1 !== ff.indexOf("@") ? ff.split("@")[0] : "?", If ? `safari-extension:${tf}` : `safari-web-extension:${tf}`] : [ff, tf]
      },
      Re = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      Pe = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      ye = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      me = (ff, tf) => {
        const If = Re.exec(ff);
        if (If) {
          const [, ff, bf, ef] = If;
          return Ve(tf, ff, "?", +bf, +ef)
        }
        const bf = Pe.exec(ff);
        if (bf) {
          if (bf[2] && 0 === bf[2].indexOf("eval")) {
            const ff = ye.exec(bf[2]);
            ff && (bf[2] = ff[1], bf[3] = ff[2], bf[4] = ff[3])
          }
          const [ff, If] = je(bf[1] || "?", bf[2]);
          return Ve(tf, If, ff, bf[3] ? +bf[3] : void 0, bf[4] ? +bf[4] : void 0)
        }
      },
      he = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      ve = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      Ne = (ff, tf) => {
        const If = he.exec(ff);
        if (If) {
          if (If[3] && If[3].indexOf(" > eval") > -1) {
            const ff = ve.exec(If[3]);
            ff && (If[1] = If[1] || "eval", If[3] = ff[1], If[4] = ff[2], If[5] = "")
          }
          let ff = If[3],
            bf = If[1] || "?";
          return [bf, ff] = je(bf, ff), Ve(tf, ff, bf, If[4] ? +If[4] : void 0, If[5] ? +If[5] : void 0)
        }
      },
      Ge = /\(error: (.*)\)/;

    function Ze(ff, tf) {
      return ff.filename === tf.filename && ff.function === tf.function && ff.module === tf.module && ff.lineno === tf.lineno && ff.colno === tf.colno
    }

    function xe(ff) {
      for (let tf = 1; 10 >= tf; tf++) {
        const If = ff.length - 2 * tf;
        if (0 > If) break;
        let bf = !0;
        for (let ef = 0; tf > ef; ef++)
          if (!Ze(ff[If + ef], ff[If + tf + ef])) {
            bf = !1;
            break
          } if (bf) {
          for (let bf = 0; tf > bf; bf++) ff[If + bf] = ff[If + tf + bf];
          return ff.length = If + tf, {
            start: If,
            length: tf
          }
        }
      }
    }

    function ie(ff, tf) {
      const If = tf.start + tf.length,
        bf = We(ff, tf);
      bf && ff.splice(If + bf === ff.length ? If : tf.start, bf)
    }

    function Me(ff, tf) {
      let If = tf.start;
      for (; If > 0 && Ze(ff[If - 1], ff[If - 1 + tf.length]);) If--;
      return tf.start - If
    }

    function We(ff, tf) {
      const If = tf.start + tf.length;
      let bf = If;
      for (; ff.length > bf && Ze(ff[bf], ff[bf - tf.length]);) bf++;
      return bf - If
    }

    function qe(ff, tf) {
      const If = tf[0];
      let bf = ff.length - (If ? Me(ff, If) : 0);
      for (const ef of tf) bf -= We(ff, ef);
      return bf
    }

    function ge(ff, tf, If) {
      for (let bf = 0; ff.length > bf; bf++) {
        const ef = ff[(tf + bf) % ff.length],
          Lf = ff[(If + bf) % ff.length];
        if (ef !== Lf) return Lf > ef
      }
      return !1
    }
    var pe = class {
        match(ff) {
          return this.isDOMException(ff) || this.isDOMError(ff)
        }
        coerce(ff, tf) {
          const If = BI(ff.stack);
          return {
            type: this.getType(ff),
            value: this.getValue(ff),
            stack: If ? ff.stack : void 0,
            cause: ff.cause ? tf.next(ff.cause) : void 0,
            synthetic: !1
          }
        }
        getType(ff) {
          return this.isDOMError(ff) ? "DOMError" : "DOMException"
        }
        getValue(ff) {
          const tf = ff.name || (this.isDOMError(ff) ? "DOMError" : "DOMException");
          return ff.message ? `${tf}: ${ff.message}` : tf
        }
        isDOMException(ff) {
          return mI(ff, "DOMException")
        }
        isDOMError(ff) {
          return mI(ff, "DOMError")
        }
      },
      Fe = class {
        match(ff) {
          return hI(ff)
        }
        coerce(ff, tf) {
          var If;
          const bf = this.getStack(ff),
            ef = void 0 === bf ? null === (If = tf.syntheticException) || void 0 === If ? void 0 : If.stack : void 0,
            Lf = !!ef;
          return {
            type: this.getType(ff),
            value: this.getMessage(ff, tf),
            stack: null != bf ? bf : ef,
            cause: ff.cause ? tf.next(ff.cause) : void 0,
            synthetic: Lf
          }
        }
        getType(ff) {
          return ff.name || ff.constructor.name
        }
        getMessage(ff, tf) {
          const If = ff.message;
          return String(If.error && "string" == typeof If.error.message ? If.error.message : If)
        }
        getStack(ff) {
          try {
            const tf = ff.stacktrace;
            if ("string" == typeof tf && tf.length > 0) return tf;
            const If = ff.stack;
            return "string" == typeof If && If.length > 0 ? If : void 0
          } catch (ff) {
            return
          }
        }
      },
      He = class {
        match(ff) {
          return !!mI(ff, "ErrorEvent") && (null != ff.error || this._hasUsableMessage(ff))
        }
        coerce(ff, tf) {
          var If;
          if (null != ff.error) return tf.apply(ff.error);
          const bf = tf.apply(ff.message);
          return re(re({}, bf), {}, {
            stack: null !== (If = this._buildLocationStack(ff)) && void 0 !== If ? If : bf.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(ff) {
          return BI(ff.message) && ff.message.length > 0
        }
        _buildLocationStack(ff) {
          var tf, If;
          const bf = ff,
            ef = null !== (tf = bf.lineno) && void 0 !== tf ? tf : 0,
            Lf = null !== (If = bf.colno) && void 0 !== If ? If : 0;
          if (BI(bf.filename) && 0 !== bf.filename.length && 0 !== ef) return `Error\n    at ${bf.filename}:${ef}:${Lf}`
        }
      };
    const fL = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var tL = class {
      match(ff) {
        return "string" == typeof ff
      }
      coerce(ff, tf) {
        var If;
        const [bf, ef] = this.getInfos(ff);
        return {
          type: null != bf ? bf : "Error",
          value: null != ef ? ef : ff,
          stack: null === (If = tf.syntheticException) || void 0 === If ? void 0 : If.stack,
          synthetic: !0
        }
      }
      getInfos(ff) {
        let tf = "Error",
          If = ff;
        const bf = ff.match(fL);
        return bf && (tf = bf[1], If = bf[2]), [tf, If]
      }
    };
    const IL = ["fatal", "error", "warning", "log", "info", "debug"];

    function bL(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const If = Object.keys(ff);
      if (If.sort(), !If.length) return "[object has no keys]";
      for (let bf = If.length; bf > 0; bf--) {
        const ff = If.slice(0, bf).join(", ");
        if (tf >= ff.length) return bf === If.length ? ff : ff.length > tf ? `${ff.slice(0,tf)}...` : ff
      }
      return ""
    }
    var eL = class {
        match(ff) {
          return "object" == typeof ff && null !== ff
        }
        coerce(ff, tf) {
          var If, bf;
          const ef = this.getErrorPropertyFromObject(ff);
          return ef ? tf.apply(ef) : {
            type: this.getType(ff),
            value: this.getValue(ff),
            stack: null !== (If = this.getStack(ff)) && void 0 !== If ? If : null === (bf = tf.syntheticException) || void 0 === bf ? void 0 : bf.stack,
            level: this.isSeverityLevel(ff.level) ? ff.level : "error",
            synthetic: !0
          }
        }
        getType(ff) {
          if (vI(ff)) return ff.constructor.name;
          const tf = "name" in ff ? ff.name : void 0;
          return BI(tf) && !QI(tf) ? tf : "Error"
        }
        getValue(ff) {
          if ("name" in ff && "string" == typeof ff.name) {
            let tf = `'${ff.name}' captured as exception`;
            return "message" in ff && "string" == typeof ff.message && (tf += ` with message: '${ff.message}'`), tf
          }
          if ("message" in ff && "string" == typeof ff.message) return ff.message;
          const tf = this.getObjectClassName(ff);
          return `${tf&&"Object"!==tf?`'${tf}'`:"Object"} captured as exception with keys: ${bL(ff)}`
        }
        isSeverityLevel(ff) {
          return BI(ff) && !QI(ff) && IL.indexOf(ff) >= 0
        }
        getStack(ff) {
          try {
            return BI(ff.stacktrace) && ff.stacktrace.length > 0 ? ff.stacktrace : BI(ff.stack) && ff.stack.length > 0 ? ff.stack : void 0
          } catch (ff) {
            return
          }
        }
        getErrorPropertyFromObject(ff) {
          for (const tf in ff)
            if ({}.hasOwnProperty.call(ff, tf)) {
              const If = ff[tf];
              if (hI(If)) return If
            }
        }
        getObjectClassName(ff) {
          try {
            const tf = Object.getPrototypeOf(ff);
            return tf ? tf.constructor.name : void 0
          } catch (ff) {
            return
          }
        }
      },
      LL = class {
        match(ff) {
          return vI(ff)
        }
        coerce(ff, tf) {
          var If;
          const bf = ff.constructor.name;
          return {
            type: bf,
            value: `${bf} captured as exception with keys: ${bL(ff)}`,
            stack: null === (If = tf.syntheticException) || void 0 === If ? void 0 : If.stack,
            synthetic: !0
          }
        }
      },
      nL = class {
        match(ff) {
          return yI(ff)
        }
        coerce(ff, tf) {
          var If;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(ff)}`,
            stack: null === (If = tf.syntheticException) || void 0 === If ? void 0 : If.stack,
            synthetic: !0
          }
        }
      },
      EL = class {
        match(ff) {
          return mI(ff, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(ff)
        }
        isCustomEventWrappingRejection(ff) {
          if (!vI(ff)) return !1;
          try {
            const tf = ff.detail;
            return null != tf && "object" == typeof tf && "reason" in tf
          } catch (ff) {
            return !1
          }
        }
        coerce(ff, tf) {
          var If;
          const bf = this.getUnhandledRejectionReason(ff);
          return yI(bf) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(bf)}`,
            stack: null === (If = tf.syntheticException) || void 0 === If ? void 0 : If.stack,
            synthetic: !0
          } : tf.apply(bf)
        }
        getUnhandledRejectionReason(ff) {
          try {
            if ("reason" in ff) return ff.reason;
            if ("detail" in ff && null != ff.detail && "object" == typeof ff.detail && "reason" in ff.detail) return ff.detail.reason
          } catch (ff) {}
          return ff
        }
      };
    const aL = "$message",
      dL = "$timestamp",
      cL = new Set([aL, dL]),
      sL = {
        enabled: !0,
        max_bytes: 32768
      };

    function DL(ff) {
      var tf;
      return ff ? {
        enabled: null !== (tf = ff.enabled) && void 0 !== tf ? tf : sL.enabled,
        max_bytes: uL(ff.max_bytes, sL.max_bytes)
      } : re({}, sL)
    }
    var zL = class {
      constructor(ff) {
        this._entries = [], this._totalBytes = 0, this._config = DL(ff)
      }
      setConfig(ff) {
        this._config = DL(ff), this._trimToMaxBytes()
      }
      add(ff) {
        const tf = function(ff) {
          let tf;
          try {
            tf = wI(ff)
          } catch (ff) {
            return
          }
          try {
            const ff = JSON.parse(tf);
            if (!kI(ff)) return;
            const If = ff,
              bf = If[aL],
              ef = If[dL];
            if (!BI(bf) || 0 === bf.trim().length) return;
            if (!BI(ef) && !SI(ef)) return;
            return {
              step: If,
              json: tf
            }
          } catch (ff) {
            return
          }
        }(ff);
        if (!tf) return;
        const If = function(ff) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(ff).length;
          const tf = encodeURIComponent(ff);
          let If = 0;
          for (let bf = 0; tf.length > bf; bf++) "%" === tf[bf] ? (If += 1, bf += 2) : If += 1;
          return If
        }(tf.json);
        If > this._config.max_bytes || (this._entries.push({
          step: tf.step,
          bytes: If
        }), this._totalBytes += If, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((ff => ff.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const ff = this._entries.shift();
          ff && (this._totalBytes -= ff.bytes)
        }
      }
    };

    function uL(ff, tf) {
      if (!SI(ff) || 1 / 0 === ff || -1 / 0 === ff) return tf;
      const If = Math.floor(ff);
      return 0 > If ? tf : If
    }
    const XL = ff => {
      if ("string" != typeof ff) return ff;
      try {
        return JSON.parse(ff)
      } catch (ef) {
        return ff
      }
    };

    function oL(ff) {
      return "string" == typeof ff || ff
    }

    function CL(ff) {
      return "string" == typeof ff ? ff : void 0
    }
    const wL = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      UL = "NativeGzipValidationError",
      JL = ff => ff.length >= 2 && 31 === ff[0] && 139 === ff[1],
      rL = (ff, tf) => ff === DI.GZipJS || tf === DI.GZipJS || "gzip" === tf,
      TL = ff => !(!ff || "object" != typeof ff) && "NotReadableError" === ("name" in ff ? String(ff.name) : "");
    let OL;
    const kL = ff => {
        throw De(UL, `Native gzip produced invalid output: ${ff}`)
      },
      KL = (lL = MI((function*(ff, tf) {
        18 > ff.size && kL("too-short");
        const If = new Uint8Array(yield ff.slice(0, 10).arrayBuffer());
        JL(If) && 8 === If[2] || kL("invalid-header");
        const bf = new DataView(yield ff.slice(ff.size - 8).arrayBuffer());
        bf.getUint32(0, !0) !== (ff => {
          const tf = (() => {
            if (OL) return OL;
            OL = [];
            for (let ff = 0; 256 > ff; ff++) {
              let tf = ff;
              for (let ff = 0; 8 > ff; ff++) tf = 1 & tf ? 3988292384 ^ tf >>> 1 : tf >>> 1;
              OL[ff] = tf >>> 0
            }
            return OL
          })();
          let If = 4294967295;
          for (let bf = 0; ff.length > bf; bf++) If = tf[255 & (If ^ ff[bf])] ^ If >>> 8;
          return (4294967295 ^ If) >>> 0
        })(tf) && kL("invalid-crc");
        const ef = tf.length >>> 0;
        bf.getUint32(4, !0) !== ef && kL("invalid-size")
      })), function(ff, tf) {
        return lL.apply(this, arguments)
      });
    var lL;

    function BL() {
      return BL = MI((function*(ff) {
        let tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          If = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const tf = (new TextEncoder).encode(ff),
            If = new globalThis.CompressionStream("gzip"),
            ef = If.writable.getWriter(),
            Lf = ef.write(tf).then((() => ef.close())).catch((bf = MI((function*(ff) {
              try {
                yield ef.abort(ff)
              } catch (ff) {}
              throw ff
            })), function(ff) {
              return bf.apply(this, arguments)
            })),
            nf = new Response(If.readable).blob(),
            [Ef] = yield Promise.all([nf, Lf]);
          return yield KL(Ef, tf), Ef
        } catch (ff) {
          if (null == If ? void 0 : If.rethrow) throw ff;
          return tf && console.error("Failed to gzip compress data", ff), null
        }
        var bf
      })), BL.apply(this, arguments)
    }

    function QL(ff, tf) {
      if (null == ff) return {};
      var If, bf, ef = function(ff, tf) {
        if (null == ff) return {};
        var If = {};
        for (var bf in ff)
          if ({}.hasOwnProperty.call(ff, bf)) {
            if (tf.includes(bf)) continue;
            If[bf] = ff[bf]
          } return If
      }(ff, tf);
      if (Object.getOwnPropertySymbols) {
        var Lf = Object.getOwnPropertySymbols(ff);
        for (bf = 0; Lf.length > bf; bf++) tf.includes(If = Lf[bf]) || {}.propertyIsEnumerable.call(ff, If) && (ef[If] = ff[If])
      }
      return ef
    }
    const YL = "[redacted]",
      AL = /^[A-Za-z0-9+/\n\r]+=*$/,
      SL = /^[A-Za-z0-9_-]+={0,2}$/,
      VL = /[-_]/,
      jL = /^data:[^,\s]*;base64,/i,
      RL = /^[A-Za-z0-9+/_-]+={0,2}$/,
      PL = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      yL = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      mL = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      hL = /[\s<>"]/,
      vL = new RegExp(mL.source, "i"),
      NL = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      GL = new RegExp(`^${NL.source}`, "i"),
      ZL = new RegExp(NL.source, "gi"),
      xL = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      iL = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      ML = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      WL = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      qL = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      gL = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      pL = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      FL = /\b\d(?:[ ./-]?\d){12,}\b/g,
      HL = /\d+/g,
      fn = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      tn = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function In(ff) {
      return function(ff) {
        return yL.test(ff)
      }(ff) || xL.test(ff) || iL.test(ff)
    }

    function bn(ff) {
      return ff.split("&", 129).length > 128
    }

    function en(ff, tf, If) {
      return In(ff) || tf.includes(";") && function(ff) {
        return ff.split(";").some((ff => In(ff.split("=", 1)[0])))
      }(tf) ? YL : vL.test(tf) ? If ? cn(tf, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : YL : tf
    }

    function Ln(ff, tf) {
      const If = new URLSearchParams;
      let bf = !1,
        ef = !1;
      for (const [Lf, nf] of new URLSearchParams(ff)) {
        const ff = sn(Lf),
          Ef = sn(nf);
        bf || (bf = ff !== Lf || Ef !== nf);
        const af = en(ff, Ef, tf);
        bf || (bf = af !== Ef), ef = In(ff) || af !== Ef, If.append(ff, af)
      }
      return {
        changed: bf,
        lastFieldSensitive: ef,
        serialized: If.toString()
      }
    }

    function nn(ff, tf) {
      if (!ff.includes("=")) return {
        value: En(ff, tf),
        lastFieldSensitive: !1
      };
      const If = Ln(ff, tf);
      return {
        value: If.changed ? If.serialized : ff,
        lastFieldSensitive: If.lastFieldSensitive
      }
    }

    function En(ff, tf) {
      return tf ? cn(ff, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : vL.test(ff) ? YL : ff
    }

    function an(ff, tf, If) {
      return "#" === ff ? !tf.fragment && (tf.fragment = !0) : "?" === ff && (tf.fragment ? "=" !== If && !tf.fragmentQuery && (tf.fragmentQuery = !0) : !tf.query && (tf.query = !0))
    }

    function dn(ff, tf) {
      var If;
      if (ff.length > 8192 && GL.test(ff)) return YL;
      const {
        address: bf,
        suffix: ef
      } = tf.stripPunctuation ? function(ff) {
        let tf = ff.length;
        for (; tf > 0 && ".,;:!?)]}'".includes(ff[tf - 1]);) tf--;
        return {
          address: ff.slice(0, tf),
          suffix: ff.slice(tf)
        }
      }(ff) : {
        address: ff,
        suffix: ""
      };
      let Lf;
      try {
        Lf = new URL(bf)
      } catch (ff) {
        return YL + ef
      }
      const nf = Lf.search.slice(1),
        Ef = "" !== Lf.hash,
        af = function(ff) {
          const tf = ff.slice(1),
            If = tf.indexOf("?");
          return 0 > If ? {
            head: tf,
            tail: null
          } : {
            head: tf.slice(0, If),
            tail: tf.slice(If + 1)
          }
        }(Lf.hash);
      if (bn(nf) || bn(af.head) || bn(null !== (If = af.tail) && void 0 !== If ? If : "")) return YL + ef;
      let df = !1;
      (Lf.username || Lf.password) && (Lf.username = YL, Lf.password = "", df = !0);
      const sf = Ln(nf, tf.allowNestedUrls);
      sf.changed && (Lf.search = sf.serialized, df = !0);
      const Df = nn(af.head, tf.allowNestedUrls),
        zf = null === af.tail ? null : (uf = af.tail, Df.lastFieldSensitive ? {
          value: "" === uf ? "" : YL,
          lastFieldSensitive: !0
        } : nn(uf, tf.allowNestedUrls));
      var uf;
      const Xf = null === zf ? Df.value : `${Df.value}?${zf.value}`;
      Xf !== Lf.hash.slice(1) && (Lf.hash = Xf, df = !0);
      const of = Ef ? null != zf ? zf : Df : sf;
      return (df ? sn(Lf.toString()) : bf) + (of.lastFieldSensitive ? "" : ef)
    }

    function cn(ff, tf) {
      return ff.replace(mL, (If => function(ff, tf) {
        const If = function(ff) {
          if (!ff.includes("://")) return [];
          const tf = [...ff.matchAll(ZL)].map((ff => ff.index)),
            If = [],
            bf = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let ef = 0,
            Lf = !1,
            nf = "";
          for (let Ef = 0; ff.length > Ef && tf.length > ef; Ef++) {
            tf[ef] === Ef && (Ef > 0 && "=" !== nf && If.push(Ef), ef++);
            const af = ff[Ef];
            an(af, bf, nf) ? (nf = af, Lf = !0) : Lf && "=&".includes(af) && (nf = af)
          }
          return If
        }(ff);
        if (0 === If.length) return dn(ff, tf);
        let bf = "",
          ef = 0;
        for (const Lf of If) bf += dn(ff.slice(ef, Lf), re(re({}, tf), {}, {
          stripPunctuation: !1
        })), ef = Lf;
        return bf + dn(ff.slice(ef), tf)
      }(If, re(re({}, tf), {}, {
        stripPunctuation: tf.stripPunctuation && If.length !== ff.length
      }))))
    }

    function sn(ff) {
      return ff.replace(PL, YL)
    }

    function Dn(ff) {
      let tf = 0,
        If = !1;
      for (let bf = ff.length - 1; bf >= 0; bf--) {
        let ef = ff.charCodeAt(bf) - 48;
        if (0 > ef || ef > 9) return !1;
        If && (ef *= 2, ef > 9 && (ef -= 9)), tf += ef, If = !If
      }
      return tf % 10 == 0
    }

    function zn(ff) {
      const tf = [];
      for (let Lf = HL.exec(ff); null !== Lf; Lf = HL.exec(ff)) tf.push({
        digits: Lf[0],
        start: Lf.index,
        end: Lf.index + Lf[0].length
      });
      let If = "",
        bf = 0,
        ef = 0;
      for (; tf.length > ef;) {
        let Lf = "",
          nf = -1;
        for (let ff = ef; tf.length > ff && (Lf += tf[ff].digits, 19 >= Lf.length); ff++) Lf.length >= 13 && Dn(Lf) && (nf = ff);
        0 > nf ? ef++ : (If += ff.slice(bf, tf[ef].start) + YL, bf = tf[nf].end, ef = nf + 1)
      }
      return If + ff.slice(bf)
    }
    const un = {}.propertyIsEnumerable;

    function Xn(ff, tf) {
      try {
        return Un(ff, tf, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (ff) {
        return []
      }
    }

    function Cn(ff, tf, If, bf) {
      if (0 >= If.remainingNodes) return {
        stringValue: ee
      };
      if (If.remainingNodes--, jI(ff)) return {
        boolValue: ff
      };
      if ("bigint" == typeof ff) return function(ff, tf) {
        const If = ff.toString(),
          bf = BigInt("9223372036854775808");
        return ff >= bf || -bf > ff ? (null == tf || tf.debug(`Attribute ${If} is outside the int64 range; encoding it as a string`), {
          stringValue: If
        }) : {
          intValue: If
        }
      }(ff, tf);
      if ("number" == typeof ff) {
        if (!Number.isFinite(ff)) return {
          stringValue: String(ff)
        };
        if (Number.isInteger(ff)) {
          if (Number.isSafeInteger(ff)) return {
            intValue: String(ff)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(ff)
          };
          const If = BigInt(ff).toString();
          return ff >= 0x8000000000000000 || -0x8000000000000000 > ff ? (null == tf || tf.debug(`Attribute ${If} is outside the int64 range; encoding it as a string`), {
            stringValue: If
          }) : {
            intValue: If
          }
        }
        return {
          doubleValue: ff
        }
      }
      if ("string" == typeof ff) return {
        stringValue: ne(ff)
      };
      if ("function" == typeof ff) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof ff) return {
        stringValue: String(ff)
      };
      if ("object" == typeof ff && null !== ff) {
        if (If.ancestors.has(ff)) return {
          stringValue: "[Circular]"
        };
        if (bf >= 20) return {
          stringValue: ee
        };
        if (ff instanceof Date) {
          const tf = ff.getTime(),
            If = Number.isFinite(tf) ? ff.toISOString() : String(ff);
          return {
            stringValue: "string" == typeof If ? ne(If) : String(If)
          }
        }
        If.ancestors.add(ff);
        try {
          try {
            const ef = ff.toJSON;
            if ("function" == typeof ef) return Cn(ef.call(ff), tf, If, bf + 1)
          } catch (ff) {}
          return TI(ff) ? {
            arrayValue: {
              values: wn(ff, tf, If, bf + 1)
            }
          } : {
            kvlistValue: {
              values: Un(ff, tf, If, bf + 1)
            }
          }
        } finally {
          If.ancestors.delete(ff)
        }
      }
      return {
        stringValue: ne(String(ff))
      }
    }

    function wn(ff, tf, If, bf) {
      const ef = [],
        Lf = Math.min(ff.length, 1e3);
      let nf = 0;
      for (; Lf > nf && If.remainingNodes > 0; nf++) try {
        const Lf = nf in ff ? ff[nf] : void 0;
        if (AI(Lf)) continue;
        ef.push(Cn(Lf, tf, If, bf))
      } catch (ff) {
        ef.push({
          stringValue: Le
        })
      }
      return ff.length > nf && ef.push({
        stringValue: ee
      }), ef
    }

    function Un(ff, tf, If, bf) {
      const ef = [];
      for (const Lf in ff)
        if (un.call(ff, Lf)) {
          if (!Lf) {
            null == tf || tf.debug("Dropping an attribute with an empty key");
            continue
          }
          if (ef.length >= 1e3 || 0 >= If.remainingNodes) {
            null == tf || tf.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const nf = ff[Lf];
            if (YI(nf) || lI(nf)) continue;
            ef.push({
              key: ne(Lf),
              value: Cn(nf, tf, If, bf)
            })
          } catch (ff) {
            ef.push({
              key: ne(Lf),
              value: {
                stringValue: Le
              }
            })
          }
        } return ef
    }

    function Jn(ff, tf, If) {
      return re(re(re(re({}, Ee({}, ff.resourceAttributes)), {}, {
        "service.name": ff.serviceName || "unknown_service"
      }, ff.environment && {
        "deployment.environment": ff.environment
      }), ff.serviceVersion && {
        "service.version": ff.serviceVersion
      }), {}, {
        "telemetry.sdk.name": tf,
        "telemetry.sdk.version": If
      })
    }
    const rn = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function Tn(ff, tf) {
      const If = Ee({}, ff),
        bf = {};
      for (const ef of rn)({}).hasOwnProperty.call(If, ef) && (bf[ef] = If[ef], delete If[ef]);
      return [...Xn(If, tf), ...Xn(bf, tf)]
    }
    const On = {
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
      kn = {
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
      Kn = kn.info;

    function Bn(ff) {
      try {
        return ne(String(ff))
      } catch (ff) {
        return Le
      }
    }

    function Qn(ff, tf, If, bf) {
      const ef = ff.level || "info",
        {
          text: Lf,
          number: nf
        } = kn[ef] || Kn,
        Ef = function() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(ff) + "000000"
        }(SI(bf) ? bf : void 0),
        af = {};
      tf.distinctId && (af.posthogDistinctId = tf.distinctId), tf.sessionId && (af.sessionId = tf.sessionId), tf.windowId && (af["window.id"] = tf.windowId), AI(tf.sessionStartTimestamp) || (af.sessionStartTimestamp = String(tf.sessionStartTimestamp)), AI(tf.lastActivityTimestamp) || (af.lastActivityTimestamp = String(tf.lastActivityTimestamp)), tf.currentUrl && (af["url.full"] = tf.currentUrl), tf.screenName && (af["screen.name"] = tf.screenName), tf.appState && (af["app.state"] = tf.appState), tf.activeFeatureFlags && tf.activeFeatureFlags.length > 0 && (af.feature_flags = tf.activeFeatureFlags);
      const df = re({}, af),
        sf = ff.attributes;
      if (sf) {
        let ff = [];
        try {
          ff = Object.keys(sf)
        } catch (tf) {
          ff = []
        }
        for (const If of ff) {
          let ff;
          try {
            ff = sf[If]
          } catch (tf) {
            ff = Le
          }
          Object.defineProperty(df, If, {
            value: ff,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const Df = {
        timeUnixNano: Ef,
        observedTimeUnixNano: Ef,
        severityNumber: nf,
        severityText: Lf,
        body: {
          stringValue: Bn(ff.body)
        },
        attributes: Xn(df, If)
      };
      return ff.trace_id && (Df.traceId = ff.trace_id), ff.span_id && (Df.spanId = ff.span_id), lI(ff.trace_flags) || (Df.flags = ff.trace_flags), Df
    }

    function Yn(ff, tf, If) {
      return Jn(ff, tf, If)
    }

    function An(ff, tf, If, bf) {
      return {
        resourceLogs: [{
          resource: {
            attributes: Tn(tf)
          },
          scopeLogs: [{
            scope: {
              name: If,
              version: bf
            },
            logRecords: ff
          }]
        }]
      }
    }
    var Sn = class {
      constructor(ff) {
        this._onFire = ff, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(ff) {
        this.clear(), this._firesAt = Date.now() + ff, this._timer = Xe((() => {
          this._timer = void 0, this._onFire()
        }), ff)
      }
      armNoEarlierThan(ff) {
        this._timer && Date.now() + ff <= this._firesAt || this.arm(ff)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function Vn() {
      return .75 + .5 * Math.random()
    }

    function jn(ff, tf, If, bf) {
      const ef = Math.min(Math.max(0, tf - 1), 6),
        Lf = ff * Math.pow(2, ef);
      return Math.round((void 0 === bf ? Lf : Math.min(Lf, Math.max(bf, ff))) * If)
    }
    var Rn = class {
      constructor(ff, tf, If, bf, ef) {
        let Lf = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          nf = arguments.length > 6 ? arguments[6] : void 0;
        var Ef;
        this._instance = ff, this._config = tf, this._logger = If, this._getContext = bf, this._onReady = ef, this._waitForStoragePersist = Lf, this._scopeName = nf, this._flushTimer = new Sn((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new de, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = tf.maxBufferSize, this._maxQueueSize = Math.max(null !== (Ef = tf.maxQueueSize) && void 0 !== Ef ? Ef : tf.maxBufferSize, tf.maxBufferSize), this._flushIntervalMs = tf.flushIntervalMs, this._maxBatchRecordsPerPost = tf.maxBatchRecordsPerPost, this._rateCapWindowMs = tf.rateCapWindowMs, this._maxLogsPerInterval = tf.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(sI.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(ff, tf) {
        var If;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == ff ? void 0 : ff.body)) return;
        const bf = this._runBeforeSend(ff);
        if (null === bf) return;
        if (!bf.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const ef = {
          record: Qn(bf, null !== (If = null == tf ? void 0 : tf.context) && void 0 !== If ? If : this._getContext(), this._logger, null == tf ? void 0 : tf.occurredAtMs)
        };
        this._onReady((() => this._enqueue(ef)))
      }
      _runBeforeSend(ff) {
        const tf = this._config.beforeSend;
        if (!tf) return ff;
        const If = TI(tf) ? tf : [tf];
        let bf = ff;
        for (const ef of If) try {
          const ff = ef(bf);
          if (!ff) return this._logger.info("Log was rejected in beforeSend function"), null;
          bf = ff
        } catch (ff) {
          return this._logger.error("Error in beforeSend function for log:", ff), null
        }
        return bf
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const ff = Date.now(),
          tf = ff - this._intervalWindowStart;
        return this._rateCapWindowMs > tf && tf >= 0 || (this._intervalWindowStart = ff, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var ff = this;
        return MI((function*() {
          if (!ff._instance.isDisabled) return ff._flushPromise || (ff._flushPromise = ff._flushInner().finally((() => {
            ff._flushPromise = null
          }))), ff._flushPromise
        }))()
      }
      _flushInner() {
        var ff = this;
        return MI((function*() {
          var tf;
          ff._flushTimer.clear();
          let If = null !== (tf = ff._instance.getPersistedProperty(sI.LogsQueue)) && void 0 !== tf ? tf : [];
          if (0 === If.length) return;
          const bf = If.length;
          let ef = 0;
          for (; If.length > 0 && bf > ef;) {
            var Lf, nf;
            const tf = ff._queueGeneration;
            ff._evictedSinceAdvance = 0;
            const bf = Math.min(If.length, ff._maxBatchRecordsPerPost),
              Ef = If.slice(0, bf),
              af = An(Ef.map((ff => ff.record)), ff._buildResourceAttributes(), null !== (Lf = ff._scopeName) && void 0 !== Lf ? Lf : ff._instance.getLibraryId(), ff._instance.getLibraryVersion()),
              df = yield ff._instance._sendLogsBatch(af);
            if (ff._queueGeneration !== tf) return;
            if ("too-large" === df.kind && Ef.length > 1) ff._maxBatchRecordsPerPost = Math.max(1, Math.floor(Ef.length / 2)), ff._logger.warn(`Logs batch of size ${Ef.length} was too large for the ingestion endpoint, reducing batch size to ${ff._maxBatchRecordsPerPost}`);
            else {
              if (ff._retryAfter.record(df), ff._flushTimer.pending && ff._flushTimer.arm(Math.max(ff._flushIntervalMs, ff._retryAfter.remainingMs())), "retry-later" === df.kind) throw df.error;
              if ("too-large" === df.kind ? ff._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === df.kind && ff._config.maxBatchRecordsPerPost > ff._maxBatchRecordsPerPost && (ff._maxBatchRecordsPerPost = Math.min(ff._config.maxBatchRecordsPerPost, ff._maxBatchRecordsPerPost + 1)), yield ff._persistQueueAdvance(Ef.length), If = null !== (nf = ff._instance.getPersistedProperty(sI.LogsQueue)) && void 0 !== nf ? nf : [], ef += Ef.length, "fatal" === df.kind) throw df.error
            }
          }
        }))()
      }
      _persistQueueAdvance(ff) {
        var tf = this;
        return MI((function*() {
          var If;
          const bf = Math.max(0, ff - tf._evictedSinceAdvance),
            ef = null !== (If = tf._instance.getPersistedProperty(sI.LogsQueue)) && void 0 !== If ? If : [];
          tf._instance.setPersistedProperty(sI.LogsQueue, ef.slice(bf)), yield tf._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return Yn(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(ff) {
        var tf;
        if (this._instance.optedOut) return;
        const If = null !== (tf = this._instance.getPersistedProperty(sI.LogsQueue)) && void 0 !== tf ? tf : [];
        this._maxQueueSize > If.length || (If.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), If.push(ff), this._instance.setPersistedProperty(sI.LogsQueue, If), this._maxBufferSize > If.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(jn(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const ff = this._instance.getPersistedProperty(sI.LogsQueue);
        return !!ff && ff.length > 0
      }
      shutdown(ff) {
        var tf = this;
        return MI((function*() {
          tf._flushTimer.clear();
          const If = tf.flush().catch((() => {}));
          void 0 !== ff ? yield oe(If, ff): yield If
        }))()
      }
      flushWithTimeout(ff) {
        var tf = this;
        return MI((function*() {
          const If = tf.flush();
          yield oe(If, ff, (() => {
            If.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (ff => {
          this._consecutiveFlushFailures++, this._flushJitter = Vn(), this._logger.error("PostHog logs flush failed:", ff)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const Pn = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function yn(ff) {
      return String(ff) + "000000"
    }

    function mn(ff, tf, If, bf) {
      let ef = "";
      return bf && (ef = Object.keys(bf).sort().map((ff => `${JSON.stringify(ff)}:${JSON.stringify(bf[ff])}`)).join(",")), `${ff}\0${tf}\0${null!=If?If:""}\0${ef}`
    }
    var hn = class {
      constructor(ff, tf, If) {
        this._instance = ff, this._config = tf, this._logger = If, this._series = new Map, this._flushTimer = new Sn((() => this.flush().catch((ff => {
          this._logger.error("Metrics flush failed:", ff)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new de, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          If = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: ff,
          type: "count",
          value: tf,
          unit: null == If ? void 0 : If.unit,
          attributes: null == If ? void 0 : If.attributes
        })
      }
      gauge(ff, tf, If) {
        this._capture({
          name: ff,
          type: "gauge",
          value: tf,
          unit: null == If ? void 0 : If.unit,
          attributes: null == If ? void 0 : If.attributes
        })
      }
      histogram(ff, tf, If) {
        this._capture({
          name: ff,
          type: "histogram",
          value: tf,
          unit: null == If ? void 0 : If.unit,
          attributes: null == If ? void 0 : If.attributes
        })
      }
      flush() {
        var ff = this;
        const tf = this._flushPromise,
          If = function() {
            var If = MI((function*() {
              tf && (yield tf.catch((() => {}))), yield ff._doFlush()
            }));
            return function() {
              return If.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === If && (this._flushPromise = null)
          }));
        return this._flushPromise = If, If
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const ff = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(ff)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(ff) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const tf = this._runBeforeSend(ff);
        if (null === tf) return;
        if (!tf.name || "string" != typeof tf.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof tf.value || !Number.isFinite(tf.value)) return void this._logger.warn(`Dropping metric '${tf.name}': value must be a finite number`);
        if ("count" === tf.type && 0 > tf.value) return void this._logger.warn(`Dropping count '${tf.name}': counters are monotonic, value must be >= 0`);
        let If, bf;
        try {
          If = tf.attributes ? re({}, tf.attributes) : void 0, bf = mn(tf.type, tf.name, tf.unit, If)
        } catch (ff) {
          return void this._logger.warn(`Dropping metric '${tf.name}': attributes could not be serialized`, ff)
        }
        let ef = this._series.get(bf);
        if (!ef) {
          if (!this._admitNewSeries()) return;
          ef = {
            name: tf.name,
            type: tf.type,
            unit: tf.unit,
            attributes: If,
            windowStartMs: Date.now()
          }, this._series.set(bf, ef)
        }
        const Lf = this._typeByName.get(tf.name);
        void 0 === Lf ? this._typeByName.set(tf.name, tf.type) : Lf === tf.type || this._typeCollisionWarned.has(tf.name) || (this._typeCollisionWarned.add(tf.name), this._logger.warn(`Metric name '${tf.name}' is already used as a ${Lf}; recording it as a ${tf.type} too will blend both series in charts. Use a distinct name.`)), this._fold(ef, tf.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(ff, tf) {
        switch (ff.type) {
          case "count":
            var If;
            ff.total = (null !== (If = ff.total) && void 0 !== If ? If : 0) + tf;
            break;
          case "gauge":
            ff.last = tf;
            break;
          case "histogram": {
            ff.hist || (ff.hist = {
              count: 0,
              sum: 0,
              min: tf,
              max: tf,
              bucketCounts: new Array(Pn.length + 1).fill(0)
            });
            const If = ff.hist;
            If.count += 1, If.sum += tf, If.min = Math.min(If.min, tf), If.max = Math.max(If.max, tf), If.bucketCounts[function(ff, tf) {
              for (let If = 0; tf.length > If; If++)
                if (tf[If] >= ff) return If;
              return tf.length
            }(tf, Pn)] += 1;
            break
          }
        }
      }
      _runBeforeSend(ff) {
        const tf = this._config.beforeSend;
        if (!tf) return ff;
        const If = TI(tf) ? tf : [tf];
        let bf = ff;
        for (const ef of If) try {
          const ff = ef(bf);
          if (!ff) return this._logger.info("Metric was rejected in beforeSend function"), null;
          bf = ff
        } catch (ff) {
          return this._logger.error("Error in beforeSend function for metric:", ff), null
        }
        return bf
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(jn(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var ff = this;
        return MI((function*() {
          if (ff._flushTimer.clear(), 0 === ff._series.size) return;
          const tf = ff._series;
          ff._series = new Map, ff._seriesCapWarned = !1, ff._typeByName = new Map, ff._typeCollisionWarned = new Set;
          const If = ff._generation,
            bf = yield ff._instance._sendMetricsBatch(ff._buildPayload(tf));
          if (If === ff._generation) switch (ff._retryAfter.record(bf), "retry-later" === bf.kind ? (ff._consecutiveFlushFailures++, ff._flushJitter = Vn()) : (ff._consecutiveFlushFailures = 0, ff._flushJitter = 1), ff._flushTimer.pending && ff._flushTimer.arm(ff._nextFlushDelay()), bf.kind) {
            case "ok":
              return;
            case "retry-later":
              return ff._mergeWindowBack(tf), void ff._flushTimer.armNoEarlierThan(ff._nextFlushDelay());
            case "too-large":
              return void ff._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void ff._logger.error("Failed to send metrics batch:", bf.error)
          }
        }))()
      }
      _buildPayload(ff) {
        return tf = this._buildMetrics(ff), If = function(ff, tf, If) {
          return Jn(ff, tf, If)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), bf = this._instance.getLibraryId(), ef = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: Tn(If)
            },
            scopeMetrics: [{
              scope: {
                name: bf,
                version: ef
              },
              metrics: tf
            }]
          }]
        };
        var tf, If, bf, ef
      }
      _buildMetrics(ff) {
        const tf = yn(Date.now()),
          If = new Map;
        for (const nf of ff.values()) {
          var bf;
          const ff = mn(nf.type, nf.name, nf.unit, void 0);
          let Ef = If.get(ff);
          Ef || (Ef = re({
            name: nf.name
          }, nf.unit && {
            unit: nf.unit
          }), "count" === nf.type ? Ef.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === nf.type ? Ef.gauge = {
            dataPoints: []
          } : Ef.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, If.set(ff, Ef));
          const af = Xn(null !== (bf = nf.attributes) && void 0 !== bf ? bf : {}, this._logger),
            df = yn(nf.windowStartMs);
          if ("count" === nf.type) {
            var ef;
            const ff = {
              attributes: af,
              startTimeUnixNano: df,
              timeUnixNano: tf,
              asDouble: null !== (ef = nf.total) && void 0 !== ef ? ef : 0
            };
            Ef.sum.dataPoints.push(ff)
          } else if ("gauge" === nf.type) {
            var Lf;
            const ff = {
              attributes: af,
              timeUnixNano: tf,
              asDouble: null !== (Lf = nf.last) && void 0 !== Lf ? Lf : 0
            };
            Ef.gauge.dataPoints.push(ff)
          } else nf.hist && Ef.histogram.dataPoints.push({
            attributes: af,
            startTimeUnixNano: df,
            timeUnixNano: tf,
            count: nf.hist.count,
            sum: nf.hist.sum,
            min: nf.hist.min,
            max: nf.hist.max,
            bucketCounts: nf.hist.bucketCounts,
            explicitBounds: Pn
          })
        }
        return Array.from(If.values())
      }
      _mergeWindowBack(ff) {
        for (const [bf, ef] of ff) {
          const ff = this._series.get(bf);
          if (ff) switch (ff.windowStartMs = Math.min(ff.windowStartMs, ef.windowStartMs), ff.type) {
            case "count":
              var tf, If;
              ff.total = (null !== (tf = ff.total) && void 0 !== tf ? tf : 0) + (null !== (If = ef.total) && void 0 !== If ? If : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (ef.hist)
                if (ff.hist) {
                  ff.hist.count += ef.hist.count, ff.hist.sum += ef.hist.sum, ff.hist.min = Math.min(ff.hist.min, ef.hist.min), ff.hist.max = Math.max(ff.hist.max, ef.hist.max);
                  for (let tf = 0; ff.hist.bucketCounts.length > tf; tf++) ff.hist.bucketCounts[tf] += ef.hist.bucketCounts[tf]
                } else ff.hist = ef.hist
          } else this._admitNewSeries() && this._series.set(bf, ef)
        }
      }
    };
    const vn = function(ff) {
        let {
          debugEnabled: tf
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const If = {
          _log(If) {
            let bf;
            try {
              bf = typeof window > "u" ? void 0 : window
            } catch (ff) {
              return
            }
            for (var Lf = arguments.length, nf = new Array(Lf > 1 ? Lf - 1 : 0), Ef = 1; Ef < Lf; Ef++) nf[Ef - 1] = arguments[Ef];
            bf && (ef.DEBUG || bf.POSTHOG_DEBUG || tf) && !lI(bf.console) && bf.console && ("__rrweb_original__" in bf.console[If] ? bf.console[If].__rrweb_original__ : bf.console[If])(ff, ...nf)
          },
          debug() {
            for (var ff = arguments.length, tf = new Array(ff), bf = 0; bf < ff; bf++) tf[bf] = arguments[bf];
            If._log("debug", ...tf)
          },
          info() {
            for (var ff = arguments.length, tf = new Array(ff), bf = 0; bf < ff; bf++) tf[bf] = arguments[bf];
            If._log("log", ...tf)
          },
          warn() {
            for (var ff = arguments.length, tf = new Array(ff), bf = 0; bf < ff; bf++) tf[bf] = arguments[bf];
            If._log("warn", ...tf)
          },
          error() {
            for (var ff = arguments.length, tf = new Array(ff), bf = 0; bf < ff; bf++) tf[bf] = arguments[bf];
            If._log("error", ...tf)
          },
          critical() {
            for (var tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
            console.error(ff, ...If)
          },
          uninitializedWarning(ff) {
            If.error(`You must initialize PostHog before calling ${ff}`)
          },
          createLogger: (tf, If) => vn(`${ff} ${tf}`, If)
        };
        return If
      },
      Nn = vn("[PostHog.js]"),
      Gn = Nn.createLogger;

    function Zn(ff, tf) {
      TI(ff) && ff.forEach(tf)
    }

    function xn(ff, tf) {
      if (!AI(ff))
        if (TI(ff)) ff.forEach(tf);
        else if ((ff => ff instanceof FormData)(ff)) ff.forEach(((ff, If) => tf(ff, If)));
      else
        for (const If in ff) JI.call(ff, If) && tf(ff[If], If)
    }
    const Mn = function(ff) {
      for (var tf = arguments.length, If = new Array(tf > 1 ? tf - 1 : 0), bf = 1; bf < tf; bf++) If[bf - 1] = arguments[bf];
      for (const ef of If)
        for (const tf in ef) void 0 !== ef[tf] && (ff[tf] = ef[tf]);
      return ff
    };

    function Wn(ff) {
      const tf = Object.keys(ff);
      let If = tf.length;
      const bf = new Array(If);
      for (; If--;) bf[If] = [tf[If], ff[tf[If]]];
      return bf
    }
    const qn = function(ff) {
        return function() {
          try {
            for (var tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
            return ff.apply(this, If)
          } catch (ff) {
            Nn.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), Nn.critical(ff)
          }
        }
      },
      gn = function(ff) {
        const tf = {};
        return xn(ff, (function(ff, If) {
          (BI(ff) && ff.length > 0 || SI(ff)) && (tf[If] = ff)
        })), tf
      };

    function pn(ff) {
      const tf = re({}, ff);
      for (const If of ["name", "message", "stack", "cause", "errors"]) try {
        If in ff && (tf[If] = ff[If])
      } catch (ff) {}
      return tf
    }
    const Fn = ["herokuapp.com", "vercel.app", "netlify.app"];

    function Hn(ff) {
      const tf = null == ff ? void 0 : ff.hostname;
      if (!BI(tf)) return !1;
      const If = tf.split(".").slice(-2).join(".");
      for (const bf of Fn)
        if (If === bf) return !1;
      return !0
    }

    function fE(ff, tf, If, bf) {
      const {
        capture: ef = !1,
        passive: Lf = !0
      } = null != bf ? bf : {};
      null == ff || ff.addEventListener(tf, If, {
        capture: ef,
        passive: Lf
      })
    }

    function tE(ff) {
      return "ph_toolbar_internal" === ff.name
    }
    const IE = ff => {
      if (II) {
        try {
          const tf = ff + "=",
            If = II.cookie.split(";").filter((ff => ff.length));
          for (let ff = 0; If.length > ff; ff++) {
            let bf = If[ff];
            for (;
              " " == bf.charAt(0);) bf = bf.substring(1, bf.length);
            if (0 === bf.indexOf(tf)) return decodeURIComponent(bf.substring(tf.length, bf.length))
          }
        } catch (ff) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(ff) {
      return 0 > ff ? Math.ceil(ff) : Math.floor(ff)
    }), Number.isInteger || (Number.isInteger = function(ff) {
      return SI(ff) && isFinite(ff) && Math.floor(ff) === ff
    });
    var bE = class ff {
        constructor(ff) {
          if (this.bytes = ff, 16 !== ff.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(tf, If, bf, ef) {
          if (!Number.isInteger(tf) || !Number.isInteger(If) || !Number.isInteger(bf) || !Number.isInteger(ef) || 0 > tf || 0 > If || 0 > bf || 0 > ef || tf > 0xffffffffffff || If > 4095 || bf > 1073741823 || ef > 4294967295) throw new RangeError("invalid field value");
          const Lf = new Uint8Array(16);
          return Lf[0] = tf / Math.pow(2, 40), Lf[1] = tf / Math.pow(2, 32), Lf[2] = tf / Math.pow(2, 24), Lf[3] = tf / Math.pow(2, 16), Lf[4] = tf / 256, Lf[5] = tf, Lf[6] = 112 | If >>> 8, Lf[7] = If, Lf[8] = 128 | bf >>> 24, Lf[9] = bf >>> 16, Lf[10] = bf >>> 8, Lf[11] = bf, Lf[12] = ef >>> 24, Lf[13] = ef >>> 16, Lf[14] = ef >>> 8, Lf[15] = ef, new ff(Lf)
        }
        toString() {
          let ff = "";
          for (let tf = 0; this.bytes.length > tf; tf++) ff = ff + (this.bytes[tf] >>> 4).toString(16) + (15 & this.bytes[tf]).toString(16), 3 !== tf && 5 !== tf && 7 !== tf && 9 !== tf || (ff += "-");
          if (36 !== ff.length) throw new Error("Invalid UUIDv7 was generated");
          return ff
        }
        clone() {
          return new ff(this.bytes.slice(0))
        }
        equals(ff) {
          return 0 === this.compareTo(ff)
        }
        compareTo(ff) {
          for (let tf = 0; 16 > tf; tf++) {
            const If = this.bytes[tf] - ff.bytes[tf];
            if (0 !== If) return Math.sign(If)
          }
          return 0
        }
      },
      eE = class {
        generate() {
          const ff = this.generateOrAbort();
          if (!lI(ff)) return ff;
          {
            this._timestamp = 0;
            const ff = this.generateOrAbort();
            if (lI(ff)) throw new Error("Could not generate UUID after timestamp reset");
            return ff
          }
        }
        generateOrAbort() {
          const ff = (() => {
            const ff = Date.now();
            return SI(ff) && isFinite(ff) ? Math.min(Math.max(Math.floor(ff), 0), 0xffffffffffff) : 0
          })();
          if (ff > this._timestamp) this._timestamp = ff, this._resetCounter();
          else {
            if (this._timestamp >= ff + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return bE.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new nE
        }
      };
    let LE = ff => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let tf = 0; ff.length > tf; tf++) ff[tf] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return ff
    };
    Ht && !lI(Ht.crypto) && crypto.getRandomValues && (LE = ff => crypto.getRandomValues(ff));
    var nE = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (LE(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let EE;
    const aE = () => dE().toString(),
      dE = () => (EE || (EE = new eE)).generate();
    let cE = "";
    const sE = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let DE = null;
    const zE = {
      _is_supported() {
        if (!YI(DE)) return DE;
        if (DE = !1, II) try {
          const ff = `__ph_cookie_support_${aE()}`;
          zE._set(ff, "xyz"), DE = '"xyz"' === IE(ff), zE._remove(ff)
        } catch (bf) {
          DE = !1
        }
        return DE
      },
      _error(ff) {
        Nn.error("cookieStore error: " + ff)
      },
      _get: IE,
      _parse(ff) {
        let tf;
        try {
          tf = JSON.parse(zE._get(ff)) || {}
        } catch (ff) {}
        return tf
      },
      _set(ff, tf, If, bf, ef) {
        if (!II) return !1;
        try {
          let Lf = "",
            nf = "";
          const Ef = function(ff, tf) {
            if (tf) {
              let tf = function(ff) {
                let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
                if (cE) return cE;
                if (!tf) return "";
                if (["localhost", "127.0.0.1"].includes(ff)) return "";
                const If = ff.split(".");
                let bf = Math.min(If.length, 8);
                const ef = "dmn_chk_" + aE();
                for (; !cE && bf--;) {
                  const ff = If.slice(bf).join("."),
                    Lf = ef + "=1;domain=." + ff + ";path=/";
                  tf.cookie = Lf + ";max-age=3", tf.cookie.includes(ef) && (tf.cookie = Lf + ";max-age=0", cE = ff)
                }
                return cE
              }(ff);
              if (!tf) {
                const If = (ff => {
                  const tf = ff.match(sE);
                  return tf ? tf[0] : ""
                })(ff);
                If !== tf && Nn.info("Warning: cookie subdomain discovery mismatch", If, tf), tf = If
              }
              return tf ? "; domain=." + tf : ""
            }
            return ""
          }(II.location.hostname, bf);
          if (If) {
            const ff = new Date;
            ff.setTime(ff.getTime() + 864e5 * If), Lf = "; expires=" + ff.toUTCString()
          }
          ef && (nf = "; secure");
          const af = ff + "=" + encodeURIComponent(JSON.stringify(tf)) + Lf + "; SameSite=Lax; path=/" + Ef + nf;
          return af.length > 3686.4 && Nn.warn("cookieStore warning: large cookie, len=" + af.length), II.cookie = af, !0
        } catch (ff) {
          return !1
        }
      },
      _remove(ff, tf) {
        if ((null == II ? void 0 : II.cookie) && (!tf || !YI(IE(ff)))) try {
          zE._set(ff, "", -1, tf)
        } catch (ff) {
          return
        }
      }
    };
    let uE = null;
    const XE = {
        _is_supported() {
          if (!YI(uE)) return uE;
          let ff = !0;
          if (lI(Ht)) ff = !1;
          else try {
            const tf = "__mplssupport__";
            XE._set(tf, "xyz"), '"xyz"' !== XE._get(tf) && (ff = !1), XE._remove(tf)
          } catch (ef) {
            ff = !1
          }
          return ff || Nn.error("localStorage unsupported; falling back to cookie store"), uE = ff, ff
        },
        _error(ff) {
          Nn.error("localStorage error: " + ff)
        },
        _get(ff) {
          try {
            return null == Ht ? void 0 : Ht.localStorage.getItem(ff)
          } catch (ff) {
            XE._error(ff)
          }
          return null
        },
        _parse(ff) {
          try {
            return JSON.parse(XE._get(ff)) || {}
          } catch (ff) {}
          return null
        },
        _set(ff, tf) {
          try {
            return null == Ht || Ht.localStorage.setItem(ff, JSON.stringify(tf)), !0
          } catch (ff) {
            XE._error(ff)
          }
          return !1
        },
        _remove(ff) {
          try {
            null == Ht || Ht.localStorage.removeItem(ff)
          } catch (ff) {
            XE._error(ff)
          }
        }
      },
      oE = [of, Ef, uf, af, Uf, Df, sf, df, Cf],
      CE = [Kf, kf, ft, tt, Bt, lt, Af, rt],
      wE = ff => ff + "_cpm",
      UE = ["__proto__", "constructor", "prototype"],
      JE = ff => {
        if (!kI(ff)) return {};
        const tf = {};
        return Object.keys(ff).forEach((If => {
          -1 === UE.indexOf(If) && (tf[If] = ff[If])
        })), tf
      },
      rE = function(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const If = {};
        return [...CE, ...tf].forEach((tf => {
          const bf = ff[tf];
          lI(bf) || YI(bf) || "" === bf || (If[tf] = bf)
        })), If
      },
      TE = ff => {
        let tf = 5381,
          If = 2166136261;
        for (let bf = 0; ff.length > bf; bf++) {
          const ef = ff.charCodeAt(bf);
          tf = 33 * tf ^ ef, If = Math.imul(If ^ ef, 16777619)
        }
        return ff.length.toString(36) + "." + (tf >>> 0).toString(36) + "." + (If >>> 0).toString(36)
      },
      OE = (ff, tf) => ({
        p: tf,
        f: TE(JSON.stringify(ff))
      }),
      kE = (ff, tf) => {
        if (!tf) return {
          properties: [],
          isValid: !1
        };
        try {
          const If = zE._parse(wE(ff)),
            bf = (null == If ? void 0 : If.f) === TE(tf) && TI(If.p);
          return {
            properties: bf ? If.p : [],
            isValid: bf
          }
        } catch (ff) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      KE = (ff, tf) => tf + "|" + (zE._get(wE(ff)) || ""),
      lE = {},
      BE = {
        _is_supported: () => !0,
        _error(ff) {
          Nn.error("memoryStorage error: " + ff)
        },
        _get: ff => ff in lE ? lE[ff] : null,
        _parse: ff => ff in lE ? lE[ff] : null,
        _set: (ff, tf) => (lE[ff] = tf, !0),
        _remove(ff) {
          delete lE[ff]
        }
      };
    let QE = null;
    const YE = {
      _is_supported() {
        if (!YI(QE)) return QE;
        if (QE = !0, lI(Ht)) QE = !1;
        else try {
          const ff = "__support__";
          YE._set(ff, "xyz"), '"xyz"' !== YE._get(ff) && (QE = !1), YE._remove(ff)
        } catch (bf) {
          QE = !1
        }
        return QE
      },
      _error(ff) {
        Nn.error("sessionStorage error: ", ff)
      },
      _get(ff) {
        try {
          return null == Ht ? void 0 : Ht.sessionStorage.getItem(ff)
        } catch (ff) {
          YE._error(ff)
        }
        return null
      },
      _parse(ff) {
        try {
          return JSON.parse(YE._get(ff)) || null
        } catch (ff) {}
        return null
      },
      _set(ff, tf) {
        try {
          return null == Ht || Ht.sessionStorage.setItem(ff, JSON.stringify(tf)), !0
        } catch (ff) {
          YE._error(ff)
        }
        return !1
      },
      _remove(ff) {
        try {
          null == Ht || Ht.sessionStorage.removeItem(ff)
        } catch (ff) {
          YE._error(ff)
        }
      }
    };
    var AE = class {
      constructor(ff) {
        this._instance = ff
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
      optInOut(ff) {
        this.Kbf._set(this._storageKey, ff ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.Kbf._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: ff,
          opt_out_capturing_cookie_prefix: tf,
          consent_persistence_name: If
        } = this._instance.config;
        return If || (tf ? tf + ff : "__ph_opt_in_out_" + ff)
      }
      get _storedConsent() {
        const ff = this.Kbf._get(this._storageKey);
        return ZI(ff) ? 1 : XI(xI, ff) ? 0 : -1
      }
      get Kbf() {
        const ff = this._config.opt_out_capturing_persistence_type,
          tf = "localStorage" === ff ? XE : zE,
          If = tf._is_supported() ? tf : BE;
        if (!this._persistentStore || this._persistentStore !== If) {
          this._persistentStore = If;
          const tf = "localStorage" === ff ? zE : XE;
          tf._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(ZI(tf._get(this._storageKey))), tf._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == tI ? void 0 : tI.doNotTrack, null == tI ? void 0 : tI.msDoNotTrack, cI.doNotTrack, null == tI ? void 0 : tI.globalPrivacyControl].some((ff => ZI(ff)))
      }
    };

    function SE(ff, tf) {
      var If;
      const bf = null == ff || null === (If = ff.config) || void 0 === If ? void 0 : If.get_current_url;
      if (!OI(bf)) return tf;
      try {
        const ff = bf(tf);
        return BI(ff) && ff ? ff : tf
      } catch (ff) {
        return Nn.error("Error in get_current_url, falling back to window.location.href", ff), tf
      }
    }

    function VE(ff) {
      var tf;
      return ff instanceof Element && ("__POSTHOG_TOOLBAR__" === ff.id || !!(null === (tf = ff.closest) || void 0 === tf ? void 0 : tf.call(ff, ".toolbar-global-fade-container")))
    }

    function jE(ff) {
      return !!ff && 1 === ff.nodeType
    }

    function RE(ff, tf) {
      return !!ff && !!ff.tagName && ff.tagName.toLowerCase() === tf.toLowerCase()
    }

    function PE(ff) {
      return !!ff && 3 === ff.nodeType
    }

    function yE(ff) {
      return !!ff && 11 === ff.nodeType && jE(ff.host)
    }

    function mE(ff) {
      return ff ? oI(ff).split(/\s+/) : []
    }

    function hE(ff, tf) {
      const If = function(ff) {
        var tf;
        const If = null == Ht || null === (tf = Ht.location) || void 0 === tf ? void 0 : tf.href;
        return lI(If) ? void 0 : SE(ff, If)
      }(tf);
      return !!(If && ff && ff.some((ff => If.match(ff))))
    }

    function vE(ff) {
      let tf = "";
      switch (typeof ff.className) {
        case "string":
          tf = ff.className;
          break;
        case "object":
          tf = (ff.className && "baseVal" in ff.className ? ff.className.baseVal : null) || ff.getAttribute("class") || "";
          break;
        default:
          tf = ""
      }
      return mE(tf)
    }

    function NE(ff) {
      return AI(ff) ? null : oI(ff).split(/(\s+)/).filter((ff => wa(ff))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function GE(ff) {
      let tf = "";
      return da(ff) && !ca(ff) && ff.childNodes && ff.childNodes.length && xn(ff.childNodes, (function(ff) {
        var If;
        PE(ff) && ff.textContent && (tf += null !== (If = NE(ff.textContent)) && void 0 !== If ? If : "")
      })), oI(tf)
    }

    function ZE(ff) {
      var tf;
      return lI(ff.target) ? ff.srcElement || null : (null === (tf = ff.target) || void 0 === tf ? void 0 : tf.shadowRoot) ? ff.composedPath()[0] || null : ff.target || null
    }
    const xE = ["a", "button", "form", "input", "select", "textarea", "label"];

    function iE(ff, tf) {
      const If = ff.matches || ff.matchesSelector || ff.msMatchesSelector || ff.mozMatchesSelector || ff.webkitMatchesSelector || ff.oMatchesSelector;
      try {
        return !!If && If.call(ff, tf)
      } catch (ff) {
        return !1
      }
    }

    function ME(ff, tf) {
      if (lI(tf)) return !0;
      for (const If of ff)
        if (tf.some((ff => iE(If, ff)))) return !0;
      return !1
    }

    function WE(ff) {
      const tf = ff.parentNode;
      return !(!tf || !jE(tf)) && tf
    }
    const qE = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      gE = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      pE = [...gE, "+", "-", "\u2212", "\u2013"],
      FE = pE.length + 10,
      HE = ["button", "a", "input", "select", "textarea", "label"],
      fa = ["button", "link", "tab", "menuitem", "option"],
      ta = (ff, tf) => /[a-z0-9]/i.test(tf) ? XI(pE, tf) ? new RegExp(`\\b${tf}\\b`).test(ff) : ff.includes(tf) : ff === tf,
      Ia = ff => XI(HE, ff.tagName.toLowerCase()) || XI(fa, (ff.getAttribute("role") || "").toLowerCase());

    function ba(ff) {
      let tf = "",
        If = "";
      const bf = ff => {
        jE(ff) && da(ff) && !ca(ff) && (tf += ` ${GE(ff)}`, If = If || ff.getAttribute("aria-label") || "", xn(ff.childNodes, bf))
      };
      bf(ff), tf = oI(tf.replace(/\s+/g, " "));
      const ef = (wa(tf) ? tf : "").toLowerCase(),
        Lf = ff.getAttribute("aria-label") || (ef ? "" : If);
      return {
        safeText: ef,
        ariaLabel: oI(Lf).toLowerCase()
      }
    }
    const ea = [".ph-no-rageclick", ".ph-no-capture"],
      La = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function na(ff, tf) {
      if (!Ht || Ea(ff)) return !1;
      let If, bf, ef;
      var Lf, nf;
      if (jI(tf) ? (If = !!tf && ea, bf = void 0, ef = !1) : (If = null !== (Lf = null == tf ? void 0 : tf.css_selector_ignorelist) && void 0 !== Lf ? Lf : ea, bf = null == tf ? void 0 : tf.content_ignorelist, ef = null !== (nf = null == tf ? void 0 : tf.ignore_text_selection) && void 0 !== nf && nf), !1 === If) return !1;
      if (ef && function(ff) {
          return !(!ff || !jE(ff)) && (!!RE(ff, "textarea") || (RE(ff, "input") ? XI(La, (ff.getAttribute("type") || "").toLowerCase()) : function(ff) {
            var tf;
            if (ff.isContentEditable) return !0;
            const If = null === (tf = ff.getAttribute) || void 0 === tf ? void 0 : tf.call(ff, "contenteditable");
            return "true" === If || "" === If
          }(ff)))
        }(ff)) return !1;
      const {
        targetElementList: Ef
      } = aa(ff, !1);
      return !(bf && function(ff, tf) {
        let If, {
          safeText: bf,
          ariaLabel: ef
        } = tf;
        if (!0 === ff) If = gE;
        else {
          if (!TI(ff)) return !1;
          if (ff.length > FE) return Nn.error(`[PostHog] content_ignorelist array cannot exceed ${FE} items. Use css_selector_ignorelist for more complex matching.`), !1;
          If = ff.map((ff => ff.toLowerCase()))
        }
        return If.some((ff => ta(bf, ff) || ta(ef, ff)))
      }(bf, function(ff, tf) {
        for (const If of tf)
          if (Ia(If)) return ba(If);
        for (const If of tf) {
          try {
            if ("pointer" !== (null == Ht ? void 0 : Ht.getComputedStyle(If).getPropertyValue("cursor"))) break
          } catch (ff) {
            break
          }
          const tf = ba(If);
          if (tf.safeText || tf.ariaLabel) return tf
        }
        return ba(ff)
      }(ff, Ef)) || ME(Ef, If))
    }
    const Ea = ff => !ff || RE(ff, "html") || !jE(ff),
      aa = (ff, tf) => {
        if (!Ht || Ea(ff)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let If = !1;
        const bf = [ff];
        let ef = ff;
        for (; ef.parentNode && !RE(ef, "body");) {
          if (yE(ef.parentNode)) {
            bf.push(ef.parentNode.host), ef = ef.parentNode.host;
            continue
          }
          const Lf = WE(ef);
          if (!Lf) break;
          if (tf || xE.indexOf(Lf.tagName.toLowerCase()) > -1) If = !0;
          else try {
            const ff = Ht.getComputedStyle(Lf);
            ff && "pointer" === ff.getPropertyValue("cursor") && (If = !0)
          } catch (ff) {}
          bf.push(Lf), ef = Lf
        }
        return {
          parentIsUsefulElement: If,
          targetElementList: bf
        }
      };

    function da(ff) {
      const tf = new Set;
      let If = 0;
      for (let Lf = ff; Lf.parentNode && !RE(Lf, "body"); Lf = Lf.parentNode) {
        if (If++ >= 1e3 || tf.has(Lf)) return !1;
        tf.add(Lf);
        const ff = vE(Lf);
        if (XI(ff, "ph-sensitive") || XI(ff, "ph-no-capture")) return !1
      }
      if (XI(vE(ff), "ph-include")) return !0;
      const bf = ff.type || "";
      if (BI(bf)) switch (bf.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const ef = ff.name || ff.id || "";
      return !BI(ef) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(ef.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function ca(ff) {
      return !!(RE(ff, "input") && !["button", "checkbox", "submit", "reset"].includes(ff.type) || RE(ff, "select") || RE(ff, "textarea") || "true" === ff.getAttribute("contenteditable"))
    }
    const sa = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      Da = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      za = [16, 15, 14, 13],
      ua = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      Xa = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      oa = /[0-9A-Za-z_]/;

    function Ca(ff) {
      let tf = 0,
        If = !1;
      for (let bf = ff.length - 1; bf >= 0; bf--) {
        let ef = ff.charCodeAt(bf) - 48;
        If && (ef *= 2, ef > 9 && (ef -= 9)), tf += ef, If = !If
      }
      return tf % 10 == 0
    }

    function wa(ff) {
      let tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (AI(ff)) return !1;
      if (BI(ff)) {
        if (ff = oI(ff), tf ? sa.test((ff || "").replace(/[- ]/g, "")) : function(ff) {
            let tf;
            for (Da.lastIndex = 0; tf = Da.exec(ff);) {
              const ff = tf[2];
              if (!ff) continue;
              const If = ff.replace(/[- ]/g, "");
              for (let tf = 0; If.length > tf; tf++)
                for (const ff of za) {
                  const bf = tf + ff;
                  if (If.length >= bf) {
                    const ff = If.slice(tf, bf);
                    if (sa.test(ff) && Ca(ff)) return !0
                  }
                }
            }
            return !1
          }(ff)) return !1;
        if (tf ? ua.test(ff) : function(ff) {
            let tf;
            for (Xa.lastIndex = 0; tf = Xa.exec(ff);) {
              const ff = tf[1],
                If = tf[3];
              if (!(ff && If && oa.test(ff) && oa.test(If))) return !0
            }
            return !1
          }(ff)) return !1
      }
      return !0
    }

    function Ua(ff) {
      let tf = GE(ff);
      return tf = `${tf} ${Ja(ff)}`.trim(), wa(tf) ? tf : ""
    }

    function Ja(ff) {
      let tf = "";
      return ff && ff.childNodes && ff.childNodes.length && xn(ff.childNodes, (function(ff) {
        var If;
        if (ff && "span" === (null === (If = ff.tagName) || void 0 === If ? void 0 : If.toLowerCase())) try {
          const If = GE(ff);
          tf = `${tf} ${If}`.trim(), ff.childNodes && ff.childNodes.length && (tf = `${tf} ${Ja(ff)}`.trim())
        } catch (ff) {
          Nn.error("[AutoCapture]", ff)
        }
      })), tf
    }

    function ra(ff) {
      return ff.replace(/"|\\"/g, '\\"')
    }

    function Ta(ff) {
      const tf = ff.attr__class;
      if (tf) return TI(tf) ? tf : mE(tf)
    }
    const Oa = Gn("[Dead Clicks]"),
      ka = () => !0,
      Ka = ff => {
        var tf;
        const If = !!(null === (tf = ff.instance.persistence) || void 0 === tf ? void 0 : tf.get_property(Nf)),
          bf = ff.instance.config.capture_dead_clicks;
        return jI(bf) ? bf : !!kI(bf) || If
      };
    var la = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(ff, tf, If) {
        this.instance = ff, this.isEnabled = tf, this.onCapture = If, this.startIfEnabledOrStop()
      }
      onRemoteConfig(ff) {
        if (!ff.ok) return;
        const tf = ff.config;
        "captureDeadClicks" in tf && (this.instance.persistence && this.instance.persistence.register({
          [Nf]: tf.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(ff) {
        var tf, If, bf;
        (null === (tf = cI.__PosthogExtensions__) || void 0 === tf ? void 0 : tf.initDeadClicksAutocapture) ? ff(): null === (If = cI.__PosthogExtensions__) || void 0 === If || null === (bf = If.loadExternalDependency) || void 0 === bf || bf.call(If, this.instance, "dead-clicks-autocapture", (tf => {
          tf ? Oa.error("failed to load script", tf) : ff()
        }))
      }
      _start() {
        var ff;
        if (II) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (ff = cI.__PosthogExtensions__) || void 0 === ff ? void 0 : ff.initDeadClicksAutocapture)) {
            const ff = kI(this.instance.config.capture_dead_clicks) ? re({}, this.instance.config.capture_dead_clicks) : {};
            ff.__onCapture = this.onCapture, this.onCapture && (ff.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = cI.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, ff), this._lazyLoadedDeadClicksAutocapture.start(II), Oa.info("starting...")
          }
        } else Oa.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, Oa.info("stopping..."))
      }
    };
    const Ba = Gn("[SegmentIntegration]");

    function Qa(ff, tf) {
      let If = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const bf = ff.config.segment;
      if (!bf) return tf();
      const {
        analytics: ef,
        filterProperties: Lf
      } = (ff => OI(ff.register))(nf = bf) ? {
        analytics: nf
      } : nf;
      var nf;
      ! function(ff, tf, If, bf) {
        const ef = tf => {
            const ef = () => tf.anonymousId() || aE();
            ff.config.get_device_id = ef, bf && tf.id() && (ff.register({
              distinct_id: tf.id(),
              $device_id: ef()
            }), ff.persistence.set_property(rt, it)), If(bf ? void 0 : tf.anonymousId() || void 0)
          },
          Lf = tf.user();
        "then" in Lf && OI(Lf.then) ? Lf.then(ef) : ef(Lf)
      }(ff, ef, (If => {
        ef.register(function(ff, tf) {
          let {
            filterProperties: If
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || Ba.warn("This browser does not have Promise support, and can not use the segment integration");
          const bf = (bf, ef) => {
            if (!ef) return bf;
            const Lf = !!tf && bf.event.anonymousId === tf && !bf.event.userId;
            Lf || bf.event.userId || bf.event.anonymousId === ff.get_distinct_id() || (Ba.info("No userId set, resetting PostHog"), ff.reset()), Lf || (tf = void 0), bf.event.userId && bf.event.userId !== ff.get_distinct_id() && (Ba.info("UserId set, identifying with PostHog"), ff.identify(bf.event.userId));
            let nf = ff.calculateEventProperties(ef, bf.event.properties);
            if (!AI(If)) {
              const ff = bf.event.properties || {},
                tf = {};
              for (const If of Object.keys(nf)) JI.call(ff, If) || (tf[If] = nf[If]);
              const ef = ((ff, tf) => {
                const If = TI(ff) ? ff : [ff];
                let bf = re({}, tf);
                for (const ef of If) try {
                  if (bf = ef(bf), AI(bf)) return null
                } catch (ff) {
                  return Ba.error("Error in Segment filterProperties:", ff), null
                }
                return bf
              })(If, tf);
              if (AI(ef)) return bf;
              nf = ef
            }
            return bf.event.properties = Object.assign({}, nf, bf.event.properties), bf
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: ff => bf(ff, ff.event.event),
            page: ff => bf(ff, qt),
            identify: ff => bf(ff, pt),
            screen: ff => bf(ff, "$screen")
          }
        }(ff, If, {
          filterProperties: Lf
        })).then((() => {
          tf()
        }), (ff => {
          Ba.error("Failed to register the Segment integration", ff), tf()
        }))
      }), If)
    }
    const Ya = "posthog-js";

    function Aa(ff) {
      let {
        organization: tf,
        projectId: If,
        prefix: bf,
        severityAllowList: ef = ["error"],
        sendExceptionsToPostHog: Lf = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return nf => {
        var Ef, af, df, sf, Df;
        if ("*" !== ef && !ef.includes(nf.level) || !ff.__loaded) return nf;
        nf.tags || (nf.tags = {});
        const zf = ff.requestRouter.endpointFor("ui", `/project/${ff.config.token}/person/${ff.get_distinct_id()}`);
        nf.tags["PostHog Person URL"] = zf, ff.sessionRecordingStarted() && (nf.tags["PostHog Recording URL"] = ff.get_session_replay_url({
          withTimestamp: !0
        }));
        const uf = (null === (Ef = nf.exception) || void 0 === Ef ? void 0 : Ef.values) || [],
          Xf = uf.map((ff => re(re({}, ff), {}, {
            stacktrace: ff.stacktrace ? re(re({}, ff.stacktrace), {}, {
              type: "raw",
              frames: (ff.stacktrace.frames || []).map((ff => re(re({}, ff), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          of = {
            $exception_message: (null === (af = uf[0]) || void 0 === af ? void 0 : af.value) || nf.message,
            $exception_type: null === (df = uf[0]) || void 0 === df ? void 0 : df.type,
            $exception_level: nf.level,
            $exception_list: Xf,
            $sentry_event_id: nf.event_id,
            $sentry_exception: nf.exception,
            $sentry_exception_message: (null === (sf = uf[0]) || void 0 === sf ? void 0 : sf.value) || nf.message,
            $sentry_exception_type: null === (Df = uf[0]) || void 0 === Df ? void 0 : Df.type,
            $sentry_tags: nf.tags
          };
        var Cf;
        return tf && If && (of.$sentry_url = (bf || "https://sentry.io/organizations/") + tf + "/issues/?project=" + If + "&query=" + nf.event_id), Lf && (null === (Cf = ff.exceptions) || void 0 === Cf || Cf.sendExceptionEvent(of)), nf
      }
    }
    var Sa = class {
        constructor(ff, tf, If, bf, ef, Lf) {
          this.name = Ya, this.setupOnce = function(nf) {
            nf(Aa(ff, {
              organization: tf,
              projectId: If,
              prefix: bf,
              severityAllowList: ef,
              sendExceptionsToPostHog: null == Lf || Lf
            }))
          }
        }
      },
      Va = class {
        constructor(ff) {
          this._onSessionIdChange = (ff, tf, If) => {
            If && (If.noSessionId || If.activityTimeout || If.sessionPastMaximumLength || If.crossTabAdoption) && (Nn.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: ff,
              changeReason: If
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = ff, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var ff;
          this._unsubscribeSessionId = null === (ff = this._instance.sessionManager) || void 0 === ff ? void 0 : ff.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var ff;
          null === (ff = this._unsubscribeSessionId) || void 0 === ff || ff.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(ff, tf) {
          var If;
          const bf = this._previousPageViewProperties(ff, tf);
          return this._currentPageview = {
            pathname: null !== (If = null == Ht ? void 0 : Ht.location.pathname) && void 0 !== If ? If : "",
            pageViewId: tf,
            timestamp: ff
          }, this._instance.scrollManager.resetContext(), bf
        }
        doPageLeave(ff) {
          var tf;
          return this._previousPageViewProperties(ff, null === (tf = this._currentPageview) || void 0 === tf ? void 0 : tf.pageViewId)
        }
        doEvent() {
          var ff;
          return {
            $pageview_id: null === (ff = this._currentPageview) || void 0 === ff ? void 0 : ff.pageViewId
          }
        }
        _previousPageViewProperties(ff, tf) {
          const If = this._currentPageview;
          if (!If) return {
            $pageview_id: tf
          };
          let bf = {
            $pageview_id: tf,
            $prev_pageview_id: If.pageViewId
          };
          const ef = this._instance.scrollManager.getContext();
          if (ef && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: ff,
              lastScrollY: tf,
              maxScrollY: If,
              maxContentHeight: Lf,
              lastContentY: nf,
              maxContentY: Ef
            } = ef;
            if (!(lI(ff) || lI(tf) || lI(If) || lI(Lf) || lI(nf) || lI(Ef))) {
              ff = Math.ceil(ff), tf = Math.ceil(tf), If = Math.ceil(If), Lf = Math.ceil(Lf), nf = Math.ceil(nf), Ef = Math.ceil(Ef);
              const ef = ff > 1 ? pI(tf / ff, 0, 1, Nn) : 1,
                af = ff > 1 ? pI(If / ff, 0, 1, Nn) : 1,
                df = Lf > 1 ? pI(nf / Lf, 0, 1, Nn) : 1,
                sf = Lf > 1 ? pI(Ef / Lf, 0, 1, Nn) : 1;
              bf = Mn(bf, {
                $prev_pageview_last_scroll: tf,
                $prev_pageview_last_scroll_percentage: ef,
                $prev_pageview_max_scroll: If,
                $prev_pageview_max_scroll_percentage: af,
                $prev_pageview_last_content: nf,
                $prev_pageview_last_content_percentage: df,
                $prev_pageview_max_content: Ef,
                $prev_pageview_max_content_percentage: sf
              })
            }
          }
          return If.pathname && (bf.$prev_pageview_pathname = If.pathname), If.timestamp && (bf.$prev_pageview_duration = (ff.getTime() - If.timestamp.getTime()) / 1e3), bf
        }
      };
    const ja = ["flags", "surveys"],
      Ra = {
        [Of]: {
          exposure: "hidden"
        },
        [Bf]: {
          exposure: "hidden"
        },
        [Qf]: {
          exposure: "hidden"
        },
        [jf]: {
          exposure: "hidden"
        },
        [Af]: {
          exposure: "hidden"
        },
        [Vf]: {
          exposure: "hidden"
        },
        [Rf]: {
          exposure: "event"
        },
        [Pf]: {
          exposure: "hidden"
        },
        [Zf]: {
          exposure: "hidden"
        },
        [yf]: {
          exposure: "event"
        },
        [mf]: {
          exposure: "hidden"
        },
        [hf]: {
          exposure: "event"
        },
        [vf]: {
          exposure: "event"
        },
        [Nf]: {
          exposure: "event"
        },
        [Gf]: {
          exposure: "hidden"
        },
        [xf]: {
          exposure: "event"
        },
        [Mf]: {
          exposure: "hidden"
        },
        [Wf]: {
          exposure: "hidden"
        },
        [ft]: {
          exposure: "hidden"
        },
        [tt]: {
          exposure: "event"
        },
        [qf]: {
          exposure: "event",
          shouldSkipFromEventProperties: ff => YI(ff)
        },
        [It]: {
          exposure: "event"
        },
        [bt]: {
          exposure: "event"
        },
        [et]: {
          exposure: "event"
        },
        [Lt]: {
          exposure: "event"
        },
        [nt]: {
          exposure: "hidden"
        },
        [uf]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Ef]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [nf]: {
          exposure: "hidden"
        },
        [af]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Uf]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Df]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [zf]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Jf]: {
          exposure: "hidden"
        },
        [rf]: {
          exposure: "hidden"
        },
        [of]: {
          exposure: "hidden"
        },
        [Xf]: {
          exposure: "hidden"
        },
        [dt]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [ct]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [st]: {
          exposure: "event"
        },
        [Dt]: {
          exposure: "hidden"
        },
        [zt]: {
          exposure: "hidden"
        },
        [ut]: {
          exposure: "hidden"
        },
        [Xt]: {
          exposure: "hidden"
        },
        [ot]: {
          exposure: "hidden"
        },
        [Ct]: {
          exposure: "event"
        },
        [wt]: {
          exposure: "event"
        },
        [Ut]: {
          exposure: "event"
        },
        [Jt]: {
          exposure: "event"
        },
        [Cf]: {
          exposure: "hidden"
        },
        [wf]: {
          exposure: "hidden"
        },
        [Et]: {
          exposure: "event"
        },
        [df]: {
          exposure: "hidden"
        },
        [sf]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [rt]: {
          exposure: "hidden"
        },
        [Tt]: {
          exposure: "hidden"
        },
        [Ot]: {
          exposure: "hidden"
        },
        [kt]: {
          exposure: "hidden"
        },
        [Kt]: {
          exposure: "hidden"
        },
        [lt]: {
          exposure: "hidden"
        },
        [Bt]: {
          exposure: "hidden"
        },
        [gf]: {
          exposure: "event"
        },
        [pf]: {
          exposure: "event"
        },
        [Ff]: {
          exposure: "event"
        },
        [Hf]: {
          exposure: "event"
        },
        [At]: {
          exposure: "event"
        },
        [St]: {
          exposure: "event"
        },
        [Vt]: {
          exposure: "hidden"
        },
        [jt]: {
          exposure: "hidden"
        },
        [Rt]: {
          exposure: "hidden"
        },
        [Pt]: {
          exposure: "hidden"
        },
        [yt]: {
          exposure: "hidden"
        },
        [mt]: {
          exposure: "hidden"
        },
        [ht]: {
          exposure: "hidden"
        },
        [vt]: {
          exposure: "hidden"
        },
        [Nt]: {
          exposure: "hidden"
        },
        [Gt]: {
          exposure: "event"
        }
      },
      Pa = [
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
      ya = ff => {
        const tf = Ra[ff];
        if (tf) return tf;
        for (const [If, bf] of Pa)
          if (0 === ff.indexOf(If)) return bf
      };

    function ma() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (bf) {
        return
      }
    }
    const ha = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (bf) {
          return !1
        }
      },
      va = (ff, tf) => ff >= tf && ha(),
      Na = (ff, tf, If, bf) => {
        if (0 === ff) {
          if (ha()) {
            const ff = tf + 1;
            return ff === If && bf(), ff
          }
          return tf
        }
        return 0
      },
      Ga = (ff, tf) => {
        try {
          let If;
          return JSON.stringify(ff, ((ff, tf) => {
            var bf;
            return hI(tf) ? (null !== (bf = If) && void 0 !== bf || (If = new WeakMap), If.has(tf) || If.set(tf, pn(tf)), If.get(tf)) : "bigint" == typeof tf ? tf.toString() : tf
          }), tf)
        } catch (tf) {
          return wI(ff)
        }
      },
      Za = ff => {
        const tf = null == II ? void 0 : II.createElement("a");
        return lI(tf) ? null : (tf.href = ff, tf)
      },
      xa = function(ff, tf) {
        const If = ((ff.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let bf;
        for (let ef = 0; If.length > ef; ef++) {
          const ff = If[ef].split("=");
          if (ff[0] === tf) {
            bf = ff;
            break
          }
        }
        if (!TI(bf) || 2 > bf.length) return "";
        {
          let ff = bf[1];
          try {
            ff = decodeURIComponent(ff)
          } catch (tf) {
            Nn.error("Skipping decoding for malformed query param: " + ff)
          }
          return ff.replace(/\+/g, " ")
        }
      },
      ia = function(ff, tf, If) {
        if (!ff || !tf || !tf.length) return ff;
        const bf = ff.split("#"),
          ef = bf[1],
          Lf = (bf[0] || "").split("?"),
          nf = Lf[1],
          Ef = Lf[0],
          af = (nf || "").split("&"),
          df = [];
        for (let Df = 0; af.length > Df; Df++) {
          const ff = af[Df].split("=");
          TI(ff) && (tf.includes(ff[0]) ? df.push(ff[0] + "=" + If) : df.push(af[Df]))
        }
        let sf = Ef;
        return null != nf && (sf += "?" + df.join("&")), null != ef && (sf += "#" + ef), sf
      },
      Ma = function(ff, tf) {
        const If = ff.match(new RegExp(tf + "=([^&]*)"));
        return If ? If[1] : null
      },
      Wa = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      qa = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...Wa],
      ga = "<masked>",
      pa = ["li_fat_id"];

    function Fa(ff, tf, If) {
      if (!II) return {};
      const bf = tf ? [...Wa, ...If || []] : [],
        ef = Ha(ia(II.URL, bf, ga), ff),
        Lf = function() {
          const ff = {};
          return xn(pa, (function(tf) {
            const If = IE(tf);
            ff[tf] = If || null
          })), ff
        }();
      return Mn(Lf, ef)
    }

    function Ha(ff, tf) {
      const If = qa.concat(tf || []),
        bf = {};
      return xn(If, (function(tf) {
        const If = xa(ff, tf);
        bf[tf] = If || null
      })), bf
    }

    function fd(ff) {
      const tf = function(ff) {
          return ff ? 0 === ff.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === ff.search("https?://(.*)bing.com") ? "bing" : 0 === ff.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === ff.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(ff),
        If = "yahoo" != tf ? "q" : "p",
        bf = {};
      if (!YI(tf)) {
        bf.$search_engine = tf;
        const ff = II ? xa(II.referrer, If) : "";
        ff.length && (bf.ph_keyword = ff)
      }
      return bf
    }

    function td() {
      return navigator.language || navigator.userLanguage
    }

    function Id() {
      const ff = td();
      return "string" == typeof ff ? ff.split("-")[0] : void 0
    }
    const bd = "$direct";

    function ed() {
      return (null == II ? void 0 : II.referrer) || bd
    }

    function Ld(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const bf = ff ? [...Wa, ...tf || []] : [],
        ef = If ? ze(null == bI ? void 0 : bI.href) : null == bI ? void 0 : bI.href,
        Lf = null == ef ? void 0 : ef.substring(0, 1e3);
      return {
        r: ed().substring(0, 1e3),
        u: Lf ? ia(Lf, bf, ga) : void 0
      }
    }

    function nd(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var If;
      const {
        r: bf,
        u: ef
      } = ff, Lf = tf ? ze(ef) : ef, nf = {
        $referrer: bf,
        $referring_domain: null == bf ? void 0 : bf == bd ? bd : null === (If = Za(bf)) || void 0 === If ? void 0 : If.host
      };
      if (Lf) {
        nf.$current_url = Lf;
        const ff = Za(Lf);
        nf.$host = null == ff ? void 0 : ff.host, nf.$pathname = null == ff ? void 0 : ff.pathname;
        const tf = Ha(Lf);
        Mn(nf, tf)
      }
      if (bf) {
        const ff = fd(bf);
        Mn(nf, ff)
      }
      return nf
    }

    function Ed() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (bf) {
        return
      }
    }
    const dd = {
        flags: sf,
        surveys: ct
      },
      cd = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      sd = ff => `${ff}_cookie_identity_change_pending`,
      Dd = ff => {
        let tf = "",
          If = 0;
        for (const bf of ff) {
          const ff = encodeURIComponent(JSON.stringify(bf).slice(1, -1)).length;
          if (If + ff > 1e3) break;
          tf += bf, If += ff
        }
        return tf
      },
      zd = "main",
      ud = [uf, Ef, af, Uf, Df, sf, zf, of],
      Xd = ff => -1 !== ud.indexOf(ff),
      od = [Af, Vf],
      Cd = ff => -1 !== od.indexOf(ff),
      wd = (ff, tf) => {
        try {
          return JSON.stringify(ff) === JSON.stringify(tf)
        } catch (Lf) {
          return ff === tf
        }
      },
      Ud = ff => {
        if (!ff) return {};
        const tf = JSON.parse(ff);
        return kI(tf) ? tf : {}
      },
      Jd = (ff, tf) => {
        xn(ff, ((If, bf) => {
          const ef = ya(bf);
          ef && "event" !== ef.exposure || {}.hasOwnProperty.call(tf, bf) || delete ff[bf]
        }))
      };
    var rd = class {
      constructor(ff, tf) {
        let If = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !ff.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = ff, this._ownsSplitStorage = If, this.props = {}, this._campaign_params_url = void 0, this._name = (ff => {
            let tf = "";
            return ff.token && (tf = ff.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), ff.persistence_name ? "ph_" + ff.persistence_name : "ph_" + tf + "_posthog"
          })(ff), this._disabled = ff.disable_persistence || !!tf, this.Kbf = this._buildStorage(ff), this._splitStorage = this._resolveSplitStorage(ff), this.load(bf), this._markLoadedCrossTabFeatureFlagChangesPending(), ff.debug && Nn.info("Persistence loaded", ff.persistence, re({}, this.props)), this.update_config(ff, ff, tf), this.save(), Ht) {
          const ff = () => this.flush();
          fE(Ht, "beforeunload", ff, {
            capture: !1
          }), fE(Ht, "pagehide", ff, {
            capture: !1
          }), this._onStorage = ff => {
            if (this._splitStorageEligible && (!ff.storageArea || ff.storageArea === (null == Ht ? void 0 : Ht.localStorage)) && ff.key)
              if (ff.key !== this._name) {
                if (this._splitStorage) {
                  const tf = ja.find((tf => ff.key === this._groupEntryName(tf)));
                  tf && this._syncCrossTabFeatureFlagProperties(ff.key, tf)
                }
              } else this._syncCrossTabFeatureFlagProperties(ff.key, zd)
          }, fE(Ht, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(ff) {
        Object.entries(ff).forEach((ff => {
          let [tf, If] = ff;
          const bf = this._pendingCrossTabFeatureFlagChanges.get(tf);
          if (!Xd(tf) || !0 === bf) return;
          if (!0 === If) return void this._setCrossTabFeatureFlagChangesPending(tf, !0);
          const ef = new Set(bf || []);
          If.forEach((ff => ef.add(ff))), ef.size && this._setCrossTabFeatureFlagChangesPending(tf, ef)
        }))
      }
      onCrossTabFeatureFlagChange(ff) {
        return this._crossTabFeatureFlagHandlers.add(ff), () => this._crossTabFeatureFlagHandlers.delete(ff)
      }
      destroy() {
        this._onStorage && Ht && (Ht.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(ff, tf) {
        let If, bf, ef = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (bf = XE._get(ff), YI(bf)) {
            const ff = this._slotWriteState(tf);
            return ff.storageValue = null, tf !== zd && (ff.persisted = !1), !1
          }
          If = Ud(bf)
        } catch (ff) {
          return !1
        }
        const Lf = tf === zd ? If : XE._parse(this._name);
        if (Lf && this._hasCrossTabFeatureFlagIdentityMismatch(Lf)) return !1;
        const nf = this._mergeCrossTabFeatureFlagProperties(If, tf, ef);
        return tf === zd && this._splitStorage && !wd(this._partitionProps().main, If) || this._rememberCrossTabStorageFingerprint(If, tf, !0, bf), nf
      }
      _hasCrossTabFeatureFlagIdentityMismatch(ff) {
        const tf = this.props[kf],
          If = ff[kf];
        return !lI(tf) && !lI(If) && tf !== If
      }
      _rememberCrossTabStorageFingerprint(ff, tf, If, bf) {
        const ef = this._slotWriteState(tf);
        ef.storageValue = bf, tf !== zd && (ef.persisted = If);
        try {
          ef.fingerprint = this._entryFingerprint(ff, tf)
        } catch (ff) {
          ef.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(ff, tf, If) {
        let bf = !1;
        return ud.forEach((If => {
          var ef;
          const Lf = null === (ef = ya(If)) || void 0 === ef ? void 0 : ef.storageGroup;
          if (tf === zd && this._splitStorage && Lf || tf !== zd && Lf !== tf) return;
          const nf = If in ff,
            Ef = this._mergePendingCrossTabFeatureFlagChanges(If, nf ? ff[If] : void 0),
            af = this._pendingCrossTabFeatureFlagChanges.has(If) ? If in this.props : nf;
          af === If in this.props && wd(Ef, this.props[If]) || (af ? this._setProp(If, Ef, !1) : this._deleteProp(If, !1), bf = !0)
        })), bf && If && this._crossTabFeatureFlagHandlers.forEach((ff => ff())), bf
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const ff = XE._get(this._name),
            tf = this._slotWriteState(zd);
          let If, bf = !1,
            ef = !1;
          if (ff !== tf.storageValue)
            if (YI(ff)) tf.storageValue = null;
            else {
              if (If = Ud(ff), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(If), this._crossTabFeatureFlagIdentityMismatch) return !1;
              ef = this._mergeCrossTabFeatureFlagProperties(If, zd, !1), !this._splitStorage || wd(this._partitionProps().main, If) ? this._rememberCrossTabStorageFingerprint(If, zd, !0, ff) : tf.storageValue = ff, bf = !0
            } return this._splitStorage && ja.forEach((ff => {
            const tf = XE._get(this._groupEntryName(ff)),
              Lf = this._slotWriteState(ff),
              nf = If || {},
              Ef = bf && ud.some((tf => {
                var If;
                return (null === (If = ya(tf)) || void 0 === If ? void 0 : If.storageGroup) === ff && tf in nf
              }));
            if (tf === Lf.storageValue && !Ef) return;
            if (YI(tf)) return Lf.storageValue = null, Lf.persisted = !1, void(Ef && (ef = this._mergeCrossTabFeatureFlagProperties(nf, ff, !1) || ef));
            const af = Ud(tf);
            ef = this._mergeCrossTabFeatureFlagProperties(af, ff, !1) || ef, this._rememberCrossTabStorageFingerprint(af, ff, !0, tf)
          })), ef
        } catch (bf) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(ff, tf) {
        this._pendingCrossTabFeatureFlagChanges.set(ff, tf);
        const If = ya(ff);
        (null == If ? void 0 : If.volatile) || (this._slotWriteState((this._splitStorage ? null == If ? void 0 : If.storageGroup : void 0) || zd).fingerprint = void 0, this._markGroupDirty(ff))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        ud.forEach((ff => this._pendingCrossTabFeatureFlagChanges.set(ff, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const ff = XE._get(this._name),
            tf = Ud(ff);
          this._slotWriteState(zd).storageValue = ff, ud.forEach((ff => {
            var If;
            const bf = this._splitStorage ? null === (If = ya(ff)) || void 0 === If ? void 0 : If.storageGroup : void 0,
              ef = bf ? XE._get(this._groupEntryName(bf)) : null;
            if (bf) {
              const ff = this._slotWriteState(bf);
              ff.storageValue = ef, ff.persisted = !YI(ef)
            }
            const Lf = bf && !YI(ef) ? Ud(ef) : tf;
            ff in this.props ? this._markPendingCrossTabFeatureFlagChanges(ff, Lf[ff], this.props[ff]) : ff in Lf && this._setCrossTabFeatureFlagChangesPending(ff, !0)
          }))
        } catch (bf) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(ff, tf) {
        const If = this._pendingCrossTabFeatureFlagChanges.get(ff);
        if (!If) return tf;
        if (!0 === If) return this.props[ff];
        if ("$active_feature_flags" === ff) {
          const bf = new Set(TI(tf) ? tf : []),
            ef = new Set(TI(this.props[ff]) ? this.props[ff] : []);
          return If.forEach((ff => ef.has(ff) ? bf.add(ff) : bf.delete(ff))), Array.from(bf)
        }
        const bf = kI(tf) ? re({}, tf) : {},
          ef = kI(this.props[ff]) ? this.props[ff] : {};
        return If.forEach((ff => {
          ff in ef ? bf[ff] = ef[ff] : delete bf[ff]
        })), bf
      }
      _markPendingCrossTabFeatureFlagChanges(ff, tf, If) {
        if (!Xd(ff)) return;
        const bf = this._pendingCrossTabFeatureFlagChanges.get(ff);
        if (!0 === bf) return;
        let ef = tf;
        if (this._splitStorageEligible) try {
          var Lf;
          const tf = this._splitStorage ? null === (Lf = ya(ff)) || void 0 === Lf ? void 0 : Lf.storageGroup : void 0,
            If = tf ? this._groupEntryName(tf) : this._name;
          ef = Ud(XE._get(If))[ff]
        } catch (ff) {}
        const nf = new Set(bf || []);
        if ("$active_feature_flags" === ff) {
          if (!lI(tf) && !TI(tf) || !lI(ef) && !TI(ef) || !TI(If)) return void this._setCrossTabFeatureFlagChangesPending(ff, !0);
          const bf = new Set(tf || []),
            Lf = new Set(ef || []),
            Ef = new Set(If);
          new Set([...bf, ...Ef]).forEach((ff => {
            bf.has(ff) !== Ef.has(ff) && nf.add(ff)
          })), nf.forEach((ff => {
            Lf.has(ff) === Ef.has(ff) && nf.delete(ff)
          }))
        } else {
          if (!kI(If)) return void(wd(ef, If) ? this._pendingCrossTabFeatureFlagChanges.delete(ff) : this._setCrossTabFeatureFlagChangesPending(ff, !0));
          {
            if (!lI(tf) && !kI(tf) || lI(tf) && KI(If) && lI(ef)) return void this._setCrossTabFeatureFlagChangesPending(ff, !0);
            const bf = kI(tf) ? tf : {},
              Lf = kI(ef) ? ef : {};
            new Set([...Object.keys(bf), ...Object.keys(If)]).forEach((ff => {
              ff in bf == ff in If && wd(bf[ff], If[ff]) || nf.add(ff)
            })), nf.forEach((ff => {
              ff in Lf == ff in If && wd(Lf[ff], If[ff]) && nf.delete(ff)
            }))
          }
        }
        nf.size ? this._setCrossTabFeatureFlagChangesPending(ff, nf) : this._pendingCrossTabFeatureFlagChanges.delete(ff)
      }
      _saveDebounceMs() {
        var ff;
        const tf = null === (ff = this._config) || void 0 === ff ? void 0 : ff.persistence_save_debounce_ms;
        return SI(tf) && tf > 0 ? tf : 0
      }
      _rememberCurrentCookieProperties(ff) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (ff) try {
            const tf = rE(ff, this._config.cookie_persisted_properties || []),
              If = OE(tf, this._config.cookie_persisted_properties || []),
              bf = JSON.stringify(tf) + "|" + JSON.stringify(If),
              ef = zE._get(this._name) || void 0;
            ef && KE(this._name, ef) === bf && (this._lastSeenCookiePropertiesFingerprint = bf, this._lastSeenMainCookieValue = ef)
          } catch (ff) {} else try {
            const ff = zE._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = ff ? KE(this._name, ff) : void 0, this._lastSeenMainCookieValue = ff
          } catch (ff) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(ff) {
        let tf, If = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !If || this._cookieSyncSuppressed || !ff.cookieWinsOnConflict || "localstorage+cookie" !== ff.persistence.toLowerCase()) return !1;
        try {
          tf = zE._get(this._name) || void 0
        } catch (ff) {}
        if (!tf || tf === this._lastSeenMainCookieValue) return !1;
        const bf = KE(this._name, tf);
        let ef;
        try {
          ef = JE(JSON.parse(tf))
        } catch (ff) {
          return !1
        }
        if ((zE._get(this._name) || void 0) !== tf) return !1;
        this._lastSeenCookiePropertiesFingerprint = bf, this._lastSeenMainCookieValue = tf;
        const Lf = kE(this._name, tf),
          nf = [...CE, ...Lf.properties],
          zf = {};
        if (Object.keys(ef).forEach((ff => {
            const tf = ef[ff];
            (lI(tf) || YI(tf) || "" === tf || "$user_state" === ff && "anonymous" !== tf && "identified" !== tf) && (zf[ff] = !0, delete ef[ff])
          })), KI(ef)) return !1;
        const wf = "distinct_id" in ef || "anonymous" === ef.$user_state || "identified" === ef.$user_state,
          Jf = this.props,
          rf = Jf[kf],
          Tf = Jf[rt],
          Of = Mn({}, Jf);
        [...CE, ...ff.cookie_persisted_properties || []].forEach((ff => {
          if (-1 !== nf.indexOf(ff) && !(ff in ef) && !zf[ff] && (wf || "distinct_id" !== ff && "$user_state" !== ff)) {
            const tf = Of[ff];
            (Lf.isValid || -1 === CE.indexOf(ff) || !1 !== tf && 0 !== tf) && delete Of[ff]
          }
        })), this.props = Mn(Of, ef), ud.forEach((ff => {
          const tf = ff in this.props;
          ff in Jf === tf && wd(Jf[ff], this.props[ff]) || (tf ? this._markPendingCrossTabFeatureFlagChanges(ff, Jf[ff], this.props[ff]) : this._setCrossTabFeatureFlagChangesPending(ff, !0))
        })), !wf || "$user_state" in ef || "$user_state" in this.props || this._setProp(rt, xt);
        const Kf = this.props[kf],
          lf = this.props[rt];
        return !wf || Kf === rf && lf === Tf || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, YE._set(sd(this._name), !0), this._deleteProp(of), this._deleteProp(Ef), this._deleteProp(uf), this._deleteProp(af), this._deleteProp(Uf), this._deleteProp(Df), this._deleteProp(sf), this._deleteProp(df), this._deleteProp(Cf), "anonymous" !== lf || "identified" !== Tf && "anonymous" !== ef.$user_state && (lI(rf) || Kf === rf) || (Jd(this.props, ef), this._deleteProp(Xf)), "identified" === lf ? this.props.$user_id = Kf : delete this.props.$user_id, this._deleteProp(Bf)), !0
      }
      consumeCookieIdentityChange() {
        const ff = sd(this._name),
          tf = this._cookieIdentityChangePending || !!YE._get(ff);
        return this._cookieIdentityChangePending = !1, tf && YE._remove(ff), tf
      }
      _beginCookieSyncSuppression() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !ff || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (lI(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[zd], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let ff = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          ff ? this._publishSuppressedCookieSnapshot() : lI(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(ff) {
        -1 === cd.indexOf(ff.persistence.toLowerCase()) && (Nn.critical("Unknown persistence type " + ff.persistence + "; falling back to localStorage+cookie"), ff.persistence = "localStorage+cookie");
        const tf = function() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const bf = [...CE, ...ff];
          return re(re({}, XE), {}, {
            _parse(ff) {
              try {
                let Lf, nf = {};
                try {
                  Lf = zE._get(ff) || void 0, nf = Lf ? JE(JSON.parse(Lf)) : {}
                } catch (ff) {}
                const Ef = JSON.parse(XE._get(ff) || "{}");
                let af;
                if (tf) {
                  const tf = kE(ff, Lf),
                    If = [...CE, ...tf.properties],
                    df = {};
                  Object.keys(nf).forEach((ff => {
                    const tf = nf[ff];
                    YI(tf) || "" === tf || "$user_state" === ff && "anonymous" !== tf && "identified" !== tf || (df[ff] = tf)
                  }));
                  const sf = "distinct_id" in df || "anonymous" === df.$user_state || "identified" === df.$user_state;
                  if (Object.keys(df).length > 0) {
                    var ef;
                    const ff = Ef[kf],
                      Lf = null !== (ef = Ef.$user_state) && void 0 !== ef ? ef : xt;
                    bf.forEach((ff => {
                      if (-1 !== If.indexOf(ff) && !(ff in nf) && (sf || "distinct_id" !== ff && "$user_state" !== ff)) {
                        const If = Ef[ff];
                        (tf.isValid || -1 === CE.indexOf(ff) || !1 !== If && 0 !== If) && delete Ef[ff]
                      }
                    })), !sf || "$user_state" in nf || "$user_state" in Ef || (Ef[rt] = xt), !sf || ("distinct_id" in df ? df[kf] : Ef[kf]) === ff && ("$user_state" in df ? df[rt] : Ef[rt]) === Lf || (oE.forEach((ff => delete Ef[ff])), "identified" === df.$user_state && "distinct_id" in df ? Ef.$user_id = df[kf] : delete Ef.$user_id, "identified" !== df.$user_state && (delete Ef[Et], delete Ef[Xf]), delete Ef.__alias)
                  }
                  af = Mn(Ef, df)
                } else af = Mn(nf, Ef);
                return If() || XE._set(ff, af), af
              } catch (ff) {}
              return null
            },
            _set(If, bf, ef, Lf, nf, Ef) {
              const af = XE._set(If, bf, void 0, void 0, Ef);
              try {
                const df = rE(bf, ff);
                if (Object.keys(df).length) {
                  if (tf) {
                    const tf = wE(If),
                      sf = OE(df, ff);
                    if (zE._set(tf, sf, ef, Lf, nf, Ef), zE._get(tf) !== JSON.stringify(sf)) {
                      zE._remove(tf, Lf);
                      const ff = rE(bf);
                      return zE._set(If, ff, ef, Lf, nf, Ef), af
                    }
                  }
                  zE._set(If, df, ef, Lf, nf, Ef)
                }
              } catch (ff) {
                XE._error(ff)
              }
              return af
            },
            _remove(ff, tf) {
              try {
                null == Ht || Ht.localStorage.removeItem(ff), zE._remove(ff, tf), zE._remove(wE(ff), tf)
              } catch (ff) {
                XE._error(ff)
              }
            }
          })
        }(ff.cookie_persisted_properties || [], ff.cookieWinsOnConflict, (() => !!this._disabled));
        let If, bf = !1,
          ef = !1;
        const Lf = ff.persistence.toLowerCase();
        return "localstorage" === Lf && XE._is_supported() ? (If = XE, ef = !0) : "localstorage+cookie" === Lf && tf._is_supported() ? (If = tf, ef = !0, bf = !0) : "sessionstorage" === Lf && YE._is_supported() ? If = YE : "memory" === Lf ? If = BE : "cookie" === Lf && zE._is_supported() ? (If = zE, bf = !0) : tf._is_supported() ? (If = tf, ef = !0, bf = !0) : zE._is_supported() ? (If = zE, bf = !0) : If = BE, this._splitStorageEligible = ef, this._storesIdentityInCookie = bf, If
      }
      _groupEntryName(ff) {
        return `${this._name}__${ff}`
      }
      _resolveSplitStorage(ff) {
        return this._splitStorageEligible && !!ff.split_storage
      }
      properties() {
        const ff = {};
        return xn(this.props, ((tf, If) => {
          const bf = ya(If);
          if (!bf || "event" === bf.exposure) {
            var ef;
            if (null == bf || null === (ef = bf.shouldSkipFromEventProperties) || void 0 === ef ? void 0 : ef.call(bf, tf)) return;
            ff[If] = tf
          }
        })), ff
      }
      load() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !ff) return;
        const tf = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          If = tf ? XE._parse(this._name) : null;
        let bf = {};
        if (tf) try {
          bf = JE(zE._parse(this._name)), xn(bf, ((ff, tf) => {
            (lI(ff) || YI(ff) || "" === ff) && delete bf[tf]
          }))
        } catch (ff) {}
        const ef = this.Kbf._parse(this._name);
        if (ef && (this.props = Mn({}, ef)), this._splitStorage && this._loadGroupEntries(), tf && ef) {
          var Lf, nf;
          const ff = null == If ? void 0 : If[kf],
            tf = null !== (Lf = null == If ? void 0 : If.$user_state) && void 0 !== Lf ? Lf : xt,
            Ef = ef[kf],
            af = null !== (nf = ef.$user_state) && void 0 !== nf ? nf : xt;
          if (Ef !== ff || af !== tf) {
            this._cookieIdentityChangePending = !0, this._disabled || YE._set(sd(this._name), !0);
            const If = Mn({}, this.props);
            oE.forEach((ff => delete If[ff])), "anonymous" !== af || "identified" !== tf && "anonymous" !== bf.$user_state && (lI(ff) || Ef === ff) || (Jd(If, bf), delete If[Xf]), this.props = If;
            const ef = new Set;
            oE.forEach((ff => {
              var tf;
              const If = null === (tf = ya(ff)) || void 0 === tf ? void 0 : tf.storageGroup;
              If && ef.add(If)
            })), ef.forEach((ff => {
              if (this._disabled) return;
              const tf = {};
              xn(this.props, ((If, bf) => {
                var ef;
                (null === (ef = ya(bf)) || void 0 === ef ? void 0 : ef.storageGroup) === ff && (tf[bf] = If)
              })), KI(tf) ? (XE._remove(this._groupEntryName(ff)), this._slotState[ff] = {}) : XE._set(this._groupEntryName(ff), tf) && (this._slotState[ff] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(tf, ff)
              })
            }))
          }
        }
        YE._get(sd(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const ff of ja) {
          const tf = XE._parse(this._groupEntryName(ff));
          if (tf && !KI(tf)) {
            const If = this._slotWriteState(ff);
            If.persisted = !0, this._mainCarriesGroupKey(ff) || (If.fingerprint = this._entryFingerprint(tf, ff)), this._groupEntryIsStale(ff, tf) || Mn(this.props, tf)
          }
        }
      }
      _mainCarriesGroupKey(ff) {
        return Object.keys(this.props).some((tf => {
          var If;
          return (null === (If = ya(tf)) || void 0 === If ? void 0 : If.storageGroup) === ff
        }))
      }
      _groupEntryIsStale(ff, tf) {
        const If = dd[ff];
        if (!If) return !1;
        const bf = tf[If],
          ef = this.props[If];
        return SI(bf) && SI(ef) && ef > bf
      }
      refreshKey(ff) {
        var tf;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(ff)) return;
        const If = this._splitStorage ? null === (tf = ya(ff)) || void 0 === tf ? void 0 : tf.storageGroup : void 0,
          bf = If ? XE._parse(this._groupEntryName(If)) : this.Kbf._parse(this._name);
        if (bf && ff in bf) this._setProp(ff, bf[ff], !1);
        else {
          if (If) {
            const tf = this.Kbf._parse(this._name);
            if (tf && ff in tf) return void this._setProp(ff, tf[ff], !1)
          }
          this._deleteProp(ff, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const ff = this._saveDebounceMs();
        ff > 0 ? lI(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), ff)) : this._writeNow()
      }
      flush() {
        lI(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !ff) return;
        ff || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || od.forEach((ff => this.refreshKey(ff))));
        const tf = !ff && !this._storageMigrationInProgress;
        tf || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const If = !!tf && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && Nn.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(If && this._crossTabFeatureFlagHandlers.forEach((ff => ff())));
        const bf = this._writeEntry(this.Kbf, this._name, this.props, zd);
        "written" === bf && this._rememberCurrentCookieProperties(this.props), "failed" !== bf && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), If && this._crossTabFeatureFlagHandlers.forEach((ff => ff()))
      }
      _writeNowSplit() {
        const {
          main: ff,
          groups: tf
        } = this._partitionProps(), If = this._writeEntry(this.Kbf, this._name, ff, zd);
        "written" === If && this._rememberCurrentCookieProperties(ff), "failed" !== If && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), ud.forEach((ff => {
          var tf;
          (null === (tf = ya(ff)) || void 0 === tf ? void 0 : tf.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(ff)
        })));
        for (const ef of ja) {
          var bf;
          const ff = tf[ef];
          if (KI(ff) && !(null === (bf = this._slotState[ef]) || void 0 === bf ? void 0 : bf.persisted)) {
            ud.forEach((ff => {
              var tf;
              (null === (tf = ya(ff)) || void 0 === tf ? void 0 : tf.storageGroup) === ef && this._pendingCrossTabFeatureFlagChanges.delete(ff)
            }));
            continue
          }
          const If = this._writeEntry(XE, this._groupEntryName(ef), ff, ef);
          "failed" !== If && ud.forEach((ff => {
            const tf = ya(ff);
            (null == tf ? void 0 : tf.storageGroup) !== ef || "written" !== If && tf.volatile || this._pendingCrossTabFeatureFlagChanges.delete(ff)
          }))
        }
      }
      _partitionProps() {
        const ff = {},
          tf = {
            flags: {},
            surveys: {}
          };
        return xn(this.props, ((If, bf) => {
          var ef;
          const Lf = null === (ef = ya(bf)) || void 0 === ef ? void 0 : ef.storageGroup;
          Lf ? tf[Lf][bf] = If : ff[bf] = If
        })), {
          main: ff,
          groups: tf
        }
      }
      _entryFingerprint(ff, tf) {
        if (tf === zd) return JSON.stringify(ff) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const If = {};
        return xn(ff, ((ff, tf) => {
          var bf;
          If[tf] = (null === (bf = ya(tf)) || void 0 === bf ? void 0 : bf.volatile) ? "__volatile__" : ff
        })), JSON.stringify(If)
      }
      _writeEntry(ff, tf, If, bf) {
        const ef = this._slotWriteState(bf);
        if (bf !== zd && !ef.bS && !lI(ef.fingerprint)) return "skipped";
        let Lf;
        try {
          if (Lf = this._entryFingerprint(If, bf), Lf === ef.fingerprint) return ef.bS = !1, "skipped"
        } catch (ff) {
          Lf = void 0
        }
        return ff._set(tf, If, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (ef.bS = !1, bf !== zd && (ef.persisted = !0), lI(Lf) || (ef.fingerprint = Lf), this._splitStorageEligible && (ef.storageValue = XE._get(tf)), "written") : (this._config.debug && Nn.warn(`failed to persist storage entry "${tf}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: ff = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), lI(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.Kbf._remove(this._name, !1), this.Kbf._remove(this._name, !0), !ff && this._ownsSplitStorage)
          for (const tf of ja) XE._remove(this._groupEntryName(tf));
        ff ? delete this._slotState[zd] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(ff, tf, If) {
        if (kI(ff)) {
          this.syncCookieProperties(), lI(tf) && (tf = "None"), this._expire_days = lI(If) ? this._default_expiry : If;
          let bf = !1;
          if (xn(ff, ((ff, If) => {
              this.props.hasOwnProperty(If) && this.props[If] !== tf || (this._setProp(If, ff), bf = !0)
            })), bf) return this.save(), !0
        }
        return !1
      }
      register(ff, tf) {
        if (kI(ff)) {
          this.syncCookieProperties(), this._expire_days = lI(tf) ? this._default_expiry : tf;
          let If = !1;
          if (xn(ff, ((tf, bf) => {
              ff.hasOwnProperty(bf) && (this.props[bf] !== tf || kI(tf) || TI(tf)) && (this._setProp(bf, tf), If = !0)
            })), If) return this.save(), !0
        }
        return !1
      }
      unregister(ff) {
        this.syncCookieProperties();
        const tf = "string" == typeof ff ? [ff] : ff;
        let If = !1;
        for (const bf of tf) bf in this.props && (this._deleteProp(bf), If = !0);
        If && this.save()
      }
      update_campaign_params() {
        const ff = null == II ? void 0 : II.URL;
        if (ff === this._campaign_params_url) return;
        const tf = Fa(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          If = !KI(gn(tf));
        return If && this.register(tf), this._campaign_params_url = ff, If ? tf : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const ff = null == II ? void 0 : II.referrer;
          return ff ? fd(ff) : {}
        }())
      }
      update_referrer_info() {
        var ff;
        this.register_once({
          $referrer: ed(),
          $referring_domain: (null == II ? void 0 : II.referrer) && (null === (ff = Za(II.referrer)) || void 0 === ff ? void 0 : ff.host) || bd
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const ff = Ld(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [lt]: this._storesIdentityInCookie ? {
            r: Dd(ff.r),
            u: ff.u ? Dd(ff.u) : void 0
          } : ff
        }, void 0)
      }
      get_initial_props() {
        const ff = {};
        xn([Kt, kt], (tf => {
          const If = this.props[tf];
          If && xn(If, (function(tf, If) {
            ff["$initial_" + CI(If)] = tf
          }))
        }));
        const tf = this.props[lt];
        if (tf) {
          const If = function(ff) {
            const tf = nd(ff, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              If = {};
            return xn(tf, (function(ff, tf) {
              If[`$initial_${CI(tf)}`] = ff
            })), If
          }(tf, this._config.disable_capture_url_hashes);
          Mn(ff, If)
        }
        return ff
      }
      safe_merge(ff) {
        return xn(this.props, (function(tf, If) {
          If in ff || (ff[If] = tf)
        })), ff
      }
      update_config(ff, tf, If) {
        const bf = ff.persistence !== tf.persistence,
          ef = !((ff, tf) => {
            if (ff.length !== tf.length) return !1;
            const If = [...ff].sort(),
              bf = [...tf].sort();
            return If.every(((ff, tf) => ff === bf[tf]))
          })(ff.cookie_persisted_properties || [], tf.cookie_persisted_properties || []),
          Lf = bf || ef,
          nf = ff.cookieWinsOnConflict !== tf.cookieWinsOnConflict,
          Ef = ff.disable_persistence || !!If,
          af = !!this._disabled && !Ef;
        Ef || this._syncCookieProperties(tf, af), this._config = ff, !Ef && (bf || ef || nf) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(re(re({}, ff), {}, {
          cookie_persisted_properties: tf.cookie_persisted_properties
        }), af));
        const df = Lf || nf ? this._buildStorage(ff) : this.Kbf;
        this._truncateExistingPersonInfoForCookie();
        const sf = this._resolveSplitStorage(ff),
          Df = Lf || sf !== this._splitStorage,
          zf = !Ef && (Df || ff.cross_subdomain_cookie !== this._cross_subdomain || ff.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(af);
        this._storageMigrationInProgress = Df;
        try {
          if (this._default_expiry = this._expire_days = ff.cookie_expiration, this.set_disabled(Ef), this.set_cross_subdomain(ff.cross_subdomain_cookie), this.set_secure(ff.secure_cookie), Df) {
            const ff = this.props;
            this.clear(), this.Kbf = df, this._splitStorage = sf, this.props = ff, this.save()
          } else nf && (this.Kbf = df, Ef || (delete this._slotState[zd], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, zf && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const ff = this.props[lt];
        if (!this._storesIdentityInCookie || !kI(ff) || "string" != typeof ff.r) return;
        const tf = Dd(ff.r),
          If = "string" == typeof ff.u ? Dd(ff.u) : ff.u;
        tf === ff.r && If === ff.u || this._setProp(lt, re(re({}, ff), {}, {
          r: tf,
          u: If
        }))
      }
      set_disabled(ff) {
        this._disabled = ff, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(ff) {
        ff !== this._cross_subdomain && (this._cross_subdomain = ff, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(ff) {
        ff !== this._secure && (this._secure = ff, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(ff, tf) {
        const If = this.props.__timers || {};
        If[ff] = tf, this._setProp(jf, If), this.save()
      }
      remove_event_timer(ff) {
        const tf = this.props.__timers || {},
          If = tf[ff];
        return lI(If) || (delete tf[ff], this._setProp(jf, tf), this.save()), If
      }
      get_property(ff) {
        return this.props[ff]
      }
      set_property(ff, tf) {
        this._setProp(ff, tf), this.save()
      }
      _setProp(ff, tf) {
        let If = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var bf;
        const ef = this.props[ff];
        this.props[ff] = tf, If && ("distinct_id" !== ff && "$user_state" !== ff || ef === tf || (this._localIdentityChangePending = !0), Cd(ff) && !wd(ef, tf) && this._metaIdentifierChangePending.add(ff), this._markPendingCrossTabFeatureFlagChanges(ff, ef, tf), (null === (bf = ya(ff)) || void 0 === bf ? void 0 : bf.volatile) || this._markGroupDirty(ff))
      }
      _deleteProp(ff) {
        let tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[ff], tf && (Xd(ff) && this._setCrossTabFeatureFlagChangesPending(ff, !0), Cd(ff) && this._metaIdentifierChangePending.add(ff), this._markGroupDirty(ff))
      }
      _markGroupDirty(ff) {
        var tf;
        const If = null === (tf = ya(ff)) || void 0 === tf ? void 0 : tf.storageGroup;
        If && (this._slotWriteState(If).bS = !0)
      }
      _slotWriteState(ff) {
        return this._slotState[ff] || (this._slotState[ff] = {})
      }
    };
    const Td = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      Od = "events",
      kd = "cancelEvents",
      Kd = "popover",
      ld = "api",
      Bd = "widget",
      Qd = "survey shown",
      Yd = "survey dismissed",
      Ad = "survey sent",
      Sd = "$survey_id",
      Vd = "$survey_iteration",
      jd = "$survey_last_seen_date",
      Rd = "popover",
      Pd = "inline";

    function yd(ff) {
      let tf = !0;
      return {
        dispose() {
          if (tf) {
            tf = !1;
            const If = ff();
            If && OI(If.then) && If.then(void 0, (() => {}))
          }
        }
      }
    }
    const md = "product tour shown",
      hd = "$product_tour_last_seen_date",
      vd = "$product_tour_type",
      Nd = Gn("[RateLimiter]");
    var Gd = class {
      constructor(ff) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = ff => {
          const tf = ff.text;
          if (tf && tf.length) try {
            (JSON.parse(tf).quota_limited || []).forEach((ff => {
              Nd.info(`${ff||"events"} is quota limited.`), this.serverLimits[ff] = (new Date).getTime() + 6e4
            }))
          } catch (ff) {
            return void Nd.warn(`could not rate limit - continuing. Error: "${null==ff?void 0:ff.message}"`, {
              text: tf
            })
          }
        }, this.instance = ff, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var ff;
        return (null === (ff = this.instance.config.rate_limiting) || void 0 === ff ? void 0 : ff.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var ff;
        return Math.max((null === (ff = this.instance.config.rate_limiting) || void 0 === ff ? void 0 : ff.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var tf, If, bf;
        const {
          captureEventsBurstLimit: ef,
          captureEventsPerSecond: Lf
        } = this, nf = (new Date).getTime(), Ef = null !== (tf = null === (If = this.instance.persistence) || void 0 === If ? void 0 : If.get_property("$capture_rate_limit")) && void 0 !== tf ? tf : {
          tokens: ef,
          last: nf
        };
        Ef.tokens += (nf - Ef.last) / 1e3 * Lf, Ef.last = nf, Ef.tokens > ef && (Ef.tokens = ef);
        const af = 1 > Ef.tokens;
        if (af || ff || (Ef.tokens = Math.max(0, Ef.tokens - 1)), af && !ff) {
          const ff = (SI(Ef.dropped) ? Ef.dropped : 0) + 1;
          Ef.dropped = ff, !this.lastEventRateLimited && this._captureWarning(ff) && (Ef.dropped = 0)
        }
        return this.lastEventRateLimited = af, null === (bf = this.instance.persistence) || void 0 === bf || bf.set_property("$capture_rate_limit", Ef), {
          isRateLimited: af,
          remainingTokens: Ef.tokens
        }
      }
      _isPropertyAllowed(ff) {
        const tf = this.instance.config.property_denylist;
        return !TI(tf) || !tf.includes(ff)
      }
      _triggeringPage() {
        var ff;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == bI ? void 0 : bI.pathname)) return `${null!==(ff=bI.origin)&&void 0!==ff?ff:""}${bI.pathname}`
      }
      _captureWarning(ff) {
        var tf, If;
        const {
          captureEventsBurstLimit: bf,
          captureEventsPerSecond: ef
        } = this, Lf = this._triggeringPage(), nf = this._isPropertyAllowed("$session_id") ? null === (tf = (If = this.instance).get_session_id) || void 0 === tf ? void 0 : tf.call(If) : void 0, Ef = [`${ff} event(s) dropped since the last warning`, Lf ? `triggered on ${Lf}` : void 0, nf ? `session ${nf}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${Ef}. Config is set to ${ef} events per second and ${bf} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(ff) {
        const tf = this.serverLimits[ff || "events"] || !1;
        return !1 !== tf && (new Date).getTime() < tf
      }
    };
    const Zd = Gn("[RemoteConfig]");
    var xd = class {
      constructor(ff) {
        this._instance = ff
      }
      get remoteConfig() {
        var ff;
        return null === (ff = cI._POSTHOG_REMOTE_CONFIG) || void 0 === ff || null === (ff = ff[this._instance.config.token]) || void 0 === ff ? void 0 : ff.config
      }
      _loadRemoteConfigJs(ff) {
        var tf, If, bf;
        (null === (tf = cI.__PosthogExtensions__) || void 0 === tf ? void 0 : tf.loadExternalDependency) ? null === (If = cI.__PosthogExtensions__) || void 0 === If || null === (bf = If.loadExternalDependency) || void 0 === bf || bf.call(If, this._instance, "remote-config", (() => ff(this.remoteConfig))): ff()
      }
      _loadRemoteConfigJSON(ff) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: ff
        })
      }
      load() {
        try {
          if (this.remoteConfig) return Zd.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void Zd.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((ff => {
            if (!ff) return Zd.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((ff => {
              this._onRemoteConfig(ff.json, ff)
            }));
            this._onRemoteConfig(ff)
          }))
        } catch (bf) {
          Zd.error("Error loading remote config", bf), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(ff, tf) {
        !ff && tf && (0 === tf.statusCode ? tf.error || Zd.warn("Failed to fetch remote config from PostHog.") : Zd.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(ff ? {
            ok: !0,
            config: ff
          } : {
            ok: !1
          })
        } catch (ff) {
          Zd.error("Error applying remote config", ff)
        }
        if (!1 !== (null == ff ? void 0 : ff.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var If;
          null === (If = this._instance.featureFlags) || void 0 === If || If.ensureFlagsLoaded()
        } catch (ff) {
          Zd.error("Error loading feature flags", ff)
        }
      }
    };
    var Md = Uint8Array,
      Wd = Uint16Array,
      qd = Uint32Array,
      gd = new Md([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      pd = new Md([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      Fd = new Md([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      Hd = function(ff, tf) {
        for (var If = new Wd(31), bf = 0; 31 > bf; ++bf) If[bf] = tf += 1 << ff[bf - 1];
        var ef = new qd(If[30]);
        for (bf = 1; 30 > bf; ++bf)
          for (var Lf = If[bf]; If[bf + 1] > Lf; ++Lf) ef[Lf] = Lf - If[bf] << 5 | bf;
        return [If, ef]
      },
      fc = Hd(gd, 2),
      tc = fc[1];
    fc[0][28] = 258, tc[258] = 28;
    for (var Ic = Hd(pd, 0)[1], bc = new Wd(32768), ec = 0; 32768 > ec; ++ec) {
      var Lc = (43690 & ec) >>> 1 | (21845 & ec) << 1;
      bc[ec] = ((65280 & (Lc = (61680 & (Lc = (52428 & Lc) >>> 2 | (13107 & Lc) << 2)) >>> 4 | (3855 & Lc) << 4)) >>> 8 | (255 & Lc) << 8) >>> 1
    }
    var nc = function(ff, tf, If) {
        for (var bf = ff.length, ef = 0, Lf = new Wd(tf); bf > ef; ++ef) ++Lf[ff[ef] - 1];
        var nf, Ef = new Wd(tf);
        for (ef = 0; tf > ef; ++ef) Ef[ef] = Ef[ef - 1] + Lf[ef - 1] << 1;
        if (If) {
          nf = new Wd(1 << tf);
          var af = 15 - tf;
          for (ef = 0; bf > ef; ++ef)
            if (ff[ef])
              for (var df = ef << 4 | ff[ef], sf = tf - ff[ef], Df = Ef[ff[ef] - 1]++ << sf, zf = Df | (1 << sf) - 1; zf >= Df; ++Df) nf[bc[Df] >>> af] = df
        } else
          for (nf = new Wd(bf), ef = 0; bf > ef; ++ef) nf[ef] = bc[Ef[ff[ef] - 1]++] >>> 15 - ff[ef];
        return nf
      },
      Ec = new Md(288);
    for (ec = 0; 144 > ec; ++ec) Ec[ec] = 8;
    for (ec = 144; 256 > ec; ++ec) Ec[ec] = 9;
    for (ec = 256; 280 > ec; ++ec) Ec[ec] = 7;
    for (ec = 280; 288 > ec; ++ec) Ec[ec] = 8;
    var ac = new Md(32);
    for (ec = 0; 32 > ec; ++ec) ac[ec] = 5;
    var dc = nc(Ec, 9, 0),
      cc = nc(ac, 5, 0),
      sc = function(ff) {
        return (ff / 8 | 0) + (7 & ff && 1)
      },
      Dc = function(ff, tf, If) {
        (null == tf || 0 > tf) && (tf = 0), (null == If || If > ff.length) && (If = ff.length);
        var bf = new(ff instanceof Wd ? Wd : ff instanceof qd ? qd : Md)(If - tf);
        return bf.set(ff.subarray(tf, If)), bf
      },
      zc = function(ff, tf, If) {
        var bf = tf / 8 | 0;
        ff[bf] |= If <<= 7 & tf, ff[bf + 1] |= If >>> 8
      },
      uc = function(ff, tf, If) {
        var bf = tf / 8 | 0;
        ff[bf] |= If <<= 7 & tf, ff[bf + 1] |= If >>> 8, ff[bf + 2] |= If >>> 16
      },
      Xc = function(ff, tf) {
        for (var If = [], bf = 0; ff.length > bf; ++bf) ff[bf] && If.push({
          s: bf,
          f: ff[bf]
        });
        var ef = If.length,
          Lf = If.slice();
        if (!ef) return [new Md(0), 0];
        if (1 == ef) {
          var nf = new Md(If[0].s + 1);
          return nf[If[0].s] = 1, [nf, 1]
        }
        If.sort((function(ff, tf) {
          return ff.f - tf.f
        })), If.push({
          s: -1,
          f: 25001
        });
        var Ef = If[0],
          af = If[1],
          df = 0,
          sf = 1,
          Df = 2;
        for (If[0] = {
            s: -1,
            f: Ef.f + af.f,
            l: Ef,
            r: af
          }; sf != ef - 1;) Ef = If[If[Df].f > If[df].f ? df++ : Df++], af = If[df != sf && If[Df].f > If[df].f ? df++ : Df++], If[sf++] = {
          s: -1,
          f: Ef.f + af.f,
          l: Ef,
          r: af
        };
        var zf = Lf[0].s;
        for (bf = 1; ef > bf; ++bf) Lf[bf].s > zf && (zf = Lf[bf].s);
        var uf = new Wd(zf + 1),
          Xf = oc(If[sf - 1], uf, 0);
        if (Xf > tf) {
          bf = 0;
          var of = 0, Cf = Xf - tf, wf = 1 << Cf;
          for (Lf.sort((function(ff, tf) {
              return uf[tf.s] - uf[ff.s] || ff.f - tf.f
            })); ef > bf; ++bf) {
            var Uf = Lf[bf].s;
            if (tf >= uf[Uf]) break;
            of += wf - (1 << Xf - uf[Uf]), uf[Uf] = tf
          }
          for (of >>>= Cf; of > 0;) {
            var Jf = Lf[bf].s;
            tf > uf[Jf] ? of -= 1 << tf - uf[Jf]++ - 1 : ++bf
          }
          for (; bf >= 0 && of; --bf) {
            var rf = Lf[bf].s;
            uf[rf] == tf && (--uf[rf], ++of)
          }
          Xf = tf
        }
        return [new Md(uf), Xf]
      },
      oc = function(ff, tf, If) {
        return -1 == ff.s ? Math.max(oc(ff.l, tf, If + 1), oc(ff.r, tf, If + 1)) : tf[ff.s] = If
      },
      Cc = function(ff) {
        for (var tf = ff.length; tf && !ff[--tf];);
        for (var If = new Wd(++tf), bf = 0, ef = ff[0], Lf = 1, nf = function(ff) {
            If[bf++] = ff
          }, Ef = 1; tf >= Ef; ++Ef)
          if (ff[Ef] == ef && Ef != tf) ++Lf;
          else {
            if (!ef && Lf > 2) {
              for (; Lf > 138; Lf -= 138) nf(32754);
              Lf > 2 && (nf(Lf > 10 ? Lf - 11 << 5 | 28690 : Lf - 3 << 5 | 12305), Lf = 0)
            } else if (Lf > 3) {
              for (nf(ef), --Lf; Lf > 6; Lf -= 6) nf(8304);
              Lf > 2 && (nf(Lf - 3 << 5 | 8208), Lf = 0)
            }
            for (; Lf--;) nf(ef);
            Lf = 1, ef = ff[Ef]
          } return [If.subarray(0, bf), tf]
      },
      wc = function(ff, tf) {
        for (var If = 0, bf = 0; tf.length > bf; ++bf) If += ff[bf] * tf[bf];
        return If
      },
      Uc = function(ff, tf, If) {
        var bf = If.length,
          ef = sc(tf + 2);
        ff[ef] = 255 & bf, ff[ef + 1] = bf >>> 8, ff[ef + 2] = 255 ^ ff[ef], ff[ef + 3] = 255 ^ ff[ef + 1];
        for (var Lf = 0; bf > Lf; ++Lf) ff[ef + Lf + 4] = If[Lf];
        return 8 * (ef + 4 + bf)
      },
      Jc = function(ff, tf, If, bf, ef, Lf, nf, Ef, af, df, sf) {
        zc(tf, sf++, If), ++ef[256];
        for (var Df = Xc(ef, 15), zf = Df[0], uf = Df[1], Xf = Xc(Lf, 15), of = Xf[0], Cf = Xf[1], wf = Cc(zf), Uf = wf[0], Jf = wf[1], rf = Cc(of), Tf = rf[0], Of = rf[1], kf = new Wd(19), Kf = 0; Uf.length > Kf; ++Kf) kf[31 & Uf[Kf]]++;
        for (Kf = 0; Tf.length > Kf; ++Kf) kf[31 & Tf[Kf]]++;
        for (var lf = Xc(kf, 7), Bf = lf[0], Qf = lf[1], Yf = 19; Yf > 4 && !Bf[Fd[Yf - 1]]; --Yf);
        var Af, Sf, Vf, jf, Rf = df + 5 << 3,
          Pf = wc(ef, Ec) + wc(Lf, ac) + nf,
          yf = wc(ef, zf) + wc(Lf, of) + nf + 14 + 3 * Yf + wc(kf, Bf) + (2 * kf[16] + 3 * kf[17] + 7 * kf[18]);
        if (Pf >= Rf && yf >= Rf) return Uc(tf, sf, ff.subarray(af, af + df));
        if (zc(tf, sf, 1 + (Pf > yf)), sf += 2, Pf > yf) {
          Af = nc(zf, uf, 0), Sf = zf, Vf = nc(of, Cf, 0), jf = of;
          var mf = nc(Bf, Qf, 0);
          for (zc(tf, sf, Jf - 257), zc(tf, sf + 5, Of - 1), zc(tf, sf + 10, Yf - 4), sf += 14, Kf = 0; Yf > Kf; ++Kf) zc(tf, sf + 3 * Kf, Bf[Fd[Kf]]);
          sf += 3 * Yf;
          for (var hf = [Uf, Tf], vf = 0; 2 > vf; ++vf) {
            var Nf = hf[vf];
            for (Kf = 0; Nf.length > Kf; ++Kf) zc(tf, sf, mf[Gf = 31 & Nf[Kf]]), sf += Bf[Gf], Gf > 15 && (zc(tf, sf, Nf[Kf] >>> 5 & 127), sf += Nf[Kf] >>> 12)
          }
        } else Af = dc, Sf = Ec, Vf = cc, jf = ac;
        for (Kf = 0; Ef > Kf; ++Kf)
          if (bf[Kf] > 255) {
            var Gf;
            uc(tf, sf, Af[257 + (Gf = bf[Kf] >>> 18 & 31)]), sf += Sf[Gf + 257], Gf > 7 && (zc(tf, sf, bf[Kf] >>> 23 & 31), sf += gd[Gf]);
            var Zf = 31 & bf[Kf];
            uc(tf, sf, Vf[Zf]), sf += jf[Zf], Zf > 3 && (uc(tf, sf, bf[Kf] >>> 5 & 8191), sf += pd[Zf])
          } else uc(tf, sf, Af[bf[Kf]]), sf += Sf[bf[Kf]];
        return uc(tf, sf, Af[256]), sf + Sf[256]
      },
      rc = new qd([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      Tc = (new Md(0), function() {
        for (var ff = new qd(256), tf = 0; 256 > tf; ++tf) {
          for (var If = tf, bf = 9; --bf;) If = (1 & If && 3988292384) ^ If >>> 1;
          ff[tf] = If
        }
        return ff
      }()),
      Oc = function(ff, tf, If) {
        for (; If; ++tf) ff[tf] = If, If >>>= 8
      };
    const kc = !!LI || !!eI,
      Kc = new WeakMap,
      lc = "text/plain";
    let Bc = 0,
      Qc = !1;
    const Yc = (ff, tf) => {
        const [If, bf] = ff.split("#"), [ef, Lf] = If.split("?");
        if (!Lf) return ff;
        const nf = Lf.split("&").filter((ff => ff.split("=")[0] !== tf)).join("&");
        return `${ef}${nf?`?${nf}`:""}${bf?`#${bf}`:""}`
      },
      Ac = function(ff, tf) {
        let If = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var bf;
        const [ef, Lf] = ff.split("?"), nf = re({}, tf), Ef = null !== (bf = null == Lf ? void 0 : Lf.split("&").map((ff => {
          var tf;
          const [bf, ef] = ff.split("="), Lf = If && null !== (tf = nf[bf]) && void 0 !== tf ? tf : ef;
          return delete nf[bf], `${bf}=${Lf}`
        }))) && void 0 !== bf ? bf : [], af = function(ff) {
          let tf, If, bf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const ef = [];
          return xn(ff, (function(ff, bf) {
            lI(ff) || lI(bf) || "undefined" === bf || (tf = encodeURIComponent((ff => ff instanceof File)(ff) ? ff.name : ff.toString()), If = encodeURIComponent(bf), ef[ef.length] = If + "=" + tf)
          })), ef.join(bf)
        }(nf);
        return af && Ef.push(af), Ef.length > 0 ? `${ef}?${Ef.join("&")}` : ef
      },
      Sc = ff => {
        if (ff._encodedBody) return ff._encodedBody;
        const {
          data: tf,
          compression: If
        } = ff;
        if (!tf) return;
        if (If === Td.GZipJS) {
          const ff = function(ff, tf) {
            void 0 === tf && (tf = {});
            var If = function() {
                var ff = 4294967295;
                return {
                  p(tf) {
                    for (var If = ff, bf = 0; tf.length > bf; ++bf) If = Tc[255 & If ^ tf[bf]] ^ If >>> 8;
                    ff = If
                  },
                  d: () => 4294967295 ^ ff
                }
              }(),
              bf = ff.length;
            If.p(ff);
            var ef, Lf, nf, Ef, af = (Ef = 10 + ((ef = tf).filename && ef.filename.length + 1 || 0), function(ff, tf, If, bf, ef, Lf) {
                var nf = ff.length,
                  Ef = new Md(bf + nf + 5 * (1 + Math.floor(nf / 7e3)) + 8),
                  af = Ef.subarray(bf, Ef.length - 8),
                  df = 0;
                if (!tf || 8 > nf)
                  for (var sf = 0; nf >= sf; sf += 65535) {
                    var Df = sf + 65535;
                    nf > Df ? df = Uc(af, df, ff.subarray(sf, Df)) : (af[sf] = Lf, df = Uc(af, df, ff.subarray(sf, nf)))
                  } else {
                    for (var zf = rc[tf - 1], uf = zf >>> 13, Xf = 8191 & zf, of = (1 << If) - 1, Cf = new Wd(32768), wf = new Wd(of + 1), Uf = Math.ceil(If / 3), Jf = 2 * Uf, rf = function(tf) {
                        return (ff[tf] ^ ff[tf + 1] << Uf ^ ff[tf + 2] << Jf) & of
                      }, Tf = new qd(25e3), Of = new Wd(288), kf = new Wd(32), Kf = 0, lf = 0, Bf = (sf = 0, 0), Qf = 0, Yf = 0; nf > sf; ++sf) {
                      var Af = rf(sf),
                        Sf = 32767 & sf,
                        Vf = wf[Af];
                      if (Cf[Sf] = Vf, wf[Af] = Sf, sf >= Qf) {
                        var jf = nf - sf;
                        if ((Kf > 7e3 || Bf > 24576) && jf > 423) {
                          df = Jc(ff, af, 0, Tf, Of, kf, lf, Bf, Yf, sf - Yf, df), Bf = Kf = lf = 0, Yf = sf;
                          for (var Rf = 0; 286 > Rf; ++Rf) Of[Rf] = 0;
                          for (Rf = 0; 30 > Rf; ++Rf) kf[Rf] = 0
                        }
                        var Pf = 2,
                          yf = 0,
                          mf = Xf,
                          hf = Sf - Vf & 32767;
                        if (jf > 2 && Af == rf(sf - hf))
                          for (var vf = Math.min(uf, jf) - 1, Nf = Math.min(32767, sf), Gf = Math.min(258, jf); Nf >= hf && --mf && Sf != Vf;) {
                            if (ff[sf + Pf] == ff[sf + Pf - hf]) {
                              for (var Zf = 0; Gf > Zf && ff[sf + Zf] == ff[sf + Zf - hf]; ++Zf);
                              if (Zf > Pf) {
                                if (Pf = Zf, yf = hf, Zf > vf) break;
                                var xf = Math.min(hf, Zf - 2),
                                  Mf = 0;
                                for (Rf = 0; xf > Rf; ++Rf) {
                                  var Wf = sf - hf + Rf + 32768 & 32767,
                                    qf = Wf - Cf[Wf] + 32768 & 32767;
                                  qf > Mf && (Mf = qf, Vf = Wf)
                                }
                              }
                            }
                            hf += (Sf = Vf) - (Vf = Cf[Sf]) + 32768 & 32767
                          }
                        if (yf) {
                          Tf[Bf++] = 268435456 | tc[Pf] << 18 | Ic[yf];
                          var gf = 31 & tc[Pf],
                            pf = 31 & Ic[yf];
                          lf += gd[gf] + pd[pf], ++Of[257 + gf], ++kf[pf], Qf = sf + Pf, ++Kf
                        } else Tf[Bf++] = ff[sf], ++Of[ff[sf]]
                      }
                    }
                    df = Jc(ff, af, Lf, Tf, Of, kf, lf, Bf, Yf, sf - Yf, df)
                  }
                return Dc(Ef, 0, bf + sc(df) + 8)
              }(Lf = ff, null == (nf = tf).level ? 6 : nf.level, null == nf.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Lf.length)))) : 12 + nf.mem, Ef, 0, !0)),
              df = af.length;
            return function(ff, tf) {
              var If = tf.filename;
              if (ff[0] = 31, ff[1] = 139, ff[2] = 8, ff[8] = 2 > tf.level ? 4 : 9 == tf.level ? 2 : 0, ff[9] = 3, 0 != tf.mtime && Oc(ff, 4, Math.floor(new Date(tf.mtime || Date.now()) / 1e3)), If) {
                ff[3] = 8;
                for (var bf = 0; If.length >= bf; ++bf) ff[bf + 10] = If.charCodeAt(bf)
              }
            }(af, tf), Oc(af, df - 8, If.d()), Oc(af, df - 4, bf), af
          }(function(ff) {
            var tf = ff.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(ff);
            for (var If = new Md(ff.length + (ff.length >>> 1)), bf = 0, ef = function(ff) {
                If[bf++] = ff
              }, Lf = 0; tf > Lf; ++Lf) {
              if (bf + 5 > If.length) {
                var nf = new Md(bf + 8 + (tf - Lf << 1));
                nf.set(If), If = nf
              }
              var Ef = ff.charCodeAt(Lf);
              128 > Ef ? ef(Ef) : 2048 > Ef ? (ef(192 | Ef >>> 6), ef(128 | 63 & Ef)) : Ef > 55295 && 57344 > Ef ? (ef(240 | (Ef = 65536 + (1047552 & Ef) | 1023 & ff.charCodeAt(++Lf)) >>> 18), ef(128 | Ef >>> 12 & 63), ef(128 | Ef >>> 6 & 63), ef(128 | 63 & Ef)) : (ef(224 | Ef >>> 12), ef(128 | Ef >>> 6 & 63), ef(128 | 63 & Ef))
            }
            return Dc(If, 0, bf)
          }(Ga(tf)), {
            mtime: 0
          });
          return {
            contentType: lc,
            body: ff.buffer.slice(ff.byteOffset, ff.byteOffset + ff.byteLength),
            estimatedSize: ff.byteLength
          }
        }
        if (If === Td.Base64) {
          const ff = function(ff) {
              return ff ? btoa(encodeURIComponent(ff).replace(/%([0-9A-F]{2})/g, ((ff, tf) => String.fromCharCode(parseInt(tf, 16))))) : ff
            }(Ga(tf)),
            If = (ff => "data=" + encodeURIComponent("string" == typeof ff ? ff : Ga(ff)))(ff);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: If,
            estimatedSize: new Blob([If]).size
          }
        }
        const bf = Ga(tf);
        return {
          contentType: "application/json",
          body: bf,
          estimatedSize: new Blob([bf]).size
        }
      },
      Vc = ff => {
        const tf = () => "sendBeacon" === ff.transport ? {
          url: Ac(ff.url, {
            compression: Td.Base64
          }),
          encodedBody: Sc(re(re({}, ff), {}, {
            compression: Td.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: Yc(ff.url, "compression"),
          encodedBody: Sc(re(re({}, ff), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let If;
        try {
          If = Sc(ff)
        } catch (If) {
          if (rL(ff.compression, xa(ff.url, "compression"))) return Nn.error("Failed to gzip request body, sending uncompressed payload", If), tf();
          throw If
        }
        return If && rL(ff.compression, xa(ff.url, "compression")) && !((bf = If.body) instanceof ArrayBuffer ? JL(new Uint8Array(bf)) : ArrayBuffer.isView(bf) && JL(new Uint8Array(bf.buffer, bf.byteOffset, bf.byteLength))) ? (Qc = !0, tf()) : {
          url: ff.url,
          encodedBody: If
        };
        var bf
      },
      jc = ff => {
        try {
          return Vc(ff)
        } catch (Lf) {
          var tf;
          return Nn.error(Lf), void(null === (tf = ff.callback) || void 0 === tf || tf.call(ff, {
            statusCode: 0,
            error: Lf
          }))
        }
      },
      Rc = function() {
        var ff = MI((function*(ff) {
          const tf = yield function(ff) {
            return BL.apply(this, arguments)
          }(Ga(ff.data), Lf.DEBUG, {
            rethrow: !0
          });
          if (!tf) return ff;
          const If = yield tf.arrayBuffer();
          return re(re({}, ff), {}, {
            _encodedBody: {
              contentType: lc,
              body: If,
              estimatedSize: If.byteLength
            }
          })
        }));
        return function(tf) {
          return ff.apply(this, arguments)
        }
      }(),
      Pc = /Failed to fetch|NetworkError|Load failed/i,
      yc = ff => "TypeError" === (null == ff ? void 0 : ff.name) && Pc.test((null == ff ? void 0 : ff.message) || ""),
      mc = ff => {
        try {
          const tf = function(ff) {
            let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof ff || !ff) return;
            const If = ff.trim(),
              bf = /^\d+\s*,/.test(If) ? If.slice(0, If.indexOf(",")).trim() : If;
            if (/^\d+$/.test(bf)) {
              const ff = 1e3 * Math.min(Number(bf), 300);
              return ff > 0 ? ff : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(bf)) return;
            const ef = /^\w{3} \w{3} /.test(bf) ? bf + " GMT" : bf,
              Lf = Date.parse(ef) - tf;
            return Number.isFinite(Lf) && Lf > 0 ? Math.min(Lf, ae) : void 0
          }(ff());
          return lI(tf) ? void 0 : Math.min(tf, 3e4)
        } catch (ff) {
          return
        }
      },
      hc = ff => {
        const tf = jc(ff);
        if (!tf) return;
        const If = new LI;
        Kc.set(If, !0);
        const {
          url: bf,
          encodedBody: ef
        } = tf;
        If.open(ff.method || "GET", bf, !0);
        const {
          contentType: Lf,
          body: nf
        } = null != ef ? ef : {};
        xn(ff.headers, (function(ff, tf) {
          If.setRequestHeader(tf, ff)
        })), Lf && If.setRequestHeader("Content-Type", Lf), ff.timeout && (If.timeout = ff.timeout), If.onreadystatechange = () => {
          if (4 === If.readyState) {
            var tf;
            const bf = {
              statusCode: If.status,
              text: If.responseText
            };
            if (200 === If.status) try {
              bf.json = JSON.parse(If.responseText)
            } catch (ff) {}
            null === (tf = ff.callback) || void 0 === tf || tf.call(ff, bf, mc((() => If.getResponseHeader("Retry-After"))))
          }
        }, If.send(nf)
      },
      vc = ff => {
        const tf = jc(ff);
        if (!tf) return;
        const {
          url: If,
          encodedBody: bf
        } = tf, {
          contentType: ef,
          body: Lf,
          estimatedSize: nf
        } = null != bf ? bf : {}, Ef = new Headers;
        xn(ff.headers, (function(ff, tf) {
          Ef.append(tf, ff)
        })), ef && Ef.append("Content-Type", ef);
        let af = null,
          df = !1;
        if (nI) {
          const tf = new nI;
          af = {
            signal: tf.signal,
            timeout: setTimeout((() => {
              df = !0;
              try {
                tf.abort(De("AbortError", "PostHog request timed out" + ((If = ff.timeout) ? ` after ${If}ms` : "")))
              } catch (ff) {
                Df(ff)
              }
              var If
            }), ff.timeout)
          }
        }
        let sf = !1;
        const Df = tf => {
          var If;
          sf || (sf = !0, df && "AbortError" === (null == tf ? void 0 : tf.name) || yc(tf) ? Nn.warn(tf) : Nn.error(tf), null === (If = ff.callback) || void 0 === If || If.call(ff, {
            statusCode: 0,
            error: tf
          }))
        };
        let zf = 0;
        const uf = () => {
          Bc -= zf, zf = 0, af && clearTimeout(af.timeout)
        };
        try {
          const tf = re({
              method: (null == ff ? void 0 : ff.method) || "GET",
              headers: Ef,
              referrerPolicy: "strict-origin",
              body: Lf,
              signal: null == af ? void 0 : af.signal
            }, ff.fetchOptions),
            bf = null != nf ? nf : lI(Lf) ? 0 : void 0;
          tf.keepalive = "POST" === tf.method && !ff._keepaliveDisabled && !1 !== tf.keepalive && tf.body === Lf && !lI(bf) && bf >= 0 && 52428.8 > Bc + bf, tf.keepalive && (zf = bf, Bc += zf), eI(If, tf).then((tf => tf.text().then((If => {
            var bf;
            if (sf) return;
            const ef = {
              statusCode: tf.status,
              text: If
            };
            if (200 === tf.status) try {
              ef.json = JSON.parse(If)
            } catch (ff) {
              Nn.error(ff)
            }
            sf = !0, uf(), null === (bf = ff.callback) || void 0 === bf || bf.call(ff, ef, mc((() => tf.headers.get("Retry-After"))))
          })))).catch((ff => {
            uf(), Df(ff)
          })).finally(uf)
        } catch (ff) {
          uf(), Df(ff)
        }
      },
      Nc = ff => {
        try {
          var tf;
          const {
            url: If,
            encodedBody: bf
          } = Vc(ff), {
            contentType: ef,
            body: Lf,
            estimatedSize: nf
          } = null != bf ? bf : {};
          if (!Lf) return;
          const Ef = Lf instanceof Blob ? Lf : new Blob([Lf], {
            type: ef
          });
          if (tI.sendBeacon(If, Ef)) return;
          const af = TI(ff.data) ? ff.data : null === (tf = ff.data) || void 0 === tf ? void 0 : tf.batch;
          if (TI(af) && af.length > 1 && (null != nf ? nf : 0) > 16384) {
            const tf = Math.ceil(af.length / 2),
              If = tf => TI(ff.data) ? tf : re(re({}, ff.data), {}, {
                batch: tf
              });
            return Nc(re(re({}, ff), {}, {
              data: If(af.slice(0, tf))
            })), void Nc(re(re({}, ff), {}, {
              data: If(af.slice(tf))
            }))
          }
          Nn.warn(`Beacon of ~${null!=nf?nf:0} bytes was rejected by the browser, falling back to ${eI?"fetch":"XHR"}`), eI ? vc(re(re({}, ff), {}, {
            _keepaliveDisabled: !0
          })) : hc(ff)
        } catch (ff) {
          Nn.warn("Beacon send failed", ff)
        }
      },
      Gc = (ff, tf, If, bf) => {
        const ef = "query" === bf ? "POST" === tf ? "sent_at" : "_" : void 0;
        return Ac(If === Td.GZipJS ? Yc(ff, "compression") : ff, re(re({}, ef ? {
          [ef]: Date.now().toString()
        } : {}), If === Td.GZipJS ? {} : {
          compression: If
        }))
      },
      Zc = (() => {
        const ff = [];
        return eI && ff.push({
          transport: "fetch",
          method: vc
        }), LI && ff.push({
          transport: "XHR",
          method: hc
        }), (null == tI ? void 0 : tI.sendBeacon) && ff.push({
          transport: "sendBeacon",
          method: Nc
        }), ff
      })();
    let xc = !kc && -1 === (null == aI ? void 0 : aI.indexOf("MSIE")) && -1 === (null == aI ? void 0 : aI.indexOf("Mozilla"));

    function ic(ff, tf, If) {
      var bf, ef, Lf;
      If && (tf = re(re({}, tf), {}, {
        callback: ff => If(ff)
      })), ff.__loaded ? xc ? ff.__request_queue.push(tf) : ff.rateLimiter.isServerRateLimited(tf.batchKey) ? tf.fireCallbackOnDrop && (null === (ef = tf.callback) || void 0 === ef || ef.call(tf, {
        statusCode: 429
      })) : (tf.transport = tf.transport || ff.config.api_transport, tf.headers = re(re({}, ff.config.request_headers), tf.headers), tf.compression = "best-available" === tf.compression ? null !== (bf = ff.compression) && void 0 !== bf ? bf : tf.compressionFallback : tf.compression, (lI(ff.config.disable_beacon) ? ff.config.__preview_disable_beacon : ff.config.disable_beacon) && (tf.disableTransport = ["sendBeacon"]), tf.fetchOptions = tf.fetchOptions || ff.config.fetch_options, ((ff, tf) => {
        var If, bf, ef;
        const Lf = re(re({}, ff), {}, {
          callback: null != tf ? tf : tf => {
            var If;
            return null === (If = ff.callback) || void 0 === If ? void 0 : If.call(ff, tf)
          }
        });
        Lf.timeout = Lf.timeout || 6e4;
        const nf = null !== (If = Lf.transport) && void 0 !== If ? If : "fetch";
        "sendBeacon" === nf && lI(Lf.compression) && Lf.data && (Lf.compression = Td.Base64), "POST" === Lf.method && Lf.data && ("capture-body" === Lf.timestampMode ? Lf.data = (ff => {
          var tf, If;
          const bf = (TI(ff) ? ff : [ff]).map((ff => re(re({}, ff), ff.timestamp instanceof Date && !isNaN(ff.timestamp.getTime()) ? {
              timestamp: ff.timestamp.toISOString()
            } : {}))),
            ef = bf[0];
          return {
            api_key: null !== (tf = null == ef || null === (If = ef.properties) || void 0 === If ? void 0 : If.token) && void 0 !== tf ? tf : null == ef ? void 0 : ef.token,
            batch: bf,
            sent_at: (new Date).toISOString()
          }
        })(Lf.data) : "body" === Lf.timestampMode && (Lf.data = function(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return TI(ff) ? ff.map((ff => re(re({}, ff), {}, {
            sent_at: tf
          }))) : re(re({}, ff), {}, {
            sent_at: tf
          })
        }(Lf.data))), Lf.url = Gc(Lf.url, Lf.method, Lf.compression, Lf.timestampMode);
        const Ef = Zc.filter((ff => !Lf.disableTransport || !ff.transport || !Lf.disableTransport.includes(ff.transport))),
          af = null !== (bf = null === (ef = function(ff, tf) {
            for (let If = 0; ff.length > If; If++)
              if (tf(ff[If])) return ff[If]
          }(Ef, (ff => ff.transport === nf))) || void 0 === ef ? void 0 : ef.method) && void 0 !== bf ? bf : Ef[0].method;
        if (!af) throw new Error("No available transport method");
        const df = ff => {
          try {
            af(ff)
          } catch (ff) {
            var tf;
            yc(ff) ? Nn.warn(ff) : Nn.error(ff), null === (tf = Lf.callback) || void 0 === tf || tf.call(Lf, {
              statusCode: 0,
              error: ff
            })
          }
        };
        "sendBeacon" !== nf && !Lf.preferSyncCompression && Lf.data && Lf.compression === Td.GZipJS && EI && "undefined" != typeof Promise && !Qc ? Rc(Lf).then((ff => {
          df(ff)
        })).catch((tf => {
          if (TL(tf)) return Qc = !0, void df(re(re({}, Lf), {}, {
            compression: void 0,
            url: Gc(ff.url, ff.method, void 0, ff.timestampMode)
          }));
          (ff => {
            if (!ff || "object" != typeof ff) return !1;
            const tf = "name" in ff ? String(ff.name) : "";
            return TL(ff) || tf === UL
          })(tf) && (Qc = !0), df(Lf)
        })) : df(Lf)
      })(tf, ((bf, ef) => {
        var Lf, nf, Ef;
        ff.rateLimiter.checkForLimiting(bf), 400 > bf.statusCode || null === (Lf = (nf = ff.config).on_request_error) || void 0 === Lf || Lf.call(nf, bf), If ? If(bf, ef) : null === (Ef = tf.callback) || void 0 === Ef || Ef.call(tf, bf)
      }))) : tf.fireCallbackOnDrop && (null === (Lf = tf.callback) || void 0 === Lf || Lf.call(tf, {
        statusCode: 0
      }))
    }
    var Mc = class {
      constructor(ff, tf) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = pI((null == tf ? void 0 : tf.flush_interval_ms) || 3e3, 250, 5e3, Nn.createLogger("flush interval"), 3e3), this._sendRequest = ff
      }
      enqueue(ff) {
        this._queue.push(ff), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const ff = this._queue.length > 0 ? this._formatQueue() : {},
          tf = Object.values(ff);
        [...tf.filter((ff => 0 === ff.url.indexOf("/e"))), ...tf.filter((ff => 0 !== ff.url.indexOf("/e")))].map((ff => {
          this._sendRequestSafely(re(re({}, ff), {}, {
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
          const ff = this._formatQueue();
          for (const tf in ff) this._sendRequestSafely(ff[tf])
        }
      }
      _sendRequestSafely(ff, tf) {
        try {
          this._sendRequest(ff, tf)
        } catch (ff) {
          Nn.error(ff)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const ff = {},
          tf = {};
        xn(this._queue, (If => {
          var bf;
          const ef = If,
            Lf = ((ef ? ef.batchKey : null) || ef.url) + (ef.batchGroup ? `:${ef.batchGroup}` : "");
          lI(ff[Lf]) && (ff[Lf] = re(re({}, ef), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), tf[Lf] = []), null === (bf = ff[Lf].data) || void 0 === bf || bf.push(ef.data), ef.callback && tf[Lf].push(ef.callback)
        }));
        for (const If in tf) {
          const bf = tf[If];
          bf.length && (ff[If].callback = ff => {
            for (const tf of bf) tf(ff)
          })
        }
        return this._queue = [], ff
      }
    };
    const Wc = ["retriesPerformedSoFar"];
    var qc = class {
        constructor(ff) {
          this._instance = ff, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!lI(Ht) && "onLine" in Ht.navigator) {
            if (this._areWeOnline = Ht.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, fE(Ht, "online", this._onlineListener), fE(Ht, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(ff, tf) {
          let {
            retriesPerformedSoFar: If
          } = ff, bf = QL(ff, Wc);
          VI(If) && (bf.url = Ac(bf.url, {
            retry_count: If
          })), ic(this._instance, tf ? re(re({}, bf), {}, {
            transport: tf
          }) : bf, ((ff, tf) => {
            var ef;
            if (200 !== ff.statusCode && (400 > ff.statusCode || ff.statusCode >= 500)) {
              if ((0 === ff.statusCode ? 3 : 10) > (null != If ? If : 0)) return void this._enqueue(re({
                retriesPerformedSoFar: If
              }, bf), tf);
              0 === ff.statusCode && Nn.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=If?If:0} retries.`)
            }
            null === (ef = bf.callback) || void 0 === ef || ef.call(bf, ff)
          }))
        }
        _enqueue(ff, tf) {
          const If = ff.retriesPerformedSoFar || 0;
          ff.retriesPerformedSoFar = If + 1;
          const bf = Math.max(function(ff) {
              const tf = 3e3 * Math.pow(2, ff),
                If = tf / 2,
                bf = Math.min(18e5, tf),
                ef = (Math.random() - .5) * (bf - If);
              return Math.ceil(bf + ef)
            }(If), null != tf ? tf : 0),
            ef = Date.now() + bf;
          this._queue.push({
            retryAt: ef,
            requestOptions: ff
          });
          let Lf = `Enqueued failed request for retry in ${bf}`;
          navigator.onLine || (Lf += " (Browser is offline)"), Nn.warn(Lf), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const ff = Date.now(),
            tf = [],
            If = this._queue.filter((If => ff > If.retryAt || (tf.push(If), !1)));
          if (this._queue = tf, If.length > 0)
            for (const {
                requestOptions: bf
              }
              of If) this.retriableRequest(bf)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, lI(Ht) || (this._onlineListener && (Ht.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (Ht.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: ff
            }
            of this._queue) try {
            this._instance._send_request(re(re({}, ff), {}, {
              callback: TI(ff.data) ? void 0 : ff.callback,
              transport: "sendBeacon"
            }))
          } catch (bf) {
            Nn.error(bf)
          }
          this._queue = []
        }
      },
      gc = class {
        constructor(ff) {
          this._instance = ff, this._updateScrollData = () => {
            var ff, tf, If, bf;
            this._context || (this._context = {});
            const ef = this.scrollElement(),
              Lf = this.scrollY(),
              nf = ef ? Math.max(0, ef.scrollHeight - ef.clientHeight) : 0,
              Ef = Lf + ((null == ef ? void 0 : ef.clientHeight) || 0),
              af = (null == ef ? void 0 : ef.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(Lf), this._context.maxScrollY = Math.max(Lf, null !== (ff = this._context.maxScrollY) && void 0 !== ff ? ff : 0), this._context.maxScrollHeight = Math.max(nf, null !== (tf = this._context.maxScrollHeight) && void 0 !== tf ? tf : 0), this._context.lastContentY = Ef, this._context.maxContentY = Math.max(Ef, null !== (If = this._context.maxContentY) && void 0 !== If ? If : 0), this._context.maxContentHeight = Math.max(af, null !== (bf = this._context.maxContentHeight) && void 0 !== bf ? bf : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const ff = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), ff
        }
        startMeasuringScrollPosition() {
          fE(Ht, "scroll", this._updateScrollData, {
            capture: !0
          }), fE(Ht, "scrollend", this._updateScrollData, {
            capture: !0
          }), fE(Ht, "resize", this._updateScrollData)
        }
        scrollElement() {
          var ff;
          if (!this._scrollRoot) return null == Ht || null === (ff = Ht.document) || void 0 === ff ? void 0 : ff.documentElement;
          {
            const ff = TI(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const If of ff) {
              var tf;
              const ff = null == Ht || null === (tf = Ht.document) || void 0 === tf ? void 0 : tf.querySelector(If);
              if (ff) return ff
            }
          }
        }
        _scrollPosition(ff) {
          var tf, If;
          const bf = "y" === ff ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const ff = this.scrollElement();
            return ff && ff[bf] || 0
          }
          return Ht ? "y" === ff ? Ht.scrollY || Ht.pageYOffset || (null === (tf = Ht.document) || void 0 === tf || null === (tf = tf.documentElement) || void 0 === tf ? void 0 : tf.scrollTop) || 0 : Ht.scrollX || Ht.pageXOffset || (null === (If = Ht.document) || void 0 === If || null === (If = If.documentElement) || void 0 === If ? void 0 : If.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const pc = ff => Ld(null == ff ? void 0 : ff.config.mask_personal_data_properties, null == ff ? void 0 : ff.config.custom_personal_data_properties, null == ff ? void 0 : ff.config.disable_capture_url_hashes);
    var Fc = class {
        constructor(ff, tf, If, bf) {
          this._onSessionIdCallback = ff => {
            const tf = this._getStored();
            if (tf && tf.sessionId === ff) return;
            const If = {
              sessionId: ff,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [Tt]: If
            })
          }, this._instance = ff, this._sessionIdManager = tf, this._persistence = If, this._sessionSourceParamGenerator = bf || pc, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[Tt]
        }
        getSetOnceProps() {
          var ff;
          const tf = null === (ff = this._getStored()) || void 0 === ff ? void 0 : ff.props;
          return tf ? "r" in tf ? nd(tf, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: tf.referringDomain,
            $pathname: tf.initialPathName,
            utm_source: tf.utm_source,
            utm_campaign: tf.utm_campaign,
            utm_medium: tf.utm_medium,
            utm_content: tf.utm_content,
            utm_term: tf.utm_term
          } : {}
        }
        getSessionProps() {
          const ff = {};
          return xn(gn(this.getSetOnceProps()), ((tf, If) => {
            "$current_url" === If && (If = "url"), ff[`$session_entry_${CI(If)}`] = tf
          })), ff
        }
      },
      Hc = class {
        on(ff, tf) {
          return this._events[ff] || (this._events[ff] = []), this._events[ff].push(tf), () => {
            this._events[ff] = this._events[ff].filter((ff => ff !== tf))
          }
        }
        emit(ff, tf) {
          for (const If of this._events[ff] || []) If(tf);
          for (const If of this._events["*"] || []) If(ff, tf)
        }
        constructor() {
          this._events = {}
        }
      };
    const fs = Gn("[SessionId]"),
      ts = 864e5;
    var Is = class {
      on(ff, tf) {
        return this._eventEmitter.on(ff, tf)
      }
      constructor(ff, tf, If) {
        var bf;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new Hc, this._sessionHasBeenIdleTooLong = (ff, tf) => !(!VI(ff) || !VI(tf)) && Math.abs(ff - tf) > this.sessionTimeoutMs, !ff.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === ff.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = ff.config, this._persistence = ff.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = tf || aE, this._windowIdGenerator = If || aE;
        const ef = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * pI(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, fs.createLogger("session_idle_timeout_seconds"), 1800), ff.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + ef + "_window_id", this._primary_window_exists_storage_key = "ph_" + ef + "_primary_window_exists", this._canUseSessionStorage()) {
          const ff = YE._parse(this._window_id_storage_key),
            tf = YE._parse(this._primary_window_exists_storage_key);
          ff && !tf ? this._windowId = ff : YE._remove(this._window_id_storage_key), YE._set(this._primary_window_exists_storage_key, !0)
        }(null === (bf = this._config.bootstrap) || void 0 === bf ? void 0 : bf.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(ff) {
        return lI(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(ff), this._sessionId && ff(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((tf => tf !== ff))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && YE._is_supported()
      }
      _setWindowId(ff) {
        ff !== this._windowId && (this._windowId = ff, this._canUseSessionStorage() && YE._set(this._window_id_storage_key, ff))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? YE._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(ff) {
        const tf = this._lastPersistedActivityTimestamp;
        return !YI(tf) && !YI(ff) && 5e3 > Math.abs(ff - tf)
      }
      _setSessionId(ff, tf, If) {
        const bf = tf !== this._sessionActivityTimestamp,
          ef = !(ff !== this._sessionId || If !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = If, this._sessionActivityTimestamp = tf, this._sessionId = ff, ef && !bf || ef && this._isActivityChangeBelowGranularity(tf) || (this._lastPersistedActivityTimestamp = tf, this._persistence.register({
          [ft]: [tf, ff, If]
        }))
      }
      _useCrossTabRefreshHardening() {
        var ff;
        const tf = null === (ff = this._config) || void 0 === ff ? void 0 : ff.persistence_save_debounce_ms;
        return VI(tf) && tf > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(ft) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var ff;
        if (YI(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, tf, If] = this._getSessionId();
        tf === this._sessionId && If === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [ft]: [this._sessionActivityTimestamp, null !== (ff = this._sessionId) && void 0 !== ff ? ff : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [ff] = this._getSessionId(), tf = VI(ff) ? ff : 0, If = VI(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(tf, If)
      }
      _isSessionIdleAfterCrossTabRefresh(ff) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(ff, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const ff = this._persistence.props[ft];
        return TI(ff) && 2 === ff.length && ff.push(ff[0]), ff || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const If = function(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const If = (ff => {
              const tf = ff.replace(/-/g, "");
              if (32 !== tf.length) throw new Error("Not a valid UUID");
              if ("7" !== tf[12]) throw new Error("Not a UUIDv7");
              return parseInt(tf.substring(0, 12), 16)
            })(ff);
            return If > tf + 6e4 ? void fs.error("Bootstrap sessionID cannot be in the future") : If
          } catch (ff) {
            return void fs.error("Invalid sessionID in bootstrap", ff)
          }
        }(ff);
        return !lI(If) && (tf ? this._pendingBootstrapSession = {
          sessionId: ff,
          sessionStartTimestamp: If
        } : this._setSessionId(ff, (new Date).getTime(), If), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && Ht && (Ht.removeEventListener(Wt, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && YE._remove(this._primary_window_exists_storage_key)
        }, fE(Ht, Wt, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const bf = tf || (new Date).getTime(),
          ef = this._sessionId;
        if (If) this._lastCookieSyncTimestamp = bf;
        else if (YI(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > bf || bf - this._lastCookieSyncTimestamp >= 1e3) {
          var Lf, nf;
          null === (Lf = (nf = this._persistence).syncCookieProperties) || void 0 === Lf || Lf.call(nf), this._lastCookieSyncTimestamp = bf
        }
        let [, Ef, af] = this._getSessionId();
        const df = !lI(ef) && Ef !== ef,
          sf = this._freshestActivityTimestamp();
        let Df = this._getWindowId();
        const zf = this._pendingBootstrapSession,
          uf = !!zf && (zf.sessionStartTimestamp > bf + 6e4 || bf - zf.sessionStartTimestamp > ts),
          Xf = zf ? uf : VI(af) && Math.abs(bf - af) > ts;
        let of = !1, Cf = df, wf = !Ef || !!zf;
        const Uf = Ef;
        let Jf = !wf && !ff && this._sessionHasBeenIdleTooLong(bf, sf);
        if (Jf && (Jf = this._isSessionIdleAfterCrossTabRefresh(bf), Jf || fs.info("cross-tab refresh kept the session alive", {
            sessionId: Ef
          }), [, Ef, af] = this._getSessionId(), Jf || (wf = !Ef || !!zf)), wf || Jf || Xf) {
          Cf = !1;
          const ff = zf && !uf;
          Ef = ff ? zf.sessionId : this._sessionIdGenerator(), Df = this._windowIdGenerator(), fs.info("new session ID assigned", {
            sessionId: Ef,
            windowId: Df,
            bootstrapped: !!ff,
            changeReason: {
              noSessionId: wf,
              activityTimeout: Jf,
              sessionPastMaximumLength: Xf
            }
          }), af = ff ? zf.sessionStartTimestamp : bf, this._pendingBootstrapSession = void 0, of = !0
        } else Df || (Df = this._windowIdGenerator(), of = !0), Cf = Cf || Ef !== Uf, Cf && (fs.info("adopted cross-tab session id", {
          sessionId: Ef,
          windowId: Df
        }), of = !0);
        const rf = VI(sf) && ff && !Xf ? sf : bf,
          Tf = VI(af) ? af : (new Date).getTime();
        this._setWindowId(Df), this._setSessionId(Ef, rf, Tf), ff || this._resetIdleTimer();
        const Of = {
          noSessionId: wf,
          activityTimeout: Jf,
          sessionPastMaximumLength: Xf,
          crossTabAdoption: Cf
        };
        return of && this._sessionIdChangedHandlers.forEach((ff => ff(Ef, Df, Of))), {
          sessionId: Ef,
          windowId: Df,
          sessionStartTimestamp: Tf,
          changeReason: of ? Of : void 0,
          lastActivityTimestamp: sf
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const ff = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: ff
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const bs = function(ff, tf) {
      if (!ff) return !1;
      const If = ff.userAgent;
      if (If && gI(If, tf)) return !0;
      try {
        const If = null == ff ? void 0 : ff.userAgentData;
        if ((null == If ? void 0 : If.brands) && If.brands.some((ff => gI(null == ff ? void 0 : ff.brand, tf)))) return !0
      } catch (ff) {}
      return !!ff.webdriver
    };

    function es() {
      return (es = MI((function*() {
        const ff = null == tI ? void 0 : tI.userAgentData;
        if (null == ff ? void 0 : ff.getHighEntropyValues) try {
          const tf = yield ff.getHighEntropyValues(["model"]), If = null == tf ? void 0 : tf.model;
          return BI(If) && If.length > 0 ? If : void 0
        } catch (ff) {
          return void Nn.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", ff)
        }
      }))).apply(this, arguments)
    }

    function Ls(ff, tf) {
      let If = `$survey_${tf}/${ff.id}`;
      return ff.current_iteration && ff.current_iteration > 0 && (If = `$survey_${tf}/${ff.id}/${ff.current_iteration}`), If
    }

    function ns(ff) {
      var tf;
      return !!(null === (tf = ff.conditions) || void 0 === tf || null === (tf = tf.events) || void 0 === tf || null === (tf = tf.values) || void 0 === tf ? void 0 : tf.length)
    }
    const Es = (ff, tf) => {
        if (!(ff => {
            try {
              new RegExp(ff)
            } catch (ff) {
              return !1
            }
            return !0
          })(tf)) return !1;
        try {
          return new RegExp(tf).test(ff)
        } catch (ff) {
          return !1
        }
      },
      as = ff => ff.toLowerCase(),
      ds = {
        exact: (ff, tf) => tf.some((tf => ff.some((ff => tf === ff)))),
        is_not: (ff, tf) => tf.every((tf => ff.every((ff => tf !== ff)))),
        regex: (ff, tf) => tf.some((tf => ff.some((ff => Es(tf, ff))))),
        not_regex: (ff, tf) => tf.every((tf => ff.every((ff => !Es(tf, ff))))),
        icontains: (ff, tf) => tf.map(as).some((tf => ff.map(as).some((ff => tf.includes(ff))))),
        not_icontains: (ff, tf) => tf.map(as).every((tf => ff.map(as).every((ff => !tf.includes(ff))))),
        gt: (ff, tf) => tf.some((tf => {
          const If = parseFloat(tf);
          return !isNaN(If) && ff.some((ff => If > parseFloat(ff)))
        })),
        lt: (ff, tf) => tf.some((tf => {
          const If = parseFloat(tf);
          return !isNaN(If) && ff.some((ff => If < parseFloat(ff)))
        }))
      };

    function cs(ff, tf) {
      return !ff || Object.entries(ff).every((ff => {
        let [If, bf] = ff;
        const ef = null == tf ? void 0 : tf[If];
        if (null == ef) return !1;
        const Lf = ds[bf.operator];
        return !!Lf && Lf(bf.values.map(String), [String(ef)])
      }))
    }

    function ss(ff, tf, If) {
      return Ga({
        distinct_id: ff,
        userPropertiesToSet: tf,
        userPropertiesToSetOnce: If
      })
    }
    const Ds = "custom",
      zs = "i.posthog.com",
      us = /^\/static\//,
      Xs = ["/s/", "/e/", "/i/"];
    var os = class {
      constructor(ff) {
        this._regionCache = {}, this.instance = ff
      }
      get apiHost() {
        const ff = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === ff ? "https://us.i.posthog.com" : ff
      }
      get flagsApiHost() {
        const ff = this.instance.config.flags_api_host;
        return ff ? ff.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var ff;
        let tf = null === (ff = this.instance.config.ui_host) || void 0 === ff ? void 0 : ff.replace(/\/$/, "");
        return tf || (tf = this.apiHost.replace(`.${zs}`, ".posthog.com")), "https://app.posthog.com" === tf ? "https://us.posthog.com" : tf
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : Ds), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(ff) {
        if (!us.test(ff)) return;
        const tf = this.instance.config.asset_host;
        return "string" == typeof tf && tf.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(ff) {
        const tf = Za(ff);
        return tf ? tf.protocol + "//" + tf.host + tf.pathname : void 0
      }
      _prepareEndpoint(ff, tf, If) {
        if ("ui" === ff) return If;
        let bf = If;
        const ef = this.instance.config.rewriteRequestPath;
        if (ef) {
          var Lf;
          const ff = (null === (Lf = Za(If)) || void 0 === Lf ? void 0 : Lf.href) || If;
          bf = ef(new URL(ff)).toString()
        }
        if (ef && "api" === ff && Xs.some((ff => 0 === tf.indexOf(ff)))) {
          const ff = this._urlKey(bf);
          if (ff) {
            const tf = this.apiHost;
            let If = this._ingestionEndpoints;
            (null == If ? void 0 : If.apiHost) === tf && If.rewriteRequestPath === ef || (If = {
              apiHost: tf,
              rewriteRequestPath: ef,
              urls: new Set
            }, this._ingestionEndpoints = If), If.urls.add(ff)
          }
        }
        return bf
      }
      isIngestionEndpoint(ff) {
        const tf = this._ingestionEndpoints,
          If = this._urlKey(ff);
        return (null == tf ? void 0 : tf.apiHost) === this.apiHost && tf.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!If && tf.urls.has(If)
      }
      endpointFor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (tf && (tf = "/" === tf[0] ? tf : `/${tf}`), "ui" === ff) return this._prepareEndpoint(ff, tf, this.uiHost + tf);
        if ("flags" === ff) return this._prepareEndpoint(ff, tf, this.flagsApiHost + tf);
        if ("assets" === ff) {
          const If = this._staticAssetHostOverride(tf);
          if (If) return this._prepareEndpoint(ff, tf, `${If}${tf}`)
        }
        if (this.region === Ds) return this._prepareEndpoint(ff, tf, this.apiHost + tf);
        const If = zs + tf;
        switch (ff) {
          case "assets":
            return this._prepareEndpoint(ff, tf, `https://${this.region}-assets.${If}`);
          case "api":
            return this._prepareEndpoint(ff, tf, `https://${this.region}.${If}`)
        }
      }
    };
    const Cs = Gn("[Surveys]"),
      ws = ff => {
        try {
          const tf = (ff => ((ff, tf) => `seenSurvey_${function(ff){return ff.current_iteration&&ff.current_iteration>0?`${ff.id}_${ff.current_iteration}`:ff.id}(tf)}`)(0, ff))(ff);
          if (localStorage.getItem(tf)) return;
          localStorage.setItem(tf, "true")
        } catch (ff) {
          Cs.error("Failed to persist survey seen state", ff)
        }
      },
      Us = [Kd, Bd, ld],
      rs = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: Rd
      },
      Ts = Gn("[PostHog ExternalIntegrations]"),
      Os = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var ks = class {
      constructor(ff) {
        this._instance = ff
      }
      _loadScript(ff, tf) {
        var If, bf;
        null === (If = cI.__PosthogExtensions__) || void 0 === If || null === (bf = If.loadExternalDependency) || void 0 === bf || bf.call(If, this._instance, ff, (ff => {
          if (ff) return Ts.error("failed to load script", ff);
          tf()
        }))
      }
      startIfEnabledOrStop() {
        var ff;
        for (const [ef, Lf] of Object.entries(null !== (ff = this._instance.config.integrations) && void 0 !== ff ? ff : {})) {
          var tf, If, bf;
          Lf && !(null === (tf = cI.__PosthogExtensions__) || void 0 === tf || null === (tf = tf.integrations) || void 0 === tf ? void 0 : tf[ef]) && this._loadScript(Os[ef], (() => {
            var ff;
            null === (ff = cI.__PosthogExtensions__) || void 0 === ff || null === (ff = ff.integrations) || void 0 === ff || null === (ff = ff[ef]) || void 0 === ff || ff.start(this._instance)
          })), !Lf && (null === (If = cI.__PosthogExtensions__) || void 0 === If || null === (If = If.integrations) || void 0 === If ? void 0 : If[ef]) && (null === (bf = cI.__PosthogExtensions__) || void 0 === bf || null === (bf = bf.integrations) || void 0 === bf || null === (bf = bf[ef]) || void 0 === bf || bf.stop())
        }
      }
    };
    const Ks = "autocapture",
      ls = "featureFlags",
      Bs = "logs",
      Qs = "surveys";
    var Ys = class {
        constructor(ff) {
          this._instance = ff
        }
        initialize() {}
        get(ff) {
          const tf = this._instance.persistence;
          if ("string" == typeof ff) return null == tf ? void 0 : tf.get_property(ff);
          const If = {};
          for (const bf of ff) {
            const ff = null == tf ? void 0 : tf.get_property(bf);
            lI(ff) || (If[bf] = ff)
          }
          return If
        }
        set(ff, tf) {
          var If;
          null === (If = this._instance.persistence) || void 0 === If || If.register("string" == typeof ff ? {
            [ff]: tf
          } : ff)
        }
        remove(ff) {
          var tf;
          null === (tf = this._instance.persistence) || void 0 === tf || tf.unregister(ff)
        }
      },
      As = class {
        constructor(ff) {
          this.instance = ff, this._logger = Nn, this.kv = new Ys(ff), this.onEvent = ff => yd(this.instance._addCaptureHook(((tf, If) => {
            if (If) try {
              ff({
                event: tf,
                properties: If.properties
              })
            } catch (ff) {
              this._logger.error("Browser extension event listener failed", ff)
            }
          }))), this.onRemoteConfig = ff => {
            const tf = tf => {
                try {
                  ff(tf)
                } catch (ff) {
                  this._logger.error("Browser extension remote config listener failed", ff)
                }
              },
              If = this.instance._internalEventEmitter.on("extensionsRemoteConfig", tf);
            return this.instance._lastRemoteConfig && tf(this.instance._lastRemoteConfig), yd(If)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var ff;
          return null !== (ff = this.instance.get_property("$device_id")) && void 0 !== ff ? ff : this.distinctId
        }
        get deviceId() {
          const ff = this.instance.get_property(Kf);
          return "string" == typeof ff ? ff : void 0
        }
        get library() {
          return {
            name: Lf.LIB_NAME,
            version: Lf.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var ff, tf;
          return null !== (ff = null === (tf = this.instance.persistence) || void 0 === tf ? void 0 : tf.get_initial_props()) && void 0 !== ff ? ff : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var ff, tf, If, bf, ef;
            const Lf = null === (ff = this.instance.sessionManager) || void 0 === ff ? void 0 : ff.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (tf = null == Lf ? void 0 : Lf.sessionId) && void 0 !== tf ? tf : "",
              windowId: null !== (If = null == Lf ? void 0 : Lf.windowId) && void 0 !== If ? If : "",
              sessionStartTimestamp: null !== (bf = null == Lf ? void 0 : Lf.sessionStartTimestamp) && void 0 !== bf ? bf : 0,
              lastActivityTimestamp: null !== (ef = null == Lf ? void 0 : Lf.lastActivityTimestamp) && void 0 !== ef ? ef : 0
            }
          } catch (ff) {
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
          return OI(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(ff) {
          let tf;
          switch (ff) {
            case ls:
            case "featureFlagsCommon":
              tf = this.instance.featureFlags;
              break;
            case Bs:
              tf = this.instance.logs;
              break;
            case Qs:
              tf = this.instance.surveys;
              break;
            case Ks:
              tf = this.instance.autocapture
          }
          return tf
        }
        capture(ff, tf, If) {
          If ? this.instance.capture(ff, tf, {
            timestamp: If.timestamp,
            uuid: If.uuid,
            $set: If.set,
            $set_once: If.setOnce
          }) : this.instance.capture(ff, tf)
        }
        registerDynamicEventProperties(ff) {
          return yd(this.instance._registerExtensionEventProperties(ff))
        }
        sendRequest(ff) {
          var tf = this;
          return MI((function*(ff) {
            let If = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var bf;
            const ef = null !== (bf = If.target) && void 0 !== bf ? bf : "api",
              Lf = tf.instance.requestRouter.endpointFor(ef, ff),
              nf = "api" === ef && "/i/v1/logs" === ff,
              Ef = {
                method: If.method,
                url: If.query ? Ac(Lf, If.query) : Lf,
                data: If.body,
                headers: If.headers,
                timeout: If.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: If.transport,
                compression: If.compression,
                compressionFallback: "flags" === If.target && "best-available" === If.compression ? DI.Base64 : void 0,
                timestampMode: If.sentAt
              };
            return nf && (Ef.batchKey = "logs"), "sendBeacon" === If.transport ? (tf.instance._send_request(Ef), {
              statusCode: 202
            }) : new Promise((ff => {
              Ef.callback = ff, tf.instance._send_request(Ef)
            }))
          })).apply(this, arguments)
        }
      };
    const Ss = {};
    let Vs = 0;
    const Rs = () => {},
      Ps = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      ys = "Surveys module not available",
      ms = "sanitize_properties is deprecated. Use before_send instead",
      hs = "Invalid value for property_denylist config: ",
      vs = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      Ns = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      Gs = ff => "$" === ff.charAt(0) && !XI(Ns, ff),
      Zs = /^[A-Za-z0-9_-]{1,400}$/,
      xs = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      is = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      Ms = ["token", "distinct_id", Yt],
      Ws = "posthog",
      qs = ff => {
        const tf = {};
        return ff && "unset" !== ff ? ("2025-11-30" > ff || (tf.strictMinimumDuration = !0), "2026-05-30" > ff || (tf.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > ff || (tf.streamNetworkBody = !0), "2026-08-30" > ff || (tf.captureJsonLd = !0), tf) : tf
      },
      gs = ff => {
        var tf;
        return re({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: Hn(null == II ? void 0 : II.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: Rs,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != ff ? ff : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: bI && BI(null == bI ? void 0 : bI.search) && -1 !== bI.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == Ht || null === (tf = Ht.location) || void 0 === tf ? void 0 : tf.protocol),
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
          on_request_error(ff) {
            Nn.error("Bad HTTP status: " + ff.statusCode + " " + ff.text)
          },
          get_device_id: ff => ff,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: Mt,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: Rs
        }, (ff => ({
          rageclick: ff && ff >= "2026-05-30" ? {
            content_ignorelist: pE,
            ignore_text_selection: !0
          } : !ff || "2025-11-30" > ff || {
            content_ignorelist: !0
          },
          capture_pageview: !ff || "2025-05-24" > ff || "history_change",
          session_recording: qs(ff),
          external_scripts_inject_target: ff && ff >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: ff && ff >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: ff && ff >= "2026-05-30" ? 250 : 0,
          split_storage: !(!ff || "2026-05-30" > ff),
          detect_google_search_app: !(!ff || "2026-05-30" > ff),
          disable_capture_url_hashes: !(!ff || "2026-06-25" > ff),
          cookieWinsOnConflict: !(!ff || "unset" === ff || "2026-08-29" > ff)
        }))(ff))
      },
      ps = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      Fs = ff => {
        const tf = {};
        for (const [ef, Lf] of ps) lI(ff[ef]) || (tf[Lf] = ff[ef]);
        const If = Mn({}, tf, ff),
          bf = ff.__preview_external_dependency_versioned_paths;
        return lI(bf) || (lI(ff.strict_script_versioning) && (If.strict_script_versioning = !!bf), BI(bf) && lI(ff.asset_host) && (If.asset_host = bf)), TI(ff.property_blacklist) && (lI(ff.property_denylist) ? If.property_denylist = ff.property_blacklist : TI(ff.property_denylist) ? If.property_denylist = [...ff.property_blacklist, ...ff.property_denylist] : Nn.error(hs + ff.property_denylist)), If
      };
    var Hs = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(ff) {
          Nn.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = ff
        }
      },
      fD = class ff {
        _removeExtension(ff) {
          if (!ff) return;
          const tf = this._extensions.indexOf(ff); - 1 !== tf && this._extensions.splice(tf, 1)
        }
        _replaceExtension(ff, tf) {
          var If;
          return this._removeExtension(ff), this._extensions.push(tf), null === (If = tf.initialize) || void 0 === If || If.call(tf), tf
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const ff = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!ff && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let tf, If, bf;
          ff ? (tf = `persistence is set to '${this.config.persistence}'`, If = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", bf = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (tf = "persistence is disabled (disable_persistence is true)", If = "on every page load", bf = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${tf} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${If}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${bf}`)
        }
        _syncCookielessIdentity() {
          const ff = this.persistence;
          if (!ff || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || ff.load(!0);
          const tf = this.get_distinct_id();
          if (!tf || "$posthog_cookieless" === tf) {
            const tf = this.config.get_device_id(aE());
            this.register({
              distinct_id: tf,
              $device_id: tf
            }), ff.set_property(rt, xt)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var ff, tf;
          return null !== (ff = null === (tf = this.featureFlags) || void 0 === tf ? void 0 : tf.hasLoadedFlags) && void 0 !== ff && ff
        }
        get flagsEndpointWasHit() {
          var ff, tf;
          return null !== (ff = null === (tf = this.featureFlags) || void 0 === tf ? void 0 : tf.hasLoadedFlags) && void 0 !== ff && ff
        }
        constructor() {
          var tf;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new Hs, this._personProcessingSetOncePropertiesSent = !1, this.version = Lf.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new Hc, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = gs(), this.SentryIntegration = Sa, this.sentryIntegration = ff => function(ff, tf) {
            const If = Aa(ff, tf);
            return {
              name: Ya,
              processEvent: ff => If(ff)
            }
          }(this, ff), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new gc(this), this.pageViewManager = new Va(this), this.rateLimiter = new Gd(this), this.requestRouter = new os(this), this.consent = new AE(this), this.externalIntegrations = new ks(this);
          const If = null !== (tf = ff.__defaultExtensionClasses) && void 0 !== tf ? tf : {};
          this.featureFlags = If.featureFlags && new If.featureFlags(this), this.toolbar = If.toolbar && new If.toolbar(this), this.surveys = If.surveys && new If.surveys(this), this.conversations = If.conversations && new If.conversations(this), this.logs = If.logs && new If.logs(this), this.metrics = If.metrics && new If.metrics(this), this.experiments = If.experiments && new If.experiments(this), this.exceptions = If.exceptions && new If.exceptions(this), this.people = {
            set: (ff, tf, If) => {
              const bf = BI(ff) ? {
                [ff]: tf
              } : ff;
              this.setPersonProperties(bf), null == If || If({})
            },
            set_once: (ff, tf, If) => {
              const bf = BI(ff) ? {
                [ff]: tf
              } : ff;
              this.setPersonProperties(void 0, bf), null == If || If({})
            }
          }, this.on("eventCaptured", (ff => Nn.info(`send "${null==ff?void 0:ff.event}"`, ff)))
        }
        init(tf, If, bf) {
          if (bf && bf !== Ws) {
            var ef;
            const Lf = null !== (ef = Ss[bf]) && void 0 !== ef ? ef : new ff;
            return Lf._init(tf, If, bf), Ss[bf] = Lf, Ss[Ws][bf] = Lf, Lf
          }
          return this._init(tf, If, bf)
        }
        _init(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            If = arguments.length > 2 ? arguments[2] : void 0;
          var bf, ef, nf;
          const Ef = BI(ff) ? ff.trim() : "";
          if (!Ef) return Nn.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var af;
          if (this.__loaded) return Ef !== (null === (af = this.config) || void 0 === af ? void 0 : af.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${Ef}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = gs(tf.defaults), tf.debug = this._checkLocalStorageForDebug(tf.debug), this._originalUserConfig = tf, this._triggered_notifs = [], tf.person_profiles ? this._initialPersonProfilesConfig = tf.person_profiles : tf.process_person && (this._initialPersonProfilesConfig = tf.process_person);
          const df = gs(tf.defaults),
            sf = Fs(tf),
            Df = Mn({}, df, sf, {
              name: If,
              token: Ef
            });
          kI(df.rageclick) && kI(sf.rageclick) && (Df.rageclick = Mn({}, df.rageclick, sf.rageclick)), kI(df.session_recording) && kI(sf.session_recording) && (Df.session_recording = Mn({}, df.session_recording, sf.session_recording)), this.set_config(Df), this.config.on_xhr_error && Nn.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = tf.disable_compression ? void 0 : Td.GZipJS;
          const zf = this._is_persistence_disabled(),
            uf = !this._inCookielessMode();
          if (this.persistence = new rd(this.config, zf, !0, uf), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new rd(re(re({}, this.config), {}, {
              persistence: "sessionStorage"
            }), zf, !1, uf), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !zf && YE._is_supported()) {
            const ff = YE._parse(this._sessionRegisteredPropertiesStorageKey);
            TI(ff) && ff.forEach((ff => {
              BI(ff) && this._sessionRegisteredPropKeys.add(ff)
            }))
          } else YE._remove(this._sessionRegisteredPropertiesStorageKey);
          const Xf = re({}, this.persistence.props),
            of = re({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new Mc(((ff, tf) => this._send_retriable_request(ff, tf)), this.config.request_queue_config), this._retryQueue = new qc(this), this.__request_queue = [];
          const Cf = this._inCookielessMode();
          Cf || (this.sessionManager = new Is(this), this.sessionPropsManager = new Fc(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((ff, tf, If) => {
            ((null == If ? void 0 : If.activityTimeout) || (null == If ? void 0 : If.sessionPastMaximumLength) || (null == If ? void 0 : If.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (Nn.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(Cf)
          }), 0)) : (Nn.info("Initializing extensions synchronously"), this._initExtensions(Cf)), Lf.DEBUG = Lf.DEBUG || this.config.debug, Lf.DEBUG && Nn.info("Starting in debug mode", {
            this: this,
            config: tf,
            thisC: re({}, this.config),
            p: Xf,
            s: of
          }), this.config.identity_distinct_id && !(null === (bf = tf.bootstrap) || void 0 === bf ? void 0 : bf.distinctID) && (tf.bootstrap = re(re({}, tf.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const wf = null === (ef = tf.bootstrap) || void 0 === ef ? void 0 : ef.distinctID;
          if (this._hasStableInitialDistinctId = !!wf && !QI(wf), null === (nf = tf.bootstrap) || void 0 === nf ? void 0 : nf.distinctID) {
            const ff = tf.bootstrap.distinctID,
              If = this.get_distinct_id(),
              bf = this.persistence.get_property(rt);
            if (tf.bootstrap.isIdentifiedID && null != If && If !== ff && "anonymous" === bf) this.identify(ff);
            else if (tf.bootstrap.isIdentifiedID && null != If && If !== ff && "identified" === bf) Nn.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const If = this.config.get_device_id(aE()),
                bf = tf.bootstrap.isIdentifiedID ? If : ff;
              this.persistence.set_property(rt, tf.bootstrap.isIdentifiedID ? it : xt), this.register({
                distinct_id: ff,
                $device_id: bf
              })
            }
          }
          if (Cf) this.register_once({
            distinct_id: Qt,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const ff = this.config.get_device_id(aE());
            this.register_once({
              distinct_id: ff,
              $device_id: ff
            }, ""), this.persistence.set_property(rt, xt)
          }
          return fE(Ht, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), fE(Ht, "pageshow", (() => {
            var ff;
            this._isPageUnloading = !1, this._isShutdown || null === (ff = this._retryQueue) || void 0 === ff || ff.resume()
          })), tf.segment ? Qa(this, (() => this._loaded())) : this._loaded(), OI(this.config._onCapture) && this.config._onCapture !== Rs && (Nn.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (ff => this.config._onCapture(ff.event, ff)))), this.config.ip && Nn.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return es.apply(this, arguments)
          }().then((ff => {
            ff && this.register({
              [lf]: ff
            })
          })).catch(Rs), this
        }
        _isSharedExtension(ff) {
          const tf = ff;
          return BI(tf.name) && OI(tf.setup)
        }
        _enrollExtension(ff, tf) {
          var If = this;
          this._isSharedExtension(ff) ? tf.push(MI((function*() {
            try {
              yield ff.setup(If._getBrowserClientAdapter())
            } catch (If) {
              Nn.error(`Failed to set up extension "${ff.name}"`, If);
              try {
                var tf;
                yield null === (tf = ff.dispose) || void 0 === tf ? void 0 : tf.call(ff)
              } catch (tf) {
                Nn.error(`Failed to dispose extension "${ff.name}"`, tf)
              }
            }
          }))) : this._extensions.push(ff)
        }
        _enrollFeatureFlags() {
          var tf, If, bf, ef = this;
          const Lf = null !== (tf = null === (If = this.config.__extensionClasses) || void 0 === If ? void 0 : If.featureFlags) && void 0 !== tf ? tf : null === (bf = ff.__defaultExtensionClasses) || void 0 === bf ? void 0 : bf.featureFlags;
          var nf, Ef, af;
          if (Lf)
            if (this.featureFlags && this.featureFlags instanceof Lf || (null === (nf = this._featureFlagsReloadingUnsubscribe) || void 0 === nf || nf.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new Lf(this)), OI(this.featureFlags.onReloading) && OI(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const ff = this.featureFlags;
                MI((function*() {
                  try {
                    yield ff.setup(ef._getBrowserClientAdapter())
                  } catch (tf) {
                    Nn.error("Failed to set up feature flags", tf);
                    const bf = ef._featureFlagsReloadingUnsubscribe;
                    ef._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == bf || bf()
                    } catch (ff) {
                      Nn.error("Failed to unsubscribe feature flag reloading", ff)
                    }
                    try {
                      yield ff.dispose()
                    } catch (ff) {
                      Nn.error("Failed to dispose feature flags", ff)
                    }
                  }
                }))()
              }
            } else null === (Ef = (af = this.featureFlags).initialize) || void 0 === Ef || Ef.call(af)
        }
        _initExtensions(tf) {
          const If = performance.now(),
            bf = re(re({}, ff.__defaultExtensionClasses), this.config.__extensionClasses),
            ef = [];
          var Lf, nf, Ef, af, df, sf, Df, zf;
          bf.exceptions && this._extensions.push(this.exceptions = null !== (Lf = this.exceptions) && void 0 !== Lf ? Lf : new bf.exceptions(this)), bf.historyAutocapture && this._extensions.push(this.historyAutocapture = new bf.historyAutocapture(this)), bf.tracingHeaders && this._extensions.push(this.tracingHeaders = new bf.tracingHeaders(this)), bf.siteApps && this._extensions.push(this.siteApps = new bf.siteApps(this)), bf.sessionRecording && !tf && this._extensions.push(this.sessionRecording = new bf.sessionRecording(this)), this.config.disable_scroll_properties || ef.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), bf.autocapture && this._enrollExtension(this.autocapture = new bf.autocapture(this), ef), bf.surveys && this._enrollExtension(this.surveys = null !== (nf = this.surveys) && void 0 !== nf ? nf : new bf.surveys(this), ef), bf.logs && this._enrollExtension(this.logs = null !== (Ef = this.logs) && void 0 !== Ef ? Ef : new bf.logs(this), ef), bf.metrics && this._extensions.push(this.metrics = null !== (af = this.metrics) && void 0 !== af ? af : new bf.metrics(this)), bf.conversations && this._extensions.push(this.conversations = null !== (df = this.conversations) && void 0 !== df ? df : new bf.conversations(this)), bf.productTours && this._extensions.push(this.productTours = new bf.productTours(this)), bf.heatmaps && this._extensions.push(this.heatmaps = new bf.heatmaps(this)), bf.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new bf.webVitalsAutocapture(this)), bf.exceptionObserver && this._extensions.push(this.exceptionObserver = new bf.exceptionObserver(this)), bf.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new bf.deadClicksAutocapture(this, Ka)), bf.toolbar && this._extensions.push(this.toolbar = null !== (sf = this.toolbar) && void 0 !== sf ? sf : new bf.toolbar(this)), bf.experiments && this._extensions.push(this.experiments = null !== (Df = this.experiments) && void 0 !== Df ? Df : new bf.experiments(this)), bf.webMCP && this._extensions.push(this.webMCP = null !== (zf = this.webMCP) && void 0 !== zf ? zf : new bf.webMCP(this)), this._extensions.forEach((ff => {
            ff.initialize && ef.push((() => {
              var tf;
              null === (tf = ff.initialize) || void 0 === tf || tf.call(ff)
            }))
          })), ef.push((() => {
            if (this._pendingRemoteConfig) {
              const ff = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((tf => {
                var If;
                return null === (If = tf.onRemoteConfig) || void 0 === If ? void 0 : If.call(tf, ff)
              }))
            }
          })), this._processInitTaskQueue(ef, If)
        }
        _processInitTaskQueue(ff, tf) {
          for (; ff.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - tf >= 30 && ff.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(ff, tf)
            }), 0));
            const If = ff.shift();
            if (If) try {
              If()
            } catch (ff) {
              Nn.error("Error initializing extension:", ff)
            }
          }
          const If = Math.round(performance.now() - tf);
          this.register_for_session({
            [At]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [St]: If
          }), this.config.__preview_deferred_init_extensions && Nn.info(`PostHog extensions initialized (${If}ms)`)
        }
        _onRemoteConfig(ff) {
          if (!II || !II.body) return Nn.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(ff)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = ff), this._lastRemoteConfig = ff, this.compression = void 0, ff.ok) {
            var tf;
            const If = ff.config;
            If.supportedCompression && !this.config.disable_compression && (this.compression = XI(If.supportedCompression, Td.GZipJS) ? Td.GZipJS : XI(If.supportedCompression, Td.Base64) ? Td.Base64 : void 0), (null === (tf = If.analytics) || void 0 === tf ? void 0 : tf.endpoint) && (this.analyticsDefaultEndpoint = If.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : Mt
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", ff), this._extensions.forEach((tf => {
            var If;
            return null === (If = tf.onRemoteConfig) || void 0 === If ? void 0 : If.call(tf, ff)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (ff) {
            Nn.critical("`loaded` function failed", ff)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == bI ? void 0 : bI.hostname)) {
            const ff = bI.hostname,
              tf = this.config.internal_or_test_user_hostname;
            ("string" == typeof tf ? ff === tf : tf.test(ff)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new xd(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var ff;
          this.is_capturing() && this.config.request_batching && (null === (ff = this._requestQueue) || void 0 === ff || ff.enable())
        }
        _dom_loaded() {
          this.is_capturing() && Zn(this.__request_queue, (ff => this._send_retriable_request(ff))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var ff, tf, If, bf, ef, Lf;
          this._isPageUnloading = !0, null === (ff = this.surveys) || void 0 === ff || null === (tf = ff.handlePageUnload) || void 0 === tf || tf.call(ff), null === (If = this.metrics) || void 0 === If || If.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(gt), null === (bf = this.logs) || void 0 === bf || bf.flushLogs("sendBeacon"), null === (ef = this._requestQueue) || void 0 === ef || ef.unload(), null === (Lf = this._retryQueue) || void 0 === Lf || Lf.unload()) : this._shouldCapturePageleave() && this.capture(gt, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(ff) {
          ic(this, ff)
        }
        _send_retriable_request(ff, tf) {
          this._retryQueue ? this._retryQueue.retriableRequest(ff, tf) : this._send_request(tf ? re(re({}, ff), {}, {
            transport: tf
          }) : ff)
        }
        _execute_array(ff) {
          Vs++;
          try {
            let tf;
            const If = [],
              bf = [],
              ef = [];
            Zn(ff, (ff => {
              if (ff)
                if (tf = ff[0], TI(tf)) ef.push(ff);
                else if (OI(ff)) try {
                ff.call(this)
              } catch (tf) {
                Nn.error("Error executing queued PostHog call", ff, tf)
              } else TI(ff) && "alias" === tf ? If.push(ff) : TI(ff) && -1 !== tf.indexOf("capture") && OI(this[tf]) ? ef.push(ff) : bf.push(ff)
            }));
            const Lf = function(ff, tf) {
              Zn(ff, (function(ff) {
                try {
                  if (TI(ff[0])) {
                    let If = tf;
                    xn(ff, (function(ff) {
                      If = If[ff[0]].apply(If, ff.slice(1))
                    }))
                  } else tf[ff[0]].apply(tf, ff.slice(1))
                } catch (tf) {
                  Nn.error("Error executing queued PostHog call", ff, tf)
                }
              }))
            };
            Lf(If, this), Lf(bf, this), Lf(ef, this)
          } finally {
            Vs--
          }
        }
        push(tf) {
          if (Vs > 0 && TI(tf) && BI(tf[0])) {
            const If = ff.prototype[tf[0]];
            OI(If) && If.apply(this, tf.slice(1))
          } else this._execute_array([tf])
        }
        get _facebookClickIdChannel() {
          return {
            property: Yf,
            persistenceKey: Af,
            cookieName: "_fbc",
            pattern: xs,
            register: (ff, tf) => {
              var If;
              return null === (If = this.persistence) || void 0 === If ? void 0 : If.register({
                [Af]: {
                  value: ff,
                  delivered: tf
                }
              })
            },
            unregister: () => {
              var ff;
              return null === (ff = this.persistence) || void 0 === ff ? void 0 : ff.unregister(Af)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: Sf,
            persistenceKey: Vf,
            cookieName: "_fbp",
            pattern: is,
            register: (ff, tf) => {
              var If;
              return null === (If = this.persistence) || void 0 === If ? void 0 : If.register({
                [Vf]: {
                  value: ff,
                  delivered: tf
                }
              })
            },
            unregister: () => {
              var ff;
              return null === (ff = this.persistence) || void 0 === ff ? void 0 : ff.unregister(Vf)
            }
          }
        }
        _getPersistedMetaIdentifier(ff) {
          var tf;
          const If = null === (tf = this.persistence) || void 0 === tf ? void 0 : tf.get_property(ff.persistenceKey);
          return BI(If) && ff.pattern.test(If) ? {
            value: If,
            delivered: !1
          } : kI(If) && BI(If.value) && ff.pattern.test(If.value) ? {
            value: If.value,
            delivered: !0 === If.delivered
          } : void 0
        }
        _storeMetaIdentifier(ff, tf, If) {
          return tf === (null == If ? void 0 : If.value) ? {
            value: tf,
            pending: !If.delivered
          } : (ff.register(tf, !1), {
            value: tf,
            pending: !0
          })
        }
        _readMetaCookie(ff) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const tf = IE(ff.cookieName);
          return BI(tf) && ff.pattern.test(tf) ? tf : void 0
        }
        _updateFacebookClickId(ff, tf, If, bf) {
          if (!this.persistence) return;
          const ef = this._facebookClickIdChannel;
          this.persistence.refreshKey(ef.persistenceKey);
          const Lf = this._getPersistedMetaIdentifier(ef);
          if (bf) return void ef.unregister();
          if (If) return BI(tf) && xs.test(tf) ? this._storeMetaIdentifier(ef, tf, Lf) : void ef.unregister();
          const nf = BI(ff) && Zs.test(ff) ? ff : void 0,
            Ef = this._readMetaCookie(ef);
          return Ef && ((ff, tf, If) => {
            const bf = ff.split(".");
            if (tf) return bf[3] === tf;
            if (!If) return !0;
            const ef = If.value.split(".");
            return bf[3] === ef[3] || Number(bf[2]) > Number(ef[2])
          })(Ef, nf, Lf) ? this._storeMetaIdentifier(ef, Ef, Lf) : nf ? (null == Lf ? void 0 : Lf.value.split(".")[3]) === nf ? {
            value: Lf.value,
            pending: !Lf.delivered
          } : this._storeMetaIdentifier(ef, `fb.1.${Date.now()}.${nf}`, Lf) : Lf ? {
            value: Lf.value,
            pending: !Lf.delivered
          } : void 0
        }
        _updateFacebookBrowserId(ff, tf, If) {
          if (!this.persistence) return;
          const bf = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(bf.persistenceKey);
          const ef = this._getPersistedMetaIdentifier(bf);
          if (If) return void bf.unregister();
          if (tf) return BI(ff) && is.test(ff) ? this._storeMetaIdentifier(bf, ff, ef) : void bf.unregister();
          const Lf = this._readMetaCookie(bf);
          return Lf ? this._storeMetaIdentifier(bf, Lf, ef) : ef ? {
            value: ef.value,
            pending: !ef.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(ff, tf) {
          if (!this.persistence) return;
          this.persistence.refreshKey(ff.persistenceKey);
          const If = this._getPersistedMetaIdentifier(ff);
          (null == If ? void 0 : If.value) !== tf || If.delivered || ff.register(tf, !0)
        }
        capture(ff, tf, If) {
          var bf, ef;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void Nn.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (lI(ff) || !BI(ff)) return void Nn.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === ff && this._inCookielessMode()) return;
          const Lf = !this.config.opt_out_useragent_filter && this._is_bot();
          if (Lf && !this.config.__preview_capture_bot_pageviews) return;
          const nf = (null == If ? void 0 : If.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == nf ? void 0 : nf.isRateLimited) return void Nn.critical("This capture call is ignored due to client rate limiting.");
          let Ef;
          (null == tf ? void 0 : tf.$current_url) && !BI(null == tf ? void 0 : tf.$current_url) && (Nn.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == tf || delete tf.$current_url), "$exception" !== ff || (null == If ? void 0 : If._originatedFromCaptureException) || Nn.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (Ef = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const af = new Date,
            df = (null == If ? void 0 : If.timestamp) || af,
            sf = se(null == If ? void 0 : If.uuid, aE);
          let Df = {
            uuid: sf,
            event: ff,
            properties: this.calculateEventProperties(ff, tf || {}, df, sf)
          };
          "$pageview" === ff && this.config.__preview_capture_bot_pageviews && Lf && (Df.event = "$bot_pageview", Df.properties.$browser_type = "bot"), nf && (Df.properties.$lib_rate_limit_remaining_tokens = nf.remainingTokens);
          const zf = "$feature_flag_called" === ff && !1 === Df.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == If ? void 0 : If.$set) && !zf && (Df.$set = null == If ? void 0 : If.$set);
          const uf = kI(null == tf ? void 0 : tf.$set) ? tf.$set : void 0,
            Xf = TI(null == tf ? void 0 : tf.$unset) ? tf.$unset : [],
            of = (null == If ? void 0 : If.$unset) || [],
            Cf = ff => {
              var tf;
              const bf = !!(null == If ? void 0 : If.$set) && ff in If.$set;
              return {
                hasProvided: bf || !!uf && ff in uf,
                provided: bf ? null == If || null === (tf = If.$set) || void 0 === tf ? void 0 : tf[ff] : null == uf ? void 0 : uf[ff],
                unset: -1 !== Xf.indexOf(ff) || -1 !== of.indexOf(ff)
              }
            },
            wf = Cf(Yf),
            Uf = Cf(Sf),
            Jf = [{
              channel: this._facebookClickIdChannel,
              hasProvided: wf.hasProvided,
              update: this._updateFacebookClickId(null == Ef ? void 0 : Ef.fbclid, wf.provided, wf.hasProvided, wf.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: Uf.hasProvided,
              update: this._updateFacebookBrowserId(Uf.provided, Uf.hasProvided, Uf.unset)
            }];
          for (const {
              channel: Yf,
              hasProvided: Sf,
              update: Vf
            }
            of Jf) Vf && !0 === Df.properties.$process_person_profile && Vf.pending && !Sf && !zf && (Df.$set = re({
            [Yf.property]: Vf.value
          }, Df.$set));
          const rf = null == If ? void 0 : If.$unset;
          rf && (Df.$unset = rf);
          const Tf = zf ? void 0 : this._calculate_set_once_properties(null == If ? void 0 : If.$set_once, ff !== Ft, ff === pt);
          if (Tf && (Df.$set_once = Tf), (null == If ? void 0 : If._noTruncate) || (Of = this.config.properties_string_max_length, Df = function(ff, tf) {
              const If = new Set;
              return function ff(bf, ef) {
                if (bf !== Object(bf)) return tf ? tf(bf) : bf;
                if (If.has(bf)) return;
                let Lf;
                if (If.add(bf), TI(bf)) Lf = [], Zn(bf, (tf => {
                  Lf.push(ff(tf))
                }));
                else {
                  const tf = {};
                  xn(hI(bf) ? pn(bf) : bf, ((bf, ef) => {
                    If.has(bf) || (tf[ef] = ff(bf, ef))
                  })), Lf = tf
                }
                return Lf
              }(ff)
            }(Df, (ff => BI(ff) ? ff.slice(0, Of) : ff))), Df.timestamp = df, lI(null == If ? void 0 : If.timestamp) || (Df.properties.$event_time_override_provided = !0, Df.properties.$event_time_override_system_time = af), zf && (Df.properties = function(ff) {
              let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const If = {},
                bf = tf => {
                  void 0 !== ff[tf] && (If[tf] = ff[tf])
                };
              return wL.forEach(bf), tf.forEach(bf), If
            }(Df.properties, Ms)), ff === Yd || ff === Ad) {
            const If = null == tf ? void 0 : tf[Sd],
              bf = null == tf ? void 0 : tf[Vd];
            ws({
              id: If,
              current_iteration: bf
            }), Df.$set = re(re({}, Df.$set), {}, {
              [Ls({
                id: If,
                current_iteration: bf
              }, ff === Ad ? "responded" : "dismissed")]: !0
            })
          } else ff === Qd && (Df.$set = re(re({}, Df.$set), {}, {
            [jd]: (new Date).toISOString()
          }));
          var Of;
          if (ff === md) {
            const ff = null == tf ? void 0 : tf[vd];
            ff && (Df.$set = re(re({}, Df.$set), {}, {
              [`${hd}/${ff}`]: (new Date).toISOString()
            }))
          }
          const kf = re(re({}, Df.properties.$set), Df.$set);
          if (KI(kf) || this.setPersonPropertiesForFlags(kf), !AI(this.config.before_send)) {
            const ff = this._runBeforeSend(Df);
            if (!ff) return;
            Df = ff, Df.uuid = se(Df.uuid, aE)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && Gs(ff) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const Kf = Jf.filter((ff => {
            let {
              channel: tf,
              update: If
            } = ff;
            var bf, ef, Lf;
            const nf = null !== (bf = null === (ef = Df.$set) || void 0 === ef ? void 0 : ef[tf.property]) && void 0 !== bf ? bf : kI(null === (Lf = Df.properties) || void 0 === Lf ? void 0 : Lf.$set) ? Df.properties.$set[tf.property] : void 0;
            return (null == If ? void 0 : If.pending) && nf === If.value
          }));
          this._internalEventEmitter.emit("eventCaptured", Df);
          const lf = null !== (bf = null == If ? void 0 : If._url) && void 0 !== bf ? bf : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            Bf = "recordings" === (null == If ? void 0 : If._batchKey) || /\/s\/(?:\?|$)/.test(lf),
            Qf = re(re(re({
              method: "POST",
              url: lf,
              data: Df,
              compression: "best-available",
              preferSyncCompression: null == If ? void 0 : If.send_instantly,
              timestampMode: Bf ? "body" : "capture-body",
              batchKey: null == If ? void 0 : If._batchKey
            }, Bf && (null === (ef = Df.properties) || void 0 === ef ? void 0 : ef.$session_id) ? {
              batchGroup: Df.properties.$session_id + (Df.properties.$window_id ? `-${Df.properties.$window_id}` : "")
            } : {}), (null == If ? void 0 : If.transport) ? {
              transport: If.transport
            } : {}), Kf.length ? {
              fireCallbackOnDrop: !0,
              callback: ff => {
                if (ff.statusCode >= 200 && 300 > ff.statusCode)
                  for (const {
                      channel: tf,
                      update: If
                    }
                    of Kf) this._markMetaIdentifierDelivered(tf, If.value)
              }
            } : {});
          if (!this.config.request_batching || If && !(null == If ? void 0 : If._batchKey) || (null == If ? void 0 : If.send_instantly)) {
            var Af;
            let ff;
            !Qf.transport && !Qf.callback && KI(null !== (Af = this.config.request_headers) && void 0 !== Af ? Af : {}) && this._isPageUnloading && (ff = "sendBeacon"), this._send_retriable_request(Qf, ff)
          } else this._requestQueue.enqueue(Qf);
          return Df
        }
        _addCaptureHook(ff) {
          return this.on("eventCaptured", (tf => ff(tf.event, tf)))
        }
        getExtension(ff) {
          var tf;
          return null === (tf = this._browserClientAdapter) || void 0 === tf ? void 0 : tf.getExtension(ff)
        }
        _getBrowserClientAdapter() {
          var ff;
          return null !== (ff = this._browserClientAdapter) && void 0 !== ff ? ff : this._browserClientAdapter = new As(this)
        }
        _registerExtensionEventProperties(ff) {
          this._extensionEventPropertyProducers.push(ff);
          let tf = !0;
          return () => {
            if (!tf) return;
            tf = !1;
            const If = this._extensionEventPropertyProducers.indexOf(ff); - 1 !== If && this._extensionEventPropertyProducers.splice(If, 1)
          }
        }
        _processCookieIdentityChange() {
          let ff = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var tf, If, bf;
          return !!(null === (tf = this.persistence) || void 0 === tf ? void 0 : tf.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (bf = this.sessionPersistence) || void 0 === bf || bf.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (If = this.featureFlags) || void 0 === If || If.reset(), ff && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(ff, tf, If, bf, Lf) {
          if (If = If || new Date, !this.persistence || !this.sessionPersistence) return tf;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const nf = Lf ? void 0 : this.persistence.remove_event_timer(ff);
          let Ef = re({}, tf);
          if (Ef.token = this.config.token, Ef.$config_defaults = this.config.defaults, this._inCookielessMode() && (Ef[Yt] = !0), "$snapshot" === ff) {
            const ff = re(re({}, this.persistence.properties()), this.sessionPersistence.properties());
            return Ef.distinct_id = ff.distinct_id, (!BI(Ef.distinct_id) && !SI(Ef.distinct_id) || QI(Ef.distinct_id)) && Nn.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), Ef
          }
          const af = function(ff, tf, If) {
            let bf = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var Lf, nf, Ef, af;
            if (!aI) return {};
            const df = ff ? [...Wa, ...tf || []] : [],
              [sf, Df] = Hb(aI),
              [zf, uf] = function(ff) {
                for (let tf = 0; be.length > tf; tf++) {
                  const [If, bf, ef] = be[tf], Lf = ff.match(If);
                  if (Lf) {
                    const tf = ef && ff.match(ef) || Lf;
                    return [bf, (null == tf ? void 0 : tf[1]) || ""]
                  }
                }
                return ["", ""]
              }(aI),
              Xf = function() {
                const ff = "u" > typeof navigator ? navigator : void 0;
                return (null == ff ? void 0 : ff.brave) ? {
                  brave: !0
                } : {}
              }(),
              of = {};
            lI(If) || (of.detectGoogleSearchApp = If);
            const Cf = {},
              wf = null === (Lf = navigator) || void 0 === Lf || null === (Lf = Lf.userAgentData) || void 0 === Lf ? void 0 : Lf.platform,
              Uf = null === (nf = navigator) || void 0 === nf ? void 0 : nf.maxTouchPoints,
              Jf = null == Ht || null === (Ef = Ht.screen) || void 0 === Ef ? void 0 : Ef.width,
              rf = null == Ht || null === (af = Ht.screen) || void 0 === af ? void 0 : af.height,
              Tf = null == Ht ? void 0 : Ht.devicePixelRatio;
            lI(wf) || (Cf.userAgentDataPlatform = wf), lI(Uf) || (Cf.maxTouchPoints = Uf), lI(Jf) || (Cf.screenWidth = Jf), lI(rf) || (Cf.screenHeight = rf), lI(Tf) || (Cf.devicePixelRatio = Tf);
            const Of = Mn(gn({
              $os: sf,
              $os_version: Df,
              $browser: qb(aI, navigator.vendor, Xf, of),
              $webview_app: zf,
              $webview_app_version: uf,
              $device: fe(aI),
              $device_type: te(aI, Cf),
              $timezone: ma(),
              $timezone_offset: Ed()
            }), {
              $current_url: ia(bf ? ze(null == bI ? void 0 : bI.href) : null == bI ? void 0 : bI.href, df, ga),
              $host: null == bI ? void 0 : bI.host,
              $pathname: null == bI ? void 0 : bI.pathname,
              $raw_user_agent: aI.length > 1e3 ? aI.substring(0, 997) + "..." : aI,
              $browser_version: pb(aI, navigator.vendor, Xf, of),
              $browser_language: td(),
              $browser_language_prefix: Id(),
              $screen_height: null == Ht ? void 0 : Ht.screen.height,
              $screen_width: null == Ht ? void 0 : Ht.screen.width,
              $viewport_height: null == Ht ? void 0 : Ht.innerHeight,
              $viewport_width: null == Ht ? void 0 : Ht.innerWidth,
              $lib: ef.LIB_NAME,
              $lib_version: ef.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return ef.SDK_DIST_CHANNEL && (Of.$sdk_dist_channel = ef.SDK_DIST_CHANNEL), Of
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: ff,
              windowId: tf
            } = this.sessionManager.checkAndGetSessionAndWindowId(Lf, If.getTime(), !0);
            Ef.$session_id = ff, Ef.$window_id = tf
          }
          this.sessionPropsManager && Mn(Ef, this.sessionPropsManager.getSessionProps());
          try {
            var df;
            if (this.sessionRecording) {
              const tf = this.sessionRecording.sdkDebugProperties,
                If = !this._replayDebugPropertiesPaused && Gs(ff);
              for (const ff in tf)(If || XI(vs, ff)) && (Ef[ff] = tf[ff])
            }
            Ef.$sdk_debug_retry_queue_size = null === (df = this._retryQueue) || void 0 === df ? void 0 : df.length
          } catch (ff) {
            Ef.$sdk_debug_error_capturing_properties = String(ff)
          }
          let sf;
          if (this.requestRouter.region === Ds && (Ef.$lib_custom_api_host = this.config.api_host), sf = "$pageview" !== ff || Lf ? "$pageleave" !== ff || Lf ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(If) : this.pageViewManager.doPageView(If, bf), Ef = Mn(Ef, sf), "$pageview" === ff && II && (Ef.title = II.title), !lI(nf)) {
            const ff = If.getTime() - nf;
            Ef.$duration = parseFloat((ff / 1e3).toFixed(3))
          }
          aI && this.config.opt_out_useragent_filter && (Ef.$browser_type = this._is_bot() ? "bot" : "browser");
          const Df = this.persistence.properties(),
            zf = this.sessionPersistence.properties(),
            uf = Ef.$groups,
            Xf = Df.$groups;
          kI(uf) && !KI(uf) && (Ef.$groups = re(re({}, kI(Xf) ? Xf : {}), uf)), xn(["$referrer", "$referring_domain"], (ff => {
            ff in Df && delete zf[ff]
          }));
          const of = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const ef of this._extensionEventPropertyProducers.slice()) try {
              Mn(of, ef())
            } catch (ff) {
              Nn.error("Failed to produce browser extension event properties", ff)
            }
          Ef = Mn({}, af, Df, zf, re(re({}, of), Ef)), Ef.$is_identified = this._isIdentified(), TI(this.config.property_denylist) ? xn(this.config.property_denylist, (function(ff) {
            delete Ef[ff]
          })) : Nn.error(hs + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const Cf = this.config.sanitize_properties;
          Cf && (Nn.error(ms), Ef = Cf(Ef, ff));
          const wf = this._hasPersonProcessing();
          return Ef.$process_person_profile = wf, wf && !Lf && this._requirePersonProcessing("_calculate_event_properties"), Ef
        }
        _calculate_set_once_properties(ff) {
          let tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var bf;
          if (!this.persistence || !this._hasPersonProcessing()) return ff;
          if (this._personProcessingSetOncePropertiesSent && !If) return ff;
          const ef = this.persistence.get_initial_props(),
            Lf = null === (bf = this.sessionPropsManager) || void 0 === bf ? void 0 : bf.getSetOnceProps();
          let nf = Mn({}, ef, Lf || {}, ff || {});
          const Ef = this.config.sanitize_properties;
          return Ef && (Nn.error(ms), nf = Ef(nf, "$set_once")), tf && (this._personProcessingSetOncePropertiesSent = !0), KI(nf) ? void 0 : nf
        }
        register(ff, tf) {
          var If;
          null === (If = this.persistence) || void 0 === If || If.register(ff, tf)
        }
        register_once(ff, tf, If) {
          var bf;
          null === (bf = this.persistence) || void 0 === bf || bf.register_once(ff, tf, If)
        }
        register_for_session(ff) {
          var tf, If;
          null === (tf = this.persistence) || void 0 === tf || tf.syncCookieProperties(), this._processCookieIdentityChange(), null === (If = this.sessionPersistence) || void 0 === If || If.register(ff), Object.keys(ff).forEach((ff => this._sessionRegisteredPropKeys.add(ff))), this._persistSessionRegisteredPropKeys()
        }
        unregister(ff) {
          var tf;
          null === (tf = this.persistence) || void 0 === tf || tf.unregister(ff)
        }
        unregister_for_session(ff) {
          var tf;
          null === (tf = this.sessionPersistence) || void 0 === tf || tf.unregister(ff), this._sessionRegisteredPropKeys.delete(ff), this._persistSessionRegisteredPropKeys()
        }
        _register_single(ff, tf) {
          this.register({
            [ff]: tf
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((ff => {
            var tf;
            null === (tf = this.sessionPersistence) || void 0 === tf || tf.unregister(ff)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var ff;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (ff = this.sessionPersistence) || void 0 === ff ? void 0 : ff._disabled) || !YE._is_supported()) return void YE._remove(this._sessionRegisteredPropertiesStorageKey);
          const tf = [];
          this._sessionRegisteredPropKeys.forEach((ff => tf.push(ff))), tf.length > 0 ? YE._set(this._sessionRegisteredPropertiesStorageKey, tf) : YE._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(ff, tf) {
          var If;
          return null === (If = this.featureFlags) || void 0 === If ? void 0 : If.getFeatureFlag(ff, tf)
        }
        getFeatureFlagPayload(ff) {
          var tf;
          return null === (tf = this.featureFlags) || void 0 === tf ? void 0 : tf.getFeatureFlagPayload(ff)
        }
        getFeatureFlagResult(ff, tf) {
          var If;
          return null === (If = this.featureFlags) || void 0 === If ? void 0 : If.getFeatureFlagResult(ff, tf)
        }
        getAllFeatureFlags() {
          var ff, tf;
          return null !== (ff = null === (tf = this.featureFlags) || void 0 === tf ? void 0 : tf.getAllFeatureFlags()) && void 0 !== ff ? ff : []
        }
        isFeatureEnabled(ff, tf) {
          var If, bf;
          return null !== (If = null === (bf = this.featureFlags) || void 0 === bf ? void 0 : bf.isFeatureEnabled(ff, tf)) && void 0 !== If ? If : null == tf ? void 0 : tf.defaultValue
        }
        reloadFeatureFlags() {
          var ff;
          null === (ff = this.featureFlags) || void 0 === ff || ff.reloadFeatureFlags()
        }
        updateFlags(ff, tf, If) {
          var bf;
          null === (bf = this.featureFlags) || void 0 === bf || bf.updateFlags(ff, tf, If)
        }
        updateEarlyAccessFeatureEnrollment(ff, tf, If) {
          var bf;
          null === (bf = this.featureFlags) || void 0 === bf || bf.updateEarlyAccessFeatureEnrollment(ff, tf, If)
        }
        getEarlyAccessFeatures(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            If = arguments.length > 2 ? arguments[2] : void 0;
          var bf;
          return null === (bf = this.featureFlags) || void 0 === bf ? void 0 : bf.getEarlyAccessFeatures(ff, tf, If)
        }
        on(ff, tf) {
          return this._internalEventEmitter.on(ff, tf)
        }
        onFeatureFlags(ff) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(ff) : (ff([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(ff) {
          return this.surveys ? this.surveys.onSurveysLoaded(ff) : (ff([], {
            isLoaded: !1,
            error: ys
          }), () => {})
        }
        onSessionId(ff) {
          var tf, If;
          return null !== (tf = null === (If = this.sessionManager) || void 0 === If ? void 0 : If.onSessionId(ff)) && void 0 !== tf ? tf : () => {}
        }
        getSurveys(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(ff, tf) : ff([], {
            isLoaded: !1,
            error: ys
          })
        }
        getActiveMatchingSurveys(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(ff, tf) : ff([], {
            isLoaded: !1,
            error: ys
          })
        }
        onActiveMatchingSurveysChanged(ff) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(ff) : (ff([], {
            isLoaded: !1,
            error: ys
          }), () => {})
        }
        renderSurvey(ff, tf) {
          var If;
          null === (If = this.surveys) || void 0 === If || If.renderSurvey(ff, tf)
        }
        displaySurvey(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rs;
          var If;
          null === (If = this.surveys) || void 0 === If || If.displaySurvey(ff, tf)
        }
        cancelPendingSurvey(ff) {
          var tf;
          null === (tf = this.surveys) || void 0 === tf || tf.cancelPendingSurvey(ff)
        }
        canRenderSurvey(ff) {
          var tf, If;
          return null !== (tf = null === (If = this.surveys) || void 0 === If ? void 0 : If.canRenderSurvey(ff)) && void 0 !== tf ? tf : {
            visible: !1,
            disabledReason: ys
          }
        }
        canRenderSurveyAsync(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var If, bf;
          return null !== (If = null === (bf = this.surveys) || void 0 === bf ? void 0 : bf.canRenderSurveyAsync(ff, tf)) && void 0 !== If ? If : Promise.resolve({
            visible: !1,
            disabledReason: ys
          })
        }
        _validateIdentifyId(ff) {
          return !ff || QI(ff) ? (Nn.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === ff ? (Nn.critical(`The string "${ff}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(ff.toLowerCase()) && !["undefined", "null"].includes(ff.toLowerCase()) || (Nn.critical(`The string "${ff}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(ff, tf, If) {
          if (!this.__loaded || !this.persistence) return Nn.uninitializedWarning("posthog.identify");
          if (SI(ff) && (ff = ff.toString(), Nn.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(ff)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const bf = this.get_distinct_id(),
            ef = this.persistence.syncCookieProperties() && this.get_distinct_id() !== bf,
            Lf = this._processCookieIdentityChange(!1),
            nf = this.persistence._beginCookieSyncSuppression();
          let Ef = !1;
          try {
            const bf = this.get_distinct_id();
            this.register({
              $user_id: ff
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: bf
            }, ""), ff !== bf && ff !== this.get_property("__alias") && (this.unregister(Bf), this.register({
              distinct_id: ff
            }));
            const nf = (this.persistence.get_property("$user_state") || "anonymous") === xt,
              df = ff !== bf,
              sf = !df && nf;
            if (df && nf) {
              var af;
              const ef = this.config.reuseAnonymousId ? {
                distinct_id: ff
              } : {
                distinct_id: ff,
                $anon_distinct_id: bf
              };
              this.persistence.set_property(rt, it), this.setPersonPropertiesForFlags({
                $set: tf || {},
                $set_once: If || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", ef, {
                $set: tf || {},
                $set_once: If || {}
              }) && (this._cachedPersonProperties = ss(ff, tf, If)), null === (af = this.featureFlags) || void 0 === af || af.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : bf)
            } else if (sf) {
              this.persistence.set_property(rt, it);
              const bf = tf || {},
                ef = If || {};
              this.setPersonPropertiesForFlags({
                $set: bf,
                $set_once: ef
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: bf,
                $set_once: ef
              }) && (this._cachedPersonProperties = ss(ff, tf, If))
            } else(tf || If) && this.setPersonProperties(tf, If);
            df || ef || Lf ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(Cf)) : sf && (tf || If) && this.reloadFeatureFlags(), Ef = !0
          } finally {
            nf && this.persistence._endCookieSyncSuppression(Ef)
          }
        }
        setPersonProperties(ff, tf) {
          if (!ff && !tf) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const If = ss(this.get_distinct_id(), ff, tf);
          this._cachedPersonProperties !== If ? (this.setPersonPropertiesForFlags({
            $set: ff || {},
            $set_once: tf || {}
          }, !0), this.capture("$set", {
            $set: ff || {},
            $set_once: tf || {}
          }) && (this._cachedPersonProperties = If)) : Nn.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(ff) {
          var tf;
          const If = (TI(ff) ? ff : [ff]).filter((ff => BI(ff) && ff.length > 0));
          0 !== If.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (tf = this.featureFlags) || void 0 === tf || tf.unsetPersonPropertiesForFlags(If, !0), this.capture("$set", {
            $unset: If
          }), this._cachedPersonProperties = null)
        }
        group(ff, tf, If) {
          var bf;
          if (!ff || !tf) return void Nn.error("posthog.group requires a group type and group key");
          null === (bf = this.persistence) || void 0 === bf || bf.syncCookieProperties(), this._processCookieIdentityChange();
          const ef = this.getGroups(),
            Lf = ef[ff] !== tf;
          if (Lf && this.resetGroupPropertiesForFlags(ff), this.register({
              $groups: re(re({}, ef), {}, {
                [ff]: tf
              })
            }), (Lf || If) && this._hasPersonProcessing()) {
            const bf = {
              $group_type: ff,
              $group_key: tf
            };
            If && (bf.$group_set = If), this.capture(Ft, bf)
          }
          If && this.setGroupPropertiesForFlags({
            [ff]: If
          }), Lf && !If && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(ff) {
          let tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var If;
          null === (If = this.featureFlags) || void 0 === If || If.setPersonPropertiesForFlags(ff, tf)
        }
        resetPersonPropertiesForFlags() {
          let ff = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var tf;
          null === (tf = this.featureFlags) || void 0 === tf || tf.resetPersonPropertiesForFlags(ff)
        }
        setGroupPropertiesForFlags(ff) {
          let tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var If;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (If = this.featureFlags) || void 0 === If || If.setGroupPropertiesForFlags(ff, tf))
        }
        resetGroupPropertiesForFlags(ff) {
          var tf;
          null === (tf = this.featureFlags) || void 0 === tf || tf.resetGroupPropertiesForFlags(ff)
        }
        reset(ff) {
          const tf = jI(ff) ? ff : null == ff ? void 0 : ff.resetDeviceID,
            If = jI(ff) || null == ff ? void 0 : ff.bootstrap;
          this._reset(tf, !1, If)
        }
        _reset(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            If = arguments.length > 2 ? arguments[2] : void 0;
          var bf, ef, Lf, nf, Ef, af;
          if (Nn.info("reset"), !this.__loaded) return Nn.uninitializedWarning("posthog.reset");
          const df = null == If ? void 0 : If.sessionID;
          this.config.bootstrap = If || (null === (bf = this._originalUserConfig) || void 0 === bf ? void 0 : bf.bootstrap) || {}, null === (ef = this.featureFlags) || void 0 === ef || null === (Lf = ef.updateConfig) || void 0 === Lf || Lf.call(ef, this.config, this._shouldDisableFlags());
          const sf = this.get_property(Kf),
            Df = this.get_property(lf),
            zf = this.get_property(Mf);
          null === (nf = this.sessionRecording) || void 0 === nf || nf.flushBeforeIdentityReset();
          const uf = this.is_capturing();
          tf || this.consent.reset(), tf || !uf || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const Xf = null === (Ef = this.persistence) || void 0 === Ef || null === (af = Ef._beginCookieSyncSuppression) || void 0 === af ? void 0 : af.call(Ef),
            of = this._isConsentTransition;
          this._isConsentTransition = of || tf;
          let Cf = !1;
          try {
            var wf, Uf, Jf, rf, Tf, Of, kf, Bf, Qf, Yf, Af, Sf, Vf;
            if (null === (wf = this.persistence) || void 0 === wf || wf.clear(), null === (Uf = this.sessionPersistence) || void 0 === Uf || Uf.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), lI(zf) || null === (Yf = this.persistence) || void 0 === Yf || Yf.register({
                $session_recording_remote_config: zf
              }), null === (Jf = this.surveys) || void 0 === Jf || Jf.reset(), null === (rf = this.featureFlags) || void 0 === rf || rf.reset(), null === (Tf = this.conversations) || void 0 === Tf || Tf.reset(), null === (Of = this.logs) || void 0 === Of || Of.reset(), null === (kf = this.metrics) || void 0 === kf || kf.reset(), null === (Bf = this.persistence) || void 0 === Bf || Bf.set_property("$user_state", "anonymous"), null === (Qf = this.sessionManager) || void 0 === Qf || Qf.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: Qt,
              $device_id: null
            }, "");
            else {
              const tf = this.config.get_device_id(aE());
              this.register_once({
                distinct_id: tf,
                $device_id: ff ? tf : sf
              }, ""), ff || lI(Df) || this.register({
                [lf]: Df
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), If && (If.distinctID && !this._inCookielessMode() && (null === (Vf = this.persistence) || void 0 === Vf || Vf.set_property("$user_state", If.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: If.distinctID
              })), null === (Af = this.featureFlags) || void 0 === Af || Af.initialize(), !AI(df) && !(null === (Sf = this.sessionManager) || void 0 === Sf ? void 0 : Sf.setBootstrapSessionId(df, !0)))) {
              const ff = re({}, If);
              delete ff.sessionID, this.config.bootstrap = ff
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, Cf = !0
          } finally {
            var jf, Rf;
            this._isConsentTransition = of, Xf && (null === (jf = this.persistence) || void 0 === jf || null === (Rf = jf._endCookieSyncSuppression) || void 0 === Rf || Rf.call(jf, Cf))
          }
          this.reloadFeatureFlags()
        }
        shutdown(ff) {
          var tf = this;
          return MI((function*() {
            if (!tf.__loaded) return void Nn.uninitializedWarning("posthog.shutdown");
            tf._isShutdown = !0, clearTimeout(tf._extensionInitTimeout), tf._extensionInitTimeout = void 0;
            const ff = tf._featureFlagsReloadingUnsubscribe;
            tf._featureFlagsReloadingUnsubscribe = void 0;
            for (const If of [() => {
                var ff;
                return null === (ff = tf.sessionRecording) || void 0 === ff ? void 0 : ff.dispose()
              }, () => {
                var ff;
                return null === (ff = tf.logs) || void 0 === ff ? void 0 : ff.flushLogs("sendBeacon")
              }, () => {
                var ff;
                return null === (ff = tf.metrics) || void 0 === ff ? void 0 : ff.flush("sendBeacon")
              }, () => {
                var ff;
                return null === (ff = tf.metrics) || void 0 === ff ? void 0 : ff.dispose()
              }, () => {
                var ff;
                return null === (ff = tf.logs) || void 0 === ff ? void 0 : ff.dispose()
              }, () => {
                var ff;
                return null === (ff = tf.surveys) || void 0 === ff ? void 0 : ff.dispose()
              }, () => {
                var ff;
                return null === (ff = tf.autocapture) || void 0 === ff ? void 0 : ff.dispose()
              }, () => null == ff ? void 0 : ff(), () => {
                var ff;
                return null === (ff = tf._requestQueue) || void 0 === ff ? void 0 : ff.unload()
              }, () => {
                var ff;
                return null === (ff = tf._retryQueue) || void 0 === ff ? void 0 : ff.unload()
              }, () => {
                var ff;
                return null === (ff = tf.featureFlags) || void 0 === ff ? void 0 : ff.destroy()
              }, () => {
                var ff;
                return null === (ff = tf.persistence) || void 0 === ff ? void 0 : ff.destroy()
              }, () => {
                var ff;
                return null === (ff = tf.sessionPersistence) || void 0 === ff ? void 0 : ff.destroy()
              }]) try {
              const ff = If();
              ff && OI(ff.then) && ff.then(void 0, (ff => {
                Nn.error("Error during shutdown", ff)
              }))
            } catch (ff) {
              Nn.error("Error during shutdown", ff)
            }
          }))()
        }
        setIdentity(ff, tf) {
          var If;
          delete this.config.identity_claims, this.config.identity_distinct_id = ff, this.config.identity_hash = tf, this.alias(ff), null === (If = this.conversations) || void 0 === If || If._onIdentityChanged()
        }
        clearIdentity() {
          var ff;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (ff = this.conversations) || void 0 === ff || ff._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var ff, tf;
          return null !== (ff = null === (tf = this.sessionManager) || void 0 === tf ? void 0 : tf.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== ff ? ff : ""
        }
        get_session_replay_url(ff) {
          if (!this.sessionManager) return "";
          const {
            sessionId: tf,
            sessionStartTimestamp: If
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let bf = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${tf}`);
          if ((null == ff ? void 0 : ff.withTimestamp) && If) {
            var ef;
            const tf = null !== (ef = ff.timestampLookBack) && void 0 !== ef ? ef : 10;
            if (!If) return bf;
            bf += `?t=${Math.max(Math.floor(((new Date).getTime()-If)/1e3)-tf,0)}`
          }
          return bf
        }
        alias(ff, tf) {
          return ff === this.get_property("$people_distinct_id") ? (Nn.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (lI(tf) && (tf = this.get_distinct_id()), ff !== tf ? (this._register_single(Bf, ff), this.capture("$create_alias", {
            alias: ff,
            distinct_id: tf
          })) : (Nn.warn("alias matches current distinct_id - skipping api call."), this.identify(ff), -1)) : void 0
        }
        set_config(ff) {
          const tf = re({}, this.config);
          if (kI(ff)) {
            var If, bf, ef, nf, Ef, af, df, sf, Df, zf, uf, Xf, of, Cf;
            Mn(this.config, Fs(ff));
            const Tf = this._is_persistence_disabled();
            if (this.persistence) {
              const ff = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var wf, Uf;
              if (ff && this.sessionPersistence !== this.persistence && (null === (wf = this.sessionPersistence) || void 0 === wf || wf.remove(), null === (Uf = this.sessionPersistence) || void 0 === Uf || Uf.destroy()), this.persistence.update_config(this.config, tf, Tf), ff) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new rd(re(re({}, this.config), {}, {
                persistence: "sessionStorage"
              }), Tf, !1);
              else {
                var Jf;
                null === (Jf = this.sessionPersistence) || void 0 === Jf || Jf.update_config(re(re({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), re(re({}, tf), {}, {
                  persistence: "sessionStorage"
                }), Tf)
              }
            }
            const Of = this._checkLocalStorageForDebug(this.config.debug);
            var rf;
            jI(Of) && (this.config.debug = Of), jI(this.config.debug) && (this.config.debug ? (Lf.DEBUG = !0, XE._is_supported() && XE._set("ph_debug", !0), Nn.info("set_config", {
              config: ff,
              oldConfig: tf,
              newConfig: re({}, this.config)
            })) : (Lf.DEBUG = !1, XE._is_supported() && XE._remove("ph_debug"))), null === (If = this.featureFlags) || void 0 === If || null === (bf = If.updateConfig) || void 0 === bf || bf.call(If, this.config, this._shouldDisableFlags()), null === (ef = this.exceptionObserver) || void 0 === ef || ef.onConfigChange(), null === (nf = this.exceptions) || void 0 === nf || nf.onConfigChange(), null === (Ef = this.metrics) || void 0 === Ef || Ef.onConfigChange(), null === (af = this.webMCP) || void 0 === af || af.startIfEnabled(), null === (df = this.sessionRecording) || void 0 === df || df.startIfEnabledOrStop(), null === (sf = this.tracingHeaders) || void 0 === sf || sf.startIfEnabledOrStop(), null === (Df = this.autocapture) || void 0 === Df || Df.startIfEnabled(), null === (zf = this.heatmaps) || void 0 === zf || zf.startIfEnabled(), ("capture_pageview" in ff || "disable_capture_url_hashes" in ff) && (null === (rf = this.historyAutocapture) || void 0 === rf || rf.startIfEnabledOrStop()), null === (uf = this.exceptionObserver) || void 0 === uf || uf.startIfEnabledOrStop(), null === (Xf = this.deadClicksAutocapture) || void 0 === Xf || Xf.startIfEnabledOrStop(), null === (of = this.surveys) || void 0 === of || of.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (Cf = this.externalIntegrations) || void 0 === Cf || Cf.startIfEnabledOrStop(), !tf.segment && this.config.segment && this.persistence && Qa(this, Rs, !1)
          }
        }
        _overrideSDKInfo(ff, tf) {
          Lf.LIB_NAME = ff, Lf.LIB_VERSION = tf
        }
        startSessionRecording(ff) {
          const tf = !0 === ff,
            If = {
              sampling: tf || !!(null == ff ? void 0 : ff.sampling),
              linked_flag: tf || !!(null == ff ? void 0 : ff.linked_flag),
              url_trigger: tf || !!(null == ff ? void 0 : ff.url_trigger),
              event_trigger: tf || !!(null == ff ? void 0 : ff.event_trigger)
            };
          var bf, ef, Lf, nf, Ef;
          Object.values(If).some(Boolean) && (null === (bf = this.sessionManager) || void 0 === bf || bf.checkAndGetSessionAndWindowId(), If.sampling && (null === (ef = this.sessionRecording) || void 0 === ef || ef.overrideSampling()), If.linked_flag && (null === (Lf = this.sessionRecording) || void 0 === Lf || Lf.overrideLinkedFlag()), If.url_trigger && (null === (nf = this.sessionRecording) || void 0 === nf || nf.overrideTrigger("url")), If.event_trigger && (null === (Ef = this.sessionRecording) || void 0 === Ef || Ef.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var ff;
          return !!(null === (ff = this.sessionRecording) || void 0 === ff ? void 0 : ff.started)
        }
        captureException(ff, tf) {
          try {
            if (!this.exceptions) return;
            const If = this.exceptions.buildProperties(ff, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(re(re({}, If), tf))
          } catch (ff) {
            return
          }
        }
        addExceptionStep(ff, tf) {
          var If;
          null === (If = this.exceptions) || void 0 === If || If.addExceptionStep(ff, tf)
        }
        captureLog(ff) {
          var tf;
          null === (tf = this.logs) || void 0 === tf || tf.captureLog(ff)
        }
        get logger() {
          var tf, If;
          return null !== (tf = null === (If = this.logs) || void 0 === If ? void 0 : If.logger) && void 0 !== tf ? tf : ff._noopLogger
        }
        startExceptionAutocapture(ff) {
          this.set_config({
            capture_exceptions: null == ff || ff
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(ff) {
          var tf, If;
          return null !== (tf = null === (If = this.toolbar) || void 0 === If ? void 0 : If.loadToolbar(ff)) && void 0 !== tf && tf
        }
        get_property(ff) {
          var tf;
          return null === (tf = this.persistence) || void 0 === tf ? void 0 : tf.props[ff]
        }
        getSessionProperty(ff) {
          var tf;
          return null === (tf = this.sessionPersistence) || void 0 === tf ? void 0 : tf.props[ff]
        }
        toString() {
          var ff;
          let tf = null !== (ff = this.config.name) && void 0 !== ff ? ff : Ws;
          return tf !== Ws && (tf = "posthog." + tf), tf
        }
        _isIdentified() {
          var ff, tf;
          return "identified" === (null === (ff = this.persistence) || void 0 === ff ? void 0 : ff.get_property("$user_state")) || "identified" === (null === (tf = this.sessionPersistence) || void 0 === tf ? void 0 : tf.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var ff, tf;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && KI(this.getGroups()) && !(null === (ff = this.persistence) || void 0 === ff || null === (ff = ff.props) || void 0 === ff ? void 0 : ff.__alias) && !(null === (tf = this.persistence) || void 0 === tf || null === (tf = tf.props) || void 0 === tf ? void 0 : tf.$epp))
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
        _requirePersonProcessing(ff) {
          return "never" === this.config.person_profiles ? (Nn.error(ff + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(Bt, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const ff = this.consent.isOptedOut();
          return this.config.disable_persistence || ff && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var ff, tf;
          const If = this._is_persistence_disabled();
          var bf, ef, Lf;
          return this.is_capturing() || null === (bf = this.logs) || void 0 === bf || bf._onOptOut(), (null === (ff = this.persistence) || void 0 === ff ? void 0 : ff._disabled) !== If && (null === (ef = this.persistence) || void 0 === ef || ef.set_disabled(If)), (null === (tf = this.sessionPersistence) || void 0 === tf ? void 0 : tf._disabled) !== If && (null === (Lf = this.sessionPersistence) || void 0 === Lf || Lf.set_disabled(If)), this._persistSessionRegisteredPropKeys(), If
        }
        opt_in_capturing(tf) {
          var If;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var bf, ef, Lf, nf, Ef, af;
              null === (bf = this.sessionRecording) || void 0 === bf || bf.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (ef = this.sessionManager) || void 0 === ef || ef.destroy(), null === (Lf = this.pageViewManager) || void 0 === Lf || Lf.destroy(), this.sessionManager = new Is(this), this.pageViewManager = new Va(this), this.persistence && (this.sessionPropsManager = new Fc(this, this.sessionManager, this.persistence));
              const tf = null !== (nf = null === (Ef = this.config.__extensionClasses) || void 0 === Ef ? void 0 : Ef.sessionRecording) && void 0 !== nf ? nf : null === (af = ff.__defaultExtensionClasses) || void 0 === af ? void 0 : af.sessionRecording;
              var df, sf;
              tf && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new tf(this)), this._lastRemoteConfig && (null === (df = this.sessionRecording) || void 0 === df || null === (sf = df.onRemoteConfig) || void 0 === sf || sf.call(df, this._lastRemoteConfig)))
            }
            var Df, zf;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (If = this.sessionRecording) || void 0 === If || If.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (Df = this.surveys) || void 0 === Df || Df.loadIfEnabled()), (lI(null == tf ? void 0 : tf.captureEventName) || (null == tf ? void 0 : tf.captureEventName)) && this.capture(null !== (zf = null == tf ? void 0 : tf.captureEventName) && void 0 !== zf ? zf : "$opt_in", null == tf ? void 0 : tf.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else Nn.warn(Ps)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : Nn.warn(Ps)
        }
        _enterCookielessMode() {
          var ff, tf;
          const If = this.sessionRecording;
          null == If || If.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: Qt,
            $device_id: null
          }), this._removeExtension(If), this.sessionRecording = void 0, null === (ff = this.sessionManager) || void 0 === ff || ff.destroy(), null === (tf = this.pageViewManager) || void 0 === tf || tf.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const ff = this.consent.consent;
          return 1 === ff ? "granted" : 0 === ff ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return tI ? bs(tI, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          II && ("visible" === II.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(qt, {
            title: II.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (II.removeEventListener(Tf, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), fE(II, Tf, this._visibilityStateListener)))
        }
        debug(ff) {
          !1 === ff ? (null == Ht || Ht.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == Ht || Ht.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const ff = this._originalUserConfig || {};
          return "advanced_disable_flags" in ff ? !!ff.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (Nn.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(ff, tf, If, bf, ef) {
            const Lf = tf in ff && !AI(ff[tf]),
              nf = If in ff && !AI(ff[If]);
            return Lf ? ff[tf] : !!nf && (ef && ef.warn(`Config field '${If}' is deprecated. Please use '${tf}' instead. The old field will be removed in a future major version.`), ff[If])
          }(ff, "advanced_disable_flags", "advanced_disable_decide", 0, Nn)
        }
        _runBeforeSend(ff) {
          var tf;
          if (AI(this.config.before_send)) return ff;
          const If = Object.keys(null !== (tf = ff.properties) && void 0 !== tf ? tf : {}).filter(PI),
            bf = TI(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let ef = ff;
          for (const Lf of bf) try {
            if (ef = Lf(ef), AI(ef)) {
              const tf = `Event '${ff.event}' was rejected in beforeSend function`;
              return RI(ff.event) ? Nn.warn(`${tf}. This can cause unexpected behavior.`) : Nn.info(tf), null
            }
            ef.properties && !KI(ef.properties) || Nn.warn(`Event '${ff.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (tf) {
            return Nn.error(`Error in beforeSend function for event '${ff.event}':`, tf), null
          }
          for (const Lf of If)
            if (ef.properties && AI(ef.properties[Lf])) return Nn.warn(`Event '${ff.event}' had its '${Lf}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return ef
        }
        getPageViewId() {
          var ff;
          return null === (ff = this.pageViewManager._currentPageview) || void 0 === ff ? void 0 : ff.pageViewId
        }
        captureTraceFeedback(ff, tf) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(ff),
            $ai_feedback_text: tf
          })
        }
        captureTraceMetric(ff, tf, If) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(ff),
            $ai_metric_name: tf,
            $ai_metric_value: String(If)
          })
        }
        _checkLocalStorageForDebug(ff) {
          const tf = jI(ff) && !ff,
            If = XE._is_supported() && "true" === XE._get("ph_debug");
          return !tf && (!!If || ff)
        }
      };
    fD.__defaultExtensionClasses = {}, fD._noopLogger = (() => {
        const ff = () => {};
        return {
          trace: ff,
          debug: ff,
          info: ff,
          warn: ff,
          error: ff,
          fatal: ff
        }
      })(),
      function(ff, tf) {
        for (let If = 0; tf.length > If; If++) ff.prototype[tf[If]] = qn(ff.prototype[tf[If]])
      }(fD, ["identify"]);
    var tD = class {
      constructor(ff) {
        this.disabled = !1 === ff;
        const tf = kI(ff) ? ff : {};
        this.thresholdPx = tf.threshold_px || 30, this.timeoutMs = tf.timeout_ms || 1e3, this.clickCount = tf.click_count || 3, this.clicks = []
      }
      isRageClick(ff, tf, If) {
        if (this.disabled) return !1;
        const bf = this.clicks[this.clicks.length - 1];
        if (bf && Math.abs(ff - bf.x) + Math.abs(tf - bf.y) < this.thresholdPx && this.timeoutMs > If - bf.timestamp) {
          if (this.clicks.push({
              x: ff,
              y: tf,
              timestamp: If
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: ff,
          y: tf,
          timestamp: If
        }];
        return !1
      }
    };
    const ID = "$copy_autocapture",
      bD = Gn("[AutoCapture]");

    function eD(ff, tf) {
      return tf.length > ff ? tf.slice(0, ff) + "..." : tf
    }

    function LD(ff) {
      if (ff.previousElementSibling) return ff.previousElementSibling;
      let tf = ff;
      do {
        tf = tf.previousSibling
      } while (tf && !jE(tf));
      return tf
    }
    var nD = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(ff) {
          var tf;
          if (!da(ff)) return !0;
          const If = null !== (tf = this._refreshConfig().css_selector_ignorelist) && void 0 !== tf ? tf : qE,
            bf = new Set;
          let ef = ff;
          for (; ef;) {
            if (bf.size >= 1e3 || bf.has(ef)) return !0;
            bf.add(ef);
            const ff = ef,
              tf = vE(ff);
            if (XI(tf, "ph-no-capture") || XI(tf, "ph-sensitive") || ca(ff) || If.some((tf => iE(ff, tf)))) return !0;
            const Lf = ef.parentNode;
            ef = yE(Lf) ? Lf.host : Lf && jE(Lf) ? Lf : null
          }
          return !1
        }
        _trackPointer(ff) {
          if (!this.isEnabled || "pointercancel" === ff.type) return void this._clearPointer();
          if ("pointerdown" === ff.type) {
            this._clearPointer();
            const If = ZE(ff);
            var tf;
            return void(ff.isPrimary && 0 === ff.button && !ff.ctrlKey && If && jE(If) && (this._pointerDown = {
              target: If,
              excluded: this._isExcludedPointerTarget(If),
              id: ff.pointerId,
              x: ff.clientX,
              y: ff.clientY,
              released: !1,
              distinctId: null === (tf = this._client) || void 0 === tf ? void 0 : tf.distinctId
            }))
          }
          const If = this._pointerDown;
          If && (ff.pointerId !== If.id || Math.abs(ff.clientX - If.x) > 5 || Math.abs(ff.clientY - If.y) > 5 ? this._clearPointer() : "pointerup" === ff.type && (If.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(ff) {
          var tf;
          const If = this._pointerDown;
          this._clearPointer();
          const bf = ZE(ff);
          if ((null == If ? void 0 : If.released) && If.target.isConnected && If.distinctId === (null === (tf = this._client) || void 0 === tf ? void 0 : tf.distinctId) && ff.pointerId === If.id && (ff.detail > 0 || "touch" === ff.pointerType || "pen" === ff.pointerType) && 0 === ff.button && 5 >= Math.abs(ff.clientX - If.x) && 5 >= Math.abs(ff.clientY - If.y) && bf && (RE(bf, "html") || RE(bf, "body"))) {
            var ef;
            if (If.excluded) return null;
            const ff = null !== (ef = this._refreshConfig().css_selector_ignorelist) && void 0 !== ef ? ef : qE;
            return [bf, null == II ? void 0 : II.documentElement, null == II ? void 0 : II.body].some((tf => {
              if (!tf) return !1;
              const If = vE(tf);
              return XI(If, "ph-no-capture") || XI(If, "ph-sensitive") || !da(tf) || ca(tf) || ff.some((ff => iE(tf, ff)))
            })) ? null : If.target
          }
        }
        constructor(ff) {
          this._configSource = ff, this.name = Ks, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new tD(this._config.rageclick), this._elementSelectors = null
        }
        setup(ff) {
          this._compileUrlPatterns(), this._client = ff;
          const tf = ff.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? tf.dispose() : (this._remoteConfigSubscription = tf, this.startIfEnabled())
        }
        dispose() {
          var ff;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (ff = this._remoteConfigSubscription) || void 0 === ff || ff.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var ff, tf;
          return this._refreshConfig(), this._config.url_allowlist = null === (ff = this._config.url_allowlist) || void 0 === ff ? void 0 : ff.map((ff => new RegExp(ff))), this._config.url_ignorelist = null === (tf = this._config.url_ignorelist) || void 0 === tf ? void 0 : tf.map((ff => new RegExp(ff))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void bD.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!Ht || !II) return;
          const ff = this._domEventHandler = ff => {
            ff = ff || (null == Ht ? void 0 : Ht.event);
            try {
              if ("blur" === ff.type) return void this._clearPointer();
              if (0 === ff.type.indexOf("pointer")) return void this._trackPointer(ff);
              const tf = "click" === ff.type ? this._recoverClickTarget(ff) : void 0;
              if (YI(tf)) return;
              this._captureEvent(ff, "$autocapture", tf)
            } catch (ff) {
              bD.error("Failed to capture event", ff)
            }
          };
          if (fE(Ht, "blur", ff), fE(II, "submit", ff, {
              capture: !0
            }), fE(II, "change", ff, {
              capture: !0
            }), fE(II, "click", ff, {
              capture: !0
            }), xn(["pointerdown", "pointermove", "pointerup", "pointercancel"], (tf => {
              fE(II, tf, ff, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const ff = this._copiedTextHandler = ff => {
              ff = ff || (null == Ht ? void 0 : Ht.event);
              try {
                this._captureEvent(ff, ID)
              } catch (ff) {
                bD.error("Failed to capture clipboard event", ff)
              }
            };
            fE(II, "copy", ff, {
              capture: !0
            }), fE(II, "cut", ff, {
              capture: !0
            }), fE(II, "paste", ff, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == Ht || Ht.removeEventListener("blur", this._domEventHandler), xn(["pointerdown", "pointermove", "pointerup", "pointercancel"], (ff => {
            null == II || II.removeEventListener(ff, this._domEventHandler, !0)
          })), null == II || II.removeEventListener("submit", this._domEventHandler, !0), null == II || II.removeEventListener("change", this._domEventHandler, !0), null == II || II.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == II || II.removeEventListener("copy", this._copiedTextHandler, !0), null == II || II.removeEventListener("cut", this._copiedTextHandler, !0), null == II || II.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(ff) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !ff.ok) return void this.startIfEnabled();
          const tf = ff.config;
          tf.elementsChainAsString && (this._elementsChainAsString = tf.elementsChainAsString);
          const If = tf.autocapture_opt_out;
          var bf;
          jI(If) && (null === (bf = this._client) || void 0 === bf || bf.kv.set("$autocapture_disabled_server_side", If), this._isDisabledServerSide = If), this.startIfEnabled()
        }
        setElementSelectors(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          ff.size ? this._elementSelectorsByOwner.set(tf, new Set(ff)) : this._elementSelectorsByOwner.delete(tf);
          const If = new Set;
          this._elementSelectorsByOwner.forEach((ff => {
            ff.forEach((ff => If.add(ff)))
          })), this._elementSelectors = If
        }
        getElementSelectors(ff, tf) {
          var If;
          const bf = [];
          return null === (If = this._elementSelectors) || void 0 === If || If.forEach((If => {
            const ef = null == II ? void 0 : II.querySelectorAll(If);
            null == ef || ef.forEach((ef => {
              ff !== ef && tf !== ef || XI(bf, If) || bf.push(If)
            }))
          })), bf
        }
        get isEnabled() {
          var ff, tf;
          if (this._disposed) return !1;
          const If = null === (ff = this._client) || void 0 === ff ? void 0 : ff.kv.get(Rf),
            bf = this._isDisabledServerSide,
            ef = this._refreshConfig();
          if (!ef.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const Lf = ef.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (YI(bf) && !jI(If) && !Lf) return !1;
          const nf = null !== (tf = this._isDisabledServerSide) && void 0 !== tf ? tf : !!If;
          return !!ef.enabled && !nf
        }
        _captureEvent(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            If = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let bf = If || ZE(ff);
          PE(bf) && (bf = bf.parentNode || null);
          const ef = this._compileUrlPatterns();
          var Lf;
          "$autocapture" === tf && "click" === ff.type && ff instanceof MouseEvent && ef.rageclick && (null === (Lf = this.rageclicks) || void 0 === Lf ? void 0 : Lf.isRageClick(ff.clientX, ff.clientY, ff.timeStamp || (new Date).getTime())) && na(bf, ef.rageclick) && this._captureEvent(ff, "$rageclick", If);
          const nf = tf === ID,
            Ef = nf ? re(re({}, ef), {}, {
              dom_event_allowlist: void 0
            }) : ef;
          if (bf && function(ff, tf, If, bf, ef, Lf) {
              var nf;
              if (!Ht || Ea(ff)) return !1;
              if ((null == If ? void 0 : If.url_allowlist) && !hE(If.url_allowlist, Lf)) return !1;
              if ((null == If ? void 0 : If.url_ignorelist) && hE(If.url_ignorelist, Lf)) return !1;
              if (null == If ? void 0 : If.dom_event_allowlist) {
                const ff = If.dom_event_allowlist;
                if (ff && !ff.some((ff => tf.type === ff))) return !1
              }
              const {
                parentIsUsefulElement: Ef,
                targetElementList: af
              } = aa(ff, bf);
              if (! function(ff, tf) {
                  const If = null == tf ? void 0 : tf.element_allowlist;
                  if (lI(If)) return !0;
                  for (const bf of ff)
                    if (If.some((ff => bf.tagName.toLowerCase() === ff))) return !0;
                  return !1
                }(af, If)) return !1;
              if (!ME(af, null == If ? void 0 : If.css_selector_allowlist)) return !1;
              if (ME(af, null !== (nf = null == If ? void 0 : If.css_selector_ignorelist) && void 0 !== nf ? nf : qE)) return !1;
              try {
                const If = Ht.getComputedStyle(ff);
                if (If && "pointer" === If.getPropertyValue("cursor") && "click" === tf.type) return !0
              } catch (ff) {}
              const df = ff.tagName.toLowerCase();
              switch (df) {
                case "html":
                  return !1;
                case "form":
                  return (ef || ["submit"]).indexOf(tf.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (ef || ["change", "click"]).indexOf(tf.type) >= 0;
                default:
                  return Ef ? (ef || ["click"]).indexOf(tf.type) >= 0 : (ef || ["click"]).indexOf(tf.type) >= 0 && (xE.indexOf(df) > -1 || "true" === ff.getAttribute("contenteditable"))
              }
            }(bf, ff, Ef, nf, nf ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: ef.getCurrentUrl
              }
            })) {
            var af;
            const {
              props: If,
              explicitNoCapture: Lf,
              target: nf
            } = function(ff, tf) {
              let {
                e: If,
                maskAllElementAttributes: bf,
                maskAllText: ef,
                elementAttributeIgnoreList: Lf,
                elementsChainAsString: nf,
                disableCaptureUrlHashes: Ef
              } = tf;
              var af, df;
              if (!jE(ff)) return {
                props: {}
              };
              const sf = [ff],
                Df = new Set([ff]);
              let zf = ff;
              for (; zf.parentNode && !RE(zf, "body") && 1e3 > sf.length;)
                if (yE(zf.parentNode)) {
                  const ff = zf.parentNode.host;
                  if (Df.has(ff)) break;
                  Df.add(ff), sf.push(ff), zf = ff
                } else {
                  if (!jE(zf.parentNode)) break;
                  if (Df.has(zf.parentNode)) break;
                  Df.add(zf.parentNode), sf.push(zf.parentNode), zf = zf.parentNode
                } const uf = "click" === If.type && "http://www.w3.org/2000/svg" === ff.namespaceURI ? sf.findIndex((ff => RE(ff, "button") || RE(ff, "a"))) : -1;
              uf > 0 && (ef = ef || sf.slice(0, uf + 1).some((ff => !da(ff) || ca(ff))));
              const Xf = [],
                of = {};
              let Cf, wf = !1,
                Uf = !1;
              if (xn(sf, (ff => {
                  const tf = da(ff);
                  if (RE(ff, "a") && !bf && !(null == Lf ? void 0 : Lf.includes("href"))) {
                    const If = ff.getAttribute("href");
                    wf = !!(tf && If && wa(If)) && (Ef ? ze(If) : If)
                  }
                  XI(vE(ff), "ph-no-capture") && (Uf = !0), Xf.push(function(ff, tf, If, bf) {
                    let ef = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const Lf = ff.tagName.toLowerCase(),
                      nf = {
                        tag_name: Lf
                      };
                    xE.indexOf(Lf) > -1 && !If && (nf.$el_text = "a" === Lf.toLowerCase() || "button" === Lf.toLowerCase() ? eD(1024, Ua(ff)) : eD(1024, GE(ff)));
                    const Ef = vE(ff);
                    tf || (null == bf ? void 0 : bf.includes("class")) || 0 >= Ef.length || (nf.classes = Ef.filter((function(ff) {
                      return "" !== ff
                    }))), xn(ff.attributes, (function(If) {
                      var Lf;
                      if ((!ca(ff) || -1 !== ["name", "id", "class", "aria-label"].indexOf(If.name)) && !(null == bf ? void 0 : bf.includes(If.name)) && !tf && wa(If.value) && (!BI(Lf = If.name) || "_ngcontent" !== Lf.substring(0, 10) && "_nghost" !== Lf.substring(0, 7))) {
                        let ff = If.value;
                        "class" === If.name && (ff = mE(ff).join(" ")), nf["attr__" + If.name] = eD(1024, "href" === If.name && ef ? ze(ff) : ff)
                      }
                    }));
                    let af = 1,
                      df = 1,
                      sf = ff;
                    for (; sf = LD(sf);) af++, sf.tagName === ff.tagName && df++;
                    return nf.nth_child = af, nf.nth_of_type = df, nf
                  }(ff, bf, ef, Lf, Ef)), xn(function(ff) {
                    if (!da(ff)) return {};
                    const tf = {};
                    return xn(ff.attributes, (function(ff) {
                      if (ff.name && 0 === ff.name.indexOf("data-ph-capture-attribute")) {
                        const If = ff.name.replace("data-ph-capture-attribute-", ""),
                          bf = ff.value;
                        If && bf && wa(bf) && (tf[If] = bf)
                      }
                    })), tf
                  }(ff), ((ff, tf) => {
                    ({}).hasOwnProperty.call(of, tf) || (of [tf] = ff)
                  }))
                })), Uf) return {
                props: {},
                explicitNoCapture: Uf
              };
              if (uf > 0 && (ff = sf[uf], Xf.splice(0, uf)), ef || (Xf[0].$el_text = RE(ff, "a") || RE(ff, "button") ? Ua(ff) : GE(ff)), wf) {
                var Jf, rf;
                Xf[0].attr__href = wf;
                const ff = null === (Jf = Za(wf)) || void 0 === Jf ? void 0 : Jf.host,
                  tf = null == Ht || null === (rf = Ht.location) || void 0 === rf ? void 0 : rf.host;
                ff && tf && ff !== tf && (Cf = wf)
              }
              return {
                props: Mn((Of = If.type, {
                  $event_type: Of,
                  $ce_version: 1
                }), nf ? {} : {
                  $elements: Xf
                }, {
                  $elements_chain: (Tf = Xf, TI(Tf) ? function(ff) {
                    return ff.map((ff => {
                      var tf, If;
                      let bf = "";
                      if (ff.tag_name && (bf += ff.tag_name), ff.attr_class) {
                        ff.attr_class.sort();
                        for (const tf of ff.attr_class) bf += `.${tf.replace(/"/g,"")}`
                      }
                      const ef = re(re(re(re({}, ff.text ? {
                          text: ff.text
                        } : {}), {}, {
                          "nth-child": null !== (tf = ff.nth_child) && void 0 !== tf ? tf : 0,
                          "nth-of-type": null !== (If = ff.nth_of_type) && void 0 !== If ? If : 0
                        }, ff.href ? {
                          href: ff.href
                        } : {}), ff.attr_id ? {
                          attr_id: ff.attr_id
                        } : {}), ff.attributes),
                        Lf = {};
                      return Wn(ef).sort(((ff, tf) => {
                        let [If] = ff, [bf] = tf;
                        return function(ff, tf) {
                          return tf > ff ? -1 : ff > tf ? 1 : 0
                        }(If, bf)
                      })).forEach((ff => {
                        let [tf, If] = ff;
                        return Lf[ra(tf.toString())] = ra(If.toString())
                      })), bf += ":", bf += Wn(Lf).map((ff => {
                        let [tf, If] = ff;
                        return `${tf}="${If}"`
                      })).join(""), bf
                    })).join(";")
                  }(function(ff) {
                    return ff.map((ff => {
                      var tf, If;
                      const bf = {
                        text: null === (tf = ff.$el_text) || void 0 === tf ? void 0 : tf.slice(0, 400),
                        tag_name: ff.tag_name,
                        href: null === (If = ff.attr__href) || void 0 === If ? void 0 : If.slice(0, 2048),
                        attr_class: Ta(ff),
                        attr_id: ff.attr__id,
                        nth_child: ff.nth_child,
                        nth_of_type: ff.nth_of_type,
                        attributes: {}
                      };
                      return Wn(ff).filter((ff => {
                        let [tf] = ff;
                        return 0 === tf.indexOf("attr__")
                      })).forEach((ff => {
                        let [tf, If] = ff;
                        return bf.attributes[tf] = If
                      })), bf
                    }))
                  }(Tf)) : "")
                }, (null === (af = Xf[0]) || void 0 === af ? void 0 : af.$el_text) ? {
                  $el_text: null === (df = Xf[0]) || void 0 === df ? void 0 : df.$el_text
                } : {}, Cf && "click" === If.type ? {
                  $external_click_url: Cf
                } : {}, of),
                target: ff
              };
              var Tf, Of
            }(bf, {
              e: ff,
              maskAllElementAttributes: ef.maskAllElementAttributes,
              maskAllText: ef.maskAllText,
              elementAttributeIgnoreList: ef.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: ef.disableCaptureUrlHashes
            });
            if (Lf) return !1;
            const Ef = this.getElementSelectors(bf, nf);
            if (Ef && Ef.length > 0 && (If.$element_selectors = Ef), tf === ID) {
              const tf = ff.type || "clipboard";
              if ("paste" !== tf) {
                var df, sf;
                const ff = null == Ht || null === (df = Ht.getSelection()) || void 0 === df ? void 0 : df.toString(),
                  tf = NE(ff);
                if (!tf) return !1;
                If.$selected_content = tf, If.$clipboard_text_length = null !== (sf = null == ff ? void 0 : ff.length) && void 0 !== sf ? sf : 0
              }
              If.$copy_type = tf
            }
            return null === (af = this._client) || void 0 === af || af.capture(tf, If), !0
          }
        }
        isBrowserSupported() {
          return OI(null == II ? void 0 : II.querySelectorAll)
        }
      },
      ED = class {
        constructor(ff) {
          this._instance = ff
        }
        refresh(ff) {
          const tf = this._instance.config,
            If = kI(tf.autocapture) ? tf.autocapture : void 0;
          ff.enabled = !!tf.autocapture, ff.rageclick = tf.rageclick, ff.maskAllElementAttributes = tf.mask_all_element_attributes, ff.maskAllText = tf.mask_all_text, ff.disableCaptureUrlHashes = tf.disable_capture_url_hashes, ff.getCurrentUrl = tf.get_current_url, ff.remoteRequestsDisabled = this._instance._shouldDisableFlags(), ff.url_allowlist = null == If ? void 0 : If.url_allowlist, ff.url_ignorelist = null == If ? void 0 : If.url_ignorelist, ff.dom_event_allowlist = null == If ? void 0 : If.dom_event_allowlist, ff.element_allowlist = null == If ? void 0 : If.element_allowlist, ff.css_selector_allowlist = null == If ? void 0 : If.css_selector_allowlist, ff.css_selector_ignorelist = null == If ? void 0 : If.css_selector_ignorelist, ff.element_attribute_ignorelist = null == If ? void 0 : If.element_attribute_ignorelist, ff.capture_copied_text = null == If ? void 0 : If.capture_copied_text
        }
      };
    const aD = Gn("[ExceptionAutocapture]"),
      dD = () => {},
      cD = ff => {
        var tf;
        if (OI(ff)) return null !== (tf = ff.__posthog_layer__) && void 0 !== tf ? tf : ff.__rrweb_layer__
      };

    function sD(ff, tf, If) {
      try {
        if (!(tf in ff)) return dD;
        const bf = {
            next: ff[tf]
          },
          ef = If((function() {
            for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
            return bf.next.apply(this, tf)
          }));
        return OI(ef) && (ef.prototype = ef.prototype || {}, Object.defineProperties(ef, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: bf
          }
        })), ff[tf] = ef, () => {
          if (ff[tf] === ef) return void(ff[tf] = bf.next);
          let If = ff[tf],
            Lf = cD(If);
          for (; Lf;) {
            if (Lf.next === ef) return void(Lf.next = bf.next);
            If = Lf.next, Lf = cD(If)
          }
        }
      } catch (ff) {
        return dD
      }
    }
    const DD = Gn("[TracingHeaders]"),
      zD = Gn("[Web Vitals]"),
      uD = 9e5,
      XD = ["CLS", "FCP", "INP", "LCP"],
      oD = ["INP", "LCP"],
      CD = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      wD = "disabled",
      UD = "lazy_loading",
      JD = Gn("[SessionRecording]"),
      rD = [Vt, jt, Rt, Pt, yt, mt, ht, vt, Nt],
      TD = Gn("[Heatmaps]");

    function OD(ff) {
      return kI(ff) && "clientX" in ff && "clientY" in ff && SI(ff.clientX) && SI(ff.clientY)
    }
    const kD = Gn("[Product Tours]"),
      KD = ff => {
        var tf;
        return !ff.config.disable_product_tours && !!(null === (tf = ff.persistence) || void 0 === tf ? void 0 : tf.get_property(Gf))
      },
      lD = ["$set_once", "$set"],
      BD = Gn("[SiteApps]"),
      QD = "Error while initializing PostHog app with config id ",
      YD = (ff, tf) => (null == ff ? void 0 : ff.then) ? ff.then(tf) : tf(ff),
      AD = "SDK is not enabled or survey functionality is not yet loaded",
      SD = "Disabled. Not loading surveys.";
    var VD = class {
      constructor(ff, tf) {
        this._configSource = ff, this._initialClientState = tf, this.name = Qs, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = ff => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!ff.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), Cs.warn("Remote config unavailable. Not loading surveys.");
          const tf = ff.config.surveys;
          if (AI(tf)) return Cs.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = jI(tf) ? tf : tf.length > 0, Cs.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = ff => {
          this._activeMatchingSurveyCallbacks.slice().forEach((tf => this._notifyActiveMatchingSurveyCallback(tf, ff)))
        }
      }
      setup(ff) {
        if (!this._disposed) return this._initializingClient = ff, YD(ff.kv.initialize(), (() => {
          if (this._initializingClient !== ff || this._disposed) return;
          this._initializingClient = void 0, this._client = ff;
          const tf = ff.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? tf.dispose() : (this._remoteConfigSubscription = tf, this.loadIfEnabled())
        }))
      }
      dispose() {
        var ff, tf, If, bf, ef;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (ff = this._remoteConfigSubscription) || void 0 === ff || ff.dispose(), this._remoteConfigSubscription = void 0, null === (tf = this._surveyEventReceiver) || void 0 === tf || tf.dispose(), this._surveyEventReceiver = null, null === (If = this._surveyManager) || void 0 === If || null === (bf = If.dispose) || void 0 === bf || bf.call(If), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((ff => {
          ff.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (ef = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === ef || ef.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((ff => clearTimeout(ff))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var ff, tf;
        null === (ff = this._surveyManager) || void 0 === ff || null === (tf = ff.clearInMemoryInProgressSurveyState) || void 0 === tf || tf.call(ff);
        try {
          var If;
          null === (If = this._surveyEventReceiver) || void 0 === If || If.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const ff = [];
          for (let tf = 0; tf < localStorage.length; tf++) {
            const If = localStorage.key(tf);
            ((null == If ? void 0 : If.startsWith("seenSurvey_")) || (null == If ? void 0 : If.startsWith("inProgressSurvey_"))) && ff.push(If)
          }
          ff.forEach((ff => localStorage.removeItem(ff)))
        } catch (ff) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const ff = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void Cs.info("Already initializing surveys, skipping...");
        if (ff.disableSurveys) return void Cs.info(SD);
        if (ff.cookielessMode && this._configSource.isOptedOut()) return void Cs.info("Not loading surveys in cookieless mode without consent.");
        const tf = this._configSource.getExtensions();
        if (!tf) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (lI(this._isSurveysEnabled) && !ff.advancedEnableSurveys) return;
        const If = this._isSurveysEnabled || ff.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const ff = tf.generateSurveys;
          if (ff) return this._completeSurveyInitialization(ff, If), void(this._isInitializingSurveys = !1);
          const bf = tf.loadExternalDependency;
          if (!bf) return this._handleSurveyLoadError(Zt), void(this._isInitializingSurveys = !1);
          bf((ff => {
            try {
              if (this._disposed) return;
              const tf = this._configSource.getExtensions();
              ff || !(null == tf ? void 0 : tf.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", ff) : this._completeSurveyInitialization(tf.generateSurveys, If)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (ff) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", ff), ff
        }
      }
      _completeSurveyInitialization(ff, tf) {
        var If, bf;
        if (this._disposed) return;
        this._surveyManager = ff(tf), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const ef = null === (If = null !== (bf = this._client) && void 0 !== bf ? bf : this._initialClientState) || void 0 === If ? void 0 : If.kv.get(dt);
        ef && this._registerEventOrActionBasedSurveys(ef), Cs.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(ff, tf) {
        this._surveyInitializationFailed = !0, Cs.error(ff, tf), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: ff
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: ff
        })
      }
      onSurveysLoaded(ff) {
        return this._surveyCallbacks.push(ff), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((tf => tf !== ff))
        }
      }
      getSurveys(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var If;
        const bf = null !== (If = this._client) && void 0 !== If ? If : this._initialClientState;
        if (!bf || this._disposed) return;
        if (this._config.disableSurveys) return Cs.info(SD), ff([]);
        const ef = bf.kv.get(dt);
        if (ef && !tf) return ff(ef, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((tf => {
          let {
            surveys: If,
            context: bf
          } = tf;
          this._disposed || ff(If, bf)
        })).catch((ff => Cs.error("Error in survey callback", ff)));
        const Lf = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: bf.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((ff => {
          try {
            return this._handleSurveyResponse(bf, ff)
          } catch (ff) {
            return Cs.error("Error processing surveys response", ff), this._handleSurveyResponse(bf, {
              statusCode: 0,
              error: ff
            })
          }
        }), (ff => this._handleSurveyResponse(bf, {
          statusCode: 0,
          error: ff
        })));
        this._getSurveysInFlightPromise = Lf;
        const nf = () => {
          this._getSurveysInFlightPromise === Lf && (this._getSurveysInFlightPromise = null)
        };
        Lf.then((tf => {
          nf(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(tf.context), ff(tf.surveys, tf.context))
        }), nf).catch((ff => Cs.error("Error in survey callback", ff)))
      }
      _sendSurveysRequest(ff, tf) {
        const If = this._client;
        return If ? If.sendRequest(ff, tf) : new Promise((ff => ff({
          statusCode: 0,
          error: new Error(AD)
        })))
      }
      _handleSurveyResponse(ff, tf) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: AD
          }
        };
        const If = tf.statusCode;
        if (200 !== If || !tf.json) {
          const ff = `Surveys API could not be loaded, status: ${If}`;
          return 0 !== If ? Cs.error(ff) : tf.error || Cs.warn(ff), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: ff
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const bf = tf.json.surveys || [];
        return ff.kv.set({
          [dt]: bf,
          [ct]: Date.now()
        }), this._registerEventOrActionBasedSurveys(bf), {
          surveys: bf,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(ff) {
        var tf;
        const If = ff.filter((ff => function(ff) {
          return !(!ff.start_date || ff.end_date)
        }(ff) && (ns(ff) || function(ff) {
          var tf;
          return !!(null === (tf = ff.conditions) || void 0 === tf || null === (tf = tf.actions) || void 0 === tf || null === (tf = tf.values) || void 0 === tf ? void 0 : tf.length)
        }(ff))));
        null === (tf = this._surveyEventReceiver) || void 0 === tf || tf.replace(If)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var ff, tf;
        const If = null === (ff = null !== (tf = this._client) && void 0 !== tf ? tf : this._initialClientState) || void 0 === ff ? void 0 : ff.kv.get(ct);
        return SI(If) && Date.now() - If > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return SI(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(ff, tf) {
        var If;
        const bf = {
          id: ff,
          current_iteration: null !== (If = null == tf ? void 0 : tf.iteration) && void 0 !== If ? If : null
        };
        ws(bf);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (ff) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(ff) {
        for (const tf of this._surveyCallbacks) try {
          if (!ff.isLoaded) return tf([], ff);
          this.getSurveys(tf)
        } catch (ff) {
          Cs.error("Error in survey callback", ff)
        }
      }
      getActiveMatchingSurveys(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!AI(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(ff, tf);
        Cs.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(ff) {
        var tf, If;
        if (this._disposed) return () => {};
        const bf = {
          callback: ff,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(bf), this._startActiveMatchingSurveyConditions();
        const ef = null === (tf = null !== (If = this._client) && void 0 !== If ? If : this._initialClientState) || void 0 === tf ? void 0 : tf.kv.get(dt);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !ef && !AI(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(bf, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(bf), () => {
          var ff;
          bf.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((ff => ff !== bf)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (ff = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === ff || ff.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var ff, tf, If;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (ff = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== ff || (this._activeMatchingSurveyConditionsUnsubscribe = null === (tf = (If = this._configSource).onMatchingConditionsChanged) || void 0 === tf ? void 0 : tf.call(If, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(ff, tf) {
        if (this._disposed || !ff.active) return;
        const If = ++ff.revision,
          bf = bf => {
            if (!this._disposed && ff.active && If === ff.revision) try {
              const If = null != tf ? tf : {
                  isLoaded: !0
                },
                ef = JSON.stringify([bf, If]);
              if (ef === ff.lastResult) return;
              ff.lastResult = ef, ff.callback(bf, If)
            } catch (ff) {
              Cs.error("Error in active matching surveys callback", ff)
            }
          };
        try {
          tf && !tf.isLoaded ? bf([]) : this.getActiveMatchingSurveys(bf)
        } catch (ff) {
          Cs.error("Error in active matching surveys callback", ff)
        }
      }
      _getSurveyById(ff) {
        let tf = null;
        return this.getSurveys((If => {
          var bf;
          tf = null !== (bf = If.find((tf => tf.id === ff))) && void 0 !== bf ? bf : null
        })), tf
      }
      _checkSurveyEligibility(ff) {
        if (AI(this._surveyManager)) return {
          eligible: !1,
          reason: AD
        };
        const tf = "string" == typeof ff ? this._getSurveyById(ff) : ff;
        return tf ? this._surveyManager.checkSurveyEligibility(tf) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(ff) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (AI(this._surveyManager)) return {
          eligible: !1,
          reason: AD
        };
        const tf = "string" == typeof ff ? this._getSurveyById(ff) : ff;
        return tf ? this._surveyManager.checkSurveyRenderability(tf) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(ff) {
        if (AI(this._surveyManager)) return Cs.warn("init was not called"), {
          visible: !1,
          disabledReason: AD
        };
        const tf = this._checkSurveyRenderability(ff);
        return {
          visible: tf.eligible,
          disabledReason: tf.reason
        }
      }
      canRenderSurveyAsync(ff, tf) {
        return AI(this._surveyManager) ? (Cs.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: AD
        })) : new Promise((If => {
          this.getSurveys((tf => {
            var bf;
            const ef = null !== (bf = tf.find((tf => tf.id === ff))) && void 0 !== bf ? bf : null;
            if (ef) {
              const ff = this._checkSurveyRenderability(ef);
              If({
                visible: ff.eligible,
                disabledReason: ff.reason
              })
            } else If({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), tf)
        }))
      }
      renderSurvey(ff, tf, If) {
        var bf;
        if (!this._configSource.isCapturing()) return;
        if (AI(this._surveyManager)) return void Cs.warn("init was not called");
        const ef = "string" == typeof ff ? this._getSurveyById(ff) : ff;
        if (!(null == ef ? void 0 : ef.id)) return void Cs.warn("Survey not found");
        if (!Us.includes(ef.type)) return void Cs.warn(`Surveys of type ${ef.type} cannot be rendered in the app`);
        const Lf = null == II ? void 0 : II.querySelector(tf);
        if (Lf) {
          if (null === (bf = ef.appearance) || void 0 === bf ? void 0 : bf.surveyPopupDelaySeconds) {
            Cs.info(`Rendering survey ${ef.id} with delay of ${ef.appearance.surveyPopupDelaySeconds} seconds`);
            const ff = setTimeout((() => {
              var tf, bf;
              this._renderTimeouts.delete(ff), !this._disposed && this._configSource.isCapturing() && (Cs.info(`Rendering survey ${ef.id} with delay of ${null===(tf=ef.appearance)||void 0===tf?void 0:tf.surveyPopupDelaySeconds} seconds`), null === (bf = this._surveyManager) || void 0 === bf || bf.renderSurvey(ef, Lf, If), Cs.info(`Survey ${ef.id} rendered`))
            }), 1e3 * ef.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(ff)
          }
          this._surveyManager.renderSurvey(ef, Lf, If)
        } else Cs.warn("Survey element not found")
      }
      displaySurvey(ff, tf) {
        var If;
        if (!this._configSource.isCapturing()) return;
        if (AI(this._surveyManager)) return void Cs.warn("init was not called");
        const bf = this._getSurveyById(ff);
        if (!bf) return void Cs.warn("Survey not found");
        let ef = bf;
        if ((null === (If = bf.appearance) || void 0 === If ? void 0 : If.surveyPopupDelaySeconds) && tf.ignoreDelay && (ef = re(re({}, bf), {}, {
            appearance: re(re({}, bf.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), tf.displayType !== Rd && tf.initialResponses && Cs.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === tf.ignoreConditions) {
          const ff = this._checkSurveyEligibility(bf);
          if (!ff.eligible) return void Cs.warn("Survey is not eligible to be displayed: ", ff.reason)
        }
        tf.displayType !== Pd ? this._surveyManager.handlePopoverSurvey(ef, tf) : this.renderSurvey(ef, tf.selector, tf.properties)
      }
      cancelPendingSurvey(ff) {
        AI(this._surveyManager) ? Cs.warn("init was not called") : this._surveyManager.cancelSurvey(ff)
      }
      handlePageUnload() {
        var ff, tf;
        null === (ff = this._surveyManager) || void 0 === ff || null === (tf = ff.handlePageUnload) || void 0 === tf || tf.call(ff)
      }
    };

    function jD(ff, tf, If) {
      if (AI(ff)) return !1;
      switch (If) {
        case "exact":
          return ff === tf;
        case "contains": {
          const If = tf.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(If, "i").test(ff)
        }
        case "regex":
          try {
            return new RegExp(tf).test(ff)
          } catch (ff) {
            return !1
          }
        default:
          return !1
      }
    }
    var RD = class {
        constructor(ff) {
          this._instance = ff, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new Hc, this._checkStep = (ff, tf) => this._checkStepEvent(ff, tf) && this._checkStepUrl(ff, tf) && this._checkStepElement(ff, tf) && this._checkStepProperties(ff, tf), this._checkStepEvent = (ff, tf) => !(null == tf ? void 0 : tf.event) || (null == ff ? void 0 : ff.event) === (null == tf ? void 0 : tf.event)
        }
        init() {
          var ff, tf;
          lI(null === (ff = this._instance) || void 0 === ff ? void 0 : ff._addCaptureHook) || (this._captureHookUnsubscribe = null === (tf = this._instance) || void 0 === tf ? void 0 : tf._addCaptureHook(((ff, tf) => {
            this.on(ff, tf)
          })))
        }
        dispose() {
          var ff, tf;
          null === (ff = this._captureHookUnsubscribe) || void 0 === ff || ff.call(this), this._captureHookUnsubscribe = void 0, null === (tf = this._instance) || void 0 === tf || null === (tf = tf.autocapture) || void 0 === tf || tf.setElementSelectors(new Set, this), this._debugEventEmitter = new Hc
        }
        register(ff) {
          var tf, If;
          if (!lI(null === (tf = this._instance) || void 0 === tf ? void 0 : tf._addCaptureHook) && (ff.forEach((ff => {
              var tf;
              this._actionRegistry.add(ff), null === (tf = ff.steps) || void 0 === tf || tf.forEach((ff => {
                this._actionEvents.add((null == ff ? void 0 : ff.event) || "")
              }))
            })), null === (If = this._instance) || void 0 === If ? void 0 : If.autocapture)) {
            const ff = new Set;
            this._actionRegistry.forEach((tf => {
              var If;
              null === (If = tf.steps) || void 0 === If || If.forEach((tf => {
                (null == tf ? void 0 : tf.selector) && ff.add(tf.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(ff, this)
          }
        }
        replace(ff) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(ff)
        }
        on(ff, tf) {
          null != tf && 0 != ff.length && (this._actionEvents.has(ff) || this._actionEvents.has(tf.event)) && this._actionRegistry.forEach((ff => {
            this._checkAction(tf, ff) && this._debugEventEmitter.emit("actionCaptured", ff.name)
          }))
        }
        _addActionHook(ff) {
          this.onAction("actionCaptured", (tf => ff(tf)))
        }
        _checkAction(ff, tf) {
          if (null == (null == tf ? void 0 : tf.steps)) return !1;
          for (const If of tf.steps)
            if (this._checkStep(ff, If)) return !0;
          return !1
        }
        onAction(ff, tf) {
          return this._debugEventEmitter.on(ff, tf)
        }
        _checkStepUrl(ff, tf) {
          if (null == tf ? void 0 : tf.url) {
            var If;
            const bf = null == ff || null === (If = ff.properties) || void 0 === If ? void 0 : If.$current_url;
            if (!bf || "string" != typeof bf) return !1;
            if (!jD(bf, tf.url, tf.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(ff, tf) {
          return !!this._checkStepHref(ff, tf) && !!this._checkStepText(ff, tf) && !!this._checkStepSelector(ff, tf)
        }
        _checkStepHref(ff, tf) {
          var If;
          if (!(null == tf ? void 0 : tf.href)) return !0;
          const bf = this._getElementsList(ff);
          if (bf.length > 0) return bf.some((ff => jD(ff.href, tf.href, tf.href_matching || "exact")));
          const ef = (null == ff || null === (If = ff.properties) || void 0 === If ? void 0 : If.$elements_chain) || "";
          return !!ef && jD(function(ff) {
            const tf = ff.match(/(?::|")href="(.*?)"/);
            return tf ? tf[1] : ""
          }(ef), tf.href, tf.href_matching || "exact")
        }
        _checkStepText(ff, tf) {
          var If;
          if (!(null == tf ? void 0 : tf.text)) return !0;
          const bf = this._getElementsList(ff);
          if (bf.length > 0) return bf.some((ff => jD(ff.text, tf.text, tf.text_matching || "exact") || jD(ff.$el_text, tf.text, tf.text_matching || "exact")));
          const ef = (null == ff || null === (If = ff.properties) || void 0 === If ? void 0 : If.$elements_chain) || "";
          return !!ef && (Lf = function(ff) {
            const tf = [],
              If = /(?::|")text="(.*?)"/g;
            let bf;
            for (; !AI(bf = If.exec(ff));) tf.includes(bf[1]) || tf.push(bf[1]);
            return tf
          }(ef), nf = tf.text, Ef = tf.text_matching || "exact", Lf.some((ff => jD(ff, nf, Ef))));
          var Lf, nf, Ef
        }
        _checkStepSelector(ff, tf) {
          var If, bf;
          if (!(null == tf ? void 0 : tf.selector)) return !0;
          const ef = null == ff || null === (If = ff.properties) || void 0 === If ? void 0 : If.$element_selectors;
          if (null == ef ? void 0 : ef.includes(tf.selector)) return !0;
          const Lf = (null == ff || null === (bf = ff.properties) || void 0 === bf ? void 0 : bf.$elements_chain) || "";
          if (tf.selector_regex && Lf) try {
            return new RegExp(tf.selector_regex).test(Lf)
          } catch (ff) {
            return !1
          }
          return !1
        }
        _getElementsList(ff) {
          var tf;
          return null == (null == ff || null === (tf = ff.properties) || void 0 === tf ? void 0 : tf.$elements) ? [] : null == ff ? void 0 : ff.properties.$elements
        }
        _checkStepProperties(ff, tf) {
          return !(null == tf ? void 0 : tf.properties) || 0 === tf.properties.length || cs(tf.properties.reduce(((ff, tf) => {
            const If = TI(tf.value) ? tf.value.map(String) : null != tf.value ? [String(tf.value)] : [];
            return ff[tf.key] = {
              values: If,
              operator: tf.operator || "exact"
            }, ff
          }), {}), null == ff ? void 0 : ff.properties)
        }
      },
      PD = class {
        constructor(ff, tf) {
          var If, bf;
          this._pendingActivatedItems = [], this._instance = ff, this._onActivationChanged = tf, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (If = this._instance) || void 0 === If || null === (bf = If.onSessionId) || void 0 === bf ? void 0 : bf.call(If, (ff => this._onSessionIdChanged(ff)))
        }
        _shouldPersistArmedActivation(ff) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(ff) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(ff, tf) {
          return !!ff && cs(ff.propertyFilters, null == tf ? void 0 : tf.properties)
        }
        _buildEventToItemMap(ff, tf) {
          const If = new Map;
          return ff.forEach((ff => {
            var bf;
            null === (bf = ff.conditions) || void 0 === bf || null === (bf = bf[tf]) || void 0 === bf || null === (bf = bf.values) || void 0 === bf || bf.forEach((tf => {
              if (null == tf ? void 0 : tf.name) {
                const bf = If.get(tf.name) || [];
                bf.push(ff.id), If.set(tf.name, bf)
              }
            }))
          })), If
        }
        _getMatchingItems(ff, tf, If) {
          const bf = (If === Od ? this._eventToItems : this._cancelEventToItems).get(ff);
          let ef = [];
          return this._getItems((ff => {
            ef = ff.filter((ff => null == bf ? void 0 : bf.includes(ff.id)))
          })), ef.filter((bf => {
            var ef;
            const Lf = null === (ef = bf.conditions) || void 0 === ef || null === (ef = ef[If]) || void 0 === ef || null === (ef = ef.values) || void 0 === ef ? void 0 : ef.find((tf => tf.name === ff));
            return this._doesEventMatchFilter(Lf, tf)
          }))
        }
        register(ff) {
          this._register(ff, !1)
        }
        replace(ff) {
          this._register(ff, !0)
        }
        _register(ff, tf) {
          var If;
          lI(null === (If = this._instance) || void 0 === If ? void 0 : If._addCaptureHook) || (this._setupEventBasedItems(ff, tf), this._setupActionBasedItems(ff, tf))
        }
        _setupActionBasedItems(ff, tf) {
          const If = ff.filter((ff => {
            var tf;
            return null === (tf = ff.conditions) || void 0 === tf || null === (tf = tf.actions) || void 0 === tf || null === (tf = tf.values) || void 0 === tf ? void 0 : tf.length
          }));
          var bf;
          if (tf && this._actionToItems.clear(), 0 === If.length) return void(tf && (null === (bf = this._actionMatcher) || void 0 === bf || bf.replace([])));
          this._actionMatcher || (this._actionMatcher = new RD(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((ff => this.onAction(ff))));
          const ef = [];
          If.forEach((ff => {
            var tf;
            null === (tf = ff.conditions) || void 0 === tf || null === (tf = tf.actions) || void 0 === tf || tf.values.forEach((tf => {
              if (ef.push(tf), tf.name) {
                var If;
                const bf = null !== (If = this._actionToItems.get(tf.name)) && void 0 !== If ? If : [];
                bf.includes(ff.id) || bf.push(ff.id), this._actionToItems.set(tf.name, bf)
              }
            }))
          })), tf ? this._actionMatcher.replace(ef) : this._actionMatcher.register(ef)
        }
        _mergeItemMaps(ff, tf) {
          tf.forEach(((tf, If) => {
            var bf;
            const ef = null !== (bf = ff.get(If)) && void 0 !== bf ? bf : [];
            tf.forEach((ff => {
              ef.includes(ff) || ef.push(ff)
            })), ff.set(If, ef)
          }))
        }
        _setupEventBasedItems(ff, tf) {
          var If, bf;
          const ef = ff.filter((ff => {
              var tf, If;
              return (null === (tf = ff.conditions) || void 0 === tf ? void 0 : tf.events) && (null === (If = ff.conditions) || void 0 === If || null === (If = If.events) || void 0 === If || null === (If = If.values) || void 0 === If ? void 0 : If.length) > 0
            })),
            Lf = ff.filter((ff => {
              var tf, If;
              return (null === (tf = ff.conditions) || void 0 === tf ? void 0 : tf.cancelEvents) && (null === (If = ff.conditions) || void 0 === If || null === (If = If.cancelEvents) || void 0 === If || null === (If = If.values) || void 0 === If ? void 0 : If.length) > 0
            })),
            nf = this._buildEventToItemMap(ff, Od),
            Ef = this._buildEventToItemMap(ff, kd);
          tf ? (this._eventToItems = nf, this._cancelEventToItems = Ef) : (this._mergeItemMaps(this._eventToItems, nf), this._mergeItemMaps(this._cancelEventToItems, Ef)), (0 !== ef.length || 0 !== Lf.length || ff.some((ff => {
            var tf;
            return null === (tf = ff.conditions) || void 0 === tf || null === (tf = tf.actions) || void 0 === tf || null === (tf = tf.values) || void 0 === tf ? void 0 : tf.length
          }))) && (null !== (If = this._captureHookUnsubscribe) && void 0 !== If || (this._captureHookUnsubscribe = null === (bf = this._instance) || void 0 === bf ? void 0 : bf._addCaptureHook(((ff, tf) => {
            this.onEvent(ff, tf)
          }))))
        }
        onEvent(ff, tf) {
          var If, bf;
          const ef = this._getLogger(),
            Lf = (null == tf || null === (If = tf.properties) || void 0 === If ? void 0 : If.$survey_id) || (null == tf || null === (bf = tf.properties) || void 0 === bf ? void 0 : bf.$product_tour_id);
          if (Lf && this.getActivatedIds().includes(Lf)) {
            const If = this._activationOutcome(ff, Lf, tf);
            if ("consume" === If) return ef.info("event consumed activated item, removing it", {
              event: ff,
              itemId: Lf
            }), void this._deactivateItems([Lf]);
            if ("persist" === If) return ef.info("shown item promoted to persisted activation", {
              event: ff,
              itemId: Lf
            }), this._persistActivation(Lf), void this._clearActivationTimestamps([Lf])
          }
          if (this._cancelEventToItems.has(ff)) {
            const If = this._getMatchingItems(ff, tf, kd);
            If.length > 0 && (ef.info("cancel event matched, cancelling items", {
              event: ff,
              itemsToCancel: If.map((ff => ff.id))
            }), this._deactivateItems(If.map((ff => ff.id))), If.forEach((ff => this._cancelPendingItem(ff.id))))
          }
          if (!this._eventToItems.has(ff)) return;
          ef.info("event name matched", {
            event: ff,
            eventPayload: tf,
            items: this._eventToItems.get(ff)
          });
          const nf = this._getMatchingItems(ff, tf, Od);
          this._activateItems(nf.map((ff => ff.id)))
        }
        onAction(ff) {
          this._actionToItems.has(ff) && this._activateItems(this._actionToItems.get(ff) || [])
        }
        _activateItems(ff) {
          var tf, If;
          if (0 === ff.length) return;
          const bf = !!(null === (tf = this._instance) || void 0 === tf || null === (If = tf.get_session_id) || void 0 === If ? void 0 : If.call(tf)),
            ef = [];
          for (const Lf of ff) bf && this._shouldPersistArmedActivation(Lf) ? this._persistActivation(Lf) && this._recordActivationTimestamp(Lf) : ef.push(Lf);
          ef.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...ef])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(ff) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((tf => tf !== ff));
          const tf = this._getPersistedActivatedIds();
          return !tf.includes(ff) && (this._setActivatedItems([...tf, ff]), this._stampActivationSession(), !0)
        }
        _deactivateItems(ff) {
          const tf = new Set(ff);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((ff => !tf.has(ff)));
          const If = this._getRawPersistedActivatedIds(),
            bf = If.filter((ff => !tf.has(ff)));
          bf.length !== If.length && (this._setActivatedItems(bf), 0 === bf.length && this._clearActivationSession()), this._clearActivationTimestamps(ff), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var ff;
            null === (ff = this._onActivationChanged) || void 0 === ff || ff.call(this)
          } catch (ff) {
            this._getLogger().error("Error while handling activated items change", ff)
          }
        }
        _getRawActivationTimestamps() {
          var ff;
          const tf = this._getActivationTimestampsKey();
          if (!tf) return {};
          const If = null === (ff = this._instance) || void 0 === ff || null === (ff = ff.persistence) || void 0 === ff ? void 0 : ff.props[tf];
          return If && "object" == typeof If ? If : {}
        }
        _recordActivationTimestamp(ff) {
          if (!this._getActivationTimestampsKey()) return;
          const tf = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(re(re({}, tf), {}, {
            [ff]: Date.now()
          }))
        }
        _clearActivationTimestamps(ff) {
          if (!this._getActivationTimestampsKey()) return;
          const tf = this._getRawActivationTimestamps(),
            If = {};
          let bf = !1;
          for (const [ef, Lf] of Object.entries(tf)) ff.includes(ef) ? bf = !0 : If[ef] = Lf;
          bf && (KI(If) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(If))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(ff) {
          if (!this._getPersistedActivatedIds().includes(ff)) return;
          const tf = this._getRawActivationTimestamps()[ff];
          return SI(tf) ? tf : void 0
        }
        _getRawPersistedActivatedIds() {
          var ff;
          const tf = this._getActivatedKey();
          return (null === (ff = this._instance) || void 0 === ff || null === (ff = ff.persistence) || void 0 === ff ? void 0 : ff.props[tf]) || []
        }
        _getPersistedActivatedIds() {
          var ff, tf, If;
          const bf = this._getRawPersistedActivatedIds();
          if (0 === bf.length) return [];
          const ef = null === (ff = this._instance) || void 0 === ff || null === (ff = ff.persistence) || void 0 === ff ? void 0 : ff.props[this._getActivatedSessionKey()],
            Lf = null === (tf = this._instance) || void 0 === tf || null === (If = tf.get_session_id) || void 0 === If ? void 0 : If.call(tf);
          return Lf && ef === Lf ? bf : []
        }
        _stampActivationSession() {
          var ff, tf;
          const If = null === (ff = this._instance) || void 0 === ff || null === (tf = ff.get_session_id) || void 0 === tf ? void 0 : tf.call(ff);
          If && this._setActivatedSession(If)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(ff) {
          var tf;
          const If = null === (tf = this._instance) || void 0 === tf || null === (tf = tf.persistence) || void 0 === tf ? void 0 : tf.props[this._getActivatedSessionKey()];
          if (If && If !== ff) {
            const ff = this._getRawPersistedActivatedIds(),
              tf = this._getRawActivationTimestamps();
            ff.length > 0 && (this._setActivatedItems([]), ff.filter((ff => SI(tf[ff]))).forEach((ff => this._cancelPendingItem(ff)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), ff.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((ff => !this._isItemPermanentlyIneligible(ff)))
        }
        dispose() {
          var ff, tf, If;
          null === (ff = this._sessionIdUnsubscribe) || void 0 === ff || ff.call(this), this._sessionIdUnsubscribe = void 0, null === (tf = this._captureHookUnsubscribe) || void 0 === tf || tf.call(this), this._captureHookUnsubscribe = void 0, null === (If = this._actionMatcher) || void 0 === If || If.dispose(), this._actionMatcher = void 0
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
      yD = class extends PD {
        constructor(ff, tf) {
          super(ff, tf)
        }
        _getActivatedKey() {
          return st
        }
        _getActivatedSessionKey() {
          return Dt
        }
        _getActivationTimestampsKey() {
          return zt
        }
        _writeActivationTimestamps(ff) {
          var tf;
          null === (tf = this._instance) || void 0 === tf || null === (tf = tf.persistence) || void 0 === tf || tf.register({
            $surveys_activated_timestamps: ff
          })
        }
        _clearActivationTimestampsStore() {
          var ff;
          null === (ff = this._instance) || void 0 === ff || null === (ff = ff.persistence) || void 0 === ff || ff.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(ff) {
          var tf;
          let If;
          this._getItems((tf => {
            If = tf.find((tf => tf.id === ff))
          }));
          const bf = null == If || null === (tf = If.appearance) || void 0 === tf ? void 0 : tf.surveyPopupDelaySeconds;
          return SI(bf) && bf > 0
        }
        _getShownEventName() {
          return Qd
        }
        _getItems(ff) {
          var tf;
          null === (tf = this._instance) || void 0 === tf || tf.getSurveys(ff)
        }
        _cancelPendingItem(ff) {
          var tf;
          null === (tf = this._instance) || void 0 === tf || tf.cancelPendingSurvey(ff)
        }
        _getLogger() {
          return Cs
        }
        _setActivatedItems(ff) {
          var tf;
          null === (tf = this._instance) || void 0 === tf || null === (tf = tf.persistence) || void 0 === tf || tf.register({
            $surveys_activated: ff
          })
        }
        _setActivatedSession(ff) {
          var tf;
          null === (tf = this._instance) || void 0 === tf || null === (tf = tf.persistence) || void 0 === tf || tf.register({
            $surveys_activated_session: ff
          })
        }
        _clearActivatedSession() {
          var ff;
          null === (ff = this._instance) || void 0 === ff || null === (ff = ff.persistence) || void 0 === ff || ff.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(ff, tf, If) {
          var bf;
          if (ff === Ad && !1 === (null == If || null === (bf = If.properties) || void 0 === bf ? void 0 : bf.$survey_completed)) return "ignore";
          let ef;
          return this._getItems((ff => {
            ef = ff.find((ff => ff.id === tf))
          })), !ef || function(ff) {
            var tf;
            return ns(ff) && !!(null === (tf = ff.conditions) || void 0 === tf || null === (tf = tf.events) || void 0 === tf ? void 0 : tf.repeatedActivation) || "always" === ff.schedule
          }(ef) ? ff === Qd ? "consume" : "ignore" : ff === Qd ? "persist" : ff === Yd || ff === Ad ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      mD = class {
        constructor(ff) {
          this._instance = ff
        }
        initialize() {}
        get(ff) {
          if ("string" == typeof ff) return this._instance.get_property(ff);
          const tf = {};
          for (const If of ff) {
            const ff = this._instance.get_property(If);
            lI(ff) || (tf[If] = ff)
          }
          return tf
        }
        set(ff, tf) {
          this._instance.register("string" == typeof ff ? {
            [ff]: tf
          } : ff)
        }
        remove(ff) {
          "string" != typeof ff ? ff.forEach((ff => this._instance.unregister(ff))) : this._instance.unregister(ff)
        }
      },
      hD = class {
        constructor(ff) {
          this._instance = ff
        }
        get() {
          const ff = this._instance.config;
          return {
            disableSurveys: ff.disable_surveys,
            cookielessMode: !!ff.cookieless_mode,
            advancedEnableSurveys: ff.advanced_enable_surveys,
            requestTimeoutMs: ff.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const ff = null == cI ? void 0 : cI.__PosthogExtensions__;
          if (!ff) return;
          const {
            generateSurveys: tf,
            loadExternalDependency: If
          } = ff;
          return {
            generateSurveys: tf ? ff => tf(this._instance, ff) : void 0,
            loadExternalDependency: If ? ff => If(this._instance, "surveys", ff) : void 0
          }
        }
        createEventReceiver(ff) {
          return new yD(this._instance, ff)
        }
        onMatchingConditionsChanged(ff) {
          const tf = this._instance._addCaptureHook((tf => {
              "$pageview" !== tf && tf !== Qd && tf !== Yd && tf !== Ad || ff()
            })),
            If = () => ff();
          fE(Ht, "PHSurveyShown", If);
          let bf = !1;
          const ef = this._instance.onFeatureFlags((() => {
            bf && ff()
          }));
          return bf = !0, () => {
            bf = !1, tf(), ef(), null == Ht || Ht.removeEventListener("PHSurveyShown", If)
          }
        }
      };
    const vD = (null == Ht ? void 0 : Ht.location) ? Ma(Ht.location.hash, "__posthog") || Ma(location.hash, "state") : null,
      ND = "_postHogToolbarParams",
      GD = Gn("[Toolbar]"),
      ZD = Gn("[FeatureFlags]"),
      xD = Gn("[FeatureFlags]", {
        debugEnabled: !0
      }),
      iD = "\" failed. Feature flags didn't load in time.",
      MD = [502, 504],
      WD = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      qD = "connection_error",
      gD = ff => {
        const tf = {};
        for (let If = 0; ff.length > If; If++) tf[ff[If]] = !0;
        return tf
      },
      pD = ff => {
        const tf = {};
        for (const [If, bf] of Wn(ff || {})) bf && (tf[If] = bf);
        return tf
      };
    var FD = class {
      constructor(ff) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = ZD, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const ff = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, ff && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var ff, tf;
          const If = this._refreshIntervalMs,
            bf = null !== (ff = this._dueRefreshIntervalMs) && void 0 !== ff ? ff : If;
          lI(If) || lI(bf) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (tf = this._lastRefreshAt) && void 0 !== tf ? tf : 0) < bf || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? If : Math.min(2 * bf, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var ff;
          "visible" === (null === (ff = this._document) || void 0 === ff ? void 0 : ff.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = ff
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(ff) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (ff) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = ff, this._logger = ff.logger.createLogger("[FeatureFlags]"), YD(ff.kv.initialize(), (() => {
          this._initializingClient === ff && (this._initializingClient = void 0, this._client = ff, this._finishSetup(ff))
        }))
      }
      _finishSetup(ff) {
        var tf;
        if (this._client === ff) return this._window && fE(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = ff.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (tf = this._crossTabPersistence) || void 0 === tf ? void 0 : tf.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var ff;
        const tf = this._config.refreshIntervalMs,
          If = !this._config.remoteRequestsDisabled && this._document && !lI(tf) && tf > 0 ? tf : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = If), If !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), lI(If) || (this._refreshIntervalMs = If, this._dueRefreshIntervalMs = If, this._scheduleNextRefresh(), (null === (ff = this._document) || void 0 === ff ? void 0 : ff.addEventListener) && (fE(this._document, Tf, this._onVisibilityChange), Zn(WD, (ff => {
          fE(this._document, ff, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        lI(this._refreshIntervalMs) || (lI(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var ff, tf;
        lI(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (ff = this._document) || void 0 === ff || null === (tf = ff.removeEventListener) || void 0 === tf || tf.call(ff, "visibilitychange", this._onVisibilityChange), Zn(WD, (ff => {
          var tf, If;
          null === (tf = this._document) || void 0 === tf || null === (If = tf.removeEventListener) || void 0 === If || If.call(tf, ff, this._onUserInteraction, {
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
        var ff, tf, If;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "Ht"), this._settleReloads(this._activeReloads, "Ht"), this._client && (this._clearDebouncer(), null === (ff = this._dynamicProperties) || void 0 === ff || ff.dispose(), this._dynamicProperties = void 0, null === (tf = this._crossTabPersistenceUnsubscribe) || void 0 === tf || tf.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (If = this._window) || void 0 === If || If.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(ff) {
        var tf;
        return this._bootstrapState && ff in this._bootstrapState ? this._bootstrapState[ff] : null === (tf = this._client) || void 0 === tf ? void 0 : tf.kv.get(ff)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var ff;
        return !lI(null === (ff = this._client) || void 0 === ff ? void 0 : ff.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(ff) {
        this._persist((() => {
          var tf;
          return null === (tf = this._client) || void 0 === tf ? void 0 : tf.kv.set(ff)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(ff, tf, If) {
        if (!this._crossTabPersistence || !ff.$enabled_feature_flags) return;
        const bf = this._prop("$enabled_feature_flags") || {},
          ef = ff.$enabled_feature_flags || {},
          Lf = tf.flags || tf.featureFlags,
          nf = tf.flags ? Object.entries(tf.flags).filter((ff => {
            let [, tf] = ff;
            return !(null == tf ? void 0 : tf.failed)
          })).map((ff => {
            let [tf] = ff;
            return tf
          })) : [],
          df = !!tf.errorsWhileComputingFlags && !!tf.flags,
          Xf = df ? nf : If && !TI(Lf) ? Object.keys(Lf || {}) : Array.from(new Set([...Object.keys(bf), ...Object.keys(ef)])),
          of = this._prop("$feature_flag_payloads") || {},
          Cf = ff.$feature_flag_payloads || {},
          wf = df || If ? Xf : Array.from(new Set([...Object.keys(of), ...Object.keys(Cf)])),
          Jf = !df && !If,
          rf = !!Jf || Xf,
          Tf = !!Jf || wf,
          Of = {
            [Ef]: rf,
            [uf]: rf,
            [Uf]: Tf
          };
        ff.$feature_flag_details && (Of[af] = rf);
        for (const Ef of [Df, sf, zf]) lI(ff[Ef]) || (Of[Ef] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(Of)
      }
      _remove(ff) {
        this._persist((() => {
          var tf;
          return null === (tf = this._client) || void 0 === tf ? void 0 : tf.kv.remove(ff)
        }))
      }
      _persist(ff) {
        try {
          ff()
        } catch (ff) {
          this._logger.error("Failed to update feature flag persistence", ff)
        }
      }
      _rebuildEventProperties() {
        const ff = {};
        for (const bf of [Ef, Uf, Df, Jf]) {
          const tf = this._prop(bf);
          lI(tf) || (ff[bf] = tf)
        }
        this._baseEventProperties = ff;
        const tf = re({}, ff),
          If = this._prop(uf);
        if (If)
          for (const [bf, ef] of Object.entries(If)) tf[`$feature/${bf}`] = ef;
        this._eventPropertiesWithFlagValues = tf
      }
      _isCacheStale() {
        const ff = this._config.cacheTtlMs;
        if (!ff || 0 >= ff) return !1;
        const tf = this._prop(sf);
        return "number" != typeof tf || Date.now() - tf > ff
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const ff = this._config.evaluationContexts;
        return (null == ff ? void 0 : ff.length) ? ff.filter((ff => {
          const tf = ff && "string" == typeof ff && ff.trim().length > 0;
          return tf || this._logger.error("Invalid evaluation context found:", ff, "Expected non-empty string"), tf
        })) : []
      }
      _getValidFlagKeys() {
        const ff = this._config.flagKeys;
        if (!lI(ff)) return ff.filter((ff => {
          const tf = ff && "string" == typeof ff && ff.trim().length > 0;
          return tf || this._logger.error("Invalid flag key found:", ff, "Expected non-empty string"), tf
        }))
      }
      initialize() {
        var ff, tf;
        const If = this._config,
          bf = null !== (ff = null === (tf = If.bootstrap) || void 0 === tf ? void 0 : tf.featureFlags) && void 0 !== ff ? ff : {};
        if (Object.keys(bf).length) {
          var ef, Lf;
          const ff = null !== (ef = null === (Lf = If.bootstrap) || void 0 === Lf ? void 0 : Lf.featureFlagPayloads) && void 0 !== ef ? ef : {},
            tf = Object.keys(bf).filter((ff => !lI(bf[ff]))).reduce(((ff, tf) => (ff[tf] = bf[tf], ff)), {}),
            nf = Object.keys(ff).filter((ff => tf[ff])).reduce(((tf, If) => (tf[If] = ff[If], tf)), {});
          return this._receivedFeatureFlags({
            featureFlags: tf,
            featureFlagPayloads: nf
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(ff, tf, If) {
        var bf, ef;
        const Lf = (null == If ? void 0 : If.merge) && null !== (bf = this._prop("$enabled_feature_flags")) && void 0 !== bf ? bf : {},
          nf = (null == If ? void 0 : If.merge) && null !== (ef = this._prop("$feature_flag_payloads")) && void 0 !== ef ? ef : {},
          Ef = re(re({}, Lf), ff),
          af = re(re({}, nf), tf),
          df = {};
        for (const [sf, Df] of Object.entries(Ef)) df[sf] = {
          key: sf,
          enabled: oL(Df),
          variant: CL(Df),
          reason: void 0,
          metadata: lI(null == af ? void 0 : af[sf]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: af[sf]
          }
        };
        this._receivedFeatureFlags({
          flags: df
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const ff = this._prop(af),
          tf = this._prop(Jf),
          If = this._prop(rf);
        if (!If && !tf) return ff || {};
        const bf = Mn({}, ff || {}),
          ef = [...new Set([...Object.keys(If || {}), ...Object.keys(tf || {})])];
        for (const Ef of ef) {
          var Lf, nf;
          const ff = bf[Ef],
            ef = null == tf ? void 0 : tf[Ef],
            af = lI(ef) ? null !== (Lf = null == ff ? void 0 : ff.enabled) && void 0 !== Lf && Lf : !!ef,
            df = lI(ef) ? null == ff ? void 0 : ff.variant : "string" == typeof ef ? ef : void 0,
            sf = null == If ? void 0 : If[Ef],
            Df = re(re({}, ff), {}, {
              enabled: af,
              variant: af ? null != df ? df : null == ff ? void 0 : ff.variant : void 0
            });
          af !== (null == ff ? void 0 : ff.enabled) && (Df.original_enabled = null == ff ? void 0 : ff.enabled), df !== (null == ff ? void 0 : ff.variant) && (Df.original_variant = null == ff ? void 0 : ff.variant), sf && (Df.metadata = re(re({}, null == ff ? void 0 : ff.metadata), {}, {
            payload: sf,
            original_payload: null == ff || null === (nf = ff.metadata) || void 0 === nf ? void 0 : nf.payload
          })), bf[Ef] = Df
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: ff,
          overriddenPayloads: If,
          finalDetails: bf
        }), this._override_warning = !0), bf
      }
      getAllFeatureFlags() {
        const ff = this.getFlagVariants(),
          tf = this.getFlagPayloads();
        return Object.keys(ff).map((If => {
          const bf = ff[If];
          return {
            key: If,
            enabled: oL(bf),
            variant: CL(bf),
            payload: XL(tf[If])
          }
        }))
      }
      getFlagVariants() {
        const ff = this._prop(uf),
          tf = this._prop(Jf);
        if (!tf) return ff || {};
        const If = Mn({}, ff || {}),
          bf = Object.keys(tf);
        for (let ef = 0; bf.length > ef; ef++) If[bf[ef]] = tf[bf[ef]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: ff,
          overriddenFlags: tf,
          finalFlags: If
        }), this._override_warning = !0), If
      }
      getFlagPayloads() {
        const ff = this._prop(Uf),
          tf = this._prop(rf);
        if (!tf) return ff || {};
        const If = Mn({}, ff || {}),
          bf = Object.keys(tf);
        for (let ef = 0; bf.length > ef; ef++) If[bf[ef]] = tf[bf[ef]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: ff,
          overriddenPayloads: tf,
          finalPayloads: If
        }), this._override_warning = !0), If
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((ff => {
          try {
            ff()
          } catch (ff) {
            this._logger.error("Error while running feature flags reloading callback", ff)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((ff => {
          this._pendingReloads.add(ff), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(ff, tf) {
        ff.forEach((ff => ff({
          status: tf
        }))), ff.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(ff) {
        return this._reloadingHandlers.push(ff), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((tf => tf !== ff))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(ff) {
        this.$anon_distinct_id = ff
      }
      setReloadingPaused(ff) {
        this._reloadingDisabled = ff
      }
      resetFlagCallReported() {
        this._remove(Cf)
      }
      _callFlagsEndpoint(ff) {
        var tf;
        this._clearDebouncer();
        const If = this._client;
        if (!If || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const bf = {
          token: If.projectToken,
          distinct_id: If.distinctId,
          groups: If.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: re(re(re({}, If.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: If.library.name,
            $lib_version: If.library.version
          }),
          group_properties: this._prop(Xf),
          timezone: ma()
        };
        lI(If.deviceId) || (bf.$device_id = If.deviceId), ((null == ff ? void 0 : ff.disableFlags) || this._config.featureFlagsDisabled) && (bf.disable_flags = !0);
        const ef = this._getValidEvaluationEnvironments();
        ef.length && (bf.evaluation_contexts = ef);
        const Lf = this._getValidFlagKeys();
        lI(Lf) || (bf.flag_keys = Lf);
        const nf = this._config.onlyEvaluateSurveyFeatureFlags,
          Ef = "/flags/?v=2" + (nf ? "&only_evaluate_survey_feature_flags=true" : ""),
          af = this._requestGeneration,
          sf = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = sf, this._requestInFlight = !0;
        const Df = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          zf = ff => {
            var tf, If;
            const ef = null !== (tf = ff.json) && void 0 !== tf ? tf : {},
              Lf = 200 !== ff.statusCode;
            if (this._requestInFlight = !1, af !== this._requestGeneration) return void Df();
            if (this._trackStatusZeroReachability(ff.statusCode), Lf || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), bf.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(sf, "skipped");
            this._flagsLoadedFromRemote = !Lf;
            const Ef = [];
            ff.error ? Ef.push(ff.error instanceof Error && "AbortError" === ff.error.name ? "timeout" : ff.error instanceof Error ? qD : "unknown_error") : 200 !== ff.statusCode && Ef.push(`api_error_${ff.statusCode}`), ef.errorsWhileComputingFlags && Ef.push("errors_while_computing_flags");
            const zf = !!(null === (If = ef.quotaLimited) || void 0 === If ? void 0 : If.includes("feature_flags"));
            zf && Ef.push("quota_limited"), this._set({
              [df]: Ef
            }), zf ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : bf.disable_flags || this._receivedFeatureFlags(ef, Lf, {
              partialResponse: nf
            }), this._settleReloads(sf, bf.disable_flags ? "skipped" : Ef.length || !ef.flags && !ef.featureFlags ? "error" : "loaded"), Df()
          },
          uf = ff => {
            this._requestInFlight = !1, af === this._requestGeneration ? (this._set({
              [df]: [qD]
            }), this._logger.error("Feature flag request failed", ff), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(sf, "error"), Df()) : Df()
          };
        let of = null !== (tf = this._config.requestMaxRetries) && void 0 !== tf ? tf : 1;
        const Cf = () => of > 0 && af === this._requestGeneration,
          wf = () => {
            if (af !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(sf, "skipped"), void Df();
            try {
              If.sendRequest(Ef, {
                target: "flags",
                method: "POST",
                body: bf,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((ff => {
                if ((ff => MD.includes(ff.statusCode) || (ff => 0 === ff.statusCode && ff.error instanceof Error && "AbortError" === ff.error.name)(ff))(ff) && Cf()) return of --, void setTimeout(wf, 500);
                zf(ff)
              })).catch(uf)
            } catch (ff) {
              uf(ff)
            }
          };
        wf()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return va(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(ff) {
        this._consecutiveStatusZeroFailures = Na(ff, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var If;
        if (tf.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + ff + iD);
        if (this._checkAndTriggerStaleRefresh()) return;
        const bf = this.getFeatureFlagResult(ff, tf);
        return null !== (If = null == bf ? void 0 : bf.variant) && void 0 !== If ? If : null == bf ? void 0 : bf.enabled
      }
      getFeatureFlagDetails(ff) {
        return this.getFlagsWithDetails()[ff]
      }
      getFeatureFlagPayload(ff) {
        const tf = this.getFeatureFlagResult(ff, {
          send_event: !1
        });
        return null == tf ? void 0 : tf.payload
      }
      getFeatureFlagResult(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (tf.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + ff + iD);
        if (this._checkAndTriggerStaleRefresh()) return;
        const If = this.getFlagVariants(),
          bf = ff in If,
          ef = If[ff],
          Lf = this.getFlagPayloads()[ff],
          nf = String(ef),
          Ef = this._prop("$feature_flag_request_id") || void 0,
          af = this._prop("$feature_flag_evaluated_at") || void 0;
        let df, sf = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var Df;
          const ff = null === (Df = this._client) || void 0 === Df || null === (Df = Df.session) || void 0 === Df ? void 0 : Df.sessionId,
            tf = this._prop(wf);
          ff && ff !== tf && (sf = {}, df = ff)
        }
        if (!tf.send_event && "send_event" in tf) df && this._set({
          [Cf]: sf,
          [wf]: df
        });
        else if (ff in sf && sf[ff].includes(nf)) df && this._set({
          [Cf]: sf,
          [wf]: df
        });
        else {
          var zf, uf, Xf, of, Uf, Jf, rf, Tf, Of, kf, Kf, lf, Bf;
          TI(sf[ff]) ? sf[ff].push(nf) : sf[ff] = [nf], this._set(re({
            [Cf]: sf
          }, df ? {
            [wf]: df
          } : {}));
          const tf = this.getFeatureFlagDetails(ff),
            If = [...null !== (zf = this._prop("$feature_flag_errors")) && void 0 !== zf ? zf : []];
          lI(ef) && If.push("flag_missing");
          const bf = {
            $feature_flag: ff,
            $feature_flag_response: ef,
            $feature_flag_payload: null != Lf ? Lf : null,
            $feature_flag_request_id: Ef,
            $feature_flag_evaluated_at: af,
            $feature_flag_bootstrapped_response: null !== (uf = null === (Xf = this._config.bootstrap) || void 0 === Xf || null === (Xf = Xf.featureFlags) || void 0 === Xf ? void 0 : Xf[ff]) && void 0 !== uf ? uf : null,
            $feature_flag_bootstrapped_payload: null !== (of = null === (Uf = this._config.bootstrap) || void 0 === Uf || null === (Uf = Uf.featureFlagPayloads) || void 0 === Uf ? void 0 : Uf[ff]) && void 0 !== of ? of : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          lI(null == tf || null === (Jf = tf.metadata) || void 0 === Jf ? void 0 : Jf.has_experiment) || (bf.$feature_flag_has_experiment = tf.metadata.has_experiment), lI(null == tf || null === (rf = tf.metadata) || void 0 === rf ? void 0 : rf.version) || (bf.$feature_flag_version = tf.metadata.version);
          const Df = null !== (Tf = null == tf || null === (Of = tf.reason) || void 0 === Of ? void 0 : Of.description) && void 0 !== Tf ? Tf : null == tf || null === (kf = tf.reason) || void 0 === kf ? void 0 : kf.code;
          Df && (bf.$feature_flag_reason = Df), (null == tf || null === (Kf = tf.metadata) || void 0 === Kf ? void 0 : Kf.id) && (bf.$feature_flag_id = tf.metadata.id), lI(null == tf ? void 0 : tf.original_variant) && lI(null == tf ? void 0 : tf.original_enabled) || (bf.$feature_flag_original_response = lI(tf.original_variant) ? tf.original_enabled : tf.original_variant), (null == tf || null === (lf = tf.metadata) || void 0 === lf ? void 0 : lf.original_payload) && (bf.$feature_flag_original_payload = null == tf || null === (Bf = tf.metadata) || void 0 === Bf ? void 0 : Bf.original_payload), If.length && (bf.$feature_flag_error = If.join(",")), this._captureFeatureFlagCalled(bf)
        }
        return bf ? {
          key: ff,
          enabled: !!ef,
          variant: "string" == typeof ef ? ef : void 0,
          payload: XL(Lf)
        } : void 0
      }
      _captureFeatureFlagCalled(ff) {
        try {
          var tf;
          null === (tf = this._client) || void 0 === tf || tf.capture("$feature_flag_called", ff)
        } catch (ff) {
          this._logger.error("Failed to capture feature flag call", ff)
        }
      }
      getRemoteConfigPayload(ff, tf) {
        this._getRemoteConfigPayload(ff, tf)
      }
      _getRemoteConfigPayload(ff, tf) {
        var If = this;
        return MI((function*() {
          const bf = If._client;
          if (!bf) return;
          const ef = {
              distinct_id: bf.distinctId,
              token: bf.projectToken,
              person_properties: {
                $lib: bf.library.name,
                $lib_version: bf.library.version
              }
            },
            Lf = If._getValidEvaluationEnvironments();
          Lf.length && (ef.evaluation_contexts = Lf);
          const nf = If._getValidFlagKeys();
          let Ef;
          lI(nf) || (ef.flag_keys = nf);
          try {
            var af;
            const tf = null === (af = (yield bf.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: ef,
              compression: If._config.compression,
              sentAt: "body",
              timeoutMs: If._config.requestTimeoutMs
            })).json) || void 0 === af ? void 0 : af.featureFlagPayloads;
            Ef = (null == tf ? void 0 : tf[ff]) || void 0
          } catch (ff) {
            return void If._logger.error("Remote config feature flag request failed", ff)
          }
          try {
            tf(Ef)
          } catch (ff) {
            If._logger.error("Remote config feature flag callback failed", ff)
          }
        }))()
      }
      isFeatureEnabled(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (tf.fresh && !this._flagsLoadedFromRemote) return tf.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + ff + iD), tf.defaultValue;
        const If = this.getFeatureFlag(ff, tf);
        return lI(If) ? tf.defaultValue : !!If
      }
      addFeatureFlagsHandler(ff) {
        this.featureFlagEventHandlers.push(ff)
      }
      removeFeatureFlagsHandler(ff) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((tf => tf !== ff))
      }
      receivedFeatureFlags(ff, tf, If) {
        this._receivedFeatureFlags(ff, tf, If)
      }
      _receivedFeatureFlags(ff, tf, If) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const bf = function(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            ef = arguments.length > 4 ? arguments[4] : void 0,
            Lf = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ZD;
          const nf = ((ff, tf) => {
              const If = ff.flags;
              if (If) {
                const tf = Object.fromEntries(Object.keys(If).map((ff => {
                    var tf;
                    return [ff, null !== (tf = If[ff].variant) && void 0 !== tf ? tf : If[ff].enabled]
                  }))),
                  bf = Object.fromEntries(Object.keys(If).filter((ff => If[ff].enabled)).filter((ff => {
                    var tf;
                    return !lI(null === (tf = If[ff].metadata) || void 0 === tf ? void 0 : tf.payload)
                  })).map((ff => {
                    var tf;
                    return [ff, null === (tf = If[ff].metadata) || void 0 === tf ? void 0 : tf.payload]
                  })));
                return re(re({}, ff), {}, {
                  featureFlags: tf,
                  featureFlagPayloads: bf
                })
              }
              return ff.featureFlags && tf.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), ff
            })(ff, Lf),
            df = nf.flags,
            Xf = nf.featureFlags,
            of = nf.featureFlagPayloads;
          if (!Xf) return;
          const Cf = ff.requestId,
            wf = ff.evaluatedAt;
          if (TI(Xf)) {
            Lf.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const ff = {};
            if (Xf)
              for (let tf = 0; Xf.length > tf; tf++) ff[Xf[tf]] = !0;
            return {
              [Ef]: Xf,
              [uf]: ff,
              [zf]: !1
            }
          }
          let Jf = Xf,
            rf = of,
            Tf = df;
          if (null == ef ? void 0 : ef.partialResponse) {
            const ff = Object.keys(Jf),
              ef = rf || {};
            Jf = re(re({}, tf), Jf), rf = re(re({}, If), ef), ff.forEach((ff => {
              ff in ef || null == rf || delete rf[ff]
            })), Tf = re(re({}, bf), Tf)
          } else if (ff.errorsWhileComputingFlags)
            if (df) {
              const ff = new Set(Object.keys(df).filter((ff => {
                var tf;
                return !(null === (tf = df[ff]) || void 0 === tf ? void 0 : tf.failed)
              })));
              Jf = re(re({}, tf), Object.fromEntries(Object.entries(Jf).filter((tf => {
                let [If] = tf;
                return ff.has(If)
              }))));
              const ef = Object.fromEntries(Object.entries(rf || {}).filter((tf => {
                let [If] = tf;
                return ff.has(If)
              })));
              rf = re(re({}, If), ef), ff.forEach((ff => {
                ff in ef || null == rf || delete rf[ff]
              })), Tf = re(re({}, bf), Object.fromEntries(Object.entries(Tf || {}).filter((tf => {
                let [If] = tf;
                return ff.has(If)
              }))))
            } else Jf = re(re({}, tf), Jf), rf = re(re({}, If), rf), Tf = re(re({}, bf), Tf);
          return re(re({
            [Ef]: Object.keys(pD(Jf)),
            [uf]: Jf || {},
            [Uf]: rf || {},
            [af]: Tf || {},
            [zf]: !0 === ff.minimalFlagCalledEvents
          }, Cf ? {
            [Df]: Cf
          } : {}), wf ? {
            [sf]: wf
          } : {})
        }(ff, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), If, this._logger);
        if (bf)
          if (!1 === (null == If ? void 0 : If.persist)) {
            const ff = !lI(this._client.kv.get(uf));
            this._bootstrapState = bf, ff || this._set(bf)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(bf, ff, !!(null == If ? void 0 : If.partialResponse)), this._set(bf);
        else tf && this._fallBackToPersistedFlags();
        tf || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(tf)
      }
      override(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: ff,
          suppressWarning: tf
        })
      }
      overrideFeatureFlags(ff) {
        this._overrideFeatureFlags(ff)
      }
      _overrideFeatureFlags(ff) {
        if (this._client) {
          if (!1 === ff) return this._remove([Jf, rf]), this._fireFeatureFlagsCallbacks(), void xD.info("All overrides cleared");
          if (TI(ff)) return this._set({
            [Jf]: gD(ff)
          }), this._fireFeatureFlagsCallbacks(), void xD.info("Flag overrides set", {
            flags: ff
          });
          if (ff && "object" == typeof ff && ("flags" in ff || "payloads" in ff)) {
            var tf;
            const If = ff;
            this._override_warning = Boolean(null !== (tf = If.suppressWarning) && void 0 !== tf && tf);
            const bf = {},
              ef = If.flags,
              Lf = If.payloads;
            return ef && (bf[Jf] = TI(ef) ? gD(ef) : ef), Lf && (bf[rf] = Lf), Object.keys(bf).length && this._set(bf), !1 === ef && !1 === Lf ? this._remove([Jf, rf]) : !1 === ef ? this._remove(Jf) : !1 === Lf && this._remove(rf), this._fireFeatureFlagsCallbacks(), !1 === ef ? xD.info("Flag overrides cleared") : ef && xD.info("Flag overrides set", {
              flags: ef
            }), void(!1 === Lf ? xD.info("Payload overrides cleared") : Lf && xD.info("Payload overrides set", {
              payloads: Lf
            }))
          }
          if (ff && "object" == typeof ff) return this._set({
            [Jf]: ff
          }), this._fireFeatureFlagsCallbacks(), void xD.info("Flag overrides set", {
            flags: ff
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: ff
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(ff) {
        if (this.addFeatureFlagsHandler(ff), this._hasLoadedFlags) {
          const {
            flags: tf,
            flagVariants: If
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            ff(tf, If)
          } catch (ff) {
            this._logger.error("Error while running feature flags callback", ff)
          }
        }
        return () => this.removeFeatureFlagsHandler(ff)
      }
      updateEarlyAccessFeatureEnrollment(ff, tf, If) {
        var bf;
        const ef = (this._prop("$early_access_features") || []).find((tf => tf.flagKey === ff)),
          Lf = {
            [`$feature_enrollment/${ff}`]: tf
          },
          nf = {
            $feature_flag: ff,
            $feature_enrollment: tf,
            $set: Lf
          };
        ef && (nf.$early_access_feature_name = ef.name), If && (nf.$feature_enrollment_stage = If);
        const af = re(re({}, this.getFlagVariants()), {}, {
          [ff]: tf
        });
        null === (bf = this._crossTabPersistence) || void 0 === bf || bf.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [ff],
          $enabled_feature_flags: [ff],
          $stored_person_properties: Object.keys(Lf)
        }), this._set({
          [Ef]: Object.keys(pD(af)),
          [uf]: af,
          [of]: re(re({}, this._prop("$stored_person_properties") || {}), Lf)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var df;
          null === (df = this._client) || void 0 === df || df.capture("$feature_enrollment_update", nf)
        } catch (ff) {
          this._logger.error("Failed to capture early access feature enrollment", ff)
        }
      }
      getEarlyAccessFeatures(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          If = arguments.length > 2 ? arguments[2] : void 0;
        const bf = this._prop(nf);
        !bf || tf ? this._getEarlyAccessFeatures(ff, If) : ff(bf)
      }
      _getEarlyAccessFeatures(ff, tf) {
        var If = this;
        return MI((function*() {
          const bf = If._client;
          if (!bf) return;
          const ef = tf ? `&${tf.map((ff=>`stage=${ff}`)).join("&")}` : "";
          let Lf;
          try {
            const ff = yield bf.sendRequest(`/api/early_access_features/?token=${bf.projectToken}${ef}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!ff.json) return;
            Lf = ff.json.earlyAccessFeatures, If._set({
              [nf]: Lf
            })
          } catch (ff) {
            return void If._logger.error("Early access feature request failed", ff)
          }
          try {
            ff(Lf)
          } catch (ff) {
            If._logger.error("Early access feature callback failed", ff)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const ff = this.getFlags(),
          tf = this.getFlagVariants();
        return {
          flags: ff.filter((ff => tf[ff])),
          flagVariants: Object.keys(tf).filter((ff => tf[ff])).reduce(((ff, If) => (ff[If] = tf[If], ff)), {})
        }
      }
      _fireFeatureFlagsCallbacks(ff) {
        this._rebuildEventProperties();
        const {
          flags: tf,
          flagVariants: If
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((bf => {
          try {
            bf(tf, If, {
              errorsLoading: ff
            })
          } catch (ff) {
            this._logger.error("Error while running feature flags callback", ff)
          }
        }))
      }
      setPersonPropertiesForFlags(ff) {
        let tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(ff, tf)
      }
      _setPersonPropertiesForFlags(ff) {
        let tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const If = this._prop("$stored_person_properties") || {},
          bf = (null == ff ? void 0 : ff.$set) || ((null == ff ? void 0 : ff.$set_once) ? {} : ff),
          ef = null == ff ? void 0 : ff.$set_once,
          Lf = {};
        if (ef)
          for (const nf in ef)({}).hasOwnProperty.call(ef, nf) && (nf in If || (Lf[nf] = ef[nf]));
        this._set({
          [of]: re(re(re({}, If), Lf), bf)
        }), tf && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(ff) {
        let tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const If = re({}, this._prop("$stored_person_properties") || {});
        ff.forEach((ff => {
          delete If[ff]
        })), this._set({
          [of]: If
        }), tf && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let ff = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(of), ff && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(ff) {
        let tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const If = this._prop("$stored_group_properties") || {},
          bf = re({}, If);
        for (const ef of Object.keys(ff)) bf[ef] = re(re({}, If[ef]), ff[ef]);
        this._set({
          [Xf]: bf
        }), tf && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(ff) {
        if (ff) {
          const tf = this._prop("$stored_group_properties") || {};
          this._set({
            [Xf]: re(re({}, tf), {}, {
              [ff]: {}
            })
          })
        } else this._remove(Xf)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "Ht"), this._settleReloads(this._activeReloads, "Ht"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const HD = Gn("[FeatureFlags]");
    var fz = class {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(ff, tf)
      }
      update(ff, tf) {
        this._snapshot = ((ff, tf) => {
          var If, bf, ef, Lf, nf, Ef, af, df;
          return {
            bootstrap: {
              featureFlags: null !== (If = null === (bf = ff.bootstrap) || void 0 === bf ? void 0 : bf.featureFlags) && void 0 !== If ? If : void 0,
              featureFlagPayloads: null !== (ef = null === (Lf = ff.bootstrap) || void 0 === Lf ? void 0 : Lf.featureFlagPayloads) && void 0 !== ef ? ef : void 0
            },
            remoteRequestsDisabled: tf,
            featureFlagsDisabled: !!ff.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!ff.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!ff.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: ff.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (nf = ff.remote_config_refresh_interval_ms) && void 0 !== nf ? nf : 3e5,
            idleRefreshBackoff: lI(ff.remote_config_refresh_interval_ms),
            requestTimeoutMs: ff.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (Ef = ff.feature_flag_request_max_retries) && void 0 !== Ef ? Ef : 1),
            compression: ff.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (af = null !== (df = ff.evaluation_contexts) && void 0 !== df ? df : ff.evaluation_environments) && void 0 !== af ? af : [],
            flagKeys: TI(ff.flag_keys) ? ff.flag_keys : void 0
          }
        })(ff, tf), !ff.evaluation_environments || ff.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (HD.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), lI(ff.flag_keys) || TI(ff.flag_keys) || HD.error("Invalid flag_keys found:", ff.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const tz = ff => hI(ff) && ("RangeError" === ff.name && 0 === ff.message.indexOf("Maximum call stack size exceeded") || "InternalError" === ff.name && "too much recursion" === ff.message),
      Iz = Gn("[Error tracking]"),
      bz = "webkit-masked-url:",
      ez = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      Lz = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", bz],
      nz = ["__firefox__", "__gCrWeb"],
      Ez = "Refusing to render web experiment since the viewer is a likely bot",
      az = {
        icontains: (ff, tf) => tf.toLowerCase().indexOf(ff.toLowerCase()) > -1,
        not_icontains: (ff, tf) => -1 === tf.toLowerCase().indexOf(ff.toLowerCase()),
        regex: (ff, tf) => Es(tf, ff),
        not_regex: (ff, tf) => !Es(tf, ff),
        exact: (ff, tf) => tf === ff,
        is_not: (ff, tf) => tf !== ff
      },
      dz = Gn("[Conversations]"),
      cz = "Conversations not available yet.";

    function sz(ff, tf) {
      var If, bf, ef, Lf, nf, Ef, af;
      const df = null !== (If = null == ff ? void 0 : ff.flushIntervalMs) && void 0 !== If ? If : 3e3,
        sf = null !== (bf = null == ff ? void 0 : ff.maxBufferSize) && void 0 !== bf ? bf : 100,
        Df = (null == tf ? void 0 : tf.consoleCapture) ? void 0 : null !== (ef = null == ff ? void 0 : ff.maxLogsPerInterval) && void 0 !== ef ? ef : 1e3,
        zf = lI(Df) ? Math.max(sf, 2048) : Math.max(sf, Df),
        uf = re(re({}, function() {
          let ff = "",
            tf = "";
          try {
            var If;
            const bf = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              ef = null == bf || null === (If = bf.navigator) || void 0 === If ? void 0 : If.userAgent;
            ef && ([ff, tf] = Hb(ef))
          } catch (ff) {}
          return function(ff, tf) {
            const If = function(ff) {
              if (ff) return {}.hasOwnProperty.call(On, ff) ? On[ff] : ff
            }(ff);
            return re(re({}, If ? {
              "os.name": If
            } : {}), tf ? {
              "os.version": tf
            } : {})
          }(ff, tf)
        }()), null == ff ? void 0 : ff.resourceAttributes);
      return {
        serviceName: null !== (Lf = null !== (nf = null == uf ? void 0 : uf["service.name"]) && void 0 !== nf ? nf : null == ff ? void 0 : ff.serviceName) && void 0 !== Lf ? Lf : null == tf ? void 0 : tf.serviceNameDefault,
        serviceVersion: null !== (Ef = null == uf ? void 0 : uf["service.version"]) && void 0 !== Ef ? Ef : null == ff ? void 0 : ff.serviceVersion,
        environment: null !== (af = null == uf ? void 0 : uf["deployment.environment"]) && void 0 !== af ? af : null == ff ? void 0 : ff.environment,
        resourceAttributes: uf,
        beforeSend: null == ff ? void 0 : ff.beforeSend,
        flushIntervalMs: df,
        maxBufferSize: sf,
        maxQueueSize: zf,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: df,
        maxLogsPerInterval: Df,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const Dz = ["debug", "log", "warn", "error", "info"],
      zz = ff => {
        for (; null == ff ? void 0 : ff.__rrweb_original__;) ff = ff.__rrweb_original__;
        return ff
      },
      uz = "console",
      Xz = "__posthogHandledLogsRequestError",
      oz = (ff, tf) => {
        const If = ff instanceof Error ? ff : new Error(tf);
        return If[Xz] = !0, If
      },
      Cz = ff => !!ff && "object" == typeof ff && !0 === ff[Xz];
    var wz = class {
      get _coreLogger() {
        var ff = this;
        return re(re({}, this._logger), {}, {
          error: function() {
            for (var tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
            If.some(Cz) || ff._logger.error(...If)
          }
        })
      }
      constructor(ff, tf) {
        var If;
        this._configSource = ff, this._getSdkContext = tf, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = Gn("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var ff, tf;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (ff = this._core) || void 0 === ff || ff.onReconnect(), null === (tf = this._consoleCore) || void 0 === tf || tf.onReconnect())
        }, this._isLogsEnabled = !!(null === (If = ff.get()) || void 0 === If ? void 0 : If.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (bf) {
            this._window = void 0
          }
          this._window && (fE(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(ff, tf, If, bf) {
        this._listenForReconnect();
        const ef = sz(this._configSource.get(), If);
        return [new Rn(this._createHost(ff, tf), ef, this._coreLogger, (() => this._getSdkContext()), (ff => ff()), void 0, bf), ef]
      }
      _getCore() {
        const ff = this._configSource.get();
        var tf;
        return this._core && this._resolvedFrom === ff || (null === (tf = this._core) || void 0 === tf || tf.reset(), this._resolvedFrom = ff, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (ff => {
          this._queue = ff
        }))), this._core
      }
      _getConsoleCore() {
        const ff = this._configSource.get();
        var tf;
        return this._consoleCore && this._consoleResolvedFrom === ff || (null === (tf = this._consoleCore) || void 0 === tf || tf.reset(), this._consoleResolvedFrom = ff, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (ff => {
          this._consoleQueue = ff
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, uz)), this._consoleCore
      }
      setup(ff) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = ff, this._logger = ff.logger.createLogger("[logs]"), YD(ff.kv.initialize(), (() => {
          this._disposed || this._finishSetup(ff)
        }))
      }
      _finishSetup(ff) {
        var tf;
        this._listenForReconnect(), (null === (tf = this._configSource.get()) || void 0 === tf ? void 0 : tf.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && ff.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let If = !1;
        const bf = ff.onRemoteConfig((ff => {
          var tf;
          If = ff.ok && !0 === (null === (tf = ff.config.logs) || void 0 === tf ? void 0 : tf.captureConsoleLogs), this.onRemoteConfig(ff)
        }));
        this._disposed ? bf.dispose() : (this._remoteConfigSubscription = bf, If || this.loadIfEnabled())
      }
      dispose() {
        var ff, tf, If, bf, ef, Lf, nf;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (ff = this._remoteConfigSubscription) || void 0 === ff || ff.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (tf = this._window) || void 0 === tf || tf.removeEventListener("online", this._onReconnect), null === (If = this._consoleLogsDispose) || void 0 === If || If.call(this), this._consoleLogsDispose = void 0, null === (bf = this._core) || void 0 === bf || bf.clearQueue(), null === (ef = this._consoleCore) || void 0 === ef || ef.clearQueue(), null === (Lf = this._core) || void 0 === Lf || Lf.reset(), null === (nf = this._consoleCore) || void 0 === nf || nf.reset())
      }
      onRemoteConfig(ff) {
        var tf, If;
        if (this._disposed) return;
        const bf = ff.ok ? null === (tf = ff.config.logs) || void 0 === tf ? void 0 : tf.captureConsoleLogs : void 0;
        AI(bf) ? this._stopRecorderStartedByPersistedHint() : (null === (If = this._client) || void 0 === If || If.kv.set(this._configSource.captureHintKey, !!bf), bf ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var ff, tf, If, bf;
        this._stopConsoleRecorder(), null === (ff = this._core) || void 0 === ff || ff.clearQueue(), this._queue = [], null === (tf = this._core) || void 0 === tf || tf.reset(), null === (If = this._consoleCore) || void 0 === If || If.clearQueue(), this._consoleQueue = [], null === (bf = this._consoleCore) || void 0 === bf || bf.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(ff) {
        !this._disposed && this._client && this._getCore().captureLog(ff)
      }
      captureConsoleLog(ff) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(ff)
      }
      captureBufferedConsoleLog(ff, tf, If) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(ff, {
          context: tf,
          occurredAtMs: If
        })
      }
      _onOptOut() {
        var ff;
        this._stopConsoleRecorder(), null === (ff = this._consoleCore) || void 0 === ff || ff.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var ff, tf = this;
        if (this._isRecordingConsole || !(null === (ff = this._window) || void 0 === ff ? void 0 : ff.console)) return;
        const If = sz(this._configSource.get()).maxBufferSize;
        let bf = !0;
        this._consoleRecorderUnpatchers.push((() => {
          bf = !1
        }));
        for (const ef of Dz) {
          let Lf;
          try {
            Lf = zz(this._window.console[ef])
          } catch (ff) {
            continue
          }
          Lf && this._consoleRecorderUnpatchers.push(sD(this._window.console, ef, (ff => {
            const nf = function() {
              for (var Lf = arguments.length, nf = new Array(Lf), Ef = 0; Ef < Lf; Ef++) nf[Ef] = arguments[Ef];
              try {
                bf && tf._recordConsoleEntry(ef, nf, If)
              } catch (ef) {}
              return ff.apply(tf._window.console, nf)
            };
            return nf.__rrweb_original__ = Lf, nf
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(ff, tf, If) {
        var bf;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== tf.length)
          if (null === (bf = this._client) || void 0 === bf ? void 0 : bf.canCapture) {
            if (If > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: ff,
                  args: tf,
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
          for (const ff of this._consoleRecorderUnpatchers) ff();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const ff = this._consoleBuffer;
        return this._stopConsoleRecorder(), ff
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (ff, tf) => this.captureLog({
            body: ff,
            level: "trace",
            attributes: tf
          }),
          debug: (ff, tf) => this.captureLog({
            body: ff,
            level: "debug",
            attributes: tf
          }),
          info: (ff, tf) => this.captureLog({
            body: ff,
            level: "info",
            attributes: tf
          }),
          warn: (ff, tf) => this.captureLog({
            body: ff,
            level: "warn",
            attributes: tf
          }),
          error: (ff, tf) => this.captureLog({
            body: ff,
            level: "error",
            attributes: tf
          }),
          fatal: (ff, tf) => this.captureLog({
            body: ff,
            level: "fatal",
            attributes: tf
          })
        }), this._capture_logger
      }
      flushLogs(ff) {
        this._client && (ff ? this._flushViaTransport(ff) : (this._core && this._core.flush().catch((ff => this._logFlushError(ff))), this._consoleCore && this._consoleCore.flush().catch((ff => this._logFlushError(ff)))))
      }
      flush() {
        var ff = this;
        return MI((function*() {
          var tf, If;
          const bf = null === (tf = ff._core) || void 0 === tf ? void 0 : tf.flush().catch((tf => ff._logFlushError(tf))),
            ef = null === (If = ff._consoleCore) || void 0 === If ? void 0 : If.flush().catch((tf => ff._logFlushError(tf)));
          yield bf, yield ef
        }))()
      }
      _logFlushError(ff) {
        Cz(ff) || this._logger.error("PostHog logs flush failed:", ff)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const ff = this._getConsoleLoader();
        if (ff) {
          this._isLoading = !0;
          try {
            ff(((ff, tf) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (ff || !tf) this._logger.error("Could not load logs script", ff), this._stopConsoleRecorder();
                else {
                  const ff = this._takeConsoleBuffer();
                  this._consoleLogsDispose = tf.initialize(this._client), this._isLoaded = !0, ff.length > 0 && tf.replay(this._client, ff)
                }
            }))
          } catch (ff) {
            throw this._isLoading = !1, ff
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(ff, tf) {
        const If = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !If.canCapture
          },
          getPersistedProperty: tf => tf === sI.LogsQueue ? ff() : void 0,
          setPersistedProperty(ff, If) {
            ff === sI.LogsQueue && tf(null != If ? If : [])
          },
          _sendLogsBatch: ff => this._sendLogsBatch(ff),
          getLibraryId: () => If.library.name,
          getLibraryVersion: () => If.library.version
        }
      }
      _sendLogsBatch(ff) {
        return new Promise((tf => {
          if (va(this._consecutiveStatusZeroFailures, 3)) return void tf({
            kind: "fatal",
            error: oz(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let If = !1;
          const bf = ff => {
              If || (If = !0, clearTimeout(ef), tf(ff))
            },
            ef = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), bf({
                kind: "retry-later",
                error: oz(void 0, "logs request timed out")
              })
            }), 9e4),
            Lf = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: ff,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((ff => {
            var tf;
            const If = ff.statusCode;
            this._trackEndpointReachability(If, Lf), If >= 200 && 300 > If ? bf({
              kind: "ok"
            }) : 413 === If ? bf({
              kind: "too-large"
            }) : 0 !== If && 408 !== If && 429 !== If && 500 > If ? bf({
              kind: "fatal",
              error: new Error(`logs request failed with status ${If}`)
            }) : 0 === If ? (ff.error || this._logger.warn("Logs request failed before receiving an HTTP response"), bf({
              kind: "retry-later",
              error: oz(ff.error, "logs request failed before receiving an HTTP response")
            })) : bf({
              kind: "retry-later",
              error: null !== (tf = ff.error) && void 0 !== tf ? tf : new Error(`logs request failed with status ${If}`)
            })
          }), (ff => {
            bf({
              kind: "retry-later",
              error: ff
            })
          }))
        }))
      }
      _trackEndpointReachability(ff, tf) {
        (0 !== ff || tf) && (this._consecutiveStatusZeroFailures = Na(ff, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(ff) {
        this._queue.length > 0 && this._drainQueueViaTransport(ff, this._queue, this._resolvedConfig, this._client.library.name, (ff => {
          this._queue = ff
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(ff, this._consoleQueue, this._consoleResolvedConfig, uz, (ff => {
          this._consoleQueue = ff
        }))
      }
      _drainQueueViaTransport(ff, tf, If, bf, ef) {
        if (0 === tf.length) return;
        const Lf = tf.map((ff => ff.record));
        ef([]);
        const nf = An(Lf, Yn(If, this._client.library.name, this._client.library.version), bf, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: nf,
          compression: "best-available",
          transport: ff,
          timeoutMs: 6e4
        }).catch((ff => this._logFlushError(ff)))
      }
    };
    const Uz = Gn("[NetworkMetrics]"),
      Jz = () => {
        var ff;
        return (null == Ht || null === (ff = Ht.performance) || void 0 === ff ? void 0 : ff.now) ? Ht.performance.now() : Date.now()
      },
      rz = {
        "http:": 80,
        "https:": 443
      },
      Tz = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      Oz = (ff, tf) => {
        var If;
        const bf = String(tf);
        return {
          method: String(ff).toUpperCase(),
          url: (null === (If = Za(bf)) || void 0 === If ? void 0 : If.href) || bf
        }
      },
      kz = function(ff, tf, If, bf, ef, Lf) {
        let nf = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var Ef, af;
          const df = ef();
          if (!df) return;
          const sf = If || void 0,
            Df = Jz() - bf,
            zf = Za(tf.url);
          if (zf && "http:" !== zf.protocol && "https:" !== zf.protocol) return;
          const uf = {
              url: (null == zf ? void 0 : zf.href) || tf.url,
              method: tf.method
            },
            Xf = OI(df.name) ? df.name(uf) : BI(df.name) ? df.name : "http.client.request.duration";
          if (!Xf) return;
          const of = nf && !sf ? void 0 : ((ff, tf) => ff ? 400 > ff ? void 0 : String(ff) : (null == tf ? void 0 : tf.name) || "_OTHER")(sf, Lf), Cf = re(re(re(re(re({}, (ff => {
            const tf = Tz.has(ff) ? ff : "_OTHER";
            return re({
              "http.request.method": tf
            }, "_OTHER" === tf && ff !== tf ? {
              "http.request.method_original": ff
            } : {})
          })(uf.method)), zf ? (ff => {
            return {
              "server.address": ff.hostname.startsWith("[") && ff.hostname.endsWith("]") ? ff.hostname.slice(1, -1) : ff.hostname,
              "server.port": Number(ff.port) || rz[ff.protocol],
              "url.scheme": ff.protocol.slice(0, -1),
              "url.template": (tf = ff.pathname, tf.split("/").map((ff => (ff => /^\d+$/.test(ff) || ff.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(ff))(ff) ? ":id" : ff)).join("/"))
            };
            var tf
          })(zf) : {}), sf ? {
            "http.response.status_code": sf
          } : {}), of ? {
            "error.type": of
          } : {}), null === (Ef = df.attributes) || void 0 === Ef ? void 0 : Ef.call(df, uf, {
            status: sf,
            durationMs: Df
          }));
          null === (af = ff.metrics) || void 0 === af || af.histogram(Xf, Df, {
            unit: "ms",
            attributes: Cf
          })
        } catch (ff) {
          Uz.error("Failed to record network metric", ff)
        }
      },
      Kz = () => {},
      lz = (ff, tf) => OI(null == Ht ? void 0 : Ht.fetch) ? sD(Ht, "fetch", (If => function() {
        for (var bf = arguments.length, ef = new Array(bf), Lf = 0; Lf < bf; Lf++) ef[Lf] = arguments[Lf];
        const nf = Jz(),
          Ef = If.apply(this, ef);
        if (!tf()) return Ef;
        try {
          var af, df, sf;
          const [If, bf] = ef, Lf = Oz(null !== (af = null !== (df = null == bf ? void 0 : bf.method) && void 0 !== df ? df : null == If ? void 0 : If.method) && void 0 !== af ? af : "GET", null !== (sf = null == If ? void 0 : If.url) && void 0 !== sf ? sf : If);
          return Ef.then((If => (kz(ff, Lf, null == If ? void 0 : If.status, nf, tf, void 0, !0), If)), (If => {
            throw kz(ff, Lf, void 0, nf, tf, If), If
          }))
        } catch (ff) {
          return Uz.error("Failed to observe fetch", ff), Ef
        }
      })) : Kz,
      Bz = (ff, tf) => {
        var If;
        const bf = null == Ht || null === (If = Ht.XMLHttpRequest) || void 0 === If ? void 0 : If.prototype;
        if (!bf) return Kz;
        const ef = new WeakMap,
          Lf = sD(bf, "open", (ff => function() {
            for (var tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
            try {
              (() => Kc.has(this))() || ef.set(this, Oz(If[0], If[1]))
            } catch (ff) {
              Uz.error("Failed to observe XHR open", ff)
            }
            return ff.apply(this, If)
          })),
          nf = sD(bf, "send", (If => function() {
            let bf;
            try {
              const If = ef.get(this);
              if (If && tf()) {
                const ef = Jz();
                bf = () => {
                  this.removeEventListener("loadend", bf), kz(ff, If, this.status, ef, tf)
                }, fE(this, "loadend", bf)
              }
            } catch (ff) {
              Uz.error("Failed to observe XHR send", ff)
            }
            try {
              for (var Lf = arguments.length, nf = new Array(Lf), Ef = 0; Ef < Lf; Ef++) nf[Ef] = arguments[Ef];
              return If.apply(this, nf)
            } catch (ff) {
              throw bf && this.removeEventListener("loadend", bf), ff
            }
          }));
        return () => {
          Lf(), nf()
        }
      },
      Qz = new WeakMap,
      Yz = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      Az = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function Sz(ff) {
      if (ff) return !0 === ff ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== ff.intent,
        model: !1 !== ff.model
      }
    }

    function Vz(ff, tf) {
      return {}.hasOwnProperty.call(ff, tf)
    }

    function jz(ff, tf) {
      const If = Object.create(ff);
      return tf && Object.defineProperty(If, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: tf
      }), If
    }

    function Rz(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!BI(ff)) return;
      const bf = ff.trim();
      return bf ? (If ? function(ff, tf) {
        return function(ff) {
          return ff.length >= 10240 && (AL.test(ff) || function(ff) {
            const tf = jL.exec(ff);
            if (!tf) return !1;
            let If;
            try {
              If = decodeURIComponent(ff.slice(tf[0].length))
            } catch (ff) {
              return !1
            }
            return RL.test(If.replace(/[\r\n]/g, ""))
          }(ff) || VL.test(ff) && SL.test(ff))
        }(ff) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(ff, tf, If) {
          const bf = 4 * If.maxStringLength;
          if (ff.length > bf) {
            const ef = tf(ff.slice(0, function(ff, tf) {
              let If = tf;
              for (; If > 0 && !hL.test(ff[If - 1]);) If--;
              return If
            }(ff, bf)));
            if (ef.length >= 2 * If.maxStringLength) return ef + If.truncationSuffix
          }
          return tf(ff)
        }(ff, (ff => function(ff) {
          return cn(ff, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(ff) {
          let tf = ff.replace(ML, " ");
          return tf = tf.replace(WL, YL), tf = tf.replace(qL, YL), tf = tf.replace(gL, `$1${YL}`), tf = tf.replace(FL, zn), tf = tf.replace(pL, YL), tf = tf.replace(fn, `$1${YL}`), tf = tf.replace(tn, `$1${YL}`), tf
        }(sn(ff)))), tf)
      }(bf, Az) : bf).slice(0, tf) : void 0
    }

    function Pz(ff) {
      try {
        return kI(ff) && !0 === ff.isError
      } catch (ff) {
        return !1
      }
    }
    const yz = {
        featureFlags: class extends FD {
          constructor(ff) {
            const tf = new fz(ff.config, ff._shouldDisableFlags());
            super(tf), this.name = ls, this._instance = ff, this._mutableConfigSource = tf
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(ff, tf) {
            this._mutableConfigSource.update(ff, tf), this._onConfigUpdated()
          }
        }
      },
      mz = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var ff;
            return !!(null === (ff = this._lazyLoadedSessionRecording) || void 0 === ff ? void 0 : ff.isStarted)
          }
          get status() {
            var ff, tf;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (ff = null === (tf = this._lazyLoadedSessionRecording) || void 0 === tf ? void 0 : tf.status) && void 0 !== ff ? ff : this._recordingStatus
          }
          constructor(ff) {
            if (this._instance = ff, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = wD, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var ff, tf;
                if (!(null == II ? void 0 : II.visibilityState) || "visible" === II.visibilityState) return !0;
                const If = null == Ht || null === (ff = Ht.performance) || void 0 === ff || null === (tf = ff.getEntriesByType) || void 0 === tf ? void 0 : tf.call(ff, "visibility-state");
                return !(null == If ? void 0 : If.length) || If.some((ff => "visible" === ff.name))
              })(), this._onVisibilityChange = () => {
                var ff, tf;
                "visible" === (null == II ? void 0 : II.visibilityState) && (this._documentWasEverVisible = !0, null === (ff = this._lazyLoadedSessionRecording) || void 0 === ff || null === (tf = ff.setDocumentWasEverVisible) || void 0 === tf || tf.call(ff, !0))
              }, !this._instance.sessionManager) throw JD.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == II ? void 0 : II.addEventListener) && fE(II, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: ff = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var tf;
            this._sessionRecordingDisposed = !0, null == II || null === (tf = II.removeEventListener) || void 0 === tf || tf.call(II, "visibilitychange", this._onVisibilityChange), ff ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var ff;
            const tf = !!(null === (ff = this._instance.get_property("$session_recording_remote_config")) || void 0 === ff ? void 0 : ff.enabled),
              If = !this._config.disable_session_recording,
              bf = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return Ht && tf && If && !bf
          }
          startIfEnabledOrStop(ff) {
            var tf;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (tf = this._lazyLoadedSessionRecording) || void 0 === tf ? void 0 : tf.isStarted)) return;
            const If = !lI(Object.assign) && !lI(Array.from);
            this._isRecordingEnabled && If ? (this._lazyLoadAndStart(ff), JD.info("starting")) : (this._recordingStatus = wD, this.stopRecording())
          }
          _lazyLoadAndStart(ff) {
            var tf, If;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = UD), (null == cI || null === (tf = cI.__PosthogExtensions__) || void 0 === tf || null === (tf = tf.rrweb) || void 0 === tf ? void 0 : tf.record) && (null === (If = cI.__PosthogExtensions__) || void 0 === If ? void 0 : If.initSessionRecording)) this._onScriptLoaded(ff);
              else {
                var bf, ef;
                const tf = this._instance.sessionManager;
                null === (bf = cI.__PosthogExtensions__) || void 0 === bf || null === (ef = bf.loadExternalDependency) || void 0 === ef || ef.call(bf, this._instance, this._scriptName, (If => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === tf) return If ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), JD.error("could not load recorder", If)) : void this._onScriptLoaded(ff);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var ff, tf;
            null === (ff = this._persistFlagsOnSessionListener) || void 0 === ff || ff.call(this), this._persistFlagsOnSessionListener = void 0, null === (tf = this._lazyLoadedSessionRecording) || void 0 === tf || tf.stop()
          }
          _discardRecording() {
            let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var tf, If;
            null === (tf = this._persistFlagsOnSessionListener) || void 0 === tf || tf.call(this), this._persistFlagsOnSessionListener = void 0, null === (If = this._lazyLoadedSessionRecording) || void 0 === If || If.discard({
              discardProducerEvents: ff
            })
          }
          _resetSampling() {
            var ff, tf;
            null === (ff = this._persistence) || void 0 === ff || ff.unregister("$session_is_sampled"), null === (tf = this._persistence) || void 0 === tf || tf.unregister("$replay_sample_rate")
          }
          _validateSampleRate(ff, tf) {
            if (AI(ff)) return null;
            const If = SI(ff) ? ff : parseFloat(ff);
            return "number" != typeof(bf = If) || !Number.isFinite(bf) || 0 > bf || bf > 1 ? (JD.warn(`${tf} must be between 0 and 1. Ignoring invalid value:`, ff), null) : If;
            var bf
          }
          _persistRemoteConfig(ff) {
            if (this._persistence) {
              var tf, If;
              const bf = this._persistence,
                ef = () => {
                  var tf;
                  const If = !1 === ff.sessionRecording ? void 0 : ff.sessionRecording,
                    ef = this._validateSampleRate(null === (tf = this._config.session_recording) || void 0 === tf ? void 0 : tf.sampleRate, "session_recording.sampleRate"),
                    Lf = this._validateSampleRate(null == If ? void 0 : If.sampleRate, "remote config sampleRate"),
                    nf = null != ef ? ef : Lf;
                  AI(nf) && this._resetSampling();
                  const Ef = null == If ? void 0 : If.minimumDurationMilliseconds;
                  bf.register({
                    [Mf]: re(re({
                      cache_timestamp: Date.now(),
                      enabled: !!If
                    }, If), {}, {
                      networkPayloadCapture: re({
                        capturePerformance: ff.capturePerformance
                      }, null == If ? void 0 : If.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == If ? void 0 : If.recordCanvas,
                        fps: null == If ? void 0 : If.canvasFps,
                        quality: null == If ? void 0 : If.canvasQuality
                      },
                      sampleRate: nf,
                      minimumDurationMilliseconds: lI(Ef) ? null : Ef,
                      endpoint: null == If ? void 0 : If.endpoint,
                      triggerMatchType: null == If ? void 0 : If.triggerMatchType,
                      masking: null == If ? void 0 : If.masking,
                      urlTriggers: null == If ? void 0 : If.urlTriggers,
                      version: null == If ? void 0 : If.version,
                      triggerGroups: null == If ? void 0 : If.triggerGroups
                    })
                  })
                };
              ef(), null === (tf = this._persistFlagsOnSessionListener) || void 0 === tf || tf.call(this), this._persistFlagsOnSessionListener = null === (If = this._instance.sessionManager) || void 0 === If ? void 0 : If.onSessionId(ef)
            }
          }
          onRemoteConfig(ff) {
            const tf = ff.ok ? ff.config : void 0;
            return tf && "sessionRecording" in tf ? !1 === tf.sessionRecording ? (this._persistRemoteConfig(tf), void this._discardRecording()) : (this._persistRemoteConfig(tf), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [jt]: !0
            }), JD.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(ff) {
            let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var If;
            (null === (If = this._lazyLoadedSessionRecording) || void 0 === If ? void 0 : If.log) ? this._lazyLoadedSessionRecording.log(ff, tf): JD.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var ff, tf;
            const If = null === (ff = this._instance) || void 0 === ff || null === (ff = ff.persistence) || void 0 === ff ? void 0 : ff.get_property(Mf);
            return (null == If || null === (tf = If.scriptConfig) || void 0 === tf ? void 0 : tf.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const ff = this._instance.get_property(Mf);
            if (!ff) return !1;
            let tf;
            try {
              tf = "object" == typeof ff ? ff : JSON.parse(ff)
            } catch (ff) {
              return JD.warn("persisted remote config for session recording is invalid and will be ignored", ff), !1
            }
            return !AI(tf.cache_timestamp) && 36e5 >= Date.now() - tf.cache_timestamp
          }
          _onScriptLoaded(ff) {
            var tf, If, bf;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (tf = cI.__PosthogExtensions__) || void 0 === tf ? void 0 : tf.initSessionRecording)) return JD.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [Vt]: !0
              });
              var ef;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (ef = cI.__PosthogExtensions__) || void 0 === ef ? void 0 : ef.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", JD.info("persisted remote config is stale, requesting fresh config before starting"), void new xd(this._instance).load()
              }
              this._recordingStatus = UD, null === (If = (bf = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === If || If.call(bf, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(ff)
            } else this._recordingStatus = wD
          }
          onRRwebEmit(ff) {
            var tf, If;
            null === (tf = this._lazyLoadedSessionRecording) || void 0 === tf || null === (If = tf.onRRwebEmit) || void 0 === If || If.call(tf, ff)
          }
          overrideLinkedFlag() {
            var ff, tf;
            this._lazyLoadedSessionRecording || null === (tf = this._persistence) || void 0 === tf || tf.register({
              $replay_override_linked_flag: !0
            }), null === (ff = this._lazyLoadedSessionRecording) || void 0 === ff || ff.overrideLinkedFlag()
          }
          overrideSampling() {
            var ff, tf;
            this._lazyLoadedSessionRecording || null === (tf = this._persistence) || void 0 === tf || tf.register({
              $replay_override_sampling: !0
            }), null === (ff = this._lazyLoadedSessionRecording) || void 0 === ff || ff.overrideSampling()
          }
          overrideTrigger(ff) {
            var tf, If;
            this._lazyLoadedSessionRecording || null === (If = this._persistence) || void 0 === If || If.register({
              ["url" === ff ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (tf = this._lazyLoadedSessionRecording) || void 0 === tf || tf.overrideTrigger(ff)
          }
          get sdkDebugProperties() {
            var ff;
            const tf = {};
            for (const bf of rD) {
              var If;
              const ff = null === (If = this._instance.sessionPersistence) || void 0 === If ? void 0 : If.get_property(bf);
              lI(ff) || (tf[bf] = ff)
            }
            return re(re({}, tf), (null === (ff = this._lazyLoadedSessionRecording) || void 0 === ff ? void 0 : ff.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(ff, tf) {
            var If;
            return !!(null === (If = this._lazyLoadedSessionRecording) || void 0 === If ? void 0 : If.tryAddCustomEvent(ff, tf))
          }
          flushBeforeIdentityReset() {
            var ff, tf;
            null === (ff = this._lazyLoadedSessionRecording) || void 0 === ff || null === (tf = ff.flushBeforeIdentityReset) || void 0 === tf || tf.call(ff)
          }
        }
      },
      hz = {
        autocapture: class extends nD {
          constructor(ff) {
            super(new ED(ff)), this.instance = ff
          }
        },
        historyAutocapture: class {
          constructor(ff) {
            this._isFlushingPageview = !1, this._instance = ff, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const ff = this._getCaptureOptions();
            return !!(ff.path || ff.search || this._shouldCaptureHashChanges(ff))
          }
          startIfEnabled() {
            this.isEnabled && (Nn.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, Nn.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            Ht && Ht.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(ff) {
            var tf;
            if (!Ht || (null === (tf = Ht.history[ff]) || void 0 === tf ? void 0 : tf.__posthog_wrapped__)) return;
            const If = this;
            sD(Ht.history, ff, (tf => function(bf, ef, Lf) {
              var nf;
              If._isUrlChanging(Lf) && If._flushPendingPageview(), tf.call(this, bf, ef, Lf), If._capturePageview(ff, !If._isFlushingPageview && "popstate" !== (null == Ht || null === (nf = Ht.event) || void 0 === nf ? void 0 : nf.type))
            }))
          }
          _getCurrentLocation() {
            const ff = null == Ht ? void 0 : Ht.location;
            if (null == ff ? void 0 : ff.pathname) return {
              pathname: ff.pathname,
              search: ff.search,
              hash: ff.hash
            }
          }
          _getCaptureOptions() {
            const ff = this._instance.config.capture_pageview;
            return "history_change" === ff ? {
              path: !0
            } : kI(ff) ? ff : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(ff) {
            const tf = this._getCaptureOptions(),
              If = this._lastLocation;
            return !(!If || !(tf.path && ff.pathname !== If.pathname || tf.search && ff.search !== If.search || this._shouldCaptureHashChanges(tf) && ff.hash !== If.hash))
          }
          _capturePageview(ff) {
            let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              tf || this._flushPendingPageview();
              const If = this._getCurrentLocation();
              if (!If) return;
              if (this._hasLocationChanged(If)) {
                const If = () => this._instance.capture(qt, {
                  navigation_type: ff
                });
                tf ? (this._pendingPageview = If, Promise.resolve().then((() => this._flushPendingPageview()))) : If()
              }
              this._lastLocation = If
            } catch (tf) {
              Nn.error(`Error capturing ${ff} pageview`, tf)
            }
          }
          _isUrlChanging(ff) {
            var tf, If;
            return !(AI(ff) || !Ht) && (null === (tf = Za(String(ff))) || void 0 === tf ? void 0 : tf.href) !== (null === (If = Ht.location) || void 0 === If ? void 0 : If.href)
          }
          _flushPendingPageview() {
            const ff = this._pendingPageview;
            if (ff) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                ff()
              } catch (ff) {
                Nn.error("Error capturing deferred pageview", ff)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const ff = () => {
              this._capturePageview("popstate")
            };
            fE(Ht, "popstate", ff), this._popstateListener = () => {
              Ht && Ht.removeEventListener("popstate", ff)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const ff = () => {
              this._capturePageview("hashchange")
            };
            fE(Ht, "hashchange", ff), this._hashchangeListener = () => {
              Ht && Ht.removeEventListener("hashchange", ff)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(ff) {
            var tf;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = ff, this._enabledServerSide = !!(null === (tf = this.instance.persistence) || void 0 === tf ? void 0 : tf.props[Pf]), this.rageclicks = new tD(ff.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let ff = 5e3;
            return kI(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (ff = this._config.capture_heatmaps.flush_interval_milliseconds), ff
          }
          get isEnabled() {
            return AI(this._config.capture_heatmaps) ? AI(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              TD.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var ff;
              clearInterval(null !== (ff = this._flushInterval) && void 0 !== ff ? ff : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(ff) {
            if (!ff.ok) return;
            const tf = ff.config;
            if (!("heatmaps" in tf)) return;
            const If = !!tf.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [Pf]: If
            }), this._enabledServerSide = If, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const ff = this._buffer;
            return this._buffer = void 0, ff
          }
          _onDeadClick(ff) {
            OD(ff.originalEvent) && this._onClick(ff.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == II ? void 0 : II.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            Ht && II && (this._flushHandler = this._flush.bind(this), fE(Ht, Wt, this._flushHandler), this._onClickHandler = ff => this._onClick(ff || (null == Ht ? void 0 : Ht.event)), fE(II, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = ff => this._onMouseMove(ff || (null == Ht ? void 0 : Ht.event)), fE(II, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new la(this.instance, ka, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), fE(II, Tf, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var ff;
            Ht && II && (this._flushHandler && Ht.removeEventListener(Wt, this._flushHandler), this._onClickHandler && II.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && II.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && II.removeEventListener(Tf, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (ff = this._deadClicksCapture) || void 0 === ff || ff.stop(), this._initialized = !1)
          }
          _getProperties(ff, tf) {
            const If = this.instance.scrollManager.scrollY(),
              bf = this.instance.scrollManager.scrollX(),
              ef = this.instance.scrollManager.scrollElement(),
              Lf = function(ff, tf, If) {
                let bf = ff;
                for (; bf && jE(bf) && !RE(bf, "body");) {
                  if (bf === If) return !1;
                  let Ef;
                  try {
                    var ef, Lf, nf;
                    Ef = null === (ef = null !== (Lf = null === (nf = bf.ownerDocument) || void 0 === nf ? void 0 : nf.defaultView) && void 0 !== Lf ? Lf : Ht) || void 0 === ef ? void 0 : ef.getComputedStyle(bf).position
                  } catch (ff) {
                    return !1
                  }
                  if (XI(tf, Ef)) return !0;
                  bf = WE(bf)
                }
                return !1
              }(ZE(ff), ["fixed", "sticky"], ef);
            return {
              x: ff.clientX + (Lf ? 0 : bf),
              y: ff.clientY + (Lf ? 0 : If),
              target_fixed: Lf,
              type: tf
            }
          }
          _onClick(ff) {
            let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var If;
            if (VE(ff.target) || !OD(ff)) return;
            const bf = this._getProperties(ff, tf);
            (null === (If = this.rageclicks) || void 0 === If ? void 0 : If.isRageClick(ff.clientX, ff.clientY, (new Date).getTime())) && na(ZE(ff), this.instance.config.rageclick) && this._capture(re(re({}, bf), {}, {
              type: "rageclick"
            })), this._capture(bf)
          }
          _onMouseMove(ff) {
            !VE(ff.target) && OD(ff) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(ff, "mousemove"))
            }), 500))
          }
          _capture(ff) {
            if (!Ht) return;
            const tf = this._config.disable_capture_url_hashes ? ze(Ht.location.href) : Ht.location.href,
              If = this._config.custom_personal_data_properties,
              bf = this._config.mask_personal_data_properties ? [...Wa, ...If || []] : [],
              ef = ia(tf, bf, ga);
            this._buffer = this._buffer || {}, this._buffer[ef] || (this._buffer[ef] = []), this._buffer[ef].push(ff)
          }
          _flush() {
            this._buffer && !KI(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: la,
        webVitalsAutocapture: class {
          constructor(ff) {
            var tf;
            this._instance = ff, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", re({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((ff, tf) => re(re({}, ff), {}, {
                [`$web_vitals_${tf.name}_event`]: re({}, tf),
                [`$web_vitals_${tf.name}_value`]: tf.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = ff => {
              var tf;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, AI(null == ff ? void 0 : ff.name) || AI(null == ff ? void 0 : ff.value)) return void zD.error("Invalid metric received", ff);
              const If = "string" == typeof ff.navigationURL ? ff.navigationURL : void 0,
                bf = this._maskedURL(If);
              if (lI(bf)) return;
              const ef = SI(ff.navigationId) || "string" == typeof ff.navigationId ? `navigation:${ff.navigationId}` : `url:${bf}`;
              if (this._maxAllowedValue && ff.value >= this._maxAllowedValue) return void zD.error("Ignoring metric with value >= " + this._maxAllowedValue, ff);
              this._buffer.navigationKey !== ef && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), lI(this._buffer.navigationKey) && (this._buffer.navigationKey = ef, this._buffer.url = bf), this._buffer.firstMetricTimestamp = lI(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const Lf = null === (tf = this._instance.sessionManager) || void 0 === tf ? void 0 : tf.checkAndGetSessionAndWindowId(!0),
                nf = re(re(re({}, ff), If ? {
                  navigationURL: bf
                } : {}), {}, {
                  $current_url: bf,
                  timestamp: Date.now()
                });
              if (delete nf.entries, kI(ff.attribution) && this.attributionMetrics.indexOf(ff.name) > -1) {
                const tf = {};
                for (const If of CD) {
                  const bf = "url" === If && "string" == typeof ff.attribution[If] ? this._maskedURL(ff.attribution[If]) : ff.attribution[If];
                  lI(bf) || (tf[If] = bf)
                }
                nf.attribution = tf
              } else delete nf.attribution;
              lI(Lf) || (nf.$session_id = Lf.sessionId, nf.$window_id = Lf.windowId), this._buffer.metrics.push(nf), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let ff, tf, If, bf, ef = !1;
              const Lf = cI.__PosthogExtensions__,
                nf = null == Lf ? void 0 : Lf.postHogWebVitalsCallbacksByFlavor,
                Ef = (null == nf ? void 0 : nf[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && lI(nf) ? null == Lf ? void 0 : Lf.postHogWebVitalsCallbacks : void 0);
              if (!lI(Ef)) {
                const Lf = Ef.withoutAttribution,
                  nf = this.attributionMetrics;
                ef = !lI(Lf), ff = nf.indexOf("LCP") > -1 ? Ef.onLCP : (null == Lf ? void 0 : Lf.onLCP) || Ef.onLCP, tf = nf.indexOf("CLS") > -1 ? Ef.onCLS : (null == Lf ? void 0 : Lf.onCLS) || Ef.onCLS, If = nf.indexOf("FCP") > -1 ? Ef.onFCP : (null == Lf ? void 0 : Lf.onFCP) || Ef.onFCP, bf = nf.indexOf("INP") > -1 ? Ef.onINP : (null == Lf ? void 0 : Lf.onINP) || Ef.onINP
              }
              if (!(ff && tf && If && bf)) return void zD.error("web vitals callbacks not loaded - not starting");
              const af = {
                  reportSoftNavs: this.useSoftNavs
                },
                df = ef && this.attributionMetrics.indexOf("INP") > -1 ? re(re({}, af), {}, {
                  includeProcessedEventEntries: !1
                }) : af;
              this.allowedMetrics.indexOf("LCP") > -1 && ff(this._addToBuffer.bind(this), af), this.allowedMetrics.indexOf("CLS") > -1 && tf(this._addToBuffer.bind(this), af), this.allowedMetrics.indexOf("FCP") > -1 && If(this._addToBuffer.bind(this), af), this.allowedMetrics.indexOf("INP") > -1 && bf(this._addToBuffer.bind(this), df), this._initialized = !0
            }, this._enabledServerSide = !!(null === (tf = this._instance.persistence) || void 0 === tf ? void 0 : tf.props[vf]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var ff, tf;
            const If = kI(this._perfConfig) ? null === (ff = this._perfConfig) || void 0 === ff ? void 0 : ff.web_vitals_allowed_metrics : void 0;
            return AI(If) ? (null === (tf = this._instance.persistence) || void 0 === tf ? void 0 : tf.props.$web_vitals_allowed_metrics) || XD : If
          }
          get flushToCaptureTimeoutMs() {
            return (kI(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const ff = kI(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return jI(ff) ? ff ? XD : [] : TI(ff) ? ff : oD
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const ff = kI(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != ff && ff
          }
          get _maxAllowedValue() {
            const ff = kI(this._perfConfig) && SI(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : uD;
            return ff > 0 && 6e4 >= ff ? uD : ff
          }
          get isEnabled() {
            const ff = null == bI ? void 0 : bI.protocol;
            if ("http:" !== ff && "https:" !== ff) return zD.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const tf = kI(this._perfConfig) ? this._perfConfig.web_vitals : jI(this._perfConfig) ? this._perfConfig : void 0;
            return jI(tf) ? tf : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (zD.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(ff) {
            if (!ff.ok) return;
            const tf = ff.config;
            if (!("capturePerformance" in tf)) return;
            const If = kI(tf.capturePerformance) && !!tf.capturePerformance.web_vitals,
              bf = kI(tf.capturePerformance) ? tf.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [vf]: If
            }), this._instance.persistence.register({
              [xf]: bf
            })), this._enabledServerSide = If, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(ff) {
            var tf;
            const If = cI.__PosthogExtensions__,
              bf = this._callbackFlavor,
              ef = null == If ? void 0 : If.postHogWebVitalsCallbacksByFlavor;
            (null == ef ? void 0 : ef[bf]) || "web-vitals" === bf && lI(ef) && (null == If ? void 0 : If.postHogWebVitalsCallbacks) ? ff() : null == If || null === (tf = If.loadExternalDependency) || void 0 === tf || tf.call(If, this._instance, bf, (tf => {
              tf ? zD.error("failed to load script", tf) : ff()
            }))
          }
          _maskedURL(ff) {
            const tf = ff || (null == Ht ? void 0 : Ht.location.href);
            if (!tf) return void zD.error("Could not determine current URL");
            const If = this._instance.config.disable_capture_url_hashes ? ze(tf) : tf,
              bf = this._instance.config.custom_personal_data_properties,
              ef = this._instance.config.mask_personal_data_properties ? [...Wa, ...bf || []] : [];
            return ia(If, ef, ga)
          }
        }
      },
      vz = {
        exceptionObserver: class {
          constructor(ff) {
            var tf;
            this._startCapturing = () => {
              var ff;
              if (!Ht || !this.isEnabled || !(null === (ff = cI.__PosthogExtensions__) || void 0 === ff ? void 0 : ff.errorWrappingFunctions)) return;
              const tf = cI.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                If = cI.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                bf = cI.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = tf(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = If(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = bf(this.captureException.bind(this)))
              } catch (ff) {
                aD.error("failed to start", ff), this._stopCapturing()
              }
            }, this._instance = ff, this._remoteEnabled = !!(null === (tf = this._instance.persistence) || void 0 === tf ? void 0 : tf.props[yf]), this._rateLimiter = new FI(re(re({}, function() {
              let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var tf, If, bf, ef;
              return {
                refillRate: null !== (tf = null !== (If = ff.exceptionRateLimiterRefillRate) && void 0 !== If ? If : ff.__exceptionRateLimiterRefillRate) && void 0 !== tf ? tf : 1,
                bucketSize: null !== (bf = null !== (ef = ff.exceptionRateLimiterBucketSize) && void 0 !== ef ? ef : ff.__exceptionRateLimiterBucketSize) && void 0 !== bf ? bf : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: aD
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const ff = this._instance.config.capture_exceptions;
            let tf = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return kI(ff) ? tf = re(re({}, tf), ff) : (lI(ff) ? this._remoteEnabled : ff) && (tf = re(re({}, tf), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), tf
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (aD.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(ff) {
            var tf, If, bf;
            (null === (tf = cI.__PosthogExtensions__) || void 0 === tf ? void 0 : tf.errorWrappingFunctions) ? ff(): null === (If = cI.__PosthogExtensions__) || void 0 === If || null === (bf = If.loadExternalDependency) || void 0 === bf || bf.call(If, this._instance, "exception-autocapture", (tf => {
              if (tf) return aD.error("failed to load script", tf);
              ff()
            }))
          }
          _stopCapturing() {
            var ff, tf, If;
            null === (ff = this._unwrapOnError) || void 0 === ff || ff.call(this), this._unwrapOnError = void 0, null === (tf = this._unwrapUnhandledRejection) || void 0 === tf || tf.call(this), this._unwrapUnhandledRejection = void 0, null === (If = this._unwrapConsoleError) || void 0 === If || If.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(ff) {
            if (!ff.ok) return;
            const tf = ff.config;
            "autocaptureExceptions" in tf && (this._remoteEnabled = !!tf.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [yf]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(ff) {
            try {
              var tf, If, bf;
              const ef = null !== (tf = null == ff || null === (If = ff.$exception_list) || void 0 === If || null === (If = If[0]) || void 0 === If ? void 0 : If.type) && void 0 !== tf ? tf : "Exception";
              if (this._rateLimiter.consumeRateLimit(ef)) return void aD.info("Skipping exception capture because of client rate limiting.", {
                exception: ef
              });
              null === (bf = this._instance.exceptions) || void 0 === bf || bf.sendExceptionEvent(ff)
            } catch (ff) {}
          }
        },
        exceptions: class {
          constructor(ff) {
            var tf, If;
            this._suppressionRules = [], this._errorPropertiesBuilder = new Qe([new pe, new EL, new He, new Fe, new LL, new eL, new tL, new nL], function(ff) {
              for (var tf = arguments.length, If = new Array(tf > 1 ? tf - 1 : 0), bf = 1; bf < tf; bf++) If[bf - 1] = arguments[bf];
              return function(tf) {
                let bf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const ef = [],
                  Lf = tf.split("\n"),
                  nf = Math.min(Lf.length, bf + 1e3),
                  Ef = [];
                for (let sf = bf; nf > sf; sf++) {
                  const tf = Lf[sf];
                  if (tf.length > 1024) continue;
                  const bf = Ge.test(tf) ? tf.replace(Ge, "$1") : tf;
                  if (!bf.match(/\S*Error: /)) {
                    for (const tf of If) {
                      const If = tf(bf, ff);
                      if (If) {
                        ef.push(If);
                        const ff = xe(ef);
                        if (ff) {
                          for (let tf = Ef.length - 1; tf >= 0; tf--) {
                            const If = Ef[tf];
                            if (ff.start >= If.start + If.length) break;
                            Ef.pop()
                          }
                          Ef.push(ff)
                        }
                        break
                      }
                    }
                    if (qe(ef, Ef) >= 50) break
                  }
                }
                const af = [...Ef].sort(((ff, tf) => tf.start - ff.start)),
                  df = af[af.length - 1];
                if (df) {
                  const ff = Me(ef, df);
                  ef.splice(df.start - ff, ff);
                  for (const tf of af) tf.start -= ff
                }
                for (const ff of af) ie(ef, ff);
                return Ef.some((ff => 0 === ff.start && ef.length === ff.length)) && function(ff) {
                    const tf = ff.map((ff => `${ff.function}|${ff.filename}|${ff.lineno}|${ff.colno}|${ff.module}`));
                    let If = 0;
                    for (let bf = 1; tf.length > bf; bf++) ge(tf, bf, If) && (If = bf);
                    ff.push(...ff.splice(0, If))
                  }(ef),
                  function(ff) {
                    if (!ff.length) return [];
                    const tf = Array.from(ff);
                    return tf.reverse(), tf.slice(0, 50).map((ff => {
                      return re(re({}, ff), {}, {
                        filename: ff.filename || (If = tf, If[If.length - 1] || {}).filename,
                        function: ff.function || "?"
                      });
                      var If
                    }))
                  }(ef)
              }
            }("web:javascript", me, Ne)), this._instance = ff, this._suppressionRules = null !== (tf = null === (If = this._instance.persistence) || void 0 === If ? void 0 : If.get_property("$error_tracking_suppression_rules")) && void 0 !== tf ? tf : [], this._exceptionStepsConfig = DL(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new zL(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = DL(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(ff) {
            var tf, If, bf;
            if (!ff.ok) return;
            const ef = ff.config;
            if (!("errorTracking" in ef)) return;
            const Lf = null !== (tf = null === (If = ef.errorTracking) || void 0 === If ? void 0 : If.suppressionRules) && void 0 !== tf ? tf : [],
              nf = null === (bf = ef.errorTracking) || void 0 === bf ? void 0 : bf.captureExtensionExceptions;
            this._suppressionRules = Lf, this._instance.persistence && this._instance.persistence.register({
              [mf]: this._suppressionRules,
              [hf]: nf
            })
          }
          get _captureExtensionExceptions() {
            var ff;
            const tf = !!this._instance.get_property(hf),
              If = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (ff = null != If ? If : tf) && void 0 !== ff && ff
          }
          buildProperties(ff, tf) {
            return this._errorPropertiesBuilder.buildFromUnknown(ff, {
              syntheticException: null == tf ? void 0 : tf.syntheticException,
              mechanism: {
                handled: null == tf ? void 0 : tf.handled
              }
            })
          }
          addExceptionStep(ff, tf) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!BI(ff) || 0 === ff.trim().length) return void Iz.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: If,
                droppedKeys: bf
              } = function(ff) {
                if (!ff) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const tf = [];
                return {
                  sanitizedProperties: Object.keys(ff).reduce(((If, bf) => cL.has(bf) ? (tf.push(bf), If) : (If[bf] = ff[bf], If)), {}),
                  droppedKeys: tf
                }
              }(this._coerceExceptionStepProperties(tf));
              bf.length > 0 && Iz.warn("Ignoring reserved exception step fields", {
                droppedKeys: bf
              }), this._exceptionStepsBuffer.add(re({
                [aL]: ff,
                [dL]: (new Date).toISOString()
              }, If))
            } catch (ff) {
              Iz.error("Failed to add exception step. Ignoring breadcrumb.", ff)
            }
          }
          sendExceptionEvent(ff) {
            try {
              const tf = ff.$exception_list;
              if (this._isExceptionList(tf)) {
                if (this._matchesSuppressionRule(tf)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void Iz.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(tf)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void Iz.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(tf)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void Iz.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(tf)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void Iz.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const If = this._exceptionStepsConfig.enabled && AI(ff.$exception_steps) ? this._addBufferedExceptionSteps(ff) : ff,
                bf = function() {
                  if ("u" > typeof process) {
                    var ff;
                    const tf = null === (ff = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === ff ? void 0 : ff.trim();
                    if (tf) return tf
                  }
                  const tf = globalThis._posthogReleaseId;
                  return "string" == typeof tf && tf.length > 0 ? tf : void 0
                }();
              bf && (If.$release_id = bf);
              try {
                const ff = this._instance.capture("$exception", If, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return ff && this._exceptionStepsBuffer.clear(), ff
              } catch (ff) {
                return tz(ff) || Iz.error("Failed to capture exception event. Dropping this exception.", ff), void this._exceptionStepsBuffer.clear()
              }
            } catch (ff) {
              return void(tz(ff) || Iz.error("Failed to process exception event. Ignoring this exception.", ff))
            }
          }
          _addBufferedExceptionSteps(ff) {
            try {
              const tf = this._exceptionStepsBuffer.getAttachable();
              return 0 === tf.length ? ff : re(re({}, ff), {}, {
                $exception_steps: tf
              })
            } catch (ef) {
              return Iz.error("Failed to read buffered exception steps. Capturing exception without steps.", ef), ff
            }
          }
          _addDroppedExceptionStep(ff) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [aL]: ff,
              [dL]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(ff) {
            return kI(ff) ? re({}, ff) : {}
          }
          _getExceptionStepsConfig() {
            var ff, tf;
            return null !== (ff = null === (tf = this._instance.config.error_tracking) || void 0 === tf ? void 0 : tf.exception_steps) && void 0 !== ff ? ff : {}
          }
          _matchesSuppressionRule(ff) {
            if (0 === ff.length) return !1;
            try {
              const tf = ff.reduce(((ff, tf) => {
                let {
                  type: If,
                  value: bf
                } = tf;
                return BI(If) && If.length > 0 && ff.$exception_types.push(If), BI(bf) && bf.length > 0 && ff.$exception_values.push(bf), ff
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((ff => {
                const If = ff.values.map((ff => {
                  const If = ds[ff.operator],
                    bf = tf[ff.key];
                  if (!If || !bf) return !1;
                  const ef = TI(ff.value) ? ff.value : [ff.value];
                  return ef.length > 0 && If(ef, bf)
                }));
                return "OR" === ff.type ? If.some(Boolean) : If.every(Boolean)
              }))
            } catch (ff) {
              return Iz.warn("Failed to evaluate suppression rules. Capturing the exception.", ff), !1
            }
          }
          _isExtensionException(ff) {
            const tf = ff.flatMap((ff => {
                var tf, If;
                return null !== (tf = null === (If = ff.stacktrace) || void 0 === If ? void 0 : If.frames) && void 0 !== tf ? tf : []
              })),
              If = tf.filter((ff => {
                let {
                  filename: tf
                } = ff;
                return !!tf && Lz.some((ff => tf.startsWith(ff)))
              }));
            return 0 !== If.length && (!If.every((ff => {
              let {
                filename: tf
              } = ff;
              return !!tf && tf.startsWith(bz)
            })) || ff.some((ff => {
              let {
                type: tf,
                value: If
              } = ff;
              return "NoResponse" === tf || BI(If) && ez.some((ff => {
                let {
                  value: tf,
                  exact: bf
                } = ff;
                return bf ? If === tf : If.includes(tf)
              }))
            })) && !tf.some((ff => {
              let {
                in_app: tf,
                filename: If
              } = ff;
              return tf && !(null == If ? void 0 : If.startsWith(bz))
            })))
          }
          _isInjectedBrowserScriptException(ff) {
            return ff.some((ff => {
              let {
                value: tf
              } = ff;
              return BI(tf) && nz.some((ff => tf.includes(ff)))
            }))
          }
          _isPostHogException(ff) {
            if (ff.length > 0) {
              var tf, If, bf, ef;
              const Lf = null !== (tf = null === (If = ff[0].stacktrace) || void 0 === If ? void 0 : If.frames) && void 0 !== tf ? tf : [],
                nf = Lf[Lf.length - 1];
              return null !== (bf = null == nf || null === (ef = nf.filename) || void 0 === ef ? void 0 : ef.includes("posthog.com/static")) && void 0 !== bf && bf
            }
            return !1
          }
          _isExceptionList(ff) {
            return !AI(ff) && TI(ff)
          }
        }
      },
      Nz = re({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(ff) {
            this._productTourManager = null, this._cachedTours = null, this._instance = ff
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(ff) {
            if (!ff.ok) return;
            const tf = ff.config;
            if ("productTours" in tf) {
              var If, bf;
              if (this._persistence && this._persistence.register({
                  [Gf]: !!tf.productTours
                }), !KD(this._instance)) return !this._productTourManager && AI(null === (If = this._persistence) || void 0 === If ? void 0 : If.props.ph_product_tours) || kD.info("product tours disabled; stopping and clearing cached tours"), null === (bf = this._productTourManager) || void 0 === bf || bf.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && KD(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(ff) {
            var tf, If, bf;
            (null === (tf = cI.__PosthogExtensions__) || void 0 === tf ? void 0 : tf.generateProductTours) ? ff(): null === (If = cI.__PosthogExtensions__) || void 0 === If || null === (bf = If.loadExternalDependency) || void 0 === bf || bf.call(If, this._instance, "product-tours", (tf => {
              tf ? kD.error("Could not load product tours script", tf) : ff()
            }))
          }
          _startProductTours() {
            var ff;
            !this._productTourManager && (null === (ff = cI.__PosthogExtensions__) || void 0 === ff ? void 0 : ff.generateProductTours) && (this._productTourManager = cI.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(ff) {
            let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (TI(this._cachedTours) && !tf) return void ff(this._cachedTours, {
              isLoaded: !0
            });
            const If = this._persistence;
            if (If) {
              const bf = If.props[ut];
              if (TI(bf) && !tf) return this._cachedTours = bf, void ff(bf, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: tf => {
                if (!KD(this._instance)) return void ff([], {
                  isLoaded: !0
                });
                const bf = tf.statusCode;
                if (200 !== bf || !tf.json) {
                  const If = `Product Tours API could not be loaded, status: ${bf}`;
                  return 0 === bf ? tf.error || kD.warn(If) : kD.error(If), void ff([], {
                    isLoaded: !1,
                    error: If
                  })
                }
                const ef = TI(tf.json.product_tours) ? tf.json.product_tours : [];
                this._cachedTours = ef, If && If.register({
                  [ut]: ef
                }), ff(ef, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(ff) {
            AI(this._productTourManager) ? ff([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(ff)
          }
          showProductTour(ff) {
            var tf;
            null === (tf = this._productTourManager) || void 0 === tf || tf.showTourById(ff)
          }
          previewTour(ff) {
            this._productTourManager ? this._productTourManager.previewTour(ff) : this._loadScript((() => {
              var tf;
              this._startProductTours(), null === (tf = this._productTourManager) || void 0 === tf || tf.previewTour(ff)
            }))
          }
          dismissProductTour() {
            var ff;
            null === (ff = this._productTourManager) || void 0 === ff || ff.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var ff;
            null === (ff = this._productTourManager) || void 0 === ff || ff.nextStep()
          }
          previousStep() {
            var ff;
            null === (ff = this._productTourManager) || void 0 === ff || ff.previousStep()
          }
          clearCache() {
            var ff;
            this._cachedTours = null, null === (ff = this._persistence) || void 0 === ff || ff.unregister("ph_product_tours")
          }
          resetTour(ff) {
            var tf;
            null === (tf = this._productTourManager) || void 0 === tf || tf.resetTour(ff)
          }
          resetAllTours() {
            var ff;
            null === (ff = this._productTourManager) || void 0 === ff || ff.resetAllTours()
          }
          cancelPendingTour(ff) {
            var tf;
            null === (tf = this._productTourManager) || void 0 === tf || tf.cancelPendingTour(ff)
          }
        }
      }, yz),
      Gz = {
        siteApps: class {
          constructor(ff) {
            this._instance = ff, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(ff, tf) {
            if (!tf) return;
            const If = this.globalsForEvent(tf);
            this._bufferedInvocations.push(If), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var ff;
            return null === (ff = cI._POSTHOG_REMOTE_CONFIG) || void 0 === ff || null === (ff = ff[this._instance.config.token]) || void 0 === ff ? void 0 : ff.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const ff = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                ff(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(ff) {
            var tf, If, bf, ef, Lf, nf, Ef;
            if (!ff) throw new Error("Event payload is required");
            const af = {},
              df = this._instance.get_property("$groups") || [],
              sf = this._instance.get_property("$stored_group_properties") || {};
            for (const [uf, Xf] of Object.entries(sf)) af[uf] = {
              id: df[uf],
              type: uf,
              properties: Xf
            };
            const {
              $set_once: Df,
              $set: zf
            } = ff;
            return {
              event: re(re({}, QL(ff, lD)), {}, {
                properties: re(re(re({}, ff.properties), zf ? {
                  $set: re(re({}, null !== (tf = null === (If = ff.properties) || void 0 === If ? void 0 : If.$set) && void 0 !== tf ? tf : {}), zf)
                } : {}), Df ? {
                  $set_once: re(re({}, null !== (bf = null === (ef = ff.properties) || void 0 === ef ? void 0 : ef.$set_once) && void 0 !== bf ? bf : {}), Df)
                } : {}),
                elements_chain: null !== (Lf = null === (nf = ff.properties) || void 0 === nf ? void 0 : nf.$elements_chain) && void 0 !== Lf ? Lf : "",
                distinct_id: null === (Ef = ff.properties) || void 0 === Ef ? void 0 : Ef.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: af
            }
          }
          _prepareElementForSiteApp(ff) {
            var tf;
            const If = null === (tf = ff.tagName) || void 0 === tf ? void 0 : tf.toLowerCase();
            return "style" === If && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(ff) || (BD.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === If && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(ff) || (BD.error("prepare_external_dependency_script returned null"), null) : ff
          }
          _patchSiteAppElementInsertionMethods() {
            var ff, tf, If, bf, ef, Lf, nf, Ef;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const af = null == II ? void 0 : II.defaultView,
              df = null == af || null === (ff = af.Node) || void 0 === ff ? void 0 : ff.prototype;
            if (!af || !df) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const sf = [],
              Df = this,
              zf = new WeakSet,
              uf = (ff, tf, If) => {
                if (!(null == ff ? void 0 : ff[tf])) return;
                const bf = ff[tf];
                ff[tf] = If(bf), sf.push((() => {
                  ff[tf] = bf
                }))
              },
              Xf = ff => {
                if (zf.has(ff)) return ff;
                const tf = Df._prepareElementForSiteApp(ff);
                return tf && zf.add(tf), tf
              },
              of = ff => ff.map((ff => "string" == typeof ff ? ff : Xf(ff))).filter((ff => !YI(ff)));
            return uf(df, "appendChild", (ff => function(tf) {
              const If = Xf(tf);
              return If ? ff.call(this, If) : tf
            })), uf(df, "insertBefore", (ff => function(tf, If) {
              const bf = Xf(tf);
              return bf ? ff.call(this, bf, If) : tf
            })), uf(df, "replaceChild", (ff => function(tf, If) {
              const bf = Xf(tf);
              return bf ? ff.call(this, bf, If) : If
            })), [null === (tf = af.Element) || void 0 === tf ? void 0 : tf.prototype, null === (If = af.Document) || void 0 === If ? void 0 : If.prototype, null === (bf = af.DocumentFragment) || void 0 === bf ? void 0 : bf.prototype].forEach((ff => {
              uf(ff, "append", (ff => function() {
                for (var tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
                return ff.apply(this, of(If))
              })), uf(ff, "prepend", (ff => function() {
                for (var tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
                return ff.apply(this, of(If))
              }))
            })), [null === (ef = af.Element) || void 0 === ef ? void 0 : ef.prototype, null === (Lf = af.CharacterData) || void 0 === Lf ? void 0 : Lf.prototype, null === (nf = af.DocumentType) || void 0 === nf ? void 0 : nf.prototype].forEach((ff => {
              uf(ff, "before", (ff => function() {
                for (var tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
                return ff.apply(this, of(If))
              })), uf(ff, "after", (ff => function() {
                for (var tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
                return ff.apply(this, of(If))
              })), uf(ff, "replaceWith", (ff => function() {
                for (var tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
                const ef = of(If);
                return If.length && !ef.length ? void 0 : ff.apply(this, ef)
              }))
            })), uf(null === (Ef = af.Element) || void 0 === Ef ? void 0 : Ef.prototype, "insertAdjacentElement", (ff => function(tf, If) {
              const bf = Xf(If);
              return bf ? ff.call(this, tf, bf) : null
            })), this._restoreSiteAppElementPatches = () => {
              sf.forEach((ff => ff())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let ff = !1;
            return () => {
              var tf;
              ff || (ff = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (tf = this._restoreSiteAppElementPatches) || void 0 === tf || tf.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(ff) {
            let tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const If = this._patchSiteAppElementInsertionMethods();
            try {
              const bf = ff(If);
              return tf && If(), bf
            } catch (ff) {
              throw If(), ff
            }
          }
          setupSiteApp(ff) {
            const tf = this.apps[ff.id],
              If = () => {
                var If;
                !tf.errored && this._bufferedInvocations.length && (BD.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${ff.id}`), this._bufferedInvocations.forEach((ff => this._runWithPreparedSiteAppElements((() => {
                  var If;
                  return null === (If = tf.processEvent) || void 0 === If ? void 0 : If.call(tf, ff)
                })))), tf.processedBuffer = !0), Object.values(this.apps).every((ff => ff.processedBuffer || ff.errored)) && (null === (If = this._stopBuffering) || void 0 === If || If.call(this))
              };
            let bf = !1;
            const ef = ef => {
              tf.errored = !ef, tf.loaded = !0, BD.info(`Site app with id ${ff.id} ${ef?"loaded":"errored"}`), bf && If()
            };
            try {
              const {
                processEvent: If
              } = this._runWithPreparedSiteAppElements((tf => ff.init({
                posthog: this._instance,
                callback(ff) {
                  tf(), ef(ff)
                }
              })), !1);
              If && (tf.processEvent = If), bf = !0
            } catch (tf) {
              BD.error(QD + ff.id, tf), ef(!1)
            }
            if (bf && tf.loaded) try {
              If()
            } catch (If) {
              BD.error(`Error while processing buffered events PostHog app with config id ${ff.id}`, If), tf.errored = !0
            }
          }
          _setupSiteApps() {
            const ff = this.siteAppLoaders || [];
            for (const tf of ff) this.apps[tf.id] = {
              id: tf.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const tf of ff) this.setupSiteApp(tf)
          }
          _onCapturedEvent(ff) {
            if (0 === Object.keys(this.apps).length) return;
            const tf = this.globalsForEvent(ff);
            for (const If of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var ff;
                return null === (ff = If.processEvent) || void 0 === ff ? void 0 : ff.call(If, tf)
              }))
            } catch (tf) {
              BD.error(`Error while processing event ${ff.event} for site app ${If.id}`, tf)
            }
          }
          onRemoteConfig(ff) {
            var tf, If, bf;
            if (null === (tf = this.siteAppLoaders) || void 0 === tf ? void 0 : tf.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (ff => this._onCapturedEvent(ff)))) : void BD.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (If = this._stopBuffering) || void 0 === If || If.call(this), !ff.ok) return;
            const ef = ff.config;
            if (null === (bf = ef.siteApps) || void 0 === bf ? void 0 : bf.length)
              if (this.isEnabled)
                for (const {
                    id: Ef,
                    url: af
                  }
                  of ef.siteApps) {
                  var Lf, nf;
                  cI[`__$$ph_site_app_${Ef}`] = this._instance, null === (Lf = cI.__PosthogExtensions__) || void 0 === Lf || null === (nf = Lf.loadSiteApp) || void 0 === nf || nf.call(Lf, this._instance, af, (ff => {
                    if (ff) return BD.error(QD + Ef, ff)
                  }))
                } else BD.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      Zz = {
        tracingHeaders: class {
          constructor(ff) {
            this._instance = ff, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const ff = this._syncHostnamesForPatch();
              var tf, If;
              ff ? (lI(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (tf = cI.__PosthogExtensions__) || void 0 === tf || null === (tf = tf.tracingHeadersPatchFns) || void 0 === tf ? void 0 : tf._patchXHR(ff, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), lI(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (If = cI.__PosthogExtensions__) || void 0 === If || null === (If = If.tracingHeadersPatchFns) || void 0 === If ? void 0 : If._patchFetch(ff, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(ff) {
            var tf, If, bf;
            (null === (tf = cI.__PosthogExtensions__) || void 0 === tf ? void 0 : tf.tracingHeadersPatchFns) ? ff(): null === (If = cI.__PosthogExtensions__) || void 0 === If || null === (bf = If.loadExternalDependency) || void 0 === bf || bf.call(If, this._instance, "tracing-headers", (tf => {
              if (tf) return DD.error("failed to load script", tf);
              ff()
            }))
          }
          _getConfiguredHostnames() {
            var ff, tf;
            return null !== (ff = null !== (tf = this._instance.config.tracing_headers) && void 0 !== tf ? tf : this._instance.config.addTracingHeaders) && void 0 !== ff ? ff : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const ff = this._getConfiguredHostnames();
            return TI(ff) ? (TI(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...ff) : this._hostnamesForPatch = [...ff], ff.length > 0 ? this._hostnamesForPatch : void 0) : (TI(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = ff || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var ff, tf;
            null === (ff = this._restoreXHRPatch) || void 0 === ff || ff.call(this), null === (tf = this._restoreFetchPatch) || void 0 === tf || tf.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      xz = re({
        surveys: class extends VD {
          constructor(ff) {
            var tf;
            super(new hD(ff), (tf = ff, {
              get projectToken() {
                return tf.config.token
              },
              kv: new mD(tf)
            })), this._instance = ff
          }
          _sendSurveysRequest(ff, tf) {
            const If = tf.query ? Ac(ff, tf.query) : ff;
            return new Promise((ff => {
              var bf;
              this._instance._send_request({
                method: tf.method,
                url: this._instance.requestRouter.endpointFor(null !== (bf = tf.target) && void 0 !== bf ? bf : "api", If),
                data: tf.body,
                headers: tf.headers,
                timeout: tf.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: tf.transport,
                compression: tf.compression,
                timestampMode: tf.sentAt,
                callback: ff
              })
            }))
          }
        }
      }, yz),
      iz = {
        toolbar: class {
          constructor(ff) {
            this.instance = ff
          }
          _setToolbarState(ff) {
            cI.ph_toolbar_state = ff
          }
          _getToolbarState() {
            var ff;
            return null !== (ff = cI.ph_toolbar_state) && void 0 !== ff ? ff : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var bf, ef;
            if (tE(this.instance.config)) return !1;
            if (!Ht || !II) return !1;
            ff = null !== (bf = ff) && void 0 !== bf ? bf : Ht.location, If = null !== (ef = If) && void 0 !== ef ? ef : Ht.history;
            try {
              if (!tf) {
                try {
                  Ht.localStorage.setItem("test", "test"), Ht.localStorage.removeItem("test")
                } catch (ff) {
                  return !1
                }
                tf = null == Ht ? void 0 : Ht.localStorage
              }
              const bf = vD || Ma(ff.hash, "__posthog") || Ma(ff.hash, "state");
              let ef;
              const Lf = bf ? ue((() => JSON.parse(atob(decodeURIComponent(bf))))) || ue((() => JSON.parse(decodeURIComponent(bf)))) : null;
              return Lf && "ph_authorize" === Lf.action ? (ef = Lf, ef.source = "url", ef && Object.keys(ef).length > 0 && (Lf.desiredHash ? ff.hash = Lf.desiredHash : If ? If.replaceState(If.state, "", ff.pathname + ff.search) : ff.hash = "")) : (ef = JSON.parse(tf.getItem(ND) || "{}"), ef.source = "localstorage", delete ef.userIntent), !(!ef.token || this.instance.config.token !== ef.token || (this.loadToolbar(ef), 0))
            } catch (ff) {
              return !1
            }
          }
          _callLoadToolbar(ff) {
            const tf = cI.ph_load_toolbar || cI.ph_load_editor;
            !AI(tf) && OI(tf) ? tf(ff, this.instance) : GD.warn("No toolbar load function found")
          }
          loadToolbar(ff) {
            const tf = !!(null == II ? void 0 : II.getElementById("__POSTHOG_TOOLBAR__"));
            if (!Ht || tf) return !1;
            const If = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              bf = re(re({
                token: this.instance.config.token
              }, ff), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, If ? {
                instrument: !1
              } : {});
            if (Ht.localStorage.setItem(ND, JSON.stringify(re(re({}, bf), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(bf);
            else if (0 === this._getToolbarState()) {
              var ef, Lf;
              this._setToolbarState(1), null === (ef = cI.__PosthogExtensions__) || void 0 === ef || null === (Lf = ef.loadExternalDependency) || void 0 === Lf || Lf.call(ef, this.instance, "toolbar", (ff => {
                if (ff) return GD.error("[Toolbar] Failed to load", ff), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(bf)
              })), fE(Ht, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(bf)
              }))
            }
            return !0
          }
          _loadEditor(ff) {
            return this.loadToolbar(ff)
          }
          maybeLoadEditor() {
            let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(ff, tf, If)
          }
        }
      },
      Mz = re({
        experiments: class ff {
          get _config() {
            return this._instance.config
          }
          constructor(tf) {
            var If = this;
            this._instance = tf, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let tf = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              If.getWebExperiments((tf => {
                ff._logInfo("retrieved web experiments from the server"), If._flagToExperiments = new Map, tf.forEach((tf => {
                  if (tf.feature_flag_key) {
                    var bf;
                    If._flagToExperiments && (ff._logInfo("setting flag key ", tf.feature_flag_key, " to web experiment ", tf), null === (bf = If._flagToExperiments) || void 0 === bf || bf.set(tf.feature_flag_key, tf));
                    const ef = If._instance.getFeatureFlag(tf.feature_flag_key);
                    BI(ef) && tf.variants[ef] && If._applyTransforms(tf.name, ef, tf.variants[ef].transforms)
                  } else if (tf.variants)
                    for (const ef in tf.variants) {
                      const bf = tf.variants[ef];
                      ff._matchesTestVariant(bf, If._instance) && If._applyTransforms(tf.name, ef, bf.transforms)
                    }
                }))
              }), tf)
            }, this._instance.onFeatureFlags((ff => {
              this.onFeatureFlags(ff)
            }))
          }
          initialize() {}
          onFeatureFlags(tf) {
            if (this._is_bot()) ff._logInfo(Ez);
            else if (!this._config.disable_web_experiments) {
              if (AI(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              ff._logInfo("applying feature flags", tf), tf.forEach((ff => {
                var tf;
                if (this._flagToExperiments && (null === (tf = this._flagToExperiments) || void 0 === tf ? void 0 : tf.has(ff))) {
                  var If;
                  const tf = this._instance.getFeatureFlag(ff),
                    bf = null === (If = this._flagToExperiments) || void 0 === If ? void 0 : If.get(ff);
                  tf && (null == bf ? void 0 : bf.variants[tf]) && this._applyTransforms(bf.name, tf, bf.variants[tf].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const tf = ff.getWindowLocation();
            if (null == tf ? void 0 : tf.search) {
              const If = xa(null == tf ? void 0 : tf.search, "__experiment_id"),
                bf = xa(null == tf ? void 0 : tf.search, "__experiment_variant");
              If && bf && (ff._logInfo(`previewing web experiments ${If} && ${bf}`), this.getWebExperiments((ff => {
                this._showPreviewWebExperiment(parseInt(If), bf, ff)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(ff, tf, If) {
            if (this._config.disable_web_experiments && !If) return ff([]);
            const bf = this._instance.get_property("$web_experiments");
            if (bf && !tf) return ff(bf);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: tf => ff(200 === tf.statusCode && tf.json && tf.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(tf, If, bf) {
            const ef = bf.filter((ff => ff.id === tf));
            ef && ef.length > 0 && (ff._logInfo(`Previewing web experiment [${ef[0].name}] with variant [${If}]`), this._applyTransforms(ef[0].name, If, ef[0].variants[If].transforms))
          }
          static _matchesTestVariant(tf, If) {
            return !AI(tf.conditions) && ff._matchUrlConditions(tf, If) && ff._matchUTMConditions(tf)
          }
          static _matchUrlConditions(tf, If) {
            var bf;
            if (AI(tf.conditions) || AI(null === (bf = tf.conditions) || void 0 === bf ? void 0 : bf.url)) return !0;
            const ef = ff.getWindowLocation();
            if (ef) {
              var Lf, nf, Ef;
              const ff = SE(If, ef.href);
              return !(null === (Lf = tf.conditions) || void 0 === Lf ? void 0 : Lf.url) || az[null !== (nf = null === (Ef = tf.conditions) || void 0 === Ef ? void 0 : Ef.urlMatchType) && void 0 !== nf ? nf : "icontains"](tf.conditions.url, ff)
            }
            return !1
          }
          static getWindowLocation() {
            return null == Ht ? void 0 : Ht.location
          }
          static _matchUTMConditions(ff) {
            var tf;
            if (AI(ff.conditions) || AI(null === (tf = ff.conditions) || void 0 === tf ? void 0 : tf.utm)) return !0;
            const If = Fa();
            if (If.utm_source) {
              var bf, ef, Lf, nf, Ef, af, df, sf;
              const tf = !(null === (bf = ff.conditions) || void 0 === bf || null === (bf = bf.utm) || void 0 === bf ? void 0 : bf.utm_campaign) || (null === (ef = ff.conditions) || void 0 === ef || null === (ef = ef.utm) || void 0 === ef ? void 0 : ef.utm_campaign) == If.utm_campaign,
                Df = !(null === (Lf = ff.conditions) || void 0 === Lf || null === (Lf = Lf.utm) || void 0 === Lf ? void 0 : Lf.utm_source) || (null === (nf = ff.conditions) || void 0 === nf || null === (nf = nf.utm) || void 0 === nf ? void 0 : nf.utm_source) == If.utm_source,
                zf = !(null === (Ef = ff.conditions) || void 0 === Ef || null === (Ef = Ef.utm) || void 0 === Ef ? void 0 : Ef.utm_medium) || (null === (af = ff.conditions) || void 0 === af || null === (af = af.utm) || void 0 === af ? void 0 : af.utm_medium) == If.utm_medium,
                uf = !(null === (df = ff.conditions) || void 0 === df || null === (df = df.utm) || void 0 === df ? void 0 : df.utm_term) || (null === (sf = ff.conditions) || void 0 === sf || null === (sf = sf.utm) || void 0 === sf ? void 0 : sf.utm_term) == If.utm_term;
              return tf && zf && uf && Df
            }
            return !1
          }
          static _logInfo(ff) {
            for (var tf = arguments.length, If = new Array(tf > 1 ? tf - 1 : 0), bf = 1; bf < tf; bf++) If[bf - 1] = arguments[bf];
            Nn.info(`[WebExperiments] ${ff}`, If)
          }
          _applyTransforms(tf, If, bf) {
            this._is_bot() ? ff._logInfo(Ez) : "control" !== If ? bf.forEach((bf => {
              if (bf.selector) {
                var ef;
                ff._logInfo(`applying transform of variant ${If} for experiment ${tf} `, bf);
                const Lf = null === (ef = document) || void 0 === ef ? void 0 : ef.querySelectorAll(bf.selector);
                null == Lf || Lf.forEach((ff => {
                  const tf = ff;
                  bf.html && (tf.innerHTML = bf.html), bf.css && tf.setAttribute("style", bf.css)
                }))
              }
            })) : ff._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return tI && this._instance ? bs(tI, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, yz),
      Wz = {
        conversations: class {
          constructor(ff) {
            this._instance = ff, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(ff) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = ff.ok, !ff.ok) return;
            const tf = ff.config.conversations;
            AI(tf) || (jI(tf) ? this._isConversationsEnabled = tf : (this._isConversationsEnabled = tf.enabled, this._remoteConfig = tf), this.loadIfEnabled())
          }
          reset() {
            var ff;
            null === (ff = this._conversationsManager) || void 0 === ff || ff.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (tE(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const ff = null == cI ? void 0 : cI.__PosthogExtensions__;
            if (ff && !lI(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const tf = ff.initConversations;
                  if (tf) return this._completeInitialization(tf), void(this._isInitializing = !1);
                  const If = ff.loadExternalDependency;
                  if (!If) return void this._handleLoadError(Zt);
                  If(this._instance, "conversations", (tf => {
                    tf || !ff.initConversations ? this._handleLoadError("Could not load conversations script", tf) : this._completeInitialization(ff.initConversations), this._isInitializing = !1
                  }))
                } catch (ff) {
                  this._handleLoadError("Error initializing conversations", ff), this._isInitializing = !1
                }
              } else dz.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(ff) {
            if (this._remoteConfig) try {
              this._conversationsManager = ff(this._remoteConfig, this._instance), this._loadFailed = !1, dz.info("Conversations loaded successfully")
            } catch (ff) {
              this._handleLoadError("Error completing conversations initialization", ff)
            } else dz.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(ff, tf) {
            dz.error(ff, tf), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : dz.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !YI(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : tE(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : lI(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? AI(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == cI ? void 0 : cI.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var ff, tf;
            return null !== (ff = null === (tf = this._conversationsManager) || void 0 === tf ? void 0 : tf.isVisible()) && void 0 !== ff && ff
          }
          sendMessage(ff, tf, If) {
            var bf = this;
            return MI((function*() {
              return bf._conversationsManager ? bf._conversationsManager.sendMessage(ff, tf, If) : (dz.warn(cz), null)
            }))()
          }
          getMessages(ff, tf) {
            var If = this;
            return MI((function*() {
              return If._conversationsManager ? If._conversationsManager.getMessages(ff, tf) : (dz.warn(cz), null)
            }))()
          }
          markAsRead(ff) {
            var tf = this;
            return MI((function*() {
              return tf._conversationsManager ? tf._conversationsManager.markAsRead(ff) : (dz.warn(cz), null)
            }))()
          }
          getTickets(ff) {
            var tf = this;
            return MI((function*() {
              return tf._conversationsManager ? tf._conversationsManager.getTickets(ff) : (dz.warn(cz), null)
            }))()
          }
          requestRestoreLink(ff) {
            var tf = this;
            return MI((function*() {
              return tf._conversationsManager ? tf._conversationsManager.requestRestoreLink(ff) : (dz.warn(cz), null)
            }))()
          }
          restoreFromToken(ff) {
            var tf = this;
            return MI((function*() {
              return tf._conversationsManager ? tf._conversationsManager.restoreFromToken(ff) : (dz.warn(cz), null)
            }))()
          }
          restoreFromUrlToken() {
            var ff = this;
            return MI((function*() {
              return ff._conversationsManager ? ff._conversationsManager.restoreFromUrlToken() : (dz.warn(cz), null)
            }))()
          }
          getCurrentTicketId() {
            var ff, tf;
            return null !== (ff = null === (tf = this._conversationsManager) || void 0 === tf ? void 0 : tf.getCurrentTicketId()) && void 0 !== ff ? ff : null
          }
          getWidgetSessionId() {
            var ff, tf;
            return null !== (ff = null === (tf = this._conversationsManager) || void 0 === tf ? void 0 : tf.getWidgetSessionId()) && void 0 !== ff ? ff : null
          }
          _onIdentityChanged() {
            var ff;
            null === (ff = this._conversationsManager) || void 0 === ff || ff.setIdentity()
          }
          _onIdentityCleared() {
            var ff;
            null === (ff = this._conversationsManager) || void 0 === ff || ff.clearIdentity()
          }
        }
      },
      qz = {
        logs: class extends wz {
          constructor(ff) {
            super({
              get() {
                var tf;
                return null == ff || null === (tf = ff.config) || void 0 === tf ? void 0 : tf.logs
              },
              captureHintKey: Zf,
              get remoteConfigWillArrive() {
                var tf, If;
                return !(null === (tf = ff._shouldDisableFlags) || void 0 === tf ? void 0 : tf.call(ff)) || !!(null === (If = cI._POSTHOG_REMOTE_CONFIG) || void 0 === If || null === (If = If[ff.config.token]) || void 0 === If ? void 0 : If.config)
              }
            }, (() => function(ff) {
              var tf;
              const If = {};
              if (If.distinctId = ff.get_distinct_id(), ff.sessionManager) {
                const {
                  sessionId: tf,
                  windowId: bf,
                  sessionStartTimestamp: ef,
                  lastActivityTimestamp: Lf
                } = ff.sessionManager.checkAndGetSessionAndWindowId(!0);
                If.sessionId = tf, If.windowId = bf, AI(ef) || (If.sessionStartTimestamp = ef), AI(Lf) || (If.lastActivityTimestamp = Lf)
              }
              if ((null == cI || null === (tf = cI.location) || void 0 === tf ? void 0 : tf.href) && (If.currentUrl = ff.config.disable_capture_url_hashes ? ze(cI.location.href) : cI.location.href), ff.featureFlags) {
                const tf = ff.featureFlags.getFlags();
                tf && tf.length > 0 && (If.activeFeatureFlags = tf)
              }
              return If
            }(ff))), this._instance = ff, this.name = Bs, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const ff = Gn("[logs]"),
              tf = null == cI ? void 0 : cI.__PosthogExtensions__;
            if (!tf) return void ff.error("PostHog Extensions not found.");
            const If = tf.loadExternalDependency;
            if (If) return ff => {
              If(this._instance, "logs", (If => {
                const bf = tf.logs;
                ff(If, (null == bf ? void 0 : bf.initializeLogs) ? {
                  initialize: ff => bf.initializeLogs(ff),
                  replay(ff, tf) {
                    var If;
                    return null === (If = bf.replayConsoleBuffer) || void 0 === If ? void 0 : If.call(bf, ff, tf)
                  }
                } : void 0)
              }))
            };
            ff.error(Zt)
          }
        }
      },
      gz = {
        metrics: class {
          constructor(ff) {
            this._instance = ff, this._logger = Gn("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var ff;
            if (this._disposed) return;
            const tf = !!(null === (ff = this._instance.config.metrics) || void 0 === ff ? void 0 : ff.network);
            tf && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (ff => {
              let tf = !0;
              const If = () => tf ? (ff => {
                  var tf;
                  const If = null === (tf = ff.config.metrics) || void 0 === tf ? void 0 : tf.network;
                  return !0 === If ? {} : If || void 0
                })(ff) : void 0,
                bf = lz(ff, If),
                ef = Bz(ff, If);
              return () => {
                tf = !1, bf(), ef()
              }
            })(this._instance) : !tf && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var ff;
            const tf = null === (ff = this._instance) || void 0 === ff || null === (ff = ff.config) || void 0 === ff ? void 0 : ff.metrics;
            var If;
            return this._core && this._resolvedFrom === tf || (null === (If = this._core) || void 0 === If || If.reset(), this._resolvedFrom = tf, this._core = new hn(this._createHost(), function(ff) {
              var tf, If, bf, ef, Lf;
              const nf = null == ff ? void 0 : ff.resourceAttributes;
              return {
                serviceName: null !== (tf = null == nf ? void 0 : nf["service.name"]) && void 0 !== tf ? tf : null == ff ? void 0 : ff.serviceName,
                serviceVersion: null !== (If = null == nf ? void 0 : nf["service.version"]) && void 0 !== If ? If : null == ff ? void 0 : ff.serviceVersion,
                environment: null !== (bf = null == nf ? void 0 : nf["deployment.environment"]) && void 0 !== bf ? bf : null == ff ? void 0 : ff.environment,
                resourceAttributes: nf,
                beforeSend: null == ff ? void 0 : ff.beforeSend,
                flushIntervalMs: null !== (ef = null == ff ? void 0 : ff.flushIntervalMs) && void 0 !== ef ? ef : 1e4,
                maxSeriesPerFlush: null !== (Lf = null == ff ? void 0 : ff.maxSeriesPerFlush) && void 0 !== Lf ? Lf : 1e3
              }
            }(tf), this._logger)), this._core
          }
          count(ff) {
            let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              If = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(ff, tf, If)
          }
          gauge(ff, tf, If) {
            this._getCore().gauge(ff, tf, If)
          }
          histogram(ff, tf, If) {
            this._getCore().histogram(ff, tf, If)
          }
          flush(ff) {
            if (!this._core) return Promise.resolve();
            if (ff) {
              const tf = this._core.drainWindow();
              return tf && this._sendMetricsBatch(tf, ff), Promise.resolve()
            }
            return this._core.flush().catch((ff => this._logger.error("PostHog metrics flush failed:", ff)))
          }
          reset() {
            var ff;
            null === (ff = this._core) || void 0 === ff || ff.reset()
          }
          dispose() {
            var ff, tf;
            this._disposed = !0, null === (ff = this._stopNetworkMetrics) || void 0 === ff || ff.call(this), this._stopNetworkMetrics = void 0, null === (tf = this._core) || void 0 === tf || tf.reset()
          }
          _createHost() {
            const ff = this._instance,
              tf = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !ff.is_capturing()
              },
              _sendMetricsBatch: ff => tf._sendMetricsBatch(ff),
              getLibraryId: () => Lf.LIB_NAME,
              getLibraryVersion: () => Lf.LIB_VERSION
            }
          }
          _sendMetricsBatch(ff, tf) {
            return new Promise((If => {
              let bf = !1;
              const ef = ff => {
                  bf || (bf = !0, clearTimeout(Lf), If(ff))
                },
                Lf = setTimeout((() => ef({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(re(re({
                method: "POST",
                url: this._metricsUrl(),
                data: ff,
                compression: "best-available",
                batchKey: "metrics"
              }, tf && {
                transport: tf
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(ff) {
                  const tf = ff.statusCode;
                  if (tf >= 200 && 300 > tf) ef({
                    kind: "ok"
                  });
                  else if (413 === tf) ef({
                    kind: "too-large"
                  });
                  else if (0 !== tf && 408 !== tf && 429 !== tf && 500 > tf) ef({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${tf}`)
                  });
                  else {
                    var If;
                    ef({
                      kind: "retry-later",
                      error: null !== (If = ff.error) && void 0 !== If ? If : new Error(`metrics request failed with status ${tf}`)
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
      pz = {
        webMCP: class {
          constructor(ff) {
            this._instance = ff, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const ff = null == II ? void 0 : II.modelContext;
            if (!ff || !OI(ff.registerTool)) return;
            const tf = Qz.get(ff);
            if (tf) return tf.instances.add(this._instance), void(this._isPatched = !0);
            const If = {
                instances: new Set([this._instance])
              },
              bf = ff.registerTool,
              ef = this;
            sD(ff, "registerTool", (ff => {
              const tf = ff;
              return function(ff) {
                let bf = ff;
                for (var Lf = arguments.length, nf = new Array(Lf > 1 ? Lf - 1 : 0), Ef = 1; Ef < Lf; Ef++) nf[Ef - 1] = arguments[Ef];
                try {
                  bf = ef._wrapTool(ff, If)
                } catch (If) {
                  return tf.call(this, ff, ...nf)
                }
                return tf.call(this, bf, ...nf)
              }
            })), ff.registerTool !== bf && (Qz.set(ff, If), this._isPatched = !0)
          }
          _wrapTool(ff, tf) {
            if (!ff || !OI(ff.execute)) return ff;
            const If = ff.execute,
              bf = this,
              {
                tool: ef,
                injected: Lf
              } = function(ff, tf) {
                const If = {
                    intent: !1,
                    model: !1
                  },
                  bf = ff.inputSchema;
                if (! function(ff) {
                    return !!lI(ff) || kI(ff) && Object.keys(ff).every((ff => Yz.has(ff) || ff.startsWith("x-"))) && !0 !== ff.additionalProperties && !kI(ff.additionalProperties) && (!ff.type || "object" === ff.type) && (!ff.properties || kI(ff.properties)) && (!ff.required || TI(ff.required))
                  }(bf)) return {
                  tool: jz(ff),
                  injected: If
                };
                const ef = (null == bf ? void 0 : bf.properties) || {},
                  Lf = ff => Vz(ef, ff) || TI(null == bf ? void 0 : bf.required) && bf.required.includes(ff);
                if (If.intent = tf.intent && !Lf("context"), If.model = tf.model && !Lf("llm_model"), !If.intent && !If.model) return {
                  tool: jz(ff),
                  injected: If
                };
                const nf = re({}, ef),
                  Ef = TI(null == bf ? void 0 : bf.required) ? [...bf.required] : [];
                return If.intent && (nf.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, Ef.includes("context") || Ef.push("context")), If.model && (nf.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, Ef.includes("llm_model") || Ef.push("llm_model")), {
                  tool: jz(ff, re(re({}, bf), {}, {
                    type: (null == bf ? void 0 : bf.type) || "object",
                    properties: nf,
                    required: Ef
                  })),
                  injected: If
                }
              }(ff, function(ff) {
                const tf = {
                  intent: !1,
                  model: !1
                };
                for (const If of ff.instances) {
                  const ff = Sz(If.config.capture_webmcp);
                  tf.intent || (tf.intent = !0 === (null == ff ? void 0 : ff.intent)), tf.model || (tf.model = !0 === (null == ff ? void 0 : ff.model))
                }
                return tf
              }(tf));
            return Object.defineProperty(ef, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var nf = arguments.length, Ef = new Array(nf), af = 0; af < nf; af++) Ef[af] = arguments[af];
                const df = new Date,
                  sf = function(ff, tf) {
                    if (!kI(ff)) return {};
                    try {
                      const If = tf.intent ? Rz(ff.context, 2048, !0) : void 0,
                        bf = tf.model ? Rz(ff.llm_model, 256) : void 0;
                      return re(re({}, If && "{}" !== If ? {
                        intent: If
                      } : {}), bf && "unknown" !== bf.toLowerCase() ? {
                        model: bf
                      } : {})
                    } catch (ff) {
                      return {}
                    }
                  }(Ef[0], Lf),
                  Df = function(ff, tf) {
                    const If = ff[0];
                    if (!kI(If)) return ff;
                    try {
                      const bf = tf.intent && Vz(If, "context"),
                        ef = tf.model && Vz(If, "llm_model");
                      if (!bf && !ef) return ff;
                      const Lf = re({}, If);
                      return bf && delete Lf.context, ef && delete Lf.llm_model, [Lf, ...ff.slice(1)]
                    } catch (tf) {
                      return ff
                    }
                  }(Ef, Lf);
                let zf;
                try {
                  zf = If.apply(this === ef ? ff : this, Df)
                } catch (ff) {
                  throw bf._captureToolCall(tf, ef, df, !0, sf), ff
                }
                return (uf = zf) && "function" == typeof uf.then ? Promise.resolve(zf).then((ff => (bf._captureToolCall(tf, ef, df, Pz(ff), sf), ff)), (ff => {
                  throw bf._captureToolCall(tf, ef, df, !0, sf), ff
                })) : (bf._captureToolCall(tf, ef, df, Pz(zf), sf), zf);
                var uf
              }
            }), ef
          }
          _captureToolCall(ff, tf, If, bf, ef) {
            const Lf = Date.now() - If.getTime();
            for (const nf of ff.instances) {
              const Ef = Sz(nf.config.capture_webmcp);
              if (Ef) try {
                nf.capture("$mcp_tool_call", re(re({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: tf.name,
                  $mcp_resource_name: tf.name,
                  $mcp_tool_description: tf.description,
                  $mcp_server_name: null == bI ? void 0 : bI.hostname,
                  $mcp_duration_ms: Lf,
                  $mcp_is_error: bf
                }, Ef.intent && ef.intent ? {
                  $mcp_intent: ef.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), Ef.model && ef.model ? {
                  $mcp_llm_model: ef.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: If
                })
              } catch (ff) {
                continue
              }
            }
          }
        }
      };
    fD.__defaultExtensionClasses = re({}, re(re(re(re(re(re(re(re(re(re(re(re(re(re({}, yz), mz), hz), vz), Nz), Gz), xz), Zz), iz), Mz), Wz), qz), gz), pz));
    const Fz = function() {
      Lf.SDK_DIST_CHANNEL = "npm";
      const ff = Ss[Ws] = new fD;
      return function() {
        function ff() {
          ff.done || (ff.done = !0, xc = !1, xn(Ss, (function(ff) {
            ff._dom_loaded()
          })))
        }(null == II ? void 0 : II.addEventListener) ? "complete" === II.readyState ? ff() : fE(II, "DOMContentLoaded", ff, {
          capture: !1
        }): Ht && Nn.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), ff
    }()
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);