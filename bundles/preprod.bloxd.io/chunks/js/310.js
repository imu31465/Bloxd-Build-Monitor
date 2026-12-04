export const id = 310;
export const ids = [310];
export const modules = {
  43276: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => pX,
      h: () => PN
    });
    const fs = "0.9.4",
      Bs = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: fs
      };
    var Gs = Bs;
    const Ys = "$early_access_features",
      Xs = "$active_feature_flags",
      rs = "$feature_flag_details",
      Es = "$feature_flag_errors",
      qs = "$feature_flag_evaluated_at",
      Ns = "$feature_flag_request_id",
      Ks = "$minimal_flag_called_events",
      ws = "$enabled_feature_flags",
      Ls = "$stored_group_properties",
      Vs = "$stored_person_properties",
      Fs = "$flag_call_reported",
      is = "$flag_call_reported_session_id",
      Os = "$feature_flag_payloads",
      ps = "$override_feature_flags",
      us = "$override_feature_flag_payloads",
      gs = "visibilitychange",
      es = "$people_distinct_id",
      Rs = "distinct_id",
      Ss = "$device_id",
      bs = "$device_model",
      Ws = "__alias",
      cs = "__cmpns",
      Hs = "$fbc",
      vs = "$fbc_persistence",
      Us = "$fbp",
      Ts = "$fbp_persistence",
      ys = "__timers",
      Zs = "$autocapture_disabled_server_side",
      Cs = "$heatmaps_enabled_server_side",
      As = "$exception_capture_enabled_server_side",
      zs = "$error_tracking_suppression_rules",
      as = "$error_tracking_capture_extension_exceptions",
      ls = "$web_vitals_enabled_server_side",
      os = "$dead_clicks_enabled_server_side",
      ms = "$product_tours_enabled_server_side",
      Is = "$logs_capture_enabled_server_side",
      Qs = "$web_vitals_allowed_metrics",
      ks = "$session_recording_remote_config",
      Ps = "$session_recording_enabled_server_side",
      ns = "$replay_sample_rate",
      Ms = "$replay_override_sampling",
      ts = "$replay_override_linked_flag",
      hs = "$replay_override_url_trigger",
      Ds = "$replay_override_event_trigger",
      sj = "$sesid",
      jj = "$session_is_sampled",
      dj = "$session_past_minimum_duration",
      xj = "$session_recording_url_trigger_activated_session",
      fj = "$session_recording_event_trigger_activated_session",
      Jj = "$debug_first_full_snapshot_timestamp",
      Bj = "$sess_rec_flush_size",
      Gj = "$groups",
      Yj = "$surveys",
      Xj = "$surveys_loaded_at",
      rj = "$surveys_activated",
      Ej = "$surveys_activated_session",
      qj = "$surveys_activated_timestamps",
      Nj = "ph_product_tours",
      Kj = "$product_tours_activated",
      wj = "$product_tours_activated_session",
      Lj = "$conversations_widget_session_id",
      Vj = "$conversations_ticket_id",
      Fj = "$conversations_widget_state",
      ij = "$conversations_user_traits",
      Oj = "$user_state",
      pj = "$client_session_props",
      uj = "$capture_rate_limit",
      gj = "$initial_campaign_params",
      ej = "$initial_referrer_info",
      Rj = "$initial_person_info",
      Sj = "$epp",
      bj = "$posthog_cookieless",
      Wj = "$cookieless_mode",
      cj = "$sdk_debug_extensions_init_method",
      Hj = "$sdk_debug_extensions_init_time_ms",
      vj = "$sdk_debug_recording_script_not_loaded",
      Uj = "$sdk_debug_replay_stale_config",
      Tj = "$sdk_debug_replay_event_trigger_status",
      yj = "$sdk_debug_replay_linked_flag_trigger_status",
      Zj = "$sdk_debug_replay_matched_recording_trigger_groups",
      Cj = "$sdk_debug_replay_pending_trigger_conditions",
      Aj = "$sdk_debug_replay_remote_trigger_matching_config",
      zj = "$sdk_debug_replay_trigger_groups_count",
      aj = "$sdk_debug_replay_url_trigger_status",
      lj = "$session_recording_start_reason",
      oj = "PostHog loadExternalDependency extension not found.",
      mj = "anonymous",
      Ij = "identified",
      Qj = "identified_only",
      kj = "beforeunload",
      Pj = "$pageview",
      nj = "$pageleave",
      Mj = "$identify",
      tj = "$groupidentify",
      hj = "u" > typeof window ? window : void 0,
      Dj = "u" > typeof globalThis ? globalThis : hj,
      sd = null == Dj ? void 0 : Dj.navigator,
      jd = null == Dj ? void 0 : Dj.document,
      dd = null == Dj ? void 0 : Dj.location,
      xd = null == Dj ? void 0 : Dj.fetch,
      fd = (null == Dj ? void 0 : Dj.XMLHttpRequest) && "withCredentials" in new Dj.XMLHttpRequest ? Dj.XMLHttpRequest : void 0,
      Jd = null == Dj ? void 0 : Dj.AbortController,
      Bd = null == Dj ? void 0 : Dj.CompressionStream,
      Gd = null == sd ? void 0 : sd.userAgent,
      Yd = "undefined" != typeof globalThis ? globalThis : hj;
    Yd && "undefined" == typeof self && (Yd.self = Yd), Yd && "undefined" == typeof File && (Yd.File = function() {});
    const Xd = null != hj ? hj : {};
    var rd = function(ss) {
        return ss.AnonymousId = "anonymous_id", ss.DistinctId = "distinct_id", ss.Props = "props", ss.EnablePersonProcessing = "enable_person_processing", ss.PersonMode = "person_mode", ss.FeatureFlagDetails = "feature_flag_details", ss.FeatureFlags = "feature_flags", ss.FeatureFlagPayloads = "feature_flag_payloads", ss.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", ss.BootstrapFeatureFlags = "bootstrap_feature_flags", ss.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", ss.OverrideFeatureFlags = "override_feature_flags", ss.Queue = "queue", ss.AiQueue = "ai_queue", ss.AiCaptureQueue = "ai_capture_queue", ss.LogsQueue = "logs_queue", ss.OptedOut = "opted_out", ss.SessionId = "session_id", ss.SessionStartTimestamp = "session_start_timestamp", ss.SessionLastTimestamp = "session_timestamp", ss.PersonProperties = "person_properties", ss.GroupProperties = "group_properties", ss.InstalledAppBuild = "installed_app_build", ss.InstalledAppVersion = "installed_app_version", ss.SessionReplay = "session_replay", ss.PushRegistered = "push_registered", ss.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", ss.SurveyLastSeenDate = "survey_last_seen_date", ss.SurveysInProgress = "surveys_in_progress", ss.SurveysSeen = "surveys_seen", ss.Surveys = "surveys", ss.RemoteConfig = "remote_config", ss.FlagsEndpointWasHit = "flags_endpoint_was_hit", ss.DeviceId = "device_id", ss
      }({}),
      Ed = function(ss) {
        return ss.GZipJS = "gzip-js", ss.Base64 = "base64", ss
      }({});
    const qd = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      Nd = ["token"];

    function Kd(ss, ds) {
      return -1 !== ss.indexOf(ds)
    }
    const wd = function(ss) {
        return ss.trim()
      },
      Ld = function(ss) {
        return ss.replace(/^\$/, "")
      };

    function Vd(ss) {
      var ds;
      const xs = [];
      return null !== (ds = JSON.stringify(ss, (function(ss, ds) {
        if ("bigint" == typeof ds) return ds.toString();
        if ("function" != typeof ds && "symbol" != typeof ds) {
          if (ds instanceof Error) return {
            name: ds.name,
            message: ds.message,
            stack: ds.stack
          };
          if (ds && "object" == typeof ds) {
            for (; xs.length > 0 && xs[xs.length - 1] !== this;) xs.pop();
            if (xs.includes(ds)) return "[Circular]";
            xs.push(ds)
          }
          return ds
        }
      }))) && void 0 !== ds ? ds : "null"
    }
    const Fd = Object.prototype,
      Od = Fd.hasOwnProperty,
      pd = Fd.toString,
      ud = Array.isArray || function(ss) {
        return "[object Array]" === pd.call(ss)
      },
      gd = ss => "function" == typeof ss,
      ed = ss => ss === Object(ss) && !ud(ss),
      Rd = ss => {
        if (ed(ss)) {
          for (const ds in ss)
            if (Od.call(ss, ds)) return !1;
          return !0
        }
        return !1
      },
      Sd = ss => void 0 === ss,
      bd = ss => "[object String]" == pd.call(ss),
      Wd = ss => bd(ss) && 0 === ss.trim().length,
      cd = ss => null === ss,
      Hd = ss => Sd(ss) || cd(ss),
      vd = ss => "[object Number]" == pd.call(ss) && ss == ss,
      Ud = ss => vd(ss) && ss > 0,
      Td = ss => "[object Boolean]" === pd.call(ss),
      yd = ss => Kd(qd, ss),
      Zd = ss => Kd(Nd, ss);

    function Cd(ss) {
      return null === ss || "object" != typeof ss
    }

    function Ad(ss, ds) {
      return {}.toString.call(ss) === `[object ${ds}]`
    }

    function zd(ss) {
      switch ({}.toString.call(ss)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return od(ss, Error)
      }
    }

    function ld(ss) {
      return "u" > typeof Event && od(ss, Event)
    }

    function od(ss, ds) {
      try {
        return ss instanceof ds
      } catch (ss) {
        return !1
      }
    }
    const md = [!0, "true", 1, "1", "yes"],
      Id = ss => Kd(md, ss),
      Qd = [!1, "false", 0, "0", "no"];

    function kd(ss, ds, xs, fs, Bs, Gs, Ys) {
      try {
        var Xs = ss[Gs](Ys),
          rs = Xs.value
      } catch (ss) {
        return void xs(ss)
      }
      Xs.done ? ds(rs) : Promise.resolve(rs).then(fs, Bs)
    }

    function Pd(ss) {
      return function() {
        var ds = this,
          xs = arguments;
        return new Promise((function(fs, Bs) {
          var Gs = ss.apply(ds, xs);

          function Ys(ss) {
            kd(Gs, fs, Bs, Ys, Xs, "next", ss)
          }

          function Xs(ss) {
            kd(Gs, fs, Bs, Ys, Xs, "throw", ss)
          }
          Ys(void 0)
        }))
      }
    }
    const nd = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      Md = new Map,
      td = function(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!ss) return !1;
        const xs = function(ss, ds) {
            let xs = "";
            for (let fs = 0; ds.length > fs; fs++) {
              const ss = ds[fs];
              xs += ss.length + ":" + ss
            }
            return ss.length + ":" + ss + "|" + ds.length + ":" + xs
          }(ss, ds),
          fs = Md.get(xs);
        if (void 0 !== fs) return fs;
        const Bs = ss.toLowerCase(),
          Gs = nd.concat(ds).some((ss => -1 !== Bs.indexOf(ss.toLowerCase())));
        return 256 > Md.size || Md.clear(), Md.set(xs, Gs), Gs
      };

    function hd(ss, ds, xs, fs, Bs) {
      return ds > xs && (fs.warn("min cannot be greater than max."), ds = xs), vd(ss) ? ss > xs ? (fs.warn(" cannot be  greater than max: " + xs + ". Using max value instead."), xs) : ds > ss ? (fs.warn(" cannot be less than min: " + ds + ". Using min value instead."), ds) : ss : (fs.warn(" must be a number. using max or fallback. max: " + xs + ", fallback: " + Bs), hd(null != Bs ? Bs : xs, ds, xs, fs))
    }
    var Dd = class {
      constructor(ss) {
        this._buckets = {}, this._onBucketRateLimited = ss._onBucketRateLimited, this._bucketSize = hd(ss.bucketSize, 0, 100, ss._logger), this._refillRate = hd(ss.refillRate, 0, this._bucketSize, ss._logger), this._refillInterval = hd(ss.refillInterval, 0, 864e5, ss._logger)
      }
      _applyRefill(ss, ds) {
        const xs = Math.floor((ds - ss.lastAccess) / this._refillInterval);
        xs > 0 && (ss.tokens = Math.min(ss.tokens + xs * this._refillRate, this._bucketSize), ss.lastAccess = ss.lastAccess + xs * this._refillInterval)
      }
      consumeRateLimit(ss) {
        var ds;
        const xs = Date.now(),
          fs = String(ss);
        let Bs = this._buckets[fs];
        return Bs ? this._applyRefill(Bs, xs) : (Bs = {
          tokens: this._bucketSize,
          lastAccess: xs
        }, this._buckets[fs] = Bs), 0 === Bs.tokens || (Bs.tokens--, 0 === Bs.tokens && (null === (ds = this._onBucketRateLimited) || void 0 === ds || ds.call(this, ss)), 0 === Bs.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const sx = "Mobile",
      jx = "Android",
      dx = "Tablet",
      xx = "Android Tablet",
      fx = "iPad",
      Jx = "Apple Watch",
      Bx = "Safari",
      Gx = "BlackBerry",
      Yx = "Samsung Internet",
      Xx = "Chrome",
      rx = "Chrome iOS",
      Ex = "Internet Explorer",
      qx = "Internet Explorer Mobile",
      Nx = "Opera",
      Kx = "Microsoft Edge",
      wx = "Firefox",
      Lx = "Firefox iOS",
      Vx = "Nintendo",
      Fx = "PlayStation",
      ix = "Xbox",
      Ox = "Android Mobile",
      px = "Mobile Safari",
      ux = "Windows",
      gx = "Windows Phone",
      ex = "Nokia",
      Rx = "Ouya",
      Sx = "Generic " + sx.toLowerCase(),
      bx = "Generic " + dx.toLowerCase(),
      Wx = "Konqueror",
      cx = "Oculus Browser",
      Hx = "Vivaldi",
      vx = "Yandex",
      Ux = "Whale",
      Tx = "DuckDuckGo",
      yx = "Pale Moon",
      Zx = "Waterfox",
      Cx = "Brave",
      Ax = "Claude",
      zx = "Codex",
      ax = "ChatGPT",
      lx = "Google Search App",
      ox = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      mx = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      Ix = new RegExp(ix, "i"),
      Qx = new RegExp("PlayStation \\w+", "i"),
      kx = new RegExp("Nintendo \\w+", "i"),
      Px = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      nx = {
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
      Mx = function(ss, ds, xs, fs) {
        ds = ds || "";
        const Bs = function(ss) {
          return (null == ss ? void 0 : ss.brave) ? Cx : null
        }(xs);
        return Bs || ((null == fs ? void 0 : fs.detectGoogleSearchApp) && Kd(ss, "GSA/") ? lx : Kd(ss, " OPR/") && Kd(ss, "Mini") ? "Opera Mini" : Kd(ss, " OPR/") ? Nx : Px.test(ss) ? Gx : Kd(ss, "IEMobile") || Kd(ss, "WPDesktop") ? qx : Kd(ss, "OculusBrowser") ? cx : Kd(ss, "SamsungBrowser") ? Yx : Kd(ss, "Edge") || Kd(ss, "Edg/") ? Kx : Kd(ss, "Vivaldi/") ? Hx : Kd(ss, "YaBrowser/") ? vx : Kd(ss, "Whale/") ? Ux : Kd(ss, "DuckDuckGo/") || Kd(ss, "Ddg/") ? Tx : Kd(ss, "Claude/") ? Ax : Kd(ss, "Codex/") ? zx : Kd(ss, "ChatGPT/") ? ax : Kd(ss, "FBIOS") ? "Facebook Mobile" : Kd(ss, "UCWEB") || Kd(ss, "UCBrowser") ? "UC Browser" : Kd(ss, "CriOS") ? rx : Kd(ss, "CrMo") || Kd(ss, Xx) ? Xx : Kd(ss, jx) && Kd(ss, Bx) ? Ox : Kd(ss, "FxiOS") ? Lx : Kd(ss.toLowerCase(), Wx.toLowerCase()) ? Wx : Kd(ss, "Brave/") ? Cx : ((ss, ds) => ds && Kd(ds, "Apple") || function(ss) {
          return Kd(ss, Bx) && !Kd(ss, Xx) && !Kd(ss, jx)
        }(ss))(ss, ds) ? Kd(ss, sx) ? px : Bx : Kd(ss, "PaleMoon/") ? yx : Kd(ss, "Waterfox/") ? Zx : Kd(ss, wx) ? wx : Kd(ss, "MSIE") || Kd(ss, "Trident/") ? Ex : Kd(ss, "Gecko") ? wx : "")
      },
      tx = {
        [qx]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [Kx]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [Xx]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [rx]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [Bx]: [ox],
        [px]: [ox],
        [Nx]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [wx]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [Lx]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [Wx]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [Gx]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), ox],
        [Ox]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [Yx]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [cx]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [Hx]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [vx]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [Ux]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [Cx]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [Ax]: [mx],
        [zx]: [mx],
        [ax]: [mx],
        [Tx]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [yx]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [Zx]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [lx]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [Ex]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      hx = function(ss, ds, xs, fs) {
        const Bs = Mx(ss, ds, xs, fs),
          Gs = tx[Bs];
        if (Sd(Gs)) return null;
        for (let Ys = 0; Gs.length > Ys; Ys++) {
          const ds = ss.match(Gs[Ys]);
          if (ds) return parseFloat(ds[ds.length - 2])
        }
        return null
      },
      Dx = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), ss => [ix, ss && ss[1] || ""]],
        [new RegExp(Vx, "i"), [Vx, ""]],
        [new RegExp(Fx, "i"), [Fx, ""]],
        [Px, [Gx, ""]],
        [new RegExp(ux, "i"), (ss, ds) => {
          if (/Phone/.test(ds) || /WPDesktop/.test(ds)) return [gx, ""];
          if (new RegExp(sx).test(ds) && !/IEMobile\b/.test(ds)) return ["Windows Mobile", ""];
          const xs = /Windows NT ([0-9.]+)/i.exec(ds);
          if (xs && xs[1]) {
            let ss = nx[xs[1]] || "";
            return /arm/i.test(ds) && (ss = "RT"), [ux, ss]
          }
          return [ux, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, ss => ss && ss[3] ? ["iOS", [ss[3], ss[4], ss[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, ss => {
          let ds = "";
          return ss && ss.length >= 3 && (ds = Sd(ss[2]) ? ss[3] : ss[2]), ["watchOS", ds]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), ss => ss && ss[2] ? [jx, [ss[2], ss[3], ss[4] || "0"].join(".")] : [jx, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, ss => {
          const ds = ["Mac OS X", ""];
          return ss && ss[1] && (ds[1] = [ss[1], ss[2], ss[3] || "0"].join(".")), ds
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      sf = function(ss) {
        for (let ds = 0; Dx.length > ds; ds++) {
          const [xs, fs] = Dx[ds], Bs = xs.exec(ss), Gs = Bs && (gd(fs) ? fs(Bs, ss) : fs);
          if (Gs) return Gs
        }
        return ["", ""]
      },
      jf = function(ss) {
        return kx.test(ss) ? Vx : Qx.test(ss) ? Fx : Ix.test(ss) ? ix : new RegExp(Rx, "i").test(ss) ? Rx : new RegExp("(Windows Phone|WPDesktop)", "i").test(ss) ? gx : /iPad/.test(ss) ? fx : /iPod/.test(ss) ? "iPod Touch" : /iPhone/.test(ss) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(ss) ? Jx : Px.test(ss) ? Gx : /(kobo)\s(ereader|touch)/i.test(ss) ? "Kobo" : new RegExp(ex, "i").test(ss) ? ex : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(ss) || /(kf[a-z]+)( bui|\)).+silk\//i.test(ss) ? "Kindle Fire" : /(Android|ZTE)/i.test(ss) ? new RegExp(sx).test(ss) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(ss) || /pixel[\daxl ]{1,6}/i.test(ss) && !/pixel c/i.test(ss) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(ss) || /lmy47v/i.test(ss) && !/QTAQZ3/i.test(ss) ? jx : xx : new RegExp("(pda|Mobile)", "i").test(ss) ? Sx : new RegExp(dx, "i").test(ss) && !new RegExp("Tablet pc", "i").test(ss) ? bx : ""
      },
      df = function(ss, ds) {
        var xs;
        const fs = jf(ss);
        return fs === fx || fs === xx || "Kobo" === fs || "Kindle Fire" === fs || fs === bx ? dx : fs === Vx || fs === ix || fs === Fx || fs === Rx ? "Console" : fs === Jx ? "Wearable" : fs ? sx : "Android" === (null == ds ? void 0 : ds.userAgentDataPlatform) && (null !== (xs = null == ds ? void 0 : ds.maxTouchPoints) && void 0 !== xs ? xs : 0) > 0 ? 600 > Math.min(null !== (Bs = null == ds ? void 0 : ds.screenWidth) && void 0 !== Bs ? Bs : 0, null !== (Gs = null == ds ? void 0 : ds.screenHeight) && void 0 !== Gs ? Gs : 0) / (null !== (Ys = null == ds ? void 0 : ds.devicePixelRatio) && void 0 !== Ys ? Ys : 1) ? sx : dx : "Desktop";
        var Bs, Gs, Ys
      },
      xf = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      ff = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", xf],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", xf],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", xf],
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
      Bf = "[Unserializable]";

    function Gf(ss) {
      let ds = "";
      for (let xs = 0; ss.length > xs; xs++) {
        const fs = ss.charCodeAt(xs);
        if (55296 > fs || fs > 56319) ds += 56320 > fs || fs > 57343 ? ss[xs] : "\ufffd";
        else {
          const fs = ss.charCodeAt(xs + 1);
          56320 > fs || fs > 57343 ? ds += "\ufffd" : (ds += ss[xs] + ss[xs + 1], xs++)
        }
      }
      return ds
    }

    function Yf(ss, ds) {
      if (!ds) return ss;
      let xs = [];
      try {
        xs = Object.keys(ds)
      } catch (ss) {
        xs = []
      }
      for (const fs of xs) {
        let xs;
        try {
          xs = ds[fs]
        } catch (ss) {
          xs = Bf
        }
        Object.defineProperty(ss, fs, {
          value: xs,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return ss
    }
    Date, Date;
    const Xf = 3e5;
    var rf = class {
      record(ss) {
        if ("too-large" === ss.kind) return;
        if ("retry-later" !== ss.kind) return void this.reset();
        if (!ss.retryAfterMs) return;
        const ds = this.isOpen(),
          xs = Date.now(),
          fs = Math.min(ss.retryAfterMs, Xf);
        if (!ds) return this._installedAt = xs, void(this._until = xs + fs);
        this._until = Math.max(this._until, Math.min(xs + fs, this._installedAt + Xf))
      }
      remainingMs() {
        const ss = Date.now();
        if (this._installedAt - 5e3 > ss) return this.reset(), 0;
        const ds = Math.min(Xf, Math.max(0, this._until - ss));
        return 0 === ds && this.reset(), ds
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
    const Ef = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function qf(ss, ds) {
      return "string" == typeof(xs = ss) && Ef.test(xs) ? ss : ds();
      var xs
    }

    function Nf(ss, ds) {
      const xs = new Error(ds);
      try {
        Object.defineProperty(xs, "name", {
          value: ss,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (ss) {}
      return xs
    }

    function Kf(ss) {
      return ss ? ss.split("#")[0] : ss
    }

    function wf(ss) {
      try {
        return ss()
      } catch (ss) {
        return
      }
    }

    function Lf(ss, ds) {
      const xs = setTimeout(ss, ds);
      return null != xs && xs.unref && (null == xs || xs.unref()), xs
    }

    function Vf(ss, ds, xs) {
      return Ff.apply(this, arguments)
    }

    function Ff() {
      return (Ff = Pd((function*(ss, ds, xs) {
        let fs;
        try {
          return yield Promise.race([ss, new Promise(((ss, Bs) => {
            fs = Lf((() => {
              try {
                null == xs || xs(), ss()
              } catch (ss) {
                Bs(ss)
              }
            }), ds)
          }))])
        } finally {
          clearTimeout(fs)
        }
      }))).apply(this, arguments)
    }

    function Of(ss) {
      return Of = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Of(ss)
    }

    function pf(ss, ds, xs) {
      return (ds = function(ss) {
        var ds = function(ss) {
          if ("object" != Of(ss) || !ss) return ss;
          var ds = ss[Symbol.toPrimitive];
          if (void 0 !== ds) {
            var xs = ds.call(ss, "string");
            if ("object" != Of(xs)) return xs;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(ss)
        }(ss);
        return "symbol" == Of(ds) ? ds : ds + ""
      }(ds)) in ss ? Object.defineProperty(ss, ds, {
        value: xs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ds] = xs, ss
    }

    function uf(ss, ds) {
      var xs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var fs = Object.getOwnPropertySymbols(ss);
        ds && (fs = fs.filter((function(ds) {
          return Object.getOwnPropertyDescriptor(ss, ds).enumerable
        }))), xs.push.apply(xs, fs)
      }
      return xs
    }

    function gf(ss) {
      for (var ds = 1; arguments.length > ds; ds++) {
        var xs = null != arguments[ds] ? arguments[ds] : {};
        ds % 2 ? uf(Object(xs), !0).forEach((function(ds) {
          pf(ss, ds, xs[ds])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(xs)) : uf(Object(xs)).forEach((function(ds) {
          Object.defineProperty(ss, ds, Object.getOwnPropertyDescriptor(xs, ds))
        }))
      }
      return ss
    }
    let ef, Rf, Sf, bf;

    function Wf(ss) {
      var ds;
      const xs = globalThis._posthogChunkIds,
        fs = globalThis._debugIds;
      if (!xs && !fs) return;
      const Bs = xs ? Object.keys(xs) : [],
        Gs = fs ? Object.keys(fs) : [];
      if (bf && Hf(xs, Bs, Rf) && Hf(fs, Gs, Sf)) return bf;
      Rf = xs ? gf({}, xs) : void 0, Sf = fs ? gf({}, fs) : void 0, bf = {}, null !== (ds = ef) && void 0 !== ds || (ef = {});
      const Ys = (ds, xs) => {
        for (const Bs of ds) {
          const ds = xs[Bs];
          if (!ds) continue;
          const Gs = null == ef ? void 0 : ef[Bs];
          if (Gs) {
            bf[Gs] = ds;
            continue
          }
          const Ys = ss(Bs);
          for (let ss = Ys.length - 1; ss >= 0; ss--) {
            var fs;
            const xs = null === (fs = Ys[ss]) || void 0 === fs ? void 0 : fs.filename;
            if (xs) {
              bf[xs] = ds, ef[Bs] = xs;
              break
            }
          }
        }
      };
      return fs && Ys(Gs, fs), xs && Ys(Bs, xs), bf
    }

    function Hf(ss, ds, xs) {
      return ss && xs ? ds.length === Object.keys(xs).length && ds.every((ds => ss[ds] === xs[ds])) : ss === xs
    }
    var vf = class {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = ss, this.stackParser = ds, this.modifiers = xs
      }
      buildFromUnknown(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const xs = ds && ds.mechanism || {
            handled: !0,
            type: "generic"
          },
          fs = this.buildCoercingContext(xs, ds, 0).apply(ss),
          Bs = this.buildParsingContext(ds),
          Gs = this.parseStacktrace(fs, Bs);
        return {
          $exception_list: this.convertToExceptionList(Gs, xs),
          $exception_level: "error"
        }
      }
      modifyFrames(ss) {
        var ds = this;
        return Pd((function*() {
          for (const xs of ss) xs.stacktrace && xs.stacktrace.frames && ud(xs.stacktrace.frames) && (xs.stacktrace.frames = yield ds.applyModifiers(xs.stacktrace.frames));
          return ss
        }))()
      }
      coerceFallback(ss) {
        var ds;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (ds = ss.syntheticException) || void 0 === ds ? void 0 : ds.stack,
          synthetic: !0
        }
      }
      parseStacktrace(ss, ds) {
        var xs;
        let fs, Bs;
        if (null != ss.cause && (fs = this.parseStacktrace(ss.cause, ds)), "" != ss.stack && null != ss.stack) try {
          Bs = this.applyChunkIds(this.stackParser(ss.stack, ss.synthetic ? ds.skipFirstLines : 0), ds.chunkIdMap)
        } catch (ss) {}
        return gf(gf({}, ss), {}, {
          cause: fs,
          stack: Bs,
          errors: null === (xs = ss.errors) || void 0 === xs ? void 0 : xs.map((ss => this.parseStacktrace(ss, ds)))
        })
      }
      applyChunkIds(ss, ds) {
        return ss.map((ss => (ss.filename && ds && (ss.chunk_id = ds[ss.filename]), ss)))
      }
      applyCoercers(ss, ds) {
        for (const xs of this.coercers)
          if (xs.match(ss)) return xs.coerce(ss, ds);
        return this.coerceFallback(ds)
      }
      applyModifiers(ss) {
        var ds = this;
        return Pd((function*() {
          let xs = ss;
          for (const ss of ds.modifiers) xs = yield ss(xs);
          return xs
        }))()
      }
      convertToExceptionList(ss, ds) {
        const xs = [],
          fs = (ss, Bs, Gs) => {
            var Ys;
            const Xs = xs.length,
              rs = void 0 === Bs ? gf(gf({
                type: "string" == typeof ds.type && ds.type.length > 0 ? ds.type : "generic"
              }, "boolean" == typeof ds.handled ? {
                handled: ds.handled
              } : void 0 === ds.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof ds.synthetic ? ds.synthetic : ss.synthetic,
                exception_id: Xs
              }) : {
                type: "chained",
                source: Gs,
                synthetic: ss.synthetic,
                exception_id: Xs,
                parent_id: Bs
              },
              Es = {
                type: ss.type,
                value: ss.value,
                mechanism: rs
              };
            ss.stack && (Es.stacktrace = {
              type: "raw",
              frames: ss.stack
            }), xs.push(Es), ss.cause && fs(ss.cause, Xs, "cause");
            for (const ds of null !== (Ys = ss.errors) && void 0 !== Ys ? Ys : []) fs(ds, Xs, "member")
          };
        return fs(ss), xs
      }
      buildParsingContext(ss) {
        var ds;
        return {
          chunkIdMap: Wf(this.stackParser),
          skipFirstLines: null !== (ds = ss.skipFirstLines) && void 0 !== ds ? ds : 1
        }
      }
      getAggregateErrors(ss) {
        try {
          if (zd(ss)) {
            let xs = Object.getPrototypeOf(ss);
            for (let fs = 0; xs && 100 > fs; fs++) {
              var ds;
              const fs = null === (ds = Object.getOwnPropertyDescriptor(xs, "constructor")) || void 0 === ds ? void 0 : ds.value;
              if ("function" == typeof fs && "AggregateError" === fs.name) {
                const ds = ss.errors;
                return ud(ds) ? ds : void 0
              }
              xs = Object.getPrototypeOf(xs)
            }
          }
        } catch (ss) {}
      }
      buildCoercingContext(ss, ds) {
        var xs = this;
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Bs = 0,
          Gs = 0,
          Ys = !1;
        const Xs = new Set,
          rs = [],
          Es = {},
          qs = function(ss, ds) {
            let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const qs = Ns(ds, fs),
              Ks = qs.apply;
            if (qs.apply = ds => {
                rs.push(ss);
                try {
                  return Ks(ds)
                } finally {
                  rs.pop()
                }
              }, fs > 4 || fs > 0 && -1 !== rs.indexOf(ss)) return xs.coerceFallback(qs);
            const ws = "object" == typeof ss && null !== ss || "function" == typeof ss;
            if (0 === fs && Bs >= 50 || ws && Xs.has(ss)) return;
            ws && Xs.add(ss), 0 === fs && Bs++;
            const Ls = xs.getAggregateErrors(ss);
            let Vs, Fs;
            Ys || (Ys = !!Ls);
            try {
              if (Vs = xs.applyCoercers(ss, qs), !Vs) throw Es
            } catch (ss) {
              if (ss === Es) return void(0 === fs && Bs--);
              if (!Ys) throw ss;
              Vs = xs.coerceFallback(qs)
            }
            if (!Ls || Bs >= 50) return Vs;
            try {
              Fs = Ls.length
            } catch (ss) {
              return Vs
            }
            if (!Number.isInteger(Fs) || 0 > Fs || Fs > 4294967295) return Vs;
            const is = [];
            for (let Ys = 0; 50 > Bs && 1e3 > Gs && Fs > Ys; Ys++) {
              let fs;
              Gs++;
              try {
                fs = qs.next(Ls[Ys])
              } catch (ss) {
                Bs++, fs = xs.coerceFallback(Ns(ds + 1))
              }
              fs && is.push(fs)
            }
            return gf(gf({}, Vs), {}, {
              errors: is
            })
          },
          Ns = function(xs) {
            let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return gf(gf({}, ds), {}, {
              syntheticException: 0 == xs ? ds.syntheticException : void 0,
              mechanism: 0 == xs ? ss : {},
              apply(ss) {
                const ds = qs(ss, xs, fs + 1);
                if (!ds) throw Es;
                return ds
              },
              next: ss => qs(ss, xs + 1)
            })
          },
          Ks = Ns(fs);
        return gf(gf({}, Ks), {}, {
          apply: ss => {
            var ds;
            return null !== (ds = qs(ss, fs)) && void 0 !== ds ? ds : this.coerceFallback(Ks)
          }
        })
      }
    };
    const Uf = /^([a-z][a-z0-9.+-]+):/i,
      Tf = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function yf(ss) {
      if (!ss || "<anonymous>" === ss) return !1;
      const ds = Uf.exec(ss);
      return !ds || Tf.includes(ds[1].toLowerCase())
    }

    function Zf(ss, ds, xs, fs, Bs) {
      const Gs = {
        platform: ss,
        filename: ds,
        function: "<anonymous>" === xs ? "?" : xs,
        in_app: yf(ds)
      };
      return Sd(fs) || (Gs.lineno = fs), Sd(Bs) || (Gs.colno = Bs), Gs
    }
    const Cf = (ss, ds) => {
        const xs = -1 !== ss.indexOf("safari-extension"),
          fs = -1 !== ss.indexOf("safari-web-extension");
        return xs || fs ? [-1 !== ss.indexOf("@") ? ss.split("@")[0] : "?", xs ? `safari-extension:${ds}` : `safari-web-extension:${ds}`] : [ss, ds]
      },
      Af = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      zf = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      af = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      lf = (ss, ds) => {
        const xs = Af.exec(ss);
        if (xs) {
          const [, ss, fs, Bs] = xs;
          return Zf(ds, ss, "?", +fs, +Bs)
        }
        const fs = zf.exec(ss);
        if (fs) {
          if (fs[2] && 0 === fs[2].indexOf("eval")) {
            const ss = af.exec(fs[2]);
            ss && (fs[2] = ss[1], fs[3] = ss[2], fs[4] = ss[3])
          }
          const [ss, xs] = Cf(fs[1] || "?", fs[2]);
          return Zf(ds, xs, ss, fs[3] ? +fs[3] : void 0, fs[4] ? +fs[4] : void 0)
        }
      },
      of = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      mf = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      If = (ss, ds) => {
        const xs = of.exec(ss);
        if (xs) {
          if (xs[3] && xs[3].indexOf(" > eval") > -1) {
            const ss = mf.exec(xs[3]);
            ss && (xs[1] = xs[1] || "eval", xs[3] = ss[1], xs[4] = ss[2], xs[5] = "")
          }
          let ss = xs[3],
            fs = xs[1] || "?";
          return [fs, ss] = Cf(fs, ss), Zf(ds, ss, fs, xs[4] ? +xs[4] : void 0, xs[5] ? +xs[5] : void 0)
        }
      },
      Qf = /\(error: (.*)\)/;

    function kf(ss, ds) {
      return ss.filename === ds.filename && ss.function === ds.function && ss.module === ds.module && ss.lineno === ds.lineno && ss.colno === ds.colno
    }

    function Pf(ss) {
      for (let ds = 1; 10 >= ds; ds++) {
        const xs = ss.length - 2 * ds;
        if (0 > xs) break;
        let fs = !0;
        for (let Bs = 0; ds > Bs; Bs++)
          if (!kf(ss[xs + Bs], ss[xs + ds + Bs])) {
            fs = !1;
            break
          } if (fs) {
          for (let fs = 0; ds > fs; fs++) ss[xs + fs] = ss[xs + ds + fs];
          return ss.length = xs + ds, {
            start: xs,
            length: ds
          }
        }
      }
    }

    function nf(ss, ds) {
      const xs = ds.start + ds.length,
        fs = tf(ss, ds);
      fs && ss.splice(xs + fs === ss.length ? xs : ds.start, fs)
    }

    function Mf(ss, ds) {
      let xs = ds.start;
      for (; xs > 0 && kf(ss[xs - 1], ss[xs - 1 + ds.length]);) xs--;
      return ds.start - xs
    }

    function tf(ss, ds) {
      const xs = ds.start + ds.length;
      let fs = xs;
      for (; ss.length > fs && kf(ss[fs], ss[fs - ds.length]);) fs++;
      return fs - xs
    }

    function hf(ss, ds) {
      const xs = ds[0];
      let fs = ss.length - (xs ? Mf(ss, xs) : 0);
      for (const Bs of ds) fs -= tf(ss, Bs);
      return fs
    }

    function Df(ss, ds, xs) {
      for (let fs = 0; ss.length > fs; fs++) {
        const Bs = ss[(ds + fs) % ss.length],
          Gs = ss[(xs + fs) % ss.length];
        if (Bs !== Gs) return Gs > Bs
      }
      return !1
    }
    var sJ = class {
        match(ss) {
          return this.isDOMException(ss) || this.isDOMError(ss)
        }
        coerce(ss, ds) {
          const xs = bd(ss.stack);
          return {
            type: this.getType(ss),
            value: this.getValue(ss),
            stack: xs ? ss.stack : void 0,
            cause: ss.cause ? ds.next(ss.cause) : void 0,
            synthetic: !1
          }
        }
        getType(ss) {
          return this.isDOMError(ss) ? "DOMError" : "DOMException"
        }
        getValue(ss) {
          const ds = ss.name || (this.isDOMError(ss) ? "DOMError" : "DOMException");
          return ss.message ? `${ds}: ${ss.message}` : ds
        }
        isDOMException(ss) {
          return Ad(ss, "DOMException")
        }
        isDOMError(ss) {
          return Ad(ss, "DOMError")
        }
      },
      jJ = class {
        match(ss) {
          return zd(ss)
        }
        coerce(ss, ds) {
          var xs;
          const fs = this.getStack(ss),
            Bs = void 0 === fs ? null === (xs = ds.syntheticException) || void 0 === xs ? void 0 : xs.stack : void 0,
            Gs = !!Bs;
          return {
            type: this.getType(ss),
            value: this.getMessage(ss, ds),
            stack: null != fs ? fs : Bs,
            cause: ss.cause ? ds.next(ss.cause) : void 0,
            synthetic: Gs
          }
        }
        getType(ss) {
          return ss.name || ss.constructor.name
        }
        getMessage(ss, ds) {
          const xs = ss.message;
          return String(xs.error && "string" == typeof xs.error.message ? xs.error.message : xs)
        }
        getStack(ss) {
          try {
            const ds = ss.stacktrace;
            if ("string" == typeof ds && ds.length > 0) return ds;
            const xs = ss.stack;
            return "string" == typeof xs && xs.length > 0 ? xs : void 0
          } catch (ss) {
            return
          }
        }
      },
      dJ = class {
        match(ss) {
          return !!Ad(ss, "ErrorEvent") && (null != ss.error || this._hasUsableMessage(ss))
        }
        coerce(ss, ds) {
          var xs;
          if (null != ss.error) return ds.apply(ss.error);
          const fs = ds.apply(ss.message);
          return gf(gf({}, fs), {}, {
            stack: null !== (xs = this._buildLocationStack(ss)) && void 0 !== xs ? xs : fs.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(ss) {
          return bd(ss.message) && ss.message.length > 0
        }
        _buildLocationStack(ss) {
          var ds, xs;
          const fs = ss,
            Bs = null !== (ds = fs.lineno) && void 0 !== ds ? ds : 0,
            Gs = null !== (xs = fs.colno) && void 0 !== xs ? xs : 0;
          if (bd(fs.filename) && 0 !== fs.filename.length && 0 !== Bs) return `Error\n    at ${fs.filename}:${Bs}:${Gs}`
        }
      };
    const xJ = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var fJ = class {
      match(ss) {
        return "string" == typeof ss
      }
      coerce(ss, ds) {
        var xs;
        const [fs, Bs] = this.getInfos(ss);
        return {
          type: null != fs ? fs : "Error",
          value: null != Bs ? Bs : ss,
          stack: null === (xs = ds.syntheticException) || void 0 === xs ? void 0 : xs.stack,
          synthetic: !0
        }
      }
      getInfos(ss) {
        let ds = "Error",
          xs = ss;
        const fs = ss.match(xJ);
        return fs && (ds = fs[1], xs = fs[2]), [ds, xs]
      }
    };
    const JJ = ["fatal", "error", "warning", "log", "info", "debug"];

    function BJ(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const xs = Object.keys(ss);
      if (xs.sort(), !xs.length) return "[object has no keys]";
      for (let fs = xs.length; fs > 0; fs--) {
        const ss = xs.slice(0, fs).join(", ");
        if (ds >= ss.length) return fs === xs.length ? ss : ss.length > ds ? `${ss.slice(0,ds)}...` : ss
      }
      return ""
    }
    var GJ = class {
        match(ss) {
          return "object" == typeof ss && null !== ss
        }
        coerce(ss, ds) {
          var xs, fs;
          const Bs = this.getErrorPropertyFromObject(ss);
          return Bs ? ds.apply(Bs) : {
            type: this.getType(ss),
            value: this.getValue(ss),
            stack: null !== (xs = this.getStack(ss)) && void 0 !== xs ? xs : null === (fs = ds.syntheticException) || void 0 === fs ? void 0 : fs.stack,
            level: this.isSeverityLevel(ss.level) ? ss.level : "error",
            synthetic: !0
          }
        }
        getType(ss) {
          if (ld(ss)) return ss.constructor.name;
          const ds = "name" in ss ? ss.name : void 0;
          return bd(ds) && !Wd(ds) ? ds : "Error"
        }
        getValue(ss) {
          if ("name" in ss && "string" == typeof ss.name) {
            let ds = `'${ss.name}' captured as exception`;
            return "message" in ss && "string" == typeof ss.message && (ds += ` with message: '${ss.message}'`), ds
          }
          if ("message" in ss && "string" == typeof ss.message) return ss.message;
          const ds = this.getObjectClassName(ss);
          return `${ds&&"Object"!==ds?`'${ds}'`:"Object"} captured as exception with keys: ${BJ(ss)}`
        }
        isSeverityLevel(ss) {
          return bd(ss) && !Wd(ss) && JJ.indexOf(ss) >= 0
        }
        getStack(ss) {
          try {
            return bd(ss.stacktrace) && ss.stacktrace.length > 0 ? ss.stacktrace : bd(ss.stack) && ss.stack.length > 0 ? ss.stack : void 0
          } catch (ss) {
            return
          }
        }
        getErrorPropertyFromObject(ss) {
          for (const ds in ss)
            if ({}.hasOwnProperty.call(ss, ds)) {
              const xs = ss[ds];
              if (zd(xs)) return xs
            }
        }
        getObjectClassName(ss) {
          try {
            const ds = Object.getPrototypeOf(ss);
            return ds ? ds.constructor.name : void 0
          } catch (ss) {
            return
          }
        }
      },
      YJ = class {
        match(ss) {
          return ld(ss)
        }
        coerce(ss, ds) {
          var xs;
          const fs = ss.constructor.name;
          return {
            type: fs,
            value: `${fs} captured as exception with keys: ${BJ(ss)}`,
            stack: null === (xs = ds.syntheticException) || void 0 === xs ? void 0 : xs.stack,
            synthetic: !0
          }
        }
      },
      XJ = class {
        match(ss) {
          return Cd(ss)
        }
        coerce(ss, ds) {
          var xs;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(ss)}`,
            stack: null === (xs = ds.syntheticException) || void 0 === xs ? void 0 : xs.stack,
            synthetic: !0
          }
        }
      },
      rJ = class {
        match(ss) {
          return Ad(ss, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(ss)
        }
        isCustomEventWrappingRejection(ss) {
          if (!ld(ss)) return !1;
          try {
            const ds = ss.detail;
            return null != ds && "object" == typeof ds && "reason" in ds
          } catch (ss) {
            return !1
          }
        }
        coerce(ss, ds) {
          var xs;
          const fs = this.getUnhandledRejectionReason(ss);
          return Cd(fs) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(fs)}`,
            stack: null === (xs = ds.syntheticException) || void 0 === xs ? void 0 : xs.stack,
            synthetic: !0
          } : ds.apply(fs)
        }
        getUnhandledRejectionReason(ss) {
          try {
            if ("reason" in ss) return ss.reason;
            if ("detail" in ss && null != ss.detail && "object" == typeof ss.detail && "reason" in ss.detail) return ss.detail.reason
          } catch (ss) {}
          return ss
        }
      };
    const EJ = "$message",
      qJ = "$timestamp",
      NJ = new Set([EJ, qJ]),
      KJ = {
        enabled: !0,
        max_bytes: 32768
      };

    function wJ(ss) {
      var ds;
      return ss ? {
        enabled: null !== (ds = ss.enabled) && void 0 !== ds ? ds : KJ.enabled,
        max_bytes: VJ(ss.max_bytes, KJ.max_bytes)
      } : gf({}, KJ)
    }
    var LJ = class {
      constructor(ss) {
        this._entries = [], this._totalBytes = 0, this._config = wJ(ss)
      }
      setConfig(ss) {
        this._config = wJ(ss), this._trimToMaxBytes()
      }
      add(ss) {
        const ds = function(ss) {
          let ds;
          try {
            ds = Vd(ss)
          } catch (ss) {
            return
          }
          try {
            const ss = JSON.parse(ds);
            if (!ed(ss)) return;
            const xs = ss,
              fs = xs[EJ],
              Bs = xs[qJ];
            if (!bd(fs) || 0 === fs.trim().length) return;
            if (!bd(Bs) && !vd(Bs)) return;
            return {
              step: xs,
              json: ds
            }
          } catch (ss) {
            return
          }
        }(ss);
        if (!ds) return;
        const xs = function(ss) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(ss).length;
          const ds = encodeURIComponent(ss);
          let xs = 0;
          for (let fs = 0; ds.length > fs; fs++) "%" === ds[fs] ? (xs += 1, fs += 2) : xs += 1;
          return xs
        }(ds.json);
        xs > this._config.max_bytes || (this._entries.push({
          step: ds.step,
          bytes: xs
        }), this._totalBytes += xs, this._trimToMaxBytes())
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

    function VJ(ss, ds) {
      if (!vd(ss) || 1 / 0 === ss || -1 / 0 === ss) return ds;
      const xs = Math.floor(ss);
      return 0 > xs ? ds : xs
    }
    const FJ = ss => {
      if ("string" != typeof ss) return ss;
      try {
        return JSON.parse(ss)
      } catch (Bs) {
        return ss
      }
    };

    function iJ(ss) {
      return "string" == typeof ss || ss
    }

    function OJ(ss) {
      return "string" == typeof ss ? ss : void 0
    }
    const pJ = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      uJ = "NativeGzipValidationError",
      gJ = ss => ss.length >= 2 && 31 === ss[0] && 139 === ss[1],
      eJ = (ss, ds) => ss === Ed.GZipJS || ds === Ed.GZipJS || "gzip" === ds,
      RJ = ss => !(!ss || "object" != typeof ss) && "NotReadableError" === ("name" in ss ? String(ss.name) : "");
    let SJ;
    const bJ = ss => {
        throw Nf(uJ, `Native gzip produced invalid output: ${ss}`)
      },
      WJ = (cJ = Pd((function*(ss, ds) {
        18 > ss.size && bJ("too-short");
        const xs = new Uint8Array(yield ss.slice(0, 10).arrayBuffer());
        gJ(xs) && 8 === xs[2] || bJ("invalid-header");
        const fs = new DataView(yield ss.slice(ss.size - 8).arrayBuffer());
        fs.getUint32(0, !0) !== (ss => {
          const ds = (() => {
            if (SJ) return SJ;
            SJ = [];
            for (let ss = 0; 256 > ss; ss++) {
              let ds = ss;
              for (let ss = 0; 8 > ss; ss++) ds = 1 & ds ? 3988292384 ^ ds >>> 1 : ds >>> 1;
              SJ[ss] = ds >>> 0
            }
            return SJ
          })();
          let xs = 4294967295;
          for (let fs = 0; ss.length > fs; fs++) xs = ds[255 & (xs ^ ss[fs])] ^ xs >>> 8;
          return (4294967295 ^ xs) >>> 0
        })(ds) && bJ("invalid-crc");
        const Bs = ds.length >>> 0;
        fs.getUint32(4, !0) !== Bs && bJ("invalid-size")
      })), function(ss, ds) {
        return cJ.apply(this, arguments)
      });
    var cJ;

    function HJ() {
      return HJ = Pd((function*(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          xs = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const ds = (new TextEncoder).encode(ss),
            xs = new globalThis.CompressionStream("gzip"),
            Bs = xs.writable.getWriter(),
            Gs = Bs.write(ds).then((() => Bs.close())).catch((fs = Pd((function*(ss) {
              try {
                yield Bs.abort(ss)
              } catch (ss) {}
              throw ss
            })), function(ss) {
              return fs.apply(this, arguments)
            })),
            Ys = new Response(xs.readable).blob(),
            [Xs] = yield Promise.all([Ys, Gs]);
          return yield WJ(Xs, ds), Xs
        } catch (ss) {
          if (null == xs ? void 0 : xs.rethrow) throw ss;
          return ds && console.error("Failed to gzip compress data", ss), null
        }
        var fs
      })), HJ.apply(this, arguments)
    }

    function vJ(ss, ds) {
      if (null == ss) return {};
      var xs, fs, Bs = function(ss, ds) {
        if (null == ss) return {};
        var xs = {};
        for (var fs in ss)
          if ({}.hasOwnProperty.call(ss, fs)) {
            if (ds.includes(fs)) continue;
            xs[fs] = ss[fs]
          } return xs
      }(ss, ds);
      if (Object.getOwnPropertySymbols) {
        var Gs = Object.getOwnPropertySymbols(ss);
        for (fs = 0; Gs.length > fs; fs++) ds.includes(xs = Gs[fs]) || {}.propertyIsEnumerable.call(ss, xs) && (Bs[xs] = ss[xs])
      }
      return Bs
    }
    const UJ = "[redacted]",
      TJ = /^[A-Za-z0-9+/\n\r]+=*$/,
      yJ = /^[A-Za-z0-9_-]+={0,2}$/,
      ZJ = /[-_]/,
      CJ = /^data:[^,\s]*;base64,/i,
      AJ = /^[A-Za-z0-9+/_-]+={0,2}$/,
      zJ = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      aJ = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      lJ = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      oJ = /[\s<>"]/,
      mJ = new RegExp(lJ.source, "i"),
      IJ = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      QJ = new RegExp(`^${IJ.source}`, "i"),
      kJ = new RegExp(IJ.source, "gi"),
      PJ = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      nJ = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      MJ = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      tJ = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      hJ = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      DJ = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      sB = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      jB = /\b\d(?:[ ./-]?\d){12,}\b/g,
      dB = /\d+/g,
      xB = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      fB = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function JB(ss) {
      return function(ss) {
        return aJ.test(ss)
      }(ss) || PJ.test(ss) || nJ.test(ss)
    }

    function BB(ss) {
      return ss.split("&", 129).length > 128
    }

    function GB(ss, ds, xs) {
      return JB(ss) || ds.includes(";") && function(ss) {
        return ss.split(";").some((ss => JB(ss.split("=", 1)[0])))
      }(ds) ? UJ : mJ.test(ds) ? xs ? NB(ds, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : UJ : ds
    }

    function YB(ss, ds) {
      const xs = new URLSearchParams;
      let fs = !1,
        Bs = !1;
      for (const [Gs, Ys] of new URLSearchParams(ss)) {
        const ss = KB(Gs),
          Xs = KB(Ys);
        fs || (fs = ss !== Gs || Xs !== Ys);
        const rs = GB(ss, Xs, ds);
        fs || (fs = rs !== Xs), Bs = JB(ss) || rs !== Xs, xs.append(ss, rs)
      }
      return {
        changed: fs,
        lastFieldSensitive: Bs,
        serialized: xs.toString()
      }
    }

    function XB(ss, ds) {
      if (!ss.includes("=")) return {
        value: rB(ss, ds),
        lastFieldSensitive: !1
      };
      const xs = YB(ss, ds);
      return {
        value: xs.changed ? xs.serialized : ss,
        lastFieldSensitive: xs.lastFieldSensitive
      }
    }

    function rB(ss, ds) {
      return ds ? NB(ss, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : mJ.test(ss) ? UJ : ss
    }

    function EB(ss, ds, xs) {
      return "#" === ss ? !ds.fragment && (ds.fragment = !0) : "?" === ss && (ds.fragment ? "=" !== xs && !ds.fragmentQuery && (ds.fragmentQuery = !0) : !ds.query && (ds.query = !0))
    }

    function qB(ss, ds) {
      var xs;
      if (ss.length > 8192 && QJ.test(ss)) return UJ;
      const {
        address: fs,
        suffix: Bs
      } = ds.stripPunctuation ? function(ss) {
        let ds = ss.length;
        for (; ds > 0 && ".,;:!?)]}'".includes(ss[ds - 1]);) ds--;
        return {
          address: ss.slice(0, ds),
          suffix: ss.slice(ds)
        }
      }(ss) : {
        address: ss,
        suffix: ""
      };
      let Gs;
      try {
        Gs = new URL(fs)
      } catch (ss) {
        return UJ + Bs
      }
      const Ys = Gs.search.slice(1),
        Xs = "" !== Gs.hash,
        rs = function(ss) {
          const ds = ss.slice(1),
            xs = ds.indexOf("?");
          return 0 > xs ? {
            head: ds,
            tail: null
          } : {
            head: ds.slice(0, xs),
            tail: ds.slice(xs + 1)
          }
        }(Gs.hash);
      if (BB(Ys) || BB(rs.head) || BB(null !== (xs = rs.tail) && void 0 !== xs ? xs : "")) return UJ + Bs;
      let Es = !1;
      (Gs.username || Gs.password) && (Gs.username = UJ, Gs.password = "", Es = !0);
      const qs = YB(Ys, ds.allowNestedUrls);
      qs.changed && (Gs.search = qs.serialized, Es = !0);
      const Ns = XB(rs.head, ds.allowNestedUrls),
        Ks = null === rs.tail ? null : (ws = rs.tail, Ns.lastFieldSensitive ? {
          value: "" === ws ? "" : UJ,
          lastFieldSensitive: !0
        } : XB(ws, ds.allowNestedUrls));
      var ws;
      const Ls = null === Ks ? Ns.value : `${Ns.value}?${Ks.value}`;
      Ls !== Gs.hash.slice(1) && (Gs.hash = Ls, Es = !0);
      const Vs = Xs ? null != Ks ? Ks : Ns : qs;
      return (Es ? KB(Gs.toString()) : fs) + (Vs.lastFieldSensitive ? "" : Bs)
    }

    function NB(ss, ds) {
      return ss.replace(lJ, (xs => function(ss, ds) {
        const xs = function(ss) {
          if (!ss.includes("://")) return [];
          const ds = [...ss.matchAll(kJ)].map((ss => ss.index)),
            xs = [],
            fs = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let Bs = 0,
            Gs = !1,
            Ys = "";
          for (let Xs = 0; ss.length > Xs && ds.length > Bs; Xs++) {
            ds[Bs] === Xs && (Xs > 0 && "=" !== Ys && xs.push(Xs), Bs++);
            const rs = ss[Xs];
            EB(rs, fs, Ys) ? (Ys = rs, Gs = !0) : Gs && "=&".includes(rs) && (Ys = rs)
          }
          return xs
        }(ss);
        if (0 === xs.length) return qB(ss, ds);
        let fs = "",
          Bs = 0;
        for (const Gs of xs) fs += qB(ss.slice(Bs, Gs), gf(gf({}, ds), {}, {
          stripPunctuation: !1
        })), Bs = Gs;
        return fs + qB(ss.slice(Bs), ds)
      }(xs, gf(gf({}, ds), {}, {
        stripPunctuation: ds.stripPunctuation && xs.length !== ss.length
      }))))
    }

    function KB(ss) {
      return ss.replace(zJ, UJ)
    }

    function wB(ss) {
      let ds = 0,
        xs = !1;
      for (let fs = ss.length - 1; fs >= 0; fs--) {
        let Bs = ss.charCodeAt(fs) - 48;
        if (0 > Bs || Bs > 9) return !1;
        xs && (Bs *= 2, Bs > 9 && (Bs -= 9)), ds += Bs, xs = !xs
      }
      return ds % 10 == 0
    }

    function LB(ss) {
      const ds = [];
      for (let Gs = dB.exec(ss); null !== Gs; Gs = dB.exec(ss)) ds.push({
        digits: Gs[0],
        start: Gs.index,
        end: Gs.index + Gs[0].length
      });
      let xs = "",
        fs = 0,
        Bs = 0;
      for (; ds.length > Bs;) {
        let Gs = "",
          Ys = -1;
        for (let ss = Bs; ds.length > ss && (Gs += ds[ss].digits, 19 >= Gs.length); ss++) Gs.length >= 13 && wB(Gs) && (Ys = ss);
        0 > Ys ? Bs++ : (xs += ss.slice(fs, ds[Bs].start) + UJ, fs = ds[Ys].end, Bs = Ys + 1)
      }
      return xs + ss.slice(fs)
    }
    const VB = {}.propertyIsEnumerable;

    function FB(ss, ds) {
      try {
        return pB(ss, ds, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (ss) {
        return []
      }
    }

    function iB(ss, ds, xs, fs) {
      if (0 >= xs.remainingNodes) return {
        stringValue: Jf
      };
      if (xs.remainingNodes--, Td(ss)) return {
        boolValue: ss
      };
      if ("bigint" == typeof ss) return function(ss, ds) {
        const xs = ss.toString(),
          fs = BigInt("9223372036854775808");
        return ss >= fs || -fs > ss ? (null == ds || ds.debug(`Attribute ${xs} is outside the int64 range; encoding it as a string`), {
          stringValue: xs
        }) : {
          intValue: xs
        }
      }(ss, ds);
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
          const xs = BigInt(ss).toString();
          return ss >= 0x8000000000000000 || -0x8000000000000000 > ss ? (null == ds || ds.debug(`Attribute ${xs} is outside the int64 range; encoding it as a string`), {
            stringValue: xs
          }) : {
            intValue: xs
          }
        }
        return {
          doubleValue: ss
        }
      }
      if ("string" == typeof ss) return {
        stringValue: Gf(ss)
      };
      if ("function" == typeof ss) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof ss) return {
        stringValue: String(ss)
      };
      if ("object" == typeof ss && null !== ss) {
        if (xs.ancestors.has(ss)) return {
          stringValue: "[Circular]"
        };
        if (fs >= 20) return {
          stringValue: Jf
        };
        if (ss instanceof Date) {
          const ds = ss.getTime(),
            xs = Number.isFinite(ds) ? ss.toISOString() : String(ss);
          return {
            stringValue: "string" == typeof xs ? Gf(xs) : String(xs)
          }
        }
        xs.ancestors.add(ss);
        try {
          try {
            const Bs = ss.toJSON;
            if ("function" == typeof Bs) return iB(Bs.call(ss), ds, xs, fs + 1)
          } catch (ss) {}
          return ud(ss) ? {
            arrayValue: {
              values: OB(ss, ds, xs, fs + 1)
            }
          } : {
            kvlistValue: {
              values: pB(ss, ds, xs, fs + 1)
            }
          }
        } finally {
          xs.ancestors.delete(ss)
        }
      }
      return {
        stringValue: Gf(String(ss))
      }
    }

    function OB(ss, ds, xs, fs) {
      const Bs = [],
        Gs = Math.min(ss.length, 1e3);
      let Ys = 0;
      for (; Gs > Ys && xs.remainingNodes > 0; Ys++) try {
        const Gs = Ys in ss ? ss[Ys] : void 0;
        if (Hd(Gs)) continue;
        Bs.push(iB(Gs, ds, xs, fs))
      } catch (ss) {
        Bs.push({
          stringValue: Bf
        })
      }
      return ss.length > Ys && Bs.push({
        stringValue: Jf
      }), Bs
    }

    function pB(ss, ds, xs, fs) {
      const Bs = [];
      for (const Gs in ss)
        if (VB.call(ss, Gs)) {
          if (!Gs) {
            null == ds || ds.debug("Dropping an attribute with an empty key");
            continue
          }
          if (Bs.length >= 1e3 || 0 >= xs.remainingNodes) {
            null == ds || ds.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const Ys = ss[Gs];
            if (cd(Ys) || Sd(Ys)) continue;
            Bs.push({
              key: Gf(Gs),
              value: iB(Ys, ds, xs, fs)
            })
          } catch (ss) {
            Bs.push({
              key: Gf(Gs),
              value: {
                stringValue: Bf
              }
            })
          }
        } return Bs
    }

    function uB(ss, ds, xs) {
      return gf(gf(gf(gf({}, Yf({}, ss.resourceAttributes)), {}, {
        "service.name": ss.serviceName || "unknown_service"
      }, ss.environment && {
        "deployment.environment": ss.environment
      }), ss.serviceVersion && {
        "service.version": ss.serviceVersion
      }), {}, {
        "telemetry.sdk.name": ds,
        "telemetry.sdk.version": xs
      })
    }
    const gB = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function eB(ss, ds) {
      const xs = Yf({}, ss),
        fs = {};
      for (const Bs of gB)({}).hasOwnProperty.call(xs, Bs) && (fs[Bs] = xs[Bs], delete xs[Bs]);
      return [...FB(xs, ds), ...FB(fs, ds)]
    }
    const RB = {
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
      SB = {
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
      bB = SB.info;

    function WB(ss) {
      try {
        return Gf(String(ss))
      } catch (ss) {
        return Bf
      }
    }

    function cB(ss, ds, xs, fs) {
      const Bs = ss.level || "info",
        {
          text: Gs,
          number: Ys
        } = SB[Bs] || bB,
        Xs = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(ss) + "000000"
        }(vd(fs) ? fs : void 0),
        rs = {};
      ds.distinctId && (rs.posthogDistinctId = ds.distinctId), ds.sessionId && (rs.sessionId = ds.sessionId), ds.windowId && (rs["window.id"] = ds.windowId), Hd(ds.sessionStartTimestamp) || (rs.sessionStartTimestamp = String(ds.sessionStartTimestamp)), Hd(ds.lastActivityTimestamp) || (rs.lastActivityTimestamp = String(ds.lastActivityTimestamp)), ds.currentUrl && (rs["url.full"] = ds.currentUrl), ds.screenName && (rs["screen.name"] = ds.screenName), ds.appState && (rs["app.state"] = ds.appState), ds.activeFeatureFlags && ds.activeFeatureFlags.length > 0 && (rs.feature_flags = ds.activeFeatureFlags);
      const Es = gf({}, rs),
        qs = ss.attributes;
      if (qs) {
        let ss = [];
        try {
          ss = Object.keys(qs)
        } catch (ds) {
          ss = []
        }
        for (const xs of ss) {
          let ss;
          try {
            ss = qs[xs]
          } catch (ds) {
            ss = Bf
          }
          Object.defineProperty(Es, xs, {
            value: ss,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const Ns = {
        timeUnixNano: Xs,
        observedTimeUnixNano: Xs,
        severityNumber: Ys,
        severityText: Gs,
        body: {
          stringValue: WB(ss.body)
        },
        attributes: FB(Es, xs)
      };
      return ss.trace_id && (Ns.traceId = ss.trace_id), ss.span_id && (Ns.spanId = ss.span_id), Sd(ss.trace_flags) || (Ns.flags = ss.trace_flags), Ns
    }

    function HB(ss, ds, xs) {
      return uB(ss, ds, xs)
    }

    function vB(ss, ds, xs, fs) {
      return {
        resourceLogs: [{
          resource: {
            attributes: eB(ds)
          },
          scopeLogs: [{
            scope: {
              name: xs,
              version: fs
            },
            logRecords: ss
          }]
        }]
      }
    }
    var UB = class {
      constructor(ss) {
        this._onFire = ss, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(ss) {
        this.clear(), this._firesAt = Date.now() + ss, this._timer = Lf((() => {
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

    function TB() {
      return .75 + .5 * Math.random()
    }

    function yB(ss, ds, xs, fs) {
      const Bs = Math.min(Math.max(0, ds - 1), 6),
        Gs = ss * Math.pow(2, Bs);
      return Math.round((void 0 === fs ? Gs : Math.min(Gs, Math.max(fs, ss))) * xs)
    }
    var ZB = class {
      constructor(ss, ds, xs, fs, Bs) {
        let Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          Ys = arguments.length > 6 ? arguments[6] : void 0;
        var Xs;
        this._instance = ss, this._config = ds, this._logger = xs, this._getContext = fs, this._onReady = Bs, this._waitForStoragePersist = Gs, this._scopeName = Ys, this._flushTimer = new UB((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new rf, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = ds.maxBufferSize, this._maxQueueSize = Math.max(null !== (Xs = ds.maxQueueSize) && void 0 !== Xs ? Xs : ds.maxBufferSize, ds.maxBufferSize), this._flushIntervalMs = ds.flushIntervalMs, this._maxBatchRecordsPerPost = ds.maxBatchRecordsPerPost, this._rateCapWindowMs = ds.rateCapWindowMs, this._maxLogsPerInterval = ds.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(rd.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(ss, ds) {
        var xs;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == ss ? void 0 : ss.body)) return;
        const fs = this._runBeforeSend(ss);
        if (null === fs) return;
        if (!fs.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const Bs = {
          record: cB(fs, null !== (xs = null == ds ? void 0 : ds.context) && void 0 !== xs ? xs : this._getContext(), this._logger, null == ds ? void 0 : ds.occurredAtMs)
        };
        this._onReady((() => this._enqueue(Bs)))
      }
      _runBeforeSend(ss) {
        const ds = this._config.beforeSend;
        if (!ds) return ss;
        const xs = ud(ds) ? ds : [ds];
        let fs = ss;
        for (const Bs of xs) try {
          const ss = Bs(fs);
          if (!ss) return this._logger.info("Log was rejected in beforeSend function"), null;
          fs = ss
        } catch (ss) {
          return this._logger.error("Error in beforeSend function for log:", ss), null
        }
        return fs
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const ss = Date.now(),
          ds = ss - this._intervalWindowStart;
        return this._rateCapWindowMs > ds && ds >= 0 || (this._intervalWindowStart = ss, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var ss = this;
        return Pd((function*() {
          if (!ss._instance.isDisabled) return ss._flushPromise || (ss._flushPromise = ss._flushInner().finally((() => {
            ss._flushPromise = null
          }))), ss._flushPromise
        }))()
      }
      _flushInner() {
        var ss = this;
        return Pd((function*() {
          var ds;
          ss._flushTimer.clear();
          let xs = null !== (ds = ss._instance.getPersistedProperty(rd.LogsQueue)) && void 0 !== ds ? ds : [];
          if (0 === xs.length) return;
          const fs = xs.length;
          let Bs = 0;
          for (; xs.length > 0 && fs > Bs;) {
            var Gs, Ys;
            const ds = ss._queueGeneration;
            ss._evictedSinceAdvance = 0;
            const fs = Math.min(xs.length, ss._maxBatchRecordsPerPost),
              Xs = xs.slice(0, fs),
              rs = vB(Xs.map((ss => ss.record)), ss._buildResourceAttributes(), null !== (Gs = ss._scopeName) && void 0 !== Gs ? Gs : ss._instance.getLibraryId(), ss._instance.getLibraryVersion()),
              Es = yield ss._instance._sendLogsBatch(rs);
            if (ss._queueGeneration !== ds) return;
            if ("too-large" === Es.kind && Xs.length > 1) ss._maxBatchRecordsPerPost = Math.max(1, Math.floor(Xs.length / 2)), ss._logger.warn(`Logs batch of size ${Xs.length} was too large for the ingestion endpoint, reducing batch size to ${ss._maxBatchRecordsPerPost}`);
            else {
              if (ss._retryAfter.record(Es), ss._flushTimer.pending && ss._flushTimer.arm(Math.max(ss._flushIntervalMs, ss._retryAfter.remainingMs())), "retry-later" === Es.kind) throw Es.error;
              if ("too-large" === Es.kind ? ss._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === Es.kind && ss._config.maxBatchRecordsPerPost > ss._maxBatchRecordsPerPost && (ss._maxBatchRecordsPerPost = Math.min(ss._config.maxBatchRecordsPerPost, ss._maxBatchRecordsPerPost + 1)), yield ss._persistQueueAdvance(Xs.length), xs = null !== (Ys = ss._instance.getPersistedProperty(rd.LogsQueue)) && void 0 !== Ys ? Ys : [], Bs += Xs.length, "fatal" === Es.kind) throw Es.error
            }
          }
        }))()
      }
      _persistQueueAdvance(ss) {
        var ds = this;
        return Pd((function*() {
          var xs;
          const fs = Math.max(0, ss - ds._evictedSinceAdvance),
            Bs = null !== (xs = ds._instance.getPersistedProperty(rd.LogsQueue)) && void 0 !== xs ? xs : [];
          ds._instance.setPersistedProperty(rd.LogsQueue, Bs.slice(fs)), yield ds._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return HB(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(ss) {
        var ds;
        if (this._instance.optedOut) return;
        const xs = null !== (ds = this._instance.getPersistedProperty(rd.LogsQueue)) && void 0 !== ds ? ds : [];
        this._maxQueueSize > xs.length || (xs.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), xs.push(ss), this._instance.setPersistedProperty(rd.LogsQueue, xs), this._maxBufferSize > xs.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(yB(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const ss = this._instance.getPersistedProperty(rd.LogsQueue);
        return !!ss && ss.length > 0
      }
      shutdown(ss) {
        var ds = this;
        return Pd((function*() {
          ds._flushTimer.clear();
          const xs = ds.flush().catch((() => {}));
          void 0 !== ss ? yield Vf(xs, ss): yield xs
        }))()
      }
      flushWithTimeout(ss) {
        var ds = this;
        return Pd((function*() {
          const xs = ds.flush();
          yield Vf(xs, ss, (() => {
            xs.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (ss => {
          this._consecutiveFlushFailures++, this._flushJitter = TB(), this._logger.error("PostHog logs flush failed:", ss)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const CB = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function AB(ss) {
      return String(ss) + "000000"
    }

    function zB(ss, ds, xs, fs) {
      let Bs = "";
      return fs && (Bs = Object.keys(fs).sort().map((ss => `${JSON.stringify(ss)}:${JSON.stringify(fs[ss])}`)).join(",")), `${ss}\0${ds}\0${null!=xs?xs:""}\0${Bs}`
    }
    var aB = class {
      constructor(ss, ds, xs) {
        this._instance = ss, this._config = ds, this._logger = xs, this._series = new Map, this._flushTimer = new UB((() => this.flush().catch((ss => {
          this._logger.error("Metrics flush failed:", ss)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new rf, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: ss,
          type: "count",
          value: ds,
          unit: null == xs ? void 0 : xs.unit,
          attributes: null == xs ? void 0 : xs.attributes
        })
      }
      gauge(ss, ds, xs) {
        this._capture({
          name: ss,
          type: "gauge",
          value: ds,
          unit: null == xs ? void 0 : xs.unit,
          attributes: null == xs ? void 0 : xs.attributes
        })
      }
      histogram(ss, ds, xs) {
        this._capture({
          name: ss,
          type: "histogram",
          value: ds,
          unit: null == xs ? void 0 : xs.unit,
          attributes: null == xs ? void 0 : xs.attributes
        })
      }
      flush() {
        var ss = this;
        const ds = this._flushPromise,
          xs = function() {
            var xs = Pd((function*() {
              ds && (yield ds.catch((() => {}))), yield ss._doFlush()
            }));
            return function() {
              return xs.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === xs && (this._flushPromise = null)
          }));
        return this._flushPromise = xs, xs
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
        const ds = this._runBeforeSend(ss);
        if (null === ds) return;
        if (!ds.name || "string" != typeof ds.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof ds.value || !Number.isFinite(ds.value)) return void this._logger.warn(`Dropping metric '${ds.name}': value must be a finite number`);
        if ("count" === ds.type && 0 > ds.value) return void this._logger.warn(`Dropping count '${ds.name}': counters are monotonic, value must be >= 0`);
        let xs, fs;
        try {
          xs = ds.attributes ? gf({}, ds.attributes) : void 0, fs = zB(ds.type, ds.name, ds.unit, xs)
        } catch (ss) {
          return void this._logger.warn(`Dropping metric '${ds.name}': attributes could not be serialized`, ss)
        }
        let Bs = this._series.get(fs);
        if (!Bs) {
          if (!this._admitNewSeries()) return;
          Bs = {
            name: ds.name,
            type: ds.type,
            unit: ds.unit,
            attributes: xs,
            windowStartMs: Date.now()
          }, this._series.set(fs, Bs)
        }
        const Gs = this._typeByName.get(ds.name);
        void 0 === Gs ? this._typeByName.set(ds.name, ds.type) : Gs === ds.type || this._typeCollisionWarned.has(ds.name) || (this._typeCollisionWarned.add(ds.name), this._logger.warn(`Metric name '${ds.name}' is already used as a ${Gs}; recording it as a ${ds.type} too will blend both series in charts. Use a distinct name.`)), this._fold(Bs, ds.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(ss, ds) {
        switch (ss.type) {
          case "count":
            var xs;
            ss.total = (null !== (xs = ss.total) && void 0 !== xs ? xs : 0) + ds;
            break;
          case "gauge":
            ss.last = ds;
            break;
          case "histogram": {
            ss.hist || (ss.hist = {
              count: 0,
              sum: 0,
              min: ds,
              max: ds,
              bucketCounts: new Array(CB.length + 1).fill(0)
            });
            const xs = ss.hist;
            xs.count += 1, xs.sum += ds, xs.min = Math.min(xs.min, ds), xs.max = Math.max(xs.max, ds), xs.bucketCounts[function(ss, ds) {
              for (let xs = 0; ds.length > xs; xs++)
                if (ds[xs] >= ss) return xs;
              return ds.length
            }(ds, CB)] += 1;
            break
          }
        }
      }
      _runBeforeSend(ss) {
        const ds = this._config.beforeSend;
        if (!ds) return ss;
        const xs = ud(ds) ? ds : [ds];
        let fs = ss;
        for (const Bs of xs) try {
          const ss = Bs(fs);
          if (!ss) return this._logger.info("Metric was rejected in beforeSend function"), null;
          fs = ss
        } catch (ss) {
          return this._logger.error("Error in beforeSend function for metric:", ss), null
        }
        return fs
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(yB(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var ss = this;
        return Pd((function*() {
          if (ss._flushTimer.clear(), 0 === ss._series.size) return;
          const ds = ss._series;
          ss._series = new Map, ss._seriesCapWarned = !1, ss._typeByName = new Map, ss._typeCollisionWarned = new Set;
          const xs = ss._generation,
            fs = yield ss._instance._sendMetricsBatch(ss._buildPayload(ds));
          if (xs === ss._generation) switch (ss._retryAfter.record(fs), "retry-later" === fs.kind ? (ss._consecutiveFlushFailures++, ss._flushJitter = TB()) : (ss._consecutiveFlushFailures = 0, ss._flushJitter = 1), ss._flushTimer.pending && ss._flushTimer.arm(ss._nextFlushDelay()), fs.kind) {
            case "ok":
              return;
            case "retry-later":
              return ss._mergeWindowBack(ds), void ss._flushTimer.armNoEarlierThan(ss._nextFlushDelay());
            case "too-large":
              return void ss._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void ss._logger.error("Failed to send metrics batch:", fs.error)
          }
        }))()
      }
      _buildPayload(ss) {
        return ds = this._buildMetrics(ss), xs = function(ss, ds, xs) {
          return uB(ss, ds, xs)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), fs = this._instance.getLibraryId(), Bs = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: eB(xs)
            },
            scopeMetrics: [{
              scope: {
                name: fs,
                version: Bs
              },
              metrics: ds
            }]
          }]
        };
        var ds, xs, fs, Bs
      }
      _buildMetrics(ss) {
        const ds = AB(Date.now()),
          xs = new Map;
        for (const Ys of ss.values()) {
          var fs;
          const ss = zB(Ys.type, Ys.name, Ys.unit, void 0);
          let Xs = xs.get(ss);
          Xs || (Xs = gf({
            name: Ys.name
          }, Ys.unit && {
            unit: Ys.unit
          }), "count" === Ys.type ? Xs.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === Ys.type ? Xs.gauge = {
            dataPoints: []
          } : Xs.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, xs.set(ss, Xs));
          const rs = FB(null !== (fs = Ys.attributes) && void 0 !== fs ? fs : {}, this._logger),
            Es = AB(Ys.windowStartMs);
          if ("count" === Ys.type) {
            var Bs;
            const ss = {
              attributes: rs,
              startTimeUnixNano: Es,
              timeUnixNano: ds,
              asDouble: null !== (Bs = Ys.total) && void 0 !== Bs ? Bs : 0
            };
            Xs.sum.dataPoints.push(ss)
          } else if ("gauge" === Ys.type) {
            var Gs;
            const ss = {
              attributes: rs,
              timeUnixNano: ds,
              asDouble: null !== (Gs = Ys.last) && void 0 !== Gs ? Gs : 0
            };
            Xs.gauge.dataPoints.push(ss)
          } else Ys.hist && Xs.histogram.dataPoints.push({
            attributes: rs,
            startTimeUnixNano: Es,
            timeUnixNano: ds,
            count: Ys.hist.count,
            sum: Ys.hist.sum,
            min: Ys.hist.min,
            max: Ys.hist.max,
            bucketCounts: Ys.hist.bucketCounts,
            explicitBounds: CB
          })
        }
        return Array.from(xs.values())
      }
      _mergeWindowBack(ss) {
        for (const [fs, Bs] of ss) {
          const ss = this._series.get(fs);
          if (ss) switch (ss.windowStartMs = Math.min(ss.windowStartMs, Bs.windowStartMs), ss.type) {
            case "count":
              var ds, xs;
              ss.total = (null !== (ds = ss.total) && void 0 !== ds ? ds : 0) + (null !== (xs = Bs.total) && void 0 !== xs ? xs : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (Bs.hist)
                if (ss.hist) {
                  ss.hist.count += Bs.hist.count, ss.hist.sum += Bs.hist.sum, ss.hist.min = Math.min(ss.hist.min, Bs.hist.min), ss.hist.max = Math.max(ss.hist.max, Bs.hist.max);
                  for (let ds = 0; ss.hist.bucketCounts.length > ds; ds++) ss.hist.bucketCounts[ds] += Bs.hist.bucketCounts[ds]
                } else ss.hist = Bs.hist
          } else this._admitNewSeries() && this._series.set(fs, Bs)
        }
      }
    };
    const lB = function(ss) {
        let {
          debugEnabled: ds
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const xs = {
          _log(xs) {
            let fs;
            try {
              fs = typeof window > "u" ? void 0 : window
            } catch (ss) {
              return
            }
            for (var Gs = arguments.length, Ys = new Array(Gs > 1 ? Gs - 1 : 0), Xs = 1; Xs < Gs; Xs++) Ys[Xs - 1] = arguments[Xs];
            fs && (Bs.DEBUG || fs.POSTHOG_DEBUG || ds) && !Sd(fs.console) && fs.console && ("__rrweb_original__" in fs.console[xs] ? fs.console[xs].__rrweb_original__ : fs.console[xs])(ss, ...Ys)
          },
          debug() {
            for (var ss = arguments.length, ds = new Array(ss), fs = 0; fs < ss; fs++) ds[fs] = arguments[fs];
            xs._log("debug", ...ds)
          },
          info() {
            for (var ss = arguments.length, ds = new Array(ss), fs = 0; fs < ss; fs++) ds[fs] = arguments[fs];
            xs._log("log", ...ds)
          },
          warn() {
            for (var ss = arguments.length, ds = new Array(ss), fs = 0; fs < ss; fs++) ds[fs] = arguments[fs];
            xs._log("warn", ...ds)
          },
          error() {
            for (var ss = arguments.length, ds = new Array(ss), fs = 0; fs < ss; fs++) ds[fs] = arguments[fs];
            xs._log("error", ...ds)
          },
          critical() {
            for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
            console.error(ss, ...xs)
          },
          uninitializedWarning(ss) {
            xs.error(`You must initialize PostHog before calling ${ss}`)
          },
          createLogger: (ds, xs) => lB(`${ss} ${ds}`, xs)
        };
        return xs
      },
      oB = lB("[PostHog.js]"),
      mB = oB.createLogger;

    function IB(ss, ds) {
      ud(ss) && ss.forEach(ds)
    }

    function QB(ss, ds) {
      if (!Hd(ss))
        if (ud(ss)) ss.forEach(ds);
        else if ((ss => ss instanceof FormData)(ss)) ss.forEach(((ss, xs) => ds(ss, xs)));
      else
        for (const xs in ss) Od.call(ss, xs) && ds(ss[xs], xs)
    }
    const kB = function(ss) {
      for (var ds = arguments.length, xs = new Array(ds > 1 ? ds - 1 : 0), fs = 1; fs < ds; fs++) xs[fs - 1] = arguments[fs];
      for (const Bs of xs)
        for (const ds in Bs) void 0 !== Bs[ds] && (ss[ds] = Bs[ds]);
      return ss
    };

    function PB(ss) {
      const ds = Object.keys(ss);
      let xs = ds.length;
      const fs = new Array(xs);
      for (; xs--;) fs[xs] = [ds[xs], ss[ds[xs]]];
      return fs
    }
    const nB = function(ss) {
        return function() {
          try {
            for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
            return ss.apply(this, xs)
          } catch (ss) {
            oB.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), oB.critical(ss)
          }
        }
      },
      MB = function(ss) {
        const ds = {};
        return QB(ss, (function(ss, xs) {
          (bd(ss) && ss.length > 0 || vd(ss)) && (ds[xs] = ss)
        })), ds
      };

    function tB(ss) {
      const ds = gf({}, ss);
      for (const xs of ["name", "message", "stack", "cause", "errors"]) try {
        xs in ss && (ds[xs] = ss[xs])
      } catch (ss) {}
      return ds
    }
    const hB = ["herokuapp.com", "vercel.app", "netlify.app"];

    function DB(ss) {
      const ds = null == ss ? void 0 : ss.hostname;
      if (!bd(ds)) return !1;
      const xs = ds.split(".").slice(-2).join(".");
      for (const fs of hB)
        if (xs === fs) return !1;
      return !0
    }

    function sG(ss, ds, xs, fs) {
      const {
        capture: Bs = !1,
        passive: Gs = !0
      } = null != fs ? fs : {};
      null == ss || ss.addEventListener(ds, xs, {
        capture: Bs,
        passive: Gs
      })
    }

    function jG(ss) {
      return "ph_toolbar_internal" === ss.name
    }
    const dG = ss => {
      if (jd) {
        try {
          const ds = ss + "=",
            xs = jd.cookie.split(";").filter((ss => ss.length));
          for (let ss = 0; xs.length > ss; ss++) {
            let fs = xs[ss];
            for (;
              " " == fs.charAt(0);) fs = fs.substring(1, fs.length);
            if (0 === fs.indexOf(ds)) return decodeURIComponent(fs.substring(ds.length, fs.length))
          }
        } catch (ss) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(ss) {
      return 0 > ss ? Math.ceil(ss) : Math.floor(ss)
    }), Number.isInteger || (Number.isInteger = function(ss) {
      return vd(ss) && isFinite(ss) && Math.floor(ss) === ss
    });
    var xG = class ss {
        constructor(ss) {
          if (this.bytes = ss, 16 !== ss.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(ds, xs, fs, Bs) {
          if (!Number.isInteger(ds) || !Number.isInteger(xs) || !Number.isInteger(fs) || !Number.isInteger(Bs) || 0 > ds || 0 > xs || 0 > fs || 0 > Bs || ds > 0xffffffffffff || xs > 4095 || fs > 1073741823 || Bs > 4294967295) throw new RangeError("invalid field value");
          const Gs = new Uint8Array(16);
          return Gs[0] = ds / Math.pow(2, 40), Gs[1] = ds / Math.pow(2, 32), Gs[2] = ds / Math.pow(2, 24), Gs[3] = ds / Math.pow(2, 16), Gs[4] = ds / 256, Gs[5] = ds, Gs[6] = 112 | xs >>> 8, Gs[7] = xs, Gs[8] = 128 | fs >>> 24, Gs[9] = fs >>> 16, Gs[10] = fs >>> 8, Gs[11] = fs, Gs[12] = Bs >>> 24, Gs[13] = Bs >>> 16, Gs[14] = Bs >>> 8, Gs[15] = Bs, new ss(Gs)
        }
        toString() {
          let ss = "";
          for (let ds = 0; this.bytes.length > ds; ds++) ss = ss + (this.bytes[ds] >>> 4).toString(16) + (15 & this.bytes[ds]).toString(16), 3 !== ds && 5 !== ds && 7 !== ds && 9 !== ds || (ss += "-");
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
          for (let ds = 0; 16 > ds; ds++) {
            const xs = this.bytes[ds] - ss.bytes[ds];
            if (0 !== xs) return Math.sign(xs)
          }
          return 0
        }
      },
      fG = class {
        generate() {
          const ss = this.generateOrAbort();
          if (!Sd(ss)) return ss;
          {
            this._timestamp = 0;
            const ss = this.generateOrAbort();
            if (Sd(ss)) throw new Error("Could not generate UUID after timestamp reset");
            return ss
          }
        }
        generateOrAbort() {
          const ss = (() => {
            const ss = Date.now();
            return vd(ss) && isFinite(ss) ? Math.min(Math.max(Math.floor(ss), 0), 0xffffffffffff) : 0
          })();
          if (ss > this._timestamp) this._timestamp = ss, this._resetCounter();
          else {
            if (this._timestamp >= ss + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return xG.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new BG
        }
      };
    let JG = ss => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let ds = 0; ss.length > ds; ds++) ss[ds] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return ss
    };
    hj && !Sd(hj.crypto) && crypto.getRandomValues && (JG = ss => crypto.getRandomValues(ss));
    var BG = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (JG(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let GG;
    const YG = () => XG().toString(),
      XG = () => (GG || (GG = new fG)).generate();
    let rG = "";
    const EG = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let qG = null;
    const NG = {
      _is_supported() {
        if (!cd(qG)) return qG;
        if (qG = !1, jd) try {
          const ss = `__ph_cookie_support_${YG()}`;
          NG._set(ss, "xyz"), qG = '"xyz"' === dG(ss), NG._remove(ss)
        } catch (fs) {
          qG = !1
        }
        return qG
      },
      _error(ss) {
        oB.error("cookieStore error: " + ss)
      },
      _get: dG,
      _parse(ss) {
        let ds;
        try {
          ds = JSON.parse(NG._get(ss)) || {}
        } catch (ss) {}
        return ds
      },
      _set(ss, ds, xs, fs, Bs) {
        if (!jd) return !1;
        try {
          let Gs = "",
            Ys = "";
          const Xs = function(ss, ds) {
            if (ds) {
              let ds = function(ss) {
                let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jd;
                if (rG) return rG;
                if (!ds) return "";
                if (["localhost", "127.0.0.1"].includes(ss)) return "";
                const xs = ss.split(".");
                let fs = Math.min(xs.length, 8);
                const Bs = "dmn_chk_" + YG();
                for (; !rG && fs--;) {
                  const ss = xs.slice(fs).join("."),
                    Gs = Bs + "=1;domain=." + ss + ";path=/";
                  ds.cookie = Gs + ";max-age=3", ds.cookie.includes(Bs) && (ds.cookie = Gs + ";max-age=0", rG = ss)
                }
                return rG
              }(ss);
              if (!ds) {
                const xs = (ss => {
                  const ds = ss.match(EG);
                  return ds ? ds[0] : ""
                })(ss);
                xs !== ds && oB.info("Warning: cookie subdomain discovery mismatch", xs, ds), ds = xs
              }
              return ds ? "; domain=." + ds : ""
            }
            return ""
          }(jd.location.hostname, fs);
          if (xs) {
            const ss = new Date;
            ss.setTime(ss.getTime() + 864e5 * xs), Gs = "; expires=" + ss.toUTCString()
          }
          Bs && (Ys = "; secure");
          const rs = ss + "=" + encodeURIComponent(JSON.stringify(ds)) + Gs + "; SameSite=Lax; path=/" + Xs + Ys;
          return rs.length > 3686.4 && oB.warn("cookieStore warning: large cookie, len=" + rs.length), jd.cookie = rs, !0
        } catch (ss) {
          return !1
        }
      },
      _remove(ss, ds) {
        if ((null == jd ? void 0 : jd.cookie) && (!ds || !cd(dG(ss)))) try {
          NG._set(ss, "", -1, ds)
        } catch (ss) {
          return
        }
      }
    };
    let KG = null;
    const wG = {
        _is_supported() {
          if (!cd(KG)) return KG;
          let ss = !0;
          if (Sd(hj)) ss = !1;
          else try {
            const ds = "__mplssupport__";
            wG._set(ds, "xyz"), '"xyz"' !== wG._get(ds) && (ss = !1), wG._remove(ds)
          } catch (Bs) {
            ss = !1
          }
          return ss || oB.error("localStorage unsupported; falling back to cookie store"), KG = ss, ss
        },
        _error(ss) {
          oB.error("localStorage error: " + ss)
        },
        _get(ss) {
          try {
            return null == hj ? void 0 : hj.localStorage.getItem(ss)
          } catch (ss) {
            wG._error(ss)
          }
          return null
        },
        _parse(ss) {
          try {
            return JSON.parse(wG._get(ss)) || {}
          } catch (ss) {}
          return null
        },
        _set(ss, ds) {
          try {
            return null == hj || hj.localStorage.setItem(ss, JSON.stringify(ds)), !0
          } catch (ss) {
            wG._error(ss)
          }
          return !1
        },
        _remove(ss) {
          try {
            null == hj || hj.localStorage.removeItem(ss)
          } catch (ss) {
            wG._error(ss)
          }
        }
      },
      LG = [Vs, Xs, ws, rs, Os, Ns, qs, Es, Fs],
      VG = [Ss, Rs, sj, jj, Sj, Rj, vs, Oj],
      FG = ss => ss + "_cpm",
      iG = ["__proto__", "constructor", "prototype"],
      OG = ss => {
        if (!ed(ss)) return {};
        const ds = {};
        return Object.keys(ss).forEach((xs => {
          -1 === iG.indexOf(xs) && (ds[xs] = ss[xs])
        })), ds
      },
      pG = function(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const xs = {};
        return [...VG, ...ds].forEach((ds => {
          const fs = ss[ds];
          Sd(fs) || cd(fs) || "" === fs || (xs[ds] = fs)
        })), xs
      },
      uG = ss => {
        let ds = 5381,
          xs = 2166136261;
        for (let fs = 0; ss.length > fs; fs++) {
          const Bs = ss.charCodeAt(fs);
          ds = 33 * ds ^ Bs, xs = Math.imul(xs ^ Bs, 16777619)
        }
        return ss.length.toString(36) + "." + (ds >>> 0).toString(36) + "." + (xs >>> 0).toString(36)
      },
      gG = (ss, ds) => ({
        p: ds,
        f: uG(JSON.stringify(ss))
      }),
      eG = (ss, ds) => {
        if (!ds) return {
          properties: [],
          isValid: !1
        };
        try {
          const xs = NG._parse(FG(ss)),
            fs = (null == xs ? void 0 : xs.f) === uG(ds) && ud(xs.p);
          return {
            properties: fs ? xs.p : [],
            isValid: fs
          }
        } catch (ss) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      RG = (ss, ds) => ds + "|" + (NG._get(FG(ss)) || ""),
      SG = {},
      bG = {
        _is_supported: () => !0,
        _error(ss) {
          oB.error("memoryStorage error: " + ss)
        },
        _get: ss => ss in SG ? SG[ss] : null,
        _parse: ss => ss in SG ? SG[ss] : null,
        _set: (ss, ds) => (SG[ss] = ds, !0),
        _remove(ss) {
          delete SG[ss]
        }
      };
    let WG = null;
    const cG = {
      _is_supported() {
        if (!cd(WG)) return WG;
        if (WG = !0, Sd(hj)) WG = !1;
        else try {
          const ss = "__support__";
          cG._set(ss, "xyz"), '"xyz"' !== cG._get(ss) && (WG = !1), cG._remove(ss)
        } catch (fs) {
          WG = !1
        }
        return WG
      },
      _error(ss) {
        oB.error("sessionStorage error: ", ss)
      },
      _get(ss) {
        try {
          return null == hj ? void 0 : hj.sessionStorage.getItem(ss)
        } catch (ss) {
          cG._error(ss)
        }
        return null
      },
      _parse(ss) {
        try {
          return JSON.parse(cG._get(ss)) || null
        } catch (ss) {}
        return null
      },
      _set(ss, ds) {
        try {
          return null == hj || hj.sessionStorage.setItem(ss, JSON.stringify(ds)), !0
        } catch (ss) {
          cG._error(ss)
        }
        return !1
      },
      _remove(ss) {
        try {
          null == hj || hj.sessionStorage.removeItem(ss)
        } catch (ss) {
          cG._error(ss)
        }
      }
    };
    var HG = class {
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
        this.Ww._set(this._storageKey, ss ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.Ww._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: ss,
          opt_out_capturing_cookie_prefix: ds,
          consent_persistence_name: xs
        } = this._instance.config;
        return xs || (ds ? ds + ss : "__ph_opt_in_out_" + ss)
      }
      get _storedConsent() {
        const ss = this.Ww._get(this._storageKey);
        return Id(ss) ? 1 : Kd(Qd, ss) ? 0 : -1
      }
      get Ww() {
        const ss = this._config.opt_out_capturing_persistence_type,
          ds = "localStorage" === ss ? wG : NG,
          xs = ds._is_supported() ? ds : bG;
        if (!this._persistentStore || this._persistentStore !== xs) {
          this._persistentStore = xs;
          const ds = "localStorage" === ss ? NG : wG;
          ds._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(Id(ds._get(this._storageKey))), ds._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == sd ? void 0 : sd.doNotTrack, null == sd ? void 0 : sd.msDoNotTrack, Xd.doNotTrack, null == sd ? void 0 : sd.globalPrivacyControl].some((ss => Id(ss)))
      }
    };

    function vG(ss, ds) {
      var xs;
      const fs = null == ss || null === (xs = ss.config) || void 0 === xs ? void 0 : xs.get_current_url;
      if (!gd(fs)) return ds;
      try {
        const ss = fs(ds);
        return bd(ss) && ss ? ss : ds
      } catch (ss) {
        return oB.error("Error in get_current_url, falling back to window.location.href", ss), ds
      }
    }

    function UG(ss) {
      var ds;
      return ss instanceof Element && ("__POSTHOG_TOOLBAR__" === ss.id || !!(null === (ds = ss.closest) || void 0 === ds ? void 0 : ds.call(ss, ".toolbar-global-fade-container")))
    }

    function TG(ss) {
      return !!ss && 1 === ss.nodeType
    }

    function yG(ss, ds) {
      return !!ss && !!ss.tagName && ss.tagName.toLowerCase() === ds.toLowerCase()
    }

    function ZG(ss) {
      return !!ss && 3 === ss.nodeType
    }

    function CG(ss) {
      return !!ss && 11 === ss.nodeType && TG(ss.host)
    }

    function AG(ss) {
      return ss ? wd(ss).split(/\s+/) : []
    }

    function zG(ss, ds) {
      const xs = function(ss) {
        var ds;
        const xs = null == hj || null === (ds = hj.location) || void 0 === ds ? void 0 : ds.href;
        return Sd(xs) ? void 0 : vG(ss, xs)
      }(ds);
      return !!(xs && ss && ss.some((ss => xs.match(ss))))
    }

    function aG(ss) {
      let ds = "";
      switch (typeof ss.className) {
        case "string":
          ds = ss.className;
          break;
        case "object":
          ds = (ss.className && "baseVal" in ss.className ? ss.className.baseVal : null) || ss.getAttribute("class") || "";
          break;
        default:
          ds = ""
      }
      return AG(ds)
    }

    function lG(ss) {
      return Hd(ss) ? null : wd(ss).split(/(\s+)/).filter((ss => FY(ss))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function oG(ss) {
      let ds = "";
      return XY(ss) && !rY(ss) && ss.childNodes && ss.childNodes.length && QB(ss.childNodes, (function(ss) {
        var xs;
        ZG(ss) && ss.textContent && (ds += null !== (xs = lG(ss.textContent)) && void 0 !== xs ? xs : "")
      })), wd(ds)
    }

    function mG(ss) {
      var ds;
      return Sd(ss.target) ? ss.srcElement || null : (null === (ds = ss.target) || void 0 === ds ? void 0 : ds.shadowRoot) ? ss.composedPath()[0] || null : ss.target || null
    }
    const IG = ["a", "button", "form", "input", "select", "textarea", "label"];

    function QG(ss, ds) {
      const xs = ss.matches || ss.matchesSelector || ss.msMatchesSelector || ss.mozMatchesSelector || ss.webkitMatchesSelector || ss.oMatchesSelector;
      try {
        return !!xs && xs.call(ss, ds)
      } catch (ss) {
        return !1
      }
    }

    function kG(ss, ds) {
      if (Sd(ds)) return !0;
      for (const xs of ss)
        if (ds.some((ss => QG(xs, ss)))) return !0;
      return !1
    }

    function PG(ss) {
      const ds = ss.parentNode;
      return !(!ds || !TG(ds)) && ds
    }
    const nG = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      MG = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      tG = [...MG, "+", "-", "\u2212", "\u2013"],
      hG = tG.length + 10,
      DG = ["button", "a", "input", "select", "textarea", "label"],
      sY = ["button", "link", "tab", "menuitem", "option"],
      jY = (ss, ds) => /[a-z0-9]/i.test(ds) ? Kd(tG, ds) ? new RegExp(`\\b${ds}\\b`).test(ss) : ss.includes(ds) : ss === ds,
      dY = ss => Kd(DG, ss.tagName.toLowerCase()) || Kd(sY, (ss.getAttribute("role") || "").toLowerCase());

    function xY(ss) {
      let ds = "",
        xs = "";
      const fs = ss => {
        TG(ss) && XY(ss) && !rY(ss) && (ds += ` ${oG(ss)}`, xs = xs || ss.getAttribute("aria-label") || "", QB(ss.childNodes, fs))
      };
      fs(ss), ds = wd(ds.replace(/\s+/g, " "));
      const Bs = (FY(ds) ? ds : "").toLowerCase(),
        Gs = ss.getAttribute("aria-label") || (Bs ? "" : xs);
      return {
        safeText: Bs,
        ariaLabel: wd(Gs).toLowerCase()
      }
    }
    const fY = [".ph-no-rageclick", ".ph-no-capture"],
      JY = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function BY(ss, ds) {
      if (!hj || GY(ss)) return !1;
      let xs, fs, Bs;
      var Gs, Ys;
      if (Td(ds) ? (xs = !!ds && fY, fs = void 0, Bs = !1) : (xs = null !== (Gs = null == ds ? void 0 : ds.css_selector_ignorelist) && void 0 !== Gs ? Gs : fY, fs = null == ds ? void 0 : ds.content_ignorelist, Bs = null !== (Ys = null == ds ? void 0 : ds.ignore_text_selection) && void 0 !== Ys && Ys), !1 === xs) return !1;
      if (Bs && function(ss) {
          return !(!ss || !TG(ss)) && (!!yG(ss, "textarea") || (yG(ss, "input") ? Kd(JY, (ss.getAttribute("type") || "").toLowerCase()) : function(ss) {
            var ds;
            if (ss.isContentEditable) return !0;
            const xs = null === (ds = ss.getAttribute) || void 0 === ds ? void 0 : ds.call(ss, "contenteditable");
            return "true" === xs || "" === xs
          }(ss)))
        }(ss)) return !1;
      const {
        targetElementList: Xs
      } = YY(ss, !1);
      return !(fs && function(ss, ds) {
        let xs, {
          safeText: fs,
          ariaLabel: Bs
        } = ds;
        if (!0 === ss) xs = MG;
        else {
          if (!ud(ss)) return !1;
          if (ss.length > hG) return oB.error(`[PostHog] content_ignorelist array cannot exceed ${hG} items. Use css_selector_ignorelist for more complex matching.`), !1;
          xs = ss.map((ss => ss.toLowerCase()))
        }
        return xs.some((ss => jY(fs, ss) || jY(Bs, ss)))
      }(fs, function(ss, ds) {
        for (const xs of ds)
          if (dY(xs)) return xY(xs);
        for (const xs of ds) {
          try {
            if ("pointer" !== (null == hj ? void 0 : hj.getComputedStyle(xs).getPropertyValue("cursor"))) break
          } catch (ss) {
            break
          }
          const ds = xY(xs);
          if (ds.safeText || ds.ariaLabel) return ds
        }
        return xY(ss)
      }(ss, Xs)) || kG(Xs, xs))
    }
    const GY = ss => !ss || yG(ss, "html") || !TG(ss),
      YY = (ss, ds) => {
        if (!hj || GY(ss)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let xs = !1;
        const fs = [ss];
        let Bs = ss;
        for (; Bs.parentNode && !yG(Bs, "body");) {
          if (CG(Bs.parentNode)) {
            fs.push(Bs.parentNode.host), Bs = Bs.parentNode.host;
            continue
          }
          const Gs = PG(Bs);
          if (!Gs) break;
          if (ds || IG.indexOf(Gs.tagName.toLowerCase()) > -1) xs = !0;
          else try {
            const ss = hj.getComputedStyle(Gs);
            ss && "pointer" === ss.getPropertyValue("cursor") && (xs = !0)
          } catch (ss) {}
          fs.push(Gs), Bs = Gs
        }
        return {
          parentIsUsefulElement: xs,
          targetElementList: fs
        }
      };

    function XY(ss) {
      const ds = new Set;
      let xs = 0;
      for (let Gs = ss; Gs.parentNode && !yG(Gs, "body"); Gs = Gs.parentNode) {
        if (xs++ >= 1e3 || ds.has(Gs)) return !1;
        ds.add(Gs);
        const ss = aG(Gs);
        if (Kd(ss, "ph-sensitive") || Kd(ss, "ph-no-capture")) return !1
      }
      if (Kd(aG(ss), "ph-include")) return !0;
      const fs = ss.type || "";
      if (bd(fs)) switch (fs.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const Bs = ss.name || ss.id || "";
      return !bd(Bs) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(Bs.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function rY(ss) {
      return !!(yG(ss, "input") && !["button", "checkbox", "submit", "reset"].includes(ss.type) || yG(ss, "select") || yG(ss, "textarea") || "true" === ss.getAttribute("contenteditable"))
    }
    const EY = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      qY = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      NY = [16, 15, 14, 13],
      KY = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      wY = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      LY = /[0-9A-Za-z_]/;

    function VY(ss) {
      let ds = 0,
        xs = !1;
      for (let fs = ss.length - 1; fs >= 0; fs--) {
        let Bs = ss.charCodeAt(fs) - 48;
        xs && (Bs *= 2, Bs > 9 && (Bs -= 9)), ds += Bs, xs = !xs
      }
      return ds % 10 == 0
    }

    function FY(ss) {
      let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (Hd(ss)) return !1;
      if (bd(ss)) {
        if (ss = wd(ss), ds ? EY.test((ss || "").replace(/[- ]/g, "")) : function(ss) {
            let ds;
            for (qY.lastIndex = 0; ds = qY.exec(ss);) {
              const ss = ds[2];
              if (!ss) continue;
              const xs = ss.replace(/[- ]/g, "");
              for (let ds = 0; xs.length > ds; ds++)
                for (const ss of NY) {
                  const fs = ds + ss;
                  if (xs.length >= fs) {
                    const ss = xs.slice(ds, fs);
                    if (EY.test(ss) && VY(ss)) return !0
                  }
                }
            }
            return !1
          }(ss)) return !1;
        if (ds ? KY.test(ss) : function(ss) {
            let ds;
            for (wY.lastIndex = 0; ds = wY.exec(ss);) {
              const ss = ds[1],
                xs = ds[3];
              if (!(ss && xs && LY.test(ss) && LY.test(xs))) return !0
            }
            return !1
          }(ss)) return !1
      }
      return !0
    }

    function iY(ss) {
      let ds = oG(ss);
      return ds = `${ds} ${OY(ss)}`.trim(), FY(ds) ? ds : ""
    }

    function OY(ss) {
      let ds = "";
      return ss && ss.childNodes && ss.childNodes.length && QB(ss.childNodes, (function(ss) {
        var xs;
        if (ss && "span" === (null === (xs = ss.tagName) || void 0 === xs ? void 0 : xs.toLowerCase())) try {
          const xs = oG(ss);
          ds = `${ds} ${xs}`.trim(), ss.childNodes && ss.childNodes.length && (ds = `${ds} ${OY(ss)}`.trim())
        } catch (ss) {
          oB.error("[AutoCapture]", ss)
        }
      })), ds
    }

    function pY(ss) {
      return ss.replace(/"|\\"/g, '\\"')
    }

    function uY(ss) {
      const ds = ss.attr__class;
      if (ds) return ud(ds) ? ds : AG(ds)
    }
    const gY = mB("[Dead Clicks]"),
      eY = () => !0,
      RY = ss => {
        var ds;
        const xs = !!(null === (ds = ss.instance.persistence) || void 0 === ds ? void 0 : ds.get_property(os)),
          fs = ss.instance.config.capture_dead_clicks;
        return Td(fs) ? fs : !!ed(fs) || xs
      };
    var SY = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(ss, ds, xs) {
        this.instance = ss, this.isEnabled = ds, this.onCapture = xs, this.startIfEnabledOrStop()
      }
      onRemoteConfig(ss) {
        if (!ss.ok) return;
        const ds = ss.config;
        "captureDeadClicks" in ds && (this.instance.persistence && this.instance.persistence.register({
          [os]: ds.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(ss) {
        var ds, xs, fs;
        (null === (ds = Xd.__PosthogExtensions__) || void 0 === ds ? void 0 : ds.initDeadClicksAutocapture) ? ss(): null === (xs = Xd.__PosthogExtensions__) || void 0 === xs || null === (fs = xs.loadExternalDependency) || void 0 === fs || fs.call(xs, this.instance, "dead-clicks-autocapture", (ds => {
          ds ? gY.error("failed to load script", ds) : ss()
        }))
      }
      _start() {
        var ss;
        if (jd) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (ss = Xd.__PosthogExtensions__) || void 0 === ss ? void 0 : ss.initDeadClicksAutocapture)) {
            const ss = ed(this.instance.config.capture_dead_clicks) ? gf({}, this.instance.config.capture_dead_clicks) : {};
            ss.__onCapture = this.onCapture, this.onCapture && (ss.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = Xd.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, ss), this._lazyLoadedDeadClicksAutocapture.start(jd), gY.info("starting...")
          }
        } else gY.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, gY.info("stopping..."))
      }
    };
    const bY = mB("[SegmentIntegration]");

    function WY(ss, ds) {
      let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const fs = ss.config.segment;
      if (!fs) return ds();
      const {
        analytics: Bs,
        filterProperties: Gs
      } = (ss => gd(ss.register))(Ys = fs) ? {
        analytics: Ys
      } : Ys;
      var Ys;
      ! function(ss, ds, xs, fs) {
        const Bs = ds => {
            const Bs = () => ds.anonymousId() || YG();
            ss.config.get_device_id = Bs, fs && ds.id() && (ss.register({
              distinct_id: ds.id(),
              $device_id: Bs()
            }), ss.persistence.set_property(Oj, Ij)), xs(fs ? void 0 : ds.anonymousId() || void 0)
          },
          Gs = ds.user();
        "then" in Gs && gd(Gs.then) ? Gs.then(Bs) : Bs(Gs)
      }(ss, Bs, (xs => {
        Bs.register(function(ss, ds) {
          let {
            filterProperties: xs
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || bY.warn("This browser does not have Promise support, and can not use the segment integration");
          const fs = (fs, Bs) => {
            if (!Bs) return fs;
            const Gs = !!ds && fs.event.anonymousId === ds && !fs.event.userId;
            Gs || fs.event.userId || fs.event.anonymousId === ss.get_distinct_id() || (bY.info("No userId set, resetting PostHog"), ss.reset()), Gs || (ds = void 0), fs.event.userId && fs.event.userId !== ss.get_distinct_id() && (bY.info("UserId set, identifying with PostHog"), ss.identify(fs.event.userId));
            let Ys = ss.calculateEventProperties(Bs, fs.event.properties);
            if (!Hd(xs)) {
              const ss = fs.event.properties || {},
                ds = {};
              for (const xs of Object.keys(Ys)) Od.call(ss, xs) || (ds[xs] = Ys[xs]);
              const Bs = ((ss, ds) => {
                const xs = ud(ss) ? ss : [ss];
                let fs = gf({}, ds);
                for (const Bs of xs) try {
                  if (fs = Bs(fs), Hd(fs)) return null
                } catch (ss) {
                  return bY.error("Error in Segment filterProperties:", ss), null
                }
                return fs
              })(xs, ds);
              if (Hd(Bs)) return fs;
              Ys = Bs
            }
            return fs.event.properties = Object.assign({}, Ys, fs.event.properties), fs
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: ss => fs(ss, ss.event.event),
            page: ss => fs(ss, Pj),
            identify: ss => fs(ss, Mj),
            screen: ss => fs(ss, "$screen")
          }
        }(ss, xs, {
          filterProperties: Gs
        })).then((() => {
          ds()
        }), (ss => {
          bY.error("Failed to register the Segment integration", ss), ds()
        }))
      }), xs)
    }
    const cY = "posthog-js";

    function HY(ss) {
      let {
        organization: ds,
        projectId: xs,
        prefix: fs,
        severityAllowList: Bs = ["error"],
        sendExceptionsToPostHog: Gs = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return Ys => {
        var Xs, rs, Es, qs, Ns;
        if ("*" !== Bs && !Bs.includes(Ys.level) || !ss.__loaded) return Ys;
        Ys.tags || (Ys.tags = {});
        const Ks = ss.requestRouter.endpointFor("ui", `/project/${ss.config.token}/person/${ss.get_distinct_id()}`);
        Ys.tags["PostHog Person URL"] = Ks, ss.sessionRecordingStarted() && (Ys.tags["PostHog Recording URL"] = ss.get_session_replay_url({
          withTimestamp: !0
        }));
        const ws = (null === (Xs = Ys.exception) || void 0 === Xs ? void 0 : Xs.values) || [],
          Ls = ws.map((ss => gf(gf({}, ss), {}, {
            stacktrace: ss.stacktrace ? gf(gf({}, ss.stacktrace), {}, {
              type: "raw",
              frames: (ss.stacktrace.frames || []).map((ss => gf(gf({}, ss), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          Vs = {
            $exception_message: (null === (rs = ws[0]) || void 0 === rs ? void 0 : rs.value) || Ys.message,
            $exception_type: null === (Es = ws[0]) || void 0 === Es ? void 0 : Es.type,
            $exception_level: Ys.level,
            $exception_list: Ls,
            $sentry_event_id: Ys.event_id,
            $sentry_exception: Ys.exception,
            $sentry_exception_message: (null === (qs = ws[0]) || void 0 === qs ? void 0 : qs.value) || Ys.message,
            $sentry_exception_type: null === (Ns = ws[0]) || void 0 === Ns ? void 0 : Ns.type,
            $sentry_tags: Ys.tags
          };
        var Fs;
        return ds && xs && (Vs.$sentry_url = (fs || "https://sentry.io/organizations/") + ds + "/issues/?project=" + xs + "&query=" + Ys.event_id), Gs && (null === (Fs = ss.exceptions) || void 0 === Fs || Fs.sendExceptionEvent(Vs)), Ys
      }
    }
    var vY = class {
        constructor(ss, ds, xs, fs, Bs, Gs) {
          this.name = cY, this.setupOnce = function(Ys) {
            Ys(HY(ss, {
              organization: ds,
              projectId: xs,
              prefix: fs,
              severityAllowList: Bs,
              sendExceptionsToPostHog: null == Gs || Gs
            }))
          }
        }
      },
      UY = class {
        constructor(ss) {
          this._onSessionIdChange = (ss, ds, xs) => {
            xs && (xs.noSessionId || xs.activityTimeout || xs.sessionPastMaximumLength || xs.crossTabAdoption) && (oB.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: ss,
              changeReason: xs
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
        doPageView(ss, ds) {
          var xs;
          const fs = this._previousPageViewProperties(ss, ds);
          return this._currentPageview = {
            pathname: null !== (xs = null == hj ? void 0 : hj.location.pathname) && void 0 !== xs ? xs : "",
            pageViewId: ds,
            timestamp: ss
          }, this._instance.scrollManager.resetContext(), fs
        }
        doPageLeave(ss) {
          var ds;
          return this._previousPageViewProperties(ss, null === (ds = this._currentPageview) || void 0 === ds ? void 0 : ds.pageViewId)
        }
        doEvent() {
          var ss;
          return {
            $pageview_id: null === (ss = this._currentPageview) || void 0 === ss ? void 0 : ss.pageViewId
          }
        }
        _previousPageViewProperties(ss, ds) {
          const xs = this._currentPageview;
          if (!xs) return {
            $pageview_id: ds
          };
          let fs = {
            $pageview_id: ds,
            $prev_pageview_id: xs.pageViewId
          };
          const Bs = this._instance.scrollManager.getContext();
          if (Bs && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: ss,
              lastScrollY: ds,
              maxScrollY: xs,
              maxContentHeight: Gs,
              lastContentY: Ys,
              maxContentY: Xs
            } = Bs;
            if (!(Sd(ss) || Sd(ds) || Sd(xs) || Sd(Gs) || Sd(Ys) || Sd(Xs))) {
              ss = Math.ceil(ss), ds = Math.ceil(ds), xs = Math.ceil(xs), Gs = Math.ceil(Gs), Ys = Math.ceil(Ys), Xs = Math.ceil(Xs);
              const Bs = ss > 1 ? hd(ds / ss, 0, 1, oB) : 1,
                rs = ss > 1 ? hd(xs / ss, 0, 1, oB) : 1,
                Es = Gs > 1 ? hd(Ys / Gs, 0, 1, oB) : 1,
                qs = Gs > 1 ? hd(Xs / Gs, 0, 1, oB) : 1;
              fs = kB(fs, {
                $prev_pageview_last_scroll: ds,
                $prev_pageview_last_scroll_percentage: Bs,
                $prev_pageview_max_scroll: xs,
                $prev_pageview_max_scroll_percentage: rs,
                $prev_pageview_last_content: Ys,
                $prev_pageview_last_content_percentage: Es,
                $prev_pageview_max_content: Xs,
                $prev_pageview_max_content_percentage: qs
              })
            }
          }
          return xs.pathname && (fs.$prev_pageview_pathname = xs.pathname), xs.timestamp && (fs.$prev_pageview_duration = (ss.getTime() - xs.timestamp.getTime()) / 1e3), fs
        }
      };
    const TY = ["flags", "surveys"],
      yY = {
        [es]: {
          exposure: "hidden"
        },
        [Ws]: {
          exposure: "hidden"
        },
        [cs]: {
          exposure: "hidden"
        },
        [ys]: {
          exposure: "hidden"
        },
        [vs]: {
          exposure: "hidden"
        },
        [Ts]: {
          exposure: "hidden"
        },
        [Zs]: {
          exposure: "event"
        },
        [Cs]: {
          exposure: "hidden"
        },
        [Is]: {
          exposure: "hidden"
        },
        [As]: {
          exposure: "event"
        },
        [zs]: {
          exposure: "hidden"
        },
        [as]: {
          exposure: "event"
        },
        [ls]: {
          exposure: "event"
        },
        [os]: {
          exposure: "event"
        },
        [ms]: {
          exposure: "hidden"
        },
        [Qs]: {
          exposure: "event"
        },
        [ks]: {
          exposure: "hidden"
        },
        [Ps]: {
          exposure: "hidden"
        },
        [sj]: {
          exposure: "hidden"
        },
        [jj]: {
          exposure: "event"
        },
        [ns]: {
          exposure: "event",
          shouldSkipFromEventProperties: ss => cd(ss)
        },
        [dj]: {
          exposure: "event"
        },
        [xj]: {
          exposure: "event"
        },
        [fj]: {
          exposure: "event"
        },
        [Jj]: {
          exposure: "event"
        },
        [Bj]: {
          exposure: "hidden"
        },
        [ws]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Xs]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Ys]: {
          exposure: "hidden"
        },
        [rs]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Os]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Ns]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [Ks]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [ps]: {
          exposure: "hidden"
        },
        [us]: {
          exposure: "hidden"
        },
        [Vs]: {
          exposure: "hidden"
        },
        [Ls]: {
          exposure: "hidden"
        },
        [Yj]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [Xj]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [rj]: {
          exposure: "event"
        },
        [Ej]: {
          exposure: "hidden"
        },
        [qj]: {
          exposure: "hidden"
        },
        [Nj]: {
          exposure: "hidden"
        },
        [Kj]: {
          exposure: "hidden"
        },
        [wj]: {
          exposure: "hidden"
        },
        [Lj]: {
          exposure: "event"
        },
        [Vj]: {
          exposure: "event"
        },
        [Fj]: {
          exposure: "event"
        },
        [ij]: {
          exposure: "event"
        },
        [Fs]: {
          exposure: "hidden"
        },
        [is]: {
          exposure: "hidden"
        },
        [Gj]: {
          exposure: "event"
        },
        [Es]: {
          exposure: "hidden"
        },
        [qs]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [Oj]: {
          exposure: "hidden"
        },
        [pj]: {
          exposure: "hidden"
        },
        [uj]: {
          exposure: "hidden"
        },
        [gj]: {
          exposure: "hidden"
        },
        [ej]: {
          exposure: "hidden"
        },
        [Rj]: {
          exposure: "hidden"
        },
        [Sj]: {
          exposure: "hidden"
        },
        [Ms]: {
          exposure: "event"
        },
        [ts]: {
          exposure: "event"
        },
        [hs]: {
          exposure: "event"
        },
        [Ds]: {
          exposure: "event"
        },
        [cj]: {
          exposure: "event"
        },
        [Hj]: {
          exposure: "event"
        },
        [vj]: {
          exposure: "hidden"
        },
        [Uj]: {
          exposure: "hidden"
        },
        [Tj]: {
          exposure: "hidden"
        },
        [yj]: {
          exposure: "hidden"
        },
        [Zj]: {
          exposure: "hidden"
        },
        [Cj]: {
          exposure: "hidden"
        },
        [Aj]: {
          exposure: "hidden"
        },
        [zj]: {
          exposure: "hidden"
        },
        [aj]: {
          exposure: "hidden"
        },
        [lj]: {
          exposure: "event"
        }
      },
      ZY = [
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
      CY = ss => {
        const ds = yY[ss];
        if (ds) return ds;
        for (const [xs, fs] of ZY)
          if (0 === ss.indexOf(xs)) return fs
      };

    function AY() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (fs) {
        return
      }
    }
    const zY = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (fs) {
          return !1
        }
      },
      aY = (ss, ds) => ss >= ds && zY(),
      lY = (ss, ds, xs, fs) => {
        if (0 === ss) {
          if (zY()) {
            const ss = ds + 1;
            return ss === xs && fs(), ss
          }
          return ds
        }
        return 0
      },
      oY = (ss, ds) => {
        try {
          let xs;
          return JSON.stringify(ss, ((ss, ds) => {
            var fs;
            return zd(ds) ? (null !== (fs = xs) && void 0 !== fs || (xs = new WeakMap), xs.has(ds) || xs.set(ds, tB(ds)), xs.get(ds)) : "bigint" == typeof ds ? ds.toString() : ds
          }), ds)
        } catch (ds) {
          return Vd(ss)
        }
      },
      mY = ss => {
        const ds = null == jd ? void 0 : jd.createElement("a");
        return Sd(ds) ? null : (ds.href = ss, ds)
      },
      IY = function(ss, ds) {
        const xs = ((ss.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let fs;
        for (let Bs = 0; xs.length > Bs; Bs++) {
          const ss = xs[Bs].split("=");
          if (ss[0] === ds) {
            fs = ss;
            break
          }
        }
        if (!ud(fs) || 2 > fs.length) return "";
        {
          let ss = fs[1];
          try {
            ss = decodeURIComponent(ss)
          } catch (ds) {
            oB.error("Skipping decoding for malformed query param: " + ss)
          }
          return ss.replace(/\+/g, " ")
        }
      },
      QY = function(ss, ds, xs) {
        if (!ss || !ds || !ds.length) return ss;
        const fs = ss.split("#"),
          Bs = fs[1],
          Gs = (fs[0] || "").split("?"),
          Ys = Gs[1],
          Xs = Gs[0],
          rs = (Ys || "").split("&"),
          Es = [];
        for (let Ns = 0; rs.length > Ns; Ns++) {
          const ss = rs[Ns].split("=");
          ud(ss) && (ds.includes(ss[0]) ? Es.push(ss[0] + "=" + xs) : Es.push(rs[Ns]))
        }
        let qs = Xs;
        return null != Ys && (qs += "?" + Es.join("&")), null != Bs && (qs += "#" + Bs), qs
      },
      kY = function(ss, ds) {
        const xs = ss.match(new RegExp(ds + "=([^&]*)"));
        return xs ? xs[1] : null
      },
      PY = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      nY = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...PY],
      MY = "<masked>",
      tY = ["li_fat_id"];

    function hY(ss, ds, xs) {
      if (!jd) return {};
      const fs = ds ? [...PY, ...xs || []] : [],
        Bs = DY(QY(jd.URL, fs, MY), ss),
        Gs = function() {
          const ss = {};
          return QB(tY, (function(ds) {
            const xs = dG(ds);
            ss[ds] = xs || null
          })), ss
        }();
      return kB(Gs, Bs)
    }

    function DY(ss, ds) {
      const xs = nY.concat(ds || []),
        fs = {};
      return QB(xs, (function(ds) {
        const xs = IY(ss, ds);
        fs[ds] = xs || null
      })), fs
    }

    function sX(ss) {
      const ds = function(ss) {
          return ss ? 0 === ss.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === ss.search("https?://(.*)bing.com") ? "bing" : 0 === ss.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === ss.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(ss),
        xs = "yahoo" != ds ? "q" : "p",
        fs = {};
      if (!cd(ds)) {
        fs.$search_engine = ds;
        const ss = jd ? IY(jd.referrer, xs) : "";
        ss.length && (fs.ph_keyword = ss)
      }
      return fs
    }

    function jX() {
      return navigator.language || navigator.userLanguage
    }

    function dX() {
      const ss = jX();
      return "string" == typeof ss ? ss.split("-")[0] : void 0
    }
    const xX = "$direct";

    function fX() {
      return (null == jd ? void 0 : jd.referrer) || xX
    }

    function JX(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const fs = ss ? [...PY, ...ds || []] : [],
        Bs = xs ? Kf(null == dd ? void 0 : dd.href) : null == dd ? void 0 : dd.href,
        Gs = null == Bs ? void 0 : Bs.substring(0, 1e3);
      return {
        r: fX().substring(0, 1e3),
        u: Gs ? QY(Gs, fs, MY) : void 0
      }
    }

    function BX(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var xs;
      const {
        r: fs,
        u: Bs
      } = ss, Gs = ds ? Kf(Bs) : Bs, Ys = {
        $referrer: fs,
        $referring_domain: null == fs ? void 0 : fs == xX ? xX : null === (xs = mY(fs)) || void 0 === xs ? void 0 : xs.host
      };
      if (Gs) {
        Ys.$current_url = Gs;
        const ss = mY(Gs);
        Ys.$host = null == ss ? void 0 : ss.host, Ys.$pathname = null == ss ? void 0 : ss.pathname;
        const ds = DY(Gs);
        kB(Ys, ds)
      }
      if (fs) {
        const ss = sX(fs);
        kB(Ys, ss)
      }
      return Ys
    }

    function GX() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (fs) {
        return
      }
    }
    const YX = {
        flags: qs,
        surveys: Xj
      },
      XX = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      rX = ss => `${ss}_cookie_identity_change_pending`,
      EX = ss => {
        let ds = "",
          xs = 0;
        for (const fs of ss) {
          const ss = encodeURIComponent(JSON.stringify(fs).slice(1, -1)).length;
          if (xs + ss > 1e3) break;
          ds += fs, xs += ss
        }
        return ds
      },
      qX = "main",
      NX = [ws, Xs, rs, Os, Ns, qs, Ks, Vs],
      KX = ss => -1 !== NX.indexOf(ss),
      wX = [vs, Ts],
      LX = ss => -1 !== wX.indexOf(ss),
      VX = (ss, ds) => {
        try {
          return JSON.stringify(ss) === JSON.stringify(ds)
        } catch (Gs) {
          return ss === ds
        }
      },
      FX = ss => {
        if (!ss) return {};
        const ds = JSON.parse(ss);
        return ed(ds) ? ds : {}
      },
      iX = (ss, ds) => {
        QB(ss, ((xs, fs) => {
          const Bs = CY(fs);
          Bs && "event" !== Bs.exposure || {}.hasOwnProperty.call(ds, fs) || delete ss[fs]
        }))
      };
    var OX = class {
      constructor(ss, ds) {
        let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !ss.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = ss, this._ownsSplitStorage = xs, this.props = {}, this._campaign_params_url = void 0, this._name = (ss => {
            let ds = "";
            return ss.token && (ds = ss.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), ss.persistence_name ? "ph_" + ss.persistence_name : "ph_" + ds + "_posthog"
          })(ss), this._disabled = ss.disable_persistence || !!ds, this.Ww = this._buildStorage(ss), this._splitStorage = this._resolveSplitStorage(ss), this.load(fs), this._markLoadedCrossTabFeatureFlagChangesPending(), ss.debug && oB.info("Persistence loaded", ss.persistence, gf({}, this.props)), this.update_config(ss, ss, ds), this.save(), hj) {
          const ss = () => this.flush();
          sG(hj, "beforeunload", ss, {
            capture: !1
          }), sG(hj, "pagehide", ss, {
            capture: !1
          }), this._onStorage = ss => {
            if (this._splitStorageEligible && (!ss.storageArea || ss.storageArea === (null == hj ? void 0 : hj.localStorage)) && ss.key)
              if (ss.key !== this._name) {
                if (this._splitStorage) {
                  const ds = TY.find((ds => ss.key === this._groupEntryName(ds)));
                  ds && this._syncCrossTabFeatureFlagProperties(ss.key, ds)
                }
              } else this._syncCrossTabFeatureFlagProperties(ss.key, qX)
          }, sG(hj, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(ss) {
        Object.entries(ss).forEach((ss => {
          let [ds, xs] = ss;
          const fs = this._pendingCrossTabFeatureFlagChanges.get(ds);
          if (!KX(ds) || !0 === fs) return;
          if (!0 === xs) return void this._setCrossTabFeatureFlagChangesPending(ds, !0);
          const Bs = new Set(fs || []);
          xs.forEach((ss => Bs.add(ss))), Bs.size && this._setCrossTabFeatureFlagChangesPending(ds, Bs)
        }))
      }
      onCrossTabFeatureFlagChange(ss) {
        return this._crossTabFeatureFlagHandlers.add(ss), () => this._crossTabFeatureFlagHandlers.delete(ss)
      }
      destroy() {
        this._onStorage && hj && (hj.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(ss, ds) {
        let xs, fs, Bs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (fs = wG._get(ss), cd(fs)) {
            const ss = this._slotWriteState(ds);
            return ss.storageValue = null, ds !== qX && (ss.persisted = !1), !1
          }
          xs = FX(fs)
        } catch (ss) {
          return !1
        }
        const Gs = ds === qX ? xs : wG._parse(this._name);
        if (Gs && this._hasCrossTabFeatureFlagIdentityMismatch(Gs)) return !1;
        const Ys = this._mergeCrossTabFeatureFlagProperties(xs, ds, Bs);
        return ds === qX && this._splitStorage && !VX(this._partitionProps().main, xs) || this._rememberCrossTabStorageFingerprint(xs, ds, !0, fs), Ys
      }
      _hasCrossTabFeatureFlagIdentityMismatch(ss) {
        const ds = this.props[Rs],
          xs = ss[Rs];
        return !Sd(ds) && !Sd(xs) && ds !== xs
      }
      _rememberCrossTabStorageFingerprint(ss, ds, xs, fs) {
        const Bs = this._slotWriteState(ds);
        Bs.storageValue = fs, ds !== qX && (Bs.persisted = xs);
        try {
          Bs.fingerprint = this._entryFingerprint(ss, ds)
        } catch (ss) {
          Bs.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(ss, ds, xs) {
        let fs = !1;
        return NX.forEach((xs => {
          var Bs;
          const Gs = null === (Bs = CY(xs)) || void 0 === Bs ? void 0 : Bs.storageGroup;
          if (ds === qX && this._splitStorage && Gs || ds !== qX && Gs !== ds) return;
          const Ys = xs in ss,
            Xs = this._mergePendingCrossTabFeatureFlagChanges(xs, Ys ? ss[xs] : void 0),
            rs = this._pendingCrossTabFeatureFlagChanges.has(xs) ? xs in this.props : Ys;
          rs === xs in this.props && VX(Xs, this.props[xs]) || (rs ? this._setProp(xs, Xs, !1) : this._deleteProp(xs, !1), fs = !0)
        })), fs && xs && this._crossTabFeatureFlagHandlers.forEach((ss => ss())), fs
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const ss = wG._get(this._name),
            ds = this._slotWriteState(qX);
          let xs, fs = !1,
            Bs = !1;
          if (ss !== ds.storageValue)
            if (cd(ss)) ds.storageValue = null;
            else {
              if (xs = FX(ss), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(xs), this._crossTabFeatureFlagIdentityMismatch) return !1;
              Bs = this._mergeCrossTabFeatureFlagProperties(xs, qX, !1), !this._splitStorage || VX(this._partitionProps().main, xs) ? this._rememberCrossTabStorageFingerprint(xs, qX, !0, ss) : ds.storageValue = ss, fs = !0
            } return this._splitStorage && TY.forEach((ss => {
            const ds = wG._get(this._groupEntryName(ss)),
              Gs = this._slotWriteState(ss),
              Ys = xs || {},
              Xs = fs && NX.some((ds => {
                var xs;
                return (null === (xs = CY(ds)) || void 0 === xs ? void 0 : xs.storageGroup) === ss && ds in Ys
              }));
            if (ds === Gs.storageValue && !Xs) return;
            if (cd(ds)) return Gs.storageValue = null, Gs.persisted = !1, void(Xs && (Bs = this._mergeCrossTabFeatureFlagProperties(Ys, ss, !1) || Bs));
            const rs = FX(ds);
            Bs = this._mergeCrossTabFeatureFlagProperties(rs, ss, !1) || Bs, this._rememberCrossTabStorageFingerprint(rs, ss, !0, ds)
          })), Bs
        } catch (fs) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(ss, ds) {
        this._pendingCrossTabFeatureFlagChanges.set(ss, ds);
        const xs = CY(ss);
        (null == xs ? void 0 : xs.volatile) || (this._slotWriteState((this._splitStorage ? null == xs ? void 0 : xs.storageGroup : void 0) || qX).fingerprint = void 0, this._markGroupDirty(ss))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        NX.forEach((ss => this._pendingCrossTabFeatureFlagChanges.set(ss, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const ss = wG._get(this._name),
            ds = FX(ss);
          this._slotWriteState(qX).storageValue = ss, NX.forEach((ss => {
            var xs;
            const fs = this._splitStorage ? null === (xs = CY(ss)) || void 0 === xs ? void 0 : xs.storageGroup : void 0,
              Bs = fs ? wG._get(this._groupEntryName(fs)) : null;
            if (fs) {
              const ss = this._slotWriteState(fs);
              ss.storageValue = Bs, ss.persisted = !cd(Bs)
            }
            const Gs = fs && !cd(Bs) ? FX(Bs) : ds;
            ss in this.props ? this._markPendingCrossTabFeatureFlagChanges(ss, Gs[ss], this.props[ss]) : ss in Gs && this._setCrossTabFeatureFlagChangesPending(ss, !0)
          }))
        } catch (fs) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(ss, ds) {
        const xs = this._pendingCrossTabFeatureFlagChanges.get(ss);
        if (!xs) return ds;
        if (!0 === xs) return this.props[ss];
        if ("$active_feature_flags" === ss) {
          const fs = new Set(ud(ds) ? ds : []),
            Bs = new Set(ud(this.props[ss]) ? this.props[ss] : []);
          return xs.forEach((ss => Bs.has(ss) ? fs.add(ss) : fs.delete(ss))), Array.from(fs)
        }
        const fs = ed(ds) ? gf({}, ds) : {},
          Bs = ed(this.props[ss]) ? this.props[ss] : {};
        return xs.forEach((ss => {
          ss in Bs ? fs[ss] = Bs[ss] : delete fs[ss]
        })), fs
      }
      _markPendingCrossTabFeatureFlagChanges(ss, ds, xs) {
        if (!KX(ss)) return;
        const fs = this._pendingCrossTabFeatureFlagChanges.get(ss);
        if (!0 === fs) return;
        let Bs = ds;
        if (this._splitStorageEligible) try {
          var Gs;
          const ds = this._splitStorage ? null === (Gs = CY(ss)) || void 0 === Gs ? void 0 : Gs.storageGroup : void 0,
            xs = ds ? this._groupEntryName(ds) : this._name;
          Bs = FX(wG._get(xs))[ss]
        } catch (ss) {}
        const Ys = new Set(fs || []);
        if ("$active_feature_flags" === ss) {
          if (!Sd(ds) && !ud(ds) || !Sd(Bs) && !ud(Bs) || !ud(xs)) return void this._setCrossTabFeatureFlagChangesPending(ss, !0);
          const fs = new Set(ds || []),
            Gs = new Set(Bs || []),
            Xs = new Set(xs);
          new Set([...fs, ...Xs]).forEach((ss => {
            fs.has(ss) !== Xs.has(ss) && Ys.add(ss)
          })), Ys.forEach((ss => {
            Gs.has(ss) === Xs.has(ss) && Ys.delete(ss)
          }))
        } else {
          if (!ed(xs)) return void(VX(Bs, xs) ? this._pendingCrossTabFeatureFlagChanges.delete(ss) : this._setCrossTabFeatureFlagChangesPending(ss, !0));
          {
            if (!Sd(ds) && !ed(ds) || Sd(ds) && Rd(xs) && Sd(Bs)) return void this._setCrossTabFeatureFlagChangesPending(ss, !0);
            const fs = ed(ds) ? ds : {},
              Gs = ed(Bs) ? Bs : {};
            new Set([...Object.keys(fs), ...Object.keys(xs)]).forEach((ss => {
              ss in fs == ss in xs && VX(fs[ss], xs[ss]) || Ys.add(ss)
            })), Ys.forEach((ss => {
              ss in Gs == ss in xs && VX(Gs[ss], xs[ss]) && Ys.delete(ss)
            }))
          }
        }
        Ys.size ? this._setCrossTabFeatureFlagChangesPending(ss, Ys) : this._pendingCrossTabFeatureFlagChanges.delete(ss)
      }
      _saveDebounceMs() {
        var ss;
        const ds = null === (ss = this._config) || void 0 === ss ? void 0 : ss.persistence_save_debounce_ms;
        return vd(ds) && ds > 0 ? ds : 0
      }
      _rememberCurrentCookieProperties(ss) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (ss) try {
            const ds = pG(ss, this._config.cookie_persisted_properties || []),
              xs = gG(ds, this._config.cookie_persisted_properties || []),
              fs = JSON.stringify(ds) + "|" + JSON.stringify(xs),
              Bs = NG._get(this._name) || void 0;
            Bs && RG(this._name, Bs) === fs && (this._lastSeenCookiePropertiesFingerprint = fs, this._lastSeenMainCookieValue = Bs)
          } catch (ss) {} else try {
            const ss = NG._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = ss ? RG(this._name, ss) : void 0, this._lastSeenMainCookieValue = ss
          } catch (ss) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(ss) {
        let ds, xs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !xs || this._cookieSyncSuppressed || !ss.cookieWinsOnConflict || "localstorage+cookie" !== ss.persistence.toLowerCase()) return !1;
        try {
          ds = NG._get(this._name) || void 0
        } catch (ss) {}
        if (!ds || ds === this._lastSeenMainCookieValue) return !1;
        const fs = RG(this._name, ds);
        let Bs;
        try {
          Bs = OG(JSON.parse(ds))
        } catch (ss) {
          return !1
        }
        if ((NG._get(this._name) || void 0) !== ds) return !1;
        this._lastSeenCookiePropertiesFingerprint = fs, this._lastSeenMainCookieValue = ds;
        const Gs = eG(this._name, ds),
          Ys = [...VG, ...Gs.properties],
          Ks = {};
        if (Object.keys(Bs).forEach((ss => {
            const ds = Bs[ss];
            (Sd(ds) || cd(ds) || "" === ds || "$user_state" === ss && "anonymous" !== ds && "identified" !== ds) && (Ks[ss] = !0, delete Bs[ss])
          })), Rd(Bs)) return !1;
        const is = "distinct_id" in Bs || "anonymous" === Bs.$user_state || "identified" === Bs.$user_state,
          ps = this.props,
          us = ps[Rs],
          gs = ps[Oj],
          es = kB({}, ps);
        [...VG, ...ss.cookie_persisted_properties || []].forEach((ss => {
          if (-1 !== Ys.indexOf(ss) && !(ss in Bs) && !Ks[ss] && (is || "distinct_id" !== ss && "$user_state" !== ss)) {
            const ds = es[ss];
            (Gs.isValid || -1 === VG.indexOf(ss) || !1 !== ds && 0 !== ds) && delete es[ss]
          }
        })), this.props = kB(es, Bs), NX.forEach((ss => {
          const ds = ss in this.props;
          ss in ps === ds && VX(ps[ss], this.props[ss]) || (ds ? this._markPendingCrossTabFeatureFlagChanges(ss, ps[ss], this.props[ss]) : this._setCrossTabFeatureFlagChangesPending(ss, !0))
        })), !is || "$user_state" in Bs || "$user_state" in this.props || this._setProp(Oj, mj);
        const Ss = this.props[Rs],
          bs = this.props[Oj];
        return !is || Ss === us && bs === gs || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, cG._set(rX(this._name), !0), this._deleteProp(Vs), this._deleteProp(Xs), this._deleteProp(ws), this._deleteProp(rs), this._deleteProp(Os), this._deleteProp(Ns), this._deleteProp(qs), this._deleteProp(Es), this._deleteProp(Fs), "anonymous" !== bs || "identified" !== gs && "anonymous" !== Bs.$user_state && (Sd(us) || Ss === us) || (iX(this.props, Bs), this._deleteProp(Ls)), "identified" === bs ? this.props.$user_id = Ss : delete this.props.$user_id, this._deleteProp(Ws)), !0
      }
      consumeCookieIdentityChange() {
        const ss = rX(this._name),
          ds = this._cookieIdentityChangePending || !!cG._get(ss);
        return this._cookieIdentityChangePending = !1, ds && cG._remove(ss), ds
      }
      _beginCookieSyncSuppression() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !ss || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (Sd(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[qX], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          ss ? this._publishSuppressedCookieSnapshot() : Sd(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(ss) {
        -1 === XX.indexOf(ss.persistence.toLowerCase()) && (oB.critical("Unknown persistence type " + ss.persistence + "; falling back to localStorage+cookie"), ss.persistence = "localStorage+cookie");
        const ds = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const fs = [...VG, ...ss];
          return gf(gf({}, wG), {}, {
            _parse(ss) {
              try {
                let Gs, Ys = {};
                try {
                  Gs = NG._get(ss) || void 0, Ys = Gs ? OG(JSON.parse(Gs)) : {}
                } catch (ss) {}
                const Xs = JSON.parse(wG._get(ss) || "{}");
                let rs;
                if (ds) {
                  const ds = eG(ss, Gs),
                    xs = [...VG, ...ds.properties],
                    Es = {};
                  Object.keys(Ys).forEach((ss => {
                    const ds = Ys[ss];
                    cd(ds) || "" === ds || "$user_state" === ss && "anonymous" !== ds && "identified" !== ds || (Es[ss] = ds)
                  }));
                  const qs = "distinct_id" in Es || "anonymous" === Es.$user_state || "identified" === Es.$user_state;
                  if (Object.keys(Es).length > 0) {
                    var Bs;
                    const ss = Xs[Rs],
                      Gs = null !== (Bs = Xs.$user_state) && void 0 !== Bs ? Bs : mj;
                    fs.forEach((ss => {
                      if (-1 !== xs.indexOf(ss) && !(ss in Ys) && (qs || "distinct_id" !== ss && "$user_state" !== ss)) {
                        const xs = Xs[ss];
                        (ds.isValid || -1 === VG.indexOf(ss) || !1 !== xs && 0 !== xs) && delete Xs[ss]
                      }
                    })), !qs || "$user_state" in Ys || "$user_state" in Xs || (Xs[Oj] = mj), !qs || ("distinct_id" in Es ? Es[Rs] : Xs[Rs]) === ss && ("$user_state" in Es ? Es[Oj] : Xs[Oj]) === Gs || (LG.forEach((ss => delete Xs[ss])), "identified" === Es.$user_state && "distinct_id" in Es ? Xs.$user_id = Es[Rs] : delete Xs.$user_id, "identified" !== Es.$user_state && (delete Xs[Gj], delete Xs[Ls]), delete Xs.__alias)
                  }
                  rs = kB(Xs, Es)
                } else rs = kB(Ys, Xs);
                return xs() || wG._set(ss, rs), rs
              } catch (ss) {}
              return null
            },
            _set(xs, fs, Bs, Gs, Ys, Xs) {
              const rs = wG._set(xs, fs, void 0, void 0, Xs);
              try {
                const Es = pG(fs, ss);
                if (Object.keys(Es).length) {
                  if (ds) {
                    const ds = FG(xs),
                      qs = gG(Es, ss);
                    if (NG._set(ds, qs, Bs, Gs, Ys, Xs), NG._get(ds) !== JSON.stringify(qs)) {
                      NG._remove(ds, Gs);
                      const ss = pG(fs);
                      return NG._set(xs, ss, Bs, Gs, Ys, Xs), rs
                    }
                  }
                  NG._set(xs, Es, Bs, Gs, Ys, Xs)
                }
              } catch (ss) {
                wG._error(ss)
              }
              return rs
            },
            _remove(ss, ds) {
              try {
                null == hj || hj.localStorage.removeItem(ss), NG._remove(ss, ds), NG._remove(FG(ss), ds)
              } catch (ss) {
                wG._error(ss)
              }
            }
          })
        }(ss.cookie_persisted_properties || [], ss.cookieWinsOnConflict, (() => !!this._disabled));
        let xs, fs = !1,
          Bs = !1;
        const Gs = ss.persistence.toLowerCase();
        return "localstorage" === Gs && wG._is_supported() ? (xs = wG, Bs = !0) : "localstorage+cookie" === Gs && ds._is_supported() ? (xs = ds, Bs = !0, fs = !0) : "sessionstorage" === Gs && cG._is_supported() ? xs = cG : "memory" === Gs ? xs = bG : "cookie" === Gs && NG._is_supported() ? (xs = NG, fs = !0) : ds._is_supported() ? (xs = ds, Bs = !0, fs = !0) : NG._is_supported() ? (xs = NG, fs = !0) : xs = bG, this._splitStorageEligible = Bs, this._storesIdentityInCookie = fs, xs
      }
      _groupEntryName(ss) {
        return `${this._name}__${ss}`
      }
      _resolveSplitStorage(ss) {
        return this._splitStorageEligible && !!ss.split_storage
      }
      properties() {
        const ss = {};
        return QB(this.props, ((ds, xs) => {
          const fs = CY(xs);
          if (!fs || "event" === fs.exposure) {
            var Bs;
            if (null == fs || null === (Bs = fs.shouldSkipFromEventProperties) || void 0 === Bs ? void 0 : Bs.call(fs, ds)) return;
            ss[xs] = ds
          }
        })), ss
      }
      load() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !ss) return;
        const ds = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          xs = ds ? wG._parse(this._name) : null;
        let fs = {};
        if (ds) try {
          fs = OG(NG._parse(this._name)), QB(fs, ((ss, ds) => {
            (Sd(ss) || cd(ss) || "" === ss) && delete fs[ds]
          }))
        } catch (ss) {}
        const Bs = this.Ww._parse(this._name);
        if (Bs && (this.props = kB({}, Bs)), this._splitStorage && this._loadGroupEntries(), ds && Bs) {
          var Gs, Ys;
          const ss = null == xs ? void 0 : xs[Rs],
            ds = null !== (Gs = null == xs ? void 0 : xs.$user_state) && void 0 !== Gs ? Gs : mj,
            Xs = Bs[Rs],
            rs = null !== (Ys = Bs.$user_state) && void 0 !== Ys ? Ys : mj;
          if (Xs !== ss || rs !== ds) {
            this._cookieIdentityChangePending = !0, this._disabled || cG._set(rX(this._name), !0);
            const xs = kB({}, this.props);
            LG.forEach((ss => delete xs[ss])), "anonymous" !== rs || "identified" !== ds && "anonymous" !== fs.$user_state && (Sd(ss) || Xs === ss) || (iX(xs, fs), delete xs[Ls]), this.props = xs;
            const Bs = new Set;
            LG.forEach((ss => {
              var ds;
              const xs = null === (ds = CY(ss)) || void 0 === ds ? void 0 : ds.storageGroup;
              xs && Bs.add(xs)
            })), Bs.forEach((ss => {
              if (this._disabled) return;
              const ds = {};
              QB(this.props, ((xs, fs) => {
                var Bs;
                (null === (Bs = CY(fs)) || void 0 === Bs ? void 0 : Bs.storageGroup) === ss && (ds[fs] = xs)
              })), Rd(ds) ? (wG._remove(this._groupEntryName(ss)), this._slotState[ss] = {}) : wG._set(this._groupEntryName(ss), ds) && (this._slotState[ss] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(ds, ss)
              })
            }))
          }
        }
        cG._get(rX(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const ss of TY) {
          const ds = wG._parse(this._groupEntryName(ss));
          if (ds && !Rd(ds)) {
            const xs = this._slotWriteState(ss);
            xs.persisted = !0, this._mainCarriesGroupKey(ss) || (xs.fingerprint = this._entryFingerprint(ds, ss)), this._groupEntryIsStale(ss, ds) || kB(this.props, ds)
          }
        }
      }
      _mainCarriesGroupKey(ss) {
        return Object.keys(this.props).some((ds => {
          var xs;
          return (null === (xs = CY(ds)) || void 0 === xs ? void 0 : xs.storageGroup) === ss
        }))
      }
      _groupEntryIsStale(ss, ds) {
        const xs = YX[ss];
        if (!xs) return !1;
        const fs = ds[xs],
          Bs = this.props[xs];
        return vd(fs) && vd(Bs) && Bs > fs
      }
      refreshKey(ss) {
        var ds;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(ss)) return;
        const xs = this._splitStorage ? null === (ds = CY(ss)) || void 0 === ds ? void 0 : ds.storageGroup : void 0,
          fs = xs ? wG._parse(this._groupEntryName(xs)) : this.Ww._parse(this._name);
        if (fs && ss in fs) this._setProp(ss, fs[ss], !1);
        else {
          if (xs) {
            const ds = this.Ww._parse(this._name);
            if (ds && ss in ds) return void this._setProp(ss, ds[ss], !1)
          }
          this._deleteProp(ss, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const ss = this._saveDebounceMs();
        ss > 0 ? Sd(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), ss)) : this._writeNow()
      }
      flush() {
        Sd(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !ss) return;
        ss || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || wX.forEach((ss => this.refreshKey(ss))));
        const ds = !ss && !this._storageMigrationInProgress;
        ds || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const xs = !!ds && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && oB.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(xs && this._crossTabFeatureFlagHandlers.forEach((ss => ss())));
        const fs = this._writeEntry(this.Ww, this._name, this.props, qX);
        "written" === fs && this._rememberCurrentCookieProperties(this.props), "failed" !== fs && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), xs && this._crossTabFeatureFlagHandlers.forEach((ss => ss()))
      }
      _writeNowSplit() {
        const {
          main: ss,
          groups: ds
        } = this._partitionProps(), xs = this._writeEntry(this.Ww, this._name, ss, qX);
        "written" === xs && this._rememberCurrentCookieProperties(ss), "failed" !== xs && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), NX.forEach((ss => {
          var ds;
          (null === (ds = CY(ss)) || void 0 === ds ? void 0 : ds.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(ss)
        })));
        for (const Bs of TY) {
          var fs;
          const ss = ds[Bs];
          if (Rd(ss) && !(null === (fs = this._slotState[Bs]) || void 0 === fs ? void 0 : fs.persisted)) {
            NX.forEach((ss => {
              var ds;
              (null === (ds = CY(ss)) || void 0 === ds ? void 0 : ds.storageGroup) === Bs && this._pendingCrossTabFeatureFlagChanges.delete(ss)
            }));
            continue
          }
          const xs = this._writeEntry(wG, this._groupEntryName(Bs), ss, Bs);
          "failed" !== xs && NX.forEach((ss => {
            const ds = CY(ss);
            (null == ds ? void 0 : ds.storageGroup) !== Bs || "written" !== xs && ds.volatile || this._pendingCrossTabFeatureFlagChanges.delete(ss)
          }))
        }
      }
      _partitionProps() {
        const ss = {},
          ds = {
            flags: {},
            surveys: {}
          };
        return QB(this.props, ((xs, fs) => {
          var Bs;
          const Gs = null === (Bs = CY(fs)) || void 0 === Bs ? void 0 : Bs.storageGroup;
          Gs ? ds[Gs][fs] = xs : ss[fs] = xs
        })), {
          main: ss,
          groups: ds
        }
      }
      _entryFingerprint(ss, ds) {
        if (ds === qX) return JSON.stringify(ss) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const xs = {};
        return QB(ss, ((ss, ds) => {
          var fs;
          xs[ds] = (null === (fs = CY(ds)) || void 0 === fs ? void 0 : fs.volatile) ? "__volatile__" : ss
        })), JSON.stringify(xs)
      }
      _writeEntry(ss, ds, xs, fs) {
        const Bs = this._slotWriteState(fs);
        if (fs !== qX && !Bs.hK && !Sd(Bs.fingerprint)) return "skipped";
        let Gs;
        try {
          if (Gs = this._entryFingerprint(xs, fs), Gs === Bs.fingerprint) return Bs.hK = !1, "skipped"
        } catch (ss) {
          Gs = void 0
        }
        return ss._set(ds, xs, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (Bs.hK = !1, fs !== qX && (Bs.persisted = !0), Sd(Gs) || (Bs.fingerprint = Gs), this._splitStorageEligible && (Bs.storageValue = wG._get(ds)), "written") : (this._config.debug && oB.warn(`failed to persist storage entry "${ds}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: ss = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), Sd(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.Ww._remove(this._name, !1), this.Ww._remove(this._name, !0), !ss && this._ownsSplitStorage)
          for (const ds of TY) wG._remove(this._groupEntryName(ds));
        ss ? delete this._slotState[qX] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(ss, ds, xs) {
        if (ed(ss)) {
          this.syncCookieProperties(), Sd(ds) && (ds = "None"), this._expire_days = Sd(xs) ? this._default_expiry : xs;
          let fs = !1;
          if (QB(ss, ((ss, xs) => {
              this.props.hasOwnProperty(xs) && this.props[xs] !== ds || (this._setProp(xs, ss), fs = !0)
            })), fs) return this.save(), !0
        }
        return !1
      }
      register(ss, ds) {
        if (ed(ss)) {
          this.syncCookieProperties(), this._expire_days = Sd(ds) ? this._default_expiry : ds;
          let xs = !1;
          if (QB(ss, ((ds, fs) => {
              ss.hasOwnProperty(fs) && (this.props[fs] !== ds || ed(ds) || ud(ds)) && (this._setProp(fs, ds), xs = !0)
            })), xs) return this.save(), !0
        }
        return !1
      }
      unregister(ss) {
        this.syncCookieProperties();
        const ds = "string" == typeof ss ? [ss] : ss;
        let xs = !1;
        for (const fs of ds) fs in this.props && (this._deleteProp(fs), xs = !0);
        xs && this.save()
      }
      update_campaign_params() {
        const ss = null == jd ? void 0 : jd.URL;
        if (ss === this._campaign_params_url) return;
        const ds = hY(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          xs = !Rd(MB(ds));
        return xs && this.register(ds), this._campaign_params_url = ss, xs ? ds : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const ss = null == jd ? void 0 : jd.referrer;
          return ss ? sX(ss) : {}
        }())
      }
      update_referrer_info() {
        var ss;
        this.register_once({
          $referrer: fX(),
          $referring_domain: (null == jd ? void 0 : jd.referrer) && (null === (ss = mY(jd.referrer)) || void 0 === ss ? void 0 : ss.host) || xX
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const ss = JX(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [Rj]: this._storesIdentityInCookie ? {
            r: EX(ss.r),
            u: ss.u ? EX(ss.u) : void 0
          } : ss
        }, void 0)
      }
      get_initial_props() {
        const ss = {};
        QB([ej, gj], (ds => {
          const xs = this.props[ds];
          xs && QB(xs, (function(ds, xs) {
            ss["$initial_" + Ld(xs)] = ds
          }))
        }));
        const ds = this.props[Rj];
        if (ds) {
          const xs = function(ss) {
            const ds = BX(ss, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              xs = {};
            return QB(ds, (function(ss, ds) {
              xs[`$initial_${Ld(ds)}`] = ss
            })), xs
          }(ds, this._config.disable_capture_url_hashes);
          kB(ss, xs)
        }
        return ss
      }
      safe_merge(ss) {
        return QB(this.props, (function(ds, xs) {
          xs in ss || (ss[xs] = ds)
        })), ss
      }
      update_config(ss, ds, xs) {
        const fs = ss.persistence !== ds.persistence,
          Bs = !((ss, ds) => {
            if (ss.length !== ds.length) return !1;
            const xs = [...ss].sort(),
              fs = [...ds].sort();
            return xs.every(((ss, ds) => ss === fs[ds]))
          })(ss.cookie_persisted_properties || [], ds.cookie_persisted_properties || []),
          Gs = fs || Bs,
          Ys = ss.cookieWinsOnConflict !== ds.cookieWinsOnConflict,
          Xs = ss.disable_persistence || !!xs,
          rs = !!this._disabled && !Xs;
        Xs || this._syncCookieProperties(ds, rs), this._config = ss, !Xs && (fs || Bs || Ys) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(gf(gf({}, ss), {}, {
          cookie_persisted_properties: ds.cookie_persisted_properties
        }), rs));
        const Es = Gs || Ys ? this._buildStorage(ss) : this.Ww;
        this._truncateExistingPersonInfoForCookie();
        const qs = this._resolveSplitStorage(ss),
          Ns = Gs || qs !== this._splitStorage,
          Ks = !Xs && (Ns || ss.cross_subdomain_cookie !== this._cross_subdomain || ss.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(rs);
        this._storageMigrationInProgress = Ns;
        try {
          if (this._default_expiry = this._expire_days = ss.cookie_expiration, this.set_disabled(Xs), this.set_cross_subdomain(ss.cross_subdomain_cookie), this.set_secure(ss.secure_cookie), Ns) {
            const ss = this.props;
            this.clear(), this.Ww = Es, this._splitStorage = qs, this.props = ss, this.save()
          } else Ys && (this.Ww = Es, Xs || (delete this._slotState[qX], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, Ks && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const ss = this.props[Rj];
        if (!this._storesIdentityInCookie || !ed(ss) || "string" != typeof ss.r) return;
        const ds = EX(ss.r),
          xs = "string" == typeof ss.u ? EX(ss.u) : ss.u;
        ds === ss.r && xs === ss.u || this._setProp(Rj, gf(gf({}, ss), {}, {
          r: ds,
          u: xs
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
      set_event_timer(ss, ds) {
        const xs = this.props.__timers || {};
        xs[ss] = ds, this._setProp(ys, xs), this.save()
      }
      remove_event_timer(ss) {
        const ds = this.props.__timers || {},
          xs = ds[ss];
        return Sd(xs) || (delete ds[ss], this._setProp(ys, ds), this.save()), xs
      }
      get_property(ss) {
        return this.props[ss]
      }
      set_property(ss, ds) {
        this._setProp(ss, ds), this.save()
      }
      _setProp(ss, ds) {
        let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var fs;
        const Bs = this.props[ss];
        this.props[ss] = ds, xs && ("distinct_id" !== ss && "$user_state" !== ss || Bs === ds || (this._localIdentityChangePending = !0), LX(ss) && !VX(Bs, ds) && this._metaIdentifierChangePending.add(ss), this._markPendingCrossTabFeatureFlagChanges(ss, Bs, ds), (null === (fs = CY(ss)) || void 0 === fs ? void 0 : fs.volatile) || this._markGroupDirty(ss))
      }
      _deleteProp(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[ss], ds && (KX(ss) && this._setCrossTabFeatureFlagChangesPending(ss, !0), LX(ss) && this._metaIdentifierChangePending.add(ss), this._markGroupDirty(ss))
      }
      _markGroupDirty(ss) {
        var ds;
        const xs = null === (ds = CY(ss)) || void 0 === ds ? void 0 : ds.storageGroup;
        xs && (this._slotWriteState(xs).hK = !0)
      }
      _slotWriteState(ss) {
        return this._slotState[ss] || (this._slotState[ss] = {})
      }
    };
    const pX = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      uX = "events",
      gX = "cancelEvents",
      eX = "popover",
      RX = "api",
      SX = "widget",
      bX = "survey shown",
      WX = "survey dismissed",
      cX = "survey sent",
      HX = "$survey_id",
      vX = "$survey_iteration",
      UX = "$survey_last_seen_date",
      TX = "popover",
      yX = "inline";

    function ZX(ss) {
      let ds = !0;
      return {
        dispose() {
          if (ds) {
            ds = !1;
            const xs = ss();
            xs && gd(xs.then) && xs.then(void 0, (() => {}))
          }
        }
      }
    }
    const CX = "product tour shown",
      AX = "$product_tour_last_seen_date",
      zX = "$product_tour_type",
      aX = mB("[RateLimiter]");
    var lX = class {
      constructor(ss) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = ss => {
          const ds = ss.text;
          if (ds && ds.length) try {
            (JSON.parse(ds).quota_limited || []).forEach((ss => {
              aX.info(`${ss||"events"} is quota limited.`), this.serverLimits[ss] = (new Date).getTime() + 6e4
            }))
          } catch (ss) {
            return void aX.warn(`could not rate limit - continuing. Error: "${null==ss?void 0:ss.message}"`, {
              text: ds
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
        var ds, xs, fs;
        const {
          captureEventsBurstLimit: Bs,
          captureEventsPerSecond: Gs
        } = this, Ys = (new Date).getTime(), Xs = null !== (ds = null === (xs = this.instance.persistence) || void 0 === xs ? void 0 : xs.get_property("$capture_rate_limit")) && void 0 !== ds ? ds : {
          tokens: Bs,
          last: Ys
        };
        Xs.tokens += (Ys - Xs.last) / 1e3 * Gs, Xs.last = Ys, Xs.tokens > Bs && (Xs.tokens = Bs);
        const rs = 1 > Xs.tokens;
        if (rs || ss || (Xs.tokens = Math.max(0, Xs.tokens - 1)), rs && !ss) {
          const ss = (vd(Xs.dropped) ? Xs.dropped : 0) + 1;
          Xs.dropped = ss, !this.lastEventRateLimited && this._captureWarning(ss) && (Xs.dropped = 0)
        }
        return this.lastEventRateLimited = rs, null === (fs = this.instance.persistence) || void 0 === fs || fs.set_property("$capture_rate_limit", Xs), {
          isRateLimited: rs,
          remainingTokens: Xs.tokens
        }
      }
      _isPropertyAllowed(ss) {
        const ds = this.instance.config.property_denylist;
        return !ud(ds) || !ds.includes(ss)
      }
      _triggeringPage() {
        var ss;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == dd ? void 0 : dd.pathname)) return `${null!==(ss=dd.origin)&&void 0!==ss?ss:""}${dd.pathname}`
      }
      _captureWarning(ss) {
        var ds, xs;
        const {
          captureEventsBurstLimit: fs,
          captureEventsPerSecond: Bs
        } = this, Gs = this._triggeringPage(), Ys = this._isPropertyAllowed("$session_id") ? null === (ds = (xs = this.instance).get_session_id) || void 0 === ds ? void 0 : ds.call(xs) : void 0, Xs = [`${ss} event(s) dropped since the last warning`, Gs ? `triggered on ${Gs}` : void 0, Ys ? `session ${Ys}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${Xs}. Config is set to ${Bs} events per second and ${fs} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(ss) {
        const ds = this.serverLimits[ss || "events"] || !1;
        return !1 !== ds && (new Date).getTime() < ds
      }
    };
    const oX = mB("[RemoteConfig]");
    var mX = class {
      constructor(ss) {
        this._instance = ss
      }
      get remoteConfig() {
        var ss;
        return null === (ss = Xd._POSTHOG_REMOTE_CONFIG) || void 0 === ss || null === (ss = ss[this._instance.config.token]) || void 0 === ss ? void 0 : ss.config
      }
      _loadRemoteConfigJs(ss) {
        var ds, xs, fs;
        (null === (ds = Xd.__PosthogExtensions__) || void 0 === ds ? void 0 : ds.loadExternalDependency) ? null === (xs = Xd.__PosthogExtensions__) || void 0 === xs || null === (fs = xs.loadExternalDependency) || void 0 === fs || fs.call(xs, this._instance, "remote-config", (() => ss(this.remoteConfig))): ss()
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
          if (this.remoteConfig) return oX.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void oX.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((ss => {
            if (!ss) return oX.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((ss => {
              this._onRemoteConfig(ss.json, ss)
            }));
            this._onRemoteConfig(ss)
          }))
        } catch (fs) {
          oX.error("Error loading remote config", fs), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(ss, ds) {
        !ss && ds && (0 === ds.statusCode ? ds.error || oX.warn("Failed to fetch remote config from PostHog.") : oX.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(ss ? {
            ok: !0,
            config: ss
          } : {
            ok: !1
          })
        } catch (ss) {
          oX.error("Error applying remote config", ss)
        }
        if (!1 !== (null == ss ? void 0 : ss.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var xs;
          null === (xs = this._instance.featureFlags) || void 0 === xs || xs.ensureFlagsLoaded()
        } catch (ss) {
          oX.error("Error loading feature flags", ss)
        }
      }
    };
    var IX = Uint8Array,
      QX = Uint16Array,
      kX = Uint32Array,
      PX = new IX([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      nX = new IX([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      MX = new IX([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      tX = function(ss, ds) {
        for (var xs = new QX(31), fs = 0; 31 > fs; ++fs) xs[fs] = ds += 1 << ss[fs - 1];
        var Bs = new kX(xs[30]);
        for (fs = 1; 30 > fs; ++fs)
          for (var Gs = xs[fs]; xs[fs + 1] > Gs; ++Gs) Bs[Gs] = Gs - xs[fs] << 5 | fs;
        return [xs, Bs]
      },
      hX = tX(PX, 2),
      DX = hX[1];
    hX[0][28] = 258, DX[258] = 28;
    for (var sr = tX(nX, 0)[1], jr = new QX(32768), dr = 0; 32768 > dr; ++dr) {
      var xr = (43690 & dr) >>> 1 | (21845 & dr) << 1;
      jr[dr] = ((65280 & (xr = (61680 & (xr = (52428 & xr) >>> 2 | (13107 & xr) << 2)) >>> 4 | (3855 & xr) << 4)) >>> 8 | (255 & xr) << 8) >>> 1
    }
    var fr = function(ss, ds, xs) {
        for (var fs = ss.length, Bs = 0, Gs = new QX(ds); fs > Bs; ++Bs) ++Gs[ss[Bs] - 1];
        var Ys, Xs = new QX(ds);
        for (Bs = 0; ds > Bs; ++Bs) Xs[Bs] = Xs[Bs - 1] + Gs[Bs - 1] << 1;
        if (xs) {
          Ys = new QX(1 << ds);
          var rs = 15 - ds;
          for (Bs = 0; fs > Bs; ++Bs)
            if (ss[Bs])
              for (var Es = Bs << 4 | ss[Bs], qs = ds - ss[Bs], Ns = Xs[ss[Bs] - 1]++ << qs, Ks = Ns | (1 << qs) - 1; Ks >= Ns; ++Ns) Ys[jr[Ns] >>> rs] = Es
        } else
          for (Ys = new QX(fs), Bs = 0; fs > Bs; ++Bs) Ys[Bs] = jr[Xs[ss[Bs] - 1]++] >>> 15 - ss[Bs];
        return Ys
      },
      Jr = new IX(288);
    for (dr = 0; 144 > dr; ++dr) Jr[dr] = 8;
    for (dr = 144; 256 > dr; ++dr) Jr[dr] = 9;
    for (dr = 256; 280 > dr; ++dr) Jr[dr] = 7;
    for (dr = 280; 288 > dr; ++dr) Jr[dr] = 8;
    var Br = new IX(32);
    for (dr = 0; 32 > dr; ++dr) Br[dr] = 5;
    var Gr = fr(Jr, 9, 0),
      Yr = fr(Br, 5, 0),
      Xr = function(ss) {
        return (ss / 8 | 0) + (7 & ss && 1)
      },
      rr = function(ss, ds, xs) {
        (null == ds || 0 > ds) && (ds = 0), (null == xs || xs > ss.length) && (xs = ss.length);
        var fs = new(ss instanceof QX ? QX : ss instanceof kX ? kX : IX)(xs - ds);
        return fs.set(ss.subarray(ds, xs)), fs
      },
      Er = function(ss, ds, xs) {
        var fs = ds / 8 | 0;
        ss[fs] |= xs <<= 7 & ds, ss[fs + 1] |= xs >>> 8
      },
      qr = function(ss, ds, xs) {
        var fs = ds / 8 | 0;
        ss[fs] |= xs <<= 7 & ds, ss[fs + 1] |= xs >>> 8, ss[fs + 2] |= xs >>> 16
      },
      Nr = function(ss, ds) {
        for (var xs = [], fs = 0; ss.length > fs; ++fs) ss[fs] && xs.push({
          s: fs,
          f: ss[fs]
        });
        var Bs = xs.length,
          Gs = xs.slice();
        if (!Bs) return [new IX(0), 0];
        if (1 == Bs) {
          var Ys = new IX(xs[0].s + 1);
          return Ys[xs[0].s] = 1, [Ys, 1]
        }
        xs.sort((function(ss, ds) {
          return ss.f - ds.f
        })), xs.push({
          s: -1,
          f: 25001
        });
        var Xs = xs[0],
          rs = xs[1],
          Es = 0,
          qs = 1,
          Ns = 2;
        for (xs[0] = {
            s: -1,
            f: Xs.f + rs.f,
            l: Xs,
            r: rs
          }; qs != Bs - 1;) Xs = xs[xs[Ns].f > xs[Es].f ? Es++ : Ns++], rs = xs[Es != qs && xs[Ns].f > xs[Es].f ? Es++ : Ns++], xs[qs++] = {
          s: -1,
          f: Xs.f + rs.f,
          l: Xs,
          r: rs
        };
        var Ks = Gs[0].s;
        for (fs = 1; Bs > fs; ++fs) Gs[fs].s > Ks && (Ks = Gs[fs].s);
        var ws = new QX(Ks + 1),
          Ls = Kr(xs[qs - 1], ws, 0);
        if (Ls > ds) {
          fs = 0;
          var Vs = 0,
            Fs = Ls - ds,
            is = 1 << Fs;
          for (Gs.sort((function(ss, ds) {
              return ws[ds.s] - ws[ss.s] || ss.f - ds.f
            })); Bs > fs; ++fs) {
            var Os = Gs[fs].s;
            if (ds >= ws[Os]) break;
            Vs += is - (1 << Ls - ws[Os]), ws[Os] = ds
          }
          for (Vs >>>= Fs; Vs > 0;) {
            var ps = Gs[fs].s;
            ds > ws[ps] ? Vs -= 1 << ds - ws[ps]++ - 1 : ++fs
          }
          for (; fs >= 0 && Vs; --fs) {
            var us = Gs[fs].s;
            ws[us] == ds && (--ws[us], ++Vs)
          }
          Ls = ds
        }
        return [new IX(ws), Ls]
      },
      Kr = function(ss, ds, xs) {
        return -1 == ss.s ? Math.max(Kr(ss.l, ds, xs + 1), Kr(ss.r, ds, xs + 1)) : ds[ss.s] = xs
      },
      wr = function(ss) {
        for (var ds = ss.length; ds && !ss[--ds];);
        for (var xs = new QX(++ds), fs = 0, Bs = ss[0], Gs = 1, Ys = function(ss) {
            xs[fs++] = ss
          }, Xs = 1; ds >= Xs; ++Xs)
          if (ss[Xs] == Bs && Xs != ds) ++Gs;
          else {
            if (!Bs && Gs > 2) {
              for (; Gs > 138; Gs -= 138) Ys(32754);
              Gs > 2 && (Ys(Gs > 10 ? Gs - 11 << 5 | 28690 : Gs - 3 << 5 | 12305), Gs = 0)
            } else if (Gs > 3) {
              for (Ys(Bs), --Gs; Gs > 6; Gs -= 6) Ys(8304);
              Gs > 2 && (Ys(Gs - 3 << 5 | 8208), Gs = 0)
            }
            for (; Gs--;) Ys(Bs);
            Gs = 1, Bs = ss[Xs]
          } return [xs.subarray(0, fs), ds]
      },
      Lr = function(ss, ds) {
        for (var xs = 0, fs = 0; ds.length > fs; ++fs) xs += ss[fs] * ds[fs];
        return xs
      },
      Vr = function(ss, ds, xs) {
        var fs = xs.length,
          Bs = Xr(ds + 2);
        ss[Bs] = 255 & fs, ss[Bs + 1] = fs >>> 8, ss[Bs + 2] = 255 ^ ss[Bs], ss[Bs + 3] = 255 ^ ss[Bs + 1];
        for (var Gs = 0; fs > Gs; ++Gs) ss[Bs + Gs + 4] = xs[Gs];
        return 8 * (Bs + 4 + fs)
      },
      Fr = function(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs) {
        Er(ds, qs++, xs), ++Bs[256];
        for (var Ns = Nr(Bs, 15), Ks = Ns[0], ws = Ns[1], Ls = Nr(Gs, 15), Vs = Ls[0], Fs = Ls[1], is = wr(Ks), Os = is[0], ps = is[1], us = wr(Vs), gs = us[0], es = us[1], Rs = new QX(19), Ss = 0; Os.length > Ss; ++Ss) Rs[31 & Os[Ss]]++;
        for (Ss = 0; gs.length > Ss; ++Ss) Rs[31 & gs[Ss]]++;
        for (var bs = Nr(Rs, 7), Ws = bs[0], cs = bs[1], Hs = 19; Hs > 4 && !Ws[MX[Hs - 1]]; --Hs);
        var vs, Us, Ts, ys, Zs = Es + 5 << 3,
          Cs = Lr(Bs, Jr) + Lr(Gs, Br) + Ys,
          As = Lr(Bs, Ks) + Lr(Gs, Vs) + Ys + 14 + 3 * Hs + Lr(Rs, Ws) + (2 * Rs[16] + 3 * Rs[17] + 7 * Rs[18]);
        if (Cs >= Zs && As >= Zs) return Vr(ds, qs, ss.subarray(rs, rs + Es));
        if (Er(ds, qs, 1 + (Cs > As)), qs += 2, Cs > As) {
          vs = fr(Ks, ws, 0), Us = Ks, Ts = fr(Vs, Fs, 0), ys = Vs;
          var zs = fr(Ws, cs, 0);
          for (Er(ds, qs, ps - 257), Er(ds, qs + 5, es - 1), Er(ds, qs + 10, Hs - 4), qs += 14, Ss = 0; Hs > Ss; ++Ss) Er(ds, qs + 3 * Ss, Ws[MX[Ss]]);
          qs += 3 * Hs;
          for (var as = [Os, gs], ls = 0; 2 > ls; ++ls) {
            var os = as[ls];
            for (Ss = 0; os.length > Ss; ++Ss) Er(ds, qs, zs[ms = 31 & os[Ss]]), qs += Ws[ms], ms > 15 && (Er(ds, qs, os[Ss] >>> 5 & 127), qs += os[Ss] >>> 12)
          }
        } else vs = Gr, Us = Jr, Ts = Yr, ys = Br;
        for (Ss = 0; Xs > Ss; ++Ss)
          if (fs[Ss] > 255) {
            var ms;
            qr(ds, qs, vs[257 + (ms = fs[Ss] >>> 18 & 31)]), qs += Us[ms + 257], ms > 7 && (Er(ds, qs, fs[Ss] >>> 23 & 31), qs += PX[ms]);
            var Is = 31 & fs[Ss];
            qr(ds, qs, Ts[Is]), qs += ys[Is], Is > 3 && (qr(ds, qs, fs[Ss] >>> 5 & 8191), qs += nX[Is])
          } else qr(ds, qs, vs[fs[Ss]]), qs += Us[fs[Ss]];
        return qr(ds, qs, vs[256]), qs + Us[256]
      },
      ir = new kX([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      Or = (new IX(0), function() {
        for (var ss = new kX(256), ds = 0; 256 > ds; ++ds) {
          for (var xs = ds, fs = 9; --fs;) xs = (1 & xs && 3988292384) ^ xs >>> 1;
          ss[ds] = xs
        }
        return ss
      }()),
      pr = function(ss, ds, xs) {
        for (; xs; ++ds) ss[ds] = xs, xs >>>= 8
      };
    const ur = !!fd || !!xd,
      gr = new WeakMap,
      er = "text/plain";
    let Rr = 0,
      Sr = !1;
    const br = (ss, ds) => {
        const [xs, fs] = ss.split("#"), [Bs, Gs] = xs.split("?");
        if (!Gs) return ss;
        const Ys = Gs.split("&").filter((ss => ss.split("=")[0] !== ds)).join("&");
        return `${Bs}${Ys?`?${Ys}`:""}${fs?`#${fs}`:""}`
      },
      Wr = function(ss, ds) {
        let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var fs;
        const [Bs, Gs] = ss.split("?"), Ys = gf({}, ds), Xs = null !== (fs = null == Gs ? void 0 : Gs.split("&").map((ss => {
          var ds;
          const [fs, Bs] = ss.split("="), Gs = xs && null !== (ds = Ys[fs]) && void 0 !== ds ? ds : Bs;
          return delete Ys[fs], `${fs}=${Gs}`
        }))) && void 0 !== fs ? fs : [], rs = function(ss) {
          let ds, xs, fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const Bs = [];
          return QB(ss, (function(ss, fs) {
            Sd(ss) || Sd(fs) || "undefined" === fs || (ds = encodeURIComponent((ss => ss instanceof File)(ss) ? ss.name : ss.toString()), xs = encodeURIComponent(fs), Bs[Bs.length] = xs + "=" + ds)
          })), Bs.join(fs)
        }(Ys);
        return rs && Xs.push(rs), Xs.length > 0 ? `${Bs}?${Xs.join("&")}` : Bs
      },
      cr = ss => {
        if (ss._encodedBody) return ss._encodedBody;
        const {
          data: ds,
          compression: xs
        } = ss;
        if (!ds) return;
        if (xs === pX.GZipJS) {
          const ss = function(ss, ds) {
            void 0 === ds && (ds = {});
            var xs = function() {
                var ss = 4294967295;
                return {
                  p(ds) {
                    for (var xs = ss, fs = 0; ds.length > fs; ++fs) xs = Or[255 & xs ^ ds[fs]] ^ xs >>> 8;
                    ss = xs
                  },
                  d: () => 4294967295 ^ ss
                }
              }(),
              fs = ss.length;
            xs.p(ss);
            var Bs, Gs, Ys, Xs, rs = (Xs = 10 + ((Bs = ds).filename && Bs.filename.length + 1 || 0), function(ss, ds, xs, fs, Bs, Gs) {
                var Ys = ss.length,
                  Xs = new IX(fs + Ys + 5 * (1 + Math.floor(Ys / 7e3)) + 8),
                  rs = Xs.subarray(fs, Xs.length - 8),
                  Es = 0;
                if (!ds || 8 > Ys)
                  for (var qs = 0; Ys >= qs; qs += 65535) {
                    var Ns = qs + 65535;
                    Ys > Ns ? Es = Vr(rs, Es, ss.subarray(qs, Ns)) : (rs[qs] = Gs, Es = Vr(rs, Es, ss.subarray(qs, Ys)))
                  } else {
                    for (var Ks = ir[ds - 1], ws = Ks >>> 13, Ls = 8191 & Ks, Vs = (1 << xs) - 1, Fs = new QX(32768), is = new QX(Vs + 1), Os = Math.ceil(xs / 3), ps = 2 * Os, us = function(ds) {
                        return (ss[ds] ^ ss[ds + 1] << Os ^ ss[ds + 2] << ps) & Vs
                      }, gs = new kX(25e3), es = new QX(288), Rs = new QX(32), Ss = 0, bs = 0, Ws = (qs = 0, 0), cs = 0, Hs = 0; Ys > qs; ++qs) {
                      var vs = us(qs),
                        Us = 32767 & qs,
                        Ts = is[vs];
                      if (Fs[Us] = Ts, is[vs] = Us, qs >= cs) {
                        var ys = Ys - qs;
                        if ((Ss > 7e3 || Ws > 24576) && ys > 423) {
                          Es = Fr(ss, rs, 0, gs, es, Rs, bs, Ws, Hs, qs - Hs, Es), Ws = Ss = bs = 0, Hs = qs;
                          for (var Zs = 0; 286 > Zs; ++Zs) es[Zs] = 0;
                          for (Zs = 0; 30 > Zs; ++Zs) Rs[Zs] = 0
                        }
                        var Cs = 2,
                          As = 0,
                          zs = Ls,
                          as = Us - Ts & 32767;
                        if (ys > 2 && vs == us(qs - as))
                          for (var ls = Math.min(ws, ys) - 1, os = Math.min(32767, qs), ms = Math.min(258, ys); os >= as && --zs && Us != Ts;) {
                            if (ss[qs + Cs] == ss[qs + Cs - as]) {
                              for (var Is = 0; ms > Is && ss[qs + Is] == ss[qs + Is - as]; ++Is);
                              if (Is > Cs) {
                                if (Cs = Is, As = as, Is > ls) break;
                                var Qs = Math.min(as, Is - 2),
                                  ks = 0;
                                for (Zs = 0; Qs > Zs; ++Zs) {
                                  var Ps = qs - as + Zs + 32768 & 32767,
                                    ns = Ps - Fs[Ps] + 32768 & 32767;
                                  ns > ks && (ks = ns, Ts = Ps)
                                }
                              }
                            }
                            as += (Us = Ts) - (Ts = Fs[Us]) + 32768 & 32767
                          }
                        if (As) {
                          gs[Ws++] = 268435456 | DX[Cs] << 18 | sr[As];
                          var Ms = 31 & DX[Cs],
                            ts = 31 & sr[As];
                          bs += PX[Ms] + nX[ts], ++es[257 + Ms], ++Rs[ts], cs = qs + Cs, ++Ss
                        } else gs[Ws++] = ss[qs], ++es[ss[qs]]
                      }
                    }
                    Es = Fr(ss, rs, Gs, gs, es, Rs, bs, Ws, Hs, qs - Hs, Es)
                  }
                return rr(Xs, 0, fs + Xr(Es) + 8)
              }(Gs = ss, null == (Ys = ds).level ? 6 : Ys.level, null == Ys.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Gs.length)))) : 12 + Ys.mem, Xs, 0, !0)),
              Es = rs.length;
            return function(ss, ds) {
              var xs = ds.filename;
              if (ss[0] = 31, ss[1] = 139, ss[2] = 8, ss[8] = 2 > ds.level ? 4 : 9 == ds.level ? 2 : 0, ss[9] = 3, 0 != ds.mtime && pr(ss, 4, Math.floor(new Date(ds.mtime || Date.now()) / 1e3)), xs) {
                ss[3] = 8;
                for (var fs = 0; xs.length >= fs; ++fs) ss[fs + 10] = xs.charCodeAt(fs)
              }
            }(rs, ds), pr(rs, Es - 8, xs.d()), pr(rs, Es - 4, fs), rs
          }(function(ss) {
            var ds = ss.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(ss);
            for (var xs = new IX(ss.length + (ss.length >>> 1)), fs = 0, Bs = function(ss) {
                xs[fs++] = ss
              }, Gs = 0; ds > Gs; ++Gs) {
              if (fs + 5 > xs.length) {
                var Ys = new IX(fs + 8 + (ds - Gs << 1));
                Ys.set(xs), xs = Ys
              }
              var Xs = ss.charCodeAt(Gs);
              128 > Xs ? Bs(Xs) : 2048 > Xs ? (Bs(192 | Xs >>> 6), Bs(128 | 63 & Xs)) : Xs > 55295 && 57344 > Xs ? (Bs(240 | (Xs = 65536 + (1047552 & Xs) | 1023 & ss.charCodeAt(++Gs)) >>> 18), Bs(128 | Xs >>> 12 & 63), Bs(128 | Xs >>> 6 & 63), Bs(128 | 63 & Xs)) : (Bs(224 | Xs >>> 12), Bs(128 | Xs >>> 6 & 63), Bs(128 | 63 & Xs))
            }
            return rr(xs, 0, fs)
          }(oY(ds)), {
            mtime: 0
          });
          return {
            contentType: er,
            body: ss.buffer.slice(ss.byteOffset, ss.byteOffset + ss.byteLength),
            estimatedSize: ss.byteLength
          }
        }
        if (xs === pX.Base64) {
          const ss = function(ss) {
              return ss ? btoa(encodeURIComponent(ss).replace(/%([0-9A-F]{2})/g, ((ss, ds) => String.fromCharCode(parseInt(ds, 16))))) : ss
            }(oY(ds)),
            xs = (ss => "data=" + encodeURIComponent("string" == typeof ss ? ss : oY(ss)))(ss);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: xs,
            estimatedSize: new Blob([xs]).size
          }
        }
        const fs = oY(ds);
        return {
          contentType: "application/json",
          body: fs,
          estimatedSize: new Blob([fs]).size
        }
      },
      Hr = ss => {
        const ds = () => "sendBeacon" === ss.transport ? {
          url: Wr(ss.url, {
            compression: pX.Base64
          }),
          encodedBody: cr(gf(gf({}, ss), {}, {
            compression: pX.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: br(ss.url, "compression"),
          encodedBody: cr(gf(gf({}, ss), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let xs;
        try {
          xs = cr(ss)
        } catch (xs) {
          if (eJ(ss.compression, IY(ss.url, "compression"))) return oB.error("Failed to gzip request body, sending uncompressed payload", xs), ds();
          throw xs
        }
        return xs && eJ(ss.compression, IY(ss.url, "compression")) && !((fs = xs.body) instanceof ArrayBuffer ? gJ(new Uint8Array(fs)) : ArrayBuffer.isView(fs) && gJ(new Uint8Array(fs.buffer, fs.byteOffset, fs.byteLength))) ? (Sr = !0, ds()) : {
          url: ss.url,
          encodedBody: xs
        };
        var fs
      },
      vr = ss => {
        try {
          return Hr(ss)
        } catch (Gs) {
          var ds;
          return oB.error(Gs), void(null === (ds = ss.callback) || void 0 === ds || ds.call(ss, {
            statusCode: 0,
            error: Gs
          }))
        }
      },
      Ur = function() {
        var ss = Pd((function*(ss) {
          const ds = yield function(ss) {
            return HJ.apply(this, arguments)
          }(oY(ss.data), Gs.DEBUG, {
            rethrow: !0
          });
          if (!ds) return ss;
          const xs = yield ds.arrayBuffer();
          return gf(gf({}, ss), {}, {
            _encodedBody: {
              contentType: er,
              body: xs,
              estimatedSize: xs.byteLength
            }
          })
        }));
        return function(ds) {
          return ss.apply(this, arguments)
        }
      }(),
      Tr = /Failed to fetch|NetworkError|Load failed/i,
      yr = ss => "TypeError" === (null == ss ? void 0 : ss.name) && Tr.test((null == ss ? void 0 : ss.message) || ""),
      Zr = ss => {
        try {
          const ds = function(ss) {
            let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof ss || !ss) return;
            const xs = ss.trim(),
              fs = /^\d+\s*,/.test(xs) ? xs.slice(0, xs.indexOf(",")).trim() : xs;
            if (/^\d+$/.test(fs)) {
              const ss = 1e3 * Math.min(Number(fs), 300);
              return ss > 0 ? ss : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(fs)) return;
            const Bs = /^\w{3} \w{3} /.test(fs) ? fs + " GMT" : fs,
              Gs = Date.parse(Bs) - ds;
            return Number.isFinite(Gs) && Gs > 0 ? Math.min(Gs, Xf) : void 0
          }(ss());
          return Sd(ds) ? void 0 : Math.min(ds, 3e4)
        } catch (ss) {
          return
        }
      },
      Cr = ss => {
        const ds = vr(ss);
        if (!ds) return;
        const xs = new fd;
        gr.set(xs, !0);
        const {
          url: fs,
          encodedBody: Bs
        } = ds;
        xs.open(ss.method || "GET", fs, !0);
        const {
          contentType: Gs,
          body: Ys
        } = null != Bs ? Bs : {};
        QB(ss.headers, (function(ss, ds) {
          xs.setRequestHeader(ds, ss)
        })), Gs && xs.setRequestHeader("Content-Type", Gs), ss.timeout && (xs.timeout = ss.timeout), xs.onreadystatechange = () => {
          if (4 === xs.readyState) {
            var ds;
            const fs = {
              statusCode: xs.status,
              text: xs.responseText
            };
            if (200 === xs.status) try {
              fs.json = JSON.parse(xs.responseText)
            } catch (ss) {}
            null === (ds = ss.callback) || void 0 === ds || ds.call(ss, fs, Zr((() => xs.getResponseHeader("Retry-After"))))
          }
        }, xs.send(Ys)
      },
      Ar = ss => {
        const ds = vr(ss);
        if (!ds) return;
        const {
          url: xs,
          encodedBody: fs
        } = ds, {
          contentType: Bs,
          body: Gs,
          estimatedSize: Ys
        } = null != fs ? fs : {}, Xs = new Headers;
        QB(ss.headers, (function(ss, ds) {
          Xs.append(ds, ss)
        })), Bs && Xs.append("Content-Type", Bs);
        let rs = null,
          Es = !1;
        if (Jd) {
          const ds = new Jd;
          rs = {
            signal: ds.signal,
            timeout: setTimeout((() => {
              Es = !0;
              try {
                ds.abort(Nf("AbortError", "PostHog request timed out" + ((xs = ss.timeout) ? ` after ${xs}ms` : "")))
              } catch (ss) {
                Ns(ss)
              }
              var xs
            }), ss.timeout)
          }
        }
        let qs = !1;
        const Ns = ds => {
          var xs;
          qs || (qs = !0, Es && "AbortError" === (null == ds ? void 0 : ds.name) || yr(ds) ? oB.warn(ds) : oB.error(ds), null === (xs = ss.callback) || void 0 === xs || xs.call(ss, {
            statusCode: 0,
            error: ds
          }))
        };
        let Ks = 0;
        const ws = () => {
          Rr -= Ks, Ks = 0, rs && clearTimeout(rs.timeout)
        };
        try {
          const ds = gf({
              method: (null == ss ? void 0 : ss.method) || "GET",
              headers: Xs,
              referrerPolicy: "strict-origin",
              body: Gs,
              signal: null == rs ? void 0 : rs.signal
            }, ss.fetchOptions),
            fs = null != Ys ? Ys : Sd(Gs) ? 0 : void 0;
          ds.keepalive = "POST" === ds.method && !ss._keepaliveDisabled && !1 !== ds.keepalive && ds.body === Gs && !Sd(fs) && fs >= 0 && 52428.8 > Rr + fs, ds.keepalive && (Ks = fs, Rr += Ks), xd(xs, ds).then((ds => ds.text().then((xs => {
            var fs;
            if (qs) return;
            const Bs = {
              statusCode: ds.status,
              text: xs
            };
            if (200 === ds.status) try {
              Bs.json = JSON.parse(xs)
            } catch (ss) {
              oB.error(ss)
            }
            qs = !0, ws(), null === (fs = ss.callback) || void 0 === fs || fs.call(ss, Bs, Zr((() => ds.headers.get("Retry-After"))))
          })))).catch((ss => {
            ws(), Ns(ss)
          })).finally(ws)
        } catch (ss) {
          ws(), Ns(ss)
        }
      },
      zr = ss => {
        try {
          var ds;
          const {
            url: xs,
            encodedBody: fs
          } = Hr(ss), {
            contentType: Bs,
            body: Gs,
            estimatedSize: Ys
          } = null != fs ? fs : {};
          if (!Gs) return;
          const Xs = Gs instanceof Blob ? Gs : new Blob([Gs], {
            type: Bs
          });
          if (sd.sendBeacon(xs, Xs)) return;
          const rs = ud(ss.data) ? ss.data : null === (ds = ss.data) || void 0 === ds ? void 0 : ds.batch;
          if (ud(rs) && rs.length > 1 && (null != Ys ? Ys : 0) > 16384) {
            const ds = Math.ceil(rs.length / 2),
              xs = ds => ud(ss.data) ? ds : gf(gf({}, ss.data), {}, {
                batch: ds
              });
            return zr(gf(gf({}, ss), {}, {
              data: xs(rs.slice(0, ds))
            })), void zr(gf(gf({}, ss), {}, {
              data: xs(rs.slice(ds))
            }))
          }
          oB.warn(`Beacon of ~${null!=Ys?Ys:0} bytes was rejected by the browser, falling back to ${xd?"fetch":"XHR"}`), xd ? Ar(gf(gf({}, ss), {}, {
            _keepaliveDisabled: !0
          })) : Cr(ss)
        } catch (ss) {
          oB.warn("Beacon send failed", ss)
        }
      },
      ar = (ss, ds, xs, fs) => {
        const Bs = "query" === fs ? "POST" === ds ? "sent_at" : "_" : void 0;
        return Wr(xs === pX.GZipJS ? br(ss, "compression") : ss, gf(gf({}, Bs ? {
          [Bs]: Date.now().toString()
        } : {}), xs === pX.GZipJS ? {} : {
          compression: xs
        }))
      },
      lr = (() => {
        const ss = [];
        return xd && ss.push({
          transport: "fetch",
          method: Ar
        }), fd && ss.push({
          transport: "XHR",
          method: Cr
        }), (null == sd ? void 0 : sd.sendBeacon) && ss.push({
          transport: "sendBeacon",
          method: zr
        }), ss
      })();
    let or = !ur && -1 === (null == Gd ? void 0 : Gd.indexOf("MSIE")) && -1 === (null == Gd ? void 0 : Gd.indexOf("Mozilla"));

    function mr(ss, ds, xs) {
      var fs, Bs, Gs;
      xs && (ds = gf(gf({}, ds), {}, {
        callback: ss => xs(ss)
      })), ss.__loaded ? or ? ss.__request_queue.push(ds) : ss.rateLimiter.isServerRateLimited(ds.batchKey) ? ds.fireCallbackOnDrop && (null === (Bs = ds.callback) || void 0 === Bs || Bs.call(ds, {
        statusCode: 429
      })) : (ds.transport = ds.transport || ss.config.api_transport, ds.headers = gf(gf({}, ss.config.request_headers), ds.headers), ds.compression = "best-available" === ds.compression ? null !== (fs = ss.compression) && void 0 !== fs ? fs : ds.compressionFallback : ds.compression, (Sd(ss.config.disable_beacon) ? ss.config.__preview_disable_beacon : ss.config.disable_beacon) && (ds.disableTransport = ["sendBeacon"]), ds.fetchOptions = ds.fetchOptions || ss.config.fetch_options, ((ss, ds) => {
        var xs, fs, Bs;
        const Gs = gf(gf({}, ss), {}, {
          callback: null != ds ? ds : ds => {
            var xs;
            return null === (xs = ss.callback) || void 0 === xs ? void 0 : xs.call(ss, ds)
          }
        });
        Gs.timeout = Gs.timeout || 6e4;
        const Ys = null !== (xs = Gs.transport) && void 0 !== xs ? xs : "fetch";
        "sendBeacon" === Ys && Sd(Gs.compression) && Gs.data && (Gs.compression = pX.Base64), "POST" === Gs.method && Gs.data && ("capture-body" === Gs.timestampMode ? Gs.data = (ss => {
          var ds, xs;
          const fs = (ud(ss) ? ss : [ss]).map((ss => gf(gf({}, ss), ss.timestamp instanceof Date && !isNaN(ss.timestamp.getTime()) ? {
              timestamp: ss.timestamp.toISOString()
            } : {}))),
            Bs = fs[0];
          return {
            api_key: null !== (ds = null == Bs || null === (xs = Bs.properties) || void 0 === xs ? void 0 : xs.token) && void 0 !== ds ? ds : null == Bs ? void 0 : Bs.token,
            batch: fs,
            sent_at: (new Date).toISOString()
          }
        })(Gs.data) : "body" === Gs.timestampMode && (Gs.data = function(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return ud(ss) ? ss.map((ss => gf(gf({}, ss), {}, {
            sent_at: ds
          }))) : gf(gf({}, ss), {}, {
            sent_at: ds
          })
        }(Gs.data))), Gs.url = ar(Gs.url, Gs.method, Gs.compression, Gs.timestampMode);
        const Xs = lr.filter((ss => !Gs.disableTransport || !ss.transport || !Gs.disableTransport.includes(ss.transport))),
          rs = null !== (fs = null === (Bs = function(ss, ds) {
            for (let xs = 0; ss.length > xs; xs++)
              if (ds(ss[xs])) return ss[xs]
          }(Xs, (ss => ss.transport === Ys))) || void 0 === Bs ? void 0 : Bs.method) && void 0 !== fs ? fs : Xs[0].method;
        if (!rs) throw new Error("No available transport method");
        const Es = ss => {
          try {
            rs(ss)
          } catch (ss) {
            var ds;
            yr(ss) ? oB.warn(ss) : oB.error(ss), null === (ds = Gs.callback) || void 0 === ds || ds.call(Gs, {
              statusCode: 0,
              error: ss
            })
          }
        };
        "sendBeacon" !== Ys && !Gs.preferSyncCompression && Gs.data && Gs.compression === pX.GZipJS && Bd && "undefined" != typeof Promise && !Sr ? Ur(Gs).then((ss => {
          Es(ss)
        })).catch((ds => {
          if (RJ(ds)) return Sr = !0, void Es(gf(gf({}, Gs), {}, {
            compression: void 0,
            url: ar(ss.url, ss.method, void 0, ss.timestampMode)
          }));
          (ss => {
            if (!ss || "object" != typeof ss) return !1;
            const ds = "name" in ss ? String(ss.name) : "";
            return RJ(ss) || ds === uJ
          })(ds) && (Sr = !0), Es(Gs)
        })) : Es(Gs)
      })(ds, ((fs, Bs) => {
        var Gs, Ys, Xs;
        ss.rateLimiter.checkForLimiting(fs), 400 > fs.statusCode || null === (Gs = (Ys = ss.config).on_request_error) || void 0 === Gs || Gs.call(Ys, fs), xs ? xs(fs, Bs) : null === (Xs = ds.callback) || void 0 === Xs || Xs.call(ds, fs)
      }))) : ds.fireCallbackOnDrop && (null === (Gs = ds.callback) || void 0 === Gs || Gs.call(ds, {
        statusCode: 0
      }))
    }
    var Ir = class {
      constructor(ss, ds) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = hd((null == ds ? void 0 : ds.flush_interval_ms) || 3e3, 250, 5e3, oB.createLogger("flush interval"), 3e3), this._sendRequest = ss
      }
      enqueue(ss) {
        this._queue.push(ss), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const ss = this._queue.length > 0 ? this._formatQueue() : {},
          ds = Object.values(ss);
        [...ds.filter((ss => 0 === ss.url.indexOf("/e"))), ...ds.filter((ss => 0 !== ss.url.indexOf("/e")))].map((ss => {
          this._sendRequestSafely(gf(gf({}, ss), {}, {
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
          for (const ds in ss) this._sendRequestSafely(ss[ds])
        }
      }
      _sendRequestSafely(ss, ds) {
        try {
          this._sendRequest(ss, ds)
        } catch (ss) {
          oB.error(ss)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const ss = {},
          ds = {};
        QB(this._queue, (xs => {
          var fs;
          const Bs = xs,
            Gs = ((Bs ? Bs.batchKey : null) || Bs.url) + (Bs.batchGroup ? `:${Bs.batchGroup}` : "");
          Sd(ss[Gs]) && (ss[Gs] = gf(gf({}, Bs), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), ds[Gs] = []), null === (fs = ss[Gs].data) || void 0 === fs || fs.push(Bs.data), Bs.callback && ds[Gs].push(Bs.callback)
        }));
        for (const xs in ds) {
          const fs = ds[xs];
          fs.length && (ss[xs].callback = ss => {
            for (const ds of fs) ds(ss)
          })
        }
        return this._queue = [], ss
      }
    };
    const Qr = ["retriesPerformedSoFar"];
    var kr = class {
        constructor(ss) {
          this._instance = ss, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!Sd(hj) && "onLine" in hj.navigator) {
            if (this._areWeOnline = hj.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, sG(hj, "online", this._onlineListener), sG(hj, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(ss, ds) {
          let {
            retriesPerformedSoFar: xs
          } = ss, fs = vJ(ss, Qr);
          Ud(xs) && (fs.url = Wr(fs.url, {
            retry_count: xs
          })), mr(this._instance, ds ? gf(gf({}, fs), {}, {
            transport: ds
          }) : fs, ((ss, ds) => {
            var Bs;
            if (200 !== ss.statusCode && (400 > ss.statusCode || ss.statusCode >= 500)) {
              if ((0 === ss.statusCode ? 3 : 10) > (null != xs ? xs : 0)) return void this._enqueue(gf({
                retriesPerformedSoFar: xs
              }, fs), ds);
              0 === ss.statusCode && oB.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=xs?xs:0} retries.`)
            }
            null === (Bs = fs.callback) || void 0 === Bs || Bs.call(fs, ss)
          }))
        }
        _enqueue(ss, ds) {
          const xs = ss.retriesPerformedSoFar || 0;
          ss.retriesPerformedSoFar = xs + 1;
          const fs = Math.max(function(ss) {
              const ds = 3e3 * Math.pow(2, ss),
                xs = ds / 2,
                fs = Math.min(18e5, ds),
                Bs = (Math.random() - .5) * (fs - xs);
              return Math.ceil(fs + Bs)
            }(xs), null != ds ? ds : 0),
            Bs = Date.now() + fs;
          this._queue.push({
            retryAt: Bs,
            requestOptions: ss
          });
          let Gs = `Enqueued failed request for retry in ${fs}`;
          navigator.onLine || (Gs += " (Browser is offline)"), oB.warn(Gs), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const ss = Date.now(),
            ds = [],
            xs = this._queue.filter((xs => ss > xs.retryAt || (ds.push(xs), !1)));
          if (this._queue = ds, xs.length > 0)
            for (const {
                requestOptions: fs
              }
              of xs) this.retriableRequest(fs)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, Sd(hj) || (this._onlineListener && (hj.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (hj.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: ss
            }
            of this._queue) try {
            this._instance._send_request(gf(gf({}, ss), {}, {
              callback: ud(ss.data) ? void 0 : ss.callback,
              transport: "sendBeacon"
            }))
          } catch (fs) {
            oB.error(fs)
          }
          this._queue = []
        }
      },
      Pr = class {
        constructor(ss) {
          this._instance = ss, this._updateScrollData = () => {
            var ss, ds, xs, fs;
            this._context || (this._context = {});
            const Bs = this.scrollElement(),
              Gs = this.scrollY(),
              Ys = Bs ? Math.max(0, Bs.scrollHeight - Bs.clientHeight) : 0,
              Xs = Gs + ((null == Bs ? void 0 : Bs.clientHeight) || 0),
              rs = (null == Bs ? void 0 : Bs.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(Gs), this._context.maxScrollY = Math.max(Gs, null !== (ss = this._context.maxScrollY) && void 0 !== ss ? ss : 0), this._context.maxScrollHeight = Math.max(Ys, null !== (ds = this._context.maxScrollHeight) && void 0 !== ds ? ds : 0), this._context.lastContentY = Xs, this._context.maxContentY = Math.max(Xs, null !== (xs = this._context.maxContentY) && void 0 !== xs ? xs : 0), this._context.maxContentHeight = Math.max(rs, null !== (fs = this._context.maxContentHeight) && void 0 !== fs ? fs : 0)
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
          sG(hj, "scroll", this._updateScrollData, {
            capture: !0
          }), sG(hj, "scrollend", this._updateScrollData, {
            capture: !0
          }), sG(hj, "resize", this._updateScrollData)
        }
        scrollElement() {
          var ss;
          if (!this._scrollRoot) return null == hj || null === (ss = hj.document) || void 0 === ss ? void 0 : ss.documentElement;
          {
            const ss = ud(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const xs of ss) {
              var ds;
              const ss = null == hj || null === (ds = hj.document) || void 0 === ds ? void 0 : ds.querySelector(xs);
              if (ss) return ss
            }
          }
        }
        _scrollPosition(ss) {
          var ds, xs;
          const fs = "y" === ss ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const ss = this.scrollElement();
            return ss && ss[fs] || 0
          }
          return hj ? "y" === ss ? hj.scrollY || hj.pageYOffset || (null === (ds = hj.document) || void 0 === ds || null === (ds = ds.documentElement) || void 0 === ds ? void 0 : ds.scrollTop) || 0 : hj.scrollX || hj.pageXOffset || (null === (xs = hj.document) || void 0 === xs || null === (xs = xs.documentElement) || void 0 === xs ? void 0 : xs.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const nr = ss => JX(null == ss ? void 0 : ss.config.mask_personal_data_properties, null == ss ? void 0 : ss.config.custom_personal_data_properties, null == ss ? void 0 : ss.config.disable_capture_url_hashes);
    var Mr = class {
        constructor(ss, ds, xs, fs) {
          this._onSessionIdCallback = ss => {
            const ds = this._getStored();
            if (ds && ds.sessionId === ss) return;
            const xs = {
              sessionId: ss,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [pj]: xs
            })
          }, this._instance = ss, this._sessionIdManager = ds, this._persistence = xs, this._sessionSourceParamGenerator = fs || nr, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[pj]
        }
        getSetOnceProps() {
          var ss;
          const ds = null === (ss = this._getStored()) || void 0 === ss ? void 0 : ss.props;
          return ds ? "r" in ds ? BX(ds, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: ds.referringDomain,
            $pathname: ds.initialPathName,
            utm_source: ds.utm_source,
            utm_campaign: ds.utm_campaign,
            utm_medium: ds.utm_medium,
            utm_content: ds.utm_content,
            utm_term: ds.utm_term
          } : {}
        }
        getSessionProps() {
          const ss = {};
          return QB(MB(this.getSetOnceProps()), ((ds, xs) => {
            "$current_url" === xs && (xs = "url"), ss[`$session_entry_${Ld(xs)}`] = ds
          })), ss
        }
      },
      tr = class {
        on(ss, ds) {
          return this._events[ss] || (this._events[ss] = []), this._events[ss].push(ds), () => {
            this._events[ss] = this._events[ss].filter((ss => ss !== ds))
          }
        }
        emit(ss, ds) {
          for (const xs of this._events[ss] || []) xs(ds);
          for (const xs of this._events["*"] || []) xs(ss, ds)
        }
        constructor() {
          this._events = {}
        }
      };
    const hr = mB("[SessionId]"),
      Dr = 864e5;
    var sE = class {
      on(ss, ds) {
        return this._eventEmitter.on(ss, ds)
      }
      constructor(ss, ds, xs) {
        var fs;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new tr, this._sessionHasBeenIdleTooLong = (ss, ds) => !(!Ud(ss) || !Ud(ds)) && Math.abs(ss - ds) > this.sessionTimeoutMs, !ss.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === ss.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = ss.config, this._persistence = ss.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = ds || YG, this._windowIdGenerator = xs || YG;
        const Bs = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * hd(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, hr.createLogger("session_idle_timeout_seconds"), 1800), ss.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + Bs + "_window_id", this._primary_window_exists_storage_key = "ph_" + Bs + "_primary_window_exists", this._canUseSessionStorage()) {
          const ss = cG._parse(this._window_id_storage_key),
            ds = cG._parse(this._primary_window_exists_storage_key);
          ss && !ds ? this._windowId = ss : cG._remove(this._window_id_storage_key), cG._set(this._primary_window_exists_storage_key, !0)
        }(null === (fs = this._config.bootstrap) || void 0 === fs ? void 0 : fs.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(ss) {
        return Sd(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(ss), this._sessionId && ss(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((ds => ds !== ss))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && cG._is_supported()
      }
      _setWindowId(ss) {
        ss !== this._windowId && (this._windowId = ss, this._canUseSessionStorage() && cG._set(this._window_id_storage_key, ss))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? cG._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(ss) {
        const ds = this._lastPersistedActivityTimestamp;
        return !cd(ds) && !cd(ss) && 5e3 > Math.abs(ss - ds)
      }
      _setSessionId(ss, ds, xs) {
        const fs = ds !== this._sessionActivityTimestamp,
          Bs = !(ss !== this._sessionId || xs !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = xs, this._sessionActivityTimestamp = ds, this._sessionId = ss, Bs && !fs || Bs && this._isActivityChangeBelowGranularity(ds) || (this._lastPersistedActivityTimestamp = ds, this._persistence.register({
          [sj]: [ds, ss, xs]
        }))
      }
      _useCrossTabRefreshHardening() {
        var ss;
        const ds = null === (ss = this._config) || void 0 === ss ? void 0 : ss.persistence_save_debounce_ms;
        return Ud(ds) && ds > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(sj) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var ss;
        if (cd(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, ds, xs] = this._getSessionId();
        ds === this._sessionId && xs === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [sj]: [this._sessionActivityTimestamp, null !== (ss = this._sessionId) && void 0 !== ss ? ss : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [ss] = this._getSessionId(), ds = Ud(ss) ? ss : 0, xs = Ud(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(ds, xs)
      }
      _isSessionIdleAfterCrossTabRefresh(ss) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(ss, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const ss = this._persistence.props[sj];
        return ud(ss) && 2 === ss.length && ss.push(ss[0]), ss || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const xs = function(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const xs = (ss => {
              const ds = ss.replace(/-/g, "");
              if (32 !== ds.length) throw new Error("Not a valid UUID");
              if ("7" !== ds[12]) throw new Error("Not a UUIDv7");
              return parseInt(ds.substring(0, 12), 16)
            })(ss);
            return xs > ds + 6e4 ? void hr.error("Bootstrap sessionID cannot be in the future") : xs
          } catch (ss) {
            return void hr.error("Invalid sessionID in bootstrap", ss)
          }
        }(ss);
        return !Sd(xs) && (ds ? this._pendingBootstrapSession = {
          sessionId: ss,
          sessionStartTimestamp: xs
        } : this._setSessionId(ss, (new Date).getTime(), xs), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && hj && (hj.removeEventListener(kj, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && cG._remove(this._primary_window_exists_storage_key)
        }, sG(hj, kj, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const fs = ds || (new Date).getTime(),
          Bs = this._sessionId;
        if (xs) this._lastCookieSyncTimestamp = fs;
        else if (cd(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > fs || fs - this._lastCookieSyncTimestamp >= 1e3) {
          var Gs, Ys;
          null === (Gs = (Ys = this._persistence).syncCookieProperties) || void 0 === Gs || Gs.call(Ys), this._lastCookieSyncTimestamp = fs
        }
        let [, Xs, rs] = this._getSessionId();
        const Es = !Sd(Bs) && Xs !== Bs,
          qs = this._freshestActivityTimestamp();
        let Ns = this._getWindowId();
        const Ks = this._pendingBootstrapSession,
          ws = !!Ks && (Ks.sessionStartTimestamp > fs + 6e4 || fs - Ks.sessionStartTimestamp > Dr),
          Ls = Ks ? ws : Ud(rs) && Math.abs(fs - rs) > Dr;
        let Vs = !1,
          Fs = Es,
          is = !Xs || !!Ks;
        const Os = Xs;
        let ps = !is && !ss && this._sessionHasBeenIdleTooLong(fs, qs);
        if (ps && (ps = this._isSessionIdleAfterCrossTabRefresh(fs), ps || hr.info("cross-tab refresh kept the session alive", {
            sessionId: Xs
          }), [, Xs, rs] = this._getSessionId(), ps || (is = !Xs || !!Ks)), is || ps || Ls) {
          Fs = !1;
          const ss = Ks && !ws;
          Xs = ss ? Ks.sessionId : this._sessionIdGenerator(), Ns = this._windowIdGenerator(), hr.info("new session ID assigned", {
            sessionId: Xs,
            windowId: Ns,
            bootstrapped: !!ss,
            changeReason: {
              noSessionId: is,
              activityTimeout: ps,
              sessionPastMaximumLength: Ls
            }
          }), rs = ss ? Ks.sessionStartTimestamp : fs, this._pendingBootstrapSession = void 0, Vs = !0
        } else Ns || (Ns = this._windowIdGenerator(), Vs = !0), Fs = Fs || Xs !== Os, Fs && (hr.info("adopted cross-tab session id", {
          sessionId: Xs,
          windowId: Ns
        }), Vs = !0);
        const us = Ud(qs) && ss && !Ls ? qs : fs,
          gs = Ud(rs) ? rs : (new Date).getTime();
        this._setWindowId(Ns), this._setSessionId(Xs, us, gs), ss || this._resetIdleTimer();
        const es = {
          noSessionId: is,
          activityTimeout: ps,
          sessionPastMaximumLength: Ls,
          crossTabAdoption: Fs
        };
        return Vs && this._sessionIdChangedHandlers.forEach((ss => ss(Xs, Ns, es))), {
          sessionId: Xs,
          windowId: Ns,
          sessionStartTimestamp: gs,
          changeReason: Vs ? es : void 0,
          lastActivityTimestamp: qs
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
    const jE = function(ss, ds) {
      if (!ss) return !1;
      const xs = ss.userAgent;
      if (xs && td(xs, ds)) return !0;
      try {
        const xs = null == ss ? void 0 : ss.userAgentData;
        if ((null == xs ? void 0 : xs.brands) && xs.brands.some((ss => td(null == ss ? void 0 : ss.brand, ds)))) return !0
      } catch (ss) {}
      return !!ss.webdriver
    };

    function dE() {
      return (dE = Pd((function*() {
        const ss = null == sd ? void 0 : sd.userAgentData;
        if (null == ss ? void 0 : ss.getHighEntropyValues) try {
          const ds = yield ss.getHighEntropyValues(["model"]), xs = null == ds ? void 0 : ds.model;
          return bd(xs) && xs.length > 0 ? xs : void 0
        } catch (ss) {
          return void oB.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", ss)
        }
      }))).apply(this, arguments)
    }

    function xE(ss, ds) {
      let xs = `$survey_${ds}/${ss.id}`;
      return ss.current_iteration && ss.current_iteration > 0 && (xs = `$survey_${ds}/${ss.id}/${ss.current_iteration}`), xs
    }

    function fE(ss) {
      var ds;
      return !!(null === (ds = ss.conditions) || void 0 === ds || null === (ds = ds.events) || void 0 === ds || null === (ds = ds.values) || void 0 === ds ? void 0 : ds.length)
    }
    const JE = (ss, ds) => {
        if (!(ss => {
            try {
              new RegExp(ss)
            } catch (ss) {
              return !1
            }
            return !0
          })(ds)) return !1;
        try {
          return new RegExp(ds).test(ss)
        } catch (ss) {
          return !1
        }
      },
      BE = ss => ss.toLowerCase(),
      GE = {
        exact: (ss, ds) => ds.some((ds => ss.some((ss => ds === ss)))),
        is_not: (ss, ds) => ds.every((ds => ss.every((ss => ds !== ss)))),
        regex: (ss, ds) => ds.some((ds => ss.some((ss => JE(ds, ss))))),
        not_regex: (ss, ds) => ds.every((ds => ss.every((ss => !JE(ds, ss))))),
        icontains: (ss, ds) => ds.map(BE).some((ds => ss.map(BE).some((ss => ds.includes(ss))))),
        not_icontains: (ss, ds) => ds.map(BE).every((ds => ss.map(BE).every((ss => !ds.includes(ss))))),
        gt: (ss, ds) => ds.some((ds => {
          const xs = parseFloat(ds);
          return !isNaN(xs) && ss.some((ss => xs > parseFloat(ss)))
        })),
        lt: (ss, ds) => ds.some((ds => {
          const xs = parseFloat(ds);
          return !isNaN(xs) && ss.some((ss => xs < parseFloat(ss)))
        }))
      };

    function YE(ss, ds) {
      return !ss || Object.entries(ss).every((ss => {
        let [xs, fs] = ss;
        const Bs = null == ds ? void 0 : ds[xs];
        if (null == Bs) return !1;
        const Gs = GE[fs.operator];
        return !!Gs && Gs(fs.values.map(String), [String(Bs)])
      }))
    }

    function XE(ss, ds, xs) {
      return oY({
        distinct_id: ss,
        userPropertiesToSet: ds,
        userPropertiesToSetOnce: xs
      })
    }
    const rE = "custom",
      EE = "i.posthog.com",
      qE = /^\/static\//,
      NE = ["/s/", "/e/", "/i/"];
    var KE = class {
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
        let ds = null === (ss = this.instance.config.ui_host) || void 0 === ss ? void 0 : ss.replace(/\/$/, "");
        return ds || (ds = this.apiHost.replace(`.${EE}`, ".posthog.com")), "https://app.posthog.com" === ds ? "https://us.posthog.com" : ds
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : rE), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(ss) {
        if (!qE.test(ss)) return;
        const ds = this.instance.config.asset_host;
        return "string" == typeof ds && ds.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(ss) {
        const ds = mY(ss);
        return ds ? ds.protocol + "//" + ds.host + ds.pathname : void 0
      }
      _prepareEndpoint(ss, ds, xs) {
        if ("ui" === ss) return xs;
        let fs = xs;
        const Bs = this.instance.config.rewriteRequestPath;
        if (Bs) {
          var Gs;
          const ss = (null === (Gs = mY(xs)) || void 0 === Gs ? void 0 : Gs.href) || xs;
          fs = Bs(new URL(ss)).toString()
        }
        if (Bs && "api" === ss && NE.some((ss => 0 === ds.indexOf(ss)))) {
          const ss = this._urlKey(fs);
          if (ss) {
            const ds = this.apiHost;
            let xs = this._ingestionEndpoints;
            (null == xs ? void 0 : xs.apiHost) === ds && xs.rewriteRequestPath === Bs || (xs = {
              apiHost: ds,
              rewriteRequestPath: Bs,
              urls: new Set
            }, this._ingestionEndpoints = xs), xs.urls.add(ss)
          }
        }
        return fs
      }
      isIngestionEndpoint(ss) {
        const ds = this._ingestionEndpoints,
          xs = this._urlKey(ss);
        return (null == ds ? void 0 : ds.apiHost) === this.apiHost && ds.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!xs && ds.urls.has(xs)
      }
      endpointFor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (ds && (ds = "/" === ds[0] ? ds : `/${ds}`), "ui" === ss) return this._prepareEndpoint(ss, ds, this.uiHost + ds);
        if ("flags" === ss) return this._prepareEndpoint(ss, ds, this.flagsApiHost + ds);
        if ("assets" === ss) {
          const xs = this._staticAssetHostOverride(ds);
          if (xs) return this._prepareEndpoint(ss, ds, `${xs}${ds}`)
        }
        if (this.region === rE) return this._prepareEndpoint(ss, ds, this.apiHost + ds);
        const xs = EE + ds;
        switch (ss) {
          case "assets":
            return this._prepareEndpoint(ss, ds, `https://${this.region}-assets.${xs}`);
          case "api":
            return this._prepareEndpoint(ss, ds, `https://${this.region}.${xs}`)
        }
      }
    };
    const wE = mB("[Surveys]"),
      LE = ss => {
        try {
          const ds = (ss => ((ss, ds) => `seenSurvey_${function(ss){return ss.current_iteration&&ss.current_iteration>0?`${ss.id}_${ss.current_iteration}`:ss.id}(ds)}`)(0, ss))(ss);
          if (localStorage.getItem(ds)) return;
          localStorage.setItem(ds, "true")
        } catch (ss) {
          wE.error("Failed to persist survey seen state", ss)
        }
      },
      VE = [eX, SX, RX],
      FE = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: TX
      },
      iE = mB("[PostHog ExternalIntegrations]"),
      OE = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var pE = class {
      constructor(ss) {
        this._instance = ss
      }
      _loadScript(ss, ds) {
        var xs, fs;
        null === (xs = Xd.__PosthogExtensions__) || void 0 === xs || null === (fs = xs.loadExternalDependency) || void 0 === fs || fs.call(xs, this._instance, ss, (ss => {
          if (ss) return iE.error("failed to load script", ss);
          ds()
        }))
      }
      startIfEnabledOrStop() {
        var ss;
        for (const [Bs, Gs] of Object.entries(null !== (ss = this._instance.config.integrations) && void 0 !== ss ? ss : {})) {
          var ds, xs, fs;
          Gs && !(null === (ds = Xd.__PosthogExtensions__) || void 0 === ds || null === (ds = ds.integrations) || void 0 === ds ? void 0 : ds[Bs]) && this._loadScript(OE[Bs], (() => {
            var ss;
            null === (ss = Xd.__PosthogExtensions__) || void 0 === ss || null === (ss = ss.integrations) || void 0 === ss || null === (ss = ss[Bs]) || void 0 === ss || ss.start(this._instance)
          })), !Gs && (null === (xs = Xd.__PosthogExtensions__) || void 0 === xs || null === (xs = xs.integrations) || void 0 === xs ? void 0 : xs[Bs]) && (null === (fs = Xd.__PosthogExtensions__) || void 0 === fs || null === (fs = fs.integrations) || void 0 === fs || null === (fs = fs[Bs]) || void 0 === fs || fs.stop())
        }
      }
    };
    const uE = "autocapture",
      gE = "featureFlags",
      eE = "logs",
      RE = "surveys";
    var SE = class {
        constructor(ss) {
          this._instance = ss
        }
        initialize() {}
        get(ss) {
          const ds = this._instance.persistence;
          if ("string" == typeof ss) return null == ds ? void 0 : ds.get_property(ss);
          const xs = {};
          for (const fs of ss) {
            const ss = null == ds ? void 0 : ds.get_property(fs);
            Sd(ss) || (xs[fs] = ss)
          }
          return xs
        }
        set(ss, ds) {
          var xs;
          null === (xs = this._instance.persistence) || void 0 === xs || xs.register("string" == typeof ss ? {
            [ss]: ds
          } : ss)
        }
        remove(ss) {
          var ds;
          null === (ds = this._instance.persistence) || void 0 === ds || ds.unregister(ss)
        }
      },
      bE = class {
        constructor(ss) {
          this.instance = ss, this._logger = oB, this.kv = new SE(ss), this.onEvent = ss => ZX(this.instance._addCaptureHook(((ds, xs) => {
            if (xs) try {
              ss({
                event: ds,
                properties: xs.properties
              })
            } catch (ss) {
              this._logger.error("Browser extension event listener failed", ss)
            }
          }))), this.onRemoteConfig = ss => {
            const ds = ds => {
                try {
                  ss(ds)
                } catch (ss) {
                  this._logger.error("Browser extension remote config listener failed", ss)
                }
              },
              xs = this.instance._internalEventEmitter.on("extensionsRemoteConfig", ds);
            return this.instance._lastRemoteConfig && ds(this.instance._lastRemoteConfig), ZX(xs)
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
          const ss = this.instance.get_property(Ss);
          return "string" == typeof ss ? ss : void 0
        }
        get library() {
          return {
            name: Gs.LIB_NAME,
            version: Gs.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var ss, ds;
          return null !== (ss = null === (ds = this.instance.persistence) || void 0 === ds ? void 0 : ds.get_initial_props()) && void 0 !== ss ? ss : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var ss, ds, xs, fs, Bs;
            const Gs = null === (ss = this.instance.sessionManager) || void 0 === ss ? void 0 : ss.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (ds = null == Gs ? void 0 : Gs.sessionId) && void 0 !== ds ? ds : "",
              windowId: null !== (xs = null == Gs ? void 0 : Gs.windowId) && void 0 !== xs ? xs : "",
              sessionStartTimestamp: null !== (fs = null == Gs ? void 0 : Gs.sessionStartTimestamp) && void 0 !== fs ? fs : 0,
              lastActivityTimestamp: null !== (Bs = null == Gs ? void 0 : Gs.lastActivityTimestamp) && void 0 !== Bs ? Bs : 0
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
          return gd(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(ss) {
          let ds;
          switch (ss) {
            case gE:
            case "featureFlagsCommon":
              ds = this.instance.featureFlags;
              break;
            case eE:
              ds = this.instance.logs;
              break;
            case RE:
              ds = this.instance.surveys;
              break;
            case uE:
              ds = this.instance.autocapture
          }
          return ds
        }
        capture(ss, ds, xs) {
          xs ? this.instance.capture(ss, ds, {
            timestamp: xs.timestamp,
            uuid: xs.uuid,
            $set: xs.set,
            $set_once: xs.setOnce
          }) : this.instance.capture(ss, ds)
        }
        registerDynamicEventProperties(ss) {
          return ZX(this.instance._registerExtensionEventProperties(ss))
        }
        sendRequest(ss) {
          var ds = this;
          return Pd((function*(ss) {
            let xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var fs;
            const Bs = null !== (fs = xs.target) && void 0 !== fs ? fs : "api",
              Gs = ds.instance.requestRouter.endpointFor(Bs, ss),
              Ys = "api" === Bs && "/i/v1/logs" === ss,
              Xs = {
                method: xs.method,
                url: xs.query ? Wr(Gs, xs.query) : Gs,
                data: xs.body,
                headers: xs.headers,
                timeout: xs.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: xs.transport,
                compression: xs.compression,
                compressionFallback: "flags" === xs.target && "best-available" === xs.compression ? Ed.Base64 : void 0,
                timestampMode: xs.sentAt
              };
            return Ys && (Xs.batchKey = "logs"), "sendBeacon" === xs.transport ? (ds.instance._send_request(Xs), {
              statusCode: 202
            }) : new Promise((ss => {
              Xs.callback = ss, ds.instance._send_request(Xs)
            }))
          })).apply(this, arguments)
        }
      };
    const WE = {};
    let cE = 0;
    const HE = () => {},
      vE = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      UE = "Surveys module not available",
      TE = "sanitize_properties is deprecated. Use before_send instead",
      yE = "Invalid value for property_denylist config: ",
      ZE = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      CE = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      AE = ss => "$" === ss.charAt(0) && !Kd(CE, ss),
      zE = /^[A-Za-z0-9_-]{1,400}$/,
      aE = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      lE = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      oE = ["token", "distinct_id", Wj],
      mE = "posthog",
      IE = ss => {
        const ds = {};
        return ss && "unset" !== ss ? ("2025-11-30" > ss || (ds.strictMinimumDuration = !0), "2026-05-30" > ss || (ds.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > ss || (ds.streamNetworkBody = !0), "2026-08-30" > ss || (ds.captureJsonLd = !0), ds) : ds
      },
      QE = ss => {
        var ds;
        return gf({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: DB(null == jd ? void 0 : jd.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: HE,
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
          debug: dd && bd(null == dd ? void 0 : dd.search) && -1 !== dd.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == hj || null === (ds = hj.location) || void 0 === ds ? void 0 : ds.protocol),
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
            oB.error("Bad HTTP status: " + ss.statusCode + " " + ss.text)
          },
          get_device_id: ss => ss,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: Qj,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: HE
        }, (ss => ({
          rageclick: ss && ss >= "2026-05-30" ? {
            content_ignorelist: tG,
            ignore_text_selection: !0
          } : !ss || "2025-11-30" > ss || {
            content_ignorelist: !0
          },
          capture_pageview: !ss || "2025-05-24" > ss || "history_change",
          session_recording: IE(ss),
          external_scripts_inject_target: ss && ss >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: ss && ss >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: ss && ss >= "2026-05-30" ? 250 : 0,
          split_storage: !(!ss || "2026-05-30" > ss),
          detect_google_search_app: !(!ss || "2026-05-30" > ss),
          disable_capture_url_hashes: !(!ss || "2026-06-25" > ss),
          cookieWinsOnConflict: !(!ss || "unset" === ss || "2026-08-29" > ss)
        }))(ss))
      },
      kE = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      PE = ss => {
        const ds = {};
        for (const [Bs, Gs] of kE) Sd(ss[Bs]) || (ds[Gs] = ss[Bs]);
        const xs = kB({}, ds, ss),
          fs = ss.__preview_external_dependency_versioned_paths;
        return Sd(fs) || (Sd(ss.strict_script_versioning) && (xs.strict_script_versioning = !!fs), bd(fs) && Sd(ss.asset_host) && (xs.asset_host = fs)), ud(ss.property_blacklist) && (Sd(ss.property_denylist) ? xs.property_denylist = ss.property_blacklist : ud(ss.property_denylist) ? xs.property_denylist = [...ss.property_blacklist, ...ss.property_denylist] : oB.error(yE + ss.property_denylist)), xs
      };
    var nE = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(ss) {
          oB.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = ss
        }
      },
      ME = class ss {
        _removeExtension(ss) {
          if (!ss) return;
          const ds = this._extensions.indexOf(ss); - 1 !== ds && this._extensions.splice(ds, 1)
        }
        _replaceExtension(ss, ds) {
          var xs;
          return this._removeExtension(ss), this._extensions.push(ds), null === (xs = ds.initialize) || void 0 === xs || xs.call(ds), ds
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
          let ds, xs, fs;
          ss ? (ds = `persistence is set to '${this.config.persistence}'`, xs = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", fs = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (ds = "persistence is disabled (disable_persistence is true)", xs = "on every page load", fs = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${ds} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${xs}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${fs}`)
        }
        _syncCookielessIdentity() {
          const ss = this.persistence;
          if (!ss || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || ss.load(!0);
          const ds = this.get_distinct_id();
          if (!ds || "$posthog_cookieless" === ds) {
            const ds = this.config.get_device_id(YG());
            this.register({
              distinct_id: ds,
              $device_id: ds
            }), ss.set_property(Oj, mj)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var ss, ds;
          return null !== (ss = null === (ds = this.featureFlags) || void 0 === ds ? void 0 : ds.hasLoadedFlags) && void 0 !== ss && ss
        }
        get flagsEndpointWasHit() {
          var ss, ds;
          return null !== (ss = null === (ds = this.featureFlags) || void 0 === ds ? void 0 : ds.hasLoadedFlags) && void 0 !== ss && ss
        }
        constructor() {
          var ds;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new nE, this._personProcessingSetOncePropertiesSent = !1, this.version = Gs.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new tr, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = QE(), this.SentryIntegration = vY, this.sentryIntegration = ss => function(ss, ds) {
            const xs = HY(ss, ds);
            return {
              name: cY,
              processEvent: ss => xs(ss)
            }
          }(this, ss), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new Pr(this), this.pageViewManager = new UY(this), this.rateLimiter = new lX(this), this.requestRouter = new KE(this), this.consent = new HG(this), this.externalIntegrations = new pE(this);
          const xs = null !== (ds = ss.__defaultExtensionClasses) && void 0 !== ds ? ds : {};
          this.featureFlags = xs.featureFlags && new xs.featureFlags(this), this.toolbar = xs.toolbar && new xs.toolbar(this), this.surveys = xs.surveys && new xs.surveys(this), this.conversations = xs.conversations && new xs.conversations(this), this.logs = xs.logs && new xs.logs(this), this.metrics = xs.metrics && new xs.metrics(this), this.experiments = xs.experiments && new xs.experiments(this), this.exceptions = xs.exceptions && new xs.exceptions(this), this.people = {
            set: (ss, ds, xs) => {
              const fs = bd(ss) ? {
                [ss]: ds
              } : ss;
              this.setPersonProperties(fs), null == xs || xs({})
            },
            set_once: (ss, ds, xs) => {
              const fs = bd(ss) ? {
                [ss]: ds
              } : ss;
              this.setPersonProperties(void 0, fs), null == xs || xs({})
            }
          }, this.on("eventCaptured", (ss => oB.info(`send "${null==ss?void 0:ss.event}"`, ss)))
        }
        init(ds, xs, fs) {
          if (fs && fs !== mE) {
            var Bs;
            const Gs = null !== (Bs = WE[fs]) && void 0 !== Bs ? Bs : new ss;
            return Gs._init(ds, xs, fs), WE[fs] = Gs, WE[mE][fs] = Gs, Gs
          }
          return this._init(ds, xs, fs)
        }
        _init(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            xs = arguments.length > 2 ? arguments[2] : void 0;
          var fs, Bs, Ys;
          const Xs = bd(ss) ? ss.trim() : "";
          if (!Xs) return oB.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var rs;
          if (this.__loaded) return Xs !== (null === (rs = this.config) || void 0 === rs ? void 0 : rs.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${Xs}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = QE(ds.defaults), ds.debug = this._checkLocalStorageForDebug(ds.debug), this._originalUserConfig = ds, this._triggered_notifs = [], ds.person_profiles ? this._initialPersonProfilesConfig = ds.person_profiles : ds.process_person && (this._initialPersonProfilesConfig = ds.process_person);
          const Es = QE(ds.defaults),
            qs = PE(ds),
            Ns = kB({}, Es, qs, {
              name: xs,
              token: Xs
            });
          ed(Es.rageclick) && ed(qs.rageclick) && (Ns.rageclick = kB({}, Es.rageclick, qs.rageclick)), ed(Es.session_recording) && ed(qs.session_recording) && (Ns.session_recording = kB({}, Es.session_recording, qs.session_recording)), this.set_config(Ns), this.config.on_xhr_error && oB.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = ds.disable_compression ? void 0 : pX.GZipJS;
          const Ks = this._is_persistence_disabled(),
            ws = !this._inCookielessMode();
          if (this.persistence = new OX(this.config, Ks, !0, ws), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new OX(gf(gf({}, this.config), {}, {
              persistence: "sessionStorage"
            }), Ks, !1, ws), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !Ks && cG._is_supported()) {
            const ss = cG._parse(this._sessionRegisteredPropertiesStorageKey);
            ud(ss) && ss.forEach((ss => {
              bd(ss) && this._sessionRegisteredPropKeys.add(ss)
            }))
          } else cG._remove(this._sessionRegisteredPropertiesStorageKey);
          const Ls = gf({}, this.persistence.props),
            Vs = gf({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new Ir(((ss, ds) => this._send_retriable_request(ss, ds)), this.config.request_queue_config), this._retryQueue = new kr(this), this.__request_queue = [];
          const Fs = this._inCookielessMode();
          Fs || (this.sessionManager = new sE(this), this.sessionPropsManager = new Mr(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((ss, ds, xs) => {
            ((null == xs ? void 0 : xs.activityTimeout) || (null == xs ? void 0 : xs.sessionPastMaximumLength) || (null == xs ? void 0 : xs.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (oB.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(Fs)
          }), 0)) : (oB.info("Initializing extensions synchronously"), this._initExtensions(Fs)), Gs.DEBUG = Gs.DEBUG || this.config.debug, Gs.DEBUG && oB.info("Starting in debug mode", {
            this: this,
            config: ds,
            thisC: gf({}, this.config),
            p: Ls,
            s: Vs
          }), this.config.identity_distinct_id && !(null === (fs = ds.bootstrap) || void 0 === fs ? void 0 : fs.distinctID) && (ds.bootstrap = gf(gf({}, ds.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const is = null === (Bs = ds.bootstrap) || void 0 === Bs ? void 0 : Bs.distinctID;
          if (this._hasStableInitialDistinctId = !!is && !Wd(is), null === (Ys = ds.bootstrap) || void 0 === Ys ? void 0 : Ys.distinctID) {
            const ss = ds.bootstrap.distinctID,
              xs = this.get_distinct_id(),
              fs = this.persistence.get_property(Oj);
            if (ds.bootstrap.isIdentifiedID && null != xs && xs !== ss && "anonymous" === fs) this.identify(ss);
            else if (ds.bootstrap.isIdentifiedID && null != xs && xs !== ss && "identified" === fs) oB.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const xs = this.config.get_device_id(YG()),
                fs = ds.bootstrap.isIdentifiedID ? xs : ss;
              this.persistence.set_property(Oj, ds.bootstrap.isIdentifiedID ? Ij : mj), this.register({
                distinct_id: ss,
                $device_id: fs
              })
            }
          }
          if (Fs) this.register_once({
            distinct_id: bj,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const ss = this.config.get_device_id(YG());
            this.register_once({
              distinct_id: ss,
              $device_id: ss
            }, ""), this.persistence.set_property(Oj, mj)
          }
          return sG(hj, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), sG(hj, "pageshow", (() => {
            var ss;
            this._isPageUnloading = !1, this._isShutdown || null === (ss = this._retryQueue) || void 0 === ss || ss.resume()
          })), ds.segment ? WY(this, (() => this._loaded())) : this._loaded(), gd(this.config._onCapture) && this.config._onCapture !== HE && (oB.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (ss => this.config._onCapture(ss.event, ss)))), this.config.ip && oB.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return dE.apply(this, arguments)
          }().then((ss => {
            ss && this.register({
              [bs]: ss
            })
          })).catch(HE), this
        }
        _isSharedExtension(ss) {
          const ds = ss;
          return bd(ds.name) && gd(ds.setup)
        }
        _enrollExtension(ss, ds) {
          var xs = this;
          this._isSharedExtension(ss) ? ds.push(Pd((function*() {
            try {
              yield ss.setup(xs._getBrowserClientAdapter())
            } catch (xs) {
              oB.error(`Failed to set up extension "${ss.name}"`, xs);
              try {
                var ds;
                yield null === (ds = ss.dispose) || void 0 === ds ? void 0 : ds.call(ss)
              } catch (ds) {
                oB.error(`Failed to dispose extension "${ss.name}"`, ds)
              }
            }
          }))) : this._extensions.push(ss)
        }
        _enrollFeatureFlags() {
          var ds, xs, fs, Bs = this;
          const Gs = null !== (ds = null === (xs = this.config.__extensionClasses) || void 0 === xs ? void 0 : xs.featureFlags) && void 0 !== ds ? ds : null === (fs = ss.__defaultExtensionClasses) || void 0 === fs ? void 0 : fs.featureFlags;
          var Ys, Xs, rs;
          if (Gs)
            if (this.featureFlags && this.featureFlags instanceof Gs || (null === (Ys = this._featureFlagsReloadingUnsubscribe) || void 0 === Ys || Ys.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new Gs(this)), gd(this.featureFlags.onReloading) && gd(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const ss = this.featureFlags;
                Pd((function*() {
                  try {
                    yield ss.setup(Bs._getBrowserClientAdapter())
                  } catch (ds) {
                    oB.error("Failed to set up feature flags", ds);
                    const fs = Bs._featureFlagsReloadingUnsubscribe;
                    Bs._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == fs || fs()
                    } catch (ss) {
                      oB.error("Failed to unsubscribe feature flag reloading", ss)
                    }
                    try {
                      yield ss.dispose()
                    } catch (ss) {
                      oB.error("Failed to dispose feature flags", ss)
                    }
                  }
                }))()
              }
            } else null === (Xs = (rs = this.featureFlags).initialize) || void 0 === Xs || Xs.call(rs)
        }
        _initExtensions(ds) {
          const xs = performance.now(),
            fs = gf(gf({}, ss.__defaultExtensionClasses), this.config.__extensionClasses),
            Bs = [];
          var Gs, Ys, Xs, rs, Es, qs, Ns, Ks;
          fs.exceptions && this._extensions.push(this.exceptions = null !== (Gs = this.exceptions) && void 0 !== Gs ? Gs : new fs.exceptions(this)), fs.historyAutocapture && this._extensions.push(this.historyAutocapture = new fs.historyAutocapture(this)), fs.tracingHeaders && this._extensions.push(this.tracingHeaders = new fs.tracingHeaders(this)), fs.siteApps && this._extensions.push(this.siteApps = new fs.siteApps(this)), fs.sessionRecording && !ds && this._extensions.push(this.sessionRecording = new fs.sessionRecording(this)), this.config.disable_scroll_properties || Bs.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), fs.autocapture && this._enrollExtension(this.autocapture = new fs.autocapture(this), Bs), fs.surveys && this._enrollExtension(this.surveys = null !== (Ys = this.surveys) && void 0 !== Ys ? Ys : new fs.surveys(this), Bs), fs.logs && this._enrollExtension(this.logs = null !== (Xs = this.logs) && void 0 !== Xs ? Xs : new fs.logs(this), Bs), fs.metrics && this._extensions.push(this.metrics = null !== (rs = this.metrics) && void 0 !== rs ? rs : new fs.metrics(this)), fs.conversations && this._extensions.push(this.conversations = null !== (Es = this.conversations) && void 0 !== Es ? Es : new fs.conversations(this)), fs.productTours && this._extensions.push(this.productTours = new fs.productTours(this)), fs.heatmaps && this._extensions.push(this.heatmaps = new fs.heatmaps(this)), fs.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new fs.webVitalsAutocapture(this)), fs.exceptionObserver && this._extensions.push(this.exceptionObserver = new fs.exceptionObserver(this)), fs.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new fs.deadClicksAutocapture(this, RY)), fs.toolbar && this._extensions.push(this.toolbar = null !== (qs = this.toolbar) && void 0 !== qs ? qs : new fs.toolbar(this)), fs.experiments && this._extensions.push(this.experiments = null !== (Ns = this.experiments) && void 0 !== Ns ? Ns : new fs.experiments(this)), fs.webMCP && this._extensions.push(this.webMCP = null !== (Ks = this.webMCP) && void 0 !== Ks ? Ks : new fs.webMCP(this)), this._extensions.forEach((ss => {
            ss.initialize && Bs.push((() => {
              var ds;
              null === (ds = ss.initialize) || void 0 === ds || ds.call(ss)
            }))
          })), Bs.push((() => {
            if (this._pendingRemoteConfig) {
              const ss = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((ds => {
                var xs;
                return null === (xs = ds.onRemoteConfig) || void 0 === xs ? void 0 : xs.call(ds, ss)
              }))
            }
          })), this._processInitTaskQueue(Bs, xs)
        }
        _processInitTaskQueue(ss, ds) {
          for (; ss.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - ds >= 30 && ss.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(ss, ds)
            }), 0));
            const xs = ss.shift();
            if (xs) try {
              xs()
            } catch (ss) {
              oB.error("Error initializing extension:", ss)
            }
          }
          const xs = Math.round(performance.now() - ds);
          this.register_for_session({
            [cj]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [Hj]: xs
          }), this.config.__preview_deferred_init_extensions && oB.info(`PostHog extensions initialized (${xs}ms)`)
        }
        _onRemoteConfig(ss) {
          if (!jd || !jd.body) return oB.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(ss)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = ss), this._lastRemoteConfig = ss, this.compression = void 0, ss.ok) {
            var ds;
            const xs = ss.config;
            xs.supportedCompression && !this.config.disable_compression && (this.compression = Kd(xs.supportedCompression, pX.GZipJS) ? pX.GZipJS : Kd(xs.supportedCompression, pX.Base64) ? pX.Base64 : void 0), (null === (ds = xs.analytics) || void 0 === ds ? void 0 : ds.endpoint) && (this.analyticsDefaultEndpoint = xs.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : Qj
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", ss), this._extensions.forEach((ds => {
            var xs;
            return null === (xs = ds.onRemoteConfig) || void 0 === xs ? void 0 : xs.call(ds, ss)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (ss) {
            oB.critical("`loaded` function failed", ss)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == dd ? void 0 : dd.hostname)) {
            const ss = dd.hostname,
              ds = this.config.internal_or_test_user_hostname;
            ("string" == typeof ds ? ss === ds : ds.test(ss)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new mX(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var ss;
          this.is_capturing() && this.config.request_batching && (null === (ss = this._requestQueue) || void 0 === ss || ss.enable())
        }
        _dom_loaded() {
          this.is_capturing() && IB(this.__request_queue, (ss => this._send_retriable_request(ss))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var ss, ds, xs, fs, Bs, Gs;
          this._isPageUnloading = !0, null === (ss = this.surveys) || void 0 === ss || null === (ds = ss.handlePageUnload) || void 0 === ds || ds.call(ss), null === (xs = this.metrics) || void 0 === xs || xs.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(nj), null === (fs = this.logs) || void 0 === fs || fs.flushLogs("sendBeacon"), null === (Bs = this._requestQueue) || void 0 === Bs || Bs.unload(), null === (Gs = this._retryQueue) || void 0 === Gs || Gs.unload()) : this._shouldCapturePageleave() && this.capture(nj, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(ss) {
          mr(this, ss)
        }
        _send_retriable_request(ss, ds) {
          this._retryQueue ? this._retryQueue.retriableRequest(ss, ds) : this._send_request(ds ? gf(gf({}, ss), {}, {
            transport: ds
          }) : ss)
        }
        _execute_array(ss) {
          cE++;
          try {
            let ds;
            const xs = [],
              fs = [],
              Bs = [];
            IB(ss, (ss => {
              if (ss)
                if (ds = ss[0], ud(ds)) Bs.push(ss);
                else if (gd(ss)) try {
                ss.call(this)
              } catch (ds) {
                oB.error("Error executing queued PostHog call", ss, ds)
              } else ud(ss) && "alias" === ds ? xs.push(ss) : ud(ss) && -1 !== ds.indexOf("capture") && gd(this[ds]) ? Bs.push(ss) : fs.push(ss)
            }));
            const Gs = function(ss, ds) {
              IB(ss, (function(ss) {
                try {
                  if (ud(ss[0])) {
                    let xs = ds;
                    QB(ss, (function(ss) {
                      xs = xs[ss[0]].apply(xs, ss.slice(1))
                    }))
                  } else ds[ss[0]].apply(ds, ss.slice(1))
                } catch (ds) {
                  oB.error("Error executing queued PostHog call", ss, ds)
                }
              }))
            };
            Gs(xs, this), Gs(fs, this), Gs(Bs, this)
          } finally {
            cE--
          }
        }
        push(ds) {
          if (cE > 0 && ud(ds) && bd(ds[0])) {
            const xs = ss.prototype[ds[0]];
            gd(xs) && xs.apply(this, ds.slice(1))
          } else this._execute_array([ds])
        }
        get _facebookClickIdChannel() {
          return {
            property: Hs,
            persistenceKey: vs,
            cookieName: "_fbc",
            pattern: aE,
            register: (ss, ds) => {
              var xs;
              return null === (xs = this.persistence) || void 0 === xs ? void 0 : xs.register({
                [vs]: {
                  value: ss,
                  delivered: ds
                }
              })
            },
            unregister: () => {
              var ss;
              return null === (ss = this.persistence) || void 0 === ss ? void 0 : ss.unregister(vs)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: Us,
            persistenceKey: Ts,
            cookieName: "_fbp",
            pattern: lE,
            register: (ss, ds) => {
              var xs;
              return null === (xs = this.persistence) || void 0 === xs ? void 0 : xs.register({
                [Ts]: {
                  value: ss,
                  delivered: ds
                }
              })
            },
            unregister: () => {
              var ss;
              return null === (ss = this.persistence) || void 0 === ss ? void 0 : ss.unregister(Ts)
            }
          }
        }
        _getPersistedMetaIdentifier(ss) {
          var ds;
          const xs = null === (ds = this.persistence) || void 0 === ds ? void 0 : ds.get_property(ss.persistenceKey);
          return bd(xs) && ss.pattern.test(xs) ? {
            value: xs,
            delivered: !1
          } : ed(xs) && bd(xs.value) && ss.pattern.test(xs.value) ? {
            value: xs.value,
            delivered: !0 === xs.delivered
          } : void 0
        }
        _storeMetaIdentifier(ss, ds, xs) {
          return ds === (null == xs ? void 0 : xs.value) ? {
            value: ds,
            pending: !xs.delivered
          } : (ss.register(ds, !1), {
            value: ds,
            pending: !0
          })
        }
        _readMetaCookie(ss) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const ds = dG(ss.cookieName);
          return bd(ds) && ss.pattern.test(ds) ? ds : void 0
        }
        _updateFacebookClickId(ss, ds, xs, fs) {
          if (!this.persistence) return;
          const Bs = this._facebookClickIdChannel;
          this.persistence.refreshKey(Bs.persistenceKey);
          const Gs = this._getPersistedMetaIdentifier(Bs);
          if (fs) return void Bs.unregister();
          if (xs) return bd(ds) && aE.test(ds) ? this._storeMetaIdentifier(Bs, ds, Gs) : void Bs.unregister();
          const Ys = bd(ss) && zE.test(ss) ? ss : void 0,
            Xs = this._readMetaCookie(Bs);
          return Xs && ((ss, ds, xs) => {
            const fs = ss.split(".");
            if (ds) return fs[3] === ds;
            if (!xs) return !0;
            const Bs = xs.value.split(".");
            return fs[3] === Bs[3] || Number(fs[2]) > Number(Bs[2])
          })(Xs, Ys, Gs) ? this._storeMetaIdentifier(Bs, Xs, Gs) : Ys ? (null == Gs ? void 0 : Gs.value.split(".")[3]) === Ys ? {
            value: Gs.value,
            pending: !Gs.delivered
          } : this._storeMetaIdentifier(Bs, `fb.1.${Date.now()}.${Ys}`, Gs) : Gs ? {
            value: Gs.value,
            pending: !Gs.delivered
          } : void 0
        }
        _updateFacebookBrowserId(ss, ds, xs) {
          if (!this.persistence) return;
          const fs = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(fs.persistenceKey);
          const Bs = this._getPersistedMetaIdentifier(fs);
          if (xs) return void fs.unregister();
          if (ds) return bd(ss) && lE.test(ss) ? this._storeMetaIdentifier(fs, ss, Bs) : void fs.unregister();
          const Gs = this._readMetaCookie(fs);
          return Gs ? this._storeMetaIdentifier(fs, Gs, Bs) : Bs ? {
            value: Bs.value,
            pending: !Bs.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(ss, ds) {
          if (!this.persistence) return;
          this.persistence.refreshKey(ss.persistenceKey);
          const xs = this._getPersistedMetaIdentifier(ss);
          (null == xs ? void 0 : xs.value) !== ds || xs.delivered || ss.register(ds, !0)
        }
        capture(ss, ds, xs) {
          var fs, Bs;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void oB.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (Sd(ss) || !bd(ss)) return void oB.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === ss && this._inCookielessMode()) return;
          const Gs = !this.config.opt_out_useragent_filter && this._is_bot();
          if (Gs && !this.config.__preview_capture_bot_pageviews) return;
          const Ys = (null == xs ? void 0 : xs.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == Ys ? void 0 : Ys.isRateLimited) return void oB.critical("This capture call is ignored due to client rate limiting.");
          let Xs;
          (null == ds ? void 0 : ds.$current_url) && !bd(null == ds ? void 0 : ds.$current_url) && (oB.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == ds || delete ds.$current_url), "$exception" !== ss || (null == xs ? void 0 : xs._originatedFromCaptureException) || oB.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (Xs = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const rs = new Date,
            Es = (null == xs ? void 0 : xs.timestamp) || rs,
            qs = qf(null == xs ? void 0 : xs.uuid, YG);
          let Ns = {
            uuid: qs,
            event: ss,
            properties: this.calculateEventProperties(ss, ds || {}, Es, qs)
          };
          "$pageview" === ss && this.config.__preview_capture_bot_pageviews && Gs && (Ns.event = "$bot_pageview", Ns.properties.$browser_type = "bot"), Ys && (Ns.properties.$lib_rate_limit_remaining_tokens = Ys.remainingTokens);
          const Ks = "$feature_flag_called" === ss && !1 === Ns.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == xs ? void 0 : xs.$set) && !Ks && (Ns.$set = null == xs ? void 0 : xs.$set);
          const ws = ed(null == ds ? void 0 : ds.$set) ? ds.$set : void 0,
            Ls = ud(null == ds ? void 0 : ds.$unset) ? ds.$unset : [],
            Vs = (null == xs ? void 0 : xs.$unset) || [],
            Fs = ss => {
              var ds;
              const fs = !!(null == xs ? void 0 : xs.$set) && ss in xs.$set;
              return {
                hasProvided: fs || !!ws && ss in ws,
                provided: fs ? null == xs || null === (ds = xs.$set) || void 0 === ds ? void 0 : ds[ss] : null == ws ? void 0 : ws[ss],
                unset: -1 !== Ls.indexOf(ss) || -1 !== Vs.indexOf(ss)
              }
            },
            is = Fs(Hs),
            Os = Fs(Us),
            ps = [{
              channel: this._facebookClickIdChannel,
              hasProvided: is.hasProvided,
              update: this._updateFacebookClickId(null == Xs ? void 0 : Xs.fbclid, is.provided, is.hasProvided, is.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: Os.hasProvided,
              update: this._updateFacebookBrowserId(Os.provided, Os.hasProvided, Os.unset)
            }];
          for (const {
              channel: Hs,
              hasProvided: Us,
              update: Ts
            }
            of ps) Ts && !0 === Ns.properties.$process_person_profile && Ts.pending && !Us && !Ks && (Ns.$set = gf({
            [Hs.property]: Ts.value
          }, Ns.$set));
          const us = null == xs ? void 0 : xs.$unset;
          us && (Ns.$unset = us);
          const gs = Ks ? void 0 : this._calculate_set_once_properties(null == xs ? void 0 : xs.$set_once, ss !== tj, ss === Mj);
          if (gs && (Ns.$set_once = gs), (null == xs ? void 0 : xs._noTruncate) || (es = this.config.properties_string_max_length, Ns = function(ss, ds) {
              const xs = new Set;
              return function ss(fs, Bs) {
                if (fs !== Object(fs)) return ds ? ds(fs) : fs;
                if (xs.has(fs)) return;
                let Gs;
                if (xs.add(fs), ud(fs)) Gs = [], IB(fs, (ds => {
                  Gs.push(ss(ds))
                }));
                else {
                  const ds = {};
                  QB(zd(fs) ? tB(fs) : fs, ((fs, Bs) => {
                    xs.has(fs) || (ds[Bs] = ss(fs, Bs))
                  })), Gs = ds
                }
                return Gs
              }(ss)
            }(Ns, (ss => bd(ss) ? ss.slice(0, es) : ss))), Ns.timestamp = Es, Sd(null == xs ? void 0 : xs.timestamp) || (Ns.properties.$event_time_override_provided = !0, Ns.properties.$event_time_override_system_time = rs), Ks && (Ns.properties = function(ss) {
              let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const xs = {},
                fs = ds => {
                  void 0 !== ss[ds] && (xs[ds] = ss[ds])
                };
              return pJ.forEach(fs), ds.forEach(fs), xs
            }(Ns.properties, oE)), ss === WX || ss === cX) {
            const xs = null == ds ? void 0 : ds[HX],
              fs = null == ds ? void 0 : ds[vX];
            LE({
              id: xs,
              current_iteration: fs
            }), Ns.$set = gf(gf({}, Ns.$set), {}, {
              [xE({
                id: xs,
                current_iteration: fs
              }, ss === cX ? "responded" : "dismissed")]: !0
            })
          } else ss === bX && (Ns.$set = gf(gf({}, Ns.$set), {}, {
            [UX]: (new Date).toISOString()
          }));
          var es;
          if (ss === CX) {
            const ss = null == ds ? void 0 : ds[zX];
            ss && (Ns.$set = gf(gf({}, Ns.$set), {}, {
              [`${AX}/${ss}`]: (new Date).toISOString()
            }))
          }
          const Rs = gf(gf({}, Ns.properties.$set), Ns.$set);
          if (Rd(Rs) || this.setPersonPropertiesForFlags(Rs), !Hd(this.config.before_send)) {
            const ss = this._runBeforeSend(Ns);
            if (!ss) return;
            Ns = ss, Ns.uuid = qf(Ns.uuid, YG)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && AE(ss) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const Ss = ps.filter((ss => {
            let {
              channel: ds,
              update: xs
            } = ss;
            var fs, Bs, Gs;
            const Ys = null !== (fs = null === (Bs = Ns.$set) || void 0 === Bs ? void 0 : Bs[ds.property]) && void 0 !== fs ? fs : ed(null === (Gs = Ns.properties) || void 0 === Gs ? void 0 : Gs.$set) ? Ns.properties.$set[ds.property] : void 0;
            return (null == xs ? void 0 : xs.pending) && Ys === xs.value
          }));
          this._internalEventEmitter.emit("eventCaptured", Ns);
          const bs = null !== (fs = null == xs ? void 0 : xs._url) && void 0 !== fs ? fs : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            Ws = "recordings" === (null == xs ? void 0 : xs._batchKey) || /\/s\/(?:\?|$)/.test(bs),
            cs = gf(gf(gf({
              method: "POST",
              url: bs,
              data: Ns,
              compression: "best-available",
              preferSyncCompression: null == xs ? void 0 : xs.send_instantly,
              timestampMode: Ws ? "body" : "capture-body",
              batchKey: null == xs ? void 0 : xs._batchKey
            }, Ws && (null === (Bs = Ns.properties) || void 0 === Bs ? void 0 : Bs.$session_id) ? {
              batchGroup: Ns.properties.$session_id + (Ns.properties.$window_id ? `-${Ns.properties.$window_id}` : "")
            } : {}), (null == xs ? void 0 : xs.transport) ? {
              transport: xs.transport
            } : {}), Ss.length ? {
              fireCallbackOnDrop: !0,
              callback: ss => {
                if (ss.statusCode >= 200 && 300 > ss.statusCode)
                  for (const {
                      channel: ds,
                      update: xs
                    }
                    of Ss) this._markMetaIdentifierDelivered(ds, xs.value)
              }
            } : {});
          if (!this.config.request_batching || xs && !(null == xs ? void 0 : xs._batchKey) || (null == xs ? void 0 : xs.send_instantly)) {
            var vs;
            let ss;
            !cs.transport && !cs.callback && Rd(null !== (vs = this.config.request_headers) && void 0 !== vs ? vs : {}) && this._isPageUnloading && (ss = "sendBeacon"), this._send_retriable_request(cs, ss)
          } else this._requestQueue.enqueue(cs);
          return Ns
        }
        _addCaptureHook(ss) {
          return this.on("eventCaptured", (ds => ss(ds.event, ds)))
        }
        getExtension(ss) {
          var ds;
          return null === (ds = this._browserClientAdapter) || void 0 === ds ? void 0 : ds.getExtension(ss)
        }
        _getBrowserClientAdapter() {
          var ss;
          return null !== (ss = this._browserClientAdapter) && void 0 !== ss ? ss : this._browserClientAdapter = new bE(this)
        }
        _registerExtensionEventProperties(ss) {
          this._extensionEventPropertyProducers.push(ss);
          let ds = !0;
          return () => {
            if (!ds) return;
            ds = !1;
            const xs = this._extensionEventPropertyProducers.indexOf(ss); - 1 !== xs && this._extensionEventPropertyProducers.splice(xs, 1)
          }
        }
        _processCookieIdentityChange() {
          let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var ds, xs, fs;
          return !!(null === (ds = this.persistence) || void 0 === ds ? void 0 : ds.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (fs = this.sessionPersistence) || void 0 === fs || fs.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (xs = this.featureFlags) || void 0 === xs || xs.reset(), ss && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(ss, ds, xs, fs, Gs) {
          if (xs = xs || new Date, !this.persistence || !this.sessionPersistence) return ds;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const Ys = Gs ? void 0 : this.persistence.remove_event_timer(ss);
          let Xs = gf({}, ds);
          if (Xs.token = this.config.token, Xs.$config_defaults = this.config.defaults, this._inCookielessMode() && (Xs[Wj] = !0), "$snapshot" === ss) {
            const ss = gf(gf({}, this.persistence.properties()), this.sessionPersistence.properties());
            return Xs.distinct_id = ss.distinct_id, (!bd(Xs.distinct_id) && !vd(Xs.distinct_id) || Wd(Xs.distinct_id)) && oB.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), Xs
          }
          const rs = function(ss, ds, xs) {
            let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var Gs, Ys, Xs, rs;
            if (!Gd) return {};
            const Es = ss ? [...PY, ...ds || []] : [],
              [qs, Ns] = sf(Gd),
              [Ks, ws] = function(ss) {
                for (let ds = 0; ff.length > ds; ds++) {
                  const [xs, fs, Bs] = ff[ds], Gs = ss.match(xs);
                  if (Gs) {
                    const ds = Bs && ss.match(Bs) || Gs;
                    return [fs, (null == ds ? void 0 : ds[1]) || ""]
                  }
                }
                return ["", ""]
              }(Gd),
              Ls = function() {
                const ss = "u" > typeof navigator ? navigator : void 0;
                return (null == ss ? void 0 : ss.brave) ? {
                  brave: !0
                } : {}
              }(),
              Vs = {};
            Sd(xs) || (Vs.detectGoogleSearchApp = xs);
            const Fs = {},
              is = null === (Gs = navigator) || void 0 === Gs || null === (Gs = Gs.userAgentData) || void 0 === Gs ? void 0 : Gs.platform,
              Os = null === (Ys = navigator) || void 0 === Ys ? void 0 : Ys.maxTouchPoints,
              ps = null == hj || null === (Xs = hj.screen) || void 0 === Xs ? void 0 : Xs.width,
              us = null == hj || null === (rs = hj.screen) || void 0 === rs ? void 0 : rs.height,
              gs = null == hj ? void 0 : hj.devicePixelRatio;
            Sd(is) || (Fs.userAgentDataPlatform = is), Sd(Os) || (Fs.maxTouchPoints = Os), Sd(ps) || (Fs.screenWidth = ps), Sd(us) || (Fs.screenHeight = us), Sd(gs) || (Fs.devicePixelRatio = gs);
            const es = kB(MB({
              $os: qs,
              $os_version: Ns,
              $browser: Mx(Gd, navigator.vendor, Ls, Vs),
              $webview_app: Ks,
              $webview_app_version: ws,
              $device: jf(Gd),
              $device_type: df(Gd, Fs),
              $timezone: AY(),
              $timezone_offset: GX()
            }), {
              $current_url: QY(fs ? Kf(null == dd ? void 0 : dd.href) : null == dd ? void 0 : dd.href, Es, MY),
              $host: null == dd ? void 0 : dd.host,
              $pathname: null == dd ? void 0 : dd.pathname,
              $raw_user_agent: Gd.length > 1e3 ? Gd.substring(0, 997) + "..." : Gd,
              $browser_version: hx(Gd, navigator.vendor, Ls, Vs),
              $browser_language: jX(),
              $browser_language_prefix: dX(),
              $screen_height: null == hj ? void 0 : hj.screen.height,
              $screen_width: null == hj ? void 0 : hj.screen.width,
              $viewport_height: null == hj ? void 0 : hj.innerHeight,
              $viewport_width: null == hj ? void 0 : hj.innerWidth,
              $lib: Bs.LIB_NAME,
              $lib_version: Bs.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return Bs.SDK_DIST_CHANNEL && (es.$sdk_dist_channel = Bs.SDK_DIST_CHANNEL), es
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: ss,
              windowId: ds
            } = this.sessionManager.checkAndGetSessionAndWindowId(Gs, xs.getTime(), !0);
            Xs.$session_id = ss, Xs.$window_id = ds
          }
          this.sessionPropsManager && kB(Xs, this.sessionPropsManager.getSessionProps());
          try {
            var Es;
            if (this.sessionRecording) {
              const ds = this.sessionRecording.sdkDebugProperties,
                xs = !this._replayDebugPropertiesPaused && AE(ss);
              for (const ss in ds)(xs || Kd(ZE, ss)) && (Xs[ss] = ds[ss])
            }
            Xs.$sdk_debug_retry_queue_size = null === (Es = this._retryQueue) || void 0 === Es ? void 0 : Es.length
          } catch (ss) {
            Xs.$sdk_debug_error_capturing_properties = String(ss)
          }
          let qs;
          if (this.requestRouter.region === rE && (Xs.$lib_custom_api_host = this.config.api_host), qs = "$pageview" !== ss || Gs ? "$pageleave" !== ss || Gs ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(xs) : this.pageViewManager.doPageView(xs, fs), Xs = kB(Xs, qs), "$pageview" === ss && jd && (Xs.title = jd.title), !Sd(Ys)) {
            const ss = xs.getTime() - Ys;
            Xs.$duration = parseFloat((ss / 1e3).toFixed(3))
          }
          Gd && this.config.opt_out_useragent_filter && (Xs.$browser_type = this._is_bot() ? "bot" : "browser");
          const Ns = this.persistence.properties(),
            Ks = this.sessionPersistence.properties(),
            ws = Xs.$groups,
            Ls = Ns.$groups;
          ed(ws) && !Rd(ws) && (Xs.$groups = gf(gf({}, ed(Ls) ? Ls : {}), ws)), QB(["$referrer", "$referring_domain"], (ss => {
            ss in Ns && delete Ks[ss]
          }));
          const Vs = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const Bs of this._extensionEventPropertyProducers.slice()) try {
              kB(Vs, Bs())
            } catch (ss) {
              oB.error("Failed to produce browser extension event properties", ss)
            }
          Xs = kB({}, rs, Ns, Ks, gf(gf({}, Vs), Xs)), Xs.$is_identified = this._isIdentified(), ud(this.config.property_denylist) ? QB(this.config.property_denylist, (function(ss) {
            delete Xs[ss]
          })) : oB.error(yE + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const Fs = this.config.sanitize_properties;
          Fs && (oB.error(TE), Xs = Fs(Xs, ss));
          const is = this._hasPersonProcessing();
          return Xs.$process_person_profile = is, is && !Gs && this._requirePersonProcessing("_calculate_event_properties"), Xs
        }
        _calculate_set_once_properties(ss) {
          let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var fs;
          if (!this.persistence || !this._hasPersonProcessing()) return ss;
          if (this._personProcessingSetOncePropertiesSent && !xs) return ss;
          const Bs = this.persistence.get_initial_props(),
            Gs = null === (fs = this.sessionPropsManager) || void 0 === fs ? void 0 : fs.getSetOnceProps();
          let Ys = kB({}, Bs, Gs || {}, ss || {});
          const Xs = this.config.sanitize_properties;
          return Xs && (oB.error(TE), Ys = Xs(Ys, "$set_once")), ds && (this._personProcessingSetOncePropertiesSent = !0), Rd(Ys) ? void 0 : Ys
        }
        register(ss, ds) {
          var xs;
          null === (xs = this.persistence) || void 0 === xs || xs.register(ss, ds)
        }
        register_once(ss, ds, xs) {
          var fs;
          null === (fs = this.persistence) || void 0 === fs || fs.register_once(ss, ds, xs)
        }
        register_for_session(ss) {
          var ds, xs;
          null === (ds = this.persistence) || void 0 === ds || ds.syncCookieProperties(), this._processCookieIdentityChange(), null === (xs = this.sessionPersistence) || void 0 === xs || xs.register(ss), Object.keys(ss).forEach((ss => this._sessionRegisteredPropKeys.add(ss))), this._persistSessionRegisteredPropKeys()
        }
        unregister(ss) {
          var ds;
          null === (ds = this.persistence) || void 0 === ds || ds.unregister(ss)
        }
        unregister_for_session(ss) {
          var ds;
          null === (ds = this.sessionPersistence) || void 0 === ds || ds.unregister(ss), this._sessionRegisteredPropKeys.delete(ss), this._persistSessionRegisteredPropKeys()
        }
        _register_single(ss, ds) {
          this.register({
            [ss]: ds
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((ss => {
            var ds;
            null === (ds = this.sessionPersistence) || void 0 === ds || ds.unregister(ss)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var ss;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (ss = this.sessionPersistence) || void 0 === ss ? void 0 : ss._disabled) || !cG._is_supported()) return void cG._remove(this._sessionRegisteredPropertiesStorageKey);
          const ds = [];
          this._sessionRegisteredPropKeys.forEach((ss => ds.push(ss))), ds.length > 0 ? cG._set(this._sessionRegisteredPropertiesStorageKey, ds) : cG._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(ss, ds) {
          var xs;
          return null === (xs = this.featureFlags) || void 0 === xs ? void 0 : xs.getFeatureFlag(ss, ds)
        }
        getFeatureFlagPayload(ss) {
          var ds;
          return null === (ds = this.featureFlags) || void 0 === ds ? void 0 : ds.getFeatureFlagPayload(ss)
        }
        getFeatureFlagResult(ss, ds) {
          var xs;
          return null === (xs = this.featureFlags) || void 0 === xs ? void 0 : xs.getFeatureFlagResult(ss, ds)
        }
        getAllFeatureFlags() {
          var ss, ds;
          return null !== (ss = null === (ds = this.featureFlags) || void 0 === ds ? void 0 : ds.getAllFeatureFlags()) && void 0 !== ss ? ss : []
        }
        isFeatureEnabled(ss, ds) {
          var xs, fs;
          return null !== (xs = null === (fs = this.featureFlags) || void 0 === fs ? void 0 : fs.isFeatureEnabled(ss, ds)) && void 0 !== xs ? xs : null == ds ? void 0 : ds.defaultValue
        }
        reloadFeatureFlags() {
          var ss;
          null === (ss = this.featureFlags) || void 0 === ss || ss.reloadFeatureFlags()
        }
        updateFlags(ss, ds, xs) {
          var fs;
          null === (fs = this.featureFlags) || void 0 === fs || fs.updateFlags(ss, ds, xs)
        }
        updateEarlyAccessFeatureEnrollment(ss, ds, xs) {
          var fs;
          null === (fs = this.featureFlags) || void 0 === fs || fs.updateEarlyAccessFeatureEnrollment(ss, ds, xs)
        }
        getEarlyAccessFeatures(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            xs = arguments.length > 2 ? arguments[2] : void 0;
          var fs;
          return null === (fs = this.featureFlags) || void 0 === fs ? void 0 : fs.getEarlyAccessFeatures(ss, ds, xs)
        }
        on(ss, ds) {
          return this._internalEventEmitter.on(ss, ds)
        }
        onFeatureFlags(ss) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(ss) : (ss([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(ss) {
          return this.surveys ? this.surveys.onSurveysLoaded(ss) : (ss([], {
            isLoaded: !1,
            error: UE
          }), () => {})
        }
        onSessionId(ss) {
          var ds, xs;
          return null !== (ds = null === (xs = this.sessionManager) || void 0 === xs ? void 0 : xs.onSessionId(ss)) && void 0 !== ds ? ds : () => {}
        }
        getSurveys(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(ss, ds) : ss([], {
            isLoaded: !1,
            error: UE
          })
        }
        getActiveMatchingSurveys(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(ss, ds) : ss([], {
            isLoaded: !1,
            error: UE
          })
        }
        onActiveMatchingSurveysChanged(ss) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(ss) : (ss([], {
            isLoaded: !1,
            error: UE
          }), () => {})
        }
        renderSurvey(ss, ds) {
          var xs;
          null === (xs = this.surveys) || void 0 === xs || xs.renderSurvey(ss, ds)
        }
        displaySurvey(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FE;
          var xs;
          null === (xs = this.surveys) || void 0 === xs || xs.displaySurvey(ss, ds)
        }
        cancelPendingSurvey(ss) {
          var ds;
          null === (ds = this.surveys) || void 0 === ds || ds.cancelPendingSurvey(ss)
        }
        canRenderSurvey(ss) {
          var ds, xs;
          return null !== (ds = null === (xs = this.surveys) || void 0 === xs ? void 0 : xs.canRenderSurvey(ss)) && void 0 !== ds ? ds : {
            visible: !1,
            disabledReason: UE
          }
        }
        canRenderSurveyAsync(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var xs, fs;
          return null !== (xs = null === (fs = this.surveys) || void 0 === fs ? void 0 : fs.canRenderSurveyAsync(ss, ds)) && void 0 !== xs ? xs : Promise.resolve({
            visible: !1,
            disabledReason: UE
          })
        }
        _validateIdentifyId(ss) {
          return !ss || Wd(ss) ? (oB.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === ss ? (oB.critical(`The string "${ss}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(ss.toLowerCase()) && !["undefined", "null"].includes(ss.toLowerCase()) || (oB.critical(`The string "${ss}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(ss, ds, xs) {
          if (!this.__loaded || !this.persistence) return oB.uninitializedWarning("posthog.identify");
          if (vd(ss) && (ss = ss.toString(), oB.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(ss)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const fs = this.get_distinct_id(),
            Bs = this.persistence.syncCookieProperties() && this.get_distinct_id() !== fs,
            Gs = this._processCookieIdentityChange(!1),
            Ys = this.persistence._beginCookieSyncSuppression();
          let Xs = !1;
          try {
            const fs = this.get_distinct_id();
            this.register({
              $user_id: ss
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: fs
            }, ""), ss !== fs && ss !== this.get_property("__alias") && (this.unregister(Ws), this.register({
              distinct_id: ss
            }));
            const Ys = (this.persistence.get_property("$user_state") || "anonymous") === mj,
              Es = ss !== fs,
              qs = !Es && Ys;
            if (Es && Ys) {
              var rs;
              const Bs = this.config.reuseAnonymousId ? {
                distinct_id: ss
              } : {
                distinct_id: ss,
                $anon_distinct_id: fs
              };
              this.persistence.set_property(Oj, Ij), this.setPersonPropertiesForFlags({
                $set: ds || {},
                $set_once: xs || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", Bs, {
                $set: ds || {},
                $set_once: xs || {}
              }) && (this._cachedPersonProperties = XE(ss, ds, xs)), null === (rs = this.featureFlags) || void 0 === rs || rs.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : fs)
            } else if (qs) {
              this.persistence.set_property(Oj, Ij);
              const fs = ds || {},
                Bs = xs || {};
              this.setPersonPropertiesForFlags({
                $set: fs,
                $set_once: Bs
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: fs,
                $set_once: Bs
              }) && (this._cachedPersonProperties = XE(ss, ds, xs))
            } else(ds || xs) && this.setPersonProperties(ds, xs);
            Es || Bs || Gs ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(Fs)) : qs && (ds || xs) && this.reloadFeatureFlags(), Xs = !0
          } finally {
            Ys && this.persistence._endCookieSyncSuppression(Xs)
          }
        }
        setPersonProperties(ss, ds) {
          if (!ss && !ds) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const xs = XE(this.get_distinct_id(), ss, ds);
          this._cachedPersonProperties !== xs ? (this.setPersonPropertiesForFlags({
            $set: ss || {},
            $set_once: ds || {}
          }, !0), this.capture("$set", {
            $set: ss || {},
            $set_once: ds || {}
          }) && (this._cachedPersonProperties = xs)) : oB.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(ss) {
          var ds;
          const xs = (ud(ss) ? ss : [ss]).filter((ss => bd(ss) && ss.length > 0));
          0 !== xs.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (ds = this.featureFlags) || void 0 === ds || ds.unsetPersonPropertiesForFlags(xs, !0), this.capture("$set", {
            $unset: xs
          }), this._cachedPersonProperties = null)
        }
        group(ss, ds, xs) {
          var fs;
          if (!ss || !ds) return void oB.error("posthog.group requires a group type and group key");
          null === (fs = this.persistence) || void 0 === fs || fs.syncCookieProperties(), this._processCookieIdentityChange();
          const Bs = this.getGroups(),
            Gs = Bs[ss] !== ds;
          if (Gs && this.resetGroupPropertiesForFlags(ss), this.register({
              $groups: gf(gf({}, Bs), {}, {
                [ss]: ds
              })
            }), (Gs || xs) && this._hasPersonProcessing()) {
            const fs = {
              $group_type: ss,
              $group_key: ds
            };
            xs && (fs.$group_set = xs), this.capture(tj, fs)
          }
          xs && this.setGroupPropertiesForFlags({
            [ss]: xs
          }), Gs && !xs && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(ss) {
          let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var xs;
          null === (xs = this.featureFlags) || void 0 === xs || xs.setPersonPropertiesForFlags(ss, ds)
        }
        resetPersonPropertiesForFlags() {
          let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var ds;
          null === (ds = this.featureFlags) || void 0 === ds || ds.resetPersonPropertiesForFlags(ss)
        }
        setGroupPropertiesForFlags(ss) {
          let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var xs;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (xs = this.featureFlags) || void 0 === xs || xs.setGroupPropertiesForFlags(ss, ds))
        }
        resetGroupPropertiesForFlags(ss) {
          var ds;
          null === (ds = this.featureFlags) || void 0 === ds || ds.resetGroupPropertiesForFlags(ss)
        }
        reset(ss) {
          const ds = Td(ss) ? ss : null == ss ? void 0 : ss.resetDeviceID,
            xs = Td(ss) || null == ss ? void 0 : ss.bootstrap;
          this._reset(ds, !1, xs)
        }
        _reset(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            xs = arguments.length > 2 ? arguments[2] : void 0;
          var fs, Bs, Gs, Ys, Xs, rs;
          if (oB.info("reset"), !this.__loaded) return oB.uninitializedWarning("posthog.reset");
          const Es = null == xs ? void 0 : xs.sessionID;
          this.config.bootstrap = xs || (null === (fs = this._originalUserConfig) || void 0 === fs ? void 0 : fs.bootstrap) || {}, null === (Bs = this.featureFlags) || void 0 === Bs || null === (Gs = Bs.updateConfig) || void 0 === Gs || Gs.call(Bs, this.config, this._shouldDisableFlags());
          const qs = this.get_property(Ss),
            Ns = this.get_property(bs),
            Ks = this.get_property(ks);
          null === (Ys = this.sessionRecording) || void 0 === Ys || Ys.flushBeforeIdentityReset();
          const ws = this.is_capturing();
          ds || this.consent.reset(), ds || !ws || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const Ls = null === (Xs = this.persistence) || void 0 === Xs || null === (rs = Xs._beginCookieSyncSuppression) || void 0 === rs ? void 0 : rs.call(Xs),
            Vs = this._isConsentTransition;
          this._isConsentTransition = Vs || ds;
          let Fs = !1;
          try {
            var is, Os, ps, us, gs, es, Rs, Ws, cs, Hs, vs, Us, Ts;
            if (null === (is = this.persistence) || void 0 === is || is.clear(), null === (Os = this.sessionPersistence) || void 0 === Os || Os.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), Sd(Ks) || null === (Hs = this.persistence) || void 0 === Hs || Hs.register({
                $session_recording_remote_config: Ks
              }), null === (ps = this.surveys) || void 0 === ps || ps.reset(), null === (us = this.featureFlags) || void 0 === us || us.reset(), null === (gs = this.conversations) || void 0 === gs || gs.reset(), null === (es = this.logs) || void 0 === es || es.reset(), null === (Rs = this.metrics) || void 0 === Rs || Rs.reset(), null === (Ws = this.persistence) || void 0 === Ws || Ws.set_property("$user_state", "anonymous"), null === (cs = this.sessionManager) || void 0 === cs || cs.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: bj,
              $device_id: null
            }, "");
            else {
              const ds = this.config.get_device_id(YG());
              this.register_once({
                distinct_id: ds,
                $device_id: ss ? ds : qs
              }, ""), ss || Sd(Ns) || this.register({
                [bs]: Ns
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), xs && (xs.distinctID && !this._inCookielessMode() && (null === (Ts = this.persistence) || void 0 === Ts || Ts.set_property("$user_state", xs.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: xs.distinctID
              })), null === (vs = this.featureFlags) || void 0 === vs || vs.initialize(), !Hd(Es) && !(null === (Us = this.sessionManager) || void 0 === Us ? void 0 : Us.setBootstrapSessionId(Es, !0)))) {
              const ss = gf({}, xs);
              delete ss.sessionID, this.config.bootstrap = ss
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, Fs = !0
          } finally {
            var ys, Zs;
            this._isConsentTransition = Vs, Ls && (null === (ys = this.persistence) || void 0 === ys || null === (Zs = ys._endCookieSyncSuppression) || void 0 === Zs || Zs.call(ys, Fs))
          }
          this.reloadFeatureFlags()
        }
        shutdown(ss) {
          var ds = this;
          return Pd((function*() {
            if (!ds.__loaded) return void oB.uninitializedWarning("posthog.shutdown");
            ds._isShutdown = !0, clearTimeout(ds._extensionInitTimeout), ds._extensionInitTimeout = void 0;
            const ss = ds._featureFlagsReloadingUnsubscribe;
            ds._featureFlagsReloadingUnsubscribe = void 0;
            for (const xs of [() => {
                var ss;
                return null === (ss = ds.sessionRecording) || void 0 === ss ? void 0 : ss.dispose()
              }, () => {
                var ss;
                return null === (ss = ds.logs) || void 0 === ss ? void 0 : ss.flushLogs("sendBeacon")
              }, () => {
                var ss;
                return null === (ss = ds.metrics) || void 0 === ss ? void 0 : ss.flush("sendBeacon")
              }, () => {
                var ss;
                return null === (ss = ds.metrics) || void 0 === ss ? void 0 : ss.dispose()
              }, () => {
                var ss;
                return null === (ss = ds.logs) || void 0 === ss ? void 0 : ss.dispose()
              }, () => {
                var ss;
                return null === (ss = ds.surveys) || void 0 === ss ? void 0 : ss.dispose()
              }, () => {
                var ss;
                return null === (ss = ds.autocapture) || void 0 === ss ? void 0 : ss.dispose()
              }, () => null == ss ? void 0 : ss(), () => {
                var ss;
                return null === (ss = ds._requestQueue) || void 0 === ss ? void 0 : ss.unload()
              }, () => {
                var ss;
                return null === (ss = ds._retryQueue) || void 0 === ss ? void 0 : ss.unload()
              }, () => {
                var ss;
                return null === (ss = ds.featureFlags) || void 0 === ss ? void 0 : ss.destroy()
              }, () => {
                var ss;
                return null === (ss = ds.persistence) || void 0 === ss ? void 0 : ss.destroy()
              }, () => {
                var ss;
                return null === (ss = ds.sessionPersistence) || void 0 === ss ? void 0 : ss.destroy()
              }]) try {
              const ss = xs();
              ss && gd(ss.then) && ss.then(void 0, (ss => {
                oB.error("Error during shutdown", ss)
              }))
            } catch (ss) {
              oB.error("Error during shutdown", ss)
            }
          }))()
        }
        setIdentity(ss, ds) {
          var xs;
          delete this.config.identity_claims, this.config.identity_distinct_id = ss, this.config.identity_hash = ds, this.alias(ss), null === (xs = this.conversations) || void 0 === xs || xs._onIdentityChanged()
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
          var ss, ds;
          return null !== (ss = null === (ds = this.sessionManager) || void 0 === ds ? void 0 : ds.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== ss ? ss : ""
        }
        get_session_replay_url(ss) {
          if (!this.sessionManager) return "";
          const {
            sessionId: ds,
            sessionStartTimestamp: xs
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let fs = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${ds}`);
          if ((null == ss ? void 0 : ss.withTimestamp) && xs) {
            var Bs;
            const ds = null !== (Bs = ss.timestampLookBack) && void 0 !== Bs ? Bs : 10;
            if (!xs) return fs;
            fs += `?t=${Math.max(Math.floor(((new Date).getTime()-xs)/1e3)-ds,0)}`
          }
          return fs
        }
        alias(ss, ds) {
          return ss === this.get_property("$people_distinct_id") ? (oB.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (Sd(ds) && (ds = this.get_distinct_id()), ss !== ds ? (this._register_single(Ws, ss), this.capture("$create_alias", {
            alias: ss,
            distinct_id: ds
          })) : (oB.warn("alias matches current distinct_id - skipping api call."), this.identify(ss), -1)) : void 0
        }
        set_config(ss) {
          const ds = gf({}, this.config);
          if (ed(ss)) {
            var xs, fs, Bs, Ys, Xs, rs, Es, qs, Ns, Ks, ws, Ls, Vs, Fs;
            kB(this.config, PE(ss));
            const gs = this._is_persistence_disabled();
            if (this.persistence) {
              const ss = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var is, Os;
              if (ss && this.sessionPersistence !== this.persistence && (null === (is = this.sessionPersistence) || void 0 === is || is.remove(), null === (Os = this.sessionPersistence) || void 0 === Os || Os.destroy()), this.persistence.update_config(this.config, ds, gs), ss) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new OX(gf(gf({}, this.config), {}, {
                persistence: "sessionStorage"
              }), gs, !1);
              else {
                var ps;
                null === (ps = this.sessionPersistence) || void 0 === ps || ps.update_config(gf(gf({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), gf(gf({}, ds), {}, {
                  persistence: "sessionStorage"
                }), gs)
              }
            }
            const es = this._checkLocalStorageForDebug(this.config.debug);
            var us;
            Td(es) && (this.config.debug = es), Td(this.config.debug) && (this.config.debug ? (Gs.DEBUG = !0, wG._is_supported() && wG._set("ph_debug", !0), oB.info("set_config", {
              config: ss,
              oldConfig: ds,
              newConfig: gf({}, this.config)
            })) : (Gs.DEBUG = !1, wG._is_supported() && wG._remove("ph_debug"))), null === (xs = this.featureFlags) || void 0 === xs || null === (fs = xs.updateConfig) || void 0 === fs || fs.call(xs, this.config, this._shouldDisableFlags()), null === (Bs = this.exceptionObserver) || void 0 === Bs || Bs.onConfigChange(), null === (Ys = this.exceptions) || void 0 === Ys || Ys.onConfigChange(), null === (Xs = this.metrics) || void 0 === Xs || Xs.onConfigChange(), null === (rs = this.webMCP) || void 0 === rs || rs.startIfEnabled(), null === (Es = this.sessionRecording) || void 0 === Es || Es.startIfEnabledOrStop(), null === (qs = this.tracingHeaders) || void 0 === qs || qs.startIfEnabledOrStop(), null === (Ns = this.autocapture) || void 0 === Ns || Ns.startIfEnabled(), null === (Ks = this.heatmaps) || void 0 === Ks || Ks.startIfEnabled(), ("capture_pageview" in ss || "disable_capture_url_hashes" in ss) && (null === (us = this.historyAutocapture) || void 0 === us || us.startIfEnabledOrStop()), null === (ws = this.exceptionObserver) || void 0 === ws || ws.startIfEnabledOrStop(), null === (Ls = this.deadClicksAutocapture) || void 0 === Ls || Ls.startIfEnabledOrStop(), null === (Vs = this.surveys) || void 0 === Vs || Vs.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (Fs = this.externalIntegrations) || void 0 === Fs || Fs.startIfEnabledOrStop(), !ds.segment && this.config.segment && this.persistence && WY(this, HE, !1)
          }
        }
        _overrideSDKInfo(ss, ds) {
          Gs.LIB_NAME = ss, Gs.LIB_VERSION = ds
        }
        startSessionRecording(ss) {
          const ds = !0 === ss,
            xs = {
              sampling: ds || !!(null == ss ? void 0 : ss.sampling),
              linked_flag: ds || !!(null == ss ? void 0 : ss.linked_flag),
              url_trigger: ds || !!(null == ss ? void 0 : ss.url_trigger),
              event_trigger: ds || !!(null == ss ? void 0 : ss.event_trigger)
            };
          var fs, Bs, Gs, Ys, Xs;
          Object.values(xs).some(Boolean) && (null === (fs = this.sessionManager) || void 0 === fs || fs.checkAndGetSessionAndWindowId(), xs.sampling && (null === (Bs = this.sessionRecording) || void 0 === Bs || Bs.overrideSampling()), xs.linked_flag && (null === (Gs = this.sessionRecording) || void 0 === Gs || Gs.overrideLinkedFlag()), xs.url_trigger && (null === (Ys = this.sessionRecording) || void 0 === Ys || Ys.overrideTrigger("url")), xs.event_trigger && (null === (Xs = this.sessionRecording) || void 0 === Xs || Xs.overrideTrigger("event"))), this.set_config({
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
        captureException(ss, ds) {
          try {
            if (!this.exceptions) return;
            const xs = this.exceptions.buildProperties(ss, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(gf(gf({}, xs), ds))
          } catch (ss) {
            return
          }
        }
        addExceptionStep(ss, ds) {
          var xs;
          null === (xs = this.exceptions) || void 0 === xs || xs.addExceptionStep(ss, ds)
        }
        captureLog(ss) {
          var ds;
          null === (ds = this.logs) || void 0 === ds || ds.captureLog(ss)
        }
        get logger() {
          var ds, xs;
          return null !== (ds = null === (xs = this.logs) || void 0 === xs ? void 0 : xs.logger) && void 0 !== ds ? ds : ss._noopLogger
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
          var ds, xs;
          return null !== (ds = null === (xs = this.toolbar) || void 0 === xs ? void 0 : xs.loadToolbar(ss)) && void 0 !== ds && ds
        }
        get_property(ss) {
          var ds;
          return null === (ds = this.persistence) || void 0 === ds ? void 0 : ds.props[ss]
        }
        getSessionProperty(ss) {
          var ds;
          return null === (ds = this.sessionPersistence) || void 0 === ds ? void 0 : ds.props[ss]
        }
        toString() {
          var ss;
          let ds = null !== (ss = this.config.name) && void 0 !== ss ? ss : mE;
          return ds !== mE && (ds = "posthog." + ds), ds
        }
        _isIdentified() {
          var ss, ds;
          return "identified" === (null === (ss = this.persistence) || void 0 === ss ? void 0 : ss.get_property("$user_state")) || "identified" === (null === (ds = this.sessionPersistence) || void 0 === ds ? void 0 : ds.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var ss, ds;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && Rd(this.getGroups()) && !(null === (ss = this.persistence) || void 0 === ss || null === (ss = ss.props) || void 0 === ss ? void 0 : ss.__alias) && !(null === (ds = this.persistence) || void 0 === ds || null === (ds = ds.props) || void 0 === ds ? void 0 : ds.$epp))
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
          return "never" === this.config.person_profiles ? (oB.error(ss + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(Sj, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const ss = this.consent.isOptedOut();
          return this.config.disable_persistence || ss && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var ss, ds;
          const xs = this._is_persistence_disabled();
          var fs, Bs, Gs;
          return this.is_capturing() || null === (fs = this.logs) || void 0 === fs || fs._onOptOut(), (null === (ss = this.persistence) || void 0 === ss ? void 0 : ss._disabled) !== xs && (null === (Bs = this.persistence) || void 0 === Bs || Bs.set_disabled(xs)), (null === (ds = this.sessionPersistence) || void 0 === ds ? void 0 : ds._disabled) !== xs && (null === (Gs = this.sessionPersistence) || void 0 === Gs || Gs.set_disabled(xs)), this._persistSessionRegisteredPropKeys(), xs
        }
        opt_in_capturing(ds) {
          var xs;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var fs, Bs, Gs, Ys, Xs, rs;
              null === (fs = this.sessionRecording) || void 0 === fs || fs.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (Bs = this.sessionManager) || void 0 === Bs || Bs.destroy(), null === (Gs = this.pageViewManager) || void 0 === Gs || Gs.destroy(), this.sessionManager = new sE(this), this.pageViewManager = new UY(this), this.persistence && (this.sessionPropsManager = new Mr(this, this.sessionManager, this.persistence));
              const ds = null !== (Ys = null === (Xs = this.config.__extensionClasses) || void 0 === Xs ? void 0 : Xs.sessionRecording) && void 0 !== Ys ? Ys : null === (rs = ss.__defaultExtensionClasses) || void 0 === rs ? void 0 : rs.sessionRecording;
              var Es, qs;
              ds && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new ds(this)), this._lastRemoteConfig && (null === (Es = this.sessionRecording) || void 0 === Es || null === (qs = Es.onRemoteConfig) || void 0 === qs || qs.call(Es, this._lastRemoteConfig)))
            }
            var Ns, Ks;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (xs = this.sessionRecording) || void 0 === xs || xs.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (Ns = this.surveys) || void 0 === Ns || Ns.loadIfEnabled()), (Sd(null == ds ? void 0 : ds.captureEventName) || (null == ds ? void 0 : ds.captureEventName)) && this.capture(null !== (Ks = null == ds ? void 0 : ds.captureEventName) && void 0 !== Ks ? Ks : "$opt_in", null == ds ? void 0 : ds.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else oB.warn(vE)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : oB.warn(vE)
        }
        _enterCookielessMode() {
          var ss, ds;
          const xs = this.sessionRecording;
          null == xs || xs.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: bj,
            $device_id: null
          }), this._removeExtension(xs), this.sessionRecording = void 0, null === (ss = this.sessionManager) || void 0 === ss || ss.destroy(), null === (ds = this.pageViewManager) || void 0 === ds || ds.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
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
          return sd ? jE(sd, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          jd && ("visible" === jd.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(Pj, {
            title: jd.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (jd.removeEventListener(gs, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), sG(jd, gs, this._visibilityStateListener)))
        }
        debug(ss) {
          !1 === ss ? (null == hj || hj.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == hj || hj.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const ss = this._originalUserConfig || {};
          return "advanced_disable_flags" in ss ? !!ss.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (oB.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(ss, ds, xs, fs, Bs) {
            const Gs = ds in ss && !Hd(ss[ds]),
              Ys = xs in ss && !Hd(ss[xs]);
            return Gs ? ss[ds] : !!Ys && (Bs && Bs.warn(`Config field '${xs}' is deprecated. Please use '${ds}' instead. The old field will be removed in a future major version.`), ss[xs])
          }(ss, "advanced_disable_flags", "advanced_disable_decide", 0, oB)
        }
        _runBeforeSend(ss) {
          var ds;
          if (Hd(this.config.before_send)) return ss;
          const xs = Object.keys(null !== (ds = ss.properties) && void 0 !== ds ? ds : {}).filter(Zd),
            fs = ud(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let Bs = ss;
          for (const Gs of fs) try {
            if (Bs = Gs(Bs), Hd(Bs)) {
              const ds = `Event '${ss.event}' was rejected in beforeSend function`;
              return yd(ss.event) ? oB.warn(`${ds}. This can cause unexpected behavior.`) : oB.info(ds), null
            }
            Bs.properties && !Rd(Bs.properties) || oB.warn(`Event '${ss.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (ds) {
            return oB.error(`Error in beforeSend function for event '${ss.event}':`, ds), null
          }
          for (const Gs of xs)
            if (Bs.properties && Hd(Bs.properties[Gs])) return oB.warn(`Event '${ss.event}' had its '${Gs}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return Bs
        }
        getPageViewId() {
          var ss;
          return null === (ss = this.pageViewManager._currentPageview) || void 0 === ss ? void 0 : ss.pageViewId
        }
        captureTraceFeedback(ss, ds) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(ss),
            $ai_feedback_text: ds
          })
        }
        captureTraceMetric(ss, ds, xs) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(ss),
            $ai_metric_name: ds,
            $ai_metric_value: String(xs)
          })
        }
        _checkLocalStorageForDebug(ss) {
          const ds = Td(ss) && !ss,
            xs = wG._is_supported() && "true" === wG._get("ph_debug");
          return !ds && (!!xs || ss)
        }
      };
    ME.__defaultExtensionClasses = {}, ME._noopLogger = (() => {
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
      function(ss, ds) {
        for (let xs = 0; ds.length > xs; xs++) ss.prototype[ds[xs]] = nB(ss.prototype[ds[xs]])
      }(ME, ["identify"]);
    var tE = class {
      constructor(ss) {
        this.disabled = !1 === ss;
        const ds = ed(ss) ? ss : {};
        this.thresholdPx = ds.threshold_px || 30, this.timeoutMs = ds.timeout_ms || 1e3, this.clickCount = ds.click_count || 3, this.clicks = []
      }
      isRageClick(ss, ds, xs) {
        if (this.disabled) return !1;
        const fs = this.clicks[this.clicks.length - 1];
        if (fs && Math.abs(ss - fs.x) + Math.abs(ds - fs.y) < this.thresholdPx && this.timeoutMs > xs - fs.timestamp) {
          if (this.clicks.push({
              x: ss,
              y: ds,
              timestamp: xs
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: ss,
          y: ds,
          timestamp: xs
        }];
        return !1
      }
    };
    const hE = "$copy_autocapture",
      DE = mB("[AutoCapture]");

    function sq(ss, ds) {
      return ds.length > ss ? ds.slice(0, ss) + "..." : ds
    }

    function jq(ss) {
      if (ss.previousElementSibling) return ss.previousElementSibling;
      let ds = ss;
      do {
        ds = ds.previousSibling
      } while (ds && !TG(ds));
      return ds
    }
    var dq = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(ss) {
          var ds;
          if (!XY(ss)) return !0;
          const xs = null !== (ds = this._refreshConfig().css_selector_ignorelist) && void 0 !== ds ? ds : nG,
            fs = new Set;
          let Bs = ss;
          for (; Bs;) {
            if (fs.size >= 1e3 || fs.has(Bs)) return !0;
            fs.add(Bs);
            const ss = Bs,
              ds = aG(ss);
            if (Kd(ds, "ph-no-capture") || Kd(ds, "ph-sensitive") || rY(ss) || xs.some((ds => QG(ss, ds)))) return !0;
            const Gs = Bs.parentNode;
            Bs = CG(Gs) ? Gs.host : Gs && TG(Gs) ? Gs : null
          }
          return !1
        }
        _trackPointer(ss) {
          if (!this.isEnabled || "pointercancel" === ss.type) return void this._clearPointer();
          if ("pointerdown" === ss.type) {
            this._clearPointer();
            const xs = mG(ss);
            var ds;
            return void(ss.isPrimary && 0 === ss.button && !ss.ctrlKey && xs && TG(xs) && (this._pointerDown = {
              target: xs,
              excluded: this._isExcludedPointerTarget(xs),
              id: ss.pointerId,
              x: ss.clientX,
              y: ss.clientY,
              released: !1,
              distinctId: null === (ds = this._client) || void 0 === ds ? void 0 : ds.distinctId
            }))
          }
          const xs = this._pointerDown;
          xs && (ss.pointerId !== xs.id || Math.abs(ss.clientX - xs.x) > 5 || Math.abs(ss.clientY - xs.y) > 5 ? this._clearPointer() : "pointerup" === ss.type && (xs.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(ss) {
          var ds;
          const xs = this._pointerDown;
          this._clearPointer();
          const fs = mG(ss);
          if ((null == xs ? void 0 : xs.released) && xs.target.isConnected && xs.distinctId === (null === (ds = this._client) || void 0 === ds ? void 0 : ds.distinctId) && ss.pointerId === xs.id && (ss.detail > 0 || "touch" === ss.pointerType || "pen" === ss.pointerType) && 0 === ss.button && 5 >= Math.abs(ss.clientX - xs.x) && 5 >= Math.abs(ss.clientY - xs.y) && fs && (yG(fs, "html") || yG(fs, "body"))) {
            var Bs;
            if (xs.excluded) return null;
            const ss = null !== (Bs = this._refreshConfig().css_selector_ignorelist) && void 0 !== Bs ? Bs : nG;
            return [fs, null == jd ? void 0 : jd.documentElement, null == jd ? void 0 : jd.body].some((ds => {
              if (!ds) return !1;
              const xs = aG(ds);
              return Kd(xs, "ph-no-capture") || Kd(xs, "ph-sensitive") || !XY(ds) || rY(ds) || ss.some((ss => QG(ds, ss)))
            })) ? null : xs.target
          }
        }
        constructor(ss) {
          this._configSource = ss, this.name = uE, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new tE(this._config.rageclick), this._elementSelectors = null
        }
        setup(ss) {
          this._compileUrlPatterns(), this._client = ss;
          const ds = ss.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? ds.dispose() : (this._remoteConfigSubscription = ds, this.startIfEnabled())
        }
        dispose() {
          var ss;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (ss = this._remoteConfigSubscription) || void 0 === ss || ss.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var ss, ds;
          return this._refreshConfig(), this._config.url_allowlist = null === (ss = this._config.url_allowlist) || void 0 === ss ? void 0 : ss.map((ss => new RegExp(ss))), this._config.url_ignorelist = null === (ds = this._config.url_ignorelist) || void 0 === ds ? void 0 : ds.map((ss => new RegExp(ss))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void DE.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!hj || !jd) return;
          const ss = this._domEventHandler = ss => {
            ss = ss || (null == hj ? void 0 : hj.event);
            try {
              if ("blur" === ss.type) return void this._clearPointer();
              if (0 === ss.type.indexOf("pointer")) return void this._trackPointer(ss);
              const ds = "click" === ss.type ? this._recoverClickTarget(ss) : void 0;
              if (cd(ds)) return;
              this._captureEvent(ss, "$autocapture", ds)
            } catch (ss) {
              DE.error("Failed to capture event", ss)
            }
          };
          if (sG(hj, "blur", ss), sG(jd, "submit", ss, {
              capture: !0
            }), sG(jd, "change", ss, {
              capture: !0
            }), sG(jd, "click", ss, {
              capture: !0
            }), QB(["pointerdown", "pointermove", "pointerup", "pointercancel"], (ds => {
              sG(jd, ds, ss, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const ss = this._copiedTextHandler = ss => {
              ss = ss || (null == hj ? void 0 : hj.event);
              try {
                this._captureEvent(ss, hE)
              } catch (ss) {
                DE.error("Failed to capture clipboard event", ss)
              }
            };
            sG(jd, "copy", ss, {
              capture: !0
            }), sG(jd, "cut", ss, {
              capture: !0
            }), sG(jd, "paste", ss, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == hj || hj.removeEventListener("blur", this._domEventHandler), QB(["pointerdown", "pointermove", "pointerup", "pointercancel"], (ss => {
            null == jd || jd.removeEventListener(ss, this._domEventHandler, !0)
          })), null == jd || jd.removeEventListener("submit", this._domEventHandler, !0), null == jd || jd.removeEventListener("change", this._domEventHandler, !0), null == jd || jd.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == jd || jd.removeEventListener("copy", this._copiedTextHandler, !0), null == jd || jd.removeEventListener("cut", this._copiedTextHandler, !0), null == jd || jd.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(ss) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !ss.ok) return void this.startIfEnabled();
          const ds = ss.config;
          ds.elementsChainAsString && (this._elementsChainAsString = ds.elementsChainAsString);
          const xs = ds.autocapture_opt_out;
          var fs;
          Td(xs) && (null === (fs = this._client) || void 0 === fs || fs.kv.set("$autocapture_disabled_server_side", xs), this._isDisabledServerSide = xs), this.startIfEnabled()
        }
        setElementSelectors(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          ss.size ? this._elementSelectorsByOwner.set(ds, new Set(ss)) : this._elementSelectorsByOwner.delete(ds);
          const xs = new Set;
          this._elementSelectorsByOwner.forEach((ss => {
            ss.forEach((ss => xs.add(ss)))
          })), this._elementSelectors = xs
        }
        getElementSelectors(ss, ds) {
          var xs;
          const fs = [];
          return null === (xs = this._elementSelectors) || void 0 === xs || xs.forEach((xs => {
            const Bs = null == jd ? void 0 : jd.querySelectorAll(xs);
            null == Bs || Bs.forEach((Bs => {
              ss !== Bs && ds !== Bs || Kd(fs, xs) || fs.push(xs)
            }))
          })), fs
        }
        get isEnabled() {
          var ss, ds;
          if (this._disposed) return !1;
          const xs = null === (ss = this._client) || void 0 === ss ? void 0 : ss.kv.get(Zs),
            fs = this._isDisabledServerSide,
            Bs = this._refreshConfig();
          if (!Bs.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const Gs = Bs.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (cd(fs) && !Td(xs) && !Gs) return !1;
          const Ys = null !== (ds = this._isDisabledServerSide) && void 0 !== ds ? ds : !!xs;
          return !!Bs.enabled && !Ys
        }
        _captureEvent(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            xs = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let fs = xs || mG(ss);
          ZG(fs) && (fs = fs.parentNode || null);
          const Bs = this._compileUrlPatterns();
          var Gs;
          "$autocapture" === ds && "click" === ss.type && ss instanceof MouseEvent && Bs.rageclick && (null === (Gs = this.rageclicks) || void 0 === Gs ? void 0 : Gs.isRageClick(ss.clientX, ss.clientY, ss.timeStamp || (new Date).getTime())) && BY(fs, Bs.rageclick) && this._captureEvent(ss, "$rageclick", xs);
          const Ys = ds === hE,
            Xs = Ys ? gf(gf({}, Bs), {}, {
              dom_event_allowlist: void 0
            }) : Bs;
          if (fs && function(ss, ds, xs, fs, Bs, Gs) {
              var Ys;
              if (!hj || GY(ss)) return !1;
              if ((null == xs ? void 0 : xs.url_allowlist) && !zG(xs.url_allowlist, Gs)) return !1;
              if ((null == xs ? void 0 : xs.url_ignorelist) && zG(xs.url_ignorelist, Gs)) return !1;
              if (null == xs ? void 0 : xs.dom_event_allowlist) {
                const ss = xs.dom_event_allowlist;
                if (ss && !ss.some((ss => ds.type === ss))) return !1
              }
              const {
                parentIsUsefulElement: Xs,
                targetElementList: rs
              } = YY(ss, fs);
              if (! function(ss, ds) {
                  const xs = null == ds ? void 0 : ds.element_allowlist;
                  if (Sd(xs)) return !0;
                  for (const fs of ss)
                    if (xs.some((ss => fs.tagName.toLowerCase() === ss))) return !0;
                  return !1
                }(rs, xs)) return !1;
              if (!kG(rs, null == xs ? void 0 : xs.css_selector_allowlist)) return !1;
              if (kG(rs, null !== (Ys = null == xs ? void 0 : xs.css_selector_ignorelist) && void 0 !== Ys ? Ys : nG)) return !1;
              try {
                const xs = hj.getComputedStyle(ss);
                if (xs && "pointer" === xs.getPropertyValue("cursor") && "click" === ds.type) return !0
              } catch (ss) {}
              const Es = ss.tagName.toLowerCase();
              switch (Es) {
                case "html":
                  return !1;
                case "form":
                  return (Bs || ["submit"]).indexOf(ds.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (Bs || ["change", "click"]).indexOf(ds.type) >= 0;
                default:
                  return Xs ? (Bs || ["click"]).indexOf(ds.type) >= 0 : (Bs || ["click"]).indexOf(ds.type) >= 0 && (IG.indexOf(Es) > -1 || "true" === ss.getAttribute("contenteditable"))
              }
            }(fs, ss, Xs, Ys, Ys ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: Bs.getCurrentUrl
              }
            })) {
            var rs;
            const {
              props: xs,
              explicitNoCapture: Gs,
              target: Ys
            } = function(ss, ds) {
              let {
                e: xs,
                maskAllElementAttributes: fs,
                maskAllText: Bs,
                elementAttributeIgnoreList: Gs,
                elementsChainAsString: Ys,
                disableCaptureUrlHashes: Xs
              } = ds;
              var rs, Es;
              if (!TG(ss)) return {
                props: {}
              };
              const qs = [ss],
                Ns = new Set([ss]);
              let Ks = ss;
              for (; Ks.parentNode && !yG(Ks, "body") && 1e3 > qs.length;)
                if (CG(Ks.parentNode)) {
                  const ss = Ks.parentNode.host;
                  if (Ns.has(ss)) break;
                  Ns.add(ss), qs.push(ss), Ks = ss
                } else {
                  if (!TG(Ks.parentNode)) break;
                  if (Ns.has(Ks.parentNode)) break;
                  Ns.add(Ks.parentNode), qs.push(Ks.parentNode), Ks = Ks.parentNode
                } const ws = "click" === xs.type && "http://www.w3.org/2000/svg" === ss.namespaceURI ? qs.findIndex((ss => yG(ss, "button") || yG(ss, "a"))) : -1;
              ws > 0 && (Bs = Bs || qs.slice(0, ws + 1).some((ss => !XY(ss) || rY(ss))));
              const Ls = [],
                Vs = {};
              let Fs, is = !1,
                Os = !1;
              if (QB(qs, (ss => {
                  const ds = XY(ss);
                  if (yG(ss, "a") && !fs && !(null == Gs ? void 0 : Gs.includes("href"))) {
                    const xs = ss.getAttribute("href");
                    is = !!(ds && xs && FY(xs)) && (Xs ? Kf(xs) : xs)
                  }
                  Kd(aG(ss), "ph-no-capture") && (Os = !0), Ls.push(function(ss, ds, xs, fs) {
                    let Bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const Gs = ss.tagName.toLowerCase(),
                      Ys = {
                        tag_name: Gs
                      };
                    IG.indexOf(Gs) > -1 && !xs && (Ys.$el_text = "a" === Gs.toLowerCase() || "button" === Gs.toLowerCase() ? sq(1024, iY(ss)) : sq(1024, oG(ss)));
                    const Xs = aG(ss);
                    ds || (null == fs ? void 0 : fs.includes("class")) || 0 >= Xs.length || (Ys.classes = Xs.filter((function(ss) {
                      return "" !== ss
                    }))), QB(ss.attributes, (function(xs) {
                      var Gs;
                      if ((!rY(ss) || -1 !== ["name", "id", "class", "aria-label"].indexOf(xs.name)) && !(null == fs ? void 0 : fs.includes(xs.name)) && !ds && FY(xs.value) && (!bd(Gs = xs.name) || "_ngcontent" !== Gs.substring(0, 10) && "_nghost" !== Gs.substring(0, 7))) {
                        let ss = xs.value;
                        "class" === xs.name && (ss = AG(ss).join(" ")), Ys["attr__" + xs.name] = sq(1024, "href" === xs.name && Bs ? Kf(ss) : ss)
                      }
                    }));
                    let rs = 1,
                      Es = 1,
                      qs = ss;
                    for (; qs = jq(qs);) rs++, qs.tagName === ss.tagName && Es++;
                    return Ys.nth_child = rs, Ys.nth_of_type = Es, Ys
                  }(ss, fs, Bs, Gs, Xs)), QB(function(ss) {
                    if (!XY(ss)) return {};
                    const ds = {};
                    return QB(ss.attributes, (function(ss) {
                      if (ss.name && 0 === ss.name.indexOf("data-ph-capture-attribute")) {
                        const xs = ss.name.replace("data-ph-capture-attribute-", ""),
                          fs = ss.value;
                        xs && fs && FY(fs) && (ds[xs] = fs)
                      }
                    })), ds
                  }(ss), ((ss, ds) => {
                    ({}).hasOwnProperty.call(Vs, ds) || (Vs[ds] = ss)
                  }))
                })), Os) return {
                props: {},
                explicitNoCapture: Os
              };
              if (ws > 0 && (ss = qs[ws], Ls.splice(0, ws)), Bs || (Ls[0].$el_text = yG(ss, "a") || yG(ss, "button") ? iY(ss) : oG(ss)), is) {
                var ps, us;
                Ls[0].attr__href = is;
                const ss = null === (ps = mY(is)) || void 0 === ps ? void 0 : ps.host,
                  ds = null == hj || null === (us = hj.location) || void 0 === us ? void 0 : us.host;
                ss && ds && ss !== ds && (Fs = is)
              }
              return {
                props: kB((es = xs.type, {
                  $event_type: es,
                  $ce_version: 1
                }), Ys ? {} : {
                  $elements: Ls
                }, {
                  $elements_chain: (gs = Ls, ud(gs) ? function(ss) {
                    return ss.map((ss => {
                      var ds, xs;
                      let fs = "";
                      if (ss.tag_name && (fs += ss.tag_name), ss.attr_class) {
                        ss.attr_class.sort();
                        for (const ds of ss.attr_class) fs += `.${ds.replace(/"/g,"")}`
                      }
                      const Bs = gf(gf(gf(gf({}, ss.text ? {
                          text: ss.text
                        } : {}), {}, {
                          "nth-child": null !== (ds = ss.nth_child) && void 0 !== ds ? ds : 0,
                          "nth-of-type": null !== (xs = ss.nth_of_type) && void 0 !== xs ? xs : 0
                        }, ss.href ? {
                          href: ss.href
                        } : {}), ss.attr_id ? {
                          attr_id: ss.attr_id
                        } : {}), ss.attributes),
                        Gs = {};
                      return PB(Bs).sort(((ss, ds) => {
                        let [xs] = ss, [fs] = ds;
                        return function(ss, ds) {
                          return ds > ss ? -1 : ss > ds ? 1 : 0
                        }(xs, fs)
                      })).forEach((ss => {
                        let [ds, xs] = ss;
                        return Gs[pY(ds.toString())] = pY(xs.toString())
                      })), fs += ":", fs += PB(Gs).map((ss => {
                        let [ds, xs] = ss;
                        return `${ds}="${xs}"`
                      })).join(""), fs
                    })).join(";")
                  }(function(ss) {
                    return ss.map((ss => {
                      var ds, xs;
                      const fs = {
                        text: null === (ds = ss.$el_text) || void 0 === ds ? void 0 : ds.slice(0, 400),
                        tag_name: ss.tag_name,
                        href: null === (xs = ss.attr__href) || void 0 === xs ? void 0 : xs.slice(0, 2048),
                        attr_class: uY(ss),
                        attr_id: ss.attr__id,
                        nth_child: ss.nth_child,
                        nth_of_type: ss.nth_of_type,
                        attributes: {}
                      };
                      return PB(ss).filter((ss => {
                        let [ds] = ss;
                        return 0 === ds.indexOf("attr__")
                      })).forEach((ss => {
                        let [ds, xs] = ss;
                        return fs.attributes[ds] = xs
                      })), fs
                    }))
                  }(gs)) : "")
                }, (null === (rs = Ls[0]) || void 0 === rs ? void 0 : rs.$el_text) ? {
                  $el_text: null === (Es = Ls[0]) || void 0 === Es ? void 0 : Es.$el_text
                } : {}, Fs && "click" === xs.type ? {
                  $external_click_url: Fs
                } : {}, Vs),
                target: ss
              };
              var gs, es
            }(fs, {
              e: ss,
              maskAllElementAttributes: Bs.maskAllElementAttributes,
              maskAllText: Bs.maskAllText,
              elementAttributeIgnoreList: Bs.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: Bs.disableCaptureUrlHashes
            });
            if (Gs) return !1;
            const Xs = this.getElementSelectors(fs, Ys);
            if (Xs && Xs.length > 0 && (xs.$element_selectors = Xs), ds === hE) {
              const ds = ss.type || "clipboard";
              if ("paste" !== ds) {
                var Es, qs;
                const ss = null == hj || null === (Es = hj.getSelection()) || void 0 === Es ? void 0 : Es.toString(),
                  ds = lG(ss);
                if (!ds) return !1;
                xs.$selected_content = ds, xs.$clipboard_text_length = null !== (qs = null == ss ? void 0 : ss.length) && void 0 !== qs ? qs : 0
              }
              xs.$copy_type = ds
            }
            return null === (rs = this._client) || void 0 === rs || rs.capture(ds, xs), !0
          }
        }
        isBrowserSupported() {
          return gd(null == jd ? void 0 : jd.querySelectorAll)
        }
      },
      xq = class {
        constructor(ss) {
          this._instance = ss
        }
        refresh(ss) {
          const ds = this._instance.config,
            xs = ed(ds.autocapture) ? ds.autocapture : void 0;
          ss.enabled = !!ds.autocapture, ss.rageclick = ds.rageclick, ss.maskAllElementAttributes = ds.mask_all_element_attributes, ss.maskAllText = ds.mask_all_text, ss.disableCaptureUrlHashes = ds.disable_capture_url_hashes, ss.getCurrentUrl = ds.get_current_url, ss.remoteRequestsDisabled = this._instance._shouldDisableFlags(), ss.url_allowlist = null == xs ? void 0 : xs.url_allowlist, ss.url_ignorelist = null == xs ? void 0 : xs.url_ignorelist, ss.dom_event_allowlist = null == xs ? void 0 : xs.dom_event_allowlist, ss.element_allowlist = null == xs ? void 0 : xs.element_allowlist, ss.css_selector_allowlist = null == xs ? void 0 : xs.css_selector_allowlist, ss.css_selector_ignorelist = null == xs ? void 0 : xs.css_selector_ignorelist, ss.element_attribute_ignorelist = null == xs ? void 0 : xs.element_attribute_ignorelist, ss.capture_copied_text = null == xs ? void 0 : xs.capture_copied_text
        }
      };
    const fq = mB("[ExceptionAutocapture]"),
      Jq = () => {},
      Bq = ss => {
        var ds;
        if (gd(ss)) return null !== (ds = ss.__posthog_layer__) && void 0 !== ds ? ds : ss.__rrweb_layer__
      };

    function Gq(ss, ds, xs) {
      try {
        if (!(ds in ss)) return Jq;
        const fs = {
            next: ss[ds]
          },
          Bs = xs((function() {
            for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
            return fs.next.apply(this, ds)
          }));
        return gd(Bs) && (Bs.prototype = Bs.prototype || {}, Object.defineProperties(Bs, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: fs
          }
        })), ss[ds] = Bs, () => {
          if (ss[ds] === Bs) return void(ss[ds] = fs.next);
          let xs = ss[ds],
            Gs = Bq(xs);
          for (; Gs;) {
            if (Gs.next === Bs) return void(Gs.next = fs.next);
            xs = Gs.next, Gs = Bq(xs)
          }
        }
      } catch (ss) {
        return Jq
      }
    }
    const Yq = mB("[TracingHeaders]"),
      Xq = mB("[Web Vitals]"),
      rq = 9e5,
      Eq = ["CLS", "FCP", "INP", "LCP"],
      qq = ["INP", "LCP"],
      Nq = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      Kq = "disabled",
      wq = "lazy_loading",
      Lq = mB("[SessionRecording]"),
      Vq = [vj, Uj, Tj, yj, Zj, Cj, Aj, zj, aj],
      Fq = mB("[Heatmaps]");

    function iq(ss) {
      return ed(ss) && "clientX" in ss && "clientY" in ss && vd(ss.clientX) && vd(ss.clientY)
    }
    const Oq = mB("[Product Tours]"),
      pq = ss => {
        var ds;
        return !ss.config.disable_product_tours && !!(null === (ds = ss.persistence) || void 0 === ds ? void 0 : ds.get_property(ms))
      },
      uq = ["$set_once", "$set"],
      gq = mB("[SiteApps]"),
      eq = "Error while initializing PostHog app with config id ",
      Rq = (ss, ds) => (null == ss ? void 0 : ss.then) ? ss.then(ds) : ds(ss),
      Sq = "SDK is not enabled or survey functionality is not yet loaded",
      bq = "Disabled. Not loading surveys.";
    var Wq = class {
      constructor(ss, ds) {
        this._configSource = ss, this._initialClientState = ds, this.name = RE, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = ss => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!ss.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), wE.warn("Remote config unavailable. Not loading surveys.");
          const ds = ss.config.surveys;
          if (Hd(ds)) return wE.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = Td(ds) ? ds : ds.length > 0, wE.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = ss => {
          this._activeMatchingSurveyCallbacks.slice().forEach((ds => this._notifyActiveMatchingSurveyCallback(ds, ss)))
        }
      }
      setup(ss) {
        if (!this._disposed) return this._initializingClient = ss, Rq(ss.kv.initialize(), (() => {
          if (this._initializingClient !== ss || this._disposed) return;
          this._initializingClient = void 0, this._client = ss;
          const ds = ss.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? ds.dispose() : (this._remoteConfigSubscription = ds, this.loadIfEnabled())
        }))
      }
      dispose() {
        var ss, ds, xs, fs, Bs;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (ss = this._remoteConfigSubscription) || void 0 === ss || ss.dispose(), this._remoteConfigSubscription = void 0, null === (ds = this._surveyEventReceiver) || void 0 === ds || ds.dispose(), this._surveyEventReceiver = null, null === (xs = this._surveyManager) || void 0 === xs || null === (fs = xs.dispose) || void 0 === fs || fs.call(xs), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((ss => {
          ss.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (Bs = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === Bs || Bs.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((ss => clearTimeout(ss))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var ss, ds;
        null === (ss = this._surveyManager) || void 0 === ss || null === (ds = ss.clearInMemoryInProgressSurveyState) || void 0 === ds || ds.call(ss);
        try {
          var xs;
          null === (xs = this._surveyEventReceiver) || void 0 === xs || xs.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const ss = [];
          for (let ds = 0; ds < localStorage.length; ds++) {
            const xs = localStorage.key(ds);
            ((null == xs ? void 0 : xs.startsWith("seenSurvey_")) || (null == xs ? void 0 : xs.startsWith("inProgressSurvey_"))) && ss.push(xs)
          }
          ss.forEach((ss => localStorage.removeItem(ss)))
        } catch (ss) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const ss = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void wE.info("Already initializing surveys, skipping...");
        if (ss.disableSurveys) return void wE.info(bq);
        if (ss.cookielessMode && this._configSource.isOptedOut()) return void wE.info("Not loading surveys in cookieless mode without consent.");
        const ds = this._configSource.getExtensions();
        if (!ds) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (Sd(this._isSurveysEnabled) && !ss.advancedEnableSurveys) return;
        const xs = this._isSurveysEnabled || ss.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const ss = ds.generateSurveys;
          if (ss) return this._completeSurveyInitialization(ss, xs), void(this._isInitializingSurveys = !1);
          const fs = ds.loadExternalDependency;
          if (!fs) return this._handleSurveyLoadError(oj), void(this._isInitializingSurveys = !1);
          fs((ss => {
            try {
              if (this._disposed) return;
              const ds = this._configSource.getExtensions();
              ss || !(null == ds ? void 0 : ds.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", ss) : this._completeSurveyInitialization(ds.generateSurveys, xs)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (ss) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", ss), ss
        }
      }
      _completeSurveyInitialization(ss, ds) {
        var xs, fs;
        if (this._disposed) return;
        this._surveyManager = ss(ds), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const Bs = null === (xs = null !== (fs = this._client) && void 0 !== fs ? fs : this._initialClientState) || void 0 === xs ? void 0 : xs.kv.get(Yj);
        Bs && this._registerEventOrActionBasedSurveys(Bs), wE.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(ss, ds) {
        this._surveyInitializationFailed = !0, wE.error(ss, ds), this._notifyActiveMatchingSurveyCallbacks({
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
          this._surveyCallbacks = this._surveyCallbacks.filter((ds => ds !== ss))
        }
      }
      getSurveys(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var xs;
        const fs = null !== (xs = this._client) && void 0 !== xs ? xs : this._initialClientState;
        if (!fs || this._disposed) return;
        if (this._config.disableSurveys) return wE.info(bq), ss([]);
        const Bs = fs.kv.get(Yj);
        if (Bs && !ds) return ss(Bs, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((ds => {
          let {
            surveys: xs,
            context: fs
          } = ds;
          this._disposed || ss(xs, fs)
        })).catch((ss => wE.error("Error in survey callback", ss)));
        const Gs = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: fs.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((ss => {
          try {
            return this._handleSurveyResponse(fs, ss)
          } catch (ss) {
            return wE.error("Error processing surveys response", ss), this._handleSurveyResponse(fs, {
              statusCode: 0,
              error: ss
            })
          }
        }), (ss => this._handleSurveyResponse(fs, {
          statusCode: 0,
          error: ss
        })));
        this._getSurveysInFlightPromise = Gs;
        const Ys = () => {
          this._getSurveysInFlightPromise === Gs && (this._getSurveysInFlightPromise = null)
        };
        Gs.then((ds => {
          Ys(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(ds.context), ss(ds.surveys, ds.context))
        }), Ys).catch((ss => wE.error("Error in survey callback", ss)))
      }
      _sendSurveysRequest(ss, ds) {
        const xs = this._client;
        return xs ? xs.sendRequest(ss, ds) : new Promise((ss => ss({
          statusCode: 0,
          error: new Error(Sq)
        })))
      }
      _handleSurveyResponse(ss, ds) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: Sq
          }
        };
        const xs = ds.statusCode;
        if (200 !== xs || !ds.json) {
          const ss = `Surveys API could not be loaded, status: ${xs}`;
          return 0 !== xs ? wE.error(ss) : ds.error || wE.warn(ss), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: ss
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const fs = ds.json.surveys || [];
        return ss.kv.set({
          [Yj]: fs,
          [Xj]: Date.now()
        }), this._registerEventOrActionBasedSurveys(fs), {
          surveys: fs,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(ss) {
        var ds;
        const xs = ss.filter((ss => function(ss) {
          return !(!ss.start_date || ss.end_date)
        }(ss) && (fE(ss) || function(ss) {
          var ds;
          return !!(null === (ds = ss.conditions) || void 0 === ds || null === (ds = ds.actions) || void 0 === ds || null === (ds = ds.values) || void 0 === ds ? void 0 : ds.length)
        }(ss))));
        null === (ds = this._surveyEventReceiver) || void 0 === ds || ds.replace(xs)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var ss, ds;
        const xs = null === (ss = null !== (ds = this._client) && void 0 !== ds ? ds : this._initialClientState) || void 0 === ss ? void 0 : ss.kv.get(Xj);
        return vd(xs) && Date.now() - xs > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return vd(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(ss, ds) {
        var xs;
        const fs = {
          id: ss,
          current_iteration: null !== (xs = null == ds ? void 0 : ds.iteration) && void 0 !== xs ? xs : null
        };
        LE(fs);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (ss) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(ss) {
        for (const ds of this._surveyCallbacks) try {
          if (!ss.isLoaded) return ds([], ss);
          this.getSurveys(ds)
        } catch (ss) {
          wE.error("Error in survey callback", ss)
        }
      }
      getActiveMatchingSurveys(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!Hd(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(ss, ds);
        wE.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(ss) {
        var ds, xs;
        if (this._disposed) return () => {};
        const fs = {
          callback: ss,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(fs), this._startActiveMatchingSurveyConditions();
        const Bs = null === (ds = null !== (xs = this._client) && void 0 !== xs ? xs : this._initialClientState) || void 0 === ds ? void 0 : ds.kv.get(Yj);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !Bs && !Hd(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(fs, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(fs), () => {
          var ss;
          fs.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((ss => ss !== fs)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (ss = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === ss || ss.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var ss, ds, xs;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (ss = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== ss || (this._activeMatchingSurveyConditionsUnsubscribe = null === (ds = (xs = this._configSource).onMatchingConditionsChanged) || void 0 === ds ? void 0 : ds.call(xs, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(ss, ds) {
        if (this._disposed || !ss.active) return;
        const xs = ++ss.revision,
          fs = fs => {
            if (!this._disposed && ss.active && xs === ss.revision) try {
              const xs = null != ds ? ds : {
                  isLoaded: !0
                },
                Bs = JSON.stringify([fs, xs]);
              if (Bs === ss.lastResult) return;
              ss.lastResult = Bs, ss.callback(fs, xs)
            } catch (ss) {
              wE.error("Error in active matching surveys callback", ss)
            }
          };
        try {
          ds && !ds.isLoaded ? fs([]) : this.getActiveMatchingSurveys(fs)
        } catch (ss) {
          wE.error("Error in active matching surveys callback", ss)
        }
      }
      _getSurveyById(ss) {
        let ds = null;
        return this.getSurveys((xs => {
          var fs;
          ds = null !== (fs = xs.find((ds => ds.id === ss))) && void 0 !== fs ? fs : null
        })), ds
      }
      _checkSurveyEligibility(ss) {
        if (Hd(this._surveyManager)) return {
          eligible: !1,
          reason: Sq
        };
        const ds = "string" == typeof ss ? this._getSurveyById(ss) : ss;
        return ds ? this._surveyManager.checkSurveyEligibility(ds) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(ss) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (Hd(this._surveyManager)) return {
          eligible: !1,
          reason: Sq
        };
        const ds = "string" == typeof ss ? this._getSurveyById(ss) : ss;
        return ds ? this._surveyManager.checkSurveyRenderability(ds) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(ss) {
        if (Hd(this._surveyManager)) return wE.warn("init was not called"), {
          visible: !1,
          disabledReason: Sq
        };
        const ds = this._checkSurveyRenderability(ss);
        return {
          visible: ds.eligible,
          disabledReason: ds.reason
        }
      }
      canRenderSurveyAsync(ss, ds) {
        return Hd(this._surveyManager) ? (wE.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: Sq
        })) : new Promise((xs => {
          this.getSurveys((ds => {
            var fs;
            const Bs = null !== (fs = ds.find((ds => ds.id === ss))) && void 0 !== fs ? fs : null;
            if (Bs) {
              const ss = this._checkSurveyRenderability(Bs);
              xs({
                visible: ss.eligible,
                disabledReason: ss.reason
              })
            } else xs({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), ds)
        }))
      }
      renderSurvey(ss, ds, xs) {
        var fs;
        if (!this._configSource.isCapturing()) return;
        if (Hd(this._surveyManager)) return void wE.warn("init was not called");
        const Bs = "string" == typeof ss ? this._getSurveyById(ss) : ss;
        if (!(null == Bs ? void 0 : Bs.id)) return void wE.warn("Survey not found");
        if (!VE.includes(Bs.type)) return void wE.warn(`Surveys of type ${Bs.type} cannot be rendered in the app`);
        const Gs = null == jd ? void 0 : jd.querySelector(ds);
        if (Gs) {
          if (null === (fs = Bs.appearance) || void 0 === fs ? void 0 : fs.surveyPopupDelaySeconds) {
            wE.info(`Rendering survey ${Bs.id} with delay of ${Bs.appearance.surveyPopupDelaySeconds} seconds`);
            const ss = setTimeout((() => {
              var ds, fs;
              this._renderTimeouts.delete(ss), !this._disposed && this._configSource.isCapturing() && (wE.info(`Rendering survey ${Bs.id} with delay of ${null===(ds=Bs.appearance)||void 0===ds?void 0:ds.surveyPopupDelaySeconds} seconds`), null === (fs = this._surveyManager) || void 0 === fs || fs.renderSurvey(Bs, Gs, xs), wE.info(`Survey ${Bs.id} rendered`))
            }), 1e3 * Bs.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(ss)
          }
          this._surveyManager.renderSurvey(Bs, Gs, xs)
        } else wE.warn("Survey element not found")
      }
      displaySurvey(ss, ds) {
        var xs;
        if (!this._configSource.isCapturing()) return;
        if (Hd(this._surveyManager)) return void wE.warn("init was not called");
        const fs = this._getSurveyById(ss);
        if (!fs) return void wE.warn("Survey not found");
        let Bs = fs;
        if ((null === (xs = fs.appearance) || void 0 === xs ? void 0 : xs.surveyPopupDelaySeconds) && ds.ignoreDelay && (Bs = gf(gf({}, fs), {}, {
            appearance: gf(gf({}, fs.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), ds.displayType !== TX && ds.initialResponses && wE.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === ds.ignoreConditions) {
          const ss = this._checkSurveyEligibility(fs);
          if (!ss.eligible) return void wE.warn("Survey is not eligible to be displayed: ", ss.reason)
        }
        ds.displayType !== yX ? this._surveyManager.handlePopoverSurvey(Bs, ds) : this.renderSurvey(Bs, ds.selector, ds.properties)
      }
      cancelPendingSurvey(ss) {
        Hd(this._surveyManager) ? wE.warn("init was not called") : this._surveyManager.cancelSurvey(ss)
      }
      handlePageUnload() {
        var ss, ds;
        null === (ss = this._surveyManager) || void 0 === ss || null === (ds = ss.handlePageUnload) || void 0 === ds || ds.call(ss)
      }
    };

    function cq(ss, ds, xs) {
      if (Hd(ss)) return !1;
      switch (xs) {
        case "exact":
          return ss === ds;
        case "contains": {
          const xs = ds.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(xs, "i").test(ss)
        }
        case "regex":
          try {
            return new RegExp(ds).test(ss)
          } catch (ss) {
            return !1
          }
        default:
          return !1
      }
    }
    var Hq = class {
        constructor(ss) {
          this._instance = ss, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new tr, this._checkStep = (ss, ds) => this._checkStepEvent(ss, ds) && this._checkStepUrl(ss, ds) && this._checkStepElement(ss, ds) && this._checkStepProperties(ss, ds), this._checkStepEvent = (ss, ds) => !(null == ds ? void 0 : ds.event) || (null == ss ? void 0 : ss.event) === (null == ds ? void 0 : ds.event)
        }
        init() {
          var ss, ds;
          Sd(null === (ss = this._instance) || void 0 === ss ? void 0 : ss._addCaptureHook) || (this._captureHookUnsubscribe = null === (ds = this._instance) || void 0 === ds ? void 0 : ds._addCaptureHook(((ss, ds) => {
            this.on(ss, ds)
          })))
        }
        dispose() {
          var ss, ds;
          null === (ss = this._captureHookUnsubscribe) || void 0 === ss || ss.call(this), this._captureHookUnsubscribe = void 0, null === (ds = this._instance) || void 0 === ds || null === (ds = ds.autocapture) || void 0 === ds || ds.setElementSelectors(new Set, this), this._debugEventEmitter = new tr
        }
        register(ss) {
          var ds, xs;
          if (!Sd(null === (ds = this._instance) || void 0 === ds ? void 0 : ds._addCaptureHook) && (ss.forEach((ss => {
              var ds;
              this._actionRegistry.add(ss), null === (ds = ss.steps) || void 0 === ds || ds.forEach((ss => {
                this._actionEvents.add((null == ss ? void 0 : ss.event) || "")
              }))
            })), null === (xs = this._instance) || void 0 === xs ? void 0 : xs.autocapture)) {
            const ss = new Set;
            this._actionRegistry.forEach((ds => {
              var xs;
              null === (xs = ds.steps) || void 0 === xs || xs.forEach((ds => {
                (null == ds ? void 0 : ds.selector) && ss.add(ds.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(ss, this)
          }
        }
        replace(ss) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(ss)
        }
        on(ss, ds) {
          null != ds && 0 != ss.length && (this._actionEvents.has(ss) || this._actionEvents.has(ds.event)) && this._actionRegistry.forEach((ss => {
            this._checkAction(ds, ss) && this._debugEventEmitter.emit("actionCaptured", ss.name)
          }))
        }
        _addActionHook(ss) {
          this.onAction("actionCaptured", (ds => ss(ds)))
        }
        _checkAction(ss, ds) {
          if (null == (null == ds ? void 0 : ds.steps)) return !1;
          for (const xs of ds.steps)
            if (this._checkStep(ss, xs)) return !0;
          return !1
        }
        onAction(ss, ds) {
          return this._debugEventEmitter.on(ss, ds)
        }
        _checkStepUrl(ss, ds) {
          if (null == ds ? void 0 : ds.url) {
            var xs;
            const fs = null == ss || null === (xs = ss.properties) || void 0 === xs ? void 0 : xs.$current_url;
            if (!fs || "string" != typeof fs) return !1;
            if (!cq(fs, ds.url, ds.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(ss, ds) {
          return !!this._checkStepHref(ss, ds) && !!this._checkStepText(ss, ds) && !!this._checkStepSelector(ss, ds)
        }
        _checkStepHref(ss, ds) {
          var xs;
          if (!(null == ds ? void 0 : ds.href)) return !0;
          const fs = this._getElementsList(ss);
          if (fs.length > 0) return fs.some((ss => cq(ss.href, ds.href, ds.href_matching || "exact")));
          const Bs = (null == ss || null === (xs = ss.properties) || void 0 === xs ? void 0 : xs.$elements_chain) || "";
          return !!Bs && cq(function(ss) {
            const ds = ss.match(/(?::|")href="(.*?)"/);
            return ds ? ds[1] : ""
          }(Bs), ds.href, ds.href_matching || "exact")
        }
        _checkStepText(ss, ds) {
          var xs;
          if (!(null == ds ? void 0 : ds.text)) return !0;
          const fs = this._getElementsList(ss);
          if (fs.length > 0) return fs.some((ss => cq(ss.text, ds.text, ds.text_matching || "exact") || cq(ss.$el_text, ds.text, ds.text_matching || "exact")));
          const Bs = (null == ss || null === (xs = ss.properties) || void 0 === xs ? void 0 : xs.$elements_chain) || "";
          return !!Bs && (Gs = function(ss) {
            const ds = [],
              xs = /(?::|")text="(.*?)"/g;
            let fs;
            for (; !Hd(fs = xs.exec(ss));) ds.includes(fs[1]) || ds.push(fs[1]);
            return ds
          }(Bs), Ys = ds.text, Xs = ds.text_matching || "exact", Gs.some((ss => cq(ss, Ys, Xs))));
          var Gs, Ys, Xs
        }
        _checkStepSelector(ss, ds) {
          var xs, fs;
          if (!(null == ds ? void 0 : ds.selector)) return !0;
          const Bs = null == ss || null === (xs = ss.properties) || void 0 === xs ? void 0 : xs.$element_selectors;
          if (null == Bs ? void 0 : Bs.includes(ds.selector)) return !0;
          const Gs = (null == ss || null === (fs = ss.properties) || void 0 === fs ? void 0 : fs.$elements_chain) || "";
          if (ds.selector_regex && Gs) try {
            return new RegExp(ds.selector_regex).test(Gs)
          } catch (ss) {
            return !1
          }
          return !1
        }
        _getElementsList(ss) {
          var ds;
          return null == (null == ss || null === (ds = ss.properties) || void 0 === ds ? void 0 : ds.$elements) ? [] : null == ss ? void 0 : ss.properties.$elements
        }
        _checkStepProperties(ss, ds) {
          return !(null == ds ? void 0 : ds.properties) || 0 === ds.properties.length || YE(ds.properties.reduce(((ss, ds) => {
            const xs = ud(ds.value) ? ds.value.map(String) : null != ds.value ? [String(ds.value)] : [];
            return ss[ds.key] = {
              values: xs,
              operator: ds.operator || "exact"
            }, ss
          }), {}), null == ss ? void 0 : ss.properties)
        }
      },
      vq = class {
        constructor(ss, ds) {
          var xs, fs;
          this._pendingActivatedItems = [], this._instance = ss, this._onActivationChanged = ds, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (xs = this._instance) || void 0 === xs || null === (fs = xs.onSessionId) || void 0 === fs ? void 0 : fs.call(xs, (ss => this._onSessionIdChanged(ss)))
        }
        _shouldPersistArmedActivation(ss) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(ss) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(ss, ds) {
          return !!ss && YE(ss.propertyFilters, null == ds ? void 0 : ds.properties)
        }
        _buildEventToItemMap(ss, ds) {
          const xs = new Map;
          return ss.forEach((ss => {
            var fs;
            null === (fs = ss.conditions) || void 0 === fs || null === (fs = fs[ds]) || void 0 === fs || null === (fs = fs.values) || void 0 === fs || fs.forEach((ds => {
              if (null == ds ? void 0 : ds.name) {
                const fs = xs.get(ds.name) || [];
                fs.push(ss.id), xs.set(ds.name, fs)
              }
            }))
          })), xs
        }
        _getMatchingItems(ss, ds, xs) {
          const fs = (xs === uX ? this._eventToItems : this._cancelEventToItems).get(ss);
          let Bs = [];
          return this._getItems((ss => {
            Bs = ss.filter((ss => null == fs ? void 0 : fs.includes(ss.id)))
          })), Bs.filter((fs => {
            var Bs;
            const Gs = null === (Bs = fs.conditions) || void 0 === Bs || null === (Bs = Bs[xs]) || void 0 === Bs || null === (Bs = Bs.values) || void 0 === Bs ? void 0 : Bs.find((ds => ds.name === ss));
            return this._doesEventMatchFilter(Gs, ds)
          }))
        }
        register(ss) {
          this._register(ss, !1)
        }
        replace(ss) {
          this._register(ss, !0)
        }
        _register(ss, ds) {
          var xs;
          Sd(null === (xs = this._instance) || void 0 === xs ? void 0 : xs._addCaptureHook) || (this._setupEventBasedItems(ss, ds), this._setupActionBasedItems(ss, ds))
        }
        _setupActionBasedItems(ss, ds) {
          const xs = ss.filter((ss => {
            var ds;
            return null === (ds = ss.conditions) || void 0 === ds || null === (ds = ds.actions) || void 0 === ds || null === (ds = ds.values) || void 0 === ds ? void 0 : ds.length
          }));
          var fs;
          if (ds && this._actionToItems.clear(), 0 === xs.length) return void(ds && (null === (fs = this._actionMatcher) || void 0 === fs || fs.replace([])));
          this._actionMatcher || (this._actionMatcher = new Hq(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((ss => this.onAction(ss))));
          const Bs = [];
          xs.forEach((ss => {
            var ds;
            null === (ds = ss.conditions) || void 0 === ds || null === (ds = ds.actions) || void 0 === ds || ds.values.forEach((ds => {
              if (Bs.push(ds), ds.name) {
                var xs;
                const fs = null !== (xs = this._actionToItems.get(ds.name)) && void 0 !== xs ? xs : [];
                fs.includes(ss.id) || fs.push(ss.id), this._actionToItems.set(ds.name, fs)
              }
            }))
          })), ds ? this._actionMatcher.replace(Bs) : this._actionMatcher.register(Bs)
        }
        _mergeItemMaps(ss, ds) {
          ds.forEach(((ds, xs) => {
            var fs;
            const Bs = null !== (fs = ss.get(xs)) && void 0 !== fs ? fs : [];
            ds.forEach((ss => {
              Bs.includes(ss) || Bs.push(ss)
            })), ss.set(xs, Bs)
          }))
        }
        _setupEventBasedItems(ss, ds) {
          var xs, fs;
          const Bs = ss.filter((ss => {
              var ds, xs;
              return (null === (ds = ss.conditions) || void 0 === ds ? void 0 : ds.events) && (null === (xs = ss.conditions) || void 0 === xs || null === (xs = xs.events) || void 0 === xs || null === (xs = xs.values) || void 0 === xs ? void 0 : xs.length) > 0
            })),
            Gs = ss.filter((ss => {
              var ds, xs;
              return (null === (ds = ss.conditions) || void 0 === ds ? void 0 : ds.cancelEvents) && (null === (xs = ss.conditions) || void 0 === xs || null === (xs = xs.cancelEvents) || void 0 === xs || null === (xs = xs.values) || void 0 === xs ? void 0 : xs.length) > 0
            })),
            Ys = this._buildEventToItemMap(ss, uX),
            Xs = this._buildEventToItemMap(ss, gX);
          ds ? (this._eventToItems = Ys, this._cancelEventToItems = Xs) : (this._mergeItemMaps(this._eventToItems, Ys), this._mergeItemMaps(this._cancelEventToItems, Xs)), (0 !== Bs.length || 0 !== Gs.length || ss.some((ss => {
            var ds;
            return null === (ds = ss.conditions) || void 0 === ds || null === (ds = ds.actions) || void 0 === ds || null === (ds = ds.values) || void 0 === ds ? void 0 : ds.length
          }))) && (null !== (xs = this._captureHookUnsubscribe) && void 0 !== xs || (this._captureHookUnsubscribe = null === (fs = this._instance) || void 0 === fs ? void 0 : fs._addCaptureHook(((ss, ds) => {
            this.onEvent(ss, ds)
          }))))
        }
        onEvent(ss, ds) {
          var xs, fs;
          const Bs = this._getLogger(),
            Gs = (null == ds || null === (xs = ds.properties) || void 0 === xs ? void 0 : xs.$survey_id) || (null == ds || null === (fs = ds.properties) || void 0 === fs ? void 0 : fs.$product_tour_id);
          if (Gs && this.getActivatedIds().includes(Gs)) {
            const xs = this._activationOutcome(ss, Gs, ds);
            if ("consume" === xs) return Bs.info("event consumed activated item, removing it", {
              event: ss,
              itemId: Gs
            }), void this._deactivateItems([Gs]);
            if ("persist" === xs) return Bs.info("shown item promoted to persisted activation", {
              event: ss,
              itemId: Gs
            }), this._persistActivation(Gs), void this._clearActivationTimestamps([Gs])
          }
          if (this._cancelEventToItems.has(ss)) {
            const xs = this._getMatchingItems(ss, ds, gX);
            xs.length > 0 && (Bs.info("cancel event matched, cancelling items", {
              event: ss,
              itemsToCancel: xs.map((ss => ss.id))
            }), this._deactivateItems(xs.map((ss => ss.id))), xs.forEach((ss => this._cancelPendingItem(ss.id))))
          }
          if (!this._eventToItems.has(ss)) return;
          Bs.info("event name matched", {
            event: ss,
            eventPayload: ds,
            items: this._eventToItems.get(ss)
          });
          const Ys = this._getMatchingItems(ss, ds, uX);
          this._activateItems(Ys.map((ss => ss.id)))
        }
        onAction(ss) {
          this._actionToItems.has(ss) && this._activateItems(this._actionToItems.get(ss) || [])
        }
        _activateItems(ss) {
          var ds, xs;
          if (0 === ss.length) return;
          const fs = !!(null === (ds = this._instance) || void 0 === ds || null === (xs = ds.get_session_id) || void 0 === xs ? void 0 : xs.call(ds)),
            Bs = [];
          for (const Gs of ss) fs && this._shouldPersistArmedActivation(Gs) ? this._persistActivation(Gs) && this._recordActivationTimestamp(Gs) : Bs.push(Gs);
          Bs.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...Bs])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(ss) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((ds => ds !== ss));
          const ds = this._getPersistedActivatedIds();
          return !ds.includes(ss) && (this._setActivatedItems([...ds, ss]), this._stampActivationSession(), !0)
        }
        _deactivateItems(ss) {
          const ds = new Set(ss);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((ss => !ds.has(ss)));
          const xs = this._getRawPersistedActivatedIds(),
            fs = xs.filter((ss => !ds.has(ss)));
          fs.length !== xs.length && (this._setActivatedItems(fs), 0 === fs.length && this._clearActivationSession()), this._clearActivationTimestamps(ss), this._notifyActivationChanged()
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
          const ds = this._getActivationTimestampsKey();
          if (!ds) return {};
          const xs = null === (ss = this._instance) || void 0 === ss || null === (ss = ss.persistence) || void 0 === ss ? void 0 : ss.props[ds];
          return xs && "object" == typeof xs ? xs : {}
        }
        _recordActivationTimestamp(ss) {
          if (!this._getActivationTimestampsKey()) return;
          const ds = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(gf(gf({}, ds), {}, {
            [ss]: Date.now()
          }))
        }
        _clearActivationTimestamps(ss) {
          if (!this._getActivationTimestampsKey()) return;
          const ds = this._getRawActivationTimestamps(),
            xs = {};
          let fs = !1;
          for (const [Bs, Gs] of Object.entries(ds)) ss.includes(Bs) ? fs = !0 : xs[Bs] = Gs;
          fs && (Rd(xs) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(xs))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(ss) {
          if (!this._getPersistedActivatedIds().includes(ss)) return;
          const ds = this._getRawActivationTimestamps()[ss];
          return vd(ds) ? ds : void 0
        }
        _getRawPersistedActivatedIds() {
          var ss;
          const ds = this._getActivatedKey();
          return (null === (ss = this._instance) || void 0 === ss || null === (ss = ss.persistence) || void 0 === ss ? void 0 : ss.props[ds]) || []
        }
        _getPersistedActivatedIds() {
          var ss, ds, xs;
          const fs = this._getRawPersistedActivatedIds();
          if (0 === fs.length) return [];
          const Bs = null === (ss = this._instance) || void 0 === ss || null === (ss = ss.persistence) || void 0 === ss ? void 0 : ss.props[this._getActivatedSessionKey()],
            Gs = null === (ds = this._instance) || void 0 === ds || null === (xs = ds.get_session_id) || void 0 === xs ? void 0 : xs.call(ds);
          return Gs && Bs === Gs ? fs : []
        }
        _stampActivationSession() {
          var ss, ds;
          const xs = null === (ss = this._instance) || void 0 === ss || null === (ds = ss.get_session_id) || void 0 === ds ? void 0 : ds.call(ss);
          xs && this._setActivatedSession(xs)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(ss) {
          var ds;
          const xs = null === (ds = this._instance) || void 0 === ds || null === (ds = ds.persistence) || void 0 === ds ? void 0 : ds.props[this._getActivatedSessionKey()];
          if (xs && xs !== ss) {
            const ss = this._getRawPersistedActivatedIds(),
              ds = this._getRawActivationTimestamps();
            ss.length > 0 && (this._setActivatedItems([]), ss.filter((ss => vd(ds[ss]))).forEach((ss => this._cancelPendingItem(ss)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), ss.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((ss => !this._isItemPermanentlyIneligible(ss)))
        }
        dispose() {
          var ss, ds, xs;
          null === (ss = this._sessionIdUnsubscribe) || void 0 === ss || ss.call(this), this._sessionIdUnsubscribe = void 0, null === (ds = this._captureHookUnsubscribe) || void 0 === ds || ds.call(this), this._captureHookUnsubscribe = void 0, null === (xs = this._actionMatcher) || void 0 === xs || xs.dispose(), this._actionMatcher = void 0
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
      Uq = class extends vq {
        constructor(ss, ds) {
          super(ss, ds)
        }
        _getActivatedKey() {
          return rj
        }
        _getActivatedSessionKey() {
          return Ej
        }
        _getActivationTimestampsKey() {
          return qj
        }
        _writeActivationTimestamps(ss) {
          var ds;
          null === (ds = this._instance) || void 0 === ds || null === (ds = ds.persistence) || void 0 === ds || ds.register({
            $surveys_activated_timestamps: ss
          })
        }
        _clearActivationTimestampsStore() {
          var ss;
          null === (ss = this._instance) || void 0 === ss || null === (ss = ss.persistence) || void 0 === ss || ss.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(ss) {
          var ds;
          let xs;
          this._getItems((ds => {
            xs = ds.find((ds => ds.id === ss))
          }));
          const fs = null == xs || null === (ds = xs.appearance) || void 0 === ds ? void 0 : ds.surveyPopupDelaySeconds;
          return vd(fs) && fs > 0
        }
        _getShownEventName() {
          return bX
        }
        _getItems(ss) {
          var ds;
          null === (ds = this._instance) || void 0 === ds || ds.getSurveys(ss)
        }
        _cancelPendingItem(ss) {
          var ds;
          null === (ds = this._instance) || void 0 === ds || ds.cancelPendingSurvey(ss)
        }
        _getLogger() {
          return wE
        }
        _setActivatedItems(ss) {
          var ds;
          null === (ds = this._instance) || void 0 === ds || null === (ds = ds.persistence) || void 0 === ds || ds.register({
            $surveys_activated: ss
          })
        }
        _setActivatedSession(ss) {
          var ds;
          null === (ds = this._instance) || void 0 === ds || null === (ds = ds.persistence) || void 0 === ds || ds.register({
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
        _activationOutcome(ss, ds, xs) {
          var fs;
          if (ss === cX && !1 === (null == xs || null === (fs = xs.properties) || void 0 === fs ? void 0 : fs.$survey_completed)) return "ignore";
          let Bs;
          return this._getItems((ss => {
            Bs = ss.find((ss => ss.id === ds))
          })), !Bs || function(ss) {
            var ds;
            return fE(ss) && !!(null === (ds = ss.conditions) || void 0 === ds || null === (ds = ds.events) || void 0 === ds ? void 0 : ds.repeatedActivation) || "always" === ss.schedule
          }(Bs) ? ss === bX ? "consume" : "ignore" : ss === bX ? "persist" : ss === WX || ss === cX ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      Tq = class {
        constructor(ss) {
          this._instance = ss
        }
        initialize() {}
        get(ss) {
          if ("string" == typeof ss) return this._instance.get_property(ss);
          const ds = {};
          for (const xs of ss) {
            const ss = this._instance.get_property(xs);
            Sd(ss) || (ds[xs] = ss)
          }
          return ds
        }
        set(ss, ds) {
          this._instance.register("string" == typeof ss ? {
            [ss]: ds
          } : ss)
        }
        remove(ss) {
          "string" != typeof ss ? ss.forEach((ss => this._instance.unregister(ss))) : this._instance.unregister(ss)
        }
      },
      yq = class {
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
          const ss = null == Xd ? void 0 : Xd.__PosthogExtensions__;
          if (!ss) return;
          const {
            generateSurveys: ds,
            loadExternalDependency: xs
          } = ss;
          return {
            generateSurveys: ds ? ss => ds(this._instance, ss) : void 0,
            loadExternalDependency: xs ? ss => xs(this._instance, "surveys", ss) : void 0
          }
        }
        createEventReceiver(ss) {
          return new Uq(this._instance, ss)
        }
        onMatchingConditionsChanged(ss) {
          const ds = this._instance._addCaptureHook((ds => {
              "$pageview" !== ds && ds !== bX && ds !== WX && ds !== cX || ss()
            })),
            xs = () => ss();
          sG(hj, "PHSurveyShown", xs);
          let fs = !1;
          const Bs = this._instance.onFeatureFlags((() => {
            fs && ss()
          }));
          return fs = !0, () => {
            fs = !1, ds(), Bs(), null == hj || hj.removeEventListener("PHSurveyShown", xs)
          }
        }
      };
    const Zq = (null == hj ? void 0 : hj.location) ? kY(hj.location.hash, "__posthog") || kY(location.hash, "state") : null,
      Cq = "_postHogToolbarParams",
      Aq = mB("[Toolbar]"),
      zq = mB("[FeatureFlags]"),
      aq = mB("[FeatureFlags]", {
        debugEnabled: !0
      }),
      lq = "\" failed. Feature flags didn't load in time.",
      oq = [502, 504],
      mq = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      Iq = "connection_error",
      Qq = ss => {
        const ds = {};
        for (let xs = 0; ss.length > xs; xs++) ds[ss[xs]] = !0;
        return ds
      },
      kq = ss => {
        const ds = {};
        for (const [xs, fs] of PB(ss || {})) fs && (ds[xs] = fs);
        return ds
      };
    var Pq = class {
      constructor(ss) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = zq, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const ss = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, ss && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var ss, ds;
          const xs = this._refreshIntervalMs,
            fs = null !== (ss = this._dueRefreshIntervalMs) && void 0 !== ss ? ss : xs;
          Sd(xs) || Sd(fs) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (ds = this._lastRefreshAt) && void 0 !== ds ? ds : 0) < fs || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? xs : Math.min(2 * fs, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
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
        return this._initializingClient = ss, this._logger = ss.logger.createLogger("[FeatureFlags]"), Rq(ss.kv.initialize(), (() => {
          this._initializingClient === ss && (this._initializingClient = void 0, this._client = ss, this._finishSetup(ss))
        }))
      }
      _finishSetup(ss) {
        var ds;
        if (this._client === ss) return this._window && sG(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = ss.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (ds = this._crossTabPersistence) || void 0 === ds ? void 0 : ds.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var ss;
        const ds = this._config.refreshIntervalMs,
          xs = !this._config.remoteRequestsDisabled && this._document && !Sd(ds) && ds > 0 ? ds : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = xs), xs !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), Sd(xs) || (this._refreshIntervalMs = xs, this._dueRefreshIntervalMs = xs, this._scheduleNextRefresh(), (null === (ss = this._document) || void 0 === ss ? void 0 : ss.addEventListener) && (sG(this._document, gs, this._onVisibilityChange), IB(mq, (ss => {
          sG(this._document, ss, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        Sd(this._refreshIntervalMs) || (Sd(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var ss, ds;
        Sd(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (ss = this._document) || void 0 === ss || null === (ds = ss.removeEventListener) || void 0 === ds || ds.call(ss, "visibilitychange", this._onVisibilityChange), IB(mq, (ss => {
          var ds, xs;
          null === (ds = this._document) || void 0 === ds || null === (xs = ds.removeEventListener) || void 0 === xs || xs.call(ds, ss, this._onUserInteraction, {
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
        var ss, ds, xs;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "Wj"), this._settleReloads(this._activeReloads, "Wj"), this._client && (this._clearDebouncer(), null === (ss = this._dynamicProperties) || void 0 === ss || ss.dispose(), this._dynamicProperties = void 0, null === (ds = this._crossTabPersistenceUnsubscribe) || void 0 === ds || ds.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (xs = this._window) || void 0 === xs || xs.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(ss) {
        var ds;
        return this._bootstrapState && ss in this._bootstrapState ? this._bootstrapState[ss] : null === (ds = this._client) || void 0 === ds ? void 0 : ds.kv.get(ss)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var ss;
        return !Sd(null === (ss = this._client) || void 0 === ss ? void 0 : ss.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(ss) {
        this._persist((() => {
          var ds;
          return null === (ds = this._client) || void 0 === ds ? void 0 : ds.kv.set(ss)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(ss, ds, xs) {
        if (!this._crossTabPersistence || !ss.$enabled_feature_flags) return;
        const fs = this._prop("$enabled_feature_flags") || {},
          Bs = ss.$enabled_feature_flags || {},
          Gs = ds.flags || ds.featureFlags,
          Ys = ds.flags ? Object.entries(ds.flags).filter((ss => {
            let [, ds] = ss;
            return !(null == ds ? void 0 : ds.failed)
          })).map((ss => {
            let [ds] = ss;
            return ds
          })) : [],
          Es = !!ds.errorsWhileComputingFlags && !!ds.flags,
          Ls = Es ? Ys : xs && !ud(Gs) ? Object.keys(Gs || {}) : Array.from(new Set([...Object.keys(fs), ...Object.keys(Bs)])),
          Vs = this._prop("$feature_flag_payloads") || {},
          Fs = ss.$feature_flag_payloads || {},
          is = Es || xs ? Ls : Array.from(new Set([...Object.keys(Vs), ...Object.keys(Fs)])),
          ps = !Es && !xs,
          us = !!ps || Ls,
          gs = !!ps || is,
          es = {
            [Xs]: us,
            [ws]: us,
            [Os]: gs
          };
        ss.$feature_flag_details && (es[rs] = us);
        for (const Xs of [Ns, qs, Ks]) Sd(ss[Xs]) || (es[Xs] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(es)
      }
      _remove(ss) {
        this._persist((() => {
          var ds;
          return null === (ds = this._client) || void 0 === ds ? void 0 : ds.kv.remove(ss)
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
        for (const fs of [Xs, Os, Ns, ps]) {
          const ds = this._prop(fs);
          Sd(ds) || (ss[fs] = ds)
        }
        this._baseEventProperties = ss;
        const ds = gf({}, ss),
          xs = this._prop(ws);
        if (xs)
          for (const [fs, Bs] of Object.entries(xs)) ds[`$feature/${fs}`] = Bs;
        this._eventPropertiesWithFlagValues = ds
      }
      _isCacheStale() {
        const ss = this._config.cacheTtlMs;
        if (!ss || 0 >= ss) return !1;
        const ds = this._prop(qs);
        return "number" != typeof ds || Date.now() - ds > ss
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const ss = this._config.evaluationContexts;
        return (null == ss ? void 0 : ss.length) ? ss.filter((ss => {
          const ds = ss && "string" == typeof ss && ss.trim().length > 0;
          return ds || this._logger.error("Invalid evaluation context found:", ss, "Expected non-empty string"), ds
        })) : []
      }
      _getValidFlagKeys() {
        const ss = this._config.flagKeys;
        if (!Sd(ss)) return ss.filter((ss => {
          const ds = ss && "string" == typeof ss && ss.trim().length > 0;
          return ds || this._logger.error("Invalid flag key found:", ss, "Expected non-empty string"), ds
        }))
      }
      initialize() {
        var ss, ds;
        const xs = this._config,
          fs = null !== (ss = null === (ds = xs.bootstrap) || void 0 === ds ? void 0 : ds.featureFlags) && void 0 !== ss ? ss : {};
        if (Object.keys(fs).length) {
          var Bs, Gs;
          const ss = null !== (Bs = null === (Gs = xs.bootstrap) || void 0 === Gs ? void 0 : Gs.featureFlagPayloads) && void 0 !== Bs ? Bs : {},
            ds = Object.keys(fs).filter((ss => !Sd(fs[ss]))).reduce(((ss, ds) => (ss[ds] = fs[ds], ss)), {}),
            Ys = Object.keys(ss).filter((ss => ds[ss])).reduce(((ds, xs) => (ds[xs] = ss[xs], ds)), {});
          return this._receivedFeatureFlags({
            featureFlags: ds,
            featureFlagPayloads: Ys
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(ss, ds, xs) {
        var fs, Bs;
        const Gs = (null == xs ? void 0 : xs.merge) && null !== (fs = this._prop("$enabled_feature_flags")) && void 0 !== fs ? fs : {},
          Ys = (null == xs ? void 0 : xs.merge) && null !== (Bs = this._prop("$feature_flag_payloads")) && void 0 !== Bs ? Bs : {},
          Xs = gf(gf({}, Gs), ss),
          rs = gf(gf({}, Ys), ds),
          Es = {};
        for (const [qs, Ns] of Object.entries(Xs)) Es[qs] = {
          key: qs,
          enabled: iJ(Ns),
          variant: OJ(Ns),
          reason: void 0,
          metadata: Sd(null == rs ? void 0 : rs[qs]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: rs[qs]
          }
        };
        this._receivedFeatureFlags({
          flags: Es
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const ss = this._prop(rs),
          ds = this._prop(ps),
          xs = this._prop(us);
        if (!xs && !ds) return ss || {};
        const fs = kB({}, ss || {}),
          Bs = [...new Set([...Object.keys(xs || {}), ...Object.keys(ds || {})])];
        for (const Xs of Bs) {
          var Gs, Ys;
          const ss = fs[Xs],
            Bs = null == ds ? void 0 : ds[Xs],
            rs = Sd(Bs) ? null !== (Gs = null == ss ? void 0 : ss.enabled) && void 0 !== Gs && Gs : !!Bs,
            Es = Sd(Bs) ? null == ss ? void 0 : ss.variant : "string" == typeof Bs ? Bs : void 0,
            qs = null == xs ? void 0 : xs[Xs],
            Ns = gf(gf({}, ss), {}, {
              enabled: rs,
              variant: rs ? null != Es ? Es : null == ss ? void 0 : ss.variant : void 0
            });
          rs !== (null == ss ? void 0 : ss.enabled) && (Ns.original_enabled = null == ss ? void 0 : ss.enabled), Es !== (null == ss ? void 0 : ss.variant) && (Ns.original_variant = null == ss ? void 0 : ss.variant), qs && (Ns.metadata = gf(gf({}, null == ss ? void 0 : ss.metadata), {}, {
            payload: qs,
            original_payload: null == ss || null === (Ys = ss.metadata) || void 0 === Ys ? void 0 : Ys.payload
          })), fs[Xs] = Ns
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: ss,
          overriddenPayloads: xs,
          finalDetails: fs
        }), this._override_warning = !0), fs
      }
      getAllFeatureFlags() {
        const ss = this.getFlagVariants(),
          ds = this.getFlagPayloads();
        return Object.keys(ss).map((xs => {
          const fs = ss[xs];
          return {
            key: xs,
            enabled: iJ(fs),
            variant: OJ(fs),
            payload: FJ(ds[xs])
          }
        }))
      }
      getFlagVariants() {
        const ss = this._prop(ws),
          ds = this._prop(ps);
        if (!ds) return ss || {};
        const xs = kB({}, ss || {}),
          fs = Object.keys(ds);
        for (let Bs = 0; fs.length > Bs; Bs++) xs[fs[Bs]] = ds[fs[Bs]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: ss,
          overriddenFlags: ds,
          finalFlags: xs
        }), this._override_warning = !0), xs
      }
      getFlagPayloads() {
        const ss = this._prop(Os),
          ds = this._prop(us);
        if (!ds) return ss || {};
        const xs = kB({}, ss || {}),
          fs = Object.keys(ds);
        for (let Bs = 0; fs.length > Bs; Bs++) xs[fs[Bs]] = ds[fs[Bs]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: ss,
          overriddenPayloads: ds,
          finalPayloads: xs
        }), this._override_warning = !0), xs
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
      _settleReloads(ss, ds) {
        ss.forEach((ss => ss({
          status: ds
        }))), ss.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(ss) {
        return this._reloadingHandlers.push(ss), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((ds => ds !== ss))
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
        this._remove(Fs)
      }
      _callFlagsEndpoint(ss) {
        var ds;
        this._clearDebouncer();
        const xs = this._client;
        if (!xs || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const fs = {
          token: xs.projectToken,
          distinct_id: xs.distinctId,
          groups: xs.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: gf(gf(gf({}, xs.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: xs.library.name,
            $lib_version: xs.library.version
          }),
          group_properties: this._prop(Ls),
          timezone: AY()
        };
        Sd(xs.deviceId) || (fs.$device_id = xs.deviceId), ((null == ss ? void 0 : ss.disableFlags) || this._config.featureFlagsDisabled) && (fs.disable_flags = !0);
        const Bs = this._getValidEvaluationEnvironments();
        Bs.length && (fs.evaluation_contexts = Bs);
        const Gs = this._getValidFlagKeys();
        Sd(Gs) || (fs.flag_keys = Gs);
        const Ys = this._config.onlyEvaluateSurveyFeatureFlags,
          Xs = "/flags/?v=2" + (Ys ? "&only_evaluate_survey_feature_flags=true" : ""),
          rs = this._requestGeneration,
          qs = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = qs, this._requestInFlight = !0;
        const Ns = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          Ks = ss => {
            var ds, xs;
            const Bs = null !== (ds = ss.json) && void 0 !== ds ? ds : {},
              Gs = 200 !== ss.statusCode;
            if (this._requestInFlight = !1, rs !== this._requestGeneration) return void Ns();
            if (this._trackStatusZeroReachability(ss.statusCode), Gs || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), fs.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(qs, "skipped");
            this._flagsLoadedFromRemote = !Gs;
            const Xs = [];
            ss.error ? Xs.push(ss.error instanceof Error && "AbortError" === ss.error.name ? "timeout" : ss.error instanceof Error ? Iq : "unknown_error") : 200 !== ss.statusCode && Xs.push(`api_error_${ss.statusCode}`), Bs.errorsWhileComputingFlags && Xs.push("errors_while_computing_flags");
            const Ks = !!(null === (xs = Bs.quotaLimited) || void 0 === xs ? void 0 : xs.includes("feature_flags"));
            Ks && Xs.push("quota_limited"), this._set({
              [Es]: Xs
            }), Ks ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : fs.disable_flags || this._receivedFeatureFlags(Bs, Gs, {
              partialResponse: Ys
            }), this._settleReloads(qs, fs.disable_flags ? "skipped" : Xs.length || !Bs.flags && !Bs.featureFlags ? "error" : "loaded"), Ns()
          },
          ws = ss => {
            this._requestInFlight = !1, rs === this._requestGeneration ? (this._set({
              [Es]: [Iq]
            }), this._logger.error("Feature flag request failed", ss), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(qs, "error"), Ns()) : Ns()
          };
        let Vs = null !== (ds = this._config.requestMaxRetries) && void 0 !== ds ? ds : 1;
        const Fs = () => Vs > 0 && rs === this._requestGeneration,
          is = () => {
            if (rs !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(qs, "skipped"), void Ns();
            try {
              xs.sendRequest(Xs, {
                target: "flags",
                method: "POST",
                body: fs,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((ss => {
                if ((ss => oq.includes(ss.statusCode) || (ss => 0 === ss.statusCode && ss.error instanceof Error && "AbortError" === ss.error.name)(ss))(ss) && Fs()) return Vs--, void setTimeout(is, 500);
                Ks(ss)
              })).catch(ws)
            } catch (ss) {
              ws(ss)
            }
          };
        is()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return aY(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(ss) {
        this._consecutiveStatusZeroFailures = lY(ss, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var xs;
        if (ds.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + ss + lq);
        if (this._checkAndTriggerStaleRefresh()) return;
        const fs = this.getFeatureFlagResult(ss, ds);
        return null !== (xs = null == fs ? void 0 : fs.variant) && void 0 !== xs ? xs : null == fs ? void 0 : fs.enabled
      }
      getFeatureFlagDetails(ss) {
        return this.getFlagsWithDetails()[ss]
      }
      getFeatureFlagPayload(ss) {
        const ds = this.getFeatureFlagResult(ss, {
          send_event: !1
        });
        return null == ds ? void 0 : ds.payload
      }
      getFeatureFlagResult(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (ds.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + ss + lq);
        if (this._checkAndTriggerStaleRefresh()) return;
        const xs = this.getFlagVariants(),
          fs = ss in xs,
          Bs = xs[ss],
          Gs = this.getFlagPayloads()[ss],
          Ys = String(Bs),
          Xs = this._prop("$feature_flag_request_id") || void 0,
          rs = this._prop("$feature_flag_evaluated_at") || void 0;
        let Es, qs = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var Ns;
          const ss = null === (Ns = this._client) || void 0 === Ns || null === (Ns = Ns.session) || void 0 === Ns ? void 0 : Ns.sessionId,
            ds = this._prop(is);
          ss && ss !== ds && (qs = {}, Es = ss)
        }
        if (!ds.send_event && "send_event" in ds) Es && this._set({
          [Fs]: qs,
          [is]: Es
        });
        else if (ss in qs && qs[ss].includes(Ys)) Es && this._set({
          [Fs]: qs,
          [is]: Es
        });
        else {
          var Ks, ws, Ls, Vs, Os, ps, us, gs, es, Rs, Ss, bs, Ws;
          ud(qs[ss]) ? qs[ss].push(Ys) : qs[ss] = [Ys], this._set(gf({
            [Fs]: qs
          }, Es ? {
            [is]: Es
          } : {}));
          const ds = this.getFeatureFlagDetails(ss),
            xs = [...null !== (Ks = this._prop("$feature_flag_errors")) && void 0 !== Ks ? Ks : []];
          Sd(Bs) && xs.push("flag_missing");
          const fs = {
            $feature_flag: ss,
            $feature_flag_response: Bs,
            $feature_flag_payload: null != Gs ? Gs : null,
            $feature_flag_request_id: Xs,
            $feature_flag_evaluated_at: rs,
            $feature_flag_bootstrapped_response: null !== (ws = null === (Ls = this._config.bootstrap) || void 0 === Ls || null === (Ls = Ls.featureFlags) || void 0 === Ls ? void 0 : Ls[ss]) && void 0 !== ws ? ws : null,
            $feature_flag_bootstrapped_payload: null !== (Vs = null === (Os = this._config.bootstrap) || void 0 === Os || null === (Os = Os.featureFlagPayloads) || void 0 === Os ? void 0 : Os[ss]) && void 0 !== Vs ? Vs : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          Sd(null == ds || null === (ps = ds.metadata) || void 0 === ps ? void 0 : ps.has_experiment) || (fs.$feature_flag_has_experiment = ds.metadata.has_experiment), Sd(null == ds || null === (us = ds.metadata) || void 0 === us ? void 0 : us.version) || (fs.$feature_flag_version = ds.metadata.version);
          const Ns = null !== (gs = null == ds || null === (es = ds.reason) || void 0 === es ? void 0 : es.description) && void 0 !== gs ? gs : null == ds || null === (Rs = ds.reason) || void 0 === Rs ? void 0 : Rs.code;
          Ns && (fs.$feature_flag_reason = Ns), (null == ds || null === (Ss = ds.metadata) || void 0 === Ss ? void 0 : Ss.id) && (fs.$feature_flag_id = ds.metadata.id), Sd(null == ds ? void 0 : ds.original_variant) && Sd(null == ds ? void 0 : ds.original_enabled) || (fs.$feature_flag_original_response = Sd(ds.original_variant) ? ds.original_enabled : ds.original_variant), (null == ds || null === (bs = ds.metadata) || void 0 === bs ? void 0 : bs.original_payload) && (fs.$feature_flag_original_payload = null == ds || null === (Ws = ds.metadata) || void 0 === Ws ? void 0 : Ws.original_payload), xs.length && (fs.$feature_flag_error = xs.join(",")), this._captureFeatureFlagCalled(fs)
        }
        return fs ? {
          key: ss,
          enabled: !!Bs,
          variant: "string" == typeof Bs ? Bs : void 0,
          payload: FJ(Gs)
        } : void 0
      }
      _captureFeatureFlagCalled(ss) {
        try {
          var ds;
          null === (ds = this._client) || void 0 === ds || ds.capture("$feature_flag_called", ss)
        } catch (ss) {
          this._logger.error("Failed to capture feature flag call", ss)
        }
      }
      getRemoteConfigPayload(ss, ds) {
        this._getRemoteConfigPayload(ss, ds)
      }
      _getRemoteConfigPayload(ss, ds) {
        var xs = this;
        return Pd((function*() {
          const fs = xs._client;
          if (!fs) return;
          const Bs = {
              distinct_id: fs.distinctId,
              token: fs.projectToken,
              person_properties: {
                $lib: fs.library.name,
                $lib_version: fs.library.version
              }
            },
            Gs = xs._getValidEvaluationEnvironments();
          Gs.length && (Bs.evaluation_contexts = Gs);
          const Ys = xs._getValidFlagKeys();
          let Xs;
          Sd(Ys) || (Bs.flag_keys = Ys);
          try {
            var rs;
            const ds = null === (rs = (yield fs.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: Bs,
              compression: xs._config.compression,
              sentAt: "body",
              timeoutMs: xs._config.requestTimeoutMs
            })).json) || void 0 === rs ? void 0 : rs.featureFlagPayloads;
            Xs = (null == ds ? void 0 : ds[ss]) || void 0
          } catch (ss) {
            return void xs._logger.error("Remote config feature flag request failed", ss)
          }
          try {
            ds(Xs)
          } catch (ss) {
            xs._logger.error("Remote config feature flag callback failed", ss)
          }
        }))()
      }
      isFeatureEnabled(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (ds.fresh && !this._flagsLoadedFromRemote) return ds.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + ss + lq), ds.defaultValue;
        const xs = this.getFeatureFlag(ss, ds);
        return Sd(xs) ? ds.defaultValue : !!xs
      }
      addFeatureFlagsHandler(ss) {
        this.featureFlagEventHandlers.push(ss)
      }
      removeFeatureFlagsHandler(ss) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((ds => ds !== ss))
      }
      receivedFeatureFlags(ss, ds, xs) {
        this._receivedFeatureFlags(ss, ds, xs)
      }
      _receivedFeatureFlags(ss, ds, xs) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const fs = function(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            Bs = arguments.length > 4 ? arguments[4] : void 0,
            Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : zq;
          const Ys = ((ss, ds) => {
              const xs = ss.flags;
              if (xs) {
                const ds = Object.fromEntries(Object.keys(xs).map((ss => {
                    var ds;
                    return [ss, null !== (ds = xs[ss].variant) && void 0 !== ds ? ds : xs[ss].enabled]
                  }))),
                  fs = Object.fromEntries(Object.keys(xs).filter((ss => xs[ss].enabled)).filter((ss => {
                    var ds;
                    return !Sd(null === (ds = xs[ss].metadata) || void 0 === ds ? void 0 : ds.payload)
                  })).map((ss => {
                    var ds;
                    return [ss, null === (ds = xs[ss].metadata) || void 0 === ds ? void 0 : ds.payload]
                  })));
                return gf(gf({}, ss), {}, {
                  featureFlags: ds,
                  featureFlagPayloads: fs
                })
              }
              return ss.featureFlags && ds.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), ss
            })(ss, Gs),
            Es = Ys.flags,
            Ls = Ys.featureFlags,
            Vs = Ys.featureFlagPayloads;
          if (!Ls) return;
          const Fs = ss.requestId,
            is = ss.evaluatedAt;
          if (ud(Ls)) {
            Gs.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const ss = {};
            if (Ls)
              for (let ds = 0; Ls.length > ds; ds++) ss[Ls[ds]] = !0;
            return {
              [Xs]: Ls,
              [ws]: ss,
              [Ks]: !1
            }
          }
          let ps = Ls,
            us = Vs,
            gs = Es;
          if (null == Bs ? void 0 : Bs.partialResponse) {
            const ss = Object.keys(ps),
              Bs = us || {};
            ps = gf(gf({}, ds), ps), us = gf(gf({}, xs), Bs), ss.forEach((ss => {
              ss in Bs || null == us || delete us[ss]
            })), gs = gf(gf({}, fs), gs)
          } else if (ss.errorsWhileComputingFlags)
            if (Es) {
              const ss = new Set(Object.keys(Es).filter((ss => {
                var ds;
                return !(null === (ds = Es[ss]) || void 0 === ds ? void 0 : ds.failed)
              })));
              ps = gf(gf({}, ds), Object.fromEntries(Object.entries(ps).filter((ds => {
                let [xs] = ds;
                return ss.has(xs)
              }))));
              const Bs = Object.fromEntries(Object.entries(us || {}).filter((ds => {
                let [xs] = ds;
                return ss.has(xs)
              })));
              us = gf(gf({}, xs), Bs), ss.forEach((ss => {
                ss in Bs || null == us || delete us[ss]
              })), gs = gf(gf({}, fs), Object.fromEntries(Object.entries(gs || {}).filter((ds => {
                let [xs] = ds;
                return ss.has(xs)
              }))))
            } else ps = gf(gf({}, ds), ps), us = gf(gf({}, xs), us), gs = gf(gf({}, fs), gs);
          return gf(gf({
            [Xs]: Object.keys(kq(ps)),
            [ws]: ps || {},
            [Os]: us || {},
            [rs]: gs || {},
            [Ks]: !0 === ss.minimalFlagCalledEvents
          }, Fs ? {
            [Ns]: Fs
          } : {}), is ? {
            [qs]: is
          } : {})
        }(ss, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), xs, this._logger);
        if (fs)
          if (!1 === (null == xs ? void 0 : xs.persist)) {
            const ss = !Sd(this._client.kv.get(ws));
            this._bootstrapState = fs, ss || this._set(fs)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(fs, ss, !!(null == xs ? void 0 : xs.partialResponse)), this._set(fs);
        else ds && this._fallBackToPersistedFlags();
        ds || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(ds)
      }
      override(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: ss,
          suppressWarning: ds
        })
      }
      overrideFeatureFlags(ss) {
        this._overrideFeatureFlags(ss)
      }
      _overrideFeatureFlags(ss) {
        if (this._client) {
          if (!1 === ss) return this._remove([ps, us]), this._fireFeatureFlagsCallbacks(), void aq.info("All overrides cleared");
          if (ud(ss)) return this._set({
            [ps]: Qq(ss)
          }), this._fireFeatureFlagsCallbacks(), void aq.info("Flag overrides set", {
            flags: ss
          });
          if (ss && "object" == typeof ss && ("flags" in ss || "payloads" in ss)) {
            var ds;
            const xs = ss;
            this._override_warning = Boolean(null !== (ds = xs.suppressWarning) && void 0 !== ds && ds);
            const fs = {},
              Bs = xs.flags,
              Gs = xs.payloads;
            return Bs && (fs[ps] = ud(Bs) ? Qq(Bs) : Bs), Gs && (fs[us] = Gs), Object.keys(fs).length && this._set(fs), !1 === Bs && !1 === Gs ? this._remove([ps, us]) : !1 === Bs ? this._remove(ps) : !1 === Gs && this._remove(us), this._fireFeatureFlagsCallbacks(), !1 === Bs ? aq.info("Flag overrides cleared") : Bs && aq.info("Flag overrides set", {
              flags: Bs
            }), void(!1 === Gs ? aq.info("Payload overrides cleared") : Gs && aq.info("Payload overrides set", {
              payloads: Gs
            }))
          }
          if (ss && "object" == typeof ss) return this._set({
            [ps]: ss
          }), this._fireFeatureFlagsCallbacks(), void aq.info("Flag overrides set", {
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
            flags: ds,
            flagVariants: xs
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            ss(ds, xs)
          } catch (ss) {
            this._logger.error("Error while running feature flags callback", ss)
          }
        }
        return () => this.removeFeatureFlagsHandler(ss)
      }
      updateEarlyAccessFeatureEnrollment(ss, ds, xs) {
        var fs;
        const Bs = (this._prop("$early_access_features") || []).find((ds => ds.flagKey === ss)),
          Gs = {
            [`$feature_enrollment/${ss}`]: ds
          },
          Ys = {
            $feature_flag: ss,
            $feature_enrollment: ds,
            $set: Gs
          };
        Bs && (Ys.$early_access_feature_name = Bs.name), xs && (Ys.$feature_enrollment_stage = xs);
        const rs = gf(gf({}, this.getFlagVariants()), {}, {
          [ss]: ds
        });
        null === (fs = this._crossTabPersistence) || void 0 === fs || fs.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [ss],
          $enabled_feature_flags: [ss],
          $stored_person_properties: Object.keys(Gs)
        }), this._set({
          [Xs]: Object.keys(kq(rs)),
          [ws]: rs,
          [Vs]: gf(gf({}, this._prop("$stored_person_properties") || {}), Gs)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var Es;
          null === (Es = this._client) || void 0 === Es || Es.capture("$feature_enrollment_update", Ys)
        } catch (ss) {
          this._logger.error("Failed to capture early access feature enrollment", ss)
        }
      }
      getEarlyAccessFeatures(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xs = arguments.length > 2 ? arguments[2] : void 0;
        const fs = this._prop(Ys);
        !fs || ds ? this._getEarlyAccessFeatures(ss, xs) : ss(fs)
      }
      _getEarlyAccessFeatures(ss, ds) {
        var xs = this;
        return Pd((function*() {
          const fs = xs._client;
          if (!fs) return;
          const Bs = ds ? `&${ds.map((ss=>`stage=${ss}`)).join("&")}` : "";
          let Gs;
          try {
            const ss = yield fs.sendRequest(`/api/early_access_features/?token=${fs.projectToken}${Bs}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!ss.json) return;
            Gs = ss.json.earlyAccessFeatures, xs._set({
              [Ys]: Gs
            })
          } catch (ss) {
            return void xs._logger.error("Early access feature request failed", ss)
          }
          try {
            ss(Gs)
          } catch (ss) {
            xs._logger.error("Early access feature callback failed", ss)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const ss = this.getFlags(),
          ds = this.getFlagVariants();
        return {
          flags: ss.filter((ss => ds[ss])),
          flagVariants: Object.keys(ds).filter((ss => ds[ss])).reduce(((ss, xs) => (ss[xs] = ds[xs], ss)), {})
        }
      }
      _fireFeatureFlagsCallbacks(ss) {
        this._rebuildEventProperties();
        const {
          flags: ds,
          flagVariants: xs
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((fs => {
          try {
            fs(ds, xs, {
              errorsLoading: ss
            })
          } catch (ss) {
            this._logger.error("Error while running feature flags callback", ss)
          }
        }))
      }
      setPersonPropertiesForFlags(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(ss, ds)
      }
      _setPersonPropertiesForFlags(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const xs = this._prop("$stored_person_properties") || {},
          fs = (null == ss ? void 0 : ss.$set) || ((null == ss ? void 0 : ss.$set_once) ? {} : ss),
          Bs = null == ss ? void 0 : ss.$set_once,
          Gs = {};
        if (Bs)
          for (const Ys in Bs)({}).hasOwnProperty.call(Bs, Ys) && (Ys in xs || (Gs[Ys] = Bs[Ys]));
        this._set({
          [Vs]: gf(gf(gf({}, xs), Gs), fs)
        }), ds && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const xs = gf({}, this._prop("$stored_person_properties") || {});
        ss.forEach((ss => {
          delete xs[ss]
        })), this._set({
          [Vs]: xs
        }), ds && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(Vs), ss && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const xs = this._prop("$stored_group_properties") || {},
          fs = gf({}, xs);
        for (const Bs of Object.keys(ss)) fs[Bs] = gf(gf({}, xs[Bs]), ss[Bs]);
        this._set({
          [Ls]: fs
        }), ds && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(ss) {
        if (ss) {
          const ds = this._prop("$stored_group_properties") || {};
          this._set({
            [Ls]: gf(gf({}, ds), {}, {
              [ss]: {}
            })
          })
        } else this._remove(Ls)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "Wj"), this._settleReloads(this._activeReloads, "Wj"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const nq = mB("[FeatureFlags]");
    var Mq = class {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(ss, ds)
      }
      update(ss, ds) {
        this._snapshot = ((ss, ds) => {
          var xs, fs, Bs, Gs, Ys, Xs, rs, Es;
          return {
            bootstrap: {
              featureFlags: null !== (xs = null === (fs = ss.bootstrap) || void 0 === fs ? void 0 : fs.featureFlags) && void 0 !== xs ? xs : void 0,
              featureFlagPayloads: null !== (Bs = null === (Gs = ss.bootstrap) || void 0 === Gs ? void 0 : Gs.featureFlagPayloads) && void 0 !== Bs ? Bs : void 0
            },
            remoteRequestsDisabled: ds,
            featureFlagsDisabled: !!ss.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!ss.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!ss.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: ss.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (Ys = ss.remote_config_refresh_interval_ms) && void 0 !== Ys ? Ys : 3e5,
            idleRefreshBackoff: Sd(ss.remote_config_refresh_interval_ms),
            requestTimeoutMs: ss.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (Xs = ss.feature_flag_request_max_retries) && void 0 !== Xs ? Xs : 1),
            compression: ss.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (rs = null !== (Es = ss.evaluation_contexts) && void 0 !== Es ? Es : ss.evaluation_environments) && void 0 !== rs ? rs : [],
            flagKeys: ud(ss.flag_keys) ? ss.flag_keys : void 0
          }
        })(ss, ds), !ss.evaluation_environments || ss.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (nq.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), Sd(ss.flag_keys) || ud(ss.flag_keys) || nq.error("Invalid flag_keys found:", ss.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const tq = ss => zd(ss) && ("RangeError" === ss.name && 0 === ss.message.indexOf("Maximum call stack size exceeded") || "InternalError" === ss.name && "too much recursion" === ss.message),
      hq = mB("[Error tracking]"),
      Dq = "webkit-masked-url:",
      sN = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      jN = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", Dq],
      dN = ["__firefox__", "__gCrWeb"],
      xN = "Refusing to render web experiment since the viewer is a likely bot",
      fN = {
        icontains: (ss, ds) => ds.toLowerCase().indexOf(ss.toLowerCase()) > -1,
        not_icontains: (ss, ds) => -1 === ds.toLowerCase().indexOf(ss.toLowerCase()),
        regex: (ss, ds) => JE(ds, ss),
        not_regex: (ss, ds) => !JE(ds, ss),
        exact: (ss, ds) => ds === ss,
        is_not: (ss, ds) => ds !== ss
      },
      JN = mB("[Conversations]"),
      BN = "Conversations not available yet.";

    function GN(ss, ds) {
      var xs, fs, Bs, Gs, Ys, Xs, rs;
      const Es = null !== (xs = null == ss ? void 0 : ss.flushIntervalMs) && void 0 !== xs ? xs : 3e3,
        qs = null !== (fs = null == ss ? void 0 : ss.maxBufferSize) && void 0 !== fs ? fs : 100,
        Ns = (null == ds ? void 0 : ds.consoleCapture) ? void 0 : null !== (Bs = null == ss ? void 0 : ss.maxLogsPerInterval) && void 0 !== Bs ? Bs : 1e3,
        Ks = Sd(Ns) ? Math.max(qs, 2048) : Math.max(qs, Ns),
        ws = gf(gf({}, function() {
          let ss = "",
            ds = "";
          try {
            var xs;
            const fs = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              Bs = null == fs || null === (xs = fs.navigator) || void 0 === xs ? void 0 : xs.userAgent;
            Bs && ([ss, ds] = sf(Bs))
          } catch (ss) {}
          return function(ss, ds) {
            const xs = function(ss) {
              if (ss) return {}.hasOwnProperty.call(RB, ss) ? RB[ss] : ss
            }(ss);
            return gf(gf({}, xs ? {
              "os.name": xs
            } : {}), ds ? {
              "os.version": ds
            } : {})
          }(ss, ds)
        }()), null == ss ? void 0 : ss.resourceAttributes);
      return {
        serviceName: null !== (Gs = null !== (Ys = null == ws ? void 0 : ws["service.name"]) && void 0 !== Ys ? Ys : null == ss ? void 0 : ss.serviceName) && void 0 !== Gs ? Gs : null == ds ? void 0 : ds.serviceNameDefault,
        serviceVersion: null !== (Xs = null == ws ? void 0 : ws["service.version"]) && void 0 !== Xs ? Xs : null == ss ? void 0 : ss.serviceVersion,
        environment: null !== (rs = null == ws ? void 0 : ws["deployment.environment"]) && void 0 !== rs ? rs : null == ss ? void 0 : ss.environment,
        resourceAttributes: ws,
        beforeSend: null == ss ? void 0 : ss.beforeSend,
        flushIntervalMs: Es,
        maxBufferSize: qs,
        maxQueueSize: Ks,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: Es,
        maxLogsPerInterval: Ns,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const YN = ["debug", "log", "warn", "error", "info"],
      XN = ss => {
        for (; null == ss ? void 0 : ss.__rrweb_original__;) ss = ss.__rrweb_original__;
        return ss
      },
      rN = "console",
      EN = "__posthogHandledLogsRequestError",
      qN = (ss, ds) => {
        const xs = ss instanceof Error ? ss : new Error(ds);
        return xs[EN] = !0, xs
      },
      NN = ss => !!ss && "object" == typeof ss && !0 === ss[EN];
    var KN = class {
      get _coreLogger() {
        var ss = this;
        return gf(gf({}, this._logger), {}, {
          error: function() {
            for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
            xs.some(NN) || ss._logger.error(...xs)
          }
        })
      }
      constructor(ss, ds) {
        var xs;
        this._configSource = ss, this._getSdkContext = ds, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = mB("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var ss, ds;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (ss = this._core) || void 0 === ss || ss.onReconnect(), null === (ds = this._consoleCore) || void 0 === ds || ds.onReconnect())
        }, this._isLogsEnabled = !!(null === (xs = ss.get()) || void 0 === xs ? void 0 : xs.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (fs) {
            this._window = void 0
          }
          this._window && (sG(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(ss, ds, xs, fs) {
        this._listenForReconnect();
        const Bs = GN(this._configSource.get(), xs);
        return [new ZB(this._createHost(ss, ds), Bs, this._coreLogger, (() => this._getSdkContext()), (ss => ss()), void 0, fs), Bs]
      }
      _getCore() {
        const ss = this._configSource.get();
        var ds;
        return this._core && this._resolvedFrom === ss || (null === (ds = this._core) || void 0 === ds || ds.reset(), this._resolvedFrom = ss, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (ss => {
          this._queue = ss
        }))), this._core
      }
      _getConsoleCore() {
        const ss = this._configSource.get();
        var ds;
        return this._consoleCore && this._consoleResolvedFrom === ss || (null === (ds = this._consoleCore) || void 0 === ds || ds.reset(), this._consoleResolvedFrom = ss, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (ss => {
          this._consoleQueue = ss
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, rN)), this._consoleCore
      }
      setup(ss) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = ss, this._logger = ss.logger.createLogger("[logs]"), Rq(ss.kv.initialize(), (() => {
          this._disposed || this._finishSetup(ss)
        }))
      }
      _finishSetup(ss) {
        var ds;
        this._listenForReconnect(), (null === (ds = this._configSource.get()) || void 0 === ds ? void 0 : ds.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && ss.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let xs = !1;
        const fs = ss.onRemoteConfig((ss => {
          var ds;
          xs = ss.ok && !0 === (null === (ds = ss.config.logs) || void 0 === ds ? void 0 : ds.captureConsoleLogs), this.onRemoteConfig(ss)
        }));
        this._disposed ? fs.dispose() : (this._remoteConfigSubscription = fs, xs || this.loadIfEnabled())
      }
      dispose() {
        var ss, ds, xs, fs, Bs, Gs, Ys;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (ss = this._remoteConfigSubscription) || void 0 === ss || ss.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (ds = this._window) || void 0 === ds || ds.removeEventListener("online", this._onReconnect), null === (xs = this._consoleLogsDispose) || void 0 === xs || xs.call(this), this._consoleLogsDispose = void 0, null === (fs = this._core) || void 0 === fs || fs.clearQueue(), null === (Bs = this._consoleCore) || void 0 === Bs || Bs.clearQueue(), null === (Gs = this._core) || void 0 === Gs || Gs.reset(), null === (Ys = this._consoleCore) || void 0 === Ys || Ys.reset())
      }
      onRemoteConfig(ss) {
        var ds, xs;
        if (this._disposed) return;
        const fs = ss.ok ? null === (ds = ss.config.logs) || void 0 === ds ? void 0 : ds.captureConsoleLogs : void 0;
        Hd(fs) ? this._stopRecorderStartedByPersistedHint() : (null === (xs = this._client) || void 0 === xs || xs.kv.set(this._configSource.captureHintKey, !!fs), fs ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var ss, ds, xs, fs;
        this._stopConsoleRecorder(), null === (ss = this._core) || void 0 === ss || ss.clearQueue(), this._queue = [], null === (ds = this._core) || void 0 === ds || ds.reset(), null === (xs = this._consoleCore) || void 0 === xs || xs.clearQueue(), this._consoleQueue = [], null === (fs = this._consoleCore) || void 0 === fs || fs.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(ss) {
        !this._disposed && this._client && this._getCore().captureLog(ss)
      }
      captureConsoleLog(ss) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(ss)
      }
      captureBufferedConsoleLog(ss, ds, xs) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(ss, {
          context: ds,
          occurredAtMs: xs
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
        var ss, ds = this;
        if (this._isRecordingConsole || !(null === (ss = this._window) || void 0 === ss ? void 0 : ss.console)) return;
        const xs = GN(this._configSource.get()).maxBufferSize;
        let fs = !0;
        this._consoleRecorderUnpatchers.push((() => {
          fs = !1
        }));
        for (const Bs of YN) {
          let Gs;
          try {
            Gs = XN(this._window.console[Bs])
          } catch (ss) {
            continue
          }
          Gs && this._consoleRecorderUnpatchers.push(Gq(this._window.console, Bs, (ss => {
            const Ys = function() {
              for (var Gs = arguments.length, Ys = new Array(Gs), Xs = 0; Xs < Gs; Xs++) Ys[Xs] = arguments[Xs];
              try {
                fs && ds._recordConsoleEntry(Bs, Ys, xs)
              } catch (Bs) {}
              return ss.apply(ds._window.console, Ys)
            };
            return Ys.__rrweb_original__ = Gs, Ys
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(ss, ds, xs) {
        var fs;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== ds.length)
          if (null === (fs = this._client) || void 0 === fs ? void 0 : fs.canCapture) {
            if (xs > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: ss,
                  args: ds,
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
          trace: (ss, ds) => this.captureLog({
            body: ss,
            level: "trace",
            attributes: ds
          }),
          debug: (ss, ds) => this.captureLog({
            body: ss,
            level: "debug",
            attributes: ds
          }),
          info: (ss, ds) => this.captureLog({
            body: ss,
            level: "info",
            attributes: ds
          }),
          warn: (ss, ds) => this.captureLog({
            body: ss,
            level: "warn",
            attributes: ds
          }),
          error: (ss, ds) => this.captureLog({
            body: ss,
            level: "error",
            attributes: ds
          }),
          fatal: (ss, ds) => this.captureLog({
            body: ss,
            level: "fatal",
            attributes: ds
          })
        }), this._capture_logger
      }
      flushLogs(ss) {
        this._client && (ss ? this._flushViaTransport(ss) : (this._core && this._core.flush().catch((ss => this._logFlushError(ss))), this._consoleCore && this._consoleCore.flush().catch((ss => this._logFlushError(ss)))))
      }
      flush() {
        var ss = this;
        return Pd((function*() {
          var ds, xs;
          const fs = null === (ds = ss._core) || void 0 === ds ? void 0 : ds.flush().catch((ds => ss._logFlushError(ds))),
            Bs = null === (xs = ss._consoleCore) || void 0 === xs ? void 0 : xs.flush().catch((ds => ss._logFlushError(ds)));
          yield fs, yield Bs
        }))()
      }
      _logFlushError(ss) {
        NN(ss) || this._logger.error("PostHog logs flush failed:", ss)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const ss = this._getConsoleLoader();
        if (ss) {
          this._isLoading = !0;
          try {
            ss(((ss, ds) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (ss || !ds) this._logger.error("Could not load logs script", ss), this._stopConsoleRecorder();
                else {
                  const ss = this._takeConsoleBuffer();
                  this._consoleLogsDispose = ds.initialize(this._client), this._isLoaded = !0, ss.length > 0 && ds.replay(this._client, ss)
                }
            }))
          } catch (ss) {
            throw this._isLoading = !1, ss
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(ss, ds) {
        const xs = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !xs.canCapture
          },
          getPersistedProperty: ds => ds === rd.LogsQueue ? ss() : void 0,
          setPersistedProperty(ss, xs) {
            ss === rd.LogsQueue && ds(null != xs ? xs : [])
          },
          _sendLogsBatch: ss => this._sendLogsBatch(ss),
          getLibraryId: () => xs.library.name,
          getLibraryVersion: () => xs.library.version
        }
      }
      _sendLogsBatch(ss) {
        return new Promise((ds => {
          if (aY(this._consecutiveStatusZeroFailures, 3)) return void ds({
            kind: "fatal",
            error: qN(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let xs = !1;
          const fs = ss => {
              xs || (xs = !0, clearTimeout(Bs), ds(ss))
            },
            Bs = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), fs({
                kind: "retry-later",
                error: qN(void 0, "logs request timed out")
              })
            }), 9e4),
            Gs = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: ss,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((ss => {
            var ds;
            const xs = ss.statusCode;
            this._trackEndpointReachability(xs, Gs), xs >= 200 && 300 > xs ? fs({
              kind: "ok"
            }) : 413 === xs ? fs({
              kind: "too-large"
            }) : 0 !== xs && 408 !== xs && 429 !== xs && 500 > xs ? fs({
              kind: "fatal",
              error: new Error(`logs request failed with status ${xs}`)
            }) : 0 === xs ? (ss.error || this._logger.warn("Logs request failed before receiving an HTTP response"), fs({
              kind: "retry-later",
              error: qN(ss.error, "logs request failed before receiving an HTTP response")
            })) : fs({
              kind: "retry-later",
              error: null !== (ds = ss.error) && void 0 !== ds ? ds : new Error(`logs request failed with status ${xs}`)
            })
          }), (ss => {
            fs({
              kind: "retry-later",
              error: ss
            })
          }))
        }))
      }
      _trackEndpointReachability(ss, ds) {
        (0 !== ss || ds) && (this._consecutiveStatusZeroFailures = lY(ss, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(ss) {
        this._queue.length > 0 && this._drainQueueViaTransport(ss, this._queue, this._resolvedConfig, this._client.library.name, (ss => {
          this._queue = ss
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(ss, this._consoleQueue, this._consoleResolvedConfig, rN, (ss => {
          this._consoleQueue = ss
        }))
      }
      _drainQueueViaTransport(ss, ds, xs, fs, Bs) {
        if (0 === ds.length) return;
        const Gs = ds.map((ss => ss.record));
        Bs([]);
        const Ys = vB(Gs, HB(xs, this._client.library.name, this._client.library.version), fs, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: Ys,
          compression: "best-available",
          transport: ss,
          timeoutMs: 6e4
        }).catch((ss => this._logFlushError(ss)))
      }
    };
    const wN = mB("[NetworkMetrics]"),
      LN = () => {
        var ss;
        return (null == hj || null === (ss = hj.performance) || void 0 === ss ? void 0 : ss.now) ? hj.performance.now() : Date.now()
      },
      VN = {
        "http:": 80,
        "https:": 443
      },
      FN = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      iN = (ss, ds) => {
        var xs;
        const fs = String(ds);
        return {
          method: String(ss).toUpperCase(),
          url: (null === (xs = mY(fs)) || void 0 === xs ? void 0 : xs.href) || fs
        }
      },
      ON = function(ss, ds, xs, fs, Bs, Gs) {
        let Ys = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var Xs, rs;
          const Es = Bs();
          if (!Es) return;
          const qs = xs || void 0,
            Ns = LN() - fs,
            Ks = mY(ds.url);
          if (Ks && "http:" !== Ks.protocol && "https:" !== Ks.protocol) return;
          const ws = {
              url: (null == Ks ? void 0 : Ks.href) || ds.url,
              method: ds.method
            },
            Ls = gd(Es.name) ? Es.name(ws) : bd(Es.name) ? Es.name : "http.client.request.duration";
          if (!Ls) return;
          const Vs = Ys && !qs ? void 0 : ((ss, ds) => ss ? 400 > ss ? void 0 : String(ss) : (null == ds ? void 0 : ds.name) || "_OTHER")(qs, Gs),
            Fs = gf(gf(gf(gf(gf({}, (ss => {
              const ds = FN.has(ss) ? ss : "_OTHER";
              return gf({
                "http.request.method": ds
              }, "_OTHER" === ds && ss !== ds ? {
                "http.request.method_original": ss
              } : {})
            })(ws.method)), Ks ? (ss => {
              return {
                "server.address": ss.hostname.startsWith("[") && ss.hostname.endsWith("]") ? ss.hostname.slice(1, -1) : ss.hostname,
                "server.port": Number(ss.port) || VN[ss.protocol],
                "url.scheme": ss.protocol.slice(0, -1),
                "url.template": (ds = ss.pathname, ds.split("/").map((ss => (ss => /^\d+$/.test(ss) || ss.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(ss))(ss) ? ":id" : ss)).join("/"))
              };
              var ds
            })(Ks) : {}), qs ? {
              "http.response.status_code": qs
            } : {}), Vs ? {
              "error.type": Vs
            } : {}), null === (Xs = Es.attributes) || void 0 === Xs ? void 0 : Xs.call(Es, ws, {
              status: qs,
              durationMs: Ns
            }));
          null === (rs = ss.metrics) || void 0 === rs || rs.histogram(Ls, Ns, {
            unit: "ms",
            attributes: Fs
          })
        } catch (ss) {
          wN.error("Failed to record network metric", ss)
        }
      },
      pN = () => {},
      uN = (ss, ds) => gd(null == hj ? void 0 : hj.fetch) ? Gq(hj, "fetch", (xs => function() {
        for (var fs = arguments.length, Bs = new Array(fs), Gs = 0; Gs < fs; Gs++) Bs[Gs] = arguments[Gs];
        const Ys = LN(),
          Xs = xs.apply(this, Bs);
        if (!ds()) return Xs;
        try {
          var rs, Es, qs;
          const [xs, fs] = Bs, Gs = iN(null !== (rs = null !== (Es = null == fs ? void 0 : fs.method) && void 0 !== Es ? Es : null == xs ? void 0 : xs.method) && void 0 !== rs ? rs : "GET", null !== (qs = null == xs ? void 0 : xs.url) && void 0 !== qs ? qs : xs);
          return Xs.then((xs => (ON(ss, Gs, null == xs ? void 0 : xs.status, Ys, ds, void 0, !0), xs)), (xs => {
            throw ON(ss, Gs, void 0, Ys, ds, xs), xs
          }))
        } catch (ss) {
          return wN.error("Failed to observe fetch", ss), Xs
        }
      })) : pN,
      gN = (ss, ds) => {
        var xs;
        const fs = null == hj || null === (xs = hj.XMLHttpRequest) || void 0 === xs ? void 0 : xs.prototype;
        if (!fs) return pN;
        const Bs = new WeakMap,
          Gs = Gq(fs, "open", (ss => function() {
            for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
            try {
              (() => gr.has(this))() || Bs.set(this, iN(xs[0], xs[1]))
            } catch (ss) {
              wN.error("Failed to observe XHR open", ss)
            }
            return ss.apply(this, xs)
          })),
          Ys = Gq(fs, "send", (xs => function() {
            let fs;
            try {
              const xs = Bs.get(this);
              if (xs && ds()) {
                const Bs = LN();
                fs = () => {
                  this.removeEventListener("loadend", fs), ON(ss, xs, this.status, Bs, ds)
                }, sG(this, "loadend", fs)
              }
            } catch (ss) {
              wN.error("Failed to observe XHR send", ss)
            }
            try {
              for (var Gs = arguments.length, Ys = new Array(Gs), Xs = 0; Xs < Gs; Xs++) Ys[Xs] = arguments[Xs];
              return xs.apply(this, Ys)
            } catch (ss) {
              throw fs && this.removeEventListener("loadend", fs), ss
            }
          }));
        return () => {
          Gs(), Ys()
        }
      },
      eN = new WeakMap,
      RN = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      SN = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function bN(ss) {
      if (ss) return !0 === ss ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== ss.intent,
        model: !1 !== ss.model
      }
    }

    function WN(ss, ds) {
      return {}.hasOwnProperty.call(ss, ds)
    }

    function cN(ss, ds) {
      const xs = Object.create(ss);
      return ds && Object.defineProperty(xs, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: ds
      }), xs
    }

    function HN(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!bd(ss)) return;
      const fs = ss.trim();
      return fs ? (xs ? function(ss, ds) {
        return function(ss) {
          return ss.length >= 10240 && (TJ.test(ss) || function(ss) {
            const ds = CJ.exec(ss);
            if (!ds) return !1;
            let xs;
            try {
              xs = decodeURIComponent(ss.slice(ds[0].length))
            } catch (ss) {
              return !1
            }
            return AJ.test(xs.replace(/[\r\n]/g, ""))
          }(ss) || ZJ.test(ss) && yJ.test(ss))
        }(ss) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(ss, ds, xs) {
          const fs = 4 * xs.maxStringLength;
          if (ss.length > fs) {
            const Bs = ds(ss.slice(0, function(ss, ds) {
              let xs = ds;
              for (; xs > 0 && !oJ.test(ss[xs - 1]);) xs--;
              return xs
            }(ss, fs)));
            if (Bs.length >= 2 * xs.maxStringLength) return Bs + xs.truncationSuffix
          }
          return ds(ss)
        }(ss, (ss => function(ss) {
          return NB(ss, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(ss) {
          let ds = ss.replace(MJ, " ");
          return ds = ds.replace(tJ, UJ), ds = ds.replace(hJ, UJ), ds = ds.replace(DJ, `$1${UJ}`), ds = ds.replace(jB, LB), ds = ds.replace(sB, UJ), ds = ds.replace(xB, `$1${UJ}`), ds = ds.replace(fB, `$1${UJ}`), ds
        }(KB(ss)))), ds)
      }(fs, SN) : fs).slice(0, ds) : void 0
    }

    function vN(ss) {
      try {
        return ed(ss) && !0 === ss.isError
      } catch (ss) {
        return !1
      }
    }
    const UN = {
        featureFlags: class extends Pq {
          constructor(ss) {
            const ds = new Mq(ss.config, ss._shouldDisableFlags());
            super(ds), this.name = gE, this._instance = ss, this._mutableConfigSource = ds
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(ss, ds) {
            this._mutableConfigSource.update(ss, ds), this._onConfigUpdated()
          }
        }
      },
      TN = {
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
            var ss, ds;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (ss = null === (ds = this._lazyLoadedSessionRecording) || void 0 === ds ? void 0 : ds.status) && void 0 !== ss ? ss : this._recordingStatus
          }
          constructor(ss) {
            if (this._instance = ss, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = Kq, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var ss, ds;
                if (!(null == jd ? void 0 : jd.visibilityState) || "visible" === jd.visibilityState) return !0;
                const xs = null == hj || null === (ss = hj.performance) || void 0 === ss || null === (ds = ss.getEntriesByType) || void 0 === ds ? void 0 : ds.call(ss, "visibility-state");
                return !(null == xs ? void 0 : xs.length) || xs.some((ss => "visible" === ss.name))
              })(), this._onVisibilityChange = () => {
                var ss, ds;
                "visible" === (null == jd ? void 0 : jd.visibilityState) && (this._documentWasEverVisible = !0, null === (ss = this._lazyLoadedSessionRecording) || void 0 === ss || null === (ds = ss.setDocumentWasEverVisible) || void 0 === ds || ds.call(ss, !0))
              }, !this._instance.sessionManager) throw Lq.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == jd ? void 0 : jd.addEventListener) && sG(jd, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: ss = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var ds;
            this._sessionRecordingDisposed = !0, null == jd || null === (ds = jd.removeEventListener) || void 0 === ds || ds.call(jd, "visibilitychange", this._onVisibilityChange), ss ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var ss;
            const ds = !!(null === (ss = this._instance.get_property("$session_recording_remote_config")) || void 0 === ss ? void 0 : ss.enabled),
              xs = !this._config.disable_session_recording,
              fs = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return hj && ds && xs && !fs
          }
          startIfEnabledOrStop(ss) {
            var ds;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (ds = this._lazyLoadedSessionRecording) || void 0 === ds ? void 0 : ds.isStarted)) return;
            const xs = !Sd(Object.assign) && !Sd(Array.from);
            this._isRecordingEnabled && xs ? (this._lazyLoadAndStart(ss), Lq.info("starting")) : (this._recordingStatus = Kq, this.stopRecording())
          }
          _lazyLoadAndStart(ss) {
            var ds, xs;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = wq), (null == Xd || null === (ds = Xd.__PosthogExtensions__) || void 0 === ds || null === (ds = ds.rrweb) || void 0 === ds ? void 0 : ds.record) && (null === (xs = Xd.__PosthogExtensions__) || void 0 === xs ? void 0 : xs.initSessionRecording)) this._onScriptLoaded(ss);
              else {
                var fs, Bs;
                const ds = this._instance.sessionManager;
                null === (fs = Xd.__PosthogExtensions__) || void 0 === fs || null === (Bs = fs.loadExternalDependency) || void 0 === Bs || Bs.call(fs, this._instance, this._scriptName, (xs => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === ds) return xs ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), Lq.error("could not load recorder", xs)) : void this._onScriptLoaded(ss);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var ss, ds;
            null === (ss = this._persistFlagsOnSessionListener) || void 0 === ss || ss.call(this), this._persistFlagsOnSessionListener = void 0, null === (ds = this._lazyLoadedSessionRecording) || void 0 === ds || ds.stop()
          }
          _discardRecording() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var ds, xs;
            null === (ds = this._persistFlagsOnSessionListener) || void 0 === ds || ds.call(this), this._persistFlagsOnSessionListener = void 0, null === (xs = this._lazyLoadedSessionRecording) || void 0 === xs || xs.discard({
              discardProducerEvents: ss
            })
          }
          _resetSampling() {
            var ss, ds;
            null === (ss = this._persistence) || void 0 === ss || ss.unregister("$session_is_sampled"), null === (ds = this._persistence) || void 0 === ds || ds.unregister("$replay_sample_rate")
          }
          _validateSampleRate(ss, ds) {
            if (Hd(ss)) return null;
            const xs = vd(ss) ? ss : parseFloat(ss);
            return "number" != typeof(fs = xs) || !Number.isFinite(fs) || 0 > fs || fs > 1 ? (Lq.warn(`${ds} must be between 0 and 1. Ignoring invalid value:`, ss), null) : xs;
            var fs
          }
          _persistRemoteConfig(ss) {
            if (this._persistence) {
              var ds, xs;
              const fs = this._persistence,
                Bs = () => {
                  var ds;
                  const xs = !1 === ss.sessionRecording ? void 0 : ss.sessionRecording,
                    Bs = this._validateSampleRate(null === (ds = this._config.session_recording) || void 0 === ds ? void 0 : ds.sampleRate, "session_recording.sampleRate"),
                    Gs = this._validateSampleRate(null == xs ? void 0 : xs.sampleRate, "remote config sampleRate"),
                    Ys = null != Bs ? Bs : Gs;
                  Hd(Ys) && this._resetSampling();
                  const Xs = null == xs ? void 0 : xs.minimumDurationMilliseconds;
                  fs.register({
                    [ks]: gf(gf({
                      cache_timestamp: Date.now(),
                      enabled: !!xs
                    }, xs), {}, {
                      networkPayloadCapture: gf({
                        capturePerformance: ss.capturePerformance
                      }, null == xs ? void 0 : xs.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == xs ? void 0 : xs.recordCanvas,
                        fps: null == xs ? void 0 : xs.canvasFps,
                        quality: null == xs ? void 0 : xs.canvasQuality
                      },
                      sampleRate: Ys,
                      minimumDurationMilliseconds: Sd(Xs) ? null : Xs,
                      endpoint: null == xs ? void 0 : xs.endpoint,
                      triggerMatchType: null == xs ? void 0 : xs.triggerMatchType,
                      masking: null == xs ? void 0 : xs.masking,
                      urlTriggers: null == xs ? void 0 : xs.urlTriggers,
                      version: null == xs ? void 0 : xs.version,
                      triggerGroups: null == xs ? void 0 : xs.triggerGroups
                    })
                  })
                };
              Bs(), null === (ds = this._persistFlagsOnSessionListener) || void 0 === ds || ds.call(this), this._persistFlagsOnSessionListener = null === (xs = this._instance.sessionManager) || void 0 === xs ? void 0 : xs.onSessionId(Bs)
            }
          }
          onRemoteConfig(ss) {
            const ds = ss.ok ? ss.config : void 0;
            return ds && "sessionRecording" in ds ? !1 === ds.sessionRecording ? (this._persistRemoteConfig(ds), void this._discardRecording()) : (this._persistRemoteConfig(ds), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [Uj]: !0
            }), Lq.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(ss) {
            let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var xs;
            (null === (xs = this._lazyLoadedSessionRecording) || void 0 === xs ? void 0 : xs.log) ? this._lazyLoadedSessionRecording.log(ss, ds): Lq.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var ss, ds;
            const xs = null === (ss = this._instance) || void 0 === ss || null === (ss = ss.persistence) || void 0 === ss ? void 0 : ss.get_property(ks);
            return (null == xs || null === (ds = xs.scriptConfig) || void 0 === ds ? void 0 : ds.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const ss = this._instance.get_property(ks);
            if (!ss) return !1;
            let ds;
            try {
              ds = "object" == typeof ss ? ss : JSON.parse(ss)
            } catch (ss) {
              return Lq.warn("persisted remote config for session recording is invalid and will be ignored", ss), !1
            }
            return !Hd(ds.cache_timestamp) && 36e5 >= Date.now() - ds.cache_timestamp
          }
          _onScriptLoaded(ss) {
            var ds, xs, fs;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (ds = Xd.__PosthogExtensions__) || void 0 === ds ? void 0 : ds.initSessionRecording)) return Lq.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [vj]: !0
              });
              var Bs;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (Bs = Xd.__PosthogExtensions__) || void 0 === Bs ? void 0 : Bs.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", Lq.info("persisted remote config is stale, requesting fresh config before starting"), void new mX(this._instance).load()
              }
              this._recordingStatus = wq, null === (xs = (fs = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === xs || xs.call(fs, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(ss)
            } else this._recordingStatus = Kq
          }
          onRRwebEmit(ss) {
            var ds, xs;
            null === (ds = this._lazyLoadedSessionRecording) || void 0 === ds || null === (xs = ds.onRRwebEmit) || void 0 === xs || xs.call(ds, ss)
          }
          overrideLinkedFlag() {
            var ss, ds;
            this._lazyLoadedSessionRecording || null === (ds = this._persistence) || void 0 === ds || ds.register({
              $replay_override_linked_flag: !0
            }), null === (ss = this._lazyLoadedSessionRecording) || void 0 === ss || ss.overrideLinkedFlag()
          }
          overrideSampling() {
            var ss, ds;
            this._lazyLoadedSessionRecording || null === (ds = this._persistence) || void 0 === ds || ds.register({
              $replay_override_sampling: !0
            }), null === (ss = this._lazyLoadedSessionRecording) || void 0 === ss || ss.overrideSampling()
          }
          overrideTrigger(ss) {
            var ds, xs;
            this._lazyLoadedSessionRecording || null === (xs = this._persistence) || void 0 === xs || xs.register({
              ["url" === ss ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (ds = this._lazyLoadedSessionRecording) || void 0 === ds || ds.overrideTrigger(ss)
          }
          get sdkDebugProperties() {
            var ss;
            const ds = {};
            for (const fs of Vq) {
              var xs;
              const ss = null === (xs = this._instance.sessionPersistence) || void 0 === xs ? void 0 : xs.get_property(fs);
              Sd(ss) || (ds[fs] = ss)
            }
            return gf(gf({}, ds), (null === (ss = this._lazyLoadedSessionRecording) || void 0 === ss ? void 0 : ss.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(ss, ds) {
            var xs;
            return !!(null === (xs = this._lazyLoadedSessionRecording) || void 0 === xs ? void 0 : xs.tryAddCustomEvent(ss, ds))
          }
          flushBeforeIdentityReset() {
            var ss, ds;
            null === (ss = this._lazyLoadedSessionRecording) || void 0 === ss || null === (ds = ss.flushBeforeIdentityReset) || void 0 === ds || ds.call(ss)
          }
        }
      },
      yN = {
        autocapture: class extends dq {
          constructor(ss) {
            super(new xq(ss)), this.instance = ss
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
            this.isEnabled && (oB.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, oB.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            hj && hj.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(ss) {
            var ds;
            if (!hj || (null === (ds = hj.history[ss]) || void 0 === ds ? void 0 : ds.__posthog_wrapped__)) return;
            const xs = this;
            Gq(hj.history, ss, (ds => function(fs, Bs, Gs) {
              var Ys;
              xs._isUrlChanging(Gs) && xs._flushPendingPageview(), ds.call(this, fs, Bs, Gs), xs._capturePageview(ss, !xs._isFlushingPageview && "popstate" !== (null == hj || null === (Ys = hj.event) || void 0 === Ys ? void 0 : Ys.type))
            }))
          }
          _getCurrentLocation() {
            const ss = null == hj ? void 0 : hj.location;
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
            } : ed(ss) ? ss : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(ss) {
            const ds = this._getCaptureOptions(),
              xs = this._lastLocation;
            return !(!xs || !(ds.path && ss.pathname !== xs.pathname || ds.search && ss.search !== xs.search || this._shouldCaptureHashChanges(ds) && ss.hash !== xs.hash))
          }
          _capturePageview(ss) {
            let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              ds || this._flushPendingPageview();
              const xs = this._getCurrentLocation();
              if (!xs) return;
              if (this._hasLocationChanged(xs)) {
                const xs = () => this._instance.capture(Pj, {
                  navigation_type: ss
                });
                ds ? (this._pendingPageview = xs, Promise.resolve().then((() => this._flushPendingPageview()))) : xs()
              }
              this._lastLocation = xs
            } catch (ds) {
              oB.error(`Error capturing ${ss} pageview`, ds)
            }
          }
          _isUrlChanging(ss) {
            var ds, xs;
            return !(Hd(ss) || !hj) && (null === (ds = mY(String(ss))) || void 0 === ds ? void 0 : ds.href) !== (null === (xs = hj.location) || void 0 === xs ? void 0 : xs.href)
          }
          _flushPendingPageview() {
            const ss = this._pendingPageview;
            if (ss) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                ss()
              } catch (ss) {
                oB.error("Error capturing deferred pageview", ss)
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
            sG(hj, "popstate", ss), this._popstateListener = () => {
              hj && hj.removeEventListener("popstate", ss)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const ss = () => {
              this._capturePageview("hashchange")
            };
            sG(hj, "hashchange", ss), this._hashchangeListener = () => {
              hj && hj.removeEventListener("hashchange", ss)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(ss) {
            var ds;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = ss, this._enabledServerSide = !!(null === (ds = this.instance.persistence) || void 0 === ds ? void 0 : ds.props[Cs]), this.rageclicks = new tE(ss.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let ss = 5e3;
            return ed(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (ss = this._config.capture_heatmaps.flush_interval_milliseconds), ss
          }
          get isEnabled() {
            return Hd(this._config.capture_heatmaps) ? Hd(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              Fq.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var ss;
              clearInterval(null !== (ss = this._flushInterval) && void 0 !== ss ? ss : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(ss) {
            if (!ss.ok) return;
            const ds = ss.config;
            if (!("heatmaps" in ds)) return;
            const xs = !!ds.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [Cs]: xs
            }), this._enabledServerSide = xs, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const ss = this._buffer;
            return this._buffer = void 0, ss
          }
          _onDeadClick(ss) {
            iq(ss.originalEvent) && this._onClick(ss.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == jd ? void 0 : jd.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            hj && jd && (this._flushHandler = this._flush.bind(this), sG(hj, kj, this._flushHandler), this._onClickHandler = ss => this._onClick(ss || (null == hj ? void 0 : hj.event)), sG(jd, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = ss => this._onMouseMove(ss || (null == hj ? void 0 : hj.event)), sG(jd, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new SY(this.instance, eY, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), sG(jd, gs, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var ss;
            hj && jd && (this._flushHandler && hj.removeEventListener(kj, this._flushHandler), this._onClickHandler && jd.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && jd.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && jd.removeEventListener(gs, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (ss = this._deadClicksCapture) || void 0 === ss || ss.stop(), this._initialized = !1)
          }
          _getProperties(ss, ds) {
            const xs = this.instance.scrollManager.scrollY(),
              fs = this.instance.scrollManager.scrollX(),
              Bs = this.instance.scrollManager.scrollElement(),
              Gs = function(ss, ds, xs) {
                let fs = ss;
                for (; fs && TG(fs) && !yG(fs, "body");) {
                  if (fs === xs) return !1;
                  let Xs;
                  try {
                    var Bs, Gs, Ys;
                    Xs = null === (Bs = null !== (Gs = null === (Ys = fs.ownerDocument) || void 0 === Ys ? void 0 : Ys.defaultView) && void 0 !== Gs ? Gs : hj) || void 0 === Bs ? void 0 : Bs.getComputedStyle(fs).position
                  } catch (ss) {
                    return !1
                  }
                  if (Kd(ds, Xs)) return !0;
                  fs = PG(fs)
                }
                return !1
              }(mG(ss), ["fixed", "sticky"], Bs);
            return {
              x: ss.clientX + (Gs ? 0 : fs),
              y: ss.clientY + (Gs ? 0 : xs),
              target_fixed: Gs,
              type: ds
            }
          }
          _onClick(ss) {
            let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var xs;
            if (UG(ss.target) || !iq(ss)) return;
            const fs = this._getProperties(ss, ds);
            (null === (xs = this.rageclicks) || void 0 === xs ? void 0 : xs.isRageClick(ss.clientX, ss.clientY, (new Date).getTime())) && BY(mG(ss), this.instance.config.rageclick) && this._capture(gf(gf({}, fs), {}, {
              type: "rageclick"
            })), this._capture(fs)
          }
          _onMouseMove(ss) {
            !UG(ss.target) && iq(ss) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(ss, "mousemove"))
            }), 500))
          }
          _capture(ss) {
            if (!hj) return;
            const ds = this._config.disable_capture_url_hashes ? Kf(hj.location.href) : hj.location.href,
              xs = this._config.custom_personal_data_properties,
              fs = this._config.mask_personal_data_properties ? [...PY, ...xs || []] : [],
              Bs = QY(ds, fs, MY);
            this._buffer = this._buffer || {}, this._buffer[Bs] || (this._buffer[Bs] = []), this._buffer[Bs].push(ss)
          }
          _flush() {
            this._buffer && !Rd(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: SY,
        webVitalsAutocapture: class {
          constructor(ss) {
            var ds;
            this._instance = ss, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", gf({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((ss, ds) => gf(gf({}, ss), {}, {
                [`$web_vitals_${ds.name}_event`]: gf({}, ds),
                [`$web_vitals_${ds.name}_value`]: ds.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = ss => {
              var ds;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, Hd(null == ss ? void 0 : ss.name) || Hd(null == ss ? void 0 : ss.value)) return void Xq.error("Invalid metric received", ss);
              const xs = "string" == typeof ss.navigationURL ? ss.navigationURL : void 0,
                fs = this._maskedURL(xs);
              if (Sd(fs)) return;
              const Bs = vd(ss.navigationId) || "string" == typeof ss.navigationId ? `navigation:${ss.navigationId}` : `url:${fs}`;
              if (this._maxAllowedValue && ss.value >= this._maxAllowedValue) return void Xq.error("Ignoring metric with value >= " + this._maxAllowedValue, ss);
              this._buffer.navigationKey !== Bs && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), Sd(this._buffer.navigationKey) && (this._buffer.navigationKey = Bs, this._buffer.url = fs), this._buffer.firstMetricTimestamp = Sd(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const Gs = null === (ds = this._instance.sessionManager) || void 0 === ds ? void 0 : ds.checkAndGetSessionAndWindowId(!0),
                Ys = gf(gf(gf({}, ss), xs ? {
                  navigationURL: fs
                } : {}), {}, {
                  $current_url: fs,
                  timestamp: Date.now()
                });
              if (delete Ys.entries, ed(ss.attribution) && this.attributionMetrics.indexOf(ss.name) > -1) {
                const ds = {};
                for (const xs of Nq) {
                  const fs = "url" === xs && "string" == typeof ss.attribution[xs] ? this._maskedURL(ss.attribution[xs]) : ss.attribution[xs];
                  Sd(fs) || (ds[xs] = fs)
                }
                Ys.attribution = ds
              } else delete Ys.attribution;
              Sd(Gs) || (Ys.$session_id = Gs.sessionId, Ys.$window_id = Gs.windowId), this._buffer.metrics.push(Ys), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let ss, ds, xs, fs, Bs = !1;
              const Gs = Xd.__PosthogExtensions__,
                Ys = null == Gs ? void 0 : Gs.postHogWebVitalsCallbacksByFlavor,
                Xs = (null == Ys ? void 0 : Ys[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && Sd(Ys) ? null == Gs ? void 0 : Gs.postHogWebVitalsCallbacks : void 0);
              if (!Sd(Xs)) {
                const Gs = Xs.withoutAttribution,
                  Ys = this.attributionMetrics;
                Bs = !Sd(Gs), ss = Ys.indexOf("LCP") > -1 ? Xs.onLCP : (null == Gs ? void 0 : Gs.onLCP) || Xs.onLCP, ds = Ys.indexOf("CLS") > -1 ? Xs.onCLS : (null == Gs ? void 0 : Gs.onCLS) || Xs.onCLS, xs = Ys.indexOf("FCP") > -1 ? Xs.onFCP : (null == Gs ? void 0 : Gs.onFCP) || Xs.onFCP, fs = Ys.indexOf("INP") > -1 ? Xs.onINP : (null == Gs ? void 0 : Gs.onINP) || Xs.onINP
              }
              if (!(ss && ds && xs && fs)) return void Xq.error("web vitals callbacks not loaded - not starting");
              const rs = {
                  reportSoftNavs: this.useSoftNavs
                },
                Es = Bs && this.attributionMetrics.indexOf("INP") > -1 ? gf(gf({}, rs), {}, {
                  includeProcessedEventEntries: !1
                }) : rs;
              this.allowedMetrics.indexOf("LCP") > -1 && ss(this._addToBuffer.bind(this), rs), this.allowedMetrics.indexOf("CLS") > -1 && ds(this._addToBuffer.bind(this), rs), this.allowedMetrics.indexOf("FCP") > -1 && xs(this._addToBuffer.bind(this), rs), this.allowedMetrics.indexOf("INP") > -1 && fs(this._addToBuffer.bind(this), Es), this._initialized = !0
            }, this._enabledServerSide = !!(null === (ds = this._instance.persistence) || void 0 === ds ? void 0 : ds.props[ls]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var ss, ds;
            const xs = ed(this._perfConfig) ? null === (ss = this._perfConfig) || void 0 === ss ? void 0 : ss.web_vitals_allowed_metrics : void 0;
            return Hd(xs) ? (null === (ds = this._instance.persistence) || void 0 === ds ? void 0 : ds.props.$web_vitals_allowed_metrics) || Eq : xs
          }
          get flushToCaptureTimeoutMs() {
            return (ed(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const ss = ed(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return Td(ss) ? ss ? Eq : [] : ud(ss) ? ss : qq
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const ss = ed(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != ss && ss
          }
          get _maxAllowedValue() {
            const ss = ed(this._perfConfig) && vd(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : rq;
            return ss > 0 && 6e4 >= ss ? rq : ss
          }
          get isEnabled() {
            const ss = null == dd ? void 0 : dd.protocol;
            if ("http:" !== ss && "https:" !== ss) return Xq.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const ds = ed(this._perfConfig) ? this._perfConfig.web_vitals : Td(this._perfConfig) ? this._perfConfig : void 0;
            return Td(ds) ? ds : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (Xq.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(ss) {
            if (!ss.ok) return;
            const ds = ss.config;
            if (!("capturePerformance" in ds)) return;
            const xs = ed(ds.capturePerformance) && !!ds.capturePerformance.web_vitals,
              fs = ed(ds.capturePerformance) ? ds.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [ls]: xs
            }), this._instance.persistence.register({
              [Qs]: fs
            })), this._enabledServerSide = xs, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(ss) {
            var ds;
            const xs = Xd.__PosthogExtensions__,
              fs = this._callbackFlavor,
              Bs = null == xs ? void 0 : xs.postHogWebVitalsCallbacksByFlavor;
            (null == Bs ? void 0 : Bs[fs]) || "web-vitals" === fs && Sd(Bs) && (null == xs ? void 0 : xs.postHogWebVitalsCallbacks) ? ss() : null == xs || null === (ds = xs.loadExternalDependency) || void 0 === ds || ds.call(xs, this._instance, fs, (ds => {
              ds ? Xq.error("failed to load script", ds) : ss()
            }))
          }
          _maskedURL(ss) {
            const ds = ss || (null == hj ? void 0 : hj.location.href);
            if (!ds) return void Xq.error("Could not determine current URL");
            const xs = this._instance.config.disable_capture_url_hashes ? Kf(ds) : ds,
              fs = this._instance.config.custom_personal_data_properties,
              Bs = this._instance.config.mask_personal_data_properties ? [...PY, ...fs || []] : [];
            return QY(xs, Bs, MY)
          }
        }
      },
      ZN = {
        exceptionObserver: class {
          constructor(ss) {
            var ds;
            this._startCapturing = () => {
              var ss;
              if (!hj || !this.isEnabled || !(null === (ss = Xd.__PosthogExtensions__) || void 0 === ss ? void 0 : ss.errorWrappingFunctions)) return;
              const ds = Xd.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                xs = Xd.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                fs = Xd.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = ds(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = xs(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = fs(this.captureException.bind(this)))
              } catch (ss) {
                fq.error("failed to start", ss), this._stopCapturing()
              }
            }, this._instance = ss, this._remoteEnabled = !!(null === (ds = this._instance.persistence) || void 0 === ds ? void 0 : ds.props[As]), this._rateLimiter = new Dd(gf(gf({}, function() {
              let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var ds, xs, fs, Bs;
              return {
                refillRate: null !== (ds = null !== (xs = ss.exceptionRateLimiterRefillRate) && void 0 !== xs ? xs : ss.__exceptionRateLimiterRefillRate) && void 0 !== ds ? ds : 1,
                bucketSize: null !== (fs = null !== (Bs = ss.exceptionRateLimiterBucketSize) && void 0 !== Bs ? Bs : ss.__exceptionRateLimiterBucketSize) && void 0 !== fs ? fs : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: fq
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const ss = this._instance.config.capture_exceptions;
            let ds = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return ed(ss) ? ds = gf(gf({}, ds), ss) : (Sd(ss) ? this._remoteEnabled : ss) && (ds = gf(gf({}, ds), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), ds
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (fq.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(ss) {
            var ds, xs, fs;
            (null === (ds = Xd.__PosthogExtensions__) || void 0 === ds ? void 0 : ds.errorWrappingFunctions) ? ss(): null === (xs = Xd.__PosthogExtensions__) || void 0 === xs || null === (fs = xs.loadExternalDependency) || void 0 === fs || fs.call(xs, this._instance, "exception-autocapture", (ds => {
              if (ds) return fq.error("failed to load script", ds);
              ss()
            }))
          }
          _stopCapturing() {
            var ss, ds, xs;
            null === (ss = this._unwrapOnError) || void 0 === ss || ss.call(this), this._unwrapOnError = void 0, null === (ds = this._unwrapUnhandledRejection) || void 0 === ds || ds.call(this), this._unwrapUnhandledRejection = void 0, null === (xs = this._unwrapConsoleError) || void 0 === xs || xs.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(ss) {
            if (!ss.ok) return;
            const ds = ss.config;
            "autocaptureExceptions" in ds && (this._remoteEnabled = !!ds.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [As]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(ss) {
            try {
              var ds, xs, fs;
              const Bs = null !== (ds = null == ss || null === (xs = ss.$exception_list) || void 0 === xs || null === (xs = xs[0]) || void 0 === xs ? void 0 : xs.type) && void 0 !== ds ? ds : "Exception";
              if (this._rateLimiter.consumeRateLimit(Bs)) return void fq.info("Skipping exception capture because of client rate limiting.", {
                exception: Bs
              });
              null === (fs = this._instance.exceptions) || void 0 === fs || fs.sendExceptionEvent(ss)
            } catch (ss) {}
          }
        },
        exceptions: class {
          constructor(ss) {
            var ds, xs;
            this._suppressionRules = [], this._errorPropertiesBuilder = new vf([new sJ, new rJ, new dJ, new jJ, new YJ, new GJ, new fJ, new XJ], function(ss) {
              for (var ds = arguments.length, xs = new Array(ds > 1 ? ds - 1 : 0), fs = 1; fs < ds; fs++) xs[fs - 1] = arguments[fs];
              return function(ds) {
                let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const Bs = [],
                  Gs = ds.split("\n"),
                  Ys = Math.min(Gs.length, fs + 1e3),
                  Xs = [];
                for (let qs = fs; Ys > qs; qs++) {
                  const ds = Gs[qs];
                  if (ds.length > 1024) continue;
                  const fs = Qf.test(ds) ? ds.replace(Qf, "$1") : ds;
                  if (!fs.match(/\S*Error: /)) {
                    for (const ds of xs) {
                      const xs = ds(fs, ss);
                      if (xs) {
                        Bs.push(xs);
                        const ss = Pf(Bs);
                        if (ss) {
                          for (let ds = Xs.length - 1; ds >= 0; ds--) {
                            const xs = Xs[ds];
                            if (ss.start >= xs.start + xs.length) break;
                            Xs.pop()
                          }
                          Xs.push(ss)
                        }
                        break
                      }
                    }
                    if (hf(Bs, Xs) >= 50) break
                  }
                }
                const rs = [...Xs].sort(((ss, ds) => ds.start - ss.start)),
                  Es = rs[rs.length - 1];
                if (Es) {
                  const ss = Mf(Bs, Es);
                  Bs.splice(Es.start - ss, ss);
                  for (const ds of rs) ds.start -= ss
                }
                for (const ss of rs) nf(Bs, ss);
                return Xs.some((ss => 0 === ss.start && Bs.length === ss.length)) && function(ss) {
                    const ds = ss.map((ss => `${ss.function}|${ss.filename}|${ss.lineno}|${ss.colno}|${ss.module}`));
                    let xs = 0;
                    for (let fs = 1; ds.length > fs; fs++) Df(ds, fs, xs) && (xs = fs);
                    ss.push(...ss.splice(0, xs))
                  }(Bs),
                  function(ss) {
                    if (!ss.length) return [];
                    const ds = Array.from(ss);
                    return ds.reverse(), ds.slice(0, 50).map((ss => {
                      return gf(gf({}, ss), {}, {
                        filename: ss.filename || (xs = ds, xs[xs.length - 1] || {}).filename,
                        function: ss.function || "?"
                      });
                      var xs
                    }))
                  }(Bs)
              }
            }("web:javascript", lf, If)), this._instance = ss, this._suppressionRules = null !== (ds = null === (xs = this._instance.persistence) || void 0 === xs ? void 0 : xs.get_property("$error_tracking_suppression_rules")) && void 0 !== ds ? ds : [], this._exceptionStepsConfig = wJ(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new LJ(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = wJ(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(ss) {
            var ds, xs, fs;
            if (!ss.ok) return;
            const Bs = ss.config;
            if (!("errorTracking" in Bs)) return;
            const Gs = null !== (ds = null === (xs = Bs.errorTracking) || void 0 === xs ? void 0 : xs.suppressionRules) && void 0 !== ds ? ds : [],
              Ys = null === (fs = Bs.errorTracking) || void 0 === fs ? void 0 : fs.captureExtensionExceptions;
            this._suppressionRules = Gs, this._instance.persistence && this._instance.persistence.register({
              [zs]: this._suppressionRules,
              [as]: Ys
            })
          }
          get _captureExtensionExceptions() {
            var ss;
            const ds = !!this._instance.get_property(as),
              xs = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (ss = null != xs ? xs : ds) && void 0 !== ss && ss
          }
          buildProperties(ss, ds) {
            return this._errorPropertiesBuilder.buildFromUnknown(ss, {
              syntheticException: null == ds ? void 0 : ds.syntheticException,
              mechanism: {
                handled: null == ds ? void 0 : ds.handled
              }
            })
          }
          addExceptionStep(ss, ds) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!bd(ss) || 0 === ss.trim().length) return void hq.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: xs,
                droppedKeys: fs
              } = function(ss) {
                if (!ss) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const ds = [];
                return {
                  sanitizedProperties: Object.keys(ss).reduce(((xs, fs) => NJ.has(fs) ? (ds.push(fs), xs) : (xs[fs] = ss[fs], xs)), {}),
                  droppedKeys: ds
                }
              }(this._coerceExceptionStepProperties(ds));
              fs.length > 0 && hq.warn("Ignoring reserved exception step fields", {
                droppedKeys: fs
              }), this._exceptionStepsBuffer.add(gf({
                [EJ]: ss,
                [qJ]: (new Date).toISOString()
              }, xs))
            } catch (ss) {
              hq.error("Failed to add exception step. Ignoring breadcrumb.", ss)
            }
          }
          sendExceptionEvent(ss) {
            try {
              const ds = ss.$exception_list;
              if (this._isExceptionList(ds)) {
                if (this._matchesSuppressionRule(ds)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void hq.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(ds)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void hq.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(ds)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void hq.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(ds)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void hq.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const xs = this._exceptionStepsConfig.enabled && Hd(ss.$exception_steps) ? this._addBufferedExceptionSteps(ss) : ss,
                fs = function() {
                  if ("u" > typeof process) {
                    var ss;
                    const ds = null === (ss = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === ss ? void 0 : ss.trim();
                    if (ds) return ds
                  }
                  const ds = globalThis._posthogReleaseId;
                  return "string" == typeof ds && ds.length > 0 ? ds : void 0
                }();
              fs && (xs.$release_id = fs);
              try {
                const ss = this._instance.capture("$exception", xs, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return ss && this._exceptionStepsBuffer.clear(), ss
              } catch (ss) {
                return tq(ss) || hq.error("Failed to capture exception event. Dropping this exception.", ss), void this._exceptionStepsBuffer.clear()
              }
            } catch (ss) {
              return void(tq(ss) || hq.error("Failed to process exception event. Ignoring this exception.", ss))
            }
          }
          _addBufferedExceptionSteps(ss) {
            try {
              const ds = this._exceptionStepsBuffer.getAttachable();
              return 0 === ds.length ? ss : gf(gf({}, ss), {}, {
                $exception_steps: ds
              })
            } catch (Bs) {
              return hq.error("Failed to read buffered exception steps. Capturing exception without steps.", Bs), ss
            }
          }
          _addDroppedExceptionStep(ss) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [EJ]: ss,
              [qJ]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(ss) {
            return ed(ss) ? gf({}, ss) : {}
          }
          _getExceptionStepsConfig() {
            var ss, ds;
            return null !== (ss = null === (ds = this._instance.config.error_tracking) || void 0 === ds ? void 0 : ds.exception_steps) && void 0 !== ss ? ss : {}
          }
          _matchesSuppressionRule(ss) {
            if (0 === ss.length) return !1;
            try {
              const ds = ss.reduce(((ss, ds) => {
                let {
                  type: xs,
                  value: fs
                } = ds;
                return bd(xs) && xs.length > 0 && ss.$exception_types.push(xs), bd(fs) && fs.length > 0 && ss.$exception_values.push(fs), ss
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((ss => {
                const xs = ss.values.map((ss => {
                  const xs = GE[ss.operator],
                    fs = ds[ss.key];
                  if (!xs || !fs) return !1;
                  const Bs = ud(ss.value) ? ss.value : [ss.value];
                  return Bs.length > 0 && xs(Bs, fs)
                }));
                return "OR" === ss.type ? xs.some(Boolean) : xs.every(Boolean)
              }))
            } catch (ss) {
              return hq.warn("Failed to evaluate suppression rules. Capturing the exception.", ss), !1
            }
          }
          _isExtensionException(ss) {
            const ds = ss.flatMap((ss => {
                var ds, xs;
                return null !== (ds = null === (xs = ss.stacktrace) || void 0 === xs ? void 0 : xs.frames) && void 0 !== ds ? ds : []
              })),
              xs = ds.filter((ss => {
                let {
                  filename: ds
                } = ss;
                return !!ds && jN.some((ss => ds.startsWith(ss)))
              }));
            return 0 !== xs.length && (!xs.every((ss => {
              let {
                filename: ds
              } = ss;
              return !!ds && ds.startsWith(Dq)
            })) || ss.some((ss => {
              let {
                type: ds,
                value: xs
              } = ss;
              return "NoResponse" === ds || bd(xs) && sN.some((ss => {
                let {
                  value: ds,
                  exact: fs
                } = ss;
                return fs ? xs === ds : xs.includes(ds)
              }))
            })) && !ds.some((ss => {
              let {
                in_app: ds,
                filename: xs
              } = ss;
              return ds && !(null == xs ? void 0 : xs.startsWith(Dq))
            })))
          }
          _isInjectedBrowserScriptException(ss) {
            return ss.some((ss => {
              let {
                value: ds
              } = ss;
              return bd(ds) && dN.some((ss => ds.includes(ss)))
            }))
          }
          _isPostHogException(ss) {
            if (ss.length > 0) {
              var ds, xs, fs, Bs;
              const Gs = null !== (ds = null === (xs = ss[0].stacktrace) || void 0 === xs ? void 0 : xs.frames) && void 0 !== ds ? ds : [],
                Ys = Gs[Gs.length - 1];
              return null !== (fs = null == Ys || null === (Bs = Ys.filename) || void 0 === Bs ? void 0 : Bs.includes("posthog.com/static")) && void 0 !== fs && fs
            }
            return !1
          }
          _isExceptionList(ss) {
            return !Hd(ss) && ud(ss)
          }
        }
      },
      CN = gf({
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
            const ds = ss.config;
            if ("productTours" in ds) {
              var xs, fs;
              if (this._persistence && this._persistence.register({
                  [ms]: !!ds.productTours
                }), !pq(this._instance)) return !this._productTourManager && Hd(null === (xs = this._persistence) || void 0 === xs ? void 0 : xs.props.ph_product_tours) || Oq.info("product tours disabled; stopping and clearing cached tours"), null === (fs = this._productTourManager) || void 0 === fs || fs.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && pq(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(ss) {
            var ds, xs, fs;
            (null === (ds = Xd.__PosthogExtensions__) || void 0 === ds ? void 0 : ds.generateProductTours) ? ss(): null === (xs = Xd.__PosthogExtensions__) || void 0 === xs || null === (fs = xs.loadExternalDependency) || void 0 === fs || fs.call(xs, this._instance, "product-tours", (ds => {
              ds ? Oq.error("Could not load product tours script", ds) : ss()
            }))
          }
          _startProductTours() {
            var ss;
            !this._productTourManager && (null === (ss = Xd.__PosthogExtensions__) || void 0 === ss ? void 0 : ss.generateProductTours) && (this._productTourManager = Xd.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(ss) {
            let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (ud(this._cachedTours) && !ds) return void ss(this._cachedTours, {
              isLoaded: !0
            });
            const xs = this._persistence;
            if (xs) {
              const fs = xs.props[Nj];
              if (ud(fs) && !ds) return this._cachedTours = fs, void ss(fs, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: ds => {
                if (!pq(this._instance)) return void ss([], {
                  isLoaded: !0
                });
                const fs = ds.statusCode;
                if (200 !== fs || !ds.json) {
                  const xs = `Product Tours API could not be loaded, status: ${fs}`;
                  return 0 === fs ? ds.error || Oq.warn(xs) : Oq.error(xs), void ss([], {
                    isLoaded: !1,
                    error: xs
                  })
                }
                const Bs = ud(ds.json.product_tours) ? ds.json.product_tours : [];
                this._cachedTours = Bs, xs && xs.register({
                  [Nj]: Bs
                }), ss(Bs, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(ss) {
            Hd(this._productTourManager) ? ss([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(ss)
          }
          showProductTour(ss) {
            var ds;
            null === (ds = this._productTourManager) || void 0 === ds || ds.showTourById(ss)
          }
          previewTour(ss) {
            this._productTourManager ? this._productTourManager.previewTour(ss) : this._loadScript((() => {
              var ds;
              this._startProductTours(), null === (ds = this._productTourManager) || void 0 === ds || ds.previewTour(ss)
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
            var ds;
            null === (ds = this._productTourManager) || void 0 === ds || ds.resetTour(ss)
          }
          resetAllTours() {
            var ss;
            null === (ss = this._productTourManager) || void 0 === ss || ss.resetAllTours()
          }
          cancelPendingTour(ss) {
            var ds;
            null === (ds = this._productTourManager) || void 0 === ds || ds.cancelPendingTour(ss)
          }
        }
      }, UN),
      AN = {
        siteApps: class {
          constructor(ss) {
            this._instance = ss, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(ss, ds) {
            if (!ds) return;
            const xs = this.globalsForEvent(ds);
            this._bufferedInvocations.push(xs), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var ss;
            return null === (ss = Xd._POSTHOG_REMOTE_CONFIG) || void 0 === ss || null === (ss = ss[this._instance.config.token]) || void 0 === ss ? void 0 : ss.siteApps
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
            var ds, xs, fs, Bs, Gs, Ys, Xs;
            if (!ss) throw new Error("Event payload is required");
            const rs = {},
              Es = this._instance.get_property("$groups") || [],
              qs = this._instance.get_property("$stored_group_properties") || {};
            for (const [ws, Ls] of Object.entries(qs)) rs[ws] = {
              id: Es[ws],
              type: ws,
              properties: Ls
            };
            const {
              $set_once: Ns,
              $set: Ks
            } = ss;
            return {
              event: gf(gf({}, vJ(ss, uq)), {}, {
                properties: gf(gf(gf({}, ss.properties), Ks ? {
                  $set: gf(gf({}, null !== (ds = null === (xs = ss.properties) || void 0 === xs ? void 0 : xs.$set) && void 0 !== ds ? ds : {}), Ks)
                } : {}), Ns ? {
                  $set_once: gf(gf({}, null !== (fs = null === (Bs = ss.properties) || void 0 === Bs ? void 0 : Bs.$set_once) && void 0 !== fs ? fs : {}), Ns)
                } : {}),
                elements_chain: null !== (Gs = null === (Ys = ss.properties) || void 0 === Ys ? void 0 : Ys.$elements_chain) && void 0 !== Gs ? Gs : "",
                distinct_id: null === (Xs = ss.properties) || void 0 === Xs ? void 0 : Xs.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: rs
            }
          }
          _prepareElementForSiteApp(ss) {
            var ds;
            const xs = null === (ds = ss.tagName) || void 0 === ds ? void 0 : ds.toLowerCase();
            return "style" === xs && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(ss) || (gq.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === xs && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(ss) || (gq.error("prepare_external_dependency_script returned null"), null) : ss
          }
          _patchSiteAppElementInsertionMethods() {
            var ss, ds, xs, fs, Bs, Gs, Ys, Xs;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const rs = null == jd ? void 0 : jd.defaultView,
              Es = null == rs || null === (ss = rs.Node) || void 0 === ss ? void 0 : ss.prototype;
            if (!rs || !Es) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const qs = [],
              Ns = this,
              Ks = new WeakSet,
              ws = (ss, ds, xs) => {
                if (!(null == ss ? void 0 : ss[ds])) return;
                const fs = ss[ds];
                ss[ds] = xs(fs), qs.push((() => {
                  ss[ds] = fs
                }))
              },
              Ls = ss => {
                if (Ks.has(ss)) return ss;
                const ds = Ns._prepareElementForSiteApp(ss);
                return ds && Ks.add(ds), ds
              },
              Vs = ss => ss.map((ss => "string" == typeof ss ? ss : Ls(ss))).filter((ss => !cd(ss)));
            return ws(Es, "appendChild", (ss => function(ds) {
              const xs = Ls(ds);
              return xs ? ss.call(this, xs) : ds
            })), ws(Es, "insertBefore", (ss => function(ds, xs) {
              const fs = Ls(ds);
              return fs ? ss.call(this, fs, xs) : ds
            })), ws(Es, "replaceChild", (ss => function(ds, xs) {
              const fs = Ls(ds);
              return fs ? ss.call(this, fs, xs) : xs
            })), [null === (ds = rs.Element) || void 0 === ds ? void 0 : ds.prototype, null === (xs = rs.Document) || void 0 === xs ? void 0 : xs.prototype, null === (fs = rs.DocumentFragment) || void 0 === fs ? void 0 : fs.prototype].forEach((ss => {
              ws(ss, "append", (ss => function() {
                for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
                return ss.apply(this, Vs(xs))
              })), ws(ss, "prepend", (ss => function() {
                for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
                return ss.apply(this, Vs(xs))
              }))
            })), [null === (Bs = rs.Element) || void 0 === Bs ? void 0 : Bs.prototype, null === (Gs = rs.CharacterData) || void 0 === Gs ? void 0 : Gs.prototype, null === (Ys = rs.DocumentType) || void 0 === Ys ? void 0 : Ys.prototype].forEach((ss => {
              ws(ss, "before", (ss => function() {
                for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
                return ss.apply(this, Vs(xs))
              })), ws(ss, "after", (ss => function() {
                for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
                return ss.apply(this, Vs(xs))
              })), ws(ss, "replaceWith", (ss => function() {
                for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
                const Bs = Vs(xs);
                return xs.length && !Bs.length ? void 0 : ss.apply(this, Bs)
              }))
            })), ws(null === (Xs = rs.Element) || void 0 === Xs ? void 0 : Xs.prototype, "insertAdjacentElement", (ss => function(ds, xs) {
              const fs = Ls(xs);
              return fs ? ss.call(this, ds, fs) : null
            })), this._restoreSiteAppElementPatches = () => {
              qs.forEach((ss => ss())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let ss = !1;
            return () => {
              var ds;
              ss || (ss = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (ds = this._restoreSiteAppElementPatches) || void 0 === ds || ds.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(ss) {
            let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const xs = this._patchSiteAppElementInsertionMethods();
            try {
              const fs = ss(xs);
              return ds && xs(), fs
            } catch (ss) {
              throw xs(), ss
            }
          }
          setupSiteApp(ss) {
            const ds = this.apps[ss.id],
              xs = () => {
                var xs;
                !ds.errored && this._bufferedInvocations.length && (gq.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${ss.id}`), this._bufferedInvocations.forEach((ss => this._runWithPreparedSiteAppElements((() => {
                  var xs;
                  return null === (xs = ds.processEvent) || void 0 === xs ? void 0 : xs.call(ds, ss)
                })))), ds.processedBuffer = !0), Object.values(this.apps).every((ss => ss.processedBuffer || ss.errored)) && (null === (xs = this._stopBuffering) || void 0 === xs || xs.call(this))
              };
            let fs = !1;
            const Bs = Bs => {
              ds.errored = !Bs, ds.loaded = !0, gq.info(`Site app with id ${ss.id} ${Bs?"loaded":"errored"}`), fs && xs()
            };
            try {
              const {
                processEvent: xs
              } = this._runWithPreparedSiteAppElements((ds => ss.init({
                posthog: this._instance,
                callback(ss) {
                  ds(), Bs(ss)
                }
              })), !1);
              xs && (ds.processEvent = xs), fs = !0
            } catch (ds) {
              gq.error(eq + ss.id, ds), Bs(!1)
            }
            if (fs && ds.loaded) try {
              xs()
            } catch (xs) {
              gq.error(`Error while processing buffered events PostHog app with config id ${ss.id}`, xs), ds.errored = !0
            }
          }
          _setupSiteApps() {
            const ss = this.siteAppLoaders || [];
            for (const ds of ss) this.apps[ds.id] = {
              id: ds.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const ds of ss) this.setupSiteApp(ds)
          }
          _onCapturedEvent(ss) {
            if (0 === Object.keys(this.apps).length) return;
            const ds = this.globalsForEvent(ss);
            for (const xs of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var ss;
                return null === (ss = xs.processEvent) || void 0 === ss ? void 0 : ss.call(xs, ds)
              }))
            } catch (ds) {
              gq.error(`Error while processing event ${ss.event} for site app ${xs.id}`, ds)
            }
          }
          onRemoteConfig(ss) {
            var ds, xs, fs;
            if (null === (ds = this.siteAppLoaders) || void 0 === ds ? void 0 : ds.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (ss => this._onCapturedEvent(ss)))) : void gq.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (xs = this._stopBuffering) || void 0 === xs || xs.call(this), !ss.ok) return;
            const Bs = ss.config;
            if (null === (fs = Bs.siteApps) || void 0 === fs ? void 0 : fs.length)
              if (this.isEnabled)
                for (const {
                    id: Xs,
                    url: rs
                  }
                  of Bs.siteApps) {
                  var Gs, Ys;
                  Xd[`__$$ph_site_app_${Xs}`] = this._instance, null === (Gs = Xd.__PosthogExtensions__) || void 0 === Gs || null === (Ys = Gs.loadSiteApp) || void 0 === Ys || Ys.call(Gs, this._instance, rs, (ss => {
                    if (ss) return gq.error(eq + Xs, ss)
                  }))
                } else gq.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      zN = {
        tracingHeaders: class {
          constructor(ss) {
            this._instance = ss, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const ss = this._syncHostnamesForPatch();
              var ds, xs;
              ss ? (Sd(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (ds = Xd.__PosthogExtensions__) || void 0 === ds || null === (ds = ds.tracingHeadersPatchFns) || void 0 === ds ? void 0 : ds._patchXHR(ss, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), Sd(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (xs = Xd.__PosthogExtensions__) || void 0 === xs || null === (xs = xs.tracingHeadersPatchFns) || void 0 === xs ? void 0 : xs._patchFetch(ss, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(ss) {
            var ds, xs, fs;
            (null === (ds = Xd.__PosthogExtensions__) || void 0 === ds ? void 0 : ds.tracingHeadersPatchFns) ? ss(): null === (xs = Xd.__PosthogExtensions__) || void 0 === xs || null === (fs = xs.loadExternalDependency) || void 0 === fs || fs.call(xs, this._instance, "tracing-headers", (ds => {
              if (ds) return Yq.error("failed to load script", ds);
              ss()
            }))
          }
          _getConfiguredHostnames() {
            var ss, ds;
            return null !== (ss = null !== (ds = this._instance.config.tracing_headers) && void 0 !== ds ? ds : this._instance.config.addTracingHeaders) && void 0 !== ss ? ss : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const ss = this._getConfiguredHostnames();
            return ud(ss) ? (ud(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...ss) : this._hostnamesForPatch = [...ss], ss.length > 0 ? this._hostnamesForPatch : void 0) : (ud(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = ss || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var ss, ds;
            null === (ss = this._restoreXHRPatch) || void 0 === ss || ss.call(this), null === (ds = this._restoreFetchPatch) || void 0 === ds || ds.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      aN = gf({
        surveys: class extends Wq {
          constructor(ss) {
            var ds;
            super(new yq(ss), (ds = ss, {
              get projectToken() {
                return ds.config.token
              },
              kv: new Tq(ds)
            })), this._instance = ss
          }
          _sendSurveysRequest(ss, ds) {
            const xs = ds.query ? Wr(ss, ds.query) : ss;
            return new Promise((ss => {
              var fs;
              this._instance._send_request({
                method: ds.method,
                url: this._instance.requestRouter.endpointFor(null !== (fs = ds.target) && void 0 !== fs ? fs : "api", xs),
                data: ds.body,
                headers: ds.headers,
                timeout: ds.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: ds.transport,
                compression: ds.compression,
                timestampMode: ds.sentAt,
                callback: ss
              })
            }))
          }
        }
      }, UN),
      lN = {
        toolbar: class {
          constructor(ss) {
            this.instance = ss
          }
          _setToolbarState(ss) {
            Xd.ph_toolbar_state = ss
          }
          _getToolbarState() {
            var ss;
            return null !== (ss = Xd.ph_toolbar_state) && void 0 !== ss ? ss : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var fs, Bs;
            if (jG(this.instance.config)) return !1;
            if (!hj || !jd) return !1;
            ss = null !== (fs = ss) && void 0 !== fs ? fs : hj.location, xs = null !== (Bs = xs) && void 0 !== Bs ? Bs : hj.history;
            try {
              if (!ds) {
                try {
                  hj.localStorage.setItem("test", "test"), hj.localStorage.removeItem("test")
                } catch (ss) {
                  return !1
                }
                ds = null == hj ? void 0 : hj.localStorage
              }
              const fs = Zq || kY(ss.hash, "__posthog") || kY(ss.hash, "state");
              let Bs;
              const Gs = fs ? wf((() => JSON.parse(atob(decodeURIComponent(fs))))) || wf((() => JSON.parse(decodeURIComponent(fs)))) : null;
              return Gs && "ph_authorize" === Gs.action ? (Bs = Gs, Bs.source = "url", Bs && Object.keys(Bs).length > 0 && (Gs.desiredHash ? ss.hash = Gs.desiredHash : xs ? xs.replaceState(xs.state, "", ss.pathname + ss.search) : ss.hash = "")) : (Bs = JSON.parse(ds.getItem(Cq) || "{}"), Bs.source = "localstorage", delete Bs.userIntent), !(!Bs.token || this.instance.config.token !== Bs.token || (this.loadToolbar(Bs), 0))
            } catch (ss) {
              return !1
            }
          }
          _callLoadToolbar(ss) {
            const ds = Xd.ph_load_toolbar || Xd.ph_load_editor;
            !Hd(ds) && gd(ds) ? ds(ss, this.instance) : Aq.warn("No toolbar load function found")
          }
          loadToolbar(ss) {
            const ds = !!(null == jd ? void 0 : jd.getElementById("__POSTHOG_TOOLBAR__"));
            if (!hj || ds) return !1;
            const xs = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              fs = gf(gf({
                token: this.instance.config.token
              }, ss), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, xs ? {
                instrument: !1
              } : {});
            if (hj.localStorage.setItem(Cq, JSON.stringify(gf(gf({}, fs), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(fs);
            else if (0 === this._getToolbarState()) {
              var Bs, Gs;
              this._setToolbarState(1), null === (Bs = Xd.__PosthogExtensions__) || void 0 === Bs || null === (Gs = Bs.loadExternalDependency) || void 0 === Gs || Gs.call(Bs, this.instance, "toolbar", (ss => {
                if (ss) return Aq.error("[Toolbar] Failed to load", ss), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(fs)
              })), sG(hj, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(fs)
              }))
            }
            return !0
          }
          _loadEditor(ss) {
            return this.loadToolbar(ss)
          }
          maybeLoadEditor() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(ss, ds, xs)
          }
        }
      },
      oN = gf({
        experiments: class ss {
          get _config() {
            return this._instance.config
          }
          constructor(ds) {
            var xs = this;
            this._instance = ds, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let ds = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              xs.getWebExperiments((ds => {
                ss._logInfo("retrieved web experiments from the server"), xs._flagToExperiments = new Map, ds.forEach((ds => {
                  if (ds.feature_flag_key) {
                    var fs;
                    xs._flagToExperiments && (ss._logInfo("setting flag key ", ds.feature_flag_key, " to web experiment ", ds), null === (fs = xs._flagToExperiments) || void 0 === fs || fs.set(ds.feature_flag_key, ds));
                    const Bs = xs._instance.getFeatureFlag(ds.feature_flag_key);
                    bd(Bs) && ds.variants[Bs] && xs._applyTransforms(ds.name, Bs, ds.variants[Bs].transforms)
                  } else if (ds.variants)
                    for (const Bs in ds.variants) {
                      const fs = ds.variants[Bs];
                      ss._matchesTestVariant(fs, xs._instance) && xs._applyTransforms(ds.name, Bs, fs.transforms)
                    }
                }))
              }), ds)
            }, this._instance.onFeatureFlags((ss => {
              this.onFeatureFlags(ss)
            }))
          }
          initialize() {}
          onFeatureFlags(ds) {
            if (this._is_bot()) ss._logInfo(xN);
            else if (!this._config.disable_web_experiments) {
              if (Hd(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              ss._logInfo("applying feature flags", ds), ds.forEach((ss => {
                var ds;
                if (this._flagToExperiments && (null === (ds = this._flagToExperiments) || void 0 === ds ? void 0 : ds.has(ss))) {
                  var xs;
                  const ds = this._instance.getFeatureFlag(ss),
                    fs = null === (xs = this._flagToExperiments) || void 0 === xs ? void 0 : xs.get(ss);
                  ds && (null == fs ? void 0 : fs.variants[ds]) && this._applyTransforms(fs.name, ds, fs.variants[ds].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const ds = ss.getWindowLocation();
            if (null == ds ? void 0 : ds.search) {
              const xs = IY(null == ds ? void 0 : ds.search, "__experiment_id"),
                fs = IY(null == ds ? void 0 : ds.search, "__experiment_variant");
              xs && fs && (ss._logInfo(`previewing web experiments ${xs} && ${fs}`), this.getWebExperiments((ss => {
                this._showPreviewWebExperiment(parseInt(xs), fs, ss)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(ss, ds, xs) {
            if (this._config.disable_web_experiments && !xs) return ss([]);
            const fs = this._instance.get_property("$web_experiments");
            if (fs && !ds) return ss(fs);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: ds => ss(200 === ds.statusCode && ds.json && ds.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(ds, xs, fs) {
            const Bs = fs.filter((ss => ss.id === ds));
            Bs && Bs.length > 0 && (ss._logInfo(`Previewing web experiment [${Bs[0].name}] with variant [${xs}]`), this._applyTransforms(Bs[0].name, xs, Bs[0].variants[xs].transforms))
          }
          static _matchesTestVariant(ds, xs) {
            return !Hd(ds.conditions) && ss._matchUrlConditions(ds, xs) && ss._matchUTMConditions(ds)
          }
          static _matchUrlConditions(ds, xs) {
            var fs;
            if (Hd(ds.conditions) || Hd(null === (fs = ds.conditions) || void 0 === fs ? void 0 : fs.url)) return !0;
            const Bs = ss.getWindowLocation();
            if (Bs) {
              var Gs, Ys, Xs;
              const ss = vG(xs, Bs.href);
              return !(null === (Gs = ds.conditions) || void 0 === Gs ? void 0 : Gs.url) || fN[null !== (Ys = null === (Xs = ds.conditions) || void 0 === Xs ? void 0 : Xs.urlMatchType) && void 0 !== Ys ? Ys : "icontains"](ds.conditions.url, ss)
            }
            return !1
          }
          static getWindowLocation() {
            return null == hj ? void 0 : hj.location
          }
          static _matchUTMConditions(ss) {
            var ds;
            if (Hd(ss.conditions) || Hd(null === (ds = ss.conditions) || void 0 === ds ? void 0 : ds.utm)) return !0;
            const xs = hY();
            if (xs.utm_source) {
              var fs, Bs, Gs, Ys, Xs, rs, Es, qs;
              const ds = !(null === (fs = ss.conditions) || void 0 === fs || null === (fs = fs.utm) || void 0 === fs ? void 0 : fs.utm_campaign) || (null === (Bs = ss.conditions) || void 0 === Bs || null === (Bs = Bs.utm) || void 0 === Bs ? void 0 : Bs.utm_campaign) == xs.utm_campaign,
                Ns = !(null === (Gs = ss.conditions) || void 0 === Gs || null === (Gs = Gs.utm) || void 0 === Gs ? void 0 : Gs.utm_source) || (null === (Ys = ss.conditions) || void 0 === Ys || null === (Ys = Ys.utm) || void 0 === Ys ? void 0 : Ys.utm_source) == xs.utm_source,
                Ks = !(null === (Xs = ss.conditions) || void 0 === Xs || null === (Xs = Xs.utm) || void 0 === Xs ? void 0 : Xs.utm_medium) || (null === (rs = ss.conditions) || void 0 === rs || null === (rs = rs.utm) || void 0 === rs ? void 0 : rs.utm_medium) == xs.utm_medium,
                ws = !(null === (Es = ss.conditions) || void 0 === Es || null === (Es = Es.utm) || void 0 === Es ? void 0 : Es.utm_term) || (null === (qs = ss.conditions) || void 0 === qs || null === (qs = qs.utm) || void 0 === qs ? void 0 : qs.utm_term) == xs.utm_term;
              return ds && Ks && ws && Ns
            }
            return !1
          }
          static _logInfo(ss) {
            for (var ds = arguments.length, xs = new Array(ds > 1 ? ds - 1 : 0), fs = 1; fs < ds; fs++) xs[fs - 1] = arguments[fs];
            oB.info(`[WebExperiments] ${ss}`, xs)
          }
          _applyTransforms(ds, xs, fs) {
            this._is_bot() ? ss._logInfo(xN) : "control" !== xs ? fs.forEach((fs => {
              if (fs.selector) {
                var Bs;
                ss._logInfo(`applying transform of variant ${xs} for experiment ${ds} `, fs);
                const Gs = null === (Bs = document) || void 0 === Bs ? void 0 : Bs.querySelectorAll(fs.selector);
                null == Gs || Gs.forEach((ss => {
                  const ds = ss;
                  fs.html && (ds.innerHTML = fs.html), fs.css && ds.setAttribute("style", fs.css)
                }))
              }
            })) : ss._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return sd && this._instance ? jE(sd, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, UN),
      mN = {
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
            const ds = ss.config.conversations;
            Hd(ds) || (Td(ds) ? this._isConversationsEnabled = ds : (this._isConversationsEnabled = ds.enabled, this._remoteConfig = ds), this.loadIfEnabled())
          }
          reset() {
            var ss;
            null === (ss = this._conversationsManager) || void 0 === ss || ss.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (jG(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const ss = null == Xd ? void 0 : Xd.__PosthogExtensions__;
            if (ss && !Sd(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const ds = ss.initConversations;
                  if (ds) return this._completeInitialization(ds), void(this._isInitializing = !1);
                  const xs = ss.loadExternalDependency;
                  if (!xs) return void this._handleLoadError(oj);
                  xs(this._instance, "conversations", (ds => {
                    ds || !ss.initConversations ? this._handleLoadError("Could not load conversations script", ds) : this._completeInitialization(ss.initConversations), this._isInitializing = !1
                  }))
                } catch (ss) {
                  this._handleLoadError("Error initializing conversations", ss), this._isInitializing = !1
                }
              } else JN.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(ss) {
            if (this._remoteConfig) try {
              this._conversationsManager = ss(this._remoteConfig, this._instance), this._loadFailed = !1, JN.info("Conversations loaded successfully")
            } catch (ss) {
              this._handleLoadError("Error completing conversations initialization", ss)
            } else JN.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(ss, ds) {
            JN.error(ss, ds), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : JN.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !cd(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : jG(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : Sd(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? Hd(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == Xd ? void 0 : Xd.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var ss, ds;
            return null !== (ss = null === (ds = this._conversationsManager) || void 0 === ds ? void 0 : ds.isVisible()) && void 0 !== ss && ss
          }
          sendMessage(ss, ds, xs) {
            var fs = this;
            return Pd((function*() {
              return fs._conversationsManager ? fs._conversationsManager.sendMessage(ss, ds, xs) : (JN.warn(BN), null)
            }))()
          }
          getMessages(ss, ds) {
            var xs = this;
            return Pd((function*() {
              return xs._conversationsManager ? xs._conversationsManager.getMessages(ss, ds) : (JN.warn(BN), null)
            }))()
          }
          markAsRead(ss) {
            var ds = this;
            return Pd((function*() {
              return ds._conversationsManager ? ds._conversationsManager.markAsRead(ss) : (JN.warn(BN), null)
            }))()
          }
          getTickets(ss) {
            var ds = this;
            return Pd((function*() {
              return ds._conversationsManager ? ds._conversationsManager.getTickets(ss) : (JN.warn(BN), null)
            }))()
          }
          requestRestoreLink(ss) {
            var ds = this;
            return Pd((function*() {
              return ds._conversationsManager ? ds._conversationsManager.requestRestoreLink(ss) : (JN.warn(BN), null)
            }))()
          }
          restoreFromToken(ss) {
            var ds = this;
            return Pd((function*() {
              return ds._conversationsManager ? ds._conversationsManager.restoreFromToken(ss) : (JN.warn(BN), null)
            }))()
          }
          restoreFromUrlToken() {
            var ss = this;
            return Pd((function*() {
              return ss._conversationsManager ? ss._conversationsManager.restoreFromUrlToken() : (JN.warn(BN), null)
            }))()
          }
          getCurrentTicketId() {
            var ss, ds;
            return null !== (ss = null === (ds = this._conversationsManager) || void 0 === ds ? void 0 : ds.getCurrentTicketId()) && void 0 !== ss ? ss : null
          }
          getWidgetSessionId() {
            var ss, ds;
            return null !== (ss = null === (ds = this._conversationsManager) || void 0 === ds ? void 0 : ds.getWidgetSessionId()) && void 0 !== ss ? ss : null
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
      IN = {
        logs: class extends KN {
          constructor(ss) {
            super({
              get() {
                var ds;
                return null == ss || null === (ds = ss.config) || void 0 === ds ? void 0 : ds.logs
              },
              captureHintKey: Is,
              get remoteConfigWillArrive() {
                var ds, xs;
                return !(null === (ds = ss._shouldDisableFlags) || void 0 === ds ? void 0 : ds.call(ss)) || !!(null === (xs = Xd._POSTHOG_REMOTE_CONFIG) || void 0 === xs || null === (xs = xs[ss.config.token]) || void 0 === xs ? void 0 : xs.config)
              }
            }, (() => function(ss) {
              var ds;
              const xs = {};
              if (xs.distinctId = ss.get_distinct_id(), ss.sessionManager) {
                const {
                  sessionId: ds,
                  windowId: fs,
                  sessionStartTimestamp: Bs,
                  lastActivityTimestamp: Gs
                } = ss.sessionManager.checkAndGetSessionAndWindowId(!0);
                xs.sessionId = ds, xs.windowId = fs, Hd(Bs) || (xs.sessionStartTimestamp = Bs), Hd(Gs) || (xs.lastActivityTimestamp = Gs)
              }
              if ((null == Xd || null === (ds = Xd.location) || void 0 === ds ? void 0 : ds.href) && (xs.currentUrl = ss.config.disable_capture_url_hashes ? Kf(Xd.location.href) : Xd.location.href), ss.featureFlags) {
                const ds = ss.featureFlags.getFlags();
                ds && ds.length > 0 && (xs.activeFeatureFlags = ds)
              }
              return xs
            }(ss))), this._instance = ss, this.name = eE, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const ss = mB("[logs]"),
              ds = null == Xd ? void 0 : Xd.__PosthogExtensions__;
            if (!ds) return void ss.error("PostHog Extensions not found.");
            const xs = ds.loadExternalDependency;
            if (xs) return ss => {
              xs(this._instance, "logs", (xs => {
                const fs = ds.logs;
                ss(xs, (null == fs ? void 0 : fs.initializeLogs) ? {
                  initialize: ss => fs.initializeLogs(ss),
                  replay(ss, ds) {
                    var xs;
                    return null === (xs = fs.replayConsoleBuffer) || void 0 === xs ? void 0 : xs.call(fs, ss, ds)
                  }
                } : void 0)
              }))
            };
            ss.error(oj)
          }
        }
      },
      QN = {
        metrics: class {
          constructor(ss) {
            this._instance = ss, this._logger = mB("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var ss;
            if (this._disposed) return;
            const ds = !!(null === (ss = this._instance.config.metrics) || void 0 === ss ? void 0 : ss.network);
            ds && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (ss => {
              let ds = !0;
              const xs = () => ds ? (ss => {
                  var ds;
                  const xs = null === (ds = ss.config.metrics) || void 0 === ds ? void 0 : ds.network;
                  return !0 === xs ? {} : xs || void 0
                })(ss) : void 0,
                fs = uN(ss, xs),
                Bs = gN(ss, xs);
              return () => {
                ds = !1, fs(), Bs()
              }
            })(this._instance) : !ds && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var ss;
            const ds = null === (ss = this._instance) || void 0 === ss || null === (ss = ss.config) || void 0 === ss ? void 0 : ss.metrics;
            var xs;
            return this._core && this._resolvedFrom === ds || (null === (xs = this._core) || void 0 === xs || xs.reset(), this._resolvedFrom = ds, this._core = new aB(this._createHost(), function(ss) {
              var ds, xs, fs, Bs, Gs;
              const Ys = null == ss ? void 0 : ss.resourceAttributes;
              return {
                serviceName: null !== (ds = null == Ys ? void 0 : Ys["service.name"]) && void 0 !== ds ? ds : null == ss ? void 0 : ss.serviceName,
                serviceVersion: null !== (xs = null == Ys ? void 0 : Ys["service.version"]) && void 0 !== xs ? xs : null == ss ? void 0 : ss.serviceVersion,
                environment: null !== (fs = null == Ys ? void 0 : Ys["deployment.environment"]) && void 0 !== fs ? fs : null == ss ? void 0 : ss.environment,
                resourceAttributes: Ys,
                beforeSend: null == ss ? void 0 : ss.beforeSend,
                flushIntervalMs: null !== (Bs = null == ss ? void 0 : ss.flushIntervalMs) && void 0 !== Bs ? Bs : 1e4,
                maxSeriesPerFlush: null !== (Gs = null == ss ? void 0 : ss.maxSeriesPerFlush) && void 0 !== Gs ? Gs : 1e3
              }
            }(ds), this._logger)), this._core
          }
          count(ss) {
            let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              xs = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(ss, ds, xs)
          }
          gauge(ss, ds, xs) {
            this._getCore().gauge(ss, ds, xs)
          }
          histogram(ss, ds, xs) {
            this._getCore().histogram(ss, ds, xs)
          }
          flush(ss) {
            if (!this._core) return Promise.resolve();
            if (ss) {
              const ds = this._core.drainWindow();
              return ds && this._sendMetricsBatch(ds, ss), Promise.resolve()
            }
            return this._core.flush().catch((ss => this._logger.error("PostHog metrics flush failed:", ss)))
          }
          reset() {
            var ss;
            null === (ss = this._core) || void 0 === ss || ss.reset()
          }
          dispose() {
            var ss, ds;
            this._disposed = !0, null === (ss = this._stopNetworkMetrics) || void 0 === ss || ss.call(this), this._stopNetworkMetrics = void 0, null === (ds = this._core) || void 0 === ds || ds.reset()
          }
          _createHost() {
            const ss = this._instance,
              ds = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !ss.is_capturing()
              },
              _sendMetricsBatch: ss => ds._sendMetricsBatch(ss),
              getLibraryId: () => Gs.LIB_NAME,
              getLibraryVersion: () => Gs.LIB_VERSION
            }
          }
          _sendMetricsBatch(ss, ds) {
            return new Promise((xs => {
              let fs = !1;
              const Bs = ss => {
                  fs || (fs = !0, clearTimeout(Gs), xs(ss))
                },
                Gs = setTimeout((() => Bs({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(gf(gf({
                method: "POST",
                url: this._metricsUrl(),
                data: ss,
                compression: "best-available",
                batchKey: "metrics"
              }, ds && {
                transport: ds
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(ss) {
                  const ds = ss.statusCode;
                  if (ds >= 200 && 300 > ds) Bs({
                    kind: "ok"
                  });
                  else if (413 === ds) Bs({
                    kind: "too-large"
                  });
                  else if (0 !== ds && 408 !== ds && 429 !== ds && 500 > ds) Bs({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${ds}`)
                  });
                  else {
                    var xs;
                    Bs({
                      kind: "retry-later",
                      error: null !== (xs = ss.error) && void 0 !== xs ? xs : new Error(`metrics request failed with status ${ds}`)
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
      kN = {
        webMCP: class {
          constructor(ss) {
            this._instance = ss, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const ss = null == jd ? void 0 : jd.modelContext;
            if (!ss || !gd(ss.registerTool)) return;
            const ds = eN.get(ss);
            if (ds) return ds.instances.add(this._instance), void(this._isPatched = !0);
            const xs = {
                instances: new Set([this._instance])
              },
              fs = ss.registerTool,
              Bs = this;
            Gq(ss, "registerTool", (ss => {
              const ds = ss;
              return function(ss) {
                let fs = ss;
                for (var Gs = arguments.length, Ys = new Array(Gs > 1 ? Gs - 1 : 0), Xs = 1; Xs < Gs; Xs++) Ys[Xs - 1] = arguments[Xs];
                try {
                  fs = Bs._wrapTool(ss, xs)
                } catch (xs) {
                  return ds.call(this, ss, ...Ys)
                }
                return ds.call(this, fs, ...Ys)
              }
            })), ss.registerTool !== fs && (eN.set(ss, xs), this._isPatched = !0)
          }
          _wrapTool(ss, ds) {
            if (!ss || !gd(ss.execute)) return ss;
            const xs = ss.execute,
              fs = this,
              {
                tool: Bs,
                injected: Gs
              } = function(ss, ds) {
                const xs = {
                    intent: !1,
                    model: !1
                  },
                  fs = ss.inputSchema;
                if (! function(ss) {
                    return !!Sd(ss) || ed(ss) && Object.keys(ss).every((ss => RN.has(ss) || ss.startsWith("x-"))) && !0 !== ss.additionalProperties && !ed(ss.additionalProperties) && (!ss.type || "object" === ss.type) && (!ss.properties || ed(ss.properties)) && (!ss.required || ud(ss.required))
                  }(fs)) return {
                  tool: cN(ss),
                  injected: xs
                };
                const Bs = (null == fs ? void 0 : fs.properties) || {},
                  Gs = ss => WN(Bs, ss) || ud(null == fs ? void 0 : fs.required) && fs.required.includes(ss);
                if (xs.intent = ds.intent && !Gs("context"), xs.model = ds.model && !Gs("llm_model"), !xs.intent && !xs.model) return {
                  tool: cN(ss),
                  injected: xs
                };
                const Ys = gf({}, Bs),
                  Xs = ud(null == fs ? void 0 : fs.required) ? [...fs.required] : [];
                return xs.intent && (Ys.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, Xs.includes("context") || Xs.push("context")), xs.model && (Ys.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, Xs.includes("llm_model") || Xs.push("llm_model")), {
                  tool: cN(ss, gf(gf({}, fs), {}, {
                    type: (null == fs ? void 0 : fs.type) || "object",
                    properties: Ys,
                    required: Xs
                  })),
                  injected: xs
                }
              }(ss, function(ss) {
                const ds = {
                  intent: !1,
                  model: !1
                };
                for (const xs of ss.instances) {
                  const ss = bN(xs.config.capture_webmcp);
                  ds.intent || (ds.intent = !0 === (null == ss ? void 0 : ss.intent)), ds.model || (ds.model = !0 === (null == ss ? void 0 : ss.model))
                }
                return ds
              }(ds));
            return Object.defineProperty(Bs, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var Ys = arguments.length, Xs = new Array(Ys), rs = 0; rs < Ys; rs++) Xs[rs] = arguments[rs];
                const Es = new Date,
                  qs = function(ss, ds) {
                    if (!ed(ss)) return {};
                    try {
                      const xs = ds.intent ? HN(ss.context, 2048, !0) : void 0,
                        fs = ds.model ? HN(ss.llm_model, 256) : void 0;
                      return gf(gf({}, xs && "{}" !== xs ? {
                        intent: xs
                      } : {}), fs && "unknown" !== fs.toLowerCase() ? {
                        model: fs
                      } : {})
                    } catch (ss) {
                      return {}
                    }
                  }(Xs[0], Gs),
                  Ns = function(ss, ds) {
                    const xs = ss[0];
                    if (!ed(xs)) return ss;
                    try {
                      const fs = ds.intent && WN(xs, "context"),
                        Bs = ds.model && WN(xs, "llm_model");
                      if (!fs && !Bs) return ss;
                      const Gs = gf({}, xs);
                      return fs && delete Gs.context, Bs && delete Gs.llm_model, [Gs, ...ss.slice(1)]
                    } catch (ds) {
                      return ss
                    }
                  }(Xs, Gs);
                let Ks;
                try {
                  Ks = xs.apply(this === Bs ? ss : this, Ns)
                } catch (ss) {
                  throw fs._captureToolCall(ds, Bs, Es, !0, qs), ss
                }
                return (ws = Ks) && "function" == typeof ws.then ? Promise.resolve(Ks).then((ss => (fs._captureToolCall(ds, Bs, Es, vN(ss), qs), ss)), (ss => {
                  throw fs._captureToolCall(ds, Bs, Es, !0, qs), ss
                })) : (fs._captureToolCall(ds, Bs, Es, vN(Ks), qs), Ks);
                var ws
              }
            }), Bs
          }
          _captureToolCall(ss, ds, xs, fs, Bs) {
            const Gs = Date.now() - xs.getTime();
            for (const Ys of ss.instances) {
              const Xs = bN(Ys.config.capture_webmcp);
              if (Xs) try {
                Ys.capture("$mcp_tool_call", gf(gf({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: ds.name,
                  $mcp_resource_name: ds.name,
                  $mcp_tool_description: ds.description,
                  $mcp_server_name: null == dd ? void 0 : dd.hostname,
                  $mcp_duration_ms: Gs,
                  $mcp_is_error: fs
                }, Xs.intent && Bs.intent ? {
                  $mcp_intent: Bs.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), Xs.model && Bs.model ? {
                  $mcp_llm_model: Bs.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: xs
                })
              } catch (ss) {
                continue
              }
            }
          }
        }
      };
    ME.__defaultExtensionClasses = gf({}, gf(gf(gf(gf(gf(gf(gf(gf(gf(gf(gf(gf(gf(gf({}, UN), TN), yN), ZN), CN), AN), aN), zN), lN), oN), mN), IN), QN), kN));
    const PN = function() {
      Gs.SDK_DIST_CHANNEL = "npm";
      const ss = WE[mE] = new ME;
      return function() {
        function ss() {
          ss.done || (ss.done = !0, or = !1, QB(WE, (function(ss) {
            ss._dom_loaded()
          })))
        }(null == jd ? void 0 : jd.addEventListener) ? "complete" === jd.readyState ? ss() : sG(jd, "DOMContentLoaded", ss, {
          capture: !1
        }): hj && oB.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), ss
    }()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);