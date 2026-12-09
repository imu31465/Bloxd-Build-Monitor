export const id = 319;
export const ids = [319];
export const modules = {
  43996: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => mr,
      f: () => EA
    });
    const le = "0.9.4",
      Me = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: le
      };
    var ae = Me;
    const Re = "$early_access_features",
      ne = "$active_feature_flags",
      Ye = "$feature_flag_details",
      re = "$feature_flag_errors",
      oe = "$feature_flag_evaluated_at",
      Ke = "$feature_flag_request_id",
      ie = "$minimal_flag_called_events",
      Ae = "$enabled_feature_flags",
      we = "$stored_group_properties",
      fe = "$stored_person_properties",
      Ne = "$flag_call_reported",
      Pe = "$flag_call_reported_session_id",
      me = "$feature_flag_payloads",
      pe = "$override_feature_flags",
      ce = "$override_feature_flag_payloads",
      ve = "visibilitychange",
      Se = "$people_distinct_id",
      he = "distinct_id",
      Ge = "$device_id",
      Fe = "$device_model",
      ge = "__alias",
      te = "__cmpns",
      Be = "$fbc",
      ze = "$fbc_persistence",
      Le = "$fbp",
      Te = "$fbp_persistence",
      Ue = "__timers",
      qe = "$autocapture_disabled_server_side",
      Je = "$heatmaps_enabled_server_side",
      We = "$exception_capture_enabled_server_side",
      Ce = "$error_tracking_suppression_rules",
      ye = "$error_tracking_capture_extension_exceptions",
      Ie = "$web_vitals_enabled_server_side",
      He = "$dead_clicks_enabled_server_side",
      se = "$product_tours_enabled_server_side",
      be = "$logs_capture_enabled_server_side",
      de = "$web_vitals_allowed_metrics",
      ke = "$session_recording_remote_config",
      Oe = "$session_recording_enabled_server_side",
      Xe = "$replay_sample_rate",
      xe = "$replay_override_sampling",
      Ee = "$replay_override_linked_flag",
      Ve = "$replay_override_url_trigger",
      ue = "$replay_override_event_trigger",
      Ze = "$sesid",
      De = "$session_is_sampled",
      eQ = "$session_past_minimum_duration",
      QQ = "$session_recording_url_trigger_activated_session",
      jQ = "$session_recording_event_trigger_activated_session",
      lQ = "$debug_first_full_snapshot_timestamp",
      MQ = "$sess_rec_flush_size",
      aQ = "$groups",
      RQ = "$surveys",
      nQ = "$surveys_loaded_at",
      YQ = "$surveys_activated",
      rQ = "$surveys_activated_session",
      oQ = "$surveys_activated_timestamps",
      KQ = "ph_product_tours",
      iQ = "$product_tours_activated",
      AQ = "$product_tours_activated_session",
      wQ = "$conversations_widget_session_id",
      fQ = "$conversations_ticket_id",
      NQ = "$conversations_widget_state",
      PQ = "$conversations_user_traits",
      mQ = "$user_state",
      pQ = "$client_session_props",
      cQ = "$capture_rate_limit",
      vQ = "$initial_campaign_params",
      SQ = "$initial_referrer_info",
      hQ = "$initial_person_info",
      GQ = "$epp",
      FQ = "$posthog_cookieless",
      gQ = "$cookieless_mode",
      tQ = "$sdk_debug_extensions_init_method",
      BQ = "$sdk_debug_extensions_init_time_ms",
      zQ = "$sdk_debug_recording_script_not_loaded",
      LQ = "$sdk_debug_replay_stale_config",
      TQ = "$sdk_debug_replay_event_trigger_status",
      UQ = "$sdk_debug_replay_linked_flag_trigger_status",
      qQ = "$sdk_debug_replay_matched_recording_trigger_groups",
      JQ = "$sdk_debug_replay_pending_trigger_conditions",
      WQ = "$sdk_debug_replay_remote_trigger_matching_config",
      CQ = "$sdk_debug_replay_trigger_groups_count",
      yQ = "$sdk_debug_replay_url_trigger_status",
      IQ = "$session_recording_start_reason",
      HQ = "PostHog loadExternalDependency extension not found.",
      sQ = "anonymous",
      bQ = "identified",
      dQ = "identified_only",
      kQ = "beforeunload",
      OQ = "$pageview",
      XQ = "$pageleave",
      xQ = "$identify",
      EQ = "$groupidentify",
      VQ = "u" > typeof window ? window : void 0,
      uQ = "u" > typeof globalThis ? globalThis : VQ,
      ZQ = null == uQ ? void 0 : uQ.navigator,
      DQ = null == uQ ? void 0 : uQ.document,
      ej = null == uQ ? void 0 : uQ.location,
      Qj = null == uQ ? void 0 : uQ.fetch,
      jj = (null == uQ ? void 0 : uQ.XMLHttpRequest) && "withCredentials" in new uQ.XMLHttpRequest ? uQ.XMLHttpRequest : void 0,
      lj = null == uQ ? void 0 : uQ.AbortController,
      Mj = null == uQ ? void 0 : uQ.CompressionStream,
      aj = null == ZQ ? void 0 : ZQ.userAgent,
      Rj = "undefined" != typeof globalThis ? globalThis : VQ;
    Rj && "undefined" == typeof self && (Rj.self = Rj), Rj && "undefined" == typeof File && (Rj.File = function() {});
    const nj = null != VQ ? VQ : {};
    var Yj = function(ee) {
        return ee.AnonymousId = "anonymous_id", ee.DistinctId = "distinct_id", ee.Props = "props", ee.EnablePersonProcessing = "enable_person_processing", ee.PersonMode = "person_mode", ee.FeatureFlagDetails = "feature_flag_details", ee.FeatureFlags = "feature_flags", ee.FeatureFlagPayloads = "feature_flag_payloads", ee.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", ee.BootstrapFeatureFlags = "bootstrap_feature_flags", ee.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", ee.OverrideFeatureFlags = "override_feature_flags", ee.Queue = "queue", ee.AiQueue = "ai_queue", ee.AiCaptureQueue = "ai_capture_queue", ee.LogsQueue = "logs_queue", ee.OptedOut = "opted_out", ee.SessionId = "session_id", ee.SessionStartTimestamp = "session_start_timestamp", ee.SessionLastTimestamp = "session_timestamp", ee.PersonProperties = "person_properties", ee.GroupProperties = "group_properties", ee.InstalledAppBuild = "installed_app_build", ee.InstalledAppVersion = "installed_app_version", ee.SessionReplay = "session_replay", ee.PushRegistered = "push_registered", ee.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", ee.SurveyLastSeenDate = "survey_last_seen_date", ee.SurveysInProgress = "surveys_in_progress", ee.SurveysSeen = "surveys_seen", ee.Surveys = "surveys", ee.RemoteConfig = "remote_config", ee.FlagsEndpointWasHit = "flags_endpoint_was_hit", ee.DeviceId = "device_id", ee
      }({}),
      rj = function(ee) {
        return ee.GZipJS = "gzip-js", ee.Base64 = "base64", ee
      }({});
    const oj = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      Kj = ["token"];

    function ij(ee, Qe) {
      return -1 !== ee.indexOf(Qe)
    }
    const Aj = function(ee) {
        return ee.trim()
      },
      wj = function(ee) {
        return ee.replace(/^\$/, "")
      };

    function fj(ee) {
      var Qe;
      const je = [];
      return null !== (Qe = JSON.stringify(ee, (function(ee, Qe) {
        if ("bigint" == typeof Qe) return Qe.toString();
        if ("function" != typeof Qe && "symbol" != typeof Qe) {
          if (Qe instanceof Error) return {
            name: Qe.name,
            message: Qe.message,
            stack: Qe.stack
          };
          if (Qe && "object" == typeof Qe) {
            for (; je.length > 0 && je[je.length - 1] !== this;) je.pop();
            if (je.includes(Qe)) return "[Circular]";
            je.push(Qe)
          }
          return Qe
        }
      }))) && void 0 !== Qe ? Qe : "null"
    }
    const Nj = Object.prototype,
      Pj = Nj.hasOwnProperty,
      mj = Nj.toString,
      pj = Array.isArray || function(ee) {
        return "[object Array]" === mj.call(ee)
      },
      cj = ee => "function" == typeof ee,
      vj = ee => ee === Object(ee) && !pj(ee),
      Sj = ee => {
        if (vj(ee)) {
          for (const Qe in ee)
            if (Pj.call(ee, Qe)) return !1;
          return !0
        }
        return !1
      },
      hj = ee => void 0 === ee,
      Gj = ee => "[object String]" == mj.call(ee),
      Fj = ee => Gj(ee) && 0 === ee.trim().length,
      gj = ee => null === ee,
      tj = ee => hj(ee) || gj(ee),
      Bj = ee => "[object Number]" == mj.call(ee) && ee == ee,
      zj = ee => Bj(ee) && ee > 0,
      Lj = ee => "[object Boolean]" === mj.call(ee),
      Tj = ee => ij(oj, ee),
      Uj = ee => ij(Kj, ee);

    function qj(ee) {
      return null === ee || "object" != typeof ee
    }

    function Jj(ee, Qe) {
      return {}.toString.call(ee) === `[object ${Qe}]`
    }

    function Wj(ee) {
      switch ({}.toString.call(ee)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return yj(ee, Error)
      }
    }

    function Cj(ee) {
      return "u" > typeof Event && yj(ee, Event)
    }

    function yj(ee, Qe) {
      try {
        return ee instanceof Qe
      } catch (ee) {
        return !1
      }
    }
    const Ij = [!0, "true", 1, "1", "yes"],
      Hj = ee => ij(Ij, ee),
      sj = [!1, "false", 0, "0", "no"];

    function bj(ee, Qe, je, le, Me, ae, Re) {
      try {
        var ne = ee[ae](Re),
          Ye = ne.value
      } catch (ee) {
        return void je(ee)
      }
      ne.done ? Qe(Ye) : Promise.resolve(Ye).then(le, Me)
    }

    function dj(ee) {
      return function() {
        var Qe = this,
          je = arguments;
        return new Promise((function(le, Me) {
          var ae = ee.apply(Qe, je);

          function Re(ee) {
            bj(ae, le, Me, Re, ne, "next", ee)
          }

          function ne(ee) {
            bj(ae, le, Me, Re, ne, "throw", ee)
          }
          Re(void 0)
        }))
      }
    }
    const kj = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      Oj = new Map,
      Xj = function(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!ee) return !1;
        const je = function(ee, Qe) {
            let je = "";
            for (let le = 0; Qe.length > le; le++) {
              const ee = Qe[le];
              je += ee.length + ":" + ee
            }
            return ee.length + ":" + ee + "|" + Qe.length + ":" + je
          }(ee, Qe),
          le = Oj.get(je);
        if (void 0 !== le) return le;
        const Me = ee.toLowerCase(),
          ae = kj.concat(Qe).some((ee => -1 !== Me.indexOf(ee.toLowerCase())));
        return 256 > Oj.size || Oj.clear(), Oj.set(je, ae), ae
      };

    function xj(ee, Qe, je, le, Me) {
      return Qe > je && (le.warn("min cannot be greater than max."), Qe = je), Bj(ee) ? ee > je ? (le.warn(" cannot be  greater than max: " + je + ". Using max value instead."), je) : Qe > ee ? (le.warn(" cannot be less than min: " + Qe + ". Using min value instead."), Qe) : ee : (le.warn(" must be a number. using max or fallback. max: " + je + ", fallback: " + Me), xj(null != Me ? Me : je, Qe, je, le))
    }
    var Ej = class {
      constructor(ee) {
        this._buckets = {}, this._onBucketRateLimited = ee._onBucketRateLimited, this._bucketSize = xj(ee.bucketSize, 0, 100, ee._logger), this._refillRate = xj(ee.refillRate, 0, this._bucketSize, ee._logger), this._refillInterval = xj(ee.refillInterval, 0, 864e5, ee._logger)
      }
      _applyRefill(ee, Qe) {
        const je = Math.floor((Qe - ee.lastAccess) / this._refillInterval);
        je > 0 && (ee.tokens = Math.min(ee.tokens + je * this._refillRate, this._bucketSize), ee.lastAccess = ee.lastAccess + je * this._refillInterval)
      }
      consumeRateLimit(ee) {
        var Qe;
        const je = Date.now(),
          le = String(ee);
        let Me = this._buckets[le];
        return Me ? this._applyRefill(Me, je) : (Me = {
          tokens: this._bucketSize,
          lastAccess: je
        }, this._buckets[le] = Me), 0 === Me.tokens || (Me.tokens--, 0 === Me.tokens && (null === (Qe = this._onBucketRateLimited) || void 0 === Qe || Qe.call(this, ee)), 0 === Me.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const Vj = "Mobile",
      uj = "Android",
      Zj = "Tablet",
      Dj = "Android Tablet",
      el = "iPad",
      Ql = "Apple Watch",
      jl = "Safari",
      ll = "BlackBerry",
      Ml = "Samsung Internet",
      al = "Chrome",
      Rl = "Chrome iOS",
      nl = "Internet Explorer",
      Yl = "Internet Explorer Mobile",
      rl = "Opera",
      ol = "Microsoft Edge",
      Kl = "Firefox",
      il = "Firefox iOS",
      Al = "Nintendo",
      wl = "PlayStation",
      fl = "Xbox",
      Nl = "Android Mobile",
      Pl = "Mobile Safari",
      ml = "Windows",
      pl = "Windows Phone",
      cl = "Nokia",
      vl = "Ouya",
      Sl = "Generic " + Vj.toLowerCase(),
      hl = "Generic " + Zj.toLowerCase(),
      Gl = "Konqueror",
      Fl = "Oculus Browser",
      gl = "Vivaldi",
      tl = "Yandex",
      Bl = "Whale",
      zl = "DuckDuckGo",
      Ll = "Pale Moon",
      Tl = "Waterfox",
      Ul = "Brave",
      ql = "Claude",
      Jl = "Codex",
      Wl = "ChatGPT",
      Cl = "Google Search App",
      yl = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      Il = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      Hl = new RegExp(fl, "i"),
      sl = new RegExp("PlayStation \\w+", "i"),
      bl = new RegExp("Nintendo \\w+", "i"),
      dl = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      kl = {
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
      Ol = function(ee, Qe, je, le) {
        Qe = Qe || "";
        const Me = function(ee) {
          return (null == ee ? void 0 : ee.brave) ? Ul : null
        }(je);
        return Me || ((null == le ? void 0 : le.detectGoogleSearchApp) && ij(ee, "GSA/") ? Cl : ij(ee, " OPR/") && ij(ee, "Mini") ? "Opera Mini" : ij(ee, " OPR/") ? rl : dl.test(ee) ? ll : ij(ee, "IEMobile") || ij(ee, "WPDesktop") ? Yl : ij(ee, "OculusBrowser") ? Fl : ij(ee, "SamsungBrowser") ? Ml : ij(ee, "Edge") || ij(ee, "Edg/") ? ol : ij(ee, "Vivaldi/") ? gl : ij(ee, "YaBrowser/") ? tl : ij(ee, "Whale/") ? Bl : ij(ee, "DuckDuckGo/") || ij(ee, "Ddg/") ? zl : ij(ee, "Claude/") ? ql : ij(ee, "Codex/") ? Jl : ij(ee, "ChatGPT/") ? Wl : ij(ee, "FBIOS") ? "Facebook Mobile" : ij(ee, "UCWEB") || ij(ee, "UCBrowser") ? "UC Browser" : ij(ee, "CriOS") ? Rl : ij(ee, "CrMo") || ij(ee, al) ? al : ij(ee, uj) && ij(ee, jl) ? Nl : ij(ee, "FxiOS") ? il : ij(ee.toLowerCase(), Gl.toLowerCase()) ? Gl : ij(ee, "Brave/") ? Ul : ((ee, Qe) => Qe && ij(Qe, "Apple") || function(ee) {
          return ij(ee, jl) && !ij(ee, al) && !ij(ee, uj)
        }(ee))(ee, Qe) ? ij(ee, Vj) ? Pl : jl : ij(ee, "PaleMoon/") ? Ll : ij(ee, "Waterfox/") ? Tl : ij(ee, Kl) ? Kl : ij(ee, "MSIE") || ij(ee, "Trident/") ? nl : ij(ee, "Gecko") ? Kl : "")
      },
      Xl = {
        [Yl]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [ol]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [al]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [Rl]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [jl]: [yl],
        [Pl]: [yl],
        [rl]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [Kl]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [il]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [Gl]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [ll]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), yl],
        [Nl]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [Ml]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [Fl]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [gl]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [tl]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [Bl]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [Ul]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [ql]: [Il],
        [Jl]: [Il],
        [Wl]: [Il],
        [zl]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [Ll]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [Tl]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [Cl]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [nl]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      xl = function(ee, Qe, je, le) {
        const Me = Ol(ee, Qe, je, le),
          ae = Xl[Me];
        if (hj(ae)) return null;
        for (let Re = 0; ae.length > Re; Re++) {
          const Qe = ee.match(ae[Re]);
          if (Qe) return parseFloat(Qe[Qe.length - 2])
        }
        return null
      },
      El = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), ee => [fl, ee && ee[1] || ""]],
        [new RegExp(Al, "i"), [Al, ""]],
        [new RegExp(wl, "i"), [wl, ""]],
        [dl, [ll, ""]],
        [new RegExp(ml, "i"), (ee, Qe) => {
          if (/Phone/.test(Qe) || /WPDesktop/.test(Qe)) return [pl, ""];
          if (new RegExp(Vj).test(Qe) && !/IEMobile\b/.test(Qe)) return ["Windows Mobile", ""];
          const je = /Windows NT ([0-9.]+)/i.exec(Qe);
          if (je && je[1]) {
            let ee = kl[je[1]] || "";
            return /arm/i.test(Qe) && (ee = "RT"), [ml, ee]
          }
          return [ml, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, ee => ee && ee[3] ? ["iOS", [ee[3], ee[4], ee[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, ee => {
          let Qe = "";
          return ee && ee.length >= 3 && (Qe = hj(ee[2]) ? ee[3] : ee[2]), ["watchOS", Qe]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), ee => ee && ee[2] ? [uj, [ee[2], ee[3], ee[4] || "0"].join(".")] : [uj, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, ee => {
          const Qe = ["Mac OS X", ""];
          return ee && ee[1] && (Qe[1] = [ee[1], ee[2], ee[3] || "0"].join(".")), Qe
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      Vl = function(ee) {
        for (let Qe = 0; El.length > Qe; Qe++) {
          const [je, le] = El[Qe], Me = je.exec(ee), ae = Me && (cj(le) ? le(Me, ee) : le);
          if (ae) return ae
        }
        return ["", ""]
      },
      ul = function(ee) {
        return bl.test(ee) ? Al : sl.test(ee) ? wl : Hl.test(ee) ? fl : new RegExp(vl, "i").test(ee) ? vl : new RegExp("(Windows Phone|WPDesktop)", "i").test(ee) ? pl : /iPad/.test(ee) ? el : /iPod/.test(ee) ? "iPod Touch" : /iPhone/.test(ee) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(ee) ? Ql : dl.test(ee) ? ll : /(kobo)\s(ereader|touch)/i.test(ee) ? "Kobo" : new RegExp(cl, "i").test(ee) ? cl : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(ee) || /(kf[a-z]+)( bui|\)).+silk\//i.test(ee) ? "Kindle Fire" : /(Android|ZTE)/i.test(ee) ? new RegExp(Vj).test(ee) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(ee) || /pixel[\daxl ]{1,6}/i.test(ee) && !/pixel c/i.test(ee) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(ee) || /lmy47v/i.test(ee) && !/QTAQZ3/i.test(ee) ? uj : Dj : new RegExp("(pda|Mobile)", "i").test(ee) ? Sl : new RegExp(Zj, "i").test(ee) && !new RegExp("Tablet pc", "i").test(ee) ? hl : ""
      },
      Zl = function(ee, Qe) {
        var je;
        const le = ul(ee);
        return le === el || le === Dj || "Kobo" === le || "Kindle Fire" === le || le === hl ? Zj : le === Al || le === fl || le === wl || le === vl ? "Console" : le === Ql ? "Wearable" : le ? Vj : "Android" === (null == Qe ? void 0 : Qe.userAgentDataPlatform) && (null !== (je = null == Qe ? void 0 : Qe.maxTouchPoints) && void 0 !== je ? je : 0) > 0 ? 600 > Math.min(null !== (Me = null == Qe ? void 0 : Qe.screenWidth) && void 0 !== Me ? Me : 0, null !== (ae = null == Qe ? void 0 : Qe.screenHeight) && void 0 !== ae ? ae : 0) / (null !== (Re = null == Qe ? void 0 : Qe.devicePixelRatio) && void 0 !== Re ? Re : 1) ? Vj : Zj : "Desktop";
        var Me, ae, Re
      },
      Dl = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      eM = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", Dl],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", Dl],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", Dl],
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
      QM = "[Truncated]",
      jM = "[Unserializable]";

    function lM(ee) {
      let Qe = "";
      for (let je = 0; ee.length > je; je++) {
        const le = ee.charCodeAt(je);
        if (55296 > le || le > 56319) Qe += 56320 > le || le > 57343 ? ee[je] : "\ufffd";
        else {
          const le = ee.charCodeAt(je + 1);
          56320 > le || le > 57343 ? Qe += "\ufffd" : (Qe += ee[je] + ee[je + 1], je++)
        }
      }
      return Qe
    }

    function MM(ee, Qe) {
      if (!Qe) return ee;
      let je = [];
      try {
        je = Object.keys(Qe)
      } catch (ee) {
        je = []
      }
      for (const le of je) {
        let je;
        try {
          je = Qe[le]
        } catch (ee) {
          je = jM
        }
        Object.defineProperty(ee, le, {
          value: je,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return ee
    }
    Date, Date;
    const aM = 3e5;
    var RM = class {
      record(ee) {
        if ("too-large" === ee.kind) return;
        if ("retry-later" !== ee.kind) return void this.reset();
        if (!ee.retryAfterMs) return;
        const Qe = this.isOpen(),
          je = Date.now(),
          le = Math.min(ee.retryAfterMs, aM);
        if (!Qe) return this._installedAt = je, void(this._until = je + le);
        this._until = Math.max(this._until, Math.min(je + le, this._installedAt + aM))
      }
      remainingMs() {
        const ee = Date.now();
        if (this._installedAt - 5e3 > ee) return this.reset(), 0;
        const Qe = Math.min(aM, Math.max(0, this._until - ee));
        return 0 === Qe && this.reset(), Qe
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
    const nM = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function YM(ee, Qe) {
      return "string" == typeof(je = ee) && nM.test(je) ? ee : Qe();
      var je
    }

    function rM(ee, Qe) {
      const je = new Error(Qe);
      try {
        Object.defineProperty(je, "name", {
          value: ee,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (ee) {}
      return je
    }

    function oM(ee) {
      return ee ? ee.split("#")[0] : ee
    }

    function KM(ee) {
      try {
        return ee()
      } catch (ee) {
        return
      }
    }

    function iM(ee, Qe) {
      const je = setTimeout(ee, Qe);
      return null != je && je.unref && (null == je || je.unref()), je
    }

    function AM(ee, Qe, je) {
      return wM.apply(this, arguments)
    }

    function wM() {
      return (wM = dj((function*(ee, Qe, je) {
        let le;
        try {
          return yield Promise.race([ee, new Promise(((ee, Me) => {
            le = iM((() => {
              try {
                null == je || je(), ee()
              } catch (ee) {
                Me(ee)
              }
            }), Qe)
          }))])
        } finally {
          clearTimeout(le)
        }
      }))).apply(this, arguments)
    }

    function fM(ee) {
      return fM = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
        return typeof ee
      } : function(ee) {
        return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
      }, fM(ee)
    }

    function NM(ee, Qe, je) {
      return (Qe = function(ee) {
        var Qe = function(ee) {
          if ("object" != fM(ee) || !ee) return ee;
          var Qe = ee[Symbol.toPrimitive];
          if (void 0 !== Qe) {
            var je = Qe.call(ee, "string");
            if ("object" != fM(je)) return je;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(ee)
        }(ee);
        return "symbol" == fM(Qe) ? Qe : Qe + ""
      }(Qe)) in ee ? Object.defineProperty(ee, Qe, {
        value: je,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ee[Qe] = je, ee
    }

    function PM(ee, Qe) {
      var je = Object.keys(ee);
      if (Object.getOwnPropertySymbols) {
        var le = Object.getOwnPropertySymbols(ee);
        Qe && (le = le.filter((function(Qe) {
          return Object.getOwnPropertyDescriptor(ee, Qe).enumerable
        }))), je.push.apply(je, le)
      }
      return je
    }

    function mM(ee) {
      for (var Qe = 1; arguments.length > Qe; Qe++) {
        var je = null != arguments[Qe] ? arguments[Qe] : {};
        Qe % 2 ? PM(Object(je), !0).forEach((function(Qe) {
          NM(ee, Qe, je[Qe])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(je)) : PM(Object(je)).forEach((function(Qe) {
          Object.defineProperty(ee, Qe, Object.getOwnPropertyDescriptor(je, Qe))
        }))
      }
      return ee
    }
    let pM, cM, vM, SM;

    function hM(ee) {
      var Qe;
      const je = globalThis._posthogChunkIds,
        le = globalThis._debugIds;
      if (!je && !le) return;
      const Me = je ? Object.keys(je) : [],
        ae = le ? Object.keys(le) : [];
      if (SM && GM(je, Me, cM) && GM(le, ae, vM)) return SM;
      cM = je ? mM({}, je) : void 0, vM = le ? mM({}, le) : void 0, SM = {}, null !== (Qe = pM) && void 0 !== Qe || (pM = {});
      const Re = (Qe, je) => {
        for (const Me of Qe) {
          const Qe = je[Me];
          if (!Qe) continue;
          const ae = null == pM ? void 0 : pM[Me];
          if (ae) {
            SM[ae] = Qe;
            continue
          }
          const Re = ee(Me);
          for (let ee = Re.length - 1; ee >= 0; ee--) {
            var le;
            const je = null === (le = Re[ee]) || void 0 === le ? void 0 : le.filename;
            if (je) {
              SM[je] = Qe, pM[Me] = je;
              break
            }
          }
        }
      };
      return le && Re(ae, le), je && Re(Me, je), SM
    }

    function GM(ee, Qe, je) {
      return ee && je ? Qe.length === Object.keys(je).length && Qe.every((Qe => ee[Qe] === je[Qe])) : ee === je
    }
    var FM = class {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = ee, this.stackParser = Qe, this.modifiers = je
      }
      buildFromUnknown(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const je = Qe && Qe.mechanism || {
            handled: !0,
            type: "generic"
          },
          le = this.buildCoercingContext(je, Qe, 0).apply(ee),
          Me = this.buildParsingContext(Qe),
          ae = this.parseStacktrace(le, Me);
        return {
          $exception_list: this.convertToExceptionList(ae, je),
          $exception_level: "error"
        }
      }
      modifyFrames(ee) {
        var Qe = this;
        return dj((function*() {
          for (const je of ee) je.stacktrace && je.stacktrace.frames && pj(je.stacktrace.frames) && (je.stacktrace.frames = yield Qe.applyModifiers(je.stacktrace.frames));
          return ee
        }))()
      }
      coerceFallback(ee) {
        var Qe;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (Qe = ee.syntheticException) || void 0 === Qe ? void 0 : Qe.stack,
          synthetic: !0
        }
      }
      parseStacktrace(ee, Qe) {
        var je;
        let le, Me;
        if (null != ee.cause && (le = this.parseStacktrace(ee.cause, Qe)), "" != ee.stack && null != ee.stack) try {
          Me = this.applyChunkIds(this.stackParser(ee.stack, ee.synthetic ? Qe.skipFirstLines : 0), Qe.chunkIdMap)
        } catch (ee) {}
        return mM(mM({}, ee), {}, {
          cause: le,
          stack: Me,
          errors: null === (je = ee.errors) || void 0 === je ? void 0 : je.map((ee => this.parseStacktrace(ee, Qe)))
        })
      }
      applyChunkIds(ee, Qe) {
        return ee.map((ee => (ee.filename && Qe && (ee.chunk_id = Qe[ee.filename]), ee)))
      }
      applyCoercers(ee, Qe) {
        for (const je of this.coercers)
          if (je.match(ee)) return je.coerce(ee, Qe);
        return this.coerceFallback(Qe)
      }
      applyModifiers(ee) {
        var Qe = this;
        return dj((function*() {
          let je = ee;
          for (const ee of Qe.modifiers) je = yield ee(je);
          return je
        }))()
      }
      convertToExceptionList(ee, Qe) {
        const je = [],
          le = (ee, Me, ae) => {
            var Re;
            const ne = je.length,
              Ye = void 0 === Me ? mM(mM({
                type: "string" == typeof Qe.type && Qe.type.length > 0 ? Qe.type : "generic"
              }, "boolean" == typeof Qe.handled ? {
                handled: Qe.handled
              } : void 0 === Qe.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof Qe.synthetic ? Qe.synthetic : ee.synthetic,
                exception_id: ne
              }) : {
                type: "chained",
                source: ae,
                synthetic: ee.synthetic,
                exception_id: ne,
                parent_id: Me
              },
              re = {
                type: ee.type,
                value: ee.value,
                mechanism: Ye
              };
            ee.stack && (re.stacktrace = {
              type: "raw",
              frames: ee.stack
            }), je.push(re), ee.cause && le(ee.cause, ne, "cause");
            for (const Qe of null !== (Re = ee.errors) && void 0 !== Re ? Re : []) le(Qe, ne, "member")
          };
        return le(ee), je
      }
      buildParsingContext(ee) {
        var Qe;
        return {
          chunkIdMap: hM(this.stackParser),
          skipFirstLines: null !== (Qe = ee.skipFirstLines) && void 0 !== Qe ? Qe : 1
        }
      }
      getAggregateErrors(ee) {
        try {
          if (Wj(ee)) {
            let je = Object.getPrototypeOf(ee);
            for (let le = 0; je && 100 > le; le++) {
              var Qe;
              const le = null === (Qe = Object.getOwnPropertyDescriptor(je, "constructor")) || void 0 === Qe ? void 0 : Qe.value;
              if ("function" == typeof le && "AggregateError" === le.name) {
                const Qe = ee.errors;
                return pj(Qe) ? Qe : void 0
              }
              je = Object.getPrototypeOf(je)
            }
          }
        } catch (ee) {}
      }
      buildCoercingContext(ee, Qe) {
        var je = this;
        let le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Me = 0,
          ae = 0,
          Re = !1;
        const ne = new Set,
          Ye = [],
          re = {},
          oe = function(ee, Qe) {
            let le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const oe = Ke(Qe, le),
              ie = oe.apply;
            if (oe.apply = Qe => {
                Ye.push(ee);
                try {
                  return ie(Qe)
                } finally {
                  Ye.pop()
                }
              }, le > 4 || le > 0 && -1 !== Ye.indexOf(ee)) return je.coerceFallback(oe);
            const Ae = "object" == typeof ee && null !== ee || "function" == typeof ee;
            if (0 === le && Me >= 50 || Ae && ne.has(ee)) return;
            Ae && ne.add(ee), 0 === le && Me++;
            const we = je.getAggregateErrors(ee);
            let fe, Ne;
            Re || (Re = !!we);
            try {
              if (fe = je.applyCoercers(ee, oe), !fe) throw re
            } catch (ee) {
              if (ee === re) return void(0 === le && Me--);
              if (!Re) throw ee;
              fe = je.coerceFallback(oe)
            }
            if (!we || Me >= 50) return fe;
            try {
              Ne = we.length
            } catch (ee) {
              return fe
            }
            if (!Number.isInteger(Ne) || 0 > Ne || Ne > 4294967295) return fe;
            const Pe = [];
            for (let Re = 0; 50 > Me && 1e3 > ae && Ne > Re; Re++) {
              let le;
              ae++;
              try {
                le = oe.next(we[Re])
              } catch (ee) {
                Me++, le = je.coerceFallback(Ke(Qe + 1))
              }
              le && Pe.push(le)
            }
            return mM(mM({}, fe), {}, {
              errors: Pe
            })
          },
          Ke = function(je) {
            let le = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return mM(mM({}, Qe), {}, {
              syntheticException: 0 == je ? Qe.syntheticException : void 0,
              mechanism: 0 == je ? ee : {},
              apply(ee) {
                const Qe = oe(ee, je, le + 1);
                if (!Qe) throw re;
                return Qe
              },
              next: ee => oe(ee, je + 1)
            })
          },
          ie = Ke(le);
        return mM(mM({}, ie), {}, {
          apply: ee => {
            var Qe;
            return null !== (Qe = oe(ee, le)) && void 0 !== Qe ? Qe : this.coerceFallback(ie)
          }
        })
      }
    };
    const gM = /^([a-z][a-z0-9.+-]+):/i,
      tM = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function BM(ee) {
      if (!ee || "<anonymous>" === ee) return !1;
      const Qe = gM.exec(ee);
      return !Qe || tM.includes(Qe[1].toLowerCase())
    }

    function zM(ee, Qe, je, le, Me) {
      const ae = {
        platform: ee,
        filename: Qe,
        function: "<anonymous>" === je ? "?" : je,
        in_app: BM(Qe)
      };
      return hj(le) || (ae.lineno = le), hj(Me) || (ae.colno = Me), ae
    }
    const LM = (ee, Qe) => {
        const je = -1 !== ee.indexOf("safari-extension"),
          le = -1 !== ee.indexOf("safari-web-extension");
        return je || le ? [-1 !== ee.indexOf("@") ? ee.split("@")[0] : "?", je ? `safari-extension:${Qe}` : `safari-web-extension:${Qe}`] : [ee, Qe]
      },
      TM = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      UM = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      qM = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      JM = (ee, Qe) => {
        const je = TM.exec(ee);
        if (je) {
          const [, ee, le, Me] = je;
          return zM(Qe, ee, "?", +le, +Me)
        }
        const le = UM.exec(ee);
        if (le) {
          if (le[2] && 0 === le[2].indexOf("eval")) {
            const ee = qM.exec(le[2]);
            ee && (le[2] = ee[1], le[3] = ee[2], le[4] = ee[3])
          }
          const [ee, je] = LM(le[1] || "?", le[2]);
          return zM(Qe, je, ee, le[3] ? +le[3] : void 0, le[4] ? +le[4] : void 0)
        }
      },
      WM = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      CM = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      yM = (ee, Qe) => {
        const je = WM.exec(ee);
        if (je) {
          if (je[3] && je[3].indexOf(" > eval") > -1) {
            const ee = CM.exec(je[3]);
            ee && (je[1] = je[1] || "eval", je[3] = ee[1], je[4] = ee[2], je[5] = "")
          }
          let ee = je[3],
            le = je[1] || "?";
          return [le, ee] = LM(le, ee), zM(Qe, ee, le, je[4] ? +je[4] : void 0, je[5] ? +je[5] : void 0)
        }
      },
      IM = /\(error: (.*)\)/;

    function HM(ee, Qe) {
      return ee.filename === Qe.filename && ee.function === Qe.function && ee.module === Qe.module && ee.lineno === Qe.lineno && ee.colno === Qe.colno
    }

    function sM(ee) {
      for (let Qe = 1; 10 >= Qe; Qe++) {
        const je = ee.length - 2 * Qe;
        if (0 > je) break;
        let le = !0;
        for (let Me = 0; Qe > Me; Me++)
          if (!HM(ee[je + Me], ee[je + Qe + Me])) {
            le = !1;
            break
          } if (le) {
          for (let le = 0; Qe > le; le++) ee[je + le] = ee[je + Qe + le];
          return ee.length = je + Qe, {
            start: je,
            length: Qe
          }
        }
      }
    }

    function bM(ee, Qe) {
      const je = Qe.start + Qe.length,
        le = kM(ee, Qe);
      le && ee.splice(je + le === ee.length ? je : Qe.start, le)
    }

    function dM(ee, Qe) {
      let je = Qe.start;
      for (; je > 0 && HM(ee[je - 1], ee[je - 1 + Qe.length]);) je--;
      return Qe.start - je
    }

    function kM(ee, Qe) {
      const je = Qe.start + Qe.length;
      let le = je;
      for (; ee.length > le && HM(ee[le], ee[le - Qe.length]);) le++;
      return le - je
    }

    function OM(ee, Qe) {
      const je = Qe[0];
      let le = ee.length - (je ? dM(ee, je) : 0);
      for (const Me of Qe) le -= kM(ee, Me);
      return le
    }

    function XM(ee, Qe, je) {
      for (let le = 0; ee.length > le; le++) {
        const Me = ee[(Qe + le) % ee.length],
          ae = ee[(je + le) % ee.length];
        if (Me !== ae) return ae > Me
      }
      return !1
    }
    var xM = class {
        match(ee) {
          return this.isDOMException(ee) || this.isDOMError(ee)
        }
        coerce(ee, Qe) {
          const je = Gj(ee.stack);
          return {
            type: this.getType(ee),
            value: this.getValue(ee),
            stack: je ? ee.stack : void 0,
            cause: ee.cause ? Qe.next(ee.cause) : void 0,
            synthetic: !1
          }
        }
        getType(ee) {
          return this.isDOMError(ee) ? "DOMError" : "DOMException"
        }
        getValue(ee) {
          const Qe = ee.name || (this.isDOMError(ee) ? "DOMError" : "DOMException");
          return ee.message ? `${Qe}: ${ee.message}` : Qe
        }
        isDOMException(ee) {
          return Jj(ee, "DOMException")
        }
        isDOMError(ee) {
          return Jj(ee, "DOMError")
        }
      },
      EM = class {
        match(ee) {
          return Wj(ee)
        }
        coerce(ee, Qe) {
          var je;
          const le = this.getStack(ee),
            Me = void 0 === le ? null === (je = Qe.syntheticException) || void 0 === je ? void 0 : je.stack : void 0,
            ae = !!Me;
          return {
            type: this.getType(ee),
            value: this.getMessage(ee, Qe),
            stack: null != le ? le : Me,
            cause: ee.cause ? Qe.next(ee.cause) : void 0,
            synthetic: ae
          }
        }
        getType(ee) {
          return ee.name || ee.constructor.name
        }
        getMessage(ee, Qe) {
          const je = ee.message;
          return String(je.error && "string" == typeof je.error.message ? je.error.message : je)
        }
        getStack(ee) {
          try {
            const Qe = ee.stacktrace;
            if ("string" == typeof Qe && Qe.length > 0) return Qe;
            const je = ee.stack;
            return "string" == typeof je && je.length > 0 ? je : void 0
          } catch (ee) {
            return
          }
        }
      },
      VM = class {
        match(ee) {
          return !!Jj(ee, "ErrorEvent") && (null != ee.error || this._hasUsableMessage(ee))
        }
        coerce(ee, Qe) {
          var je;
          if (null != ee.error) return Qe.apply(ee.error);
          const le = Qe.apply(ee.message);
          return mM(mM({}, le), {}, {
            stack: null !== (je = this._buildLocationStack(ee)) && void 0 !== je ? je : le.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(ee) {
          return Gj(ee.message) && ee.message.length > 0
        }
        _buildLocationStack(ee) {
          var Qe, je;
          const le = ee,
            Me = null !== (Qe = le.lineno) && void 0 !== Qe ? Qe : 0,
            ae = null !== (je = le.colno) && void 0 !== je ? je : 0;
          if (Gj(le.filename) && 0 !== le.filename.length && 0 !== Me) return `Error\n    at ${le.filename}:${Me}:${ae}`
        }
      };
    const uM = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var ZM = class {
      match(ee) {
        return "string" == typeof ee
      }
      coerce(ee, Qe) {
        var je;
        const [le, Me] = this.getInfos(ee);
        return {
          type: null != le ? le : "Error",
          value: null != Me ? Me : ee,
          stack: null === (je = Qe.syntheticException) || void 0 === je ? void 0 : je.stack,
          synthetic: !0
        }
      }
      getInfos(ee) {
        let Qe = "Error",
          je = ee;
        const le = ee.match(uM);
        return le && (Qe = le[1], je = le[2]), [Qe, je]
      }
    };
    const DM = ["fatal", "error", "warning", "log", "info", "debug"];

    function ea(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const je = Object.keys(ee);
      if (je.sort(), !je.length) return "[object has no keys]";
      for (let le = je.length; le > 0; le--) {
        const ee = je.slice(0, le).join(", ");
        if (Qe >= ee.length) return le === je.length ? ee : ee.length > Qe ? `${ee.slice(0,Qe)}...` : ee
      }
      return ""
    }
    var Qa = class {
        match(ee) {
          return "object" == typeof ee && null !== ee
        }
        coerce(ee, Qe) {
          var je, le;
          const Me = this.getErrorPropertyFromObject(ee);
          return Me ? Qe.apply(Me) : {
            type: this.getType(ee),
            value: this.getValue(ee),
            stack: null !== (je = this.getStack(ee)) && void 0 !== je ? je : null === (le = Qe.syntheticException) || void 0 === le ? void 0 : le.stack,
            level: this.isSeverityLevel(ee.level) ? ee.level : "error",
            synthetic: !0
          }
        }
        getType(ee) {
          if (Cj(ee)) return ee.constructor.name;
          const Qe = "name" in ee ? ee.name : void 0;
          return Gj(Qe) && !Fj(Qe) ? Qe : "Error"
        }
        getValue(ee) {
          if ("name" in ee && "string" == typeof ee.name) {
            let Qe = `'${ee.name}' captured as exception`;
            return "message" in ee && "string" == typeof ee.message && (Qe += ` with message: '${ee.message}'`), Qe
          }
          if ("message" in ee && "string" == typeof ee.message) return ee.message;
          const Qe = this.getObjectClassName(ee);
          return `${Qe&&"Object"!==Qe?`'${Qe}'`:"Object"} captured as exception with keys: ${ea(ee)}`
        }
        isSeverityLevel(ee) {
          return Gj(ee) && !Fj(ee) && DM.indexOf(ee) >= 0
        }
        getStack(ee) {
          try {
            return Gj(ee.stacktrace) && ee.stacktrace.length > 0 ? ee.stacktrace : Gj(ee.stack) && ee.stack.length > 0 ? ee.stack : void 0
          } catch (ee) {
            return
          }
        }
        getErrorPropertyFromObject(ee) {
          for (const Qe in ee)
            if ({}.hasOwnProperty.call(ee, Qe)) {
              const je = ee[Qe];
              if (Wj(je)) return je
            }
        }
        getObjectClassName(ee) {
          try {
            const Qe = Object.getPrototypeOf(ee);
            return Qe ? Qe.constructor.name : void 0
          } catch (ee) {
            return
          }
        }
      },
      ja = class {
        match(ee) {
          return Cj(ee)
        }
        coerce(ee, Qe) {
          var je;
          const le = ee.constructor.name;
          return {
            type: le,
            value: `${le} captured as exception with keys: ${ea(ee)}`,
            stack: null === (je = Qe.syntheticException) || void 0 === je ? void 0 : je.stack,
            synthetic: !0
          }
        }
      },
      la = class {
        match(ee) {
          return qj(ee)
        }
        coerce(ee, Qe) {
          var je;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(ee)}`,
            stack: null === (je = Qe.syntheticException) || void 0 === je ? void 0 : je.stack,
            synthetic: !0
          }
        }
      },
      Ma = class {
        match(ee) {
          return Jj(ee, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(ee)
        }
        isCustomEventWrappingRejection(ee) {
          if (!Cj(ee)) return !1;
          try {
            const Qe = ee.detail;
            return null != Qe && "object" == typeof Qe && "reason" in Qe
          } catch (ee) {
            return !1
          }
        }
        coerce(ee, Qe) {
          var je;
          const le = this.getUnhandledRejectionReason(ee);
          return qj(le) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(le)}`,
            stack: null === (je = Qe.syntheticException) || void 0 === je ? void 0 : je.stack,
            synthetic: !0
          } : Qe.apply(le)
        }
        getUnhandledRejectionReason(ee) {
          try {
            if ("reason" in ee) return ee.reason;
            if ("detail" in ee && null != ee.detail && "object" == typeof ee.detail && "reason" in ee.detail) return ee.detail.reason
          } catch (ee) {}
          return ee
        }
      };
    const aa = "$message",
      Ra = "$timestamp",
      na = new Set([aa, Ra]),
      Ya = {
        enabled: !0,
        max_bytes: 32768
      };

    function ra(ee) {
      var Qe;
      return ee ? {
        enabled: null !== (Qe = ee.enabled) && void 0 !== Qe ? Qe : Ya.enabled,
        max_bytes: Ka(ee.max_bytes, Ya.max_bytes)
      } : mM({}, Ya)
    }
    var oa = class {
      constructor(ee) {
        this._entries = [], this._totalBytes = 0, this._config = ra(ee)
      }
      setConfig(ee) {
        this._config = ra(ee), this._trimToMaxBytes()
      }
      add(ee) {
        const Qe = function(ee) {
          let Qe;
          try {
            Qe = fj(ee)
          } catch (ee) {
            return
          }
          try {
            const ee = JSON.parse(Qe);
            if (!vj(ee)) return;
            const je = ee,
              le = je[aa],
              Me = je[Ra];
            if (!Gj(le) || 0 === le.trim().length) return;
            if (!Gj(Me) && !Bj(Me)) return;
            return {
              step: je,
              json: Qe
            }
          } catch (ee) {
            return
          }
        }(ee);
        if (!Qe) return;
        const je = function(ee) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(ee).length;
          const Qe = encodeURIComponent(ee);
          let je = 0;
          for (let le = 0; Qe.length > le; le++) "%" === Qe[le] ? (je += 1, le += 2) : je += 1;
          return je
        }(Qe.json);
        je > this._config.max_bytes || (this._entries.push({
          step: Qe.step,
          bytes: je
        }), this._totalBytes += je, this._trimToMaxBytes())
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

    function Ka(ee, Qe) {
      if (!Bj(ee) || 1 / 0 === ee || -1 / 0 === ee) return Qe;
      const je = Math.floor(ee);
      return 0 > je ? Qe : je
    }
    const ia = ee => {
      if ("string" != typeof ee) return ee;
      try {
        return JSON.parse(ee)
      } catch (Me) {
        return ee
      }
    };

    function Aa(ee) {
      return "string" == typeof ee || ee
    }

    function wa(ee) {
      return "string" == typeof ee ? ee : void 0
    }
    const fa = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      Na = "NativeGzipValidationError",
      Pa = ee => ee.length >= 2 && 31 === ee[0] && 139 === ee[1],
      ma = (ee, Qe) => ee === rj.GZipJS || Qe === rj.GZipJS || "gzip" === Qe,
      pa = ee => !(!ee || "object" != typeof ee) && "NotReadableError" === ("name" in ee ? String(ee.name) : "");
    let ca;
    const va = ee => {
        throw rM(Na, `Native gzip produced invalid output: ${ee}`)
      },
      Sa = (ha = dj((function*(ee, Qe) {
        18 > ee.size && va("too-short");
        const je = new Uint8Array(yield ee.slice(0, 10).arrayBuffer());
        Pa(je) && 8 === je[2] || va("invalid-header");
        const le = new DataView(yield ee.slice(ee.size - 8).arrayBuffer());
        le.getUint32(0, !0) !== (ee => {
          const Qe = (() => {
            if (ca) return ca;
            ca = [];
            for (let ee = 0; 256 > ee; ee++) {
              let Qe = ee;
              for (let ee = 0; 8 > ee; ee++) Qe = 1 & Qe ? 3988292384 ^ Qe >>> 1 : Qe >>> 1;
              ca[ee] = Qe >>> 0
            }
            return ca
          })();
          let je = 4294967295;
          for (let le = 0; ee.length > le; le++) je = Qe[255 & (je ^ ee[le])] ^ je >>> 8;
          return (4294967295 ^ je) >>> 0
        })(Qe) && va("invalid-crc");
        const Me = Qe.length >>> 0;
        le.getUint32(4, !0) !== Me && va("invalid-size")
      })), function(ee, Qe) {
        return ha.apply(this, arguments)
      });
    var ha;

    function Ga() {
      return Ga = dj((function*(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          je = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const Qe = (new TextEncoder).encode(ee),
            je = new globalThis.CompressionStream("gzip"),
            Me = je.writable.getWriter(),
            ae = Me.write(Qe).then((() => Me.close())).catch((le = dj((function*(ee) {
              try {
                yield Me.abort(ee)
              } catch (ee) {}
              throw ee
            })), function(ee) {
              return le.apply(this, arguments)
            })),
            Re = new Response(je.readable).blob(),
            [ne] = yield Promise.all([Re, ae]);
          return yield Sa(ne, Qe), ne
        } catch (ee) {
          if (null == je ? void 0 : je.rethrow) throw ee;
          return Qe && console.error("Failed to gzip compress data", ee), null
        }
        var le
      })), Ga.apply(this, arguments)
    }

    function Fa(ee, Qe) {
      if (null == ee) return {};
      var je, le, Me = function(ee, Qe) {
        if (null == ee) return {};
        var je = {};
        for (var le in ee)
          if ({}.hasOwnProperty.call(ee, le)) {
            if (Qe.includes(le)) continue;
            je[le] = ee[le]
          } return je
      }(ee, Qe);
      if (Object.getOwnPropertySymbols) {
        var ae = Object.getOwnPropertySymbols(ee);
        for (le = 0; ae.length > le; le++) Qe.includes(je = ae[le]) || {}.propertyIsEnumerable.call(ee, je) && (Me[je] = ee[je])
      }
      return Me
    }
    const ga = "[redacted]",
      ta = /^[A-Za-z0-9+/\n\r]+=*$/,
      Ba = /^[A-Za-z0-9_-]+={0,2}$/,
      za = /[-_]/,
      La = /^data:[^,\s]*;base64,/i,
      Ta = /^[A-Za-z0-9+/_-]+={0,2}$/,
      Ua = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      qa = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      Ja = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      Wa = /[\s<>"]/,
      Ca = new RegExp(Ja.source, "i"),
      ya = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      Ia = new RegExp(`^${ya.source}`, "i"),
      Ha = new RegExp(ya.source, "gi"),
      sa = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      ba = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      da = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      ka = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      Oa = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      Xa = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      xa = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      Ea = /\b\d(?:[ ./-]?\d){12,}\b/g,
      Va = /\d+/g,
      ua = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      Za = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function Da(ee) {
      return function(ee) {
        return qa.test(ee)
      }(ee) || sa.test(ee) || ba.test(ee)
    }

    function eR(ee) {
      return ee.split("&", 129).length > 128
    }

    function QR(ee, Qe, je) {
      return Da(ee) || Qe.includes(";") && function(ee) {
        return ee.split(";").some((ee => Da(ee.split("=", 1)[0])))
      }(Qe) ? ga : Ca.test(Qe) ? je ? nR(Qe, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : ga : Qe
    }

    function jR(ee, Qe) {
      const je = new URLSearchParams;
      let le = !1,
        Me = !1;
      for (const [ae, Re] of new URLSearchParams(ee)) {
        const ee = YR(ae),
          ne = YR(Re);
        le || (le = ee !== ae || ne !== Re);
        const Ye = QR(ee, ne, Qe);
        le || (le = Ye !== ne), Me = Da(ee) || Ye !== ne, je.append(ee, Ye)
      }
      return {
        changed: le,
        lastFieldSensitive: Me,
        serialized: je.toString()
      }
    }

    function lR(ee, Qe) {
      if (!ee.includes("=")) return {
        value: MR(ee, Qe),
        lastFieldSensitive: !1
      };
      const je = jR(ee, Qe);
      return {
        value: je.changed ? je.serialized : ee,
        lastFieldSensitive: je.lastFieldSensitive
      }
    }

    function MR(ee, Qe) {
      return Qe ? nR(ee, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : Ca.test(ee) ? ga : ee
    }

    function aR(ee, Qe, je) {
      return "#" === ee ? !Qe.fragment && (Qe.fragment = !0) : "?" === ee && (Qe.fragment ? "=" !== je && !Qe.fragmentQuery && (Qe.fragmentQuery = !0) : !Qe.query && (Qe.query = !0))
    }

    function RR(ee, Qe) {
      var je;
      if (ee.length > 8192 && Ia.test(ee)) return ga;
      const {
        address: le,
        suffix: Me
      } = Qe.stripPunctuation ? function(ee) {
        let Qe = ee.length;
        for (; Qe > 0 && ".,;:!?)]}'".includes(ee[Qe - 1]);) Qe--;
        return {
          address: ee.slice(0, Qe),
          suffix: ee.slice(Qe)
        }
      }(ee) : {
        address: ee,
        suffix: ""
      };
      let ae;
      try {
        ae = new URL(le)
      } catch (ee) {
        return ga + Me
      }
      const Re = ae.search.slice(1),
        ne = "" !== ae.hash,
        Ye = function(ee) {
          const Qe = ee.slice(1),
            je = Qe.indexOf("?");
          return 0 > je ? {
            head: Qe,
            tail: null
          } : {
            head: Qe.slice(0, je),
            tail: Qe.slice(je + 1)
          }
        }(ae.hash);
      if (eR(Re) || eR(Ye.head) || eR(null !== (je = Ye.tail) && void 0 !== je ? je : "")) return ga + Me;
      let re = !1;
      (ae.username || ae.password) && (ae.username = ga, ae.password = "", re = !0);
      const oe = jR(Re, Qe.allowNestedUrls);
      oe.changed && (ae.search = oe.serialized, re = !0);
      const Ke = lR(Ye.head, Qe.allowNestedUrls),
        ie = null === Ye.tail ? null : (Ae = Ye.tail, Ke.lastFieldSensitive ? {
          value: "" === Ae ? "" : ga,
          lastFieldSensitive: !0
        } : lR(Ae, Qe.allowNestedUrls));
      var Ae;
      const we = null === ie ? Ke.value : `${Ke.value}?${ie.value}`;
      we !== ae.hash.slice(1) && (ae.hash = we, re = !0);
      const fe = ne ? null != ie ? ie : Ke : oe;
      return (re ? YR(ae.toString()) : le) + (fe.lastFieldSensitive ? "" : Me)
    }

    function nR(ee, Qe) {
      return ee.replace(Ja, (je => function(ee, Qe) {
        const je = function(ee) {
          if (!ee.includes("://")) return [];
          const Qe = [...ee.matchAll(Ha)].map((ee => ee.index)),
            je = [],
            le = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let Me = 0,
            ae = !1,
            Re = "";
          for (let ne = 0; ee.length > ne && Qe.length > Me; ne++) {
            Qe[Me] === ne && (ne > 0 && "=" !== Re && je.push(ne), Me++);
            const Ye = ee[ne];
            aR(Ye, le, Re) ? (Re = Ye, ae = !0) : ae && "=&".includes(Ye) && (Re = Ye)
          }
          return je
        }(ee);
        if (0 === je.length) return RR(ee, Qe);
        let le = "",
          Me = 0;
        for (const ae of je) le += RR(ee.slice(Me, ae), mM(mM({}, Qe), {}, {
          stripPunctuation: !1
        })), Me = ae;
        return le + RR(ee.slice(Me), Qe)
      }(je, mM(mM({}, Qe), {}, {
        stripPunctuation: Qe.stripPunctuation && je.length !== ee.length
      }))))
    }

    function YR(ee) {
      return ee.replace(Ua, ga)
    }

    function rR(ee) {
      let Qe = 0,
        je = !1;
      for (let le = ee.length - 1; le >= 0; le--) {
        let Me = ee.charCodeAt(le) - 48;
        if (0 > Me || Me > 9) return !1;
        je && (Me *= 2, Me > 9 && (Me -= 9)), Qe += Me, je = !je
      }
      return Qe % 10 == 0
    }

    function oR(ee) {
      const Qe = [];
      for (let ae = Va.exec(ee); null !== ae; ae = Va.exec(ee)) Qe.push({
        digits: ae[0],
        start: ae.index,
        end: ae.index + ae[0].length
      });
      let je = "",
        le = 0,
        Me = 0;
      for (; Qe.length > Me;) {
        let ae = "",
          Re = -1;
        for (let ee = Me; Qe.length > ee && (ae += Qe[ee].digits, 19 >= ae.length); ee++) ae.length >= 13 && rR(ae) && (Re = ee);
        0 > Re ? Me++ : (je += ee.slice(le, Qe[Me].start) + ga, le = Qe[Re].end, Me = Re + 1)
      }
      return je + ee.slice(le)
    }
    const KR = {}.propertyIsEnumerable;

    function iR(ee, Qe) {
      try {
        return fR(ee, Qe, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (ee) {
        return []
      }
    }

    function AR(ee, Qe, je, le) {
      if (0 >= je.remainingNodes) return {
        stringValue: QM
      };
      if (je.remainingNodes--, Lj(ee)) return {
        boolValue: ee
      };
      if ("bigint" == typeof ee) return function(ee, Qe) {
        const je = ee.toString(),
          le = BigInt("9223372036854775808");
        return ee >= le || -le > ee ? (null == Qe || Qe.debug(`Attribute ${je} is outside the int64 range; encoding it as a string`), {
          stringValue: je
        }) : {
          intValue: je
        }
      }(ee, Qe);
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
          const je = BigInt(ee).toString();
          return ee >= 0x8000000000000000 || -0x8000000000000000 > ee ? (null == Qe || Qe.debug(`Attribute ${je} is outside the int64 range; encoding it as a string`), {
            stringValue: je
          }) : {
            intValue: je
          }
        }
        return {
          doubleValue: ee
        }
      }
      if ("string" == typeof ee) return {
        stringValue: lM(ee)
      };
      if ("function" == typeof ee) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof ee) return {
        stringValue: String(ee)
      };
      if ("object" == typeof ee && null !== ee) {
        if (je.ancestors.has(ee)) return {
          stringValue: "[Circular]"
        };
        if (le >= 20) return {
          stringValue: QM
        };
        if (ee instanceof Date) {
          const Qe = ee.getTime(),
            je = Number.isFinite(Qe) ? ee.toISOString() : String(ee);
          return {
            stringValue: "string" == typeof je ? lM(je) : String(je)
          }
        }
        je.ancestors.add(ee);
        try {
          try {
            const Me = ee.toJSON;
            if ("function" == typeof Me) return AR(Me.call(ee), Qe, je, le + 1)
          } catch (ee) {}
          return pj(ee) ? {
            arrayValue: {
              values: wR(ee, Qe, je, le + 1)
            }
          } : {
            kvlistValue: {
              values: fR(ee, Qe, je, le + 1)
            }
          }
        } finally {
          je.ancestors.delete(ee)
        }
      }
      return {
        stringValue: lM(String(ee))
      }
    }

    function wR(ee, Qe, je, le) {
      const Me = [],
        ae = Math.min(ee.length, 1e3);
      let Re = 0;
      for (; ae > Re && je.remainingNodes > 0; Re++) try {
        const ae = Re in ee ? ee[Re] : void 0;
        if (tj(ae)) continue;
        Me.push(AR(ae, Qe, je, le))
      } catch (ee) {
        Me.push({
          stringValue: jM
        })
      }
      return ee.length > Re && Me.push({
        stringValue: QM
      }), Me
    }

    function fR(ee, Qe, je, le) {
      const Me = [];
      for (const ae in ee)
        if (KR.call(ee, ae)) {
          if (!ae) {
            null == Qe || Qe.debug("Dropping an attribute with an empty key");
            continue
          }
          if (Me.length >= 1e3 || 0 >= je.remainingNodes) {
            null == Qe || Qe.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const Re = ee[ae];
            if (gj(Re) || hj(Re)) continue;
            Me.push({
              key: lM(ae),
              value: AR(Re, Qe, je, le)
            })
          } catch (ee) {
            Me.push({
              key: lM(ae),
              value: {
                stringValue: jM
              }
            })
          }
        } return Me
    }

    function NR(ee, Qe, je) {
      return mM(mM(mM(mM({}, MM({}, ee.resourceAttributes)), {}, {
        "service.name": ee.serviceName || "unknown_service"
      }, ee.environment && {
        "deployment.environment": ee.environment
      }), ee.serviceVersion && {
        "service.version": ee.serviceVersion
      }), {}, {
        "telemetry.sdk.name": Qe,
        "telemetry.sdk.version": je
      })
    }
    const PR = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function mR(ee, Qe) {
      const je = MM({}, ee),
        le = {};
      for (const Me of PR)({}).hasOwnProperty.call(je, Me) && (le[Me] = je[Me], delete je[Me]);
      return [...iR(je, Qe), ...iR(le, Qe)]
    }
    const pR = {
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
      cR = {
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
      vR = cR.info;

    function SR(ee) {
      try {
        return lM(String(ee))
      } catch (ee) {
        return jM
      }
    }

    function hR(ee, Qe, je, le) {
      const Me = ee.level || "info",
        {
          text: ae,
          number: Re
        } = cR[Me] || vR,
        ne = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(ee) + "000000"
        }(Bj(le) ? le : void 0),
        Ye = {};
      Qe.distinctId && (Ye.posthogDistinctId = Qe.distinctId), Qe.sessionId && (Ye.sessionId = Qe.sessionId), Qe.windowId && (Ye["window.id"] = Qe.windowId), tj(Qe.sessionStartTimestamp) || (Ye.sessionStartTimestamp = String(Qe.sessionStartTimestamp)), tj(Qe.lastActivityTimestamp) || (Ye.lastActivityTimestamp = String(Qe.lastActivityTimestamp)), Qe.currentUrl && (Ye["url.full"] = Qe.currentUrl), Qe.screenName && (Ye["screen.name"] = Qe.screenName), Qe.appState && (Ye["app.state"] = Qe.appState), Qe.activeFeatureFlags && Qe.activeFeatureFlags.length > 0 && (Ye.feature_flags = Qe.activeFeatureFlags);
      const re = mM({}, Ye),
        oe = ee.attributes;
      if (oe) {
        let ee = [];
        try {
          ee = Object.keys(oe)
        } catch (Qe) {
          ee = []
        }
        for (const je of ee) {
          let ee;
          try {
            ee = oe[je]
          } catch (Qe) {
            ee = jM
          }
          Object.defineProperty(re, je, {
            value: ee,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const Ke = {
        timeUnixNano: ne,
        observedTimeUnixNano: ne,
        severityNumber: Re,
        severityText: ae,
        body: {
          stringValue: SR(ee.body)
        },
        attributes: iR(re, je)
      };
      return ee.trace_id && (Ke.traceId = ee.trace_id), ee.span_id && (Ke.spanId = ee.span_id), hj(ee.trace_flags) || (Ke.flags = ee.trace_flags), Ke
    }

    function GR(ee, Qe, je) {
      return NR(ee, Qe, je)
    }

    function FR(ee, Qe, je, le) {
      return {
        resourceLogs: [{
          resource: {
            attributes: mR(Qe)
          },
          scopeLogs: [{
            scope: {
              name: je,
              version: le
            },
            logRecords: ee
          }]
        }]
      }
    }
    var gR = class {
      constructor(ee) {
        this._onFire = ee, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(ee) {
        this.clear(), this._firesAt = Date.now() + ee, this._timer = iM((() => {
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

    function tR() {
      return .75 + .5 * Math.random()
    }

    function BR(ee, Qe, je, le) {
      const Me = Math.min(Math.max(0, Qe - 1), 6),
        ae = ee * Math.pow(2, Me);
      return Math.round((void 0 === le ? ae : Math.min(ae, Math.max(le, ee))) * je)
    }
    var zR = class {
      constructor(ee, Qe, je, le, Me) {
        let ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          Re = arguments.length > 6 ? arguments[6] : void 0;
        var ne;
        this._instance = ee, this._config = Qe, this._logger = je, this._getContext = le, this._onReady = Me, this._waitForStoragePersist = ae, this._scopeName = Re, this._flushTimer = new gR((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new RM, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = Qe.maxBufferSize, this._maxQueueSize = Math.max(null !== (ne = Qe.maxQueueSize) && void 0 !== ne ? ne : Qe.maxBufferSize, Qe.maxBufferSize), this._flushIntervalMs = Qe.flushIntervalMs, this._maxBatchRecordsPerPost = Qe.maxBatchRecordsPerPost, this._rateCapWindowMs = Qe.rateCapWindowMs, this._maxLogsPerInterval = Qe.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(Yj.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(ee, Qe) {
        var je;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == ee ? void 0 : ee.body)) return;
        const le = this._runBeforeSend(ee);
        if (null === le) return;
        if (!le.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const Me = {
          record: hR(le, null !== (je = null == Qe ? void 0 : Qe.context) && void 0 !== je ? je : this._getContext(), this._logger, null == Qe ? void 0 : Qe.occurredAtMs)
        };
        this._onReady((() => this._enqueue(Me)))
      }
      _runBeforeSend(ee) {
        const Qe = this._config.beforeSend;
        if (!Qe) return ee;
        const je = pj(Qe) ? Qe : [Qe];
        let le = ee;
        for (const Me of je) try {
          const ee = Me(le);
          if (!ee) return this._logger.info("Log was rejected in beforeSend function"), null;
          le = ee
        } catch (ee) {
          return this._logger.error("Error in beforeSend function for log:", ee), null
        }
        return le
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const ee = Date.now(),
          Qe = ee - this._intervalWindowStart;
        return this._rateCapWindowMs > Qe && Qe >= 0 || (this._intervalWindowStart = ee, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var ee = this;
        return dj((function*() {
          if (!ee._instance.isDisabled) return ee._flushPromise || (ee._flushPromise = ee._flushInner().finally((() => {
            ee._flushPromise = null
          }))), ee._flushPromise
        }))()
      }
      _flushInner() {
        var ee = this;
        return dj((function*() {
          var Qe;
          ee._flushTimer.clear();
          let je = null !== (Qe = ee._instance.getPersistedProperty(Yj.LogsQueue)) && void 0 !== Qe ? Qe : [];
          if (0 === je.length) return;
          const le = je.length;
          let Me = 0;
          for (; je.length > 0 && le > Me;) {
            var ae, Re;
            const Qe = ee._queueGeneration;
            ee._evictedSinceAdvance = 0;
            const le = Math.min(je.length, ee._maxBatchRecordsPerPost),
              ne = je.slice(0, le),
              Ye = FR(ne.map((ee => ee.record)), ee._buildResourceAttributes(), null !== (ae = ee._scopeName) && void 0 !== ae ? ae : ee._instance.getLibraryId(), ee._instance.getLibraryVersion()),
              re = yield ee._instance._sendLogsBatch(Ye);
            if (ee._queueGeneration !== Qe) return;
            if ("too-large" === re.kind && ne.length > 1) ee._maxBatchRecordsPerPost = Math.max(1, Math.floor(ne.length / 2)), ee._logger.warn(`Logs batch of size ${ne.length} was too large for the ingestion endpoint, reducing batch size to ${ee._maxBatchRecordsPerPost}`);
            else {
              if (ee._retryAfter.record(re), ee._flushTimer.pending && ee._flushTimer.arm(Math.max(ee._flushIntervalMs, ee._retryAfter.remainingMs())), "retry-later" === re.kind) throw re.error;
              if ("too-large" === re.kind ? ee._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === re.kind && ee._config.maxBatchRecordsPerPost > ee._maxBatchRecordsPerPost && (ee._maxBatchRecordsPerPost = Math.min(ee._config.maxBatchRecordsPerPost, ee._maxBatchRecordsPerPost + 1)), yield ee._persistQueueAdvance(ne.length), je = null !== (Re = ee._instance.getPersistedProperty(Yj.LogsQueue)) && void 0 !== Re ? Re : [], Me += ne.length, "fatal" === re.kind) throw re.error
            }
          }
        }))()
      }
      _persistQueueAdvance(ee) {
        var Qe = this;
        return dj((function*() {
          var je;
          const le = Math.max(0, ee - Qe._evictedSinceAdvance),
            Me = null !== (je = Qe._instance.getPersistedProperty(Yj.LogsQueue)) && void 0 !== je ? je : [];
          Qe._instance.setPersistedProperty(Yj.LogsQueue, Me.slice(le)), yield Qe._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return GR(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(ee) {
        var Qe;
        if (this._instance.optedOut) return;
        const je = null !== (Qe = this._instance.getPersistedProperty(Yj.LogsQueue)) && void 0 !== Qe ? Qe : [];
        this._maxQueueSize > je.length || (je.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), je.push(ee), this._instance.setPersistedProperty(Yj.LogsQueue, je), this._maxBufferSize > je.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(BR(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const ee = this._instance.getPersistedProperty(Yj.LogsQueue);
        return !!ee && ee.length > 0
      }
      shutdown(ee) {
        var Qe = this;
        return dj((function*() {
          Qe._flushTimer.clear();
          const je = Qe.flush().catch((() => {}));
          void 0 !== ee ? yield AM(je, ee): yield je
        }))()
      }
      flushWithTimeout(ee) {
        var Qe = this;
        return dj((function*() {
          const je = Qe.flush();
          yield AM(je, ee, (() => {
            je.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (ee => {
          this._consecutiveFlushFailures++, this._flushJitter = tR(), this._logger.error("PostHog logs flush failed:", ee)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const LR = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function TR(ee) {
      return String(ee) + "000000"
    }

    function UR(ee, Qe, je, le) {
      let Me = "";
      return le && (Me = Object.keys(le).sort().map((ee => `${JSON.stringify(ee)}:${JSON.stringify(le[ee])}`)).join(",")), `${ee}\0${Qe}\0${null!=je?je:""}\0${Me}`
    }
    var qR = class {
      constructor(ee, Qe, je) {
        this._instance = ee, this._config = Qe, this._logger = je, this._series = new Map, this._flushTimer = new gR((() => this.flush().catch((ee => {
          this._logger.error("Metrics flush failed:", ee)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new RM, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          je = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: ee,
          type: "count",
          value: Qe,
          unit: null == je ? void 0 : je.unit,
          attributes: null == je ? void 0 : je.attributes
        })
      }
      gauge(ee, Qe, je) {
        this._capture({
          name: ee,
          type: "gauge",
          value: Qe,
          unit: null == je ? void 0 : je.unit,
          attributes: null == je ? void 0 : je.attributes
        })
      }
      histogram(ee, Qe, je) {
        this._capture({
          name: ee,
          type: "histogram",
          value: Qe,
          unit: null == je ? void 0 : je.unit,
          attributes: null == je ? void 0 : je.attributes
        })
      }
      flush() {
        var ee = this;
        const Qe = this._flushPromise,
          je = function() {
            var je = dj((function*() {
              Qe && (yield Qe.catch((() => {}))), yield ee._doFlush()
            }));
            return function() {
              return je.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === je && (this._flushPromise = null)
          }));
        return this._flushPromise = je, je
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
        const Qe = this._runBeforeSend(ee);
        if (null === Qe) return;
        if (!Qe.name || "string" != typeof Qe.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof Qe.value || !Number.isFinite(Qe.value)) return void this._logger.warn(`Dropping metric '${Qe.name}': value must be a finite number`);
        if ("count" === Qe.type && 0 > Qe.value) return void this._logger.warn(`Dropping count '${Qe.name}': counters are monotonic, value must be >= 0`);
        let je, le;
        try {
          je = Qe.attributes ? mM({}, Qe.attributes) : void 0, le = UR(Qe.type, Qe.name, Qe.unit, je)
        } catch (ee) {
          return void this._logger.warn(`Dropping metric '${Qe.name}': attributes could not be serialized`, ee)
        }
        let Me = this._series.get(le);
        if (!Me) {
          if (!this._admitNewSeries()) return;
          Me = {
            name: Qe.name,
            type: Qe.type,
            unit: Qe.unit,
            attributes: je,
            windowStartMs: Date.now()
          }, this._series.set(le, Me)
        }
        const ae = this._typeByName.get(Qe.name);
        void 0 === ae ? this._typeByName.set(Qe.name, Qe.type) : ae === Qe.type || this._typeCollisionWarned.has(Qe.name) || (this._typeCollisionWarned.add(Qe.name), this._logger.warn(`Metric name '${Qe.name}' is already used as a ${ae}; recording it as a ${Qe.type} too will blend both series in charts. Use a distinct name.`)), this._fold(Me, Qe.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(ee, Qe) {
        switch (ee.type) {
          case "count":
            var je;
            ee.total = (null !== (je = ee.total) && void 0 !== je ? je : 0) + Qe;
            break;
          case "gauge":
            ee.last = Qe;
            break;
          case "histogram": {
            ee.hist || (ee.hist = {
              count: 0,
              sum: 0,
              min: Qe,
              max: Qe,
              bucketCounts: new Array(LR.length + 1).fill(0)
            });
            const je = ee.hist;
            je.count += 1, je.sum += Qe, je.min = Math.min(je.min, Qe), je.max = Math.max(je.max, Qe), je.bucketCounts[function(ee, Qe) {
              for (let je = 0; Qe.length > je; je++)
                if (Qe[je] >= ee) return je;
              return Qe.length
            }(Qe, LR)] += 1;
            break
          }
        }
      }
      _runBeforeSend(ee) {
        const Qe = this._config.beforeSend;
        if (!Qe) return ee;
        const je = pj(Qe) ? Qe : [Qe];
        let le = ee;
        for (const Me of je) try {
          const ee = Me(le);
          if (!ee) return this._logger.info("Metric was rejected in beforeSend function"), null;
          le = ee
        } catch (ee) {
          return this._logger.error("Error in beforeSend function for metric:", ee), null
        }
        return le
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(BR(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var ee = this;
        return dj((function*() {
          if (ee._flushTimer.clear(), 0 === ee._series.size) return;
          const Qe = ee._series;
          ee._series = new Map, ee._seriesCapWarned = !1, ee._typeByName = new Map, ee._typeCollisionWarned = new Set;
          const je = ee._generation,
            le = yield ee._instance._sendMetricsBatch(ee._buildPayload(Qe));
          if (je === ee._generation) switch (ee._retryAfter.record(le), "retry-later" === le.kind ? (ee._consecutiveFlushFailures++, ee._flushJitter = tR()) : (ee._consecutiveFlushFailures = 0, ee._flushJitter = 1), ee._flushTimer.pending && ee._flushTimer.arm(ee._nextFlushDelay()), le.kind) {
            case "ok":
              return;
            case "retry-later":
              return ee._mergeWindowBack(Qe), void ee._flushTimer.armNoEarlierThan(ee._nextFlushDelay());
            case "too-large":
              return void ee._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void ee._logger.error("Failed to send metrics batch:", le.error)
          }
        }))()
      }
      _buildPayload(ee) {
        return Qe = this._buildMetrics(ee), je = function(ee, Qe, je) {
          return NR(ee, Qe, je)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), le = this._instance.getLibraryId(), Me = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: mR(je)
            },
            scopeMetrics: [{
              scope: {
                name: le,
                version: Me
              },
              metrics: Qe
            }]
          }]
        };
        var Qe, je, le, Me
      }
      _buildMetrics(ee) {
        const Qe = TR(Date.now()),
          je = new Map;
        for (const Re of ee.values()) {
          var le;
          const ee = UR(Re.type, Re.name, Re.unit, void 0);
          let ne = je.get(ee);
          ne || (ne = mM({
            name: Re.name
          }, Re.unit && {
            unit: Re.unit
          }), "count" === Re.type ? ne.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === Re.type ? ne.gauge = {
            dataPoints: []
          } : ne.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, je.set(ee, ne));
          const Ye = iR(null !== (le = Re.attributes) && void 0 !== le ? le : {}, this._logger),
            re = TR(Re.windowStartMs);
          if ("count" === Re.type) {
            var Me;
            const ee = {
              attributes: Ye,
              startTimeUnixNano: re,
              timeUnixNano: Qe,
              asDouble: null !== (Me = Re.total) && void 0 !== Me ? Me : 0
            };
            ne.sum.dataPoints.push(ee)
          } else if ("gauge" === Re.type) {
            var ae;
            const ee = {
              attributes: Ye,
              timeUnixNano: Qe,
              asDouble: null !== (ae = Re.last) && void 0 !== ae ? ae : 0
            };
            ne.gauge.dataPoints.push(ee)
          } else Re.hist && ne.histogram.dataPoints.push({
            attributes: Ye,
            startTimeUnixNano: re,
            timeUnixNano: Qe,
            count: Re.hist.count,
            sum: Re.hist.sum,
            min: Re.hist.min,
            max: Re.hist.max,
            bucketCounts: Re.hist.bucketCounts,
            explicitBounds: LR
          })
        }
        return Array.from(je.values())
      }
      _mergeWindowBack(ee) {
        for (const [le, Me] of ee) {
          const ee = this._series.get(le);
          if (ee) switch (ee.windowStartMs = Math.min(ee.windowStartMs, Me.windowStartMs), ee.type) {
            case "count":
              var Qe, je;
              ee.total = (null !== (Qe = ee.total) && void 0 !== Qe ? Qe : 0) + (null !== (je = Me.total) && void 0 !== je ? je : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (Me.hist)
                if (ee.hist) {
                  ee.hist.count += Me.hist.count, ee.hist.sum += Me.hist.sum, ee.hist.min = Math.min(ee.hist.min, Me.hist.min), ee.hist.max = Math.max(ee.hist.max, Me.hist.max);
                  for (let Qe = 0; ee.hist.bucketCounts.length > Qe; Qe++) ee.hist.bucketCounts[Qe] += Me.hist.bucketCounts[Qe]
                } else ee.hist = Me.hist
          } else this._admitNewSeries() && this._series.set(le, Me)
        }
      }
    };
    const JR = function(ee) {
        let {
          debugEnabled: Qe
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const je = {
          _log(je) {
            let le;
            try {
              le = typeof window > "u" ? void 0 : window
            } catch (ee) {
              return
            }
            for (var ae = arguments.length, Re = new Array(ae > 1 ? ae - 1 : 0), ne = 1; ne < ae; ne++) Re[ne - 1] = arguments[ne];
            le && (Me.DEBUG || le.POSTHOG_DEBUG || Qe) && !hj(le.console) && le.console && ("__rrweb_original__" in le.console[je] ? le.console[je].__rrweb_original__ : le.console[je])(ee, ...Re)
          },
          debug() {
            for (var ee = arguments.length, Qe = new Array(ee), le = 0; le < ee; le++) Qe[le] = arguments[le];
            je._log("debug", ...Qe)
          },
          info() {
            for (var ee = arguments.length, Qe = new Array(ee), le = 0; le < ee; le++) Qe[le] = arguments[le];
            je._log("log", ...Qe)
          },
          warn() {
            for (var ee = arguments.length, Qe = new Array(ee), le = 0; le < ee; le++) Qe[le] = arguments[le];
            je._log("warn", ...Qe)
          },
          error() {
            for (var ee = arguments.length, Qe = new Array(ee), le = 0; le < ee; le++) Qe[le] = arguments[le];
            je._log("error", ...Qe)
          },
          critical() {
            for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
            console.error(ee, ...je)
          },
          uninitializedWarning(ee) {
            je.error(`You must initialize PostHog before calling ${ee}`)
          },
          createLogger: (Qe, je) => JR(`${ee} ${Qe}`, je)
        };
        return je
      },
      WR = JR("[PostHog.js]"),
      CR = WR.createLogger;

    function yR(ee, Qe) {
      pj(ee) && ee.forEach(Qe)
    }

    function IR(ee, Qe) {
      if (!tj(ee))
        if (pj(ee)) ee.forEach(Qe);
        else if ((ee => ee instanceof FormData)(ee)) ee.forEach(((ee, je) => Qe(ee, je)));
      else
        for (const je in ee) Pj.call(ee, je) && Qe(ee[je], je)
    }
    const HR = function(ee) {
      for (var Qe = arguments.length, je = new Array(Qe > 1 ? Qe - 1 : 0), le = 1; le < Qe; le++) je[le - 1] = arguments[le];
      for (const Me of je)
        for (const Qe in Me) void 0 !== Me[Qe] && (ee[Qe] = Me[Qe]);
      return ee
    };

    function sR(ee) {
      const Qe = Object.keys(ee);
      let je = Qe.length;
      const le = new Array(je);
      for (; je--;) le[je] = [Qe[je], ee[Qe[je]]];
      return le
    }
    const bR = function(ee) {
        return function() {
          try {
            for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
            return ee.apply(this, je)
          } catch (ee) {
            WR.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), WR.critical(ee)
          }
        }
      },
      dR = function(ee) {
        const Qe = {};
        return IR(ee, (function(ee, je) {
          (Gj(ee) && ee.length > 0 || Bj(ee)) && (Qe[je] = ee)
        })), Qe
      };

    function kR(ee) {
      const Qe = mM({}, ee);
      for (const je of ["name", "message", "stack", "cause", "errors"]) try {
        je in ee && (Qe[je] = ee[je])
      } catch (ee) {}
      return Qe
    }
    const OR = ["herokuapp.com", "vercel.app", "netlify.app"];

    function XR(ee) {
      const Qe = null == ee ? void 0 : ee.hostname;
      if (!Gj(Qe)) return !1;
      const je = Qe.split(".").slice(-2).join(".");
      for (const le of OR)
        if (je === le) return !1;
      return !0
    }

    function xR(ee, Qe, je, le) {
      const {
        capture: Me = !1,
        passive: ae = !0
      } = null != le ? le : {};
      null == ee || ee.addEventListener(Qe, je, {
        capture: Me,
        passive: ae
      })
    }

    function ER(ee) {
      return "ph_toolbar_internal" === ee.name
    }
    const VR = ee => {
      if (DQ) {
        try {
          const Qe = ee + "=",
            je = DQ.cookie.split(";").filter((ee => ee.length));
          for (let ee = 0; je.length > ee; ee++) {
            let le = je[ee];
            for (;
              " " == le.charAt(0);) le = le.substring(1, le.length);
            if (0 === le.indexOf(Qe)) return decodeURIComponent(le.substring(Qe.length, le.length))
          }
        } catch (ee) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(ee) {
      return 0 > ee ? Math.ceil(ee) : Math.floor(ee)
    }), Number.isInteger || (Number.isInteger = function(ee) {
      return Bj(ee) && isFinite(ee) && Math.floor(ee) === ee
    });
    var uR = class ee {
        constructor(ee) {
          if (this.bytes = ee, 16 !== ee.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(Qe, je, le, Me) {
          if (!Number.isInteger(Qe) || !Number.isInteger(je) || !Number.isInteger(le) || !Number.isInteger(Me) || 0 > Qe || 0 > je || 0 > le || 0 > Me || Qe > 0xffffffffffff || je > 4095 || le > 1073741823 || Me > 4294967295) throw new RangeError("invalid field value");
          const ae = new Uint8Array(16);
          return ae[0] = Qe / Math.pow(2, 40), ae[1] = Qe / Math.pow(2, 32), ae[2] = Qe / Math.pow(2, 24), ae[3] = Qe / Math.pow(2, 16), ae[4] = Qe / 256, ae[5] = Qe, ae[6] = 112 | je >>> 8, ae[7] = je, ae[8] = 128 | le >>> 24, ae[9] = le >>> 16, ae[10] = le >>> 8, ae[11] = le, ae[12] = Me >>> 24, ae[13] = Me >>> 16, ae[14] = Me >>> 8, ae[15] = Me, new ee(ae)
        }
        toString() {
          let ee = "";
          for (let Qe = 0; this.bytes.length > Qe; Qe++) ee = ee + (this.bytes[Qe] >>> 4).toString(16) + (15 & this.bytes[Qe]).toString(16), 3 !== Qe && 5 !== Qe && 7 !== Qe && 9 !== Qe || (ee += "-");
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
          for (let Qe = 0; 16 > Qe; Qe++) {
            const je = this.bytes[Qe] - ee.bytes[Qe];
            if (0 !== je) return Math.sign(je)
          }
          return 0
        }
      },
      ZR = class {
        generate() {
          const ee = this.generateOrAbort();
          if (!hj(ee)) return ee;
          {
            this._timestamp = 0;
            const ee = this.generateOrAbort();
            if (hj(ee)) throw new Error("Could not generate UUID after timestamp reset");
            return ee
          }
        }
        generateOrAbort() {
          const ee = (() => {
            const ee = Date.now();
            return Bj(ee) && isFinite(ee) ? Math.min(Math.max(Math.floor(ee), 0), 0xffffffffffff) : 0
          })();
          if (ee > this._timestamp) this._timestamp = ee, this._resetCounter();
          else {
            if (this._timestamp >= ee + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return uR.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new en
        }
      };
    let DR = ee => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let Qe = 0; ee.length > Qe; Qe++) ee[Qe] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return ee
    };
    VQ && !hj(VQ.crypto) && crypto.getRandomValues && (DR = ee => crypto.getRandomValues(ee));
    var en = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (DR(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let Qn;
    const jn = () => Mn().toString(),
      Mn = () => (Qn || (Qn = new ZR)).generate();
    let an = "";
    const Rn = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let nn = null;
    const Yn = {
      _is_supported() {
        if (!gj(nn)) return nn;
        if (nn = !1, DQ) try {
          const ee = `__ph_cookie_support_${jn()}`;
          Yn._set(ee, "xyz"), nn = '"xyz"' === VR(ee), Yn._remove(ee)
        } catch (le) {
          nn = !1
        }
        return nn
      },
      _error(ee) {
        WR.error("cookieStore error: " + ee)
      },
      _get: VR,
      _parse(ee) {
        let Qe;
        try {
          Qe = JSON.parse(Yn._get(ee)) || {}
        } catch (ee) {}
        return Qe
      },
      _set(ee, Qe, je, le, Me) {
        if (!DQ) return !1;
        try {
          let ae = "",
            Re = "";
          const ne = function(ee, Qe) {
            if (Qe) {
              let Qe = function(ee) {
                let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DQ;
                if (an) return an;
                if (!Qe) return "";
                if (["localhost", "127.0.0.1"].includes(ee)) return "";
                const je = ee.split(".");
                let le = Math.min(je.length, 8);
                const Me = "dmn_chk_" + jn();
                for (; !an && le--;) {
                  const ee = je.slice(le).join("."),
                    ae = Me + "=1;domain=." + ee + ";path=/";
                  Qe.cookie = ae + ";max-age=3", Qe.cookie.includes(Me) && (Qe.cookie = ae + ";max-age=0", an = ee)
                }
                return an
              }(ee);
              if (!Qe) {
                const je = (ee => {
                  const Qe = ee.match(Rn);
                  return Qe ? Qe[0] : ""
                })(ee);
                je !== Qe && WR.info("Warning: cookie subdomain discovery mismatch", je, Qe), Qe = je
              }
              return Qe ? "; domain=." + Qe : ""
            }
            return ""
          }(DQ.location.hostname, le);
          if (je) {
            const ee = new Date;
            ee.setTime(ee.getTime() + 864e5 * je), ae = "; expires=" + ee.toUTCString()
          }
          Me && (Re = "; secure");
          const Ye = ee + "=" + encodeURIComponent(JSON.stringify(Qe)) + ae + "; SameSite=Lax; path=/" + ne + Re;
          return Ye.length > 3686.4 && WR.warn("cookieStore warning: large cookie, len=" + Ye.length), DQ.cookie = Ye, !0
        } catch (ee) {
          return !1
        }
      },
      _remove(ee, Qe) {
        if ((null == DQ ? void 0 : DQ.cookie) && (!Qe || !gj(VR(ee)))) try {
          Yn._set(ee, "", -1, Qe)
        } catch (ee) {
          return
        }
      }
    };
    let rn = null;
    const Kn = {
        _is_supported() {
          if (!gj(rn)) return rn;
          let ee = !0;
          if (hj(VQ)) ee = !1;
          else try {
            const Qe = "__mplssupport__";
            Kn._set(Qe, "xyz"), '"xyz"' !== Kn._get(Qe) && (ee = !1), Kn._remove(Qe)
          } catch (Me) {
            ee = !1
          }
          return ee || WR.error("localStorage unsupported; falling back to cookie store"), rn = ee, ee
        },
        _error(ee) {
          WR.error("localStorage error: " + ee)
        },
        _get(ee) {
          try {
            return null == VQ ? void 0 : VQ.localStorage.getItem(ee)
          } catch (ee) {
            Kn._error(ee)
          }
          return null
        },
        _parse(ee) {
          try {
            return JSON.parse(Kn._get(ee)) || {}
          } catch (ee) {}
          return null
        },
        _set(ee, Qe) {
          try {
            return null == VQ || VQ.localStorage.setItem(ee, JSON.stringify(Qe)), !0
          } catch (ee) {
            Kn._error(ee)
          }
          return !1
        },
        _remove(ee) {
          try {
            null == VQ || VQ.localStorage.removeItem(ee)
          } catch (ee) {
            Kn._error(ee)
          }
        }
      },
      An = [fe, ne, Ae, Ye, me, Ke, oe, re, Ne],
      wn = [Ge, he, Ze, De, GQ, hQ, ze, mQ],
      fn = ee => ee + "_cpm",
      Nn = ["__proto__", "constructor", "prototype"],
      Pn = ee => {
        if (!vj(ee)) return {};
        const Qe = {};
        return Object.keys(ee).forEach((je => {
          -1 === Nn.indexOf(je) && (Qe[je] = ee[je])
        })), Qe
      },
      mn = function(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const je = {};
        return [...wn, ...Qe].forEach((Qe => {
          const le = ee[Qe];
          hj(le) || gj(le) || "" === le || (je[Qe] = le)
        })), je
      },
      pn = ee => {
        let Qe = 5381,
          je = 2166136261;
        for (let le = 0; ee.length > le; le++) {
          const Me = ee.charCodeAt(le);
          Qe = 33 * Qe ^ Me, je = Math.imul(je ^ Me, 16777619)
        }
        return ee.length.toString(36) + "." + (Qe >>> 0).toString(36) + "." + (je >>> 0).toString(36)
      },
      cn = (ee, Qe) => ({
        p: Qe,
        f: pn(JSON.stringify(ee))
      }),
      vn = (ee, Qe) => {
        if (!Qe) return {
          properties: [],
          isValid: !1
        };
        try {
          const je = Yn._parse(fn(ee)),
            le = (null == je ? void 0 : je.f) === pn(Qe) && pj(je.p);
          return {
            properties: le ? je.p : [],
            isValid: le
          }
        } catch (ee) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      Sn = (ee, Qe) => Qe + "|" + (Yn._get(fn(ee)) || ""),
      hn = {},
      Gn = {
        _is_supported: () => !0,
        _error(ee) {
          WR.error("memoryStorage error: " + ee)
        },
        _get: ee => ee in hn ? hn[ee] : null,
        _parse: ee => ee in hn ? hn[ee] : null,
        _set: (ee, Qe) => (hn[ee] = Qe, !0),
        _remove(ee) {
          delete hn[ee]
        }
      };
    let Fn = null;
    const gn = {
      _is_supported() {
        if (!gj(Fn)) return Fn;
        if (Fn = !0, hj(VQ)) Fn = !1;
        else try {
          const ee = "__support__";
          gn._set(ee, "xyz"), '"xyz"' !== gn._get(ee) && (Fn = !1), gn._remove(ee)
        } catch (le) {
          Fn = !1
        }
        return Fn
      },
      _error(ee) {
        WR.error("sessionStorage error: ", ee)
      },
      _get(ee) {
        try {
          return null == VQ ? void 0 : VQ.sessionStorage.getItem(ee)
        } catch (ee) {
          gn._error(ee)
        }
        return null
      },
      _parse(ee) {
        try {
          return JSON.parse(gn._get(ee)) || null
        } catch (ee) {}
        return null
      },
      _set(ee, Qe) {
        try {
          return null == VQ || VQ.sessionStorage.setItem(ee, JSON.stringify(Qe)), !0
        } catch (ee) {
          gn._error(ee)
        }
        return !1
      },
      _remove(ee) {
        try {
          null == VQ || VQ.sessionStorage.removeItem(ee)
        } catch (ee) {
          gn._error(ee)
        }
      }
    };
    var tn = class {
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
        this.bf._set(this._storageKey, ee ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.bf._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: ee,
          opt_out_capturing_cookie_prefix: Qe,
          consent_persistence_name: je
        } = this._instance.config;
        return je || (Qe ? Qe + ee : "__ph_opt_in_out_" + ee)
      }
      get _storedConsent() {
        const ee = this.bf._get(this._storageKey);
        return Hj(ee) ? 1 : ij(sj, ee) ? 0 : -1
      }
      get bf() {
        const ee = this._config.opt_out_capturing_persistence_type,
          Qe = "localStorage" === ee ? Kn : Yn,
          je = Qe._is_supported() ? Qe : Gn;
        if (!this._persistentStore || this._persistentStore !== je) {
          this._persistentStore = je;
          const Qe = "localStorage" === ee ? Yn : Kn;
          Qe._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(Hj(Qe._get(this._storageKey))), Qe._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == ZQ ? void 0 : ZQ.doNotTrack, null == ZQ ? void 0 : ZQ.msDoNotTrack, nj.doNotTrack, null == ZQ ? void 0 : ZQ.globalPrivacyControl].some((ee => Hj(ee)))
      }
    };

    function Bn(ee, Qe) {
      var je;
      const le = null == ee || null === (je = ee.config) || void 0 === je ? void 0 : je.get_current_url;
      if (!cj(le)) return Qe;
      try {
        const ee = le(Qe);
        return Gj(ee) && ee ? ee : Qe
      } catch (ee) {
        return WR.error("Error in get_current_url, falling back to window.location.href", ee), Qe
      }
    }

    function zn(ee) {
      var Qe;
      return ee instanceof Element && ("__POSTHOG_TOOLBAR__" === ee.id || !!(null === (Qe = ee.closest) || void 0 === Qe ? void 0 : Qe.call(ee, ".toolbar-global-fade-container")))
    }

    function Ln(ee) {
      return !!ee && 1 === ee.nodeType
    }

    function Tn(ee, Qe) {
      return !!ee && !!ee.tagName && ee.tagName.toLowerCase() === Qe.toLowerCase()
    }

    function Un(ee) {
      return !!ee && 3 === ee.nodeType
    }

    function qn(ee) {
      return !!ee && 11 === ee.nodeType && Ln(ee.host)
    }

    function Jn(ee) {
      return ee ? Aj(ee).split(/\s+/) : []
    }

    function Wn(ee, Qe) {
      const je = function(ee) {
        var Qe;
        const je = null == VQ || null === (Qe = VQ.location) || void 0 === Qe ? void 0 : Qe.href;
        return hj(je) ? void 0 : Bn(ee, je)
      }(Qe);
      return !!(je && ee && ee.some((ee => je.match(ee))))
    }

    function Cn(ee) {
      let Qe = "";
      switch (typeof ee.className) {
        case "string":
          Qe = ee.className;
          break;
        case "object":
          Qe = (ee.className && "baseVal" in ee.className ? ee.className.baseVal : null) || ee.getAttribute("class") || "";
          break;
        default:
          Qe = ""
      }
      return Jn(Qe)
    }

    function yn(ee) {
      return tj(ee) ? null : Aj(ee).split(/(\s+)/).filter((ee => fY(ee))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function In(ee) {
      let Qe = "";
      return RY(ee) && !nY(ee) && ee.childNodes && ee.childNodes.length && IR(ee.childNodes, (function(ee) {
        var je;
        Un(ee) && ee.textContent && (Qe += null !== (je = yn(ee.textContent)) && void 0 !== je ? je : "")
      })), Aj(Qe)
    }

    function Hn(ee) {
      var Qe;
      return hj(ee.target) ? ee.srcElement || null : (null === (Qe = ee.target) || void 0 === Qe ? void 0 : Qe.shadowRoot) ? ee.composedPath()[0] || null : ee.target || null
    }
    const sn = ["a", "button", "form", "input", "select", "textarea", "label"];

    function bn(ee, Qe) {
      const je = ee.matches || ee.matchesSelector || ee.msMatchesSelector || ee.mozMatchesSelector || ee.webkitMatchesSelector || ee.oMatchesSelector;
      try {
        return !!je && je.call(ee, Qe)
      } catch (ee) {
        return !1
      }
    }

    function dn(ee, Qe) {
      if (hj(Qe)) return !0;
      for (const je of ee)
        if (Qe.some((ee => bn(je, ee)))) return !0;
      return !1
    }

    function kn(ee) {
      const Qe = ee.parentNode;
      return !(!Qe || !Ln(Qe)) && Qe
    }
    const On = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      Xn = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      xn = [...Xn, "+", "-", "\u2212", "\u2013"],
      En = xn.length + 10,
      Vn = ["button", "a", "input", "select", "textarea", "label"],
      un = ["button", "link", "tab", "menuitem", "option"],
      Zn = (ee, Qe) => /[a-z0-9]/i.test(Qe) ? ij(xn, Qe) ? new RegExp(`\\b${Qe}\\b`).test(ee) : ee.includes(Qe) : ee === Qe,
      Dn = ee => ij(Vn, ee.tagName.toLowerCase()) || ij(un, (ee.getAttribute("role") || "").toLowerCase());

    function eY(ee) {
      let Qe = "",
        je = "";
      const le = ee => {
        Ln(ee) && RY(ee) && !nY(ee) && (Qe += ` ${In(ee)}`, je = je || ee.getAttribute("aria-label") || "", IR(ee.childNodes, le))
      };
      le(ee), Qe = Aj(Qe.replace(/\s+/g, " "));
      const Me = (fY(Qe) ? Qe : "").toLowerCase(),
        ae = ee.getAttribute("aria-label") || (Me ? "" : je);
      return {
        safeText: Me,
        ariaLabel: Aj(ae).toLowerCase()
      }
    }
    const QY = [".ph-no-rageclick", ".ph-no-capture"],
      jY = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function lY(ee, Qe) {
      if (!VQ || MY(ee)) return !1;
      let je, le, Me;
      var ae, Re;
      if (Lj(Qe) ? (je = !!Qe && QY, le = void 0, Me = !1) : (je = null !== (ae = null == Qe ? void 0 : Qe.css_selector_ignorelist) && void 0 !== ae ? ae : QY, le = null == Qe ? void 0 : Qe.content_ignorelist, Me = null !== (Re = null == Qe ? void 0 : Qe.ignore_text_selection) && void 0 !== Re && Re), !1 === je) return !1;
      if (Me && function(ee) {
          return !(!ee || !Ln(ee)) && (!!Tn(ee, "textarea") || (Tn(ee, "input") ? ij(jY, (ee.getAttribute("type") || "").toLowerCase()) : function(ee) {
            var Qe;
            if (ee.isContentEditable) return !0;
            const je = null === (Qe = ee.getAttribute) || void 0 === Qe ? void 0 : Qe.call(ee, "contenteditable");
            return "true" === je || "" === je
          }(ee)))
        }(ee)) return !1;
      const {
        targetElementList: ne
      } = aY(ee, !1);
      return !(le && function(ee, Qe) {
        let je, {
          safeText: le,
          ariaLabel: Me
        } = Qe;
        if (!0 === ee) je = Xn;
        else {
          if (!pj(ee)) return !1;
          if (ee.length > En) return WR.error(`[PostHog] content_ignorelist array cannot exceed ${En} items. Use css_selector_ignorelist for more complex matching.`), !1;
          je = ee.map((ee => ee.toLowerCase()))
        }
        return je.some((ee => Zn(le, ee) || Zn(Me, ee)))
      }(le, function(ee, Qe) {
        for (const je of Qe)
          if (Dn(je)) return eY(je);
        for (const je of Qe) {
          try {
            if ("pointer" !== (null == VQ ? void 0 : VQ.getComputedStyle(je).getPropertyValue("cursor"))) break
          } catch (ee) {
            break
          }
          const Qe = eY(je);
          if (Qe.safeText || Qe.ariaLabel) return Qe
        }
        return eY(ee)
      }(ee, ne)) || dn(ne, je))
    }
    const MY = ee => !ee || Tn(ee, "html") || !Ln(ee),
      aY = (ee, Qe) => {
        if (!VQ || MY(ee)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let je = !1;
        const le = [ee];
        let Me = ee;
        for (; Me.parentNode && !Tn(Me, "body");) {
          if (qn(Me.parentNode)) {
            le.push(Me.parentNode.host), Me = Me.parentNode.host;
            continue
          }
          const ae = kn(Me);
          if (!ae) break;
          if (Qe || sn.indexOf(ae.tagName.toLowerCase()) > -1) je = !0;
          else try {
            const ee = VQ.getComputedStyle(ae);
            ee && "pointer" === ee.getPropertyValue("cursor") && (je = !0)
          } catch (ee) {}
          le.push(ae), Me = ae
        }
        return {
          parentIsUsefulElement: je,
          targetElementList: le
        }
      };

    function RY(ee) {
      const Qe = new Set;
      let je = 0;
      for (let ae = ee; ae.parentNode && !Tn(ae, "body"); ae = ae.parentNode) {
        if (je++ >= 1e3 || Qe.has(ae)) return !1;
        Qe.add(ae);
        const ee = Cn(ae);
        if (ij(ee, "ph-sensitive") || ij(ee, "ph-no-capture")) return !1
      }
      if (ij(Cn(ee), "ph-include")) return !0;
      const le = ee.type || "";
      if (Gj(le)) switch (le.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const Me = ee.name || ee.id || "";
      return !Gj(Me) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(Me.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function nY(ee) {
      return !!(Tn(ee, "input") && !["button", "checkbox", "submit", "reset"].includes(ee.type) || Tn(ee, "select") || Tn(ee, "textarea") || "true" === ee.getAttribute("contenteditable"))
    }
    const YY = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      rY = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      oY = [16, 15, 14, 13],
      KY = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      iY = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      AY = /[0-9A-Za-z_]/;

    function wY(ee) {
      let Qe = 0,
        je = !1;
      for (let le = ee.length - 1; le >= 0; le--) {
        let Me = ee.charCodeAt(le) - 48;
        je && (Me *= 2, Me > 9 && (Me -= 9)), Qe += Me, je = !je
      }
      return Qe % 10 == 0
    }

    function fY(ee) {
      let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (tj(ee)) return !1;
      if (Gj(ee)) {
        if (ee = Aj(ee), Qe ? YY.test((ee || "").replace(/[- ]/g, "")) : function(ee) {
            let Qe;
            for (rY.lastIndex = 0; Qe = rY.exec(ee);) {
              const ee = Qe[2];
              if (!ee) continue;
              const je = ee.replace(/[- ]/g, "");
              for (let Qe = 0; je.length > Qe; Qe++)
                for (const ee of oY) {
                  const le = Qe + ee;
                  if (je.length >= le) {
                    const ee = je.slice(Qe, le);
                    if (YY.test(ee) && wY(ee)) return !0
                  }
                }
            }
            return !1
          }(ee)) return !1;
        if (Qe ? KY.test(ee) : function(ee) {
            let Qe;
            for (iY.lastIndex = 0; Qe = iY.exec(ee);) {
              const ee = Qe[1],
                je = Qe[3];
              if (!(ee && je && AY.test(ee) && AY.test(je))) return !0
            }
            return !1
          }(ee)) return !1
      }
      return !0
    }

    function NY(ee) {
      let Qe = In(ee);
      return Qe = `${Qe} ${PY(ee)}`.trim(), fY(Qe) ? Qe : ""
    }

    function PY(ee) {
      let Qe = "";
      return ee && ee.childNodes && ee.childNodes.length && IR(ee.childNodes, (function(ee) {
        var je;
        if (ee && "span" === (null === (je = ee.tagName) || void 0 === je ? void 0 : je.toLowerCase())) try {
          const je = In(ee);
          Qe = `${Qe} ${je}`.trim(), ee.childNodes && ee.childNodes.length && (Qe = `${Qe} ${PY(ee)}`.trim())
        } catch (ee) {
          WR.error("[AutoCapture]", ee)
        }
      })), Qe
    }

    function mY(ee) {
      return ee.replace(/"|\\"/g, '\\"')
    }

    function pY(ee) {
      const Qe = ee.attr__class;
      if (Qe) return pj(Qe) ? Qe : Jn(Qe)
    }
    const cY = CR("[Dead Clicks]"),
      vY = () => !0,
      SY = ee => {
        var Qe;
        const je = !!(null === (Qe = ee.instance.persistence) || void 0 === Qe ? void 0 : Qe.get_property(He)),
          le = ee.instance.config.capture_dead_clicks;
        return Lj(le) ? le : !!vj(le) || je
      };
    var hY = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(ee, Qe, je) {
        this.instance = ee, this.isEnabled = Qe, this.onCapture = je, this.startIfEnabledOrStop()
      }
      onRemoteConfig(ee) {
        if (!ee.ok) return;
        const Qe = ee.config;
        "captureDeadClicks" in Qe && (this.instance.persistence && this.instance.persistence.register({
          [He]: Qe.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(ee) {
        var Qe, je, le;
        (null === (Qe = nj.__PosthogExtensions__) || void 0 === Qe ? void 0 : Qe.initDeadClicksAutocapture) ? ee(): null === (je = nj.__PosthogExtensions__) || void 0 === je || null === (le = je.loadExternalDependency) || void 0 === le || le.call(je, this.instance, "dead-clicks-autocapture", (Qe => {
          Qe ? cY.error("failed to load script", Qe) : ee()
        }))
      }
      _start() {
        var ee;
        if (DQ) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (ee = nj.__PosthogExtensions__) || void 0 === ee ? void 0 : ee.initDeadClicksAutocapture)) {
            const ee = vj(this.instance.config.capture_dead_clicks) ? mM({}, this.instance.config.capture_dead_clicks) : {};
            ee.__onCapture = this.onCapture, this.onCapture && (ee.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = nj.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, ee), this._lazyLoadedDeadClicksAutocapture.start(DQ), cY.info("starting...")
          }
        } else cY.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, cY.info("stopping..."))
      }
    };
    const GY = CR("[SegmentIntegration]");

    function FY(ee, Qe) {
      let je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const le = ee.config.segment;
      if (!le) return Qe();
      const {
        analytics: Me,
        filterProperties: ae
      } = (ee => cj(ee.register))(Re = le) ? {
        analytics: Re
      } : Re;
      var Re;
      ! function(ee, Qe, je, le) {
        const Me = Qe => {
            const Me = () => Qe.anonymousId() || jn();
            ee.config.get_device_id = Me, le && Qe.id() && (ee.register({
              distinct_id: Qe.id(),
              $device_id: Me()
            }), ee.persistence.set_property(mQ, bQ)), je(le ? void 0 : Qe.anonymousId() || void 0)
          },
          ae = Qe.user();
        "then" in ae && cj(ae.then) ? ae.then(Me) : Me(ae)
      }(ee, Me, (je => {
        Me.register(function(ee, Qe) {
          let {
            filterProperties: je
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || GY.warn("This browser does not have Promise support, and can not use the segment integration");
          const le = (le, Me) => {
            if (!Me) return le;
            const ae = !!Qe && le.event.anonymousId === Qe && !le.event.userId;
            ae || le.event.userId || le.event.anonymousId === ee.get_distinct_id() || (GY.info("No userId set, resetting PostHog"), ee.reset()), ae || (Qe = void 0), le.event.userId && le.event.userId !== ee.get_distinct_id() && (GY.info("UserId set, identifying with PostHog"), ee.identify(le.event.userId));
            let Re = ee.calculateEventProperties(Me, le.event.properties);
            if (!tj(je)) {
              const ee = le.event.properties || {},
                Qe = {};
              for (const je of Object.keys(Re)) Pj.call(ee, je) || (Qe[je] = Re[je]);
              const Me = ((ee, Qe) => {
                const je = pj(ee) ? ee : [ee];
                let le = mM({}, Qe);
                for (const Me of je) try {
                  if (le = Me(le), tj(le)) return null
                } catch (ee) {
                  return GY.error("Error in Segment filterProperties:", ee), null
                }
                return le
              })(je, Qe);
              if (tj(Me)) return le;
              Re = Me
            }
            return le.event.properties = Object.assign({}, Re, le.event.properties), le
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: ee => le(ee, ee.event.event),
            page: ee => le(ee, OQ),
            identify: ee => le(ee, xQ),
            screen: ee => le(ee, "$screen")
          }
        }(ee, je, {
          filterProperties: ae
        })).then((() => {
          Qe()
        }), (ee => {
          GY.error("Failed to register the Segment integration", ee), Qe()
        }))
      }), je)
    }
    const gY = "posthog-js";

    function tY(ee) {
      let {
        organization: Qe,
        projectId: je,
        prefix: le,
        severityAllowList: Me = ["error"],
        sendExceptionsToPostHog: ae = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return Re => {
        var ne, Ye, re, oe, Ke;
        if ("*" !== Me && !Me.includes(Re.level) || !ee.__loaded) return Re;
        Re.tags || (Re.tags = {});
        const ie = ee.requestRouter.endpointFor("ui", `/project/${ee.config.token}/person/${ee.get_distinct_id()}`);
        Re.tags["PostHog Person URL"] = ie, ee.sessionRecordingStarted() && (Re.tags["PostHog Recording URL"] = ee.get_session_replay_url({
          withTimestamp: !0
        }));
        const Ae = (null === (ne = Re.exception) || void 0 === ne ? void 0 : ne.values) || [],
          we = Ae.map((ee => mM(mM({}, ee), {}, {
            stacktrace: ee.stacktrace ? mM(mM({}, ee.stacktrace), {}, {
              type: "raw",
              frames: (ee.stacktrace.frames || []).map((ee => mM(mM({}, ee), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          fe = {
            $exception_message: (null === (Ye = Ae[0]) || void 0 === Ye ? void 0 : Ye.value) || Re.message,
            $exception_type: null === (re = Ae[0]) || void 0 === re ? void 0 : re.type,
            $exception_level: Re.level,
            $exception_list: we,
            $sentry_event_id: Re.event_id,
            $sentry_exception: Re.exception,
            $sentry_exception_message: (null === (oe = Ae[0]) || void 0 === oe ? void 0 : oe.value) || Re.message,
            $sentry_exception_type: null === (Ke = Ae[0]) || void 0 === Ke ? void 0 : Ke.type,
            $sentry_tags: Re.tags
          };
        var Ne;
        return Qe && je && (fe.$sentry_url = (le || "https://sentry.io/organizations/") + Qe + "/issues/?project=" + je + "&query=" + Re.event_id), ae && (null === (Ne = ee.exceptions) || void 0 === Ne || Ne.sendExceptionEvent(fe)), Re
      }
    }
    var BY = class {
        constructor(ee, Qe, je, le, Me, ae) {
          this.name = gY, this.setupOnce = function(Re) {
            Re(tY(ee, {
              organization: Qe,
              projectId: je,
              prefix: le,
              severityAllowList: Me,
              sendExceptionsToPostHog: null == ae || ae
            }))
          }
        }
      },
      zY = class {
        constructor(ee) {
          this._onSessionIdChange = (ee, Qe, je) => {
            je && (je.noSessionId || je.activityTimeout || je.sessionPastMaximumLength || je.crossTabAdoption) && (WR.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: ee,
              changeReason: je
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
        doPageView(ee, Qe) {
          var je;
          const le = this._previousPageViewProperties(ee, Qe);
          return this._currentPageview = {
            pathname: null !== (je = null == VQ ? void 0 : VQ.location.pathname) && void 0 !== je ? je : "",
            pageViewId: Qe,
            timestamp: ee
          }, this._instance.scrollManager.resetContext(), le
        }
        doPageLeave(ee) {
          var Qe;
          return this._previousPageViewProperties(ee, null === (Qe = this._currentPageview) || void 0 === Qe ? void 0 : Qe.pageViewId)
        }
        doEvent() {
          var ee;
          return {
            $pageview_id: null === (ee = this._currentPageview) || void 0 === ee ? void 0 : ee.pageViewId
          }
        }
        _previousPageViewProperties(ee, Qe) {
          const je = this._currentPageview;
          if (!je) return {
            $pageview_id: Qe
          };
          let le = {
            $pageview_id: Qe,
            $prev_pageview_id: je.pageViewId
          };
          const Me = this._instance.scrollManager.getContext();
          if (Me && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: ee,
              lastScrollY: Qe,
              maxScrollY: je,
              maxContentHeight: ae,
              lastContentY: Re,
              maxContentY: ne
            } = Me;
            if (!(hj(ee) || hj(Qe) || hj(je) || hj(ae) || hj(Re) || hj(ne))) {
              ee = Math.ceil(ee), Qe = Math.ceil(Qe), je = Math.ceil(je), ae = Math.ceil(ae), Re = Math.ceil(Re), ne = Math.ceil(ne);
              const Me = ee > 1 ? xj(Qe / ee, 0, 1, WR) : 1,
                Ye = ee > 1 ? xj(je / ee, 0, 1, WR) : 1,
                re = ae > 1 ? xj(Re / ae, 0, 1, WR) : 1,
                oe = ae > 1 ? xj(ne / ae, 0, 1, WR) : 1;
              le = HR(le, {
                $prev_pageview_last_scroll: Qe,
                $prev_pageview_last_scroll_percentage: Me,
                $prev_pageview_max_scroll: je,
                $prev_pageview_max_scroll_percentage: Ye,
                $prev_pageview_last_content: Re,
                $prev_pageview_last_content_percentage: re,
                $prev_pageview_max_content: ne,
                $prev_pageview_max_content_percentage: oe
              })
            }
          }
          return je.pathname && (le.$prev_pageview_pathname = je.pathname), je.timestamp && (le.$prev_pageview_duration = (ee.getTime() - je.timestamp.getTime()) / 1e3), le
        }
      };
    const LY = ["flags", "surveys"],
      TY = {
        [Se]: {
          exposure: "hidden"
        },
        [ge]: {
          exposure: "hidden"
        },
        [te]: {
          exposure: "hidden"
        },
        [Ue]: {
          exposure: "hidden"
        },
        [ze]: {
          exposure: "hidden"
        },
        [Te]: {
          exposure: "hidden"
        },
        [qe]: {
          exposure: "event"
        },
        [Je]: {
          exposure: "hidden"
        },
        [be]: {
          exposure: "hidden"
        },
        [We]: {
          exposure: "event"
        },
        [Ce]: {
          exposure: "hidden"
        },
        [ye]: {
          exposure: "event"
        },
        [Ie]: {
          exposure: "event"
        },
        [He]: {
          exposure: "event"
        },
        [se]: {
          exposure: "hidden"
        },
        [de]: {
          exposure: "event"
        },
        [ke]: {
          exposure: "hidden"
        },
        [Oe]: {
          exposure: "hidden"
        },
        [Ze]: {
          exposure: "hidden"
        },
        [De]: {
          exposure: "event"
        },
        [Xe]: {
          exposure: "event",
          shouldSkipFromEventProperties: ee => gj(ee)
        },
        [eQ]: {
          exposure: "event"
        },
        [QQ]: {
          exposure: "event"
        },
        [jQ]: {
          exposure: "event"
        },
        [lQ]: {
          exposure: "event"
        },
        [MQ]: {
          exposure: "hidden"
        },
        [Ae]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [ne]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Re]: {
          exposure: "hidden"
        },
        [Ye]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [me]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Ke]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [ie]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [pe]: {
          exposure: "hidden"
        },
        [ce]: {
          exposure: "hidden"
        },
        [fe]: {
          exposure: "hidden"
        },
        [we]: {
          exposure: "hidden"
        },
        [RQ]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [nQ]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [YQ]: {
          exposure: "event"
        },
        [rQ]: {
          exposure: "hidden"
        },
        [oQ]: {
          exposure: "hidden"
        },
        [KQ]: {
          exposure: "hidden"
        },
        [iQ]: {
          exposure: "hidden"
        },
        [AQ]: {
          exposure: "hidden"
        },
        [wQ]: {
          exposure: "event"
        },
        [fQ]: {
          exposure: "event"
        },
        [NQ]: {
          exposure: "event"
        },
        [PQ]: {
          exposure: "event"
        },
        [Ne]: {
          exposure: "hidden"
        },
        [Pe]: {
          exposure: "hidden"
        },
        [aQ]: {
          exposure: "event"
        },
        [re]: {
          exposure: "hidden"
        },
        [oe]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [mQ]: {
          exposure: "hidden"
        },
        [pQ]: {
          exposure: "hidden"
        },
        [cQ]: {
          exposure: "hidden"
        },
        [vQ]: {
          exposure: "hidden"
        },
        [SQ]: {
          exposure: "hidden"
        },
        [hQ]: {
          exposure: "hidden"
        },
        [GQ]: {
          exposure: "hidden"
        },
        [xe]: {
          exposure: "event"
        },
        [Ee]: {
          exposure: "event"
        },
        [Ve]: {
          exposure: "event"
        },
        [ue]: {
          exposure: "event"
        },
        [tQ]: {
          exposure: "event"
        },
        [BQ]: {
          exposure: "event"
        },
        [zQ]: {
          exposure: "hidden"
        },
        [LQ]: {
          exposure: "hidden"
        },
        [TQ]: {
          exposure: "hidden"
        },
        [UQ]: {
          exposure: "hidden"
        },
        [qQ]: {
          exposure: "hidden"
        },
        [JQ]: {
          exposure: "hidden"
        },
        [WQ]: {
          exposure: "hidden"
        },
        [CQ]: {
          exposure: "hidden"
        },
        [yQ]: {
          exposure: "hidden"
        },
        [IQ]: {
          exposure: "event"
        }
      },
      UY = [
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
      qY = ee => {
        const Qe = TY[ee];
        if (Qe) return Qe;
        for (const [je, le] of UY)
          if (0 === ee.indexOf(je)) return le
      };

    function JY() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (le) {
        return
      }
    }
    const WY = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (le) {
          return !1
        }
      },
      CY = (ee, Qe) => ee >= Qe && WY(),
      yY = (ee, Qe, je, le) => {
        if (0 === ee) {
          if (WY()) {
            const ee = Qe + 1;
            return ee === je && le(), ee
          }
          return Qe
        }
        return 0
      },
      IY = (ee, Qe) => {
        try {
          let je;
          return JSON.stringify(ee, ((ee, Qe) => {
            var le;
            return Wj(Qe) ? (null !== (le = je) && void 0 !== le || (je = new WeakMap), je.has(Qe) || je.set(Qe, kR(Qe)), je.get(Qe)) : "bigint" == typeof Qe ? Qe.toString() : Qe
          }), Qe)
        } catch (Qe) {
          return fj(ee)
        }
      },
      HY = ee => {
        const Qe = null == DQ ? void 0 : DQ.createElement("a");
        return hj(Qe) ? null : (Qe.href = ee, Qe)
      },
      sY = function(ee, Qe) {
        const je = ((ee.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let le;
        for (let Me = 0; je.length > Me; Me++) {
          const ee = je[Me].split("=");
          if (ee[0] === Qe) {
            le = ee;
            break
          }
        }
        if (!pj(le) || 2 > le.length) return "";
        {
          let ee = le[1];
          try {
            ee = decodeURIComponent(ee)
          } catch (Qe) {
            WR.error("Skipping decoding for malformed query param: " + ee)
          }
          return ee.replace(/\+/g, " ")
        }
      },
      bY = function(ee, Qe, je) {
        if (!ee || !Qe || !Qe.length) return ee;
        const le = ee.split("#"),
          Me = le[1],
          ae = (le[0] || "").split("?"),
          Re = ae[1],
          ne = ae[0],
          Ye = (Re || "").split("&"),
          re = [];
        for (let Ke = 0; Ye.length > Ke; Ke++) {
          const ee = Ye[Ke].split("=");
          pj(ee) && (Qe.includes(ee[0]) ? re.push(ee[0] + "=" + je) : re.push(Ye[Ke]))
        }
        let oe = ne;
        return null != Re && (oe += "?" + re.join("&")), null != Me && (oe += "#" + Me), oe
      },
      dY = function(ee, Qe) {
        const je = ee.match(new RegExp(Qe + "=([^&]*)"));
        return je ? je[1] : null
      },
      kY = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      OY = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...kY],
      XY = "<masked>",
      xY = ["li_fat_id"];

    function EY(ee, Qe, je) {
      if (!DQ) return {};
      const le = Qe ? [...kY, ...je || []] : [],
        Me = VY(bY(DQ.URL, le, XY), ee),
        ae = function() {
          const ee = {};
          return IR(xY, (function(Qe) {
            const je = VR(Qe);
            ee[Qe] = je || null
          })), ee
        }();
      return HR(ae, Me)
    }

    function VY(ee, Qe) {
      const je = OY.concat(Qe || []),
        le = {};
      return IR(je, (function(Qe) {
        const je = sY(ee, Qe);
        le[Qe] = je || null
      })), le
    }

    function uY(ee) {
      const Qe = function(ee) {
          return ee ? 0 === ee.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === ee.search("https?://(.*)bing.com") ? "bing" : 0 === ee.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === ee.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(ee),
        je = "yahoo" != Qe ? "q" : "p",
        le = {};
      if (!gj(Qe)) {
        le.$search_engine = Qe;
        const ee = DQ ? sY(DQ.referrer, je) : "";
        ee.length && (le.ph_keyword = ee)
      }
      return le
    }

    function ZY() {
      return navigator.language || navigator.userLanguage
    }

    function DY() {
      const ee = ZY();
      return "string" == typeof ee ? ee.split("-")[0] : void 0
    }
    const er = "$direct";

    function Qr() {
      return (null == DQ ? void 0 : DQ.referrer) || er
    }

    function jr(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const le = ee ? [...kY, ...Qe || []] : [],
        Me = je ? oM(null == ej ? void 0 : ej.href) : null == ej ? void 0 : ej.href,
        ae = null == Me ? void 0 : Me.substring(0, 1e3);
      return {
        r: Qr().substring(0, 1e3),
        u: ae ? bY(ae, le, XY) : void 0
      }
    }

    function lr(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var je;
      const {
        r: le,
        u: Me
      } = ee, ae = Qe ? oM(Me) : Me, Re = {
        $referrer: le,
        $referring_domain: null == le ? void 0 : le == er ? er : null === (je = HY(le)) || void 0 === je ? void 0 : je.host
      };
      if (ae) {
        Re.$current_url = ae;
        const ee = HY(ae);
        Re.$host = null == ee ? void 0 : ee.host, Re.$pathname = null == ee ? void 0 : ee.pathname;
        const Qe = VY(ae);
        HR(Re, Qe)
      }
      if (le) {
        const ee = uY(le);
        HR(Re, ee)
      }
      return Re
    }

    function Mr() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (le) {
        return
      }
    }
    const ar = {
        flags: oe,
        surveys: nQ
      },
      Rr = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      nr = ee => `${ee}_cookie_identity_change_pending`,
      Yr = ee => {
        let Qe = "",
          je = 0;
        for (const le of ee) {
          const ee = encodeURIComponent(JSON.stringify(le).slice(1, -1)).length;
          if (je + ee > 1e3) break;
          Qe += le, je += ee
        }
        return Qe
      },
      rr = "main",
      or = [Ae, ne, Ye, me, Ke, oe, ie, fe],
      Kr = ee => -1 !== or.indexOf(ee),
      ir = [ze, Te],
      Ar = ee => -1 !== ir.indexOf(ee),
      wr = (ee, Qe) => {
        try {
          return JSON.stringify(ee) === JSON.stringify(Qe)
        } catch (ae) {
          return ee === Qe
        }
      },
      fr = ee => {
        if (!ee) return {};
        const Qe = JSON.parse(ee);
        return vj(Qe) ? Qe : {}
      },
      Nr = (ee, Qe) => {
        IR(ee, ((je, le) => {
          const Me = qY(le);
          Me && "event" !== Me.exposure || {}.hasOwnProperty.call(Qe, le) || delete ee[le]
        }))
      };
    var Pr = class {
      constructor(ee, Qe) {
        let je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !ee.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = ee, this._ownsSplitStorage = je, this.props = {}, this._campaign_params_url = void 0, this._name = (ee => {
            let Qe = "";
            return ee.token && (Qe = ee.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), ee.persistence_name ? "ph_" + ee.persistence_name : "ph_" + Qe + "_posthog"
          })(ee), this._disabled = ee.disable_persistence || !!Qe, this.bf = this._buildStorage(ee), this._splitStorage = this._resolveSplitStorage(ee), this.load(le), this._markLoadedCrossTabFeatureFlagChangesPending(), ee.debug && WR.info("Persistence loaded", ee.persistence, mM({}, this.props)), this.update_config(ee, ee, Qe), this.save(), VQ) {
          const ee = () => this.flush();
          xR(VQ, "beforeunload", ee, {
            capture: !1
          }), xR(VQ, "pagehide", ee, {
            capture: !1
          }), this._onStorage = ee => {
            if (this._splitStorageEligible && (!ee.storageArea || ee.storageArea === (null == VQ ? void 0 : VQ.localStorage)) && ee.key)
              if (ee.key !== this._name) {
                if (this._splitStorage) {
                  const Qe = LY.find((Qe => ee.key === this._groupEntryName(Qe)));
                  Qe && this._syncCrossTabFeatureFlagProperties(ee.key, Qe)
                }
              } else this._syncCrossTabFeatureFlagProperties(ee.key, rr)
          }, xR(VQ, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(ee) {
        Object.entries(ee).forEach((ee => {
          let [Qe, je] = ee;
          const le = this._pendingCrossTabFeatureFlagChanges.get(Qe);
          if (!Kr(Qe) || !0 === le) return;
          if (!0 === je) return void this._setCrossTabFeatureFlagChangesPending(Qe, !0);
          const Me = new Set(le || []);
          je.forEach((ee => Me.add(ee))), Me.size && this._setCrossTabFeatureFlagChangesPending(Qe, Me)
        }))
      }
      onCrossTabFeatureFlagChange(ee) {
        return this._crossTabFeatureFlagHandlers.add(ee), () => this._crossTabFeatureFlagHandlers.delete(ee)
      }
      destroy() {
        this._onStorage && VQ && (VQ.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(ee, Qe) {
        let je, le, Me = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (le = Kn._get(ee), gj(le)) {
            const ee = this._slotWriteState(Qe);
            return ee.storageValue = null, Qe !== rr && (ee.persisted = !1), !1
          }
          je = fr(le)
        } catch (ee) {
          return !1
        }
        const ae = Qe === rr ? je : Kn._parse(this._name);
        if (ae && this._hasCrossTabFeatureFlagIdentityMismatch(ae)) return !1;
        const Re = this._mergeCrossTabFeatureFlagProperties(je, Qe, Me);
        return Qe === rr && this._splitStorage && !wr(this._partitionProps().main, je) || this._rememberCrossTabStorageFingerprint(je, Qe, !0, le), Re
      }
      _hasCrossTabFeatureFlagIdentityMismatch(ee) {
        const Qe = this.props[he],
          je = ee[he];
        return !hj(Qe) && !hj(je) && Qe !== je
      }
      _rememberCrossTabStorageFingerprint(ee, Qe, je, le) {
        const Me = this._slotWriteState(Qe);
        Me.storageValue = le, Qe !== rr && (Me.persisted = je);
        try {
          Me.fingerprint = this._entryFingerprint(ee, Qe)
        } catch (ee) {
          Me.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(ee, Qe, je) {
        let le = !1;
        return or.forEach((je => {
          var Me;
          const ae = null === (Me = qY(je)) || void 0 === Me ? void 0 : Me.storageGroup;
          if (Qe === rr && this._splitStorage && ae || Qe !== rr && ae !== Qe) return;
          const Re = je in ee,
            ne = this._mergePendingCrossTabFeatureFlagChanges(je, Re ? ee[je] : void 0),
            Ye = this._pendingCrossTabFeatureFlagChanges.has(je) ? je in this.props : Re;
          Ye === je in this.props && wr(ne, this.props[je]) || (Ye ? this._setProp(je, ne, !1) : this._deleteProp(je, !1), le = !0)
        })), le && je && this._crossTabFeatureFlagHandlers.forEach((ee => ee())), le
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const ee = Kn._get(this._name),
            Qe = this._slotWriteState(rr);
          let je, le = !1,
            Me = !1;
          if (ee !== Qe.storageValue)
            if (gj(ee)) Qe.storageValue = null;
            else {
              if (je = fr(ee), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(je), this._crossTabFeatureFlagIdentityMismatch) return !1;
              Me = this._mergeCrossTabFeatureFlagProperties(je, rr, !1), !this._splitStorage || wr(this._partitionProps().main, je) ? this._rememberCrossTabStorageFingerprint(je, rr, !0, ee) : Qe.storageValue = ee, le = !0
            } return this._splitStorage && LY.forEach((ee => {
            const Qe = Kn._get(this._groupEntryName(ee)),
              ae = this._slotWriteState(ee),
              Re = je || {},
              ne = le && or.some((Qe => {
                var je;
                return (null === (je = qY(Qe)) || void 0 === je ? void 0 : je.storageGroup) === ee && Qe in Re
              }));
            if (Qe === ae.storageValue && !ne) return;
            if (gj(Qe)) return ae.storageValue = null, ae.persisted = !1, void(ne && (Me = this._mergeCrossTabFeatureFlagProperties(Re, ee, !1) || Me));
            const Ye = fr(Qe);
            Me = this._mergeCrossTabFeatureFlagProperties(Ye, ee, !1) || Me, this._rememberCrossTabStorageFingerprint(Ye, ee, !0, Qe)
          })), Me
        } catch (le) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(ee, Qe) {
        this._pendingCrossTabFeatureFlagChanges.set(ee, Qe);
        const je = qY(ee);
        (null == je ? void 0 : je.volatile) || (this._slotWriteState((this._splitStorage ? null == je ? void 0 : je.storageGroup : void 0) || rr).fingerprint = void 0, this._markGroupDirty(ee))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        or.forEach((ee => this._pendingCrossTabFeatureFlagChanges.set(ee, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const ee = Kn._get(this._name),
            Qe = fr(ee);
          this._slotWriteState(rr).storageValue = ee, or.forEach((ee => {
            var je;
            const le = this._splitStorage ? null === (je = qY(ee)) || void 0 === je ? void 0 : je.storageGroup : void 0,
              Me = le ? Kn._get(this._groupEntryName(le)) : null;
            if (le) {
              const ee = this._slotWriteState(le);
              ee.storageValue = Me, ee.persisted = !gj(Me)
            }
            const ae = le && !gj(Me) ? fr(Me) : Qe;
            ee in this.props ? this._markPendingCrossTabFeatureFlagChanges(ee, ae[ee], this.props[ee]) : ee in ae && this._setCrossTabFeatureFlagChangesPending(ee, !0)
          }))
        } catch (le) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(ee, Qe) {
        const je = this._pendingCrossTabFeatureFlagChanges.get(ee);
        if (!je) return Qe;
        if (!0 === je) return this.props[ee];
        if ("$active_feature_flags" === ee) {
          const le = new Set(pj(Qe) ? Qe : []),
            Me = new Set(pj(this.props[ee]) ? this.props[ee] : []);
          return je.forEach((ee => Me.has(ee) ? le.add(ee) : le.delete(ee))), Array.from(le)
        }
        const le = vj(Qe) ? mM({}, Qe) : {},
          Me = vj(this.props[ee]) ? this.props[ee] : {};
        return je.forEach((ee => {
          ee in Me ? le[ee] = Me[ee] : delete le[ee]
        })), le
      }
      _markPendingCrossTabFeatureFlagChanges(ee, Qe, je) {
        if (!Kr(ee)) return;
        const le = this._pendingCrossTabFeatureFlagChanges.get(ee);
        if (!0 === le) return;
        let Me = Qe;
        if (this._splitStorageEligible) try {
          var ae;
          const Qe = this._splitStorage ? null === (ae = qY(ee)) || void 0 === ae ? void 0 : ae.storageGroup : void 0,
            je = Qe ? this._groupEntryName(Qe) : this._name;
          Me = fr(Kn._get(je))[ee]
        } catch (ee) {}
        const Re = new Set(le || []);
        if ("$active_feature_flags" === ee) {
          if (!hj(Qe) && !pj(Qe) || !hj(Me) && !pj(Me) || !pj(je)) return void this._setCrossTabFeatureFlagChangesPending(ee, !0);
          const le = new Set(Qe || []),
            ae = new Set(Me || []),
            ne = new Set(je);
          new Set([...le, ...ne]).forEach((ee => {
            le.has(ee) !== ne.has(ee) && Re.add(ee)
          })), Re.forEach((ee => {
            ae.has(ee) === ne.has(ee) && Re.delete(ee)
          }))
        } else {
          if (!vj(je)) return void(wr(Me, je) ? this._pendingCrossTabFeatureFlagChanges.delete(ee) : this._setCrossTabFeatureFlagChangesPending(ee, !0));
          {
            if (!hj(Qe) && !vj(Qe) || hj(Qe) && Sj(je) && hj(Me)) return void this._setCrossTabFeatureFlagChangesPending(ee, !0);
            const le = vj(Qe) ? Qe : {},
              ae = vj(Me) ? Me : {};
            new Set([...Object.keys(le), ...Object.keys(je)]).forEach((ee => {
              ee in le == ee in je && wr(le[ee], je[ee]) || Re.add(ee)
            })), Re.forEach((ee => {
              ee in ae == ee in je && wr(ae[ee], je[ee]) && Re.delete(ee)
            }))
          }
        }
        Re.size ? this._setCrossTabFeatureFlagChangesPending(ee, Re) : this._pendingCrossTabFeatureFlagChanges.delete(ee)
      }
      _saveDebounceMs() {
        var ee;
        const Qe = null === (ee = this._config) || void 0 === ee ? void 0 : ee.persistence_save_debounce_ms;
        return Bj(Qe) && Qe > 0 ? Qe : 0
      }
      _rememberCurrentCookieProperties(ee) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (ee) try {
            const Qe = mn(ee, this._config.cookie_persisted_properties || []),
              je = cn(Qe, this._config.cookie_persisted_properties || []),
              le = JSON.stringify(Qe) + "|" + JSON.stringify(je),
              Me = Yn._get(this._name) || void 0;
            Me && Sn(this._name, Me) === le && (this._lastSeenCookiePropertiesFingerprint = le, this._lastSeenMainCookieValue = Me)
          } catch (ee) {} else try {
            const ee = Yn._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = ee ? Sn(this._name, ee) : void 0, this._lastSeenMainCookieValue = ee
          } catch (ee) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(ee) {
        let Qe, je = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !je || this._cookieSyncSuppressed || !ee.cookieWinsOnConflict || "localstorage+cookie" !== ee.persistence.toLowerCase()) return !1;
        try {
          Qe = Yn._get(this._name) || void 0
        } catch (ee) {}
        if (!Qe || Qe === this._lastSeenMainCookieValue) return !1;
        const le = Sn(this._name, Qe);
        let Me;
        try {
          Me = Pn(JSON.parse(Qe))
        } catch (ee) {
          return !1
        }
        if ((Yn._get(this._name) || void 0) !== Qe) return !1;
        this._lastSeenCookiePropertiesFingerprint = le, this._lastSeenMainCookieValue = Qe;
        const ae = vn(this._name, Qe),
          Re = [...wn, ...ae.properties],
          ie = {};
        if (Object.keys(Me).forEach((ee => {
            const Qe = Me[ee];
            (hj(Qe) || gj(Qe) || "" === Qe || "$user_state" === ee && "anonymous" !== Qe && "identified" !== Qe) && (ie[ee] = !0, delete Me[ee])
          })), Sj(Me)) return !1;
        const Pe = "distinct_id" in Me || "anonymous" === Me.$user_state || "identified" === Me.$user_state,
          pe = this.props,
          ce = pe[he],
          ve = pe[mQ],
          Se = HR({}, pe);
        [...wn, ...ee.cookie_persisted_properties || []].forEach((ee => {
          if (-1 !== Re.indexOf(ee) && !(ee in Me) && !ie[ee] && (Pe || "distinct_id" !== ee && "$user_state" !== ee)) {
            const Qe = Se[ee];
            (ae.isValid || -1 === wn.indexOf(ee) || !1 !== Qe && 0 !== Qe) && delete Se[ee]
          }
        })), this.props = HR(Se, Me), or.forEach((ee => {
          const Qe = ee in this.props;
          ee in pe === Qe && wr(pe[ee], this.props[ee]) || (Qe ? this._markPendingCrossTabFeatureFlagChanges(ee, pe[ee], this.props[ee]) : this._setCrossTabFeatureFlagChangesPending(ee, !0))
        })), !Pe || "$user_state" in Me || "$user_state" in this.props || this._setProp(mQ, sQ);
        const Ge = this.props[he],
          Fe = this.props[mQ];
        return !Pe || Ge === ce && Fe === ve || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, gn._set(nr(this._name), !0), this._deleteProp(fe), this._deleteProp(ne), this._deleteProp(Ae), this._deleteProp(Ye), this._deleteProp(me), this._deleteProp(Ke), this._deleteProp(oe), this._deleteProp(re), this._deleteProp(Ne), "anonymous" !== Fe || "identified" !== ve && "anonymous" !== Me.$user_state && (hj(ce) || Ge === ce) || (Nr(this.props, Me), this._deleteProp(we)), "identified" === Fe ? this.props.$user_id = Ge : delete this.props.$user_id, this._deleteProp(ge)), !0
      }
      consumeCookieIdentityChange() {
        const ee = nr(this._name),
          Qe = this._cookieIdentityChangePending || !!gn._get(ee);
        return this._cookieIdentityChangePending = !1, Qe && gn._remove(ee), Qe
      }
      _beginCookieSyncSuppression() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !ee || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (hj(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[rr], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          ee ? this._publishSuppressedCookieSnapshot() : hj(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(ee) {
        -1 === Rr.indexOf(ee.persistence.toLowerCase()) && (WR.critical("Unknown persistence type " + ee.persistence + "; falling back to localStorage+cookie"), ee.persistence = "localStorage+cookie");
        const Qe = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const le = [...wn, ...ee];
          return mM(mM({}, Kn), {}, {
            _parse(ee) {
              try {
                let ae, Re = {};
                try {
                  ae = Yn._get(ee) || void 0, Re = ae ? Pn(JSON.parse(ae)) : {}
                } catch (ee) {}
                const ne = JSON.parse(Kn._get(ee) || "{}");
                let Ye;
                if (Qe) {
                  const Qe = vn(ee, ae),
                    je = [...wn, ...Qe.properties],
                    re = {};
                  Object.keys(Re).forEach((ee => {
                    const Qe = Re[ee];
                    gj(Qe) || "" === Qe || "$user_state" === ee && "anonymous" !== Qe && "identified" !== Qe || (re[ee] = Qe)
                  }));
                  const oe = "distinct_id" in re || "anonymous" === re.$user_state || "identified" === re.$user_state;
                  if (Object.keys(re).length > 0) {
                    var Me;
                    const ee = ne[he],
                      ae = null !== (Me = ne.$user_state) && void 0 !== Me ? Me : sQ;
                    le.forEach((ee => {
                      if (-1 !== je.indexOf(ee) && !(ee in Re) && (oe || "distinct_id" !== ee && "$user_state" !== ee)) {
                        const je = ne[ee];
                        (Qe.isValid || -1 === wn.indexOf(ee) || !1 !== je && 0 !== je) && delete ne[ee]
                      }
                    })), !oe || "$user_state" in Re || "$user_state" in ne || (ne[mQ] = sQ), !oe || ("distinct_id" in re ? re[he] : ne[he]) === ee && ("$user_state" in re ? re[mQ] : ne[mQ]) === ae || (An.forEach((ee => delete ne[ee])), "identified" === re.$user_state && "distinct_id" in re ? ne.$user_id = re[he] : delete ne.$user_id, "identified" !== re.$user_state && (delete ne[aQ], delete ne[we]), delete ne.__alias)
                  }
                  Ye = HR(ne, re)
                } else Ye = HR(Re, ne);
                return je() || Kn._set(ee, Ye), Ye
              } catch (ee) {}
              return null
            },
            _set(je, le, Me, ae, Re, ne) {
              const Ye = Kn._set(je, le, void 0, void 0, ne);
              try {
                const re = mn(le, ee);
                if (Object.keys(re).length) {
                  if (Qe) {
                    const Qe = fn(je),
                      oe = cn(re, ee);
                    if (Yn._set(Qe, oe, Me, ae, Re, ne), Yn._get(Qe) !== JSON.stringify(oe)) {
                      Yn._remove(Qe, ae);
                      const ee = mn(le);
                      return Yn._set(je, ee, Me, ae, Re, ne), Ye
                    }
                  }
                  Yn._set(je, re, Me, ae, Re, ne)
                }
              } catch (ee) {
                Kn._error(ee)
              }
              return Ye
            },
            _remove(ee, Qe) {
              try {
                null == VQ || VQ.localStorage.removeItem(ee), Yn._remove(ee, Qe), Yn._remove(fn(ee), Qe)
              } catch (ee) {
                Kn._error(ee)
              }
            }
          })
        }(ee.cookie_persisted_properties || [], ee.cookieWinsOnConflict, (() => !!this._disabled));
        let je, le = !1,
          Me = !1;
        const ae = ee.persistence.toLowerCase();
        return "localstorage" === ae && Kn._is_supported() ? (je = Kn, Me = !0) : "localstorage+cookie" === ae && Qe._is_supported() ? (je = Qe, Me = !0, le = !0) : "sessionstorage" === ae && gn._is_supported() ? je = gn : "memory" === ae ? je = Gn : "cookie" === ae && Yn._is_supported() ? (je = Yn, le = !0) : Qe._is_supported() ? (je = Qe, Me = !0, le = !0) : Yn._is_supported() ? (je = Yn, le = !0) : je = Gn, this._splitStorageEligible = Me, this._storesIdentityInCookie = le, je
      }
      _groupEntryName(ee) {
        return `${this._name}__${ee}`
      }
      _resolveSplitStorage(ee) {
        return this._splitStorageEligible && !!ee.split_storage
      }
      properties() {
        const ee = {};
        return IR(this.props, ((Qe, je) => {
          const le = qY(je);
          if (!le || "event" === le.exposure) {
            var Me;
            if (null == le || null === (Me = le.shouldSkipFromEventProperties) || void 0 === Me ? void 0 : Me.call(le, Qe)) return;
            ee[je] = Qe
          }
        })), ee
      }
      load() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !ee) return;
        const Qe = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          je = Qe ? Kn._parse(this._name) : null;
        let le = {};
        if (Qe) try {
          le = Pn(Yn._parse(this._name)), IR(le, ((ee, Qe) => {
            (hj(ee) || gj(ee) || "" === ee) && delete le[Qe]
          }))
        } catch (ee) {}
        const Me = this.bf._parse(this._name);
        if (Me && (this.props = HR({}, Me)), this._splitStorage && this._loadGroupEntries(), Qe && Me) {
          var ae, Re;
          const ee = null == je ? void 0 : je[he],
            Qe = null !== (ae = null == je ? void 0 : je.$user_state) && void 0 !== ae ? ae : sQ,
            ne = Me[he],
            Ye = null !== (Re = Me.$user_state) && void 0 !== Re ? Re : sQ;
          if (ne !== ee || Ye !== Qe) {
            this._cookieIdentityChangePending = !0, this._disabled || gn._set(nr(this._name), !0);
            const je = HR({}, this.props);
            An.forEach((ee => delete je[ee])), "anonymous" !== Ye || "identified" !== Qe && "anonymous" !== le.$user_state && (hj(ee) || ne === ee) || (Nr(je, le), delete je[we]), this.props = je;
            const Me = new Set;
            An.forEach((ee => {
              var Qe;
              const je = null === (Qe = qY(ee)) || void 0 === Qe ? void 0 : Qe.storageGroup;
              je && Me.add(je)
            })), Me.forEach((ee => {
              if (this._disabled) return;
              const Qe = {};
              IR(this.props, ((je, le) => {
                var Me;
                (null === (Me = qY(le)) || void 0 === Me ? void 0 : Me.storageGroup) === ee && (Qe[le] = je)
              })), Sj(Qe) ? (Kn._remove(this._groupEntryName(ee)), this._slotState[ee] = {}) : Kn._set(this._groupEntryName(ee), Qe) && (this._slotState[ee] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(Qe, ee)
              })
            }))
          }
        }
        gn._get(nr(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const ee of LY) {
          const Qe = Kn._parse(this._groupEntryName(ee));
          if (Qe && !Sj(Qe)) {
            const je = this._slotWriteState(ee);
            je.persisted = !0, this._mainCarriesGroupKey(ee) || (je.fingerprint = this._entryFingerprint(Qe, ee)), this._groupEntryIsStale(ee, Qe) || HR(this.props, Qe)
          }
        }
      }
      _mainCarriesGroupKey(ee) {
        return Object.keys(this.props).some((Qe => {
          var je;
          return (null === (je = qY(Qe)) || void 0 === je ? void 0 : je.storageGroup) === ee
        }))
      }
      _groupEntryIsStale(ee, Qe) {
        const je = ar[ee];
        if (!je) return !1;
        const le = Qe[je],
          Me = this.props[je];
        return Bj(le) && Bj(Me) && Me > le
      }
      refreshKey(ee) {
        var Qe;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(ee)) return;
        const je = this._splitStorage ? null === (Qe = qY(ee)) || void 0 === Qe ? void 0 : Qe.storageGroup : void 0,
          le = je ? Kn._parse(this._groupEntryName(je)) : this.bf._parse(this._name);
        if (le && ee in le) this._setProp(ee, le[ee], !1);
        else {
          if (je) {
            const Qe = this.bf._parse(this._name);
            if (Qe && ee in Qe) return void this._setProp(ee, Qe[ee], !1)
          }
          this._deleteProp(ee, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const ee = this._saveDebounceMs();
        ee > 0 ? hj(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), ee)) : this._writeNow()
      }
      flush() {
        hj(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !ee) return;
        ee || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || ir.forEach((ee => this.refreshKey(ee))));
        const Qe = !ee && !this._storageMigrationInProgress;
        Qe || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const je = !!Qe && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && WR.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(je && this._crossTabFeatureFlagHandlers.forEach((ee => ee())));
        const le = this._writeEntry(this.bf, this._name, this.props, rr);
        "written" === le && this._rememberCurrentCookieProperties(this.props), "failed" !== le && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), je && this._crossTabFeatureFlagHandlers.forEach((ee => ee()))
      }
      _writeNowSplit() {
        const {
          main: ee,
          groups: Qe
        } = this._partitionProps(), je = this._writeEntry(this.bf, this._name, ee, rr);
        "written" === je && this._rememberCurrentCookieProperties(ee), "failed" !== je && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), or.forEach((ee => {
          var Qe;
          (null === (Qe = qY(ee)) || void 0 === Qe ? void 0 : Qe.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(ee)
        })));
        for (const Me of LY) {
          var le;
          const ee = Qe[Me];
          if (Sj(ee) && !(null === (le = this._slotState[Me]) || void 0 === le ? void 0 : le.persisted)) {
            or.forEach((ee => {
              var Qe;
              (null === (Qe = qY(ee)) || void 0 === Qe ? void 0 : Qe.storageGroup) === Me && this._pendingCrossTabFeatureFlagChanges.delete(ee)
            }));
            continue
          }
          const je = this._writeEntry(Kn, this._groupEntryName(Me), ee, Me);
          "failed" !== je && or.forEach((ee => {
            const Qe = qY(ee);
            (null == Qe ? void 0 : Qe.storageGroup) !== Me || "written" !== je && Qe.volatile || this._pendingCrossTabFeatureFlagChanges.delete(ee)
          }))
        }
      }
      _partitionProps() {
        const ee = {},
          Qe = {
            flags: {},
            surveys: {}
          };
        return IR(this.props, ((je, le) => {
          var Me;
          const ae = null === (Me = qY(le)) || void 0 === Me ? void 0 : Me.storageGroup;
          ae ? Qe[ae][le] = je : ee[le] = je
        })), {
          main: ee,
          groups: Qe
        }
      }
      _entryFingerprint(ee, Qe) {
        if (Qe === rr) return JSON.stringify(ee) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const je = {};
        return IR(ee, ((ee, Qe) => {
          var le;
          je[Qe] = (null === (le = qY(Qe)) || void 0 === le ? void 0 : le.volatile) ? "__volatile__" : ee
        })), JSON.stringify(je)
      }
      _writeEntry(ee, Qe, je, le) {
        const Me = this._slotWriteState(le);
        if (le !== rr && !Me.Rf && !hj(Me.fingerprint)) return "skipped";
        let ae;
        try {
          if (ae = this._entryFingerprint(je, le), ae === Me.fingerprint) return Me.Rf = !1, "skipped"
        } catch (ee) {
          ae = void 0
        }
        return ee._set(Qe, je, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (Me.Rf = !1, le !== rr && (Me.persisted = !0), hj(ae) || (Me.fingerprint = ae), this._splitStorageEligible && (Me.storageValue = Kn._get(Qe)), "written") : (this._config.debug && WR.warn(`failed to persist storage entry "${Qe}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: ee = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), hj(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.bf._remove(this._name, !1), this.bf._remove(this._name, !0), !ee && this._ownsSplitStorage)
          for (const Qe of LY) Kn._remove(this._groupEntryName(Qe));
        ee ? delete this._slotState[rr] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(ee, Qe, je) {
        if (vj(ee)) {
          this.syncCookieProperties(), hj(Qe) && (Qe = "None"), this._expire_days = hj(je) ? this._default_expiry : je;
          let le = !1;
          if (IR(ee, ((ee, je) => {
              this.props.hasOwnProperty(je) && this.props[je] !== Qe || (this._setProp(je, ee), le = !0)
            })), le) return this.save(), !0
        }
        return !1
      }
      register(ee, Qe) {
        if (vj(ee)) {
          this.syncCookieProperties(), this._expire_days = hj(Qe) ? this._default_expiry : Qe;
          let je = !1;
          if (IR(ee, ((Qe, le) => {
              ee.hasOwnProperty(le) && (this.props[le] !== Qe || vj(Qe) || pj(Qe)) && (this._setProp(le, Qe), je = !0)
            })), je) return this.save(), !0
        }
        return !1
      }
      unregister(ee) {
        this.syncCookieProperties();
        const Qe = "string" == typeof ee ? [ee] : ee;
        let je = !1;
        for (const le of Qe) le in this.props && (this._deleteProp(le), je = !0);
        je && this.save()
      }
      update_campaign_params() {
        const ee = null == DQ ? void 0 : DQ.URL;
        if (ee === this._campaign_params_url) return;
        const Qe = EY(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          je = !Sj(dR(Qe));
        return je && this.register(Qe), this._campaign_params_url = ee, je ? Qe : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const ee = null == DQ ? void 0 : DQ.referrer;
          return ee ? uY(ee) : {}
        }())
      }
      update_referrer_info() {
        var ee;
        this.register_once({
          $referrer: Qr(),
          $referring_domain: (null == DQ ? void 0 : DQ.referrer) && (null === (ee = HY(DQ.referrer)) || void 0 === ee ? void 0 : ee.host) || er
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const ee = jr(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [hQ]: this._storesIdentityInCookie ? {
            r: Yr(ee.r),
            u: ee.u ? Yr(ee.u) : void 0
          } : ee
        }, void 0)
      }
      get_initial_props() {
        const ee = {};
        IR([SQ, vQ], (Qe => {
          const je = this.props[Qe];
          je && IR(je, (function(Qe, je) {
            ee["$initial_" + wj(je)] = Qe
          }))
        }));
        const Qe = this.props[hQ];
        if (Qe) {
          const je = function(ee) {
            const Qe = lr(ee, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              je = {};
            return IR(Qe, (function(ee, Qe) {
              je[`$initial_${wj(Qe)}`] = ee
            })), je
          }(Qe, this._config.disable_capture_url_hashes);
          HR(ee, je)
        }
        return ee
      }
      safe_merge(ee) {
        return IR(this.props, (function(Qe, je) {
          je in ee || (ee[je] = Qe)
        })), ee
      }
      update_config(ee, Qe, je) {
        const le = ee.persistence !== Qe.persistence,
          Me = !((ee, Qe) => {
            if (ee.length !== Qe.length) return !1;
            const je = [...ee].sort(),
              le = [...Qe].sort();
            return je.every(((ee, Qe) => ee === le[Qe]))
          })(ee.cookie_persisted_properties || [], Qe.cookie_persisted_properties || []),
          ae = le || Me,
          Re = ee.cookieWinsOnConflict !== Qe.cookieWinsOnConflict,
          ne = ee.disable_persistence || !!je,
          Ye = !!this._disabled && !ne;
        ne || this._syncCookieProperties(Qe, Ye), this._config = ee, !ne && (le || Me || Re) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(mM(mM({}, ee), {}, {
          cookie_persisted_properties: Qe.cookie_persisted_properties
        }), Ye));
        const re = ae || Re ? this._buildStorage(ee) : this.bf;
        this._truncateExistingPersonInfoForCookie();
        const oe = this._resolveSplitStorage(ee),
          Ke = ae || oe !== this._splitStorage,
          ie = !ne && (Ke || ee.cross_subdomain_cookie !== this._cross_subdomain || ee.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(Ye);
        this._storageMigrationInProgress = Ke;
        try {
          if (this._default_expiry = this._expire_days = ee.cookie_expiration, this.set_disabled(ne), this.set_cross_subdomain(ee.cross_subdomain_cookie), this.set_secure(ee.secure_cookie), Ke) {
            const ee = this.props;
            this.clear(), this.bf = re, this._splitStorage = oe, this.props = ee, this.save()
          } else Re && (this.bf = re, ne || (delete this._slotState[rr], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, ie && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const ee = this.props[hQ];
        if (!this._storesIdentityInCookie || !vj(ee) || "string" != typeof ee.r) return;
        const Qe = Yr(ee.r),
          je = "string" == typeof ee.u ? Yr(ee.u) : ee.u;
        Qe === ee.r && je === ee.u || this._setProp(hQ, mM(mM({}, ee), {}, {
          r: Qe,
          u: je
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
      set_event_timer(ee, Qe) {
        const je = this.props.__timers || {};
        je[ee] = Qe, this._setProp(Ue, je), this.save()
      }
      remove_event_timer(ee) {
        const Qe = this.props.__timers || {},
          je = Qe[ee];
        return hj(je) || (delete Qe[ee], this._setProp(Ue, Qe), this.save()), je
      }
      get_property(ee) {
        return this.props[ee]
      }
      set_property(ee, Qe) {
        this._setProp(ee, Qe), this.save()
      }
      _setProp(ee, Qe) {
        let je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var le;
        const Me = this.props[ee];
        this.props[ee] = Qe, je && ("distinct_id" !== ee && "$user_state" !== ee || Me === Qe || (this._localIdentityChangePending = !0), Ar(ee) && !wr(Me, Qe) && this._metaIdentifierChangePending.add(ee), this._markPendingCrossTabFeatureFlagChanges(ee, Me, Qe), (null === (le = qY(ee)) || void 0 === le ? void 0 : le.volatile) || this._markGroupDirty(ee))
      }
      _deleteProp(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[ee], Qe && (Kr(ee) && this._setCrossTabFeatureFlagChangesPending(ee, !0), Ar(ee) && this._metaIdentifierChangePending.add(ee), this._markGroupDirty(ee))
      }
      _markGroupDirty(ee) {
        var Qe;
        const je = null === (Qe = qY(ee)) || void 0 === Qe ? void 0 : Qe.storageGroup;
        je && (this._slotWriteState(je).Rf = !0)
      }
      _slotWriteState(ee) {
        return this._slotState[ee] || (this._slotState[ee] = {})
      }
    };
    const mr = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      pr = "events",
      cr = "cancelEvents",
      vr = "popover",
      Sr = "api",
      hr = "widget",
      Gr = "survey shown",
      Fr = "survey dismissed",
      gr = "survey sent",
      tr = "$survey_id",
      Br = "$survey_iteration",
      zr = "$survey_last_seen_date",
      Lr = "popover",
      Tr = "inline";

    function Ur(ee) {
      let Qe = !0;
      return {
        dispose() {
          if (Qe) {
            Qe = !1;
            const je = ee();
            je && cj(je.then) && je.then(void 0, (() => {}))
          }
        }
      }
    }
    const qr = "product tour shown",
      Jr = "$product_tour_last_seen_date",
      Wr = "$product_tour_type",
      Cr = CR("[RateLimiter]");
    var yr = class {
      constructor(ee) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = ee => {
          const Qe = ee.text;
          if (Qe && Qe.length) try {
            (JSON.parse(Qe).quota_limited || []).forEach((ee => {
              Cr.info(`${ee||"events"} is quota limited.`), this.serverLimits[ee] = (new Date).getTime() + 6e4
            }))
          } catch (ee) {
            return void Cr.warn(`could not rate limit - continuing. Error: "${null==ee?void 0:ee.message}"`, {
              text: Qe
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
        var Qe, je, le;
        const {
          captureEventsBurstLimit: Me,
          captureEventsPerSecond: ae
        } = this, Re = (new Date).getTime(), ne = null !== (Qe = null === (je = this.instance.persistence) || void 0 === je ? void 0 : je.get_property("$capture_rate_limit")) && void 0 !== Qe ? Qe : {
          tokens: Me,
          last: Re
        };
        ne.tokens += (Re - ne.last) / 1e3 * ae, ne.last = Re, ne.tokens > Me && (ne.tokens = Me);
        const Ye = 1 > ne.tokens;
        if (Ye || ee || (ne.tokens = Math.max(0, ne.tokens - 1)), Ye && !ee) {
          const ee = (Bj(ne.dropped) ? ne.dropped : 0) + 1;
          ne.dropped = ee, !this.lastEventRateLimited && this._captureWarning(ee) && (ne.dropped = 0)
        }
        return this.lastEventRateLimited = Ye, null === (le = this.instance.persistence) || void 0 === le || le.set_property("$capture_rate_limit", ne), {
          isRateLimited: Ye,
          remainingTokens: ne.tokens
        }
      }
      _isPropertyAllowed(ee) {
        const Qe = this.instance.config.property_denylist;
        return !pj(Qe) || !Qe.includes(ee)
      }
      _triggeringPage() {
        var ee;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == ej ? void 0 : ej.pathname)) return `${null!==(ee=ej.origin)&&void 0!==ee?ee:""}${ej.pathname}`
      }
      _captureWarning(ee) {
        var Qe, je;
        const {
          captureEventsBurstLimit: le,
          captureEventsPerSecond: Me
        } = this, ae = this._triggeringPage(), Re = this._isPropertyAllowed("$session_id") ? null === (Qe = (je = this.instance).get_session_id) || void 0 === Qe ? void 0 : Qe.call(je) : void 0, ne = [`${ee} event(s) dropped since the last warning`, ae ? `triggered on ${ae}` : void 0, Re ? `session ${Re}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${ne}. Config is set to ${Me} events per second and ${le} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(ee) {
        const Qe = this.serverLimits[ee || "events"] || !1;
        return !1 !== Qe && (new Date).getTime() < Qe
      }
    };
    const Ir = CR("[RemoteConfig]");
    var Hr = class {
      constructor(ee) {
        this._instance = ee
      }
      get remoteConfig() {
        var ee;
        return null === (ee = nj._POSTHOG_REMOTE_CONFIG) || void 0 === ee || null === (ee = ee[this._instance.config.token]) || void 0 === ee ? void 0 : ee.config
      }
      _loadRemoteConfigJs(ee) {
        var Qe, je, le;
        (null === (Qe = nj.__PosthogExtensions__) || void 0 === Qe ? void 0 : Qe.loadExternalDependency) ? null === (je = nj.__PosthogExtensions__) || void 0 === je || null === (le = je.loadExternalDependency) || void 0 === le || le.call(je, this._instance, "remote-config", (() => ee(this.remoteConfig))): ee()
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
          if (this.remoteConfig) return Ir.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void Ir.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((ee => {
            if (!ee) return Ir.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((ee => {
              this._onRemoteConfig(ee.json, ee)
            }));
            this._onRemoteConfig(ee)
          }))
        } catch (le) {
          Ir.error("Error loading remote config", le), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(ee, Qe) {
        !ee && Qe && (0 === Qe.statusCode ? Qe.error || Ir.warn("Failed to fetch remote config from PostHog.") : Ir.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(ee ? {
            ok: !0,
            config: ee
          } : {
            ok: !1
          })
        } catch (ee) {
          Ir.error("Error applying remote config", ee)
        }
        if (!1 !== (null == ee ? void 0 : ee.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var je;
          null === (je = this._instance.featureFlags) || void 0 === je || je.ensureFlagsLoaded()
        } catch (ee) {
          Ir.error("Error loading feature flags", ee)
        }
      }
    };
    var sr = Uint8Array,
      br = Uint16Array,
      dr = Uint32Array,
      kr = new sr([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      Or = new sr([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      Xr = new sr([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      xr = function(ee, Qe) {
        for (var je = new br(31), le = 0; 31 > le; ++le) je[le] = Qe += 1 << ee[le - 1];
        var Me = new dr(je[30]);
        for (le = 1; 30 > le; ++le)
          for (var ae = je[le]; je[le + 1] > ae; ++ae) Me[ae] = ae - je[le] << 5 | le;
        return [je, Me]
      },
      Er = xr(kr, 2),
      Vr = Er[1];
    Er[0][28] = 258, Vr[258] = 28;
    for (var ur = xr(Or, 0)[1], Zr = new br(32768), Dr = 0; 32768 > Dr; ++Dr) {
      var eo = (43690 & Dr) >>> 1 | (21845 & Dr) << 1;
      Zr[Dr] = ((65280 & (eo = (61680 & (eo = (52428 & eo) >>> 2 | (13107 & eo) << 2)) >>> 4 | (3855 & eo) << 4)) >>> 8 | (255 & eo) << 8) >>> 1
    }
    var Qo = function(ee, Qe, je) {
        for (var le = ee.length, Me = 0, ae = new br(Qe); le > Me; ++Me) ++ae[ee[Me] - 1];
        var Re, ne = new br(Qe);
        for (Me = 0; Qe > Me; ++Me) ne[Me] = ne[Me - 1] + ae[Me - 1] << 1;
        if (je) {
          Re = new br(1 << Qe);
          var Ye = 15 - Qe;
          for (Me = 0; le > Me; ++Me)
            if (ee[Me])
              for (var re = Me << 4 | ee[Me], oe = Qe - ee[Me], Ke = ne[ee[Me] - 1]++ << oe, ie = Ke | (1 << oe) - 1; ie >= Ke; ++Ke) Re[Zr[Ke] >>> Ye] = re
        } else
          for (Re = new br(le), Me = 0; le > Me; ++Me) Re[Me] = Zr[ne[ee[Me] - 1]++] >>> 15 - ee[Me];
        return Re
      },
      jo = new sr(288);
    for (Dr = 0; 144 > Dr; ++Dr) jo[Dr] = 8;
    for (Dr = 144; 256 > Dr; ++Dr) jo[Dr] = 9;
    for (Dr = 256; 280 > Dr; ++Dr) jo[Dr] = 7;
    for (Dr = 280; 288 > Dr; ++Dr) jo[Dr] = 8;
    var Mo = new sr(32);
    for (Dr = 0; 32 > Dr; ++Dr) Mo[Dr] = 5;
    var ao = Qo(jo, 9, 0),
      Ro = Qo(Mo, 5, 0),
      no = function(ee) {
        return (ee / 8 | 0) + (7 & ee && 1)
      },
      Yo = function(ee, Qe, je) {
        (null == Qe || 0 > Qe) && (Qe = 0), (null == je || je > ee.length) && (je = ee.length);
        var le = new(ee instanceof br ? br : ee instanceof dr ? dr : sr)(je - Qe);
        return le.set(ee.subarray(Qe, je)), le
      },
      ro = function(ee, Qe, je) {
        var le = Qe / 8 | 0;
        ee[le] |= je <<= 7 & Qe, ee[le + 1] |= je >>> 8
      },
      oo = function(ee, Qe, je) {
        var le = Qe / 8 | 0;
        ee[le] |= je <<= 7 & Qe, ee[le + 1] |= je >>> 8, ee[le + 2] |= je >>> 16
      },
      Ko = function(ee, Qe) {
        for (var je = [], le = 0; ee.length > le; ++le) ee[le] && je.push({
          s: le,
          f: ee[le]
        });
        var Me = je.length,
          ae = je.slice();
        if (!Me) return [new sr(0), 0];
        if (1 == Me) {
          var Re = new sr(je[0].s + 1);
          return Re[je[0].s] = 1, [Re, 1]
        }
        je.sort((function(ee, Qe) {
          return ee.f - Qe.f
        })), je.push({
          s: -1,
          f: 25001
        });
        var ne = je[0],
          Ye = je[1],
          re = 0,
          oe = 1,
          Ke = 2;
        for (je[0] = {
            s: -1,
            f: ne.f + Ye.f,
            l: ne,
            r: Ye
          }; oe != Me - 1;) ne = je[je[Ke].f > je[re].f ? re++ : Ke++], Ye = je[re != oe && je[Ke].f > je[re].f ? re++ : Ke++], je[oe++] = {
          s: -1,
          f: ne.f + Ye.f,
          l: ne,
          r: Ye
        };
        var ie = ae[0].s;
        for (le = 1; Me > le; ++le) ae[le].s > ie && (ie = ae[le].s);
        var Ae = new br(ie + 1),
          we = io(je[oe - 1], Ae, 0);
        if (we > Qe) {
          le = 0;
          var fe = 0,
            Ne = we - Qe,
            Pe = 1 << Ne;
          for (ae.sort((function(ee, Qe) {
              return Ae[Qe.s] - Ae[ee.s] || ee.f - Qe.f
            })); Me > le; ++le) {
            var me = ae[le].s;
            if (Qe >= Ae[me]) break;
            fe += Pe - (1 << we - Ae[me]), Ae[me] = Qe
          }
          for (fe >>>= Ne; fe > 0;) {
            var pe = ae[le].s;
            Qe > Ae[pe] ? fe -= 1 << Qe - Ae[pe]++ - 1 : ++le
          }
          for (; le >= 0 && fe; --le) {
            var ce = ae[le].s;
            Ae[ce] == Qe && (--Ae[ce], ++fe)
          }
          we = Qe
        }
        return [new sr(Ae), we]
      },
      io = function(ee, Qe, je) {
        return -1 == ee.s ? Math.max(io(ee.l, Qe, je + 1), io(ee.r, Qe, je + 1)) : Qe[ee.s] = je
      },
      Ao = function(ee) {
        for (var Qe = ee.length; Qe && !ee[--Qe];);
        for (var je = new br(++Qe), le = 0, Me = ee[0], ae = 1, Re = function(ee) {
            je[le++] = ee
          }, ne = 1; Qe >= ne; ++ne)
          if (ee[ne] == Me && ne != Qe) ++ae;
          else {
            if (!Me && ae > 2) {
              for (; ae > 138; ae -= 138) Re(32754);
              ae > 2 && (Re(ae > 10 ? ae - 11 << 5 | 28690 : ae - 3 << 5 | 12305), ae = 0)
            } else if (ae > 3) {
              for (Re(Me), --ae; ae > 6; ae -= 6) Re(8304);
              ae > 2 && (Re(ae - 3 << 5 | 8208), ae = 0)
            }
            for (; ae--;) Re(Me);
            ae = 1, Me = ee[ne]
          } return [je.subarray(0, le), Qe]
      },
      wo = function(ee, Qe) {
        for (var je = 0, le = 0; Qe.length > le; ++le) je += ee[le] * Qe[le];
        return je
      },
      fo = function(ee, Qe, je) {
        var le = je.length,
          Me = no(Qe + 2);
        ee[Me] = 255 & le, ee[Me + 1] = le >>> 8, ee[Me + 2] = 255 ^ ee[Me], ee[Me + 3] = 255 ^ ee[Me + 1];
        for (var ae = 0; le > ae; ++ae) ee[Me + ae + 4] = je[ae];
        return 8 * (Me + 4 + le)
      },
      No = function(ee, Qe, je, le, Me, ae, Re, ne, Ye, re, oe) {
        ro(Qe, oe++, je), ++Me[256];
        for (var Ke = Ko(Me, 15), ie = Ke[0], Ae = Ke[1], we = Ko(ae, 15), fe = we[0], Ne = we[1], Pe = Ao(ie), me = Pe[0], pe = Pe[1], ce = Ao(fe), ve = ce[0], Se = ce[1], he = new br(19), Ge = 0; me.length > Ge; ++Ge) he[31 & me[Ge]]++;
        for (Ge = 0; ve.length > Ge; ++Ge) he[31 & ve[Ge]]++;
        for (var Fe = Ko(he, 7), ge = Fe[0], te = Fe[1], Be = 19; Be > 4 && !ge[Xr[Be - 1]]; --Be);
        var ze, Le, Te, Ue, qe = re + 5 << 3,
          Je = wo(Me, jo) + wo(ae, Mo) + Re,
          We = wo(Me, ie) + wo(ae, fe) + Re + 14 + 3 * Be + wo(he, ge) + (2 * he[16] + 3 * he[17] + 7 * he[18]);
        if (Je >= qe && We >= qe) return fo(Qe, oe, ee.subarray(Ye, Ye + re));
        if (ro(Qe, oe, 1 + (Je > We)), oe += 2, Je > We) {
          ze = Qo(ie, Ae, 0), Le = ie, Te = Qo(fe, Ne, 0), Ue = fe;
          var Ce = Qo(ge, te, 0);
          for (ro(Qe, oe, pe - 257), ro(Qe, oe + 5, Se - 1), ro(Qe, oe + 10, Be - 4), oe += 14, Ge = 0; Be > Ge; ++Ge) ro(Qe, oe + 3 * Ge, ge[Xr[Ge]]);
          oe += 3 * Be;
          for (var ye = [me, ve], Ie = 0; 2 > Ie; ++Ie) {
            var He = ye[Ie];
            for (Ge = 0; He.length > Ge; ++Ge) ro(Qe, oe, Ce[se = 31 & He[Ge]]), oe += ge[se], se > 15 && (ro(Qe, oe, He[Ge] >>> 5 & 127), oe += He[Ge] >>> 12)
          }
        } else ze = ao, Le = jo, Te = Ro, Ue = Mo;
        for (Ge = 0; ne > Ge; ++Ge)
          if (le[Ge] > 255) {
            var se;
            oo(Qe, oe, ze[257 + (se = le[Ge] >>> 18 & 31)]), oe += Le[se + 257], se > 7 && (ro(Qe, oe, le[Ge] >>> 23 & 31), oe += kr[se]);
            var be = 31 & le[Ge];
            oo(Qe, oe, Te[be]), oe += Ue[be], be > 3 && (oo(Qe, oe, le[Ge] >>> 5 & 8191), oe += Or[be])
          } else oo(Qe, oe, ze[le[Ge]]), oe += Le[le[Ge]];
        return oo(Qe, oe, ze[256]), oe + Le[256]
      },
      Po = new dr([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      mo = (new sr(0), function() {
        for (var ee = new dr(256), Qe = 0; 256 > Qe; ++Qe) {
          for (var je = Qe, le = 9; --le;) je = (1 & je && 3988292384) ^ je >>> 1;
          ee[Qe] = je
        }
        return ee
      }()),
      po = function(ee, Qe, je) {
        for (; je; ++Qe) ee[Qe] = je, je >>>= 8
      };
    const co = !!jj || !!Qj,
      vo = new WeakMap,
      So = "text/plain";
    let ho = 0,
      Go = !1;
    const Fo = (ee, Qe) => {
        const [je, le] = ee.split("#"), [Me, ae] = je.split("?");
        if (!ae) return ee;
        const Re = ae.split("&").filter((ee => ee.split("=")[0] !== Qe)).join("&");
        return `${Me}${Re?`?${Re}`:""}${le?`#${le}`:""}`
      },
      go = function(ee, Qe) {
        let je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var le;
        const [Me, ae] = ee.split("?"), Re = mM({}, Qe), ne = null !== (le = null == ae ? void 0 : ae.split("&").map((ee => {
          var Qe;
          const [le, Me] = ee.split("="), ae = je && null !== (Qe = Re[le]) && void 0 !== Qe ? Qe : Me;
          return delete Re[le], `${le}=${ae}`
        }))) && void 0 !== le ? le : [], Ye = function(ee) {
          let Qe, je, le = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const Me = [];
          return IR(ee, (function(ee, le) {
            hj(ee) || hj(le) || "undefined" === le || (Qe = encodeURIComponent((ee => ee instanceof File)(ee) ? ee.name : ee.toString()), je = encodeURIComponent(le), Me[Me.length] = je + "=" + Qe)
          })), Me.join(le)
        }(Re);
        return Ye && ne.push(Ye), ne.length > 0 ? `${Me}?${ne.join("&")}` : Me
      },
      to = ee => {
        if (ee._encodedBody) return ee._encodedBody;
        const {
          data: Qe,
          compression: je
        } = ee;
        if (!Qe) return;
        if (je === mr.GZipJS) {
          const ee = function(ee, Qe) {
            void 0 === Qe && (Qe = {});
            var je = function() {
                var ee = 4294967295;
                return {
                  p(Qe) {
                    for (var je = ee, le = 0; Qe.length > le; ++le) je = mo[255 & je ^ Qe[le]] ^ je >>> 8;
                    ee = je
                  },
                  d: () => 4294967295 ^ ee
                }
              }(),
              le = ee.length;
            je.p(ee);
            var Me, ae, Re, ne, Ye = (ne = 10 + ((Me = Qe).filename && Me.filename.length + 1 || 0), function(ee, Qe, je, le, Me, ae) {
                var Re = ee.length,
                  ne = new sr(le + Re + 5 * (1 + Math.floor(Re / 7e3)) + 8),
                  Ye = ne.subarray(le, ne.length - 8),
                  re = 0;
                if (!Qe || 8 > Re)
                  for (var oe = 0; Re >= oe; oe += 65535) {
                    var Ke = oe + 65535;
                    Re > Ke ? re = fo(Ye, re, ee.subarray(oe, Ke)) : (Ye[oe] = ae, re = fo(Ye, re, ee.subarray(oe, Re)))
                  } else {
                    for (var ie = Po[Qe - 1], Ae = ie >>> 13, we = 8191 & ie, fe = (1 << je) - 1, Ne = new br(32768), Pe = new br(fe + 1), me = Math.ceil(je / 3), pe = 2 * me, ce = function(Qe) {
                        return (ee[Qe] ^ ee[Qe + 1] << me ^ ee[Qe + 2] << pe) & fe
                      }, ve = new dr(25e3), Se = new br(288), he = new br(32), Ge = 0, Fe = 0, ge = (oe = 0, 0), te = 0, Be = 0; Re > oe; ++oe) {
                      var ze = ce(oe),
                        Le = 32767 & oe,
                        Te = Pe[ze];
                      if (Ne[Le] = Te, Pe[ze] = Le, oe >= te) {
                        var Ue = Re - oe;
                        if ((Ge > 7e3 || ge > 24576) && Ue > 423) {
                          re = No(ee, Ye, 0, ve, Se, he, Fe, ge, Be, oe - Be, re), ge = Ge = Fe = 0, Be = oe;
                          for (var qe = 0; 286 > qe; ++qe) Se[qe] = 0;
                          for (qe = 0; 30 > qe; ++qe) he[qe] = 0
                        }
                        var Je = 2,
                          We = 0,
                          Ce = we,
                          ye = Le - Te & 32767;
                        if (Ue > 2 && ze == ce(oe - ye))
                          for (var Ie = Math.min(Ae, Ue) - 1, He = Math.min(32767, oe), se = Math.min(258, Ue); He >= ye && --Ce && Le != Te;) {
                            if (ee[oe + Je] == ee[oe + Je - ye]) {
                              for (var be = 0; se > be && ee[oe + be] == ee[oe + be - ye]; ++be);
                              if (be > Je) {
                                if (Je = be, We = ye, be > Ie) break;
                                var de = Math.min(ye, be - 2),
                                  ke = 0;
                                for (qe = 0; de > qe; ++qe) {
                                  var Oe = oe - ye + qe + 32768 & 32767,
                                    Xe = Oe - Ne[Oe] + 32768 & 32767;
                                  Xe > ke && (ke = Xe, Te = Oe)
                                }
                              }
                            }
                            ye += (Le = Te) - (Te = Ne[Le]) + 32768 & 32767
                          }
                        if (We) {
                          ve[ge++] = 268435456 | Vr[Je] << 18 | ur[We];
                          var xe = 31 & Vr[Je],
                            Ee = 31 & ur[We];
                          Fe += kr[xe] + Or[Ee], ++Se[257 + xe], ++he[Ee], te = oe + Je, ++Ge
                        } else ve[ge++] = ee[oe], ++Se[ee[oe]]
                      }
                    }
                    re = No(ee, Ye, ae, ve, Se, he, Fe, ge, Be, oe - Be, re)
                  }
                return Yo(ne, 0, le + no(re) + 8)
              }(ae = ee, null == (Re = Qe).level ? 6 : Re.level, null == Re.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(ae.length)))) : 12 + Re.mem, ne, 0, !0)),
              re = Ye.length;
            return function(ee, Qe) {
              var je = Qe.filename;
              if (ee[0] = 31, ee[1] = 139, ee[2] = 8, ee[8] = 2 > Qe.level ? 4 : 9 == Qe.level ? 2 : 0, ee[9] = 3, 0 != Qe.mtime && po(ee, 4, Math.floor(new Date(Qe.mtime || Date.now()) / 1e3)), je) {
                ee[3] = 8;
                for (var le = 0; je.length >= le; ++le) ee[le + 10] = je.charCodeAt(le)
              }
            }(Ye, Qe), po(Ye, re - 8, je.d()), po(Ye, re - 4, le), Ye
          }(function(ee) {
            var Qe = ee.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(ee);
            for (var je = new sr(ee.length + (ee.length >>> 1)), le = 0, Me = function(ee) {
                je[le++] = ee
              }, ae = 0; Qe > ae; ++ae) {
              if (le + 5 > je.length) {
                var Re = new sr(le + 8 + (Qe - ae << 1));
                Re.set(je), je = Re
              }
              var ne = ee.charCodeAt(ae);
              128 > ne ? Me(ne) : 2048 > ne ? (Me(192 | ne >>> 6), Me(128 | 63 & ne)) : ne > 55295 && 57344 > ne ? (Me(240 | (ne = 65536 + (1047552 & ne) | 1023 & ee.charCodeAt(++ae)) >>> 18), Me(128 | ne >>> 12 & 63), Me(128 | ne >>> 6 & 63), Me(128 | 63 & ne)) : (Me(224 | ne >>> 12), Me(128 | ne >>> 6 & 63), Me(128 | 63 & ne))
            }
            return Yo(je, 0, le)
          }(IY(Qe)), {
            mtime: 0
          });
          return {
            contentType: So,
            body: ee.buffer.slice(ee.byteOffset, ee.byteOffset + ee.byteLength),
            estimatedSize: ee.byteLength
          }
        }
        if (je === mr.Base64) {
          const ee = function(ee) {
              return ee ? btoa(encodeURIComponent(ee).replace(/%([0-9A-F]{2})/g, ((ee, Qe) => String.fromCharCode(parseInt(Qe, 16))))) : ee
            }(IY(Qe)),
            je = (ee => "data=" + encodeURIComponent("string" == typeof ee ? ee : IY(ee)))(ee);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: je,
            estimatedSize: new Blob([je]).size
          }
        }
        const le = IY(Qe);
        return {
          contentType: "application/json",
          body: le,
          estimatedSize: new Blob([le]).size
        }
      },
      Bo = ee => {
        const Qe = () => "sendBeacon" === ee.transport ? {
          url: go(ee.url, {
            compression: mr.Base64
          }),
          encodedBody: to(mM(mM({}, ee), {}, {
            compression: mr.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: Fo(ee.url, "compression"),
          encodedBody: to(mM(mM({}, ee), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let je;
        try {
          je = to(ee)
        } catch (je) {
          if (ma(ee.compression, sY(ee.url, "compression"))) return WR.error("Failed to gzip request body, sending uncompressed payload", je), Qe();
          throw je
        }
        return je && ma(ee.compression, sY(ee.url, "compression")) && !((le = je.body) instanceof ArrayBuffer ? Pa(new Uint8Array(le)) : ArrayBuffer.isView(le) && Pa(new Uint8Array(le.buffer, le.byteOffset, le.byteLength))) ? (Go = !0, Qe()) : {
          url: ee.url,
          encodedBody: je
        };
        var le
      },
      zo = ee => {
        try {
          return Bo(ee)
        } catch (ae) {
          var Qe;
          return WR.error(ae), void(null === (Qe = ee.callback) || void 0 === Qe || Qe.call(ee, {
            statusCode: 0,
            error: ae
          }))
        }
      },
      Lo = function() {
        var ee = dj((function*(ee) {
          const Qe = yield function(ee) {
            return Ga.apply(this, arguments)
          }(IY(ee.data), ae.DEBUG, {
            rethrow: !0
          });
          if (!Qe) return ee;
          const je = yield Qe.arrayBuffer();
          return mM(mM({}, ee), {}, {
            _encodedBody: {
              contentType: So,
              body: je,
              estimatedSize: je.byteLength
            }
          })
        }));
        return function(Qe) {
          return ee.apply(this, arguments)
        }
      }(),
      To = /Failed to fetch|NetworkError|Load failed/i,
      Uo = ee => "TypeError" === (null == ee ? void 0 : ee.name) && To.test((null == ee ? void 0 : ee.message) || ""),
      qo = ee => {
        try {
          const Qe = function(ee) {
            let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof ee || !ee) return;
            const je = ee.trim(),
              le = /^\d+\s*,/.test(je) ? je.slice(0, je.indexOf(",")).trim() : je;
            if (/^\d+$/.test(le)) {
              const ee = 1e3 * Math.min(Number(le), 300);
              return ee > 0 ? ee : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(le)) return;
            const Me = /^\w{3} \w{3} /.test(le) ? le + " GMT" : le,
              ae = Date.parse(Me) - Qe;
            return Number.isFinite(ae) && ae > 0 ? Math.min(ae, aM) : void 0
          }(ee());
          return hj(Qe) ? void 0 : Math.min(Qe, 3e4)
        } catch (ee) {
          return
        }
      },
      Jo = ee => {
        const Qe = zo(ee);
        if (!Qe) return;
        const je = new jj;
        vo.set(je, !0);
        const {
          url: le,
          encodedBody: Me
        } = Qe;
        je.open(ee.method || "GET", le, !0);
        const {
          contentType: ae,
          body: Re
        } = null != Me ? Me : {};
        IR(ee.headers, (function(ee, Qe) {
          je.setRequestHeader(Qe, ee)
        })), ae && je.setRequestHeader("Content-Type", ae), ee.timeout && (je.timeout = ee.timeout), je.onreadystatechange = () => {
          if (4 === je.readyState) {
            var Qe;
            const le = {
              statusCode: je.status,
              text: je.responseText
            };
            if (200 === je.status) try {
              le.json = JSON.parse(je.responseText)
            } catch (ee) {}
            null === (Qe = ee.callback) || void 0 === Qe || Qe.call(ee, le, qo((() => je.getResponseHeader("Retry-After"))))
          }
        }, je.send(Re)
      },
      Wo = ee => {
        const Qe = zo(ee);
        if (!Qe) return;
        const {
          url: je,
          encodedBody: le
        } = Qe, {
          contentType: Me,
          body: ae,
          estimatedSize: Re
        } = null != le ? le : {}, ne = new Headers;
        IR(ee.headers, (function(ee, Qe) {
          ne.append(Qe, ee)
        })), Me && ne.append("Content-Type", Me);
        let Ye = null,
          re = !1;
        if (lj) {
          const Qe = new lj;
          Ye = {
            signal: Qe.signal,
            timeout: setTimeout((() => {
              re = !0;
              try {
                Qe.abort(rM("AbortError", "PostHog request timed out" + ((je = ee.timeout) ? ` after ${je}ms` : "")))
              } catch (ee) {
                Ke(ee)
              }
              var je
            }), ee.timeout)
          }
        }
        let oe = !1;
        const Ke = Qe => {
          var je;
          oe || (oe = !0, re && "AbortError" === (null == Qe ? void 0 : Qe.name) || Uo(Qe) ? WR.warn(Qe) : WR.error(Qe), null === (je = ee.callback) || void 0 === je || je.call(ee, {
            statusCode: 0,
            error: Qe
          }))
        };
        let ie = 0;
        const Ae = () => {
          ho -= ie, ie = 0, Ye && clearTimeout(Ye.timeout)
        };
        try {
          const Qe = mM({
              method: (null == ee ? void 0 : ee.method) || "GET",
              headers: ne,
              referrerPolicy: "strict-origin",
              body: ae,
              signal: null == Ye ? void 0 : Ye.signal
            }, ee.fetchOptions),
            le = null != Re ? Re : hj(ae) ? 0 : void 0;
          Qe.keepalive = "POST" === Qe.method && !ee._keepaliveDisabled && !1 !== Qe.keepalive && Qe.body === ae && !hj(le) && le >= 0 && 52428.8 > ho + le, Qe.keepalive && (ie = le, ho += ie), Qj(je, Qe).then((Qe => Qe.text().then((je => {
            var le;
            if (oe) return;
            const Me = {
              statusCode: Qe.status,
              text: je
            };
            if (200 === Qe.status) try {
              Me.json = JSON.parse(je)
            } catch (ee) {
              WR.error(ee)
            }
            oe = !0, Ae(), null === (le = ee.callback) || void 0 === le || le.call(ee, Me, qo((() => Qe.headers.get("Retry-After"))))
          })))).catch((ee => {
            Ae(), Ke(ee)
          })).finally(Ae)
        } catch (ee) {
          Ae(), Ke(ee)
        }
      },
      Co = ee => {
        try {
          var Qe;
          const {
            url: je,
            encodedBody: le
          } = Bo(ee), {
            contentType: Me,
            body: ae,
            estimatedSize: Re
          } = null != le ? le : {};
          if (!ae) return;
          const ne = ae instanceof Blob ? ae : new Blob([ae], {
            type: Me
          });
          if (ZQ.sendBeacon(je, ne)) return;
          const Ye = pj(ee.data) ? ee.data : null === (Qe = ee.data) || void 0 === Qe ? void 0 : Qe.batch;
          if (pj(Ye) && Ye.length > 1 && (null != Re ? Re : 0) > 16384) {
            const Qe = Math.ceil(Ye.length / 2),
              je = Qe => pj(ee.data) ? Qe : mM(mM({}, ee.data), {}, {
                batch: Qe
              });
            return Co(mM(mM({}, ee), {}, {
              data: je(Ye.slice(0, Qe))
            })), void Co(mM(mM({}, ee), {}, {
              data: je(Ye.slice(Qe))
            }))
          }
          WR.warn(`Beacon of ~${null!=Re?Re:0} bytes was rejected by the browser, falling back to ${Qj?"fetch":"XHR"}`), Qj ? Wo(mM(mM({}, ee), {}, {
            _keepaliveDisabled: !0
          })) : Jo(ee)
        } catch (ee) {
          WR.warn("Beacon send failed", ee)
        }
      },
      yo = (ee, Qe, je, le) => {
        const Me = "query" === le ? "POST" === Qe ? "sent_at" : "_" : void 0;
        return go(je === mr.GZipJS ? Fo(ee, "compression") : ee, mM(mM({}, Me ? {
          [Me]: Date.now().toString()
        } : {}), je === mr.GZipJS ? {} : {
          compression: je
        }))
      },
      Io = (() => {
        const ee = [];
        return Qj && ee.push({
          transport: "fetch",
          method: Wo
        }), jj && ee.push({
          transport: "XHR",
          method: Jo
        }), (null == ZQ ? void 0 : ZQ.sendBeacon) && ee.push({
          transport: "sendBeacon",
          method: Co
        }), ee
      })();
    let Ho = !co && -1 === (null == aj ? void 0 : aj.indexOf("MSIE")) && -1 === (null == aj ? void 0 : aj.indexOf("Mozilla"));

    function so(ee, Qe, je) {
      var le, Me, ae;
      je && (Qe = mM(mM({}, Qe), {}, {
        callback: ee => je(ee)
      })), ee.__loaded ? Ho ? ee.__request_queue.push(Qe) : ee.rateLimiter.isServerRateLimited(Qe.batchKey) ? Qe.fireCallbackOnDrop && (null === (Me = Qe.callback) || void 0 === Me || Me.call(Qe, {
        statusCode: 429
      })) : (Qe.transport = Qe.transport || ee.config.api_transport, Qe.headers = mM(mM({}, ee.config.request_headers), Qe.headers), Qe.compression = "best-available" === Qe.compression ? null !== (le = ee.compression) && void 0 !== le ? le : Qe.compressionFallback : Qe.compression, (hj(ee.config.disable_beacon) ? ee.config.__preview_disable_beacon : ee.config.disable_beacon) && (Qe.disableTransport = ["sendBeacon"]), Qe.fetchOptions = Qe.fetchOptions || ee.config.fetch_options, ((ee, Qe) => {
        var je, le, Me;
        const ae = mM(mM({}, ee), {}, {
          callback: null != Qe ? Qe : Qe => {
            var je;
            return null === (je = ee.callback) || void 0 === je ? void 0 : je.call(ee, Qe)
          }
        });
        ae.timeout = ae.timeout || 6e4;
        const Re = null !== (je = ae.transport) && void 0 !== je ? je : "fetch";
        "sendBeacon" === Re && hj(ae.compression) && ae.data && (ae.compression = mr.Base64), "POST" === ae.method && ae.data && ("capture-body" === ae.timestampMode ? ae.data = (ee => {
          var Qe, je;
          const le = (pj(ee) ? ee : [ee]).map((ee => mM(mM({}, ee), ee.timestamp instanceof Date && !isNaN(ee.timestamp.getTime()) ? {
              timestamp: ee.timestamp.toISOString()
            } : {}))),
            Me = le[0];
          return {
            api_key: null !== (Qe = null == Me || null === (je = Me.properties) || void 0 === je ? void 0 : je.token) && void 0 !== Qe ? Qe : null == Me ? void 0 : Me.token,
            batch: le,
            sent_at: (new Date).toISOString()
          }
        })(ae.data) : "body" === ae.timestampMode && (ae.data = function(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return pj(ee) ? ee.map((ee => mM(mM({}, ee), {}, {
            sent_at: Qe
          }))) : mM(mM({}, ee), {}, {
            sent_at: Qe
          })
        }(ae.data))), ae.url = yo(ae.url, ae.method, ae.compression, ae.timestampMode);
        const ne = Io.filter((ee => !ae.disableTransport || !ee.transport || !ae.disableTransport.includes(ee.transport))),
          Ye = null !== (le = null === (Me = function(ee, Qe) {
            for (let je = 0; ee.length > je; je++)
              if (Qe(ee[je])) return ee[je]
          }(ne, (ee => ee.transport === Re))) || void 0 === Me ? void 0 : Me.method) && void 0 !== le ? le : ne[0].method;
        if (!Ye) throw new Error("No available transport method");
        const re = ee => {
          try {
            Ye(ee)
          } catch (ee) {
            var Qe;
            Uo(ee) ? WR.warn(ee) : WR.error(ee), null === (Qe = ae.callback) || void 0 === Qe || Qe.call(ae, {
              statusCode: 0,
              error: ee
            })
          }
        };
        "sendBeacon" !== Re && !ae.preferSyncCompression && ae.data && ae.compression === mr.GZipJS && Mj && "undefined" != typeof Promise && !Go ? Lo(ae).then((ee => {
          re(ee)
        })).catch((Qe => {
          if (pa(Qe)) return Go = !0, void re(mM(mM({}, ae), {}, {
            compression: void 0,
            url: yo(ee.url, ee.method, void 0, ee.timestampMode)
          }));
          (ee => {
            if (!ee || "object" != typeof ee) return !1;
            const Qe = "name" in ee ? String(ee.name) : "";
            return pa(ee) || Qe === Na
          })(Qe) && (Go = !0), re(ae)
        })) : re(ae)
      })(Qe, ((le, Me) => {
        var ae, Re, ne;
        ee.rateLimiter.checkForLimiting(le), 400 > le.statusCode || null === (ae = (Re = ee.config).on_request_error) || void 0 === ae || ae.call(Re, le), je ? je(le, Me) : null === (ne = Qe.callback) || void 0 === ne || ne.call(Qe, le)
      }))) : Qe.fireCallbackOnDrop && (null === (ae = Qe.callback) || void 0 === ae || ae.call(Qe, {
        statusCode: 0
      }))
    }
    var bo = class {
      constructor(ee, Qe) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = xj((null == Qe ? void 0 : Qe.flush_interval_ms) || 3e3, 250, 5e3, WR.createLogger("flush interval"), 3e3), this._sendRequest = ee
      }
      enqueue(ee) {
        this._queue.push(ee), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const ee = this._queue.length > 0 ? this._formatQueue() : {},
          Qe = Object.values(ee);
        [...Qe.filter((ee => 0 === ee.url.indexOf("/e"))), ...Qe.filter((ee => 0 !== ee.url.indexOf("/e")))].map((ee => {
          this._sendRequestSafely(mM(mM({}, ee), {}, {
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
          for (const Qe in ee) this._sendRequestSafely(ee[Qe])
        }
      }
      _sendRequestSafely(ee, Qe) {
        try {
          this._sendRequest(ee, Qe)
        } catch (ee) {
          WR.error(ee)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const ee = {},
          Qe = {};
        IR(this._queue, (je => {
          var le;
          const Me = je,
            ae = ((Me ? Me.batchKey : null) || Me.url) + (Me.batchGroup ? `:${Me.batchGroup}` : "");
          hj(ee[ae]) && (ee[ae] = mM(mM({}, Me), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), Qe[ae] = []), null === (le = ee[ae].data) || void 0 === le || le.push(Me.data), Me.callback && Qe[ae].push(Me.callback)
        }));
        for (const je in Qe) {
          const le = Qe[je];
          le.length && (ee[je].callback = ee => {
            for (const Qe of le) Qe(ee)
          })
        }
        return this._queue = [], ee
      }
    };
    const ko = ["retriesPerformedSoFar"];
    var Oo = class {
        constructor(ee) {
          this._instance = ee, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!hj(VQ) && "onLine" in VQ.navigator) {
            if (this._areWeOnline = VQ.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, xR(VQ, "online", this._onlineListener), xR(VQ, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(ee, Qe) {
          let {
            retriesPerformedSoFar: je
          } = ee, le = Fa(ee, ko);
          zj(je) && (le.url = go(le.url, {
            retry_count: je
          })), so(this._instance, Qe ? mM(mM({}, le), {}, {
            transport: Qe
          }) : le, ((ee, Qe) => {
            var Me;
            if (200 !== ee.statusCode && (400 > ee.statusCode || ee.statusCode >= 500)) {
              if ((0 === ee.statusCode ? 3 : 10) > (null != je ? je : 0)) return void this._enqueue(mM({
                retriesPerformedSoFar: je
              }, le), Qe);
              0 === ee.statusCode && WR.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=je?je:0} retries.`)
            }
            null === (Me = le.callback) || void 0 === Me || Me.call(le, ee)
          }))
        }
        _enqueue(ee, Qe) {
          const je = ee.retriesPerformedSoFar || 0;
          ee.retriesPerformedSoFar = je + 1;
          const le = Math.max(function(ee) {
              const Qe = 3e3 * Math.pow(2, ee),
                je = Qe / 2,
                le = Math.min(18e5, Qe),
                Me = (Math.random() - .5) * (le - je);
              return Math.ceil(le + Me)
            }(je), null != Qe ? Qe : 0),
            Me = Date.now() + le;
          this._queue.push({
            retryAt: Me,
            requestOptions: ee
          });
          let ae = `Enqueued failed request for retry in ${le}`;
          navigator.onLine || (ae += " (Browser is offline)"), WR.warn(ae), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const ee = Date.now(),
            Qe = [],
            je = this._queue.filter((je => ee > je.retryAt || (Qe.push(je), !1)));
          if (this._queue = Qe, je.length > 0)
            for (const {
                requestOptions: le
              }
              of je) this.retriableRequest(le)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, hj(VQ) || (this._onlineListener && (VQ.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (VQ.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: ee
            }
            of this._queue) try {
            this._instance._send_request(mM(mM({}, ee), {}, {
              callback: pj(ee.data) ? void 0 : ee.callback,
              transport: "sendBeacon"
            }))
          } catch (le) {
            WR.error(le)
          }
          this._queue = []
        }
      },
      Xo = class {
        constructor(ee) {
          this._instance = ee, this._updateScrollData = () => {
            var ee, Qe, je, le;
            this._context || (this._context = {});
            const Me = this.scrollElement(),
              ae = this.scrollY(),
              Re = Me ? Math.max(0, Me.scrollHeight - Me.clientHeight) : 0,
              ne = ae + ((null == Me ? void 0 : Me.clientHeight) || 0),
              Ye = (null == Me ? void 0 : Me.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(ae), this._context.maxScrollY = Math.max(ae, null !== (ee = this._context.maxScrollY) && void 0 !== ee ? ee : 0), this._context.maxScrollHeight = Math.max(Re, null !== (Qe = this._context.maxScrollHeight) && void 0 !== Qe ? Qe : 0), this._context.lastContentY = ne, this._context.maxContentY = Math.max(ne, null !== (je = this._context.maxContentY) && void 0 !== je ? je : 0), this._context.maxContentHeight = Math.max(Ye, null !== (le = this._context.maxContentHeight) && void 0 !== le ? le : 0)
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
          xR(VQ, "scroll", this._updateScrollData, {
            capture: !0
          }), xR(VQ, "scrollend", this._updateScrollData, {
            capture: !0
          }), xR(VQ, "resize", this._updateScrollData)
        }
        scrollElement() {
          var ee;
          if (!this._scrollRoot) return null == VQ || null === (ee = VQ.document) || void 0 === ee ? void 0 : ee.documentElement;
          {
            const ee = pj(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const je of ee) {
              var Qe;
              const ee = null == VQ || null === (Qe = VQ.document) || void 0 === Qe ? void 0 : Qe.querySelector(je);
              if (ee) return ee
            }
          }
        }
        _scrollPosition(ee) {
          var Qe, je;
          const le = "y" === ee ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const ee = this.scrollElement();
            return ee && ee[le] || 0
          }
          return VQ ? "y" === ee ? VQ.scrollY || VQ.pageYOffset || (null === (Qe = VQ.document) || void 0 === Qe || null === (Qe = Qe.documentElement) || void 0 === Qe ? void 0 : Qe.scrollTop) || 0 : VQ.scrollX || VQ.pageXOffset || (null === (je = VQ.document) || void 0 === je || null === (je = je.documentElement) || void 0 === je ? void 0 : je.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const xo = ee => jr(null == ee ? void 0 : ee.config.mask_personal_data_properties, null == ee ? void 0 : ee.config.custom_personal_data_properties, null == ee ? void 0 : ee.config.disable_capture_url_hashes);
    var Eo = class {
        constructor(ee, Qe, je, le) {
          this._onSessionIdCallback = ee => {
            const Qe = this._getStored();
            if (Qe && Qe.sessionId === ee) return;
            const je = {
              sessionId: ee,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [pQ]: je
            })
          }, this._instance = ee, this._sessionIdManager = Qe, this._persistence = je, this._sessionSourceParamGenerator = le || xo, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[pQ]
        }
        getSetOnceProps() {
          var ee;
          const Qe = null === (ee = this._getStored()) || void 0 === ee ? void 0 : ee.props;
          return Qe ? "r" in Qe ? lr(Qe, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: Qe.referringDomain,
            $pathname: Qe.initialPathName,
            utm_source: Qe.utm_source,
            utm_campaign: Qe.utm_campaign,
            utm_medium: Qe.utm_medium,
            utm_content: Qe.utm_content,
            utm_term: Qe.utm_term
          } : {}
        }
        getSessionProps() {
          const ee = {};
          return IR(dR(this.getSetOnceProps()), ((Qe, je) => {
            "$current_url" === je && (je = "url"), ee[`$session_entry_${wj(je)}`] = Qe
          })), ee
        }
      },
      Vo = class {
        on(ee, Qe) {
          return this._events[ee] || (this._events[ee] = []), this._events[ee].push(Qe), () => {
            this._events[ee] = this._events[ee].filter((ee => ee !== Qe))
          }
        }
        emit(ee, Qe) {
          for (const je of this._events[ee] || []) je(Qe);
          for (const je of this._events["*"] || []) je(ee, Qe)
        }
        constructor() {
          this._events = {}
        }
      };
    const uo = CR("[SessionId]"),
      Zo = 864e5;
    var Do = class {
      on(ee, Qe) {
        return this._eventEmitter.on(ee, Qe)
      }
      constructor(ee, Qe, je) {
        var le;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new Vo, this._sessionHasBeenIdleTooLong = (ee, Qe) => !(!zj(ee) || !zj(Qe)) && Math.abs(ee - Qe) > this.sessionTimeoutMs, !ee.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === ee.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = ee.config, this._persistence = ee.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = Qe || jn, this._windowIdGenerator = je || jn;
        const Me = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * xj(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, uo.createLogger("session_idle_timeout_seconds"), 1800), ee.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + Me + "_window_id", this._primary_window_exists_storage_key = "ph_" + Me + "_primary_window_exists", this._canUseSessionStorage()) {
          const ee = gn._parse(this._window_id_storage_key),
            Qe = gn._parse(this._primary_window_exists_storage_key);
          ee && !Qe ? this._windowId = ee : gn._remove(this._window_id_storage_key), gn._set(this._primary_window_exists_storage_key, !0)
        }(null === (le = this._config.bootstrap) || void 0 === le ? void 0 : le.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(ee) {
        return hj(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(ee), this._sessionId && ee(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((Qe => Qe !== ee))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && gn._is_supported()
      }
      _setWindowId(ee) {
        ee !== this._windowId && (this._windowId = ee, this._canUseSessionStorage() && gn._set(this._window_id_storage_key, ee))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? gn._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(ee) {
        const Qe = this._lastPersistedActivityTimestamp;
        return !gj(Qe) && !gj(ee) && 5e3 > Math.abs(ee - Qe)
      }
      _setSessionId(ee, Qe, je) {
        const le = Qe !== this._sessionActivityTimestamp,
          Me = !(ee !== this._sessionId || je !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = je, this._sessionActivityTimestamp = Qe, this._sessionId = ee, Me && !le || Me && this._isActivityChangeBelowGranularity(Qe) || (this._lastPersistedActivityTimestamp = Qe, this._persistence.register({
          [Ze]: [Qe, ee, je]
        }))
      }
      _useCrossTabRefreshHardening() {
        var ee;
        const Qe = null === (ee = this._config) || void 0 === ee ? void 0 : ee.persistence_save_debounce_ms;
        return zj(Qe) && Qe > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(Ze) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var ee;
        if (gj(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, Qe, je] = this._getSessionId();
        Qe === this._sessionId && je === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [Ze]: [this._sessionActivityTimestamp, null !== (ee = this._sessionId) && void 0 !== ee ? ee : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [ee] = this._getSessionId(), Qe = zj(ee) ? ee : 0, je = zj(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(Qe, je)
      }
      _isSessionIdleAfterCrossTabRefresh(ee) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(ee, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const ee = this._persistence.props[Ze];
        return pj(ee) && 2 === ee.length && ee.push(ee[0]), ee || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const je = function(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const je = (ee => {
              const Qe = ee.replace(/-/g, "");
              if (32 !== Qe.length) throw new Error("Not a valid UUID");
              if ("7" !== Qe[12]) throw new Error("Not a UUIDv7");
              return parseInt(Qe.substring(0, 12), 16)
            })(ee);
            return je > Qe + 6e4 ? void uo.error("Bootstrap sessionID cannot be in the future") : je
          } catch (ee) {
            return void uo.error("Invalid sessionID in bootstrap", ee)
          }
        }(ee);
        return !hj(je) && (Qe ? this._pendingBootstrapSession = {
          sessionId: ee,
          sessionStartTimestamp: je
        } : this._setSessionId(ee, (new Date).getTime(), je), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && VQ && (VQ.removeEventListener(kQ, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && gn._remove(this._primary_window_exists_storage_key)
        }, xR(VQ, kQ, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const le = Qe || (new Date).getTime(),
          Me = this._sessionId;
        if (je) this._lastCookieSyncTimestamp = le;
        else if (gj(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > le || le - this._lastCookieSyncTimestamp >= 1e3) {
          var ae, Re;
          null === (ae = (Re = this._persistence).syncCookieProperties) || void 0 === ae || ae.call(Re), this._lastCookieSyncTimestamp = le
        }
        let [, ne, Ye] = this._getSessionId();
        const re = !hj(Me) && ne !== Me,
          oe = this._freshestActivityTimestamp();
        let Ke = this._getWindowId();
        const ie = this._pendingBootstrapSession,
          Ae = !!ie && (ie.sessionStartTimestamp > le + 6e4 || le - ie.sessionStartTimestamp > Zo),
          we = ie ? Ae : zj(Ye) && Math.abs(le - Ye) > Zo;
        let fe = !1,
          Ne = re,
          Pe = !ne || !!ie;
        const me = ne;
        let pe = !Pe && !ee && this._sessionHasBeenIdleTooLong(le, oe);
        if (pe && (pe = this._isSessionIdleAfterCrossTabRefresh(le), pe || uo.info("cross-tab refresh kept the session alive", {
            sessionId: ne
          }), [, ne, Ye] = this._getSessionId(), pe || (Pe = !ne || !!ie)), Pe || pe || we) {
          Ne = !1;
          const ee = ie && !Ae;
          ne = ee ? ie.sessionId : this._sessionIdGenerator(), Ke = this._windowIdGenerator(), uo.info("new session ID assigned", {
            sessionId: ne,
            windowId: Ke,
            bootstrapped: !!ee,
            changeReason: {
              noSessionId: Pe,
              activityTimeout: pe,
              sessionPastMaximumLength: we
            }
          }), Ye = ee ? ie.sessionStartTimestamp : le, this._pendingBootstrapSession = void 0, fe = !0
        } else Ke || (Ke = this._windowIdGenerator(), fe = !0), Ne = Ne || ne !== me, Ne && (uo.info("adopted cross-tab session id", {
          sessionId: ne,
          windowId: Ke
        }), fe = !0);
        const ce = zj(oe) && ee && !we ? oe : le,
          ve = zj(Ye) ? Ye : (new Date).getTime();
        this._setWindowId(Ke), this._setSessionId(ne, ce, ve), ee || this._resetIdleTimer();
        const Se = {
          noSessionId: Pe,
          activityTimeout: pe,
          sessionPastMaximumLength: we,
          crossTabAdoption: Ne
        };
        return fe && this._sessionIdChangedHandlers.forEach((ee => ee(ne, Ke, Se))), {
          sessionId: ne,
          windowId: Ke,
          sessionStartTimestamp: ve,
          changeReason: fe ? Se : void 0,
          lastActivityTimestamp: oe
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
    const eK = function(ee, Qe) {
      if (!ee) return !1;
      const je = ee.userAgent;
      if (je && Xj(je, Qe)) return !0;
      try {
        const je = null == ee ? void 0 : ee.userAgentData;
        if ((null == je ? void 0 : je.brands) && je.brands.some((ee => Xj(null == ee ? void 0 : ee.brand, Qe)))) return !0
      } catch (ee) {}
      return !!ee.webdriver
    };

    function QK() {
      return (QK = dj((function*() {
        const ee = null == ZQ ? void 0 : ZQ.userAgentData;
        if (null == ee ? void 0 : ee.getHighEntropyValues) try {
          const Qe = yield ee.getHighEntropyValues(["model"]), je = null == Qe ? void 0 : Qe.model;
          return Gj(je) && je.length > 0 ? je : void 0
        } catch (ee) {
          return void WR.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", ee)
        }
      }))).apply(this, arguments)
    }

    function jK(ee, Qe) {
      let je = `$survey_${Qe}/${ee.id}`;
      return ee.current_iteration && ee.current_iteration > 0 && (je = `$survey_${Qe}/${ee.id}/${ee.current_iteration}`), je
    }

    function lK(ee) {
      var Qe;
      return !!(null === (Qe = ee.conditions) || void 0 === Qe || null === (Qe = Qe.events) || void 0 === Qe || null === (Qe = Qe.values) || void 0 === Qe ? void 0 : Qe.length)
    }
    const MK = (ee, Qe) => {
        if (!(ee => {
            try {
              new RegExp(ee)
            } catch (ee) {
              return !1
            }
            return !0
          })(Qe)) return !1;
        try {
          return new RegExp(Qe).test(ee)
        } catch (ee) {
          return !1
        }
      },
      aK = ee => ee.toLowerCase(),
      RK = {
        exact: (ee, Qe) => Qe.some((Qe => ee.some((ee => Qe === ee)))),
        is_not: (ee, Qe) => Qe.every((Qe => ee.every((ee => Qe !== ee)))),
        regex: (ee, Qe) => Qe.some((Qe => ee.some((ee => MK(Qe, ee))))),
        not_regex: (ee, Qe) => Qe.every((Qe => ee.every((ee => !MK(Qe, ee))))),
        icontains: (ee, Qe) => Qe.map(aK).some((Qe => ee.map(aK).some((ee => Qe.includes(ee))))),
        not_icontains: (ee, Qe) => Qe.map(aK).every((Qe => ee.map(aK).every((ee => !Qe.includes(ee))))),
        gt: (ee, Qe) => Qe.some((Qe => {
          const je = parseFloat(Qe);
          return !isNaN(je) && ee.some((ee => je > parseFloat(ee)))
        })),
        lt: (ee, Qe) => Qe.some((Qe => {
          const je = parseFloat(Qe);
          return !isNaN(je) && ee.some((ee => je < parseFloat(ee)))
        }))
      };

    function nK(ee, Qe) {
      return !ee || Object.entries(ee).every((ee => {
        let [je, le] = ee;
        const Me = null == Qe ? void 0 : Qe[je];
        if (null == Me) return !1;
        const ae = RK[le.operator];
        return !!ae && ae(le.values.map(String), [String(Me)])
      }))
    }

    function YK(ee, Qe, je) {
      return IY({
        distinct_id: ee,
        userPropertiesToSet: Qe,
        userPropertiesToSetOnce: je
      })
    }
    const rK = "custom",
      oK = "i.posthog.com",
      KK = /^\/static\//,
      iK = ["/s/", "/e/", "/i/"];
    var AK = class {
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
        let Qe = null === (ee = this.instance.config.ui_host) || void 0 === ee ? void 0 : ee.replace(/\/$/, "");
        return Qe || (Qe = this.apiHost.replace(`.${oK}`, ".posthog.com")), "https://app.posthog.com" === Qe ? "https://us.posthog.com" : Qe
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : rK), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(ee) {
        if (!KK.test(ee)) return;
        const Qe = this.instance.config.asset_host;
        return "string" == typeof Qe && Qe.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(ee) {
        const Qe = HY(ee);
        return Qe ? Qe.protocol + "//" + Qe.host + Qe.pathname : void 0
      }
      _prepareEndpoint(ee, Qe, je) {
        if ("ui" === ee) return je;
        let le = je;
        const Me = this.instance.config.rewriteRequestPath;
        if (Me) {
          var ae;
          const ee = (null === (ae = HY(je)) || void 0 === ae ? void 0 : ae.href) || je;
          le = Me(new URL(ee)).toString()
        }
        if (Me && "api" === ee && iK.some((ee => 0 === Qe.indexOf(ee)))) {
          const ee = this._urlKey(le);
          if (ee) {
            const Qe = this.apiHost;
            let je = this._ingestionEndpoints;
            (null == je ? void 0 : je.apiHost) === Qe && je.rewriteRequestPath === Me || (je = {
              apiHost: Qe,
              rewriteRequestPath: Me,
              urls: new Set
            }, this._ingestionEndpoints = je), je.urls.add(ee)
          }
        }
        return le
      }
      isIngestionEndpoint(ee) {
        const Qe = this._ingestionEndpoints,
          je = this._urlKey(ee);
        return (null == Qe ? void 0 : Qe.apiHost) === this.apiHost && Qe.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!je && Qe.urls.has(je)
      }
      endpointFor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (Qe && (Qe = "/" === Qe[0] ? Qe : `/${Qe}`), "ui" === ee) return this._prepareEndpoint(ee, Qe, this.uiHost + Qe);
        if ("flags" === ee) return this._prepareEndpoint(ee, Qe, this.flagsApiHost + Qe);
        if ("assets" === ee) {
          const je = this._staticAssetHostOverride(Qe);
          if (je) return this._prepareEndpoint(ee, Qe, `${je}${Qe}`)
        }
        if (this.region === rK) return this._prepareEndpoint(ee, Qe, this.apiHost + Qe);
        const je = oK + Qe;
        switch (ee) {
          case "assets":
            return this._prepareEndpoint(ee, Qe, `https://${this.region}-assets.${je}`);
          case "api":
            return this._prepareEndpoint(ee, Qe, `https://${this.region}.${je}`)
        }
      }
    };
    const wK = CR("[Surveys]"),
      fK = ee => {
        try {
          const Qe = (ee => ((ee, Qe) => `seenSurvey_${function(ee){return ee.current_iteration&&ee.current_iteration>0?`${ee.id}_${ee.current_iteration}`:ee.id}(Qe)}`)(0, ee))(ee);
          if (localStorage.getItem(Qe)) return;
          localStorage.setItem(Qe, "true")
        } catch (ee) {
          wK.error("Failed to persist survey seen state", ee)
        }
      },
      NK = [vr, hr, Sr],
      PK = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: Lr
      },
      mK = CR("[PostHog ExternalIntegrations]"),
      pK = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var cK = class {
      constructor(ee) {
        this._instance = ee
      }
      _loadScript(ee, Qe) {
        var je, le;
        null === (je = nj.__PosthogExtensions__) || void 0 === je || null === (le = je.loadExternalDependency) || void 0 === le || le.call(je, this._instance, ee, (ee => {
          if (ee) return mK.error("failed to load script", ee);
          Qe()
        }))
      }
      startIfEnabledOrStop() {
        var ee;
        for (const [Me, ae] of Object.entries(null !== (ee = this._instance.config.integrations) && void 0 !== ee ? ee : {})) {
          var Qe, je, le;
          ae && !(null === (Qe = nj.__PosthogExtensions__) || void 0 === Qe || null === (Qe = Qe.integrations) || void 0 === Qe ? void 0 : Qe[Me]) && this._loadScript(pK[Me], (() => {
            var ee;
            null === (ee = nj.__PosthogExtensions__) || void 0 === ee || null === (ee = ee.integrations) || void 0 === ee || null === (ee = ee[Me]) || void 0 === ee || ee.start(this._instance)
          })), !ae && (null === (je = nj.__PosthogExtensions__) || void 0 === je || null === (je = je.integrations) || void 0 === je ? void 0 : je[Me]) && (null === (le = nj.__PosthogExtensions__) || void 0 === le || null === (le = le.integrations) || void 0 === le || null === (le = le[Me]) || void 0 === le || le.stop())
        }
      }
    };
    const vK = "autocapture",
      SK = "featureFlags",
      hK = "logs",
      GK = "surveys";
    var FK = class {
        constructor(ee) {
          this._instance = ee
        }
        initialize() {}
        get(ee) {
          const Qe = this._instance.persistence;
          if ("string" == typeof ee) return null == Qe ? void 0 : Qe.get_property(ee);
          const je = {};
          for (const le of ee) {
            const ee = null == Qe ? void 0 : Qe.get_property(le);
            hj(ee) || (je[le] = ee)
          }
          return je
        }
        set(ee, Qe) {
          var je;
          null === (je = this._instance.persistence) || void 0 === je || je.register("string" == typeof ee ? {
            [ee]: Qe
          } : ee)
        }
        remove(ee) {
          var Qe;
          null === (Qe = this._instance.persistence) || void 0 === Qe || Qe.unregister(ee)
        }
      },
      gK = class {
        constructor(ee) {
          this.instance = ee, this._logger = WR, this.kv = new FK(ee), this.onEvent = ee => Ur(this.instance._addCaptureHook(((Qe, je) => {
            if (je) try {
              ee({
                event: Qe,
                properties: je.properties
              })
            } catch (ee) {
              this._logger.error("Browser extension event listener failed", ee)
            }
          }))), this.onRemoteConfig = ee => {
            const Qe = Qe => {
                try {
                  ee(Qe)
                } catch (ee) {
                  this._logger.error("Browser extension remote config listener failed", ee)
                }
              },
              je = this.instance._internalEventEmitter.on("extensionsRemoteConfig", Qe);
            return this.instance._lastRemoteConfig && Qe(this.instance._lastRemoteConfig), Ur(je)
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
          const ee = this.instance.get_property(Ge);
          return "string" == typeof ee ? ee : void 0
        }
        get library() {
          return {
            name: ae.LIB_NAME,
            version: ae.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var ee, Qe;
          return null !== (ee = null === (Qe = this.instance.persistence) || void 0 === Qe ? void 0 : Qe.get_initial_props()) && void 0 !== ee ? ee : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var ee, Qe, je, le, Me;
            const ae = null === (ee = this.instance.sessionManager) || void 0 === ee ? void 0 : ee.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (Qe = null == ae ? void 0 : ae.sessionId) && void 0 !== Qe ? Qe : "",
              windowId: null !== (je = null == ae ? void 0 : ae.windowId) && void 0 !== je ? je : "",
              sessionStartTimestamp: null !== (le = null == ae ? void 0 : ae.sessionStartTimestamp) && void 0 !== le ? le : 0,
              lastActivityTimestamp: null !== (Me = null == ae ? void 0 : ae.lastActivityTimestamp) && void 0 !== Me ? Me : 0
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
          return cj(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(ee) {
          let Qe;
          switch (ee) {
            case SK:
            case "featureFlagsCommon":
              Qe = this.instance.featureFlags;
              break;
            case hK:
              Qe = this.instance.logs;
              break;
            case GK:
              Qe = this.instance.surveys;
              break;
            case vK:
              Qe = this.instance.autocapture
          }
          return Qe
        }
        capture(ee, Qe, je) {
          je ? this.instance.capture(ee, Qe, {
            timestamp: je.timestamp,
            uuid: je.uuid,
            $set: je.set,
            $set_once: je.setOnce
          }) : this.instance.capture(ee, Qe)
        }
        registerDynamicEventProperties(ee) {
          return Ur(this.instance._registerExtensionEventProperties(ee))
        }
        sendRequest(ee) {
          var Qe = this;
          return dj((function*(ee) {
            let je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var le;
            const Me = null !== (le = je.target) && void 0 !== le ? le : "api",
              ae = Qe.instance.requestRouter.endpointFor(Me, ee),
              Re = "api" === Me && "/i/v1/logs" === ee,
              ne = {
                method: je.method,
                url: je.query ? go(ae, je.query) : ae,
                data: je.body,
                headers: je.headers,
                timeout: je.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: je.transport,
                compression: je.compression,
                compressionFallback: "flags" === je.target && "best-available" === je.compression ? rj.Base64 : void 0,
                timestampMode: je.sentAt
              };
            return Re && (ne.batchKey = "logs"), "sendBeacon" === je.transport ? (Qe.instance._send_request(ne), {
              statusCode: 202
            }) : new Promise((ee => {
              ne.callback = ee, Qe.instance._send_request(ne)
            }))
          })).apply(this, arguments)
        }
      };
    const tK = {};
    let BK = 0;
    const zK = () => {},
      LK = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      TK = "Surveys module not available",
      UK = "sanitize_properties is deprecated. Use before_send instead",
      qK = "Invalid value for property_denylist config: ",
      JK = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      WK = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      CK = ee => "$" === ee.charAt(0) && !ij(WK, ee),
      yK = /^[A-Za-z0-9_-]{1,400}$/,
      IK = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      HK = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      sK = ["token", "distinct_id", gQ],
      bK = "posthog",
      dK = ee => {
        const Qe = {};
        return ee && "unset" !== ee ? ("2025-11-30" > ee || (Qe.strictMinimumDuration = !0), "2026-05-30" > ee || (Qe.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > ee || (Qe.streamNetworkBody = !0), "2026-08-30" > ee || (Qe.captureJsonLd = !0), Qe) : Qe
      },
      kK = ee => {
        var Qe;
        return mM({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: XR(null == DQ ? void 0 : DQ.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: zK,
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
          debug: ej && Gj(null == ej ? void 0 : ej.search) && -1 !== ej.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == VQ || null === (Qe = VQ.location) || void 0 === Qe ? void 0 : Qe.protocol),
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
            WR.error("Bad HTTP status: " + ee.statusCode + " " + ee.text)
          },
          get_device_id: ee => ee,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: dQ,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: zK
        }, (ee => ({
          rageclick: ee && ee >= "2026-05-30" ? {
            content_ignorelist: xn,
            ignore_text_selection: !0
          } : !ee || "2025-11-30" > ee || {
            content_ignorelist: !0
          },
          capture_pageview: !ee || "2025-05-24" > ee || "history_change",
          session_recording: dK(ee),
          external_scripts_inject_target: ee && ee >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: ee && ee >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: ee && ee >= "2026-05-30" ? 250 : 0,
          split_storage: !(!ee || "2026-05-30" > ee),
          detect_google_search_app: !(!ee || "2026-05-30" > ee),
          disable_capture_url_hashes: !(!ee || "2026-06-25" > ee),
          cookieWinsOnConflict: !(!ee || "unset" === ee || "2026-08-29" > ee)
        }))(ee))
      },
      OK = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      XK = ee => {
        const Qe = {};
        for (const [Me, ae] of OK) hj(ee[Me]) || (Qe[ae] = ee[Me]);
        const je = HR({}, Qe, ee),
          le = ee.__preview_external_dependency_versioned_paths;
        return hj(le) || (hj(ee.strict_script_versioning) && (je.strict_script_versioning = !!le), Gj(le) && hj(ee.asset_host) && (je.asset_host = le)), pj(ee.property_blacklist) && (hj(ee.property_denylist) ? je.property_denylist = ee.property_blacklist : pj(ee.property_denylist) ? je.property_denylist = [...ee.property_blacklist, ...ee.property_denylist] : WR.error(qK + ee.property_denylist)), je
      };
    var xK = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(ee) {
          WR.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = ee
        }
      },
      EK = class ee {
        _removeExtension(ee) {
          if (!ee) return;
          const Qe = this._extensions.indexOf(ee); - 1 !== Qe && this._extensions.splice(Qe, 1)
        }
        _replaceExtension(ee, Qe) {
          var je;
          return this._removeExtension(ee), this._extensions.push(Qe), null === (je = Qe.initialize) || void 0 === je || je.call(Qe), Qe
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
          let Qe, je, le;
          ee ? (Qe = `persistence is set to '${this.config.persistence}'`, je = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", le = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (Qe = "persistence is disabled (disable_persistence is true)", je = "on every page load", le = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${Qe} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${je}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${le}`)
        }
        _syncCookielessIdentity() {
          const ee = this.persistence;
          if (!ee || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || ee.load(!0);
          const Qe = this.get_distinct_id();
          if (!Qe || "$posthog_cookieless" === Qe) {
            const Qe = this.config.get_device_id(jn());
            this.register({
              distinct_id: Qe,
              $device_id: Qe
            }), ee.set_property(mQ, sQ)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var ee, Qe;
          return null !== (ee = null === (Qe = this.featureFlags) || void 0 === Qe ? void 0 : Qe.hasLoadedFlags) && void 0 !== ee && ee
        }
        get flagsEndpointWasHit() {
          var ee, Qe;
          return null !== (ee = null === (Qe = this.featureFlags) || void 0 === Qe ? void 0 : Qe.hasLoadedFlags) && void 0 !== ee && ee
        }
        constructor() {
          var Qe;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new xK, this._personProcessingSetOncePropertiesSent = !1, this.version = ae.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new Vo, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = kK(), this.SentryIntegration = BY, this.sentryIntegration = ee => function(ee, Qe) {
            const je = tY(ee, Qe);
            return {
              name: gY,
              processEvent: ee => je(ee)
            }
          }(this, ee), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new Xo(this), this.pageViewManager = new zY(this), this.rateLimiter = new yr(this), this.requestRouter = new AK(this), this.consent = new tn(this), this.externalIntegrations = new cK(this);
          const je = null !== (Qe = ee.__defaultExtensionClasses) && void 0 !== Qe ? Qe : {};
          this.featureFlags = je.featureFlags && new je.featureFlags(this), this.toolbar = je.toolbar && new je.toolbar(this), this.surveys = je.surveys && new je.surveys(this), this.conversations = je.conversations && new je.conversations(this), this.logs = je.logs && new je.logs(this), this.metrics = je.metrics && new je.metrics(this), this.experiments = je.experiments && new je.experiments(this), this.exceptions = je.exceptions && new je.exceptions(this), this.people = {
            set: (ee, Qe, je) => {
              const le = Gj(ee) ? {
                [ee]: Qe
              } : ee;
              this.setPersonProperties(le), null == je || je({})
            },
            set_once: (ee, Qe, je) => {
              const le = Gj(ee) ? {
                [ee]: Qe
              } : ee;
              this.setPersonProperties(void 0, le), null == je || je({})
            }
          }, this.on("eventCaptured", (ee => WR.info(`send "${null==ee?void 0:ee.event}"`, ee)))
        }
        init(Qe, je, le) {
          if (le && le !== bK) {
            var Me;
            const ae = null !== (Me = tK[le]) && void 0 !== Me ? Me : new ee;
            return ae._init(Qe, je, le), tK[le] = ae, tK[bK][le] = ae, ae
          }
          return this._init(Qe, je, le)
        }
        _init(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            je = arguments.length > 2 ? arguments[2] : void 0;
          var le, Me, Re;
          const ne = Gj(ee) ? ee.trim() : "";
          if (!ne) return WR.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var Ye;
          if (this.__loaded) return ne !== (null === (Ye = this.config) || void 0 === Ye ? void 0 : Ye.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${ne}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = kK(Qe.defaults), Qe.debug = this._checkLocalStorageForDebug(Qe.debug), this._originalUserConfig = Qe, this._triggered_notifs = [], Qe.person_profiles ? this._initialPersonProfilesConfig = Qe.person_profiles : Qe.process_person && (this._initialPersonProfilesConfig = Qe.process_person);
          const re = kK(Qe.defaults),
            oe = XK(Qe),
            Ke = HR({}, re, oe, {
              name: je,
              token: ne
            });
          vj(re.rageclick) && vj(oe.rageclick) && (Ke.rageclick = HR({}, re.rageclick, oe.rageclick)), vj(re.session_recording) && vj(oe.session_recording) && (Ke.session_recording = HR({}, re.session_recording, oe.session_recording)), this.set_config(Ke), this.config.on_xhr_error && WR.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = Qe.disable_compression ? void 0 : mr.GZipJS;
          const ie = this._is_persistence_disabled(),
            Ae = !this._inCookielessMode();
          if (this.persistence = new Pr(this.config, ie, !0, Ae), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new Pr(mM(mM({}, this.config), {}, {
              persistence: "sessionStorage"
            }), ie, !1, Ae), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !ie && gn._is_supported()) {
            const ee = gn._parse(this._sessionRegisteredPropertiesStorageKey);
            pj(ee) && ee.forEach((ee => {
              Gj(ee) && this._sessionRegisteredPropKeys.add(ee)
            }))
          } else gn._remove(this._sessionRegisteredPropertiesStorageKey);
          const we = mM({}, this.persistence.props),
            fe = mM({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new bo(((ee, Qe) => this._send_retriable_request(ee, Qe)), this.config.request_queue_config), this._retryQueue = new Oo(this), this.__request_queue = [];
          const Ne = this._inCookielessMode();
          Ne || (this.sessionManager = new Do(this), this.sessionPropsManager = new Eo(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((ee, Qe, je) => {
            ((null == je ? void 0 : je.activityTimeout) || (null == je ? void 0 : je.sessionPastMaximumLength) || (null == je ? void 0 : je.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (WR.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(Ne)
          }), 0)) : (WR.info("Initializing extensions synchronously"), this._initExtensions(Ne)), ae.DEBUG = ae.DEBUG || this.config.debug, ae.DEBUG && WR.info("Starting in debug mode", {
            this: this,
            config: Qe,
            thisC: mM({}, this.config),
            p: we,
            s: fe
          }), this.config.identity_distinct_id && !(null === (le = Qe.bootstrap) || void 0 === le ? void 0 : le.distinctID) && (Qe.bootstrap = mM(mM({}, Qe.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const Pe = null === (Me = Qe.bootstrap) || void 0 === Me ? void 0 : Me.distinctID;
          if (this._hasStableInitialDistinctId = !!Pe && !Fj(Pe), null === (Re = Qe.bootstrap) || void 0 === Re ? void 0 : Re.distinctID) {
            const ee = Qe.bootstrap.distinctID,
              je = this.get_distinct_id(),
              le = this.persistence.get_property(mQ);
            if (Qe.bootstrap.isIdentifiedID && null != je && je !== ee && "anonymous" === le) this.identify(ee);
            else if (Qe.bootstrap.isIdentifiedID && null != je && je !== ee && "identified" === le) WR.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const je = this.config.get_device_id(jn()),
                le = Qe.bootstrap.isIdentifiedID ? je : ee;
              this.persistence.set_property(mQ, Qe.bootstrap.isIdentifiedID ? bQ : sQ), this.register({
                distinct_id: ee,
                $device_id: le
              })
            }
          }
          if (Ne) this.register_once({
            distinct_id: FQ,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const ee = this.config.get_device_id(jn());
            this.register_once({
              distinct_id: ee,
              $device_id: ee
            }, ""), this.persistence.set_property(mQ, sQ)
          }
          return xR(VQ, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), xR(VQ, "pageshow", (() => {
            var ee;
            this._isPageUnloading = !1, this._isShutdown || null === (ee = this._retryQueue) || void 0 === ee || ee.resume()
          })), Qe.segment ? FY(this, (() => this._loaded())) : this._loaded(), cj(this.config._onCapture) && this.config._onCapture !== zK && (WR.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (ee => this.config._onCapture(ee.event, ee)))), this.config.ip && WR.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return QK.apply(this, arguments)
          }().then((ee => {
            ee && this.register({
              [Fe]: ee
            })
          })).catch(zK), this
        }
        _isSharedExtension(ee) {
          const Qe = ee;
          return Gj(Qe.name) && cj(Qe.setup)
        }
        _enrollExtension(ee, Qe) {
          var je = this;
          this._isSharedExtension(ee) ? Qe.push(dj((function*() {
            try {
              yield ee.setup(je._getBrowserClientAdapter())
            } catch (je) {
              WR.error(`Failed to set up extension "${ee.name}"`, je);
              try {
                var Qe;
                yield null === (Qe = ee.dispose) || void 0 === Qe ? void 0 : Qe.call(ee)
              } catch (Qe) {
                WR.error(`Failed to dispose extension "${ee.name}"`, Qe)
              }
            }
          }))) : this._extensions.push(ee)
        }
        _enrollFeatureFlags() {
          var Qe, je, le, Me = this;
          const ae = null !== (Qe = null === (je = this.config.__extensionClasses) || void 0 === je ? void 0 : je.featureFlags) && void 0 !== Qe ? Qe : null === (le = ee.__defaultExtensionClasses) || void 0 === le ? void 0 : le.featureFlags;
          var Re, ne, Ye;
          if (ae)
            if (this.featureFlags && this.featureFlags instanceof ae || (null === (Re = this._featureFlagsReloadingUnsubscribe) || void 0 === Re || Re.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new ae(this)), cj(this.featureFlags.onReloading) && cj(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const ee = this.featureFlags;
                dj((function*() {
                  try {
                    yield ee.setup(Me._getBrowserClientAdapter())
                  } catch (Qe) {
                    WR.error("Failed to set up feature flags", Qe);
                    const le = Me._featureFlagsReloadingUnsubscribe;
                    Me._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == le || le()
                    } catch (ee) {
                      WR.error("Failed to unsubscribe feature flag reloading", ee)
                    }
                    try {
                      yield ee.dispose()
                    } catch (ee) {
                      WR.error("Failed to dispose feature flags", ee)
                    }
                  }
                }))()
              }
            } else null === (ne = (Ye = this.featureFlags).initialize) || void 0 === ne || ne.call(Ye)
        }
        _initExtensions(Qe) {
          const je = performance.now(),
            le = mM(mM({}, ee.__defaultExtensionClasses), this.config.__extensionClasses),
            Me = [];
          var ae, Re, ne, Ye, re, oe, Ke, ie;
          le.exceptions && this._extensions.push(this.exceptions = null !== (ae = this.exceptions) && void 0 !== ae ? ae : new le.exceptions(this)), le.historyAutocapture && this._extensions.push(this.historyAutocapture = new le.historyAutocapture(this)), le.tracingHeaders && this._extensions.push(this.tracingHeaders = new le.tracingHeaders(this)), le.siteApps && this._extensions.push(this.siteApps = new le.siteApps(this)), le.sessionRecording && !Qe && this._extensions.push(this.sessionRecording = new le.sessionRecording(this)), this.config.disable_scroll_properties || Me.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), le.autocapture && this._enrollExtension(this.autocapture = new le.autocapture(this), Me), le.surveys && this._enrollExtension(this.surveys = null !== (Re = this.surveys) && void 0 !== Re ? Re : new le.surveys(this), Me), le.logs && this._enrollExtension(this.logs = null !== (ne = this.logs) && void 0 !== ne ? ne : new le.logs(this), Me), le.metrics && this._extensions.push(this.metrics = null !== (Ye = this.metrics) && void 0 !== Ye ? Ye : new le.metrics(this)), le.conversations && this._extensions.push(this.conversations = null !== (re = this.conversations) && void 0 !== re ? re : new le.conversations(this)), le.productTours && this._extensions.push(this.productTours = new le.productTours(this)), le.heatmaps && this._extensions.push(this.heatmaps = new le.heatmaps(this)), le.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new le.webVitalsAutocapture(this)), le.exceptionObserver && this._extensions.push(this.exceptionObserver = new le.exceptionObserver(this)), le.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new le.deadClicksAutocapture(this, SY)), le.toolbar && this._extensions.push(this.toolbar = null !== (oe = this.toolbar) && void 0 !== oe ? oe : new le.toolbar(this)), le.experiments && this._extensions.push(this.experiments = null !== (Ke = this.experiments) && void 0 !== Ke ? Ke : new le.experiments(this)), le.webMCP && this._extensions.push(this.webMCP = null !== (ie = this.webMCP) && void 0 !== ie ? ie : new le.webMCP(this)), this._extensions.forEach((ee => {
            ee.initialize && Me.push((() => {
              var Qe;
              null === (Qe = ee.initialize) || void 0 === Qe || Qe.call(ee)
            }))
          })), Me.push((() => {
            if (this._pendingRemoteConfig) {
              const ee = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((Qe => {
                var je;
                return null === (je = Qe.onRemoteConfig) || void 0 === je ? void 0 : je.call(Qe, ee)
              }))
            }
          })), this._processInitTaskQueue(Me, je)
        }
        _processInitTaskQueue(ee, Qe) {
          for (; ee.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - Qe >= 30 && ee.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(ee, Qe)
            }), 0));
            const je = ee.shift();
            if (je) try {
              je()
            } catch (ee) {
              WR.error("Error initializing extension:", ee)
            }
          }
          const je = Math.round(performance.now() - Qe);
          this.register_for_session({
            [tQ]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [BQ]: je
          }), this.config.__preview_deferred_init_extensions && WR.info(`PostHog extensions initialized (${je}ms)`)
        }
        _onRemoteConfig(ee) {
          if (!DQ || !DQ.body) return WR.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(ee)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = ee), this._lastRemoteConfig = ee, this.compression = void 0, ee.ok) {
            var Qe;
            const je = ee.config;
            je.supportedCompression && !this.config.disable_compression && (this.compression = ij(je.supportedCompression, mr.GZipJS) ? mr.GZipJS : ij(je.supportedCompression, mr.Base64) ? mr.Base64 : void 0), (null === (Qe = je.analytics) || void 0 === Qe ? void 0 : Qe.endpoint) && (this.analyticsDefaultEndpoint = je.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : dQ
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", ee), this._extensions.forEach((Qe => {
            var je;
            return null === (je = Qe.onRemoteConfig) || void 0 === je ? void 0 : je.call(Qe, ee)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (ee) {
            WR.critical("`loaded` function failed", ee)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == ej ? void 0 : ej.hostname)) {
            const ee = ej.hostname,
              Qe = this.config.internal_or_test_user_hostname;
            ("string" == typeof Qe ? ee === Qe : Qe.test(ee)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new Hr(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var ee;
          this.is_capturing() && this.config.request_batching && (null === (ee = this._requestQueue) || void 0 === ee || ee.enable())
        }
        _dom_loaded() {
          this.is_capturing() && yR(this.__request_queue, (ee => this._send_retriable_request(ee))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var ee, Qe, je, le, Me, ae;
          this._isPageUnloading = !0, null === (ee = this.surveys) || void 0 === ee || null === (Qe = ee.handlePageUnload) || void 0 === Qe || Qe.call(ee), null === (je = this.metrics) || void 0 === je || je.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(XQ), null === (le = this.logs) || void 0 === le || le.flushLogs("sendBeacon"), null === (Me = this._requestQueue) || void 0 === Me || Me.unload(), null === (ae = this._retryQueue) || void 0 === ae || ae.unload()) : this._shouldCapturePageleave() && this.capture(XQ, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(ee) {
          so(this, ee)
        }
        _send_retriable_request(ee, Qe) {
          this._retryQueue ? this._retryQueue.retriableRequest(ee, Qe) : this._send_request(Qe ? mM(mM({}, ee), {}, {
            transport: Qe
          }) : ee)
        }
        _execute_array(ee) {
          BK++;
          try {
            let Qe;
            const je = [],
              le = [],
              Me = [];
            yR(ee, (ee => {
              if (ee)
                if (Qe = ee[0], pj(Qe)) Me.push(ee);
                else if (cj(ee)) try {
                ee.call(this)
              } catch (Qe) {
                WR.error("Error executing queued PostHog call", ee, Qe)
              } else pj(ee) && "alias" === Qe ? je.push(ee) : pj(ee) && -1 !== Qe.indexOf("capture") && cj(this[Qe]) ? Me.push(ee) : le.push(ee)
            }));
            const ae = function(ee, Qe) {
              yR(ee, (function(ee) {
                try {
                  if (pj(ee[0])) {
                    let je = Qe;
                    IR(ee, (function(ee) {
                      je = je[ee[0]].apply(je, ee.slice(1))
                    }))
                  } else Qe[ee[0]].apply(Qe, ee.slice(1))
                } catch (Qe) {
                  WR.error("Error executing queued PostHog call", ee, Qe)
                }
              }))
            };
            ae(je, this), ae(le, this), ae(Me, this)
          } finally {
            BK--
          }
        }
        push(Qe) {
          if (BK > 0 && pj(Qe) && Gj(Qe[0])) {
            const je = ee.prototype[Qe[0]];
            cj(je) && je.apply(this, Qe.slice(1))
          } else this._execute_array([Qe])
        }
        get _facebookClickIdChannel() {
          return {
            property: Be,
            persistenceKey: ze,
            cookieName: "_fbc",
            pattern: IK,
            register: (ee, Qe) => {
              var je;
              return null === (je = this.persistence) || void 0 === je ? void 0 : je.register({
                [ze]: {
                  value: ee,
                  delivered: Qe
                }
              })
            },
            unregister: () => {
              var ee;
              return null === (ee = this.persistence) || void 0 === ee ? void 0 : ee.unregister(ze)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: Le,
            persistenceKey: Te,
            cookieName: "_fbp",
            pattern: HK,
            register: (ee, Qe) => {
              var je;
              return null === (je = this.persistence) || void 0 === je ? void 0 : je.register({
                [Te]: {
                  value: ee,
                  delivered: Qe
                }
              })
            },
            unregister: () => {
              var ee;
              return null === (ee = this.persistence) || void 0 === ee ? void 0 : ee.unregister(Te)
            }
          }
        }
        _getPersistedMetaIdentifier(ee) {
          var Qe;
          const je = null === (Qe = this.persistence) || void 0 === Qe ? void 0 : Qe.get_property(ee.persistenceKey);
          return Gj(je) && ee.pattern.test(je) ? {
            value: je,
            delivered: !1
          } : vj(je) && Gj(je.value) && ee.pattern.test(je.value) ? {
            value: je.value,
            delivered: !0 === je.delivered
          } : void 0
        }
        _storeMetaIdentifier(ee, Qe, je) {
          return Qe === (null == je ? void 0 : je.value) ? {
            value: Qe,
            pending: !je.delivered
          } : (ee.register(Qe, !1), {
            value: Qe,
            pending: !0
          })
        }
        _readMetaCookie(ee) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const Qe = VR(ee.cookieName);
          return Gj(Qe) && ee.pattern.test(Qe) ? Qe : void 0
        }
        _updateFacebookClickId(ee, Qe, je, le) {
          if (!this.persistence) return;
          const Me = this._facebookClickIdChannel;
          this.persistence.refreshKey(Me.persistenceKey);
          const ae = this._getPersistedMetaIdentifier(Me);
          if (le) return void Me.unregister();
          if (je) return Gj(Qe) && IK.test(Qe) ? this._storeMetaIdentifier(Me, Qe, ae) : void Me.unregister();
          const Re = Gj(ee) && yK.test(ee) ? ee : void 0,
            ne = this._readMetaCookie(Me);
          return ne && ((ee, Qe, je) => {
            const le = ee.split(".");
            if (Qe) return le[3] === Qe;
            if (!je) return !0;
            const Me = je.value.split(".");
            return le[3] === Me[3] || Number(le[2]) > Number(Me[2])
          })(ne, Re, ae) ? this._storeMetaIdentifier(Me, ne, ae) : Re ? (null == ae ? void 0 : ae.value.split(".")[3]) === Re ? {
            value: ae.value,
            pending: !ae.delivered
          } : this._storeMetaIdentifier(Me, `fb.1.${Date.now()}.${Re}`, ae) : ae ? {
            value: ae.value,
            pending: !ae.delivered
          } : void 0
        }
        _updateFacebookBrowserId(ee, Qe, je) {
          if (!this.persistence) return;
          const le = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(le.persistenceKey);
          const Me = this._getPersistedMetaIdentifier(le);
          if (je) return void le.unregister();
          if (Qe) return Gj(ee) && HK.test(ee) ? this._storeMetaIdentifier(le, ee, Me) : void le.unregister();
          const ae = this._readMetaCookie(le);
          return ae ? this._storeMetaIdentifier(le, ae, Me) : Me ? {
            value: Me.value,
            pending: !Me.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(ee, Qe) {
          if (!this.persistence) return;
          this.persistence.refreshKey(ee.persistenceKey);
          const je = this._getPersistedMetaIdentifier(ee);
          (null == je ? void 0 : je.value) !== Qe || je.delivered || ee.register(Qe, !0)
        }
        capture(ee, Qe, je) {
          var le, Me;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void WR.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (hj(ee) || !Gj(ee)) return void WR.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === ee && this._inCookielessMode()) return;
          const ae = !this.config.opt_out_useragent_filter && this._is_bot();
          if (ae && !this.config.__preview_capture_bot_pageviews) return;
          const Re = (null == je ? void 0 : je.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == Re ? void 0 : Re.isRateLimited) return void WR.critical("This capture call is ignored due to client rate limiting.");
          let ne;
          (null == Qe ? void 0 : Qe.$current_url) && !Gj(null == Qe ? void 0 : Qe.$current_url) && (WR.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == Qe || delete Qe.$current_url), "$exception" !== ee || (null == je ? void 0 : je._originatedFromCaptureException) || WR.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (ne = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const Ye = new Date,
            re = (null == je ? void 0 : je.timestamp) || Ye,
            oe = YM(null == je ? void 0 : je.uuid, jn);
          let Ke = {
            uuid: oe,
            event: ee,
            properties: this.calculateEventProperties(ee, Qe || {}, re, oe)
          };
          "$pageview" === ee && this.config.__preview_capture_bot_pageviews && ae && (Ke.event = "$bot_pageview", Ke.properties.$browser_type = "bot"), Re && (Ke.properties.$lib_rate_limit_remaining_tokens = Re.remainingTokens);
          const ie = "$feature_flag_called" === ee && !1 === Ke.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == je ? void 0 : je.$set) && !ie && (Ke.$set = null == je ? void 0 : je.$set);
          const Ae = vj(null == Qe ? void 0 : Qe.$set) ? Qe.$set : void 0,
            we = pj(null == Qe ? void 0 : Qe.$unset) ? Qe.$unset : [],
            fe = (null == je ? void 0 : je.$unset) || [],
            Ne = ee => {
              var Qe;
              const le = !!(null == je ? void 0 : je.$set) && ee in je.$set;
              return {
                hasProvided: le || !!Ae && ee in Ae,
                provided: le ? null == je || null === (Qe = je.$set) || void 0 === Qe ? void 0 : Qe[ee] : null == Ae ? void 0 : Ae[ee],
                unset: -1 !== we.indexOf(ee) || -1 !== fe.indexOf(ee)
              }
            },
            Pe = Ne(Be),
            me = Ne(Le),
            pe = [{
              channel: this._facebookClickIdChannel,
              hasProvided: Pe.hasProvided,
              update: this._updateFacebookClickId(null == ne ? void 0 : ne.fbclid, Pe.provided, Pe.hasProvided, Pe.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: me.hasProvided,
              update: this._updateFacebookBrowserId(me.provided, me.hasProvided, me.unset)
            }];
          for (const {
              channel: Be,
              hasProvided: Le,
              update: Te
            }
            of pe) Te && !0 === Ke.properties.$process_person_profile && Te.pending && !Le && !ie && (Ke.$set = mM({
            [Be.property]: Te.value
          }, Ke.$set));
          const ce = null == je ? void 0 : je.$unset;
          ce && (Ke.$unset = ce);
          const ve = ie ? void 0 : this._calculate_set_once_properties(null == je ? void 0 : je.$set_once, ee !== EQ, ee === xQ);
          if (ve && (Ke.$set_once = ve), (null == je ? void 0 : je._noTruncate) || (Se = this.config.properties_string_max_length, Ke = function(ee, Qe) {
              const je = new Set;
              return function ee(le, Me) {
                if (le !== Object(le)) return Qe ? Qe(le) : le;
                if (je.has(le)) return;
                let ae;
                if (je.add(le), pj(le)) ae = [], yR(le, (Qe => {
                  ae.push(ee(Qe))
                }));
                else {
                  const Qe = {};
                  IR(Wj(le) ? kR(le) : le, ((le, Me) => {
                    je.has(le) || (Qe[Me] = ee(le, Me))
                  })), ae = Qe
                }
                return ae
              }(ee)
            }(Ke, (ee => Gj(ee) ? ee.slice(0, Se) : ee))), Ke.timestamp = re, hj(null == je ? void 0 : je.timestamp) || (Ke.properties.$event_time_override_provided = !0, Ke.properties.$event_time_override_system_time = Ye), ie && (Ke.properties = function(ee) {
              let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const je = {},
                le = Qe => {
                  void 0 !== ee[Qe] && (je[Qe] = ee[Qe])
                };
              return fa.forEach(le), Qe.forEach(le), je
            }(Ke.properties, sK)), ee === Fr || ee === gr) {
            const je = null == Qe ? void 0 : Qe[tr],
              le = null == Qe ? void 0 : Qe[Br];
            fK({
              id: je,
              current_iteration: le
            }), Ke.$set = mM(mM({}, Ke.$set), {}, {
              [jK({
                id: je,
                current_iteration: le
              }, ee === gr ? "responded" : "dismissed")]: !0
            })
          } else ee === Gr && (Ke.$set = mM(mM({}, Ke.$set), {}, {
            [zr]: (new Date).toISOString()
          }));
          var Se;
          if (ee === qr) {
            const ee = null == Qe ? void 0 : Qe[Wr];
            ee && (Ke.$set = mM(mM({}, Ke.$set), {}, {
              [`${Jr}/${ee}`]: (new Date).toISOString()
            }))
          }
          const he = mM(mM({}, Ke.properties.$set), Ke.$set);
          if (Sj(he) || this.setPersonPropertiesForFlags(he), !tj(this.config.before_send)) {
            const ee = this._runBeforeSend(Ke);
            if (!ee) return;
            Ke = ee, Ke.uuid = YM(Ke.uuid, jn)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && CK(ee) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const Ge = pe.filter((ee => {
            let {
              channel: Qe,
              update: je
            } = ee;
            var le, Me, ae;
            const Re = null !== (le = null === (Me = Ke.$set) || void 0 === Me ? void 0 : Me[Qe.property]) && void 0 !== le ? le : vj(null === (ae = Ke.properties) || void 0 === ae ? void 0 : ae.$set) ? Ke.properties.$set[Qe.property] : void 0;
            return (null == je ? void 0 : je.pending) && Re === je.value
          }));
          this._internalEventEmitter.emit("eventCaptured", Ke);
          const Fe = null !== (le = null == je ? void 0 : je._url) && void 0 !== le ? le : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            ge = "recordings" === (null == je ? void 0 : je._batchKey) || /\/s\/(?:\?|$)/.test(Fe),
            te = mM(mM(mM({
              method: "POST",
              url: Fe,
              data: Ke,
              compression: "best-available",
              preferSyncCompression: null == je ? void 0 : je.send_instantly,
              timestampMode: ge ? "body" : "capture-body",
              batchKey: null == je ? void 0 : je._batchKey
            }, ge && (null === (Me = Ke.properties) || void 0 === Me ? void 0 : Me.$session_id) ? {
              batchGroup: Ke.properties.$session_id + (Ke.properties.$window_id ? `-${Ke.properties.$window_id}` : "")
            } : {}), (null == je ? void 0 : je.transport) ? {
              transport: je.transport
            } : {}), Ge.length ? {
              fireCallbackOnDrop: !0,
              callback: ee => {
                if (ee.statusCode >= 200 && 300 > ee.statusCode)
                  for (const {
                      channel: Qe,
                      update: je
                    }
                    of Ge) this._markMetaIdentifierDelivered(Qe, je.value)
              }
            } : {});
          if (!this.config.request_batching || je && !(null == je ? void 0 : je._batchKey) || (null == je ? void 0 : je.send_instantly)) {
            var ze;
            let ee;
            !te.transport && !te.callback && Sj(null !== (ze = this.config.request_headers) && void 0 !== ze ? ze : {}) && this._isPageUnloading && (ee = "sendBeacon"), this._send_retriable_request(te, ee)
          } else this._requestQueue.enqueue(te);
          return Ke
        }
        _addCaptureHook(ee) {
          return this.on("eventCaptured", (Qe => ee(Qe.event, Qe)))
        }
        getExtension(ee) {
          var Qe;
          return null === (Qe = this._browserClientAdapter) || void 0 === Qe ? void 0 : Qe.getExtension(ee)
        }
        _getBrowserClientAdapter() {
          var ee;
          return null !== (ee = this._browserClientAdapter) && void 0 !== ee ? ee : this._browserClientAdapter = new gK(this)
        }
        _registerExtensionEventProperties(ee) {
          this._extensionEventPropertyProducers.push(ee);
          let Qe = !0;
          return () => {
            if (!Qe) return;
            Qe = !1;
            const je = this._extensionEventPropertyProducers.indexOf(ee); - 1 !== je && this._extensionEventPropertyProducers.splice(je, 1)
          }
        }
        _processCookieIdentityChange() {
          let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var Qe, je, le;
          return !!(null === (Qe = this.persistence) || void 0 === Qe ? void 0 : Qe.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (le = this.sessionPersistence) || void 0 === le || le.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (je = this.featureFlags) || void 0 === je || je.reset(), ee && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(ee, Qe, je, le, ae) {
          if (je = je || new Date, !this.persistence || !this.sessionPersistence) return Qe;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const Re = ae ? void 0 : this.persistence.remove_event_timer(ee);
          let ne = mM({}, Qe);
          if (ne.token = this.config.token, ne.$config_defaults = this.config.defaults, this._inCookielessMode() && (ne[gQ] = !0), "$snapshot" === ee) {
            const ee = mM(mM({}, this.persistence.properties()), this.sessionPersistence.properties());
            return ne.distinct_id = ee.distinct_id, (!Gj(ne.distinct_id) && !Bj(ne.distinct_id) || Fj(ne.distinct_id)) && WR.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), ne
          }
          const Ye = function(ee, Qe, je) {
            let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var ae, Re, ne, Ye;
            if (!aj) return {};
            const re = ee ? [...kY, ...Qe || []] : [],
              [oe, Ke] = Vl(aj),
              [ie, Ae] = function(ee) {
                for (let Qe = 0; eM.length > Qe; Qe++) {
                  const [je, le, Me] = eM[Qe], ae = ee.match(je);
                  if (ae) {
                    const Qe = Me && ee.match(Me) || ae;
                    return [le, (null == Qe ? void 0 : Qe[1]) || ""]
                  }
                }
                return ["", ""]
              }(aj),
              we = function() {
                const ee = "u" > typeof navigator ? navigator : void 0;
                return (null == ee ? void 0 : ee.brave) ? {
                  brave: !0
                } : {}
              }(),
              fe = {};
            hj(je) || (fe.detectGoogleSearchApp = je);
            const Ne = {},
              Pe = null === (ae = navigator) || void 0 === ae || null === (ae = ae.userAgentData) || void 0 === ae ? void 0 : ae.platform,
              me = null === (Re = navigator) || void 0 === Re ? void 0 : Re.maxTouchPoints,
              pe = null == VQ || null === (ne = VQ.screen) || void 0 === ne ? void 0 : ne.width,
              ce = null == VQ || null === (Ye = VQ.screen) || void 0 === Ye ? void 0 : Ye.height,
              ve = null == VQ ? void 0 : VQ.devicePixelRatio;
            hj(Pe) || (Ne.userAgentDataPlatform = Pe), hj(me) || (Ne.maxTouchPoints = me), hj(pe) || (Ne.screenWidth = pe), hj(ce) || (Ne.screenHeight = ce), hj(ve) || (Ne.devicePixelRatio = ve);
            const Se = HR(dR({
              $os: oe,
              $os_version: Ke,
              $browser: Ol(aj, navigator.vendor, we, fe),
              $webview_app: ie,
              $webview_app_version: Ae,
              $device: ul(aj),
              $device_type: Zl(aj, Ne),
              $timezone: JY(),
              $timezone_offset: Mr()
            }), {
              $current_url: bY(le ? oM(null == ej ? void 0 : ej.href) : null == ej ? void 0 : ej.href, re, XY),
              $host: null == ej ? void 0 : ej.host,
              $pathname: null == ej ? void 0 : ej.pathname,
              $raw_user_agent: aj.length > 1e3 ? aj.substring(0, 997) + "..." : aj,
              $browser_version: xl(aj, navigator.vendor, we, fe),
              $browser_language: ZY(),
              $browser_language_prefix: DY(),
              $screen_height: null == VQ ? void 0 : VQ.screen.height,
              $screen_width: null == VQ ? void 0 : VQ.screen.width,
              $viewport_height: null == VQ ? void 0 : VQ.innerHeight,
              $viewport_width: null == VQ ? void 0 : VQ.innerWidth,
              $lib: Me.LIB_NAME,
              $lib_version: Me.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return Me.SDK_DIST_CHANNEL && (Se.$sdk_dist_channel = Me.SDK_DIST_CHANNEL), Se
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: ee,
              windowId: Qe
            } = this.sessionManager.checkAndGetSessionAndWindowId(ae, je.getTime(), !0);
            ne.$session_id = ee, ne.$window_id = Qe
          }
          this.sessionPropsManager && HR(ne, this.sessionPropsManager.getSessionProps());
          try {
            var re;
            if (this.sessionRecording) {
              const Qe = this.sessionRecording.sdkDebugProperties,
                je = !this._replayDebugPropertiesPaused && CK(ee);
              for (const ee in Qe)(je || ij(JK, ee)) && (ne[ee] = Qe[ee])
            }
            ne.$sdk_debug_retry_queue_size = null === (re = this._retryQueue) || void 0 === re ? void 0 : re.length
          } catch (ee) {
            ne.$sdk_debug_error_capturing_properties = String(ee)
          }
          let oe;
          if (this.requestRouter.region === rK && (ne.$lib_custom_api_host = this.config.api_host), oe = "$pageview" !== ee || ae ? "$pageleave" !== ee || ae ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(je) : this.pageViewManager.doPageView(je, le), ne = HR(ne, oe), "$pageview" === ee && DQ && (ne.title = DQ.title), !hj(Re)) {
            const ee = je.getTime() - Re;
            ne.$duration = parseFloat((ee / 1e3).toFixed(3))
          }
          aj && this.config.opt_out_useragent_filter && (ne.$browser_type = this._is_bot() ? "bot" : "browser");
          const Ke = this.persistence.properties(),
            ie = this.sessionPersistence.properties(),
            Ae = ne.$groups,
            we = Ke.$groups;
          vj(Ae) && !Sj(Ae) && (ne.$groups = mM(mM({}, vj(we) ? we : {}), Ae)), IR(["$referrer", "$referring_domain"], (ee => {
            ee in Ke && delete ie[ee]
          }));
          const fe = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const Me of this._extensionEventPropertyProducers.slice()) try {
              HR(fe, Me())
            } catch (ee) {
              WR.error("Failed to produce browser extension event properties", ee)
            }
          ne = HR({}, Ye, Ke, ie, mM(mM({}, fe), ne)), ne.$is_identified = this._isIdentified(), pj(this.config.property_denylist) ? IR(this.config.property_denylist, (function(ee) {
            delete ne[ee]
          })) : WR.error(qK + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const Ne = this.config.sanitize_properties;
          Ne && (WR.error(UK), ne = Ne(ne, ee));
          const Pe = this._hasPersonProcessing();
          return ne.$process_person_profile = Pe, Pe && !ae && this._requirePersonProcessing("_calculate_event_properties"), ne
        }
        _calculate_set_once_properties(ee) {
          let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var le;
          if (!this.persistence || !this._hasPersonProcessing()) return ee;
          if (this._personProcessingSetOncePropertiesSent && !je) return ee;
          const Me = this.persistence.get_initial_props(),
            ae = null === (le = this.sessionPropsManager) || void 0 === le ? void 0 : le.getSetOnceProps();
          let Re = HR({}, Me, ae || {}, ee || {});
          const ne = this.config.sanitize_properties;
          return ne && (WR.error(UK), Re = ne(Re, "$set_once")), Qe && (this._personProcessingSetOncePropertiesSent = !0), Sj(Re) ? void 0 : Re
        }
        register(ee, Qe) {
          var je;
          null === (je = this.persistence) || void 0 === je || je.register(ee, Qe)
        }
        register_once(ee, Qe, je) {
          var le;
          null === (le = this.persistence) || void 0 === le || le.register_once(ee, Qe, je)
        }
        register_for_session(ee) {
          var Qe, je;
          null === (Qe = this.persistence) || void 0 === Qe || Qe.syncCookieProperties(), this._processCookieIdentityChange(), null === (je = this.sessionPersistence) || void 0 === je || je.register(ee), Object.keys(ee).forEach((ee => this._sessionRegisteredPropKeys.add(ee))), this._persistSessionRegisteredPropKeys()
        }
        unregister(ee) {
          var Qe;
          null === (Qe = this.persistence) || void 0 === Qe || Qe.unregister(ee)
        }
        unregister_for_session(ee) {
          var Qe;
          null === (Qe = this.sessionPersistence) || void 0 === Qe || Qe.unregister(ee), this._sessionRegisteredPropKeys.delete(ee), this._persistSessionRegisteredPropKeys()
        }
        _register_single(ee, Qe) {
          this.register({
            [ee]: Qe
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((ee => {
            var Qe;
            null === (Qe = this.sessionPersistence) || void 0 === Qe || Qe.unregister(ee)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var ee;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (ee = this.sessionPersistence) || void 0 === ee ? void 0 : ee._disabled) || !gn._is_supported()) return void gn._remove(this._sessionRegisteredPropertiesStorageKey);
          const Qe = [];
          this._sessionRegisteredPropKeys.forEach((ee => Qe.push(ee))), Qe.length > 0 ? gn._set(this._sessionRegisteredPropertiesStorageKey, Qe) : gn._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(ee, Qe) {
          var je;
          return null === (je = this.featureFlags) || void 0 === je ? void 0 : je.getFeatureFlag(ee, Qe)
        }
        getFeatureFlagPayload(ee) {
          var Qe;
          return null === (Qe = this.featureFlags) || void 0 === Qe ? void 0 : Qe.getFeatureFlagPayload(ee)
        }
        getFeatureFlagResult(ee, Qe) {
          var je;
          return null === (je = this.featureFlags) || void 0 === je ? void 0 : je.getFeatureFlagResult(ee, Qe)
        }
        getAllFeatureFlags() {
          var ee, Qe;
          return null !== (ee = null === (Qe = this.featureFlags) || void 0 === Qe ? void 0 : Qe.getAllFeatureFlags()) && void 0 !== ee ? ee : []
        }
        isFeatureEnabled(ee, Qe) {
          var je, le;
          return null !== (je = null === (le = this.featureFlags) || void 0 === le ? void 0 : le.isFeatureEnabled(ee, Qe)) && void 0 !== je ? je : null == Qe ? void 0 : Qe.defaultValue
        }
        reloadFeatureFlags() {
          var ee;
          null === (ee = this.featureFlags) || void 0 === ee || ee.reloadFeatureFlags()
        }
        updateFlags(ee, Qe, je) {
          var le;
          null === (le = this.featureFlags) || void 0 === le || le.updateFlags(ee, Qe, je)
        }
        updateEarlyAccessFeatureEnrollment(ee, Qe, je) {
          var le;
          null === (le = this.featureFlags) || void 0 === le || le.updateEarlyAccessFeatureEnrollment(ee, Qe, je)
        }
        getEarlyAccessFeatures(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            je = arguments.length > 2 ? arguments[2] : void 0;
          var le;
          return null === (le = this.featureFlags) || void 0 === le ? void 0 : le.getEarlyAccessFeatures(ee, Qe, je)
        }
        on(ee, Qe) {
          return this._internalEventEmitter.on(ee, Qe)
        }
        onFeatureFlags(ee) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(ee) : (ee([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(ee) {
          return this.surveys ? this.surveys.onSurveysLoaded(ee) : (ee([], {
            isLoaded: !1,
            error: TK
          }), () => {})
        }
        onSessionId(ee) {
          var Qe, je;
          return null !== (Qe = null === (je = this.sessionManager) || void 0 === je ? void 0 : je.onSessionId(ee)) && void 0 !== Qe ? Qe : () => {}
        }
        getSurveys(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(ee, Qe) : ee([], {
            isLoaded: !1,
            error: TK
          })
        }
        getActiveMatchingSurveys(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(ee, Qe) : ee([], {
            isLoaded: !1,
            error: TK
          })
        }
        onActiveMatchingSurveysChanged(ee) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(ee) : (ee([], {
            isLoaded: !1,
            error: TK
          }), () => {})
        }
        renderSurvey(ee, Qe) {
          var je;
          null === (je = this.surveys) || void 0 === je || je.renderSurvey(ee, Qe)
        }
        displaySurvey(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PK;
          var je;
          null === (je = this.surveys) || void 0 === je || je.displaySurvey(ee, Qe)
        }
        cancelPendingSurvey(ee) {
          var Qe;
          null === (Qe = this.surveys) || void 0 === Qe || Qe.cancelPendingSurvey(ee)
        }
        canRenderSurvey(ee) {
          var Qe, je;
          return null !== (Qe = null === (je = this.surveys) || void 0 === je ? void 0 : je.canRenderSurvey(ee)) && void 0 !== Qe ? Qe : {
            visible: !1,
            disabledReason: TK
          }
        }
        canRenderSurveyAsync(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var je, le;
          return null !== (je = null === (le = this.surveys) || void 0 === le ? void 0 : le.canRenderSurveyAsync(ee, Qe)) && void 0 !== je ? je : Promise.resolve({
            visible: !1,
            disabledReason: TK
          })
        }
        _validateIdentifyId(ee) {
          return !ee || Fj(ee) ? (WR.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === ee ? (WR.critical(`The string "${ee}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(ee.toLowerCase()) && !["undefined", "null"].includes(ee.toLowerCase()) || (WR.critical(`The string "${ee}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(ee, Qe, je) {
          if (!this.__loaded || !this.persistence) return WR.uninitializedWarning("posthog.identify");
          if (Bj(ee) && (ee = ee.toString(), WR.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(ee)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const le = this.get_distinct_id(),
            Me = this.persistence.syncCookieProperties() && this.get_distinct_id() !== le,
            ae = this._processCookieIdentityChange(!1),
            Re = this.persistence._beginCookieSyncSuppression();
          let ne = !1;
          try {
            const le = this.get_distinct_id();
            this.register({
              $user_id: ee
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: le
            }, ""), ee !== le && ee !== this.get_property("__alias") && (this.unregister(ge), this.register({
              distinct_id: ee
            }));
            const Re = (this.persistence.get_property("$user_state") || "anonymous") === sQ,
              re = ee !== le,
              oe = !re && Re;
            if (re && Re) {
              var Ye;
              const Me = this.config.reuseAnonymousId ? {
                distinct_id: ee
              } : {
                distinct_id: ee,
                $anon_distinct_id: le
              };
              this.persistence.set_property(mQ, bQ), this.setPersonPropertiesForFlags({
                $set: Qe || {},
                $set_once: je || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", Me, {
                $set: Qe || {},
                $set_once: je || {}
              }) && (this._cachedPersonProperties = YK(ee, Qe, je)), null === (Ye = this.featureFlags) || void 0 === Ye || Ye.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : le)
            } else if (oe) {
              this.persistence.set_property(mQ, bQ);
              const le = Qe || {},
                Me = je || {};
              this.setPersonPropertiesForFlags({
                $set: le,
                $set_once: Me
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: le,
                $set_once: Me
              }) && (this._cachedPersonProperties = YK(ee, Qe, je))
            } else(Qe || je) && this.setPersonProperties(Qe, je);
            re || Me || ae ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(Ne)) : oe && (Qe || je) && this.reloadFeatureFlags(), ne = !0
          } finally {
            Re && this.persistence._endCookieSyncSuppression(ne)
          }
        }
        setPersonProperties(ee, Qe) {
          if (!ee && !Qe) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const je = YK(this.get_distinct_id(), ee, Qe);
          this._cachedPersonProperties !== je ? (this.setPersonPropertiesForFlags({
            $set: ee || {},
            $set_once: Qe || {}
          }, !0), this.capture("$set", {
            $set: ee || {},
            $set_once: Qe || {}
          }) && (this._cachedPersonProperties = je)) : WR.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(ee) {
          var Qe;
          const je = (pj(ee) ? ee : [ee]).filter((ee => Gj(ee) && ee.length > 0));
          0 !== je.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (Qe = this.featureFlags) || void 0 === Qe || Qe.unsetPersonPropertiesForFlags(je, !0), this.capture("$set", {
            $unset: je
          }), this._cachedPersonProperties = null)
        }
        group(ee, Qe, je) {
          var le;
          if (!ee || !Qe) return void WR.error("posthog.group requires a group type and group key");
          null === (le = this.persistence) || void 0 === le || le.syncCookieProperties(), this._processCookieIdentityChange();
          const Me = this.getGroups(),
            ae = Me[ee] !== Qe;
          if (ae && this.resetGroupPropertiesForFlags(ee), this.register({
              $groups: mM(mM({}, Me), {}, {
                [ee]: Qe
              })
            }), (ae || je) && this._hasPersonProcessing()) {
            const le = {
              $group_type: ee,
              $group_key: Qe
            };
            je && (le.$group_set = je), this.capture(EQ, le)
          }
          je && this.setGroupPropertiesForFlags({
            [ee]: je
          }), ae && !je && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(ee) {
          let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var je;
          null === (je = this.featureFlags) || void 0 === je || je.setPersonPropertiesForFlags(ee, Qe)
        }
        resetPersonPropertiesForFlags() {
          let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var Qe;
          null === (Qe = this.featureFlags) || void 0 === Qe || Qe.resetPersonPropertiesForFlags(ee)
        }
        setGroupPropertiesForFlags(ee) {
          let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var je;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (je = this.featureFlags) || void 0 === je || je.setGroupPropertiesForFlags(ee, Qe))
        }
        resetGroupPropertiesForFlags(ee) {
          var Qe;
          null === (Qe = this.featureFlags) || void 0 === Qe || Qe.resetGroupPropertiesForFlags(ee)
        }
        reset(ee) {
          const Qe = Lj(ee) ? ee : null == ee ? void 0 : ee.resetDeviceID,
            je = Lj(ee) || null == ee ? void 0 : ee.bootstrap;
          this._reset(Qe, !1, je)
        }
        _reset(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            je = arguments.length > 2 ? arguments[2] : void 0;
          var le, Me, ae, Re, ne, Ye;
          if (WR.info("reset"), !this.__loaded) return WR.uninitializedWarning("posthog.reset");
          const re = null == je ? void 0 : je.sessionID;
          this.config.bootstrap = je || (null === (le = this._originalUserConfig) || void 0 === le ? void 0 : le.bootstrap) || {}, null === (Me = this.featureFlags) || void 0 === Me || null === (ae = Me.updateConfig) || void 0 === ae || ae.call(Me, this.config, this._shouldDisableFlags());
          const oe = this.get_property(Ge),
            Ke = this.get_property(Fe),
            ie = this.get_property(ke);
          null === (Re = this.sessionRecording) || void 0 === Re || Re.flushBeforeIdentityReset();
          const Ae = this.is_capturing();
          Qe || this.consent.reset(), Qe || !Ae || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const we = null === (ne = this.persistence) || void 0 === ne || null === (Ye = ne._beginCookieSyncSuppression) || void 0 === Ye ? void 0 : Ye.call(ne),
            fe = this._isConsentTransition;
          this._isConsentTransition = fe || Qe;
          let Ne = !1;
          try {
            var Pe, me, pe, ce, ve, Se, he, ge, te, Be, ze, Le, Te;
            if (null === (Pe = this.persistence) || void 0 === Pe || Pe.clear(), null === (me = this.sessionPersistence) || void 0 === me || me.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), hj(ie) || null === (Be = this.persistence) || void 0 === Be || Be.register({
                $session_recording_remote_config: ie
              }), null === (pe = this.surveys) || void 0 === pe || pe.reset(), null === (ce = this.featureFlags) || void 0 === ce || ce.reset(), null === (ve = this.conversations) || void 0 === ve || ve.reset(), null === (Se = this.logs) || void 0 === Se || Se.reset(), null === (he = this.metrics) || void 0 === he || he.reset(), null === (ge = this.persistence) || void 0 === ge || ge.set_property("$user_state", "anonymous"), null === (te = this.sessionManager) || void 0 === te || te.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: FQ,
              $device_id: null
            }, "");
            else {
              const Qe = this.config.get_device_id(jn());
              this.register_once({
                distinct_id: Qe,
                $device_id: ee ? Qe : oe
              }, ""), ee || hj(Ke) || this.register({
                [Fe]: Ke
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), je && (je.distinctID && !this._inCookielessMode() && (null === (Te = this.persistence) || void 0 === Te || Te.set_property("$user_state", je.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: je.distinctID
              })), null === (ze = this.featureFlags) || void 0 === ze || ze.initialize(), !tj(re) && !(null === (Le = this.sessionManager) || void 0 === Le ? void 0 : Le.setBootstrapSessionId(re, !0)))) {
              const ee = mM({}, je);
              delete ee.sessionID, this.config.bootstrap = ee
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, Ne = !0
          } finally {
            var Ue, qe;
            this._isConsentTransition = fe, we && (null === (Ue = this.persistence) || void 0 === Ue || null === (qe = Ue._endCookieSyncSuppression) || void 0 === qe || qe.call(Ue, Ne))
          }
          this.reloadFeatureFlags()
        }
        shutdown(ee) {
          var Qe = this;
          return dj((function*() {
            if (!Qe.__loaded) return void WR.uninitializedWarning("posthog.shutdown");
            Qe._isShutdown = !0, clearTimeout(Qe._extensionInitTimeout), Qe._extensionInitTimeout = void 0;
            const ee = Qe._featureFlagsReloadingUnsubscribe;
            Qe._featureFlagsReloadingUnsubscribe = void 0;
            for (const je of [() => {
                var ee;
                return null === (ee = Qe.sessionRecording) || void 0 === ee ? void 0 : ee.dispose()
              }, () => {
                var ee;
                return null === (ee = Qe.logs) || void 0 === ee ? void 0 : ee.flushLogs("sendBeacon")
              }, () => {
                var ee;
                return null === (ee = Qe.metrics) || void 0 === ee ? void 0 : ee.flush("sendBeacon")
              }, () => {
                var ee;
                return null === (ee = Qe.metrics) || void 0 === ee ? void 0 : ee.dispose()
              }, () => {
                var ee;
                return null === (ee = Qe.logs) || void 0 === ee ? void 0 : ee.dispose()
              }, () => {
                var ee;
                return null === (ee = Qe.surveys) || void 0 === ee ? void 0 : ee.dispose()
              }, () => {
                var ee;
                return null === (ee = Qe.autocapture) || void 0 === ee ? void 0 : ee.dispose()
              }, () => null == ee ? void 0 : ee(), () => {
                var ee;
                return null === (ee = Qe._requestQueue) || void 0 === ee ? void 0 : ee.unload()
              }, () => {
                var ee;
                return null === (ee = Qe._retryQueue) || void 0 === ee ? void 0 : ee.unload()
              }, () => {
                var ee;
                return null === (ee = Qe.featureFlags) || void 0 === ee ? void 0 : ee.destroy()
              }, () => {
                var ee;
                return null === (ee = Qe.persistence) || void 0 === ee ? void 0 : ee.destroy()
              }, () => {
                var ee;
                return null === (ee = Qe.sessionPersistence) || void 0 === ee ? void 0 : ee.destroy()
              }]) try {
              const ee = je();
              ee && cj(ee.then) && ee.then(void 0, (ee => {
                WR.error("Error during shutdown", ee)
              }))
            } catch (ee) {
              WR.error("Error during shutdown", ee)
            }
          }))()
        }
        setIdentity(ee, Qe) {
          var je;
          delete this.config.identity_claims, this.config.identity_distinct_id = ee, this.config.identity_hash = Qe, this.alias(ee), null === (je = this.conversations) || void 0 === je || je._onIdentityChanged()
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
          var ee, Qe;
          return null !== (ee = null === (Qe = this.sessionManager) || void 0 === Qe ? void 0 : Qe.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== ee ? ee : ""
        }
        get_session_replay_url(ee) {
          if (!this.sessionManager) return "";
          const {
            sessionId: Qe,
            sessionStartTimestamp: je
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let le = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${Qe}`);
          if ((null == ee ? void 0 : ee.withTimestamp) && je) {
            var Me;
            const Qe = null !== (Me = ee.timestampLookBack) && void 0 !== Me ? Me : 10;
            if (!je) return le;
            le += `?t=${Math.max(Math.floor(((new Date).getTime()-je)/1e3)-Qe,0)}`
          }
          return le
        }
        alias(ee, Qe) {
          return ee === this.get_property("$people_distinct_id") ? (WR.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (hj(Qe) && (Qe = this.get_distinct_id()), ee !== Qe ? (this._register_single(ge, ee), this.capture("$create_alias", {
            alias: ee,
            distinct_id: Qe
          })) : (WR.warn("alias matches current distinct_id - skipping api call."), this.identify(ee), -1)) : void 0
        }
        set_config(ee) {
          const Qe = mM({}, this.config);
          if (vj(ee)) {
            var je, le, Me, Re, ne, Ye, re, oe, Ke, ie, Ae, we, fe, Ne;
            HR(this.config, XK(ee));
            const ve = this._is_persistence_disabled();
            if (this.persistence) {
              const ee = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var Pe, me;
              if (ee && this.sessionPersistence !== this.persistence && (null === (Pe = this.sessionPersistence) || void 0 === Pe || Pe.remove(), null === (me = this.sessionPersistence) || void 0 === me || me.destroy()), this.persistence.update_config(this.config, Qe, ve), ee) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new Pr(mM(mM({}, this.config), {}, {
                persistence: "sessionStorage"
              }), ve, !1);
              else {
                var pe;
                null === (pe = this.sessionPersistence) || void 0 === pe || pe.update_config(mM(mM({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), mM(mM({}, Qe), {}, {
                  persistence: "sessionStorage"
                }), ve)
              }
            }
            const Se = this._checkLocalStorageForDebug(this.config.debug);
            var ce;
            Lj(Se) && (this.config.debug = Se), Lj(this.config.debug) && (this.config.debug ? (ae.DEBUG = !0, Kn._is_supported() && Kn._set("ph_debug", !0), WR.info("set_config", {
              config: ee,
              oldConfig: Qe,
              newConfig: mM({}, this.config)
            })) : (ae.DEBUG = !1, Kn._is_supported() && Kn._remove("ph_debug"))), null === (je = this.featureFlags) || void 0 === je || null === (le = je.updateConfig) || void 0 === le || le.call(je, this.config, this._shouldDisableFlags()), null === (Me = this.exceptionObserver) || void 0 === Me || Me.onConfigChange(), null === (Re = this.exceptions) || void 0 === Re || Re.onConfigChange(), null === (ne = this.metrics) || void 0 === ne || ne.onConfigChange(), null === (Ye = this.webMCP) || void 0 === Ye || Ye.startIfEnabled(), null === (re = this.sessionRecording) || void 0 === re || re.startIfEnabledOrStop(), null === (oe = this.tracingHeaders) || void 0 === oe || oe.startIfEnabledOrStop(), null === (Ke = this.autocapture) || void 0 === Ke || Ke.startIfEnabled(), null === (ie = this.heatmaps) || void 0 === ie || ie.startIfEnabled(), ("capture_pageview" in ee || "disable_capture_url_hashes" in ee) && (null === (ce = this.historyAutocapture) || void 0 === ce || ce.startIfEnabledOrStop()), null === (Ae = this.exceptionObserver) || void 0 === Ae || Ae.startIfEnabledOrStop(), null === (we = this.deadClicksAutocapture) || void 0 === we || we.startIfEnabledOrStop(), null === (fe = this.surveys) || void 0 === fe || fe.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (Ne = this.externalIntegrations) || void 0 === Ne || Ne.startIfEnabledOrStop(), !Qe.segment && this.config.segment && this.persistence && FY(this, zK, !1)
          }
        }
        _overrideSDKInfo(ee, Qe) {
          ae.LIB_NAME = ee, ae.LIB_VERSION = Qe
        }
        startSessionRecording(ee) {
          const Qe = !0 === ee,
            je = {
              sampling: Qe || !!(null == ee ? void 0 : ee.sampling),
              linked_flag: Qe || !!(null == ee ? void 0 : ee.linked_flag),
              url_trigger: Qe || !!(null == ee ? void 0 : ee.url_trigger),
              event_trigger: Qe || !!(null == ee ? void 0 : ee.event_trigger)
            };
          var le, Me, ae, Re, ne;
          Object.values(je).some(Boolean) && (null === (le = this.sessionManager) || void 0 === le || le.checkAndGetSessionAndWindowId(), je.sampling && (null === (Me = this.sessionRecording) || void 0 === Me || Me.overrideSampling()), je.linked_flag && (null === (ae = this.sessionRecording) || void 0 === ae || ae.overrideLinkedFlag()), je.url_trigger && (null === (Re = this.sessionRecording) || void 0 === Re || Re.overrideTrigger("url")), je.event_trigger && (null === (ne = this.sessionRecording) || void 0 === ne || ne.overrideTrigger("event"))), this.set_config({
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
        captureException(ee, Qe) {
          try {
            if (!this.exceptions) return;
            const je = this.exceptions.buildProperties(ee, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(mM(mM({}, je), Qe))
          } catch (ee) {
            return
          }
        }
        addExceptionStep(ee, Qe) {
          var je;
          null === (je = this.exceptions) || void 0 === je || je.addExceptionStep(ee, Qe)
        }
        captureLog(ee) {
          var Qe;
          null === (Qe = this.logs) || void 0 === Qe || Qe.captureLog(ee)
        }
        get logger() {
          var Qe, je;
          return null !== (Qe = null === (je = this.logs) || void 0 === je ? void 0 : je.logger) && void 0 !== Qe ? Qe : ee._noopLogger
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
          var Qe, je;
          return null !== (Qe = null === (je = this.toolbar) || void 0 === je ? void 0 : je.loadToolbar(ee)) && void 0 !== Qe && Qe
        }
        get_property(ee) {
          var Qe;
          return null === (Qe = this.persistence) || void 0 === Qe ? void 0 : Qe.props[ee]
        }
        getSessionProperty(ee) {
          var Qe;
          return null === (Qe = this.sessionPersistence) || void 0 === Qe ? void 0 : Qe.props[ee]
        }
        toString() {
          var ee;
          let Qe = null !== (ee = this.config.name) && void 0 !== ee ? ee : bK;
          return Qe !== bK && (Qe = "posthog." + Qe), Qe
        }
        _isIdentified() {
          var ee, Qe;
          return "identified" === (null === (ee = this.persistence) || void 0 === ee ? void 0 : ee.get_property("$user_state")) || "identified" === (null === (Qe = this.sessionPersistence) || void 0 === Qe ? void 0 : Qe.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var ee, Qe;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && Sj(this.getGroups()) && !(null === (ee = this.persistence) || void 0 === ee || null === (ee = ee.props) || void 0 === ee ? void 0 : ee.__alias) && !(null === (Qe = this.persistence) || void 0 === Qe || null === (Qe = Qe.props) || void 0 === Qe ? void 0 : Qe.$epp))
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
          return "never" === this.config.person_profiles ? (WR.error(ee + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(GQ, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const ee = this.consent.isOptedOut();
          return this.config.disable_persistence || ee && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var ee, Qe;
          const je = this._is_persistence_disabled();
          var le, Me, ae;
          return this.is_capturing() || null === (le = this.logs) || void 0 === le || le._onOptOut(), (null === (ee = this.persistence) || void 0 === ee ? void 0 : ee._disabled) !== je && (null === (Me = this.persistence) || void 0 === Me || Me.set_disabled(je)), (null === (Qe = this.sessionPersistence) || void 0 === Qe ? void 0 : Qe._disabled) !== je && (null === (ae = this.sessionPersistence) || void 0 === ae || ae.set_disabled(je)), this._persistSessionRegisteredPropKeys(), je
        }
        opt_in_capturing(Qe) {
          var je;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var le, Me, ae, Re, ne, Ye;
              null === (le = this.sessionRecording) || void 0 === le || le.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (Me = this.sessionManager) || void 0 === Me || Me.destroy(), null === (ae = this.pageViewManager) || void 0 === ae || ae.destroy(), this.sessionManager = new Do(this), this.pageViewManager = new zY(this), this.persistence && (this.sessionPropsManager = new Eo(this, this.sessionManager, this.persistence));
              const Qe = null !== (Re = null === (ne = this.config.__extensionClasses) || void 0 === ne ? void 0 : ne.sessionRecording) && void 0 !== Re ? Re : null === (Ye = ee.__defaultExtensionClasses) || void 0 === Ye ? void 0 : Ye.sessionRecording;
              var re, oe;
              Qe && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new Qe(this)), this._lastRemoteConfig && (null === (re = this.sessionRecording) || void 0 === re || null === (oe = re.onRemoteConfig) || void 0 === oe || oe.call(re, this._lastRemoteConfig)))
            }
            var Ke, ie;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (je = this.sessionRecording) || void 0 === je || je.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (Ke = this.surveys) || void 0 === Ke || Ke.loadIfEnabled()), (hj(null == Qe ? void 0 : Qe.captureEventName) || (null == Qe ? void 0 : Qe.captureEventName)) && this.capture(null !== (ie = null == Qe ? void 0 : Qe.captureEventName) && void 0 !== ie ? ie : "$opt_in", null == Qe ? void 0 : Qe.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else WR.warn(LK)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : WR.warn(LK)
        }
        _enterCookielessMode() {
          var ee, Qe;
          const je = this.sessionRecording;
          null == je || je.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: FQ,
            $device_id: null
          }), this._removeExtension(je), this.sessionRecording = void 0, null === (ee = this.sessionManager) || void 0 === ee || ee.destroy(), null === (Qe = this.pageViewManager) || void 0 === Qe || Qe.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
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
          return ZQ ? eK(ZQ, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          DQ && ("visible" === DQ.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(OQ, {
            title: DQ.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (DQ.removeEventListener(ve, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), xR(DQ, ve, this._visibilityStateListener)))
        }
        debug(ee) {
          !1 === ee ? (null == VQ || VQ.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == VQ || VQ.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const ee = this._originalUserConfig || {};
          return "advanced_disable_flags" in ee ? !!ee.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (WR.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(ee, Qe, je, le, Me) {
            const ae = Qe in ee && !tj(ee[Qe]),
              Re = je in ee && !tj(ee[je]);
            return ae ? ee[Qe] : !!Re && (Me && Me.warn(`Config field '${je}' is deprecated. Please use '${Qe}' instead. The old field will be removed in a future major version.`), ee[je])
          }(ee, "advanced_disable_flags", "advanced_disable_decide", 0, WR)
        }
        _runBeforeSend(ee) {
          var Qe;
          if (tj(this.config.before_send)) return ee;
          const je = Object.keys(null !== (Qe = ee.properties) && void 0 !== Qe ? Qe : {}).filter(Uj),
            le = pj(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let Me = ee;
          for (const ae of le) try {
            if (Me = ae(Me), tj(Me)) {
              const Qe = `Event '${ee.event}' was rejected in beforeSend function`;
              return Tj(ee.event) ? WR.warn(`${Qe}. This can cause unexpected behavior.`) : WR.info(Qe), null
            }
            Me.properties && !Sj(Me.properties) || WR.warn(`Event '${ee.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (Qe) {
            return WR.error(`Error in beforeSend function for event '${ee.event}':`, Qe), null
          }
          for (const ae of je)
            if (Me.properties && tj(Me.properties[ae])) return WR.warn(`Event '${ee.event}' had its '${ae}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return Me
        }
        getPageViewId() {
          var ee;
          return null === (ee = this.pageViewManager._currentPageview) || void 0 === ee ? void 0 : ee.pageViewId
        }
        captureTraceFeedback(ee, Qe) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(ee),
            $ai_feedback_text: Qe
          })
        }
        captureTraceMetric(ee, Qe, je) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(ee),
            $ai_metric_name: Qe,
            $ai_metric_value: String(je)
          })
        }
        _checkLocalStorageForDebug(ee) {
          const Qe = Lj(ee) && !ee,
            je = Kn._is_supported() && "true" === Kn._get("ph_debug");
          return !Qe && (!!je || ee)
        }
      };
    EK.__defaultExtensionClasses = {}, EK._noopLogger = (() => {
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
      function(ee, Qe) {
        for (let je = 0; Qe.length > je; je++) ee.prototype[Qe[je]] = bR(ee.prototype[Qe[je]])
      }(EK, ["identify"]);
    var VK = class {
      constructor(ee) {
        this.disabled = !1 === ee;
        const Qe = vj(ee) ? ee : {};
        this.thresholdPx = Qe.threshold_px || 30, this.timeoutMs = Qe.timeout_ms || 1e3, this.clickCount = Qe.click_count || 3, this.clicks = []
      }
      isRageClick(ee, Qe, je) {
        if (this.disabled) return !1;
        const le = this.clicks[this.clicks.length - 1];
        if (le && Math.abs(ee - le.x) + Math.abs(Qe - le.y) < this.thresholdPx && this.timeoutMs > je - le.timestamp) {
          if (this.clicks.push({
              x: ee,
              y: Qe,
              timestamp: je
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: ee,
          y: Qe,
          timestamp: je
        }];
        return !1
      }
    };
    const uK = "$copy_autocapture",
      ZK = CR("[AutoCapture]");

    function DK(ee, Qe) {
      return Qe.length > ee ? Qe.slice(0, ee) + "..." : Qe
    }

    function ei(ee) {
      if (ee.previousElementSibling) return ee.previousElementSibling;
      let Qe = ee;
      do {
        Qe = Qe.previousSibling
      } while (Qe && !Ln(Qe));
      return Qe
    }
    var Qi = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(ee) {
          var Qe;
          if (!RY(ee)) return !0;
          const je = null !== (Qe = this._refreshConfig().css_selector_ignorelist) && void 0 !== Qe ? Qe : On,
            le = new Set;
          let Me = ee;
          for (; Me;) {
            if (le.size >= 1e3 || le.has(Me)) return !0;
            le.add(Me);
            const ee = Me,
              Qe = Cn(ee);
            if (ij(Qe, "ph-no-capture") || ij(Qe, "ph-sensitive") || nY(ee) || je.some((Qe => bn(ee, Qe)))) return !0;
            const ae = Me.parentNode;
            Me = qn(ae) ? ae.host : ae && Ln(ae) ? ae : null
          }
          return !1
        }
        _trackPointer(ee) {
          if (!this.isEnabled || "pointercancel" === ee.type) return void this._clearPointer();
          if ("pointerdown" === ee.type) {
            this._clearPointer();
            const je = Hn(ee);
            var Qe;
            return void(ee.isPrimary && 0 === ee.button && !ee.ctrlKey && je && Ln(je) && (this._pointerDown = {
              target: je,
              excluded: this._isExcludedPointerTarget(je),
              id: ee.pointerId,
              x: ee.clientX,
              y: ee.clientY,
              released: !1,
              distinctId: null === (Qe = this._client) || void 0 === Qe ? void 0 : Qe.distinctId
            }))
          }
          const je = this._pointerDown;
          je && (ee.pointerId !== je.id || Math.abs(ee.clientX - je.x) > 5 || Math.abs(ee.clientY - je.y) > 5 ? this._clearPointer() : "pointerup" === ee.type && (je.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(ee) {
          var Qe;
          const je = this._pointerDown;
          this._clearPointer();
          const le = Hn(ee);
          if ((null == je ? void 0 : je.released) && je.target.isConnected && je.distinctId === (null === (Qe = this._client) || void 0 === Qe ? void 0 : Qe.distinctId) && ee.pointerId === je.id && (ee.detail > 0 || "touch" === ee.pointerType || "pen" === ee.pointerType) && 0 === ee.button && 5 >= Math.abs(ee.clientX - je.x) && 5 >= Math.abs(ee.clientY - je.y) && le && (Tn(le, "html") || Tn(le, "body"))) {
            var Me;
            if (je.excluded) return null;
            const ee = null !== (Me = this._refreshConfig().css_selector_ignorelist) && void 0 !== Me ? Me : On;
            return [le, null == DQ ? void 0 : DQ.documentElement, null == DQ ? void 0 : DQ.body].some((Qe => {
              if (!Qe) return !1;
              const je = Cn(Qe);
              return ij(je, "ph-no-capture") || ij(je, "ph-sensitive") || !RY(Qe) || nY(Qe) || ee.some((ee => bn(Qe, ee)))
            })) ? null : je.target
          }
        }
        constructor(ee) {
          this._configSource = ee, this.name = vK, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new VK(this._config.rageclick), this._elementSelectors = null
        }
        setup(ee) {
          this._compileUrlPatterns(), this._client = ee;
          const Qe = ee.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? Qe.dispose() : (this._remoteConfigSubscription = Qe, this.startIfEnabled())
        }
        dispose() {
          var ee;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (ee = this._remoteConfigSubscription) || void 0 === ee || ee.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var ee, Qe;
          return this._refreshConfig(), this._config.url_allowlist = null === (ee = this._config.url_allowlist) || void 0 === ee ? void 0 : ee.map((ee => new RegExp(ee))), this._config.url_ignorelist = null === (Qe = this._config.url_ignorelist) || void 0 === Qe ? void 0 : Qe.map((ee => new RegExp(ee))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void ZK.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!VQ || !DQ) return;
          const ee = this._domEventHandler = ee => {
            ee = ee || (null == VQ ? void 0 : VQ.event);
            try {
              if ("blur" === ee.type) return void this._clearPointer();
              if (0 === ee.type.indexOf("pointer")) return void this._trackPointer(ee);
              const Qe = "click" === ee.type ? this._recoverClickTarget(ee) : void 0;
              if (gj(Qe)) return;
              this._captureEvent(ee, "$autocapture", Qe)
            } catch (ee) {
              ZK.error("Failed to capture event", ee)
            }
          };
          if (xR(VQ, "blur", ee), xR(DQ, "submit", ee, {
              capture: !0
            }), xR(DQ, "change", ee, {
              capture: !0
            }), xR(DQ, "click", ee, {
              capture: !0
            }), IR(["pointerdown", "pointermove", "pointerup", "pointercancel"], (Qe => {
              xR(DQ, Qe, ee, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const ee = this._copiedTextHandler = ee => {
              ee = ee || (null == VQ ? void 0 : VQ.event);
              try {
                this._captureEvent(ee, uK)
              } catch (ee) {
                ZK.error("Failed to capture clipboard event", ee)
              }
            };
            xR(DQ, "copy", ee, {
              capture: !0
            }), xR(DQ, "cut", ee, {
              capture: !0
            }), xR(DQ, "paste", ee, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == VQ || VQ.removeEventListener("blur", this._domEventHandler), IR(["pointerdown", "pointermove", "pointerup", "pointercancel"], (ee => {
            null == DQ || DQ.removeEventListener(ee, this._domEventHandler, !0)
          })), null == DQ || DQ.removeEventListener("submit", this._domEventHandler, !0), null == DQ || DQ.removeEventListener("change", this._domEventHandler, !0), null == DQ || DQ.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == DQ || DQ.removeEventListener("copy", this._copiedTextHandler, !0), null == DQ || DQ.removeEventListener("cut", this._copiedTextHandler, !0), null == DQ || DQ.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(ee) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !ee.ok) return void this.startIfEnabled();
          const Qe = ee.config;
          Qe.elementsChainAsString && (this._elementsChainAsString = Qe.elementsChainAsString);
          const je = Qe.autocapture_opt_out;
          var le;
          Lj(je) && (null === (le = this._client) || void 0 === le || le.kv.set("$autocapture_disabled_server_side", je), this._isDisabledServerSide = je), this.startIfEnabled()
        }
        setElementSelectors(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          ee.size ? this._elementSelectorsByOwner.set(Qe, new Set(ee)) : this._elementSelectorsByOwner.delete(Qe);
          const je = new Set;
          this._elementSelectorsByOwner.forEach((ee => {
            ee.forEach((ee => je.add(ee)))
          })), this._elementSelectors = je
        }
        getElementSelectors(ee, Qe) {
          var je;
          const le = [];
          return null === (je = this._elementSelectors) || void 0 === je || je.forEach((je => {
            const Me = null == DQ ? void 0 : DQ.querySelectorAll(je);
            null == Me || Me.forEach((Me => {
              ee !== Me && Qe !== Me || ij(le, je) || le.push(je)
            }))
          })), le
        }
        get isEnabled() {
          var ee, Qe;
          if (this._disposed) return !1;
          const je = null === (ee = this._client) || void 0 === ee ? void 0 : ee.kv.get(qe),
            le = this._isDisabledServerSide,
            Me = this._refreshConfig();
          if (!Me.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const ae = Me.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (gj(le) && !Lj(je) && !ae) return !1;
          const Re = null !== (Qe = this._isDisabledServerSide) && void 0 !== Qe ? Qe : !!je;
          return !!Me.enabled && !Re
        }
        _captureEvent(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            je = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let le = je || Hn(ee);
          Un(le) && (le = le.parentNode || null);
          const Me = this._compileUrlPatterns();
          var ae;
          "$autocapture" === Qe && "click" === ee.type && ee instanceof MouseEvent && Me.rageclick && (null === (ae = this.rageclicks) || void 0 === ae ? void 0 : ae.isRageClick(ee.clientX, ee.clientY, ee.timeStamp || (new Date).getTime())) && lY(le, Me.rageclick) && this._captureEvent(ee, "$rageclick", je);
          const Re = Qe === uK,
            ne = Re ? mM(mM({}, Me), {}, {
              dom_event_allowlist: void 0
            }) : Me;
          if (le && function(ee, Qe, je, le, Me, ae) {
              var Re;
              if (!VQ || MY(ee)) return !1;
              if ((null == je ? void 0 : je.url_allowlist) && !Wn(je.url_allowlist, ae)) return !1;
              if ((null == je ? void 0 : je.url_ignorelist) && Wn(je.url_ignorelist, ae)) return !1;
              if (null == je ? void 0 : je.dom_event_allowlist) {
                const ee = je.dom_event_allowlist;
                if (ee && !ee.some((ee => Qe.type === ee))) return !1
              }
              const {
                parentIsUsefulElement: ne,
                targetElementList: Ye
              } = aY(ee, le);
              if (! function(ee, Qe) {
                  const je = null == Qe ? void 0 : Qe.element_allowlist;
                  if (hj(je)) return !0;
                  for (const le of ee)
                    if (je.some((ee => le.tagName.toLowerCase() === ee))) return !0;
                  return !1
                }(Ye, je)) return !1;
              if (!dn(Ye, null == je ? void 0 : je.css_selector_allowlist)) return !1;
              if (dn(Ye, null !== (Re = null == je ? void 0 : je.css_selector_ignorelist) && void 0 !== Re ? Re : On)) return !1;
              try {
                const je = VQ.getComputedStyle(ee);
                if (je && "pointer" === je.getPropertyValue("cursor") && "click" === Qe.type) return !0
              } catch (ee) {}
              const re = ee.tagName.toLowerCase();
              switch (re) {
                case "html":
                  return !1;
                case "form":
                  return (Me || ["submit"]).indexOf(Qe.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (Me || ["change", "click"]).indexOf(Qe.type) >= 0;
                default:
                  return ne ? (Me || ["click"]).indexOf(Qe.type) >= 0 : (Me || ["click"]).indexOf(Qe.type) >= 0 && (sn.indexOf(re) > -1 || "true" === ee.getAttribute("contenteditable"))
              }
            }(le, ee, ne, Re, Re ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: Me.getCurrentUrl
              }
            })) {
            var Ye;
            const {
              props: je,
              explicitNoCapture: ae,
              target: Re
            } = function(ee, Qe) {
              let {
                e: je,
                maskAllElementAttributes: le,
                maskAllText: Me,
                elementAttributeIgnoreList: ae,
                elementsChainAsString: Re,
                disableCaptureUrlHashes: ne
              } = Qe;
              var Ye, re;
              if (!Ln(ee)) return {
                props: {}
              };
              const oe = [ee],
                Ke = new Set([ee]);
              let ie = ee;
              for (; ie.parentNode && !Tn(ie, "body") && 1e3 > oe.length;)
                if (qn(ie.parentNode)) {
                  const ee = ie.parentNode.host;
                  if (Ke.has(ee)) break;
                  Ke.add(ee), oe.push(ee), ie = ee
                } else {
                  if (!Ln(ie.parentNode)) break;
                  if (Ke.has(ie.parentNode)) break;
                  Ke.add(ie.parentNode), oe.push(ie.parentNode), ie = ie.parentNode
                } const Ae = "click" === je.type && "http://www.w3.org/2000/svg" === ee.namespaceURI ? oe.findIndex((ee => Tn(ee, "button") || Tn(ee, "a"))) : -1;
              Ae > 0 && (Me = Me || oe.slice(0, Ae + 1).some((ee => !RY(ee) || nY(ee))));
              const we = [],
                fe = {};
              let Ne, Pe = !1,
                me = !1;
              if (IR(oe, (ee => {
                  const Qe = RY(ee);
                  if (Tn(ee, "a") && !le && !(null == ae ? void 0 : ae.includes("href"))) {
                    const je = ee.getAttribute("href");
                    Pe = !!(Qe && je && fY(je)) && (ne ? oM(je) : je)
                  }
                  ij(Cn(ee), "ph-no-capture") && (me = !0), we.push(function(ee, Qe, je, le) {
                    let Me = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const ae = ee.tagName.toLowerCase(),
                      Re = {
                        tag_name: ae
                      };
                    sn.indexOf(ae) > -1 && !je && (Re.$el_text = "a" === ae.toLowerCase() || "button" === ae.toLowerCase() ? DK(1024, NY(ee)) : DK(1024, In(ee)));
                    const ne = Cn(ee);
                    Qe || (null == le ? void 0 : le.includes("class")) || 0 >= ne.length || (Re.classes = ne.filter((function(ee) {
                      return "" !== ee
                    }))), IR(ee.attributes, (function(je) {
                      var ae;
                      if ((!nY(ee) || -1 !== ["name", "id", "class", "aria-label"].indexOf(je.name)) && !(null == le ? void 0 : le.includes(je.name)) && !Qe && fY(je.value) && (!Gj(ae = je.name) || "_ngcontent" !== ae.substring(0, 10) && "_nghost" !== ae.substring(0, 7))) {
                        let ee = je.value;
                        "class" === je.name && (ee = Jn(ee).join(" ")), Re["attr__" + je.name] = DK(1024, "href" === je.name && Me ? oM(ee) : ee)
                      }
                    }));
                    let Ye = 1,
                      re = 1,
                      oe = ee;
                    for (; oe = ei(oe);) Ye++, oe.tagName === ee.tagName && re++;
                    return Re.nth_child = Ye, Re.nth_of_type = re, Re
                  }(ee, le, Me, ae, ne)), IR(function(ee) {
                    if (!RY(ee)) return {};
                    const Qe = {};
                    return IR(ee.attributes, (function(ee) {
                      if (ee.name && 0 === ee.name.indexOf("data-ph-capture-attribute")) {
                        const je = ee.name.replace("data-ph-capture-attribute-", ""),
                          le = ee.value;
                        je && le && fY(le) && (Qe[je] = le)
                      }
                    })), Qe
                  }(ee), ((ee, Qe) => {
                    ({}).hasOwnProperty.call(fe, Qe) || (fe[Qe] = ee)
                  }))
                })), me) return {
                props: {},
                explicitNoCapture: me
              };
              if (Ae > 0 && (ee = oe[Ae], we.splice(0, Ae)), Me || (we[0].$el_text = Tn(ee, "a") || Tn(ee, "button") ? NY(ee) : In(ee)), Pe) {
                var pe, ce;
                we[0].attr__href = Pe;
                const ee = null === (pe = HY(Pe)) || void 0 === pe ? void 0 : pe.host,
                  Qe = null == VQ || null === (ce = VQ.location) || void 0 === ce ? void 0 : ce.host;
                ee && Qe && ee !== Qe && (Ne = Pe)
              }
              return {
                props: HR((Se = je.type, {
                  $event_type: Se,
                  $ce_version: 1
                }), Re ? {} : {
                  $elements: we
                }, {
                  $elements_chain: (ve = we, pj(ve) ? function(ee) {
                    return ee.map((ee => {
                      var Qe, je;
                      let le = "";
                      if (ee.tag_name && (le += ee.tag_name), ee.attr_class) {
                        ee.attr_class.sort();
                        for (const Qe of ee.attr_class) le += `.${Qe.replace(/"/g,"")}`
                      }
                      const Me = mM(mM(mM(mM({}, ee.text ? {
                          text: ee.text
                        } : {}), {}, {
                          "nth-child": null !== (Qe = ee.nth_child) && void 0 !== Qe ? Qe : 0,
                          "nth-of-type": null !== (je = ee.nth_of_type) && void 0 !== je ? je : 0
                        }, ee.href ? {
                          href: ee.href
                        } : {}), ee.attr_id ? {
                          attr_id: ee.attr_id
                        } : {}), ee.attributes),
                        ae = {};
                      return sR(Me).sort(((ee, Qe) => {
                        let [je] = ee, [le] = Qe;
                        return function(ee, Qe) {
                          return Qe > ee ? -1 : ee > Qe ? 1 : 0
                        }(je, le)
                      })).forEach((ee => {
                        let [Qe, je] = ee;
                        return ae[mY(Qe.toString())] = mY(je.toString())
                      })), le += ":", le += sR(ae).map((ee => {
                        let [Qe, je] = ee;
                        return `${Qe}="${je}"`
                      })).join(""), le
                    })).join(";")
                  }(function(ee) {
                    return ee.map((ee => {
                      var Qe, je;
                      const le = {
                        text: null === (Qe = ee.$el_text) || void 0 === Qe ? void 0 : Qe.slice(0, 400),
                        tag_name: ee.tag_name,
                        href: null === (je = ee.attr__href) || void 0 === je ? void 0 : je.slice(0, 2048),
                        attr_class: pY(ee),
                        attr_id: ee.attr__id,
                        nth_child: ee.nth_child,
                        nth_of_type: ee.nth_of_type,
                        attributes: {}
                      };
                      return sR(ee).filter((ee => {
                        let [Qe] = ee;
                        return 0 === Qe.indexOf("attr__")
                      })).forEach((ee => {
                        let [Qe, je] = ee;
                        return le.attributes[Qe] = je
                      })), le
                    }))
                  }(ve)) : "")
                }, (null === (Ye = we[0]) || void 0 === Ye ? void 0 : Ye.$el_text) ? {
                  $el_text: null === (re = we[0]) || void 0 === re ? void 0 : re.$el_text
                } : {}, Ne && "click" === je.type ? {
                  $external_click_url: Ne
                } : {}, fe),
                target: ee
              };
              var ve, Se
            }(le, {
              e: ee,
              maskAllElementAttributes: Me.maskAllElementAttributes,
              maskAllText: Me.maskAllText,
              elementAttributeIgnoreList: Me.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: Me.disableCaptureUrlHashes
            });
            if (ae) return !1;
            const ne = this.getElementSelectors(le, Re);
            if (ne && ne.length > 0 && (je.$element_selectors = ne), Qe === uK) {
              const Qe = ee.type || "clipboard";
              if ("paste" !== Qe) {
                var re, oe;
                const ee = null == VQ || null === (re = VQ.getSelection()) || void 0 === re ? void 0 : re.toString(),
                  Qe = yn(ee);
                if (!Qe) return !1;
                je.$selected_content = Qe, je.$clipboard_text_length = null !== (oe = null == ee ? void 0 : ee.length) && void 0 !== oe ? oe : 0
              }
              je.$copy_type = Qe
            }
            return null === (Ye = this._client) || void 0 === Ye || Ye.capture(Qe, je), !0
          }
        }
        isBrowserSupported() {
          return cj(null == DQ ? void 0 : DQ.querySelectorAll)
        }
      },
      ji = class {
        constructor(ee) {
          this._instance = ee
        }
        refresh(ee) {
          const Qe = this._instance.config,
            je = vj(Qe.autocapture) ? Qe.autocapture : void 0;
          ee.enabled = !!Qe.autocapture, ee.rageclick = Qe.rageclick, ee.maskAllElementAttributes = Qe.mask_all_element_attributes, ee.maskAllText = Qe.mask_all_text, ee.disableCaptureUrlHashes = Qe.disable_capture_url_hashes, ee.getCurrentUrl = Qe.get_current_url, ee.remoteRequestsDisabled = this._instance._shouldDisableFlags(), ee.url_allowlist = null == je ? void 0 : je.url_allowlist, ee.url_ignorelist = null == je ? void 0 : je.url_ignorelist, ee.dom_event_allowlist = null == je ? void 0 : je.dom_event_allowlist, ee.element_allowlist = null == je ? void 0 : je.element_allowlist, ee.css_selector_allowlist = null == je ? void 0 : je.css_selector_allowlist, ee.css_selector_ignorelist = null == je ? void 0 : je.css_selector_ignorelist, ee.element_attribute_ignorelist = null == je ? void 0 : je.element_attribute_ignorelist, ee.capture_copied_text = null == je ? void 0 : je.capture_copied_text
        }
      };
    const li = CR("[ExceptionAutocapture]"),
      Mi = () => {},
      ai = ee => {
        var Qe;
        if (cj(ee)) return null !== (Qe = ee.__posthog_layer__) && void 0 !== Qe ? Qe : ee.__rrweb_layer__
      };

    function Ri(ee, Qe, je) {
      try {
        if (!(Qe in ee)) return Mi;
        const le = {
            next: ee[Qe]
          },
          Me = je((function() {
            for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
            return le.next.apply(this, Qe)
          }));
        return cj(Me) && (Me.prototype = Me.prototype || {}, Object.defineProperties(Me, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: le
          }
        })), ee[Qe] = Me, () => {
          if (ee[Qe] === Me) return void(ee[Qe] = le.next);
          let je = ee[Qe],
            ae = ai(je);
          for (; ae;) {
            if (ae.next === Me) return void(ae.next = le.next);
            je = ae.next, ae = ai(je)
          }
        }
      } catch (ee) {
        return Mi
      }
    }
    const ni = CR("[TracingHeaders]"),
      Yi = CR("[Web Vitals]"),
      ri = 9e5,
      oi = ["CLS", "FCP", "INP", "LCP"],
      Ki = ["INP", "LCP"],
      ii = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      Ai = "disabled",
      wi = "lazy_loading",
      fi = CR("[SessionRecording]"),
      Ni = [zQ, LQ, TQ, UQ, qQ, JQ, WQ, CQ, yQ],
      Pi = CR("[Heatmaps]");

    function mi(ee) {
      return vj(ee) && "clientX" in ee && "clientY" in ee && Bj(ee.clientX) && Bj(ee.clientY)
    }
    const ci = CR("[Product Tours]"),
      vi = ee => {
        var Qe;
        return !ee.config.disable_product_tours && !!(null === (Qe = ee.persistence) || void 0 === Qe ? void 0 : Qe.get_property(se))
      },
      Si = ["$set_once", "$set"],
      Gi = CR("[SiteApps]"),
      Fi = "Error while initializing PostHog app with config id ",
      gi = (ee, Qe) => (null == ee ? void 0 : ee.then) ? ee.then(Qe) : Qe(ee),
      ti = "SDK is not enabled or survey functionality is not yet loaded",
      Bi = "Disabled. Not loading surveys.";
    var zi = class {
      constructor(ee, Qe) {
        this._configSource = ee, this._initialClientState = Qe, this.name = GK, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = ee => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!ee.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), wK.warn("Remote config unavailable. Not loading surveys.");
          const Qe = ee.config.surveys;
          if (tj(Qe)) return wK.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = Lj(Qe) ? Qe : Qe.length > 0, wK.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = ee => {
          this._activeMatchingSurveyCallbacks.slice().forEach((Qe => this._notifyActiveMatchingSurveyCallback(Qe, ee)))
        }
      }
      setup(ee) {
        if (!this._disposed) return this._initializingClient = ee, gi(ee.kv.initialize(), (() => {
          if (this._initializingClient !== ee || this._disposed) return;
          this._initializingClient = void 0, this._client = ee;
          const Qe = ee.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? Qe.dispose() : (this._remoteConfigSubscription = Qe, this.loadIfEnabled())
        }))
      }
      dispose() {
        var ee, Qe, je, le, Me;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (ee = this._remoteConfigSubscription) || void 0 === ee || ee.dispose(), this._remoteConfigSubscription = void 0, null === (Qe = this._surveyEventReceiver) || void 0 === Qe || Qe.dispose(), this._surveyEventReceiver = null, null === (je = this._surveyManager) || void 0 === je || null === (le = je.dispose) || void 0 === le || le.call(je), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((ee => {
          ee.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (Me = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === Me || Me.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((ee => clearTimeout(ee))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var ee, Qe;
        null === (ee = this._surveyManager) || void 0 === ee || null === (Qe = ee.clearInMemoryInProgressSurveyState) || void 0 === Qe || Qe.call(ee);
        try {
          var je;
          null === (je = this._surveyEventReceiver) || void 0 === je || je.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const ee = [];
          for (let Qe = 0; Qe < localStorage.length; Qe++) {
            const je = localStorage.key(Qe);
            ((null == je ? void 0 : je.startsWith("seenSurvey_")) || (null == je ? void 0 : je.startsWith("inProgressSurvey_"))) && ee.push(je)
          }
          ee.forEach((ee => localStorage.removeItem(ee)))
        } catch (ee) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const ee = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void wK.info("Already initializing surveys, skipping...");
        if (ee.disableSurveys) return void wK.info(Bi);
        if (ee.cookielessMode && this._configSource.isOptedOut()) return void wK.info("Not loading surveys in cookieless mode without consent.");
        const Qe = this._configSource.getExtensions();
        if (!Qe) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (hj(this._isSurveysEnabled) && !ee.advancedEnableSurveys) return;
        const je = this._isSurveysEnabled || ee.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const ee = Qe.generateSurveys;
          if (ee) return this._completeSurveyInitialization(ee, je), void(this._isInitializingSurveys = !1);
          const le = Qe.loadExternalDependency;
          if (!le) return this._handleSurveyLoadError(HQ), void(this._isInitializingSurveys = !1);
          le((ee => {
            try {
              if (this._disposed) return;
              const Qe = this._configSource.getExtensions();
              ee || !(null == Qe ? void 0 : Qe.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", ee) : this._completeSurveyInitialization(Qe.generateSurveys, je)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (ee) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", ee), ee
        }
      }
      _completeSurveyInitialization(ee, Qe) {
        var je, le;
        if (this._disposed) return;
        this._surveyManager = ee(Qe), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const Me = null === (je = null !== (le = this._client) && void 0 !== le ? le : this._initialClientState) || void 0 === je ? void 0 : je.kv.get(RQ);
        Me && this._registerEventOrActionBasedSurveys(Me), wK.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(ee, Qe) {
        this._surveyInitializationFailed = !0, wK.error(ee, Qe), this._notifyActiveMatchingSurveyCallbacks({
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
          this._surveyCallbacks = this._surveyCallbacks.filter((Qe => Qe !== ee))
        }
      }
      getSurveys(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var je;
        const le = null !== (je = this._client) && void 0 !== je ? je : this._initialClientState;
        if (!le || this._disposed) return;
        if (this._config.disableSurveys) return wK.info(Bi), ee([]);
        const Me = le.kv.get(RQ);
        if (Me && !Qe) return ee(Me, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((Qe => {
          let {
            surveys: je,
            context: le
          } = Qe;
          this._disposed || ee(je, le)
        })).catch((ee => wK.error("Error in survey callback", ee)));
        const ae = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: le.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((ee => {
          try {
            return this._handleSurveyResponse(le, ee)
          } catch (ee) {
            return wK.error("Error processing surveys response", ee), this._handleSurveyResponse(le, {
              statusCode: 0,
              error: ee
            })
          }
        }), (ee => this._handleSurveyResponse(le, {
          statusCode: 0,
          error: ee
        })));
        this._getSurveysInFlightPromise = ae;
        const Re = () => {
          this._getSurveysInFlightPromise === ae && (this._getSurveysInFlightPromise = null)
        };
        ae.then((Qe => {
          Re(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(Qe.context), ee(Qe.surveys, Qe.context))
        }), Re).catch((ee => wK.error("Error in survey callback", ee)))
      }
      _sendSurveysRequest(ee, Qe) {
        const je = this._client;
        return je ? je.sendRequest(ee, Qe) : new Promise((ee => ee({
          statusCode: 0,
          error: new Error(ti)
        })))
      }
      _handleSurveyResponse(ee, Qe) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: ti
          }
        };
        const je = Qe.statusCode;
        if (200 !== je || !Qe.json) {
          const ee = `Surveys API could not be loaded, status: ${je}`;
          return 0 !== je ? wK.error(ee) : Qe.error || wK.warn(ee), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: ee
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const le = Qe.json.surveys || [];
        return ee.kv.set({
          [RQ]: le,
          [nQ]: Date.now()
        }), this._registerEventOrActionBasedSurveys(le), {
          surveys: le,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(ee) {
        var Qe;
        const je = ee.filter((ee => function(ee) {
          return !(!ee.start_date || ee.end_date)
        }(ee) && (lK(ee) || function(ee) {
          var Qe;
          return !!(null === (Qe = ee.conditions) || void 0 === Qe || null === (Qe = Qe.actions) || void 0 === Qe || null === (Qe = Qe.values) || void 0 === Qe ? void 0 : Qe.length)
        }(ee))));
        null === (Qe = this._surveyEventReceiver) || void 0 === Qe || Qe.replace(je)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var ee, Qe;
        const je = null === (ee = null !== (Qe = this._client) && void 0 !== Qe ? Qe : this._initialClientState) || void 0 === ee ? void 0 : ee.kv.get(nQ);
        return Bj(je) && Date.now() - je > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return Bj(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(ee, Qe) {
        var je;
        const le = {
          id: ee,
          current_iteration: null !== (je = null == Qe ? void 0 : Qe.iteration) && void 0 !== je ? je : null
        };
        fK(le);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (ee) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(ee) {
        for (const Qe of this._surveyCallbacks) try {
          if (!ee.isLoaded) return Qe([], ee);
          this.getSurveys(Qe)
        } catch (ee) {
          wK.error("Error in survey callback", ee)
        }
      }
      getActiveMatchingSurveys(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!tj(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(ee, Qe);
        wK.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(ee) {
        var Qe, je;
        if (this._disposed) return () => {};
        const le = {
          callback: ee,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(le), this._startActiveMatchingSurveyConditions();
        const Me = null === (Qe = null !== (je = this._client) && void 0 !== je ? je : this._initialClientState) || void 0 === Qe ? void 0 : Qe.kv.get(RQ);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !Me && !tj(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(le, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(le), () => {
          var ee;
          le.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((ee => ee !== le)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (ee = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === ee || ee.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var ee, Qe, je;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (ee = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== ee || (this._activeMatchingSurveyConditionsUnsubscribe = null === (Qe = (je = this._configSource).onMatchingConditionsChanged) || void 0 === Qe ? void 0 : Qe.call(je, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(ee, Qe) {
        if (this._disposed || !ee.active) return;
        const je = ++ee.revision,
          le = le => {
            if (!this._disposed && ee.active && je === ee.revision) try {
              const je = null != Qe ? Qe : {
                  isLoaded: !0
                },
                Me = JSON.stringify([le, je]);
              if (Me === ee.lastResult) return;
              ee.lastResult = Me, ee.callback(le, je)
            } catch (ee) {
              wK.error("Error in active matching surveys callback", ee)
            }
          };
        try {
          Qe && !Qe.isLoaded ? le([]) : this.getActiveMatchingSurveys(le)
        } catch (ee) {
          wK.error("Error in active matching surveys callback", ee)
        }
      }
      _getSurveyById(ee) {
        let Qe = null;
        return this.getSurveys((je => {
          var le;
          Qe = null !== (le = je.find((Qe => Qe.id === ee))) && void 0 !== le ? le : null
        })), Qe
      }
      _checkSurveyEligibility(ee) {
        if (tj(this._surveyManager)) return {
          eligible: !1,
          reason: ti
        };
        const Qe = "string" == typeof ee ? this._getSurveyById(ee) : ee;
        return Qe ? this._surveyManager.checkSurveyEligibility(Qe) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(ee) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (tj(this._surveyManager)) return {
          eligible: !1,
          reason: ti
        };
        const Qe = "string" == typeof ee ? this._getSurveyById(ee) : ee;
        return Qe ? this._surveyManager.checkSurveyRenderability(Qe) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(ee) {
        if (tj(this._surveyManager)) return wK.warn("init was not called"), {
          visible: !1,
          disabledReason: ti
        };
        const Qe = this._checkSurveyRenderability(ee);
        return {
          visible: Qe.eligible,
          disabledReason: Qe.reason
        }
      }
      canRenderSurveyAsync(ee, Qe) {
        return tj(this._surveyManager) ? (wK.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: ti
        })) : new Promise((je => {
          this.getSurveys((Qe => {
            var le;
            const Me = null !== (le = Qe.find((Qe => Qe.id === ee))) && void 0 !== le ? le : null;
            if (Me) {
              const ee = this._checkSurveyRenderability(Me);
              je({
                visible: ee.eligible,
                disabledReason: ee.reason
              })
            } else je({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), Qe)
        }))
      }
      renderSurvey(ee, Qe, je) {
        var le;
        if (!this._configSource.isCapturing()) return;
        if (tj(this._surveyManager)) return void wK.warn("init was not called");
        const Me = "string" == typeof ee ? this._getSurveyById(ee) : ee;
        if (!(null == Me ? void 0 : Me.id)) return void wK.warn("Survey not found");
        if (!NK.includes(Me.type)) return void wK.warn(`Surveys of type ${Me.type} cannot be rendered in the app`);
        const ae = null == DQ ? void 0 : DQ.querySelector(Qe);
        if (ae) {
          if (null === (le = Me.appearance) || void 0 === le ? void 0 : le.surveyPopupDelaySeconds) {
            wK.info(`Rendering survey ${Me.id} with delay of ${Me.appearance.surveyPopupDelaySeconds} seconds`);
            const ee = setTimeout((() => {
              var Qe, le;
              this._renderTimeouts.delete(ee), !this._disposed && this._configSource.isCapturing() && (wK.info(`Rendering survey ${Me.id} with delay of ${null===(Qe=Me.appearance)||void 0===Qe?void 0:Qe.surveyPopupDelaySeconds} seconds`), null === (le = this._surveyManager) || void 0 === le || le.renderSurvey(Me, ae, je), wK.info(`Survey ${Me.id} rendered`))
            }), 1e3 * Me.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(ee)
          }
          this._surveyManager.renderSurvey(Me, ae, je)
        } else wK.warn("Survey element not found")
      }
      displaySurvey(ee, Qe) {
        var je;
        if (!this._configSource.isCapturing()) return;
        if (tj(this._surveyManager)) return void wK.warn("init was not called");
        const le = this._getSurveyById(ee);
        if (!le) return void wK.warn("Survey not found");
        let Me = le;
        if ((null === (je = le.appearance) || void 0 === je ? void 0 : je.surveyPopupDelaySeconds) && Qe.ignoreDelay && (Me = mM(mM({}, le), {}, {
            appearance: mM(mM({}, le.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), Qe.displayType !== Lr && Qe.initialResponses && wK.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === Qe.ignoreConditions) {
          const ee = this._checkSurveyEligibility(le);
          if (!ee.eligible) return void wK.warn("Survey is not eligible to be displayed: ", ee.reason)
        }
        Qe.displayType !== Tr ? this._surveyManager.handlePopoverSurvey(Me, Qe) : this.renderSurvey(Me, Qe.selector, Qe.properties)
      }
      cancelPendingSurvey(ee) {
        tj(this._surveyManager) ? wK.warn("init was not called") : this._surveyManager.cancelSurvey(ee)
      }
      handlePageUnload() {
        var ee, Qe;
        null === (ee = this._surveyManager) || void 0 === ee || null === (Qe = ee.handlePageUnload) || void 0 === Qe || Qe.call(ee)
      }
    };

    function Li(ee, Qe, je) {
      if (tj(ee)) return !1;
      switch (je) {
        case "exact":
          return ee === Qe;
        case "contains": {
          const je = Qe.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(je, "i").test(ee)
        }
        case "regex":
          try {
            return new RegExp(Qe).test(ee)
          } catch (ee) {
            return !1
          }
        default:
          return !1
      }
    }
    var Ti = class {
        constructor(ee) {
          this._instance = ee, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new Vo, this._checkStep = (ee, Qe) => this._checkStepEvent(ee, Qe) && this._checkStepUrl(ee, Qe) && this._checkStepElement(ee, Qe) && this._checkStepProperties(ee, Qe), this._checkStepEvent = (ee, Qe) => !(null == Qe ? void 0 : Qe.event) || (null == ee ? void 0 : ee.event) === (null == Qe ? void 0 : Qe.event)
        }
        init() {
          var ee, Qe;
          hj(null === (ee = this._instance) || void 0 === ee ? void 0 : ee._addCaptureHook) || (this._captureHookUnsubscribe = null === (Qe = this._instance) || void 0 === Qe ? void 0 : Qe._addCaptureHook(((ee, Qe) => {
            this.on(ee, Qe)
          })))
        }
        dispose() {
          var ee, Qe;
          null === (ee = this._captureHookUnsubscribe) || void 0 === ee || ee.call(this), this._captureHookUnsubscribe = void 0, null === (Qe = this._instance) || void 0 === Qe || null === (Qe = Qe.autocapture) || void 0 === Qe || Qe.setElementSelectors(new Set, this), this._debugEventEmitter = new Vo
        }
        register(ee) {
          var Qe, je;
          if (!hj(null === (Qe = this._instance) || void 0 === Qe ? void 0 : Qe._addCaptureHook) && (ee.forEach((ee => {
              var Qe;
              this._actionRegistry.add(ee), null === (Qe = ee.steps) || void 0 === Qe || Qe.forEach((ee => {
                this._actionEvents.add((null == ee ? void 0 : ee.event) || "")
              }))
            })), null === (je = this._instance) || void 0 === je ? void 0 : je.autocapture)) {
            const ee = new Set;
            this._actionRegistry.forEach((Qe => {
              var je;
              null === (je = Qe.steps) || void 0 === je || je.forEach((Qe => {
                (null == Qe ? void 0 : Qe.selector) && ee.add(Qe.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(ee, this)
          }
        }
        replace(ee) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(ee)
        }
        on(ee, Qe) {
          null != Qe && 0 != ee.length && (this._actionEvents.has(ee) || this._actionEvents.has(Qe.event)) && this._actionRegistry.forEach((ee => {
            this._checkAction(Qe, ee) && this._debugEventEmitter.emit("actionCaptured", ee.name)
          }))
        }
        _addActionHook(ee) {
          this.onAction("actionCaptured", (Qe => ee(Qe)))
        }
        _checkAction(ee, Qe) {
          if (null == (null == Qe ? void 0 : Qe.steps)) return !1;
          for (const je of Qe.steps)
            if (this._checkStep(ee, je)) return !0;
          return !1
        }
        onAction(ee, Qe) {
          return this._debugEventEmitter.on(ee, Qe)
        }
        _checkStepUrl(ee, Qe) {
          if (null == Qe ? void 0 : Qe.url) {
            var je;
            const le = null == ee || null === (je = ee.properties) || void 0 === je ? void 0 : je.$current_url;
            if (!le || "string" != typeof le) return !1;
            if (!Li(le, Qe.url, Qe.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(ee, Qe) {
          return !!this._checkStepHref(ee, Qe) && !!this._checkStepText(ee, Qe) && !!this._checkStepSelector(ee, Qe)
        }
        _checkStepHref(ee, Qe) {
          var je;
          if (!(null == Qe ? void 0 : Qe.href)) return !0;
          const le = this._getElementsList(ee);
          if (le.length > 0) return le.some((ee => Li(ee.href, Qe.href, Qe.href_matching || "exact")));
          const Me = (null == ee || null === (je = ee.properties) || void 0 === je ? void 0 : je.$elements_chain) || "";
          return !!Me && Li(function(ee) {
            const Qe = ee.match(/(?::|")href="(.*?)"/);
            return Qe ? Qe[1] : ""
          }(Me), Qe.href, Qe.href_matching || "exact")
        }
        _checkStepText(ee, Qe) {
          var je;
          if (!(null == Qe ? void 0 : Qe.text)) return !0;
          const le = this._getElementsList(ee);
          if (le.length > 0) return le.some((ee => Li(ee.text, Qe.text, Qe.text_matching || "exact") || Li(ee.$el_text, Qe.text, Qe.text_matching || "exact")));
          const Me = (null == ee || null === (je = ee.properties) || void 0 === je ? void 0 : je.$elements_chain) || "";
          return !!Me && (ae = function(ee) {
            const Qe = [],
              je = /(?::|")text="(.*?)"/g;
            let le;
            for (; !tj(le = je.exec(ee));) Qe.includes(le[1]) || Qe.push(le[1]);
            return Qe
          }(Me), Re = Qe.text, ne = Qe.text_matching || "exact", ae.some((ee => Li(ee, Re, ne))));
          var ae, Re, ne
        }
        _checkStepSelector(ee, Qe) {
          var je, le;
          if (!(null == Qe ? void 0 : Qe.selector)) return !0;
          const Me = null == ee || null === (je = ee.properties) || void 0 === je ? void 0 : je.$element_selectors;
          if (null == Me ? void 0 : Me.includes(Qe.selector)) return !0;
          const ae = (null == ee || null === (le = ee.properties) || void 0 === le ? void 0 : le.$elements_chain) || "";
          if (Qe.selector_regex && ae) try {
            return new RegExp(Qe.selector_regex).test(ae)
          } catch (ee) {
            return !1
          }
          return !1
        }
        _getElementsList(ee) {
          var Qe;
          return null == (null == ee || null === (Qe = ee.properties) || void 0 === Qe ? void 0 : Qe.$elements) ? [] : null == ee ? void 0 : ee.properties.$elements
        }
        _checkStepProperties(ee, Qe) {
          return !(null == Qe ? void 0 : Qe.properties) || 0 === Qe.properties.length || nK(Qe.properties.reduce(((ee, Qe) => {
            const je = pj(Qe.value) ? Qe.value.map(String) : null != Qe.value ? [String(Qe.value)] : [];
            return ee[Qe.key] = {
              values: je,
              operator: Qe.operator || "exact"
            }, ee
          }), {}), null == ee ? void 0 : ee.properties)
        }
      },
      Ui = class {
        constructor(ee, Qe) {
          var je, le;
          this._pendingActivatedItems = [], this._instance = ee, this._onActivationChanged = Qe, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (je = this._instance) || void 0 === je || null === (le = je.onSessionId) || void 0 === le ? void 0 : le.call(je, (ee => this._onSessionIdChanged(ee)))
        }
        _shouldPersistArmedActivation(ee) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(ee) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(ee, Qe) {
          return !!ee && nK(ee.propertyFilters, null == Qe ? void 0 : Qe.properties)
        }
        _buildEventToItemMap(ee, Qe) {
          const je = new Map;
          return ee.forEach((ee => {
            var le;
            null === (le = ee.conditions) || void 0 === le || null === (le = le[Qe]) || void 0 === le || null === (le = le.values) || void 0 === le || le.forEach((Qe => {
              if (null == Qe ? void 0 : Qe.name) {
                const le = je.get(Qe.name) || [];
                le.push(ee.id), je.set(Qe.name, le)
              }
            }))
          })), je
        }
        _getMatchingItems(ee, Qe, je) {
          const le = (je === pr ? this._eventToItems : this._cancelEventToItems).get(ee);
          let Me = [];
          return this._getItems((ee => {
            Me = ee.filter((ee => null == le ? void 0 : le.includes(ee.id)))
          })), Me.filter((le => {
            var Me;
            const ae = null === (Me = le.conditions) || void 0 === Me || null === (Me = Me[je]) || void 0 === Me || null === (Me = Me.values) || void 0 === Me ? void 0 : Me.find((Qe => Qe.name === ee));
            return this._doesEventMatchFilter(ae, Qe)
          }))
        }
        register(ee) {
          this._register(ee, !1)
        }
        replace(ee) {
          this._register(ee, !0)
        }
        _register(ee, Qe) {
          var je;
          hj(null === (je = this._instance) || void 0 === je ? void 0 : je._addCaptureHook) || (this._setupEventBasedItems(ee, Qe), this._setupActionBasedItems(ee, Qe))
        }
        _setupActionBasedItems(ee, Qe) {
          const je = ee.filter((ee => {
            var Qe;
            return null === (Qe = ee.conditions) || void 0 === Qe || null === (Qe = Qe.actions) || void 0 === Qe || null === (Qe = Qe.values) || void 0 === Qe ? void 0 : Qe.length
          }));
          var le;
          if (Qe && this._actionToItems.clear(), 0 === je.length) return void(Qe && (null === (le = this._actionMatcher) || void 0 === le || le.replace([])));
          this._actionMatcher || (this._actionMatcher = new Ti(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((ee => this.onAction(ee))));
          const Me = [];
          je.forEach((ee => {
            var Qe;
            null === (Qe = ee.conditions) || void 0 === Qe || null === (Qe = Qe.actions) || void 0 === Qe || Qe.values.forEach((Qe => {
              if (Me.push(Qe), Qe.name) {
                var je;
                const le = null !== (je = this._actionToItems.get(Qe.name)) && void 0 !== je ? je : [];
                le.includes(ee.id) || le.push(ee.id), this._actionToItems.set(Qe.name, le)
              }
            }))
          })), Qe ? this._actionMatcher.replace(Me) : this._actionMatcher.register(Me)
        }
        _mergeItemMaps(ee, Qe) {
          Qe.forEach(((Qe, je) => {
            var le;
            const Me = null !== (le = ee.get(je)) && void 0 !== le ? le : [];
            Qe.forEach((ee => {
              Me.includes(ee) || Me.push(ee)
            })), ee.set(je, Me)
          }))
        }
        _setupEventBasedItems(ee, Qe) {
          var je, le;
          const Me = ee.filter((ee => {
              var Qe, je;
              return (null === (Qe = ee.conditions) || void 0 === Qe ? void 0 : Qe.events) && (null === (je = ee.conditions) || void 0 === je || null === (je = je.events) || void 0 === je || null === (je = je.values) || void 0 === je ? void 0 : je.length) > 0
            })),
            ae = ee.filter((ee => {
              var Qe, je;
              return (null === (Qe = ee.conditions) || void 0 === Qe ? void 0 : Qe.cancelEvents) && (null === (je = ee.conditions) || void 0 === je || null === (je = je.cancelEvents) || void 0 === je || null === (je = je.values) || void 0 === je ? void 0 : je.length) > 0
            })),
            Re = this._buildEventToItemMap(ee, pr),
            ne = this._buildEventToItemMap(ee, cr);
          Qe ? (this._eventToItems = Re, this._cancelEventToItems = ne) : (this._mergeItemMaps(this._eventToItems, Re), this._mergeItemMaps(this._cancelEventToItems, ne)), (0 !== Me.length || 0 !== ae.length || ee.some((ee => {
            var Qe;
            return null === (Qe = ee.conditions) || void 0 === Qe || null === (Qe = Qe.actions) || void 0 === Qe || null === (Qe = Qe.values) || void 0 === Qe ? void 0 : Qe.length
          }))) && (null !== (je = this._captureHookUnsubscribe) && void 0 !== je || (this._captureHookUnsubscribe = null === (le = this._instance) || void 0 === le ? void 0 : le._addCaptureHook(((ee, Qe) => {
            this.onEvent(ee, Qe)
          }))))
        }
        onEvent(ee, Qe) {
          var je, le;
          const Me = this._getLogger(),
            ae = (null == Qe || null === (je = Qe.properties) || void 0 === je ? void 0 : je.$survey_id) || (null == Qe || null === (le = Qe.properties) || void 0 === le ? void 0 : le.$product_tour_id);
          if (ae && this.getActivatedIds().includes(ae)) {
            const je = this._activationOutcome(ee, ae, Qe);
            if ("consume" === je) return Me.info("event consumed activated item, removing it", {
              event: ee,
              itemId: ae
            }), void this._deactivateItems([ae]);
            if ("persist" === je) return Me.info("shown item promoted to persisted activation", {
              event: ee,
              itemId: ae
            }), this._persistActivation(ae), void this._clearActivationTimestamps([ae])
          }
          if (this._cancelEventToItems.has(ee)) {
            const je = this._getMatchingItems(ee, Qe, cr);
            je.length > 0 && (Me.info("cancel event matched, cancelling items", {
              event: ee,
              itemsToCancel: je.map((ee => ee.id))
            }), this._deactivateItems(je.map((ee => ee.id))), je.forEach((ee => this._cancelPendingItem(ee.id))))
          }
          if (!this._eventToItems.has(ee)) return;
          Me.info("event name matched", {
            event: ee,
            eventPayload: Qe,
            items: this._eventToItems.get(ee)
          });
          const Re = this._getMatchingItems(ee, Qe, pr);
          this._activateItems(Re.map((ee => ee.id)))
        }
        onAction(ee) {
          this._actionToItems.has(ee) && this._activateItems(this._actionToItems.get(ee) || [])
        }
        _activateItems(ee) {
          var Qe, je;
          if (0 === ee.length) return;
          const le = !!(null === (Qe = this._instance) || void 0 === Qe || null === (je = Qe.get_session_id) || void 0 === je ? void 0 : je.call(Qe)),
            Me = [];
          for (const ae of ee) le && this._shouldPersistArmedActivation(ae) ? this._persistActivation(ae) && this._recordActivationTimestamp(ae) : Me.push(ae);
          Me.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...Me])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(ee) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((Qe => Qe !== ee));
          const Qe = this._getPersistedActivatedIds();
          return !Qe.includes(ee) && (this._setActivatedItems([...Qe, ee]), this._stampActivationSession(), !0)
        }
        _deactivateItems(ee) {
          const Qe = new Set(ee);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((ee => !Qe.has(ee)));
          const je = this._getRawPersistedActivatedIds(),
            le = je.filter((ee => !Qe.has(ee)));
          le.length !== je.length && (this._setActivatedItems(le), 0 === le.length && this._clearActivationSession()), this._clearActivationTimestamps(ee), this._notifyActivationChanged()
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
          const Qe = this._getActivationTimestampsKey();
          if (!Qe) return {};
          const je = null === (ee = this._instance) || void 0 === ee || null === (ee = ee.persistence) || void 0 === ee ? void 0 : ee.props[Qe];
          return je && "object" == typeof je ? je : {}
        }
        _recordActivationTimestamp(ee) {
          if (!this._getActivationTimestampsKey()) return;
          const Qe = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(mM(mM({}, Qe), {}, {
            [ee]: Date.now()
          }))
        }
        _clearActivationTimestamps(ee) {
          if (!this._getActivationTimestampsKey()) return;
          const Qe = this._getRawActivationTimestamps(),
            je = {};
          let le = !1;
          for (const [Me, ae] of Object.entries(Qe)) ee.includes(Me) ? le = !0 : je[Me] = ae;
          le && (Sj(je) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(je))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(ee) {
          if (!this._getPersistedActivatedIds().includes(ee)) return;
          const Qe = this._getRawActivationTimestamps()[ee];
          return Bj(Qe) ? Qe : void 0
        }
        _getRawPersistedActivatedIds() {
          var ee;
          const Qe = this._getActivatedKey();
          return (null === (ee = this._instance) || void 0 === ee || null === (ee = ee.persistence) || void 0 === ee ? void 0 : ee.props[Qe]) || []
        }
        _getPersistedActivatedIds() {
          var ee, Qe, je;
          const le = this._getRawPersistedActivatedIds();
          if (0 === le.length) return [];
          const Me = null === (ee = this._instance) || void 0 === ee || null === (ee = ee.persistence) || void 0 === ee ? void 0 : ee.props[this._getActivatedSessionKey()],
            ae = null === (Qe = this._instance) || void 0 === Qe || null === (je = Qe.get_session_id) || void 0 === je ? void 0 : je.call(Qe);
          return ae && Me === ae ? le : []
        }
        _stampActivationSession() {
          var ee, Qe;
          const je = null === (ee = this._instance) || void 0 === ee || null === (Qe = ee.get_session_id) || void 0 === Qe ? void 0 : Qe.call(ee);
          je && this._setActivatedSession(je)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(ee) {
          var Qe;
          const je = null === (Qe = this._instance) || void 0 === Qe || null === (Qe = Qe.persistence) || void 0 === Qe ? void 0 : Qe.props[this._getActivatedSessionKey()];
          if (je && je !== ee) {
            const ee = this._getRawPersistedActivatedIds(),
              Qe = this._getRawActivationTimestamps();
            ee.length > 0 && (this._setActivatedItems([]), ee.filter((ee => Bj(Qe[ee]))).forEach((ee => this._cancelPendingItem(ee)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), ee.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((ee => !this._isItemPermanentlyIneligible(ee)))
        }
        dispose() {
          var ee, Qe, je;
          null === (ee = this._sessionIdUnsubscribe) || void 0 === ee || ee.call(this), this._sessionIdUnsubscribe = void 0, null === (Qe = this._captureHookUnsubscribe) || void 0 === Qe || Qe.call(this), this._captureHookUnsubscribe = void 0, null === (je = this._actionMatcher) || void 0 === je || je.dispose(), this._actionMatcher = void 0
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
      qi = class extends Ui {
        constructor(ee, Qe) {
          super(ee, Qe)
        }
        _getActivatedKey() {
          return YQ
        }
        _getActivatedSessionKey() {
          return rQ
        }
        _getActivationTimestampsKey() {
          return oQ
        }
        _writeActivationTimestamps(ee) {
          var Qe;
          null === (Qe = this._instance) || void 0 === Qe || null === (Qe = Qe.persistence) || void 0 === Qe || Qe.register({
            $surveys_activated_timestamps: ee
          })
        }
        _clearActivationTimestampsStore() {
          var ee;
          null === (ee = this._instance) || void 0 === ee || null === (ee = ee.persistence) || void 0 === ee || ee.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(ee) {
          var Qe;
          let je;
          this._getItems((Qe => {
            je = Qe.find((Qe => Qe.id === ee))
          }));
          const le = null == je || null === (Qe = je.appearance) || void 0 === Qe ? void 0 : Qe.surveyPopupDelaySeconds;
          return Bj(le) && le > 0
        }
        _getShownEventName() {
          return Gr
        }
        _getItems(ee) {
          var Qe;
          null === (Qe = this._instance) || void 0 === Qe || Qe.getSurveys(ee)
        }
        _cancelPendingItem(ee) {
          var Qe;
          null === (Qe = this._instance) || void 0 === Qe || Qe.cancelPendingSurvey(ee)
        }
        _getLogger() {
          return wK
        }
        _setActivatedItems(ee) {
          var Qe;
          null === (Qe = this._instance) || void 0 === Qe || null === (Qe = Qe.persistence) || void 0 === Qe || Qe.register({
            $surveys_activated: ee
          })
        }
        _setActivatedSession(ee) {
          var Qe;
          null === (Qe = this._instance) || void 0 === Qe || null === (Qe = Qe.persistence) || void 0 === Qe || Qe.register({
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
        _activationOutcome(ee, Qe, je) {
          var le;
          if (ee === gr && !1 === (null == je || null === (le = je.properties) || void 0 === le ? void 0 : le.$survey_completed)) return "ignore";
          let Me;
          return this._getItems((ee => {
            Me = ee.find((ee => ee.id === Qe))
          })), !Me || function(ee) {
            var Qe;
            return lK(ee) && !!(null === (Qe = ee.conditions) || void 0 === Qe || null === (Qe = Qe.events) || void 0 === Qe ? void 0 : Qe.repeatedActivation) || "always" === ee.schedule
          }(Me) ? ee === Gr ? "consume" : "ignore" : ee === Gr ? "persist" : ee === Fr || ee === gr ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      Ji = class {
        constructor(ee) {
          this._instance = ee
        }
        initialize() {}
        get(ee) {
          if ("string" == typeof ee) return this._instance.get_property(ee);
          const Qe = {};
          for (const je of ee) {
            const ee = this._instance.get_property(je);
            hj(ee) || (Qe[je] = ee)
          }
          return Qe
        }
        set(ee, Qe) {
          this._instance.register("string" == typeof ee ? {
            [ee]: Qe
          } : ee)
        }
        remove(ee) {
          "string" != typeof ee ? ee.forEach((ee => this._instance.unregister(ee))) : this._instance.unregister(ee)
        }
      },
      Wi = class {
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
          const ee = null == nj ? void 0 : nj.__PosthogExtensions__;
          if (!ee) return;
          const {
            generateSurveys: Qe,
            loadExternalDependency: je
          } = ee;
          return {
            generateSurveys: Qe ? ee => Qe(this._instance, ee) : void 0,
            loadExternalDependency: je ? ee => je(this._instance, "surveys", ee) : void 0
          }
        }
        createEventReceiver(ee) {
          return new qi(this._instance, ee)
        }
        onMatchingConditionsChanged(ee) {
          const Qe = this._instance._addCaptureHook((Qe => {
              "$pageview" !== Qe && Qe !== Gr && Qe !== Fr && Qe !== gr || ee()
            })),
            je = () => ee();
          xR(VQ, "PHSurveyShown", je);
          let le = !1;
          const Me = this._instance.onFeatureFlags((() => {
            le && ee()
          }));
          return le = !0, () => {
            le = !1, Qe(), Me(), null == VQ || VQ.removeEventListener("PHSurveyShown", je)
          }
        }
      };
    const Ci = (null == VQ ? void 0 : VQ.location) ? dY(VQ.location.hash, "__posthog") || dY(location.hash, "state") : null,
      yi = "_postHogToolbarParams",
      Ii = CR("[Toolbar]"),
      Hi = CR("[FeatureFlags]"),
      si = CR("[FeatureFlags]", {
        debugEnabled: !0
      }),
      bi = "\" failed. Feature flags didn't load in time.",
      di = [502, 504],
      ki = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      Oi = "connection_error",
      Xi = ee => {
        const Qe = {};
        for (let je = 0; ee.length > je; je++) Qe[ee[je]] = !0;
        return Qe
      },
      xi = ee => {
        const Qe = {};
        for (const [je, le] of sR(ee || {})) le && (Qe[je] = le);
        return Qe
      };
    var Ei = class {
      constructor(ee) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = Hi, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const ee = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, ee && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var ee, Qe;
          const je = this._refreshIntervalMs,
            le = null !== (ee = this._dueRefreshIntervalMs) && void 0 !== ee ? ee : je;
          hj(je) || hj(le) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (Qe = this._lastRefreshAt) && void 0 !== Qe ? Qe : 0) < le || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? je : Math.min(2 * le, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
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
        return this._initializingClient = ee, this._logger = ee.logger.createLogger("[FeatureFlags]"), gi(ee.kv.initialize(), (() => {
          this._initializingClient === ee && (this._initializingClient = void 0, this._client = ee, this._finishSetup(ee))
        }))
      }
      _finishSetup(ee) {
        var Qe;
        if (this._client === ee) return this._window && xR(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = ee.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (Qe = this._crossTabPersistence) || void 0 === Qe ? void 0 : Qe.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var ee;
        const Qe = this._config.refreshIntervalMs,
          je = !this._config.remoteRequestsDisabled && this._document && !hj(Qe) && Qe > 0 ? Qe : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = je), je !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), hj(je) || (this._refreshIntervalMs = je, this._dueRefreshIntervalMs = je, this._scheduleNextRefresh(), (null === (ee = this._document) || void 0 === ee ? void 0 : ee.addEventListener) && (xR(this._document, ve, this._onVisibilityChange), yR(ki, (ee => {
          xR(this._document, ee, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        hj(this._refreshIntervalMs) || (hj(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var ee, Qe;
        hj(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (ee = this._document) || void 0 === ee || null === (Qe = ee.removeEventListener) || void 0 === Qe || Qe.call(ee, "visibilitychange", this._onVisibilityChange), yR(ki, (ee => {
          var Qe, je;
          null === (Qe = this._document) || void 0 === Qe || null === (je = Qe.removeEventListener) || void 0 === je || je.call(Qe, ee, this._onUserInteraction, {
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
        var ee, Qe, je;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "sj"), this._settleReloads(this._activeReloads, "sj"), this._client && (this._clearDebouncer(), null === (ee = this._dynamicProperties) || void 0 === ee || ee.dispose(), this._dynamicProperties = void 0, null === (Qe = this._crossTabPersistenceUnsubscribe) || void 0 === Qe || Qe.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (je = this._window) || void 0 === je || je.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(ee) {
        var Qe;
        return this._bootstrapState && ee in this._bootstrapState ? this._bootstrapState[ee] : null === (Qe = this._client) || void 0 === Qe ? void 0 : Qe.kv.get(ee)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var ee;
        return !hj(null === (ee = this._client) || void 0 === ee ? void 0 : ee.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(ee) {
        this._persist((() => {
          var Qe;
          return null === (Qe = this._client) || void 0 === Qe ? void 0 : Qe.kv.set(ee)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(ee, Qe, je) {
        if (!this._crossTabPersistence || !ee.$enabled_feature_flags) return;
        const le = this._prop("$enabled_feature_flags") || {},
          Me = ee.$enabled_feature_flags || {},
          ae = Qe.flags || Qe.featureFlags,
          Re = Qe.flags ? Object.entries(Qe.flags).filter((ee => {
            let [, Qe] = ee;
            return !(null == Qe ? void 0 : Qe.failed)
          })).map((ee => {
            let [Qe] = ee;
            return Qe
          })) : [],
          re = !!Qe.errorsWhileComputingFlags && !!Qe.flags,
          we = re ? Re : je && !pj(ae) ? Object.keys(ae || {}) : Array.from(new Set([...Object.keys(le), ...Object.keys(Me)])),
          fe = this._prop("$feature_flag_payloads") || {},
          Ne = ee.$feature_flag_payloads || {},
          Pe = re || je ? we : Array.from(new Set([...Object.keys(fe), ...Object.keys(Ne)])),
          pe = !re && !je,
          ce = !!pe || we,
          ve = !!pe || Pe,
          Se = {
            [ne]: ce,
            [Ae]: ce,
            [me]: ve
          };
        ee.$feature_flag_details && (Se[Ye] = ce);
        for (const ne of [Ke, oe, ie]) hj(ee[ne]) || (Se[ne] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(Se)
      }
      _remove(ee) {
        this._persist((() => {
          var Qe;
          return null === (Qe = this._client) || void 0 === Qe ? void 0 : Qe.kv.remove(ee)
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
        for (const le of [ne, me, Ke, pe]) {
          const Qe = this._prop(le);
          hj(Qe) || (ee[le] = Qe)
        }
        this._baseEventProperties = ee;
        const Qe = mM({}, ee),
          je = this._prop(Ae);
        if (je)
          for (const [le, Me] of Object.entries(je)) Qe[`$feature/${le}`] = Me;
        this._eventPropertiesWithFlagValues = Qe
      }
      _isCacheStale() {
        const ee = this._config.cacheTtlMs;
        if (!ee || 0 >= ee) return !1;
        const Qe = this._prop(oe);
        return "number" != typeof Qe || Date.now() - Qe > ee
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const ee = this._config.evaluationContexts;
        return (null == ee ? void 0 : ee.length) ? ee.filter((ee => {
          const Qe = ee && "string" == typeof ee && ee.trim().length > 0;
          return Qe || this._logger.error("Invalid evaluation context found:", ee, "Expected non-empty string"), Qe
        })) : []
      }
      _getValidFlagKeys() {
        const ee = this._config.flagKeys;
        if (!hj(ee)) return ee.filter((ee => {
          const Qe = ee && "string" == typeof ee && ee.trim().length > 0;
          return Qe || this._logger.error("Invalid flag key found:", ee, "Expected non-empty string"), Qe
        }))
      }
      initialize() {
        var ee, Qe;
        const je = this._config,
          le = null !== (ee = null === (Qe = je.bootstrap) || void 0 === Qe ? void 0 : Qe.featureFlags) && void 0 !== ee ? ee : {};
        if (Object.keys(le).length) {
          var Me, ae;
          const ee = null !== (Me = null === (ae = je.bootstrap) || void 0 === ae ? void 0 : ae.featureFlagPayloads) && void 0 !== Me ? Me : {},
            Qe = Object.keys(le).filter((ee => !hj(le[ee]))).reduce(((ee, Qe) => (ee[Qe] = le[Qe], ee)), {}),
            Re = Object.keys(ee).filter((ee => Qe[ee])).reduce(((Qe, je) => (Qe[je] = ee[je], Qe)), {});
          return this._receivedFeatureFlags({
            featureFlags: Qe,
            featureFlagPayloads: Re
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(ee, Qe, je) {
        var le, Me;
        const ae = (null == je ? void 0 : je.merge) && null !== (le = this._prop("$enabled_feature_flags")) && void 0 !== le ? le : {},
          Re = (null == je ? void 0 : je.merge) && null !== (Me = this._prop("$feature_flag_payloads")) && void 0 !== Me ? Me : {},
          ne = mM(mM({}, ae), ee),
          Ye = mM(mM({}, Re), Qe),
          re = {};
        for (const [oe, Ke] of Object.entries(ne)) re[oe] = {
          key: oe,
          enabled: Aa(Ke),
          variant: wa(Ke),
          reason: void 0,
          metadata: hj(null == Ye ? void 0 : Ye[oe]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: Ye[oe]
          }
        };
        this._receivedFeatureFlags({
          flags: re
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const ee = this._prop(Ye),
          Qe = this._prop(pe),
          je = this._prop(ce);
        if (!je && !Qe) return ee || {};
        const le = HR({}, ee || {}),
          Me = [...new Set([...Object.keys(je || {}), ...Object.keys(Qe || {})])];
        for (const ne of Me) {
          var ae, Re;
          const ee = le[ne],
            Me = null == Qe ? void 0 : Qe[ne],
            Ye = hj(Me) ? null !== (ae = null == ee ? void 0 : ee.enabled) && void 0 !== ae && ae : !!Me,
            re = hj(Me) ? null == ee ? void 0 : ee.variant : "string" == typeof Me ? Me : void 0,
            oe = null == je ? void 0 : je[ne],
            Ke = mM(mM({}, ee), {}, {
              enabled: Ye,
              variant: Ye ? null != re ? re : null == ee ? void 0 : ee.variant : void 0
            });
          Ye !== (null == ee ? void 0 : ee.enabled) && (Ke.original_enabled = null == ee ? void 0 : ee.enabled), re !== (null == ee ? void 0 : ee.variant) && (Ke.original_variant = null == ee ? void 0 : ee.variant), oe && (Ke.metadata = mM(mM({}, null == ee ? void 0 : ee.metadata), {}, {
            payload: oe,
            original_payload: null == ee || null === (Re = ee.metadata) || void 0 === Re ? void 0 : Re.payload
          })), le[ne] = Ke
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: ee,
          overriddenPayloads: je,
          finalDetails: le
        }), this._override_warning = !0), le
      }
      getAllFeatureFlags() {
        const ee = this.getFlagVariants(),
          Qe = this.getFlagPayloads();
        return Object.keys(ee).map((je => {
          const le = ee[je];
          return {
            key: je,
            enabled: Aa(le),
            variant: wa(le),
            payload: ia(Qe[je])
          }
        }))
      }
      getFlagVariants() {
        const ee = this._prop(Ae),
          Qe = this._prop(pe);
        if (!Qe) return ee || {};
        const je = HR({}, ee || {}),
          le = Object.keys(Qe);
        for (let Me = 0; le.length > Me; Me++) je[le[Me]] = Qe[le[Me]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: ee,
          overriddenFlags: Qe,
          finalFlags: je
        }), this._override_warning = !0), je
      }
      getFlagPayloads() {
        const ee = this._prop(me),
          Qe = this._prop(ce);
        if (!Qe) return ee || {};
        const je = HR({}, ee || {}),
          le = Object.keys(Qe);
        for (let Me = 0; le.length > Me; Me++) je[le[Me]] = Qe[le[Me]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: ee,
          overriddenPayloads: Qe,
          finalPayloads: je
        }), this._override_warning = !0), je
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
      _settleReloads(ee, Qe) {
        ee.forEach((ee => ee({
          status: Qe
        }))), ee.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(ee) {
        return this._reloadingHandlers.push(ee), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((Qe => Qe !== ee))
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
        this._remove(Ne)
      }
      _callFlagsEndpoint(ee) {
        var Qe;
        this._clearDebouncer();
        const je = this._client;
        if (!je || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const le = {
          token: je.projectToken,
          distinct_id: je.distinctId,
          groups: je.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: mM(mM(mM({}, je.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: je.library.name,
            $lib_version: je.library.version
          }),
          group_properties: this._prop(we),
          timezone: JY()
        };
        hj(je.deviceId) || (le.$device_id = je.deviceId), ((null == ee ? void 0 : ee.disableFlags) || this._config.featureFlagsDisabled) && (le.disable_flags = !0);
        const Me = this._getValidEvaluationEnvironments();
        Me.length && (le.evaluation_contexts = Me);
        const ae = this._getValidFlagKeys();
        hj(ae) || (le.flag_keys = ae);
        const Re = this._config.onlyEvaluateSurveyFeatureFlags,
          ne = "/flags/?v=2" + (Re ? "&only_evaluate_survey_feature_flags=true" : ""),
          Ye = this._requestGeneration,
          oe = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = oe, this._requestInFlight = !0;
        const Ke = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          ie = ee => {
            var Qe, je;
            const Me = null !== (Qe = ee.json) && void 0 !== Qe ? Qe : {},
              ae = 200 !== ee.statusCode;
            if (this._requestInFlight = !1, Ye !== this._requestGeneration) return void Ke();
            if (this._trackStatusZeroReachability(ee.statusCode), ae || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), le.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(oe, "skipped");
            this._flagsLoadedFromRemote = !ae;
            const ne = [];
            ee.error ? ne.push(ee.error instanceof Error && "AbortError" === ee.error.name ? "timeout" : ee.error instanceof Error ? Oi : "unknown_error") : 200 !== ee.statusCode && ne.push(`api_error_${ee.statusCode}`), Me.errorsWhileComputingFlags && ne.push("errors_while_computing_flags");
            const ie = !!(null === (je = Me.quotaLimited) || void 0 === je ? void 0 : je.includes("feature_flags"));
            ie && ne.push("quota_limited"), this._set({
              [re]: ne
            }), ie ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : le.disable_flags || this._receivedFeatureFlags(Me, ae, {
              partialResponse: Re
            }), this._settleReloads(oe, le.disable_flags ? "skipped" : ne.length || !Me.flags && !Me.featureFlags ? "error" : "loaded"), Ke()
          },
          Ae = ee => {
            this._requestInFlight = !1, Ye === this._requestGeneration ? (this._set({
              [re]: [Oi]
            }), this._logger.error("Feature flag request failed", ee), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(oe, "error"), Ke()) : Ke()
          };
        let fe = null !== (Qe = this._config.requestMaxRetries) && void 0 !== Qe ? Qe : 1;
        const Ne = () => fe > 0 && Ye === this._requestGeneration,
          Pe = () => {
            if (Ye !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(oe, "skipped"), void Ke();
            try {
              je.sendRequest(ne, {
                target: "flags",
                method: "POST",
                body: le,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((ee => {
                if ((ee => di.includes(ee.statusCode) || (ee => 0 === ee.statusCode && ee.error instanceof Error && "AbortError" === ee.error.name)(ee))(ee) && Ne()) return fe--, void setTimeout(Pe, 500);
                ie(ee)
              })).catch(Ae)
            } catch (ee) {
              Ae(ee)
            }
          };
        Pe()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return CY(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(ee) {
        this._consecutiveStatusZeroFailures = yY(ee, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var je;
        if (Qe.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + ee + bi);
        if (this._checkAndTriggerStaleRefresh()) return;
        const le = this.getFeatureFlagResult(ee, Qe);
        return null !== (je = null == le ? void 0 : le.variant) && void 0 !== je ? je : null == le ? void 0 : le.enabled
      }
      getFeatureFlagDetails(ee) {
        return this.getFlagsWithDetails()[ee]
      }
      getFeatureFlagPayload(ee) {
        const Qe = this.getFeatureFlagResult(ee, {
          send_event: !1
        });
        return null == Qe ? void 0 : Qe.payload
      }
      getFeatureFlagResult(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Qe.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + ee + bi);
        if (this._checkAndTriggerStaleRefresh()) return;
        const je = this.getFlagVariants(),
          le = ee in je,
          Me = je[ee],
          ae = this.getFlagPayloads()[ee],
          Re = String(Me),
          ne = this._prop("$feature_flag_request_id") || void 0,
          Ye = this._prop("$feature_flag_evaluated_at") || void 0;
        let re, oe = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var Ke;
          const ee = null === (Ke = this._client) || void 0 === Ke || null === (Ke = Ke.session) || void 0 === Ke ? void 0 : Ke.sessionId,
            Qe = this._prop(Pe);
          ee && ee !== Qe && (oe = {}, re = ee)
        }
        if (!Qe.send_event && "send_event" in Qe) re && this._set({
          [Ne]: oe,
          [Pe]: re
        });
        else if (ee in oe && oe[ee].includes(Re)) re && this._set({
          [Ne]: oe,
          [Pe]: re
        });
        else {
          var ie, Ae, we, fe, me, pe, ce, ve, Se, he, Ge, Fe, ge;
          pj(oe[ee]) ? oe[ee].push(Re) : oe[ee] = [Re], this._set(mM({
            [Ne]: oe
          }, re ? {
            [Pe]: re
          } : {}));
          const Qe = this.getFeatureFlagDetails(ee),
            je = [...null !== (ie = this._prop("$feature_flag_errors")) && void 0 !== ie ? ie : []];
          hj(Me) && je.push("flag_missing");
          const le = {
            $feature_flag: ee,
            $feature_flag_response: Me,
            $feature_flag_payload: null != ae ? ae : null,
            $feature_flag_request_id: ne,
            $feature_flag_evaluated_at: Ye,
            $feature_flag_bootstrapped_response: null !== (Ae = null === (we = this._config.bootstrap) || void 0 === we || null === (we = we.featureFlags) || void 0 === we ? void 0 : we[ee]) && void 0 !== Ae ? Ae : null,
            $feature_flag_bootstrapped_payload: null !== (fe = null === (me = this._config.bootstrap) || void 0 === me || null === (me = me.featureFlagPayloads) || void 0 === me ? void 0 : me[ee]) && void 0 !== fe ? fe : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          hj(null == Qe || null === (pe = Qe.metadata) || void 0 === pe ? void 0 : pe.has_experiment) || (le.$feature_flag_has_experiment = Qe.metadata.has_experiment), hj(null == Qe || null === (ce = Qe.metadata) || void 0 === ce ? void 0 : ce.version) || (le.$feature_flag_version = Qe.metadata.version);
          const Ke = null !== (ve = null == Qe || null === (Se = Qe.reason) || void 0 === Se ? void 0 : Se.description) && void 0 !== ve ? ve : null == Qe || null === (he = Qe.reason) || void 0 === he ? void 0 : he.code;
          Ke && (le.$feature_flag_reason = Ke), (null == Qe || null === (Ge = Qe.metadata) || void 0 === Ge ? void 0 : Ge.id) && (le.$feature_flag_id = Qe.metadata.id), hj(null == Qe ? void 0 : Qe.original_variant) && hj(null == Qe ? void 0 : Qe.original_enabled) || (le.$feature_flag_original_response = hj(Qe.original_variant) ? Qe.original_enabled : Qe.original_variant), (null == Qe || null === (Fe = Qe.metadata) || void 0 === Fe ? void 0 : Fe.original_payload) && (le.$feature_flag_original_payload = null == Qe || null === (ge = Qe.metadata) || void 0 === ge ? void 0 : ge.original_payload), je.length && (le.$feature_flag_error = je.join(",")), this._captureFeatureFlagCalled(le)
        }
        return le ? {
          key: ee,
          enabled: !!Me,
          variant: "string" == typeof Me ? Me : void 0,
          payload: ia(ae)
        } : void 0
      }
      _captureFeatureFlagCalled(ee) {
        try {
          var Qe;
          null === (Qe = this._client) || void 0 === Qe || Qe.capture("$feature_flag_called", ee)
        } catch (ee) {
          this._logger.error("Failed to capture feature flag call", ee)
        }
      }
      getRemoteConfigPayload(ee, Qe) {
        this._getRemoteConfigPayload(ee, Qe)
      }
      _getRemoteConfigPayload(ee, Qe) {
        var je = this;
        return dj((function*() {
          const le = je._client;
          if (!le) return;
          const Me = {
              distinct_id: le.distinctId,
              token: le.projectToken,
              person_properties: {
                $lib: le.library.name,
                $lib_version: le.library.version
              }
            },
            ae = je._getValidEvaluationEnvironments();
          ae.length && (Me.evaluation_contexts = ae);
          const Re = je._getValidFlagKeys();
          let ne;
          hj(Re) || (Me.flag_keys = Re);
          try {
            var Ye;
            const Qe = null === (Ye = (yield le.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: Me,
              compression: je._config.compression,
              sentAt: "body",
              timeoutMs: je._config.requestTimeoutMs
            })).json) || void 0 === Ye ? void 0 : Ye.featureFlagPayloads;
            ne = (null == Qe ? void 0 : Qe[ee]) || void 0
          } catch (ee) {
            return void je._logger.error("Remote config feature flag request failed", ee)
          }
          try {
            Qe(ne)
          } catch (ee) {
            je._logger.error("Remote config feature flag callback failed", ee)
          }
        }))()
      }
      isFeatureEnabled(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Qe.fresh && !this._flagsLoadedFromRemote) return Qe.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + ee + bi), Qe.defaultValue;
        const je = this.getFeatureFlag(ee, Qe);
        return hj(je) ? Qe.defaultValue : !!je
      }
      addFeatureFlagsHandler(ee) {
        this.featureFlagEventHandlers.push(ee)
      }
      removeFeatureFlagsHandler(ee) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((Qe => Qe !== ee))
      }
      receivedFeatureFlags(ee, Qe, je) {
        this._receivedFeatureFlags(ee, Qe, je)
      }
      _receivedFeatureFlags(ee, Qe, je) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const le = function(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            Me = arguments.length > 4 ? arguments[4] : void 0,
            ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Hi;
          const Re = ((ee, Qe) => {
              const je = ee.flags;
              if (je) {
                const Qe = Object.fromEntries(Object.keys(je).map((ee => {
                    var Qe;
                    return [ee, null !== (Qe = je[ee].variant) && void 0 !== Qe ? Qe : je[ee].enabled]
                  }))),
                  le = Object.fromEntries(Object.keys(je).filter((ee => je[ee].enabled)).filter((ee => {
                    var Qe;
                    return !hj(null === (Qe = je[ee].metadata) || void 0 === Qe ? void 0 : Qe.payload)
                  })).map((ee => {
                    var Qe;
                    return [ee, null === (Qe = je[ee].metadata) || void 0 === Qe ? void 0 : Qe.payload]
                  })));
                return mM(mM({}, ee), {}, {
                  featureFlags: Qe,
                  featureFlagPayloads: le
                })
              }
              return ee.featureFlags && Qe.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), ee
            })(ee, ae),
            re = Re.flags,
            we = Re.featureFlags,
            fe = Re.featureFlagPayloads;
          if (!we) return;
          const Ne = ee.requestId,
            Pe = ee.evaluatedAt;
          if (pj(we)) {
            ae.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const ee = {};
            if (we)
              for (let Qe = 0; we.length > Qe; Qe++) ee[we[Qe]] = !0;
            return {
              [ne]: we,
              [Ae]: ee,
              [ie]: !1
            }
          }
          let pe = we,
            ce = fe,
            ve = re;
          if (null == Me ? void 0 : Me.partialResponse) {
            const ee = Object.keys(pe),
              Me = ce || {};
            pe = mM(mM({}, Qe), pe), ce = mM(mM({}, je), Me), ee.forEach((ee => {
              ee in Me || null == ce || delete ce[ee]
            })), ve = mM(mM({}, le), ve)
          } else if (ee.errorsWhileComputingFlags)
            if (re) {
              const ee = new Set(Object.keys(re).filter((ee => {
                var Qe;
                return !(null === (Qe = re[ee]) || void 0 === Qe ? void 0 : Qe.failed)
              })));
              pe = mM(mM({}, Qe), Object.fromEntries(Object.entries(pe).filter((Qe => {
                let [je] = Qe;
                return ee.has(je)
              }))));
              const Me = Object.fromEntries(Object.entries(ce || {}).filter((Qe => {
                let [je] = Qe;
                return ee.has(je)
              })));
              ce = mM(mM({}, je), Me), ee.forEach((ee => {
                ee in Me || null == ce || delete ce[ee]
              })), ve = mM(mM({}, le), Object.fromEntries(Object.entries(ve || {}).filter((Qe => {
                let [je] = Qe;
                return ee.has(je)
              }))))
            } else pe = mM(mM({}, Qe), pe), ce = mM(mM({}, je), ce), ve = mM(mM({}, le), ve);
          return mM(mM({
            [ne]: Object.keys(xi(pe)),
            [Ae]: pe || {},
            [me]: ce || {},
            [Ye]: ve || {},
            [ie]: !0 === ee.minimalFlagCalledEvents
          }, Ne ? {
            [Ke]: Ne
          } : {}), Pe ? {
            [oe]: Pe
          } : {})
        }(ee, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), je, this._logger);
        if (le)
          if (!1 === (null == je ? void 0 : je.persist)) {
            const ee = !hj(this._client.kv.get(Ae));
            this._bootstrapState = le, ee || this._set(le)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(le, ee, !!(null == je ? void 0 : je.partialResponse)), this._set(le);
        else Qe && this._fallBackToPersistedFlags();
        Qe || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(Qe)
      }
      override(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: ee,
          suppressWarning: Qe
        })
      }
      overrideFeatureFlags(ee) {
        this._overrideFeatureFlags(ee)
      }
      _overrideFeatureFlags(ee) {
        if (this._client) {
          if (!1 === ee) return this._remove([pe, ce]), this._fireFeatureFlagsCallbacks(), void si.info("All overrides cleared");
          if (pj(ee)) return this._set({
            [pe]: Xi(ee)
          }), this._fireFeatureFlagsCallbacks(), void si.info("Flag overrides set", {
            flags: ee
          });
          if (ee && "object" == typeof ee && ("flags" in ee || "payloads" in ee)) {
            var Qe;
            const je = ee;
            this._override_warning = Boolean(null !== (Qe = je.suppressWarning) && void 0 !== Qe && Qe);
            const le = {},
              Me = je.flags,
              ae = je.payloads;
            return Me && (le[pe] = pj(Me) ? Xi(Me) : Me), ae && (le[ce] = ae), Object.keys(le).length && this._set(le), !1 === Me && !1 === ae ? this._remove([pe, ce]) : !1 === Me ? this._remove(pe) : !1 === ae && this._remove(ce), this._fireFeatureFlagsCallbacks(), !1 === Me ? si.info("Flag overrides cleared") : Me && si.info("Flag overrides set", {
              flags: Me
            }), void(!1 === ae ? si.info("Payload overrides cleared") : ae && si.info("Payload overrides set", {
              payloads: ae
            }))
          }
          if (ee && "object" == typeof ee) return this._set({
            [pe]: ee
          }), this._fireFeatureFlagsCallbacks(), void si.info("Flag overrides set", {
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
            flags: Qe,
            flagVariants: je
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            ee(Qe, je)
          } catch (ee) {
            this._logger.error("Error while running feature flags callback", ee)
          }
        }
        return () => this.removeFeatureFlagsHandler(ee)
      }
      updateEarlyAccessFeatureEnrollment(ee, Qe, je) {
        var le;
        const Me = (this._prop("$early_access_features") || []).find((Qe => Qe.flagKey === ee)),
          ae = {
            [`$feature_enrollment/${ee}`]: Qe
          },
          Re = {
            $feature_flag: ee,
            $feature_enrollment: Qe,
            $set: ae
          };
        Me && (Re.$early_access_feature_name = Me.name), je && (Re.$feature_enrollment_stage = je);
        const Ye = mM(mM({}, this.getFlagVariants()), {}, {
          [ee]: Qe
        });
        null === (le = this._crossTabPersistence) || void 0 === le || le.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [ee],
          $enabled_feature_flags: [ee],
          $stored_person_properties: Object.keys(ae)
        }), this._set({
          [ne]: Object.keys(xi(Ye)),
          [Ae]: Ye,
          [fe]: mM(mM({}, this._prop("$stored_person_properties") || {}), ae)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var re;
          null === (re = this._client) || void 0 === re || re.capture("$feature_enrollment_update", Re)
        } catch (ee) {
          this._logger.error("Failed to capture early access feature enrollment", ee)
        }
      }
      getEarlyAccessFeatures(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          je = arguments.length > 2 ? arguments[2] : void 0;
        const le = this._prop(Re);
        !le || Qe ? this._getEarlyAccessFeatures(ee, je) : ee(le)
      }
      _getEarlyAccessFeatures(ee, Qe) {
        var je = this;
        return dj((function*() {
          const le = je._client;
          if (!le) return;
          const Me = Qe ? `&${Qe.map((ee=>`stage=${ee}`)).join("&")}` : "";
          let ae;
          try {
            const ee = yield le.sendRequest(`/api/early_access_features/?token=${le.projectToken}${Me}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!ee.json) return;
            ae = ee.json.earlyAccessFeatures, je._set({
              [Re]: ae
            })
          } catch (ee) {
            return void je._logger.error("Early access feature request failed", ee)
          }
          try {
            ee(ae)
          } catch (ee) {
            je._logger.error("Early access feature callback failed", ee)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const ee = this.getFlags(),
          Qe = this.getFlagVariants();
        return {
          flags: ee.filter((ee => Qe[ee])),
          flagVariants: Object.keys(Qe).filter((ee => Qe[ee])).reduce(((ee, je) => (ee[je] = Qe[je], ee)), {})
        }
      }
      _fireFeatureFlagsCallbacks(ee) {
        this._rebuildEventProperties();
        const {
          flags: Qe,
          flagVariants: je
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((le => {
          try {
            le(Qe, je, {
              errorsLoading: ee
            })
          } catch (ee) {
            this._logger.error("Error while running feature flags callback", ee)
          }
        }))
      }
      setPersonPropertiesForFlags(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(ee, Qe)
      }
      _setPersonPropertiesForFlags(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const je = this._prop("$stored_person_properties") || {},
          le = (null == ee ? void 0 : ee.$set) || ((null == ee ? void 0 : ee.$set_once) ? {} : ee),
          Me = null == ee ? void 0 : ee.$set_once,
          ae = {};
        if (Me)
          for (const Re in Me)({}).hasOwnProperty.call(Me, Re) && (Re in je || (ae[Re] = Me[Re]));
        this._set({
          [fe]: mM(mM(mM({}, je), ae), le)
        }), Qe && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const je = mM({}, this._prop("$stored_person_properties") || {});
        ee.forEach((ee => {
          delete je[ee]
        })), this._set({
          [fe]: je
        }), Qe && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(fe), ee && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const je = this._prop("$stored_group_properties") || {},
          le = mM({}, je);
        for (const Me of Object.keys(ee)) le[Me] = mM(mM({}, je[Me]), ee[Me]);
        this._set({
          [we]: le
        }), Qe && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(ee) {
        if (ee) {
          const Qe = this._prop("$stored_group_properties") || {};
          this._set({
            [we]: mM(mM({}, Qe), {}, {
              [ee]: {}
            })
          })
        } else this._remove(we)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "sj"), this._settleReloads(this._activeReloads, "sj"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const Vi = CR("[FeatureFlags]");
    var ui = class {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(ee, Qe)
      }
      update(ee, Qe) {
        this._snapshot = ((ee, Qe) => {
          var je, le, Me, ae, Re, ne, Ye, re;
          return {
            bootstrap: {
              featureFlags: null !== (je = null === (le = ee.bootstrap) || void 0 === le ? void 0 : le.featureFlags) && void 0 !== je ? je : void 0,
              featureFlagPayloads: null !== (Me = null === (ae = ee.bootstrap) || void 0 === ae ? void 0 : ae.featureFlagPayloads) && void 0 !== Me ? Me : void 0
            },
            remoteRequestsDisabled: Qe,
            featureFlagsDisabled: !!ee.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!ee.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!ee.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: ee.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (Re = ee.remote_config_refresh_interval_ms) && void 0 !== Re ? Re : 3e5,
            idleRefreshBackoff: hj(ee.remote_config_refresh_interval_ms),
            requestTimeoutMs: ee.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (ne = ee.feature_flag_request_max_retries) && void 0 !== ne ? ne : 1),
            compression: ee.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (Ye = null !== (re = ee.evaluation_contexts) && void 0 !== re ? re : ee.evaluation_environments) && void 0 !== Ye ? Ye : [],
            flagKeys: pj(ee.flag_keys) ? ee.flag_keys : void 0
          }
        })(ee, Qe), !ee.evaluation_environments || ee.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (Vi.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), hj(ee.flag_keys) || pj(ee.flag_keys) || Vi.error("Invalid flag_keys found:", ee.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const Zi = ee => Wj(ee) && ("RangeError" === ee.name && 0 === ee.message.indexOf("Maximum call stack size exceeded") || "InternalError" === ee.name && "too much recursion" === ee.message),
      Di = CR("[Error tracking]"),
      eA = "webkit-masked-url:",
      QA = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      jA = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", eA],
      lA = ["__firefox__", "__gCrWeb"],
      MA = "Refusing to render web experiment since the viewer is a likely bot",
      aA = {
        icontains: (ee, Qe) => Qe.toLowerCase().indexOf(ee.toLowerCase()) > -1,
        not_icontains: (ee, Qe) => -1 === Qe.toLowerCase().indexOf(ee.toLowerCase()),
        regex: (ee, Qe) => MK(Qe, ee),
        not_regex: (ee, Qe) => !MK(Qe, ee),
        exact: (ee, Qe) => Qe === ee,
        is_not: (ee, Qe) => Qe !== ee
      },
      RA = CR("[Conversations]"),
      nA = "Conversations not available yet.";

    function YA(ee, Qe) {
      var je, le, Me, ae, Re, ne, Ye;
      const re = null !== (je = null == ee ? void 0 : ee.flushIntervalMs) && void 0 !== je ? je : 3e3,
        oe = null !== (le = null == ee ? void 0 : ee.maxBufferSize) && void 0 !== le ? le : 100,
        Ke = (null == Qe ? void 0 : Qe.consoleCapture) ? void 0 : null !== (Me = null == ee ? void 0 : ee.maxLogsPerInterval) && void 0 !== Me ? Me : 1e3,
        ie = hj(Ke) ? Math.max(oe, 2048) : Math.max(oe, Ke),
        Ae = mM(mM({}, function() {
          let ee = "",
            Qe = "";
          try {
            var je;
            const le = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              Me = null == le || null === (je = le.navigator) || void 0 === je ? void 0 : je.userAgent;
            Me && ([ee, Qe] = Vl(Me))
          } catch (ee) {}
          return function(ee, Qe) {
            const je = function(ee) {
              if (ee) return {}.hasOwnProperty.call(pR, ee) ? pR[ee] : ee
            }(ee);
            return mM(mM({}, je ? {
              "os.name": je
            } : {}), Qe ? {
              "os.version": Qe
            } : {})
          }(ee, Qe)
        }()), null == ee ? void 0 : ee.resourceAttributes);
      return {
        serviceName: null !== (ae = null !== (Re = null == Ae ? void 0 : Ae["service.name"]) && void 0 !== Re ? Re : null == ee ? void 0 : ee.serviceName) && void 0 !== ae ? ae : null == Qe ? void 0 : Qe.serviceNameDefault,
        serviceVersion: null !== (ne = null == Ae ? void 0 : Ae["service.version"]) && void 0 !== ne ? ne : null == ee ? void 0 : ee.serviceVersion,
        environment: null !== (Ye = null == Ae ? void 0 : Ae["deployment.environment"]) && void 0 !== Ye ? Ye : null == ee ? void 0 : ee.environment,
        resourceAttributes: Ae,
        beforeSend: null == ee ? void 0 : ee.beforeSend,
        flushIntervalMs: re,
        maxBufferSize: oe,
        maxQueueSize: ie,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: re,
        maxLogsPerInterval: Ke,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const rA = ["debug", "log", "warn", "error", "info"],
      oA = ee => {
        for (; null == ee ? void 0 : ee.__rrweb_original__;) ee = ee.__rrweb_original__;
        return ee
      },
      KA = "console",
      iA = "__posthogHandledLogsRequestError",
      AA = (ee, Qe) => {
        const je = ee instanceof Error ? ee : new Error(Qe);
        return je[iA] = !0, je
      },
      wA = ee => !!ee && "object" == typeof ee && !0 === ee[iA];
    var fA = class {
      get _coreLogger() {
        var ee = this;
        return mM(mM({}, this._logger), {}, {
          error: function() {
            for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
            je.some(wA) || ee._logger.error(...je)
          }
        })
      }
      constructor(ee, Qe) {
        var je;
        this._configSource = ee, this._getSdkContext = Qe, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = CR("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var ee, Qe;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (ee = this._core) || void 0 === ee || ee.onReconnect(), null === (Qe = this._consoleCore) || void 0 === Qe || Qe.onReconnect())
        }, this._isLogsEnabled = !!(null === (je = ee.get()) || void 0 === je ? void 0 : je.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (le) {
            this._window = void 0
          }
          this._window && (xR(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(ee, Qe, je, le) {
        this._listenForReconnect();
        const Me = YA(this._configSource.get(), je);
        return [new zR(this._createHost(ee, Qe), Me, this._coreLogger, (() => this._getSdkContext()), (ee => ee()), void 0, le), Me]
      }
      _getCore() {
        const ee = this._configSource.get();
        var Qe;
        return this._core && this._resolvedFrom === ee || (null === (Qe = this._core) || void 0 === Qe || Qe.reset(), this._resolvedFrom = ee, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (ee => {
          this._queue = ee
        }))), this._core
      }
      _getConsoleCore() {
        const ee = this._configSource.get();
        var Qe;
        return this._consoleCore && this._consoleResolvedFrom === ee || (null === (Qe = this._consoleCore) || void 0 === Qe || Qe.reset(), this._consoleResolvedFrom = ee, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (ee => {
          this._consoleQueue = ee
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, KA)), this._consoleCore
      }
      setup(ee) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = ee, this._logger = ee.logger.createLogger("[logs]"), gi(ee.kv.initialize(), (() => {
          this._disposed || this._finishSetup(ee)
        }))
      }
      _finishSetup(ee) {
        var Qe;
        this._listenForReconnect(), (null === (Qe = this._configSource.get()) || void 0 === Qe ? void 0 : Qe.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && ee.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let je = !1;
        const le = ee.onRemoteConfig((ee => {
          var Qe;
          je = ee.ok && !0 === (null === (Qe = ee.config.logs) || void 0 === Qe ? void 0 : Qe.captureConsoleLogs), this.onRemoteConfig(ee)
        }));
        this._disposed ? le.dispose() : (this._remoteConfigSubscription = le, je || this.loadIfEnabled())
      }
      dispose() {
        var ee, Qe, je, le, Me, ae, Re;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (ee = this._remoteConfigSubscription) || void 0 === ee || ee.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (Qe = this._window) || void 0 === Qe || Qe.removeEventListener("online", this._onReconnect), null === (je = this._consoleLogsDispose) || void 0 === je || je.call(this), this._consoleLogsDispose = void 0, null === (le = this._core) || void 0 === le || le.clearQueue(), null === (Me = this._consoleCore) || void 0 === Me || Me.clearQueue(), null === (ae = this._core) || void 0 === ae || ae.reset(), null === (Re = this._consoleCore) || void 0 === Re || Re.reset())
      }
      onRemoteConfig(ee) {
        var Qe, je;
        if (this._disposed) return;
        const le = ee.ok ? null === (Qe = ee.config.logs) || void 0 === Qe ? void 0 : Qe.captureConsoleLogs : void 0;
        tj(le) ? this._stopRecorderStartedByPersistedHint() : (null === (je = this._client) || void 0 === je || je.kv.set(this._configSource.captureHintKey, !!le), le ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var ee, Qe, je, le;
        this._stopConsoleRecorder(), null === (ee = this._core) || void 0 === ee || ee.clearQueue(), this._queue = [], null === (Qe = this._core) || void 0 === Qe || Qe.reset(), null === (je = this._consoleCore) || void 0 === je || je.clearQueue(), this._consoleQueue = [], null === (le = this._consoleCore) || void 0 === le || le.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(ee) {
        !this._disposed && this._client && this._getCore().captureLog(ee)
      }
      captureConsoleLog(ee) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(ee)
      }
      captureBufferedConsoleLog(ee, Qe, je) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(ee, {
          context: Qe,
          occurredAtMs: je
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
        var ee, Qe = this;
        if (this._isRecordingConsole || !(null === (ee = this._window) || void 0 === ee ? void 0 : ee.console)) return;
        const je = YA(this._configSource.get()).maxBufferSize;
        let le = !0;
        this._consoleRecorderUnpatchers.push((() => {
          le = !1
        }));
        for (const Me of rA) {
          let ae;
          try {
            ae = oA(this._window.console[Me])
          } catch (ee) {
            continue
          }
          ae && this._consoleRecorderUnpatchers.push(Ri(this._window.console, Me, (ee => {
            const Re = function() {
              for (var ae = arguments.length, Re = new Array(ae), ne = 0; ne < ae; ne++) Re[ne] = arguments[ne];
              try {
                le && Qe._recordConsoleEntry(Me, Re, je)
              } catch (Me) {}
              return ee.apply(Qe._window.console, Re)
            };
            return Re.__rrweb_original__ = ae, Re
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(ee, Qe, je) {
        var le;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== Qe.length)
          if (null === (le = this._client) || void 0 === le ? void 0 : le.canCapture) {
            if (je > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: ee,
                  args: Qe,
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
          trace: (ee, Qe) => this.captureLog({
            body: ee,
            level: "trace",
            attributes: Qe
          }),
          debug: (ee, Qe) => this.captureLog({
            body: ee,
            level: "debug",
            attributes: Qe
          }),
          info: (ee, Qe) => this.captureLog({
            body: ee,
            level: "info",
            attributes: Qe
          }),
          warn: (ee, Qe) => this.captureLog({
            body: ee,
            level: "warn",
            attributes: Qe
          }),
          error: (ee, Qe) => this.captureLog({
            body: ee,
            level: "error",
            attributes: Qe
          }),
          fatal: (ee, Qe) => this.captureLog({
            body: ee,
            level: "fatal",
            attributes: Qe
          })
        }), this._capture_logger
      }
      flushLogs(ee) {
        this._client && (ee ? this._flushViaTransport(ee) : (this._core && this._core.flush().catch((ee => this._logFlushError(ee))), this._consoleCore && this._consoleCore.flush().catch((ee => this._logFlushError(ee)))))
      }
      flush() {
        var ee = this;
        return dj((function*() {
          var Qe, je;
          const le = null === (Qe = ee._core) || void 0 === Qe ? void 0 : Qe.flush().catch((Qe => ee._logFlushError(Qe))),
            Me = null === (je = ee._consoleCore) || void 0 === je ? void 0 : je.flush().catch((Qe => ee._logFlushError(Qe)));
          yield le, yield Me
        }))()
      }
      _logFlushError(ee) {
        wA(ee) || this._logger.error("PostHog logs flush failed:", ee)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const ee = this._getConsoleLoader();
        if (ee) {
          this._isLoading = !0;
          try {
            ee(((ee, Qe) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (ee || !Qe) this._logger.error("Could not load logs script", ee), this._stopConsoleRecorder();
                else {
                  const ee = this._takeConsoleBuffer();
                  this._consoleLogsDispose = Qe.initialize(this._client), this._isLoaded = !0, ee.length > 0 && Qe.replay(this._client, ee)
                }
            }))
          } catch (ee) {
            throw this._isLoading = !1, ee
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(ee, Qe) {
        const je = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !je.canCapture
          },
          getPersistedProperty: Qe => Qe === Yj.LogsQueue ? ee() : void 0,
          setPersistedProperty(ee, je) {
            ee === Yj.LogsQueue && Qe(null != je ? je : [])
          },
          _sendLogsBatch: ee => this._sendLogsBatch(ee),
          getLibraryId: () => je.library.name,
          getLibraryVersion: () => je.library.version
        }
      }
      _sendLogsBatch(ee) {
        return new Promise((Qe => {
          if (CY(this._consecutiveStatusZeroFailures, 3)) return void Qe({
            kind: "fatal",
            error: AA(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let je = !1;
          const le = ee => {
              je || (je = !0, clearTimeout(Me), Qe(ee))
            },
            Me = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), le({
                kind: "retry-later",
                error: AA(void 0, "logs request timed out")
              })
            }), 9e4),
            ae = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: ee,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((ee => {
            var Qe;
            const je = ee.statusCode;
            this._trackEndpointReachability(je, ae), je >= 200 && 300 > je ? le({
              kind: "ok"
            }) : 413 === je ? le({
              kind: "too-large"
            }) : 0 !== je && 408 !== je && 429 !== je && 500 > je ? le({
              kind: "fatal",
              error: new Error(`logs request failed with status ${je}`)
            }) : 0 === je ? (ee.error || this._logger.warn("Logs request failed before receiving an HTTP response"), le({
              kind: "retry-later",
              error: AA(ee.error, "logs request failed before receiving an HTTP response")
            })) : le({
              kind: "retry-later",
              error: null !== (Qe = ee.error) && void 0 !== Qe ? Qe : new Error(`logs request failed with status ${je}`)
            })
          }), (ee => {
            le({
              kind: "retry-later",
              error: ee
            })
          }))
        }))
      }
      _trackEndpointReachability(ee, Qe) {
        (0 !== ee || Qe) && (this._consecutiveStatusZeroFailures = yY(ee, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(ee) {
        this._queue.length > 0 && this._drainQueueViaTransport(ee, this._queue, this._resolvedConfig, this._client.library.name, (ee => {
          this._queue = ee
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(ee, this._consoleQueue, this._consoleResolvedConfig, KA, (ee => {
          this._consoleQueue = ee
        }))
      }
      _drainQueueViaTransport(ee, Qe, je, le, Me) {
        if (0 === Qe.length) return;
        const ae = Qe.map((ee => ee.record));
        Me([]);
        const Re = FR(ae, GR(je, this._client.library.name, this._client.library.version), le, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: Re,
          compression: "best-available",
          transport: ee,
          timeoutMs: 6e4
        }).catch((ee => this._logFlushError(ee)))
      }
    };
    const NA = CR("[NetworkMetrics]"),
      PA = () => {
        var ee;
        return (null == VQ || null === (ee = VQ.performance) || void 0 === ee ? void 0 : ee.now) ? VQ.performance.now() : Date.now()
      },
      mA = {
        "http:": 80,
        "https:": 443
      },
      pA = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      cA = (ee, Qe) => {
        var je;
        const le = String(Qe);
        return {
          method: String(ee).toUpperCase(),
          url: (null === (je = HY(le)) || void 0 === je ? void 0 : je.href) || le
        }
      },
      vA = function(ee, Qe, je, le, Me, ae) {
        let Re = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var ne, Ye;
          const re = Me();
          if (!re) return;
          const oe = je || void 0,
            Ke = PA() - le,
            ie = HY(Qe.url);
          if (ie && "http:" !== ie.protocol && "https:" !== ie.protocol) return;
          const Ae = {
              url: (null == ie ? void 0 : ie.href) || Qe.url,
              method: Qe.method
            },
            we = cj(re.name) ? re.name(Ae) : Gj(re.name) ? re.name : "http.client.request.duration";
          if (!we) return;
          const fe = Re && !oe ? void 0 : ((ee, Qe) => ee ? 400 > ee ? void 0 : String(ee) : (null == Qe ? void 0 : Qe.name) || "_OTHER")(oe, ae),
            Ne = mM(mM(mM(mM(mM({}, (ee => {
              const Qe = pA.has(ee) ? ee : "_OTHER";
              return mM({
                "http.request.method": Qe
              }, "_OTHER" === Qe && ee !== Qe ? {
                "http.request.method_original": ee
              } : {})
            })(Ae.method)), ie ? (ee => {
              return {
                "server.address": ee.hostname.startsWith("[") && ee.hostname.endsWith("]") ? ee.hostname.slice(1, -1) : ee.hostname,
                "server.port": Number(ee.port) || mA[ee.protocol],
                "url.scheme": ee.protocol.slice(0, -1),
                "url.template": (Qe = ee.pathname, Qe.split("/").map((ee => (ee => /^\d+$/.test(ee) || ee.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(ee))(ee) ? ":id" : ee)).join("/"))
              };
              var Qe
            })(ie) : {}), oe ? {
              "http.response.status_code": oe
            } : {}), fe ? {
              "error.type": fe
            } : {}), null === (ne = re.attributes) || void 0 === ne ? void 0 : ne.call(re, Ae, {
              status: oe,
              durationMs: Ke
            }));
          null === (Ye = ee.metrics) || void 0 === Ye || Ye.histogram(we, Ke, {
            unit: "ms",
            attributes: Ne
          })
        } catch (ee) {
          NA.error("Failed to record network metric", ee)
        }
      },
      SA = () => {},
      hA = (ee, Qe) => cj(null == VQ ? void 0 : VQ.fetch) ? Ri(VQ, "fetch", (je => function() {
        for (var le = arguments.length, Me = new Array(le), ae = 0; ae < le; ae++) Me[ae] = arguments[ae];
        const Re = PA(),
          ne = je.apply(this, Me);
        if (!Qe()) return ne;
        try {
          var Ye, re, oe;
          const [je, le] = Me, ae = cA(null !== (Ye = null !== (re = null == le ? void 0 : le.method) && void 0 !== re ? re : null == je ? void 0 : je.method) && void 0 !== Ye ? Ye : "GET", null !== (oe = null == je ? void 0 : je.url) && void 0 !== oe ? oe : je);
          return ne.then((je => (vA(ee, ae, null == je ? void 0 : je.status, Re, Qe, void 0, !0), je)), (je => {
            throw vA(ee, ae, void 0, Re, Qe, je), je
          }))
        } catch (ee) {
          return NA.error("Failed to observe fetch", ee), ne
        }
      })) : SA,
      GA = (ee, Qe) => {
        var je;
        const le = null == VQ || null === (je = VQ.XMLHttpRequest) || void 0 === je ? void 0 : je.prototype;
        if (!le) return SA;
        const Me = new WeakMap,
          ae = Ri(le, "open", (ee => function() {
            for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
            try {
              (() => vo.has(this))() || Me.set(this, cA(je[0], je[1]))
            } catch (ee) {
              NA.error("Failed to observe XHR open", ee)
            }
            return ee.apply(this, je)
          })),
          Re = Ri(le, "send", (je => function() {
            let le;
            try {
              const je = Me.get(this);
              if (je && Qe()) {
                const Me = PA();
                le = () => {
                  this.removeEventListener("loadend", le), vA(ee, je, this.status, Me, Qe)
                }, xR(this, "loadend", le)
              }
            } catch (ee) {
              NA.error("Failed to observe XHR send", ee)
            }
            try {
              for (var ae = arguments.length, Re = new Array(ae), ne = 0; ne < ae; ne++) Re[ne] = arguments[ne];
              return je.apply(this, Re)
            } catch (ee) {
              throw le && this.removeEventListener("loadend", le), ee
            }
          }));
        return () => {
          ae(), Re()
        }
      },
      FA = new WeakMap,
      gA = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      tA = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function BA(ee) {
      if (ee) return !0 === ee ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== ee.intent,
        model: !1 !== ee.model
      }
    }

    function zA(ee, Qe) {
      return {}.hasOwnProperty.call(ee, Qe)
    }

    function LA(ee, Qe) {
      const je = Object.create(ee);
      return Qe && Object.defineProperty(je, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: Qe
      }), je
    }

    function TA(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!Gj(ee)) return;
      const le = ee.trim();
      return le ? (je ? function(ee, Qe) {
        return function(ee) {
          return ee.length >= 10240 && (ta.test(ee) || function(ee) {
            const Qe = La.exec(ee);
            if (!Qe) return !1;
            let je;
            try {
              je = decodeURIComponent(ee.slice(Qe[0].length))
            } catch (ee) {
              return !1
            }
            return Ta.test(je.replace(/[\r\n]/g, ""))
          }(ee) || za.test(ee) && Ba.test(ee))
        }(ee) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(ee, Qe, je) {
          const le = 4 * je.maxStringLength;
          if (ee.length > le) {
            const Me = Qe(ee.slice(0, function(ee, Qe) {
              let je = Qe;
              for (; je > 0 && !Wa.test(ee[je - 1]);) je--;
              return je
            }(ee, le)));
            if (Me.length >= 2 * je.maxStringLength) return Me + je.truncationSuffix
          }
          return Qe(ee)
        }(ee, (ee => function(ee) {
          return nR(ee, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(ee) {
          let Qe = ee.replace(da, " ");
          return Qe = Qe.replace(ka, ga), Qe = Qe.replace(Oa, ga), Qe = Qe.replace(Xa, `$1${ga}`), Qe = Qe.replace(Ea, oR), Qe = Qe.replace(xa, ga), Qe = Qe.replace(ua, `$1${ga}`), Qe = Qe.replace(Za, `$1${ga}`), Qe
        }(YR(ee)))), Qe)
      }(le, tA) : le).slice(0, Qe) : void 0
    }

    function UA(ee) {
      try {
        return vj(ee) && !0 === ee.isError
      } catch (ee) {
        return !1
      }
    }
    const qA = {
        featureFlags: class extends Ei {
          constructor(ee) {
            const Qe = new ui(ee.config, ee._shouldDisableFlags());
            super(Qe), this.name = SK, this._instance = ee, this._mutableConfigSource = Qe
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(ee, Qe) {
            this._mutableConfigSource.update(ee, Qe), this._onConfigUpdated()
          }
        }
      },
      JA = {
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
            var ee, Qe;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (ee = null === (Qe = this._lazyLoadedSessionRecording) || void 0 === Qe ? void 0 : Qe.status) && void 0 !== ee ? ee : this._recordingStatus
          }
          constructor(ee) {
            if (this._instance = ee, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = Ai, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var ee, Qe;
                if (!(null == DQ ? void 0 : DQ.visibilityState) || "visible" === DQ.visibilityState) return !0;
                const je = null == VQ || null === (ee = VQ.performance) || void 0 === ee || null === (Qe = ee.getEntriesByType) || void 0 === Qe ? void 0 : Qe.call(ee, "visibility-state");
                return !(null == je ? void 0 : je.length) || je.some((ee => "visible" === ee.name))
              })(), this._onVisibilityChange = () => {
                var ee, Qe;
                "visible" === (null == DQ ? void 0 : DQ.visibilityState) && (this._documentWasEverVisible = !0, null === (ee = this._lazyLoadedSessionRecording) || void 0 === ee || null === (Qe = ee.setDocumentWasEverVisible) || void 0 === Qe || Qe.call(ee, !0))
              }, !this._instance.sessionManager) throw fi.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == DQ ? void 0 : DQ.addEventListener) && xR(DQ, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: ee = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var Qe;
            this._sessionRecordingDisposed = !0, null == DQ || null === (Qe = DQ.removeEventListener) || void 0 === Qe || Qe.call(DQ, "visibilitychange", this._onVisibilityChange), ee ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var ee;
            const Qe = !!(null === (ee = this._instance.get_property("$session_recording_remote_config")) || void 0 === ee ? void 0 : ee.enabled),
              je = !this._config.disable_session_recording,
              le = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return VQ && Qe && je && !le
          }
          startIfEnabledOrStop(ee) {
            var Qe;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (Qe = this._lazyLoadedSessionRecording) || void 0 === Qe ? void 0 : Qe.isStarted)) return;
            const je = !hj(Object.assign) && !hj(Array.from);
            this._isRecordingEnabled && je ? (this._lazyLoadAndStart(ee), fi.info("starting")) : (this._recordingStatus = Ai, this.stopRecording())
          }
          _lazyLoadAndStart(ee) {
            var Qe, je;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = wi), (null == nj || null === (Qe = nj.__PosthogExtensions__) || void 0 === Qe || null === (Qe = Qe.rrweb) || void 0 === Qe ? void 0 : Qe.record) && (null === (je = nj.__PosthogExtensions__) || void 0 === je ? void 0 : je.initSessionRecording)) this._onScriptLoaded(ee);
              else {
                var le, Me;
                const Qe = this._instance.sessionManager;
                null === (le = nj.__PosthogExtensions__) || void 0 === le || null === (Me = le.loadExternalDependency) || void 0 === Me || Me.call(le, this._instance, this._scriptName, (je => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === Qe) return je ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), fi.error("could not load recorder", je)) : void this._onScriptLoaded(ee);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var ee, Qe;
            null === (ee = this._persistFlagsOnSessionListener) || void 0 === ee || ee.call(this), this._persistFlagsOnSessionListener = void 0, null === (Qe = this._lazyLoadedSessionRecording) || void 0 === Qe || Qe.stop()
          }
          _discardRecording() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var Qe, je;
            null === (Qe = this._persistFlagsOnSessionListener) || void 0 === Qe || Qe.call(this), this._persistFlagsOnSessionListener = void 0, null === (je = this._lazyLoadedSessionRecording) || void 0 === je || je.discard({
              discardProducerEvents: ee
            })
          }
          _resetSampling() {
            var ee, Qe;
            null === (ee = this._persistence) || void 0 === ee || ee.unregister("$session_is_sampled"), null === (Qe = this._persistence) || void 0 === Qe || Qe.unregister("$replay_sample_rate")
          }
          _validateSampleRate(ee, Qe) {
            if (tj(ee)) return null;
            const je = Bj(ee) ? ee : parseFloat(ee);
            return "number" != typeof(le = je) || !Number.isFinite(le) || 0 > le || le > 1 ? (fi.warn(`${Qe} must be between 0 and 1. Ignoring invalid value:`, ee), null) : je;
            var le
          }
          _persistRemoteConfig(ee) {
            if (this._persistence) {
              var Qe, je;
              const le = this._persistence,
                Me = () => {
                  var Qe;
                  const je = !1 === ee.sessionRecording ? void 0 : ee.sessionRecording,
                    Me = this._validateSampleRate(null === (Qe = this._config.session_recording) || void 0 === Qe ? void 0 : Qe.sampleRate, "session_recording.sampleRate"),
                    ae = this._validateSampleRate(null == je ? void 0 : je.sampleRate, "remote config sampleRate"),
                    Re = null != Me ? Me : ae;
                  tj(Re) && this._resetSampling();
                  const ne = null == je ? void 0 : je.minimumDurationMilliseconds;
                  le.register({
                    [ke]: mM(mM({
                      cache_timestamp: Date.now(),
                      enabled: !!je
                    }, je), {}, {
                      networkPayloadCapture: mM({
                        capturePerformance: ee.capturePerformance
                      }, null == je ? void 0 : je.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == je ? void 0 : je.recordCanvas,
                        fps: null == je ? void 0 : je.canvasFps,
                        quality: null == je ? void 0 : je.canvasQuality
                      },
                      sampleRate: Re,
                      minimumDurationMilliseconds: hj(ne) ? null : ne,
                      endpoint: null == je ? void 0 : je.endpoint,
                      triggerMatchType: null == je ? void 0 : je.triggerMatchType,
                      masking: null == je ? void 0 : je.masking,
                      urlTriggers: null == je ? void 0 : je.urlTriggers,
                      version: null == je ? void 0 : je.version,
                      triggerGroups: null == je ? void 0 : je.triggerGroups
                    })
                  })
                };
              Me(), null === (Qe = this._persistFlagsOnSessionListener) || void 0 === Qe || Qe.call(this), this._persistFlagsOnSessionListener = null === (je = this._instance.sessionManager) || void 0 === je ? void 0 : je.onSessionId(Me)
            }
          }
          onRemoteConfig(ee) {
            const Qe = ee.ok ? ee.config : void 0;
            return Qe && "sessionRecording" in Qe ? !1 === Qe.sessionRecording ? (this._persistRemoteConfig(Qe), void this._discardRecording()) : (this._persistRemoteConfig(Qe), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [LQ]: !0
            }), fi.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(ee) {
            let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var je;
            (null === (je = this._lazyLoadedSessionRecording) || void 0 === je ? void 0 : je.log) ? this._lazyLoadedSessionRecording.log(ee, Qe): fi.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var ee, Qe;
            const je = null === (ee = this._instance) || void 0 === ee || null === (ee = ee.persistence) || void 0 === ee ? void 0 : ee.get_property(ke);
            return (null == je || null === (Qe = je.scriptConfig) || void 0 === Qe ? void 0 : Qe.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const ee = this._instance.get_property(ke);
            if (!ee) return !1;
            let Qe;
            try {
              Qe = "object" == typeof ee ? ee : JSON.parse(ee)
            } catch (ee) {
              return fi.warn("persisted remote config for session recording is invalid and will be ignored", ee), !1
            }
            return !tj(Qe.cache_timestamp) && 36e5 >= Date.now() - Qe.cache_timestamp
          }
          _onScriptLoaded(ee) {
            var Qe, je, le;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (Qe = nj.__PosthogExtensions__) || void 0 === Qe ? void 0 : Qe.initSessionRecording)) return fi.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [zQ]: !0
              });
              var Me;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (Me = nj.__PosthogExtensions__) || void 0 === Me ? void 0 : Me.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", fi.info("persisted remote config is stale, requesting fresh config before starting"), void new Hr(this._instance).load()
              }
              this._recordingStatus = wi, null === (je = (le = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === je || je.call(le, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(ee)
            } else this._recordingStatus = Ai
          }
          onRRwebEmit(ee) {
            var Qe, je;
            null === (Qe = this._lazyLoadedSessionRecording) || void 0 === Qe || null === (je = Qe.onRRwebEmit) || void 0 === je || je.call(Qe, ee)
          }
          overrideLinkedFlag() {
            var ee, Qe;
            this._lazyLoadedSessionRecording || null === (Qe = this._persistence) || void 0 === Qe || Qe.register({
              $replay_override_linked_flag: !0
            }), null === (ee = this._lazyLoadedSessionRecording) || void 0 === ee || ee.overrideLinkedFlag()
          }
          overrideSampling() {
            var ee, Qe;
            this._lazyLoadedSessionRecording || null === (Qe = this._persistence) || void 0 === Qe || Qe.register({
              $replay_override_sampling: !0
            }), null === (ee = this._lazyLoadedSessionRecording) || void 0 === ee || ee.overrideSampling()
          }
          overrideTrigger(ee) {
            var Qe, je;
            this._lazyLoadedSessionRecording || null === (je = this._persistence) || void 0 === je || je.register({
              ["url" === ee ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (Qe = this._lazyLoadedSessionRecording) || void 0 === Qe || Qe.overrideTrigger(ee)
          }
          get sdkDebugProperties() {
            var ee;
            const Qe = {};
            for (const le of Ni) {
              var je;
              const ee = null === (je = this._instance.sessionPersistence) || void 0 === je ? void 0 : je.get_property(le);
              hj(ee) || (Qe[le] = ee)
            }
            return mM(mM({}, Qe), (null === (ee = this._lazyLoadedSessionRecording) || void 0 === ee ? void 0 : ee.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(ee, Qe) {
            var je;
            return !!(null === (je = this._lazyLoadedSessionRecording) || void 0 === je ? void 0 : je.tryAddCustomEvent(ee, Qe))
          }
          flushBeforeIdentityReset() {
            var ee, Qe;
            null === (ee = this._lazyLoadedSessionRecording) || void 0 === ee || null === (Qe = ee.flushBeforeIdentityReset) || void 0 === Qe || Qe.call(ee)
          }
        }
      },
      WA = {
        autocapture: class extends Qi {
          constructor(ee) {
            super(new ji(ee)), this.instance = ee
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
            this.isEnabled && (WR.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, WR.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            VQ && VQ.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(ee) {
            var Qe;
            if (!VQ || (null === (Qe = VQ.history[ee]) || void 0 === Qe ? void 0 : Qe.__posthog_wrapped__)) return;
            const je = this;
            Ri(VQ.history, ee, (Qe => function(le, Me, ae) {
              var Re;
              je._isUrlChanging(ae) && je._flushPendingPageview(), Qe.call(this, le, Me, ae), je._capturePageview(ee, !je._isFlushingPageview && "popstate" !== (null == VQ || null === (Re = VQ.event) || void 0 === Re ? void 0 : Re.type))
            }))
          }
          _getCurrentLocation() {
            const ee = null == VQ ? void 0 : VQ.location;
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
            } : vj(ee) ? ee : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(ee) {
            const Qe = this._getCaptureOptions(),
              je = this._lastLocation;
            return !(!je || !(Qe.path && ee.pathname !== je.pathname || Qe.search && ee.search !== je.search || this._shouldCaptureHashChanges(Qe) && ee.hash !== je.hash))
          }
          _capturePageview(ee) {
            let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              Qe || this._flushPendingPageview();
              const je = this._getCurrentLocation();
              if (!je) return;
              if (this._hasLocationChanged(je)) {
                const je = () => this._instance.capture(OQ, {
                  navigation_type: ee
                });
                Qe ? (this._pendingPageview = je, Promise.resolve().then((() => this._flushPendingPageview()))) : je()
              }
              this._lastLocation = je
            } catch (Qe) {
              WR.error(`Error capturing ${ee} pageview`, Qe)
            }
          }
          _isUrlChanging(ee) {
            var Qe, je;
            return !(tj(ee) || !VQ) && (null === (Qe = HY(String(ee))) || void 0 === Qe ? void 0 : Qe.href) !== (null === (je = VQ.location) || void 0 === je ? void 0 : je.href)
          }
          _flushPendingPageview() {
            const ee = this._pendingPageview;
            if (ee) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                ee()
              } catch (ee) {
                WR.error("Error capturing deferred pageview", ee)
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
            xR(VQ, "popstate", ee), this._popstateListener = () => {
              VQ && VQ.removeEventListener("popstate", ee)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const ee = () => {
              this._capturePageview("hashchange")
            };
            xR(VQ, "hashchange", ee), this._hashchangeListener = () => {
              VQ && VQ.removeEventListener("hashchange", ee)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(ee) {
            var Qe;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = ee, this._enabledServerSide = !!(null === (Qe = this.instance.persistence) || void 0 === Qe ? void 0 : Qe.props[Je]), this.rageclicks = new VK(ee.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let ee = 5e3;
            return vj(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (ee = this._config.capture_heatmaps.flush_interval_milliseconds), ee
          }
          get isEnabled() {
            return tj(this._config.capture_heatmaps) ? tj(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              Pi.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var ee;
              clearInterval(null !== (ee = this._flushInterval) && void 0 !== ee ? ee : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(ee) {
            if (!ee.ok) return;
            const Qe = ee.config;
            if (!("heatmaps" in Qe)) return;
            const je = !!Qe.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [Je]: je
            }), this._enabledServerSide = je, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const ee = this._buffer;
            return this._buffer = void 0, ee
          }
          _onDeadClick(ee) {
            mi(ee.originalEvent) && this._onClick(ee.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == DQ ? void 0 : DQ.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            VQ && DQ && (this._flushHandler = this._flush.bind(this), xR(VQ, kQ, this._flushHandler), this._onClickHandler = ee => this._onClick(ee || (null == VQ ? void 0 : VQ.event)), xR(DQ, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = ee => this._onMouseMove(ee || (null == VQ ? void 0 : VQ.event)), xR(DQ, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new hY(this.instance, vY, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), xR(DQ, ve, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var ee;
            VQ && DQ && (this._flushHandler && VQ.removeEventListener(kQ, this._flushHandler), this._onClickHandler && DQ.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && DQ.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && DQ.removeEventListener(ve, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (ee = this._deadClicksCapture) || void 0 === ee || ee.stop(), this._initialized = !1)
          }
          _getProperties(ee, Qe) {
            const je = this.instance.scrollManager.scrollY(),
              le = this.instance.scrollManager.scrollX(),
              Me = this.instance.scrollManager.scrollElement(),
              ae = function(ee, Qe, je) {
                let le = ee;
                for (; le && Ln(le) && !Tn(le, "body");) {
                  if (le === je) return !1;
                  let ne;
                  try {
                    var Me, ae, Re;
                    ne = null === (Me = null !== (ae = null === (Re = le.ownerDocument) || void 0 === Re ? void 0 : Re.defaultView) && void 0 !== ae ? ae : VQ) || void 0 === Me ? void 0 : Me.getComputedStyle(le).position
                  } catch (ee) {
                    return !1
                  }
                  if (ij(Qe, ne)) return !0;
                  le = kn(le)
                }
                return !1
              }(Hn(ee), ["fixed", "sticky"], Me);
            return {
              x: ee.clientX + (ae ? 0 : le),
              y: ee.clientY + (ae ? 0 : je),
              target_fixed: ae,
              type: Qe
            }
          }
          _onClick(ee) {
            let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var je;
            if (zn(ee.target) || !mi(ee)) return;
            const le = this._getProperties(ee, Qe);
            (null === (je = this.rageclicks) || void 0 === je ? void 0 : je.isRageClick(ee.clientX, ee.clientY, (new Date).getTime())) && lY(Hn(ee), this.instance.config.rageclick) && this._capture(mM(mM({}, le), {}, {
              type: "rageclick"
            })), this._capture(le)
          }
          _onMouseMove(ee) {
            !zn(ee.target) && mi(ee) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(ee, "mousemove"))
            }), 500))
          }
          _capture(ee) {
            if (!VQ) return;
            const Qe = this._config.disable_capture_url_hashes ? oM(VQ.location.href) : VQ.location.href,
              je = this._config.custom_personal_data_properties,
              le = this._config.mask_personal_data_properties ? [...kY, ...je || []] : [],
              Me = bY(Qe, le, XY);
            this._buffer = this._buffer || {}, this._buffer[Me] || (this._buffer[Me] = []), this._buffer[Me].push(ee)
          }
          _flush() {
            this._buffer && !Sj(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: hY,
        webVitalsAutocapture: class {
          constructor(ee) {
            var Qe;
            this._instance = ee, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", mM({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((ee, Qe) => mM(mM({}, ee), {}, {
                [`$web_vitals_${Qe.name}_event`]: mM({}, Qe),
                [`$web_vitals_${Qe.name}_value`]: Qe.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = ee => {
              var Qe;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, tj(null == ee ? void 0 : ee.name) || tj(null == ee ? void 0 : ee.value)) return void Yi.error("Invalid metric received", ee);
              const je = "string" == typeof ee.navigationURL ? ee.navigationURL : void 0,
                le = this._maskedURL(je);
              if (hj(le)) return;
              const Me = Bj(ee.navigationId) || "string" == typeof ee.navigationId ? `navigation:${ee.navigationId}` : `url:${le}`;
              if (this._maxAllowedValue && ee.value >= this._maxAllowedValue) return void Yi.error("Ignoring metric with value >= " + this._maxAllowedValue, ee);
              this._buffer.navigationKey !== Me && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), hj(this._buffer.navigationKey) && (this._buffer.navigationKey = Me, this._buffer.url = le), this._buffer.firstMetricTimestamp = hj(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const ae = null === (Qe = this._instance.sessionManager) || void 0 === Qe ? void 0 : Qe.checkAndGetSessionAndWindowId(!0),
                Re = mM(mM(mM({}, ee), je ? {
                  navigationURL: le
                } : {}), {}, {
                  $current_url: le,
                  timestamp: Date.now()
                });
              if (delete Re.entries, vj(ee.attribution) && this.attributionMetrics.indexOf(ee.name) > -1) {
                const Qe = {};
                for (const je of ii) {
                  const le = "url" === je && "string" == typeof ee.attribution[je] ? this._maskedURL(ee.attribution[je]) : ee.attribution[je];
                  hj(le) || (Qe[je] = le)
                }
                Re.attribution = Qe
              } else delete Re.attribution;
              hj(ae) || (Re.$session_id = ae.sessionId, Re.$window_id = ae.windowId), this._buffer.metrics.push(Re), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let ee, Qe, je, le, Me = !1;
              const ae = nj.__PosthogExtensions__,
                Re = null == ae ? void 0 : ae.postHogWebVitalsCallbacksByFlavor,
                ne = (null == Re ? void 0 : Re[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && hj(Re) ? null == ae ? void 0 : ae.postHogWebVitalsCallbacks : void 0);
              if (!hj(ne)) {
                const ae = ne.withoutAttribution,
                  Re = this.attributionMetrics;
                Me = !hj(ae), ee = Re.indexOf("LCP") > -1 ? ne.onLCP : (null == ae ? void 0 : ae.onLCP) || ne.onLCP, Qe = Re.indexOf("CLS") > -1 ? ne.onCLS : (null == ae ? void 0 : ae.onCLS) || ne.onCLS, je = Re.indexOf("FCP") > -1 ? ne.onFCP : (null == ae ? void 0 : ae.onFCP) || ne.onFCP, le = Re.indexOf("INP") > -1 ? ne.onINP : (null == ae ? void 0 : ae.onINP) || ne.onINP
              }
              if (!(ee && Qe && je && le)) return void Yi.error("web vitals callbacks not loaded - not starting");
              const Ye = {
                  reportSoftNavs: this.useSoftNavs
                },
                re = Me && this.attributionMetrics.indexOf("INP") > -1 ? mM(mM({}, Ye), {}, {
                  includeProcessedEventEntries: !1
                }) : Ye;
              this.allowedMetrics.indexOf("LCP") > -1 && ee(this._addToBuffer.bind(this), Ye), this.allowedMetrics.indexOf("CLS") > -1 && Qe(this._addToBuffer.bind(this), Ye), this.allowedMetrics.indexOf("FCP") > -1 && je(this._addToBuffer.bind(this), Ye), this.allowedMetrics.indexOf("INP") > -1 && le(this._addToBuffer.bind(this), re), this._initialized = !0
            }, this._enabledServerSide = !!(null === (Qe = this._instance.persistence) || void 0 === Qe ? void 0 : Qe.props[Ie]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var ee, Qe;
            const je = vj(this._perfConfig) ? null === (ee = this._perfConfig) || void 0 === ee ? void 0 : ee.web_vitals_allowed_metrics : void 0;
            return tj(je) ? (null === (Qe = this._instance.persistence) || void 0 === Qe ? void 0 : Qe.props.$web_vitals_allowed_metrics) || oi : je
          }
          get flushToCaptureTimeoutMs() {
            return (vj(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const ee = vj(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return Lj(ee) ? ee ? oi : [] : pj(ee) ? ee : Ki
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const ee = vj(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != ee && ee
          }
          get _maxAllowedValue() {
            const ee = vj(this._perfConfig) && Bj(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : ri;
            return ee > 0 && 6e4 >= ee ? ri : ee
          }
          get isEnabled() {
            const ee = null == ej ? void 0 : ej.protocol;
            if ("http:" !== ee && "https:" !== ee) return Yi.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const Qe = vj(this._perfConfig) ? this._perfConfig.web_vitals : Lj(this._perfConfig) ? this._perfConfig : void 0;
            return Lj(Qe) ? Qe : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (Yi.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(ee) {
            if (!ee.ok) return;
            const Qe = ee.config;
            if (!("capturePerformance" in Qe)) return;
            const je = vj(Qe.capturePerformance) && !!Qe.capturePerformance.web_vitals,
              le = vj(Qe.capturePerformance) ? Qe.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [Ie]: je
            }), this._instance.persistence.register({
              [de]: le
            })), this._enabledServerSide = je, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(ee) {
            var Qe;
            const je = nj.__PosthogExtensions__,
              le = this._callbackFlavor,
              Me = null == je ? void 0 : je.postHogWebVitalsCallbacksByFlavor;
            (null == Me ? void 0 : Me[le]) || "web-vitals" === le && hj(Me) && (null == je ? void 0 : je.postHogWebVitalsCallbacks) ? ee() : null == je || null === (Qe = je.loadExternalDependency) || void 0 === Qe || Qe.call(je, this._instance, le, (Qe => {
              Qe ? Yi.error("failed to load script", Qe) : ee()
            }))
          }
          _maskedURL(ee) {
            const Qe = ee || (null == VQ ? void 0 : VQ.location.href);
            if (!Qe) return void Yi.error("Could not determine current URL");
            const je = this._instance.config.disable_capture_url_hashes ? oM(Qe) : Qe,
              le = this._instance.config.custom_personal_data_properties,
              Me = this._instance.config.mask_personal_data_properties ? [...kY, ...le || []] : [];
            return bY(je, Me, XY)
          }
        }
      },
      CA = {
        exceptionObserver: class {
          constructor(ee) {
            var Qe;
            this._startCapturing = () => {
              var ee;
              if (!VQ || !this.isEnabled || !(null === (ee = nj.__PosthogExtensions__) || void 0 === ee ? void 0 : ee.errorWrappingFunctions)) return;
              const Qe = nj.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                je = nj.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                le = nj.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = Qe(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = je(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = le(this.captureException.bind(this)))
              } catch (ee) {
                li.error("failed to start", ee), this._stopCapturing()
              }
            }, this._instance = ee, this._remoteEnabled = !!(null === (Qe = this._instance.persistence) || void 0 === Qe ? void 0 : Qe.props[We]), this._rateLimiter = new Ej(mM(mM({}, function() {
              let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var Qe, je, le, Me;
              return {
                refillRate: null !== (Qe = null !== (je = ee.exceptionRateLimiterRefillRate) && void 0 !== je ? je : ee.__exceptionRateLimiterRefillRate) && void 0 !== Qe ? Qe : 1,
                bucketSize: null !== (le = null !== (Me = ee.exceptionRateLimiterBucketSize) && void 0 !== Me ? Me : ee.__exceptionRateLimiterBucketSize) && void 0 !== le ? le : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: li
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const ee = this._instance.config.capture_exceptions;
            let Qe = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return vj(ee) ? Qe = mM(mM({}, Qe), ee) : (hj(ee) ? this._remoteEnabled : ee) && (Qe = mM(mM({}, Qe), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), Qe
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (li.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(ee) {
            var Qe, je, le;
            (null === (Qe = nj.__PosthogExtensions__) || void 0 === Qe ? void 0 : Qe.errorWrappingFunctions) ? ee(): null === (je = nj.__PosthogExtensions__) || void 0 === je || null === (le = je.loadExternalDependency) || void 0 === le || le.call(je, this._instance, "exception-autocapture", (Qe => {
              if (Qe) return li.error("failed to load script", Qe);
              ee()
            }))
          }
          _stopCapturing() {
            var ee, Qe, je;
            null === (ee = this._unwrapOnError) || void 0 === ee || ee.call(this), this._unwrapOnError = void 0, null === (Qe = this._unwrapUnhandledRejection) || void 0 === Qe || Qe.call(this), this._unwrapUnhandledRejection = void 0, null === (je = this._unwrapConsoleError) || void 0 === je || je.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(ee) {
            if (!ee.ok) return;
            const Qe = ee.config;
            "autocaptureExceptions" in Qe && (this._remoteEnabled = !!Qe.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [We]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(ee) {
            try {
              var Qe, je, le;
              const Me = null !== (Qe = null == ee || null === (je = ee.$exception_list) || void 0 === je || null === (je = je[0]) || void 0 === je ? void 0 : je.type) && void 0 !== Qe ? Qe : "Exception";
              if (this._rateLimiter.consumeRateLimit(Me)) return void li.info("Skipping exception capture because of client rate limiting.", {
                exception: Me
              });
              null === (le = this._instance.exceptions) || void 0 === le || le.sendExceptionEvent(ee)
            } catch (ee) {}
          }
        },
        exceptions: class {
          constructor(ee) {
            var Qe, je;
            this._suppressionRules = [], this._errorPropertiesBuilder = new FM([new xM, new Ma, new VM, new EM, new ja, new Qa, new ZM, new la], function(ee) {
              for (var Qe = arguments.length, je = new Array(Qe > 1 ? Qe - 1 : 0), le = 1; le < Qe; le++) je[le - 1] = arguments[le];
              return function(Qe) {
                let le = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const Me = [],
                  ae = Qe.split("\n"),
                  Re = Math.min(ae.length, le + 1e3),
                  ne = [];
                for (let oe = le; Re > oe; oe++) {
                  const Qe = ae[oe];
                  if (Qe.length > 1024) continue;
                  const le = IM.test(Qe) ? Qe.replace(IM, "$1") : Qe;
                  if (!le.match(/\S*Error: /)) {
                    for (const Qe of je) {
                      const je = Qe(le, ee);
                      if (je) {
                        Me.push(je);
                        const ee = sM(Me);
                        if (ee) {
                          for (let Qe = ne.length - 1; Qe >= 0; Qe--) {
                            const je = ne[Qe];
                            if (ee.start >= je.start + je.length) break;
                            ne.pop()
                          }
                          ne.push(ee)
                        }
                        break
                      }
                    }
                    if (OM(Me, ne) >= 50) break
                  }
                }
                const Ye = [...ne].sort(((ee, Qe) => Qe.start - ee.start)),
                  re = Ye[Ye.length - 1];
                if (re) {
                  const ee = dM(Me, re);
                  Me.splice(re.start - ee, ee);
                  for (const Qe of Ye) Qe.start -= ee
                }
                for (const ee of Ye) bM(Me, ee);
                return ne.some((ee => 0 === ee.start && Me.length === ee.length)) && function(ee) {
                    const Qe = ee.map((ee => `${ee.function}|${ee.filename}|${ee.lineno}|${ee.colno}|${ee.module}`));
                    let je = 0;
                    for (let le = 1; Qe.length > le; le++) XM(Qe, le, je) && (je = le);
                    ee.push(...ee.splice(0, je))
                  }(Me),
                  function(ee) {
                    if (!ee.length) return [];
                    const Qe = Array.from(ee);
                    return Qe.reverse(), Qe.slice(0, 50).map((ee => {
                      return mM(mM({}, ee), {}, {
                        filename: ee.filename || (je = Qe, je[je.length - 1] || {}).filename,
                        function: ee.function || "?"
                      });
                      var je
                    }))
                  }(Me)
              }
            }("web:javascript", JM, yM)), this._instance = ee, this._suppressionRules = null !== (Qe = null === (je = this._instance.persistence) || void 0 === je ? void 0 : je.get_property("$error_tracking_suppression_rules")) && void 0 !== Qe ? Qe : [], this._exceptionStepsConfig = ra(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new oa(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = ra(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(ee) {
            var Qe, je, le;
            if (!ee.ok) return;
            const Me = ee.config;
            if (!("errorTracking" in Me)) return;
            const ae = null !== (Qe = null === (je = Me.errorTracking) || void 0 === je ? void 0 : je.suppressionRules) && void 0 !== Qe ? Qe : [],
              Re = null === (le = Me.errorTracking) || void 0 === le ? void 0 : le.captureExtensionExceptions;
            this._suppressionRules = ae, this._instance.persistence && this._instance.persistence.register({
              [Ce]: this._suppressionRules,
              [ye]: Re
            })
          }
          get _captureExtensionExceptions() {
            var ee;
            const Qe = !!this._instance.get_property(ye),
              je = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (ee = null != je ? je : Qe) && void 0 !== ee && ee
          }
          buildProperties(ee, Qe) {
            return this._errorPropertiesBuilder.buildFromUnknown(ee, {
              syntheticException: null == Qe ? void 0 : Qe.syntheticException,
              mechanism: {
                handled: null == Qe ? void 0 : Qe.handled
              }
            })
          }
          addExceptionStep(ee, Qe) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!Gj(ee) || 0 === ee.trim().length) return void Di.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: je,
                droppedKeys: le
              } = function(ee) {
                if (!ee) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const Qe = [];
                return {
                  sanitizedProperties: Object.keys(ee).reduce(((je, le) => na.has(le) ? (Qe.push(le), je) : (je[le] = ee[le], je)), {}),
                  droppedKeys: Qe
                }
              }(this._coerceExceptionStepProperties(Qe));
              le.length > 0 && Di.warn("Ignoring reserved exception step fields", {
                droppedKeys: le
              }), this._exceptionStepsBuffer.add(mM({
                [aa]: ee,
                [Ra]: (new Date).toISOString()
              }, je))
            } catch (ee) {
              Di.error("Failed to add exception step. Ignoring breadcrumb.", ee)
            }
          }
          sendExceptionEvent(ee) {
            try {
              const Qe = ee.$exception_list;
              if (this._isExceptionList(Qe)) {
                if (this._matchesSuppressionRule(Qe)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void Di.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(Qe)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void Di.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(Qe)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void Di.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(Qe)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void Di.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const je = this._exceptionStepsConfig.enabled && tj(ee.$exception_steps) ? this._addBufferedExceptionSteps(ee) : ee,
                le = function() {
                  if ("u" > typeof process) {
                    var ee;
                    const Qe = null === (ee = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === ee ? void 0 : ee.trim();
                    if (Qe) return Qe
                  }
                  const Qe = globalThis._posthogReleaseId;
                  return "string" == typeof Qe && Qe.length > 0 ? Qe : void 0
                }();
              le && (je.$release_id = le);
              try {
                const ee = this._instance.capture("$exception", je, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return ee && this._exceptionStepsBuffer.clear(), ee
              } catch (ee) {
                return Zi(ee) || Di.error("Failed to capture exception event. Dropping this exception.", ee), void this._exceptionStepsBuffer.clear()
              }
            } catch (ee) {
              return void(Zi(ee) || Di.error("Failed to process exception event. Ignoring this exception.", ee))
            }
          }
          _addBufferedExceptionSteps(ee) {
            try {
              const Qe = this._exceptionStepsBuffer.getAttachable();
              return 0 === Qe.length ? ee : mM(mM({}, ee), {}, {
                $exception_steps: Qe
              })
            } catch (Me) {
              return Di.error("Failed to read buffered exception steps. Capturing exception without steps.", Me), ee
            }
          }
          _addDroppedExceptionStep(ee) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [aa]: ee,
              [Ra]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(ee) {
            return vj(ee) ? mM({}, ee) : {}
          }
          _getExceptionStepsConfig() {
            var ee, Qe;
            return null !== (ee = null === (Qe = this._instance.config.error_tracking) || void 0 === Qe ? void 0 : Qe.exception_steps) && void 0 !== ee ? ee : {}
          }
          _matchesSuppressionRule(ee) {
            if (0 === ee.length) return !1;
            try {
              const Qe = ee.reduce(((ee, Qe) => {
                let {
                  type: je,
                  value: le
                } = Qe;
                return Gj(je) && je.length > 0 && ee.$exception_types.push(je), Gj(le) && le.length > 0 && ee.$exception_values.push(le), ee
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((ee => {
                const je = ee.values.map((ee => {
                  const je = RK[ee.operator],
                    le = Qe[ee.key];
                  if (!je || !le) return !1;
                  const Me = pj(ee.value) ? ee.value : [ee.value];
                  return Me.length > 0 && je(Me, le)
                }));
                return "OR" === ee.type ? je.some(Boolean) : je.every(Boolean)
              }))
            } catch (ee) {
              return Di.warn("Failed to evaluate suppression rules. Capturing the exception.", ee), !1
            }
          }
          _isExtensionException(ee) {
            const Qe = ee.flatMap((ee => {
                var Qe, je;
                return null !== (Qe = null === (je = ee.stacktrace) || void 0 === je ? void 0 : je.frames) && void 0 !== Qe ? Qe : []
              })),
              je = Qe.filter((ee => {
                let {
                  filename: Qe
                } = ee;
                return !!Qe && jA.some((ee => Qe.startsWith(ee)))
              }));
            return 0 !== je.length && (!je.every((ee => {
              let {
                filename: Qe
              } = ee;
              return !!Qe && Qe.startsWith(eA)
            })) || ee.some((ee => {
              let {
                type: Qe,
                value: je
              } = ee;
              return "NoResponse" === Qe || Gj(je) && QA.some((ee => {
                let {
                  value: Qe,
                  exact: le
                } = ee;
                return le ? je === Qe : je.includes(Qe)
              }))
            })) && !Qe.some((ee => {
              let {
                in_app: Qe,
                filename: je
              } = ee;
              return Qe && !(null == je ? void 0 : je.startsWith(eA))
            })))
          }
          _isInjectedBrowserScriptException(ee) {
            return ee.some((ee => {
              let {
                value: Qe
              } = ee;
              return Gj(Qe) && lA.some((ee => Qe.includes(ee)))
            }))
          }
          _isPostHogException(ee) {
            if (ee.length > 0) {
              var Qe, je, le, Me;
              const ae = null !== (Qe = null === (je = ee[0].stacktrace) || void 0 === je ? void 0 : je.frames) && void 0 !== Qe ? Qe : [],
                Re = ae[ae.length - 1];
              return null !== (le = null == Re || null === (Me = Re.filename) || void 0 === Me ? void 0 : Me.includes("posthog.com/static")) && void 0 !== le && le
            }
            return !1
          }
          _isExceptionList(ee) {
            return !tj(ee) && pj(ee)
          }
        }
      },
      yA = mM({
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
            const Qe = ee.config;
            if ("productTours" in Qe) {
              var je, le;
              if (this._persistence && this._persistence.register({
                  [se]: !!Qe.productTours
                }), !vi(this._instance)) return !this._productTourManager && tj(null === (je = this._persistence) || void 0 === je ? void 0 : je.props.ph_product_tours) || ci.info("product tours disabled; stopping and clearing cached tours"), null === (le = this._productTourManager) || void 0 === le || le.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && vi(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(ee) {
            var Qe, je, le;
            (null === (Qe = nj.__PosthogExtensions__) || void 0 === Qe ? void 0 : Qe.generateProductTours) ? ee(): null === (je = nj.__PosthogExtensions__) || void 0 === je || null === (le = je.loadExternalDependency) || void 0 === le || le.call(je, this._instance, "product-tours", (Qe => {
              Qe ? ci.error("Could not load product tours script", Qe) : ee()
            }))
          }
          _startProductTours() {
            var ee;
            !this._productTourManager && (null === (ee = nj.__PosthogExtensions__) || void 0 === ee ? void 0 : ee.generateProductTours) && (this._productTourManager = nj.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(ee) {
            let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (pj(this._cachedTours) && !Qe) return void ee(this._cachedTours, {
              isLoaded: !0
            });
            const je = this._persistence;
            if (je) {
              const le = je.props[KQ];
              if (pj(le) && !Qe) return this._cachedTours = le, void ee(le, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: Qe => {
                if (!vi(this._instance)) return void ee([], {
                  isLoaded: !0
                });
                const le = Qe.statusCode;
                if (200 !== le || !Qe.json) {
                  const je = `Product Tours API could not be loaded, status: ${le}`;
                  return 0 === le ? Qe.error || ci.warn(je) : ci.error(je), void ee([], {
                    isLoaded: !1,
                    error: je
                  })
                }
                const Me = pj(Qe.json.product_tours) ? Qe.json.product_tours : [];
                this._cachedTours = Me, je && je.register({
                  [KQ]: Me
                }), ee(Me, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(ee) {
            tj(this._productTourManager) ? ee([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(ee)
          }
          showProductTour(ee) {
            var Qe;
            null === (Qe = this._productTourManager) || void 0 === Qe || Qe.showTourById(ee)
          }
          previewTour(ee) {
            this._productTourManager ? this._productTourManager.previewTour(ee) : this._loadScript((() => {
              var Qe;
              this._startProductTours(), null === (Qe = this._productTourManager) || void 0 === Qe || Qe.previewTour(ee)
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
            var Qe;
            null === (Qe = this._productTourManager) || void 0 === Qe || Qe.resetTour(ee)
          }
          resetAllTours() {
            var ee;
            null === (ee = this._productTourManager) || void 0 === ee || ee.resetAllTours()
          }
          cancelPendingTour(ee) {
            var Qe;
            null === (Qe = this._productTourManager) || void 0 === Qe || Qe.cancelPendingTour(ee)
          }
        }
      }, qA),
      IA = {
        siteApps: class {
          constructor(ee) {
            this._instance = ee, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(ee, Qe) {
            if (!Qe) return;
            const je = this.globalsForEvent(Qe);
            this._bufferedInvocations.push(je), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var ee;
            return null === (ee = nj._POSTHOG_REMOTE_CONFIG) || void 0 === ee || null === (ee = ee[this._instance.config.token]) || void 0 === ee ? void 0 : ee.siteApps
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
            var Qe, je, le, Me, ae, Re, ne;
            if (!ee) throw new Error("Event payload is required");
            const Ye = {},
              re = this._instance.get_property("$groups") || [],
              oe = this._instance.get_property("$stored_group_properties") || {};
            for (const [Ae, we] of Object.entries(oe)) Ye[Ae] = {
              id: re[Ae],
              type: Ae,
              properties: we
            };
            const {
              $set_once: Ke,
              $set: ie
            } = ee;
            return {
              event: mM(mM({}, Fa(ee, Si)), {}, {
                properties: mM(mM(mM({}, ee.properties), ie ? {
                  $set: mM(mM({}, null !== (Qe = null === (je = ee.properties) || void 0 === je ? void 0 : je.$set) && void 0 !== Qe ? Qe : {}), ie)
                } : {}), Ke ? {
                  $set_once: mM(mM({}, null !== (le = null === (Me = ee.properties) || void 0 === Me ? void 0 : Me.$set_once) && void 0 !== le ? le : {}), Ke)
                } : {}),
                elements_chain: null !== (ae = null === (Re = ee.properties) || void 0 === Re ? void 0 : Re.$elements_chain) && void 0 !== ae ? ae : "",
                distinct_id: null === (ne = ee.properties) || void 0 === ne ? void 0 : ne.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: Ye
            }
          }
          _prepareElementForSiteApp(ee) {
            var Qe;
            const je = null === (Qe = ee.tagName) || void 0 === Qe ? void 0 : Qe.toLowerCase();
            return "style" === je && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(ee) || (Gi.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === je && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(ee) || (Gi.error("prepare_external_dependency_script returned null"), null) : ee
          }
          _patchSiteAppElementInsertionMethods() {
            var ee, Qe, je, le, Me, ae, Re, ne;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const Ye = null == DQ ? void 0 : DQ.defaultView,
              re = null == Ye || null === (ee = Ye.Node) || void 0 === ee ? void 0 : ee.prototype;
            if (!Ye || !re) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const oe = [],
              Ke = this,
              ie = new WeakSet,
              Ae = (ee, Qe, je) => {
                if (!(null == ee ? void 0 : ee[Qe])) return;
                const le = ee[Qe];
                ee[Qe] = je(le), oe.push((() => {
                  ee[Qe] = le
                }))
              },
              we = ee => {
                if (ie.has(ee)) return ee;
                const Qe = Ke._prepareElementForSiteApp(ee);
                return Qe && ie.add(Qe), Qe
              },
              fe = ee => ee.map((ee => "string" == typeof ee ? ee : we(ee))).filter((ee => !gj(ee)));
            return Ae(re, "appendChild", (ee => function(Qe) {
              const je = we(Qe);
              return je ? ee.call(this, je) : Qe
            })), Ae(re, "insertBefore", (ee => function(Qe, je) {
              const le = we(Qe);
              return le ? ee.call(this, le, je) : Qe
            })), Ae(re, "replaceChild", (ee => function(Qe, je) {
              const le = we(Qe);
              return le ? ee.call(this, le, je) : je
            })), [null === (Qe = Ye.Element) || void 0 === Qe ? void 0 : Qe.prototype, null === (je = Ye.Document) || void 0 === je ? void 0 : je.prototype, null === (le = Ye.DocumentFragment) || void 0 === le ? void 0 : le.prototype].forEach((ee => {
              Ae(ee, "append", (ee => function() {
                for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
                return ee.apply(this, fe(je))
              })), Ae(ee, "prepend", (ee => function() {
                for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
                return ee.apply(this, fe(je))
              }))
            })), [null === (Me = Ye.Element) || void 0 === Me ? void 0 : Me.prototype, null === (ae = Ye.CharacterData) || void 0 === ae ? void 0 : ae.prototype, null === (Re = Ye.DocumentType) || void 0 === Re ? void 0 : Re.prototype].forEach((ee => {
              Ae(ee, "before", (ee => function() {
                for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
                return ee.apply(this, fe(je))
              })), Ae(ee, "after", (ee => function() {
                for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
                return ee.apply(this, fe(je))
              })), Ae(ee, "replaceWith", (ee => function() {
                for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
                const Me = fe(je);
                return je.length && !Me.length ? void 0 : ee.apply(this, Me)
              }))
            })), Ae(null === (ne = Ye.Element) || void 0 === ne ? void 0 : ne.prototype, "insertAdjacentElement", (ee => function(Qe, je) {
              const le = we(je);
              return le ? ee.call(this, Qe, le) : null
            })), this._restoreSiteAppElementPatches = () => {
              oe.forEach((ee => ee())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let ee = !1;
            return () => {
              var Qe;
              ee || (ee = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (Qe = this._restoreSiteAppElementPatches) || void 0 === Qe || Qe.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(ee) {
            let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const je = this._patchSiteAppElementInsertionMethods();
            try {
              const le = ee(je);
              return Qe && je(), le
            } catch (ee) {
              throw je(), ee
            }
          }
          setupSiteApp(ee) {
            const Qe = this.apps[ee.id],
              je = () => {
                var je;
                !Qe.errored && this._bufferedInvocations.length && (Gi.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${ee.id}`), this._bufferedInvocations.forEach((ee => this._runWithPreparedSiteAppElements((() => {
                  var je;
                  return null === (je = Qe.processEvent) || void 0 === je ? void 0 : je.call(Qe, ee)
                })))), Qe.processedBuffer = !0), Object.values(this.apps).every((ee => ee.processedBuffer || ee.errored)) && (null === (je = this._stopBuffering) || void 0 === je || je.call(this))
              };
            let le = !1;
            const Me = Me => {
              Qe.errored = !Me, Qe.loaded = !0, Gi.info(`Site app with id ${ee.id} ${Me?"loaded":"errored"}`), le && je()
            };
            try {
              const {
                processEvent: je
              } = this._runWithPreparedSiteAppElements((Qe => ee.init({
                posthog: this._instance,
                callback(ee) {
                  Qe(), Me(ee)
                }
              })), !1);
              je && (Qe.processEvent = je), le = !0
            } catch (Qe) {
              Gi.error(Fi + ee.id, Qe), Me(!1)
            }
            if (le && Qe.loaded) try {
              je()
            } catch (je) {
              Gi.error(`Error while processing buffered events PostHog app with config id ${ee.id}`, je), Qe.errored = !0
            }
          }
          _setupSiteApps() {
            const ee = this.siteAppLoaders || [];
            for (const Qe of ee) this.apps[Qe.id] = {
              id: Qe.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const Qe of ee) this.setupSiteApp(Qe)
          }
          _onCapturedEvent(ee) {
            if (0 === Object.keys(this.apps).length) return;
            const Qe = this.globalsForEvent(ee);
            for (const je of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var ee;
                return null === (ee = je.processEvent) || void 0 === ee ? void 0 : ee.call(je, Qe)
              }))
            } catch (Qe) {
              Gi.error(`Error while processing event ${ee.event} for site app ${je.id}`, Qe)
            }
          }
          onRemoteConfig(ee) {
            var Qe, je, le;
            if (null === (Qe = this.siteAppLoaders) || void 0 === Qe ? void 0 : Qe.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (ee => this._onCapturedEvent(ee)))) : void Gi.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (je = this._stopBuffering) || void 0 === je || je.call(this), !ee.ok) return;
            const Me = ee.config;
            if (null === (le = Me.siteApps) || void 0 === le ? void 0 : le.length)
              if (this.isEnabled)
                for (const {
                    id: ne,
                    url: Ye
                  }
                  of Me.siteApps) {
                  var ae, Re;
                  nj[`__$$ph_site_app_${ne}`] = this._instance, null === (ae = nj.__PosthogExtensions__) || void 0 === ae || null === (Re = ae.loadSiteApp) || void 0 === Re || Re.call(ae, this._instance, Ye, (ee => {
                    if (ee) return Gi.error(Fi + ne, ee)
                  }))
                } else Gi.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      HA = {
        tracingHeaders: class {
          constructor(ee) {
            this._instance = ee, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const ee = this._syncHostnamesForPatch();
              var Qe, je;
              ee ? (hj(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (Qe = nj.__PosthogExtensions__) || void 0 === Qe || null === (Qe = Qe.tracingHeadersPatchFns) || void 0 === Qe ? void 0 : Qe._patchXHR(ee, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), hj(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (je = nj.__PosthogExtensions__) || void 0 === je || null === (je = je.tracingHeadersPatchFns) || void 0 === je ? void 0 : je._patchFetch(ee, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(ee) {
            var Qe, je, le;
            (null === (Qe = nj.__PosthogExtensions__) || void 0 === Qe ? void 0 : Qe.tracingHeadersPatchFns) ? ee(): null === (je = nj.__PosthogExtensions__) || void 0 === je || null === (le = je.loadExternalDependency) || void 0 === le || le.call(je, this._instance, "tracing-headers", (Qe => {
              if (Qe) return ni.error("failed to load script", Qe);
              ee()
            }))
          }
          _getConfiguredHostnames() {
            var ee, Qe;
            return null !== (ee = null !== (Qe = this._instance.config.tracing_headers) && void 0 !== Qe ? Qe : this._instance.config.addTracingHeaders) && void 0 !== ee ? ee : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const ee = this._getConfiguredHostnames();
            return pj(ee) ? (pj(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...ee) : this._hostnamesForPatch = [...ee], ee.length > 0 ? this._hostnamesForPatch : void 0) : (pj(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = ee || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var ee, Qe;
            null === (ee = this._restoreXHRPatch) || void 0 === ee || ee.call(this), null === (Qe = this._restoreFetchPatch) || void 0 === Qe || Qe.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      sA = mM({
        surveys: class extends zi {
          constructor(ee) {
            var Qe;
            super(new Wi(ee), (Qe = ee, {
              get projectToken() {
                return Qe.config.token
              },
              kv: new Ji(Qe)
            })), this._instance = ee
          }
          _sendSurveysRequest(ee, Qe) {
            const je = Qe.query ? go(ee, Qe.query) : ee;
            return new Promise((ee => {
              var le;
              this._instance._send_request({
                method: Qe.method,
                url: this._instance.requestRouter.endpointFor(null !== (le = Qe.target) && void 0 !== le ? le : "api", je),
                data: Qe.body,
                headers: Qe.headers,
                timeout: Qe.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: Qe.transport,
                compression: Qe.compression,
                timestampMode: Qe.sentAt,
                callback: ee
              })
            }))
          }
        }
      }, qA),
      bA = {
        toolbar: class {
          constructor(ee) {
            this.instance = ee
          }
          _setToolbarState(ee) {
            nj.ph_toolbar_state = ee
          }
          _getToolbarState() {
            var ee;
            return null !== (ee = nj.ph_toolbar_state) && void 0 !== ee ? ee : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var le, Me;
            if (ER(this.instance.config)) return !1;
            if (!VQ || !DQ) return !1;
            ee = null !== (le = ee) && void 0 !== le ? le : VQ.location, je = null !== (Me = je) && void 0 !== Me ? Me : VQ.history;
            try {
              if (!Qe) {
                try {
                  VQ.localStorage.setItem("test", "test"), VQ.localStorage.removeItem("test")
                } catch (ee) {
                  return !1
                }
                Qe = null == VQ ? void 0 : VQ.localStorage
              }
              const le = Ci || dY(ee.hash, "__posthog") || dY(ee.hash, "state");
              let Me;
              const ae = le ? KM((() => JSON.parse(atob(decodeURIComponent(le))))) || KM((() => JSON.parse(decodeURIComponent(le)))) : null;
              return ae && "ph_authorize" === ae.action ? (Me = ae, Me.source = "url", Me && Object.keys(Me).length > 0 && (ae.desiredHash ? ee.hash = ae.desiredHash : je ? je.replaceState(je.state, "", ee.pathname + ee.search) : ee.hash = "")) : (Me = JSON.parse(Qe.getItem(yi) || "{}"), Me.source = "localstorage", delete Me.userIntent), !(!Me.token || this.instance.config.token !== Me.token || (this.loadToolbar(Me), 0))
            } catch (ee) {
              return !1
            }
          }
          _callLoadToolbar(ee) {
            const Qe = nj.ph_load_toolbar || nj.ph_load_editor;
            !tj(Qe) && cj(Qe) ? Qe(ee, this.instance) : Ii.warn("No toolbar load function found")
          }
          loadToolbar(ee) {
            const Qe = !!(null == DQ ? void 0 : DQ.getElementById("__POSTHOG_TOOLBAR__"));
            if (!VQ || Qe) return !1;
            const je = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              le = mM(mM({
                token: this.instance.config.token
              }, ee), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, je ? {
                instrument: !1
              } : {});
            if (VQ.localStorage.setItem(yi, JSON.stringify(mM(mM({}, le), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(le);
            else if (0 === this._getToolbarState()) {
              var Me, ae;
              this._setToolbarState(1), null === (Me = nj.__PosthogExtensions__) || void 0 === Me || null === (ae = Me.loadExternalDependency) || void 0 === ae || ae.call(Me, this.instance, "toolbar", (ee => {
                if (ee) return Ii.error("[Toolbar] Failed to load", ee), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(le)
              })), xR(VQ, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(le)
              }))
            }
            return !0
          }
          _loadEditor(ee) {
            return this.loadToolbar(ee)
          }
          maybeLoadEditor() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(ee, Qe, je)
          }
        }
      },
      dA = mM({
        experiments: class ee {
          get _config() {
            return this._instance.config
          }
          constructor(Qe) {
            var je = this;
            this._instance = Qe, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let Qe = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              je.getWebExperiments((Qe => {
                ee._logInfo("retrieved web experiments from the server"), je._flagToExperiments = new Map, Qe.forEach((Qe => {
                  if (Qe.feature_flag_key) {
                    var le;
                    je._flagToExperiments && (ee._logInfo("setting flag key ", Qe.feature_flag_key, " to web experiment ", Qe), null === (le = je._flagToExperiments) || void 0 === le || le.set(Qe.feature_flag_key, Qe));
                    const Me = je._instance.getFeatureFlag(Qe.feature_flag_key);
                    Gj(Me) && Qe.variants[Me] && je._applyTransforms(Qe.name, Me, Qe.variants[Me].transforms)
                  } else if (Qe.variants)
                    for (const Me in Qe.variants) {
                      const le = Qe.variants[Me];
                      ee._matchesTestVariant(le, je._instance) && je._applyTransforms(Qe.name, Me, le.transforms)
                    }
                }))
              }), Qe)
            }, this._instance.onFeatureFlags((ee => {
              this.onFeatureFlags(ee)
            }))
          }
          initialize() {}
          onFeatureFlags(Qe) {
            if (this._is_bot()) ee._logInfo(MA);
            else if (!this._config.disable_web_experiments) {
              if (tj(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              ee._logInfo("applying feature flags", Qe), Qe.forEach((ee => {
                var Qe;
                if (this._flagToExperiments && (null === (Qe = this._flagToExperiments) || void 0 === Qe ? void 0 : Qe.has(ee))) {
                  var je;
                  const Qe = this._instance.getFeatureFlag(ee),
                    le = null === (je = this._flagToExperiments) || void 0 === je ? void 0 : je.get(ee);
                  Qe && (null == le ? void 0 : le.variants[Qe]) && this._applyTransforms(le.name, Qe, le.variants[Qe].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const Qe = ee.getWindowLocation();
            if (null == Qe ? void 0 : Qe.search) {
              const je = sY(null == Qe ? void 0 : Qe.search, "__experiment_id"),
                le = sY(null == Qe ? void 0 : Qe.search, "__experiment_variant");
              je && le && (ee._logInfo(`previewing web experiments ${je} && ${le}`), this.getWebExperiments((ee => {
                this._showPreviewWebExperiment(parseInt(je), le, ee)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(ee, Qe, je) {
            if (this._config.disable_web_experiments && !je) return ee([]);
            const le = this._instance.get_property("$web_experiments");
            if (le && !Qe) return ee(le);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: Qe => ee(200 === Qe.statusCode && Qe.json && Qe.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(Qe, je, le) {
            const Me = le.filter((ee => ee.id === Qe));
            Me && Me.length > 0 && (ee._logInfo(`Previewing web experiment [${Me[0].name}] with variant [${je}]`), this._applyTransforms(Me[0].name, je, Me[0].variants[je].transforms))
          }
          static _matchesTestVariant(Qe, je) {
            return !tj(Qe.conditions) && ee._matchUrlConditions(Qe, je) && ee._matchUTMConditions(Qe)
          }
          static _matchUrlConditions(Qe, je) {
            var le;
            if (tj(Qe.conditions) || tj(null === (le = Qe.conditions) || void 0 === le ? void 0 : le.url)) return !0;
            const Me = ee.getWindowLocation();
            if (Me) {
              var ae, Re, ne;
              const ee = Bn(je, Me.href);
              return !(null === (ae = Qe.conditions) || void 0 === ae ? void 0 : ae.url) || aA[null !== (Re = null === (ne = Qe.conditions) || void 0 === ne ? void 0 : ne.urlMatchType) && void 0 !== Re ? Re : "icontains"](Qe.conditions.url, ee)
            }
            return !1
          }
          static getWindowLocation() {
            return null == VQ ? void 0 : VQ.location
          }
          static _matchUTMConditions(ee) {
            var Qe;
            if (tj(ee.conditions) || tj(null === (Qe = ee.conditions) || void 0 === Qe ? void 0 : Qe.utm)) return !0;
            const je = EY();
            if (je.utm_source) {
              var le, Me, ae, Re, ne, Ye, re, oe;
              const Qe = !(null === (le = ee.conditions) || void 0 === le || null === (le = le.utm) || void 0 === le ? void 0 : le.utm_campaign) || (null === (Me = ee.conditions) || void 0 === Me || null === (Me = Me.utm) || void 0 === Me ? void 0 : Me.utm_campaign) == je.utm_campaign,
                Ke = !(null === (ae = ee.conditions) || void 0 === ae || null === (ae = ae.utm) || void 0 === ae ? void 0 : ae.utm_source) || (null === (Re = ee.conditions) || void 0 === Re || null === (Re = Re.utm) || void 0 === Re ? void 0 : Re.utm_source) == je.utm_source,
                ie = !(null === (ne = ee.conditions) || void 0 === ne || null === (ne = ne.utm) || void 0 === ne ? void 0 : ne.utm_medium) || (null === (Ye = ee.conditions) || void 0 === Ye || null === (Ye = Ye.utm) || void 0 === Ye ? void 0 : Ye.utm_medium) == je.utm_medium,
                Ae = !(null === (re = ee.conditions) || void 0 === re || null === (re = re.utm) || void 0 === re ? void 0 : re.utm_term) || (null === (oe = ee.conditions) || void 0 === oe || null === (oe = oe.utm) || void 0 === oe ? void 0 : oe.utm_term) == je.utm_term;
              return Qe && ie && Ae && Ke
            }
            return !1
          }
          static _logInfo(ee) {
            for (var Qe = arguments.length, je = new Array(Qe > 1 ? Qe - 1 : 0), le = 1; le < Qe; le++) je[le - 1] = arguments[le];
            WR.info(`[WebExperiments] ${ee}`, je)
          }
          _applyTransforms(Qe, je, le) {
            this._is_bot() ? ee._logInfo(MA) : "control" !== je ? le.forEach((le => {
              if (le.selector) {
                var Me;
                ee._logInfo(`applying transform of variant ${je} for experiment ${Qe} `, le);
                const ae = null === (Me = document) || void 0 === Me ? void 0 : Me.querySelectorAll(le.selector);
                null == ae || ae.forEach((ee => {
                  const Qe = ee;
                  le.html && (Qe.innerHTML = le.html), le.css && Qe.setAttribute("style", le.css)
                }))
              }
            })) : ee._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return ZQ && this._instance ? eK(ZQ, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, qA),
      kA = {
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
            const Qe = ee.config.conversations;
            tj(Qe) || (Lj(Qe) ? this._isConversationsEnabled = Qe : (this._isConversationsEnabled = Qe.enabled, this._remoteConfig = Qe), this.loadIfEnabled())
          }
          reset() {
            var ee;
            null === (ee = this._conversationsManager) || void 0 === ee || ee.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (ER(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const ee = null == nj ? void 0 : nj.__PosthogExtensions__;
            if (ee && !hj(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const Qe = ee.initConversations;
                  if (Qe) return this._completeInitialization(Qe), void(this._isInitializing = !1);
                  const je = ee.loadExternalDependency;
                  if (!je) return void this._handleLoadError(HQ);
                  je(this._instance, "conversations", (Qe => {
                    Qe || !ee.initConversations ? this._handleLoadError("Could not load conversations script", Qe) : this._completeInitialization(ee.initConversations), this._isInitializing = !1
                  }))
                } catch (ee) {
                  this._handleLoadError("Error initializing conversations", ee), this._isInitializing = !1
                }
              } else RA.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(ee) {
            if (this._remoteConfig) try {
              this._conversationsManager = ee(this._remoteConfig, this._instance), this._loadFailed = !1, RA.info("Conversations loaded successfully")
            } catch (ee) {
              this._handleLoadError("Error completing conversations initialization", ee)
            } else RA.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(ee, Qe) {
            RA.error(ee, Qe), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : RA.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !gj(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : ER(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : hj(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? tj(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == nj ? void 0 : nj.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var ee, Qe;
            return null !== (ee = null === (Qe = this._conversationsManager) || void 0 === Qe ? void 0 : Qe.isVisible()) && void 0 !== ee && ee
          }
          sendMessage(ee, Qe, je) {
            var le = this;
            return dj((function*() {
              return le._conversationsManager ? le._conversationsManager.sendMessage(ee, Qe, je) : (RA.warn(nA), null)
            }))()
          }
          getMessages(ee, Qe) {
            var je = this;
            return dj((function*() {
              return je._conversationsManager ? je._conversationsManager.getMessages(ee, Qe) : (RA.warn(nA), null)
            }))()
          }
          markAsRead(ee) {
            var Qe = this;
            return dj((function*() {
              return Qe._conversationsManager ? Qe._conversationsManager.markAsRead(ee) : (RA.warn(nA), null)
            }))()
          }
          getTickets(ee) {
            var Qe = this;
            return dj((function*() {
              return Qe._conversationsManager ? Qe._conversationsManager.getTickets(ee) : (RA.warn(nA), null)
            }))()
          }
          requestRestoreLink(ee) {
            var Qe = this;
            return dj((function*() {
              return Qe._conversationsManager ? Qe._conversationsManager.requestRestoreLink(ee) : (RA.warn(nA), null)
            }))()
          }
          restoreFromToken(ee) {
            var Qe = this;
            return dj((function*() {
              return Qe._conversationsManager ? Qe._conversationsManager.restoreFromToken(ee) : (RA.warn(nA), null)
            }))()
          }
          restoreFromUrlToken() {
            var ee = this;
            return dj((function*() {
              return ee._conversationsManager ? ee._conversationsManager.restoreFromUrlToken() : (RA.warn(nA), null)
            }))()
          }
          getCurrentTicketId() {
            var ee, Qe;
            return null !== (ee = null === (Qe = this._conversationsManager) || void 0 === Qe ? void 0 : Qe.getCurrentTicketId()) && void 0 !== ee ? ee : null
          }
          getWidgetSessionId() {
            var ee, Qe;
            return null !== (ee = null === (Qe = this._conversationsManager) || void 0 === Qe ? void 0 : Qe.getWidgetSessionId()) && void 0 !== ee ? ee : null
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
      OA = {
        logs: class extends fA {
          constructor(ee) {
            super({
              get() {
                var Qe;
                return null == ee || null === (Qe = ee.config) || void 0 === Qe ? void 0 : Qe.logs
              },
              captureHintKey: be,
              get remoteConfigWillArrive() {
                var Qe, je;
                return !(null === (Qe = ee._shouldDisableFlags) || void 0 === Qe ? void 0 : Qe.call(ee)) || !!(null === (je = nj._POSTHOG_REMOTE_CONFIG) || void 0 === je || null === (je = je[ee.config.token]) || void 0 === je ? void 0 : je.config)
              }
            }, (() => function(ee) {
              var Qe;
              const je = {};
              if (je.distinctId = ee.get_distinct_id(), ee.sessionManager) {
                const {
                  sessionId: Qe,
                  windowId: le,
                  sessionStartTimestamp: Me,
                  lastActivityTimestamp: ae
                } = ee.sessionManager.checkAndGetSessionAndWindowId(!0);
                je.sessionId = Qe, je.windowId = le, tj(Me) || (je.sessionStartTimestamp = Me), tj(ae) || (je.lastActivityTimestamp = ae)
              }
              if ((null == nj || null === (Qe = nj.location) || void 0 === Qe ? void 0 : Qe.href) && (je.currentUrl = ee.config.disable_capture_url_hashes ? oM(nj.location.href) : nj.location.href), ee.featureFlags) {
                const Qe = ee.featureFlags.getFlags();
                Qe && Qe.length > 0 && (je.activeFeatureFlags = Qe)
              }
              return je
            }(ee))), this._instance = ee, this.name = hK, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const ee = CR("[logs]"),
              Qe = null == nj ? void 0 : nj.__PosthogExtensions__;
            if (!Qe) return void ee.error("PostHog Extensions not found.");
            const je = Qe.loadExternalDependency;
            if (je) return ee => {
              je(this._instance, "logs", (je => {
                const le = Qe.logs;
                ee(je, (null == le ? void 0 : le.initializeLogs) ? {
                  initialize: ee => le.initializeLogs(ee),
                  replay(ee, Qe) {
                    var je;
                    return null === (je = le.replayConsoleBuffer) || void 0 === je ? void 0 : je.call(le, ee, Qe)
                  }
                } : void 0)
              }))
            };
            ee.error(HQ)
          }
        }
      },
      XA = {
        metrics: class {
          constructor(ee) {
            this._instance = ee, this._logger = CR("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var ee;
            if (this._disposed) return;
            const Qe = !!(null === (ee = this._instance.config.metrics) || void 0 === ee ? void 0 : ee.network);
            Qe && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (ee => {
              let Qe = !0;
              const je = () => Qe ? (ee => {
                  var Qe;
                  const je = null === (Qe = ee.config.metrics) || void 0 === Qe ? void 0 : Qe.network;
                  return !0 === je ? {} : je || void 0
                })(ee) : void 0,
                le = hA(ee, je),
                Me = GA(ee, je);
              return () => {
                Qe = !1, le(), Me()
              }
            })(this._instance) : !Qe && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var ee;
            const Qe = null === (ee = this._instance) || void 0 === ee || null === (ee = ee.config) || void 0 === ee ? void 0 : ee.metrics;
            var je;
            return this._core && this._resolvedFrom === Qe || (null === (je = this._core) || void 0 === je || je.reset(), this._resolvedFrom = Qe, this._core = new qR(this._createHost(), function(ee) {
              var Qe, je, le, Me, ae;
              const Re = null == ee ? void 0 : ee.resourceAttributes;
              return {
                serviceName: null !== (Qe = null == Re ? void 0 : Re["service.name"]) && void 0 !== Qe ? Qe : null == ee ? void 0 : ee.serviceName,
                serviceVersion: null !== (je = null == Re ? void 0 : Re["service.version"]) && void 0 !== je ? je : null == ee ? void 0 : ee.serviceVersion,
                environment: null !== (le = null == Re ? void 0 : Re["deployment.environment"]) && void 0 !== le ? le : null == ee ? void 0 : ee.environment,
                resourceAttributes: Re,
                beforeSend: null == ee ? void 0 : ee.beforeSend,
                flushIntervalMs: null !== (Me = null == ee ? void 0 : ee.flushIntervalMs) && void 0 !== Me ? Me : 1e4,
                maxSeriesPerFlush: null !== (ae = null == ee ? void 0 : ee.maxSeriesPerFlush) && void 0 !== ae ? ae : 1e3
              }
            }(Qe), this._logger)), this._core
          }
          count(ee) {
            let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              je = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(ee, Qe, je)
          }
          gauge(ee, Qe, je) {
            this._getCore().gauge(ee, Qe, je)
          }
          histogram(ee, Qe, je) {
            this._getCore().histogram(ee, Qe, je)
          }
          flush(ee) {
            if (!this._core) return Promise.resolve();
            if (ee) {
              const Qe = this._core.drainWindow();
              return Qe && this._sendMetricsBatch(Qe, ee), Promise.resolve()
            }
            return this._core.flush().catch((ee => this._logger.error("PostHog metrics flush failed:", ee)))
          }
          reset() {
            var ee;
            null === (ee = this._core) || void 0 === ee || ee.reset()
          }
          dispose() {
            var ee, Qe;
            this._disposed = !0, null === (ee = this._stopNetworkMetrics) || void 0 === ee || ee.call(this), this._stopNetworkMetrics = void 0, null === (Qe = this._core) || void 0 === Qe || Qe.reset()
          }
          _createHost() {
            const ee = this._instance,
              Qe = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !ee.is_capturing()
              },
              _sendMetricsBatch: ee => Qe._sendMetricsBatch(ee),
              getLibraryId: () => ae.LIB_NAME,
              getLibraryVersion: () => ae.LIB_VERSION
            }
          }
          _sendMetricsBatch(ee, Qe) {
            return new Promise((je => {
              let le = !1;
              const Me = ee => {
                  le || (le = !0, clearTimeout(ae), je(ee))
                },
                ae = setTimeout((() => Me({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(mM(mM({
                method: "POST",
                url: this._metricsUrl(),
                data: ee,
                compression: "best-available",
                batchKey: "metrics"
              }, Qe && {
                transport: Qe
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(ee) {
                  const Qe = ee.statusCode;
                  if (Qe >= 200 && 300 > Qe) Me({
                    kind: "ok"
                  });
                  else if (413 === Qe) Me({
                    kind: "too-large"
                  });
                  else if (0 !== Qe && 408 !== Qe && 429 !== Qe && 500 > Qe) Me({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${Qe}`)
                  });
                  else {
                    var je;
                    Me({
                      kind: "retry-later",
                      error: null !== (je = ee.error) && void 0 !== je ? je : new Error(`metrics request failed with status ${Qe}`)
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
      xA = {
        webMCP: class {
          constructor(ee) {
            this._instance = ee, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const ee = null == DQ ? void 0 : DQ.modelContext;
            if (!ee || !cj(ee.registerTool)) return;
            const Qe = FA.get(ee);
            if (Qe) return Qe.instances.add(this._instance), void(this._isPatched = !0);
            const je = {
                instances: new Set([this._instance])
              },
              le = ee.registerTool,
              Me = this;
            Ri(ee, "registerTool", (ee => {
              const Qe = ee;
              return function(ee) {
                let le = ee;
                for (var ae = arguments.length, Re = new Array(ae > 1 ? ae - 1 : 0), ne = 1; ne < ae; ne++) Re[ne - 1] = arguments[ne];
                try {
                  le = Me._wrapTool(ee, je)
                } catch (je) {
                  return Qe.call(this, ee, ...Re)
                }
                return Qe.call(this, le, ...Re)
              }
            })), ee.registerTool !== le && (FA.set(ee, je), this._isPatched = !0)
          }
          _wrapTool(ee, Qe) {
            if (!ee || !cj(ee.execute)) return ee;
            const je = ee.execute,
              le = this,
              {
                tool: Me,
                injected: ae
              } = function(ee, Qe) {
                const je = {
                    intent: !1,
                    model: !1
                  },
                  le = ee.inputSchema;
                if (! function(ee) {
                    return !!hj(ee) || vj(ee) && Object.keys(ee).every((ee => gA.has(ee) || ee.startsWith("x-"))) && !0 !== ee.additionalProperties && !vj(ee.additionalProperties) && (!ee.type || "object" === ee.type) && (!ee.properties || vj(ee.properties)) && (!ee.required || pj(ee.required))
                  }(le)) return {
                  tool: LA(ee),
                  injected: je
                };
                const Me = (null == le ? void 0 : le.properties) || {},
                  ae = ee => zA(Me, ee) || pj(null == le ? void 0 : le.required) && le.required.includes(ee);
                if (je.intent = Qe.intent && !ae("context"), je.model = Qe.model && !ae("llm_model"), !je.intent && !je.model) return {
                  tool: LA(ee),
                  injected: je
                };
                const Re = mM({}, Me),
                  ne = pj(null == le ? void 0 : le.required) ? [...le.required] : [];
                return je.intent && (Re.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, ne.includes("context") || ne.push("context")), je.model && (Re.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, ne.includes("llm_model") || ne.push("llm_model")), {
                  tool: LA(ee, mM(mM({}, le), {}, {
                    type: (null == le ? void 0 : le.type) || "object",
                    properties: Re,
                    required: ne
                  })),
                  injected: je
                }
              }(ee, function(ee) {
                const Qe = {
                  intent: !1,
                  model: !1
                };
                for (const je of ee.instances) {
                  const ee = BA(je.config.capture_webmcp);
                  Qe.intent || (Qe.intent = !0 === (null == ee ? void 0 : ee.intent)), Qe.model || (Qe.model = !0 === (null == ee ? void 0 : ee.model))
                }
                return Qe
              }(Qe));
            return Object.defineProperty(Me, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var Re = arguments.length, ne = new Array(Re), Ye = 0; Ye < Re; Ye++) ne[Ye] = arguments[Ye];
                const re = new Date,
                  oe = function(ee, Qe) {
                    if (!vj(ee)) return {};
                    try {
                      const je = Qe.intent ? TA(ee.context, 2048, !0) : void 0,
                        le = Qe.model ? TA(ee.llm_model, 256) : void 0;
                      return mM(mM({}, je && "{}" !== je ? {
                        intent: je
                      } : {}), le && "unknown" !== le.toLowerCase() ? {
                        model: le
                      } : {})
                    } catch (ee) {
                      return {}
                    }
                  }(ne[0], ae),
                  Ke = function(ee, Qe) {
                    const je = ee[0];
                    if (!vj(je)) return ee;
                    try {
                      const le = Qe.intent && zA(je, "context"),
                        Me = Qe.model && zA(je, "llm_model");
                      if (!le && !Me) return ee;
                      const ae = mM({}, je);
                      return le && delete ae.context, Me && delete ae.llm_model, [ae, ...ee.slice(1)]
                    } catch (Qe) {
                      return ee
                    }
                  }(ne, ae);
                let ie;
                try {
                  ie = je.apply(this === Me ? ee : this, Ke)
                } catch (ee) {
                  throw le._captureToolCall(Qe, Me, re, !0, oe), ee
                }
                return (Ae = ie) && "function" == typeof Ae.then ? Promise.resolve(ie).then((ee => (le._captureToolCall(Qe, Me, re, UA(ee), oe), ee)), (ee => {
                  throw le._captureToolCall(Qe, Me, re, !0, oe), ee
                })) : (le._captureToolCall(Qe, Me, re, UA(ie), oe), ie);
                var Ae
              }
            }), Me
          }
          _captureToolCall(ee, Qe, je, le, Me) {
            const ae = Date.now() - je.getTime();
            for (const Re of ee.instances) {
              const ne = BA(Re.config.capture_webmcp);
              if (ne) try {
                Re.capture("$mcp_tool_call", mM(mM({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: Qe.name,
                  $mcp_resource_name: Qe.name,
                  $mcp_tool_description: Qe.description,
                  $mcp_server_name: null == ej ? void 0 : ej.hostname,
                  $mcp_duration_ms: ae,
                  $mcp_is_error: le
                }, ne.intent && Me.intent ? {
                  $mcp_intent: Me.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), ne.model && Me.model ? {
                  $mcp_llm_model: Me.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: je
                })
              } catch (ee) {
                continue
              }
            }
          }
        }
      };
    EK.__defaultExtensionClasses = mM({}, mM(mM(mM(mM(mM(mM(mM(mM(mM(mM(mM(mM(mM(mM({}, qA), JA), WA), CA), yA), IA), sA), HA), bA), dA), kA), OA), XA), xA));
    const EA = function() {
      ae.SDK_DIST_CHANNEL = "npm";
      const ee = tK[bK] = new EK;
      return function() {
        function ee() {
          ee.done || (ee.done = !0, Ho = !1, IR(tK, (function(ee) {
            ee._dom_loaded()
          })))
        }(null == DQ ? void 0 : DQ.addEventListener) ? "complete" === DQ.readyState ? ee() : xR(DQ, "DOMContentLoaded", ee, {
          capture: !1
        }): VQ && WR.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), ee
    }()
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);