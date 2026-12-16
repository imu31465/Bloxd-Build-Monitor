export const id = 336;
export const ids = [336];
export const modules = {
  42958: (II, JI, iI) => {
    iI.d(JI, {
      b: () => hM,
      d: () => Qe
    });
    const pI = "0.9.4",
      rI = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: pI
      };
    var mI = rI;
    const EI = "$early_access_features",
      gI = "$active_feature_flags",
      wI = "$feature_flag_details",
      MI = "$feature_flag_errors",
      uI = "$feature_flag_evaluated_at",
      xI = "$feature_flag_request_id",
      kI = "$minimal_flag_called_events",
      eI = "$enabled_feature_flags",
      PI = "$stored_group_properties",
      DI = "$stored_person_properties",
      LI = "$flag_call_reported",
      XI = "$flag_call_reported_session_id",
      HI = "$feature_flag_payloads",
      qI = "$override_feature_flags",
      hI = "$override_feature_flag_payloads",
      ZI = "visibilitychange",
      KI = "$people_distinct_id",
      yI = "distinct_id",
      cI = "$device_id",
      nI = "$device_model",
      CI = "__alias",
      FI = "__cmpns",
      NI = "$fbc",
      AI = "$fbc_persistence",
      VI = "$fbp",
      bI = "$fbp_persistence",
      WI = "__timers",
      GI = "$autocapture_disabled_server_side",
      jI = "$heatmaps_enabled_server_side",
      oI = "$exception_capture_enabled_server_side",
      fI = "$error_tracking_suppression_rules",
      sI = "$error_tracking_capture_extension_exceptions",
      tI = "$web_vitals_enabled_server_side",
      SI = "$dead_clicks_enabled_server_side",
      TI = "$product_tours_enabled_server_side",
      dI = "$logs_capture_enabled_server_side",
      aI = "$web_vitals_allowed_metrics",
      OI = "$session_recording_remote_config",
      YI = "$session_recording_enabled_server_side",
      RI = "$replay_sample_rate",
      QI = "$replay_override_sampling",
      UI = "$replay_override_linked_flag",
      lI = "$replay_override_url_trigger",
      vI = "$replay_override_event_trigger",
      zI = "$sesid",
      BI = "$session_is_sampled",
      IJ = "$session_past_minimum_duration",
      JJ = "$session_recording_url_trigger_activated_session",
      iJ = "$session_recording_event_trigger_activated_session",
      pJ = "$debug_first_full_snapshot_timestamp",
      rJ = "$sess_rec_flush_size",
      mJ = "$groups",
      EJ = "$surveys",
      gJ = "$surveys_loaded_at",
      wJ = "$surveys_activated",
      MJ = "$surveys_activated_session",
      uJ = "$surveys_activated_timestamps",
      xJ = "ph_product_tours",
      kJ = "$product_tours_activated",
      eJ = "$product_tours_activated_session",
      PJ = "$conversations_widget_session_id",
      DJ = "$conversations_ticket_id",
      LJ = "$conversations_widget_state",
      XJ = "$conversations_user_traits",
      HJ = "$user_state",
      qJ = "$client_session_props",
      hJ = "$capture_rate_limit",
      ZJ = "$initial_campaign_params",
      KJ = "$initial_referrer_info",
      yJ = "$initial_person_info",
      cJ = "$epp",
      nJ = "$posthog_cookieless",
      CJ = "$cookieless_mode",
      FJ = "$sdk_debug_extensions_init_method",
      NJ = "$sdk_debug_extensions_init_time_ms",
      AJ = "$sdk_debug_recording_script_not_loaded",
      VJ = "$sdk_debug_replay_stale_config",
      bJ = "$sdk_debug_replay_event_trigger_status",
      WJ = "$sdk_debug_replay_linked_flag_trigger_status",
      GJ = "$sdk_debug_replay_matched_recording_trigger_groups",
      jJ = "$sdk_debug_replay_pending_trigger_conditions",
      oJ = "$sdk_debug_replay_remote_trigger_matching_config",
      fJ = "$sdk_debug_replay_trigger_groups_count",
      sJ = "$sdk_debug_replay_url_trigger_status",
      tJ = "$session_recording_start_reason",
      SJ = "PostHog loadExternalDependency extension not found.",
      TJ = "anonymous",
      dJ = "identified",
      aJ = "identified_only",
      OJ = "beforeunload",
      YJ = "$pageview",
      RJ = "$pageleave",
      QJ = "$identify",
      UJ = "$groupidentify",
      lJ = "u" > typeof window ? window : void 0,
      vJ = "u" > typeof globalThis ? globalThis : lJ,
      zJ = null == vJ ? void 0 : vJ.navigator,
      BJ = null == vJ ? void 0 : vJ.document,
      Ii = null == vJ ? void 0 : vJ.location,
      Ji = null == vJ ? void 0 : vJ.fetch,
      ii = (null == vJ ? void 0 : vJ.XMLHttpRequest) && "withCredentials" in new vJ.XMLHttpRequest ? vJ.XMLHttpRequest : void 0,
      ri = null == vJ ? void 0 : vJ.AbortController,
      mi = null == vJ ? void 0 : vJ.CompressionStream,
      Ei = null == zJ ? void 0 : zJ.userAgent,
      gi = "undefined" != typeof globalThis ? globalThis : lJ;
    gi && "undefined" == typeof self && (gi.self = gi), gi && "undefined" == typeof File && (gi.File = function() {});
    const wi = null != lJ ? lJ : {};
    var Mi = function(II) {
        return II.AnonymousId = "anonymous_id", II.DistinctId = "distinct_id", II.Props = "props", II.EnablePersonProcessing = "enable_person_processing", II.PersonMode = "person_mode", II.FeatureFlagDetails = "feature_flag_details", II.FeatureFlags = "feature_flags", II.FeatureFlagPayloads = "feature_flag_payloads", II.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", II.BootstrapFeatureFlags = "bootstrap_feature_flags", II.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", II.OverrideFeatureFlags = "override_feature_flags", II.Queue = "queue", II.AiQueue = "ai_queue", II.AiCaptureQueue = "ai_capture_queue", II.LogsQueue = "logs_queue", II.OptedOut = "opted_out", II.SessionId = "session_id", II.SessionStartTimestamp = "session_start_timestamp", II.SessionLastTimestamp = "session_timestamp", II.PersonProperties = "person_properties", II.GroupProperties = "group_properties", II.InstalledAppBuild = "installed_app_build", II.InstalledAppVersion = "installed_app_version", II.SessionReplay = "session_replay", II.PushRegistered = "push_registered", II.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", II.SurveyLastSeenDate = "survey_last_seen_date", II.SurveysInProgress = "surveys_in_progress", II.SurveysSeen = "surveys_seen", II.Surveys = "surveys", II.RemoteConfig = "remote_config", II.FlagsEndpointWasHit = "flags_endpoint_was_hit", II.DeviceId = "device_id", II
      }({}),
      ui = function(II) {
        return II.GZipJS = "gzip-js", II.Base64 = "base64", II
      }({});
    const xi = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      ki = ["token"];

    function ei(II, JI) {
      return -1 !== II.indexOf(JI)
    }
    const Pi = function(II) {
        return II.trim()
      },
      Di = function(II) {
        return II.replace(/^\$/, "")
      };

    function Li(II) {
      var JI;
      const iI = [];
      return null !== (JI = JSON.stringify(II, (function(II, JI) {
        if ("bigint" == typeof JI) return JI.toString();
        if ("function" != typeof JI && "symbol" != typeof JI) {
          if (JI instanceof Error) return {
            name: JI.name,
            message: JI.message,
            stack: JI.stack
          };
          if (JI && "object" == typeof JI) {
            for (; iI.length > 0 && iI[iI.length - 1] !== this;) iI.pop();
            if (iI.includes(JI)) return "[Circular]";
            iI.push(JI)
          }
          return JI
        }
      }))) && void 0 !== JI ? JI : "null"
    }
    const Xi = Object.prototype,
      Hi = Xi.hasOwnProperty,
      qi = Xi.toString,
      Zi = Array.isArray || function(II) {
        return "[object Array]" === qi.call(II)
      },
      Ki = II => "function" == typeof II,
      yi = II => II === Object(II) && !Zi(II),
      ci = II => {
        if (yi(II)) {
          for (const JI in II)
            if (Hi.call(II, JI)) return !1;
          return !0
        }
        return !1
      },
      ni = II => void 0 === II,
      Ci = II => "[object String]" == qi.call(II),
      Fi = II => Ci(II) && 0 === II.trim().length,
      Ni = II => null === II,
      Ai = II => ni(II) || Ni(II),
      Vi = II => "[object Number]" == qi.call(II) && II == II,
      bi = II => Vi(II) && II > 0,
      Wi = II => "[object Boolean]" === qi.call(II),
      Gi = II => ei(xi, II),
      ji = II => ei(ki, II);

    function oi(II) {
      return null === II || "object" != typeof II
    }

    function fi(II, JI) {
      return {}.toString.call(II) === `[object ${JI}]`
    }

    function si(II) {
      switch ({}.toString.call(II)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return Si(II, Error)
      }
    }

    function ti(II) {
      return "u" > typeof Event && Si(II, Event)
    }

    function Si(II, JI) {
      try {
        return II instanceof JI
      } catch (II) {
        return !1
      }
    }
    const Ti = [!0, "true", 1, "1", "yes"],
      di = II => ei(Ti, II),
      ai = [!1, "false", 0, "0", "no"];

    function Oi(II, JI, iI, pI, rI, mI, EI) {
      try {
        var gI = II[mI](EI),
          wI = gI.value
      } catch (II) {
        return void iI(II)
      }
      gI.done ? JI(wI) : Promise.resolve(wI).then(pI, rI)
    }

    function Yi(II) {
      return function() {
        var JI = this,
          iI = arguments;
        return new Promise((function(pI, rI) {
          var mI = II.apply(JI, iI);

          function EI(II) {
            Oi(mI, pI, rI, EI, gI, "next", II)
          }

          function gI(II) {
            Oi(mI, pI, rI, EI, gI, "throw", II)
          }
          EI(void 0)
        }))
      }
    }
    const Ri = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      Qi = new Map,
      Ui = function(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!II) return !1;
        const iI = function(II, JI) {
            let iI = "";
            for (let pI = 0; JI.length > pI; pI++) {
              const II = JI[pI];
              iI += II.length + ":" + II
            }
            return II.length + ":" + II + "|" + JI.length + ":" + iI
          }(II, JI),
          pI = Qi.get(iI);
        if (void 0 !== pI) return pI;
        const rI = II.toLowerCase(),
          mI = Ri.concat(JI).some((II => -1 !== rI.indexOf(II.toLowerCase())));
        return 256 > Qi.size || Qi.clear(), Qi.set(iI, mI), mI
      };

    function li(II, JI, iI, pI, rI) {
      return JI > iI && (pI.warn("min cannot be greater than max."), JI = iI), Vi(II) ? II > iI ? (pI.warn(" cannot be  greater than max: " + iI + ". Using max value instead."), iI) : JI > II ? (pI.warn(" cannot be less than min: " + JI + ". Using min value instead."), JI) : II : (pI.warn(" must be a number. using max or fallback. max: " + iI + ", fallback: " + rI), li(null != rI ? rI : iI, JI, iI, pI))
    }
    var vi = class {
      constructor(II) {
        this._buckets = {}, this._onBucketRateLimited = II._onBucketRateLimited, this._bucketSize = li(II.bucketSize, 0, 100, II._logger), this._refillRate = li(II.refillRate, 0, this._bucketSize, II._logger), this._refillInterval = li(II.refillInterval, 0, 864e5, II._logger)
      }
      _applyRefill(II, JI) {
        const iI = Math.floor((JI - II.lastAccess) / this._refillInterval);
        iI > 0 && (II.tokens = Math.min(II.tokens + iI * this._refillRate, this._bucketSize), II.lastAccess = II.lastAccess + iI * this._refillInterval)
      }
      consumeRateLimit(II) {
        var JI;
        const iI = Date.now(),
          pI = String(II);
        let rI = this._buckets[pI];
        return rI ? this._applyRefill(rI, iI) : (rI = {
          tokens: this._bucketSize,
          lastAccess: iI
        }, this._buckets[pI] = rI), 0 === rI.tokens || (rI.tokens--, 0 === rI.tokens && (null === (JI = this._onBucketRateLimited) || void 0 === JI || JI.call(this, II)), 0 === rI.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const zi = "Mobile",
      Bi = "Android",
      Ip = "Tablet",
      Jp = "Android Tablet",
      ip = "iPad",
      pp = "Apple Watch",
      rp = "Safari",
      mp = "BlackBerry",
      Ep = "Samsung Internet",
      gp = "Chrome",
      wp = "Chrome iOS",
      Mp = "Internet Explorer",
      xp = "Internet Explorer Mobile",
      kp = "Opera",
      ep = "Microsoft Edge",
      Pp = "Firefox",
      Dp = "Firefox iOS",
      Lp = "Nintendo",
      Xp = "PlayStation",
      Hp = "Xbox",
      qp = "Android Mobile",
      hp = "Mobile Safari",
      Zp = "Windows",
      Kp = "Windows Phone",
      yp = "Nokia",
      cp = "Ouya",
      np = "Generic " + zi.toLowerCase(),
      Cp = "Generic " + Ip.toLowerCase(),
      Fp = "Konqueror",
      Np = "Oculus Browser",
      Ap = "Vivaldi",
      Vp = "Yandex",
      bp = "Whale",
      Wp = "DuckDuckGo",
      Gp = "Pale Moon",
      jp = "Waterfox",
      op = "Brave",
      fp = "Claude",
      sp = "Codex",
      tp = "ChatGPT",
      Sp = "Google Search App",
      Tp = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      dp = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      ap = new RegExp(Hp, "i"),
      Op = new RegExp("PlayStation \\w+", "i"),
      Yp = new RegExp("Nintendo \\w+", "i"),
      Rp = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      Qp = {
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
      Up = function(II, JI, iI, pI) {
        JI = JI || "";
        const rI = function(II) {
          return (null == II ? void 0 : II.brave) ? op : null
        }(iI);
        return rI || ((null == pI ? void 0 : pI.detectGoogleSearchApp) && ei(II, "GSA/") ? Sp : ei(II, " OPR/") && ei(II, "Mini") ? "Opera Mini" : ei(II, " OPR/") ? kp : Rp.test(II) ? mp : ei(II, "IEMobile") || ei(II, "WPDesktop") ? xp : ei(II, "OculusBrowser") ? Np : ei(II, "SamsungBrowser") ? Ep : ei(II, "Edge") || ei(II, "Edg/") ? ep : ei(II, "Vivaldi/") ? Ap : ei(II, "YaBrowser/") ? Vp : ei(II, "Whale/") ? bp : ei(II, "DuckDuckGo/") || ei(II, "Ddg/") ? Wp : ei(II, "Claude/") ? fp : ei(II, "Codex/") ? sp : ei(II, "ChatGPT/") ? tp : ei(II, "FBIOS") ? "Facebook Mobile" : ei(II, "UCWEB") || ei(II, "UCBrowser") ? "UC Browser" : ei(II, "CriOS") ? wp : ei(II, "CrMo") || ei(II, gp) ? gp : ei(II, Bi) && ei(II, rp) ? qp : ei(II, "FxiOS") ? Dp : ei(II.toLowerCase(), Fp.toLowerCase()) ? Fp : ei(II, "Brave/") ? op : ((II, JI) => JI && ei(JI, "Apple") || function(II) {
          return ei(II, rp) && !ei(II, gp) && !ei(II, Bi)
        }(II))(II, JI) ? ei(II, zi) ? hp : rp : ei(II, "PaleMoon/") ? Gp : ei(II, "Waterfox/") ? jp : ei(II, Pp) ? Pp : ei(II, "MSIE") || ei(II, "Trident/") ? Mp : ei(II, "Gecko") ? Pp : "")
      },
      lp = {
        [xp]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [ep]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [gp]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [wp]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [rp]: [Tp],
        [hp]: [Tp],
        [kp]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [Pp]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [Dp]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [Fp]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [mp]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), Tp],
        [qp]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [Ep]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [Np]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [Ap]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [Vp]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [bp]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [op]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [fp]: [dp],
        [sp]: [dp],
        [tp]: [dp],
        [Wp]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [Gp]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [jp]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [Sp]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [Mp]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      vp = function(II, JI, iI, pI) {
        const rI = Up(II, JI, iI, pI),
          mI = lp[rI];
        if (ni(mI)) return null;
        for (let EI = 0; mI.length > EI; EI++) {
          const JI = II.match(mI[EI]);
          if (JI) return parseFloat(JI[JI.length - 2])
        }
        return null
      },
      zp = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), II => [Hp, II && II[1] || ""]],
        [new RegExp(Lp, "i"), [Lp, ""]],
        [new RegExp(Xp, "i"), [Xp, ""]],
        [Rp, [mp, ""]],
        [new RegExp(Zp, "i"), (II, JI) => {
          if (/Phone/.test(JI) || /WPDesktop/.test(JI)) return [Kp, ""];
          if (new RegExp(zi).test(JI) && !/IEMobile\b/.test(JI)) return ["Windows Mobile", ""];
          const iI = /Windows NT ([0-9.]+)/i.exec(JI);
          if (iI && iI[1]) {
            let II = Qp[iI[1]] || "";
            return /arm/i.test(JI) && (II = "RT"), [Zp, II]
          }
          return [Zp, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, II => II && II[3] ? ["iOS", [II[3], II[4], II[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, II => {
          let JI = "";
          return II && II.length >= 3 && (JI = ni(II[2]) ? II[3] : II[2]), ["watchOS", JI]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), II => II && II[2] ? [Bi, [II[2], II[3], II[4] || "0"].join(".")] : [Bi, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, II => {
          const JI = ["Mac OS X", ""];
          return II && II[1] && (JI[1] = [II[1], II[2], II[3] || "0"].join(".")), JI
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      Bp = function(II) {
        for (let JI = 0; zp.length > JI; JI++) {
          const [iI, pI] = zp[JI], rI = iI.exec(II), mI = rI && (Ki(pI) ? pI(rI, II) : pI);
          if (mI) return mI
        }
        return ["", ""]
      },
      Ir = function(II) {
        return Yp.test(II) ? Lp : Op.test(II) ? Xp : ap.test(II) ? Hp : new RegExp(cp, "i").test(II) ? cp : new RegExp("(Windows Phone|WPDesktop)", "i").test(II) ? Kp : /iPad/.test(II) ? ip : /iPod/.test(II) ? "iPod Touch" : /iPhone/.test(II) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(II) ? pp : Rp.test(II) ? mp : /(kobo)\s(ereader|touch)/i.test(II) ? "Kobo" : new RegExp(yp, "i").test(II) ? yp : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(II) || /(kf[a-z]+)( bui|\)).+silk\//i.test(II) ? "Kindle Fire" : /(Android|ZTE)/i.test(II) ? new RegExp(zi).test(II) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(II) || /pixel[\daxl ]{1,6}/i.test(II) && !/pixel c/i.test(II) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(II) || /lmy47v/i.test(II) && !/QTAQZ3/i.test(II) ? Bi : Jp : new RegExp("(pda|Mobile)", "i").test(II) ? np : new RegExp(Ip, "i").test(II) && !new RegExp("Tablet pc", "i").test(II) ? Cp : ""
      },
      Jr = function(II, JI) {
        var iI;
        const pI = Ir(II);
        return pI === ip || pI === Jp || "Kobo" === pI || "Kindle Fire" === pI || pI === Cp ? Ip : pI === Lp || pI === Hp || pI === Xp || pI === cp ? "Console" : pI === pp ? "Wearable" : pI ? zi : "Android" === (null == JI ? void 0 : JI.userAgentDataPlatform) && (null !== (iI = null == JI ? void 0 : JI.maxTouchPoints) && void 0 !== iI ? iI : 0) > 0 ? 600 > Math.min(null !== (rI = null == JI ? void 0 : JI.screenWidth) && void 0 !== rI ? rI : 0, null !== (mI = null == JI ? void 0 : JI.screenHeight) && void 0 !== mI ? mI : 0) / (null !== (EI = null == JI ? void 0 : JI.devicePixelRatio) && void 0 !== EI ? EI : 1) ? zi : Ip : "Desktop";
        var rI, mI, EI
      },
      ir = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      pr = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", ir],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", ir],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", ir],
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
      rr = "[Truncated]",
      mr = "[Unserializable]";

    function Er(II) {
      let JI = "";
      for (let iI = 0; II.length > iI; iI++) {
        const pI = II.charCodeAt(iI);
        if (55296 > pI || pI > 56319) JI += 56320 > pI || pI > 57343 ? II[iI] : "\ufffd";
        else {
          const pI = II.charCodeAt(iI + 1);
          56320 > pI || pI > 57343 ? JI += "\ufffd" : (JI += II[iI] + II[iI + 1], iI++)
        }
      }
      return JI
    }

    function gr(II, JI) {
      if (!JI) return II;
      let iI = [];
      try {
        iI = Object.keys(JI)
      } catch (II) {
        iI = []
      }
      for (const pI of iI) {
        let iI;
        try {
          iI = JI[pI]
        } catch (II) {
          iI = mr
        }
        Object.defineProperty(II, pI, {
          value: iI,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return II
    }
    Date, Date;
    const wr = 3e5;
    var Mr = class {
      record(II) {
        if ("too-large" === II.kind) return;
        if ("retry-later" !== II.kind) return void this.reset();
        if (!II.retryAfterMs) return;
        const JI = this.isOpen(),
          iI = Date.now(),
          pI = Math.min(II.retryAfterMs, wr);
        if (!JI) return this._installedAt = iI, void(this._until = iI + pI);
        this._until = Math.max(this._until, Math.min(iI + pI, this._installedAt + wr))
      }
      remainingMs() {
        const II = Date.now();
        if (this._installedAt - 5e3 > II) return this.reset(), 0;
        const JI = Math.min(wr, Math.max(0, this._until - II));
        return 0 === JI && this.reset(), JI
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
    const ur = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function xr(II, JI) {
      return "string" == typeof(iI = II) && ur.test(iI) ? II : JI();
      var iI
    }

    function kr(II, JI) {
      const iI = new Error(JI);
      try {
        Object.defineProperty(iI, "name", {
          value: II,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (II) {}
      return iI
    }

    function er(II) {
      return II ? II.split("#")[0] : II
    }

    function Pr(II) {
      try {
        return II()
      } catch (II) {
        return
      }
    }

    function Dr(II, JI) {
      const iI = setTimeout(II, JI);
      return null != iI && iI.unref && (null == iI || iI.unref()), iI
    }

    function Lr(II, JI, iI) {
      return Xr.apply(this, arguments)
    }

    function Xr() {
      return (Xr = Yi((function*(II, JI, iI) {
        let pI;
        try {
          return yield Promise.race([II, new Promise(((II, rI) => {
            pI = Dr((() => {
              try {
                null == iI || iI(), II()
              } catch (II) {
                rI(II)
              }
            }), JI)
          }))])
        } finally {
          clearTimeout(pI)
        }
      }))).apply(this, arguments)
    }

    function Hr(II) {
      return Hr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, Hr(II)
    }

    function qr(II, JI, iI) {
      return (JI = function(II) {
        var JI = function(II) {
          if ("object" != Hr(II) || !II) return II;
          var JI = II[Symbol.toPrimitive];
          if (void 0 !== JI) {
            var iI = JI.call(II, "string");
            if ("object" != Hr(iI)) return iI;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(II)
        }(II);
        return "symbol" == Hr(JI) ? JI : JI + ""
      }(JI)) in II ? Object.defineProperty(II, JI, {
        value: iI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[JI] = iI, II
    }

    function hr(II, JI) {
      var iI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var pI = Object.getOwnPropertySymbols(II);
        JI && (pI = pI.filter((function(JI) {
          return Object.getOwnPropertyDescriptor(II, JI).enumerable
        }))), iI.push.apply(iI, pI)
      }
      return iI
    }

    function Zr(II) {
      for (var JI = 1; arguments.length > JI; JI++) {
        var iI = null != arguments[JI] ? arguments[JI] : {};
        JI % 2 ? hr(Object(iI), !0).forEach((function(JI) {
          qr(II, JI, iI[JI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(iI)) : hr(Object(iI)).forEach((function(JI) {
          Object.defineProperty(II, JI, Object.getOwnPropertyDescriptor(iI, JI))
        }))
      }
      return II
    }
    let Kr, yr, cr, nr;

    function Cr(II) {
      var JI;
      const iI = globalThis._posthogChunkIds,
        pI = globalThis._debugIds;
      if (!iI && !pI) return;
      const rI = iI ? Object.keys(iI) : [],
        mI = pI ? Object.keys(pI) : [];
      if (nr && Fr(iI, rI, yr) && Fr(pI, mI, cr)) return nr;
      yr = iI ? Zr({}, iI) : void 0, cr = pI ? Zr({}, pI) : void 0, nr = {}, null !== (JI = Kr) && void 0 !== JI || (Kr = {});
      const EI = (JI, iI) => {
        for (const rI of JI) {
          const JI = iI[rI];
          if (!JI) continue;
          const mI = null == Kr ? void 0 : Kr[rI];
          if (mI) {
            nr[mI] = JI;
            continue
          }
          const EI = II(rI);
          for (let II = EI.length - 1; II >= 0; II--) {
            var pI;
            const iI = null === (pI = EI[II]) || void 0 === pI ? void 0 : pI.filename;
            if (iI) {
              nr[iI] = JI, Kr[rI] = iI;
              break
            }
          }
        }
      };
      return pI && EI(mI, pI), iI && EI(rI, iI), nr
    }

    function Fr(II, JI, iI) {
      return II && iI ? JI.length === Object.keys(iI).length && JI.every((JI => II[JI] === iI[JI])) : II === iI
    }
    var Nr = class {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = II, this.stackParser = JI, this.modifiers = iI
      }
      buildFromUnknown(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const iI = JI && JI.mechanism || {
            handled: !0,
            type: "generic"
          },
          pI = this.buildCoercingContext(iI, JI, 0).apply(II),
          rI = this.buildParsingContext(JI),
          mI = this.parseStacktrace(pI, rI);
        return {
          $exception_list: this.convertToExceptionList(mI, iI),
          $exception_level: "error"
        }
      }
      modifyFrames(II) {
        var JI = this;
        return Yi((function*() {
          for (const iI of II) iI.stacktrace && iI.stacktrace.frames && Zi(iI.stacktrace.frames) && (iI.stacktrace.frames = yield JI.applyModifiers(iI.stacktrace.frames));
          return II
        }))()
      }
      coerceFallback(II) {
        var JI;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (JI = II.syntheticException) || void 0 === JI ? void 0 : JI.stack,
          synthetic: !0
        }
      }
      parseStacktrace(II, JI) {
        var iI;
        let pI, rI;
        if (null != II.cause && (pI = this.parseStacktrace(II.cause, JI)), "" != II.stack && null != II.stack) try {
          rI = this.applyChunkIds(this.stackParser(II.stack, II.synthetic ? JI.skipFirstLines : 0), JI.chunkIdMap)
        } catch (II) {}
        return Zr(Zr({}, II), {}, {
          cause: pI,
          stack: rI,
          errors: null === (iI = II.errors) || void 0 === iI ? void 0 : iI.map((II => this.parseStacktrace(II, JI)))
        })
      }
      applyChunkIds(II, JI) {
        return II.map((II => (II.filename && JI && (II.chunk_id = JI[II.filename]), II)))
      }
      applyCoercers(II, JI) {
        for (const iI of this.coercers)
          if (iI.match(II)) return iI.coerce(II, JI);
        return this.coerceFallback(JI)
      }
      applyModifiers(II) {
        var JI = this;
        return Yi((function*() {
          let iI = II;
          for (const II of JI.modifiers) iI = yield II(iI);
          return iI
        }))()
      }
      convertToExceptionList(II, JI) {
        const iI = [],
          pI = (II, rI, mI) => {
            var EI;
            const gI = iI.length,
              wI = void 0 === rI ? Zr(Zr({
                type: "string" == typeof JI.type && JI.type.length > 0 ? JI.type : "generic"
              }, "boolean" == typeof JI.handled ? {
                handled: JI.handled
              } : void 0 === JI.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof JI.synthetic ? JI.synthetic : II.synthetic,
                exception_id: gI
              }) : {
                type: "chained",
                source: mI,
                synthetic: II.synthetic,
                exception_id: gI,
                parent_id: rI
              },
              MI = {
                type: II.type,
                value: II.value,
                mechanism: wI
              };
            II.stack && (MI.stacktrace = {
              type: "raw",
              frames: II.stack
            }), iI.push(MI), II.cause && pI(II.cause, gI, "cause");
            for (const JI of null !== (EI = II.errors) && void 0 !== EI ? EI : []) pI(JI, gI, "member")
          };
        return pI(II), iI
      }
      buildParsingContext(II) {
        var JI;
        return {
          chunkIdMap: Cr(this.stackParser),
          skipFirstLines: null !== (JI = II.skipFirstLines) && void 0 !== JI ? JI : 1
        }
      }
      getAggregateErrors(II) {
        try {
          if (si(II)) {
            let iI = Object.getPrototypeOf(II);
            for (let pI = 0; iI && 100 > pI; pI++) {
              var JI;
              const pI = null === (JI = Object.getOwnPropertyDescriptor(iI, "constructor")) || void 0 === JI ? void 0 : JI.value;
              if ("function" == typeof pI && "AggregateError" === pI.name) {
                const JI = II.errors;
                return Zi(JI) ? JI : void 0
              }
              iI = Object.getPrototypeOf(iI)
            }
          }
        } catch (II) {}
      }
      buildCoercingContext(II, JI) {
        var iI = this;
        let pI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          rI = 0,
          mI = 0,
          EI = !1;
        const gI = new Set,
          wI = [],
          MI = {},
          uI = function(II, JI) {
            let pI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const uI = xI(JI, pI),
              kI = uI.apply;
            if (uI.apply = JI => {
                wI.push(II);
                try {
                  return kI(JI)
                } finally {
                  wI.pop()
                }
              }, pI > 4 || pI > 0 && -1 !== wI.indexOf(II)) return iI.coerceFallback(uI);
            const eI = "object" == typeof II && null !== II || "function" == typeof II;
            if (0 === pI && rI >= 50 || eI && gI.has(II)) return;
            eI && gI.add(II), 0 === pI && rI++;
            const PI = iI.getAggregateErrors(II);
            let DI, LI;
            EI || (EI = !!PI);
            try {
              if (DI = iI.applyCoercers(II, uI), !DI) throw MI
            } catch (II) {
              if (II === MI) return void(0 === pI && rI--);
              if (!EI) throw II;
              DI = iI.coerceFallback(uI)
            }
            if (!PI || rI >= 50) return DI;
            try {
              LI = PI.length
            } catch (II) {
              return DI
            }
            if (!Number.isInteger(LI) || 0 > LI || LI > 4294967295) return DI;
            const XI = [];
            for (let EI = 0; 50 > rI && 1e3 > mI && LI > EI; EI++) {
              let pI;
              mI++;
              try {
                pI = uI.next(PI[EI])
              } catch (II) {
                rI++, pI = iI.coerceFallback(xI(JI + 1))
              }
              pI && XI.push(pI)
            }
            return Zr(Zr({}, DI), {}, {
              errors: XI
            })
          },
          xI = function(iI) {
            let pI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return Zr(Zr({}, JI), {}, {
              syntheticException: 0 == iI ? JI.syntheticException : void 0,
              mechanism: 0 == iI ? II : {},
              apply(II) {
                const JI = uI(II, iI, pI + 1);
                if (!JI) throw MI;
                return JI
              },
              next: II => uI(II, iI + 1)
            })
          },
          kI = xI(pI);
        return Zr(Zr({}, kI), {}, {
          apply: II => {
            var JI;
            return null !== (JI = uI(II, pI)) && void 0 !== JI ? JI : this.coerceFallback(kI)
          }
        })
      }
    };
    const Ar = /^([a-z][a-z0-9.+-]+):/i,
      Vr = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function br(II) {
      if (!II || "<anonymous>" === II) return !1;
      const JI = Ar.exec(II);
      return !JI || Vr.includes(JI[1].toLowerCase())
    }

    function Wr(II, JI, iI, pI, rI) {
      const mI = {
        platform: II,
        filename: JI,
        function: "<anonymous>" === iI ? "?" : iI,
        in_app: br(JI)
      };
      return ni(pI) || (mI.lineno = pI), ni(rI) || (mI.colno = rI), mI
    }
    const Gr = (II, JI) => {
        const iI = -1 !== II.indexOf("safari-extension"),
          pI = -1 !== II.indexOf("safari-web-extension");
        return iI || pI ? [-1 !== II.indexOf("@") ? II.split("@")[0] : "?", iI ? `safari-extension:${JI}` : `safari-web-extension:${JI}`] : [II, JI]
      },
      jr = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      or = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      fr = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      sr = (II, JI) => {
        const iI = jr.exec(II);
        if (iI) {
          const [, II, pI, rI] = iI;
          return Wr(JI, II, "?", +pI, +rI)
        }
        const pI = or.exec(II);
        if (pI) {
          if (pI[2] && 0 === pI[2].indexOf("eval")) {
            const II = fr.exec(pI[2]);
            II && (pI[2] = II[1], pI[3] = II[2], pI[4] = II[3])
          }
          const [II, iI] = Gr(pI[1] || "?", pI[2]);
          return Wr(JI, iI, II, pI[3] ? +pI[3] : void 0, pI[4] ? +pI[4] : void 0)
        }
      },
      tr = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      Sr = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      Tr = (II, JI) => {
        const iI = tr.exec(II);
        if (iI) {
          if (iI[3] && iI[3].indexOf(" > eval") > -1) {
            const II = Sr.exec(iI[3]);
            II && (iI[1] = iI[1] || "eval", iI[3] = II[1], iI[4] = II[2], iI[5] = "")
          }
          let II = iI[3],
            pI = iI[1] || "?";
          return [pI, II] = Gr(pI, II), Wr(JI, II, pI, iI[4] ? +iI[4] : void 0, iI[5] ? +iI[5] : void 0)
        }
      },
      dr = /\(error: (.*)\)/;

    function ar(II, JI) {
      return II.filename === JI.filename && II.function === JI.function && II.module === JI.module && II.lineno === JI.lineno && II.colno === JI.colno
    }

    function Or(II) {
      for (let JI = 1; 10 >= JI; JI++) {
        const iI = II.length - 2 * JI;
        if (0 > iI) break;
        let pI = !0;
        for (let rI = 0; JI > rI; rI++)
          if (!ar(II[iI + rI], II[iI + JI + rI])) {
            pI = !1;
            break
          } if (pI) {
          for (let pI = 0; JI > pI; pI++) II[iI + pI] = II[iI + JI + pI];
          return II.length = iI + JI, {
            start: iI,
            length: JI
          }
        }
      }
    }

    function Yr(II, JI) {
      const iI = JI.start + JI.length,
        pI = Qr(II, JI);
      pI && II.splice(iI + pI === II.length ? iI : JI.start, pI)
    }

    function Rr(II, JI) {
      let iI = JI.start;
      for (; iI > 0 && ar(II[iI - 1], II[iI - 1 + JI.length]);) iI--;
      return JI.start - iI
    }

    function Qr(II, JI) {
      const iI = JI.start + JI.length;
      let pI = iI;
      for (; II.length > pI && ar(II[pI], II[pI - JI.length]);) pI++;
      return pI - iI
    }

    function Ur(II, JI) {
      const iI = JI[0];
      let pI = II.length - (iI ? Rr(II, iI) : 0);
      for (const rI of JI) pI -= Qr(II, rI);
      return pI
    }

    function lr(II, JI, iI) {
      for (let pI = 0; II.length > pI; pI++) {
        const rI = II[(JI + pI) % II.length],
          mI = II[(iI + pI) % II.length];
        if (rI !== mI) return mI > rI
      }
      return !1
    }
    var vr = class {
        match(II) {
          return this.isDOMException(II) || this.isDOMError(II)
        }
        coerce(II, JI) {
          const iI = Ci(II.stack);
          return {
            type: this.getType(II),
            value: this.getValue(II),
            stack: iI ? II.stack : void 0,
            cause: II.cause ? JI.next(II.cause) : void 0,
            synthetic: !1
          }
        }
        getType(II) {
          return this.isDOMError(II) ? "DOMError" : "DOMException"
        }
        getValue(II) {
          const JI = II.name || (this.isDOMError(II) ? "DOMError" : "DOMException");
          return II.message ? `${JI}: ${II.message}` : JI
        }
        isDOMException(II) {
          return fi(II, "DOMException")
        }
        isDOMError(II) {
          return fi(II, "DOMError")
        }
      },
      zr = class {
        match(II) {
          return si(II)
        }
        coerce(II, JI) {
          var iI;
          const pI = this.getStack(II),
            rI = void 0 === pI ? null === (iI = JI.syntheticException) || void 0 === iI ? void 0 : iI.stack : void 0,
            mI = !!rI;
          return {
            type: this.getType(II),
            value: this.getMessage(II, JI),
            stack: null != pI ? pI : rI,
            cause: II.cause ? JI.next(II.cause) : void 0,
            synthetic: mI
          }
        }
        getType(II) {
          return II.name || II.constructor.name
        }
        getMessage(II, JI) {
          const iI = II.message;
          return String(iI.error && "string" == typeof iI.error.message ? iI.error.message : iI)
        }
        getStack(II) {
          try {
            const JI = II.stacktrace;
            if ("string" == typeof JI && JI.length > 0) return JI;
            const iI = II.stack;
            return "string" == typeof iI && iI.length > 0 ? iI : void 0
          } catch (II) {
            return
          }
        }
      },
      Br = class {
        match(II) {
          return !!fi(II, "ErrorEvent") && (null != II.error || this._hasUsableMessage(II))
        }
        coerce(II, JI) {
          var iI;
          if (null != II.error) return JI.apply(II.error);
          const pI = JI.apply(II.message);
          return Zr(Zr({}, pI), {}, {
            stack: null !== (iI = this._buildLocationStack(II)) && void 0 !== iI ? iI : pI.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(II) {
          return Ci(II.message) && II.message.length > 0
        }
        _buildLocationStack(II) {
          var JI, iI;
          const pI = II,
            rI = null !== (JI = pI.lineno) && void 0 !== JI ? JI : 0,
            mI = null !== (iI = pI.colno) && void 0 !== iI ? iI : 0;
          if (Ci(pI.filename) && 0 !== pI.filename.length && 0 !== rI) return `Error\n    at ${pI.filename}:${rI}:${mI}`
        }
      };
    const Im = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var Jm = class {
      match(II) {
        return "string" == typeof II
      }
      coerce(II, JI) {
        var iI;
        const [pI, rI] = this.getInfos(II);
        return {
          type: null != pI ? pI : "Error",
          value: null != rI ? rI : II,
          stack: null === (iI = JI.syntheticException) || void 0 === iI ? void 0 : iI.stack,
          synthetic: !0
        }
      }
      getInfos(II) {
        let JI = "Error",
          iI = II;
        const pI = II.match(Im);
        return pI && (JI = pI[1], iI = pI[2]), [JI, iI]
      }
    };
    const im = ["fatal", "error", "warning", "log", "info", "debug"];

    function pm(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const iI = Object.keys(II);
      if (iI.sort(), !iI.length) return "[object has no keys]";
      for (let pI = iI.length; pI > 0; pI--) {
        const II = iI.slice(0, pI).join(", ");
        if (JI >= II.length) return pI === iI.length ? II : II.length > JI ? `${II.slice(0,JI)}...` : II
      }
      return ""
    }
    var rm = class {
        match(II) {
          return "object" == typeof II && null !== II
        }
        coerce(II, JI) {
          var iI, pI;
          const rI = this.getErrorPropertyFromObject(II);
          return rI ? JI.apply(rI) : {
            type: this.getType(II),
            value: this.getValue(II),
            stack: null !== (iI = this.getStack(II)) && void 0 !== iI ? iI : null === (pI = JI.syntheticException) || void 0 === pI ? void 0 : pI.stack,
            level: this.isSeverityLevel(II.level) ? II.level : "error",
            synthetic: !0
          }
        }
        getType(II) {
          if (ti(II)) return II.constructor.name;
          const JI = "name" in II ? II.name : void 0;
          return Ci(JI) && !Fi(JI) ? JI : "Error"
        }
        getValue(II) {
          if ("name" in II && "string" == typeof II.name) {
            let JI = `'${II.name}' captured as exception`;
            return "message" in II && "string" == typeof II.message && (JI += ` with message: '${II.message}'`), JI
          }
          if ("message" in II && "string" == typeof II.message) return II.message;
          const JI = this.getObjectClassName(II);
          return `${JI&&"Object"!==JI?`'${JI}'`:"Object"} captured as exception with keys: ${pm(II)}`
        }
        isSeverityLevel(II) {
          return Ci(II) && !Fi(II) && im.indexOf(II) >= 0
        }
        getStack(II) {
          try {
            return Ci(II.stacktrace) && II.stacktrace.length > 0 ? II.stacktrace : Ci(II.stack) && II.stack.length > 0 ? II.stack : void 0
          } catch (II) {
            return
          }
        }
        getErrorPropertyFromObject(II) {
          for (const JI in II)
            if ({}.hasOwnProperty.call(II, JI)) {
              const iI = II[JI];
              if (si(iI)) return iI
            }
        }
        getObjectClassName(II) {
          try {
            const JI = Object.getPrototypeOf(II);
            return JI ? JI.constructor.name : void 0
          } catch (II) {
            return
          }
        }
      },
      mm = class {
        match(II) {
          return ti(II)
        }
        coerce(II, JI) {
          var iI;
          const pI = II.constructor.name;
          return {
            type: pI,
            value: `${pI} captured as exception with keys: ${pm(II)}`,
            stack: null === (iI = JI.syntheticException) || void 0 === iI ? void 0 : iI.stack,
            synthetic: !0
          }
        }
      },
      Em = class {
        match(II) {
          return oi(II)
        }
        coerce(II, JI) {
          var iI;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(II)}`,
            stack: null === (iI = JI.syntheticException) || void 0 === iI ? void 0 : iI.stack,
            synthetic: !0
          }
        }
      },
      gm = class {
        match(II) {
          return fi(II, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(II)
        }
        isCustomEventWrappingRejection(II) {
          if (!ti(II)) return !1;
          try {
            const JI = II.detail;
            return null != JI && "object" == typeof JI && "reason" in JI
          } catch (II) {
            return !1
          }
        }
        coerce(II, JI) {
          var iI;
          const pI = this.getUnhandledRejectionReason(II);
          return oi(pI) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(pI)}`,
            stack: null === (iI = JI.syntheticException) || void 0 === iI ? void 0 : iI.stack,
            synthetic: !0
          } : JI.apply(pI)
        }
        getUnhandledRejectionReason(II) {
          try {
            if ("reason" in II) return II.reason;
            if ("detail" in II && null != II.detail && "object" == typeof II.detail && "reason" in II.detail) return II.detail.reason
          } catch (II) {}
          return II
        }
      };
    const wm = "$message",
      Mm = "$timestamp",
      um = new Set([wm, Mm]),
      xm = {
        enabled: !0,
        max_bytes: 32768
      };

    function km(II) {
      var JI;
      return II ? {
        enabled: null !== (JI = II.enabled) && void 0 !== JI ? JI : xm.enabled,
        max_bytes: Pm(II.max_bytes, xm.max_bytes)
      } : Zr({}, xm)
    }
    var em = class {
      constructor(II) {
        this._entries = [], this._totalBytes = 0, this._config = km(II)
      }
      setConfig(II) {
        this._config = km(II), this._trimToMaxBytes()
      }
      add(II) {
        const JI = function(II) {
          let JI;
          try {
            JI = Li(II)
          } catch (II) {
            return
          }
          try {
            const II = JSON.parse(JI);
            if (!yi(II)) return;
            const iI = II,
              pI = iI[wm],
              rI = iI[Mm];
            if (!Ci(pI) || 0 === pI.trim().length) return;
            if (!Ci(rI) && !Vi(rI)) return;
            return {
              step: iI,
              json: JI
            }
          } catch (II) {
            return
          }
        }(II);
        if (!JI) return;
        const iI = function(II) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(II).length;
          const JI = encodeURIComponent(II);
          let iI = 0;
          for (let pI = 0; JI.length > pI; pI++) "%" === JI[pI] ? (iI += 1, pI += 2) : iI += 1;
          return iI
        }(JI.json);
        iI > this._config.max_bytes || (this._entries.push({
          step: JI.step,
          bytes: iI
        }), this._totalBytes += iI, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((II => II.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const II = this._entries.shift();
          II && (this._totalBytes -= II.bytes)
        }
      }
    };

    function Pm(II, JI) {
      if (!Vi(II) || 1 / 0 === II || -1 / 0 === II) return JI;
      const iI = Math.floor(II);
      return 0 > iI ? JI : iI
    }
    const Dm = II => {
      if ("string" != typeof II) return II;
      try {
        return JSON.parse(II)
      } catch (rI) {
        return II
      }
    };

    function Lm(II) {
      return "string" == typeof II || II
    }

    function Xm(II) {
      return "string" == typeof II ? II : void 0
    }
    const Hm = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      qm = "NativeGzipValidationError",
      hm = II => II.length >= 2 && 31 === II[0] && 139 === II[1],
      Zm = (II, JI) => II === ui.GZipJS || JI === ui.GZipJS || "gzip" === JI,
      Km = II => !(!II || "object" != typeof II) && "NotReadableError" === ("name" in II ? String(II.name) : "");
    let ym;
    const cm = II => {
        throw kr(qm, `Native gzip produced invalid output: ${II}`)
      },
      nm = (Cm = Yi((function*(II, JI) {
        18 > II.size && cm("too-short");
        const iI = new Uint8Array(yield II.slice(0, 10).arrayBuffer());
        hm(iI) && 8 === iI[2] || cm("invalid-header");
        const pI = new DataView(yield II.slice(II.size - 8).arrayBuffer());
        pI.getUint32(0, !0) !== (II => {
          const JI = (() => {
            if (ym) return ym;
            ym = [];
            for (let II = 0; 256 > II; II++) {
              let JI = II;
              for (let II = 0; 8 > II; II++) JI = 1 & JI ? 3988292384 ^ JI >>> 1 : JI >>> 1;
              ym[II] = JI >>> 0
            }
            return ym
          })();
          let iI = 4294967295;
          for (let pI = 0; II.length > pI; pI++) iI = JI[255 & (iI ^ II[pI])] ^ iI >>> 8;
          return (4294967295 ^ iI) >>> 0
        })(JI) && cm("invalid-crc");
        const rI = JI.length >>> 0;
        pI.getUint32(4, !0) !== rI && cm("invalid-size")
      })), function(II, JI) {
        return Cm.apply(this, arguments)
      });
    var Cm;

    function Fm() {
      return Fm = Yi((function*(II) {
        let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          iI = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const JI = (new TextEncoder).encode(II),
            iI = new globalThis.CompressionStream("gzip"),
            rI = iI.writable.getWriter(),
            mI = rI.write(JI).then((() => rI.close())).catch((pI = Yi((function*(II) {
              try {
                yield rI.abort(II)
              } catch (II) {}
              throw II
            })), function(II) {
              return pI.apply(this, arguments)
            })),
            EI = new Response(iI.readable).blob(),
            [gI] = yield Promise.all([EI, mI]);
          return yield nm(gI, JI), gI
        } catch (II) {
          if (null == iI ? void 0 : iI.rethrow) throw II;
          return JI && console.error("Failed to gzip compress data", II), null
        }
        var pI
      })), Fm.apply(this, arguments)
    }

    function Nm(II, JI) {
      if (null == II) return {};
      var iI, pI, rI = function(II, JI) {
        if (null == II) return {};
        var iI = {};
        for (var pI in II)
          if ({}.hasOwnProperty.call(II, pI)) {
            if (JI.includes(pI)) continue;
            iI[pI] = II[pI]
          } return iI
      }(II, JI);
      if (Object.getOwnPropertySymbols) {
        var mI = Object.getOwnPropertySymbols(II);
        for (pI = 0; mI.length > pI; pI++) JI.includes(iI = mI[pI]) || {}.propertyIsEnumerable.call(II, iI) && (rI[iI] = II[iI])
      }
      return rI
    }
    const Am = "[redacted]",
      Vm = /^[A-Za-z0-9+/\n\r]+=*$/,
      bm = /^[A-Za-z0-9_-]+={0,2}$/,
      Wm = /[-_]/,
      Gm = /^data:[^,\s]*;base64,/i,
      jm = /^[A-Za-z0-9+/_-]+={0,2}$/,
      om = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      fm = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      sm = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      tm = /[\s<>"]/,
      Sm = new RegExp(sm.source, "i"),
      Tm = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      dm = new RegExp(`^${Tm.source}`, "i"),
      am = new RegExp(Tm.source, "gi"),
      Om = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      Ym = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      Rm = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      Qm = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      Um = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      lm = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      zm = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      Bm = /\b\d(?:[ ./-]?\d){12,}\b/g,
      IE = /\d+/g,
      JE = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      iE = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function pE(II) {
      return function(II) {
        return fm.test(II)
      }(II) || Om.test(II) || Ym.test(II)
    }

    function rE(II) {
      return II.split("&", 129).length > 128
    }

    function mE(II, JI, iI) {
      return pE(II) || JI.includes(";") && function(II) {
        return II.split(";").some((II => pE(II.split("=", 1)[0])))
      }(JI) ? Am : Sm.test(JI) ? iI ? xE(JI, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : Am : JI
    }

    function EE(II, JI) {
      const iI = new URLSearchParams;
      let pI = !1,
        rI = !1;
      for (const [mI, EI] of new URLSearchParams(II)) {
        const II = kE(mI),
          gI = kE(EI);
        pI || (pI = II !== mI || gI !== EI);
        const wI = mE(II, gI, JI);
        pI || (pI = wI !== gI), rI = pE(II) || wI !== gI, iI.append(II, wI)
      }
      return {
        changed: pI,
        lastFieldSensitive: rI,
        serialized: iI.toString()
      }
    }

    function gE(II, JI) {
      if (!II.includes("=")) return {
        value: wE(II, JI),
        lastFieldSensitive: !1
      };
      const iI = EE(II, JI);
      return {
        value: iI.changed ? iI.serialized : II,
        lastFieldSensitive: iI.lastFieldSensitive
      }
    }

    function wE(II, JI) {
      return JI ? xE(II, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : Sm.test(II) ? Am : II
    }

    function ME(II, JI, iI) {
      return "#" === II ? !JI.fragment && (JI.fragment = !0) : "?" === II && (JI.fragment ? "=" !== iI && !JI.fragmentQuery && (JI.fragmentQuery = !0) : !JI.query && (JI.query = !0))
    }

    function uE(II, JI) {
      var iI;
      if (II.length > 8192 && dm.test(II)) return Am;
      const {
        address: pI,
        suffix: rI
      } = JI.stripPunctuation ? function(II) {
        let JI = II.length;
        for (; JI > 0 && ".,;:!?)]}'".includes(II[JI - 1]);) JI--;
        return {
          address: II.slice(0, JI),
          suffix: II.slice(JI)
        }
      }(II) : {
        address: II,
        suffix: ""
      };
      let mI;
      try {
        mI = new URL(pI)
      } catch (II) {
        return Am + rI
      }
      const EI = mI.search.slice(1),
        gI = "" !== mI.hash,
        wI = function(II) {
          const JI = II.slice(1),
            iI = JI.indexOf("?");
          return 0 > iI ? {
            head: JI,
            tail: null
          } : {
            head: JI.slice(0, iI),
            tail: JI.slice(iI + 1)
          }
        }(mI.hash);
      if (rE(EI) || rE(wI.head) || rE(null !== (iI = wI.tail) && void 0 !== iI ? iI : "")) return Am + rI;
      let MI = !1;
      (mI.username || mI.password) && (mI.username = Am, mI.password = "", MI = !0);
      const uI = EE(EI, JI.allowNestedUrls);
      uI.changed && (mI.search = uI.serialized, MI = !0);
      const xI = gE(wI.head, JI.allowNestedUrls),
        kI = null === wI.tail ? null : (eI = wI.tail, xI.lastFieldSensitive ? {
          value: "" === eI ? "" : Am,
          lastFieldSensitive: !0
        } : gE(eI, JI.allowNestedUrls));
      var eI;
      const PI = null === kI ? xI.value : `${xI.value}?${kI.value}`;
      PI !== mI.hash.slice(1) && (mI.hash = PI, MI = !0);
      const DI = gI ? null != kI ? kI : xI : uI;
      return (MI ? kE(mI.toString()) : pI) + (DI.lastFieldSensitive ? "" : rI)
    }

    function xE(II, JI) {
      return II.replace(sm, (iI => function(II, JI) {
        const iI = function(II) {
          if (!II.includes("://")) return [];
          const JI = [...II.matchAll(am)].map((II => II.index)),
            iI = [],
            pI = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let rI = 0,
            mI = !1,
            EI = "";
          for (let gI = 0; II.length > gI && JI.length > rI; gI++) {
            JI[rI] === gI && (gI > 0 && "=" !== EI && iI.push(gI), rI++);
            const wI = II[gI];
            ME(wI, pI, EI) ? (EI = wI, mI = !0) : mI && "=&".includes(wI) && (EI = wI)
          }
          return iI
        }(II);
        if (0 === iI.length) return uE(II, JI);
        let pI = "",
          rI = 0;
        for (const mI of iI) pI += uE(II.slice(rI, mI), Zr(Zr({}, JI), {}, {
          stripPunctuation: !1
        })), rI = mI;
        return pI + uE(II.slice(rI), JI)
      }(iI, Zr(Zr({}, JI), {}, {
        stripPunctuation: JI.stripPunctuation && iI.length !== II.length
      }))))
    }

    function kE(II) {
      return II.replace(om, Am)
    }

    function eE(II) {
      let JI = 0,
        iI = !1;
      for (let pI = II.length - 1; pI >= 0; pI--) {
        let rI = II.charCodeAt(pI) - 48;
        if (0 > rI || rI > 9) return !1;
        iI && (rI *= 2, rI > 9 && (rI -= 9)), JI += rI, iI = !iI
      }
      return JI % 10 == 0
    }

    function PE(II) {
      const JI = [];
      for (let mI = IE.exec(II); null !== mI; mI = IE.exec(II)) JI.push({
        digits: mI[0],
        start: mI.index,
        end: mI.index + mI[0].length
      });
      let iI = "",
        pI = 0,
        rI = 0;
      for (; JI.length > rI;) {
        let mI = "",
          EI = -1;
        for (let II = rI; JI.length > II && (mI += JI[II].digits, 19 >= mI.length); II++) mI.length >= 13 && eE(mI) && (EI = II);
        0 > EI ? rI++ : (iI += II.slice(pI, JI[rI].start) + Am, pI = JI[EI].end, rI = EI + 1)
      }
      return iI + II.slice(pI)
    }
    const DE = {}.propertyIsEnumerable;

    function LE(II, JI) {
      try {
        return qE(II, JI, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (II) {
        return []
      }
    }

    function XE(II, JI, iI, pI) {
      if (0 >= iI.remainingNodes) return {
        stringValue: rr
      };
      if (iI.remainingNodes--, Wi(II)) return {
        boolValue: II
      };
      if ("bigint" == typeof II) return function(II, JI) {
        const iI = II.toString(),
          pI = BigInt("9223372036854775808");
        return II >= pI || -pI > II ? (null == JI || JI.debug(`Attribute ${iI} is outside the int64 range; encoding it as a string`), {
          stringValue: iI
        }) : {
          intValue: iI
        }
      }(II, JI);
      if ("number" == typeof II) {
        if (!Number.isFinite(II)) return {
          stringValue: String(II)
        };
        if (Number.isInteger(II)) {
          if (Number.isSafeInteger(II)) return {
            intValue: String(II)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(II)
          };
          const iI = BigInt(II).toString();
          return II >= 0x8000000000000000 || -0x8000000000000000 > II ? (null == JI || JI.debug(`Attribute ${iI} is outside the int64 range; encoding it as a string`), {
            stringValue: iI
          }) : {
            intValue: iI
          }
        }
        return {
          doubleValue: II
        }
      }
      if ("string" == typeof II) return {
        stringValue: Er(II)
      };
      if ("function" == typeof II) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof II) return {
        stringValue: String(II)
      };
      if ("object" == typeof II && null !== II) {
        if (iI.ancestors.has(II)) return {
          stringValue: "[Circular]"
        };
        if (pI >= 20) return {
          stringValue: rr
        };
        if (II instanceof Date) {
          const JI = II.getTime(),
            iI = Number.isFinite(JI) ? II.toISOString() : String(II);
          return {
            stringValue: "string" == typeof iI ? Er(iI) : String(iI)
          }
        }
        iI.ancestors.add(II);
        try {
          try {
            const rI = II.toJSON;
            if ("function" == typeof rI) return XE(rI.call(II), JI, iI, pI + 1)
          } catch (II) {}
          return Zi(II) ? {
            arrayValue: {
              values: HE(II, JI, iI, pI + 1)
            }
          } : {
            kvlistValue: {
              values: qE(II, JI, iI, pI + 1)
            }
          }
        } finally {
          iI.ancestors.delete(II)
        }
      }
      return {
        stringValue: Er(String(II))
      }
    }

    function HE(II, JI, iI, pI) {
      const rI = [],
        mI = Math.min(II.length, 1e3);
      let EI = 0;
      for (; mI > EI && iI.remainingNodes > 0; EI++) try {
        const mI = EI in II ? II[EI] : void 0;
        if (Ai(mI)) continue;
        rI.push(XE(mI, JI, iI, pI))
      } catch (II) {
        rI.push({
          stringValue: mr
        })
      }
      return II.length > EI && rI.push({
        stringValue: rr
      }), rI
    }

    function qE(II, JI, iI, pI) {
      const rI = [];
      for (const mI in II)
        if (DE.call(II, mI)) {
          if (!mI) {
            null == JI || JI.debug("Dropping an attribute with an empty key");
            continue
          }
          if (rI.length >= 1e3 || 0 >= iI.remainingNodes) {
            null == JI || JI.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const EI = II[mI];
            if (Ni(EI) || ni(EI)) continue;
            rI.push({
              key: Er(mI),
              value: XE(EI, JI, iI, pI)
            })
          } catch (II) {
            rI.push({
              key: Er(mI),
              value: {
                stringValue: mr
              }
            })
          }
        } return rI
    }

    function hE(II, JI, iI) {
      return Zr(Zr(Zr(Zr({}, gr({}, II.resourceAttributes)), {}, {
        "service.name": II.serviceName || "unknown_service"
      }, II.environment && {
        "deployment.environment": II.environment
      }), II.serviceVersion && {
        "service.version": II.serviceVersion
      }), {}, {
        "telemetry.sdk.name": JI,
        "telemetry.sdk.version": iI
      })
    }
    const ZE = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function KE(II, JI) {
      const iI = gr({}, II),
        pI = {};
      for (const rI of ZE)({}).hasOwnProperty.call(iI, rI) && (pI[rI] = iI[rI], delete iI[rI]);
      return [...LE(iI, JI), ...LE(pI, JI)]
    }
    const yE = {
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
      cE = {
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
      nE = cE.info;

    function CE(II) {
      try {
        return Er(String(II))
      } catch (II) {
        return mr
      }
    }

    function FE(II, JI, iI, pI) {
      const rI = II.level || "info",
        {
          text: mI,
          number: EI
        } = cE[rI] || nE,
        gI = function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(II) + "000000"
        }(Vi(pI) ? pI : void 0),
        wI = {};
      JI.distinctId && (wI.posthogDistinctId = JI.distinctId), JI.sessionId && (wI.sessionId = JI.sessionId), JI.windowId && (wI["window.id"] = JI.windowId), Ai(JI.sessionStartTimestamp) || (wI.sessionStartTimestamp = String(JI.sessionStartTimestamp)), Ai(JI.lastActivityTimestamp) || (wI.lastActivityTimestamp = String(JI.lastActivityTimestamp)), JI.currentUrl && (wI["url.full"] = JI.currentUrl), JI.screenName && (wI["screen.name"] = JI.screenName), JI.appState && (wI["app.state"] = JI.appState), JI.activeFeatureFlags && JI.activeFeatureFlags.length > 0 && (wI.feature_flags = JI.activeFeatureFlags);
      const MI = Zr({}, wI),
        uI = II.attributes;
      if (uI) {
        let II = [];
        try {
          II = Object.keys(uI)
        } catch (JI) {
          II = []
        }
        for (const iI of II) {
          let II;
          try {
            II = uI[iI]
          } catch (JI) {
            II = mr
          }
          Object.defineProperty(MI, iI, {
            value: II,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const xI = {
        timeUnixNano: gI,
        observedTimeUnixNano: gI,
        severityNumber: EI,
        severityText: mI,
        body: {
          stringValue: CE(II.body)
        },
        attributes: LE(MI, iI)
      };
      return II.trace_id && (xI.traceId = II.trace_id), II.span_id && (xI.spanId = II.span_id), ni(II.trace_flags) || (xI.flags = II.trace_flags), xI
    }

    function NE(II, JI, iI) {
      return hE(II, JI, iI)
    }

    function AE(II, JI, iI, pI) {
      return {
        resourceLogs: [{
          resource: {
            attributes: KE(JI)
          },
          scopeLogs: [{
            scope: {
              name: iI,
              version: pI
            },
            logRecords: II
          }]
        }]
      }
    }
    var VE = class {
      constructor(II) {
        this._onFire = II, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(II) {
        this.clear(), this._firesAt = Date.now() + II, this._timer = Dr((() => {
          this._timer = void 0, this._onFire()
        }), II)
      }
      armNoEarlierThan(II) {
        this._timer && Date.now() + II <= this._firesAt || this.arm(II)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function bE() {
      return .75 + .5 * Math.random()
    }

    function WE(II, JI, iI, pI) {
      const rI = Math.min(Math.max(0, JI - 1), 6),
        mI = II * Math.pow(2, rI);
      return Math.round((void 0 === pI ? mI : Math.min(mI, Math.max(pI, II))) * iI)
    }
    var GE = class {
      constructor(II, JI, iI, pI, rI) {
        let mI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          EI = arguments.length > 6 ? arguments[6] : void 0;
        var gI;
        this._instance = II, this._config = JI, this._logger = iI, this._getContext = pI, this._onReady = rI, this._waitForStoragePersist = mI, this._scopeName = EI, this._flushTimer = new VE((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new Mr, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = JI.maxBufferSize, this._maxQueueSize = Math.max(null !== (gI = JI.maxQueueSize) && void 0 !== gI ? gI : JI.maxBufferSize, JI.maxBufferSize), this._flushIntervalMs = JI.flushIntervalMs, this._maxBatchRecordsPerPost = JI.maxBatchRecordsPerPost, this._rateCapWindowMs = JI.rateCapWindowMs, this._maxLogsPerInterval = JI.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(Mi.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(II, JI) {
        var iI;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == II ? void 0 : II.body)) return;
        const pI = this._runBeforeSend(II);
        if (null === pI) return;
        if (!pI.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const rI = {
          record: FE(pI, null !== (iI = null == JI ? void 0 : JI.context) && void 0 !== iI ? iI : this._getContext(), this._logger, null == JI ? void 0 : JI.occurredAtMs)
        };
        this._onReady((() => this._enqueue(rI)))
      }
      _runBeforeSend(II) {
        const JI = this._config.beforeSend;
        if (!JI) return II;
        const iI = Zi(JI) ? JI : [JI];
        let pI = II;
        for (const rI of iI) try {
          const II = rI(pI);
          if (!II) return this._logger.info("Log was rejected in beforeSend function"), null;
          pI = II
        } catch (II) {
          return this._logger.error("Error in beforeSend function for log:", II), null
        }
        return pI
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const II = Date.now(),
          JI = II - this._intervalWindowStart;
        return this._rateCapWindowMs > JI && JI >= 0 || (this._intervalWindowStart = II, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var II = this;
        return Yi((function*() {
          if (!II._instance.isDisabled) return II._flushPromise || (II._flushPromise = II._flushInner().finally((() => {
            II._flushPromise = null
          }))), II._flushPromise
        }))()
      }
      _flushInner() {
        var II = this;
        return Yi((function*() {
          var JI;
          II._flushTimer.clear();
          let iI = null !== (JI = II._instance.getPersistedProperty(Mi.LogsQueue)) && void 0 !== JI ? JI : [];
          if (0 === iI.length) return;
          const pI = iI.length;
          let rI = 0;
          for (; iI.length > 0 && pI > rI;) {
            var mI, EI;
            const JI = II._queueGeneration;
            II._evictedSinceAdvance = 0;
            const pI = Math.min(iI.length, II._maxBatchRecordsPerPost),
              gI = iI.slice(0, pI),
              wI = AE(gI.map((II => II.record)), II._buildResourceAttributes(), null !== (mI = II._scopeName) && void 0 !== mI ? mI : II._instance.getLibraryId(), II._instance.getLibraryVersion()),
              MI = yield II._instance._sendLogsBatch(wI);
            if (II._queueGeneration !== JI) return;
            if ("too-large" === MI.kind && gI.length > 1) II._maxBatchRecordsPerPost = Math.max(1, Math.floor(gI.length / 2)), II._logger.warn(`Logs batch of size ${gI.length} was too large for the ingestion endpoint, reducing batch size to ${II._maxBatchRecordsPerPost}`);
            else {
              if (II._retryAfter.record(MI), II._flushTimer.pending && II._flushTimer.arm(Math.max(II._flushIntervalMs, II._retryAfter.remainingMs())), "retry-later" === MI.kind) throw MI.error;
              if ("too-large" === MI.kind ? II._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === MI.kind && II._config.maxBatchRecordsPerPost > II._maxBatchRecordsPerPost && (II._maxBatchRecordsPerPost = Math.min(II._config.maxBatchRecordsPerPost, II._maxBatchRecordsPerPost + 1)), yield II._persistQueueAdvance(gI.length), iI = null !== (EI = II._instance.getPersistedProperty(Mi.LogsQueue)) && void 0 !== EI ? EI : [], rI += gI.length, "fatal" === MI.kind) throw MI.error
            }
          }
        }))()
      }
      _persistQueueAdvance(II) {
        var JI = this;
        return Yi((function*() {
          var iI;
          const pI = Math.max(0, II - JI._evictedSinceAdvance),
            rI = null !== (iI = JI._instance.getPersistedProperty(Mi.LogsQueue)) && void 0 !== iI ? iI : [];
          JI._instance.setPersistedProperty(Mi.LogsQueue, rI.slice(pI)), yield JI._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return NE(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(II) {
        var JI;
        if (this._instance.optedOut) return;
        const iI = null !== (JI = this._instance.getPersistedProperty(Mi.LogsQueue)) && void 0 !== JI ? JI : [];
        this._maxQueueSize > iI.length || (iI.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), iI.push(II), this._instance.setPersistedProperty(Mi.LogsQueue, iI), this._maxBufferSize > iI.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(WE(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const II = this._instance.getPersistedProperty(Mi.LogsQueue);
        return !!II && II.length > 0
      }
      shutdown(II) {
        var JI = this;
        return Yi((function*() {
          JI._flushTimer.clear();
          const iI = JI.flush().catch((() => {}));
          void 0 !== II ? yield Lr(iI, II): yield iI
        }))()
      }
      flushWithTimeout(II) {
        var JI = this;
        return Yi((function*() {
          const iI = JI.flush();
          yield Lr(iI, II, (() => {
            iI.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (II => {
          this._consecutiveFlushFailures++, this._flushJitter = bE(), this._logger.error("PostHog logs flush failed:", II)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const jE = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function oE(II) {
      return String(II) + "000000"
    }

    function fE(II, JI, iI, pI) {
      let rI = "";
      return pI && (rI = Object.keys(pI).sort().map((II => `${JSON.stringify(II)}:${JSON.stringify(pI[II])}`)).join(",")), `${II}\0${JI}\0${null!=iI?iI:""}\0${rI}`
    }
    var sE = class {
      constructor(II, JI, iI) {
        this._instance = II, this._config = JI, this._logger = iI, this._series = new Map, this._flushTimer = new VE((() => this.flush().catch((II => {
          this._logger.error("Metrics flush failed:", II)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new Mr, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          iI = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: II,
          type: "count",
          value: JI,
          unit: null == iI ? void 0 : iI.unit,
          attributes: null == iI ? void 0 : iI.attributes
        })
      }
      gauge(II, JI, iI) {
        this._capture({
          name: II,
          type: "gauge",
          value: JI,
          unit: null == iI ? void 0 : iI.unit,
          attributes: null == iI ? void 0 : iI.attributes
        })
      }
      histogram(II, JI, iI) {
        this._capture({
          name: II,
          type: "histogram",
          value: JI,
          unit: null == iI ? void 0 : iI.unit,
          attributes: null == iI ? void 0 : iI.attributes
        })
      }
      flush() {
        var II = this;
        const JI = this._flushPromise,
          iI = function() {
            var iI = Yi((function*() {
              JI && (yield JI.catch((() => {}))), yield II._doFlush()
            }));
            return function() {
              return iI.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === iI && (this._flushPromise = null)
          }));
        return this._flushPromise = iI, iI
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const II = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(II)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(II) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const JI = this._runBeforeSend(II);
        if (null === JI) return;
        if (!JI.name || "string" != typeof JI.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof JI.value || !Number.isFinite(JI.value)) return void this._logger.warn(`Dropping metric '${JI.name}': value must be a finite number`);
        if ("count" === JI.type && 0 > JI.value) return void this._logger.warn(`Dropping count '${JI.name}': counters are monotonic, value must be >= 0`);
        let iI, pI;
        try {
          iI = JI.attributes ? Zr({}, JI.attributes) : void 0, pI = fE(JI.type, JI.name, JI.unit, iI)
        } catch (II) {
          return void this._logger.warn(`Dropping metric '${JI.name}': attributes could not be serialized`, II)
        }
        let rI = this._series.get(pI);
        if (!rI) {
          if (!this._admitNewSeries()) return;
          rI = {
            name: JI.name,
            type: JI.type,
            unit: JI.unit,
            attributes: iI,
            windowStartMs: Date.now()
          }, this._series.set(pI, rI)
        }
        const mI = this._typeByName.get(JI.name);
        void 0 === mI ? this._typeByName.set(JI.name, JI.type) : mI === JI.type || this._typeCollisionWarned.has(JI.name) || (this._typeCollisionWarned.add(JI.name), this._logger.warn(`Metric name '${JI.name}' is already used as a ${mI}; recording it as a ${JI.type} too will blend both series in charts. Use a distinct name.`)), this._fold(rI, JI.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(II, JI) {
        switch (II.type) {
          case "count":
            var iI;
            II.total = (null !== (iI = II.total) && void 0 !== iI ? iI : 0) + JI;
            break;
          case "gauge":
            II.last = JI;
            break;
          case "histogram": {
            II.hist || (II.hist = {
              count: 0,
              sum: 0,
              min: JI,
              max: JI,
              bucketCounts: new Array(jE.length + 1).fill(0)
            });
            const iI = II.hist;
            iI.count += 1, iI.sum += JI, iI.min = Math.min(iI.min, JI), iI.max = Math.max(iI.max, JI), iI.bucketCounts[function(II, JI) {
              for (let iI = 0; JI.length > iI; iI++)
                if (JI[iI] >= II) return iI;
              return JI.length
            }(JI, jE)] += 1;
            break
          }
        }
      }
      _runBeforeSend(II) {
        const JI = this._config.beforeSend;
        if (!JI) return II;
        const iI = Zi(JI) ? JI : [JI];
        let pI = II;
        for (const rI of iI) try {
          const II = rI(pI);
          if (!II) return this._logger.info("Metric was rejected in beforeSend function"), null;
          pI = II
        } catch (II) {
          return this._logger.error("Error in beforeSend function for metric:", II), null
        }
        return pI
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(WE(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var II = this;
        return Yi((function*() {
          if (II._flushTimer.clear(), 0 === II._series.size) return;
          const JI = II._series;
          II._series = new Map, II._seriesCapWarned = !1, II._typeByName = new Map, II._typeCollisionWarned = new Set;
          const iI = II._generation,
            pI = yield II._instance._sendMetricsBatch(II._buildPayload(JI));
          if (iI === II._generation) switch (II._retryAfter.record(pI), "retry-later" === pI.kind ? (II._consecutiveFlushFailures++, II._flushJitter = bE()) : (II._consecutiveFlushFailures = 0, II._flushJitter = 1), II._flushTimer.pending && II._flushTimer.arm(II._nextFlushDelay()), pI.kind) {
            case "ok":
              return;
            case "retry-later":
              return II._mergeWindowBack(JI), void II._flushTimer.armNoEarlierThan(II._nextFlushDelay());
            case "too-large":
              return void II._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void II._logger.error("Failed to send metrics batch:", pI.error)
          }
        }))()
      }
      _buildPayload(II) {
        return JI = this._buildMetrics(II), iI = function(II, JI, iI) {
          return hE(II, JI, iI)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), pI = this._instance.getLibraryId(), rI = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: KE(iI)
            },
            scopeMetrics: [{
              scope: {
                name: pI,
                version: rI
              },
              metrics: JI
            }]
          }]
        };
        var JI, iI, pI, rI
      }
      _buildMetrics(II) {
        const JI = oE(Date.now()),
          iI = new Map;
        for (const EI of II.values()) {
          var pI;
          const II = fE(EI.type, EI.name, EI.unit, void 0);
          let gI = iI.get(II);
          gI || (gI = Zr({
            name: EI.name
          }, EI.unit && {
            unit: EI.unit
          }), "count" === EI.type ? gI.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === EI.type ? gI.gauge = {
            dataPoints: []
          } : gI.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, iI.set(II, gI));
          const wI = LE(null !== (pI = EI.attributes) && void 0 !== pI ? pI : {}, this._logger),
            MI = oE(EI.windowStartMs);
          if ("count" === EI.type) {
            var rI;
            const II = {
              attributes: wI,
              startTimeUnixNano: MI,
              timeUnixNano: JI,
              asDouble: null !== (rI = EI.total) && void 0 !== rI ? rI : 0
            };
            gI.sum.dataPoints.push(II)
          } else if ("gauge" === EI.type) {
            var mI;
            const II = {
              attributes: wI,
              timeUnixNano: JI,
              asDouble: null !== (mI = EI.last) && void 0 !== mI ? mI : 0
            };
            gI.gauge.dataPoints.push(II)
          } else EI.hist && gI.histogram.dataPoints.push({
            attributes: wI,
            startTimeUnixNano: MI,
            timeUnixNano: JI,
            count: EI.hist.count,
            sum: EI.hist.sum,
            min: EI.hist.min,
            max: EI.hist.max,
            bucketCounts: EI.hist.bucketCounts,
            explicitBounds: jE
          })
        }
        return Array.from(iI.values())
      }
      _mergeWindowBack(II) {
        for (const [pI, rI] of II) {
          const II = this._series.get(pI);
          if (II) switch (II.windowStartMs = Math.min(II.windowStartMs, rI.windowStartMs), II.type) {
            case "count":
              var JI, iI;
              II.total = (null !== (JI = II.total) && void 0 !== JI ? JI : 0) + (null !== (iI = rI.total) && void 0 !== iI ? iI : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (rI.hist)
                if (II.hist) {
                  II.hist.count += rI.hist.count, II.hist.sum += rI.hist.sum, II.hist.min = Math.min(II.hist.min, rI.hist.min), II.hist.max = Math.max(II.hist.max, rI.hist.max);
                  for (let JI = 0; II.hist.bucketCounts.length > JI; JI++) II.hist.bucketCounts[JI] += rI.hist.bucketCounts[JI]
                } else II.hist = rI.hist
          } else this._admitNewSeries() && this._series.set(pI, rI)
        }
      }
    };
    const tE = function(II) {
        let {
          debugEnabled: JI
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const iI = {
          _log(iI) {
            let pI;
            try {
              pI = typeof window > "u" ? void 0 : window
            } catch (II) {
              return
            }
            for (var mI = arguments.length, EI = new Array(mI > 1 ? mI - 1 : 0), gI = 1; gI < mI; gI++) EI[gI - 1] = arguments[gI];
            pI && (rI.DEBUG || pI.POSTHOG_DEBUG || JI) && !ni(pI.console) && pI.console && ("__rrweb_original__" in pI.console[iI] ? pI.console[iI].__rrweb_original__ : pI.console[iI])(II, ...EI)
          },
          debug() {
            for (var II = arguments.length, JI = new Array(II), pI = 0; pI < II; pI++) JI[pI] = arguments[pI];
            iI._log("debug", ...JI)
          },
          info() {
            for (var II = arguments.length, JI = new Array(II), pI = 0; pI < II; pI++) JI[pI] = arguments[pI];
            iI._log("log", ...JI)
          },
          warn() {
            for (var II = arguments.length, JI = new Array(II), pI = 0; pI < II; pI++) JI[pI] = arguments[pI];
            iI._log("warn", ...JI)
          },
          error() {
            for (var II = arguments.length, JI = new Array(II), pI = 0; pI < II; pI++) JI[pI] = arguments[pI];
            iI._log("error", ...JI)
          },
          critical() {
            for (var JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
            console.error(II, ...iI)
          },
          uninitializedWarning(II) {
            iI.error(`You must initialize PostHog before calling ${II}`)
          },
          createLogger: (JI, iI) => tE(`${II} ${JI}`, iI)
        };
        return iI
      },
      SE = tE("[PostHog.js]"),
      TE = SE.createLogger;

    function dE(II, JI) {
      Zi(II) && II.forEach(JI)
    }

    function aE(II, JI) {
      if (!Ai(II))
        if (Zi(II)) II.forEach(JI);
        else if ((II => II instanceof FormData)(II)) II.forEach(((II, iI) => JI(II, iI)));
      else
        for (const iI in II) Hi.call(II, iI) && JI(II[iI], iI)
    }
    const OE = function(II) {
      for (var JI = arguments.length, iI = new Array(JI > 1 ? JI - 1 : 0), pI = 1; pI < JI; pI++) iI[pI - 1] = arguments[pI];
      for (const rI of iI)
        for (const JI in rI) void 0 !== rI[JI] && (II[JI] = rI[JI]);
      return II
    };

    function YE(II) {
      const JI = Object.keys(II);
      let iI = JI.length;
      const pI = new Array(iI);
      for (; iI--;) pI[iI] = [JI[iI], II[JI[iI]]];
      return pI
    }
    const RE = function(II) {
        return function() {
          try {
            for (var JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
            return II.apply(this, iI)
          } catch (II) {
            SE.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), SE.critical(II)
          }
        }
      },
      QE = function(II) {
        const JI = {};
        return aE(II, (function(II, iI) {
          (Ci(II) && II.length > 0 || Vi(II)) && (JI[iI] = II)
        })), JI
      };

    function UE(II) {
      const JI = Zr({}, II);
      for (const iI of ["name", "message", "stack", "cause", "errors"]) try {
        iI in II && (JI[iI] = II[iI])
      } catch (II) {}
      return JI
    }
    const lE = ["herokuapp.com", "vercel.app", "netlify.app"];

    function vE(II) {
      const JI = null == II ? void 0 : II.hostname;
      if (!Ci(JI)) return !1;
      const iI = JI.split(".").slice(-2).join(".");
      for (const pI of lE)
        if (iI === pI) return !1;
      return !0
    }

    function zE(II, JI, iI, pI) {
      const {
        capture: rI = !1,
        passive: mI = !0
      } = null != pI ? pI : {};
      null == II || II.addEventListener(JI, iI, {
        capture: rI,
        passive: mI
      })
    }

    function BE(II) {
      return "ph_toolbar_internal" === II.name
    }
    const Ig = II => {
      if (BJ) {
        try {
          const JI = II + "=",
            iI = BJ.cookie.split(";").filter((II => II.length));
          for (let II = 0; iI.length > II; II++) {
            let pI = iI[II];
            for (;
              " " == pI.charAt(0);) pI = pI.substring(1, pI.length);
            if (0 === pI.indexOf(JI)) return decodeURIComponent(pI.substring(JI.length, pI.length))
          }
        } catch (II) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(II) {
      return 0 > II ? Math.ceil(II) : Math.floor(II)
    }), Number.isInteger || (Number.isInteger = function(II) {
      return Vi(II) && isFinite(II) && Math.floor(II) === II
    });
    var Jg = class II {
        constructor(II) {
          if (this.bytes = II, 16 !== II.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(JI, iI, pI, rI) {
          if (!Number.isInteger(JI) || !Number.isInteger(iI) || !Number.isInteger(pI) || !Number.isInteger(rI) || 0 > JI || 0 > iI || 0 > pI || 0 > rI || JI > 0xffffffffffff || iI > 4095 || pI > 1073741823 || rI > 4294967295) throw new RangeError("invalid field value");
          const mI = new Uint8Array(16);
          return mI[0] = JI / Math.pow(2, 40), mI[1] = JI / Math.pow(2, 32), mI[2] = JI / Math.pow(2, 24), mI[3] = JI / Math.pow(2, 16), mI[4] = JI / 256, mI[5] = JI, mI[6] = 112 | iI >>> 8, mI[7] = iI, mI[8] = 128 | pI >>> 24, mI[9] = pI >>> 16, mI[10] = pI >>> 8, mI[11] = pI, mI[12] = rI >>> 24, mI[13] = rI >>> 16, mI[14] = rI >>> 8, mI[15] = rI, new II(mI)
        }
        toString() {
          let II = "";
          for (let JI = 0; this.bytes.length > JI; JI++) II = II + (this.bytes[JI] >>> 4).toString(16) + (15 & this.bytes[JI]).toString(16), 3 !== JI && 5 !== JI && 7 !== JI && 9 !== JI || (II += "-");
          if (36 !== II.length) throw new Error("Invalid UUIDv7 was generated");
          return II
        }
        clone() {
          return new II(this.bytes.slice(0))
        }
        equals(II) {
          return 0 === this.compareTo(II)
        }
        compareTo(II) {
          for (let JI = 0; 16 > JI; JI++) {
            const iI = this.bytes[JI] - II.bytes[JI];
            if (0 !== iI) return Math.sign(iI)
          }
          return 0
        }
      },
      ig = class {
        generate() {
          const II = this.generateOrAbort();
          if (!ni(II)) return II;
          {
            this._timestamp = 0;
            const II = this.generateOrAbort();
            if (ni(II)) throw new Error("Could not generate UUID after timestamp reset");
            return II
          }
        }
        generateOrAbort() {
          const II = (() => {
            const II = Date.now();
            return Vi(II) && isFinite(II) ? Math.min(Math.max(Math.floor(II), 0), 0xffffffffffff) : 0
          })();
          if (II > this._timestamp) this._timestamp = II, this._resetCounter();
          else {
            if (this._timestamp >= II + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return Jg.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new rg
        }
      };
    let pg = II => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let JI = 0; II.length > JI; JI++) II[JI] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return II
    };
    lJ && !ni(lJ.crypto) && crypto.getRandomValues && (pg = II => crypto.getRandomValues(II));
    var rg = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (pg(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let mg;
    const Eg = () => gg().toString(),
      gg = () => (mg || (mg = new ig)).generate();
    let wg = "";
    const Mg = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let ug = null;
    const xg = {
      _is_supported() {
        if (!Ni(ug)) return ug;
        if (ug = !1, BJ) try {
          const II = `__ph_cookie_support_${Eg()}`;
          xg._set(II, "xyz"), ug = '"xyz"' === Ig(II), xg._remove(II)
        } catch (pI) {
          ug = !1
        }
        return ug
      },
      _error(II) {
        SE.error("cookieStore error: " + II)
      },
      _get: Ig,
      _parse(II) {
        let JI;
        try {
          JI = JSON.parse(xg._get(II)) || {}
        } catch (II) {}
        return JI
      },
      _set(II, JI, iI, pI, rI) {
        if (!BJ) return !1;
        try {
          let mI = "",
            EI = "";
          const gI = function(II, JI) {
            if (JI) {
              let JI = function(II) {
                let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BJ;
                if (wg) return wg;
                if (!JI) return "";
                if (["localhost", "127.0.0.1"].includes(II)) return "";
                const iI = II.split(".");
                let pI = Math.min(iI.length, 8);
                const rI = "dmn_chk_" + Eg();
                for (; !wg && pI--;) {
                  const II = iI.slice(pI).join("."),
                    mI = rI + "=1;domain=." + II + ";path=/";
                  JI.cookie = mI + ";max-age=3", JI.cookie.includes(rI) && (JI.cookie = mI + ";max-age=0", wg = II)
                }
                return wg
              }(II);
              if (!JI) {
                const iI = (II => {
                  const JI = II.match(Mg);
                  return JI ? JI[0] : ""
                })(II);
                iI !== JI && SE.info("Warning: cookie subdomain discovery mismatch", iI, JI), JI = iI
              }
              return JI ? "; domain=." + JI : ""
            }
            return ""
          }(BJ.location.hostname, pI);
          if (iI) {
            const II = new Date;
            II.setTime(II.getTime() + 864e5 * iI), mI = "; expires=" + II.toUTCString()
          }
          rI && (EI = "; secure");
          const wI = II + "=" + encodeURIComponent(JSON.stringify(JI)) + mI + "; SameSite=Lax; path=/" + gI + EI;
          return wI.length > 3686.4 && SE.warn("cookieStore warning: large cookie, len=" + wI.length), BJ.cookie = wI, !0
        } catch (II) {
          return !1
        }
      },
      _remove(II, JI) {
        if ((null == BJ ? void 0 : BJ.cookie) && (!JI || !Ni(Ig(II)))) try {
          xg._set(II, "", -1, JI)
        } catch (II) {
          return
        }
      }
    };
    let kg = null;
    const eg = {
        _is_supported() {
          if (!Ni(kg)) return kg;
          let II = !0;
          if (ni(lJ)) II = !1;
          else try {
            const JI = "__mplssupport__";
            eg._set(JI, "xyz"), '"xyz"' !== eg._get(JI) && (II = !1), eg._remove(JI)
          } catch (rI) {
            II = !1
          }
          return II || SE.error("localStorage unsupported; falling back to cookie store"), kg = II, II
        },
        _error(II) {
          SE.error("localStorage error: " + II)
        },
        _get(II) {
          try {
            return null == lJ ? void 0 : lJ.localStorage.getItem(II)
          } catch (II) {
            eg._error(II)
          }
          return null
        },
        _parse(II) {
          try {
            return JSON.parse(eg._get(II)) || {}
          } catch (II) {}
          return null
        },
        _set(II, JI) {
          try {
            return null == lJ || lJ.localStorage.setItem(II, JSON.stringify(JI)), !0
          } catch (II) {
            eg._error(II)
          }
          return !1
        },
        _remove(II) {
          try {
            null == lJ || lJ.localStorage.removeItem(II)
          } catch (II) {
            eg._error(II)
          }
        }
      },
      Pg = [DI, gI, eI, wI, HI, xI, uI, MI, LI],
      Dg = [cI, yI, zI, BI, cJ, yJ, AI, HJ],
      Lg = II => II + "_cpm",
      Xg = ["__proto__", "constructor", "prototype"],
      Hg = II => {
        if (!yi(II)) return {};
        const JI = {};
        return Object.keys(II).forEach((iI => {
          -1 === Xg.indexOf(iI) && (JI[iI] = II[iI])
        })), JI
      },
      qg = function(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const iI = {};
        return [...Dg, ...JI].forEach((JI => {
          const pI = II[JI];
          ni(pI) || Ni(pI) || "" === pI || (iI[JI] = pI)
        })), iI
      },
      hg = II => {
        let JI = 5381,
          iI = 2166136261;
        for (let pI = 0; II.length > pI; pI++) {
          const rI = II.charCodeAt(pI);
          JI = 33 * JI ^ rI, iI = Math.imul(iI ^ rI, 16777619)
        }
        return II.length.toString(36) + "." + (JI >>> 0).toString(36) + "." + (iI >>> 0).toString(36)
      },
      Zg = (II, JI) => ({
        p: JI,
        f: hg(JSON.stringify(II))
      }),
      Kg = (II, JI) => {
        if (!JI) return {
          properties: [],
          isValid: !1
        };
        try {
          const iI = xg._parse(Lg(II)),
            pI = (null == iI ? void 0 : iI.f) === hg(JI) && Zi(iI.p);
          return {
            properties: pI ? iI.p : [],
            isValid: pI
          }
        } catch (II) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      yg = (II, JI) => JI + "|" + (xg._get(Lg(II)) || ""),
      cg = {},
      ng = {
        _is_supported: () => !0,
        _error(II) {
          SE.error("memoryStorage error: " + II)
        },
        _get: II => II in cg ? cg[II] : null,
        _parse: II => II in cg ? cg[II] : null,
        _set: (II, JI) => (cg[II] = JI, !0),
        _remove(II) {
          delete cg[II]
        }
      };
    let Cg = null;
    const Fg = {
      _is_supported() {
        if (!Ni(Cg)) return Cg;
        if (Cg = !0, ni(lJ)) Cg = !1;
        else try {
          const II = "__support__";
          Fg._set(II, "xyz"), '"xyz"' !== Fg._get(II) && (Cg = !1), Fg._remove(II)
        } catch (pI) {
          Cg = !1
        }
        return Cg
      },
      _error(II) {
        SE.error("sessionStorage error: ", II)
      },
      _get(II) {
        try {
          return null == lJ ? void 0 : lJ.sessionStorage.getItem(II)
        } catch (II) {
          Fg._error(II)
        }
        return null
      },
      _parse(II) {
        try {
          return JSON.parse(Fg._get(II)) || null
        } catch (II) {}
        return null
      },
      _set(II, JI) {
        try {
          return null == lJ || lJ.sessionStorage.setItem(II, JSON.stringify(JI)), !0
        } catch (II) {
          Fg._error(II)
        }
        return !1
      },
      _remove(II) {
        try {
          null == lJ || lJ.sessionStorage.removeItem(II)
        } catch (II) {
          Fg._error(II)
        }
      }
    };
    var Ng = class {
      constructor(II) {
        this._instance = II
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
      optInOut(II) {
        this.LrI._set(this._storageKey, II ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.LrI._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: II,
          opt_out_capturing_cookie_prefix: JI,
          consent_persistence_name: iI
        } = this._instance.config;
        return iI || (JI ? JI + II : "__ph_opt_in_out_" + II)
      }
      get _storedConsent() {
        const II = this.LrI._get(this._storageKey);
        return di(II) ? 1 : ei(ai, II) ? 0 : -1
      }
      get LrI() {
        const II = this._config.opt_out_capturing_persistence_type,
          JI = "localStorage" === II ? eg : xg,
          iI = JI._is_supported() ? JI : ng;
        if (!this._persistentStore || this._persistentStore !== iI) {
          this._persistentStore = iI;
          const JI = "localStorage" === II ? xg : eg;
          JI._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(di(JI._get(this._storageKey))), JI._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == zJ ? void 0 : zJ.doNotTrack, null == zJ ? void 0 : zJ.msDoNotTrack, wi.doNotTrack, null == zJ ? void 0 : zJ.globalPrivacyControl].some((II => di(II)))
      }
    };

    function Ag(II, JI) {
      var iI;
      const pI = null == II || null === (iI = II.config) || void 0 === iI ? void 0 : iI.get_current_url;
      if (!Ki(pI)) return JI;
      try {
        const II = pI(JI);
        return Ci(II) && II ? II : JI
      } catch (II) {
        return SE.error("Error in get_current_url, falling back to window.location.href", II), JI
      }
    }

    function Vg(II) {
      var JI;
      return II instanceof Element && ("__POSTHOG_TOOLBAR__" === II.id || !!(null === (JI = II.closest) || void 0 === JI ? void 0 : JI.call(II, ".toolbar-global-fade-container")))
    }

    function bg(II) {
      return !!II && 1 === II.nodeType
    }

    function Wg(II, JI) {
      return !!II && !!II.tagName && II.tagName.toLowerCase() === JI.toLowerCase()
    }

    function Gg(II) {
      return !!II && 3 === II.nodeType
    }

    function jg(II) {
      return !!II && 11 === II.nodeType && bg(II.host)
    }

    function og(II) {
      return II ? Pi(II).split(/\s+/) : []
    }

    function fg(II, JI) {
      const iI = function(II) {
        var JI;
        const iI = null == lJ || null === (JI = lJ.location) || void 0 === JI ? void 0 : JI.href;
        return ni(iI) ? void 0 : Ag(II, iI)
      }(JI);
      return !!(iI && II && II.some((II => iI.match(II))))
    }

    function sg(II) {
      let JI = "";
      switch (typeof II.className) {
        case "string":
          JI = II.className;
          break;
        case "object":
          JI = (II.className && "baseVal" in II.className ? II.className.baseVal : null) || II.getAttribute("class") || "";
          break;
        default:
          JI = ""
      }
      return og(JI)
    }

    function tg(II) {
      return Ai(II) ? null : Pi(II).split(/(\s+)/).filter((II => Lw(II))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function Sg(II) {
      let JI = "";
      return gw(II) && !ww(II) && II.childNodes && II.childNodes.length && aE(II.childNodes, (function(II) {
        var iI;
        Gg(II) && II.textContent && (JI += null !== (iI = tg(II.textContent)) && void 0 !== iI ? iI : "")
      })), Pi(JI)
    }

    function Tg(II) {
      var JI;
      return ni(II.target) ? II.srcElement || null : (null === (JI = II.target) || void 0 === JI ? void 0 : JI.shadowRoot) ? II.composedPath()[0] || null : II.target || null
    }
    const dg = ["a", "button", "form", "input", "select", "textarea", "label"];

    function ag(II, JI) {
      const iI = II.matches || II.matchesSelector || II.msMatchesSelector || II.mozMatchesSelector || II.webkitMatchesSelector || II.oMatchesSelector;
      try {
        return !!iI && iI.call(II, JI)
      } catch (II) {
        return !1
      }
    }

    function Og(II, JI) {
      if (ni(JI)) return !0;
      for (const iI of II)
        if (JI.some((II => ag(iI, II)))) return !0;
      return !1
    }

    function Yg(II) {
      const JI = II.parentNode;
      return !(!JI || !bg(JI)) && JI
    }
    const Rg = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      Qg = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      Ug = [...Qg, "+", "-", "\u2212", "\u2013"],
      lg = Ug.length + 10,
      vg = ["button", "a", "input", "select", "textarea", "label"],
      zg = ["button", "link", "tab", "menuitem", "option"],
      Bg = (II, JI) => /[a-z0-9]/i.test(JI) ? ei(Ug, JI) ? new RegExp(`\\b${JI}\\b`).test(II) : II.includes(JI) : II === JI,
      Iw = II => ei(vg, II.tagName.toLowerCase()) || ei(zg, (II.getAttribute("role") || "").toLowerCase());

    function Jw(II) {
      let JI = "",
        iI = "";
      const pI = II => {
        bg(II) && gw(II) && !ww(II) && (JI += ` ${Sg(II)}`, iI = iI || II.getAttribute("aria-label") || "", aE(II.childNodes, pI))
      };
      pI(II), JI = Pi(JI.replace(/\s+/g, " "));
      const rI = (Lw(JI) ? JI : "").toLowerCase(),
        mI = II.getAttribute("aria-label") || (rI ? "" : iI);
      return {
        safeText: rI,
        ariaLabel: Pi(mI).toLowerCase()
      }
    }
    const iw = [".ph-no-rageclick", ".ph-no-capture"],
      pw = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function rw(II, JI) {
      if (!lJ || mw(II)) return !1;
      let iI, pI, rI;
      var mI, EI;
      if (Wi(JI) ? (iI = !!JI && iw, pI = void 0, rI = !1) : (iI = null !== (mI = null == JI ? void 0 : JI.css_selector_ignorelist) && void 0 !== mI ? mI : iw, pI = null == JI ? void 0 : JI.content_ignorelist, rI = null !== (EI = null == JI ? void 0 : JI.ignore_text_selection) && void 0 !== EI && EI), !1 === iI) return !1;
      if (rI && function(II) {
          return !(!II || !bg(II)) && (!!Wg(II, "textarea") || (Wg(II, "input") ? ei(pw, (II.getAttribute("type") || "").toLowerCase()) : function(II) {
            var JI;
            if (II.isContentEditable) return !0;
            const iI = null === (JI = II.getAttribute) || void 0 === JI ? void 0 : JI.call(II, "contenteditable");
            return "true" === iI || "" === iI
          }(II)))
        }(II)) return !1;
      const {
        targetElementList: gI
      } = Ew(II, !1);
      return !(pI && function(II, JI) {
        let iI, {
          safeText: pI,
          ariaLabel: rI
        } = JI;
        if (!0 === II) iI = Qg;
        else {
          if (!Zi(II)) return !1;
          if (II.length > lg) return SE.error(`[PostHog] content_ignorelist array cannot exceed ${lg} items. Use css_selector_ignorelist for more complex matching.`), !1;
          iI = II.map((II => II.toLowerCase()))
        }
        return iI.some((II => Bg(pI, II) || Bg(rI, II)))
      }(pI, function(II, JI) {
        for (const iI of JI)
          if (Iw(iI)) return Jw(iI);
        for (const iI of JI) {
          try {
            if ("pointer" !== (null == lJ ? void 0 : lJ.getComputedStyle(iI).getPropertyValue("cursor"))) break
          } catch (II) {
            break
          }
          const JI = Jw(iI);
          if (JI.safeText || JI.ariaLabel) return JI
        }
        return Jw(II)
      }(II, gI)) || Og(gI, iI))
    }
    const mw = II => !II || Wg(II, "html") || !bg(II),
      Ew = (II, JI) => {
        if (!lJ || mw(II)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let iI = !1;
        const pI = [II];
        let rI = II;
        for (; rI.parentNode && !Wg(rI, "body");) {
          if (jg(rI.parentNode)) {
            pI.push(rI.parentNode.host), rI = rI.parentNode.host;
            continue
          }
          const mI = Yg(rI);
          if (!mI) break;
          if (JI || dg.indexOf(mI.tagName.toLowerCase()) > -1) iI = !0;
          else try {
            const II = lJ.getComputedStyle(mI);
            II && "pointer" === II.getPropertyValue("cursor") && (iI = !0)
          } catch (II) {}
          pI.push(mI), rI = mI
        }
        return {
          parentIsUsefulElement: iI,
          targetElementList: pI
        }
      };

    function gw(II) {
      const JI = new Set;
      let iI = 0;
      for (let mI = II; mI.parentNode && !Wg(mI, "body"); mI = mI.parentNode) {
        if (iI++ >= 1e3 || JI.has(mI)) return !1;
        JI.add(mI);
        const II = sg(mI);
        if (ei(II, "ph-sensitive") || ei(II, "ph-no-capture")) return !1
      }
      if (ei(sg(II), "ph-include")) return !0;
      const pI = II.type || "";
      if (Ci(pI)) switch (pI.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const rI = II.name || II.id || "";
      return !Ci(rI) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(rI.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function ww(II) {
      return !!(Wg(II, "input") && !["button", "checkbox", "submit", "reset"].includes(II.type) || Wg(II, "select") || Wg(II, "textarea") || "true" === II.getAttribute("contenteditable"))
    }
    const Mw = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      uw = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      xw = [16, 15, 14, 13],
      kw = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      ew = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      Pw = /[0-9A-Za-z_]/;

    function Dw(II) {
      let JI = 0,
        iI = !1;
      for (let pI = II.length - 1; pI >= 0; pI--) {
        let rI = II.charCodeAt(pI) - 48;
        iI && (rI *= 2, rI > 9 && (rI -= 9)), JI += rI, iI = !iI
      }
      return JI % 10 == 0
    }

    function Lw(II) {
      let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (Ai(II)) return !1;
      if (Ci(II)) {
        if (II = Pi(II), JI ? Mw.test((II || "").replace(/[- ]/g, "")) : function(II) {
            let JI;
            for (uw.lastIndex = 0; JI = uw.exec(II);) {
              const II = JI[2];
              if (!II) continue;
              const iI = II.replace(/[- ]/g, "");
              for (let JI = 0; iI.length > JI; JI++)
                for (const II of xw) {
                  const pI = JI + II;
                  if (iI.length >= pI) {
                    const II = iI.slice(JI, pI);
                    if (Mw.test(II) && Dw(II)) return !0
                  }
                }
            }
            return !1
          }(II)) return !1;
        if (JI ? kw.test(II) : function(II) {
            let JI;
            for (ew.lastIndex = 0; JI = ew.exec(II);) {
              const II = JI[1],
                iI = JI[3];
              if (!(II && iI && Pw.test(II) && Pw.test(iI))) return !0
            }
            return !1
          }(II)) return !1
      }
      return !0
    }

    function Xw(II) {
      let JI = Sg(II);
      return JI = `${JI} ${Hw(II)}`.trim(), Lw(JI) ? JI : ""
    }

    function Hw(II) {
      let JI = "";
      return II && II.childNodes && II.childNodes.length && aE(II.childNodes, (function(II) {
        var iI;
        if (II && "span" === (null === (iI = II.tagName) || void 0 === iI ? void 0 : iI.toLowerCase())) try {
          const iI = Sg(II);
          JI = `${JI} ${iI}`.trim(), II.childNodes && II.childNodes.length && (JI = `${JI} ${Hw(II)}`.trim())
        } catch (II) {
          SE.error("[AutoCapture]", II)
        }
      })), JI
    }

    function qw(II) {
      return II.replace(/"|\\"/g, '\\"')
    }

    function hw(II) {
      const JI = II.attr__class;
      if (JI) return Zi(JI) ? JI : og(JI)
    }
    const Zw = TE("[Dead Clicks]"),
      Kw = () => !0,
      yw = II => {
        var JI;
        const iI = !!(null === (JI = II.instance.persistence) || void 0 === JI ? void 0 : JI.get_property(SI)),
          pI = II.instance.config.capture_dead_clicks;
        return Wi(pI) ? pI : !!yi(pI) || iI
      };
    var nw = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(II, JI, iI) {
        this.instance = II, this.isEnabled = JI, this.onCapture = iI, this.startIfEnabledOrStop()
      }
      onRemoteConfig(II) {
        if (!II.ok) return;
        const JI = II.config;
        "captureDeadClicks" in JI && (this.instance.persistence && this.instance.persistence.register({
          [SI]: JI.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(II) {
        var JI, iI, pI;
        (null === (JI = wi.__PosthogExtensions__) || void 0 === JI ? void 0 : JI.initDeadClicksAutocapture) ? II(): null === (iI = wi.__PosthogExtensions__) || void 0 === iI || null === (pI = iI.loadExternalDependency) || void 0 === pI || pI.call(iI, this.instance, "dead-clicks-autocapture", (JI => {
          JI ? Zw.error("failed to load script", JI) : II()
        }))
      }
      _start() {
        var II;
        if (BJ) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (II = wi.__PosthogExtensions__) || void 0 === II ? void 0 : II.initDeadClicksAutocapture)) {
            const II = yi(this.instance.config.capture_dead_clicks) ? Zr({}, this.instance.config.capture_dead_clicks) : {};
            II.__onCapture = this.onCapture, this.onCapture && (II.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = wi.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, II), this._lazyLoadedDeadClicksAutocapture.start(BJ), Zw.info("starting...")
          }
        } else Zw.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, Zw.info("stopping..."))
      }
    };
    const Cw = TE("[SegmentIntegration]");

    function Fw(II, JI) {
      let iI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const pI = II.config.segment;
      if (!pI) return JI();
      const {
        analytics: rI,
        filterProperties: mI
      } = (II => Ki(II.register))(EI = pI) ? {
        analytics: EI
      } : EI;
      var EI;
      ! function(II, JI, iI, pI) {
        const rI = JI => {
            const rI = () => JI.anonymousId() || Eg();
            II.config.get_device_id = rI, pI && JI.id() && (II.register({
              distinct_id: JI.id(),
              $device_id: rI()
            }), II.persistence.set_property(HJ, dJ)), iI(pI ? void 0 : JI.anonymousId() || void 0)
          },
          mI = JI.user();
        "then" in mI && Ki(mI.then) ? mI.then(rI) : rI(mI)
      }(II, rI, (iI => {
        rI.register(function(II, JI) {
          let {
            filterProperties: iI
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || Cw.warn("This browser does not have Promise support, and can not use the segment integration");
          const pI = (pI, rI) => {
            if (!rI) return pI;
            const mI = !!JI && pI.event.anonymousId === JI && !pI.event.userId;
            mI || pI.event.userId || pI.event.anonymousId === II.get_distinct_id() || (Cw.info("No userId set, resetting PostHog"), II.reset()), mI || (JI = void 0), pI.event.userId && pI.event.userId !== II.get_distinct_id() && (Cw.info("UserId set, identifying with PostHog"), II.identify(pI.event.userId));
            let EI = II.calculateEventProperties(rI, pI.event.properties);
            if (!Ai(iI)) {
              const II = pI.event.properties || {},
                JI = {};
              for (const iI of Object.keys(EI)) Hi.call(II, iI) || (JI[iI] = EI[iI]);
              const rI = ((II, JI) => {
                const iI = Zi(II) ? II : [II];
                let pI = Zr({}, JI);
                for (const rI of iI) try {
                  if (pI = rI(pI), Ai(pI)) return null
                } catch (II) {
                  return Cw.error("Error in Segment filterProperties:", II), null
                }
                return pI
              })(iI, JI);
              if (Ai(rI)) return pI;
              EI = rI
            }
            return pI.event.properties = Object.assign({}, EI, pI.event.properties), pI
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: II => pI(II, II.event.event),
            page: II => pI(II, YJ),
            identify: II => pI(II, QJ),
            screen: II => pI(II, "$screen")
          }
        }(II, iI, {
          filterProperties: mI
        })).then((() => {
          JI()
        }), (II => {
          Cw.error("Failed to register the Segment integration", II), JI()
        }))
      }), iI)
    }
    const Nw = "posthog-js";

    function Aw(II) {
      let {
        organization: JI,
        projectId: iI,
        prefix: pI,
        severityAllowList: rI = ["error"],
        sendExceptionsToPostHog: mI = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return EI => {
        var gI, wI, MI, uI, xI;
        if ("*" !== rI && !rI.includes(EI.level) || !II.__loaded) return EI;
        EI.tags || (EI.tags = {});
        const kI = II.requestRouter.endpointFor("ui", `/project/${II.config.token}/person/${II.get_distinct_id()}`);
        EI.tags["PostHog Person URL"] = kI, II.sessionRecordingStarted() && (EI.tags["PostHog Recording URL"] = II.get_session_replay_url({
          withTimestamp: !0
        }));
        const eI = (null === (gI = EI.exception) || void 0 === gI ? void 0 : gI.values) || [],
          PI = eI.map((II => Zr(Zr({}, II), {}, {
            stacktrace: II.stacktrace ? Zr(Zr({}, II.stacktrace), {}, {
              type: "raw",
              frames: (II.stacktrace.frames || []).map((II => Zr(Zr({}, II), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          DI = {
            $exception_message: (null === (wI = eI[0]) || void 0 === wI ? void 0 : wI.value) || EI.message,
            $exception_type: null === (MI = eI[0]) || void 0 === MI ? void 0 : MI.type,
            $exception_level: EI.level,
            $exception_list: PI,
            $sentry_event_id: EI.event_id,
            $sentry_exception: EI.exception,
            $sentry_exception_message: (null === (uI = eI[0]) || void 0 === uI ? void 0 : uI.value) || EI.message,
            $sentry_exception_type: null === (xI = eI[0]) || void 0 === xI ? void 0 : xI.type,
            $sentry_tags: EI.tags
          };
        var LI;
        return JI && iI && (DI.$sentry_url = (pI || "https://sentry.io/organizations/") + JI + "/issues/?project=" + iI + "&query=" + EI.event_id), mI && (null === (LI = II.exceptions) || void 0 === LI || LI.sendExceptionEvent(DI)), EI
      }
    }
    var Vw = class {
        constructor(II, JI, iI, pI, rI, mI) {
          this.name = Nw, this.setupOnce = function(EI) {
            EI(Aw(II, {
              organization: JI,
              projectId: iI,
              prefix: pI,
              severityAllowList: rI,
              sendExceptionsToPostHog: null == mI || mI
            }))
          }
        }
      },
      bw = class {
        constructor(II) {
          this._onSessionIdChange = (II, JI, iI) => {
            iI && (iI.noSessionId || iI.activityTimeout || iI.sessionPastMaximumLength || iI.crossTabAdoption) && (SE.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: II,
              changeReason: iI
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = II, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var II;
          this._unsubscribeSessionId = null === (II = this._instance.sessionManager) || void 0 === II ? void 0 : II.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var II;
          null === (II = this._unsubscribeSessionId) || void 0 === II || II.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(II, JI) {
          var iI;
          const pI = this._previousPageViewProperties(II, JI);
          return this._currentPageview = {
            pathname: null !== (iI = null == lJ ? void 0 : lJ.location.pathname) && void 0 !== iI ? iI : "",
            pageViewId: JI,
            timestamp: II
          }, this._instance.scrollManager.resetContext(), pI
        }
        doPageLeave(II) {
          var JI;
          return this._previousPageViewProperties(II, null === (JI = this._currentPageview) || void 0 === JI ? void 0 : JI.pageViewId)
        }
        doEvent() {
          var II;
          return {
            $pageview_id: null === (II = this._currentPageview) || void 0 === II ? void 0 : II.pageViewId
          }
        }
        _previousPageViewProperties(II, JI) {
          const iI = this._currentPageview;
          if (!iI) return {
            $pageview_id: JI
          };
          let pI = {
            $pageview_id: JI,
            $prev_pageview_id: iI.pageViewId
          };
          const rI = this._instance.scrollManager.getContext();
          if (rI && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: II,
              lastScrollY: JI,
              maxScrollY: iI,
              maxContentHeight: mI,
              lastContentY: EI,
              maxContentY: gI
            } = rI;
            if (!(ni(II) || ni(JI) || ni(iI) || ni(mI) || ni(EI) || ni(gI))) {
              II = Math.ceil(II), JI = Math.ceil(JI), iI = Math.ceil(iI), mI = Math.ceil(mI), EI = Math.ceil(EI), gI = Math.ceil(gI);
              const rI = II > 1 ? li(JI / II, 0, 1, SE) : 1,
                wI = II > 1 ? li(iI / II, 0, 1, SE) : 1,
                MI = mI > 1 ? li(EI / mI, 0, 1, SE) : 1,
                uI = mI > 1 ? li(gI / mI, 0, 1, SE) : 1;
              pI = OE(pI, {
                $prev_pageview_last_scroll: JI,
                $prev_pageview_last_scroll_percentage: rI,
                $prev_pageview_max_scroll: iI,
                $prev_pageview_max_scroll_percentage: wI,
                $prev_pageview_last_content: EI,
                $prev_pageview_last_content_percentage: MI,
                $prev_pageview_max_content: gI,
                $prev_pageview_max_content_percentage: uI
              })
            }
          }
          return iI.pathname && (pI.$prev_pageview_pathname = iI.pathname), iI.timestamp && (pI.$prev_pageview_duration = (II.getTime() - iI.timestamp.getTime()) / 1e3), pI
        }
      };
    const Ww = ["flags", "surveys"],
      Gw = {
        [KI]: {
          exposure: "hidden"
        },
        [CI]: {
          exposure: "hidden"
        },
        [FI]: {
          exposure: "hidden"
        },
        [WI]: {
          exposure: "hidden"
        },
        [AI]: {
          exposure: "hidden"
        },
        [bI]: {
          exposure: "hidden"
        },
        [GI]: {
          exposure: "event"
        },
        [jI]: {
          exposure: "hidden"
        },
        [dI]: {
          exposure: "hidden"
        },
        [oI]: {
          exposure: "event"
        },
        [fI]: {
          exposure: "hidden"
        },
        [sI]: {
          exposure: "event"
        },
        [tI]: {
          exposure: "event"
        },
        [SI]: {
          exposure: "event"
        },
        [TI]: {
          exposure: "hidden"
        },
        [aI]: {
          exposure: "event"
        },
        [OI]: {
          exposure: "hidden"
        },
        [YI]: {
          exposure: "hidden"
        },
        [zI]: {
          exposure: "hidden"
        },
        [BI]: {
          exposure: "event"
        },
        [RI]: {
          exposure: "event",
          shouldSkipFromEventProperties: II => Ni(II)
        },
        [IJ]: {
          exposure: "event"
        },
        [JJ]: {
          exposure: "event"
        },
        [iJ]: {
          exposure: "event"
        },
        [pJ]: {
          exposure: "event"
        },
        [rJ]: {
          exposure: "hidden"
        },
        [eI]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [gI]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [EI]: {
          exposure: "hidden"
        },
        [wI]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [HI]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [xI]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [kI]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [qI]: {
          exposure: "hidden"
        },
        [hI]: {
          exposure: "hidden"
        },
        [DI]: {
          exposure: "hidden"
        },
        [PI]: {
          exposure: "hidden"
        },
        [EJ]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [gJ]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [wJ]: {
          exposure: "event"
        },
        [MJ]: {
          exposure: "hidden"
        },
        [uJ]: {
          exposure: "hidden"
        },
        [xJ]: {
          exposure: "hidden"
        },
        [kJ]: {
          exposure: "hidden"
        },
        [eJ]: {
          exposure: "hidden"
        },
        [PJ]: {
          exposure: "event"
        },
        [DJ]: {
          exposure: "event"
        },
        [LJ]: {
          exposure: "event"
        },
        [XJ]: {
          exposure: "event"
        },
        [LI]: {
          exposure: "hidden"
        },
        [XI]: {
          exposure: "hidden"
        },
        [mJ]: {
          exposure: "event"
        },
        [MI]: {
          exposure: "hidden"
        },
        [uI]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [HJ]: {
          exposure: "hidden"
        },
        [qJ]: {
          exposure: "hidden"
        },
        [hJ]: {
          exposure: "hidden"
        },
        [ZJ]: {
          exposure: "hidden"
        },
        [KJ]: {
          exposure: "hidden"
        },
        [yJ]: {
          exposure: "hidden"
        },
        [cJ]: {
          exposure: "hidden"
        },
        [QI]: {
          exposure: "event"
        },
        [UI]: {
          exposure: "event"
        },
        [lI]: {
          exposure: "event"
        },
        [vI]: {
          exposure: "event"
        },
        [FJ]: {
          exposure: "event"
        },
        [NJ]: {
          exposure: "event"
        },
        [AJ]: {
          exposure: "hidden"
        },
        [VJ]: {
          exposure: "hidden"
        },
        [bJ]: {
          exposure: "hidden"
        },
        [WJ]: {
          exposure: "hidden"
        },
        [GJ]: {
          exposure: "hidden"
        },
        [jJ]: {
          exposure: "hidden"
        },
        [oJ]: {
          exposure: "hidden"
        },
        [fJ]: {
          exposure: "hidden"
        },
        [sJ]: {
          exposure: "hidden"
        },
        [tJ]: {
          exposure: "event"
        }
      },
      jw = [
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
      ow = II => {
        const JI = Gw[II];
        if (JI) return JI;
        for (const [iI, pI] of jw)
          if (0 === II.indexOf(iI)) return pI
      };

    function fw() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (pI) {
        return
      }
    }
    const sw = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (pI) {
          return !1
        }
      },
      tw = (II, JI) => II >= JI && sw(),
      Sw = (II, JI, iI, pI) => {
        if (0 === II) {
          if (sw()) {
            const II = JI + 1;
            return II === iI && pI(), II
          }
          return JI
        }
        return 0
      },
      Tw = (II, JI) => {
        try {
          let iI;
          return JSON.stringify(II, ((II, JI) => {
            var pI;
            return si(JI) ? (null !== (pI = iI) && void 0 !== pI || (iI = new WeakMap), iI.has(JI) || iI.set(JI, UE(JI)), iI.get(JI)) : "bigint" == typeof JI ? JI.toString() : JI
          }), JI)
        } catch (JI) {
          return Li(II)
        }
      },
      dw = II => {
        const JI = null == BJ ? void 0 : BJ.createElement("a");
        return ni(JI) ? null : (JI.href = II, JI)
      },
      aw = function(II, JI) {
        const iI = ((II.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let pI;
        for (let rI = 0; iI.length > rI; rI++) {
          const II = iI[rI].split("=");
          if (II[0] === JI) {
            pI = II;
            break
          }
        }
        if (!Zi(pI) || 2 > pI.length) return "";
        {
          let II = pI[1];
          try {
            II = decodeURIComponent(II)
          } catch (JI) {
            SE.error("Skipping decoding for malformed query param: " + II)
          }
          return II.replace(/\+/g, " ")
        }
      },
      Ow = function(II, JI, iI) {
        if (!II || !JI || !JI.length) return II;
        const pI = II.split("#"),
          rI = pI[1],
          mI = (pI[0] || "").split("?"),
          EI = mI[1],
          gI = mI[0],
          wI = (EI || "").split("&"),
          MI = [];
        for (let xI = 0; wI.length > xI; xI++) {
          const II = wI[xI].split("=");
          Zi(II) && (JI.includes(II[0]) ? MI.push(II[0] + "=" + iI) : MI.push(wI[xI]))
        }
        let uI = gI;
        return null != EI && (uI += "?" + MI.join("&")), null != rI && (uI += "#" + rI), uI
      },
      Yw = function(II, JI) {
        const iI = II.match(new RegExp(JI + "=([^&]*)"));
        return iI ? iI[1] : null
      },
      Rw = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      Qw = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...Rw],
      Uw = "<masked>",
      lw = ["li_fat_id"];

    function vw(II, JI, iI) {
      if (!BJ) return {};
      const pI = JI ? [...Rw, ...iI || []] : [],
        rI = zw(Ow(BJ.URL, pI, Uw), II),
        mI = function() {
          const II = {};
          return aE(lw, (function(JI) {
            const iI = Ig(JI);
            II[JI] = iI || null
          })), II
        }();
      return OE(mI, rI)
    }

    function zw(II, JI) {
      const iI = Qw.concat(JI || []),
        pI = {};
      return aE(iI, (function(JI) {
        const iI = aw(II, JI);
        pI[JI] = iI || null
      })), pI
    }

    function Bw(II) {
      const JI = function(II) {
          return II ? 0 === II.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === II.search("https?://(.*)bing.com") ? "bing" : 0 === II.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === II.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(II),
        iI = "yahoo" != JI ? "q" : "p",
        pI = {};
      if (!Ni(JI)) {
        pI.$search_engine = JI;
        const II = BJ ? aw(BJ.referrer, iI) : "";
        II.length && (pI.ph_keyword = II)
      }
      return pI
    }

    function IM() {
      return navigator.language || navigator.userLanguage
    }

    function JM() {
      const II = IM();
      return "string" == typeof II ? II.split("-")[0] : void 0
    }
    const iM = "$direct";

    function pM() {
      return (null == BJ ? void 0 : BJ.referrer) || iM
    }

    function rM(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const pI = II ? [...Rw, ...JI || []] : [],
        rI = iI ? er(null == Ii ? void 0 : Ii.href) : null == Ii ? void 0 : Ii.href,
        mI = null == rI ? void 0 : rI.substring(0, 1e3);
      return {
        r: pM().substring(0, 1e3),
        u: mI ? Ow(mI, pI, Uw) : void 0
      }
    }

    function mM(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var iI;
      const {
        r: pI,
        u: rI
      } = II, mI = JI ? er(rI) : rI, EI = {
        $referrer: pI,
        $referring_domain: null == pI ? void 0 : pI == iM ? iM : null === (iI = dw(pI)) || void 0 === iI ? void 0 : iI.host
      };
      if (mI) {
        EI.$current_url = mI;
        const II = dw(mI);
        EI.$host = null == II ? void 0 : II.host, EI.$pathname = null == II ? void 0 : II.pathname;
        const JI = zw(mI);
        OE(EI, JI)
      }
      if (pI) {
        const II = Bw(pI);
        OE(EI, II)
      }
      return EI
    }

    function EM() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (pI) {
        return
      }
    }
    const gM = {
        flags: uI,
        surveys: gJ
      },
      wM = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      MM = II => `${II}_cookie_identity_change_pending`,
      uM = II => {
        let JI = "",
          iI = 0;
        for (const pI of II) {
          const II = encodeURIComponent(JSON.stringify(pI).slice(1, -1)).length;
          if (iI + II > 1e3) break;
          JI += pI, iI += II
        }
        return JI
      },
      xM = "main",
      kM = [eI, gI, wI, HI, xI, uI, kI, DI],
      eM = II => -1 !== kM.indexOf(II),
      PM = [AI, bI],
      DM = II => -1 !== PM.indexOf(II),
      LM = (II, JI) => {
        try {
          return JSON.stringify(II) === JSON.stringify(JI)
        } catch (mI) {
          return II === JI
        }
      },
      XM = II => {
        if (!II) return {};
        const JI = JSON.parse(II);
        return yi(JI) ? JI : {}
      },
      HM = (II, JI) => {
        aE(II, ((iI, pI) => {
          const rI = ow(pI);
          rI && "event" !== rI.exposure || {}.hasOwnProperty.call(JI, pI) || delete II[pI]
        }))
      };
    var qM = class {
      constructor(II, JI) {
        let iI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !II.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = II, this._ownsSplitStorage = iI, this.props = {}, this._campaign_params_url = void 0, this._name = (II => {
            let JI = "";
            return II.token && (JI = II.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), II.persistence_name ? "ph_" + II.persistence_name : "ph_" + JI + "_posthog"
          })(II), this._disabled = II.disable_persistence || !!JI, this.LrI = this._buildStorage(II), this._splitStorage = this._resolveSplitStorage(II), this.load(pI), this._markLoadedCrossTabFeatureFlagChangesPending(), II.debug && SE.info("Persistence loaded", II.persistence, Zr({}, this.props)), this.update_config(II, II, JI), this.save(), lJ) {
          const II = () => this.flush();
          zE(lJ, "beforeunload", II, {
            capture: !1
          }), zE(lJ, "pagehide", II, {
            capture: !1
          }), this._onStorage = II => {
            if (this._splitStorageEligible && (!II.storageArea || II.storageArea === (null == lJ ? void 0 : lJ.localStorage)) && II.key)
              if (II.key !== this._name) {
                if (this._splitStorage) {
                  const JI = Ww.find((JI => II.key === this._groupEntryName(JI)));
                  JI && this._syncCrossTabFeatureFlagProperties(II.key, JI)
                }
              } else this._syncCrossTabFeatureFlagProperties(II.key, xM)
          }, zE(lJ, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(II) {
        Object.entries(II).forEach((II => {
          let [JI, iI] = II;
          const pI = this._pendingCrossTabFeatureFlagChanges.get(JI);
          if (!eM(JI) || !0 === pI) return;
          if (!0 === iI) return void this._setCrossTabFeatureFlagChangesPending(JI, !0);
          const rI = new Set(pI || []);
          iI.forEach((II => rI.add(II))), rI.size && this._setCrossTabFeatureFlagChangesPending(JI, rI)
        }))
      }
      onCrossTabFeatureFlagChange(II) {
        return this._crossTabFeatureFlagHandlers.add(II), () => this._crossTabFeatureFlagHandlers.delete(II)
      }
      destroy() {
        this._onStorage && lJ && (lJ.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(II, JI) {
        let iI, pI, rI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (pI = eg._get(II), Ni(pI)) {
            const II = this._slotWriteState(JI);
            return II.storageValue = null, JI !== xM && (II.persisted = !1), !1
          }
          iI = XM(pI)
        } catch (II) {
          return !1
        }
        const mI = JI === xM ? iI : eg._parse(this._name);
        if (mI && this._hasCrossTabFeatureFlagIdentityMismatch(mI)) return !1;
        const EI = this._mergeCrossTabFeatureFlagProperties(iI, JI, rI);
        return JI === xM && this._splitStorage && !LM(this._partitionProps().main, iI) || this._rememberCrossTabStorageFingerprint(iI, JI, !0, pI), EI
      }
      _hasCrossTabFeatureFlagIdentityMismatch(II) {
        const JI = this.props[yI],
          iI = II[yI];
        return !ni(JI) && !ni(iI) && JI !== iI
      }
      _rememberCrossTabStorageFingerprint(II, JI, iI, pI) {
        const rI = this._slotWriteState(JI);
        rI.storageValue = pI, JI !== xM && (rI.persisted = iI);
        try {
          rI.fingerprint = this._entryFingerprint(II, JI)
        } catch (II) {
          rI.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(II, JI, iI) {
        let pI = !1;
        return kM.forEach((iI => {
          var rI;
          const mI = null === (rI = ow(iI)) || void 0 === rI ? void 0 : rI.storageGroup;
          if (JI === xM && this._splitStorage && mI || JI !== xM && mI !== JI) return;
          const EI = iI in II,
            gI = this._mergePendingCrossTabFeatureFlagChanges(iI, EI ? II[iI] : void 0),
            wI = this._pendingCrossTabFeatureFlagChanges.has(iI) ? iI in this.props : EI;
          wI === iI in this.props && LM(gI, this.props[iI]) || (wI ? this._setProp(iI, gI, !1) : this._deleteProp(iI, !1), pI = !0)
        })), pI && iI && this._crossTabFeatureFlagHandlers.forEach((II => II())), pI
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const II = eg._get(this._name),
            JI = this._slotWriteState(xM);
          let iI, pI = !1,
            rI = !1;
          if (II !== JI.storageValue)
            if (Ni(II)) JI.storageValue = null;
            else {
              if (iI = XM(II), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(iI), this._crossTabFeatureFlagIdentityMismatch) return !1;
              rI = this._mergeCrossTabFeatureFlagProperties(iI, xM, !1), !this._splitStorage || LM(this._partitionProps().main, iI) ? this._rememberCrossTabStorageFingerprint(iI, xM, !0, II) : JI.storageValue = II, pI = !0
            } return this._splitStorage && Ww.forEach((II => {
            const JI = eg._get(this._groupEntryName(II)),
              mI = this._slotWriteState(II),
              EI = iI || {},
              gI = pI && kM.some((JI => {
                var iI;
                return (null === (iI = ow(JI)) || void 0 === iI ? void 0 : iI.storageGroup) === II && JI in EI
              }));
            if (JI === mI.storageValue && !gI) return;
            if (Ni(JI)) return mI.storageValue = null, mI.persisted = !1, void(gI && (rI = this._mergeCrossTabFeatureFlagProperties(EI, II, !1) || rI));
            const wI = XM(JI);
            rI = this._mergeCrossTabFeatureFlagProperties(wI, II, !1) || rI, this._rememberCrossTabStorageFingerprint(wI, II, !0, JI)
          })), rI
        } catch (pI) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(II, JI) {
        this._pendingCrossTabFeatureFlagChanges.set(II, JI);
        const iI = ow(II);
        (null == iI ? void 0 : iI.volatile) || (this._slotWriteState((this._splitStorage ? null == iI ? void 0 : iI.storageGroup : void 0) || xM).fingerprint = void 0, this._markGroupDirty(II))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        kM.forEach((II => this._pendingCrossTabFeatureFlagChanges.set(II, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const II = eg._get(this._name),
            JI = XM(II);
          this._slotWriteState(xM).storageValue = II, kM.forEach((II => {
            var iI;
            const pI = this._splitStorage ? null === (iI = ow(II)) || void 0 === iI ? void 0 : iI.storageGroup : void 0,
              rI = pI ? eg._get(this._groupEntryName(pI)) : null;
            if (pI) {
              const II = this._slotWriteState(pI);
              II.storageValue = rI, II.persisted = !Ni(rI)
            }
            const mI = pI && !Ni(rI) ? XM(rI) : JI;
            II in this.props ? this._markPendingCrossTabFeatureFlagChanges(II, mI[II], this.props[II]) : II in mI && this._setCrossTabFeatureFlagChangesPending(II, !0)
          }))
        } catch (pI) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(II, JI) {
        const iI = this._pendingCrossTabFeatureFlagChanges.get(II);
        if (!iI) return JI;
        if (!0 === iI) return this.props[II];
        if ("$active_feature_flags" === II) {
          const pI = new Set(Zi(JI) ? JI : []),
            rI = new Set(Zi(this.props[II]) ? this.props[II] : []);
          return iI.forEach((II => rI.has(II) ? pI.add(II) : pI.delete(II))), Array.from(pI)
        }
        const pI = yi(JI) ? Zr({}, JI) : {},
          rI = yi(this.props[II]) ? this.props[II] : {};
        return iI.forEach((II => {
          II in rI ? pI[II] = rI[II] : delete pI[II]
        })), pI
      }
      _markPendingCrossTabFeatureFlagChanges(II, JI, iI) {
        if (!eM(II)) return;
        const pI = this._pendingCrossTabFeatureFlagChanges.get(II);
        if (!0 === pI) return;
        let rI = JI;
        if (this._splitStorageEligible) try {
          var mI;
          const JI = this._splitStorage ? null === (mI = ow(II)) || void 0 === mI ? void 0 : mI.storageGroup : void 0,
            iI = JI ? this._groupEntryName(JI) : this._name;
          rI = XM(eg._get(iI))[II]
        } catch (II) {}
        const EI = new Set(pI || []);
        if ("$active_feature_flags" === II) {
          if (!ni(JI) && !Zi(JI) || !ni(rI) && !Zi(rI) || !Zi(iI)) return void this._setCrossTabFeatureFlagChangesPending(II, !0);
          const pI = new Set(JI || []),
            mI = new Set(rI || []),
            gI = new Set(iI);
          new Set([...pI, ...gI]).forEach((II => {
            pI.has(II) !== gI.has(II) && EI.add(II)
          })), EI.forEach((II => {
            mI.has(II) === gI.has(II) && EI.delete(II)
          }))
        } else {
          if (!yi(iI)) return void(LM(rI, iI) ? this._pendingCrossTabFeatureFlagChanges.delete(II) : this._setCrossTabFeatureFlagChangesPending(II, !0));
          {
            if (!ni(JI) && !yi(JI) || ni(JI) && ci(iI) && ni(rI)) return void this._setCrossTabFeatureFlagChangesPending(II, !0);
            const pI = yi(JI) ? JI : {},
              mI = yi(rI) ? rI : {};
            new Set([...Object.keys(pI), ...Object.keys(iI)]).forEach((II => {
              II in pI == II in iI && LM(pI[II], iI[II]) || EI.add(II)
            })), EI.forEach((II => {
              II in mI == II in iI && LM(mI[II], iI[II]) && EI.delete(II)
            }))
          }
        }
        EI.size ? this._setCrossTabFeatureFlagChangesPending(II, EI) : this._pendingCrossTabFeatureFlagChanges.delete(II)
      }
      _saveDebounceMs() {
        var II;
        const JI = null === (II = this._config) || void 0 === II ? void 0 : II.persistence_save_debounce_ms;
        return Vi(JI) && JI > 0 ? JI : 0
      }
      _rememberCurrentCookieProperties(II) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (II) try {
            const JI = qg(II, this._config.cookie_persisted_properties || []),
              iI = Zg(JI, this._config.cookie_persisted_properties || []),
              pI = JSON.stringify(JI) + "|" + JSON.stringify(iI),
              rI = xg._get(this._name) || void 0;
            rI && yg(this._name, rI) === pI && (this._lastSeenCookiePropertiesFingerprint = pI, this._lastSeenMainCookieValue = rI)
          } catch (II) {} else try {
            const II = xg._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = II ? yg(this._name, II) : void 0, this._lastSeenMainCookieValue = II
          } catch (II) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(II) {
        let JI, iI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !iI || this._cookieSyncSuppressed || !II.cookieWinsOnConflict || "localstorage+cookie" !== II.persistence.toLowerCase()) return !1;
        try {
          JI = xg._get(this._name) || void 0
        } catch (II) {}
        if (!JI || JI === this._lastSeenMainCookieValue) return !1;
        const pI = yg(this._name, JI);
        let rI;
        try {
          rI = Hg(JSON.parse(JI))
        } catch (II) {
          return !1
        }
        if ((xg._get(this._name) || void 0) !== JI) return !1;
        this._lastSeenCookiePropertiesFingerprint = pI, this._lastSeenMainCookieValue = JI;
        const mI = Kg(this._name, JI),
          EI = [...Dg, ...mI.properties],
          kI = {};
        if (Object.keys(rI).forEach((II => {
            const JI = rI[II];
            (ni(JI) || Ni(JI) || "" === JI || "$user_state" === II && "anonymous" !== JI && "identified" !== JI) && (kI[II] = !0, delete rI[II])
          })), ci(rI)) return !1;
        const XI = "distinct_id" in rI || "anonymous" === rI.$user_state || "identified" === rI.$user_state,
          qI = this.props,
          hI = qI[yI],
          ZI = qI[HJ],
          KI = OE({}, qI);
        [...Dg, ...II.cookie_persisted_properties || []].forEach((II => {
          if (-1 !== EI.indexOf(II) && !(II in rI) && !kI[II] && (XI || "distinct_id" !== II && "$user_state" !== II)) {
            const JI = KI[II];
            (mI.isValid || -1 === Dg.indexOf(II) || !1 !== JI && 0 !== JI) && delete KI[II]
          }
        })), this.props = OE(KI, rI), kM.forEach((II => {
          const JI = II in this.props;
          II in qI === JI && LM(qI[II], this.props[II]) || (JI ? this._markPendingCrossTabFeatureFlagChanges(II, qI[II], this.props[II]) : this._setCrossTabFeatureFlagChangesPending(II, !0))
        })), !XI || "$user_state" in rI || "$user_state" in this.props || this._setProp(HJ, TJ);
        const cI = this.props[yI],
          nI = this.props[HJ];
        return !XI || cI === hI && nI === ZI || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, Fg._set(MM(this._name), !0), this._deleteProp(DI), this._deleteProp(gI), this._deleteProp(eI), this._deleteProp(wI), this._deleteProp(HI), this._deleteProp(xI), this._deleteProp(uI), this._deleteProp(MI), this._deleteProp(LI), "anonymous" !== nI || "identified" !== ZI && "anonymous" !== rI.$user_state && (ni(hI) || cI === hI) || (HM(this.props, rI), this._deleteProp(PI)), "identified" === nI ? this.props.$user_id = cI : delete this.props.$user_id, this._deleteProp(CI)), !0
      }
      consumeCookieIdentityChange() {
        const II = MM(this._name),
          JI = this._cookieIdentityChangePending || !!Fg._get(II);
        return this._cookieIdentityChangePending = !1, JI && Fg._remove(II), JI
      }
      _beginCookieSyncSuppression() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !II || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (ni(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[xM], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          II ? this._publishSuppressedCookieSnapshot() : ni(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(II) {
        -1 === wM.indexOf(II.persistence.toLowerCase()) && (SE.critical("Unknown persistence type " + II.persistence + "; falling back to localStorage+cookie"), II.persistence = "localStorage+cookie");
        const JI = function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const pI = [...Dg, ...II];
          return Zr(Zr({}, eg), {}, {
            _parse(II) {
              try {
                let mI, EI = {};
                try {
                  mI = xg._get(II) || void 0, EI = mI ? Hg(JSON.parse(mI)) : {}
                } catch (II) {}
                const gI = JSON.parse(eg._get(II) || "{}");
                let wI;
                if (JI) {
                  const JI = Kg(II, mI),
                    iI = [...Dg, ...JI.properties],
                    MI = {};
                  Object.keys(EI).forEach((II => {
                    const JI = EI[II];
                    Ni(JI) || "" === JI || "$user_state" === II && "anonymous" !== JI && "identified" !== JI || (MI[II] = JI)
                  }));
                  const uI = "distinct_id" in MI || "anonymous" === MI.$user_state || "identified" === MI.$user_state;
                  if (Object.keys(MI).length > 0) {
                    var rI;
                    const II = gI[yI],
                      mI = null !== (rI = gI.$user_state) && void 0 !== rI ? rI : TJ;
                    pI.forEach((II => {
                      if (-1 !== iI.indexOf(II) && !(II in EI) && (uI || "distinct_id" !== II && "$user_state" !== II)) {
                        const iI = gI[II];
                        (JI.isValid || -1 === Dg.indexOf(II) || !1 !== iI && 0 !== iI) && delete gI[II]
                      }
                    })), !uI || "$user_state" in EI || "$user_state" in gI || (gI[HJ] = TJ), !uI || ("distinct_id" in MI ? MI[yI] : gI[yI]) === II && ("$user_state" in MI ? MI[HJ] : gI[HJ]) === mI || (Pg.forEach((II => delete gI[II])), "identified" === MI.$user_state && "distinct_id" in MI ? gI.$user_id = MI[yI] : delete gI.$user_id, "identified" !== MI.$user_state && (delete gI[mJ], delete gI[PI]), delete gI.__alias)
                  }
                  wI = OE(gI, MI)
                } else wI = OE(EI, gI);
                return iI() || eg._set(II, wI), wI
              } catch (II) {}
              return null
            },
            _set(iI, pI, rI, mI, EI, gI) {
              const wI = eg._set(iI, pI, void 0, void 0, gI);
              try {
                const MI = qg(pI, II);
                if (Object.keys(MI).length) {
                  if (JI) {
                    const JI = Lg(iI),
                      uI = Zg(MI, II);
                    if (xg._set(JI, uI, rI, mI, EI, gI), xg._get(JI) !== JSON.stringify(uI)) {
                      xg._remove(JI, mI);
                      const II = qg(pI);
                      return xg._set(iI, II, rI, mI, EI, gI), wI
                    }
                  }
                  xg._set(iI, MI, rI, mI, EI, gI)
                }
              } catch (II) {
                eg._error(II)
              }
              return wI
            },
            _remove(II, JI) {
              try {
                null == lJ || lJ.localStorage.removeItem(II), xg._remove(II, JI), xg._remove(Lg(II), JI)
              } catch (II) {
                eg._error(II)
              }
            }
          })
        }(II.cookie_persisted_properties || [], II.cookieWinsOnConflict, (() => !!this._disabled));
        let iI, pI = !1,
          rI = !1;
        const mI = II.persistence.toLowerCase();
        return "localstorage" === mI && eg._is_supported() ? (iI = eg, rI = !0) : "localstorage+cookie" === mI && JI._is_supported() ? (iI = JI, rI = !0, pI = !0) : "sessionstorage" === mI && Fg._is_supported() ? iI = Fg : "memory" === mI ? iI = ng : "cookie" === mI && xg._is_supported() ? (iI = xg, pI = !0) : JI._is_supported() ? (iI = JI, rI = !0, pI = !0) : xg._is_supported() ? (iI = xg, pI = !0) : iI = ng, this._splitStorageEligible = rI, this._storesIdentityInCookie = pI, iI
      }
      _groupEntryName(II) {
        return `${this._name}__${II}`
      }
      _resolveSplitStorage(II) {
        return this._splitStorageEligible && !!II.split_storage
      }
      properties() {
        const II = {};
        return aE(this.props, ((JI, iI) => {
          const pI = ow(iI);
          if (!pI || "event" === pI.exposure) {
            var rI;
            if (null == pI || null === (rI = pI.shouldSkipFromEventProperties) || void 0 === rI ? void 0 : rI.call(pI, JI)) return;
            II[iI] = JI
          }
        })), II
      }
      load() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !II) return;
        const JI = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          iI = JI ? eg._parse(this._name) : null;
        let pI = {};
        if (JI) try {
          pI = Hg(xg._parse(this._name)), aE(pI, ((II, JI) => {
            (ni(II) || Ni(II) || "" === II) && delete pI[JI]
          }))
        } catch (II) {}
        const rI = this.LrI._parse(this._name);
        if (rI && (this.props = OE({}, rI)), this._splitStorage && this._loadGroupEntries(), JI && rI) {
          var mI, EI;
          const II = null == iI ? void 0 : iI[yI],
            JI = null !== (mI = null == iI ? void 0 : iI.$user_state) && void 0 !== mI ? mI : TJ,
            gI = rI[yI],
            wI = null !== (EI = rI.$user_state) && void 0 !== EI ? EI : TJ;
          if (gI !== II || wI !== JI) {
            this._cookieIdentityChangePending = !0, this._disabled || Fg._set(MM(this._name), !0);
            const iI = OE({}, this.props);
            Pg.forEach((II => delete iI[II])), "anonymous" !== wI || "identified" !== JI && "anonymous" !== pI.$user_state && (ni(II) || gI === II) || (HM(iI, pI), delete iI[PI]), this.props = iI;
            const rI = new Set;
            Pg.forEach((II => {
              var JI;
              const iI = null === (JI = ow(II)) || void 0 === JI ? void 0 : JI.storageGroup;
              iI && rI.add(iI)
            })), rI.forEach((II => {
              if (this._disabled) return;
              const JI = {};
              aE(this.props, ((iI, pI) => {
                var rI;
                (null === (rI = ow(pI)) || void 0 === rI ? void 0 : rI.storageGroup) === II && (JI[pI] = iI)
              })), ci(JI) ? (eg._remove(this._groupEntryName(II)), this._slotState[II] = {}) : eg._set(this._groupEntryName(II), JI) && (this._slotState[II] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(JI, II)
              })
            }))
          }
        }
        Fg._get(MM(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const II of Ww) {
          const JI = eg._parse(this._groupEntryName(II));
          if (JI && !ci(JI)) {
            const iI = this._slotWriteState(II);
            iI.persisted = !0, this._mainCarriesGroupKey(II) || (iI.fingerprint = this._entryFingerprint(JI, II)), this._groupEntryIsStale(II, JI) || OE(this.props, JI)
          }
        }
      }
      _mainCarriesGroupKey(II) {
        return Object.keys(this.props).some((JI => {
          var iI;
          return (null === (iI = ow(JI)) || void 0 === iI ? void 0 : iI.storageGroup) === II
        }))
      }
      _groupEntryIsStale(II, JI) {
        const iI = gM[II];
        if (!iI) return !1;
        const pI = JI[iI],
          rI = this.props[iI];
        return Vi(pI) && Vi(rI) && rI > pI
      }
      refreshKey(II) {
        var JI;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(II)) return;
        const iI = this._splitStorage ? null === (JI = ow(II)) || void 0 === JI ? void 0 : JI.storageGroup : void 0,
          pI = iI ? eg._parse(this._groupEntryName(iI)) : this.LrI._parse(this._name);
        if (pI && II in pI) this._setProp(II, pI[II], !1);
        else {
          if (iI) {
            const JI = this.LrI._parse(this._name);
            if (JI && II in JI) return void this._setProp(II, JI[II], !1)
          }
          this._deleteProp(II, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const II = this._saveDebounceMs();
        II > 0 ? ni(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), II)) : this._writeNow()
      }
      flush() {
        ni(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !II) return;
        II || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || PM.forEach((II => this.refreshKey(II))));
        const JI = !II && !this._storageMigrationInProgress;
        JI || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const iI = !!JI && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && SE.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(iI && this._crossTabFeatureFlagHandlers.forEach((II => II())));
        const pI = this._writeEntry(this.LrI, this._name, this.props, xM);
        "written" === pI && this._rememberCurrentCookieProperties(this.props), "failed" !== pI && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), iI && this._crossTabFeatureFlagHandlers.forEach((II => II()))
      }
      _writeNowSplit() {
        const {
          main: II,
          groups: JI
        } = this._partitionProps(), iI = this._writeEntry(this.LrI, this._name, II, xM);
        "written" === iI && this._rememberCurrentCookieProperties(II), "failed" !== iI && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), kM.forEach((II => {
          var JI;
          (null === (JI = ow(II)) || void 0 === JI ? void 0 : JI.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(II)
        })));
        for (const rI of Ww) {
          var pI;
          const II = JI[rI];
          if (ci(II) && !(null === (pI = this._slotState[rI]) || void 0 === pI ? void 0 : pI.persisted)) {
            kM.forEach((II => {
              var JI;
              (null === (JI = ow(II)) || void 0 === JI ? void 0 : JI.storageGroup) === rI && this._pendingCrossTabFeatureFlagChanges.delete(II)
            }));
            continue
          }
          const iI = this._writeEntry(eg, this._groupEntryName(rI), II, rI);
          "failed" !== iI && kM.forEach((II => {
            const JI = ow(II);
            (null == JI ? void 0 : JI.storageGroup) !== rI || "written" !== iI && JI.volatile || this._pendingCrossTabFeatureFlagChanges.delete(II)
          }))
        }
      }
      _partitionProps() {
        const II = {},
          JI = {
            flags: {},
            surveys: {}
          };
        return aE(this.props, ((iI, pI) => {
          var rI;
          const mI = null === (rI = ow(pI)) || void 0 === rI ? void 0 : rI.storageGroup;
          mI ? JI[mI][pI] = iI : II[pI] = iI
        })), {
          main: II,
          groups: JI
        }
      }
      _entryFingerprint(II, JI) {
        if (JI === xM) return JSON.stringify(II) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const iI = {};
        return aE(II, ((II, JI) => {
          var pI;
          iI[JI] = (null === (pI = ow(JI)) || void 0 === pI ? void 0 : pI.volatile) ? "__volatile__" : II
        })), JSON.stringify(iI)
      }
      _writeEntry(II, JI, iI, pI) {
        const rI = this._slotWriteState(pI);
        if (pI !== xM && !rI.GV && !ni(rI.fingerprint)) return "skipped";
        let mI;
        try {
          if (mI = this._entryFingerprint(iI, pI), mI === rI.fingerprint) return rI.GV = !1, "skipped"
        } catch (II) {
          mI = void 0
        }
        return II._set(JI, iI, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (rI.GV = !1, pI !== xM && (rI.persisted = !0), ni(mI) || (rI.fingerprint = mI), this._splitStorageEligible && (rI.storageValue = eg._get(JI)), "written") : (this._config.debug && SE.warn(`failed to persist storage entry "${JI}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: II = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), ni(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.LrI._remove(this._name, !1), this.LrI._remove(this._name, !0), !II && this._ownsSplitStorage)
          for (const JI of Ww) eg._remove(this._groupEntryName(JI));
        II ? delete this._slotState[xM] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(II, JI, iI) {
        if (yi(II)) {
          this.syncCookieProperties(), ni(JI) && (JI = "None"), this._expire_days = ni(iI) ? this._default_expiry : iI;
          let pI = !1;
          if (aE(II, ((II, iI) => {
              this.props.hasOwnProperty(iI) && this.props[iI] !== JI || (this._setProp(iI, II), pI = !0)
            })), pI) return this.save(), !0
        }
        return !1
      }
      register(II, JI) {
        if (yi(II)) {
          this.syncCookieProperties(), this._expire_days = ni(JI) ? this._default_expiry : JI;
          let iI = !1;
          if (aE(II, ((JI, pI) => {
              II.hasOwnProperty(pI) && (this.props[pI] !== JI || yi(JI) || Zi(JI)) && (this._setProp(pI, JI), iI = !0)
            })), iI) return this.save(), !0
        }
        return !1
      }
      unregister(II) {
        this.syncCookieProperties();
        const JI = "string" == typeof II ? [II] : II;
        let iI = !1;
        for (const pI of JI) pI in this.props && (this._deleteProp(pI), iI = !0);
        iI && this.save()
      }
      update_campaign_params() {
        const II = null == BJ ? void 0 : BJ.URL;
        if (II === this._campaign_params_url) return;
        const JI = vw(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          iI = !ci(QE(JI));
        return iI && this.register(JI), this._campaign_params_url = II, iI ? JI : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const II = null == BJ ? void 0 : BJ.referrer;
          return II ? Bw(II) : {}
        }())
      }
      update_referrer_info() {
        var II;
        this.register_once({
          $referrer: pM(),
          $referring_domain: (null == BJ ? void 0 : BJ.referrer) && (null === (II = dw(BJ.referrer)) || void 0 === II ? void 0 : II.host) || iM
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const II = rM(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [yJ]: this._storesIdentityInCookie ? {
            r: uM(II.r),
            u: II.u ? uM(II.u) : void 0
          } : II
        }, void 0)
      }
      get_initial_props() {
        const II = {};
        aE([KJ, ZJ], (JI => {
          const iI = this.props[JI];
          iI && aE(iI, (function(JI, iI) {
            II["$initial_" + Di(iI)] = JI
          }))
        }));
        const JI = this.props[yJ];
        if (JI) {
          const iI = function(II) {
            const JI = mM(II, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              iI = {};
            return aE(JI, (function(II, JI) {
              iI[`$initial_${Di(JI)}`] = II
            })), iI
          }(JI, this._config.disable_capture_url_hashes);
          OE(II, iI)
        }
        return II
      }
      safe_merge(II) {
        return aE(this.props, (function(JI, iI) {
          iI in II || (II[iI] = JI)
        })), II
      }
      update_config(II, JI, iI) {
        const pI = II.persistence !== JI.persistence,
          rI = !((II, JI) => {
            if (II.length !== JI.length) return !1;
            const iI = [...II].sort(),
              pI = [...JI].sort();
            return iI.every(((II, JI) => II === pI[JI]))
          })(II.cookie_persisted_properties || [], JI.cookie_persisted_properties || []),
          mI = pI || rI,
          EI = II.cookieWinsOnConflict !== JI.cookieWinsOnConflict,
          gI = II.disable_persistence || !!iI,
          wI = !!this._disabled && !gI;
        gI || this._syncCookieProperties(JI, wI), this._config = II, !gI && (pI || rI || EI) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(Zr(Zr({}, II), {}, {
          cookie_persisted_properties: JI.cookie_persisted_properties
        }), wI));
        const MI = mI || EI ? this._buildStorage(II) : this.LrI;
        this._truncateExistingPersonInfoForCookie();
        const uI = this._resolveSplitStorage(II),
          xI = mI || uI !== this._splitStorage,
          kI = !gI && (xI || II.cross_subdomain_cookie !== this._cross_subdomain || II.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(wI);
        this._storageMigrationInProgress = xI;
        try {
          if (this._default_expiry = this._expire_days = II.cookie_expiration, this.set_disabled(gI), this.set_cross_subdomain(II.cross_subdomain_cookie), this.set_secure(II.secure_cookie), xI) {
            const II = this.props;
            this.clear(), this.LrI = MI, this._splitStorage = uI, this.props = II, this.save()
          } else EI && (this.LrI = MI, gI || (delete this._slotState[xM], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, kI && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const II = this.props[yJ];
        if (!this._storesIdentityInCookie || !yi(II) || "string" != typeof II.r) return;
        const JI = uM(II.r),
          iI = "string" == typeof II.u ? uM(II.u) : II.u;
        JI === II.r && iI === II.u || this._setProp(yJ, Zr(Zr({}, II), {}, {
          r: JI,
          u: iI
        }))
      }
      set_disabled(II) {
        this._disabled = II, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(II) {
        II !== this._cross_subdomain && (this._cross_subdomain = II, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(II) {
        II !== this._secure && (this._secure = II, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(II, JI) {
        const iI = this.props.__timers || {};
        iI[II] = JI, this._setProp(WI, iI), this.save()
      }
      remove_event_timer(II) {
        const JI = this.props.__timers || {},
          iI = JI[II];
        return ni(iI) || (delete JI[II], this._setProp(WI, JI), this.save()), iI
      }
      get_property(II) {
        return this.props[II]
      }
      set_property(II, JI) {
        this._setProp(II, JI), this.save()
      }
      _setProp(II, JI) {
        let iI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var pI;
        const rI = this.props[II];
        this.props[II] = JI, iI && ("distinct_id" !== II && "$user_state" !== II || rI === JI || (this._localIdentityChangePending = !0), DM(II) && !LM(rI, JI) && this._metaIdentifierChangePending.add(II), this._markPendingCrossTabFeatureFlagChanges(II, rI, JI), (null === (pI = ow(II)) || void 0 === pI ? void 0 : pI.volatile) || this._markGroupDirty(II))
      }
      _deleteProp(II) {
        let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[II], JI && (eM(II) && this._setCrossTabFeatureFlagChangesPending(II, !0), DM(II) && this._metaIdentifierChangePending.add(II), this._markGroupDirty(II))
      }
      _markGroupDirty(II) {
        var JI;
        const iI = null === (JI = ow(II)) || void 0 === JI ? void 0 : JI.storageGroup;
        iI && (this._slotWriteState(iI).GV = !0)
      }
      _slotWriteState(II) {
        return this._slotState[II] || (this._slotState[II] = {})
      }
    };
    const hM = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      ZM = "events",
      KM = "cancelEvents",
      yM = "popover",
      cM = "api",
      nM = "widget",
      CM = "survey shown",
      FM = "survey dismissed",
      NM = "survey sent",
      AM = "$survey_id",
      VM = "$survey_iteration",
      bM = "$survey_last_seen_date",
      WM = "popover",
      GM = "inline";

    function jM(II) {
      let JI = !0;
      return {
        dispose() {
          if (JI) {
            JI = !1;
            const iI = II();
            iI && Ki(iI.then) && iI.then(void 0, (() => {}))
          }
        }
      }
    }
    const oM = "product tour shown",
      fM = "$product_tour_last_seen_date",
      sM = "$product_tour_type",
      tM = TE("[RateLimiter]");
    var SM = class {
      constructor(II) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = II => {
          const JI = II.text;
          if (JI && JI.length) try {
            (JSON.parse(JI).quota_limited || []).forEach((II => {
              tM.info(`${II||"events"} is quota limited.`), this.serverLimits[II] = (new Date).getTime() + 6e4
            }))
          } catch (II) {
            return void tM.warn(`could not rate limit - continuing. Error: "${null==II?void 0:II.message}"`, {
              text: JI
            })
          }
        }, this.instance = II, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var II;
        return (null === (II = this.instance.config.rate_limiting) || void 0 === II ? void 0 : II.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var II;
        return Math.max((null === (II = this.instance.config.rate_limiting) || void 0 === II ? void 0 : II.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var JI, iI, pI;
        const {
          captureEventsBurstLimit: rI,
          captureEventsPerSecond: mI
        } = this, EI = (new Date).getTime(), gI = null !== (JI = null === (iI = this.instance.persistence) || void 0 === iI ? void 0 : iI.get_property("$capture_rate_limit")) && void 0 !== JI ? JI : {
          tokens: rI,
          last: EI
        };
        gI.tokens += (EI - gI.last) / 1e3 * mI, gI.last = EI, gI.tokens > rI && (gI.tokens = rI);
        const wI = 1 > gI.tokens;
        if (wI || II || (gI.tokens = Math.max(0, gI.tokens - 1)), wI && !II) {
          const II = (Vi(gI.dropped) ? gI.dropped : 0) + 1;
          gI.dropped = II, !this.lastEventRateLimited && this._captureWarning(II) && (gI.dropped = 0)
        }
        return this.lastEventRateLimited = wI, null === (pI = this.instance.persistence) || void 0 === pI || pI.set_property("$capture_rate_limit", gI), {
          isRateLimited: wI,
          remainingTokens: gI.tokens
        }
      }
      _isPropertyAllowed(II) {
        const JI = this.instance.config.property_denylist;
        return !Zi(JI) || !JI.includes(II)
      }
      _triggeringPage() {
        var II;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == Ii ? void 0 : Ii.pathname)) return `${null!==(II=Ii.origin)&&void 0!==II?II:""}${Ii.pathname}`
      }
      _captureWarning(II) {
        var JI, iI;
        const {
          captureEventsBurstLimit: pI,
          captureEventsPerSecond: rI
        } = this, mI = this._triggeringPage(), EI = this._isPropertyAllowed("$session_id") ? null === (JI = (iI = this.instance).get_session_id) || void 0 === JI ? void 0 : JI.call(iI) : void 0, gI = [`${II} event(s) dropped since the last warning`, mI ? `triggered on ${mI}` : void 0, EI ? `session ${EI}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${gI}. Config is set to ${rI} events per second and ${pI} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(II) {
        const JI = this.serverLimits[II || "events"] || !1;
        return !1 !== JI && (new Date).getTime() < JI
      }
    };
    const TM = TE("[RemoteConfig]");
    var dM = class {
      constructor(II) {
        this._instance = II
      }
      get remoteConfig() {
        var II;
        return null === (II = wi._POSTHOG_REMOTE_CONFIG) || void 0 === II || null === (II = II[this._instance.config.token]) || void 0 === II ? void 0 : II.config
      }
      _loadRemoteConfigJs(II) {
        var JI, iI, pI;
        (null === (JI = wi.__PosthogExtensions__) || void 0 === JI ? void 0 : JI.loadExternalDependency) ? null === (iI = wi.__PosthogExtensions__) || void 0 === iI || null === (pI = iI.loadExternalDependency) || void 0 === pI || pI.call(iI, this._instance, "remote-config", (() => II(this.remoteConfig))): II()
      }
      _loadRemoteConfigJSON(II) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: II
        })
      }
      load() {
        try {
          if (this.remoteConfig) return TM.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void TM.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((II => {
            if (!II) return TM.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((II => {
              this._onRemoteConfig(II.json, II)
            }));
            this._onRemoteConfig(II)
          }))
        } catch (pI) {
          TM.error("Error loading remote config", pI), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(II, JI) {
        !II && JI && (0 === JI.statusCode ? JI.error || TM.warn("Failed to fetch remote config from PostHog.") : TM.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(II ? {
            ok: !0,
            config: II
          } : {
            ok: !1
          })
        } catch (II) {
          TM.error("Error applying remote config", II)
        }
        if (!1 !== (null == II ? void 0 : II.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var iI;
          null === (iI = this._instance.featureFlags) || void 0 === iI || iI.ensureFlagsLoaded()
        } catch (II) {
          TM.error("Error loading feature flags", II)
        }
      }
    };
    var aM = Uint8Array,
      OM = Uint16Array,
      YM = Uint32Array,
      RM = new aM([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      QM = new aM([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      UM = new aM([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      lM = function(II, JI) {
        for (var iI = new OM(31), pI = 0; 31 > pI; ++pI) iI[pI] = JI += 1 << II[pI - 1];
        var rI = new YM(iI[30]);
        for (pI = 1; 30 > pI; ++pI)
          for (var mI = iI[pI]; iI[pI + 1] > mI; ++mI) rI[mI] = mI - iI[pI] << 5 | pI;
        return [iI, rI]
      },
      vM = lM(RM, 2),
      zM = vM[1];
    vM[0][28] = 258, zM[258] = 28;
    for (var BM = lM(QM, 0)[1], Iu = new OM(32768), Ju = 0; 32768 > Ju; ++Ju) {
      var iu = (43690 & Ju) >>> 1 | (21845 & Ju) << 1;
      Iu[Ju] = ((65280 & (iu = (61680 & (iu = (52428 & iu) >>> 2 | (13107 & iu) << 2)) >>> 4 | (3855 & iu) << 4)) >>> 8 | (255 & iu) << 8) >>> 1
    }
    var pu = function(II, JI, iI) {
        for (var pI = II.length, rI = 0, mI = new OM(JI); pI > rI; ++rI) ++mI[II[rI] - 1];
        var EI, gI = new OM(JI);
        for (rI = 0; JI > rI; ++rI) gI[rI] = gI[rI - 1] + mI[rI - 1] << 1;
        if (iI) {
          EI = new OM(1 << JI);
          var wI = 15 - JI;
          for (rI = 0; pI > rI; ++rI)
            if (II[rI])
              for (var MI = rI << 4 | II[rI], uI = JI - II[rI], xI = gI[II[rI] - 1]++ << uI, kI = xI | (1 << uI) - 1; kI >= xI; ++xI) EI[Iu[xI] >>> wI] = MI
        } else
          for (EI = new OM(pI), rI = 0; pI > rI; ++rI) EI[rI] = Iu[gI[II[rI] - 1]++] >>> 15 - II[rI];
        return EI
      },
      ru = new aM(288);
    for (Ju = 0; 144 > Ju; ++Ju) ru[Ju] = 8;
    for (Ju = 144; 256 > Ju; ++Ju) ru[Ju] = 9;
    for (Ju = 256; 280 > Ju; ++Ju) ru[Ju] = 7;
    for (Ju = 280; 288 > Ju; ++Ju) ru[Ju] = 8;
    var mu = new aM(32);
    for (Ju = 0; 32 > Ju; ++Ju) mu[Ju] = 5;
    var Eu = pu(ru, 9, 0),
      gu = pu(mu, 5, 0),
      wu = function(II) {
        return (II / 8 | 0) + (7 & II && 1)
      },
      Mu = function(II, JI, iI) {
        (null == JI || 0 > JI) && (JI = 0), (null == iI || iI > II.length) && (iI = II.length);
        var pI = new(II instanceof OM ? OM : II instanceof YM ? YM : aM)(iI - JI);
        return pI.set(II.subarray(JI, iI)), pI
      },
      uu = function(II, JI, iI) {
        var pI = JI / 8 | 0;
        II[pI] |= iI <<= 7 & JI, II[pI + 1] |= iI >>> 8
      },
      xu = function(II, JI, iI) {
        var pI = JI / 8 | 0;
        II[pI] |= iI <<= 7 & JI, II[pI + 1] |= iI >>> 8, II[pI + 2] |= iI >>> 16
      },
      ku = function(II, JI) {
        for (var iI = [], pI = 0; II.length > pI; ++pI) II[pI] && iI.push({
          s: pI,
          f: II[pI]
        });
        var rI = iI.length,
          mI = iI.slice();
        if (!rI) return [new aM(0), 0];
        if (1 == rI) {
          var EI = new aM(iI[0].s + 1);
          return EI[iI[0].s] = 1, [EI, 1]
        }
        iI.sort((function(II, JI) {
          return II.f - JI.f
        })), iI.push({
          s: -1,
          f: 25001
        });
        var gI = iI[0],
          wI = iI[1],
          MI = 0,
          uI = 1,
          xI = 2;
        for (iI[0] = {
            s: -1,
            f: gI.f + wI.f,
            l: gI,
            r: wI
          }; uI != rI - 1;) gI = iI[iI[xI].f > iI[MI].f ? MI++ : xI++], wI = iI[MI != uI && iI[xI].f > iI[MI].f ? MI++ : xI++], iI[uI++] = {
          s: -1,
          f: gI.f + wI.f,
          l: gI,
          r: wI
        };
        var kI = mI[0].s;
        for (pI = 1; rI > pI; ++pI) mI[pI].s > kI && (kI = mI[pI].s);
        var eI = new OM(kI + 1),
          PI = eu(iI[uI - 1], eI, 0);
        if (PI > JI) {
          pI = 0;
          var DI = 0,
            LI = PI - JI,
            XI = 1 << LI;
          for (mI.sort((function(II, JI) {
              return eI[JI.s] - eI[II.s] || II.f - JI.f
            })); rI > pI; ++pI) {
            var HI = mI[pI].s;
            if (JI >= eI[HI]) break;
            DI += XI - (1 << PI - eI[HI]), eI[HI] = JI
          }
          for (DI >>>= LI; DI > 0;) {
            var qI = mI[pI].s;
            JI > eI[qI] ? DI -= 1 << JI - eI[qI]++ - 1 : ++pI
          }
          for (; pI >= 0 && DI; --pI) {
            var hI = mI[pI].s;
            eI[hI] == JI && (--eI[hI], ++DI)
          }
          PI = JI
        }
        return [new aM(eI), PI]
      },
      eu = function(II, JI, iI) {
        return -1 == II.s ? Math.max(eu(II.l, JI, iI + 1), eu(II.r, JI, iI + 1)) : JI[II.s] = iI
      },
      Pu = function(II) {
        for (var JI = II.length; JI && !II[--JI];);
        for (var iI = new OM(++JI), pI = 0, rI = II[0], mI = 1, EI = function(II) {
            iI[pI++] = II
          }, gI = 1; JI >= gI; ++gI)
          if (II[gI] == rI && gI != JI) ++mI;
          else {
            if (!rI && mI > 2) {
              for (; mI > 138; mI -= 138) EI(32754);
              mI > 2 && (EI(mI > 10 ? mI - 11 << 5 | 28690 : mI - 3 << 5 | 12305), mI = 0)
            } else if (mI > 3) {
              for (EI(rI), --mI; mI > 6; mI -= 6) EI(8304);
              mI > 2 && (EI(mI - 3 << 5 | 8208), mI = 0)
            }
            for (; mI--;) EI(rI);
            mI = 1, rI = II[gI]
          } return [iI.subarray(0, pI), JI]
      },
      Du = function(II, JI) {
        for (var iI = 0, pI = 0; JI.length > pI; ++pI) iI += II[pI] * JI[pI];
        return iI
      },
      Lu = function(II, JI, iI) {
        var pI = iI.length,
          rI = wu(JI + 2);
        II[rI] = 255 & pI, II[rI + 1] = pI >>> 8, II[rI + 2] = 255 ^ II[rI], II[rI + 3] = 255 ^ II[rI + 1];
        for (var mI = 0; pI > mI; ++mI) II[rI + mI + 4] = iI[mI];
        return 8 * (rI + 4 + pI)
      },
      Xu = function(II, JI, iI, pI, rI, mI, EI, gI, wI, MI, uI) {
        uu(JI, uI++, iI), ++rI[256];
        for (var xI = ku(rI, 15), kI = xI[0], eI = xI[1], PI = ku(mI, 15), DI = PI[0], LI = PI[1], XI = Pu(kI), HI = XI[0], qI = XI[1], hI = Pu(DI), ZI = hI[0], KI = hI[1], yI = new OM(19), cI = 0; HI.length > cI; ++cI) yI[31 & HI[cI]]++;
        for (cI = 0; ZI.length > cI; ++cI) yI[31 & ZI[cI]]++;
        for (var nI = ku(yI, 7), CI = nI[0], FI = nI[1], NI = 19; NI > 4 && !CI[UM[NI - 1]]; --NI);
        var AI, VI, bI, WI, GI = MI + 5 << 3,
          jI = Du(rI, ru) + Du(mI, mu) + EI,
          oI = Du(rI, kI) + Du(mI, DI) + EI + 14 + 3 * NI + Du(yI, CI) + (2 * yI[16] + 3 * yI[17] + 7 * yI[18]);
        if (jI >= GI && oI >= GI) return Lu(JI, uI, II.subarray(wI, wI + MI));
        if (uu(JI, uI, 1 + (jI > oI)), uI += 2, jI > oI) {
          AI = pu(kI, eI, 0), VI = kI, bI = pu(DI, LI, 0), WI = DI;
          var fI = pu(CI, FI, 0);
          for (uu(JI, uI, qI - 257), uu(JI, uI + 5, KI - 1), uu(JI, uI + 10, NI - 4), uI += 14, cI = 0; NI > cI; ++cI) uu(JI, uI + 3 * cI, CI[UM[cI]]);
          uI += 3 * NI;
          for (var sI = [HI, ZI], tI = 0; 2 > tI; ++tI) {
            var SI = sI[tI];
            for (cI = 0; SI.length > cI; ++cI) uu(JI, uI, fI[TI = 31 & SI[cI]]), uI += CI[TI], TI > 15 && (uu(JI, uI, SI[cI] >>> 5 & 127), uI += SI[cI] >>> 12)
          }
        } else AI = Eu, VI = ru, bI = gu, WI = mu;
        for (cI = 0; gI > cI; ++cI)
          if (pI[cI] > 255) {
            var TI;
            xu(JI, uI, AI[257 + (TI = pI[cI] >>> 18 & 31)]), uI += VI[TI + 257], TI > 7 && (uu(JI, uI, pI[cI] >>> 23 & 31), uI += RM[TI]);
            var dI = 31 & pI[cI];
            xu(JI, uI, bI[dI]), uI += WI[dI], dI > 3 && (xu(JI, uI, pI[cI] >>> 5 & 8191), uI += QM[dI])
          } else xu(JI, uI, AI[pI[cI]]), uI += VI[pI[cI]];
        return xu(JI, uI, AI[256]), uI + VI[256]
      },
      Hu = new YM([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      qu = (new aM(0), function() {
        for (var II = new YM(256), JI = 0; 256 > JI; ++JI) {
          for (var iI = JI, pI = 9; --pI;) iI = (1 & iI && 3988292384) ^ iI >>> 1;
          II[JI] = iI
        }
        return II
      }()),
      hu = function(II, JI, iI) {
        for (; iI; ++JI) II[JI] = iI, iI >>>= 8
      };
    const Zu = !!ii || !!Ji,
      Ku = new WeakMap,
      yu = "text/plain";
    let cu = 0,
      nu = !1;
    const Cu = (II, JI) => {
        const [iI, pI] = II.split("#"), [rI, mI] = iI.split("?");
        if (!mI) return II;
        const EI = mI.split("&").filter((II => II.split("=")[0] !== JI)).join("&");
        return `${rI}${EI?`?${EI}`:""}${pI?`#${pI}`:""}`
      },
      Fu = function(II, JI) {
        let iI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var pI;
        const [rI, mI] = II.split("?"), EI = Zr({}, JI), gI = null !== (pI = null == mI ? void 0 : mI.split("&").map((II => {
          var JI;
          const [pI, rI] = II.split("="), mI = iI && null !== (JI = EI[pI]) && void 0 !== JI ? JI : rI;
          return delete EI[pI], `${pI}=${mI}`
        }))) && void 0 !== pI ? pI : [], wI = function(II) {
          let JI, iI, pI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const rI = [];
          return aE(II, (function(II, pI) {
            ni(II) || ni(pI) || "undefined" === pI || (JI = encodeURIComponent((II => II instanceof File)(II) ? II.name : II.toString()), iI = encodeURIComponent(pI), rI[rI.length] = iI + "=" + JI)
          })), rI.join(pI)
        }(EI);
        return wI && gI.push(wI), gI.length > 0 ? `${rI}?${gI.join("&")}` : rI
      },
      Nu = II => {
        if (II._encodedBody) return II._encodedBody;
        const {
          data: JI,
          compression: iI
        } = II;
        if (!JI) return;
        if (iI === hM.GZipJS) {
          const II = function(II, JI) {
            void 0 === JI && (JI = {});
            var iI = function() {
                var II = 4294967295;
                return {
                  p(JI) {
                    for (var iI = II, pI = 0; JI.length > pI; ++pI) iI = qu[255 & iI ^ JI[pI]] ^ iI >>> 8;
                    II = iI
                  },
                  d: () => 4294967295 ^ II
                }
              }(),
              pI = II.length;
            iI.p(II);
            var rI, mI, EI, gI, wI = (gI = 10 + ((rI = JI).filename && rI.filename.length + 1 || 0), function(II, JI, iI, pI, rI, mI) {
                var EI = II.length,
                  gI = new aM(pI + EI + 5 * (1 + Math.floor(EI / 7e3)) + 8),
                  wI = gI.subarray(pI, gI.length - 8),
                  MI = 0;
                if (!JI || 8 > EI)
                  for (var uI = 0; EI >= uI; uI += 65535) {
                    var xI = uI + 65535;
                    EI > xI ? MI = Lu(wI, MI, II.subarray(uI, xI)) : (wI[uI] = mI, MI = Lu(wI, MI, II.subarray(uI, EI)))
                  } else {
                    for (var kI = Hu[JI - 1], eI = kI >>> 13, PI = 8191 & kI, DI = (1 << iI) - 1, LI = new OM(32768), XI = new OM(DI + 1), HI = Math.ceil(iI / 3), qI = 2 * HI, hI = function(JI) {
                        return (II[JI] ^ II[JI + 1] << HI ^ II[JI + 2] << qI) & DI
                      }, ZI = new YM(25e3), KI = new OM(288), yI = new OM(32), cI = 0, nI = 0, CI = (uI = 0, 0), FI = 0, NI = 0; EI > uI; ++uI) {
                      var AI = hI(uI),
                        VI = 32767 & uI,
                        bI = XI[AI];
                      if (LI[VI] = bI, XI[AI] = VI, uI >= FI) {
                        var WI = EI - uI;
                        if ((cI > 7e3 || CI > 24576) && WI > 423) {
                          MI = Xu(II, wI, 0, ZI, KI, yI, nI, CI, NI, uI - NI, MI), CI = cI = nI = 0, NI = uI;
                          for (var GI = 0; 286 > GI; ++GI) KI[GI] = 0;
                          for (GI = 0; 30 > GI; ++GI) yI[GI] = 0
                        }
                        var jI = 2,
                          oI = 0,
                          fI = PI,
                          sI = VI - bI & 32767;
                        if (WI > 2 && AI == hI(uI - sI))
                          for (var tI = Math.min(eI, WI) - 1, SI = Math.min(32767, uI), TI = Math.min(258, WI); SI >= sI && --fI && VI != bI;) {
                            if (II[uI + jI] == II[uI + jI - sI]) {
                              for (var dI = 0; TI > dI && II[uI + dI] == II[uI + dI - sI]; ++dI);
                              if (dI > jI) {
                                if (jI = dI, oI = sI, dI > tI) break;
                                var aI = Math.min(sI, dI - 2),
                                  OI = 0;
                                for (GI = 0; aI > GI; ++GI) {
                                  var YI = uI - sI + GI + 32768 & 32767,
                                    RI = YI - LI[YI] + 32768 & 32767;
                                  RI > OI && (OI = RI, bI = YI)
                                }
                              }
                            }
                            sI += (VI = bI) - (bI = LI[VI]) + 32768 & 32767
                          }
                        if (oI) {
                          ZI[CI++] = 268435456 | zM[jI] << 18 | BM[oI];
                          var QI = 31 & zM[jI],
                            UI = 31 & BM[oI];
                          nI += RM[QI] + QM[UI], ++KI[257 + QI], ++yI[UI], FI = uI + jI, ++cI
                        } else ZI[CI++] = II[uI], ++KI[II[uI]]
                      }
                    }
                    MI = Xu(II, wI, mI, ZI, KI, yI, nI, CI, NI, uI - NI, MI)
                  }
                return Mu(gI, 0, pI + wu(MI) + 8)
              }(mI = II, null == (EI = JI).level ? 6 : EI.level, null == EI.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(mI.length)))) : 12 + EI.mem, gI, 0, !0)),
              MI = wI.length;
            return function(II, JI) {
              var iI = JI.filename;
              if (II[0] = 31, II[1] = 139, II[2] = 8, II[8] = 2 > JI.level ? 4 : 9 == JI.level ? 2 : 0, II[9] = 3, 0 != JI.mtime && hu(II, 4, Math.floor(new Date(JI.mtime || Date.now()) / 1e3)), iI) {
                II[3] = 8;
                for (var pI = 0; iI.length >= pI; ++pI) II[pI + 10] = iI.charCodeAt(pI)
              }
            }(wI, JI), hu(wI, MI - 8, iI.d()), hu(wI, MI - 4, pI), wI
          }(function(II) {
            var JI = II.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(II);
            for (var iI = new aM(II.length + (II.length >>> 1)), pI = 0, rI = function(II) {
                iI[pI++] = II
              }, mI = 0; JI > mI; ++mI) {
              if (pI + 5 > iI.length) {
                var EI = new aM(pI + 8 + (JI - mI << 1));
                EI.set(iI), iI = EI
              }
              var gI = II.charCodeAt(mI);
              128 > gI ? rI(gI) : 2048 > gI ? (rI(192 | gI >>> 6), rI(128 | 63 & gI)) : gI > 55295 && 57344 > gI ? (rI(240 | (gI = 65536 + (1047552 & gI) | 1023 & II.charCodeAt(++mI)) >>> 18), rI(128 | gI >>> 12 & 63), rI(128 | gI >>> 6 & 63), rI(128 | 63 & gI)) : (rI(224 | gI >>> 12), rI(128 | gI >>> 6 & 63), rI(128 | 63 & gI))
            }
            return Mu(iI, 0, pI)
          }(Tw(JI)), {
            mtime: 0
          });
          return {
            contentType: yu,
            body: II.buffer.slice(II.byteOffset, II.byteOffset + II.byteLength),
            estimatedSize: II.byteLength
          }
        }
        if (iI === hM.Base64) {
          const II = function(II) {
              return II ? btoa(encodeURIComponent(II).replace(/%([0-9A-F]{2})/g, ((II, JI) => String.fromCharCode(parseInt(JI, 16))))) : II
            }(Tw(JI)),
            iI = (II => "data=" + encodeURIComponent("string" == typeof II ? II : Tw(II)))(II);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: iI,
            estimatedSize: new Blob([iI]).size
          }
        }
        const pI = Tw(JI);
        return {
          contentType: "application/json",
          body: pI,
          estimatedSize: new Blob([pI]).size
        }
      },
      Au = II => {
        const JI = () => "sendBeacon" === II.transport ? {
          url: Fu(II.url, {
            compression: hM.Base64
          }),
          encodedBody: Nu(Zr(Zr({}, II), {}, {
            compression: hM.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: Cu(II.url, "compression"),
          encodedBody: Nu(Zr(Zr({}, II), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let iI;
        try {
          iI = Nu(II)
        } catch (iI) {
          if (Zm(II.compression, aw(II.url, "compression"))) return SE.error("Failed to gzip request body, sending uncompressed payload", iI), JI();
          throw iI
        }
        return iI && Zm(II.compression, aw(II.url, "compression")) && !((pI = iI.body) instanceof ArrayBuffer ? hm(new Uint8Array(pI)) : ArrayBuffer.isView(pI) && hm(new Uint8Array(pI.buffer, pI.byteOffset, pI.byteLength))) ? (nu = !0, JI()) : {
          url: II.url,
          encodedBody: iI
        };
        var pI
      },
      Vu = II => {
        try {
          return Au(II)
        } catch (mI) {
          var JI;
          return SE.error(mI), void(null === (JI = II.callback) || void 0 === JI || JI.call(II, {
            statusCode: 0,
            error: mI
          }))
        }
      },
      bu = function() {
        var II = Yi((function*(II) {
          const JI = yield function(II) {
            return Fm.apply(this, arguments)
          }(Tw(II.data), mI.DEBUG, {
            rethrow: !0
          });
          if (!JI) return II;
          const iI = yield JI.arrayBuffer();
          return Zr(Zr({}, II), {}, {
            _encodedBody: {
              contentType: yu,
              body: iI,
              estimatedSize: iI.byteLength
            }
          })
        }));
        return function(JI) {
          return II.apply(this, arguments)
        }
      }(),
      Wu = /Failed to fetch|NetworkError|Load failed/i,
      Gu = II => "TypeError" === (null == II ? void 0 : II.name) && Wu.test((null == II ? void 0 : II.message) || ""),
      ju = II => {
        try {
          const JI = function(II) {
            let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof II || !II) return;
            const iI = II.trim(),
              pI = /^\d+\s*,/.test(iI) ? iI.slice(0, iI.indexOf(",")).trim() : iI;
            if (/^\d+$/.test(pI)) {
              const II = 1e3 * Math.min(Number(pI), 300);
              return II > 0 ? II : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(pI)) return;
            const rI = /^\w{3} \w{3} /.test(pI) ? pI + " GMT" : pI,
              mI = Date.parse(rI) - JI;
            return Number.isFinite(mI) && mI > 0 ? Math.min(mI, wr) : void 0
          }(II());
          return ni(JI) ? void 0 : Math.min(JI, 3e4)
        } catch (II) {
          return
        }
      },
      ou = II => {
        const JI = Vu(II);
        if (!JI) return;
        const iI = new ii;
        Ku.set(iI, !0);
        const {
          url: pI,
          encodedBody: rI
        } = JI;
        iI.open(II.method || "GET", pI, !0);
        const {
          contentType: mI,
          body: EI
        } = null != rI ? rI : {};
        aE(II.headers, (function(II, JI) {
          iI.setRequestHeader(JI, II)
        })), mI && iI.setRequestHeader("Content-Type", mI), II.timeout && (iI.timeout = II.timeout), iI.onreadystatechange = () => {
          if (4 === iI.readyState) {
            var JI;
            const pI = {
              statusCode: iI.status,
              text: iI.responseText
            };
            if (200 === iI.status) try {
              pI.json = JSON.parse(iI.responseText)
            } catch (II) {}
            null === (JI = II.callback) || void 0 === JI || JI.call(II, pI, ju((() => iI.getResponseHeader("Retry-After"))))
          }
        }, iI.send(EI)
      },
      fu = II => {
        const JI = Vu(II);
        if (!JI) return;
        const {
          url: iI,
          encodedBody: pI
        } = JI, {
          contentType: rI,
          body: mI,
          estimatedSize: EI
        } = null != pI ? pI : {}, gI = new Headers;
        aE(II.headers, (function(II, JI) {
          gI.append(JI, II)
        })), rI && gI.append("Content-Type", rI);
        let wI = null,
          MI = !1;
        if (ri) {
          const JI = new ri;
          wI = {
            signal: JI.signal,
            timeout: setTimeout((() => {
              MI = !0;
              try {
                JI.abort(kr("AbortError", "PostHog request timed out" + ((iI = II.timeout) ? ` after ${iI}ms` : "")))
              } catch (II) {
                xI(II)
              }
              var iI
            }), II.timeout)
          }
        }
        let uI = !1;
        const xI = JI => {
          var iI;
          uI || (uI = !0, MI && "AbortError" === (null == JI ? void 0 : JI.name) || Gu(JI) ? SE.warn(JI) : SE.error(JI), null === (iI = II.callback) || void 0 === iI || iI.call(II, {
            statusCode: 0,
            error: JI
          }))
        };
        let kI = 0;
        const eI = () => {
          cu -= kI, kI = 0, wI && clearTimeout(wI.timeout)
        };
        try {
          const JI = Zr({
              method: (null == II ? void 0 : II.method) || "GET",
              headers: gI,
              referrerPolicy: "strict-origin",
              body: mI,
              signal: null == wI ? void 0 : wI.signal
            }, II.fetchOptions),
            pI = null != EI ? EI : ni(mI) ? 0 : void 0;
          JI.keepalive = "POST" === JI.method && !II._keepaliveDisabled && !1 !== JI.keepalive && JI.body === mI && !ni(pI) && pI >= 0 && 52428.8 > cu + pI, JI.keepalive && (kI = pI, cu += kI), Ji(iI, JI).then((JI => JI.text().then((iI => {
            var pI;
            if (uI) return;
            const rI = {
              statusCode: JI.status,
              text: iI
            };
            if (200 === JI.status) try {
              rI.json = JSON.parse(iI)
            } catch (II) {
              SE.error(II)
            }
            uI = !0, eI(), null === (pI = II.callback) || void 0 === pI || pI.call(II, rI, ju((() => JI.headers.get("Retry-After"))))
          })))).catch((II => {
            eI(), xI(II)
          })).finally(eI)
        } catch (II) {
          eI(), xI(II)
        }
      },
      su = II => {
        try {
          var JI;
          const {
            url: iI,
            encodedBody: pI
          } = Au(II), {
            contentType: rI,
            body: mI,
            estimatedSize: EI
          } = null != pI ? pI : {};
          if (!mI) return;
          const gI = mI instanceof Blob ? mI : new Blob([mI], {
            type: rI
          });
          if (zJ.sendBeacon(iI, gI)) return;
          const wI = Zi(II.data) ? II.data : null === (JI = II.data) || void 0 === JI ? void 0 : JI.batch;
          if (Zi(wI) && wI.length > 1 && (null != EI ? EI : 0) > 16384) {
            const JI = Math.ceil(wI.length / 2),
              iI = JI => Zi(II.data) ? JI : Zr(Zr({}, II.data), {}, {
                batch: JI
              });
            return su(Zr(Zr({}, II), {}, {
              data: iI(wI.slice(0, JI))
            })), void su(Zr(Zr({}, II), {}, {
              data: iI(wI.slice(JI))
            }))
          }
          SE.warn(`Beacon of ~${null!=EI?EI:0} bytes was rejected by the browser, falling back to ${Ji?"fetch":"XHR"}`), Ji ? fu(Zr(Zr({}, II), {}, {
            _keepaliveDisabled: !0
          })) : ou(II)
        } catch (II) {
          SE.warn("Beacon send failed", II)
        }
      },
      tu = (II, JI, iI, pI) => {
        const rI = "query" === pI ? "POST" === JI ? "sent_at" : "_" : void 0;
        return Fu(iI === hM.GZipJS ? Cu(II, "compression") : II, Zr(Zr({}, rI ? {
          [rI]: Date.now().toString()
        } : {}), iI === hM.GZipJS ? {} : {
          compression: iI
        }))
      },
      Su = (() => {
        const II = [];
        return Ji && II.push({
          transport: "fetch",
          method: fu
        }), ii && II.push({
          transport: "XHR",
          method: ou
        }), (null == zJ ? void 0 : zJ.sendBeacon) && II.push({
          transport: "sendBeacon",
          method: su
        }), II
      })();
    let Tu = !Zu && -1 === (null == Ei ? void 0 : Ei.indexOf("MSIE")) && -1 === (null == Ei ? void 0 : Ei.indexOf("Mozilla"));

    function du(II, JI, iI) {
      var pI, rI, mI;
      iI && (JI = Zr(Zr({}, JI), {}, {
        callback: II => iI(II)
      })), II.__loaded ? Tu ? II.__request_queue.push(JI) : II.rateLimiter.isServerRateLimited(JI.batchKey) ? JI.fireCallbackOnDrop && (null === (rI = JI.callback) || void 0 === rI || rI.call(JI, {
        statusCode: 429
      })) : (JI.transport = JI.transport || II.config.api_transport, JI.headers = Zr(Zr({}, II.config.request_headers), JI.headers), JI.compression = "best-available" === JI.compression ? null !== (pI = II.compression) && void 0 !== pI ? pI : JI.compressionFallback : JI.compression, (ni(II.config.disable_beacon) ? II.config.__preview_disable_beacon : II.config.disable_beacon) && (JI.disableTransport = ["sendBeacon"]), JI.fetchOptions = JI.fetchOptions || II.config.fetch_options, ((II, JI) => {
        var iI, pI, rI;
        const mI = Zr(Zr({}, II), {}, {
          callback: null != JI ? JI : JI => {
            var iI;
            return null === (iI = II.callback) || void 0 === iI ? void 0 : iI.call(II, JI)
          }
        });
        mI.timeout = mI.timeout || 6e4;
        const EI = null !== (iI = mI.transport) && void 0 !== iI ? iI : "fetch";
        "sendBeacon" === EI && ni(mI.compression) && mI.data && (mI.compression = hM.Base64), "POST" === mI.method && mI.data && ("capture-body" === mI.timestampMode ? mI.data = (II => {
          var JI, iI;
          const pI = (Zi(II) ? II : [II]).map((II => Zr(Zr({}, II), II.timestamp instanceof Date && !isNaN(II.timestamp.getTime()) ? {
              timestamp: II.timestamp.toISOString()
            } : {}))),
            rI = pI[0];
          return {
            api_key: null !== (JI = null == rI || null === (iI = rI.properties) || void 0 === iI ? void 0 : iI.token) && void 0 !== JI ? JI : null == rI ? void 0 : rI.token,
            batch: pI,
            sent_at: (new Date).toISOString()
          }
        })(mI.data) : "body" === mI.timestampMode && (mI.data = function(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return Zi(II) ? II.map((II => Zr(Zr({}, II), {}, {
            sent_at: JI
          }))) : Zr(Zr({}, II), {}, {
            sent_at: JI
          })
        }(mI.data))), mI.url = tu(mI.url, mI.method, mI.compression, mI.timestampMode);
        const gI = Su.filter((II => !mI.disableTransport || !II.transport || !mI.disableTransport.includes(II.transport))),
          wI = null !== (pI = null === (rI = function(II, JI) {
            for (let iI = 0; II.length > iI; iI++)
              if (JI(II[iI])) return II[iI]
          }(gI, (II => II.transport === EI))) || void 0 === rI ? void 0 : rI.method) && void 0 !== pI ? pI : gI[0].method;
        if (!wI) throw new Error("No available transport method");
        const MI = II => {
          try {
            wI(II)
          } catch (II) {
            var JI;
            Gu(II) ? SE.warn(II) : SE.error(II), null === (JI = mI.callback) || void 0 === JI || JI.call(mI, {
              statusCode: 0,
              error: II
            })
          }
        };
        "sendBeacon" !== EI && !mI.preferSyncCompression && mI.data && mI.compression === hM.GZipJS && mi && "undefined" != typeof Promise && !nu ? bu(mI).then((II => {
          MI(II)
        })).catch((JI => {
          if (Km(JI)) return nu = !0, void MI(Zr(Zr({}, mI), {}, {
            compression: void 0,
            url: tu(II.url, II.method, void 0, II.timestampMode)
          }));
          (II => {
            if (!II || "object" != typeof II) return !1;
            const JI = "name" in II ? String(II.name) : "";
            return Km(II) || JI === qm
          })(JI) && (nu = !0), MI(mI)
        })) : MI(mI)
      })(JI, ((pI, rI) => {
        var mI, EI, gI;
        II.rateLimiter.checkForLimiting(pI), 400 > pI.statusCode || null === (mI = (EI = II.config).on_request_error) || void 0 === mI || mI.call(EI, pI), iI ? iI(pI, rI) : null === (gI = JI.callback) || void 0 === gI || gI.call(JI, pI)
      }))) : JI.fireCallbackOnDrop && (null === (mI = JI.callback) || void 0 === mI || mI.call(JI, {
        statusCode: 0
      }))
    }
    var au = class {
      constructor(II, JI) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = li((null == JI ? void 0 : JI.flush_interval_ms) || 3e3, 250, 5e3, SE.createLogger("flush interval"), 3e3), this._sendRequest = II
      }
      enqueue(II) {
        this._queue.push(II), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const II = this._queue.length > 0 ? this._formatQueue() : {},
          JI = Object.values(II);
        [...JI.filter((II => 0 === II.url.indexOf("/e"))), ...JI.filter((II => 0 !== II.url.indexOf("/e")))].map((II => {
          this._sendRequestSafely(Zr(Zr({}, II), {}, {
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
          const II = this._formatQueue();
          for (const JI in II) this._sendRequestSafely(II[JI])
        }
      }
      _sendRequestSafely(II, JI) {
        try {
          this._sendRequest(II, JI)
        } catch (II) {
          SE.error(II)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const II = {},
          JI = {};
        aE(this._queue, (iI => {
          var pI;
          const rI = iI,
            mI = ((rI ? rI.batchKey : null) || rI.url) + (rI.batchGroup ? `:${rI.batchGroup}` : "");
          ni(II[mI]) && (II[mI] = Zr(Zr({}, rI), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), JI[mI] = []), null === (pI = II[mI].data) || void 0 === pI || pI.push(rI.data), rI.callback && JI[mI].push(rI.callback)
        }));
        for (const iI in JI) {
          const pI = JI[iI];
          pI.length && (II[iI].callback = II => {
            for (const JI of pI) JI(II)
          })
        }
        return this._queue = [], II
      }
    };
    const Ou = ["retriesPerformedSoFar"];
    var Yu = class {
        constructor(II) {
          this._instance = II, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!ni(lJ) && "onLine" in lJ.navigator) {
            if (this._areWeOnline = lJ.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, zE(lJ, "online", this._onlineListener), zE(lJ, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(II, JI) {
          let {
            retriesPerformedSoFar: iI
          } = II, pI = Nm(II, Ou);
          bi(iI) && (pI.url = Fu(pI.url, {
            retry_count: iI
          })), du(this._instance, JI ? Zr(Zr({}, pI), {}, {
            transport: JI
          }) : pI, ((II, JI) => {
            var rI;
            if (200 !== II.statusCode && (400 > II.statusCode || II.statusCode >= 500)) {
              if ((0 === II.statusCode ? 3 : 10) > (null != iI ? iI : 0)) return void this._enqueue(Zr({
                retriesPerformedSoFar: iI
              }, pI), JI);
              0 === II.statusCode && SE.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=iI?iI:0} retries.`)
            }
            null === (rI = pI.callback) || void 0 === rI || rI.call(pI, II)
          }))
        }
        _enqueue(II, JI) {
          const iI = II.retriesPerformedSoFar || 0;
          II.retriesPerformedSoFar = iI + 1;
          const pI = Math.max(function(II) {
              const JI = 3e3 * Math.pow(2, II),
                iI = JI / 2,
                pI = Math.min(18e5, JI),
                rI = (Math.random() - .5) * (pI - iI);
              return Math.ceil(pI + rI)
            }(iI), null != JI ? JI : 0),
            rI = Date.now() + pI;
          this._queue.push({
            retryAt: rI,
            requestOptions: II
          });
          let mI = `Enqueued failed request for retry in ${pI}`;
          navigator.onLine || (mI += " (Browser is offline)"), SE.warn(mI), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const II = Date.now(),
            JI = [],
            iI = this._queue.filter((iI => II > iI.retryAt || (JI.push(iI), !1)));
          if (this._queue = JI, iI.length > 0)
            for (const {
                requestOptions: pI
              }
              of iI) this.retriableRequest(pI)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, ni(lJ) || (this._onlineListener && (lJ.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (lJ.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: II
            }
            of this._queue) try {
            this._instance._send_request(Zr(Zr({}, II), {}, {
              callback: Zi(II.data) ? void 0 : II.callback,
              transport: "sendBeacon"
            }))
          } catch (pI) {
            SE.error(pI)
          }
          this._queue = []
        }
      },
      Ru = class {
        constructor(II) {
          this._instance = II, this._updateScrollData = () => {
            var II, JI, iI, pI;
            this._context || (this._context = {});
            const rI = this.scrollElement(),
              mI = this.scrollY(),
              EI = rI ? Math.max(0, rI.scrollHeight - rI.clientHeight) : 0,
              gI = mI + ((null == rI ? void 0 : rI.clientHeight) || 0),
              wI = (null == rI ? void 0 : rI.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(mI), this._context.maxScrollY = Math.max(mI, null !== (II = this._context.maxScrollY) && void 0 !== II ? II : 0), this._context.maxScrollHeight = Math.max(EI, null !== (JI = this._context.maxScrollHeight) && void 0 !== JI ? JI : 0), this._context.lastContentY = gI, this._context.maxContentY = Math.max(gI, null !== (iI = this._context.maxContentY) && void 0 !== iI ? iI : 0), this._context.maxContentHeight = Math.max(wI, null !== (pI = this._context.maxContentHeight) && void 0 !== pI ? pI : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const II = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), II
        }
        startMeasuringScrollPosition() {
          zE(lJ, "scroll", this._updateScrollData, {
            capture: !0
          }), zE(lJ, "scrollend", this._updateScrollData, {
            capture: !0
          }), zE(lJ, "resize", this._updateScrollData)
        }
        scrollElement() {
          var II;
          if (!this._scrollRoot) return null == lJ || null === (II = lJ.document) || void 0 === II ? void 0 : II.documentElement;
          {
            const II = Zi(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const iI of II) {
              var JI;
              const II = null == lJ || null === (JI = lJ.document) || void 0 === JI ? void 0 : JI.querySelector(iI);
              if (II) return II
            }
          }
        }
        _scrollPosition(II) {
          var JI, iI;
          const pI = "y" === II ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const II = this.scrollElement();
            return II && II[pI] || 0
          }
          return lJ ? "y" === II ? lJ.scrollY || lJ.pageYOffset || (null === (JI = lJ.document) || void 0 === JI || null === (JI = JI.documentElement) || void 0 === JI ? void 0 : JI.scrollTop) || 0 : lJ.scrollX || lJ.pageXOffset || (null === (iI = lJ.document) || void 0 === iI || null === (iI = iI.documentElement) || void 0 === iI ? void 0 : iI.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const Qu = II => rM(null == II ? void 0 : II.config.mask_personal_data_properties, null == II ? void 0 : II.config.custom_personal_data_properties, null == II ? void 0 : II.config.disable_capture_url_hashes);
    var Uu = class {
        constructor(II, JI, iI, pI) {
          this._onSessionIdCallback = II => {
            const JI = this._getStored();
            if (JI && JI.sessionId === II) return;
            const iI = {
              sessionId: II,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [qJ]: iI
            })
          }, this._instance = II, this._sessionIdManager = JI, this._persistence = iI, this._sessionSourceParamGenerator = pI || Qu, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[qJ]
        }
        getSetOnceProps() {
          var II;
          const JI = null === (II = this._getStored()) || void 0 === II ? void 0 : II.props;
          return JI ? "r" in JI ? mM(JI, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: JI.referringDomain,
            $pathname: JI.initialPathName,
            utm_source: JI.utm_source,
            utm_campaign: JI.utm_campaign,
            utm_medium: JI.utm_medium,
            utm_content: JI.utm_content,
            utm_term: JI.utm_term
          } : {}
        }
        getSessionProps() {
          const II = {};
          return aE(QE(this.getSetOnceProps()), ((JI, iI) => {
            "$current_url" === iI && (iI = "url"), II[`$session_entry_${Di(iI)}`] = JI
          })), II
        }
      },
      lu = class {
        on(II, JI) {
          return this._events[II] || (this._events[II] = []), this._events[II].push(JI), () => {
            this._events[II] = this._events[II].filter((II => II !== JI))
          }
        }
        emit(II, JI) {
          for (const iI of this._events[II] || []) iI(JI);
          for (const iI of this._events["*"] || []) iI(II, JI)
        }
        constructor() {
          this._events = {}
        }
      };
    const vu = TE("[SessionId]"),
      zu = 864e5;
    var Bu = class {
      on(II, JI) {
        return this._eventEmitter.on(II, JI)
      }
      constructor(II, JI, iI) {
        var pI;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new lu, this._sessionHasBeenIdleTooLong = (II, JI) => !(!bi(II) || !bi(JI)) && Math.abs(II - JI) > this.sessionTimeoutMs, !II.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === II.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = II.config, this._persistence = II.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = JI || Eg, this._windowIdGenerator = iI || Eg;
        const rI = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * li(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, vu.createLogger("session_idle_timeout_seconds"), 1800), II.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + rI + "_window_id", this._primary_window_exists_storage_key = "ph_" + rI + "_primary_window_exists", this._canUseSessionStorage()) {
          const II = Fg._parse(this._window_id_storage_key),
            JI = Fg._parse(this._primary_window_exists_storage_key);
          II && !JI ? this._windowId = II : Fg._remove(this._window_id_storage_key), Fg._set(this._primary_window_exists_storage_key, !0)
        }(null === (pI = this._config.bootstrap) || void 0 === pI ? void 0 : pI.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(II) {
        return ni(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(II), this._sessionId && II(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((JI => JI !== II))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && Fg._is_supported()
      }
      _setWindowId(II) {
        II !== this._windowId && (this._windowId = II, this._canUseSessionStorage() && Fg._set(this._window_id_storage_key, II))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? Fg._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(II) {
        const JI = this._lastPersistedActivityTimestamp;
        return !Ni(JI) && !Ni(II) && 5e3 > Math.abs(II - JI)
      }
      _setSessionId(II, JI, iI) {
        const pI = JI !== this._sessionActivityTimestamp,
          rI = !(II !== this._sessionId || iI !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = iI, this._sessionActivityTimestamp = JI, this._sessionId = II, rI && !pI || rI && this._isActivityChangeBelowGranularity(JI) || (this._lastPersistedActivityTimestamp = JI, this._persistence.register({
          [zI]: [JI, II, iI]
        }))
      }
      _useCrossTabRefreshHardening() {
        var II;
        const JI = null === (II = this._config) || void 0 === II ? void 0 : II.persistence_save_debounce_ms;
        return bi(JI) && JI > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(zI) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var II;
        if (Ni(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, JI, iI] = this._getSessionId();
        JI === this._sessionId && iI === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [zI]: [this._sessionActivityTimestamp, null !== (II = this._sessionId) && void 0 !== II ? II : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [II] = this._getSessionId(), JI = bi(II) ? II : 0, iI = bi(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(JI, iI)
      }
      _isSessionIdleAfterCrossTabRefresh(II) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(II, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const II = this._persistence.props[zI];
        return Zi(II) && 2 === II.length && II.push(II[0]), II || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const iI = function(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const iI = (II => {
              const JI = II.replace(/-/g, "");
              if (32 !== JI.length) throw new Error("Not a valid UUID");
              if ("7" !== JI[12]) throw new Error("Not a UUIDv7");
              return parseInt(JI.substring(0, 12), 16)
            })(II);
            return iI > JI + 6e4 ? void vu.error("Bootstrap sessionID cannot be in the future") : iI
          } catch (II) {
            return void vu.error("Invalid sessionID in bootstrap", II)
          }
        }(II);
        return !ni(iI) && (JI ? this._pendingBootstrapSession = {
          sessionId: II,
          sessionStartTimestamp: iI
        } : this._setSessionId(II, (new Date).getTime(), iI), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && lJ && (lJ.removeEventListener(OJ, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && Fg._remove(this._primary_window_exists_storage_key)
        }, zE(lJ, OJ, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const pI = JI || (new Date).getTime(),
          rI = this._sessionId;
        if (iI) this._lastCookieSyncTimestamp = pI;
        else if (Ni(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > pI || pI - this._lastCookieSyncTimestamp >= 1e3) {
          var mI, EI;
          null === (mI = (EI = this._persistence).syncCookieProperties) || void 0 === mI || mI.call(EI), this._lastCookieSyncTimestamp = pI
        }
        let [, gI, wI] = this._getSessionId();
        const MI = !ni(rI) && gI !== rI,
          uI = this._freshestActivityTimestamp();
        let xI = this._getWindowId();
        const kI = this._pendingBootstrapSession,
          eI = !!kI && (kI.sessionStartTimestamp > pI + 6e4 || pI - kI.sessionStartTimestamp > zu),
          PI = kI ? eI : bi(wI) && Math.abs(pI - wI) > zu;
        let DI = !1,
          LI = MI,
          XI = !gI || !!kI;
        const HI = gI;
        let qI = !XI && !II && this._sessionHasBeenIdleTooLong(pI, uI);
        if (qI && (qI = this._isSessionIdleAfterCrossTabRefresh(pI), qI || vu.info("cross-tab refresh kept the session alive", {
            sessionId: gI
          }), [, gI, wI] = this._getSessionId(), qI || (XI = !gI || !!kI)), XI || qI || PI) {
          LI = !1;
          const II = kI && !eI;
          gI = II ? kI.sessionId : this._sessionIdGenerator(), xI = this._windowIdGenerator(), vu.info("new session ID assigned", {
            sessionId: gI,
            windowId: xI,
            bootstrapped: !!II,
            changeReason: {
              noSessionId: XI,
              activityTimeout: qI,
              sessionPastMaximumLength: PI
            }
          }), wI = II ? kI.sessionStartTimestamp : pI, this._pendingBootstrapSession = void 0, DI = !0
        } else xI || (xI = this._windowIdGenerator(), DI = !0), LI = LI || gI !== HI, LI && (vu.info("adopted cross-tab session id", {
          sessionId: gI,
          windowId: xI
        }), DI = !0);
        const hI = bi(uI) && II && !PI ? uI : pI,
          ZI = bi(wI) ? wI : (new Date).getTime();
        this._setWindowId(xI), this._setSessionId(gI, hI, ZI), II || this._resetIdleTimer();
        const KI = {
          noSessionId: XI,
          activityTimeout: qI,
          sessionPastMaximumLength: PI,
          crossTabAdoption: LI
        };
        return DI && this._sessionIdChangedHandlers.forEach((II => II(gI, xI, KI))), {
          sessionId: gI,
          windowId: xI,
          sessionStartTimestamp: ZI,
          changeReason: DI ? KI : void 0,
          lastActivityTimestamp: uI
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const II = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: II
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const Ix = function(II, JI) {
      if (!II) return !1;
      const iI = II.userAgent;
      if (iI && Ui(iI, JI)) return !0;
      try {
        const iI = null == II ? void 0 : II.userAgentData;
        if ((null == iI ? void 0 : iI.brands) && iI.brands.some((II => Ui(null == II ? void 0 : II.brand, JI)))) return !0
      } catch (II) {}
      return !!II.webdriver
    };

    function Jx() {
      return (Jx = Yi((function*() {
        const II = null == zJ ? void 0 : zJ.userAgentData;
        if (null == II ? void 0 : II.getHighEntropyValues) try {
          const JI = yield II.getHighEntropyValues(["model"]), iI = null == JI ? void 0 : JI.model;
          return Ci(iI) && iI.length > 0 ? iI : void 0
        } catch (II) {
          return void SE.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", II)
        }
      }))).apply(this, arguments)
    }

    function ix(II, JI) {
      let iI = `$survey_${JI}/${II.id}`;
      return II.current_iteration && II.current_iteration > 0 && (iI = `$survey_${JI}/${II.id}/${II.current_iteration}`), iI
    }

    function px(II) {
      var JI;
      return !!(null === (JI = II.conditions) || void 0 === JI || null === (JI = JI.events) || void 0 === JI || null === (JI = JI.values) || void 0 === JI ? void 0 : JI.length)
    }
    const rx = (II, JI) => {
        if (!(II => {
            try {
              new RegExp(II)
            } catch (II) {
              return !1
            }
            return !0
          })(JI)) return !1;
        try {
          return new RegExp(JI).test(II)
        } catch (II) {
          return !1
        }
      },
      mx = II => II.toLowerCase(),
      Ex = {
        exact: (II, JI) => JI.some((JI => II.some((II => JI === II)))),
        is_not: (II, JI) => JI.every((JI => II.every((II => JI !== II)))),
        regex: (II, JI) => JI.some((JI => II.some((II => rx(JI, II))))),
        not_regex: (II, JI) => JI.every((JI => II.every((II => !rx(JI, II))))),
        icontains: (II, JI) => JI.map(mx).some((JI => II.map(mx).some((II => JI.includes(II))))),
        not_icontains: (II, JI) => JI.map(mx).every((JI => II.map(mx).every((II => !JI.includes(II))))),
        gt: (II, JI) => JI.some((JI => {
          const iI = parseFloat(JI);
          return !isNaN(iI) && II.some((II => iI > parseFloat(II)))
        })),
        lt: (II, JI) => JI.some((JI => {
          const iI = parseFloat(JI);
          return !isNaN(iI) && II.some((II => iI < parseFloat(II)))
        }))
      };

    function gx(II, JI) {
      return !II || Object.entries(II).every((II => {
        let [iI, pI] = II;
        const rI = null == JI ? void 0 : JI[iI];
        if (null == rI) return !1;
        const mI = Ex[pI.operator];
        return !!mI && mI(pI.values.map(String), [String(rI)])
      }))
    }

    function wx(II, JI, iI) {
      return Tw({
        distinct_id: II,
        userPropertiesToSet: JI,
        userPropertiesToSetOnce: iI
      })
    }
    const Mx = "custom",
      ux = "i.posthog.com",
      xx = /^\/static\//,
      kx = ["/s/", "/e/", "/i/"];
    var ex = class {
      constructor(II) {
        this._regionCache = {}, this.instance = II
      }
      get apiHost() {
        const II = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === II ? "https://us.i.posthog.com" : II
      }
      get flagsApiHost() {
        const II = this.instance.config.flags_api_host;
        return II ? II.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var II;
        let JI = null === (II = this.instance.config.ui_host) || void 0 === II ? void 0 : II.replace(/\/$/, "");
        return JI || (JI = this.apiHost.replace(`.${ux}`, ".posthog.com")), "https://app.posthog.com" === JI ? "https://us.posthog.com" : JI
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : Mx), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(II) {
        if (!xx.test(II)) return;
        const JI = this.instance.config.asset_host;
        return "string" == typeof JI && JI.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(II) {
        const JI = dw(II);
        return JI ? JI.protocol + "//" + JI.host + JI.pathname : void 0
      }
      _prepareEndpoint(II, JI, iI) {
        if ("ui" === II) return iI;
        let pI = iI;
        const rI = this.instance.config.rewriteRequestPath;
        if (rI) {
          var mI;
          const II = (null === (mI = dw(iI)) || void 0 === mI ? void 0 : mI.href) || iI;
          pI = rI(new URL(II)).toString()
        }
        if (rI && "api" === II && kx.some((II => 0 === JI.indexOf(II)))) {
          const II = this._urlKey(pI);
          if (II) {
            const JI = this.apiHost;
            let iI = this._ingestionEndpoints;
            (null == iI ? void 0 : iI.apiHost) === JI && iI.rewriteRequestPath === rI || (iI = {
              apiHost: JI,
              rewriteRequestPath: rI,
              urls: new Set
            }, this._ingestionEndpoints = iI), iI.urls.add(II)
          }
        }
        return pI
      }
      isIngestionEndpoint(II) {
        const JI = this._ingestionEndpoints,
          iI = this._urlKey(II);
        return (null == JI ? void 0 : JI.apiHost) === this.apiHost && JI.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!iI && JI.urls.has(iI)
      }
      endpointFor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (JI && (JI = "/" === JI[0] ? JI : `/${JI}`), "ui" === II) return this._prepareEndpoint(II, JI, this.uiHost + JI);
        if ("flags" === II) return this._prepareEndpoint(II, JI, this.flagsApiHost + JI);
        if ("assets" === II) {
          const iI = this._staticAssetHostOverride(JI);
          if (iI) return this._prepareEndpoint(II, JI, `${iI}${JI}`)
        }
        if (this.region === Mx) return this._prepareEndpoint(II, JI, this.apiHost + JI);
        const iI = ux + JI;
        switch (II) {
          case "assets":
            return this._prepareEndpoint(II, JI, `https://${this.region}-assets.${iI}`);
          case "api":
            return this._prepareEndpoint(II, JI, `https://${this.region}.${iI}`)
        }
      }
    };
    const Px = TE("[Surveys]"),
      Dx = II => {
        try {
          const JI = (II => ((II, JI) => `seenSurvey_${function(II){return II.current_iteration&&II.current_iteration>0?`${II.id}_${II.current_iteration}`:II.id}(JI)}`)(0, II))(II);
          if (localStorage.getItem(JI)) return;
          localStorage.setItem(JI, "true")
        } catch (II) {
          Px.error("Failed to persist survey seen state", II)
        }
      },
      Lx = [yM, nM, cM],
      Xx = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: WM
      },
      Hx = TE("[PostHog ExternalIntegrations]"),
      qx = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var hx = class {
      constructor(II) {
        this._instance = II
      }
      _loadScript(II, JI) {
        var iI, pI;
        null === (iI = wi.__PosthogExtensions__) || void 0 === iI || null === (pI = iI.loadExternalDependency) || void 0 === pI || pI.call(iI, this._instance, II, (II => {
          if (II) return Hx.error("failed to load script", II);
          JI()
        }))
      }
      startIfEnabledOrStop() {
        var II;
        for (const [rI, mI] of Object.entries(null !== (II = this._instance.config.integrations) && void 0 !== II ? II : {})) {
          var JI, iI, pI;
          mI && !(null === (JI = wi.__PosthogExtensions__) || void 0 === JI || null === (JI = JI.integrations) || void 0 === JI ? void 0 : JI[rI]) && this._loadScript(qx[rI], (() => {
            var II;
            null === (II = wi.__PosthogExtensions__) || void 0 === II || null === (II = II.integrations) || void 0 === II || null === (II = II[rI]) || void 0 === II || II.start(this._instance)
          })), !mI && (null === (iI = wi.__PosthogExtensions__) || void 0 === iI || null === (iI = iI.integrations) || void 0 === iI ? void 0 : iI[rI]) && (null === (pI = wi.__PosthogExtensions__) || void 0 === pI || null === (pI = pI.integrations) || void 0 === pI || null === (pI = pI[rI]) || void 0 === pI || pI.stop())
        }
      }
    };
    const Zx = "autocapture",
      Kx = "featureFlags",
      yx = "logs",
      cx = "surveys";
    var nx = class {
        constructor(II) {
          this._instance = II
        }
        initialize() {}
        get(II) {
          const JI = this._instance.persistence;
          if ("string" == typeof II) return null == JI ? void 0 : JI.get_property(II);
          const iI = {};
          for (const pI of II) {
            const II = null == JI ? void 0 : JI.get_property(pI);
            ni(II) || (iI[pI] = II)
          }
          return iI
        }
        set(II, JI) {
          var iI;
          null === (iI = this._instance.persistence) || void 0 === iI || iI.register("string" == typeof II ? {
            [II]: JI
          } : II)
        }
        remove(II) {
          var JI;
          null === (JI = this._instance.persistence) || void 0 === JI || JI.unregister(II)
        }
      },
      Cx = class {
        constructor(II) {
          this.instance = II, this._logger = SE, this.kv = new nx(II), this.onEvent = II => jM(this.instance._addCaptureHook(((JI, iI) => {
            if (iI) try {
              II({
                event: JI,
                properties: iI.properties
              })
            } catch (II) {
              this._logger.error("Browser extension event listener failed", II)
            }
          }))), this.onRemoteConfig = II => {
            const JI = JI => {
                try {
                  II(JI)
                } catch (II) {
                  this._logger.error("Browser extension remote config listener failed", II)
                }
              },
              iI = this.instance._internalEventEmitter.on("extensionsRemoteConfig", JI);
            return this.instance._lastRemoteConfig && JI(this.instance._lastRemoteConfig), jM(iI)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var II;
          return null !== (II = this.instance.get_property("$device_id")) && void 0 !== II ? II : this.distinctId
        }
        get deviceId() {
          const II = this.instance.get_property(cI);
          return "string" == typeof II ? II : void 0
        }
        get library() {
          return {
            name: mI.LIB_NAME,
            version: mI.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var II, JI;
          return null !== (II = null === (JI = this.instance.persistence) || void 0 === JI ? void 0 : JI.get_initial_props()) && void 0 !== II ? II : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var II, JI, iI, pI, rI;
            const mI = null === (II = this.instance.sessionManager) || void 0 === II ? void 0 : II.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (JI = null == mI ? void 0 : mI.sessionId) && void 0 !== JI ? JI : "",
              windowId: null !== (iI = null == mI ? void 0 : mI.windowId) && void 0 !== iI ? iI : "",
              sessionStartTimestamp: null !== (pI = null == mI ? void 0 : mI.sessionStartTimestamp) && void 0 !== pI ? pI : 0,
              lastActivityTimestamp: null !== (rI = null == mI ? void 0 : mI.lastActivityTimestamp) && void 0 !== rI ? rI : 0
            }
          } catch (II) {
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
          return Ki(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(II) {
          let JI;
          switch (II) {
            case Kx:
            case "featureFlagsCommon":
              JI = this.instance.featureFlags;
              break;
            case yx:
              JI = this.instance.logs;
              break;
            case cx:
              JI = this.instance.surveys;
              break;
            case Zx:
              JI = this.instance.autocapture
          }
          return JI
        }
        capture(II, JI, iI) {
          iI ? this.instance.capture(II, JI, {
            timestamp: iI.timestamp,
            uuid: iI.uuid,
            $set: iI.set,
            $set_once: iI.setOnce
          }) : this.instance.capture(II, JI)
        }
        registerDynamicEventProperties(II) {
          return jM(this.instance._registerExtensionEventProperties(II))
        }
        sendRequest(II) {
          var JI = this;
          return Yi((function*(II) {
            let iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var pI;
            const rI = null !== (pI = iI.target) && void 0 !== pI ? pI : "api",
              mI = JI.instance.requestRouter.endpointFor(rI, II),
              EI = "api" === rI && "/i/v1/logs" === II,
              gI = {
                method: iI.method,
                url: iI.query ? Fu(mI, iI.query) : mI,
                data: iI.body,
                headers: iI.headers,
                timeout: iI.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: iI.transport,
                compression: iI.compression,
                compressionFallback: "flags" === iI.target && "best-available" === iI.compression ? ui.Base64 : void 0,
                timestampMode: iI.sentAt
              };
            return EI && (gI.batchKey = "logs"), "sendBeacon" === iI.transport ? (JI.instance._send_request(gI), {
              statusCode: 202
            }) : new Promise((II => {
              gI.callback = II, JI.instance._send_request(gI)
            }))
          })).apply(this, arguments)
        }
      };
    const Fx = {};
    let Nx = 0;
    const Ax = () => {},
      Vx = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      bx = "Surveys module not available",
      Wx = "sanitize_properties is deprecated. Use before_send instead",
      Gx = "Invalid value for property_denylist config: ",
      jx = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      ox = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      fx = II => "$" === II.charAt(0) && !ei(ox, II),
      sx = /^[A-Za-z0-9_-]{1,400}$/,
      tx = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      Sx = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      Tx = ["token", "distinct_id", CJ],
      dx = "posthog",
      ax = II => {
        const JI = {};
        return II && "unset" !== II ? ("2025-11-30" > II || (JI.strictMinimumDuration = !0), "2026-05-30" > II || (JI.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > II || (JI.streamNetworkBody = !0), "2026-08-30" > II || (JI.captureJsonLd = !0), JI) : JI
      },
      Ox = II => {
        var JI;
        return Zr({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: vE(null == BJ ? void 0 : BJ.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: Ax,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != II ? II : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: Ii && Ci(null == Ii ? void 0 : Ii.search) && -1 !== Ii.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == lJ || null === (JI = lJ.location) || void 0 === JI ? void 0 : JI.protocol),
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
          on_request_error(II) {
            SE.error("Bad HTTP status: " + II.statusCode + " " + II.text)
          },
          get_device_id: II => II,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: aJ,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: Ax
        }, (II => ({
          rageclick: II && II >= "2026-05-30" ? {
            content_ignorelist: Ug,
            ignore_text_selection: !0
          } : !II || "2025-11-30" > II || {
            content_ignorelist: !0
          },
          capture_pageview: !II || "2025-05-24" > II || "history_change",
          session_recording: ax(II),
          external_scripts_inject_target: II && II >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: II && II >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: II && II >= "2026-05-30" ? 250 : 0,
          split_storage: !(!II || "2026-05-30" > II),
          detect_google_search_app: !(!II || "2026-05-30" > II),
          disable_capture_url_hashes: !(!II || "2026-06-25" > II),
          cookieWinsOnConflict: !(!II || "unset" === II || "2026-08-29" > II)
        }))(II))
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
      Rx = II => {
        const JI = {};
        for (const [rI, mI] of Yx) ni(II[rI]) || (JI[mI] = II[rI]);
        const iI = OE({}, JI, II),
          pI = II.__preview_external_dependency_versioned_paths;
        return ni(pI) || (ni(II.strict_script_versioning) && (iI.strict_script_versioning = !!pI), Ci(pI) && ni(II.asset_host) && (iI.asset_host = pI)), Zi(II.property_blacklist) && (ni(II.property_denylist) ? iI.property_denylist = II.property_blacklist : Zi(II.property_denylist) ? iI.property_denylist = [...II.property_blacklist, ...II.property_denylist] : SE.error(Gx + II.property_denylist)), iI
      };
    var Qx = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(II) {
          SE.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = II
        }
      },
      Ux = class II {
        _removeExtension(II) {
          if (!II) return;
          const JI = this._extensions.indexOf(II); - 1 !== JI && this._extensions.splice(JI, 1)
        }
        _replaceExtension(II, JI) {
          var iI;
          return this._removeExtension(II), this._extensions.push(JI), null === (iI = JI.initialize) || void 0 === iI || iI.call(JI), JI
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const II = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!II && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let JI, iI, pI;
          II ? (JI = `persistence is set to '${this.config.persistence}'`, iI = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", pI = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (JI = "persistence is disabled (disable_persistence is true)", iI = "on every page load", pI = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${JI} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${iI}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${pI}`)
        }
        _syncCookielessIdentity() {
          const II = this.persistence;
          if (!II || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || II.load(!0);
          const JI = this.get_distinct_id();
          if (!JI || "$posthog_cookieless" === JI) {
            const JI = this.config.get_device_id(Eg());
            this.register({
              distinct_id: JI,
              $device_id: JI
            }), II.set_property(HJ, TJ)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var II, JI;
          return null !== (II = null === (JI = this.featureFlags) || void 0 === JI ? void 0 : JI.hasLoadedFlags) && void 0 !== II && II
        }
        get flagsEndpointWasHit() {
          var II, JI;
          return null !== (II = null === (JI = this.featureFlags) || void 0 === JI ? void 0 : JI.hasLoadedFlags) && void 0 !== II && II
        }
        constructor() {
          var JI;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new Qx, this._personProcessingSetOncePropertiesSent = !1, this.version = mI.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new lu, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = Ox(), this.SentryIntegration = Vw, this.sentryIntegration = II => function(II, JI) {
            const iI = Aw(II, JI);
            return {
              name: Nw,
              processEvent: II => iI(II)
            }
          }(this, II), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new Ru(this), this.pageViewManager = new bw(this), this.rateLimiter = new SM(this), this.requestRouter = new ex(this), this.consent = new Ng(this), this.externalIntegrations = new hx(this);
          const iI = null !== (JI = II.__defaultExtensionClasses) && void 0 !== JI ? JI : {};
          this.featureFlags = iI.featureFlags && new iI.featureFlags(this), this.toolbar = iI.toolbar && new iI.toolbar(this), this.surveys = iI.surveys && new iI.surveys(this), this.conversations = iI.conversations && new iI.conversations(this), this.logs = iI.logs && new iI.logs(this), this.metrics = iI.metrics && new iI.metrics(this), this.experiments = iI.experiments && new iI.experiments(this), this.exceptions = iI.exceptions && new iI.exceptions(this), this.people = {
            set: (II, JI, iI) => {
              const pI = Ci(II) ? {
                [II]: JI
              } : II;
              this.setPersonProperties(pI), null == iI || iI({})
            },
            set_once: (II, JI, iI) => {
              const pI = Ci(II) ? {
                [II]: JI
              } : II;
              this.setPersonProperties(void 0, pI), null == iI || iI({})
            }
          }, this.on("eventCaptured", (II => SE.info(`send "${null==II?void 0:II.event}"`, II)))
        }
        init(JI, iI, pI) {
          if (pI && pI !== dx) {
            var rI;
            const mI = null !== (rI = Fx[pI]) && void 0 !== rI ? rI : new II;
            return mI._init(JI, iI, pI), Fx[pI] = mI, Fx[dx][pI] = mI, mI
          }
          return this._init(JI, iI, pI)
        }
        _init(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            iI = arguments.length > 2 ? arguments[2] : void 0;
          var pI, rI, EI;
          const gI = Ci(II) ? II.trim() : "";
          if (!gI) return SE.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var wI;
          if (this.__loaded) return gI !== (null === (wI = this.config) || void 0 === wI ? void 0 : wI.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${gI}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = Ox(JI.defaults), JI.debug = this._checkLocalStorageForDebug(JI.debug), this._originalUserConfig = JI, this._triggered_notifs = [], JI.person_profiles ? this._initialPersonProfilesConfig = JI.person_profiles : JI.process_person && (this._initialPersonProfilesConfig = JI.process_person);
          const MI = Ox(JI.defaults),
            uI = Rx(JI),
            xI = OE({}, MI, uI, {
              name: iI,
              token: gI
            });
          yi(MI.rageclick) && yi(uI.rageclick) && (xI.rageclick = OE({}, MI.rageclick, uI.rageclick)), yi(MI.session_recording) && yi(uI.session_recording) && (xI.session_recording = OE({}, MI.session_recording, uI.session_recording)), this.set_config(xI), this.config.on_xhr_error && SE.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = JI.disable_compression ? void 0 : hM.GZipJS;
          const kI = this._is_persistence_disabled(),
            eI = !this._inCookielessMode();
          if (this.persistence = new qM(this.config, kI, !0, eI), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new qM(Zr(Zr({}, this.config), {}, {
              persistence: "sessionStorage"
            }), kI, !1, eI), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !kI && Fg._is_supported()) {
            const II = Fg._parse(this._sessionRegisteredPropertiesStorageKey);
            Zi(II) && II.forEach((II => {
              Ci(II) && this._sessionRegisteredPropKeys.add(II)
            }))
          } else Fg._remove(this._sessionRegisteredPropertiesStorageKey);
          const PI = Zr({}, this.persistence.props),
            DI = Zr({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new au(((II, JI) => this._send_retriable_request(II, JI)), this.config.request_queue_config), this._retryQueue = new Yu(this), this.__request_queue = [];
          const LI = this._inCookielessMode();
          LI || (this.sessionManager = new Bu(this), this.sessionPropsManager = new Uu(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((II, JI, iI) => {
            ((null == iI ? void 0 : iI.activityTimeout) || (null == iI ? void 0 : iI.sessionPastMaximumLength) || (null == iI ? void 0 : iI.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (SE.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(LI)
          }), 0)) : (SE.info("Initializing extensions synchronously"), this._initExtensions(LI)), mI.DEBUG = mI.DEBUG || this.config.debug, mI.DEBUG && SE.info("Starting in debug mode", {
            this: this,
            config: JI,
            thisC: Zr({}, this.config),
            p: PI,
            s: DI
          }), this.config.identity_distinct_id && !(null === (pI = JI.bootstrap) || void 0 === pI ? void 0 : pI.distinctID) && (JI.bootstrap = Zr(Zr({}, JI.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const XI = null === (rI = JI.bootstrap) || void 0 === rI ? void 0 : rI.distinctID;
          if (this._hasStableInitialDistinctId = !!XI && !Fi(XI), null === (EI = JI.bootstrap) || void 0 === EI ? void 0 : EI.distinctID) {
            const II = JI.bootstrap.distinctID,
              iI = this.get_distinct_id(),
              pI = this.persistence.get_property(HJ);
            if (JI.bootstrap.isIdentifiedID && null != iI && iI !== II && "anonymous" === pI) this.identify(II);
            else if (JI.bootstrap.isIdentifiedID && null != iI && iI !== II && "identified" === pI) SE.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const iI = this.config.get_device_id(Eg()),
                pI = JI.bootstrap.isIdentifiedID ? iI : II;
              this.persistence.set_property(HJ, JI.bootstrap.isIdentifiedID ? dJ : TJ), this.register({
                distinct_id: II,
                $device_id: pI
              })
            }
          }
          if (LI) this.register_once({
            distinct_id: nJ,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const II = this.config.get_device_id(Eg());
            this.register_once({
              distinct_id: II,
              $device_id: II
            }, ""), this.persistence.set_property(HJ, TJ)
          }
          return zE(lJ, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), zE(lJ, "pageshow", (() => {
            var II;
            this._isPageUnloading = !1, this._isShutdown || null === (II = this._retryQueue) || void 0 === II || II.resume()
          })), JI.segment ? Fw(this, (() => this._loaded())) : this._loaded(), Ki(this.config._onCapture) && this.config._onCapture !== Ax && (SE.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (II => this.config._onCapture(II.event, II)))), this.config.ip && SE.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return Jx.apply(this, arguments)
          }().then((II => {
            II && this.register({
              [nI]: II
            })
          })).catch(Ax), this
        }
        _isSharedExtension(II) {
          const JI = II;
          return Ci(JI.name) && Ki(JI.setup)
        }
        _enrollExtension(II, JI) {
          var iI = this;
          this._isSharedExtension(II) ? JI.push(Yi((function*() {
            try {
              yield II.setup(iI._getBrowserClientAdapter())
            } catch (iI) {
              SE.error(`Failed to set up extension "${II.name}"`, iI);
              try {
                var JI;
                yield null === (JI = II.dispose) || void 0 === JI ? void 0 : JI.call(II)
              } catch (JI) {
                SE.error(`Failed to dispose extension "${II.name}"`, JI)
              }
            }
          }))) : this._extensions.push(II)
        }
        _enrollFeatureFlags() {
          var JI, iI, pI, rI = this;
          const mI = null !== (JI = null === (iI = this.config.__extensionClasses) || void 0 === iI ? void 0 : iI.featureFlags) && void 0 !== JI ? JI : null === (pI = II.__defaultExtensionClasses) || void 0 === pI ? void 0 : pI.featureFlags;
          var EI, gI, wI;
          if (mI)
            if (this.featureFlags && this.featureFlags instanceof mI || (null === (EI = this._featureFlagsReloadingUnsubscribe) || void 0 === EI || EI.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new mI(this)), Ki(this.featureFlags.onReloading) && Ki(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const II = this.featureFlags;
                Yi((function*() {
                  try {
                    yield II.setup(rI._getBrowserClientAdapter())
                  } catch (JI) {
                    SE.error("Failed to set up feature flags", JI);
                    const pI = rI._featureFlagsReloadingUnsubscribe;
                    rI._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == pI || pI()
                    } catch (II) {
                      SE.error("Failed to unsubscribe feature flag reloading", II)
                    }
                    try {
                      yield II.dispose()
                    } catch (II) {
                      SE.error("Failed to dispose feature flags", II)
                    }
                  }
                }))()
              }
            } else null === (gI = (wI = this.featureFlags).initialize) || void 0 === gI || gI.call(wI)
        }
        _initExtensions(JI) {
          const iI = performance.now(),
            pI = Zr(Zr({}, II.__defaultExtensionClasses), this.config.__extensionClasses),
            rI = [];
          var mI, EI, gI, wI, MI, uI, xI, kI;
          pI.exceptions && this._extensions.push(this.exceptions = null !== (mI = this.exceptions) && void 0 !== mI ? mI : new pI.exceptions(this)), pI.historyAutocapture && this._extensions.push(this.historyAutocapture = new pI.historyAutocapture(this)), pI.tracingHeaders && this._extensions.push(this.tracingHeaders = new pI.tracingHeaders(this)), pI.siteApps && this._extensions.push(this.siteApps = new pI.siteApps(this)), pI.sessionRecording && !JI && this._extensions.push(this.sessionRecording = new pI.sessionRecording(this)), this.config.disable_scroll_properties || rI.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), pI.autocapture && this._enrollExtension(this.autocapture = new pI.autocapture(this), rI), pI.surveys && this._enrollExtension(this.surveys = null !== (EI = this.surveys) && void 0 !== EI ? EI : new pI.surveys(this), rI), pI.logs && this._enrollExtension(this.logs = null !== (gI = this.logs) && void 0 !== gI ? gI : new pI.logs(this), rI), pI.metrics && this._extensions.push(this.metrics = null !== (wI = this.metrics) && void 0 !== wI ? wI : new pI.metrics(this)), pI.conversations && this._extensions.push(this.conversations = null !== (MI = this.conversations) && void 0 !== MI ? MI : new pI.conversations(this)), pI.productTours && this._extensions.push(this.productTours = new pI.productTours(this)), pI.heatmaps && this._extensions.push(this.heatmaps = new pI.heatmaps(this)), pI.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new pI.webVitalsAutocapture(this)), pI.exceptionObserver && this._extensions.push(this.exceptionObserver = new pI.exceptionObserver(this)), pI.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new pI.deadClicksAutocapture(this, yw)), pI.toolbar && this._extensions.push(this.toolbar = null !== (uI = this.toolbar) && void 0 !== uI ? uI : new pI.toolbar(this)), pI.experiments && this._extensions.push(this.experiments = null !== (xI = this.experiments) && void 0 !== xI ? xI : new pI.experiments(this)), pI.webMCP && this._extensions.push(this.webMCP = null !== (kI = this.webMCP) && void 0 !== kI ? kI : new pI.webMCP(this)), this._extensions.forEach((II => {
            II.initialize && rI.push((() => {
              var JI;
              null === (JI = II.initialize) || void 0 === JI || JI.call(II)
            }))
          })), rI.push((() => {
            if (this._pendingRemoteConfig) {
              const II = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((JI => {
                var iI;
                return null === (iI = JI.onRemoteConfig) || void 0 === iI ? void 0 : iI.call(JI, II)
              }))
            }
          })), this._processInitTaskQueue(rI, iI)
        }
        _processInitTaskQueue(II, JI) {
          for (; II.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - JI >= 30 && II.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(II, JI)
            }), 0));
            const iI = II.shift();
            if (iI) try {
              iI()
            } catch (II) {
              SE.error("Error initializing extension:", II)
            }
          }
          const iI = Math.round(performance.now() - JI);
          this.register_for_session({
            [FJ]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [NJ]: iI
          }), this.config.__preview_deferred_init_extensions && SE.info(`PostHog extensions initialized (${iI}ms)`)
        }
        _onRemoteConfig(II) {
          if (!BJ || !BJ.body) return SE.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(II)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = II), this._lastRemoteConfig = II, this.compression = void 0, II.ok) {
            var JI;
            const iI = II.config;
            iI.supportedCompression && !this.config.disable_compression && (this.compression = ei(iI.supportedCompression, hM.GZipJS) ? hM.GZipJS : ei(iI.supportedCompression, hM.Base64) ? hM.Base64 : void 0), (null === (JI = iI.analytics) || void 0 === JI ? void 0 : JI.endpoint) && (this.analyticsDefaultEndpoint = iI.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : aJ
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", II), this._extensions.forEach((JI => {
            var iI;
            return null === (iI = JI.onRemoteConfig) || void 0 === iI ? void 0 : iI.call(JI, II)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (II) {
            SE.critical("`loaded` function failed", II)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == Ii ? void 0 : Ii.hostname)) {
            const II = Ii.hostname,
              JI = this.config.internal_or_test_user_hostname;
            ("string" == typeof JI ? II === JI : JI.test(II)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new dM(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var II;
          this.is_capturing() && this.config.request_batching && (null === (II = this._requestQueue) || void 0 === II || II.enable())
        }
        _dom_loaded() {
          this.is_capturing() && dE(this.__request_queue, (II => this._send_retriable_request(II))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var II, JI, iI, pI, rI, mI;
          this._isPageUnloading = !0, null === (II = this.surveys) || void 0 === II || null === (JI = II.handlePageUnload) || void 0 === JI || JI.call(II), null === (iI = this.metrics) || void 0 === iI || iI.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(RJ), null === (pI = this.logs) || void 0 === pI || pI.flushLogs("sendBeacon"), null === (rI = this._requestQueue) || void 0 === rI || rI.unload(), null === (mI = this._retryQueue) || void 0 === mI || mI.unload()) : this._shouldCapturePageleave() && this.capture(RJ, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(II) {
          du(this, II)
        }
        _send_retriable_request(II, JI) {
          this._retryQueue ? this._retryQueue.retriableRequest(II, JI) : this._send_request(JI ? Zr(Zr({}, II), {}, {
            transport: JI
          }) : II)
        }
        _execute_array(II) {
          Nx++;
          try {
            let JI;
            const iI = [],
              pI = [],
              rI = [];
            dE(II, (II => {
              if (II)
                if (JI = II[0], Zi(JI)) rI.push(II);
                else if (Ki(II)) try {
                II.call(this)
              } catch (JI) {
                SE.error("Error executing queued PostHog call", II, JI)
              } else Zi(II) && "alias" === JI ? iI.push(II) : Zi(II) && -1 !== JI.indexOf("capture") && Ki(this[JI]) ? rI.push(II) : pI.push(II)
            }));
            const mI = function(II, JI) {
              dE(II, (function(II) {
                try {
                  if (Zi(II[0])) {
                    let iI = JI;
                    aE(II, (function(II) {
                      iI = iI[II[0]].apply(iI, II.slice(1))
                    }))
                  } else JI[II[0]].apply(JI, II.slice(1))
                } catch (JI) {
                  SE.error("Error executing queued PostHog call", II, JI)
                }
              }))
            };
            mI(iI, this), mI(pI, this), mI(rI, this)
          } finally {
            Nx--
          }
        }
        push(JI) {
          if (Nx > 0 && Zi(JI) && Ci(JI[0])) {
            const iI = II.prototype[JI[0]];
            Ki(iI) && iI.apply(this, JI.slice(1))
          } else this._execute_array([JI])
        }
        get _facebookClickIdChannel() {
          return {
            property: NI,
            persistenceKey: AI,
            cookieName: "_fbc",
            pattern: tx,
            register: (II, JI) => {
              var iI;
              return null === (iI = this.persistence) || void 0 === iI ? void 0 : iI.register({
                [AI]: {
                  value: II,
                  delivered: JI
                }
              })
            },
            unregister: () => {
              var II;
              return null === (II = this.persistence) || void 0 === II ? void 0 : II.unregister(AI)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: VI,
            persistenceKey: bI,
            cookieName: "_fbp",
            pattern: Sx,
            register: (II, JI) => {
              var iI;
              return null === (iI = this.persistence) || void 0 === iI ? void 0 : iI.register({
                [bI]: {
                  value: II,
                  delivered: JI
                }
              })
            },
            unregister: () => {
              var II;
              return null === (II = this.persistence) || void 0 === II ? void 0 : II.unregister(bI)
            }
          }
        }
        _getPersistedMetaIdentifier(II) {
          var JI;
          const iI = null === (JI = this.persistence) || void 0 === JI ? void 0 : JI.get_property(II.persistenceKey);
          return Ci(iI) && II.pattern.test(iI) ? {
            value: iI,
            delivered: !1
          } : yi(iI) && Ci(iI.value) && II.pattern.test(iI.value) ? {
            value: iI.value,
            delivered: !0 === iI.delivered
          } : void 0
        }
        _storeMetaIdentifier(II, JI, iI) {
          return JI === (null == iI ? void 0 : iI.value) ? {
            value: JI,
            pending: !iI.delivered
          } : (II.register(JI, !1), {
            value: JI,
            pending: !0
          })
        }
        _readMetaCookie(II) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const JI = Ig(II.cookieName);
          return Ci(JI) && II.pattern.test(JI) ? JI : void 0
        }
        _updateFacebookClickId(II, JI, iI, pI) {
          if (!this.persistence) return;
          const rI = this._facebookClickIdChannel;
          this.persistence.refreshKey(rI.persistenceKey);
          const mI = this._getPersistedMetaIdentifier(rI);
          if (pI) return void rI.unregister();
          if (iI) return Ci(JI) && tx.test(JI) ? this._storeMetaIdentifier(rI, JI, mI) : void rI.unregister();
          const EI = Ci(II) && sx.test(II) ? II : void 0,
            gI = this._readMetaCookie(rI);
          return gI && ((II, JI, iI) => {
            const pI = II.split(".");
            if (JI) return pI[3] === JI;
            if (!iI) return !0;
            const rI = iI.value.split(".");
            return pI[3] === rI[3] || Number(pI[2]) > Number(rI[2])
          })(gI, EI, mI) ? this._storeMetaIdentifier(rI, gI, mI) : EI ? (null == mI ? void 0 : mI.value.split(".")[3]) === EI ? {
            value: mI.value,
            pending: !mI.delivered
          } : this._storeMetaIdentifier(rI, `fb.1.${Date.now()}.${EI}`, mI) : mI ? {
            value: mI.value,
            pending: !mI.delivered
          } : void 0
        }
        _updateFacebookBrowserId(II, JI, iI) {
          if (!this.persistence) return;
          const pI = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(pI.persistenceKey);
          const rI = this._getPersistedMetaIdentifier(pI);
          if (iI) return void pI.unregister();
          if (JI) return Ci(II) && Sx.test(II) ? this._storeMetaIdentifier(pI, II, rI) : void pI.unregister();
          const mI = this._readMetaCookie(pI);
          return mI ? this._storeMetaIdentifier(pI, mI, rI) : rI ? {
            value: rI.value,
            pending: !rI.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(II, JI) {
          if (!this.persistence) return;
          this.persistence.refreshKey(II.persistenceKey);
          const iI = this._getPersistedMetaIdentifier(II);
          (null == iI ? void 0 : iI.value) !== JI || iI.delivered || II.register(JI, !0)
        }
        capture(II, JI, iI) {
          var pI, rI;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void SE.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (ni(II) || !Ci(II)) return void SE.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === II && this._inCookielessMode()) return;
          const mI = !this.config.opt_out_useragent_filter && this._is_bot();
          if (mI && !this.config.__preview_capture_bot_pageviews) return;
          const EI = (null == iI ? void 0 : iI.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == EI ? void 0 : EI.isRateLimited) return void SE.critical("This capture call is ignored due to client rate limiting.");
          let gI;
          (null == JI ? void 0 : JI.$current_url) && !Ci(null == JI ? void 0 : JI.$current_url) && (SE.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == JI || delete JI.$current_url), "$exception" !== II || (null == iI ? void 0 : iI._originatedFromCaptureException) || SE.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (gI = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const wI = new Date,
            MI = (null == iI ? void 0 : iI.timestamp) || wI,
            uI = xr(null == iI ? void 0 : iI.uuid, Eg);
          let xI = {
            uuid: uI,
            event: II,
            properties: this.calculateEventProperties(II, JI || {}, MI, uI)
          };
          "$pageview" === II && this.config.__preview_capture_bot_pageviews && mI && (xI.event = "$bot_pageview", xI.properties.$browser_type = "bot"), EI && (xI.properties.$lib_rate_limit_remaining_tokens = EI.remainingTokens);
          const kI = "$feature_flag_called" === II && !1 === xI.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == iI ? void 0 : iI.$set) && !kI && (xI.$set = null == iI ? void 0 : iI.$set);
          const eI = yi(null == JI ? void 0 : JI.$set) ? JI.$set : void 0,
            PI = Zi(null == JI ? void 0 : JI.$unset) ? JI.$unset : [],
            DI = (null == iI ? void 0 : iI.$unset) || [],
            LI = II => {
              var JI;
              const pI = !!(null == iI ? void 0 : iI.$set) && II in iI.$set;
              return {
                hasProvided: pI || !!eI && II in eI,
                provided: pI ? null == iI || null === (JI = iI.$set) || void 0 === JI ? void 0 : JI[II] : null == eI ? void 0 : eI[II],
                unset: -1 !== PI.indexOf(II) || -1 !== DI.indexOf(II)
              }
            },
            XI = LI(NI),
            HI = LI(VI),
            qI = [{
              channel: this._facebookClickIdChannel,
              hasProvided: XI.hasProvided,
              update: this._updateFacebookClickId(null == gI ? void 0 : gI.fbclid, XI.provided, XI.hasProvided, XI.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: HI.hasProvided,
              update: this._updateFacebookBrowserId(HI.provided, HI.hasProvided, HI.unset)
            }];
          for (const {
              channel: NI,
              hasProvided: VI,
              update: bI
            }
            of qI) bI && !0 === xI.properties.$process_person_profile && bI.pending && !VI && !kI && (xI.$set = Zr({
            [NI.property]: bI.value
          }, xI.$set));
          const hI = null == iI ? void 0 : iI.$unset;
          hI && (xI.$unset = hI);
          const ZI = kI ? void 0 : this._calculate_set_once_properties(null == iI ? void 0 : iI.$set_once, II !== UJ, II === QJ);
          if (ZI && (xI.$set_once = ZI), (null == iI ? void 0 : iI._noTruncate) || (KI = this.config.properties_string_max_length, xI = function(II, JI) {
              const iI = new Set;
              return function II(pI, rI) {
                if (pI !== Object(pI)) return JI ? JI(pI) : pI;
                if (iI.has(pI)) return;
                let mI;
                if (iI.add(pI), Zi(pI)) mI = [], dE(pI, (JI => {
                  mI.push(II(JI))
                }));
                else {
                  const JI = {};
                  aE(si(pI) ? UE(pI) : pI, ((pI, rI) => {
                    iI.has(pI) || (JI[rI] = II(pI, rI))
                  })), mI = JI
                }
                return mI
              }(II)
            }(xI, (II => Ci(II) ? II.slice(0, KI) : II))), xI.timestamp = MI, ni(null == iI ? void 0 : iI.timestamp) || (xI.properties.$event_time_override_provided = !0, xI.properties.$event_time_override_system_time = wI), kI && (xI.properties = function(II) {
              let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const iI = {},
                pI = JI => {
                  void 0 !== II[JI] && (iI[JI] = II[JI])
                };
              return Hm.forEach(pI), JI.forEach(pI), iI
            }(xI.properties, Tx)), II === FM || II === NM) {
            const iI = null == JI ? void 0 : JI[AM],
              pI = null == JI ? void 0 : JI[VM];
            Dx({
              id: iI,
              current_iteration: pI
            }), xI.$set = Zr(Zr({}, xI.$set), {}, {
              [ix({
                id: iI,
                current_iteration: pI
              }, II === NM ? "responded" : "dismissed")]: !0
            })
          } else II === CM && (xI.$set = Zr(Zr({}, xI.$set), {}, {
            [bM]: (new Date).toISOString()
          }));
          var KI;
          if (II === oM) {
            const II = null == JI ? void 0 : JI[sM];
            II && (xI.$set = Zr(Zr({}, xI.$set), {}, {
              [`${fM}/${II}`]: (new Date).toISOString()
            }))
          }
          const yI = Zr(Zr({}, xI.properties.$set), xI.$set);
          if (ci(yI) || this.setPersonPropertiesForFlags(yI), !Ai(this.config.before_send)) {
            const II = this._runBeforeSend(xI);
            if (!II) return;
            xI = II, xI.uuid = xr(xI.uuid, Eg)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && fx(II) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const cI = qI.filter((II => {
            let {
              channel: JI,
              update: iI
            } = II;
            var pI, rI, mI;
            const EI = null !== (pI = null === (rI = xI.$set) || void 0 === rI ? void 0 : rI[JI.property]) && void 0 !== pI ? pI : yi(null === (mI = xI.properties) || void 0 === mI ? void 0 : mI.$set) ? xI.properties.$set[JI.property] : void 0;
            return (null == iI ? void 0 : iI.pending) && EI === iI.value
          }));
          this._internalEventEmitter.emit("eventCaptured", xI);
          const nI = null !== (pI = null == iI ? void 0 : iI._url) && void 0 !== pI ? pI : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            CI = "recordings" === (null == iI ? void 0 : iI._batchKey) || /\/s\/(?:\?|$)/.test(nI),
            FI = Zr(Zr(Zr({
              method: "POST",
              url: nI,
              data: xI,
              compression: "best-available",
              preferSyncCompression: null == iI ? void 0 : iI.send_instantly,
              timestampMode: CI ? "body" : "capture-body",
              batchKey: null == iI ? void 0 : iI._batchKey
            }, CI && (null === (rI = xI.properties) || void 0 === rI ? void 0 : rI.$session_id) ? {
              batchGroup: xI.properties.$session_id + (xI.properties.$window_id ? `-${xI.properties.$window_id}` : "")
            } : {}), (null == iI ? void 0 : iI.transport) ? {
              transport: iI.transport
            } : {}), cI.length ? {
              fireCallbackOnDrop: !0,
              callback: II => {
                if (II.statusCode >= 200 && 300 > II.statusCode)
                  for (const {
                      channel: JI,
                      update: iI
                    }
                    of cI) this._markMetaIdentifierDelivered(JI, iI.value)
              }
            } : {});
          if (!this.config.request_batching || iI && !(null == iI ? void 0 : iI._batchKey) || (null == iI ? void 0 : iI.send_instantly)) {
            var AI;
            let II;
            !FI.transport && !FI.callback && ci(null !== (AI = this.config.request_headers) && void 0 !== AI ? AI : {}) && this._isPageUnloading && (II = "sendBeacon"), this._send_retriable_request(FI, II)
          } else this._requestQueue.enqueue(FI);
          return xI
        }
        _addCaptureHook(II) {
          return this.on("eventCaptured", (JI => II(JI.event, JI)))
        }
        getExtension(II) {
          var JI;
          return null === (JI = this._browserClientAdapter) || void 0 === JI ? void 0 : JI.getExtension(II)
        }
        _getBrowserClientAdapter() {
          var II;
          return null !== (II = this._browserClientAdapter) && void 0 !== II ? II : this._browserClientAdapter = new Cx(this)
        }
        _registerExtensionEventProperties(II) {
          this._extensionEventPropertyProducers.push(II);
          let JI = !0;
          return () => {
            if (!JI) return;
            JI = !1;
            const iI = this._extensionEventPropertyProducers.indexOf(II); - 1 !== iI && this._extensionEventPropertyProducers.splice(iI, 1)
          }
        }
        _processCookieIdentityChange() {
          let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var JI, iI, pI;
          return !!(null === (JI = this.persistence) || void 0 === JI ? void 0 : JI.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (pI = this.sessionPersistence) || void 0 === pI || pI.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (iI = this.featureFlags) || void 0 === iI || iI.reset(), II && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(II, JI, iI, pI, mI) {
          if (iI = iI || new Date, !this.persistence || !this.sessionPersistence) return JI;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const EI = mI ? void 0 : this.persistence.remove_event_timer(II);
          let gI = Zr({}, JI);
          if (gI.token = this.config.token, gI.$config_defaults = this.config.defaults, this._inCookielessMode() && (gI[CJ] = !0), "$snapshot" === II) {
            const II = Zr(Zr({}, this.persistence.properties()), this.sessionPersistence.properties());
            return gI.distinct_id = II.distinct_id, (!Ci(gI.distinct_id) && !Vi(gI.distinct_id) || Fi(gI.distinct_id)) && SE.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), gI
          }
          const wI = function(II, JI, iI) {
            let pI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var mI, EI, gI, wI;
            if (!Ei) return {};
            const MI = II ? [...Rw, ...JI || []] : [],
              [uI, xI] = Bp(Ei),
              [kI, eI] = function(II) {
                for (let JI = 0; pr.length > JI; JI++) {
                  const [iI, pI, rI] = pr[JI], mI = II.match(iI);
                  if (mI) {
                    const JI = rI && II.match(rI) || mI;
                    return [pI, (null == JI ? void 0 : JI[1]) || ""]
                  }
                }
                return ["", ""]
              }(Ei),
              PI = function() {
                const II = "u" > typeof navigator ? navigator : void 0;
                return (null == II ? void 0 : II.brave) ? {
                  brave: !0
                } : {}
              }(),
              DI = {};
            ni(iI) || (DI.detectGoogleSearchApp = iI);
            const LI = {},
              XI = null === (mI = navigator) || void 0 === mI || null === (mI = mI.userAgentData) || void 0 === mI ? void 0 : mI.platform,
              HI = null === (EI = navigator) || void 0 === EI ? void 0 : EI.maxTouchPoints,
              qI = null == lJ || null === (gI = lJ.screen) || void 0 === gI ? void 0 : gI.width,
              hI = null == lJ || null === (wI = lJ.screen) || void 0 === wI ? void 0 : wI.height,
              ZI = null == lJ ? void 0 : lJ.devicePixelRatio;
            ni(XI) || (LI.userAgentDataPlatform = XI), ni(HI) || (LI.maxTouchPoints = HI), ni(qI) || (LI.screenWidth = qI), ni(hI) || (LI.screenHeight = hI), ni(ZI) || (LI.devicePixelRatio = ZI);
            const KI = OE(QE({
              $os: uI,
              $os_version: xI,
              $browser: Up(Ei, navigator.vendor, PI, DI),
              $webview_app: kI,
              $webview_app_version: eI,
              $device: Ir(Ei),
              $device_type: Jr(Ei, LI),
              $timezone: fw(),
              $timezone_offset: EM()
            }), {
              $current_url: Ow(pI ? er(null == Ii ? void 0 : Ii.href) : null == Ii ? void 0 : Ii.href, MI, Uw),
              $host: null == Ii ? void 0 : Ii.host,
              $pathname: null == Ii ? void 0 : Ii.pathname,
              $raw_user_agent: Ei.length > 1e3 ? Ei.substring(0, 997) + "..." : Ei,
              $browser_version: vp(Ei, navigator.vendor, PI, DI),
              $browser_language: IM(),
              $browser_language_prefix: JM(),
              $screen_height: null == lJ ? void 0 : lJ.screen.height,
              $screen_width: null == lJ ? void 0 : lJ.screen.width,
              $viewport_height: null == lJ ? void 0 : lJ.innerHeight,
              $viewport_width: null == lJ ? void 0 : lJ.innerWidth,
              $lib: rI.LIB_NAME,
              $lib_version: rI.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return rI.SDK_DIST_CHANNEL && (KI.$sdk_dist_channel = rI.SDK_DIST_CHANNEL), KI
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: II,
              windowId: JI
            } = this.sessionManager.checkAndGetSessionAndWindowId(mI, iI.getTime(), !0);
            gI.$session_id = II, gI.$window_id = JI
          }
          this.sessionPropsManager && OE(gI, this.sessionPropsManager.getSessionProps());
          try {
            var MI;
            if (this.sessionRecording) {
              const JI = this.sessionRecording.sdkDebugProperties,
                iI = !this._replayDebugPropertiesPaused && fx(II);
              for (const II in JI)(iI || ei(jx, II)) && (gI[II] = JI[II])
            }
            gI.$sdk_debug_retry_queue_size = null === (MI = this._retryQueue) || void 0 === MI ? void 0 : MI.length
          } catch (II) {
            gI.$sdk_debug_error_capturing_properties = String(II)
          }
          let uI;
          if (this.requestRouter.region === Mx && (gI.$lib_custom_api_host = this.config.api_host), uI = "$pageview" !== II || mI ? "$pageleave" !== II || mI ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(iI) : this.pageViewManager.doPageView(iI, pI), gI = OE(gI, uI), "$pageview" === II && BJ && (gI.title = BJ.title), !ni(EI)) {
            const II = iI.getTime() - EI;
            gI.$duration = parseFloat((II / 1e3).toFixed(3))
          }
          Ei && this.config.opt_out_useragent_filter && (gI.$browser_type = this._is_bot() ? "bot" : "browser");
          const xI = this.persistence.properties(),
            kI = this.sessionPersistence.properties(),
            eI = gI.$groups,
            PI = xI.$groups;
          yi(eI) && !ci(eI) && (gI.$groups = Zr(Zr({}, yi(PI) ? PI : {}), eI)), aE(["$referrer", "$referring_domain"], (II => {
            II in xI && delete kI[II]
          }));
          const DI = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const rI of this._extensionEventPropertyProducers.slice()) try {
              OE(DI, rI())
            } catch (II) {
              SE.error("Failed to produce browser extension event properties", II)
            }
          gI = OE({}, wI, xI, kI, Zr(Zr({}, DI), gI)), gI.$is_identified = this._isIdentified(), Zi(this.config.property_denylist) ? aE(this.config.property_denylist, (function(II) {
            delete gI[II]
          })) : SE.error(Gx + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const LI = this.config.sanitize_properties;
          LI && (SE.error(Wx), gI = LI(gI, II));
          const XI = this._hasPersonProcessing();
          return gI.$process_person_profile = XI, XI && !mI && this._requirePersonProcessing("_calculate_event_properties"), gI
        }
        _calculate_set_once_properties(II) {
          let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var pI;
          if (!this.persistence || !this._hasPersonProcessing()) return II;
          if (this._personProcessingSetOncePropertiesSent && !iI) return II;
          const rI = this.persistence.get_initial_props(),
            mI = null === (pI = this.sessionPropsManager) || void 0 === pI ? void 0 : pI.getSetOnceProps();
          let EI = OE({}, rI, mI || {}, II || {});
          const gI = this.config.sanitize_properties;
          return gI && (SE.error(Wx), EI = gI(EI, "$set_once")), JI && (this._personProcessingSetOncePropertiesSent = !0), ci(EI) ? void 0 : EI
        }
        register(II, JI) {
          var iI;
          null === (iI = this.persistence) || void 0 === iI || iI.register(II, JI)
        }
        register_once(II, JI, iI) {
          var pI;
          null === (pI = this.persistence) || void 0 === pI || pI.register_once(II, JI, iI)
        }
        register_for_session(II) {
          var JI, iI;
          null === (JI = this.persistence) || void 0 === JI || JI.syncCookieProperties(), this._processCookieIdentityChange(), null === (iI = this.sessionPersistence) || void 0 === iI || iI.register(II), Object.keys(II).forEach((II => this._sessionRegisteredPropKeys.add(II))), this._persistSessionRegisteredPropKeys()
        }
        unregister(II) {
          var JI;
          null === (JI = this.persistence) || void 0 === JI || JI.unregister(II)
        }
        unregister_for_session(II) {
          var JI;
          null === (JI = this.sessionPersistence) || void 0 === JI || JI.unregister(II), this._sessionRegisteredPropKeys.delete(II), this._persistSessionRegisteredPropKeys()
        }
        _register_single(II, JI) {
          this.register({
            [II]: JI
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((II => {
            var JI;
            null === (JI = this.sessionPersistence) || void 0 === JI || JI.unregister(II)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var II;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (II = this.sessionPersistence) || void 0 === II ? void 0 : II._disabled) || !Fg._is_supported()) return void Fg._remove(this._sessionRegisteredPropertiesStorageKey);
          const JI = [];
          this._sessionRegisteredPropKeys.forEach((II => JI.push(II))), JI.length > 0 ? Fg._set(this._sessionRegisteredPropertiesStorageKey, JI) : Fg._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(II, JI) {
          var iI;
          return null === (iI = this.featureFlags) || void 0 === iI ? void 0 : iI.getFeatureFlag(II, JI)
        }
        getFeatureFlagPayload(II) {
          var JI;
          return null === (JI = this.featureFlags) || void 0 === JI ? void 0 : JI.getFeatureFlagPayload(II)
        }
        getFeatureFlagResult(II, JI) {
          var iI;
          return null === (iI = this.featureFlags) || void 0 === iI ? void 0 : iI.getFeatureFlagResult(II, JI)
        }
        getAllFeatureFlags() {
          var II, JI;
          return null !== (II = null === (JI = this.featureFlags) || void 0 === JI ? void 0 : JI.getAllFeatureFlags()) && void 0 !== II ? II : []
        }
        isFeatureEnabled(II, JI) {
          var iI, pI;
          return null !== (iI = null === (pI = this.featureFlags) || void 0 === pI ? void 0 : pI.isFeatureEnabled(II, JI)) && void 0 !== iI ? iI : null == JI ? void 0 : JI.defaultValue
        }
        reloadFeatureFlags() {
          var II;
          null === (II = this.featureFlags) || void 0 === II || II.reloadFeatureFlags()
        }
        updateFlags(II, JI, iI) {
          var pI;
          null === (pI = this.featureFlags) || void 0 === pI || pI.updateFlags(II, JI, iI)
        }
        updateEarlyAccessFeatureEnrollment(II, JI, iI) {
          var pI;
          null === (pI = this.featureFlags) || void 0 === pI || pI.updateEarlyAccessFeatureEnrollment(II, JI, iI)
        }
        getEarlyAccessFeatures(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            iI = arguments.length > 2 ? arguments[2] : void 0;
          var pI;
          return null === (pI = this.featureFlags) || void 0 === pI ? void 0 : pI.getEarlyAccessFeatures(II, JI, iI)
        }
        on(II, JI) {
          return this._internalEventEmitter.on(II, JI)
        }
        onFeatureFlags(II) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(II) : (II([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(II) {
          return this.surveys ? this.surveys.onSurveysLoaded(II) : (II([], {
            isLoaded: !1,
            error: bx
          }), () => {})
        }
        onSessionId(II) {
          var JI, iI;
          return null !== (JI = null === (iI = this.sessionManager) || void 0 === iI ? void 0 : iI.onSessionId(II)) && void 0 !== JI ? JI : () => {}
        }
        getSurveys(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(II, JI) : II([], {
            isLoaded: !1,
            error: bx
          })
        }
        getActiveMatchingSurveys(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(II, JI) : II([], {
            isLoaded: !1,
            error: bx
          })
        }
        onActiveMatchingSurveysChanged(II) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(II) : (II([], {
            isLoaded: !1,
            error: bx
          }), () => {})
        }
        renderSurvey(II, JI) {
          var iI;
          null === (iI = this.surveys) || void 0 === iI || iI.renderSurvey(II, JI)
        }
        displaySurvey(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xx;
          var iI;
          null === (iI = this.surveys) || void 0 === iI || iI.displaySurvey(II, JI)
        }
        cancelPendingSurvey(II) {
          var JI;
          null === (JI = this.surveys) || void 0 === JI || JI.cancelPendingSurvey(II)
        }
        canRenderSurvey(II) {
          var JI, iI;
          return null !== (JI = null === (iI = this.surveys) || void 0 === iI ? void 0 : iI.canRenderSurvey(II)) && void 0 !== JI ? JI : {
            visible: !1,
            disabledReason: bx
          }
        }
        canRenderSurveyAsync(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var iI, pI;
          return null !== (iI = null === (pI = this.surveys) || void 0 === pI ? void 0 : pI.canRenderSurveyAsync(II, JI)) && void 0 !== iI ? iI : Promise.resolve({
            visible: !1,
            disabledReason: bx
          })
        }
        _validateIdentifyId(II) {
          return !II || Fi(II) ? (SE.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === II ? (SE.critical(`The string "${II}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(II.toLowerCase()) && !["undefined", "null"].includes(II.toLowerCase()) || (SE.critical(`The string "${II}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(II, JI, iI) {
          if (!this.__loaded || !this.persistence) return SE.uninitializedWarning("posthog.identify");
          if (Vi(II) && (II = II.toString(), SE.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(II)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const pI = this.get_distinct_id(),
            rI = this.persistence.syncCookieProperties() && this.get_distinct_id() !== pI,
            mI = this._processCookieIdentityChange(!1),
            EI = this.persistence._beginCookieSyncSuppression();
          let gI = !1;
          try {
            const pI = this.get_distinct_id();
            this.register({
              $user_id: II
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: pI
            }, ""), II !== pI && II !== this.get_property("__alias") && (this.unregister(CI), this.register({
              distinct_id: II
            }));
            const EI = (this.persistence.get_property("$user_state") || "anonymous") === TJ,
              MI = II !== pI,
              uI = !MI && EI;
            if (MI && EI) {
              var wI;
              const rI = this.config.reuseAnonymousId ? {
                distinct_id: II
              } : {
                distinct_id: II,
                $anon_distinct_id: pI
              };
              this.persistence.set_property(HJ, dJ), this.setPersonPropertiesForFlags({
                $set: JI || {},
                $set_once: iI || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", rI, {
                $set: JI || {},
                $set_once: iI || {}
              }) && (this._cachedPersonProperties = wx(II, JI, iI)), null === (wI = this.featureFlags) || void 0 === wI || wI.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : pI)
            } else if (uI) {
              this.persistence.set_property(HJ, dJ);
              const pI = JI || {},
                rI = iI || {};
              this.setPersonPropertiesForFlags({
                $set: pI,
                $set_once: rI
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: pI,
                $set_once: rI
              }) && (this._cachedPersonProperties = wx(II, JI, iI))
            } else(JI || iI) && this.setPersonProperties(JI, iI);
            MI || rI || mI ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(LI)) : uI && (JI || iI) && this.reloadFeatureFlags(), gI = !0
          } finally {
            EI && this.persistence._endCookieSyncSuppression(gI)
          }
        }
        setPersonProperties(II, JI) {
          if (!II && !JI) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const iI = wx(this.get_distinct_id(), II, JI);
          this._cachedPersonProperties !== iI ? (this.setPersonPropertiesForFlags({
            $set: II || {},
            $set_once: JI || {}
          }, !0), this.capture("$set", {
            $set: II || {},
            $set_once: JI || {}
          }) && (this._cachedPersonProperties = iI)) : SE.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(II) {
          var JI;
          const iI = (Zi(II) ? II : [II]).filter((II => Ci(II) && II.length > 0));
          0 !== iI.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (JI = this.featureFlags) || void 0 === JI || JI.unsetPersonPropertiesForFlags(iI, !0), this.capture("$set", {
            $unset: iI
          }), this._cachedPersonProperties = null)
        }
        group(II, JI, iI) {
          var pI;
          if (!II || !JI) return void SE.error("posthog.group requires a group type and group key");
          null === (pI = this.persistence) || void 0 === pI || pI.syncCookieProperties(), this._processCookieIdentityChange();
          const rI = this.getGroups(),
            mI = rI[II] !== JI;
          if (mI && this.resetGroupPropertiesForFlags(II), this.register({
              $groups: Zr(Zr({}, rI), {}, {
                [II]: JI
              })
            }), (mI || iI) && this._hasPersonProcessing()) {
            const pI = {
              $group_type: II,
              $group_key: JI
            };
            iI && (pI.$group_set = iI), this.capture(UJ, pI)
          }
          iI && this.setGroupPropertiesForFlags({
            [II]: iI
          }), mI && !iI && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(II) {
          let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var iI;
          null === (iI = this.featureFlags) || void 0 === iI || iI.setPersonPropertiesForFlags(II, JI)
        }
        resetPersonPropertiesForFlags() {
          let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var JI;
          null === (JI = this.featureFlags) || void 0 === JI || JI.resetPersonPropertiesForFlags(II)
        }
        setGroupPropertiesForFlags(II) {
          let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var iI;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (iI = this.featureFlags) || void 0 === iI || iI.setGroupPropertiesForFlags(II, JI))
        }
        resetGroupPropertiesForFlags(II) {
          var JI;
          null === (JI = this.featureFlags) || void 0 === JI || JI.resetGroupPropertiesForFlags(II)
        }
        reset(II) {
          const JI = Wi(II) ? II : null == II ? void 0 : II.resetDeviceID,
            iI = Wi(II) || null == II ? void 0 : II.bootstrap;
          this._reset(JI, !1, iI)
        }
        _reset(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            iI = arguments.length > 2 ? arguments[2] : void 0;
          var pI, rI, mI, EI, gI, wI;
          if (SE.info("reset"), !this.__loaded) return SE.uninitializedWarning("posthog.reset");
          const MI = null == iI ? void 0 : iI.sessionID;
          this.config.bootstrap = iI || (null === (pI = this._originalUserConfig) || void 0 === pI ? void 0 : pI.bootstrap) || {}, null === (rI = this.featureFlags) || void 0 === rI || null === (mI = rI.updateConfig) || void 0 === mI || mI.call(rI, this.config, this._shouldDisableFlags());
          const uI = this.get_property(cI),
            xI = this.get_property(nI),
            kI = this.get_property(OI);
          null === (EI = this.sessionRecording) || void 0 === EI || EI.flushBeforeIdentityReset();
          const eI = this.is_capturing();
          JI || this.consent.reset(), JI || !eI || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const PI = null === (gI = this.persistence) || void 0 === gI || null === (wI = gI._beginCookieSyncSuppression) || void 0 === wI ? void 0 : wI.call(gI),
            DI = this._isConsentTransition;
          this._isConsentTransition = DI || JI;
          let LI = !1;
          try {
            var XI, HI, qI, hI, ZI, KI, yI, CI, FI, NI, AI, VI, bI;
            if (null === (XI = this.persistence) || void 0 === XI || XI.clear(), null === (HI = this.sessionPersistence) || void 0 === HI || HI.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), ni(kI) || null === (NI = this.persistence) || void 0 === NI || NI.register({
                $session_recording_remote_config: kI
              }), null === (qI = this.surveys) || void 0 === qI || qI.reset(), null === (hI = this.featureFlags) || void 0 === hI || hI.reset(), null === (ZI = this.conversations) || void 0 === ZI || ZI.reset(), null === (KI = this.logs) || void 0 === KI || KI.reset(), null === (yI = this.metrics) || void 0 === yI || yI.reset(), null === (CI = this.persistence) || void 0 === CI || CI.set_property("$user_state", "anonymous"), null === (FI = this.sessionManager) || void 0 === FI || FI.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: nJ,
              $device_id: null
            }, "");
            else {
              const JI = this.config.get_device_id(Eg());
              this.register_once({
                distinct_id: JI,
                $device_id: II ? JI : uI
              }, ""), II || ni(xI) || this.register({
                [nI]: xI
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), iI && (iI.distinctID && !this._inCookielessMode() && (null === (bI = this.persistence) || void 0 === bI || bI.set_property("$user_state", iI.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: iI.distinctID
              })), null === (AI = this.featureFlags) || void 0 === AI || AI.initialize(), !Ai(MI) && !(null === (VI = this.sessionManager) || void 0 === VI ? void 0 : VI.setBootstrapSessionId(MI, !0)))) {
              const II = Zr({}, iI);
              delete II.sessionID, this.config.bootstrap = II
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, LI = !0
          } finally {
            var WI, GI;
            this._isConsentTransition = DI, PI && (null === (WI = this.persistence) || void 0 === WI || null === (GI = WI._endCookieSyncSuppression) || void 0 === GI || GI.call(WI, LI))
          }
          this.reloadFeatureFlags()
        }
        shutdown(II) {
          var JI = this;
          return Yi((function*() {
            if (!JI.__loaded) return void SE.uninitializedWarning("posthog.shutdown");
            JI._isShutdown = !0, clearTimeout(JI._extensionInitTimeout), JI._extensionInitTimeout = void 0;
            const II = JI._featureFlagsReloadingUnsubscribe;
            JI._featureFlagsReloadingUnsubscribe = void 0;
            for (const iI of [() => {
                var II;
                return null === (II = JI.sessionRecording) || void 0 === II ? void 0 : II.dispose()
              }, () => {
                var II;
                return null === (II = JI.logs) || void 0 === II ? void 0 : II.flushLogs("sendBeacon")
              }, () => {
                var II;
                return null === (II = JI.metrics) || void 0 === II ? void 0 : II.flush("sendBeacon")
              }, () => {
                var II;
                return null === (II = JI.metrics) || void 0 === II ? void 0 : II.dispose()
              }, () => {
                var II;
                return null === (II = JI.logs) || void 0 === II ? void 0 : II.dispose()
              }, () => {
                var II;
                return null === (II = JI.surveys) || void 0 === II ? void 0 : II.dispose()
              }, () => {
                var II;
                return null === (II = JI.autocapture) || void 0 === II ? void 0 : II.dispose()
              }, () => null == II ? void 0 : II(), () => {
                var II;
                return null === (II = JI._requestQueue) || void 0 === II ? void 0 : II.unload()
              }, () => {
                var II;
                return null === (II = JI._retryQueue) || void 0 === II ? void 0 : II.unload()
              }, () => {
                var II;
                return null === (II = JI.featureFlags) || void 0 === II ? void 0 : II.destroy()
              }, () => {
                var II;
                return null === (II = JI.persistence) || void 0 === II ? void 0 : II.destroy()
              }, () => {
                var II;
                return null === (II = JI.sessionPersistence) || void 0 === II ? void 0 : II.destroy()
              }]) try {
              const II = iI();
              II && Ki(II.then) && II.then(void 0, (II => {
                SE.error("Error during shutdown", II)
              }))
            } catch (II) {
              SE.error("Error during shutdown", II)
            }
          }))()
        }
        setIdentity(II, JI) {
          var iI;
          delete this.config.identity_claims, this.config.identity_distinct_id = II, this.config.identity_hash = JI, this.alias(II), null === (iI = this.conversations) || void 0 === iI || iI._onIdentityChanged()
        }
        clearIdentity() {
          var II;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (II = this.conversations) || void 0 === II || II._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var II, JI;
          return null !== (II = null === (JI = this.sessionManager) || void 0 === JI ? void 0 : JI.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== II ? II : ""
        }
        get_session_replay_url(II) {
          if (!this.sessionManager) return "";
          const {
            sessionId: JI,
            sessionStartTimestamp: iI
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let pI = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${JI}`);
          if ((null == II ? void 0 : II.withTimestamp) && iI) {
            var rI;
            const JI = null !== (rI = II.timestampLookBack) && void 0 !== rI ? rI : 10;
            if (!iI) return pI;
            pI += `?t=${Math.max(Math.floor(((new Date).getTime()-iI)/1e3)-JI,0)}`
          }
          return pI
        }
        alias(II, JI) {
          return II === this.get_property("$people_distinct_id") ? (SE.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (ni(JI) && (JI = this.get_distinct_id()), II !== JI ? (this._register_single(CI, II), this.capture("$create_alias", {
            alias: II,
            distinct_id: JI
          })) : (SE.warn("alias matches current distinct_id - skipping api call."), this.identify(II), -1)) : void 0
        }
        set_config(II) {
          const JI = Zr({}, this.config);
          if (yi(II)) {
            var iI, pI, rI, EI, gI, wI, MI, uI, xI, kI, eI, PI, DI, LI;
            OE(this.config, Rx(II));
            const ZI = this._is_persistence_disabled();
            if (this.persistence) {
              const II = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var XI, HI;
              if (II && this.sessionPersistence !== this.persistence && (null === (XI = this.sessionPersistence) || void 0 === XI || XI.remove(), null === (HI = this.sessionPersistence) || void 0 === HI || HI.destroy()), this.persistence.update_config(this.config, JI, ZI), II) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new qM(Zr(Zr({}, this.config), {}, {
                persistence: "sessionStorage"
              }), ZI, !1);
              else {
                var qI;
                null === (qI = this.sessionPersistence) || void 0 === qI || qI.update_config(Zr(Zr({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), Zr(Zr({}, JI), {}, {
                  persistence: "sessionStorage"
                }), ZI)
              }
            }
            const KI = this._checkLocalStorageForDebug(this.config.debug);
            var hI;
            Wi(KI) && (this.config.debug = KI), Wi(this.config.debug) && (this.config.debug ? (mI.DEBUG = !0, eg._is_supported() && eg._set("ph_debug", !0), SE.info("set_config", {
              config: II,
              oldConfig: JI,
              newConfig: Zr({}, this.config)
            })) : (mI.DEBUG = !1, eg._is_supported() && eg._remove("ph_debug"))), null === (iI = this.featureFlags) || void 0 === iI || null === (pI = iI.updateConfig) || void 0 === pI || pI.call(iI, this.config, this._shouldDisableFlags()), null === (rI = this.exceptionObserver) || void 0 === rI || rI.onConfigChange(), null === (EI = this.exceptions) || void 0 === EI || EI.onConfigChange(), null === (gI = this.metrics) || void 0 === gI || gI.onConfigChange(), null === (wI = this.webMCP) || void 0 === wI || wI.startIfEnabled(), null === (MI = this.sessionRecording) || void 0 === MI || MI.startIfEnabledOrStop(), null === (uI = this.tracingHeaders) || void 0 === uI || uI.startIfEnabledOrStop(), null === (xI = this.autocapture) || void 0 === xI || xI.startIfEnabled(), null === (kI = this.heatmaps) || void 0 === kI || kI.startIfEnabled(), ("capture_pageview" in II || "disable_capture_url_hashes" in II) && (null === (hI = this.historyAutocapture) || void 0 === hI || hI.startIfEnabledOrStop()), null === (eI = this.exceptionObserver) || void 0 === eI || eI.startIfEnabledOrStop(), null === (PI = this.deadClicksAutocapture) || void 0 === PI || PI.startIfEnabledOrStop(), null === (DI = this.surveys) || void 0 === DI || DI.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (LI = this.externalIntegrations) || void 0 === LI || LI.startIfEnabledOrStop(), !JI.segment && this.config.segment && this.persistence && Fw(this, Ax, !1)
          }
        }
        _overrideSDKInfo(II, JI) {
          mI.LIB_NAME = II, mI.LIB_VERSION = JI
        }
        startSessionRecording(II) {
          const JI = !0 === II,
            iI = {
              sampling: JI || !!(null == II ? void 0 : II.sampling),
              linked_flag: JI || !!(null == II ? void 0 : II.linked_flag),
              url_trigger: JI || !!(null == II ? void 0 : II.url_trigger),
              event_trigger: JI || !!(null == II ? void 0 : II.event_trigger)
            };
          var pI, rI, mI, EI, gI;
          Object.values(iI).some(Boolean) && (null === (pI = this.sessionManager) || void 0 === pI || pI.checkAndGetSessionAndWindowId(), iI.sampling && (null === (rI = this.sessionRecording) || void 0 === rI || rI.overrideSampling()), iI.linked_flag && (null === (mI = this.sessionRecording) || void 0 === mI || mI.overrideLinkedFlag()), iI.url_trigger && (null === (EI = this.sessionRecording) || void 0 === EI || EI.overrideTrigger("url")), iI.event_trigger && (null === (gI = this.sessionRecording) || void 0 === gI || gI.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var II;
          return !!(null === (II = this.sessionRecording) || void 0 === II ? void 0 : II.started)
        }
        captureException(II, JI) {
          try {
            if (!this.exceptions) return;
            const iI = this.exceptions.buildProperties(II, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(Zr(Zr({}, iI), JI))
          } catch (II) {
            return
          }
        }
        addExceptionStep(II, JI) {
          var iI;
          null === (iI = this.exceptions) || void 0 === iI || iI.addExceptionStep(II, JI)
        }
        captureLog(II) {
          var JI;
          null === (JI = this.logs) || void 0 === JI || JI.captureLog(II)
        }
        get logger() {
          var JI, iI;
          return null !== (JI = null === (iI = this.logs) || void 0 === iI ? void 0 : iI.logger) && void 0 !== JI ? JI : II._noopLogger
        }
        startExceptionAutocapture(II) {
          this.set_config({
            capture_exceptions: null == II || II
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(II) {
          var JI, iI;
          return null !== (JI = null === (iI = this.toolbar) || void 0 === iI ? void 0 : iI.loadToolbar(II)) && void 0 !== JI && JI
        }
        get_property(II) {
          var JI;
          return null === (JI = this.persistence) || void 0 === JI ? void 0 : JI.props[II]
        }
        getSessionProperty(II) {
          var JI;
          return null === (JI = this.sessionPersistence) || void 0 === JI ? void 0 : JI.props[II]
        }
        toString() {
          var II;
          let JI = null !== (II = this.config.name) && void 0 !== II ? II : dx;
          return JI !== dx && (JI = "posthog." + JI), JI
        }
        _isIdentified() {
          var II, JI;
          return "identified" === (null === (II = this.persistence) || void 0 === II ? void 0 : II.get_property("$user_state")) || "identified" === (null === (JI = this.sessionPersistence) || void 0 === JI ? void 0 : JI.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var II, JI;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && ci(this.getGroups()) && !(null === (II = this.persistence) || void 0 === II || null === (II = II.props) || void 0 === II ? void 0 : II.__alias) && !(null === (JI = this.persistence) || void 0 === JI || null === (JI = JI.props) || void 0 === JI ? void 0 : JI.$epp))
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
        _requirePersonProcessing(II) {
          return "never" === this.config.person_profiles ? (SE.error(II + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(cJ, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const II = this.consent.isOptedOut();
          return this.config.disable_persistence || II && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var II, JI;
          const iI = this._is_persistence_disabled();
          var pI, rI, mI;
          return this.is_capturing() || null === (pI = this.logs) || void 0 === pI || pI._onOptOut(), (null === (II = this.persistence) || void 0 === II ? void 0 : II._disabled) !== iI && (null === (rI = this.persistence) || void 0 === rI || rI.set_disabled(iI)), (null === (JI = this.sessionPersistence) || void 0 === JI ? void 0 : JI._disabled) !== iI && (null === (mI = this.sessionPersistence) || void 0 === mI || mI.set_disabled(iI)), this._persistSessionRegisteredPropKeys(), iI
        }
        opt_in_capturing(JI) {
          var iI;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var pI, rI, mI, EI, gI, wI;
              null === (pI = this.sessionRecording) || void 0 === pI || pI.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (rI = this.sessionManager) || void 0 === rI || rI.destroy(), null === (mI = this.pageViewManager) || void 0 === mI || mI.destroy(), this.sessionManager = new Bu(this), this.pageViewManager = new bw(this), this.persistence && (this.sessionPropsManager = new Uu(this, this.sessionManager, this.persistence));
              const JI = null !== (EI = null === (gI = this.config.__extensionClasses) || void 0 === gI ? void 0 : gI.sessionRecording) && void 0 !== EI ? EI : null === (wI = II.__defaultExtensionClasses) || void 0 === wI ? void 0 : wI.sessionRecording;
              var MI, uI;
              JI && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new JI(this)), this._lastRemoteConfig && (null === (MI = this.sessionRecording) || void 0 === MI || null === (uI = MI.onRemoteConfig) || void 0 === uI || uI.call(MI, this._lastRemoteConfig)))
            }
            var xI, kI;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (iI = this.sessionRecording) || void 0 === iI || iI.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (xI = this.surveys) || void 0 === xI || xI.loadIfEnabled()), (ni(null == JI ? void 0 : JI.captureEventName) || (null == JI ? void 0 : JI.captureEventName)) && this.capture(null !== (kI = null == JI ? void 0 : JI.captureEventName) && void 0 !== kI ? kI : "$opt_in", null == JI ? void 0 : JI.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else SE.warn(Vx)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : SE.warn(Vx)
        }
        _enterCookielessMode() {
          var II, JI;
          const iI = this.sessionRecording;
          null == iI || iI.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: nJ,
            $device_id: null
          }), this._removeExtension(iI), this.sessionRecording = void 0, null === (II = this.sessionManager) || void 0 === II || II.destroy(), null === (JI = this.pageViewManager) || void 0 === JI || JI.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const II = this.consent.consent;
          return 1 === II ? "granted" : 0 === II ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return zJ ? Ix(zJ, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          BJ && ("visible" === BJ.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(YJ, {
            title: BJ.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (BJ.removeEventListener(ZI, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), zE(BJ, ZI, this._visibilityStateListener)))
        }
        debug(II) {
          !1 === II ? (null == lJ || lJ.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == lJ || lJ.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const II = this._originalUserConfig || {};
          return "advanced_disable_flags" in II ? !!II.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (SE.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(II, JI, iI, pI, rI) {
            const mI = JI in II && !Ai(II[JI]),
              EI = iI in II && !Ai(II[iI]);
            return mI ? II[JI] : !!EI && (rI && rI.warn(`Config field '${iI}' is deprecated. Please use '${JI}' instead. The old field will be removed in a future major version.`), II[iI])
          }(II, "advanced_disable_flags", "advanced_disable_decide", 0, SE)
        }
        _runBeforeSend(II) {
          var JI;
          if (Ai(this.config.before_send)) return II;
          const iI = Object.keys(null !== (JI = II.properties) && void 0 !== JI ? JI : {}).filter(ji),
            pI = Zi(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let rI = II;
          for (const mI of pI) try {
            if (rI = mI(rI), Ai(rI)) {
              const JI = `Event '${II.event}' was rejected in beforeSend function`;
              return Gi(II.event) ? SE.warn(`${JI}. This can cause unexpected behavior.`) : SE.info(JI), null
            }
            rI.properties && !ci(rI.properties) || SE.warn(`Event '${II.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (JI) {
            return SE.error(`Error in beforeSend function for event '${II.event}':`, JI), null
          }
          for (const mI of iI)
            if (rI.properties && Ai(rI.properties[mI])) return SE.warn(`Event '${II.event}' had its '${mI}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return rI
        }
        getPageViewId() {
          var II;
          return null === (II = this.pageViewManager._currentPageview) || void 0 === II ? void 0 : II.pageViewId
        }
        captureTraceFeedback(II, JI) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(II),
            $ai_feedback_text: JI
          })
        }
        captureTraceMetric(II, JI, iI) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(II),
            $ai_metric_name: JI,
            $ai_metric_value: String(iI)
          })
        }
        _checkLocalStorageForDebug(II) {
          const JI = Wi(II) && !II,
            iI = eg._is_supported() && "true" === eg._get("ph_debug");
          return !JI && (!!iI || II)
        }
      };
    Ux.__defaultExtensionClasses = {}, Ux._noopLogger = (() => {
        const II = () => {};
        return {
          trace: II,
          debug: II,
          info: II,
          warn: II,
          error: II,
          fatal: II
        }
      })(),
      function(II, JI) {
        for (let iI = 0; JI.length > iI; iI++) II.prototype[JI[iI]] = RE(II.prototype[JI[iI]])
      }(Ux, ["identify"]);
    var lx = class {
      constructor(II) {
        this.disabled = !1 === II;
        const JI = yi(II) ? II : {};
        this.thresholdPx = JI.threshold_px || 30, this.timeoutMs = JI.timeout_ms || 1e3, this.clickCount = JI.click_count || 3, this.clicks = []
      }
      isRageClick(II, JI, iI) {
        if (this.disabled) return !1;
        const pI = this.clicks[this.clicks.length - 1];
        if (pI && Math.abs(II - pI.x) + Math.abs(JI - pI.y) < this.thresholdPx && this.timeoutMs > iI - pI.timestamp) {
          if (this.clicks.push({
              x: II,
              y: JI,
              timestamp: iI
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: II,
          y: JI,
          timestamp: iI
        }];
        return !1
      }
    };
    const vx = "$copy_autocapture",
      zx = TE("[AutoCapture]");

    function Bx(II, JI) {
      return JI.length > II ? JI.slice(0, II) + "..." : JI
    }

    function Ik(II) {
      if (II.previousElementSibling) return II.previousElementSibling;
      let JI = II;
      do {
        JI = JI.previousSibling
      } while (JI && !bg(JI));
      return JI
    }
    var Jk = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(II) {
          var JI;
          if (!gw(II)) return !0;
          const iI = null !== (JI = this._refreshConfig().css_selector_ignorelist) && void 0 !== JI ? JI : Rg,
            pI = new Set;
          let rI = II;
          for (; rI;) {
            if (pI.size >= 1e3 || pI.has(rI)) return !0;
            pI.add(rI);
            const II = rI,
              JI = sg(II);
            if (ei(JI, "ph-no-capture") || ei(JI, "ph-sensitive") || ww(II) || iI.some((JI => ag(II, JI)))) return !0;
            const mI = rI.parentNode;
            rI = jg(mI) ? mI.host : mI && bg(mI) ? mI : null
          }
          return !1
        }
        _trackPointer(II) {
          if (!this.isEnabled || "pointercancel" === II.type) return void this._clearPointer();
          if ("pointerdown" === II.type) {
            this._clearPointer();
            const iI = Tg(II);
            var JI;
            return void(II.isPrimary && 0 === II.button && !II.ctrlKey && iI && bg(iI) && (this._pointerDown = {
              target: iI,
              excluded: this._isExcludedPointerTarget(iI),
              id: II.pointerId,
              x: II.clientX,
              y: II.clientY,
              released: !1,
              distinctId: null === (JI = this._client) || void 0 === JI ? void 0 : JI.distinctId
            }))
          }
          const iI = this._pointerDown;
          iI && (II.pointerId !== iI.id || Math.abs(II.clientX - iI.x) > 5 || Math.abs(II.clientY - iI.y) > 5 ? this._clearPointer() : "pointerup" === II.type && (iI.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(II) {
          var JI;
          const iI = this._pointerDown;
          this._clearPointer();
          const pI = Tg(II);
          if ((null == iI ? void 0 : iI.released) && iI.target.isConnected && iI.distinctId === (null === (JI = this._client) || void 0 === JI ? void 0 : JI.distinctId) && II.pointerId === iI.id && (II.detail > 0 || "touch" === II.pointerType || "pen" === II.pointerType) && 0 === II.button && 5 >= Math.abs(II.clientX - iI.x) && 5 >= Math.abs(II.clientY - iI.y) && pI && (Wg(pI, "html") || Wg(pI, "body"))) {
            var rI;
            if (iI.excluded) return null;
            const II = null !== (rI = this._refreshConfig().css_selector_ignorelist) && void 0 !== rI ? rI : Rg;
            return [pI, null == BJ ? void 0 : BJ.documentElement, null == BJ ? void 0 : BJ.body].some((JI => {
              if (!JI) return !1;
              const iI = sg(JI);
              return ei(iI, "ph-no-capture") || ei(iI, "ph-sensitive") || !gw(JI) || ww(JI) || II.some((II => ag(JI, II)))
            })) ? null : iI.target
          }
        }
        constructor(II) {
          this._configSource = II, this.name = Zx, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new lx(this._config.rageclick), this._elementSelectors = null
        }
        setup(II) {
          this._compileUrlPatterns(), this._client = II;
          const JI = II.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? JI.dispose() : (this._remoteConfigSubscription = JI, this.startIfEnabled())
        }
        dispose() {
          var II;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (II = this._remoteConfigSubscription) || void 0 === II || II.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var II, JI;
          return this._refreshConfig(), this._config.url_allowlist = null === (II = this._config.url_allowlist) || void 0 === II ? void 0 : II.map((II => new RegExp(II))), this._config.url_ignorelist = null === (JI = this._config.url_ignorelist) || void 0 === JI ? void 0 : JI.map((II => new RegExp(II))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void zx.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!lJ || !BJ) return;
          const II = this._domEventHandler = II => {
            II = II || (null == lJ ? void 0 : lJ.event);
            try {
              if ("blur" === II.type) return void this._clearPointer();
              if (0 === II.type.indexOf("pointer")) return void this._trackPointer(II);
              const JI = "click" === II.type ? this._recoverClickTarget(II) : void 0;
              if (Ni(JI)) return;
              this._captureEvent(II, "$autocapture", JI)
            } catch (II) {
              zx.error("Failed to capture event", II)
            }
          };
          if (zE(lJ, "blur", II), zE(BJ, "submit", II, {
              capture: !0
            }), zE(BJ, "change", II, {
              capture: !0
            }), zE(BJ, "click", II, {
              capture: !0
            }), aE(["pointerdown", "pointermove", "pointerup", "pointercancel"], (JI => {
              zE(BJ, JI, II, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const II = this._copiedTextHandler = II => {
              II = II || (null == lJ ? void 0 : lJ.event);
              try {
                this._captureEvent(II, vx)
              } catch (II) {
                zx.error("Failed to capture clipboard event", II)
              }
            };
            zE(BJ, "copy", II, {
              capture: !0
            }), zE(BJ, "cut", II, {
              capture: !0
            }), zE(BJ, "paste", II, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == lJ || lJ.removeEventListener("blur", this._domEventHandler), aE(["pointerdown", "pointermove", "pointerup", "pointercancel"], (II => {
            null == BJ || BJ.removeEventListener(II, this._domEventHandler, !0)
          })), null == BJ || BJ.removeEventListener("submit", this._domEventHandler, !0), null == BJ || BJ.removeEventListener("change", this._domEventHandler, !0), null == BJ || BJ.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == BJ || BJ.removeEventListener("copy", this._copiedTextHandler, !0), null == BJ || BJ.removeEventListener("cut", this._copiedTextHandler, !0), null == BJ || BJ.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(II) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !II.ok) return void this.startIfEnabled();
          const JI = II.config;
          JI.elementsChainAsString && (this._elementsChainAsString = JI.elementsChainAsString);
          const iI = JI.autocapture_opt_out;
          var pI;
          Wi(iI) && (null === (pI = this._client) || void 0 === pI || pI.kv.set("$autocapture_disabled_server_side", iI), this._isDisabledServerSide = iI), this.startIfEnabled()
        }
        setElementSelectors(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          II.size ? this._elementSelectorsByOwner.set(JI, new Set(II)) : this._elementSelectorsByOwner.delete(JI);
          const iI = new Set;
          this._elementSelectorsByOwner.forEach((II => {
            II.forEach((II => iI.add(II)))
          })), this._elementSelectors = iI
        }
        getElementSelectors(II, JI) {
          var iI;
          const pI = [];
          return null === (iI = this._elementSelectors) || void 0 === iI || iI.forEach((iI => {
            const rI = null == BJ ? void 0 : BJ.querySelectorAll(iI);
            null == rI || rI.forEach((rI => {
              II !== rI && JI !== rI || ei(pI, iI) || pI.push(iI)
            }))
          })), pI
        }
        get isEnabled() {
          var II, JI;
          if (this._disposed) return !1;
          const iI = null === (II = this._client) || void 0 === II ? void 0 : II.kv.get(GI),
            pI = this._isDisabledServerSide,
            rI = this._refreshConfig();
          if (!rI.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const mI = rI.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (Ni(pI) && !Wi(iI) && !mI) return !1;
          const EI = null !== (JI = this._isDisabledServerSide) && void 0 !== JI ? JI : !!iI;
          return !!rI.enabled && !EI
        }
        _captureEvent(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            iI = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let pI = iI || Tg(II);
          Gg(pI) && (pI = pI.parentNode || null);
          const rI = this._compileUrlPatterns();
          var mI;
          "$autocapture" === JI && "click" === II.type && II instanceof MouseEvent && rI.rageclick && (null === (mI = this.rageclicks) || void 0 === mI ? void 0 : mI.isRageClick(II.clientX, II.clientY, II.timeStamp || (new Date).getTime())) && rw(pI, rI.rageclick) && this._captureEvent(II, "$rageclick", iI);
          const EI = JI === vx,
            gI = EI ? Zr(Zr({}, rI), {}, {
              dom_event_allowlist: void 0
            }) : rI;
          if (pI && function(II, JI, iI, pI, rI, mI) {
              var EI;
              if (!lJ || mw(II)) return !1;
              if ((null == iI ? void 0 : iI.url_allowlist) && !fg(iI.url_allowlist, mI)) return !1;
              if ((null == iI ? void 0 : iI.url_ignorelist) && fg(iI.url_ignorelist, mI)) return !1;
              if (null == iI ? void 0 : iI.dom_event_allowlist) {
                const II = iI.dom_event_allowlist;
                if (II && !II.some((II => JI.type === II))) return !1
              }
              const {
                parentIsUsefulElement: gI,
                targetElementList: wI
              } = Ew(II, pI);
              if (! function(II, JI) {
                  const iI = null == JI ? void 0 : JI.element_allowlist;
                  if (ni(iI)) return !0;
                  for (const pI of II)
                    if (iI.some((II => pI.tagName.toLowerCase() === II))) return !0;
                  return !1
                }(wI, iI)) return !1;
              if (!Og(wI, null == iI ? void 0 : iI.css_selector_allowlist)) return !1;
              if (Og(wI, null !== (EI = null == iI ? void 0 : iI.css_selector_ignorelist) && void 0 !== EI ? EI : Rg)) return !1;
              try {
                const iI = lJ.getComputedStyle(II);
                if (iI && "pointer" === iI.getPropertyValue("cursor") && "click" === JI.type) return !0
              } catch (II) {}
              const MI = II.tagName.toLowerCase();
              switch (MI) {
                case "html":
                  return !1;
                case "form":
                  return (rI || ["submit"]).indexOf(JI.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (rI || ["change", "click"]).indexOf(JI.type) >= 0;
                default:
                  return gI ? (rI || ["click"]).indexOf(JI.type) >= 0 : (rI || ["click"]).indexOf(JI.type) >= 0 && (dg.indexOf(MI) > -1 || "true" === II.getAttribute("contenteditable"))
              }
            }(pI, II, gI, EI, EI ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: rI.getCurrentUrl
              }
            })) {
            var wI;
            const {
              props: iI,
              explicitNoCapture: mI,
              target: EI
            } = function(II, JI) {
              let {
                e: iI,
                maskAllElementAttributes: pI,
                maskAllText: rI,
                elementAttributeIgnoreList: mI,
                elementsChainAsString: EI,
                disableCaptureUrlHashes: gI
              } = JI;
              var wI, MI;
              if (!bg(II)) return {
                props: {}
              };
              const uI = [II],
                xI = new Set([II]);
              let kI = II;
              for (; kI.parentNode && !Wg(kI, "body") && 1e3 > uI.length;)
                if (jg(kI.parentNode)) {
                  const II = kI.parentNode.host;
                  if (xI.has(II)) break;
                  xI.add(II), uI.push(II), kI = II
                } else {
                  if (!bg(kI.parentNode)) break;
                  if (xI.has(kI.parentNode)) break;
                  xI.add(kI.parentNode), uI.push(kI.parentNode), kI = kI.parentNode
                } const eI = "click" === iI.type && "http://www.w3.org/2000/svg" === II.namespaceURI ? uI.findIndex((II => Wg(II, "button") || Wg(II, "a"))) : -1;
              eI > 0 && (rI = rI || uI.slice(0, eI + 1).some((II => !gw(II) || ww(II))));
              const PI = [],
                DI = {};
              let LI, XI = !1,
                HI = !1;
              if (aE(uI, (II => {
                  const JI = gw(II);
                  if (Wg(II, "a") && !pI && !(null == mI ? void 0 : mI.includes("href"))) {
                    const iI = II.getAttribute("href");
                    XI = !!(JI && iI && Lw(iI)) && (gI ? er(iI) : iI)
                  }
                  ei(sg(II), "ph-no-capture") && (HI = !0), PI.push(function(II, JI, iI, pI) {
                    let rI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const mI = II.tagName.toLowerCase(),
                      EI = {
                        tag_name: mI
                      };
                    dg.indexOf(mI) > -1 && !iI && (EI.$el_text = "a" === mI.toLowerCase() || "button" === mI.toLowerCase() ? Bx(1024, Xw(II)) : Bx(1024, Sg(II)));
                    const gI = sg(II);
                    JI || (null == pI ? void 0 : pI.includes("class")) || 0 >= gI.length || (EI.classes = gI.filter((function(II) {
                      return "" !== II
                    }))), aE(II.attributes, (function(iI) {
                      var mI;
                      if ((!ww(II) || -1 !== ["name", "id", "class", "aria-label"].indexOf(iI.name)) && !(null == pI ? void 0 : pI.includes(iI.name)) && !JI && Lw(iI.value) && (!Ci(mI = iI.name) || "_ngcontent" !== mI.substring(0, 10) && "_nghost" !== mI.substring(0, 7))) {
                        let II = iI.value;
                        "class" === iI.name && (II = og(II).join(" ")), EI["attr__" + iI.name] = Bx(1024, "href" === iI.name && rI ? er(II) : II)
                      }
                    }));
                    let wI = 1,
                      MI = 1,
                      uI = II;
                    for (; uI = Ik(uI);) wI++, uI.tagName === II.tagName && MI++;
                    return EI.nth_child = wI, EI.nth_of_type = MI, EI
                  }(II, pI, rI, mI, gI)), aE(function(II) {
                    if (!gw(II)) return {};
                    const JI = {};
                    return aE(II.attributes, (function(II) {
                      if (II.name && 0 === II.name.indexOf("data-ph-capture-attribute")) {
                        const iI = II.name.replace("data-ph-capture-attribute-", ""),
                          pI = II.value;
                        iI && pI && Lw(pI) && (JI[iI] = pI)
                      }
                    })), JI
                  }(II), ((II, JI) => {
                    ({}).hasOwnProperty.call(DI, JI) || (DI[JI] = II)
                  }))
                })), HI) return {
                props: {},
                explicitNoCapture: HI
              };
              if (eI > 0 && (II = uI[eI], PI.splice(0, eI)), rI || (PI[0].$el_text = Wg(II, "a") || Wg(II, "button") ? Xw(II) : Sg(II)), XI) {
                var qI, hI;
                PI[0].attr__href = XI;
                const II = null === (qI = dw(XI)) || void 0 === qI ? void 0 : qI.host,
                  JI = null == lJ || null === (hI = lJ.location) || void 0 === hI ? void 0 : hI.host;
                II && JI && II !== JI && (LI = XI)
              }
              return {
                props: OE((KI = iI.type, {
                  $event_type: KI,
                  $ce_version: 1
                }), EI ? {} : {
                  $elements: PI
                }, {
                  $elements_chain: (ZI = PI, Zi(ZI) ? function(II) {
                    return II.map((II => {
                      var JI, iI;
                      let pI = "";
                      if (II.tag_name && (pI += II.tag_name), II.attr_class) {
                        II.attr_class.sort();
                        for (const JI of II.attr_class) pI += `.${JI.replace(/"/g,"")}`
                      }
                      const rI = Zr(Zr(Zr(Zr({}, II.text ? {
                          text: II.text
                        } : {}), {}, {
                          "nth-child": null !== (JI = II.nth_child) && void 0 !== JI ? JI : 0,
                          "nth-of-type": null !== (iI = II.nth_of_type) && void 0 !== iI ? iI : 0
                        }, II.href ? {
                          href: II.href
                        } : {}), II.attr_id ? {
                          attr_id: II.attr_id
                        } : {}), II.attributes),
                        mI = {};
                      return YE(rI).sort(((II, JI) => {
                        let [iI] = II, [pI] = JI;
                        return function(II, JI) {
                          return JI > II ? -1 : II > JI ? 1 : 0
                        }(iI, pI)
                      })).forEach((II => {
                        let [JI, iI] = II;
                        return mI[qw(JI.toString())] = qw(iI.toString())
                      })), pI += ":", pI += YE(mI).map((II => {
                        let [JI, iI] = II;
                        return `${JI}="${iI}"`
                      })).join(""), pI
                    })).join(";")
                  }(function(II) {
                    return II.map((II => {
                      var JI, iI;
                      const pI = {
                        text: null === (JI = II.$el_text) || void 0 === JI ? void 0 : JI.slice(0, 400),
                        tag_name: II.tag_name,
                        href: null === (iI = II.attr__href) || void 0 === iI ? void 0 : iI.slice(0, 2048),
                        attr_class: hw(II),
                        attr_id: II.attr__id,
                        nth_child: II.nth_child,
                        nth_of_type: II.nth_of_type,
                        attributes: {}
                      };
                      return YE(II).filter((II => {
                        let [JI] = II;
                        return 0 === JI.indexOf("attr__")
                      })).forEach((II => {
                        let [JI, iI] = II;
                        return pI.attributes[JI] = iI
                      })), pI
                    }))
                  }(ZI)) : "")
                }, (null === (wI = PI[0]) || void 0 === wI ? void 0 : wI.$el_text) ? {
                  $el_text: null === (MI = PI[0]) || void 0 === MI ? void 0 : MI.$el_text
                } : {}, LI && "click" === iI.type ? {
                  $external_click_url: LI
                } : {}, DI),
                target: II
              };
              var ZI, KI
            }(pI, {
              e: II,
              maskAllElementAttributes: rI.maskAllElementAttributes,
              maskAllText: rI.maskAllText,
              elementAttributeIgnoreList: rI.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: rI.disableCaptureUrlHashes
            });
            if (mI) return !1;
            const gI = this.getElementSelectors(pI, EI);
            if (gI && gI.length > 0 && (iI.$element_selectors = gI), JI === vx) {
              const JI = II.type || "clipboard";
              if ("paste" !== JI) {
                var MI, uI;
                const II = null == lJ || null === (MI = lJ.getSelection()) || void 0 === MI ? void 0 : MI.toString(),
                  JI = tg(II);
                if (!JI) return !1;
                iI.$selected_content = JI, iI.$clipboard_text_length = null !== (uI = null == II ? void 0 : II.length) && void 0 !== uI ? uI : 0
              }
              iI.$copy_type = JI
            }
            return null === (wI = this._client) || void 0 === wI || wI.capture(JI, iI), !0
          }
        }
        isBrowserSupported() {
          return Ki(null == BJ ? void 0 : BJ.querySelectorAll)
        }
      },
      ik = class {
        constructor(II) {
          this._instance = II
        }
        refresh(II) {
          const JI = this._instance.config,
            iI = yi(JI.autocapture) ? JI.autocapture : void 0;
          II.enabled = !!JI.autocapture, II.rageclick = JI.rageclick, II.maskAllElementAttributes = JI.mask_all_element_attributes, II.maskAllText = JI.mask_all_text, II.disableCaptureUrlHashes = JI.disable_capture_url_hashes, II.getCurrentUrl = JI.get_current_url, II.remoteRequestsDisabled = this._instance._shouldDisableFlags(), II.url_allowlist = null == iI ? void 0 : iI.url_allowlist, II.url_ignorelist = null == iI ? void 0 : iI.url_ignorelist, II.dom_event_allowlist = null == iI ? void 0 : iI.dom_event_allowlist, II.element_allowlist = null == iI ? void 0 : iI.element_allowlist, II.css_selector_allowlist = null == iI ? void 0 : iI.css_selector_allowlist, II.css_selector_ignorelist = null == iI ? void 0 : iI.css_selector_ignorelist, II.element_attribute_ignorelist = null == iI ? void 0 : iI.element_attribute_ignorelist, II.capture_copied_text = null == iI ? void 0 : iI.capture_copied_text
        }
      };
    const pk = TE("[ExceptionAutocapture]"),
      rk = () => {},
      mk = II => {
        var JI;
        if (Ki(II)) return null !== (JI = II.__posthog_layer__) && void 0 !== JI ? JI : II.__rrweb_layer__
      };

    function Ek(II, JI, iI) {
      try {
        if (!(JI in II)) return rk;
        const pI = {
            next: II[JI]
          },
          rI = iI((function() {
            for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
            return pI.next.apply(this, JI)
          }));
        return Ki(rI) && (rI.prototype = rI.prototype || {}, Object.defineProperties(rI, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: pI
          }
        })), II[JI] = rI, () => {
          if (II[JI] === rI) return void(II[JI] = pI.next);
          let iI = II[JI],
            mI = mk(iI);
          for (; mI;) {
            if (mI.next === rI) return void(mI.next = pI.next);
            iI = mI.next, mI = mk(iI)
          }
        }
      } catch (II) {
        return rk
      }
    }
    const gk = TE("[TracingHeaders]"),
      wk = TE("[Web Vitals]"),
      Mk = 9e5,
      uk = ["CLS", "FCP", "INP", "LCP"],
      xk = ["INP", "LCP"],
      kk = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      ek = "disabled",
      Pk = "lazy_loading",
      Dk = TE("[SessionRecording]"),
      Lk = [AJ, VJ, bJ, WJ, GJ, jJ, oJ, fJ, sJ],
      Xk = TE("[Heatmaps]");

    function Hk(II) {
      return yi(II) && "clientX" in II && "clientY" in II && Vi(II.clientX) && Vi(II.clientY)
    }
    const qk = TE("[Product Tours]"),
      hk = II => {
        var JI;
        return !II.config.disable_product_tours && !!(null === (JI = II.persistence) || void 0 === JI ? void 0 : JI.get_property(TI))
      },
      Zk = ["$set_once", "$set"],
      Kk = TE("[SiteApps]"),
      yk = "Error while initializing PostHog app with config id ",
      ck = (II, JI) => (null == II ? void 0 : II.then) ? II.then(JI) : JI(II),
      nk = "SDK is not enabled or survey functionality is not yet loaded",
      Ck = "Disabled. Not loading surveys.";
    var Fk = class {
      constructor(II, JI) {
        this._configSource = II, this._initialClientState = JI, this.name = cx, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = II => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!II.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), Px.warn("Remote config unavailable. Not loading surveys.");
          const JI = II.config.surveys;
          if (Ai(JI)) return Px.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = Wi(JI) ? JI : JI.length > 0, Px.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = II => {
          this._activeMatchingSurveyCallbacks.slice().forEach((JI => this._notifyActiveMatchingSurveyCallback(JI, II)))
        }
      }
      setup(II) {
        if (!this._disposed) return this._initializingClient = II, ck(II.kv.initialize(), (() => {
          if (this._initializingClient !== II || this._disposed) return;
          this._initializingClient = void 0, this._client = II;
          const JI = II.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? JI.dispose() : (this._remoteConfigSubscription = JI, this.loadIfEnabled())
        }))
      }
      dispose() {
        var II, JI, iI, pI, rI;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (II = this._remoteConfigSubscription) || void 0 === II || II.dispose(), this._remoteConfigSubscription = void 0, null === (JI = this._surveyEventReceiver) || void 0 === JI || JI.dispose(), this._surveyEventReceiver = null, null === (iI = this._surveyManager) || void 0 === iI || null === (pI = iI.dispose) || void 0 === pI || pI.call(iI), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((II => {
          II.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (rI = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === rI || rI.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((II => clearTimeout(II))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var II, JI;
        null === (II = this._surveyManager) || void 0 === II || null === (JI = II.clearInMemoryInProgressSurveyState) || void 0 === JI || JI.call(II);
        try {
          var iI;
          null === (iI = this._surveyEventReceiver) || void 0 === iI || iI.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const II = [];
          for (let JI = 0; JI < localStorage.length; JI++) {
            const iI = localStorage.key(JI);
            ((null == iI ? void 0 : iI.startsWith("seenSurvey_")) || (null == iI ? void 0 : iI.startsWith("inProgressSurvey_"))) && II.push(iI)
          }
          II.forEach((II => localStorage.removeItem(II)))
        } catch (II) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const II = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void Px.info("Already initializing surveys, skipping...");
        if (II.disableSurveys) return void Px.info(Ck);
        if (II.cookielessMode && this._configSource.isOptedOut()) return void Px.info("Not loading surveys in cookieless mode without consent.");
        const JI = this._configSource.getExtensions();
        if (!JI) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (ni(this._isSurveysEnabled) && !II.advancedEnableSurveys) return;
        const iI = this._isSurveysEnabled || II.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const II = JI.generateSurveys;
          if (II) return this._completeSurveyInitialization(II, iI), void(this._isInitializingSurveys = !1);
          const pI = JI.loadExternalDependency;
          if (!pI) return this._handleSurveyLoadError(SJ), void(this._isInitializingSurveys = !1);
          pI((II => {
            try {
              if (this._disposed) return;
              const JI = this._configSource.getExtensions();
              II || !(null == JI ? void 0 : JI.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", II) : this._completeSurveyInitialization(JI.generateSurveys, iI)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (II) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", II), II
        }
      }
      _completeSurveyInitialization(II, JI) {
        var iI, pI;
        if (this._disposed) return;
        this._surveyManager = II(JI), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const rI = null === (iI = null !== (pI = this._client) && void 0 !== pI ? pI : this._initialClientState) || void 0 === iI ? void 0 : iI.kv.get(EJ);
        rI && this._registerEventOrActionBasedSurveys(rI), Px.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(II, JI) {
        this._surveyInitializationFailed = !0, Px.error(II, JI), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: II
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: II
        })
      }
      onSurveysLoaded(II) {
        return this._surveyCallbacks.push(II), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((JI => JI !== II))
        }
      }
      getSurveys(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var iI;
        const pI = null !== (iI = this._client) && void 0 !== iI ? iI : this._initialClientState;
        if (!pI || this._disposed) return;
        if (this._config.disableSurveys) return Px.info(Ck), II([]);
        const rI = pI.kv.get(EJ);
        if (rI && !JI) return II(rI, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((JI => {
          let {
            surveys: iI,
            context: pI
          } = JI;
          this._disposed || II(iI, pI)
        })).catch((II => Px.error("Error in survey callback", II)));
        const mI = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: pI.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((II => {
          try {
            return this._handleSurveyResponse(pI, II)
          } catch (II) {
            return Px.error("Error processing surveys response", II), this._handleSurveyResponse(pI, {
              statusCode: 0,
              error: II
            })
          }
        }), (II => this._handleSurveyResponse(pI, {
          statusCode: 0,
          error: II
        })));
        this._getSurveysInFlightPromise = mI;
        const EI = () => {
          this._getSurveysInFlightPromise === mI && (this._getSurveysInFlightPromise = null)
        };
        mI.then((JI => {
          EI(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(JI.context), II(JI.surveys, JI.context))
        }), EI).catch((II => Px.error("Error in survey callback", II)))
      }
      _sendSurveysRequest(II, JI) {
        const iI = this._client;
        return iI ? iI.sendRequest(II, JI) : new Promise((II => II({
          statusCode: 0,
          error: new Error(nk)
        })))
      }
      _handleSurveyResponse(II, JI) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: nk
          }
        };
        const iI = JI.statusCode;
        if (200 !== iI || !JI.json) {
          const II = `Surveys API could not be loaded, status: ${iI}`;
          return 0 !== iI ? Px.error(II) : JI.error || Px.warn(II), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: II
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const pI = JI.json.surveys || [];
        return II.kv.set({
          [EJ]: pI,
          [gJ]: Date.now()
        }), this._registerEventOrActionBasedSurveys(pI), {
          surveys: pI,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(II) {
        var JI;
        const iI = II.filter((II => function(II) {
          return !(!II.start_date || II.end_date)
        }(II) && (px(II) || function(II) {
          var JI;
          return !!(null === (JI = II.conditions) || void 0 === JI || null === (JI = JI.actions) || void 0 === JI || null === (JI = JI.values) || void 0 === JI ? void 0 : JI.length)
        }(II))));
        null === (JI = this._surveyEventReceiver) || void 0 === JI || JI.replace(iI)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var II, JI;
        const iI = null === (II = null !== (JI = this._client) && void 0 !== JI ? JI : this._initialClientState) || void 0 === II ? void 0 : II.kv.get(gJ);
        return Vi(iI) && Date.now() - iI > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return Vi(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(II, JI) {
        var iI;
        const pI = {
          id: II,
          current_iteration: null !== (iI = null == JI ? void 0 : JI.iteration) && void 0 !== iI ? iI : null
        };
        Dx(pI);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (II) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(II) {
        for (const JI of this._surveyCallbacks) try {
          if (!II.isLoaded) return JI([], II);
          this.getSurveys(JI)
        } catch (II) {
          Px.error("Error in survey callback", II)
        }
      }
      getActiveMatchingSurveys(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!Ai(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(II, JI);
        Px.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(II) {
        var JI, iI;
        if (this._disposed) return () => {};
        const pI = {
          callback: II,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(pI), this._startActiveMatchingSurveyConditions();
        const rI = null === (JI = null !== (iI = this._client) && void 0 !== iI ? iI : this._initialClientState) || void 0 === JI ? void 0 : JI.kv.get(EJ);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !rI && !Ai(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(pI, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(pI), () => {
          var II;
          pI.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((II => II !== pI)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (II = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === II || II.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var II, JI, iI;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (II = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== II || (this._activeMatchingSurveyConditionsUnsubscribe = null === (JI = (iI = this._configSource).onMatchingConditionsChanged) || void 0 === JI ? void 0 : JI.call(iI, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(II, JI) {
        if (this._disposed || !II.active) return;
        const iI = ++II.revision,
          pI = pI => {
            if (!this._disposed && II.active && iI === II.revision) try {
              const iI = null != JI ? JI : {
                  isLoaded: !0
                },
                rI = JSON.stringify([pI, iI]);
              if (rI === II.lastResult) return;
              II.lastResult = rI, II.callback(pI, iI)
            } catch (II) {
              Px.error("Error in active matching surveys callback", II)
            }
          };
        try {
          JI && !JI.isLoaded ? pI([]) : this.getActiveMatchingSurveys(pI)
        } catch (II) {
          Px.error("Error in active matching surveys callback", II)
        }
      }
      _getSurveyById(II) {
        let JI = null;
        return this.getSurveys((iI => {
          var pI;
          JI = null !== (pI = iI.find((JI => JI.id === II))) && void 0 !== pI ? pI : null
        })), JI
      }
      _checkSurveyEligibility(II) {
        if (Ai(this._surveyManager)) return {
          eligible: !1,
          reason: nk
        };
        const JI = "string" == typeof II ? this._getSurveyById(II) : II;
        return JI ? this._surveyManager.checkSurveyEligibility(JI) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(II) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (Ai(this._surveyManager)) return {
          eligible: !1,
          reason: nk
        };
        const JI = "string" == typeof II ? this._getSurveyById(II) : II;
        return JI ? this._surveyManager.checkSurveyRenderability(JI) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(II) {
        if (Ai(this._surveyManager)) return Px.warn("init was not called"), {
          visible: !1,
          disabledReason: nk
        };
        const JI = this._checkSurveyRenderability(II);
        return {
          visible: JI.eligible,
          disabledReason: JI.reason
        }
      }
      canRenderSurveyAsync(II, JI) {
        return Ai(this._surveyManager) ? (Px.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: nk
        })) : new Promise((iI => {
          this.getSurveys((JI => {
            var pI;
            const rI = null !== (pI = JI.find((JI => JI.id === II))) && void 0 !== pI ? pI : null;
            if (rI) {
              const II = this._checkSurveyRenderability(rI);
              iI({
                visible: II.eligible,
                disabledReason: II.reason
              })
            } else iI({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), JI)
        }))
      }
      renderSurvey(II, JI, iI) {
        var pI;
        if (!this._configSource.isCapturing()) return;
        if (Ai(this._surveyManager)) return void Px.warn("init was not called");
        const rI = "string" == typeof II ? this._getSurveyById(II) : II;
        if (!(null == rI ? void 0 : rI.id)) return void Px.warn("Survey not found");
        if (!Lx.includes(rI.type)) return void Px.warn(`Surveys of type ${rI.type} cannot be rendered in the app`);
        const mI = null == BJ ? void 0 : BJ.querySelector(JI);
        if (mI) {
          if (null === (pI = rI.appearance) || void 0 === pI ? void 0 : pI.surveyPopupDelaySeconds) {
            Px.info(`Rendering survey ${rI.id} with delay of ${rI.appearance.surveyPopupDelaySeconds} seconds`);
            const II = setTimeout((() => {
              var JI, pI;
              this._renderTimeouts.delete(II), !this._disposed && this._configSource.isCapturing() && (Px.info(`Rendering survey ${rI.id} with delay of ${null===(JI=rI.appearance)||void 0===JI?void 0:JI.surveyPopupDelaySeconds} seconds`), null === (pI = this._surveyManager) || void 0 === pI || pI.renderSurvey(rI, mI, iI), Px.info(`Survey ${rI.id} rendered`))
            }), 1e3 * rI.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(II)
          }
          this._surveyManager.renderSurvey(rI, mI, iI)
        } else Px.warn("Survey element not found")
      }
      displaySurvey(II, JI) {
        var iI;
        if (!this._configSource.isCapturing()) return;
        if (Ai(this._surveyManager)) return void Px.warn("init was not called");
        const pI = this._getSurveyById(II);
        if (!pI) return void Px.warn("Survey not found");
        let rI = pI;
        if ((null === (iI = pI.appearance) || void 0 === iI ? void 0 : iI.surveyPopupDelaySeconds) && JI.ignoreDelay && (rI = Zr(Zr({}, pI), {}, {
            appearance: Zr(Zr({}, pI.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), JI.displayType !== WM && JI.initialResponses && Px.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === JI.ignoreConditions) {
          const II = this._checkSurveyEligibility(pI);
          if (!II.eligible) return void Px.warn("Survey is not eligible to be displayed: ", II.reason)
        }
        JI.displayType !== GM ? this._surveyManager.handlePopoverSurvey(rI, JI) : this.renderSurvey(rI, JI.selector, JI.properties)
      }
      cancelPendingSurvey(II) {
        Ai(this._surveyManager) ? Px.warn("init was not called") : this._surveyManager.cancelSurvey(II)
      }
      handlePageUnload() {
        var II, JI;
        null === (II = this._surveyManager) || void 0 === II || null === (JI = II.handlePageUnload) || void 0 === JI || JI.call(II)
      }
    };

    function Nk(II, JI, iI) {
      if (Ai(II)) return !1;
      switch (iI) {
        case "exact":
          return II === JI;
        case "contains": {
          const iI = JI.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(iI, "i").test(II)
        }
        case "regex":
          try {
            return new RegExp(JI).test(II)
          } catch (II) {
            return !1
          }
        default:
          return !1
      }
    }
    var Ak = class {
        constructor(II) {
          this._instance = II, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new lu, this._checkStep = (II, JI) => this._checkStepEvent(II, JI) && this._checkStepUrl(II, JI) && this._checkStepElement(II, JI) && this._checkStepProperties(II, JI), this._checkStepEvent = (II, JI) => !(null == JI ? void 0 : JI.event) || (null == II ? void 0 : II.event) === (null == JI ? void 0 : JI.event)
        }
        init() {
          var II, JI;
          ni(null === (II = this._instance) || void 0 === II ? void 0 : II._addCaptureHook) || (this._captureHookUnsubscribe = null === (JI = this._instance) || void 0 === JI ? void 0 : JI._addCaptureHook(((II, JI) => {
            this.on(II, JI)
          })))
        }
        dispose() {
          var II, JI;
          null === (II = this._captureHookUnsubscribe) || void 0 === II || II.call(this), this._captureHookUnsubscribe = void 0, null === (JI = this._instance) || void 0 === JI || null === (JI = JI.autocapture) || void 0 === JI || JI.setElementSelectors(new Set, this), this._debugEventEmitter = new lu
        }
        register(II) {
          var JI, iI;
          if (!ni(null === (JI = this._instance) || void 0 === JI ? void 0 : JI._addCaptureHook) && (II.forEach((II => {
              var JI;
              this._actionRegistry.add(II), null === (JI = II.steps) || void 0 === JI || JI.forEach((II => {
                this._actionEvents.add((null == II ? void 0 : II.event) || "")
              }))
            })), null === (iI = this._instance) || void 0 === iI ? void 0 : iI.autocapture)) {
            const II = new Set;
            this._actionRegistry.forEach((JI => {
              var iI;
              null === (iI = JI.steps) || void 0 === iI || iI.forEach((JI => {
                (null == JI ? void 0 : JI.selector) && II.add(JI.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(II, this)
          }
        }
        replace(II) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(II)
        }
        on(II, JI) {
          null != JI && 0 != II.length && (this._actionEvents.has(II) || this._actionEvents.has(JI.event)) && this._actionRegistry.forEach((II => {
            this._checkAction(JI, II) && this._debugEventEmitter.emit("actionCaptured", II.name)
          }))
        }
        _addActionHook(II) {
          this.onAction("actionCaptured", (JI => II(JI)))
        }
        _checkAction(II, JI) {
          if (null == (null == JI ? void 0 : JI.steps)) return !1;
          for (const iI of JI.steps)
            if (this._checkStep(II, iI)) return !0;
          return !1
        }
        onAction(II, JI) {
          return this._debugEventEmitter.on(II, JI)
        }
        _checkStepUrl(II, JI) {
          if (null == JI ? void 0 : JI.url) {
            var iI;
            const pI = null == II || null === (iI = II.properties) || void 0 === iI ? void 0 : iI.$current_url;
            if (!pI || "string" != typeof pI) return !1;
            if (!Nk(pI, JI.url, JI.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(II, JI) {
          return !!this._checkStepHref(II, JI) && !!this._checkStepText(II, JI) && !!this._checkStepSelector(II, JI)
        }
        _checkStepHref(II, JI) {
          var iI;
          if (!(null == JI ? void 0 : JI.href)) return !0;
          const pI = this._getElementsList(II);
          if (pI.length > 0) return pI.some((II => Nk(II.href, JI.href, JI.href_matching || "exact")));
          const rI = (null == II || null === (iI = II.properties) || void 0 === iI ? void 0 : iI.$elements_chain) || "";
          return !!rI && Nk(function(II) {
            const JI = II.match(/(?::|")href="(.*?)"/);
            return JI ? JI[1] : ""
          }(rI), JI.href, JI.href_matching || "exact")
        }
        _checkStepText(II, JI) {
          var iI;
          if (!(null == JI ? void 0 : JI.text)) return !0;
          const pI = this._getElementsList(II);
          if (pI.length > 0) return pI.some((II => Nk(II.text, JI.text, JI.text_matching || "exact") || Nk(II.$el_text, JI.text, JI.text_matching || "exact")));
          const rI = (null == II || null === (iI = II.properties) || void 0 === iI ? void 0 : iI.$elements_chain) || "";
          return !!rI && (mI = function(II) {
            const JI = [],
              iI = /(?::|")text="(.*?)"/g;
            let pI;
            for (; !Ai(pI = iI.exec(II));) JI.includes(pI[1]) || JI.push(pI[1]);
            return JI
          }(rI), EI = JI.text, gI = JI.text_matching || "exact", mI.some((II => Nk(II, EI, gI))));
          var mI, EI, gI
        }
        _checkStepSelector(II, JI) {
          var iI, pI;
          if (!(null == JI ? void 0 : JI.selector)) return !0;
          const rI = null == II || null === (iI = II.properties) || void 0 === iI ? void 0 : iI.$element_selectors;
          if (null == rI ? void 0 : rI.includes(JI.selector)) return !0;
          const mI = (null == II || null === (pI = II.properties) || void 0 === pI ? void 0 : pI.$elements_chain) || "";
          if (JI.selector_regex && mI) try {
            return new RegExp(JI.selector_regex).test(mI)
          } catch (II) {
            return !1
          }
          return !1
        }
        _getElementsList(II) {
          var JI;
          return null == (null == II || null === (JI = II.properties) || void 0 === JI ? void 0 : JI.$elements) ? [] : null == II ? void 0 : II.properties.$elements
        }
        _checkStepProperties(II, JI) {
          return !(null == JI ? void 0 : JI.properties) || 0 === JI.properties.length || gx(JI.properties.reduce(((II, JI) => {
            const iI = Zi(JI.value) ? JI.value.map(String) : null != JI.value ? [String(JI.value)] : [];
            return II[JI.key] = {
              values: iI,
              operator: JI.operator || "exact"
            }, II
          }), {}), null == II ? void 0 : II.properties)
        }
      },
      Vk = class {
        constructor(II, JI) {
          var iI, pI;
          this._pendingActivatedItems = [], this._instance = II, this._onActivationChanged = JI, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (iI = this._instance) || void 0 === iI || null === (pI = iI.onSessionId) || void 0 === pI ? void 0 : pI.call(iI, (II => this._onSessionIdChanged(II)))
        }
        _shouldPersistArmedActivation(II) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(II) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(II, JI) {
          return !!II && gx(II.propertyFilters, null == JI ? void 0 : JI.properties)
        }
        _buildEventToItemMap(II, JI) {
          const iI = new Map;
          return II.forEach((II => {
            var pI;
            null === (pI = II.conditions) || void 0 === pI || null === (pI = pI[JI]) || void 0 === pI || null === (pI = pI.values) || void 0 === pI || pI.forEach((JI => {
              if (null == JI ? void 0 : JI.name) {
                const pI = iI.get(JI.name) || [];
                pI.push(II.id), iI.set(JI.name, pI)
              }
            }))
          })), iI
        }
        _getMatchingItems(II, JI, iI) {
          const pI = (iI === ZM ? this._eventToItems : this._cancelEventToItems).get(II);
          let rI = [];
          return this._getItems((II => {
            rI = II.filter((II => null == pI ? void 0 : pI.includes(II.id)))
          })), rI.filter((pI => {
            var rI;
            const mI = null === (rI = pI.conditions) || void 0 === rI || null === (rI = rI[iI]) || void 0 === rI || null === (rI = rI.values) || void 0 === rI ? void 0 : rI.find((JI => JI.name === II));
            return this._doesEventMatchFilter(mI, JI)
          }))
        }
        register(II) {
          this._register(II, !1)
        }
        replace(II) {
          this._register(II, !0)
        }
        _register(II, JI) {
          var iI;
          ni(null === (iI = this._instance) || void 0 === iI ? void 0 : iI._addCaptureHook) || (this._setupEventBasedItems(II, JI), this._setupActionBasedItems(II, JI))
        }
        _setupActionBasedItems(II, JI) {
          const iI = II.filter((II => {
            var JI;
            return null === (JI = II.conditions) || void 0 === JI || null === (JI = JI.actions) || void 0 === JI || null === (JI = JI.values) || void 0 === JI ? void 0 : JI.length
          }));
          var pI;
          if (JI && this._actionToItems.clear(), 0 === iI.length) return void(JI && (null === (pI = this._actionMatcher) || void 0 === pI || pI.replace([])));
          this._actionMatcher || (this._actionMatcher = new Ak(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((II => this.onAction(II))));
          const rI = [];
          iI.forEach((II => {
            var JI;
            null === (JI = II.conditions) || void 0 === JI || null === (JI = JI.actions) || void 0 === JI || JI.values.forEach((JI => {
              if (rI.push(JI), JI.name) {
                var iI;
                const pI = null !== (iI = this._actionToItems.get(JI.name)) && void 0 !== iI ? iI : [];
                pI.includes(II.id) || pI.push(II.id), this._actionToItems.set(JI.name, pI)
              }
            }))
          })), JI ? this._actionMatcher.replace(rI) : this._actionMatcher.register(rI)
        }
        _mergeItemMaps(II, JI) {
          JI.forEach(((JI, iI) => {
            var pI;
            const rI = null !== (pI = II.get(iI)) && void 0 !== pI ? pI : [];
            JI.forEach((II => {
              rI.includes(II) || rI.push(II)
            })), II.set(iI, rI)
          }))
        }
        _setupEventBasedItems(II, JI) {
          var iI, pI;
          const rI = II.filter((II => {
              var JI, iI;
              return (null === (JI = II.conditions) || void 0 === JI ? void 0 : JI.events) && (null === (iI = II.conditions) || void 0 === iI || null === (iI = iI.events) || void 0 === iI || null === (iI = iI.values) || void 0 === iI ? void 0 : iI.length) > 0
            })),
            mI = II.filter((II => {
              var JI, iI;
              return (null === (JI = II.conditions) || void 0 === JI ? void 0 : JI.cancelEvents) && (null === (iI = II.conditions) || void 0 === iI || null === (iI = iI.cancelEvents) || void 0 === iI || null === (iI = iI.values) || void 0 === iI ? void 0 : iI.length) > 0
            })),
            EI = this._buildEventToItemMap(II, ZM),
            gI = this._buildEventToItemMap(II, KM);
          JI ? (this._eventToItems = EI, this._cancelEventToItems = gI) : (this._mergeItemMaps(this._eventToItems, EI), this._mergeItemMaps(this._cancelEventToItems, gI)), (0 !== rI.length || 0 !== mI.length || II.some((II => {
            var JI;
            return null === (JI = II.conditions) || void 0 === JI || null === (JI = JI.actions) || void 0 === JI || null === (JI = JI.values) || void 0 === JI ? void 0 : JI.length
          }))) && (null !== (iI = this._captureHookUnsubscribe) && void 0 !== iI || (this._captureHookUnsubscribe = null === (pI = this._instance) || void 0 === pI ? void 0 : pI._addCaptureHook(((II, JI) => {
            this.onEvent(II, JI)
          }))))
        }
        onEvent(II, JI) {
          var iI, pI;
          const rI = this._getLogger(),
            mI = (null == JI || null === (iI = JI.properties) || void 0 === iI ? void 0 : iI.$survey_id) || (null == JI || null === (pI = JI.properties) || void 0 === pI ? void 0 : pI.$product_tour_id);
          if (mI && this.getActivatedIds().includes(mI)) {
            const iI = this._activationOutcome(II, mI, JI);
            if ("consume" === iI) return rI.info("event consumed activated item, removing it", {
              event: II,
              itemId: mI
            }), void this._deactivateItems([mI]);
            if ("persist" === iI) return rI.info("shown item promoted to persisted activation", {
              event: II,
              itemId: mI
            }), this._persistActivation(mI), void this._clearActivationTimestamps([mI])
          }
          if (this._cancelEventToItems.has(II)) {
            const iI = this._getMatchingItems(II, JI, KM);
            iI.length > 0 && (rI.info("cancel event matched, cancelling items", {
              event: II,
              itemsToCancel: iI.map((II => II.id))
            }), this._deactivateItems(iI.map((II => II.id))), iI.forEach((II => this._cancelPendingItem(II.id))))
          }
          if (!this._eventToItems.has(II)) return;
          rI.info("event name matched", {
            event: II,
            eventPayload: JI,
            items: this._eventToItems.get(II)
          });
          const EI = this._getMatchingItems(II, JI, ZM);
          this._activateItems(EI.map((II => II.id)))
        }
        onAction(II) {
          this._actionToItems.has(II) && this._activateItems(this._actionToItems.get(II) || [])
        }
        _activateItems(II) {
          var JI, iI;
          if (0 === II.length) return;
          const pI = !!(null === (JI = this._instance) || void 0 === JI || null === (iI = JI.get_session_id) || void 0 === iI ? void 0 : iI.call(JI)),
            rI = [];
          for (const mI of II) pI && this._shouldPersistArmedActivation(mI) ? this._persistActivation(mI) && this._recordActivationTimestamp(mI) : rI.push(mI);
          rI.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...rI])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(II) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((JI => JI !== II));
          const JI = this._getPersistedActivatedIds();
          return !JI.includes(II) && (this._setActivatedItems([...JI, II]), this._stampActivationSession(), !0)
        }
        _deactivateItems(II) {
          const JI = new Set(II);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((II => !JI.has(II)));
          const iI = this._getRawPersistedActivatedIds(),
            pI = iI.filter((II => !JI.has(II)));
          pI.length !== iI.length && (this._setActivatedItems(pI), 0 === pI.length && this._clearActivationSession()), this._clearActivationTimestamps(II), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var II;
            null === (II = this._onActivationChanged) || void 0 === II || II.call(this)
          } catch (II) {
            this._getLogger().error("Error while handling activated items change", II)
          }
        }
        _getRawActivationTimestamps() {
          var II;
          const JI = this._getActivationTimestampsKey();
          if (!JI) return {};
          const iI = null === (II = this._instance) || void 0 === II || null === (II = II.persistence) || void 0 === II ? void 0 : II.props[JI];
          return iI && "object" == typeof iI ? iI : {}
        }
        _recordActivationTimestamp(II) {
          if (!this._getActivationTimestampsKey()) return;
          const JI = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(Zr(Zr({}, JI), {}, {
            [II]: Date.now()
          }))
        }
        _clearActivationTimestamps(II) {
          if (!this._getActivationTimestampsKey()) return;
          const JI = this._getRawActivationTimestamps(),
            iI = {};
          let pI = !1;
          for (const [rI, mI] of Object.entries(JI)) II.includes(rI) ? pI = !0 : iI[rI] = mI;
          pI && (ci(iI) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(iI))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(II) {
          if (!this._getPersistedActivatedIds().includes(II)) return;
          const JI = this._getRawActivationTimestamps()[II];
          return Vi(JI) ? JI : void 0
        }
        _getRawPersistedActivatedIds() {
          var II;
          const JI = this._getActivatedKey();
          return (null === (II = this._instance) || void 0 === II || null === (II = II.persistence) || void 0 === II ? void 0 : II.props[JI]) || []
        }
        _getPersistedActivatedIds() {
          var II, JI, iI;
          const pI = this._getRawPersistedActivatedIds();
          if (0 === pI.length) return [];
          const rI = null === (II = this._instance) || void 0 === II || null === (II = II.persistence) || void 0 === II ? void 0 : II.props[this._getActivatedSessionKey()],
            mI = null === (JI = this._instance) || void 0 === JI || null === (iI = JI.get_session_id) || void 0 === iI ? void 0 : iI.call(JI);
          return mI && rI === mI ? pI : []
        }
        _stampActivationSession() {
          var II, JI;
          const iI = null === (II = this._instance) || void 0 === II || null === (JI = II.get_session_id) || void 0 === JI ? void 0 : JI.call(II);
          iI && this._setActivatedSession(iI)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(II) {
          var JI;
          const iI = null === (JI = this._instance) || void 0 === JI || null === (JI = JI.persistence) || void 0 === JI ? void 0 : JI.props[this._getActivatedSessionKey()];
          if (iI && iI !== II) {
            const II = this._getRawPersistedActivatedIds(),
              JI = this._getRawActivationTimestamps();
            II.length > 0 && (this._setActivatedItems([]), II.filter((II => Vi(JI[II]))).forEach((II => this._cancelPendingItem(II)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), II.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((II => !this._isItemPermanentlyIneligible(II)))
        }
        dispose() {
          var II, JI, iI;
          null === (II = this._sessionIdUnsubscribe) || void 0 === II || II.call(this), this._sessionIdUnsubscribe = void 0, null === (JI = this._captureHookUnsubscribe) || void 0 === JI || JI.call(this), this._captureHookUnsubscribe = void 0, null === (iI = this._actionMatcher) || void 0 === iI || iI.dispose(), this._actionMatcher = void 0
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
      bk = class extends Vk {
        constructor(II, JI) {
          super(II, JI)
        }
        _getActivatedKey() {
          return wJ
        }
        _getActivatedSessionKey() {
          return MJ
        }
        _getActivationTimestampsKey() {
          return uJ
        }
        _writeActivationTimestamps(II) {
          var JI;
          null === (JI = this._instance) || void 0 === JI || null === (JI = JI.persistence) || void 0 === JI || JI.register({
            $surveys_activated_timestamps: II
          })
        }
        _clearActivationTimestampsStore() {
          var II;
          null === (II = this._instance) || void 0 === II || null === (II = II.persistence) || void 0 === II || II.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(II) {
          var JI;
          let iI;
          this._getItems((JI => {
            iI = JI.find((JI => JI.id === II))
          }));
          const pI = null == iI || null === (JI = iI.appearance) || void 0 === JI ? void 0 : JI.surveyPopupDelaySeconds;
          return Vi(pI) && pI > 0
        }
        _getShownEventName() {
          return CM
        }
        _getItems(II) {
          var JI;
          null === (JI = this._instance) || void 0 === JI || JI.getSurveys(II)
        }
        _cancelPendingItem(II) {
          var JI;
          null === (JI = this._instance) || void 0 === JI || JI.cancelPendingSurvey(II)
        }
        _getLogger() {
          return Px
        }
        _setActivatedItems(II) {
          var JI;
          null === (JI = this._instance) || void 0 === JI || null === (JI = JI.persistence) || void 0 === JI || JI.register({
            $surveys_activated: II
          })
        }
        _setActivatedSession(II) {
          var JI;
          null === (JI = this._instance) || void 0 === JI || null === (JI = JI.persistence) || void 0 === JI || JI.register({
            $surveys_activated_session: II
          })
        }
        _clearActivatedSession() {
          var II;
          null === (II = this._instance) || void 0 === II || null === (II = II.persistence) || void 0 === II || II.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(II, JI, iI) {
          var pI;
          if (II === NM && !1 === (null == iI || null === (pI = iI.properties) || void 0 === pI ? void 0 : pI.$survey_completed)) return "ignore";
          let rI;
          return this._getItems((II => {
            rI = II.find((II => II.id === JI))
          })), !rI || function(II) {
            var JI;
            return px(II) && !!(null === (JI = II.conditions) || void 0 === JI || null === (JI = JI.events) || void 0 === JI ? void 0 : JI.repeatedActivation) || "always" === II.schedule
          }(rI) ? II === CM ? "consume" : "ignore" : II === CM ? "persist" : II === FM || II === NM ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      Wk = class {
        constructor(II) {
          this._instance = II
        }
        initialize() {}
        get(II) {
          if ("string" == typeof II) return this._instance.get_property(II);
          const JI = {};
          for (const iI of II) {
            const II = this._instance.get_property(iI);
            ni(II) || (JI[iI] = II)
          }
          return JI
        }
        set(II, JI) {
          this._instance.register("string" == typeof II ? {
            [II]: JI
          } : II)
        }
        remove(II) {
          "string" != typeof II ? II.forEach((II => this._instance.unregister(II))) : this._instance.unregister(II)
        }
      },
      Gk = class {
        constructor(II) {
          this._instance = II
        }
        get() {
          const II = this._instance.config;
          return {
            disableSurveys: II.disable_surveys,
            cookielessMode: !!II.cookieless_mode,
            advancedEnableSurveys: II.advanced_enable_surveys,
            requestTimeoutMs: II.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const II = null == wi ? void 0 : wi.__PosthogExtensions__;
          if (!II) return;
          const {
            generateSurveys: JI,
            loadExternalDependency: iI
          } = II;
          return {
            generateSurveys: JI ? II => JI(this._instance, II) : void 0,
            loadExternalDependency: iI ? II => iI(this._instance, "surveys", II) : void 0
          }
        }
        createEventReceiver(II) {
          return new bk(this._instance, II)
        }
        onMatchingConditionsChanged(II) {
          const JI = this._instance._addCaptureHook((JI => {
              "$pageview" !== JI && JI !== CM && JI !== FM && JI !== NM || II()
            })),
            iI = () => II();
          zE(lJ, "PHSurveyShown", iI);
          let pI = !1;
          const rI = this._instance.onFeatureFlags((() => {
            pI && II()
          }));
          return pI = !0, () => {
            pI = !1, JI(), rI(), null == lJ || lJ.removeEventListener("PHSurveyShown", iI)
          }
        }
      };
    const jk = (null == lJ ? void 0 : lJ.location) ? Yw(lJ.location.hash, "__posthog") || Yw(location.hash, "state") : null,
      fk = "_postHogToolbarParams",
      sk = TE("[Toolbar]"),
      tk = TE("[FeatureFlags]"),
      Sk = TE("[FeatureFlags]", {
        debugEnabled: !0
      }),
      Tk = "\" failed. Feature flags didn't load in time.",
      dk = [502, 504],
      ak = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      Ok = "connection_error",
      Yk = II => {
        const JI = {};
        for (let iI = 0; II.length > iI; iI++) JI[II[iI]] = !0;
        return JI
      },
      Rk = II => {
        const JI = {};
        for (const [iI, pI] of YE(II || {})) pI && (JI[iI] = pI);
        return JI
      };
    var Qk = class {
      constructor(II) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = tk, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const II = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, II && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var II, JI;
          const iI = this._refreshIntervalMs,
            pI = null !== (II = this._dueRefreshIntervalMs) && void 0 !== II ? II : iI;
          ni(iI) || ni(pI) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (JI = this._lastRefreshAt) && void 0 !== JI ? JI : 0) < pI || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? iI : Math.min(2 * pI, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var II;
          "visible" === (null === (II = this._document) || void 0 === II ? void 0 : II.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = II
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(II) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (II) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = II, this._logger = II.logger.createLogger("[FeatureFlags]"), ck(II.kv.initialize(), (() => {
          this._initializingClient === II && (this._initializingClient = void 0, this._client = II, this._finishSetup(II))
        }))
      }
      _finishSetup(II) {
        var JI;
        if (this._client === II) return this._window && zE(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = II.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (JI = this._crossTabPersistence) || void 0 === JI ? void 0 : JI.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var II;
        const JI = this._config.refreshIntervalMs,
          iI = !this._config.remoteRequestsDisabled && this._document && !ni(JI) && JI > 0 ? JI : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = iI), iI !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), ni(iI) || (this._refreshIntervalMs = iI, this._dueRefreshIntervalMs = iI, this._scheduleNextRefresh(), (null === (II = this._document) || void 0 === II ? void 0 : II.addEventListener) && (zE(this._document, ZI, this._onVisibilityChange), dE(ak, (II => {
          zE(this._document, II, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        ni(this._refreshIntervalMs) || (ni(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var II, JI;
        ni(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (II = this._document) || void 0 === II || null === (JI = II.removeEventListener) || void 0 === JI || JI.call(II, "visibilitychange", this._onVisibilityChange), dE(ak, (II => {
          var JI, iI;
          null === (JI = this._document) || void 0 === JI || null === (iI = JI.removeEventListener) || void 0 === iI || iI.call(JI, II, this._onUserInteraction, {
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
        var II, JI, iI;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "lJ"), this._settleReloads(this._activeReloads, "lJ"), this._client && (this._clearDebouncer(), null === (II = this._dynamicProperties) || void 0 === II || II.dispose(), this._dynamicProperties = void 0, null === (JI = this._crossTabPersistenceUnsubscribe) || void 0 === JI || JI.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (iI = this._window) || void 0 === iI || iI.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(II) {
        var JI;
        return this._bootstrapState && II in this._bootstrapState ? this._bootstrapState[II] : null === (JI = this._client) || void 0 === JI ? void 0 : JI.kv.get(II)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var II;
        return !ni(null === (II = this._client) || void 0 === II ? void 0 : II.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(II) {
        this._persist((() => {
          var JI;
          return null === (JI = this._client) || void 0 === JI ? void 0 : JI.kv.set(II)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(II, JI, iI) {
        if (!this._crossTabPersistence || !II.$enabled_feature_flags) return;
        const pI = this._prop("$enabled_feature_flags") || {},
          rI = II.$enabled_feature_flags || {},
          mI = JI.flags || JI.featureFlags,
          EI = JI.flags ? Object.entries(JI.flags).filter((II => {
            let [, JI] = II;
            return !(null == JI ? void 0 : JI.failed)
          })).map((II => {
            let [JI] = II;
            return JI
          })) : [],
          MI = !!JI.errorsWhileComputingFlags && !!JI.flags,
          PI = MI ? EI : iI && !Zi(mI) ? Object.keys(mI || {}) : Array.from(new Set([...Object.keys(pI), ...Object.keys(rI)])),
          DI = this._prop("$feature_flag_payloads") || {},
          LI = II.$feature_flag_payloads || {},
          XI = MI || iI ? PI : Array.from(new Set([...Object.keys(DI), ...Object.keys(LI)])),
          qI = !MI && !iI,
          hI = !!qI || PI,
          ZI = !!qI || XI,
          KI = {
            [gI]: hI,
            [eI]: hI,
            [HI]: ZI
          };
        II.$feature_flag_details && (KI[wI] = hI);
        for (const gI of [xI, uI, kI]) ni(II[gI]) || (KI[gI] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(KI)
      }
      _remove(II) {
        this._persist((() => {
          var JI;
          return null === (JI = this._client) || void 0 === JI ? void 0 : JI.kv.remove(II)
        }))
      }
      _persist(II) {
        try {
          II()
        } catch (II) {
          this._logger.error("Failed to update feature flag persistence", II)
        }
      }
      _rebuildEventProperties() {
        const II = {};
        for (const pI of [gI, HI, xI, qI]) {
          const JI = this._prop(pI);
          ni(JI) || (II[pI] = JI)
        }
        this._baseEventProperties = II;
        const JI = Zr({}, II),
          iI = this._prop(eI);
        if (iI)
          for (const [pI, rI] of Object.entries(iI)) JI[`$feature/${pI}`] = rI;
        this._eventPropertiesWithFlagValues = JI
      }
      _isCacheStale() {
        const II = this._config.cacheTtlMs;
        if (!II || 0 >= II) return !1;
        const JI = this._prop(uI);
        return "number" != typeof JI || Date.now() - JI > II
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const II = this._config.evaluationContexts;
        return (null == II ? void 0 : II.length) ? II.filter((II => {
          const JI = II && "string" == typeof II && II.trim().length > 0;
          return JI || this._logger.error("Invalid evaluation context found:", II, "Expected non-empty string"), JI
        })) : []
      }
      _getValidFlagKeys() {
        const II = this._config.flagKeys;
        if (!ni(II)) return II.filter((II => {
          const JI = II && "string" == typeof II && II.trim().length > 0;
          return JI || this._logger.error("Invalid flag key found:", II, "Expected non-empty string"), JI
        }))
      }
      initialize() {
        var II, JI;
        const iI = this._config,
          pI = null !== (II = null === (JI = iI.bootstrap) || void 0 === JI ? void 0 : JI.featureFlags) && void 0 !== II ? II : {};
        if (Object.keys(pI).length) {
          var rI, mI;
          const II = null !== (rI = null === (mI = iI.bootstrap) || void 0 === mI ? void 0 : mI.featureFlagPayloads) && void 0 !== rI ? rI : {},
            JI = Object.keys(pI).filter((II => !ni(pI[II]))).reduce(((II, JI) => (II[JI] = pI[JI], II)), {}),
            EI = Object.keys(II).filter((II => JI[II])).reduce(((JI, iI) => (JI[iI] = II[iI], JI)), {});
          return this._receivedFeatureFlags({
            featureFlags: JI,
            featureFlagPayloads: EI
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(II, JI, iI) {
        var pI, rI;
        const mI = (null == iI ? void 0 : iI.merge) && null !== (pI = this._prop("$enabled_feature_flags")) && void 0 !== pI ? pI : {},
          EI = (null == iI ? void 0 : iI.merge) && null !== (rI = this._prop("$feature_flag_payloads")) && void 0 !== rI ? rI : {},
          gI = Zr(Zr({}, mI), II),
          wI = Zr(Zr({}, EI), JI),
          MI = {};
        for (const [uI, xI] of Object.entries(gI)) MI[uI] = {
          key: uI,
          enabled: Lm(xI),
          variant: Xm(xI),
          reason: void 0,
          metadata: ni(null == wI ? void 0 : wI[uI]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: wI[uI]
          }
        };
        this._receivedFeatureFlags({
          flags: MI
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const II = this._prop(wI),
          JI = this._prop(qI),
          iI = this._prop(hI);
        if (!iI && !JI) return II || {};
        const pI = OE({}, II || {}),
          rI = [...new Set([...Object.keys(iI || {}), ...Object.keys(JI || {})])];
        for (const gI of rI) {
          var mI, EI;
          const II = pI[gI],
            rI = null == JI ? void 0 : JI[gI],
            wI = ni(rI) ? null !== (mI = null == II ? void 0 : II.enabled) && void 0 !== mI && mI : !!rI,
            MI = ni(rI) ? null == II ? void 0 : II.variant : "string" == typeof rI ? rI : void 0,
            uI = null == iI ? void 0 : iI[gI],
            xI = Zr(Zr({}, II), {}, {
              enabled: wI,
              variant: wI ? null != MI ? MI : null == II ? void 0 : II.variant : void 0
            });
          wI !== (null == II ? void 0 : II.enabled) && (xI.original_enabled = null == II ? void 0 : II.enabled), MI !== (null == II ? void 0 : II.variant) && (xI.original_variant = null == II ? void 0 : II.variant), uI && (xI.metadata = Zr(Zr({}, null == II ? void 0 : II.metadata), {}, {
            payload: uI,
            original_payload: null == II || null === (EI = II.metadata) || void 0 === EI ? void 0 : EI.payload
          })), pI[gI] = xI
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: II,
          overriddenPayloads: iI,
          finalDetails: pI
        }), this._override_warning = !0), pI
      }
      getAllFeatureFlags() {
        const II = this.getFlagVariants(),
          JI = this.getFlagPayloads();
        return Object.keys(II).map((iI => {
          const pI = II[iI];
          return {
            key: iI,
            enabled: Lm(pI),
            variant: Xm(pI),
            payload: Dm(JI[iI])
          }
        }))
      }
      getFlagVariants() {
        const II = this._prop(eI),
          JI = this._prop(qI);
        if (!JI) return II || {};
        const iI = OE({}, II || {}),
          pI = Object.keys(JI);
        for (let rI = 0; pI.length > rI; rI++) iI[pI[rI]] = JI[pI[rI]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: II,
          overriddenFlags: JI,
          finalFlags: iI
        }), this._override_warning = !0), iI
      }
      getFlagPayloads() {
        const II = this._prop(HI),
          JI = this._prop(hI);
        if (!JI) return II || {};
        const iI = OE({}, II || {}),
          pI = Object.keys(JI);
        for (let rI = 0; pI.length > rI; rI++) iI[pI[rI]] = JI[pI[rI]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: II,
          overriddenPayloads: JI,
          finalPayloads: iI
        }), this._override_warning = !0), iI
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((II => {
          try {
            II()
          } catch (II) {
            this._logger.error("Error while running feature flags reloading callback", II)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((II => {
          this._pendingReloads.add(II), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(II, JI) {
        II.forEach((II => II({
          status: JI
        }))), II.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(II) {
        return this._reloadingHandlers.push(II), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((JI => JI !== II))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(II) {
        this.$anon_distinct_id = II
      }
      setReloadingPaused(II) {
        this._reloadingDisabled = II
      }
      resetFlagCallReported() {
        this._remove(LI)
      }
      _callFlagsEndpoint(II) {
        var JI;
        this._clearDebouncer();
        const iI = this._client;
        if (!iI || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const pI = {
          token: iI.projectToken,
          distinct_id: iI.distinctId,
          groups: iI.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: Zr(Zr(Zr({}, iI.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: iI.library.name,
            $lib_version: iI.library.version
          }),
          group_properties: this._prop(PI),
          timezone: fw()
        };
        ni(iI.deviceId) || (pI.$device_id = iI.deviceId), ((null == II ? void 0 : II.disableFlags) || this._config.featureFlagsDisabled) && (pI.disable_flags = !0);
        const rI = this._getValidEvaluationEnvironments();
        rI.length && (pI.evaluation_contexts = rI);
        const mI = this._getValidFlagKeys();
        ni(mI) || (pI.flag_keys = mI);
        const EI = this._config.onlyEvaluateSurveyFeatureFlags,
          gI = "/flags/?v=2" + (EI ? "&only_evaluate_survey_feature_flags=true" : ""),
          wI = this._requestGeneration,
          uI = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = uI, this._requestInFlight = !0;
        const xI = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          kI = II => {
            var JI, iI;
            const rI = null !== (JI = II.json) && void 0 !== JI ? JI : {},
              mI = 200 !== II.statusCode;
            if (this._requestInFlight = !1, wI !== this._requestGeneration) return void xI();
            if (this._trackStatusZeroReachability(II.statusCode), mI || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), pI.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(uI, "skipped");
            this._flagsLoadedFromRemote = !mI;
            const gI = [];
            II.error ? gI.push(II.error instanceof Error && "AbortError" === II.error.name ? "timeout" : II.error instanceof Error ? Ok : "unknown_error") : 200 !== II.statusCode && gI.push(`api_error_${II.statusCode}`), rI.errorsWhileComputingFlags && gI.push("errors_while_computing_flags");
            const kI = !!(null === (iI = rI.quotaLimited) || void 0 === iI ? void 0 : iI.includes("feature_flags"));
            kI && gI.push("quota_limited"), this._set({
              [MI]: gI
            }), kI ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : pI.disable_flags || this._receivedFeatureFlags(rI, mI, {
              partialResponse: EI
            }), this._settleReloads(uI, pI.disable_flags ? "skipped" : gI.length || !rI.flags && !rI.featureFlags ? "error" : "loaded"), xI()
          },
          eI = II => {
            this._requestInFlight = !1, wI === this._requestGeneration ? (this._set({
              [MI]: [Ok]
            }), this._logger.error("Feature flag request failed", II), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(uI, "error"), xI()) : xI()
          };
        let DI = null !== (JI = this._config.requestMaxRetries) && void 0 !== JI ? JI : 1;
        const LI = () => DI > 0 && wI === this._requestGeneration,
          XI = () => {
            if (wI !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(uI, "skipped"), void xI();
            try {
              iI.sendRequest(gI, {
                target: "flags",
                method: "POST",
                body: pI,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((II => {
                if ((II => dk.includes(II.statusCode) || (II => 0 === II.statusCode && II.error instanceof Error && "AbortError" === II.error.name)(II))(II) && LI()) return DI--, void setTimeout(XI, 500);
                kI(II)
              })).catch(eI)
            } catch (II) {
              eI(II)
            }
          };
        XI()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return tw(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(II) {
        this._consecutiveStatusZeroFailures = Sw(II, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var iI;
        if (JI.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + II + Tk);
        if (this._checkAndTriggerStaleRefresh()) return;
        const pI = this.getFeatureFlagResult(II, JI);
        return null !== (iI = null == pI ? void 0 : pI.variant) && void 0 !== iI ? iI : null == pI ? void 0 : pI.enabled
      }
      getFeatureFlagDetails(II) {
        return this.getFlagsWithDetails()[II]
      }
      getFeatureFlagPayload(II) {
        const JI = this.getFeatureFlagResult(II, {
          send_event: !1
        });
        return null == JI ? void 0 : JI.payload
      }
      getFeatureFlagResult(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (JI.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + II + Tk);
        if (this._checkAndTriggerStaleRefresh()) return;
        const iI = this.getFlagVariants(),
          pI = II in iI,
          rI = iI[II],
          mI = this.getFlagPayloads()[II],
          EI = String(rI),
          gI = this._prop("$feature_flag_request_id") || void 0,
          wI = this._prop("$feature_flag_evaluated_at") || void 0;
        let MI, uI = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var xI;
          const II = null === (xI = this._client) || void 0 === xI || null === (xI = xI.session) || void 0 === xI ? void 0 : xI.sessionId,
            JI = this._prop(XI);
          II && II !== JI && (uI = {}, MI = II)
        }
        if (!JI.send_event && "send_event" in JI) MI && this._set({
          [LI]: uI,
          [XI]: MI
        });
        else if (II in uI && uI[II].includes(EI)) MI && this._set({
          [LI]: uI,
          [XI]: MI
        });
        else {
          var kI, eI, PI, DI, HI, qI, hI, ZI, KI, yI, cI, nI, CI;
          Zi(uI[II]) ? uI[II].push(EI) : uI[II] = [EI], this._set(Zr({
            [LI]: uI
          }, MI ? {
            [XI]: MI
          } : {}));
          const JI = this.getFeatureFlagDetails(II),
            iI = [...null !== (kI = this._prop("$feature_flag_errors")) && void 0 !== kI ? kI : []];
          ni(rI) && iI.push("flag_missing");
          const pI = {
            $feature_flag: II,
            $feature_flag_response: rI,
            $feature_flag_payload: null != mI ? mI : null,
            $feature_flag_request_id: gI,
            $feature_flag_evaluated_at: wI,
            $feature_flag_bootstrapped_response: null !== (eI = null === (PI = this._config.bootstrap) || void 0 === PI || null === (PI = PI.featureFlags) || void 0 === PI ? void 0 : PI[II]) && void 0 !== eI ? eI : null,
            $feature_flag_bootstrapped_payload: null !== (DI = null === (HI = this._config.bootstrap) || void 0 === HI || null === (HI = HI.featureFlagPayloads) || void 0 === HI ? void 0 : HI[II]) && void 0 !== DI ? DI : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          ni(null == JI || null === (qI = JI.metadata) || void 0 === qI ? void 0 : qI.has_experiment) || (pI.$feature_flag_has_experiment = JI.metadata.has_experiment), ni(null == JI || null === (hI = JI.metadata) || void 0 === hI ? void 0 : hI.version) || (pI.$feature_flag_version = JI.metadata.version);
          const xI = null !== (ZI = null == JI || null === (KI = JI.reason) || void 0 === KI ? void 0 : KI.description) && void 0 !== ZI ? ZI : null == JI || null === (yI = JI.reason) || void 0 === yI ? void 0 : yI.code;
          xI && (pI.$feature_flag_reason = xI), (null == JI || null === (cI = JI.metadata) || void 0 === cI ? void 0 : cI.id) && (pI.$feature_flag_id = JI.metadata.id), ni(null == JI ? void 0 : JI.original_variant) && ni(null == JI ? void 0 : JI.original_enabled) || (pI.$feature_flag_original_response = ni(JI.original_variant) ? JI.original_enabled : JI.original_variant), (null == JI || null === (nI = JI.metadata) || void 0 === nI ? void 0 : nI.original_payload) && (pI.$feature_flag_original_payload = null == JI || null === (CI = JI.metadata) || void 0 === CI ? void 0 : CI.original_payload), iI.length && (pI.$feature_flag_error = iI.join(",")), this._captureFeatureFlagCalled(pI)
        }
        return pI ? {
          key: II,
          enabled: !!rI,
          variant: "string" == typeof rI ? rI : void 0,
          payload: Dm(mI)
        } : void 0
      }
      _captureFeatureFlagCalled(II) {
        try {
          var JI;
          null === (JI = this._client) || void 0 === JI || JI.capture("$feature_flag_called", II)
        } catch (II) {
          this._logger.error("Failed to capture feature flag call", II)
        }
      }
      getRemoteConfigPayload(II, JI) {
        this._getRemoteConfigPayload(II, JI)
      }
      _getRemoteConfigPayload(II, JI) {
        var iI = this;
        return Yi((function*() {
          const pI = iI._client;
          if (!pI) return;
          const rI = {
              distinct_id: pI.distinctId,
              token: pI.projectToken,
              person_properties: {
                $lib: pI.library.name,
                $lib_version: pI.library.version
              }
            },
            mI = iI._getValidEvaluationEnvironments();
          mI.length && (rI.evaluation_contexts = mI);
          const EI = iI._getValidFlagKeys();
          let gI;
          ni(EI) || (rI.flag_keys = EI);
          try {
            var wI;
            const JI = null === (wI = (yield pI.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: rI,
              compression: iI._config.compression,
              sentAt: "body",
              timeoutMs: iI._config.requestTimeoutMs
            })).json) || void 0 === wI ? void 0 : wI.featureFlagPayloads;
            gI = (null == JI ? void 0 : JI[II]) || void 0
          } catch (II) {
            return void iI._logger.error("Remote config feature flag request failed", II)
          }
          try {
            JI(gI)
          } catch (II) {
            iI._logger.error("Remote config feature flag callback failed", II)
          }
        }))()
      }
      isFeatureEnabled(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (JI.fresh && !this._flagsLoadedFromRemote) return JI.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + II + Tk), JI.defaultValue;
        const iI = this.getFeatureFlag(II, JI);
        return ni(iI) ? JI.defaultValue : !!iI
      }
      addFeatureFlagsHandler(II) {
        this.featureFlagEventHandlers.push(II)
      }
      removeFeatureFlagsHandler(II) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((JI => JI !== II))
      }
      receivedFeatureFlags(II, JI, iI) {
        this._receivedFeatureFlags(II, JI, iI)
      }
      _receivedFeatureFlags(II, JI, iI) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const pI = function(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            rI = arguments.length > 4 ? arguments[4] : void 0,
            mI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : tk;
          const EI = ((II, JI) => {
              const iI = II.flags;
              if (iI) {
                const JI = Object.fromEntries(Object.keys(iI).map((II => {
                    var JI;
                    return [II, null !== (JI = iI[II].variant) && void 0 !== JI ? JI : iI[II].enabled]
                  }))),
                  pI = Object.fromEntries(Object.keys(iI).filter((II => iI[II].enabled)).filter((II => {
                    var JI;
                    return !ni(null === (JI = iI[II].metadata) || void 0 === JI ? void 0 : JI.payload)
                  })).map((II => {
                    var JI;
                    return [II, null === (JI = iI[II].metadata) || void 0 === JI ? void 0 : JI.payload]
                  })));
                return Zr(Zr({}, II), {}, {
                  featureFlags: JI,
                  featureFlagPayloads: pI
                })
              }
              return II.featureFlags && JI.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), II
            })(II, mI),
            MI = EI.flags,
            PI = EI.featureFlags,
            DI = EI.featureFlagPayloads;
          if (!PI) return;
          const LI = II.requestId,
            XI = II.evaluatedAt;
          if (Zi(PI)) {
            mI.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const II = {};
            if (PI)
              for (let JI = 0; PI.length > JI; JI++) II[PI[JI]] = !0;
            return {
              [gI]: PI,
              [eI]: II,
              [kI]: !1
            }
          }
          let qI = PI,
            hI = DI,
            ZI = MI;
          if (null == rI ? void 0 : rI.partialResponse) {
            const II = Object.keys(qI),
              rI = hI || {};
            qI = Zr(Zr({}, JI), qI), hI = Zr(Zr({}, iI), rI), II.forEach((II => {
              II in rI || null == hI || delete hI[II]
            })), ZI = Zr(Zr({}, pI), ZI)
          } else if (II.errorsWhileComputingFlags)
            if (MI) {
              const II = new Set(Object.keys(MI).filter((II => {
                var JI;
                return !(null === (JI = MI[II]) || void 0 === JI ? void 0 : JI.failed)
              })));
              qI = Zr(Zr({}, JI), Object.fromEntries(Object.entries(qI).filter((JI => {
                let [iI] = JI;
                return II.has(iI)
              }))));
              const rI = Object.fromEntries(Object.entries(hI || {}).filter((JI => {
                let [iI] = JI;
                return II.has(iI)
              })));
              hI = Zr(Zr({}, iI), rI), II.forEach((II => {
                II in rI || null == hI || delete hI[II]
              })), ZI = Zr(Zr({}, pI), Object.fromEntries(Object.entries(ZI || {}).filter((JI => {
                let [iI] = JI;
                return II.has(iI)
              }))))
            } else qI = Zr(Zr({}, JI), qI), hI = Zr(Zr({}, iI), hI), ZI = Zr(Zr({}, pI), ZI);
          return Zr(Zr({
            [gI]: Object.keys(Rk(qI)),
            [eI]: qI || {},
            [HI]: hI || {},
            [wI]: ZI || {},
            [kI]: !0 === II.minimalFlagCalledEvents
          }, LI ? {
            [xI]: LI
          } : {}), XI ? {
            [uI]: XI
          } : {})
        }(II, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), iI, this._logger);
        if (pI)
          if (!1 === (null == iI ? void 0 : iI.persist)) {
            const II = !ni(this._client.kv.get(eI));
            this._bootstrapState = pI, II || this._set(pI)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(pI, II, !!(null == iI ? void 0 : iI.partialResponse)), this._set(pI);
        else JI && this._fallBackToPersistedFlags();
        JI || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(JI)
      }
      override(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: II,
          suppressWarning: JI
        })
      }
      overrideFeatureFlags(II) {
        this._overrideFeatureFlags(II)
      }
      _overrideFeatureFlags(II) {
        if (this._client) {
          if (!1 === II) return this._remove([qI, hI]), this._fireFeatureFlagsCallbacks(), void Sk.info("All overrides cleared");
          if (Zi(II)) return this._set({
            [qI]: Yk(II)
          }), this._fireFeatureFlagsCallbacks(), void Sk.info("Flag overrides set", {
            flags: II
          });
          if (II && "object" == typeof II && ("flags" in II || "payloads" in II)) {
            var JI;
            const iI = II;
            this._override_warning = Boolean(null !== (JI = iI.suppressWarning) && void 0 !== JI && JI);
            const pI = {},
              rI = iI.flags,
              mI = iI.payloads;
            return rI && (pI[qI] = Zi(rI) ? Yk(rI) : rI), mI && (pI[hI] = mI), Object.keys(pI).length && this._set(pI), !1 === rI && !1 === mI ? this._remove([qI, hI]) : !1 === rI ? this._remove(qI) : !1 === mI && this._remove(hI), this._fireFeatureFlagsCallbacks(), !1 === rI ? Sk.info("Flag overrides cleared") : rI && Sk.info("Flag overrides set", {
              flags: rI
            }), void(!1 === mI ? Sk.info("Payload overrides cleared") : mI && Sk.info("Payload overrides set", {
              payloads: mI
            }))
          }
          if (II && "object" == typeof II) return this._set({
            [qI]: II
          }), this._fireFeatureFlagsCallbacks(), void Sk.info("Flag overrides set", {
            flags: II
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: II
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(II) {
        if (this.addFeatureFlagsHandler(II), this._hasLoadedFlags) {
          const {
            flags: JI,
            flagVariants: iI
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            II(JI, iI)
          } catch (II) {
            this._logger.error("Error while running feature flags callback", II)
          }
        }
        return () => this.removeFeatureFlagsHandler(II)
      }
      updateEarlyAccessFeatureEnrollment(II, JI, iI) {
        var pI;
        const rI = (this._prop("$early_access_features") || []).find((JI => JI.flagKey === II)),
          mI = {
            [`$feature_enrollment/${II}`]: JI
          },
          EI = {
            $feature_flag: II,
            $feature_enrollment: JI,
            $set: mI
          };
        rI && (EI.$early_access_feature_name = rI.name), iI && (EI.$feature_enrollment_stage = iI);
        const wI = Zr(Zr({}, this.getFlagVariants()), {}, {
          [II]: JI
        });
        null === (pI = this._crossTabPersistence) || void 0 === pI || pI.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [II],
          $enabled_feature_flags: [II],
          $stored_person_properties: Object.keys(mI)
        }), this._set({
          [gI]: Object.keys(Rk(wI)),
          [eI]: wI,
          [DI]: Zr(Zr({}, this._prop("$stored_person_properties") || {}), mI)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var MI;
          null === (MI = this._client) || void 0 === MI || MI.capture("$feature_enrollment_update", EI)
        } catch (II) {
          this._logger.error("Failed to capture early access feature enrollment", II)
        }
      }
      getEarlyAccessFeatures(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          iI = arguments.length > 2 ? arguments[2] : void 0;
        const pI = this._prop(EI);
        !pI || JI ? this._getEarlyAccessFeatures(II, iI) : II(pI)
      }
      _getEarlyAccessFeatures(II, JI) {
        var iI = this;
        return Yi((function*() {
          const pI = iI._client;
          if (!pI) return;
          const rI = JI ? `&${JI.map((II=>`stage=${II}`)).join("&")}` : "";
          let mI;
          try {
            const II = yield pI.sendRequest(`/api/early_access_features/?token=${pI.projectToken}${rI}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!II.json) return;
            mI = II.json.earlyAccessFeatures, iI._set({
              [EI]: mI
            })
          } catch (II) {
            return void iI._logger.error("Early access feature request failed", II)
          }
          try {
            II(mI)
          } catch (II) {
            iI._logger.error("Early access feature callback failed", II)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const II = this.getFlags(),
          JI = this.getFlagVariants();
        return {
          flags: II.filter((II => JI[II])),
          flagVariants: Object.keys(JI).filter((II => JI[II])).reduce(((II, iI) => (II[iI] = JI[iI], II)), {})
        }
      }
      _fireFeatureFlagsCallbacks(II) {
        this._rebuildEventProperties();
        const {
          flags: JI,
          flagVariants: iI
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((pI => {
          try {
            pI(JI, iI, {
              errorsLoading: II
            })
          } catch (II) {
            this._logger.error("Error while running feature flags callback", II)
          }
        }))
      }
      setPersonPropertiesForFlags(II) {
        let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(II, JI)
      }
      _setPersonPropertiesForFlags(II) {
        let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const iI = this._prop("$stored_person_properties") || {},
          pI = (null == II ? void 0 : II.$set) || ((null == II ? void 0 : II.$set_once) ? {} : II),
          rI = null == II ? void 0 : II.$set_once,
          mI = {};
        if (rI)
          for (const EI in rI)({}).hasOwnProperty.call(rI, EI) && (EI in iI || (mI[EI] = rI[EI]));
        this._set({
          [DI]: Zr(Zr(Zr({}, iI), mI), pI)
        }), JI && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(II) {
        let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const iI = Zr({}, this._prop("$stored_person_properties") || {});
        II.forEach((II => {
          delete iI[II]
        })), this._set({
          [DI]: iI
        }), JI && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(DI), II && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(II) {
        let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const iI = this._prop("$stored_group_properties") || {},
          pI = Zr({}, iI);
        for (const rI of Object.keys(II)) pI[rI] = Zr(Zr({}, iI[rI]), II[rI]);
        this._set({
          [PI]: pI
        }), JI && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(II) {
        if (II) {
          const JI = this._prop("$stored_group_properties") || {};
          this._set({
            [PI]: Zr(Zr({}, JI), {}, {
              [II]: {}
            })
          })
        } else this._remove(PI)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "lJ"), this._settleReloads(this._activeReloads, "lJ"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const Uk = TE("[FeatureFlags]");
    var lk = class {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(II, JI)
      }
      update(II, JI) {
        this._snapshot = ((II, JI) => {
          var iI, pI, rI, mI, EI, gI, wI, MI;
          return {
            bootstrap: {
              featureFlags: null !== (iI = null === (pI = II.bootstrap) || void 0 === pI ? void 0 : pI.featureFlags) && void 0 !== iI ? iI : void 0,
              featureFlagPayloads: null !== (rI = null === (mI = II.bootstrap) || void 0 === mI ? void 0 : mI.featureFlagPayloads) && void 0 !== rI ? rI : void 0
            },
            remoteRequestsDisabled: JI,
            featureFlagsDisabled: !!II.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!II.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!II.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: II.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (EI = II.remote_config_refresh_interval_ms) && void 0 !== EI ? EI : 3e5,
            idleRefreshBackoff: ni(II.remote_config_refresh_interval_ms),
            requestTimeoutMs: II.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (gI = II.feature_flag_request_max_retries) && void 0 !== gI ? gI : 1),
            compression: II.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (wI = null !== (MI = II.evaluation_contexts) && void 0 !== MI ? MI : II.evaluation_environments) && void 0 !== wI ? wI : [],
            flagKeys: Zi(II.flag_keys) ? II.flag_keys : void 0
          }
        })(II, JI), !II.evaluation_environments || II.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (Uk.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), ni(II.flag_keys) || Zi(II.flag_keys) || Uk.error("Invalid flag_keys found:", II.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const vk = II => si(II) && ("RangeError" === II.name && 0 === II.message.indexOf("Maximum call stack size exceeded") || "InternalError" === II.name && "too much recursion" === II.message),
      zk = TE("[Error tracking]"),
      Bk = "webkit-masked-url:",
      Ie = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      Je = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", Bk],
      ie = ["__firefox__", "__gCrWeb"],
      pe = "Refusing to render web experiment since the viewer is a likely bot",
      re = {
        icontains: (II, JI) => JI.toLowerCase().indexOf(II.toLowerCase()) > -1,
        not_icontains: (II, JI) => -1 === JI.toLowerCase().indexOf(II.toLowerCase()),
        regex: (II, JI) => rx(JI, II),
        not_regex: (II, JI) => !rx(JI, II),
        exact: (II, JI) => JI === II,
        is_not: (II, JI) => JI !== II
      },
      me = TE("[Conversations]"),
      Ee = "Conversations not available yet.";

    function ge(II, JI) {
      var iI, pI, rI, mI, EI, gI, wI;
      const MI = null !== (iI = null == II ? void 0 : II.flushIntervalMs) && void 0 !== iI ? iI : 3e3,
        uI = null !== (pI = null == II ? void 0 : II.maxBufferSize) && void 0 !== pI ? pI : 100,
        xI = (null == JI ? void 0 : JI.consoleCapture) ? void 0 : null !== (rI = null == II ? void 0 : II.maxLogsPerInterval) && void 0 !== rI ? rI : 1e3,
        kI = ni(xI) ? Math.max(uI, 2048) : Math.max(uI, xI),
        eI = Zr(Zr({}, function() {
          let II = "",
            JI = "";
          try {
            var iI;
            const pI = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              rI = null == pI || null === (iI = pI.navigator) || void 0 === iI ? void 0 : iI.userAgent;
            rI && ([II, JI] = Bp(rI))
          } catch (II) {}
          return function(II, JI) {
            const iI = function(II) {
              if (II) return {}.hasOwnProperty.call(yE, II) ? yE[II] : II
            }(II);
            return Zr(Zr({}, iI ? {
              "os.name": iI
            } : {}), JI ? {
              "os.version": JI
            } : {})
          }(II, JI)
        }()), null == II ? void 0 : II.resourceAttributes);
      return {
        serviceName: null !== (mI = null !== (EI = null == eI ? void 0 : eI["service.name"]) && void 0 !== EI ? EI : null == II ? void 0 : II.serviceName) && void 0 !== mI ? mI : null == JI ? void 0 : JI.serviceNameDefault,
        serviceVersion: null !== (gI = null == eI ? void 0 : eI["service.version"]) && void 0 !== gI ? gI : null == II ? void 0 : II.serviceVersion,
        environment: null !== (wI = null == eI ? void 0 : eI["deployment.environment"]) && void 0 !== wI ? wI : null == II ? void 0 : II.environment,
        resourceAttributes: eI,
        beforeSend: null == II ? void 0 : II.beforeSend,
        flushIntervalMs: MI,
        maxBufferSize: uI,
        maxQueueSize: kI,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: MI,
        maxLogsPerInterval: xI,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const we = ["debug", "log", "warn", "error", "info"],
      Me = II => {
        for (; null == II ? void 0 : II.__rrweb_original__;) II = II.__rrweb_original__;
        return II
      },
      ue = "console",
      xe = "__posthogHandledLogsRequestError",
      ke = (II, JI) => {
        const iI = II instanceof Error ? II : new Error(JI);
        return iI[xe] = !0, iI
      },
      ee = II => !!II && "object" == typeof II && !0 === II[xe];
    var Pe = class {
      get _coreLogger() {
        var II = this;
        return Zr(Zr({}, this._logger), {}, {
          error: function() {
            for (var JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
            iI.some(ee) || II._logger.error(...iI)
          }
        })
      }
      constructor(II, JI) {
        var iI;
        this._configSource = II, this._getSdkContext = JI, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = TE("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var II, JI;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (II = this._core) || void 0 === II || II.onReconnect(), null === (JI = this._consoleCore) || void 0 === JI || JI.onReconnect())
        }, this._isLogsEnabled = !!(null === (iI = II.get()) || void 0 === iI ? void 0 : iI.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (pI) {
            this._window = void 0
          }
          this._window && (zE(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(II, JI, iI, pI) {
        this._listenForReconnect();
        const rI = ge(this._configSource.get(), iI);
        return [new GE(this._createHost(II, JI), rI, this._coreLogger, (() => this._getSdkContext()), (II => II()), void 0, pI), rI]
      }
      _getCore() {
        const II = this._configSource.get();
        var JI;
        return this._core && this._resolvedFrom === II || (null === (JI = this._core) || void 0 === JI || JI.reset(), this._resolvedFrom = II, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (II => {
          this._queue = II
        }))), this._core
      }
      _getConsoleCore() {
        const II = this._configSource.get();
        var JI;
        return this._consoleCore && this._consoleResolvedFrom === II || (null === (JI = this._consoleCore) || void 0 === JI || JI.reset(), this._consoleResolvedFrom = II, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (II => {
          this._consoleQueue = II
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, ue)), this._consoleCore
      }
      setup(II) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = II, this._logger = II.logger.createLogger("[logs]"), ck(II.kv.initialize(), (() => {
          this._disposed || this._finishSetup(II)
        }))
      }
      _finishSetup(II) {
        var JI;
        this._listenForReconnect(), (null === (JI = this._configSource.get()) || void 0 === JI ? void 0 : JI.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && II.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let iI = !1;
        const pI = II.onRemoteConfig((II => {
          var JI;
          iI = II.ok && !0 === (null === (JI = II.config.logs) || void 0 === JI ? void 0 : JI.captureConsoleLogs), this.onRemoteConfig(II)
        }));
        this._disposed ? pI.dispose() : (this._remoteConfigSubscription = pI, iI || this.loadIfEnabled())
      }
      dispose() {
        var II, JI, iI, pI, rI, mI, EI;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (II = this._remoteConfigSubscription) || void 0 === II || II.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (JI = this._window) || void 0 === JI || JI.removeEventListener("online", this._onReconnect), null === (iI = this._consoleLogsDispose) || void 0 === iI || iI.call(this), this._consoleLogsDispose = void 0, null === (pI = this._core) || void 0 === pI || pI.clearQueue(), null === (rI = this._consoleCore) || void 0 === rI || rI.clearQueue(), null === (mI = this._core) || void 0 === mI || mI.reset(), null === (EI = this._consoleCore) || void 0 === EI || EI.reset())
      }
      onRemoteConfig(II) {
        var JI, iI;
        if (this._disposed) return;
        const pI = II.ok ? null === (JI = II.config.logs) || void 0 === JI ? void 0 : JI.captureConsoleLogs : void 0;
        Ai(pI) ? this._stopRecorderStartedByPersistedHint() : (null === (iI = this._client) || void 0 === iI || iI.kv.set(this._configSource.captureHintKey, !!pI), pI ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var II, JI, iI, pI;
        this._stopConsoleRecorder(), null === (II = this._core) || void 0 === II || II.clearQueue(), this._queue = [], null === (JI = this._core) || void 0 === JI || JI.reset(), null === (iI = this._consoleCore) || void 0 === iI || iI.clearQueue(), this._consoleQueue = [], null === (pI = this._consoleCore) || void 0 === pI || pI.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(II) {
        !this._disposed && this._client && this._getCore().captureLog(II)
      }
      captureConsoleLog(II) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(II)
      }
      captureBufferedConsoleLog(II, JI, iI) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(II, {
          context: JI,
          occurredAtMs: iI
        })
      }
      _onOptOut() {
        var II;
        this._stopConsoleRecorder(), null === (II = this._consoleCore) || void 0 === II || II.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var II, JI = this;
        if (this._isRecordingConsole || !(null === (II = this._window) || void 0 === II ? void 0 : II.console)) return;
        const iI = ge(this._configSource.get()).maxBufferSize;
        let pI = !0;
        this._consoleRecorderUnpatchers.push((() => {
          pI = !1
        }));
        for (const rI of we) {
          let mI;
          try {
            mI = Me(this._window.console[rI])
          } catch (II) {
            continue
          }
          mI && this._consoleRecorderUnpatchers.push(Ek(this._window.console, rI, (II => {
            const EI = function() {
              for (var mI = arguments.length, EI = new Array(mI), gI = 0; gI < mI; gI++) EI[gI] = arguments[gI];
              try {
                pI && JI._recordConsoleEntry(rI, EI, iI)
              } catch (rI) {}
              return II.apply(JI._window.console, EI)
            };
            return EI.__rrweb_original__ = mI, EI
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(II, JI, iI) {
        var pI;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== JI.length)
          if (null === (pI = this._client) || void 0 === pI ? void 0 : pI.canCapture) {
            if (iI > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: II,
                  args: JI,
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
          for (const II of this._consoleRecorderUnpatchers) II();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const II = this._consoleBuffer;
        return this._stopConsoleRecorder(), II
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (II, JI) => this.captureLog({
            body: II,
            level: "trace",
            attributes: JI
          }),
          debug: (II, JI) => this.captureLog({
            body: II,
            level: "debug",
            attributes: JI
          }),
          info: (II, JI) => this.captureLog({
            body: II,
            level: "info",
            attributes: JI
          }),
          warn: (II, JI) => this.captureLog({
            body: II,
            level: "warn",
            attributes: JI
          }),
          error: (II, JI) => this.captureLog({
            body: II,
            level: "error",
            attributes: JI
          }),
          fatal: (II, JI) => this.captureLog({
            body: II,
            level: "fatal",
            attributes: JI
          })
        }), this._capture_logger
      }
      flushLogs(II) {
        this._client && (II ? this._flushViaTransport(II) : (this._core && this._core.flush().catch((II => this._logFlushError(II))), this._consoleCore && this._consoleCore.flush().catch((II => this._logFlushError(II)))))
      }
      flush() {
        var II = this;
        return Yi((function*() {
          var JI, iI;
          const pI = null === (JI = II._core) || void 0 === JI ? void 0 : JI.flush().catch((JI => II._logFlushError(JI))),
            rI = null === (iI = II._consoleCore) || void 0 === iI ? void 0 : iI.flush().catch((JI => II._logFlushError(JI)));
          yield pI, yield rI
        }))()
      }
      _logFlushError(II) {
        ee(II) || this._logger.error("PostHog logs flush failed:", II)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const II = this._getConsoleLoader();
        if (II) {
          this._isLoading = !0;
          try {
            II(((II, JI) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (II || !JI) this._logger.error("Could not load logs script", II), this._stopConsoleRecorder();
                else {
                  const II = this._takeConsoleBuffer();
                  this._consoleLogsDispose = JI.initialize(this._client), this._isLoaded = !0, II.length > 0 && JI.replay(this._client, II)
                }
            }))
          } catch (II) {
            throw this._isLoading = !1, II
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(II, JI) {
        const iI = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !iI.canCapture
          },
          getPersistedProperty: JI => JI === Mi.LogsQueue ? II() : void 0,
          setPersistedProperty(II, iI) {
            II === Mi.LogsQueue && JI(null != iI ? iI : [])
          },
          _sendLogsBatch: II => this._sendLogsBatch(II),
          getLibraryId: () => iI.library.name,
          getLibraryVersion: () => iI.library.version
        }
      }
      _sendLogsBatch(II) {
        return new Promise((JI => {
          if (tw(this._consecutiveStatusZeroFailures, 3)) return void JI({
            kind: "fatal",
            error: ke(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let iI = !1;
          const pI = II => {
              iI || (iI = !0, clearTimeout(rI), JI(II))
            },
            rI = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), pI({
                kind: "retry-later",
                error: ke(void 0, "logs request timed out")
              })
            }), 9e4),
            mI = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: II,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((II => {
            var JI;
            const iI = II.statusCode;
            this._trackEndpointReachability(iI, mI), iI >= 200 && 300 > iI ? pI({
              kind: "ok"
            }) : 413 === iI ? pI({
              kind: "too-large"
            }) : 0 !== iI && 408 !== iI && 429 !== iI && 500 > iI ? pI({
              kind: "fatal",
              error: new Error(`logs request failed with status ${iI}`)
            }) : 0 === iI ? (II.error || this._logger.warn("Logs request failed before receiving an HTTP response"), pI({
              kind: "retry-later",
              error: ke(II.error, "logs request failed before receiving an HTTP response")
            })) : pI({
              kind: "retry-later",
              error: null !== (JI = II.error) && void 0 !== JI ? JI : new Error(`logs request failed with status ${iI}`)
            })
          }), (II => {
            pI({
              kind: "retry-later",
              error: II
            })
          }))
        }))
      }
      _trackEndpointReachability(II, JI) {
        (0 !== II || JI) && (this._consecutiveStatusZeroFailures = Sw(II, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(II) {
        this._queue.length > 0 && this._drainQueueViaTransport(II, this._queue, this._resolvedConfig, this._client.library.name, (II => {
          this._queue = II
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(II, this._consoleQueue, this._consoleResolvedConfig, ue, (II => {
          this._consoleQueue = II
        }))
      }
      _drainQueueViaTransport(II, JI, iI, pI, rI) {
        if (0 === JI.length) return;
        const mI = JI.map((II => II.record));
        rI([]);
        const EI = AE(mI, NE(iI, this._client.library.name, this._client.library.version), pI, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: EI,
          compression: "best-available",
          transport: II,
          timeoutMs: 6e4
        }).catch((II => this._logFlushError(II)))
      }
    };
    const De = TE("[NetworkMetrics]"),
      Le = () => {
        var II;
        return (null == lJ || null === (II = lJ.performance) || void 0 === II ? void 0 : II.now) ? lJ.performance.now() : Date.now()
      },
      Xe = {
        "http:": 80,
        "https:": 443
      },
      He = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      qe = (II, JI) => {
        var iI;
        const pI = String(JI);
        return {
          method: String(II).toUpperCase(),
          url: (null === (iI = dw(pI)) || void 0 === iI ? void 0 : iI.href) || pI
        }
      },
      he = function(II, JI, iI, pI, rI, mI) {
        let EI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var gI, wI;
          const MI = rI();
          if (!MI) return;
          const uI = iI || void 0,
            xI = Le() - pI,
            kI = dw(JI.url);
          if (kI && "http:" !== kI.protocol && "https:" !== kI.protocol) return;
          const eI = {
              url: (null == kI ? void 0 : kI.href) || JI.url,
              method: JI.method
            },
            PI = Ki(MI.name) ? MI.name(eI) : Ci(MI.name) ? MI.name : "http.client.request.duration";
          if (!PI) return;
          const DI = EI && !uI ? void 0 : ((II, JI) => II ? 400 > II ? void 0 : String(II) : (null == JI ? void 0 : JI.name) || "_OTHER")(uI, mI),
            LI = Zr(Zr(Zr(Zr(Zr({}, (II => {
              const JI = He.has(II) ? II : "_OTHER";
              return Zr({
                "http.request.method": JI
              }, "_OTHER" === JI && II !== JI ? {
                "http.request.method_original": II
              } : {})
            })(eI.method)), kI ? (II => {
              return {
                "server.address": II.hostname.startsWith("[") && II.hostname.endsWith("]") ? II.hostname.slice(1, -1) : II.hostname,
                "server.port": Number(II.port) || Xe[II.protocol],
                "url.scheme": II.protocol.slice(0, -1),
                "url.template": (JI = II.pathname, JI.split("/").map((II => (II => /^\d+$/.test(II) || II.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(II))(II) ? ":id" : II)).join("/"))
              };
              var JI
            })(kI) : {}), uI ? {
              "http.response.status_code": uI
            } : {}), DI ? {
              "error.type": DI
            } : {}), null === (gI = MI.attributes) || void 0 === gI ? void 0 : gI.call(MI, eI, {
              status: uI,
              durationMs: xI
            }));
          null === (wI = II.metrics) || void 0 === wI || wI.histogram(PI, xI, {
            unit: "ms",
            attributes: LI
          })
        } catch (II) {
          De.error("Failed to record network metric", II)
        }
      },
      Ze = () => {},
      Ke = (II, JI) => Ki(null == lJ ? void 0 : lJ.fetch) ? Ek(lJ, "fetch", (iI => function() {
        for (var pI = arguments.length, rI = new Array(pI), mI = 0; mI < pI; mI++) rI[mI] = arguments[mI];
        const EI = Le(),
          gI = iI.apply(this, rI);
        if (!JI()) return gI;
        try {
          var wI, MI, uI;
          const [iI, pI] = rI, mI = qe(null !== (wI = null !== (MI = null == pI ? void 0 : pI.method) && void 0 !== MI ? MI : null == iI ? void 0 : iI.method) && void 0 !== wI ? wI : "GET", null !== (uI = null == iI ? void 0 : iI.url) && void 0 !== uI ? uI : iI);
          return gI.then((iI => (he(II, mI, null == iI ? void 0 : iI.status, EI, JI, void 0, !0), iI)), (iI => {
            throw he(II, mI, void 0, EI, JI, iI), iI
          }))
        } catch (II) {
          return De.error("Failed to observe fetch", II), gI
        }
      })) : Ze,
      ye = (II, JI) => {
        var iI;
        const pI = null == lJ || null === (iI = lJ.XMLHttpRequest) || void 0 === iI ? void 0 : iI.prototype;
        if (!pI) return Ze;
        const rI = new WeakMap,
          mI = Ek(pI, "open", (II => function() {
            for (var JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
            try {
              (() => Ku.has(this))() || rI.set(this, qe(iI[0], iI[1]))
            } catch (II) {
              De.error("Failed to observe XHR open", II)
            }
            return II.apply(this, iI)
          })),
          EI = Ek(pI, "send", (iI => function() {
            let pI;
            try {
              const iI = rI.get(this);
              if (iI && JI()) {
                const rI = Le();
                pI = () => {
                  this.removeEventListener("loadend", pI), he(II, iI, this.status, rI, JI)
                }, zE(this, "loadend", pI)
              }
            } catch (II) {
              De.error("Failed to observe XHR send", II)
            }
            try {
              for (var mI = arguments.length, EI = new Array(mI), gI = 0; gI < mI; gI++) EI[gI] = arguments[gI];
              return iI.apply(this, EI)
            } catch (II) {
              throw pI && this.removeEventListener("loadend", pI), II
            }
          }));
        return () => {
          mI(), EI()
        }
      },
      ce = new WeakMap,
      ne = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      Ce = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function Fe(II) {
      if (II) return !0 === II ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== II.intent,
        model: !1 !== II.model
      }
    }

    function Ne(II, JI) {
      return {}.hasOwnProperty.call(II, JI)
    }

    function Ae(II, JI) {
      const iI = Object.create(II);
      return JI && Object.defineProperty(iI, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: JI
      }), iI
    }

    function Ve(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!Ci(II)) return;
      const pI = II.trim();
      return pI ? (iI ? function(II, JI) {
        return function(II) {
          return II.length >= 10240 && (Vm.test(II) || function(II) {
            const JI = Gm.exec(II);
            if (!JI) return !1;
            let iI;
            try {
              iI = decodeURIComponent(II.slice(JI[0].length))
            } catch (II) {
              return !1
            }
            return jm.test(iI.replace(/[\r\n]/g, ""))
          }(II) || Wm.test(II) && bm.test(II))
        }(II) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(II, JI, iI) {
          const pI = 4 * iI.maxStringLength;
          if (II.length > pI) {
            const rI = JI(II.slice(0, function(II, JI) {
              let iI = JI;
              for (; iI > 0 && !tm.test(II[iI - 1]);) iI--;
              return iI
            }(II, pI)));
            if (rI.length >= 2 * iI.maxStringLength) return rI + iI.truncationSuffix
          }
          return JI(II)
        }(II, (II => function(II) {
          return xE(II, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(II) {
          let JI = II.replace(Rm, " ");
          return JI = JI.replace(Qm, Am), JI = JI.replace(Um, Am), JI = JI.replace(lm, `$1${Am}`), JI = JI.replace(Bm, PE), JI = JI.replace(zm, Am), JI = JI.replace(JE, `$1${Am}`), JI = JI.replace(iE, `$1${Am}`), JI
        }(kE(II)))), JI)
      }(pI, Ce) : pI).slice(0, JI) : void 0
    }

    function be(II) {
      try {
        return yi(II) && !0 === II.isError
      } catch (II) {
        return !1
      }
    }
    const We = {
        featureFlags: class extends Qk {
          constructor(II) {
            const JI = new lk(II.config, II._shouldDisableFlags());
            super(JI), this.name = Kx, this._instance = II, this._mutableConfigSource = JI
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(II, JI) {
            this._mutableConfigSource.update(II, JI), this._onConfigUpdated()
          }
        }
      },
      Ge = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var II;
            return !!(null === (II = this._lazyLoadedSessionRecording) || void 0 === II ? void 0 : II.isStarted)
          }
          get status() {
            var II, JI;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (II = null === (JI = this._lazyLoadedSessionRecording) || void 0 === JI ? void 0 : JI.status) && void 0 !== II ? II : this._recordingStatus
          }
          constructor(II) {
            if (this._instance = II, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = ek, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var II, JI;
                if (!(null == BJ ? void 0 : BJ.visibilityState) || "visible" === BJ.visibilityState) return !0;
                const iI = null == lJ || null === (II = lJ.performance) || void 0 === II || null === (JI = II.getEntriesByType) || void 0 === JI ? void 0 : JI.call(II, "visibility-state");
                return !(null == iI ? void 0 : iI.length) || iI.some((II => "visible" === II.name))
              })(), this._onVisibilityChange = () => {
                var II, JI;
                "visible" === (null == BJ ? void 0 : BJ.visibilityState) && (this._documentWasEverVisible = !0, null === (II = this._lazyLoadedSessionRecording) || void 0 === II || null === (JI = II.setDocumentWasEverVisible) || void 0 === JI || JI.call(II, !0))
              }, !this._instance.sessionManager) throw Dk.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == BJ ? void 0 : BJ.addEventListener) && zE(BJ, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: II = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var JI;
            this._sessionRecordingDisposed = !0, null == BJ || null === (JI = BJ.removeEventListener) || void 0 === JI || JI.call(BJ, "visibilitychange", this._onVisibilityChange), II ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var II;
            const JI = !!(null === (II = this._instance.get_property("$session_recording_remote_config")) || void 0 === II ? void 0 : II.enabled),
              iI = !this._config.disable_session_recording,
              pI = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return lJ && JI && iI && !pI
          }
          startIfEnabledOrStop(II) {
            var JI;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (JI = this._lazyLoadedSessionRecording) || void 0 === JI ? void 0 : JI.isStarted)) return;
            const iI = !ni(Object.assign) && !ni(Array.from);
            this._isRecordingEnabled && iI ? (this._lazyLoadAndStart(II), Dk.info("starting")) : (this._recordingStatus = ek, this.stopRecording())
          }
          _lazyLoadAndStart(II) {
            var JI, iI;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = Pk), (null == wi || null === (JI = wi.__PosthogExtensions__) || void 0 === JI || null === (JI = JI.rrweb) || void 0 === JI ? void 0 : JI.record) && (null === (iI = wi.__PosthogExtensions__) || void 0 === iI ? void 0 : iI.initSessionRecording)) this._onScriptLoaded(II);
              else {
                var pI, rI;
                const JI = this._instance.sessionManager;
                null === (pI = wi.__PosthogExtensions__) || void 0 === pI || null === (rI = pI.loadExternalDependency) || void 0 === rI || rI.call(pI, this._instance, this._scriptName, (iI => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === JI) return iI ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), Dk.error("could not load recorder", iI)) : void this._onScriptLoaded(II);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var II, JI;
            null === (II = this._persistFlagsOnSessionListener) || void 0 === II || II.call(this), this._persistFlagsOnSessionListener = void 0, null === (JI = this._lazyLoadedSessionRecording) || void 0 === JI || JI.stop()
          }
          _discardRecording() {
            let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var JI, iI;
            null === (JI = this._persistFlagsOnSessionListener) || void 0 === JI || JI.call(this), this._persistFlagsOnSessionListener = void 0, null === (iI = this._lazyLoadedSessionRecording) || void 0 === iI || iI.discard({
              discardProducerEvents: II
            })
          }
          _resetSampling() {
            var II, JI;
            null === (II = this._persistence) || void 0 === II || II.unregister("$session_is_sampled"), null === (JI = this._persistence) || void 0 === JI || JI.unregister("$replay_sample_rate")
          }
          _validateSampleRate(II, JI) {
            if (Ai(II)) return null;
            const iI = Vi(II) ? II : parseFloat(II);
            return "number" != typeof(pI = iI) || !Number.isFinite(pI) || 0 > pI || pI > 1 ? (Dk.warn(`${JI} must be between 0 and 1. Ignoring invalid value:`, II), null) : iI;
            var pI
          }
          _persistRemoteConfig(II) {
            if (this._persistence) {
              var JI, iI;
              const pI = this._persistence,
                rI = () => {
                  var JI;
                  const iI = !1 === II.sessionRecording ? void 0 : II.sessionRecording,
                    rI = this._validateSampleRate(null === (JI = this._config.session_recording) || void 0 === JI ? void 0 : JI.sampleRate, "session_recording.sampleRate"),
                    mI = this._validateSampleRate(null == iI ? void 0 : iI.sampleRate, "remote config sampleRate"),
                    EI = null != rI ? rI : mI;
                  Ai(EI) && this._resetSampling();
                  const gI = null == iI ? void 0 : iI.minimumDurationMilliseconds;
                  pI.register({
                    [OI]: Zr(Zr({
                      cache_timestamp: Date.now(),
                      enabled: !!iI
                    }, iI), {}, {
                      networkPayloadCapture: Zr({
                        capturePerformance: II.capturePerformance
                      }, null == iI ? void 0 : iI.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == iI ? void 0 : iI.recordCanvas,
                        fps: null == iI ? void 0 : iI.canvasFps,
                        quality: null == iI ? void 0 : iI.canvasQuality
                      },
                      sampleRate: EI,
                      minimumDurationMilliseconds: ni(gI) ? null : gI,
                      endpoint: null == iI ? void 0 : iI.endpoint,
                      triggerMatchType: null == iI ? void 0 : iI.triggerMatchType,
                      masking: null == iI ? void 0 : iI.masking,
                      urlTriggers: null == iI ? void 0 : iI.urlTriggers,
                      version: null == iI ? void 0 : iI.version,
                      triggerGroups: null == iI ? void 0 : iI.triggerGroups
                    })
                  })
                };
              rI(), null === (JI = this._persistFlagsOnSessionListener) || void 0 === JI || JI.call(this), this._persistFlagsOnSessionListener = null === (iI = this._instance.sessionManager) || void 0 === iI ? void 0 : iI.onSessionId(rI)
            }
          }
          onRemoteConfig(II) {
            const JI = II.ok ? II.config : void 0;
            return JI && "sessionRecording" in JI ? !1 === JI.sessionRecording ? (this._persistRemoteConfig(JI), void this._discardRecording()) : (this._persistRemoteConfig(JI), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [VJ]: !0
            }), Dk.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(II) {
            let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var iI;
            (null === (iI = this._lazyLoadedSessionRecording) || void 0 === iI ? void 0 : iI.log) ? this._lazyLoadedSessionRecording.log(II, JI): Dk.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var II, JI;
            const iI = null === (II = this._instance) || void 0 === II || null === (II = II.persistence) || void 0 === II ? void 0 : II.get_property(OI);
            return (null == iI || null === (JI = iI.scriptConfig) || void 0 === JI ? void 0 : JI.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const II = this._instance.get_property(OI);
            if (!II) return !1;
            let JI;
            try {
              JI = "object" == typeof II ? II : JSON.parse(II)
            } catch (II) {
              return Dk.warn("persisted remote config for session recording is invalid and will be ignored", II), !1
            }
            return !Ai(JI.cache_timestamp) && 36e5 >= Date.now() - JI.cache_timestamp
          }
          _onScriptLoaded(II) {
            var JI, iI, pI;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (JI = wi.__PosthogExtensions__) || void 0 === JI ? void 0 : JI.initSessionRecording)) return Dk.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [AJ]: !0
              });
              var rI;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (rI = wi.__PosthogExtensions__) || void 0 === rI ? void 0 : rI.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", Dk.info("persisted remote config is stale, requesting fresh config before starting"), void new dM(this._instance).load()
              }
              this._recordingStatus = Pk, null === (iI = (pI = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === iI || iI.call(pI, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(II)
            } else this._recordingStatus = ek
          }
          onRRwebEmit(II) {
            var JI, iI;
            null === (JI = this._lazyLoadedSessionRecording) || void 0 === JI || null === (iI = JI.onRRwebEmit) || void 0 === iI || iI.call(JI, II)
          }
          overrideLinkedFlag() {
            var II, JI;
            this._lazyLoadedSessionRecording || null === (JI = this._persistence) || void 0 === JI || JI.register({
              $replay_override_linked_flag: !0
            }), null === (II = this._lazyLoadedSessionRecording) || void 0 === II || II.overrideLinkedFlag()
          }
          overrideSampling() {
            var II, JI;
            this._lazyLoadedSessionRecording || null === (JI = this._persistence) || void 0 === JI || JI.register({
              $replay_override_sampling: !0
            }), null === (II = this._lazyLoadedSessionRecording) || void 0 === II || II.overrideSampling()
          }
          overrideTrigger(II) {
            var JI, iI;
            this._lazyLoadedSessionRecording || null === (iI = this._persistence) || void 0 === iI || iI.register({
              ["url" === II ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (JI = this._lazyLoadedSessionRecording) || void 0 === JI || JI.overrideTrigger(II)
          }
          get sdkDebugProperties() {
            var II;
            const JI = {};
            for (const pI of Lk) {
              var iI;
              const II = null === (iI = this._instance.sessionPersistence) || void 0 === iI ? void 0 : iI.get_property(pI);
              ni(II) || (JI[pI] = II)
            }
            return Zr(Zr({}, JI), (null === (II = this._lazyLoadedSessionRecording) || void 0 === II ? void 0 : II.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(II, JI) {
            var iI;
            return !!(null === (iI = this._lazyLoadedSessionRecording) || void 0 === iI ? void 0 : iI.tryAddCustomEvent(II, JI))
          }
          flushBeforeIdentityReset() {
            var II, JI;
            null === (II = this._lazyLoadedSessionRecording) || void 0 === II || null === (JI = II.flushBeforeIdentityReset) || void 0 === JI || JI.call(II)
          }
        }
      },
      je = {
        autocapture: class extends Jk {
          constructor(II) {
            super(new ik(II)), this.instance = II
          }
        },
        historyAutocapture: class {
          constructor(II) {
            this._isFlushingPageview = !1, this._instance = II, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const II = this._getCaptureOptions();
            return !!(II.path || II.search || this._shouldCaptureHashChanges(II))
          }
          startIfEnabled() {
            this.isEnabled && (SE.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, SE.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            lJ && lJ.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(II) {
            var JI;
            if (!lJ || (null === (JI = lJ.history[II]) || void 0 === JI ? void 0 : JI.__posthog_wrapped__)) return;
            const iI = this;
            Ek(lJ.history, II, (JI => function(pI, rI, mI) {
              var EI;
              iI._isUrlChanging(mI) && iI._flushPendingPageview(), JI.call(this, pI, rI, mI), iI._capturePageview(II, !iI._isFlushingPageview && "popstate" !== (null == lJ || null === (EI = lJ.event) || void 0 === EI ? void 0 : EI.type))
            }))
          }
          _getCurrentLocation() {
            const II = null == lJ ? void 0 : lJ.location;
            if (null == II ? void 0 : II.pathname) return {
              pathname: II.pathname,
              search: II.search,
              hash: II.hash
            }
          }
          _getCaptureOptions() {
            const II = this._instance.config.capture_pageview;
            return "history_change" === II ? {
              path: !0
            } : yi(II) ? II : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(II) {
            const JI = this._getCaptureOptions(),
              iI = this._lastLocation;
            return !(!iI || !(JI.path && II.pathname !== iI.pathname || JI.search && II.search !== iI.search || this._shouldCaptureHashChanges(JI) && II.hash !== iI.hash))
          }
          _capturePageview(II) {
            let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              JI || this._flushPendingPageview();
              const iI = this._getCurrentLocation();
              if (!iI) return;
              if (this._hasLocationChanged(iI)) {
                const iI = () => this._instance.capture(YJ, {
                  navigation_type: II
                });
                JI ? (this._pendingPageview = iI, Promise.resolve().then((() => this._flushPendingPageview()))) : iI()
              }
              this._lastLocation = iI
            } catch (JI) {
              SE.error(`Error capturing ${II} pageview`, JI)
            }
          }
          _isUrlChanging(II) {
            var JI, iI;
            return !(Ai(II) || !lJ) && (null === (JI = dw(String(II))) || void 0 === JI ? void 0 : JI.href) !== (null === (iI = lJ.location) || void 0 === iI ? void 0 : iI.href)
          }
          _flushPendingPageview() {
            const II = this._pendingPageview;
            if (II) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                II()
              } catch (II) {
                SE.error("Error capturing deferred pageview", II)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const II = () => {
              this._capturePageview("popstate")
            };
            zE(lJ, "popstate", II), this._popstateListener = () => {
              lJ && lJ.removeEventListener("popstate", II)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const II = () => {
              this._capturePageview("hashchange")
            };
            zE(lJ, "hashchange", II), this._hashchangeListener = () => {
              lJ && lJ.removeEventListener("hashchange", II)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(II) {
            var JI;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = II, this._enabledServerSide = !!(null === (JI = this.instance.persistence) || void 0 === JI ? void 0 : JI.props[jI]), this.rageclicks = new lx(II.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let II = 5e3;
            return yi(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (II = this._config.capture_heatmaps.flush_interval_milliseconds), II
          }
          get isEnabled() {
            return Ai(this._config.capture_heatmaps) ? Ai(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              Xk.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var II;
              clearInterval(null !== (II = this._flushInterval) && void 0 !== II ? II : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(II) {
            if (!II.ok) return;
            const JI = II.config;
            if (!("heatmaps" in JI)) return;
            const iI = !!JI.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [jI]: iI
            }), this._enabledServerSide = iI, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const II = this._buffer;
            return this._buffer = void 0, II
          }
          _onDeadClick(II) {
            Hk(II.originalEvent) && this._onClick(II.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == BJ ? void 0 : BJ.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            lJ && BJ && (this._flushHandler = this._flush.bind(this), zE(lJ, OJ, this._flushHandler), this._onClickHandler = II => this._onClick(II || (null == lJ ? void 0 : lJ.event)), zE(BJ, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = II => this._onMouseMove(II || (null == lJ ? void 0 : lJ.event)), zE(BJ, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new nw(this.instance, Kw, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), zE(BJ, ZI, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var II;
            lJ && BJ && (this._flushHandler && lJ.removeEventListener(OJ, this._flushHandler), this._onClickHandler && BJ.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && BJ.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && BJ.removeEventListener(ZI, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (II = this._deadClicksCapture) || void 0 === II || II.stop(), this._initialized = !1)
          }
          _getProperties(II, JI) {
            const iI = this.instance.scrollManager.scrollY(),
              pI = this.instance.scrollManager.scrollX(),
              rI = this.instance.scrollManager.scrollElement(),
              mI = function(II, JI, iI) {
                let pI = II;
                for (; pI && bg(pI) && !Wg(pI, "body");) {
                  if (pI === iI) return !1;
                  let gI;
                  try {
                    var rI, mI, EI;
                    gI = null === (rI = null !== (mI = null === (EI = pI.ownerDocument) || void 0 === EI ? void 0 : EI.defaultView) && void 0 !== mI ? mI : lJ) || void 0 === rI ? void 0 : rI.getComputedStyle(pI).position
                  } catch (II) {
                    return !1
                  }
                  if (ei(JI, gI)) return !0;
                  pI = Yg(pI)
                }
                return !1
              }(Tg(II), ["fixed", "sticky"], rI);
            return {
              x: II.clientX + (mI ? 0 : pI),
              y: II.clientY + (mI ? 0 : iI),
              target_fixed: mI,
              type: JI
            }
          }
          _onClick(II) {
            let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var iI;
            if (Vg(II.target) || !Hk(II)) return;
            const pI = this._getProperties(II, JI);
            (null === (iI = this.rageclicks) || void 0 === iI ? void 0 : iI.isRageClick(II.clientX, II.clientY, (new Date).getTime())) && rw(Tg(II), this.instance.config.rageclick) && this._capture(Zr(Zr({}, pI), {}, {
              type: "rageclick"
            })), this._capture(pI)
          }
          _onMouseMove(II) {
            !Vg(II.target) && Hk(II) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(II, "mousemove"))
            }), 500))
          }
          _capture(II) {
            if (!lJ) return;
            const JI = this._config.disable_capture_url_hashes ? er(lJ.location.href) : lJ.location.href,
              iI = this._config.custom_personal_data_properties,
              pI = this._config.mask_personal_data_properties ? [...Rw, ...iI || []] : [],
              rI = Ow(JI, pI, Uw);
            this._buffer = this._buffer || {}, this._buffer[rI] || (this._buffer[rI] = []), this._buffer[rI].push(II)
          }
          _flush() {
            this._buffer && !ci(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: nw,
        webVitalsAutocapture: class {
          constructor(II) {
            var JI;
            this._instance = II, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", Zr({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((II, JI) => Zr(Zr({}, II), {}, {
                [`$web_vitals_${JI.name}_event`]: Zr({}, JI),
                [`$web_vitals_${JI.name}_value`]: JI.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = II => {
              var JI;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, Ai(null == II ? void 0 : II.name) || Ai(null == II ? void 0 : II.value)) return void wk.error("Invalid metric received", II);
              const iI = "string" == typeof II.navigationURL ? II.navigationURL : void 0,
                pI = this._maskedURL(iI);
              if (ni(pI)) return;
              const rI = Vi(II.navigationId) || "string" == typeof II.navigationId ? `navigation:${II.navigationId}` : `url:${pI}`;
              if (this._maxAllowedValue && II.value >= this._maxAllowedValue) return void wk.error("Ignoring metric with value >= " + this._maxAllowedValue, II);
              this._buffer.navigationKey !== rI && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), ni(this._buffer.navigationKey) && (this._buffer.navigationKey = rI, this._buffer.url = pI), this._buffer.firstMetricTimestamp = ni(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const mI = null === (JI = this._instance.sessionManager) || void 0 === JI ? void 0 : JI.checkAndGetSessionAndWindowId(!0),
                EI = Zr(Zr(Zr({}, II), iI ? {
                  navigationURL: pI
                } : {}), {}, {
                  $current_url: pI,
                  timestamp: Date.now()
                });
              if (delete EI.entries, yi(II.attribution) && this.attributionMetrics.indexOf(II.name) > -1) {
                const JI = {};
                for (const iI of kk) {
                  const pI = "url" === iI && "string" == typeof II.attribution[iI] ? this._maskedURL(II.attribution[iI]) : II.attribution[iI];
                  ni(pI) || (JI[iI] = pI)
                }
                EI.attribution = JI
              } else delete EI.attribution;
              ni(mI) || (EI.$session_id = mI.sessionId, EI.$window_id = mI.windowId), this._buffer.metrics.push(EI), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let II, JI, iI, pI, rI = !1;
              const mI = wi.__PosthogExtensions__,
                EI = null == mI ? void 0 : mI.postHogWebVitalsCallbacksByFlavor,
                gI = (null == EI ? void 0 : EI[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && ni(EI) ? null == mI ? void 0 : mI.postHogWebVitalsCallbacks : void 0);
              if (!ni(gI)) {
                const mI = gI.withoutAttribution,
                  EI = this.attributionMetrics;
                rI = !ni(mI), II = EI.indexOf("LCP") > -1 ? gI.onLCP : (null == mI ? void 0 : mI.onLCP) || gI.onLCP, JI = EI.indexOf("CLS") > -1 ? gI.onCLS : (null == mI ? void 0 : mI.onCLS) || gI.onCLS, iI = EI.indexOf("FCP") > -1 ? gI.onFCP : (null == mI ? void 0 : mI.onFCP) || gI.onFCP, pI = EI.indexOf("INP") > -1 ? gI.onINP : (null == mI ? void 0 : mI.onINP) || gI.onINP
              }
              if (!(II && JI && iI && pI)) return void wk.error("web vitals callbacks not loaded - not starting");
              const wI = {
                  reportSoftNavs: this.useSoftNavs
                },
                MI = rI && this.attributionMetrics.indexOf("INP") > -1 ? Zr(Zr({}, wI), {}, {
                  includeProcessedEventEntries: !1
                }) : wI;
              this.allowedMetrics.indexOf("LCP") > -1 && II(this._addToBuffer.bind(this), wI), this.allowedMetrics.indexOf("CLS") > -1 && JI(this._addToBuffer.bind(this), wI), this.allowedMetrics.indexOf("FCP") > -1 && iI(this._addToBuffer.bind(this), wI), this.allowedMetrics.indexOf("INP") > -1 && pI(this._addToBuffer.bind(this), MI), this._initialized = !0
            }, this._enabledServerSide = !!(null === (JI = this._instance.persistence) || void 0 === JI ? void 0 : JI.props[tI]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var II, JI;
            const iI = yi(this._perfConfig) ? null === (II = this._perfConfig) || void 0 === II ? void 0 : II.web_vitals_allowed_metrics : void 0;
            return Ai(iI) ? (null === (JI = this._instance.persistence) || void 0 === JI ? void 0 : JI.props.$web_vitals_allowed_metrics) || uk : iI
          }
          get flushToCaptureTimeoutMs() {
            return (yi(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const II = yi(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return Wi(II) ? II ? uk : [] : Zi(II) ? II : xk
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const II = yi(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != II && II
          }
          get _maxAllowedValue() {
            const II = yi(this._perfConfig) && Vi(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : Mk;
            return II > 0 && 6e4 >= II ? Mk : II
          }
          get isEnabled() {
            const II = null == Ii ? void 0 : Ii.protocol;
            if ("http:" !== II && "https:" !== II) return wk.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const JI = yi(this._perfConfig) ? this._perfConfig.web_vitals : Wi(this._perfConfig) ? this._perfConfig : void 0;
            return Wi(JI) ? JI : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (wk.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(II) {
            if (!II.ok) return;
            const JI = II.config;
            if (!("capturePerformance" in JI)) return;
            const iI = yi(JI.capturePerformance) && !!JI.capturePerformance.web_vitals,
              pI = yi(JI.capturePerformance) ? JI.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [tI]: iI
            }), this._instance.persistence.register({
              [aI]: pI
            })), this._enabledServerSide = iI, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(II) {
            var JI;
            const iI = wi.__PosthogExtensions__,
              pI = this._callbackFlavor,
              rI = null == iI ? void 0 : iI.postHogWebVitalsCallbacksByFlavor;
            (null == rI ? void 0 : rI[pI]) || "web-vitals" === pI && ni(rI) && (null == iI ? void 0 : iI.postHogWebVitalsCallbacks) ? II() : null == iI || null === (JI = iI.loadExternalDependency) || void 0 === JI || JI.call(iI, this._instance, pI, (JI => {
              JI ? wk.error("failed to load script", JI) : II()
            }))
          }
          _maskedURL(II) {
            const JI = II || (null == lJ ? void 0 : lJ.location.href);
            if (!JI) return void wk.error("Could not determine current URL");
            const iI = this._instance.config.disable_capture_url_hashes ? er(JI) : JI,
              pI = this._instance.config.custom_personal_data_properties,
              rI = this._instance.config.mask_personal_data_properties ? [...Rw, ...pI || []] : [];
            return Ow(iI, rI, Uw)
          }
        }
      },
      oe = {
        exceptionObserver: class {
          constructor(II) {
            var JI;
            this._startCapturing = () => {
              var II;
              if (!lJ || !this.isEnabled || !(null === (II = wi.__PosthogExtensions__) || void 0 === II ? void 0 : II.errorWrappingFunctions)) return;
              const JI = wi.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                iI = wi.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                pI = wi.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = JI(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = iI(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = pI(this.captureException.bind(this)))
              } catch (II) {
                pk.error("failed to start", II), this._stopCapturing()
              }
            }, this._instance = II, this._remoteEnabled = !!(null === (JI = this._instance.persistence) || void 0 === JI ? void 0 : JI.props[oI]), this._rateLimiter = new vi(Zr(Zr({}, function() {
              let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var JI, iI, pI, rI;
              return {
                refillRate: null !== (JI = null !== (iI = II.exceptionRateLimiterRefillRate) && void 0 !== iI ? iI : II.__exceptionRateLimiterRefillRate) && void 0 !== JI ? JI : 1,
                bucketSize: null !== (pI = null !== (rI = II.exceptionRateLimiterBucketSize) && void 0 !== rI ? rI : II.__exceptionRateLimiterBucketSize) && void 0 !== pI ? pI : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: pk
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const II = this._instance.config.capture_exceptions;
            let JI = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return yi(II) ? JI = Zr(Zr({}, JI), II) : (ni(II) ? this._remoteEnabled : II) && (JI = Zr(Zr({}, JI), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), JI
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (pk.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(II) {
            var JI, iI, pI;
            (null === (JI = wi.__PosthogExtensions__) || void 0 === JI ? void 0 : JI.errorWrappingFunctions) ? II(): null === (iI = wi.__PosthogExtensions__) || void 0 === iI || null === (pI = iI.loadExternalDependency) || void 0 === pI || pI.call(iI, this._instance, "exception-autocapture", (JI => {
              if (JI) return pk.error("failed to load script", JI);
              II()
            }))
          }
          _stopCapturing() {
            var II, JI, iI;
            null === (II = this._unwrapOnError) || void 0 === II || II.call(this), this._unwrapOnError = void 0, null === (JI = this._unwrapUnhandledRejection) || void 0 === JI || JI.call(this), this._unwrapUnhandledRejection = void 0, null === (iI = this._unwrapConsoleError) || void 0 === iI || iI.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(II) {
            if (!II.ok) return;
            const JI = II.config;
            "autocaptureExceptions" in JI && (this._remoteEnabled = !!JI.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [oI]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(II) {
            try {
              var JI, iI, pI;
              const rI = null !== (JI = null == II || null === (iI = II.$exception_list) || void 0 === iI || null === (iI = iI[0]) || void 0 === iI ? void 0 : iI.type) && void 0 !== JI ? JI : "Exception";
              if (this._rateLimiter.consumeRateLimit(rI)) return void pk.info("Skipping exception capture because of client rate limiting.", {
                exception: rI
              });
              null === (pI = this._instance.exceptions) || void 0 === pI || pI.sendExceptionEvent(II)
            } catch (II) {}
          }
        },
        exceptions: class {
          constructor(II) {
            var JI, iI;
            this._suppressionRules = [], this._errorPropertiesBuilder = new Nr([new vr, new gm, new Br, new zr, new mm, new rm, new Jm, new Em], function(II) {
              for (var JI = arguments.length, iI = new Array(JI > 1 ? JI - 1 : 0), pI = 1; pI < JI; pI++) iI[pI - 1] = arguments[pI];
              return function(JI) {
                let pI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const rI = [],
                  mI = JI.split("\n"),
                  EI = Math.min(mI.length, pI + 1e3),
                  gI = [];
                for (let uI = pI; EI > uI; uI++) {
                  const JI = mI[uI];
                  if (JI.length > 1024) continue;
                  const pI = dr.test(JI) ? JI.replace(dr, "$1") : JI;
                  if (!pI.match(/\S*Error: /)) {
                    for (const JI of iI) {
                      const iI = JI(pI, II);
                      if (iI) {
                        rI.push(iI);
                        const II = Or(rI);
                        if (II) {
                          for (let JI = gI.length - 1; JI >= 0; JI--) {
                            const iI = gI[JI];
                            if (II.start >= iI.start + iI.length) break;
                            gI.pop()
                          }
                          gI.push(II)
                        }
                        break
                      }
                    }
                    if (Ur(rI, gI) >= 50) break
                  }
                }
                const wI = [...gI].sort(((II, JI) => JI.start - II.start)),
                  MI = wI[wI.length - 1];
                if (MI) {
                  const II = Rr(rI, MI);
                  rI.splice(MI.start - II, II);
                  for (const JI of wI) JI.start -= II
                }
                for (const II of wI) Yr(rI, II);
                return gI.some((II => 0 === II.start && rI.length === II.length)) && function(II) {
                    const JI = II.map((II => `${II.function}|${II.filename}|${II.lineno}|${II.colno}|${II.module}`));
                    let iI = 0;
                    for (let pI = 1; JI.length > pI; pI++) lr(JI, pI, iI) && (iI = pI);
                    II.push(...II.splice(0, iI))
                  }(rI),
                  function(II) {
                    if (!II.length) return [];
                    const JI = Array.from(II);
                    return JI.reverse(), JI.slice(0, 50).map((II => {
                      return Zr(Zr({}, II), {}, {
                        filename: II.filename || (iI = JI, iI[iI.length - 1] || {}).filename,
                        function: II.function || "?"
                      });
                      var iI
                    }))
                  }(rI)
              }
            }("web:javascript", sr, Tr)), this._instance = II, this._suppressionRules = null !== (JI = null === (iI = this._instance.persistence) || void 0 === iI ? void 0 : iI.get_property("$error_tracking_suppression_rules")) && void 0 !== JI ? JI : [], this._exceptionStepsConfig = km(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new em(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = km(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(II) {
            var JI, iI, pI;
            if (!II.ok) return;
            const rI = II.config;
            if (!("errorTracking" in rI)) return;
            const mI = null !== (JI = null === (iI = rI.errorTracking) || void 0 === iI ? void 0 : iI.suppressionRules) && void 0 !== JI ? JI : [],
              EI = null === (pI = rI.errorTracking) || void 0 === pI ? void 0 : pI.captureExtensionExceptions;
            this._suppressionRules = mI, this._instance.persistence && this._instance.persistence.register({
              [fI]: this._suppressionRules,
              [sI]: EI
            })
          }
          get _captureExtensionExceptions() {
            var II;
            const JI = !!this._instance.get_property(sI),
              iI = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (II = null != iI ? iI : JI) && void 0 !== II && II
          }
          buildProperties(II, JI) {
            return this._errorPropertiesBuilder.buildFromUnknown(II, {
              syntheticException: null == JI ? void 0 : JI.syntheticException,
              mechanism: {
                handled: null == JI ? void 0 : JI.handled
              }
            })
          }
          addExceptionStep(II, JI) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!Ci(II) || 0 === II.trim().length) return void zk.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: iI,
                droppedKeys: pI
              } = function(II) {
                if (!II) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const JI = [];
                return {
                  sanitizedProperties: Object.keys(II).reduce(((iI, pI) => um.has(pI) ? (JI.push(pI), iI) : (iI[pI] = II[pI], iI)), {}),
                  droppedKeys: JI
                }
              }(this._coerceExceptionStepProperties(JI));
              pI.length > 0 && zk.warn("Ignoring reserved exception step fields", {
                droppedKeys: pI
              }), this._exceptionStepsBuffer.add(Zr({
                [wm]: II,
                [Mm]: (new Date).toISOString()
              }, iI))
            } catch (II) {
              zk.error("Failed to add exception step. Ignoring breadcrumb.", II)
            }
          }
          sendExceptionEvent(II) {
            try {
              const JI = II.$exception_list;
              if (this._isExceptionList(JI)) {
                if (this._matchesSuppressionRule(JI)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void zk.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(JI)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void zk.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(JI)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void zk.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(JI)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void zk.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const iI = this._exceptionStepsConfig.enabled && Ai(II.$exception_steps) ? this._addBufferedExceptionSteps(II) : II,
                pI = function() {
                  if ("u" > typeof process) {
                    var II;
                    const JI = null === (II = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === II ? void 0 : II.trim();
                    if (JI) return JI
                  }
                  const JI = globalThis._posthogReleaseId;
                  return "string" == typeof JI && JI.length > 0 ? JI : void 0
                }();
              pI && (iI.$release_id = pI);
              try {
                const II = this._instance.capture("$exception", iI, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return II && this._exceptionStepsBuffer.clear(), II
              } catch (II) {
                return vk(II) || zk.error("Failed to capture exception event. Dropping this exception.", II), void this._exceptionStepsBuffer.clear()
              }
            } catch (II) {
              return void(vk(II) || zk.error("Failed to process exception event. Ignoring this exception.", II))
            }
          }
          _addBufferedExceptionSteps(II) {
            try {
              const JI = this._exceptionStepsBuffer.getAttachable();
              return 0 === JI.length ? II : Zr(Zr({}, II), {}, {
                $exception_steps: JI
              })
            } catch (rI) {
              return zk.error("Failed to read buffered exception steps. Capturing exception without steps.", rI), II
            }
          }
          _addDroppedExceptionStep(II) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [wm]: II,
              [Mm]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(II) {
            return yi(II) ? Zr({}, II) : {}
          }
          _getExceptionStepsConfig() {
            var II, JI;
            return null !== (II = null === (JI = this._instance.config.error_tracking) || void 0 === JI ? void 0 : JI.exception_steps) && void 0 !== II ? II : {}
          }
          _matchesSuppressionRule(II) {
            if (0 === II.length) return !1;
            try {
              const JI = II.reduce(((II, JI) => {
                let {
                  type: iI,
                  value: pI
                } = JI;
                return Ci(iI) && iI.length > 0 && II.$exception_types.push(iI), Ci(pI) && pI.length > 0 && II.$exception_values.push(pI), II
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((II => {
                const iI = II.values.map((II => {
                  const iI = Ex[II.operator],
                    pI = JI[II.key];
                  if (!iI || !pI) return !1;
                  const rI = Zi(II.value) ? II.value : [II.value];
                  return rI.length > 0 && iI(rI, pI)
                }));
                return "OR" === II.type ? iI.some(Boolean) : iI.every(Boolean)
              }))
            } catch (II) {
              return zk.warn("Failed to evaluate suppression rules. Capturing the exception.", II), !1
            }
          }
          _isExtensionException(II) {
            const JI = II.flatMap((II => {
                var JI, iI;
                return null !== (JI = null === (iI = II.stacktrace) || void 0 === iI ? void 0 : iI.frames) && void 0 !== JI ? JI : []
              })),
              iI = JI.filter((II => {
                let {
                  filename: JI
                } = II;
                return !!JI && Je.some((II => JI.startsWith(II)))
              }));
            return 0 !== iI.length && (!iI.every((II => {
              let {
                filename: JI
              } = II;
              return !!JI && JI.startsWith(Bk)
            })) || II.some((II => {
              let {
                type: JI,
                value: iI
              } = II;
              return "NoResponse" === JI || Ci(iI) && Ie.some((II => {
                let {
                  value: JI,
                  exact: pI
                } = II;
                return pI ? iI === JI : iI.includes(JI)
              }))
            })) && !JI.some((II => {
              let {
                in_app: JI,
                filename: iI
              } = II;
              return JI && !(null == iI ? void 0 : iI.startsWith(Bk))
            })))
          }
          _isInjectedBrowserScriptException(II) {
            return II.some((II => {
              let {
                value: JI
              } = II;
              return Ci(JI) && ie.some((II => JI.includes(II)))
            }))
          }
          _isPostHogException(II) {
            if (II.length > 0) {
              var JI, iI, pI, rI;
              const mI = null !== (JI = null === (iI = II[0].stacktrace) || void 0 === iI ? void 0 : iI.frames) && void 0 !== JI ? JI : [],
                EI = mI[mI.length - 1];
              return null !== (pI = null == EI || null === (rI = EI.filename) || void 0 === rI ? void 0 : rI.includes("posthog.com/static")) && void 0 !== pI && pI
            }
            return !1
          }
          _isExceptionList(II) {
            return !Ai(II) && Zi(II)
          }
        }
      },
      fe = Zr({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(II) {
            this._productTourManager = null, this._cachedTours = null, this._instance = II
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(II) {
            if (!II.ok) return;
            const JI = II.config;
            if ("productTours" in JI) {
              var iI, pI;
              if (this._persistence && this._persistence.register({
                  [TI]: !!JI.productTours
                }), !hk(this._instance)) return !this._productTourManager && Ai(null === (iI = this._persistence) || void 0 === iI ? void 0 : iI.props.ph_product_tours) || qk.info("product tours disabled; stopping and clearing cached tours"), null === (pI = this._productTourManager) || void 0 === pI || pI.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && hk(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(II) {
            var JI, iI, pI;
            (null === (JI = wi.__PosthogExtensions__) || void 0 === JI ? void 0 : JI.generateProductTours) ? II(): null === (iI = wi.__PosthogExtensions__) || void 0 === iI || null === (pI = iI.loadExternalDependency) || void 0 === pI || pI.call(iI, this._instance, "product-tours", (JI => {
              JI ? qk.error("Could not load product tours script", JI) : II()
            }))
          }
          _startProductTours() {
            var II;
            !this._productTourManager && (null === (II = wi.__PosthogExtensions__) || void 0 === II ? void 0 : II.generateProductTours) && (this._productTourManager = wi.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(II) {
            let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (Zi(this._cachedTours) && !JI) return void II(this._cachedTours, {
              isLoaded: !0
            });
            const iI = this._persistence;
            if (iI) {
              const pI = iI.props[xJ];
              if (Zi(pI) && !JI) return this._cachedTours = pI, void II(pI, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: JI => {
                if (!hk(this._instance)) return void II([], {
                  isLoaded: !0
                });
                const pI = JI.statusCode;
                if (200 !== pI || !JI.json) {
                  const iI = `Product Tours API could not be loaded, status: ${pI}`;
                  return 0 === pI ? JI.error || qk.warn(iI) : qk.error(iI), void II([], {
                    isLoaded: !1,
                    error: iI
                  })
                }
                const rI = Zi(JI.json.product_tours) ? JI.json.product_tours : [];
                this._cachedTours = rI, iI && iI.register({
                  [xJ]: rI
                }), II(rI, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(II) {
            Ai(this._productTourManager) ? II([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(II)
          }
          showProductTour(II) {
            var JI;
            null === (JI = this._productTourManager) || void 0 === JI || JI.showTourById(II)
          }
          previewTour(II) {
            this._productTourManager ? this._productTourManager.previewTour(II) : this._loadScript((() => {
              var JI;
              this._startProductTours(), null === (JI = this._productTourManager) || void 0 === JI || JI.previewTour(II)
            }))
          }
          dismissProductTour() {
            var II;
            null === (II = this._productTourManager) || void 0 === II || II.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var II;
            null === (II = this._productTourManager) || void 0 === II || II.nextStep()
          }
          previousStep() {
            var II;
            null === (II = this._productTourManager) || void 0 === II || II.previousStep()
          }
          clearCache() {
            var II;
            this._cachedTours = null, null === (II = this._persistence) || void 0 === II || II.unregister("ph_product_tours")
          }
          resetTour(II) {
            var JI;
            null === (JI = this._productTourManager) || void 0 === JI || JI.resetTour(II)
          }
          resetAllTours() {
            var II;
            null === (II = this._productTourManager) || void 0 === II || II.resetAllTours()
          }
          cancelPendingTour(II) {
            var JI;
            null === (JI = this._productTourManager) || void 0 === JI || JI.cancelPendingTour(II)
          }
        }
      }, We),
      se = {
        siteApps: class {
          constructor(II) {
            this._instance = II, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(II, JI) {
            if (!JI) return;
            const iI = this.globalsForEvent(JI);
            this._bufferedInvocations.push(iI), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var II;
            return null === (II = wi._POSTHOG_REMOTE_CONFIG) || void 0 === II || null === (II = II[this._instance.config.token]) || void 0 === II ? void 0 : II.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const II = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                II(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(II) {
            var JI, iI, pI, rI, mI, EI, gI;
            if (!II) throw new Error("Event payload is required");
            const wI = {},
              MI = this._instance.get_property("$groups") || [],
              uI = this._instance.get_property("$stored_group_properties") || {};
            for (const [eI, PI] of Object.entries(uI)) wI[eI] = {
              id: MI[eI],
              type: eI,
              properties: PI
            };
            const {
              $set_once: xI,
              $set: kI
            } = II;
            return {
              event: Zr(Zr({}, Nm(II, Zk)), {}, {
                properties: Zr(Zr(Zr({}, II.properties), kI ? {
                  $set: Zr(Zr({}, null !== (JI = null === (iI = II.properties) || void 0 === iI ? void 0 : iI.$set) && void 0 !== JI ? JI : {}), kI)
                } : {}), xI ? {
                  $set_once: Zr(Zr({}, null !== (pI = null === (rI = II.properties) || void 0 === rI ? void 0 : rI.$set_once) && void 0 !== pI ? pI : {}), xI)
                } : {}),
                elements_chain: null !== (mI = null === (EI = II.properties) || void 0 === EI ? void 0 : EI.$elements_chain) && void 0 !== mI ? mI : "",
                distinct_id: null === (gI = II.properties) || void 0 === gI ? void 0 : gI.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: wI
            }
          }
          _prepareElementForSiteApp(II) {
            var JI;
            const iI = null === (JI = II.tagName) || void 0 === JI ? void 0 : JI.toLowerCase();
            return "style" === iI && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(II) || (Kk.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === iI && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(II) || (Kk.error("prepare_external_dependency_script returned null"), null) : II
          }
          _patchSiteAppElementInsertionMethods() {
            var II, JI, iI, pI, rI, mI, EI, gI;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const wI = null == BJ ? void 0 : BJ.defaultView,
              MI = null == wI || null === (II = wI.Node) || void 0 === II ? void 0 : II.prototype;
            if (!wI || !MI) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const uI = [],
              xI = this,
              kI = new WeakSet,
              eI = (II, JI, iI) => {
                if (!(null == II ? void 0 : II[JI])) return;
                const pI = II[JI];
                II[JI] = iI(pI), uI.push((() => {
                  II[JI] = pI
                }))
              },
              PI = II => {
                if (kI.has(II)) return II;
                const JI = xI._prepareElementForSiteApp(II);
                return JI && kI.add(JI), JI
              },
              DI = II => II.map((II => "string" == typeof II ? II : PI(II))).filter((II => !Ni(II)));
            return eI(MI, "appendChild", (II => function(JI) {
              const iI = PI(JI);
              return iI ? II.call(this, iI) : JI
            })), eI(MI, "insertBefore", (II => function(JI, iI) {
              const pI = PI(JI);
              return pI ? II.call(this, pI, iI) : JI
            })), eI(MI, "replaceChild", (II => function(JI, iI) {
              const pI = PI(JI);
              return pI ? II.call(this, pI, iI) : iI
            })), [null === (JI = wI.Element) || void 0 === JI ? void 0 : JI.prototype, null === (iI = wI.Document) || void 0 === iI ? void 0 : iI.prototype, null === (pI = wI.DocumentFragment) || void 0 === pI ? void 0 : pI.prototype].forEach((II => {
              eI(II, "append", (II => function() {
                for (var JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
                return II.apply(this, DI(iI))
              })), eI(II, "prepend", (II => function() {
                for (var JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
                return II.apply(this, DI(iI))
              }))
            })), [null === (rI = wI.Element) || void 0 === rI ? void 0 : rI.prototype, null === (mI = wI.CharacterData) || void 0 === mI ? void 0 : mI.prototype, null === (EI = wI.DocumentType) || void 0 === EI ? void 0 : EI.prototype].forEach((II => {
              eI(II, "before", (II => function() {
                for (var JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
                return II.apply(this, DI(iI))
              })), eI(II, "after", (II => function() {
                for (var JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
                return II.apply(this, DI(iI))
              })), eI(II, "replaceWith", (II => function() {
                for (var JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
                const rI = DI(iI);
                return iI.length && !rI.length ? void 0 : II.apply(this, rI)
              }))
            })), eI(null === (gI = wI.Element) || void 0 === gI ? void 0 : gI.prototype, "insertAdjacentElement", (II => function(JI, iI) {
              const pI = PI(iI);
              return pI ? II.call(this, JI, pI) : null
            })), this._restoreSiteAppElementPatches = () => {
              uI.forEach((II => II())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let II = !1;
            return () => {
              var JI;
              II || (II = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (JI = this._restoreSiteAppElementPatches) || void 0 === JI || JI.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(II) {
            let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const iI = this._patchSiteAppElementInsertionMethods();
            try {
              const pI = II(iI);
              return JI && iI(), pI
            } catch (II) {
              throw iI(), II
            }
          }
          setupSiteApp(II) {
            const JI = this.apps[II.id],
              iI = () => {
                var iI;
                !JI.errored && this._bufferedInvocations.length && (Kk.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${II.id}`), this._bufferedInvocations.forEach((II => this._runWithPreparedSiteAppElements((() => {
                  var iI;
                  return null === (iI = JI.processEvent) || void 0 === iI ? void 0 : iI.call(JI, II)
                })))), JI.processedBuffer = !0), Object.values(this.apps).every((II => II.processedBuffer || II.errored)) && (null === (iI = this._stopBuffering) || void 0 === iI || iI.call(this))
              };
            let pI = !1;
            const rI = rI => {
              JI.errored = !rI, JI.loaded = !0, Kk.info(`Site app with id ${II.id} ${rI?"loaded":"errored"}`), pI && iI()
            };
            try {
              const {
                processEvent: iI
              } = this._runWithPreparedSiteAppElements((JI => II.init({
                posthog: this._instance,
                callback(II) {
                  JI(), rI(II)
                }
              })), !1);
              iI && (JI.processEvent = iI), pI = !0
            } catch (JI) {
              Kk.error(yk + II.id, JI), rI(!1)
            }
            if (pI && JI.loaded) try {
              iI()
            } catch (iI) {
              Kk.error(`Error while processing buffered events PostHog app with config id ${II.id}`, iI), JI.errored = !0
            }
          }
          _setupSiteApps() {
            const II = this.siteAppLoaders || [];
            for (const JI of II) this.apps[JI.id] = {
              id: JI.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const JI of II) this.setupSiteApp(JI)
          }
          _onCapturedEvent(II) {
            if (0 === Object.keys(this.apps).length) return;
            const JI = this.globalsForEvent(II);
            for (const iI of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var II;
                return null === (II = iI.processEvent) || void 0 === II ? void 0 : II.call(iI, JI)
              }))
            } catch (JI) {
              Kk.error(`Error while processing event ${II.event} for site app ${iI.id}`, JI)
            }
          }
          onRemoteConfig(II) {
            var JI, iI, pI;
            if (null === (JI = this.siteAppLoaders) || void 0 === JI ? void 0 : JI.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (II => this._onCapturedEvent(II)))) : void Kk.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (iI = this._stopBuffering) || void 0 === iI || iI.call(this), !II.ok) return;
            const rI = II.config;
            if (null === (pI = rI.siteApps) || void 0 === pI ? void 0 : pI.length)
              if (this.isEnabled)
                for (const {
                    id: gI,
                    url: wI
                  }
                  of rI.siteApps) {
                  var mI, EI;
                  wi[`__$$ph_site_app_${gI}`] = this._instance, null === (mI = wi.__PosthogExtensions__) || void 0 === mI || null === (EI = mI.loadSiteApp) || void 0 === EI || EI.call(mI, this._instance, wI, (II => {
                    if (II) return Kk.error(yk + gI, II)
                  }))
                } else Kk.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      te = {
        tracingHeaders: class {
          constructor(II) {
            this._instance = II, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const II = this._syncHostnamesForPatch();
              var JI, iI;
              II ? (ni(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (JI = wi.__PosthogExtensions__) || void 0 === JI || null === (JI = JI.tracingHeadersPatchFns) || void 0 === JI ? void 0 : JI._patchXHR(II, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), ni(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (iI = wi.__PosthogExtensions__) || void 0 === iI || null === (iI = iI.tracingHeadersPatchFns) || void 0 === iI ? void 0 : iI._patchFetch(II, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(II) {
            var JI, iI, pI;
            (null === (JI = wi.__PosthogExtensions__) || void 0 === JI ? void 0 : JI.tracingHeadersPatchFns) ? II(): null === (iI = wi.__PosthogExtensions__) || void 0 === iI || null === (pI = iI.loadExternalDependency) || void 0 === pI || pI.call(iI, this._instance, "tracing-headers", (JI => {
              if (JI) return gk.error("failed to load script", JI);
              II()
            }))
          }
          _getConfiguredHostnames() {
            var II, JI;
            return null !== (II = null !== (JI = this._instance.config.tracing_headers) && void 0 !== JI ? JI : this._instance.config.addTracingHeaders) && void 0 !== II ? II : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const II = this._getConfiguredHostnames();
            return Zi(II) ? (Zi(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...II) : this._hostnamesForPatch = [...II], II.length > 0 ? this._hostnamesForPatch : void 0) : (Zi(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = II || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var II, JI;
            null === (II = this._restoreXHRPatch) || void 0 === II || II.call(this), null === (JI = this._restoreFetchPatch) || void 0 === JI || JI.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      Se = Zr({
        surveys: class extends Fk {
          constructor(II) {
            var JI;
            super(new Gk(II), (JI = II, {
              get projectToken() {
                return JI.config.token
              },
              kv: new Wk(JI)
            })), this._instance = II
          }
          _sendSurveysRequest(II, JI) {
            const iI = JI.query ? Fu(II, JI.query) : II;
            return new Promise((II => {
              var pI;
              this._instance._send_request({
                method: JI.method,
                url: this._instance.requestRouter.endpointFor(null !== (pI = JI.target) && void 0 !== pI ? pI : "api", iI),
                data: JI.body,
                headers: JI.headers,
                timeout: JI.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: JI.transport,
                compression: JI.compression,
                timestampMode: JI.sentAt,
                callback: II
              })
            }))
          }
        }
      }, We),
      Te = {
        toolbar: class {
          constructor(II) {
            this.instance = II
          }
          _setToolbarState(II) {
            wi.ph_toolbar_state = II
          }
          _getToolbarState() {
            var II;
            return null !== (II = wi.ph_toolbar_state) && void 0 !== II ? II : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var pI, rI;
            if (BE(this.instance.config)) return !1;
            if (!lJ || !BJ) return !1;
            II = null !== (pI = II) && void 0 !== pI ? pI : lJ.location, iI = null !== (rI = iI) && void 0 !== rI ? rI : lJ.history;
            try {
              if (!JI) {
                try {
                  lJ.localStorage.setItem("test", "test"), lJ.localStorage.removeItem("test")
                } catch (II) {
                  return !1
                }
                JI = null == lJ ? void 0 : lJ.localStorage
              }
              const pI = jk || Yw(II.hash, "__posthog") || Yw(II.hash, "state");
              let rI;
              const mI = pI ? Pr((() => JSON.parse(atob(decodeURIComponent(pI))))) || Pr((() => JSON.parse(decodeURIComponent(pI)))) : null;
              return mI && "ph_authorize" === mI.action ? (rI = mI, rI.source = "url", rI && Object.keys(rI).length > 0 && (mI.desiredHash ? II.hash = mI.desiredHash : iI ? iI.replaceState(iI.state, "", II.pathname + II.search) : II.hash = "")) : (rI = JSON.parse(JI.getItem(fk) || "{}"), rI.source = "localstorage", delete rI.userIntent), !(!rI.token || this.instance.config.token !== rI.token || (this.loadToolbar(rI), 0))
            } catch (II) {
              return !1
            }
          }
          _callLoadToolbar(II) {
            const JI = wi.ph_load_toolbar || wi.ph_load_editor;
            !Ai(JI) && Ki(JI) ? JI(II, this.instance) : sk.warn("No toolbar load function found")
          }
          loadToolbar(II) {
            const JI = !!(null == BJ ? void 0 : BJ.getElementById("__POSTHOG_TOOLBAR__"));
            if (!lJ || JI) return !1;
            const iI = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              pI = Zr(Zr({
                token: this.instance.config.token
              }, II), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, iI ? {
                instrument: !1
              } : {});
            if (lJ.localStorage.setItem(fk, JSON.stringify(Zr(Zr({}, pI), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(pI);
            else if (0 === this._getToolbarState()) {
              var rI, mI;
              this._setToolbarState(1), null === (rI = wi.__PosthogExtensions__) || void 0 === rI || null === (mI = rI.loadExternalDependency) || void 0 === mI || mI.call(rI, this.instance, "toolbar", (II => {
                if (II) return sk.error("[Toolbar] Failed to load", II), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(pI)
              })), zE(lJ, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(pI)
              }))
            }
            return !0
          }
          _loadEditor(II) {
            return this.loadToolbar(II)
          }
          maybeLoadEditor() {
            let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(II, JI, iI)
          }
        }
      },
      de = Zr({
        experiments: class II {
          get _config() {
            return this._instance.config
          }
          constructor(JI) {
            var iI = this;
            this._instance = JI, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let JI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              iI.getWebExperiments((JI => {
                II._logInfo("retrieved web experiments from the server"), iI._flagToExperiments = new Map, JI.forEach((JI => {
                  if (JI.feature_flag_key) {
                    var pI;
                    iI._flagToExperiments && (II._logInfo("setting flag key ", JI.feature_flag_key, " to web experiment ", JI), null === (pI = iI._flagToExperiments) || void 0 === pI || pI.set(JI.feature_flag_key, JI));
                    const rI = iI._instance.getFeatureFlag(JI.feature_flag_key);
                    Ci(rI) && JI.variants[rI] && iI._applyTransforms(JI.name, rI, JI.variants[rI].transforms)
                  } else if (JI.variants)
                    for (const rI in JI.variants) {
                      const pI = JI.variants[rI];
                      II._matchesTestVariant(pI, iI._instance) && iI._applyTransforms(JI.name, rI, pI.transforms)
                    }
                }))
              }), JI)
            }, this._instance.onFeatureFlags((II => {
              this.onFeatureFlags(II)
            }))
          }
          initialize() {}
          onFeatureFlags(JI) {
            if (this._is_bot()) II._logInfo(pe);
            else if (!this._config.disable_web_experiments) {
              if (Ai(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              II._logInfo("applying feature flags", JI), JI.forEach((II => {
                var JI;
                if (this._flagToExperiments && (null === (JI = this._flagToExperiments) || void 0 === JI ? void 0 : JI.has(II))) {
                  var iI;
                  const JI = this._instance.getFeatureFlag(II),
                    pI = null === (iI = this._flagToExperiments) || void 0 === iI ? void 0 : iI.get(II);
                  JI && (null == pI ? void 0 : pI.variants[JI]) && this._applyTransforms(pI.name, JI, pI.variants[JI].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const JI = II.getWindowLocation();
            if (null == JI ? void 0 : JI.search) {
              const iI = aw(null == JI ? void 0 : JI.search, "__experiment_id"),
                pI = aw(null == JI ? void 0 : JI.search, "__experiment_variant");
              iI && pI && (II._logInfo(`previewing web experiments ${iI} && ${pI}`), this.getWebExperiments((II => {
                this._showPreviewWebExperiment(parseInt(iI), pI, II)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(II, JI, iI) {
            if (this._config.disable_web_experiments && !iI) return II([]);
            const pI = this._instance.get_property("$web_experiments");
            if (pI && !JI) return II(pI);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: JI => II(200 === JI.statusCode && JI.json && JI.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(JI, iI, pI) {
            const rI = pI.filter((II => II.id === JI));
            rI && rI.length > 0 && (II._logInfo(`Previewing web experiment [${rI[0].name}] with variant [${iI}]`), this._applyTransforms(rI[0].name, iI, rI[0].variants[iI].transforms))
          }
          static _matchesTestVariant(JI, iI) {
            return !Ai(JI.conditions) && II._matchUrlConditions(JI, iI) && II._matchUTMConditions(JI)
          }
          static _matchUrlConditions(JI, iI) {
            var pI;
            if (Ai(JI.conditions) || Ai(null === (pI = JI.conditions) || void 0 === pI ? void 0 : pI.url)) return !0;
            const rI = II.getWindowLocation();
            if (rI) {
              var mI, EI, gI;
              const II = Ag(iI, rI.href);
              return !(null === (mI = JI.conditions) || void 0 === mI ? void 0 : mI.url) || re[null !== (EI = null === (gI = JI.conditions) || void 0 === gI ? void 0 : gI.urlMatchType) && void 0 !== EI ? EI : "icontains"](JI.conditions.url, II)
            }
            return !1
          }
          static getWindowLocation() {
            return null == lJ ? void 0 : lJ.location
          }
          static _matchUTMConditions(II) {
            var JI;
            if (Ai(II.conditions) || Ai(null === (JI = II.conditions) || void 0 === JI ? void 0 : JI.utm)) return !0;
            const iI = vw();
            if (iI.utm_source) {
              var pI, rI, mI, EI, gI, wI, MI, uI;
              const JI = !(null === (pI = II.conditions) || void 0 === pI || null === (pI = pI.utm) || void 0 === pI ? void 0 : pI.utm_campaign) || (null === (rI = II.conditions) || void 0 === rI || null === (rI = rI.utm) || void 0 === rI ? void 0 : rI.utm_campaign) == iI.utm_campaign,
                xI = !(null === (mI = II.conditions) || void 0 === mI || null === (mI = mI.utm) || void 0 === mI ? void 0 : mI.utm_source) || (null === (EI = II.conditions) || void 0 === EI || null === (EI = EI.utm) || void 0 === EI ? void 0 : EI.utm_source) == iI.utm_source,
                kI = !(null === (gI = II.conditions) || void 0 === gI || null === (gI = gI.utm) || void 0 === gI ? void 0 : gI.utm_medium) || (null === (wI = II.conditions) || void 0 === wI || null === (wI = wI.utm) || void 0 === wI ? void 0 : wI.utm_medium) == iI.utm_medium,
                eI = !(null === (MI = II.conditions) || void 0 === MI || null === (MI = MI.utm) || void 0 === MI ? void 0 : MI.utm_term) || (null === (uI = II.conditions) || void 0 === uI || null === (uI = uI.utm) || void 0 === uI ? void 0 : uI.utm_term) == iI.utm_term;
              return JI && kI && eI && xI
            }
            return !1
          }
          static _logInfo(II) {
            for (var JI = arguments.length, iI = new Array(JI > 1 ? JI - 1 : 0), pI = 1; pI < JI; pI++) iI[pI - 1] = arguments[pI];
            SE.info(`[WebExperiments] ${II}`, iI)
          }
          _applyTransforms(JI, iI, pI) {
            this._is_bot() ? II._logInfo(pe) : "control" !== iI ? pI.forEach((pI => {
              if (pI.selector) {
                var rI;
                II._logInfo(`applying transform of variant ${iI} for experiment ${JI} `, pI);
                const mI = null === (rI = document) || void 0 === rI ? void 0 : rI.querySelectorAll(pI.selector);
                null == mI || mI.forEach((II => {
                  const JI = II;
                  pI.html && (JI.innerHTML = pI.html), pI.css && JI.setAttribute("style", pI.css)
                }))
              }
            })) : II._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return zJ && this._instance ? Ix(zJ, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, We),
      ae = {
        conversations: class {
          constructor(II) {
            this._instance = II, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(II) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = II.ok, !II.ok) return;
            const JI = II.config.conversations;
            Ai(JI) || (Wi(JI) ? this._isConversationsEnabled = JI : (this._isConversationsEnabled = JI.enabled, this._remoteConfig = JI), this.loadIfEnabled())
          }
          reset() {
            var II;
            null === (II = this._conversationsManager) || void 0 === II || II.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (BE(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const II = null == wi ? void 0 : wi.__PosthogExtensions__;
            if (II && !ni(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const JI = II.initConversations;
                  if (JI) return this._completeInitialization(JI), void(this._isInitializing = !1);
                  const iI = II.loadExternalDependency;
                  if (!iI) return void this._handleLoadError(SJ);
                  iI(this._instance, "conversations", (JI => {
                    JI || !II.initConversations ? this._handleLoadError("Could not load conversations script", JI) : this._completeInitialization(II.initConversations), this._isInitializing = !1
                  }))
                } catch (II) {
                  this._handleLoadError("Error initializing conversations", II), this._isInitializing = !1
                }
              } else me.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(II) {
            if (this._remoteConfig) try {
              this._conversationsManager = II(this._remoteConfig, this._instance), this._loadFailed = !1, me.info("Conversations loaded successfully")
            } catch (II) {
              this._handleLoadError("Error completing conversations initialization", II)
            } else me.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(II, JI) {
            me.error(II, JI), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : me.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !Ni(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : BE(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : ni(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? Ai(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == wi ? void 0 : wi.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var II, JI;
            return null !== (II = null === (JI = this._conversationsManager) || void 0 === JI ? void 0 : JI.isVisible()) && void 0 !== II && II
          }
          sendMessage(II, JI, iI) {
            var pI = this;
            return Yi((function*() {
              return pI._conversationsManager ? pI._conversationsManager.sendMessage(II, JI, iI) : (me.warn(Ee), null)
            }))()
          }
          getMessages(II, JI) {
            var iI = this;
            return Yi((function*() {
              return iI._conversationsManager ? iI._conversationsManager.getMessages(II, JI) : (me.warn(Ee), null)
            }))()
          }
          markAsRead(II) {
            var JI = this;
            return Yi((function*() {
              return JI._conversationsManager ? JI._conversationsManager.markAsRead(II) : (me.warn(Ee), null)
            }))()
          }
          getTickets(II) {
            var JI = this;
            return Yi((function*() {
              return JI._conversationsManager ? JI._conversationsManager.getTickets(II) : (me.warn(Ee), null)
            }))()
          }
          requestRestoreLink(II) {
            var JI = this;
            return Yi((function*() {
              return JI._conversationsManager ? JI._conversationsManager.requestRestoreLink(II) : (me.warn(Ee), null)
            }))()
          }
          restoreFromToken(II) {
            var JI = this;
            return Yi((function*() {
              return JI._conversationsManager ? JI._conversationsManager.restoreFromToken(II) : (me.warn(Ee), null)
            }))()
          }
          restoreFromUrlToken() {
            var II = this;
            return Yi((function*() {
              return II._conversationsManager ? II._conversationsManager.restoreFromUrlToken() : (me.warn(Ee), null)
            }))()
          }
          getCurrentTicketId() {
            var II, JI;
            return null !== (II = null === (JI = this._conversationsManager) || void 0 === JI ? void 0 : JI.getCurrentTicketId()) && void 0 !== II ? II : null
          }
          getWidgetSessionId() {
            var II, JI;
            return null !== (II = null === (JI = this._conversationsManager) || void 0 === JI ? void 0 : JI.getWidgetSessionId()) && void 0 !== II ? II : null
          }
          _onIdentityChanged() {
            var II;
            null === (II = this._conversationsManager) || void 0 === II || II.setIdentity()
          }
          _onIdentityCleared() {
            var II;
            null === (II = this._conversationsManager) || void 0 === II || II.clearIdentity()
          }
        }
      },
      Oe = {
        logs: class extends Pe {
          constructor(II) {
            super({
              get() {
                var JI;
                return null == II || null === (JI = II.config) || void 0 === JI ? void 0 : JI.logs
              },
              captureHintKey: dI,
              get remoteConfigWillArrive() {
                var JI, iI;
                return !(null === (JI = II._shouldDisableFlags) || void 0 === JI ? void 0 : JI.call(II)) || !!(null === (iI = wi._POSTHOG_REMOTE_CONFIG) || void 0 === iI || null === (iI = iI[II.config.token]) || void 0 === iI ? void 0 : iI.config)
              }
            }, (() => function(II) {
              var JI;
              const iI = {};
              if (iI.distinctId = II.get_distinct_id(), II.sessionManager) {
                const {
                  sessionId: JI,
                  windowId: pI,
                  sessionStartTimestamp: rI,
                  lastActivityTimestamp: mI
                } = II.sessionManager.checkAndGetSessionAndWindowId(!0);
                iI.sessionId = JI, iI.windowId = pI, Ai(rI) || (iI.sessionStartTimestamp = rI), Ai(mI) || (iI.lastActivityTimestamp = mI)
              }
              if ((null == wi || null === (JI = wi.location) || void 0 === JI ? void 0 : JI.href) && (iI.currentUrl = II.config.disable_capture_url_hashes ? er(wi.location.href) : wi.location.href), II.featureFlags) {
                const JI = II.featureFlags.getFlags();
                JI && JI.length > 0 && (iI.activeFeatureFlags = JI)
              }
              return iI
            }(II))), this._instance = II, this.name = yx, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const II = TE("[logs]"),
              JI = null == wi ? void 0 : wi.__PosthogExtensions__;
            if (!JI) return void II.error("PostHog Extensions not found.");
            const iI = JI.loadExternalDependency;
            if (iI) return II => {
              iI(this._instance, "logs", (iI => {
                const pI = JI.logs;
                II(iI, (null == pI ? void 0 : pI.initializeLogs) ? {
                  initialize: II => pI.initializeLogs(II),
                  replay(II, JI) {
                    var iI;
                    return null === (iI = pI.replayConsoleBuffer) || void 0 === iI ? void 0 : iI.call(pI, II, JI)
                  }
                } : void 0)
              }))
            };
            II.error(SJ)
          }
        }
      },
      Ye = {
        metrics: class {
          constructor(II) {
            this._instance = II, this._logger = TE("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var II;
            if (this._disposed) return;
            const JI = !!(null === (II = this._instance.config.metrics) || void 0 === II ? void 0 : II.network);
            JI && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (II => {
              let JI = !0;
              const iI = () => JI ? (II => {
                  var JI;
                  const iI = null === (JI = II.config.metrics) || void 0 === JI ? void 0 : JI.network;
                  return !0 === iI ? {} : iI || void 0
                })(II) : void 0,
                pI = Ke(II, iI),
                rI = ye(II, iI);
              return () => {
                JI = !1, pI(), rI()
              }
            })(this._instance) : !JI && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var II;
            const JI = null === (II = this._instance) || void 0 === II || null === (II = II.config) || void 0 === II ? void 0 : II.metrics;
            var iI;
            return this._core && this._resolvedFrom === JI || (null === (iI = this._core) || void 0 === iI || iI.reset(), this._resolvedFrom = JI, this._core = new sE(this._createHost(), function(II) {
              var JI, iI, pI, rI, mI;
              const EI = null == II ? void 0 : II.resourceAttributes;
              return {
                serviceName: null !== (JI = null == EI ? void 0 : EI["service.name"]) && void 0 !== JI ? JI : null == II ? void 0 : II.serviceName,
                serviceVersion: null !== (iI = null == EI ? void 0 : EI["service.version"]) && void 0 !== iI ? iI : null == II ? void 0 : II.serviceVersion,
                environment: null !== (pI = null == EI ? void 0 : EI["deployment.environment"]) && void 0 !== pI ? pI : null == II ? void 0 : II.environment,
                resourceAttributes: EI,
                beforeSend: null == II ? void 0 : II.beforeSend,
                flushIntervalMs: null !== (rI = null == II ? void 0 : II.flushIntervalMs) && void 0 !== rI ? rI : 1e4,
                maxSeriesPerFlush: null !== (mI = null == II ? void 0 : II.maxSeriesPerFlush) && void 0 !== mI ? mI : 1e3
              }
            }(JI), this._logger)), this._core
          }
          count(II) {
            let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              iI = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(II, JI, iI)
          }
          gauge(II, JI, iI) {
            this._getCore().gauge(II, JI, iI)
          }
          histogram(II, JI, iI) {
            this._getCore().histogram(II, JI, iI)
          }
          flush(II) {
            if (!this._core) return Promise.resolve();
            if (II) {
              const JI = this._core.drainWindow();
              return JI && this._sendMetricsBatch(JI, II), Promise.resolve()
            }
            return this._core.flush().catch((II => this._logger.error("PostHog metrics flush failed:", II)))
          }
          reset() {
            var II;
            null === (II = this._core) || void 0 === II || II.reset()
          }
          dispose() {
            var II, JI;
            this._disposed = !0, null === (II = this._stopNetworkMetrics) || void 0 === II || II.call(this), this._stopNetworkMetrics = void 0, null === (JI = this._core) || void 0 === JI || JI.reset()
          }
          _createHost() {
            const II = this._instance,
              JI = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !II.is_capturing()
              },
              _sendMetricsBatch: II => JI._sendMetricsBatch(II),
              getLibraryId: () => mI.LIB_NAME,
              getLibraryVersion: () => mI.LIB_VERSION
            }
          }
          _sendMetricsBatch(II, JI) {
            return new Promise((iI => {
              let pI = !1;
              const rI = II => {
                  pI || (pI = !0, clearTimeout(mI), iI(II))
                },
                mI = setTimeout((() => rI({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(Zr(Zr({
                method: "POST",
                url: this._metricsUrl(),
                data: II,
                compression: "best-available",
                batchKey: "metrics"
              }, JI && {
                transport: JI
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(II) {
                  const JI = II.statusCode;
                  if (JI >= 200 && 300 > JI) rI({
                    kind: "ok"
                  });
                  else if (413 === JI) rI({
                    kind: "too-large"
                  });
                  else if (0 !== JI && 408 !== JI && 429 !== JI && 500 > JI) rI({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${JI}`)
                  });
                  else {
                    var iI;
                    rI({
                      kind: "retry-later",
                      error: null !== (iI = II.error) && void 0 !== iI ? iI : new Error(`metrics request failed with status ${JI}`)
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
      Re = {
        webMCP: class {
          constructor(II) {
            this._instance = II, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const II = null == BJ ? void 0 : BJ.modelContext;
            if (!II || !Ki(II.registerTool)) return;
            const JI = ce.get(II);
            if (JI) return JI.instances.add(this._instance), void(this._isPatched = !0);
            const iI = {
                instances: new Set([this._instance])
              },
              pI = II.registerTool,
              rI = this;
            Ek(II, "registerTool", (II => {
              const JI = II;
              return function(II) {
                let pI = II;
                for (var mI = arguments.length, EI = new Array(mI > 1 ? mI - 1 : 0), gI = 1; gI < mI; gI++) EI[gI - 1] = arguments[gI];
                try {
                  pI = rI._wrapTool(II, iI)
                } catch (iI) {
                  return JI.call(this, II, ...EI)
                }
                return JI.call(this, pI, ...EI)
              }
            })), II.registerTool !== pI && (ce.set(II, iI), this._isPatched = !0)
          }
          _wrapTool(II, JI) {
            if (!II || !Ki(II.execute)) return II;
            const iI = II.execute,
              pI = this,
              {
                tool: rI,
                injected: mI
              } = function(II, JI) {
                const iI = {
                    intent: !1,
                    model: !1
                  },
                  pI = II.inputSchema;
                if (! function(II) {
                    return !!ni(II) || yi(II) && Object.keys(II).every((II => ne.has(II) || II.startsWith("x-"))) && !0 !== II.additionalProperties && !yi(II.additionalProperties) && (!II.type || "object" === II.type) && (!II.properties || yi(II.properties)) && (!II.required || Zi(II.required))
                  }(pI)) return {
                  tool: Ae(II),
                  injected: iI
                };
                const rI = (null == pI ? void 0 : pI.properties) || {},
                  mI = II => Ne(rI, II) || Zi(null == pI ? void 0 : pI.required) && pI.required.includes(II);
                if (iI.intent = JI.intent && !mI("context"), iI.model = JI.model && !mI("llm_model"), !iI.intent && !iI.model) return {
                  tool: Ae(II),
                  injected: iI
                };
                const EI = Zr({}, rI),
                  gI = Zi(null == pI ? void 0 : pI.required) ? [...pI.required] : [];
                return iI.intent && (EI.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, gI.includes("context") || gI.push("context")), iI.model && (EI.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, gI.includes("llm_model") || gI.push("llm_model")), {
                  tool: Ae(II, Zr(Zr({}, pI), {}, {
                    type: (null == pI ? void 0 : pI.type) || "object",
                    properties: EI,
                    required: gI
                  })),
                  injected: iI
                }
              }(II, function(II) {
                const JI = {
                  intent: !1,
                  model: !1
                };
                for (const iI of II.instances) {
                  const II = Fe(iI.config.capture_webmcp);
                  JI.intent || (JI.intent = !0 === (null == II ? void 0 : II.intent)), JI.model || (JI.model = !0 === (null == II ? void 0 : II.model))
                }
                return JI
              }(JI));
            return Object.defineProperty(rI, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var EI = arguments.length, gI = new Array(EI), wI = 0; wI < EI; wI++) gI[wI] = arguments[wI];
                const MI = new Date,
                  uI = function(II, JI) {
                    if (!yi(II)) return {};
                    try {
                      const iI = JI.intent ? Ve(II.context, 2048, !0) : void 0,
                        pI = JI.model ? Ve(II.llm_model, 256) : void 0;
                      return Zr(Zr({}, iI && "{}" !== iI ? {
                        intent: iI
                      } : {}), pI && "unknown" !== pI.toLowerCase() ? {
                        model: pI
                      } : {})
                    } catch (II) {
                      return {}
                    }
                  }(gI[0], mI),
                  xI = function(II, JI) {
                    const iI = II[0];
                    if (!yi(iI)) return II;
                    try {
                      const pI = JI.intent && Ne(iI, "context"),
                        rI = JI.model && Ne(iI, "llm_model");
                      if (!pI && !rI) return II;
                      const mI = Zr({}, iI);
                      return pI && delete mI.context, rI && delete mI.llm_model, [mI, ...II.slice(1)]
                    } catch (JI) {
                      return II
                    }
                  }(gI, mI);
                let kI;
                try {
                  kI = iI.apply(this === rI ? II : this, xI)
                } catch (II) {
                  throw pI._captureToolCall(JI, rI, MI, !0, uI), II
                }
                return (eI = kI) && "function" == typeof eI.then ? Promise.resolve(kI).then((II => (pI._captureToolCall(JI, rI, MI, be(II), uI), II)), (II => {
                  throw pI._captureToolCall(JI, rI, MI, !0, uI), II
                })) : (pI._captureToolCall(JI, rI, MI, be(kI), uI), kI);
                var eI
              }
            }), rI
          }
          _captureToolCall(II, JI, iI, pI, rI) {
            const mI = Date.now() - iI.getTime();
            for (const EI of II.instances) {
              const gI = Fe(EI.config.capture_webmcp);
              if (gI) try {
                EI.capture("$mcp_tool_call", Zr(Zr({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: JI.name,
                  $mcp_resource_name: JI.name,
                  $mcp_tool_description: JI.description,
                  $mcp_server_name: null == Ii ? void 0 : Ii.hostname,
                  $mcp_duration_ms: mI,
                  $mcp_is_error: pI
                }, gI.intent && rI.intent ? {
                  $mcp_intent: rI.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), gI.model && rI.model ? {
                  $mcp_llm_model: rI.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: iI
                })
              } catch (II) {
                continue
              }
            }
          }
        }
      };
    Ux.__defaultExtensionClasses = Zr({}, Zr(Zr(Zr(Zr(Zr(Zr(Zr(Zr(Zr(Zr(Zr(Zr(Zr(Zr({}, We), Ge), je), oe), fe), se), Se), te), Te), de), ae), Oe), Ye), Re));
    const Qe = function() {
      mI.SDK_DIST_CHANNEL = "npm";
      const II = Fx[dx] = new Ux;
      return function() {
        function II() {
          II.done || (II.done = !0, Tu = !1, aE(Fx, (function(II) {
            II._dom_loaded()
          })))
        }(null == BJ ? void 0 : BJ.addEventListener) ? "complete" === BJ.readyState ? II() : zE(BJ, "DOMContentLoaded", II, {
          capture: !1
        }): lJ && SE.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), II
    }()
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);