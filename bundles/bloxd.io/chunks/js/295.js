export const id = 295;
export const ids = [295];
export const modules = {
  40968: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Kg,
      i: () => yE
    });
    const mr = "0.9.4",
      xr = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: mr
      };
    var Vr = xr;
    const Zr = "$early_access_features",
      dr = "$active_feature_flags",
      Rr = "$feature_flag_details",
      gr = "$feature_flag_errors",
      Xr = "$feature_flag_evaluated_at",
      nr = "$feature_flag_request_id",
      Sr = "$minimal_flag_called_events",
      Er = "$enabled_feature_flags",
      Br = "$stored_group_properties",
      Nr = "$stored_person_properties",
      Ur = "$flag_call_reported",
      zr = "$flag_call_reported_session_id",
      Dr = "$feature_flag_payloads",
      pr = "$override_feature_flags",
      Kr = "$override_feature_flag_payloads",
      Lr = "visibilitychange",
      lr = "$people_distinct_id",
      Qr = "distinct_id",
      Fr = "$device_id",
      ar = "$device_model",
      Cr = "__alias",
      Ar = "__cmpns",
      fr = "$fbc",
      wr = "$fbc_persistence",
      Or = "$fbp",
      kr = "$fbp_persistence",
      hr = "__timers",
      cr = "$autocapture_disabled_server_side",
      br = "$heatmaps_enabled_server_side",
      Gr = "$exception_capture_enabled_server_side",
      tr = "$error_tracking_suppression_rules",
      er = "$error_tracking_capture_extension_exceptions",
      Ir = "$web_vitals_enabled_server_side",
      vr = "$dead_clicks_enabled_server_side",
      Mr = "$product_tours_enabled_server_side",
      Jr = "$logs_capture_enabled_server_side",
      qr = "$web_vitals_allowed_metrics",
      Hr = "$session_recording_remote_config",
      ur = "$session_recording_enabled_server_side",
      Tr = "$replay_sample_rate",
      Yr = "$replay_override_sampling",
      sr = "$replay_override_linked_flag",
      yr = "$replay_override_url_trigger",
      ir = "$replay_override_event_trigger",
      Pr = "$sesid",
      jr = "$session_is_sampled",
      rW = "$session_past_minimum_duration",
      WW = "$session_recording_url_trigger_activated_session",
      oW = "$session_recording_event_trigger_activated_session",
      mW = "$debug_first_full_snapshot_timestamp",
      xW = "$sess_rec_flush_size",
      VW = "$groups",
      ZW = "$surveys",
      dW = "$surveys_loaded_at",
      RW = "$surveys_activated",
      gW = "$surveys_activated_session",
      XW = "$surveys_activated_timestamps",
      nW = "ph_product_tours",
      SW = "$product_tours_activated",
      EW = "$product_tours_activated_session",
      BW = "$conversations_widget_session_id",
      NW = "$conversations_ticket_id",
      UW = "$conversations_widget_state",
      zW = "$conversations_user_traits",
      DW = "$user_state",
      pW = "$client_session_props",
      KW = "$capture_rate_limit",
      LW = "$initial_campaign_params",
      lW = "$initial_referrer_info",
      QW = "$initial_person_info",
      FW = "$epp",
      aW = "$posthog_cookieless",
      CW = "$cookieless_mode",
      AW = "$sdk_debug_extensions_init_method",
      fW = "$sdk_debug_extensions_init_time_ms",
      wW = "$sdk_debug_recording_script_not_loaded",
      OW = "$sdk_debug_replay_stale_config",
      kW = "$sdk_debug_replay_event_trigger_status",
      hW = "$sdk_debug_replay_linked_flag_trigger_status",
      cW = "$sdk_debug_replay_matched_recording_trigger_groups",
      bW = "$sdk_debug_replay_pending_trigger_conditions",
      GW = "$sdk_debug_replay_remote_trigger_matching_config",
      tW = "$sdk_debug_replay_trigger_groups_count",
      eW = "$sdk_debug_replay_url_trigger_status",
      IW = "$session_recording_start_reason",
      vW = "PostHog loadExternalDependency extension not found.",
      MW = "anonymous",
      JW = "identified",
      qW = "identified_only",
      HW = "beforeunload",
      uW = "$pageview",
      TW = "$pageleave",
      YW = "$identify",
      sW = "$groupidentify",
      yW = "u" > typeof window ? window : void 0,
      iW = "u" > typeof globalThis ? globalThis : yW,
      PW = null == iW ? void 0 : iW.navigator,
      jW = null == iW ? void 0 : iW.document,
      ro = null == iW ? void 0 : iW.location,
      Wo = null == iW ? void 0 : iW.fetch,
      oo = (null == iW ? void 0 : iW.XMLHttpRequest) && "withCredentials" in new iW.XMLHttpRequest ? iW.XMLHttpRequest : void 0,
      mo = null == iW ? void 0 : iW.AbortController,
      xo = null == iW ? void 0 : iW.CompressionStream,
      Vo = null == PW ? void 0 : PW.userAgent,
      Zo = "undefined" != typeof globalThis ? globalThis : yW;
    Zo && "undefined" == typeof self && (Zo.self = Zo), Zo && "undefined" == typeof File && (Zo.File = function() {});
    const Ro = null != yW ? yW : {};
    var go = function(rr) {
        return rr.AnonymousId = "anonymous_id", rr.DistinctId = "distinct_id", rr.Props = "props", rr.EnablePersonProcessing = "enable_person_processing", rr.PersonMode = "person_mode", rr.FeatureFlagDetails = "feature_flag_details", rr.FeatureFlags = "feature_flags", rr.FeatureFlagPayloads = "feature_flag_payloads", rr.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", rr.BootstrapFeatureFlags = "bootstrap_feature_flags", rr.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", rr.OverrideFeatureFlags = "override_feature_flags", rr.Queue = "queue", rr.AiQueue = "ai_queue", rr.AiCaptureQueue = "ai_capture_queue", rr.LogsQueue = "logs_queue", rr.OptedOut = "opted_out", rr.SessionId = "session_id", rr.SessionStartTimestamp = "session_start_timestamp", rr.SessionLastTimestamp = "session_timestamp", rr.PersonProperties = "person_properties", rr.GroupProperties = "group_properties", rr.InstalledAppBuild = "installed_app_build", rr.InstalledAppVersion = "installed_app_version", rr.SessionReplay = "session_replay", rr.PushRegistered = "push_registered", rr.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", rr.SurveyLastSeenDate = "survey_last_seen_date", rr.SurveysInProgress = "surveys_in_progress", rr.SurveysSeen = "surveys_seen", rr.Surveys = "surveys", rr.RemoteConfig = "remote_config", rr.FlagsEndpointWasHit = "flags_endpoint_was_hit", rr.DeviceId = "device_id", rr
      }({}),
      Xo = function(rr) {
        return rr.GZipJS = "gzip-js", rr.Base64 = "base64", rr
      }({});
    const no = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      So = ["token"];

    function Eo(rr, Wr) {
      return -1 !== rr.indexOf(Wr)
    }
    const Bo = function(rr) {
        return rr.trim()
      },
      No = function(rr) {
        return rr.replace(/^\$/, "")
      };

    function Uo(rr) {
      var Wr;
      const or = [];
      return null !== (Wr = JSON.stringify(rr, (function(rr, Wr) {
        if ("bigint" == typeof Wr) return Wr.toString();
        if ("function" != typeof Wr && "symbol" != typeof Wr) {
          if (Wr instanceof Error) return {
            name: Wr.name,
            message: Wr.message,
            stack: Wr.stack
          };
          if (Wr && "object" == typeof Wr) {
            for (; or.length > 0 && or[or.length - 1] !== this;) or.pop();
            if (or.includes(Wr)) return "[Circular]";
            or.push(Wr)
          }
          return Wr
        }
      }))) && void 0 !== Wr ? Wr : "null"
    }
    const zo = Object.prototype,
      Do = zo.hasOwnProperty,
      po = zo.toString,
      Ko = Array.isArray || function(rr) {
        return "[object Array]" === po.call(rr)
      },
      Lo = rr => "function" == typeof rr,
      Qo = rr => rr === Object(rr) && !Ko(rr),
      Fo = rr => {
        if (Qo(rr)) {
          for (const Wr in rr)
            if (Do.call(rr, Wr)) return !1;
          return !0
        }
        return !1
      },
      ao = rr => void 0 === rr,
      Co = rr => "[object String]" == po.call(rr),
      Ao = rr => Co(rr) && 0 === rr.trim().length,
      fo = rr => null === rr,
      wo = rr => ao(rr) || fo(rr),
      Oo = rr => "[object Number]" == po.call(rr) && rr == rr,
      ko = rr => Oo(rr) && rr > 0,
      ho = rr => "[object Boolean]" === po.call(rr),
      co = rr => Eo(no, rr),
      bo = rr => Eo(So, rr);

    function Go(rr) {
      return null === rr || "object" != typeof rr
    }

    function to(rr, Wr) {
      return {}.toString.call(rr) === `[object ${Wr}]`
    }

    function eo(rr) {
      switch ({}.toString.call(rr)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return vo(rr, Error)
      }
    }

    function Io(rr) {
      return "u" > typeof Event && vo(rr, Event)
    }

    function vo(rr, Wr) {
      try {
        return rr instanceof Wr
      } catch (rr) {
        return !1
      }
    }
    const Mo = [!0, "true", 1, "1", "yes"],
      Jo = rr => Eo(Mo, rr),
      qo = [!1, "false", 0, "0", "no"];

    function Ho(rr, Wr, or, mr, xr, Vr, Zr) {
      try {
        var dr = rr[Vr](Zr),
          Rr = dr.value
      } catch (rr) {
        return void or(rr)
      }
      dr.done ? Wr(Rr) : Promise.resolve(Rr).then(mr, xr)
    }

    function uo(rr) {
      return function() {
        var Wr = this,
          or = arguments;
        return new Promise((function(mr, xr) {
          var Vr = rr.apply(Wr, or);

          function Zr(rr) {
            Ho(Vr, mr, xr, Zr, dr, "next", rr)
          }

          function dr(rr) {
            Ho(Vr, mr, xr, Zr, dr, "throw", rr)
          }
          Zr(void 0)
        }))
      }
    }
    const To = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      Yo = new Map,
      so = function(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!rr) return !1;
        const or = function(rr, Wr) {
            let or = "";
            for (let mr = 0; Wr.length > mr; mr++) {
              const rr = Wr[mr];
              or += rr.length + ":" + rr
            }
            return rr.length + ":" + rr + "|" + Wr.length + ":" + or
          }(rr, Wr),
          mr = Yo.get(or);
        if (void 0 !== mr) return mr;
        const xr = rr.toLowerCase(),
          Vr = To.concat(Wr).some((rr => -1 !== xr.indexOf(rr.toLowerCase())));
        return 256 > Yo.size || Yo.clear(), Yo.set(or, Vr), Vr
      };

    function yo(rr, Wr, or, mr, xr) {
      return Wr > or && (mr.warn("min cannot be greater than max."), Wr = or), Oo(rr) ? rr > or ? (mr.warn(" cannot be  greater than max: " + or + ". Using max value instead."), or) : Wr > rr ? (mr.warn(" cannot be less than min: " + Wr + ". Using min value instead."), Wr) : rr : (mr.warn(" must be a number. using max or fallback. max: " + or + ", fallback: " + xr), yo(null != xr ? xr : or, Wr, or, mr))
    }
    var io = class {
      constructor(rr) {
        this._buckets = {}, this._onBucketRateLimited = rr._onBucketRateLimited, this._bucketSize = yo(rr.bucketSize, 0, 100, rr._logger), this._refillRate = yo(rr.refillRate, 0, this._bucketSize, rr._logger), this._refillInterval = yo(rr.refillInterval, 0, 864e5, rr._logger)
      }
      _applyRefill(rr, Wr) {
        const or = Math.floor((Wr - rr.lastAccess) / this._refillInterval);
        or > 0 && (rr.tokens = Math.min(rr.tokens + or * this._refillRate, this._bucketSize), rr.lastAccess = rr.lastAccess + or * this._refillInterval)
      }
      consumeRateLimit(rr) {
        var Wr;
        const or = Date.now(),
          mr = String(rr);
        let xr = this._buckets[mr];
        return xr ? this._applyRefill(xr, or) : (xr = {
          tokens: this._bucketSize,
          lastAccess: or
        }, this._buckets[mr] = xr), 0 === xr.tokens || (xr.tokens--, 0 === xr.tokens && (null === (Wr = this._onBucketRateLimited) || void 0 === Wr || Wr.call(this, rr)), 0 === xr.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const Po = "Mobile",
      jo = "Android",
      rm = "Tablet",
      Wm = "Android Tablet",
      om = "iPad",
      mm = "Apple Watch",
      xm = "Safari",
      Vm = "BlackBerry",
      Zm = "Samsung Internet",
      dm = "Chrome",
      Rm = "Chrome iOS",
      gm = "Internet Explorer",
      Xm = "Internet Explorer Mobile",
      nm = "Opera",
      Sm = "Microsoft Edge",
      Em = "Firefox",
      Bm = "Firefox iOS",
      Nm = "Nintendo",
      Um = "PlayStation",
      zm = "Xbox",
      Dm = "Android Mobile",
      pm = "Mobile Safari",
      Km = "Windows",
      Lm = "Windows Phone",
      lm = "Nokia",
      Qm = "Ouya",
      Fm = "Generic " + Po.toLowerCase(),
      am = "Generic " + rm.toLowerCase(),
      Cm = "Konqueror",
      Am = "Oculus Browser",
      fm = "Vivaldi",
      wm = "Yandex",
      Om = "Whale",
      km = "DuckDuckGo",
      hm = "Pale Moon",
      cm = "Waterfox",
      bm = "Brave",
      Gm = "Claude",
      tm = "Codex",
      em = "ChatGPT",
      Im = "Google Search App",
      Mm = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      Jm = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      qm = new RegExp(zm, "i"),
      Hm = new RegExp("PlayStation \\w+", "i"),
      um = new RegExp("Nintendo \\w+", "i"),
      Tm = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      Ym = {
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
      sm = function(rr, Wr, or, mr) {
        Wr = Wr || "";
        const xr = function(rr) {
          return (null == rr ? void 0 : rr.brave) ? bm : null
        }(or);
        return xr || ((null == mr ? void 0 : mr.detectGoogleSearchApp) && Eo(rr, "GSA/") ? Im : Eo(rr, " OPR/") && Eo(rr, "Mini") ? "Opera Mini" : Eo(rr, " OPR/") ? nm : Tm.test(rr) ? Vm : Eo(rr, "IEMobile") || Eo(rr, "WPDesktop") ? Xm : Eo(rr, "OculusBrowser") ? Am : Eo(rr, "SamsungBrowser") ? Zm : Eo(rr, "Edge") || Eo(rr, "Edg/") ? Sm : Eo(rr, "Vivaldi/") ? fm : Eo(rr, "YaBrowser/") ? wm : Eo(rr, "Whale/") ? Om : Eo(rr, "DuckDuckGo/") || Eo(rr, "Ddg/") ? km : Eo(rr, "Claude/") ? Gm : Eo(rr, "Codex/") ? tm : Eo(rr, "ChatGPT/") ? em : Eo(rr, "FBIOS") ? "Facebook Mobile" : Eo(rr, "UCWEB") || Eo(rr, "UCBrowser") ? "UC Browser" : Eo(rr, "CriOS") ? Rm : Eo(rr, "CrMo") || Eo(rr, dm) ? dm : Eo(rr, jo) && Eo(rr, xm) ? Dm : Eo(rr, "FxiOS") ? Bm : Eo(rr.toLowerCase(), Cm.toLowerCase()) ? Cm : Eo(rr, "Brave/") ? bm : ((rr, Wr) => Wr && Eo(Wr, "Apple") || function(rr) {
          return Eo(rr, xm) && !Eo(rr, dm) && !Eo(rr, jo)
        }(rr))(rr, Wr) ? Eo(rr, Po) ? pm : xm : Eo(rr, "PaleMoon/") ? hm : Eo(rr, "Waterfox/") ? cm : Eo(rr, Em) ? Em : Eo(rr, "MSIE") || Eo(rr, "Trident/") ? gm : Eo(rr, "Gecko") ? Em : "")
      },
      ym = {
        [Xm]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [Sm]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [dm]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [Rm]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [xm]: [Mm],
        [pm]: [Mm],
        [nm]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [Em]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [Bm]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [Cm]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [Vm]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), Mm],
        [Dm]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [Zm]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [Am]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [fm]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [wm]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [Om]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [bm]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [Gm]: [Jm],
        [tm]: [Jm],
        [em]: [Jm],
        [km]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [hm]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [cm]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [Im]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [gm]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      im = function(rr, Wr, or, mr) {
        const xr = sm(rr, Wr, or, mr),
          Vr = ym[xr];
        if (ao(Vr)) return null;
        for (let Zr = 0; Vr.length > Zr; Zr++) {
          const Wr = rr.match(Vr[Zr]);
          if (Wr) return parseFloat(Wr[Wr.length - 2])
        }
        return null
      },
      Pm = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), rr => [zm, rr && rr[1] || ""]],
        [new RegExp(Nm, "i"), [Nm, ""]],
        [new RegExp(Um, "i"), [Um, ""]],
        [Tm, [Vm, ""]],
        [new RegExp(Km, "i"), (rr, Wr) => {
          if (/Phone/.test(Wr) || /WPDesktop/.test(Wr)) return [Lm, ""];
          if (new RegExp(Po).test(Wr) && !/IEMobile\b/.test(Wr)) return ["Windows Mobile", ""];
          const or = /Windows NT ([0-9.]+)/i.exec(Wr);
          if (or && or[1]) {
            let rr = Ym[or[1]] || "";
            return /arm/i.test(Wr) && (rr = "RT"), [Km, rr]
          }
          return [Km, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, rr => rr && rr[3] ? ["iOS", [rr[3], rr[4], rr[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, rr => {
          let Wr = "";
          return rr && rr.length >= 3 && (Wr = ao(rr[2]) ? rr[3] : rr[2]), ["watchOS", Wr]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), rr => rr && rr[2] ? [jo, [rr[2], rr[3], rr[4] || "0"].join(".")] : [jo, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, rr => {
          const Wr = ["Mac OS X", ""];
          return rr && rr[1] && (Wr[1] = [rr[1], rr[2], rr[3] || "0"].join(".")), Wr
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      jm = function(rr) {
        for (let Wr = 0; Pm.length > Wr; Wr++) {
          const [or, mr] = Pm[Wr], xr = or.exec(rr), Vr = xr && (Lo(mr) ? mr(xr, rr) : mr);
          if (Vr) return Vr
        }
        return ["", ""]
      },
      rx = function(rr) {
        return um.test(rr) ? Nm : Hm.test(rr) ? Um : qm.test(rr) ? zm : new RegExp(Qm, "i").test(rr) ? Qm : new RegExp("(Windows Phone|WPDesktop)", "i").test(rr) ? Lm : /iPad/.test(rr) ? om : /iPod/.test(rr) ? "iPod Touch" : /iPhone/.test(rr) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(rr) ? mm : Tm.test(rr) ? Vm : /(kobo)\s(ereader|touch)/i.test(rr) ? "Kobo" : new RegExp(lm, "i").test(rr) ? lm : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(rr) || /(kf[a-z]+)( bui|\)).+silk\//i.test(rr) ? "Kindle Fire" : /(Android|ZTE)/i.test(rr) ? new RegExp(Po).test(rr) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(rr) || /pixel[\daxl ]{1,6}/i.test(rr) && !/pixel c/i.test(rr) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(rr) || /lmy47v/i.test(rr) && !/QTAQZ3/i.test(rr) ? jo : Wm : new RegExp("(pda|Mobile)", "i").test(rr) ? Fm : new RegExp(rm, "i").test(rr) && !new RegExp("Tablet pc", "i").test(rr) ? am : ""
      },
      Wx = function(rr, Wr) {
        var or;
        const mr = rx(rr);
        return mr === om || mr === Wm || "Kobo" === mr || "Kindle Fire" === mr || mr === am ? rm : mr === Nm || mr === zm || mr === Um || mr === Qm ? "Console" : mr === mm ? "Wearable" : mr ? Po : "Android" === (null == Wr ? void 0 : Wr.userAgentDataPlatform) && (null !== (or = null == Wr ? void 0 : Wr.maxTouchPoints) && void 0 !== or ? or : 0) > 0 ? 600 > Math.min(null !== (xr = null == Wr ? void 0 : Wr.screenWidth) && void 0 !== xr ? xr : 0, null !== (Vr = null == Wr ? void 0 : Wr.screenHeight) && void 0 !== Vr ? Vr : 0) / (null !== (Zr = null == Wr ? void 0 : Wr.devicePixelRatio) && void 0 !== Zr ? Zr : 1) ? Po : rm : "Desktop";
        var xr, Vr, Zr
      },
      ox = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      mx = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", ox],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", ox],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", ox],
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
      xx = "[Truncated]",
      Vx = "[Unserializable]";

    function Zx(rr) {
      let Wr = "";
      for (let or = 0; rr.length > or; or++) {
        const mr = rr.charCodeAt(or);
        if (55296 > mr || mr > 56319) Wr += 56320 > mr || mr > 57343 ? rr[or] : "\ufffd";
        else {
          const mr = rr.charCodeAt(or + 1);
          56320 > mr || mr > 57343 ? Wr += "\ufffd" : (Wr += rr[or] + rr[or + 1], or++)
        }
      }
      return Wr
    }

    function dx(rr, Wr) {
      if (!Wr) return rr;
      let or = [];
      try {
        or = Object.keys(Wr)
      } catch (rr) {
        or = []
      }
      for (const mr of or) {
        let or;
        try {
          or = Wr[mr]
        } catch (rr) {
          or = Vx
        }
        Object.defineProperty(rr, mr, {
          value: or,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return rr
    }
    Date, Date;
    const Rx = 3e5;
    var gx = class {
      record(rr) {
        if ("too-large" === rr.kind) return;
        if ("retry-later" !== rr.kind) return void this.reset();
        if (!rr.retryAfterMs) return;
        const Wr = this.isOpen(),
          or = Date.now(),
          mr = Math.min(rr.retryAfterMs, Rx);
        if (!Wr) return this._installedAt = or, void(this._until = or + mr);
        this._until = Math.max(this._until, Math.min(or + mr, this._installedAt + Rx))
      }
      remainingMs() {
        const rr = Date.now();
        if (this._installedAt - 5e3 > rr) return this.reset(), 0;
        const Wr = Math.min(Rx, Math.max(0, this._until - rr));
        return 0 === Wr && this.reset(), Wr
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
    const Xx = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function nx(rr, Wr) {
      return "string" == typeof(or = rr) && Xx.test(or) ? rr : Wr();
      var or
    }

    function Sx(rr, Wr) {
      const or = new Error(Wr);
      try {
        Object.defineProperty(or, "name", {
          value: rr,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (rr) {}
      return or
    }

    function Ex(rr) {
      return rr ? rr.split("#")[0] : rr
    }

    function Bx(rr) {
      try {
        return rr()
      } catch (rr) {
        return
      }
    }

    function Nx(rr, Wr) {
      const or = setTimeout(rr, Wr);
      return null != or && or.unref && (null == or || or.unref()), or
    }

    function Ux(rr, Wr, or) {
      return zx.apply(this, arguments)
    }

    function zx() {
      return (zx = uo((function*(rr, Wr, or) {
        let mr;
        try {
          return yield Promise.race([rr, new Promise(((rr, xr) => {
            mr = Nx((() => {
              try {
                null == or || or(), rr()
              } catch (rr) {
                xr(rr)
              }
            }), Wr)
          }))])
        } finally {
          clearTimeout(mr)
        }
      }))).apply(this, arguments)
    }

    function Dx(rr) {
      return Dx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Dx(rr)
    }

    function px(rr, Wr, or) {
      return (Wr = function(rr) {
        var Wr = function(rr) {
          if ("object" != Dx(rr) || !rr) return rr;
          var Wr = rr[Symbol.toPrimitive];
          if (void 0 !== Wr) {
            var or = Wr.call(rr, "string");
            if ("object" != Dx(or)) return or;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(rr)
        }(rr);
        return "symbol" == Dx(Wr) ? Wr : Wr + ""
      }(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function Kx(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function Lx(rr) {
      for (var Wr = 1; arguments.length > Wr; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? Kx(Object(or), !0).forEach((function(Wr) {
          px(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : Kx(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }
    let lx, Qx, Fx, ax;

    function Cx(rr) {
      var Wr;
      const or = globalThis._posthogChunkIds,
        mr = globalThis._debugIds;
      if (!or && !mr) return;
      const xr = or ? Object.keys(or) : [],
        Vr = mr ? Object.keys(mr) : [];
      if (ax && Ax(or, xr, Qx) && Ax(mr, Vr, Fx)) return ax;
      Qx = or ? Lx({}, or) : void 0, Fx = mr ? Lx({}, mr) : void 0, ax = {}, null !== (Wr = lx) && void 0 !== Wr || (lx = {});
      const Zr = (Wr, or) => {
        for (const xr of Wr) {
          const Wr = or[xr];
          if (!Wr) continue;
          const Vr = null == lx ? void 0 : lx[xr];
          if (Vr) {
            ax[Vr] = Wr;
            continue
          }
          const Zr = rr(xr);
          for (let rr = Zr.length - 1; rr >= 0; rr--) {
            var mr;
            const or = null === (mr = Zr[rr]) || void 0 === mr ? void 0 : mr.filename;
            if (or) {
              ax[or] = Wr, lx[xr] = or;
              break
            }
          }
        }
      };
      return mr && Zr(Vr, mr), or && Zr(xr, or), ax
    }

    function Ax(rr, Wr, or) {
      return rr && or ? Wr.length === Object.keys(or).length && Wr.every((Wr => rr[Wr] === or[Wr])) : rr === or
    }
    var fx = class {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = rr, this.stackParser = Wr, this.modifiers = or
      }
      buildFromUnknown(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const or = Wr && Wr.mechanism || {
            handled: !0,
            type: "generic"
          },
          mr = this.buildCoercingContext(or, Wr, 0).apply(rr),
          xr = this.buildParsingContext(Wr),
          Vr = this.parseStacktrace(mr, xr);
        return {
          $exception_list: this.convertToExceptionList(Vr, or),
          $exception_level: "error"
        }
      }
      modifyFrames(rr) {
        var Wr = this;
        return uo((function*() {
          for (const or of rr) or.stacktrace && or.stacktrace.frames && Ko(or.stacktrace.frames) && (or.stacktrace.frames = yield Wr.applyModifiers(or.stacktrace.frames));
          return rr
        }))()
      }
      coerceFallback(rr) {
        var Wr;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (Wr = rr.syntheticException) || void 0 === Wr ? void 0 : Wr.stack,
          synthetic: !0
        }
      }
      parseStacktrace(rr, Wr) {
        var or;
        let mr, xr;
        if (null != rr.cause && (mr = this.parseStacktrace(rr.cause, Wr)), "" != rr.stack && null != rr.stack) try {
          xr = this.applyChunkIds(this.stackParser(rr.stack, rr.synthetic ? Wr.skipFirstLines : 0), Wr.chunkIdMap)
        } catch (rr) {}
        return Lx(Lx({}, rr), {}, {
          cause: mr,
          stack: xr,
          errors: null === (or = rr.errors) || void 0 === or ? void 0 : or.map((rr => this.parseStacktrace(rr, Wr)))
        })
      }
      applyChunkIds(rr, Wr) {
        return rr.map((rr => (rr.filename && Wr && (rr.chunk_id = Wr[rr.filename]), rr)))
      }
      applyCoercers(rr, Wr) {
        for (const or of this.coercers)
          if (or.match(rr)) return or.coerce(rr, Wr);
        return this.coerceFallback(Wr)
      }
      applyModifiers(rr) {
        var Wr = this;
        return uo((function*() {
          let or = rr;
          for (const rr of Wr.modifiers) or = yield rr(or);
          return or
        }))()
      }
      convertToExceptionList(rr, Wr) {
        const or = [],
          mr = (rr, xr, Vr) => {
            var Zr;
            const dr = or.length,
              Rr = void 0 === xr ? Lx(Lx({
                type: "string" == typeof Wr.type && Wr.type.length > 0 ? Wr.type : "generic"
              }, "boolean" == typeof Wr.handled ? {
                handled: Wr.handled
              } : void 0 === Wr.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof Wr.synthetic ? Wr.synthetic : rr.synthetic,
                exception_id: dr
              }) : {
                type: "chained",
                source: Vr,
                synthetic: rr.synthetic,
                exception_id: dr,
                parent_id: xr
              },
              gr = {
                type: rr.type,
                value: rr.value,
                mechanism: Rr
              };
            rr.stack && (gr.stacktrace = {
              type: "raw",
              frames: rr.stack
            }), or.push(gr), rr.cause && mr(rr.cause, dr, "cause");
            for (const Wr of null !== (Zr = rr.errors) && void 0 !== Zr ? Zr : []) mr(Wr, dr, "member")
          };
        return mr(rr), or
      }
      buildParsingContext(rr) {
        var Wr;
        return {
          chunkIdMap: Cx(this.stackParser),
          skipFirstLines: null !== (Wr = rr.skipFirstLines) && void 0 !== Wr ? Wr : 1
        }
      }
      getAggregateErrors(rr) {
        try {
          if (eo(rr)) {
            let or = Object.getPrototypeOf(rr);
            for (let mr = 0; or && 100 > mr; mr++) {
              var Wr;
              const mr = null === (Wr = Object.getOwnPropertyDescriptor(or, "constructor")) || void 0 === Wr ? void 0 : Wr.value;
              if ("function" == typeof mr && "AggregateError" === mr.name) {
                const Wr = rr.errors;
                return Ko(Wr) ? Wr : void 0
              }
              or = Object.getPrototypeOf(or)
            }
          }
        } catch (rr) {}
      }
      buildCoercingContext(rr, Wr) {
        var or = this;
        let mr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          xr = 0,
          Vr = 0,
          Zr = !1;
        const dr = new Set,
          Rr = [],
          gr = {},
          Xr = function(rr, Wr) {
            let mr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Xr = nr(Wr, mr),
              Sr = Xr.apply;
            if (Xr.apply = Wr => {
                Rr.push(rr);
                try {
                  return Sr(Wr)
                } finally {
                  Rr.pop()
                }
              }, mr > 4 || mr > 0 && -1 !== Rr.indexOf(rr)) return or.coerceFallback(Xr);
            const Er = "object" == typeof rr && null !== rr || "function" == typeof rr;
            if (0 === mr && xr >= 50 || Er && dr.has(rr)) return;
            Er && dr.add(rr), 0 === mr && xr++;
            const Br = or.getAggregateErrors(rr);
            let Nr, Ur;
            Zr || (Zr = !!Br);
            try {
              if (Nr = or.applyCoercers(rr, Xr), !Nr) throw gr
            } catch (rr) {
              if (rr === gr) return void(0 === mr && xr--);
              if (!Zr) throw rr;
              Nr = or.coerceFallback(Xr)
            }
            if (!Br || xr >= 50) return Nr;
            try {
              Ur = Br.length
            } catch (rr) {
              return Nr
            }
            if (!Number.isInteger(Ur) || 0 > Ur || Ur > 4294967295) return Nr;
            const zr = [];
            for (let Zr = 0; 50 > xr && 1e3 > Vr && Ur > Zr; Zr++) {
              let mr;
              Vr++;
              try {
                mr = Xr.next(Br[Zr])
              } catch (rr) {
                xr++, mr = or.coerceFallback(nr(Wr + 1))
              }
              mr && zr.push(mr)
            }
            return Lx(Lx({}, Nr), {}, {
              errors: zr
            })
          },
          nr = function(or) {
            let mr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return Lx(Lx({}, Wr), {}, {
              syntheticException: 0 == or ? Wr.syntheticException : void 0,
              mechanism: 0 == or ? rr : {},
              apply(rr) {
                const Wr = Xr(rr, or, mr + 1);
                if (!Wr) throw gr;
                return Wr
              },
              next: rr => Xr(rr, or + 1)
            })
          },
          Sr = nr(mr);
        return Lx(Lx({}, Sr), {}, {
          apply: rr => {
            var Wr;
            return null !== (Wr = Xr(rr, mr)) && void 0 !== Wr ? Wr : this.coerceFallback(Sr)
          }
        })
      }
    };
    const wx = /^([a-z][a-z0-9.+-]+):/i,
      Ox = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function kx(rr) {
      if (!rr || "<anonymous>" === rr) return !1;
      const Wr = wx.exec(rr);
      return !Wr || Ox.includes(Wr[1].toLowerCase())
    }

    function hx(rr, Wr, or, mr, xr) {
      const Vr = {
        platform: rr,
        filename: Wr,
        function: "<anonymous>" === or ? "?" : or,
        in_app: kx(Wr)
      };
      return ao(mr) || (Vr.lineno = mr), ao(xr) || (Vr.colno = xr), Vr
    }
    const cx = (rr, Wr) => {
        const or = -1 !== rr.indexOf("safari-extension"),
          mr = -1 !== rr.indexOf("safari-web-extension");
        return or || mr ? [-1 !== rr.indexOf("@") ? rr.split("@")[0] : "?", or ? `safari-extension:${Wr}` : `safari-web-extension:${Wr}`] : [rr, Wr]
      },
      bx = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      Gx = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      tx = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      ex = (rr, Wr) => {
        const or = bx.exec(rr);
        if (or) {
          const [, rr, mr, xr] = or;
          return hx(Wr, rr, "?", +mr, +xr)
        }
        const mr = Gx.exec(rr);
        if (mr) {
          if (mr[2] && 0 === mr[2].indexOf("eval")) {
            const rr = tx.exec(mr[2]);
            rr && (mr[2] = rr[1], mr[3] = rr[2], mr[4] = rr[3])
          }
          const [rr, or] = cx(mr[1] || "?", mr[2]);
          return hx(Wr, or, rr, mr[3] ? +mr[3] : void 0, mr[4] ? +mr[4] : void 0)
        }
      },
      Ix = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      vx = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      Mx = (rr, Wr) => {
        const or = Ix.exec(rr);
        if (or) {
          if (or[3] && or[3].indexOf(" > eval") > -1) {
            const rr = vx.exec(or[3]);
            rr && (or[1] = or[1] || "eval", or[3] = rr[1], or[4] = rr[2], or[5] = "")
          }
          let rr = or[3],
            mr = or[1] || "?";
          return [mr, rr] = cx(mr, rr), hx(Wr, rr, mr, or[4] ? +or[4] : void 0, or[5] ? +or[5] : void 0)
        }
      },
      Jx = /\(error: (.*)\)/;

    function qx(rr, Wr) {
      return rr.filename === Wr.filename && rr.function === Wr.function && rr.module === Wr.module && rr.lineno === Wr.lineno && rr.colno === Wr.colno
    }

    function Hx(rr) {
      for (let Wr = 1; 10 >= Wr; Wr++) {
        const or = rr.length - 2 * Wr;
        if (0 > or) break;
        let mr = !0;
        for (let xr = 0; Wr > xr; xr++)
          if (!qx(rr[or + xr], rr[or + Wr + xr])) {
            mr = !1;
            break
          } if (mr) {
          for (let mr = 0; Wr > mr; mr++) rr[or + mr] = rr[or + Wr + mr];
          return rr.length = or + Wr, {
            start: or,
            length: Wr
          }
        }
      }
    }

    function ux(rr, Wr) {
      const or = Wr.start + Wr.length,
        mr = Yx(rr, Wr);
      mr && rr.splice(or + mr === rr.length ? or : Wr.start, mr)
    }

    function Tx(rr, Wr) {
      let or = Wr.start;
      for (; or > 0 && qx(rr[or - 1], rr[or - 1 + Wr.length]);) or--;
      return Wr.start - or
    }

    function Yx(rr, Wr) {
      const or = Wr.start + Wr.length;
      let mr = or;
      for (; rr.length > mr && qx(rr[mr], rr[mr - Wr.length]);) mr++;
      return mr - or
    }

    function sx(rr, Wr) {
      const or = Wr[0];
      let mr = rr.length - (or ? Tx(rr, or) : 0);
      for (const xr of Wr) mr -= Yx(rr, xr);
      return mr
    }

    function yx(rr, Wr, or) {
      for (let mr = 0; rr.length > mr; mr++) {
        const xr = rr[(Wr + mr) % rr.length],
          Vr = rr[(or + mr) % rr.length];
        if (xr !== Vr) return Vr > xr
      }
      return !1
    }
    var ix = class {
        match(rr) {
          return this.isDOMException(rr) || this.isDOMError(rr)
        }
        coerce(rr, Wr) {
          const or = Co(rr.stack);
          return {
            type: this.getType(rr),
            value: this.getValue(rr),
            stack: or ? rr.stack : void 0,
            cause: rr.cause ? Wr.next(rr.cause) : void 0,
            synthetic: !1
          }
        }
        getType(rr) {
          return this.isDOMError(rr) ? "DOMError" : "DOMException"
        }
        getValue(rr) {
          const Wr = rr.name || (this.isDOMError(rr) ? "DOMError" : "DOMException");
          return rr.message ? `${Wr}: ${rr.message}` : Wr
        }
        isDOMException(rr) {
          return to(rr, "DOMException")
        }
        isDOMError(rr) {
          return to(rr, "DOMError")
        }
      },
      Px = class {
        match(rr) {
          return eo(rr)
        }
        coerce(rr, Wr) {
          var or;
          const mr = this.getStack(rr),
            xr = void 0 === mr ? null === (or = Wr.syntheticException) || void 0 === or ? void 0 : or.stack : void 0,
            Vr = !!xr;
          return {
            type: this.getType(rr),
            value: this.getMessage(rr, Wr),
            stack: null != mr ? mr : xr,
            cause: rr.cause ? Wr.next(rr.cause) : void 0,
            synthetic: Vr
          }
        }
        getType(rr) {
          return rr.name || rr.constructor.name
        }
        getMessage(rr, Wr) {
          const or = rr.message;
          return String(or.error && "string" == typeof or.error.message ? or.error.message : or)
        }
        getStack(rr) {
          try {
            const Wr = rr.stacktrace;
            if ("string" == typeof Wr && Wr.length > 0) return Wr;
            const or = rr.stack;
            return "string" == typeof or && or.length > 0 ? or : void 0
          } catch (rr) {
            return
          }
        }
      },
      jx = class {
        match(rr) {
          return !!to(rr, "ErrorEvent") && (null != rr.error || this._hasUsableMessage(rr))
        }
        coerce(rr, Wr) {
          var or;
          if (null != rr.error) return Wr.apply(rr.error);
          const mr = Wr.apply(rr.message);
          return Lx(Lx({}, mr), {}, {
            stack: null !== (or = this._buildLocationStack(rr)) && void 0 !== or ? or : mr.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(rr) {
          return Co(rr.message) && rr.message.length > 0
        }
        _buildLocationStack(rr) {
          var Wr, or;
          const mr = rr,
            xr = null !== (Wr = mr.lineno) && void 0 !== Wr ? Wr : 0,
            Vr = null !== (or = mr.colno) && void 0 !== or ? or : 0;
          if (Co(mr.filename) && 0 !== mr.filename.length && 0 !== xr) return `Error\n    at ${mr.filename}:${xr}:${Vr}`
        }
      };
    const rV = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var WV = class {
      match(rr) {
        return "string" == typeof rr
      }
      coerce(rr, Wr) {
        var or;
        const [mr, xr] = this.getInfos(rr);
        return {
          type: null != mr ? mr : "Error",
          value: null != xr ? xr : rr,
          stack: null === (or = Wr.syntheticException) || void 0 === or ? void 0 : or.stack,
          synthetic: !0
        }
      }
      getInfos(rr) {
        let Wr = "Error",
          or = rr;
        const mr = rr.match(rV);
        return mr && (Wr = mr[1], or = mr[2]), [Wr, or]
      }
    };
    const oV = ["fatal", "error", "warning", "log", "info", "debug"];

    function mV(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const or = Object.keys(rr);
      if (or.sort(), !or.length) return "[object has no keys]";
      for (let mr = or.length; mr > 0; mr--) {
        const rr = or.slice(0, mr).join(", ");
        if (Wr >= rr.length) return mr === or.length ? rr : rr.length > Wr ? `${rr.slice(0,Wr)}...` : rr
      }
      return ""
    }
    var xV = class {
        match(rr) {
          return "object" == typeof rr && null !== rr
        }
        coerce(rr, Wr) {
          var or, mr;
          const xr = this.getErrorPropertyFromObject(rr);
          return xr ? Wr.apply(xr) : {
            type: this.getType(rr),
            value: this.getValue(rr),
            stack: null !== (or = this.getStack(rr)) && void 0 !== or ? or : null === (mr = Wr.syntheticException) || void 0 === mr ? void 0 : mr.stack,
            level: this.isSeverityLevel(rr.level) ? rr.level : "error",
            synthetic: !0
          }
        }
        getType(rr) {
          if (Io(rr)) return rr.constructor.name;
          const Wr = "name" in rr ? rr.name : void 0;
          return Co(Wr) && !Ao(Wr) ? Wr : "Error"
        }
        getValue(rr) {
          if ("name" in rr && "string" == typeof rr.name) {
            let Wr = `'${rr.name}' captured as exception`;
            return "message" in rr && "string" == typeof rr.message && (Wr += ` with message: '${rr.message}'`), Wr
          }
          if ("message" in rr && "string" == typeof rr.message) return rr.message;
          const Wr = this.getObjectClassName(rr);
          return `${Wr&&"Object"!==Wr?`'${Wr}'`:"Object"} captured as exception with keys: ${mV(rr)}`
        }
        isSeverityLevel(rr) {
          return Co(rr) && !Ao(rr) && oV.indexOf(rr) >= 0
        }
        getStack(rr) {
          try {
            return Co(rr.stacktrace) && rr.stacktrace.length > 0 ? rr.stacktrace : Co(rr.stack) && rr.stack.length > 0 ? rr.stack : void 0
          } catch (rr) {
            return
          }
        }
        getErrorPropertyFromObject(rr) {
          for (const Wr in rr)
            if ({}.hasOwnProperty.call(rr, Wr)) {
              const or = rr[Wr];
              if (eo(or)) return or
            }
        }
        getObjectClassName(rr) {
          try {
            const Wr = Object.getPrototypeOf(rr);
            return Wr ? Wr.constructor.name : void 0
          } catch (rr) {
            return
          }
        }
      },
      VV = class {
        match(rr) {
          return Io(rr)
        }
        coerce(rr, Wr) {
          var or;
          const mr = rr.constructor.name;
          return {
            type: mr,
            value: `${mr} captured as exception with keys: ${mV(rr)}`,
            stack: null === (or = Wr.syntheticException) || void 0 === or ? void 0 : or.stack,
            synthetic: !0
          }
        }
      },
      ZV = class {
        match(rr) {
          return Go(rr)
        }
        coerce(rr, Wr) {
          var or;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(rr)}`,
            stack: null === (or = Wr.syntheticException) || void 0 === or ? void 0 : or.stack,
            synthetic: !0
          }
        }
      },
      dV = class {
        match(rr) {
          return to(rr, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(rr)
        }
        isCustomEventWrappingRejection(rr) {
          if (!Io(rr)) return !1;
          try {
            const Wr = rr.detail;
            return null != Wr && "object" == typeof Wr && "reason" in Wr
          } catch (rr) {
            return !1
          }
        }
        coerce(rr, Wr) {
          var or;
          const mr = this.getUnhandledRejectionReason(rr);
          return Go(mr) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(mr)}`,
            stack: null === (or = Wr.syntheticException) || void 0 === or ? void 0 : or.stack,
            synthetic: !0
          } : Wr.apply(mr)
        }
        getUnhandledRejectionReason(rr) {
          try {
            if ("reason" in rr) return rr.reason;
            if ("detail" in rr && null != rr.detail && "object" == typeof rr.detail && "reason" in rr.detail) return rr.detail.reason
          } catch (rr) {}
          return rr
        }
      };
    const RV = "$message",
      gV = "$timestamp",
      XV = new Set([RV, gV]),
      nV = {
        enabled: !0,
        max_bytes: 32768
      };

    function SV(rr) {
      var Wr;
      return rr ? {
        enabled: null !== (Wr = rr.enabled) && void 0 !== Wr ? Wr : nV.enabled,
        max_bytes: BV(rr.max_bytes, nV.max_bytes)
      } : Lx({}, nV)
    }
    var EV = class {
      constructor(rr) {
        this._entries = [], this._totalBytes = 0, this._config = SV(rr)
      }
      setConfig(rr) {
        this._config = SV(rr), this._trimToMaxBytes()
      }
      add(rr) {
        const Wr = function(rr) {
          let Wr;
          try {
            Wr = Uo(rr)
          } catch (rr) {
            return
          }
          try {
            const rr = JSON.parse(Wr);
            if (!Qo(rr)) return;
            const or = rr,
              mr = or[RV],
              xr = or[gV];
            if (!Co(mr) || 0 === mr.trim().length) return;
            if (!Co(xr) && !Oo(xr)) return;
            return {
              step: or,
              json: Wr
            }
          } catch (rr) {
            return
          }
        }(rr);
        if (!Wr) return;
        const or = function(rr) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(rr).length;
          const Wr = encodeURIComponent(rr);
          let or = 0;
          for (let mr = 0; Wr.length > mr; mr++) "%" === Wr[mr] ? (or += 1, mr += 2) : or += 1;
          return or
        }(Wr.json);
        or > this._config.max_bytes || (this._entries.push({
          step: Wr.step,
          bytes: or
        }), this._totalBytes += or, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((rr => rr.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const rr = this._entries.shift();
          rr && (this._totalBytes -= rr.bytes)
        }
      }
    };

    function BV(rr, Wr) {
      if (!Oo(rr) || 1 / 0 === rr || -1 / 0 === rr) return Wr;
      const or = Math.floor(rr);
      return 0 > or ? Wr : or
    }
    const NV = rr => {
      if ("string" != typeof rr) return rr;
      try {
        return JSON.parse(rr)
      } catch (xr) {
        return rr
      }
    };

    function UV(rr) {
      return "string" == typeof rr || rr
    }

    function zV(rr) {
      return "string" == typeof rr ? rr : void 0
    }
    const DV = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      pV = "NativeGzipValidationError",
      KV = rr => rr.length >= 2 && 31 === rr[0] && 139 === rr[1],
      LV = (rr, Wr) => rr === Xo.GZipJS || Wr === Xo.GZipJS || "gzip" === Wr,
      lV = rr => !(!rr || "object" != typeof rr) && "NotReadableError" === ("name" in rr ? String(rr.name) : "");
    let QV;
    const FV = rr => {
        throw Sx(pV, `Native gzip produced invalid output: ${rr}`)
      },
      aV = (CV = uo((function*(rr, Wr) {
        18 > rr.size && FV("too-short");
        const or = new Uint8Array(yield rr.slice(0, 10).arrayBuffer());
        KV(or) && 8 === or[2] || FV("invalid-header");
        const mr = new DataView(yield rr.slice(rr.size - 8).arrayBuffer());
        mr.getUint32(0, !0) !== (rr => {
          const Wr = (() => {
            if (QV) return QV;
            QV = [];
            for (let rr = 0; 256 > rr; rr++) {
              let Wr = rr;
              for (let rr = 0; 8 > rr; rr++) Wr = 1 & Wr ? 3988292384 ^ Wr >>> 1 : Wr >>> 1;
              QV[rr] = Wr >>> 0
            }
            return QV
          })();
          let or = 4294967295;
          for (let mr = 0; rr.length > mr; mr++) or = Wr[255 & (or ^ rr[mr])] ^ or >>> 8;
          return (4294967295 ^ or) >>> 0
        })(Wr) && FV("invalid-crc");
        const xr = Wr.length >>> 0;
        mr.getUint32(4, !0) !== xr && FV("invalid-size")
      })), function(rr, Wr) {
        return CV.apply(this, arguments)
      });
    var CV;

    function AV() {
      return AV = uo((function*(rr) {
        let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          or = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const Wr = (new TextEncoder).encode(rr),
            or = new globalThis.CompressionStream("gzip"),
            xr = or.writable.getWriter(),
            Vr = xr.write(Wr).then((() => xr.close())).catch((mr = uo((function*(rr) {
              try {
                yield xr.abort(rr)
              } catch (rr) {}
              throw rr
            })), function(rr) {
              return mr.apply(this, arguments)
            })),
            Zr = new Response(or.readable).blob(),
            [dr] = yield Promise.all([Zr, Vr]);
          return yield aV(dr, Wr), dr
        } catch (rr) {
          if (null == or ? void 0 : or.rethrow) throw rr;
          return Wr && console.error("Failed to gzip compress data", rr), null
        }
        var mr
      })), AV.apply(this, arguments)
    }

    function fV(rr, Wr) {
      if (null == rr) return {};
      var or, mr, xr = function(rr, Wr) {
        if (null == rr) return {};
        var or = {};
        for (var mr in rr)
          if ({}.hasOwnProperty.call(rr, mr)) {
            if (Wr.includes(mr)) continue;
            or[mr] = rr[mr]
          } return or
      }(rr, Wr);
      if (Object.getOwnPropertySymbols) {
        var Vr = Object.getOwnPropertySymbols(rr);
        for (mr = 0; Vr.length > mr; mr++) Wr.includes(or = Vr[mr]) || {}.propertyIsEnumerable.call(rr, or) && (xr[or] = rr[or])
      }
      return xr
    }
    const wV = "[redacted]",
      OV = /^[A-Za-z0-9+/\n\r]+=*$/,
      kV = /^[A-Za-z0-9_-]+={0,2}$/,
      hV = /[-_]/,
      cV = /^data:[^,\s]*;base64,/i,
      bV = /^[A-Za-z0-9+/_-]+={0,2}$/,
      GV = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      tV = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      eV = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      IV = /[\s<>"]/,
      vV = new RegExp(eV.source, "i"),
      MV = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      JV = new RegExp(`^${MV.source}`, "i"),
      qV = new RegExp(MV.source, "gi"),
      HV = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      uV = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      TV = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      YV = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      sV = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      yV = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      iV = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      PV = /\b\d(?:[ ./-]?\d){12,}\b/g,
      jV = /\d+/g,
      rZ = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      WZ = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function oZ(rr) {
      return function(rr) {
        return tV.test(rr)
      }(rr) || HV.test(rr) || uV.test(rr)
    }

    function mZ(rr) {
      return rr.split("&", 129).length > 128
    }

    function xZ(rr, Wr, or) {
      return oZ(rr) || Wr.includes(";") && function(rr) {
        return rr.split(";").some((rr => oZ(rr.split("=", 1)[0])))
      }(Wr) ? wV : vV.test(Wr) ? or ? XZ(Wr, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : wV : Wr
    }

    function VZ(rr, Wr) {
      const or = new URLSearchParams;
      let mr = !1,
        xr = !1;
      for (const [Vr, Zr] of new URLSearchParams(rr)) {
        const rr = nZ(Vr),
          dr = nZ(Zr);
        mr || (mr = rr !== Vr || dr !== Zr);
        const Rr = xZ(rr, dr, Wr);
        mr || (mr = Rr !== dr), xr = oZ(rr) || Rr !== dr, or.append(rr, Rr)
      }
      return {
        changed: mr,
        lastFieldSensitive: xr,
        serialized: or.toString()
      }
    }

    function ZZ(rr, Wr) {
      if (!rr.includes("=")) return {
        value: dZ(rr, Wr),
        lastFieldSensitive: !1
      };
      const or = VZ(rr, Wr);
      return {
        value: or.changed ? or.serialized : rr,
        lastFieldSensitive: or.lastFieldSensitive
      }
    }

    function dZ(rr, Wr) {
      return Wr ? XZ(rr, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : vV.test(rr) ? wV : rr
    }

    function RZ(rr, Wr, or) {
      return "#" === rr ? !Wr.fragment && (Wr.fragment = !0) : "?" === rr && (Wr.fragment ? "=" !== or && !Wr.fragmentQuery && (Wr.fragmentQuery = !0) : !Wr.query && (Wr.query = !0))
    }

    function gZ(rr, Wr) {
      var or;
      if (rr.length > 8192 && JV.test(rr)) return wV;
      const {
        address: mr,
        suffix: xr
      } = Wr.stripPunctuation ? function(rr) {
        let Wr = rr.length;
        for (; Wr > 0 && ".,;:!?)]}'".includes(rr[Wr - 1]);) Wr--;
        return {
          address: rr.slice(0, Wr),
          suffix: rr.slice(Wr)
        }
      }(rr) : {
        address: rr,
        suffix: ""
      };
      let Vr;
      try {
        Vr = new URL(mr)
      } catch (rr) {
        return wV + xr
      }
      const Zr = Vr.search.slice(1),
        dr = "" !== Vr.hash,
        Rr = function(rr) {
          const Wr = rr.slice(1),
            or = Wr.indexOf("?");
          return 0 > or ? {
            head: Wr,
            tail: null
          } : {
            head: Wr.slice(0, or),
            tail: Wr.slice(or + 1)
          }
        }(Vr.hash);
      if (mZ(Zr) || mZ(Rr.head) || mZ(null !== (or = Rr.tail) && void 0 !== or ? or : "")) return wV + xr;
      let gr = !1;
      (Vr.username || Vr.password) && (Vr.username = wV, Vr.password = "", gr = !0);
      const Xr = VZ(Zr, Wr.allowNestedUrls);
      Xr.changed && (Vr.search = Xr.serialized, gr = !0);
      const nr = ZZ(Rr.head, Wr.allowNestedUrls),
        Sr = null === Rr.tail ? null : (Er = Rr.tail, nr.lastFieldSensitive ? {
          value: "" === Er ? "" : wV,
          lastFieldSensitive: !0
        } : ZZ(Er, Wr.allowNestedUrls));
      var Er;
      const Br = null === Sr ? nr.value : `${nr.value}?${Sr.value}`;
      Br !== Vr.hash.slice(1) && (Vr.hash = Br, gr = !0);
      const Nr = dr ? null != Sr ? Sr : nr : Xr;
      return (gr ? nZ(Vr.toString()) : mr) + (Nr.lastFieldSensitive ? "" : xr)
    }

    function XZ(rr, Wr) {
      return rr.replace(eV, (or => function(rr, Wr) {
        const or = function(rr) {
          if (!rr.includes("://")) return [];
          const Wr = [...rr.matchAll(qV)].map((rr => rr.index)),
            or = [],
            mr = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let xr = 0,
            Vr = !1,
            Zr = "";
          for (let dr = 0; rr.length > dr && Wr.length > xr; dr++) {
            Wr[xr] === dr && (dr > 0 && "=" !== Zr && or.push(dr), xr++);
            const Rr = rr[dr];
            RZ(Rr, mr, Zr) ? (Zr = Rr, Vr = !0) : Vr && "=&".includes(Rr) && (Zr = Rr)
          }
          return or
        }(rr);
        if (0 === or.length) return gZ(rr, Wr);
        let mr = "",
          xr = 0;
        for (const Vr of or) mr += gZ(rr.slice(xr, Vr), Lx(Lx({}, Wr), {}, {
          stripPunctuation: !1
        })), xr = Vr;
        return mr + gZ(rr.slice(xr), Wr)
      }(or, Lx(Lx({}, Wr), {}, {
        stripPunctuation: Wr.stripPunctuation && or.length !== rr.length
      }))))
    }

    function nZ(rr) {
      return rr.replace(GV, wV)
    }

    function SZ(rr) {
      let Wr = 0,
        or = !1;
      for (let mr = rr.length - 1; mr >= 0; mr--) {
        let xr = rr.charCodeAt(mr) - 48;
        if (0 > xr || xr > 9) return !1;
        or && (xr *= 2, xr > 9 && (xr -= 9)), Wr += xr, or = !or
      }
      return Wr % 10 == 0
    }

    function EZ(rr) {
      const Wr = [];
      for (let Vr = jV.exec(rr); null !== Vr; Vr = jV.exec(rr)) Wr.push({
        digits: Vr[0],
        start: Vr.index,
        end: Vr.index + Vr[0].length
      });
      let or = "",
        mr = 0,
        xr = 0;
      for (; Wr.length > xr;) {
        let Vr = "",
          Zr = -1;
        for (let rr = xr; Wr.length > rr && (Vr += Wr[rr].digits, 19 >= Vr.length); rr++) Vr.length >= 13 && SZ(Vr) && (Zr = rr);
        0 > Zr ? xr++ : (or += rr.slice(mr, Wr[xr].start) + wV, mr = Wr[Zr].end, xr = Zr + 1)
      }
      return or + rr.slice(mr)
    }
    const BZ = {}.propertyIsEnumerable;

    function NZ(rr, Wr) {
      try {
        return DZ(rr, Wr, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (rr) {
        return []
      }
    }

    function UZ(rr, Wr, or, mr) {
      if (0 >= or.remainingNodes) return {
        stringValue: xx
      };
      if (or.remainingNodes--, ho(rr)) return {
        boolValue: rr
      };
      if ("bigint" == typeof rr) return function(rr, Wr) {
        const or = rr.toString(),
          mr = BigInt("9223372036854775808");
        return rr >= mr || -mr > rr ? (null == Wr || Wr.debug(`Attribute ${or} is outside the int64 range; encoding it as a string`), {
          stringValue: or
        }) : {
          intValue: or
        }
      }(rr, Wr);
      if ("number" == typeof rr) {
        if (!Number.isFinite(rr)) return {
          stringValue: String(rr)
        };
        if (Number.isInteger(rr)) {
          if (Number.isSafeInteger(rr)) return {
            intValue: String(rr)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(rr)
          };
          const or = BigInt(rr).toString();
          return rr >= 0x8000000000000000 || -0x8000000000000000 > rr ? (null == Wr || Wr.debug(`Attribute ${or} is outside the int64 range; encoding it as a string`), {
            stringValue: or
          }) : {
            intValue: or
          }
        }
        return {
          doubleValue: rr
        }
      }
      if ("string" == typeof rr) return {
        stringValue: Zx(rr)
      };
      if ("function" == typeof rr) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof rr) return {
        stringValue: String(rr)
      };
      if ("object" == typeof rr && null !== rr) {
        if (or.ancestors.has(rr)) return {
          stringValue: "[Circular]"
        };
        if (mr >= 20) return {
          stringValue: xx
        };
        if (rr instanceof Date) {
          const Wr = rr.getTime(),
            or = Number.isFinite(Wr) ? rr.toISOString() : String(rr);
          return {
            stringValue: "string" == typeof or ? Zx(or) : String(or)
          }
        }
        or.ancestors.add(rr);
        try {
          try {
            const xr = rr.toJSON;
            if ("function" == typeof xr) return UZ(xr.call(rr), Wr, or, mr + 1)
          } catch (rr) {}
          return Ko(rr) ? {
            arrayValue: {
              values: zZ(rr, Wr, or, mr + 1)
            }
          } : {
            kvlistValue: {
              values: DZ(rr, Wr, or, mr + 1)
            }
          }
        } finally {
          or.ancestors.delete(rr)
        }
      }
      return {
        stringValue: Zx(String(rr))
      }
    }

    function zZ(rr, Wr, or, mr) {
      const xr = [],
        Vr = Math.min(rr.length, 1e3);
      let Zr = 0;
      for (; Vr > Zr && or.remainingNodes > 0; Zr++) try {
        const Vr = Zr in rr ? rr[Zr] : void 0;
        if (wo(Vr)) continue;
        xr.push(UZ(Vr, Wr, or, mr))
      } catch (rr) {
        xr.push({
          stringValue: Vx
        })
      }
      return rr.length > Zr && xr.push({
        stringValue: xx
      }), xr
    }

    function DZ(rr, Wr, or, mr) {
      const xr = [];
      for (const Vr in rr)
        if (BZ.call(rr, Vr)) {
          if (!Vr) {
            null == Wr || Wr.debug("Dropping an attribute with an empty key");
            continue
          }
          if (xr.length >= 1e3 || 0 >= or.remainingNodes) {
            null == Wr || Wr.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const Zr = rr[Vr];
            if (fo(Zr) || ao(Zr)) continue;
            xr.push({
              key: Zx(Vr),
              value: UZ(Zr, Wr, or, mr)
            })
          } catch (rr) {
            xr.push({
              key: Zx(Vr),
              value: {
                stringValue: Vx
              }
            })
          }
        } return xr
    }

    function pZ(rr, Wr, or) {
      return Lx(Lx(Lx(Lx({}, dx({}, rr.resourceAttributes)), {}, {
        "service.name": rr.serviceName || "unknown_service"
      }, rr.environment && {
        "deployment.environment": rr.environment
      }), rr.serviceVersion && {
        "service.version": rr.serviceVersion
      }), {}, {
        "telemetry.sdk.name": Wr,
        "telemetry.sdk.version": or
      })
    }
    const KZ = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function LZ(rr, Wr) {
      const or = dx({}, rr),
        mr = {};
      for (const xr of KZ)({}).hasOwnProperty.call(or, xr) && (mr[xr] = or[xr], delete or[xr]);
      return [...NZ(or, Wr), ...NZ(mr, Wr)]
    }
    const lZ = {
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
      QZ = {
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
      FZ = QZ.info;

    function aZ(rr) {
      try {
        return Zx(String(rr))
      } catch (rr) {
        return Vx
      }
    }

    function CZ(rr, Wr, or, mr) {
      const xr = rr.level || "info",
        {
          text: Vr,
          number: Zr
        } = QZ[xr] || FZ,
        dr = function() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(rr) + "000000"
        }(Oo(mr) ? mr : void 0),
        Rr = {};
      Wr.distinctId && (Rr.posthogDistinctId = Wr.distinctId), Wr.sessionId && (Rr.sessionId = Wr.sessionId), Wr.windowId && (Rr["window.id"] = Wr.windowId), wo(Wr.sessionStartTimestamp) || (Rr.sessionStartTimestamp = String(Wr.sessionStartTimestamp)), wo(Wr.lastActivityTimestamp) || (Rr.lastActivityTimestamp = String(Wr.lastActivityTimestamp)), Wr.currentUrl && (Rr["url.full"] = Wr.currentUrl), Wr.screenName && (Rr["screen.name"] = Wr.screenName), Wr.appState && (Rr["app.state"] = Wr.appState), Wr.activeFeatureFlags && Wr.activeFeatureFlags.length > 0 && (Rr.feature_flags = Wr.activeFeatureFlags);
      const gr = Lx({}, Rr),
        Xr = rr.attributes;
      if (Xr) {
        let rr = [];
        try {
          rr = Object.keys(Xr)
        } catch (Wr) {
          rr = []
        }
        for (const or of rr) {
          let rr;
          try {
            rr = Xr[or]
          } catch (Wr) {
            rr = Vx
          }
          Object.defineProperty(gr, or, {
            value: rr,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const nr = {
        timeUnixNano: dr,
        observedTimeUnixNano: dr,
        severityNumber: Zr,
        severityText: Vr,
        body: {
          stringValue: aZ(rr.body)
        },
        attributes: NZ(gr, or)
      };
      return rr.trace_id && (nr.traceId = rr.trace_id), rr.span_id && (nr.spanId = rr.span_id), ao(rr.trace_flags) || (nr.flags = rr.trace_flags), nr
    }

    function AZ(rr, Wr, or) {
      return pZ(rr, Wr, or)
    }

    function fZ(rr, Wr, or, mr) {
      return {
        resourceLogs: [{
          resource: {
            attributes: LZ(Wr)
          },
          scopeLogs: [{
            scope: {
              name: or,
              version: mr
            },
            logRecords: rr
          }]
        }]
      }
    }
    var wZ = class {
      constructor(rr) {
        this._onFire = rr, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(rr) {
        this.clear(), this._firesAt = Date.now() + rr, this._timer = Nx((() => {
          this._timer = void 0, this._onFire()
        }), rr)
      }
      armNoEarlierThan(rr) {
        this._timer && Date.now() + rr <= this._firesAt || this.arm(rr)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function OZ() {
      return .75 + .5 * Math.random()
    }

    function kZ(rr, Wr, or, mr) {
      const xr = Math.min(Math.max(0, Wr - 1), 6),
        Vr = rr * Math.pow(2, xr);
      return Math.round((void 0 === mr ? Vr : Math.min(Vr, Math.max(mr, rr))) * or)
    }
    var hZ = class {
      constructor(rr, Wr, or, mr, xr) {
        let Vr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          Zr = arguments.length > 6 ? arguments[6] : void 0;
        var dr;
        this._instance = rr, this._config = Wr, this._logger = or, this._getContext = mr, this._onReady = xr, this._waitForStoragePersist = Vr, this._scopeName = Zr, this._flushTimer = new wZ((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new gx, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = Wr.maxBufferSize, this._maxQueueSize = Math.max(null !== (dr = Wr.maxQueueSize) && void 0 !== dr ? dr : Wr.maxBufferSize, Wr.maxBufferSize), this._flushIntervalMs = Wr.flushIntervalMs, this._maxBatchRecordsPerPost = Wr.maxBatchRecordsPerPost, this._rateCapWindowMs = Wr.rateCapWindowMs, this._maxLogsPerInterval = Wr.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(go.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(rr, Wr) {
        var or;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == rr ? void 0 : rr.body)) return;
        const mr = this._runBeforeSend(rr);
        if (null === mr) return;
        if (!mr.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const xr = {
          record: CZ(mr, null !== (or = null == Wr ? void 0 : Wr.context) && void 0 !== or ? or : this._getContext(), this._logger, null == Wr ? void 0 : Wr.occurredAtMs)
        };
        this._onReady((() => this._enqueue(xr)))
      }
      _runBeforeSend(rr) {
        const Wr = this._config.beforeSend;
        if (!Wr) return rr;
        const or = Ko(Wr) ? Wr : [Wr];
        let mr = rr;
        for (const xr of or) try {
          const rr = xr(mr);
          if (!rr) return this._logger.info("Log was rejected in beforeSend function"), null;
          mr = rr
        } catch (rr) {
          return this._logger.error("Error in beforeSend function for log:", rr), null
        }
        return mr
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const rr = Date.now(),
          Wr = rr - this._intervalWindowStart;
        return this._rateCapWindowMs > Wr && Wr >= 0 || (this._intervalWindowStart = rr, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var rr = this;
        return uo((function*() {
          if (!rr._instance.isDisabled) return rr._flushPromise || (rr._flushPromise = rr._flushInner().finally((() => {
            rr._flushPromise = null
          }))), rr._flushPromise
        }))()
      }
      _flushInner() {
        var rr = this;
        return uo((function*() {
          var Wr;
          rr._flushTimer.clear();
          let or = null !== (Wr = rr._instance.getPersistedProperty(go.LogsQueue)) && void 0 !== Wr ? Wr : [];
          if (0 === or.length) return;
          const mr = or.length;
          let xr = 0;
          for (; or.length > 0 && mr > xr;) {
            var Vr, Zr;
            const Wr = rr._queueGeneration;
            rr._evictedSinceAdvance = 0;
            const mr = Math.min(or.length, rr._maxBatchRecordsPerPost),
              dr = or.slice(0, mr),
              Rr = fZ(dr.map((rr => rr.record)), rr._buildResourceAttributes(), null !== (Vr = rr._scopeName) && void 0 !== Vr ? Vr : rr._instance.getLibraryId(), rr._instance.getLibraryVersion()),
              gr = yield rr._instance._sendLogsBatch(Rr);
            if (rr._queueGeneration !== Wr) return;
            if ("too-large" === gr.kind && dr.length > 1) rr._maxBatchRecordsPerPost = Math.max(1, Math.floor(dr.length / 2)), rr._logger.warn(`Logs batch of size ${dr.length} was too large for the ingestion endpoint, reducing batch size to ${rr._maxBatchRecordsPerPost}`);
            else {
              if (rr._retryAfter.record(gr), rr._flushTimer.pending && rr._flushTimer.arm(Math.max(rr._flushIntervalMs, rr._retryAfter.remainingMs())), "retry-later" === gr.kind) throw gr.error;
              if ("too-large" === gr.kind ? rr._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === gr.kind && rr._config.maxBatchRecordsPerPost > rr._maxBatchRecordsPerPost && (rr._maxBatchRecordsPerPost = Math.min(rr._config.maxBatchRecordsPerPost, rr._maxBatchRecordsPerPost + 1)), yield rr._persistQueueAdvance(dr.length), or = null !== (Zr = rr._instance.getPersistedProperty(go.LogsQueue)) && void 0 !== Zr ? Zr : [], xr += dr.length, "fatal" === gr.kind) throw gr.error
            }
          }
        }))()
      }
      _persistQueueAdvance(rr) {
        var Wr = this;
        return uo((function*() {
          var or;
          const mr = Math.max(0, rr - Wr._evictedSinceAdvance),
            xr = null !== (or = Wr._instance.getPersistedProperty(go.LogsQueue)) && void 0 !== or ? or : [];
          Wr._instance.setPersistedProperty(go.LogsQueue, xr.slice(mr)), yield Wr._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return AZ(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(rr) {
        var Wr;
        if (this._instance.optedOut) return;
        const or = null !== (Wr = this._instance.getPersistedProperty(go.LogsQueue)) && void 0 !== Wr ? Wr : [];
        this._maxQueueSize > or.length || (or.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), or.push(rr), this._instance.setPersistedProperty(go.LogsQueue, or), this._maxBufferSize > or.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(kZ(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const rr = this._instance.getPersistedProperty(go.LogsQueue);
        return !!rr && rr.length > 0
      }
      shutdown(rr) {
        var Wr = this;
        return uo((function*() {
          Wr._flushTimer.clear();
          const or = Wr.flush().catch((() => {}));
          void 0 !== rr ? yield Ux(or, rr): yield or
        }))()
      }
      flushWithTimeout(rr) {
        var Wr = this;
        return uo((function*() {
          const or = Wr.flush();
          yield Ux(or, rr, (() => {
            or.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (rr => {
          this._consecutiveFlushFailures++, this._flushJitter = OZ(), this._logger.error("PostHog logs flush failed:", rr)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const cZ = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function bZ(rr) {
      return String(rr) + "000000"
    }

    function GZ(rr, Wr, or, mr) {
      let xr = "";
      return mr && (xr = Object.keys(mr).sort().map((rr => `${JSON.stringify(rr)}:${JSON.stringify(mr[rr])}`)).join(",")), `${rr}\0${Wr}\0${null!=or?or:""}\0${xr}`
    }
    var tZ = class {
      constructor(rr, Wr, or) {
        this._instance = rr, this._config = Wr, this._logger = or, this._series = new Map, this._flushTimer = new wZ((() => this.flush().catch((rr => {
          this._logger.error("Metrics flush failed:", rr)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new gx, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          or = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: rr,
          type: "count",
          value: Wr,
          unit: null == or ? void 0 : or.unit,
          attributes: null == or ? void 0 : or.attributes
        })
      }
      gauge(rr, Wr, or) {
        this._capture({
          name: rr,
          type: "gauge",
          value: Wr,
          unit: null == or ? void 0 : or.unit,
          attributes: null == or ? void 0 : or.attributes
        })
      }
      histogram(rr, Wr, or) {
        this._capture({
          name: rr,
          type: "histogram",
          value: Wr,
          unit: null == or ? void 0 : or.unit,
          attributes: null == or ? void 0 : or.attributes
        })
      }
      flush() {
        var rr = this;
        const Wr = this._flushPromise,
          or = function() {
            var or = uo((function*() {
              Wr && (yield Wr.catch((() => {}))), yield rr._doFlush()
            }));
            return function() {
              return or.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === or && (this._flushPromise = null)
          }));
        return this._flushPromise = or, or
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const rr = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(rr)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(rr) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const Wr = this._runBeforeSend(rr);
        if (null === Wr) return;
        if (!Wr.name || "string" != typeof Wr.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof Wr.value || !Number.isFinite(Wr.value)) return void this._logger.warn(`Dropping metric '${Wr.name}': value must be a finite number`);
        if ("count" === Wr.type && 0 > Wr.value) return void this._logger.warn(`Dropping count '${Wr.name}': counters are monotonic, value must be >= 0`);
        let or, mr;
        try {
          or = Wr.attributes ? Lx({}, Wr.attributes) : void 0, mr = GZ(Wr.type, Wr.name, Wr.unit, or)
        } catch (rr) {
          return void this._logger.warn(`Dropping metric '${Wr.name}': attributes could not be serialized`, rr)
        }
        let xr = this._series.get(mr);
        if (!xr) {
          if (!this._admitNewSeries()) return;
          xr = {
            name: Wr.name,
            type: Wr.type,
            unit: Wr.unit,
            attributes: or,
            windowStartMs: Date.now()
          }, this._series.set(mr, xr)
        }
        const Vr = this._typeByName.get(Wr.name);
        void 0 === Vr ? this._typeByName.set(Wr.name, Wr.type) : Vr === Wr.type || this._typeCollisionWarned.has(Wr.name) || (this._typeCollisionWarned.add(Wr.name), this._logger.warn(`Metric name '${Wr.name}' is already used as a ${Vr}; recording it as a ${Wr.type} too will blend both series in charts. Use a distinct name.`)), this._fold(xr, Wr.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(rr, Wr) {
        switch (rr.type) {
          case "count":
            var or;
            rr.total = (null !== (or = rr.total) && void 0 !== or ? or : 0) + Wr;
            break;
          case "gauge":
            rr.last = Wr;
            break;
          case "histogram": {
            rr.hist || (rr.hist = {
              count: 0,
              sum: 0,
              min: Wr,
              max: Wr,
              bucketCounts: new Array(cZ.length + 1).fill(0)
            });
            const or = rr.hist;
            or.count += 1, or.sum += Wr, or.min = Math.min(or.min, Wr), or.max = Math.max(or.max, Wr), or.bucketCounts[function(rr, Wr) {
              for (let or = 0; Wr.length > or; or++)
                if (Wr[or] >= rr) return or;
              return Wr.length
            }(Wr, cZ)] += 1;
            break
          }
        }
      }
      _runBeforeSend(rr) {
        const Wr = this._config.beforeSend;
        if (!Wr) return rr;
        const or = Ko(Wr) ? Wr : [Wr];
        let mr = rr;
        for (const xr of or) try {
          const rr = xr(mr);
          if (!rr) return this._logger.info("Metric was rejected in beforeSend function"), null;
          mr = rr
        } catch (rr) {
          return this._logger.error("Error in beforeSend function for metric:", rr), null
        }
        return mr
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(kZ(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var rr = this;
        return uo((function*() {
          if (rr._flushTimer.clear(), 0 === rr._series.size) return;
          const Wr = rr._series;
          rr._series = new Map, rr._seriesCapWarned = !1, rr._typeByName = new Map, rr._typeCollisionWarned = new Set;
          const or = rr._generation,
            mr = yield rr._instance._sendMetricsBatch(rr._buildPayload(Wr));
          if (or === rr._generation) switch (rr._retryAfter.record(mr), "retry-later" === mr.kind ? (rr._consecutiveFlushFailures++, rr._flushJitter = OZ()) : (rr._consecutiveFlushFailures = 0, rr._flushJitter = 1), rr._flushTimer.pending && rr._flushTimer.arm(rr._nextFlushDelay()), mr.kind) {
            case "ok":
              return;
            case "retry-later":
              return rr._mergeWindowBack(Wr), void rr._flushTimer.armNoEarlierThan(rr._nextFlushDelay());
            case "too-large":
              return void rr._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void rr._logger.error("Failed to send metrics batch:", mr.error)
          }
        }))()
      }
      _buildPayload(rr) {
        return Wr = this._buildMetrics(rr), or = function(rr, Wr, or) {
          return pZ(rr, Wr, or)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), mr = this._instance.getLibraryId(), xr = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: LZ(or)
            },
            scopeMetrics: [{
              scope: {
                name: mr,
                version: xr
              },
              metrics: Wr
            }]
          }]
        };
        var Wr, or, mr, xr
      }
      _buildMetrics(rr) {
        const Wr = bZ(Date.now()),
          or = new Map;
        for (const Zr of rr.values()) {
          var mr;
          const rr = GZ(Zr.type, Zr.name, Zr.unit, void 0);
          let dr = or.get(rr);
          dr || (dr = Lx({
            name: Zr.name
          }, Zr.unit && {
            unit: Zr.unit
          }), "count" === Zr.type ? dr.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === Zr.type ? dr.gauge = {
            dataPoints: []
          } : dr.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, or.set(rr, dr));
          const Rr = NZ(null !== (mr = Zr.attributes) && void 0 !== mr ? mr : {}, this._logger),
            gr = bZ(Zr.windowStartMs);
          if ("count" === Zr.type) {
            var xr;
            const rr = {
              attributes: Rr,
              startTimeUnixNano: gr,
              timeUnixNano: Wr,
              asDouble: null !== (xr = Zr.total) && void 0 !== xr ? xr : 0
            };
            dr.sum.dataPoints.push(rr)
          } else if ("gauge" === Zr.type) {
            var Vr;
            const rr = {
              attributes: Rr,
              timeUnixNano: Wr,
              asDouble: null !== (Vr = Zr.last) && void 0 !== Vr ? Vr : 0
            };
            dr.gauge.dataPoints.push(rr)
          } else Zr.hist && dr.histogram.dataPoints.push({
            attributes: Rr,
            startTimeUnixNano: gr,
            timeUnixNano: Wr,
            count: Zr.hist.count,
            sum: Zr.hist.sum,
            min: Zr.hist.min,
            max: Zr.hist.max,
            bucketCounts: Zr.hist.bucketCounts,
            explicitBounds: cZ
          })
        }
        return Array.from(or.values())
      }
      _mergeWindowBack(rr) {
        for (const [mr, xr] of rr) {
          const rr = this._series.get(mr);
          if (rr) switch (rr.windowStartMs = Math.min(rr.windowStartMs, xr.windowStartMs), rr.type) {
            case "count":
              var Wr, or;
              rr.total = (null !== (Wr = rr.total) && void 0 !== Wr ? Wr : 0) + (null !== (or = xr.total) && void 0 !== or ? or : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (xr.hist)
                if (rr.hist) {
                  rr.hist.count += xr.hist.count, rr.hist.sum += xr.hist.sum, rr.hist.min = Math.min(rr.hist.min, xr.hist.min), rr.hist.max = Math.max(rr.hist.max, xr.hist.max);
                  for (let Wr = 0; rr.hist.bucketCounts.length > Wr; Wr++) rr.hist.bucketCounts[Wr] += xr.hist.bucketCounts[Wr]
                } else rr.hist = xr.hist
          } else this._admitNewSeries() && this._series.set(mr, xr)
        }
      }
    };
    const eZ = function(rr) {
        let {
          debugEnabled: Wr
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const or = {
          _log(or) {
            let mr;
            try {
              mr = typeof window > "u" ? void 0 : window
            } catch (rr) {
              return
            }
            for (var Vr = arguments.length, Zr = new Array(Vr > 1 ? Vr - 1 : 0), dr = 1; dr < Vr; dr++) Zr[dr - 1] = arguments[dr];
            mr && (xr.DEBUG || mr.POSTHOG_DEBUG || Wr) && !ao(mr.console) && mr.console && ("__rrweb_original__" in mr.console[or] ? mr.console[or].__rrweb_original__ : mr.console[or])(rr, ...Zr)
          },
          debug() {
            for (var rr = arguments.length, Wr = new Array(rr), mr = 0; mr < rr; mr++) Wr[mr] = arguments[mr];
            or._log("debug", ...Wr)
          },
          info() {
            for (var rr = arguments.length, Wr = new Array(rr), mr = 0; mr < rr; mr++) Wr[mr] = arguments[mr];
            or._log("log", ...Wr)
          },
          warn() {
            for (var rr = arguments.length, Wr = new Array(rr), mr = 0; mr < rr; mr++) Wr[mr] = arguments[mr];
            or._log("warn", ...Wr)
          },
          error() {
            for (var rr = arguments.length, Wr = new Array(rr), mr = 0; mr < rr; mr++) Wr[mr] = arguments[mr];
            or._log("error", ...Wr)
          },
          critical() {
            for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
            console.error(rr, ...or)
          },
          uninitializedWarning(rr) {
            or.error(`You must initialize PostHog before calling ${rr}`)
          },
          createLogger: (Wr, or) => eZ(`${rr} ${Wr}`, or)
        };
        return or
      },
      IZ = eZ("[PostHog.js]"),
      vZ = IZ.createLogger;

    function MZ(rr, Wr) {
      Ko(rr) && rr.forEach(Wr)
    }

    function JZ(rr, Wr) {
      if (!wo(rr))
        if (Ko(rr)) rr.forEach(Wr);
        else if ((rr => rr instanceof FormData)(rr)) rr.forEach(((rr, or) => Wr(rr, or)));
      else
        for (const or in rr) Do.call(rr, or) && Wr(rr[or], or)
    }
    const qZ = function(rr) {
      for (var Wr = arguments.length, or = new Array(Wr > 1 ? Wr - 1 : 0), mr = 1; mr < Wr; mr++) or[mr - 1] = arguments[mr];
      for (const xr of or)
        for (const Wr in xr) void 0 !== xr[Wr] && (rr[Wr] = xr[Wr]);
      return rr
    };

    function HZ(rr) {
      const Wr = Object.keys(rr);
      let or = Wr.length;
      const mr = new Array(or);
      for (; or--;) mr[or] = [Wr[or], rr[Wr[or]]];
      return mr
    }
    const uZ = function(rr) {
        return function() {
          try {
            for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
            return rr.apply(this, or)
          } catch (rr) {
            IZ.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), IZ.critical(rr)
          }
        }
      },
      TZ = function(rr) {
        const Wr = {};
        return JZ(rr, (function(rr, or) {
          (Co(rr) && rr.length > 0 || Oo(rr)) && (Wr[or] = rr)
        })), Wr
      };

    function YZ(rr) {
      const Wr = Lx({}, rr);
      for (const or of ["name", "message", "stack", "cause", "errors"]) try {
        or in rr && (Wr[or] = rr[or])
      } catch (rr) {}
      return Wr
    }
    const sZ = ["herokuapp.com", "vercel.app", "netlify.app"];

    function yZ(rr) {
      const Wr = null == rr ? void 0 : rr.hostname;
      if (!Co(Wr)) return !1;
      const or = Wr.split(".").slice(-2).join(".");
      for (const mr of sZ)
        if (or === mr) return !1;
      return !0
    }

    function iZ(rr, Wr, or, mr) {
      const {
        capture: xr = !1,
        passive: Vr = !0
      } = null != mr ? mr : {};
      null == rr || rr.addEventListener(Wr, or, {
        capture: xr,
        passive: Vr
      })
    }

    function PZ(rr) {
      return "ph_toolbar_internal" === rr.name
    }
    const jZ = rr => {
      if (jW) {
        try {
          const Wr = rr + "=",
            or = jW.cookie.split(";").filter((rr => rr.length));
          for (let rr = 0; or.length > rr; rr++) {
            let mr = or[rr];
            for (;
              " " == mr.charAt(0);) mr = mr.substring(1, mr.length);
            if (0 === mr.indexOf(Wr)) return decodeURIComponent(mr.substring(Wr.length, mr.length))
          }
        } catch (rr) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(rr) {
      return 0 > rr ? Math.ceil(rr) : Math.floor(rr)
    }), Number.isInteger || (Number.isInteger = function(rr) {
      return Oo(rr) && isFinite(rr) && Math.floor(rr) === rr
    });
    var rd = class rr {
        constructor(rr) {
          if (this.bytes = rr, 16 !== rr.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(Wr, or, mr, xr) {
          if (!Number.isInteger(Wr) || !Number.isInteger(or) || !Number.isInteger(mr) || !Number.isInteger(xr) || 0 > Wr || 0 > or || 0 > mr || 0 > xr || Wr > 0xffffffffffff || or > 4095 || mr > 1073741823 || xr > 4294967295) throw new RangeError("invalid field value");
          const Vr = new Uint8Array(16);
          return Vr[0] = Wr / Math.pow(2, 40), Vr[1] = Wr / Math.pow(2, 32), Vr[2] = Wr / Math.pow(2, 24), Vr[3] = Wr / Math.pow(2, 16), Vr[4] = Wr / 256, Vr[5] = Wr, Vr[6] = 112 | or >>> 8, Vr[7] = or, Vr[8] = 128 | mr >>> 24, Vr[9] = mr >>> 16, Vr[10] = mr >>> 8, Vr[11] = mr, Vr[12] = xr >>> 24, Vr[13] = xr >>> 16, Vr[14] = xr >>> 8, Vr[15] = xr, new rr(Vr)
        }
        toString() {
          let rr = "";
          for (let Wr = 0; this.bytes.length > Wr; Wr++) rr = rr + (this.bytes[Wr] >>> 4).toString(16) + (15 & this.bytes[Wr]).toString(16), 3 !== Wr && 5 !== Wr && 7 !== Wr && 9 !== Wr || (rr += "-");
          if (36 !== rr.length) throw new Error("Invalid UUIDv7 was generated");
          return rr
        }
        clone() {
          return new rr(this.bytes.slice(0))
        }
        equals(rr) {
          return 0 === this.compareTo(rr)
        }
        compareTo(rr) {
          for (let Wr = 0; 16 > Wr; Wr++) {
            const or = this.bytes[Wr] - rr.bytes[Wr];
            if (0 !== or) return Math.sign(or)
          }
          return 0
        }
      },
      Wd = class {
        generate() {
          const rr = this.generateOrAbort();
          if (!ao(rr)) return rr;
          {
            this._timestamp = 0;
            const rr = this.generateOrAbort();
            if (ao(rr)) throw new Error("Could not generate UUID after timestamp reset");
            return rr
          }
        }
        generateOrAbort() {
          const rr = (() => {
            const rr = Date.now();
            return Oo(rr) && isFinite(rr) ? Math.min(Math.max(Math.floor(rr), 0), 0xffffffffffff) : 0
          })();
          if (rr > this._timestamp) this._timestamp = rr, this._resetCounter();
          else {
            if (this._timestamp >= rr + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return rd.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new md
        }
      };
    let od = rr => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let Wr = 0; rr.length > Wr; Wr++) rr[Wr] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return rr
    };
    yW && !ao(yW.crypto) && crypto.getRandomValues && (od = rr => crypto.getRandomValues(rr));
    var md = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (od(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let xd;
    const Vd = () => Zd().toString(),
      Zd = () => (xd || (xd = new Wd)).generate();
    let dd = "";
    const Rd = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let gd = null;
    const Xd = {
      _is_supported() {
        if (!fo(gd)) return gd;
        if (gd = !1, jW) try {
          const rr = `__ph_cookie_support_${Vd()}`;
          Xd._set(rr, "xyz"), gd = '"xyz"' === jZ(rr), Xd._remove(rr)
        } catch (mr) {
          gd = !1
        }
        return gd
      },
      _error(rr) {
        IZ.error("cookieStore error: " + rr)
      },
      _get: jZ,
      _parse(rr) {
        let Wr;
        try {
          Wr = JSON.parse(Xd._get(rr)) || {}
        } catch (rr) {}
        return Wr
      },
      _set(rr, Wr, or, mr, xr) {
        if (!jW) return !1;
        try {
          let Vr = "",
            Zr = "";
          const dr = function(rr, Wr) {
            if (Wr) {
              let Wr = function(rr) {
                let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jW;
                if (dd) return dd;
                if (!Wr) return "";
                if (["localhost", "127.0.0.1"].includes(rr)) return "";
                const or = rr.split(".");
                let mr = Math.min(or.length, 8);
                const xr = "dmn_chk_" + Vd();
                for (; !dd && mr--;) {
                  const rr = or.slice(mr).join("."),
                    Vr = xr + "=1;domain=." + rr + ";path=/";
                  Wr.cookie = Vr + ";max-age=3", Wr.cookie.includes(xr) && (Wr.cookie = Vr + ";max-age=0", dd = rr)
                }
                return dd
              }(rr);
              if (!Wr) {
                const or = (rr => {
                  const Wr = rr.match(Rd);
                  return Wr ? Wr[0] : ""
                })(rr);
                or !== Wr && IZ.info("Warning: cookie subdomain discovery mismatch", or, Wr), Wr = or
              }
              return Wr ? "; domain=." + Wr : ""
            }
            return ""
          }(jW.location.hostname, mr);
          if (or) {
            const rr = new Date;
            rr.setTime(rr.getTime() + 864e5 * or), Vr = "; expires=" + rr.toUTCString()
          }
          xr && (Zr = "; secure");
          const Rr = rr + "=" + encodeURIComponent(JSON.stringify(Wr)) + Vr + "; SameSite=Lax; path=/" + dr + Zr;
          return Rr.length > 3686.4 && IZ.warn("cookieStore warning: large cookie, len=" + Rr.length), jW.cookie = Rr, !0
        } catch (rr) {
          return !1
        }
      },
      _remove(rr, Wr) {
        if ((null == jW ? void 0 : jW.cookie) && (!Wr || !fo(jZ(rr)))) try {
          Xd._set(rr, "", -1, Wr)
        } catch (rr) {
          return
        }
      }
    };
    let nd = null;
    const Sd = {
        _is_supported() {
          if (!fo(nd)) return nd;
          let rr = !0;
          if (ao(yW)) rr = !1;
          else try {
            const Wr = "__mplssupport__";
            Sd._set(Wr, "xyz"), '"xyz"' !== Sd._get(Wr) && (rr = !1), Sd._remove(Wr)
          } catch (xr) {
            rr = !1
          }
          return rr || IZ.error("localStorage unsupported; falling back to cookie store"), nd = rr, rr
        },
        _error(rr) {
          IZ.error("localStorage error: " + rr)
        },
        _get(rr) {
          try {
            return null == yW ? void 0 : yW.localStorage.getItem(rr)
          } catch (rr) {
            Sd._error(rr)
          }
          return null
        },
        _parse(rr) {
          try {
            return JSON.parse(Sd._get(rr)) || {}
          } catch (rr) {}
          return null
        },
        _set(rr, Wr) {
          try {
            return null == yW || yW.localStorage.setItem(rr, JSON.stringify(Wr)), !0
          } catch (rr) {
            Sd._error(rr)
          }
          return !1
        },
        _remove(rr) {
          try {
            null == yW || yW.localStorage.removeItem(rr)
          } catch (rr) {
            Sd._error(rr)
          }
        }
      },
      Ed = [Nr, dr, Er, Rr, Dr, nr, Xr, gr, Ur],
      Bd = [Fr, Qr, Pr, jr, FW, QW, wr, DW],
      Nd = rr => rr + "_cpm",
      Ud = ["__proto__", "constructor", "prototype"],
      zd = rr => {
        if (!Qo(rr)) return {};
        const Wr = {};
        return Object.keys(rr).forEach((or => {
          -1 === Ud.indexOf(or) && (Wr[or] = rr[or])
        })), Wr
      },
      Dd = function(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const or = {};
        return [...Bd, ...Wr].forEach((Wr => {
          const mr = rr[Wr];
          ao(mr) || fo(mr) || "" === mr || (or[Wr] = mr)
        })), or
      },
      pd = rr => {
        let Wr = 5381,
          or = 2166136261;
        for (let mr = 0; rr.length > mr; mr++) {
          const xr = rr.charCodeAt(mr);
          Wr = 33 * Wr ^ xr, or = Math.imul(or ^ xr, 16777619)
        }
        return rr.length.toString(36) + "." + (Wr >>> 0).toString(36) + "." + (or >>> 0).toString(36)
      },
      Kd = (rr, Wr) => ({
        p: Wr,
        f: pd(JSON.stringify(rr))
      }),
      Ld = (rr, Wr) => {
        if (!Wr) return {
          properties: [],
          isValid: !1
        };
        try {
          const or = Xd._parse(Nd(rr)),
            mr = (null == or ? void 0 : or.f) === pd(Wr) && Ko(or.p);
          return {
            properties: mr ? or.p : [],
            isValid: mr
          }
        } catch (rr) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      ld = (rr, Wr) => Wr + "|" + (Xd._get(Nd(rr)) || ""),
      Qd = {},
      Fd = {
        _is_supported: () => !0,
        _error(rr) {
          IZ.error("memoryStorage error: " + rr)
        },
        _get: rr => rr in Qd ? Qd[rr] : null,
        _parse: rr => rr in Qd ? Qd[rr] : null,
        _set: (rr, Wr) => (Qd[rr] = Wr, !0),
        _remove(rr) {
          delete Qd[rr]
        }
      };
    let Cd = null;
    const Ad = {
      _is_supported() {
        if (!fo(Cd)) return Cd;
        if (Cd = !0, ao(yW)) Cd = !1;
        else try {
          const rr = "__support__";
          Ad._set(rr, "xyz"), '"xyz"' !== Ad._get(rr) && (Cd = !1), Ad._remove(rr)
        } catch (mr) {
          Cd = !1
        }
        return Cd
      },
      _error(rr) {
        IZ.error("sessionStorage error: ", rr)
      },
      _get(rr) {
        try {
          return null == yW ? void 0 : yW.sessionStorage.getItem(rr)
        } catch (rr) {
          Ad._error(rr)
        }
        return null
      },
      _parse(rr) {
        try {
          return JSON.parse(Ad._get(rr)) || null
        } catch (rr) {}
        return null
      },
      _set(rr, Wr) {
        try {
          return null == yW || yW.sessionStorage.setItem(rr, JSON.stringify(Wr)), !0
        } catch (rr) {
          Ad._error(rr)
        }
        return !1
      },
      _remove(rr) {
        try {
          null == yW || yW.sessionStorage.removeItem(rr)
        } catch (rr) {
          Ad._error(rr)
        }
      }
    };
    var fd = class {
      constructor(rr) {
        this._instance = rr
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
      optInOut(rr) {
        this.Mxr._set(this._storageKey, rr ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.Mxr._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: rr,
          opt_out_capturing_cookie_prefix: Wr,
          consent_persistence_name: or
        } = this._instance.config;
        return or || (Wr ? Wr + rr : "__ph_opt_in_out_" + rr)
      }
      get _storedConsent() {
        const rr = this.Mxr._get(this._storageKey);
        return Jo(rr) ? 1 : Eo(qo, rr) ? 0 : -1
      }
      get Mxr() {
        const rr = this._config.opt_out_capturing_persistence_type,
          Wr = "localStorage" === rr ? Sd : Xd,
          or = Wr._is_supported() ? Wr : Fd;
        if (!this._persistentStore || this._persistentStore !== or) {
          this._persistentStore = or;
          const Wr = "localStorage" === rr ? Xd : Sd;
          Wr._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(Jo(Wr._get(this._storageKey))), Wr._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == PW ? void 0 : PW.doNotTrack, null == PW ? void 0 : PW.msDoNotTrack, Ro.doNotTrack, null == PW ? void 0 : PW.globalPrivacyControl].some((rr => Jo(rr)))
      }
    };

    function wd(rr, Wr) {
      var or;
      const mr = null == rr || null === (or = rr.config) || void 0 === or ? void 0 : or.get_current_url;
      if (!Lo(mr)) return Wr;
      try {
        const rr = mr(Wr);
        return Co(rr) && rr ? rr : Wr
      } catch (rr) {
        return IZ.error("Error in get_current_url, falling back to window.location.href", rr), Wr
      }
    }

    function Od(rr) {
      var Wr;
      return rr instanceof Element && ("__POSTHOG_TOOLBAR__" === rr.id || !!(null === (Wr = rr.closest) || void 0 === Wr ? void 0 : Wr.call(rr, ".toolbar-global-fade-container")))
    }

    function kd(rr) {
      return !!rr && 1 === rr.nodeType
    }

    function hd(rr, Wr) {
      return !!rr && !!rr.tagName && rr.tagName.toLowerCase() === Wr.toLowerCase()
    }

    function cd(rr) {
      return !!rr && 3 === rr.nodeType
    }

    function bd(rr) {
      return !!rr && 11 === rr.nodeType && kd(rr.host)
    }

    function Gd(rr) {
      return rr ? Bo(rr).split(/\s+/) : []
    }

    function td(rr, Wr) {
      const or = function(rr) {
        var Wr;
        const or = null == yW || null === (Wr = yW.location) || void 0 === Wr ? void 0 : Wr.href;
        return ao(or) ? void 0 : wd(rr, or)
      }(Wr);
      return !!(or && rr && rr.some((rr => or.match(rr))))
    }

    function ed(rr) {
      let Wr = "";
      switch (typeof rr.className) {
        case "string":
          Wr = rr.className;
          break;
        case "object":
          Wr = (rr.className && "baseVal" in rr.className ? rr.className.baseVal : null) || rr.getAttribute("class") || "";
          break;
        default:
          Wr = ""
      }
      return Gd(Wr)
    }

    function Id(rr) {
      return wo(rr) ? null : Bo(rr).split(/(\s+)/).filter((rr => zR(rr))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function vd(rr) {
      let Wr = "";
      return RR(rr) && !gR(rr) && rr.childNodes && rr.childNodes.length && JZ(rr.childNodes, (function(rr) {
        var or;
        cd(rr) && rr.textContent && (Wr += null !== (or = Id(rr.textContent)) && void 0 !== or ? or : "")
      })), Bo(Wr)
    }

    function Md(rr) {
      var Wr;
      return ao(rr.target) ? rr.srcElement || null : (null === (Wr = rr.target) || void 0 === Wr ? void 0 : Wr.shadowRoot) ? rr.composedPath()[0] || null : rr.target || null
    }
    const Jd = ["a", "button", "form", "input", "select", "textarea", "label"];

    function qd(rr, Wr) {
      const or = rr.matches || rr.matchesSelector || rr.msMatchesSelector || rr.mozMatchesSelector || rr.webkitMatchesSelector || rr.oMatchesSelector;
      try {
        return !!or && or.call(rr, Wr)
      } catch (rr) {
        return !1
      }
    }

    function Hd(rr, Wr) {
      if (ao(Wr)) return !0;
      for (const or of rr)
        if (Wr.some((rr => qd(or, rr)))) return !0;
      return !1
    }

    function ud(rr) {
      const Wr = rr.parentNode;
      return !(!Wr || !kd(Wr)) && Wr
    }
    const Td = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      Yd = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      sd = [...Yd, "+", "-", "\u2212", "\u2013"],
      yd = sd.length + 10,
      Pd = ["button", "a", "input", "select", "textarea", "label"],
      jd = ["button", "link", "tab", "menuitem", "option"],
      rR = (rr, Wr) => /[a-z0-9]/i.test(Wr) ? Eo(sd, Wr) ? new RegExp(`\\b${Wr}\\b`).test(rr) : rr.includes(Wr) : rr === Wr,
      WR = rr => Eo(Pd, rr.tagName.toLowerCase()) || Eo(jd, (rr.getAttribute("role") || "").toLowerCase());

    function oR(rr) {
      let Wr = "",
        or = "";
      const mr = rr => {
        kd(rr) && RR(rr) && !gR(rr) && (Wr += ` ${vd(rr)}`, or = or || rr.getAttribute("aria-label") || "", JZ(rr.childNodes, mr))
      };
      mr(rr), Wr = Bo(Wr.replace(/\s+/g, " "));
      const xr = (zR(Wr) ? Wr : "").toLowerCase(),
        Vr = rr.getAttribute("aria-label") || (xr ? "" : or);
      return {
        safeText: xr,
        ariaLabel: Bo(Vr).toLowerCase()
      }
    }
    const mR = [".ph-no-rageclick", ".ph-no-capture"],
      xR = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function VR(rr, Wr) {
      if (!yW || ZR(rr)) return !1;
      let or, mr, xr;
      var Vr, Zr;
      if (ho(Wr) ? (or = !!Wr && mR, mr = void 0, xr = !1) : (or = null !== (Vr = null == Wr ? void 0 : Wr.css_selector_ignorelist) && void 0 !== Vr ? Vr : mR, mr = null == Wr ? void 0 : Wr.content_ignorelist, xr = null !== (Zr = null == Wr ? void 0 : Wr.ignore_text_selection) && void 0 !== Zr && Zr), !1 === or) return !1;
      if (xr && function(rr) {
          return !(!rr || !kd(rr)) && (!!hd(rr, "textarea") || (hd(rr, "input") ? Eo(xR, (rr.getAttribute("type") || "").toLowerCase()) : function(rr) {
            var Wr;
            if (rr.isContentEditable) return !0;
            const or = null === (Wr = rr.getAttribute) || void 0 === Wr ? void 0 : Wr.call(rr, "contenteditable");
            return "true" === or || "" === or
          }(rr)))
        }(rr)) return !1;
      const {
        targetElementList: dr
      } = dR(rr, !1);
      return !(mr && function(rr, Wr) {
        let or, {
          safeText: mr,
          ariaLabel: xr
        } = Wr;
        if (!0 === rr) or = Yd;
        else {
          if (!Ko(rr)) return !1;
          if (rr.length > yd) return IZ.error(`[PostHog] content_ignorelist array cannot exceed ${yd} items. Use css_selector_ignorelist for more complex matching.`), !1;
          or = rr.map((rr => rr.toLowerCase()))
        }
        return or.some((rr => rR(mr, rr) || rR(xr, rr)))
      }(mr, function(rr, Wr) {
        for (const or of Wr)
          if (WR(or)) return oR(or);
        for (const or of Wr) {
          try {
            if ("pointer" !== (null == yW ? void 0 : yW.getComputedStyle(or).getPropertyValue("cursor"))) break
          } catch (rr) {
            break
          }
          const Wr = oR(or);
          if (Wr.safeText || Wr.ariaLabel) return Wr
        }
        return oR(rr)
      }(rr, dr)) || Hd(dr, or))
    }
    const ZR = rr => !rr || hd(rr, "html") || !kd(rr),
      dR = (rr, Wr) => {
        if (!yW || ZR(rr)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let or = !1;
        const mr = [rr];
        let xr = rr;
        for (; xr.parentNode && !hd(xr, "body");) {
          if (bd(xr.parentNode)) {
            mr.push(xr.parentNode.host), xr = xr.parentNode.host;
            continue
          }
          const Vr = ud(xr);
          if (!Vr) break;
          if (Wr || Jd.indexOf(Vr.tagName.toLowerCase()) > -1) or = !0;
          else try {
            const rr = yW.getComputedStyle(Vr);
            rr && "pointer" === rr.getPropertyValue("cursor") && (or = !0)
          } catch (rr) {}
          mr.push(Vr), xr = Vr
        }
        return {
          parentIsUsefulElement: or,
          targetElementList: mr
        }
      };

    function RR(rr) {
      const Wr = new Set;
      let or = 0;
      for (let Vr = rr; Vr.parentNode && !hd(Vr, "body"); Vr = Vr.parentNode) {
        if (or++ >= 1e3 || Wr.has(Vr)) return !1;
        Wr.add(Vr);
        const rr = ed(Vr);
        if (Eo(rr, "ph-sensitive") || Eo(rr, "ph-no-capture")) return !1
      }
      if (Eo(ed(rr), "ph-include")) return !0;
      const mr = rr.type || "";
      if (Co(mr)) switch (mr.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const xr = rr.name || rr.id || "";
      return !Co(xr) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(xr.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function gR(rr) {
      return !!(hd(rr, "input") && !["button", "checkbox", "submit", "reset"].includes(rr.type) || hd(rr, "select") || hd(rr, "textarea") || "true" === rr.getAttribute("contenteditable"))
    }
    const XR = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      nR = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      SR = [16, 15, 14, 13],
      ER = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      BR = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      NR = /[0-9A-Za-z_]/;

    function UR(rr) {
      let Wr = 0,
        or = !1;
      for (let mr = rr.length - 1; mr >= 0; mr--) {
        let xr = rr.charCodeAt(mr) - 48;
        or && (xr *= 2, xr > 9 && (xr -= 9)), Wr += xr, or = !or
      }
      return Wr % 10 == 0
    }

    function zR(rr) {
      let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (wo(rr)) return !1;
      if (Co(rr)) {
        if (rr = Bo(rr), Wr ? XR.test((rr || "").replace(/[- ]/g, "")) : function(rr) {
            let Wr;
            for (nR.lastIndex = 0; Wr = nR.exec(rr);) {
              const rr = Wr[2];
              if (!rr) continue;
              const or = rr.replace(/[- ]/g, "");
              for (let Wr = 0; or.length > Wr; Wr++)
                for (const rr of SR) {
                  const mr = Wr + rr;
                  if (or.length >= mr) {
                    const rr = or.slice(Wr, mr);
                    if (XR.test(rr) && UR(rr)) return !0
                  }
                }
            }
            return !1
          }(rr)) return !1;
        if (Wr ? ER.test(rr) : function(rr) {
            let Wr;
            for (BR.lastIndex = 0; Wr = BR.exec(rr);) {
              const rr = Wr[1],
                or = Wr[3];
              if (!(rr && or && NR.test(rr) && NR.test(or))) return !0
            }
            return !1
          }(rr)) return !1
      }
      return !0
    }

    function DR(rr) {
      let Wr = vd(rr);
      return Wr = `${Wr} ${pR(rr)}`.trim(), zR(Wr) ? Wr : ""
    }

    function pR(rr) {
      let Wr = "";
      return rr && rr.childNodes && rr.childNodes.length && JZ(rr.childNodes, (function(rr) {
        var or;
        if (rr && "span" === (null === (or = rr.tagName) || void 0 === or ? void 0 : or.toLowerCase())) try {
          const or = vd(rr);
          Wr = `${Wr} ${or}`.trim(), rr.childNodes && rr.childNodes.length && (Wr = `${Wr} ${pR(rr)}`.trim())
        } catch (rr) {
          IZ.error("[AutoCapture]", rr)
        }
      })), Wr
    }

    function KR(rr) {
      return rr.replace(/"|\\"/g, '\\"')
    }

    function LR(rr) {
      const Wr = rr.attr__class;
      if (Wr) return Ko(Wr) ? Wr : Gd(Wr)
    }
    const lR = vZ("[Dead Clicks]"),
      QR = () => !0,
      FR = rr => {
        var Wr;
        const or = !!(null === (Wr = rr.instance.persistence) || void 0 === Wr ? void 0 : Wr.get_property(vr)),
          mr = rr.instance.config.capture_dead_clicks;
        return ho(mr) ? mr : !!Qo(mr) || or
      };
    var aR = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(rr, Wr, or) {
        this.instance = rr, this.isEnabled = Wr, this.onCapture = or, this.startIfEnabledOrStop()
      }
      onRemoteConfig(rr) {
        if (!rr.ok) return;
        const Wr = rr.config;
        "captureDeadClicks" in Wr && (this.instance.persistence && this.instance.persistence.register({
          [vr]: Wr.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(rr) {
        var Wr, or, mr;
        (null === (Wr = Ro.__PosthogExtensions__) || void 0 === Wr ? void 0 : Wr.initDeadClicksAutocapture) ? rr(): null === (or = Ro.__PosthogExtensions__) || void 0 === or || null === (mr = or.loadExternalDependency) || void 0 === mr || mr.call(or, this.instance, "dead-clicks-autocapture", (Wr => {
          Wr ? lR.error("failed to load script", Wr) : rr()
        }))
      }
      _start() {
        var rr;
        if (jW) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (rr = Ro.__PosthogExtensions__) || void 0 === rr ? void 0 : rr.initDeadClicksAutocapture)) {
            const rr = Qo(this.instance.config.capture_dead_clicks) ? Lx({}, this.instance.config.capture_dead_clicks) : {};
            rr.__onCapture = this.onCapture, this.onCapture && (rr.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = Ro.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, rr), this._lazyLoadedDeadClicksAutocapture.start(jW), lR.info("starting...")
          }
        } else lR.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, lR.info("stopping..."))
      }
    };
    const CR = vZ("[SegmentIntegration]");

    function AR(rr, Wr) {
      let or = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const mr = rr.config.segment;
      if (!mr) return Wr();
      const {
        analytics: xr,
        filterProperties: Vr
      } = (rr => Lo(rr.register))(Zr = mr) ? {
        analytics: Zr
      } : Zr;
      var Zr;
      ! function(rr, Wr, or, mr) {
        const xr = Wr => {
            const xr = () => Wr.anonymousId() || Vd();
            rr.config.get_device_id = xr, mr && Wr.id() && (rr.register({
              distinct_id: Wr.id(),
              $device_id: xr()
            }), rr.persistence.set_property(DW, JW)), or(mr ? void 0 : Wr.anonymousId() || void 0)
          },
          Vr = Wr.user();
        "then" in Vr && Lo(Vr.then) ? Vr.then(xr) : xr(Vr)
      }(rr, xr, (or => {
        xr.register(function(rr, Wr) {
          let {
            filterProperties: or
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || CR.warn("This browser does not have Promise support, and can not use the segment integration");
          const mr = (mr, xr) => {
            if (!xr) return mr;
            const Vr = !!Wr && mr.event.anonymousId === Wr && !mr.event.userId;
            Vr || mr.event.userId || mr.event.anonymousId === rr.get_distinct_id() || (CR.info("No userId set, resetting PostHog"), rr.reset()), Vr || (Wr = void 0), mr.event.userId && mr.event.userId !== rr.get_distinct_id() && (CR.info("UserId set, identifying with PostHog"), rr.identify(mr.event.userId));
            let Zr = rr.calculateEventProperties(xr, mr.event.properties);
            if (!wo(or)) {
              const rr = mr.event.properties || {},
                Wr = {};
              for (const or of Object.keys(Zr)) Do.call(rr, or) || (Wr[or] = Zr[or]);
              const xr = ((rr, Wr) => {
                const or = Ko(rr) ? rr : [rr];
                let mr = Lx({}, Wr);
                for (const xr of or) try {
                  if (mr = xr(mr), wo(mr)) return null
                } catch (rr) {
                  return CR.error("Error in Segment filterProperties:", rr), null
                }
                return mr
              })(or, Wr);
              if (wo(xr)) return mr;
              Zr = xr
            }
            return mr.event.properties = Object.assign({}, Zr, mr.event.properties), mr
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: rr => mr(rr, rr.event.event),
            page: rr => mr(rr, uW),
            identify: rr => mr(rr, YW),
            screen: rr => mr(rr, "$screen")
          }
        }(rr, or, {
          filterProperties: Vr
        })).then((() => {
          Wr()
        }), (rr => {
          CR.error("Failed to register the Segment integration", rr), Wr()
        }))
      }), or)
    }
    const fR = "posthog-js";

    function wR(rr) {
      let {
        organization: Wr,
        projectId: or,
        prefix: mr,
        severityAllowList: xr = ["error"],
        sendExceptionsToPostHog: Vr = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return Zr => {
        var dr, Rr, gr, Xr, nr;
        if ("*" !== xr && !xr.includes(Zr.level) || !rr.__loaded) return Zr;
        Zr.tags || (Zr.tags = {});
        const Sr = rr.requestRouter.endpointFor("ui", `/project/${rr.config.token}/person/${rr.get_distinct_id()}`);
        Zr.tags["PostHog Person URL"] = Sr, rr.sessionRecordingStarted() && (Zr.tags["PostHog Recording URL"] = rr.get_session_replay_url({
          withTimestamp: !0
        }));
        const Er = (null === (dr = Zr.exception) || void 0 === dr ? void 0 : dr.values) || [],
          Br = Er.map((rr => Lx(Lx({}, rr), {}, {
            stacktrace: rr.stacktrace ? Lx(Lx({}, rr.stacktrace), {}, {
              type: "raw",
              frames: (rr.stacktrace.frames || []).map((rr => Lx(Lx({}, rr), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          Nr = {
            $exception_message: (null === (Rr = Er[0]) || void 0 === Rr ? void 0 : Rr.value) || Zr.message,
            $exception_type: null === (gr = Er[0]) || void 0 === gr ? void 0 : gr.type,
            $exception_level: Zr.level,
            $exception_list: Br,
            $sentry_event_id: Zr.event_id,
            $sentry_exception: Zr.exception,
            $sentry_exception_message: (null === (Xr = Er[0]) || void 0 === Xr ? void 0 : Xr.value) || Zr.message,
            $sentry_exception_type: null === (nr = Er[0]) || void 0 === nr ? void 0 : nr.type,
            $sentry_tags: Zr.tags
          };
        var Ur;
        return Wr && or && (Nr.$sentry_url = (mr || "https://sentry.io/organizations/") + Wr + "/issues/?project=" + or + "&query=" + Zr.event_id), Vr && (null === (Ur = rr.exceptions) || void 0 === Ur || Ur.sendExceptionEvent(Nr)), Zr
      }
    }
    var OR = class {
        constructor(rr, Wr, or, mr, xr, Vr) {
          this.name = fR, this.setupOnce = function(Zr) {
            Zr(wR(rr, {
              organization: Wr,
              projectId: or,
              prefix: mr,
              severityAllowList: xr,
              sendExceptionsToPostHog: null == Vr || Vr
            }))
          }
        }
      },
      kR = class {
        constructor(rr) {
          this._onSessionIdChange = (rr, Wr, or) => {
            or && (or.noSessionId || or.activityTimeout || or.sessionPastMaximumLength || or.crossTabAdoption) && (IZ.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: rr,
              changeReason: or
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = rr, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var rr;
          this._unsubscribeSessionId = null === (rr = this._instance.sessionManager) || void 0 === rr ? void 0 : rr.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var rr;
          null === (rr = this._unsubscribeSessionId) || void 0 === rr || rr.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(rr, Wr) {
          var or;
          const mr = this._previousPageViewProperties(rr, Wr);
          return this._currentPageview = {
            pathname: null !== (or = null == yW ? void 0 : yW.location.pathname) && void 0 !== or ? or : "",
            pageViewId: Wr,
            timestamp: rr
          }, this._instance.scrollManager.resetContext(), mr
        }
        doPageLeave(rr) {
          var Wr;
          return this._previousPageViewProperties(rr, null === (Wr = this._currentPageview) || void 0 === Wr ? void 0 : Wr.pageViewId)
        }
        doEvent() {
          var rr;
          return {
            $pageview_id: null === (rr = this._currentPageview) || void 0 === rr ? void 0 : rr.pageViewId
          }
        }
        _previousPageViewProperties(rr, Wr) {
          const or = this._currentPageview;
          if (!or) return {
            $pageview_id: Wr
          };
          let mr = {
            $pageview_id: Wr,
            $prev_pageview_id: or.pageViewId
          };
          const xr = this._instance.scrollManager.getContext();
          if (xr && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: rr,
              lastScrollY: Wr,
              maxScrollY: or,
              maxContentHeight: Vr,
              lastContentY: Zr,
              maxContentY: dr
            } = xr;
            if (!(ao(rr) || ao(Wr) || ao(or) || ao(Vr) || ao(Zr) || ao(dr))) {
              rr = Math.ceil(rr), Wr = Math.ceil(Wr), or = Math.ceil(or), Vr = Math.ceil(Vr), Zr = Math.ceil(Zr), dr = Math.ceil(dr);
              const xr = rr > 1 ? yo(Wr / rr, 0, 1, IZ) : 1,
                Rr = rr > 1 ? yo(or / rr, 0, 1, IZ) : 1,
                gr = Vr > 1 ? yo(Zr / Vr, 0, 1, IZ) : 1,
                Xr = Vr > 1 ? yo(dr / Vr, 0, 1, IZ) : 1;
              mr = qZ(mr, {
                $prev_pageview_last_scroll: Wr,
                $prev_pageview_last_scroll_percentage: xr,
                $prev_pageview_max_scroll: or,
                $prev_pageview_max_scroll_percentage: Rr,
                $prev_pageview_last_content: Zr,
                $prev_pageview_last_content_percentage: gr,
                $prev_pageview_max_content: dr,
                $prev_pageview_max_content_percentage: Xr
              })
            }
          }
          return or.pathname && (mr.$prev_pageview_pathname = or.pathname), or.timestamp && (mr.$prev_pageview_duration = (rr.getTime() - or.timestamp.getTime()) / 1e3), mr
        }
      };
    const hR = ["flags", "surveys"],
      cR = {
        [lr]: {
          exposure: "hidden"
        },
        [Cr]: {
          exposure: "hidden"
        },
        [Ar]: {
          exposure: "hidden"
        },
        [hr]: {
          exposure: "hidden"
        },
        [wr]: {
          exposure: "hidden"
        },
        [kr]: {
          exposure: "hidden"
        },
        [cr]: {
          exposure: "event"
        },
        [br]: {
          exposure: "hidden"
        },
        [Jr]: {
          exposure: "hidden"
        },
        [Gr]: {
          exposure: "event"
        },
        [tr]: {
          exposure: "hidden"
        },
        [er]: {
          exposure: "event"
        },
        [Ir]: {
          exposure: "event"
        },
        [vr]: {
          exposure: "event"
        },
        [Mr]: {
          exposure: "hidden"
        },
        [qr]: {
          exposure: "event"
        },
        [Hr]: {
          exposure: "hidden"
        },
        [ur]: {
          exposure: "hidden"
        },
        [Pr]: {
          exposure: "hidden"
        },
        [jr]: {
          exposure: "event"
        },
        [Tr]: {
          exposure: "event",
          shouldSkipFromEventProperties: rr => fo(rr)
        },
        [rW]: {
          exposure: "event"
        },
        [WW]: {
          exposure: "event"
        },
        [oW]: {
          exposure: "event"
        },
        [mW]: {
          exposure: "event"
        },
        [xW]: {
          exposure: "hidden"
        },
        [Er]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [dr]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Zr]: {
          exposure: "hidden"
        },
        [Rr]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Dr]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [nr]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [Sr]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [pr]: {
          exposure: "hidden"
        },
        [Kr]: {
          exposure: "hidden"
        },
        [Nr]: {
          exposure: "hidden"
        },
        [Br]: {
          exposure: "hidden"
        },
        [ZW]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [dW]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [RW]: {
          exposure: "event"
        },
        [gW]: {
          exposure: "hidden"
        },
        [XW]: {
          exposure: "hidden"
        },
        [nW]: {
          exposure: "hidden"
        },
        [SW]: {
          exposure: "hidden"
        },
        [EW]: {
          exposure: "hidden"
        },
        [BW]: {
          exposure: "event"
        },
        [NW]: {
          exposure: "event"
        },
        [UW]: {
          exposure: "event"
        },
        [zW]: {
          exposure: "event"
        },
        [Ur]: {
          exposure: "hidden"
        },
        [zr]: {
          exposure: "hidden"
        },
        [VW]: {
          exposure: "event"
        },
        [gr]: {
          exposure: "hidden"
        },
        [Xr]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [DW]: {
          exposure: "hidden"
        },
        [pW]: {
          exposure: "hidden"
        },
        [KW]: {
          exposure: "hidden"
        },
        [LW]: {
          exposure: "hidden"
        },
        [lW]: {
          exposure: "hidden"
        },
        [QW]: {
          exposure: "hidden"
        },
        [FW]: {
          exposure: "hidden"
        },
        [Yr]: {
          exposure: "event"
        },
        [sr]: {
          exposure: "event"
        },
        [yr]: {
          exposure: "event"
        },
        [ir]: {
          exposure: "event"
        },
        [AW]: {
          exposure: "event"
        },
        [fW]: {
          exposure: "event"
        },
        [wW]: {
          exposure: "hidden"
        },
        [OW]: {
          exposure: "hidden"
        },
        [kW]: {
          exposure: "hidden"
        },
        [hW]: {
          exposure: "hidden"
        },
        [cW]: {
          exposure: "hidden"
        },
        [bW]: {
          exposure: "hidden"
        },
        [GW]: {
          exposure: "hidden"
        },
        [tW]: {
          exposure: "hidden"
        },
        [eW]: {
          exposure: "hidden"
        },
        [IW]: {
          exposure: "event"
        }
      },
      bR = [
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
      GR = rr => {
        const Wr = cR[rr];
        if (Wr) return Wr;
        for (const [or, mr] of bR)
          if (0 === rr.indexOf(or)) return mr
      };

    function tR() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (mr) {
        return
      }
    }
    const eR = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (mr) {
          return !1
        }
      },
      IR = (rr, Wr) => rr >= Wr && eR(),
      vR = (rr, Wr, or, mr) => {
        if (0 === rr) {
          if (eR()) {
            const rr = Wr + 1;
            return rr === or && mr(), rr
          }
          return Wr
        }
        return 0
      },
      MR = (rr, Wr) => {
        try {
          let or;
          return JSON.stringify(rr, ((rr, Wr) => {
            var mr;
            return eo(Wr) ? (null !== (mr = or) && void 0 !== mr || (or = new WeakMap), or.has(Wr) || or.set(Wr, YZ(Wr)), or.get(Wr)) : "bigint" == typeof Wr ? Wr.toString() : Wr
          }), Wr)
        } catch (Wr) {
          return Uo(rr)
        }
      },
      JR = rr => {
        const Wr = null == jW ? void 0 : jW.createElement("a");
        return ao(Wr) ? null : (Wr.href = rr, Wr)
      },
      qR = function(rr, Wr) {
        const or = ((rr.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let mr;
        for (let xr = 0; or.length > xr; xr++) {
          const rr = or[xr].split("=");
          if (rr[0] === Wr) {
            mr = rr;
            break
          }
        }
        if (!Ko(mr) || 2 > mr.length) return "";
        {
          let rr = mr[1];
          try {
            rr = decodeURIComponent(rr)
          } catch (Wr) {
            IZ.error("Skipping decoding for malformed query param: " + rr)
          }
          return rr.replace(/\+/g, " ")
        }
      },
      HR = function(rr, Wr, or) {
        if (!rr || !Wr || !Wr.length) return rr;
        const mr = rr.split("#"),
          xr = mr[1],
          Vr = (mr[0] || "").split("?"),
          Zr = Vr[1],
          dr = Vr[0],
          Rr = (Zr || "").split("&"),
          gr = [];
        for (let nr = 0; Rr.length > nr; nr++) {
          const rr = Rr[nr].split("=");
          Ko(rr) && (Wr.includes(rr[0]) ? gr.push(rr[0] + "=" + or) : gr.push(Rr[nr]))
        }
        let Xr = dr;
        return null != Zr && (Xr += "?" + gr.join("&")), null != xr && (Xr += "#" + xr), Xr
      },
      uR = function(rr, Wr) {
        const or = rr.match(new RegExp(Wr + "=([^&]*)"));
        return or ? or[1] : null
      },
      TR = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      YR = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...TR],
      sR = "<masked>",
      yR = ["li_fat_id"];

    function iR(rr, Wr, or) {
      if (!jW) return {};
      const mr = Wr ? [...TR, ...or || []] : [],
        xr = PR(HR(jW.URL, mr, sR), rr),
        Vr = function() {
          const rr = {};
          return JZ(yR, (function(Wr) {
            const or = jZ(Wr);
            rr[Wr] = or || null
          })), rr
        }();
      return qZ(Vr, xr)
    }

    function PR(rr, Wr) {
      const or = YR.concat(Wr || []),
        mr = {};
      return JZ(or, (function(Wr) {
        const or = qR(rr, Wr);
        mr[Wr] = or || null
      })), mr
    }

    function jR(rr) {
      const Wr = function(rr) {
          return rr ? 0 === rr.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === rr.search("https?://(.*)bing.com") ? "bing" : 0 === rr.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === rr.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(rr),
        or = "yahoo" != Wr ? "q" : "p",
        mr = {};
      if (!fo(Wr)) {
        mr.$search_engine = Wr;
        const rr = jW ? qR(jW.referrer, or) : "";
        rr.length && (mr.ph_keyword = rr)
      }
      return mr
    }

    function rg() {
      return navigator.language || navigator.userLanguage
    }

    function Wg() {
      const rr = rg();
      return "string" == typeof rr ? rr.split("-")[0] : void 0
    }
    const og = "$direct";

    function mg() {
      return (null == jW ? void 0 : jW.referrer) || og
    }

    function xg(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const mr = rr ? [...TR, ...Wr || []] : [],
        xr = or ? Ex(null == ro ? void 0 : ro.href) : null == ro ? void 0 : ro.href,
        Vr = null == xr ? void 0 : xr.substring(0, 1e3);
      return {
        r: mg().substring(0, 1e3),
        u: Vr ? HR(Vr, mr, sR) : void 0
      }
    }

    function Vg(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var or;
      const {
        r: mr,
        u: xr
      } = rr, Vr = Wr ? Ex(xr) : xr, Zr = {
        $referrer: mr,
        $referring_domain: null == mr ? void 0 : mr == og ? og : null === (or = JR(mr)) || void 0 === or ? void 0 : or.host
      };
      if (Vr) {
        Zr.$current_url = Vr;
        const rr = JR(Vr);
        Zr.$host = null == rr ? void 0 : rr.host, Zr.$pathname = null == rr ? void 0 : rr.pathname;
        const Wr = PR(Vr);
        qZ(Zr, Wr)
      }
      if (mr) {
        const rr = jR(mr);
        qZ(Zr, rr)
      }
      return Zr
    }

    function Zg() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (mr) {
        return
      }
    }
    const dg = {
        flags: Xr,
        surveys: dW
      },
      Rg = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      gg = rr => `${rr}_cookie_identity_change_pending`,
      Xg = rr => {
        let Wr = "",
          or = 0;
        for (const mr of rr) {
          const rr = encodeURIComponent(JSON.stringify(mr).slice(1, -1)).length;
          if (or + rr > 1e3) break;
          Wr += mr, or += rr
        }
        return Wr
      },
      ng = "main",
      Sg = [Er, dr, Rr, Dr, nr, Xr, Sr, Nr],
      Eg = rr => -1 !== Sg.indexOf(rr),
      Bg = [wr, kr],
      Ng = rr => -1 !== Bg.indexOf(rr),
      Ug = (rr, Wr) => {
        try {
          return JSON.stringify(rr) === JSON.stringify(Wr)
        } catch (Vr) {
          return rr === Wr
        }
      },
      zg = rr => {
        if (!rr) return {};
        const Wr = JSON.parse(rr);
        return Qo(Wr) ? Wr : {}
      },
      Dg = (rr, Wr) => {
        JZ(rr, ((or, mr) => {
          const xr = GR(mr);
          xr && "event" !== xr.exposure || {}.hasOwnProperty.call(Wr, mr) || delete rr[mr]
        }))
      };
    var pg = class {
      constructor(rr, Wr) {
        let or = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !rr.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = rr, this._ownsSplitStorage = or, this.props = {}, this._campaign_params_url = void 0, this._name = (rr => {
            let Wr = "";
            return rr.token && (Wr = rr.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), rr.persistence_name ? "ph_" + rr.persistence_name : "ph_" + Wr + "_posthog"
          })(rr), this._disabled = rr.disable_persistence || !!Wr, this.Mxr = this._buildStorage(rr), this._splitStorage = this._resolveSplitStorage(rr), this.load(mr), this._markLoadedCrossTabFeatureFlagChangesPending(), rr.debug && IZ.info("Persistence loaded", rr.persistence, Lx({}, this.props)), this.update_config(rr, rr, Wr), this.save(), yW) {
          const rr = () => this.flush();
          iZ(yW, "beforeunload", rr, {
            capture: !1
          }), iZ(yW, "pagehide", rr, {
            capture: !1
          }), this._onStorage = rr => {
            if (this._splitStorageEligible && (!rr.storageArea || rr.storageArea === (null == yW ? void 0 : yW.localStorage)) && rr.key)
              if (rr.key !== this._name) {
                if (this._splitStorage) {
                  const Wr = hR.find((Wr => rr.key === this._groupEntryName(Wr)));
                  Wr && this._syncCrossTabFeatureFlagProperties(rr.key, Wr)
                }
              } else this._syncCrossTabFeatureFlagProperties(rr.key, ng)
          }, iZ(yW, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(rr) {
        Object.entries(rr).forEach((rr => {
          let [Wr, or] = rr;
          const mr = this._pendingCrossTabFeatureFlagChanges.get(Wr);
          if (!Eg(Wr) || !0 === mr) return;
          if (!0 === or) return void this._setCrossTabFeatureFlagChangesPending(Wr, !0);
          const xr = new Set(mr || []);
          or.forEach((rr => xr.add(rr))), xr.size && this._setCrossTabFeatureFlagChangesPending(Wr, xr)
        }))
      }
      onCrossTabFeatureFlagChange(rr) {
        return this._crossTabFeatureFlagHandlers.add(rr), () => this._crossTabFeatureFlagHandlers.delete(rr)
      }
      destroy() {
        this._onStorage && yW && (yW.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(rr, Wr) {
        let or, mr, xr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (mr = Sd._get(rr), fo(mr)) {
            const rr = this._slotWriteState(Wr);
            return rr.storageValue = null, Wr !== ng && (rr.persisted = !1), !1
          }
          or = zg(mr)
        } catch (rr) {
          return !1
        }
        const Vr = Wr === ng ? or : Sd._parse(this._name);
        if (Vr && this._hasCrossTabFeatureFlagIdentityMismatch(Vr)) return !1;
        const Zr = this._mergeCrossTabFeatureFlagProperties(or, Wr, xr);
        return Wr === ng && this._splitStorage && !Ug(this._partitionProps().main, or) || this._rememberCrossTabStorageFingerprint(or, Wr, !0, mr), Zr
      }
      _hasCrossTabFeatureFlagIdentityMismatch(rr) {
        const Wr = this.props[Qr],
          or = rr[Qr];
        return !ao(Wr) && !ao(or) && Wr !== or
      }
      _rememberCrossTabStorageFingerprint(rr, Wr, or, mr) {
        const xr = this._slotWriteState(Wr);
        xr.storageValue = mr, Wr !== ng && (xr.persisted = or);
        try {
          xr.fingerprint = this._entryFingerprint(rr, Wr)
        } catch (rr) {
          xr.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(rr, Wr, or) {
        let mr = !1;
        return Sg.forEach((or => {
          var xr;
          const Vr = null === (xr = GR(or)) || void 0 === xr ? void 0 : xr.storageGroup;
          if (Wr === ng && this._splitStorage && Vr || Wr !== ng && Vr !== Wr) return;
          const Zr = or in rr,
            dr = this._mergePendingCrossTabFeatureFlagChanges(or, Zr ? rr[or] : void 0),
            Rr = this._pendingCrossTabFeatureFlagChanges.has(or) ? or in this.props : Zr;
          Rr === or in this.props && Ug(dr, this.props[or]) || (Rr ? this._setProp(or, dr, !1) : this._deleteProp(or, !1), mr = !0)
        })), mr && or && this._crossTabFeatureFlagHandlers.forEach((rr => rr())), mr
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const rr = Sd._get(this._name),
            Wr = this._slotWriteState(ng);
          let or, mr = !1,
            xr = !1;
          if (rr !== Wr.storageValue)
            if (fo(rr)) Wr.storageValue = null;
            else {
              if (or = zg(rr), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(or), this._crossTabFeatureFlagIdentityMismatch) return !1;
              xr = this._mergeCrossTabFeatureFlagProperties(or, ng, !1), !this._splitStorage || Ug(this._partitionProps().main, or) ? this._rememberCrossTabStorageFingerprint(or, ng, !0, rr) : Wr.storageValue = rr, mr = !0
            } return this._splitStorage && hR.forEach((rr => {
            const Wr = Sd._get(this._groupEntryName(rr)),
              Vr = this._slotWriteState(rr),
              Zr = or || {},
              dr = mr && Sg.some((Wr => {
                var or;
                return (null === (or = GR(Wr)) || void 0 === or ? void 0 : or.storageGroup) === rr && Wr in Zr
              }));
            if (Wr === Vr.storageValue && !dr) return;
            if (fo(Wr)) return Vr.storageValue = null, Vr.persisted = !1, void(dr && (xr = this._mergeCrossTabFeatureFlagProperties(Zr, rr, !1) || xr));
            const Rr = zg(Wr);
            xr = this._mergeCrossTabFeatureFlagProperties(Rr, rr, !1) || xr, this._rememberCrossTabStorageFingerprint(Rr, rr, !0, Wr)
          })), xr
        } catch (mr) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(rr, Wr) {
        this._pendingCrossTabFeatureFlagChanges.set(rr, Wr);
        const or = GR(rr);
        (null == or ? void 0 : or.volatile) || (this._slotWriteState((this._splitStorage ? null == or ? void 0 : or.storageGroup : void 0) || ng).fingerprint = void 0, this._markGroupDirty(rr))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        Sg.forEach((rr => this._pendingCrossTabFeatureFlagChanges.set(rr, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const rr = Sd._get(this._name),
            Wr = zg(rr);
          this._slotWriteState(ng).storageValue = rr, Sg.forEach((rr => {
            var or;
            const mr = this._splitStorage ? null === (or = GR(rr)) || void 0 === or ? void 0 : or.storageGroup : void 0,
              xr = mr ? Sd._get(this._groupEntryName(mr)) : null;
            if (mr) {
              const rr = this._slotWriteState(mr);
              rr.storageValue = xr, rr.persisted = !fo(xr)
            }
            const Vr = mr && !fo(xr) ? zg(xr) : Wr;
            rr in this.props ? this._markPendingCrossTabFeatureFlagChanges(rr, Vr[rr], this.props[rr]) : rr in Vr && this._setCrossTabFeatureFlagChangesPending(rr, !0)
          }))
        } catch (mr) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(rr, Wr) {
        const or = this._pendingCrossTabFeatureFlagChanges.get(rr);
        if (!or) return Wr;
        if (!0 === or) return this.props[rr];
        if ("$active_feature_flags" === rr) {
          const mr = new Set(Ko(Wr) ? Wr : []),
            xr = new Set(Ko(this.props[rr]) ? this.props[rr] : []);
          return or.forEach((rr => xr.has(rr) ? mr.add(rr) : mr.delete(rr))), Array.from(mr)
        }
        const mr = Qo(Wr) ? Lx({}, Wr) : {},
          xr = Qo(this.props[rr]) ? this.props[rr] : {};
        return or.forEach((rr => {
          rr in xr ? mr[rr] = xr[rr] : delete mr[rr]
        })), mr
      }
      _markPendingCrossTabFeatureFlagChanges(rr, Wr, or) {
        if (!Eg(rr)) return;
        const mr = this._pendingCrossTabFeatureFlagChanges.get(rr);
        if (!0 === mr) return;
        let xr = Wr;
        if (this._splitStorageEligible) try {
          var Vr;
          const Wr = this._splitStorage ? null === (Vr = GR(rr)) || void 0 === Vr ? void 0 : Vr.storageGroup : void 0,
            or = Wr ? this._groupEntryName(Wr) : this._name;
          xr = zg(Sd._get(or))[rr]
        } catch (rr) {}
        const Zr = new Set(mr || []);
        if ("$active_feature_flags" === rr) {
          if (!ao(Wr) && !Ko(Wr) || !ao(xr) && !Ko(xr) || !Ko(or)) return void this._setCrossTabFeatureFlagChangesPending(rr, !0);
          const mr = new Set(Wr || []),
            Vr = new Set(xr || []),
            dr = new Set(or);
          new Set([...mr, ...dr]).forEach((rr => {
            mr.has(rr) !== dr.has(rr) && Zr.add(rr)
          })), Zr.forEach((rr => {
            Vr.has(rr) === dr.has(rr) && Zr.delete(rr)
          }))
        } else {
          if (!Qo(or)) return void(Ug(xr, or) ? this._pendingCrossTabFeatureFlagChanges.delete(rr) : this._setCrossTabFeatureFlagChangesPending(rr, !0));
          {
            if (!ao(Wr) && !Qo(Wr) || ao(Wr) && Fo(or) && ao(xr)) return void this._setCrossTabFeatureFlagChangesPending(rr, !0);
            const mr = Qo(Wr) ? Wr : {},
              Vr = Qo(xr) ? xr : {};
            new Set([...Object.keys(mr), ...Object.keys(or)]).forEach((rr => {
              rr in mr == rr in or && Ug(mr[rr], or[rr]) || Zr.add(rr)
            })), Zr.forEach((rr => {
              rr in Vr == rr in or && Ug(Vr[rr], or[rr]) && Zr.delete(rr)
            }))
          }
        }
        Zr.size ? this._setCrossTabFeatureFlagChangesPending(rr, Zr) : this._pendingCrossTabFeatureFlagChanges.delete(rr)
      }
      _saveDebounceMs() {
        var rr;
        const Wr = null === (rr = this._config) || void 0 === rr ? void 0 : rr.persistence_save_debounce_ms;
        return Oo(Wr) && Wr > 0 ? Wr : 0
      }
      _rememberCurrentCookieProperties(rr) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (rr) try {
            const Wr = Dd(rr, this._config.cookie_persisted_properties || []),
              or = Kd(Wr, this._config.cookie_persisted_properties || []),
              mr = JSON.stringify(Wr) + "|" + JSON.stringify(or),
              xr = Xd._get(this._name) || void 0;
            xr && ld(this._name, xr) === mr && (this._lastSeenCookiePropertiesFingerprint = mr, this._lastSeenMainCookieValue = xr)
          } catch (rr) {} else try {
            const rr = Xd._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = rr ? ld(this._name, rr) : void 0, this._lastSeenMainCookieValue = rr
          } catch (rr) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(rr) {
        let Wr, or = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !or || this._cookieSyncSuppressed || !rr.cookieWinsOnConflict || "localstorage+cookie" !== rr.persistence.toLowerCase()) return !1;
        try {
          Wr = Xd._get(this._name) || void 0
        } catch (rr) {}
        if (!Wr || Wr === this._lastSeenMainCookieValue) return !1;
        const mr = ld(this._name, Wr);
        let xr;
        try {
          xr = zd(JSON.parse(Wr))
        } catch (rr) {
          return !1
        }
        if ((Xd._get(this._name) || void 0) !== Wr) return !1;
        this._lastSeenCookiePropertiesFingerprint = mr, this._lastSeenMainCookieValue = Wr;
        const Vr = Ld(this._name, Wr),
          Zr = [...Bd, ...Vr.properties],
          Sr = {};
        if (Object.keys(xr).forEach((rr => {
            const Wr = xr[rr];
            (ao(Wr) || fo(Wr) || "" === Wr || "$user_state" === rr && "anonymous" !== Wr && "identified" !== Wr) && (Sr[rr] = !0, delete xr[rr])
          })), Fo(xr)) return !1;
        const zr = "distinct_id" in xr || "anonymous" === xr.$user_state || "identified" === xr.$user_state,
          pr = this.props,
          Kr = pr[Qr],
          Lr = pr[DW],
          lr = qZ({}, pr);
        [...Bd, ...rr.cookie_persisted_properties || []].forEach((rr => {
          if (-1 !== Zr.indexOf(rr) && !(rr in xr) && !Sr[rr] && (zr || "distinct_id" !== rr && "$user_state" !== rr)) {
            const Wr = lr[rr];
            (Vr.isValid || -1 === Bd.indexOf(rr) || !1 !== Wr && 0 !== Wr) && delete lr[rr]
          }
        })), this.props = qZ(lr, xr), Sg.forEach((rr => {
          const Wr = rr in this.props;
          rr in pr === Wr && Ug(pr[rr], this.props[rr]) || (Wr ? this._markPendingCrossTabFeatureFlagChanges(rr, pr[rr], this.props[rr]) : this._setCrossTabFeatureFlagChangesPending(rr, !0))
        })), !zr || "$user_state" in xr || "$user_state" in this.props || this._setProp(DW, MW);
        const Fr = this.props[Qr],
          ar = this.props[DW];
        return !zr || Fr === Kr && ar === Lr || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, Ad._set(gg(this._name), !0), this._deleteProp(Nr), this._deleteProp(dr), this._deleteProp(Er), this._deleteProp(Rr), this._deleteProp(Dr), this._deleteProp(nr), this._deleteProp(Xr), this._deleteProp(gr), this._deleteProp(Ur), "anonymous" !== ar || "identified" !== Lr && "anonymous" !== xr.$user_state && (ao(Kr) || Fr === Kr) || (Dg(this.props, xr), this._deleteProp(Br)), "identified" === ar ? this.props.$user_id = Fr : delete this.props.$user_id, this._deleteProp(Cr)), !0
      }
      consumeCookieIdentityChange() {
        const rr = gg(this._name),
          Wr = this._cookieIdentityChangePending || !!Ad._get(rr);
        return this._cookieIdentityChangePending = !1, Wr && Ad._remove(rr), Wr
      }
      _beginCookieSyncSuppression() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !rr || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (ao(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[ng], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          rr ? this._publishSuppressedCookieSnapshot() : ao(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(rr) {
        -1 === Rg.indexOf(rr.persistence.toLowerCase()) && (IZ.critical("Unknown persistence type " + rr.persistence + "; falling back to localStorage+cookie"), rr.persistence = "localStorage+cookie");
        const Wr = function() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const mr = [...Bd, ...rr];
          return Lx(Lx({}, Sd), {}, {
            _parse(rr) {
              try {
                let Vr, Zr = {};
                try {
                  Vr = Xd._get(rr) || void 0, Zr = Vr ? zd(JSON.parse(Vr)) : {}
                } catch (rr) {}
                const dr = JSON.parse(Sd._get(rr) || "{}");
                let Rr;
                if (Wr) {
                  const Wr = Ld(rr, Vr),
                    or = [...Bd, ...Wr.properties],
                    gr = {};
                  Object.keys(Zr).forEach((rr => {
                    const Wr = Zr[rr];
                    fo(Wr) || "" === Wr || "$user_state" === rr && "anonymous" !== Wr && "identified" !== Wr || (gr[rr] = Wr)
                  }));
                  const Xr = "distinct_id" in gr || "anonymous" === gr.$user_state || "identified" === gr.$user_state;
                  if (Object.keys(gr).length > 0) {
                    var xr;
                    const rr = dr[Qr],
                      Vr = null !== (xr = dr.$user_state) && void 0 !== xr ? xr : MW;
                    mr.forEach((rr => {
                      if (-1 !== or.indexOf(rr) && !(rr in Zr) && (Xr || "distinct_id" !== rr && "$user_state" !== rr)) {
                        const or = dr[rr];
                        (Wr.isValid || -1 === Bd.indexOf(rr) || !1 !== or && 0 !== or) && delete dr[rr]
                      }
                    })), !Xr || "$user_state" in Zr || "$user_state" in dr || (dr[DW] = MW), !Xr || ("distinct_id" in gr ? gr[Qr] : dr[Qr]) === rr && ("$user_state" in gr ? gr[DW] : dr[DW]) === Vr || (Ed.forEach((rr => delete dr[rr])), "identified" === gr.$user_state && "distinct_id" in gr ? dr.$user_id = gr[Qr] : delete dr.$user_id, "identified" !== gr.$user_state && (delete dr[VW], delete dr[Br]), delete dr.__alias)
                  }
                  Rr = qZ(dr, gr)
                } else Rr = qZ(Zr, dr);
                return or() || Sd._set(rr, Rr), Rr
              } catch (rr) {}
              return null
            },
            _set(or, mr, xr, Vr, Zr, dr) {
              const Rr = Sd._set(or, mr, void 0, void 0, dr);
              try {
                const gr = Dd(mr, rr);
                if (Object.keys(gr).length) {
                  if (Wr) {
                    const Wr = Nd(or),
                      Xr = Kd(gr, rr);
                    if (Xd._set(Wr, Xr, xr, Vr, Zr, dr), Xd._get(Wr) !== JSON.stringify(Xr)) {
                      Xd._remove(Wr, Vr);
                      const rr = Dd(mr);
                      return Xd._set(or, rr, xr, Vr, Zr, dr), Rr
                    }
                  }
                  Xd._set(or, gr, xr, Vr, Zr, dr)
                }
              } catch (rr) {
                Sd._error(rr)
              }
              return Rr
            },
            _remove(rr, Wr) {
              try {
                null == yW || yW.localStorage.removeItem(rr), Xd._remove(rr, Wr), Xd._remove(Nd(rr), Wr)
              } catch (rr) {
                Sd._error(rr)
              }
            }
          })
        }(rr.cookie_persisted_properties || [], rr.cookieWinsOnConflict, (() => !!this._disabled));
        let or, mr = !1,
          xr = !1;
        const Vr = rr.persistence.toLowerCase();
        return "localstorage" === Vr && Sd._is_supported() ? (or = Sd, xr = !0) : "localstorage+cookie" === Vr && Wr._is_supported() ? (or = Wr, xr = !0, mr = !0) : "sessionstorage" === Vr && Ad._is_supported() ? or = Ad : "memory" === Vr ? or = Fd : "cookie" === Vr && Xd._is_supported() ? (or = Xd, mr = !0) : Wr._is_supported() ? (or = Wr, xr = !0, mr = !0) : Xd._is_supported() ? (or = Xd, mr = !0) : or = Fd, this._splitStorageEligible = xr, this._storesIdentityInCookie = mr, or
      }
      _groupEntryName(rr) {
        return `${this._name}__${rr}`
      }
      _resolveSplitStorage(rr) {
        return this._splitStorageEligible && !!rr.split_storage
      }
      properties() {
        const rr = {};
        return JZ(this.props, ((Wr, or) => {
          const mr = GR(or);
          if (!mr || "event" === mr.exposure) {
            var xr;
            if (null == mr || null === (xr = mr.shouldSkipFromEventProperties) || void 0 === xr ? void 0 : xr.call(mr, Wr)) return;
            rr[or] = Wr
          }
        })), rr
      }
      load() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !rr) return;
        const Wr = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          or = Wr ? Sd._parse(this._name) : null;
        let mr = {};
        if (Wr) try {
          mr = zd(Xd._parse(this._name)), JZ(mr, ((rr, Wr) => {
            (ao(rr) || fo(rr) || "" === rr) && delete mr[Wr]
          }))
        } catch (rr) {}
        const xr = this.Mxr._parse(this._name);
        if (xr && (this.props = qZ({}, xr)), this._splitStorage && this._loadGroupEntries(), Wr && xr) {
          var Vr, Zr;
          const rr = null == or ? void 0 : or[Qr],
            Wr = null !== (Vr = null == or ? void 0 : or.$user_state) && void 0 !== Vr ? Vr : MW,
            dr = xr[Qr],
            Rr = null !== (Zr = xr.$user_state) && void 0 !== Zr ? Zr : MW;
          if (dr !== rr || Rr !== Wr) {
            this._cookieIdentityChangePending = !0, this._disabled || Ad._set(gg(this._name), !0);
            const or = qZ({}, this.props);
            Ed.forEach((rr => delete or[rr])), "anonymous" !== Rr || "identified" !== Wr && "anonymous" !== mr.$user_state && (ao(rr) || dr === rr) || (Dg(or, mr), delete or[Br]), this.props = or;
            const xr = new Set;
            Ed.forEach((rr => {
              var Wr;
              const or = null === (Wr = GR(rr)) || void 0 === Wr ? void 0 : Wr.storageGroup;
              or && xr.add(or)
            })), xr.forEach((rr => {
              if (this._disabled) return;
              const Wr = {};
              JZ(this.props, ((or, mr) => {
                var xr;
                (null === (xr = GR(mr)) || void 0 === xr ? void 0 : xr.storageGroup) === rr && (Wr[mr] = or)
              })), Fo(Wr) ? (Sd._remove(this._groupEntryName(rr)), this._slotState[rr] = {}) : Sd._set(this._groupEntryName(rr), Wr) && (this._slotState[rr] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(Wr, rr)
              })
            }))
          }
        }
        Ad._get(gg(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const rr of hR) {
          const Wr = Sd._parse(this._groupEntryName(rr));
          if (Wr && !Fo(Wr)) {
            const or = this._slotWriteState(rr);
            or.persisted = !0, this._mainCarriesGroupKey(rr) || (or.fingerprint = this._entryFingerprint(Wr, rr)), this._groupEntryIsStale(rr, Wr) || qZ(this.props, Wr)
          }
        }
      }
      _mainCarriesGroupKey(rr) {
        return Object.keys(this.props).some((Wr => {
          var or;
          return (null === (or = GR(Wr)) || void 0 === or ? void 0 : or.storageGroup) === rr
        }))
      }
      _groupEntryIsStale(rr, Wr) {
        const or = dg[rr];
        if (!or) return !1;
        const mr = Wr[or],
          xr = this.props[or];
        return Oo(mr) && Oo(xr) && xr > mr
      }
      refreshKey(rr) {
        var Wr;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(rr)) return;
        const or = this._splitStorage ? null === (Wr = GR(rr)) || void 0 === Wr ? void 0 : Wr.storageGroup : void 0,
          mr = or ? Sd._parse(this._groupEntryName(or)) : this.Mxr._parse(this._name);
        if (mr && rr in mr) this._setProp(rr, mr[rr], !1);
        else {
          if (or) {
            const Wr = this.Mxr._parse(this._name);
            if (Wr && rr in Wr) return void this._setProp(rr, Wr[rr], !1)
          }
          this._deleteProp(rr, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const rr = this._saveDebounceMs();
        rr > 0 ? ao(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), rr)) : this._writeNow()
      }
      flush() {
        ao(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !rr) return;
        rr || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || Bg.forEach((rr => this.refreshKey(rr))));
        const Wr = !rr && !this._storageMigrationInProgress;
        Wr || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const or = !!Wr && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && IZ.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(or && this._crossTabFeatureFlagHandlers.forEach((rr => rr())));
        const mr = this._writeEntry(this.Mxr, this._name, this.props, ng);
        "written" === mr && this._rememberCurrentCookieProperties(this.props), "failed" !== mr && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), or && this._crossTabFeatureFlagHandlers.forEach((rr => rr()))
      }
      _writeNowSplit() {
        const {
          main: rr,
          groups: Wr
        } = this._partitionProps(), or = this._writeEntry(this.Mxr, this._name, rr, ng);
        "written" === or && this._rememberCurrentCookieProperties(rr), "failed" !== or && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), Sg.forEach((rr => {
          var Wr;
          (null === (Wr = GR(rr)) || void 0 === Wr ? void 0 : Wr.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(rr)
        })));
        for (const xr of hR) {
          var mr;
          const rr = Wr[xr];
          if (Fo(rr) && !(null === (mr = this._slotState[xr]) || void 0 === mr ? void 0 : mr.persisted)) {
            Sg.forEach((rr => {
              var Wr;
              (null === (Wr = GR(rr)) || void 0 === Wr ? void 0 : Wr.storageGroup) === xr && this._pendingCrossTabFeatureFlagChanges.delete(rr)
            }));
            continue
          }
          const or = this._writeEntry(Sd, this._groupEntryName(xr), rr, xr);
          "failed" !== or && Sg.forEach((rr => {
            const Wr = GR(rr);
            (null == Wr ? void 0 : Wr.storageGroup) !== xr || "written" !== or && Wr.volatile || this._pendingCrossTabFeatureFlagChanges.delete(rr)
          }))
        }
      }
      _partitionProps() {
        const rr = {},
          Wr = {
            flags: {},
            surveys: {}
          };
        return JZ(this.props, ((or, mr) => {
          var xr;
          const Vr = null === (xr = GR(mr)) || void 0 === xr ? void 0 : xr.storageGroup;
          Vr ? Wr[Vr][mr] = or : rr[mr] = or
        })), {
          main: rr,
          groups: Wr
        }
      }
      _entryFingerprint(rr, Wr) {
        if (Wr === ng) return JSON.stringify(rr) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const or = {};
        return JZ(rr, ((rr, Wr) => {
          var mr;
          or[Wr] = (null === (mr = GR(Wr)) || void 0 === mr ? void 0 : mr.volatile) ? "__volatile__" : rr
        })), JSON.stringify(or)
      }
      _writeEntry(rr, Wr, or, mr) {
        const xr = this._slotWriteState(mr);
        if (mr !== ng && !xr.YG && !ao(xr.fingerprint)) return "skipped";
        let Vr;
        try {
          if (Vr = this._entryFingerprint(or, mr), Vr === xr.fingerprint) return xr.YG = !1, "skipped"
        } catch (rr) {
          Vr = void 0
        }
        return rr._set(Wr, or, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (xr.YG = !1, mr !== ng && (xr.persisted = !0), ao(Vr) || (xr.fingerprint = Vr), this._splitStorageEligible && (xr.storageValue = Sd._get(Wr)), "written") : (this._config.debug && IZ.warn(`failed to persist storage entry "${Wr}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: rr = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), ao(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.Mxr._remove(this._name, !1), this.Mxr._remove(this._name, !0), !rr && this._ownsSplitStorage)
          for (const Wr of hR) Sd._remove(this._groupEntryName(Wr));
        rr ? delete this._slotState[ng] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(rr, Wr, or) {
        if (Qo(rr)) {
          this.syncCookieProperties(), ao(Wr) && (Wr = "None"), this._expire_days = ao(or) ? this._default_expiry : or;
          let mr = !1;
          if (JZ(rr, ((rr, or) => {
              this.props.hasOwnProperty(or) && this.props[or] !== Wr || (this._setProp(or, rr), mr = !0)
            })), mr) return this.save(), !0
        }
        return !1
      }
      register(rr, Wr) {
        if (Qo(rr)) {
          this.syncCookieProperties(), this._expire_days = ao(Wr) ? this._default_expiry : Wr;
          let or = !1;
          if (JZ(rr, ((Wr, mr) => {
              rr.hasOwnProperty(mr) && (this.props[mr] !== Wr || Qo(Wr) || Ko(Wr)) && (this._setProp(mr, Wr), or = !0)
            })), or) return this.save(), !0
        }
        return !1
      }
      unregister(rr) {
        this.syncCookieProperties();
        const Wr = "string" == typeof rr ? [rr] : rr;
        let or = !1;
        for (const mr of Wr) mr in this.props && (this._deleteProp(mr), or = !0);
        or && this.save()
      }
      update_campaign_params() {
        const rr = null == jW ? void 0 : jW.URL;
        if (rr === this._campaign_params_url) return;
        const Wr = iR(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          or = !Fo(TZ(Wr));
        return or && this.register(Wr), this._campaign_params_url = rr, or ? Wr : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const rr = null == jW ? void 0 : jW.referrer;
          return rr ? jR(rr) : {}
        }())
      }
      update_referrer_info() {
        var rr;
        this.register_once({
          $referrer: mg(),
          $referring_domain: (null == jW ? void 0 : jW.referrer) && (null === (rr = JR(jW.referrer)) || void 0 === rr ? void 0 : rr.host) || og
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const rr = xg(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [QW]: this._storesIdentityInCookie ? {
            r: Xg(rr.r),
            u: rr.u ? Xg(rr.u) : void 0
          } : rr
        }, void 0)
      }
      get_initial_props() {
        const rr = {};
        JZ([lW, LW], (Wr => {
          const or = this.props[Wr];
          or && JZ(or, (function(Wr, or) {
            rr["$initial_" + No(or)] = Wr
          }))
        }));
        const Wr = this.props[QW];
        if (Wr) {
          const or = function(rr) {
            const Wr = Vg(rr, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              or = {};
            return JZ(Wr, (function(rr, Wr) {
              or[`$initial_${No(Wr)}`] = rr
            })), or
          }(Wr, this._config.disable_capture_url_hashes);
          qZ(rr, or)
        }
        return rr
      }
      safe_merge(rr) {
        return JZ(this.props, (function(Wr, or) {
          or in rr || (rr[or] = Wr)
        })), rr
      }
      update_config(rr, Wr, or) {
        const mr = rr.persistence !== Wr.persistence,
          xr = !((rr, Wr) => {
            if (rr.length !== Wr.length) return !1;
            const or = [...rr].sort(),
              mr = [...Wr].sort();
            return or.every(((rr, Wr) => rr === mr[Wr]))
          })(rr.cookie_persisted_properties || [], Wr.cookie_persisted_properties || []),
          Vr = mr || xr,
          Zr = rr.cookieWinsOnConflict !== Wr.cookieWinsOnConflict,
          dr = rr.disable_persistence || !!or,
          Rr = !!this._disabled && !dr;
        dr || this._syncCookieProperties(Wr, Rr), this._config = rr, !dr && (mr || xr || Zr) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(Lx(Lx({}, rr), {}, {
          cookie_persisted_properties: Wr.cookie_persisted_properties
        }), Rr));
        const gr = Vr || Zr ? this._buildStorage(rr) : this.Mxr;
        this._truncateExistingPersonInfoForCookie();
        const Xr = this._resolveSplitStorage(rr),
          nr = Vr || Xr !== this._splitStorage,
          Sr = !dr && (nr || rr.cross_subdomain_cookie !== this._cross_subdomain || rr.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(Rr);
        this._storageMigrationInProgress = nr;
        try {
          if (this._default_expiry = this._expire_days = rr.cookie_expiration, this.set_disabled(dr), this.set_cross_subdomain(rr.cross_subdomain_cookie), this.set_secure(rr.secure_cookie), nr) {
            const rr = this.props;
            this.clear(), this.Mxr = gr, this._splitStorage = Xr, this.props = rr, this.save()
          } else Zr && (this.Mxr = gr, dr || (delete this._slotState[ng], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, Sr && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const rr = this.props[QW];
        if (!this._storesIdentityInCookie || !Qo(rr) || "string" != typeof rr.r) return;
        const Wr = Xg(rr.r),
          or = "string" == typeof rr.u ? Xg(rr.u) : rr.u;
        Wr === rr.r && or === rr.u || this._setProp(QW, Lx(Lx({}, rr), {}, {
          r: Wr,
          u: or
        }))
      }
      set_disabled(rr) {
        this._disabled = rr, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(rr) {
        rr !== this._cross_subdomain && (this._cross_subdomain = rr, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(rr) {
        rr !== this._secure && (this._secure = rr, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(rr, Wr) {
        const or = this.props.__timers || {};
        or[rr] = Wr, this._setProp(hr, or), this.save()
      }
      remove_event_timer(rr) {
        const Wr = this.props.__timers || {},
          or = Wr[rr];
        return ao(or) || (delete Wr[rr], this._setProp(hr, Wr), this.save()), or
      }
      get_property(rr) {
        return this.props[rr]
      }
      set_property(rr, Wr) {
        this._setProp(rr, Wr), this.save()
      }
      _setProp(rr, Wr) {
        let or = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var mr;
        const xr = this.props[rr];
        this.props[rr] = Wr, or && ("distinct_id" !== rr && "$user_state" !== rr || xr === Wr || (this._localIdentityChangePending = !0), Ng(rr) && !Ug(xr, Wr) && this._metaIdentifierChangePending.add(rr), this._markPendingCrossTabFeatureFlagChanges(rr, xr, Wr), (null === (mr = GR(rr)) || void 0 === mr ? void 0 : mr.volatile) || this._markGroupDirty(rr))
      }
      _deleteProp(rr) {
        let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[rr], Wr && (Eg(rr) && this._setCrossTabFeatureFlagChangesPending(rr, !0), Ng(rr) && this._metaIdentifierChangePending.add(rr), this._markGroupDirty(rr))
      }
      _markGroupDirty(rr) {
        var Wr;
        const or = null === (Wr = GR(rr)) || void 0 === Wr ? void 0 : Wr.storageGroup;
        or && (this._slotWriteState(or).YG = !0)
      }
      _slotWriteState(rr) {
        return this._slotState[rr] || (this._slotState[rr] = {})
      }
    };
    const Kg = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      Lg = "events",
      lg = "cancelEvents",
      Qg = "popover",
      Fg = "api",
      ag = "widget",
      Cg = "survey shown",
      Ag = "survey dismissed",
      fg = "survey sent",
      wg = "$survey_id",
      Og = "$survey_iteration",
      kg = "$survey_last_seen_date",
      hg = "popover",
      cg = "inline";

    function bg(rr) {
      let Wr = !0;
      return {
        dispose() {
          if (Wr) {
            Wr = !1;
            const or = rr();
            or && Lo(or.then) && or.then(void 0, (() => {}))
          }
        }
      }
    }
    const Gg = "product tour shown",
      tg = "$product_tour_last_seen_date",
      eg = "$product_tour_type",
      Ig = vZ("[RateLimiter]");
    var vg = class {
      constructor(rr) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = rr => {
          const Wr = rr.text;
          if (Wr && Wr.length) try {
            (JSON.parse(Wr).quota_limited || []).forEach((rr => {
              Ig.info(`${rr||"events"} is quota limited.`), this.serverLimits[rr] = (new Date).getTime() + 6e4
            }))
          } catch (rr) {
            return void Ig.warn(`could not rate limit - continuing. Error: "${null==rr?void 0:rr.message}"`, {
              text: Wr
            })
          }
        }, this.instance = rr, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var rr;
        return (null === (rr = this.instance.config.rate_limiting) || void 0 === rr ? void 0 : rr.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var rr;
        return Math.max((null === (rr = this.instance.config.rate_limiting) || void 0 === rr ? void 0 : rr.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var Wr, or, mr;
        const {
          captureEventsBurstLimit: xr,
          captureEventsPerSecond: Vr
        } = this, Zr = (new Date).getTime(), dr = null !== (Wr = null === (or = this.instance.persistence) || void 0 === or ? void 0 : or.get_property("$capture_rate_limit")) && void 0 !== Wr ? Wr : {
          tokens: xr,
          last: Zr
        };
        dr.tokens += (Zr - dr.last) / 1e3 * Vr, dr.last = Zr, dr.tokens > xr && (dr.tokens = xr);
        const Rr = 1 > dr.tokens;
        if (Rr || rr || (dr.tokens = Math.max(0, dr.tokens - 1)), Rr && !rr) {
          const rr = (Oo(dr.dropped) ? dr.dropped : 0) + 1;
          dr.dropped = rr, !this.lastEventRateLimited && this._captureWarning(rr) && (dr.dropped = 0)
        }
        return this.lastEventRateLimited = Rr, null === (mr = this.instance.persistence) || void 0 === mr || mr.set_property("$capture_rate_limit", dr), {
          isRateLimited: Rr,
          remainingTokens: dr.tokens
        }
      }
      _isPropertyAllowed(rr) {
        const Wr = this.instance.config.property_denylist;
        return !Ko(Wr) || !Wr.includes(rr)
      }
      _triggeringPage() {
        var rr;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == ro ? void 0 : ro.pathname)) return `${null!==(rr=ro.origin)&&void 0!==rr?rr:""}${ro.pathname}`
      }
      _captureWarning(rr) {
        var Wr, or;
        const {
          captureEventsBurstLimit: mr,
          captureEventsPerSecond: xr
        } = this, Vr = this._triggeringPage(), Zr = this._isPropertyAllowed("$session_id") ? null === (Wr = (or = this.instance).get_session_id) || void 0 === Wr ? void 0 : Wr.call(or) : void 0, dr = [`${rr} event(s) dropped since the last warning`, Vr ? `triggered on ${Vr}` : void 0, Zr ? `session ${Zr}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${dr}. Config is set to ${xr} events per second and ${mr} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(rr) {
        const Wr = this.serverLimits[rr || "events"] || !1;
        return !1 !== Wr && (new Date).getTime() < Wr
      }
    };
    const Mg = vZ("[RemoteConfig]");
    var Jg = class {
      constructor(rr) {
        this._instance = rr
      }
      get remoteConfig() {
        var rr;
        return null === (rr = Ro._POSTHOG_REMOTE_CONFIG) || void 0 === rr || null === (rr = rr[this._instance.config.token]) || void 0 === rr ? void 0 : rr.config
      }
      _loadRemoteConfigJs(rr) {
        var Wr, or, mr;
        (null === (Wr = Ro.__PosthogExtensions__) || void 0 === Wr ? void 0 : Wr.loadExternalDependency) ? null === (or = Ro.__PosthogExtensions__) || void 0 === or || null === (mr = or.loadExternalDependency) || void 0 === mr || mr.call(or, this._instance, "remote-config", (() => rr(this.remoteConfig))): rr()
      }
      _loadRemoteConfigJSON(rr) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: rr
        })
      }
      load() {
        try {
          if (this.remoteConfig) return Mg.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void Mg.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((rr => {
            if (!rr) return Mg.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((rr => {
              this._onRemoteConfig(rr.json, rr)
            }));
            this._onRemoteConfig(rr)
          }))
        } catch (mr) {
          Mg.error("Error loading remote config", mr), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(rr, Wr) {
        !rr && Wr && (0 === Wr.statusCode ? Wr.error || Mg.warn("Failed to fetch remote config from PostHog.") : Mg.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(rr ? {
            ok: !0,
            config: rr
          } : {
            ok: !1
          })
        } catch (rr) {
          Mg.error("Error applying remote config", rr)
        }
        if (!1 !== (null == rr ? void 0 : rr.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var or;
          null === (or = this._instance.featureFlags) || void 0 === or || or.ensureFlagsLoaded()
        } catch (rr) {
          Mg.error("Error loading feature flags", rr)
        }
      }
    };
    var qg = Uint8Array,
      Hg = Uint16Array,
      ug = Uint32Array,
      Tg = new qg([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      Yg = new qg([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      sg = new qg([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      yg = function(rr, Wr) {
        for (var or = new Hg(31), mr = 0; 31 > mr; ++mr) or[mr] = Wr += 1 << rr[mr - 1];
        var xr = new ug(or[30]);
        for (mr = 1; 30 > mr; ++mr)
          for (var Vr = or[mr]; or[mr + 1] > Vr; ++Vr) xr[Vr] = Vr - or[mr] << 5 | mr;
        return [or, xr]
      },
      ig = yg(Tg, 2),
      Pg = ig[1];
    ig[0][28] = 258, Pg[258] = 28;
    for (var jg = yg(Yg, 0)[1], rX = new Hg(32768), WX = 0; 32768 > WX; ++WX) {
      var oX = (43690 & WX) >>> 1 | (21845 & WX) << 1;
      rX[WX] = ((65280 & (oX = (61680 & (oX = (52428 & oX) >>> 2 | (13107 & oX) << 2)) >>> 4 | (3855 & oX) << 4)) >>> 8 | (255 & oX) << 8) >>> 1
    }
    var mX = function(rr, Wr, or) {
        for (var mr = rr.length, xr = 0, Vr = new Hg(Wr); mr > xr; ++xr) ++Vr[rr[xr] - 1];
        var Zr, dr = new Hg(Wr);
        for (xr = 0; Wr > xr; ++xr) dr[xr] = dr[xr - 1] + Vr[xr - 1] << 1;
        if (or) {
          Zr = new Hg(1 << Wr);
          var Rr = 15 - Wr;
          for (xr = 0; mr > xr; ++xr)
            if (rr[xr])
              for (var gr = xr << 4 | rr[xr], Xr = Wr - rr[xr], nr = dr[rr[xr] - 1]++ << Xr, Sr = nr | (1 << Xr) - 1; Sr >= nr; ++nr) Zr[rX[nr] >>> Rr] = gr
        } else
          for (Zr = new Hg(mr), xr = 0; mr > xr; ++xr) Zr[xr] = rX[dr[rr[xr] - 1]++] >>> 15 - rr[xr];
        return Zr
      },
      xX = new qg(288);
    for (WX = 0; 144 > WX; ++WX) xX[WX] = 8;
    for (WX = 144; 256 > WX; ++WX) xX[WX] = 9;
    for (WX = 256; 280 > WX; ++WX) xX[WX] = 7;
    for (WX = 280; 288 > WX; ++WX) xX[WX] = 8;
    var VX = new qg(32);
    for (WX = 0; 32 > WX; ++WX) VX[WX] = 5;
    var ZX = mX(xX, 9, 0),
      dX = mX(VX, 5, 0),
      RX = function(rr) {
        return (rr / 8 | 0) + (7 & rr && 1)
      },
      gX = function(rr, Wr, or) {
        (null == Wr || 0 > Wr) && (Wr = 0), (null == or || or > rr.length) && (or = rr.length);
        var mr = new(rr instanceof Hg ? Hg : rr instanceof ug ? ug : qg)(or - Wr);
        return mr.set(rr.subarray(Wr, or)), mr
      },
      XX = function(rr, Wr, or) {
        var mr = Wr / 8 | 0;
        rr[mr] |= or <<= 7 & Wr, rr[mr + 1] |= or >>> 8
      },
      nX = function(rr, Wr, or) {
        var mr = Wr / 8 | 0;
        rr[mr] |= or <<= 7 & Wr, rr[mr + 1] |= or >>> 8, rr[mr + 2] |= or >>> 16
      },
      SX = function(rr, Wr) {
        for (var or = [], mr = 0; rr.length > mr; ++mr) rr[mr] && or.push({
          s: mr,
          f: rr[mr]
        });
        var xr = or.length,
          Vr = or.slice();
        if (!xr) return [new qg(0), 0];
        if (1 == xr) {
          var Zr = new qg(or[0].s + 1);
          return Zr[or[0].s] = 1, [Zr, 1]
        }
        or.sort((function(rr, Wr) {
          return rr.f - Wr.f
        })), or.push({
          s: -1,
          f: 25001
        });
        var dr = or[0],
          Rr = or[1],
          gr = 0,
          Xr = 1,
          nr = 2;
        for (or[0] = {
            s: -1,
            f: dr.f + Rr.f,
            l: dr,
            r: Rr
          }; Xr != xr - 1;) dr = or[or[nr].f > or[gr].f ? gr++ : nr++], Rr = or[gr != Xr && or[nr].f > or[gr].f ? gr++ : nr++], or[Xr++] = {
          s: -1,
          f: dr.f + Rr.f,
          l: dr,
          r: Rr
        };
        var Sr = Vr[0].s;
        for (mr = 1; xr > mr; ++mr) Vr[mr].s > Sr && (Sr = Vr[mr].s);
        var Er = new Hg(Sr + 1),
          Br = EX(or[Xr - 1], Er, 0);
        if (Br > Wr) {
          mr = 0;
          var Nr = 0,
            Ur = Br - Wr,
            zr = 1 << Ur;
          for (Vr.sort((function(rr, Wr) {
              return Er[Wr.s] - Er[rr.s] || rr.f - Wr.f
            })); xr > mr; ++mr) {
            var Dr = Vr[mr].s;
            if (Wr >= Er[Dr]) break;
            Nr += zr - (1 << Br - Er[Dr]), Er[Dr] = Wr
          }
          for (Nr >>>= Ur; Nr > 0;) {
            var pr = Vr[mr].s;
            Wr > Er[pr] ? Nr -= 1 << Wr - Er[pr]++ - 1 : ++mr
          }
          for (; mr >= 0 && Nr; --mr) {
            var Kr = Vr[mr].s;
            Er[Kr] == Wr && (--Er[Kr], ++Nr)
          }
          Br = Wr
        }
        return [new qg(Er), Br]
      },
      EX = function(rr, Wr, or) {
        return -1 == rr.s ? Math.max(EX(rr.l, Wr, or + 1), EX(rr.r, Wr, or + 1)) : Wr[rr.s] = or
      },
      BX = function(rr) {
        for (var Wr = rr.length; Wr && !rr[--Wr];);
        for (var or = new Hg(++Wr), mr = 0, xr = rr[0], Vr = 1, Zr = function(rr) {
            or[mr++] = rr
          }, dr = 1; Wr >= dr; ++dr)
          if (rr[dr] == xr && dr != Wr) ++Vr;
          else {
            if (!xr && Vr > 2) {
              for (; Vr > 138; Vr -= 138) Zr(32754);
              Vr > 2 && (Zr(Vr > 10 ? Vr - 11 << 5 | 28690 : Vr - 3 << 5 | 12305), Vr = 0)
            } else if (Vr > 3) {
              for (Zr(xr), --Vr; Vr > 6; Vr -= 6) Zr(8304);
              Vr > 2 && (Zr(Vr - 3 << 5 | 8208), Vr = 0)
            }
            for (; Vr--;) Zr(xr);
            Vr = 1, xr = rr[dr]
          } return [or.subarray(0, mr), Wr]
      },
      NX = function(rr, Wr) {
        for (var or = 0, mr = 0; Wr.length > mr; ++mr) or += rr[mr] * Wr[mr];
        return or
      },
      UX = function(rr, Wr, or) {
        var mr = or.length,
          xr = RX(Wr + 2);
        rr[xr] = 255 & mr, rr[xr + 1] = mr >>> 8, rr[xr + 2] = 255 ^ rr[xr], rr[xr + 3] = 255 ^ rr[xr + 1];
        for (var Vr = 0; mr > Vr; ++Vr) rr[xr + Vr + 4] = or[Vr];
        return 8 * (xr + 4 + mr)
      },
      zX = function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr, Xr) {
        XX(Wr, Xr++, or), ++xr[256];
        for (var nr = SX(xr, 15), Sr = nr[0], Er = nr[1], Br = SX(Vr, 15), Nr = Br[0], Ur = Br[1], zr = BX(Sr), Dr = zr[0], pr = zr[1], Kr = BX(Nr), Lr = Kr[0], lr = Kr[1], Qr = new Hg(19), Fr = 0; Dr.length > Fr; ++Fr) Qr[31 & Dr[Fr]]++;
        for (Fr = 0; Lr.length > Fr; ++Fr) Qr[31 & Lr[Fr]]++;
        for (var ar = SX(Qr, 7), Cr = ar[0], Ar = ar[1], fr = 19; fr > 4 && !Cr[sg[fr - 1]]; --fr);
        var wr, Or, kr, hr, cr = gr + 5 << 3,
          br = NX(xr, xX) + NX(Vr, VX) + Zr,
          Gr = NX(xr, Sr) + NX(Vr, Nr) + Zr + 14 + 3 * fr + NX(Qr, Cr) + (2 * Qr[16] + 3 * Qr[17] + 7 * Qr[18]);
        if (br >= cr && Gr >= cr) return UX(Wr, Xr, rr.subarray(Rr, Rr + gr));
        if (XX(Wr, Xr, 1 + (br > Gr)), Xr += 2, br > Gr) {
          wr = mX(Sr, Er, 0), Or = Sr, kr = mX(Nr, Ur, 0), hr = Nr;
          var tr = mX(Cr, Ar, 0);
          for (XX(Wr, Xr, pr - 257), XX(Wr, Xr + 5, lr - 1), XX(Wr, Xr + 10, fr - 4), Xr += 14, Fr = 0; fr > Fr; ++Fr) XX(Wr, Xr + 3 * Fr, Cr[sg[Fr]]);
          Xr += 3 * fr;
          for (var er = [Dr, Lr], Ir = 0; 2 > Ir; ++Ir) {
            var vr = er[Ir];
            for (Fr = 0; vr.length > Fr; ++Fr) XX(Wr, Xr, tr[Mr = 31 & vr[Fr]]), Xr += Cr[Mr], Mr > 15 && (XX(Wr, Xr, vr[Fr] >>> 5 & 127), Xr += vr[Fr] >>> 12)
          }
        } else wr = ZX, Or = xX, kr = dX, hr = VX;
        for (Fr = 0; dr > Fr; ++Fr)
          if (mr[Fr] > 255) {
            var Mr;
            nX(Wr, Xr, wr[257 + (Mr = mr[Fr] >>> 18 & 31)]), Xr += Or[Mr + 257], Mr > 7 && (XX(Wr, Xr, mr[Fr] >>> 23 & 31), Xr += Tg[Mr]);
            var Jr = 31 & mr[Fr];
            nX(Wr, Xr, kr[Jr]), Xr += hr[Jr], Jr > 3 && (nX(Wr, Xr, mr[Fr] >>> 5 & 8191), Xr += Yg[Jr])
          } else nX(Wr, Xr, wr[mr[Fr]]), Xr += Or[mr[Fr]];
        return nX(Wr, Xr, wr[256]), Xr + Or[256]
      },
      DX = new ug([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      pX = (new qg(0), function() {
        for (var rr = new ug(256), Wr = 0; 256 > Wr; ++Wr) {
          for (var or = Wr, mr = 9; --mr;) or = (1 & or && 3988292384) ^ or >>> 1;
          rr[Wr] = or
        }
        return rr
      }()),
      KX = function(rr, Wr, or) {
        for (; or; ++Wr) rr[Wr] = or, or >>>= 8
      };
    const LX = !!oo || !!Wo,
      lX = new WeakMap,
      QX = "text/plain";
    let FX = 0,
      aX = !1;
    const CX = (rr, Wr) => {
        const [or, mr] = rr.split("#"), [xr, Vr] = or.split("?");
        if (!Vr) return rr;
        const Zr = Vr.split("&").filter((rr => rr.split("=")[0] !== Wr)).join("&");
        return `${xr}${Zr?`?${Zr}`:""}${mr?`#${mr}`:""}`
      },
      AX = function(rr, Wr) {
        let or = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var mr;
        const [xr, Vr] = rr.split("?"), Zr = Lx({}, Wr), dr = null !== (mr = null == Vr ? void 0 : Vr.split("&").map((rr => {
          var Wr;
          const [mr, xr] = rr.split("="), Vr = or && null !== (Wr = Zr[mr]) && void 0 !== Wr ? Wr : xr;
          return delete Zr[mr], `${mr}=${Vr}`
        }))) && void 0 !== mr ? mr : [], Rr = function(rr) {
          let Wr, or, mr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const xr = [];
          return JZ(rr, (function(rr, mr) {
            ao(rr) || ao(mr) || "undefined" === mr || (Wr = encodeURIComponent((rr => rr instanceof File)(rr) ? rr.name : rr.toString()), or = encodeURIComponent(mr), xr[xr.length] = or + "=" + Wr)
          })), xr.join(mr)
        }(Zr);
        return Rr && dr.push(Rr), dr.length > 0 ? `${xr}?${dr.join("&")}` : xr
      },
      fX = rr => {
        if (rr._encodedBody) return rr._encodedBody;
        const {
          data: Wr,
          compression: or
        } = rr;
        if (!Wr) return;
        if (or === Kg.GZipJS) {
          const rr = function(rr, Wr) {
            void 0 === Wr && (Wr = {});
            var or = function() {
                var rr = 4294967295;
                return {
                  p(Wr) {
                    for (var or = rr, mr = 0; Wr.length > mr; ++mr) or = pX[255 & or ^ Wr[mr]] ^ or >>> 8;
                    rr = or
                  },
                  d: () => 4294967295 ^ rr
                }
              }(),
              mr = rr.length;
            or.p(rr);
            var xr, Vr, Zr, dr, Rr = (dr = 10 + ((xr = Wr).filename && xr.filename.length + 1 || 0), function(rr, Wr, or, mr, xr, Vr) {
                var Zr = rr.length,
                  dr = new qg(mr + Zr + 5 * (1 + Math.floor(Zr / 7e3)) + 8),
                  Rr = dr.subarray(mr, dr.length - 8),
                  gr = 0;
                if (!Wr || 8 > Zr)
                  for (var Xr = 0; Zr >= Xr; Xr += 65535) {
                    var nr = Xr + 65535;
                    Zr > nr ? gr = UX(Rr, gr, rr.subarray(Xr, nr)) : (Rr[Xr] = Vr, gr = UX(Rr, gr, rr.subarray(Xr, Zr)))
                  } else {
                    for (var Sr = DX[Wr - 1], Er = Sr >>> 13, Br = 8191 & Sr, Nr = (1 << or) - 1, Ur = new Hg(32768), zr = new Hg(Nr + 1), Dr = Math.ceil(or / 3), pr = 2 * Dr, Kr = function(Wr) {
                        return (rr[Wr] ^ rr[Wr + 1] << Dr ^ rr[Wr + 2] << pr) & Nr
                      }, Lr = new ug(25e3), lr = new Hg(288), Qr = new Hg(32), Fr = 0, ar = 0, Cr = (Xr = 0, 0), Ar = 0, fr = 0; Zr > Xr; ++Xr) {
                      var wr = Kr(Xr),
                        Or = 32767 & Xr,
                        kr = zr[wr];
                      if (Ur[Or] = kr, zr[wr] = Or, Xr >= Ar) {
                        var hr = Zr - Xr;
                        if ((Fr > 7e3 || Cr > 24576) && hr > 423) {
                          gr = zX(rr, Rr, 0, Lr, lr, Qr, ar, Cr, fr, Xr - fr, gr), Cr = Fr = ar = 0, fr = Xr;
                          for (var cr = 0; 286 > cr; ++cr) lr[cr] = 0;
                          for (cr = 0; 30 > cr; ++cr) Qr[cr] = 0
                        }
                        var br = 2,
                          Gr = 0,
                          tr = Br,
                          er = Or - kr & 32767;
                        if (hr > 2 && wr == Kr(Xr - er))
                          for (var Ir = Math.min(Er, hr) - 1, vr = Math.min(32767, Xr), Mr = Math.min(258, hr); vr >= er && --tr && Or != kr;) {
                            if (rr[Xr + br] == rr[Xr + br - er]) {
                              for (var Jr = 0; Mr > Jr && rr[Xr + Jr] == rr[Xr + Jr - er]; ++Jr);
                              if (Jr > br) {
                                if (br = Jr, Gr = er, Jr > Ir) break;
                                var qr = Math.min(er, Jr - 2),
                                  Hr = 0;
                                for (cr = 0; qr > cr; ++cr) {
                                  var ur = Xr - er + cr + 32768 & 32767,
                                    Tr = ur - Ur[ur] + 32768 & 32767;
                                  Tr > Hr && (Hr = Tr, kr = ur)
                                }
                              }
                            }
                            er += (Or = kr) - (kr = Ur[Or]) + 32768 & 32767
                          }
                        if (Gr) {
                          Lr[Cr++] = 268435456 | Pg[br] << 18 | jg[Gr];
                          var Yr = 31 & Pg[br],
                            sr = 31 & jg[Gr];
                          ar += Tg[Yr] + Yg[sr], ++lr[257 + Yr], ++Qr[sr], Ar = Xr + br, ++Fr
                        } else Lr[Cr++] = rr[Xr], ++lr[rr[Xr]]
                      }
                    }
                    gr = zX(rr, Rr, Vr, Lr, lr, Qr, ar, Cr, fr, Xr - fr, gr)
                  }
                return gX(dr, 0, mr + RX(gr) + 8)
              }(Vr = rr, null == (Zr = Wr).level ? 6 : Zr.level, null == Zr.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Vr.length)))) : 12 + Zr.mem, dr, 0, !0)),
              gr = Rr.length;
            return function(rr, Wr) {
              var or = Wr.filename;
              if (rr[0] = 31, rr[1] = 139, rr[2] = 8, rr[8] = 2 > Wr.level ? 4 : 9 == Wr.level ? 2 : 0, rr[9] = 3, 0 != Wr.mtime && KX(rr, 4, Math.floor(new Date(Wr.mtime || Date.now()) / 1e3)), or) {
                rr[3] = 8;
                for (var mr = 0; or.length >= mr; ++mr) rr[mr + 10] = or.charCodeAt(mr)
              }
            }(Rr, Wr), KX(Rr, gr - 8, or.d()), KX(Rr, gr - 4, mr), Rr
          }(function(rr) {
            var Wr = rr.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(rr);
            for (var or = new qg(rr.length + (rr.length >>> 1)), mr = 0, xr = function(rr) {
                or[mr++] = rr
              }, Vr = 0; Wr > Vr; ++Vr) {
              if (mr + 5 > or.length) {
                var Zr = new qg(mr + 8 + (Wr - Vr << 1));
                Zr.set(or), or = Zr
              }
              var dr = rr.charCodeAt(Vr);
              128 > dr ? xr(dr) : 2048 > dr ? (xr(192 | dr >>> 6), xr(128 | 63 & dr)) : dr > 55295 && 57344 > dr ? (xr(240 | (dr = 65536 + (1047552 & dr) | 1023 & rr.charCodeAt(++Vr)) >>> 18), xr(128 | dr >>> 12 & 63), xr(128 | dr >>> 6 & 63), xr(128 | 63 & dr)) : (xr(224 | dr >>> 12), xr(128 | dr >>> 6 & 63), xr(128 | 63 & dr))
            }
            return gX(or, 0, mr)
          }(MR(Wr)), {
            mtime: 0
          });
          return {
            contentType: QX,
            body: rr.buffer.slice(rr.byteOffset, rr.byteOffset + rr.byteLength),
            estimatedSize: rr.byteLength
          }
        }
        if (or === Kg.Base64) {
          const rr = function(rr) {
              return rr ? btoa(encodeURIComponent(rr).replace(/%([0-9A-F]{2})/g, ((rr, Wr) => String.fromCharCode(parseInt(Wr, 16))))) : rr
            }(MR(Wr)),
            or = (rr => "data=" + encodeURIComponent("string" == typeof rr ? rr : MR(rr)))(rr);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: or,
            estimatedSize: new Blob([or]).size
          }
        }
        const mr = MR(Wr);
        return {
          contentType: "application/json",
          body: mr,
          estimatedSize: new Blob([mr]).size
        }
      },
      wX = rr => {
        const Wr = () => "sendBeacon" === rr.transport ? {
          url: AX(rr.url, {
            compression: Kg.Base64
          }),
          encodedBody: fX(Lx(Lx({}, rr), {}, {
            compression: Kg.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: CX(rr.url, "compression"),
          encodedBody: fX(Lx(Lx({}, rr), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let or;
        try {
          or = fX(rr)
        } catch (or) {
          if (LV(rr.compression, qR(rr.url, "compression"))) return IZ.error("Failed to gzip request body, sending uncompressed payload", or), Wr();
          throw or
        }
        return or && LV(rr.compression, qR(rr.url, "compression")) && !((mr = or.body) instanceof ArrayBuffer ? KV(new Uint8Array(mr)) : ArrayBuffer.isView(mr) && KV(new Uint8Array(mr.buffer, mr.byteOffset, mr.byteLength))) ? (aX = !0, Wr()) : {
          url: rr.url,
          encodedBody: or
        };
        var mr
      },
      OX = rr => {
        try {
          return wX(rr)
        } catch (Vr) {
          var Wr;
          return IZ.error(Vr), void(null === (Wr = rr.callback) || void 0 === Wr || Wr.call(rr, {
            statusCode: 0,
            error: Vr
          }))
        }
      },
      kX = function() {
        var rr = uo((function*(rr) {
          const Wr = yield function(rr) {
            return AV.apply(this, arguments)
          }(MR(rr.data), Vr.DEBUG, {
            rethrow: !0
          });
          if (!Wr) return rr;
          const or = yield Wr.arrayBuffer();
          return Lx(Lx({}, rr), {}, {
            _encodedBody: {
              contentType: QX,
              body: or,
              estimatedSize: or.byteLength
            }
          })
        }));
        return function(Wr) {
          return rr.apply(this, arguments)
        }
      }(),
      hX = /Failed to fetch|NetworkError|Load failed/i,
      cX = rr => "TypeError" === (null == rr ? void 0 : rr.name) && hX.test((null == rr ? void 0 : rr.message) || ""),
      bX = rr => {
        try {
          const Wr = function(rr) {
            let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof rr || !rr) return;
            const or = rr.trim(),
              mr = /^\d+\s*,/.test(or) ? or.slice(0, or.indexOf(",")).trim() : or;
            if (/^\d+$/.test(mr)) {
              const rr = 1e3 * Math.min(Number(mr), 300);
              return rr > 0 ? rr : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(mr)) return;
            const xr = /^\w{3} \w{3} /.test(mr) ? mr + " GMT" : mr,
              Vr = Date.parse(xr) - Wr;
            return Number.isFinite(Vr) && Vr > 0 ? Math.min(Vr, Rx) : void 0
          }(rr());
          return ao(Wr) ? void 0 : Math.min(Wr, 3e4)
        } catch (rr) {
          return
        }
      },
      GX = rr => {
        const Wr = OX(rr);
        if (!Wr) return;
        const or = new oo;
        lX.set(or, !0);
        const {
          url: mr,
          encodedBody: xr
        } = Wr;
        or.open(rr.method || "GET", mr, !0);
        const {
          contentType: Vr,
          body: Zr
        } = null != xr ? xr : {};
        JZ(rr.headers, (function(rr, Wr) {
          or.setRequestHeader(Wr, rr)
        })), Vr && or.setRequestHeader("Content-Type", Vr), rr.timeout && (or.timeout = rr.timeout), or.onreadystatechange = () => {
          if (4 === or.readyState) {
            var Wr;
            const mr = {
              statusCode: or.status,
              text: or.responseText
            };
            if (200 === or.status) try {
              mr.json = JSON.parse(or.responseText)
            } catch (rr) {}
            null === (Wr = rr.callback) || void 0 === Wr || Wr.call(rr, mr, bX((() => or.getResponseHeader("Retry-After"))))
          }
        }, or.send(Zr)
      },
      tX = rr => {
        const Wr = OX(rr);
        if (!Wr) return;
        const {
          url: or,
          encodedBody: mr
        } = Wr, {
          contentType: xr,
          body: Vr,
          estimatedSize: Zr
        } = null != mr ? mr : {}, dr = new Headers;
        JZ(rr.headers, (function(rr, Wr) {
          dr.append(Wr, rr)
        })), xr && dr.append("Content-Type", xr);
        let Rr = null,
          gr = !1;
        if (mo) {
          const Wr = new mo;
          Rr = {
            signal: Wr.signal,
            timeout: setTimeout((() => {
              gr = !0;
              try {
                Wr.abort(Sx("AbortError", "PostHog request timed out" + ((or = rr.timeout) ? ` after ${or}ms` : "")))
              } catch (rr) {
                nr(rr)
              }
              var or
            }), rr.timeout)
          }
        }
        let Xr = !1;
        const nr = Wr => {
          var or;
          Xr || (Xr = !0, gr && "AbortError" === (null == Wr ? void 0 : Wr.name) || cX(Wr) ? IZ.warn(Wr) : IZ.error(Wr), null === (or = rr.callback) || void 0 === or || or.call(rr, {
            statusCode: 0,
            error: Wr
          }))
        };
        let Sr = 0;
        const Er = () => {
          FX -= Sr, Sr = 0, Rr && clearTimeout(Rr.timeout)
        };
        try {
          const Wr = Lx({
              method: (null == rr ? void 0 : rr.method) || "GET",
              headers: dr,
              referrerPolicy: "strict-origin",
              body: Vr,
              signal: null == Rr ? void 0 : Rr.signal
            }, rr.fetchOptions),
            mr = null != Zr ? Zr : ao(Vr) ? 0 : void 0;
          Wr.keepalive = "POST" === Wr.method && !rr._keepaliveDisabled && !1 !== Wr.keepalive && Wr.body === Vr && !ao(mr) && mr >= 0 && 52428.8 > FX + mr, Wr.keepalive && (Sr = mr, FX += Sr), Wo(or, Wr).then((Wr => Wr.text().then((or => {
            var mr;
            if (Xr) return;
            const xr = {
              statusCode: Wr.status,
              text: or
            };
            if (200 === Wr.status) try {
              xr.json = JSON.parse(or)
            } catch (rr) {
              IZ.error(rr)
            }
            Xr = !0, Er(), null === (mr = rr.callback) || void 0 === mr || mr.call(rr, xr, bX((() => Wr.headers.get("Retry-After"))))
          })))).catch((rr => {
            Er(), nr(rr)
          })).finally(Er)
        } catch (rr) {
          Er(), nr(rr)
        }
      },
      eX = rr => {
        try {
          var Wr;
          const {
            url: or,
            encodedBody: mr
          } = wX(rr), {
            contentType: xr,
            body: Vr,
            estimatedSize: Zr
          } = null != mr ? mr : {};
          if (!Vr) return;
          const dr = Vr instanceof Blob ? Vr : new Blob([Vr], {
            type: xr
          });
          if (PW.sendBeacon(or, dr)) return;
          const Rr = Ko(rr.data) ? rr.data : null === (Wr = rr.data) || void 0 === Wr ? void 0 : Wr.batch;
          if (Ko(Rr) && Rr.length > 1 && (null != Zr ? Zr : 0) > 16384) {
            const Wr = Math.ceil(Rr.length / 2),
              or = Wr => Ko(rr.data) ? Wr : Lx(Lx({}, rr.data), {}, {
                batch: Wr
              });
            return eX(Lx(Lx({}, rr), {}, {
              data: or(Rr.slice(0, Wr))
            })), void eX(Lx(Lx({}, rr), {}, {
              data: or(Rr.slice(Wr))
            }))
          }
          IZ.warn(`Beacon of ~${null!=Zr?Zr:0} bytes was rejected by the browser, falling back to ${Wo?"fetch":"XHR"}`), Wo ? tX(Lx(Lx({}, rr), {}, {
            _keepaliveDisabled: !0
          })) : GX(rr)
        } catch (rr) {
          IZ.warn("Beacon send failed", rr)
        }
      },
      IX = (rr, Wr, or, mr) => {
        const xr = "query" === mr ? "POST" === Wr ? "sent_at" : "_" : void 0;
        return AX(or === Kg.GZipJS ? CX(rr, "compression") : rr, Lx(Lx({}, xr ? {
          [xr]: Date.now().toString()
        } : {}), or === Kg.GZipJS ? {} : {
          compression: or
        }))
      },
      vX = (() => {
        const rr = [];
        return Wo && rr.push({
          transport: "fetch",
          method: tX
        }), oo && rr.push({
          transport: "XHR",
          method: GX
        }), (null == PW ? void 0 : PW.sendBeacon) && rr.push({
          transport: "sendBeacon",
          method: eX
        }), rr
      })();
    let MX = !LX && -1 === (null == Vo ? void 0 : Vo.indexOf("MSIE")) && -1 === (null == Vo ? void 0 : Vo.indexOf("Mozilla"));

    function JX(rr, Wr, or) {
      var mr, xr, Vr;
      or && (Wr = Lx(Lx({}, Wr), {}, {
        callback: rr => or(rr)
      })), rr.__loaded ? MX ? rr.__request_queue.push(Wr) : rr.rateLimiter.isServerRateLimited(Wr.batchKey) ? Wr.fireCallbackOnDrop && (null === (xr = Wr.callback) || void 0 === xr || xr.call(Wr, {
        statusCode: 429
      })) : (Wr.transport = Wr.transport || rr.config.api_transport, Wr.headers = Lx(Lx({}, rr.config.request_headers), Wr.headers), Wr.compression = "best-available" === Wr.compression ? null !== (mr = rr.compression) && void 0 !== mr ? mr : Wr.compressionFallback : Wr.compression, (ao(rr.config.disable_beacon) ? rr.config.__preview_disable_beacon : rr.config.disable_beacon) && (Wr.disableTransport = ["sendBeacon"]), Wr.fetchOptions = Wr.fetchOptions || rr.config.fetch_options, ((rr, Wr) => {
        var or, mr, xr;
        const Vr = Lx(Lx({}, rr), {}, {
          callback: null != Wr ? Wr : Wr => {
            var or;
            return null === (or = rr.callback) || void 0 === or ? void 0 : or.call(rr, Wr)
          }
        });
        Vr.timeout = Vr.timeout || 6e4;
        const Zr = null !== (or = Vr.transport) && void 0 !== or ? or : "fetch";
        "sendBeacon" === Zr && ao(Vr.compression) && Vr.data && (Vr.compression = Kg.Base64), "POST" === Vr.method && Vr.data && ("capture-body" === Vr.timestampMode ? Vr.data = (rr => {
          var Wr, or;
          const mr = (Ko(rr) ? rr : [rr]).map((rr => Lx(Lx({}, rr), rr.timestamp instanceof Date && !isNaN(rr.timestamp.getTime()) ? {
              timestamp: rr.timestamp.toISOString()
            } : {}))),
            xr = mr[0];
          return {
            api_key: null !== (Wr = null == xr || null === (or = xr.properties) || void 0 === or ? void 0 : or.token) && void 0 !== Wr ? Wr : null == xr ? void 0 : xr.token,
            batch: mr,
            sent_at: (new Date).toISOString()
          }
        })(Vr.data) : "body" === Vr.timestampMode && (Vr.data = function(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return Ko(rr) ? rr.map((rr => Lx(Lx({}, rr), {}, {
            sent_at: Wr
          }))) : Lx(Lx({}, rr), {}, {
            sent_at: Wr
          })
        }(Vr.data))), Vr.url = IX(Vr.url, Vr.method, Vr.compression, Vr.timestampMode);
        const dr = vX.filter((rr => !Vr.disableTransport || !rr.transport || !Vr.disableTransport.includes(rr.transport))),
          Rr = null !== (mr = null === (xr = function(rr, Wr) {
            for (let or = 0; rr.length > or; or++)
              if (Wr(rr[or])) return rr[or]
          }(dr, (rr => rr.transport === Zr))) || void 0 === xr ? void 0 : xr.method) && void 0 !== mr ? mr : dr[0].method;
        if (!Rr) throw new Error("No available transport method");
        const gr = rr => {
          try {
            Rr(rr)
          } catch (rr) {
            var Wr;
            cX(rr) ? IZ.warn(rr) : IZ.error(rr), null === (Wr = Vr.callback) || void 0 === Wr || Wr.call(Vr, {
              statusCode: 0,
              error: rr
            })
          }
        };
        "sendBeacon" !== Zr && !Vr.preferSyncCompression && Vr.data && Vr.compression === Kg.GZipJS && xo && "undefined" != typeof Promise && !aX ? kX(Vr).then((rr => {
          gr(rr)
        })).catch((Wr => {
          if (lV(Wr)) return aX = !0, void gr(Lx(Lx({}, Vr), {}, {
            compression: void 0,
            url: IX(rr.url, rr.method, void 0, rr.timestampMode)
          }));
          (rr => {
            if (!rr || "object" != typeof rr) return !1;
            const Wr = "name" in rr ? String(rr.name) : "";
            return lV(rr) || Wr === pV
          })(Wr) && (aX = !0), gr(Vr)
        })) : gr(Vr)
      })(Wr, ((mr, xr) => {
        var Vr, Zr, dr;
        rr.rateLimiter.checkForLimiting(mr), 400 > mr.statusCode || null === (Vr = (Zr = rr.config).on_request_error) || void 0 === Vr || Vr.call(Zr, mr), or ? or(mr, xr) : null === (dr = Wr.callback) || void 0 === dr || dr.call(Wr, mr)
      }))) : Wr.fireCallbackOnDrop && (null === (Vr = Wr.callback) || void 0 === Vr || Vr.call(Wr, {
        statusCode: 0
      }))
    }
    var qX = class {
      constructor(rr, Wr) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = yo((null == Wr ? void 0 : Wr.flush_interval_ms) || 3e3, 250, 5e3, IZ.createLogger("flush interval"), 3e3), this._sendRequest = rr
      }
      enqueue(rr) {
        this._queue.push(rr), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const rr = this._queue.length > 0 ? this._formatQueue() : {},
          Wr = Object.values(rr);
        [...Wr.filter((rr => 0 === rr.url.indexOf("/e"))), ...Wr.filter((rr => 0 !== rr.url.indexOf("/e")))].map((rr => {
          this._sendRequestSafely(Lx(Lx({}, rr), {}, {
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
          const rr = this._formatQueue();
          for (const Wr in rr) this._sendRequestSafely(rr[Wr])
        }
      }
      _sendRequestSafely(rr, Wr) {
        try {
          this._sendRequest(rr, Wr)
        } catch (rr) {
          IZ.error(rr)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const rr = {},
          Wr = {};
        JZ(this._queue, (or => {
          var mr;
          const xr = or,
            Vr = ((xr ? xr.batchKey : null) || xr.url) + (xr.batchGroup ? `:${xr.batchGroup}` : "");
          ao(rr[Vr]) && (rr[Vr] = Lx(Lx({}, xr), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), Wr[Vr] = []), null === (mr = rr[Vr].data) || void 0 === mr || mr.push(xr.data), xr.callback && Wr[Vr].push(xr.callback)
        }));
        for (const or in Wr) {
          const mr = Wr[or];
          mr.length && (rr[or].callback = rr => {
            for (const Wr of mr) Wr(rr)
          })
        }
        return this._queue = [], rr
      }
    };
    const HX = ["retriesPerformedSoFar"];
    var uX = class {
        constructor(rr) {
          this._instance = rr, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!ao(yW) && "onLine" in yW.navigator) {
            if (this._areWeOnline = yW.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, iZ(yW, "online", this._onlineListener), iZ(yW, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(rr, Wr) {
          let {
            retriesPerformedSoFar: or
          } = rr, mr = fV(rr, HX);
          ko(or) && (mr.url = AX(mr.url, {
            retry_count: or
          })), JX(this._instance, Wr ? Lx(Lx({}, mr), {}, {
            transport: Wr
          }) : mr, ((rr, Wr) => {
            var xr;
            if (200 !== rr.statusCode && (400 > rr.statusCode || rr.statusCode >= 500)) {
              if ((0 === rr.statusCode ? 3 : 10) > (null != or ? or : 0)) return void this._enqueue(Lx({
                retriesPerformedSoFar: or
              }, mr), Wr);
              0 === rr.statusCode && IZ.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=or?or:0} retries.`)
            }
            null === (xr = mr.callback) || void 0 === xr || xr.call(mr, rr)
          }))
        }
        _enqueue(rr, Wr) {
          const or = rr.retriesPerformedSoFar || 0;
          rr.retriesPerformedSoFar = or + 1;
          const mr = Math.max(function(rr) {
              const Wr = 3e3 * Math.pow(2, rr),
                or = Wr / 2,
                mr = Math.min(18e5, Wr),
                xr = (Math.random() - .5) * (mr - or);
              return Math.ceil(mr + xr)
            }(or), null != Wr ? Wr : 0),
            xr = Date.now() + mr;
          this._queue.push({
            retryAt: xr,
            requestOptions: rr
          });
          let Vr = `Enqueued failed request for retry in ${mr}`;
          navigator.onLine || (Vr += " (Browser is offline)"), IZ.warn(Vr), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const rr = Date.now(),
            Wr = [],
            or = this._queue.filter((or => rr > or.retryAt || (Wr.push(or), !1)));
          if (this._queue = Wr, or.length > 0)
            for (const {
                requestOptions: mr
              }
              of or) this.retriableRequest(mr)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, ao(yW) || (this._onlineListener && (yW.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (yW.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: rr
            }
            of this._queue) try {
            this._instance._send_request(Lx(Lx({}, rr), {}, {
              callback: Ko(rr.data) ? void 0 : rr.callback,
              transport: "sendBeacon"
            }))
          } catch (mr) {
            IZ.error(mr)
          }
          this._queue = []
        }
      },
      TX = class {
        constructor(rr) {
          this._instance = rr, this._updateScrollData = () => {
            var rr, Wr, or, mr;
            this._context || (this._context = {});
            const xr = this.scrollElement(),
              Vr = this.scrollY(),
              Zr = xr ? Math.max(0, xr.scrollHeight - xr.clientHeight) : 0,
              dr = Vr + ((null == xr ? void 0 : xr.clientHeight) || 0),
              Rr = (null == xr ? void 0 : xr.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(Vr), this._context.maxScrollY = Math.max(Vr, null !== (rr = this._context.maxScrollY) && void 0 !== rr ? rr : 0), this._context.maxScrollHeight = Math.max(Zr, null !== (Wr = this._context.maxScrollHeight) && void 0 !== Wr ? Wr : 0), this._context.lastContentY = dr, this._context.maxContentY = Math.max(dr, null !== (or = this._context.maxContentY) && void 0 !== or ? or : 0), this._context.maxContentHeight = Math.max(Rr, null !== (mr = this._context.maxContentHeight) && void 0 !== mr ? mr : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const rr = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), rr
        }
        startMeasuringScrollPosition() {
          iZ(yW, "scroll", this._updateScrollData, {
            capture: !0
          }), iZ(yW, "scrollend", this._updateScrollData, {
            capture: !0
          }), iZ(yW, "resize", this._updateScrollData)
        }
        scrollElement() {
          var rr;
          if (!this._scrollRoot) return null == yW || null === (rr = yW.document) || void 0 === rr ? void 0 : rr.documentElement;
          {
            const rr = Ko(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const or of rr) {
              var Wr;
              const rr = null == yW || null === (Wr = yW.document) || void 0 === Wr ? void 0 : Wr.querySelector(or);
              if (rr) return rr
            }
          }
        }
        _scrollPosition(rr) {
          var Wr, or;
          const mr = "y" === rr ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const rr = this.scrollElement();
            return rr && rr[mr] || 0
          }
          return yW ? "y" === rr ? yW.scrollY || yW.pageYOffset || (null === (Wr = yW.document) || void 0 === Wr || null === (Wr = Wr.documentElement) || void 0 === Wr ? void 0 : Wr.scrollTop) || 0 : yW.scrollX || yW.pageXOffset || (null === (or = yW.document) || void 0 === or || null === (or = or.documentElement) || void 0 === or ? void 0 : or.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const YX = rr => xg(null == rr ? void 0 : rr.config.mask_personal_data_properties, null == rr ? void 0 : rr.config.custom_personal_data_properties, null == rr ? void 0 : rr.config.disable_capture_url_hashes);
    var sX = class {
        constructor(rr, Wr, or, mr) {
          this._onSessionIdCallback = rr => {
            const Wr = this._getStored();
            if (Wr && Wr.sessionId === rr) return;
            const or = {
              sessionId: rr,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [pW]: or
            })
          }, this._instance = rr, this._sessionIdManager = Wr, this._persistence = or, this._sessionSourceParamGenerator = mr || YX, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[pW]
        }
        getSetOnceProps() {
          var rr;
          const Wr = null === (rr = this._getStored()) || void 0 === rr ? void 0 : rr.props;
          return Wr ? "r" in Wr ? Vg(Wr, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: Wr.referringDomain,
            $pathname: Wr.initialPathName,
            utm_source: Wr.utm_source,
            utm_campaign: Wr.utm_campaign,
            utm_medium: Wr.utm_medium,
            utm_content: Wr.utm_content,
            utm_term: Wr.utm_term
          } : {}
        }
        getSessionProps() {
          const rr = {};
          return JZ(TZ(this.getSetOnceProps()), ((Wr, or) => {
            "$current_url" === or && (or = "url"), rr[`$session_entry_${No(or)}`] = Wr
          })), rr
        }
      },
      yX = class {
        on(rr, Wr) {
          return this._events[rr] || (this._events[rr] = []), this._events[rr].push(Wr), () => {
            this._events[rr] = this._events[rr].filter((rr => rr !== Wr))
          }
        }
        emit(rr, Wr) {
          for (const or of this._events[rr] || []) or(Wr);
          for (const or of this._events["*"] || []) or(rr, Wr)
        }
        constructor() {
          this._events = {}
        }
      };
    const iX = vZ("[SessionId]"),
      PX = 864e5;
    var jX = class {
      on(rr, Wr) {
        return this._eventEmitter.on(rr, Wr)
      }
      constructor(rr, Wr, or) {
        var mr;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new yX, this._sessionHasBeenIdleTooLong = (rr, Wr) => !(!ko(rr) || !ko(Wr)) && Math.abs(rr - Wr) > this.sessionTimeoutMs, !rr.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === rr.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = rr.config, this._persistence = rr.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = Wr || Vd, this._windowIdGenerator = or || Vd;
        const xr = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * yo(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, iX.createLogger("session_idle_timeout_seconds"), 1800), rr.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + xr + "_window_id", this._primary_window_exists_storage_key = "ph_" + xr + "_primary_window_exists", this._canUseSessionStorage()) {
          const rr = Ad._parse(this._window_id_storage_key),
            Wr = Ad._parse(this._primary_window_exists_storage_key);
          rr && !Wr ? this._windowId = rr : Ad._remove(this._window_id_storage_key), Ad._set(this._primary_window_exists_storage_key, !0)
        }(null === (mr = this._config.bootstrap) || void 0 === mr ? void 0 : mr.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(rr) {
        return ao(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(rr), this._sessionId && rr(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((Wr => Wr !== rr))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && Ad._is_supported()
      }
      _setWindowId(rr) {
        rr !== this._windowId && (this._windowId = rr, this._canUseSessionStorage() && Ad._set(this._window_id_storage_key, rr))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? Ad._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(rr) {
        const Wr = this._lastPersistedActivityTimestamp;
        return !fo(Wr) && !fo(rr) && 5e3 > Math.abs(rr - Wr)
      }
      _setSessionId(rr, Wr, or) {
        const mr = Wr !== this._sessionActivityTimestamp,
          xr = !(rr !== this._sessionId || or !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = or, this._sessionActivityTimestamp = Wr, this._sessionId = rr, xr && !mr || xr && this._isActivityChangeBelowGranularity(Wr) || (this._lastPersistedActivityTimestamp = Wr, this._persistence.register({
          [Pr]: [Wr, rr, or]
        }))
      }
      _useCrossTabRefreshHardening() {
        var rr;
        const Wr = null === (rr = this._config) || void 0 === rr ? void 0 : rr.persistence_save_debounce_ms;
        return ko(Wr) && Wr > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(Pr) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var rr;
        if (fo(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, Wr, or] = this._getSessionId();
        Wr === this._sessionId && or === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [Pr]: [this._sessionActivityTimestamp, null !== (rr = this._sessionId) && void 0 !== rr ? rr : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [rr] = this._getSessionId(), Wr = ko(rr) ? rr : 0, or = ko(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(Wr, or)
      }
      _isSessionIdleAfterCrossTabRefresh(rr) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(rr, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const rr = this._persistence.props[Pr];
        return Ko(rr) && 2 === rr.length && rr.push(rr[0]), rr || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const or = function(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const or = (rr => {
              const Wr = rr.replace(/-/g, "");
              if (32 !== Wr.length) throw new Error("Not a valid UUID");
              if ("7" !== Wr[12]) throw new Error("Not a UUIDv7");
              return parseInt(Wr.substring(0, 12), 16)
            })(rr);
            return or > Wr + 6e4 ? void iX.error("Bootstrap sessionID cannot be in the future") : or
          } catch (rr) {
            return void iX.error("Invalid sessionID in bootstrap", rr)
          }
        }(rr);
        return !ao(or) && (Wr ? this._pendingBootstrapSession = {
          sessionId: rr,
          sessionStartTimestamp: or
        } : this._setSessionId(rr, (new Date).getTime(), or), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && yW && (yW.removeEventListener(HW, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && Ad._remove(this._primary_window_exists_storage_key)
        }, iZ(yW, HW, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const mr = Wr || (new Date).getTime(),
          xr = this._sessionId;
        if (or) this._lastCookieSyncTimestamp = mr;
        else if (fo(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > mr || mr - this._lastCookieSyncTimestamp >= 1e3) {
          var Vr, Zr;
          null === (Vr = (Zr = this._persistence).syncCookieProperties) || void 0 === Vr || Vr.call(Zr), this._lastCookieSyncTimestamp = mr
        }
        let [, dr, Rr] = this._getSessionId();
        const gr = !ao(xr) && dr !== xr,
          Xr = this._freshestActivityTimestamp();
        let nr = this._getWindowId();
        const Sr = this._pendingBootstrapSession,
          Er = !!Sr && (Sr.sessionStartTimestamp > mr + 6e4 || mr - Sr.sessionStartTimestamp > PX),
          Br = Sr ? Er : ko(Rr) && Math.abs(mr - Rr) > PX;
        let Nr = !1,
          Ur = gr,
          zr = !dr || !!Sr;
        const Dr = dr;
        let pr = !zr && !rr && this._sessionHasBeenIdleTooLong(mr, Xr);
        if (pr && (pr = this._isSessionIdleAfterCrossTabRefresh(mr), pr || iX.info("cross-tab refresh kept the session alive", {
            sessionId: dr
          }), [, dr, Rr] = this._getSessionId(), pr || (zr = !dr || !!Sr)), zr || pr || Br) {
          Ur = !1;
          const rr = Sr && !Er;
          dr = rr ? Sr.sessionId : this._sessionIdGenerator(), nr = this._windowIdGenerator(), iX.info("new session ID assigned", {
            sessionId: dr,
            windowId: nr,
            bootstrapped: !!rr,
            changeReason: {
              noSessionId: zr,
              activityTimeout: pr,
              sessionPastMaximumLength: Br
            }
          }), Rr = rr ? Sr.sessionStartTimestamp : mr, this._pendingBootstrapSession = void 0, Nr = !0
        } else nr || (nr = this._windowIdGenerator(), Nr = !0), Ur = Ur || dr !== Dr, Ur && (iX.info("adopted cross-tab session id", {
          sessionId: dr,
          windowId: nr
        }), Nr = !0);
        const Kr = ko(Xr) && rr && !Br ? Xr : mr,
          Lr = ko(Rr) ? Rr : (new Date).getTime();
        this._setWindowId(nr), this._setSessionId(dr, Kr, Lr), rr || this._resetIdleTimer();
        const lr = {
          noSessionId: zr,
          activityTimeout: pr,
          sessionPastMaximumLength: Br,
          crossTabAdoption: Ur
        };
        return Nr && this._sessionIdChangedHandlers.forEach((rr => rr(dr, nr, lr))), {
          sessionId: dr,
          windowId: nr,
          sessionStartTimestamp: Lr,
          changeReason: Nr ? lr : void 0,
          lastActivityTimestamp: Xr
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const rr = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: rr
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const rn = function(rr, Wr) {
      if (!rr) return !1;
      const or = rr.userAgent;
      if (or && so(or, Wr)) return !0;
      try {
        const or = null == rr ? void 0 : rr.userAgentData;
        if ((null == or ? void 0 : or.brands) && or.brands.some((rr => so(null == rr ? void 0 : rr.brand, Wr)))) return !0
      } catch (rr) {}
      return !!rr.webdriver
    };

    function Wn() {
      return (Wn = uo((function*() {
        const rr = null == PW ? void 0 : PW.userAgentData;
        if (null == rr ? void 0 : rr.getHighEntropyValues) try {
          const Wr = yield rr.getHighEntropyValues(["model"]), or = null == Wr ? void 0 : Wr.model;
          return Co(or) && or.length > 0 ? or : void 0
        } catch (rr) {
          return void IZ.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", rr)
        }
      }))).apply(this, arguments)
    }

    function mn(rr, Wr) {
      let or = `$survey_${Wr}/${rr.id}`;
      return rr.current_iteration && rr.current_iteration > 0 && (or = `$survey_${Wr}/${rr.id}/${rr.current_iteration}`), or
    }

    function xn(rr) {
      var Wr;
      return !!(null === (Wr = rr.conditions) || void 0 === Wr || null === (Wr = Wr.events) || void 0 === Wr || null === (Wr = Wr.values) || void 0 === Wr ? void 0 : Wr.length)
    }
    const Vn = (rr, Wr) => {
        if (!(rr => {
            try {
              new RegExp(rr)
            } catch (rr) {
              return !1
            }
            return !0
          })(Wr)) return !1;
        try {
          return new RegExp(Wr).test(rr)
        } catch (rr) {
          return !1
        }
      },
      Zn = rr => rr.toLowerCase(),
      dn = {
        exact: (rr, Wr) => Wr.some((Wr => rr.some((rr => Wr === rr)))),
        is_not: (rr, Wr) => Wr.every((Wr => rr.every((rr => Wr !== rr)))),
        regex: (rr, Wr) => Wr.some((Wr => rr.some((rr => Vn(Wr, rr))))),
        not_regex: (rr, Wr) => Wr.every((Wr => rr.every((rr => !Vn(Wr, rr))))),
        icontains: (rr, Wr) => Wr.map(Zn).some((Wr => rr.map(Zn).some((rr => Wr.includes(rr))))),
        not_icontains: (rr, Wr) => Wr.map(Zn).every((Wr => rr.map(Zn).every((rr => !Wr.includes(rr))))),
        gt: (rr, Wr) => Wr.some((Wr => {
          const or = parseFloat(Wr);
          return !isNaN(or) && rr.some((rr => or > parseFloat(rr)))
        })),
        lt: (rr, Wr) => Wr.some((Wr => {
          const or = parseFloat(Wr);
          return !isNaN(or) && rr.some((rr => or < parseFloat(rr)))
        }))
      };

    function Rn(rr, Wr) {
      return !rr || Object.entries(rr).every((rr => {
        let [or, mr] = rr;
        const xr = null == Wr ? void 0 : Wr[or];
        if (null == xr) return !1;
        const Vr = dn[mr.operator];
        return !!Vr && Vr(mr.values.map(String), [String(xr)])
      }))
    }

    function gn(rr, Wr, or) {
      return MR({
        distinct_id: rr,
        userPropertiesToSet: Wr,
        userPropertiesToSetOnce: or
      })
    }
    const Xn = "custom",
      nn = "i.posthog.com",
      Sn = /^\/static\//,
      En = ["/s/", "/e/", "/i/"];
    var Bn = class {
      constructor(rr) {
        this._regionCache = {}, this.instance = rr
      }
      get apiHost() {
        const rr = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === rr ? "https://us.i.posthog.com" : rr
      }
      get flagsApiHost() {
        const rr = this.instance.config.flags_api_host;
        return rr ? rr.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var rr;
        let Wr = null === (rr = this.instance.config.ui_host) || void 0 === rr ? void 0 : rr.replace(/\/$/, "");
        return Wr || (Wr = this.apiHost.replace(`.${nn}`, ".posthog.com")), "https://app.posthog.com" === Wr ? "https://us.posthog.com" : Wr
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : Xn), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(rr) {
        if (!Sn.test(rr)) return;
        const Wr = this.instance.config.asset_host;
        return "string" == typeof Wr && Wr.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(rr) {
        const Wr = JR(rr);
        return Wr ? Wr.protocol + "//" + Wr.host + Wr.pathname : void 0
      }
      _prepareEndpoint(rr, Wr, or) {
        if ("ui" === rr) return or;
        let mr = or;
        const xr = this.instance.config.rewriteRequestPath;
        if (xr) {
          var Vr;
          const rr = (null === (Vr = JR(or)) || void 0 === Vr ? void 0 : Vr.href) || or;
          mr = xr(new URL(rr)).toString()
        }
        if (xr && "api" === rr && En.some((rr => 0 === Wr.indexOf(rr)))) {
          const rr = this._urlKey(mr);
          if (rr) {
            const Wr = this.apiHost;
            let or = this._ingestionEndpoints;
            (null == or ? void 0 : or.apiHost) === Wr && or.rewriteRequestPath === xr || (or = {
              apiHost: Wr,
              rewriteRequestPath: xr,
              urls: new Set
            }, this._ingestionEndpoints = or), or.urls.add(rr)
          }
        }
        return mr
      }
      isIngestionEndpoint(rr) {
        const Wr = this._ingestionEndpoints,
          or = this._urlKey(rr);
        return (null == Wr ? void 0 : Wr.apiHost) === this.apiHost && Wr.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!or && Wr.urls.has(or)
      }
      endpointFor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (Wr && (Wr = "/" === Wr[0] ? Wr : `/${Wr}`), "ui" === rr) return this._prepareEndpoint(rr, Wr, this.uiHost + Wr);
        if ("flags" === rr) return this._prepareEndpoint(rr, Wr, this.flagsApiHost + Wr);
        if ("assets" === rr) {
          const or = this._staticAssetHostOverride(Wr);
          if (or) return this._prepareEndpoint(rr, Wr, `${or}${Wr}`)
        }
        if (this.region === Xn) return this._prepareEndpoint(rr, Wr, this.apiHost + Wr);
        const or = nn + Wr;
        switch (rr) {
          case "assets":
            return this._prepareEndpoint(rr, Wr, `https://${this.region}-assets.${or}`);
          case "api":
            return this._prepareEndpoint(rr, Wr, `https://${this.region}.${or}`)
        }
      }
    };
    const Nn = vZ("[Surveys]"),
      Un = rr => {
        try {
          const Wr = (rr => ((rr, Wr) => `seenSurvey_${function(rr){return rr.current_iteration&&rr.current_iteration>0?`${rr.id}_${rr.current_iteration}`:rr.id}(Wr)}`)(0, rr))(rr);
          if (localStorage.getItem(Wr)) return;
          localStorage.setItem(Wr, "true")
        } catch (rr) {
          Nn.error("Failed to persist survey seen state", rr)
        }
      },
      zn = [Qg, ag, Fg],
      Dn = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: hg
      },
      pn = vZ("[PostHog ExternalIntegrations]"),
      Kn = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var Ln = class {
      constructor(rr) {
        this._instance = rr
      }
      _loadScript(rr, Wr) {
        var or, mr;
        null === (or = Ro.__PosthogExtensions__) || void 0 === or || null === (mr = or.loadExternalDependency) || void 0 === mr || mr.call(or, this._instance, rr, (rr => {
          if (rr) return pn.error("failed to load script", rr);
          Wr()
        }))
      }
      startIfEnabledOrStop() {
        var rr;
        for (const [xr, Vr] of Object.entries(null !== (rr = this._instance.config.integrations) && void 0 !== rr ? rr : {})) {
          var Wr, or, mr;
          Vr && !(null === (Wr = Ro.__PosthogExtensions__) || void 0 === Wr || null === (Wr = Wr.integrations) || void 0 === Wr ? void 0 : Wr[xr]) && this._loadScript(Kn[xr], (() => {
            var rr;
            null === (rr = Ro.__PosthogExtensions__) || void 0 === rr || null === (rr = rr.integrations) || void 0 === rr || null === (rr = rr[xr]) || void 0 === rr || rr.start(this._instance)
          })), !Vr && (null === (or = Ro.__PosthogExtensions__) || void 0 === or || null === (or = or.integrations) || void 0 === or ? void 0 : or[xr]) && (null === (mr = Ro.__PosthogExtensions__) || void 0 === mr || null === (mr = mr.integrations) || void 0 === mr || null === (mr = mr[xr]) || void 0 === mr || mr.stop())
        }
      }
    };
    const Qn = "autocapture",
      Fn = "featureFlags",
      an = "logs",
      Cn = "surveys";
    var An = class {
        constructor(rr) {
          this._instance = rr
        }
        initialize() {}
        get(rr) {
          const Wr = this._instance.persistence;
          if ("string" == typeof rr) return null == Wr ? void 0 : Wr.get_property(rr);
          const or = {};
          for (const mr of rr) {
            const rr = null == Wr ? void 0 : Wr.get_property(mr);
            ao(rr) || (or[mr] = rr)
          }
          return or
        }
        set(rr, Wr) {
          var or;
          null === (or = this._instance.persistence) || void 0 === or || or.register("string" == typeof rr ? {
            [rr]: Wr
          } : rr)
        }
        remove(rr) {
          var Wr;
          null === (Wr = this._instance.persistence) || void 0 === Wr || Wr.unregister(rr)
        }
      },
      fn = class {
        constructor(rr) {
          this.instance = rr, this._logger = IZ, this.kv = new An(rr), this.onEvent = rr => bg(this.instance._addCaptureHook(((Wr, or) => {
            if (or) try {
              rr({
                event: Wr,
                properties: or.properties
              })
            } catch (rr) {
              this._logger.error("Browser extension event listener failed", rr)
            }
          }))), this.onRemoteConfig = rr => {
            const Wr = Wr => {
                try {
                  rr(Wr)
                } catch (rr) {
                  this._logger.error("Browser extension remote config listener failed", rr)
                }
              },
              or = this.instance._internalEventEmitter.on("extensionsRemoteConfig", Wr);
            return this.instance._lastRemoteConfig && Wr(this.instance._lastRemoteConfig), bg(or)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var rr;
          return null !== (rr = this.instance.get_property("$device_id")) && void 0 !== rr ? rr : this.distinctId
        }
        get deviceId() {
          const rr = this.instance.get_property(Fr);
          return "string" == typeof rr ? rr : void 0
        }
        get library() {
          return {
            name: Vr.LIB_NAME,
            version: Vr.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var rr, Wr;
          return null !== (rr = null === (Wr = this.instance.persistence) || void 0 === Wr ? void 0 : Wr.get_initial_props()) && void 0 !== rr ? rr : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var rr, Wr, or, mr, xr;
            const Vr = null === (rr = this.instance.sessionManager) || void 0 === rr ? void 0 : rr.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (Wr = null == Vr ? void 0 : Vr.sessionId) && void 0 !== Wr ? Wr : "",
              windowId: null !== (or = null == Vr ? void 0 : Vr.windowId) && void 0 !== or ? or : "",
              sessionStartTimestamp: null !== (mr = null == Vr ? void 0 : Vr.sessionStartTimestamp) && void 0 !== mr ? mr : 0,
              lastActivityTimestamp: null !== (xr = null == Vr ? void 0 : Vr.lastActivityTimestamp) && void 0 !== xr ? xr : 0
            }
          } catch (rr) {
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
          return Lo(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(rr) {
          let Wr;
          switch (rr) {
            case Fn:
            case "featureFlagsCommon":
              Wr = this.instance.featureFlags;
              break;
            case an:
              Wr = this.instance.logs;
              break;
            case Cn:
              Wr = this.instance.surveys;
              break;
            case Qn:
              Wr = this.instance.autocapture
          }
          return Wr
        }
        capture(rr, Wr, or) {
          or ? this.instance.capture(rr, Wr, {
            timestamp: or.timestamp,
            uuid: or.uuid,
            $set: or.set,
            $set_once: or.setOnce
          }) : this.instance.capture(rr, Wr)
        }
        registerDynamicEventProperties(rr) {
          return bg(this.instance._registerExtensionEventProperties(rr))
        }
        sendRequest(rr) {
          var Wr = this;
          return uo((function*(rr) {
            let or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var mr;
            const xr = null !== (mr = or.target) && void 0 !== mr ? mr : "api",
              Vr = Wr.instance.requestRouter.endpointFor(xr, rr),
              Zr = "api" === xr && "/i/v1/logs" === rr,
              dr = {
                method: or.method,
                url: or.query ? AX(Vr, or.query) : Vr,
                data: or.body,
                headers: or.headers,
                timeout: or.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: or.transport,
                compression: or.compression,
                compressionFallback: "flags" === or.target && "best-available" === or.compression ? Xo.Base64 : void 0,
                timestampMode: or.sentAt
              };
            return Zr && (dr.batchKey = "logs"), "sendBeacon" === or.transport ? (Wr.instance._send_request(dr), {
              statusCode: 202
            }) : new Promise((rr => {
              dr.callback = rr, Wr.instance._send_request(dr)
            }))
          })).apply(this, arguments)
        }
      };
    const wn = {};
    let On = 0;
    const kn = () => {},
      hn = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      cn = "Surveys module not available",
      bn = "sanitize_properties is deprecated. Use before_send instead",
      Gn = "Invalid value for property_denylist config: ",
      tn = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      en = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      In = rr => "$" === rr.charAt(0) && !Eo(en, rr),
      vn = /^[A-Za-z0-9_-]{1,400}$/,
      Mn = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      Jn = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      qn = ["token", "distinct_id", CW],
      Hn = "posthog",
      un = rr => {
        const Wr = {};
        return rr && "unset" !== rr ? ("2025-11-30" > rr || (Wr.strictMinimumDuration = !0), "2026-05-30" > rr || (Wr.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > rr || (Wr.streamNetworkBody = !0), "2026-08-30" > rr || (Wr.captureJsonLd = !0), Wr) : Wr
      },
      Tn = rr => {
        var Wr;
        return Lx({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: yZ(null == jW ? void 0 : jW.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: kn,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != rr ? rr : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: ro && Co(null == ro ? void 0 : ro.search) && -1 !== ro.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == yW || null === (Wr = yW.location) || void 0 === Wr ? void 0 : Wr.protocol),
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
          on_request_error(rr) {
            IZ.error("Bad HTTP status: " + rr.statusCode + " " + rr.text)
          },
          get_device_id: rr => rr,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: qW,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: kn
        }, (rr => ({
          rageclick: rr && rr >= "2026-05-30" ? {
            content_ignorelist: sd,
            ignore_text_selection: !0
          } : !rr || "2025-11-30" > rr || {
            content_ignorelist: !0
          },
          capture_pageview: !rr || "2025-05-24" > rr || "history_change",
          session_recording: un(rr),
          external_scripts_inject_target: rr && rr >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: rr && rr >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: rr && rr >= "2026-05-30" ? 250 : 0,
          split_storage: !(!rr || "2026-05-30" > rr),
          detect_google_search_app: !(!rr || "2026-05-30" > rr),
          disable_capture_url_hashes: !(!rr || "2026-06-25" > rr),
          cookieWinsOnConflict: !(!rr || "unset" === rr || "2026-08-29" > rr)
        }))(rr))
      },
      Yn = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      sn = rr => {
        const Wr = {};
        for (const [xr, Vr] of Yn) ao(rr[xr]) || (Wr[Vr] = rr[xr]);
        const or = qZ({}, Wr, rr),
          mr = rr.__preview_external_dependency_versioned_paths;
        return ao(mr) || (ao(rr.strict_script_versioning) && (or.strict_script_versioning = !!mr), Co(mr) && ao(rr.asset_host) && (or.asset_host = mr)), Ko(rr.property_blacklist) && (ao(rr.property_denylist) ? or.property_denylist = rr.property_blacklist : Ko(rr.property_denylist) ? or.property_denylist = [...rr.property_blacklist, ...rr.property_denylist] : IZ.error(Gn + rr.property_denylist)), or
      };
    var yn = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(rr) {
          IZ.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = rr
        }
      },
      Pn = class rr {
        _removeExtension(rr) {
          if (!rr) return;
          const Wr = this._extensions.indexOf(rr); - 1 !== Wr && this._extensions.splice(Wr, 1)
        }
        _replaceExtension(rr, Wr) {
          var or;
          return this._removeExtension(rr), this._extensions.push(Wr), null === (or = Wr.initialize) || void 0 === or || or.call(Wr), Wr
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const rr = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!rr && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let Wr, or, mr;
          rr ? (Wr = `persistence is set to '${this.config.persistence}'`, or = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", mr = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (Wr = "persistence is disabled (disable_persistence is true)", or = "on every page load", mr = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${Wr} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${or}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${mr}`)
        }
        _syncCookielessIdentity() {
          const rr = this.persistence;
          if (!rr || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || rr.load(!0);
          const Wr = this.get_distinct_id();
          if (!Wr || "$posthog_cookieless" === Wr) {
            const Wr = this.config.get_device_id(Vd());
            this.register({
              distinct_id: Wr,
              $device_id: Wr
            }), rr.set_property(DW, MW)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var rr, Wr;
          return null !== (rr = null === (Wr = this.featureFlags) || void 0 === Wr ? void 0 : Wr.hasLoadedFlags) && void 0 !== rr && rr
        }
        get flagsEndpointWasHit() {
          var rr, Wr;
          return null !== (rr = null === (Wr = this.featureFlags) || void 0 === Wr ? void 0 : Wr.hasLoadedFlags) && void 0 !== rr && rr
        }
        constructor() {
          var Wr;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new yn, this._personProcessingSetOncePropertiesSent = !1, this.version = Vr.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new yX, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = Tn(), this.SentryIntegration = OR, this.sentryIntegration = rr => function(rr, Wr) {
            const or = wR(rr, Wr);
            return {
              name: fR,
              processEvent: rr => or(rr)
            }
          }(this, rr), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new TX(this), this.pageViewManager = new kR(this), this.rateLimiter = new vg(this), this.requestRouter = new Bn(this), this.consent = new fd(this), this.externalIntegrations = new Ln(this);
          const or = null !== (Wr = rr.__defaultExtensionClasses) && void 0 !== Wr ? Wr : {};
          this.featureFlags = or.featureFlags && new or.featureFlags(this), this.toolbar = or.toolbar && new or.toolbar(this), this.surveys = or.surveys && new or.surveys(this), this.conversations = or.conversations && new or.conversations(this), this.logs = or.logs && new or.logs(this), this.metrics = or.metrics && new or.metrics(this), this.experiments = or.experiments && new or.experiments(this), this.exceptions = or.exceptions && new or.exceptions(this), this.people = {
            set: (rr, Wr, or) => {
              const mr = Co(rr) ? {
                [rr]: Wr
              } : rr;
              this.setPersonProperties(mr), null == or || or({})
            },
            set_once: (rr, Wr, or) => {
              const mr = Co(rr) ? {
                [rr]: Wr
              } : rr;
              this.setPersonProperties(void 0, mr), null == or || or({})
            }
          }, this.on("eventCaptured", (rr => IZ.info(`send "${null==rr?void 0:rr.event}"`, rr)))
        }
        init(Wr, or, mr) {
          if (mr && mr !== Hn) {
            var xr;
            const Vr = null !== (xr = wn[mr]) && void 0 !== xr ? xr : new rr;
            return Vr._init(Wr, or, mr), wn[mr] = Vr, wn[Hn][mr] = Vr, Vr
          }
          return this._init(Wr, or, mr)
        }
        _init(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            or = arguments.length > 2 ? arguments[2] : void 0;
          var mr, xr, Zr;
          const dr = Co(rr) ? rr.trim() : "";
          if (!dr) return IZ.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var Rr;
          if (this.__loaded) return dr !== (null === (Rr = this.config) || void 0 === Rr ? void 0 : Rr.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${dr}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = Tn(Wr.defaults), Wr.debug = this._checkLocalStorageForDebug(Wr.debug), this._originalUserConfig = Wr, this._triggered_notifs = [], Wr.person_profiles ? this._initialPersonProfilesConfig = Wr.person_profiles : Wr.process_person && (this._initialPersonProfilesConfig = Wr.process_person);
          const gr = Tn(Wr.defaults),
            Xr = sn(Wr),
            nr = qZ({}, gr, Xr, {
              name: or,
              token: dr
            });
          Qo(gr.rageclick) && Qo(Xr.rageclick) && (nr.rageclick = qZ({}, gr.rageclick, Xr.rageclick)), Qo(gr.session_recording) && Qo(Xr.session_recording) && (nr.session_recording = qZ({}, gr.session_recording, Xr.session_recording)), this.set_config(nr), this.config.on_xhr_error && IZ.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = Wr.disable_compression ? void 0 : Kg.GZipJS;
          const Sr = this._is_persistence_disabled(),
            Er = !this._inCookielessMode();
          if (this.persistence = new pg(this.config, Sr, !0, Er), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new pg(Lx(Lx({}, this.config), {}, {
              persistence: "sessionStorage"
            }), Sr, !1, Er), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !Sr && Ad._is_supported()) {
            const rr = Ad._parse(this._sessionRegisteredPropertiesStorageKey);
            Ko(rr) && rr.forEach((rr => {
              Co(rr) && this._sessionRegisteredPropKeys.add(rr)
            }))
          } else Ad._remove(this._sessionRegisteredPropertiesStorageKey);
          const Br = Lx({}, this.persistence.props),
            Nr = Lx({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new qX(((rr, Wr) => this._send_retriable_request(rr, Wr)), this.config.request_queue_config), this._retryQueue = new uX(this), this.__request_queue = [];
          const Ur = this._inCookielessMode();
          Ur || (this.sessionManager = new jX(this), this.sessionPropsManager = new sX(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((rr, Wr, or) => {
            ((null == or ? void 0 : or.activityTimeout) || (null == or ? void 0 : or.sessionPastMaximumLength) || (null == or ? void 0 : or.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (IZ.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(Ur)
          }), 0)) : (IZ.info("Initializing extensions synchronously"), this._initExtensions(Ur)), Vr.DEBUG = Vr.DEBUG || this.config.debug, Vr.DEBUG && IZ.info("Starting in debug mode", {
            this: this,
            config: Wr,
            thisC: Lx({}, this.config),
            p: Br,
            s: Nr
          }), this.config.identity_distinct_id && !(null === (mr = Wr.bootstrap) || void 0 === mr ? void 0 : mr.distinctID) && (Wr.bootstrap = Lx(Lx({}, Wr.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const zr = null === (xr = Wr.bootstrap) || void 0 === xr ? void 0 : xr.distinctID;
          if (this._hasStableInitialDistinctId = !!zr && !Ao(zr), null === (Zr = Wr.bootstrap) || void 0 === Zr ? void 0 : Zr.distinctID) {
            const rr = Wr.bootstrap.distinctID,
              or = this.get_distinct_id(),
              mr = this.persistence.get_property(DW);
            if (Wr.bootstrap.isIdentifiedID && null != or && or !== rr && "anonymous" === mr) this.identify(rr);
            else if (Wr.bootstrap.isIdentifiedID && null != or && or !== rr && "identified" === mr) IZ.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const or = this.config.get_device_id(Vd()),
                mr = Wr.bootstrap.isIdentifiedID ? or : rr;
              this.persistence.set_property(DW, Wr.bootstrap.isIdentifiedID ? JW : MW), this.register({
                distinct_id: rr,
                $device_id: mr
              })
            }
          }
          if (Ur) this.register_once({
            distinct_id: aW,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const rr = this.config.get_device_id(Vd());
            this.register_once({
              distinct_id: rr,
              $device_id: rr
            }, ""), this.persistence.set_property(DW, MW)
          }
          return iZ(yW, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), iZ(yW, "pageshow", (() => {
            var rr;
            this._isPageUnloading = !1, this._isShutdown || null === (rr = this._retryQueue) || void 0 === rr || rr.resume()
          })), Wr.segment ? AR(this, (() => this._loaded())) : this._loaded(), Lo(this.config._onCapture) && this.config._onCapture !== kn && (IZ.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (rr => this.config._onCapture(rr.event, rr)))), this.config.ip && IZ.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return Wn.apply(this, arguments)
          }().then((rr => {
            rr && this.register({
              [ar]: rr
            })
          })).catch(kn), this
        }
        _isSharedExtension(rr) {
          const Wr = rr;
          return Co(Wr.name) && Lo(Wr.setup)
        }
        _enrollExtension(rr, Wr) {
          var or = this;
          this._isSharedExtension(rr) ? Wr.push(uo((function*() {
            try {
              yield rr.setup(or._getBrowserClientAdapter())
            } catch (or) {
              IZ.error(`Failed to set up extension "${rr.name}"`, or);
              try {
                var Wr;
                yield null === (Wr = rr.dispose) || void 0 === Wr ? void 0 : Wr.call(rr)
              } catch (Wr) {
                IZ.error(`Failed to dispose extension "${rr.name}"`, Wr)
              }
            }
          }))) : this._extensions.push(rr)
        }
        _enrollFeatureFlags() {
          var Wr, or, mr, xr = this;
          const Vr = null !== (Wr = null === (or = this.config.__extensionClasses) || void 0 === or ? void 0 : or.featureFlags) && void 0 !== Wr ? Wr : null === (mr = rr.__defaultExtensionClasses) || void 0 === mr ? void 0 : mr.featureFlags;
          var Zr, dr, Rr;
          if (Vr)
            if (this.featureFlags && this.featureFlags instanceof Vr || (null === (Zr = this._featureFlagsReloadingUnsubscribe) || void 0 === Zr || Zr.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new Vr(this)), Lo(this.featureFlags.onReloading) && Lo(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const rr = this.featureFlags;
                uo((function*() {
                  try {
                    yield rr.setup(xr._getBrowserClientAdapter())
                  } catch (Wr) {
                    IZ.error("Failed to set up feature flags", Wr);
                    const mr = xr._featureFlagsReloadingUnsubscribe;
                    xr._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == mr || mr()
                    } catch (rr) {
                      IZ.error("Failed to unsubscribe feature flag reloading", rr)
                    }
                    try {
                      yield rr.dispose()
                    } catch (rr) {
                      IZ.error("Failed to dispose feature flags", rr)
                    }
                  }
                }))()
              }
            } else null === (dr = (Rr = this.featureFlags).initialize) || void 0 === dr || dr.call(Rr)
        }
        _initExtensions(Wr) {
          const or = performance.now(),
            mr = Lx(Lx({}, rr.__defaultExtensionClasses), this.config.__extensionClasses),
            xr = [];
          var Vr, Zr, dr, Rr, gr, Xr, nr, Sr;
          mr.exceptions && this._extensions.push(this.exceptions = null !== (Vr = this.exceptions) && void 0 !== Vr ? Vr : new mr.exceptions(this)), mr.historyAutocapture && this._extensions.push(this.historyAutocapture = new mr.historyAutocapture(this)), mr.tracingHeaders && this._extensions.push(this.tracingHeaders = new mr.tracingHeaders(this)), mr.siteApps && this._extensions.push(this.siteApps = new mr.siteApps(this)), mr.sessionRecording && !Wr && this._extensions.push(this.sessionRecording = new mr.sessionRecording(this)), this.config.disable_scroll_properties || xr.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), mr.autocapture && this._enrollExtension(this.autocapture = new mr.autocapture(this), xr), mr.surveys && this._enrollExtension(this.surveys = null !== (Zr = this.surveys) && void 0 !== Zr ? Zr : new mr.surveys(this), xr), mr.logs && this._enrollExtension(this.logs = null !== (dr = this.logs) && void 0 !== dr ? dr : new mr.logs(this), xr), mr.metrics && this._extensions.push(this.metrics = null !== (Rr = this.metrics) && void 0 !== Rr ? Rr : new mr.metrics(this)), mr.conversations && this._extensions.push(this.conversations = null !== (gr = this.conversations) && void 0 !== gr ? gr : new mr.conversations(this)), mr.productTours && this._extensions.push(this.productTours = new mr.productTours(this)), mr.heatmaps && this._extensions.push(this.heatmaps = new mr.heatmaps(this)), mr.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new mr.webVitalsAutocapture(this)), mr.exceptionObserver && this._extensions.push(this.exceptionObserver = new mr.exceptionObserver(this)), mr.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new mr.deadClicksAutocapture(this, FR)), mr.toolbar && this._extensions.push(this.toolbar = null !== (Xr = this.toolbar) && void 0 !== Xr ? Xr : new mr.toolbar(this)), mr.experiments && this._extensions.push(this.experiments = null !== (nr = this.experiments) && void 0 !== nr ? nr : new mr.experiments(this)), mr.webMCP && this._extensions.push(this.webMCP = null !== (Sr = this.webMCP) && void 0 !== Sr ? Sr : new mr.webMCP(this)), this._extensions.forEach((rr => {
            rr.initialize && xr.push((() => {
              var Wr;
              null === (Wr = rr.initialize) || void 0 === Wr || Wr.call(rr)
            }))
          })), xr.push((() => {
            if (this._pendingRemoteConfig) {
              const rr = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((Wr => {
                var or;
                return null === (or = Wr.onRemoteConfig) || void 0 === or ? void 0 : or.call(Wr, rr)
              }))
            }
          })), this._processInitTaskQueue(xr, or)
        }
        _processInitTaskQueue(rr, Wr) {
          for (; rr.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - Wr >= 30 && rr.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(rr, Wr)
            }), 0));
            const or = rr.shift();
            if (or) try {
              or()
            } catch (rr) {
              IZ.error("Error initializing extension:", rr)
            }
          }
          const or = Math.round(performance.now() - Wr);
          this.register_for_session({
            [AW]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [fW]: or
          }), this.config.__preview_deferred_init_extensions && IZ.info(`PostHog extensions initialized (${or}ms)`)
        }
        _onRemoteConfig(rr) {
          if (!jW || !jW.body) return IZ.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(rr)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = rr), this._lastRemoteConfig = rr, this.compression = void 0, rr.ok) {
            var Wr;
            const or = rr.config;
            or.supportedCompression && !this.config.disable_compression && (this.compression = Eo(or.supportedCompression, Kg.GZipJS) ? Kg.GZipJS : Eo(or.supportedCompression, Kg.Base64) ? Kg.Base64 : void 0), (null === (Wr = or.analytics) || void 0 === Wr ? void 0 : Wr.endpoint) && (this.analyticsDefaultEndpoint = or.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : qW
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", rr), this._extensions.forEach((Wr => {
            var or;
            return null === (or = Wr.onRemoteConfig) || void 0 === or ? void 0 : or.call(Wr, rr)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (rr) {
            IZ.critical("`loaded` function failed", rr)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == ro ? void 0 : ro.hostname)) {
            const rr = ro.hostname,
              Wr = this.config.internal_or_test_user_hostname;
            ("string" == typeof Wr ? rr === Wr : Wr.test(rr)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new Jg(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var rr;
          this.is_capturing() && this.config.request_batching && (null === (rr = this._requestQueue) || void 0 === rr || rr.enable())
        }
        _dom_loaded() {
          this.is_capturing() && MZ(this.__request_queue, (rr => this._send_retriable_request(rr))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var rr, Wr, or, mr, xr, Vr;
          this._isPageUnloading = !0, null === (rr = this.surveys) || void 0 === rr || null === (Wr = rr.handlePageUnload) || void 0 === Wr || Wr.call(rr), null === (or = this.metrics) || void 0 === or || or.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(TW), null === (mr = this.logs) || void 0 === mr || mr.flushLogs("sendBeacon"), null === (xr = this._requestQueue) || void 0 === xr || xr.unload(), null === (Vr = this._retryQueue) || void 0 === Vr || Vr.unload()) : this._shouldCapturePageleave() && this.capture(TW, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(rr) {
          JX(this, rr)
        }
        _send_retriable_request(rr, Wr) {
          this._retryQueue ? this._retryQueue.retriableRequest(rr, Wr) : this._send_request(Wr ? Lx(Lx({}, rr), {}, {
            transport: Wr
          }) : rr)
        }
        _execute_array(rr) {
          On++;
          try {
            let Wr;
            const or = [],
              mr = [],
              xr = [];
            MZ(rr, (rr => {
              if (rr)
                if (Wr = rr[0], Ko(Wr)) xr.push(rr);
                else if (Lo(rr)) try {
                rr.call(this)
              } catch (Wr) {
                IZ.error("Error executing queued PostHog call", rr, Wr)
              } else Ko(rr) && "alias" === Wr ? or.push(rr) : Ko(rr) && -1 !== Wr.indexOf("capture") && Lo(this[Wr]) ? xr.push(rr) : mr.push(rr)
            }));
            const Vr = function(rr, Wr) {
              MZ(rr, (function(rr) {
                try {
                  if (Ko(rr[0])) {
                    let or = Wr;
                    JZ(rr, (function(rr) {
                      or = or[rr[0]].apply(or, rr.slice(1))
                    }))
                  } else Wr[rr[0]].apply(Wr, rr.slice(1))
                } catch (Wr) {
                  IZ.error("Error executing queued PostHog call", rr, Wr)
                }
              }))
            };
            Vr(or, this), Vr(mr, this), Vr(xr, this)
          } finally {
            On--
          }
        }
        push(Wr) {
          if (On > 0 && Ko(Wr) && Co(Wr[0])) {
            const or = rr.prototype[Wr[0]];
            Lo(or) && or.apply(this, Wr.slice(1))
          } else this._execute_array([Wr])
        }
        get _facebookClickIdChannel() {
          return {
            property: fr,
            persistenceKey: wr,
            cookieName: "_fbc",
            pattern: Mn,
            register: (rr, Wr) => {
              var or;
              return null === (or = this.persistence) || void 0 === or ? void 0 : or.register({
                [wr]: {
                  value: rr,
                  delivered: Wr
                }
              })
            },
            unregister: () => {
              var rr;
              return null === (rr = this.persistence) || void 0 === rr ? void 0 : rr.unregister(wr)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: Or,
            persistenceKey: kr,
            cookieName: "_fbp",
            pattern: Jn,
            register: (rr, Wr) => {
              var or;
              return null === (or = this.persistence) || void 0 === or ? void 0 : or.register({
                [kr]: {
                  value: rr,
                  delivered: Wr
                }
              })
            },
            unregister: () => {
              var rr;
              return null === (rr = this.persistence) || void 0 === rr ? void 0 : rr.unregister(kr)
            }
          }
        }
        _getPersistedMetaIdentifier(rr) {
          var Wr;
          const or = null === (Wr = this.persistence) || void 0 === Wr ? void 0 : Wr.get_property(rr.persistenceKey);
          return Co(or) && rr.pattern.test(or) ? {
            value: or,
            delivered: !1
          } : Qo(or) && Co(or.value) && rr.pattern.test(or.value) ? {
            value: or.value,
            delivered: !0 === or.delivered
          } : void 0
        }
        _storeMetaIdentifier(rr, Wr, or) {
          return Wr === (null == or ? void 0 : or.value) ? {
            value: Wr,
            pending: !or.delivered
          } : (rr.register(Wr, !1), {
            value: Wr,
            pending: !0
          })
        }
        _readMetaCookie(rr) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const Wr = jZ(rr.cookieName);
          return Co(Wr) && rr.pattern.test(Wr) ? Wr : void 0
        }
        _updateFacebookClickId(rr, Wr, or, mr) {
          if (!this.persistence) return;
          const xr = this._facebookClickIdChannel;
          this.persistence.refreshKey(xr.persistenceKey);
          const Vr = this._getPersistedMetaIdentifier(xr);
          if (mr) return void xr.unregister();
          if (or) return Co(Wr) && Mn.test(Wr) ? this._storeMetaIdentifier(xr, Wr, Vr) : void xr.unregister();
          const Zr = Co(rr) && vn.test(rr) ? rr : void 0,
            dr = this._readMetaCookie(xr);
          return dr && ((rr, Wr, or) => {
            const mr = rr.split(".");
            if (Wr) return mr[3] === Wr;
            if (!or) return !0;
            const xr = or.value.split(".");
            return mr[3] === xr[3] || Number(mr[2]) > Number(xr[2])
          })(dr, Zr, Vr) ? this._storeMetaIdentifier(xr, dr, Vr) : Zr ? (null == Vr ? void 0 : Vr.value.split(".")[3]) === Zr ? {
            value: Vr.value,
            pending: !Vr.delivered
          } : this._storeMetaIdentifier(xr, `fb.1.${Date.now()}.${Zr}`, Vr) : Vr ? {
            value: Vr.value,
            pending: !Vr.delivered
          } : void 0
        }
        _updateFacebookBrowserId(rr, Wr, or) {
          if (!this.persistence) return;
          const mr = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(mr.persistenceKey);
          const xr = this._getPersistedMetaIdentifier(mr);
          if (or) return void mr.unregister();
          if (Wr) return Co(rr) && Jn.test(rr) ? this._storeMetaIdentifier(mr, rr, xr) : void mr.unregister();
          const Vr = this._readMetaCookie(mr);
          return Vr ? this._storeMetaIdentifier(mr, Vr, xr) : xr ? {
            value: xr.value,
            pending: !xr.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(rr, Wr) {
          if (!this.persistence) return;
          this.persistence.refreshKey(rr.persistenceKey);
          const or = this._getPersistedMetaIdentifier(rr);
          (null == or ? void 0 : or.value) !== Wr || or.delivered || rr.register(Wr, !0)
        }
        capture(rr, Wr, or) {
          var mr, xr;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void IZ.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (ao(rr) || !Co(rr)) return void IZ.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === rr && this._inCookielessMode()) return;
          const Vr = !this.config.opt_out_useragent_filter && this._is_bot();
          if (Vr && !this.config.__preview_capture_bot_pageviews) return;
          const Zr = (null == or ? void 0 : or.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == Zr ? void 0 : Zr.isRateLimited) return void IZ.critical("This capture call is ignored due to client rate limiting.");
          let dr;
          (null == Wr ? void 0 : Wr.$current_url) && !Co(null == Wr ? void 0 : Wr.$current_url) && (IZ.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == Wr || delete Wr.$current_url), "$exception" !== rr || (null == or ? void 0 : or._originatedFromCaptureException) || IZ.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (dr = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const Rr = new Date,
            gr = (null == or ? void 0 : or.timestamp) || Rr,
            Xr = nx(null == or ? void 0 : or.uuid, Vd);
          let nr = {
            uuid: Xr,
            event: rr,
            properties: this.calculateEventProperties(rr, Wr || {}, gr, Xr)
          };
          "$pageview" === rr && this.config.__preview_capture_bot_pageviews && Vr && (nr.event = "$bot_pageview", nr.properties.$browser_type = "bot"), Zr && (nr.properties.$lib_rate_limit_remaining_tokens = Zr.remainingTokens);
          const Sr = "$feature_flag_called" === rr && !1 === nr.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == or ? void 0 : or.$set) && !Sr && (nr.$set = null == or ? void 0 : or.$set);
          const Er = Qo(null == Wr ? void 0 : Wr.$set) ? Wr.$set : void 0,
            Br = Ko(null == Wr ? void 0 : Wr.$unset) ? Wr.$unset : [],
            Nr = (null == or ? void 0 : or.$unset) || [],
            Ur = rr => {
              var Wr;
              const mr = !!(null == or ? void 0 : or.$set) && rr in or.$set;
              return {
                hasProvided: mr || !!Er && rr in Er,
                provided: mr ? null == or || null === (Wr = or.$set) || void 0 === Wr ? void 0 : Wr[rr] : null == Er ? void 0 : Er[rr],
                unset: -1 !== Br.indexOf(rr) || -1 !== Nr.indexOf(rr)
              }
            },
            zr = Ur(fr),
            Dr = Ur(Or),
            pr = [{
              channel: this._facebookClickIdChannel,
              hasProvided: zr.hasProvided,
              update: this._updateFacebookClickId(null == dr ? void 0 : dr.fbclid, zr.provided, zr.hasProvided, zr.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: Dr.hasProvided,
              update: this._updateFacebookBrowserId(Dr.provided, Dr.hasProvided, Dr.unset)
            }];
          for (const {
              channel: fr,
              hasProvided: Or,
              update: kr
            }
            of pr) kr && !0 === nr.properties.$process_person_profile && kr.pending && !Or && !Sr && (nr.$set = Lx({
            [fr.property]: kr.value
          }, nr.$set));
          const Kr = null == or ? void 0 : or.$unset;
          Kr && (nr.$unset = Kr);
          const Lr = Sr ? void 0 : this._calculate_set_once_properties(null == or ? void 0 : or.$set_once, rr !== sW, rr === YW);
          if (Lr && (nr.$set_once = Lr), (null == or ? void 0 : or._noTruncate) || (lr = this.config.properties_string_max_length, nr = function(rr, Wr) {
              const or = new Set;
              return function rr(mr, xr) {
                if (mr !== Object(mr)) return Wr ? Wr(mr) : mr;
                if (or.has(mr)) return;
                let Vr;
                if (or.add(mr), Ko(mr)) Vr = [], MZ(mr, (Wr => {
                  Vr.push(rr(Wr))
                }));
                else {
                  const Wr = {};
                  JZ(eo(mr) ? YZ(mr) : mr, ((mr, xr) => {
                    or.has(mr) || (Wr[xr] = rr(mr, xr))
                  })), Vr = Wr
                }
                return Vr
              }(rr)
            }(nr, (rr => Co(rr) ? rr.slice(0, lr) : rr))), nr.timestamp = gr, ao(null == or ? void 0 : or.timestamp) || (nr.properties.$event_time_override_provided = !0, nr.properties.$event_time_override_system_time = Rr), Sr && (nr.properties = function(rr) {
              let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const or = {},
                mr = Wr => {
                  void 0 !== rr[Wr] && (or[Wr] = rr[Wr])
                };
              return DV.forEach(mr), Wr.forEach(mr), or
            }(nr.properties, qn)), rr === Ag || rr === fg) {
            const or = null == Wr ? void 0 : Wr[wg],
              mr = null == Wr ? void 0 : Wr[Og];
            Un({
              id: or,
              current_iteration: mr
            }), nr.$set = Lx(Lx({}, nr.$set), {}, {
              [mn({
                id: or,
                current_iteration: mr
              }, rr === fg ? "responded" : "dismissed")]: !0
            })
          } else rr === Cg && (nr.$set = Lx(Lx({}, nr.$set), {}, {
            [kg]: (new Date).toISOString()
          }));
          var lr;
          if (rr === Gg) {
            const rr = null == Wr ? void 0 : Wr[eg];
            rr && (nr.$set = Lx(Lx({}, nr.$set), {}, {
              [`${tg}/${rr}`]: (new Date).toISOString()
            }))
          }
          const Qr = Lx(Lx({}, nr.properties.$set), nr.$set);
          if (Fo(Qr) || this.setPersonPropertiesForFlags(Qr), !wo(this.config.before_send)) {
            const rr = this._runBeforeSend(nr);
            if (!rr) return;
            nr = rr, nr.uuid = nx(nr.uuid, Vd)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && In(rr) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const Fr = pr.filter((rr => {
            let {
              channel: Wr,
              update: or
            } = rr;
            var mr, xr, Vr;
            const Zr = null !== (mr = null === (xr = nr.$set) || void 0 === xr ? void 0 : xr[Wr.property]) && void 0 !== mr ? mr : Qo(null === (Vr = nr.properties) || void 0 === Vr ? void 0 : Vr.$set) ? nr.properties.$set[Wr.property] : void 0;
            return (null == or ? void 0 : or.pending) && Zr === or.value
          }));
          this._internalEventEmitter.emit("eventCaptured", nr);
          const ar = null !== (mr = null == or ? void 0 : or._url) && void 0 !== mr ? mr : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            Cr = "recordings" === (null == or ? void 0 : or._batchKey) || /\/s\/(?:\?|$)/.test(ar),
            Ar = Lx(Lx(Lx({
              method: "POST",
              url: ar,
              data: nr,
              compression: "best-available",
              preferSyncCompression: null == or ? void 0 : or.send_instantly,
              timestampMode: Cr ? "body" : "capture-body",
              batchKey: null == or ? void 0 : or._batchKey
            }, Cr && (null === (xr = nr.properties) || void 0 === xr ? void 0 : xr.$session_id) ? {
              batchGroup: nr.properties.$session_id + (nr.properties.$window_id ? `-${nr.properties.$window_id}` : "")
            } : {}), (null == or ? void 0 : or.transport) ? {
              transport: or.transport
            } : {}), Fr.length ? {
              fireCallbackOnDrop: !0,
              callback: rr => {
                if (rr.statusCode >= 200 && 300 > rr.statusCode)
                  for (const {
                      channel: Wr,
                      update: or
                    }
                    of Fr) this._markMetaIdentifierDelivered(Wr, or.value)
              }
            } : {});
          if (!this.config.request_batching || or && !(null == or ? void 0 : or._batchKey) || (null == or ? void 0 : or.send_instantly)) {
            var wr;
            let rr;
            !Ar.transport && !Ar.callback && Fo(null !== (wr = this.config.request_headers) && void 0 !== wr ? wr : {}) && this._isPageUnloading && (rr = "sendBeacon"), this._send_retriable_request(Ar, rr)
          } else this._requestQueue.enqueue(Ar);
          return nr
        }
        _addCaptureHook(rr) {
          return this.on("eventCaptured", (Wr => rr(Wr.event, Wr)))
        }
        getExtension(rr) {
          var Wr;
          return null === (Wr = this._browserClientAdapter) || void 0 === Wr ? void 0 : Wr.getExtension(rr)
        }
        _getBrowserClientAdapter() {
          var rr;
          return null !== (rr = this._browserClientAdapter) && void 0 !== rr ? rr : this._browserClientAdapter = new fn(this)
        }
        _registerExtensionEventProperties(rr) {
          this._extensionEventPropertyProducers.push(rr);
          let Wr = !0;
          return () => {
            if (!Wr) return;
            Wr = !1;
            const or = this._extensionEventPropertyProducers.indexOf(rr); - 1 !== or && this._extensionEventPropertyProducers.splice(or, 1)
          }
        }
        _processCookieIdentityChange() {
          let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var Wr, or, mr;
          return !!(null === (Wr = this.persistence) || void 0 === Wr ? void 0 : Wr.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (mr = this.sessionPersistence) || void 0 === mr || mr.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (or = this.featureFlags) || void 0 === or || or.reset(), rr && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(rr, Wr, or, mr, Vr) {
          if (or = or || new Date, !this.persistence || !this.sessionPersistence) return Wr;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const Zr = Vr ? void 0 : this.persistence.remove_event_timer(rr);
          let dr = Lx({}, Wr);
          if (dr.token = this.config.token, dr.$config_defaults = this.config.defaults, this._inCookielessMode() && (dr[CW] = !0), "$snapshot" === rr) {
            const rr = Lx(Lx({}, this.persistence.properties()), this.sessionPersistence.properties());
            return dr.distinct_id = rr.distinct_id, (!Co(dr.distinct_id) && !Oo(dr.distinct_id) || Ao(dr.distinct_id)) && IZ.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), dr
          }
          const Rr = function(rr, Wr, or) {
            let mr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var Vr, Zr, dr, Rr;
            if (!Vo) return {};
            const gr = rr ? [...TR, ...Wr || []] : [],
              [Xr, nr] = jm(Vo),
              [Sr, Er] = function(rr) {
                for (let Wr = 0; mx.length > Wr; Wr++) {
                  const [or, mr, xr] = mx[Wr], Vr = rr.match(or);
                  if (Vr) {
                    const Wr = xr && rr.match(xr) || Vr;
                    return [mr, (null == Wr ? void 0 : Wr[1]) || ""]
                  }
                }
                return ["", ""]
              }(Vo),
              Br = function() {
                const rr = "u" > typeof navigator ? navigator : void 0;
                return (null == rr ? void 0 : rr.brave) ? {
                  brave: !0
                } : {}
              }(),
              Nr = {};
            ao(or) || (Nr.detectGoogleSearchApp = or);
            const Ur = {},
              zr = null === (Vr = navigator) || void 0 === Vr || null === (Vr = Vr.userAgentData) || void 0 === Vr ? void 0 : Vr.platform,
              Dr = null === (Zr = navigator) || void 0 === Zr ? void 0 : Zr.maxTouchPoints,
              pr = null == yW || null === (dr = yW.screen) || void 0 === dr ? void 0 : dr.width,
              Kr = null == yW || null === (Rr = yW.screen) || void 0 === Rr ? void 0 : Rr.height,
              Lr = null == yW ? void 0 : yW.devicePixelRatio;
            ao(zr) || (Ur.userAgentDataPlatform = zr), ao(Dr) || (Ur.maxTouchPoints = Dr), ao(pr) || (Ur.screenWidth = pr), ao(Kr) || (Ur.screenHeight = Kr), ao(Lr) || (Ur.devicePixelRatio = Lr);
            const lr = qZ(TZ({
              $os: Xr,
              $os_version: nr,
              $browser: sm(Vo, navigator.vendor, Br, Nr),
              $webview_app: Sr,
              $webview_app_version: Er,
              $device: rx(Vo),
              $device_type: Wx(Vo, Ur),
              $timezone: tR(),
              $timezone_offset: Zg()
            }), {
              $current_url: HR(mr ? Ex(null == ro ? void 0 : ro.href) : null == ro ? void 0 : ro.href, gr, sR),
              $host: null == ro ? void 0 : ro.host,
              $pathname: null == ro ? void 0 : ro.pathname,
              $raw_user_agent: Vo.length > 1e3 ? Vo.substring(0, 997) + "..." : Vo,
              $browser_version: im(Vo, navigator.vendor, Br, Nr),
              $browser_language: rg(),
              $browser_language_prefix: Wg(),
              $screen_height: null == yW ? void 0 : yW.screen.height,
              $screen_width: null == yW ? void 0 : yW.screen.width,
              $viewport_height: null == yW ? void 0 : yW.innerHeight,
              $viewport_width: null == yW ? void 0 : yW.innerWidth,
              $lib: xr.LIB_NAME,
              $lib_version: xr.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return xr.SDK_DIST_CHANNEL && (lr.$sdk_dist_channel = xr.SDK_DIST_CHANNEL), lr
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: rr,
              windowId: Wr
            } = this.sessionManager.checkAndGetSessionAndWindowId(Vr, or.getTime(), !0);
            dr.$session_id = rr, dr.$window_id = Wr
          }
          this.sessionPropsManager && qZ(dr, this.sessionPropsManager.getSessionProps());
          try {
            var gr;
            if (this.sessionRecording) {
              const Wr = this.sessionRecording.sdkDebugProperties,
                or = !this._replayDebugPropertiesPaused && In(rr);
              for (const rr in Wr)(or || Eo(tn, rr)) && (dr[rr] = Wr[rr])
            }
            dr.$sdk_debug_retry_queue_size = null === (gr = this._retryQueue) || void 0 === gr ? void 0 : gr.length
          } catch (rr) {
            dr.$sdk_debug_error_capturing_properties = String(rr)
          }
          let Xr;
          if (this.requestRouter.region === Xn && (dr.$lib_custom_api_host = this.config.api_host), Xr = "$pageview" !== rr || Vr ? "$pageleave" !== rr || Vr ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(or) : this.pageViewManager.doPageView(or, mr), dr = qZ(dr, Xr), "$pageview" === rr && jW && (dr.title = jW.title), !ao(Zr)) {
            const rr = or.getTime() - Zr;
            dr.$duration = parseFloat((rr / 1e3).toFixed(3))
          }
          Vo && this.config.opt_out_useragent_filter && (dr.$browser_type = this._is_bot() ? "bot" : "browser");
          const nr = this.persistence.properties(),
            Sr = this.sessionPersistence.properties(),
            Er = dr.$groups,
            Br = nr.$groups;
          Qo(Er) && !Fo(Er) && (dr.$groups = Lx(Lx({}, Qo(Br) ? Br : {}), Er)), JZ(["$referrer", "$referring_domain"], (rr => {
            rr in nr && delete Sr[rr]
          }));
          const Nr = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const xr of this._extensionEventPropertyProducers.slice()) try {
              qZ(Nr, xr())
            } catch (rr) {
              IZ.error("Failed to produce browser extension event properties", rr)
            }
          dr = qZ({}, Rr, nr, Sr, Lx(Lx({}, Nr), dr)), dr.$is_identified = this._isIdentified(), Ko(this.config.property_denylist) ? JZ(this.config.property_denylist, (function(rr) {
            delete dr[rr]
          })) : IZ.error(Gn + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const Ur = this.config.sanitize_properties;
          Ur && (IZ.error(bn), dr = Ur(dr, rr));
          const zr = this._hasPersonProcessing();
          return dr.$process_person_profile = zr, zr && !Vr && this._requirePersonProcessing("_calculate_event_properties"), dr
        }
        _calculate_set_once_properties(rr) {
          let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var mr;
          if (!this.persistence || !this._hasPersonProcessing()) return rr;
          if (this._personProcessingSetOncePropertiesSent && !or) return rr;
          const xr = this.persistence.get_initial_props(),
            Vr = null === (mr = this.sessionPropsManager) || void 0 === mr ? void 0 : mr.getSetOnceProps();
          let Zr = qZ({}, xr, Vr || {}, rr || {});
          const dr = this.config.sanitize_properties;
          return dr && (IZ.error(bn), Zr = dr(Zr, "$set_once")), Wr && (this._personProcessingSetOncePropertiesSent = !0), Fo(Zr) ? void 0 : Zr
        }
        register(rr, Wr) {
          var or;
          null === (or = this.persistence) || void 0 === or || or.register(rr, Wr)
        }
        register_once(rr, Wr, or) {
          var mr;
          null === (mr = this.persistence) || void 0 === mr || mr.register_once(rr, Wr, or)
        }
        register_for_session(rr) {
          var Wr, or;
          null === (Wr = this.persistence) || void 0 === Wr || Wr.syncCookieProperties(), this._processCookieIdentityChange(), null === (or = this.sessionPersistence) || void 0 === or || or.register(rr), Object.keys(rr).forEach((rr => this._sessionRegisteredPropKeys.add(rr))), this._persistSessionRegisteredPropKeys()
        }
        unregister(rr) {
          var Wr;
          null === (Wr = this.persistence) || void 0 === Wr || Wr.unregister(rr)
        }
        unregister_for_session(rr) {
          var Wr;
          null === (Wr = this.sessionPersistence) || void 0 === Wr || Wr.unregister(rr), this._sessionRegisteredPropKeys.delete(rr), this._persistSessionRegisteredPropKeys()
        }
        _register_single(rr, Wr) {
          this.register({
            [rr]: Wr
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((rr => {
            var Wr;
            null === (Wr = this.sessionPersistence) || void 0 === Wr || Wr.unregister(rr)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var rr;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (rr = this.sessionPersistence) || void 0 === rr ? void 0 : rr._disabled) || !Ad._is_supported()) return void Ad._remove(this._sessionRegisteredPropertiesStorageKey);
          const Wr = [];
          this._sessionRegisteredPropKeys.forEach((rr => Wr.push(rr))), Wr.length > 0 ? Ad._set(this._sessionRegisteredPropertiesStorageKey, Wr) : Ad._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(rr, Wr) {
          var or;
          return null === (or = this.featureFlags) || void 0 === or ? void 0 : or.getFeatureFlag(rr, Wr)
        }
        getFeatureFlagPayload(rr) {
          var Wr;
          return null === (Wr = this.featureFlags) || void 0 === Wr ? void 0 : Wr.getFeatureFlagPayload(rr)
        }
        getFeatureFlagResult(rr, Wr) {
          var or;
          return null === (or = this.featureFlags) || void 0 === or ? void 0 : or.getFeatureFlagResult(rr, Wr)
        }
        getAllFeatureFlags() {
          var rr, Wr;
          return null !== (rr = null === (Wr = this.featureFlags) || void 0 === Wr ? void 0 : Wr.getAllFeatureFlags()) && void 0 !== rr ? rr : []
        }
        isFeatureEnabled(rr, Wr) {
          var or, mr;
          return null !== (or = null === (mr = this.featureFlags) || void 0 === mr ? void 0 : mr.isFeatureEnabled(rr, Wr)) && void 0 !== or ? or : null == Wr ? void 0 : Wr.defaultValue
        }
        reloadFeatureFlags() {
          var rr;
          null === (rr = this.featureFlags) || void 0 === rr || rr.reloadFeatureFlags()
        }
        updateFlags(rr, Wr, or) {
          var mr;
          null === (mr = this.featureFlags) || void 0 === mr || mr.updateFlags(rr, Wr, or)
        }
        updateEarlyAccessFeatureEnrollment(rr, Wr, or) {
          var mr;
          null === (mr = this.featureFlags) || void 0 === mr || mr.updateEarlyAccessFeatureEnrollment(rr, Wr, or)
        }
        getEarlyAccessFeatures(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            or = arguments.length > 2 ? arguments[2] : void 0;
          var mr;
          return null === (mr = this.featureFlags) || void 0 === mr ? void 0 : mr.getEarlyAccessFeatures(rr, Wr, or)
        }
        on(rr, Wr) {
          return this._internalEventEmitter.on(rr, Wr)
        }
        onFeatureFlags(rr) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(rr) : (rr([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(rr) {
          return this.surveys ? this.surveys.onSurveysLoaded(rr) : (rr([], {
            isLoaded: !1,
            error: cn
          }), () => {})
        }
        onSessionId(rr) {
          var Wr, or;
          return null !== (Wr = null === (or = this.sessionManager) || void 0 === or ? void 0 : or.onSessionId(rr)) && void 0 !== Wr ? Wr : () => {}
        }
        getSurveys(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(rr, Wr) : rr([], {
            isLoaded: !1,
            error: cn
          })
        }
        getActiveMatchingSurveys(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(rr, Wr) : rr([], {
            isLoaded: !1,
            error: cn
          })
        }
        onActiveMatchingSurveysChanged(rr) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(rr) : (rr([], {
            isLoaded: !1,
            error: cn
          }), () => {})
        }
        renderSurvey(rr, Wr) {
          var or;
          null === (or = this.surveys) || void 0 === or || or.renderSurvey(rr, Wr)
        }
        displaySurvey(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dn;
          var or;
          null === (or = this.surveys) || void 0 === or || or.displaySurvey(rr, Wr)
        }
        cancelPendingSurvey(rr) {
          var Wr;
          null === (Wr = this.surveys) || void 0 === Wr || Wr.cancelPendingSurvey(rr)
        }
        canRenderSurvey(rr) {
          var Wr, or;
          return null !== (Wr = null === (or = this.surveys) || void 0 === or ? void 0 : or.canRenderSurvey(rr)) && void 0 !== Wr ? Wr : {
            visible: !1,
            disabledReason: cn
          }
        }
        canRenderSurveyAsync(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var or, mr;
          return null !== (or = null === (mr = this.surveys) || void 0 === mr ? void 0 : mr.canRenderSurveyAsync(rr, Wr)) && void 0 !== or ? or : Promise.resolve({
            visible: !1,
            disabledReason: cn
          })
        }
        _validateIdentifyId(rr) {
          return !rr || Ao(rr) ? (IZ.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === rr ? (IZ.critical(`The string "${rr}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(rr.toLowerCase()) && !["undefined", "null"].includes(rr.toLowerCase()) || (IZ.critical(`The string "${rr}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(rr, Wr, or) {
          if (!this.__loaded || !this.persistence) return IZ.uninitializedWarning("posthog.identify");
          if (Oo(rr) && (rr = rr.toString(), IZ.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(rr)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const mr = this.get_distinct_id(),
            xr = this.persistence.syncCookieProperties() && this.get_distinct_id() !== mr,
            Vr = this._processCookieIdentityChange(!1),
            Zr = this.persistence._beginCookieSyncSuppression();
          let dr = !1;
          try {
            const mr = this.get_distinct_id();
            this.register({
              $user_id: rr
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: mr
            }, ""), rr !== mr && rr !== this.get_property("__alias") && (this.unregister(Cr), this.register({
              distinct_id: rr
            }));
            const Zr = (this.persistence.get_property("$user_state") || "anonymous") === MW,
              gr = rr !== mr,
              Xr = !gr && Zr;
            if (gr && Zr) {
              var Rr;
              const xr = this.config.reuseAnonymousId ? {
                distinct_id: rr
              } : {
                distinct_id: rr,
                $anon_distinct_id: mr
              };
              this.persistence.set_property(DW, JW), this.setPersonPropertiesForFlags({
                $set: Wr || {},
                $set_once: or || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", xr, {
                $set: Wr || {},
                $set_once: or || {}
              }) && (this._cachedPersonProperties = gn(rr, Wr, or)), null === (Rr = this.featureFlags) || void 0 === Rr || Rr.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : mr)
            } else if (Xr) {
              this.persistence.set_property(DW, JW);
              const mr = Wr || {},
                xr = or || {};
              this.setPersonPropertiesForFlags({
                $set: mr,
                $set_once: xr
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: mr,
                $set_once: xr
              }) && (this._cachedPersonProperties = gn(rr, Wr, or))
            } else(Wr || or) && this.setPersonProperties(Wr, or);
            gr || xr || Vr ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(Ur)) : Xr && (Wr || or) && this.reloadFeatureFlags(), dr = !0
          } finally {
            Zr && this.persistence._endCookieSyncSuppression(dr)
          }
        }
        setPersonProperties(rr, Wr) {
          if (!rr && !Wr) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const or = gn(this.get_distinct_id(), rr, Wr);
          this._cachedPersonProperties !== or ? (this.setPersonPropertiesForFlags({
            $set: rr || {},
            $set_once: Wr || {}
          }, !0), this.capture("$set", {
            $set: rr || {},
            $set_once: Wr || {}
          }) && (this._cachedPersonProperties = or)) : IZ.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(rr) {
          var Wr;
          const or = (Ko(rr) ? rr : [rr]).filter((rr => Co(rr) && rr.length > 0));
          0 !== or.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (Wr = this.featureFlags) || void 0 === Wr || Wr.unsetPersonPropertiesForFlags(or, !0), this.capture("$set", {
            $unset: or
          }), this._cachedPersonProperties = null)
        }
        group(rr, Wr, or) {
          var mr;
          if (!rr || !Wr) return void IZ.error("posthog.group requires a group type and group key");
          null === (mr = this.persistence) || void 0 === mr || mr.syncCookieProperties(), this._processCookieIdentityChange();
          const xr = this.getGroups(),
            Vr = xr[rr] !== Wr;
          if (Vr && this.resetGroupPropertiesForFlags(rr), this.register({
              $groups: Lx(Lx({}, xr), {}, {
                [rr]: Wr
              })
            }), (Vr || or) && this._hasPersonProcessing()) {
            const mr = {
              $group_type: rr,
              $group_key: Wr
            };
            or && (mr.$group_set = or), this.capture(sW, mr)
          }
          or && this.setGroupPropertiesForFlags({
            [rr]: or
          }), Vr && !or && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(rr) {
          let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var or;
          null === (or = this.featureFlags) || void 0 === or || or.setPersonPropertiesForFlags(rr, Wr)
        }
        resetPersonPropertiesForFlags() {
          let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var Wr;
          null === (Wr = this.featureFlags) || void 0 === Wr || Wr.resetPersonPropertiesForFlags(rr)
        }
        setGroupPropertiesForFlags(rr) {
          let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var or;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (or = this.featureFlags) || void 0 === or || or.setGroupPropertiesForFlags(rr, Wr))
        }
        resetGroupPropertiesForFlags(rr) {
          var Wr;
          null === (Wr = this.featureFlags) || void 0 === Wr || Wr.resetGroupPropertiesForFlags(rr)
        }
        reset(rr) {
          const Wr = ho(rr) ? rr : null == rr ? void 0 : rr.resetDeviceID,
            or = ho(rr) || null == rr ? void 0 : rr.bootstrap;
          this._reset(Wr, !1, or)
        }
        _reset(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            or = arguments.length > 2 ? arguments[2] : void 0;
          var mr, xr, Vr, Zr, dr, Rr;
          if (IZ.info("reset"), !this.__loaded) return IZ.uninitializedWarning("posthog.reset");
          const gr = null == or ? void 0 : or.sessionID;
          this.config.bootstrap = or || (null === (mr = this._originalUserConfig) || void 0 === mr ? void 0 : mr.bootstrap) || {}, null === (xr = this.featureFlags) || void 0 === xr || null === (Vr = xr.updateConfig) || void 0 === Vr || Vr.call(xr, this.config, this._shouldDisableFlags());
          const Xr = this.get_property(Fr),
            nr = this.get_property(ar),
            Sr = this.get_property(Hr);
          null === (Zr = this.sessionRecording) || void 0 === Zr || Zr.flushBeforeIdentityReset();
          const Er = this.is_capturing();
          Wr || this.consent.reset(), Wr || !Er || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const Br = null === (dr = this.persistence) || void 0 === dr || null === (Rr = dr._beginCookieSyncSuppression) || void 0 === Rr ? void 0 : Rr.call(dr),
            Nr = this._isConsentTransition;
          this._isConsentTransition = Nr || Wr;
          let Ur = !1;
          try {
            var zr, Dr, pr, Kr, Lr, lr, Qr, Cr, Ar, fr, wr, Or, kr;
            if (null === (zr = this.persistence) || void 0 === zr || zr.clear(), null === (Dr = this.sessionPersistence) || void 0 === Dr || Dr.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), ao(Sr) || null === (fr = this.persistence) || void 0 === fr || fr.register({
                $session_recording_remote_config: Sr
              }), null === (pr = this.surveys) || void 0 === pr || pr.reset(), null === (Kr = this.featureFlags) || void 0 === Kr || Kr.reset(), null === (Lr = this.conversations) || void 0 === Lr || Lr.reset(), null === (lr = this.logs) || void 0 === lr || lr.reset(), null === (Qr = this.metrics) || void 0 === Qr || Qr.reset(), null === (Cr = this.persistence) || void 0 === Cr || Cr.set_property("$user_state", "anonymous"), null === (Ar = this.sessionManager) || void 0 === Ar || Ar.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: aW,
              $device_id: null
            }, "");
            else {
              const Wr = this.config.get_device_id(Vd());
              this.register_once({
                distinct_id: Wr,
                $device_id: rr ? Wr : Xr
              }, ""), rr || ao(nr) || this.register({
                [ar]: nr
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), or && (or.distinctID && !this._inCookielessMode() && (null === (kr = this.persistence) || void 0 === kr || kr.set_property("$user_state", or.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: or.distinctID
              })), null === (wr = this.featureFlags) || void 0 === wr || wr.initialize(), !wo(gr) && !(null === (Or = this.sessionManager) || void 0 === Or ? void 0 : Or.setBootstrapSessionId(gr, !0)))) {
              const rr = Lx({}, or);
              delete rr.sessionID, this.config.bootstrap = rr
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, Ur = !0
          } finally {
            var hr, cr;
            this._isConsentTransition = Nr, Br && (null === (hr = this.persistence) || void 0 === hr || null === (cr = hr._endCookieSyncSuppression) || void 0 === cr || cr.call(hr, Ur))
          }
          this.reloadFeatureFlags()
        }
        shutdown(rr) {
          var Wr = this;
          return uo((function*() {
            if (!Wr.__loaded) return void IZ.uninitializedWarning("posthog.shutdown");
            Wr._isShutdown = !0, clearTimeout(Wr._extensionInitTimeout), Wr._extensionInitTimeout = void 0;
            const rr = Wr._featureFlagsReloadingUnsubscribe;
            Wr._featureFlagsReloadingUnsubscribe = void 0;
            for (const or of [() => {
                var rr;
                return null === (rr = Wr.sessionRecording) || void 0 === rr ? void 0 : rr.dispose()
              }, () => {
                var rr;
                return null === (rr = Wr.logs) || void 0 === rr ? void 0 : rr.flushLogs("sendBeacon")
              }, () => {
                var rr;
                return null === (rr = Wr.metrics) || void 0 === rr ? void 0 : rr.flush("sendBeacon")
              }, () => {
                var rr;
                return null === (rr = Wr.metrics) || void 0 === rr ? void 0 : rr.dispose()
              }, () => {
                var rr;
                return null === (rr = Wr.logs) || void 0 === rr ? void 0 : rr.dispose()
              }, () => {
                var rr;
                return null === (rr = Wr.surveys) || void 0 === rr ? void 0 : rr.dispose()
              }, () => {
                var rr;
                return null === (rr = Wr.autocapture) || void 0 === rr ? void 0 : rr.dispose()
              }, () => null == rr ? void 0 : rr(), () => {
                var rr;
                return null === (rr = Wr._requestQueue) || void 0 === rr ? void 0 : rr.unload()
              }, () => {
                var rr;
                return null === (rr = Wr._retryQueue) || void 0 === rr ? void 0 : rr.unload()
              }, () => {
                var rr;
                return null === (rr = Wr.featureFlags) || void 0 === rr ? void 0 : rr.destroy()
              }, () => {
                var rr;
                return null === (rr = Wr.persistence) || void 0 === rr ? void 0 : rr.destroy()
              }, () => {
                var rr;
                return null === (rr = Wr.sessionPersistence) || void 0 === rr ? void 0 : rr.destroy()
              }]) try {
              const rr = or();
              rr && Lo(rr.then) && rr.then(void 0, (rr => {
                IZ.error("Error during shutdown", rr)
              }))
            } catch (rr) {
              IZ.error("Error during shutdown", rr)
            }
          }))()
        }
        setIdentity(rr, Wr) {
          var or;
          delete this.config.identity_claims, this.config.identity_distinct_id = rr, this.config.identity_hash = Wr, this.alias(rr), null === (or = this.conversations) || void 0 === or || or._onIdentityChanged()
        }
        clearIdentity() {
          var rr;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (rr = this.conversations) || void 0 === rr || rr._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var rr, Wr;
          return null !== (rr = null === (Wr = this.sessionManager) || void 0 === Wr ? void 0 : Wr.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== rr ? rr : ""
        }
        get_session_replay_url(rr) {
          if (!this.sessionManager) return "";
          const {
            sessionId: Wr,
            sessionStartTimestamp: or
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let mr = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${Wr}`);
          if ((null == rr ? void 0 : rr.withTimestamp) && or) {
            var xr;
            const Wr = null !== (xr = rr.timestampLookBack) && void 0 !== xr ? xr : 10;
            if (!or) return mr;
            mr += `?t=${Math.max(Math.floor(((new Date).getTime()-or)/1e3)-Wr,0)}`
          }
          return mr
        }
        alias(rr, Wr) {
          return rr === this.get_property("$people_distinct_id") ? (IZ.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (ao(Wr) && (Wr = this.get_distinct_id()), rr !== Wr ? (this._register_single(Cr, rr), this.capture("$create_alias", {
            alias: rr,
            distinct_id: Wr
          })) : (IZ.warn("alias matches current distinct_id - skipping api call."), this.identify(rr), -1)) : void 0
        }
        set_config(rr) {
          const Wr = Lx({}, this.config);
          if (Qo(rr)) {
            var or, mr, xr, Zr, dr, Rr, gr, Xr, nr, Sr, Er, Br, Nr, Ur;
            qZ(this.config, sn(rr));
            const Lr = this._is_persistence_disabled();
            if (this.persistence) {
              const rr = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var zr, Dr;
              if (rr && this.sessionPersistence !== this.persistence && (null === (zr = this.sessionPersistence) || void 0 === zr || zr.remove(), null === (Dr = this.sessionPersistence) || void 0 === Dr || Dr.destroy()), this.persistence.update_config(this.config, Wr, Lr), rr) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new pg(Lx(Lx({}, this.config), {}, {
                persistence: "sessionStorage"
              }), Lr, !1);
              else {
                var pr;
                null === (pr = this.sessionPersistence) || void 0 === pr || pr.update_config(Lx(Lx({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), Lx(Lx({}, Wr), {}, {
                  persistence: "sessionStorage"
                }), Lr)
              }
            }
            const lr = this._checkLocalStorageForDebug(this.config.debug);
            var Kr;
            ho(lr) && (this.config.debug = lr), ho(this.config.debug) && (this.config.debug ? (Vr.DEBUG = !0, Sd._is_supported() && Sd._set("ph_debug", !0), IZ.info("set_config", {
              config: rr,
              oldConfig: Wr,
              newConfig: Lx({}, this.config)
            })) : (Vr.DEBUG = !1, Sd._is_supported() && Sd._remove("ph_debug"))), null === (or = this.featureFlags) || void 0 === or || null === (mr = or.updateConfig) || void 0 === mr || mr.call(or, this.config, this._shouldDisableFlags()), null === (xr = this.exceptionObserver) || void 0 === xr || xr.onConfigChange(), null === (Zr = this.exceptions) || void 0 === Zr || Zr.onConfigChange(), null === (dr = this.metrics) || void 0 === dr || dr.onConfigChange(), null === (Rr = this.webMCP) || void 0 === Rr || Rr.startIfEnabled(), null === (gr = this.sessionRecording) || void 0 === gr || gr.startIfEnabledOrStop(), null === (Xr = this.tracingHeaders) || void 0 === Xr || Xr.startIfEnabledOrStop(), null === (nr = this.autocapture) || void 0 === nr || nr.startIfEnabled(), null === (Sr = this.heatmaps) || void 0 === Sr || Sr.startIfEnabled(), ("capture_pageview" in rr || "disable_capture_url_hashes" in rr) && (null === (Kr = this.historyAutocapture) || void 0 === Kr || Kr.startIfEnabledOrStop()), null === (Er = this.exceptionObserver) || void 0 === Er || Er.startIfEnabledOrStop(), null === (Br = this.deadClicksAutocapture) || void 0 === Br || Br.startIfEnabledOrStop(), null === (Nr = this.surveys) || void 0 === Nr || Nr.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (Ur = this.externalIntegrations) || void 0 === Ur || Ur.startIfEnabledOrStop(), !Wr.segment && this.config.segment && this.persistence && AR(this, kn, !1)
          }
        }
        _overrideSDKInfo(rr, Wr) {
          Vr.LIB_NAME = rr, Vr.LIB_VERSION = Wr
        }
        startSessionRecording(rr) {
          const Wr = !0 === rr,
            or = {
              sampling: Wr || !!(null == rr ? void 0 : rr.sampling),
              linked_flag: Wr || !!(null == rr ? void 0 : rr.linked_flag),
              url_trigger: Wr || !!(null == rr ? void 0 : rr.url_trigger),
              event_trigger: Wr || !!(null == rr ? void 0 : rr.event_trigger)
            };
          var mr, xr, Vr, Zr, dr;
          Object.values(or).some(Boolean) && (null === (mr = this.sessionManager) || void 0 === mr || mr.checkAndGetSessionAndWindowId(), or.sampling && (null === (xr = this.sessionRecording) || void 0 === xr || xr.overrideSampling()), or.linked_flag && (null === (Vr = this.sessionRecording) || void 0 === Vr || Vr.overrideLinkedFlag()), or.url_trigger && (null === (Zr = this.sessionRecording) || void 0 === Zr || Zr.overrideTrigger("url")), or.event_trigger && (null === (dr = this.sessionRecording) || void 0 === dr || dr.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var rr;
          return !!(null === (rr = this.sessionRecording) || void 0 === rr ? void 0 : rr.started)
        }
        captureException(rr, Wr) {
          try {
            if (!this.exceptions) return;
            const or = this.exceptions.buildProperties(rr, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(Lx(Lx({}, or), Wr))
          } catch (rr) {
            return
          }
        }
        addExceptionStep(rr, Wr) {
          var or;
          null === (or = this.exceptions) || void 0 === or || or.addExceptionStep(rr, Wr)
        }
        captureLog(rr) {
          var Wr;
          null === (Wr = this.logs) || void 0 === Wr || Wr.captureLog(rr)
        }
        get logger() {
          var Wr, or;
          return null !== (Wr = null === (or = this.logs) || void 0 === or ? void 0 : or.logger) && void 0 !== Wr ? Wr : rr._noopLogger
        }
        startExceptionAutocapture(rr) {
          this.set_config({
            capture_exceptions: null == rr || rr
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(rr) {
          var Wr, or;
          return null !== (Wr = null === (or = this.toolbar) || void 0 === or ? void 0 : or.loadToolbar(rr)) && void 0 !== Wr && Wr
        }
        get_property(rr) {
          var Wr;
          return null === (Wr = this.persistence) || void 0 === Wr ? void 0 : Wr.props[rr]
        }
        getSessionProperty(rr) {
          var Wr;
          return null === (Wr = this.sessionPersistence) || void 0 === Wr ? void 0 : Wr.props[rr]
        }
        toString() {
          var rr;
          let Wr = null !== (rr = this.config.name) && void 0 !== rr ? rr : Hn;
          return Wr !== Hn && (Wr = "posthog." + Wr), Wr
        }
        _isIdentified() {
          var rr, Wr;
          return "identified" === (null === (rr = this.persistence) || void 0 === rr ? void 0 : rr.get_property("$user_state")) || "identified" === (null === (Wr = this.sessionPersistence) || void 0 === Wr ? void 0 : Wr.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var rr, Wr;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && Fo(this.getGroups()) && !(null === (rr = this.persistence) || void 0 === rr || null === (rr = rr.props) || void 0 === rr ? void 0 : rr.__alias) && !(null === (Wr = this.persistence) || void 0 === Wr || null === (Wr = Wr.props) || void 0 === Wr ? void 0 : Wr.$epp))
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
        _requirePersonProcessing(rr) {
          return "never" === this.config.person_profiles ? (IZ.error(rr + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(FW, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const rr = this.consent.isOptedOut();
          return this.config.disable_persistence || rr && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var rr, Wr;
          const or = this._is_persistence_disabled();
          var mr, xr, Vr;
          return this.is_capturing() || null === (mr = this.logs) || void 0 === mr || mr._onOptOut(), (null === (rr = this.persistence) || void 0 === rr ? void 0 : rr._disabled) !== or && (null === (xr = this.persistence) || void 0 === xr || xr.set_disabled(or)), (null === (Wr = this.sessionPersistence) || void 0 === Wr ? void 0 : Wr._disabled) !== or && (null === (Vr = this.sessionPersistence) || void 0 === Vr || Vr.set_disabled(or)), this._persistSessionRegisteredPropKeys(), or
        }
        opt_in_capturing(Wr) {
          var or;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var mr, xr, Vr, Zr, dr, Rr;
              null === (mr = this.sessionRecording) || void 0 === mr || mr.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (xr = this.sessionManager) || void 0 === xr || xr.destroy(), null === (Vr = this.pageViewManager) || void 0 === Vr || Vr.destroy(), this.sessionManager = new jX(this), this.pageViewManager = new kR(this), this.persistence && (this.sessionPropsManager = new sX(this, this.sessionManager, this.persistence));
              const Wr = null !== (Zr = null === (dr = this.config.__extensionClasses) || void 0 === dr ? void 0 : dr.sessionRecording) && void 0 !== Zr ? Zr : null === (Rr = rr.__defaultExtensionClasses) || void 0 === Rr ? void 0 : Rr.sessionRecording;
              var gr, Xr;
              Wr && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new Wr(this)), this._lastRemoteConfig && (null === (gr = this.sessionRecording) || void 0 === gr || null === (Xr = gr.onRemoteConfig) || void 0 === Xr || Xr.call(gr, this._lastRemoteConfig)))
            }
            var nr, Sr;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (or = this.sessionRecording) || void 0 === or || or.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (nr = this.surveys) || void 0 === nr || nr.loadIfEnabled()), (ao(null == Wr ? void 0 : Wr.captureEventName) || (null == Wr ? void 0 : Wr.captureEventName)) && this.capture(null !== (Sr = null == Wr ? void 0 : Wr.captureEventName) && void 0 !== Sr ? Sr : "$opt_in", null == Wr ? void 0 : Wr.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else IZ.warn(hn)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : IZ.warn(hn)
        }
        _enterCookielessMode() {
          var rr, Wr;
          const or = this.sessionRecording;
          null == or || or.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: aW,
            $device_id: null
          }), this._removeExtension(or), this.sessionRecording = void 0, null === (rr = this.sessionManager) || void 0 === rr || rr.destroy(), null === (Wr = this.pageViewManager) || void 0 === Wr || Wr.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const rr = this.consent.consent;
          return 1 === rr ? "granted" : 0 === rr ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return PW ? rn(PW, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          jW && ("visible" === jW.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(uW, {
            title: jW.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (jW.removeEventListener(Lr, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), iZ(jW, Lr, this._visibilityStateListener)))
        }
        debug(rr) {
          !1 === rr ? (null == yW || yW.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == yW || yW.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const rr = this._originalUserConfig || {};
          return "advanced_disable_flags" in rr ? !!rr.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (IZ.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(rr, Wr, or, mr, xr) {
            const Vr = Wr in rr && !wo(rr[Wr]),
              Zr = or in rr && !wo(rr[or]);
            return Vr ? rr[Wr] : !!Zr && (xr && xr.warn(`Config field '${or}' is deprecated. Please use '${Wr}' instead. The old field will be removed in a future major version.`), rr[or])
          }(rr, "advanced_disable_flags", "advanced_disable_decide", 0, IZ)
        }
        _runBeforeSend(rr) {
          var Wr;
          if (wo(this.config.before_send)) return rr;
          const or = Object.keys(null !== (Wr = rr.properties) && void 0 !== Wr ? Wr : {}).filter(bo),
            mr = Ko(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let xr = rr;
          for (const Vr of mr) try {
            if (xr = Vr(xr), wo(xr)) {
              const Wr = `Event '${rr.event}' was rejected in beforeSend function`;
              return co(rr.event) ? IZ.warn(`${Wr}. This can cause unexpected behavior.`) : IZ.info(Wr), null
            }
            xr.properties && !Fo(xr.properties) || IZ.warn(`Event '${rr.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (Wr) {
            return IZ.error(`Error in beforeSend function for event '${rr.event}':`, Wr), null
          }
          for (const Vr of or)
            if (xr.properties && wo(xr.properties[Vr])) return IZ.warn(`Event '${rr.event}' had its '${Vr}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return xr
        }
        getPageViewId() {
          var rr;
          return null === (rr = this.pageViewManager._currentPageview) || void 0 === rr ? void 0 : rr.pageViewId
        }
        captureTraceFeedback(rr, Wr) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(rr),
            $ai_feedback_text: Wr
          })
        }
        captureTraceMetric(rr, Wr, or) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(rr),
            $ai_metric_name: Wr,
            $ai_metric_value: String(or)
          })
        }
        _checkLocalStorageForDebug(rr) {
          const Wr = ho(rr) && !rr,
            or = Sd._is_supported() && "true" === Sd._get("ph_debug");
          return !Wr && (!!or || rr)
        }
      };
    Pn.__defaultExtensionClasses = {}, Pn._noopLogger = (() => {
        const rr = () => {};
        return {
          trace: rr,
          debug: rr,
          info: rr,
          warn: rr,
          error: rr,
          fatal: rr
        }
      })(),
      function(rr, Wr) {
        for (let or = 0; Wr.length > or; or++) rr.prototype[Wr[or]] = uZ(rr.prototype[Wr[or]])
      }(Pn, ["identify"]);
    var jn = class {
      constructor(rr) {
        this.disabled = !1 === rr;
        const Wr = Qo(rr) ? rr : {};
        this.thresholdPx = Wr.threshold_px || 30, this.timeoutMs = Wr.timeout_ms || 1e3, this.clickCount = Wr.click_count || 3, this.clicks = []
      }
      isRageClick(rr, Wr, or) {
        if (this.disabled) return !1;
        const mr = this.clicks[this.clicks.length - 1];
        if (mr && Math.abs(rr - mr.x) + Math.abs(Wr - mr.y) < this.thresholdPx && this.timeoutMs > or - mr.timestamp) {
          if (this.clicks.push({
              x: rr,
              y: Wr,
              timestamp: or
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: rr,
          y: Wr,
          timestamp: or
        }];
        return !1
      }
    };
    const rS = "$copy_autocapture",
      WS = vZ("[AutoCapture]");

    function oS(rr, Wr) {
      return Wr.length > rr ? Wr.slice(0, rr) + "..." : Wr
    }

    function mS(rr) {
      if (rr.previousElementSibling) return rr.previousElementSibling;
      let Wr = rr;
      do {
        Wr = Wr.previousSibling
      } while (Wr && !kd(Wr));
      return Wr
    }
    var xS = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(rr) {
          var Wr;
          if (!RR(rr)) return !0;
          const or = null !== (Wr = this._refreshConfig().css_selector_ignorelist) && void 0 !== Wr ? Wr : Td,
            mr = new Set;
          let xr = rr;
          for (; xr;) {
            if (mr.size >= 1e3 || mr.has(xr)) return !0;
            mr.add(xr);
            const rr = xr,
              Wr = ed(rr);
            if (Eo(Wr, "ph-no-capture") || Eo(Wr, "ph-sensitive") || gR(rr) || or.some((Wr => qd(rr, Wr)))) return !0;
            const Vr = xr.parentNode;
            xr = bd(Vr) ? Vr.host : Vr && kd(Vr) ? Vr : null
          }
          return !1
        }
        _trackPointer(rr) {
          if (!this.isEnabled || "pointercancel" === rr.type) return void this._clearPointer();
          if ("pointerdown" === rr.type) {
            this._clearPointer();
            const or = Md(rr);
            var Wr;
            return void(rr.isPrimary && 0 === rr.button && !rr.ctrlKey && or && kd(or) && (this._pointerDown = {
              target: or,
              excluded: this._isExcludedPointerTarget(or),
              id: rr.pointerId,
              x: rr.clientX,
              y: rr.clientY,
              released: !1,
              distinctId: null === (Wr = this._client) || void 0 === Wr ? void 0 : Wr.distinctId
            }))
          }
          const or = this._pointerDown;
          or && (rr.pointerId !== or.id || Math.abs(rr.clientX - or.x) > 5 || Math.abs(rr.clientY - or.y) > 5 ? this._clearPointer() : "pointerup" === rr.type && (or.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(rr) {
          var Wr;
          const or = this._pointerDown;
          this._clearPointer();
          const mr = Md(rr);
          if ((null == or ? void 0 : or.released) && or.target.isConnected && or.distinctId === (null === (Wr = this._client) || void 0 === Wr ? void 0 : Wr.distinctId) && rr.pointerId === or.id && (rr.detail > 0 || "touch" === rr.pointerType || "pen" === rr.pointerType) && 0 === rr.button && 5 >= Math.abs(rr.clientX - or.x) && 5 >= Math.abs(rr.clientY - or.y) && mr && (hd(mr, "html") || hd(mr, "body"))) {
            var xr;
            if (or.excluded) return null;
            const rr = null !== (xr = this._refreshConfig().css_selector_ignorelist) && void 0 !== xr ? xr : Td;
            return [mr, null == jW ? void 0 : jW.documentElement, null == jW ? void 0 : jW.body].some((Wr => {
              if (!Wr) return !1;
              const or = ed(Wr);
              return Eo(or, "ph-no-capture") || Eo(or, "ph-sensitive") || !RR(Wr) || gR(Wr) || rr.some((rr => qd(Wr, rr)))
            })) ? null : or.target
          }
        }
        constructor(rr) {
          this._configSource = rr, this.name = Qn, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new jn(this._config.rageclick), this._elementSelectors = null
        }
        setup(rr) {
          this._compileUrlPatterns(), this._client = rr;
          const Wr = rr.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? Wr.dispose() : (this._remoteConfigSubscription = Wr, this.startIfEnabled())
        }
        dispose() {
          var rr;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (rr = this._remoteConfigSubscription) || void 0 === rr || rr.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var rr, Wr;
          return this._refreshConfig(), this._config.url_allowlist = null === (rr = this._config.url_allowlist) || void 0 === rr ? void 0 : rr.map((rr => new RegExp(rr))), this._config.url_ignorelist = null === (Wr = this._config.url_ignorelist) || void 0 === Wr ? void 0 : Wr.map((rr => new RegExp(rr))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void WS.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!yW || !jW) return;
          const rr = this._domEventHandler = rr => {
            rr = rr || (null == yW ? void 0 : yW.event);
            try {
              if ("blur" === rr.type) return void this._clearPointer();
              if (0 === rr.type.indexOf("pointer")) return void this._trackPointer(rr);
              const Wr = "click" === rr.type ? this._recoverClickTarget(rr) : void 0;
              if (fo(Wr)) return;
              this._captureEvent(rr, "$autocapture", Wr)
            } catch (rr) {
              WS.error("Failed to capture event", rr)
            }
          };
          if (iZ(yW, "blur", rr), iZ(jW, "submit", rr, {
              capture: !0
            }), iZ(jW, "change", rr, {
              capture: !0
            }), iZ(jW, "click", rr, {
              capture: !0
            }), JZ(["pointerdown", "pointermove", "pointerup", "pointercancel"], (Wr => {
              iZ(jW, Wr, rr, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const rr = this._copiedTextHandler = rr => {
              rr = rr || (null == yW ? void 0 : yW.event);
              try {
                this._captureEvent(rr, rS)
              } catch (rr) {
                WS.error("Failed to capture clipboard event", rr)
              }
            };
            iZ(jW, "copy", rr, {
              capture: !0
            }), iZ(jW, "cut", rr, {
              capture: !0
            }), iZ(jW, "paste", rr, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == yW || yW.removeEventListener("blur", this._domEventHandler), JZ(["pointerdown", "pointermove", "pointerup", "pointercancel"], (rr => {
            null == jW || jW.removeEventListener(rr, this._domEventHandler, !0)
          })), null == jW || jW.removeEventListener("submit", this._domEventHandler, !0), null == jW || jW.removeEventListener("change", this._domEventHandler, !0), null == jW || jW.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == jW || jW.removeEventListener("copy", this._copiedTextHandler, !0), null == jW || jW.removeEventListener("cut", this._copiedTextHandler, !0), null == jW || jW.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(rr) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !rr.ok) return void this.startIfEnabled();
          const Wr = rr.config;
          Wr.elementsChainAsString && (this._elementsChainAsString = Wr.elementsChainAsString);
          const or = Wr.autocapture_opt_out;
          var mr;
          ho(or) && (null === (mr = this._client) || void 0 === mr || mr.kv.set("$autocapture_disabled_server_side", or), this._isDisabledServerSide = or), this.startIfEnabled()
        }
        setElementSelectors(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          rr.size ? this._elementSelectorsByOwner.set(Wr, new Set(rr)) : this._elementSelectorsByOwner.delete(Wr);
          const or = new Set;
          this._elementSelectorsByOwner.forEach((rr => {
            rr.forEach((rr => or.add(rr)))
          })), this._elementSelectors = or
        }
        getElementSelectors(rr, Wr) {
          var or;
          const mr = [];
          return null === (or = this._elementSelectors) || void 0 === or || or.forEach((or => {
            const xr = null == jW ? void 0 : jW.querySelectorAll(or);
            null == xr || xr.forEach((xr => {
              rr !== xr && Wr !== xr || Eo(mr, or) || mr.push(or)
            }))
          })), mr
        }
        get isEnabled() {
          var rr, Wr;
          if (this._disposed) return !1;
          const or = null === (rr = this._client) || void 0 === rr ? void 0 : rr.kv.get(cr),
            mr = this._isDisabledServerSide,
            xr = this._refreshConfig();
          if (!xr.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const Vr = xr.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (fo(mr) && !ho(or) && !Vr) return !1;
          const Zr = null !== (Wr = this._isDisabledServerSide) && void 0 !== Wr ? Wr : !!or;
          return !!xr.enabled && !Zr
        }
        _captureEvent(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            or = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let mr = or || Md(rr);
          cd(mr) && (mr = mr.parentNode || null);
          const xr = this._compileUrlPatterns();
          var Vr;
          "$autocapture" === Wr && "click" === rr.type && rr instanceof MouseEvent && xr.rageclick && (null === (Vr = this.rageclicks) || void 0 === Vr ? void 0 : Vr.isRageClick(rr.clientX, rr.clientY, rr.timeStamp || (new Date).getTime())) && VR(mr, xr.rageclick) && this._captureEvent(rr, "$rageclick", or);
          const Zr = Wr === rS,
            dr = Zr ? Lx(Lx({}, xr), {}, {
              dom_event_allowlist: void 0
            }) : xr;
          if (mr && function(rr, Wr, or, mr, xr, Vr) {
              var Zr;
              if (!yW || ZR(rr)) return !1;
              if ((null == or ? void 0 : or.url_allowlist) && !td(or.url_allowlist, Vr)) return !1;
              if ((null == or ? void 0 : or.url_ignorelist) && td(or.url_ignorelist, Vr)) return !1;
              if (null == or ? void 0 : or.dom_event_allowlist) {
                const rr = or.dom_event_allowlist;
                if (rr && !rr.some((rr => Wr.type === rr))) return !1
              }
              const {
                parentIsUsefulElement: dr,
                targetElementList: Rr
              } = dR(rr, mr);
              if (! function(rr, Wr) {
                  const or = null == Wr ? void 0 : Wr.element_allowlist;
                  if (ao(or)) return !0;
                  for (const mr of rr)
                    if (or.some((rr => mr.tagName.toLowerCase() === rr))) return !0;
                  return !1
                }(Rr, or)) return !1;
              if (!Hd(Rr, null == or ? void 0 : or.css_selector_allowlist)) return !1;
              if (Hd(Rr, null !== (Zr = null == or ? void 0 : or.css_selector_ignorelist) && void 0 !== Zr ? Zr : Td)) return !1;
              try {
                const or = yW.getComputedStyle(rr);
                if (or && "pointer" === or.getPropertyValue("cursor") && "click" === Wr.type) return !0
              } catch (rr) {}
              const gr = rr.tagName.toLowerCase();
              switch (gr) {
                case "html":
                  return !1;
                case "form":
                  return (xr || ["submit"]).indexOf(Wr.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (xr || ["change", "click"]).indexOf(Wr.type) >= 0;
                default:
                  return dr ? (xr || ["click"]).indexOf(Wr.type) >= 0 : (xr || ["click"]).indexOf(Wr.type) >= 0 && (Jd.indexOf(gr) > -1 || "true" === rr.getAttribute("contenteditable"))
              }
            }(mr, rr, dr, Zr, Zr ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: xr.getCurrentUrl
              }
            })) {
            var Rr;
            const {
              props: or,
              explicitNoCapture: Vr,
              target: Zr
            } = function(rr, Wr) {
              let {
                e: or,
                maskAllElementAttributes: mr,
                maskAllText: xr,
                elementAttributeIgnoreList: Vr,
                elementsChainAsString: Zr,
                disableCaptureUrlHashes: dr
              } = Wr;
              var Rr, gr;
              if (!kd(rr)) return {
                props: {}
              };
              const Xr = [rr],
                nr = new Set([rr]);
              let Sr = rr;
              for (; Sr.parentNode && !hd(Sr, "body") && 1e3 > Xr.length;)
                if (bd(Sr.parentNode)) {
                  const rr = Sr.parentNode.host;
                  if (nr.has(rr)) break;
                  nr.add(rr), Xr.push(rr), Sr = rr
                } else {
                  if (!kd(Sr.parentNode)) break;
                  if (nr.has(Sr.parentNode)) break;
                  nr.add(Sr.parentNode), Xr.push(Sr.parentNode), Sr = Sr.parentNode
                } const Er = "click" === or.type && "http://www.w3.org/2000/svg" === rr.namespaceURI ? Xr.findIndex((rr => hd(rr, "button") || hd(rr, "a"))) : -1;
              Er > 0 && (xr = xr || Xr.slice(0, Er + 1).some((rr => !RR(rr) || gR(rr))));
              const Br = [],
                Nr = {};
              let Ur, zr = !1,
                Dr = !1;
              if (JZ(Xr, (rr => {
                  const Wr = RR(rr);
                  if (hd(rr, "a") && !mr && !(null == Vr ? void 0 : Vr.includes("href"))) {
                    const or = rr.getAttribute("href");
                    zr = !!(Wr && or && zR(or)) && (dr ? Ex(or) : or)
                  }
                  Eo(ed(rr), "ph-no-capture") && (Dr = !0), Br.push(function(rr, Wr, or, mr) {
                    let xr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const Vr = rr.tagName.toLowerCase(),
                      Zr = {
                        tag_name: Vr
                      };
                    Jd.indexOf(Vr) > -1 && !or && (Zr.$el_text = "a" === Vr.toLowerCase() || "button" === Vr.toLowerCase() ? oS(1024, DR(rr)) : oS(1024, vd(rr)));
                    const dr = ed(rr);
                    Wr || (null == mr ? void 0 : mr.includes("class")) || 0 >= dr.length || (Zr.classes = dr.filter((function(rr) {
                      return "" !== rr
                    }))), JZ(rr.attributes, (function(or) {
                      var Vr;
                      if ((!gR(rr) || -1 !== ["name", "id", "class", "aria-label"].indexOf(or.name)) && !(null == mr ? void 0 : mr.includes(or.name)) && !Wr && zR(or.value) && (!Co(Vr = or.name) || "_ngcontent" !== Vr.substring(0, 10) && "_nghost" !== Vr.substring(0, 7))) {
                        let rr = or.value;
                        "class" === or.name && (rr = Gd(rr).join(" ")), Zr["attr__" + or.name] = oS(1024, "href" === or.name && xr ? Ex(rr) : rr)
                      }
                    }));
                    let Rr = 1,
                      gr = 1,
                      Xr = rr;
                    for (; Xr = mS(Xr);) Rr++, Xr.tagName === rr.tagName && gr++;
                    return Zr.nth_child = Rr, Zr.nth_of_type = gr, Zr
                  }(rr, mr, xr, Vr, dr)), JZ(function(rr) {
                    if (!RR(rr)) return {};
                    const Wr = {};
                    return JZ(rr.attributes, (function(rr) {
                      if (rr.name && 0 === rr.name.indexOf("data-ph-capture-attribute")) {
                        const or = rr.name.replace("data-ph-capture-attribute-", ""),
                          mr = rr.value;
                        or && mr && zR(mr) && (Wr[or] = mr)
                      }
                    })), Wr
                  }(rr), ((rr, Wr) => {
                    ({}).hasOwnProperty.call(Nr, Wr) || (Nr[Wr] = rr)
                  }))
                })), Dr) return {
                props: {},
                explicitNoCapture: Dr
              };
              if (Er > 0 && (rr = Xr[Er], Br.splice(0, Er)), xr || (Br[0].$el_text = hd(rr, "a") || hd(rr, "button") ? DR(rr) : vd(rr)), zr) {
                var pr, Kr;
                Br[0].attr__href = zr;
                const rr = null === (pr = JR(zr)) || void 0 === pr ? void 0 : pr.host,
                  Wr = null == yW || null === (Kr = yW.location) || void 0 === Kr ? void 0 : Kr.host;
                rr && Wr && rr !== Wr && (Ur = zr)
              }
              return {
                props: qZ((lr = or.type, {
                  $event_type: lr,
                  $ce_version: 1
                }), Zr ? {} : {
                  $elements: Br
                }, {
                  $elements_chain: (Lr = Br, Ko(Lr) ? function(rr) {
                    return rr.map((rr => {
                      var Wr, or;
                      let mr = "";
                      if (rr.tag_name && (mr += rr.tag_name), rr.attr_class) {
                        rr.attr_class.sort();
                        for (const Wr of rr.attr_class) mr += `.${Wr.replace(/"/g,"")}`
                      }
                      const xr = Lx(Lx(Lx(Lx({}, rr.text ? {
                          text: rr.text
                        } : {}), {}, {
                          "nth-child": null !== (Wr = rr.nth_child) && void 0 !== Wr ? Wr : 0,
                          "nth-of-type": null !== (or = rr.nth_of_type) && void 0 !== or ? or : 0
                        }, rr.href ? {
                          href: rr.href
                        } : {}), rr.attr_id ? {
                          attr_id: rr.attr_id
                        } : {}), rr.attributes),
                        Vr = {};
                      return HZ(xr).sort(((rr, Wr) => {
                        let [or] = rr, [mr] = Wr;
                        return function(rr, Wr) {
                          return Wr > rr ? -1 : rr > Wr ? 1 : 0
                        }(or, mr)
                      })).forEach((rr => {
                        let [Wr, or] = rr;
                        return Vr[KR(Wr.toString())] = KR(or.toString())
                      })), mr += ":", mr += HZ(Vr).map((rr => {
                        let [Wr, or] = rr;
                        return `${Wr}="${or}"`
                      })).join(""), mr
                    })).join(";")
                  }(function(rr) {
                    return rr.map((rr => {
                      var Wr, or;
                      const mr = {
                        text: null === (Wr = rr.$el_text) || void 0 === Wr ? void 0 : Wr.slice(0, 400),
                        tag_name: rr.tag_name,
                        href: null === (or = rr.attr__href) || void 0 === or ? void 0 : or.slice(0, 2048),
                        attr_class: LR(rr),
                        attr_id: rr.attr__id,
                        nth_child: rr.nth_child,
                        nth_of_type: rr.nth_of_type,
                        attributes: {}
                      };
                      return HZ(rr).filter((rr => {
                        let [Wr] = rr;
                        return 0 === Wr.indexOf("attr__")
                      })).forEach((rr => {
                        let [Wr, or] = rr;
                        return mr.attributes[Wr] = or
                      })), mr
                    }))
                  }(Lr)) : "")
                }, (null === (Rr = Br[0]) || void 0 === Rr ? void 0 : Rr.$el_text) ? {
                  $el_text: null === (gr = Br[0]) || void 0 === gr ? void 0 : gr.$el_text
                } : {}, Ur && "click" === or.type ? {
                  $external_click_url: Ur
                } : {}, Nr),
                target: rr
              };
              var Lr, lr
            }(mr, {
              e: rr,
              maskAllElementAttributes: xr.maskAllElementAttributes,
              maskAllText: xr.maskAllText,
              elementAttributeIgnoreList: xr.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: xr.disableCaptureUrlHashes
            });
            if (Vr) return !1;
            const dr = this.getElementSelectors(mr, Zr);
            if (dr && dr.length > 0 && (or.$element_selectors = dr), Wr === rS) {
              const Wr = rr.type || "clipboard";
              if ("paste" !== Wr) {
                var gr, Xr;
                const rr = null == yW || null === (gr = yW.getSelection()) || void 0 === gr ? void 0 : gr.toString(),
                  Wr = Id(rr);
                if (!Wr) return !1;
                or.$selected_content = Wr, or.$clipboard_text_length = null !== (Xr = null == rr ? void 0 : rr.length) && void 0 !== Xr ? Xr : 0
              }
              or.$copy_type = Wr
            }
            return null === (Rr = this._client) || void 0 === Rr || Rr.capture(Wr, or), !0
          }
        }
        isBrowserSupported() {
          return Lo(null == jW ? void 0 : jW.querySelectorAll)
        }
      },
      VS = class {
        constructor(rr) {
          this._instance = rr
        }
        refresh(rr) {
          const Wr = this._instance.config,
            or = Qo(Wr.autocapture) ? Wr.autocapture : void 0;
          rr.enabled = !!Wr.autocapture, rr.rageclick = Wr.rageclick, rr.maskAllElementAttributes = Wr.mask_all_element_attributes, rr.maskAllText = Wr.mask_all_text, rr.disableCaptureUrlHashes = Wr.disable_capture_url_hashes, rr.getCurrentUrl = Wr.get_current_url, rr.remoteRequestsDisabled = this._instance._shouldDisableFlags(), rr.url_allowlist = null == or ? void 0 : or.url_allowlist, rr.url_ignorelist = null == or ? void 0 : or.url_ignorelist, rr.dom_event_allowlist = null == or ? void 0 : or.dom_event_allowlist, rr.element_allowlist = null == or ? void 0 : or.element_allowlist, rr.css_selector_allowlist = null == or ? void 0 : or.css_selector_allowlist, rr.css_selector_ignorelist = null == or ? void 0 : or.css_selector_ignorelist, rr.element_attribute_ignorelist = null == or ? void 0 : or.element_attribute_ignorelist, rr.capture_copied_text = null == or ? void 0 : or.capture_copied_text
        }
      };
    const ZS = vZ("[ExceptionAutocapture]"),
      dS = () => {},
      RS = rr => {
        var Wr;
        if (Lo(rr)) return null !== (Wr = rr.__posthog_layer__) && void 0 !== Wr ? Wr : rr.__rrweb_layer__
      };

    function gS(rr, Wr, or) {
      try {
        if (!(Wr in rr)) return dS;
        const mr = {
            next: rr[Wr]
          },
          xr = or((function() {
            for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
            return mr.next.apply(this, Wr)
          }));
        return Lo(xr) && (xr.prototype = xr.prototype || {}, Object.defineProperties(xr, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: mr
          }
        })), rr[Wr] = xr, () => {
          if (rr[Wr] === xr) return void(rr[Wr] = mr.next);
          let or = rr[Wr],
            Vr = RS(or);
          for (; Vr;) {
            if (Vr.next === xr) return void(Vr.next = mr.next);
            or = Vr.next, Vr = RS(or)
          }
        }
      } catch (rr) {
        return dS
      }
    }
    const XS = vZ("[TracingHeaders]"),
      nS = vZ("[Web Vitals]"),
      SS = 9e5,
      ES = ["CLS", "FCP", "INP", "LCP"],
      BS = ["INP", "LCP"],
      NS = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      US = "disabled",
      zS = "lazy_loading",
      DS = vZ("[SessionRecording]"),
      pS = [wW, OW, kW, hW, cW, bW, GW, tW, eW],
      KS = vZ("[Heatmaps]");

    function LS(rr) {
      return Qo(rr) && "clientX" in rr && "clientY" in rr && Oo(rr.clientX) && Oo(rr.clientY)
    }
    const lS = vZ("[Product Tours]"),
      QS = rr => {
        var Wr;
        return !rr.config.disable_product_tours && !!(null === (Wr = rr.persistence) || void 0 === Wr ? void 0 : Wr.get_property(Mr))
      },
      FS = ["$set_once", "$set"],
      aS = vZ("[SiteApps]"),
      CS = "Error while initializing PostHog app with config id ",
      AS = (rr, Wr) => (null == rr ? void 0 : rr.then) ? rr.then(Wr) : Wr(rr),
      fS = "SDK is not enabled or survey functionality is not yet loaded",
      wS = "Disabled. Not loading surveys.";
    var OS = class {
      constructor(rr, Wr) {
        this._configSource = rr, this._initialClientState = Wr, this.name = Cn, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = rr => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!rr.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), Nn.warn("Remote config unavailable. Not loading surveys.");
          const Wr = rr.config.surveys;
          if (wo(Wr)) return Nn.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = ho(Wr) ? Wr : Wr.length > 0, Nn.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = rr => {
          this._activeMatchingSurveyCallbacks.slice().forEach((Wr => this._notifyActiveMatchingSurveyCallback(Wr, rr)))
        }
      }
      setup(rr) {
        if (!this._disposed) return this._initializingClient = rr, AS(rr.kv.initialize(), (() => {
          if (this._initializingClient !== rr || this._disposed) return;
          this._initializingClient = void 0, this._client = rr;
          const Wr = rr.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? Wr.dispose() : (this._remoteConfigSubscription = Wr, this.loadIfEnabled())
        }))
      }
      dispose() {
        var rr, Wr, or, mr, xr;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (rr = this._remoteConfigSubscription) || void 0 === rr || rr.dispose(), this._remoteConfigSubscription = void 0, null === (Wr = this._surveyEventReceiver) || void 0 === Wr || Wr.dispose(), this._surveyEventReceiver = null, null === (or = this._surveyManager) || void 0 === or || null === (mr = or.dispose) || void 0 === mr || mr.call(or), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((rr => {
          rr.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (xr = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === xr || xr.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((rr => clearTimeout(rr))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var rr, Wr;
        null === (rr = this._surveyManager) || void 0 === rr || null === (Wr = rr.clearInMemoryInProgressSurveyState) || void 0 === Wr || Wr.call(rr);
        try {
          var or;
          null === (or = this._surveyEventReceiver) || void 0 === or || or.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const rr = [];
          for (let Wr = 0; Wr < localStorage.length; Wr++) {
            const or = localStorage.key(Wr);
            ((null == or ? void 0 : or.startsWith("seenSurvey_")) || (null == or ? void 0 : or.startsWith("inProgressSurvey_"))) && rr.push(or)
          }
          rr.forEach((rr => localStorage.removeItem(rr)))
        } catch (rr) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const rr = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void Nn.info("Already initializing surveys, skipping...");
        if (rr.disableSurveys) return void Nn.info(wS);
        if (rr.cookielessMode && this._configSource.isOptedOut()) return void Nn.info("Not loading surveys in cookieless mode without consent.");
        const Wr = this._configSource.getExtensions();
        if (!Wr) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (ao(this._isSurveysEnabled) && !rr.advancedEnableSurveys) return;
        const or = this._isSurveysEnabled || rr.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const rr = Wr.generateSurveys;
          if (rr) return this._completeSurveyInitialization(rr, or), void(this._isInitializingSurveys = !1);
          const mr = Wr.loadExternalDependency;
          if (!mr) return this._handleSurveyLoadError(vW), void(this._isInitializingSurveys = !1);
          mr((rr => {
            try {
              if (this._disposed) return;
              const Wr = this._configSource.getExtensions();
              rr || !(null == Wr ? void 0 : Wr.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", rr) : this._completeSurveyInitialization(Wr.generateSurveys, or)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (rr) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", rr), rr
        }
      }
      _completeSurveyInitialization(rr, Wr) {
        var or, mr;
        if (this._disposed) return;
        this._surveyManager = rr(Wr), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const xr = null === (or = null !== (mr = this._client) && void 0 !== mr ? mr : this._initialClientState) || void 0 === or ? void 0 : or.kv.get(ZW);
        xr && this._registerEventOrActionBasedSurveys(xr), Nn.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(rr, Wr) {
        this._surveyInitializationFailed = !0, Nn.error(rr, Wr), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: rr
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: rr
        })
      }
      onSurveysLoaded(rr) {
        return this._surveyCallbacks.push(rr), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((Wr => Wr !== rr))
        }
      }
      getSurveys(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var or;
        const mr = null !== (or = this._client) && void 0 !== or ? or : this._initialClientState;
        if (!mr || this._disposed) return;
        if (this._config.disableSurveys) return Nn.info(wS), rr([]);
        const xr = mr.kv.get(ZW);
        if (xr && !Wr) return rr(xr, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((Wr => {
          let {
            surveys: or,
            context: mr
          } = Wr;
          this._disposed || rr(or, mr)
        })).catch((rr => Nn.error("Error in survey callback", rr)));
        const Vr = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: mr.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((rr => {
          try {
            return this._handleSurveyResponse(mr, rr)
          } catch (rr) {
            return Nn.error("Error processing surveys response", rr), this._handleSurveyResponse(mr, {
              statusCode: 0,
              error: rr
            })
          }
        }), (rr => this._handleSurveyResponse(mr, {
          statusCode: 0,
          error: rr
        })));
        this._getSurveysInFlightPromise = Vr;
        const Zr = () => {
          this._getSurveysInFlightPromise === Vr && (this._getSurveysInFlightPromise = null)
        };
        Vr.then((Wr => {
          Zr(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(Wr.context), rr(Wr.surveys, Wr.context))
        }), Zr).catch((rr => Nn.error("Error in survey callback", rr)))
      }
      _sendSurveysRequest(rr, Wr) {
        const or = this._client;
        return or ? or.sendRequest(rr, Wr) : new Promise((rr => rr({
          statusCode: 0,
          error: new Error(fS)
        })))
      }
      _handleSurveyResponse(rr, Wr) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: fS
          }
        };
        const or = Wr.statusCode;
        if (200 !== or || !Wr.json) {
          const rr = `Surveys API could not be loaded, status: ${or}`;
          return 0 !== or ? Nn.error(rr) : Wr.error || Nn.warn(rr), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: rr
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const mr = Wr.json.surveys || [];
        return rr.kv.set({
          [ZW]: mr,
          [dW]: Date.now()
        }), this._registerEventOrActionBasedSurveys(mr), {
          surveys: mr,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(rr) {
        var Wr;
        const or = rr.filter((rr => function(rr) {
          return !(!rr.start_date || rr.end_date)
        }(rr) && (xn(rr) || function(rr) {
          var Wr;
          return !!(null === (Wr = rr.conditions) || void 0 === Wr || null === (Wr = Wr.actions) || void 0 === Wr || null === (Wr = Wr.values) || void 0 === Wr ? void 0 : Wr.length)
        }(rr))));
        null === (Wr = this._surveyEventReceiver) || void 0 === Wr || Wr.replace(or)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var rr, Wr;
        const or = null === (rr = null !== (Wr = this._client) && void 0 !== Wr ? Wr : this._initialClientState) || void 0 === rr ? void 0 : rr.kv.get(dW);
        return Oo(or) && Date.now() - or > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return Oo(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(rr, Wr) {
        var or;
        const mr = {
          id: rr,
          current_iteration: null !== (or = null == Wr ? void 0 : Wr.iteration) && void 0 !== or ? or : null
        };
        Un(mr);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (rr) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(rr) {
        for (const Wr of this._surveyCallbacks) try {
          if (!rr.isLoaded) return Wr([], rr);
          this.getSurveys(Wr)
        } catch (rr) {
          Nn.error("Error in survey callback", rr)
        }
      }
      getActiveMatchingSurveys(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!wo(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(rr, Wr);
        Nn.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(rr) {
        var Wr, or;
        if (this._disposed) return () => {};
        const mr = {
          callback: rr,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(mr), this._startActiveMatchingSurveyConditions();
        const xr = null === (Wr = null !== (or = this._client) && void 0 !== or ? or : this._initialClientState) || void 0 === Wr ? void 0 : Wr.kv.get(ZW);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !xr && !wo(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(mr, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(mr), () => {
          var rr;
          mr.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((rr => rr !== mr)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (rr = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === rr || rr.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var rr, Wr, or;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (rr = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== rr || (this._activeMatchingSurveyConditionsUnsubscribe = null === (Wr = (or = this._configSource).onMatchingConditionsChanged) || void 0 === Wr ? void 0 : Wr.call(or, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(rr, Wr) {
        if (this._disposed || !rr.active) return;
        const or = ++rr.revision,
          mr = mr => {
            if (!this._disposed && rr.active && or === rr.revision) try {
              const or = null != Wr ? Wr : {
                  isLoaded: !0
                },
                xr = JSON.stringify([mr, or]);
              if (xr === rr.lastResult) return;
              rr.lastResult = xr, rr.callback(mr, or)
            } catch (rr) {
              Nn.error("Error in active matching surveys callback", rr)
            }
          };
        try {
          Wr && !Wr.isLoaded ? mr([]) : this.getActiveMatchingSurveys(mr)
        } catch (rr) {
          Nn.error("Error in active matching surveys callback", rr)
        }
      }
      _getSurveyById(rr) {
        let Wr = null;
        return this.getSurveys((or => {
          var mr;
          Wr = null !== (mr = or.find((Wr => Wr.id === rr))) && void 0 !== mr ? mr : null
        })), Wr
      }
      _checkSurveyEligibility(rr) {
        if (wo(this._surveyManager)) return {
          eligible: !1,
          reason: fS
        };
        const Wr = "string" == typeof rr ? this._getSurveyById(rr) : rr;
        return Wr ? this._surveyManager.checkSurveyEligibility(Wr) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(rr) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (wo(this._surveyManager)) return {
          eligible: !1,
          reason: fS
        };
        const Wr = "string" == typeof rr ? this._getSurveyById(rr) : rr;
        return Wr ? this._surveyManager.checkSurveyRenderability(Wr) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(rr) {
        if (wo(this._surveyManager)) return Nn.warn("init was not called"), {
          visible: !1,
          disabledReason: fS
        };
        const Wr = this._checkSurveyRenderability(rr);
        return {
          visible: Wr.eligible,
          disabledReason: Wr.reason
        }
      }
      canRenderSurveyAsync(rr, Wr) {
        return wo(this._surveyManager) ? (Nn.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: fS
        })) : new Promise((or => {
          this.getSurveys((Wr => {
            var mr;
            const xr = null !== (mr = Wr.find((Wr => Wr.id === rr))) && void 0 !== mr ? mr : null;
            if (xr) {
              const rr = this._checkSurveyRenderability(xr);
              or({
                visible: rr.eligible,
                disabledReason: rr.reason
              })
            } else or({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), Wr)
        }))
      }
      renderSurvey(rr, Wr, or) {
        var mr;
        if (!this._configSource.isCapturing()) return;
        if (wo(this._surveyManager)) return void Nn.warn("init was not called");
        const xr = "string" == typeof rr ? this._getSurveyById(rr) : rr;
        if (!(null == xr ? void 0 : xr.id)) return void Nn.warn("Survey not found");
        if (!zn.includes(xr.type)) return void Nn.warn(`Surveys of type ${xr.type} cannot be rendered in the app`);
        const Vr = null == jW ? void 0 : jW.querySelector(Wr);
        if (Vr) {
          if (null === (mr = xr.appearance) || void 0 === mr ? void 0 : mr.surveyPopupDelaySeconds) {
            Nn.info(`Rendering survey ${xr.id} with delay of ${xr.appearance.surveyPopupDelaySeconds} seconds`);
            const rr = setTimeout((() => {
              var Wr, mr;
              this._renderTimeouts.delete(rr), !this._disposed && this._configSource.isCapturing() && (Nn.info(`Rendering survey ${xr.id} with delay of ${null===(Wr=xr.appearance)||void 0===Wr?void 0:Wr.surveyPopupDelaySeconds} seconds`), null === (mr = this._surveyManager) || void 0 === mr || mr.renderSurvey(xr, Vr, or), Nn.info(`Survey ${xr.id} rendered`))
            }), 1e3 * xr.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(rr)
          }
          this._surveyManager.renderSurvey(xr, Vr, or)
        } else Nn.warn("Survey element not found")
      }
      displaySurvey(rr, Wr) {
        var or;
        if (!this._configSource.isCapturing()) return;
        if (wo(this._surveyManager)) return void Nn.warn("init was not called");
        const mr = this._getSurveyById(rr);
        if (!mr) return void Nn.warn("Survey not found");
        let xr = mr;
        if ((null === (or = mr.appearance) || void 0 === or ? void 0 : or.surveyPopupDelaySeconds) && Wr.ignoreDelay && (xr = Lx(Lx({}, mr), {}, {
            appearance: Lx(Lx({}, mr.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), Wr.displayType !== hg && Wr.initialResponses && Nn.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === Wr.ignoreConditions) {
          const rr = this._checkSurveyEligibility(mr);
          if (!rr.eligible) return void Nn.warn("Survey is not eligible to be displayed: ", rr.reason)
        }
        Wr.displayType !== cg ? this._surveyManager.handlePopoverSurvey(xr, Wr) : this.renderSurvey(xr, Wr.selector, Wr.properties)
      }
      cancelPendingSurvey(rr) {
        wo(this._surveyManager) ? Nn.warn("init was not called") : this._surveyManager.cancelSurvey(rr)
      }
      handlePageUnload() {
        var rr, Wr;
        null === (rr = this._surveyManager) || void 0 === rr || null === (Wr = rr.handlePageUnload) || void 0 === Wr || Wr.call(rr)
      }
    };

    function kS(rr, Wr, or) {
      if (wo(rr)) return !1;
      switch (or) {
        case "exact":
          return rr === Wr;
        case "contains": {
          const or = Wr.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(or, "i").test(rr)
        }
        case "regex":
          try {
            return new RegExp(Wr).test(rr)
          } catch (rr) {
            return !1
          }
        default:
          return !1
      }
    }
    var hS = class {
        constructor(rr) {
          this._instance = rr, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new yX, this._checkStep = (rr, Wr) => this._checkStepEvent(rr, Wr) && this._checkStepUrl(rr, Wr) && this._checkStepElement(rr, Wr) && this._checkStepProperties(rr, Wr), this._checkStepEvent = (rr, Wr) => !(null == Wr ? void 0 : Wr.event) || (null == rr ? void 0 : rr.event) === (null == Wr ? void 0 : Wr.event)
        }
        init() {
          var rr, Wr;
          ao(null === (rr = this._instance) || void 0 === rr ? void 0 : rr._addCaptureHook) || (this._captureHookUnsubscribe = null === (Wr = this._instance) || void 0 === Wr ? void 0 : Wr._addCaptureHook(((rr, Wr) => {
            this.on(rr, Wr)
          })))
        }
        dispose() {
          var rr, Wr;
          null === (rr = this._captureHookUnsubscribe) || void 0 === rr || rr.call(this), this._captureHookUnsubscribe = void 0, null === (Wr = this._instance) || void 0 === Wr || null === (Wr = Wr.autocapture) || void 0 === Wr || Wr.setElementSelectors(new Set, this), this._debugEventEmitter = new yX
        }
        register(rr) {
          var Wr, or;
          if (!ao(null === (Wr = this._instance) || void 0 === Wr ? void 0 : Wr._addCaptureHook) && (rr.forEach((rr => {
              var Wr;
              this._actionRegistry.add(rr), null === (Wr = rr.steps) || void 0 === Wr || Wr.forEach((rr => {
                this._actionEvents.add((null == rr ? void 0 : rr.event) || "")
              }))
            })), null === (or = this._instance) || void 0 === or ? void 0 : or.autocapture)) {
            const rr = new Set;
            this._actionRegistry.forEach((Wr => {
              var or;
              null === (or = Wr.steps) || void 0 === or || or.forEach((Wr => {
                (null == Wr ? void 0 : Wr.selector) && rr.add(Wr.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(rr, this)
          }
        }
        replace(rr) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(rr)
        }
        on(rr, Wr) {
          null != Wr && 0 != rr.length && (this._actionEvents.has(rr) || this._actionEvents.has(Wr.event)) && this._actionRegistry.forEach((rr => {
            this._checkAction(Wr, rr) && this._debugEventEmitter.emit("actionCaptured", rr.name)
          }))
        }
        _addActionHook(rr) {
          this.onAction("actionCaptured", (Wr => rr(Wr)))
        }
        _checkAction(rr, Wr) {
          if (null == (null == Wr ? void 0 : Wr.steps)) return !1;
          for (const or of Wr.steps)
            if (this._checkStep(rr, or)) return !0;
          return !1
        }
        onAction(rr, Wr) {
          return this._debugEventEmitter.on(rr, Wr)
        }
        _checkStepUrl(rr, Wr) {
          if (null == Wr ? void 0 : Wr.url) {
            var or;
            const mr = null == rr || null === (or = rr.properties) || void 0 === or ? void 0 : or.$current_url;
            if (!mr || "string" != typeof mr) return !1;
            if (!kS(mr, Wr.url, Wr.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(rr, Wr) {
          return !!this._checkStepHref(rr, Wr) && !!this._checkStepText(rr, Wr) && !!this._checkStepSelector(rr, Wr)
        }
        _checkStepHref(rr, Wr) {
          var or;
          if (!(null == Wr ? void 0 : Wr.href)) return !0;
          const mr = this._getElementsList(rr);
          if (mr.length > 0) return mr.some((rr => kS(rr.href, Wr.href, Wr.href_matching || "exact")));
          const xr = (null == rr || null === (or = rr.properties) || void 0 === or ? void 0 : or.$elements_chain) || "";
          return !!xr && kS(function(rr) {
            const Wr = rr.match(/(?::|")href="(.*?)"/);
            return Wr ? Wr[1] : ""
          }(xr), Wr.href, Wr.href_matching || "exact")
        }
        _checkStepText(rr, Wr) {
          var or;
          if (!(null == Wr ? void 0 : Wr.text)) return !0;
          const mr = this._getElementsList(rr);
          if (mr.length > 0) return mr.some((rr => kS(rr.text, Wr.text, Wr.text_matching || "exact") || kS(rr.$el_text, Wr.text, Wr.text_matching || "exact")));
          const xr = (null == rr || null === (or = rr.properties) || void 0 === or ? void 0 : or.$elements_chain) || "";
          return !!xr && (Vr = function(rr) {
            const Wr = [],
              or = /(?::|")text="(.*?)"/g;
            let mr;
            for (; !wo(mr = or.exec(rr));) Wr.includes(mr[1]) || Wr.push(mr[1]);
            return Wr
          }(xr), Zr = Wr.text, dr = Wr.text_matching || "exact", Vr.some((rr => kS(rr, Zr, dr))));
          var Vr, Zr, dr
        }
        _checkStepSelector(rr, Wr) {
          var or, mr;
          if (!(null == Wr ? void 0 : Wr.selector)) return !0;
          const xr = null == rr || null === (or = rr.properties) || void 0 === or ? void 0 : or.$element_selectors;
          if (null == xr ? void 0 : xr.includes(Wr.selector)) return !0;
          const Vr = (null == rr || null === (mr = rr.properties) || void 0 === mr ? void 0 : mr.$elements_chain) || "";
          if (Wr.selector_regex && Vr) try {
            return new RegExp(Wr.selector_regex).test(Vr)
          } catch (rr) {
            return !1
          }
          return !1
        }
        _getElementsList(rr) {
          var Wr;
          return null == (null == rr || null === (Wr = rr.properties) || void 0 === Wr ? void 0 : Wr.$elements) ? [] : null == rr ? void 0 : rr.properties.$elements
        }
        _checkStepProperties(rr, Wr) {
          return !(null == Wr ? void 0 : Wr.properties) || 0 === Wr.properties.length || Rn(Wr.properties.reduce(((rr, Wr) => {
            const or = Ko(Wr.value) ? Wr.value.map(String) : null != Wr.value ? [String(Wr.value)] : [];
            return rr[Wr.key] = {
              values: or,
              operator: Wr.operator || "exact"
            }, rr
          }), {}), null == rr ? void 0 : rr.properties)
        }
      },
      cS = class {
        constructor(rr, Wr) {
          var or, mr;
          this._pendingActivatedItems = [], this._instance = rr, this._onActivationChanged = Wr, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (or = this._instance) || void 0 === or || null === (mr = or.onSessionId) || void 0 === mr ? void 0 : mr.call(or, (rr => this._onSessionIdChanged(rr)))
        }
        _shouldPersistArmedActivation(rr) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(rr) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(rr, Wr) {
          return !!rr && Rn(rr.propertyFilters, null == Wr ? void 0 : Wr.properties)
        }
        _buildEventToItemMap(rr, Wr) {
          const or = new Map;
          return rr.forEach((rr => {
            var mr;
            null === (mr = rr.conditions) || void 0 === mr || null === (mr = mr[Wr]) || void 0 === mr || null === (mr = mr.values) || void 0 === mr || mr.forEach((Wr => {
              if (null == Wr ? void 0 : Wr.name) {
                const mr = or.get(Wr.name) || [];
                mr.push(rr.id), or.set(Wr.name, mr)
              }
            }))
          })), or
        }
        _getMatchingItems(rr, Wr, or) {
          const mr = (or === Lg ? this._eventToItems : this._cancelEventToItems).get(rr);
          let xr = [];
          return this._getItems((rr => {
            xr = rr.filter((rr => null == mr ? void 0 : mr.includes(rr.id)))
          })), xr.filter((mr => {
            var xr;
            const Vr = null === (xr = mr.conditions) || void 0 === xr || null === (xr = xr[or]) || void 0 === xr || null === (xr = xr.values) || void 0 === xr ? void 0 : xr.find((Wr => Wr.name === rr));
            return this._doesEventMatchFilter(Vr, Wr)
          }))
        }
        register(rr) {
          this._register(rr, !1)
        }
        replace(rr) {
          this._register(rr, !0)
        }
        _register(rr, Wr) {
          var or;
          ao(null === (or = this._instance) || void 0 === or ? void 0 : or._addCaptureHook) || (this._setupEventBasedItems(rr, Wr), this._setupActionBasedItems(rr, Wr))
        }
        _setupActionBasedItems(rr, Wr) {
          const or = rr.filter((rr => {
            var Wr;
            return null === (Wr = rr.conditions) || void 0 === Wr || null === (Wr = Wr.actions) || void 0 === Wr || null === (Wr = Wr.values) || void 0 === Wr ? void 0 : Wr.length
          }));
          var mr;
          if (Wr && this._actionToItems.clear(), 0 === or.length) return void(Wr && (null === (mr = this._actionMatcher) || void 0 === mr || mr.replace([])));
          this._actionMatcher || (this._actionMatcher = new hS(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((rr => this.onAction(rr))));
          const xr = [];
          or.forEach((rr => {
            var Wr;
            null === (Wr = rr.conditions) || void 0 === Wr || null === (Wr = Wr.actions) || void 0 === Wr || Wr.values.forEach((Wr => {
              if (xr.push(Wr), Wr.name) {
                var or;
                const mr = null !== (or = this._actionToItems.get(Wr.name)) && void 0 !== or ? or : [];
                mr.includes(rr.id) || mr.push(rr.id), this._actionToItems.set(Wr.name, mr)
              }
            }))
          })), Wr ? this._actionMatcher.replace(xr) : this._actionMatcher.register(xr)
        }
        _mergeItemMaps(rr, Wr) {
          Wr.forEach(((Wr, or) => {
            var mr;
            const xr = null !== (mr = rr.get(or)) && void 0 !== mr ? mr : [];
            Wr.forEach((rr => {
              xr.includes(rr) || xr.push(rr)
            })), rr.set(or, xr)
          }))
        }
        _setupEventBasedItems(rr, Wr) {
          var or, mr;
          const xr = rr.filter((rr => {
              var Wr, or;
              return (null === (Wr = rr.conditions) || void 0 === Wr ? void 0 : Wr.events) && (null === (or = rr.conditions) || void 0 === or || null === (or = or.events) || void 0 === or || null === (or = or.values) || void 0 === or ? void 0 : or.length) > 0
            })),
            Vr = rr.filter((rr => {
              var Wr, or;
              return (null === (Wr = rr.conditions) || void 0 === Wr ? void 0 : Wr.cancelEvents) && (null === (or = rr.conditions) || void 0 === or || null === (or = or.cancelEvents) || void 0 === or || null === (or = or.values) || void 0 === or ? void 0 : or.length) > 0
            })),
            Zr = this._buildEventToItemMap(rr, Lg),
            dr = this._buildEventToItemMap(rr, lg);
          Wr ? (this._eventToItems = Zr, this._cancelEventToItems = dr) : (this._mergeItemMaps(this._eventToItems, Zr), this._mergeItemMaps(this._cancelEventToItems, dr)), (0 !== xr.length || 0 !== Vr.length || rr.some((rr => {
            var Wr;
            return null === (Wr = rr.conditions) || void 0 === Wr || null === (Wr = Wr.actions) || void 0 === Wr || null === (Wr = Wr.values) || void 0 === Wr ? void 0 : Wr.length
          }))) && (null !== (or = this._captureHookUnsubscribe) && void 0 !== or || (this._captureHookUnsubscribe = null === (mr = this._instance) || void 0 === mr ? void 0 : mr._addCaptureHook(((rr, Wr) => {
            this.onEvent(rr, Wr)
          }))))
        }
        onEvent(rr, Wr) {
          var or, mr;
          const xr = this._getLogger(),
            Vr = (null == Wr || null === (or = Wr.properties) || void 0 === or ? void 0 : or.$survey_id) || (null == Wr || null === (mr = Wr.properties) || void 0 === mr ? void 0 : mr.$product_tour_id);
          if (Vr && this.getActivatedIds().includes(Vr)) {
            const or = this._activationOutcome(rr, Vr, Wr);
            if ("consume" === or) return xr.info("event consumed activated item, removing it", {
              event: rr,
              itemId: Vr
            }), void this._deactivateItems([Vr]);
            if ("persist" === or) return xr.info("shown item promoted to persisted activation", {
              event: rr,
              itemId: Vr
            }), this._persistActivation(Vr), void this._clearActivationTimestamps([Vr])
          }
          if (this._cancelEventToItems.has(rr)) {
            const or = this._getMatchingItems(rr, Wr, lg);
            or.length > 0 && (xr.info("cancel event matched, cancelling items", {
              event: rr,
              itemsToCancel: or.map((rr => rr.id))
            }), this._deactivateItems(or.map((rr => rr.id))), or.forEach((rr => this._cancelPendingItem(rr.id))))
          }
          if (!this._eventToItems.has(rr)) return;
          xr.info("event name matched", {
            event: rr,
            eventPayload: Wr,
            items: this._eventToItems.get(rr)
          });
          const Zr = this._getMatchingItems(rr, Wr, Lg);
          this._activateItems(Zr.map((rr => rr.id)))
        }
        onAction(rr) {
          this._actionToItems.has(rr) && this._activateItems(this._actionToItems.get(rr) || [])
        }
        _activateItems(rr) {
          var Wr, or;
          if (0 === rr.length) return;
          const mr = !!(null === (Wr = this._instance) || void 0 === Wr || null === (or = Wr.get_session_id) || void 0 === or ? void 0 : or.call(Wr)),
            xr = [];
          for (const Vr of rr) mr && this._shouldPersistArmedActivation(Vr) ? this._persistActivation(Vr) && this._recordActivationTimestamp(Vr) : xr.push(Vr);
          xr.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...xr])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(rr) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((Wr => Wr !== rr));
          const Wr = this._getPersistedActivatedIds();
          return !Wr.includes(rr) && (this._setActivatedItems([...Wr, rr]), this._stampActivationSession(), !0)
        }
        _deactivateItems(rr) {
          const Wr = new Set(rr);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((rr => !Wr.has(rr)));
          const or = this._getRawPersistedActivatedIds(),
            mr = or.filter((rr => !Wr.has(rr)));
          mr.length !== or.length && (this._setActivatedItems(mr), 0 === mr.length && this._clearActivationSession()), this._clearActivationTimestamps(rr), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var rr;
            null === (rr = this._onActivationChanged) || void 0 === rr || rr.call(this)
          } catch (rr) {
            this._getLogger().error("Error while handling activated items change", rr)
          }
        }
        _getRawActivationTimestamps() {
          var rr;
          const Wr = this._getActivationTimestampsKey();
          if (!Wr) return {};
          const or = null === (rr = this._instance) || void 0 === rr || null === (rr = rr.persistence) || void 0 === rr ? void 0 : rr.props[Wr];
          return or && "object" == typeof or ? or : {}
        }
        _recordActivationTimestamp(rr) {
          if (!this._getActivationTimestampsKey()) return;
          const Wr = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(Lx(Lx({}, Wr), {}, {
            [rr]: Date.now()
          }))
        }
        _clearActivationTimestamps(rr) {
          if (!this._getActivationTimestampsKey()) return;
          const Wr = this._getRawActivationTimestamps(),
            or = {};
          let mr = !1;
          for (const [xr, Vr] of Object.entries(Wr)) rr.includes(xr) ? mr = !0 : or[xr] = Vr;
          mr && (Fo(or) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(or))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(rr) {
          if (!this._getPersistedActivatedIds().includes(rr)) return;
          const Wr = this._getRawActivationTimestamps()[rr];
          return Oo(Wr) ? Wr : void 0
        }
        _getRawPersistedActivatedIds() {
          var rr;
          const Wr = this._getActivatedKey();
          return (null === (rr = this._instance) || void 0 === rr || null === (rr = rr.persistence) || void 0 === rr ? void 0 : rr.props[Wr]) || []
        }
        _getPersistedActivatedIds() {
          var rr, Wr, or;
          const mr = this._getRawPersistedActivatedIds();
          if (0 === mr.length) return [];
          const xr = null === (rr = this._instance) || void 0 === rr || null === (rr = rr.persistence) || void 0 === rr ? void 0 : rr.props[this._getActivatedSessionKey()],
            Vr = null === (Wr = this._instance) || void 0 === Wr || null === (or = Wr.get_session_id) || void 0 === or ? void 0 : or.call(Wr);
          return Vr && xr === Vr ? mr : []
        }
        _stampActivationSession() {
          var rr, Wr;
          const or = null === (rr = this._instance) || void 0 === rr || null === (Wr = rr.get_session_id) || void 0 === Wr ? void 0 : Wr.call(rr);
          or && this._setActivatedSession(or)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(rr) {
          var Wr;
          const or = null === (Wr = this._instance) || void 0 === Wr || null === (Wr = Wr.persistence) || void 0 === Wr ? void 0 : Wr.props[this._getActivatedSessionKey()];
          if (or && or !== rr) {
            const rr = this._getRawPersistedActivatedIds(),
              Wr = this._getRawActivationTimestamps();
            rr.length > 0 && (this._setActivatedItems([]), rr.filter((rr => Oo(Wr[rr]))).forEach((rr => this._cancelPendingItem(rr)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), rr.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((rr => !this._isItemPermanentlyIneligible(rr)))
        }
        dispose() {
          var rr, Wr, or;
          null === (rr = this._sessionIdUnsubscribe) || void 0 === rr || rr.call(this), this._sessionIdUnsubscribe = void 0, null === (Wr = this._captureHookUnsubscribe) || void 0 === Wr || Wr.call(this), this._captureHookUnsubscribe = void 0, null === (or = this._actionMatcher) || void 0 === or || or.dispose(), this._actionMatcher = void 0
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
      bS = class extends cS {
        constructor(rr, Wr) {
          super(rr, Wr)
        }
        _getActivatedKey() {
          return RW
        }
        _getActivatedSessionKey() {
          return gW
        }
        _getActivationTimestampsKey() {
          return XW
        }
        _writeActivationTimestamps(rr) {
          var Wr;
          null === (Wr = this._instance) || void 0 === Wr || null === (Wr = Wr.persistence) || void 0 === Wr || Wr.register({
            $surveys_activated_timestamps: rr
          })
        }
        _clearActivationTimestampsStore() {
          var rr;
          null === (rr = this._instance) || void 0 === rr || null === (rr = rr.persistence) || void 0 === rr || rr.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(rr) {
          var Wr;
          let or;
          this._getItems((Wr => {
            or = Wr.find((Wr => Wr.id === rr))
          }));
          const mr = null == or || null === (Wr = or.appearance) || void 0 === Wr ? void 0 : Wr.surveyPopupDelaySeconds;
          return Oo(mr) && mr > 0
        }
        _getShownEventName() {
          return Cg
        }
        _getItems(rr) {
          var Wr;
          null === (Wr = this._instance) || void 0 === Wr || Wr.getSurveys(rr)
        }
        _cancelPendingItem(rr) {
          var Wr;
          null === (Wr = this._instance) || void 0 === Wr || Wr.cancelPendingSurvey(rr)
        }
        _getLogger() {
          return Nn
        }
        _setActivatedItems(rr) {
          var Wr;
          null === (Wr = this._instance) || void 0 === Wr || null === (Wr = Wr.persistence) || void 0 === Wr || Wr.register({
            $surveys_activated: rr
          })
        }
        _setActivatedSession(rr) {
          var Wr;
          null === (Wr = this._instance) || void 0 === Wr || null === (Wr = Wr.persistence) || void 0 === Wr || Wr.register({
            $surveys_activated_session: rr
          })
        }
        _clearActivatedSession() {
          var rr;
          null === (rr = this._instance) || void 0 === rr || null === (rr = rr.persistence) || void 0 === rr || rr.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(rr, Wr, or) {
          var mr;
          if (rr === fg && !1 === (null == or || null === (mr = or.properties) || void 0 === mr ? void 0 : mr.$survey_completed)) return "ignore";
          let xr;
          return this._getItems((rr => {
            xr = rr.find((rr => rr.id === Wr))
          })), !xr || function(rr) {
            var Wr;
            return xn(rr) && !!(null === (Wr = rr.conditions) || void 0 === Wr || null === (Wr = Wr.events) || void 0 === Wr ? void 0 : Wr.repeatedActivation) || "always" === rr.schedule
          }(xr) ? rr === Cg ? "consume" : "ignore" : rr === Cg ? "persist" : rr === Ag || rr === fg ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      GS = class {
        constructor(rr) {
          this._instance = rr
        }
        initialize() {}
        get(rr) {
          if ("string" == typeof rr) return this._instance.get_property(rr);
          const Wr = {};
          for (const or of rr) {
            const rr = this._instance.get_property(or);
            ao(rr) || (Wr[or] = rr)
          }
          return Wr
        }
        set(rr, Wr) {
          this._instance.register("string" == typeof rr ? {
            [rr]: Wr
          } : rr)
        }
        remove(rr) {
          "string" != typeof rr ? rr.forEach((rr => this._instance.unregister(rr))) : this._instance.unregister(rr)
        }
      },
      tS = class {
        constructor(rr) {
          this._instance = rr
        }
        get() {
          const rr = this._instance.config;
          return {
            disableSurveys: rr.disable_surveys,
            cookielessMode: !!rr.cookieless_mode,
            advancedEnableSurveys: rr.advanced_enable_surveys,
            requestTimeoutMs: rr.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const rr = null == Ro ? void 0 : Ro.__PosthogExtensions__;
          if (!rr) return;
          const {
            generateSurveys: Wr,
            loadExternalDependency: or
          } = rr;
          return {
            generateSurveys: Wr ? rr => Wr(this._instance, rr) : void 0,
            loadExternalDependency: or ? rr => or(this._instance, "surveys", rr) : void 0
          }
        }
        createEventReceiver(rr) {
          return new bS(this._instance, rr)
        }
        onMatchingConditionsChanged(rr) {
          const Wr = this._instance._addCaptureHook((Wr => {
              "$pageview" !== Wr && Wr !== Cg && Wr !== Ag && Wr !== fg || rr()
            })),
            or = () => rr();
          iZ(yW, "PHSurveyShown", or);
          let mr = !1;
          const xr = this._instance.onFeatureFlags((() => {
            mr && rr()
          }));
          return mr = !0, () => {
            mr = !1, Wr(), xr(), null == yW || yW.removeEventListener("PHSurveyShown", or)
          }
        }
      };
    const eS = (null == yW ? void 0 : yW.location) ? uR(yW.location.hash, "__posthog") || uR(location.hash, "state") : null,
      IS = "_postHogToolbarParams",
      vS = vZ("[Toolbar]"),
      MS = vZ("[FeatureFlags]"),
      JS = vZ("[FeatureFlags]", {
        debugEnabled: !0
      }),
      qS = "\" failed. Feature flags didn't load in time.",
      HS = [502, 504],
      uS = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      TS = "connection_error",
      YS = rr => {
        const Wr = {};
        for (let or = 0; rr.length > or; or++) Wr[rr[or]] = !0;
        return Wr
      },
      sS = rr => {
        const Wr = {};
        for (const [or, mr] of HZ(rr || {})) mr && (Wr[or] = mr);
        return Wr
      };
    var yS = class {
      constructor(rr) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = MS, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const rr = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, rr && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var rr, Wr;
          const or = this._refreshIntervalMs,
            mr = null !== (rr = this._dueRefreshIntervalMs) && void 0 !== rr ? rr : or;
          ao(or) || ao(mr) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (Wr = this._lastRefreshAt) && void 0 !== Wr ? Wr : 0) < mr || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? or : Math.min(2 * mr, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var rr;
          "visible" === (null === (rr = this._document) || void 0 === rr ? void 0 : rr.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = rr
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(rr) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (rr) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = rr, this._logger = rr.logger.createLogger("[FeatureFlags]"), AS(rr.kv.initialize(), (() => {
          this._initializingClient === rr && (this._initializingClient = void 0, this._client = rr, this._finishSetup(rr))
        }))
      }
      _finishSetup(rr) {
        var Wr;
        if (this._client === rr) return this._window && iZ(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = rr.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (Wr = this._crossTabPersistence) || void 0 === Wr ? void 0 : Wr.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var rr;
        const Wr = this._config.refreshIntervalMs,
          or = !this._config.remoteRequestsDisabled && this._document && !ao(Wr) && Wr > 0 ? Wr : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = or), or !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), ao(or) || (this._refreshIntervalMs = or, this._dueRefreshIntervalMs = or, this._scheduleNextRefresh(), (null === (rr = this._document) || void 0 === rr ? void 0 : rr.addEventListener) && (iZ(this._document, Lr, this._onVisibilityChange), MZ(uS, (rr => {
          iZ(this._document, rr, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        ao(this._refreshIntervalMs) || (ao(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var rr, Wr;
        ao(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (rr = this._document) || void 0 === rr || null === (Wr = rr.removeEventListener) || void 0 === Wr || Wr.call(rr, "visibilitychange", this._onVisibilityChange), MZ(uS, (rr => {
          var Wr, or;
          null === (Wr = this._document) || void 0 === Wr || null === (or = Wr.removeEventListener) || void 0 === or || or.call(Wr, rr, this._onUserInteraction, {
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
        var rr, Wr, or;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "uW"), this._settleReloads(this._activeReloads, "uW"), this._client && (this._clearDebouncer(), null === (rr = this._dynamicProperties) || void 0 === rr || rr.dispose(), this._dynamicProperties = void 0, null === (Wr = this._crossTabPersistenceUnsubscribe) || void 0 === Wr || Wr.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (or = this._window) || void 0 === or || or.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(rr) {
        var Wr;
        return this._bootstrapState && rr in this._bootstrapState ? this._bootstrapState[rr] : null === (Wr = this._client) || void 0 === Wr ? void 0 : Wr.kv.get(rr)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var rr;
        return !ao(null === (rr = this._client) || void 0 === rr ? void 0 : rr.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(rr) {
        this._persist((() => {
          var Wr;
          return null === (Wr = this._client) || void 0 === Wr ? void 0 : Wr.kv.set(rr)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(rr, Wr, or) {
        if (!this._crossTabPersistence || !rr.$enabled_feature_flags) return;
        const mr = this._prop("$enabled_feature_flags") || {},
          xr = rr.$enabled_feature_flags || {},
          Vr = Wr.flags || Wr.featureFlags,
          Zr = Wr.flags ? Object.entries(Wr.flags).filter((rr => {
            let [, Wr] = rr;
            return !(null == Wr ? void 0 : Wr.failed)
          })).map((rr => {
            let [Wr] = rr;
            return Wr
          })) : [],
          gr = !!Wr.errorsWhileComputingFlags && !!Wr.flags,
          Br = gr ? Zr : or && !Ko(Vr) ? Object.keys(Vr || {}) : Array.from(new Set([...Object.keys(mr), ...Object.keys(xr)])),
          Nr = this._prop("$feature_flag_payloads") || {},
          Ur = rr.$feature_flag_payloads || {},
          zr = gr || or ? Br : Array.from(new Set([...Object.keys(Nr), ...Object.keys(Ur)])),
          pr = !gr && !or,
          Kr = !!pr || Br,
          Lr = !!pr || zr,
          lr = {
            [dr]: Kr,
            [Er]: Kr,
            [Dr]: Lr
          };
        rr.$feature_flag_details && (lr[Rr] = Kr);
        for (const dr of [nr, Xr, Sr]) ao(rr[dr]) || (lr[dr] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(lr)
      }
      _remove(rr) {
        this._persist((() => {
          var Wr;
          return null === (Wr = this._client) || void 0 === Wr ? void 0 : Wr.kv.remove(rr)
        }))
      }
      _persist(rr) {
        try {
          rr()
        } catch (rr) {
          this._logger.error("Failed to update feature flag persistence", rr)
        }
      }
      _rebuildEventProperties() {
        const rr = {};
        for (const mr of [dr, Dr, nr, pr]) {
          const Wr = this._prop(mr);
          ao(Wr) || (rr[mr] = Wr)
        }
        this._baseEventProperties = rr;
        const Wr = Lx({}, rr),
          or = this._prop(Er);
        if (or)
          for (const [mr, xr] of Object.entries(or)) Wr[`$feature/${mr}`] = xr;
        this._eventPropertiesWithFlagValues = Wr
      }
      _isCacheStale() {
        const rr = this._config.cacheTtlMs;
        if (!rr || 0 >= rr) return !1;
        const Wr = this._prop(Xr);
        return "number" != typeof Wr || Date.now() - Wr > rr
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const rr = this._config.evaluationContexts;
        return (null == rr ? void 0 : rr.length) ? rr.filter((rr => {
          const Wr = rr && "string" == typeof rr && rr.trim().length > 0;
          return Wr || this._logger.error("Invalid evaluation context found:", rr, "Expected non-empty string"), Wr
        })) : []
      }
      _getValidFlagKeys() {
        const rr = this._config.flagKeys;
        if (!ao(rr)) return rr.filter((rr => {
          const Wr = rr && "string" == typeof rr && rr.trim().length > 0;
          return Wr || this._logger.error("Invalid flag key found:", rr, "Expected non-empty string"), Wr
        }))
      }
      initialize() {
        var rr, Wr;
        const or = this._config,
          mr = null !== (rr = null === (Wr = or.bootstrap) || void 0 === Wr ? void 0 : Wr.featureFlags) && void 0 !== rr ? rr : {};
        if (Object.keys(mr).length) {
          var xr, Vr;
          const rr = null !== (xr = null === (Vr = or.bootstrap) || void 0 === Vr ? void 0 : Vr.featureFlagPayloads) && void 0 !== xr ? xr : {},
            Wr = Object.keys(mr).filter((rr => !ao(mr[rr]))).reduce(((rr, Wr) => (rr[Wr] = mr[Wr], rr)), {}),
            Zr = Object.keys(rr).filter((rr => Wr[rr])).reduce(((Wr, or) => (Wr[or] = rr[or], Wr)), {});
          return this._receivedFeatureFlags({
            featureFlags: Wr,
            featureFlagPayloads: Zr
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(rr, Wr, or) {
        var mr, xr;
        const Vr = (null == or ? void 0 : or.merge) && null !== (mr = this._prop("$enabled_feature_flags")) && void 0 !== mr ? mr : {},
          Zr = (null == or ? void 0 : or.merge) && null !== (xr = this._prop("$feature_flag_payloads")) && void 0 !== xr ? xr : {},
          dr = Lx(Lx({}, Vr), rr),
          Rr = Lx(Lx({}, Zr), Wr),
          gr = {};
        for (const [Xr, nr] of Object.entries(dr)) gr[Xr] = {
          key: Xr,
          enabled: UV(nr),
          variant: zV(nr),
          reason: void 0,
          metadata: ao(null == Rr ? void 0 : Rr[Xr]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: Rr[Xr]
          }
        };
        this._receivedFeatureFlags({
          flags: gr
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const rr = this._prop(Rr),
          Wr = this._prop(pr),
          or = this._prop(Kr);
        if (!or && !Wr) return rr || {};
        const mr = qZ({}, rr || {}),
          xr = [...new Set([...Object.keys(or || {}), ...Object.keys(Wr || {})])];
        for (const dr of xr) {
          var Vr, Zr;
          const rr = mr[dr],
            xr = null == Wr ? void 0 : Wr[dr],
            Rr = ao(xr) ? null !== (Vr = null == rr ? void 0 : rr.enabled) && void 0 !== Vr && Vr : !!xr,
            gr = ao(xr) ? null == rr ? void 0 : rr.variant : "string" == typeof xr ? xr : void 0,
            Xr = null == or ? void 0 : or[dr],
            nr = Lx(Lx({}, rr), {}, {
              enabled: Rr,
              variant: Rr ? null != gr ? gr : null == rr ? void 0 : rr.variant : void 0
            });
          Rr !== (null == rr ? void 0 : rr.enabled) && (nr.original_enabled = null == rr ? void 0 : rr.enabled), gr !== (null == rr ? void 0 : rr.variant) && (nr.original_variant = null == rr ? void 0 : rr.variant), Xr && (nr.metadata = Lx(Lx({}, null == rr ? void 0 : rr.metadata), {}, {
            payload: Xr,
            original_payload: null == rr || null === (Zr = rr.metadata) || void 0 === Zr ? void 0 : Zr.payload
          })), mr[dr] = nr
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: rr,
          overriddenPayloads: or,
          finalDetails: mr
        }), this._override_warning = !0), mr
      }
      getAllFeatureFlags() {
        const rr = this.getFlagVariants(),
          Wr = this.getFlagPayloads();
        return Object.keys(rr).map((or => {
          const mr = rr[or];
          return {
            key: or,
            enabled: UV(mr),
            variant: zV(mr),
            payload: NV(Wr[or])
          }
        }))
      }
      getFlagVariants() {
        const rr = this._prop(Er),
          Wr = this._prop(pr);
        if (!Wr) return rr || {};
        const or = qZ({}, rr || {}),
          mr = Object.keys(Wr);
        for (let xr = 0; mr.length > xr; xr++) or[mr[xr]] = Wr[mr[xr]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: rr,
          overriddenFlags: Wr,
          finalFlags: or
        }), this._override_warning = !0), or
      }
      getFlagPayloads() {
        const rr = this._prop(Dr),
          Wr = this._prop(Kr);
        if (!Wr) return rr || {};
        const or = qZ({}, rr || {}),
          mr = Object.keys(Wr);
        for (let xr = 0; mr.length > xr; xr++) or[mr[xr]] = Wr[mr[xr]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: rr,
          overriddenPayloads: Wr,
          finalPayloads: or
        }), this._override_warning = !0), or
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((rr => {
          try {
            rr()
          } catch (rr) {
            this._logger.error("Error while running feature flags reloading callback", rr)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((rr => {
          this._pendingReloads.add(rr), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(rr, Wr) {
        rr.forEach((rr => rr({
          status: Wr
        }))), rr.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(rr) {
        return this._reloadingHandlers.push(rr), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((Wr => Wr !== rr))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(rr) {
        this.$anon_distinct_id = rr
      }
      setReloadingPaused(rr) {
        this._reloadingDisabled = rr
      }
      resetFlagCallReported() {
        this._remove(Ur)
      }
      _callFlagsEndpoint(rr) {
        var Wr;
        this._clearDebouncer();
        const or = this._client;
        if (!or || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const mr = {
          token: or.projectToken,
          distinct_id: or.distinctId,
          groups: or.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: Lx(Lx(Lx({}, or.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: or.library.name,
            $lib_version: or.library.version
          }),
          group_properties: this._prop(Br),
          timezone: tR()
        };
        ao(or.deviceId) || (mr.$device_id = or.deviceId), ((null == rr ? void 0 : rr.disableFlags) || this._config.featureFlagsDisabled) && (mr.disable_flags = !0);
        const xr = this._getValidEvaluationEnvironments();
        xr.length && (mr.evaluation_contexts = xr);
        const Vr = this._getValidFlagKeys();
        ao(Vr) || (mr.flag_keys = Vr);
        const Zr = this._config.onlyEvaluateSurveyFeatureFlags,
          dr = "/flags/?v=2" + (Zr ? "&only_evaluate_survey_feature_flags=true" : ""),
          Rr = this._requestGeneration,
          Xr = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = Xr, this._requestInFlight = !0;
        const nr = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          Sr = rr => {
            var Wr, or;
            const xr = null !== (Wr = rr.json) && void 0 !== Wr ? Wr : {},
              Vr = 200 !== rr.statusCode;
            if (this._requestInFlight = !1, Rr !== this._requestGeneration) return void nr();
            if (this._trackStatusZeroReachability(rr.statusCode), Vr || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), mr.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(Xr, "skipped");
            this._flagsLoadedFromRemote = !Vr;
            const dr = [];
            rr.error ? dr.push(rr.error instanceof Error && "AbortError" === rr.error.name ? "timeout" : rr.error instanceof Error ? TS : "unknown_error") : 200 !== rr.statusCode && dr.push(`api_error_${rr.statusCode}`), xr.errorsWhileComputingFlags && dr.push("errors_while_computing_flags");
            const Sr = !!(null === (or = xr.quotaLimited) || void 0 === or ? void 0 : or.includes("feature_flags"));
            Sr && dr.push("quota_limited"), this._set({
              [gr]: dr
            }), Sr ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : mr.disable_flags || this._receivedFeatureFlags(xr, Vr, {
              partialResponse: Zr
            }), this._settleReloads(Xr, mr.disable_flags ? "skipped" : dr.length || !xr.flags && !xr.featureFlags ? "error" : "loaded"), nr()
          },
          Er = rr => {
            this._requestInFlight = !1, Rr === this._requestGeneration ? (this._set({
              [gr]: [TS]
            }), this._logger.error("Feature flag request failed", rr), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(Xr, "error"), nr()) : nr()
          };
        let Nr = null !== (Wr = this._config.requestMaxRetries) && void 0 !== Wr ? Wr : 1;
        const Ur = () => Nr > 0 && Rr === this._requestGeneration,
          zr = () => {
            if (Rr !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(Xr, "skipped"), void nr();
            try {
              or.sendRequest(dr, {
                target: "flags",
                method: "POST",
                body: mr,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((rr => {
                if ((rr => HS.includes(rr.statusCode) || (rr => 0 === rr.statusCode && rr.error instanceof Error && "AbortError" === rr.error.name)(rr))(rr) && Ur()) return Nr--, void setTimeout(zr, 500);
                Sr(rr)
              })).catch(Er)
            } catch (rr) {
              Er(rr)
            }
          };
        zr()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return IR(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(rr) {
        this._consecutiveStatusZeroFailures = vR(rr, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var or;
        if (Wr.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + rr + qS);
        if (this._checkAndTriggerStaleRefresh()) return;
        const mr = this.getFeatureFlagResult(rr, Wr);
        return null !== (or = null == mr ? void 0 : mr.variant) && void 0 !== or ? or : null == mr ? void 0 : mr.enabled
      }
      getFeatureFlagDetails(rr) {
        return this.getFlagsWithDetails()[rr]
      }
      getFeatureFlagPayload(rr) {
        const Wr = this.getFeatureFlagResult(rr, {
          send_event: !1
        });
        return null == Wr ? void 0 : Wr.payload
      }
      getFeatureFlagResult(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Wr.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + rr + qS);
        if (this._checkAndTriggerStaleRefresh()) return;
        const or = this.getFlagVariants(),
          mr = rr in or,
          xr = or[rr],
          Vr = this.getFlagPayloads()[rr],
          Zr = String(xr),
          dr = this._prop("$feature_flag_request_id") || void 0,
          Rr = this._prop("$feature_flag_evaluated_at") || void 0;
        let gr, Xr = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var nr;
          const rr = null === (nr = this._client) || void 0 === nr || null === (nr = nr.session) || void 0 === nr ? void 0 : nr.sessionId,
            Wr = this._prop(zr);
          rr && rr !== Wr && (Xr = {}, gr = rr)
        }
        if (!Wr.send_event && "send_event" in Wr) gr && this._set({
          [Ur]: Xr,
          [zr]: gr
        });
        else if (rr in Xr && Xr[rr].includes(Zr)) gr && this._set({
          [Ur]: Xr,
          [zr]: gr
        });
        else {
          var Sr, Er, Br, Nr, Dr, pr, Kr, Lr, lr, Qr, Fr, ar, Cr;
          Ko(Xr[rr]) ? Xr[rr].push(Zr) : Xr[rr] = [Zr], this._set(Lx({
            [Ur]: Xr
          }, gr ? {
            [zr]: gr
          } : {}));
          const Wr = this.getFeatureFlagDetails(rr),
            or = [...null !== (Sr = this._prop("$feature_flag_errors")) && void 0 !== Sr ? Sr : []];
          ao(xr) && or.push("flag_missing");
          const mr = {
            $feature_flag: rr,
            $feature_flag_response: xr,
            $feature_flag_payload: null != Vr ? Vr : null,
            $feature_flag_request_id: dr,
            $feature_flag_evaluated_at: Rr,
            $feature_flag_bootstrapped_response: null !== (Er = null === (Br = this._config.bootstrap) || void 0 === Br || null === (Br = Br.featureFlags) || void 0 === Br ? void 0 : Br[rr]) && void 0 !== Er ? Er : null,
            $feature_flag_bootstrapped_payload: null !== (Nr = null === (Dr = this._config.bootstrap) || void 0 === Dr || null === (Dr = Dr.featureFlagPayloads) || void 0 === Dr ? void 0 : Dr[rr]) && void 0 !== Nr ? Nr : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          ao(null == Wr || null === (pr = Wr.metadata) || void 0 === pr ? void 0 : pr.has_experiment) || (mr.$feature_flag_has_experiment = Wr.metadata.has_experiment), ao(null == Wr || null === (Kr = Wr.metadata) || void 0 === Kr ? void 0 : Kr.version) || (mr.$feature_flag_version = Wr.metadata.version);
          const nr = null !== (Lr = null == Wr || null === (lr = Wr.reason) || void 0 === lr ? void 0 : lr.description) && void 0 !== Lr ? Lr : null == Wr || null === (Qr = Wr.reason) || void 0 === Qr ? void 0 : Qr.code;
          nr && (mr.$feature_flag_reason = nr), (null == Wr || null === (Fr = Wr.metadata) || void 0 === Fr ? void 0 : Fr.id) && (mr.$feature_flag_id = Wr.metadata.id), ao(null == Wr ? void 0 : Wr.original_variant) && ao(null == Wr ? void 0 : Wr.original_enabled) || (mr.$feature_flag_original_response = ao(Wr.original_variant) ? Wr.original_enabled : Wr.original_variant), (null == Wr || null === (ar = Wr.metadata) || void 0 === ar ? void 0 : ar.original_payload) && (mr.$feature_flag_original_payload = null == Wr || null === (Cr = Wr.metadata) || void 0 === Cr ? void 0 : Cr.original_payload), or.length && (mr.$feature_flag_error = or.join(",")), this._captureFeatureFlagCalled(mr)
        }
        return mr ? {
          key: rr,
          enabled: !!xr,
          variant: "string" == typeof xr ? xr : void 0,
          payload: NV(Vr)
        } : void 0
      }
      _captureFeatureFlagCalled(rr) {
        try {
          var Wr;
          null === (Wr = this._client) || void 0 === Wr || Wr.capture("$feature_flag_called", rr)
        } catch (rr) {
          this._logger.error("Failed to capture feature flag call", rr)
        }
      }
      getRemoteConfigPayload(rr, Wr) {
        this._getRemoteConfigPayload(rr, Wr)
      }
      _getRemoteConfigPayload(rr, Wr) {
        var or = this;
        return uo((function*() {
          const mr = or._client;
          if (!mr) return;
          const xr = {
              distinct_id: mr.distinctId,
              token: mr.projectToken,
              person_properties: {
                $lib: mr.library.name,
                $lib_version: mr.library.version
              }
            },
            Vr = or._getValidEvaluationEnvironments();
          Vr.length && (xr.evaluation_contexts = Vr);
          const Zr = or._getValidFlagKeys();
          let dr;
          ao(Zr) || (xr.flag_keys = Zr);
          try {
            var Rr;
            const Wr = null === (Rr = (yield mr.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: xr,
              compression: or._config.compression,
              sentAt: "body",
              timeoutMs: or._config.requestTimeoutMs
            })).json) || void 0 === Rr ? void 0 : Rr.featureFlagPayloads;
            dr = (null == Wr ? void 0 : Wr[rr]) || void 0
          } catch (rr) {
            return void or._logger.error("Remote config feature flag request failed", rr)
          }
          try {
            Wr(dr)
          } catch (rr) {
            or._logger.error("Remote config feature flag callback failed", rr)
          }
        }))()
      }
      isFeatureEnabled(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Wr.fresh && !this._flagsLoadedFromRemote) return Wr.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + rr + qS), Wr.defaultValue;
        const or = this.getFeatureFlag(rr, Wr);
        return ao(or) ? Wr.defaultValue : !!or
      }
      addFeatureFlagsHandler(rr) {
        this.featureFlagEventHandlers.push(rr)
      }
      removeFeatureFlagsHandler(rr) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((Wr => Wr !== rr))
      }
      receivedFeatureFlags(rr, Wr, or) {
        this._receivedFeatureFlags(rr, Wr, or)
      }
      _receivedFeatureFlags(rr, Wr, or) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const mr = function(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            xr = arguments.length > 4 ? arguments[4] : void 0,
            Vr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : MS;
          const Zr = ((rr, Wr) => {
              const or = rr.flags;
              if (or) {
                const Wr = Object.fromEntries(Object.keys(or).map((rr => {
                    var Wr;
                    return [rr, null !== (Wr = or[rr].variant) && void 0 !== Wr ? Wr : or[rr].enabled]
                  }))),
                  mr = Object.fromEntries(Object.keys(or).filter((rr => or[rr].enabled)).filter((rr => {
                    var Wr;
                    return !ao(null === (Wr = or[rr].metadata) || void 0 === Wr ? void 0 : Wr.payload)
                  })).map((rr => {
                    var Wr;
                    return [rr, null === (Wr = or[rr].metadata) || void 0 === Wr ? void 0 : Wr.payload]
                  })));
                return Lx(Lx({}, rr), {}, {
                  featureFlags: Wr,
                  featureFlagPayloads: mr
                })
              }
              return rr.featureFlags && Wr.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), rr
            })(rr, Vr),
            gr = Zr.flags,
            Br = Zr.featureFlags,
            Nr = Zr.featureFlagPayloads;
          if (!Br) return;
          const Ur = rr.requestId,
            zr = rr.evaluatedAt;
          if (Ko(Br)) {
            Vr.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const rr = {};
            if (Br)
              for (let Wr = 0; Br.length > Wr; Wr++) rr[Br[Wr]] = !0;
            return {
              [dr]: Br,
              [Er]: rr,
              [Sr]: !1
            }
          }
          let pr = Br,
            Kr = Nr,
            Lr = gr;
          if (null == xr ? void 0 : xr.partialResponse) {
            const rr = Object.keys(pr),
              xr = Kr || {};
            pr = Lx(Lx({}, Wr), pr), Kr = Lx(Lx({}, or), xr), rr.forEach((rr => {
              rr in xr || null == Kr || delete Kr[rr]
            })), Lr = Lx(Lx({}, mr), Lr)
          } else if (rr.errorsWhileComputingFlags)
            if (gr) {
              const rr = new Set(Object.keys(gr).filter((rr => {
                var Wr;
                return !(null === (Wr = gr[rr]) || void 0 === Wr ? void 0 : Wr.failed)
              })));
              pr = Lx(Lx({}, Wr), Object.fromEntries(Object.entries(pr).filter((Wr => {
                let [or] = Wr;
                return rr.has(or)
              }))));
              const xr = Object.fromEntries(Object.entries(Kr || {}).filter((Wr => {
                let [or] = Wr;
                return rr.has(or)
              })));
              Kr = Lx(Lx({}, or), xr), rr.forEach((rr => {
                rr in xr || null == Kr || delete Kr[rr]
              })), Lr = Lx(Lx({}, mr), Object.fromEntries(Object.entries(Lr || {}).filter((Wr => {
                let [or] = Wr;
                return rr.has(or)
              }))))
            } else pr = Lx(Lx({}, Wr), pr), Kr = Lx(Lx({}, or), Kr), Lr = Lx(Lx({}, mr), Lr);
          return Lx(Lx({
            [dr]: Object.keys(sS(pr)),
            [Er]: pr || {},
            [Dr]: Kr || {},
            [Rr]: Lr || {},
            [Sr]: !0 === rr.minimalFlagCalledEvents
          }, Ur ? {
            [nr]: Ur
          } : {}), zr ? {
            [Xr]: zr
          } : {})
        }(rr, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), or, this._logger);
        if (mr)
          if (!1 === (null == or ? void 0 : or.persist)) {
            const rr = !ao(this._client.kv.get(Er));
            this._bootstrapState = mr, rr || this._set(mr)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(mr, rr, !!(null == or ? void 0 : or.partialResponse)), this._set(mr);
        else Wr && this._fallBackToPersistedFlags();
        Wr || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(Wr)
      }
      override(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: rr,
          suppressWarning: Wr
        })
      }
      overrideFeatureFlags(rr) {
        this._overrideFeatureFlags(rr)
      }
      _overrideFeatureFlags(rr) {
        if (this._client) {
          if (!1 === rr) return this._remove([pr, Kr]), this._fireFeatureFlagsCallbacks(), void JS.info("All overrides cleared");
          if (Ko(rr)) return this._set({
            [pr]: YS(rr)
          }), this._fireFeatureFlagsCallbacks(), void JS.info("Flag overrides set", {
            flags: rr
          });
          if (rr && "object" == typeof rr && ("flags" in rr || "payloads" in rr)) {
            var Wr;
            const or = rr;
            this._override_warning = Boolean(null !== (Wr = or.suppressWarning) && void 0 !== Wr && Wr);
            const mr = {},
              xr = or.flags,
              Vr = or.payloads;
            return xr && (mr[pr] = Ko(xr) ? YS(xr) : xr), Vr && (mr[Kr] = Vr), Object.keys(mr).length && this._set(mr), !1 === xr && !1 === Vr ? this._remove([pr, Kr]) : !1 === xr ? this._remove(pr) : !1 === Vr && this._remove(Kr), this._fireFeatureFlagsCallbacks(), !1 === xr ? JS.info("Flag overrides cleared") : xr && JS.info("Flag overrides set", {
              flags: xr
            }), void(!1 === Vr ? JS.info("Payload overrides cleared") : Vr && JS.info("Payload overrides set", {
              payloads: Vr
            }))
          }
          if (rr && "object" == typeof rr) return this._set({
            [pr]: rr
          }), this._fireFeatureFlagsCallbacks(), void JS.info("Flag overrides set", {
            flags: rr
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: rr
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(rr) {
        if (this.addFeatureFlagsHandler(rr), this._hasLoadedFlags) {
          const {
            flags: Wr,
            flagVariants: or
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            rr(Wr, or)
          } catch (rr) {
            this._logger.error("Error while running feature flags callback", rr)
          }
        }
        return () => this.removeFeatureFlagsHandler(rr)
      }
      updateEarlyAccessFeatureEnrollment(rr, Wr, or) {
        var mr;
        const xr = (this._prop("$early_access_features") || []).find((Wr => Wr.flagKey === rr)),
          Vr = {
            [`$feature_enrollment/${rr}`]: Wr
          },
          Zr = {
            $feature_flag: rr,
            $feature_enrollment: Wr,
            $set: Vr
          };
        xr && (Zr.$early_access_feature_name = xr.name), or && (Zr.$feature_enrollment_stage = or);
        const Rr = Lx(Lx({}, this.getFlagVariants()), {}, {
          [rr]: Wr
        });
        null === (mr = this._crossTabPersistence) || void 0 === mr || mr.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [rr],
          $enabled_feature_flags: [rr],
          $stored_person_properties: Object.keys(Vr)
        }), this._set({
          [dr]: Object.keys(sS(Rr)),
          [Er]: Rr,
          [Nr]: Lx(Lx({}, this._prop("$stored_person_properties") || {}), Vr)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var gr;
          null === (gr = this._client) || void 0 === gr || gr.capture("$feature_enrollment_update", Zr)
        } catch (rr) {
          this._logger.error("Failed to capture early access feature enrollment", rr)
        }
      }
      getEarlyAccessFeatures(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          or = arguments.length > 2 ? arguments[2] : void 0;
        const mr = this._prop(Zr);
        !mr || Wr ? this._getEarlyAccessFeatures(rr, or) : rr(mr)
      }
      _getEarlyAccessFeatures(rr, Wr) {
        var or = this;
        return uo((function*() {
          const mr = or._client;
          if (!mr) return;
          const xr = Wr ? `&${Wr.map((rr=>`stage=${rr}`)).join("&")}` : "";
          let Vr;
          try {
            const rr = yield mr.sendRequest(`/api/early_access_features/?token=${mr.projectToken}${xr}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!rr.json) return;
            Vr = rr.json.earlyAccessFeatures, or._set({
              [Zr]: Vr
            })
          } catch (rr) {
            return void or._logger.error("Early access feature request failed", rr)
          }
          try {
            rr(Vr)
          } catch (rr) {
            or._logger.error("Early access feature callback failed", rr)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const rr = this.getFlags(),
          Wr = this.getFlagVariants();
        return {
          flags: rr.filter((rr => Wr[rr])),
          flagVariants: Object.keys(Wr).filter((rr => Wr[rr])).reduce(((rr, or) => (rr[or] = Wr[or], rr)), {})
        }
      }
      _fireFeatureFlagsCallbacks(rr) {
        this._rebuildEventProperties();
        const {
          flags: Wr,
          flagVariants: or
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((mr => {
          try {
            mr(Wr, or, {
              errorsLoading: rr
            })
          } catch (rr) {
            this._logger.error("Error while running feature flags callback", rr)
          }
        }))
      }
      setPersonPropertiesForFlags(rr) {
        let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(rr, Wr)
      }
      _setPersonPropertiesForFlags(rr) {
        let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const or = this._prop("$stored_person_properties") || {},
          mr = (null == rr ? void 0 : rr.$set) || ((null == rr ? void 0 : rr.$set_once) ? {} : rr),
          xr = null == rr ? void 0 : rr.$set_once,
          Vr = {};
        if (xr)
          for (const Zr in xr)({}).hasOwnProperty.call(xr, Zr) && (Zr in or || (Vr[Zr] = xr[Zr]));
        this._set({
          [Nr]: Lx(Lx(Lx({}, or), Vr), mr)
        }), Wr && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(rr) {
        let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const or = Lx({}, this._prop("$stored_person_properties") || {});
        rr.forEach((rr => {
          delete or[rr]
        })), this._set({
          [Nr]: or
        }), Wr && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(Nr), rr && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(rr) {
        let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const or = this._prop("$stored_group_properties") || {},
          mr = Lx({}, or);
        for (const xr of Object.keys(rr)) mr[xr] = Lx(Lx({}, or[xr]), rr[xr]);
        this._set({
          [Br]: mr
        }), Wr && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(rr) {
        if (rr) {
          const Wr = this._prop("$stored_group_properties") || {};
          this._set({
            [Br]: Lx(Lx({}, Wr), {}, {
              [rr]: {}
            })
          })
        } else this._remove(Br)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "uW"), this._settleReloads(this._activeReloads, "uW"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const iS = vZ("[FeatureFlags]");
    var PS = class {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(rr, Wr)
      }
      update(rr, Wr) {
        this._snapshot = ((rr, Wr) => {
          var or, mr, xr, Vr, Zr, dr, Rr, gr;
          return {
            bootstrap: {
              featureFlags: null !== (or = null === (mr = rr.bootstrap) || void 0 === mr ? void 0 : mr.featureFlags) && void 0 !== or ? or : void 0,
              featureFlagPayloads: null !== (xr = null === (Vr = rr.bootstrap) || void 0 === Vr ? void 0 : Vr.featureFlagPayloads) && void 0 !== xr ? xr : void 0
            },
            remoteRequestsDisabled: Wr,
            featureFlagsDisabled: !!rr.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!rr.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!rr.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: rr.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (Zr = rr.remote_config_refresh_interval_ms) && void 0 !== Zr ? Zr : 3e5,
            idleRefreshBackoff: ao(rr.remote_config_refresh_interval_ms),
            requestTimeoutMs: rr.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (dr = rr.feature_flag_request_max_retries) && void 0 !== dr ? dr : 1),
            compression: rr.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (Rr = null !== (gr = rr.evaluation_contexts) && void 0 !== gr ? gr : rr.evaluation_environments) && void 0 !== Rr ? Rr : [],
            flagKeys: Ko(rr.flag_keys) ? rr.flag_keys : void 0
          }
        })(rr, Wr), !rr.evaluation_environments || rr.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (iS.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), ao(rr.flag_keys) || Ko(rr.flag_keys) || iS.error("Invalid flag_keys found:", rr.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const jS = rr => eo(rr) && ("RangeError" === rr.name && 0 === rr.message.indexOf("Maximum call stack size exceeded") || "InternalError" === rr.name && "too much recursion" === rr.message),
      rE = vZ("[Error tracking]"),
      WE = "webkit-masked-url:",
      oE = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      mE = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", WE],
      xE = ["__firefox__", "__gCrWeb"],
      VE = "Refusing to render web experiment since the viewer is a likely bot",
      ZE = {
        icontains: (rr, Wr) => Wr.toLowerCase().indexOf(rr.toLowerCase()) > -1,
        not_icontains: (rr, Wr) => -1 === Wr.toLowerCase().indexOf(rr.toLowerCase()),
        regex: (rr, Wr) => Vn(Wr, rr),
        not_regex: (rr, Wr) => !Vn(Wr, rr),
        exact: (rr, Wr) => Wr === rr,
        is_not: (rr, Wr) => Wr !== rr
      },
      dE = vZ("[Conversations]"),
      RE = "Conversations not available yet.";

    function gE(rr, Wr) {
      var or, mr, xr, Vr, Zr, dr, Rr;
      const gr = null !== (or = null == rr ? void 0 : rr.flushIntervalMs) && void 0 !== or ? or : 3e3,
        Xr = null !== (mr = null == rr ? void 0 : rr.maxBufferSize) && void 0 !== mr ? mr : 100,
        nr = (null == Wr ? void 0 : Wr.consoleCapture) ? void 0 : null !== (xr = null == rr ? void 0 : rr.maxLogsPerInterval) && void 0 !== xr ? xr : 1e3,
        Sr = ao(nr) ? Math.max(Xr, 2048) : Math.max(Xr, nr),
        Er = Lx(Lx({}, function() {
          let rr = "",
            Wr = "";
          try {
            var or;
            const mr = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              xr = null == mr || null === (or = mr.navigator) || void 0 === or ? void 0 : or.userAgent;
            xr && ([rr, Wr] = jm(xr))
          } catch (rr) {}
          return function(rr, Wr) {
            const or = function(rr) {
              if (rr) return {}.hasOwnProperty.call(lZ, rr) ? lZ[rr] : rr
            }(rr);
            return Lx(Lx({}, or ? {
              "os.name": or
            } : {}), Wr ? {
              "os.version": Wr
            } : {})
          }(rr, Wr)
        }()), null == rr ? void 0 : rr.resourceAttributes);
      return {
        serviceName: null !== (Vr = null !== (Zr = null == Er ? void 0 : Er["service.name"]) && void 0 !== Zr ? Zr : null == rr ? void 0 : rr.serviceName) && void 0 !== Vr ? Vr : null == Wr ? void 0 : Wr.serviceNameDefault,
        serviceVersion: null !== (dr = null == Er ? void 0 : Er["service.version"]) && void 0 !== dr ? dr : null == rr ? void 0 : rr.serviceVersion,
        environment: null !== (Rr = null == Er ? void 0 : Er["deployment.environment"]) && void 0 !== Rr ? Rr : null == rr ? void 0 : rr.environment,
        resourceAttributes: Er,
        beforeSend: null == rr ? void 0 : rr.beforeSend,
        flushIntervalMs: gr,
        maxBufferSize: Xr,
        maxQueueSize: Sr,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: gr,
        maxLogsPerInterval: nr,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const XE = ["debug", "log", "warn", "error", "info"],
      nE = rr => {
        for (; null == rr ? void 0 : rr.__rrweb_original__;) rr = rr.__rrweb_original__;
        return rr
      },
      SE = "console",
      EE = "__posthogHandledLogsRequestError",
      BE = (rr, Wr) => {
        const or = rr instanceof Error ? rr : new Error(Wr);
        return or[EE] = !0, or
      },
      NE = rr => !!rr && "object" == typeof rr && !0 === rr[EE];
    var UE = class {
      get _coreLogger() {
        var rr = this;
        return Lx(Lx({}, this._logger), {}, {
          error: function() {
            for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
            or.some(NE) || rr._logger.error(...or)
          }
        })
      }
      constructor(rr, Wr) {
        var or;
        this._configSource = rr, this._getSdkContext = Wr, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = vZ("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var rr, Wr;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (rr = this._core) || void 0 === rr || rr.onReconnect(), null === (Wr = this._consoleCore) || void 0 === Wr || Wr.onReconnect())
        }, this._isLogsEnabled = !!(null === (or = rr.get()) || void 0 === or ? void 0 : or.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (mr) {
            this._window = void 0
          }
          this._window && (iZ(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(rr, Wr, or, mr) {
        this._listenForReconnect();
        const xr = gE(this._configSource.get(), or);
        return [new hZ(this._createHost(rr, Wr), xr, this._coreLogger, (() => this._getSdkContext()), (rr => rr()), void 0, mr), xr]
      }
      _getCore() {
        const rr = this._configSource.get();
        var Wr;
        return this._core && this._resolvedFrom === rr || (null === (Wr = this._core) || void 0 === Wr || Wr.reset(), this._resolvedFrom = rr, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (rr => {
          this._queue = rr
        }))), this._core
      }
      _getConsoleCore() {
        const rr = this._configSource.get();
        var Wr;
        return this._consoleCore && this._consoleResolvedFrom === rr || (null === (Wr = this._consoleCore) || void 0 === Wr || Wr.reset(), this._consoleResolvedFrom = rr, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (rr => {
          this._consoleQueue = rr
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, SE)), this._consoleCore
      }
      setup(rr) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = rr, this._logger = rr.logger.createLogger("[logs]"), AS(rr.kv.initialize(), (() => {
          this._disposed || this._finishSetup(rr)
        }))
      }
      _finishSetup(rr) {
        var Wr;
        this._listenForReconnect(), (null === (Wr = this._configSource.get()) || void 0 === Wr ? void 0 : Wr.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && rr.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let or = !1;
        const mr = rr.onRemoteConfig((rr => {
          var Wr;
          or = rr.ok && !0 === (null === (Wr = rr.config.logs) || void 0 === Wr ? void 0 : Wr.captureConsoleLogs), this.onRemoteConfig(rr)
        }));
        this._disposed ? mr.dispose() : (this._remoteConfigSubscription = mr, or || this.loadIfEnabled())
      }
      dispose() {
        var rr, Wr, or, mr, xr, Vr, Zr;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (rr = this._remoteConfigSubscription) || void 0 === rr || rr.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (Wr = this._window) || void 0 === Wr || Wr.removeEventListener("online", this._onReconnect), null === (or = this._consoleLogsDispose) || void 0 === or || or.call(this), this._consoleLogsDispose = void 0, null === (mr = this._core) || void 0 === mr || mr.clearQueue(), null === (xr = this._consoleCore) || void 0 === xr || xr.clearQueue(), null === (Vr = this._core) || void 0 === Vr || Vr.reset(), null === (Zr = this._consoleCore) || void 0 === Zr || Zr.reset())
      }
      onRemoteConfig(rr) {
        var Wr, or;
        if (this._disposed) return;
        const mr = rr.ok ? null === (Wr = rr.config.logs) || void 0 === Wr ? void 0 : Wr.captureConsoleLogs : void 0;
        wo(mr) ? this._stopRecorderStartedByPersistedHint() : (null === (or = this._client) || void 0 === or || or.kv.set(this._configSource.captureHintKey, !!mr), mr ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var rr, Wr, or, mr;
        this._stopConsoleRecorder(), null === (rr = this._core) || void 0 === rr || rr.clearQueue(), this._queue = [], null === (Wr = this._core) || void 0 === Wr || Wr.reset(), null === (or = this._consoleCore) || void 0 === or || or.clearQueue(), this._consoleQueue = [], null === (mr = this._consoleCore) || void 0 === mr || mr.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(rr) {
        !this._disposed && this._client && this._getCore().captureLog(rr)
      }
      captureConsoleLog(rr) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(rr)
      }
      captureBufferedConsoleLog(rr, Wr, or) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(rr, {
          context: Wr,
          occurredAtMs: or
        })
      }
      _onOptOut() {
        var rr;
        this._stopConsoleRecorder(), null === (rr = this._consoleCore) || void 0 === rr || rr.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var rr, Wr = this;
        if (this._isRecordingConsole || !(null === (rr = this._window) || void 0 === rr ? void 0 : rr.console)) return;
        const or = gE(this._configSource.get()).maxBufferSize;
        let mr = !0;
        this._consoleRecorderUnpatchers.push((() => {
          mr = !1
        }));
        for (const xr of XE) {
          let Vr;
          try {
            Vr = nE(this._window.console[xr])
          } catch (rr) {
            continue
          }
          Vr && this._consoleRecorderUnpatchers.push(gS(this._window.console, xr, (rr => {
            const Zr = function() {
              for (var Vr = arguments.length, Zr = new Array(Vr), dr = 0; dr < Vr; dr++) Zr[dr] = arguments[dr];
              try {
                mr && Wr._recordConsoleEntry(xr, Zr, or)
              } catch (xr) {}
              return rr.apply(Wr._window.console, Zr)
            };
            return Zr.__rrweb_original__ = Vr, Zr
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(rr, Wr, or) {
        var mr;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== Wr.length)
          if (null === (mr = this._client) || void 0 === mr ? void 0 : mr.canCapture) {
            if (or > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: rr,
                  args: Wr,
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
          for (const rr of this._consoleRecorderUnpatchers) rr();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const rr = this._consoleBuffer;
        return this._stopConsoleRecorder(), rr
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (rr, Wr) => this.captureLog({
            body: rr,
            level: "trace",
            attributes: Wr
          }),
          debug: (rr, Wr) => this.captureLog({
            body: rr,
            level: "debug",
            attributes: Wr
          }),
          info: (rr, Wr) => this.captureLog({
            body: rr,
            level: "info",
            attributes: Wr
          }),
          warn: (rr, Wr) => this.captureLog({
            body: rr,
            level: "warn",
            attributes: Wr
          }),
          error: (rr, Wr) => this.captureLog({
            body: rr,
            level: "error",
            attributes: Wr
          }),
          fatal: (rr, Wr) => this.captureLog({
            body: rr,
            level: "fatal",
            attributes: Wr
          })
        }), this._capture_logger
      }
      flushLogs(rr) {
        this._client && (rr ? this._flushViaTransport(rr) : (this._core && this._core.flush().catch((rr => this._logFlushError(rr))), this._consoleCore && this._consoleCore.flush().catch((rr => this._logFlushError(rr)))))
      }
      flush() {
        var rr = this;
        return uo((function*() {
          var Wr, or;
          const mr = null === (Wr = rr._core) || void 0 === Wr ? void 0 : Wr.flush().catch((Wr => rr._logFlushError(Wr))),
            xr = null === (or = rr._consoleCore) || void 0 === or ? void 0 : or.flush().catch((Wr => rr._logFlushError(Wr)));
          yield mr, yield xr
        }))()
      }
      _logFlushError(rr) {
        NE(rr) || this._logger.error("PostHog logs flush failed:", rr)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const rr = this._getConsoleLoader();
        if (rr) {
          this._isLoading = !0;
          try {
            rr(((rr, Wr) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (rr || !Wr) this._logger.error("Could not load logs script", rr), this._stopConsoleRecorder();
                else {
                  const rr = this._takeConsoleBuffer();
                  this._consoleLogsDispose = Wr.initialize(this._client), this._isLoaded = !0, rr.length > 0 && Wr.replay(this._client, rr)
                }
            }))
          } catch (rr) {
            throw this._isLoading = !1, rr
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(rr, Wr) {
        const or = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !or.canCapture
          },
          getPersistedProperty: Wr => Wr === go.LogsQueue ? rr() : void 0,
          setPersistedProperty(rr, or) {
            rr === go.LogsQueue && Wr(null != or ? or : [])
          },
          _sendLogsBatch: rr => this._sendLogsBatch(rr),
          getLibraryId: () => or.library.name,
          getLibraryVersion: () => or.library.version
        }
      }
      _sendLogsBatch(rr) {
        return new Promise((Wr => {
          if (IR(this._consecutiveStatusZeroFailures, 3)) return void Wr({
            kind: "fatal",
            error: BE(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let or = !1;
          const mr = rr => {
              or || (or = !0, clearTimeout(xr), Wr(rr))
            },
            xr = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), mr({
                kind: "retry-later",
                error: BE(void 0, "logs request timed out")
              })
            }), 9e4),
            Vr = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: rr,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((rr => {
            var Wr;
            const or = rr.statusCode;
            this._trackEndpointReachability(or, Vr), or >= 200 && 300 > or ? mr({
              kind: "ok"
            }) : 413 === or ? mr({
              kind: "too-large"
            }) : 0 !== or && 408 !== or && 429 !== or && 500 > or ? mr({
              kind: "fatal",
              error: new Error(`logs request failed with status ${or}`)
            }) : 0 === or ? (rr.error || this._logger.warn("Logs request failed before receiving an HTTP response"), mr({
              kind: "retry-later",
              error: BE(rr.error, "logs request failed before receiving an HTTP response")
            })) : mr({
              kind: "retry-later",
              error: null !== (Wr = rr.error) && void 0 !== Wr ? Wr : new Error(`logs request failed with status ${or}`)
            })
          }), (rr => {
            mr({
              kind: "retry-later",
              error: rr
            })
          }))
        }))
      }
      _trackEndpointReachability(rr, Wr) {
        (0 !== rr || Wr) && (this._consecutiveStatusZeroFailures = vR(rr, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(rr) {
        this._queue.length > 0 && this._drainQueueViaTransport(rr, this._queue, this._resolvedConfig, this._client.library.name, (rr => {
          this._queue = rr
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(rr, this._consoleQueue, this._consoleResolvedConfig, SE, (rr => {
          this._consoleQueue = rr
        }))
      }
      _drainQueueViaTransport(rr, Wr, or, mr, xr) {
        if (0 === Wr.length) return;
        const Vr = Wr.map((rr => rr.record));
        xr([]);
        const Zr = fZ(Vr, AZ(or, this._client.library.name, this._client.library.version), mr, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: Zr,
          compression: "best-available",
          transport: rr,
          timeoutMs: 6e4
        }).catch((rr => this._logFlushError(rr)))
      }
    };
    const zE = vZ("[NetworkMetrics]"),
      DE = () => {
        var rr;
        return (null == yW || null === (rr = yW.performance) || void 0 === rr ? void 0 : rr.now) ? yW.performance.now() : Date.now()
      },
      pE = {
        "http:": 80,
        "https:": 443
      },
      KE = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      LE = (rr, Wr) => {
        var or;
        const mr = String(Wr);
        return {
          method: String(rr).toUpperCase(),
          url: (null === (or = JR(mr)) || void 0 === or ? void 0 : or.href) || mr
        }
      },
      lE = function(rr, Wr, or, mr, xr, Vr) {
        let Zr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var dr, Rr;
          const gr = xr();
          if (!gr) return;
          const Xr = or || void 0,
            nr = DE() - mr,
            Sr = JR(Wr.url);
          if (Sr && "http:" !== Sr.protocol && "https:" !== Sr.protocol) return;
          const Er = {
              url: (null == Sr ? void 0 : Sr.href) || Wr.url,
              method: Wr.method
            },
            Br = Lo(gr.name) ? gr.name(Er) : Co(gr.name) ? gr.name : "http.client.request.duration";
          if (!Br) return;
          const Nr = Zr && !Xr ? void 0 : ((rr, Wr) => rr ? 400 > rr ? void 0 : String(rr) : (null == Wr ? void 0 : Wr.name) || "_OTHER")(Xr, Vr),
            Ur = Lx(Lx(Lx(Lx(Lx({}, (rr => {
              const Wr = KE.has(rr) ? rr : "_OTHER";
              return Lx({
                "http.request.method": Wr
              }, "_OTHER" === Wr && rr !== Wr ? {
                "http.request.method_original": rr
              } : {})
            })(Er.method)), Sr ? (rr => {
              return {
                "server.address": rr.hostname.startsWith("[") && rr.hostname.endsWith("]") ? rr.hostname.slice(1, -1) : rr.hostname,
                "server.port": Number(rr.port) || pE[rr.protocol],
                "url.scheme": rr.protocol.slice(0, -1),
                "url.template": (Wr = rr.pathname, Wr.split("/").map((rr => (rr => /^\d+$/.test(rr) || rr.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(rr))(rr) ? ":id" : rr)).join("/"))
              };
              var Wr
            })(Sr) : {}), Xr ? {
              "http.response.status_code": Xr
            } : {}), Nr ? {
              "error.type": Nr
            } : {}), null === (dr = gr.attributes) || void 0 === dr ? void 0 : dr.call(gr, Er, {
              status: Xr,
              durationMs: nr
            }));
          null === (Rr = rr.metrics) || void 0 === Rr || Rr.histogram(Br, nr, {
            unit: "ms",
            attributes: Ur
          })
        } catch (rr) {
          zE.error("Failed to record network metric", rr)
        }
      },
      QE = () => {},
      FE = (rr, Wr) => Lo(null == yW ? void 0 : yW.fetch) ? gS(yW, "fetch", (or => function() {
        for (var mr = arguments.length, xr = new Array(mr), Vr = 0; Vr < mr; Vr++) xr[Vr] = arguments[Vr];
        const Zr = DE(),
          dr = or.apply(this, xr);
        if (!Wr()) return dr;
        try {
          var Rr, gr, Xr;
          const [or, mr] = xr, Vr = LE(null !== (Rr = null !== (gr = null == mr ? void 0 : mr.method) && void 0 !== gr ? gr : null == or ? void 0 : or.method) && void 0 !== Rr ? Rr : "GET", null !== (Xr = null == or ? void 0 : or.url) && void 0 !== Xr ? Xr : or);
          return dr.then((or => (lE(rr, Vr, null == or ? void 0 : or.status, Zr, Wr, void 0, !0), or)), (or => {
            throw lE(rr, Vr, void 0, Zr, Wr, or), or
          }))
        } catch (rr) {
          return zE.error("Failed to observe fetch", rr), dr
        }
      })) : QE,
      aE = (rr, Wr) => {
        var or;
        const mr = null == yW || null === (or = yW.XMLHttpRequest) || void 0 === or ? void 0 : or.prototype;
        if (!mr) return QE;
        const xr = new WeakMap,
          Vr = gS(mr, "open", (rr => function() {
            for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
            try {
              (() => lX.has(this))() || xr.set(this, LE(or[0], or[1]))
            } catch (rr) {
              zE.error("Failed to observe XHR open", rr)
            }
            return rr.apply(this, or)
          })),
          Zr = gS(mr, "send", (or => function() {
            let mr;
            try {
              const or = xr.get(this);
              if (or && Wr()) {
                const xr = DE();
                mr = () => {
                  this.removeEventListener("loadend", mr), lE(rr, or, this.status, xr, Wr)
                }, iZ(this, "loadend", mr)
              }
            } catch (rr) {
              zE.error("Failed to observe XHR send", rr)
            }
            try {
              for (var Vr = arguments.length, Zr = new Array(Vr), dr = 0; dr < Vr; dr++) Zr[dr] = arguments[dr];
              return or.apply(this, Zr)
            } catch (rr) {
              throw mr && this.removeEventListener("loadend", mr), rr
            }
          }));
        return () => {
          Vr(), Zr()
        }
      },
      CE = new WeakMap,
      AE = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      fE = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function wE(rr) {
      if (rr) return !0 === rr ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== rr.intent,
        model: !1 !== rr.model
      }
    }

    function OE(rr, Wr) {
      return {}.hasOwnProperty.call(rr, Wr)
    }

    function kE(rr, Wr) {
      const or = Object.create(rr);
      return Wr && Object.defineProperty(or, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: Wr
      }), or
    }

    function hE(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!Co(rr)) return;
      const mr = rr.trim();
      return mr ? (or ? function(rr, Wr) {
        return function(rr) {
          return rr.length >= 10240 && (OV.test(rr) || function(rr) {
            const Wr = cV.exec(rr);
            if (!Wr) return !1;
            let or;
            try {
              or = decodeURIComponent(rr.slice(Wr[0].length))
            } catch (rr) {
              return !1
            }
            return bV.test(or.replace(/[\r\n]/g, ""))
          }(rr) || hV.test(rr) && kV.test(rr))
        }(rr) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(rr, Wr, or) {
          const mr = 4 * or.maxStringLength;
          if (rr.length > mr) {
            const xr = Wr(rr.slice(0, function(rr, Wr) {
              let or = Wr;
              for (; or > 0 && !IV.test(rr[or - 1]);) or--;
              return or
            }(rr, mr)));
            if (xr.length >= 2 * or.maxStringLength) return xr + or.truncationSuffix
          }
          return Wr(rr)
        }(rr, (rr => function(rr) {
          return XZ(rr, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(rr) {
          let Wr = rr.replace(TV, " ");
          return Wr = Wr.replace(YV, wV), Wr = Wr.replace(sV, wV), Wr = Wr.replace(yV, `$1${wV}`), Wr = Wr.replace(PV, EZ), Wr = Wr.replace(iV, wV), Wr = Wr.replace(rZ, `$1${wV}`), Wr = Wr.replace(WZ, `$1${wV}`), Wr
        }(nZ(rr)))), Wr)
      }(mr, fE) : mr).slice(0, Wr) : void 0
    }

    function cE(rr) {
      try {
        return Qo(rr) && !0 === rr.isError
      } catch (rr) {
        return !1
      }
    }
    const bE = {
        featureFlags: class extends yS {
          constructor(rr) {
            const Wr = new PS(rr.config, rr._shouldDisableFlags());
            super(Wr), this.name = Fn, this._instance = rr, this._mutableConfigSource = Wr
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(rr, Wr) {
            this._mutableConfigSource.update(rr, Wr), this._onConfigUpdated()
          }
        }
      },
      GE = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var rr;
            return !!(null === (rr = this._lazyLoadedSessionRecording) || void 0 === rr ? void 0 : rr.isStarted)
          }
          get status() {
            var rr, Wr;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (rr = null === (Wr = this._lazyLoadedSessionRecording) || void 0 === Wr ? void 0 : Wr.status) && void 0 !== rr ? rr : this._recordingStatus
          }
          constructor(rr) {
            if (this._instance = rr, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = US, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var rr, Wr;
                if (!(null == jW ? void 0 : jW.visibilityState) || "visible" === jW.visibilityState) return !0;
                const or = null == yW || null === (rr = yW.performance) || void 0 === rr || null === (Wr = rr.getEntriesByType) || void 0 === Wr ? void 0 : Wr.call(rr, "visibility-state");
                return !(null == or ? void 0 : or.length) || or.some((rr => "visible" === rr.name))
              })(), this._onVisibilityChange = () => {
                var rr, Wr;
                "visible" === (null == jW ? void 0 : jW.visibilityState) && (this._documentWasEverVisible = !0, null === (rr = this._lazyLoadedSessionRecording) || void 0 === rr || null === (Wr = rr.setDocumentWasEverVisible) || void 0 === Wr || Wr.call(rr, !0))
              }, !this._instance.sessionManager) throw DS.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == jW ? void 0 : jW.addEventListener) && iZ(jW, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: rr = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var Wr;
            this._sessionRecordingDisposed = !0, null == jW || null === (Wr = jW.removeEventListener) || void 0 === Wr || Wr.call(jW, "visibilitychange", this._onVisibilityChange), rr ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var rr;
            const Wr = !!(null === (rr = this._instance.get_property("$session_recording_remote_config")) || void 0 === rr ? void 0 : rr.enabled),
              or = !this._config.disable_session_recording,
              mr = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return yW && Wr && or && !mr
          }
          startIfEnabledOrStop(rr) {
            var Wr;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (Wr = this._lazyLoadedSessionRecording) || void 0 === Wr ? void 0 : Wr.isStarted)) return;
            const or = !ao(Object.assign) && !ao(Array.from);
            this._isRecordingEnabled && or ? (this._lazyLoadAndStart(rr), DS.info("starting")) : (this._recordingStatus = US, this.stopRecording())
          }
          _lazyLoadAndStart(rr) {
            var Wr, or;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = zS), (null == Ro || null === (Wr = Ro.__PosthogExtensions__) || void 0 === Wr || null === (Wr = Wr.rrweb) || void 0 === Wr ? void 0 : Wr.record) && (null === (or = Ro.__PosthogExtensions__) || void 0 === or ? void 0 : or.initSessionRecording)) this._onScriptLoaded(rr);
              else {
                var mr, xr;
                const Wr = this._instance.sessionManager;
                null === (mr = Ro.__PosthogExtensions__) || void 0 === mr || null === (xr = mr.loadExternalDependency) || void 0 === xr || xr.call(mr, this._instance, this._scriptName, (or => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === Wr) return or ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), DS.error("could not load recorder", or)) : void this._onScriptLoaded(rr);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var rr, Wr;
            null === (rr = this._persistFlagsOnSessionListener) || void 0 === rr || rr.call(this), this._persistFlagsOnSessionListener = void 0, null === (Wr = this._lazyLoadedSessionRecording) || void 0 === Wr || Wr.stop()
          }
          _discardRecording() {
            let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var Wr, or;
            null === (Wr = this._persistFlagsOnSessionListener) || void 0 === Wr || Wr.call(this), this._persistFlagsOnSessionListener = void 0, null === (or = this._lazyLoadedSessionRecording) || void 0 === or || or.discard({
              discardProducerEvents: rr
            })
          }
          _resetSampling() {
            var rr, Wr;
            null === (rr = this._persistence) || void 0 === rr || rr.unregister("$session_is_sampled"), null === (Wr = this._persistence) || void 0 === Wr || Wr.unregister("$replay_sample_rate")
          }
          _validateSampleRate(rr, Wr) {
            if (wo(rr)) return null;
            const or = Oo(rr) ? rr : parseFloat(rr);
            return "number" != typeof(mr = or) || !Number.isFinite(mr) || 0 > mr || mr > 1 ? (DS.warn(`${Wr} must be between 0 and 1. Ignoring invalid value:`, rr), null) : or;
            var mr
          }
          _persistRemoteConfig(rr) {
            if (this._persistence) {
              var Wr, or;
              const mr = this._persistence,
                xr = () => {
                  var Wr;
                  const or = !1 === rr.sessionRecording ? void 0 : rr.sessionRecording,
                    xr = this._validateSampleRate(null === (Wr = this._config.session_recording) || void 0 === Wr ? void 0 : Wr.sampleRate, "session_recording.sampleRate"),
                    Vr = this._validateSampleRate(null == or ? void 0 : or.sampleRate, "remote config sampleRate"),
                    Zr = null != xr ? xr : Vr;
                  wo(Zr) && this._resetSampling();
                  const dr = null == or ? void 0 : or.minimumDurationMilliseconds;
                  mr.register({
                    [Hr]: Lx(Lx({
                      cache_timestamp: Date.now(),
                      enabled: !!or
                    }, or), {}, {
                      networkPayloadCapture: Lx({
                        capturePerformance: rr.capturePerformance
                      }, null == or ? void 0 : or.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == or ? void 0 : or.recordCanvas,
                        fps: null == or ? void 0 : or.canvasFps,
                        quality: null == or ? void 0 : or.canvasQuality
                      },
                      sampleRate: Zr,
                      minimumDurationMilliseconds: ao(dr) ? null : dr,
                      endpoint: null == or ? void 0 : or.endpoint,
                      triggerMatchType: null == or ? void 0 : or.triggerMatchType,
                      masking: null == or ? void 0 : or.masking,
                      urlTriggers: null == or ? void 0 : or.urlTriggers,
                      version: null == or ? void 0 : or.version,
                      triggerGroups: null == or ? void 0 : or.triggerGroups
                    })
                  })
                };
              xr(), null === (Wr = this._persistFlagsOnSessionListener) || void 0 === Wr || Wr.call(this), this._persistFlagsOnSessionListener = null === (or = this._instance.sessionManager) || void 0 === or ? void 0 : or.onSessionId(xr)
            }
          }
          onRemoteConfig(rr) {
            const Wr = rr.ok ? rr.config : void 0;
            return Wr && "sessionRecording" in Wr ? !1 === Wr.sessionRecording ? (this._persistRemoteConfig(Wr), void this._discardRecording()) : (this._persistRemoteConfig(Wr), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [OW]: !0
            }), DS.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(rr) {
            let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var or;
            (null === (or = this._lazyLoadedSessionRecording) || void 0 === or ? void 0 : or.log) ? this._lazyLoadedSessionRecording.log(rr, Wr): DS.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var rr, Wr;
            const or = null === (rr = this._instance) || void 0 === rr || null === (rr = rr.persistence) || void 0 === rr ? void 0 : rr.get_property(Hr);
            return (null == or || null === (Wr = or.scriptConfig) || void 0 === Wr ? void 0 : Wr.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const rr = this._instance.get_property(Hr);
            if (!rr) return !1;
            let Wr;
            try {
              Wr = "object" == typeof rr ? rr : JSON.parse(rr)
            } catch (rr) {
              return DS.warn("persisted remote config for session recording is invalid and will be ignored", rr), !1
            }
            return !wo(Wr.cache_timestamp) && 36e5 >= Date.now() - Wr.cache_timestamp
          }
          _onScriptLoaded(rr) {
            var Wr, or, mr;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (Wr = Ro.__PosthogExtensions__) || void 0 === Wr ? void 0 : Wr.initSessionRecording)) return DS.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [wW]: !0
              });
              var xr;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (xr = Ro.__PosthogExtensions__) || void 0 === xr ? void 0 : xr.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", DS.info("persisted remote config is stale, requesting fresh config before starting"), void new Jg(this._instance).load()
              }
              this._recordingStatus = zS, null === (or = (mr = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === or || or.call(mr, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(rr)
            } else this._recordingStatus = US
          }
          onRRwebEmit(rr) {
            var Wr, or;
            null === (Wr = this._lazyLoadedSessionRecording) || void 0 === Wr || null === (or = Wr.onRRwebEmit) || void 0 === or || or.call(Wr, rr)
          }
          overrideLinkedFlag() {
            var rr, Wr;
            this._lazyLoadedSessionRecording || null === (Wr = this._persistence) || void 0 === Wr || Wr.register({
              $replay_override_linked_flag: !0
            }), null === (rr = this._lazyLoadedSessionRecording) || void 0 === rr || rr.overrideLinkedFlag()
          }
          overrideSampling() {
            var rr, Wr;
            this._lazyLoadedSessionRecording || null === (Wr = this._persistence) || void 0 === Wr || Wr.register({
              $replay_override_sampling: !0
            }), null === (rr = this._lazyLoadedSessionRecording) || void 0 === rr || rr.overrideSampling()
          }
          overrideTrigger(rr) {
            var Wr, or;
            this._lazyLoadedSessionRecording || null === (or = this._persistence) || void 0 === or || or.register({
              ["url" === rr ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (Wr = this._lazyLoadedSessionRecording) || void 0 === Wr || Wr.overrideTrigger(rr)
          }
          get sdkDebugProperties() {
            var rr;
            const Wr = {};
            for (const mr of pS) {
              var or;
              const rr = null === (or = this._instance.sessionPersistence) || void 0 === or ? void 0 : or.get_property(mr);
              ao(rr) || (Wr[mr] = rr)
            }
            return Lx(Lx({}, Wr), (null === (rr = this._lazyLoadedSessionRecording) || void 0 === rr ? void 0 : rr.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(rr, Wr) {
            var or;
            return !!(null === (or = this._lazyLoadedSessionRecording) || void 0 === or ? void 0 : or.tryAddCustomEvent(rr, Wr))
          }
          flushBeforeIdentityReset() {
            var rr, Wr;
            null === (rr = this._lazyLoadedSessionRecording) || void 0 === rr || null === (Wr = rr.flushBeforeIdentityReset) || void 0 === Wr || Wr.call(rr)
          }
        }
      },
      tE = {
        autocapture: class extends xS {
          constructor(rr) {
            super(new VS(rr)), this.instance = rr
          }
        },
        historyAutocapture: class {
          constructor(rr) {
            this._isFlushingPageview = !1, this._instance = rr, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const rr = this._getCaptureOptions();
            return !!(rr.path || rr.search || this._shouldCaptureHashChanges(rr))
          }
          startIfEnabled() {
            this.isEnabled && (IZ.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, IZ.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            yW && yW.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(rr) {
            var Wr;
            if (!yW || (null === (Wr = yW.history[rr]) || void 0 === Wr ? void 0 : Wr.__posthog_wrapped__)) return;
            const or = this;
            gS(yW.history, rr, (Wr => function(mr, xr, Vr) {
              var Zr;
              or._isUrlChanging(Vr) && or._flushPendingPageview(), Wr.call(this, mr, xr, Vr), or._capturePageview(rr, !or._isFlushingPageview && "popstate" !== (null == yW || null === (Zr = yW.event) || void 0 === Zr ? void 0 : Zr.type))
            }))
          }
          _getCurrentLocation() {
            const rr = null == yW ? void 0 : yW.location;
            if (null == rr ? void 0 : rr.pathname) return {
              pathname: rr.pathname,
              search: rr.search,
              hash: rr.hash
            }
          }
          _getCaptureOptions() {
            const rr = this._instance.config.capture_pageview;
            return "history_change" === rr ? {
              path: !0
            } : Qo(rr) ? rr : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(rr) {
            const Wr = this._getCaptureOptions(),
              or = this._lastLocation;
            return !(!or || !(Wr.path && rr.pathname !== or.pathname || Wr.search && rr.search !== or.search || this._shouldCaptureHashChanges(Wr) && rr.hash !== or.hash))
          }
          _capturePageview(rr) {
            let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              Wr || this._flushPendingPageview();
              const or = this._getCurrentLocation();
              if (!or) return;
              if (this._hasLocationChanged(or)) {
                const or = () => this._instance.capture(uW, {
                  navigation_type: rr
                });
                Wr ? (this._pendingPageview = or, Promise.resolve().then((() => this._flushPendingPageview()))) : or()
              }
              this._lastLocation = or
            } catch (Wr) {
              IZ.error(`Error capturing ${rr} pageview`, Wr)
            }
          }
          _isUrlChanging(rr) {
            var Wr, or;
            return !(wo(rr) || !yW) && (null === (Wr = JR(String(rr))) || void 0 === Wr ? void 0 : Wr.href) !== (null === (or = yW.location) || void 0 === or ? void 0 : or.href)
          }
          _flushPendingPageview() {
            const rr = this._pendingPageview;
            if (rr) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                rr()
              } catch (rr) {
                IZ.error("Error capturing deferred pageview", rr)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const rr = () => {
              this._capturePageview("popstate")
            };
            iZ(yW, "popstate", rr), this._popstateListener = () => {
              yW && yW.removeEventListener("popstate", rr)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const rr = () => {
              this._capturePageview("hashchange")
            };
            iZ(yW, "hashchange", rr), this._hashchangeListener = () => {
              yW && yW.removeEventListener("hashchange", rr)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(rr) {
            var Wr;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = rr, this._enabledServerSide = !!(null === (Wr = this.instance.persistence) || void 0 === Wr ? void 0 : Wr.props[br]), this.rageclicks = new jn(rr.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let rr = 5e3;
            return Qo(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (rr = this._config.capture_heatmaps.flush_interval_milliseconds), rr
          }
          get isEnabled() {
            return wo(this._config.capture_heatmaps) ? wo(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              KS.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var rr;
              clearInterval(null !== (rr = this._flushInterval) && void 0 !== rr ? rr : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(rr) {
            if (!rr.ok) return;
            const Wr = rr.config;
            if (!("heatmaps" in Wr)) return;
            const or = !!Wr.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [br]: or
            }), this._enabledServerSide = or, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const rr = this._buffer;
            return this._buffer = void 0, rr
          }
          _onDeadClick(rr) {
            LS(rr.originalEvent) && this._onClick(rr.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == jW ? void 0 : jW.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            yW && jW && (this._flushHandler = this._flush.bind(this), iZ(yW, HW, this._flushHandler), this._onClickHandler = rr => this._onClick(rr || (null == yW ? void 0 : yW.event)), iZ(jW, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = rr => this._onMouseMove(rr || (null == yW ? void 0 : yW.event)), iZ(jW, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new aR(this.instance, QR, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), iZ(jW, Lr, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var rr;
            yW && jW && (this._flushHandler && yW.removeEventListener(HW, this._flushHandler), this._onClickHandler && jW.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && jW.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && jW.removeEventListener(Lr, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (rr = this._deadClicksCapture) || void 0 === rr || rr.stop(), this._initialized = !1)
          }
          _getProperties(rr, Wr) {
            const or = this.instance.scrollManager.scrollY(),
              mr = this.instance.scrollManager.scrollX(),
              xr = this.instance.scrollManager.scrollElement(),
              Vr = function(rr, Wr, or) {
                let mr = rr;
                for (; mr && kd(mr) && !hd(mr, "body");) {
                  if (mr === or) return !1;
                  let dr;
                  try {
                    var xr, Vr, Zr;
                    dr = null === (xr = null !== (Vr = null === (Zr = mr.ownerDocument) || void 0 === Zr ? void 0 : Zr.defaultView) && void 0 !== Vr ? Vr : yW) || void 0 === xr ? void 0 : xr.getComputedStyle(mr).position
                  } catch (rr) {
                    return !1
                  }
                  if (Eo(Wr, dr)) return !0;
                  mr = ud(mr)
                }
                return !1
              }(Md(rr), ["fixed", "sticky"], xr);
            return {
              x: rr.clientX + (Vr ? 0 : mr),
              y: rr.clientY + (Vr ? 0 : or),
              target_fixed: Vr,
              type: Wr
            }
          }
          _onClick(rr) {
            let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var or;
            if (Od(rr.target) || !LS(rr)) return;
            const mr = this._getProperties(rr, Wr);
            (null === (or = this.rageclicks) || void 0 === or ? void 0 : or.isRageClick(rr.clientX, rr.clientY, (new Date).getTime())) && VR(Md(rr), this.instance.config.rageclick) && this._capture(Lx(Lx({}, mr), {}, {
              type: "rageclick"
            })), this._capture(mr)
          }
          _onMouseMove(rr) {
            !Od(rr.target) && LS(rr) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(rr, "mousemove"))
            }), 500))
          }
          _capture(rr) {
            if (!yW) return;
            const Wr = this._config.disable_capture_url_hashes ? Ex(yW.location.href) : yW.location.href,
              or = this._config.custom_personal_data_properties,
              mr = this._config.mask_personal_data_properties ? [...TR, ...or || []] : [],
              xr = HR(Wr, mr, sR);
            this._buffer = this._buffer || {}, this._buffer[xr] || (this._buffer[xr] = []), this._buffer[xr].push(rr)
          }
          _flush() {
            this._buffer && !Fo(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: aR,
        webVitalsAutocapture: class {
          constructor(rr) {
            var Wr;
            this._instance = rr, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", Lx({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((rr, Wr) => Lx(Lx({}, rr), {}, {
                [`$web_vitals_${Wr.name}_event`]: Lx({}, Wr),
                [`$web_vitals_${Wr.name}_value`]: Wr.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = rr => {
              var Wr;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, wo(null == rr ? void 0 : rr.name) || wo(null == rr ? void 0 : rr.value)) return void nS.error("Invalid metric received", rr);
              const or = "string" == typeof rr.navigationURL ? rr.navigationURL : void 0,
                mr = this._maskedURL(or);
              if (ao(mr)) return;
              const xr = Oo(rr.navigationId) || "string" == typeof rr.navigationId ? `navigation:${rr.navigationId}` : `url:${mr}`;
              if (this._maxAllowedValue && rr.value >= this._maxAllowedValue) return void nS.error("Ignoring metric with value >= " + this._maxAllowedValue, rr);
              this._buffer.navigationKey !== xr && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), ao(this._buffer.navigationKey) && (this._buffer.navigationKey = xr, this._buffer.url = mr), this._buffer.firstMetricTimestamp = ao(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const Vr = null === (Wr = this._instance.sessionManager) || void 0 === Wr ? void 0 : Wr.checkAndGetSessionAndWindowId(!0),
                Zr = Lx(Lx(Lx({}, rr), or ? {
                  navigationURL: mr
                } : {}), {}, {
                  $current_url: mr,
                  timestamp: Date.now()
                });
              if (delete Zr.entries, Qo(rr.attribution) && this.attributionMetrics.indexOf(rr.name) > -1) {
                const Wr = {};
                for (const or of NS) {
                  const mr = "url" === or && "string" == typeof rr.attribution[or] ? this._maskedURL(rr.attribution[or]) : rr.attribution[or];
                  ao(mr) || (Wr[or] = mr)
                }
                Zr.attribution = Wr
              } else delete Zr.attribution;
              ao(Vr) || (Zr.$session_id = Vr.sessionId, Zr.$window_id = Vr.windowId), this._buffer.metrics.push(Zr), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let rr, Wr, or, mr, xr = !1;
              const Vr = Ro.__PosthogExtensions__,
                Zr = null == Vr ? void 0 : Vr.postHogWebVitalsCallbacksByFlavor,
                dr = (null == Zr ? void 0 : Zr[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && ao(Zr) ? null == Vr ? void 0 : Vr.postHogWebVitalsCallbacks : void 0);
              if (!ao(dr)) {
                const Vr = dr.withoutAttribution,
                  Zr = this.attributionMetrics;
                xr = !ao(Vr), rr = Zr.indexOf("LCP") > -1 ? dr.onLCP : (null == Vr ? void 0 : Vr.onLCP) || dr.onLCP, Wr = Zr.indexOf("CLS") > -1 ? dr.onCLS : (null == Vr ? void 0 : Vr.onCLS) || dr.onCLS, or = Zr.indexOf("FCP") > -1 ? dr.onFCP : (null == Vr ? void 0 : Vr.onFCP) || dr.onFCP, mr = Zr.indexOf("INP") > -1 ? dr.onINP : (null == Vr ? void 0 : Vr.onINP) || dr.onINP
              }
              if (!(rr && Wr && or && mr)) return void nS.error("web vitals callbacks not loaded - not starting");
              const Rr = {
                  reportSoftNavs: this.useSoftNavs
                },
                gr = xr && this.attributionMetrics.indexOf("INP") > -1 ? Lx(Lx({}, Rr), {}, {
                  includeProcessedEventEntries: !1
                }) : Rr;
              this.allowedMetrics.indexOf("LCP") > -1 && rr(this._addToBuffer.bind(this), Rr), this.allowedMetrics.indexOf("CLS") > -1 && Wr(this._addToBuffer.bind(this), Rr), this.allowedMetrics.indexOf("FCP") > -1 && or(this._addToBuffer.bind(this), Rr), this.allowedMetrics.indexOf("INP") > -1 && mr(this._addToBuffer.bind(this), gr), this._initialized = !0
            }, this._enabledServerSide = !!(null === (Wr = this._instance.persistence) || void 0 === Wr ? void 0 : Wr.props[Ir]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var rr, Wr;
            const or = Qo(this._perfConfig) ? null === (rr = this._perfConfig) || void 0 === rr ? void 0 : rr.web_vitals_allowed_metrics : void 0;
            return wo(or) ? (null === (Wr = this._instance.persistence) || void 0 === Wr ? void 0 : Wr.props.$web_vitals_allowed_metrics) || ES : or
          }
          get flushToCaptureTimeoutMs() {
            return (Qo(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const rr = Qo(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return ho(rr) ? rr ? ES : [] : Ko(rr) ? rr : BS
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const rr = Qo(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != rr && rr
          }
          get _maxAllowedValue() {
            const rr = Qo(this._perfConfig) && Oo(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : SS;
            return rr > 0 && 6e4 >= rr ? SS : rr
          }
          get isEnabled() {
            const rr = null == ro ? void 0 : ro.protocol;
            if ("http:" !== rr && "https:" !== rr) return nS.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const Wr = Qo(this._perfConfig) ? this._perfConfig.web_vitals : ho(this._perfConfig) ? this._perfConfig : void 0;
            return ho(Wr) ? Wr : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (nS.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(rr) {
            if (!rr.ok) return;
            const Wr = rr.config;
            if (!("capturePerformance" in Wr)) return;
            const or = Qo(Wr.capturePerformance) && !!Wr.capturePerformance.web_vitals,
              mr = Qo(Wr.capturePerformance) ? Wr.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [Ir]: or
            }), this._instance.persistence.register({
              [qr]: mr
            })), this._enabledServerSide = or, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(rr) {
            var Wr;
            const or = Ro.__PosthogExtensions__,
              mr = this._callbackFlavor,
              xr = null == or ? void 0 : or.postHogWebVitalsCallbacksByFlavor;
            (null == xr ? void 0 : xr[mr]) || "web-vitals" === mr && ao(xr) && (null == or ? void 0 : or.postHogWebVitalsCallbacks) ? rr() : null == or || null === (Wr = or.loadExternalDependency) || void 0 === Wr || Wr.call(or, this._instance, mr, (Wr => {
              Wr ? nS.error("failed to load script", Wr) : rr()
            }))
          }
          _maskedURL(rr) {
            const Wr = rr || (null == yW ? void 0 : yW.location.href);
            if (!Wr) return void nS.error("Could not determine current URL");
            const or = this._instance.config.disable_capture_url_hashes ? Ex(Wr) : Wr,
              mr = this._instance.config.custom_personal_data_properties,
              xr = this._instance.config.mask_personal_data_properties ? [...TR, ...mr || []] : [];
            return HR(or, xr, sR)
          }
        }
      },
      eE = {
        exceptionObserver: class {
          constructor(rr) {
            var Wr;
            this._startCapturing = () => {
              var rr;
              if (!yW || !this.isEnabled || !(null === (rr = Ro.__PosthogExtensions__) || void 0 === rr ? void 0 : rr.errorWrappingFunctions)) return;
              const Wr = Ro.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                or = Ro.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                mr = Ro.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = Wr(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = or(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = mr(this.captureException.bind(this)))
              } catch (rr) {
                ZS.error("failed to start", rr), this._stopCapturing()
              }
            }, this._instance = rr, this._remoteEnabled = !!(null === (Wr = this._instance.persistence) || void 0 === Wr ? void 0 : Wr.props[Gr]), this._rateLimiter = new io(Lx(Lx({}, function() {
              let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var Wr, or, mr, xr;
              return {
                refillRate: null !== (Wr = null !== (or = rr.exceptionRateLimiterRefillRate) && void 0 !== or ? or : rr.__exceptionRateLimiterRefillRate) && void 0 !== Wr ? Wr : 1,
                bucketSize: null !== (mr = null !== (xr = rr.exceptionRateLimiterBucketSize) && void 0 !== xr ? xr : rr.__exceptionRateLimiterBucketSize) && void 0 !== mr ? mr : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: ZS
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const rr = this._instance.config.capture_exceptions;
            let Wr = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return Qo(rr) ? Wr = Lx(Lx({}, Wr), rr) : (ao(rr) ? this._remoteEnabled : rr) && (Wr = Lx(Lx({}, Wr), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), Wr
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (ZS.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(rr) {
            var Wr, or, mr;
            (null === (Wr = Ro.__PosthogExtensions__) || void 0 === Wr ? void 0 : Wr.errorWrappingFunctions) ? rr(): null === (or = Ro.__PosthogExtensions__) || void 0 === or || null === (mr = or.loadExternalDependency) || void 0 === mr || mr.call(or, this._instance, "exception-autocapture", (Wr => {
              if (Wr) return ZS.error("failed to load script", Wr);
              rr()
            }))
          }
          _stopCapturing() {
            var rr, Wr, or;
            null === (rr = this._unwrapOnError) || void 0 === rr || rr.call(this), this._unwrapOnError = void 0, null === (Wr = this._unwrapUnhandledRejection) || void 0 === Wr || Wr.call(this), this._unwrapUnhandledRejection = void 0, null === (or = this._unwrapConsoleError) || void 0 === or || or.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(rr) {
            if (!rr.ok) return;
            const Wr = rr.config;
            "autocaptureExceptions" in Wr && (this._remoteEnabled = !!Wr.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [Gr]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(rr) {
            try {
              var Wr, or, mr;
              const xr = null !== (Wr = null == rr || null === (or = rr.$exception_list) || void 0 === or || null === (or = or[0]) || void 0 === or ? void 0 : or.type) && void 0 !== Wr ? Wr : "Exception";
              if (this._rateLimiter.consumeRateLimit(xr)) return void ZS.info("Skipping exception capture because of client rate limiting.", {
                exception: xr
              });
              null === (mr = this._instance.exceptions) || void 0 === mr || mr.sendExceptionEvent(rr)
            } catch (rr) {}
          }
        },
        exceptions: class {
          constructor(rr) {
            var Wr, or;
            this._suppressionRules = [], this._errorPropertiesBuilder = new fx([new ix, new dV, new jx, new Px, new VV, new xV, new WV, new ZV], function(rr) {
              for (var Wr = arguments.length, or = new Array(Wr > 1 ? Wr - 1 : 0), mr = 1; mr < Wr; mr++) or[mr - 1] = arguments[mr];
              return function(Wr) {
                let mr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const xr = [],
                  Vr = Wr.split("\n"),
                  Zr = Math.min(Vr.length, mr + 1e3),
                  dr = [];
                for (let Xr = mr; Zr > Xr; Xr++) {
                  const Wr = Vr[Xr];
                  if (Wr.length > 1024) continue;
                  const mr = Jx.test(Wr) ? Wr.replace(Jx, "$1") : Wr;
                  if (!mr.match(/\S*Error: /)) {
                    for (const Wr of or) {
                      const or = Wr(mr, rr);
                      if (or) {
                        xr.push(or);
                        const rr = Hx(xr);
                        if (rr) {
                          for (let Wr = dr.length - 1; Wr >= 0; Wr--) {
                            const or = dr[Wr];
                            if (rr.start >= or.start + or.length) break;
                            dr.pop()
                          }
                          dr.push(rr)
                        }
                        break
                      }
                    }
                    if (sx(xr, dr) >= 50) break
                  }
                }
                const Rr = [...dr].sort(((rr, Wr) => Wr.start - rr.start)),
                  gr = Rr[Rr.length - 1];
                if (gr) {
                  const rr = Tx(xr, gr);
                  xr.splice(gr.start - rr, rr);
                  for (const Wr of Rr) Wr.start -= rr
                }
                for (const rr of Rr) ux(xr, rr);
                return dr.some((rr => 0 === rr.start && xr.length === rr.length)) && function(rr) {
                    const Wr = rr.map((rr => `${rr.function}|${rr.filename}|${rr.lineno}|${rr.colno}|${rr.module}`));
                    let or = 0;
                    for (let mr = 1; Wr.length > mr; mr++) yx(Wr, mr, or) && (or = mr);
                    rr.push(...rr.splice(0, or))
                  }(xr),
                  function(rr) {
                    if (!rr.length) return [];
                    const Wr = Array.from(rr);
                    return Wr.reverse(), Wr.slice(0, 50).map((rr => {
                      return Lx(Lx({}, rr), {}, {
                        filename: rr.filename || (or = Wr, or[or.length - 1] || {}).filename,
                        function: rr.function || "?"
                      });
                      var or
                    }))
                  }(xr)
              }
            }("web:javascript", ex, Mx)), this._instance = rr, this._suppressionRules = null !== (Wr = null === (or = this._instance.persistence) || void 0 === or ? void 0 : or.get_property("$error_tracking_suppression_rules")) && void 0 !== Wr ? Wr : [], this._exceptionStepsConfig = SV(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new EV(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = SV(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(rr) {
            var Wr, or, mr;
            if (!rr.ok) return;
            const xr = rr.config;
            if (!("errorTracking" in xr)) return;
            const Vr = null !== (Wr = null === (or = xr.errorTracking) || void 0 === or ? void 0 : or.suppressionRules) && void 0 !== Wr ? Wr : [],
              Zr = null === (mr = xr.errorTracking) || void 0 === mr ? void 0 : mr.captureExtensionExceptions;
            this._suppressionRules = Vr, this._instance.persistence && this._instance.persistence.register({
              [tr]: this._suppressionRules,
              [er]: Zr
            })
          }
          get _captureExtensionExceptions() {
            var rr;
            const Wr = !!this._instance.get_property(er),
              or = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (rr = null != or ? or : Wr) && void 0 !== rr && rr
          }
          buildProperties(rr, Wr) {
            return this._errorPropertiesBuilder.buildFromUnknown(rr, {
              syntheticException: null == Wr ? void 0 : Wr.syntheticException,
              mechanism: {
                handled: null == Wr ? void 0 : Wr.handled
              }
            })
          }
          addExceptionStep(rr, Wr) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!Co(rr) || 0 === rr.trim().length) return void rE.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: or,
                droppedKeys: mr
              } = function(rr) {
                if (!rr) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const Wr = [];
                return {
                  sanitizedProperties: Object.keys(rr).reduce(((or, mr) => XV.has(mr) ? (Wr.push(mr), or) : (or[mr] = rr[mr], or)), {}),
                  droppedKeys: Wr
                }
              }(this._coerceExceptionStepProperties(Wr));
              mr.length > 0 && rE.warn("Ignoring reserved exception step fields", {
                droppedKeys: mr
              }), this._exceptionStepsBuffer.add(Lx({
                [RV]: rr,
                [gV]: (new Date).toISOString()
              }, or))
            } catch (rr) {
              rE.error("Failed to add exception step. Ignoring breadcrumb.", rr)
            }
          }
          sendExceptionEvent(rr) {
            try {
              const Wr = rr.$exception_list;
              if (this._isExceptionList(Wr)) {
                if (this._matchesSuppressionRule(Wr)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void rE.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(Wr)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void rE.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(Wr)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void rE.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(Wr)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void rE.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const or = this._exceptionStepsConfig.enabled && wo(rr.$exception_steps) ? this._addBufferedExceptionSteps(rr) : rr,
                mr = function() {
                  if ("u" > typeof process) {
                    var rr;
                    const Wr = null === (rr = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === rr ? void 0 : rr.trim();
                    if (Wr) return Wr
                  }
                  const Wr = globalThis._posthogReleaseId;
                  return "string" == typeof Wr && Wr.length > 0 ? Wr : void 0
                }();
              mr && (or.$release_id = mr);
              try {
                const rr = this._instance.capture("$exception", or, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return rr && this._exceptionStepsBuffer.clear(), rr
              } catch (rr) {
                return jS(rr) || rE.error("Failed to capture exception event. Dropping this exception.", rr), void this._exceptionStepsBuffer.clear()
              }
            } catch (rr) {
              return void(jS(rr) || rE.error("Failed to process exception event. Ignoring this exception.", rr))
            }
          }
          _addBufferedExceptionSteps(rr) {
            try {
              const Wr = this._exceptionStepsBuffer.getAttachable();
              return 0 === Wr.length ? rr : Lx(Lx({}, rr), {}, {
                $exception_steps: Wr
              })
            } catch (xr) {
              return rE.error("Failed to read buffered exception steps. Capturing exception without steps.", xr), rr
            }
          }
          _addDroppedExceptionStep(rr) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [RV]: rr,
              [gV]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(rr) {
            return Qo(rr) ? Lx({}, rr) : {}
          }
          _getExceptionStepsConfig() {
            var rr, Wr;
            return null !== (rr = null === (Wr = this._instance.config.error_tracking) || void 0 === Wr ? void 0 : Wr.exception_steps) && void 0 !== rr ? rr : {}
          }
          _matchesSuppressionRule(rr) {
            if (0 === rr.length) return !1;
            try {
              const Wr = rr.reduce(((rr, Wr) => {
                let {
                  type: or,
                  value: mr
                } = Wr;
                return Co(or) && or.length > 0 && rr.$exception_types.push(or), Co(mr) && mr.length > 0 && rr.$exception_values.push(mr), rr
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((rr => {
                const or = rr.values.map((rr => {
                  const or = dn[rr.operator],
                    mr = Wr[rr.key];
                  if (!or || !mr) return !1;
                  const xr = Ko(rr.value) ? rr.value : [rr.value];
                  return xr.length > 0 && or(xr, mr)
                }));
                return "OR" === rr.type ? or.some(Boolean) : or.every(Boolean)
              }))
            } catch (rr) {
              return rE.warn("Failed to evaluate suppression rules. Capturing the exception.", rr), !1
            }
          }
          _isExtensionException(rr) {
            const Wr = rr.flatMap((rr => {
                var Wr, or;
                return null !== (Wr = null === (or = rr.stacktrace) || void 0 === or ? void 0 : or.frames) && void 0 !== Wr ? Wr : []
              })),
              or = Wr.filter((rr => {
                let {
                  filename: Wr
                } = rr;
                return !!Wr && mE.some((rr => Wr.startsWith(rr)))
              }));
            return 0 !== or.length && (!or.every((rr => {
              let {
                filename: Wr
              } = rr;
              return !!Wr && Wr.startsWith(WE)
            })) || rr.some((rr => {
              let {
                type: Wr,
                value: or
              } = rr;
              return "NoResponse" === Wr || Co(or) && oE.some((rr => {
                let {
                  value: Wr,
                  exact: mr
                } = rr;
                return mr ? or === Wr : or.includes(Wr)
              }))
            })) && !Wr.some((rr => {
              let {
                in_app: Wr,
                filename: or
              } = rr;
              return Wr && !(null == or ? void 0 : or.startsWith(WE))
            })))
          }
          _isInjectedBrowserScriptException(rr) {
            return rr.some((rr => {
              let {
                value: Wr
              } = rr;
              return Co(Wr) && xE.some((rr => Wr.includes(rr)))
            }))
          }
          _isPostHogException(rr) {
            if (rr.length > 0) {
              var Wr, or, mr, xr;
              const Vr = null !== (Wr = null === (or = rr[0].stacktrace) || void 0 === or ? void 0 : or.frames) && void 0 !== Wr ? Wr : [],
                Zr = Vr[Vr.length - 1];
              return null !== (mr = null == Zr || null === (xr = Zr.filename) || void 0 === xr ? void 0 : xr.includes("posthog.com/static")) && void 0 !== mr && mr
            }
            return !1
          }
          _isExceptionList(rr) {
            return !wo(rr) && Ko(rr)
          }
        }
      },
      IE = Lx({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(rr) {
            this._productTourManager = null, this._cachedTours = null, this._instance = rr
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(rr) {
            if (!rr.ok) return;
            const Wr = rr.config;
            if ("productTours" in Wr) {
              var or, mr;
              if (this._persistence && this._persistence.register({
                  [Mr]: !!Wr.productTours
                }), !QS(this._instance)) return !this._productTourManager && wo(null === (or = this._persistence) || void 0 === or ? void 0 : or.props.ph_product_tours) || lS.info("product tours disabled; stopping and clearing cached tours"), null === (mr = this._productTourManager) || void 0 === mr || mr.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && QS(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(rr) {
            var Wr, or, mr;
            (null === (Wr = Ro.__PosthogExtensions__) || void 0 === Wr ? void 0 : Wr.generateProductTours) ? rr(): null === (or = Ro.__PosthogExtensions__) || void 0 === or || null === (mr = or.loadExternalDependency) || void 0 === mr || mr.call(or, this._instance, "product-tours", (Wr => {
              Wr ? lS.error("Could not load product tours script", Wr) : rr()
            }))
          }
          _startProductTours() {
            var rr;
            !this._productTourManager && (null === (rr = Ro.__PosthogExtensions__) || void 0 === rr ? void 0 : rr.generateProductTours) && (this._productTourManager = Ro.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(rr) {
            let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (Ko(this._cachedTours) && !Wr) return void rr(this._cachedTours, {
              isLoaded: !0
            });
            const or = this._persistence;
            if (or) {
              const mr = or.props[nW];
              if (Ko(mr) && !Wr) return this._cachedTours = mr, void rr(mr, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: Wr => {
                if (!QS(this._instance)) return void rr([], {
                  isLoaded: !0
                });
                const mr = Wr.statusCode;
                if (200 !== mr || !Wr.json) {
                  const or = `Product Tours API could not be loaded, status: ${mr}`;
                  return 0 === mr ? Wr.error || lS.warn(or) : lS.error(or), void rr([], {
                    isLoaded: !1,
                    error: or
                  })
                }
                const xr = Ko(Wr.json.product_tours) ? Wr.json.product_tours : [];
                this._cachedTours = xr, or && or.register({
                  [nW]: xr
                }), rr(xr, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(rr) {
            wo(this._productTourManager) ? rr([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(rr)
          }
          showProductTour(rr) {
            var Wr;
            null === (Wr = this._productTourManager) || void 0 === Wr || Wr.showTourById(rr)
          }
          previewTour(rr) {
            this._productTourManager ? this._productTourManager.previewTour(rr) : this._loadScript((() => {
              var Wr;
              this._startProductTours(), null === (Wr = this._productTourManager) || void 0 === Wr || Wr.previewTour(rr)
            }))
          }
          dismissProductTour() {
            var rr;
            null === (rr = this._productTourManager) || void 0 === rr || rr.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var rr;
            null === (rr = this._productTourManager) || void 0 === rr || rr.nextStep()
          }
          previousStep() {
            var rr;
            null === (rr = this._productTourManager) || void 0 === rr || rr.previousStep()
          }
          clearCache() {
            var rr;
            this._cachedTours = null, null === (rr = this._persistence) || void 0 === rr || rr.unregister("ph_product_tours")
          }
          resetTour(rr) {
            var Wr;
            null === (Wr = this._productTourManager) || void 0 === Wr || Wr.resetTour(rr)
          }
          resetAllTours() {
            var rr;
            null === (rr = this._productTourManager) || void 0 === rr || rr.resetAllTours()
          }
          cancelPendingTour(rr) {
            var Wr;
            null === (Wr = this._productTourManager) || void 0 === Wr || Wr.cancelPendingTour(rr)
          }
        }
      }, bE),
      vE = {
        siteApps: class {
          constructor(rr) {
            this._instance = rr, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(rr, Wr) {
            if (!Wr) return;
            const or = this.globalsForEvent(Wr);
            this._bufferedInvocations.push(or), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var rr;
            return null === (rr = Ro._POSTHOG_REMOTE_CONFIG) || void 0 === rr || null === (rr = rr[this._instance.config.token]) || void 0 === rr ? void 0 : rr.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const rr = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                rr(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(rr) {
            var Wr, or, mr, xr, Vr, Zr, dr;
            if (!rr) throw new Error("Event payload is required");
            const Rr = {},
              gr = this._instance.get_property("$groups") || [],
              Xr = this._instance.get_property("$stored_group_properties") || {};
            for (const [Er, Br] of Object.entries(Xr)) Rr[Er] = {
              id: gr[Er],
              type: Er,
              properties: Br
            };
            const {
              $set_once: nr,
              $set: Sr
            } = rr;
            return {
              event: Lx(Lx({}, fV(rr, FS)), {}, {
                properties: Lx(Lx(Lx({}, rr.properties), Sr ? {
                  $set: Lx(Lx({}, null !== (Wr = null === (or = rr.properties) || void 0 === or ? void 0 : or.$set) && void 0 !== Wr ? Wr : {}), Sr)
                } : {}), nr ? {
                  $set_once: Lx(Lx({}, null !== (mr = null === (xr = rr.properties) || void 0 === xr ? void 0 : xr.$set_once) && void 0 !== mr ? mr : {}), nr)
                } : {}),
                elements_chain: null !== (Vr = null === (Zr = rr.properties) || void 0 === Zr ? void 0 : Zr.$elements_chain) && void 0 !== Vr ? Vr : "",
                distinct_id: null === (dr = rr.properties) || void 0 === dr ? void 0 : dr.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: Rr
            }
          }
          _prepareElementForSiteApp(rr) {
            var Wr;
            const or = null === (Wr = rr.tagName) || void 0 === Wr ? void 0 : Wr.toLowerCase();
            return "style" === or && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(rr) || (aS.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === or && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(rr) || (aS.error("prepare_external_dependency_script returned null"), null) : rr
          }
          _patchSiteAppElementInsertionMethods() {
            var rr, Wr, or, mr, xr, Vr, Zr, dr;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const Rr = null == jW ? void 0 : jW.defaultView,
              gr = null == Rr || null === (rr = Rr.Node) || void 0 === rr ? void 0 : rr.prototype;
            if (!Rr || !gr) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const Xr = [],
              nr = this,
              Sr = new WeakSet,
              Er = (rr, Wr, or) => {
                if (!(null == rr ? void 0 : rr[Wr])) return;
                const mr = rr[Wr];
                rr[Wr] = or(mr), Xr.push((() => {
                  rr[Wr] = mr
                }))
              },
              Br = rr => {
                if (Sr.has(rr)) return rr;
                const Wr = nr._prepareElementForSiteApp(rr);
                return Wr && Sr.add(Wr), Wr
              },
              Nr = rr => rr.map((rr => "string" == typeof rr ? rr : Br(rr))).filter((rr => !fo(rr)));
            return Er(gr, "appendChild", (rr => function(Wr) {
              const or = Br(Wr);
              return or ? rr.call(this, or) : Wr
            })), Er(gr, "insertBefore", (rr => function(Wr, or) {
              const mr = Br(Wr);
              return mr ? rr.call(this, mr, or) : Wr
            })), Er(gr, "replaceChild", (rr => function(Wr, or) {
              const mr = Br(Wr);
              return mr ? rr.call(this, mr, or) : or
            })), [null === (Wr = Rr.Element) || void 0 === Wr ? void 0 : Wr.prototype, null === (or = Rr.Document) || void 0 === or ? void 0 : or.prototype, null === (mr = Rr.DocumentFragment) || void 0 === mr ? void 0 : mr.prototype].forEach((rr => {
              Er(rr, "append", (rr => function() {
                for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
                return rr.apply(this, Nr(or))
              })), Er(rr, "prepend", (rr => function() {
                for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
                return rr.apply(this, Nr(or))
              }))
            })), [null === (xr = Rr.Element) || void 0 === xr ? void 0 : xr.prototype, null === (Vr = Rr.CharacterData) || void 0 === Vr ? void 0 : Vr.prototype, null === (Zr = Rr.DocumentType) || void 0 === Zr ? void 0 : Zr.prototype].forEach((rr => {
              Er(rr, "before", (rr => function() {
                for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
                return rr.apply(this, Nr(or))
              })), Er(rr, "after", (rr => function() {
                for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
                return rr.apply(this, Nr(or))
              })), Er(rr, "replaceWith", (rr => function() {
                for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
                const xr = Nr(or);
                return or.length && !xr.length ? void 0 : rr.apply(this, xr)
              }))
            })), Er(null === (dr = Rr.Element) || void 0 === dr ? void 0 : dr.prototype, "insertAdjacentElement", (rr => function(Wr, or) {
              const mr = Br(or);
              return mr ? rr.call(this, Wr, mr) : null
            })), this._restoreSiteAppElementPatches = () => {
              Xr.forEach((rr => rr())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let rr = !1;
            return () => {
              var Wr;
              rr || (rr = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (Wr = this._restoreSiteAppElementPatches) || void 0 === Wr || Wr.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(rr) {
            let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const or = this._patchSiteAppElementInsertionMethods();
            try {
              const mr = rr(or);
              return Wr && or(), mr
            } catch (rr) {
              throw or(), rr
            }
          }
          setupSiteApp(rr) {
            const Wr = this.apps[rr.id],
              or = () => {
                var or;
                !Wr.errored && this._bufferedInvocations.length && (aS.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${rr.id}`), this._bufferedInvocations.forEach((rr => this._runWithPreparedSiteAppElements((() => {
                  var or;
                  return null === (or = Wr.processEvent) || void 0 === or ? void 0 : or.call(Wr, rr)
                })))), Wr.processedBuffer = !0), Object.values(this.apps).every((rr => rr.processedBuffer || rr.errored)) && (null === (or = this._stopBuffering) || void 0 === or || or.call(this))
              };
            let mr = !1;
            const xr = xr => {
              Wr.errored = !xr, Wr.loaded = !0, aS.info(`Site app with id ${rr.id} ${xr?"loaded":"errored"}`), mr && or()
            };
            try {
              const {
                processEvent: or
              } = this._runWithPreparedSiteAppElements((Wr => rr.init({
                posthog: this._instance,
                callback(rr) {
                  Wr(), xr(rr)
                }
              })), !1);
              or && (Wr.processEvent = or), mr = !0
            } catch (Wr) {
              aS.error(CS + rr.id, Wr), xr(!1)
            }
            if (mr && Wr.loaded) try {
              or()
            } catch (or) {
              aS.error(`Error while processing buffered events PostHog app with config id ${rr.id}`, or), Wr.errored = !0
            }
          }
          _setupSiteApps() {
            const rr = this.siteAppLoaders || [];
            for (const Wr of rr) this.apps[Wr.id] = {
              id: Wr.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const Wr of rr) this.setupSiteApp(Wr)
          }
          _onCapturedEvent(rr) {
            if (0 === Object.keys(this.apps).length) return;
            const Wr = this.globalsForEvent(rr);
            for (const or of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var rr;
                return null === (rr = or.processEvent) || void 0 === rr ? void 0 : rr.call(or, Wr)
              }))
            } catch (Wr) {
              aS.error(`Error while processing event ${rr.event} for site app ${or.id}`, Wr)
            }
          }
          onRemoteConfig(rr) {
            var Wr, or, mr;
            if (null === (Wr = this.siteAppLoaders) || void 0 === Wr ? void 0 : Wr.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (rr => this._onCapturedEvent(rr)))) : void aS.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (or = this._stopBuffering) || void 0 === or || or.call(this), !rr.ok) return;
            const xr = rr.config;
            if (null === (mr = xr.siteApps) || void 0 === mr ? void 0 : mr.length)
              if (this.isEnabled)
                for (const {
                    id: dr,
                    url: Rr
                  }
                  of xr.siteApps) {
                  var Vr, Zr;
                  Ro[`__$$ph_site_app_${dr}`] = this._instance, null === (Vr = Ro.__PosthogExtensions__) || void 0 === Vr || null === (Zr = Vr.loadSiteApp) || void 0 === Zr || Zr.call(Vr, this._instance, Rr, (rr => {
                    if (rr) return aS.error(CS + dr, rr)
                  }))
                } else aS.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      ME = {
        tracingHeaders: class {
          constructor(rr) {
            this._instance = rr, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const rr = this._syncHostnamesForPatch();
              var Wr, or;
              rr ? (ao(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (Wr = Ro.__PosthogExtensions__) || void 0 === Wr || null === (Wr = Wr.tracingHeadersPatchFns) || void 0 === Wr ? void 0 : Wr._patchXHR(rr, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), ao(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (or = Ro.__PosthogExtensions__) || void 0 === or || null === (or = or.tracingHeadersPatchFns) || void 0 === or ? void 0 : or._patchFetch(rr, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(rr) {
            var Wr, or, mr;
            (null === (Wr = Ro.__PosthogExtensions__) || void 0 === Wr ? void 0 : Wr.tracingHeadersPatchFns) ? rr(): null === (or = Ro.__PosthogExtensions__) || void 0 === or || null === (mr = or.loadExternalDependency) || void 0 === mr || mr.call(or, this._instance, "tracing-headers", (Wr => {
              if (Wr) return XS.error("failed to load script", Wr);
              rr()
            }))
          }
          _getConfiguredHostnames() {
            var rr, Wr;
            return null !== (rr = null !== (Wr = this._instance.config.tracing_headers) && void 0 !== Wr ? Wr : this._instance.config.addTracingHeaders) && void 0 !== rr ? rr : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const rr = this._getConfiguredHostnames();
            return Ko(rr) ? (Ko(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...rr) : this._hostnamesForPatch = [...rr], rr.length > 0 ? this._hostnamesForPatch : void 0) : (Ko(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = rr || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var rr, Wr;
            null === (rr = this._restoreXHRPatch) || void 0 === rr || rr.call(this), null === (Wr = this._restoreFetchPatch) || void 0 === Wr || Wr.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      JE = Lx({
        surveys: class extends OS {
          constructor(rr) {
            var Wr;
            super(new tS(rr), (Wr = rr, {
              get projectToken() {
                return Wr.config.token
              },
              kv: new GS(Wr)
            })), this._instance = rr
          }
          _sendSurveysRequest(rr, Wr) {
            const or = Wr.query ? AX(rr, Wr.query) : rr;
            return new Promise((rr => {
              var mr;
              this._instance._send_request({
                method: Wr.method,
                url: this._instance.requestRouter.endpointFor(null !== (mr = Wr.target) && void 0 !== mr ? mr : "api", or),
                data: Wr.body,
                headers: Wr.headers,
                timeout: Wr.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: Wr.transport,
                compression: Wr.compression,
                timestampMode: Wr.sentAt,
                callback: rr
              })
            }))
          }
        }
      }, bE),
      qE = {
        toolbar: class {
          constructor(rr) {
            this.instance = rr
          }
          _setToolbarState(rr) {
            Ro.ph_toolbar_state = rr
          }
          _getToolbarState() {
            var rr;
            return null !== (rr = Ro.ph_toolbar_state) && void 0 !== rr ? rr : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var mr, xr;
            if (PZ(this.instance.config)) return !1;
            if (!yW || !jW) return !1;
            rr = null !== (mr = rr) && void 0 !== mr ? mr : yW.location, or = null !== (xr = or) && void 0 !== xr ? xr : yW.history;
            try {
              if (!Wr) {
                try {
                  yW.localStorage.setItem("test", "test"), yW.localStorage.removeItem("test")
                } catch (rr) {
                  return !1
                }
                Wr = null == yW ? void 0 : yW.localStorage
              }
              const mr = eS || uR(rr.hash, "__posthog") || uR(rr.hash, "state");
              let xr;
              const Vr = mr ? Bx((() => JSON.parse(atob(decodeURIComponent(mr))))) || Bx((() => JSON.parse(decodeURIComponent(mr)))) : null;
              return Vr && "ph_authorize" === Vr.action ? (xr = Vr, xr.source = "url", xr && Object.keys(xr).length > 0 && (Vr.desiredHash ? rr.hash = Vr.desiredHash : or ? or.replaceState(or.state, "", rr.pathname + rr.search) : rr.hash = "")) : (xr = JSON.parse(Wr.getItem(IS) || "{}"), xr.source = "localstorage", delete xr.userIntent), !(!xr.token || this.instance.config.token !== xr.token || (this.loadToolbar(xr), 0))
            } catch (rr) {
              return !1
            }
          }
          _callLoadToolbar(rr) {
            const Wr = Ro.ph_load_toolbar || Ro.ph_load_editor;
            !wo(Wr) && Lo(Wr) ? Wr(rr, this.instance) : vS.warn("No toolbar load function found")
          }
          loadToolbar(rr) {
            const Wr = !!(null == jW ? void 0 : jW.getElementById("__POSTHOG_TOOLBAR__"));
            if (!yW || Wr) return !1;
            const or = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              mr = Lx(Lx({
                token: this.instance.config.token
              }, rr), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, or ? {
                instrument: !1
              } : {});
            if (yW.localStorage.setItem(IS, JSON.stringify(Lx(Lx({}, mr), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(mr);
            else if (0 === this._getToolbarState()) {
              var xr, Vr;
              this._setToolbarState(1), null === (xr = Ro.__PosthogExtensions__) || void 0 === xr || null === (Vr = xr.loadExternalDependency) || void 0 === Vr || Vr.call(xr, this.instance, "toolbar", (rr => {
                if (rr) return vS.error("[Toolbar] Failed to load", rr), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(mr)
              })), iZ(yW, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(mr)
              }))
            }
            return !0
          }
          _loadEditor(rr) {
            return this.loadToolbar(rr)
          }
          maybeLoadEditor() {
            let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(rr, Wr, or)
          }
        }
      },
      HE = Lx({
        experiments: class rr {
          get _config() {
            return this._instance.config
          }
          constructor(Wr) {
            var or = this;
            this._instance = Wr, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let Wr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              or.getWebExperiments((Wr => {
                rr._logInfo("retrieved web experiments from the server"), or._flagToExperiments = new Map, Wr.forEach((Wr => {
                  if (Wr.feature_flag_key) {
                    var mr;
                    or._flagToExperiments && (rr._logInfo("setting flag key ", Wr.feature_flag_key, " to web experiment ", Wr), null === (mr = or._flagToExperiments) || void 0 === mr || mr.set(Wr.feature_flag_key, Wr));
                    const xr = or._instance.getFeatureFlag(Wr.feature_flag_key);
                    Co(xr) && Wr.variants[xr] && or._applyTransforms(Wr.name, xr, Wr.variants[xr].transforms)
                  } else if (Wr.variants)
                    for (const xr in Wr.variants) {
                      const mr = Wr.variants[xr];
                      rr._matchesTestVariant(mr, or._instance) && or._applyTransforms(Wr.name, xr, mr.transforms)
                    }
                }))
              }), Wr)
            }, this._instance.onFeatureFlags((rr => {
              this.onFeatureFlags(rr)
            }))
          }
          initialize() {}
          onFeatureFlags(Wr) {
            if (this._is_bot()) rr._logInfo(VE);
            else if (!this._config.disable_web_experiments) {
              if (wo(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              rr._logInfo("applying feature flags", Wr), Wr.forEach((rr => {
                var Wr;
                if (this._flagToExperiments && (null === (Wr = this._flagToExperiments) || void 0 === Wr ? void 0 : Wr.has(rr))) {
                  var or;
                  const Wr = this._instance.getFeatureFlag(rr),
                    mr = null === (or = this._flagToExperiments) || void 0 === or ? void 0 : or.get(rr);
                  Wr && (null == mr ? void 0 : mr.variants[Wr]) && this._applyTransforms(mr.name, Wr, mr.variants[Wr].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const Wr = rr.getWindowLocation();
            if (null == Wr ? void 0 : Wr.search) {
              const or = qR(null == Wr ? void 0 : Wr.search, "__experiment_id"),
                mr = qR(null == Wr ? void 0 : Wr.search, "__experiment_variant");
              or && mr && (rr._logInfo(`previewing web experiments ${or} && ${mr}`), this.getWebExperiments((rr => {
                this._showPreviewWebExperiment(parseInt(or), mr, rr)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(rr, Wr, or) {
            if (this._config.disable_web_experiments && !or) return rr([]);
            const mr = this._instance.get_property("$web_experiments");
            if (mr && !Wr) return rr(mr);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: Wr => rr(200 === Wr.statusCode && Wr.json && Wr.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(Wr, or, mr) {
            const xr = mr.filter((rr => rr.id === Wr));
            xr && xr.length > 0 && (rr._logInfo(`Previewing web experiment [${xr[0].name}] with variant [${or}]`), this._applyTransforms(xr[0].name, or, xr[0].variants[or].transforms))
          }
          static _matchesTestVariant(Wr, or) {
            return !wo(Wr.conditions) && rr._matchUrlConditions(Wr, or) && rr._matchUTMConditions(Wr)
          }
          static _matchUrlConditions(Wr, or) {
            var mr;
            if (wo(Wr.conditions) || wo(null === (mr = Wr.conditions) || void 0 === mr ? void 0 : mr.url)) return !0;
            const xr = rr.getWindowLocation();
            if (xr) {
              var Vr, Zr, dr;
              const rr = wd(or, xr.href);
              return !(null === (Vr = Wr.conditions) || void 0 === Vr ? void 0 : Vr.url) || ZE[null !== (Zr = null === (dr = Wr.conditions) || void 0 === dr ? void 0 : dr.urlMatchType) && void 0 !== Zr ? Zr : "icontains"](Wr.conditions.url, rr)
            }
            return !1
          }
          static getWindowLocation() {
            return null == yW ? void 0 : yW.location
          }
          static _matchUTMConditions(rr) {
            var Wr;
            if (wo(rr.conditions) || wo(null === (Wr = rr.conditions) || void 0 === Wr ? void 0 : Wr.utm)) return !0;
            const or = iR();
            if (or.utm_source) {
              var mr, xr, Vr, Zr, dr, Rr, gr, Xr;
              const Wr = !(null === (mr = rr.conditions) || void 0 === mr || null === (mr = mr.utm) || void 0 === mr ? void 0 : mr.utm_campaign) || (null === (xr = rr.conditions) || void 0 === xr || null === (xr = xr.utm) || void 0 === xr ? void 0 : xr.utm_campaign) == or.utm_campaign,
                nr = !(null === (Vr = rr.conditions) || void 0 === Vr || null === (Vr = Vr.utm) || void 0 === Vr ? void 0 : Vr.utm_source) || (null === (Zr = rr.conditions) || void 0 === Zr || null === (Zr = Zr.utm) || void 0 === Zr ? void 0 : Zr.utm_source) == or.utm_source,
                Sr = !(null === (dr = rr.conditions) || void 0 === dr || null === (dr = dr.utm) || void 0 === dr ? void 0 : dr.utm_medium) || (null === (Rr = rr.conditions) || void 0 === Rr || null === (Rr = Rr.utm) || void 0 === Rr ? void 0 : Rr.utm_medium) == or.utm_medium,
                Er = !(null === (gr = rr.conditions) || void 0 === gr || null === (gr = gr.utm) || void 0 === gr ? void 0 : gr.utm_term) || (null === (Xr = rr.conditions) || void 0 === Xr || null === (Xr = Xr.utm) || void 0 === Xr ? void 0 : Xr.utm_term) == or.utm_term;
              return Wr && Sr && Er && nr
            }
            return !1
          }
          static _logInfo(rr) {
            for (var Wr = arguments.length, or = new Array(Wr > 1 ? Wr - 1 : 0), mr = 1; mr < Wr; mr++) or[mr - 1] = arguments[mr];
            IZ.info(`[WebExperiments] ${rr}`, or)
          }
          _applyTransforms(Wr, or, mr) {
            this._is_bot() ? rr._logInfo(VE) : "control" !== or ? mr.forEach((mr => {
              if (mr.selector) {
                var xr;
                rr._logInfo(`applying transform of variant ${or} for experiment ${Wr} `, mr);
                const Vr = null === (xr = document) || void 0 === xr ? void 0 : xr.querySelectorAll(mr.selector);
                null == Vr || Vr.forEach((rr => {
                  const Wr = rr;
                  mr.html && (Wr.innerHTML = mr.html), mr.css && Wr.setAttribute("style", mr.css)
                }))
              }
            })) : rr._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return PW && this._instance ? rn(PW, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, bE),
      uE = {
        conversations: class {
          constructor(rr) {
            this._instance = rr, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(rr) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = rr.ok, !rr.ok) return;
            const Wr = rr.config.conversations;
            wo(Wr) || (ho(Wr) ? this._isConversationsEnabled = Wr : (this._isConversationsEnabled = Wr.enabled, this._remoteConfig = Wr), this.loadIfEnabled())
          }
          reset() {
            var rr;
            null === (rr = this._conversationsManager) || void 0 === rr || rr.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (PZ(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const rr = null == Ro ? void 0 : Ro.__PosthogExtensions__;
            if (rr && !ao(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const Wr = rr.initConversations;
                  if (Wr) return this._completeInitialization(Wr), void(this._isInitializing = !1);
                  const or = rr.loadExternalDependency;
                  if (!or) return void this._handleLoadError(vW);
                  or(this._instance, "conversations", (Wr => {
                    Wr || !rr.initConversations ? this._handleLoadError("Could not load conversations script", Wr) : this._completeInitialization(rr.initConversations), this._isInitializing = !1
                  }))
                } catch (rr) {
                  this._handleLoadError("Error initializing conversations", rr), this._isInitializing = !1
                }
              } else dE.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(rr) {
            if (this._remoteConfig) try {
              this._conversationsManager = rr(this._remoteConfig, this._instance), this._loadFailed = !1, dE.info("Conversations loaded successfully")
            } catch (rr) {
              this._handleLoadError("Error completing conversations initialization", rr)
            } else dE.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(rr, Wr) {
            dE.error(rr, Wr), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : dE.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !fo(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : PZ(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : ao(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? wo(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == Ro ? void 0 : Ro.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var rr, Wr;
            return null !== (rr = null === (Wr = this._conversationsManager) || void 0 === Wr ? void 0 : Wr.isVisible()) && void 0 !== rr && rr
          }
          sendMessage(rr, Wr, or) {
            var mr = this;
            return uo((function*() {
              return mr._conversationsManager ? mr._conversationsManager.sendMessage(rr, Wr, or) : (dE.warn(RE), null)
            }))()
          }
          getMessages(rr, Wr) {
            var or = this;
            return uo((function*() {
              return or._conversationsManager ? or._conversationsManager.getMessages(rr, Wr) : (dE.warn(RE), null)
            }))()
          }
          markAsRead(rr) {
            var Wr = this;
            return uo((function*() {
              return Wr._conversationsManager ? Wr._conversationsManager.markAsRead(rr) : (dE.warn(RE), null)
            }))()
          }
          getTickets(rr) {
            var Wr = this;
            return uo((function*() {
              return Wr._conversationsManager ? Wr._conversationsManager.getTickets(rr) : (dE.warn(RE), null)
            }))()
          }
          requestRestoreLink(rr) {
            var Wr = this;
            return uo((function*() {
              return Wr._conversationsManager ? Wr._conversationsManager.requestRestoreLink(rr) : (dE.warn(RE), null)
            }))()
          }
          restoreFromToken(rr) {
            var Wr = this;
            return uo((function*() {
              return Wr._conversationsManager ? Wr._conversationsManager.restoreFromToken(rr) : (dE.warn(RE), null)
            }))()
          }
          restoreFromUrlToken() {
            var rr = this;
            return uo((function*() {
              return rr._conversationsManager ? rr._conversationsManager.restoreFromUrlToken() : (dE.warn(RE), null)
            }))()
          }
          getCurrentTicketId() {
            var rr, Wr;
            return null !== (rr = null === (Wr = this._conversationsManager) || void 0 === Wr ? void 0 : Wr.getCurrentTicketId()) && void 0 !== rr ? rr : null
          }
          getWidgetSessionId() {
            var rr, Wr;
            return null !== (rr = null === (Wr = this._conversationsManager) || void 0 === Wr ? void 0 : Wr.getWidgetSessionId()) && void 0 !== rr ? rr : null
          }
          _onIdentityChanged() {
            var rr;
            null === (rr = this._conversationsManager) || void 0 === rr || rr.setIdentity()
          }
          _onIdentityCleared() {
            var rr;
            null === (rr = this._conversationsManager) || void 0 === rr || rr.clearIdentity()
          }
        }
      },
      TE = {
        logs: class extends UE {
          constructor(rr) {
            super({
              get() {
                var Wr;
                return null == rr || null === (Wr = rr.config) || void 0 === Wr ? void 0 : Wr.logs
              },
              captureHintKey: Jr,
              get remoteConfigWillArrive() {
                var Wr, or;
                return !(null === (Wr = rr._shouldDisableFlags) || void 0 === Wr ? void 0 : Wr.call(rr)) || !!(null === (or = Ro._POSTHOG_REMOTE_CONFIG) || void 0 === or || null === (or = or[rr.config.token]) || void 0 === or ? void 0 : or.config)
              }
            }, (() => function(rr) {
              var Wr;
              const or = {};
              if (or.distinctId = rr.get_distinct_id(), rr.sessionManager) {
                const {
                  sessionId: Wr,
                  windowId: mr,
                  sessionStartTimestamp: xr,
                  lastActivityTimestamp: Vr
                } = rr.sessionManager.checkAndGetSessionAndWindowId(!0);
                or.sessionId = Wr, or.windowId = mr, wo(xr) || (or.sessionStartTimestamp = xr), wo(Vr) || (or.lastActivityTimestamp = Vr)
              }
              if ((null == Ro || null === (Wr = Ro.location) || void 0 === Wr ? void 0 : Wr.href) && (or.currentUrl = rr.config.disable_capture_url_hashes ? Ex(Ro.location.href) : Ro.location.href), rr.featureFlags) {
                const Wr = rr.featureFlags.getFlags();
                Wr && Wr.length > 0 && (or.activeFeatureFlags = Wr)
              }
              return or
            }(rr))), this._instance = rr, this.name = an, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const rr = vZ("[logs]"),
              Wr = null == Ro ? void 0 : Ro.__PosthogExtensions__;
            if (!Wr) return void rr.error("PostHog Extensions not found.");
            const or = Wr.loadExternalDependency;
            if (or) return rr => {
              or(this._instance, "logs", (or => {
                const mr = Wr.logs;
                rr(or, (null == mr ? void 0 : mr.initializeLogs) ? {
                  initialize: rr => mr.initializeLogs(rr),
                  replay(rr, Wr) {
                    var or;
                    return null === (or = mr.replayConsoleBuffer) || void 0 === or ? void 0 : or.call(mr, rr, Wr)
                  }
                } : void 0)
              }))
            };
            rr.error(vW)
          }
        }
      },
      YE = {
        metrics: class {
          constructor(rr) {
            this._instance = rr, this._logger = vZ("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var rr;
            if (this._disposed) return;
            const Wr = !!(null === (rr = this._instance.config.metrics) || void 0 === rr ? void 0 : rr.network);
            Wr && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (rr => {
              let Wr = !0;
              const or = () => Wr ? (rr => {
                  var Wr;
                  const or = null === (Wr = rr.config.metrics) || void 0 === Wr ? void 0 : Wr.network;
                  return !0 === or ? {} : or || void 0
                })(rr) : void 0,
                mr = FE(rr, or),
                xr = aE(rr, or);
              return () => {
                Wr = !1, mr(), xr()
              }
            })(this._instance) : !Wr && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var rr;
            const Wr = null === (rr = this._instance) || void 0 === rr || null === (rr = rr.config) || void 0 === rr ? void 0 : rr.metrics;
            var or;
            return this._core && this._resolvedFrom === Wr || (null === (or = this._core) || void 0 === or || or.reset(), this._resolvedFrom = Wr, this._core = new tZ(this._createHost(), function(rr) {
              var Wr, or, mr, xr, Vr;
              const Zr = null == rr ? void 0 : rr.resourceAttributes;
              return {
                serviceName: null !== (Wr = null == Zr ? void 0 : Zr["service.name"]) && void 0 !== Wr ? Wr : null == rr ? void 0 : rr.serviceName,
                serviceVersion: null !== (or = null == Zr ? void 0 : Zr["service.version"]) && void 0 !== or ? or : null == rr ? void 0 : rr.serviceVersion,
                environment: null !== (mr = null == Zr ? void 0 : Zr["deployment.environment"]) && void 0 !== mr ? mr : null == rr ? void 0 : rr.environment,
                resourceAttributes: Zr,
                beforeSend: null == rr ? void 0 : rr.beforeSend,
                flushIntervalMs: null !== (xr = null == rr ? void 0 : rr.flushIntervalMs) && void 0 !== xr ? xr : 1e4,
                maxSeriesPerFlush: null !== (Vr = null == rr ? void 0 : rr.maxSeriesPerFlush) && void 0 !== Vr ? Vr : 1e3
              }
            }(Wr), this._logger)), this._core
          }
          count(rr) {
            let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              or = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(rr, Wr, or)
          }
          gauge(rr, Wr, or) {
            this._getCore().gauge(rr, Wr, or)
          }
          histogram(rr, Wr, or) {
            this._getCore().histogram(rr, Wr, or)
          }
          flush(rr) {
            if (!this._core) return Promise.resolve();
            if (rr) {
              const Wr = this._core.drainWindow();
              return Wr && this._sendMetricsBatch(Wr, rr), Promise.resolve()
            }
            return this._core.flush().catch((rr => this._logger.error("PostHog metrics flush failed:", rr)))
          }
          reset() {
            var rr;
            null === (rr = this._core) || void 0 === rr || rr.reset()
          }
          dispose() {
            var rr, Wr;
            this._disposed = !0, null === (rr = this._stopNetworkMetrics) || void 0 === rr || rr.call(this), this._stopNetworkMetrics = void 0, null === (Wr = this._core) || void 0 === Wr || Wr.reset()
          }
          _createHost() {
            const rr = this._instance,
              Wr = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !rr.is_capturing()
              },
              _sendMetricsBatch: rr => Wr._sendMetricsBatch(rr),
              getLibraryId: () => Vr.LIB_NAME,
              getLibraryVersion: () => Vr.LIB_VERSION
            }
          }
          _sendMetricsBatch(rr, Wr) {
            return new Promise((or => {
              let mr = !1;
              const xr = rr => {
                  mr || (mr = !0, clearTimeout(Vr), or(rr))
                },
                Vr = setTimeout((() => xr({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(Lx(Lx({
                method: "POST",
                url: this._metricsUrl(),
                data: rr,
                compression: "best-available",
                batchKey: "metrics"
              }, Wr && {
                transport: Wr
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(rr) {
                  const Wr = rr.statusCode;
                  if (Wr >= 200 && 300 > Wr) xr({
                    kind: "ok"
                  });
                  else if (413 === Wr) xr({
                    kind: "too-large"
                  });
                  else if (0 !== Wr && 408 !== Wr && 429 !== Wr && 500 > Wr) xr({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${Wr}`)
                  });
                  else {
                    var or;
                    xr({
                      kind: "retry-later",
                      error: null !== (or = rr.error) && void 0 !== or ? or : new Error(`metrics request failed with status ${Wr}`)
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
      sE = {
        webMCP: class {
          constructor(rr) {
            this._instance = rr, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const rr = null == jW ? void 0 : jW.modelContext;
            if (!rr || !Lo(rr.registerTool)) return;
            const Wr = CE.get(rr);
            if (Wr) return Wr.instances.add(this._instance), void(this._isPatched = !0);
            const or = {
                instances: new Set([this._instance])
              },
              mr = rr.registerTool,
              xr = this;
            gS(rr, "registerTool", (rr => {
              const Wr = rr;
              return function(rr) {
                let mr = rr;
                for (var Vr = arguments.length, Zr = new Array(Vr > 1 ? Vr - 1 : 0), dr = 1; dr < Vr; dr++) Zr[dr - 1] = arguments[dr];
                try {
                  mr = xr._wrapTool(rr, or)
                } catch (or) {
                  return Wr.call(this, rr, ...Zr)
                }
                return Wr.call(this, mr, ...Zr)
              }
            })), rr.registerTool !== mr && (CE.set(rr, or), this._isPatched = !0)
          }
          _wrapTool(rr, Wr) {
            if (!rr || !Lo(rr.execute)) return rr;
            const or = rr.execute,
              mr = this,
              {
                tool: xr,
                injected: Vr
              } = function(rr, Wr) {
                const or = {
                    intent: !1,
                    model: !1
                  },
                  mr = rr.inputSchema;
                if (! function(rr) {
                    return !!ao(rr) || Qo(rr) && Object.keys(rr).every((rr => AE.has(rr) || rr.startsWith("x-"))) && !0 !== rr.additionalProperties && !Qo(rr.additionalProperties) && (!rr.type || "object" === rr.type) && (!rr.properties || Qo(rr.properties)) && (!rr.required || Ko(rr.required))
                  }(mr)) return {
                  tool: kE(rr),
                  injected: or
                };
                const xr = (null == mr ? void 0 : mr.properties) || {},
                  Vr = rr => OE(xr, rr) || Ko(null == mr ? void 0 : mr.required) && mr.required.includes(rr);
                if (or.intent = Wr.intent && !Vr("context"), or.model = Wr.model && !Vr("llm_model"), !or.intent && !or.model) return {
                  tool: kE(rr),
                  injected: or
                };
                const Zr = Lx({}, xr),
                  dr = Ko(null == mr ? void 0 : mr.required) ? [...mr.required] : [];
                return or.intent && (Zr.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, dr.includes("context") || dr.push("context")), or.model && (Zr.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, dr.includes("llm_model") || dr.push("llm_model")), {
                  tool: kE(rr, Lx(Lx({}, mr), {}, {
                    type: (null == mr ? void 0 : mr.type) || "object",
                    properties: Zr,
                    required: dr
                  })),
                  injected: or
                }
              }(rr, function(rr) {
                const Wr = {
                  intent: !1,
                  model: !1
                };
                for (const or of rr.instances) {
                  const rr = wE(or.config.capture_webmcp);
                  Wr.intent || (Wr.intent = !0 === (null == rr ? void 0 : rr.intent)), Wr.model || (Wr.model = !0 === (null == rr ? void 0 : rr.model))
                }
                return Wr
              }(Wr));
            return Object.defineProperty(xr, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var Zr = arguments.length, dr = new Array(Zr), Rr = 0; Rr < Zr; Rr++) dr[Rr] = arguments[Rr];
                const gr = new Date,
                  Xr = function(rr, Wr) {
                    if (!Qo(rr)) return {};
                    try {
                      const or = Wr.intent ? hE(rr.context, 2048, !0) : void 0,
                        mr = Wr.model ? hE(rr.llm_model, 256) : void 0;
                      return Lx(Lx({}, or && "{}" !== or ? {
                        intent: or
                      } : {}), mr && "unknown" !== mr.toLowerCase() ? {
                        model: mr
                      } : {})
                    } catch (rr) {
                      return {}
                    }
                  }(dr[0], Vr),
                  nr = function(rr, Wr) {
                    const or = rr[0];
                    if (!Qo(or)) return rr;
                    try {
                      const mr = Wr.intent && OE(or, "context"),
                        xr = Wr.model && OE(or, "llm_model");
                      if (!mr && !xr) return rr;
                      const Vr = Lx({}, or);
                      return mr && delete Vr.context, xr && delete Vr.llm_model, [Vr, ...rr.slice(1)]
                    } catch (Wr) {
                      return rr
                    }
                  }(dr, Vr);
                let Sr;
                try {
                  Sr = or.apply(this === xr ? rr : this, nr)
                } catch (rr) {
                  throw mr._captureToolCall(Wr, xr, gr, !0, Xr), rr
                }
                return (Er = Sr) && "function" == typeof Er.then ? Promise.resolve(Sr).then((rr => (mr._captureToolCall(Wr, xr, gr, cE(rr), Xr), rr)), (rr => {
                  throw mr._captureToolCall(Wr, xr, gr, !0, Xr), rr
                })) : (mr._captureToolCall(Wr, xr, gr, cE(Sr), Xr), Sr);
                var Er
              }
            }), xr
          }
          _captureToolCall(rr, Wr, or, mr, xr) {
            const Vr = Date.now() - or.getTime();
            for (const Zr of rr.instances) {
              const dr = wE(Zr.config.capture_webmcp);
              if (dr) try {
                Zr.capture("$mcp_tool_call", Lx(Lx({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: Wr.name,
                  $mcp_resource_name: Wr.name,
                  $mcp_tool_description: Wr.description,
                  $mcp_server_name: null == ro ? void 0 : ro.hostname,
                  $mcp_duration_ms: Vr,
                  $mcp_is_error: mr
                }, dr.intent && xr.intent ? {
                  $mcp_intent: xr.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), dr.model && xr.model ? {
                  $mcp_llm_model: xr.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: or
                })
              } catch (rr) {
                continue
              }
            }
          }
        }
      };
    Pn.__defaultExtensionClasses = Lx({}, Lx(Lx(Lx(Lx(Lx(Lx(Lx(Lx(Lx(Lx(Lx(Lx(Lx(Lx({}, bE), GE), tE), eE), IE), vE), JE), ME), qE), HE), uE), TE), YE), sE));
    const yE = function() {
      Vr.SDK_DIST_CHANNEL = "npm";
      const rr = wn[Hn] = new Pn;
      return function() {
        function rr() {
          rr.done || (rr.done = !0, MX = !1, JZ(wn, (function(rr) {
            rr._dom_loaded()
          })))
        }(null == jW ? void 0 : jW.addEventListener) ? "complete" === jW.readyState ? rr() : iZ(jW, "DOMContentLoaded", rr, {
          capture: !1
        }): yW && IZ.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), rr
    }()
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);