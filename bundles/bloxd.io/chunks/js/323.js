export const id = 323;
export const ids = [323];
export const modules = {
  44055: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Cj,
      e: () => XU
    });
    const us = "0.9.4",
      ns = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: us
      };
    var cs = ns;
    const Es = "$early_access_features",
      Ks = "$active_feature_flags",
      bs = "$feature_flag_details",
      os = "$feature_flag_errors",
      Zs = "$feature_flag_evaluated_at",
      Us = "$feature_flag_request_id",
      Ps = "$minimal_flag_called_events",
      xs = "$enabled_feature_flags",
      qs = "$stored_group_properties",
      ks = "$stored_person_properties",
      Qs = "$flag_call_reported",
      Ms = "$flag_call_reported_session_id",
      ls = "$feature_flag_payloads",
      Cs = "$override_feature_flags",
      ms = "$override_feature_flag_payloads",
      gs = "visibilitychange",
      rs = "$people_distinct_id",
      Ds = "distinct_id",
      ys = "$device_id",
      Fs = "$device_model",
      zs = "__alias",
      Os = "__cmpns",
      Is = "$fbc",
      es = "$fbc_persistence",
      Bs = "$fbp",
      Hs = "$fbp_persistence",
      Ts = "__timers",
      hs = "$autocapture_disabled_server_side",
      Ss = "$heatmaps_enabled_server_side",
      ts = "$exception_capture_enabled_server_side",
      Rs = "$error_tracking_suppression_rules",
      Ws = "$error_tracking_capture_extension_exceptions",
      Vs = "$web_vitals_enabled_server_side",
      Ls = "$dead_clicks_enabled_server_side",
      ps = "$product_tours_enabled_server_side",
      vs = "$logs_capture_enabled_server_side",
      Ys = "$web_vitals_allowed_metrics",
      as = "$session_recording_remote_config",
      fs = "$session_recording_enabled_server_side",
      Ns = "$replay_sample_rate",
      Xs = "$replay_override_sampling",
      As = "$replay_override_linked_flag",
      ds = "$replay_override_url_trigger",
      is = "$replay_override_event_trigger",
      sw = "$sesid",
      ww = "$session_is_sampled",
      Gw = "$session_past_minimum_duration",
      uw = "$session_recording_url_trigger_activated_session",
      nw = "$session_recording_event_trigger_activated_session",
      Ew = "$debug_first_full_snapshot_timestamp",
      Jw = "$sess_rec_flush_size",
      Kw = "$groups",
      jw = "$surveys",
      bw = "$surveys_loaded_at",
      ow = "$surveys_activated",
      Zw = "$surveys_activated_session",
      Uw = "$surveys_activated_timestamps",
      Pw = "ph_product_tours",
      xw = "$product_tours_activated",
      qw = "$product_tours_activated_session",
      kw = "$conversations_widget_session_id",
      Qw = "$conversations_ticket_id",
      Mw = "$conversations_widget_state",
      lw = "$conversations_user_traits",
      Cw = "$user_state",
      mw = "$client_session_props",
      gw = "$capture_rate_limit",
      rw = "$initial_campaign_params",
      Dw = "$initial_referrer_info",
      yw = "$initial_person_info",
      Fw = "$epp",
      zw = "$posthog_cookieless",
      Ow = "$cookieless_mode",
      Iw = "$sdk_debug_extensions_init_method",
      ew = "$sdk_debug_extensions_init_time_ms",
      Bw = "$sdk_debug_recording_script_not_loaded",
      Hw = "$sdk_debug_replay_stale_config",
      Tw = "$sdk_debug_replay_event_trigger_status",
      hw = "$sdk_debug_replay_linked_flag_trigger_status",
      Sw = "$sdk_debug_replay_matched_recording_trigger_groups",
      tw = "$sdk_debug_replay_pending_trigger_conditions",
      Rw = "$sdk_debug_replay_remote_trigger_matching_config",
      Ww = "$sdk_debug_replay_trigger_groups_count",
      Vw = "$sdk_debug_replay_url_trigger_status",
      Lw = "$session_recording_start_reason",
      pw = "PostHog loadExternalDependency extension not found.",
      vw = "anonymous",
      Yw = "identified",
      aw = "identified_only",
      fw = "beforeunload",
      Nw = "$pageview",
      Xw = "$pageleave",
      Aw = "$identify",
      dw = "$groupidentify",
      iw = "u" > typeof window ? window : void 0,
      sG = "u" > typeof globalThis ? globalThis : iw,
      wG = null == sG ? void 0 : sG.navigator,
      GG = null == sG ? void 0 : sG.document,
      uG = null == sG ? void 0 : sG.location,
      nG = null == sG ? void 0 : sG.fetch,
      cG = (null == sG ? void 0 : sG.XMLHttpRequest) && "withCredentials" in new sG.XMLHttpRequest ? sG.XMLHttpRequest : void 0,
      EG = null == sG ? void 0 : sG.AbortController,
      JG = null == sG ? void 0 : sG.CompressionStream,
      KG = null == wG ? void 0 : wG.userAgent,
      jG = "undefined" != typeof globalThis ? globalThis : iw;
    jG && "undefined" == typeof self && (jG.self = jG), jG && "undefined" == typeof File && (jG.File = function() {});
    const bG = null != iw ? iw : {};
    var oG = function(ss) {
        return ss.AnonymousId = "anonymous_id", ss.DistinctId = "distinct_id", ss.Props = "props", ss.EnablePersonProcessing = "enable_person_processing", ss.PersonMode = "person_mode", ss.FeatureFlagDetails = "feature_flag_details", ss.FeatureFlags = "feature_flags", ss.FeatureFlagPayloads = "feature_flag_payloads", ss.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", ss.BootstrapFeatureFlags = "bootstrap_feature_flags", ss.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", ss.OverrideFeatureFlags = "override_feature_flags", ss.Queue = "queue", ss.AiQueue = "ai_queue", ss.AiCaptureQueue = "ai_capture_queue", ss.LogsQueue = "logs_queue", ss.OptedOut = "opted_out", ss.SessionId = "session_id", ss.SessionStartTimestamp = "session_start_timestamp", ss.SessionLastTimestamp = "session_timestamp", ss.PersonProperties = "person_properties", ss.GroupProperties = "group_properties", ss.InstalledAppBuild = "installed_app_build", ss.InstalledAppVersion = "installed_app_version", ss.SessionReplay = "session_replay", ss.PushRegistered = "push_registered", ss.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", ss.SurveyLastSeenDate = "survey_last_seen_date", ss.SurveysInProgress = "surveys_in_progress", ss.SurveysSeen = "surveys_seen", ss.Surveys = "surveys", ss.RemoteConfig = "remote_config", ss.FlagsEndpointWasHit = "flags_endpoint_was_hit", ss.DeviceId = "device_id", ss
      }({}),
      ZG = function(ss) {
        return ss.GZipJS = "gzip-js", ss.Base64 = "base64", ss
      }({});
    const UG = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      PG = ["token"];

    function xG(ss, ws) {
      return -1 !== ss.indexOf(ws)
    }
    const qG = function(ss) {
        return ss.trim()
      },
      kG = function(ss) {
        return ss.replace(/^\$/, "")
      };

    function QG(ss) {
      var ws;
      const Gs = [];
      return null !== (ws = JSON.stringify(ss, (function(ss, ws) {
        if ("bigint" == typeof ws) return ws.toString();
        if ("function" != typeof ws && "symbol" != typeof ws) {
          if (ws instanceof Error) return {
            name: ws.name,
            message: ws.message,
            stack: ws.stack
          };
          if (ws && "object" == typeof ws) {
            for (; Gs.length > 0 && Gs[Gs.length - 1] !== this;) Gs.pop();
            if (Gs.includes(ws)) return "[Circular]";
            Gs.push(ws)
          }
          return ws
        }
      }))) && void 0 !== ws ? ws : "null"
    }
    const MG = Object.prototype,
      lG = MG.hasOwnProperty,
      CG = MG.toString,
      mG = Array.isArray || function(ss) {
        return "[object Array]" === CG.call(ss)
      },
      gG = ss => "function" == typeof ss,
      rG = ss => ss === Object(ss) && !mG(ss),
      DG = ss => {
        if (rG(ss)) {
          for (const ws in ss)
            if (lG.call(ss, ws)) return !1;
          return !0
        }
        return !1
      },
      yG = ss => void 0 === ss,
      FG = ss => "[object String]" == CG.call(ss),
      zG = ss => FG(ss) && 0 === ss.trim().length,
      OG = ss => null === ss,
      IG = ss => yG(ss) || OG(ss),
      eG = ss => "[object Number]" == CG.call(ss) && ss == ss,
      BG = ss => eG(ss) && ss > 0,
      HG = ss => "[object Boolean]" === CG.call(ss),
      TG = ss => xG(UG, ss),
      hG = ss => xG(PG, ss);

    function SG(ss) {
      return null === ss || "object" != typeof ss
    }

    function tG(ss, ws) {
      return {}.toString.call(ss) === `[object ${ws}]`
    }

    function RG(ss) {
      switch ({}.toString.call(ss)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return VG(ss, Error)
      }
    }

    function WG(ss) {
      return "u" > typeof Event && VG(ss, Event)
    }

    function VG(ss, ws) {
      try {
        return ss instanceof ws
      } catch (ss) {
        return !1
      }
    }
    const LG = [!0, "true", 1, "1", "yes"],
      pG = ss => xG(LG, ss),
      vG = [!1, "false", 0, "0", "no"];

    function YG(ss, ws, Gs, us, ns, cs, Es) {
      try {
        var Ks = ss[cs](Es),
          bs = Ks.value
      } catch (ss) {
        return void Gs(ss)
      }
      Ks.done ? ws(bs) : Promise.resolve(bs).then(us, ns)
    }

    function aG(ss) {
      return function() {
        var ws = this,
          Gs = arguments;
        return new Promise((function(us, ns) {
          var cs = ss.apply(ws, Gs);

          function Es(ss) {
            YG(cs, us, ns, Es, Ks, "next", ss)
          }

          function Ks(ss) {
            YG(cs, us, ns, Es, Ks, "throw", ss)
          }
          Es(void 0)
        }))
      }
    }
    const fG = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      NG = new Map,
      XG = function(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!ss) return !1;
        const Gs = function(ss, ws) {
            let Gs = "";
            for (let us = 0; ws.length > us; us++) {
              const ss = ws[us];
              Gs += ss.length + ":" + ss
            }
            return ss.length + ":" + ss + "|" + ws.length + ":" + Gs
          }(ss, ws),
          us = NG.get(Gs);
        if (void 0 !== us) return us;
        const ns = ss.toLowerCase(),
          cs = fG.concat(ws).some((ss => -1 !== ns.indexOf(ss.toLowerCase())));
        return 256 > NG.size || NG.clear(), NG.set(Gs, cs), cs
      };

    function AG(ss, ws, Gs, us, ns) {
      return ws > Gs && (us.warn("min cannot be greater than max."), ws = Gs), eG(ss) ? ss > Gs ? (us.warn(" cannot be  greater than max: " + Gs + ". Using max value instead."), Gs) : ws > ss ? (us.warn(" cannot be less than min: " + ws + ". Using min value instead."), ws) : ss : (us.warn(" must be a number. using max or fallback. max: " + Gs + ", fallback: " + ns), AG(null != ns ? ns : Gs, ws, Gs, us))
    }
    var dG = class {
      constructor(ss) {
        this._buckets = {}, this._onBucketRateLimited = ss._onBucketRateLimited, this._bucketSize = AG(ss.bucketSize, 0, 100, ss._logger), this._refillRate = AG(ss.refillRate, 0, this._bucketSize, ss._logger), this._refillInterval = AG(ss.refillInterval, 0, 864e5, ss._logger)
      }
      _applyRefill(ss, ws) {
        const Gs = Math.floor((ws - ss.lastAccess) / this._refillInterval);
        Gs > 0 && (ss.tokens = Math.min(ss.tokens + Gs * this._refillRate, this._bucketSize), ss.lastAccess = ss.lastAccess + Gs * this._refillInterval)
      }
      consumeRateLimit(ss) {
        var ws;
        const Gs = Date.now(),
          us = String(ss);
        let ns = this._buckets[us];
        return ns ? this._applyRefill(ns, Gs) : (ns = {
          tokens: this._bucketSize,
          lastAccess: Gs
        }, this._buckets[us] = ns), 0 === ns.tokens || (ns.tokens--, 0 === ns.tokens && (null === (ws = this._onBucketRateLimited) || void 0 === ws || ws.call(this, ss)), 0 === ns.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const iG = "Mobile",
      su = "Android",
      wu = "Tablet",
      Gu = "Android Tablet",
      uu = "iPad",
      nu = "Apple Watch",
      cu = "Safari",
      Eu = "BlackBerry",
      Ju = "Samsung Internet",
      Ku = "Chrome",
      ju = "Chrome iOS",
      bu = "Internet Explorer",
      ou = "Internet Explorer Mobile",
      Zu = "Opera",
      Uu = "Microsoft Edge",
      Pu = "Firefox",
      xu = "Firefox iOS",
      qu = "Nintendo",
      ku = "PlayStation",
      Qu = "Xbox",
      Mu = "Android Mobile",
      lu = "Mobile Safari",
      Cu = "Windows",
      mu = "Windows Phone",
      gu = "Nokia",
      ru = "Ouya",
      Du = "Generic " + iG.toLowerCase(),
      yu = "Generic " + wu.toLowerCase(),
      Fu = "Konqueror",
      zu = "Oculus Browser",
      Ou = "Vivaldi",
      Iu = "Yandex",
      eu = "Whale",
      Bu = "DuckDuckGo",
      Hu = "Pale Moon",
      Tu = "Waterfox",
      hu = "Brave",
      Su = "Claude",
      tu = "Codex",
      Ru = "ChatGPT",
      Wu = "Google Search App",
      Vu = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      Lu = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      pu = new RegExp(Qu, "i"),
      vu = new RegExp("PlayStation \\w+", "i"),
      Yu = new RegExp("Nintendo \\w+", "i"),
      au = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      fu = {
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
      Nu = function(ss, ws, Gs, us) {
        ws = ws || "";
        const ns = function(ss) {
          return (null == ss ? void 0 : ss.brave) ? hu : null
        }(Gs);
        return ns || ((null == us ? void 0 : us.detectGoogleSearchApp) && xG(ss, "GSA/") ? Wu : xG(ss, " OPR/") && xG(ss, "Mini") ? "Opera Mini" : xG(ss, " OPR/") ? Zu : au.test(ss) ? Eu : xG(ss, "IEMobile") || xG(ss, "WPDesktop") ? ou : xG(ss, "OculusBrowser") ? zu : xG(ss, "SamsungBrowser") ? Ju : xG(ss, "Edge") || xG(ss, "Edg/") ? Uu : xG(ss, "Vivaldi/") ? Ou : xG(ss, "YaBrowser/") ? Iu : xG(ss, "Whale/") ? eu : xG(ss, "DuckDuckGo/") || xG(ss, "Ddg/") ? Bu : xG(ss, "Claude/") ? Su : xG(ss, "Codex/") ? tu : xG(ss, "ChatGPT/") ? Ru : xG(ss, "FBIOS") ? "Facebook Mobile" : xG(ss, "UCWEB") || xG(ss, "UCBrowser") ? "UC Browser" : xG(ss, "CriOS") ? ju : xG(ss, "CrMo") || xG(ss, Ku) ? Ku : xG(ss, su) && xG(ss, cu) ? Mu : xG(ss, "FxiOS") ? xu : xG(ss.toLowerCase(), Fu.toLowerCase()) ? Fu : xG(ss, "Brave/") ? hu : ((ss, ws) => ws && xG(ws, "Apple") || function(ss) {
          return xG(ss, cu) && !xG(ss, Ku) && !xG(ss, su)
        }(ss))(ss, ws) ? xG(ss, iG) ? lu : cu : xG(ss, "PaleMoon/") ? Hu : xG(ss, "Waterfox/") ? Tu : xG(ss, Pu) ? Pu : xG(ss, "MSIE") || xG(ss, "Trident/") ? bu : xG(ss, "Gecko") ? Pu : "")
      },
      Xu = {
        [ou]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [Uu]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [Ku]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [ju]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [cu]: [Vu],
        [lu]: [Vu],
        [Zu]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [Pu]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [xu]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [Fu]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [Eu]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), Vu],
        [Mu]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [Ju]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [zu]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [Ou]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [Iu]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [eu]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [hu]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [Su]: [Lu],
        [tu]: [Lu],
        [Ru]: [Lu],
        [Bu]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [Hu]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [Tu]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [Wu]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [bu]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      Au = function(ss, ws, Gs, us) {
        const ns = Nu(ss, ws, Gs, us),
          cs = Xu[ns];
        if (yG(cs)) return null;
        for (let Es = 0; cs.length > Es; Es++) {
          const ws = ss.match(cs[Es]);
          if (ws) return parseFloat(ws[ws.length - 2])
        }
        return null
      },
      du = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), ss => [Qu, ss && ss[1] || ""]],
        [new RegExp(qu, "i"), [qu, ""]],
        [new RegExp(ku, "i"), [ku, ""]],
        [au, [Eu, ""]],
        [new RegExp(Cu, "i"), (ss, ws) => {
          if (/Phone/.test(ws) || /WPDesktop/.test(ws)) return [mu, ""];
          if (new RegExp(iG).test(ws) && !/IEMobile\b/.test(ws)) return ["Windows Mobile", ""];
          const Gs = /Windows NT ([0-9.]+)/i.exec(ws);
          if (Gs && Gs[1]) {
            let ss = fu[Gs[1]] || "";
            return /arm/i.test(ws) && (ss = "RT"), [Cu, ss]
          }
          return [Cu, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, ss => ss && ss[3] ? ["iOS", [ss[3], ss[4], ss[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, ss => {
          let ws = "";
          return ss && ss.length >= 3 && (ws = yG(ss[2]) ? ss[3] : ss[2]), ["watchOS", ws]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), ss => ss && ss[2] ? [su, [ss[2], ss[3], ss[4] || "0"].join(".")] : [su, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, ss => {
          const ws = ["Mac OS X", ""];
          return ss && ss[1] && (ws[1] = [ss[1], ss[2], ss[3] || "0"].join(".")), ws
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      iu = function(ss) {
        for (let ws = 0; du.length > ws; ws++) {
          const [Gs, us] = du[ws], ns = Gs.exec(ss), cs = ns && (gG(us) ? us(ns, ss) : us);
          if (cs) return cs
        }
        return ["", ""]
      },
      sn = function(ss) {
        return Yu.test(ss) ? qu : vu.test(ss) ? ku : pu.test(ss) ? Qu : new RegExp(ru, "i").test(ss) ? ru : new RegExp("(Windows Phone|WPDesktop)", "i").test(ss) ? mu : /iPad/.test(ss) ? uu : /iPod/.test(ss) ? "iPod Touch" : /iPhone/.test(ss) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(ss) ? nu : au.test(ss) ? Eu : /(kobo)\s(ereader|touch)/i.test(ss) ? "Kobo" : new RegExp(gu, "i").test(ss) ? gu : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(ss) || /(kf[a-z]+)( bui|\)).+silk\//i.test(ss) ? "Kindle Fire" : /(Android|ZTE)/i.test(ss) ? new RegExp(iG).test(ss) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(ss) || /pixel[\daxl ]{1,6}/i.test(ss) && !/pixel c/i.test(ss) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(ss) || /lmy47v/i.test(ss) && !/QTAQZ3/i.test(ss) ? su : Gu : new RegExp("(pda|Mobile)", "i").test(ss) ? Du : new RegExp(wu, "i").test(ss) && !new RegExp("Tablet pc", "i").test(ss) ? yu : ""
      },
      wn = function(ss, ws) {
        var Gs;
        const us = sn(ss);
        return us === uu || us === Gu || "Kobo" === us || "Kindle Fire" === us || us === yu ? wu : us === qu || us === Qu || us === ku || us === ru ? "Console" : us === nu ? "Wearable" : us ? iG : "Android" === (null == ws ? void 0 : ws.userAgentDataPlatform) && (null !== (Gs = null == ws ? void 0 : ws.maxTouchPoints) && void 0 !== Gs ? Gs : 0) > 0 ? 600 > Math.min(null !== (ns = null == ws ? void 0 : ws.screenWidth) && void 0 !== ns ? ns : 0, null !== (cs = null == ws ? void 0 : ws.screenHeight) && void 0 !== cs ? cs : 0) / (null !== (Es = null == ws ? void 0 : ws.devicePixelRatio) && void 0 !== Es ? Es : 1) ? iG : wu : "Desktop";
        var ns, cs, Es
      },
      Gn = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      un = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", Gn],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", Gn],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", Gn],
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
      nn = "[Truncated]",
      cn = "[Unserializable]";

    function En(ss) {
      let ws = "";
      for (let Gs = 0; ss.length > Gs; Gs++) {
        const us = ss.charCodeAt(Gs);
        if (55296 > us || us > 56319) ws += 56320 > us || us > 57343 ? ss[Gs] : "\ufffd";
        else {
          const us = ss.charCodeAt(Gs + 1);
          56320 > us || us > 57343 ? ws += "\ufffd" : (ws += ss[Gs] + ss[Gs + 1], Gs++)
        }
      }
      return ws
    }

    function Jn(ss, ws) {
      if (!ws) return ss;
      let Gs = [];
      try {
        Gs = Object.keys(ws)
      } catch (ss) {
        Gs = []
      }
      for (const us of Gs) {
        let Gs;
        try {
          Gs = ws[us]
        } catch (ss) {
          Gs = cn
        }
        Object.defineProperty(ss, us, {
          value: Gs,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return ss
    }
    Date, Date;
    const Kn = 3e5;
    var jn = class {
      record(ss) {
        if ("too-large" === ss.kind) return;
        if ("retry-later" !== ss.kind) return void this.reset();
        if (!ss.retryAfterMs) return;
        const ws = this.isOpen(),
          Gs = Date.now(),
          us = Math.min(ss.retryAfterMs, Kn);
        if (!ws) return this._installedAt = Gs, void(this._until = Gs + us);
        this._until = Math.max(this._until, Math.min(Gs + us, this._installedAt + Kn))
      }
      remainingMs() {
        const ss = Date.now();
        if (this._installedAt - 5e3 > ss) return this.reset(), 0;
        const ws = Math.min(Kn, Math.max(0, this._until - ss));
        return 0 === ws && this.reset(), ws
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
    const bn = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function Zn(ss, ws) {
      return "string" == typeof(Gs = ss) && bn.test(Gs) ? ss : ws();
      var Gs
    }

    function Un(ss, ws) {
      const Gs = new Error(ws);
      try {
        Object.defineProperty(Gs, "name", {
          value: ss,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (ss) {}
      return Gs
    }

    function Pn(ss) {
      return ss ? ss.split("#")[0] : ss
    }

    function xn(ss) {
      try {
        return ss()
      } catch (ss) {
        return
      }
    }

    function qn(ss, ws) {
      const Gs = setTimeout(ss, ws);
      return null != Gs && Gs.unref && (null == Gs || Gs.unref()), Gs
    }

    function kn(ss, ws, Gs) {
      return Qn.apply(this, arguments)
    }

    function Qn() {
      return (Qn = aG((function*(ss, ws, Gs) {
        let us;
        try {
          return yield Promise.race([ss, new Promise(((ss, ns) => {
            us = qn((() => {
              try {
                null == Gs || Gs(), ss()
              } catch (ss) {
                ns(ss)
              }
            }), ws)
          }))])
        } finally {
          clearTimeout(us)
        }
      }))).apply(this, arguments)
    }

    function Mn(ss) {
      return Mn = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Mn(ss)
    }

    function Cn(ss, ws, Gs) {
      return (ws = function(ss) {
        var ws = function(ss) {
          if ("object" != Mn(ss) || !ss) return ss;
          var ws = ss[Symbol.toPrimitive];
          if (void 0 !== ws) {
            var Gs = ws.call(ss, "string");
            if ("object" != Mn(Gs)) return Gs;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(ss)
        }(ss);
        return "symbol" == Mn(ws) ? ws : ws + ""
      }(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function mn(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function gn(ss) {
      for (var ws = 1; arguments.length > ws; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? mn(Object(Gs), !0).forEach((function(ws) {
          Cn(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : mn(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }
    let rn, Dn, yn, Fn;

    function zn(ss) {
      var ws;
      const Gs = globalThis._posthogChunkIds,
        us = globalThis._debugIds;
      if (!Gs && !us) return;
      const ns = Gs ? Object.keys(Gs) : [],
        cs = us ? Object.keys(us) : [];
      if (Fn && On(Gs, ns, Dn) && On(us, cs, yn)) return Fn;
      Dn = Gs ? gn({}, Gs) : void 0, yn = us ? gn({}, us) : void 0, Fn = {}, null !== (ws = rn) && void 0 !== ws || (rn = {});
      const Es = (ws, Gs) => {
        for (const ns of ws) {
          const ws = Gs[ns];
          if (!ws) continue;
          const cs = null == rn ? void 0 : rn[ns];
          if (cs) {
            Fn[cs] = ws;
            continue
          }
          const Es = ss(ns);
          for (let ss = Es.length - 1; ss >= 0; ss--) {
            var us;
            const Gs = null === (us = Es[ss]) || void 0 === us ? void 0 : us.filename;
            if (Gs) {
              Fn[Gs] = ws, rn[ns] = Gs;
              break
            }
          }
        }
      };
      return us && Es(cs, us), Gs && Es(ns, Gs), Fn
    }

    function On(ss, ws, Gs) {
      return ss && Gs ? ws.length === Object.keys(Gs).length && ws.every((ws => ss[ws] === Gs[ws])) : ss === Gs
    }
    var In = class {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = ss, this.stackParser = ws, this.modifiers = Gs
      }
      buildFromUnknown(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Gs = ws && ws.mechanism || {
            handled: !0,
            type: "generic"
          },
          us = this.buildCoercingContext(Gs, ws, 0).apply(ss),
          ns = this.buildParsingContext(ws),
          cs = this.parseStacktrace(us, ns);
        return {
          $exception_list: this.convertToExceptionList(cs, Gs),
          $exception_level: "error"
        }
      }
      modifyFrames(ss) {
        var ws = this;
        return aG((function*() {
          for (const Gs of ss) Gs.stacktrace && Gs.stacktrace.frames && mG(Gs.stacktrace.frames) && (Gs.stacktrace.frames = yield ws.applyModifiers(Gs.stacktrace.frames));
          return ss
        }))()
      }
      coerceFallback(ss) {
        var ws;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (ws = ss.syntheticException) || void 0 === ws ? void 0 : ws.stack,
          synthetic: !0
        }
      }
      parseStacktrace(ss, ws) {
        var Gs;
        let us, ns;
        if (null != ss.cause && (us = this.parseStacktrace(ss.cause, ws)), "" != ss.stack && null != ss.stack) try {
          ns = this.applyChunkIds(this.stackParser(ss.stack, ss.synthetic ? ws.skipFirstLines : 0), ws.chunkIdMap)
        } catch (ss) {}
        return gn(gn({}, ss), {}, {
          cause: us,
          stack: ns,
          errors: null === (Gs = ss.errors) || void 0 === Gs ? void 0 : Gs.map((ss => this.parseStacktrace(ss, ws)))
        })
      }
      applyChunkIds(ss, ws) {
        return ss.map((ss => (ss.filename && ws && (ss.chunk_id = ws[ss.filename]), ss)))
      }
      applyCoercers(ss, ws) {
        for (const Gs of this.coercers)
          if (Gs.match(ss)) return Gs.coerce(ss, ws);
        return this.coerceFallback(ws)
      }
      applyModifiers(ss) {
        var ws = this;
        return aG((function*() {
          let Gs = ss;
          for (const ss of ws.modifiers) Gs = yield ss(Gs);
          return Gs
        }))()
      }
      convertToExceptionList(ss, ws) {
        const Gs = [],
          us = (ss, ns, cs) => {
            var Es;
            const Ks = Gs.length,
              bs = void 0 === ns ? gn(gn({
                type: "string" == typeof ws.type && ws.type.length > 0 ? ws.type : "generic"
              }, "boolean" == typeof ws.handled ? {
                handled: ws.handled
              } : void 0 === ws.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof ws.synthetic ? ws.synthetic : ss.synthetic,
                exception_id: Ks
              }) : {
                type: "chained",
                source: cs,
                synthetic: ss.synthetic,
                exception_id: Ks,
                parent_id: ns
              },
              os = {
                type: ss.type,
                value: ss.value,
                mechanism: bs
              };
            ss.stack && (os.stacktrace = {
              type: "raw",
              frames: ss.stack
            }), Gs.push(os), ss.cause && us(ss.cause, Ks, "cause");
            for (const ws of null !== (Es = ss.errors) && void 0 !== Es ? Es : []) us(ws, Ks, "member")
          };
        return us(ss), Gs
      }
      buildParsingContext(ss) {
        var ws;
        return {
          chunkIdMap: zn(this.stackParser),
          skipFirstLines: null !== (ws = ss.skipFirstLines) && void 0 !== ws ? ws : 1
        }
      }
      getAggregateErrors(ss) {
        try {
          if (RG(ss)) {
            let Gs = Object.getPrototypeOf(ss);
            for (let us = 0; Gs && 100 > us; us++) {
              var ws;
              const us = null === (ws = Object.getOwnPropertyDescriptor(Gs, "constructor")) || void 0 === ws ? void 0 : ws.value;
              if ("function" == typeof us && "AggregateError" === us.name) {
                const ws = ss.errors;
                return mG(ws) ? ws : void 0
              }
              Gs = Object.getPrototypeOf(Gs)
            }
          }
        } catch (ss) {}
      }
      buildCoercingContext(ss, ws) {
        var Gs = this;
        let us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          ns = 0,
          cs = 0,
          Es = !1;
        const Ks = new Set,
          bs = [],
          os = {},
          Zs = function(ss, ws) {
            let us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Zs = Us(ws, us),
              Ps = Zs.apply;
            if (Zs.apply = ws => {
                bs.push(ss);
                try {
                  return Ps(ws)
                } finally {
                  bs.pop()
                }
              }, us > 4 || us > 0 && -1 !== bs.indexOf(ss)) return Gs.coerceFallback(Zs);
            const xs = "object" == typeof ss && null !== ss || "function" == typeof ss;
            if (0 === us && ns >= 50 || xs && Ks.has(ss)) return;
            xs && Ks.add(ss), 0 === us && ns++;
            const qs = Gs.getAggregateErrors(ss);
            let ks, Qs;
            Es || (Es = !!qs);
            try {
              if (ks = Gs.applyCoercers(ss, Zs), !ks) throw os
            } catch (ss) {
              if (ss === os) return void(0 === us && ns--);
              if (!Es) throw ss;
              ks = Gs.coerceFallback(Zs)
            }
            if (!qs || ns >= 50) return ks;
            try {
              Qs = qs.length
            } catch (ss) {
              return ks
            }
            if (!Number.isInteger(Qs) || 0 > Qs || Qs > 4294967295) return ks;
            const Ms = [];
            for (let Es = 0; 50 > ns && 1e3 > cs && Qs > Es; Es++) {
              let us;
              cs++;
              try {
                us = Zs.next(qs[Es])
              } catch (ss) {
                ns++, us = Gs.coerceFallback(Us(ws + 1))
              }
              us && Ms.push(us)
            }
            return gn(gn({}, ks), {}, {
              errors: Ms
            })
          },
          Us = function(Gs) {
            let us = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return gn(gn({}, ws), {}, {
              syntheticException: 0 == Gs ? ws.syntheticException : void 0,
              mechanism: 0 == Gs ? ss : {},
              apply(ss) {
                const ws = Zs(ss, Gs, us + 1);
                if (!ws) throw os;
                return ws
              },
              next: ss => Zs(ss, Gs + 1)
            })
          },
          Ps = Us(us);
        return gn(gn({}, Ps), {}, {
          apply: ss => {
            var ws;
            return null !== (ws = Zs(ss, us)) && void 0 !== ws ? ws : this.coerceFallback(Ps)
          }
        })
      }
    };
    const en = /^([a-z][a-z0-9.+-]+):/i,
      Bn = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function Hn(ss) {
      if (!ss || "<anonymous>" === ss) return !1;
      const ws = en.exec(ss);
      return !ws || Bn.includes(ws[1].toLowerCase())
    }

    function Tn(ss, ws, Gs, us, ns) {
      const cs = {
        platform: ss,
        filename: ws,
        function: "<anonymous>" === Gs ? "?" : Gs,
        in_app: Hn(ws)
      };
      return yG(us) || (cs.lineno = us), yG(ns) || (cs.colno = ns), cs
    }
    const hn = (ss, ws) => {
        const Gs = -1 !== ss.indexOf("safari-extension"),
          us = -1 !== ss.indexOf("safari-web-extension");
        return Gs || us ? [-1 !== ss.indexOf("@") ? ss.split("@")[0] : "?", Gs ? `safari-extension:${ws}` : `safari-web-extension:${ws}`] : [ss, ws]
      },
      Sn = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      tn = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Rn = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      Wn = (ss, ws) => {
        const Gs = Sn.exec(ss);
        if (Gs) {
          const [, ss, us, ns] = Gs;
          return Tn(ws, ss, "?", +us, +ns)
        }
        const us = tn.exec(ss);
        if (us) {
          if (us[2] && 0 === us[2].indexOf("eval")) {
            const ss = Rn.exec(us[2]);
            ss && (us[2] = ss[1], us[3] = ss[2], us[4] = ss[3])
          }
          const [ss, Gs] = hn(us[1] || "?", us[2]);
          return Tn(ws, Gs, ss, us[3] ? +us[3] : void 0, us[4] ? +us[4] : void 0)
        }
      },
      Vn = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      Ln = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      pn = (ss, ws) => {
        const Gs = Vn.exec(ss);
        if (Gs) {
          if (Gs[3] && Gs[3].indexOf(" > eval") > -1) {
            const ss = Ln.exec(Gs[3]);
            ss && (Gs[1] = Gs[1] || "eval", Gs[3] = ss[1], Gs[4] = ss[2], Gs[5] = "")
          }
          let ss = Gs[3],
            us = Gs[1] || "?";
          return [us, ss] = hn(us, ss), Tn(ws, ss, us, Gs[4] ? +Gs[4] : void 0, Gs[5] ? +Gs[5] : void 0)
        }
      },
      vn = /\(error: (.*)\)/;

    function Yn(ss, ws) {
      return ss.filename === ws.filename && ss.function === ws.function && ss.module === ws.module && ss.lineno === ws.lineno && ss.colno === ws.colno
    }

    function an(ss) {
      for (let ws = 1; 10 >= ws; ws++) {
        const Gs = ss.length - 2 * ws;
        if (0 > Gs) break;
        let us = !0;
        for (let ns = 0; ws > ns; ns++)
          if (!Yn(ss[Gs + ns], ss[Gs + ws + ns])) {
            us = !1;
            break
          } if (us) {
          for (let us = 0; ws > us; us++) ss[Gs + us] = ss[Gs + ws + us];
          return ss.length = Gs + ws, {
            start: Gs,
            length: ws
          }
        }
      }
    }

    function fn(ss, ws) {
      const Gs = ws.start + ws.length,
        us = Xn(ss, ws);
      us && ss.splice(Gs + us === ss.length ? Gs : ws.start, us)
    }

    function Nn(ss, ws) {
      let Gs = ws.start;
      for (; Gs > 0 && Yn(ss[Gs - 1], ss[Gs - 1 + ws.length]);) Gs--;
      return ws.start - Gs
    }

    function Xn(ss, ws) {
      const Gs = ws.start + ws.length;
      let us = Gs;
      for (; ss.length > us && Yn(ss[us], ss[us - ws.length]);) us++;
      return us - Gs
    }

    function An(ss, ws) {
      const Gs = ws[0];
      let us = ss.length - (Gs ? Nn(ss, Gs) : 0);
      for (const ns of ws) us -= Xn(ss, ns);
      return us
    }

    function dn(ss, ws, Gs) {
      for (let us = 0; ss.length > us; us++) {
        const ns = ss[(ws + us) % ss.length],
          cs = ss[(Gs + us) % ss.length];
        if (ns !== cs) return cs > ns
      }
      return !1
    }
    var sc = class {
        match(ss) {
          return this.isDOMException(ss) || this.isDOMError(ss)
        }
        coerce(ss, ws) {
          const Gs = FG(ss.stack);
          return {
            type: this.getType(ss),
            value: this.getValue(ss),
            stack: Gs ? ss.stack : void 0,
            cause: ss.cause ? ws.next(ss.cause) : void 0,
            synthetic: !1
          }
        }
        getType(ss) {
          return this.isDOMError(ss) ? "DOMError" : "DOMException"
        }
        getValue(ss) {
          const ws = ss.name || (this.isDOMError(ss) ? "DOMError" : "DOMException");
          return ss.message ? `${ws}: ${ss.message}` : ws
        }
        isDOMException(ss) {
          return tG(ss, "DOMException")
        }
        isDOMError(ss) {
          return tG(ss, "DOMError")
        }
      },
      wc = class {
        match(ss) {
          return RG(ss)
        }
        coerce(ss, ws) {
          var Gs;
          const us = this.getStack(ss),
            ns = void 0 === us ? null === (Gs = ws.syntheticException) || void 0 === Gs ? void 0 : Gs.stack : void 0,
            cs = !!ns;
          return {
            type: this.getType(ss),
            value: this.getMessage(ss, ws),
            stack: null != us ? us : ns,
            cause: ss.cause ? ws.next(ss.cause) : void 0,
            synthetic: cs
          }
        }
        getType(ss) {
          return ss.name || ss.constructor.name
        }
        getMessage(ss, ws) {
          const Gs = ss.message;
          return String(Gs.error && "string" == typeof Gs.error.message ? Gs.error.message : Gs)
        }
        getStack(ss) {
          try {
            const ws = ss.stacktrace;
            if ("string" == typeof ws && ws.length > 0) return ws;
            const Gs = ss.stack;
            return "string" == typeof Gs && Gs.length > 0 ? Gs : void 0
          } catch (ss) {
            return
          }
        }
      },
      Gc = class {
        match(ss) {
          return !!tG(ss, "ErrorEvent") && (null != ss.error || this._hasUsableMessage(ss))
        }
        coerce(ss, ws) {
          var Gs;
          if (null != ss.error) return ws.apply(ss.error);
          const us = ws.apply(ss.message);
          return gn(gn({}, us), {}, {
            stack: null !== (Gs = this._buildLocationStack(ss)) && void 0 !== Gs ? Gs : us.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(ss) {
          return FG(ss.message) && ss.message.length > 0
        }
        _buildLocationStack(ss) {
          var ws, Gs;
          const us = ss,
            ns = null !== (ws = us.lineno) && void 0 !== ws ? ws : 0,
            cs = null !== (Gs = us.colno) && void 0 !== Gs ? Gs : 0;
          if (FG(us.filename) && 0 !== us.filename.length && 0 !== ns) return `Error\n    at ${us.filename}:${ns}:${cs}`
        }
      };
    const uc = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var nc = class {
      match(ss) {
        return "string" == typeof ss
      }
      coerce(ss, ws) {
        var Gs;
        const [us, ns] = this.getInfos(ss);
        return {
          type: null != us ? us : "Error",
          value: null != ns ? ns : ss,
          stack: null === (Gs = ws.syntheticException) || void 0 === Gs ? void 0 : Gs.stack,
          synthetic: !0
        }
      }
      getInfos(ss) {
        let ws = "Error",
          Gs = ss;
        const us = ss.match(uc);
        return us && (ws = us[1], Gs = us[2]), [ws, Gs]
      }
    };
    const cc = ["fatal", "error", "warning", "log", "info", "debug"];

    function Ec(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const Gs = Object.keys(ss);
      if (Gs.sort(), !Gs.length) return "[object has no keys]";
      for (let us = Gs.length; us > 0; us--) {
        const ss = Gs.slice(0, us).join(", ");
        if (ws >= ss.length) return us === Gs.length ? ss : ss.length > ws ? `${ss.slice(0,ws)}...` : ss
      }
      return ""
    }
    var Jc = class {
        match(ss) {
          return "object" == typeof ss && null !== ss
        }
        coerce(ss, ws) {
          var Gs, us;
          const ns = this.getErrorPropertyFromObject(ss);
          return ns ? ws.apply(ns) : {
            type: this.getType(ss),
            value: this.getValue(ss),
            stack: null !== (Gs = this.getStack(ss)) && void 0 !== Gs ? Gs : null === (us = ws.syntheticException) || void 0 === us ? void 0 : us.stack,
            level: this.isSeverityLevel(ss.level) ? ss.level : "error",
            synthetic: !0
          }
        }
        getType(ss) {
          if (WG(ss)) return ss.constructor.name;
          const ws = "name" in ss ? ss.name : void 0;
          return FG(ws) && !zG(ws) ? ws : "Error"
        }
        getValue(ss) {
          if ("name" in ss && "string" == typeof ss.name) {
            let ws = `'${ss.name}' captured as exception`;
            return "message" in ss && "string" == typeof ss.message && (ws += ` with message: '${ss.message}'`), ws
          }
          if ("message" in ss && "string" == typeof ss.message) return ss.message;
          const ws = this.getObjectClassName(ss);
          return `${ws&&"Object"!==ws?`'${ws}'`:"Object"} captured as exception with keys: ${Ec(ss)}`
        }
        isSeverityLevel(ss) {
          return FG(ss) && !zG(ss) && cc.indexOf(ss) >= 0
        }
        getStack(ss) {
          try {
            return FG(ss.stacktrace) && ss.stacktrace.length > 0 ? ss.stacktrace : FG(ss.stack) && ss.stack.length > 0 ? ss.stack : void 0
          } catch (ss) {
            return
          }
        }
        getErrorPropertyFromObject(ss) {
          for (const ws in ss)
            if ({}.hasOwnProperty.call(ss, ws)) {
              const Gs = ss[ws];
              if (RG(Gs)) return Gs
            }
        }
        getObjectClassName(ss) {
          try {
            const ws = Object.getPrototypeOf(ss);
            return ws ? ws.constructor.name : void 0
          } catch (ss) {
            return
          }
        }
      },
      Kc = class {
        match(ss) {
          return WG(ss)
        }
        coerce(ss, ws) {
          var Gs;
          const us = ss.constructor.name;
          return {
            type: us,
            value: `${us} captured as exception with keys: ${Ec(ss)}`,
            stack: null === (Gs = ws.syntheticException) || void 0 === Gs ? void 0 : Gs.stack,
            synthetic: !0
          }
        }
      },
      jc = class {
        match(ss) {
          return SG(ss)
        }
        coerce(ss, ws) {
          var Gs;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(ss)}`,
            stack: null === (Gs = ws.syntheticException) || void 0 === Gs ? void 0 : Gs.stack,
            synthetic: !0
          }
        }
      },
      bc = class {
        match(ss) {
          return tG(ss, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(ss)
        }
        isCustomEventWrappingRejection(ss) {
          if (!WG(ss)) return !1;
          try {
            const ws = ss.detail;
            return null != ws && "object" == typeof ws && "reason" in ws
          } catch (ss) {
            return !1
          }
        }
        coerce(ss, ws) {
          var Gs;
          const us = this.getUnhandledRejectionReason(ss);
          return SG(us) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(us)}`,
            stack: null === (Gs = ws.syntheticException) || void 0 === Gs ? void 0 : Gs.stack,
            synthetic: !0
          } : ws.apply(us)
        }
        getUnhandledRejectionReason(ss) {
          try {
            if ("reason" in ss) return ss.reason;
            if ("detail" in ss && null != ss.detail && "object" == typeof ss.detail && "reason" in ss.detail) return ss.detail.reason
          } catch (ss) {}
          return ss
        }
      };
    const oc = "$message",
      Zc = "$timestamp",
      Uc = new Set([oc, Zc]),
      Pc = {
        enabled: !0,
        max_bytes: 32768
      };

    function xc(ss) {
      var ws;
      return ss ? {
        enabled: null !== (ws = ss.enabled) && void 0 !== ws ? ws : Pc.enabled,
        max_bytes: kc(ss.max_bytes, Pc.max_bytes)
      } : gn({}, Pc)
    }
    var qc = class {
      constructor(ss) {
        this._entries = [], this._totalBytes = 0, this._config = xc(ss)
      }
      setConfig(ss) {
        this._config = xc(ss), this._trimToMaxBytes()
      }
      add(ss) {
        const ws = function(ss) {
          let ws;
          try {
            ws = QG(ss)
          } catch (ss) {
            return
          }
          try {
            const ss = JSON.parse(ws);
            if (!rG(ss)) return;
            const Gs = ss,
              us = Gs[oc],
              ns = Gs[Zc];
            if (!FG(us) || 0 === us.trim().length) return;
            if (!FG(ns) && !eG(ns)) return;
            return {
              step: Gs,
              json: ws
            }
          } catch (ss) {
            return
          }
        }(ss);
        if (!ws) return;
        const Gs = function(ss) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(ss).length;
          const ws = encodeURIComponent(ss);
          let Gs = 0;
          for (let us = 0; ws.length > us; us++) "%" === ws[us] ? (Gs += 1, us += 2) : Gs += 1;
          return Gs
        }(ws.json);
        Gs > this._config.max_bytes || (this._entries.push({
          step: ws.step,
          bytes: Gs
        }), this._totalBytes += Gs, this._trimToMaxBytes())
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

    function kc(ss, ws) {
      if (!eG(ss) || 1 / 0 === ss || -1 / 0 === ss) return ws;
      const Gs = Math.floor(ss);
      return 0 > Gs ? ws : Gs
    }
    const Qc = ss => {
      if ("string" != typeof ss) return ss;
      try {
        return JSON.parse(ss)
      } catch (ns) {
        return ss
      }
    };

    function Mc(ss) {
      return "string" == typeof ss || ss
    }

    function lc(ss) {
      return "string" == typeof ss ? ss : void 0
    }
    const Cc = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      mc = "NativeGzipValidationError",
      gc = ss => ss.length >= 2 && 31 === ss[0] && 139 === ss[1],
      rc = (ss, ws) => ss === ZG.GZipJS || ws === ZG.GZipJS || "gzip" === ws,
      Dc = ss => !(!ss || "object" != typeof ss) && "NotReadableError" === ("name" in ss ? String(ss.name) : "");
    let yc;
    const Fc = ss => {
        throw Un(mc, `Native gzip produced invalid output: ${ss}`)
      },
      zc = (Oc = aG((function*(ss, ws) {
        18 > ss.size && Fc("too-short");
        const Gs = new Uint8Array(yield ss.slice(0, 10).arrayBuffer());
        gc(Gs) && 8 === Gs[2] || Fc("invalid-header");
        const us = new DataView(yield ss.slice(ss.size - 8).arrayBuffer());
        us.getUint32(0, !0) !== (ss => {
          const ws = (() => {
            if (yc) return yc;
            yc = [];
            for (let ss = 0; 256 > ss; ss++) {
              let ws = ss;
              for (let ss = 0; 8 > ss; ss++) ws = 1 & ws ? 3988292384 ^ ws >>> 1 : ws >>> 1;
              yc[ss] = ws >>> 0
            }
            return yc
          })();
          let Gs = 4294967295;
          for (let us = 0; ss.length > us; us++) Gs = ws[255 & (Gs ^ ss[us])] ^ Gs >>> 8;
          return (4294967295 ^ Gs) >>> 0
        })(ws) && Fc("invalid-crc");
        const ns = ws.length >>> 0;
        us.getUint32(4, !0) !== ns && Fc("invalid-size")
      })), function(ss, ws) {
        return Oc.apply(this, arguments)
      });
    var Oc;

    function Ic() {
      return Ic = aG((function*(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const ws = (new TextEncoder).encode(ss),
            Gs = new globalThis.CompressionStream("gzip"),
            ns = Gs.writable.getWriter(),
            cs = ns.write(ws).then((() => ns.close())).catch((us = aG((function*(ss) {
              try {
                yield ns.abort(ss)
              } catch (ss) {}
              throw ss
            })), function(ss) {
              return us.apply(this, arguments)
            })),
            Es = new Response(Gs.readable).blob(),
            [Ks] = yield Promise.all([Es, cs]);
          return yield zc(Ks, ws), Ks
        } catch (ss) {
          if (null == Gs ? void 0 : Gs.rethrow) throw ss;
          return ws && console.error("Failed to gzip compress data", ss), null
        }
        var us
      })), Ic.apply(this, arguments)
    }

    function ec(ss, ws) {
      if (null == ss) return {};
      var Gs, us, ns = function(ss, ws) {
        if (null == ss) return {};
        var Gs = {};
        for (var us in ss)
          if ({}.hasOwnProperty.call(ss, us)) {
            if (ws.includes(us)) continue;
            Gs[us] = ss[us]
          } return Gs
      }(ss, ws);
      if (Object.getOwnPropertySymbols) {
        var cs = Object.getOwnPropertySymbols(ss);
        for (us = 0; cs.length > us; us++) ws.includes(Gs = cs[us]) || {}.propertyIsEnumerable.call(ss, Gs) && (ns[Gs] = ss[Gs])
      }
      return ns
    }
    const Bc = "[redacted]",
      Hc = /^[A-Za-z0-9+/\n\r]+=*$/,
      Tc = /^[A-Za-z0-9_-]+={0,2}$/,
      hc = /[-_]/,
      Sc = /^data:[^,\s]*;base64,/i,
      tc = /^[A-Za-z0-9+/_-]+={0,2}$/,
      Rc = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      Wc = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      Vc = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      Lc = /[\s<>"]/,
      pc = new RegExp(Vc.source, "i"),
      vc = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      Yc = new RegExp(`^${vc.source}`, "i"),
      ac = new RegExp(vc.source, "gi"),
      fc = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      Nc = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      Xc = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      Ac = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      dc = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      ic = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      sE = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      wE = /\b\d(?:[ ./-]?\d){12,}\b/g,
      GE = /\d+/g,
      uE = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      nE = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function cE(ss) {
      return function(ss) {
        return Wc.test(ss)
      }(ss) || fc.test(ss) || Nc.test(ss)
    }

    function EE(ss) {
      return ss.split("&", 129).length > 128
    }

    function JE(ss, ws, Gs) {
      return cE(ss) || ws.includes(";") && function(ss) {
        return ss.split(";").some((ss => cE(ss.split("=", 1)[0])))
      }(ws) ? Bc : pc.test(ws) ? Gs ? UE(ws, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : Bc : ws
    }

    function KE(ss, ws) {
      const Gs = new URLSearchParams;
      let us = !1,
        ns = !1;
      for (const [cs, Es] of new URLSearchParams(ss)) {
        const ss = PE(cs),
          Ks = PE(Es);
        us || (us = ss !== cs || Ks !== Es);
        const bs = JE(ss, Ks, ws);
        us || (us = bs !== Ks), ns = cE(ss) || bs !== Ks, Gs.append(ss, bs)
      }
      return {
        changed: us,
        lastFieldSensitive: ns,
        serialized: Gs.toString()
      }
    }

    function jE(ss, ws) {
      if (!ss.includes("=")) return {
        value: bE(ss, ws),
        lastFieldSensitive: !1
      };
      const Gs = KE(ss, ws);
      return {
        value: Gs.changed ? Gs.serialized : ss,
        lastFieldSensitive: Gs.lastFieldSensitive
      }
    }

    function bE(ss, ws) {
      return ws ? UE(ss, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : pc.test(ss) ? Bc : ss
    }

    function oE(ss, ws, Gs) {
      return "#" === ss ? !ws.fragment && (ws.fragment = !0) : "?" === ss && (ws.fragment ? "=" !== Gs && !ws.fragmentQuery && (ws.fragmentQuery = !0) : !ws.query && (ws.query = !0))
    }

    function ZE(ss, ws) {
      var Gs;
      if (ss.length > 8192 && Yc.test(ss)) return Bc;
      const {
        address: us,
        suffix: ns
      } = ws.stripPunctuation ? function(ss) {
        let ws = ss.length;
        for (; ws > 0 && ".,;:!?)]}'".includes(ss[ws - 1]);) ws--;
        return {
          address: ss.slice(0, ws),
          suffix: ss.slice(ws)
        }
      }(ss) : {
        address: ss,
        suffix: ""
      };
      let cs;
      try {
        cs = new URL(us)
      } catch (ss) {
        return Bc + ns
      }
      const Es = cs.search.slice(1),
        Ks = "" !== cs.hash,
        bs = function(ss) {
          const ws = ss.slice(1),
            Gs = ws.indexOf("?");
          return 0 > Gs ? {
            head: ws,
            tail: null
          } : {
            head: ws.slice(0, Gs),
            tail: ws.slice(Gs + 1)
          }
        }(cs.hash);
      if (EE(Es) || EE(bs.head) || EE(null !== (Gs = bs.tail) && void 0 !== Gs ? Gs : "")) return Bc + ns;
      let os = !1;
      (cs.username || cs.password) && (cs.username = Bc, cs.password = "", os = !0);
      const Zs = KE(Es, ws.allowNestedUrls);
      Zs.changed && (cs.search = Zs.serialized, os = !0);
      const Us = jE(bs.head, ws.allowNestedUrls),
        Ps = null === bs.tail ? null : (xs = bs.tail, Us.lastFieldSensitive ? {
          value: "" === xs ? "" : Bc,
          lastFieldSensitive: !0
        } : jE(xs, ws.allowNestedUrls));
      var xs;
      const qs = null === Ps ? Us.value : `${Us.value}?${Ps.value}`;
      qs !== cs.hash.slice(1) && (cs.hash = qs, os = !0);
      const ks = Ks ? null != Ps ? Ps : Us : Zs;
      return (os ? PE(cs.toString()) : us) + (ks.lastFieldSensitive ? "" : ns)
    }

    function UE(ss, ws) {
      return ss.replace(Vc, (Gs => function(ss, ws) {
        const Gs = function(ss) {
          if (!ss.includes("://")) return [];
          const ws = [...ss.matchAll(ac)].map((ss => ss.index)),
            Gs = [],
            us = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let ns = 0,
            cs = !1,
            Es = "";
          for (let Ks = 0; ss.length > Ks && ws.length > ns; Ks++) {
            ws[ns] === Ks && (Ks > 0 && "=" !== Es && Gs.push(Ks), ns++);
            const bs = ss[Ks];
            oE(bs, us, Es) ? (Es = bs, cs = !0) : cs && "=&".includes(bs) && (Es = bs)
          }
          return Gs
        }(ss);
        if (0 === Gs.length) return ZE(ss, ws);
        let us = "",
          ns = 0;
        for (const cs of Gs) us += ZE(ss.slice(ns, cs), gn(gn({}, ws), {}, {
          stripPunctuation: !1
        })), ns = cs;
        return us + ZE(ss.slice(ns), ws)
      }(Gs, gn(gn({}, ws), {}, {
        stripPunctuation: ws.stripPunctuation && Gs.length !== ss.length
      }))))
    }

    function PE(ss) {
      return ss.replace(Rc, Bc)
    }

    function xE(ss) {
      let ws = 0,
        Gs = !1;
      for (let us = ss.length - 1; us >= 0; us--) {
        let ns = ss.charCodeAt(us) - 48;
        if (0 > ns || ns > 9) return !1;
        Gs && (ns *= 2, ns > 9 && (ns -= 9)), ws += ns, Gs = !Gs
      }
      return ws % 10 == 0
    }

    function qE(ss) {
      const ws = [];
      for (let cs = GE.exec(ss); null !== cs; cs = GE.exec(ss)) ws.push({
        digits: cs[0],
        start: cs.index,
        end: cs.index + cs[0].length
      });
      let Gs = "",
        us = 0,
        ns = 0;
      for (; ws.length > ns;) {
        let cs = "",
          Es = -1;
        for (let ss = ns; ws.length > ss && (cs += ws[ss].digits, 19 >= cs.length); ss++) cs.length >= 13 && xE(cs) && (Es = ss);
        0 > Es ? ns++ : (Gs += ss.slice(us, ws[ns].start) + Bc, us = ws[Es].end, ns = Es + 1)
      }
      return Gs + ss.slice(us)
    }
    const kE = {}.propertyIsEnumerable;

    function QE(ss, ws) {
      try {
        return CE(ss, ws, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (ss) {
        return []
      }
    }

    function ME(ss, ws, Gs, us) {
      if (0 >= Gs.remainingNodes) return {
        stringValue: nn
      };
      if (Gs.remainingNodes--, HG(ss)) return {
        boolValue: ss
      };
      if ("bigint" == typeof ss) return function(ss, ws) {
        const Gs = ss.toString(),
          us = BigInt("9223372036854775808");
        return ss >= us || -us > ss ? (null == ws || ws.debug(`Attribute ${Gs} is outside the int64 range; encoding it as a string`), {
          stringValue: Gs
        }) : {
          intValue: Gs
        }
      }(ss, ws);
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
          const Gs = BigInt(ss).toString();
          return ss >= 0x8000000000000000 || -0x8000000000000000 > ss ? (null == ws || ws.debug(`Attribute ${Gs} is outside the int64 range; encoding it as a string`), {
            stringValue: Gs
          }) : {
            intValue: Gs
          }
        }
        return {
          doubleValue: ss
        }
      }
      if ("string" == typeof ss) return {
        stringValue: En(ss)
      };
      if ("function" == typeof ss) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof ss) return {
        stringValue: String(ss)
      };
      if ("object" == typeof ss && null !== ss) {
        if (Gs.ancestors.has(ss)) return {
          stringValue: "[Circular]"
        };
        if (us >= 20) return {
          stringValue: nn
        };
        if (ss instanceof Date) {
          const ws = ss.getTime(),
            Gs = Number.isFinite(ws) ? ss.toISOString() : String(ss);
          return {
            stringValue: "string" == typeof Gs ? En(Gs) : String(Gs)
          }
        }
        Gs.ancestors.add(ss);
        try {
          try {
            const ns = ss.toJSON;
            if ("function" == typeof ns) return ME(ns.call(ss), ws, Gs, us + 1)
          } catch (ss) {}
          return mG(ss) ? {
            arrayValue: {
              values: lE(ss, ws, Gs, us + 1)
            }
          } : {
            kvlistValue: {
              values: CE(ss, ws, Gs, us + 1)
            }
          }
        } finally {
          Gs.ancestors.delete(ss)
        }
      }
      return {
        stringValue: En(String(ss))
      }
    }

    function lE(ss, ws, Gs, us) {
      const ns = [],
        cs = Math.min(ss.length, 1e3);
      let Es = 0;
      for (; cs > Es && Gs.remainingNodes > 0; Es++) try {
        const cs = Es in ss ? ss[Es] : void 0;
        if (IG(cs)) continue;
        ns.push(ME(cs, ws, Gs, us))
      } catch (ss) {
        ns.push({
          stringValue: cn
        })
      }
      return ss.length > Es && ns.push({
        stringValue: nn
      }), ns
    }

    function CE(ss, ws, Gs, us) {
      const ns = [];
      for (const cs in ss)
        if (kE.call(ss, cs)) {
          if (!cs) {
            null == ws || ws.debug("Dropping an attribute with an empty key");
            continue
          }
          if (ns.length >= 1e3 || 0 >= Gs.remainingNodes) {
            null == ws || ws.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const Es = ss[cs];
            if (OG(Es) || yG(Es)) continue;
            ns.push({
              key: En(cs),
              value: ME(Es, ws, Gs, us)
            })
          } catch (ss) {
            ns.push({
              key: En(cs),
              value: {
                stringValue: cn
              }
            })
          }
        } return ns
    }

    function mE(ss, ws, Gs) {
      return gn(gn(gn(gn({}, Jn({}, ss.resourceAttributes)), {}, {
        "service.name": ss.serviceName || "unknown_service"
      }, ss.environment && {
        "deployment.environment": ss.environment
      }), ss.serviceVersion && {
        "service.version": ss.serviceVersion
      }), {}, {
        "telemetry.sdk.name": ws,
        "telemetry.sdk.version": Gs
      })
    }
    const gE = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function rE(ss, ws) {
      const Gs = Jn({}, ss),
        us = {};
      for (const ns of gE)({}).hasOwnProperty.call(Gs, ns) && (us[ns] = Gs[ns], delete Gs[ns]);
      return [...QE(Gs, ws), ...QE(us, ws)]
    }
    const DE = {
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
      yE = {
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
      FE = yE.info;

    function zE(ss) {
      try {
        return En(String(ss))
      } catch (ss) {
        return cn
      }
    }

    function OE(ss, ws, Gs, us) {
      const ns = ss.level || "info",
        {
          text: cs,
          number: Es
        } = yE[ns] || FE,
        Ks = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(ss) + "000000"
        }(eG(us) ? us : void 0),
        bs = {};
      ws.distinctId && (bs.posthogDistinctId = ws.distinctId), ws.sessionId && (bs.sessionId = ws.sessionId), ws.windowId && (bs["window.id"] = ws.windowId), IG(ws.sessionStartTimestamp) || (bs.sessionStartTimestamp = String(ws.sessionStartTimestamp)), IG(ws.lastActivityTimestamp) || (bs.lastActivityTimestamp = String(ws.lastActivityTimestamp)), ws.currentUrl && (bs["url.full"] = ws.currentUrl), ws.screenName && (bs["screen.name"] = ws.screenName), ws.appState && (bs["app.state"] = ws.appState), ws.activeFeatureFlags && ws.activeFeatureFlags.length > 0 && (bs.feature_flags = ws.activeFeatureFlags);
      const os = gn({}, bs),
        Zs = ss.attributes;
      if (Zs) {
        let ss = [];
        try {
          ss = Object.keys(Zs)
        } catch (ws) {
          ss = []
        }
        for (const Gs of ss) {
          let ss;
          try {
            ss = Zs[Gs]
          } catch (ws) {
            ss = cn
          }
          Object.defineProperty(os, Gs, {
            value: ss,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const Us = {
        timeUnixNano: Ks,
        observedTimeUnixNano: Ks,
        severityNumber: Es,
        severityText: cs,
        body: {
          stringValue: zE(ss.body)
        },
        attributes: QE(os, Gs)
      };
      return ss.trace_id && (Us.traceId = ss.trace_id), ss.span_id && (Us.spanId = ss.span_id), yG(ss.trace_flags) || (Us.flags = ss.trace_flags), Us
    }

    function IE(ss, ws, Gs) {
      return mE(ss, ws, Gs)
    }

    function eE(ss, ws, Gs, us) {
      return {
        resourceLogs: [{
          resource: {
            attributes: rE(ws)
          },
          scopeLogs: [{
            scope: {
              name: Gs,
              version: us
            },
            logRecords: ss
          }]
        }]
      }
    }
    var BE = class {
      constructor(ss) {
        this._onFire = ss, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(ss) {
        this.clear(), this._firesAt = Date.now() + ss, this._timer = qn((() => {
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

    function HE() {
      return .75 + .5 * Math.random()
    }

    function TE(ss, ws, Gs, us) {
      const ns = Math.min(Math.max(0, ws - 1), 6),
        cs = ss * Math.pow(2, ns);
      return Math.round((void 0 === us ? cs : Math.min(cs, Math.max(us, ss))) * Gs)
    }
    var hE = class {
      constructor(ss, ws, Gs, us, ns) {
        let cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          Es = arguments.length > 6 ? arguments[6] : void 0;
        var Ks;
        this._instance = ss, this._config = ws, this._logger = Gs, this._getContext = us, this._onReady = ns, this._waitForStoragePersist = cs, this._scopeName = Es, this._flushTimer = new BE((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new jn, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = ws.maxBufferSize, this._maxQueueSize = Math.max(null !== (Ks = ws.maxQueueSize) && void 0 !== Ks ? Ks : ws.maxBufferSize, ws.maxBufferSize), this._flushIntervalMs = ws.flushIntervalMs, this._maxBatchRecordsPerPost = ws.maxBatchRecordsPerPost, this._rateCapWindowMs = ws.rateCapWindowMs, this._maxLogsPerInterval = ws.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(oG.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(ss, ws) {
        var Gs;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == ss ? void 0 : ss.body)) return;
        const us = this._runBeforeSend(ss);
        if (null === us) return;
        if (!us.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const ns = {
          record: OE(us, null !== (Gs = null == ws ? void 0 : ws.context) && void 0 !== Gs ? Gs : this._getContext(), this._logger, null == ws ? void 0 : ws.occurredAtMs)
        };
        this._onReady((() => this._enqueue(ns)))
      }
      _runBeforeSend(ss) {
        const ws = this._config.beforeSend;
        if (!ws) return ss;
        const Gs = mG(ws) ? ws : [ws];
        let us = ss;
        for (const ns of Gs) try {
          const ss = ns(us);
          if (!ss) return this._logger.info("Log was rejected in beforeSend function"), null;
          us = ss
        } catch (ss) {
          return this._logger.error("Error in beforeSend function for log:", ss), null
        }
        return us
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const ss = Date.now(),
          ws = ss - this._intervalWindowStart;
        return this._rateCapWindowMs > ws && ws >= 0 || (this._intervalWindowStart = ss, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var ss = this;
        return aG((function*() {
          if (!ss._instance.isDisabled) return ss._flushPromise || (ss._flushPromise = ss._flushInner().finally((() => {
            ss._flushPromise = null
          }))), ss._flushPromise
        }))()
      }
      _flushInner() {
        var ss = this;
        return aG((function*() {
          var ws;
          ss._flushTimer.clear();
          let Gs = null !== (ws = ss._instance.getPersistedProperty(oG.LogsQueue)) && void 0 !== ws ? ws : [];
          if (0 === Gs.length) return;
          const us = Gs.length;
          let ns = 0;
          for (; Gs.length > 0 && us > ns;) {
            var cs, Es;
            const ws = ss._queueGeneration;
            ss._evictedSinceAdvance = 0;
            const us = Math.min(Gs.length, ss._maxBatchRecordsPerPost),
              Ks = Gs.slice(0, us),
              bs = eE(Ks.map((ss => ss.record)), ss._buildResourceAttributes(), null !== (cs = ss._scopeName) && void 0 !== cs ? cs : ss._instance.getLibraryId(), ss._instance.getLibraryVersion()),
              os = yield ss._instance._sendLogsBatch(bs);
            if (ss._queueGeneration !== ws) return;
            if ("too-large" === os.kind && Ks.length > 1) ss._maxBatchRecordsPerPost = Math.max(1, Math.floor(Ks.length / 2)), ss._logger.warn(`Logs batch of size ${Ks.length} was too large for the ingestion endpoint, reducing batch size to ${ss._maxBatchRecordsPerPost}`);
            else {
              if (ss._retryAfter.record(os), ss._flushTimer.pending && ss._flushTimer.arm(Math.max(ss._flushIntervalMs, ss._retryAfter.remainingMs())), "retry-later" === os.kind) throw os.error;
              if ("too-large" === os.kind ? ss._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === os.kind && ss._config.maxBatchRecordsPerPost > ss._maxBatchRecordsPerPost && (ss._maxBatchRecordsPerPost = Math.min(ss._config.maxBatchRecordsPerPost, ss._maxBatchRecordsPerPost + 1)), yield ss._persistQueueAdvance(Ks.length), Gs = null !== (Es = ss._instance.getPersistedProperty(oG.LogsQueue)) && void 0 !== Es ? Es : [], ns += Ks.length, "fatal" === os.kind) throw os.error
            }
          }
        }))()
      }
      _persistQueueAdvance(ss) {
        var ws = this;
        return aG((function*() {
          var Gs;
          const us = Math.max(0, ss - ws._evictedSinceAdvance),
            ns = null !== (Gs = ws._instance.getPersistedProperty(oG.LogsQueue)) && void 0 !== Gs ? Gs : [];
          ws._instance.setPersistedProperty(oG.LogsQueue, ns.slice(us)), yield ws._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return IE(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(ss) {
        var ws;
        if (this._instance.optedOut) return;
        const Gs = null !== (ws = this._instance.getPersistedProperty(oG.LogsQueue)) && void 0 !== ws ? ws : [];
        this._maxQueueSize > Gs.length || (Gs.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), Gs.push(ss), this._instance.setPersistedProperty(oG.LogsQueue, Gs), this._maxBufferSize > Gs.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(TE(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const ss = this._instance.getPersistedProperty(oG.LogsQueue);
        return !!ss && ss.length > 0
      }
      shutdown(ss) {
        var ws = this;
        return aG((function*() {
          ws._flushTimer.clear();
          const Gs = ws.flush().catch((() => {}));
          void 0 !== ss ? yield kn(Gs, ss): yield Gs
        }))()
      }
      flushWithTimeout(ss) {
        var ws = this;
        return aG((function*() {
          const Gs = ws.flush();
          yield kn(Gs, ss, (() => {
            Gs.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (ss => {
          this._consecutiveFlushFailures++, this._flushJitter = HE(), this._logger.error("PostHog logs flush failed:", ss)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const SE = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function tE(ss) {
      return String(ss) + "000000"
    }

    function RE(ss, ws, Gs, us) {
      let ns = "";
      return us && (ns = Object.keys(us).sort().map((ss => `${JSON.stringify(ss)}:${JSON.stringify(us[ss])}`)).join(",")), `${ss}\0${ws}\0${null!=Gs?Gs:""}\0${ns}`
    }
    var WE = class {
      constructor(ss, ws, Gs) {
        this._instance = ss, this._config = ws, this._logger = Gs, this._series = new Map, this._flushTimer = new BE((() => this.flush().catch((ss => {
          this._logger.error("Metrics flush failed:", ss)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new jn, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: ss,
          type: "count",
          value: ws,
          unit: null == Gs ? void 0 : Gs.unit,
          attributes: null == Gs ? void 0 : Gs.attributes
        })
      }
      gauge(ss, ws, Gs) {
        this._capture({
          name: ss,
          type: "gauge",
          value: ws,
          unit: null == Gs ? void 0 : Gs.unit,
          attributes: null == Gs ? void 0 : Gs.attributes
        })
      }
      histogram(ss, ws, Gs) {
        this._capture({
          name: ss,
          type: "histogram",
          value: ws,
          unit: null == Gs ? void 0 : Gs.unit,
          attributes: null == Gs ? void 0 : Gs.attributes
        })
      }
      flush() {
        var ss = this;
        const ws = this._flushPromise,
          Gs = function() {
            var Gs = aG((function*() {
              ws && (yield ws.catch((() => {}))), yield ss._doFlush()
            }));
            return function() {
              return Gs.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === Gs && (this._flushPromise = null)
          }));
        return this._flushPromise = Gs, Gs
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
        const ws = this._runBeforeSend(ss);
        if (null === ws) return;
        if (!ws.name || "string" != typeof ws.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof ws.value || !Number.isFinite(ws.value)) return void this._logger.warn(`Dropping metric '${ws.name}': value must be a finite number`);
        if ("count" === ws.type && 0 > ws.value) return void this._logger.warn(`Dropping count '${ws.name}': counters are monotonic, value must be >= 0`);
        let Gs, us;
        try {
          Gs = ws.attributes ? gn({}, ws.attributes) : void 0, us = RE(ws.type, ws.name, ws.unit, Gs)
        } catch (ss) {
          return void this._logger.warn(`Dropping metric '${ws.name}': attributes could not be serialized`, ss)
        }
        let ns = this._series.get(us);
        if (!ns) {
          if (!this._admitNewSeries()) return;
          ns = {
            name: ws.name,
            type: ws.type,
            unit: ws.unit,
            attributes: Gs,
            windowStartMs: Date.now()
          }, this._series.set(us, ns)
        }
        const cs = this._typeByName.get(ws.name);
        void 0 === cs ? this._typeByName.set(ws.name, ws.type) : cs === ws.type || this._typeCollisionWarned.has(ws.name) || (this._typeCollisionWarned.add(ws.name), this._logger.warn(`Metric name '${ws.name}' is already used as a ${cs}; recording it as a ${ws.type} too will blend both series in charts. Use a distinct name.`)), this._fold(ns, ws.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(ss, ws) {
        switch (ss.type) {
          case "count":
            var Gs;
            ss.total = (null !== (Gs = ss.total) && void 0 !== Gs ? Gs : 0) + ws;
            break;
          case "gauge":
            ss.last = ws;
            break;
          case "histogram": {
            ss.hist || (ss.hist = {
              count: 0,
              sum: 0,
              min: ws,
              max: ws,
              bucketCounts: new Array(SE.length + 1).fill(0)
            });
            const Gs = ss.hist;
            Gs.count += 1, Gs.sum += ws, Gs.min = Math.min(Gs.min, ws), Gs.max = Math.max(Gs.max, ws), Gs.bucketCounts[function(ss, ws) {
              for (let Gs = 0; ws.length > Gs; Gs++)
                if (ws[Gs] >= ss) return Gs;
              return ws.length
            }(ws, SE)] += 1;
            break
          }
        }
      }
      _runBeforeSend(ss) {
        const ws = this._config.beforeSend;
        if (!ws) return ss;
        const Gs = mG(ws) ? ws : [ws];
        let us = ss;
        for (const ns of Gs) try {
          const ss = ns(us);
          if (!ss) return this._logger.info("Metric was rejected in beforeSend function"), null;
          us = ss
        } catch (ss) {
          return this._logger.error("Error in beforeSend function for metric:", ss), null
        }
        return us
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(TE(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var ss = this;
        return aG((function*() {
          if (ss._flushTimer.clear(), 0 === ss._series.size) return;
          const ws = ss._series;
          ss._series = new Map, ss._seriesCapWarned = !1, ss._typeByName = new Map, ss._typeCollisionWarned = new Set;
          const Gs = ss._generation,
            us = yield ss._instance._sendMetricsBatch(ss._buildPayload(ws));
          if (Gs === ss._generation) switch (ss._retryAfter.record(us), "retry-later" === us.kind ? (ss._consecutiveFlushFailures++, ss._flushJitter = HE()) : (ss._consecutiveFlushFailures = 0, ss._flushJitter = 1), ss._flushTimer.pending && ss._flushTimer.arm(ss._nextFlushDelay()), us.kind) {
            case "ok":
              return;
            case "retry-later":
              return ss._mergeWindowBack(ws), void ss._flushTimer.armNoEarlierThan(ss._nextFlushDelay());
            case "too-large":
              return void ss._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void ss._logger.error("Failed to send metrics batch:", us.error)
          }
        }))()
      }
      _buildPayload(ss) {
        return ws = this._buildMetrics(ss), Gs = function(ss, ws, Gs) {
          return mE(ss, ws, Gs)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), us = this._instance.getLibraryId(), ns = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: rE(Gs)
            },
            scopeMetrics: [{
              scope: {
                name: us,
                version: ns
              },
              metrics: ws
            }]
          }]
        };
        var ws, Gs, us, ns
      }
      _buildMetrics(ss) {
        const ws = tE(Date.now()),
          Gs = new Map;
        for (const Es of ss.values()) {
          var us;
          const ss = RE(Es.type, Es.name, Es.unit, void 0);
          let Ks = Gs.get(ss);
          Ks || (Ks = gn({
            name: Es.name
          }, Es.unit && {
            unit: Es.unit
          }), "count" === Es.type ? Ks.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === Es.type ? Ks.gauge = {
            dataPoints: []
          } : Ks.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, Gs.set(ss, Ks));
          const bs = QE(null !== (us = Es.attributes) && void 0 !== us ? us : {}, this._logger),
            os = tE(Es.windowStartMs);
          if ("count" === Es.type) {
            var ns;
            const ss = {
              attributes: bs,
              startTimeUnixNano: os,
              timeUnixNano: ws,
              asDouble: null !== (ns = Es.total) && void 0 !== ns ? ns : 0
            };
            Ks.sum.dataPoints.push(ss)
          } else if ("gauge" === Es.type) {
            var cs;
            const ss = {
              attributes: bs,
              timeUnixNano: ws,
              asDouble: null !== (cs = Es.last) && void 0 !== cs ? cs : 0
            };
            Ks.gauge.dataPoints.push(ss)
          } else Es.hist && Ks.histogram.dataPoints.push({
            attributes: bs,
            startTimeUnixNano: os,
            timeUnixNano: ws,
            count: Es.hist.count,
            sum: Es.hist.sum,
            min: Es.hist.min,
            max: Es.hist.max,
            bucketCounts: Es.hist.bucketCounts,
            explicitBounds: SE
          })
        }
        return Array.from(Gs.values())
      }
      _mergeWindowBack(ss) {
        for (const [us, ns] of ss) {
          const ss = this._series.get(us);
          if (ss) switch (ss.windowStartMs = Math.min(ss.windowStartMs, ns.windowStartMs), ss.type) {
            case "count":
              var ws, Gs;
              ss.total = (null !== (ws = ss.total) && void 0 !== ws ? ws : 0) + (null !== (Gs = ns.total) && void 0 !== Gs ? Gs : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (ns.hist)
                if (ss.hist) {
                  ss.hist.count += ns.hist.count, ss.hist.sum += ns.hist.sum, ss.hist.min = Math.min(ss.hist.min, ns.hist.min), ss.hist.max = Math.max(ss.hist.max, ns.hist.max);
                  for (let ws = 0; ss.hist.bucketCounts.length > ws; ws++) ss.hist.bucketCounts[ws] += ns.hist.bucketCounts[ws]
                } else ss.hist = ns.hist
          } else this._admitNewSeries() && this._series.set(us, ns)
        }
      }
    };
    const VE = function(ss) {
        let {
          debugEnabled: ws
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Gs = {
          _log(Gs) {
            let us;
            try {
              us = typeof window > "u" ? void 0 : window
            } catch (ss) {
              return
            }
            for (var cs = arguments.length, Es = new Array(cs > 1 ? cs - 1 : 0), Ks = 1; Ks < cs; Ks++) Es[Ks - 1] = arguments[Ks];
            us && (ns.DEBUG || us.POSTHOG_DEBUG || ws) && !yG(us.console) && us.console && ("__rrweb_original__" in us.console[Gs] ? us.console[Gs].__rrweb_original__ : us.console[Gs])(ss, ...Es)
          },
          debug() {
            for (var ss = arguments.length, ws = new Array(ss), us = 0; us < ss; us++) ws[us] = arguments[us];
            Gs._log("debug", ...ws)
          },
          info() {
            for (var ss = arguments.length, ws = new Array(ss), us = 0; us < ss; us++) ws[us] = arguments[us];
            Gs._log("log", ...ws)
          },
          warn() {
            for (var ss = arguments.length, ws = new Array(ss), us = 0; us < ss; us++) ws[us] = arguments[us];
            Gs._log("warn", ...ws)
          },
          error() {
            for (var ss = arguments.length, ws = new Array(ss), us = 0; us < ss; us++) ws[us] = arguments[us];
            Gs._log("error", ...ws)
          },
          critical() {
            for (var ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
            console.error(ss, ...Gs)
          },
          uninitializedWarning(ss) {
            Gs.error(`You must initialize PostHog before calling ${ss}`)
          },
          createLogger: (ws, Gs) => VE(`${ss} ${ws}`, Gs)
        };
        return Gs
      },
      LE = VE("[PostHog.js]"),
      pE = LE.createLogger;

    function vE(ss, ws) {
      mG(ss) && ss.forEach(ws)
    }

    function YE(ss, ws) {
      if (!IG(ss))
        if (mG(ss)) ss.forEach(ws);
        else if ((ss => ss instanceof FormData)(ss)) ss.forEach(((ss, Gs) => ws(ss, Gs)));
      else
        for (const Gs in ss) lG.call(ss, Gs) && ws(ss[Gs], Gs)
    }
    const aE = function(ss) {
      for (var ws = arguments.length, Gs = new Array(ws > 1 ? ws - 1 : 0), us = 1; us < ws; us++) Gs[us - 1] = arguments[us];
      for (const ns of Gs)
        for (const ws in ns) void 0 !== ns[ws] && (ss[ws] = ns[ws]);
      return ss
    };

    function fE(ss) {
      const ws = Object.keys(ss);
      let Gs = ws.length;
      const us = new Array(Gs);
      for (; Gs--;) us[Gs] = [ws[Gs], ss[ws[Gs]]];
      return us
    }
    const NE = function(ss) {
        return function() {
          try {
            for (var ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
            return ss.apply(this, Gs)
          } catch (ss) {
            LE.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), LE.critical(ss)
          }
        }
      },
      XE = function(ss) {
        const ws = {};
        return YE(ss, (function(ss, Gs) {
          (FG(ss) && ss.length > 0 || eG(ss)) && (ws[Gs] = ss)
        })), ws
      };

    function AE(ss) {
      const ws = gn({}, ss);
      for (const Gs of ["name", "message", "stack", "cause", "errors"]) try {
        Gs in ss && (ws[Gs] = ss[Gs])
      } catch (ss) {}
      return ws
    }
    const dE = ["herokuapp.com", "vercel.app", "netlify.app"];

    function iE(ss) {
      const ws = null == ss ? void 0 : ss.hostname;
      if (!FG(ws)) return !1;
      const Gs = ws.split(".").slice(-2).join(".");
      for (const us of dE)
        if (Gs === us) return !1;
      return !0
    }

    function sJ(ss, ws, Gs, us) {
      const {
        capture: ns = !1,
        passive: cs = !0
      } = null != us ? us : {};
      null == ss || ss.addEventListener(ws, Gs, {
        capture: ns,
        passive: cs
      })
    }

    function wJ(ss) {
      return "ph_toolbar_internal" === ss.name
    }
    const GJ = ss => {
      if (GG) {
        try {
          const ws = ss + "=",
            Gs = GG.cookie.split(";").filter((ss => ss.length));
          for (let ss = 0; Gs.length > ss; ss++) {
            let us = Gs[ss];
            for (;
              " " == us.charAt(0);) us = us.substring(1, us.length);
            if (0 === us.indexOf(ws)) return decodeURIComponent(us.substring(ws.length, us.length))
          }
        } catch (ss) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(ss) {
      return 0 > ss ? Math.ceil(ss) : Math.floor(ss)
    }), Number.isInteger || (Number.isInteger = function(ss) {
      return eG(ss) && isFinite(ss) && Math.floor(ss) === ss
    });
    var uJ = class ss {
        constructor(ss) {
          if (this.bytes = ss, 16 !== ss.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(ws, Gs, us, ns) {
          if (!Number.isInteger(ws) || !Number.isInteger(Gs) || !Number.isInteger(us) || !Number.isInteger(ns) || 0 > ws || 0 > Gs || 0 > us || 0 > ns || ws > 0xffffffffffff || Gs > 4095 || us > 1073741823 || ns > 4294967295) throw new RangeError("invalid field value");
          const cs = new Uint8Array(16);
          return cs[0] = ws / Math.pow(2, 40), cs[1] = ws / Math.pow(2, 32), cs[2] = ws / Math.pow(2, 24), cs[3] = ws / Math.pow(2, 16), cs[4] = ws / 256, cs[5] = ws, cs[6] = 112 | Gs >>> 8, cs[7] = Gs, cs[8] = 128 | us >>> 24, cs[9] = us >>> 16, cs[10] = us >>> 8, cs[11] = us, cs[12] = ns >>> 24, cs[13] = ns >>> 16, cs[14] = ns >>> 8, cs[15] = ns, new ss(cs)
        }
        toString() {
          let ss = "";
          for (let ws = 0; this.bytes.length > ws; ws++) ss = ss + (this.bytes[ws] >>> 4).toString(16) + (15 & this.bytes[ws]).toString(16), 3 !== ws && 5 !== ws && 7 !== ws && 9 !== ws || (ss += "-");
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
          for (let ws = 0; 16 > ws; ws++) {
            const Gs = this.bytes[ws] - ss.bytes[ws];
            if (0 !== Gs) return Math.sign(Gs)
          }
          return 0
        }
      },
      nJ = class {
        generate() {
          const ss = this.generateOrAbort();
          if (!yG(ss)) return ss;
          {
            this._timestamp = 0;
            const ss = this.generateOrAbort();
            if (yG(ss)) throw new Error("Could not generate UUID after timestamp reset");
            return ss
          }
        }
        generateOrAbort() {
          const ss = (() => {
            const ss = Date.now();
            return eG(ss) && isFinite(ss) ? Math.min(Math.max(Math.floor(ss), 0), 0xffffffffffff) : 0
          })();
          if (ss > this._timestamp) this._timestamp = ss, this._resetCounter();
          else {
            if (this._timestamp >= ss + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return uJ.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new EJ
        }
      };
    let cJ = ss => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let ws = 0; ss.length > ws; ws++) ss[ws] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return ss
    };
    iw && !yG(iw.crypto) && crypto.getRandomValues && (cJ = ss => crypto.getRandomValues(ss));
    var EJ = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (cJ(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let JJ;
    const KJ = () => jJ().toString(),
      jJ = () => (JJ || (JJ = new nJ)).generate();
    let bJ = "";
    const oJ = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let ZJ = null;
    const UJ = {
      _is_supported() {
        if (!OG(ZJ)) return ZJ;
        if (ZJ = !1, GG) try {
          const ss = `__ph_cookie_support_${KJ()}`;
          UJ._set(ss, "xyz"), ZJ = '"xyz"' === GJ(ss), UJ._remove(ss)
        } catch (us) {
          ZJ = !1
        }
        return ZJ
      },
      _error(ss) {
        LE.error("cookieStore error: " + ss)
      },
      _get: GJ,
      _parse(ss) {
        let ws;
        try {
          ws = JSON.parse(UJ._get(ss)) || {}
        } catch (ss) {}
        return ws
      },
      _set(ss, ws, Gs, us, ns) {
        if (!GG) return !1;
        try {
          let cs = "",
            Es = "";
          const Ks = function(ss, ws) {
            if (ws) {
              let ws = function(ss) {
                let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GG;
                if (bJ) return bJ;
                if (!ws) return "";
                if (["localhost", "127.0.0.1"].includes(ss)) return "";
                const Gs = ss.split(".");
                let us = Math.min(Gs.length, 8);
                const ns = "dmn_chk_" + KJ();
                for (; !bJ && us--;) {
                  const ss = Gs.slice(us).join("."),
                    cs = ns + "=1;domain=." + ss + ";path=/";
                  ws.cookie = cs + ";max-age=3", ws.cookie.includes(ns) && (ws.cookie = cs + ";max-age=0", bJ = ss)
                }
                return bJ
              }(ss);
              if (!ws) {
                const Gs = (ss => {
                  const ws = ss.match(oJ);
                  return ws ? ws[0] : ""
                })(ss);
                Gs !== ws && LE.info("Warning: cookie subdomain discovery mismatch", Gs, ws), ws = Gs
              }
              return ws ? "; domain=." + ws : ""
            }
            return ""
          }(GG.location.hostname, us);
          if (Gs) {
            const ss = new Date;
            ss.setTime(ss.getTime() + 864e5 * Gs), cs = "; expires=" + ss.toUTCString()
          }
          ns && (Es = "; secure");
          const bs = ss + "=" + encodeURIComponent(JSON.stringify(ws)) + cs + "; SameSite=Lax; path=/" + Ks + Es;
          return bs.length > 3686.4 && LE.warn("cookieStore warning: large cookie, len=" + bs.length), GG.cookie = bs, !0
        } catch (ss) {
          return !1
        }
      },
      _remove(ss, ws) {
        if ((null == GG ? void 0 : GG.cookie) && (!ws || !OG(GJ(ss)))) try {
          UJ._set(ss, "", -1, ws)
        } catch (ss) {
          return
        }
      }
    };
    let PJ = null;
    const xJ = {
        _is_supported() {
          if (!OG(PJ)) return PJ;
          let ss = !0;
          if (yG(iw)) ss = !1;
          else try {
            const ws = "__mplssupport__";
            xJ._set(ws, "xyz"), '"xyz"' !== xJ._get(ws) && (ss = !1), xJ._remove(ws)
          } catch (ns) {
            ss = !1
          }
          return ss || LE.error("localStorage unsupported; falling back to cookie store"), PJ = ss, ss
        },
        _error(ss) {
          LE.error("localStorage error: " + ss)
        },
        _get(ss) {
          try {
            return null == iw ? void 0 : iw.localStorage.getItem(ss)
          } catch (ss) {
            xJ._error(ss)
          }
          return null
        },
        _parse(ss) {
          try {
            return JSON.parse(xJ._get(ss)) || {}
          } catch (ss) {}
          return null
        },
        _set(ss, ws) {
          try {
            return null == iw || iw.localStorage.setItem(ss, JSON.stringify(ws)), !0
          } catch (ss) {
            xJ._error(ss)
          }
          return !1
        },
        _remove(ss) {
          try {
            null == iw || iw.localStorage.removeItem(ss)
          } catch (ss) {
            xJ._error(ss)
          }
        }
      },
      qJ = [ks, Ks, xs, bs, ls, Us, Zs, os, Qs],
      kJ = [ys, Ds, sw, ww, Fw, yw, es, Cw],
      QJ = ss => ss + "_cpm",
      MJ = ["__proto__", "constructor", "prototype"],
      lJ = ss => {
        if (!rG(ss)) return {};
        const ws = {};
        return Object.keys(ss).forEach((Gs => {
          -1 === MJ.indexOf(Gs) && (ws[Gs] = ss[Gs])
        })), ws
      },
      CJ = function(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const Gs = {};
        return [...kJ, ...ws].forEach((ws => {
          const us = ss[ws];
          yG(us) || OG(us) || "" === us || (Gs[ws] = us)
        })), Gs
      },
      mJ = ss => {
        let ws = 5381,
          Gs = 2166136261;
        for (let us = 0; ss.length > us; us++) {
          const ns = ss.charCodeAt(us);
          ws = 33 * ws ^ ns, Gs = Math.imul(Gs ^ ns, 16777619)
        }
        return ss.length.toString(36) + "." + (ws >>> 0).toString(36) + "." + (Gs >>> 0).toString(36)
      },
      gJ = (ss, ws) => ({
        p: ws,
        f: mJ(JSON.stringify(ss))
      }),
      rJ = (ss, ws) => {
        if (!ws) return {
          properties: [],
          isValid: !1
        };
        try {
          const Gs = UJ._parse(QJ(ss)),
            us = (null == Gs ? void 0 : Gs.f) === mJ(ws) && mG(Gs.p);
          return {
            properties: us ? Gs.p : [],
            isValid: us
          }
        } catch (ss) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      DJ = (ss, ws) => ws + "|" + (UJ._get(QJ(ss)) || ""),
      yJ = {},
      FJ = {
        _is_supported: () => !0,
        _error(ss) {
          LE.error("memoryStorage error: " + ss)
        },
        _get: ss => ss in yJ ? yJ[ss] : null,
        _parse: ss => ss in yJ ? yJ[ss] : null,
        _set: (ss, ws) => (yJ[ss] = ws, !0),
        _remove(ss) {
          delete yJ[ss]
        }
      };
    let zJ = null;
    const OJ = {
      _is_supported() {
        if (!OG(zJ)) return zJ;
        if (zJ = !0, yG(iw)) zJ = !1;
        else try {
          const ss = "__support__";
          OJ._set(ss, "xyz"), '"xyz"' !== OJ._get(ss) && (zJ = !1), OJ._remove(ss)
        } catch (us) {
          zJ = !1
        }
        return zJ
      },
      _error(ss) {
        LE.error("sessionStorage error: ", ss)
      },
      _get(ss) {
        try {
          return null == iw ? void 0 : iw.sessionStorage.getItem(ss)
        } catch (ss) {
          OJ._error(ss)
        }
        return null
      },
      _parse(ss) {
        try {
          return JSON.parse(OJ._get(ss)) || null
        } catch (ss) {}
        return null
      },
      _set(ss, ws) {
        try {
          return null == iw || iw.sessionStorage.setItem(ss, JSON.stringify(ws)), !0
        } catch (ss) {
          OJ._error(ss)
        }
        return !1
      },
      _remove(ss) {
        try {
          null == iw || iw.sessionStorage.removeItem(ss)
        } catch (ss) {
          OJ._error(ss)
        }
      }
    };
    var IJ = class {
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
        this.Rx._set(this._storageKey, ss ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.Rx._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: ss,
          opt_out_capturing_cookie_prefix: ws,
          consent_persistence_name: Gs
        } = this._instance.config;
        return Gs || (ws ? ws + ss : "__ph_opt_in_out_" + ss)
      }
      get _storedConsent() {
        const ss = this.Rx._get(this._storageKey);
        return pG(ss) ? 1 : xG(vG, ss) ? 0 : -1
      }
      get Rx() {
        const ss = this._config.opt_out_capturing_persistence_type,
          ws = "localStorage" === ss ? xJ : UJ,
          Gs = ws._is_supported() ? ws : FJ;
        if (!this._persistentStore || this._persistentStore !== Gs) {
          this._persistentStore = Gs;
          const ws = "localStorage" === ss ? UJ : xJ;
          ws._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(pG(ws._get(this._storageKey))), ws._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == wG ? void 0 : wG.doNotTrack, null == wG ? void 0 : wG.msDoNotTrack, bG.doNotTrack, null == wG ? void 0 : wG.globalPrivacyControl].some((ss => pG(ss)))
      }
    };

    function eJ(ss, ws) {
      var Gs;
      const us = null == ss || null === (Gs = ss.config) || void 0 === Gs ? void 0 : Gs.get_current_url;
      if (!gG(us)) return ws;
      try {
        const ss = us(ws);
        return FG(ss) && ss ? ss : ws
      } catch (ss) {
        return LE.error("Error in get_current_url, falling back to window.location.href", ss), ws
      }
    }

    function BJ(ss) {
      var ws;
      return ss instanceof Element && ("__POSTHOG_TOOLBAR__" === ss.id || !!(null === (ws = ss.closest) || void 0 === ws ? void 0 : ws.call(ss, ".toolbar-global-fade-container")))
    }

    function HJ(ss) {
      return !!ss && 1 === ss.nodeType
    }

    function TJ(ss, ws) {
      return !!ss && !!ss.tagName && ss.tagName.toLowerCase() === ws.toLowerCase()
    }

    function hJ(ss) {
      return !!ss && 3 === ss.nodeType
    }

    function SJ(ss) {
      return !!ss && 11 === ss.nodeType && HJ(ss.host)
    }

    function tJ(ss) {
      return ss ? qG(ss).split(/\s+/) : []
    }

    function RJ(ss, ws) {
      const Gs = function(ss) {
        var ws;
        const Gs = null == iw || null === (ws = iw.location) || void 0 === ws ? void 0 : ws.href;
        return yG(Gs) ? void 0 : eJ(ss, Gs)
      }(ws);
      return !!(Gs && ss && ss.some((ss => Gs.match(ss))))
    }

    function WJ(ss) {
      let ws = "";
      switch (typeof ss.className) {
        case "string":
          ws = ss.className;
          break;
        case "object":
          ws = (ss.className && "baseVal" in ss.className ? ss.className.baseVal : null) || ss.getAttribute("class") || "";
          break;
        default:
          ws = ""
      }
      return tJ(ws)
    }

    function VJ(ss) {
      return IG(ss) ? null : qG(ss).split(/(\s+)/).filter((ss => QK(ss))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function LJ(ss) {
      let ws = "";
      return jK(ss) && !bK(ss) && ss.childNodes && ss.childNodes.length && YE(ss.childNodes, (function(ss) {
        var Gs;
        hJ(ss) && ss.textContent && (ws += null !== (Gs = VJ(ss.textContent)) && void 0 !== Gs ? Gs : "")
      })), qG(ws)
    }

    function pJ(ss) {
      var ws;
      return yG(ss.target) ? ss.srcElement || null : (null === (ws = ss.target) || void 0 === ws ? void 0 : ws.shadowRoot) ? ss.composedPath()[0] || null : ss.target || null
    }
    const vJ = ["a", "button", "form", "input", "select", "textarea", "label"];

    function YJ(ss, ws) {
      const Gs = ss.matches || ss.matchesSelector || ss.msMatchesSelector || ss.mozMatchesSelector || ss.webkitMatchesSelector || ss.oMatchesSelector;
      try {
        return !!Gs && Gs.call(ss, ws)
      } catch (ss) {
        return !1
      }
    }

    function aJ(ss, ws) {
      if (yG(ws)) return !0;
      for (const Gs of ss)
        if (ws.some((ss => YJ(Gs, ss)))) return !0;
      return !1
    }

    function fJ(ss) {
      const ws = ss.parentNode;
      return !(!ws || !HJ(ws)) && ws
    }
    const NJ = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      XJ = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      AJ = [...XJ, "+", "-", "\u2212", "\u2013"],
      dJ = AJ.length + 10,
      iJ = ["button", "a", "input", "select", "textarea", "label"],
      sK = ["button", "link", "tab", "menuitem", "option"],
      wK = (ss, ws) => /[a-z0-9]/i.test(ws) ? xG(AJ, ws) ? new RegExp(`\\b${ws}\\b`).test(ss) : ss.includes(ws) : ss === ws,
      GK = ss => xG(iJ, ss.tagName.toLowerCase()) || xG(sK, (ss.getAttribute("role") || "").toLowerCase());

    function uK(ss) {
      let ws = "",
        Gs = "";
      const us = ss => {
        HJ(ss) && jK(ss) && !bK(ss) && (ws += ` ${LJ(ss)}`, Gs = Gs || ss.getAttribute("aria-label") || "", YE(ss.childNodes, us))
      };
      us(ss), ws = qG(ws.replace(/\s+/g, " "));
      const ns = (QK(ws) ? ws : "").toLowerCase(),
        cs = ss.getAttribute("aria-label") || (ns ? "" : Gs);
      return {
        safeText: ns,
        ariaLabel: qG(cs).toLowerCase()
      }
    }
    const nK = [".ph-no-rageclick", ".ph-no-capture"],
      cK = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function EK(ss, ws) {
      if (!iw || JK(ss)) return !1;
      let Gs, us, ns;
      var cs, Es;
      if (HG(ws) ? (Gs = !!ws && nK, us = void 0, ns = !1) : (Gs = null !== (cs = null == ws ? void 0 : ws.css_selector_ignorelist) && void 0 !== cs ? cs : nK, us = null == ws ? void 0 : ws.content_ignorelist, ns = null !== (Es = null == ws ? void 0 : ws.ignore_text_selection) && void 0 !== Es && Es), !1 === Gs) return !1;
      if (ns && function(ss) {
          return !(!ss || !HJ(ss)) && (!!TJ(ss, "textarea") || (TJ(ss, "input") ? xG(cK, (ss.getAttribute("type") || "").toLowerCase()) : function(ss) {
            var ws;
            if (ss.isContentEditable) return !0;
            const Gs = null === (ws = ss.getAttribute) || void 0 === ws ? void 0 : ws.call(ss, "contenteditable");
            return "true" === Gs || "" === Gs
          }(ss)))
        }(ss)) return !1;
      const {
        targetElementList: Ks
      } = KK(ss, !1);
      return !(us && function(ss, ws) {
        let Gs, {
          safeText: us,
          ariaLabel: ns
        } = ws;
        if (!0 === ss) Gs = XJ;
        else {
          if (!mG(ss)) return !1;
          if (ss.length > dJ) return LE.error(`[PostHog] content_ignorelist array cannot exceed ${dJ} items. Use css_selector_ignorelist for more complex matching.`), !1;
          Gs = ss.map((ss => ss.toLowerCase()))
        }
        return Gs.some((ss => wK(us, ss) || wK(ns, ss)))
      }(us, function(ss, ws) {
        for (const Gs of ws)
          if (GK(Gs)) return uK(Gs);
        for (const Gs of ws) {
          try {
            if ("pointer" !== (null == iw ? void 0 : iw.getComputedStyle(Gs).getPropertyValue("cursor"))) break
          } catch (ss) {
            break
          }
          const ws = uK(Gs);
          if (ws.safeText || ws.ariaLabel) return ws
        }
        return uK(ss)
      }(ss, Ks)) || aJ(Ks, Gs))
    }
    const JK = ss => !ss || TJ(ss, "html") || !HJ(ss),
      KK = (ss, ws) => {
        if (!iw || JK(ss)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let Gs = !1;
        const us = [ss];
        let ns = ss;
        for (; ns.parentNode && !TJ(ns, "body");) {
          if (SJ(ns.parentNode)) {
            us.push(ns.parentNode.host), ns = ns.parentNode.host;
            continue
          }
          const cs = fJ(ns);
          if (!cs) break;
          if (ws || vJ.indexOf(cs.tagName.toLowerCase()) > -1) Gs = !0;
          else try {
            const ss = iw.getComputedStyle(cs);
            ss && "pointer" === ss.getPropertyValue("cursor") && (Gs = !0)
          } catch (ss) {}
          us.push(cs), ns = cs
        }
        return {
          parentIsUsefulElement: Gs,
          targetElementList: us
        }
      };

    function jK(ss) {
      const ws = new Set;
      let Gs = 0;
      for (let cs = ss; cs.parentNode && !TJ(cs, "body"); cs = cs.parentNode) {
        if (Gs++ >= 1e3 || ws.has(cs)) return !1;
        ws.add(cs);
        const ss = WJ(cs);
        if (xG(ss, "ph-sensitive") || xG(ss, "ph-no-capture")) return !1
      }
      if (xG(WJ(ss), "ph-include")) return !0;
      const us = ss.type || "";
      if (FG(us)) switch (us.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const ns = ss.name || ss.id || "";
      return !FG(ns) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(ns.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function bK(ss) {
      return !!(TJ(ss, "input") && !["button", "checkbox", "submit", "reset"].includes(ss.type) || TJ(ss, "select") || TJ(ss, "textarea") || "true" === ss.getAttribute("contenteditable"))
    }
    const oK = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      ZK = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      UK = [16, 15, 14, 13],
      PK = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      xK = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      qK = /[0-9A-Za-z_]/;

    function kK(ss) {
      let ws = 0,
        Gs = !1;
      for (let us = ss.length - 1; us >= 0; us--) {
        let ns = ss.charCodeAt(us) - 48;
        Gs && (ns *= 2, ns > 9 && (ns -= 9)), ws += ns, Gs = !Gs
      }
      return ws % 10 == 0
    }

    function QK(ss) {
      let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (IG(ss)) return !1;
      if (FG(ss)) {
        if (ss = qG(ss), ws ? oK.test((ss || "").replace(/[- ]/g, "")) : function(ss) {
            let ws;
            for (ZK.lastIndex = 0; ws = ZK.exec(ss);) {
              const ss = ws[2];
              if (!ss) continue;
              const Gs = ss.replace(/[- ]/g, "");
              for (let ws = 0; Gs.length > ws; ws++)
                for (const ss of UK) {
                  const us = ws + ss;
                  if (Gs.length >= us) {
                    const ss = Gs.slice(ws, us);
                    if (oK.test(ss) && kK(ss)) return !0
                  }
                }
            }
            return !1
          }(ss)) return !1;
        if (ws ? PK.test(ss) : function(ss) {
            let ws;
            for (xK.lastIndex = 0; ws = xK.exec(ss);) {
              const ss = ws[1],
                Gs = ws[3];
              if (!(ss && Gs && qK.test(ss) && qK.test(Gs))) return !0
            }
            return !1
          }(ss)) return !1
      }
      return !0
    }

    function MK(ss) {
      let ws = LJ(ss);
      return ws = `${ws} ${lK(ss)}`.trim(), QK(ws) ? ws : ""
    }

    function lK(ss) {
      let ws = "";
      return ss && ss.childNodes && ss.childNodes.length && YE(ss.childNodes, (function(ss) {
        var Gs;
        if (ss && "span" === (null === (Gs = ss.tagName) || void 0 === Gs ? void 0 : Gs.toLowerCase())) try {
          const Gs = LJ(ss);
          ws = `${ws} ${Gs}`.trim(), ss.childNodes && ss.childNodes.length && (ws = `${ws} ${lK(ss)}`.trim())
        } catch (ss) {
          LE.error("[AutoCapture]", ss)
        }
      })), ws
    }

    function CK(ss) {
      return ss.replace(/"|\\"/g, '\\"')
    }

    function mK(ss) {
      const ws = ss.attr__class;
      if (ws) return mG(ws) ? ws : tJ(ws)
    }
    const gK = pE("[Dead Clicks]"),
      rK = () => !0,
      DK = ss => {
        var ws;
        const Gs = !!(null === (ws = ss.instance.persistence) || void 0 === ws ? void 0 : ws.get_property(Ls)),
          us = ss.instance.config.capture_dead_clicks;
        return HG(us) ? us : !!rG(us) || Gs
      };
    var yK = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(ss, ws, Gs) {
        this.instance = ss, this.isEnabled = ws, this.onCapture = Gs, this.startIfEnabledOrStop()
      }
      onRemoteConfig(ss) {
        if (!ss.ok) return;
        const ws = ss.config;
        "captureDeadClicks" in ws && (this.instance.persistence && this.instance.persistence.register({
          [Ls]: ws.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(ss) {
        var ws, Gs, us;
        (null === (ws = bG.__PosthogExtensions__) || void 0 === ws ? void 0 : ws.initDeadClicksAutocapture) ? ss(): null === (Gs = bG.__PosthogExtensions__) || void 0 === Gs || null === (us = Gs.loadExternalDependency) || void 0 === us || us.call(Gs, this.instance, "dead-clicks-autocapture", (ws => {
          ws ? gK.error("failed to load script", ws) : ss()
        }))
      }
      _start() {
        var ss;
        if (GG) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (ss = bG.__PosthogExtensions__) || void 0 === ss ? void 0 : ss.initDeadClicksAutocapture)) {
            const ss = rG(this.instance.config.capture_dead_clicks) ? gn({}, this.instance.config.capture_dead_clicks) : {};
            ss.__onCapture = this.onCapture, this.onCapture && (ss.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = bG.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, ss), this._lazyLoadedDeadClicksAutocapture.start(GG), gK.info("starting...")
          }
        } else gK.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, gK.info("stopping..."))
      }
    };
    const FK = pE("[SegmentIntegration]");

    function zK(ss, ws) {
      let Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const us = ss.config.segment;
      if (!us) return ws();
      const {
        analytics: ns,
        filterProperties: cs
      } = (ss => gG(ss.register))(Es = us) ? {
        analytics: Es
      } : Es;
      var Es;
      ! function(ss, ws, Gs, us) {
        const ns = ws => {
            const ns = () => ws.anonymousId() || KJ();
            ss.config.get_device_id = ns, us && ws.id() && (ss.register({
              distinct_id: ws.id(),
              $device_id: ns()
            }), ss.persistence.set_property(Cw, Yw)), Gs(us ? void 0 : ws.anonymousId() || void 0)
          },
          cs = ws.user();
        "then" in cs && gG(cs.then) ? cs.then(ns) : ns(cs)
      }(ss, ns, (Gs => {
        ns.register(function(ss, ws) {
          let {
            filterProperties: Gs
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || FK.warn("This browser does not have Promise support, and can not use the segment integration");
          const us = (us, ns) => {
            if (!ns) return us;
            const cs = !!ws && us.event.anonymousId === ws && !us.event.userId;
            cs || us.event.userId || us.event.anonymousId === ss.get_distinct_id() || (FK.info("No userId set, resetting PostHog"), ss.reset()), cs || (ws = void 0), us.event.userId && us.event.userId !== ss.get_distinct_id() && (FK.info("UserId set, identifying with PostHog"), ss.identify(us.event.userId));
            let Es = ss.calculateEventProperties(ns, us.event.properties);
            if (!IG(Gs)) {
              const ss = us.event.properties || {},
                ws = {};
              for (const Gs of Object.keys(Es)) lG.call(ss, Gs) || (ws[Gs] = Es[Gs]);
              const ns = ((ss, ws) => {
                const Gs = mG(ss) ? ss : [ss];
                let us = gn({}, ws);
                for (const ns of Gs) try {
                  if (us = ns(us), IG(us)) return null
                } catch (ss) {
                  return FK.error("Error in Segment filterProperties:", ss), null
                }
                return us
              })(Gs, ws);
              if (IG(ns)) return us;
              Es = ns
            }
            return us.event.properties = Object.assign({}, Es, us.event.properties), us
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: ss => us(ss, ss.event.event),
            page: ss => us(ss, Nw),
            identify: ss => us(ss, Aw),
            screen: ss => us(ss, "$screen")
          }
        }(ss, Gs, {
          filterProperties: cs
        })).then((() => {
          ws()
        }), (ss => {
          FK.error("Failed to register the Segment integration", ss), ws()
        }))
      }), Gs)
    }
    const OK = "posthog-js";

    function IK(ss) {
      let {
        organization: ws,
        projectId: Gs,
        prefix: us,
        severityAllowList: ns = ["error"],
        sendExceptionsToPostHog: cs = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return Es => {
        var Ks, bs, os, Zs, Us;
        if ("*" !== ns && !ns.includes(Es.level) || !ss.__loaded) return Es;
        Es.tags || (Es.tags = {});
        const Ps = ss.requestRouter.endpointFor("ui", `/project/${ss.config.token}/person/${ss.get_distinct_id()}`);
        Es.tags["PostHog Person URL"] = Ps, ss.sessionRecordingStarted() && (Es.tags["PostHog Recording URL"] = ss.get_session_replay_url({
          withTimestamp: !0
        }));
        const xs = (null === (Ks = Es.exception) || void 0 === Ks ? void 0 : Ks.values) || [],
          qs = xs.map((ss => gn(gn({}, ss), {}, {
            stacktrace: ss.stacktrace ? gn(gn({}, ss.stacktrace), {}, {
              type: "raw",
              frames: (ss.stacktrace.frames || []).map((ss => gn(gn({}, ss), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          ks = {
            $exception_message: (null === (bs = xs[0]) || void 0 === bs ? void 0 : bs.value) || Es.message,
            $exception_type: null === (os = xs[0]) || void 0 === os ? void 0 : os.type,
            $exception_level: Es.level,
            $exception_list: qs,
            $sentry_event_id: Es.event_id,
            $sentry_exception: Es.exception,
            $sentry_exception_message: (null === (Zs = xs[0]) || void 0 === Zs ? void 0 : Zs.value) || Es.message,
            $sentry_exception_type: null === (Us = xs[0]) || void 0 === Us ? void 0 : Us.type,
            $sentry_tags: Es.tags
          };
        var Qs;
        return ws && Gs && (ks.$sentry_url = (us || "https://sentry.io/organizations/") + ws + "/issues/?project=" + Gs + "&query=" + Es.event_id), cs && (null === (Qs = ss.exceptions) || void 0 === Qs || Qs.sendExceptionEvent(ks)), Es
      }
    }
    var eK = class {
        constructor(ss, ws, Gs, us, ns, cs) {
          this.name = OK, this.setupOnce = function(Es) {
            Es(IK(ss, {
              organization: ws,
              projectId: Gs,
              prefix: us,
              severityAllowList: ns,
              sendExceptionsToPostHog: null == cs || cs
            }))
          }
        }
      },
      BK = class {
        constructor(ss) {
          this._onSessionIdChange = (ss, ws, Gs) => {
            Gs && (Gs.noSessionId || Gs.activityTimeout || Gs.sessionPastMaximumLength || Gs.crossTabAdoption) && (LE.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: ss,
              changeReason: Gs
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
        doPageView(ss, ws) {
          var Gs;
          const us = this._previousPageViewProperties(ss, ws);
          return this._currentPageview = {
            pathname: null !== (Gs = null == iw ? void 0 : iw.location.pathname) && void 0 !== Gs ? Gs : "",
            pageViewId: ws,
            timestamp: ss
          }, this._instance.scrollManager.resetContext(), us
        }
        doPageLeave(ss) {
          var ws;
          return this._previousPageViewProperties(ss, null === (ws = this._currentPageview) || void 0 === ws ? void 0 : ws.pageViewId)
        }
        doEvent() {
          var ss;
          return {
            $pageview_id: null === (ss = this._currentPageview) || void 0 === ss ? void 0 : ss.pageViewId
          }
        }
        _previousPageViewProperties(ss, ws) {
          const Gs = this._currentPageview;
          if (!Gs) return {
            $pageview_id: ws
          };
          let us = {
            $pageview_id: ws,
            $prev_pageview_id: Gs.pageViewId
          };
          const ns = this._instance.scrollManager.getContext();
          if (ns && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: ss,
              lastScrollY: ws,
              maxScrollY: Gs,
              maxContentHeight: cs,
              lastContentY: Es,
              maxContentY: Ks
            } = ns;
            if (!(yG(ss) || yG(ws) || yG(Gs) || yG(cs) || yG(Es) || yG(Ks))) {
              ss = Math.ceil(ss), ws = Math.ceil(ws), Gs = Math.ceil(Gs), cs = Math.ceil(cs), Es = Math.ceil(Es), Ks = Math.ceil(Ks);
              const ns = ss > 1 ? AG(ws / ss, 0, 1, LE) : 1,
                bs = ss > 1 ? AG(Gs / ss, 0, 1, LE) : 1,
                os = cs > 1 ? AG(Es / cs, 0, 1, LE) : 1,
                Zs = cs > 1 ? AG(Ks / cs, 0, 1, LE) : 1;
              us = aE(us, {
                $prev_pageview_last_scroll: ws,
                $prev_pageview_last_scroll_percentage: ns,
                $prev_pageview_max_scroll: Gs,
                $prev_pageview_max_scroll_percentage: bs,
                $prev_pageview_last_content: Es,
                $prev_pageview_last_content_percentage: os,
                $prev_pageview_max_content: Ks,
                $prev_pageview_max_content_percentage: Zs
              })
            }
          }
          return Gs.pathname && (us.$prev_pageview_pathname = Gs.pathname), Gs.timestamp && (us.$prev_pageview_duration = (ss.getTime() - Gs.timestamp.getTime()) / 1e3), us
        }
      };
    const HK = ["flags", "surveys"],
      TK = {
        [rs]: {
          exposure: "hidden"
        },
        [zs]: {
          exposure: "hidden"
        },
        [Os]: {
          exposure: "hidden"
        },
        [Ts]: {
          exposure: "hidden"
        },
        [es]: {
          exposure: "hidden"
        },
        [Hs]: {
          exposure: "hidden"
        },
        [hs]: {
          exposure: "event"
        },
        [Ss]: {
          exposure: "hidden"
        },
        [vs]: {
          exposure: "hidden"
        },
        [ts]: {
          exposure: "event"
        },
        [Rs]: {
          exposure: "hidden"
        },
        [Ws]: {
          exposure: "event"
        },
        [Vs]: {
          exposure: "event"
        },
        [Ls]: {
          exposure: "event"
        },
        [ps]: {
          exposure: "hidden"
        },
        [Ys]: {
          exposure: "event"
        },
        [as]: {
          exposure: "hidden"
        },
        [fs]: {
          exposure: "hidden"
        },
        [sw]: {
          exposure: "hidden"
        },
        [ww]: {
          exposure: "event"
        },
        [Ns]: {
          exposure: "event",
          shouldSkipFromEventProperties: ss => OG(ss)
        },
        [Gw]: {
          exposure: "event"
        },
        [uw]: {
          exposure: "event"
        },
        [nw]: {
          exposure: "event"
        },
        [Ew]: {
          exposure: "event"
        },
        [Jw]: {
          exposure: "hidden"
        },
        [xs]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Ks]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Es]: {
          exposure: "hidden"
        },
        [bs]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [ls]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Us]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [Ps]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Cs]: {
          exposure: "hidden"
        },
        [ms]: {
          exposure: "hidden"
        },
        [ks]: {
          exposure: "hidden"
        },
        [qs]: {
          exposure: "hidden"
        },
        [jw]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [bw]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [ow]: {
          exposure: "event"
        },
        [Zw]: {
          exposure: "hidden"
        },
        [Uw]: {
          exposure: "hidden"
        },
        [Pw]: {
          exposure: "hidden"
        },
        [xw]: {
          exposure: "hidden"
        },
        [qw]: {
          exposure: "hidden"
        },
        [kw]: {
          exposure: "event"
        },
        [Qw]: {
          exposure: "event"
        },
        [Mw]: {
          exposure: "event"
        },
        [lw]: {
          exposure: "event"
        },
        [Qs]: {
          exposure: "hidden"
        },
        [Ms]: {
          exposure: "hidden"
        },
        [Kw]: {
          exposure: "event"
        },
        [os]: {
          exposure: "hidden"
        },
        [Zs]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [Cw]: {
          exposure: "hidden"
        },
        [mw]: {
          exposure: "hidden"
        },
        [gw]: {
          exposure: "hidden"
        },
        [rw]: {
          exposure: "hidden"
        },
        [Dw]: {
          exposure: "hidden"
        },
        [yw]: {
          exposure: "hidden"
        },
        [Fw]: {
          exposure: "hidden"
        },
        [Xs]: {
          exposure: "event"
        },
        [As]: {
          exposure: "event"
        },
        [ds]: {
          exposure: "event"
        },
        [is]: {
          exposure: "event"
        },
        [Iw]: {
          exposure: "event"
        },
        [ew]: {
          exposure: "event"
        },
        [Bw]: {
          exposure: "hidden"
        },
        [Hw]: {
          exposure: "hidden"
        },
        [Tw]: {
          exposure: "hidden"
        },
        [hw]: {
          exposure: "hidden"
        },
        [Sw]: {
          exposure: "hidden"
        },
        [tw]: {
          exposure: "hidden"
        },
        [Rw]: {
          exposure: "hidden"
        },
        [Ww]: {
          exposure: "hidden"
        },
        [Vw]: {
          exposure: "hidden"
        },
        [Lw]: {
          exposure: "event"
        }
      },
      hK = [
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
      SK = ss => {
        const ws = TK[ss];
        if (ws) return ws;
        for (const [Gs, us] of hK)
          if (0 === ss.indexOf(Gs)) return us
      };

    function tK() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (us) {
        return
      }
    }
    const RK = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (us) {
          return !1
        }
      },
      WK = (ss, ws) => ss >= ws && RK(),
      VK = (ss, ws, Gs, us) => {
        if (0 === ss) {
          if (RK()) {
            const ss = ws + 1;
            return ss === Gs && us(), ss
          }
          return ws
        }
        return 0
      },
      LK = (ss, ws) => {
        try {
          let Gs;
          return JSON.stringify(ss, ((ss, ws) => {
            var us;
            return RG(ws) ? (null !== (us = Gs) && void 0 !== us || (Gs = new WeakMap), Gs.has(ws) || Gs.set(ws, AE(ws)), Gs.get(ws)) : "bigint" == typeof ws ? ws.toString() : ws
          }), ws)
        } catch (ws) {
          return QG(ss)
        }
      },
      pK = ss => {
        const ws = null == GG ? void 0 : GG.createElement("a");
        return yG(ws) ? null : (ws.href = ss, ws)
      },
      vK = function(ss, ws) {
        const Gs = ((ss.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let us;
        for (let ns = 0; Gs.length > ns; ns++) {
          const ss = Gs[ns].split("=");
          if (ss[0] === ws) {
            us = ss;
            break
          }
        }
        if (!mG(us) || 2 > us.length) return "";
        {
          let ss = us[1];
          try {
            ss = decodeURIComponent(ss)
          } catch (ws) {
            LE.error("Skipping decoding for malformed query param: " + ss)
          }
          return ss.replace(/\+/g, " ")
        }
      },
      YK = function(ss, ws, Gs) {
        if (!ss || !ws || !ws.length) return ss;
        const us = ss.split("#"),
          ns = us[1],
          cs = (us[0] || "").split("?"),
          Es = cs[1],
          Ks = cs[0],
          bs = (Es || "").split("&"),
          os = [];
        for (let Us = 0; bs.length > Us; Us++) {
          const ss = bs[Us].split("=");
          mG(ss) && (ws.includes(ss[0]) ? os.push(ss[0] + "=" + Gs) : os.push(bs[Us]))
        }
        let Zs = Ks;
        return null != Es && (Zs += "?" + os.join("&")), null != ns && (Zs += "#" + ns), Zs
      },
      aK = function(ss, ws) {
        const Gs = ss.match(new RegExp(ws + "=([^&]*)"));
        return Gs ? Gs[1] : null
      },
      fK = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      NK = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...fK],
      XK = "<masked>",
      AK = ["li_fat_id"];

    function dK(ss, ws, Gs) {
      if (!GG) return {};
      const us = ws ? [...fK, ...Gs || []] : [],
        ns = iK(YK(GG.URL, us, XK), ss),
        cs = function() {
          const ss = {};
          return YE(AK, (function(ws) {
            const Gs = GJ(ws);
            ss[ws] = Gs || null
          })), ss
        }();
      return aE(cs, ns)
    }

    function iK(ss, ws) {
      const Gs = NK.concat(ws || []),
        us = {};
      return YE(Gs, (function(ws) {
        const Gs = vK(ss, ws);
        us[ws] = Gs || null
      })), us
    }

    function sj(ss) {
      const ws = function(ss) {
          return ss ? 0 === ss.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === ss.search("https?://(.*)bing.com") ? "bing" : 0 === ss.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === ss.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(ss),
        Gs = "yahoo" != ws ? "q" : "p",
        us = {};
      if (!OG(ws)) {
        us.$search_engine = ws;
        const ss = GG ? vK(GG.referrer, Gs) : "";
        ss.length && (us.ph_keyword = ss)
      }
      return us
    }

    function wj() {
      return navigator.language || navigator.userLanguage
    }

    function Gj() {
      const ss = wj();
      return "string" == typeof ss ? ss.split("-")[0] : void 0
    }
    const uj = "$direct";

    function nj() {
      return (null == GG ? void 0 : GG.referrer) || uj
    }

    function cj(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const us = ss ? [...fK, ...ws || []] : [],
        ns = Gs ? Pn(null == uG ? void 0 : uG.href) : null == uG ? void 0 : uG.href,
        cs = null == ns ? void 0 : ns.substring(0, 1e3);
      return {
        r: nj().substring(0, 1e3),
        u: cs ? YK(cs, us, XK) : void 0
      }
    }

    function Ej(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var Gs;
      const {
        r: us,
        u: ns
      } = ss, cs = ws ? Pn(ns) : ns, Es = {
        $referrer: us,
        $referring_domain: null == us ? void 0 : us == uj ? uj : null === (Gs = pK(us)) || void 0 === Gs ? void 0 : Gs.host
      };
      if (cs) {
        Es.$current_url = cs;
        const ss = pK(cs);
        Es.$host = null == ss ? void 0 : ss.host, Es.$pathname = null == ss ? void 0 : ss.pathname;
        const ws = iK(cs);
        aE(Es, ws)
      }
      if (us) {
        const ss = sj(us);
        aE(Es, ss)
      }
      return Es
    }

    function Jj() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (us) {
        return
      }
    }
    const Kj = {
        flags: Zs,
        surveys: bw
      },
      jj = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      bj = ss => `${ss}_cookie_identity_change_pending`,
      oj = ss => {
        let ws = "",
          Gs = 0;
        for (const us of ss) {
          const ss = encodeURIComponent(JSON.stringify(us).slice(1, -1)).length;
          if (Gs + ss > 1e3) break;
          ws += us, Gs += ss
        }
        return ws
      },
      Zj = "main",
      Uj = [xs, Ks, bs, ls, Us, Zs, Ps, ks],
      Pj = ss => -1 !== Uj.indexOf(ss),
      xj = [es, Hs],
      qj = ss => -1 !== xj.indexOf(ss),
      kj = (ss, ws) => {
        try {
          return JSON.stringify(ss) === JSON.stringify(ws)
        } catch (cs) {
          return ss === ws
        }
      },
      Qj = ss => {
        if (!ss) return {};
        const ws = JSON.parse(ss);
        return rG(ws) ? ws : {}
      },
      Mj = (ss, ws) => {
        YE(ss, ((Gs, us) => {
          const ns = SK(us);
          ns && "event" !== ns.exposure || {}.hasOwnProperty.call(ws, us) || delete ss[us]
        }))
      };
    var lj = class {
      constructor(ss, ws) {
        let Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !ss.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = ss, this._ownsSplitStorage = Gs, this.props = {}, this._campaign_params_url = void 0, this._name = (ss => {
            let ws = "";
            return ss.token && (ws = ss.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), ss.persistence_name ? "ph_" + ss.persistence_name : "ph_" + ws + "_posthog"
          })(ss), this._disabled = ss.disable_persistence || !!ws, this.Rx = this._buildStorage(ss), this._splitStorage = this._resolveSplitStorage(ss), this.load(us), this._markLoadedCrossTabFeatureFlagChangesPending(), ss.debug && LE.info("Persistence loaded", ss.persistence, gn({}, this.props)), this.update_config(ss, ss, ws), this.save(), iw) {
          const ss = () => this.flush();
          sJ(iw, "beforeunload", ss, {
            capture: !1
          }), sJ(iw, "pagehide", ss, {
            capture: !1
          }), this._onStorage = ss => {
            if (this._splitStorageEligible && (!ss.storageArea || ss.storageArea === (null == iw ? void 0 : iw.localStorage)) && ss.key)
              if (ss.key !== this._name) {
                if (this._splitStorage) {
                  const ws = HK.find((ws => ss.key === this._groupEntryName(ws)));
                  ws && this._syncCrossTabFeatureFlagProperties(ss.key, ws)
                }
              } else this._syncCrossTabFeatureFlagProperties(ss.key, Zj)
          }, sJ(iw, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(ss) {
        Object.entries(ss).forEach((ss => {
          let [ws, Gs] = ss;
          const us = this._pendingCrossTabFeatureFlagChanges.get(ws);
          if (!Pj(ws) || !0 === us) return;
          if (!0 === Gs) return void this._setCrossTabFeatureFlagChangesPending(ws, !0);
          const ns = new Set(us || []);
          Gs.forEach((ss => ns.add(ss))), ns.size && this._setCrossTabFeatureFlagChangesPending(ws, ns)
        }))
      }
      onCrossTabFeatureFlagChange(ss) {
        return this._crossTabFeatureFlagHandlers.add(ss), () => this._crossTabFeatureFlagHandlers.delete(ss)
      }
      destroy() {
        this._onStorage && iw && (iw.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(ss, ws) {
        let Gs, us, ns = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (us = xJ._get(ss), OG(us)) {
            const ss = this._slotWriteState(ws);
            return ss.storageValue = null, ws !== Zj && (ss.persisted = !1), !1
          }
          Gs = Qj(us)
        } catch (ss) {
          return !1
        }
        const cs = ws === Zj ? Gs : xJ._parse(this._name);
        if (cs && this._hasCrossTabFeatureFlagIdentityMismatch(cs)) return !1;
        const Es = this._mergeCrossTabFeatureFlagProperties(Gs, ws, ns);
        return ws === Zj && this._splitStorage && !kj(this._partitionProps().main, Gs) || this._rememberCrossTabStorageFingerprint(Gs, ws, !0, us), Es
      }
      _hasCrossTabFeatureFlagIdentityMismatch(ss) {
        const ws = this.props[Ds],
          Gs = ss[Ds];
        return !yG(ws) && !yG(Gs) && ws !== Gs
      }
      _rememberCrossTabStorageFingerprint(ss, ws, Gs, us) {
        const ns = this._slotWriteState(ws);
        ns.storageValue = us, ws !== Zj && (ns.persisted = Gs);
        try {
          ns.fingerprint = this._entryFingerprint(ss, ws)
        } catch (ss) {
          ns.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(ss, ws, Gs) {
        let us = !1;
        return Uj.forEach((Gs => {
          var ns;
          const cs = null === (ns = SK(Gs)) || void 0 === ns ? void 0 : ns.storageGroup;
          if (ws === Zj && this._splitStorage && cs || ws !== Zj && cs !== ws) return;
          const Es = Gs in ss,
            Ks = this._mergePendingCrossTabFeatureFlagChanges(Gs, Es ? ss[Gs] : void 0),
            bs = this._pendingCrossTabFeatureFlagChanges.has(Gs) ? Gs in this.props : Es;
          bs === Gs in this.props && kj(Ks, this.props[Gs]) || (bs ? this._setProp(Gs, Ks, !1) : this._deleteProp(Gs, !1), us = !0)
        })), us && Gs && this._crossTabFeatureFlagHandlers.forEach((ss => ss())), us
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const ss = xJ._get(this._name),
            ws = this._slotWriteState(Zj);
          let Gs, us = !1,
            ns = !1;
          if (ss !== ws.storageValue)
            if (OG(ss)) ws.storageValue = null;
            else {
              if (Gs = Qj(ss), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(Gs), this._crossTabFeatureFlagIdentityMismatch) return !1;
              ns = this._mergeCrossTabFeatureFlagProperties(Gs, Zj, !1), !this._splitStorage || kj(this._partitionProps().main, Gs) ? this._rememberCrossTabStorageFingerprint(Gs, Zj, !0, ss) : ws.storageValue = ss, us = !0
            } return this._splitStorage && HK.forEach((ss => {
            const ws = xJ._get(this._groupEntryName(ss)),
              cs = this._slotWriteState(ss),
              Es = Gs || {},
              Ks = us && Uj.some((ws => {
                var Gs;
                return (null === (Gs = SK(ws)) || void 0 === Gs ? void 0 : Gs.storageGroup) === ss && ws in Es
              }));
            if (ws === cs.storageValue && !Ks) return;
            if (OG(ws)) return cs.storageValue = null, cs.persisted = !1, void(Ks && (ns = this._mergeCrossTabFeatureFlagProperties(Es, ss, !1) || ns));
            const bs = Qj(ws);
            ns = this._mergeCrossTabFeatureFlagProperties(bs, ss, !1) || ns, this._rememberCrossTabStorageFingerprint(bs, ss, !0, ws)
          })), ns
        } catch (us) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(ss, ws) {
        this._pendingCrossTabFeatureFlagChanges.set(ss, ws);
        const Gs = SK(ss);
        (null == Gs ? void 0 : Gs.volatile) || (this._slotWriteState((this._splitStorage ? null == Gs ? void 0 : Gs.storageGroup : void 0) || Zj).fingerprint = void 0, this._markGroupDirty(ss))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        Uj.forEach((ss => this._pendingCrossTabFeatureFlagChanges.set(ss, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const ss = xJ._get(this._name),
            ws = Qj(ss);
          this._slotWriteState(Zj).storageValue = ss, Uj.forEach((ss => {
            var Gs;
            const us = this._splitStorage ? null === (Gs = SK(ss)) || void 0 === Gs ? void 0 : Gs.storageGroup : void 0,
              ns = us ? xJ._get(this._groupEntryName(us)) : null;
            if (us) {
              const ss = this._slotWriteState(us);
              ss.storageValue = ns, ss.persisted = !OG(ns)
            }
            const cs = us && !OG(ns) ? Qj(ns) : ws;
            ss in this.props ? this._markPendingCrossTabFeatureFlagChanges(ss, cs[ss], this.props[ss]) : ss in cs && this._setCrossTabFeatureFlagChangesPending(ss, !0)
          }))
        } catch (us) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(ss, ws) {
        const Gs = this._pendingCrossTabFeatureFlagChanges.get(ss);
        if (!Gs) return ws;
        if (!0 === Gs) return this.props[ss];
        if ("$active_feature_flags" === ss) {
          const us = new Set(mG(ws) ? ws : []),
            ns = new Set(mG(this.props[ss]) ? this.props[ss] : []);
          return Gs.forEach((ss => ns.has(ss) ? us.add(ss) : us.delete(ss))), Array.from(us)
        }
        const us = rG(ws) ? gn({}, ws) : {},
          ns = rG(this.props[ss]) ? this.props[ss] : {};
        return Gs.forEach((ss => {
          ss in ns ? us[ss] = ns[ss] : delete us[ss]
        })), us
      }
      _markPendingCrossTabFeatureFlagChanges(ss, ws, Gs) {
        if (!Pj(ss)) return;
        const us = this._pendingCrossTabFeatureFlagChanges.get(ss);
        if (!0 === us) return;
        let ns = ws;
        if (this._splitStorageEligible) try {
          var cs;
          const ws = this._splitStorage ? null === (cs = SK(ss)) || void 0 === cs ? void 0 : cs.storageGroup : void 0,
            Gs = ws ? this._groupEntryName(ws) : this._name;
          ns = Qj(xJ._get(Gs))[ss]
        } catch (ss) {}
        const Es = new Set(us || []);
        if ("$active_feature_flags" === ss) {
          if (!yG(ws) && !mG(ws) || !yG(ns) && !mG(ns) || !mG(Gs)) return void this._setCrossTabFeatureFlagChangesPending(ss, !0);
          const us = new Set(ws || []),
            cs = new Set(ns || []),
            Ks = new Set(Gs);
          new Set([...us, ...Ks]).forEach((ss => {
            us.has(ss) !== Ks.has(ss) && Es.add(ss)
          })), Es.forEach((ss => {
            cs.has(ss) === Ks.has(ss) && Es.delete(ss)
          }))
        } else {
          if (!rG(Gs)) return void(kj(ns, Gs) ? this._pendingCrossTabFeatureFlagChanges.delete(ss) : this._setCrossTabFeatureFlagChangesPending(ss, !0));
          {
            if (!yG(ws) && !rG(ws) || yG(ws) && DG(Gs) && yG(ns)) return void this._setCrossTabFeatureFlagChangesPending(ss, !0);
            const us = rG(ws) ? ws : {},
              cs = rG(ns) ? ns : {};
            new Set([...Object.keys(us), ...Object.keys(Gs)]).forEach((ss => {
              ss in us == ss in Gs && kj(us[ss], Gs[ss]) || Es.add(ss)
            })), Es.forEach((ss => {
              ss in cs == ss in Gs && kj(cs[ss], Gs[ss]) && Es.delete(ss)
            }))
          }
        }
        Es.size ? this._setCrossTabFeatureFlagChangesPending(ss, Es) : this._pendingCrossTabFeatureFlagChanges.delete(ss)
      }
      _saveDebounceMs() {
        var ss;
        const ws = null === (ss = this._config) || void 0 === ss ? void 0 : ss.persistence_save_debounce_ms;
        return eG(ws) && ws > 0 ? ws : 0
      }
      _rememberCurrentCookieProperties(ss) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (ss) try {
            const ws = CJ(ss, this._config.cookie_persisted_properties || []),
              Gs = gJ(ws, this._config.cookie_persisted_properties || []),
              us = JSON.stringify(ws) + "|" + JSON.stringify(Gs),
              ns = UJ._get(this._name) || void 0;
            ns && DJ(this._name, ns) === us && (this._lastSeenCookiePropertiesFingerprint = us, this._lastSeenMainCookieValue = ns)
          } catch (ss) {} else try {
            const ss = UJ._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = ss ? DJ(this._name, ss) : void 0, this._lastSeenMainCookieValue = ss
          } catch (ss) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(ss) {
        let ws, Gs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !Gs || this._cookieSyncSuppressed || !ss.cookieWinsOnConflict || "localstorage+cookie" !== ss.persistence.toLowerCase()) return !1;
        try {
          ws = UJ._get(this._name) || void 0
        } catch (ss) {}
        if (!ws || ws === this._lastSeenMainCookieValue) return !1;
        const us = DJ(this._name, ws);
        let ns;
        try {
          ns = lJ(JSON.parse(ws))
        } catch (ss) {
          return !1
        }
        if ((UJ._get(this._name) || void 0) !== ws) return !1;
        this._lastSeenCookiePropertiesFingerprint = us, this._lastSeenMainCookieValue = ws;
        const cs = rJ(this._name, ws),
          Es = [...kJ, ...cs.properties],
          Ps = {};
        if (Object.keys(ns).forEach((ss => {
            const ws = ns[ss];
            (yG(ws) || OG(ws) || "" === ws || "$user_state" === ss && "anonymous" !== ws && "identified" !== ws) && (Ps[ss] = !0, delete ns[ss])
          })), DG(ns)) return !1;
        const Ms = "distinct_id" in ns || "anonymous" === ns.$user_state || "identified" === ns.$user_state,
          Cs = this.props,
          ms = Cs[Ds],
          gs = Cs[Cw],
          rs = aE({}, Cs);
        [...kJ, ...ss.cookie_persisted_properties || []].forEach((ss => {
          if (-1 !== Es.indexOf(ss) && !(ss in ns) && !Ps[ss] && (Ms || "distinct_id" !== ss && "$user_state" !== ss)) {
            const ws = rs[ss];
            (cs.isValid || -1 === kJ.indexOf(ss) || !1 !== ws && 0 !== ws) && delete rs[ss]
          }
        })), this.props = aE(rs, ns), Uj.forEach((ss => {
          const ws = ss in this.props;
          ss in Cs === ws && kj(Cs[ss], this.props[ss]) || (ws ? this._markPendingCrossTabFeatureFlagChanges(ss, Cs[ss], this.props[ss]) : this._setCrossTabFeatureFlagChangesPending(ss, !0))
        })), !Ms || "$user_state" in ns || "$user_state" in this.props || this._setProp(Cw, vw);
        const ys = this.props[Ds],
          Fs = this.props[Cw];
        return !Ms || ys === ms && Fs === gs || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, OJ._set(bj(this._name), !0), this._deleteProp(ks), this._deleteProp(Ks), this._deleteProp(xs), this._deleteProp(bs), this._deleteProp(ls), this._deleteProp(Us), this._deleteProp(Zs), this._deleteProp(os), this._deleteProp(Qs), "anonymous" !== Fs || "identified" !== gs && "anonymous" !== ns.$user_state && (yG(ms) || ys === ms) || (Mj(this.props, ns), this._deleteProp(qs)), "identified" === Fs ? this.props.$user_id = ys : delete this.props.$user_id, this._deleteProp(zs)), !0
      }
      consumeCookieIdentityChange() {
        const ss = bj(this._name),
          ws = this._cookieIdentityChangePending || !!OJ._get(ss);
        return this._cookieIdentityChangePending = !1, ws && OJ._remove(ss), ws
      }
      _beginCookieSyncSuppression() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !ss || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (yG(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[Zj], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          ss ? this._publishSuppressedCookieSnapshot() : yG(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(ss) {
        -1 === jj.indexOf(ss.persistence.toLowerCase()) && (LE.critical("Unknown persistence type " + ss.persistence + "; falling back to localStorage+cookie"), ss.persistence = "localStorage+cookie");
        const ws = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const us = [...kJ, ...ss];
          return gn(gn({}, xJ), {}, {
            _parse(ss) {
              try {
                let cs, Es = {};
                try {
                  cs = UJ._get(ss) || void 0, Es = cs ? lJ(JSON.parse(cs)) : {}
                } catch (ss) {}
                const Ks = JSON.parse(xJ._get(ss) || "{}");
                let bs;
                if (ws) {
                  const ws = rJ(ss, cs),
                    Gs = [...kJ, ...ws.properties],
                    os = {};
                  Object.keys(Es).forEach((ss => {
                    const ws = Es[ss];
                    OG(ws) || "" === ws || "$user_state" === ss && "anonymous" !== ws && "identified" !== ws || (os[ss] = ws)
                  }));
                  const Zs = "distinct_id" in os || "anonymous" === os.$user_state || "identified" === os.$user_state;
                  if (Object.keys(os).length > 0) {
                    var ns;
                    const ss = Ks[Ds],
                      cs = null !== (ns = Ks.$user_state) && void 0 !== ns ? ns : vw;
                    us.forEach((ss => {
                      if (-1 !== Gs.indexOf(ss) && !(ss in Es) && (Zs || "distinct_id" !== ss && "$user_state" !== ss)) {
                        const Gs = Ks[ss];
                        (ws.isValid || -1 === kJ.indexOf(ss) || !1 !== Gs && 0 !== Gs) && delete Ks[ss]
                      }
                    })), !Zs || "$user_state" in Es || "$user_state" in Ks || (Ks[Cw] = vw), !Zs || ("distinct_id" in os ? os[Ds] : Ks[Ds]) === ss && ("$user_state" in os ? os[Cw] : Ks[Cw]) === cs || (qJ.forEach((ss => delete Ks[ss])), "identified" === os.$user_state && "distinct_id" in os ? Ks.$user_id = os[Ds] : delete Ks.$user_id, "identified" !== os.$user_state && (delete Ks[Kw], delete Ks[qs]), delete Ks.__alias)
                  }
                  bs = aE(Ks, os)
                } else bs = aE(Es, Ks);
                return Gs() || xJ._set(ss, bs), bs
              } catch (ss) {}
              return null
            },
            _set(Gs, us, ns, cs, Es, Ks) {
              const bs = xJ._set(Gs, us, void 0, void 0, Ks);
              try {
                const os = CJ(us, ss);
                if (Object.keys(os).length) {
                  if (ws) {
                    const ws = QJ(Gs),
                      Zs = gJ(os, ss);
                    if (UJ._set(ws, Zs, ns, cs, Es, Ks), UJ._get(ws) !== JSON.stringify(Zs)) {
                      UJ._remove(ws, cs);
                      const ss = CJ(us);
                      return UJ._set(Gs, ss, ns, cs, Es, Ks), bs
                    }
                  }
                  UJ._set(Gs, os, ns, cs, Es, Ks)
                }
              } catch (ss) {
                xJ._error(ss)
              }
              return bs
            },
            _remove(ss, ws) {
              try {
                null == iw || iw.localStorage.removeItem(ss), UJ._remove(ss, ws), UJ._remove(QJ(ss), ws)
              } catch (ss) {
                xJ._error(ss)
              }
            }
          })
        }(ss.cookie_persisted_properties || [], ss.cookieWinsOnConflict, (() => !!this._disabled));
        let Gs, us = !1,
          ns = !1;
        const cs = ss.persistence.toLowerCase();
        return "localstorage" === cs && xJ._is_supported() ? (Gs = xJ, ns = !0) : "localstorage+cookie" === cs && ws._is_supported() ? (Gs = ws, ns = !0, us = !0) : "sessionstorage" === cs && OJ._is_supported() ? Gs = OJ : "memory" === cs ? Gs = FJ : "cookie" === cs && UJ._is_supported() ? (Gs = UJ, us = !0) : ws._is_supported() ? (Gs = ws, ns = !0, us = !0) : UJ._is_supported() ? (Gs = UJ, us = !0) : Gs = FJ, this._splitStorageEligible = ns, this._storesIdentityInCookie = us, Gs
      }
      _groupEntryName(ss) {
        return `${this._name}__${ss}`
      }
      _resolveSplitStorage(ss) {
        return this._splitStorageEligible && !!ss.split_storage
      }
      properties() {
        const ss = {};
        return YE(this.props, ((ws, Gs) => {
          const us = SK(Gs);
          if (!us || "event" === us.exposure) {
            var ns;
            if (null == us || null === (ns = us.shouldSkipFromEventProperties) || void 0 === ns ? void 0 : ns.call(us, ws)) return;
            ss[Gs] = ws
          }
        })), ss
      }
      load() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !ss) return;
        const ws = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          Gs = ws ? xJ._parse(this._name) : null;
        let us = {};
        if (ws) try {
          us = lJ(UJ._parse(this._name)), YE(us, ((ss, ws) => {
            (yG(ss) || OG(ss) || "" === ss) && delete us[ws]
          }))
        } catch (ss) {}
        const ns = this.Rx._parse(this._name);
        if (ns && (this.props = aE({}, ns)), this._splitStorage && this._loadGroupEntries(), ws && ns) {
          var cs, Es;
          const ss = null == Gs ? void 0 : Gs[Ds],
            ws = null !== (cs = null == Gs ? void 0 : Gs.$user_state) && void 0 !== cs ? cs : vw,
            Ks = ns[Ds],
            bs = null !== (Es = ns.$user_state) && void 0 !== Es ? Es : vw;
          if (Ks !== ss || bs !== ws) {
            this._cookieIdentityChangePending = !0, this._disabled || OJ._set(bj(this._name), !0);
            const Gs = aE({}, this.props);
            qJ.forEach((ss => delete Gs[ss])), "anonymous" !== bs || "identified" !== ws && "anonymous" !== us.$user_state && (yG(ss) || Ks === ss) || (Mj(Gs, us), delete Gs[qs]), this.props = Gs;
            const ns = new Set;
            qJ.forEach((ss => {
              var ws;
              const Gs = null === (ws = SK(ss)) || void 0 === ws ? void 0 : ws.storageGroup;
              Gs && ns.add(Gs)
            })), ns.forEach((ss => {
              if (this._disabled) return;
              const ws = {};
              YE(this.props, ((Gs, us) => {
                var ns;
                (null === (ns = SK(us)) || void 0 === ns ? void 0 : ns.storageGroup) === ss && (ws[us] = Gs)
              })), DG(ws) ? (xJ._remove(this._groupEntryName(ss)), this._slotState[ss] = {}) : xJ._set(this._groupEntryName(ss), ws) && (this._slotState[ss] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(ws, ss)
              })
            }))
          }
        }
        OJ._get(bj(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const ss of HK) {
          const ws = xJ._parse(this._groupEntryName(ss));
          if (ws && !DG(ws)) {
            const Gs = this._slotWriteState(ss);
            Gs.persisted = !0, this._mainCarriesGroupKey(ss) || (Gs.fingerprint = this._entryFingerprint(ws, ss)), this._groupEntryIsStale(ss, ws) || aE(this.props, ws)
          }
        }
      }
      _mainCarriesGroupKey(ss) {
        return Object.keys(this.props).some((ws => {
          var Gs;
          return (null === (Gs = SK(ws)) || void 0 === Gs ? void 0 : Gs.storageGroup) === ss
        }))
      }
      _groupEntryIsStale(ss, ws) {
        const Gs = Kj[ss];
        if (!Gs) return !1;
        const us = ws[Gs],
          ns = this.props[Gs];
        return eG(us) && eG(ns) && ns > us
      }
      refreshKey(ss) {
        var ws;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(ss)) return;
        const Gs = this._splitStorage ? null === (ws = SK(ss)) || void 0 === ws ? void 0 : ws.storageGroup : void 0,
          us = Gs ? xJ._parse(this._groupEntryName(Gs)) : this.Rx._parse(this._name);
        if (us && ss in us) this._setProp(ss, us[ss], !1);
        else {
          if (Gs) {
            const ws = this.Rx._parse(this._name);
            if (ws && ss in ws) return void this._setProp(ss, ws[ss], !1)
          }
          this._deleteProp(ss, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const ss = this._saveDebounceMs();
        ss > 0 ? yG(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), ss)) : this._writeNow()
      }
      flush() {
        yG(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !ss) return;
        ss || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || xj.forEach((ss => this.refreshKey(ss))));
        const ws = !ss && !this._storageMigrationInProgress;
        ws || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const Gs = !!ws && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && LE.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(Gs && this._crossTabFeatureFlagHandlers.forEach((ss => ss())));
        const us = this._writeEntry(this.Rx, this._name, this.props, Zj);
        "written" === us && this._rememberCurrentCookieProperties(this.props), "failed" !== us && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), Gs && this._crossTabFeatureFlagHandlers.forEach((ss => ss()))
      }
      _writeNowSplit() {
        const {
          main: ss,
          groups: ws
        } = this._partitionProps(), Gs = this._writeEntry(this.Rx, this._name, ss, Zj);
        "written" === Gs && this._rememberCurrentCookieProperties(ss), "failed" !== Gs && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), Uj.forEach((ss => {
          var ws;
          (null === (ws = SK(ss)) || void 0 === ws ? void 0 : ws.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(ss)
        })));
        for (const ns of HK) {
          var us;
          const ss = ws[ns];
          if (DG(ss) && !(null === (us = this._slotState[ns]) || void 0 === us ? void 0 : us.persisted)) {
            Uj.forEach((ss => {
              var ws;
              (null === (ws = SK(ss)) || void 0 === ws ? void 0 : ws.storageGroup) === ns && this._pendingCrossTabFeatureFlagChanges.delete(ss)
            }));
            continue
          }
          const Gs = this._writeEntry(xJ, this._groupEntryName(ns), ss, ns);
          "failed" !== Gs && Uj.forEach((ss => {
            const ws = SK(ss);
            (null == ws ? void 0 : ws.storageGroup) !== ns || "written" !== Gs && ws.volatile || this._pendingCrossTabFeatureFlagChanges.delete(ss)
          }))
        }
      }
      _partitionProps() {
        const ss = {},
          ws = {
            flags: {},
            surveys: {}
          };
        return YE(this.props, ((Gs, us) => {
          var ns;
          const cs = null === (ns = SK(us)) || void 0 === ns ? void 0 : ns.storageGroup;
          cs ? ws[cs][us] = Gs : ss[us] = Gs
        })), {
          main: ss,
          groups: ws
        }
      }
      _entryFingerprint(ss, ws) {
        if (ws === Zj) return JSON.stringify(ss) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const Gs = {};
        return YE(ss, ((ss, ws) => {
          var us;
          Gs[ws] = (null === (us = SK(ws)) || void 0 === us ? void 0 : us.volatile) ? "__volatile__" : ss
        })), JSON.stringify(Gs)
      }
      _writeEntry(ss, ws, Gs, us) {
        const ns = this._slotWriteState(us);
        if (us !== Zj && !ns.Gx && !yG(ns.fingerprint)) return "skipped";
        let cs;
        try {
          if (cs = this._entryFingerprint(Gs, us), cs === ns.fingerprint) return ns.Gx = !1, "skipped"
        } catch (ss) {
          cs = void 0
        }
        return ss._set(ws, Gs, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (ns.Gx = !1, us !== Zj && (ns.persisted = !0), yG(cs) || (ns.fingerprint = cs), this._splitStorageEligible && (ns.storageValue = xJ._get(ws)), "written") : (this._config.debug && LE.warn(`failed to persist storage entry "${ws}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: ss = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), yG(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.Rx._remove(this._name, !1), this.Rx._remove(this._name, !0), !ss && this._ownsSplitStorage)
          for (const ws of HK) xJ._remove(this._groupEntryName(ws));
        ss ? delete this._slotState[Zj] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(ss, ws, Gs) {
        if (rG(ss)) {
          this.syncCookieProperties(), yG(ws) && (ws = "None"), this._expire_days = yG(Gs) ? this._default_expiry : Gs;
          let us = !1;
          if (YE(ss, ((ss, Gs) => {
              this.props.hasOwnProperty(Gs) && this.props[Gs] !== ws || (this._setProp(Gs, ss), us = !0)
            })), us) return this.save(), !0
        }
        return !1
      }
      register(ss, ws) {
        if (rG(ss)) {
          this.syncCookieProperties(), this._expire_days = yG(ws) ? this._default_expiry : ws;
          let Gs = !1;
          if (YE(ss, ((ws, us) => {
              ss.hasOwnProperty(us) && (this.props[us] !== ws || rG(ws) || mG(ws)) && (this._setProp(us, ws), Gs = !0)
            })), Gs) return this.save(), !0
        }
        return !1
      }
      unregister(ss) {
        this.syncCookieProperties();
        const ws = "string" == typeof ss ? [ss] : ss;
        let Gs = !1;
        for (const us of ws) us in this.props && (this._deleteProp(us), Gs = !0);
        Gs && this.save()
      }
      update_campaign_params() {
        const ss = null == GG ? void 0 : GG.URL;
        if (ss === this._campaign_params_url) return;
        const ws = dK(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          Gs = !DG(XE(ws));
        return Gs && this.register(ws), this._campaign_params_url = ss, Gs ? ws : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const ss = null == GG ? void 0 : GG.referrer;
          return ss ? sj(ss) : {}
        }())
      }
      update_referrer_info() {
        var ss;
        this.register_once({
          $referrer: nj(),
          $referring_domain: (null == GG ? void 0 : GG.referrer) && (null === (ss = pK(GG.referrer)) || void 0 === ss ? void 0 : ss.host) || uj
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const ss = cj(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [yw]: this._storesIdentityInCookie ? {
            r: oj(ss.r),
            u: ss.u ? oj(ss.u) : void 0
          } : ss
        }, void 0)
      }
      get_initial_props() {
        const ss = {};
        YE([Dw, rw], (ws => {
          const Gs = this.props[ws];
          Gs && YE(Gs, (function(ws, Gs) {
            ss["$initial_" + kG(Gs)] = ws
          }))
        }));
        const ws = this.props[yw];
        if (ws) {
          const Gs = function(ss) {
            const ws = Ej(ss, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              Gs = {};
            return YE(ws, (function(ss, ws) {
              Gs[`$initial_${kG(ws)}`] = ss
            })), Gs
          }(ws, this._config.disable_capture_url_hashes);
          aE(ss, Gs)
        }
        return ss
      }
      safe_merge(ss) {
        return YE(this.props, (function(ws, Gs) {
          Gs in ss || (ss[Gs] = ws)
        })), ss
      }
      update_config(ss, ws, Gs) {
        const us = ss.persistence !== ws.persistence,
          ns = !((ss, ws) => {
            if (ss.length !== ws.length) return !1;
            const Gs = [...ss].sort(),
              us = [...ws].sort();
            return Gs.every(((ss, ws) => ss === us[ws]))
          })(ss.cookie_persisted_properties || [], ws.cookie_persisted_properties || []),
          cs = us || ns,
          Es = ss.cookieWinsOnConflict !== ws.cookieWinsOnConflict,
          Ks = ss.disable_persistence || !!Gs,
          bs = !!this._disabled && !Ks;
        Ks || this._syncCookieProperties(ws, bs), this._config = ss, !Ks && (us || ns || Es) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(gn(gn({}, ss), {}, {
          cookie_persisted_properties: ws.cookie_persisted_properties
        }), bs));
        const os = cs || Es ? this._buildStorage(ss) : this.Rx;
        this._truncateExistingPersonInfoForCookie();
        const Zs = this._resolveSplitStorage(ss),
          Us = cs || Zs !== this._splitStorage,
          Ps = !Ks && (Us || ss.cross_subdomain_cookie !== this._cross_subdomain || ss.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(bs);
        this._storageMigrationInProgress = Us;
        try {
          if (this._default_expiry = this._expire_days = ss.cookie_expiration, this.set_disabled(Ks), this.set_cross_subdomain(ss.cross_subdomain_cookie), this.set_secure(ss.secure_cookie), Us) {
            const ss = this.props;
            this.clear(), this.Rx = os, this._splitStorage = Zs, this.props = ss, this.save()
          } else Es && (this.Rx = os, Ks || (delete this._slotState[Zj], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, Ps && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const ss = this.props[yw];
        if (!this._storesIdentityInCookie || !rG(ss) || "string" != typeof ss.r) return;
        const ws = oj(ss.r),
          Gs = "string" == typeof ss.u ? oj(ss.u) : ss.u;
        ws === ss.r && Gs === ss.u || this._setProp(yw, gn(gn({}, ss), {}, {
          r: ws,
          u: Gs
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
      set_event_timer(ss, ws) {
        const Gs = this.props.__timers || {};
        Gs[ss] = ws, this._setProp(Ts, Gs), this.save()
      }
      remove_event_timer(ss) {
        const ws = this.props.__timers || {},
          Gs = ws[ss];
        return yG(Gs) || (delete ws[ss], this._setProp(Ts, ws), this.save()), Gs
      }
      get_property(ss) {
        return this.props[ss]
      }
      set_property(ss, ws) {
        this._setProp(ss, ws), this.save()
      }
      _setProp(ss, ws) {
        let Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var us;
        const ns = this.props[ss];
        this.props[ss] = ws, Gs && ("distinct_id" !== ss && "$user_state" !== ss || ns === ws || (this._localIdentityChangePending = !0), qj(ss) && !kj(ns, ws) && this._metaIdentifierChangePending.add(ss), this._markPendingCrossTabFeatureFlagChanges(ss, ns, ws), (null === (us = SK(ss)) || void 0 === us ? void 0 : us.volatile) || this._markGroupDirty(ss))
      }
      _deleteProp(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[ss], ws && (Pj(ss) && this._setCrossTabFeatureFlagChangesPending(ss, !0), qj(ss) && this._metaIdentifierChangePending.add(ss), this._markGroupDirty(ss))
      }
      _markGroupDirty(ss) {
        var ws;
        const Gs = null === (ws = SK(ss)) || void 0 === ws ? void 0 : ws.storageGroup;
        Gs && (this._slotWriteState(Gs).Gx = !0)
      }
      _slotWriteState(ss) {
        return this._slotState[ss] || (this._slotState[ss] = {})
      }
    };
    const Cj = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      mj = "events",
      gj = "cancelEvents",
      rj = "popover",
      Dj = "api",
      yj = "widget",
      Fj = "survey shown",
      zj = "survey dismissed",
      Oj = "survey sent",
      Ij = "$survey_id",
      ej = "$survey_iteration",
      Bj = "$survey_last_seen_date",
      Hj = "popover",
      Tj = "inline";

    function hj(ss) {
      let ws = !0;
      return {
        dispose() {
          if (ws) {
            ws = !1;
            const Gs = ss();
            Gs && gG(Gs.then) && Gs.then(void 0, (() => {}))
          }
        }
      }
    }
    const Sj = "product tour shown",
      tj = "$product_tour_last_seen_date",
      Rj = "$product_tour_type",
      Wj = pE("[RateLimiter]");
    var Vj = class {
      constructor(ss) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = ss => {
          const ws = ss.text;
          if (ws && ws.length) try {
            (JSON.parse(ws).quota_limited || []).forEach((ss => {
              Wj.info(`${ss||"events"} is quota limited.`), this.serverLimits[ss] = (new Date).getTime() + 6e4
            }))
          } catch (ss) {
            return void Wj.warn(`could not rate limit - continuing. Error: "${null==ss?void 0:ss.message}"`, {
              text: ws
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
        var ws, Gs, us;
        const {
          captureEventsBurstLimit: ns,
          captureEventsPerSecond: cs
        } = this, Es = (new Date).getTime(), Ks = null !== (ws = null === (Gs = this.instance.persistence) || void 0 === Gs ? void 0 : Gs.get_property("$capture_rate_limit")) && void 0 !== ws ? ws : {
          tokens: ns,
          last: Es
        };
        Ks.tokens += (Es - Ks.last) / 1e3 * cs, Ks.last = Es, Ks.tokens > ns && (Ks.tokens = ns);
        const bs = 1 > Ks.tokens;
        if (bs || ss || (Ks.tokens = Math.max(0, Ks.tokens - 1)), bs && !ss) {
          const ss = (eG(Ks.dropped) ? Ks.dropped : 0) + 1;
          Ks.dropped = ss, !this.lastEventRateLimited && this._captureWarning(ss) && (Ks.dropped = 0)
        }
        return this.lastEventRateLimited = bs, null === (us = this.instance.persistence) || void 0 === us || us.set_property("$capture_rate_limit", Ks), {
          isRateLimited: bs,
          remainingTokens: Ks.tokens
        }
      }
      _isPropertyAllowed(ss) {
        const ws = this.instance.config.property_denylist;
        return !mG(ws) || !ws.includes(ss)
      }
      _triggeringPage() {
        var ss;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == uG ? void 0 : uG.pathname)) return `${null!==(ss=uG.origin)&&void 0!==ss?ss:""}${uG.pathname}`
      }
      _captureWarning(ss) {
        var ws, Gs;
        const {
          captureEventsBurstLimit: us,
          captureEventsPerSecond: ns
        } = this, cs = this._triggeringPage(), Es = this._isPropertyAllowed("$session_id") ? null === (ws = (Gs = this.instance).get_session_id) || void 0 === ws ? void 0 : ws.call(Gs) : void 0, Ks = [`${ss} event(s) dropped since the last warning`, cs ? `triggered on ${cs}` : void 0, Es ? `session ${Es}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${Ks}. Config is set to ${ns} events per second and ${us} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(ss) {
        const ws = this.serverLimits[ss || "events"] || !1;
        return !1 !== ws && (new Date).getTime() < ws
      }
    };
    const Lj = pE("[RemoteConfig]");
    var pj = class {
      constructor(ss) {
        this._instance = ss
      }
      get remoteConfig() {
        var ss;
        return null === (ss = bG._POSTHOG_REMOTE_CONFIG) || void 0 === ss || null === (ss = ss[this._instance.config.token]) || void 0 === ss ? void 0 : ss.config
      }
      _loadRemoteConfigJs(ss) {
        var ws, Gs, us;
        (null === (ws = bG.__PosthogExtensions__) || void 0 === ws ? void 0 : ws.loadExternalDependency) ? null === (Gs = bG.__PosthogExtensions__) || void 0 === Gs || null === (us = Gs.loadExternalDependency) || void 0 === us || us.call(Gs, this._instance, "remote-config", (() => ss(this.remoteConfig))): ss()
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
          if (this.remoteConfig) return Lj.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void Lj.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((ss => {
            if (!ss) return Lj.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((ss => {
              this._onRemoteConfig(ss.json, ss)
            }));
            this._onRemoteConfig(ss)
          }))
        } catch (us) {
          Lj.error("Error loading remote config", us), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(ss, ws) {
        !ss && ws && (0 === ws.statusCode ? ws.error || Lj.warn("Failed to fetch remote config from PostHog.") : Lj.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(ss ? {
            ok: !0,
            config: ss
          } : {
            ok: !1
          })
        } catch (ss) {
          Lj.error("Error applying remote config", ss)
        }
        if (!1 !== (null == ss ? void 0 : ss.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var Gs;
          null === (Gs = this._instance.featureFlags) || void 0 === Gs || Gs.ensureFlagsLoaded()
        } catch (ss) {
          Lj.error("Error loading feature flags", ss)
        }
      }
    };
    var vj = Uint8Array,
      Yj = Uint16Array,
      aj = Uint32Array,
      fj = new vj([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      Nj = new vj([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      Xj = new vj([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      Aj = function(ss, ws) {
        for (var Gs = new Yj(31), us = 0; 31 > us; ++us) Gs[us] = ws += 1 << ss[us - 1];
        var ns = new aj(Gs[30]);
        for (us = 1; 30 > us; ++us)
          for (var cs = Gs[us]; Gs[us + 1] > cs; ++cs) ns[cs] = cs - Gs[us] << 5 | us;
        return [Gs, ns]
      },
      dj = Aj(fj, 2),
      ij = dj[1];
    dj[0][28] = 258, ij[258] = 28;
    for (var sb = Aj(Nj, 0)[1], wb = new Yj(32768), Gb = 0; 32768 > Gb; ++Gb) {
      var ub = (43690 & Gb) >>> 1 | (21845 & Gb) << 1;
      wb[Gb] = ((65280 & (ub = (61680 & (ub = (52428 & ub) >>> 2 | (13107 & ub) << 2)) >>> 4 | (3855 & ub) << 4)) >>> 8 | (255 & ub) << 8) >>> 1
    }
    var nb = function(ss, ws, Gs) {
        for (var us = ss.length, ns = 0, cs = new Yj(ws); us > ns; ++ns) ++cs[ss[ns] - 1];
        var Es, Ks = new Yj(ws);
        for (ns = 0; ws > ns; ++ns) Ks[ns] = Ks[ns - 1] + cs[ns - 1] << 1;
        if (Gs) {
          Es = new Yj(1 << ws);
          var bs = 15 - ws;
          for (ns = 0; us > ns; ++ns)
            if (ss[ns])
              for (var os = ns << 4 | ss[ns], Zs = ws - ss[ns], Us = Ks[ss[ns] - 1]++ << Zs, Ps = Us | (1 << Zs) - 1; Ps >= Us; ++Us) Es[wb[Us] >>> bs] = os
        } else
          for (Es = new Yj(us), ns = 0; us > ns; ++ns) Es[ns] = wb[Ks[ss[ns] - 1]++] >>> 15 - ss[ns];
        return Es
      },
      cb = new vj(288);
    for (Gb = 0; 144 > Gb; ++Gb) cb[Gb] = 8;
    for (Gb = 144; 256 > Gb; ++Gb) cb[Gb] = 9;
    for (Gb = 256; 280 > Gb; ++Gb) cb[Gb] = 7;
    for (Gb = 280; 288 > Gb; ++Gb) cb[Gb] = 8;
    var Eb = new vj(32);
    for (Gb = 0; 32 > Gb; ++Gb) Eb[Gb] = 5;
    var Jb = nb(cb, 9, 0),
      Kb = nb(Eb, 5, 0),
      jb = function(ss) {
        return (ss / 8 | 0) + (7 & ss && 1)
      },
      bb = function(ss, ws, Gs) {
        (null == ws || 0 > ws) && (ws = 0), (null == Gs || Gs > ss.length) && (Gs = ss.length);
        var us = new(ss instanceof Yj ? Yj : ss instanceof aj ? aj : vj)(Gs - ws);
        return us.set(ss.subarray(ws, Gs)), us
      },
      ob = function(ss, ws, Gs) {
        var us = ws / 8 | 0;
        ss[us] |= Gs <<= 7 & ws, ss[us + 1] |= Gs >>> 8
      },
      Zb = function(ss, ws, Gs) {
        var us = ws / 8 | 0;
        ss[us] |= Gs <<= 7 & ws, ss[us + 1] |= Gs >>> 8, ss[us + 2] |= Gs >>> 16
      },
      Ub = function(ss, ws) {
        for (var Gs = [], us = 0; ss.length > us; ++us) ss[us] && Gs.push({
          s: us,
          f: ss[us]
        });
        var ns = Gs.length,
          cs = Gs.slice();
        if (!ns) return [new vj(0), 0];
        if (1 == ns) {
          var Es = new vj(Gs[0].s + 1);
          return Es[Gs[0].s] = 1, [Es, 1]
        }
        Gs.sort((function(ss, ws) {
          return ss.f - ws.f
        })), Gs.push({
          s: -1,
          f: 25001
        });
        var Ks = Gs[0],
          bs = Gs[1],
          os = 0,
          Zs = 1,
          Us = 2;
        for (Gs[0] = {
            s: -1,
            f: Ks.f + bs.f,
            l: Ks,
            r: bs
          }; Zs != ns - 1;) Ks = Gs[Gs[Us].f > Gs[os].f ? os++ : Us++], bs = Gs[os != Zs && Gs[Us].f > Gs[os].f ? os++ : Us++], Gs[Zs++] = {
          s: -1,
          f: Ks.f + bs.f,
          l: Ks,
          r: bs
        };
        var Ps = cs[0].s;
        for (us = 1; ns > us; ++us) cs[us].s > Ps && (Ps = cs[us].s);
        var xs = new Yj(Ps + 1),
          qs = Pb(Gs[Zs - 1], xs, 0);
        if (qs > ws) {
          us = 0;
          var ks = 0,
            Qs = qs - ws,
            Ms = 1 << Qs;
          for (cs.sort((function(ss, ws) {
              return xs[ws.s] - xs[ss.s] || ss.f - ws.f
            })); ns > us; ++us) {
            var ls = cs[us].s;
            if (ws >= xs[ls]) break;
            ks += Ms - (1 << qs - xs[ls]), xs[ls] = ws
          }
          for (ks >>>= Qs; ks > 0;) {
            var Cs = cs[us].s;
            ws > xs[Cs] ? ks -= 1 << ws - xs[Cs]++ - 1 : ++us
          }
          for (; us >= 0 && ks; --us) {
            var ms = cs[us].s;
            xs[ms] == ws && (--xs[ms], ++ks)
          }
          qs = ws
        }
        return [new vj(xs), qs]
      },
      Pb = function(ss, ws, Gs) {
        return -1 == ss.s ? Math.max(Pb(ss.l, ws, Gs + 1), Pb(ss.r, ws, Gs + 1)) : ws[ss.s] = Gs
      },
      xb = function(ss) {
        for (var ws = ss.length; ws && !ss[--ws];);
        for (var Gs = new Yj(++ws), us = 0, ns = ss[0], cs = 1, Es = function(ss) {
            Gs[us++] = ss
          }, Ks = 1; ws >= Ks; ++Ks)
          if (ss[Ks] == ns && Ks != ws) ++cs;
          else {
            if (!ns && cs > 2) {
              for (; cs > 138; cs -= 138) Es(32754);
              cs > 2 && (Es(cs > 10 ? cs - 11 << 5 | 28690 : cs - 3 << 5 | 12305), cs = 0)
            } else if (cs > 3) {
              for (Es(ns), --cs; cs > 6; cs -= 6) Es(8304);
              cs > 2 && (Es(cs - 3 << 5 | 8208), cs = 0)
            }
            for (; cs--;) Es(ns);
            cs = 1, ns = ss[Ks]
          } return [Gs.subarray(0, us), ws]
      },
      qb = function(ss, ws) {
        for (var Gs = 0, us = 0; ws.length > us; ++us) Gs += ss[us] * ws[us];
        return Gs
      },
      kb = function(ss, ws, Gs) {
        var us = Gs.length,
          ns = jb(ws + 2);
        ss[ns] = 255 & us, ss[ns + 1] = us >>> 8, ss[ns + 2] = 255 ^ ss[ns], ss[ns + 3] = 255 ^ ss[ns + 1];
        for (var cs = 0; us > cs; ++cs) ss[ns + cs + 4] = Gs[cs];
        return 8 * (ns + 4 + us)
      },
      Qb = function(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os, Zs) {
        ob(ws, Zs++, Gs), ++ns[256];
        for (var Us = Ub(ns, 15), Ps = Us[0], xs = Us[1], qs = Ub(cs, 15), ks = qs[0], Qs = qs[1], Ms = xb(Ps), ls = Ms[0], Cs = Ms[1], ms = xb(ks), gs = ms[0], rs = ms[1], Ds = new Yj(19), ys = 0; ls.length > ys; ++ys) Ds[31 & ls[ys]]++;
        for (ys = 0; gs.length > ys; ++ys) Ds[31 & gs[ys]]++;
        for (var Fs = Ub(Ds, 7), zs = Fs[0], Os = Fs[1], Is = 19; Is > 4 && !zs[Xj[Is - 1]]; --Is);
        var es, Bs, Hs, Ts, hs = os + 5 << 3,
          Ss = qb(ns, cb) + qb(cs, Eb) + Es,
          ts = qb(ns, Ps) + qb(cs, ks) + Es + 14 + 3 * Is + qb(Ds, zs) + (2 * Ds[16] + 3 * Ds[17] + 7 * Ds[18]);
        if (Ss >= hs && ts >= hs) return kb(ws, Zs, ss.subarray(bs, bs + os));
        if (ob(ws, Zs, 1 + (Ss > ts)), Zs += 2, Ss > ts) {
          es = nb(Ps, xs, 0), Bs = Ps, Hs = nb(ks, Qs, 0), Ts = ks;
          var Rs = nb(zs, Os, 0);
          for (ob(ws, Zs, Cs - 257), ob(ws, Zs + 5, rs - 1), ob(ws, Zs + 10, Is - 4), Zs += 14, ys = 0; Is > ys; ++ys) ob(ws, Zs + 3 * ys, zs[Xj[ys]]);
          Zs += 3 * Is;
          for (var Ws = [ls, gs], Vs = 0; 2 > Vs; ++Vs) {
            var Ls = Ws[Vs];
            for (ys = 0; Ls.length > ys; ++ys) ob(ws, Zs, Rs[ps = 31 & Ls[ys]]), Zs += zs[ps], ps > 15 && (ob(ws, Zs, Ls[ys] >>> 5 & 127), Zs += Ls[ys] >>> 12)
          }
        } else es = Jb, Bs = cb, Hs = Kb, Ts = Eb;
        for (ys = 0; Ks > ys; ++ys)
          if (us[ys] > 255) {
            var ps;
            Zb(ws, Zs, es[257 + (ps = us[ys] >>> 18 & 31)]), Zs += Bs[ps + 257], ps > 7 && (ob(ws, Zs, us[ys] >>> 23 & 31), Zs += fj[ps]);
            var vs = 31 & us[ys];
            Zb(ws, Zs, Hs[vs]), Zs += Ts[vs], vs > 3 && (Zb(ws, Zs, us[ys] >>> 5 & 8191), Zs += Nj[vs])
          } else Zb(ws, Zs, es[us[ys]]), Zs += Bs[us[ys]];
        return Zb(ws, Zs, es[256]), Zs + Bs[256]
      },
      Mb = new aj([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      lb = (new vj(0), function() {
        for (var ss = new aj(256), ws = 0; 256 > ws; ++ws) {
          for (var Gs = ws, us = 9; --us;) Gs = (1 & Gs && 3988292384) ^ Gs >>> 1;
          ss[ws] = Gs
        }
        return ss
      }()),
      Cb = function(ss, ws, Gs) {
        for (; Gs; ++ws) ss[ws] = Gs, Gs >>>= 8
      };
    const mb = !!cG || !!nG,
      gb = new WeakMap,
      rb = "text/plain";
    let Db = 0,
      yb = !1;
    const Fb = (ss, ws) => {
        const [Gs, us] = ss.split("#"), [ns, cs] = Gs.split("?");
        if (!cs) return ss;
        const Es = cs.split("&").filter((ss => ss.split("=")[0] !== ws)).join("&");
        return `${ns}${Es?`?${Es}`:""}${us?`#${us}`:""}`
      },
      zb = function(ss, ws) {
        let Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var us;
        const [ns, cs] = ss.split("?"), Es = gn({}, ws), Ks = null !== (us = null == cs ? void 0 : cs.split("&").map((ss => {
          var ws;
          const [us, ns] = ss.split("="), cs = Gs && null !== (ws = Es[us]) && void 0 !== ws ? ws : ns;
          return delete Es[us], `${us}=${cs}`
        }))) && void 0 !== us ? us : [], bs = function(ss) {
          let ws, Gs, us = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const ns = [];
          return YE(ss, (function(ss, us) {
            yG(ss) || yG(us) || "undefined" === us || (ws = encodeURIComponent((ss => ss instanceof File)(ss) ? ss.name : ss.toString()), Gs = encodeURIComponent(us), ns[ns.length] = Gs + "=" + ws)
          })), ns.join(us)
        }(Es);
        return bs && Ks.push(bs), Ks.length > 0 ? `${ns}?${Ks.join("&")}` : ns
      },
      Ob = ss => {
        if (ss._encodedBody) return ss._encodedBody;
        const {
          data: ws,
          compression: Gs
        } = ss;
        if (!ws) return;
        if (Gs === Cj.GZipJS) {
          const ss = function(ss, ws) {
            void 0 === ws && (ws = {});
            var Gs = function() {
                var ss = 4294967295;
                return {
                  p(ws) {
                    for (var Gs = ss, us = 0; ws.length > us; ++us) Gs = lb[255 & Gs ^ ws[us]] ^ Gs >>> 8;
                    ss = Gs
                  },
                  d: () => 4294967295 ^ ss
                }
              }(),
              us = ss.length;
            Gs.p(ss);
            var ns, cs, Es, Ks, bs = (Ks = 10 + ((ns = ws).filename && ns.filename.length + 1 || 0), function(ss, ws, Gs, us, ns, cs) {
                var Es = ss.length,
                  Ks = new vj(us + Es + 5 * (1 + Math.floor(Es / 7e3)) + 8),
                  bs = Ks.subarray(us, Ks.length - 8),
                  os = 0;
                if (!ws || 8 > Es)
                  for (var Zs = 0; Es >= Zs; Zs += 65535) {
                    var Us = Zs + 65535;
                    Es > Us ? os = kb(bs, os, ss.subarray(Zs, Us)) : (bs[Zs] = cs, os = kb(bs, os, ss.subarray(Zs, Es)))
                  } else {
                    for (var Ps = Mb[ws - 1], xs = Ps >>> 13, qs = 8191 & Ps, ks = (1 << Gs) - 1, Qs = new Yj(32768), Ms = new Yj(ks + 1), ls = Math.ceil(Gs / 3), Cs = 2 * ls, ms = function(ws) {
                        return (ss[ws] ^ ss[ws + 1] << ls ^ ss[ws + 2] << Cs) & ks
                      }, gs = new aj(25e3), rs = new Yj(288), Ds = new Yj(32), ys = 0, Fs = 0, zs = (Zs = 0, 0), Os = 0, Is = 0; Es > Zs; ++Zs) {
                      var es = ms(Zs),
                        Bs = 32767 & Zs,
                        Hs = Ms[es];
                      if (Qs[Bs] = Hs, Ms[es] = Bs, Zs >= Os) {
                        var Ts = Es - Zs;
                        if ((ys > 7e3 || zs > 24576) && Ts > 423) {
                          os = Qb(ss, bs, 0, gs, rs, Ds, Fs, zs, Is, Zs - Is, os), zs = ys = Fs = 0, Is = Zs;
                          for (var hs = 0; 286 > hs; ++hs) rs[hs] = 0;
                          for (hs = 0; 30 > hs; ++hs) Ds[hs] = 0
                        }
                        var Ss = 2,
                          ts = 0,
                          Rs = qs,
                          Ws = Bs - Hs & 32767;
                        if (Ts > 2 && es == ms(Zs - Ws))
                          for (var Vs = Math.min(xs, Ts) - 1, Ls = Math.min(32767, Zs), ps = Math.min(258, Ts); Ls >= Ws && --Rs && Bs != Hs;) {
                            if (ss[Zs + Ss] == ss[Zs + Ss - Ws]) {
                              for (var vs = 0; ps > vs && ss[Zs + vs] == ss[Zs + vs - Ws]; ++vs);
                              if (vs > Ss) {
                                if (Ss = vs, ts = Ws, vs > Vs) break;
                                var Ys = Math.min(Ws, vs - 2),
                                  as = 0;
                                for (hs = 0; Ys > hs; ++hs) {
                                  var fs = Zs - Ws + hs + 32768 & 32767,
                                    Ns = fs - Qs[fs] + 32768 & 32767;
                                  Ns > as && (as = Ns, Hs = fs)
                                }
                              }
                            }
                            Ws += (Bs = Hs) - (Hs = Qs[Bs]) + 32768 & 32767
                          }
                        if (ts) {
                          gs[zs++] = 268435456 | ij[Ss] << 18 | sb[ts];
                          var Xs = 31 & ij[Ss],
                            As = 31 & sb[ts];
                          Fs += fj[Xs] + Nj[As], ++rs[257 + Xs], ++Ds[As], Os = Zs + Ss, ++ys
                        } else gs[zs++] = ss[Zs], ++rs[ss[Zs]]
                      }
                    }
                    os = Qb(ss, bs, cs, gs, rs, Ds, Fs, zs, Is, Zs - Is, os)
                  }
                return bb(Ks, 0, us + jb(os) + 8)
              }(cs = ss, null == (Es = ws).level ? 6 : Es.level, null == Es.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(cs.length)))) : 12 + Es.mem, Ks, 0, !0)),
              os = bs.length;
            return function(ss, ws) {
              var Gs = ws.filename;
              if (ss[0] = 31, ss[1] = 139, ss[2] = 8, ss[8] = 2 > ws.level ? 4 : 9 == ws.level ? 2 : 0, ss[9] = 3, 0 != ws.mtime && Cb(ss, 4, Math.floor(new Date(ws.mtime || Date.now()) / 1e3)), Gs) {
                ss[3] = 8;
                for (var us = 0; Gs.length >= us; ++us) ss[us + 10] = Gs.charCodeAt(us)
              }
            }(bs, ws), Cb(bs, os - 8, Gs.d()), Cb(bs, os - 4, us), bs
          }(function(ss) {
            var ws = ss.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(ss);
            for (var Gs = new vj(ss.length + (ss.length >>> 1)), us = 0, ns = function(ss) {
                Gs[us++] = ss
              }, cs = 0; ws > cs; ++cs) {
              if (us + 5 > Gs.length) {
                var Es = new vj(us + 8 + (ws - cs << 1));
                Es.set(Gs), Gs = Es
              }
              var Ks = ss.charCodeAt(cs);
              128 > Ks ? ns(Ks) : 2048 > Ks ? (ns(192 | Ks >>> 6), ns(128 | 63 & Ks)) : Ks > 55295 && 57344 > Ks ? (ns(240 | (Ks = 65536 + (1047552 & Ks) | 1023 & ss.charCodeAt(++cs)) >>> 18), ns(128 | Ks >>> 12 & 63), ns(128 | Ks >>> 6 & 63), ns(128 | 63 & Ks)) : (ns(224 | Ks >>> 12), ns(128 | Ks >>> 6 & 63), ns(128 | 63 & Ks))
            }
            return bb(Gs, 0, us)
          }(LK(ws)), {
            mtime: 0
          });
          return {
            contentType: rb,
            body: ss.buffer.slice(ss.byteOffset, ss.byteOffset + ss.byteLength),
            estimatedSize: ss.byteLength
          }
        }
        if (Gs === Cj.Base64) {
          const ss = function(ss) {
              return ss ? btoa(encodeURIComponent(ss).replace(/%([0-9A-F]{2})/g, ((ss, ws) => String.fromCharCode(parseInt(ws, 16))))) : ss
            }(LK(ws)),
            Gs = (ss => "data=" + encodeURIComponent("string" == typeof ss ? ss : LK(ss)))(ss);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: Gs,
            estimatedSize: new Blob([Gs]).size
          }
        }
        const us = LK(ws);
        return {
          contentType: "application/json",
          body: us,
          estimatedSize: new Blob([us]).size
        }
      },
      Ib = ss => {
        const ws = () => "sendBeacon" === ss.transport ? {
          url: zb(ss.url, {
            compression: Cj.Base64
          }),
          encodedBody: Ob(gn(gn({}, ss), {}, {
            compression: Cj.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: Fb(ss.url, "compression"),
          encodedBody: Ob(gn(gn({}, ss), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let Gs;
        try {
          Gs = Ob(ss)
        } catch (Gs) {
          if (rc(ss.compression, vK(ss.url, "compression"))) return LE.error("Failed to gzip request body, sending uncompressed payload", Gs), ws();
          throw Gs
        }
        return Gs && rc(ss.compression, vK(ss.url, "compression")) && !((us = Gs.body) instanceof ArrayBuffer ? gc(new Uint8Array(us)) : ArrayBuffer.isView(us) && gc(new Uint8Array(us.buffer, us.byteOffset, us.byteLength))) ? (yb = !0, ws()) : {
          url: ss.url,
          encodedBody: Gs
        };
        var us
      },
      eb = ss => {
        try {
          return Ib(ss)
        } catch (cs) {
          var ws;
          return LE.error(cs), void(null === (ws = ss.callback) || void 0 === ws || ws.call(ss, {
            statusCode: 0,
            error: cs
          }))
        }
      },
      Bb = function() {
        var ss = aG((function*(ss) {
          const ws = yield function(ss) {
            return Ic.apply(this, arguments)
          }(LK(ss.data), cs.DEBUG, {
            rethrow: !0
          });
          if (!ws) return ss;
          const Gs = yield ws.arrayBuffer();
          return gn(gn({}, ss), {}, {
            _encodedBody: {
              contentType: rb,
              body: Gs,
              estimatedSize: Gs.byteLength
            }
          })
        }));
        return function(ws) {
          return ss.apply(this, arguments)
        }
      }(),
      Hb = /Failed to fetch|NetworkError|Load failed/i,
      Tb = ss => "TypeError" === (null == ss ? void 0 : ss.name) && Hb.test((null == ss ? void 0 : ss.message) || ""),
      hb = ss => {
        try {
          const ws = function(ss) {
            let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof ss || !ss) return;
            const Gs = ss.trim(),
              us = /^\d+\s*,/.test(Gs) ? Gs.slice(0, Gs.indexOf(",")).trim() : Gs;
            if (/^\d+$/.test(us)) {
              const ss = 1e3 * Math.min(Number(us), 300);
              return ss > 0 ? ss : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(us)) return;
            const ns = /^\w{3} \w{3} /.test(us) ? us + " GMT" : us,
              cs = Date.parse(ns) - ws;
            return Number.isFinite(cs) && cs > 0 ? Math.min(cs, Kn) : void 0
          }(ss());
          return yG(ws) ? void 0 : Math.min(ws, 3e4)
        } catch (ss) {
          return
        }
      },
      Sb = ss => {
        const ws = eb(ss);
        if (!ws) return;
        const Gs = new cG;
        gb.set(Gs, !0);
        const {
          url: us,
          encodedBody: ns
        } = ws;
        Gs.open(ss.method || "GET", us, !0);
        const {
          contentType: cs,
          body: Es
        } = null != ns ? ns : {};
        YE(ss.headers, (function(ss, ws) {
          Gs.setRequestHeader(ws, ss)
        })), cs && Gs.setRequestHeader("Content-Type", cs), ss.timeout && (Gs.timeout = ss.timeout), Gs.onreadystatechange = () => {
          if (4 === Gs.readyState) {
            var ws;
            const us = {
              statusCode: Gs.status,
              text: Gs.responseText
            };
            if (200 === Gs.status) try {
              us.json = JSON.parse(Gs.responseText)
            } catch (ss) {}
            null === (ws = ss.callback) || void 0 === ws || ws.call(ss, us, hb((() => Gs.getResponseHeader("Retry-After"))))
          }
        }, Gs.send(Es)
      },
      tb = ss => {
        const ws = eb(ss);
        if (!ws) return;
        const {
          url: Gs,
          encodedBody: us
        } = ws, {
          contentType: ns,
          body: cs,
          estimatedSize: Es
        } = null != us ? us : {}, Ks = new Headers;
        YE(ss.headers, (function(ss, ws) {
          Ks.append(ws, ss)
        })), ns && Ks.append("Content-Type", ns);
        let bs = null,
          os = !1;
        if (EG) {
          const ws = new EG;
          bs = {
            signal: ws.signal,
            timeout: setTimeout((() => {
              os = !0;
              try {
                ws.abort(Un("AbortError", "PostHog request timed out" + ((Gs = ss.timeout) ? ` after ${Gs}ms` : "")))
              } catch (ss) {
                Us(ss)
              }
              var Gs
            }), ss.timeout)
          }
        }
        let Zs = !1;
        const Us = ws => {
          var Gs;
          Zs || (Zs = !0, os && "AbortError" === (null == ws ? void 0 : ws.name) || Tb(ws) ? LE.warn(ws) : LE.error(ws), null === (Gs = ss.callback) || void 0 === Gs || Gs.call(ss, {
            statusCode: 0,
            error: ws
          }))
        };
        let Ps = 0;
        const xs = () => {
          Db -= Ps, Ps = 0, bs && clearTimeout(bs.timeout)
        };
        try {
          const ws = gn({
              method: (null == ss ? void 0 : ss.method) || "GET",
              headers: Ks,
              referrerPolicy: "strict-origin",
              body: cs,
              signal: null == bs ? void 0 : bs.signal
            }, ss.fetchOptions),
            us = null != Es ? Es : yG(cs) ? 0 : void 0;
          ws.keepalive = "POST" === ws.method && !ss._keepaliveDisabled && !1 !== ws.keepalive && ws.body === cs && !yG(us) && us >= 0 && 52428.8 > Db + us, ws.keepalive && (Ps = us, Db += Ps), nG(Gs, ws).then((ws => ws.text().then((Gs => {
            var us;
            if (Zs) return;
            const ns = {
              statusCode: ws.status,
              text: Gs
            };
            if (200 === ws.status) try {
              ns.json = JSON.parse(Gs)
            } catch (ss) {
              LE.error(ss)
            }
            Zs = !0, xs(), null === (us = ss.callback) || void 0 === us || us.call(ss, ns, hb((() => ws.headers.get("Retry-After"))))
          })))).catch((ss => {
            xs(), Us(ss)
          })).finally(xs)
        } catch (ss) {
          xs(), Us(ss)
        }
      },
      Rb = ss => {
        try {
          var ws;
          const {
            url: Gs,
            encodedBody: us
          } = Ib(ss), {
            contentType: ns,
            body: cs,
            estimatedSize: Es
          } = null != us ? us : {};
          if (!cs) return;
          const Ks = cs instanceof Blob ? cs : new Blob([cs], {
            type: ns
          });
          if (wG.sendBeacon(Gs, Ks)) return;
          const bs = mG(ss.data) ? ss.data : null === (ws = ss.data) || void 0 === ws ? void 0 : ws.batch;
          if (mG(bs) && bs.length > 1 && (null != Es ? Es : 0) > 16384) {
            const ws = Math.ceil(bs.length / 2),
              Gs = ws => mG(ss.data) ? ws : gn(gn({}, ss.data), {}, {
                batch: ws
              });
            return Rb(gn(gn({}, ss), {}, {
              data: Gs(bs.slice(0, ws))
            })), void Rb(gn(gn({}, ss), {}, {
              data: Gs(bs.slice(ws))
            }))
          }
          LE.warn(`Beacon of ~${null!=Es?Es:0} bytes was rejected by the browser, falling back to ${nG?"fetch":"XHR"}`), nG ? tb(gn(gn({}, ss), {}, {
            _keepaliveDisabled: !0
          })) : Sb(ss)
        } catch (ss) {
          LE.warn("Beacon send failed", ss)
        }
      },
      Wb = (ss, ws, Gs, us) => {
        const ns = "query" === us ? "POST" === ws ? "sent_at" : "_" : void 0;
        return zb(Gs === Cj.GZipJS ? Fb(ss, "compression") : ss, gn(gn({}, ns ? {
          [ns]: Date.now().toString()
        } : {}), Gs === Cj.GZipJS ? {} : {
          compression: Gs
        }))
      },
      Vb = (() => {
        const ss = [];
        return nG && ss.push({
          transport: "fetch",
          method: tb
        }), cG && ss.push({
          transport: "XHR",
          method: Sb
        }), (null == wG ? void 0 : wG.sendBeacon) && ss.push({
          transport: "sendBeacon",
          method: Rb
        }), ss
      })();
    let Lb = !mb && -1 === (null == KG ? void 0 : KG.indexOf("MSIE")) && -1 === (null == KG ? void 0 : KG.indexOf("Mozilla"));

    function pb(ss, ws, Gs) {
      var us, ns, cs;
      Gs && (ws = gn(gn({}, ws), {}, {
        callback: ss => Gs(ss)
      })), ss.__loaded ? Lb ? ss.__request_queue.push(ws) : ss.rateLimiter.isServerRateLimited(ws.batchKey) ? ws.fireCallbackOnDrop && (null === (ns = ws.callback) || void 0 === ns || ns.call(ws, {
        statusCode: 429
      })) : (ws.transport = ws.transport || ss.config.api_transport, ws.headers = gn(gn({}, ss.config.request_headers), ws.headers), ws.compression = "best-available" === ws.compression ? null !== (us = ss.compression) && void 0 !== us ? us : ws.compressionFallback : ws.compression, (yG(ss.config.disable_beacon) ? ss.config.__preview_disable_beacon : ss.config.disable_beacon) && (ws.disableTransport = ["sendBeacon"]), ws.fetchOptions = ws.fetchOptions || ss.config.fetch_options, ((ss, ws) => {
        var Gs, us, ns;
        const cs = gn(gn({}, ss), {}, {
          callback: null != ws ? ws : ws => {
            var Gs;
            return null === (Gs = ss.callback) || void 0 === Gs ? void 0 : Gs.call(ss, ws)
          }
        });
        cs.timeout = cs.timeout || 6e4;
        const Es = null !== (Gs = cs.transport) && void 0 !== Gs ? Gs : "fetch";
        "sendBeacon" === Es && yG(cs.compression) && cs.data && (cs.compression = Cj.Base64), "POST" === cs.method && cs.data && ("capture-body" === cs.timestampMode ? cs.data = (ss => {
          var ws, Gs;
          const us = (mG(ss) ? ss : [ss]).map((ss => gn(gn({}, ss), ss.timestamp instanceof Date && !isNaN(ss.timestamp.getTime()) ? {
              timestamp: ss.timestamp.toISOString()
            } : {}))),
            ns = us[0];
          return {
            api_key: null !== (ws = null == ns || null === (Gs = ns.properties) || void 0 === Gs ? void 0 : Gs.token) && void 0 !== ws ? ws : null == ns ? void 0 : ns.token,
            batch: us,
            sent_at: (new Date).toISOString()
          }
        })(cs.data) : "body" === cs.timestampMode && (cs.data = function(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return mG(ss) ? ss.map((ss => gn(gn({}, ss), {}, {
            sent_at: ws
          }))) : gn(gn({}, ss), {}, {
            sent_at: ws
          })
        }(cs.data))), cs.url = Wb(cs.url, cs.method, cs.compression, cs.timestampMode);
        const Ks = Vb.filter((ss => !cs.disableTransport || !ss.transport || !cs.disableTransport.includes(ss.transport))),
          bs = null !== (us = null === (ns = function(ss, ws) {
            for (let Gs = 0; ss.length > Gs; Gs++)
              if (ws(ss[Gs])) return ss[Gs]
          }(Ks, (ss => ss.transport === Es))) || void 0 === ns ? void 0 : ns.method) && void 0 !== us ? us : Ks[0].method;
        if (!bs) throw new Error("No available transport method");
        const os = ss => {
          try {
            bs(ss)
          } catch (ss) {
            var ws;
            Tb(ss) ? LE.warn(ss) : LE.error(ss), null === (ws = cs.callback) || void 0 === ws || ws.call(cs, {
              statusCode: 0,
              error: ss
            })
          }
        };
        "sendBeacon" !== Es && !cs.preferSyncCompression && cs.data && cs.compression === Cj.GZipJS && JG && "undefined" != typeof Promise && !yb ? Bb(cs).then((ss => {
          os(ss)
        })).catch((ws => {
          if (Dc(ws)) return yb = !0, void os(gn(gn({}, cs), {}, {
            compression: void 0,
            url: Wb(ss.url, ss.method, void 0, ss.timestampMode)
          }));
          (ss => {
            if (!ss || "object" != typeof ss) return !1;
            const ws = "name" in ss ? String(ss.name) : "";
            return Dc(ss) || ws === mc
          })(ws) && (yb = !0), os(cs)
        })) : os(cs)
      })(ws, ((us, ns) => {
        var cs, Es, Ks;
        ss.rateLimiter.checkForLimiting(us), 400 > us.statusCode || null === (cs = (Es = ss.config).on_request_error) || void 0 === cs || cs.call(Es, us), Gs ? Gs(us, ns) : null === (Ks = ws.callback) || void 0 === Ks || Ks.call(ws, us)
      }))) : ws.fireCallbackOnDrop && (null === (cs = ws.callback) || void 0 === cs || cs.call(ws, {
        statusCode: 0
      }))
    }
    var vb = class {
      constructor(ss, ws) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = AG((null == ws ? void 0 : ws.flush_interval_ms) || 3e3, 250, 5e3, LE.createLogger("flush interval"), 3e3), this._sendRequest = ss
      }
      enqueue(ss) {
        this._queue.push(ss), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const ss = this._queue.length > 0 ? this._formatQueue() : {},
          ws = Object.values(ss);
        [...ws.filter((ss => 0 === ss.url.indexOf("/e"))), ...ws.filter((ss => 0 !== ss.url.indexOf("/e")))].map((ss => {
          this._sendRequestSafely(gn(gn({}, ss), {}, {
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
          for (const ws in ss) this._sendRequestSafely(ss[ws])
        }
      }
      _sendRequestSafely(ss, ws) {
        try {
          this._sendRequest(ss, ws)
        } catch (ss) {
          LE.error(ss)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const ss = {},
          ws = {};
        YE(this._queue, (Gs => {
          var us;
          const ns = Gs,
            cs = ((ns ? ns.batchKey : null) || ns.url) + (ns.batchGroup ? `:${ns.batchGroup}` : "");
          yG(ss[cs]) && (ss[cs] = gn(gn({}, ns), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), ws[cs] = []), null === (us = ss[cs].data) || void 0 === us || us.push(ns.data), ns.callback && ws[cs].push(ns.callback)
        }));
        for (const Gs in ws) {
          const us = ws[Gs];
          us.length && (ss[Gs].callback = ss => {
            for (const ws of us) ws(ss)
          })
        }
        return this._queue = [], ss
      }
    };
    const Yb = ["retriesPerformedSoFar"];
    var ab = class {
        constructor(ss) {
          this._instance = ss, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!yG(iw) && "onLine" in iw.navigator) {
            if (this._areWeOnline = iw.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, sJ(iw, "online", this._onlineListener), sJ(iw, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(ss, ws) {
          let {
            retriesPerformedSoFar: Gs
          } = ss, us = ec(ss, Yb);
          BG(Gs) && (us.url = zb(us.url, {
            retry_count: Gs
          })), pb(this._instance, ws ? gn(gn({}, us), {}, {
            transport: ws
          }) : us, ((ss, ws) => {
            var ns;
            if (200 !== ss.statusCode && (400 > ss.statusCode || ss.statusCode >= 500)) {
              if ((0 === ss.statusCode ? 3 : 10) > (null != Gs ? Gs : 0)) return void this._enqueue(gn({
                retriesPerformedSoFar: Gs
              }, us), ws);
              0 === ss.statusCode && LE.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=Gs?Gs:0} retries.`)
            }
            null === (ns = us.callback) || void 0 === ns || ns.call(us, ss)
          }))
        }
        _enqueue(ss, ws) {
          const Gs = ss.retriesPerformedSoFar || 0;
          ss.retriesPerformedSoFar = Gs + 1;
          const us = Math.max(function(ss) {
              const ws = 3e3 * Math.pow(2, ss),
                Gs = ws / 2,
                us = Math.min(18e5, ws),
                ns = (Math.random() - .5) * (us - Gs);
              return Math.ceil(us + ns)
            }(Gs), null != ws ? ws : 0),
            ns = Date.now() + us;
          this._queue.push({
            retryAt: ns,
            requestOptions: ss
          });
          let cs = `Enqueued failed request for retry in ${us}`;
          navigator.onLine || (cs += " (Browser is offline)"), LE.warn(cs), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const ss = Date.now(),
            ws = [],
            Gs = this._queue.filter((Gs => ss > Gs.retryAt || (ws.push(Gs), !1)));
          if (this._queue = ws, Gs.length > 0)
            for (const {
                requestOptions: us
              }
              of Gs) this.retriableRequest(us)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, yG(iw) || (this._onlineListener && (iw.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (iw.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: ss
            }
            of this._queue) try {
            this._instance._send_request(gn(gn({}, ss), {}, {
              callback: mG(ss.data) ? void 0 : ss.callback,
              transport: "sendBeacon"
            }))
          } catch (us) {
            LE.error(us)
          }
          this._queue = []
        }
      },
      fb = class {
        constructor(ss) {
          this._instance = ss, this._updateScrollData = () => {
            var ss, ws, Gs, us;
            this._context || (this._context = {});
            const ns = this.scrollElement(),
              cs = this.scrollY(),
              Es = ns ? Math.max(0, ns.scrollHeight - ns.clientHeight) : 0,
              Ks = cs + ((null == ns ? void 0 : ns.clientHeight) || 0),
              bs = (null == ns ? void 0 : ns.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(cs), this._context.maxScrollY = Math.max(cs, null !== (ss = this._context.maxScrollY) && void 0 !== ss ? ss : 0), this._context.maxScrollHeight = Math.max(Es, null !== (ws = this._context.maxScrollHeight) && void 0 !== ws ? ws : 0), this._context.lastContentY = Ks, this._context.maxContentY = Math.max(Ks, null !== (Gs = this._context.maxContentY) && void 0 !== Gs ? Gs : 0), this._context.maxContentHeight = Math.max(bs, null !== (us = this._context.maxContentHeight) && void 0 !== us ? us : 0)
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
          sJ(iw, "scroll", this._updateScrollData, {
            capture: !0
          }), sJ(iw, "scrollend", this._updateScrollData, {
            capture: !0
          }), sJ(iw, "resize", this._updateScrollData)
        }
        scrollElement() {
          var ss;
          if (!this._scrollRoot) return null == iw || null === (ss = iw.document) || void 0 === ss ? void 0 : ss.documentElement;
          {
            const ss = mG(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const Gs of ss) {
              var ws;
              const ss = null == iw || null === (ws = iw.document) || void 0 === ws ? void 0 : ws.querySelector(Gs);
              if (ss) return ss
            }
          }
        }
        _scrollPosition(ss) {
          var ws, Gs;
          const us = "y" === ss ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const ss = this.scrollElement();
            return ss && ss[us] || 0
          }
          return iw ? "y" === ss ? iw.scrollY || iw.pageYOffset || (null === (ws = iw.document) || void 0 === ws || null === (ws = ws.documentElement) || void 0 === ws ? void 0 : ws.scrollTop) || 0 : iw.scrollX || iw.pageXOffset || (null === (Gs = iw.document) || void 0 === Gs || null === (Gs = Gs.documentElement) || void 0 === Gs ? void 0 : Gs.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const Nb = ss => cj(null == ss ? void 0 : ss.config.mask_personal_data_properties, null == ss ? void 0 : ss.config.custom_personal_data_properties, null == ss ? void 0 : ss.config.disable_capture_url_hashes);
    var Xb = class {
        constructor(ss, ws, Gs, us) {
          this._onSessionIdCallback = ss => {
            const ws = this._getStored();
            if (ws && ws.sessionId === ss) return;
            const Gs = {
              sessionId: ss,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [mw]: Gs
            })
          }, this._instance = ss, this._sessionIdManager = ws, this._persistence = Gs, this._sessionSourceParamGenerator = us || Nb, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[mw]
        }
        getSetOnceProps() {
          var ss;
          const ws = null === (ss = this._getStored()) || void 0 === ss ? void 0 : ss.props;
          return ws ? "r" in ws ? Ej(ws, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: ws.referringDomain,
            $pathname: ws.initialPathName,
            utm_source: ws.utm_source,
            utm_campaign: ws.utm_campaign,
            utm_medium: ws.utm_medium,
            utm_content: ws.utm_content,
            utm_term: ws.utm_term
          } : {}
        }
        getSessionProps() {
          const ss = {};
          return YE(XE(this.getSetOnceProps()), ((ws, Gs) => {
            "$current_url" === Gs && (Gs = "url"), ss[`$session_entry_${kG(Gs)}`] = ws
          })), ss
        }
      },
      Ab = class {
        on(ss, ws) {
          return this._events[ss] || (this._events[ss] = []), this._events[ss].push(ws), () => {
            this._events[ss] = this._events[ss].filter((ss => ss !== ws))
          }
        }
        emit(ss, ws) {
          for (const Gs of this._events[ss] || []) Gs(ws);
          for (const Gs of this._events["*"] || []) Gs(ss, ws)
        }
        constructor() {
          this._events = {}
        }
      };
    const db = pE("[SessionId]"),
      ib = 864e5;
    var so = class {
      on(ss, ws) {
        return this._eventEmitter.on(ss, ws)
      }
      constructor(ss, ws, Gs) {
        var us;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new Ab, this._sessionHasBeenIdleTooLong = (ss, ws) => !(!BG(ss) || !BG(ws)) && Math.abs(ss - ws) > this.sessionTimeoutMs, !ss.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === ss.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = ss.config, this._persistence = ss.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = ws || KJ, this._windowIdGenerator = Gs || KJ;
        const ns = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * AG(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, db.createLogger("session_idle_timeout_seconds"), 1800), ss.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + ns + "_window_id", this._primary_window_exists_storage_key = "ph_" + ns + "_primary_window_exists", this._canUseSessionStorage()) {
          const ss = OJ._parse(this._window_id_storage_key),
            ws = OJ._parse(this._primary_window_exists_storage_key);
          ss && !ws ? this._windowId = ss : OJ._remove(this._window_id_storage_key), OJ._set(this._primary_window_exists_storage_key, !0)
        }(null === (us = this._config.bootstrap) || void 0 === us ? void 0 : us.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(ss) {
        return yG(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(ss), this._sessionId && ss(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((ws => ws !== ss))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && OJ._is_supported()
      }
      _setWindowId(ss) {
        ss !== this._windowId && (this._windowId = ss, this._canUseSessionStorage() && OJ._set(this._window_id_storage_key, ss))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? OJ._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(ss) {
        const ws = this._lastPersistedActivityTimestamp;
        return !OG(ws) && !OG(ss) && 5e3 > Math.abs(ss - ws)
      }
      _setSessionId(ss, ws, Gs) {
        const us = ws !== this._sessionActivityTimestamp,
          ns = !(ss !== this._sessionId || Gs !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = Gs, this._sessionActivityTimestamp = ws, this._sessionId = ss, ns && !us || ns && this._isActivityChangeBelowGranularity(ws) || (this._lastPersistedActivityTimestamp = ws, this._persistence.register({
          [sw]: [ws, ss, Gs]
        }))
      }
      _useCrossTabRefreshHardening() {
        var ss;
        const ws = null === (ss = this._config) || void 0 === ss ? void 0 : ss.persistence_save_debounce_ms;
        return BG(ws) && ws > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(sw) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var ss;
        if (OG(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, ws, Gs] = this._getSessionId();
        ws === this._sessionId && Gs === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [sw]: [this._sessionActivityTimestamp, null !== (ss = this._sessionId) && void 0 !== ss ? ss : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [ss] = this._getSessionId(), ws = BG(ss) ? ss : 0, Gs = BG(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(ws, Gs)
      }
      _isSessionIdleAfterCrossTabRefresh(ss) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(ss, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const ss = this._persistence.props[sw];
        return mG(ss) && 2 === ss.length && ss.push(ss[0]), ss || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Gs = function(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const Gs = (ss => {
              const ws = ss.replace(/-/g, "");
              if (32 !== ws.length) throw new Error("Not a valid UUID");
              if ("7" !== ws[12]) throw new Error("Not a UUIDv7");
              return parseInt(ws.substring(0, 12), 16)
            })(ss);
            return Gs > ws + 6e4 ? void db.error("Bootstrap sessionID cannot be in the future") : Gs
          } catch (ss) {
            return void db.error("Invalid sessionID in bootstrap", ss)
          }
        }(ss);
        return !yG(Gs) && (ws ? this._pendingBootstrapSession = {
          sessionId: ss,
          sessionStartTimestamp: Gs
        } : this._setSessionId(ss, (new Date).getTime(), Gs), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && iw && (iw.removeEventListener(fw, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && OJ._remove(this._primary_window_exists_storage_key)
        }, sJ(iw, fw, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const us = ws || (new Date).getTime(),
          ns = this._sessionId;
        if (Gs) this._lastCookieSyncTimestamp = us;
        else if (OG(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > us || us - this._lastCookieSyncTimestamp >= 1e3) {
          var cs, Es;
          null === (cs = (Es = this._persistence).syncCookieProperties) || void 0 === cs || cs.call(Es), this._lastCookieSyncTimestamp = us
        }
        let [, Ks, bs] = this._getSessionId();
        const os = !yG(ns) && Ks !== ns,
          Zs = this._freshestActivityTimestamp();
        let Us = this._getWindowId();
        const Ps = this._pendingBootstrapSession,
          xs = !!Ps && (Ps.sessionStartTimestamp > us + 6e4 || us - Ps.sessionStartTimestamp > ib),
          qs = Ps ? xs : BG(bs) && Math.abs(us - bs) > ib;
        let ks = !1,
          Qs = os,
          Ms = !Ks || !!Ps;
        const ls = Ks;
        let Cs = !Ms && !ss && this._sessionHasBeenIdleTooLong(us, Zs);
        if (Cs && (Cs = this._isSessionIdleAfterCrossTabRefresh(us), Cs || db.info("cross-tab refresh kept the session alive", {
            sessionId: Ks
          }), [, Ks, bs] = this._getSessionId(), Cs || (Ms = !Ks || !!Ps)), Ms || Cs || qs) {
          Qs = !1;
          const ss = Ps && !xs;
          Ks = ss ? Ps.sessionId : this._sessionIdGenerator(), Us = this._windowIdGenerator(), db.info("new session ID assigned", {
            sessionId: Ks,
            windowId: Us,
            bootstrapped: !!ss,
            changeReason: {
              noSessionId: Ms,
              activityTimeout: Cs,
              sessionPastMaximumLength: qs
            }
          }), bs = ss ? Ps.sessionStartTimestamp : us, this._pendingBootstrapSession = void 0, ks = !0
        } else Us || (Us = this._windowIdGenerator(), ks = !0), Qs = Qs || Ks !== ls, Qs && (db.info("adopted cross-tab session id", {
          sessionId: Ks,
          windowId: Us
        }), ks = !0);
        const ms = BG(Zs) && ss && !qs ? Zs : us,
          gs = BG(bs) ? bs : (new Date).getTime();
        this._setWindowId(Us), this._setSessionId(Ks, ms, gs), ss || this._resetIdleTimer();
        const rs = {
          noSessionId: Ms,
          activityTimeout: Cs,
          sessionPastMaximumLength: qs,
          crossTabAdoption: Qs
        };
        return ks && this._sessionIdChangedHandlers.forEach((ss => ss(Ks, Us, rs))), {
          sessionId: Ks,
          windowId: Us,
          sessionStartTimestamp: gs,
          changeReason: ks ? rs : void 0,
          lastActivityTimestamp: Zs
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
    const wo = function(ss, ws) {
      if (!ss) return !1;
      const Gs = ss.userAgent;
      if (Gs && XG(Gs, ws)) return !0;
      try {
        const Gs = null == ss ? void 0 : ss.userAgentData;
        if ((null == Gs ? void 0 : Gs.brands) && Gs.brands.some((ss => XG(null == ss ? void 0 : ss.brand, ws)))) return !0
      } catch (ss) {}
      return !!ss.webdriver
    };

    function Go() {
      return (Go = aG((function*() {
        const ss = null == wG ? void 0 : wG.userAgentData;
        if (null == ss ? void 0 : ss.getHighEntropyValues) try {
          const ws = yield ss.getHighEntropyValues(["model"]), Gs = null == ws ? void 0 : ws.model;
          return FG(Gs) && Gs.length > 0 ? Gs : void 0
        } catch (ss) {
          return void LE.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", ss)
        }
      }))).apply(this, arguments)
    }

    function uo(ss, ws) {
      let Gs = `$survey_${ws}/${ss.id}`;
      return ss.current_iteration && ss.current_iteration > 0 && (Gs = `$survey_${ws}/${ss.id}/${ss.current_iteration}`), Gs
    }

    function no(ss) {
      var ws;
      return !!(null === (ws = ss.conditions) || void 0 === ws || null === (ws = ws.events) || void 0 === ws || null === (ws = ws.values) || void 0 === ws ? void 0 : ws.length)
    }
    const co = (ss, ws) => {
        if (!(ss => {
            try {
              new RegExp(ss)
            } catch (ss) {
              return !1
            }
            return !0
          })(ws)) return !1;
        try {
          return new RegExp(ws).test(ss)
        } catch (ss) {
          return !1
        }
      },
      Eo = ss => ss.toLowerCase(),
      Jo = {
        exact: (ss, ws) => ws.some((ws => ss.some((ss => ws === ss)))),
        is_not: (ss, ws) => ws.every((ws => ss.every((ss => ws !== ss)))),
        regex: (ss, ws) => ws.some((ws => ss.some((ss => co(ws, ss))))),
        not_regex: (ss, ws) => ws.every((ws => ss.every((ss => !co(ws, ss))))),
        icontains: (ss, ws) => ws.map(Eo).some((ws => ss.map(Eo).some((ss => ws.includes(ss))))),
        not_icontains: (ss, ws) => ws.map(Eo).every((ws => ss.map(Eo).every((ss => !ws.includes(ss))))),
        gt: (ss, ws) => ws.some((ws => {
          const Gs = parseFloat(ws);
          return !isNaN(Gs) && ss.some((ss => Gs > parseFloat(ss)))
        })),
        lt: (ss, ws) => ws.some((ws => {
          const Gs = parseFloat(ws);
          return !isNaN(Gs) && ss.some((ss => Gs < parseFloat(ss)))
        }))
      };

    function Ko(ss, ws) {
      return !ss || Object.entries(ss).every((ss => {
        let [Gs, us] = ss;
        const ns = null == ws ? void 0 : ws[Gs];
        if (null == ns) return !1;
        const cs = Jo[us.operator];
        return !!cs && cs(us.values.map(String), [String(ns)])
      }))
    }

    function jo(ss, ws, Gs) {
      return LK({
        distinct_id: ss,
        userPropertiesToSet: ws,
        userPropertiesToSetOnce: Gs
      })
    }
    const bo = "custom",
      oo = "i.posthog.com",
      Zo = /^\/static\//,
      Uo = ["/s/", "/e/", "/i/"];
    var Po = class {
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
        let ws = null === (ss = this.instance.config.ui_host) || void 0 === ss ? void 0 : ss.replace(/\/$/, "");
        return ws || (ws = this.apiHost.replace(`.${oo}`, ".posthog.com")), "https://app.posthog.com" === ws ? "https://us.posthog.com" : ws
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : bo), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(ss) {
        if (!Zo.test(ss)) return;
        const ws = this.instance.config.asset_host;
        return "string" == typeof ws && ws.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(ss) {
        const ws = pK(ss);
        return ws ? ws.protocol + "//" + ws.host + ws.pathname : void 0
      }
      _prepareEndpoint(ss, ws, Gs) {
        if ("ui" === ss) return Gs;
        let us = Gs;
        const ns = this.instance.config.rewriteRequestPath;
        if (ns) {
          var cs;
          const ss = (null === (cs = pK(Gs)) || void 0 === cs ? void 0 : cs.href) || Gs;
          us = ns(new URL(ss)).toString()
        }
        if (ns && "api" === ss && Uo.some((ss => 0 === ws.indexOf(ss)))) {
          const ss = this._urlKey(us);
          if (ss) {
            const ws = this.apiHost;
            let Gs = this._ingestionEndpoints;
            (null == Gs ? void 0 : Gs.apiHost) === ws && Gs.rewriteRequestPath === ns || (Gs = {
              apiHost: ws,
              rewriteRequestPath: ns,
              urls: new Set
            }, this._ingestionEndpoints = Gs), Gs.urls.add(ss)
          }
        }
        return us
      }
      isIngestionEndpoint(ss) {
        const ws = this._ingestionEndpoints,
          Gs = this._urlKey(ss);
        return (null == ws ? void 0 : ws.apiHost) === this.apiHost && ws.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!Gs && ws.urls.has(Gs)
      }
      endpointFor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (ws && (ws = "/" === ws[0] ? ws : `/${ws}`), "ui" === ss) return this._prepareEndpoint(ss, ws, this.uiHost + ws);
        if ("flags" === ss) return this._prepareEndpoint(ss, ws, this.flagsApiHost + ws);
        if ("assets" === ss) {
          const Gs = this._staticAssetHostOverride(ws);
          if (Gs) return this._prepareEndpoint(ss, ws, `${Gs}${ws}`)
        }
        if (this.region === bo) return this._prepareEndpoint(ss, ws, this.apiHost + ws);
        const Gs = oo + ws;
        switch (ss) {
          case "assets":
            return this._prepareEndpoint(ss, ws, `https://${this.region}-assets.${Gs}`);
          case "api":
            return this._prepareEndpoint(ss, ws, `https://${this.region}.${Gs}`)
        }
      }
    };
    const xo = pE("[Surveys]"),
      qo = ss => {
        try {
          const ws = (ss => ((ss, ws) => `seenSurvey_${function(ss){return ss.current_iteration&&ss.current_iteration>0?`${ss.id}_${ss.current_iteration}`:ss.id}(ws)}`)(0, ss))(ss);
          if (localStorage.getItem(ws)) return;
          localStorage.setItem(ws, "true")
        } catch (ss) {
          xo.error("Failed to persist survey seen state", ss)
        }
      },
      ko = [rj, yj, Dj],
      Qo = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: Hj
      },
      Mo = pE("[PostHog ExternalIntegrations]"),
      Co = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var mo = class {
      constructor(ss) {
        this._instance = ss
      }
      _loadScript(ss, ws) {
        var Gs, us;
        null === (Gs = bG.__PosthogExtensions__) || void 0 === Gs || null === (us = Gs.loadExternalDependency) || void 0 === us || us.call(Gs, this._instance, ss, (ss => {
          if (ss) return Mo.error("failed to load script", ss);
          ws()
        }))
      }
      startIfEnabledOrStop() {
        var ss;
        for (const [ns, cs] of Object.entries(null !== (ss = this._instance.config.integrations) && void 0 !== ss ? ss : {})) {
          var ws, Gs, us;
          cs && !(null === (ws = bG.__PosthogExtensions__) || void 0 === ws || null === (ws = ws.integrations) || void 0 === ws ? void 0 : ws[ns]) && this._loadScript(Co[ns], (() => {
            var ss;
            null === (ss = bG.__PosthogExtensions__) || void 0 === ss || null === (ss = ss.integrations) || void 0 === ss || null === (ss = ss[ns]) || void 0 === ss || ss.start(this._instance)
          })), !cs && (null === (Gs = bG.__PosthogExtensions__) || void 0 === Gs || null === (Gs = Gs.integrations) || void 0 === Gs ? void 0 : Gs[ns]) && (null === (us = bG.__PosthogExtensions__) || void 0 === us || null === (us = us.integrations) || void 0 === us || null === (us = us[ns]) || void 0 === us || us.stop())
        }
      }
    };
    const go = "autocapture",
      ro = "featureFlags",
      Do = "logs",
      yo = "surveys";
    var Fo = class {
        constructor(ss) {
          this._instance = ss
        }
        initialize() {}
        get(ss) {
          const ws = this._instance.persistence;
          if ("string" == typeof ss) return null == ws ? void 0 : ws.get_property(ss);
          const Gs = {};
          for (const us of ss) {
            const ss = null == ws ? void 0 : ws.get_property(us);
            yG(ss) || (Gs[us] = ss)
          }
          return Gs
        }
        set(ss, ws) {
          var Gs;
          null === (Gs = this._instance.persistence) || void 0 === Gs || Gs.register("string" == typeof ss ? {
            [ss]: ws
          } : ss)
        }
        remove(ss) {
          var ws;
          null === (ws = this._instance.persistence) || void 0 === ws || ws.unregister(ss)
        }
      },
      zo = class {
        constructor(ss) {
          this.instance = ss, this._logger = LE, this.kv = new Fo(ss), this.onEvent = ss => hj(this.instance._addCaptureHook(((ws, Gs) => {
            if (Gs) try {
              ss({
                event: ws,
                properties: Gs.properties
              })
            } catch (ss) {
              this._logger.error("Browser extension event listener failed", ss)
            }
          }))), this.onRemoteConfig = ss => {
            const ws = ws => {
                try {
                  ss(ws)
                } catch (ss) {
                  this._logger.error("Browser extension remote config listener failed", ss)
                }
              },
              Gs = this.instance._internalEventEmitter.on("extensionsRemoteConfig", ws);
            return this.instance._lastRemoteConfig && ws(this.instance._lastRemoteConfig), hj(Gs)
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
          const ss = this.instance.get_property(ys);
          return "string" == typeof ss ? ss : void 0
        }
        get library() {
          return {
            name: cs.LIB_NAME,
            version: cs.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var ss, ws;
          return null !== (ss = null === (ws = this.instance.persistence) || void 0 === ws ? void 0 : ws.get_initial_props()) && void 0 !== ss ? ss : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var ss, ws, Gs, us, ns;
            const cs = null === (ss = this.instance.sessionManager) || void 0 === ss ? void 0 : ss.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (ws = null == cs ? void 0 : cs.sessionId) && void 0 !== ws ? ws : "",
              windowId: null !== (Gs = null == cs ? void 0 : cs.windowId) && void 0 !== Gs ? Gs : "",
              sessionStartTimestamp: null !== (us = null == cs ? void 0 : cs.sessionStartTimestamp) && void 0 !== us ? us : 0,
              lastActivityTimestamp: null !== (ns = null == cs ? void 0 : cs.lastActivityTimestamp) && void 0 !== ns ? ns : 0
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
          return gG(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(ss) {
          let ws;
          switch (ss) {
            case ro:
            case "featureFlagsCommon":
              ws = this.instance.featureFlags;
              break;
            case Do:
              ws = this.instance.logs;
              break;
            case yo:
              ws = this.instance.surveys;
              break;
            case go:
              ws = this.instance.autocapture
          }
          return ws
        }
        capture(ss, ws, Gs) {
          Gs ? this.instance.capture(ss, ws, {
            timestamp: Gs.timestamp,
            uuid: Gs.uuid,
            $set: Gs.set,
            $set_once: Gs.setOnce
          }) : this.instance.capture(ss, ws)
        }
        registerDynamicEventProperties(ss) {
          return hj(this.instance._registerExtensionEventProperties(ss))
        }
        sendRequest(ss) {
          var ws = this;
          return aG((function*(ss) {
            let Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var us;
            const ns = null !== (us = Gs.target) && void 0 !== us ? us : "api",
              cs = ws.instance.requestRouter.endpointFor(ns, ss),
              Es = "api" === ns && "/i/v1/logs" === ss,
              Ks = {
                method: Gs.method,
                url: Gs.query ? zb(cs, Gs.query) : cs,
                data: Gs.body,
                headers: Gs.headers,
                timeout: Gs.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: Gs.transport,
                compression: Gs.compression,
                compressionFallback: "flags" === Gs.target && "best-available" === Gs.compression ? ZG.Base64 : void 0,
                timestampMode: Gs.sentAt
              };
            return Es && (Ks.batchKey = "logs"), "sendBeacon" === Gs.transport ? (ws.instance._send_request(Ks), {
              statusCode: 202
            }) : new Promise((ss => {
              Ks.callback = ss, ws.instance._send_request(Ks)
            }))
          })).apply(this, arguments)
        }
      };
    const Oo = {};
    let Io = 0;
    const eo = () => {},
      Bo = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      Ho = "Surveys module not available",
      To = "sanitize_properties is deprecated. Use before_send instead",
      ho = "Invalid value for property_denylist config: ",
      So = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      to = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      Ro = ss => "$" === ss.charAt(0) && !xG(to, ss),
      Wo = /^[A-Za-z0-9_-]{1,400}$/,
      Vo = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      Lo = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      po = ["token", "distinct_id", Ow],
      vo = "posthog",
      Yo = ss => {
        const ws = {};
        return ss && "unset" !== ss ? ("2025-11-30" > ss || (ws.strictMinimumDuration = !0), "2026-05-30" > ss || (ws.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > ss || (ws.streamNetworkBody = !0), "2026-08-30" > ss || (ws.captureJsonLd = !0), ws) : ws
      },
      ao = ss => {
        var ws;
        return gn({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: iE(null == GG ? void 0 : GG.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: eo,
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
          debug: uG && FG(null == uG ? void 0 : uG.search) && -1 !== uG.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == iw || null === (ws = iw.location) || void 0 === ws ? void 0 : ws.protocol),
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
            LE.error("Bad HTTP status: " + ss.statusCode + " " + ss.text)
          },
          get_device_id: ss => ss,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: aw,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: eo
        }, (ss => ({
          rageclick: ss && ss >= "2026-05-30" ? {
            content_ignorelist: AJ,
            ignore_text_selection: !0
          } : !ss || "2025-11-30" > ss || {
            content_ignorelist: !0
          },
          capture_pageview: !ss || "2025-05-24" > ss || "history_change",
          session_recording: Yo(ss),
          external_scripts_inject_target: ss && ss >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: ss && ss >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: ss && ss >= "2026-05-30" ? 250 : 0,
          split_storage: !(!ss || "2026-05-30" > ss),
          detect_google_search_app: !(!ss || "2026-05-30" > ss),
          disable_capture_url_hashes: !(!ss || "2026-06-25" > ss),
          cookieWinsOnConflict: !(!ss || "unset" === ss || "2026-08-29" > ss)
        }))(ss))
      },
      fo = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      No = ss => {
        const ws = {};
        for (const [ns, cs] of fo) yG(ss[ns]) || (ws[cs] = ss[ns]);
        const Gs = aE({}, ws, ss),
          us = ss.__preview_external_dependency_versioned_paths;
        return yG(us) || (yG(ss.strict_script_versioning) && (Gs.strict_script_versioning = !!us), FG(us) && yG(ss.asset_host) && (Gs.asset_host = us)), mG(ss.property_blacklist) && (yG(ss.property_denylist) ? Gs.property_denylist = ss.property_blacklist : mG(ss.property_denylist) ? Gs.property_denylist = [...ss.property_blacklist, ...ss.property_denylist] : LE.error(ho + ss.property_denylist)), Gs
      };
    var Xo = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(ss) {
          LE.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = ss
        }
      },
      Ao = class ss {
        _removeExtension(ss) {
          if (!ss) return;
          const ws = this._extensions.indexOf(ss); - 1 !== ws && this._extensions.splice(ws, 1)
        }
        _replaceExtension(ss, ws) {
          var Gs;
          return this._removeExtension(ss), this._extensions.push(ws), null === (Gs = ws.initialize) || void 0 === Gs || Gs.call(ws), ws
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
          let ws, Gs, us;
          ss ? (ws = `persistence is set to '${this.config.persistence}'`, Gs = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", us = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (ws = "persistence is disabled (disable_persistence is true)", Gs = "on every page load", us = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${ws} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${Gs}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${us}`)
        }
        _syncCookielessIdentity() {
          const ss = this.persistence;
          if (!ss || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || ss.load(!0);
          const ws = this.get_distinct_id();
          if (!ws || "$posthog_cookieless" === ws) {
            const ws = this.config.get_device_id(KJ());
            this.register({
              distinct_id: ws,
              $device_id: ws
            }), ss.set_property(Cw, vw)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var ss, ws;
          return null !== (ss = null === (ws = this.featureFlags) || void 0 === ws ? void 0 : ws.hasLoadedFlags) && void 0 !== ss && ss
        }
        get flagsEndpointWasHit() {
          var ss, ws;
          return null !== (ss = null === (ws = this.featureFlags) || void 0 === ws ? void 0 : ws.hasLoadedFlags) && void 0 !== ss && ss
        }
        constructor() {
          var ws;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new Xo, this._personProcessingSetOncePropertiesSent = !1, this.version = cs.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new Ab, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = ao(), this.SentryIntegration = eK, this.sentryIntegration = ss => function(ss, ws) {
            const Gs = IK(ss, ws);
            return {
              name: OK,
              processEvent: ss => Gs(ss)
            }
          }(this, ss), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new fb(this), this.pageViewManager = new BK(this), this.rateLimiter = new Vj(this), this.requestRouter = new Po(this), this.consent = new IJ(this), this.externalIntegrations = new mo(this);
          const Gs = null !== (ws = ss.__defaultExtensionClasses) && void 0 !== ws ? ws : {};
          this.featureFlags = Gs.featureFlags && new Gs.featureFlags(this), this.toolbar = Gs.toolbar && new Gs.toolbar(this), this.surveys = Gs.surveys && new Gs.surveys(this), this.conversations = Gs.conversations && new Gs.conversations(this), this.logs = Gs.logs && new Gs.logs(this), this.metrics = Gs.metrics && new Gs.metrics(this), this.experiments = Gs.experiments && new Gs.experiments(this), this.exceptions = Gs.exceptions && new Gs.exceptions(this), this.people = {
            set: (ss, ws, Gs) => {
              const us = FG(ss) ? {
                [ss]: ws
              } : ss;
              this.setPersonProperties(us), null == Gs || Gs({})
            },
            set_once: (ss, ws, Gs) => {
              const us = FG(ss) ? {
                [ss]: ws
              } : ss;
              this.setPersonProperties(void 0, us), null == Gs || Gs({})
            }
          }, this.on("eventCaptured", (ss => LE.info(`send "${null==ss?void 0:ss.event}"`, ss)))
        }
        init(ws, Gs, us) {
          if (us && us !== vo) {
            var ns;
            const cs = null !== (ns = Oo[us]) && void 0 !== ns ? ns : new ss;
            return cs._init(ws, Gs, us), Oo[us] = cs, Oo[vo][us] = cs, cs
          }
          return this._init(ws, Gs, us)
        }
        _init(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Gs = arguments.length > 2 ? arguments[2] : void 0;
          var us, ns, Es;
          const Ks = FG(ss) ? ss.trim() : "";
          if (!Ks) return LE.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var bs;
          if (this.__loaded) return Ks !== (null === (bs = this.config) || void 0 === bs ? void 0 : bs.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${Ks}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = ao(ws.defaults), ws.debug = this._checkLocalStorageForDebug(ws.debug), this._originalUserConfig = ws, this._triggered_notifs = [], ws.person_profiles ? this._initialPersonProfilesConfig = ws.person_profiles : ws.process_person && (this._initialPersonProfilesConfig = ws.process_person);
          const os = ao(ws.defaults),
            Zs = No(ws),
            Us = aE({}, os, Zs, {
              name: Gs,
              token: Ks
            });
          rG(os.rageclick) && rG(Zs.rageclick) && (Us.rageclick = aE({}, os.rageclick, Zs.rageclick)), rG(os.session_recording) && rG(Zs.session_recording) && (Us.session_recording = aE({}, os.session_recording, Zs.session_recording)), this.set_config(Us), this.config.on_xhr_error && LE.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = ws.disable_compression ? void 0 : Cj.GZipJS;
          const Ps = this._is_persistence_disabled(),
            xs = !this._inCookielessMode();
          if (this.persistence = new lj(this.config, Ps, !0, xs), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new lj(gn(gn({}, this.config), {}, {
              persistence: "sessionStorage"
            }), Ps, !1, xs), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !Ps && OJ._is_supported()) {
            const ss = OJ._parse(this._sessionRegisteredPropertiesStorageKey);
            mG(ss) && ss.forEach((ss => {
              FG(ss) && this._sessionRegisteredPropKeys.add(ss)
            }))
          } else OJ._remove(this._sessionRegisteredPropertiesStorageKey);
          const qs = gn({}, this.persistence.props),
            ks = gn({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new vb(((ss, ws) => this._send_retriable_request(ss, ws)), this.config.request_queue_config), this._retryQueue = new ab(this), this.__request_queue = [];
          const Qs = this._inCookielessMode();
          Qs || (this.sessionManager = new so(this), this.sessionPropsManager = new Xb(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((ss, ws, Gs) => {
            ((null == Gs ? void 0 : Gs.activityTimeout) || (null == Gs ? void 0 : Gs.sessionPastMaximumLength) || (null == Gs ? void 0 : Gs.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (LE.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(Qs)
          }), 0)) : (LE.info("Initializing extensions synchronously"), this._initExtensions(Qs)), cs.DEBUG = cs.DEBUG || this.config.debug, cs.DEBUG && LE.info("Starting in debug mode", {
            this: this,
            config: ws,
            thisC: gn({}, this.config),
            p: qs,
            s: ks
          }), this.config.identity_distinct_id && !(null === (us = ws.bootstrap) || void 0 === us ? void 0 : us.distinctID) && (ws.bootstrap = gn(gn({}, ws.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const Ms = null === (ns = ws.bootstrap) || void 0 === ns ? void 0 : ns.distinctID;
          if (this._hasStableInitialDistinctId = !!Ms && !zG(Ms), null === (Es = ws.bootstrap) || void 0 === Es ? void 0 : Es.distinctID) {
            const ss = ws.bootstrap.distinctID,
              Gs = this.get_distinct_id(),
              us = this.persistence.get_property(Cw);
            if (ws.bootstrap.isIdentifiedID && null != Gs && Gs !== ss && "anonymous" === us) this.identify(ss);
            else if (ws.bootstrap.isIdentifiedID && null != Gs && Gs !== ss && "identified" === us) LE.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const Gs = this.config.get_device_id(KJ()),
                us = ws.bootstrap.isIdentifiedID ? Gs : ss;
              this.persistence.set_property(Cw, ws.bootstrap.isIdentifiedID ? Yw : vw), this.register({
                distinct_id: ss,
                $device_id: us
              })
            }
          }
          if (Qs) this.register_once({
            distinct_id: zw,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const ss = this.config.get_device_id(KJ());
            this.register_once({
              distinct_id: ss,
              $device_id: ss
            }, ""), this.persistence.set_property(Cw, vw)
          }
          return sJ(iw, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), sJ(iw, "pageshow", (() => {
            var ss;
            this._isPageUnloading = !1, this._isShutdown || null === (ss = this._retryQueue) || void 0 === ss || ss.resume()
          })), ws.segment ? zK(this, (() => this._loaded())) : this._loaded(), gG(this.config._onCapture) && this.config._onCapture !== eo && (LE.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (ss => this.config._onCapture(ss.event, ss)))), this.config.ip && LE.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return Go.apply(this, arguments)
          }().then((ss => {
            ss && this.register({
              [Fs]: ss
            })
          })).catch(eo), this
        }
        _isSharedExtension(ss) {
          const ws = ss;
          return FG(ws.name) && gG(ws.setup)
        }
        _enrollExtension(ss, ws) {
          var Gs = this;
          this._isSharedExtension(ss) ? ws.push(aG((function*() {
            try {
              yield ss.setup(Gs._getBrowserClientAdapter())
            } catch (Gs) {
              LE.error(`Failed to set up extension "${ss.name}"`, Gs);
              try {
                var ws;
                yield null === (ws = ss.dispose) || void 0 === ws ? void 0 : ws.call(ss)
              } catch (ws) {
                LE.error(`Failed to dispose extension "${ss.name}"`, ws)
              }
            }
          }))) : this._extensions.push(ss)
        }
        _enrollFeatureFlags() {
          var ws, Gs, us, ns = this;
          const cs = null !== (ws = null === (Gs = this.config.__extensionClasses) || void 0 === Gs ? void 0 : Gs.featureFlags) && void 0 !== ws ? ws : null === (us = ss.__defaultExtensionClasses) || void 0 === us ? void 0 : us.featureFlags;
          var Es, Ks, bs;
          if (cs)
            if (this.featureFlags && this.featureFlags instanceof cs || (null === (Es = this._featureFlagsReloadingUnsubscribe) || void 0 === Es || Es.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new cs(this)), gG(this.featureFlags.onReloading) && gG(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const ss = this.featureFlags;
                aG((function*() {
                  try {
                    yield ss.setup(ns._getBrowserClientAdapter())
                  } catch (ws) {
                    LE.error("Failed to set up feature flags", ws);
                    const us = ns._featureFlagsReloadingUnsubscribe;
                    ns._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == us || us()
                    } catch (ss) {
                      LE.error("Failed to unsubscribe feature flag reloading", ss)
                    }
                    try {
                      yield ss.dispose()
                    } catch (ss) {
                      LE.error("Failed to dispose feature flags", ss)
                    }
                  }
                }))()
              }
            } else null === (Ks = (bs = this.featureFlags).initialize) || void 0 === Ks || Ks.call(bs)
        }
        _initExtensions(ws) {
          const Gs = performance.now(),
            us = gn(gn({}, ss.__defaultExtensionClasses), this.config.__extensionClasses),
            ns = [];
          var cs, Es, Ks, bs, os, Zs, Us, Ps;
          us.exceptions && this._extensions.push(this.exceptions = null !== (cs = this.exceptions) && void 0 !== cs ? cs : new us.exceptions(this)), us.historyAutocapture && this._extensions.push(this.historyAutocapture = new us.historyAutocapture(this)), us.tracingHeaders && this._extensions.push(this.tracingHeaders = new us.tracingHeaders(this)), us.siteApps && this._extensions.push(this.siteApps = new us.siteApps(this)), us.sessionRecording && !ws && this._extensions.push(this.sessionRecording = new us.sessionRecording(this)), this.config.disable_scroll_properties || ns.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), us.autocapture && this._enrollExtension(this.autocapture = new us.autocapture(this), ns), us.surveys && this._enrollExtension(this.surveys = null !== (Es = this.surveys) && void 0 !== Es ? Es : new us.surveys(this), ns), us.logs && this._enrollExtension(this.logs = null !== (Ks = this.logs) && void 0 !== Ks ? Ks : new us.logs(this), ns), us.metrics && this._extensions.push(this.metrics = null !== (bs = this.metrics) && void 0 !== bs ? bs : new us.metrics(this)), us.conversations && this._extensions.push(this.conversations = null !== (os = this.conversations) && void 0 !== os ? os : new us.conversations(this)), us.productTours && this._extensions.push(this.productTours = new us.productTours(this)), us.heatmaps && this._extensions.push(this.heatmaps = new us.heatmaps(this)), us.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new us.webVitalsAutocapture(this)), us.exceptionObserver && this._extensions.push(this.exceptionObserver = new us.exceptionObserver(this)), us.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new us.deadClicksAutocapture(this, DK)), us.toolbar && this._extensions.push(this.toolbar = null !== (Zs = this.toolbar) && void 0 !== Zs ? Zs : new us.toolbar(this)), us.experiments && this._extensions.push(this.experiments = null !== (Us = this.experiments) && void 0 !== Us ? Us : new us.experiments(this)), us.webMCP && this._extensions.push(this.webMCP = null !== (Ps = this.webMCP) && void 0 !== Ps ? Ps : new us.webMCP(this)), this._extensions.forEach((ss => {
            ss.initialize && ns.push((() => {
              var ws;
              null === (ws = ss.initialize) || void 0 === ws || ws.call(ss)
            }))
          })), ns.push((() => {
            if (this._pendingRemoteConfig) {
              const ss = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((ws => {
                var Gs;
                return null === (Gs = ws.onRemoteConfig) || void 0 === Gs ? void 0 : Gs.call(ws, ss)
              }))
            }
          })), this._processInitTaskQueue(ns, Gs)
        }
        _processInitTaskQueue(ss, ws) {
          for (; ss.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - ws >= 30 && ss.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(ss, ws)
            }), 0));
            const Gs = ss.shift();
            if (Gs) try {
              Gs()
            } catch (ss) {
              LE.error("Error initializing extension:", ss)
            }
          }
          const Gs = Math.round(performance.now() - ws);
          this.register_for_session({
            [Iw]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [ew]: Gs
          }), this.config.__preview_deferred_init_extensions && LE.info(`PostHog extensions initialized (${Gs}ms)`)
        }
        _onRemoteConfig(ss) {
          if (!GG || !GG.body) return LE.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(ss)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = ss), this._lastRemoteConfig = ss, this.compression = void 0, ss.ok) {
            var ws;
            const Gs = ss.config;
            Gs.supportedCompression && !this.config.disable_compression && (this.compression = xG(Gs.supportedCompression, Cj.GZipJS) ? Cj.GZipJS : xG(Gs.supportedCompression, Cj.Base64) ? Cj.Base64 : void 0), (null === (ws = Gs.analytics) || void 0 === ws ? void 0 : ws.endpoint) && (this.analyticsDefaultEndpoint = Gs.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : aw
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", ss), this._extensions.forEach((ws => {
            var Gs;
            return null === (Gs = ws.onRemoteConfig) || void 0 === Gs ? void 0 : Gs.call(ws, ss)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (ss) {
            LE.critical("`loaded` function failed", ss)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == uG ? void 0 : uG.hostname)) {
            const ss = uG.hostname,
              ws = this.config.internal_or_test_user_hostname;
            ("string" == typeof ws ? ss === ws : ws.test(ss)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new pj(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var ss;
          this.is_capturing() && this.config.request_batching && (null === (ss = this._requestQueue) || void 0 === ss || ss.enable())
        }
        _dom_loaded() {
          this.is_capturing() && vE(this.__request_queue, (ss => this._send_retriable_request(ss))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var ss, ws, Gs, us, ns, cs;
          this._isPageUnloading = !0, null === (ss = this.surveys) || void 0 === ss || null === (ws = ss.handlePageUnload) || void 0 === ws || ws.call(ss), null === (Gs = this.metrics) || void 0 === Gs || Gs.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(Xw), null === (us = this.logs) || void 0 === us || us.flushLogs("sendBeacon"), null === (ns = this._requestQueue) || void 0 === ns || ns.unload(), null === (cs = this._retryQueue) || void 0 === cs || cs.unload()) : this._shouldCapturePageleave() && this.capture(Xw, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(ss) {
          pb(this, ss)
        }
        _send_retriable_request(ss, ws) {
          this._retryQueue ? this._retryQueue.retriableRequest(ss, ws) : this._send_request(ws ? gn(gn({}, ss), {}, {
            transport: ws
          }) : ss)
        }
        _execute_array(ss) {
          Io++;
          try {
            let ws;
            const Gs = [],
              us = [],
              ns = [];
            vE(ss, (ss => {
              if (ss)
                if (ws = ss[0], mG(ws)) ns.push(ss);
                else if (gG(ss)) try {
                ss.call(this)
              } catch (ws) {
                LE.error("Error executing queued PostHog call", ss, ws)
              } else mG(ss) && "alias" === ws ? Gs.push(ss) : mG(ss) && -1 !== ws.indexOf("capture") && gG(this[ws]) ? ns.push(ss) : us.push(ss)
            }));
            const cs = function(ss, ws) {
              vE(ss, (function(ss) {
                try {
                  if (mG(ss[0])) {
                    let Gs = ws;
                    YE(ss, (function(ss) {
                      Gs = Gs[ss[0]].apply(Gs, ss.slice(1))
                    }))
                  } else ws[ss[0]].apply(ws, ss.slice(1))
                } catch (ws) {
                  LE.error("Error executing queued PostHog call", ss, ws)
                }
              }))
            };
            cs(Gs, this), cs(us, this), cs(ns, this)
          } finally {
            Io--
          }
        }
        push(ws) {
          if (Io > 0 && mG(ws) && FG(ws[0])) {
            const Gs = ss.prototype[ws[0]];
            gG(Gs) && Gs.apply(this, ws.slice(1))
          } else this._execute_array([ws])
        }
        get _facebookClickIdChannel() {
          return {
            property: Is,
            persistenceKey: es,
            cookieName: "_fbc",
            pattern: Vo,
            register: (ss, ws) => {
              var Gs;
              return null === (Gs = this.persistence) || void 0 === Gs ? void 0 : Gs.register({
                [es]: {
                  value: ss,
                  delivered: ws
                }
              })
            },
            unregister: () => {
              var ss;
              return null === (ss = this.persistence) || void 0 === ss ? void 0 : ss.unregister(es)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: Bs,
            persistenceKey: Hs,
            cookieName: "_fbp",
            pattern: Lo,
            register: (ss, ws) => {
              var Gs;
              return null === (Gs = this.persistence) || void 0 === Gs ? void 0 : Gs.register({
                [Hs]: {
                  value: ss,
                  delivered: ws
                }
              })
            },
            unregister: () => {
              var ss;
              return null === (ss = this.persistence) || void 0 === ss ? void 0 : ss.unregister(Hs)
            }
          }
        }
        _getPersistedMetaIdentifier(ss) {
          var ws;
          const Gs = null === (ws = this.persistence) || void 0 === ws ? void 0 : ws.get_property(ss.persistenceKey);
          return FG(Gs) && ss.pattern.test(Gs) ? {
            value: Gs,
            delivered: !1
          } : rG(Gs) && FG(Gs.value) && ss.pattern.test(Gs.value) ? {
            value: Gs.value,
            delivered: !0 === Gs.delivered
          } : void 0
        }
        _storeMetaIdentifier(ss, ws, Gs) {
          return ws === (null == Gs ? void 0 : Gs.value) ? {
            value: ws,
            pending: !Gs.delivered
          } : (ss.register(ws, !1), {
            value: ws,
            pending: !0
          })
        }
        _readMetaCookie(ss) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const ws = GJ(ss.cookieName);
          return FG(ws) && ss.pattern.test(ws) ? ws : void 0
        }
        _updateFacebookClickId(ss, ws, Gs, us) {
          if (!this.persistence) return;
          const ns = this._facebookClickIdChannel;
          this.persistence.refreshKey(ns.persistenceKey);
          const cs = this._getPersistedMetaIdentifier(ns);
          if (us) return void ns.unregister();
          if (Gs) return FG(ws) && Vo.test(ws) ? this._storeMetaIdentifier(ns, ws, cs) : void ns.unregister();
          const Es = FG(ss) && Wo.test(ss) ? ss : void 0,
            Ks = this._readMetaCookie(ns);
          return Ks && ((ss, ws, Gs) => {
            const us = ss.split(".");
            if (ws) return us[3] === ws;
            if (!Gs) return !0;
            const ns = Gs.value.split(".");
            return us[3] === ns[3] || Number(us[2]) > Number(ns[2])
          })(Ks, Es, cs) ? this._storeMetaIdentifier(ns, Ks, cs) : Es ? (null == cs ? void 0 : cs.value.split(".")[3]) === Es ? {
            value: cs.value,
            pending: !cs.delivered
          } : this._storeMetaIdentifier(ns, `fb.1.${Date.now()}.${Es}`, cs) : cs ? {
            value: cs.value,
            pending: !cs.delivered
          } : void 0
        }
        _updateFacebookBrowserId(ss, ws, Gs) {
          if (!this.persistence) return;
          const us = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(us.persistenceKey);
          const ns = this._getPersistedMetaIdentifier(us);
          if (Gs) return void us.unregister();
          if (ws) return FG(ss) && Lo.test(ss) ? this._storeMetaIdentifier(us, ss, ns) : void us.unregister();
          const cs = this._readMetaCookie(us);
          return cs ? this._storeMetaIdentifier(us, cs, ns) : ns ? {
            value: ns.value,
            pending: !ns.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(ss, ws) {
          if (!this.persistence) return;
          this.persistence.refreshKey(ss.persistenceKey);
          const Gs = this._getPersistedMetaIdentifier(ss);
          (null == Gs ? void 0 : Gs.value) !== ws || Gs.delivered || ss.register(ws, !0)
        }
        capture(ss, ws, Gs) {
          var us, ns;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void LE.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (yG(ss) || !FG(ss)) return void LE.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === ss && this._inCookielessMode()) return;
          const cs = !this.config.opt_out_useragent_filter && this._is_bot();
          if (cs && !this.config.__preview_capture_bot_pageviews) return;
          const Es = (null == Gs ? void 0 : Gs.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == Es ? void 0 : Es.isRateLimited) return void LE.critical("This capture call is ignored due to client rate limiting.");
          let Ks;
          (null == ws ? void 0 : ws.$current_url) && !FG(null == ws ? void 0 : ws.$current_url) && (LE.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == ws || delete ws.$current_url), "$exception" !== ss || (null == Gs ? void 0 : Gs._originatedFromCaptureException) || LE.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (Ks = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const bs = new Date,
            os = (null == Gs ? void 0 : Gs.timestamp) || bs,
            Zs = Zn(null == Gs ? void 0 : Gs.uuid, KJ);
          let Us = {
            uuid: Zs,
            event: ss,
            properties: this.calculateEventProperties(ss, ws || {}, os, Zs)
          };
          "$pageview" === ss && this.config.__preview_capture_bot_pageviews && cs && (Us.event = "$bot_pageview", Us.properties.$browser_type = "bot"), Es && (Us.properties.$lib_rate_limit_remaining_tokens = Es.remainingTokens);
          const Ps = "$feature_flag_called" === ss && !1 === Us.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == Gs ? void 0 : Gs.$set) && !Ps && (Us.$set = null == Gs ? void 0 : Gs.$set);
          const xs = rG(null == ws ? void 0 : ws.$set) ? ws.$set : void 0,
            qs = mG(null == ws ? void 0 : ws.$unset) ? ws.$unset : [],
            ks = (null == Gs ? void 0 : Gs.$unset) || [],
            Qs = ss => {
              var ws;
              const us = !!(null == Gs ? void 0 : Gs.$set) && ss in Gs.$set;
              return {
                hasProvided: us || !!xs && ss in xs,
                provided: us ? null == Gs || null === (ws = Gs.$set) || void 0 === ws ? void 0 : ws[ss] : null == xs ? void 0 : xs[ss],
                unset: -1 !== qs.indexOf(ss) || -1 !== ks.indexOf(ss)
              }
            },
            Ms = Qs(Is),
            ls = Qs(Bs),
            Cs = [{
              channel: this._facebookClickIdChannel,
              hasProvided: Ms.hasProvided,
              update: this._updateFacebookClickId(null == Ks ? void 0 : Ks.fbclid, Ms.provided, Ms.hasProvided, Ms.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: ls.hasProvided,
              update: this._updateFacebookBrowserId(ls.provided, ls.hasProvided, ls.unset)
            }];
          for (const {
              channel: Is,
              hasProvided: Bs,
              update: Hs
            }
            of Cs) Hs && !0 === Us.properties.$process_person_profile && Hs.pending && !Bs && !Ps && (Us.$set = gn({
            [Is.property]: Hs.value
          }, Us.$set));
          const ms = null == Gs ? void 0 : Gs.$unset;
          ms && (Us.$unset = ms);
          const gs = Ps ? void 0 : this._calculate_set_once_properties(null == Gs ? void 0 : Gs.$set_once, ss !== dw, ss === Aw);
          if (gs && (Us.$set_once = gs), (null == Gs ? void 0 : Gs._noTruncate) || (rs = this.config.properties_string_max_length, Us = function(ss, ws) {
              const Gs = new Set;
              return function ss(us, ns) {
                if (us !== Object(us)) return ws ? ws(us) : us;
                if (Gs.has(us)) return;
                let cs;
                if (Gs.add(us), mG(us)) cs = [], vE(us, (ws => {
                  cs.push(ss(ws))
                }));
                else {
                  const ws = {};
                  YE(RG(us) ? AE(us) : us, ((us, ns) => {
                    Gs.has(us) || (ws[ns] = ss(us, ns))
                  })), cs = ws
                }
                return cs
              }(ss)
            }(Us, (ss => FG(ss) ? ss.slice(0, rs) : ss))), Us.timestamp = os, yG(null == Gs ? void 0 : Gs.timestamp) || (Us.properties.$event_time_override_provided = !0, Us.properties.$event_time_override_system_time = bs), Ps && (Us.properties = function(ss) {
              let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const Gs = {},
                us = ws => {
                  void 0 !== ss[ws] && (Gs[ws] = ss[ws])
                };
              return Cc.forEach(us), ws.forEach(us), Gs
            }(Us.properties, po)), ss === zj || ss === Oj) {
            const Gs = null == ws ? void 0 : ws[Ij],
              us = null == ws ? void 0 : ws[ej];
            qo({
              id: Gs,
              current_iteration: us
            }), Us.$set = gn(gn({}, Us.$set), {}, {
              [uo({
                id: Gs,
                current_iteration: us
              }, ss === Oj ? "responded" : "dismissed")]: !0
            })
          } else ss === Fj && (Us.$set = gn(gn({}, Us.$set), {}, {
            [Bj]: (new Date).toISOString()
          }));
          var rs;
          if (ss === Sj) {
            const ss = null == ws ? void 0 : ws[Rj];
            ss && (Us.$set = gn(gn({}, Us.$set), {}, {
              [`${tj}/${ss}`]: (new Date).toISOString()
            }))
          }
          const Ds = gn(gn({}, Us.properties.$set), Us.$set);
          if (DG(Ds) || this.setPersonPropertiesForFlags(Ds), !IG(this.config.before_send)) {
            const ss = this._runBeforeSend(Us);
            if (!ss) return;
            Us = ss, Us.uuid = Zn(Us.uuid, KJ)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && Ro(ss) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const ys = Cs.filter((ss => {
            let {
              channel: ws,
              update: Gs
            } = ss;
            var us, ns, cs;
            const Es = null !== (us = null === (ns = Us.$set) || void 0 === ns ? void 0 : ns[ws.property]) && void 0 !== us ? us : rG(null === (cs = Us.properties) || void 0 === cs ? void 0 : cs.$set) ? Us.properties.$set[ws.property] : void 0;
            return (null == Gs ? void 0 : Gs.pending) && Es === Gs.value
          }));
          this._internalEventEmitter.emit("eventCaptured", Us);
          const Fs = null !== (us = null == Gs ? void 0 : Gs._url) && void 0 !== us ? us : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            zs = "recordings" === (null == Gs ? void 0 : Gs._batchKey) || /\/s\/(?:\?|$)/.test(Fs),
            Os = gn(gn(gn({
              method: "POST",
              url: Fs,
              data: Us,
              compression: "best-available",
              preferSyncCompression: null == Gs ? void 0 : Gs.send_instantly,
              timestampMode: zs ? "body" : "capture-body",
              batchKey: null == Gs ? void 0 : Gs._batchKey
            }, zs && (null === (ns = Us.properties) || void 0 === ns ? void 0 : ns.$session_id) ? {
              batchGroup: Us.properties.$session_id + (Us.properties.$window_id ? `-${Us.properties.$window_id}` : "")
            } : {}), (null == Gs ? void 0 : Gs.transport) ? {
              transport: Gs.transport
            } : {}), ys.length ? {
              fireCallbackOnDrop: !0,
              callback: ss => {
                if (ss.statusCode >= 200 && 300 > ss.statusCode)
                  for (const {
                      channel: ws,
                      update: Gs
                    }
                    of ys) this._markMetaIdentifierDelivered(ws, Gs.value)
              }
            } : {});
          if (!this.config.request_batching || Gs && !(null == Gs ? void 0 : Gs._batchKey) || (null == Gs ? void 0 : Gs.send_instantly)) {
            var es;
            let ss;
            !Os.transport && !Os.callback && DG(null !== (es = this.config.request_headers) && void 0 !== es ? es : {}) && this._isPageUnloading && (ss = "sendBeacon"), this._send_retriable_request(Os, ss)
          } else this._requestQueue.enqueue(Os);
          return Us
        }
        _addCaptureHook(ss) {
          return this.on("eventCaptured", (ws => ss(ws.event, ws)))
        }
        getExtension(ss) {
          var ws;
          return null === (ws = this._browserClientAdapter) || void 0 === ws ? void 0 : ws.getExtension(ss)
        }
        _getBrowserClientAdapter() {
          var ss;
          return null !== (ss = this._browserClientAdapter) && void 0 !== ss ? ss : this._browserClientAdapter = new zo(this)
        }
        _registerExtensionEventProperties(ss) {
          this._extensionEventPropertyProducers.push(ss);
          let ws = !0;
          return () => {
            if (!ws) return;
            ws = !1;
            const Gs = this._extensionEventPropertyProducers.indexOf(ss); - 1 !== Gs && this._extensionEventPropertyProducers.splice(Gs, 1)
          }
        }
        _processCookieIdentityChange() {
          let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var ws, Gs, us;
          return !!(null === (ws = this.persistence) || void 0 === ws ? void 0 : ws.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (us = this.sessionPersistence) || void 0 === us || us.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (Gs = this.featureFlags) || void 0 === Gs || Gs.reset(), ss && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(ss, ws, Gs, us, cs) {
          if (Gs = Gs || new Date, !this.persistence || !this.sessionPersistence) return ws;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const Es = cs ? void 0 : this.persistence.remove_event_timer(ss);
          let Ks = gn({}, ws);
          if (Ks.token = this.config.token, Ks.$config_defaults = this.config.defaults, this._inCookielessMode() && (Ks[Ow] = !0), "$snapshot" === ss) {
            const ss = gn(gn({}, this.persistence.properties()), this.sessionPersistence.properties());
            return Ks.distinct_id = ss.distinct_id, (!FG(Ks.distinct_id) && !eG(Ks.distinct_id) || zG(Ks.distinct_id)) && LE.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), Ks
          }
          const bs = function(ss, ws, Gs) {
            let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var cs, Es, Ks, bs;
            if (!KG) return {};
            const os = ss ? [...fK, ...ws || []] : [],
              [Zs, Us] = iu(KG),
              [Ps, xs] = function(ss) {
                for (let ws = 0; un.length > ws; ws++) {
                  const [Gs, us, ns] = un[ws], cs = ss.match(Gs);
                  if (cs) {
                    const ws = ns && ss.match(ns) || cs;
                    return [us, (null == ws ? void 0 : ws[1]) || ""]
                  }
                }
                return ["", ""]
              }(KG),
              qs = function() {
                const ss = "u" > typeof navigator ? navigator : void 0;
                return (null == ss ? void 0 : ss.brave) ? {
                  brave: !0
                } : {}
              }(),
              ks = {};
            yG(Gs) || (ks.detectGoogleSearchApp = Gs);
            const Qs = {},
              Ms = null === (cs = navigator) || void 0 === cs || null === (cs = cs.userAgentData) || void 0 === cs ? void 0 : cs.platform,
              ls = null === (Es = navigator) || void 0 === Es ? void 0 : Es.maxTouchPoints,
              Cs = null == iw || null === (Ks = iw.screen) || void 0 === Ks ? void 0 : Ks.width,
              ms = null == iw || null === (bs = iw.screen) || void 0 === bs ? void 0 : bs.height,
              gs = null == iw ? void 0 : iw.devicePixelRatio;
            yG(Ms) || (Qs.userAgentDataPlatform = Ms), yG(ls) || (Qs.maxTouchPoints = ls), yG(Cs) || (Qs.screenWidth = Cs), yG(ms) || (Qs.screenHeight = ms), yG(gs) || (Qs.devicePixelRatio = gs);
            const rs = aE(XE({
              $os: Zs,
              $os_version: Us,
              $browser: Nu(KG, navigator.vendor, qs, ks),
              $webview_app: Ps,
              $webview_app_version: xs,
              $device: sn(KG),
              $device_type: wn(KG, Qs),
              $timezone: tK(),
              $timezone_offset: Jj()
            }), {
              $current_url: YK(us ? Pn(null == uG ? void 0 : uG.href) : null == uG ? void 0 : uG.href, os, XK),
              $host: null == uG ? void 0 : uG.host,
              $pathname: null == uG ? void 0 : uG.pathname,
              $raw_user_agent: KG.length > 1e3 ? KG.substring(0, 997) + "..." : KG,
              $browser_version: Au(KG, navigator.vendor, qs, ks),
              $browser_language: wj(),
              $browser_language_prefix: Gj(),
              $screen_height: null == iw ? void 0 : iw.screen.height,
              $screen_width: null == iw ? void 0 : iw.screen.width,
              $viewport_height: null == iw ? void 0 : iw.innerHeight,
              $viewport_width: null == iw ? void 0 : iw.innerWidth,
              $lib: ns.LIB_NAME,
              $lib_version: ns.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return ns.SDK_DIST_CHANNEL && (rs.$sdk_dist_channel = ns.SDK_DIST_CHANNEL), rs
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: ss,
              windowId: ws
            } = this.sessionManager.checkAndGetSessionAndWindowId(cs, Gs.getTime(), !0);
            Ks.$session_id = ss, Ks.$window_id = ws
          }
          this.sessionPropsManager && aE(Ks, this.sessionPropsManager.getSessionProps());
          try {
            var os;
            if (this.sessionRecording) {
              const ws = this.sessionRecording.sdkDebugProperties,
                Gs = !this._replayDebugPropertiesPaused && Ro(ss);
              for (const ss in ws)(Gs || xG(So, ss)) && (Ks[ss] = ws[ss])
            }
            Ks.$sdk_debug_retry_queue_size = null === (os = this._retryQueue) || void 0 === os ? void 0 : os.length
          } catch (ss) {
            Ks.$sdk_debug_error_capturing_properties = String(ss)
          }
          let Zs;
          if (this.requestRouter.region === bo && (Ks.$lib_custom_api_host = this.config.api_host), Zs = "$pageview" !== ss || cs ? "$pageleave" !== ss || cs ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(Gs) : this.pageViewManager.doPageView(Gs, us), Ks = aE(Ks, Zs), "$pageview" === ss && GG && (Ks.title = GG.title), !yG(Es)) {
            const ss = Gs.getTime() - Es;
            Ks.$duration = parseFloat((ss / 1e3).toFixed(3))
          }
          KG && this.config.opt_out_useragent_filter && (Ks.$browser_type = this._is_bot() ? "bot" : "browser");
          const Us = this.persistence.properties(),
            Ps = this.sessionPersistence.properties(),
            xs = Ks.$groups,
            qs = Us.$groups;
          rG(xs) && !DG(xs) && (Ks.$groups = gn(gn({}, rG(qs) ? qs : {}), xs)), YE(["$referrer", "$referring_domain"], (ss => {
            ss in Us && delete Ps[ss]
          }));
          const ks = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const ns of this._extensionEventPropertyProducers.slice()) try {
              aE(ks, ns())
            } catch (ss) {
              LE.error("Failed to produce browser extension event properties", ss)
            }
          Ks = aE({}, bs, Us, Ps, gn(gn({}, ks), Ks)), Ks.$is_identified = this._isIdentified(), mG(this.config.property_denylist) ? YE(this.config.property_denylist, (function(ss) {
            delete Ks[ss]
          })) : LE.error(ho + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const Qs = this.config.sanitize_properties;
          Qs && (LE.error(To), Ks = Qs(Ks, ss));
          const Ms = this._hasPersonProcessing();
          return Ks.$process_person_profile = Ms, Ms && !cs && this._requirePersonProcessing("_calculate_event_properties"), Ks
        }
        _calculate_set_once_properties(ss) {
          let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var us;
          if (!this.persistence || !this._hasPersonProcessing()) return ss;
          if (this._personProcessingSetOncePropertiesSent && !Gs) return ss;
          const ns = this.persistence.get_initial_props(),
            cs = null === (us = this.sessionPropsManager) || void 0 === us ? void 0 : us.getSetOnceProps();
          let Es = aE({}, ns, cs || {}, ss || {});
          const Ks = this.config.sanitize_properties;
          return Ks && (LE.error(To), Es = Ks(Es, "$set_once")), ws && (this._personProcessingSetOncePropertiesSent = !0), DG(Es) ? void 0 : Es
        }
        register(ss, ws) {
          var Gs;
          null === (Gs = this.persistence) || void 0 === Gs || Gs.register(ss, ws)
        }
        register_once(ss, ws, Gs) {
          var us;
          null === (us = this.persistence) || void 0 === us || us.register_once(ss, ws, Gs)
        }
        register_for_session(ss) {
          var ws, Gs;
          null === (ws = this.persistence) || void 0 === ws || ws.syncCookieProperties(), this._processCookieIdentityChange(), null === (Gs = this.sessionPersistence) || void 0 === Gs || Gs.register(ss), Object.keys(ss).forEach((ss => this._sessionRegisteredPropKeys.add(ss))), this._persistSessionRegisteredPropKeys()
        }
        unregister(ss) {
          var ws;
          null === (ws = this.persistence) || void 0 === ws || ws.unregister(ss)
        }
        unregister_for_session(ss) {
          var ws;
          null === (ws = this.sessionPersistence) || void 0 === ws || ws.unregister(ss), this._sessionRegisteredPropKeys.delete(ss), this._persistSessionRegisteredPropKeys()
        }
        _register_single(ss, ws) {
          this.register({
            [ss]: ws
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((ss => {
            var ws;
            null === (ws = this.sessionPersistence) || void 0 === ws || ws.unregister(ss)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var ss;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (ss = this.sessionPersistence) || void 0 === ss ? void 0 : ss._disabled) || !OJ._is_supported()) return void OJ._remove(this._sessionRegisteredPropertiesStorageKey);
          const ws = [];
          this._sessionRegisteredPropKeys.forEach((ss => ws.push(ss))), ws.length > 0 ? OJ._set(this._sessionRegisteredPropertiesStorageKey, ws) : OJ._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(ss, ws) {
          var Gs;
          return null === (Gs = this.featureFlags) || void 0 === Gs ? void 0 : Gs.getFeatureFlag(ss, ws)
        }
        getFeatureFlagPayload(ss) {
          var ws;
          return null === (ws = this.featureFlags) || void 0 === ws ? void 0 : ws.getFeatureFlagPayload(ss)
        }
        getFeatureFlagResult(ss, ws) {
          var Gs;
          return null === (Gs = this.featureFlags) || void 0 === Gs ? void 0 : Gs.getFeatureFlagResult(ss, ws)
        }
        getAllFeatureFlags() {
          var ss, ws;
          return null !== (ss = null === (ws = this.featureFlags) || void 0 === ws ? void 0 : ws.getAllFeatureFlags()) && void 0 !== ss ? ss : []
        }
        isFeatureEnabled(ss, ws) {
          var Gs, us;
          return null !== (Gs = null === (us = this.featureFlags) || void 0 === us ? void 0 : us.isFeatureEnabled(ss, ws)) && void 0 !== Gs ? Gs : null == ws ? void 0 : ws.defaultValue
        }
        reloadFeatureFlags() {
          var ss;
          null === (ss = this.featureFlags) || void 0 === ss || ss.reloadFeatureFlags()
        }
        updateFlags(ss, ws, Gs) {
          var us;
          null === (us = this.featureFlags) || void 0 === us || us.updateFlags(ss, ws, Gs)
        }
        updateEarlyAccessFeatureEnrollment(ss, ws, Gs) {
          var us;
          null === (us = this.featureFlags) || void 0 === us || us.updateEarlyAccessFeatureEnrollment(ss, ws, Gs)
        }
        getEarlyAccessFeatures(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Gs = arguments.length > 2 ? arguments[2] : void 0;
          var us;
          return null === (us = this.featureFlags) || void 0 === us ? void 0 : us.getEarlyAccessFeatures(ss, ws, Gs)
        }
        on(ss, ws) {
          return this._internalEventEmitter.on(ss, ws)
        }
        onFeatureFlags(ss) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(ss) : (ss([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(ss) {
          return this.surveys ? this.surveys.onSurveysLoaded(ss) : (ss([], {
            isLoaded: !1,
            error: Ho
          }), () => {})
        }
        onSessionId(ss) {
          var ws, Gs;
          return null !== (ws = null === (Gs = this.sessionManager) || void 0 === Gs ? void 0 : Gs.onSessionId(ss)) && void 0 !== ws ? ws : () => {}
        }
        getSurveys(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(ss, ws) : ss([], {
            isLoaded: !1,
            error: Ho
          })
        }
        getActiveMatchingSurveys(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(ss, ws) : ss([], {
            isLoaded: !1,
            error: Ho
          })
        }
        onActiveMatchingSurveysChanged(ss) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(ss) : (ss([], {
            isLoaded: !1,
            error: Ho
          }), () => {})
        }
        renderSurvey(ss, ws) {
          var Gs;
          null === (Gs = this.surveys) || void 0 === Gs || Gs.renderSurvey(ss, ws)
        }
        displaySurvey(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qo;
          var Gs;
          null === (Gs = this.surveys) || void 0 === Gs || Gs.displaySurvey(ss, ws)
        }
        cancelPendingSurvey(ss) {
          var ws;
          null === (ws = this.surveys) || void 0 === ws || ws.cancelPendingSurvey(ss)
        }
        canRenderSurvey(ss) {
          var ws, Gs;
          return null !== (ws = null === (Gs = this.surveys) || void 0 === Gs ? void 0 : Gs.canRenderSurvey(ss)) && void 0 !== ws ? ws : {
            visible: !1,
            disabledReason: Ho
          }
        }
        canRenderSurveyAsync(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var Gs, us;
          return null !== (Gs = null === (us = this.surveys) || void 0 === us ? void 0 : us.canRenderSurveyAsync(ss, ws)) && void 0 !== Gs ? Gs : Promise.resolve({
            visible: !1,
            disabledReason: Ho
          })
        }
        _validateIdentifyId(ss) {
          return !ss || zG(ss) ? (LE.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === ss ? (LE.critical(`The string "${ss}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(ss.toLowerCase()) && !["undefined", "null"].includes(ss.toLowerCase()) || (LE.critical(`The string "${ss}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(ss, ws, Gs) {
          if (!this.__loaded || !this.persistence) return LE.uninitializedWarning("posthog.identify");
          if (eG(ss) && (ss = ss.toString(), LE.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(ss)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const us = this.get_distinct_id(),
            ns = this.persistence.syncCookieProperties() && this.get_distinct_id() !== us,
            cs = this._processCookieIdentityChange(!1),
            Es = this.persistence._beginCookieSyncSuppression();
          let Ks = !1;
          try {
            const us = this.get_distinct_id();
            this.register({
              $user_id: ss
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: us
            }, ""), ss !== us && ss !== this.get_property("__alias") && (this.unregister(zs), this.register({
              distinct_id: ss
            }));
            const Es = (this.persistence.get_property("$user_state") || "anonymous") === vw,
              os = ss !== us,
              Zs = !os && Es;
            if (os && Es) {
              var bs;
              const ns = this.config.reuseAnonymousId ? {
                distinct_id: ss
              } : {
                distinct_id: ss,
                $anon_distinct_id: us
              };
              this.persistence.set_property(Cw, Yw), this.setPersonPropertiesForFlags({
                $set: ws || {},
                $set_once: Gs || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", ns, {
                $set: ws || {},
                $set_once: Gs || {}
              }) && (this._cachedPersonProperties = jo(ss, ws, Gs)), null === (bs = this.featureFlags) || void 0 === bs || bs.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : us)
            } else if (Zs) {
              this.persistence.set_property(Cw, Yw);
              const us = ws || {},
                ns = Gs || {};
              this.setPersonPropertiesForFlags({
                $set: us,
                $set_once: ns
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: us,
                $set_once: ns
              }) && (this._cachedPersonProperties = jo(ss, ws, Gs))
            } else(ws || Gs) && this.setPersonProperties(ws, Gs);
            os || ns || cs ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(Qs)) : Zs && (ws || Gs) && this.reloadFeatureFlags(), Ks = !0
          } finally {
            Es && this.persistence._endCookieSyncSuppression(Ks)
          }
        }
        setPersonProperties(ss, ws) {
          if (!ss && !ws) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const Gs = jo(this.get_distinct_id(), ss, ws);
          this._cachedPersonProperties !== Gs ? (this.setPersonPropertiesForFlags({
            $set: ss || {},
            $set_once: ws || {}
          }, !0), this.capture("$set", {
            $set: ss || {},
            $set_once: ws || {}
          }) && (this._cachedPersonProperties = Gs)) : LE.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(ss) {
          var ws;
          const Gs = (mG(ss) ? ss : [ss]).filter((ss => FG(ss) && ss.length > 0));
          0 !== Gs.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (ws = this.featureFlags) || void 0 === ws || ws.unsetPersonPropertiesForFlags(Gs, !0), this.capture("$set", {
            $unset: Gs
          }), this._cachedPersonProperties = null)
        }
        group(ss, ws, Gs) {
          var us;
          if (!ss || !ws) return void LE.error("posthog.group requires a group type and group key");
          null === (us = this.persistence) || void 0 === us || us.syncCookieProperties(), this._processCookieIdentityChange();
          const ns = this.getGroups(),
            cs = ns[ss] !== ws;
          if (cs && this.resetGroupPropertiesForFlags(ss), this.register({
              $groups: gn(gn({}, ns), {}, {
                [ss]: ws
              })
            }), (cs || Gs) && this._hasPersonProcessing()) {
            const us = {
              $group_type: ss,
              $group_key: ws
            };
            Gs && (us.$group_set = Gs), this.capture(dw, us)
          }
          Gs && this.setGroupPropertiesForFlags({
            [ss]: Gs
          }), cs && !Gs && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(ss) {
          let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var Gs;
          null === (Gs = this.featureFlags) || void 0 === Gs || Gs.setPersonPropertiesForFlags(ss, ws)
        }
        resetPersonPropertiesForFlags() {
          let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var ws;
          null === (ws = this.featureFlags) || void 0 === ws || ws.resetPersonPropertiesForFlags(ss)
        }
        setGroupPropertiesForFlags(ss) {
          let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var Gs;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (Gs = this.featureFlags) || void 0 === Gs || Gs.setGroupPropertiesForFlags(ss, ws))
        }
        resetGroupPropertiesForFlags(ss) {
          var ws;
          null === (ws = this.featureFlags) || void 0 === ws || ws.resetGroupPropertiesForFlags(ss)
        }
        reset(ss) {
          const ws = HG(ss) ? ss : null == ss ? void 0 : ss.resetDeviceID,
            Gs = HG(ss) || null == ss ? void 0 : ss.bootstrap;
          this._reset(ws, !1, Gs)
        }
        _reset(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Gs = arguments.length > 2 ? arguments[2] : void 0;
          var us, ns, cs, Es, Ks, bs;
          if (LE.info("reset"), !this.__loaded) return LE.uninitializedWarning("posthog.reset");
          const os = null == Gs ? void 0 : Gs.sessionID;
          this.config.bootstrap = Gs || (null === (us = this._originalUserConfig) || void 0 === us ? void 0 : us.bootstrap) || {}, null === (ns = this.featureFlags) || void 0 === ns || null === (cs = ns.updateConfig) || void 0 === cs || cs.call(ns, this.config, this._shouldDisableFlags());
          const Zs = this.get_property(ys),
            Us = this.get_property(Fs),
            Ps = this.get_property(as);
          null === (Es = this.sessionRecording) || void 0 === Es || Es.flushBeforeIdentityReset();
          const xs = this.is_capturing();
          ws || this.consent.reset(), ws || !xs || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const qs = null === (Ks = this.persistence) || void 0 === Ks || null === (bs = Ks._beginCookieSyncSuppression) || void 0 === bs ? void 0 : bs.call(Ks),
            ks = this._isConsentTransition;
          this._isConsentTransition = ks || ws;
          let Qs = !1;
          try {
            var Ms, ls, Cs, ms, gs, rs, Ds, zs, Os, Is, es, Bs, Hs;
            if (null === (Ms = this.persistence) || void 0 === Ms || Ms.clear(), null === (ls = this.sessionPersistence) || void 0 === ls || ls.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), yG(Ps) || null === (Is = this.persistence) || void 0 === Is || Is.register({
                $session_recording_remote_config: Ps
              }), null === (Cs = this.surveys) || void 0 === Cs || Cs.reset(), null === (ms = this.featureFlags) || void 0 === ms || ms.reset(), null === (gs = this.conversations) || void 0 === gs || gs.reset(), null === (rs = this.logs) || void 0 === rs || rs.reset(), null === (Ds = this.metrics) || void 0 === Ds || Ds.reset(), null === (zs = this.persistence) || void 0 === zs || zs.set_property("$user_state", "anonymous"), null === (Os = this.sessionManager) || void 0 === Os || Os.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: zw,
              $device_id: null
            }, "");
            else {
              const ws = this.config.get_device_id(KJ());
              this.register_once({
                distinct_id: ws,
                $device_id: ss ? ws : Zs
              }, ""), ss || yG(Us) || this.register({
                [Fs]: Us
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), Gs && (Gs.distinctID && !this._inCookielessMode() && (null === (Hs = this.persistence) || void 0 === Hs || Hs.set_property("$user_state", Gs.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: Gs.distinctID
              })), null === (es = this.featureFlags) || void 0 === es || es.initialize(), !IG(os) && !(null === (Bs = this.sessionManager) || void 0 === Bs ? void 0 : Bs.setBootstrapSessionId(os, !0)))) {
              const ss = gn({}, Gs);
              delete ss.sessionID, this.config.bootstrap = ss
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, Qs = !0
          } finally {
            var Ts, hs;
            this._isConsentTransition = ks, qs && (null === (Ts = this.persistence) || void 0 === Ts || null === (hs = Ts._endCookieSyncSuppression) || void 0 === hs || hs.call(Ts, Qs))
          }
          this.reloadFeatureFlags()
        }
        shutdown(ss) {
          var ws = this;
          return aG((function*() {
            if (!ws.__loaded) return void LE.uninitializedWarning("posthog.shutdown");
            ws._isShutdown = !0, clearTimeout(ws._extensionInitTimeout), ws._extensionInitTimeout = void 0;
            const ss = ws._featureFlagsReloadingUnsubscribe;
            ws._featureFlagsReloadingUnsubscribe = void 0;
            for (const Gs of [() => {
                var ss;
                return null === (ss = ws.sessionRecording) || void 0 === ss ? void 0 : ss.dispose()
              }, () => {
                var ss;
                return null === (ss = ws.logs) || void 0 === ss ? void 0 : ss.flushLogs("sendBeacon")
              }, () => {
                var ss;
                return null === (ss = ws.metrics) || void 0 === ss ? void 0 : ss.flush("sendBeacon")
              }, () => {
                var ss;
                return null === (ss = ws.metrics) || void 0 === ss ? void 0 : ss.dispose()
              }, () => {
                var ss;
                return null === (ss = ws.logs) || void 0 === ss ? void 0 : ss.dispose()
              }, () => {
                var ss;
                return null === (ss = ws.surveys) || void 0 === ss ? void 0 : ss.dispose()
              }, () => {
                var ss;
                return null === (ss = ws.autocapture) || void 0 === ss ? void 0 : ss.dispose()
              }, () => null == ss ? void 0 : ss(), () => {
                var ss;
                return null === (ss = ws._requestQueue) || void 0 === ss ? void 0 : ss.unload()
              }, () => {
                var ss;
                return null === (ss = ws._retryQueue) || void 0 === ss ? void 0 : ss.unload()
              }, () => {
                var ss;
                return null === (ss = ws.featureFlags) || void 0 === ss ? void 0 : ss.destroy()
              }, () => {
                var ss;
                return null === (ss = ws.persistence) || void 0 === ss ? void 0 : ss.destroy()
              }, () => {
                var ss;
                return null === (ss = ws.sessionPersistence) || void 0 === ss ? void 0 : ss.destroy()
              }]) try {
              const ss = Gs();
              ss && gG(ss.then) && ss.then(void 0, (ss => {
                LE.error("Error during shutdown", ss)
              }))
            } catch (ss) {
              LE.error("Error during shutdown", ss)
            }
          }))()
        }
        setIdentity(ss, ws) {
          var Gs;
          delete this.config.identity_claims, this.config.identity_distinct_id = ss, this.config.identity_hash = ws, this.alias(ss), null === (Gs = this.conversations) || void 0 === Gs || Gs._onIdentityChanged()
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
          var ss, ws;
          return null !== (ss = null === (ws = this.sessionManager) || void 0 === ws ? void 0 : ws.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== ss ? ss : ""
        }
        get_session_replay_url(ss) {
          if (!this.sessionManager) return "";
          const {
            sessionId: ws,
            sessionStartTimestamp: Gs
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let us = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${ws}`);
          if ((null == ss ? void 0 : ss.withTimestamp) && Gs) {
            var ns;
            const ws = null !== (ns = ss.timestampLookBack) && void 0 !== ns ? ns : 10;
            if (!Gs) return us;
            us += `?t=${Math.max(Math.floor(((new Date).getTime()-Gs)/1e3)-ws,0)}`
          }
          return us
        }
        alias(ss, ws) {
          return ss === this.get_property("$people_distinct_id") ? (LE.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (yG(ws) && (ws = this.get_distinct_id()), ss !== ws ? (this._register_single(zs, ss), this.capture("$create_alias", {
            alias: ss,
            distinct_id: ws
          })) : (LE.warn("alias matches current distinct_id - skipping api call."), this.identify(ss), -1)) : void 0
        }
        set_config(ss) {
          const ws = gn({}, this.config);
          if (rG(ss)) {
            var Gs, us, ns, Es, Ks, bs, os, Zs, Us, Ps, xs, qs, ks, Qs;
            aE(this.config, No(ss));
            const gs = this._is_persistence_disabled();
            if (this.persistence) {
              const ss = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var Ms, ls;
              if (ss && this.sessionPersistence !== this.persistence && (null === (Ms = this.sessionPersistence) || void 0 === Ms || Ms.remove(), null === (ls = this.sessionPersistence) || void 0 === ls || ls.destroy()), this.persistence.update_config(this.config, ws, gs), ss) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new lj(gn(gn({}, this.config), {}, {
                persistence: "sessionStorage"
              }), gs, !1);
              else {
                var Cs;
                null === (Cs = this.sessionPersistence) || void 0 === Cs || Cs.update_config(gn(gn({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), gn(gn({}, ws), {}, {
                  persistence: "sessionStorage"
                }), gs)
              }
            }
            const rs = this._checkLocalStorageForDebug(this.config.debug);
            var ms;
            HG(rs) && (this.config.debug = rs), HG(this.config.debug) && (this.config.debug ? (cs.DEBUG = !0, xJ._is_supported() && xJ._set("ph_debug", !0), LE.info("set_config", {
              config: ss,
              oldConfig: ws,
              newConfig: gn({}, this.config)
            })) : (cs.DEBUG = !1, xJ._is_supported() && xJ._remove("ph_debug"))), null === (Gs = this.featureFlags) || void 0 === Gs || null === (us = Gs.updateConfig) || void 0 === us || us.call(Gs, this.config, this._shouldDisableFlags()), null === (ns = this.exceptionObserver) || void 0 === ns || ns.onConfigChange(), null === (Es = this.exceptions) || void 0 === Es || Es.onConfigChange(), null === (Ks = this.metrics) || void 0 === Ks || Ks.onConfigChange(), null === (bs = this.webMCP) || void 0 === bs || bs.startIfEnabled(), null === (os = this.sessionRecording) || void 0 === os || os.startIfEnabledOrStop(), null === (Zs = this.tracingHeaders) || void 0 === Zs || Zs.startIfEnabledOrStop(), null === (Us = this.autocapture) || void 0 === Us || Us.startIfEnabled(), null === (Ps = this.heatmaps) || void 0 === Ps || Ps.startIfEnabled(), ("capture_pageview" in ss || "disable_capture_url_hashes" in ss) && (null === (ms = this.historyAutocapture) || void 0 === ms || ms.startIfEnabledOrStop()), null === (xs = this.exceptionObserver) || void 0 === xs || xs.startIfEnabledOrStop(), null === (qs = this.deadClicksAutocapture) || void 0 === qs || qs.startIfEnabledOrStop(), null === (ks = this.surveys) || void 0 === ks || ks.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (Qs = this.externalIntegrations) || void 0 === Qs || Qs.startIfEnabledOrStop(), !ws.segment && this.config.segment && this.persistence && zK(this, eo, !1)
          }
        }
        _overrideSDKInfo(ss, ws) {
          cs.LIB_NAME = ss, cs.LIB_VERSION = ws
        }
        startSessionRecording(ss) {
          const ws = !0 === ss,
            Gs = {
              sampling: ws || !!(null == ss ? void 0 : ss.sampling),
              linked_flag: ws || !!(null == ss ? void 0 : ss.linked_flag),
              url_trigger: ws || !!(null == ss ? void 0 : ss.url_trigger),
              event_trigger: ws || !!(null == ss ? void 0 : ss.event_trigger)
            };
          var us, ns, cs, Es, Ks;
          Object.values(Gs).some(Boolean) && (null === (us = this.sessionManager) || void 0 === us || us.checkAndGetSessionAndWindowId(), Gs.sampling && (null === (ns = this.sessionRecording) || void 0 === ns || ns.overrideSampling()), Gs.linked_flag && (null === (cs = this.sessionRecording) || void 0 === cs || cs.overrideLinkedFlag()), Gs.url_trigger && (null === (Es = this.sessionRecording) || void 0 === Es || Es.overrideTrigger("url")), Gs.event_trigger && (null === (Ks = this.sessionRecording) || void 0 === Ks || Ks.overrideTrigger("event"))), this.set_config({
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
        captureException(ss, ws) {
          try {
            if (!this.exceptions) return;
            const Gs = this.exceptions.buildProperties(ss, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(gn(gn({}, Gs), ws))
          } catch (ss) {
            return
          }
        }
        addExceptionStep(ss, ws) {
          var Gs;
          null === (Gs = this.exceptions) || void 0 === Gs || Gs.addExceptionStep(ss, ws)
        }
        captureLog(ss) {
          var ws;
          null === (ws = this.logs) || void 0 === ws || ws.captureLog(ss)
        }
        get logger() {
          var ws, Gs;
          return null !== (ws = null === (Gs = this.logs) || void 0 === Gs ? void 0 : Gs.logger) && void 0 !== ws ? ws : ss._noopLogger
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
          var ws, Gs;
          return null !== (ws = null === (Gs = this.toolbar) || void 0 === Gs ? void 0 : Gs.loadToolbar(ss)) && void 0 !== ws && ws
        }
        get_property(ss) {
          var ws;
          return null === (ws = this.persistence) || void 0 === ws ? void 0 : ws.props[ss]
        }
        getSessionProperty(ss) {
          var ws;
          return null === (ws = this.sessionPersistence) || void 0 === ws ? void 0 : ws.props[ss]
        }
        toString() {
          var ss;
          let ws = null !== (ss = this.config.name) && void 0 !== ss ? ss : vo;
          return ws !== vo && (ws = "posthog." + ws), ws
        }
        _isIdentified() {
          var ss, ws;
          return "identified" === (null === (ss = this.persistence) || void 0 === ss ? void 0 : ss.get_property("$user_state")) || "identified" === (null === (ws = this.sessionPersistence) || void 0 === ws ? void 0 : ws.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var ss, ws;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && DG(this.getGroups()) && !(null === (ss = this.persistence) || void 0 === ss || null === (ss = ss.props) || void 0 === ss ? void 0 : ss.__alias) && !(null === (ws = this.persistence) || void 0 === ws || null === (ws = ws.props) || void 0 === ws ? void 0 : ws.$epp))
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
          return "never" === this.config.person_profiles ? (LE.error(ss + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(Fw, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const ss = this.consent.isOptedOut();
          return this.config.disable_persistence || ss && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var ss, ws;
          const Gs = this._is_persistence_disabled();
          var us, ns, cs;
          return this.is_capturing() || null === (us = this.logs) || void 0 === us || us._onOptOut(), (null === (ss = this.persistence) || void 0 === ss ? void 0 : ss._disabled) !== Gs && (null === (ns = this.persistence) || void 0 === ns || ns.set_disabled(Gs)), (null === (ws = this.sessionPersistence) || void 0 === ws ? void 0 : ws._disabled) !== Gs && (null === (cs = this.sessionPersistence) || void 0 === cs || cs.set_disabled(Gs)), this._persistSessionRegisteredPropKeys(), Gs
        }
        opt_in_capturing(ws) {
          var Gs;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var us, ns, cs, Es, Ks, bs;
              null === (us = this.sessionRecording) || void 0 === us || us.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (ns = this.sessionManager) || void 0 === ns || ns.destroy(), null === (cs = this.pageViewManager) || void 0 === cs || cs.destroy(), this.sessionManager = new so(this), this.pageViewManager = new BK(this), this.persistence && (this.sessionPropsManager = new Xb(this, this.sessionManager, this.persistence));
              const ws = null !== (Es = null === (Ks = this.config.__extensionClasses) || void 0 === Ks ? void 0 : Ks.sessionRecording) && void 0 !== Es ? Es : null === (bs = ss.__defaultExtensionClasses) || void 0 === bs ? void 0 : bs.sessionRecording;
              var os, Zs;
              ws && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new ws(this)), this._lastRemoteConfig && (null === (os = this.sessionRecording) || void 0 === os || null === (Zs = os.onRemoteConfig) || void 0 === Zs || Zs.call(os, this._lastRemoteConfig)))
            }
            var Us, Ps;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (Gs = this.sessionRecording) || void 0 === Gs || Gs.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (Us = this.surveys) || void 0 === Us || Us.loadIfEnabled()), (yG(null == ws ? void 0 : ws.captureEventName) || (null == ws ? void 0 : ws.captureEventName)) && this.capture(null !== (Ps = null == ws ? void 0 : ws.captureEventName) && void 0 !== Ps ? Ps : "$opt_in", null == ws ? void 0 : ws.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else LE.warn(Bo)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : LE.warn(Bo)
        }
        _enterCookielessMode() {
          var ss, ws;
          const Gs = this.sessionRecording;
          null == Gs || Gs.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: zw,
            $device_id: null
          }), this._removeExtension(Gs), this.sessionRecording = void 0, null === (ss = this.sessionManager) || void 0 === ss || ss.destroy(), null === (ws = this.pageViewManager) || void 0 === ws || ws.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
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
          return wG ? wo(wG, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          GG && ("visible" === GG.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(Nw, {
            title: GG.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (GG.removeEventListener(gs, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), sJ(GG, gs, this._visibilityStateListener)))
        }
        debug(ss) {
          !1 === ss ? (null == iw || iw.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == iw || iw.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const ss = this._originalUserConfig || {};
          return "advanced_disable_flags" in ss ? !!ss.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (LE.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(ss, ws, Gs, us, ns) {
            const cs = ws in ss && !IG(ss[ws]),
              Es = Gs in ss && !IG(ss[Gs]);
            return cs ? ss[ws] : !!Es && (ns && ns.warn(`Config field '${Gs}' is deprecated. Please use '${ws}' instead. The old field will be removed in a future major version.`), ss[Gs])
          }(ss, "advanced_disable_flags", "advanced_disable_decide", 0, LE)
        }
        _runBeforeSend(ss) {
          var ws;
          if (IG(this.config.before_send)) return ss;
          const Gs = Object.keys(null !== (ws = ss.properties) && void 0 !== ws ? ws : {}).filter(hG),
            us = mG(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let ns = ss;
          for (const cs of us) try {
            if (ns = cs(ns), IG(ns)) {
              const ws = `Event '${ss.event}' was rejected in beforeSend function`;
              return TG(ss.event) ? LE.warn(`${ws}. This can cause unexpected behavior.`) : LE.info(ws), null
            }
            ns.properties && !DG(ns.properties) || LE.warn(`Event '${ss.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (ws) {
            return LE.error(`Error in beforeSend function for event '${ss.event}':`, ws), null
          }
          for (const cs of Gs)
            if (ns.properties && IG(ns.properties[cs])) return LE.warn(`Event '${ss.event}' had its '${cs}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return ns
        }
        getPageViewId() {
          var ss;
          return null === (ss = this.pageViewManager._currentPageview) || void 0 === ss ? void 0 : ss.pageViewId
        }
        captureTraceFeedback(ss, ws) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(ss),
            $ai_feedback_text: ws
          })
        }
        captureTraceMetric(ss, ws, Gs) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(ss),
            $ai_metric_name: ws,
            $ai_metric_value: String(Gs)
          })
        }
        _checkLocalStorageForDebug(ss) {
          const ws = HG(ss) && !ss,
            Gs = xJ._is_supported() && "true" === xJ._get("ph_debug");
          return !ws && (!!Gs || ss)
        }
      };
    Ao.__defaultExtensionClasses = {}, Ao._noopLogger = (() => {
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
      function(ss, ws) {
        for (let Gs = 0; ws.length > Gs; Gs++) ss.prototype[ws[Gs]] = NE(ss.prototype[ws[Gs]])
      }(Ao, ["identify"]);
    var io = class {
      constructor(ss) {
        this.disabled = !1 === ss;
        const ws = rG(ss) ? ss : {};
        this.thresholdPx = ws.threshold_px || 30, this.timeoutMs = ws.timeout_ms || 1e3, this.clickCount = ws.click_count || 3, this.clicks = []
      }
      isRageClick(ss, ws, Gs) {
        if (this.disabled) return !1;
        const us = this.clicks[this.clicks.length - 1];
        if (us && Math.abs(ss - us.x) + Math.abs(ws - us.y) < this.thresholdPx && this.timeoutMs > Gs - us.timestamp) {
          if (this.clicks.push({
              x: ss,
              y: ws,
              timestamp: Gs
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: ss,
          y: ws,
          timestamp: Gs
        }];
        return !1
      }
    };
    const sZ = "$copy_autocapture",
      wZ = pE("[AutoCapture]");

    function GZ(ss, ws) {
      return ws.length > ss ? ws.slice(0, ss) + "..." : ws
    }

    function uZ(ss) {
      if (ss.previousElementSibling) return ss.previousElementSibling;
      let ws = ss;
      do {
        ws = ws.previousSibling
      } while (ws && !HJ(ws));
      return ws
    }
    var nZ = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(ss) {
          var ws;
          if (!jK(ss)) return !0;
          const Gs = null !== (ws = this._refreshConfig().css_selector_ignorelist) && void 0 !== ws ? ws : NJ,
            us = new Set;
          let ns = ss;
          for (; ns;) {
            if (us.size >= 1e3 || us.has(ns)) return !0;
            us.add(ns);
            const ss = ns,
              ws = WJ(ss);
            if (xG(ws, "ph-no-capture") || xG(ws, "ph-sensitive") || bK(ss) || Gs.some((ws => YJ(ss, ws)))) return !0;
            const cs = ns.parentNode;
            ns = SJ(cs) ? cs.host : cs && HJ(cs) ? cs : null
          }
          return !1
        }
        _trackPointer(ss) {
          if (!this.isEnabled || "pointercancel" === ss.type) return void this._clearPointer();
          if ("pointerdown" === ss.type) {
            this._clearPointer();
            const Gs = pJ(ss);
            var ws;
            return void(ss.isPrimary && 0 === ss.button && !ss.ctrlKey && Gs && HJ(Gs) && (this._pointerDown = {
              target: Gs,
              excluded: this._isExcludedPointerTarget(Gs),
              id: ss.pointerId,
              x: ss.clientX,
              y: ss.clientY,
              released: !1,
              distinctId: null === (ws = this._client) || void 0 === ws ? void 0 : ws.distinctId
            }))
          }
          const Gs = this._pointerDown;
          Gs && (ss.pointerId !== Gs.id || Math.abs(ss.clientX - Gs.x) > 5 || Math.abs(ss.clientY - Gs.y) > 5 ? this._clearPointer() : "pointerup" === ss.type && (Gs.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(ss) {
          var ws;
          const Gs = this._pointerDown;
          this._clearPointer();
          const us = pJ(ss);
          if ((null == Gs ? void 0 : Gs.released) && Gs.target.isConnected && Gs.distinctId === (null === (ws = this._client) || void 0 === ws ? void 0 : ws.distinctId) && ss.pointerId === Gs.id && (ss.detail > 0 || "touch" === ss.pointerType || "pen" === ss.pointerType) && 0 === ss.button && 5 >= Math.abs(ss.clientX - Gs.x) && 5 >= Math.abs(ss.clientY - Gs.y) && us && (TJ(us, "html") || TJ(us, "body"))) {
            var ns;
            if (Gs.excluded) return null;
            const ss = null !== (ns = this._refreshConfig().css_selector_ignorelist) && void 0 !== ns ? ns : NJ;
            return [us, null == GG ? void 0 : GG.documentElement, null == GG ? void 0 : GG.body].some((ws => {
              if (!ws) return !1;
              const Gs = WJ(ws);
              return xG(Gs, "ph-no-capture") || xG(Gs, "ph-sensitive") || !jK(ws) || bK(ws) || ss.some((ss => YJ(ws, ss)))
            })) ? null : Gs.target
          }
        }
        constructor(ss) {
          this._configSource = ss, this.name = go, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new io(this._config.rageclick), this._elementSelectors = null
        }
        setup(ss) {
          this._compileUrlPatterns(), this._client = ss;
          const ws = ss.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? ws.dispose() : (this._remoteConfigSubscription = ws, this.startIfEnabled())
        }
        dispose() {
          var ss;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (ss = this._remoteConfigSubscription) || void 0 === ss || ss.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var ss, ws;
          return this._refreshConfig(), this._config.url_allowlist = null === (ss = this._config.url_allowlist) || void 0 === ss ? void 0 : ss.map((ss => new RegExp(ss))), this._config.url_ignorelist = null === (ws = this._config.url_ignorelist) || void 0 === ws ? void 0 : ws.map((ss => new RegExp(ss))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void wZ.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!iw || !GG) return;
          const ss = this._domEventHandler = ss => {
            ss = ss || (null == iw ? void 0 : iw.event);
            try {
              if ("blur" === ss.type) return void this._clearPointer();
              if (0 === ss.type.indexOf("pointer")) return void this._trackPointer(ss);
              const ws = "click" === ss.type ? this._recoverClickTarget(ss) : void 0;
              if (OG(ws)) return;
              this._captureEvent(ss, "$autocapture", ws)
            } catch (ss) {
              wZ.error("Failed to capture event", ss)
            }
          };
          if (sJ(iw, "blur", ss), sJ(GG, "submit", ss, {
              capture: !0
            }), sJ(GG, "change", ss, {
              capture: !0
            }), sJ(GG, "click", ss, {
              capture: !0
            }), YE(["pointerdown", "pointermove", "pointerup", "pointercancel"], (ws => {
              sJ(GG, ws, ss, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const ss = this._copiedTextHandler = ss => {
              ss = ss || (null == iw ? void 0 : iw.event);
              try {
                this._captureEvent(ss, sZ)
              } catch (ss) {
                wZ.error("Failed to capture clipboard event", ss)
              }
            };
            sJ(GG, "copy", ss, {
              capture: !0
            }), sJ(GG, "cut", ss, {
              capture: !0
            }), sJ(GG, "paste", ss, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == iw || iw.removeEventListener("blur", this._domEventHandler), YE(["pointerdown", "pointermove", "pointerup", "pointercancel"], (ss => {
            null == GG || GG.removeEventListener(ss, this._domEventHandler, !0)
          })), null == GG || GG.removeEventListener("submit", this._domEventHandler, !0), null == GG || GG.removeEventListener("change", this._domEventHandler, !0), null == GG || GG.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == GG || GG.removeEventListener("copy", this._copiedTextHandler, !0), null == GG || GG.removeEventListener("cut", this._copiedTextHandler, !0), null == GG || GG.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(ss) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !ss.ok) return void this.startIfEnabled();
          const ws = ss.config;
          ws.elementsChainAsString && (this._elementsChainAsString = ws.elementsChainAsString);
          const Gs = ws.autocapture_opt_out;
          var us;
          HG(Gs) && (null === (us = this._client) || void 0 === us || us.kv.set("$autocapture_disabled_server_side", Gs), this._isDisabledServerSide = Gs), this.startIfEnabled()
        }
        setElementSelectors(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          ss.size ? this._elementSelectorsByOwner.set(ws, new Set(ss)) : this._elementSelectorsByOwner.delete(ws);
          const Gs = new Set;
          this._elementSelectorsByOwner.forEach((ss => {
            ss.forEach((ss => Gs.add(ss)))
          })), this._elementSelectors = Gs
        }
        getElementSelectors(ss, ws) {
          var Gs;
          const us = [];
          return null === (Gs = this._elementSelectors) || void 0 === Gs || Gs.forEach((Gs => {
            const ns = null == GG ? void 0 : GG.querySelectorAll(Gs);
            null == ns || ns.forEach((ns => {
              ss !== ns && ws !== ns || xG(us, Gs) || us.push(Gs)
            }))
          })), us
        }
        get isEnabled() {
          var ss, ws;
          if (this._disposed) return !1;
          const Gs = null === (ss = this._client) || void 0 === ss ? void 0 : ss.kv.get(hs),
            us = this._isDisabledServerSide,
            ns = this._refreshConfig();
          if (!ns.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const cs = ns.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (OG(us) && !HG(Gs) && !cs) return !1;
          const Es = null !== (ws = this._isDisabledServerSide) && void 0 !== ws ? ws : !!Gs;
          return !!ns.enabled && !Es
        }
        _captureEvent(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            Gs = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let us = Gs || pJ(ss);
          hJ(us) && (us = us.parentNode || null);
          const ns = this._compileUrlPatterns();
          var cs;
          "$autocapture" === ws && "click" === ss.type && ss instanceof MouseEvent && ns.rageclick && (null === (cs = this.rageclicks) || void 0 === cs ? void 0 : cs.isRageClick(ss.clientX, ss.clientY, ss.timeStamp || (new Date).getTime())) && EK(us, ns.rageclick) && this._captureEvent(ss, "$rageclick", Gs);
          const Es = ws === sZ,
            Ks = Es ? gn(gn({}, ns), {}, {
              dom_event_allowlist: void 0
            }) : ns;
          if (us && function(ss, ws, Gs, us, ns, cs) {
              var Es;
              if (!iw || JK(ss)) return !1;
              if ((null == Gs ? void 0 : Gs.url_allowlist) && !RJ(Gs.url_allowlist, cs)) return !1;
              if ((null == Gs ? void 0 : Gs.url_ignorelist) && RJ(Gs.url_ignorelist, cs)) return !1;
              if (null == Gs ? void 0 : Gs.dom_event_allowlist) {
                const ss = Gs.dom_event_allowlist;
                if (ss && !ss.some((ss => ws.type === ss))) return !1
              }
              const {
                parentIsUsefulElement: Ks,
                targetElementList: bs
              } = KK(ss, us);
              if (! function(ss, ws) {
                  const Gs = null == ws ? void 0 : ws.element_allowlist;
                  if (yG(Gs)) return !0;
                  for (const us of ss)
                    if (Gs.some((ss => us.tagName.toLowerCase() === ss))) return !0;
                  return !1
                }(bs, Gs)) return !1;
              if (!aJ(bs, null == Gs ? void 0 : Gs.css_selector_allowlist)) return !1;
              if (aJ(bs, null !== (Es = null == Gs ? void 0 : Gs.css_selector_ignorelist) && void 0 !== Es ? Es : NJ)) return !1;
              try {
                const Gs = iw.getComputedStyle(ss);
                if (Gs && "pointer" === Gs.getPropertyValue("cursor") && "click" === ws.type) return !0
              } catch (ss) {}
              const os = ss.tagName.toLowerCase();
              switch (os) {
                case "html":
                  return !1;
                case "form":
                  return (ns || ["submit"]).indexOf(ws.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (ns || ["change", "click"]).indexOf(ws.type) >= 0;
                default:
                  return Ks ? (ns || ["click"]).indexOf(ws.type) >= 0 : (ns || ["click"]).indexOf(ws.type) >= 0 && (vJ.indexOf(os) > -1 || "true" === ss.getAttribute("contenteditable"))
              }
            }(us, ss, Ks, Es, Es ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: ns.getCurrentUrl
              }
            })) {
            var bs;
            const {
              props: Gs,
              explicitNoCapture: cs,
              target: Es
            } = function(ss, ws) {
              let {
                e: Gs,
                maskAllElementAttributes: us,
                maskAllText: ns,
                elementAttributeIgnoreList: cs,
                elementsChainAsString: Es,
                disableCaptureUrlHashes: Ks
              } = ws;
              var bs, os;
              if (!HJ(ss)) return {
                props: {}
              };
              const Zs = [ss],
                Us = new Set([ss]);
              let Ps = ss;
              for (; Ps.parentNode && !TJ(Ps, "body") && 1e3 > Zs.length;)
                if (SJ(Ps.parentNode)) {
                  const ss = Ps.parentNode.host;
                  if (Us.has(ss)) break;
                  Us.add(ss), Zs.push(ss), Ps = ss
                } else {
                  if (!HJ(Ps.parentNode)) break;
                  if (Us.has(Ps.parentNode)) break;
                  Us.add(Ps.parentNode), Zs.push(Ps.parentNode), Ps = Ps.parentNode
                } const xs = "click" === Gs.type && "http://www.w3.org/2000/svg" === ss.namespaceURI ? Zs.findIndex((ss => TJ(ss, "button") || TJ(ss, "a"))) : -1;
              xs > 0 && (ns = ns || Zs.slice(0, xs + 1).some((ss => !jK(ss) || bK(ss))));
              const qs = [],
                ks = {};
              let Qs, Ms = !1,
                ls = !1;
              if (YE(Zs, (ss => {
                  const ws = jK(ss);
                  if (TJ(ss, "a") && !us && !(null == cs ? void 0 : cs.includes("href"))) {
                    const Gs = ss.getAttribute("href");
                    Ms = !!(ws && Gs && QK(Gs)) && (Ks ? Pn(Gs) : Gs)
                  }
                  xG(WJ(ss), "ph-no-capture") && (ls = !0), qs.push(function(ss, ws, Gs, us) {
                    let ns = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const cs = ss.tagName.toLowerCase(),
                      Es = {
                        tag_name: cs
                      };
                    vJ.indexOf(cs) > -1 && !Gs && (Es.$el_text = "a" === cs.toLowerCase() || "button" === cs.toLowerCase() ? GZ(1024, MK(ss)) : GZ(1024, LJ(ss)));
                    const Ks = WJ(ss);
                    ws || (null == us ? void 0 : us.includes("class")) || 0 >= Ks.length || (Es.classes = Ks.filter((function(ss) {
                      return "" !== ss
                    }))), YE(ss.attributes, (function(Gs) {
                      var cs;
                      if ((!bK(ss) || -1 !== ["name", "id", "class", "aria-label"].indexOf(Gs.name)) && !(null == us ? void 0 : us.includes(Gs.name)) && !ws && QK(Gs.value) && (!FG(cs = Gs.name) || "_ngcontent" !== cs.substring(0, 10) && "_nghost" !== cs.substring(0, 7))) {
                        let ss = Gs.value;
                        "class" === Gs.name && (ss = tJ(ss).join(" ")), Es["attr__" + Gs.name] = GZ(1024, "href" === Gs.name && ns ? Pn(ss) : ss)
                      }
                    }));
                    let bs = 1,
                      os = 1,
                      Zs = ss;
                    for (; Zs = uZ(Zs);) bs++, Zs.tagName === ss.tagName && os++;
                    return Es.nth_child = bs, Es.nth_of_type = os, Es
                  }(ss, us, ns, cs, Ks)), YE(function(ss) {
                    if (!jK(ss)) return {};
                    const ws = {};
                    return YE(ss.attributes, (function(ss) {
                      if (ss.name && 0 === ss.name.indexOf("data-ph-capture-attribute")) {
                        const Gs = ss.name.replace("data-ph-capture-attribute-", ""),
                          us = ss.value;
                        Gs && us && QK(us) && (ws[Gs] = us)
                      }
                    })), ws
                  }(ss), ((ss, ws) => {
                    ({}).hasOwnProperty.call(ks, ws) || (ks[ws] = ss)
                  }))
                })), ls) return {
                props: {},
                explicitNoCapture: ls
              };
              if (xs > 0 && (ss = Zs[xs], qs.splice(0, xs)), ns || (qs[0].$el_text = TJ(ss, "a") || TJ(ss, "button") ? MK(ss) : LJ(ss)), Ms) {
                var Cs, ms;
                qs[0].attr__href = Ms;
                const ss = null === (Cs = pK(Ms)) || void 0 === Cs ? void 0 : Cs.host,
                  ws = null == iw || null === (ms = iw.location) || void 0 === ms ? void 0 : ms.host;
                ss && ws && ss !== ws && (Qs = Ms)
              }
              return {
                props: aE((rs = Gs.type, {
                  $event_type: rs,
                  $ce_version: 1
                }), Es ? {} : {
                  $elements: qs
                }, {
                  $elements_chain: (gs = qs, mG(gs) ? function(ss) {
                    return ss.map((ss => {
                      var ws, Gs;
                      let us = "";
                      if (ss.tag_name && (us += ss.tag_name), ss.attr_class) {
                        ss.attr_class.sort();
                        for (const ws of ss.attr_class) us += `.${ws.replace(/"/g,"")}`
                      }
                      const ns = gn(gn(gn(gn({}, ss.text ? {
                          text: ss.text
                        } : {}), {}, {
                          "nth-child": null !== (ws = ss.nth_child) && void 0 !== ws ? ws : 0,
                          "nth-of-type": null !== (Gs = ss.nth_of_type) && void 0 !== Gs ? Gs : 0
                        }, ss.href ? {
                          href: ss.href
                        } : {}), ss.attr_id ? {
                          attr_id: ss.attr_id
                        } : {}), ss.attributes),
                        cs = {};
                      return fE(ns).sort(((ss, ws) => {
                        let [Gs] = ss, [us] = ws;
                        return function(ss, ws) {
                          return ws > ss ? -1 : ss > ws ? 1 : 0
                        }(Gs, us)
                      })).forEach((ss => {
                        let [ws, Gs] = ss;
                        return cs[CK(ws.toString())] = CK(Gs.toString())
                      })), us += ":", us += fE(cs).map((ss => {
                        let [ws, Gs] = ss;
                        return `${ws}="${Gs}"`
                      })).join(""), us
                    })).join(";")
                  }(function(ss) {
                    return ss.map((ss => {
                      var ws, Gs;
                      const us = {
                        text: null === (ws = ss.$el_text) || void 0 === ws ? void 0 : ws.slice(0, 400),
                        tag_name: ss.tag_name,
                        href: null === (Gs = ss.attr__href) || void 0 === Gs ? void 0 : Gs.slice(0, 2048),
                        attr_class: mK(ss),
                        attr_id: ss.attr__id,
                        nth_child: ss.nth_child,
                        nth_of_type: ss.nth_of_type,
                        attributes: {}
                      };
                      return fE(ss).filter((ss => {
                        let [ws] = ss;
                        return 0 === ws.indexOf("attr__")
                      })).forEach((ss => {
                        let [ws, Gs] = ss;
                        return us.attributes[ws] = Gs
                      })), us
                    }))
                  }(gs)) : "")
                }, (null === (bs = qs[0]) || void 0 === bs ? void 0 : bs.$el_text) ? {
                  $el_text: null === (os = qs[0]) || void 0 === os ? void 0 : os.$el_text
                } : {}, Qs && "click" === Gs.type ? {
                  $external_click_url: Qs
                } : {}, ks),
                target: ss
              };
              var gs, rs
            }(us, {
              e: ss,
              maskAllElementAttributes: ns.maskAllElementAttributes,
              maskAllText: ns.maskAllText,
              elementAttributeIgnoreList: ns.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: ns.disableCaptureUrlHashes
            });
            if (cs) return !1;
            const Ks = this.getElementSelectors(us, Es);
            if (Ks && Ks.length > 0 && (Gs.$element_selectors = Ks), ws === sZ) {
              const ws = ss.type || "clipboard";
              if ("paste" !== ws) {
                var os, Zs;
                const ss = null == iw || null === (os = iw.getSelection()) || void 0 === os ? void 0 : os.toString(),
                  ws = VJ(ss);
                if (!ws) return !1;
                Gs.$selected_content = ws, Gs.$clipboard_text_length = null !== (Zs = null == ss ? void 0 : ss.length) && void 0 !== Zs ? Zs : 0
              }
              Gs.$copy_type = ws
            }
            return null === (bs = this._client) || void 0 === bs || bs.capture(ws, Gs), !0
          }
        }
        isBrowserSupported() {
          return gG(null == GG ? void 0 : GG.querySelectorAll)
        }
      },
      cZ = class {
        constructor(ss) {
          this._instance = ss
        }
        refresh(ss) {
          const ws = this._instance.config,
            Gs = rG(ws.autocapture) ? ws.autocapture : void 0;
          ss.enabled = !!ws.autocapture, ss.rageclick = ws.rageclick, ss.maskAllElementAttributes = ws.mask_all_element_attributes, ss.maskAllText = ws.mask_all_text, ss.disableCaptureUrlHashes = ws.disable_capture_url_hashes, ss.getCurrentUrl = ws.get_current_url, ss.remoteRequestsDisabled = this._instance._shouldDisableFlags(), ss.url_allowlist = null == Gs ? void 0 : Gs.url_allowlist, ss.url_ignorelist = null == Gs ? void 0 : Gs.url_ignorelist, ss.dom_event_allowlist = null == Gs ? void 0 : Gs.dom_event_allowlist, ss.element_allowlist = null == Gs ? void 0 : Gs.element_allowlist, ss.css_selector_allowlist = null == Gs ? void 0 : Gs.css_selector_allowlist, ss.css_selector_ignorelist = null == Gs ? void 0 : Gs.css_selector_ignorelist, ss.element_attribute_ignorelist = null == Gs ? void 0 : Gs.element_attribute_ignorelist, ss.capture_copied_text = null == Gs ? void 0 : Gs.capture_copied_text
        }
      };
    const EZ = pE("[ExceptionAutocapture]"),
      JZ = () => {},
      KZ = ss => {
        var ws;
        if (gG(ss)) return null !== (ws = ss.__posthog_layer__) && void 0 !== ws ? ws : ss.__rrweb_layer__
      };

    function jZ(ss, ws, Gs) {
      try {
        if (!(ws in ss)) return JZ;
        const us = {
            next: ss[ws]
          },
          ns = Gs((function() {
            for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
            return us.next.apply(this, ws)
          }));
        return gG(ns) && (ns.prototype = ns.prototype || {}, Object.defineProperties(ns, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: us
          }
        })), ss[ws] = ns, () => {
          if (ss[ws] === ns) return void(ss[ws] = us.next);
          let Gs = ss[ws],
            cs = KZ(Gs);
          for (; cs;) {
            if (cs.next === ns) return void(cs.next = us.next);
            Gs = cs.next, cs = KZ(Gs)
          }
        }
      } catch (ss) {
        return JZ
      }
    }
    const bZ = pE("[TracingHeaders]"),
      oZ = pE("[Web Vitals]"),
      ZZ = 9e5,
      UZ = ["CLS", "FCP", "INP", "LCP"],
      PZ = ["INP", "LCP"],
      xZ = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      qZ = "disabled",
      kZ = "lazy_loading",
      QZ = pE("[SessionRecording]"),
      MZ = [Bw, Hw, Tw, hw, Sw, tw, Rw, Ww, Vw],
      lZ = pE("[Heatmaps]");

    function CZ(ss) {
      return rG(ss) && "clientX" in ss && "clientY" in ss && eG(ss.clientX) && eG(ss.clientY)
    }
    const mZ = pE("[Product Tours]"),
      gZ = ss => {
        var ws;
        return !ss.config.disable_product_tours && !!(null === (ws = ss.persistence) || void 0 === ws ? void 0 : ws.get_property(ps))
      },
      rZ = ["$set_once", "$set"],
      DZ = pE("[SiteApps]"),
      yZ = "Error while initializing PostHog app with config id ",
      FZ = (ss, ws) => (null == ss ? void 0 : ss.then) ? ss.then(ws) : ws(ss),
      zZ = "SDK is not enabled or survey functionality is not yet loaded",
      OZ = "Disabled. Not loading surveys.";
    var IZ = class {
      constructor(ss, ws) {
        this._configSource = ss, this._initialClientState = ws, this.name = yo, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = ss => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!ss.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), xo.warn("Remote config unavailable. Not loading surveys.");
          const ws = ss.config.surveys;
          if (IG(ws)) return xo.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = HG(ws) ? ws : ws.length > 0, xo.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = ss => {
          this._activeMatchingSurveyCallbacks.slice().forEach((ws => this._notifyActiveMatchingSurveyCallback(ws, ss)))
        }
      }
      setup(ss) {
        if (!this._disposed) return this._initializingClient = ss, FZ(ss.kv.initialize(), (() => {
          if (this._initializingClient !== ss || this._disposed) return;
          this._initializingClient = void 0, this._client = ss;
          const ws = ss.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? ws.dispose() : (this._remoteConfigSubscription = ws, this.loadIfEnabled())
        }))
      }
      dispose() {
        var ss, ws, Gs, us, ns;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (ss = this._remoteConfigSubscription) || void 0 === ss || ss.dispose(), this._remoteConfigSubscription = void 0, null === (ws = this._surveyEventReceiver) || void 0 === ws || ws.dispose(), this._surveyEventReceiver = null, null === (Gs = this._surveyManager) || void 0 === Gs || null === (us = Gs.dispose) || void 0 === us || us.call(Gs), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((ss => {
          ss.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (ns = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === ns || ns.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((ss => clearTimeout(ss))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var ss, ws;
        null === (ss = this._surveyManager) || void 0 === ss || null === (ws = ss.clearInMemoryInProgressSurveyState) || void 0 === ws || ws.call(ss);
        try {
          var Gs;
          null === (Gs = this._surveyEventReceiver) || void 0 === Gs || Gs.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const ss = [];
          for (let ws = 0; ws < localStorage.length; ws++) {
            const Gs = localStorage.key(ws);
            ((null == Gs ? void 0 : Gs.startsWith("seenSurvey_")) || (null == Gs ? void 0 : Gs.startsWith("inProgressSurvey_"))) && ss.push(Gs)
          }
          ss.forEach((ss => localStorage.removeItem(ss)))
        } catch (ss) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const ss = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void xo.info("Already initializing surveys, skipping...");
        if (ss.disableSurveys) return void xo.info(OZ);
        if (ss.cookielessMode && this._configSource.isOptedOut()) return void xo.info("Not loading surveys in cookieless mode without consent.");
        const ws = this._configSource.getExtensions();
        if (!ws) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (yG(this._isSurveysEnabled) && !ss.advancedEnableSurveys) return;
        const Gs = this._isSurveysEnabled || ss.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const ss = ws.generateSurveys;
          if (ss) return this._completeSurveyInitialization(ss, Gs), void(this._isInitializingSurveys = !1);
          const us = ws.loadExternalDependency;
          if (!us) return this._handleSurveyLoadError(pw), void(this._isInitializingSurveys = !1);
          us((ss => {
            try {
              if (this._disposed) return;
              const ws = this._configSource.getExtensions();
              ss || !(null == ws ? void 0 : ws.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", ss) : this._completeSurveyInitialization(ws.generateSurveys, Gs)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (ss) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", ss), ss
        }
      }
      _completeSurveyInitialization(ss, ws) {
        var Gs, us;
        if (this._disposed) return;
        this._surveyManager = ss(ws), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const ns = null === (Gs = null !== (us = this._client) && void 0 !== us ? us : this._initialClientState) || void 0 === Gs ? void 0 : Gs.kv.get(jw);
        ns && this._registerEventOrActionBasedSurveys(ns), xo.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(ss, ws) {
        this._surveyInitializationFailed = !0, xo.error(ss, ws), this._notifyActiveMatchingSurveyCallbacks({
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
          this._surveyCallbacks = this._surveyCallbacks.filter((ws => ws !== ss))
        }
      }
      getSurveys(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var Gs;
        const us = null !== (Gs = this._client) && void 0 !== Gs ? Gs : this._initialClientState;
        if (!us || this._disposed) return;
        if (this._config.disableSurveys) return xo.info(OZ), ss([]);
        const ns = us.kv.get(jw);
        if (ns && !ws) return ss(ns, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((ws => {
          let {
            surveys: Gs,
            context: us
          } = ws;
          this._disposed || ss(Gs, us)
        })).catch((ss => xo.error("Error in survey callback", ss)));
        const cs = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: us.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((ss => {
          try {
            return this._handleSurveyResponse(us, ss)
          } catch (ss) {
            return xo.error("Error processing surveys response", ss), this._handleSurveyResponse(us, {
              statusCode: 0,
              error: ss
            })
          }
        }), (ss => this._handleSurveyResponse(us, {
          statusCode: 0,
          error: ss
        })));
        this._getSurveysInFlightPromise = cs;
        const Es = () => {
          this._getSurveysInFlightPromise === cs && (this._getSurveysInFlightPromise = null)
        };
        cs.then((ws => {
          Es(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(ws.context), ss(ws.surveys, ws.context))
        }), Es).catch((ss => xo.error("Error in survey callback", ss)))
      }
      _sendSurveysRequest(ss, ws) {
        const Gs = this._client;
        return Gs ? Gs.sendRequest(ss, ws) : new Promise((ss => ss({
          statusCode: 0,
          error: new Error(zZ)
        })))
      }
      _handleSurveyResponse(ss, ws) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: zZ
          }
        };
        const Gs = ws.statusCode;
        if (200 !== Gs || !ws.json) {
          const ss = `Surveys API could not be loaded, status: ${Gs}`;
          return 0 !== Gs ? xo.error(ss) : ws.error || xo.warn(ss), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: ss
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const us = ws.json.surveys || [];
        return ss.kv.set({
          [jw]: us,
          [bw]: Date.now()
        }), this._registerEventOrActionBasedSurveys(us), {
          surveys: us,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(ss) {
        var ws;
        const Gs = ss.filter((ss => function(ss) {
          return !(!ss.start_date || ss.end_date)
        }(ss) && (no(ss) || function(ss) {
          var ws;
          return !!(null === (ws = ss.conditions) || void 0 === ws || null === (ws = ws.actions) || void 0 === ws || null === (ws = ws.values) || void 0 === ws ? void 0 : ws.length)
        }(ss))));
        null === (ws = this._surveyEventReceiver) || void 0 === ws || ws.replace(Gs)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var ss, ws;
        const Gs = null === (ss = null !== (ws = this._client) && void 0 !== ws ? ws : this._initialClientState) || void 0 === ss ? void 0 : ss.kv.get(bw);
        return eG(Gs) && Date.now() - Gs > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return eG(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(ss, ws) {
        var Gs;
        const us = {
          id: ss,
          current_iteration: null !== (Gs = null == ws ? void 0 : ws.iteration) && void 0 !== Gs ? Gs : null
        };
        qo(us);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (ss) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(ss) {
        for (const ws of this._surveyCallbacks) try {
          if (!ss.isLoaded) return ws([], ss);
          this.getSurveys(ws)
        } catch (ss) {
          xo.error("Error in survey callback", ss)
        }
      }
      getActiveMatchingSurveys(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!IG(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(ss, ws);
        xo.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(ss) {
        var ws, Gs;
        if (this._disposed) return () => {};
        const us = {
          callback: ss,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(us), this._startActiveMatchingSurveyConditions();
        const ns = null === (ws = null !== (Gs = this._client) && void 0 !== Gs ? Gs : this._initialClientState) || void 0 === ws ? void 0 : ws.kv.get(jw);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !ns && !IG(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(us, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(us), () => {
          var ss;
          us.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((ss => ss !== us)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (ss = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === ss || ss.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var ss, ws, Gs;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (ss = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== ss || (this._activeMatchingSurveyConditionsUnsubscribe = null === (ws = (Gs = this._configSource).onMatchingConditionsChanged) || void 0 === ws ? void 0 : ws.call(Gs, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(ss, ws) {
        if (this._disposed || !ss.active) return;
        const Gs = ++ss.revision,
          us = us => {
            if (!this._disposed && ss.active && Gs === ss.revision) try {
              const Gs = null != ws ? ws : {
                  isLoaded: !0
                },
                ns = JSON.stringify([us, Gs]);
              if (ns === ss.lastResult) return;
              ss.lastResult = ns, ss.callback(us, Gs)
            } catch (ss) {
              xo.error("Error in active matching surveys callback", ss)
            }
          };
        try {
          ws && !ws.isLoaded ? us([]) : this.getActiveMatchingSurveys(us)
        } catch (ss) {
          xo.error("Error in active matching surveys callback", ss)
        }
      }
      _getSurveyById(ss) {
        let ws = null;
        return this.getSurveys((Gs => {
          var us;
          ws = null !== (us = Gs.find((ws => ws.id === ss))) && void 0 !== us ? us : null
        })), ws
      }
      _checkSurveyEligibility(ss) {
        if (IG(this._surveyManager)) return {
          eligible: !1,
          reason: zZ
        };
        const ws = "string" == typeof ss ? this._getSurveyById(ss) : ss;
        return ws ? this._surveyManager.checkSurveyEligibility(ws) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(ss) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (IG(this._surveyManager)) return {
          eligible: !1,
          reason: zZ
        };
        const ws = "string" == typeof ss ? this._getSurveyById(ss) : ss;
        return ws ? this._surveyManager.checkSurveyRenderability(ws) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(ss) {
        if (IG(this._surveyManager)) return xo.warn("init was not called"), {
          visible: !1,
          disabledReason: zZ
        };
        const ws = this._checkSurveyRenderability(ss);
        return {
          visible: ws.eligible,
          disabledReason: ws.reason
        }
      }
      canRenderSurveyAsync(ss, ws) {
        return IG(this._surveyManager) ? (xo.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: zZ
        })) : new Promise((Gs => {
          this.getSurveys((ws => {
            var us;
            const ns = null !== (us = ws.find((ws => ws.id === ss))) && void 0 !== us ? us : null;
            if (ns) {
              const ss = this._checkSurveyRenderability(ns);
              Gs({
                visible: ss.eligible,
                disabledReason: ss.reason
              })
            } else Gs({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), ws)
        }))
      }
      renderSurvey(ss, ws, Gs) {
        var us;
        if (!this._configSource.isCapturing()) return;
        if (IG(this._surveyManager)) return void xo.warn("init was not called");
        const ns = "string" == typeof ss ? this._getSurveyById(ss) : ss;
        if (!(null == ns ? void 0 : ns.id)) return void xo.warn("Survey not found");
        if (!ko.includes(ns.type)) return void xo.warn(`Surveys of type ${ns.type} cannot be rendered in the app`);
        const cs = null == GG ? void 0 : GG.querySelector(ws);
        if (cs) {
          if (null === (us = ns.appearance) || void 0 === us ? void 0 : us.surveyPopupDelaySeconds) {
            xo.info(`Rendering survey ${ns.id} with delay of ${ns.appearance.surveyPopupDelaySeconds} seconds`);
            const ss = setTimeout((() => {
              var ws, us;
              this._renderTimeouts.delete(ss), !this._disposed && this._configSource.isCapturing() && (xo.info(`Rendering survey ${ns.id} with delay of ${null===(ws=ns.appearance)||void 0===ws?void 0:ws.surveyPopupDelaySeconds} seconds`), null === (us = this._surveyManager) || void 0 === us || us.renderSurvey(ns, cs, Gs), xo.info(`Survey ${ns.id} rendered`))
            }), 1e3 * ns.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(ss)
          }
          this._surveyManager.renderSurvey(ns, cs, Gs)
        } else xo.warn("Survey element not found")
      }
      displaySurvey(ss, ws) {
        var Gs;
        if (!this._configSource.isCapturing()) return;
        if (IG(this._surveyManager)) return void xo.warn("init was not called");
        const us = this._getSurveyById(ss);
        if (!us) return void xo.warn("Survey not found");
        let ns = us;
        if ((null === (Gs = us.appearance) || void 0 === Gs ? void 0 : Gs.surveyPopupDelaySeconds) && ws.ignoreDelay && (ns = gn(gn({}, us), {}, {
            appearance: gn(gn({}, us.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), ws.displayType !== Hj && ws.initialResponses && xo.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === ws.ignoreConditions) {
          const ss = this._checkSurveyEligibility(us);
          if (!ss.eligible) return void xo.warn("Survey is not eligible to be displayed: ", ss.reason)
        }
        ws.displayType !== Tj ? this._surveyManager.handlePopoverSurvey(ns, ws) : this.renderSurvey(ns, ws.selector, ws.properties)
      }
      cancelPendingSurvey(ss) {
        IG(this._surveyManager) ? xo.warn("init was not called") : this._surveyManager.cancelSurvey(ss)
      }
      handlePageUnload() {
        var ss, ws;
        null === (ss = this._surveyManager) || void 0 === ss || null === (ws = ss.handlePageUnload) || void 0 === ws || ws.call(ss)
      }
    };

    function eZ(ss, ws, Gs) {
      if (IG(ss)) return !1;
      switch (Gs) {
        case "exact":
          return ss === ws;
        case "contains": {
          const Gs = ws.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(Gs, "i").test(ss)
        }
        case "regex":
          try {
            return new RegExp(ws).test(ss)
          } catch (ss) {
            return !1
          }
        default:
          return !1
      }
    }
    var BZ = class {
        constructor(ss) {
          this._instance = ss, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new Ab, this._checkStep = (ss, ws) => this._checkStepEvent(ss, ws) && this._checkStepUrl(ss, ws) && this._checkStepElement(ss, ws) && this._checkStepProperties(ss, ws), this._checkStepEvent = (ss, ws) => !(null == ws ? void 0 : ws.event) || (null == ss ? void 0 : ss.event) === (null == ws ? void 0 : ws.event)
        }
        init() {
          var ss, ws;
          yG(null === (ss = this._instance) || void 0 === ss ? void 0 : ss._addCaptureHook) || (this._captureHookUnsubscribe = null === (ws = this._instance) || void 0 === ws ? void 0 : ws._addCaptureHook(((ss, ws) => {
            this.on(ss, ws)
          })))
        }
        dispose() {
          var ss, ws;
          null === (ss = this._captureHookUnsubscribe) || void 0 === ss || ss.call(this), this._captureHookUnsubscribe = void 0, null === (ws = this._instance) || void 0 === ws || null === (ws = ws.autocapture) || void 0 === ws || ws.setElementSelectors(new Set, this), this._debugEventEmitter = new Ab
        }
        register(ss) {
          var ws, Gs;
          if (!yG(null === (ws = this._instance) || void 0 === ws ? void 0 : ws._addCaptureHook) && (ss.forEach((ss => {
              var ws;
              this._actionRegistry.add(ss), null === (ws = ss.steps) || void 0 === ws || ws.forEach((ss => {
                this._actionEvents.add((null == ss ? void 0 : ss.event) || "")
              }))
            })), null === (Gs = this._instance) || void 0 === Gs ? void 0 : Gs.autocapture)) {
            const ss = new Set;
            this._actionRegistry.forEach((ws => {
              var Gs;
              null === (Gs = ws.steps) || void 0 === Gs || Gs.forEach((ws => {
                (null == ws ? void 0 : ws.selector) && ss.add(ws.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(ss, this)
          }
        }
        replace(ss) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(ss)
        }
        on(ss, ws) {
          null != ws && 0 != ss.length && (this._actionEvents.has(ss) || this._actionEvents.has(ws.event)) && this._actionRegistry.forEach((ss => {
            this._checkAction(ws, ss) && this._debugEventEmitter.emit("actionCaptured", ss.name)
          }))
        }
        _addActionHook(ss) {
          this.onAction("actionCaptured", (ws => ss(ws)))
        }
        _checkAction(ss, ws) {
          if (null == (null == ws ? void 0 : ws.steps)) return !1;
          for (const Gs of ws.steps)
            if (this._checkStep(ss, Gs)) return !0;
          return !1
        }
        onAction(ss, ws) {
          return this._debugEventEmitter.on(ss, ws)
        }
        _checkStepUrl(ss, ws) {
          if (null == ws ? void 0 : ws.url) {
            var Gs;
            const us = null == ss || null === (Gs = ss.properties) || void 0 === Gs ? void 0 : Gs.$current_url;
            if (!us || "string" != typeof us) return !1;
            if (!eZ(us, ws.url, ws.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(ss, ws) {
          return !!this._checkStepHref(ss, ws) && !!this._checkStepText(ss, ws) && !!this._checkStepSelector(ss, ws)
        }
        _checkStepHref(ss, ws) {
          var Gs;
          if (!(null == ws ? void 0 : ws.href)) return !0;
          const us = this._getElementsList(ss);
          if (us.length > 0) return us.some((ss => eZ(ss.href, ws.href, ws.href_matching || "exact")));
          const ns = (null == ss || null === (Gs = ss.properties) || void 0 === Gs ? void 0 : Gs.$elements_chain) || "";
          return !!ns && eZ(function(ss) {
            const ws = ss.match(/(?::|")href="(.*?)"/);
            return ws ? ws[1] : ""
          }(ns), ws.href, ws.href_matching || "exact")
        }
        _checkStepText(ss, ws) {
          var Gs;
          if (!(null == ws ? void 0 : ws.text)) return !0;
          const us = this._getElementsList(ss);
          if (us.length > 0) return us.some((ss => eZ(ss.text, ws.text, ws.text_matching || "exact") || eZ(ss.$el_text, ws.text, ws.text_matching || "exact")));
          const ns = (null == ss || null === (Gs = ss.properties) || void 0 === Gs ? void 0 : Gs.$elements_chain) || "";
          return !!ns && (cs = function(ss) {
            const ws = [],
              Gs = /(?::|")text="(.*?)"/g;
            let us;
            for (; !IG(us = Gs.exec(ss));) ws.includes(us[1]) || ws.push(us[1]);
            return ws
          }(ns), Es = ws.text, Ks = ws.text_matching || "exact", cs.some((ss => eZ(ss, Es, Ks))));
          var cs, Es, Ks
        }
        _checkStepSelector(ss, ws) {
          var Gs, us;
          if (!(null == ws ? void 0 : ws.selector)) return !0;
          const ns = null == ss || null === (Gs = ss.properties) || void 0 === Gs ? void 0 : Gs.$element_selectors;
          if (null == ns ? void 0 : ns.includes(ws.selector)) return !0;
          const cs = (null == ss || null === (us = ss.properties) || void 0 === us ? void 0 : us.$elements_chain) || "";
          if (ws.selector_regex && cs) try {
            return new RegExp(ws.selector_regex).test(cs)
          } catch (ss) {
            return !1
          }
          return !1
        }
        _getElementsList(ss) {
          var ws;
          return null == (null == ss || null === (ws = ss.properties) || void 0 === ws ? void 0 : ws.$elements) ? [] : null == ss ? void 0 : ss.properties.$elements
        }
        _checkStepProperties(ss, ws) {
          return !(null == ws ? void 0 : ws.properties) || 0 === ws.properties.length || Ko(ws.properties.reduce(((ss, ws) => {
            const Gs = mG(ws.value) ? ws.value.map(String) : null != ws.value ? [String(ws.value)] : [];
            return ss[ws.key] = {
              values: Gs,
              operator: ws.operator || "exact"
            }, ss
          }), {}), null == ss ? void 0 : ss.properties)
        }
      },
      HZ = class {
        constructor(ss, ws) {
          var Gs, us;
          this._pendingActivatedItems = [], this._instance = ss, this._onActivationChanged = ws, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (Gs = this._instance) || void 0 === Gs || null === (us = Gs.onSessionId) || void 0 === us ? void 0 : us.call(Gs, (ss => this._onSessionIdChanged(ss)))
        }
        _shouldPersistArmedActivation(ss) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(ss) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(ss, ws) {
          return !!ss && Ko(ss.propertyFilters, null == ws ? void 0 : ws.properties)
        }
        _buildEventToItemMap(ss, ws) {
          const Gs = new Map;
          return ss.forEach((ss => {
            var us;
            null === (us = ss.conditions) || void 0 === us || null === (us = us[ws]) || void 0 === us || null === (us = us.values) || void 0 === us || us.forEach((ws => {
              if (null == ws ? void 0 : ws.name) {
                const us = Gs.get(ws.name) || [];
                us.push(ss.id), Gs.set(ws.name, us)
              }
            }))
          })), Gs
        }
        _getMatchingItems(ss, ws, Gs) {
          const us = (Gs === mj ? this._eventToItems : this._cancelEventToItems).get(ss);
          let ns = [];
          return this._getItems((ss => {
            ns = ss.filter((ss => null == us ? void 0 : us.includes(ss.id)))
          })), ns.filter((us => {
            var ns;
            const cs = null === (ns = us.conditions) || void 0 === ns || null === (ns = ns[Gs]) || void 0 === ns || null === (ns = ns.values) || void 0 === ns ? void 0 : ns.find((ws => ws.name === ss));
            return this._doesEventMatchFilter(cs, ws)
          }))
        }
        register(ss) {
          this._register(ss, !1)
        }
        replace(ss) {
          this._register(ss, !0)
        }
        _register(ss, ws) {
          var Gs;
          yG(null === (Gs = this._instance) || void 0 === Gs ? void 0 : Gs._addCaptureHook) || (this._setupEventBasedItems(ss, ws), this._setupActionBasedItems(ss, ws))
        }
        _setupActionBasedItems(ss, ws) {
          const Gs = ss.filter((ss => {
            var ws;
            return null === (ws = ss.conditions) || void 0 === ws || null === (ws = ws.actions) || void 0 === ws || null === (ws = ws.values) || void 0 === ws ? void 0 : ws.length
          }));
          var us;
          if (ws && this._actionToItems.clear(), 0 === Gs.length) return void(ws && (null === (us = this._actionMatcher) || void 0 === us || us.replace([])));
          this._actionMatcher || (this._actionMatcher = new BZ(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((ss => this.onAction(ss))));
          const ns = [];
          Gs.forEach((ss => {
            var ws;
            null === (ws = ss.conditions) || void 0 === ws || null === (ws = ws.actions) || void 0 === ws || ws.values.forEach((ws => {
              if (ns.push(ws), ws.name) {
                var Gs;
                const us = null !== (Gs = this._actionToItems.get(ws.name)) && void 0 !== Gs ? Gs : [];
                us.includes(ss.id) || us.push(ss.id), this._actionToItems.set(ws.name, us)
              }
            }))
          })), ws ? this._actionMatcher.replace(ns) : this._actionMatcher.register(ns)
        }
        _mergeItemMaps(ss, ws) {
          ws.forEach(((ws, Gs) => {
            var us;
            const ns = null !== (us = ss.get(Gs)) && void 0 !== us ? us : [];
            ws.forEach((ss => {
              ns.includes(ss) || ns.push(ss)
            })), ss.set(Gs, ns)
          }))
        }
        _setupEventBasedItems(ss, ws) {
          var Gs, us;
          const ns = ss.filter((ss => {
              var ws, Gs;
              return (null === (ws = ss.conditions) || void 0 === ws ? void 0 : ws.events) && (null === (Gs = ss.conditions) || void 0 === Gs || null === (Gs = Gs.events) || void 0 === Gs || null === (Gs = Gs.values) || void 0 === Gs ? void 0 : Gs.length) > 0
            })),
            cs = ss.filter((ss => {
              var ws, Gs;
              return (null === (ws = ss.conditions) || void 0 === ws ? void 0 : ws.cancelEvents) && (null === (Gs = ss.conditions) || void 0 === Gs || null === (Gs = Gs.cancelEvents) || void 0 === Gs || null === (Gs = Gs.values) || void 0 === Gs ? void 0 : Gs.length) > 0
            })),
            Es = this._buildEventToItemMap(ss, mj),
            Ks = this._buildEventToItemMap(ss, gj);
          ws ? (this._eventToItems = Es, this._cancelEventToItems = Ks) : (this._mergeItemMaps(this._eventToItems, Es), this._mergeItemMaps(this._cancelEventToItems, Ks)), (0 !== ns.length || 0 !== cs.length || ss.some((ss => {
            var ws;
            return null === (ws = ss.conditions) || void 0 === ws || null === (ws = ws.actions) || void 0 === ws || null === (ws = ws.values) || void 0 === ws ? void 0 : ws.length
          }))) && (null !== (Gs = this._captureHookUnsubscribe) && void 0 !== Gs || (this._captureHookUnsubscribe = null === (us = this._instance) || void 0 === us ? void 0 : us._addCaptureHook(((ss, ws) => {
            this.onEvent(ss, ws)
          }))))
        }
        onEvent(ss, ws) {
          var Gs, us;
          const ns = this._getLogger(),
            cs = (null == ws || null === (Gs = ws.properties) || void 0 === Gs ? void 0 : Gs.$survey_id) || (null == ws || null === (us = ws.properties) || void 0 === us ? void 0 : us.$product_tour_id);
          if (cs && this.getActivatedIds().includes(cs)) {
            const Gs = this._activationOutcome(ss, cs, ws);
            if ("consume" === Gs) return ns.info("event consumed activated item, removing it", {
              event: ss,
              itemId: cs
            }), void this._deactivateItems([cs]);
            if ("persist" === Gs) return ns.info("shown item promoted to persisted activation", {
              event: ss,
              itemId: cs
            }), this._persistActivation(cs), void this._clearActivationTimestamps([cs])
          }
          if (this._cancelEventToItems.has(ss)) {
            const Gs = this._getMatchingItems(ss, ws, gj);
            Gs.length > 0 && (ns.info("cancel event matched, cancelling items", {
              event: ss,
              itemsToCancel: Gs.map((ss => ss.id))
            }), this._deactivateItems(Gs.map((ss => ss.id))), Gs.forEach((ss => this._cancelPendingItem(ss.id))))
          }
          if (!this._eventToItems.has(ss)) return;
          ns.info("event name matched", {
            event: ss,
            eventPayload: ws,
            items: this._eventToItems.get(ss)
          });
          const Es = this._getMatchingItems(ss, ws, mj);
          this._activateItems(Es.map((ss => ss.id)))
        }
        onAction(ss) {
          this._actionToItems.has(ss) && this._activateItems(this._actionToItems.get(ss) || [])
        }
        _activateItems(ss) {
          var ws, Gs;
          if (0 === ss.length) return;
          const us = !!(null === (ws = this._instance) || void 0 === ws || null === (Gs = ws.get_session_id) || void 0 === Gs ? void 0 : Gs.call(ws)),
            ns = [];
          for (const cs of ss) us && this._shouldPersistArmedActivation(cs) ? this._persistActivation(cs) && this._recordActivationTimestamp(cs) : ns.push(cs);
          ns.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...ns])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(ss) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((ws => ws !== ss));
          const ws = this._getPersistedActivatedIds();
          return !ws.includes(ss) && (this._setActivatedItems([...ws, ss]), this._stampActivationSession(), !0)
        }
        _deactivateItems(ss) {
          const ws = new Set(ss);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((ss => !ws.has(ss)));
          const Gs = this._getRawPersistedActivatedIds(),
            us = Gs.filter((ss => !ws.has(ss)));
          us.length !== Gs.length && (this._setActivatedItems(us), 0 === us.length && this._clearActivationSession()), this._clearActivationTimestamps(ss), this._notifyActivationChanged()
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
          const ws = this._getActivationTimestampsKey();
          if (!ws) return {};
          const Gs = null === (ss = this._instance) || void 0 === ss || null === (ss = ss.persistence) || void 0 === ss ? void 0 : ss.props[ws];
          return Gs && "object" == typeof Gs ? Gs : {}
        }
        _recordActivationTimestamp(ss) {
          if (!this._getActivationTimestampsKey()) return;
          const ws = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(gn(gn({}, ws), {}, {
            [ss]: Date.now()
          }))
        }
        _clearActivationTimestamps(ss) {
          if (!this._getActivationTimestampsKey()) return;
          const ws = this._getRawActivationTimestamps(),
            Gs = {};
          let us = !1;
          for (const [ns, cs] of Object.entries(ws)) ss.includes(ns) ? us = !0 : Gs[ns] = cs;
          us && (DG(Gs) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(Gs))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(ss) {
          if (!this._getPersistedActivatedIds().includes(ss)) return;
          const ws = this._getRawActivationTimestamps()[ss];
          return eG(ws) ? ws : void 0
        }
        _getRawPersistedActivatedIds() {
          var ss;
          const ws = this._getActivatedKey();
          return (null === (ss = this._instance) || void 0 === ss || null === (ss = ss.persistence) || void 0 === ss ? void 0 : ss.props[ws]) || []
        }
        _getPersistedActivatedIds() {
          var ss, ws, Gs;
          const us = this._getRawPersistedActivatedIds();
          if (0 === us.length) return [];
          const ns = null === (ss = this._instance) || void 0 === ss || null === (ss = ss.persistence) || void 0 === ss ? void 0 : ss.props[this._getActivatedSessionKey()],
            cs = null === (ws = this._instance) || void 0 === ws || null === (Gs = ws.get_session_id) || void 0 === Gs ? void 0 : Gs.call(ws);
          return cs && ns === cs ? us : []
        }
        _stampActivationSession() {
          var ss, ws;
          const Gs = null === (ss = this._instance) || void 0 === ss || null === (ws = ss.get_session_id) || void 0 === ws ? void 0 : ws.call(ss);
          Gs && this._setActivatedSession(Gs)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(ss) {
          var ws;
          const Gs = null === (ws = this._instance) || void 0 === ws || null === (ws = ws.persistence) || void 0 === ws ? void 0 : ws.props[this._getActivatedSessionKey()];
          if (Gs && Gs !== ss) {
            const ss = this._getRawPersistedActivatedIds(),
              ws = this._getRawActivationTimestamps();
            ss.length > 0 && (this._setActivatedItems([]), ss.filter((ss => eG(ws[ss]))).forEach((ss => this._cancelPendingItem(ss)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), ss.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((ss => !this._isItemPermanentlyIneligible(ss)))
        }
        dispose() {
          var ss, ws, Gs;
          null === (ss = this._sessionIdUnsubscribe) || void 0 === ss || ss.call(this), this._sessionIdUnsubscribe = void 0, null === (ws = this._captureHookUnsubscribe) || void 0 === ws || ws.call(this), this._captureHookUnsubscribe = void 0, null === (Gs = this._actionMatcher) || void 0 === Gs || Gs.dispose(), this._actionMatcher = void 0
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
      TZ = class extends HZ {
        constructor(ss, ws) {
          super(ss, ws)
        }
        _getActivatedKey() {
          return ow
        }
        _getActivatedSessionKey() {
          return Zw
        }
        _getActivationTimestampsKey() {
          return Uw
        }
        _writeActivationTimestamps(ss) {
          var ws;
          null === (ws = this._instance) || void 0 === ws || null === (ws = ws.persistence) || void 0 === ws || ws.register({
            $surveys_activated_timestamps: ss
          })
        }
        _clearActivationTimestampsStore() {
          var ss;
          null === (ss = this._instance) || void 0 === ss || null === (ss = ss.persistence) || void 0 === ss || ss.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(ss) {
          var ws;
          let Gs;
          this._getItems((ws => {
            Gs = ws.find((ws => ws.id === ss))
          }));
          const us = null == Gs || null === (ws = Gs.appearance) || void 0 === ws ? void 0 : ws.surveyPopupDelaySeconds;
          return eG(us) && us > 0
        }
        _getShownEventName() {
          return Fj
        }
        _getItems(ss) {
          var ws;
          null === (ws = this._instance) || void 0 === ws || ws.getSurveys(ss)
        }
        _cancelPendingItem(ss) {
          var ws;
          null === (ws = this._instance) || void 0 === ws || ws.cancelPendingSurvey(ss)
        }
        _getLogger() {
          return xo
        }
        _setActivatedItems(ss) {
          var ws;
          null === (ws = this._instance) || void 0 === ws || null === (ws = ws.persistence) || void 0 === ws || ws.register({
            $surveys_activated: ss
          })
        }
        _setActivatedSession(ss) {
          var ws;
          null === (ws = this._instance) || void 0 === ws || null === (ws = ws.persistence) || void 0 === ws || ws.register({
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
        _activationOutcome(ss, ws, Gs) {
          var us;
          if (ss === Oj && !1 === (null == Gs || null === (us = Gs.properties) || void 0 === us ? void 0 : us.$survey_completed)) return "ignore";
          let ns;
          return this._getItems((ss => {
            ns = ss.find((ss => ss.id === ws))
          })), !ns || function(ss) {
            var ws;
            return no(ss) && !!(null === (ws = ss.conditions) || void 0 === ws || null === (ws = ws.events) || void 0 === ws ? void 0 : ws.repeatedActivation) || "always" === ss.schedule
          }(ns) ? ss === Fj ? "consume" : "ignore" : ss === Fj ? "persist" : ss === zj || ss === Oj ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      hZ = class {
        constructor(ss) {
          this._instance = ss
        }
        initialize() {}
        get(ss) {
          if ("string" == typeof ss) return this._instance.get_property(ss);
          const ws = {};
          for (const Gs of ss) {
            const ss = this._instance.get_property(Gs);
            yG(ss) || (ws[Gs] = ss)
          }
          return ws
        }
        set(ss, ws) {
          this._instance.register("string" == typeof ss ? {
            [ss]: ws
          } : ss)
        }
        remove(ss) {
          "string" != typeof ss ? ss.forEach((ss => this._instance.unregister(ss))) : this._instance.unregister(ss)
        }
      },
      SZ = class {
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
          const ss = null == bG ? void 0 : bG.__PosthogExtensions__;
          if (!ss) return;
          const {
            generateSurveys: ws,
            loadExternalDependency: Gs
          } = ss;
          return {
            generateSurveys: ws ? ss => ws(this._instance, ss) : void 0,
            loadExternalDependency: Gs ? ss => Gs(this._instance, "surveys", ss) : void 0
          }
        }
        createEventReceiver(ss) {
          return new TZ(this._instance, ss)
        }
        onMatchingConditionsChanged(ss) {
          const ws = this._instance._addCaptureHook((ws => {
              "$pageview" !== ws && ws !== Fj && ws !== zj && ws !== Oj || ss()
            })),
            Gs = () => ss();
          sJ(iw, "PHSurveyShown", Gs);
          let us = !1;
          const ns = this._instance.onFeatureFlags((() => {
            us && ss()
          }));
          return us = !0, () => {
            us = !1, ws(), ns(), null == iw || iw.removeEventListener("PHSurveyShown", Gs)
          }
        }
      };
    const tZ = (null == iw ? void 0 : iw.location) ? aK(iw.location.hash, "__posthog") || aK(location.hash, "state") : null,
      RZ = "_postHogToolbarParams",
      WZ = pE("[Toolbar]"),
      VZ = pE("[FeatureFlags]"),
      LZ = pE("[FeatureFlags]", {
        debugEnabled: !0
      }),
      pZ = "\" failed. Feature flags didn't load in time.",
      vZ = [502, 504],
      YZ = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      aZ = "connection_error",
      fZ = ss => {
        const ws = {};
        for (let Gs = 0; ss.length > Gs; Gs++) ws[ss[Gs]] = !0;
        return ws
      },
      NZ = ss => {
        const ws = {};
        for (const [Gs, us] of fE(ss || {})) us && (ws[Gs] = us);
        return ws
      };
    var XZ = class {
      constructor(ss) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = VZ, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const ss = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, ss && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var ss, ws;
          const Gs = this._refreshIntervalMs,
            us = null !== (ss = this._dueRefreshIntervalMs) && void 0 !== ss ? ss : Gs;
          yG(Gs) || yG(us) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (ws = this._lastRefreshAt) && void 0 !== ws ? ws : 0) < us || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? Gs : Math.min(2 * us, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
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
        return this._initializingClient = ss, this._logger = ss.logger.createLogger("[FeatureFlags]"), FZ(ss.kv.initialize(), (() => {
          this._initializingClient === ss && (this._initializingClient = void 0, this._client = ss, this._finishSetup(ss))
        }))
      }
      _finishSetup(ss) {
        var ws;
        if (this._client === ss) return this._window && sJ(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = ss.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (ws = this._crossTabPersistence) || void 0 === ws ? void 0 : ws.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var ss;
        const ws = this._config.refreshIntervalMs,
          Gs = !this._config.remoteRequestsDisabled && this._document && !yG(ws) && ws > 0 ? ws : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = Gs), Gs !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), yG(Gs) || (this._refreshIntervalMs = Gs, this._dueRefreshIntervalMs = Gs, this._scheduleNextRefresh(), (null === (ss = this._document) || void 0 === ss ? void 0 : ss.addEventListener) && (sJ(this._document, gs, this._onVisibilityChange), vE(YZ, (ss => {
          sJ(this._document, ss, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        yG(this._refreshIntervalMs) || (yG(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var ss, ws;
        yG(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (ss = this._document) || void 0 === ss || null === (ws = ss.removeEventListener) || void 0 === ws || ws.call(ss, "visibilitychange", this._onVisibilityChange), vE(YZ, (ss => {
          var ws, Gs;
          null === (ws = this._document) || void 0 === ws || null === (Gs = ws.removeEventListener) || void 0 === Gs || Gs.call(ws, ss, this._onUserInteraction, {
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
        var ss, ws, Gs;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "Kc"), this._settleReloads(this._activeReloads, "Kc"), this._client && (this._clearDebouncer(), null === (ss = this._dynamicProperties) || void 0 === ss || ss.dispose(), this._dynamicProperties = void 0, null === (ws = this._crossTabPersistenceUnsubscribe) || void 0 === ws || ws.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (Gs = this._window) || void 0 === Gs || Gs.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(ss) {
        var ws;
        return this._bootstrapState && ss in this._bootstrapState ? this._bootstrapState[ss] : null === (ws = this._client) || void 0 === ws ? void 0 : ws.kv.get(ss)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var ss;
        return !yG(null === (ss = this._client) || void 0 === ss ? void 0 : ss.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(ss) {
        this._persist((() => {
          var ws;
          return null === (ws = this._client) || void 0 === ws ? void 0 : ws.kv.set(ss)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(ss, ws, Gs) {
        if (!this._crossTabPersistence || !ss.$enabled_feature_flags) return;
        const us = this._prop("$enabled_feature_flags") || {},
          ns = ss.$enabled_feature_flags || {},
          cs = ws.flags || ws.featureFlags,
          Es = ws.flags ? Object.entries(ws.flags).filter((ss => {
            let [, ws] = ss;
            return !(null == ws ? void 0 : ws.failed)
          })).map((ss => {
            let [ws] = ss;
            return ws
          })) : [],
          os = !!ws.errorsWhileComputingFlags && !!ws.flags,
          qs = os ? Es : Gs && !mG(cs) ? Object.keys(cs || {}) : Array.from(new Set([...Object.keys(us), ...Object.keys(ns)])),
          ks = this._prop("$feature_flag_payloads") || {},
          Qs = ss.$feature_flag_payloads || {},
          Ms = os || Gs ? qs : Array.from(new Set([...Object.keys(ks), ...Object.keys(Qs)])),
          Cs = !os && !Gs,
          ms = !!Cs || qs,
          gs = !!Cs || Ms,
          rs = {
            [Ks]: ms,
            [xs]: ms,
            [ls]: gs
          };
        ss.$feature_flag_details && (rs[bs] = ms);
        for (const Ks of [Us, Zs, Ps]) yG(ss[Ks]) || (rs[Ks] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(rs)
      }
      _remove(ss) {
        this._persist((() => {
          var ws;
          return null === (ws = this._client) || void 0 === ws ? void 0 : ws.kv.remove(ss)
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
        for (const us of [Ks, ls, Us, Cs]) {
          const ws = this._prop(us);
          yG(ws) || (ss[us] = ws)
        }
        this._baseEventProperties = ss;
        const ws = gn({}, ss),
          Gs = this._prop(xs);
        if (Gs)
          for (const [us, ns] of Object.entries(Gs)) ws[`$feature/${us}`] = ns;
        this._eventPropertiesWithFlagValues = ws
      }
      _isCacheStale() {
        const ss = this._config.cacheTtlMs;
        if (!ss || 0 >= ss) return !1;
        const ws = this._prop(Zs);
        return "number" != typeof ws || Date.now() - ws > ss
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const ss = this._config.evaluationContexts;
        return (null == ss ? void 0 : ss.length) ? ss.filter((ss => {
          const ws = ss && "string" == typeof ss && ss.trim().length > 0;
          return ws || this._logger.error("Invalid evaluation context found:", ss, "Expected non-empty string"), ws
        })) : []
      }
      _getValidFlagKeys() {
        const ss = this._config.flagKeys;
        if (!yG(ss)) return ss.filter((ss => {
          const ws = ss && "string" == typeof ss && ss.trim().length > 0;
          return ws || this._logger.error("Invalid flag key found:", ss, "Expected non-empty string"), ws
        }))
      }
      initialize() {
        var ss, ws;
        const Gs = this._config,
          us = null !== (ss = null === (ws = Gs.bootstrap) || void 0 === ws ? void 0 : ws.featureFlags) && void 0 !== ss ? ss : {};
        if (Object.keys(us).length) {
          var ns, cs;
          const ss = null !== (ns = null === (cs = Gs.bootstrap) || void 0 === cs ? void 0 : cs.featureFlagPayloads) && void 0 !== ns ? ns : {},
            ws = Object.keys(us).filter((ss => !yG(us[ss]))).reduce(((ss, ws) => (ss[ws] = us[ws], ss)), {}),
            Es = Object.keys(ss).filter((ss => ws[ss])).reduce(((ws, Gs) => (ws[Gs] = ss[Gs], ws)), {});
          return this._receivedFeatureFlags({
            featureFlags: ws,
            featureFlagPayloads: Es
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(ss, ws, Gs) {
        var us, ns;
        const cs = (null == Gs ? void 0 : Gs.merge) && null !== (us = this._prop("$enabled_feature_flags")) && void 0 !== us ? us : {},
          Es = (null == Gs ? void 0 : Gs.merge) && null !== (ns = this._prop("$feature_flag_payloads")) && void 0 !== ns ? ns : {},
          Ks = gn(gn({}, cs), ss),
          bs = gn(gn({}, Es), ws),
          os = {};
        for (const [Zs, Us] of Object.entries(Ks)) os[Zs] = {
          key: Zs,
          enabled: Mc(Us),
          variant: lc(Us),
          reason: void 0,
          metadata: yG(null == bs ? void 0 : bs[Zs]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: bs[Zs]
          }
        };
        this._receivedFeatureFlags({
          flags: os
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const ss = this._prop(bs),
          ws = this._prop(Cs),
          Gs = this._prop(ms);
        if (!Gs && !ws) return ss || {};
        const us = aE({}, ss || {}),
          ns = [...new Set([...Object.keys(Gs || {}), ...Object.keys(ws || {})])];
        for (const Ks of ns) {
          var cs, Es;
          const ss = us[Ks],
            ns = null == ws ? void 0 : ws[Ks],
            bs = yG(ns) ? null !== (cs = null == ss ? void 0 : ss.enabled) && void 0 !== cs && cs : !!ns,
            os = yG(ns) ? null == ss ? void 0 : ss.variant : "string" == typeof ns ? ns : void 0,
            Zs = null == Gs ? void 0 : Gs[Ks],
            Us = gn(gn({}, ss), {}, {
              enabled: bs,
              variant: bs ? null != os ? os : null == ss ? void 0 : ss.variant : void 0
            });
          bs !== (null == ss ? void 0 : ss.enabled) && (Us.original_enabled = null == ss ? void 0 : ss.enabled), os !== (null == ss ? void 0 : ss.variant) && (Us.original_variant = null == ss ? void 0 : ss.variant), Zs && (Us.metadata = gn(gn({}, null == ss ? void 0 : ss.metadata), {}, {
            payload: Zs,
            original_payload: null == ss || null === (Es = ss.metadata) || void 0 === Es ? void 0 : Es.payload
          })), us[Ks] = Us
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: ss,
          overriddenPayloads: Gs,
          finalDetails: us
        }), this._override_warning = !0), us
      }
      getAllFeatureFlags() {
        const ss = this.getFlagVariants(),
          ws = this.getFlagPayloads();
        return Object.keys(ss).map((Gs => {
          const us = ss[Gs];
          return {
            key: Gs,
            enabled: Mc(us),
            variant: lc(us),
            payload: Qc(ws[Gs])
          }
        }))
      }
      getFlagVariants() {
        const ss = this._prop(xs),
          ws = this._prop(Cs);
        if (!ws) return ss || {};
        const Gs = aE({}, ss || {}),
          us = Object.keys(ws);
        for (let ns = 0; us.length > ns; ns++) Gs[us[ns]] = ws[us[ns]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: ss,
          overriddenFlags: ws,
          finalFlags: Gs
        }), this._override_warning = !0), Gs
      }
      getFlagPayloads() {
        const ss = this._prop(ls),
          ws = this._prop(ms);
        if (!ws) return ss || {};
        const Gs = aE({}, ss || {}),
          us = Object.keys(ws);
        for (let ns = 0; us.length > ns; ns++) Gs[us[ns]] = ws[us[ns]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: ss,
          overriddenPayloads: ws,
          finalPayloads: Gs
        }), this._override_warning = !0), Gs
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
      _settleReloads(ss, ws) {
        ss.forEach((ss => ss({
          status: ws
        }))), ss.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(ss) {
        return this._reloadingHandlers.push(ss), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((ws => ws !== ss))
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
        this._remove(Qs)
      }
      _callFlagsEndpoint(ss) {
        var ws;
        this._clearDebouncer();
        const Gs = this._client;
        if (!Gs || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const us = {
          token: Gs.projectToken,
          distinct_id: Gs.distinctId,
          groups: Gs.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: gn(gn(gn({}, Gs.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: Gs.library.name,
            $lib_version: Gs.library.version
          }),
          group_properties: this._prop(qs),
          timezone: tK()
        };
        yG(Gs.deviceId) || (us.$device_id = Gs.deviceId), ((null == ss ? void 0 : ss.disableFlags) || this._config.featureFlagsDisabled) && (us.disable_flags = !0);
        const ns = this._getValidEvaluationEnvironments();
        ns.length && (us.evaluation_contexts = ns);
        const cs = this._getValidFlagKeys();
        yG(cs) || (us.flag_keys = cs);
        const Es = this._config.onlyEvaluateSurveyFeatureFlags,
          Ks = "/flags/?v=2" + (Es ? "&only_evaluate_survey_feature_flags=true" : ""),
          bs = this._requestGeneration,
          Zs = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = Zs, this._requestInFlight = !0;
        const Us = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          Ps = ss => {
            var ws, Gs;
            const ns = null !== (ws = ss.json) && void 0 !== ws ? ws : {},
              cs = 200 !== ss.statusCode;
            if (this._requestInFlight = !1, bs !== this._requestGeneration) return void Us();
            if (this._trackStatusZeroReachability(ss.statusCode), cs || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), us.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(Zs, "skipped");
            this._flagsLoadedFromRemote = !cs;
            const Ks = [];
            ss.error ? Ks.push(ss.error instanceof Error && "AbortError" === ss.error.name ? "timeout" : ss.error instanceof Error ? aZ : "unknown_error") : 200 !== ss.statusCode && Ks.push(`api_error_${ss.statusCode}`), ns.errorsWhileComputingFlags && Ks.push("errors_while_computing_flags");
            const Ps = !!(null === (Gs = ns.quotaLimited) || void 0 === Gs ? void 0 : Gs.includes("feature_flags"));
            Ps && Ks.push("quota_limited"), this._set({
              [os]: Ks
            }), Ps ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : us.disable_flags || this._receivedFeatureFlags(ns, cs, {
              partialResponse: Es
            }), this._settleReloads(Zs, us.disable_flags ? "skipped" : Ks.length || !ns.flags && !ns.featureFlags ? "error" : "loaded"), Us()
          },
          xs = ss => {
            this._requestInFlight = !1, bs === this._requestGeneration ? (this._set({
              [os]: [aZ]
            }), this._logger.error("Feature flag request failed", ss), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(Zs, "error"), Us()) : Us()
          };
        let ks = null !== (ws = this._config.requestMaxRetries) && void 0 !== ws ? ws : 1;
        const Qs = () => ks > 0 && bs === this._requestGeneration,
          Ms = () => {
            if (bs !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(Zs, "skipped"), void Us();
            try {
              Gs.sendRequest(Ks, {
                target: "flags",
                method: "POST",
                body: us,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((ss => {
                if ((ss => vZ.includes(ss.statusCode) || (ss => 0 === ss.statusCode && ss.error instanceof Error && "AbortError" === ss.error.name)(ss))(ss) && Qs()) return ks--, void setTimeout(Ms, 500);
                Ps(ss)
              })).catch(xs)
            } catch (ss) {
              xs(ss)
            }
          };
        Ms()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return WK(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(ss) {
        this._consecutiveStatusZeroFailures = VK(ss, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var Gs;
        if (ws.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + ss + pZ);
        if (this._checkAndTriggerStaleRefresh()) return;
        const us = this.getFeatureFlagResult(ss, ws);
        return null !== (Gs = null == us ? void 0 : us.variant) && void 0 !== Gs ? Gs : null == us ? void 0 : us.enabled
      }
      getFeatureFlagDetails(ss) {
        return this.getFlagsWithDetails()[ss]
      }
      getFeatureFlagPayload(ss) {
        const ws = this.getFeatureFlagResult(ss, {
          send_event: !1
        });
        return null == ws ? void 0 : ws.payload
      }
      getFeatureFlagResult(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (ws.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + ss + pZ);
        if (this._checkAndTriggerStaleRefresh()) return;
        const Gs = this.getFlagVariants(),
          us = ss in Gs,
          ns = Gs[ss],
          cs = this.getFlagPayloads()[ss],
          Es = String(ns),
          Ks = this._prop("$feature_flag_request_id") || void 0,
          bs = this._prop("$feature_flag_evaluated_at") || void 0;
        let os, Zs = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var Us;
          const ss = null === (Us = this._client) || void 0 === Us || null === (Us = Us.session) || void 0 === Us ? void 0 : Us.sessionId,
            ws = this._prop(Ms);
          ss && ss !== ws && (Zs = {}, os = ss)
        }
        if (!ws.send_event && "send_event" in ws) os && this._set({
          [Qs]: Zs,
          [Ms]: os
        });
        else if (ss in Zs && Zs[ss].includes(Es)) os && this._set({
          [Qs]: Zs,
          [Ms]: os
        });
        else {
          var Ps, xs, qs, ks, ls, Cs, ms, gs, rs, Ds, ys, Fs, zs;
          mG(Zs[ss]) ? Zs[ss].push(Es) : Zs[ss] = [Es], this._set(gn({
            [Qs]: Zs
          }, os ? {
            [Ms]: os
          } : {}));
          const ws = this.getFeatureFlagDetails(ss),
            Gs = [...null !== (Ps = this._prop("$feature_flag_errors")) && void 0 !== Ps ? Ps : []];
          yG(ns) && Gs.push("flag_missing");
          const us = {
            $feature_flag: ss,
            $feature_flag_response: ns,
            $feature_flag_payload: null != cs ? cs : null,
            $feature_flag_request_id: Ks,
            $feature_flag_evaluated_at: bs,
            $feature_flag_bootstrapped_response: null !== (xs = null === (qs = this._config.bootstrap) || void 0 === qs || null === (qs = qs.featureFlags) || void 0 === qs ? void 0 : qs[ss]) && void 0 !== xs ? xs : null,
            $feature_flag_bootstrapped_payload: null !== (ks = null === (ls = this._config.bootstrap) || void 0 === ls || null === (ls = ls.featureFlagPayloads) || void 0 === ls ? void 0 : ls[ss]) && void 0 !== ks ? ks : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          yG(null == ws || null === (Cs = ws.metadata) || void 0 === Cs ? void 0 : Cs.has_experiment) || (us.$feature_flag_has_experiment = ws.metadata.has_experiment), yG(null == ws || null === (ms = ws.metadata) || void 0 === ms ? void 0 : ms.version) || (us.$feature_flag_version = ws.metadata.version);
          const Us = null !== (gs = null == ws || null === (rs = ws.reason) || void 0 === rs ? void 0 : rs.description) && void 0 !== gs ? gs : null == ws || null === (Ds = ws.reason) || void 0 === Ds ? void 0 : Ds.code;
          Us && (us.$feature_flag_reason = Us), (null == ws || null === (ys = ws.metadata) || void 0 === ys ? void 0 : ys.id) && (us.$feature_flag_id = ws.metadata.id), yG(null == ws ? void 0 : ws.original_variant) && yG(null == ws ? void 0 : ws.original_enabled) || (us.$feature_flag_original_response = yG(ws.original_variant) ? ws.original_enabled : ws.original_variant), (null == ws || null === (Fs = ws.metadata) || void 0 === Fs ? void 0 : Fs.original_payload) && (us.$feature_flag_original_payload = null == ws || null === (zs = ws.metadata) || void 0 === zs ? void 0 : zs.original_payload), Gs.length && (us.$feature_flag_error = Gs.join(",")), this._captureFeatureFlagCalled(us)
        }
        return us ? {
          key: ss,
          enabled: !!ns,
          variant: "string" == typeof ns ? ns : void 0,
          payload: Qc(cs)
        } : void 0
      }
      _captureFeatureFlagCalled(ss) {
        try {
          var ws;
          null === (ws = this._client) || void 0 === ws || ws.capture("$feature_flag_called", ss)
        } catch (ss) {
          this._logger.error("Failed to capture feature flag call", ss)
        }
      }
      getRemoteConfigPayload(ss, ws) {
        this._getRemoteConfigPayload(ss, ws)
      }
      _getRemoteConfigPayload(ss, ws) {
        var Gs = this;
        return aG((function*() {
          const us = Gs._client;
          if (!us) return;
          const ns = {
              distinct_id: us.distinctId,
              token: us.projectToken,
              person_properties: {
                $lib: us.library.name,
                $lib_version: us.library.version
              }
            },
            cs = Gs._getValidEvaluationEnvironments();
          cs.length && (ns.evaluation_contexts = cs);
          const Es = Gs._getValidFlagKeys();
          let Ks;
          yG(Es) || (ns.flag_keys = Es);
          try {
            var bs;
            const ws = null === (bs = (yield us.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: ns,
              compression: Gs._config.compression,
              sentAt: "body",
              timeoutMs: Gs._config.requestTimeoutMs
            })).json) || void 0 === bs ? void 0 : bs.featureFlagPayloads;
            Ks = (null == ws ? void 0 : ws[ss]) || void 0
          } catch (ss) {
            return void Gs._logger.error("Remote config feature flag request failed", ss)
          }
          try {
            ws(Ks)
          } catch (ss) {
            Gs._logger.error("Remote config feature flag callback failed", ss)
          }
        }))()
      }
      isFeatureEnabled(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (ws.fresh && !this._flagsLoadedFromRemote) return ws.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + ss + pZ), ws.defaultValue;
        const Gs = this.getFeatureFlag(ss, ws);
        return yG(Gs) ? ws.defaultValue : !!Gs
      }
      addFeatureFlagsHandler(ss) {
        this.featureFlagEventHandlers.push(ss)
      }
      removeFeatureFlagsHandler(ss) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((ws => ws !== ss))
      }
      receivedFeatureFlags(ss, ws, Gs) {
        this._receivedFeatureFlags(ss, ws, Gs)
      }
      _receivedFeatureFlags(ss, ws, Gs) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const us = function(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            ns = arguments.length > 4 ? arguments[4] : void 0,
            cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : VZ;
          const Es = ((ss, ws) => {
              const Gs = ss.flags;
              if (Gs) {
                const ws = Object.fromEntries(Object.keys(Gs).map((ss => {
                    var ws;
                    return [ss, null !== (ws = Gs[ss].variant) && void 0 !== ws ? ws : Gs[ss].enabled]
                  }))),
                  us = Object.fromEntries(Object.keys(Gs).filter((ss => Gs[ss].enabled)).filter((ss => {
                    var ws;
                    return !yG(null === (ws = Gs[ss].metadata) || void 0 === ws ? void 0 : ws.payload)
                  })).map((ss => {
                    var ws;
                    return [ss, null === (ws = Gs[ss].metadata) || void 0 === ws ? void 0 : ws.payload]
                  })));
                return gn(gn({}, ss), {}, {
                  featureFlags: ws,
                  featureFlagPayloads: us
                })
              }
              return ss.featureFlags && ws.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), ss
            })(ss, cs),
            os = Es.flags,
            qs = Es.featureFlags,
            ks = Es.featureFlagPayloads;
          if (!qs) return;
          const Qs = ss.requestId,
            Ms = ss.evaluatedAt;
          if (mG(qs)) {
            cs.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const ss = {};
            if (qs)
              for (let ws = 0; qs.length > ws; ws++) ss[qs[ws]] = !0;
            return {
              [Ks]: qs,
              [xs]: ss,
              [Ps]: !1
            }
          }
          let Cs = qs,
            ms = ks,
            gs = os;
          if (null == ns ? void 0 : ns.partialResponse) {
            const ss = Object.keys(Cs),
              ns = ms || {};
            Cs = gn(gn({}, ws), Cs), ms = gn(gn({}, Gs), ns), ss.forEach((ss => {
              ss in ns || null == ms || delete ms[ss]
            })), gs = gn(gn({}, us), gs)
          } else if (ss.errorsWhileComputingFlags)
            if (os) {
              const ss = new Set(Object.keys(os).filter((ss => {
                var ws;
                return !(null === (ws = os[ss]) || void 0 === ws ? void 0 : ws.failed)
              })));
              Cs = gn(gn({}, ws), Object.fromEntries(Object.entries(Cs).filter((ws => {
                let [Gs] = ws;
                return ss.has(Gs)
              }))));
              const ns = Object.fromEntries(Object.entries(ms || {}).filter((ws => {
                let [Gs] = ws;
                return ss.has(Gs)
              })));
              ms = gn(gn({}, Gs), ns), ss.forEach((ss => {
                ss in ns || null == ms || delete ms[ss]
              })), gs = gn(gn({}, us), Object.fromEntries(Object.entries(gs || {}).filter((ws => {
                let [Gs] = ws;
                return ss.has(Gs)
              }))))
            } else Cs = gn(gn({}, ws), Cs), ms = gn(gn({}, Gs), ms), gs = gn(gn({}, us), gs);
          return gn(gn({
            [Ks]: Object.keys(NZ(Cs)),
            [xs]: Cs || {},
            [ls]: ms || {},
            [bs]: gs || {},
            [Ps]: !0 === ss.minimalFlagCalledEvents
          }, Qs ? {
            [Us]: Qs
          } : {}), Ms ? {
            [Zs]: Ms
          } : {})
        }(ss, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), Gs, this._logger);
        if (us)
          if (!1 === (null == Gs ? void 0 : Gs.persist)) {
            const ss = !yG(this._client.kv.get(xs));
            this._bootstrapState = us, ss || this._set(us)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(us, ss, !!(null == Gs ? void 0 : Gs.partialResponse)), this._set(us);
        else ws && this._fallBackToPersistedFlags();
        ws || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(ws)
      }
      override(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: ss,
          suppressWarning: ws
        })
      }
      overrideFeatureFlags(ss) {
        this._overrideFeatureFlags(ss)
      }
      _overrideFeatureFlags(ss) {
        if (this._client) {
          if (!1 === ss) return this._remove([Cs, ms]), this._fireFeatureFlagsCallbacks(), void LZ.info("All overrides cleared");
          if (mG(ss)) return this._set({
            [Cs]: fZ(ss)
          }), this._fireFeatureFlagsCallbacks(), void LZ.info("Flag overrides set", {
            flags: ss
          });
          if (ss && "object" == typeof ss && ("flags" in ss || "payloads" in ss)) {
            var ws;
            const Gs = ss;
            this._override_warning = Boolean(null !== (ws = Gs.suppressWarning) && void 0 !== ws && ws);
            const us = {},
              ns = Gs.flags,
              cs = Gs.payloads;
            return ns && (us[Cs] = mG(ns) ? fZ(ns) : ns), cs && (us[ms] = cs), Object.keys(us).length && this._set(us), !1 === ns && !1 === cs ? this._remove([Cs, ms]) : !1 === ns ? this._remove(Cs) : !1 === cs && this._remove(ms), this._fireFeatureFlagsCallbacks(), !1 === ns ? LZ.info("Flag overrides cleared") : ns && LZ.info("Flag overrides set", {
              flags: ns
            }), void(!1 === cs ? LZ.info("Payload overrides cleared") : cs && LZ.info("Payload overrides set", {
              payloads: cs
            }))
          }
          if (ss && "object" == typeof ss) return this._set({
            [Cs]: ss
          }), this._fireFeatureFlagsCallbacks(), void LZ.info("Flag overrides set", {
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
            flags: ws,
            flagVariants: Gs
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            ss(ws, Gs)
          } catch (ss) {
            this._logger.error("Error while running feature flags callback", ss)
          }
        }
        return () => this.removeFeatureFlagsHandler(ss)
      }
      updateEarlyAccessFeatureEnrollment(ss, ws, Gs) {
        var us;
        const ns = (this._prop("$early_access_features") || []).find((ws => ws.flagKey === ss)),
          cs = {
            [`$feature_enrollment/${ss}`]: ws
          },
          Es = {
            $feature_flag: ss,
            $feature_enrollment: ws,
            $set: cs
          };
        ns && (Es.$early_access_feature_name = ns.name), Gs && (Es.$feature_enrollment_stage = Gs);
        const bs = gn(gn({}, this.getFlagVariants()), {}, {
          [ss]: ws
        });
        null === (us = this._crossTabPersistence) || void 0 === us || us.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [ss],
          $enabled_feature_flags: [ss],
          $stored_person_properties: Object.keys(cs)
        }), this._set({
          [Ks]: Object.keys(NZ(bs)),
          [xs]: bs,
          [ks]: gn(gn({}, this._prop("$stored_person_properties") || {}), cs)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var os;
          null === (os = this._client) || void 0 === os || os.capture("$feature_enrollment_update", Es)
        } catch (ss) {
          this._logger.error("Failed to capture early access feature enrollment", ss)
        }
      }
      getEarlyAccessFeatures(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        const us = this._prop(Es);
        !us || ws ? this._getEarlyAccessFeatures(ss, Gs) : ss(us)
      }
      _getEarlyAccessFeatures(ss, ws) {
        var Gs = this;
        return aG((function*() {
          const us = Gs._client;
          if (!us) return;
          const ns = ws ? `&${ws.map((ss=>`stage=${ss}`)).join("&")}` : "";
          let cs;
          try {
            const ss = yield us.sendRequest(`/api/early_access_features/?token=${us.projectToken}${ns}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!ss.json) return;
            cs = ss.json.earlyAccessFeatures, Gs._set({
              [Es]: cs
            })
          } catch (ss) {
            return void Gs._logger.error("Early access feature request failed", ss)
          }
          try {
            ss(cs)
          } catch (ss) {
            Gs._logger.error("Early access feature callback failed", ss)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const ss = this.getFlags(),
          ws = this.getFlagVariants();
        return {
          flags: ss.filter((ss => ws[ss])),
          flagVariants: Object.keys(ws).filter((ss => ws[ss])).reduce(((ss, Gs) => (ss[Gs] = ws[Gs], ss)), {})
        }
      }
      _fireFeatureFlagsCallbacks(ss) {
        this._rebuildEventProperties();
        const {
          flags: ws,
          flagVariants: Gs
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((us => {
          try {
            us(ws, Gs, {
              errorsLoading: ss
            })
          } catch (ss) {
            this._logger.error("Error while running feature flags callback", ss)
          }
        }))
      }
      setPersonPropertiesForFlags(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(ss, ws)
      }
      _setPersonPropertiesForFlags(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Gs = this._prop("$stored_person_properties") || {},
          us = (null == ss ? void 0 : ss.$set) || ((null == ss ? void 0 : ss.$set_once) ? {} : ss),
          ns = null == ss ? void 0 : ss.$set_once,
          cs = {};
        if (ns)
          for (const Es in ns)({}).hasOwnProperty.call(ns, Es) && (Es in Gs || (cs[Es] = ns[Es]));
        this._set({
          [ks]: gn(gn(gn({}, Gs), cs), us)
        }), ws && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Gs = gn({}, this._prop("$stored_person_properties") || {});
        ss.forEach((ss => {
          delete Gs[ss]
        })), this._set({
          [ks]: Gs
        }), ws && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(ks), ss && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Gs = this._prop("$stored_group_properties") || {},
          us = gn({}, Gs);
        for (const ns of Object.keys(ss)) us[ns] = gn(gn({}, Gs[ns]), ss[ns]);
        this._set({
          [qs]: us
        }), ws && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(ss) {
        if (ss) {
          const ws = this._prop("$stored_group_properties") || {};
          this._set({
            [qs]: gn(gn({}, ws), {}, {
              [ss]: {}
            })
          })
        } else this._remove(qs)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "Kc"), this._settleReloads(this._activeReloads, "Kc"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const AZ = pE("[FeatureFlags]");
    var dZ = class {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(ss, ws)
      }
      update(ss, ws) {
        this._snapshot = ((ss, ws) => {
          var Gs, us, ns, cs, Es, Ks, bs, os;
          return {
            bootstrap: {
              featureFlags: null !== (Gs = null === (us = ss.bootstrap) || void 0 === us ? void 0 : us.featureFlags) && void 0 !== Gs ? Gs : void 0,
              featureFlagPayloads: null !== (ns = null === (cs = ss.bootstrap) || void 0 === cs ? void 0 : cs.featureFlagPayloads) && void 0 !== ns ? ns : void 0
            },
            remoteRequestsDisabled: ws,
            featureFlagsDisabled: !!ss.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!ss.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!ss.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: ss.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (Es = ss.remote_config_refresh_interval_ms) && void 0 !== Es ? Es : 3e5,
            idleRefreshBackoff: yG(ss.remote_config_refresh_interval_ms),
            requestTimeoutMs: ss.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (Ks = ss.feature_flag_request_max_retries) && void 0 !== Ks ? Ks : 1),
            compression: ss.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (bs = null !== (os = ss.evaluation_contexts) && void 0 !== os ? os : ss.evaluation_environments) && void 0 !== bs ? bs : [],
            flagKeys: mG(ss.flag_keys) ? ss.flag_keys : void 0
          }
        })(ss, ws), !ss.evaluation_environments || ss.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (AZ.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), yG(ss.flag_keys) || mG(ss.flag_keys) || AZ.error("Invalid flag_keys found:", ss.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const iZ = ss => RG(ss) && ("RangeError" === ss.name && 0 === ss.message.indexOf("Maximum call stack size exceeded") || "InternalError" === ss.name && "too much recursion" === ss.message),
      sU = pE("[Error tracking]"),
      wU = "webkit-masked-url:",
      GU = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      uU = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", wU],
      nU = ["__firefox__", "__gCrWeb"],
      cU = "Refusing to render web experiment since the viewer is a likely bot",
      EU = {
        icontains: (ss, ws) => ws.toLowerCase().indexOf(ss.toLowerCase()) > -1,
        not_icontains: (ss, ws) => -1 === ws.toLowerCase().indexOf(ss.toLowerCase()),
        regex: (ss, ws) => co(ws, ss),
        not_regex: (ss, ws) => !co(ws, ss),
        exact: (ss, ws) => ws === ss,
        is_not: (ss, ws) => ws !== ss
      },
      JU = pE("[Conversations]"),
      KU = "Conversations not available yet.";

    function jU(ss, ws) {
      var Gs, us, ns, cs, Es, Ks, bs;
      const os = null !== (Gs = null == ss ? void 0 : ss.flushIntervalMs) && void 0 !== Gs ? Gs : 3e3,
        Zs = null !== (us = null == ss ? void 0 : ss.maxBufferSize) && void 0 !== us ? us : 100,
        Us = (null == ws ? void 0 : ws.consoleCapture) ? void 0 : null !== (ns = null == ss ? void 0 : ss.maxLogsPerInterval) && void 0 !== ns ? ns : 1e3,
        Ps = yG(Us) ? Math.max(Zs, 2048) : Math.max(Zs, Us),
        xs = gn(gn({}, function() {
          let ss = "",
            ws = "";
          try {
            var Gs;
            const us = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              ns = null == us || null === (Gs = us.navigator) || void 0 === Gs ? void 0 : Gs.userAgent;
            ns && ([ss, ws] = iu(ns))
          } catch (ss) {}
          return function(ss, ws) {
            const Gs = function(ss) {
              if (ss) return {}.hasOwnProperty.call(DE, ss) ? DE[ss] : ss
            }(ss);
            return gn(gn({}, Gs ? {
              "os.name": Gs
            } : {}), ws ? {
              "os.version": ws
            } : {})
          }(ss, ws)
        }()), null == ss ? void 0 : ss.resourceAttributes);
      return {
        serviceName: null !== (cs = null !== (Es = null == xs ? void 0 : xs["service.name"]) && void 0 !== Es ? Es : null == ss ? void 0 : ss.serviceName) && void 0 !== cs ? cs : null == ws ? void 0 : ws.serviceNameDefault,
        serviceVersion: null !== (Ks = null == xs ? void 0 : xs["service.version"]) && void 0 !== Ks ? Ks : null == ss ? void 0 : ss.serviceVersion,
        environment: null !== (bs = null == xs ? void 0 : xs["deployment.environment"]) && void 0 !== bs ? bs : null == ss ? void 0 : ss.environment,
        resourceAttributes: xs,
        beforeSend: null == ss ? void 0 : ss.beforeSend,
        flushIntervalMs: os,
        maxBufferSize: Zs,
        maxQueueSize: Ps,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: os,
        maxLogsPerInterval: Us,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const bU = ["debug", "log", "warn", "error", "info"],
      oU = ss => {
        for (; null == ss ? void 0 : ss.__rrweb_original__;) ss = ss.__rrweb_original__;
        return ss
      },
      ZU = "console",
      UU = "__posthogHandledLogsRequestError",
      PU = (ss, ws) => {
        const Gs = ss instanceof Error ? ss : new Error(ws);
        return Gs[UU] = !0, Gs
      },
      xU = ss => !!ss && "object" == typeof ss && !0 === ss[UU];
    var qU = class {
      get _coreLogger() {
        var ss = this;
        return gn(gn({}, this._logger), {}, {
          error: function() {
            for (var ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
            Gs.some(xU) || ss._logger.error(...Gs)
          }
        })
      }
      constructor(ss, ws) {
        var Gs;
        this._configSource = ss, this._getSdkContext = ws, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = pE("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var ss, ws;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (ss = this._core) || void 0 === ss || ss.onReconnect(), null === (ws = this._consoleCore) || void 0 === ws || ws.onReconnect())
        }, this._isLogsEnabled = !!(null === (Gs = ss.get()) || void 0 === Gs ? void 0 : Gs.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (us) {
            this._window = void 0
          }
          this._window && (sJ(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(ss, ws, Gs, us) {
        this._listenForReconnect();
        const ns = jU(this._configSource.get(), Gs);
        return [new hE(this._createHost(ss, ws), ns, this._coreLogger, (() => this._getSdkContext()), (ss => ss()), void 0, us), ns]
      }
      _getCore() {
        const ss = this._configSource.get();
        var ws;
        return this._core && this._resolvedFrom === ss || (null === (ws = this._core) || void 0 === ws || ws.reset(), this._resolvedFrom = ss, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (ss => {
          this._queue = ss
        }))), this._core
      }
      _getConsoleCore() {
        const ss = this._configSource.get();
        var ws;
        return this._consoleCore && this._consoleResolvedFrom === ss || (null === (ws = this._consoleCore) || void 0 === ws || ws.reset(), this._consoleResolvedFrom = ss, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (ss => {
          this._consoleQueue = ss
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, ZU)), this._consoleCore
      }
      setup(ss) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = ss, this._logger = ss.logger.createLogger("[logs]"), FZ(ss.kv.initialize(), (() => {
          this._disposed || this._finishSetup(ss)
        }))
      }
      _finishSetup(ss) {
        var ws;
        this._listenForReconnect(), (null === (ws = this._configSource.get()) || void 0 === ws ? void 0 : ws.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && ss.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let Gs = !1;
        const us = ss.onRemoteConfig((ss => {
          var ws;
          Gs = ss.ok && !0 === (null === (ws = ss.config.logs) || void 0 === ws ? void 0 : ws.captureConsoleLogs), this.onRemoteConfig(ss)
        }));
        this._disposed ? us.dispose() : (this._remoteConfigSubscription = us, Gs || this.loadIfEnabled())
      }
      dispose() {
        var ss, ws, Gs, us, ns, cs, Es;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (ss = this._remoteConfigSubscription) || void 0 === ss || ss.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (ws = this._window) || void 0 === ws || ws.removeEventListener("online", this._onReconnect), null === (Gs = this._consoleLogsDispose) || void 0 === Gs || Gs.call(this), this._consoleLogsDispose = void 0, null === (us = this._core) || void 0 === us || us.clearQueue(), null === (ns = this._consoleCore) || void 0 === ns || ns.clearQueue(), null === (cs = this._core) || void 0 === cs || cs.reset(), null === (Es = this._consoleCore) || void 0 === Es || Es.reset())
      }
      onRemoteConfig(ss) {
        var ws, Gs;
        if (this._disposed) return;
        const us = ss.ok ? null === (ws = ss.config.logs) || void 0 === ws ? void 0 : ws.captureConsoleLogs : void 0;
        IG(us) ? this._stopRecorderStartedByPersistedHint() : (null === (Gs = this._client) || void 0 === Gs || Gs.kv.set(this._configSource.captureHintKey, !!us), us ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var ss, ws, Gs, us;
        this._stopConsoleRecorder(), null === (ss = this._core) || void 0 === ss || ss.clearQueue(), this._queue = [], null === (ws = this._core) || void 0 === ws || ws.reset(), null === (Gs = this._consoleCore) || void 0 === Gs || Gs.clearQueue(), this._consoleQueue = [], null === (us = this._consoleCore) || void 0 === us || us.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(ss) {
        !this._disposed && this._client && this._getCore().captureLog(ss)
      }
      captureConsoleLog(ss) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(ss)
      }
      captureBufferedConsoleLog(ss, ws, Gs) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(ss, {
          context: ws,
          occurredAtMs: Gs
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
        var ss, ws = this;
        if (this._isRecordingConsole || !(null === (ss = this._window) || void 0 === ss ? void 0 : ss.console)) return;
        const Gs = jU(this._configSource.get()).maxBufferSize;
        let us = !0;
        this._consoleRecorderUnpatchers.push((() => {
          us = !1
        }));
        for (const ns of bU) {
          let cs;
          try {
            cs = oU(this._window.console[ns])
          } catch (ss) {
            continue
          }
          cs && this._consoleRecorderUnpatchers.push(jZ(this._window.console, ns, (ss => {
            const Es = function() {
              for (var cs = arguments.length, Es = new Array(cs), Ks = 0; Ks < cs; Ks++) Es[Ks] = arguments[Ks];
              try {
                us && ws._recordConsoleEntry(ns, Es, Gs)
              } catch (ns) {}
              return ss.apply(ws._window.console, Es)
            };
            return Es.__rrweb_original__ = cs, Es
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(ss, ws, Gs) {
        var us;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== ws.length)
          if (null === (us = this._client) || void 0 === us ? void 0 : us.canCapture) {
            if (Gs > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: ss,
                  args: ws,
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
          trace: (ss, ws) => this.captureLog({
            body: ss,
            level: "trace",
            attributes: ws
          }),
          debug: (ss, ws) => this.captureLog({
            body: ss,
            level: "debug",
            attributes: ws
          }),
          info: (ss, ws) => this.captureLog({
            body: ss,
            level: "info",
            attributes: ws
          }),
          warn: (ss, ws) => this.captureLog({
            body: ss,
            level: "warn",
            attributes: ws
          }),
          error: (ss, ws) => this.captureLog({
            body: ss,
            level: "error",
            attributes: ws
          }),
          fatal: (ss, ws) => this.captureLog({
            body: ss,
            level: "fatal",
            attributes: ws
          })
        }), this._capture_logger
      }
      flushLogs(ss) {
        this._client && (ss ? this._flushViaTransport(ss) : (this._core && this._core.flush().catch((ss => this._logFlushError(ss))), this._consoleCore && this._consoleCore.flush().catch((ss => this._logFlushError(ss)))))
      }
      flush() {
        var ss = this;
        return aG((function*() {
          var ws, Gs;
          const us = null === (ws = ss._core) || void 0 === ws ? void 0 : ws.flush().catch((ws => ss._logFlushError(ws))),
            ns = null === (Gs = ss._consoleCore) || void 0 === Gs ? void 0 : Gs.flush().catch((ws => ss._logFlushError(ws)));
          yield us, yield ns
        }))()
      }
      _logFlushError(ss) {
        xU(ss) || this._logger.error("PostHog logs flush failed:", ss)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const ss = this._getConsoleLoader();
        if (ss) {
          this._isLoading = !0;
          try {
            ss(((ss, ws) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (ss || !ws) this._logger.error("Could not load logs script", ss), this._stopConsoleRecorder();
                else {
                  const ss = this._takeConsoleBuffer();
                  this._consoleLogsDispose = ws.initialize(this._client), this._isLoaded = !0, ss.length > 0 && ws.replay(this._client, ss)
                }
            }))
          } catch (ss) {
            throw this._isLoading = !1, ss
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(ss, ws) {
        const Gs = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !Gs.canCapture
          },
          getPersistedProperty: ws => ws === oG.LogsQueue ? ss() : void 0,
          setPersistedProperty(ss, Gs) {
            ss === oG.LogsQueue && ws(null != Gs ? Gs : [])
          },
          _sendLogsBatch: ss => this._sendLogsBatch(ss),
          getLibraryId: () => Gs.library.name,
          getLibraryVersion: () => Gs.library.version
        }
      }
      _sendLogsBatch(ss) {
        return new Promise((ws => {
          if (WK(this._consecutiveStatusZeroFailures, 3)) return void ws({
            kind: "fatal",
            error: PU(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let Gs = !1;
          const us = ss => {
              Gs || (Gs = !0, clearTimeout(ns), ws(ss))
            },
            ns = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), us({
                kind: "retry-later",
                error: PU(void 0, "logs request timed out")
              })
            }), 9e4),
            cs = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: ss,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((ss => {
            var ws;
            const Gs = ss.statusCode;
            this._trackEndpointReachability(Gs, cs), Gs >= 200 && 300 > Gs ? us({
              kind: "ok"
            }) : 413 === Gs ? us({
              kind: "too-large"
            }) : 0 !== Gs && 408 !== Gs && 429 !== Gs && 500 > Gs ? us({
              kind: "fatal",
              error: new Error(`logs request failed with status ${Gs}`)
            }) : 0 === Gs ? (ss.error || this._logger.warn("Logs request failed before receiving an HTTP response"), us({
              kind: "retry-later",
              error: PU(ss.error, "logs request failed before receiving an HTTP response")
            })) : us({
              kind: "retry-later",
              error: null !== (ws = ss.error) && void 0 !== ws ? ws : new Error(`logs request failed with status ${Gs}`)
            })
          }), (ss => {
            us({
              kind: "retry-later",
              error: ss
            })
          }))
        }))
      }
      _trackEndpointReachability(ss, ws) {
        (0 !== ss || ws) && (this._consecutiveStatusZeroFailures = VK(ss, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(ss) {
        this._queue.length > 0 && this._drainQueueViaTransport(ss, this._queue, this._resolvedConfig, this._client.library.name, (ss => {
          this._queue = ss
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(ss, this._consoleQueue, this._consoleResolvedConfig, ZU, (ss => {
          this._consoleQueue = ss
        }))
      }
      _drainQueueViaTransport(ss, ws, Gs, us, ns) {
        if (0 === ws.length) return;
        const cs = ws.map((ss => ss.record));
        ns([]);
        const Es = eE(cs, IE(Gs, this._client.library.name, this._client.library.version), us, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: Es,
          compression: "best-available",
          transport: ss,
          timeoutMs: 6e4
        }).catch((ss => this._logFlushError(ss)))
      }
    };
    const kU = pE("[NetworkMetrics]"),
      QU = () => {
        var ss;
        return (null == iw || null === (ss = iw.performance) || void 0 === ss ? void 0 : ss.now) ? iw.performance.now() : Date.now()
      },
      MU = {
        "http:": 80,
        "https:": 443
      },
      lU = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      CU = (ss, ws) => {
        var Gs;
        const us = String(ws);
        return {
          method: String(ss).toUpperCase(),
          url: (null === (Gs = pK(us)) || void 0 === Gs ? void 0 : Gs.href) || us
        }
      },
      mU = function(ss, ws, Gs, us, ns, cs) {
        let Es = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var Ks, bs;
          const os = ns();
          if (!os) return;
          const Zs = Gs || void 0,
            Us = QU() - us,
            Ps = pK(ws.url);
          if (Ps && "http:" !== Ps.protocol && "https:" !== Ps.protocol) return;
          const xs = {
              url: (null == Ps ? void 0 : Ps.href) || ws.url,
              method: ws.method
            },
            qs = gG(os.name) ? os.name(xs) : FG(os.name) ? os.name : "http.client.request.duration";
          if (!qs) return;
          const ks = Es && !Zs ? void 0 : ((ss, ws) => ss ? 400 > ss ? void 0 : String(ss) : (null == ws ? void 0 : ws.name) || "_OTHER")(Zs, cs),
            Qs = gn(gn(gn(gn(gn({}, (ss => {
              const ws = lU.has(ss) ? ss : "_OTHER";
              return gn({
                "http.request.method": ws
              }, "_OTHER" === ws && ss !== ws ? {
                "http.request.method_original": ss
              } : {})
            })(xs.method)), Ps ? (ss => {
              return {
                "server.address": ss.hostname.startsWith("[") && ss.hostname.endsWith("]") ? ss.hostname.slice(1, -1) : ss.hostname,
                "server.port": Number(ss.port) || MU[ss.protocol],
                "url.scheme": ss.protocol.slice(0, -1),
                "url.template": (ws = ss.pathname, ws.split("/").map((ss => (ss => /^\d+$/.test(ss) || ss.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(ss))(ss) ? ":id" : ss)).join("/"))
              };
              var ws
            })(Ps) : {}), Zs ? {
              "http.response.status_code": Zs
            } : {}), ks ? {
              "error.type": ks
            } : {}), null === (Ks = os.attributes) || void 0 === Ks ? void 0 : Ks.call(os, xs, {
              status: Zs,
              durationMs: Us
            }));
          null === (bs = ss.metrics) || void 0 === bs || bs.histogram(qs, Us, {
            unit: "ms",
            attributes: Qs
          })
        } catch (ss) {
          kU.error("Failed to record network metric", ss)
        }
      },
      gU = () => {},
      rU = (ss, ws) => gG(null == iw ? void 0 : iw.fetch) ? jZ(iw, "fetch", (Gs => function() {
        for (var us = arguments.length, ns = new Array(us), cs = 0; cs < us; cs++) ns[cs] = arguments[cs];
        const Es = QU(),
          Ks = Gs.apply(this, ns);
        if (!ws()) return Ks;
        try {
          var bs, os, Zs;
          const [Gs, us] = ns, cs = CU(null !== (bs = null !== (os = null == us ? void 0 : us.method) && void 0 !== os ? os : null == Gs ? void 0 : Gs.method) && void 0 !== bs ? bs : "GET", null !== (Zs = null == Gs ? void 0 : Gs.url) && void 0 !== Zs ? Zs : Gs);
          return Ks.then((Gs => (mU(ss, cs, null == Gs ? void 0 : Gs.status, Es, ws, void 0, !0), Gs)), (Gs => {
            throw mU(ss, cs, void 0, Es, ws, Gs), Gs
          }))
        } catch (ss) {
          return kU.error("Failed to observe fetch", ss), Ks
        }
      })) : gU,
      DU = (ss, ws) => {
        var Gs;
        const us = null == iw || null === (Gs = iw.XMLHttpRequest) || void 0 === Gs ? void 0 : Gs.prototype;
        if (!us) return gU;
        const ns = new WeakMap,
          cs = jZ(us, "open", (ss => function() {
            for (var ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
            try {
              (() => gb.has(this))() || ns.set(this, CU(Gs[0], Gs[1]))
            } catch (ss) {
              kU.error("Failed to observe XHR open", ss)
            }
            return ss.apply(this, Gs)
          })),
          Es = jZ(us, "send", (Gs => function() {
            let us;
            try {
              const Gs = ns.get(this);
              if (Gs && ws()) {
                const ns = QU();
                us = () => {
                  this.removeEventListener("loadend", us), mU(ss, Gs, this.status, ns, ws)
                }, sJ(this, "loadend", us)
              }
            } catch (ss) {
              kU.error("Failed to observe XHR send", ss)
            }
            try {
              for (var cs = arguments.length, Es = new Array(cs), Ks = 0; Ks < cs; Ks++) Es[Ks] = arguments[Ks];
              return Gs.apply(this, Es)
            } catch (ss) {
              throw us && this.removeEventListener("loadend", us), ss
            }
          }));
        return () => {
          cs(), Es()
        }
      },
      yU = new WeakMap,
      FU = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      zU = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function OU(ss) {
      if (ss) return !0 === ss ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== ss.intent,
        model: !1 !== ss.model
      }
    }

    function IU(ss, ws) {
      return {}.hasOwnProperty.call(ss, ws)
    }

    function eU(ss, ws) {
      const Gs = Object.create(ss);
      return ws && Object.defineProperty(Gs, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: ws
      }), Gs
    }

    function BU(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!FG(ss)) return;
      const us = ss.trim();
      return us ? (Gs ? function(ss, ws) {
        return function(ss) {
          return ss.length >= 10240 && (Hc.test(ss) || function(ss) {
            const ws = Sc.exec(ss);
            if (!ws) return !1;
            let Gs;
            try {
              Gs = decodeURIComponent(ss.slice(ws[0].length))
            } catch (ss) {
              return !1
            }
            return tc.test(Gs.replace(/[\r\n]/g, ""))
          }(ss) || hc.test(ss) && Tc.test(ss))
        }(ss) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(ss, ws, Gs) {
          const us = 4 * Gs.maxStringLength;
          if (ss.length > us) {
            const ns = ws(ss.slice(0, function(ss, ws) {
              let Gs = ws;
              for (; Gs > 0 && !Lc.test(ss[Gs - 1]);) Gs--;
              return Gs
            }(ss, us)));
            if (ns.length >= 2 * Gs.maxStringLength) return ns + Gs.truncationSuffix
          }
          return ws(ss)
        }(ss, (ss => function(ss) {
          return UE(ss, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(ss) {
          let ws = ss.replace(Xc, " ");
          return ws = ws.replace(Ac, Bc), ws = ws.replace(dc, Bc), ws = ws.replace(ic, `$1${Bc}`), ws = ws.replace(wE, qE), ws = ws.replace(sE, Bc), ws = ws.replace(uE, `$1${Bc}`), ws = ws.replace(nE, `$1${Bc}`), ws
        }(PE(ss)))), ws)
      }(us, zU) : us).slice(0, ws) : void 0
    }

    function HU(ss) {
      try {
        return rG(ss) && !0 === ss.isError
      } catch (ss) {
        return !1
      }
    }
    const TU = {
        featureFlags: class extends XZ {
          constructor(ss) {
            const ws = new dZ(ss.config, ss._shouldDisableFlags());
            super(ws), this.name = ro, this._instance = ss, this._mutableConfigSource = ws
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(ss, ws) {
            this._mutableConfigSource.update(ss, ws), this._onConfigUpdated()
          }
        }
      },
      hU = {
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
            var ss, ws;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (ss = null === (ws = this._lazyLoadedSessionRecording) || void 0 === ws ? void 0 : ws.status) && void 0 !== ss ? ss : this._recordingStatus
          }
          constructor(ss) {
            if (this._instance = ss, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = qZ, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var ss, ws;
                if (!(null == GG ? void 0 : GG.visibilityState) || "visible" === GG.visibilityState) return !0;
                const Gs = null == iw || null === (ss = iw.performance) || void 0 === ss || null === (ws = ss.getEntriesByType) || void 0 === ws ? void 0 : ws.call(ss, "visibility-state");
                return !(null == Gs ? void 0 : Gs.length) || Gs.some((ss => "visible" === ss.name))
              })(), this._onVisibilityChange = () => {
                var ss, ws;
                "visible" === (null == GG ? void 0 : GG.visibilityState) && (this._documentWasEverVisible = !0, null === (ss = this._lazyLoadedSessionRecording) || void 0 === ss || null === (ws = ss.setDocumentWasEverVisible) || void 0 === ws || ws.call(ss, !0))
              }, !this._instance.sessionManager) throw QZ.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == GG ? void 0 : GG.addEventListener) && sJ(GG, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: ss = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var ws;
            this._sessionRecordingDisposed = !0, null == GG || null === (ws = GG.removeEventListener) || void 0 === ws || ws.call(GG, "visibilitychange", this._onVisibilityChange), ss ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var ss;
            const ws = !!(null === (ss = this._instance.get_property("$session_recording_remote_config")) || void 0 === ss ? void 0 : ss.enabled),
              Gs = !this._config.disable_session_recording,
              us = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return iw && ws && Gs && !us
          }
          startIfEnabledOrStop(ss) {
            var ws;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (ws = this._lazyLoadedSessionRecording) || void 0 === ws ? void 0 : ws.isStarted)) return;
            const Gs = !yG(Object.assign) && !yG(Array.from);
            this._isRecordingEnabled && Gs ? (this._lazyLoadAndStart(ss), QZ.info("starting")) : (this._recordingStatus = qZ, this.stopRecording())
          }
          _lazyLoadAndStart(ss) {
            var ws, Gs;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = kZ), (null == bG || null === (ws = bG.__PosthogExtensions__) || void 0 === ws || null === (ws = ws.rrweb) || void 0 === ws ? void 0 : ws.record) && (null === (Gs = bG.__PosthogExtensions__) || void 0 === Gs ? void 0 : Gs.initSessionRecording)) this._onScriptLoaded(ss);
              else {
                var us, ns;
                const ws = this._instance.sessionManager;
                null === (us = bG.__PosthogExtensions__) || void 0 === us || null === (ns = us.loadExternalDependency) || void 0 === ns || ns.call(us, this._instance, this._scriptName, (Gs => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === ws) return Gs ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), QZ.error("could not load recorder", Gs)) : void this._onScriptLoaded(ss);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var ss, ws;
            null === (ss = this._persistFlagsOnSessionListener) || void 0 === ss || ss.call(this), this._persistFlagsOnSessionListener = void 0, null === (ws = this._lazyLoadedSessionRecording) || void 0 === ws || ws.stop()
          }
          _discardRecording() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var ws, Gs;
            null === (ws = this._persistFlagsOnSessionListener) || void 0 === ws || ws.call(this), this._persistFlagsOnSessionListener = void 0, null === (Gs = this._lazyLoadedSessionRecording) || void 0 === Gs || Gs.discard({
              discardProducerEvents: ss
            })
          }
          _resetSampling() {
            var ss, ws;
            null === (ss = this._persistence) || void 0 === ss || ss.unregister("$session_is_sampled"), null === (ws = this._persistence) || void 0 === ws || ws.unregister("$replay_sample_rate")
          }
          _validateSampleRate(ss, ws) {
            if (IG(ss)) return null;
            const Gs = eG(ss) ? ss : parseFloat(ss);
            return "number" != typeof(us = Gs) || !Number.isFinite(us) || 0 > us || us > 1 ? (QZ.warn(`${ws} must be between 0 and 1. Ignoring invalid value:`, ss), null) : Gs;
            var us
          }
          _persistRemoteConfig(ss) {
            if (this._persistence) {
              var ws, Gs;
              const us = this._persistence,
                ns = () => {
                  var ws;
                  const Gs = !1 === ss.sessionRecording ? void 0 : ss.sessionRecording,
                    ns = this._validateSampleRate(null === (ws = this._config.session_recording) || void 0 === ws ? void 0 : ws.sampleRate, "session_recording.sampleRate"),
                    cs = this._validateSampleRate(null == Gs ? void 0 : Gs.sampleRate, "remote config sampleRate"),
                    Es = null != ns ? ns : cs;
                  IG(Es) && this._resetSampling();
                  const Ks = null == Gs ? void 0 : Gs.minimumDurationMilliseconds;
                  us.register({
                    [as]: gn(gn({
                      cache_timestamp: Date.now(),
                      enabled: !!Gs
                    }, Gs), {}, {
                      networkPayloadCapture: gn({
                        capturePerformance: ss.capturePerformance
                      }, null == Gs ? void 0 : Gs.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == Gs ? void 0 : Gs.recordCanvas,
                        fps: null == Gs ? void 0 : Gs.canvasFps,
                        quality: null == Gs ? void 0 : Gs.canvasQuality
                      },
                      sampleRate: Es,
                      minimumDurationMilliseconds: yG(Ks) ? null : Ks,
                      endpoint: null == Gs ? void 0 : Gs.endpoint,
                      triggerMatchType: null == Gs ? void 0 : Gs.triggerMatchType,
                      masking: null == Gs ? void 0 : Gs.masking,
                      urlTriggers: null == Gs ? void 0 : Gs.urlTriggers,
                      version: null == Gs ? void 0 : Gs.version,
                      triggerGroups: null == Gs ? void 0 : Gs.triggerGroups
                    })
                  })
                };
              ns(), null === (ws = this._persistFlagsOnSessionListener) || void 0 === ws || ws.call(this), this._persistFlagsOnSessionListener = null === (Gs = this._instance.sessionManager) || void 0 === Gs ? void 0 : Gs.onSessionId(ns)
            }
          }
          onRemoteConfig(ss) {
            const ws = ss.ok ? ss.config : void 0;
            return ws && "sessionRecording" in ws ? !1 === ws.sessionRecording ? (this._persistRemoteConfig(ws), void this._discardRecording()) : (this._persistRemoteConfig(ws), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [Hw]: !0
            }), QZ.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(ss) {
            let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var Gs;
            (null === (Gs = this._lazyLoadedSessionRecording) || void 0 === Gs ? void 0 : Gs.log) ? this._lazyLoadedSessionRecording.log(ss, ws): QZ.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var ss, ws;
            const Gs = null === (ss = this._instance) || void 0 === ss || null === (ss = ss.persistence) || void 0 === ss ? void 0 : ss.get_property(as);
            return (null == Gs || null === (ws = Gs.scriptConfig) || void 0 === ws ? void 0 : ws.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const ss = this._instance.get_property(as);
            if (!ss) return !1;
            let ws;
            try {
              ws = "object" == typeof ss ? ss : JSON.parse(ss)
            } catch (ss) {
              return QZ.warn("persisted remote config for session recording is invalid and will be ignored", ss), !1
            }
            return !IG(ws.cache_timestamp) && 36e5 >= Date.now() - ws.cache_timestamp
          }
          _onScriptLoaded(ss) {
            var ws, Gs, us;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (ws = bG.__PosthogExtensions__) || void 0 === ws ? void 0 : ws.initSessionRecording)) return QZ.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [Bw]: !0
              });
              var ns;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (ns = bG.__PosthogExtensions__) || void 0 === ns ? void 0 : ns.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", QZ.info("persisted remote config is stale, requesting fresh config before starting"), void new pj(this._instance).load()
              }
              this._recordingStatus = kZ, null === (Gs = (us = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === Gs || Gs.call(us, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(ss)
            } else this._recordingStatus = qZ
          }
          onRRwebEmit(ss) {
            var ws, Gs;
            null === (ws = this._lazyLoadedSessionRecording) || void 0 === ws || null === (Gs = ws.onRRwebEmit) || void 0 === Gs || Gs.call(ws, ss)
          }
          overrideLinkedFlag() {
            var ss, ws;
            this._lazyLoadedSessionRecording || null === (ws = this._persistence) || void 0 === ws || ws.register({
              $replay_override_linked_flag: !0
            }), null === (ss = this._lazyLoadedSessionRecording) || void 0 === ss || ss.overrideLinkedFlag()
          }
          overrideSampling() {
            var ss, ws;
            this._lazyLoadedSessionRecording || null === (ws = this._persistence) || void 0 === ws || ws.register({
              $replay_override_sampling: !0
            }), null === (ss = this._lazyLoadedSessionRecording) || void 0 === ss || ss.overrideSampling()
          }
          overrideTrigger(ss) {
            var ws, Gs;
            this._lazyLoadedSessionRecording || null === (Gs = this._persistence) || void 0 === Gs || Gs.register({
              ["url" === ss ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (ws = this._lazyLoadedSessionRecording) || void 0 === ws || ws.overrideTrigger(ss)
          }
          get sdkDebugProperties() {
            var ss;
            const ws = {};
            for (const us of MZ) {
              var Gs;
              const ss = null === (Gs = this._instance.sessionPersistence) || void 0 === Gs ? void 0 : Gs.get_property(us);
              yG(ss) || (ws[us] = ss)
            }
            return gn(gn({}, ws), (null === (ss = this._lazyLoadedSessionRecording) || void 0 === ss ? void 0 : ss.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(ss, ws) {
            var Gs;
            return !!(null === (Gs = this._lazyLoadedSessionRecording) || void 0 === Gs ? void 0 : Gs.tryAddCustomEvent(ss, ws))
          }
          flushBeforeIdentityReset() {
            var ss, ws;
            null === (ss = this._lazyLoadedSessionRecording) || void 0 === ss || null === (ws = ss.flushBeforeIdentityReset) || void 0 === ws || ws.call(ss)
          }
        }
      },
      SU = {
        autocapture: class extends nZ {
          constructor(ss) {
            super(new cZ(ss)), this.instance = ss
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
            this.isEnabled && (LE.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, LE.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            iw && iw.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(ss) {
            var ws;
            if (!iw || (null === (ws = iw.history[ss]) || void 0 === ws ? void 0 : ws.__posthog_wrapped__)) return;
            const Gs = this;
            jZ(iw.history, ss, (ws => function(us, ns, cs) {
              var Es;
              Gs._isUrlChanging(cs) && Gs._flushPendingPageview(), ws.call(this, us, ns, cs), Gs._capturePageview(ss, !Gs._isFlushingPageview && "popstate" !== (null == iw || null === (Es = iw.event) || void 0 === Es ? void 0 : Es.type))
            }))
          }
          _getCurrentLocation() {
            const ss = null == iw ? void 0 : iw.location;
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
            } : rG(ss) ? ss : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(ss) {
            const ws = this._getCaptureOptions(),
              Gs = this._lastLocation;
            return !(!Gs || !(ws.path && ss.pathname !== Gs.pathname || ws.search && ss.search !== Gs.search || this._shouldCaptureHashChanges(ws) && ss.hash !== Gs.hash))
          }
          _capturePageview(ss) {
            let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              ws || this._flushPendingPageview();
              const Gs = this._getCurrentLocation();
              if (!Gs) return;
              if (this._hasLocationChanged(Gs)) {
                const Gs = () => this._instance.capture(Nw, {
                  navigation_type: ss
                });
                ws ? (this._pendingPageview = Gs, Promise.resolve().then((() => this._flushPendingPageview()))) : Gs()
              }
              this._lastLocation = Gs
            } catch (ws) {
              LE.error(`Error capturing ${ss} pageview`, ws)
            }
          }
          _isUrlChanging(ss) {
            var ws, Gs;
            return !(IG(ss) || !iw) && (null === (ws = pK(String(ss))) || void 0 === ws ? void 0 : ws.href) !== (null === (Gs = iw.location) || void 0 === Gs ? void 0 : Gs.href)
          }
          _flushPendingPageview() {
            const ss = this._pendingPageview;
            if (ss) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                ss()
              } catch (ss) {
                LE.error("Error capturing deferred pageview", ss)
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
            sJ(iw, "popstate", ss), this._popstateListener = () => {
              iw && iw.removeEventListener("popstate", ss)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const ss = () => {
              this._capturePageview("hashchange")
            };
            sJ(iw, "hashchange", ss), this._hashchangeListener = () => {
              iw && iw.removeEventListener("hashchange", ss)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(ss) {
            var ws;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = ss, this._enabledServerSide = !!(null === (ws = this.instance.persistence) || void 0 === ws ? void 0 : ws.props[Ss]), this.rageclicks = new io(ss.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let ss = 5e3;
            return rG(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (ss = this._config.capture_heatmaps.flush_interval_milliseconds), ss
          }
          get isEnabled() {
            return IG(this._config.capture_heatmaps) ? IG(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              lZ.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var ss;
              clearInterval(null !== (ss = this._flushInterval) && void 0 !== ss ? ss : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(ss) {
            if (!ss.ok) return;
            const ws = ss.config;
            if (!("heatmaps" in ws)) return;
            const Gs = !!ws.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [Ss]: Gs
            }), this._enabledServerSide = Gs, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const ss = this._buffer;
            return this._buffer = void 0, ss
          }
          _onDeadClick(ss) {
            CZ(ss.originalEvent) && this._onClick(ss.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == GG ? void 0 : GG.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            iw && GG && (this._flushHandler = this._flush.bind(this), sJ(iw, fw, this._flushHandler), this._onClickHandler = ss => this._onClick(ss || (null == iw ? void 0 : iw.event)), sJ(GG, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = ss => this._onMouseMove(ss || (null == iw ? void 0 : iw.event)), sJ(GG, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new yK(this.instance, rK, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), sJ(GG, gs, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var ss;
            iw && GG && (this._flushHandler && iw.removeEventListener(fw, this._flushHandler), this._onClickHandler && GG.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && GG.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && GG.removeEventListener(gs, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (ss = this._deadClicksCapture) || void 0 === ss || ss.stop(), this._initialized = !1)
          }
          _getProperties(ss, ws) {
            const Gs = this.instance.scrollManager.scrollY(),
              us = this.instance.scrollManager.scrollX(),
              ns = this.instance.scrollManager.scrollElement(),
              cs = function(ss, ws, Gs) {
                let us = ss;
                for (; us && HJ(us) && !TJ(us, "body");) {
                  if (us === Gs) return !1;
                  let Ks;
                  try {
                    var ns, cs, Es;
                    Ks = null === (ns = null !== (cs = null === (Es = us.ownerDocument) || void 0 === Es ? void 0 : Es.defaultView) && void 0 !== cs ? cs : iw) || void 0 === ns ? void 0 : ns.getComputedStyle(us).position
                  } catch (ss) {
                    return !1
                  }
                  if (xG(ws, Ks)) return !0;
                  us = fJ(us)
                }
                return !1
              }(pJ(ss), ["fixed", "sticky"], ns);
            return {
              x: ss.clientX + (cs ? 0 : us),
              y: ss.clientY + (cs ? 0 : Gs),
              target_fixed: cs,
              type: ws
            }
          }
          _onClick(ss) {
            let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var Gs;
            if (BJ(ss.target) || !CZ(ss)) return;
            const us = this._getProperties(ss, ws);
            (null === (Gs = this.rageclicks) || void 0 === Gs ? void 0 : Gs.isRageClick(ss.clientX, ss.clientY, (new Date).getTime())) && EK(pJ(ss), this.instance.config.rageclick) && this._capture(gn(gn({}, us), {}, {
              type: "rageclick"
            })), this._capture(us)
          }
          _onMouseMove(ss) {
            !BJ(ss.target) && CZ(ss) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(ss, "mousemove"))
            }), 500))
          }
          _capture(ss) {
            if (!iw) return;
            const ws = this._config.disable_capture_url_hashes ? Pn(iw.location.href) : iw.location.href,
              Gs = this._config.custom_personal_data_properties,
              us = this._config.mask_personal_data_properties ? [...fK, ...Gs || []] : [],
              ns = YK(ws, us, XK);
            this._buffer = this._buffer || {}, this._buffer[ns] || (this._buffer[ns] = []), this._buffer[ns].push(ss)
          }
          _flush() {
            this._buffer && !DG(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: yK,
        webVitalsAutocapture: class {
          constructor(ss) {
            var ws;
            this._instance = ss, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", gn({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((ss, ws) => gn(gn({}, ss), {}, {
                [`$web_vitals_${ws.name}_event`]: gn({}, ws),
                [`$web_vitals_${ws.name}_value`]: ws.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = ss => {
              var ws;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, IG(null == ss ? void 0 : ss.name) || IG(null == ss ? void 0 : ss.value)) return void oZ.error("Invalid metric received", ss);
              const Gs = "string" == typeof ss.navigationURL ? ss.navigationURL : void 0,
                us = this._maskedURL(Gs);
              if (yG(us)) return;
              const ns = eG(ss.navigationId) || "string" == typeof ss.navigationId ? `navigation:${ss.navigationId}` : `url:${us}`;
              if (this._maxAllowedValue && ss.value >= this._maxAllowedValue) return void oZ.error("Ignoring metric with value >= " + this._maxAllowedValue, ss);
              this._buffer.navigationKey !== ns && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), yG(this._buffer.navigationKey) && (this._buffer.navigationKey = ns, this._buffer.url = us), this._buffer.firstMetricTimestamp = yG(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const cs = null === (ws = this._instance.sessionManager) || void 0 === ws ? void 0 : ws.checkAndGetSessionAndWindowId(!0),
                Es = gn(gn(gn({}, ss), Gs ? {
                  navigationURL: us
                } : {}), {}, {
                  $current_url: us,
                  timestamp: Date.now()
                });
              if (delete Es.entries, rG(ss.attribution) && this.attributionMetrics.indexOf(ss.name) > -1) {
                const ws = {};
                for (const Gs of xZ) {
                  const us = "url" === Gs && "string" == typeof ss.attribution[Gs] ? this._maskedURL(ss.attribution[Gs]) : ss.attribution[Gs];
                  yG(us) || (ws[Gs] = us)
                }
                Es.attribution = ws
              } else delete Es.attribution;
              yG(cs) || (Es.$session_id = cs.sessionId, Es.$window_id = cs.windowId), this._buffer.metrics.push(Es), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let ss, ws, Gs, us, ns = !1;
              const cs = bG.__PosthogExtensions__,
                Es = null == cs ? void 0 : cs.postHogWebVitalsCallbacksByFlavor,
                Ks = (null == Es ? void 0 : Es[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && yG(Es) ? null == cs ? void 0 : cs.postHogWebVitalsCallbacks : void 0);
              if (!yG(Ks)) {
                const cs = Ks.withoutAttribution,
                  Es = this.attributionMetrics;
                ns = !yG(cs), ss = Es.indexOf("LCP") > -1 ? Ks.onLCP : (null == cs ? void 0 : cs.onLCP) || Ks.onLCP, ws = Es.indexOf("CLS") > -1 ? Ks.onCLS : (null == cs ? void 0 : cs.onCLS) || Ks.onCLS, Gs = Es.indexOf("FCP") > -1 ? Ks.onFCP : (null == cs ? void 0 : cs.onFCP) || Ks.onFCP, us = Es.indexOf("INP") > -1 ? Ks.onINP : (null == cs ? void 0 : cs.onINP) || Ks.onINP
              }
              if (!(ss && ws && Gs && us)) return void oZ.error("web vitals callbacks not loaded - not starting");
              const bs = {
                  reportSoftNavs: this.useSoftNavs
                },
                os = ns && this.attributionMetrics.indexOf("INP") > -1 ? gn(gn({}, bs), {}, {
                  includeProcessedEventEntries: !1
                }) : bs;
              this.allowedMetrics.indexOf("LCP") > -1 && ss(this._addToBuffer.bind(this), bs), this.allowedMetrics.indexOf("CLS") > -1 && ws(this._addToBuffer.bind(this), bs), this.allowedMetrics.indexOf("FCP") > -1 && Gs(this._addToBuffer.bind(this), bs), this.allowedMetrics.indexOf("INP") > -1 && us(this._addToBuffer.bind(this), os), this._initialized = !0
            }, this._enabledServerSide = !!(null === (ws = this._instance.persistence) || void 0 === ws ? void 0 : ws.props[Vs]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var ss, ws;
            const Gs = rG(this._perfConfig) ? null === (ss = this._perfConfig) || void 0 === ss ? void 0 : ss.web_vitals_allowed_metrics : void 0;
            return IG(Gs) ? (null === (ws = this._instance.persistence) || void 0 === ws ? void 0 : ws.props.$web_vitals_allowed_metrics) || UZ : Gs
          }
          get flushToCaptureTimeoutMs() {
            return (rG(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const ss = rG(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return HG(ss) ? ss ? UZ : [] : mG(ss) ? ss : PZ
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const ss = rG(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != ss && ss
          }
          get _maxAllowedValue() {
            const ss = rG(this._perfConfig) && eG(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : ZZ;
            return ss > 0 && 6e4 >= ss ? ZZ : ss
          }
          get isEnabled() {
            const ss = null == uG ? void 0 : uG.protocol;
            if ("http:" !== ss && "https:" !== ss) return oZ.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const ws = rG(this._perfConfig) ? this._perfConfig.web_vitals : HG(this._perfConfig) ? this._perfConfig : void 0;
            return HG(ws) ? ws : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (oZ.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(ss) {
            if (!ss.ok) return;
            const ws = ss.config;
            if (!("capturePerformance" in ws)) return;
            const Gs = rG(ws.capturePerformance) && !!ws.capturePerformance.web_vitals,
              us = rG(ws.capturePerformance) ? ws.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [Vs]: Gs
            }), this._instance.persistence.register({
              [Ys]: us
            })), this._enabledServerSide = Gs, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(ss) {
            var ws;
            const Gs = bG.__PosthogExtensions__,
              us = this._callbackFlavor,
              ns = null == Gs ? void 0 : Gs.postHogWebVitalsCallbacksByFlavor;
            (null == ns ? void 0 : ns[us]) || "web-vitals" === us && yG(ns) && (null == Gs ? void 0 : Gs.postHogWebVitalsCallbacks) ? ss() : null == Gs || null === (ws = Gs.loadExternalDependency) || void 0 === ws || ws.call(Gs, this._instance, us, (ws => {
              ws ? oZ.error("failed to load script", ws) : ss()
            }))
          }
          _maskedURL(ss) {
            const ws = ss || (null == iw ? void 0 : iw.location.href);
            if (!ws) return void oZ.error("Could not determine current URL");
            const Gs = this._instance.config.disable_capture_url_hashes ? Pn(ws) : ws,
              us = this._instance.config.custom_personal_data_properties,
              ns = this._instance.config.mask_personal_data_properties ? [...fK, ...us || []] : [];
            return YK(Gs, ns, XK)
          }
        }
      },
      tU = {
        exceptionObserver: class {
          constructor(ss) {
            var ws;
            this._startCapturing = () => {
              var ss;
              if (!iw || !this.isEnabled || !(null === (ss = bG.__PosthogExtensions__) || void 0 === ss ? void 0 : ss.errorWrappingFunctions)) return;
              const ws = bG.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                Gs = bG.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                us = bG.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = ws(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = Gs(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = us(this.captureException.bind(this)))
              } catch (ss) {
                EZ.error("failed to start", ss), this._stopCapturing()
              }
            }, this._instance = ss, this._remoteEnabled = !!(null === (ws = this._instance.persistence) || void 0 === ws ? void 0 : ws.props[ts]), this._rateLimiter = new dG(gn(gn({}, function() {
              let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var ws, Gs, us, ns;
              return {
                refillRate: null !== (ws = null !== (Gs = ss.exceptionRateLimiterRefillRate) && void 0 !== Gs ? Gs : ss.__exceptionRateLimiterRefillRate) && void 0 !== ws ? ws : 1,
                bucketSize: null !== (us = null !== (ns = ss.exceptionRateLimiterBucketSize) && void 0 !== ns ? ns : ss.__exceptionRateLimiterBucketSize) && void 0 !== us ? us : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: EZ
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const ss = this._instance.config.capture_exceptions;
            let ws = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return rG(ss) ? ws = gn(gn({}, ws), ss) : (yG(ss) ? this._remoteEnabled : ss) && (ws = gn(gn({}, ws), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), ws
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (EZ.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(ss) {
            var ws, Gs, us;
            (null === (ws = bG.__PosthogExtensions__) || void 0 === ws ? void 0 : ws.errorWrappingFunctions) ? ss(): null === (Gs = bG.__PosthogExtensions__) || void 0 === Gs || null === (us = Gs.loadExternalDependency) || void 0 === us || us.call(Gs, this._instance, "exception-autocapture", (ws => {
              if (ws) return EZ.error("failed to load script", ws);
              ss()
            }))
          }
          _stopCapturing() {
            var ss, ws, Gs;
            null === (ss = this._unwrapOnError) || void 0 === ss || ss.call(this), this._unwrapOnError = void 0, null === (ws = this._unwrapUnhandledRejection) || void 0 === ws || ws.call(this), this._unwrapUnhandledRejection = void 0, null === (Gs = this._unwrapConsoleError) || void 0 === Gs || Gs.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(ss) {
            if (!ss.ok) return;
            const ws = ss.config;
            "autocaptureExceptions" in ws && (this._remoteEnabled = !!ws.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [ts]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(ss) {
            try {
              var ws, Gs, us;
              const ns = null !== (ws = null == ss || null === (Gs = ss.$exception_list) || void 0 === Gs || null === (Gs = Gs[0]) || void 0 === Gs ? void 0 : Gs.type) && void 0 !== ws ? ws : "Exception";
              if (this._rateLimiter.consumeRateLimit(ns)) return void EZ.info("Skipping exception capture because of client rate limiting.", {
                exception: ns
              });
              null === (us = this._instance.exceptions) || void 0 === us || us.sendExceptionEvent(ss)
            } catch (ss) {}
          }
        },
        exceptions: class {
          constructor(ss) {
            var ws, Gs;
            this._suppressionRules = [], this._errorPropertiesBuilder = new In([new sc, new bc, new Gc, new wc, new Kc, new Jc, new nc, new jc], function(ss) {
              for (var ws = arguments.length, Gs = new Array(ws > 1 ? ws - 1 : 0), us = 1; us < ws; us++) Gs[us - 1] = arguments[us];
              return function(ws) {
                let us = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const ns = [],
                  cs = ws.split("\n"),
                  Es = Math.min(cs.length, us + 1e3),
                  Ks = [];
                for (let Zs = us; Es > Zs; Zs++) {
                  const ws = cs[Zs];
                  if (ws.length > 1024) continue;
                  const us = vn.test(ws) ? ws.replace(vn, "$1") : ws;
                  if (!us.match(/\S*Error: /)) {
                    for (const ws of Gs) {
                      const Gs = ws(us, ss);
                      if (Gs) {
                        ns.push(Gs);
                        const ss = an(ns);
                        if (ss) {
                          for (let ws = Ks.length - 1; ws >= 0; ws--) {
                            const Gs = Ks[ws];
                            if (ss.start >= Gs.start + Gs.length) break;
                            Ks.pop()
                          }
                          Ks.push(ss)
                        }
                        break
                      }
                    }
                    if (An(ns, Ks) >= 50) break
                  }
                }
                const bs = [...Ks].sort(((ss, ws) => ws.start - ss.start)),
                  os = bs[bs.length - 1];
                if (os) {
                  const ss = Nn(ns, os);
                  ns.splice(os.start - ss, ss);
                  for (const ws of bs) ws.start -= ss
                }
                for (const ss of bs) fn(ns, ss);
                return Ks.some((ss => 0 === ss.start && ns.length === ss.length)) && function(ss) {
                    const ws = ss.map((ss => `${ss.function}|${ss.filename}|${ss.lineno}|${ss.colno}|${ss.module}`));
                    let Gs = 0;
                    for (let us = 1; ws.length > us; us++) dn(ws, us, Gs) && (Gs = us);
                    ss.push(...ss.splice(0, Gs))
                  }(ns),
                  function(ss) {
                    if (!ss.length) return [];
                    const ws = Array.from(ss);
                    return ws.reverse(), ws.slice(0, 50).map((ss => {
                      return gn(gn({}, ss), {}, {
                        filename: ss.filename || (Gs = ws, Gs[Gs.length - 1] || {}).filename,
                        function: ss.function || "?"
                      });
                      var Gs
                    }))
                  }(ns)
              }
            }("web:javascript", Wn, pn)), this._instance = ss, this._suppressionRules = null !== (ws = null === (Gs = this._instance.persistence) || void 0 === Gs ? void 0 : Gs.get_property("$error_tracking_suppression_rules")) && void 0 !== ws ? ws : [], this._exceptionStepsConfig = xc(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new qc(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = xc(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(ss) {
            var ws, Gs, us;
            if (!ss.ok) return;
            const ns = ss.config;
            if (!("errorTracking" in ns)) return;
            const cs = null !== (ws = null === (Gs = ns.errorTracking) || void 0 === Gs ? void 0 : Gs.suppressionRules) && void 0 !== ws ? ws : [],
              Es = null === (us = ns.errorTracking) || void 0 === us ? void 0 : us.captureExtensionExceptions;
            this._suppressionRules = cs, this._instance.persistence && this._instance.persistence.register({
              [Rs]: this._suppressionRules,
              [Ws]: Es
            })
          }
          get _captureExtensionExceptions() {
            var ss;
            const ws = !!this._instance.get_property(Ws),
              Gs = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (ss = null != Gs ? Gs : ws) && void 0 !== ss && ss
          }
          buildProperties(ss, ws) {
            return this._errorPropertiesBuilder.buildFromUnknown(ss, {
              syntheticException: null == ws ? void 0 : ws.syntheticException,
              mechanism: {
                handled: null == ws ? void 0 : ws.handled
              }
            })
          }
          addExceptionStep(ss, ws) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!FG(ss) || 0 === ss.trim().length) return void sU.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: Gs,
                droppedKeys: us
              } = function(ss) {
                if (!ss) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const ws = [];
                return {
                  sanitizedProperties: Object.keys(ss).reduce(((Gs, us) => Uc.has(us) ? (ws.push(us), Gs) : (Gs[us] = ss[us], Gs)), {}),
                  droppedKeys: ws
                }
              }(this._coerceExceptionStepProperties(ws));
              us.length > 0 && sU.warn("Ignoring reserved exception step fields", {
                droppedKeys: us
              }), this._exceptionStepsBuffer.add(gn({
                [oc]: ss,
                [Zc]: (new Date).toISOString()
              }, Gs))
            } catch (ss) {
              sU.error("Failed to add exception step. Ignoring breadcrumb.", ss)
            }
          }
          sendExceptionEvent(ss) {
            try {
              const ws = ss.$exception_list;
              if (this._isExceptionList(ws)) {
                if (this._matchesSuppressionRule(ws)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void sU.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(ws)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void sU.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(ws)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void sU.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(ws)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void sU.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const Gs = this._exceptionStepsConfig.enabled && IG(ss.$exception_steps) ? this._addBufferedExceptionSteps(ss) : ss,
                us = function() {
                  if ("u" > typeof process) {
                    var ss;
                    const ws = null === (ss = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === ss ? void 0 : ss.trim();
                    if (ws) return ws
                  }
                  const ws = globalThis._posthogReleaseId;
                  return "string" == typeof ws && ws.length > 0 ? ws : void 0
                }();
              us && (Gs.$release_id = us);
              try {
                const ss = this._instance.capture("$exception", Gs, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return ss && this._exceptionStepsBuffer.clear(), ss
              } catch (ss) {
                return iZ(ss) || sU.error("Failed to capture exception event. Dropping this exception.", ss), void this._exceptionStepsBuffer.clear()
              }
            } catch (ss) {
              return void(iZ(ss) || sU.error("Failed to process exception event. Ignoring this exception.", ss))
            }
          }
          _addBufferedExceptionSteps(ss) {
            try {
              const ws = this._exceptionStepsBuffer.getAttachable();
              return 0 === ws.length ? ss : gn(gn({}, ss), {}, {
                $exception_steps: ws
              })
            } catch (ns) {
              return sU.error("Failed to read buffered exception steps. Capturing exception without steps.", ns), ss
            }
          }
          _addDroppedExceptionStep(ss) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [oc]: ss,
              [Zc]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(ss) {
            return rG(ss) ? gn({}, ss) : {}
          }
          _getExceptionStepsConfig() {
            var ss, ws;
            return null !== (ss = null === (ws = this._instance.config.error_tracking) || void 0 === ws ? void 0 : ws.exception_steps) && void 0 !== ss ? ss : {}
          }
          _matchesSuppressionRule(ss) {
            if (0 === ss.length) return !1;
            try {
              const ws = ss.reduce(((ss, ws) => {
                let {
                  type: Gs,
                  value: us
                } = ws;
                return FG(Gs) && Gs.length > 0 && ss.$exception_types.push(Gs), FG(us) && us.length > 0 && ss.$exception_values.push(us), ss
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((ss => {
                const Gs = ss.values.map((ss => {
                  const Gs = Jo[ss.operator],
                    us = ws[ss.key];
                  if (!Gs || !us) return !1;
                  const ns = mG(ss.value) ? ss.value : [ss.value];
                  return ns.length > 0 && Gs(ns, us)
                }));
                return "OR" === ss.type ? Gs.some(Boolean) : Gs.every(Boolean)
              }))
            } catch (ss) {
              return sU.warn("Failed to evaluate suppression rules. Capturing the exception.", ss), !1
            }
          }
          _isExtensionException(ss) {
            const ws = ss.flatMap((ss => {
                var ws, Gs;
                return null !== (ws = null === (Gs = ss.stacktrace) || void 0 === Gs ? void 0 : Gs.frames) && void 0 !== ws ? ws : []
              })),
              Gs = ws.filter((ss => {
                let {
                  filename: ws
                } = ss;
                return !!ws && uU.some((ss => ws.startsWith(ss)))
              }));
            return 0 !== Gs.length && (!Gs.every((ss => {
              let {
                filename: ws
              } = ss;
              return !!ws && ws.startsWith(wU)
            })) || ss.some((ss => {
              let {
                type: ws,
                value: Gs
              } = ss;
              return "NoResponse" === ws || FG(Gs) && GU.some((ss => {
                let {
                  value: ws,
                  exact: us
                } = ss;
                return us ? Gs === ws : Gs.includes(ws)
              }))
            })) && !ws.some((ss => {
              let {
                in_app: ws,
                filename: Gs
              } = ss;
              return ws && !(null == Gs ? void 0 : Gs.startsWith(wU))
            })))
          }
          _isInjectedBrowserScriptException(ss) {
            return ss.some((ss => {
              let {
                value: ws
              } = ss;
              return FG(ws) && nU.some((ss => ws.includes(ss)))
            }))
          }
          _isPostHogException(ss) {
            if (ss.length > 0) {
              var ws, Gs, us, ns;
              const cs = null !== (ws = null === (Gs = ss[0].stacktrace) || void 0 === Gs ? void 0 : Gs.frames) && void 0 !== ws ? ws : [],
                Es = cs[cs.length - 1];
              return null !== (us = null == Es || null === (ns = Es.filename) || void 0 === ns ? void 0 : ns.includes("posthog.com/static")) && void 0 !== us && us
            }
            return !1
          }
          _isExceptionList(ss) {
            return !IG(ss) && mG(ss)
          }
        }
      },
      RU = gn({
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
            const ws = ss.config;
            if ("productTours" in ws) {
              var Gs, us;
              if (this._persistence && this._persistence.register({
                  [ps]: !!ws.productTours
                }), !gZ(this._instance)) return !this._productTourManager && IG(null === (Gs = this._persistence) || void 0 === Gs ? void 0 : Gs.props.ph_product_tours) || mZ.info("product tours disabled; stopping and clearing cached tours"), null === (us = this._productTourManager) || void 0 === us || us.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && gZ(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(ss) {
            var ws, Gs, us;
            (null === (ws = bG.__PosthogExtensions__) || void 0 === ws ? void 0 : ws.generateProductTours) ? ss(): null === (Gs = bG.__PosthogExtensions__) || void 0 === Gs || null === (us = Gs.loadExternalDependency) || void 0 === us || us.call(Gs, this._instance, "product-tours", (ws => {
              ws ? mZ.error("Could not load product tours script", ws) : ss()
            }))
          }
          _startProductTours() {
            var ss;
            !this._productTourManager && (null === (ss = bG.__PosthogExtensions__) || void 0 === ss ? void 0 : ss.generateProductTours) && (this._productTourManager = bG.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(ss) {
            let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (mG(this._cachedTours) && !ws) return void ss(this._cachedTours, {
              isLoaded: !0
            });
            const Gs = this._persistence;
            if (Gs) {
              const us = Gs.props[Pw];
              if (mG(us) && !ws) return this._cachedTours = us, void ss(us, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: ws => {
                if (!gZ(this._instance)) return void ss([], {
                  isLoaded: !0
                });
                const us = ws.statusCode;
                if (200 !== us || !ws.json) {
                  const Gs = `Product Tours API could not be loaded, status: ${us}`;
                  return 0 === us ? ws.error || mZ.warn(Gs) : mZ.error(Gs), void ss([], {
                    isLoaded: !1,
                    error: Gs
                  })
                }
                const ns = mG(ws.json.product_tours) ? ws.json.product_tours : [];
                this._cachedTours = ns, Gs && Gs.register({
                  [Pw]: ns
                }), ss(ns, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(ss) {
            IG(this._productTourManager) ? ss([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(ss)
          }
          showProductTour(ss) {
            var ws;
            null === (ws = this._productTourManager) || void 0 === ws || ws.showTourById(ss)
          }
          previewTour(ss) {
            this._productTourManager ? this._productTourManager.previewTour(ss) : this._loadScript((() => {
              var ws;
              this._startProductTours(), null === (ws = this._productTourManager) || void 0 === ws || ws.previewTour(ss)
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
            var ws;
            null === (ws = this._productTourManager) || void 0 === ws || ws.resetTour(ss)
          }
          resetAllTours() {
            var ss;
            null === (ss = this._productTourManager) || void 0 === ss || ss.resetAllTours()
          }
          cancelPendingTour(ss) {
            var ws;
            null === (ws = this._productTourManager) || void 0 === ws || ws.cancelPendingTour(ss)
          }
        }
      }, TU),
      WU = {
        siteApps: class {
          constructor(ss) {
            this._instance = ss, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(ss, ws) {
            if (!ws) return;
            const Gs = this.globalsForEvent(ws);
            this._bufferedInvocations.push(Gs), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var ss;
            return null === (ss = bG._POSTHOG_REMOTE_CONFIG) || void 0 === ss || null === (ss = ss[this._instance.config.token]) || void 0 === ss ? void 0 : ss.siteApps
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
            var ws, Gs, us, ns, cs, Es, Ks;
            if (!ss) throw new Error("Event payload is required");
            const bs = {},
              os = this._instance.get_property("$groups") || [],
              Zs = this._instance.get_property("$stored_group_properties") || {};
            for (const [xs, qs] of Object.entries(Zs)) bs[xs] = {
              id: os[xs],
              type: xs,
              properties: qs
            };
            const {
              $set_once: Us,
              $set: Ps
            } = ss;
            return {
              event: gn(gn({}, ec(ss, rZ)), {}, {
                properties: gn(gn(gn({}, ss.properties), Ps ? {
                  $set: gn(gn({}, null !== (ws = null === (Gs = ss.properties) || void 0 === Gs ? void 0 : Gs.$set) && void 0 !== ws ? ws : {}), Ps)
                } : {}), Us ? {
                  $set_once: gn(gn({}, null !== (us = null === (ns = ss.properties) || void 0 === ns ? void 0 : ns.$set_once) && void 0 !== us ? us : {}), Us)
                } : {}),
                elements_chain: null !== (cs = null === (Es = ss.properties) || void 0 === Es ? void 0 : Es.$elements_chain) && void 0 !== cs ? cs : "",
                distinct_id: null === (Ks = ss.properties) || void 0 === Ks ? void 0 : Ks.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: bs
            }
          }
          _prepareElementForSiteApp(ss) {
            var ws;
            const Gs = null === (ws = ss.tagName) || void 0 === ws ? void 0 : ws.toLowerCase();
            return "style" === Gs && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(ss) || (DZ.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === Gs && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(ss) || (DZ.error("prepare_external_dependency_script returned null"), null) : ss
          }
          _patchSiteAppElementInsertionMethods() {
            var ss, ws, Gs, us, ns, cs, Es, Ks;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const bs = null == GG ? void 0 : GG.defaultView,
              os = null == bs || null === (ss = bs.Node) || void 0 === ss ? void 0 : ss.prototype;
            if (!bs || !os) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const Zs = [],
              Us = this,
              Ps = new WeakSet,
              xs = (ss, ws, Gs) => {
                if (!(null == ss ? void 0 : ss[ws])) return;
                const us = ss[ws];
                ss[ws] = Gs(us), Zs.push((() => {
                  ss[ws] = us
                }))
              },
              qs = ss => {
                if (Ps.has(ss)) return ss;
                const ws = Us._prepareElementForSiteApp(ss);
                return ws && Ps.add(ws), ws
              },
              ks = ss => ss.map((ss => "string" == typeof ss ? ss : qs(ss))).filter((ss => !OG(ss)));
            return xs(os, "appendChild", (ss => function(ws) {
              const Gs = qs(ws);
              return Gs ? ss.call(this, Gs) : ws
            })), xs(os, "insertBefore", (ss => function(ws, Gs) {
              const us = qs(ws);
              return us ? ss.call(this, us, Gs) : ws
            })), xs(os, "replaceChild", (ss => function(ws, Gs) {
              const us = qs(ws);
              return us ? ss.call(this, us, Gs) : Gs
            })), [null === (ws = bs.Element) || void 0 === ws ? void 0 : ws.prototype, null === (Gs = bs.Document) || void 0 === Gs ? void 0 : Gs.prototype, null === (us = bs.DocumentFragment) || void 0 === us ? void 0 : us.prototype].forEach((ss => {
              xs(ss, "append", (ss => function() {
                for (var ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
                return ss.apply(this, ks(Gs))
              })), xs(ss, "prepend", (ss => function() {
                for (var ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
                return ss.apply(this, ks(Gs))
              }))
            })), [null === (ns = bs.Element) || void 0 === ns ? void 0 : ns.prototype, null === (cs = bs.CharacterData) || void 0 === cs ? void 0 : cs.prototype, null === (Es = bs.DocumentType) || void 0 === Es ? void 0 : Es.prototype].forEach((ss => {
              xs(ss, "before", (ss => function() {
                for (var ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
                return ss.apply(this, ks(Gs))
              })), xs(ss, "after", (ss => function() {
                for (var ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
                return ss.apply(this, ks(Gs))
              })), xs(ss, "replaceWith", (ss => function() {
                for (var ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
                const ns = ks(Gs);
                return Gs.length && !ns.length ? void 0 : ss.apply(this, ns)
              }))
            })), xs(null === (Ks = bs.Element) || void 0 === Ks ? void 0 : Ks.prototype, "insertAdjacentElement", (ss => function(ws, Gs) {
              const us = qs(Gs);
              return us ? ss.call(this, ws, us) : null
            })), this._restoreSiteAppElementPatches = () => {
              Zs.forEach((ss => ss())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let ss = !1;
            return () => {
              var ws;
              ss || (ss = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (ws = this._restoreSiteAppElementPatches) || void 0 === ws || ws.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(ss) {
            let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const Gs = this._patchSiteAppElementInsertionMethods();
            try {
              const us = ss(Gs);
              return ws && Gs(), us
            } catch (ss) {
              throw Gs(), ss
            }
          }
          setupSiteApp(ss) {
            const ws = this.apps[ss.id],
              Gs = () => {
                var Gs;
                !ws.errored && this._bufferedInvocations.length && (DZ.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${ss.id}`), this._bufferedInvocations.forEach((ss => this._runWithPreparedSiteAppElements((() => {
                  var Gs;
                  return null === (Gs = ws.processEvent) || void 0 === Gs ? void 0 : Gs.call(ws, ss)
                })))), ws.processedBuffer = !0), Object.values(this.apps).every((ss => ss.processedBuffer || ss.errored)) && (null === (Gs = this._stopBuffering) || void 0 === Gs || Gs.call(this))
              };
            let us = !1;
            const ns = ns => {
              ws.errored = !ns, ws.loaded = !0, DZ.info(`Site app with id ${ss.id} ${ns?"loaded":"errored"}`), us && Gs()
            };
            try {
              const {
                processEvent: Gs
              } = this._runWithPreparedSiteAppElements((ws => ss.init({
                posthog: this._instance,
                callback(ss) {
                  ws(), ns(ss)
                }
              })), !1);
              Gs && (ws.processEvent = Gs), us = !0
            } catch (ws) {
              DZ.error(yZ + ss.id, ws), ns(!1)
            }
            if (us && ws.loaded) try {
              Gs()
            } catch (Gs) {
              DZ.error(`Error while processing buffered events PostHog app with config id ${ss.id}`, Gs), ws.errored = !0
            }
          }
          _setupSiteApps() {
            const ss = this.siteAppLoaders || [];
            for (const ws of ss) this.apps[ws.id] = {
              id: ws.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const ws of ss) this.setupSiteApp(ws)
          }
          _onCapturedEvent(ss) {
            if (0 === Object.keys(this.apps).length) return;
            const ws = this.globalsForEvent(ss);
            for (const Gs of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var ss;
                return null === (ss = Gs.processEvent) || void 0 === ss ? void 0 : ss.call(Gs, ws)
              }))
            } catch (ws) {
              DZ.error(`Error while processing event ${ss.event} for site app ${Gs.id}`, ws)
            }
          }
          onRemoteConfig(ss) {
            var ws, Gs, us;
            if (null === (ws = this.siteAppLoaders) || void 0 === ws ? void 0 : ws.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (ss => this._onCapturedEvent(ss)))) : void DZ.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (Gs = this._stopBuffering) || void 0 === Gs || Gs.call(this), !ss.ok) return;
            const ns = ss.config;
            if (null === (us = ns.siteApps) || void 0 === us ? void 0 : us.length)
              if (this.isEnabled)
                for (const {
                    id: Ks,
                    url: bs
                  }
                  of ns.siteApps) {
                  var cs, Es;
                  bG[`__$$ph_site_app_${Ks}`] = this._instance, null === (cs = bG.__PosthogExtensions__) || void 0 === cs || null === (Es = cs.loadSiteApp) || void 0 === Es || Es.call(cs, this._instance, bs, (ss => {
                    if (ss) return DZ.error(yZ + Ks, ss)
                  }))
                } else DZ.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      VU = {
        tracingHeaders: class {
          constructor(ss) {
            this._instance = ss, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const ss = this._syncHostnamesForPatch();
              var ws, Gs;
              ss ? (yG(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (ws = bG.__PosthogExtensions__) || void 0 === ws || null === (ws = ws.tracingHeadersPatchFns) || void 0 === ws ? void 0 : ws._patchXHR(ss, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), yG(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (Gs = bG.__PosthogExtensions__) || void 0 === Gs || null === (Gs = Gs.tracingHeadersPatchFns) || void 0 === Gs ? void 0 : Gs._patchFetch(ss, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(ss) {
            var ws, Gs, us;
            (null === (ws = bG.__PosthogExtensions__) || void 0 === ws ? void 0 : ws.tracingHeadersPatchFns) ? ss(): null === (Gs = bG.__PosthogExtensions__) || void 0 === Gs || null === (us = Gs.loadExternalDependency) || void 0 === us || us.call(Gs, this._instance, "tracing-headers", (ws => {
              if (ws) return bZ.error("failed to load script", ws);
              ss()
            }))
          }
          _getConfiguredHostnames() {
            var ss, ws;
            return null !== (ss = null !== (ws = this._instance.config.tracing_headers) && void 0 !== ws ? ws : this._instance.config.addTracingHeaders) && void 0 !== ss ? ss : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const ss = this._getConfiguredHostnames();
            return mG(ss) ? (mG(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...ss) : this._hostnamesForPatch = [...ss], ss.length > 0 ? this._hostnamesForPatch : void 0) : (mG(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = ss || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var ss, ws;
            null === (ss = this._restoreXHRPatch) || void 0 === ss || ss.call(this), null === (ws = this._restoreFetchPatch) || void 0 === ws || ws.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      LU = gn({
        surveys: class extends IZ {
          constructor(ss) {
            var ws;
            super(new SZ(ss), (ws = ss, {
              get projectToken() {
                return ws.config.token
              },
              kv: new hZ(ws)
            })), this._instance = ss
          }
          _sendSurveysRequest(ss, ws) {
            const Gs = ws.query ? zb(ss, ws.query) : ss;
            return new Promise((ss => {
              var us;
              this._instance._send_request({
                method: ws.method,
                url: this._instance.requestRouter.endpointFor(null !== (us = ws.target) && void 0 !== us ? us : "api", Gs),
                data: ws.body,
                headers: ws.headers,
                timeout: ws.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: ws.transport,
                compression: ws.compression,
                timestampMode: ws.sentAt,
                callback: ss
              })
            }))
          }
        }
      }, TU),
      pU = {
        toolbar: class {
          constructor(ss) {
            this.instance = ss
          }
          _setToolbarState(ss) {
            bG.ph_toolbar_state = ss
          }
          _getToolbarState() {
            var ss;
            return null !== (ss = bG.ph_toolbar_state) && void 0 !== ss ? ss : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var us, ns;
            if (wJ(this.instance.config)) return !1;
            if (!iw || !GG) return !1;
            ss = null !== (us = ss) && void 0 !== us ? us : iw.location, Gs = null !== (ns = Gs) && void 0 !== ns ? ns : iw.history;
            try {
              if (!ws) {
                try {
                  iw.localStorage.setItem("test", "test"), iw.localStorage.removeItem("test")
                } catch (ss) {
                  return !1
                }
                ws = null == iw ? void 0 : iw.localStorage
              }
              const us = tZ || aK(ss.hash, "__posthog") || aK(ss.hash, "state");
              let ns;
              const cs = us ? xn((() => JSON.parse(atob(decodeURIComponent(us))))) || xn((() => JSON.parse(decodeURIComponent(us)))) : null;
              return cs && "ph_authorize" === cs.action ? (ns = cs, ns.source = "url", ns && Object.keys(ns).length > 0 && (cs.desiredHash ? ss.hash = cs.desiredHash : Gs ? Gs.replaceState(Gs.state, "", ss.pathname + ss.search) : ss.hash = "")) : (ns = JSON.parse(ws.getItem(RZ) || "{}"), ns.source = "localstorage", delete ns.userIntent), !(!ns.token || this.instance.config.token !== ns.token || (this.loadToolbar(ns), 0))
            } catch (ss) {
              return !1
            }
          }
          _callLoadToolbar(ss) {
            const ws = bG.ph_load_toolbar || bG.ph_load_editor;
            !IG(ws) && gG(ws) ? ws(ss, this.instance) : WZ.warn("No toolbar load function found")
          }
          loadToolbar(ss) {
            const ws = !!(null == GG ? void 0 : GG.getElementById("__POSTHOG_TOOLBAR__"));
            if (!iw || ws) return !1;
            const Gs = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              us = gn(gn({
                token: this.instance.config.token
              }, ss), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, Gs ? {
                instrument: !1
              } : {});
            if (iw.localStorage.setItem(RZ, JSON.stringify(gn(gn({}, us), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(us);
            else if (0 === this._getToolbarState()) {
              var ns, cs;
              this._setToolbarState(1), null === (ns = bG.__PosthogExtensions__) || void 0 === ns || null === (cs = ns.loadExternalDependency) || void 0 === cs || cs.call(ns, this.instance, "toolbar", (ss => {
                if (ss) return WZ.error("[Toolbar] Failed to load", ss), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(us)
              })), sJ(iw, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(us)
              }))
            }
            return !0
          }
          _loadEditor(ss) {
            return this.loadToolbar(ss)
          }
          maybeLoadEditor() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(ss, ws, Gs)
          }
        }
      },
      vU = gn({
        experiments: class ss {
          get _config() {
            return this._instance.config
          }
          constructor(ws) {
            var Gs = this;
            this._instance = ws, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let ws = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              Gs.getWebExperiments((ws => {
                ss._logInfo("retrieved web experiments from the server"), Gs._flagToExperiments = new Map, ws.forEach((ws => {
                  if (ws.feature_flag_key) {
                    var us;
                    Gs._flagToExperiments && (ss._logInfo("setting flag key ", ws.feature_flag_key, " to web experiment ", ws), null === (us = Gs._flagToExperiments) || void 0 === us || us.set(ws.feature_flag_key, ws));
                    const ns = Gs._instance.getFeatureFlag(ws.feature_flag_key);
                    FG(ns) && ws.variants[ns] && Gs._applyTransforms(ws.name, ns, ws.variants[ns].transforms)
                  } else if (ws.variants)
                    for (const ns in ws.variants) {
                      const us = ws.variants[ns];
                      ss._matchesTestVariant(us, Gs._instance) && Gs._applyTransforms(ws.name, ns, us.transforms)
                    }
                }))
              }), ws)
            }, this._instance.onFeatureFlags((ss => {
              this.onFeatureFlags(ss)
            }))
          }
          initialize() {}
          onFeatureFlags(ws) {
            if (this._is_bot()) ss._logInfo(cU);
            else if (!this._config.disable_web_experiments) {
              if (IG(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              ss._logInfo("applying feature flags", ws), ws.forEach((ss => {
                var ws;
                if (this._flagToExperiments && (null === (ws = this._flagToExperiments) || void 0 === ws ? void 0 : ws.has(ss))) {
                  var Gs;
                  const ws = this._instance.getFeatureFlag(ss),
                    us = null === (Gs = this._flagToExperiments) || void 0 === Gs ? void 0 : Gs.get(ss);
                  ws && (null == us ? void 0 : us.variants[ws]) && this._applyTransforms(us.name, ws, us.variants[ws].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const ws = ss.getWindowLocation();
            if (null == ws ? void 0 : ws.search) {
              const Gs = vK(null == ws ? void 0 : ws.search, "__experiment_id"),
                us = vK(null == ws ? void 0 : ws.search, "__experiment_variant");
              Gs && us && (ss._logInfo(`previewing web experiments ${Gs} && ${us}`), this.getWebExperiments((ss => {
                this._showPreviewWebExperiment(parseInt(Gs), us, ss)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(ss, ws, Gs) {
            if (this._config.disable_web_experiments && !Gs) return ss([]);
            const us = this._instance.get_property("$web_experiments");
            if (us && !ws) return ss(us);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: ws => ss(200 === ws.statusCode && ws.json && ws.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(ws, Gs, us) {
            const ns = us.filter((ss => ss.id === ws));
            ns && ns.length > 0 && (ss._logInfo(`Previewing web experiment [${ns[0].name}] with variant [${Gs}]`), this._applyTransforms(ns[0].name, Gs, ns[0].variants[Gs].transforms))
          }
          static _matchesTestVariant(ws, Gs) {
            return !IG(ws.conditions) && ss._matchUrlConditions(ws, Gs) && ss._matchUTMConditions(ws)
          }
          static _matchUrlConditions(ws, Gs) {
            var us;
            if (IG(ws.conditions) || IG(null === (us = ws.conditions) || void 0 === us ? void 0 : us.url)) return !0;
            const ns = ss.getWindowLocation();
            if (ns) {
              var cs, Es, Ks;
              const ss = eJ(Gs, ns.href);
              return !(null === (cs = ws.conditions) || void 0 === cs ? void 0 : cs.url) || EU[null !== (Es = null === (Ks = ws.conditions) || void 0 === Ks ? void 0 : Ks.urlMatchType) && void 0 !== Es ? Es : "icontains"](ws.conditions.url, ss)
            }
            return !1
          }
          static getWindowLocation() {
            return null == iw ? void 0 : iw.location
          }
          static _matchUTMConditions(ss) {
            var ws;
            if (IG(ss.conditions) || IG(null === (ws = ss.conditions) || void 0 === ws ? void 0 : ws.utm)) return !0;
            const Gs = dK();
            if (Gs.utm_source) {
              var us, ns, cs, Es, Ks, bs, os, Zs;
              const ws = !(null === (us = ss.conditions) || void 0 === us || null === (us = us.utm) || void 0 === us ? void 0 : us.utm_campaign) || (null === (ns = ss.conditions) || void 0 === ns || null === (ns = ns.utm) || void 0 === ns ? void 0 : ns.utm_campaign) == Gs.utm_campaign,
                Us = !(null === (cs = ss.conditions) || void 0 === cs || null === (cs = cs.utm) || void 0 === cs ? void 0 : cs.utm_source) || (null === (Es = ss.conditions) || void 0 === Es || null === (Es = Es.utm) || void 0 === Es ? void 0 : Es.utm_source) == Gs.utm_source,
                Ps = !(null === (Ks = ss.conditions) || void 0 === Ks || null === (Ks = Ks.utm) || void 0 === Ks ? void 0 : Ks.utm_medium) || (null === (bs = ss.conditions) || void 0 === bs || null === (bs = bs.utm) || void 0 === bs ? void 0 : bs.utm_medium) == Gs.utm_medium,
                xs = !(null === (os = ss.conditions) || void 0 === os || null === (os = os.utm) || void 0 === os ? void 0 : os.utm_term) || (null === (Zs = ss.conditions) || void 0 === Zs || null === (Zs = Zs.utm) || void 0 === Zs ? void 0 : Zs.utm_term) == Gs.utm_term;
              return ws && Ps && xs && Us
            }
            return !1
          }
          static _logInfo(ss) {
            for (var ws = arguments.length, Gs = new Array(ws > 1 ? ws - 1 : 0), us = 1; us < ws; us++) Gs[us - 1] = arguments[us];
            LE.info(`[WebExperiments] ${ss}`, Gs)
          }
          _applyTransforms(ws, Gs, us) {
            this._is_bot() ? ss._logInfo(cU) : "control" !== Gs ? us.forEach((us => {
              if (us.selector) {
                var ns;
                ss._logInfo(`applying transform of variant ${Gs} for experiment ${ws} `, us);
                const cs = null === (ns = document) || void 0 === ns ? void 0 : ns.querySelectorAll(us.selector);
                null == cs || cs.forEach((ss => {
                  const ws = ss;
                  us.html && (ws.innerHTML = us.html), us.css && ws.setAttribute("style", us.css)
                }))
              }
            })) : ss._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return wG && this._instance ? wo(wG, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, TU),
      YU = {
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
            const ws = ss.config.conversations;
            IG(ws) || (HG(ws) ? this._isConversationsEnabled = ws : (this._isConversationsEnabled = ws.enabled, this._remoteConfig = ws), this.loadIfEnabled())
          }
          reset() {
            var ss;
            null === (ss = this._conversationsManager) || void 0 === ss || ss.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (wJ(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const ss = null == bG ? void 0 : bG.__PosthogExtensions__;
            if (ss && !yG(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const ws = ss.initConversations;
                  if (ws) return this._completeInitialization(ws), void(this._isInitializing = !1);
                  const Gs = ss.loadExternalDependency;
                  if (!Gs) return void this._handleLoadError(pw);
                  Gs(this._instance, "conversations", (ws => {
                    ws || !ss.initConversations ? this._handleLoadError("Could not load conversations script", ws) : this._completeInitialization(ss.initConversations), this._isInitializing = !1
                  }))
                } catch (ss) {
                  this._handleLoadError("Error initializing conversations", ss), this._isInitializing = !1
                }
              } else JU.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(ss) {
            if (this._remoteConfig) try {
              this._conversationsManager = ss(this._remoteConfig, this._instance), this._loadFailed = !1, JU.info("Conversations loaded successfully")
            } catch (ss) {
              this._handleLoadError("Error completing conversations initialization", ss)
            } else JU.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(ss, ws) {
            JU.error(ss, ws), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : JU.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !OG(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : wJ(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : yG(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? IG(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == bG ? void 0 : bG.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var ss, ws;
            return null !== (ss = null === (ws = this._conversationsManager) || void 0 === ws ? void 0 : ws.isVisible()) && void 0 !== ss && ss
          }
          sendMessage(ss, ws, Gs) {
            var us = this;
            return aG((function*() {
              return us._conversationsManager ? us._conversationsManager.sendMessage(ss, ws, Gs) : (JU.warn(KU), null)
            }))()
          }
          getMessages(ss, ws) {
            var Gs = this;
            return aG((function*() {
              return Gs._conversationsManager ? Gs._conversationsManager.getMessages(ss, ws) : (JU.warn(KU), null)
            }))()
          }
          markAsRead(ss) {
            var ws = this;
            return aG((function*() {
              return ws._conversationsManager ? ws._conversationsManager.markAsRead(ss) : (JU.warn(KU), null)
            }))()
          }
          getTickets(ss) {
            var ws = this;
            return aG((function*() {
              return ws._conversationsManager ? ws._conversationsManager.getTickets(ss) : (JU.warn(KU), null)
            }))()
          }
          requestRestoreLink(ss) {
            var ws = this;
            return aG((function*() {
              return ws._conversationsManager ? ws._conversationsManager.requestRestoreLink(ss) : (JU.warn(KU), null)
            }))()
          }
          restoreFromToken(ss) {
            var ws = this;
            return aG((function*() {
              return ws._conversationsManager ? ws._conversationsManager.restoreFromToken(ss) : (JU.warn(KU), null)
            }))()
          }
          restoreFromUrlToken() {
            var ss = this;
            return aG((function*() {
              return ss._conversationsManager ? ss._conversationsManager.restoreFromUrlToken() : (JU.warn(KU), null)
            }))()
          }
          getCurrentTicketId() {
            var ss, ws;
            return null !== (ss = null === (ws = this._conversationsManager) || void 0 === ws ? void 0 : ws.getCurrentTicketId()) && void 0 !== ss ? ss : null
          }
          getWidgetSessionId() {
            var ss, ws;
            return null !== (ss = null === (ws = this._conversationsManager) || void 0 === ws ? void 0 : ws.getWidgetSessionId()) && void 0 !== ss ? ss : null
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
      aU = {
        logs: class extends qU {
          constructor(ss) {
            super({
              get() {
                var ws;
                return null == ss || null === (ws = ss.config) || void 0 === ws ? void 0 : ws.logs
              },
              captureHintKey: vs,
              get remoteConfigWillArrive() {
                var ws, Gs;
                return !(null === (ws = ss._shouldDisableFlags) || void 0 === ws ? void 0 : ws.call(ss)) || !!(null === (Gs = bG._POSTHOG_REMOTE_CONFIG) || void 0 === Gs || null === (Gs = Gs[ss.config.token]) || void 0 === Gs ? void 0 : Gs.config)
              }
            }, (() => function(ss) {
              var ws;
              const Gs = {};
              if (Gs.distinctId = ss.get_distinct_id(), ss.sessionManager) {
                const {
                  sessionId: ws,
                  windowId: us,
                  sessionStartTimestamp: ns,
                  lastActivityTimestamp: cs
                } = ss.sessionManager.checkAndGetSessionAndWindowId(!0);
                Gs.sessionId = ws, Gs.windowId = us, IG(ns) || (Gs.sessionStartTimestamp = ns), IG(cs) || (Gs.lastActivityTimestamp = cs)
              }
              if ((null == bG || null === (ws = bG.location) || void 0 === ws ? void 0 : ws.href) && (Gs.currentUrl = ss.config.disable_capture_url_hashes ? Pn(bG.location.href) : bG.location.href), ss.featureFlags) {
                const ws = ss.featureFlags.getFlags();
                ws && ws.length > 0 && (Gs.activeFeatureFlags = ws)
              }
              return Gs
            }(ss))), this._instance = ss, this.name = Do, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const ss = pE("[logs]"),
              ws = null == bG ? void 0 : bG.__PosthogExtensions__;
            if (!ws) return void ss.error("PostHog Extensions not found.");
            const Gs = ws.loadExternalDependency;
            if (Gs) return ss => {
              Gs(this._instance, "logs", (Gs => {
                const us = ws.logs;
                ss(Gs, (null == us ? void 0 : us.initializeLogs) ? {
                  initialize: ss => us.initializeLogs(ss),
                  replay(ss, ws) {
                    var Gs;
                    return null === (Gs = us.replayConsoleBuffer) || void 0 === Gs ? void 0 : Gs.call(us, ss, ws)
                  }
                } : void 0)
              }))
            };
            ss.error(pw)
          }
        }
      },
      fU = {
        metrics: class {
          constructor(ss) {
            this._instance = ss, this._logger = pE("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var ss;
            if (this._disposed) return;
            const ws = !!(null === (ss = this._instance.config.metrics) || void 0 === ss ? void 0 : ss.network);
            ws && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (ss => {
              let ws = !0;
              const Gs = () => ws ? (ss => {
                  var ws;
                  const Gs = null === (ws = ss.config.metrics) || void 0 === ws ? void 0 : ws.network;
                  return !0 === Gs ? {} : Gs || void 0
                })(ss) : void 0,
                us = rU(ss, Gs),
                ns = DU(ss, Gs);
              return () => {
                ws = !1, us(), ns()
              }
            })(this._instance) : !ws && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var ss;
            const ws = null === (ss = this._instance) || void 0 === ss || null === (ss = ss.config) || void 0 === ss ? void 0 : ss.metrics;
            var Gs;
            return this._core && this._resolvedFrom === ws || (null === (Gs = this._core) || void 0 === Gs || Gs.reset(), this._resolvedFrom = ws, this._core = new WE(this._createHost(), function(ss) {
              var ws, Gs, us, ns, cs;
              const Es = null == ss ? void 0 : ss.resourceAttributes;
              return {
                serviceName: null !== (ws = null == Es ? void 0 : Es["service.name"]) && void 0 !== ws ? ws : null == ss ? void 0 : ss.serviceName,
                serviceVersion: null !== (Gs = null == Es ? void 0 : Es["service.version"]) && void 0 !== Gs ? Gs : null == ss ? void 0 : ss.serviceVersion,
                environment: null !== (us = null == Es ? void 0 : Es["deployment.environment"]) && void 0 !== us ? us : null == ss ? void 0 : ss.environment,
                resourceAttributes: Es,
                beforeSend: null == ss ? void 0 : ss.beforeSend,
                flushIntervalMs: null !== (ns = null == ss ? void 0 : ss.flushIntervalMs) && void 0 !== ns ? ns : 1e4,
                maxSeriesPerFlush: null !== (cs = null == ss ? void 0 : ss.maxSeriesPerFlush) && void 0 !== cs ? cs : 1e3
              }
            }(ws), this._logger)), this._core
          }
          count(ss) {
            let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              Gs = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(ss, ws, Gs)
          }
          gauge(ss, ws, Gs) {
            this._getCore().gauge(ss, ws, Gs)
          }
          histogram(ss, ws, Gs) {
            this._getCore().histogram(ss, ws, Gs)
          }
          flush(ss) {
            if (!this._core) return Promise.resolve();
            if (ss) {
              const ws = this._core.drainWindow();
              return ws && this._sendMetricsBatch(ws, ss), Promise.resolve()
            }
            return this._core.flush().catch((ss => this._logger.error("PostHog metrics flush failed:", ss)))
          }
          reset() {
            var ss;
            null === (ss = this._core) || void 0 === ss || ss.reset()
          }
          dispose() {
            var ss, ws;
            this._disposed = !0, null === (ss = this._stopNetworkMetrics) || void 0 === ss || ss.call(this), this._stopNetworkMetrics = void 0, null === (ws = this._core) || void 0 === ws || ws.reset()
          }
          _createHost() {
            const ss = this._instance,
              ws = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !ss.is_capturing()
              },
              _sendMetricsBatch: ss => ws._sendMetricsBatch(ss),
              getLibraryId: () => cs.LIB_NAME,
              getLibraryVersion: () => cs.LIB_VERSION
            }
          }
          _sendMetricsBatch(ss, ws) {
            return new Promise((Gs => {
              let us = !1;
              const ns = ss => {
                  us || (us = !0, clearTimeout(cs), Gs(ss))
                },
                cs = setTimeout((() => ns({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(gn(gn({
                method: "POST",
                url: this._metricsUrl(),
                data: ss,
                compression: "best-available",
                batchKey: "metrics"
              }, ws && {
                transport: ws
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(ss) {
                  const ws = ss.statusCode;
                  if (ws >= 200 && 300 > ws) ns({
                    kind: "ok"
                  });
                  else if (413 === ws) ns({
                    kind: "too-large"
                  });
                  else if (0 !== ws && 408 !== ws && 429 !== ws && 500 > ws) ns({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${ws}`)
                  });
                  else {
                    var Gs;
                    ns({
                      kind: "retry-later",
                      error: null !== (Gs = ss.error) && void 0 !== Gs ? Gs : new Error(`metrics request failed with status ${ws}`)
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
      NU = {
        webMCP: class {
          constructor(ss) {
            this._instance = ss, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const ss = null == GG ? void 0 : GG.modelContext;
            if (!ss || !gG(ss.registerTool)) return;
            const ws = yU.get(ss);
            if (ws) return ws.instances.add(this._instance), void(this._isPatched = !0);
            const Gs = {
                instances: new Set([this._instance])
              },
              us = ss.registerTool,
              ns = this;
            jZ(ss, "registerTool", (ss => {
              const ws = ss;
              return function(ss) {
                let us = ss;
                for (var cs = arguments.length, Es = new Array(cs > 1 ? cs - 1 : 0), Ks = 1; Ks < cs; Ks++) Es[Ks - 1] = arguments[Ks];
                try {
                  us = ns._wrapTool(ss, Gs)
                } catch (Gs) {
                  return ws.call(this, ss, ...Es)
                }
                return ws.call(this, us, ...Es)
              }
            })), ss.registerTool !== us && (yU.set(ss, Gs), this._isPatched = !0)
          }
          _wrapTool(ss, ws) {
            if (!ss || !gG(ss.execute)) return ss;
            const Gs = ss.execute,
              us = this,
              {
                tool: ns,
                injected: cs
              } = function(ss, ws) {
                const Gs = {
                    intent: !1,
                    model: !1
                  },
                  us = ss.inputSchema;
                if (! function(ss) {
                    return !!yG(ss) || rG(ss) && Object.keys(ss).every((ss => FU.has(ss) || ss.startsWith("x-"))) && !0 !== ss.additionalProperties && !rG(ss.additionalProperties) && (!ss.type || "object" === ss.type) && (!ss.properties || rG(ss.properties)) && (!ss.required || mG(ss.required))
                  }(us)) return {
                  tool: eU(ss),
                  injected: Gs
                };
                const ns = (null == us ? void 0 : us.properties) || {},
                  cs = ss => IU(ns, ss) || mG(null == us ? void 0 : us.required) && us.required.includes(ss);
                if (Gs.intent = ws.intent && !cs("context"), Gs.model = ws.model && !cs("llm_model"), !Gs.intent && !Gs.model) return {
                  tool: eU(ss),
                  injected: Gs
                };
                const Es = gn({}, ns),
                  Ks = mG(null == us ? void 0 : us.required) ? [...us.required] : [];
                return Gs.intent && (Es.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, Ks.includes("context") || Ks.push("context")), Gs.model && (Es.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, Ks.includes("llm_model") || Ks.push("llm_model")), {
                  tool: eU(ss, gn(gn({}, us), {}, {
                    type: (null == us ? void 0 : us.type) || "object",
                    properties: Es,
                    required: Ks
                  })),
                  injected: Gs
                }
              }(ss, function(ss) {
                const ws = {
                  intent: !1,
                  model: !1
                };
                for (const Gs of ss.instances) {
                  const ss = OU(Gs.config.capture_webmcp);
                  ws.intent || (ws.intent = !0 === (null == ss ? void 0 : ss.intent)), ws.model || (ws.model = !0 === (null == ss ? void 0 : ss.model))
                }
                return ws
              }(ws));
            return Object.defineProperty(ns, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var Es = arguments.length, Ks = new Array(Es), bs = 0; bs < Es; bs++) Ks[bs] = arguments[bs];
                const os = new Date,
                  Zs = function(ss, ws) {
                    if (!rG(ss)) return {};
                    try {
                      const Gs = ws.intent ? BU(ss.context, 2048, !0) : void 0,
                        us = ws.model ? BU(ss.llm_model, 256) : void 0;
                      return gn(gn({}, Gs && "{}" !== Gs ? {
                        intent: Gs
                      } : {}), us && "unknown" !== us.toLowerCase() ? {
                        model: us
                      } : {})
                    } catch (ss) {
                      return {}
                    }
                  }(Ks[0], cs),
                  Us = function(ss, ws) {
                    const Gs = ss[0];
                    if (!rG(Gs)) return ss;
                    try {
                      const us = ws.intent && IU(Gs, "context"),
                        ns = ws.model && IU(Gs, "llm_model");
                      if (!us && !ns) return ss;
                      const cs = gn({}, Gs);
                      return us && delete cs.context, ns && delete cs.llm_model, [cs, ...ss.slice(1)]
                    } catch (ws) {
                      return ss
                    }
                  }(Ks, cs);
                let Ps;
                try {
                  Ps = Gs.apply(this === ns ? ss : this, Us)
                } catch (ss) {
                  throw us._captureToolCall(ws, ns, os, !0, Zs), ss
                }
                return (xs = Ps) && "function" == typeof xs.then ? Promise.resolve(Ps).then((ss => (us._captureToolCall(ws, ns, os, HU(ss), Zs), ss)), (ss => {
                  throw us._captureToolCall(ws, ns, os, !0, Zs), ss
                })) : (us._captureToolCall(ws, ns, os, HU(Ps), Zs), Ps);
                var xs
              }
            }), ns
          }
          _captureToolCall(ss, ws, Gs, us, ns) {
            const cs = Date.now() - Gs.getTime();
            for (const Es of ss.instances) {
              const Ks = OU(Es.config.capture_webmcp);
              if (Ks) try {
                Es.capture("$mcp_tool_call", gn(gn({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: ws.name,
                  $mcp_resource_name: ws.name,
                  $mcp_tool_description: ws.description,
                  $mcp_server_name: null == uG ? void 0 : uG.hostname,
                  $mcp_duration_ms: cs,
                  $mcp_is_error: us
                }, Ks.intent && ns.intent ? {
                  $mcp_intent: ns.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), Ks.model && ns.model ? {
                  $mcp_llm_model: ns.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: Gs
                })
              } catch (ss) {
                continue
              }
            }
          }
        }
      };
    Ao.__defaultExtensionClasses = gn({}, gn(gn(gn(gn(gn(gn(gn(gn(gn(gn(gn(gn(gn(gn({}, TU), hU), SU), tU), RU), WU), LU), VU), pU), vU), YU), aU), fU), NU));
    const XU = function() {
      cs.SDK_DIST_CHANNEL = "npm";
      const ss = Oo[vo] = new Ao;
      return function() {
        function ss() {
          ss.done || (ss.done = !0, Lb = !1, YE(Oo, (function(ss) {
            ss._dom_loaded()
          })))
        }(null == GG ? void 0 : GG.addEventListener) ? "complete" === GG.readyState ? ss() : sJ(GG, "DOMContentLoaded", ss, {
          capture: !1
        }): iw && LE.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), ss
    }()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);