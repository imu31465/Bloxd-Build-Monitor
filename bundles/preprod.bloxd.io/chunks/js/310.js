export const id = 310;
export const ids = [310];
export const modules = {
  43176: (II, RI, sI) => {
    sI.d(RI, {
      d: () => wO,
      g: () => Yz
    });
    const WI = "0.9.4",
      QI = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: WI
      };
    var TI = QI;
    const eI = "$early_access_features",
      gI = "$active_feature_flags",
      MI = "$feature_flag_details",
      OI = "$feature_flag_errors",
      lI = "$feature_flag_evaluated_at",
      AI = "$feature_flag_request_id",
      cI = "$minimal_flag_called_events",
      zI = "$enabled_feature_flags",
      JI = "$stored_group_properties",
      qI = "$stored_person_properties",
      XI = "$flag_call_reported",
      wI = "$flag_call_reported_session_id",
      EI = "$feature_flag_payloads",
      kI = "$override_feature_flags",
      bI = "$override_feature_flag_payloads",
      xI = "visibilitychange",
      SI = "$people_distinct_id",
      HI = "distinct_id",
      pI = "$device_id",
      vI = "$device_model",
      KI = "__alias",
      rI = "__cmpns",
      dI = "$fbc",
      jI = "$fbc_persistence",
      nI = "$fbp",
      ZI = "$fbp_persistence",
      LI = "__timers",
      CI = "$autocapture_disabled_server_side",
      FI = "$heatmaps_enabled_server_side",
      iI = "$exception_capture_enabled_server_side",
      mI = "$error_tracking_suppression_rules",
      VI = "$error_tracking_capture_extension_exceptions",
      DI = "$web_vitals_enabled_server_side",
      BI = "$dead_clicks_enabled_server_side",
      tI = "$product_tours_enabled_server_side",
      fI = "$logs_capture_enabled_server_side",
      YI = "$web_vitals_allowed_metrics",
      UI = "$session_recording_remote_config",
      GI = "$session_recording_enabled_server_side",
      uI = "$replay_sample_rate",
      NI = "$replay_override_sampling",
      aI = "$replay_override_linked_flag",
      oI = "$replay_override_url_trigger",
      PI = "$replay_override_event_trigger",
      yI = "$sesid",
      hI = "$session_is_sampled",
      IR = "$session_past_minimum_duration",
      RR = "$session_recording_url_trigger_activated_session",
      sR = "$session_recording_event_trigger_activated_session",
      WR = "$debug_first_full_snapshot_timestamp",
      QR = "$sess_rec_flush_size",
      TR = "$groups",
      eR = "$surveys",
      gR = "$surveys_loaded_at",
      MR = "$surveys_activated",
      OR = "$surveys_activated_session",
      lR = "$surveys_activated_timestamps",
      AR = "ph_product_tours",
      cR = "$product_tours_activated",
      zR = "$product_tours_activated_session",
      JR = "$conversations_widget_session_id",
      qR = "$conversations_ticket_id",
      XR = "$conversations_widget_state",
      wR = "$conversations_user_traits",
      ER = "$user_state",
      kR = "$client_session_props",
      bR = "$capture_rate_limit",
      xR = "$initial_campaign_params",
      SR = "$initial_referrer_info",
      HR = "$initial_person_info",
      pR = "$epp",
      vR = "$posthog_cookieless",
      KR = "$cookieless_mode",
      rR = "$sdk_debug_extensions_init_method",
      dR = "$sdk_debug_extensions_init_time_ms",
      jR = "$sdk_debug_recording_script_not_loaded",
      nR = "$sdk_debug_replay_stale_config",
      ZR = "$sdk_debug_replay_event_trigger_status",
      LR = "$sdk_debug_replay_linked_flag_trigger_status",
      CR = "$sdk_debug_replay_matched_recording_trigger_groups",
      FR = "$sdk_debug_replay_pending_trigger_conditions",
      iR = "$sdk_debug_replay_remote_trigger_matching_config",
      mR = "$sdk_debug_replay_trigger_groups_count",
      VR = "$sdk_debug_replay_url_trigger_status",
      DR = "$session_recording_start_reason",
      BR = "PostHog loadExternalDependency extension not found.",
      tR = "anonymous",
      fR = "identified",
      YR = "identified_only",
      UR = "beforeunload",
      GR = "$pageview",
      uR = "$pageleave",
      NR = "$identify",
      aR = "$groupidentify",
      oR = "u" > typeof window ? window : void 0,
      PR = "u" > typeof globalThis ? globalThis : oR,
      yR = null == PR ? void 0 : PR.navigator,
      hR = null == PR ? void 0 : PR.document,
      Is = null == PR ? void 0 : PR.location,
      Rs = null == PR ? void 0 : PR.fetch,
      ss = (null == PR ? void 0 : PR.XMLHttpRequest) && "withCredentials" in new PR.XMLHttpRequest ? PR.XMLHttpRequest : void 0,
      Ws = null == PR ? void 0 : PR.AbortController,
      Qs = null == PR ? void 0 : PR.CompressionStream,
      Ts = null == yR ? void 0 : yR.userAgent,
      es = "undefined" != typeof globalThis ? globalThis : oR;
    es && "undefined" == typeof self && (es.self = es), es && "undefined" == typeof File && (es.File = function() {});
    const gs = null != oR ? oR : {};
    var Ms = function(II) {
        return II.AnonymousId = "anonymous_id", II.DistinctId = "distinct_id", II.Props = "props", II.EnablePersonProcessing = "enable_person_processing", II.PersonMode = "person_mode", II.FeatureFlagDetails = "feature_flag_details", II.FeatureFlags = "feature_flags", II.FeatureFlagPayloads = "feature_flag_payloads", II.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", II.BootstrapFeatureFlags = "bootstrap_feature_flags", II.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", II.OverrideFeatureFlags = "override_feature_flags", II.Queue = "queue", II.AiQueue = "ai_queue", II.AiCaptureQueue = "ai_capture_queue", II.LogsQueue = "logs_queue", II.OptedOut = "opted_out", II.SessionId = "session_id", II.SessionStartTimestamp = "session_start_timestamp", II.SessionLastTimestamp = "session_timestamp", II.PersonProperties = "person_properties", II.GroupProperties = "group_properties", II.InstalledAppBuild = "installed_app_build", II.InstalledAppVersion = "installed_app_version", II.SessionReplay = "session_replay", II.PushRegistered = "push_registered", II.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", II.SurveyLastSeenDate = "survey_last_seen_date", II.SurveysInProgress = "surveys_in_progress", II.SurveysSeen = "surveys_seen", II.Surveys = "surveys", II.RemoteConfig = "remote_config", II.FlagsEndpointWasHit = "flags_endpoint_was_hit", II.DeviceId = "device_id", II
      }({}),
      Os = function(II) {
        return II.GZipJS = "gzip-js", II.Base64 = "base64", II
      }({});
    const ls = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      As = ["token"];

    function cs(II, RI) {
      return -1 !== II.indexOf(RI)
    }
    const zs = function(II) {
        return II.trim()
      },
      qs = function(II) {
        return II.replace(/^\$/, "")
      };

    function Xs(II) {
      var RI;
      const sI = [];
      return null !== (RI = JSON.stringify(II, (function(II, RI) {
        if ("bigint" == typeof RI) return RI.toString();
        if ("function" != typeof RI && "symbol" != typeof RI) {
          if (RI instanceof Error) return {
            name: RI.name,
            message: RI.message,
            stack: RI.stack
          };
          if (RI && "object" == typeof RI) {
            for (; sI.length > 0 && sI[sI.length - 1] !== this;) sI.pop();
            if (sI.includes(RI)) return "[Circular]";
            sI.push(RI)
          }
          return RI
        }
      }))) && void 0 !== RI ? RI : "null"
    }
    const ws = Object.prototype,
      Es = ws.hasOwnProperty,
      ks = ws.toString,
      bs = Array.isArray || function(II) {
        return "[object Array]" === ks.call(II)
      },
      xs = II => "function" == typeof II,
      Ss = II => II === Object(II) && !bs(II),
      Hs = II => {
        if (Ss(II)) {
          for (const RI in II)
            if (Es.call(II, RI)) return !1;
          return !0
        }
        return !1
      },
      ps = II => void 0 === II,
      vs = II => "[object String]" == ks.call(II),
      Ks = II => vs(II) && 0 === II.trim().length,
      rs = II => null === II,
      ds = II => ps(II) || rs(II),
      ns = II => "[object Number]" == ks.call(II) && II == II,
      Zs = II => ns(II) && II > 0,
      Ls = II => "[object Boolean]" === ks.call(II),
      Cs = II => cs(ls, II),
      Fs = II => cs(As, II);

    function is(II) {
      return null === II || "object" != typeof II
    }

    function ms(II, RI) {
      return {}.toString.call(II) === `[object ${RI}]`
    }

    function Vs(II) {
      switch ({}.toString.call(II)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return Bs(II, Error)
      }
    }

    function Ds(II) {
      return "u" > typeof Event && Bs(II, Event)
    }

    function Bs(II, RI) {
      try {
        return II instanceof RI
      } catch (II) {
        return !1
      }
    }
    const ts = [!0, "true", 1, "1", "yes"],
      fs = II => cs(ts, II),
      Ys = [!1, "false", 0, "0", "no"];

    function Us(II, RI, sI, WI, QI, TI, eI) {
      try {
        var gI = II[TI](eI),
          MI = gI.value
      } catch (II) {
        return void sI(II)
      }
      gI.done ? RI(MI) : Promise.resolve(MI).then(WI, QI)
    }

    function Gs(II) {
      return function() {
        var RI = this,
          sI = arguments;
        return new Promise((function(WI, QI) {
          var TI = II.apply(RI, sI);

          function eI(II) {
            Us(TI, WI, QI, eI, gI, "next", II)
          }

          function gI(II) {
            Us(TI, WI, QI, eI, gI, "throw", II)
          }
          eI(void 0)
        }))
      }
    }
    const us = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      Ns = new Map,
      as = function(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!II) return !1;
        const sI = function(II, RI) {
            let sI = "";
            for (let WI = 0; RI.length > WI; WI++) {
              const II = RI[WI];
              sI += II.length + ":" + II
            }
            return II.length + ":" + II + "|" + RI.length + ":" + sI
          }(II, RI),
          WI = Ns.get(sI);
        if (void 0 !== WI) return WI;
        const QI = II.toLowerCase(),
          TI = us.concat(RI).some((II => -1 !== QI.indexOf(II.toLowerCase())));
        return 256 > Ns.size || Ns.clear(), Ns.set(sI, TI), TI
      };

    function os(II, RI, sI, WI, QI) {
      return RI > sI && (WI.warn("min cannot be greater than max."), RI = sI), ns(II) ? II > sI ? (WI.warn(" cannot be  greater than max: " + sI + ". Using max value instead."), sI) : RI > II ? (WI.warn(" cannot be less than min: " + RI + ". Using min value instead."), RI) : II : (WI.warn(" must be a number. using max or fallback. max: " + sI + ", fallback: " + QI), os(null != QI ? QI : sI, RI, sI, WI))
    }
    var Ps = class {
      constructor(II) {
        this._buckets = {}, this._onBucketRateLimited = II._onBucketRateLimited, this._bucketSize = os(II.bucketSize, 0, 100, II._logger), this._refillRate = os(II.refillRate, 0, this._bucketSize, II._logger), this._refillInterval = os(II.refillInterval, 0, 864e5, II._logger)
      }
      _applyRefill(II, RI) {
        const sI = Math.floor((RI - II.lastAccess) / this._refillInterval);
        sI > 0 && (II.tokens = Math.min(II.tokens + sI * this._refillRate, this._bucketSize), II.lastAccess = II.lastAccess + sI * this._refillInterval)
      }
      consumeRateLimit(II) {
        var RI;
        const sI = Date.now(),
          WI = String(II);
        let QI = this._buckets[WI];
        return QI ? this._applyRefill(QI, sI) : (QI = {
          tokens: this._bucketSize,
          lastAccess: sI
        }, this._buckets[WI] = QI), 0 === QI.tokens || (QI.tokens--, 0 === QI.tokens && (null === (RI = this._onBucketRateLimited) || void 0 === RI || RI.call(this, II)), 0 === QI.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const ys = "Mobile",
      hs = "Android",
      IW = "Tablet",
      RW = "Android Tablet",
      sW = "iPad",
      WW = "Apple Watch",
      QW = "Safari",
      TW = "BlackBerry",
      eW = "Samsung Internet",
      gW = "Chrome",
      MW = "Chrome iOS",
      OW = "Internet Explorer",
      lW = "Internet Explorer Mobile",
      AW = "Opera",
      cW = "Microsoft Edge",
      zW = "Firefox",
      JW = "Firefox iOS",
      qW = "Nintendo",
      XW = "PlayStation",
      wW = "Xbox",
      EW = "Android Mobile",
      kW = "Mobile Safari",
      bW = "Windows",
      xW = "Windows Phone",
      SW = "Nokia",
      HW = "Ouya",
      pW = "Generic " + ys.toLowerCase(),
      vW = "Generic " + IW.toLowerCase(),
      KW = "Konqueror",
      rW = "Oculus Browser",
      dW = "Vivaldi",
      jW = "Yandex",
      nW = "Whale",
      ZW = "DuckDuckGo",
      LW = "Pale Moon",
      CW = "Waterfox",
      FW = "Brave",
      iW = "Claude",
      mW = "Codex",
      VW = "ChatGPT",
      DW = "Google Search App",
      BW = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      tW = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      fW = new RegExp(wW, "i"),
      YW = new RegExp("PlayStation \\w+", "i"),
      UW = new RegExp("Nintendo \\w+", "i"),
      GW = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      uW = {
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
      NW = function(II, RI, sI, WI) {
        RI = RI || "";
        const QI = function(II) {
          return (null == II ? void 0 : II.brave) ? FW : null
        }(sI);
        return QI || ((null == WI ? void 0 : WI.detectGoogleSearchApp) && cs(II, "GSA/") ? DW : cs(II, " OPR/") && cs(II, "Mini") ? "Opera Mini" : cs(II, " OPR/") ? AW : GW.test(II) ? TW : cs(II, "IEMobile") || cs(II, "WPDesktop") ? lW : cs(II, "OculusBrowser") ? rW : cs(II, "SamsungBrowser") ? eW : cs(II, "Edge") || cs(II, "Edg/") ? cW : cs(II, "Vivaldi/") ? dW : cs(II, "YaBrowser/") ? jW : cs(II, "Whale/") ? nW : cs(II, "DuckDuckGo/") || cs(II, "Ddg/") ? ZW : cs(II, "Claude/") ? iW : cs(II, "Codex/") ? mW : cs(II, "ChatGPT/") ? VW : cs(II, "FBIOS") ? "Facebook Mobile" : cs(II, "UCWEB") || cs(II, "UCBrowser") ? "UC Browser" : cs(II, "CriOS") ? MW : cs(II, "CrMo") || cs(II, gW) ? gW : cs(II, hs) && cs(II, QW) ? EW : cs(II, "FxiOS") ? JW : cs(II.toLowerCase(), KW.toLowerCase()) ? KW : cs(II, "Brave/") ? FW : ((II, RI) => RI && cs(RI, "Apple") || function(II) {
          return cs(II, QW) && !cs(II, gW) && !cs(II, hs)
        }(II))(II, RI) ? cs(II, ys) ? kW : QW : cs(II, "PaleMoon/") ? LW : cs(II, "Waterfox/") ? CW : cs(II, zW) ? zW : cs(II, "MSIE") || cs(II, "Trident/") ? OW : cs(II, "Gecko") ? zW : "")
      },
      aW = {
        [lW]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [cW]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [gW]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [MW]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [QW]: [BW],
        [kW]: [BW],
        [AW]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [zW]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [JW]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [KW]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [TW]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), BW],
        [EW]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [eW]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [rW]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [dW]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [jW]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [nW]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [FW]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [iW]: [tW],
        [mW]: [tW],
        [VW]: [tW],
        [ZW]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [LW]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [CW]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [DW]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [OW]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      oW = function(II, RI, sI, WI) {
        const QI = NW(II, RI, sI, WI),
          TI = aW[QI];
        if (ps(TI)) return null;
        for (let eI = 0; TI.length > eI; eI++) {
          const RI = II.match(TI[eI]);
          if (RI) return parseFloat(RI[RI.length - 2])
        }
        return null
      },
      PW = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), II => [wW, II && II[1] || ""]],
        [new RegExp(qW, "i"), [qW, ""]],
        [new RegExp(XW, "i"), [XW, ""]],
        [GW, [TW, ""]],
        [new RegExp(bW, "i"), (II, RI) => {
          if (/Phone/.test(RI) || /WPDesktop/.test(RI)) return [xW, ""];
          if (new RegExp(ys).test(RI) && !/IEMobile\b/.test(RI)) return ["Windows Mobile", ""];
          const sI = /Windows NT ([0-9.]+)/i.exec(RI);
          if (sI && sI[1]) {
            let II = uW[sI[1]] || "";
            return /arm/i.test(RI) && (II = "RT"), [bW, II]
          }
          return [bW, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, II => II && II[3] ? ["iOS", [II[3], II[4], II[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, II => {
          let RI = "";
          return II && II.length >= 3 && (RI = ps(II[2]) ? II[3] : II[2]), ["watchOS", RI]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), II => II && II[2] ? [hs, [II[2], II[3], II[4] || "0"].join(".")] : [hs, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, II => {
          const RI = ["Mac OS X", ""];
          return II && II[1] && (RI[1] = [II[1], II[2], II[3] || "0"].join(".")), RI
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      yW = function(II) {
        for (let RI = 0; PW.length > RI; RI++) {
          const [sI, WI] = PW[RI], QI = sI.exec(II), TI = QI && (xs(WI) ? WI(QI, II) : WI);
          if (TI) return TI
        }
        return ["", ""]
      },
      hW = function(II) {
        return UW.test(II) ? qW : YW.test(II) ? XW : fW.test(II) ? wW : new RegExp(HW, "i").test(II) ? HW : new RegExp("(Windows Phone|WPDesktop)", "i").test(II) ? xW : /iPad/.test(II) ? sW : /iPod/.test(II) ? "iPod Touch" : /iPhone/.test(II) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(II) ? WW : GW.test(II) ? TW : /(kobo)\s(ereader|touch)/i.test(II) ? "Kobo" : new RegExp(SW, "i").test(II) ? SW : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(II) || /(kf[a-z]+)( bui|\)).+silk\//i.test(II) ? "Kindle Fire" : /(Android|ZTE)/i.test(II) ? new RegExp(ys).test(II) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(II) || /pixel[\daxl ]{1,6}/i.test(II) && !/pixel c/i.test(II) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(II) || /lmy47v/i.test(II) && !/QTAQZ3/i.test(II) ? hs : RW : new RegExp("(pda|Mobile)", "i").test(II) ? pW : new RegExp(IW, "i").test(II) && !new RegExp("Tablet pc", "i").test(II) ? vW : ""
      },
      IQ = function(II, RI) {
        var sI;
        const WI = hW(II);
        return WI === sW || WI === RW || "Kobo" === WI || "Kindle Fire" === WI || WI === vW ? IW : WI === qW || WI === wW || WI === XW || WI === HW ? "Console" : WI === WW ? "Wearable" : WI ? ys : "Android" === (null == RI ? void 0 : RI.userAgentDataPlatform) && (null !== (sI = null == RI ? void 0 : RI.maxTouchPoints) && void 0 !== sI ? sI : 0) > 0 ? 600 > Math.min(null !== (QI = null == RI ? void 0 : RI.screenWidth) && void 0 !== QI ? QI : 0, null !== (TI = null == RI ? void 0 : RI.screenHeight) && void 0 !== TI ? TI : 0) / (null !== (eI = null == RI ? void 0 : RI.devicePixelRatio) && void 0 !== eI ? eI : 1) ? ys : IW : "Desktop";
        var QI, TI, eI
      },
      RQ = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      sQ = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", RQ],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", RQ],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", RQ],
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
      WQ = "[Truncated]",
      QQ = "[Unserializable]";

    function TQ(II) {
      let RI = "";
      for (let sI = 0; II.length > sI; sI++) {
        const WI = II.charCodeAt(sI);
        if (55296 > WI || WI > 56319) RI += 56320 > WI || WI > 57343 ? II[sI] : "\ufffd";
        else {
          const WI = II.charCodeAt(sI + 1);
          56320 > WI || WI > 57343 ? RI += "\ufffd" : (RI += II[sI] + II[sI + 1], sI++)
        }
      }
      return RI
    }

    function eQ(II, RI) {
      if (!RI) return II;
      let sI = [];
      try {
        sI = Object.keys(RI)
      } catch (II) {
        sI = []
      }
      for (const WI of sI) {
        let sI;
        try {
          sI = RI[WI]
        } catch (II) {
          sI = QQ
        }
        Object.defineProperty(II, WI, {
          value: sI,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return II
    }
    Date, Date;
    const gQ = 3e5;
    var MQ = class {
      record(II) {
        if ("too-large" === II.kind) return;
        if ("retry-later" !== II.kind) return void this.reset();
        if (!II.retryAfterMs) return;
        const RI = this.isOpen(),
          sI = Date.now(),
          WI = Math.min(II.retryAfterMs, gQ);
        if (!RI) return this._installedAt = sI, void(this._until = sI + WI);
        this._until = Math.max(this._until, Math.min(sI + WI, this._installedAt + gQ))
      }
      remainingMs() {
        const II = Date.now();
        if (this._installedAt - 5e3 > II) return this.reset(), 0;
        const RI = Math.min(gQ, Math.max(0, this._until - II));
        return 0 === RI && this.reset(), RI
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
    const OQ = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function lQ(II, RI) {
      return "string" == typeof(sI = II) && OQ.test(sI) ? II : RI();
      var sI
    }

    function AQ(II, RI) {
      const sI = new Error(RI);
      try {
        Object.defineProperty(sI, "name", {
          value: II,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (II) {}
      return sI
    }

    function cQ(II) {
      return II ? II.split("#")[0] : II
    }

    function zQ(II) {
      try {
        return II()
      } catch (II) {
        return
      }
    }

    function JQ(II, RI) {
      const sI = setTimeout(II, RI);
      return null != sI && sI.unref && (null == sI || sI.unref()), sI
    }

    function qQ(II, RI, sI) {
      return XQ.apply(this, arguments)
    }

    function XQ() {
      return (XQ = Gs((function*(II, RI, sI) {
        let WI;
        try {
          return yield Promise.race([II, new Promise(((II, QI) => {
            WI = JQ((() => {
              try {
                null == sI || sI(), II()
              } catch (II) {
                QI(II)
              }
            }), RI)
          }))])
        } finally {
          clearTimeout(WI)
        }
      }))).apply(this, arguments)
    }

    function wQ(II) {
      return wQ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, wQ(II)
    }

    function EQ(II, RI, sI) {
      return (RI = function(II) {
        var RI = function(II) {
          if ("object" != wQ(II) || !II) return II;
          var RI = II[Symbol.toPrimitive];
          if (void 0 !== RI) {
            var sI = RI.call(II, "string");
            if ("object" != wQ(sI)) return sI;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(II)
        }(II);
        return "symbol" == wQ(RI) ? RI : RI + ""
      }(RI)) in II ? Object.defineProperty(II, RI, {
        value: sI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[RI] = sI, II
    }

    function kQ(II, RI) {
      var sI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var WI = Object.getOwnPropertySymbols(II);
        RI && (WI = WI.filter((function(RI) {
          return Object.getOwnPropertyDescriptor(II, RI).enumerable
        }))), sI.push.apply(sI, WI)
      }
      return sI
    }

    function bQ(II) {
      for (var RI = 1; arguments.length > RI; RI++) {
        var sI = null != arguments[RI] ? arguments[RI] : {};
        RI % 2 ? kQ(Object(sI), !0).forEach((function(RI) {
          EQ(II, RI, sI[RI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(sI)) : kQ(Object(sI)).forEach((function(RI) {
          Object.defineProperty(II, RI, Object.getOwnPropertyDescriptor(sI, RI))
        }))
      }
      return II
    }
    let xQ, SQ, HQ, pQ;

    function vQ(II) {
      var RI;
      const sI = globalThis._posthogChunkIds,
        WI = globalThis._debugIds;
      if (!sI && !WI) return;
      const QI = sI ? Object.keys(sI) : [],
        TI = WI ? Object.keys(WI) : [];
      if (pQ && KQ(sI, QI, SQ) && KQ(WI, TI, HQ)) return pQ;
      SQ = sI ? bQ({}, sI) : void 0, HQ = WI ? bQ({}, WI) : void 0, pQ = {}, null !== (RI = xQ) && void 0 !== RI || (xQ = {});
      const eI = (RI, sI) => {
        for (const QI of RI) {
          const RI = sI[QI];
          if (!RI) continue;
          const TI = null == xQ ? void 0 : xQ[QI];
          if (TI) {
            pQ[TI] = RI;
            continue
          }
          const eI = II(QI);
          for (let II = eI.length - 1; II >= 0; II--) {
            var WI;
            const sI = null === (WI = eI[II]) || void 0 === WI ? void 0 : WI.filename;
            if (sI) {
              pQ[sI] = RI, xQ[QI] = sI;
              break
            }
          }
        }
      };
      return WI && eI(TI, WI), sI && eI(QI, sI), pQ
    }

    function KQ(II, RI, sI) {
      return II && sI ? RI.length === Object.keys(sI).length && RI.every((RI => II[RI] === sI[RI])) : II === sI
    }
    var rQ = class {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = II, this.stackParser = RI, this.modifiers = sI
      }
      buildFromUnknown(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const sI = RI && RI.mechanism || {
            handled: !0,
            type: "generic"
          },
          WI = this.buildCoercingContext(sI, RI, 0).apply(II),
          QI = this.buildParsingContext(RI),
          TI = this.parseStacktrace(WI, QI);
        return {
          $exception_list: this.convertToExceptionList(TI, sI),
          $exception_level: "error"
        }
      }
      modifyFrames(II) {
        var RI = this;
        return Gs((function*() {
          for (const sI of II) sI.stacktrace && sI.stacktrace.frames && bs(sI.stacktrace.frames) && (sI.stacktrace.frames = yield RI.applyModifiers(sI.stacktrace.frames));
          return II
        }))()
      }
      coerceFallback(II) {
        var RI;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (RI = II.syntheticException) || void 0 === RI ? void 0 : RI.stack,
          synthetic: !0
        }
      }
      parseStacktrace(II, RI) {
        var sI;
        let WI, QI;
        if (null != II.cause && (WI = this.parseStacktrace(II.cause, RI)), "" != II.stack && null != II.stack) try {
          QI = this.applyChunkIds(this.stackParser(II.stack, II.synthetic ? RI.skipFirstLines : 0), RI.chunkIdMap)
        } catch (II) {}
        return bQ(bQ({}, II), {}, {
          cause: WI,
          stack: QI,
          errors: null === (sI = II.errors) || void 0 === sI ? void 0 : sI.map((II => this.parseStacktrace(II, RI)))
        })
      }
      applyChunkIds(II, RI) {
        return II.map((II => (II.filename && RI && (II.chunk_id = RI[II.filename]), II)))
      }
      applyCoercers(II, RI) {
        for (const sI of this.coercers)
          if (sI.match(II)) return sI.coerce(II, RI);
        return this.coerceFallback(RI)
      }
      applyModifiers(II) {
        var RI = this;
        return Gs((function*() {
          let sI = II;
          for (const II of RI.modifiers) sI = yield II(sI);
          return sI
        }))()
      }
      convertToExceptionList(II, RI) {
        const sI = [],
          WI = (II, QI, TI) => {
            var eI;
            const gI = sI.length,
              MI = void 0 === QI ? bQ(bQ({
                type: "string" == typeof RI.type && RI.type.length > 0 ? RI.type : "generic"
              }, "boolean" == typeof RI.handled ? {
                handled: RI.handled
              } : void 0 === RI.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof RI.synthetic ? RI.synthetic : II.synthetic,
                exception_id: gI
              }) : {
                type: "chained",
                source: TI,
                synthetic: II.synthetic,
                exception_id: gI,
                parent_id: QI
              },
              OI = {
                type: II.type,
                value: II.value,
                mechanism: MI
              };
            II.stack && (OI.stacktrace = {
              type: "raw",
              frames: II.stack
            }), sI.push(OI), II.cause && WI(II.cause, gI, "cause");
            for (const RI of null !== (eI = II.errors) && void 0 !== eI ? eI : []) WI(RI, gI, "member")
          };
        return WI(II), sI
      }
      buildParsingContext(II) {
        var RI;
        return {
          chunkIdMap: vQ(this.stackParser),
          skipFirstLines: null !== (RI = II.skipFirstLines) && void 0 !== RI ? RI : 1
        }
      }
      getAggregateErrors(II) {
        try {
          if (Vs(II)) {
            let sI = Object.getPrototypeOf(II);
            for (let WI = 0; sI && 100 > WI; WI++) {
              var RI;
              const WI = null === (RI = Object.getOwnPropertyDescriptor(sI, "constructor")) || void 0 === RI ? void 0 : RI.value;
              if ("function" == typeof WI && "AggregateError" === WI.name) {
                const RI = II.errors;
                return bs(RI) ? RI : void 0
              }
              sI = Object.getPrototypeOf(sI)
            }
          }
        } catch (II) {}
      }
      buildCoercingContext(II, RI) {
        var sI = this;
        let WI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          QI = 0,
          TI = 0,
          eI = !1;
        const gI = new Set,
          MI = [],
          OI = {},
          lI = function(II, RI) {
            let WI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const lI = AI(RI, WI),
              cI = lI.apply;
            if (lI.apply = RI => {
                MI.push(II);
                try {
                  return cI(RI)
                } finally {
                  MI.pop()
                }
              }, WI > 4 || WI > 0 && -1 !== MI.indexOf(II)) return sI.coerceFallback(lI);
            const zI = "object" == typeof II && null !== II || "function" == typeof II;
            if (0 === WI && QI >= 50 || zI && gI.has(II)) return;
            zI && gI.add(II), 0 === WI && QI++;
            const JI = sI.getAggregateErrors(II);
            let qI, XI;
            eI || (eI = !!JI);
            try {
              if (qI = sI.applyCoercers(II, lI), !qI) throw OI
            } catch (II) {
              if (II === OI) return void(0 === WI && QI--);
              if (!eI) throw II;
              qI = sI.coerceFallback(lI)
            }
            if (!JI || QI >= 50) return qI;
            try {
              XI = JI.length
            } catch (II) {
              return qI
            }
            if (!Number.isInteger(XI) || 0 > XI || XI > 4294967295) return qI;
            const wI = [];
            for (let eI = 0; 50 > QI && 1e3 > TI && XI > eI; eI++) {
              let WI;
              TI++;
              try {
                WI = lI.next(JI[eI])
              } catch (II) {
                QI++, WI = sI.coerceFallback(AI(RI + 1))
              }
              WI && wI.push(WI)
            }
            return bQ(bQ({}, qI), {}, {
              errors: wI
            })
          },
          AI = function(sI) {
            let WI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return bQ(bQ({}, RI), {}, {
              syntheticException: 0 == sI ? RI.syntheticException : void 0,
              mechanism: 0 == sI ? II : {},
              apply(II) {
                const RI = lI(II, sI, WI + 1);
                if (!RI) throw OI;
                return RI
              },
              next: II => lI(II, sI + 1)
            })
          },
          cI = AI(WI);
        return bQ(bQ({}, cI), {}, {
          apply: II => {
            var RI;
            return null !== (RI = lI(II, WI)) && void 0 !== RI ? RI : this.coerceFallback(cI)
          }
        })
      }
    };
    const dQ = /^([a-z][a-z0-9.+-]+):/i,
      jQ = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function nQ(II) {
      if (!II || "<anonymous>" === II) return !1;
      const RI = dQ.exec(II);
      return !RI || jQ.includes(RI[1].toLowerCase())
    }

    function ZQ(II, RI, sI, WI, QI) {
      const TI = {
        platform: II,
        filename: RI,
        function: "<anonymous>" === sI ? "?" : sI,
        in_app: nQ(RI)
      };
      return ps(WI) || (TI.lineno = WI), ps(QI) || (TI.colno = QI), TI
    }
    const LQ = (II, RI) => {
        const sI = -1 !== II.indexOf("safari-extension"),
          WI = -1 !== II.indexOf("safari-web-extension");
        return sI || WI ? [-1 !== II.indexOf("@") ? II.split("@")[0] : "?", sI ? `safari-extension:${RI}` : `safari-web-extension:${RI}`] : [II, RI]
      },
      CQ = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      FQ = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      iQ = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      mQ = (II, RI) => {
        const sI = CQ.exec(II);
        if (sI) {
          const [, II, WI, QI] = sI;
          return ZQ(RI, II, "?", +WI, +QI)
        }
        const WI = FQ.exec(II);
        if (WI) {
          if (WI[2] && 0 === WI[2].indexOf("eval")) {
            const II = iQ.exec(WI[2]);
            II && (WI[2] = II[1], WI[3] = II[2], WI[4] = II[3])
          }
          const [II, sI] = LQ(WI[1] || "?", WI[2]);
          return ZQ(RI, sI, II, WI[3] ? +WI[3] : void 0, WI[4] ? +WI[4] : void 0)
        }
      },
      VQ = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      DQ = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      BQ = (II, RI) => {
        const sI = VQ.exec(II);
        if (sI) {
          if (sI[3] && sI[3].indexOf(" > eval") > -1) {
            const II = DQ.exec(sI[3]);
            II && (sI[1] = sI[1] || "eval", sI[3] = II[1], sI[4] = II[2], sI[5] = "")
          }
          let II = sI[3],
            WI = sI[1] || "?";
          return [WI, II] = LQ(WI, II), ZQ(RI, II, WI, sI[4] ? +sI[4] : void 0, sI[5] ? +sI[5] : void 0)
        }
      },
      tQ = /\(error: (.*)\)/;

    function fQ(II, RI) {
      return II.filename === RI.filename && II.function === RI.function && II.module === RI.module && II.lineno === RI.lineno && II.colno === RI.colno
    }

    function YQ(II) {
      for (let RI = 1; 10 >= RI; RI++) {
        const sI = II.length - 2 * RI;
        if (0 > sI) break;
        let WI = !0;
        for (let QI = 0; RI > QI; QI++)
          if (!fQ(II[sI + QI], II[sI + RI + QI])) {
            WI = !1;
            break
          } if (WI) {
          for (let WI = 0; RI > WI; WI++) II[sI + WI] = II[sI + RI + WI];
          return II.length = sI + RI, {
            start: sI,
            length: RI
          }
        }
      }
    }

    function UQ(II, RI) {
      const sI = RI.start + RI.length,
        WI = uQ(II, RI);
      WI && II.splice(sI + WI === II.length ? sI : RI.start, WI)
    }

    function GQ(II, RI) {
      let sI = RI.start;
      for (; sI > 0 && fQ(II[sI - 1], II[sI - 1 + RI.length]);) sI--;
      return RI.start - sI
    }

    function uQ(II, RI) {
      const sI = RI.start + RI.length;
      let WI = sI;
      for (; II.length > WI && fQ(II[WI], II[WI - RI.length]);) WI++;
      return WI - sI
    }

    function NQ(II, RI) {
      const sI = RI[0];
      let WI = II.length - (sI ? GQ(II, sI) : 0);
      for (const QI of RI) WI -= uQ(II, QI);
      return WI
    }

    function aQ(II, RI, sI) {
      for (let WI = 0; II.length > WI; WI++) {
        const QI = II[(RI + WI) % II.length],
          TI = II[(sI + WI) % II.length];
        if (QI !== TI) return TI > QI
      }
      return !1
    }
    var oQ = class {
        match(II) {
          return this.isDOMException(II) || this.isDOMError(II)
        }
        coerce(II, RI) {
          const sI = vs(II.stack);
          return {
            type: this.getType(II),
            value: this.getValue(II),
            stack: sI ? II.stack : void 0,
            cause: II.cause ? RI.next(II.cause) : void 0,
            synthetic: !1
          }
        }
        getType(II) {
          return this.isDOMError(II) ? "DOMError" : "DOMException"
        }
        getValue(II) {
          const RI = II.name || (this.isDOMError(II) ? "DOMError" : "DOMException");
          return II.message ? `${RI}: ${II.message}` : RI
        }
        isDOMException(II) {
          return ms(II, "DOMException")
        }
        isDOMError(II) {
          return ms(II, "DOMError")
        }
      },
      PQ = class {
        match(II) {
          return Vs(II)
        }
        coerce(II, RI) {
          var sI;
          const WI = this.getStack(II),
            QI = void 0 === WI ? null === (sI = RI.syntheticException) || void 0 === sI ? void 0 : sI.stack : void 0,
            TI = !!QI;
          return {
            type: this.getType(II),
            value: this.getMessage(II, RI),
            stack: null != WI ? WI : QI,
            cause: II.cause ? RI.next(II.cause) : void 0,
            synthetic: TI
          }
        }
        getType(II) {
          return II.name || II.constructor.name
        }
        getMessage(II, RI) {
          const sI = II.message;
          return String(sI.error && "string" == typeof sI.error.message ? sI.error.message : sI)
        }
        getStack(II) {
          try {
            const RI = II.stacktrace;
            if ("string" == typeof RI && RI.length > 0) return RI;
            const sI = II.stack;
            return "string" == typeof sI && sI.length > 0 ? sI : void 0
          } catch (II) {
            return
          }
        }
      },
      yQ = class {
        match(II) {
          return !!ms(II, "ErrorEvent") && (null != II.error || this._hasUsableMessage(II))
        }
        coerce(II, RI) {
          var sI;
          if (null != II.error) return RI.apply(II.error);
          const WI = RI.apply(II.message);
          return bQ(bQ({}, WI), {}, {
            stack: null !== (sI = this._buildLocationStack(II)) && void 0 !== sI ? sI : WI.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(II) {
          return vs(II.message) && II.message.length > 0
        }
        _buildLocationStack(II) {
          var RI, sI;
          const WI = II,
            QI = null !== (RI = WI.lineno) && void 0 !== RI ? RI : 0,
            TI = null !== (sI = WI.colno) && void 0 !== sI ? sI : 0;
          if (vs(WI.filename) && 0 !== WI.filename.length && 0 !== QI) return `Error\n    at ${WI.filename}:${QI}:${TI}`
        }
      };
    const hQ = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var IT = class {
      match(II) {
        return "string" == typeof II
      }
      coerce(II, RI) {
        var sI;
        const [WI, QI] = this.getInfos(II);
        return {
          type: null != WI ? WI : "Error",
          value: null != QI ? QI : II,
          stack: null === (sI = RI.syntheticException) || void 0 === sI ? void 0 : sI.stack,
          synthetic: !0
        }
      }
      getInfos(II) {
        let RI = "Error",
          sI = II;
        const WI = II.match(hQ);
        return WI && (RI = WI[1], sI = WI[2]), [RI, sI]
      }
    };
    const RT = ["fatal", "error", "warning", "log", "info", "debug"];

    function sT(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const sI = Object.keys(II);
      if (sI.sort(), !sI.length) return "[object has no keys]";
      for (let WI = sI.length; WI > 0; WI--) {
        const II = sI.slice(0, WI).join(", ");
        if (RI >= II.length) return WI === sI.length ? II : II.length > RI ? `${II.slice(0,RI)}...` : II
      }
      return ""
    }
    var WT = class {
        match(II) {
          return "object" == typeof II && null !== II
        }
        coerce(II, RI) {
          var sI, WI;
          const QI = this.getErrorPropertyFromObject(II);
          return QI ? RI.apply(QI) : {
            type: this.getType(II),
            value: this.getValue(II),
            stack: null !== (sI = this.getStack(II)) && void 0 !== sI ? sI : null === (WI = RI.syntheticException) || void 0 === WI ? void 0 : WI.stack,
            level: this.isSeverityLevel(II.level) ? II.level : "error",
            synthetic: !0
          }
        }
        getType(II) {
          if (Ds(II)) return II.constructor.name;
          const RI = "name" in II ? II.name : void 0;
          return vs(RI) && !Ks(RI) ? RI : "Error"
        }
        getValue(II) {
          if ("name" in II && "string" == typeof II.name) {
            let RI = `'${II.name}' captured as exception`;
            return "message" in II && "string" == typeof II.message && (RI += ` with message: '${II.message}'`), RI
          }
          if ("message" in II && "string" == typeof II.message) return II.message;
          const RI = this.getObjectClassName(II);
          return `${RI&&"Object"!==RI?`'${RI}'`:"Object"} captured as exception with keys: ${sT(II)}`
        }
        isSeverityLevel(II) {
          return vs(II) && !Ks(II) && RT.indexOf(II) >= 0
        }
        getStack(II) {
          try {
            return vs(II.stacktrace) && II.stacktrace.length > 0 ? II.stacktrace : vs(II.stack) && II.stack.length > 0 ? II.stack : void 0
          } catch (II) {
            return
          }
        }
        getErrorPropertyFromObject(II) {
          for (const RI in II)
            if ({}.hasOwnProperty.call(II, RI)) {
              const sI = II[RI];
              if (Vs(sI)) return sI
            }
        }
        getObjectClassName(II) {
          try {
            const RI = Object.getPrototypeOf(II);
            return RI ? RI.constructor.name : void 0
          } catch (II) {
            return
          }
        }
      },
      QT = class {
        match(II) {
          return Ds(II)
        }
        coerce(II, RI) {
          var sI;
          const WI = II.constructor.name;
          return {
            type: WI,
            value: `${WI} captured as exception with keys: ${sT(II)}`,
            stack: null === (sI = RI.syntheticException) || void 0 === sI ? void 0 : sI.stack,
            synthetic: !0
          }
        }
      },
      TT = class {
        match(II) {
          return is(II)
        }
        coerce(II, RI) {
          var sI;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(II)}`,
            stack: null === (sI = RI.syntheticException) || void 0 === sI ? void 0 : sI.stack,
            synthetic: !0
          }
        }
      },
      eT = class {
        match(II) {
          return ms(II, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(II)
        }
        isCustomEventWrappingRejection(II) {
          if (!Ds(II)) return !1;
          try {
            const RI = II.detail;
            return null != RI && "object" == typeof RI && "reason" in RI
          } catch (II) {
            return !1
          }
        }
        coerce(II, RI) {
          var sI;
          const WI = this.getUnhandledRejectionReason(II);
          return is(WI) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(WI)}`,
            stack: null === (sI = RI.syntheticException) || void 0 === sI ? void 0 : sI.stack,
            synthetic: !0
          } : RI.apply(WI)
        }
        getUnhandledRejectionReason(II) {
          try {
            if ("reason" in II) return II.reason;
            if ("detail" in II && null != II.detail && "object" == typeof II.detail && "reason" in II.detail) return II.detail.reason
          } catch (II) {}
          return II
        }
      };
    const gT = "$message",
      MT = "$timestamp",
      OT = new Set([gT, MT]),
      lT = {
        enabled: !0,
        max_bytes: 32768
      };

    function AT(II) {
      var RI;
      return II ? {
        enabled: null !== (RI = II.enabled) && void 0 !== RI ? RI : lT.enabled,
        max_bytes: zT(II.max_bytes, lT.max_bytes)
      } : bQ({}, lT)
    }
    var cT = class {
      constructor(II) {
        this._entries = [], this._totalBytes = 0, this._config = AT(II)
      }
      setConfig(II) {
        this._config = AT(II), this._trimToMaxBytes()
      }
      add(II) {
        const RI = function(II) {
          let RI;
          try {
            RI = Xs(II)
          } catch (II) {
            return
          }
          try {
            const II = JSON.parse(RI);
            if (!Ss(II)) return;
            const sI = II,
              WI = sI[gT],
              QI = sI[MT];
            if (!vs(WI) || 0 === WI.trim().length) return;
            if (!vs(QI) && !ns(QI)) return;
            return {
              step: sI,
              json: RI
            }
          } catch (II) {
            return
          }
        }(II);
        if (!RI) return;
        const sI = function(II) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(II).length;
          const RI = encodeURIComponent(II);
          let sI = 0;
          for (let WI = 0; RI.length > WI; WI++) "%" === RI[WI] ? (sI += 1, WI += 2) : sI += 1;
          return sI
        }(RI.json);
        sI > this._config.max_bytes || (this._entries.push({
          step: RI.step,
          bytes: sI
        }), this._totalBytes += sI, this._trimToMaxBytes())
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

    function zT(II, RI) {
      if (!ns(II) || 1 / 0 === II || -1 / 0 === II) return RI;
      const sI = Math.floor(II);
      return 0 > sI ? RI : sI
    }
    const JT = II => {
      if ("string" != typeof II) return II;
      try {
        return JSON.parse(II)
      } catch (QI) {
        return II
      }
    };

    function qT(II) {
      return "string" == typeof II || II
    }

    function XT(II) {
      return "string" == typeof II ? II : void 0
    }
    const wT = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      ET = "NativeGzipValidationError",
      kT = II => II.length >= 2 && 31 === II[0] && 139 === II[1],
      bT = (II, RI) => II === Os.GZipJS || RI === Os.GZipJS || "gzip" === RI,
      xT = II => !(!II || "object" != typeof II) && "NotReadableError" === ("name" in II ? String(II.name) : "");
    let ST;
    const HT = II => {
        throw AQ(ET, `Native gzip produced invalid output: ${II}`)
      },
      pT = (vT = Gs((function*(II, RI) {
        18 > II.size && HT("too-short");
        const sI = new Uint8Array(yield II.slice(0, 10).arrayBuffer());
        kT(sI) && 8 === sI[2] || HT("invalid-header");
        const WI = new DataView(yield II.slice(II.size - 8).arrayBuffer());
        WI.getUint32(0, !0) !== (II => {
          const RI = (() => {
            if (ST) return ST;
            ST = [];
            for (let II = 0; 256 > II; II++) {
              let RI = II;
              for (let II = 0; 8 > II; II++) RI = 1 & RI ? 3988292384 ^ RI >>> 1 : RI >>> 1;
              ST[II] = RI >>> 0
            }
            return ST
          })();
          let sI = 4294967295;
          for (let WI = 0; II.length > WI; WI++) sI = RI[255 & (sI ^ II[WI])] ^ sI >>> 8;
          return (4294967295 ^ sI) >>> 0
        })(RI) && HT("invalid-crc");
        const QI = RI.length >>> 0;
        WI.getUint32(4, !0) !== QI && HT("invalid-size")
      })), function(II, RI) {
        return vT.apply(this, arguments)
      });
    var vT;

    function KT() {
      return KT = Gs((function*(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          sI = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const RI = (new TextEncoder).encode(II),
            sI = new globalThis.CompressionStream("gzip"),
            QI = sI.writable.getWriter(),
            TI = QI.write(RI).then((() => QI.close())).catch((WI = Gs((function*(II) {
              try {
                yield QI.abort(II)
              } catch (II) {}
              throw II
            })), function(II) {
              return WI.apply(this, arguments)
            })),
            eI = new Response(sI.readable).blob(),
            [gI] = yield Promise.all([eI, TI]);
          return yield pT(gI, RI), gI
        } catch (II) {
          if (null == sI ? void 0 : sI.rethrow) throw II;
          return RI && console.error("Failed to gzip compress data", II), null
        }
        var WI
      })), KT.apply(this, arguments)
    }

    function rT(II, RI) {
      if (null == II) return {};
      var sI, WI, QI = function(II, RI) {
        if (null == II) return {};
        var sI = {};
        for (var WI in II)
          if ({}.hasOwnProperty.call(II, WI)) {
            if (RI.includes(WI)) continue;
            sI[WI] = II[WI]
          } return sI
      }(II, RI);
      if (Object.getOwnPropertySymbols) {
        var TI = Object.getOwnPropertySymbols(II);
        for (WI = 0; TI.length > WI; WI++) RI.includes(sI = TI[WI]) || {}.propertyIsEnumerable.call(II, sI) && (QI[sI] = II[sI])
      }
      return QI
    }
    const dT = "[redacted]",
      jT = /^[A-Za-z0-9+/\n\r]+=*$/,
      nT = /^[A-Za-z0-9_-]+={0,2}$/,
      ZT = /[-_]/,
      LT = /^data:[^,\s]*;base64,/i,
      CT = /^[A-Za-z0-9+/_-]+={0,2}$/,
      FT = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      iT = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      mT = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      VT = /[\s<>"]/,
      DT = new RegExp(mT.source, "i"),
      BT = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      tT = new RegExp(`^${BT.source}`, "i"),
      fT = new RegExp(BT.source, "gi"),
      YT = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      UT = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      GT = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      uT = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      NT = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      aT = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      oT = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      PT = /\b\d(?:[ ./-]?\d){12,}\b/g,
      yT = /\d+/g,
      hT = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      Ie = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function Re(II) {
      return function(II) {
        return iT.test(II)
      }(II) || YT.test(II) || UT.test(II)
    }

    function se(II) {
      return II.split("&", 129).length > 128
    }

    function We(II, RI, sI) {
      return Re(II) || RI.includes(";") && function(II) {
        return II.split(";").some((II => Re(II.split("=", 1)[0])))
      }(RI) ? dT : DT.test(RI) ? sI ? Oe(RI, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : dT : RI
    }

    function Qe(II, RI) {
      const sI = new URLSearchParams;
      let WI = !1,
        QI = !1;
      for (const [TI, eI] of new URLSearchParams(II)) {
        const II = le(TI),
          gI = le(eI);
        WI || (WI = II !== TI || gI !== eI);
        const MI = We(II, gI, RI);
        WI || (WI = MI !== gI), QI = Re(II) || MI !== gI, sI.append(II, MI)
      }
      return {
        changed: WI,
        lastFieldSensitive: QI,
        serialized: sI.toString()
      }
    }

    function Te(II, RI) {
      if (!II.includes("=")) return {
        value: ee(II, RI),
        lastFieldSensitive: !1
      };
      const sI = Qe(II, RI);
      return {
        value: sI.changed ? sI.serialized : II,
        lastFieldSensitive: sI.lastFieldSensitive
      }
    }

    function ee(II, RI) {
      return RI ? Oe(II, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : DT.test(II) ? dT : II
    }

    function ge(II, RI, sI) {
      return "#" === II ? !RI.fragment && (RI.fragment = !0) : "?" === II && (RI.fragment ? "=" !== sI && !RI.fragmentQuery && (RI.fragmentQuery = !0) : !RI.query && (RI.query = !0))
    }

    function Me(II, RI) {
      var sI;
      if (II.length > 8192 && tT.test(II)) return dT;
      const {
        address: WI,
        suffix: QI
      } = RI.stripPunctuation ? function(II) {
        let RI = II.length;
        for (; RI > 0 && ".,;:!?)]}'".includes(II[RI - 1]);) RI--;
        return {
          address: II.slice(0, RI),
          suffix: II.slice(RI)
        }
      }(II) : {
        address: II,
        suffix: ""
      };
      let TI;
      try {
        TI = new URL(WI)
      } catch (II) {
        return dT + QI
      }
      const eI = TI.search.slice(1),
        gI = "" !== TI.hash,
        MI = function(II) {
          const RI = II.slice(1),
            sI = RI.indexOf("?");
          return 0 > sI ? {
            head: RI,
            tail: null
          } : {
            head: RI.slice(0, sI),
            tail: RI.slice(sI + 1)
          }
        }(TI.hash);
      if (se(eI) || se(MI.head) || se(null !== (sI = MI.tail) && void 0 !== sI ? sI : "")) return dT + QI;
      let OI = !1;
      (TI.username || TI.password) && (TI.username = dT, TI.password = "", OI = !0);
      const lI = Qe(eI, RI.allowNestedUrls);
      lI.changed && (TI.search = lI.serialized, OI = !0);
      const AI = Te(MI.head, RI.allowNestedUrls),
        cI = null === MI.tail ? null : (zI = MI.tail, AI.lastFieldSensitive ? {
          value: "" === zI ? "" : dT,
          lastFieldSensitive: !0
        } : Te(zI, RI.allowNestedUrls));
      var zI;
      const JI = null === cI ? AI.value : `${AI.value}?${cI.value}`;
      JI !== TI.hash.slice(1) && (TI.hash = JI, OI = !0);
      const qI = gI ? null != cI ? cI : AI : lI;
      return (OI ? le(TI.toString()) : WI) + (qI.lastFieldSensitive ? "" : QI)
    }

    function Oe(II, RI) {
      return II.replace(mT, (sI => function(II, RI) {
        const sI = function(II) {
          if (!II.includes("://")) return [];
          const RI = [...II.matchAll(fT)].map((II => II.index)),
            sI = [],
            WI = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let QI = 0,
            TI = !1,
            eI = "";
          for (let gI = 0; II.length > gI && RI.length > QI; gI++) {
            RI[QI] === gI && (gI > 0 && "=" !== eI && sI.push(gI), QI++);
            const MI = II[gI];
            ge(MI, WI, eI) ? (eI = MI, TI = !0) : TI && "=&".includes(MI) && (eI = MI)
          }
          return sI
        }(II);
        if (0 === sI.length) return Me(II, RI);
        let WI = "",
          QI = 0;
        for (const TI of sI) WI += Me(II.slice(QI, TI), bQ(bQ({}, RI), {}, {
          stripPunctuation: !1
        })), QI = TI;
        return WI + Me(II.slice(QI), RI)
      }(sI, bQ(bQ({}, RI), {}, {
        stripPunctuation: RI.stripPunctuation && sI.length !== II.length
      }))))
    }

    function le(II) {
      return II.replace(FT, dT)
    }

    function Ae(II) {
      let RI = 0,
        sI = !1;
      for (let WI = II.length - 1; WI >= 0; WI--) {
        let QI = II.charCodeAt(WI) - 48;
        if (0 > QI || QI > 9) return !1;
        sI && (QI *= 2, QI > 9 && (QI -= 9)), RI += QI, sI = !sI
      }
      return RI % 10 == 0
    }

    function ce(II) {
      const RI = [];
      for (let TI = yT.exec(II); null !== TI; TI = yT.exec(II)) RI.push({
        digits: TI[0],
        start: TI.index,
        end: TI.index + TI[0].length
      });
      let sI = "",
        WI = 0,
        QI = 0;
      for (; RI.length > QI;) {
        let TI = "",
          eI = -1;
        for (let II = QI; RI.length > II && (TI += RI[II].digits, 19 >= TI.length); II++) TI.length >= 13 && Ae(TI) && (eI = II);
        0 > eI ? QI++ : (sI += II.slice(WI, RI[QI].start) + dT, WI = RI[eI].end, QI = eI + 1)
      }
      return sI + II.slice(WI)
    }
    const ze = {}.propertyIsEnumerable;

    function Je(II, RI) {
      try {
        return we(II, RI, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (II) {
        return []
      }
    }

    function qe(II, RI, sI, WI) {
      if (0 >= sI.remainingNodes) return {
        stringValue: WQ
      };
      if (sI.remainingNodes--, Ls(II)) return {
        boolValue: II
      };
      if ("bigint" == typeof II) return function(II, RI) {
        const sI = II.toString(),
          WI = BigInt("9223372036854775808");
        return II >= WI || -WI > II ? (null == RI || RI.debug(`Attribute ${sI} is outside the int64 range; encoding it as a string`), {
          stringValue: sI
        }) : {
          intValue: sI
        }
      }(II, RI);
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
          const sI = BigInt(II).toString();
          return II >= 0x8000000000000000 || -0x8000000000000000 > II ? (null == RI || RI.debug(`Attribute ${sI} is outside the int64 range; encoding it as a string`), {
            stringValue: sI
          }) : {
            intValue: sI
          }
        }
        return {
          doubleValue: II
        }
      }
      if ("string" == typeof II) return {
        stringValue: TQ(II)
      };
      if ("function" == typeof II) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof II) return {
        stringValue: String(II)
      };
      if ("object" == typeof II && null !== II) {
        if (sI.ancestors.has(II)) return {
          stringValue: "[Circular]"
        };
        if (WI >= 20) return {
          stringValue: WQ
        };
        if (II instanceof Date) {
          const RI = II.getTime(),
            sI = Number.isFinite(RI) ? II.toISOString() : String(II);
          return {
            stringValue: "string" == typeof sI ? TQ(sI) : String(sI)
          }
        }
        sI.ancestors.add(II);
        try {
          try {
            const QI = II.toJSON;
            if ("function" == typeof QI) return qe(QI.call(II), RI, sI, WI + 1)
          } catch (II) {}
          return bs(II) ? {
            arrayValue: {
              values: Xe(II, RI, sI, WI + 1)
            }
          } : {
            kvlistValue: {
              values: we(II, RI, sI, WI + 1)
            }
          }
        } finally {
          sI.ancestors.delete(II)
        }
      }
      return {
        stringValue: TQ(String(II))
      }
    }

    function Xe(II, RI, sI, WI) {
      const QI = [],
        TI = Math.min(II.length, 1e3);
      let eI = 0;
      for (; TI > eI && sI.remainingNodes > 0; eI++) try {
        const TI = eI in II ? II[eI] : void 0;
        if (ds(TI)) continue;
        QI.push(qe(TI, RI, sI, WI))
      } catch (II) {
        QI.push({
          stringValue: QQ
        })
      }
      return II.length > eI && QI.push({
        stringValue: WQ
      }), QI
    }

    function we(II, RI, sI, WI) {
      const QI = [];
      for (const TI in II)
        if (ze.call(II, TI)) {
          if (!TI) {
            null == RI || RI.debug("Dropping an attribute with an empty key");
            continue
          }
          if (QI.length >= 1e3 || 0 >= sI.remainingNodes) {
            null == RI || RI.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const eI = II[TI];
            if (rs(eI) || ps(eI)) continue;
            QI.push({
              key: TQ(TI),
              value: qe(eI, RI, sI, WI)
            })
          } catch (II) {
            QI.push({
              key: TQ(TI),
              value: {
                stringValue: QQ
              }
            })
          }
        } return QI
    }

    function Ee(II, RI, sI) {
      return bQ(bQ(bQ(bQ({}, eQ({}, II.resourceAttributes)), {}, {
        "service.name": II.serviceName || "unknown_service"
      }, II.environment && {
        "deployment.environment": II.environment
      }), II.serviceVersion && {
        "service.version": II.serviceVersion
      }), {}, {
        "telemetry.sdk.name": RI,
        "telemetry.sdk.version": sI
      })
    }
    const ke = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function be(II, RI) {
      const sI = eQ({}, II),
        WI = {};
      for (const QI of ke)({}).hasOwnProperty.call(sI, QI) && (WI[QI] = sI[QI], delete sI[QI]);
      return [...Je(sI, RI), ...Je(WI, RI)]
    }
    const xe = {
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
      Se = {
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
      He = Se.info;

    function pe(II) {
      try {
        return TQ(String(II))
      } catch (II) {
        return QQ
      }
    }

    function ve(II, RI, sI, WI) {
      const QI = II.level || "info",
        {
          text: TI,
          number: eI
        } = Se[QI] || He,
        gI = function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(II) + "000000"
        }(ns(WI) ? WI : void 0),
        MI = {};
      RI.distinctId && (MI.posthogDistinctId = RI.distinctId), RI.sessionId && (MI.sessionId = RI.sessionId), RI.windowId && (MI["window.id"] = RI.windowId), ds(RI.sessionStartTimestamp) || (MI.sessionStartTimestamp = String(RI.sessionStartTimestamp)), ds(RI.lastActivityTimestamp) || (MI.lastActivityTimestamp = String(RI.lastActivityTimestamp)), RI.currentUrl && (MI["url.full"] = RI.currentUrl), RI.screenName && (MI["screen.name"] = RI.screenName), RI.appState && (MI["app.state"] = RI.appState), RI.activeFeatureFlags && RI.activeFeatureFlags.length > 0 && (MI.feature_flags = RI.activeFeatureFlags);
      const OI = bQ({}, MI),
        lI = II.attributes;
      if (lI) {
        let II = [];
        try {
          II = Object.keys(lI)
        } catch (RI) {
          II = []
        }
        for (const sI of II) {
          let II;
          try {
            II = lI[sI]
          } catch (RI) {
            II = QQ
          }
          Object.defineProperty(OI, sI, {
            value: II,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const AI = {
        timeUnixNano: gI,
        observedTimeUnixNano: gI,
        severityNumber: eI,
        severityText: TI,
        body: {
          stringValue: pe(II.body)
        },
        attributes: Je(OI, sI)
      };
      return II.trace_id && (AI.traceId = II.trace_id), II.span_id && (AI.spanId = II.span_id), ps(II.trace_flags) || (AI.flags = II.trace_flags), AI
    }

    function Ke(II, RI, sI) {
      return Ee(II, RI, sI)
    }

    function re(II, RI, sI, WI) {
      return {
        resourceLogs: [{
          resource: {
            attributes: be(RI)
          },
          scopeLogs: [{
            scope: {
              name: sI,
              version: WI
            },
            logRecords: II
          }]
        }]
      }
    }
    var de = class {
      constructor(II) {
        this._onFire = II, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(II) {
        this.clear(), this._firesAt = Date.now() + II, this._timer = JQ((() => {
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

    function je() {
      return .75 + .5 * Math.random()
    }

    function ne(II, RI, sI, WI) {
      const QI = Math.min(Math.max(0, RI - 1), 6),
        TI = II * Math.pow(2, QI);
      return Math.round((void 0 === WI ? TI : Math.min(TI, Math.max(WI, II))) * sI)
    }
    var Ze = class {
      constructor(II, RI, sI, WI, QI) {
        let TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          eI = arguments.length > 6 ? arguments[6] : void 0;
        var gI;
        this._instance = II, this._config = RI, this._logger = sI, this._getContext = WI, this._onReady = QI, this._waitForStoragePersist = TI, this._scopeName = eI, this._flushTimer = new de((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new MQ, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = RI.maxBufferSize, this._maxQueueSize = Math.max(null !== (gI = RI.maxQueueSize) && void 0 !== gI ? gI : RI.maxBufferSize, RI.maxBufferSize), this._flushIntervalMs = RI.flushIntervalMs, this._maxBatchRecordsPerPost = RI.maxBatchRecordsPerPost, this._rateCapWindowMs = RI.rateCapWindowMs, this._maxLogsPerInterval = RI.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(Ms.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(II, RI) {
        var sI;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == II ? void 0 : II.body)) return;
        const WI = this._runBeforeSend(II);
        if (null === WI) return;
        if (!WI.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const QI = {
          record: ve(WI, null !== (sI = null == RI ? void 0 : RI.context) && void 0 !== sI ? sI : this._getContext(), this._logger, null == RI ? void 0 : RI.occurredAtMs)
        };
        this._onReady((() => this._enqueue(QI)))
      }
      _runBeforeSend(II) {
        const RI = this._config.beforeSend;
        if (!RI) return II;
        const sI = bs(RI) ? RI : [RI];
        let WI = II;
        for (const QI of sI) try {
          const II = QI(WI);
          if (!II) return this._logger.info("Log was rejected in beforeSend function"), null;
          WI = II
        } catch (II) {
          return this._logger.error("Error in beforeSend function for log:", II), null
        }
        return WI
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const II = Date.now(),
          RI = II - this._intervalWindowStart;
        return this._rateCapWindowMs > RI && RI >= 0 || (this._intervalWindowStart = II, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var II = this;
        return Gs((function*() {
          if (!II._instance.isDisabled) return II._flushPromise || (II._flushPromise = II._flushInner().finally((() => {
            II._flushPromise = null
          }))), II._flushPromise
        }))()
      }
      _flushInner() {
        var II = this;
        return Gs((function*() {
          var RI;
          II._flushTimer.clear();
          let sI = null !== (RI = II._instance.getPersistedProperty(Ms.LogsQueue)) && void 0 !== RI ? RI : [];
          if (0 === sI.length) return;
          const WI = sI.length;
          let QI = 0;
          for (; sI.length > 0 && WI > QI;) {
            var TI, eI;
            const RI = II._queueGeneration;
            II._evictedSinceAdvance = 0;
            const WI = Math.min(sI.length, II._maxBatchRecordsPerPost),
              gI = sI.slice(0, WI),
              MI = re(gI.map((II => II.record)), II._buildResourceAttributes(), null !== (TI = II._scopeName) && void 0 !== TI ? TI : II._instance.getLibraryId(), II._instance.getLibraryVersion()),
              OI = yield II._instance._sendLogsBatch(MI);
            if (II._queueGeneration !== RI) return;
            if ("too-large" === OI.kind && gI.length > 1) II._maxBatchRecordsPerPost = Math.max(1, Math.floor(gI.length / 2)), II._logger.warn(`Logs batch of size ${gI.length} was too large for the ingestion endpoint, reducing batch size to ${II._maxBatchRecordsPerPost}`);
            else {
              if (II._retryAfter.record(OI), II._flushTimer.pending && II._flushTimer.arm(Math.max(II._flushIntervalMs, II._retryAfter.remainingMs())), "retry-later" === OI.kind) throw OI.error;
              if ("too-large" === OI.kind ? II._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === OI.kind && II._config.maxBatchRecordsPerPost > II._maxBatchRecordsPerPost && (II._maxBatchRecordsPerPost = Math.min(II._config.maxBatchRecordsPerPost, II._maxBatchRecordsPerPost + 1)), yield II._persistQueueAdvance(gI.length), sI = null !== (eI = II._instance.getPersistedProperty(Ms.LogsQueue)) && void 0 !== eI ? eI : [], QI += gI.length, "fatal" === OI.kind) throw OI.error
            }
          }
        }))()
      }
      _persistQueueAdvance(II) {
        var RI = this;
        return Gs((function*() {
          var sI;
          const WI = Math.max(0, II - RI._evictedSinceAdvance),
            QI = null !== (sI = RI._instance.getPersistedProperty(Ms.LogsQueue)) && void 0 !== sI ? sI : [];
          RI._instance.setPersistedProperty(Ms.LogsQueue, QI.slice(WI)), yield RI._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return Ke(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(II) {
        var RI;
        if (this._instance.optedOut) return;
        const sI = null !== (RI = this._instance.getPersistedProperty(Ms.LogsQueue)) && void 0 !== RI ? RI : [];
        this._maxQueueSize > sI.length || (sI.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), sI.push(II), this._instance.setPersistedProperty(Ms.LogsQueue, sI), this._maxBufferSize > sI.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(ne(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const II = this._instance.getPersistedProperty(Ms.LogsQueue);
        return !!II && II.length > 0
      }
      shutdown(II) {
        var RI = this;
        return Gs((function*() {
          RI._flushTimer.clear();
          const sI = RI.flush().catch((() => {}));
          void 0 !== II ? yield qQ(sI, II): yield sI
        }))()
      }
      flushWithTimeout(II) {
        var RI = this;
        return Gs((function*() {
          const sI = RI.flush();
          yield qQ(sI, II, (() => {
            sI.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (II => {
          this._consecutiveFlushFailures++, this._flushJitter = je(), this._logger.error("PostHog logs flush failed:", II)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const Le = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function Ce(II) {
      return String(II) + "000000"
    }

    function Fe(II, RI, sI, WI) {
      let QI = "";
      return WI && (QI = Object.keys(WI).sort().map((II => `${JSON.stringify(II)}:${JSON.stringify(WI[II])}`)).join(",")), `${II}\0${RI}\0${null!=sI?sI:""}\0${QI}`
    }
    var ie = class {
      constructor(II, RI, sI) {
        this._instance = II, this._config = RI, this._logger = sI, this._series = new Map, this._flushTimer = new de((() => this.flush().catch((II => {
          this._logger.error("Metrics flush failed:", II)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new MQ, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: II,
          type: "count",
          value: RI,
          unit: null == sI ? void 0 : sI.unit,
          attributes: null == sI ? void 0 : sI.attributes
        })
      }
      gauge(II, RI, sI) {
        this._capture({
          name: II,
          type: "gauge",
          value: RI,
          unit: null == sI ? void 0 : sI.unit,
          attributes: null == sI ? void 0 : sI.attributes
        })
      }
      histogram(II, RI, sI) {
        this._capture({
          name: II,
          type: "histogram",
          value: RI,
          unit: null == sI ? void 0 : sI.unit,
          attributes: null == sI ? void 0 : sI.attributes
        })
      }
      flush() {
        var II = this;
        const RI = this._flushPromise,
          sI = function() {
            var sI = Gs((function*() {
              RI && (yield RI.catch((() => {}))), yield II._doFlush()
            }));
            return function() {
              return sI.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === sI && (this._flushPromise = null)
          }));
        return this._flushPromise = sI, sI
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
        const RI = this._runBeforeSend(II);
        if (null === RI) return;
        if (!RI.name || "string" != typeof RI.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof RI.value || !Number.isFinite(RI.value)) return void this._logger.warn(`Dropping metric '${RI.name}': value must be a finite number`);
        if ("count" === RI.type && 0 > RI.value) return void this._logger.warn(`Dropping count '${RI.name}': counters are monotonic, value must be >= 0`);
        let sI, WI;
        try {
          sI = RI.attributes ? bQ({}, RI.attributes) : void 0, WI = Fe(RI.type, RI.name, RI.unit, sI)
        } catch (II) {
          return void this._logger.warn(`Dropping metric '${RI.name}': attributes could not be serialized`, II)
        }
        let QI = this._series.get(WI);
        if (!QI) {
          if (!this._admitNewSeries()) return;
          QI = {
            name: RI.name,
            type: RI.type,
            unit: RI.unit,
            attributes: sI,
            windowStartMs: Date.now()
          }, this._series.set(WI, QI)
        }
        const TI = this._typeByName.get(RI.name);
        void 0 === TI ? this._typeByName.set(RI.name, RI.type) : TI === RI.type || this._typeCollisionWarned.has(RI.name) || (this._typeCollisionWarned.add(RI.name), this._logger.warn(`Metric name '${RI.name}' is already used as a ${TI}; recording it as a ${RI.type} too will blend both series in charts. Use a distinct name.`)), this._fold(QI, RI.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(II, RI) {
        switch (II.type) {
          case "count":
            var sI;
            II.total = (null !== (sI = II.total) && void 0 !== sI ? sI : 0) + RI;
            break;
          case "gauge":
            II.last = RI;
            break;
          case "histogram": {
            II.hist || (II.hist = {
              count: 0,
              sum: 0,
              min: RI,
              max: RI,
              bucketCounts: new Array(Le.length + 1).fill(0)
            });
            const sI = II.hist;
            sI.count += 1, sI.sum += RI, sI.min = Math.min(sI.min, RI), sI.max = Math.max(sI.max, RI), sI.bucketCounts[function(II, RI) {
              for (let sI = 0; RI.length > sI; sI++)
                if (RI[sI] >= II) return sI;
              return RI.length
            }(RI, Le)] += 1;
            break
          }
        }
      }
      _runBeforeSend(II) {
        const RI = this._config.beforeSend;
        if (!RI) return II;
        const sI = bs(RI) ? RI : [RI];
        let WI = II;
        for (const QI of sI) try {
          const II = QI(WI);
          if (!II) return this._logger.info("Metric was rejected in beforeSend function"), null;
          WI = II
        } catch (II) {
          return this._logger.error("Error in beforeSend function for metric:", II), null
        }
        return WI
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(ne(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var II = this;
        return Gs((function*() {
          if (II._flushTimer.clear(), 0 === II._series.size) return;
          const RI = II._series;
          II._series = new Map, II._seriesCapWarned = !1, II._typeByName = new Map, II._typeCollisionWarned = new Set;
          const sI = II._generation,
            WI = yield II._instance._sendMetricsBatch(II._buildPayload(RI));
          if (sI === II._generation) switch (II._retryAfter.record(WI), "retry-later" === WI.kind ? (II._consecutiveFlushFailures++, II._flushJitter = je()) : (II._consecutiveFlushFailures = 0, II._flushJitter = 1), II._flushTimer.pending && II._flushTimer.arm(II._nextFlushDelay()), WI.kind) {
            case "ok":
              return;
            case "retry-later":
              return II._mergeWindowBack(RI), void II._flushTimer.armNoEarlierThan(II._nextFlushDelay());
            case "too-large":
              return void II._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void II._logger.error("Failed to send metrics batch:", WI.error)
          }
        }))()
      }
      _buildPayload(II) {
        return RI = this._buildMetrics(II), sI = function(II, RI, sI) {
          return Ee(II, RI, sI)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), WI = this._instance.getLibraryId(), QI = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: be(sI)
            },
            scopeMetrics: [{
              scope: {
                name: WI,
                version: QI
              },
              metrics: RI
            }]
          }]
        };
        var RI, sI, WI, QI
      }
      _buildMetrics(II) {
        const RI = Ce(Date.now()),
          sI = new Map;
        for (const eI of II.values()) {
          var WI;
          const II = Fe(eI.type, eI.name, eI.unit, void 0);
          let gI = sI.get(II);
          gI || (gI = bQ({
            name: eI.name
          }, eI.unit && {
            unit: eI.unit
          }), "count" === eI.type ? gI.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === eI.type ? gI.gauge = {
            dataPoints: []
          } : gI.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, sI.set(II, gI));
          const MI = Je(null !== (WI = eI.attributes) && void 0 !== WI ? WI : {}, this._logger),
            OI = Ce(eI.windowStartMs);
          if ("count" === eI.type) {
            var QI;
            const II = {
              attributes: MI,
              startTimeUnixNano: OI,
              timeUnixNano: RI,
              asDouble: null !== (QI = eI.total) && void 0 !== QI ? QI : 0
            };
            gI.sum.dataPoints.push(II)
          } else if ("gauge" === eI.type) {
            var TI;
            const II = {
              attributes: MI,
              timeUnixNano: RI,
              asDouble: null !== (TI = eI.last) && void 0 !== TI ? TI : 0
            };
            gI.gauge.dataPoints.push(II)
          } else eI.hist && gI.histogram.dataPoints.push({
            attributes: MI,
            startTimeUnixNano: OI,
            timeUnixNano: RI,
            count: eI.hist.count,
            sum: eI.hist.sum,
            min: eI.hist.min,
            max: eI.hist.max,
            bucketCounts: eI.hist.bucketCounts,
            explicitBounds: Le
          })
        }
        return Array.from(sI.values())
      }
      _mergeWindowBack(II) {
        for (const [WI, QI] of II) {
          const II = this._series.get(WI);
          if (II) switch (II.windowStartMs = Math.min(II.windowStartMs, QI.windowStartMs), II.type) {
            case "count":
              var RI, sI;
              II.total = (null !== (RI = II.total) && void 0 !== RI ? RI : 0) + (null !== (sI = QI.total) && void 0 !== sI ? sI : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (QI.hist)
                if (II.hist) {
                  II.hist.count += QI.hist.count, II.hist.sum += QI.hist.sum, II.hist.min = Math.min(II.hist.min, QI.hist.min), II.hist.max = Math.max(II.hist.max, QI.hist.max);
                  for (let RI = 0; II.hist.bucketCounts.length > RI; RI++) II.hist.bucketCounts[RI] += QI.hist.bucketCounts[RI]
                } else II.hist = QI.hist
          } else this._admitNewSeries() && this._series.set(WI, QI)
        }
      }
    };
    const me = function(II) {
        let {
          debugEnabled: RI
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const sI = {
          _log(sI) {
            let WI;
            try {
              WI = typeof window > "u" ? void 0 : window
            } catch (II) {
              return
            }
            for (var TI = arguments.length, eI = new Array(TI > 1 ? TI - 1 : 0), gI = 1; gI < TI; gI++) eI[gI - 1] = arguments[gI];
            WI && (QI.DEBUG || WI.POSTHOG_DEBUG || RI) && !ps(WI.console) && WI.console && ("__rrweb_original__" in WI.console[sI] ? WI.console[sI].__rrweb_original__ : WI.console[sI])(II, ...eI)
          },
          debug() {
            for (var II = arguments.length, RI = new Array(II), WI = 0; WI < II; WI++) RI[WI] = arguments[WI];
            sI._log("debug", ...RI)
          },
          info() {
            for (var II = arguments.length, RI = new Array(II), WI = 0; WI < II; WI++) RI[WI] = arguments[WI];
            sI._log("log", ...RI)
          },
          warn() {
            for (var II = arguments.length, RI = new Array(II), WI = 0; WI < II; WI++) RI[WI] = arguments[WI];
            sI._log("warn", ...RI)
          },
          error() {
            for (var II = arguments.length, RI = new Array(II), WI = 0; WI < II; WI++) RI[WI] = arguments[WI];
            sI._log("error", ...RI)
          },
          critical() {
            for (var RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
            console.error(II, ...sI)
          },
          uninitializedWarning(II) {
            sI.error(`You must initialize PostHog before calling ${II}`)
          },
          createLogger: (RI, sI) => me(`${II} ${RI}`, sI)
        };
        return sI
      },
      Ve = me("[PostHog.js]"),
      De = Ve.createLogger;

    function Be(II, RI) {
      bs(II) && II.forEach(RI)
    }

    function te(II, RI) {
      if (!ds(II))
        if (bs(II)) II.forEach(RI);
        else if ((II => II instanceof FormData)(II)) II.forEach(((II, sI) => RI(II, sI)));
      else
        for (const sI in II) Es.call(II, sI) && RI(II[sI], sI)
    }
    const fe = function(II) {
      for (var RI = arguments.length, sI = new Array(RI > 1 ? RI - 1 : 0), WI = 1; WI < RI; WI++) sI[WI - 1] = arguments[WI];
      for (const QI of sI)
        for (const RI in QI) void 0 !== QI[RI] && (II[RI] = QI[RI]);
      return II
    };

    function Ye(II) {
      const RI = Object.keys(II);
      let sI = RI.length;
      const WI = new Array(sI);
      for (; sI--;) WI[sI] = [RI[sI], II[RI[sI]]];
      return WI
    }
    const Ue = function(II) {
        return function() {
          try {
            for (var RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
            return II.apply(this, sI)
          } catch (II) {
            Ve.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), Ve.critical(II)
          }
        }
      },
      Ge = function(II) {
        const RI = {};
        return te(II, (function(II, sI) {
          (vs(II) && II.length > 0 || ns(II)) && (RI[sI] = II)
        })), RI
      };

    function ue(II) {
      const RI = bQ({}, II);
      for (const sI of ["name", "message", "stack", "cause", "errors"]) try {
        sI in II && (RI[sI] = II[sI])
      } catch (II) {}
      return RI
    }
    const Ne = ["herokuapp.com", "vercel.app", "netlify.app"];

    function ae(II) {
      const RI = null == II ? void 0 : II.hostname;
      if (!vs(RI)) return !1;
      const sI = RI.split(".").slice(-2).join(".");
      for (const WI of Ne)
        if (sI === WI) return !1;
      return !0
    }

    function oe(II, RI, sI, WI) {
      const {
        capture: QI = !1,
        passive: TI = !0
      } = null != WI ? WI : {};
      null == II || II.addEventListener(RI, sI, {
        capture: QI,
        passive: TI
      })
    }

    function Pe(II) {
      return "ph_toolbar_internal" === II.name
    }
    const ye = II => {
      if (hR) {
        try {
          const RI = II + "=",
            sI = hR.cookie.split(";").filter((II => II.length));
          for (let II = 0; sI.length > II; II++) {
            let WI = sI[II];
            for (;
              " " == WI.charAt(0);) WI = WI.substring(1, WI.length);
            if (0 === WI.indexOf(RI)) return decodeURIComponent(WI.substring(RI.length, WI.length))
          }
        } catch (II) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(II) {
      return 0 > II ? Math.ceil(II) : Math.floor(II)
    }), Number.isInteger || (Number.isInteger = function(II) {
      return ns(II) && isFinite(II) && Math.floor(II) === II
    });
    var he = class II {
        constructor(II) {
          if (this.bytes = II, 16 !== II.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(RI, sI, WI, QI) {
          if (!Number.isInteger(RI) || !Number.isInteger(sI) || !Number.isInteger(WI) || !Number.isInteger(QI) || 0 > RI || 0 > sI || 0 > WI || 0 > QI || RI > 0xffffffffffff || sI > 4095 || WI > 1073741823 || QI > 4294967295) throw new RangeError("invalid field value");
          const TI = new Uint8Array(16);
          return TI[0] = RI / Math.pow(2, 40), TI[1] = RI / Math.pow(2, 32), TI[2] = RI / Math.pow(2, 24), TI[3] = RI / Math.pow(2, 16), TI[4] = RI / 256, TI[5] = RI, TI[6] = 112 | sI >>> 8, TI[7] = sI, TI[8] = 128 | WI >>> 24, TI[9] = WI >>> 16, TI[10] = WI >>> 8, TI[11] = WI, TI[12] = QI >>> 24, TI[13] = QI >>> 16, TI[14] = QI >>> 8, TI[15] = QI, new II(TI)
        }
        toString() {
          let II = "";
          for (let RI = 0; this.bytes.length > RI; RI++) II = II + (this.bytes[RI] >>> 4).toString(16) + (15 & this.bytes[RI]).toString(16), 3 !== RI && 5 !== RI && 7 !== RI && 9 !== RI || (II += "-");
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
          for (let RI = 0; 16 > RI; RI++) {
            const sI = this.bytes[RI] - II.bytes[RI];
            if (0 !== sI) return Math.sign(sI)
          }
          return 0
        }
      },
      Ig = class {
        generate() {
          const II = this.generateOrAbort();
          if (!ps(II)) return II;
          {
            this._timestamp = 0;
            const II = this.generateOrAbort();
            if (ps(II)) throw new Error("Could not generate UUID after timestamp reset");
            return II
          }
        }
        generateOrAbort() {
          const II = (() => {
            const II = Date.now();
            return ns(II) && isFinite(II) ? Math.min(Math.max(Math.floor(II), 0), 0xffffffffffff) : 0
          })();
          if (II > this._timestamp) this._timestamp = II, this._resetCounter();
          else {
            if (this._timestamp >= II + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return he.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new sg
        }
      };
    let Rg = II => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let RI = 0; II.length > RI; RI++) II[RI] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return II
    };
    oR && !ps(oR.crypto) && crypto.getRandomValues && (Rg = II => crypto.getRandomValues(II));
    var sg = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (Rg(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let Wg;
    const Qg = () => Tg().toString(),
      Tg = () => (Wg || (Wg = new Ig)).generate();
    let eg = "";
    const gg = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let Mg = null;
    const Og = {
      _is_supported() {
        if (!rs(Mg)) return Mg;
        if (Mg = !1, hR) try {
          const II = `__ph_cookie_support_${Qg()}`;
          Og._set(II, "xyz"), Mg = '"xyz"' === ye(II), Og._remove(II)
        } catch (WI) {
          Mg = !1
        }
        return Mg
      },
      _error(II) {
        Ve.error("cookieStore error: " + II)
      },
      _get: ye,
      _parse(II) {
        let RI;
        try {
          RI = JSON.parse(Og._get(II)) || {}
        } catch (II) {}
        return RI
      },
      _set(II, RI, sI, WI, QI) {
        if (!hR) return !1;
        try {
          let TI = "",
            eI = "";
          const gI = function(II, RI) {
            if (RI) {
              let RI = function(II) {
                let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hR;
                if (eg) return eg;
                if (!RI) return "";
                if (["localhost", "127.0.0.1"].includes(II)) return "";
                const sI = II.split(".");
                let WI = Math.min(sI.length, 8);
                const QI = "dmn_chk_" + Qg();
                for (; !eg && WI--;) {
                  const II = sI.slice(WI).join("."),
                    TI = QI + "=1;domain=." + II + ";path=/";
                  RI.cookie = TI + ";max-age=3", RI.cookie.includes(QI) && (RI.cookie = TI + ";max-age=0", eg = II)
                }
                return eg
              }(II);
              if (!RI) {
                const sI = (II => {
                  const RI = II.match(gg);
                  return RI ? RI[0] : ""
                })(II);
                sI !== RI && Ve.info("Warning: cookie subdomain discovery mismatch", sI, RI), RI = sI
              }
              return RI ? "; domain=." + RI : ""
            }
            return ""
          }(hR.location.hostname, WI);
          if (sI) {
            const II = new Date;
            II.setTime(II.getTime() + 864e5 * sI), TI = "; expires=" + II.toUTCString()
          }
          QI && (eI = "; secure");
          const MI = II + "=" + encodeURIComponent(JSON.stringify(RI)) + TI + "; SameSite=Lax; path=/" + gI + eI;
          return MI.length > 3686.4 && Ve.warn("cookieStore warning: large cookie, len=" + MI.length), hR.cookie = MI, !0
        } catch (II) {
          return !1
        }
      },
      _remove(II, RI) {
        if ((null == hR ? void 0 : hR.cookie) && (!RI || !rs(ye(II)))) try {
          Og._set(II, "", -1, RI)
        } catch (II) {
          return
        }
      }
    };
    let lg = null;
    const Ag = {
        _is_supported() {
          if (!rs(lg)) return lg;
          let II = !0;
          if (ps(oR)) II = !1;
          else try {
            const RI = "__mplssupport__";
            Ag._set(RI, "xyz"), '"xyz"' !== Ag._get(RI) && (II = !1), Ag._remove(RI)
          } catch (QI) {
            II = !1
          }
          return II || Ve.error("localStorage unsupported; falling back to cookie store"), lg = II, II
        },
        _error(II) {
          Ve.error("localStorage error: " + II)
        },
        _get(II) {
          try {
            return null == oR ? void 0 : oR.localStorage.getItem(II)
          } catch (II) {
            Ag._error(II)
          }
          return null
        },
        _parse(II) {
          try {
            return JSON.parse(Ag._get(II)) || {}
          } catch (II) {}
          return null
        },
        _set(II, RI) {
          try {
            return null == oR || oR.localStorage.setItem(II, JSON.stringify(RI)), !0
          } catch (II) {
            Ag._error(II)
          }
          return !1
        },
        _remove(II) {
          try {
            null == oR || oR.localStorage.removeItem(II)
          } catch (II) {
            Ag._error(II)
          }
        }
      },
      cg = [qI, gI, zI, MI, EI, AI, lI, OI, XI],
      zg = [pI, HI, yI, hI, pR, HR, jI, ER],
      Jg = II => II + "_cpm",
      qg = ["__proto__", "constructor", "prototype"],
      Xg = II => {
        if (!Ss(II)) return {};
        const RI = {};
        return Object.keys(II).forEach((sI => {
          -1 === qg.indexOf(sI) && (RI[sI] = II[sI])
        })), RI
      },
      wg = function(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const sI = {};
        return [...zg, ...RI].forEach((RI => {
          const WI = II[RI];
          ps(WI) || rs(WI) || "" === WI || (sI[RI] = WI)
        })), sI
      },
      Eg = II => {
        let RI = 5381,
          sI = 2166136261;
        for (let WI = 0; II.length > WI; WI++) {
          const QI = II.charCodeAt(WI);
          RI = 33 * RI ^ QI, sI = Math.imul(sI ^ QI, 16777619)
        }
        return II.length.toString(36) + "." + (RI >>> 0).toString(36) + "." + (sI >>> 0).toString(36)
      },
      kg = (II, RI) => ({
        p: RI,
        f: Eg(JSON.stringify(II))
      }),
      bg = (II, RI) => {
        if (!RI) return {
          properties: [],
          isValid: !1
        };
        try {
          const sI = Og._parse(Jg(II)),
            WI = (null == sI ? void 0 : sI.f) === Eg(RI) && bs(sI.p);
          return {
            properties: WI ? sI.p : [],
            isValid: WI
          }
        } catch (II) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      xg = (II, RI) => RI + "|" + (Og._get(Jg(II)) || ""),
      Sg = {},
      Hg = {
        _is_supported: () => !0,
        _error(II) {
          Ve.error("memoryStorage error: " + II)
        },
        _get: II => II in Sg ? Sg[II] : null,
        _parse: II => II in Sg ? Sg[II] : null,
        _set: (II, RI) => (Sg[II] = RI, !0),
        _remove(II) {
          delete Sg[II]
        }
      };
    let pg = null;
    const vg = {
      _is_supported() {
        if (!rs(pg)) return pg;
        if (pg = !0, ps(oR)) pg = !1;
        else try {
          const II = "__support__";
          vg._set(II, "xyz"), '"xyz"' !== vg._get(II) && (pg = !1), vg._remove(II)
        } catch (WI) {
          pg = !1
        }
        return pg
      },
      _error(II) {
        Ve.error("sessionStorage error: ", II)
      },
      _get(II) {
        try {
          return null == oR ? void 0 : oR.sessionStorage.getItem(II)
        } catch (II) {
          vg._error(II)
        }
        return null
      },
      _parse(II) {
        try {
          return JSON.parse(vg._get(II)) || null
        } catch (II) {}
        return null
      },
      _set(II, RI) {
        try {
          return null == oR || oR.sessionStorage.setItem(II, JSON.stringify(RI)), !0
        } catch (II) {
          vg._error(II)
        }
        return !1
      },
      _remove(II) {
        try {
          null == oR || oR.sessionStorage.removeItem(II)
        } catch (II) {
          vg._error(II)
        }
      }
    };
    var Kg = class {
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
        this.Sq._set(this._storageKey, II ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.Sq._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: II,
          opt_out_capturing_cookie_prefix: RI,
          consent_persistence_name: sI
        } = this._instance.config;
        return sI || (RI ? RI + II : "__ph_opt_in_out_" + II)
      }
      get _storedConsent() {
        const II = this.Sq._get(this._storageKey);
        return fs(II) ? 1 : cs(Ys, II) ? 0 : -1
      }
      get Sq() {
        const II = this._config.opt_out_capturing_persistence_type,
          RI = "localStorage" === II ? Ag : Og,
          sI = RI._is_supported() ? RI : Hg;
        if (!this._persistentStore || this._persistentStore !== sI) {
          this._persistentStore = sI;
          const RI = "localStorage" === II ? Og : Ag;
          RI._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(fs(RI._get(this._storageKey))), RI._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == yR ? void 0 : yR.doNotTrack, null == yR ? void 0 : yR.msDoNotTrack, gs.doNotTrack, null == yR ? void 0 : yR.globalPrivacyControl].some((II => fs(II)))
      }
    };

    function rg(II, RI) {
      var sI;
      const WI = null == II || null === (sI = II.config) || void 0 === sI ? void 0 : sI.get_current_url;
      if (!xs(WI)) return RI;
      try {
        const II = WI(RI);
        return vs(II) && II ? II : RI
      } catch (II) {
        return Ve.error("Error in get_current_url, falling back to window.location.href", II), RI
      }
    }

    function dg(II) {
      var RI;
      return II instanceof Element && ("__POSTHOG_TOOLBAR__" === II.id || !!(null === (RI = II.closest) || void 0 === RI ? void 0 : RI.call(II, ".toolbar-global-fade-container")))
    }

    function jg(II) {
      return !!II && 1 === II.nodeType
    }

    function ng(II, RI) {
      return !!II && !!II.tagName && II.tagName.toLowerCase() === RI.toLowerCase()
    }

    function Zg(II) {
      return !!II && 3 === II.nodeType
    }

    function Lg(II) {
      return !!II && 11 === II.nodeType && jg(II.host)
    }

    function Cg(II) {
      return II ? zs(II).split(/\s+/) : []
    }

    function Fg(II, RI) {
      const sI = function(II) {
        var RI;
        const sI = null == oR || null === (RI = oR.location) || void 0 === RI ? void 0 : RI.href;
        return ps(sI) ? void 0 : rg(II, sI)
      }(RI);
      return !!(sI && II && II.some((II => sI.match(II))))
    }

    function ig(II) {
      let RI = "";
      switch (typeof II.className) {
        case "string":
          RI = II.className;
          break;
        case "object":
          RI = (II.className && "baseVal" in II.className ? II.className.baseVal : null) || II.getAttribute("class") || "";
          break;
        default:
          RI = ""
      }
      return Cg(RI)
    }

    function mg(II) {
      return ds(II) ? null : zs(II).split(/(\s+)/).filter((II => JM(II))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function Vg(II) {
      let RI = "";
      return TM(II) && !eM(II) && II.childNodes && II.childNodes.length && te(II.childNodes, (function(II) {
        var sI;
        Zg(II) && II.textContent && (RI += null !== (sI = mg(II.textContent)) && void 0 !== sI ? sI : "")
      })), zs(RI)
    }

    function Dg(II) {
      var RI;
      return ps(II.target) ? II.srcElement || null : (null === (RI = II.target) || void 0 === RI ? void 0 : RI.shadowRoot) ? II.composedPath()[0] || null : II.target || null
    }
    const Bg = ["a", "button", "form", "input", "select", "textarea", "label"];

    function tg(II, RI) {
      const sI = II.matches || II.matchesSelector || II.msMatchesSelector || II.mozMatchesSelector || II.webkitMatchesSelector || II.oMatchesSelector;
      try {
        return !!sI && sI.call(II, RI)
      } catch (II) {
        return !1
      }
    }

    function fg(II, RI) {
      if (ps(RI)) return !0;
      for (const sI of II)
        if (RI.some((II => tg(sI, II)))) return !0;
      return !1
    }

    function Yg(II) {
      const RI = II.parentNode;
      return !(!RI || !jg(RI)) && RI
    }
    const Ug = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      Gg = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      ug = [...Gg, "+", "-", "\u2212", "\u2013"],
      Ng = ug.length + 10,
      ag = ["button", "a", "input", "select", "textarea", "label"],
      og = ["button", "link", "tab", "menuitem", "option"],
      Pg = (II, RI) => /[a-z0-9]/i.test(RI) ? cs(ug, RI) ? new RegExp(`\\b${RI}\\b`).test(II) : II.includes(RI) : II === RI,
      yg = II => cs(ag, II.tagName.toLowerCase()) || cs(og, (II.getAttribute("role") || "").toLowerCase());

    function hg(II) {
      let RI = "",
        sI = "";
      const WI = II => {
        jg(II) && TM(II) && !eM(II) && (RI += ` ${Vg(II)}`, sI = sI || II.getAttribute("aria-label") || "", te(II.childNodes, WI))
      };
      WI(II), RI = zs(RI.replace(/\s+/g, " "));
      const QI = (JM(RI) ? RI : "").toLowerCase(),
        TI = II.getAttribute("aria-label") || (QI ? "" : sI);
      return {
        safeText: QI,
        ariaLabel: zs(TI).toLowerCase()
      }
    }
    const IM = [".ph-no-rageclick", ".ph-no-capture"],
      RM = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function sM(II, RI) {
      if (!oR || WM(II)) return !1;
      let sI, WI, QI;
      var TI, eI;
      if (Ls(RI) ? (sI = !!RI && IM, WI = void 0, QI = !1) : (sI = null !== (TI = null == RI ? void 0 : RI.css_selector_ignorelist) && void 0 !== TI ? TI : IM, WI = null == RI ? void 0 : RI.content_ignorelist, QI = null !== (eI = null == RI ? void 0 : RI.ignore_text_selection) && void 0 !== eI && eI), !1 === sI) return !1;
      if (QI && function(II) {
          return !(!II || !jg(II)) && (!!ng(II, "textarea") || (ng(II, "input") ? cs(RM, (II.getAttribute("type") || "").toLowerCase()) : function(II) {
            var RI;
            if (II.isContentEditable) return !0;
            const sI = null === (RI = II.getAttribute) || void 0 === RI ? void 0 : RI.call(II, "contenteditable");
            return "true" === sI || "" === sI
          }(II)))
        }(II)) return !1;
      const {
        targetElementList: gI
      } = QM(II, !1);
      return !(WI && function(II, RI) {
        let sI, {
          safeText: WI,
          ariaLabel: QI
        } = RI;
        if (!0 === II) sI = Gg;
        else {
          if (!bs(II)) return !1;
          if (II.length > Ng) return Ve.error(`[PostHog] content_ignorelist array cannot exceed ${Ng} items. Use css_selector_ignorelist for more complex matching.`), !1;
          sI = II.map((II => II.toLowerCase()))
        }
        return sI.some((II => Pg(WI, II) || Pg(QI, II)))
      }(WI, function(II, RI) {
        for (const sI of RI)
          if (yg(sI)) return hg(sI);
        for (const sI of RI) {
          try {
            if ("pointer" !== (null == oR ? void 0 : oR.getComputedStyle(sI).getPropertyValue("cursor"))) break
          } catch (II) {
            break
          }
          const RI = hg(sI);
          if (RI.safeText || RI.ariaLabel) return RI
        }
        return hg(II)
      }(II, gI)) || fg(gI, sI))
    }
    const WM = II => !II || ng(II, "html") || !jg(II),
      QM = (II, RI) => {
        if (!oR || WM(II)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let sI = !1;
        const WI = [II];
        let QI = II;
        for (; QI.parentNode && !ng(QI, "body");) {
          if (Lg(QI.parentNode)) {
            WI.push(QI.parentNode.host), QI = QI.parentNode.host;
            continue
          }
          const TI = Yg(QI);
          if (!TI) break;
          if (RI || Bg.indexOf(TI.tagName.toLowerCase()) > -1) sI = !0;
          else try {
            const II = oR.getComputedStyle(TI);
            II && "pointer" === II.getPropertyValue("cursor") && (sI = !0)
          } catch (II) {}
          WI.push(TI), QI = TI
        }
        return {
          parentIsUsefulElement: sI,
          targetElementList: WI
        }
      };

    function TM(II) {
      const RI = new Set;
      let sI = 0;
      for (let TI = II; TI.parentNode && !ng(TI, "body"); TI = TI.parentNode) {
        if (sI++ >= 1e3 || RI.has(TI)) return !1;
        RI.add(TI);
        const II = ig(TI);
        if (cs(II, "ph-sensitive") || cs(II, "ph-no-capture")) return !1
      }
      if (cs(ig(II), "ph-include")) return !0;
      const WI = II.type || "";
      if (vs(WI)) switch (WI.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const QI = II.name || II.id || "";
      return !vs(QI) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(QI.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function eM(II) {
      return !!(ng(II, "input") && !["button", "checkbox", "submit", "reset"].includes(II.type) || ng(II, "select") || ng(II, "textarea") || "true" === II.getAttribute("contenteditable"))
    }
    const gM = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      MM = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      OM = [16, 15, 14, 13],
      lM = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      AM = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      cM = /[0-9A-Za-z_]/;

    function zM(II) {
      let RI = 0,
        sI = !1;
      for (let WI = II.length - 1; WI >= 0; WI--) {
        let QI = II.charCodeAt(WI) - 48;
        sI && (QI *= 2, QI > 9 && (QI -= 9)), RI += QI, sI = !sI
      }
      return RI % 10 == 0
    }

    function JM(II) {
      let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (ds(II)) return !1;
      if (vs(II)) {
        if (II = zs(II), RI ? gM.test((II || "").replace(/[- ]/g, "")) : function(II) {
            let RI;
            for (MM.lastIndex = 0; RI = MM.exec(II);) {
              const II = RI[2];
              if (!II) continue;
              const sI = II.replace(/[- ]/g, "");
              for (let RI = 0; sI.length > RI; RI++)
                for (const II of OM) {
                  const WI = RI + II;
                  if (sI.length >= WI) {
                    const II = sI.slice(RI, WI);
                    if (gM.test(II) && zM(II)) return !0
                  }
                }
            }
            return !1
          }(II)) return !1;
        if (RI ? lM.test(II) : function(II) {
            let RI;
            for (AM.lastIndex = 0; RI = AM.exec(II);) {
              const II = RI[1],
                sI = RI[3];
              if (!(II && sI && cM.test(II) && cM.test(sI))) return !0
            }
            return !1
          }(II)) return !1
      }
      return !0
    }

    function qM(II) {
      let RI = Vg(II);
      return RI = `${RI} ${XM(II)}`.trim(), JM(RI) ? RI : ""
    }

    function XM(II) {
      let RI = "";
      return II && II.childNodes && II.childNodes.length && te(II.childNodes, (function(II) {
        var sI;
        if (II && "span" === (null === (sI = II.tagName) || void 0 === sI ? void 0 : sI.toLowerCase())) try {
          const sI = Vg(II);
          RI = `${RI} ${sI}`.trim(), II.childNodes && II.childNodes.length && (RI = `${RI} ${XM(II)}`.trim())
        } catch (II) {
          Ve.error("[AutoCapture]", II)
        }
      })), RI
    }

    function wM(II) {
      return II.replace(/"|\\"/g, '\\"')
    }

    function EM(II) {
      const RI = II.attr__class;
      if (RI) return bs(RI) ? RI : Cg(RI)
    }
    const kM = De("[Dead Clicks]"),
      bM = () => !0,
      xM = II => {
        var RI;
        const sI = !!(null === (RI = II.instance.persistence) || void 0 === RI ? void 0 : RI.get_property(BI)),
          WI = II.instance.config.capture_dead_clicks;
        return Ls(WI) ? WI : !!Ss(WI) || sI
      };
    var SM = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(II, RI, sI) {
        this.instance = II, this.isEnabled = RI, this.onCapture = sI, this.startIfEnabledOrStop()
      }
      onRemoteConfig(II) {
        if (!II.ok) return;
        const RI = II.config;
        "captureDeadClicks" in RI && (this.instance.persistence && this.instance.persistence.register({
          [BI]: RI.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(II) {
        var RI, sI, WI;
        (null === (RI = gs.__PosthogExtensions__) || void 0 === RI ? void 0 : RI.initDeadClicksAutocapture) ? II(): null === (sI = gs.__PosthogExtensions__) || void 0 === sI || null === (WI = sI.loadExternalDependency) || void 0 === WI || WI.call(sI, this.instance, "dead-clicks-autocapture", (RI => {
          RI ? kM.error("failed to load script", RI) : II()
        }))
      }
      _start() {
        var II;
        if (hR) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (II = gs.__PosthogExtensions__) || void 0 === II ? void 0 : II.initDeadClicksAutocapture)) {
            const II = Ss(this.instance.config.capture_dead_clicks) ? bQ({}, this.instance.config.capture_dead_clicks) : {};
            II.__onCapture = this.onCapture, this.onCapture && (II.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = gs.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, II), this._lazyLoadedDeadClicksAutocapture.start(hR), kM.info("starting...")
          }
        } else kM.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, kM.info("stopping..."))
      }
    };
    const HM = De("[SegmentIntegration]");

    function pM(II, RI) {
      let sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const WI = II.config.segment;
      if (!WI) return RI();
      const {
        analytics: QI,
        filterProperties: TI
      } = (II => xs(II.register))(eI = WI) ? {
        analytics: eI
      } : eI;
      var eI;
      ! function(II, RI, sI, WI) {
        const QI = RI => {
            const QI = () => RI.anonymousId() || Qg();
            II.config.get_device_id = QI, WI && RI.id() && (II.register({
              distinct_id: RI.id(),
              $device_id: QI()
            }), II.persistence.set_property(ER, fR)), sI(WI ? void 0 : RI.anonymousId() || void 0)
          },
          TI = RI.user();
        "then" in TI && xs(TI.then) ? TI.then(QI) : QI(TI)
      }(II, QI, (sI => {
        QI.register(function(II, RI) {
          let {
            filterProperties: sI
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || HM.warn("This browser does not have Promise support, and can not use the segment integration");
          const WI = (WI, QI) => {
            if (!QI) return WI;
            const TI = !!RI && WI.event.anonymousId === RI && !WI.event.userId;
            TI || WI.event.userId || WI.event.anonymousId === II.get_distinct_id() || (HM.info("No userId set, resetting PostHog"), II.reset()), TI || (RI = void 0), WI.event.userId && WI.event.userId !== II.get_distinct_id() && (HM.info("UserId set, identifying with PostHog"), II.identify(WI.event.userId));
            let eI = II.calculateEventProperties(QI, WI.event.properties);
            if (!ds(sI)) {
              const II = WI.event.properties || {},
                RI = {};
              for (const sI of Object.keys(eI)) Es.call(II, sI) || (RI[sI] = eI[sI]);
              const QI = ((II, RI) => {
                const sI = bs(II) ? II : [II];
                let WI = bQ({}, RI);
                for (const QI of sI) try {
                  if (WI = QI(WI), ds(WI)) return null
                } catch (II) {
                  return HM.error("Error in Segment filterProperties:", II), null
                }
                return WI
              })(sI, RI);
              if (ds(QI)) return WI;
              eI = QI
            }
            return WI.event.properties = Object.assign({}, eI, WI.event.properties), WI
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: II => WI(II, II.event.event),
            page: II => WI(II, GR),
            identify: II => WI(II, NR),
            screen: II => WI(II, "$screen")
          }
        }(II, sI, {
          filterProperties: TI
        })).then((() => {
          RI()
        }), (II => {
          HM.error("Failed to register the Segment integration", II), RI()
        }))
      }), sI)
    }
    const vM = "posthog-js";

    function KM(II) {
      let {
        organization: RI,
        projectId: sI,
        prefix: WI,
        severityAllowList: QI = ["error"],
        sendExceptionsToPostHog: TI = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return eI => {
        var gI, MI, OI, lI, AI;
        if ("*" !== QI && !QI.includes(eI.level) || !II.__loaded) return eI;
        eI.tags || (eI.tags = {});
        const cI = II.requestRouter.endpointFor("ui", `/project/${II.config.token}/person/${II.get_distinct_id()}`);
        eI.tags["PostHog Person URL"] = cI, II.sessionRecordingStarted() && (eI.tags["PostHog Recording URL"] = II.get_session_replay_url({
          withTimestamp: !0
        }));
        const zI = (null === (gI = eI.exception) || void 0 === gI ? void 0 : gI.values) || [],
          JI = zI.map((II => bQ(bQ({}, II), {}, {
            stacktrace: II.stacktrace ? bQ(bQ({}, II.stacktrace), {}, {
              type: "raw",
              frames: (II.stacktrace.frames || []).map((II => bQ(bQ({}, II), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          qI = {
            $exception_message: (null === (MI = zI[0]) || void 0 === MI ? void 0 : MI.value) || eI.message,
            $exception_type: null === (OI = zI[0]) || void 0 === OI ? void 0 : OI.type,
            $exception_level: eI.level,
            $exception_list: JI,
            $sentry_event_id: eI.event_id,
            $sentry_exception: eI.exception,
            $sentry_exception_message: (null === (lI = zI[0]) || void 0 === lI ? void 0 : lI.value) || eI.message,
            $sentry_exception_type: null === (AI = zI[0]) || void 0 === AI ? void 0 : AI.type,
            $sentry_tags: eI.tags
          };
        var XI;
        return RI && sI && (qI.$sentry_url = (WI || "https://sentry.io/organizations/") + RI + "/issues/?project=" + sI + "&query=" + eI.event_id), TI && (null === (XI = II.exceptions) || void 0 === XI || XI.sendExceptionEvent(qI)), eI
      }
    }
    var rM = class {
        constructor(II, RI, sI, WI, QI, TI) {
          this.name = vM, this.setupOnce = function(eI) {
            eI(KM(II, {
              organization: RI,
              projectId: sI,
              prefix: WI,
              severityAllowList: QI,
              sendExceptionsToPostHog: null == TI || TI
            }))
          }
        }
      },
      dM = class {
        constructor(II) {
          this._onSessionIdChange = (II, RI, sI) => {
            sI && (sI.noSessionId || sI.activityTimeout || sI.sessionPastMaximumLength || sI.crossTabAdoption) && (Ve.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: II,
              changeReason: sI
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
        doPageView(II, RI) {
          var sI;
          const WI = this._previousPageViewProperties(II, RI);
          return this._currentPageview = {
            pathname: null !== (sI = null == oR ? void 0 : oR.location.pathname) && void 0 !== sI ? sI : "",
            pageViewId: RI,
            timestamp: II
          }, this._instance.scrollManager.resetContext(), WI
        }
        doPageLeave(II) {
          var RI;
          return this._previousPageViewProperties(II, null === (RI = this._currentPageview) || void 0 === RI ? void 0 : RI.pageViewId)
        }
        doEvent() {
          var II;
          return {
            $pageview_id: null === (II = this._currentPageview) || void 0 === II ? void 0 : II.pageViewId
          }
        }
        _previousPageViewProperties(II, RI) {
          const sI = this._currentPageview;
          if (!sI) return {
            $pageview_id: RI
          };
          let WI = {
            $pageview_id: RI,
            $prev_pageview_id: sI.pageViewId
          };
          const QI = this._instance.scrollManager.getContext();
          if (QI && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: II,
              lastScrollY: RI,
              maxScrollY: sI,
              maxContentHeight: TI,
              lastContentY: eI,
              maxContentY: gI
            } = QI;
            if (!(ps(II) || ps(RI) || ps(sI) || ps(TI) || ps(eI) || ps(gI))) {
              II = Math.ceil(II), RI = Math.ceil(RI), sI = Math.ceil(sI), TI = Math.ceil(TI), eI = Math.ceil(eI), gI = Math.ceil(gI);
              const QI = II > 1 ? os(RI / II, 0, 1, Ve) : 1,
                MI = II > 1 ? os(sI / II, 0, 1, Ve) : 1,
                OI = TI > 1 ? os(eI / TI, 0, 1, Ve) : 1,
                lI = TI > 1 ? os(gI / TI, 0, 1, Ve) : 1;
              WI = fe(WI, {
                $prev_pageview_last_scroll: RI,
                $prev_pageview_last_scroll_percentage: QI,
                $prev_pageview_max_scroll: sI,
                $prev_pageview_max_scroll_percentage: MI,
                $prev_pageview_last_content: eI,
                $prev_pageview_last_content_percentage: OI,
                $prev_pageview_max_content: gI,
                $prev_pageview_max_content_percentage: lI
              })
            }
          }
          return sI.pathname && (WI.$prev_pageview_pathname = sI.pathname), sI.timestamp && (WI.$prev_pageview_duration = (II.getTime() - sI.timestamp.getTime()) / 1e3), WI
        }
      };
    const jM = ["flags", "surveys"],
      nM = {
        [SI]: {
          exposure: "hidden"
        },
        [KI]: {
          exposure: "hidden"
        },
        [rI]: {
          exposure: "hidden"
        },
        [LI]: {
          exposure: "hidden"
        },
        [jI]: {
          exposure: "hidden"
        },
        [ZI]: {
          exposure: "hidden"
        },
        [CI]: {
          exposure: "event"
        },
        [FI]: {
          exposure: "hidden"
        },
        [fI]: {
          exposure: "hidden"
        },
        [iI]: {
          exposure: "event"
        },
        [mI]: {
          exposure: "hidden"
        },
        [VI]: {
          exposure: "event"
        },
        [DI]: {
          exposure: "event"
        },
        [BI]: {
          exposure: "event"
        },
        [tI]: {
          exposure: "hidden"
        },
        [YI]: {
          exposure: "event"
        },
        [UI]: {
          exposure: "hidden"
        },
        [GI]: {
          exposure: "hidden"
        },
        [yI]: {
          exposure: "hidden"
        },
        [hI]: {
          exposure: "event"
        },
        [uI]: {
          exposure: "event",
          shouldSkipFromEventProperties: II => rs(II)
        },
        [IR]: {
          exposure: "event"
        },
        [RR]: {
          exposure: "event"
        },
        [sR]: {
          exposure: "event"
        },
        [WR]: {
          exposure: "event"
        },
        [QR]: {
          exposure: "hidden"
        },
        [zI]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [gI]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [eI]: {
          exposure: "hidden"
        },
        [MI]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [EI]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [AI]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [cI]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [kI]: {
          exposure: "hidden"
        },
        [bI]: {
          exposure: "hidden"
        },
        [qI]: {
          exposure: "hidden"
        },
        [JI]: {
          exposure: "hidden"
        },
        [eR]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [gR]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [MR]: {
          exposure: "event"
        },
        [OR]: {
          exposure: "hidden"
        },
        [lR]: {
          exposure: "hidden"
        },
        [AR]: {
          exposure: "hidden"
        },
        [cR]: {
          exposure: "hidden"
        },
        [zR]: {
          exposure: "hidden"
        },
        [JR]: {
          exposure: "event"
        },
        [qR]: {
          exposure: "event"
        },
        [XR]: {
          exposure: "event"
        },
        [wR]: {
          exposure: "event"
        },
        [XI]: {
          exposure: "hidden"
        },
        [wI]: {
          exposure: "hidden"
        },
        [TR]: {
          exposure: "event"
        },
        [OI]: {
          exposure: "hidden"
        },
        [lI]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [ER]: {
          exposure: "hidden"
        },
        [kR]: {
          exposure: "hidden"
        },
        [bR]: {
          exposure: "hidden"
        },
        [xR]: {
          exposure: "hidden"
        },
        [SR]: {
          exposure: "hidden"
        },
        [HR]: {
          exposure: "hidden"
        },
        [pR]: {
          exposure: "hidden"
        },
        [NI]: {
          exposure: "event"
        },
        [aI]: {
          exposure: "event"
        },
        [oI]: {
          exposure: "event"
        },
        [PI]: {
          exposure: "event"
        },
        [rR]: {
          exposure: "event"
        },
        [dR]: {
          exposure: "event"
        },
        [jR]: {
          exposure: "hidden"
        },
        [nR]: {
          exposure: "hidden"
        },
        [ZR]: {
          exposure: "hidden"
        },
        [LR]: {
          exposure: "hidden"
        },
        [CR]: {
          exposure: "hidden"
        },
        [FR]: {
          exposure: "hidden"
        },
        [iR]: {
          exposure: "hidden"
        },
        [mR]: {
          exposure: "hidden"
        },
        [VR]: {
          exposure: "hidden"
        },
        [DR]: {
          exposure: "event"
        }
      },
      ZM = [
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
      LM = II => {
        const RI = nM[II];
        if (RI) return RI;
        for (const [sI, WI] of ZM)
          if (0 === II.indexOf(sI)) return WI
      };

    function CM() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (WI) {
        return
      }
    }
    const FM = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (WI) {
          return !1
        }
      },
      iM = (II, RI) => II >= RI && FM(),
      mM = (II, RI, sI, WI) => {
        if (0 === II) {
          if (FM()) {
            const II = RI + 1;
            return II === sI && WI(), II
          }
          return RI
        }
        return 0
      },
      VM = (II, RI) => {
        try {
          let sI;
          return JSON.stringify(II, ((II, RI) => {
            var WI;
            return Vs(RI) ? (null !== (WI = sI) && void 0 !== WI || (sI = new WeakMap), sI.has(RI) || sI.set(RI, ue(RI)), sI.get(RI)) : "bigint" == typeof RI ? RI.toString() : RI
          }), RI)
        } catch (RI) {
          return Xs(II)
        }
      },
      DM = II => {
        const RI = null == hR ? void 0 : hR.createElement("a");
        return ps(RI) ? null : (RI.href = II, RI)
      },
      BM = function(II, RI) {
        const sI = ((II.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let WI;
        for (let QI = 0; sI.length > QI; QI++) {
          const II = sI[QI].split("=");
          if (II[0] === RI) {
            WI = II;
            break
          }
        }
        if (!bs(WI) || 2 > WI.length) return "";
        {
          let II = WI[1];
          try {
            II = decodeURIComponent(II)
          } catch (RI) {
            Ve.error("Skipping decoding for malformed query param: " + II)
          }
          return II.replace(/\+/g, " ")
        }
      },
      tM = function(II, RI, sI) {
        if (!II || !RI || !RI.length) return II;
        const WI = II.split("#"),
          QI = WI[1],
          TI = (WI[0] || "").split("?"),
          eI = TI[1],
          gI = TI[0],
          MI = (eI || "").split("&"),
          OI = [];
        for (let AI = 0; MI.length > AI; AI++) {
          const II = MI[AI].split("=");
          bs(II) && (RI.includes(II[0]) ? OI.push(II[0] + "=" + sI) : OI.push(MI[AI]))
        }
        let lI = gI;
        return null != eI && (lI += "?" + OI.join("&")), null != QI && (lI += "#" + QI), lI
      },
      fM = function(II, RI) {
        const sI = II.match(new RegExp(RI + "=([^&]*)"));
        return sI ? sI[1] : null
      },
      YM = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      UM = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...YM],
      GM = "<masked>",
      uM = ["li_fat_id"];

    function NM(II, RI, sI) {
      if (!hR) return {};
      const WI = RI ? [...YM, ...sI || []] : [],
        QI = aM(tM(hR.URL, WI, GM), II),
        TI = function() {
          const II = {};
          return te(uM, (function(RI) {
            const sI = ye(RI);
            II[RI] = sI || null
          })), II
        }();
      return fe(TI, QI)
    }

    function aM(II, RI) {
      const sI = UM.concat(RI || []),
        WI = {};
      return te(sI, (function(RI) {
        const sI = BM(II, RI);
        WI[RI] = sI || null
      })), WI
    }

    function oM(II) {
      const RI = function(II) {
          return II ? 0 === II.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === II.search("https?://(.*)bing.com") ? "bing" : 0 === II.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === II.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(II),
        sI = "yahoo" != RI ? "q" : "p",
        WI = {};
      if (!rs(RI)) {
        WI.$search_engine = RI;
        const II = hR ? BM(hR.referrer, sI) : "";
        II.length && (WI.ph_keyword = II)
      }
      return WI
    }

    function PM() {
      return navigator.language || navigator.userLanguage
    }

    function yM() {
      const II = PM();
      return "string" == typeof II ? II.split("-")[0] : void 0
    }
    const hM = "$direct";

    function IO() {
      return (null == hR ? void 0 : hR.referrer) || hM
    }

    function RO(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const WI = II ? [...YM, ...RI || []] : [],
        QI = sI ? cQ(null == Is ? void 0 : Is.href) : null == Is ? void 0 : Is.href,
        TI = null == QI ? void 0 : QI.substring(0, 1e3);
      return {
        r: IO().substring(0, 1e3),
        u: TI ? tM(TI, WI, GM) : void 0
      }
    }

    function sO(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var sI;
      const {
        r: WI,
        u: QI
      } = II, TI = RI ? cQ(QI) : QI, eI = {
        $referrer: WI,
        $referring_domain: null == WI ? void 0 : WI == hM ? hM : null === (sI = DM(WI)) || void 0 === sI ? void 0 : sI.host
      };
      if (TI) {
        eI.$current_url = TI;
        const II = DM(TI);
        eI.$host = null == II ? void 0 : II.host, eI.$pathname = null == II ? void 0 : II.pathname;
        const RI = aM(TI);
        fe(eI, RI)
      }
      if (WI) {
        const II = oM(WI);
        fe(eI, II)
      }
      return eI
    }

    function WO() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (WI) {
        return
      }
    }
    const QO = {
        flags: lI,
        surveys: gR
      },
      TO = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      eO = II => `${II}_cookie_identity_change_pending`,
      gO = II => {
        let RI = "",
          sI = 0;
        for (const WI of II) {
          const II = encodeURIComponent(JSON.stringify(WI).slice(1, -1)).length;
          if (sI + II > 1e3) break;
          RI += WI, sI += II
        }
        return RI
      },
      MO = "main",
      OO = [zI, gI, MI, EI, AI, lI, cI, qI],
      lO = II => -1 !== OO.indexOf(II),
      AO = [jI, ZI],
      cO = II => -1 !== AO.indexOf(II),
      zO = (II, RI) => {
        try {
          return JSON.stringify(II) === JSON.stringify(RI)
        } catch (TI) {
          return II === RI
        }
      },
      JO = II => {
        if (!II) return {};
        const RI = JSON.parse(II);
        return Ss(RI) ? RI : {}
      },
      qO = (II, RI) => {
        te(II, ((sI, WI) => {
          const QI = LM(WI);
          QI && "event" !== QI.exposure || {}.hasOwnProperty.call(RI, WI) || delete II[WI]
        }))
      };
    var XO = class {
      constructor(II, RI) {
        let sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !II.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = II, this._ownsSplitStorage = sI, this.props = {}, this._campaign_params_url = void 0, this._name = (II => {
            let RI = "";
            return II.token && (RI = II.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), II.persistence_name ? "ph_" + II.persistence_name : "ph_" + RI + "_posthog"
          })(II), this._disabled = II.disable_persistence || !!RI, this.Sq = this._buildStorage(II), this._splitStorage = this._resolveSplitStorage(II), this.load(WI), this._markLoadedCrossTabFeatureFlagChangesPending(), II.debug && Ve.info("Persistence loaded", II.persistence, bQ({}, this.props)), this.update_config(II, II, RI), this.save(), oR) {
          const II = () => this.flush();
          oe(oR, "beforeunload", II, {
            capture: !1
          }), oe(oR, "pagehide", II, {
            capture: !1
          }), this._onStorage = II => {
            if (this._splitStorageEligible && (!II.storageArea || II.storageArea === (null == oR ? void 0 : oR.localStorage)) && II.key)
              if (II.key !== this._name) {
                if (this._splitStorage) {
                  const RI = jM.find((RI => II.key === this._groupEntryName(RI)));
                  RI && this._syncCrossTabFeatureFlagProperties(II.key, RI)
                }
              } else this._syncCrossTabFeatureFlagProperties(II.key, MO)
          }, oe(oR, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(II) {
        Object.entries(II).forEach((II => {
          let [RI, sI] = II;
          const WI = this._pendingCrossTabFeatureFlagChanges.get(RI);
          if (!lO(RI) || !0 === WI) return;
          if (!0 === sI) return void this._setCrossTabFeatureFlagChangesPending(RI, !0);
          const QI = new Set(WI || []);
          sI.forEach((II => QI.add(II))), QI.size && this._setCrossTabFeatureFlagChangesPending(RI, QI)
        }))
      }
      onCrossTabFeatureFlagChange(II) {
        return this._crossTabFeatureFlagHandlers.add(II), () => this._crossTabFeatureFlagHandlers.delete(II)
      }
      destroy() {
        this._onStorage && oR && (oR.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(II, RI) {
        let sI, WI, QI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (WI = Ag._get(II), rs(WI)) {
            const II = this._slotWriteState(RI);
            return II.storageValue = null, RI !== MO && (II.persisted = !1), !1
          }
          sI = JO(WI)
        } catch (II) {
          return !1
        }
        const TI = RI === MO ? sI : Ag._parse(this._name);
        if (TI && this._hasCrossTabFeatureFlagIdentityMismatch(TI)) return !1;
        const eI = this._mergeCrossTabFeatureFlagProperties(sI, RI, QI);
        return RI === MO && this._splitStorage && !zO(this._partitionProps().main, sI) || this._rememberCrossTabStorageFingerprint(sI, RI, !0, WI), eI
      }
      _hasCrossTabFeatureFlagIdentityMismatch(II) {
        const RI = this.props[HI],
          sI = II[HI];
        return !ps(RI) && !ps(sI) && RI !== sI
      }
      _rememberCrossTabStorageFingerprint(II, RI, sI, WI) {
        const QI = this._slotWriteState(RI);
        QI.storageValue = WI, RI !== MO && (QI.persisted = sI);
        try {
          QI.fingerprint = this._entryFingerprint(II, RI)
        } catch (II) {
          QI.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(II, RI, sI) {
        let WI = !1;
        return OO.forEach((sI => {
          var QI;
          const TI = null === (QI = LM(sI)) || void 0 === QI ? void 0 : QI.storageGroup;
          if (RI === MO && this._splitStorage && TI || RI !== MO && TI !== RI) return;
          const eI = sI in II,
            gI = this._mergePendingCrossTabFeatureFlagChanges(sI, eI ? II[sI] : void 0),
            MI = this._pendingCrossTabFeatureFlagChanges.has(sI) ? sI in this.props : eI;
          MI === sI in this.props && zO(gI, this.props[sI]) || (MI ? this._setProp(sI, gI, !1) : this._deleteProp(sI, !1), WI = !0)
        })), WI && sI && this._crossTabFeatureFlagHandlers.forEach((II => II())), WI
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const II = Ag._get(this._name),
            RI = this._slotWriteState(MO);
          let sI, WI = !1,
            QI = !1;
          if (II !== RI.storageValue)
            if (rs(II)) RI.storageValue = null;
            else {
              if (sI = JO(II), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(sI), this._crossTabFeatureFlagIdentityMismatch) return !1;
              QI = this._mergeCrossTabFeatureFlagProperties(sI, MO, !1), !this._splitStorage || zO(this._partitionProps().main, sI) ? this._rememberCrossTabStorageFingerprint(sI, MO, !0, II) : RI.storageValue = II, WI = !0
            } return this._splitStorage && jM.forEach((II => {
            const RI = Ag._get(this._groupEntryName(II)),
              TI = this._slotWriteState(II),
              eI = sI || {},
              gI = WI && OO.some((RI => {
                var sI;
                return (null === (sI = LM(RI)) || void 0 === sI ? void 0 : sI.storageGroup) === II && RI in eI
              }));
            if (RI === TI.storageValue && !gI) return;
            if (rs(RI)) return TI.storageValue = null, TI.persisted = !1, void(gI && (QI = this._mergeCrossTabFeatureFlagProperties(eI, II, !1) || QI));
            const MI = JO(RI);
            QI = this._mergeCrossTabFeatureFlagProperties(MI, II, !1) || QI, this._rememberCrossTabStorageFingerprint(MI, II, !0, RI)
          })), QI
        } catch (WI) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(II, RI) {
        this._pendingCrossTabFeatureFlagChanges.set(II, RI);
        const sI = LM(II);
        (null == sI ? void 0 : sI.volatile) || (this._slotWriteState((this._splitStorage ? null == sI ? void 0 : sI.storageGroup : void 0) || MO).fingerprint = void 0, this._markGroupDirty(II))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        OO.forEach((II => this._pendingCrossTabFeatureFlagChanges.set(II, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const II = Ag._get(this._name),
            RI = JO(II);
          this._slotWriteState(MO).storageValue = II, OO.forEach((II => {
            var sI;
            const WI = this._splitStorage ? null === (sI = LM(II)) || void 0 === sI ? void 0 : sI.storageGroup : void 0,
              QI = WI ? Ag._get(this._groupEntryName(WI)) : null;
            if (WI) {
              const II = this._slotWriteState(WI);
              II.storageValue = QI, II.persisted = !rs(QI)
            }
            const TI = WI && !rs(QI) ? JO(QI) : RI;
            II in this.props ? this._markPendingCrossTabFeatureFlagChanges(II, TI[II], this.props[II]) : II in TI && this._setCrossTabFeatureFlagChangesPending(II, !0)
          }))
        } catch (WI) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(II, RI) {
        const sI = this._pendingCrossTabFeatureFlagChanges.get(II);
        if (!sI) return RI;
        if (!0 === sI) return this.props[II];
        if ("$active_feature_flags" === II) {
          const WI = new Set(bs(RI) ? RI : []),
            QI = new Set(bs(this.props[II]) ? this.props[II] : []);
          return sI.forEach((II => QI.has(II) ? WI.add(II) : WI.delete(II))), Array.from(WI)
        }
        const WI = Ss(RI) ? bQ({}, RI) : {},
          QI = Ss(this.props[II]) ? this.props[II] : {};
        return sI.forEach((II => {
          II in QI ? WI[II] = QI[II] : delete WI[II]
        })), WI
      }
      _markPendingCrossTabFeatureFlagChanges(II, RI, sI) {
        if (!lO(II)) return;
        const WI = this._pendingCrossTabFeatureFlagChanges.get(II);
        if (!0 === WI) return;
        let QI = RI;
        if (this._splitStorageEligible) try {
          var TI;
          const RI = this._splitStorage ? null === (TI = LM(II)) || void 0 === TI ? void 0 : TI.storageGroup : void 0,
            sI = RI ? this._groupEntryName(RI) : this._name;
          QI = JO(Ag._get(sI))[II]
        } catch (II) {}
        const eI = new Set(WI || []);
        if ("$active_feature_flags" === II) {
          if (!ps(RI) && !bs(RI) || !ps(QI) && !bs(QI) || !bs(sI)) return void this._setCrossTabFeatureFlagChangesPending(II, !0);
          const WI = new Set(RI || []),
            TI = new Set(QI || []),
            gI = new Set(sI);
          new Set([...WI, ...gI]).forEach((II => {
            WI.has(II) !== gI.has(II) && eI.add(II)
          })), eI.forEach((II => {
            TI.has(II) === gI.has(II) && eI.delete(II)
          }))
        } else {
          if (!Ss(sI)) return void(zO(QI, sI) ? this._pendingCrossTabFeatureFlagChanges.delete(II) : this._setCrossTabFeatureFlagChangesPending(II, !0));
          {
            if (!ps(RI) && !Ss(RI) || ps(RI) && Hs(sI) && ps(QI)) return void this._setCrossTabFeatureFlagChangesPending(II, !0);
            const WI = Ss(RI) ? RI : {},
              TI = Ss(QI) ? QI : {};
            new Set([...Object.keys(WI), ...Object.keys(sI)]).forEach((II => {
              II in WI == II in sI && zO(WI[II], sI[II]) || eI.add(II)
            })), eI.forEach((II => {
              II in TI == II in sI && zO(TI[II], sI[II]) && eI.delete(II)
            }))
          }
        }
        eI.size ? this._setCrossTabFeatureFlagChangesPending(II, eI) : this._pendingCrossTabFeatureFlagChanges.delete(II)
      }
      _saveDebounceMs() {
        var II;
        const RI = null === (II = this._config) || void 0 === II ? void 0 : II.persistence_save_debounce_ms;
        return ns(RI) && RI > 0 ? RI : 0
      }
      _rememberCurrentCookieProperties(II) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (II) try {
            const RI = wg(II, this._config.cookie_persisted_properties || []),
              sI = kg(RI, this._config.cookie_persisted_properties || []),
              WI = JSON.stringify(RI) + "|" + JSON.stringify(sI),
              QI = Og._get(this._name) || void 0;
            QI && xg(this._name, QI) === WI && (this._lastSeenCookiePropertiesFingerprint = WI, this._lastSeenMainCookieValue = QI)
          } catch (II) {} else try {
            const II = Og._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = II ? xg(this._name, II) : void 0, this._lastSeenMainCookieValue = II
          } catch (II) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(II) {
        let RI, sI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !sI || this._cookieSyncSuppressed || !II.cookieWinsOnConflict || "localstorage+cookie" !== II.persistence.toLowerCase()) return !1;
        try {
          RI = Og._get(this._name) || void 0
        } catch (II) {}
        if (!RI || RI === this._lastSeenMainCookieValue) return !1;
        const WI = xg(this._name, RI);
        let QI;
        try {
          QI = Xg(JSON.parse(RI))
        } catch (II) {
          return !1
        }
        if ((Og._get(this._name) || void 0) !== RI) return !1;
        this._lastSeenCookiePropertiesFingerprint = WI, this._lastSeenMainCookieValue = RI;
        const TI = bg(this._name, RI),
          eI = [...zg, ...TI.properties],
          cI = {};
        if (Object.keys(QI).forEach((II => {
            const RI = QI[II];
            (ps(RI) || rs(RI) || "" === RI || "$user_state" === II && "anonymous" !== RI && "identified" !== RI) && (cI[II] = !0, delete QI[II])
          })), Hs(QI)) return !1;
        const wI = "distinct_id" in QI || "anonymous" === QI.$user_state || "identified" === QI.$user_state,
          kI = this.props,
          bI = kI[HI],
          xI = kI[ER],
          SI = fe({}, kI);
        [...zg, ...II.cookie_persisted_properties || []].forEach((II => {
          if (-1 !== eI.indexOf(II) && !(II in QI) && !cI[II] && (wI || "distinct_id" !== II && "$user_state" !== II)) {
            const RI = SI[II];
            (TI.isValid || -1 === zg.indexOf(II) || !1 !== RI && 0 !== RI) && delete SI[II]
          }
        })), this.props = fe(SI, QI), OO.forEach((II => {
          const RI = II in this.props;
          II in kI === RI && zO(kI[II], this.props[II]) || (RI ? this._markPendingCrossTabFeatureFlagChanges(II, kI[II], this.props[II]) : this._setCrossTabFeatureFlagChangesPending(II, !0))
        })), !wI || "$user_state" in QI || "$user_state" in this.props || this._setProp(ER, tR);
        const pI = this.props[HI],
          vI = this.props[ER];
        return !wI || pI === bI && vI === xI || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, vg._set(eO(this._name), !0), this._deleteProp(qI), this._deleteProp(gI), this._deleteProp(zI), this._deleteProp(MI), this._deleteProp(EI), this._deleteProp(AI), this._deleteProp(lI), this._deleteProp(OI), this._deleteProp(XI), "anonymous" !== vI || "identified" !== xI && "anonymous" !== QI.$user_state && (ps(bI) || pI === bI) || (qO(this.props, QI), this._deleteProp(JI)), "identified" === vI ? this.props.$user_id = pI : delete this.props.$user_id, this._deleteProp(KI)), !0
      }
      consumeCookieIdentityChange() {
        const II = eO(this._name),
          RI = this._cookieIdentityChangePending || !!vg._get(II);
        return this._cookieIdentityChangePending = !1, RI && vg._remove(II), RI
      }
      _beginCookieSyncSuppression() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !II || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (ps(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[MO], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          II ? this._publishSuppressedCookieSnapshot() : ps(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(II) {
        -1 === TO.indexOf(II.persistence.toLowerCase()) && (Ve.critical("Unknown persistence type " + II.persistence + "; falling back to localStorage+cookie"), II.persistence = "localStorage+cookie");
        const RI = function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const WI = [...zg, ...II];
          return bQ(bQ({}, Ag), {}, {
            _parse(II) {
              try {
                let TI, eI = {};
                try {
                  TI = Og._get(II) || void 0, eI = TI ? Xg(JSON.parse(TI)) : {}
                } catch (II) {}
                const gI = JSON.parse(Ag._get(II) || "{}");
                let MI;
                if (RI) {
                  const RI = bg(II, TI),
                    sI = [...zg, ...RI.properties],
                    OI = {};
                  Object.keys(eI).forEach((II => {
                    const RI = eI[II];
                    rs(RI) || "" === RI || "$user_state" === II && "anonymous" !== RI && "identified" !== RI || (OI[II] = RI)
                  }));
                  const lI = "distinct_id" in OI || "anonymous" === OI.$user_state || "identified" === OI.$user_state;
                  if (Object.keys(OI).length > 0) {
                    var QI;
                    const II = gI[HI],
                      TI = null !== (QI = gI.$user_state) && void 0 !== QI ? QI : tR;
                    WI.forEach((II => {
                      if (-1 !== sI.indexOf(II) && !(II in eI) && (lI || "distinct_id" !== II && "$user_state" !== II)) {
                        const sI = gI[II];
                        (RI.isValid || -1 === zg.indexOf(II) || !1 !== sI && 0 !== sI) && delete gI[II]
                      }
                    })), !lI || "$user_state" in eI || "$user_state" in gI || (gI[ER] = tR), !lI || ("distinct_id" in OI ? OI[HI] : gI[HI]) === II && ("$user_state" in OI ? OI[ER] : gI[ER]) === TI || (cg.forEach((II => delete gI[II])), "identified" === OI.$user_state && "distinct_id" in OI ? gI.$user_id = OI[HI] : delete gI.$user_id, "identified" !== OI.$user_state && (delete gI[TR], delete gI[JI]), delete gI.__alias)
                  }
                  MI = fe(gI, OI)
                } else MI = fe(eI, gI);
                return sI() || Ag._set(II, MI), MI
              } catch (II) {}
              return null
            },
            _set(sI, WI, QI, TI, eI, gI) {
              const MI = Ag._set(sI, WI, void 0, void 0, gI);
              try {
                const OI = wg(WI, II);
                if (Object.keys(OI).length) {
                  if (RI) {
                    const RI = Jg(sI),
                      lI = kg(OI, II);
                    if (Og._set(RI, lI, QI, TI, eI, gI), Og._get(RI) !== JSON.stringify(lI)) {
                      Og._remove(RI, TI);
                      const II = wg(WI);
                      return Og._set(sI, II, QI, TI, eI, gI), MI
                    }
                  }
                  Og._set(sI, OI, QI, TI, eI, gI)
                }
              } catch (II) {
                Ag._error(II)
              }
              return MI
            },
            _remove(II, RI) {
              try {
                null == oR || oR.localStorage.removeItem(II), Og._remove(II, RI), Og._remove(Jg(II), RI)
              } catch (II) {
                Ag._error(II)
              }
            }
          })
        }(II.cookie_persisted_properties || [], II.cookieWinsOnConflict, (() => !!this._disabled));
        let sI, WI = !1,
          QI = !1;
        const TI = II.persistence.toLowerCase();
        return "localstorage" === TI && Ag._is_supported() ? (sI = Ag, QI = !0) : "localstorage+cookie" === TI && RI._is_supported() ? (sI = RI, QI = !0, WI = !0) : "sessionstorage" === TI && vg._is_supported() ? sI = vg : "memory" === TI ? sI = Hg : "cookie" === TI && Og._is_supported() ? (sI = Og, WI = !0) : RI._is_supported() ? (sI = RI, QI = !0, WI = !0) : Og._is_supported() ? (sI = Og, WI = !0) : sI = Hg, this._splitStorageEligible = QI, this._storesIdentityInCookie = WI, sI
      }
      _groupEntryName(II) {
        return `${this._name}__${II}`
      }
      _resolveSplitStorage(II) {
        return this._splitStorageEligible && !!II.split_storage
      }
      properties() {
        const II = {};
        return te(this.props, ((RI, sI) => {
          const WI = LM(sI);
          if (!WI || "event" === WI.exposure) {
            var QI;
            if (null == WI || null === (QI = WI.shouldSkipFromEventProperties) || void 0 === QI ? void 0 : QI.call(WI, RI)) return;
            II[sI] = RI
          }
        })), II
      }
      load() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !II) return;
        const RI = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          sI = RI ? Ag._parse(this._name) : null;
        let WI = {};
        if (RI) try {
          WI = Xg(Og._parse(this._name)), te(WI, ((II, RI) => {
            (ps(II) || rs(II) || "" === II) && delete WI[RI]
          }))
        } catch (II) {}
        const QI = this.Sq._parse(this._name);
        if (QI && (this.props = fe({}, QI)), this._splitStorage && this._loadGroupEntries(), RI && QI) {
          var TI, eI;
          const II = null == sI ? void 0 : sI[HI],
            RI = null !== (TI = null == sI ? void 0 : sI.$user_state) && void 0 !== TI ? TI : tR,
            gI = QI[HI],
            MI = null !== (eI = QI.$user_state) && void 0 !== eI ? eI : tR;
          if (gI !== II || MI !== RI) {
            this._cookieIdentityChangePending = !0, this._disabled || vg._set(eO(this._name), !0);
            const sI = fe({}, this.props);
            cg.forEach((II => delete sI[II])), "anonymous" !== MI || "identified" !== RI && "anonymous" !== WI.$user_state && (ps(II) || gI === II) || (qO(sI, WI), delete sI[JI]), this.props = sI;
            const QI = new Set;
            cg.forEach((II => {
              var RI;
              const sI = null === (RI = LM(II)) || void 0 === RI ? void 0 : RI.storageGroup;
              sI && QI.add(sI)
            })), QI.forEach((II => {
              if (this._disabled) return;
              const RI = {};
              te(this.props, ((sI, WI) => {
                var QI;
                (null === (QI = LM(WI)) || void 0 === QI ? void 0 : QI.storageGroup) === II && (RI[WI] = sI)
              })), Hs(RI) ? (Ag._remove(this._groupEntryName(II)), this._slotState[II] = {}) : Ag._set(this._groupEntryName(II), RI) && (this._slotState[II] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(RI, II)
              })
            }))
          }
        }
        vg._get(eO(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const II of jM) {
          const RI = Ag._parse(this._groupEntryName(II));
          if (RI && !Hs(RI)) {
            const sI = this._slotWriteState(II);
            sI.persisted = !0, this._mainCarriesGroupKey(II) || (sI.fingerprint = this._entryFingerprint(RI, II)), this._groupEntryIsStale(II, RI) || fe(this.props, RI)
          }
        }
      }
      _mainCarriesGroupKey(II) {
        return Object.keys(this.props).some((RI => {
          var sI;
          return (null === (sI = LM(RI)) || void 0 === sI ? void 0 : sI.storageGroup) === II
        }))
      }
      _groupEntryIsStale(II, RI) {
        const sI = QO[II];
        if (!sI) return !1;
        const WI = RI[sI],
          QI = this.props[sI];
        return ns(WI) && ns(QI) && QI > WI
      }
      refreshKey(II) {
        var RI;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(II)) return;
        const sI = this._splitStorage ? null === (RI = LM(II)) || void 0 === RI ? void 0 : RI.storageGroup : void 0,
          WI = sI ? Ag._parse(this._groupEntryName(sI)) : this.Sq._parse(this._name);
        if (WI && II in WI) this._setProp(II, WI[II], !1);
        else {
          if (sI) {
            const RI = this.Sq._parse(this._name);
            if (RI && II in RI) return void this._setProp(II, RI[II], !1)
          }
          this._deleteProp(II, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const II = this._saveDebounceMs();
        II > 0 ? ps(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), II)) : this._writeNow()
      }
      flush() {
        ps(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !II) return;
        II || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || AO.forEach((II => this.refreshKey(II))));
        const RI = !II && !this._storageMigrationInProgress;
        RI || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const sI = !!RI && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && Ve.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(sI && this._crossTabFeatureFlagHandlers.forEach((II => II())));
        const WI = this._writeEntry(this.Sq, this._name, this.props, MO);
        "written" === WI && this._rememberCurrentCookieProperties(this.props), "failed" !== WI && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), sI && this._crossTabFeatureFlagHandlers.forEach((II => II()))
      }
      _writeNowSplit() {
        const {
          main: II,
          groups: RI
        } = this._partitionProps(), sI = this._writeEntry(this.Sq, this._name, II, MO);
        "written" === sI && this._rememberCurrentCookieProperties(II), "failed" !== sI && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), OO.forEach((II => {
          var RI;
          (null === (RI = LM(II)) || void 0 === RI ? void 0 : RI.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(II)
        })));
        for (const QI of jM) {
          var WI;
          const II = RI[QI];
          if (Hs(II) && !(null === (WI = this._slotState[QI]) || void 0 === WI ? void 0 : WI.persisted)) {
            OO.forEach((II => {
              var RI;
              (null === (RI = LM(II)) || void 0 === RI ? void 0 : RI.storageGroup) === QI && this._pendingCrossTabFeatureFlagChanges.delete(II)
            }));
            continue
          }
          const sI = this._writeEntry(Ag, this._groupEntryName(QI), II, QI);
          "failed" !== sI && OO.forEach((II => {
            const RI = LM(II);
            (null == RI ? void 0 : RI.storageGroup) !== QI || "written" !== sI && RI.volatile || this._pendingCrossTabFeatureFlagChanges.delete(II)
          }))
        }
      }
      _partitionProps() {
        const II = {},
          RI = {
            flags: {},
            surveys: {}
          };
        return te(this.props, ((sI, WI) => {
          var QI;
          const TI = null === (QI = LM(WI)) || void 0 === QI ? void 0 : QI.storageGroup;
          TI ? RI[TI][WI] = sI : II[WI] = sI
        })), {
          main: II,
          groups: RI
        }
      }
      _entryFingerprint(II, RI) {
        if (RI === MO) return JSON.stringify(II) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const sI = {};
        return te(II, ((II, RI) => {
          var WI;
          sI[RI] = (null === (WI = LM(RI)) || void 0 === WI ? void 0 : WI.volatile) ? "__volatile__" : II
        })), JSON.stringify(sI)
      }
      _writeEntry(II, RI, sI, WI) {
        const QI = this._slotWriteState(WI);
        if (WI !== MO && !QI.YJ && !ps(QI.fingerprint)) return "skipped";
        let TI;
        try {
          if (TI = this._entryFingerprint(sI, WI), TI === QI.fingerprint) return QI.YJ = !1, "skipped"
        } catch (II) {
          TI = void 0
        }
        return II._set(RI, sI, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (QI.YJ = !1, WI !== MO && (QI.persisted = !0), ps(TI) || (QI.fingerprint = TI), this._splitStorageEligible && (QI.storageValue = Ag._get(RI)), "written") : (this._config.debug && Ve.warn(`failed to persist storage entry "${RI}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: II = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), ps(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.Sq._remove(this._name, !1), this.Sq._remove(this._name, !0), !II && this._ownsSplitStorage)
          for (const RI of jM) Ag._remove(this._groupEntryName(RI));
        II ? delete this._slotState[MO] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(II, RI, sI) {
        if (Ss(II)) {
          this.syncCookieProperties(), ps(RI) && (RI = "None"), this._expire_days = ps(sI) ? this._default_expiry : sI;
          let WI = !1;
          if (te(II, ((II, sI) => {
              this.props.hasOwnProperty(sI) && this.props[sI] !== RI || (this._setProp(sI, II), WI = !0)
            })), WI) return this.save(), !0
        }
        return !1
      }
      register(II, RI) {
        if (Ss(II)) {
          this.syncCookieProperties(), this._expire_days = ps(RI) ? this._default_expiry : RI;
          let sI = !1;
          if (te(II, ((RI, WI) => {
              II.hasOwnProperty(WI) && (this.props[WI] !== RI || Ss(RI) || bs(RI)) && (this._setProp(WI, RI), sI = !0)
            })), sI) return this.save(), !0
        }
        return !1
      }
      unregister(II) {
        this.syncCookieProperties();
        const RI = "string" == typeof II ? [II] : II;
        let sI = !1;
        for (const WI of RI) WI in this.props && (this._deleteProp(WI), sI = !0);
        sI && this.save()
      }
      update_campaign_params() {
        const II = null == hR ? void 0 : hR.URL;
        if (II === this._campaign_params_url) return;
        const RI = NM(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          sI = !Hs(Ge(RI));
        return sI && this.register(RI), this._campaign_params_url = II, sI ? RI : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const II = null == hR ? void 0 : hR.referrer;
          return II ? oM(II) : {}
        }())
      }
      update_referrer_info() {
        var II;
        this.register_once({
          $referrer: IO(),
          $referring_domain: (null == hR ? void 0 : hR.referrer) && (null === (II = DM(hR.referrer)) || void 0 === II ? void 0 : II.host) || hM
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const II = RO(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [HR]: this._storesIdentityInCookie ? {
            r: gO(II.r),
            u: II.u ? gO(II.u) : void 0
          } : II
        }, void 0)
      }
      get_initial_props() {
        const II = {};
        te([SR, xR], (RI => {
          const sI = this.props[RI];
          sI && te(sI, (function(RI, sI) {
            II["$initial_" + qs(sI)] = RI
          }))
        }));
        const RI = this.props[HR];
        if (RI) {
          const sI = function(II) {
            const RI = sO(II, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              sI = {};
            return te(RI, (function(II, RI) {
              sI[`$initial_${qs(RI)}`] = II
            })), sI
          }(RI, this._config.disable_capture_url_hashes);
          fe(II, sI)
        }
        return II
      }
      safe_merge(II) {
        return te(this.props, (function(RI, sI) {
          sI in II || (II[sI] = RI)
        })), II
      }
      update_config(II, RI, sI) {
        const WI = II.persistence !== RI.persistence,
          QI = !((II, RI) => {
            if (II.length !== RI.length) return !1;
            const sI = [...II].sort(),
              WI = [...RI].sort();
            return sI.every(((II, RI) => II === WI[RI]))
          })(II.cookie_persisted_properties || [], RI.cookie_persisted_properties || []),
          TI = WI || QI,
          eI = II.cookieWinsOnConflict !== RI.cookieWinsOnConflict,
          gI = II.disable_persistence || !!sI,
          MI = !!this._disabled && !gI;
        gI || this._syncCookieProperties(RI, MI), this._config = II, !gI && (WI || QI || eI) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(bQ(bQ({}, II), {}, {
          cookie_persisted_properties: RI.cookie_persisted_properties
        }), MI));
        const OI = TI || eI ? this._buildStorage(II) : this.Sq;
        this._truncateExistingPersonInfoForCookie();
        const lI = this._resolveSplitStorage(II),
          AI = TI || lI !== this._splitStorage,
          cI = !gI && (AI || II.cross_subdomain_cookie !== this._cross_subdomain || II.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(MI);
        this._storageMigrationInProgress = AI;
        try {
          if (this._default_expiry = this._expire_days = II.cookie_expiration, this.set_disabled(gI), this.set_cross_subdomain(II.cross_subdomain_cookie), this.set_secure(II.secure_cookie), AI) {
            const II = this.props;
            this.clear(), this.Sq = OI, this._splitStorage = lI, this.props = II, this.save()
          } else eI && (this.Sq = OI, gI || (delete this._slotState[MO], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, cI && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const II = this.props[HR];
        if (!this._storesIdentityInCookie || !Ss(II) || "string" != typeof II.r) return;
        const RI = gO(II.r),
          sI = "string" == typeof II.u ? gO(II.u) : II.u;
        RI === II.r && sI === II.u || this._setProp(HR, bQ(bQ({}, II), {}, {
          r: RI,
          u: sI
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
      set_event_timer(II, RI) {
        const sI = this.props.__timers || {};
        sI[II] = RI, this._setProp(LI, sI), this.save()
      }
      remove_event_timer(II) {
        const RI = this.props.__timers || {},
          sI = RI[II];
        return ps(sI) || (delete RI[II], this._setProp(LI, RI), this.save()), sI
      }
      get_property(II) {
        return this.props[II]
      }
      set_property(II, RI) {
        this._setProp(II, RI), this.save()
      }
      _setProp(II, RI) {
        let sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var WI;
        const QI = this.props[II];
        this.props[II] = RI, sI && ("distinct_id" !== II && "$user_state" !== II || QI === RI || (this._localIdentityChangePending = !0), cO(II) && !zO(QI, RI) && this._metaIdentifierChangePending.add(II), this._markPendingCrossTabFeatureFlagChanges(II, QI, RI), (null === (WI = LM(II)) || void 0 === WI ? void 0 : WI.volatile) || this._markGroupDirty(II))
      }
      _deleteProp(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[II], RI && (lO(II) && this._setCrossTabFeatureFlagChangesPending(II, !0), cO(II) && this._metaIdentifierChangePending.add(II), this._markGroupDirty(II))
      }
      _markGroupDirty(II) {
        var RI;
        const sI = null === (RI = LM(II)) || void 0 === RI ? void 0 : RI.storageGroup;
        sI && (this._slotWriteState(sI).YJ = !0)
      }
      _slotWriteState(II) {
        return this._slotState[II] || (this._slotState[II] = {})
      }
    };
    const wO = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      EO = "events",
      kO = "cancelEvents",
      bO = "popover",
      xO = "api",
      SO = "widget",
      HO = "survey shown",
      pO = "survey dismissed",
      vO = "survey sent",
      KO = "$survey_id",
      rO = "$survey_iteration",
      dO = "$survey_last_seen_date",
      jO = "popover",
      nO = "inline";

    function ZO(II) {
      let RI = !0;
      return {
        dispose() {
          if (RI) {
            RI = !1;
            const sI = II();
            sI && xs(sI.then) && sI.then(void 0, (() => {}))
          }
        }
      }
    }
    const LO = "product tour shown",
      CO = "$product_tour_last_seen_date",
      FO = "$product_tour_type",
      iO = De("[RateLimiter]");
    var mO = class {
      constructor(II) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = II => {
          const RI = II.text;
          if (RI && RI.length) try {
            (JSON.parse(RI).quota_limited || []).forEach((II => {
              iO.info(`${II||"events"} is quota limited.`), this.serverLimits[II] = (new Date).getTime() + 6e4
            }))
          } catch (II) {
            return void iO.warn(`could not rate limit - continuing. Error: "${null==II?void 0:II.message}"`, {
              text: RI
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
        var RI, sI, WI;
        const {
          captureEventsBurstLimit: QI,
          captureEventsPerSecond: TI
        } = this, eI = (new Date).getTime(), gI = null !== (RI = null === (sI = this.instance.persistence) || void 0 === sI ? void 0 : sI.get_property("$capture_rate_limit")) && void 0 !== RI ? RI : {
          tokens: QI,
          last: eI
        };
        gI.tokens += (eI - gI.last) / 1e3 * TI, gI.last = eI, gI.tokens > QI && (gI.tokens = QI);
        const MI = 1 > gI.tokens;
        if (MI || II || (gI.tokens = Math.max(0, gI.tokens - 1)), MI && !II) {
          const II = (ns(gI.dropped) ? gI.dropped : 0) + 1;
          gI.dropped = II, !this.lastEventRateLimited && this._captureWarning(II) && (gI.dropped = 0)
        }
        return this.lastEventRateLimited = MI, null === (WI = this.instance.persistence) || void 0 === WI || WI.set_property("$capture_rate_limit", gI), {
          isRateLimited: MI,
          remainingTokens: gI.tokens
        }
      }
      _isPropertyAllowed(II) {
        const RI = this.instance.config.property_denylist;
        return !bs(RI) || !RI.includes(II)
      }
      _triggeringPage() {
        var II;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == Is ? void 0 : Is.pathname)) return `${null!==(II=Is.origin)&&void 0!==II?II:""}${Is.pathname}`
      }
      _captureWarning(II) {
        var RI, sI;
        const {
          captureEventsBurstLimit: WI,
          captureEventsPerSecond: QI
        } = this, TI = this._triggeringPage(), eI = this._isPropertyAllowed("$session_id") ? null === (RI = (sI = this.instance).get_session_id) || void 0 === RI ? void 0 : RI.call(sI) : void 0, gI = [`${II} event(s) dropped since the last warning`, TI ? `triggered on ${TI}` : void 0, eI ? `session ${eI}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${gI}. Config is set to ${QI} events per second and ${WI} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(II) {
        const RI = this.serverLimits[II || "events"] || !1;
        return !1 !== RI && (new Date).getTime() < RI
      }
    };
    const VO = De("[RemoteConfig]");
    var DO = class {
      constructor(II) {
        this._instance = II
      }
      get remoteConfig() {
        var II;
        return null === (II = gs._POSTHOG_REMOTE_CONFIG) || void 0 === II || null === (II = II[this._instance.config.token]) || void 0 === II ? void 0 : II.config
      }
      _loadRemoteConfigJs(II) {
        var RI, sI, WI;
        (null === (RI = gs.__PosthogExtensions__) || void 0 === RI ? void 0 : RI.loadExternalDependency) ? null === (sI = gs.__PosthogExtensions__) || void 0 === sI || null === (WI = sI.loadExternalDependency) || void 0 === WI || WI.call(sI, this._instance, "remote-config", (() => II(this.remoteConfig))): II()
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
          if (this.remoteConfig) return VO.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void VO.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((II => {
            if (!II) return VO.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((II => {
              this._onRemoteConfig(II.json, II)
            }));
            this._onRemoteConfig(II)
          }))
        } catch (WI) {
          VO.error("Error loading remote config", WI), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(II, RI) {
        !II && RI && (0 === RI.statusCode ? RI.error || VO.warn("Failed to fetch remote config from PostHog.") : VO.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(II ? {
            ok: !0,
            config: II
          } : {
            ok: !1
          })
        } catch (II) {
          VO.error("Error applying remote config", II)
        }
        if (!1 !== (null == II ? void 0 : II.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var sI;
          null === (sI = this._instance.featureFlags) || void 0 === sI || sI.ensureFlagsLoaded()
        } catch (II) {
          VO.error("Error loading feature flags", II)
        }
      }
    };
    var BO = Uint8Array,
      tO = Uint16Array,
      fO = Uint32Array,
      YO = new BO([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      UO = new BO([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      GO = new BO([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      uO = function(II, RI) {
        for (var sI = new tO(31), WI = 0; 31 > WI; ++WI) sI[WI] = RI += 1 << II[WI - 1];
        var QI = new fO(sI[30]);
        for (WI = 1; 30 > WI; ++WI)
          for (var TI = sI[WI]; sI[WI + 1] > TI; ++TI) QI[TI] = TI - sI[WI] << 5 | WI;
        return [sI, QI]
      },
      NO = uO(YO, 2),
      aO = NO[1];
    NO[0][28] = 258, aO[258] = 28;
    for (var oO = uO(UO, 0)[1], PO = new tO(32768), yO = 0; 32768 > yO; ++yO) {
      var hO = (43690 & yO) >>> 1 | (21845 & yO) << 1;
      PO[yO] = ((65280 & (hO = (61680 & (hO = (52428 & hO) >>> 2 | (13107 & hO) << 2)) >>> 4 | (3855 & hO) << 4)) >>> 8 | (255 & hO) << 8) >>> 1
    }
    var Il = function(II, RI, sI) {
        for (var WI = II.length, QI = 0, TI = new tO(RI); WI > QI; ++QI) ++TI[II[QI] - 1];
        var eI, gI = new tO(RI);
        for (QI = 0; RI > QI; ++QI) gI[QI] = gI[QI - 1] + TI[QI - 1] << 1;
        if (sI) {
          eI = new tO(1 << RI);
          var MI = 15 - RI;
          for (QI = 0; WI > QI; ++QI)
            if (II[QI])
              for (var OI = QI << 4 | II[QI], lI = RI - II[QI], AI = gI[II[QI] - 1]++ << lI, cI = AI | (1 << lI) - 1; cI >= AI; ++AI) eI[PO[AI] >>> MI] = OI
        } else
          for (eI = new tO(WI), QI = 0; WI > QI; ++QI) eI[QI] = PO[gI[II[QI] - 1]++] >>> 15 - II[QI];
        return eI
      },
      Rl = new BO(288);
    for (yO = 0; 144 > yO; ++yO) Rl[yO] = 8;
    for (yO = 144; 256 > yO; ++yO) Rl[yO] = 9;
    for (yO = 256; 280 > yO; ++yO) Rl[yO] = 7;
    for (yO = 280; 288 > yO; ++yO) Rl[yO] = 8;
    var sl = new BO(32);
    for (yO = 0; 32 > yO; ++yO) sl[yO] = 5;
    var Wl = Il(Rl, 9, 0),
      Ql = Il(sl, 5, 0),
      Tl = function(II) {
        return (II / 8 | 0) + (7 & II && 1)
      },
      el = function(II, RI, sI) {
        (null == RI || 0 > RI) && (RI = 0), (null == sI || sI > II.length) && (sI = II.length);
        var WI = new(II instanceof tO ? tO : II instanceof fO ? fO : BO)(sI - RI);
        return WI.set(II.subarray(RI, sI)), WI
      },
      gl = function(II, RI, sI) {
        var WI = RI / 8 | 0;
        II[WI] |= sI <<= 7 & RI, II[WI + 1] |= sI >>> 8
      },
      Ml = function(II, RI, sI) {
        var WI = RI / 8 | 0;
        II[WI] |= sI <<= 7 & RI, II[WI + 1] |= sI >>> 8, II[WI + 2] |= sI >>> 16
      },
      Ol = function(II, RI) {
        for (var sI = [], WI = 0; II.length > WI; ++WI) II[WI] && sI.push({
          s: WI,
          f: II[WI]
        });
        var QI = sI.length,
          TI = sI.slice();
        if (!QI) return [new BO(0), 0];
        if (1 == QI) {
          var eI = new BO(sI[0].s + 1);
          return eI[sI[0].s] = 1, [eI, 1]
        }
        sI.sort((function(II, RI) {
          return II.f - RI.f
        })), sI.push({
          s: -1,
          f: 25001
        });
        var gI = sI[0],
          MI = sI[1],
          OI = 0,
          lI = 1,
          AI = 2;
        for (sI[0] = {
            s: -1,
            f: gI.f + MI.f,
            l: gI,
            r: MI
          }; lI != QI - 1;) gI = sI[sI[AI].f > sI[OI].f ? OI++ : AI++], MI = sI[OI != lI && sI[AI].f > sI[OI].f ? OI++ : AI++], sI[lI++] = {
          s: -1,
          f: gI.f + MI.f,
          l: gI,
          r: MI
        };
        var cI = TI[0].s;
        for (WI = 1; QI > WI; ++WI) TI[WI].s > cI && (cI = TI[WI].s);
        var zI = new tO(cI + 1),
          JI = ll(sI[lI - 1], zI, 0);
        if (JI > RI) {
          WI = 0;
          var qI = 0,
            XI = JI - RI,
            wI = 1 << XI;
          for (TI.sort((function(II, RI) {
              return zI[RI.s] - zI[II.s] || II.f - RI.f
            })); QI > WI; ++WI) {
            var EI = TI[WI].s;
            if (RI >= zI[EI]) break;
            qI += wI - (1 << JI - zI[EI]), zI[EI] = RI
          }
          for (qI >>>= XI; qI > 0;) {
            var kI = TI[WI].s;
            RI > zI[kI] ? qI -= 1 << RI - zI[kI]++ - 1 : ++WI
          }
          for (; WI >= 0 && qI; --WI) {
            var bI = TI[WI].s;
            zI[bI] == RI && (--zI[bI], ++qI)
          }
          JI = RI
        }
        return [new BO(zI), JI]
      },
      ll = function(II, RI, sI) {
        return -1 == II.s ? Math.max(ll(II.l, RI, sI + 1), ll(II.r, RI, sI + 1)) : RI[II.s] = sI
      },
      Al = function(II) {
        for (var RI = II.length; RI && !II[--RI];);
        for (var sI = new tO(++RI), WI = 0, QI = II[0], TI = 1, eI = function(II) {
            sI[WI++] = II
          }, gI = 1; RI >= gI; ++gI)
          if (II[gI] == QI && gI != RI) ++TI;
          else {
            if (!QI && TI > 2) {
              for (; TI > 138; TI -= 138) eI(32754);
              TI > 2 && (eI(TI > 10 ? TI - 11 << 5 | 28690 : TI - 3 << 5 | 12305), TI = 0)
            } else if (TI > 3) {
              for (eI(QI), --TI; TI > 6; TI -= 6) eI(8304);
              TI > 2 && (eI(TI - 3 << 5 | 8208), TI = 0)
            }
            for (; TI--;) eI(QI);
            TI = 1, QI = II[gI]
          } return [sI.subarray(0, WI), RI]
      },
      cl = function(II, RI) {
        for (var sI = 0, WI = 0; RI.length > WI; ++WI) sI += II[WI] * RI[WI];
        return sI
      },
      zl = function(II, RI, sI) {
        var WI = sI.length,
          QI = Tl(RI + 2);
        II[QI] = 255 & WI, II[QI + 1] = WI >>> 8, II[QI + 2] = 255 ^ II[QI], II[QI + 3] = 255 ^ II[QI + 1];
        for (var TI = 0; WI > TI; ++TI) II[QI + TI + 4] = sI[TI];
        return 8 * (QI + 4 + WI)
      },
      Jl = function(II, RI, sI, WI, QI, TI, eI, gI, MI, OI, lI) {
        gl(RI, lI++, sI), ++QI[256];
        for (var AI = Ol(QI, 15), cI = AI[0], zI = AI[1], JI = Ol(TI, 15), qI = JI[0], XI = JI[1], wI = Al(cI), EI = wI[0], kI = wI[1], bI = Al(qI), xI = bI[0], SI = bI[1], HI = new tO(19), pI = 0; EI.length > pI; ++pI) HI[31 & EI[pI]]++;
        for (pI = 0; xI.length > pI; ++pI) HI[31 & xI[pI]]++;
        for (var vI = Ol(HI, 7), KI = vI[0], rI = vI[1], dI = 19; dI > 4 && !KI[GO[dI - 1]]; --dI);
        var jI, nI, ZI, LI, CI = OI + 5 << 3,
          FI = cl(QI, Rl) + cl(TI, sl) + eI,
          iI = cl(QI, cI) + cl(TI, qI) + eI + 14 + 3 * dI + cl(HI, KI) + (2 * HI[16] + 3 * HI[17] + 7 * HI[18]);
        if (FI >= CI && iI >= CI) return zl(RI, lI, II.subarray(MI, MI + OI));
        if (gl(RI, lI, 1 + (FI > iI)), lI += 2, FI > iI) {
          jI = Il(cI, zI, 0), nI = cI, ZI = Il(qI, XI, 0), LI = qI;
          var mI = Il(KI, rI, 0);
          for (gl(RI, lI, kI - 257), gl(RI, lI + 5, SI - 1), gl(RI, lI + 10, dI - 4), lI += 14, pI = 0; dI > pI; ++pI) gl(RI, lI + 3 * pI, KI[GO[pI]]);
          lI += 3 * dI;
          for (var VI = [EI, xI], DI = 0; 2 > DI; ++DI) {
            var BI = VI[DI];
            for (pI = 0; BI.length > pI; ++pI) gl(RI, lI, mI[tI = 31 & BI[pI]]), lI += KI[tI], tI > 15 && (gl(RI, lI, BI[pI] >>> 5 & 127), lI += BI[pI] >>> 12)
          }
        } else jI = Wl, nI = Rl, ZI = Ql, LI = sl;
        for (pI = 0; gI > pI; ++pI)
          if (WI[pI] > 255) {
            var tI;
            Ml(RI, lI, jI[257 + (tI = WI[pI] >>> 18 & 31)]), lI += nI[tI + 257], tI > 7 && (gl(RI, lI, WI[pI] >>> 23 & 31), lI += YO[tI]);
            var fI = 31 & WI[pI];
            Ml(RI, lI, ZI[fI]), lI += LI[fI], fI > 3 && (Ml(RI, lI, WI[pI] >>> 5 & 8191), lI += UO[fI])
          } else Ml(RI, lI, jI[WI[pI]]), lI += nI[WI[pI]];
        return Ml(RI, lI, jI[256]), lI + nI[256]
      },
      ql = new fO([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      Xl = (new BO(0), function() {
        for (var II = new fO(256), RI = 0; 256 > RI; ++RI) {
          for (var sI = RI, WI = 9; --WI;) sI = (1 & sI && 3988292384) ^ sI >>> 1;
          II[RI] = sI
        }
        return II
      }()),
      wl = function(II, RI, sI) {
        for (; sI; ++RI) II[RI] = sI, sI >>>= 8
      };
    const El = !!ss || !!Rs,
      kl = new WeakMap,
      bl = "text/plain";
    let xl = 0,
      Sl = !1;
    const Hl = (II, RI) => {
        const [sI, WI] = II.split("#"), [QI, TI] = sI.split("?");
        if (!TI) return II;
        const eI = TI.split("&").filter((II => II.split("=")[0] !== RI)).join("&");
        return `${QI}${eI?`?${eI}`:""}${WI?`#${WI}`:""}`
      },
      pl = function(II, RI) {
        let sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var WI;
        const [QI, TI] = II.split("?"), eI = bQ({}, RI), gI = null !== (WI = null == TI ? void 0 : TI.split("&").map((II => {
          var RI;
          const [WI, QI] = II.split("="), TI = sI && null !== (RI = eI[WI]) && void 0 !== RI ? RI : QI;
          return delete eI[WI], `${WI}=${TI}`
        }))) && void 0 !== WI ? WI : [], MI = function(II) {
          let RI, sI, WI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const QI = [];
          return te(II, (function(II, WI) {
            ps(II) || ps(WI) || "undefined" === WI || (RI = encodeURIComponent((II => II instanceof File)(II) ? II.name : II.toString()), sI = encodeURIComponent(WI), QI[QI.length] = sI + "=" + RI)
          })), QI.join(WI)
        }(eI);
        return MI && gI.push(MI), gI.length > 0 ? `${QI}?${gI.join("&")}` : QI
      },
      vl = II => {
        if (II._encodedBody) return II._encodedBody;
        const {
          data: RI,
          compression: sI
        } = II;
        if (!RI) return;
        if (sI === wO.GZipJS) {
          const II = function(II, RI) {
            void 0 === RI && (RI = {});
            var sI = function() {
                var II = 4294967295;
                return {
                  p(RI) {
                    for (var sI = II, WI = 0; RI.length > WI; ++WI) sI = Xl[255 & sI ^ RI[WI]] ^ sI >>> 8;
                    II = sI
                  },
                  d: () => 4294967295 ^ II
                }
              }(),
              WI = II.length;
            sI.p(II);
            var QI, TI, eI, gI, MI = (gI = 10 + ((QI = RI).filename && QI.filename.length + 1 || 0), function(II, RI, sI, WI, QI, TI) {
                var eI = II.length,
                  gI = new BO(WI + eI + 5 * (1 + Math.floor(eI / 7e3)) + 8),
                  MI = gI.subarray(WI, gI.length - 8),
                  OI = 0;
                if (!RI || 8 > eI)
                  for (var lI = 0; eI >= lI; lI += 65535) {
                    var AI = lI + 65535;
                    eI > AI ? OI = zl(MI, OI, II.subarray(lI, AI)) : (MI[lI] = TI, OI = zl(MI, OI, II.subarray(lI, eI)))
                  } else {
                    for (var cI = ql[RI - 1], zI = cI >>> 13, JI = 8191 & cI, qI = (1 << sI) - 1, XI = new tO(32768), wI = new tO(qI + 1), EI = Math.ceil(sI / 3), kI = 2 * EI, bI = function(RI) {
                        return (II[RI] ^ II[RI + 1] << EI ^ II[RI + 2] << kI) & qI
                      }, xI = new fO(25e3), SI = new tO(288), HI = new tO(32), pI = 0, vI = 0, KI = (lI = 0, 0), rI = 0, dI = 0; eI > lI; ++lI) {
                      var jI = bI(lI),
                        nI = 32767 & lI,
                        ZI = wI[jI];
                      if (XI[nI] = ZI, wI[jI] = nI, lI >= rI) {
                        var LI = eI - lI;
                        if ((pI > 7e3 || KI > 24576) && LI > 423) {
                          OI = Jl(II, MI, 0, xI, SI, HI, vI, KI, dI, lI - dI, OI), KI = pI = vI = 0, dI = lI;
                          for (var CI = 0; 286 > CI; ++CI) SI[CI] = 0;
                          for (CI = 0; 30 > CI; ++CI) HI[CI] = 0
                        }
                        var FI = 2,
                          iI = 0,
                          mI = JI,
                          VI = nI - ZI & 32767;
                        if (LI > 2 && jI == bI(lI - VI))
                          for (var DI = Math.min(zI, LI) - 1, BI = Math.min(32767, lI), tI = Math.min(258, LI); BI >= VI && --mI && nI != ZI;) {
                            if (II[lI + FI] == II[lI + FI - VI]) {
                              for (var fI = 0; tI > fI && II[lI + fI] == II[lI + fI - VI]; ++fI);
                              if (fI > FI) {
                                if (FI = fI, iI = VI, fI > DI) break;
                                var YI = Math.min(VI, fI - 2),
                                  UI = 0;
                                for (CI = 0; YI > CI; ++CI) {
                                  var GI = lI - VI + CI + 32768 & 32767,
                                    uI = GI - XI[GI] + 32768 & 32767;
                                  uI > UI && (UI = uI, ZI = GI)
                                }
                              }
                            }
                            VI += (nI = ZI) - (ZI = XI[nI]) + 32768 & 32767
                          }
                        if (iI) {
                          xI[KI++] = 268435456 | aO[FI] << 18 | oO[iI];
                          var NI = 31 & aO[FI],
                            aI = 31 & oO[iI];
                          vI += YO[NI] + UO[aI], ++SI[257 + NI], ++HI[aI], rI = lI + FI, ++pI
                        } else xI[KI++] = II[lI], ++SI[II[lI]]
                      }
                    }
                    OI = Jl(II, MI, TI, xI, SI, HI, vI, KI, dI, lI - dI, OI)
                  }
                return el(gI, 0, WI + Tl(OI) + 8)
              }(TI = II, null == (eI = RI).level ? 6 : eI.level, null == eI.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(TI.length)))) : 12 + eI.mem, gI, 0, !0)),
              OI = MI.length;
            return function(II, RI) {
              var sI = RI.filename;
              if (II[0] = 31, II[1] = 139, II[2] = 8, II[8] = 2 > RI.level ? 4 : 9 == RI.level ? 2 : 0, II[9] = 3, 0 != RI.mtime && wl(II, 4, Math.floor(new Date(RI.mtime || Date.now()) / 1e3)), sI) {
                II[3] = 8;
                for (var WI = 0; sI.length >= WI; ++WI) II[WI + 10] = sI.charCodeAt(WI)
              }
            }(MI, RI), wl(MI, OI - 8, sI.d()), wl(MI, OI - 4, WI), MI
          }(function(II) {
            var RI = II.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(II);
            for (var sI = new BO(II.length + (II.length >>> 1)), WI = 0, QI = function(II) {
                sI[WI++] = II
              }, TI = 0; RI > TI; ++TI) {
              if (WI + 5 > sI.length) {
                var eI = new BO(WI + 8 + (RI - TI << 1));
                eI.set(sI), sI = eI
              }
              var gI = II.charCodeAt(TI);
              128 > gI ? QI(gI) : 2048 > gI ? (QI(192 | gI >>> 6), QI(128 | 63 & gI)) : gI > 55295 && 57344 > gI ? (QI(240 | (gI = 65536 + (1047552 & gI) | 1023 & II.charCodeAt(++TI)) >>> 18), QI(128 | gI >>> 12 & 63), QI(128 | gI >>> 6 & 63), QI(128 | 63 & gI)) : (QI(224 | gI >>> 12), QI(128 | gI >>> 6 & 63), QI(128 | 63 & gI))
            }
            return el(sI, 0, WI)
          }(VM(RI)), {
            mtime: 0
          });
          return {
            contentType: bl,
            body: II.buffer.slice(II.byteOffset, II.byteOffset + II.byteLength),
            estimatedSize: II.byteLength
          }
        }
        if (sI === wO.Base64) {
          const II = function(II) {
              return II ? btoa(encodeURIComponent(II).replace(/%([0-9A-F]{2})/g, ((II, RI) => String.fromCharCode(parseInt(RI, 16))))) : II
            }(VM(RI)),
            sI = (II => "data=" + encodeURIComponent("string" == typeof II ? II : VM(II)))(II);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: sI,
            estimatedSize: new Blob([sI]).size
          }
        }
        const WI = VM(RI);
        return {
          contentType: "application/json",
          body: WI,
          estimatedSize: new Blob([WI]).size
        }
      },
      Kl = II => {
        const RI = () => "sendBeacon" === II.transport ? {
          url: pl(II.url, {
            compression: wO.Base64
          }),
          encodedBody: vl(bQ(bQ({}, II), {}, {
            compression: wO.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: Hl(II.url, "compression"),
          encodedBody: vl(bQ(bQ({}, II), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let sI;
        try {
          sI = vl(II)
        } catch (sI) {
          if (bT(II.compression, BM(II.url, "compression"))) return Ve.error("Failed to gzip request body, sending uncompressed payload", sI), RI();
          throw sI
        }
        return sI && bT(II.compression, BM(II.url, "compression")) && !((WI = sI.body) instanceof ArrayBuffer ? kT(new Uint8Array(WI)) : ArrayBuffer.isView(WI) && kT(new Uint8Array(WI.buffer, WI.byteOffset, WI.byteLength))) ? (Sl = !0, RI()) : {
          url: II.url,
          encodedBody: sI
        };
        var WI
      },
      rl = II => {
        try {
          return Kl(II)
        } catch (TI) {
          var RI;
          return Ve.error(TI), void(null === (RI = II.callback) || void 0 === RI || RI.call(II, {
            statusCode: 0,
            error: TI
          }))
        }
      },
      dl = function() {
        var II = Gs((function*(II) {
          const RI = yield function(II) {
            return KT.apply(this, arguments)
          }(VM(II.data), TI.DEBUG, {
            rethrow: !0
          });
          if (!RI) return II;
          const sI = yield RI.arrayBuffer();
          return bQ(bQ({}, II), {}, {
            _encodedBody: {
              contentType: bl,
              body: sI,
              estimatedSize: sI.byteLength
            }
          })
        }));
        return function(RI) {
          return II.apply(this, arguments)
        }
      }(),
      jl = /Failed to fetch|NetworkError|Load failed/i,
      nl = II => "TypeError" === (null == II ? void 0 : II.name) && jl.test((null == II ? void 0 : II.message) || ""),
      Zl = II => {
        try {
          const RI = function(II) {
            let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof II || !II) return;
            const sI = II.trim(),
              WI = /^\d+\s*,/.test(sI) ? sI.slice(0, sI.indexOf(",")).trim() : sI;
            if (/^\d+$/.test(WI)) {
              const II = 1e3 * Math.min(Number(WI), 300);
              return II > 0 ? II : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(WI)) return;
            const QI = /^\w{3} \w{3} /.test(WI) ? WI + " GMT" : WI,
              TI = Date.parse(QI) - RI;
            return Number.isFinite(TI) && TI > 0 ? Math.min(TI, gQ) : void 0
          }(II());
          return ps(RI) ? void 0 : Math.min(RI, 3e4)
        } catch (II) {
          return
        }
      },
      Ll = II => {
        const RI = rl(II);
        if (!RI) return;
        const sI = new ss;
        kl.set(sI, !0);
        const {
          url: WI,
          encodedBody: QI
        } = RI;
        sI.open(II.method || "GET", WI, !0);
        const {
          contentType: TI,
          body: eI
        } = null != QI ? QI : {};
        te(II.headers, (function(II, RI) {
          sI.setRequestHeader(RI, II)
        })), TI && sI.setRequestHeader("Content-Type", TI), II.timeout && (sI.timeout = II.timeout), sI.onreadystatechange = () => {
          if (4 === sI.readyState) {
            var RI;
            const WI = {
              statusCode: sI.status,
              text: sI.responseText
            };
            if (200 === sI.status) try {
              WI.json = JSON.parse(sI.responseText)
            } catch (II) {}
            null === (RI = II.callback) || void 0 === RI || RI.call(II, WI, Zl((() => sI.getResponseHeader("Retry-After"))))
          }
        }, sI.send(eI)
      },
      Cl = II => {
        const RI = rl(II);
        if (!RI) return;
        const {
          url: sI,
          encodedBody: WI
        } = RI, {
          contentType: QI,
          body: TI,
          estimatedSize: eI
        } = null != WI ? WI : {}, gI = new Headers;
        te(II.headers, (function(II, RI) {
          gI.append(RI, II)
        })), QI && gI.append("Content-Type", QI);
        let MI = null,
          OI = !1;
        if (Ws) {
          const RI = new Ws;
          MI = {
            signal: RI.signal,
            timeout: setTimeout((() => {
              OI = !0;
              try {
                RI.abort(AQ("AbortError", "PostHog request timed out" + ((sI = II.timeout) ? ` after ${sI}ms` : "")))
              } catch (II) {
                AI(II)
              }
              var sI
            }), II.timeout)
          }
        }
        let lI = !1;
        const AI = RI => {
          var sI;
          lI || (lI = !0, OI && "AbortError" === (null == RI ? void 0 : RI.name) || nl(RI) ? Ve.warn(RI) : Ve.error(RI), null === (sI = II.callback) || void 0 === sI || sI.call(II, {
            statusCode: 0,
            error: RI
          }))
        };
        let cI = 0;
        const zI = () => {
          xl -= cI, cI = 0, MI && clearTimeout(MI.timeout)
        };
        try {
          const RI = bQ({
              method: (null == II ? void 0 : II.method) || "GET",
              headers: gI,
              referrerPolicy: "strict-origin",
              body: TI,
              signal: null == MI ? void 0 : MI.signal
            }, II.fetchOptions),
            WI = null != eI ? eI : ps(TI) ? 0 : void 0;
          RI.keepalive = "POST" === RI.method && !II._keepaliveDisabled && !1 !== RI.keepalive && RI.body === TI && !ps(WI) && WI >= 0 && 52428.8 > xl + WI, RI.keepalive && (cI = WI, xl += cI), Rs(sI, RI).then((RI => RI.text().then((sI => {
            var WI;
            if (lI) return;
            const QI = {
              statusCode: RI.status,
              text: sI
            };
            if (200 === RI.status) try {
              QI.json = JSON.parse(sI)
            } catch (II) {
              Ve.error(II)
            }
            lI = !0, zI(), null === (WI = II.callback) || void 0 === WI || WI.call(II, QI, Zl((() => RI.headers.get("Retry-After"))))
          })))).catch((II => {
            zI(), AI(II)
          })).finally(zI)
        } catch (II) {
          zI(), AI(II)
        }
      },
      Fl = II => {
        try {
          var RI;
          const {
            url: sI,
            encodedBody: WI
          } = Kl(II), {
            contentType: QI,
            body: TI,
            estimatedSize: eI
          } = null != WI ? WI : {};
          if (!TI) return;
          const gI = TI instanceof Blob ? TI : new Blob([TI], {
            type: QI
          });
          if (yR.sendBeacon(sI, gI)) return;
          const MI = bs(II.data) ? II.data : null === (RI = II.data) || void 0 === RI ? void 0 : RI.batch;
          if (bs(MI) && MI.length > 1 && (null != eI ? eI : 0) > 16384) {
            const RI = Math.ceil(MI.length / 2),
              sI = RI => bs(II.data) ? RI : bQ(bQ({}, II.data), {}, {
                batch: RI
              });
            return Fl(bQ(bQ({}, II), {}, {
              data: sI(MI.slice(0, RI))
            })), void Fl(bQ(bQ({}, II), {}, {
              data: sI(MI.slice(RI))
            }))
          }
          Ve.warn(`Beacon of ~${null!=eI?eI:0} bytes was rejected by the browser, falling back to ${Rs?"fetch":"XHR"}`), Rs ? Cl(bQ(bQ({}, II), {}, {
            _keepaliveDisabled: !0
          })) : Ll(II)
        } catch (II) {
          Ve.warn("Beacon send failed", II)
        }
      },
      il = (II, RI, sI, WI) => {
        const QI = "query" === WI ? "POST" === RI ? "sent_at" : "_" : void 0;
        return pl(sI === wO.GZipJS ? Hl(II, "compression") : II, bQ(bQ({}, QI ? {
          [QI]: Date.now().toString()
        } : {}), sI === wO.GZipJS ? {} : {
          compression: sI
        }))
      },
      ml = (() => {
        const II = [];
        return Rs && II.push({
          transport: "fetch",
          method: Cl
        }), ss && II.push({
          transport: "XHR",
          method: Ll
        }), (null == yR ? void 0 : yR.sendBeacon) && II.push({
          transport: "sendBeacon",
          method: Fl
        }), II
      })();
    let Vl = !El && -1 === (null == Ts ? void 0 : Ts.indexOf("MSIE")) && -1 === (null == Ts ? void 0 : Ts.indexOf("Mozilla"));

    function Dl(II, RI, sI) {
      var WI, QI, TI;
      sI && (RI = bQ(bQ({}, RI), {}, {
        callback: II => sI(II)
      })), II.__loaded ? Vl ? II.__request_queue.push(RI) : II.rateLimiter.isServerRateLimited(RI.batchKey) ? RI.fireCallbackOnDrop && (null === (QI = RI.callback) || void 0 === QI || QI.call(RI, {
        statusCode: 429
      })) : (RI.transport = RI.transport || II.config.api_transport, RI.headers = bQ(bQ({}, II.config.request_headers), RI.headers), RI.compression = "best-available" === RI.compression ? null !== (WI = II.compression) && void 0 !== WI ? WI : RI.compressionFallback : RI.compression, (ps(II.config.disable_beacon) ? II.config.__preview_disable_beacon : II.config.disable_beacon) && (RI.disableTransport = ["sendBeacon"]), RI.fetchOptions = RI.fetchOptions || II.config.fetch_options, ((II, RI) => {
        var sI, WI, QI;
        const TI = bQ(bQ({}, II), {}, {
          callback: null != RI ? RI : RI => {
            var sI;
            return null === (sI = II.callback) || void 0 === sI ? void 0 : sI.call(II, RI)
          }
        });
        TI.timeout = TI.timeout || 6e4;
        const eI = null !== (sI = TI.transport) && void 0 !== sI ? sI : "fetch";
        "sendBeacon" === eI && ps(TI.compression) && TI.data && (TI.compression = wO.Base64), "POST" === TI.method && TI.data && ("capture-body" === TI.timestampMode ? TI.data = (II => {
          var RI, sI;
          const WI = (bs(II) ? II : [II]).map((II => bQ(bQ({}, II), II.timestamp instanceof Date && !isNaN(II.timestamp.getTime()) ? {
              timestamp: II.timestamp.toISOString()
            } : {}))),
            QI = WI[0];
          return {
            api_key: null !== (RI = null == QI || null === (sI = QI.properties) || void 0 === sI ? void 0 : sI.token) && void 0 !== RI ? RI : null == QI ? void 0 : QI.token,
            batch: WI,
            sent_at: (new Date).toISOString()
          }
        })(TI.data) : "body" === TI.timestampMode && (TI.data = function(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return bs(II) ? II.map((II => bQ(bQ({}, II), {}, {
            sent_at: RI
          }))) : bQ(bQ({}, II), {}, {
            sent_at: RI
          })
        }(TI.data))), TI.url = il(TI.url, TI.method, TI.compression, TI.timestampMode);
        const gI = ml.filter((II => !TI.disableTransport || !II.transport || !TI.disableTransport.includes(II.transport))),
          MI = null !== (WI = null === (QI = function(II, RI) {
            for (let sI = 0; II.length > sI; sI++)
              if (RI(II[sI])) return II[sI]
          }(gI, (II => II.transport === eI))) || void 0 === QI ? void 0 : QI.method) && void 0 !== WI ? WI : gI[0].method;
        if (!MI) throw new Error("No available transport method");
        const OI = II => {
          try {
            MI(II)
          } catch (II) {
            var RI;
            nl(II) ? Ve.warn(II) : Ve.error(II), null === (RI = TI.callback) || void 0 === RI || RI.call(TI, {
              statusCode: 0,
              error: II
            })
          }
        };
        "sendBeacon" !== eI && !TI.preferSyncCompression && TI.data && TI.compression === wO.GZipJS && Qs && "undefined" != typeof Promise && !Sl ? dl(TI).then((II => {
          OI(II)
        })).catch((RI => {
          if (xT(RI)) return Sl = !0, void OI(bQ(bQ({}, TI), {}, {
            compression: void 0,
            url: il(II.url, II.method, void 0, II.timestampMode)
          }));
          (II => {
            if (!II || "object" != typeof II) return !1;
            const RI = "name" in II ? String(II.name) : "";
            return xT(II) || RI === ET
          })(RI) && (Sl = !0), OI(TI)
        })) : OI(TI)
      })(RI, ((WI, QI) => {
        var TI, eI, gI;
        II.rateLimiter.checkForLimiting(WI), 400 > WI.statusCode || null === (TI = (eI = II.config).on_request_error) || void 0 === TI || TI.call(eI, WI), sI ? sI(WI, QI) : null === (gI = RI.callback) || void 0 === gI || gI.call(RI, WI)
      }))) : RI.fireCallbackOnDrop && (null === (TI = RI.callback) || void 0 === TI || TI.call(RI, {
        statusCode: 0
      }))
    }
    var Bl = class {
      constructor(II, RI) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = os((null == RI ? void 0 : RI.flush_interval_ms) || 3e3, 250, 5e3, Ve.createLogger("flush interval"), 3e3), this._sendRequest = II
      }
      enqueue(II) {
        this._queue.push(II), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const II = this._queue.length > 0 ? this._formatQueue() : {},
          RI = Object.values(II);
        [...RI.filter((II => 0 === II.url.indexOf("/e"))), ...RI.filter((II => 0 !== II.url.indexOf("/e")))].map((II => {
          this._sendRequestSafely(bQ(bQ({}, II), {}, {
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
          for (const RI in II) this._sendRequestSafely(II[RI])
        }
      }
      _sendRequestSafely(II, RI) {
        try {
          this._sendRequest(II, RI)
        } catch (II) {
          Ve.error(II)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const II = {},
          RI = {};
        te(this._queue, (sI => {
          var WI;
          const QI = sI,
            TI = ((QI ? QI.batchKey : null) || QI.url) + (QI.batchGroup ? `:${QI.batchGroup}` : "");
          ps(II[TI]) && (II[TI] = bQ(bQ({}, QI), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), RI[TI] = []), null === (WI = II[TI].data) || void 0 === WI || WI.push(QI.data), QI.callback && RI[TI].push(QI.callback)
        }));
        for (const sI in RI) {
          const WI = RI[sI];
          WI.length && (II[sI].callback = II => {
            for (const RI of WI) RI(II)
          })
        }
        return this._queue = [], II
      }
    };
    const tl = ["retriesPerformedSoFar"];
    var fl = class {
        constructor(II) {
          this._instance = II, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!ps(oR) && "onLine" in oR.navigator) {
            if (this._areWeOnline = oR.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, oe(oR, "online", this._onlineListener), oe(oR, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(II, RI) {
          let {
            retriesPerformedSoFar: sI
          } = II, WI = rT(II, tl);
          Zs(sI) && (WI.url = pl(WI.url, {
            retry_count: sI
          })), Dl(this._instance, RI ? bQ(bQ({}, WI), {}, {
            transport: RI
          }) : WI, ((II, RI) => {
            var QI;
            if (200 !== II.statusCode && (400 > II.statusCode || II.statusCode >= 500)) {
              if ((0 === II.statusCode ? 3 : 10) > (null != sI ? sI : 0)) return void this._enqueue(bQ({
                retriesPerformedSoFar: sI
              }, WI), RI);
              0 === II.statusCode && Ve.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=sI?sI:0} retries.`)
            }
            null === (QI = WI.callback) || void 0 === QI || QI.call(WI, II)
          }))
        }
        _enqueue(II, RI) {
          const sI = II.retriesPerformedSoFar || 0;
          II.retriesPerformedSoFar = sI + 1;
          const WI = Math.max(function(II) {
              const RI = 3e3 * Math.pow(2, II),
                sI = RI / 2,
                WI = Math.min(18e5, RI),
                QI = (Math.random() - .5) * (WI - sI);
              return Math.ceil(WI + QI)
            }(sI), null != RI ? RI : 0),
            QI = Date.now() + WI;
          this._queue.push({
            retryAt: QI,
            requestOptions: II
          });
          let TI = `Enqueued failed request for retry in ${WI}`;
          navigator.onLine || (TI += " (Browser is offline)"), Ve.warn(TI), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const II = Date.now(),
            RI = [],
            sI = this._queue.filter((sI => II > sI.retryAt || (RI.push(sI), !1)));
          if (this._queue = RI, sI.length > 0)
            for (const {
                requestOptions: WI
              }
              of sI) this.retriableRequest(WI)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, ps(oR) || (this._onlineListener && (oR.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (oR.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: II
            }
            of this._queue) try {
            this._instance._send_request(bQ(bQ({}, II), {}, {
              callback: bs(II.data) ? void 0 : II.callback,
              transport: "sendBeacon"
            }))
          } catch (WI) {
            Ve.error(WI)
          }
          this._queue = []
        }
      },
      Yl = class {
        constructor(II) {
          this._instance = II, this._updateScrollData = () => {
            var II, RI, sI, WI;
            this._context || (this._context = {});
            const QI = this.scrollElement(),
              TI = this.scrollY(),
              eI = QI ? Math.max(0, QI.scrollHeight - QI.clientHeight) : 0,
              gI = TI + ((null == QI ? void 0 : QI.clientHeight) || 0),
              MI = (null == QI ? void 0 : QI.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(TI), this._context.maxScrollY = Math.max(TI, null !== (II = this._context.maxScrollY) && void 0 !== II ? II : 0), this._context.maxScrollHeight = Math.max(eI, null !== (RI = this._context.maxScrollHeight) && void 0 !== RI ? RI : 0), this._context.lastContentY = gI, this._context.maxContentY = Math.max(gI, null !== (sI = this._context.maxContentY) && void 0 !== sI ? sI : 0), this._context.maxContentHeight = Math.max(MI, null !== (WI = this._context.maxContentHeight) && void 0 !== WI ? WI : 0)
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
          oe(oR, "scroll", this._updateScrollData, {
            capture: !0
          }), oe(oR, "scrollend", this._updateScrollData, {
            capture: !0
          }), oe(oR, "resize", this._updateScrollData)
        }
        scrollElement() {
          var II;
          if (!this._scrollRoot) return null == oR || null === (II = oR.document) || void 0 === II ? void 0 : II.documentElement;
          {
            const II = bs(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const sI of II) {
              var RI;
              const II = null == oR || null === (RI = oR.document) || void 0 === RI ? void 0 : RI.querySelector(sI);
              if (II) return II
            }
          }
        }
        _scrollPosition(II) {
          var RI, sI;
          const WI = "y" === II ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const II = this.scrollElement();
            return II && II[WI] || 0
          }
          return oR ? "y" === II ? oR.scrollY || oR.pageYOffset || (null === (RI = oR.document) || void 0 === RI || null === (RI = RI.documentElement) || void 0 === RI ? void 0 : RI.scrollTop) || 0 : oR.scrollX || oR.pageXOffset || (null === (sI = oR.document) || void 0 === sI || null === (sI = sI.documentElement) || void 0 === sI ? void 0 : sI.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const Ul = II => RO(null == II ? void 0 : II.config.mask_personal_data_properties, null == II ? void 0 : II.config.custom_personal_data_properties, null == II ? void 0 : II.config.disable_capture_url_hashes);
    var Gl = class {
        constructor(II, RI, sI, WI) {
          this._onSessionIdCallback = II => {
            const RI = this._getStored();
            if (RI && RI.sessionId === II) return;
            const sI = {
              sessionId: II,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [kR]: sI
            })
          }, this._instance = II, this._sessionIdManager = RI, this._persistence = sI, this._sessionSourceParamGenerator = WI || Ul, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[kR]
        }
        getSetOnceProps() {
          var II;
          const RI = null === (II = this._getStored()) || void 0 === II ? void 0 : II.props;
          return RI ? "r" in RI ? sO(RI, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: RI.referringDomain,
            $pathname: RI.initialPathName,
            utm_source: RI.utm_source,
            utm_campaign: RI.utm_campaign,
            utm_medium: RI.utm_medium,
            utm_content: RI.utm_content,
            utm_term: RI.utm_term
          } : {}
        }
        getSessionProps() {
          const II = {};
          return te(Ge(this.getSetOnceProps()), ((RI, sI) => {
            "$current_url" === sI && (sI = "url"), II[`$session_entry_${qs(sI)}`] = RI
          })), II
        }
      },
      ul = class {
        on(II, RI) {
          return this._events[II] || (this._events[II] = []), this._events[II].push(RI), () => {
            this._events[II] = this._events[II].filter((II => II !== RI))
          }
        }
        emit(II, RI) {
          for (const sI of this._events[II] || []) sI(RI);
          for (const sI of this._events["*"] || []) sI(II, RI)
        }
        constructor() {
          this._events = {}
        }
      };
    const Nl = De("[SessionId]"),
      al = 864e5;
    var ol = class {
      on(II, RI) {
        return this._eventEmitter.on(II, RI)
      }
      constructor(II, RI, sI) {
        var WI;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new ul, this._sessionHasBeenIdleTooLong = (II, RI) => !(!Zs(II) || !Zs(RI)) && Math.abs(II - RI) > this.sessionTimeoutMs, !II.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === II.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = II.config, this._persistence = II.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = RI || Qg, this._windowIdGenerator = sI || Qg;
        const QI = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * os(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, Nl.createLogger("session_idle_timeout_seconds"), 1800), II.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + QI + "_window_id", this._primary_window_exists_storage_key = "ph_" + QI + "_primary_window_exists", this._canUseSessionStorage()) {
          const II = vg._parse(this._window_id_storage_key),
            RI = vg._parse(this._primary_window_exists_storage_key);
          II && !RI ? this._windowId = II : vg._remove(this._window_id_storage_key), vg._set(this._primary_window_exists_storage_key, !0)
        }(null === (WI = this._config.bootstrap) || void 0 === WI ? void 0 : WI.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(II) {
        return ps(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(II), this._sessionId && II(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((RI => RI !== II))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && vg._is_supported()
      }
      _setWindowId(II) {
        II !== this._windowId && (this._windowId = II, this._canUseSessionStorage() && vg._set(this._window_id_storage_key, II))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? vg._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(II) {
        const RI = this._lastPersistedActivityTimestamp;
        return !rs(RI) && !rs(II) && 5e3 > Math.abs(II - RI)
      }
      _setSessionId(II, RI, sI) {
        const WI = RI !== this._sessionActivityTimestamp,
          QI = !(II !== this._sessionId || sI !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = sI, this._sessionActivityTimestamp = RI, this._sessionId = II, QI && !WI || QI && this._isActivityChangeBelowGranularity(RI) || (this._lastPersistedActivityTimestamp = RI, this._persistence.register({
          [yI]: [RI, II, sI]
        }))
      }
      _useCrossTabRefreshHardening() {
        var II;
        const RI = null === (II = this._config) || void 0 === II ? void 0 : II.persistence_save_debounce_ms;
        return Zs(RI) && RI > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(yI) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var II;
        if (rs(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, RI, sI] = this._getSessionId();
        RI === this._sessionId && sI === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [yI]: [this._sessionActivityTimestamp, null !== (II = this._sessionId) && void 0 !== II ? II : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [II] = this._getSessionId(), RI = Zs(II) ? II : 0, sI = Zs(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(RI, sI)
      }
      _isSessionIdleAfterCrossTabRefresh(II) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(II, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const II = this._persistence.props[yI];
        return bs(II) && 2 === II.length && II.push(II[0]), II || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const sI = function(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const sI = (II => {
              const RI = II.replace(/-/g, "");
              if (32 !== RI.length) throw new Error("Not a valid UUID");
              if ("7" !== RI[12]) throw new Error("Not a UUIDv7");
              return parseInt(RI.substring(0, 12), 16)
            })(II);
            return sI > RI + 6e4 ? void Nl.error("Bootstrap sessionID cannot be in the future") : sI
          } catch (II) {
            return void Nl.error("Invalid sessionID in bootstrap", II)
          }
        }(II);
        return !ps(sI) && (RI ? this._pendingBootstrapSession = {
          sessionId: II,
          sessionStartTimestamp: sI
        } : this._setSessionId(II, (new Date).getTime(), sI), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && oR && (oR.removeEventListener(UR, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && vg._remove(this._primary_window_exists_storage_key)
        }, oe(oR, UR, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const WI = RI || (new Date).getTime(),
          QI = this._sessionId;
        if (sI) this._lastCookieSyncTimestamp = WI;
        else if (rs(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > WI || WI - this._lastCookieSyncTimestamp >= 1e3) {
          var TI, eI;
          null === (TI = (eI = this._persistence).syncCookieProperties) || void 0 === TI || TI.call(eI), this._lastCookieSyncTimestamp = WI
        }
        let [, gI, MI] = this._getSessionId();
        const OI = !ps(QI) && gI !== QI,
          lI = this._freshestActivityTimestamp();
        let AI = this._getWindowId();
        const cI = this._pendingBootstrapSession,
          zI = !!cI && (cI.sessionStartTimestamp > WI + 6e4 || WI - cI.sessionStartTimestamp > al),
          JI = cI ? zI : Zs(MI) && Math.abs(WI - MI) > al;
        let qI = !1,
          XI = OI,
          wI = !gI || !!cI;
        const EI = gI;
        let kI = !wI && !II && this._sessionHasBeenIdleTooLong(WI, lI);
        if (kI && (kI = this._isSessionIdleAfterCrossTabRefresh(WI), kI || Nl.info("cross-tab refresh kept the session alive", {
            sessionId: gI
          }), [, gI, MI] = this._getSessionId(), kI || (wI = !gI || !!cI)), wI || kI || JI) {
          XI = !1;
          const II = cI && !zI;
          gI = II ? cI.sessionId : this._sessionIdGenerator(), AI = this._windowIdGenerator(), Nl.info("new session ID assigned", {
            sessionId: gI,
            windowId: AI,
            bootstrapped: !!II,
            changeReason: {
              noSessionId: wI,
              activityTimeout: kI,
              sessionPastMaximumLength: JI
            }
          }), MI = II ? cI.sessionStartTimestamp : WI, this._pendingBootstrapSession = void 0, qI = !0
        } else AI || (AI = this._windowIdGenerator(), qI = !0), XI = XI || gI !== EI, XI && (Nl.info("adopted cross-tab session id", {
          sessionId: gI,
          windowId: AI
        }), qI = !0);
        const bI = Zs(lI) && II && !JI ? lI : WI,
          xI = Zs(MI) ? MI : (new Date).getTime();
        this._setWindowId(AI), this._setSessionId(gI, bI, xI), II || this._resetIdleTimer();
        const SI = {
          noSessionId: wI,
          activityTimeout: kI,
          sessionPastMaximumLength: JI,
          crossTabAdoption: XI
        };
        return qI && this._sessionIdChangedHandlers.forEach((II => II(gI, AI, SI))), {
          sessionId: gI,
          windowId: AI,
          sessionStartTimestamp: xI,
          changeReason: qI ? SI : void 0,
          lastActivityTimestamp: lI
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
    const Pl = function(II, RI) {
      if (!II) return !1;
      const sI = II.userAgent;
      if (sI && as(sI, RI)) return !0;
      try {
        const sI = null == II ? void 0 : II.userAgentData;
        if ((null == sI ? void 0 : sI.brands) && sI.brands.some((II => as(null == II ? void 0 : II.brand, RI)))) return !0
      } catch (II) {}
      return !!II.webdriver
    };

    function yl() {
      return (yl = Gs((function*() {
        const II = null == yR ? void 0 : yR.userAgentData;
        if (null == II ? void 0 : II.getHighEntropyValues) try {
          const RI = yield II.getHighEntropyValues(["model"]), sI = null == RI ? void 0 : RI.model;
          return vs(sI) && sI.length > 0 ? sI : void 0
        } catch (II) {
          return void Ve.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", II)
        }
      }))).apply(this, arguments)
    }

    function hl(II, RI) {
      let sI = `$survey_${RI}/${II.id}`;
      return II.current_iteration && II.current_iteration > 0 && (sI = `$survey_${RI}/${II.id}/${II.current_iteration}`), sI
    }

    function IA(II) {
      var RI;
      return !!(null === (RI = II.conditions) || void 0 === RI || null === (RI = RI.events) || void 0 === RI || null === (RI = RI.values) || void 0 === RI ? void 0 : RI.length)
    }
    const RA = (II, RI) => {
        if (!(II => {
            try {
              new RegExp(II)
            } catch (II) {
              return !1
            }
            return !0
          })(RI)) return !1;
        try {
          return new RegExp(RI).test(II)
        } catch (II) {
          return !1
        }
      },
      sA = II => II.toLowerCase(),
      WA = {
        exact: (II, RI) => RI.some((RI => II.some((II => RI === II)))),
        is_not: (II, RI) => RI.every((RI => II.every((II => RI !== II)))),
        regex: (II, RI) => RI.some((RI => II.some((II => RA(RI, II))))),
        not_regex: (II, RI) => RI.every((RI => II.every((II => !RA(RI, II))))),
        icontains: (II, RI) => RI.map(sA).some((RI => II.map(sA).some((II => RI.includes(II))))),
        not_icontains: (II, RI) => RI.map(sA).every((RI => II.map(sA).every((II => !RI.includes(II))))),
        gt: (II, RI) => RI.some((RI => {
          const sI = parseFloat(RI);
          return !isNaN(sI) && II.some((II => sI > parseFloat(II)))
        })),
        lt: (II, RI) => RI.some((RI => {
          const sI = parseFloat(RI);
          return !isNaN(sI) && II.some((II => sI < parseFloat(II)))
        }))
      };

    function QA(II, RI) {
      return !II || Object.entries(II).every((II => {
        let [sI, WI] = II;
        const QI = null == RI ? void 0 : RI[sI];
        if (null == QI) return !1;
        const TI = WA[WI.operator];
        return !!TI && TI(WI.values.map(String), [String(QI)])
      }))
    }

    function TA(II, RI, sI) {
      return VM({
        distinct_id: II,
        userPropertiesToSet: RI,
        userPropertiesToSetOnce: sI
      })
    }
    const eA = "custom",
      gA = "i.posthog.com",
      MA = /^\/static\//,
      OA = ["/s/", "/e/", "/i/"];
    var lA = class {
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
        let RI = null === (II = this.instance.config.ui_host) || void 0 === II ? void 0 : II.replace(/\/$/, "");
        return RI || (RI = this.apiHost.replace(`.${gA}`, ".posthog.com")), "https://app.posthog.com" === RI ? "https://us.posthog.com" : RI
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : eA), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(II) {
        if (!MA.test(II)) return;
        const RI = this.instance.config.asset_host;
        return "string" == typeof RI && RI.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(II) {
        const RI = DM(II);
        return RI ? RI.protocol + "//" + RI.host + RI.pathname : void 0
      }
      _prepareEndpoint(II, RI, sI) {
        if ("ui" === II) return sI;
        let WI = sI;
        const QI = this.instance.config.rewriteRequestPath;
        if (QI) {
          var TI;
          const II = (null === (TI = DM(sI)) || void 0 === TI ? void 0 : TI.href) || sI;
          WI = QI(new URL(II)).toString()
        }
        if (QI && "api" === II && OA.some((II => 0 === RI.indexOf(II)))) {
          const II = this._urlKey(WI);
          if (II) {
            const RI = this.apiHost;
            let sI = this._ingestionEndpoints;
            (null == sI ? void 0 : sI.apiHost) === RI && sI.rewriteRequestPath === QI || (sI = {
              apiHost: RI,
              rewriteRequestPath: QI,
              urls: new Set
            }, this._ingestionEndpoints = sI), sI.urls.add(II)
          }
        }
        return WI
      }
      isIngestionEndpoint(II) {
        const RI = this._ingestionEndpoints,
          sI = this._urlKey(II);
        return (null == RI ? void 0 : RI.apiHost) === this.apiHost && RI.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!sI && RI.urls.has(sI)
      }
      endpointFor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (RI && (RI = "/" === RI[0] ? RI : `/${RI}`), "ui" === II) return this._prepareEndpoint(II, RI, this.uiHost + RI);
        if ("flags" === II) return this._prepareEndpoint(II, RI, this.flagsApiHost + RI);
        if ("assets" === II) {
          const sI = this._staticAssetHostOverride(RI);
          if (sI) return this._prepareEndpoint(II, RI, `${sI}${RI}`)
        }
        if (this.region === eA) return this._prepareEndpoint(II, RI, this.apiHost + RI);
        const sI = gA + RI;
        switch (II) {
          case "assets":
            return this._prepareEndpoint(II, RI, `https://${this.region}-assets.${sI}`);
          case "api":
            return this._prepareEndpoint(II, RI, `https://${this.region}.${sI}`)
        }
      }
    };
    const AA = De("[Surveys]"),
      cA = II => {
        try {
          const RI = (II => ((II, RI) => `seenSurvey_${function(II){return II.current_iteration&&II.current_iteration>0?`${II.id}_${II.current_iteration}`:II.id}(RI)}`)(0, II))(II);
          if (localStorage.getItem(RI)) return;
          localStorage.setItem(RI, "true")
        } catch (II) {
          AA.error("Failed to persist survey seen state", II)
        }
      },
      zA = [bO, SO, xO],
      JA = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: jO
      },
      qA = De("[PostHog ExternalIntegrations]"),
      XA = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var wA = class {
      constructor(II) {
        this._instance = II
      }
      _loadScript(II, RI) {
        var sI, WI;
        null === (sI = gs.__PosthogExtensions__) || void 0 === sI || null === (WI = sI.loadExternalDependency) || void 0 === WI || WI.call(sI, this._instance, II, (II => {
          if (II) return qA.error("failed to load script", II);
          RI()
        }))
      }
      startIfEnabledOrStop() {
        var II;
        for (const [QI, TI] of Object.entries(null !== (II = this._instance.config.integrations) && void 0 !== II ? II : {})) {
          var RI, sI, WI;
          TI && !(null === (RI = gs.__PosthogExtensions__) || void 0 === RI || null === (RI = RI.integrations) || void 0 === RI ? void 0 : RI[QI]) && this._loadScript(XA[QI], (() => {
            var II;
            null === (II = gs.__PosthogExtensions__) || void 0 === II || null === (II = II.integrations) || void 0 === II || null === (II = II[QI]) || void 0 === II || II.start(this._instance)
          })), !TI && (null === (sI = gs.__PosthogExtensions__) || void 0 === sI || null === (sI = sI.integrations) || void 0 === sI ? void 0 : sI[QI]) && (null === (WI = gs.__PosthogExtensions__) || void 0 === WI || null === (WI = WI.integrations) || void 0 === WI || null === (WI = WI[QI]) || void 0 === WI || WI.stop())
        }
      }
    };
    const EA = "autocapture",
      kA = "featureFlags",
      bA = "logs",
      xA = "surveys";
    var SA = class {
        constructor(II) {
          this._instance = II
        }
        initialize() {}
        get(II) {
          const RI = this._instance.persistence;
          if ("string" == typeof II) return null == RI ? void 0 : RI.get_property(II);
          const sI = {};
          for (const WI of II) {
            const II = null == RI ? void 0 : RI.get_property(WI);
            ps(II) || (sI[WI] = II)
          }
          return sI
        }
        set(II, RI) {
          var sI;
          null === (sI = this._instance.persistence) || void 0 === sI || sI.register("string" == typeof II ? {
            [II]: RI
          } : II)
        }
        remove(II) {
          var RI;
          null === (RI = this._instance.persistence) || void 0 === RI || RI.unregister(II)
        }
      },
      HA = class {
        constructor(II) {
          this.instance = II, this._logger = Ve, this.kv = new SA(II), this.onEvent = II => ZO(this.instance._addCaptureHook(((RI, sI) => {
            if (sI) try {
              II({
                event: RI,
                properties: sI.properties
              })
            } catch (II) {
              this._logger.error("Browser extension event listener failed", II)
            }
          }))), this.onRemoteConfig = II => {
            const RI = RI => {
                try {
                  II(RI)
                } catch (II) {
                  this._logger.error("Browser extension remote config listener failed", II)
                }
              },
              sI = this.instance._internalEventEmitter.on("extensionsRemoteConfig", RI);
            return this.instance._lastRemoteConfig && RI(this.instance._lastRemoteConfig), ZO(sI)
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
          const II = this.instance.get_property(pI);
          return "string" == typeof II ? II : void 0
        }
        get library() {
          return {
            name: TI.LIB_NAME,
            version: TI.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var II, RI;
          return null !== (II = null === (RI = this.instance.persistence) || void 0 === RI ? void 0 : RI.get_initial_props()) && void 0 !== II ? II : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var II, RI, sI, WI, QI;
            const TI = null === (II = this.instance.sessionManager) || void 0 === II ? void 0 : II.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (RI = null == TI ? void 0 : TI.sessionId) && void 0 !== RI ? RI : "",
              windowId: null !== (sI = null == TI ? void 0 : TI.windowId) && void 0 !== sI ? sI : "",
              sessionStartTimestamp: null !== (WI = null == TI ? void 0 : TI.sessionStartTimestamp) && void 0 !== WI ? WI : 0,
              lastActivityTimestamp: null !== (QI = null == TI ? void 0 : TI.lastActivityTimestamp) && void 0 !== QI ? QI : 0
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
          return xs(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(II) {
          let RI;
          switch (II) {
            case kA:
            case "featureFlagsCommon":
              RI = this.instance.featureFlags;
              break;
            case bA:
              RI = this.instance.logs;
              break;
            case xA:
              RI = this.instance.surveys;
              break;
            case EA:
              RI = this.instance.autocapture
          }
          return RI
        }
        capture(II, RI, sI) {
          sI ? this.instance.capture(II, RI, {
            timestamp: sI.timestamp,
            uuid: sI.uuid,
            $set: sI.set,
            $set_once: sI.setOnce
          }) : this.instance.capture(II, RI)
        }
        registerDynamicEventProperties(II) {
          return ZO(this.instance._registerExtensionEventProperties(II))
        }
        sendRequest(II) {
          var RI = this;
          return Gs((function*(II) {
            let sI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var WI;
            const QI = null !== (WI = sI.target) && void 0 !== WI ? WI : "api",
              TI = RI.instance.requestRouter.endpointFor(QI, II),
              eI = "api" === QI && "/i/v1/logs" === II,
              gI = {
                method: sI.method,
                url: sI.query ? pl(TI, sI.query) : TI,
                data: sI.body,
                headers: sI.headers,
                timeout: sI.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: sI.transport,
                compression: sI.compression,
                compressionFallback: "flags" === sI.target && "best-available" === sI.compression ? Os.Base64 : void 0,
                timestampMode: sI.sentAt
              };
            return eI && (gI.batchKey = "logs"), "sendBeacon" === sI.transport ? (RI.instance._send_request(gI), {
              statusCode: 202
            }) : new Promise((II => {
              gI.callback = II, RI.instance._send_request(gI)
            }))
          })).apply(this, arguments)
        }
      };
    const pA = {};
    let vA = 0;
    const KA = () => {},
      rA = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      dA = "Surveys module not available",
      jA = "sanitize_properties is deprecated. Use before_send instead",
      nA = "Invalid value for property_denylist config: ",
      ZA = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      LA = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      CA = II => "$" === II.charAt(0) && !cs(LA, II),
      FA = /^[A-Za-z0-9_-]{1,400}$/,
      iA = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      mA = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      VA = ["token", "distinct_id", KR],
      DA = "posthog",
      BA = II => {
        const RI = {};
        return II && "unset" !== II ? ("2025-11-30" > II || (RI.strictMinimumDuration = !0), "2026-05-30" > II || (RI.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > II || (RI.streamNetworkBody = !0), "2026-08-30" > II || (RI.captureJsonLd = !0), RI) : RI
      },
      tA = II => {
        var RI;
        return bQ({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: ae(null == hR ? void 0 : hR.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: KA,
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
          debug: Is && vs(null == Is ? void 0 : Is.search) && -1 !== Is.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == oR || null === (RI = oR.location) || void 0 === RI ? void 0 : RI.protocol),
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
            Ve.error("Bad HTTP status: " + II.statusCode + " " + II.text)
          },
          get_device_id: II => II,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: YR,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: KA
        }, (II => ({
          rageclick: II && II >= "2026-05-30" ? {
            content_ignorelist: ug,
            ignore_text_selection: !0
          } : !II || "2025-11-30" > II || {
            content_ignorelist: !0
          },
          capture_pageview: !II || "2025-05-24" > II || "history_change",
          session_recording: BA(II),
          external_scripts_inject_target: II && II >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: II && II >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: II && II >= "2026-05-30" ? 250 : 0,
          split_storage: !(!II || "2026-05-30" > II),
          detect_google_search_app: !(!II || "2026-05-30" > II),
          disable_capture_url_hashes: !(!II || "2026-06-25" > II),
          cookieWinsOnConflict: !(!II || "unset" === II || "2026-08-29" > II)
        }))(II))
      },
      fA = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      YA = II => {
        const RI = {};
        for (const [QI, TI] of fA) ps(II[QI]) || (RI[TI] = II[QI]);
        const sI = fe({}, RI, II),
          WI = II.__preview_external_dependency_versioned_paths;
        return ps(WI) || (ps(II.strict_script_versioning) && (sI.strict_script_versioning = !!WI), vs(WI) && ps(II.asset_host) && (sI.asset_host = WI)), bs(II.property_blacklist) && (ps(II.property_denylist) ? sI.property_denylist = II.property_blacklist : bs(II.property_denylist) ? sI.property_denylist = [...II.property_blacklist, ...II.property_denylist] : Ve.error(nA + II.property_denylist)), sI
      };
    var UA = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(II) {
          Ve.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = II
        }
      },
      GA = class II {
        _removeExtension(II) {
          if (!II) return;
          const RI = this._extensions.indexOf(II); - 1 !== RI && this._extensions.splice(RI, 1)
        }
        _replaceExtension(II, RI) {
          var sI;
          return this._removeExtension(II), this._extensions.push(RI), null === (sI = RI.initialize) || void 0 === sI || sI.call(RI), RI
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
          let RI, sI, WI;
          II ? (RI = `persistence is set to '${this.config.persistence}'`, sI = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", WI = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (RI = "persistence is disabled (disable_persistence is true)", sI = "on every page load", WI = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${RI} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${sI}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${WI}`)
        }
        _syncCookielessIdentity() {
          const II = this.persistence;
          if (!II || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || II.load(!0);
          const RI = this.get_distinct_id();
          if (!RI || "$posthog_cookieless" === RI) {
            const RI = this.config.get_device_id(Qg());
            this.register({
              distinct_id: RI,
              $device_id: RI
            }), II.set_property(ER, tR)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var II, RI;
          return null !== (II = null === (RI = this.featureFlags) || void 0 === RI ? void 0 : RI.hasLoadedFlags) && void 0 !== II && II
        }
        get flagsEndpointWasHit() {
          var II, RI;
          return null !== (II = null === (RI = this.featureFlags) || void 0 === RI ? void 0 : RI.hasLoadedFlags) && void 0 !== II && II
        }
        constructor() {
          var RI;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new UA, this._personProcessingSetOncePropertiesSent = !1, this.version = TI.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new ul, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = tA(), this.SentryIntegration = rM, this.sentryIntegration = II => function(II, RI) {
            const sI = KM(II, RI);
            return {
              name: vM,
              processEvent: II => sI(II)
            }
          }(this, II), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new Yl(this), this.pageViewManager = new dM(this), this.rateLimiter = new mO(this), this.requestRouter = new lA(this), this.consent = new Kg(this), this.externalIntegrations = new wA(this);
          const sI = null !== (RI = II.__defaultExtensionClasses) && void 0 !== RI ? RI : {};
          this.featureFlags = sI.featureFlags && new sI.featureFlags(this), this.toolbar = sI.toolbar && new sI.toolbar(this), this.surveys = sI.surveys && new sI.surveys(this), this.conversations = sI.conversations && new sI.conversations(this), this.logs = sI.logs && new sI.logs(this), this.metrics = sI.metrics && new sI.metrics(this), this.experiments = sI.experiments && new sI.experiments(this), this.exceptions = sI.exceptions && new sI.exceptions(this), this.people = {
            set: (II, RI, sI) => {
              const WI = vs(II) ? {
                [II]: RI
              } : II;
              this.setPersonProperties(WI), null == sI || sI({})
            },
            set_once: (II, RI, sI) => {
              const WI = vs(II) ? {
                [II]: RI
              } : II;
              this.setPersonProperties(void 0, WI), null == sI || sI({})
            }
          }, this.on("eventCaptured", (II => Ve.info(`send "${null==II?void 0:II.event}"`, II)))
        }
        init(RI, sI, WI) {
          if (WI && WI !== DA) {
            var QI;
            const TI = null !== (QI = pA[WI]) && void 0 !== QI ? QI : new II;
            return TI._init(RI, sI, WI), pA[WI] = TI, pA[DA][WI] = TI, TI
          }
          return this._init(RI, sI, WI)
        }
        _init(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            sI = arguments.length > 2 ? arguments[2] : void 0;
          var WI, QI, eI;
          const gI = vs(II) ? II.trim() : "";
          if (!gI) return Ve.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var MI;
          if (this.__loaded) return gI !== (null === (MI = this.config) || void 0 === MI ? void 0 : MI.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${gI}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = tA(RI.defaults), RI.debug = this._checkLocalStorageForDebug(RI.debug), this._originalUserConfig = RI, this._triggered_notifs = [], RI.person_profiles ? this._initialPersonProfilesConfig = RI.person_profiles : RI.process_person && (this._initialPersonProfilesConfig = RI.process_person);
          const OI = tA(RI.defaults),
            lI = YA(RI),
            AI = fe({}, OI, lI, {
              name: sI,
              token: gI
            });
          Ss(OI.rageclick) && Ss(lI.rageclick) && (AI.rageclick = fe({}, OI.rageclick, lI.rageclick)), Ss(OI.session_recording) && Ss(lI.session_recording) && (AI.session_recording = fe({}, OI.session_recording, lI.session_recording)), this.set_config(AI), this.config.on_xhr_error && Ve.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = RI.disable_compression ? void 0 : wO.GZipJS;
          const cI = this._is_persistence_disabled(),
            zI = !this._inCookielessMode();
          if (this.persistence = new XO(this.config, cI, !0, zI), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new XO(bQ(bQ({}, this.config), {}, {
              persistence: "sessionStorage"
            }), cI, !1, zI), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !cI && vg._is_supported()) {
            const II = vg._parse(this._sessionRegisteredPropertiesStorageKey);
            bs(II) && II.forEach((II => {
              vs(II) && this._sessionRegisteredPropKeys.add(II)
            }))
          } else vg._remove(this._sessionRegisteredPropertiesStorageKey);
          const JI = bQ({}, this.persistence.props),
            qI = bQ({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new Bl(((II, RI) => this._send_retriable_request(II, RI)), this.config.request_queue_config), this._retryQueue = new fl(this), this.__request_queue = [];
          const XI = this._inCookielessMode();
          XI || (this.sessionManager = new ol(this), this.sessionPropsManager = new Gl(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((II, RI, sI) => {
            ((null == sI ? void 0 : sI.activityTimeout) || (null == sI ? void 0 : sI.sessionPastMaximumLength) || (null == sI ? void 0 : sI.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (Ve.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(XI)
          }), 0)) : (Ve.info("Initializing extensions synchronously"), this._initExtensions(XI)), TI.DEBUG = TI.DEBUG || this.config.debug, TI.DEBUG && Ve.info("Starting in debug mode", {
            this: this,
            config: RI,
            thisC: bQ({}, this.config),
            p: JI,
            s: qI
          }), this.config.identity_distinct_id && !(null === (WI = RI.bootstrap) || void 0 === WI ? void 0 : WI.distinctID) && (RI.bootstrap = bQ(bQ({}, RI.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const wI = null === (QI = RI.bootstrap) || void 0 === QI ? void 0 : QI.distinctID;
          if (this._hasStableInitialDistinctId = !!wI && !Ks(wI), null === (eI = RI.bootstrap) || void 0 === eI ? void 0 : eI.distinctID) {
            const II = RI.bootstrap.distinctID,
              sI = this.get_distinct_id(),
              WI = this.persistence.get_property(ER);
            if (RI.bootstrap.isIdentifiedID && null != sI && sI !== II && "anonymous" === WI) this.identify(II);
            else if (RI.bootstrap.isIdentifiedID && null != sI && sI !== II && "identified" === WI) Ve.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const sI = this.config.get_device_id(Qg()),
                WI = RI.bootstrap.isIdentifiedID ? sI : II;
              this.persistence.set_property(ER, RI.bootstrap.isIdentifiedID ? fR : tR), this.register({
                distinct_id: II,
                $device_id: WI
              })
            }
          }
          if (XI) this.register_once({
            distinct_id: vR,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const II = this.config.get_device_id(Qg());
            this.register_once({
              distinct_id: II,
              $device_id: II
            }, ""), this.persistence.set_property(ER, tR)
          }
          return oe(oR, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), oe(oR, "pageshow", (() => {
            var II;
            this._isPageUnloading = !1, this._isShutdown || null === (II = this._retryQueue) || void 0 === II || II.resume()
          })), RI.segment ? pM(this, (() => this._loaded())) : this._loaded(), xs(this.config._onCapture) && this.config._onCapture !== KA && (Ve.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (II => this.config._onCapture(II.event, II)))), this.config.ip && Ve.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return yl.apply(this, arguments)
          }().then((II => {
            II && this.register({
              [vI]: II
            })
          })).catch(KA), this
        }
        _isSharedExtension(II) {
          const RI = II;
          return vs(RI.name) && xs(RI.setup)
        }
        _enrollExtension(II, RI) {
          var sI = this;
          this._isSharedExtension(II) ? RI.push(Gs((function*() {
            try {
              yield II.setup(sI._getBrowserClientAdapter())
            } catch (sI) {
              Ve.error(`Failed to set up extension "${II.name}"`, sI);
              try {
                var RI;
                yield null === (RI = II.dispose) || void 0 === RI ? void 0 : RI.call(II)
              } catch (RI) {
                Ve.error(`Failed to dispose extension "${II.name}"`, RI)
              }
            }
          }))) : this._extensions.push(II)
        }
        _enrollFeatureFlags() {
          var RI, sI, WI, QI = this;
          const TI = null !== (RI = null === (sI = this.config.__extensionClasses) || void 0 === sI ? void 0 : sI.featureFlags) && void 0 !== RI ? RI : null === (WI = II.__defaultExtensionClasses) || void 0 === WI ? void 0 : WI.featureFlags;
          var eI, gI, MI;
          if (TI)
            if (this.featureFlags && this.featureFlags instanceof TI || (null === (eI = this._featureFlagsReloadingUnsubscribe) || void 0 === eI || eI.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new TI(this)), xs(this.featureFlags.onReloading) && xs(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const II = this.featureFlags;
                Gs((function*() {
                  try {
                    yield II.setup(QI._getBrowserClientAdapter())
                  } catch (RI) {
                    Ve.error("Failed to set up feature flags", RI);
                    const WI = QI._featureFlagsReloadingUnsubscribe;
                    QI._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == WI || WI()
                    } catch (II) {
                      Ve.error("Failed to unsubscribe feature flag reloading", II)
                    }
                    try {
                      yield II.dispose()
                    } catch (II) {
                      Ve.error("Failed to dispose feature flags", II)
                    }
                  }
                }))()
              }
            } else null === (gI = (MI = this.featureFlags).initialize) || void 0 === gI || gI.call(MI)
        }
        _initExtensions(RI) {
          const sI = performance.now(),
            WI = bQ(bQ({}, II.__defaultExtensionClasses), this.config.__extensionClasses),
            QI = [];
          var TI, eI, gI, MI, OI, lI, AI, cI;
          WI.exceptions && this._extensions.push(this.exceptions = null !== (TI = this.exceptions) && void 0 !== TI ? TI : new WI.exceptions(this)), WI.historyAutocapture && this._extensions.push(this.historyAutocapture = new WI.historyAutocapture(this)), WI.tracingHeaders && this._extensions.push(this.tracingHeaders = new WI.tracingHeaders(this)), WI.siteApps && this._extensions.push(this.siteApps = new WI.siteApps(this)), WI.sessionRecording && !RI && this._extensions.push(this.sessionRecording = new WI.sessionRecording(this)), this.config.disable_scroll_properties || QI.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), WI.autocapture && this._enrollExtension(this.autocapture = new WI.autocapture(this), QI), WI.surveys && this._enrollExtension(this.surveys = null !== (eI = this.surveys) && void 0 !== eI ? eI : new WI.surveys(this), QI), WI.logs && this._enrollExtension(this.logs = null !== (gI = this.logs) && void 0 !== gI ? gI : new WI.logs(this), QI), WI.metrics && this._extensions.push(this.metrics = null !== (MI = this.metrics) && void 0 !== MI ? MI : new WI.metrics(this)), WI.conversations && this._extensions.push(this.conversations = null !== (OI = this.conversations) && void 0 !== OI ? OI : new WI.conversations(this)), WI.productTours && this._extensions.push(this.productTours = new WI.productTours(this)), WI.heatmaps && this._extensions.push(this.heatmaps = new WI.heatmaps(this)), WI.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new WI.webVitalsAutocapture(this)), WI.exceptionObserver && this._extensions.push(this.exceptionObserver = new WI.exceptionObserver(this)), WI.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new WI.deadClicksAutocapture(this, xM)), WI.toolbar && this._extensions.push(this.toolbar = null !== (lI = this.toolbar) && void 0 !== lI ? lI : new WI.toolbar(this)), WI.experiments && this._extensions.push(this.experiments = null !== (AI = this.experiments) && void 0 !== AI ? AI : new WI.experiments(this)), WI.webMCP && this._extensions.push(this.webMCP = null !== (cI = this.webMCP) && void 0 !== cI ? cI : new WI.webMCP(this)), this._extensions.forEach((II => {
            II.initialize && QI.push((() => {
              var RI;
              null === (RI = II.initialize) || void 0 === RI || RI.call(II)
            }))
          })), QI.push((() => {
            if (this._pendingRemoteConfig) {
              const II = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((RI => {
                var sI;
                return null === (sI = RI.onRemoteConfig) || void 0 === sI ? void 0 : sI.call(RI, II)
              }))
            }
          })), this._processInitTaskQueue(QI, sI)
        }
        _processInitTaskQueue(II, RI) {
          for (; II.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - RI >= 30 && II.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(II, RI)
            }), 0));
            const sI = II.shift();
            if (sI) try {
              sI()
            } catch (II) {
              Ve.error("Error initializing extension:", II)
            }
          }
          const sI = Math.round(performance.now() - RI);
          this.register_for_session({
            [rR]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [dR]: sI
          }), this.config.__preview_deferred_init_extensions && Ve.info(`PostHog extensions initialized (${sI}ms)`)
        }
        _onRemoteConfig(II) {
          if (!hR || !hR.body) return Ve.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(II)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = II), this._lastRemoteConfig = II, this.compression = void 0, II.ok) {
            var RI;
            const sI = II.config;
            sI.supportedCompression && !this.config.disable_compression && (this.compression = cs(sI.supportedCompression, wO.GZipJS) ? wO.GZipJS : cs(sI.supportedCompression, wO.Base64) ? wO.Base64 : void 0), (null === (RI = sI.analytics) || void 0 === RI ? void 0 : RI.endpoint) && (this.analyticsDefaultEndpoint = sI.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : YR
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", II), this._extensions.forEach((RI => {
            var sI;
            return null === (sI = RI.onRemoteConfig) || void 0 === sI ? void 0 : sI.call(RI, II)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (II) {
            Ve.critical("`loaded` function failed", II)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == Is ? void 0 : Is.hostname)) {
            const II = Is.hostname,
              RI = this.config.internal_or_test_user_hostname;
            ("string" == typeof RI ? II === RI : RI.test(II)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new DO(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var II;
          this.is_capturing() && this.config.request_batching && (null === (II = this._requestQueue) || void 0 === II || II.enable())
        }
        _dom_loaded() {
          this.is_capturing() && Be(this.__request_queue, (II => this._send_retriable_request(II))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var II, RI, sI, WI, QI, TI;
          this._isPageUnloading = !0, null === (II = this.surveys) || void 0 === II || null === (RI = II.handlePageUnload) || void 0 === RI || RI.call(II), null === (sI = this.metrics) || void 0 === sI || sI.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(uR), null === (WI = this.logs) || void 0 === WI || WI.flushLogs("sendBeacon"), null === (QI = this._requestQueue) || void 0 === QI || QI.unload(), null === (TI = this._retryQueue) || void 0 === TI || TI.unload()) : this._shouldCapturePageleave() && this.capture(uR, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(II) {
          Dl(this, II)
        }
        _send_retriable_request(II, RI) {
          this._retryQueue ? this._retryQueue.retriableRequest(II, RI) : this._send_request(RI ? bQ(bQ({}, II), {}, {
            transport: RI
          }) : II)
        }
        _execute_array(II) {
          vA++;
          try {
            let RI;
            const sI = [],
              WI = [],
              QI = [];
            Be(II, (II => {
              if (II)
                if (RI = II[0], bs(RI)) QI.push(II);
                else if (xs(II)) try {
                II.call(this)
              } catch (RI) {
                Ve.error("Error executing queued PostHog call", II, RI)
              } else bs(II) && "alias" === RI ? sI.push(II) : bs(II) && -1 !== RI.indexOf("capture") && xs(this[RI]) ? QI.push(II) : WI.push(II)
            }));
            const TI = function(II, RI) {
              Be(II, (function(II) {
                try {
                  if (bs(II[0])) {
                    let sI = RI;
                    te(II, (function(II) {
                      sI = sI[II[0]].apply(sI, II.slice(1))
                    }))
                  } else RI[II[0]].apply(RI, II.slice(1))
                } catch (RI) {
                  Ve.error("Error executing queued PostHog call", II, RI)
                }
              }))
            };
            TI(sI, this), TI(WI, this), TI(QI, this)
          } finally {
            vA--
          }
        }
        push(RI) {
          if (vA > 0 && bs(RI) && vs(RI[0])) {
            const sI = II.prototype[RI[0]];
            xs(sI) && sI.apply(this, RI.slice(1))
          } else this._execute_array([RI])
        }
        get _facebookClickIdChannel() {
          return {
            property: dI,
            persistenceKey: jI,
            cookieName: "_fbc",
            pattern: iA,
            register: (II, RI) => {
              var sI;
              return null === (sI = this.persistence) || void 0 === sI ? void 0 : sI.register({
                [jI]: {
                  value: II,
                  delivered: RI
                }
              })
            },
            unregister: () => {
              var II;
              return null === (II = this.persistence) || void 0 === II ? void 0 : II.unregister(jI)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: nI,
            persistenceKey: ZI,
            cookieName: "_fbp",
            pattern: mA,
            register: (II, RI) => {
              var sI;
              return null === (sI = this.persistence) || void 0 === sI ? void 0 : sI.register({
                [ZI]: {
                  value: II,
                  delivered: RI
                }
              })
            },
            unregister: () => {
              var II;
              return null === (II = this.persistence) || void 0 === II ? void 0 : II.unregister(ZI)
            }
          }
        }
        _getPersistedMetaIdentifier(II) {
          var RI;
          const sI = null === (RI = this.persistence) || void 0 === RI ? void 0 : RI.get_property(II.persistenceKey);
          return vs(sI) && II.pattern.test(sI) ? {
            value: sI,
            delivered: !1
          } : Ss(sI) && vs(sI.value) && II.pattern.test(sI.value) ? {
            value: sI.value,
            delivered: !0 === sI.delivered
          } : void 0
        }
        _storeMetaIdentifier(II, RI, sI) {
          return RI === (null == sI ? void 0 : sI.value) ? {
            value: RI,
            pending: !sI.delivered
          } : (II.register(RI, !1), {
            value: RI,
            pending: !0
          })
        }
        _readMetaCookie(II) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const RI = ye(II.cookieName);
          return vs(RI) && II.pattern.test(RI) ? RI : void 0
        }
        _updateFacebookClickId(II, RI, sI, WI) {
          if (!this.persistence) return;
          const QI = this._facebookClickIdChannel;
          this.persistence.refreshKey(QI.persistenceKey);
          const TI = this._getPersistedMetaIdentifier(QI);
          if (WI) return void QI.unregister();
          if (sI) return vs(RI) && iA.test(RI) ? this._storeMetaIdentifier(QI, RI, TI) : void QI.unregister();
          const eI = vs(II) && FA.test(II) ? II : void 0,
            gI = this._readMetaCookie(QI);
          return gI && ((II, RI, sI) => {
            const WI = II.split(".");
            if (RI) return WI[3] === RI;
            if (!sI) return !0;
            const QI = sI.value.split(".");
            return WI[3] === QI[3] || Number(WI[2]) > Number(QI[2])
          })(gI, eI, TI) ? this._storeMetaIdentifier(QI, gI, TI) : eI ? (null == TI ? void 0 : TI.value.split(".")[3]) === eI ? {
            value: TI.value,
            pending: !TI.delivered
          } : this._storeMetaIdentifier(QI, `fb.1.${Date.now()}.${eI}`, TI) : TI ? {
            value: TI.value,
            pending: !TI.delivered
          } : void 0
        }
        _updateFacebookBrowserId(II, RI, sI) {
          if (!this.persistence) return;
          const WI = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(WI.persistenceKey);
          const QI = this._getPersistedMetaIdentifier(WI);
          if (sI) return void WI.unregister();
          if (RI) return vs(II) && mA.test(II) ? this._storeMetaIdentifier(WI, II, QI) : void WI.unregister();
          const TI = this._readMetaCookie(WI);
          return TI ? this._storeMetaIdentifier(WI, TI, QI) : QI ? {
            value: QI.value,
            pending: !QI.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(II, RI) {
          if (!this.persistence) return;
          this.persistence.refreshKey(II.persistenceKey);
          const sI = this._getPersistedMetaIdentifier(II);
          (null == sI ? void 0 : sI.value) !== RI || sI.delivered || II.register(RI, !0)
        }
        capture(II, RI, sI) {
          var WI, QI;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void Ve.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (ps(II) || !vs(II)) return void Ve.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === II && this._inCookielessMode()) return;
          const TI = !this.config.opt_out_useragent_filter && this._is_bot();
          if (TI && !this.config.__preview_capture_bot_pageviews) return;
          const eI = (null == sI ? void 0 : sI.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == eI ? void 0 : eI.isRateLimited) return void Ve.critical("This capture call is ignored due to client rate limiting.");
          let gI;
          (null == RI ? void 0 : RI.$current_url) && !vs(null == RI ? void 0 : RI.$current_url) && (Ve.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == RI || delete RI.$current_url), "$exception" !== II || (null == sI ? void 0 : sI._originatedFromCaptureException) || Ve.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (gI = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const MI = new Date,
            OI = (null == sI ? void 0 : sI.timestamp) || MI,
            lI = lQ(null == sI ? void 0 : sI.uuid, Qg);
          let AI = {
            uuid: lI,
            event: II,
            properties: this.calculateEventProperties(II, RI || {}, OI, lI)
          };
          "$pageview" === II && this.config.__preview_capture_bot_pageviews && TI && (AI.event = "$bot_pageview", AI.properties.$browser_type = "bot"), eI && (AI.properties.$lib_rate_limit_remaining_tokens = eI.remainingTokens);
          const cI = "$feature_flag_called" === II && !1 === AI.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == sI ? void 0 : sI.$set) && !cI && (AI.$set = null == sI ? void 0 : sI.$set);
          const zI = Ss(null == RI ? void 0 : RI.$set) ? RI.$set : void 0,
            JI = bs(null == RI ? void 0 : RI.$unset) ? RI.$unset : [],
            qI = (null == sI ? void 0 : sI.$unset) || [],
            XI = II => {
              var RI;
              const WI = !!(null == sI ? void 0 : sI.$set) && II in sI.$set;
              return {
                hasProvided: WI || !!zI && II in zI,
                provided: WI ? null == sI || null === (RI = sI.$set) || void 0 === RI ? void 0 : RI[II] : null == zI ? void 0 : zI[II],
                unset: -1 !== JI.indexOf(II) || -1 !== qI.indexOf(II)
              }
            },
            wI = XI(dI),
            EI = XI(nI),
            kI = [{
              channel: this._facebookClickIdChannel,
              hasProvided: wI.hasProvided,
              update: this._updateFacebookClickId(null == gI ? void 0 : gI.fbclid, wI.provided, wI.hasProvided, wI.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: EI.hasProvided,
              update: this._updateFacebookBrowserId(EI.provided, EI.hasProvided, EI.unset)
            }];
          for (const {
              channel: dI,
              hasProvided: nI,
              update: ZI
            }
            of kI) ZI && !0 === AI.properties.$process_person_profile && ZI.pending && !nI && !cI && (AI.$set = bQ({
            [dI.property]: ZI.value
          }, AI.$set));
          const bI = null == sI ? void 0 : sI.$unset;
          bI && (AI.$unset = bI);
          const xI = cI ? void 0 : this._calculate_set_once_properties(null == sI ? void 0 : sI.$set_once, II !== aR, II === NR);
          if (xI && (AI.$set_once = xI), (null == sI ? void 0 : sI._noTruncate) || (SI = this.config.properties_string_max_length, AI = function(II, RI) {
              const sI = new Set;
              return function II(WI, QI) {
                if (WI !== Object(WI)) return RI ? RI(WI) : WI;
                if (sI.has(WI)) return;
                let TI;
                if (sI.add(WI), bs(WI)) TI = [], Be(WI, (RI => {
                  TI.push(II(RI))
                }));
                else {
                  const RI = {};
                  te(Vs(WI) ? ue(WI) : WI, ((WI, QI) => {
                    sI.has(WI) || (RI[QI] = II(WI, QI))
                  })), TI = RI
                }
                return TI
              }(II)
            }(AI, (II => vs(II) ? II.slice(0, SI) : II))), AI.timestamp = OI, ps(null == sI ? void 0 : sI.timestamp) || (AI.properties.$event_time_override_provided = !0, AI.properties.$event_time_override_system_time = MI), cI && (AI.properties = function(II) {
              let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const sI = {},
                WI = RI => {
                  void 0 !== II[RI] && (sI[RI] = II[RI])
                };
              return wT.forEach(WI), RI.forEach(WI), sI
            }(AI.properties, VA)), II === pO || II === vO) {
            const sI = null == RI ? void 0 : RI[KO],
              WI = null == RI ? void 0 : RI[rO];
            cA({
              id: sI,
              current_iteration: WI
            }), AI.$set = bQ(bQ({}, AI.$set), {}, {
              [hl({
                id: sI,
                current_iteration: WI
              }, II === vO ? "responded" : "dismissed")]: !0
            })
          } else II === HO && (AI.$set = bQ(bQ({}, AI.$set), {}, {
            [dO]: (new Date).toISOString()
          }));
          var SI;
          if (II === LO) {
            const II = null == RI ? void 0 : RI[FO];
            II && (AI.$set = bQ(bQ({}, AI.$set), {}, {
              [`${CO}/${II}`]: (new Date).toISOString()
            }))
          }
          const HI = bQ(bQ({}, AI.properties.$set), AI.$set);
          if (Hs(HI) || this.setPersonPropertiesForFlags(HI), !ds(this.config.before_send)) {
            const II = this._runBeforeSend(AI);
            if (!II) return;
            AI = II, AI.uuid = lQ(AI.uuid, Qg)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && CA(II) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const pI = kI.filter((II => {
            let {
              channel: RI,
              update: sI
            } = II;
            var WI, QI, TI;
            const eI = null !== (WI = null === (QI = AI.$set) || void 0 === QI ? void 0 : QI[RI.property]) && void 0 !== WI ? WI : Ss(null === (TI = AI.properties) || void 0 === TI ? void 0 : TI.$set) ? AI.properties.$set[RI.property] : void 0;
            return (null == sI ? void 0 : sI.pending) && eI === sI.value
          }));
          this._internalEventEmitter.emit("eventCaptured", AI);
          const vI = null !== (WI = null == sI ? void 0 : sI._url) && void 0 !== WI ? WI : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            KI = "recordings" === (null == sI ? void 0 : sI._batchKey) || /\/s\/(?:\?|$)/.test(vI),
            rI = bQ(bQ(bQ({
              method: "POST",
              url: vI,
              data: AI,
              compression: "best-available",
              preferSyncCompression: null == sI ? void 0 : sI.send_instantly,
              timestampMode: KI ? "body" : "capture-body",
              batchKey: null == sI ? void 0 : sI._batchKey
            }, KI && (null === (QI = AI.properties) || void 0 === QI ? void 0 : QI.$session_id) ? {
              batchGroup: AI.properties.$session_id + (AI.properties.$window_id ? `-${AI.properties.$window_id}` : "")
            } : {}), (null == sI ? void 0 : sI.transport) ? {
              transport: sI.transport
            } : {}), pI.length ? {
              fireCallbackOnDrop: !0,
              callback: II => {
                if (II.statusCode >= 200 && 300 > II.statusCode)
                  for (const {
                      channel: RI,
                      update: sI
                    }
                    of pI) this._markMetaIdentifierDelivered(RI, sI.value)
              }
            } : {});
          if (!this.config.request_batching || sI && !(null == sI ? void 0 : sI._batchKey) || (null == sI ? void 0 : sI.send_instantly)) {
            var jI;
            let II;
            !rI.transport && !rI.callback && Hs(null !== (jI = this.config.request_headers) && void 0 !== jI ? jI : {}) && this._isPageUnloading && (II = "sendBeacon"), this._send_retriable_request(rI, II)
          } else this._requestQueue.enqueue(rI);
          return AI
        }
        _addCaptureHook(II) {
          return this.on("eventCaptured", (RI => II(RI.event, RI)))
        }
        getExtension(II) {
          var RI;
          return null === (RI = this._browserClientAdapter) || void 0 === RI ? void 0 : RI.getExtension(II)
        }
        _getBrowserClientAdapter() {
          var II;
          return null !== (II = this._browserClientAdapter) && void 0 !== II ? II : this._browserClientAdapter = new HA(this)
        }
        _registerExtensionEventProperties(II) {
          this._extensionEventPropertyProducers.push(II);
          let RI = !0;
          return () => {
            if (!RI) return;
            RI = !1;
            const sI = this._extensionEventPropertyProducers.indexOf(II); - 1 !== sI && this._extensionEventPropertyProducers.splice(sI, 1)
          }
        }
        _processCookieIdentityChange() {
          let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var RI, sI, WI;
          return !!(null === (RI = this.persistence) || void 0 === RI ? void 0 : RI.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (WI = this.sessionPersistence) || void 0 === WI || WI.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (sI = this.featureFlags) || void 0 === sI || sI.reset(), II && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(II, RI, sI, WI, TI) {
          if (sI = sI || new Date, !this.persistence || !this.sessionPersistence) return RI;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const eI = TI ? void 0 : this.persistence.remove_event_timer(II);
          let gI = bQ({}, RI);
          if (gI.token = this.config.token, gI.$config_defaults = this.config.defaults, this._inCookielessMode() && (gI[KR] = !0), "$snapshot" === II) {
            const II = bQ(bQ({}, this.persistence.properties()), this.sessionPersistence.properties());
            return gI.distinct_id = II.distinct_id, (!vs(gI.distinct_id) && !ns(gI.distinct_id) || Ks(gI.distinct_id)) && Ve.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), gI
          }
          const MI = function(II, RI, sI) {
            let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var TI, eI, gI, MI;
            if (!Ts) return {};
            const OI = II ? [...YM, ...RI || []] : [],
              [lI, AI] = yW(Ts),
              [cI, zI] = function(II) {
                for (let RI = 0; sQ.length > RI; RI++) {
                  const [sI, WI, QI] = sQ[RI], TI = II.match(sI);
                  if (TI) {
                    const RI = QI && II.match(QI) || TI;
                    return [WI, (null == RI ? void 0 : RI[1]) || ""]
                  }
                }
                return ["", ""]
              }(Ts),
              JI = function() {
                const II = "u" > typeof navigator ? navigator : void 0;
                return (null == II ? void 0 : II.brave) ? {
                  brave: !0
                } : {}
              }(),
              qI = {};
            ps(sI) || (qI.detectGoogleSearchApp = sI);
            const XI = {},
              wI = null === (TI = navigator) || void 0 === TI || null === (TI = TI.userAgentData) || void 0 === TI ? void 0 : TI.platform,
              EI = null === (eI = navigator) || void 0 === eI ? void 0 : eI.maxTouchPoints,
              kI = null == oR || null === (gI = oR.screen) || void 0 === gI ? void 0 : gI.width,
              bI = null == oR || null === (MI = oR.screen) || void 0 === MI ? void 0 : MI.height,
              xI = null == oR ? void 0 : oR.devicePixelRatio;
            ps(wI) || (XI.userAgentDataPlatform = wI), ps(EI) || (XI.maxTouchPoints = EI), ps(kI) || (XI.screenWidth = kI), ps(bI) || (XI.screenHeight = bI), ps(xI) || (XI.devicePixelRatio = xI);
            const SI = fe(Ge({
              $os: lI,
              $os_version: AI,
              $browser: NW(Ts, navigator.vendor, JI, qI),
              $webview_app: cI,
              $webview_app_version: zI,
              $device: hW(Ts),
              $device_type: IQ(Ts, XI),
              $timezone: CM(),
              $timezone_offset: WO()
            }), {
              $current_url: tM(WI ? cQ(null == Is ? void 0 : Is.href) : null == Is ? void 0 : Is.href, OI, GM),
              $host: null == Is ? void 0 : Is.host,
              $pathname: null == Is ? void 0 : Is.pathname,
              $raw_user_agent: Ts.length > 1e3 ? Ts.substring(0, 997) + "..." : Ts,
              $browser_version: oW(Ts, navigator.vendor, JI, qI),
              $browser_language: PM(),
              $browser_language_prefix: yM(),
              $screen_height: null == oR ? void 0 : oR.screen.height,
              $screen_width: null == oR ? void 0 : oR.screen.width,
              $viewport_height: null == oR ? void 0 : oR.innerHeight,
              $viewport_width: null == oR ? void 0 : oR.innerWidth,
              $lib: QI.LIB_NAME,
              $lib_version: QI.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return QI.SDK_DIST_CHANNEL && (SI.$sdk_dist_channel = QI.SDK_DIST_CHANNEL), SI
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: II,
              windowId: RI
            } = this.sessionManager.checkAndGetSessionAndWindowId(TI, sI.getTime(), !0);
            gI.$session_id = II, gI.$window_id = RI
          }
          this.sessionPropsManager && fe(gI, this.sessionPropsManager.getSessionProps());
          try {
            var OI;
            if (this.sessionRecording) {
              const RI = this.sessionRecording.sdkDebugProperties,
                sI = !this._replayDebugPropertiesPaused && CA(II);
              for (const II in RI)(sI || cs(ZA, II)) && (gI[II] = RI[II])
            }
            gI.$sdk_debug_retry_queue_size = null === (OI = this._retryQueue) || void 0 === OI ? void 0 : OI.length
          } catch (II) {
            gI.$sdk_debug_error_capturing_properties = String(II)
          }
          let lI;
          if (this.requestRouter.region === eA && (gI.$lib_custom_api_host = this.config.api_host), lI = "$pageview" !== II || TI ? "$pageleave" !== II || TI ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(sI) : this.pageViewManager.doPageView(sI, WI), gI = fe(gI, lI), "$pageview" === II && hR && (gI.title = hR.title), !ps(eI)) {
            const II = sI.getTime() - eI;
            gI.$duration = parseFloat((II / 1e3).toFixed(3))
          }
          Ts && this.config.opt_out_useragent_filter && (gI.$browser_type = this._is_bot() ? "bot" : "browser");
          const AI = this.persistence.properties(),
            cI = this.sessionPersistence.properties(),
            zI = gI.$groups,
            JI = AI.$groups;
          Ss(zI) && !Hs(zI) && (gI.$groups = bQ(bQ({}, Ss(JI) ? JI : {}), zI)), te(["$referrer", "$referring_domain"], (II => {
            II in AI && delete cI[II]
          }));
          const qI = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const QI of this._extensionEventPropertyProducers.slice()) try {
              fe(qI, QI())
            } catch (II) {
              Ve.error("Failed to produce browser extension event properties", II)
            }
          gI = fe({}, MI, AI, cI, bQ(bQ({}, qI), gI)), gI.$is_identified = this._isIdentified(), bs(this.config.property_denylist) ? te(this.config.property_denylist, (function(II) {
            delete gI[II]
          })) : Ve.error(nA + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const XI = this.config.sanitize_properties;
          XI && (Ve.error(jA), gI = XI(gI, II));
          const wI = this._hasPersonProcessing();
          return gI.$process_person_profile = wI, wI && !TI && this._requirePersonProcessing("_calculate_event_properties"), gI
        }
        _calculate_set_once_properties(II) {
          let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var WI;
          if (!this.persistence || !this._hasPersonProcessing()) return II;
          if (this._personProcessingSetOncePropertiesSent && !sI) return II;
          const QI = this.persistence.get_initial_props(),
            TI = null === (WI = this.sessionPropsManager) || void 0 === WI ? void 0 : WI.getSetOnceProps();
          let eI = fe({}, QI, TI || {}, II || {});
          const gI = this.config.sanitize_properties;
          return gI && (Ve.error(jA), eI = gI(eI, "$set_once")), RI && (this._personProcessingSetOncePropertiesSent = !0), Hs(eI) ? void 0 : eI
        }
        register(II, RI) {
          var sI;
          null === (sI = this.persistence) || void 0 === sI || sI.register(II, RI)
        }
        register_once(II, RI, sI) {
          var WI;
          null === (WI = this.persistence) || void 0 === WI || WI.register_once(II, RI, sI)
        }
        register_for_session(II) {
          var RI, sI;
          null === (RI = this.persistence) || void 0 === RI || RI.syncCookieProperties(), this._processCookieIdentityChange(), null === (sI = this.sessionPersistence) || void 0 === sI || sI.register(II), Object.keys(II).forEach((II => this._sessionRegisteredPropKeys.add(II))), this._persistSessionRegisteredPropKeys()
        }
        unregister(II) {
          var RI;
          null === (RI = this.persistence) || void 0 === RI || RI.unregister(II)
        }
        unregister_for_session(II) {
          var RI;
          null === (RI = this.sessionPersistence) || void 0 === RI || RI.unregister(II), this._sessionRegisteredPropKeys.delete(II), this._persistSessionRegisteredPropKeys()
        }
        _register_single(II, RI) {
          this.register({
            [II]: RI
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((II => {
            var RI;
            null === (RI = this.sessionPersistence) || void 0 === RI || RI.unregister(II)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var II;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (II = this.sessionPersistence) || void 0 === II ? void 0 : II._disabled) || !vg._is_supported()) return void vg._remove(this._sessionRegisteredPropertiesStorageKey);
          const RI = [];
          this._sessionRegisteredPropKeys.forEach((II => RI.push(II))), RI.length > 0 ? vg._set(this._sessionRegisteredPropertiesStorageKey, RI) : vg._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(II, RI) {
          var sI;
          return null === (sI = this.featureFlags) || void 0 === sI ? void 0 : sI.getFeatureFlag(II, RI)
        }
        getFeatureFlagPayload(II) {
          var RI;
          return null === (RI = this.featureFlags) || void 0 === RI ? void 0 : RI.getFeatureFlagPayload(II)
        }
        getFeatureFlagResult(II, RI) {
          var sI;
          return null === (sI = this.featureFlags) || void 0 === sI ? void 0 : sI.getFeatureFlagResult(II, RI)
        }
        getAllFeatureFlags() {
          var II, RI;
          return null !== (II = null === (RI = this.featureFlags) || void 0 === RI ? void 0 : RI.getAllFeatureFlags()) && void 0 !== II ? II : []
        }
        isFeatureEnabled(II, RI) {
          var sI, WI;
          return null !== (sI = null === (WI = this.featureFlags) || void 0 === WI ? void 0 : WI.isFeatureEnabled(II, RI)) && void 0 !== sI ? sI : null == RI ? void 0 : RI.defaultValue
        }
        reloadFeatureFlags() {
          var II;
          null === (II = this.featureFlags) || void 0 === II || II.reloadFeatureFlags()
        }
        updateFlags(II, RI, sI) {
          var WI;
          null === (WI = this.featureFlags) || void 0 === WI || WI.updateFlags(II, RI, sI)
        }
        updateEarlyAccessFeatureEnrollment(II, RI, sI) {
          var WI;
          null === (WI = this.featureFlags) || void 0 === WI || WI.updateEarlyAccessFeatureEnrollment(II, RI, sI)
        }
        getEarlyAccessFeatures(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            sI = arguments.length > 2 ? arguments[2] : void 0;
          var WI;
          return null === (WI = this.featureFlags) || void 0 === WI ? void 0 : WI.getEarlyAccessFeatures(II, RI, sI)
        }
        on(II, RI) {
          return this._internalEventEmitter.on(II, RI)
        }
        onFeatureFlags(II) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(II) : (II([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(II) {
          return this.surveys ? this.surveys.onSurveysLoaded(II) : (II([], {
            isLoaded: !1,
            error: dA
          }), () => {})
        }
        onSessionId(II) {
          var RI, sI;
          return null !== (RI = null === (sI = this.sessionManager) || void 0 === sI ? void 0 : sI.onSessionId(II)) && void 0 !== RI ? RI : () => {}
        }
        getSurveys(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(II, RI) : II([], {
            isLoaded: !1,
            error: dA
          })
        }
        getActiveMatchingSurveys(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(II, RI) : II([], {
            isLoaded: !1,
            error: dA
          })
        }
        onActiveMatchingSurveysChanged(II) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(II) : (II([], {
            isLoaded: !1,
            error: dA
          }), () => {})
        }
        renderSurvey(II, RI) {
          var sI;
          null === (sI = this.surveys) || void 0 === sI || sI.renderSurvey(II, RI)
        }
        displaySurvey(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JA;
          var sI;
          null === (sI = this.surveys) || void 0 === sI || sI.displaySurvey(II, RI)
        }
        cancelPendingSurvey(II) {
          var RI;
          null === (RI = this.surveys) || void 0 === RI || RI.cancelPendingSurvey(II)
        }
        canRenderSurvey(II) {
          var RI, sI;
          return null !== (RI = null === (sI = this.surveys) || void 0 === sI ? void 0 : sI.canRenderSurvey(II)) && void 0 !== RI ? RI : {
            visible: !1,
            disabledReason: dA
          }
        }
        canRenderSurveyAsync(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var sI, WI;
          return null !== (sI = null === (WI = this.surveys) || void 0 === WI ? void 0 : WI.canRenderSurveyAsync(II, RI)) && void 0 !== sI ? sI : Promise.resolve({
            visible: !1,
            disabledReason: dA
          })
        }
        _validateIdentifyId(II) {
          return !II || Ks(II) ? (Ve.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === II ? (Ve.critical(`The string "${II}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(II.toLowerCase()) && !["undefined", "null"].includes(II.toLowerCase()) || (Ve.critical(`The string "${II}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(II, RI, sI) {
          if (!this.__loaded || !this.persistence) return Ve.uninitializedWarning("posthog.identify");
          if (ns(II) && (II = II.toString(), Ve.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(II)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const WI = this.get_distinct_id(),
            QI = this.persistence.syncCookieProperties() && this.get_distinct_id() !== WI,
            TI = this._processCookieIdentityChange(!1),
            eI = this.persistence._beginCookieSyncSuppression();
          let gI = !1;
          try {
            const WI = this.get_distinct_id();
            this.register({
              $user_id: II
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: WI
            }, ""), II !== WI && II !== this.get_property("__alias") && (this.unregister(KI), this.register({
              distinct_id: II
            }));
            const eI = (this.persistence.get_property("$user_state") || "anonymous") === tR,
              OI = II !== WI,
              lI = !OI && eI;
            if (OI && eI) {
              var MI;
              const QI = this.config.reuseAnonymousId ? {
                distinct_id: II
              } : {
                distinct_id: II,
                $anon_distinct_id: WI
              };
              this.persistence.set_property(ER, fR), this.setPersonPropertiesForFlags({
                $set: RI || {},
                $set_once: sI || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", QI, {
                $set: RI || {},
                $set_once: sI || {}
              }) && (this._cachedPersonProperties = TA(II, RI, sI)), null === (MI = this.featureFlags) || void 0 === MI || MI.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : WI)
            } else if (lI) {
              this.persistence.set_property(ER, fR);
              const WI = RI || {},
                QI = sI || {};
              this.setPersonPropertiesForFlags({
                $set: WI,
                $set_once: QI
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: WI,
                $set_once: QI
              }) && (this._cachedPersonProperties = TA(II, RI, sI))
            } else(RI || sI) && this.setPersonProperties(RI, sI);
            OI || QI || TI ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(XI)) : lI && (RI || sI) && this.reloadFeatureFlags(), gI = !0
          } finally {
            eI && this.persistence._endCookieSyncSuppression(gI)
          }
        }
        setPersonProperties(II, RI) {
          if (!II && !RI) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const sI = TA(this.get_distinct_id(), II, RI);
          this._cachedPersonProperties !== sI ? (this.setPersonPropertiesForFlags({
            $set: II || {},
            $set_once: RI || {}
          }, !0), this.capture("$set", {
            $set: II || {},
            $set_once: RI || {}
          }) && (this._cachedPersonProperties = sI)) : Ve.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(II) {
          var RI;
          const sI = (bs(II) ? II : [II]).filter((II => vs(II) && II.length > 0));
          0 !== sI.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (RI = this.featureFlags) || void 0 === RI || RI.unsetPersonPropertiesForFlags(sI, !0), this.capture("$set", {
            $unset: sI
          }), this._cachedPersonProperties = null)
        }
        group(II, RI, sI) {
          var WI;
          if (!II || !RI) return void Ve.error("posthog.group requires a group type and group key");
          null === (WI = this.persistence) || void 0 === WI || WI.syncCookieProperties(), this._processCookieIdentityChange();
          const QI = this.getGroups(),
            TI = QI[II] !== RI;
          if (TI && this.resetGroupPropertiesForFlags(II), this.register({
              $groups: bQ(bQ({}, QI), {}, {
                [II]: RI
              })
            }), (TI || sI) && this._hasPersonProcessing()) {
            const WI = {
              $group_type: II,
              $group_key: RI
            };
            sI && (WI.$group_set = sI), this.capture(aR, WI)
          }
          sI && this.setGroupPropertiesForFlags({
            [II]: sI
          }), TI && !sI && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(II) {
          let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var sI;
          null === (sI = this.featureFlags) || void 0 === sI || sI.setPersonPropertiesForFlags(II, RI)
        }
        resetPersonPropertiesForFlags() {
          let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var RI;
          null === (RI = this.featureFlags) || void 0 === RI || RI.resetPersonPropertiesForFlags(II)
        }
        setGroupPropertiesForFlags(II) {
          let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var sI;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (sI = this.featureFlags) || void 0 === sI || sI.setGroupPropertiesForFlags(II, RI))
        }
        resetGroupPropertiesForFlags(II) {
          var RI;
          null === (RI = this.featureFlags) || void 0 === RI || RI.resetGroupPropertiesForFlags(II)
        }
        reset(II) {
          const RI = Ls(II) ? II : null == II ? void 0 : II.resetDeviceID,
            sI = Ls(II) || null == II ? void 0 : II.bootstrap;
          this._reset(RI, !1, sI)
        }
        _reset(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            sI = arguments.length > 2 ? arguments[2] : void 0;
          var WI, QI, TI, eI, gI, MI;
          if (Ve.info("reset"), !this.__loaded) return Ve.uninitializedWarning("posthog.reset");
          const OI = null == sI ? void 0 : sI.sessionID;
          this.config.bootstrap = sI || (null === (WI = this._originalUserConfig) || void 0 === WI ? void 0 : WI.bootstrap) || {}, null === (QI = this.featureFlags) || void 0 === QI || null === (TI = QI.updateConfig) || void 0 === TI || TI.call(QI, this.config, this._shouldDisableFlags());
          const lI = this.get_property(pI),
            AI = this.get_property(vI),
            cI = this.get_property(UI);
          null === (eI = this.sessionRecording) || void 0 === eI || eI.flushBeforeIdentityReset();
          const zI = this.is_capturing();
          RI || this.consent.reset(), RI || !zI || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const JI = null === (gI = this.persistence) || void 0 === gI || null === (MI = gI._beginCookieSyncSuppression) || void 0 === MI ? void 0 : MI.call(gI),
            qI = this._isConsentTransition;
          this._isConsentTransition = qI || RI;
          let XI = !1;
          try {
            var wI, EI, kI, bI, xI, SI, HI, KI, rI, dI, jI, nI, ZI;
            if (null === (wI = this.persistence) || void 0 === wI || wI.clear(), null === (EI = this.sessionPersistence) || void 0 === EI || EI.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), ps(cI) || null === (dI = this.persistence) || void 0 === dI || dI.register({
                $session_recording_remote_config: cI
              }), null === (kI = this.surveys) || void 0 === kI || kI.reset(), null === (bI = this.featureFlags) || void 0 === bI || bI.reset(), null === (xI = this.conversations) || void 0 === xI || xI.reset(), null === (SI = this.logs) || void 0 === SI || SI.reset(), null === (HI = this.metrics) || void 0 === HI || HI.reset(), null === (KI = this.persistence) || void 0 === KI || KI.set_property("$user_state", "anonymous"), null === (rI = this.sessionManager) || void 0 === rI || rI.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: vR,
              $device_id: null
            }, "");
            else {
              const RI = this.config.get_device_id(Qg());
              this.register_once({
                distinct_id: RI,
                $device_id: II ? RI : lI
              }, ""), II || ps(AI) || this.register({
                [vI]: AI
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), sI && (sI.distinctID && !this._inCookielessMode() && (null === (ZI = this.persistence) || void 0 === ZI || ZI.set_property("$user_state", sI.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: sI.distinctID
              })), null === (jI = this.featureFlags) || void 0 === jI || jI.initialize(), !ds(OI) && !(null === (nI = this.sessionManager) || void 0 === nI ? void 0 : nI.setBootstrapSessionId(OI, !0)))) {
              const II = bQ({}, sI);
              delete II.sessionID, this.config.bootstrap = II
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, XI = !0
          } finally {
            var LI, CI;
            this._isConsentTransition = qI, JI && (null === (LI = this.persistence) || void 0 === LI || null === (CI = LI._endCookieSyncSuppression) || void 0 === CI || CI.call(LI, XI))
          }
          this.reloadFeatureFlags()
        }
        shutdown(II) {
          var RI = this;
          return Gs((function*() {
            if (!RI.__loaded) return void Ve.uninitializedWarning("posthog.shutdown");
            RI._isShutdown = !0, clearTimeout(RI._extensionInitTimeout), RI._extensionInitTimeout = void 0;
            const II = RI._featureFlagsReloadingUnsubscribe;
            RI._featureFlagsReloadingUnsubscribe = void 0;
            for (const sI of [() => {
                var II;
                return null === (II = RI.sessionRecording) || void 0 === II ? void 0 : II.dispose()
              }, () => {
                var II;
                return null === (II = RI.logs) || void 0 === II ? void 0 : II.flushLogs("sendBeacon")
              }, () => {
                var II;
                return null === (II = RI.metrics) || void 0 === II ? void 0 : II.flush("sendBeacon")
              }, () => {
                var II;
                return null === (II = RI.metrics) || void 0 === II ? void 0 : II.dispose()
              }, () => {
                var II;
                return null === (II = RI.logs) || void 0 === II ? void 0 : II.dispose()
              }, () => {
                var II;
                return null === (II = RI.surveys) || void 0 === II ? void 0 : II.dispose()
              }, () => {
                var II;
                return null === (II = RI.autocapture) || void 0 === II ? void 0 : II.dispose()
              }, () => null == II ? void 0 : II(), () => {
                var II;
                return null === (II = RI._requestQueue) || void 0 === II ? void 0 : II.unload()
              }, () => {
                var II;
                return null === (II = RI._retryQueue) || void 0 === II ? void 0 : II.unload()
              }, () => {
                var II;
                return null === (II = RI.featureFlags) || void 0 === II ? void 0 : II.destroy()
              }, () => {
                var II;
                return null === (II = RI.persistence) || void 0 === II ? void 0 : II.destroy()
              }, () => {
                var II;
                return null === (II = RI.sessionPersistence) || void 0 === II ? void 0 : II.destroy()
              }]) try {
              const II = sI();
              II && xs(II.then) && II.then(void 0, (II => {
                Ve.error("Error during shutdown", II)
              }))
            } catch (II) {
              Ve.error("Error during shutdown", II)
            }
          }))()
        }
        setIdentity(II, RI) {
          var sI;
          delete this.config.identity_claims, this.config.identity_distinct_id = II, this.config.identity_hash = RI, this.alias(II), null === (sI = this.conversations) || void 0 === sI || sI._onIdentityChanged()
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
          var II, RI;
          return null !== (II = null === (RI = this.sessionManager) || void 0 === RI ? void 0 : RI.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== II ? II : ""
        }
        get_session_replay_url(II) {
          if (!this.sessionManager) return "";
          const {
            sessionId: RI,
            sessionStartTimestamp: sI
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let WI = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${RI}`);
          if ((null == II ? void 0 : II.withTimestamp) && sI) {
            var QI;
            const RI = null !== (QI = II.timestampLookBack) && void 0 !== QI ? QI : 10;
            if (!sI) return WI;
            WI += `?t=${Math.max(Math.floor(((new Date).getTime()-sI)/1e3)-RI,0)}`
          }
          return WI
        }
        alias(II, RI) {
          return II === this.get_property("$people_distinct_id") ? (Ve.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (ps(RI) && (RI = this.get_distinct_id()), II !== RI ? (this._register_single(KI, II), this.capture("$create_alias", {
            alias: II,
            distinct_id: RI
          })) : (Ve.warn("alias matches current distinct_id - skipping api call."), this.identify(II), -1)) : void 0
        }
        set_config(II) {
          const RI = bQ({}, this.config);
          if (Ss(II)) {
            var sI, WI, QI, eI, gI, MI, OI, lI, AI, cI, zI, JI, qI, XI;
            fe(this.config, YA(II));
            const xI = this._is_persistence_disabled();
            if (this.persistence) {
              const II = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var wI, EI;
              if (II && this.sessionPersistence !== this.persistence && (null === (wI = this.sessionPersistence) || void 0 === wI || wI.remove(), null === (EI = this.sessionPersistence) || void 0 === EI || EI.destroy()), this.persistence.update_config(this.config, RI, xI), II) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new XO(bQ(bQ({}, this.config), {}, {
                persistence: "sessionStorage"
              }), xI, !1);
              else {
                var kI;
                null === (kI = this.sessionPersistence) || void 0 === kI || kI.update_config(bQ(bQ({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), bQ(bQ({}, RI), {}, {
                  persistence: "sessionStorage"
                }), xI)
              }
            }
            const SI = this._checkLocalStorageForDebug(this.config.debug);
            var bI;
            Ls(SI) && (this.config.debug = SI), Ls(this.config.debug) && (this.config.debug ? (TI.DEBUG = !0, Ag._is_supported() && Ag._set("ph_debug", !0), Ve.info("set_config", {
              config: II,
              oldConfig: RI,
              newConfig: bQ({}, this.config)
            })) : (TI.DEBUG = !1, Ag._is_supported() && Ag._remove("ph_debug"))), null === (sI = this.featureFlags) || void 0 === sI || null === (WI = sI.updateConfig) || void 0 === WI || WI.call(sI, this.config, this._shouldDisableFlags()), null === (QI = this.exceptionObserver) || void 0 === QI || QI.onConfigChange(), null === (eI = this.exceptions) || void 0 === eI || eI.onConfigChange(), null === (gI = this.metrics) || void 0 === gI || gI.onConfigChange(), null === (MI = this.webMCP) || void 0 === MI || MI.startIfEnabled(), null === (OI = this.sessionRecording) || void 0 === OI || OI.startIfEnabledOrStop(), null === (lI = this.tracingHeaders) || void 0 === lI || lI.startIfEnabledOrStop(), null === (AI = this.autocapture) || void 0 === AI || AI.startIfEnabled(), null === (cI = this.heatmaps) || void 0 === cI || cI.startIfEnabled(), ("capture_pageview" in II || "disable_capture_url_hashes" in II) && (null === (bI = this.historyAutocapture) || void 0 === bI || bI.startIfEnabledOrStop()), null === (zI = this.exceptionObserver) || void 0 === zI || zI.startIfEnabledOrStop(), null === (JI = this.deadClicksAutocapture) || void 0 === JI || JI.startIfEnabledOrStop(), null === (qI = this.surveys) || void 0 === qI || qI.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (XI = this.externalIntegrations) || void 0 === XI || XI.startIfEnabledOrStop(), !RI.segment && this.config.segment && this.persistence && pM(this, KA, !1)
          }
        }
        _overrideSDKInfo(II, RI) {
          TI.LIB_NAME = II, TI.LIB_VERSION = RI
        }
        startSessionRecording(II) {
          const RI = !0 === II,
            sI = {
              sampling: RI || !!(null == II ? void 0 : II.sampling),
              linked_flag: RI || !!(null == II ? void 0 : II.linked_flag),
              url_trigger: RI || !!(null == II ? void 0 : II.url_trigger),
              event_trigger: RI || !!(null == II ? void 0 : II.event_trigger)
            };
          var WI, QI, TI, eI, gI;
          Object.values(sI).some(Boolean) && (null === (WI = this.sessionManager) || void 0 === WI || WI.checkAndGetSessionAndWindowId(), sI.sampling && (null === (QI = this.sessionRecording) || void 0 === QI || QI.overrideSampling()), sI.linked_flag && (null === (TI = this.sessionRecording) || void 0 === TI || TI.overrideLinkedFlag()), sI.url_trigger && (null === (eI = this.sessionRecording) || void 0 === eI || eI.overrideTrigger("url")), sI.event_trigger && (null === (gI = this.sessionRecording) || void 0 === gI || gI.overrideTrigger("event"))), this.set_config({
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
        captureException(II, RI) {
          try {
            if (!this.exceptions) return;
            const sI = this.exceptions.buildProperties(II, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(bQ(bQ({}, sI), RI))
          } catch (II) {
            return
          }
        }
        addExceptionStep(II, RI) {
          var sI;
          null === (sI = this.exceptions) || void 0 === sI || sI.addExceptionStep(II, RI)
        }
        captureLog(II) {
          var RI;
          null === (RI = this.logs) || void 0 === RI || RI.captureLog(II)
        }
        get logger() {
          var RI, sI;
          return null !== (RI = null === (sI = this.logs) || void 0 === sI ? void 0 : sI.logger) && void 0 !== RI ? RI : II._noopLogger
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
          var RI, sI;
          return null !== (RI = null === (sI = this.toolbar) || void 0 === sI ? void 0 : sI.loadToolbar(II)) && void 0 !== RI && RI
        }
        get_property(II) {
          var RI;
          return null === (RI = this.persistence) || void 0 === RI ? void 0 : RI.props[II]
        }
        getSessionProperty(II) {
          var RI;
          return null === (RI = this.sessionPersistence) || void 0 === RI ? void 0 : RI.props[II]
        }
        toString() {
          var II;
          let RI = null !== (II = this.config.name) && void 0 !== II ? II : DA;
          return RI !== DA && (RI = "posthog." + RI), RI
        }
        _isIdentified() {
          var II, RI;
          return "identified" === (null === (II = this.persistence) || void 0 === II ? void 0 : II.get_property("$user_state")) || "identified" === (null === (RI = this.sessionPersistence) || void 0 === RI ? void 0 : RI.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var II, RI;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && Hs(this.getGroups()) && !(null === (II = this.persistence) || void 0 === II || null === (II = II.props) || void 0 === II ? void 0 : II.__alias) && !(null === (RI = this.persistence) || void 0 === RI || null === (RI = RI.props) || void 0 === RI ? void 0 : RI.$epp))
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
          return "never" === this.config.person_profiles ? (Ve.error(II + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(pR, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const II = this.consent.isOptedOut();
          return this.config.disable_persistence || II && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var II, RI;
          const sI = this._is_persistence_disabled();
          var WI, QI, TI;
          return this.is_capturing() || null === (WI = this.logs) || void 0 === WI || WI._onOptOut(), (null === (II = this.persistence) || void 0 === II ? void 0 : II._disabled) !== sI && (null === (QI = this.persistence) || void 0 === QI || QI.set_disabled(sI)), (null === (RI = this.sessionPersistence) || void 0 === RI ? void 0 : RI._disabled) !== sI && (null === (TI = this.sessionPersistence) || void 0 === TI || TI.set_disabled(sI)), this._persistSessionRegisteredPropKeys(), sI
        }
        opt_in_capturing(RI) {
          var sI;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var WI, QI, TI, eI, gI, MI;
              null === (WI = this.sessionRecording) || void 0 === WI || WI.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (QI = this.sessionManager) || void 0 === QI || QI.destroy(), null === (TI = this.pageViewManager) || void 0 === TI || TI.destroy(), this.sessionManager = new ol(this), this.pageViewManager = new dM(this), this.persistence && (this.sessionPropsManager = new Gl(this, this.sessionManager, this.persistence));
              const RI = null !== (eI = null === (gI = this.config.__extensionClasses) || void 0 === gI ? void 0 : gI.sessionRecording) && void 0 !== eI ? eI : null === (MI = II.__defaultExtensionClasses) || void 0 === MI ? void 0 : MI.sessionRecording;
              var OI, lI;
              RI && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new RI(this)), this._lastRemoteConfig && (null === (OI = this.sessionRecording) || void 0 === OI || null === (lI = OI.onRemoteConfig) || void 0 === lI || lI.call(OI, this._lastRemoteConfig)))
            }
            var AI, cI;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (sI = this.sessionRecording) || void 0 === sI || sI.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (AI = this.surveys) || void 0 === AI || AI.loadIfEnabled()), (ps(null == RI ? void 0 : RI.captureEventName) || (null == RI ? void 0 : RI.captureEventName)) && this.capture(null !== (cI = null == RI ? void 0 : RI.captureEventName) && void 0 !== cI ? cI : "$opt_in", null == RI ? void 0 : RI.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else Ve.warn(rA)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : Ve.warn(rA)
        }
        _enterCookielessMode() {
          var II, RI;
          const sI = this.sessionRecording;
          null == sI || sI.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: vR,
            $device_id: null
          }), this._removeExtension(sI), this.sessionRecording = void 0, null === (II = this.sessionManager) || void 0 === II || II.destroy(), null === (RI = this.pageViewManager) || void 0 === RI || RI.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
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
          return yR ? Pl(yR, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          hR && ("visible" === hR.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(GR, {
            title: hR.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (hR.removeEventListener(xI, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), oe(hR, xI, this._visibilityStateListener)))
        }
        debug(II) {
          !1 === II ? (null == oR || oR.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == oR || oR.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const II = this._originalUserConfig || {};
          return "advanced_disable_flags" in II ? !!II.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (Ve.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(II, RI, sI, WI, QI) {
            const TI = RI in II && !ds(II[RI]),
              eI = sI in II && !ds(II[sI]);
            return TI ? II[RI] : !!eI && (QI && QI.warn(`Config field '${sI}' is deprecated. Please use '${RI}' instead. The old field will be removed in a future major version.`), II[sI])
          }(II, "advanced_disable_flags", "advanced_disable_decide", 0, Ve)
        }
        _runBeforeSend(II) {
          var RI;
          if (ds(this.config.before_send)) return II;
          const sI = Object.keys(null !== (RI = II.properties) && void 0 !== RI ? RI : {}).filter(Fs),
            WI = bs(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let QI = II;
          for (const TI of WI) try {
            if (QI = TI(QI), ds(QI)) {
              const RI = `Event '${II.event}' was rejected in beforeSend function`;
              return Cs(II.event) ? Ve.warn(`${RI}. This can cause unexpected behavior.`) : Ve.info(RI), null
            }
            QI.properties && !Hs(QI.properties) || Ve.warn(`Event '${II.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (RI) {
            return Ve.error(`Error in beforeSend function for event '${II.event}':`, RI), null
          }
          for (const TI of sI)
            if (QI.properties && ds(QI.properties[TI])) return Ve.warn(`Event '${II.event}' had its '${TI}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return QI
        }
        getPageViewId() {
          var II;
          return null === (II = this.pageViewManager._currentPageview) || void 0 === II ? void 0 : II.pageViewId
        }
        captureTraceFeedback(II, RI) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(II),
            $ai_feedback_text: RI
          })
        }
        captureTraceMetric(II, RI, sI) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(II),
            $ai_metric_name: RI,
            $ai_metric_value: String(sI)
          })
        }
        _checkLocalStorageForDebug(II) {
          const RI = Ls(II) && !II,
            sI = Ag._is_supported() && "true" === Ag._get("ph_debug");
          return !RI && (!!sI || II)
        }
      };
    GA.__defaultExtensionClasses = {}, GA._noopLogger = (() => {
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
      function(II, RI) {
        for (let sI = 0; RI.length > sI; sI++) II.prototype[RI[sI]] = Ue(II.prototype[RI[sI]])
      }(GA, ["identify"]);
    var uA = class {
      constructor(II) {
        this.disabled = !1 === II;
        const RI = Ss(II) ? II : {};
        this.thresholdPx = RI.threshold_px || 30, this.timeoutMs = RI.timeout_ms || 1e3, this.clickCount = RI.click_count || 3, this.clicks = []
      }
      isRageClick(II, RI, sI) {
        if (this.disabled) return !1;
        const WI = this.clicks[this.clicks.length - 1];
        if (WI && Math.abs(II - WI.x) + Math.abs(RI - WI.y) < this.thresholdPx && this.timeoutMs > sI - WI.timestamp) {
          if (this.clicks.push({
              x: II,
              y: RI,
              timestamp: sI
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: II,
          y: RI,
          timestamp: sI
        }];
        return !1
      }
    };
    const NA = "$copy_autocapture",
      aA = De("[AutoCapture]");

    function oA(II, RI) {
      return RI.length > II ? RI.slice(0, II) + "..." : RI
    }

    function PA(II) {
      if (II.previousElementSibling) return II.previousElementSibling;
      let RI = II;
      do {
        RI = RI.previousSibling
      } while (RI && !jg(RI));
      return RI
    }
    var yA = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(II) {
          var RI;
          if (!TM(II)) return !0;
          const sI = null !== (RI = this._refreshConfig().css_selector_ignorelist) && void 0 !== RI ? RI : Ug,
            WI = new Set;
          let QI = II;
          for (; QI;) {
            if (WI.size >= 1e3 || WI.has(QI)) return !0;
            WI.add(QI);
            const II = QI,
              RI = ig(II);
            if (cs(RI, "ph-no-capture") || cs(RI, "ph-sensitive") || eM(II) || sI.some((RI => tg(II, RI)))) return !0;
            const TI = QI.parentNode;
            QI = Lg(TI) ? TI.host : TI && jg(TI) ? TI : null
          }
          return !1
        }
        _trackPointer(II) {
          if (!this.isEnabled || "pointercancel" === II.type) return void this._clearPointer();
          if ("pointerdown" === II.type) {
            this._clearPointer();
            const sI = Dg(II);
            var RI;
            return void(II.isPrimary && 0 === II.button && !II.ctrlKey && sI && jg(sI) && (this._pointerDown = {
              target: sI,
              excluded: this._isExcludedPointerTarget(sI),
              id: II.pointerId,
              x: II.clientX,
              y: II.clientY,
              released: !1,
              distinctId: null === (RI = this._client) || void 0 === RI ? void 0 : RI.distinctId
            }))
          }
          const sI = this._pointerDown;
          sI && (II.pointerId !== sI.id || Math.abs(II.clientX - sI.x) > 5 || Math.abs(II.clientY - sI.y) > 5 ? this._clearPointer() : "pointerup" === II.type && (sI.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(II) {
          var RI;
          const sI = this._pointerDown;
          this._clearPointer();
          const WI = Dg(II);
          if ((null == sI ? void 0 : sI.released) && sI.target.isConnected && sI.distinctId === (null === (RI = this._client) || void 0 === RI ? void 0 : RI.distinctId) && II.pointerId === sI.id && (II.detail > 0 || "touch" === II.pointerType || "pen" === II.pointerType) && 0 === II.button && 5 >= Math.abs(II.clientX - sI.x) && 5 >= Math.abs(II.clientY - sI.y) && WI && (ng(WI, "html") || ng(WI, "body"))) {
            var QI;
            if (sI.excluded) return null;
            const II = null !== (QI = this._refreshConfig().css_selector_ignorelist) && void 0 !== QI ? QI : Ug;
            return [WI, null == hR ? void 0 : hR.documentElement, null == hR ? void 0 : hR.body].some((RI => {
              if (!RI) return !1;
              const sI = ig(RI);
              return cs(sI, "ph-no-capture") || cs(sI, "ph-sensitive") || !TM(RI) || eM(RI) || II.some((II => tg(RI, II)))
            })) ? null : sI.target
          }
        }
        constructor(II) {
          this._configSource = II, this.name = EA, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new uA(this._config.rageclick), this._elementSelectors = null
        }
        setup(II) {
          this._compileUrlPatterns(), this._client = II;
          const RI = II.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? RI.dispose() : (this._remoteConfigSubscription = RI, this.startIfEnabled())
        }
        dispose() {
          var II;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (II = this._remoteConfigSubscription) || void 0 === II || II.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var II, RI;
          return this._refreshConfig(), this._config.url_allowlist = null === (II = this._config.url_allowlist) || void 0 === II ? void 0 : II.map((II => new RegExp(II))), this._config.url_ignorelist = null === (RI = this._config.url_ignorelist) || void 0 === RI ? void 0 : RI.map((II => new RegExp(II))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void aA.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!oR || !hR) return;
          const II = this._domEventHandler = II => {
            II = II || (null == oR ? void 0 : oR.event);
            try {
              if ("blur" === II.type) return void this._clearPointer();
              if (0 === II.type.indexOf("pointer")) return void this._trackPointer(II);
              const RI = "click" === II.type ? this._recoverClickTarget(II) : void 0;
              if (rs(RI)) return;
              this._captureEvent(II, "$autocapture", RI)
            } catch (II) {
              aA.error("Failed to capture event", II)
            }
          };
          if (oe(oR, "blur", II), oe(hR, "submit", II, {
              capture: !0
            }), oe(hR, "change", II, {
              capture: !0
            }), oe(hR, "click", II, {
              capture: !0
            }), te(["pointerdown", "pointermove", "pointerup", "pointercancel"], (RI => {
              oe(hR, RI, II, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const II = this._copiedTextHandler = II => {
              II = II || (null == oR ? void 0 : oR.event);
              try {
                this._captureEvent(II, NA)
              } catch (II) {
                aA.error("Failed to capture clipboard event", II)
              }
            };
            oe(hR, "copy", II, {
              capture: !0
            }), oe(hR, "cut", II, {
              capture: !0
            }), oe(hR, "paste", II, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == oR || oR.removeEventListener("blur", this._domEventHandler), te(["pointerdown", "pointermove", "pointerup", "pointercancel"], (II => {
            null == hR || hR.removeEventListener(II, this._domEventHandler, !0)
          })), null == hR || hR.removeEventListener("submit", this._domEventHandler, !0), null == hR || hR.removeEventListener("change", this._domEventHandler, !0), null == hR || hR.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == hR || hR.removeEventListener("copy", this._copiedTextHandler, !0), null == hR || hR.removeEventListener("cut", this._copiedTextHandler, !0), null == hR || hR.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(II) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !II.ok) return void this.startIfEnabled();
          const RI = II.config;
          RI.elementsChainAsString && (this._elementsChainAsString = RI.elementsChainAsString);
          const sI = RI.autocapture_opt_out;
          var WI;
          Ls(sI) && (null === (WI = this._client) || void 0 === WI || WI.kv.set("$autocapture_disabled_server_side", sI), this._isDisabledServerSide = sI), this.startIfEnabled()
        }
        setElementSelectors(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          II.size ? this._elementSelectorsByOwner.set(RI, new Set(II)) : this._elementSelectorsByOwner.delete(RI);
          const sI = new Set;
          this._elementSelectorsByOwner.forEach((II => {
            II.forEach((II => sI.add(II)))
          })), this._elementSelectors = sI
        }
        getElementSelectors(II, RI) {
          var sI;
          const WI = [];
          return null === (sI = this._elementSelectors) || void 0 === sI || sI.forEach((sI => {
            const QI = null == hR ? void 0 : hR.querySelectorAll(sI);
            null == QI || QI.forEach((QI => {
              II !== QI && RI !== QI || cs(WI, sI) || WI.push(sI)
            }))
          })), WI
        }
        get isEnabled() {
          var II, RI;
          if (this._disposed) return !1;
          const sI = null === (II = this._client) || void 0 === II ? void 0 : II.kv.get(CI),
            WI = this._isDisabledServerSide,
            QI = this._refreshConfig();
          if (!QI.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const TI = QI.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (rs(WI) && !Ls(sI) && !TI) return !1;
          const eI = null !== (RI = this._isDisabledServerSide) && void 0 !== RI ? RI : !!sI;
          return !!QI.enabled && !eI
        }
        _captureEvent(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            sI = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let WI = sI || Dg(II);
          Zg(WI) && (WI = WI.parentNode || null);
          const QI = this._compileUrlPatterns();
          var TI;
          "$autocapture" === RI && "click" === II.type && II instanceof MouseEvent && QI.rageclick && (null === (TI = this.rageclicks) || void 0 === TI ? void 0 : TI.isRageClick(II.clientX, II.clientY, II.timeStamp || (new Date).getTime())) && sM(WI, QI.rageclick) && this._captureEvent(II, "$rageclick", sI);
          const eI = RI === NA,
            gI = eI ? bQ(bQ({}, QI), {}, {
              dom_event_allowlist: void 0
            }) : QI;
          if (WI && function(II, RI, sI, WI, QI, TI) {
              var eI;
              if (!oR || WM(II)) return !1;
              if ((null == sI ? void 0 : sI.url_allowlist) && !Fg(sI.url_allowlist, TI)) return !1;
              if ((null == sI ? void 0 : sI.url_ignorelist) && Fg(sI.url_ignorelist, TI)) return !1;
              if (null == sI ? void 0 : sI.dom_event_allowlist) {
                const II = sI.dom_event_allowlist;
                if (II && !II.some((II => RI.type === II))) return !1
              }
              const {
                parentIsUsefulElement: gI,
                targetElementList: MI
              } = QM(II, WI);
              if (! function(II, RI) {
                  const sI = null == RI ? void 0 : RI.element_allowlist;
                  if (ps(sI)) return !0;
                  for (const WI of II)
                    if (sI.some((II => WI.tagName.toLowerCase() === II))) return !0;
                  return !1
                }(MI, sI)) return !1;
              if (!fg(MI, null == sI ? void 0 : sI.css_selector_allowlist)) return !1;
              if (fg(MI, null !== (eI = null == sI ? void 0 : sI.css_selector_ignorelist) && void 0 !== eI ? eI : Ug)) return !1;
              try {
                const sI = oR.getComputedStyle(II);
                if (sI && "pointer" === sI.getPropertyValue("cursor") && "click" === RI.type) return !0
              } catch (II) {}
              const OI = II.tagName.toLowerCase();
              switch (OI) {
                case "html":
                  return !1;
                case "form":
                  return (QI || ["submit"]).indexOf(RI.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (QI || ["change", "click"]).indexOf(RI.type) >= 0;
                default:
                  return gI ? (QI || ["click"]).indexOf(RI.type) >= 0 : (QI || ["click"]).indexOf(RI.type) >= 0 && (Bg.indexOf(OI) > -1 || "true" === II.getAttribute("contenteditable"))
              }
            }(WI, II, gI, eI, eI ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: QI.getCurrentUrl
              }
            })) {
            var MI;
            const {
              props: sI,
              explicitNoCapture: TI,
              target: eI
            } = function(II, RI) {
              let {
                e: sI,
                maskAllElementAttributes: WI,
                maskAllText: QI,
                elementAttributeIgnoreList: TI,
                elementsChainAsString: eI,
                disableCaptureUrlHashes: gI
              } = RI;
              var MI, OI;
              if (!jg(II)) return {
                props: {}
              };
              const lI = [II],
                AI = new Set([II]);
              let cI = II;
              for (; cI.parentNode && !ng(cI, "body") && 1e3 > lI.length;)
                if (Lg(cI.parentNode)) {
                  const II = cI.parentNode.host;
                  if (AI.has(II)) break;
                  AI.add(II), lI.push(II), cI = II
                } else {
                  if (!jg(cI.parentNode)) break;
                  if (AI.has(cI.parentNode)) break;
                  AI.add(cI.parentNode), lI.push(cI.parentNode), cI = cI.parentNode
                } const zI = "click" === sI.type && "http://www.w3.org/2000/svg" === II.namespaceURI ? lI.findIndex((II => ng(II, "button") || ng(II, "a"))) : -1;
              zI > 0 && (QI = QI || lI.slice(0, zI + 1).some((II => !TM(II) || eM(II))));
              const JI = [],
                qI = {};
              let XI, wI = !1,
                EI = !1;
              if (te(lI, (II => {
                  const RI = TM(II);
                  if (ng(II, "a") && !WI && !(null == TI ? void 0 : TI.includes("href"))) {
                    const sI = II.getAttribute("href");
                    wI = !!(RI && sI && JM(sI)) && (gI ? cQ(sI) : sI)
                  }
                  cs(ig(II), "ph-no-capture") && (EI = !0), JI.push(function(II, RI, sI, WI) {
                    let QI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const TI = II.tagName.toLowerCase(),
                      eI = {
                        tag_name: TI
                      };
                    Bg.indexOf(TI) > -1 && !sI && (eI.$el_text = "a" === TI.toLowerCase() || "button" === TI.toLowerCase() ? oA(1024, qM(II)) : oA(1024, Vg(II)));
                    const gI = ig(II);
                    RI || (null == WI ? void 0 : WI.includes("class")) || 0 >= gI.length || (eI.classes = gI.filter((function(II) {
                      return "" !== II
                    }))), te(II.attributes, (function(sI) {
                      var TI;
                      if ((!eM(II) || -1 !== ["name", "id", "class", "aria-label"].indexOf(sI.name)) && !(null == WI ? void 0 : WI.includes(sI.name)) && !RI && JM(sI.value) && (!vs(TI = sI.name) || "_ngcontent" !== TI.substring(0, 10) && "_nghost" !== TI.substring(0, 7))) {
                        let II = sI.value;
                        "class" === sI.name && (II = Cg(II).join(" ")), eI["attr__" + sI.name] = oA(1024, "href" === sI.name && QI ? cQ(II) : II)
                      }
                    }));
                    let MI = 1,
                      OI = 1,
                      lI = II;
                    for (; lI = PA(lI);) MI++, lI.tagName === II.tagName && OI++;
                    return eI.nth_child = MI, eI.nth_of_type = OI, eI
                  }(II, WI, QI, TI, gI)), te(function(II) {
                    if (!TM(II)) return {};
                    const RI = {};
                    return te(II.attributes, (function(II) {
                      if (II.name && 0 === II.name.indexOf("data-ph-capture-attribute")) {
                        const sI = II.name.replace("data-ph-capture-attribute-", ""),
                          WI = II.value;
                        sI && WI && JM(WI) && (RI[sI] = WI)
                      }
                    })), RI
                  }(II), ((II, RI) => {
                    ({}).hasOwnProperty.call(qI, RI) || (qI[RI] = II)
                  }))
                })), EI) return {
                props: {},
                explicitNoCapture: EI
              };
              if (zI > 0 && (II = lI[zI], JI.splice(0, zI)), QI || (JI[0].$el_text = ng(II, "a") || ng(II, "button") ? qM(II) : Vg(II)), wI) {
                var kI, bI;
                JI[0].attr__href = wI;
                const II = null === (kI = DM(wI)) || void 0 === kI ? void 0 : kI.host,
                  RI = null == oR || null === (bI = oR.location) || void 0 === bI ? void 0 : bI.host;
                II && RI && II !== RI && (XI = wI)
              }
              return {
                props: fe((SI = sI.type, {
                  $event_type: SI,
                  $ce_version: 1
                }), eI ? {} : {
                  $elements: JI
                }, {
                  $elements_chain: (xI = JI, bs(xI) ? function(II) {
                    return II.map((II => {
                      var RI, sI;
                      let WI = "";
                      if (II.tag_name && (WI += II.tag_name), II.attr_class) {
                        II.attr_class.sort();
                        for (const RI of II.attr_class) WI += `.${RI.replace(/"/g,"")}`
                      }
                      const QI = bQ(bQ(bQ(bQ({}, II.text ? {
                          text: II.text
                        } : {}), {}, {
                          "nth-child": null !== (RI = II.nth_child) && void 0 !== RI ? RI : 0,
                          "nth-of-type": null !== (sI = II.nth_of_type) && void 0 !== sI ? sI : 0
                        }, II.href ? {
                          href: II.href
                        } : {}), II.attr_id ? {
                          attr_id: II.attr_id
                        } : {}), II.attributes),
                        TI = {};
                      return Ye(QI).sort(((II, RI) => {
                        let [sI] = II, [WI] = RI;
                        return function(II, RI) {
                          return RI > II ? -1 : II > RI ? 1 : 0
                        }(sI, WI)
                      })).forEach((II => {
                        let [RI, sI] = II;
                        return TI[wM(RI.toString())] = wM(sI.toString())
                      })), WI += ":", WI += Ye(TI).map((II => {
                        let [RI, sI] = II;
                        return `${RI}="${sI}"`
                      })).join(""), WI
                    })).join(";")
                  }(function(II) {
                    return II.map((II => {
                      var RI, sI;
                      const WI = {
                        text: null === (RI = II.$el_text) || void 0 === RI ? void 0 : RI.slice(0, 400),
                        tag_name: II.tag_name,
                        href: null === (sI = II.attr__href) || void 0 === sI ? void 0 : sI.slice(0, 2048),
                        attr_class: EM(II),
                        attr_id: II.attr__id,
                        nth_child: II.nth_child,
                        nth_of_type: II.nth_of_type,
                        attributes: {}
                      };
                      return Ye(II).filter((II => {
                        let [RI] = II;
                        return 0 === RI.indexOf("attr__")
                      })).forEach((II => {
                        let [RI, sI] = II;
                        return WI.attributes[RI] = sI
                      })), WI
                    }))
                  }(xI)) : "")
                }, (null === (MI = JI[0]) || void 0 === MI ? void 0 : MI.$el_text) ? {
                  $el_text: null === (OI = JI[0]) || void 0 === OI ? void 0 : OI.$el_text
                } : {}, XI && "click" === sI.type ? {
                  $external_click_url: XI
                } : {}, qI),
                target: II
              };
              var xI, SI
            }(WI, {
              e: II,
              maskAllElementAttributes: QI.maskAllElementAttributes,
              maskAllText: QI.maskAllText,
              elementAttributeIgnoreList: QI.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: QI.disableCaptureUrlHashes
            });
            if (TI) return !1;
            const gI = this.getElementSelectors(WI, eI);
            if (gI && gI.length > 0 && (sI.$element_selectors = gI), RI === NA) {
              const RI = II.type || "clipboard";
              if ("paste" !== RI) {
                var OI, lI;
                const II = null == oR || null === (OI = oR.getSelection()) || void 0 === OI ? void 0 : OI.toString(),
                  RI = mg(II);
                if (!RI) return !1;
                sI.$selected_content = RI, sI.$clipboard_text_length = null !== (lI = null == II ? void 0 : II.length) && void 0 !== lI ? lI : 0
              }
              sI.$copy_type = RI
            }
            return null === (MI = this._client) || void 0 === MI || MI.capture(RI, sI), !0
          }
        }
        isBrowserSupported() {
          return xs(null == hR ? void 0 : hR.querySelectorAll)
        }
      },
      hA = class {
        constructor(II) {
          this._instance = II
        }
        refresh(II) {
          const RI = this._instance.config,
            sI = Ss(RI.autocapture) ? RI.autocapture : void 0;
          II.enabled = !!RI.autocapture, II.rageclick = RI.rageclick, II.maskAllElementAttributes = RI.mask_all_element_attributes, II.maskAllText = RI.mask_all_text, II.disableCaptureUrlHashes = RI.disable_capture_url_hashes, II.getCurrentUrl = RI.get_current_url, II.remoteRequestsDisabled = this._instance._shouldDisableFlags(), II.url_allowlist = null == sI ? void 0 : sI.url_allowlist, II.url_ignorelist = null == sI ? void 0 : sI.url_ignorelist, II.dom_event_allowlist = null == sI ? void 0 : sI.dom_event_allowlist, II.element_allowlist = null == sI ? void 0 : sI.element_allowlist, II.css_selector_allowlist = null == sI ? void 0 : sI.css_selector_allowlist, II.css_selector_ignorelist = null == sI ? void 0 : sI.css_selector_ignorelist, II.element_attribute_ignorelist = null == sI ? void 0 : sI.element_attribute_ignorelist, II.capture_copied_text = null == sI ? void 0 : sI.capture_copied_text
        }
      };
    const Ic = De("[ExceptionAutocapture]"),
      Rc = () => {},
      sc = II => {
        var RI;
        if (xs(II)) return null !== (RI = II.__posthog_layer__) && void 0 !== RI ? RI : II.__rrweb_layer__
      };

    function Wc(II, RI, sI) {
      try {
        if (!(RI in II)) return Rc;
        const WI = {
            next: II[RI]
          },
          QI = sI((function() {
            for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
            return WI.next.apply(this, RI)
          }));
        return xs(QI) && (QI.prototype = QI.prototype || {}, Object.defineProperties(QI, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: WI
          }
        })), II[RI] = QI, () => {
          if (II[RI] === QI) return void(II[RI] = WI.next);
          let sI = II[RI],
            TI = sc(sI);
          for (; TI;) {
            if (TI.next === QI) return void(TI.next = WI.next);
            sI = TI.next, TI = sc(sI)
          }
        }
      } catch (II) {
        return Rc
      }
    }
    const Qc = De("[TracingHeaders]"),
      Tc = De("[Web Vitals]"),
      ec = 9e5,
      gc = ["CLS", "FCP", "INP", "LCP"],
      Mc = ["INP", "LCP"],
      Oc = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      lc = "disabled",
      Ac = "lazy_loading",
      cc = De("[SessionRecording]"),
      zc = [jR, nR, ZR, LR, CR, FR, iR, mR, VR],
      Jc = De("[Heatmaps]");

    function qc(II) {
      return Ss(II) && "clientX" in II && "clientY" in II && ns(II.clientX) && ns(II.clientY)
    }
    const Xc = De("[Product Tours]"),
      wc = II => {
        var RI;
        return !II.config.disable_product_tours && !!(null === (RI = II.persistence) || void 0 === RI ? void 0 : RI.get_property(tI))
      },
      Ec = ["$set_once", "$set"],
      kc = De("[SiteApps]"),
      bc = "Error while initializing PostHog app with config id ",
      xc = (II, RI) => (null == II ? void 0 : II.then) ? II.then(RI) : RI(II),
      Sc = "SDK is not enabled or survey functionality is not yet loaded",
      Hc = "Disabled. Not loading surveys.";
    var pc = class {
      constructor(II, RI) {
        this._configSource = II, this._initialClientState = RI, this.name = xA, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = II => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!II.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), AA.warn("Remote config unavailable. Not loading surveys.");
          const RI = II.config.surveys;
          if (ds(RI)) return AA.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = Ls(RI) ? RI : RI.length > 0, AA.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = II => {
          this._activeMatchingSurveyCallbacks.slice().forEach((RI => this._notifyActiveMatchingSurveyCallback(RI, II)))
        }
      }
      setup(II) {
        if (!this._disposed) return this._initializingClient = II, xc(II.kv.initialize(), (() => {
          if (this._initializingClient !== II || this._disposed) return;
          this._initializingClient = void 0, this._client = II;
          const RI = II.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? RI.dispose() : (this._remoteConfigSubscription = RI, this.loadIfEnabled())
        }))
      }
      dispose() {
        var II, RI, sI, WI, QI;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (II = this._remoteConfigSubscription) || void 0 === II || II.dispose(), this._remoteConfigSubscription = void 0, null === (RI = this._surveyEventReceiver) || void 0 === RI || RI.dispose(), this._surveyEventReceiver = null, null === (sI = this._surveyManager) || void 0 === sI || null === (WI = sI.dispose) || void 0 === WI || WI.call(sI), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((II => {
          II.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (QI = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === QI || QI.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((II => clearTimeout(II))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var II, RI;
        null === (II = this._surveyManager) || void 0 === II || null === (RI = II.clearInMemoryInProgressSurveyState) || void 0 === RI || RI.call(II);
        try {
          var sI;
          null === (sI = this._surveyEventReceiver) || void 0 === sI || sI.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const II = [];
          for (let RI = 0; RI < localStorage.length; RI++) {
            const sI = localStorage.key(RI);
            ((null == sI ? void 0 : sI.startsWith("seenSurvey_")) || (null == sI ? void 0 : sI.startsWith("inProgressSurvey_"))) && II.push(sI)
          }
          II.forEach((II => localStorage.removeItem(II)))
        } catch (II) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const II = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void AA.info("Already initializing surveys, skipping...");
        if (II.disableSurveys) return void AA.info(Hc);
        if (II.cookielessMode && this._configSource.isOptedOut()) return void AA.info("Not loading surveys in cookieless mode without consent.");
        const RI = this._configSource.getExtensions();
        if (!RI) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (ps(this._isSurveysEnabled) && !II.advancedEnableSurveys) return;
        const sI = this._isSurveysEnabled || II.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const II = RI.generateSurveys;
          if (II) return this._completeSurveyInitialization(II, sI), void(this._isInitializingSurveys = !1);
          const WI = RI.loadExternalDependency;
          if (!WI) return this._handleSurveyLoadError(BR), void(this._isInitializingSurveys = !1);
          WI((II => {
            try {
              if (this._disposed) return;
              const RI = this._configSource.getExtensions();
              II || !(null == RI ? void 0 : RI.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", II) : this._completeSurveyInitialization(RI.generateSurveys, sI)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (II) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", II), II
        }
      }
      _completeSurveyInitialization(II, RI) {
        var sI, WI;
        if (this._disposed) return;
        this._surveyManager = II(RI), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const QI = null === (sI = null !== (WI = this._client) && void 0 !== WI ? WI : this._initialClientState) || void 0 === sI ? void 0 : sI.kv.get(eR);
        QI && this._registerEventOrActionBasedSurveys(QI), AA.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(II, RI) {
        this._surveyInitializationFailed = !0, AA.error(II, RI), this._notifyActiveMatchingSurveyCallbacks({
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
          this._surveyCallbacks = this._surveyCallbacks.filter((RI => RI !== II))
        }
      }
      getSurveys(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var sI;
        const WI = null !== (sI = this._client) && void 0 !== sI ? sI : this._initialClientState;
        if (!WI || this._disposed) return;
        if (this._config.disableSurveys) return AA.info(Hc), II([]);
        const QI = WI.kv.get(eR);
        if (QI && !RI) return II(QI, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((RI => {
          let {
            surveys: sI,
            context: WI
          } = RI;
          this._disposed || II(sI, WI)
        })).catch((II => AA.error("Error in survey callback", II)));
        const TI = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: WI.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((II => {
          try {
            return this._handleSurveyResponse(WI, II)
          } catch (II) {
            return AA.error("Error processing surveys response", II), this._handleSurveyResponse(WI, {
              statusCode: 0,
              error: II
            })
          }
        }), (II => this._handleSurveyResponse(WI, {
          statusCode: 0,
          error: II
        })));
        this._getSurveysInFlightPromise = TI;
        const eI = () => {
          this._getSurveysInFlightPromise === TI && (this._getSurveysInFlightPromise = null)
        };
        TI.then((RI => {
          eI(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(RI.context), II(RI.surveys, RI.context))
        }), eI).catch((II => AA.error("Error in survey callback", II)))
      }
      _sendSurveysRequest(II, RI) {
        const sI = this._client;
        return sI ? sI.sendRequest(II, RI) : new Promise((II => II({
          statusCode: 0,
          error: new Error(Sc)
        })))
      }
      _handleSurveyResponse(II, RI) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: Sc
          }
        };
        const sI = RI.statusCode;
        if (200 !== sI || !RI.json) {
          const II = `Surveys API could not be loaded, status: ${sI}`;
          return 0 !== sI ? AA.error(II) : RI.error || AA.warn(II), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: II
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const WI = RI.json.surveys || [];
        return II.kv.set({
          [eR]: WI,
          [gR]: Date.now()
        }), this._registerEventOrActionBasedSurveys(WI), {
          surveys: WI,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(II) {
        var RI;
        const sI = II.filter((II => function(II) {
          return !(!II.start_date || II.end_date)
        }(II) && (IA(II) || function(II) {
          var RI;
          return !!(null === (RI = II.conditions) || void 0 === RI || null === (RI = RI.actions) || void 0 === RI || null === (RI = RI.values) || void 0 === RI ? void 0 : RI.length)
        }(II))));
        null === (RI = this._surveyEventReceiver) || void 0 === RI || RI.replace(sI)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var II, RI;
        const sI = null === (II = null !== (RI = this._client) && void 0 !== RI ? RI : this._initialClientState) || void 0 === II ? void 0 : II.kv.get(gR);
        return ns(sI) && Date.now() - sI > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return ns(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(II, RI) {
        var sI;
        const WI = {
          id: II,
          current_iteration: null !== (sI = null == RI ? void 0 : RI.iteration) && void 0 !== sI ? sI : null
        };
        cA(WI);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (II) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(II) {
        for (const RI of this._surveyCallbacks) try {
          if (!II.isLoaded) return RI([], II);
          this.getSurveys(RI)
        } catch (II) {
          AA.error("Error in survey callback", II)
        }
      }
      getActiveMatchingSurveys(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!ds(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(II, RI);
        AA.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(II) {
        var RI, sI;
        if (this._disposed) return () => {};
        const WI = {
          callback: II,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(WI), this._startActiveMatchingSurveyConditions();
        const QI = null === (RI = null !== (sI = this._client) && void 0 !== sI ? sI : this._initialClientState) || void 0 === RI ? void 0 : RI.kv.get(eR);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !QI && !ds(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(WI, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(WI), () => {
          var II;
          WI.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((II => II !== WI)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (II = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === II || II.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var II, RI, sI;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (II = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== II || (this._activeMatchingSurveyConditionsUnsubscribe = null === (RI = (sI = this._configSource).onMatchingConditionsChanged) || void 0 === RI ? void 0 : RI.call(sI, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(II, RI) {
        if (this._disposed || !II.active) return;
        const sI = ++II.revision,
          WI = WI => {
            if (!this._disposed && II.active && sI === II.revision) try {
              const sI = null != RI ? RI : {
                  isLoaded: !0
                },
                QI = JSON.stringify([WI, sI]);
              if (QI === II.lastResult) return;
              II.lastResult = QI, II.callback(WI, sI)
            } catch (II) {
              AA.error("Error in active matching surveys callback", II)
            }
          };
        try {
          RI && !RI.isLoaded ? WI([]) : this.getActiveMatchingSurveys(WI)
        } catch (II) {
          AA.error("Error in active matching surveys callback", II)
        }
      }
      _getSurveyById(II) {
        let RI = null;
        return this.getSurveys((sI => {
          var WI;
          RI = null !== (WI = sI.find((RI => RI.id === II))) && void 0 !== WI ? WI : null
        })), RI
      }
      _checkSurveyEligibility(II) {
        if (ds(this._surveyManager)) return {
          eligible: !1,
          reason: Sc
        };
        const RI = "string" == typeof II ? this._getSurveyById(II) : II;
        return RI ? this._surveyManager.checkSurveyEligibility(RI) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(II) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (ds(this._surveyManager)) return {
          eligible: !1,
          reason: Sc
        };
        const RI = "string" == typeof II ? this._getSurveyById(II) : II;
        return RI ? this._surveyManager.checkSurveyRenderability(RI) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(II) {
        if (ds(this._surveyManager)) return AA.warn("init was not called"), {
          visible: !1,
          disabledReason: Sc
        };
        const RI = this._checkSurveyRenderability(II);
        return {
          visible: RI.eligible,
          disabledReason: RI.reason
        }
      }
      canRenderSurveyAsync(II, RI) {
        return ds(this._surveyManager) ? (AA.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: Sc
        })) : new Promise((sI => {
          this.getSurveys((RI => {
            var WI;
            const QI = null !== (WI = RI.find((RI => RI.id === II))) && void 0 !== WI ? WI : null;
            if (QI) {
              const II = this._checkSurveyRenderability(QI);
              sI({
                visible: II.eligible,
                disabledReason: II.reason
              })
            } else sI({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), RI)
        }))
      }
      renderSurvey(II, RI, sI) {
        var WI;
        if (!this._configSource.isCapturing()) return;
        if (ds(this._surveyManager)) return void AA.warn("init was not called");
        const QI = "string" == typeof II ? this._getSurveyById(II) : II;
        if (!(null == QI ? void 0 : QI.id)) return void AA.warn("Survey not found");
        if (!zA.includes(QI.type)) return void AA.warn(`Surveys of type ${QI.type} cannot be rendered in the app`);
        const TI = null == hR ? void 0 : hR.querySelector(RI);
        if (TI) {
          if (null === (WI = QI.appearance) || void 0 === WI ? void 0 : WI.surveyPopupDelaySeconds) {
            AA.info(`Rendering survey ${QI.id} with delay of ${QI.appearance.surveyPopupDelaySeconds} seconds`);
            const II = setTimeout((() => {
              var RI, WI;
              this._renderTimeouts.delete(II), !this._disposed && this._configSource.isCapturing() && (AA.info(`Rendering survey ${QI.id} with delay of ${null===(RI=QI.appearance)||void 0===RI?void 0:RI.surveyPopupDelaySeconds} seconds`), null === (WI = this._surveyManager) || void 0 === WI || WI.renderSurvey(QI, TI, sI), AA.info(`Survey ${QI.id} rendered`))
            }), 1e3 * QI.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(II)
          }
          this._surveyManager.renderSurvey(QI, TI, sI)
        } else AA.warn("Survey element not found")
      }
      displaySurvey(II, RI) {
        var sI;
        if (!this._configSource.isCapturing()) return;
        if (ds(this._surveyManager)) return void AA.warn("init was not called");
        const WI = this._getSurveyById(II);
        if (!WI) return void AA.warn("Survey not found");
        let QI = WI;
        if ((null === (sI = WI.appearance) || void 0 === sI ? void 0 : sI.surveyPopupDelaySeconds) && RI.ignoreDelay && (QI = bQ(bQ({}, WI), {}, {
            appearance: bQ(bQ({}, WI.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), RI.displayType !== jO && RI.initialResponses && AA.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === RI.ignoreConditions) {
          const II = this._checkSurveyEligibility(WI);
          if (!II.eligible) return void AA.warn("Survey is not eligible to be displayed: ", II.reason)
        }
        RI.displayType !== nO ? this._surveyManager.handlePopoverSurvey(QI, RI) : this.renderSurvey(QI, RI.selector, RI.properties)
      }
      cancelPendingSurvey(II) {
        ds(this._surveyManager) ? AA.warn("init was not called") : this._surveyManager.cancelSurvey(II)
      }
      handlePageUnload() {
        var II, RI;
        null === (II = this._surveyManager) || void 0 === II || null === (RI = II.handlePageUnload) || void 0 === RI || RI.call(II)
      }
    };

    function vc(II, RI, sI) {
      if (ds(II)) return !1;
      switch (sI) {
        case "exact":
          return II === RI;
        case "contains": {
          const sI = RI.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(sI, "i").test(II)
        }
        case "regex":
          try {
            return new RegExp(RI).test(II)
          } catch (II) {
            return !1
          }
        default:
          return !1
      }
    }
    var Kc = class {
        constructor(II) {
          this._instance = II, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new ul, this._checkStep = (II, RI) => this._checkStepEvent(II, RI) && this._checkStepUrl(II, RI) && this._checkStepElement(II, RI) && this._checkStepProperties(II, RI), this._checkStepEvent = (II, RI) => !(null == RI ? void 0 : RI.event) || (null == II ? void 0 : II.event) === (null == RI ? void 0 : RI.event)
        }
        init() {
          var II, RI;
          ps(null === (II = this._instance) || void 0 === II ? void 0 : II._addCaptureHook) || (this._captureHookUnsubscribe = null === (RI = this._instance) || void 0 === RI ? void 0 : RI._addCaptureHook(((II, RI) => {
            this.on(II, RI)
          })))
        }
        dispose() {
          var II, RI;
          null === (II = this._captureHookUnsubscribe) || void 0 === II || II.call(this), this._captureHookUnsubscribe = void 0, null === (RI = this._instance) || void 0 === RI || null === (RI = RI.autocapture) || void 0 === RI || RI.setElementSelectors(new Set, this), this._debugEventEmitter = new ul
        }
        register(II) {
          var RI, sI;
          if (!ps(null === (RI = this._instance) || void 0 === RI ? void 0 : RI._addCaptureHook) && (II.forEach((II => {
              var RI;
              this._actionRegistry.add(II), null === (RI = II.steps) || void 0 === RI || RI.forEach((II => {
                this._actionEvents.add((null == II ? void 0 : II.event) || "")
              }))
            })), null === (sI = this._instance) || void 0 === sI ? void 0 : sI.autocapture)) {
            const II = new Set;
            this._actionRegistry.forEach((RI => {
              var sI;
              null === (sI = RI.steps) || void 0 === sI || sI.forEach((RI => {
                (null == RI ? void 0 : RI.selector) && II.add(RI.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(II, this)
          }
        }
        replace(II) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(II)
        }
        on(II, RI) {
          null != RI && 0 != II.length && (this._actionEvents.has(II) || this._actionEvents.has(RI.event)) && this._actionRegistry.forEach((II => {
            this._checkAction(RI, II) && this._debugEventEmitter.emit("actionCaptured", II.name)
          }))
        }
        _addActionHook(II) {
          this.onAction("actionCaptured", (RI => II(RI)))
        }
        _checkAction(II, RI) {
          if (null == (null == RI ? void 0 : RI.steps)) return !1;
          for (const sI of RI.steps)
            if (this._checkStep(II, sI)) return !0;
          return !1
        }
        onAction(II, RI) {
          return this._debugEventEmitter.on(II, RI)
        }
        _checkStepUrl(II, RI) {
          if (null == RI ? void 0 : RI.url) {
            var sI;
            const WI = null == II || null === (sI = II.properties) || void 0 === sI ? void 0 : sI.$current_url;
            if (!WI || "string" != typeof WI) return !1;
            if (!vc(WI, RI.url, RI.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(II, RI) {
          return !!this._checkStepHref(II, RI) && !!this._checkStepText(II, RI) && !!this._checkStepSelector(II, RI)
        }
        _checkStepHref(II, RI) {
          var sI;
          if (!(null == RI ? void 0 : RI.href)) return !0;
          const WI = this._getElementsList(II);
          if (WI.length > 0) return WI.some((II => vc(II.href, RI.href, RI.href_matching || "exact")));
          const QI = (null == II || null === (sI = II.properties) || void 0 === sI ? void 0 : sI.$elements_chain) || "";
          return !!QI && vc(function(II) {
            const RI = II.match(/(?::|")href="(.*?)"/);
            return RI ? RI[1] : ""
          }(QI), RI.href, RI.href_matching || "exact")
        }
        _checkStepText(II, RI) {
          var sI;
          if (!(null == RI ? void 0 : RI.text)) return !0;
          const WI = this._getElementsList(II);
          if (WI.length > 0) return WI.some((II => vc(II.text, RI.text, RI.text_matching || "exact") || vc(II.$el_text, RI.text, RI.text_matching || "exact")));
          const QI = (null == II || null === (sI = II.properties) || void 0 === sI ? void 0 : sI.$elements_chain) || "";
          return !!QI && (TI = function(II) {
            const RI = [],
              sI = /(?::|")text="(.*?)"/g;
            let WI;
            for (; !ds(WI = sI.exec(II));) RI.includes(WI[1]) || RI.push(WI[1]);
            return RI
          }(QI), eI = RI.text, gI = RI.text_matching || "exact", TI.some((II => vc(II, eI, gI))));
          var TI, eI, gI
        }
        _checkStepSelector(II, RI) {
          var sI, WI;
          if (!(null == RI ? void 0 : RI.selector)) return !0;
          const QI = null == II || null === (sI = II.properties) || void 0 === sI ? void 0 : sI.$element_selectors;
          if (null == QI ? void 0 : QI.includes(RI.selector)) return !0;
          const TI = (null == II || null === (WI = II.properties) || void 0 === WI ? void 0 : WI.$elements_chain) || "";
          if (RI.selector_regex && TI) try {
            return new RegExp(RI.selector_regex).test(TI)
          } catch (II) {
            return !1
          }
          return !1
        }
        _getElementsList(II) {
          var RI;
          return null == (null == II || null === (RI = II.properties) || void 0 === RI ? void 0 : RI.$elements) ? [] : null == II ? void 0 : II.properties.$elements
        }
        _checkStepProperties(II, RI) {
          return !(null == RI ? void 0 : RI.properties) || 0 === RI.properties.length || QA(RI.properties.reduce(((II, RI) => {
            const sI = bs(RI.value) ? RI.value.map(String) : null != RI.value ? [String(RI.value)] : [];
            return II[RI.key] = {
              values: sI,
              operator: RI.operator || "exact"
            }, II
          }), {}), null == II ? void 0 : II.properties)
        }
      },
      rc = class {
        constructor(II, RI) {
          var sI, WI;
          this._pendingActivatedItems = [], this._instance = II, this._onActivationChanged = RI, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (sI = this._instance) || void 0 === sI || null === (WI = sI.onSessionId) || void 0 === WI ? void 0 : WI.call(sI, (II => this._onSessionIdChanged(II)))
        }
        _shouldPersistArmedActivation(II) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(II) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(II, RI) {
          return !!II && QA(II.propertyFilters, null == RI ? void 0 : RI.properties)
        }
        _buildEventToItemMap(II, RI) {
          const sI = new Map;
          return II.forEach((II => {
            var WI;
            null === (WI = II.conditions) || void 0 === WI || null === (WI = WI[RI]) || void 0 === WI || null === (WI = WI.values) || void 0 === WI || WI.forEach((RI => {
              if (null == RI ? void 0 : RI.name) {
                const WI = sI.get(RI.name) || [];
                WI.push(II.id), sI.set(RI.name, WI)
              }
            }))
          })), sI
        }
        _getMatchingItems(II, RI, sI) {
          const WI = (sI === EO ? this._eventToItems : this._cancelEventToItems).get(II);
          let QI = [];
          return this._getItems((II => {
            QI = II.filter((II => null == WI ? void 0 : WI.includes(II.id)))
          })), QI.filter((WI => {
            var QI;
            const TI = null === (QI = WI.conditions) || void 0 === QI || null === (QI = QI[sI]) || void 0 === QI || null === (QI = QI.values) || void 0 === QI ? void 0 : QI.find((RI => RI.name === II));
            return this._doesEventMatchFilter(TI, RI)
          }))
        }
        register(II) {
          this._register(II, !1)
        }
        replace(II) {
          this._register(II, !0)
        }
        _register(II, RI) {
          var sI;
          ps(null === (sI = this._instance) || void 0 === sI ? void 0 : sI._addCaptureHook) || (this._setupEventBasedItems(II, RI), this._setupActionBasedItems(II, RI))
        }
        _setupActionBasedItems(II, RI) {
          const sI = II.filter((II => {
            var RI;
            return null === (RI = II.conditions) || void 0 === RI || null === (RI = RI.actions) || void 0 === RI || null === (RI = RI.values) || void 0 === RI ? void 0 : RI.length
          }));
          var WI;
          if (RI && this._actionToItems.clear(), 0 === sI.length) return void(RI && (null === (WI = this._actionMatcher) || void 0 === WI || WI.replace([])));
          this._actionMatcher || (this._actionMatcher = new Kc(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((II => this.onAction(II))));
          const QI = [];
          sI.forEach((II => {
            var RI;
            null === (RI = II.conditions) || void 0 === RI || null === (RI = RI.actions) || void 0 === RI || RI.values.forEach((RI => {
              if (QI.push(RI), RI.name) {
                var sI;
                const WI = null !== (sI = this._actionToItems.get(RI.name)) && void 0 !== sI ? sI : [];
                WI.includes(II.id) || WI.push(II.id), this._actionToItems.set(RI.name, WI)
              }
            }))
          })), RI ? this._actionMatcher.replace(QI) : this._actionMatcher.register(QI)
        }
        _mergeItemMaps(II, RI) {
          RI.forEach(((RI, sI) => {
            var WI;
            const QI = null !== (WI = II.get(sI)) && void 0 !== WI ? WI : [];
            RI.forEach((II => {
              QI.includes(II) || QI.push(II)
            })), II.set(sI, QI)
          }))
        }
        _setupEventBasedItems(II, RI) {
          var sI, WI;
          const QI = II.filter((II => {
              var RI, sI;
              return (null === (RI = II.conditions) || void 0 === RI ? void 0 : RI.events) && (null === (sI = II.conditions) || void 0 === sI || null === (sI = sI.events) || void 0 === sI || null === (sI = sI.values) || void 0 === sI ? void 0 : sI.length) > 0
            })),
            TI = II.filter((II => {
              var RI, sI;
              return (null === (RI = II.conditions) || void 0 === RI ? void 0 : RI.cancelEvents) && (null === (sI = II.conditions) || void 0 === sI || null === (sI = sI.cancelEvents) || void 0 === sI || null === (sI = sI.values) || void 0 === sI ? void 0 : sI.length) > 0
            })),
            eI = this._buildEventToItemMap(II, EO),
            gI = this._buildEventToItemMap(II, kO);
          RI ? (this._eventToItems = eI, this._cancelEventToItems = gI) : (this._mergeItemMaps(this._eventToItems, eI), this._mergeItemMaps(this._cancelEventToItems, gI)), (0 !== QI.length || 0 !== TI.length || II.some((II => {
            var RI;
            return null === (RI = II.conditions) || void 0 === RI || null === (RI = RI.actions) || void 0 === RI || null === (RI = RI.values) || void 0 === RI ? void 0 : RI.length
          }))) && (null !== (sI = this._captureHookUnsubscribe) && void 0 !== sI || (this._captureHookUnsubscribe = null === (WI = this._instance) || void 0 === WI ? void 0 : WI._addCaptureHook(((II, RI) => {
            this.onEvent(II, RI)
          }))))
        }
        onEvent(II, RI) {
          var sI, WI;
          const QI = this._getLogger(),
            TI = (null == RI || null === (sI = RI.properties) || void 0 === sI ? void 0 : sI.$survey_id) || (null == RI || null === (WI = RI.properties) || void 0 === WI ? void 0 : WI.$product_tour_id);
          if (TI && this.getActivatedIds().includes(TI)) {
            const sI = this._activationOutcome(II, TI, RI);
            if ("consume" === sI) return QI.info("event consumed activated item, removing it", {
              event: II,
              itemId: TI
            }), void this._deactivateItems([TI]);
            if ("persist" === sI) return QI.info("shown item promoted to persisted activation", {
              event: II,
              itemId: TI
            }), this._persistActivation(TI), void this._clearActivationTimestamps([TI])
          }
          if (this._cancelEventToItems.has(II)) {
            const sI = this._getMatchingItems(II, RI, kO);
            sI.length > 0 && (QI.info("cancel event matched, cancelling items", {
              event: II,
              itemsToCancel: sI.map((II => II.id))
            }), this._deactivateItems(sI.map((II => II.id))), sI.forEach((II => this._cancelPendingItem(II.id))))
          }
          if (!this._eventToItems.has(II)) return;
          QI.info("event name matched", {
            event: II,
            eventPayload: RI,
            items: this._eventToItems.get(II)
          });
          const eI = this._getMatchingItems(II, RI, EO);
          this._activateItems(eI.map((II => II.id)))
        }
        onAction(II) {
          this._actionToItems.has(II) && this._activateItems(this._actionToItems.get(II) || [])
        }
        _activateItems(II) {
          var RI, sI;
          if (0 === II.length) return;
          const WI = !!(null === (RI = this._instance) || void 0 === RI || null === (sI = RI.get_session_id) || void 0 === sI ? void 0 : sI.call(RI)),
            QI = [];
          for (const TI of II) WI && this._shouldPersistArmedActivation(TI) ? this._persistActivation(TI) && this._recordActivationTimestamp(TI) : QI.push(TI);
          QI.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...QI])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(II) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((RI => RI !== II));
          const RI = this._getPersistedActivatedIds();
          return !RI.includes(II) && (this._setActivatedItems([...RI, II]), this._stampActivationSession(), !0)
        }
        _deactivateItems(II) {
          const RI = new Set(II);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((II => !RI.has(II)));
          const sI = this._getRawPersistedActivatedIds(),
            WI = sI.filter((II => !RI.has(II)));
          WI.length !== sI.length && (this._setActivatedItems(WI), 0 === WI.length && this._clearActivationSession()), this._clearActivationTimestamps(II), this._notifyActivationChanged()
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
          const RI = this._getActivationTimestampsKey();
          if (!RI) return {};
          const sI = null === (II = this._instance) || void 0 === II || null === (II = II.persistence) || void 0 === II ? void 0 : II.props[RI];
          return sI && "object" == typeof sI ? sI : {}
        }
        _recordActivationTimestamp(II) {
          if (!this._getActivationTimestampsKey()) return;
          const RI = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(bQ(bQ({}, RI), {}, {
            [II]: Date.now()
          }))
        }
        _clearActivationTimestamps(II) {
          if (!this._getActivationTimestampsKey()) return;
          const RI = this._getRawActivationTimestamps(),
            sI = {};
          let WI = !1;
          for (const [QI, TI] of Object.entries(RI)) II.includes(QI) ? WI = !0 : sI[QI] = TI;
          WI && (Hs(sI) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(sI))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(II) {
          if (!this._getPersistedActivatedIds().includes(II)) return;
          const RI = this._getRawActivationTimestamps()[II];
          return ns(RI) ? RI : void 0
        }
        _getRawPersistedActivatedIds() {
          var II;
          const RI = this._getActivatedKey();
          return (null === (II = this._instance) || void 0 === II || null === (II = II.persistence) || void 0 === II ? void 0 : II.props[RI]) || []
        }
        _getPersistedActivatedIds() {
          var II, RI, sI;
          const WI = this._getRawPersistedActivatedIds();
          if (0 === WI.length) return [];
          const QI = null === (II = this._instance) || void 0 === II || null === (II = II.persistence) || void 0 === II ? void 0 : II.props[this._getActivatedSessionKey()],
            TI = null === (RI = this._instance) || void 0 === RI || null === (sI = RI.get_session_id) || void 0 === sI ? void 0 : sI.call(RI);
          return TI && QI === TI ? WI : []
        }
        _stampActivationSession() {
          var II, RI;
          const sI = null === (II = this._instance) || void 0 === II || null === (RI = II.get_session_id) || void 0 === RI ? void 0 : RI.call(II);
          sI && this._setActivatedSession(sI)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(II) {
          var RI;
          const sI = null === (RI = this._instance) || void 0 === RI || null === (RI = RI.persistence) || void 0 === RI ? void 0 : RI.props[this._getActivatedSessionKey()];
          if (sI && sI !== II) {
            const II = this._getRawPersistedActivatedIds(),
              RI = this._getRawActivationTimestamps();
            II.length > 0 && (this._setActivatedItems([]), II.filter((II => ns(RI[II]))).forEach((II => this._cancelPendingItem(II)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), II.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((II => !this._isItemPermanentlyIneligible(II)))
        }
        dispose() {
          var II, RI, sI;
          null === (II = this._sessionIdUnsubscribe) || void 0 === II || II.call(this), this._sessionIdUnsubscribe = void 0, null === (RI = this._captureHookUnsubscribe) || void 0 === RI || RI.call(this), this._captureHookUnsubscribe = void 0, null === (sI = this._actionMatcher) || void 0 === sI || sI.dispose(), this._actionMatcher = void 0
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
      dc = class extends rc {
        constructor(II, RI) {
          super(II, RI)
        }
        _getActivatedKey() {
          return MR
        }
        _getActivatedSessionKey() {
          return OR
        }
        _getActivationTimestampsKey() {
          return lR
        }
        _writeActivationTimestamps(II) {
          var RI;
          null === (RI = this._instance) || void 0 === RI || null === (RI = RI.persistence) || void 0 === RI || RI.register({
            $surveys_activated_timestamps: II
          })
        }
        _clearActivationTimestampsStore() {
          var II;
          null === (II = this._instance) || void 0 === II || null === (II = II.persistence) || void 0 === II || II.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(II) {
          var RI;
          let sI;
          this._getItems((RI => {
            sI = RI.find((RI => RI.id === II))
          }));
          const WI = null == sI || null === (RI = sI.appearance) || void 0 === RI ? void 0 : RI.surveyPopupDelaySeconds;
          return ns(WI) && WI > 0
        }
        _getShownEventName() {
          return HO
        }
        _getItems(II) {
          var RI;
          null === (RI = this._instance) || void 0 === RI || RI.getSurveys(II)
        }
        _cancelPendingItem(II) {
          var RI;
          null === (RI = this._instance) || void 0 === RI || RI.cancelPendingSurvey(II)
        }
        _getLogger() {
          return AA
        }
        _setActivatedItems(II) {
          var RI;
          null === (RI = this._instance) || void 0 === RI || null === (RI = RI.persistence) || void 0 === RI || RI.register({
            $surveys_activated: II
          })
        }
        _setActivatedSession(II) {
          var RI;
          null === (RI = this._instance) || void 0 === RI || null === (RI = RI.persistence) || void 0 === RI || RI.register({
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
        _activationOutcome(II, RI, sI) {
          var WI;
          if (II === vO && !1 === (null == sI || null === (WI = sI.properties) || void 0 === WI ? void 0 : WI.$survey_completed)) return "ignore";
          let QI;
          return this._getItems((II => {
            QI = II.find((II => II.id === RI))
          })), !QI || function(II) {
            var RI;
            return IA(II) && !!(null === (RI = II.conditions) || void 0 === RI || null === (RI = RI.events) || void 0 === RI ? void 0 : RI.repeatedActivation) || "always" === II.schedule
          }(QI) ? II === HO ? "consume" : "ignore" : II === HO ? "persist" : II === pO || II === vO ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      jc = class {
        constructor(II) {
          this._instance = II
        }
        initialize() {}
        get(II) {
          if ("string" == typeof II) return this._instance.get_property(II);
          const RI = {};
          for (const sI of II) {
            const II = this._instance.get_property(sI);
            ps(II) || (RI[sI] = II)
          }
          return RI
        }
        set(II, RI) {
          this._instance.register("string" == typeof II ? {
            [II]: RI
          } : II)
        }
        remove(II) {
          "string" != typeof II ? II.forEach((II => this._instance.unregister(II))) : this._instance.unregister(II)
        }
      },
      nc = class {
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
          const II = null == gs ? void 0 : gs.__PosthogExtensions__;
          if (!II) return;
          const {
            generateSurveys: RI,
            loadExternalDependency: sI
          } = II;
          return {
            generateSurveys: RI ? II => RI(this._instance, II) : void 0,
            loadExternalDependency: sI ? II => sI(this._instance, "surveys", II) : void 0
          }
        }
        createEventReceiver(II) {
          return new dc(this._instance, II)
        }
        onMatchingConditionsChanged(II) {
          const RI = this._instance._addCaptureHook((RI => {
              "$pageview" !== RI && RI !== HO && RI !== pO && RI !== vO || II()
            })),
            sI = () => II();
          oe(oR, "PHSurveyShown", sI);
          let WI = !1;
          const QI = this._instance.onFeatureFlags((() => {
            WI && II()
          }));
          return WI = !0, () => {
            WI = !1, RI(), QI(), null == oR || oR.removeEventListener("PHSurveyShown", sI)
          }
        }
      };
    const Zc = (null == oR ? void 0 : oR.location) ? fM(oR.location.hash, "__posthog") || fM(location.hash, "state") : null,
      Lc = "_postHogToolbarParams",
      Cc = De("[Toolbar]"),
      Fc = De("[FeatureFlags]"),
      ic = De("[FeatureFlags]", {
        debugEnabled: !0
      }),
      mc = "\" failed. Feature flags didn't load in time.",
      Vc = [502, 504],
      Dc = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      Bc = "connection_error",
      tc = II => {
        const RI = {};
        for (let sI = 0; II.length > sI; sI++) RI[II[sI]] = !0;
        return RI
      },
      fc = II => {
        const RI = {};
        for (const [sI, WI] of Ye(II || {})) WI && (RI[sI] = WI);
        return RI
      };
    var Yc = class {
      constructor(II) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = Fc, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const II = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, II && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var II, RI;
          const sI = this._refreshIntervalMs,
            WI = null !== (II = this._dueRefreshIntervalMs) && void 0 !== II ? II : sI;
          ps(sI) || ps(WI) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (RI = this._lastRefreshAt) && void 0 !== RI ? RI : 0) < WI || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? sI : Math.min(2 * WI, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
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
        return this._initializingClient = II, this._logger = II.logger.createLogger("[FeatureFlags]"), xc(II.kv.initialize(), (() => {
          this._initializingClient === II && (this._initializingClient = void 0, this._client = II, this._finishSetup(II))
        }))
      }
      _finishSetup(II) {
        var RI;
        if (this._client === II) return this._window && oe(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = II.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (RI = this._crossTabPersistence) || void 0 === RI ? void 0 : RI.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var II;
        const RI = this._config.refreshIntervalMs,
          sI = !this._config.remoteRequestsDisabled && this._document && !ps(RI) && RI > 0 ? RI : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = sI), sI !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), ps(sI) || (this._refreshIntervalMs = sI, this._dueRefreshIntervalMs = sI, this._scheduleNextRefresh(), (null === (II = this._document) || void 0 === II ? void 0 : II.addEventListener) && (oe(this._document, xI, this._onVisibilityChange), Be(Dc, (II => {
          oe(this._document, II, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        ps(this._refreshIntervalMs) || (ps(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var II, RI;
        ps(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (II = this._document) || void 0 === II || null === (RI = II.removeEventListener) || void 0 === RI || RI.call(II, "visibilitychange", this._onVisibilityChange), Be(Dc, (II => {
          var RI, sI;
          null === (RI = this._document) || void 0 === RI || null === (sI = RI.removeEventListener) || void 0 === sI || sI.call(RI, II, this._onUserInteraction, {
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
        var II, RI, sI;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "AI"), this._settleReloads(this._activeReloads, "AI"), this._client && (this._clearDebouncer(), null === (II = this._dynamicProperties) || void 0 === II || II.dispose(), this._dynamicProperties = void 0, null === (RI = this._crossTabPersistenceUnsubscribe) || void 0 === RI || RI.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (sI = this._window) || void 0 === sI || sI.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(II) {
        var RI;
        return this._bootstrapState && II in this._bootstrapState ? this._bootstrapState[II] : null === (RI = this._client) || void 0 === RI ? void 0 : RI.kv.get(II)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var II;
        return !ps(null === (II = this._client) || void 0 === II ? void 0 : II.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(II) {
        this._persist((() => {
          var RI;
          return null === (RI = this._client) || void 0 === RI ? void 0 : RI.kv.set(II)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(II, RI, sI) {
        if (!this._crossTabPersistence || !II.$enabled_feature_flags) return;
        const WI = this._prop("$enabled_feature_flags") || {},
          QI = II.$enabled_feature_flags || {},
          TI = RI.flags || RI.featureFlags,
          eI = RI.flags ? Object.entries(RI.flags).filter((II => {
            let [, RI] = II;
            return !(null == RI ? void 0 : RI.failed)
          })).map((II => {
            let [RI] = II;
            return RI
          })) : [],
          OI = !!RI.errorsWhileComputingFlags && !!RI.flags,
          JI = OI ? eI : sI && !bs(TI) ? Object.keys(TI || {}) : Array.from(new Set([...Object.keys(WI), ...Object.keys(QI)])),
          qI = this._prop("$feature_flag_payloads") || {},
          XI = II.$feature_flag_payloads || {},
          wI = OI || sI ? JI : Array.from(new Set([...Object.keys(qI), ...Object.keys(XI)])),
          kI = !OI && !sI,
          bI = !!kI || JI,
          xI = !!kI || wI,
          SI = {
            [gI]: bI,
            [zI]: bI,
            [EI]: xI
          };
        II.$feature_flag_details && (SI[MI] = bI);
        for (const gI of [AI, lI, cI]) ps(II[gI]) || (SI[gI] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(SI)
      }
      _remove(II) {
        this._persist((() => {
          var RI;
          return null === (RI = this._client) || void 0 === RI ? void 0 : RI.kv.remove(II)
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
        for (const WI of [gI, EI, AI, kI]) {
          const RI = this._prop(WI);
          ps(RI) || (II[WI] = RI)
        }
        this._baseEventProperties = II;
        const RI = bQ({}, II),
          sI = this._prop(zI);
        if (sI)
          for (const [WI, QI] of Object.entries(sI)) RI[`$feature/${WI}`] = QI;
        this._eventPropertiesWithFlagValues = RI
      }
      _isCacheStale() {
        const II = this._config.cacheTtlMs;
        if (!II || 0 >= II) return !1;
        const RI = this._prop(lI);
        return "number" != typeof RI || Date.now() - RI > II
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const II = this._config.evaluationContexts;
        return (null == II ? void 0 : II.length) ? II.filter((II => {
          const RI = II && "string" == typeof II && II.trim().length > 0;
          return RI || this._logger.error("Invalid evaluation context found:", II, "Expected non-empty string"), RI
        })) : []
      }
      _getValidFlagKeys() {
        const II = this._config.flagKeys;
        if (!ps(II)) return II.filter((II => {
          const RI = II && "string" == typeof II && II.trim().length > 0;
          return RI || this._logger.error("Invalid flag key found:", II, "Expected non-empty string"), RI
        }))
      }
      initialize() {
        var II, RI;
        const sI = this._config,
          WI = null !== (II = null === (RI = sI.bootstrap) || void 0 === RI ? void 0 : RI.featureFlags) && void 0 !== II ? II : {};
        if (Object.keys(WI).length) {
          var QI, TI;
          const II = null !== (QI = null === (TI = sI.bootstrap) || void 0 === TI ? void 0 : TI.featureFlagPayloads) && void 0 !== QI ? QI : {},
            RI = Object.keys(WI).filter((II => !ps(WI[II]))).reduce(((II, RI) => (II[RI] = WI[RI], II)), {}),
            eI = Object.keys(II).filter((II => RI[II])).reduce(((RI, sI) => (RI[sI] = II[sI], RI)), {});
          return this._receivedFeatureFlags({
            featureFlags: RI,
            featureFlagPayloads: eI
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(II, RI, sI) {
        var WI, QI;
        const TI = (null == sI ? void 0 : sI.merge) && null !== (WI = this._prop("$enabled_feature_flags")) && void 0 !== WI ? WI : {},
          eI = (null == sI ? void 0 : sI.merge) && null !== (QI = this._prop("$feature_flag_payloads")) && void 0 !== QI ? QI : {},
          gI = bQ(bQ({}, TI), II),
          MI = bQ(bQ({}, eI), RI),
          OI = {};
        for (const [lI, AI] of Object.entries(gI)) OI[lI] = {
          key: lI,
          enabled: qT(AI),
          variant: XT(AI),
          reason: void 0,
          metadata: ps(null == MI ? void 0 : MI[lI]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: MI[lI]
          }
        };
        this._receivedFeatureFlags({
          flags: OI
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const II = this._prop(MI),
          RI = this._prop(kI),
          sI = this._prop(bI);
        if (!sI && !RI) return II || {};
        const WI = fe({}, II || {}),
          QI = [...new Set([...Object.keys(sI || {}), ...Object.keys(RI || {})])];
        for (const gI of QI) {
          var TI, eI;
          const II = WI[gI],
            QI = null == RI ? void 0 : RI[gI],
            MI = ps(QI) ? null !== (TI = null == II ? void 0 : II.enabled) && void 0 !== TI && TI : !!QI,
            OI = ps(QI) ? null == II ? void 0 : II.variant : "string" == typeof QI ? QI : void 0,
            lI = null == sI ? void 0 : sI[gI],
            AI = bQ(bQ({}, II), {}, {
              enabled: MI,
              variant: MI ? null != OI ? OI : null == II ? void 0 : II.variant : void 0
            });
          MI !== (null == II ? void 0 : II.enabled) && (AI.original_enabled = null == II ? void 0 : II.enabled), OI !== (null == II ? void 0 : II.variant) && (AI.original_variant = null == II ? void 0 : II.variant), lI && (AI.metadata = bQ(bQ({}, null == II ? void 0 : II.metadata), {}, {
            payload: lI,
            original_payload: null == II || null === (eI = II.metadata) || void 0 === eI ? void 0 : eI.payload
          })), WI[gI] = AI
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: II,
          overriddenPayloads: sI,
          finalDetails: WI
        }), this._override_warning = !0), WI
      }
      getAllFeatureFlags() {
        const II = this.getFlagVariants(),
          RI = this.getFlagPayloads();
        return Object.keys(II).map((sI => {
          const WI = II[sI];
          return {
            key: sI,
            enabled: qT(WI),
            variant: XT(WI),
            payload: JT(RI[sI])
          }
        }))
      }
      getFlagVariants() {
        const II = this._prop(zI),
          RI = this._prop(kI);
        if (!RI) return II || {};
        const sI = fe({}, II || {}),
          WI = Object.keys(RI);
        for (let QI = 0; WI.length > QI; QI++) sI[WI[QI]] = RI[WI[QI]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: II,
          overriddenFlags: RI,
          finalFlags: sI
        }), this._override_warning = !0), sI
      }
      getFlagPayloads() {
        const II = this._prop(EI),
          RI = this._prop(bI);
        if (!RI) return II || {};
        const sI = fe({}, II || {}),
          WI = Object.keys(RI);
        for (let QI = 0; WI.length > QI; QI++) sI[WI[QI]] = RI[WI[QI]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: II,
          overriddenPayloads: RI,
          finalPayloads: sI
        }), this._override_warning = !0), sI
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
      _settleReloads(II, RI) {
        II.forEach((II => II({
          status: RI
        }))), II.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(II) {
        return this._reloadingHandlers.push(II), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((RI => RI !== II))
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
        this._remove(XI)
      }
      _callFlagsEndpoint(II) {
        var RI;
        this._clearDebouncer();
        const sI = this._client;
        if (!sI || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const WI = {
          token: sI.projectToken,
          distinct_id: sI.distinctId,
          groups: sI.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: bQ(bQ(bQ({}, sI.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: sI.library.name,
            $lib_version: sI.library.version
          }),
          group_properties: this._prop(JI),
          timezone: CM()
        };
        ps(sI.deviceId) || (WI.$device_id = sI.deviceId), ((null == II ? void 0 : II.disableFlags) || this._config.featureFlagsDisabled) && (WI.disable_flags = !0);
        const QI = this._getValidEvaluationEnvironments();
        QI.length && (WI.evaluation_contexts = QI);
        const TI = this._getValidFlagKeys();
        ps(TI) || (WI.flag_keys = TI);
        const eI = this._config.onlyEvaluateSurveyFeatureFlags,
          gI = "/flags/?v=2" + (eI ? "&only_evaluate_survey_feature_flags=true" : ""),
          MI = this._requestGeneration,
          lI = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = lI, this._requestInFlight = !0;
        const AI = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          cI = II => {
            var RI, sI;
            const QI = null !== (RI = II.json) && void 0 !== RI ? RI : {},
              TI = 200 !== II.statusCode;
            if (this._requestInFlight = !1, MI !== this._requestGeneration) return void AI();
            if (this._trackStatusZeroReachability(II.statusCode), TI || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), WI.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(lI, "skipped");
            this._flagsLoadedFromRemote = !TI;
            const gI = [];
            II.error ? gI.push(II.error instanceof Error && "AbortError" === II.error.name ? "timeout" : II.error instanceof Error ? Bc : "unknown_error") : 200 !== II.statusCode && gI.push(`api_error_${II.statusCode}`), QI.errorsWhileComputingFlags && gI.push("errors_while_computing_flags");
            const cI = !!(null === (sI = QI.quotaLimited) || void 0 === sI ? void 0 : sI.includes("feature_flags"));
            cI && gI.push("quota_limited"), this._set({
              [OI]: gI
            }), cI ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : WI.disable_flags || this._receivedFeatureFlags(QI, TI, {
              partialResponse: eI
            }), this._settleReloads(lI, WI.disable_flags ? "skipped" : gI.length || !QI.flags && !QI.featureFlags ? "error" : "loaded"), AI()
          },
          zI = II => {
            this._requestInFlight = !1, MI === this._requestGeneration ? (this._set({
              [OI]: [Bc]
            }), this._logger.error("Feature flag request failed", II), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(lI, "error"), AI()) : AI()
          };
        let qI = null !== (RI = this._config.requestMaxRetries) && void 0 !== RI ? RI : 1;
        const XI = () => qI > 0 && MI === this._requestGeneration,
          wI = () => {
            if (MI !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(lI, "skipped"), void AI();
            try {
              sI.sendRequest(gI, {
                target: "flags",
                method: "POST",
                body: WI,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((II => {
                if ((II => Vc.includes(II.statusCode) || (II => 0 === II.statusCode && II.error instanceof Error && "AbortError" === II.error.name)(II))(II) && XI()) return qI--, void setTimeout(wI, 500);
                cI(II)
              })).catch(zI)
            } catch (II) {
              zI(II)
            }
          };
        wI()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return iM(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(II) {
        this._consecutiveStatusZeroFailures = mM(II, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var sI;
        if (RI.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + II + mc);
        if (this._checkAndTriggerStaleRefresh()) return;
        const WI = this.getFeatureFlagResult(II, RI);
        return null !== (sI = null == WI ? void 0 : WI.variant) && void 0 !== sI ? sI : null == WI ? void 0 : WI.enabled
      }
      getFeatureFlagDetails(II) {
        return this.getFlagsWithDetails()[II]
      }
      getFeatureFlagPayload(II) {
        const RI = this.getFeatureFlagResult(II, {
          send_event: !1
        });
        return null == RI ? void 0 : RI.payload
      }
      getFeatureFlagResult(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (RI.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + II + mc);
        if (this._checkAndTriggerStaleRefresh()) return;
        const sI = this.getFlagVariants(),
          WI = II in sI,
          QI = sI[II],
          TI = this.getFlagPayloads()[II],
          eI = String(QI),
          gI = this._prop("$feature_flag_request_id") || void 0,
          MI = this._prop("$feature_flag_evaluated_at") || void 0;
        let OI, lI = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var AI;
          const II = null === (AI = this._client) || void 0 === AI || null === (AI = AI.session) || void 0 === AI ? void 0 : AI.sessionId,
            RI = this._prop(wI);
          II && II !== RI && (lI = {}, OI = II)
        }
        if (!RI.send_event && "send_event" in RI) OI && this._set({
          [XI]: lI,
          [wI]: OI
        });
        else if (II in lI && lI[II].includes(eI)) OI && this._set({
          [XI]: lI,
          [wI]: OI
        });
        else {
          var cI, zI, JI, qI, EI, kI, bI, xI, SI, HI, pI, vI, KI;
          bs(lI[II]) ? lI[II].push(eI) : lI[II] = [eI], this._set(bQ({
            [XI]: lI
          }, OI ? {
            [wI]: OI
          } : {}));
          const RI = this.getFeatureFlagDetails(II),
            sI = [...null !== (cI = this._prop("$feature_flag_errors")) && void 0 !== cI ? cI : []];
          ps(QI) && sI.push("flag_missing");
          const WI = {
            $feature_flag: II,
            $feature_flag_response: QI,
            $feature_flag_payload: null != TI ? TI : null,
            $feature_flag_request_id: gI,
            $feature_flag_evaluated_at: MI,
            $feature_flag_bootstrapped_response: null !== (zI = null === (JI = this._config.bootstrap) || void 0 === JI || null === (JI = JI.featureFlags) || void 0 === JI ? void 0 : JI[II]) && void 0 !== zI ? zI : null,
            $feature_flag_bootstrapped_payload: null !== (qI = null === (EI = this._config.bootstrap) || void 0 === EI || null === (EI = EI.featureFlagPayloads) || void 0 === EI ? void 0 : EI[II]) && void 0 !== qI ? qI : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          ps(null == RI || null === (kI = RI.metadata) || void 0 === kI ? void 0 : kI.has_experiment) || (WI.$feature_flag_has_experiment = RI.metadata.has_experiment), ps(null == RI || null === (bI = RI.metadata) || void 0 === bI ? void 0 : bI.version) || (WI.$feature_flag_version = RI.metadata.version);
          const AI = null !== (xI = null == RI || null === (SI = RI.reason) || void 0 === SI ? void 0 : SI.description) && void 0 !== xI ? xI : null == RI || null === (HI = RI.reason) || void 0 === HI ? void 0 : HI.code;
          AI && (WI.$feature_flag_reason = AI), (null == RI || null === (pI = RI.metadata) || void 0 === pI ? void 0 : pI.id) && (WI.$feature_flag_id = RI.metadata.id), ps(null == RI ? void 0 : RI.original_variant) && ps(null == RI ? void 0 : RI.original_enabled) || (WI.$feature_flag_original_response = ps(RI.original_variant) ? RI.original_enabled : RI.original_variant), (null == RI || null === (vI = RI.metadata) || void 0 === vI ? void 0 : vI.original_payload) && (WI.$feature_flag_original_payload = null == RI || null === (KI = RI.metadata) || void 0 === KI ? void 0 : KI.original_payload), sI.length && (WI.$feature_flag_error = sI.join(",")), this._captureFeatureFlagCalled(WI)
        }
        return WI ? {
          key: II,
          enabled: !!QI,
          variant: "string" == typeof QI ? QI : void 0,
          payload: JT(TI)
        } : void 0
      }
      _captureFeatureFlagCalled(II) {
        try {
          var RI;
          null === (RI = this._client) || void 0 === RI || RI.capture("$feature_flag_called", II)
        } catch (II) {
          this._logger.error("Failed to capture feature flag call", II)
        }
      }
      getRemoteConfigPayload(II, RI) {
        this._getRemoteConfigPayload(II, RI)
      }
      _getRemoteConfigPayload(II, RI) {
        var sI = this;
        return Gs((function*() {
          const WI = sI._client;
          if (!WI) return;
          const QI = {
              distinct_id: WI.distinctId,
              token: WI.projectToken,
              person_properties: {
                $lib: WI.library.name,
                $lib_version: WI.library.version
              }
            },
            TI = sI._getValidEvaluationEnvironments();
          TI.length && (QI.evaluation_contexts = TI);
          const eI = sI._getValidFlagKeys();
          let gI;
          ps(eI) || (QI.flag_keys = eI);
          try {
            var MI;
            const RI = null === (MI = (yield WI.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: QI,
              compression: sI._config.compression,
              sentAt: "body",
              timeoutMs: sI._config.requestTimeoutMs
            })).json) || void 0 === MI ? void 0 : MI.featureFlagPayloads;
            gI = (null == RI ? void 0 : RI[II]) || void 0
          } catch (II) {
            return void sI._logger.error("Remote config feature flag request failed", II)
          }
          try {
            RI(gI)
          } catch (II) {
            sI._logger.error("Remote config feature flag callback failed", II)
          }
        }))()
      }
      isFeatureEnabled(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (RI.fresh && !this._flagsLoadedFromRemote) return RI.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + II + mc), RI.defaultValue;
        const sI = this.getFeatureFlag(II, RI);
        return ps(sI) ? RI.defaultValue : !!sI
      }
      addFeatureFlagsHandler(II) {
        this.featureFlagEventHandlers.push(II)
      }
      removeFeatureFlagsHandler(II) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((RI => RI !== II))
      }
      receivedFeatureFlags(II, RI, sI) {
        this._receivedFeatureFlags(II, RI, sI)
      }
      _receivedFeatureFlags(II, RI, sI) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const WI = function(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            QI = arguments.length > 4 ? arguments[4] : void 0,
            TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Fc;
          const eI = ((II, RI) => {
              const sI = II.flags;
              if (sI) {
                const RI = Object.fromEntries(Object.keys(sI).map((II => {
                    var RI;
                    return [II, null !== (RI = sI[II].variant) && void 0 !== RI ? RI : sI[II].enabled]
                  }))),
                  WI = Object.fromEntries(Object.keys(sI).filter((II => sI[II].enabled)).filter((II => {
                    var RI;
                    return !ps(null === (RI = sI[II].metadata) || void 0 === RI ? void 0 : RI.payload)
                  })).map((II => {
                    var RI;
                    return [II, null === (RI = sI[II].metadata) || void 0 === RI ? void 0 : RI.payload]
                  })));
                return bQ(bQ({}, II), {}, {
                  featureFlags: RI,
                  featureFlagPayloads: WI
                })
              }
              return II.featureFlags && RI.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), II
            })(II, TI),
            OI = eI.flags,
            JI = eI.featureFlags,
            qI = eI.featureFlagPayloads;
          if (!JI) return;
          const XI = II.requestId,
            wI = II.evaluatedAt;
          if (bs(JI)) {
            TI.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const II = {};
            if (JI)
              for (let RI = 0; JI.length > RI; RI++) II[JI[RI]] = !0;
            return {
              [gI]: JI,
              [zI]: II,
              [cI]: !1
            }
          }
          let kI = JI,
            bI = qI,
            xI = OI;
          if (null == QI ? void 0 : QI.partialResponse) {
            const II = Object.keys(kI),
              QI = bI || {};
            kI = bQ(bQ({}, RI), kI), bI = bQ(bQ({}, sI), QI), II.forEach((II => {
              II in QI || null == bI || delete bI[II]
            })), xI = bQ(bQ({}, WI), xI)
          } else if (II.errorsWhileComputingFlags)
            if (OI) {
              const II = new Set(Object.keys(OI).filter((II => {
                var RI;
                return !(null === (RI = OI[II]) || void 0 === RI ? void 0 : RI.failed)
              })));
              kI = bQ(bQ({}, RI), Object.fromEntries(Object.entries(kI).filter((RI => {
                let [sI] = RI;
                return II.has(sI)
              }))));
              const QI = Object.fromEntries(Object.entries(bI || {}).filter((RI => {
                let [sI] = RI;
                return II.has(sI)
              })));
              bI = bQ(bQ({}, sI), QI), II.forEach((II => {
                II in QI || null == bI || delete bI[II]
              })), xI = bQ(bQ({}, WI), Object.fromEntries(Object.entries(xI || {}).filter((RI => {
                let [sI] = RI;
                return II.has(sI)
              }))))
            } else kI = bQ(bQ({}, RI), kI), bI = bQ(bQ({}, sI), bI), xI = bQ(bQ({}, WI), xI);
          return bQ(bQ({
            [gI]: Object.keys(fc(kI)),
            [zI]: kI || {},
            [EI]: bI || {},
            [MI]: xI || {},
            [cI]: !0 === II.minimalFlagCalledEvents
          }, XI ? {
            [AI]: XI
          } : {}), wI ? {
            [lI]: wI
          } : {})
        }(II, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), sI, this._logger);
        if (WI)
          if (!1 === (null == sI ? void 0 : sI.persist)) {
            const II = !ps(this._client.kv.get(zI));
            this._bootstrapState = WI, II || this._set(WI)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(WI, II, !!(null == sI ? void 0 : sI.partialResponse)), this._set(WI);
        else RI && this._fallBackToPersistedFlags();
        RI || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(RI)
      }
      override(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: II,
          suppressWarning: RI
        })
      }
      overrideFeatureFlags(II) {
        this._overrideFeatureFlags(II)
      }
      _overrideFeatureFlags(II) {
        if (this._client) {
          if (!1 === II) return this._remove([kI, bI]), this._fireFeatureFlagsCallbacks(), void ic.info("All overrides cleared");
          if (bs(II)) return this._set({
            [kI]: tc(II)
          }), this._fireFeatureFlagsCallbacks(), void ic.info("Flag overrides set", {
            flags: II
          });
          if (II && "object" == typeof II && ("flags" in II || "payloads" in II)) {
            var RI;
            const sI = II;
            this._override_warning = Boolean(null !== (RI = sI.suppressWarning) && void 0 !== RI && RI);
            const WI = {},
              QI = sI.flags,
              TI = sI.payloads;
            return QI && (WI[kI] = bs(QI) ? tc(QI) : QI), TI && (WI[bI] = TI), Object.keys(WI).length && this._set(WI), !1 === QI && !1 === TI ? this._remove([kI, bI]) : !1 === QI ? this._remove(kI) : !1 === TI && this._remove(bI), this._fireFeatureFlagsCallbacks(), !1 === QI ? ic.info("Flag overrides cleared") : QI && ic.info("Flag overrides set", {
              flags: QI
            }), void(!1 === TI ? ic.info("Payload overrides cleared") : TI && ic.info("Payload overrides set", {
              payloads: TI
            }))
          }
          if (II && "object" == typeof II) return this._set({
            [kI]: II
          }), this._fireFeatureFlagsCallbacks(), void ic.info("Flag overrides set", {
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
            flags: RI,
            flagVariants: sI
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            II(RI, sI)
          } catch (II) {
            this._logger.error("Error while running feature flags callback", II)
          }
        }
        return () => this.removeFeatureFlagsHandler(II)
      }
      updateEarlyAccessFeatureEnrollment(II, RI, sI) {
        var WI;
        const QI = (this._prop("$early_access_features") || []).find((RI => RI.flagKey === II)),
          TI = {
            [`$feature_enrollment/${II}`]: RI
          },
          eI = {
            $feature_flag: II,
            $feature_enrollment: RI,
            $set: TI
          };
        QI && (eI.$early_access_feature_name = QI.name), sI && (eI.$feature_enrollment_stage = sI);
        const MI = bQ(bQ({}, this.getFlagVariants()), {}, {
          [II]: RI
        });
        null === (WI = this._crossTabPersistence) || void 0 === WI || WI.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [II],
          $enabled_feature_flags: [II],
          $stored_person_properties: Object.keys(TI)
        }), this._set({
          [gI]: Object.keys(fc(MI)),
          [zI]: MI,
          [qI]: bQ(bQ({}, this._prop("$stored_person_properties") || {}), TI)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var OI;
          null === (OI = this._client) || void 0 === OI || OI.capture("$feature_enrollment_update", eI)
        } catch (II) {
          this._logger.error("Failed to capture early access feature enrollment", II)
        }
      }
      getEarlyAccessFeatures(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          sI = arguments.length > 2 ? arguments[2] : void 0;
        const WI = this._prop(eI);
        !WI || RI ? this._getEarlyAccessFeatures(II, sI) : II(WI)
      }
      _getEarlyAccessFeatures(II, RI) {
        var sI = this;
        return Gs((function*() {
          const WI = sI._client;
          if (!WI) return;
          const QI = RI ? `&${RI.map((II=>`stage=${II}`)).join("&")}` : "";
          let TI;
          try {
            const II = yield WI.sendRequest(`/api/early_access_features/?token=${WI.projectToken}${QI}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!II.json) return;
            TI = II.json.earlyAccessFeatures, sI._set({
              [eI]: TI
            })
          } catch (II) {
            return void sI._logger.error("Early access feature request failed", II)
          }
          try {
            II(TI)
          } catch (II) {
            sI._logger.error("Early access feature callback failed", II)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const II = this.getFlags(),
          RI = this.getFlagVariants();
        return {
          flags: II.filter((II => RI[II])),
          flagVariants: Object.keys(RI).filter((II => RI[II])).reduce(((II, sI) => (II[sI] = RI[sI], II)), {})
        }
      }
      _fireFeatureFlagsCallbacks(II) {
        this._rebuildEventProperties();
        const {
          flags: RI,
          flagVariants: sI
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((WI => {
          try {
            WI(RI, sI, {
              errorsLoading: II
            })
          } catch (II) {
            this._logger.error("Error while running feature flags callback", II)
          }
        }))
      }
      setPersonPropertiesForFlags(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(II, RI)
      }
      _setPersonPropertiesForFlags(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const sI = this._prop("$stored_person_properties") || {},
          WI = (null == II ? void 0 : II.$set) || ((null == II ? void 0 : II.$set_once) ? {} : II),
          QI = null == II ? void 0 : II.$set_once,
          TI = {};
        if (QI)
          for (const eI in QI)({}).hasOwnProperty.call(QI, eI) && (eI in sI || (TI[eI] = QI[eI]));
        this._set({
          [qI]: bQ(bQ(bQ({}, sI), TI), WI)
        }), RI && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const sI = bQ({}, this._prop("$stored_person_properties") || {});
        II.forEach((II => {
          delete sI[II]
        })), this._set({
          [qI]: sI
        }), RI && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(qI), II && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const sI = this._prop("$stored_group_properties") || {},
          WI = bQ({}, sI);
        for (const QI of Object.keys(II)) WI[QI] = bQ(bQ({}, sI[QI]), II[QI]);
        this._set({
          [JI]: WI
        }), RI && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(II) {
        if (II) {
          const RI = this._prop("$stored_group_properties") || {};
          this._set({
            [JI]: bQ(bQ({}, RI), {}, {
              [II]: {}
            })
          })
        } else this._remove(JI)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "AI"), this._settleReloads(this._activeReloads, "AI"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const Uc = De("[FeatureFlags]");
    var Gc = class {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(II, RI)
      }
      update(II, RI) {
        this._snapshot = ((II, RI) => {
          var sI, WI, QI, TI, eI, gI, MI, OI;
          return {
            bootstrap: {
              featureFlags: null !== (sI = null === (WI = II.bootstrap) || void 0 === WI ? void 0 : WI.featureFlags) && void 0 !== sI ? sI : void 0,
              featureFlagPayloads: null !== (QI = null === (TI = II.bootstrap) || void 0 === TI ? void 0 : TI.featureFlagPayloads) && void 0 !== QI ? QI : void 0
            },
            remoteRequestsDisabled: RI,
            featureFlagsDisabled: !!II.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!II.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!II.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: II.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (eI = II.remote_config_refresh_interval_ms) && void 0 !== eI ? eI : 3e5,
            idleRefreshBackoff: ps(II.remote_config_refresh_interval_ms),
            requestTimeoutMs: II.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (gI = II.feature_flag_request_max_retries) && void 0 !== gI ? gI : 1),
            compression: II.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (MI = null !== (OI = II.evaluation_contexts) && void 0 !== OI ? OI : II.evaluation_environments) && void 0 !== MI ? MI : [],
            flagKeys: bs(II.flag_keys) ? II.flag_keys : void 0
          }
        })(II, RI), !II.evaluation_environments || II.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (Uc.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), ps(II.flag_keys) || bs(II.flag_keys) || Uc.error("Invalid flag_keys found:", II.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const uc = II => Vs(II) && ("RangeError" === II.name && 0 === II.message.indexOf("Maximum call stack size exceeded") || "InternalError" === II.name && "too much recursion" === II.message),
      Nc = De("[Error tracking]"),
      ac = "webkit-masked-url:",
      oc = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      Pc = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", ac],
      yc = ["__firefox__", "__gCrWeb"],
      hc = "Refusing to render web experiment since the viewer is a likely bot",
      Iz = {
        icontains: (II, RI) => RI.toLowerCase().indexOf(II.toLowerCase()) > -1,
        not_icontains: (II, RI) => -1 === RI.toLowerCase().indexOf(II.toLowerCase()),
        regex: (II, RI) => RA(RI, II),
        not_regex: (II, RI) => !RA(RI, II),
        exact: (II, RI) => RI === II,
        is_not: (II, RI) => RI !== II
      },
      Rz = De("[Conversations]"),
      sz = "Conversations not available yet.";

    function Wz(II, RI) {
      var sI, WI, QI, TI, eI, gI, MI;
      const OI = null !== (sI = null == II ? void 0 : II.flushIntervalMs) && void 0 !== sI ? sI : 3e3,
        lI = null !== (WI = null == II ? void 0 : II.maxBufferSize) && void 0 !== WI ? WI : 100,
        AI = (null == RI ? void 0 : RI.consoleCapture) ? void 0 : null !== (QI = null == II ? void 0 : II.maxLogsPerInterval) && void 0 !== QI ? QI : 1e3,
        cI = ps(AI) ? Math.max(lI, 2048) : Math.max(lI, AI),
        zI = bQ(bQ({}, function() {
          let II = "",
            RI = "";
          try {
            var sI;
            const WI = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              QI = null == WI || null === (sI = WI.navigator) || void 0 === sI ? void 0 : sI.userAgent;
            QI && ([II, RI] = yW(QI))
          } catch (II) {}
          return function(II, RI) {
            const sI = function(II) {
              if (II) return {}.hasOwnProperty.call(xe, II) ? xe[II] : II
            }(II);
            return bQ(bQ({}, sI ? {
              "os.name": sI
            } : {}), RI ? {
              "os.version": RI
            } : {})
          }(II, RI)
        }()), null == II ? void 0 : II.resourceAttributes);
      return {
        serviceName: null !== (TI = null !== (eI = null == zI ? void 0 : zI["service.name"]) && void 0 !== eI ? eI : null == II ? void 0 : II.serviceName) && void 0 !== TI ? TI : null == RI ? void 0 : RI.serviceNameDefault,
        serviceVersion: null !== (gI = null == zI ? void 0 : zI["service.version"]) && void 0 !== gI ? gI : null == II ? void 0 : II.serviceVersion,
        environment: null !== (MI = null == zI ? void 0 : zI["deployment.environment"]) && void 0 !== MI ? MI : null == II ? void 0 : II.environment,
        resourceAttributes: zI,
        beforeSend: null == II ? void 0 : II.beforeSend,
        flushIntervalMs: OI,
        maxBufferSize: lI,
        maxQueueSize: cI,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: OI,
        maxLogsPerInterval: AI,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const Qz = ["debug", "log", "warn", "error", "info"],
      Tz = II => {
        for (; null == II ? void 0 : II.__rrweb_original__;) II = II.__rrweb_original__;
        return II
      },
      ez = "console",
      gz = "__posthogHandledLogsRequestError",
      Mz = (II, RI) => {
        const sI = II instanceof Error ? II : new Error(RI);
        return sI[gz] = !0, sI
      },
      Oz = II => !!II && "object" == typeof II && !0 === II[gz];
    var lz = class {
      get _coreLogger() {
        var II = this;
        return bQ(bQ({}, this._logger), {}, {
          error: function() {
            for (var RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
            sI.some(Oz) || II._logger.error(...sI)
          }
        })
      }
      constructor(II, RI) {
        var sI;
        this._configSource = II, this._getSdkContext = RI, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = De("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var II, RI;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (II = this._core) || void 0 === II || II.onReconnect(), null === (RI = this._consoleCore) || void 0 === RI || RI.onReconnect())
        }, this._isLogsEnabled = !!(null === (sI = II.get()) || void 0 === sI ? void 0 : sI.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (WI) {
            this._window = void 0
          }
          this._window && (oe(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(II, RI, sI, WI) {
        this._listenForReconnect();
        const QI = Wz(this._configSource.get(), sI);
        return [new Ze(this._createHost(II, RI), QI, this._coreLogger, (() => this._getSdkContext()), (II => II()), void 0, WI), QI]
      }
      _getCore() {
        const II = this._configSource.get();
        var RI;
        return this._core && this._resolvedFrom === II || (null === (RI = this._core) || void 0 === RI || RI.reset(), this._resolvedFrom = II, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (II => {
          this._queue = II
        }))), this._core
      }
      _getConsoleCore() {
        const II = this._configSource.get();
        var RI;
        return this._consoleCore && this._consoleResolvedFrom === II || (null === (RI = this._consoleCore) || void 0 === RI || RI.reset(), this._consoleResolvedFrom = II, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (II => {
          this._consoleQueue = II
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, ez)), this._consoleCore
      }
      setup(II) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = II, this._logger = II.logger.createLogger("[logs]"), xc(II.kv.initialize(), (() => {
          this._disposed || this._finishSetup(II)
        }))
      }
      _finishSetup(II) {
        var RI;
        this._listenForReconnect(), (null === (RI = this._configSource.get()) || void 0 === RI ? void 0 : RI.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && II.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let sI = !1;
        const WI = II.onRemoteConfig((II => {
          var RI;
          sI = II.ok && !0 === (null === (RI = II.config.logs) || void 0 === RI ? void 0 : RI.captureConsoleLogs), this.onRemoteConfig(II)
        }));
        this._disposed ? WI.dispose() : (this._remoteConfigSubscription = WI, sI || this.loadIfEnabled())
      }
      dispose() {
        var II, RI, sI, WI, QI, TI, eI;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (II = this._remoteConfigSubscription) || void 0 === II || II.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (RI = this._window) || void 0 === RI || RI.removeEventListener("online", this._onReconnect), null === (sI = this._consoleLogsDispose) || void 0 === sI || sI.call(this), this._consoleLogsDispose = void 0, null === (WI = this._core) || void 0 === WI || WI.clearQueue(), null === (QI = this._consoleCore) || void 0 === QI || QI.clearQueue(), null === (TI = this._core) || void 0 === TI || TI.reset(), null === (eI = this._consoleCore) || void 0 === eI || eI.reset())
      }
      onRemoteConfig(II) {
        var RI, sI;
        if (this._disposed) return;
        const WI = II.ok ? null === (RI = II.config.logs) || void 0 === RI ? void 0 : RI.captureConsoleLogs : void 0;
        ds(WI) ? this._stopRecorderStartedByPersistedHint() : (null === (sI = this._client) || void 0 === sI || sI.kv.set(this._configSource.captureHintKey, !!WI), WI ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var II, RI, sI, WI;
        this._stopConsoleRecorder(), null === (II = this._core) || void 0 === II || II.clearQueue(), this._queue = [], null === (RI = this._core) || void 0 === RI || RI.reset(), null === (sI = this._consoleCore) || void 0 === sI || sI.clearQueue(), this._consoleQueue = [], null === (WI = this._consoleCore) || void 0 === WI || WI.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(II) {
        !this._disposed && this._client && this._getCore().captureLog(II)
      }
      captureConsoleLog(II) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(II)
      }
      captureBufferedConsoleLog(II, RI, sI) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(II, {
          context: RI,
          occurredAtMs: sI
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
        var II, RI = this;
        if (this._isRecordingConsole || !(null === (II = this._window) || void 0 === II ? void 0 : II.console)) return;
        const sI = Wz(this._configSource.get()).maxBufferSize;
        let WI = !0;
        this._consoleRecorderUnpatchers.push((() => {
          WI = !1
        }));
        for (const QI of Qz) {
          let TI;
          try {
            TI = Tz(this._window.console[QI])
          } catch (II) {
            continue
          }
          TI && this._consoleRecorderUnpatchers.push(Wc(this._window.console, QI, (II => {
            const eI = function() {
              for (var TI = arguments.length, eI = new Array(TI), gI = 0; gI < TI; gI++) eI[gI] = arguments[gI];
              try {
                WI && RI._recordConsoleEntry(QI, eI, sI)
              } catch (QI) {}
              return II.apply(RI._window.console, eI)
            };
            return eI.__rrweb_original__ = TI, eI
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(II, RI, sI) {
        var WI;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== RI.length)
          if (null === (WI = this._client) || void 0 === WI ? void 0 : WI.canCapture) {
            if (sI > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: II,
                  args: RI,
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
          trace: (II, RI) => this.captureLog({
            body: II,
            level: "trace",
            attributes: RI
          }),
          debug: (II, RI) => this.captureLog({
            body: II,
            level: "debug",
            attributes: RI
          }),
          info: (II, RI) => this.captureLog({
            body: II,
            level: "info",
            attributes: RI
          }),
          warn: (II, RI) => this.captureLog({
            body: II,
            level: "warn",
            attributes: RI
          }),
          error: (II, RI) => this.captureLog({
            body: II,
            level: "error",
            attributes: RI
          }),
          fatal: (II, RI) => this.captureLog({
            body: II,
            level: "fatal",
            attributes: RI
          })
        }), this._capture_logger
      }
      flushLogs(II) {
        this._client && (II ? this._flushViaTransport(II) : (this._core && this._core.flush().catch((II => this._logFlushError(II))), this._consoleCore && this._consoleCore.flush().catch((II => this._logFlushError(II)))))
      }
      flush() {
        var II = this;
        return Gs((function*() {
          var RI, sI;
          const WI = null === (RI = II._core) || void 0 === RI ? void 0 : RI.flush().catch((RI => II._logFlushError(RI))),
            QI = null === (sI = II._consoleCore) || void 0 === sI ? void 0 : sI.flush().catch((RI => II._logFlushError(RI)));
          yield WI, yield QI
        }))()
      }
      _logFlushError(II) {
        Oz(II) || this._logger.error("PostHog logs flush failed:", II)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const II = this._getConsoleLoader();
        if (II) {
          this._isLoading = !0;
          try {
            II(((II, RI) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (II || !RI) this._logger.error("Could not load logs script", II), this._stopConsoleRecorder();
                else {
                  const II = this._takeConsoleBuffer();
                  this._consoleLogsDispose = RI.initialize(this._client), this._isLoaded = !0, II.length > 0 && RI.replay(this._client, II)
                }
            }))
          } catch (II) {
            throw this._isLoading = !1, II
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(II, RI) {
        const sI = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !sI.canCapture
          },
          getPersistedProperty: RI => RI === Ms.LogsQueue ? II() : void 0,
          setPersistedProperty(II, sI) {
            II === Ms.LogsQueue && RI(null != sI ? sI : [])
          },
          _sendLogsBatch: II => this._sendLogsBatch(II),
          getLibraryId: () => sI.library.name,
          getLibraryVersion: () => sI.library.version
        }
      }
      _sendLogsBatch(II) {
        return new Promise((RI => {
          if (iM(this._consecutiveStatusZeroFailures, 3)) return void RI({
            kind: "fatal",
            error: Mz(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let sI = !1;
          const WI = II => {
              sI || (sI = !0, clearTimeout(QI), RI(II))
            },
            QI = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), WI({
                kind: "retry-later",
                error: Mz(void 0, "logs request timed out")
              })
            }), 9e4),
            TI = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: II,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((II => {
            var RI;
            const sI = II.statusCode;
            this._trackEndpointReachability(sI, TI), sI >= 200 && 300 > sI ? WI({
              kind: "ok"
            }) : 413 === sI ? WI({
              kind: "too-large"
            }) : 0 !== sI && 408 !== sI && 429 !== sI && 500 > sI ? WI({
              kind: "fatal",
              error: new Error(`logs request failed with status ${sI}`)
            }) : 0 === sI ? (II.error || this._logger.warn("Logs request failed before receiving an HTTP response"), WI({
              kind: "retry-later",
              error: Mz(II.error, "logs request failed before receiving an HTTP response")
            })) : WI({
              kind: "retry-later",
              error: null !== (RI = II.error) && void 0 !== RI ? RI : new Error(`logs request failed with status ${sI}`)
            })
          }), (II => {
            WI({
              kind: "retry-later",
              error: II
            })
          }))
        }))
      }
      _trackEndpointReachability(II, RI) {
        (0 !== II || RI) && (this._consecutiveStatusZeroFailures = mM(II, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(II) {
        this._queue.length > 0 && this._drainQueueViaTransport(II, this._queue, this._resolvedConfig, this._client.library.name, (II => {
          this._queue = II
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(II, this._consoleQueue, this._consoleResolvedConfig, ez, (II => {
          this._consoleQueue = II
        }))
      }
      _drainQueueViaTransport(II, RI, sI, WI, QI) {
        if (0 === RI.length) return;
        const TI = RI.map((II => II.record));
        QI([]);
        const eI = re(TI, Ke(sI, this._client.library.name, this._client.library.version), WI, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: eI,
          compression: "best-available",
          transport: II,
          timeoutMs: 6e4
        }).catch((II => this._logFlushError(II)))
      }
    };
    const Az = De("[NetworkMetrics]"),
      cz = () => {
        var II;
        return (null == oR || null === (II = oR.performance) || void 0 === II ? void 0 : II.now) ? oR.performance.now() : Date.now()
      },
      zz = {
        "http:": 80,
        "https:": 443
      },
      Jz = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      qz = (II, RI) => {
        var sI;
        const WI = String(RI);
        return {
          method: String(II).toUpperCase(),
          url: (null === (sI = DM(WI)) || void 0 === sI ? void 0 : sI.href) || WI
        }
      },
      Xz = function(II, RI, sI, WI, QI, TI) {
        let eI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var gI, MI;
          const OI = QI();
          if (!OI) return;
          const lI = sI || void 0,
            AI = cz() - WI,
            cI = DM(RI.url);
          if (cI && "http:" !== cI.protocol && "https:" !== cI.protocol) return;
          const zI = {
              url: (null == cI ? void 0 : cI.href) || RI.url,
              method: RI.method
            },
            JI = xs(OI.name) ? OI.name(zI) : vs(OI.name) ? OI.name : "http.client.request.duration";
          if (!JI) return;
          const qI = eI && !lI ? void 0 : ((II, RI) => II ? 400 > II ? void 0 : String(II) : (null == RI ? void 0 : RI.name) || "_OTHER")(lI, TI),
            XI = bQ(bQ(bQ(bQ(bQ({}, (II => {
              const RI = Jz.has(II) ? II : "_OTHER";
              return bQ({
                "http.request.method": RI
              }, "_OTHER" === RI && II !== RI ? {
                "http.request.method_original": II
              } : {})
            })(zI.method)), cI ? (II => {
              return {
                "server.address": II.hostname.startsWith("[") && II.hostname.endsWith("]") ? II.hostname.slice(1, -1) : II.hostname,
                "server.port": Number(II.port) || zz[II.protocol],
                "url.scheme": II.protocol.slice(0, -1),
                "url.template": (RI = II.pathname, RI.split("/").map((II => (II => /^\d+$/.test(II) || II.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(II))(II) ? ":id" : II)).join("/"))
              };
              var RI
            })(cI) : {}), lI ? {
              "http.response.status_code": lI
            } : {}), qI ? {
              "error.type": qI
            } : {}), null === (gI = OI.attributes) || void 0 === gI ? void 0 : gI.call(OI, zI, {
              status: lI,
              durationMs: AI
            }));
          null === (MI = II.metrics) || void 0 === MI || MI.histogram(JI, AI, {
            unit: "ms",
            attributes: XI
          })
        } catch (II) {
          Az.error("Failed to record network metric", II)
        }
      },
      wz = () => {},
      Ez = (II, RI) => xs(null == oR ? void 0 : oR.fetch) ? Wc(oR, "fetch", (sI => function() {
        for (var WI = arguments.length, QI = new Array(WI), TI = 0; TI < WI; TI++) QI[TI] = arguments[TI];
        const eI = cz(),
          gI = sI.apply(this, QI);
        if (!RI()) return gI;
        try {
          var MI, OI, lI;
          const [sI, WI] = QI, TI = qz(null !== (MI = null !== (OI = null == WI ? void 0 : WI.method) && void 0 !== OI ? OI : null == sI ? void 0 : sI.method) && void 0 !== MI ? MI : "GET", null !== (lI = null == sI ? void 0 : sI.url) && void 0 !== lI ? lI : sI);
          return gI.then((sI => (Xz(II, TI, null == sI ? void 0 : sI.status, eI, RI, void 0, !0), sI)), (sI => {
            throw Xz(II, TI, void 0, eI, RI, sI), sI
          }))
        } catch (II) {
          return Az.error("Failed to observe fetch", II), gI
        }
      })) : wz,
      kz = (II, RI) => {
        var sI;
        const WI = null == oR || null === (sI = oR.XMLHttpRequest) || void 0 === sI ? void 0 : sI.prototype;
        if (!WI) return wz;
        const QI = new WeakMap,
          TI = Wc(WI, "open", (II => function() {
            for (var RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
            try {
              (() => kl.has(this))() || QI.set(this, qz(sI[0], sI[1]))
            } catch (II) {
              Az.error("Failed to observe XHR open", II)
            }
            return II.apply(this, sI)
          })),
          eI = Wc(WI, "send", (sI => function() {
            let WI;
            try {
              const sI = QI.get(this);
              if (sI && RI()) {
                const QI = cz();
                WI = () => {
                  this.removeEventListener("loadend", WI), Xz(II, sI, this.status, QI, RI)
                }, oe(this, "loadend", WI)
              }
            } catch (II) {
              Az.error("Failed to observe XHR send", II)
            }
            try {
              for (var TI = arguments.length, eI = new Array(TI), gI = 0; gI < TI; gI++) eI[gI] = arguments[gI];
              return sI.apply(this, eI)
            } catch (II) {
              throw WI && this.removeEventListener("loadend", WI), II
            }
          }));
        return () => {
          TI(), eI()
        }
      },
      bz = new WeakMap,
      xz = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      Sz = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function Hz(II) {
      if (II) return !0 === II ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== II.intent,
        model: !1 !== II.model
      }
    }

    function pz(II, RI) {
      return {}.hasOwnProperty.call(II, RI)
    }

    function vz(II, RI) {
      const sI = Object.create(II);
      return RI && Object.defineProperty(sI, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: RI
      }), sI
    }

    function Kz(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!vs(II)) return;
      const WI = II.trim();
      return WI ? (sI ? function(II, RI) {
        return function(II) {
          return II.length >= 10240 && (jT.test(II) || function(II) {
            const RI = LT.exec(II);
            if (!RI) return !1;
            let sI;
            try {
              sI = decodeURIComponent(II.slice(RI[0].length))
            } catch (II) {
              return !1
            }
            return CT.test(sI.replace(/[\r\n]/g, ""))
          }(II) || ZT.test(II) && nT.test(II))
        }(II) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(II, RI, sI) {
          const WI = 4 * sI.maxStringLength;
          if (II.length > WI) {
            const QI = RI(II.slice(0, function(II, RI) {
              let sI = RI;
              for (; sI > 0 && !VT.test(II[sI - 1]);) sI--;
              return sI
            }(II, WI)));
            if (QI.length >= 2 * sI.maxStringLength) return QI + sI.truncationSuffix
          }
          return RI(II)
        }(II, (II => function(II) {
          return Oe(II, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(II) {
          let RI = II.replace(GT, " ");
          return RI = RI.replace(uT, dT), RI = RI.replace(NT, dT), RI = RI.replace(aT, `$1${dT}`), RI = RI.replace(PT, ce), RI = RI.replace(oT, dT), RI = RI.replace(hT, `$1${dT}`), RI = RI.replace(Ie, `$1${dT}`), RI
        }(le(II)))), RI)
      }(WI, Sz) : WI).slice(0, RI) : void 0
    }

    function rz(II) {
      try {
        return Ss(II) && !0 === II.isError
      } catch (II) {
        return !1
      }
    }
    const dz = {
        featureFlags: class extends Yc {
          constructor(II) {
            const RI = new Gc(II.config, II._shouldDisableFlags());
            super(RI), this.name = kA, this._instance = II, this._mutableConfigSource = RI
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(II, RI) {
            this._mutableConfigSource.update(II, RI), this._onConfigUpdated()
          }
        }
      },
      jz = {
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
            var II, RI;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (II = null === (RI = this._lazyLoadedSessionRecording) || void 0 === RI ? void 0 : RI.status) && void 0 !== II ? II : this._recordingStatus
          }
          constructor(II) {
            if (this._instance = II, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = lc, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var II, RI;
                if (!(null == hR ? void 0 : hR.visibilityState) || "visible" === hR.visibilityState) return !0;
                const sI = null == oR || null === (II = oR.performance) || void 0 === II || null === (RI = II.getEntriesByType) || void 0 === RI ? void 0 : RI.call(II, "visibility-state");
                return !(null == sI ? void 0 : sI.length) || sI.some((II => "visible" === II.name))
              })(), this._onVisibilityChange = () => {
                var II, RI;
                "visible" === (null == hR ? void 0 : hR.visibilityState) && (this._documentWasEverVisible = !0, null === (II = this._lazyLoadedSessionRecording) || void 0 === II || null === (RI = II.setDocumentWasEverVisible) || void 0 === RI || RI.call(II, !0))
              }, !this._instance.sessionManager) throw cc.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == hR ? void 0 : hR.addEventListener) && oe(hR, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: II = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var RI;
            this._sessionRecordingDisposed = !0, null == hR || null === (RI = hR.removeEventListener) || void 0 === RI || RI.call(hR, "visibilitychange", this._onVisibilityChange), II ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var II;
            const RI = !!(null === (II = this._instance.get_property("$session_recording_remote_config")) || void 0 === II ? void 0 : II.enabled),
              sI = !this._config.disable_session_recording,
              WI = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return oR && RI && sI && !WI
          }
          startIfEnabledOrStop(II) {
            var RI;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (RI = this._lazyLoadedSessionRecording) || void 0 === RI ? void 0 : RI.isStarted)) return;
            const sI = !ps(Object.assign) && !ps(Array.from);
            this._isRecordingEnabled && sI ? (this._lazyLoadAndStart(II), cc.info("starting")) : (this._recordingStatus = lc, this.stopRecording())
          }
          _lazyLoadAndStart(II) {
            var RI, sI;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = Ac), (null == gs || null === (RI = gs.__PosthogExtensions__) || void 0 === RI || null === (RI = RI.rrweb) || void 0 === RI ? void 0 : RI.record) && (null === (sI = gs.__PosthogExtensions__) || void 0 === sI ? void 0 : sI.initSessionRecording)) this._onScriptLoaded(II);
              else {
                var WI, QI;
                const RI = this._instance.sessionManager;
                null === (WI = gs.__PosthogExtensions__) || void 0 === WI || null === (QI = WI.loadExternalDependency) || void 0 === QI || QI.call(WI, this._instance, this._scriptName, (sI => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === RI) return sI ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), cc.error("could not load recorder", sI)) : void this._onScriptLoaded(II);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var II, RI;
            null === (II = this._persistFlagsOnSessionListener) || void 0 === II || II.call(this), this._persistFlagsOnSessionListener = void 0, null === (RI = this._lazyLoadedSessionRecording) || void 0 === RI || RI.stop()
          }
          _discardRecording() {
            let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var RI, sI;
            null === (RI = this._persistFlagsOnSessionListener) || void 0 === RI || RI.call(this), this._persistFlagsOnSessionListener = void 0, null === (sI = this._lazyLoadedSessionRecording) || void 0 === sI || sI.discard({
              discardProducerEvents: II
            })
          }
          _resetSampling() {
            var II, RI;
            null === (II = this._persistence) || void 0 === II || II.unregister("$session_is_sampled"), null === (RI = this._persistence) || void 0 === RI || RI.unregister("$replay_sample_rate")
          }
          _validateSampleRate(II, RI) {
            if (ds(II)) return null;
            const sI = ns(II) ? II : parseFloat(II);
            return "number" != typeof(WI = sI) || !Number.isFinite(WI) || 0 > WI || WI > 1 ? (cc.warn(`${RI} must be between 0 and 1. Ignoring invalid value:`, II), null) : sI;
            var WI
          }
          _persistRemoteConfig(II) {
            if (this._persistence) {
              var RI, sI;
              const WI = this._persistence,
                QI = () => {
                  var RI;
                  const sI = !1 === II.sessionRecording ? void 0 : II.sessionRecording,
                    QI = this._validateSampleRate(null === (RI = this._config.session_recording) || void 0 === RI ? void 0 : RI.sampleRate, "session_recording.sampleRate"),
                    TI = this._validateSampleRate(null == sI ? void 0 : sI.sampleRate, "remote config sampleRate"),
                    eI = null != QI ? QI : TI;
                  ds(eI) && this._resetSampling();
                  const gI = null == sI ? void 0 : sI.minimumDurationMilliseconds;
                  WI.register({
                    [UI]: bQ(bQ({
                      cache_timestamp: Date.now(),
                      enabled: !!sI
                    }, sI), {}, {
                      networkPayloadCapture: bQ({
                        capturePerformance: II.capturePerformance
                      }, null == sI ? void 0 : sI.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == sI ? void 0 : sI.recordCanvas,
                        fps: null == sI ? void 0 : sI.canvasFps,
                        quality: null == sI ? void 0 : sI.canvasQuality
                      },
                      sampleRate: eI,
                      minimumDurationMilliseconds: ps(gI) ? null : gI,
                      endpoint: null == sI ? void 0 : sI.endpoint,
                      triggerMatchType: null == sI ? void 0 : sI.triggerMatchType,
                      masking: null == sI ? void 0 : sI.masking,
                      urlTriggers: null == sI ? void 0 : sI.urlTriggers,
                      version: null == sI ? void 0 : sI.version,
                      triggerGroups: null == sI ? void 0 : sI.triggerGroups
                    })
                  })
                };
              QI(), null === (RI = this._persistFlagsOnSessionListener) || void 0 === RI || RI.call(this), this._persistFlagsOnSessionListener = null === (sI = this._instance.sessionManager) || void 0 === sI ? void 0 : sI.onSessionId(QI)
            }
          }
          onRemoteConfig(II) {
            const RI = II.ok ? II.config : void 0;
            return RI && "sessionRecording" in RI ? !1 === RI.sessionRecording ? (this._persistRemoteConfig(RI), void this._discardRecording()) : (this._persistRemoteConfig(RI), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [nR]: !0
            }), cc.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(II) {
            let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var sI;
            (null === (sI = this._lazyLoadedSessionRecording) || void 0 === sI ? void 0 : sI.log) ? this._lazyLoadedSessionRecording.log(II, RI): cc.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var II, RI;
            const sI = null === (II = this._instance) || void 0 === II || null === (II = II.persistence) || void 0 === II ? void 0 : II.get_property(UI);
            return (null == sI || null === (RI = sI.scriptConfig) || void 0 === RI ? void 0 : RI.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const II = this._instance.get_property(UI);
            if (!II) return !1;
            let RI;
            try {
              RI = "object" == typeof II ? II : JSON.parse(II)
            } catch (II) {
              return cc.warn("persisted remote config for session recording is invalid and will be ignored", II), !1
            }
            return !ds(RI.cache_timestamp) && 36e5 >= Date.now() - RI.cache_timestamp
          }
          _onScriptLoaded(II) {
            var RI, sI, WI;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (RI = gs.__PosthogExtensions__) || void 0 === RI ? void 0 : RI.initSessionRecording)) return cc.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [jR]: !0
              });
              var QI;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (QI = gs.__PosthogExtensions__) || void 0 === QI ? void 0 : QI.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", cc.info("persisted remote config is stale, requesting fresh config before starting"), void new DO(this._instance).load()
              }
              this._recordingStatus = Ac, null === (sI = (WI = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === sI || sI.call(WI, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(II)
            } else this._recordingStatus = lc
          }
          onRRwebEmit(II) {
            var RI, sI;
            null === (RI = this._lazyLoadedSessionRecording) || void 0 === RI || null === (sI = RI.onRRwebEmit) || void 0 === sI || sI.call(RI, II)
          }
          overrideLinkedFlag() {
            var II, RI;
            this._lazyLoadedSessionRecording || null === (RI = this._persistence) || void 0 === RI || RI.register({
              $replay_override_linked_flag: !0
            }), null === (II = this._lazyLoadedSessionRecording) || void 0 === II || II.overrideLinkedFlag()
          }
          overrideSampling() {
            var II, RI;
            this._lazyLoadedSessionRecording || null === (RI = this._persistence) || void 0 === RI || RI.register({
              $replay_override_sampling: !0
            }), null === (II = this._lazyLoadedSessionRecording) || void 0 === II || II.overrideSampling()
          }
          overrideTrigger(II) {
            var RI, sI;
            this._lazyLoadedSessionRecording || null === (sI = this._persistence) || void 0 === sI || sI.register({
              ["url" === II ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (RI = this._lazyLoadedSessionRecording) || void 0 === RI || RI.overrideTrigger(II)
          }
          get sdkDebugProperties() {
            var II;
            const RI = {};
            for (const WI of zc) {
              var sI;
              const II = null === (sI = this._instance.sessionPersistence) || void 0 === sI ? void 0 : sI.get_property(WI);
              ps(II) || (RI[WI] = II)
            }
            return bQ(bQ({}, RI), (null === (II = this._lazyLoadedSessionRecording) || void 0 === II ? void 0 : II.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(II, RI) {
            var sI;
            return !!(null === (sI = this._lazyLoadedSessionRecording) || void 0 === sI ? void 0 : sI.tryAddCustomEvent(II, RI))
          }
          flushBeforeIdentityReset() {
            var II, RI;
            null === (II = this._lazyLoadedSessionRecording) || void 0 === II || null === (RI = II.flushBeforeIdentityReset) || void 0 === RI || RI.call(II)
          }
        }
      },
      nz = {
        autocapture: class extends yA {
          constructor(II) {
            super(new hA(II)), this.instance = II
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
            this.isEnabled && (Ve.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, Ve.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            oR && oR.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(II) {
            var RI;
            if (!oR || (null === (RI = oR.history[II]) || void 0 === RI ? void 0 : RI.__posthog_wrapped__)) return;
            const sI = this;
            Wc(oR.history, II, (RI => function(WI, QI, TI) {
              var eI;
              sI._isUrlChanging(TI) && sI._flushPendingPageview(), RI.call(this, WI, QI, TI), sI._capturePageview(II, !sI._isFlushingPageview && "popstate" !== (null == oR || null === (eI = oR.event) || void 0 === eI ? void 0 : eI.type))
            }))
          }
          _getCurrentLocation() {
            const II = null == oR ? void 0 : oR.location;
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
            } : Ss(II) ? II : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(II) {
            const RI = this._getCaptureOptions(),
              sI = this._lastLocation;
            return !(!sI || !(RI.path && II.pathname !== sI.pathname || RI.search && II.search !== sI.search || this._shouldCaptureHashChanges(RI) && II.hash !== sI.hash))
          }
          _capturePageview(II) {
            let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              RI || this._flushPendingPageview();
              const sI = this._getCurrentLocation();
              if (!sI) return;
              if (this._hasLocationChanged(sI)) {
                const sI = () => this._instance.capture(GR, {
                  navigation_type: II
                });
                RI ? (this._pendingPageview = sI, Promise.resolve().then((() => this._flushPendingPageview()))) : sI()
              }
              this._lastLocation = sI
            } catch (RI) {
              Ve.error(`Error capturing ${II} pageview`, RI)
            }
          }
          _isUrlChanging(II) {
            var RI, sI;
            return !(ds(II) || !oR) && (null === (RI = DM(String(II))) || void 0 === RI ? void 0 : RI.href) !== (null === (sI = oR.location) || void 0 === sI ? void 0 : sI.href)
          }
          _flushPendingPageview() {
            const II = this._pendingPageview;
            if (II) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                II()
              } catch (II) {
                Ve.error("Error capturing deferred pageview", II)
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
            oe(oR, "popstate", II), this._popstateListener = () => {
              oR && oR.removeEventListener("popstate", II)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const II = () => {
              this._capturePageview("hashchange")
            };
            oe(oR, "hashchange", II), this._hashchangeListener = () => {
              oR && oR.removeEventListener("hashchange", II)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(II) {
            var RI;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = II, this._enabledServerSide = !!(null === (RI = this.instance.persistence) || void 0 === RI ? void 0 : RI.props[FI]), this.rageclicks = new uA(II.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let II = 5e3;
            return Ss(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (II = this._config.capture_heatmaps.flush_interval_milliseconds), II
          }
          get isEnabled() {
            return ds(this._config.capture_heatmaps) ? ds(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              Jc.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var II;
              clearInterval(null !== (II = this._flushInterval) && void 0 !== II ? II : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(II) {
            if (!II.ok) return;
            const RI = II.config;
            if (!("heatmaps" in RI)) return;
            const sI = !!RI.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [FI]: sI
            }), this._enabledServerSide = sI, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const II = this._buffer;
            return this._buffer = void 0, II
          }
          _onDeadClick(II) {
            qc(II.originalEvent) && this._onClick(II.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == hR ? void 0 : hR.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            oR && hR && (this._flushHandler = this._flush.bind(this), oe(oR, UR, this._flushHandler), this._onClickHandler = II => this._onClick(II || (null == oR ? void 0 : oR.event)), oe(hR, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = II => this._onMouseMove(II || (null == oR ? void 0 : oR.event)), oe(hR, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new SM(this.instance, bM, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), oe(hR, xI, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var II;
            oR && hR && (this._flushHandler && oR.removeEventListener(UR, this._flushHandler), this._onClickHandler && hR.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && hR.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && hR.removeEventListener(xI, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (II = this._deadClicksCapture) || void 0 === II || II.stop(), this._initialized = !1)
          }
          _getProperties(II, RI) {
            const sI = this.instance.scrollManager.scrollY(),
              WI = this.instance.scrollManager.scrollX(),
              QI = this.instance.scrollManager.scrollElement(),
              TI = function(II, RI, sI) {
                let WI = II;
                for (; WI && jg(WI) && !ng(WI, "body");) {
                  if (WI === sI) return !1;
                  let gI;
                  try {
                    var QI, TI, eI;
                    gI = null === (QI = null !== (TI = null === (eI = WI.ownerDocument) || void 0 === eI ? void 0 : eI.defaultView) && void 0 !== TI ? TI : oR) || void 0 === QI ? void 0 : QI.getComputedStyle(WI).position
                  } catch (II) {
                    return !1
                  }
                  if (cs(RI, gI)) return !0;
                  WI = Yg(WI)
                }
                return !1
              }(Dg(II), ["fixed", "sticky"], QI);
            return {
              x: II.clientX + (TI ? 0 : WI),
              y: II.clientY + (TI ? 0 : sI),
              target_fixed: TI,
              type: RI
            }
          }
          _onClick(II) {
            let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var sI;
            if (dg(II.target) || !qc(II)) return;
            const WI = this._getProperties(II, RI);
            (null === (sI = this.rageclicks) || void 0 === sI ? void 0 : sI.isRageClick(II.clientX, II.clientY, (new Date).getTime())) && sM(Dg(II), this.instance.config.rageclick) && this._capture(bQ(bQ({}, WI), {}, {
              type: "rageclick"
            })), this._capture(WI)
          }
          _onMouseMove(II) {
            !dg(II.target) && qc(II) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(II, "mousemove"))
            }), 500))
          }
          _capture(II) {
            if (!oR) return;
            const RI = this._config.disable_capture_url_hashes ? cQ(oR.location.href) : oR.location.href,
              sI = this._config.custom_personal_data_properties,
              WI = this._config.mask_personal_data_properties ? [...YM, ...sI || []] : [],
              QI = tM(RI, WI, GM);
            this._buffer = this._buffer || {}, this._buffer[QI] || (this._buffer[QI] = []), this._buffer[QI].push(II)
          }
          _flush() {
            this._buffer && !Hs(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: SM,
        webVitalsAutocapture: class {
          constructor(II) {
            var RI;
            this._instance = II, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", bQ({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((II, RI) => bQ(bQ({}, II), {}, {
                [`$web_vitals_${RI.name}_event`]: bQ({}, RI),
                [`$web_vitals_${RI.name}_value`]: RI.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = II => {
              var RI;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, ds(null == II ? void 0 : II.name) || ds(null == II ? void 0 : II.value)) return void Tc.error("Invalid metric received", II);
              const sI = "string" == typeof II.navigationURL ? II.navigationURL : void 0,
                WI = this._maskedURL(sI);
              if (ps(WI)) return;
              const QI = ns(II.navigationId) || "string" == typeof II.navigationId ? `navigation:${II.navigationId}` : `url:${WI}`;
              if (this._maxAllowedValue && II.value >= this._maxAllowedValue) return void Tc.error("Ignoring metric with value >= " + this._maxAllowedValue, II);
              this._buffer.navigationKey !== QI && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), ps(this._buffer.navigationKey) && (this._buffer.navigationKey = QI, this._buffer.url = WI), this._buffer.firstMetricTimestamp = ps(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const TI = null === (RI = this._instance.sessionManager) || void 0 === RI ? void 0 : RI.checkAndGetSessionAndWindowId(!0),
                eI = bQ(bQ(bQ({}, II), sI ? {
                  navigationURL: WI
                } : {}), {}, {
                  $current_url: WI,
                  timestamp: Date.now()
                });
              if (delete eI.entries, Ss(II.attribution) && this.attributionMetrics.indexOf(II.name) > -1) {
                const RI = {};
                for (const sI of Oc) {
                  const WI = "url" === sI && "string" == typeof II.attribution[sI] ? this._maskedURL(II.attribution[sI]) : II.attribution[sI];
                  ps(WI) || (RI[sI] = WI)
                }
                eI.attribution = RI
              } else delete eI.attribution;
              ps(TI) || (eI.$session_id = TI.sessionId, eI.$window_id = TI.windowId), this._buffer.metrics.push(eI), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let II, RI, sI, WI, QI = !1;
              const TI = gs.__PosthogExtensions__,
                eI = null == TI ? void 0 : TI.postHogWebVitalsCallbacksByFlavor,
                gI = (null == eI ? void 0 : eI[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && ps(eI) ? null == TI ? void 0 : TI.postHogWebVitalsCallbacks : void 0);
              if (!ps(gI)) {
                const TI = gI.withoutAttribution,
                  eI = this.attributionMetrics;
                QI = !ps(TI), II = eI.indexOf("LCP") > -1 ? gI.onLCP : (null == TI ? void 0 : TI.onLCP) || gI.onLCP, RI = eI.indexOf("CLS") > -1 ? gI.onCLS : (null == TI ? void 0 : TI.onCLS) || gI.onCLS, sI = eI.indexOf("FCP") > -1 ? gI.onFCP : (null == TI ? void 0 : TI.onFCP) || gI.onFCP, WI = eI.indexOf("INP") > -1 ? gI.onINP : (null == TI ? void 0 : TI.onINP) || gI.onINP
              }
              if (!(II && RI && sI && WI)) return void Tc.error("web vitals callbacks not loaded - not starting");
              const MI = {
                  reportSoftNavs: this.useSoftNavs
                },
                OI = QI && this.attributionMetrics.indexOf("INP") > -1 ? bQ(bQ({}, MI), {}, {
                  includeProcessedEventEntries: !1
                }) : MI;
              this.allowedMetrics.indexOf("LCP") > -1 && II(this._addToBuffer.bind(this), MI), this.allowedMetrics.indexOf("CLS") > -1 && RI(this._addToBuffer.bind(this), MI), this.allowedMetrics.indexOf("FCP") > -1 && sI(this._addToBuffer.bind(this), MI), this.allowedMetrics.indexOf("INP") > -1 && WI(this._addToBuffer.bind(this), OI), this._initialized = !0
            }, this._enabledServerSide = !!(null === (RI = this._instance.persistence) || void 0 === RI ? void 0 : RI.props[DI]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var II, RI;
            const sI = Ss(this._perfConfig) ? null === (II = this._perfConfig) || void 0 === II ? void 0 : II.web_vitals_allowed_metrics : void 0;
            return ds(sI) ? (null === (RI = this._instance.persistence) || void 0 === RI ? void 0 : RI.props.$web_vitals_allowed_metrics) || gc : sI
          }
          get flushToCaptureTimeoutMs() {
            return (Ss(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const II = Ss(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return Ls(II) ? II ? gc : [] : bs(II) ? II : Mc
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const II = Ss(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != II && II
          }
          get _maxAllowedValue() {
            const II = Ss(this._perfConfig) && ns(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : ec;
            return II > 0 && 6e4 >= II ? ec : II
          }
          get isEnabled() {
            const II = null == Is ? void 0 : Is.protocol;
            if ("http:" !== II && "https:" !== II) return Tc.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const RI = Ss(this._perfConfig) ? this._perfConfig.web_vitals : Ls(this._perfConfig) ? this._perfConfig : void 0;
            return Ls(RI) ? RI : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (Tc.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(II) {
            if (!II.ok) return;
            const RI = II.config;
            if (!("capturePerformance" in RI)) return;
            const sI = Ss(RI.capturePerformance) && !!RI.capturePerformance.web_vitals,
              WI = Ss(RI.capturePerformance) ? RI.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [DI]: sI
            }), this._instance.persistence.register({
              [YI]: WI
            })), this._enabledServerSide = sI, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(II) {
            var RI;
            const sI = gs.__PosthogExtensions__,
              WI = this._callbackFlavor,
              QI = null == sI ? void 0 : sI.postHogWebVitalsCallbacksByFlavor;
            (null == QI ? void 0 : QI[WI]) || "web-vitals" === WI && ps(QI) && (null == sI ? void 0 : sI.postHogWebVitalsCallbacks) ? II() : null == sI || null === (RI = sI.loadExternalDependency) || void 0 === RI || RI.call(sI, this._instance, WI, (RI => {
              RI ? Tc.error("failed to load script", RI) : II()
            }))
          }
          _maskedURL(II) {
            const RI = II || (null == oR ? void 0 : oR.location.href);
            if (!RI) return void Tc.error("Could not determine current URL");
            const sI = this._instance.config.disable_capture_url_hashes ? cQ(RI) : RI,
              WI = this._instance.config.custom_personal_data_properties,
              QI = this._instance.config.mask_personal_data_properties ? [...YM, ...WI || []] : [];
            return tM(sI, QI, GM)
          }
        }
      },
      Zz = {
        exceptionObserver: class {
          constructor(II) {
            var RI;
            this._startCapturing = () => {
              var II;
              if (!oR || !this.isEnabled || !(null === (II = gs.__PosthogExtensions__) || void 0 === II ? void 0 : II.errorWrappingFunctions)) return;
              const RI = gs.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                sI = gs.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                WI = gs.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = RI(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = sI(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = WI(this.captureException.bind(this)))
              } catch (II) {
                Ic.error("failed to start", II), this._stopCapturing()
              }
            }, this._instance = II, this._remoteEnabled = !!(null === (RI = this._instance.persistence) || void 0 === RI ? void 0 : RI.props[iI]), this._rateLimiter = new Ps(bQ(bQ({}, function() {
              let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var RI, sI, WI, QI;
              return {
                refillRate: null !== (RI = null !== (sI = II.exceptionRateLimiterRefillRate) && void 0 !== sI ? sI : II.__exceptionRateLimiterRefillRate) && void 0 !== RI ? RI : 1,
                bucketSize: null !== (WI = null !== (QI = II.exceptionRateLimiterBucketSize) && void 0 !== QI ? QI : II.__exceptionRateLimiterBucketSize) && void 0 !== WI ? WI : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: Ic
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const II = this._instance.config.capture_exceptions;
            let RI = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return Ss(II) ? RI = bQ(bQ({}, RI), II) : (ps(II) ? this._remoteEnabled : II) && (RI = bQ(bQ({}, RI), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), RI
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (Ic.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(II) {
            var RI, sI, WI;
            (null === (RI = gs.__PosthogExtensions__) || void 0 === RI ? void 0 : RI.errorWrappingFunctions) ? II(): null === (sI = gs.__PosthogExtensions__) || void 0 === sI || null === (WI = sI.loadExternalDependency) || void 0 === WI || WI.call(sI, this._instance, "exception-autocapture", (RI => {
              if (RI) return Ic.error("failed to load script", RI);
              II()
            }))
          }
          _stopCapturing() {
            var II, RI, sI;
            null === (II = this._unwrapOnError) || void 0 === II || II.call(this), this._unwrapOnError = void 0, null === (RI = this._unwrapUnhandledRejection) || void 0 === RI || RI.call(this), this._unwrapUnhandledRejection = void 0, null === (sI = this._unwrapConsoleError) || void 0 === sI || sI.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(II) {
            if (!II.ok) return;
            const RI = II.config;
            "autocaptureExceptions" in RI && (this._remoteEnabled = !!RI.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [iI]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(II) {
            try {
              var RI, sI, WI;
              const QI = null !== (RI = null == II || null === (sI = II.$exception_list) || void 0 === sI || null === (sI = sI[0]) || void 0 === sI ? void 0 : sI.type) && void 0 !== RI ? RI : "Exception";
              if (this._rateLimiter.consumeRateLimit(QI)) return void Ic.info("Skipping exception capture because of client rate limiting.", {
                exception: QI
              });
              null === (WI = this._instance.exceptions) || void 0 === WI || WI.sendExceptionEvent(II)
            } catch (II) {}
          }
        },
        exceptions: class {
          constructor(II) {
            var RI, sI;
            this._suppressionRules = [], this._errorPropertiesBuilder = new rQ([new oQ, new eT, new yQ, new PQ, new QT, new WT, new IT, new TT], function(II) {
              for (var RI = arguments.length, sI = new Array(RI > 1 ? RI - 1 : 0), WI = 1; WI < RI; WI++) sI[WI - 1] = arguments[WI];
              return function(RI) {
                let WI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const QI = [],
                  TI = RI.split("\n"),
                  eI = Math.min(TI.length, WI + 1e3),
                  gI = [];
                for (let lI = WI; eI > lI; lI++) {
                  const RI = TI[lI];
                  if (RI.length > 1024) continue;
                  const WI = tQ.test(RI) ? RI.replace(tQ, "$1") : RI;
                  if (!WI.match(/\S*Error: /)) {
                    for (const RI of sI) {
                      const sI = RI(WI, II);
                      if (sI) {
                        QI.push(sI);
                        const II = YQ(QI);
                        if (II) {
                          for (let RI = gI.length - 1; RI >= 0; RI--) {
                            const sI = gI[RI];
                            if (II.start >= sI.start + sI.length) break;
                            gI.pop()
                          }
                          gI.push(II)
                        }
                        break
                      }
                    }
                    if (NQ(QI, gI) >= 50) break
                  }
                }
                const MI = [...gI].sort(((II, RI) => RI.start - II.start)),
                  OI = MI[MI.length - 1];
                if (OI) {
                  const II = GQ(QI, OI);
                  QI.splice(OI.start - II, II);
                  for (const RI of MI) RI.start -= II
                }
                for (const II of MI) UQ(QI, II);
                return gI.some((II => 0 === II.start && QI.length === II.length)) && function(II) {
                    const RI = II.map((II => `${II.function}|${II.filename}|${II.lineno}|${II.colno}|${II.module}`));
                    let sI = 0;
                    for (let WI = 1; RI.length > WI; WI++) aQ(RI, WI, sI) && (sI = WI);
                    II.push(...II.splice(0, sI))
                  }(QI),
                  function(II) {
                    if (!II.length) return [];
                    const RI = Array.from(II);
                    return RI.reverse(), RI.slice(0, 50).map((II => {
                      return bQ(bQ({}, II), {}, {
                        filename: II.filename || (sI = RI, sI[sI.length - 1] || {}).filename,
                        function: II.function || "?"
                      });
                      var sI
                    }))
                  }(QI)
              }
            }("web:javascript", mQ, BQ)), this._instance = II, this._suppressionRules = null !== (RI = null === (sI = this._instance.persistence) || void 0 === sI ? void 0 : sI.get_property("$error_tracking_suppression_rules")) && void 0 !== RI ? RI : [], this._exceptionStepsConfig = AT(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new cT(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = AT(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(II) {
            var RI, sI, WI;
            if (!II.ok) return;
            const QI = II.config;
            if (!("errorTracking" in QI)) return;
            const TI = null !== (RI = null === (sI = QI.errorTracking) || void 0 === sI ? void 0 : sI.suppressionRules) && void 0 !== RI ? RI : [],
              eI = null === (WI = QI.errorTracking) || void 0 === WI ? void 0 : WI.captureExtensionExceptions;
            this._suppressionRules = TI, this._instance.persistence && this._instance.persistence.register({
              [mI]: this._suppressionRules,
              [VI]: eI
            })
          }
          get _captureExtensionExceptions() {
            var II;
            const RI = !!this._instance.get_property(VI),
              sI = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (II = null != sI ? sI : RI) && void 0 !== II && II
          }
          buildProperties(II, RI) {
            return this._errorPropertiesBuilder.buildFromUnknown(II, {
              syntheticException: null == RI ? void 0 : RI.syntheticException,
              mechanism: {
                handled: null == RI ? void 0 : RI.handled
              }
            })
          }
          addExceptionStep(II, RI) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!vs(II) || 0 === II.trim().length) return void Nc.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: sI,
                droppedKeys: WI
              } = function(II) {
                if (!II) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const RI = [];
                return {
                  sanitizedProperties: Object.keys(II).reduce(((sI, WI) => OT.has(WI) ? (RI.push(WI), sI) : (sI[WI] = II[WI], sI)), {}),
                  droppedKeys: RI
                }
              }(this._coerceExceptionStepProperties(RI));
              WI.length > 0 && Nc.warn("Ignoring reserved exception step fields", {
                droppedKeys: WI
              }), this._exceptionStepsBuffer.add(bQ({
                [gT]: II,
                [MT]: (new Date).toISOString()
              }, sI))
            } catch (II) {
              Nc.error("Failed to add exception step. Ignoring breadcrumb.", II)
            }
          }
          sendExceptionEvent(II) {
            try {
              const RI = II.$exception_list;
              if (this._isExceptionList(RI)) {
                if (this._matchesSuppressionRule(RI)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void Nc.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(RI)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void Nc.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(RI)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void Nc.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(RI)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void Nc.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const sI = this._exceptionStepsConfig.enabled && ds(II.$exception_steps) ? this._addBufferedExceptionSteps(II) : II,
                WI = function() {
                  if ("u" > typeof process) {
                    var II;
                    const RI = null === (II = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === II ? void 0 : II.trim();
                    if (RI) return RI
                  }
                  const RI = globalThis._posthogReleaseId;
                  return "string" == typeof RI && RI.length > 0 ? RI : void 0
                }();
              WI && (sI.$release_id = WI);
              try {
                const II = this._instance.capture("$exception", sI, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return II && this._exceptionStepsBuffer.clear(), II
              } catch (II) {
                return uc(II) || Nc.error("Failed to capture exception event. Dropping this exception.", II), void this._exceptionStepsBuffer.clear()
              }
            } catch (II) {
              return void(uc(II) || Nc.error("Failed to process exception event. Ignoring this exception.", II))
            }
          }
          _addBufferedExceptionSteps(II) {
            try {
              const RI = this._exceptionStepsBuffer.getAttachable();
              return 0 === RI.length ? II : bQ(bQ({}, II), {}, {
                $exception_steps: RI
              })
            } catch (QI) {
              return Nc.error("Failed to read buffered exception steps. Capturing exception without steps.", QI), II
            }
          }
          _addDroppedExceptionStep(II) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [gT]: II,
              [MT]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(II) {
            return Ss(II) ? bQ({}, II) : {}
          }
          _getExceptionStepsConfig() {
            var II, RI;
            return null !== (II = null === (RI = this._instance.config.error_tracking) || void 0 === RI ? void 0 : RI.exception_steps) && void 0 !== II ? II : {}
          }
          _matchesSuppressionRule(II) {
            if (0 === II.length) return !1;
            try {
              const RI = II.reduce(((II, RI) => {
                let {
                  type: sI,
                  value: WI
                } = RI;
                return vs(sI) && sI.length > 0 && II.$exception_types.push(sI), vs(WI) && WI.length > 0 && II.$exception_values.push(WI), II
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((II => {
                const sI = II.values.map((II => {
                  const sI = WA[II.operator],
                    WI = RI[II.key];
                  if (!sI || !WI) return !1;
                  const QI = bs(II.value) ? II.value : [II.value];
                  return QI.length > 0 && sI(QI, WI)
                }));
                return "OR" === II.type ? sI.some(Boolean) : sI.every(Boolean)
              }))
            } catch (II) {
              return Nc.warn("Failed to evaluate suppression rules. Capturing the exception.", II), !1
            }
          }
          _isExtensionException(II) {
            const RI = II.flatMap((II => {
                var RI, sI;
                return null !== (RI = null === (sI = II.stacktrace) || void 0 === sI ? void 0 : sI.frames) && void 0 !== RI ? RI : []
              })),
              sI = RI.filter((II => {
                let {
                  filename: RI
                } = II;
                return !!RI && Pc.some((II => RI.startsWith(II)))
              }));
            return 0 !== sI.length && (!sI.every((II => {
              let {
                filename: RI
              } = II;
              return !!RI && RI.startsWith(ac)
            })) || II.some((II => {
              let {
                type: RI,
                value: sI
              } = II;
              return "NoResponse" === RI || vs(sI) && oc.some((II => {
                let {
                  value: RI,
                  exact: WI
                } = II;
                return WI ? sI === RI : sI.includes(RI)
              }))
            })) && !RI.some((II => {
              let {
                in_app: RI,
                filename: sI
              } = II;
              return RI && !(null == sI ? void 0 : sI.startsWith(ac))
            })))
          }
          _isInjectedBrowserScriptException(II) {
            return II.some((II => {
              let {
                value: RI
              } = II;
              return vs(RI) && yc.some((II => RI.includes(II)))
            }))
          }
          _isPostHogException(II) {
            if (II.length > 0) {
              var RI, sI, WI, QI;
              const TI = null !== (RI = null === (sI = II[0].stacktrace) || void 0 === sI ? void 0 : sI.frames) && void 0 !== RI ? RI : [],
                eI = TI[TI.length - 1];
              return null !== (WI = null == eI || null === (QI = eI.filename) || void 0 === QI ? void 0 : QI.includes("posthog.com/static")) && void 0 !== WI && WI
            }
            return !1
          }
          _isExceptionList(II) {
            return !ds(II) && bs(II)
          }
        }
      },
      Lz = bQ({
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
            const RI = II.config;
            if ("productTours" in RI) {
              var sI, WI;
              if (this._persistence && this._persistence.register({
                  [tI]: !!RI.productTours
                }), !wc(this._instance)) return !this._productTourManager && ds(null === (sI = this._persistence) || void 0 === sI ? void 0 : sI.props.ph_product_tours) || Xc.info("product tours disabled; stopping and clearing cached tours"), null === (WI = this._productTourManager) || void 0 === WI || WI.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && wc(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(II) {
            var RI, sI, WI;
            (null === (RI = gs.__PosthogExtensions__) || void 0 === RI ? void 0 : RI.generateProductTours) ? II(): null === (sI = gs.__PosthogExtensions__) || void 0 === sI || null === (WI = sI.loadExternalDependency) || void 0 === WI || WI.call(sI, this._instance, "product-tours", (RI => {
              RI ? Xc.error("Could not load product tours script", RI) : II()
            }))
          }
          _startProductTours() {
            var II;
            !this._productTourManager && (null === (II = gs.__PosthogExtensions__) || void 0 === II ? void 0 : II.generateProductTours) && (this._productTourManager = gs.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(II) {
            let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (bs(this._cachedTours) && !RI) return void II(this._cachedTours, {
              isLoaded: !0
            });
            const sI = this._persistence;
            if (sI) {
              const WI = sI.props[AR];
              if (bs(WI) && !RI) return this._cachedTours = WI, void II(WI, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: RI => {
                if (!wc(this._instance)) return void II([], {
                  isLoaded: !0
                });
                const WI = RI.statusCode;
                if (200 !== WI || !RI.json) {
                  const sI = `Product Tours API could not be loaded, status: ${WI}`;
                  return 0 === WI ? RI.error || Xc.warn(sI) : Xc.error(sI), void II([], {
                    isLoaded: !1,
                    error: sI
                  })
                }
                const QI = bs(RI.json.product_tours) ? RI.json.product_tours : [];
                this._cachedTours = QI, sI && sI.register({
                  [AR]: QI
                }), II(QI, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(II) {
            ds(this._productTourManager) ? II([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(II)
          }
          showProductTour(II) {
            var RI;
            null === (RI = this._productTourManager) || void 0 === RI || RI.showTourById(II)
          }
          previewTour(II) {
            this._productTourManager ? this._productTourManager.previewTour(II) : this._loadScript((() => {
              var RI;
              this._startProductTours(), null === (RI = this._productTourManager) || void 0 === RI || RI.previewTour(II)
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
            var RI;
            null === (RI = this._productTourManager) || void 0 === RI || RI.resetTour(II)
          }
          resetAllTours() {
            var II;
            null === (II = this._productTourManager) || void 0 === II || II.resetAllTours()
          }
          cancelPendingTour(II) {
            var RI;
            null === (RI = this._productTourManager) || void 0 === RI || RI.cancelPendingTour(II)
          }
        }
      }, dz),
      Cz = {
        siteApps: class {
          constructor(II) {
            this._instance = II, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(II, RI) {
            if (!RI) return;
            const sI = this.globalsForEvent(RI);
            this._bufferedInvocations.push(sI), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var II;
            return null === (II = gs._POSTHOG_REMOTE_CONFIG) || void 0 === II || null === (II = II[this._instance.config.token]) || void 0 === II ? void 0 : II.siteApps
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
            var RI, sI, WI, QI, TI, eI, gI;
            if (!II) throw new Error("Event payload is required");
            const MI = {},
              OI = this._instance.get_property("$groups") || [],
              lI = this._instance.get_property("$stored_group_properties") || {};
            for (const [zI, JI] of Object.entries(lI)) MI[zI] = {
              id: OI[zI],
              type: zI,
              properties: JI
            };
            const {
              $set_once: AI,
              $set: cI
            } = II;
            return {
              event: bQ(bQ({}, rT(II, Ec)), {}, {
                properties: bQ(bQ(bQ({}, II.properties), cI ? {
                  $set: bQ(bQ({}, null !== (RI = null === (sI = II.properties) || void 0 === sI ? void 0 : sI.$set) && void 0 !== RI ? RI : {}), cI)
                } : {}), AI ? {
                  $set_once: bQ(bQ({}, null !== (WI = null === (QI = II.properties) || void 0 === QI ? void 0 : QI.$set_once) && void 0 !== WI ? WI : {}), AI)
                } : {}),
                elements_chain: null !== (TI = null === (eI = II.properties) || void 0 === eI ? void 0 : eI.$elements_chain) && void 0 !== TI ? TI : "",
                distinct_id: null === (gI = II.properties) || void 0 === gI ? void 0 : gI.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: MI
            }
          }
          _prepareElementForSiteApp(II) {
            var RI;
            const sI = null === (RI = II.tagName) || void 0 === RI ? void 0 : RI.toLowerCase();
            return "style" === sI && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(II) || (kc.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === sI && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(II) || (kc.error("prepare_external_dependency_script returned null"), null) : II
          }
          _patchSiteAppElementInsertionMethods() {
            var II, RI, sI, WI, QI, TI, eI, gI;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const MI = null == hR ? void 0 : hR.defaultView,
              OI = null == MI || null === (II = MI.Node) || void 0 === II ? void 0 : II.prototype;
            if (!MI || !OI) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const lI = [],
              AI = this,
              cI = new WeakSet,
              zI = (II, RI, sI) => {
                if (!(null == II ? void 0 : II[RI])) return;
                const WI = II[RI];
                II[RI] = sI(WI), lI.push((() => {
                  II[RI] = WI
                }))
              },
              JI = II => {
                if (cI.has(II)) return II;
                const RI = AI._prepareElementForSiteApp(II);
                return RI && cI.add(RI), RI
              },
              qI = II => II.map((II => "string" == typeof II ? II : JI(II))).filter((II => !rs(II)));
            return zI(OI, "appendChild", (II => function(RI) {
              const sI = JI(RI);
              return sI ? II.call(this, sI) : RI
            })), zI(OI, "insertBefore", (II => function(RI, sI) {
              const WI = JI(RI);
              return WI ? II.call(this, WI, sI) : RI
            })), zI(OI, "replaceChild", (II => function(RI, sI) {
              const WI = JI(RI);
              return WI ? II.call(this, WI, sI) : sI
            })), [null === (RI = MI.Element) || void 0 === RI ? void 0 : RI.prototype, null === (sI = MI.Document) || void 0 === sI ? void 0 : sI.prototype, null === (WI = MI.DocumentFragment) || void 0 === WI ? void 0 : WI.prototype].forEach((II => {
              zI(II, "append", (II => function() {
                for (var RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
                return II.apply(this, qI(sI))
              })), zI(II, "prepend", (II => function() {
                for (var RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
                return II.apply(this, qI(sI))
              }))
            })), [null === (QI = MI.Element) || void 0 === QI ? void 0 : QI.prototype, null === (TI = MI.CharacterData) || void 0 === TI ? void 0 : TI.prototype, null === (eI = MI.DocumentType) || void 0 === eI ? void 0 : eI.prototype].forEach((II => {
              zI(II, "before", (II => function() {
                for (var RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
                return II.apply(this, qI(sI))
              })), zI(II, "after", (II => function() {
                for (var RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
                return II.apply(this, qI(sI))
              })), zI(II, "replaceWith", (II => function() {
                for (var RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
                const QI = qI(sI);
                return sI.length && !QI.length ? void 0 : II.apply(this, QI)
              }))
            })), zI(null === (gI = MI.Element) || void 0 === gI ? void 0 : gI.prototype, "insertAdjacentElement", (II => function(RI, sI) {
              const WI = JI(sI);
              return WI ? II.call(this, RI, WI) : null
            })), this._restoreSiteAppElementPatches = () => {
              lI.forEach((II => II())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let II = !1;
            return () => {
              var RI;
              II || (II = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (RI = this._restoreSiteAppElementPatches) || void 0 === RI || RI.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(II) {
            let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const sI = this._patchSiteAppElementInsertionMethods();
            try {
              const WI = II(sI);
              return RI && sI(), WI
            } catch (II) {
              throw sI(), II
            }
          }
          setupSiteApp(II) {
            const RI = this.apps[II.id],
              sI = () => {
                var sI;
                !RI.errored && this._bufferedInvocations.length && (kc.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${II.id}`), this._bufferedInvocations.forEach((II => this._runWithPreparedSiteAppElements((() => {
                  var sI;
                  return null === (sI = RI.processEvent) || void 0 === sI ? void 0 : sI.call(RI, II)
                })))), RI.processedBuffer = !0), Object.values(this.apps).every((II => II.processedBuffer || II.errored)) && (null === (sI = this._stopBuffering) || void 0 === sI || sI.call(this))
              };
            let WI = !1;
            const QI = QI => {
              RI.errored = !QI, RI.loaded = !0, kc.info(`Site app with id ${II.id} ${QI?"loaded":"errored"}`), WI && sI()
            };
            try {
              const {
                processEvent: sI
              } = this._runWithPreparedSiteAppElements((RI => II.init({
                posthog: this._instance,
                callback(II) {
                  RI(), QI(II)
                }
              })), !1);
              sI && (RI.processEvent = sI), WI = !0
            } catch (RI) {
              kc.error(bc + II.id, RI), QI(!1)
            }
            if (WI && RI.loaded) try {
              sI()
            } catch (sI) {
              kc.error(`Error while processing buffered events PostHog app with config id ${II.id}`, sI), RI.errored = !0
            }
          }
          _setupSiteApps() {
            const II = this.siteAppLoaders || [];
            for (const RI of II) this.apps[RI.id] = {
              id: RI.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const RI of II) this.setupSiteApp(RI)
          }
          _onCapturedEvent(II) {
            if (0 === Object.keys(this.apps).length) return;
            const RI = this.globalsForEvent(II);
            for (const sI of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var II;
                return null === (II = sI.processEvent) || void 0 === II ? void 0 : II.call(sI, RI)
              }))
            } catch (RI) {
              kc.error(`Error while processing event ${II.event} for site app ${sI.id}`, RI)
            }
          }
          onRemoteConfig(II) {
            var RI, sI, WI;
            if (null === (RI = this.siteAppLoaders) || void 0 === RI ? void 0 : RI.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (II => this._onCapturedEvent(II)))) : void kc.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (sI = this._stopBuffering) || void 0 === sI || sI.call(this), !II.ok) return;
            const QI = II.config;
            if (null === (WI = QI.siteApps) || void 0 === WI ? void 0 : WI.length)
              if (this.isEnabled)
                for (const {
                    id: gI,
                    url: MI
                  }
                  of QI.siteApps) {
                  var TI, eI;
                  gs[`__$$ph_site_app_${gI}`] = this._instance, null === (TI = gs.__PosthogExtensions__) || void 0 === TI || null === (eI = TI.loadSiteApp) || void 0 === eI || eI.call(TI, this._instance, MI, (II => {
                    if (II) return kc.error(bc + gI, II)
                  }))
                } else kc.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      Fz = {
        tracingHeaders: class {
          constructor(II) {
            this._instance = II, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const II = this._syncHostnamesForPatch();
              var RI, sI;
              II ? (ps(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (RI = gs.__PosthogExtensions__) || void 0 === RI || null === (RI = RI.tracingHeadersPatchFns) || void 0 === RI ? void 0 : RI._patchXHR(II, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), ps(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (sI = gs.__PosthogExtensions__) || void 0 === sI || null === (sI = sI.tracingHeadersPatchFns) || void 0 === sI ? void 0 : sI._patchFetch(II, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(II) {
            var RI, sI, WI;
            (null === (RI = gs.__PosthogExtensions__) || void 0 === RI ? void 0 : RI.tracingHeadersPatchFns) ? II(): null === (sI = gs.__PosthogExtensions__) || void 0 === sI || null === (WI = sI.loadExternalDependency) || void 0 === WI || WI.call(sI, this._instance, "tracing-headers", (RI => {
              if (RI) return Qc.error("failed to load script", RI);
              II()
            }))
          }
          _getConfiguredHostnames() {
            var II, RI;
            return null !== (II = null !== (RI = this._instance.config.tracing_headers) && void 0 !== RI ? RI : this._instance.config.addTracingHeaders) && void 0 !== II ? II : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const II = this._getConfiguredHostnames();
            return bs(II) ? (bs(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...II) : this._hostnamesForPatch = [...II], II.length > 0 ? this._hostnamesForPatch : void 0) : (bs(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = II || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var II, RI;
            null === (II = this._restoreXHRPatch) || void 0 === II || II.call(this), null === (RI = this._restoreFetchPatch) || void 0 === RI || RI.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      iz = bQ({
        surveys: class extends pc {
          constructor(II) {
            var RI;
            super(new nc(II), (RI = II, {
              get projectToken() {
                return RI.config.token
              },
              kv: new jc(RI)
            })), this._instance = II
          }
          _sendSurveysRequest(II, RI) {
            const sI = RI.query ? pl(II, RI.query) : II;
            return new Promise((II => {
              var WI;
              this._instance._send_request({
                method: RI.method,
                url: this._instance.requestRouter.endpointFor(null !== (WI = RI.target) && void 0 !== WI ? WI : "api", sI),
                data: RI.body,
                headers: RI.headers,
                timeout: RI.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: RI.transport,
                compression: RI.compression,
                timestampMode: RI.sentAt,
                callback: II
              })
            }))
          }
        }
      }, dz),
      mz = {
        toolbar: class {
          constructor(II) {
            this.instance = II
          }
          _setToolbarState(II) {
            gs.ph_toolbar_state = II
          }
          _getToolbarState() {
            var II;
            return null !== (II = gs.ph_toolbar_state) && void 0 !== II ? II : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var WI, QI;
            if (Pe(this.instance.config)) return !1;
            if (!oR || !hR) return !1;
            II = null !== (WI = II) && void 0 !== WI ? WI : oR.location, sI = null !== (QI = sI) && void 0 !== QI ? QI : oR.history;
            try {
              if (!RI) {
                try {
                  oR.localStorage.setItem("test", "test"), oR.localStorage.removeItem("test")
                } catch (II) {
                  return !1
                }
                RI = null == oR ? void 0 : oR.localStorage
              }
              const WI = Zc || fM(II.hash, "__posthog") || fM(II.hash, "state");
              let QI;
              const TI = WI ? zQ((() => JSON.parse(atob(decodeURIComponent(WI))))) || zQ((() => JSON.parse(decodeURIComponent(WI)))) : null;
              return TI && "ph_authorize" === TI.action ? (QI = TI, QI.source = "url", QI && Object.keys(QI).length > 0 && (TI.desiredHash ? II.hash = TI.desiredHash : sI ? sI.replaceState(sI.state, "", II.pathname + II.search) : II.hash = "")) : (QI = JSON.parse(RI.getItem(Lc) || "{}"), QI.source = "localstorage", delete QI.userIntent), !(!QI.token || this.instance.config.token !== QI.token || (this.loadToolbar(QI), 0))
            } catch (II) {
              return !1
            }
          }
          _callLoadToolbar(II) {
            const RI = gs.ph_load_toolbar || gs.ph_load_editor;
            !ds(RI) && xs(RI) ? RI(II, this.instance) : Cc.warn("No toolbar load function found")
          }
          loadToolbar(II) {
            const RI = !!(null == hR ? void 0 : hR.getElementById("__POSTHOG_TOOLBAR__"));
            if (!oR || RI) return !1;
            const sI = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              WI = bQ(bQ({
                token: this.instance.config.token
              }, II), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, sI ? {
                instrument: !1
              } : {});
            if (oR.localStorage.setItem(Lc, JSON.stringify(bQ(bQ({}, WI), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(WI);
            else if (0 === this._getToolbarState()) {
              var QI, TI;
              this._setToolbarState(1), null === (QI = gs.__PosthogExtensions__) || void 0 === QI || null === (TI = QI.loadExternalDependency) || void 0 === TI || TI.call(QI, this.instance, "toolbar", (II => {
                if (II) return Cc.error("[Toolbar] Failed to load", II), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(WI)
              })), oe(oR, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(WI)
              }))
            }
            return !0
          }
          _loadEditor(II) {
            return this.loadToolbar(II)
          }
          maybeLoadEditor() {
            let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(II, RI, sI)
          }
        }
      },
      Vz = bQ({
        experiments: class II {
          get _config() {
            return this._instance.config
          }
          constructor(RI) {
            var sI = this;
            this._instance = RI, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let RI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              sI.getWebExperiments((RI => {
                II._logInfo("retrieved web experiments from the server"), sI._flagToExperiments = new Map, RI.forEach((RI => {
                  if (RI.feature_flag_key) {
                    var WI;
                    sI._flagToExperiments && (II._logInfo("setting flag key ", RI.feature_flag_key, " to web experiment ", RI), null === (WI = sI._flagToExperiments) || void 0 === WI || WI.set(RI.feature_flag_key, RI));
                    const QI = sI._instance.getFeatureFlag(RI.feature_flag_key);
                    vs(QI) && RI.variants[QI] && sI._applyTransforms(RI.name, QI, RI.variants[QI].transforms)
                  } else if (RI.variants)
                    for (const QI in RI.variants) {
                      const WI = RI.variants[QI];
                      II._matchesTestVariant(WI, sI._instance) && sI._applyTransforms(RI.name, QI, WI.transforms)
                    }
                }))
              }), RI)
            }, this._instance.onFeatureFlags((II => {
              this.onFeatureFlags(II)
            }))
          }
          initialize() {}
          onFeatureFlags(RI) {
            if (this._is_bot()) II._logInfo(hc);
            else if (!this._config.disable_web_experiments) {
              if (ds(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              II._logInfo("applying feature flags", RI), RI.forEach((II => {
                var RI;
                if (this._flagToExperiments && (null === (RI = this._flagToExperiments) || void 0 === RI ? void 0 : RI.has(II))) {
                  var sI;
                  const RI = this._instance.getFeatureFlag(II),
                    WI = null === (sI = this._flagToExperiments) || void 0 === sI ? void 0 : sI.get(II);
                  RI && (null == WI ? void 0 : WI.variants[RI]) && this._applyTransforms(WI.name, RI, WI.variants[RI].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const RI = II.getWindowLocation();
            if (null == RI ? void 0 : RI.search) {
              const sI = BM(null == RI ? void 0 : RI.search, "__experiment_id"),
                WI = BM(null == RI ? void 0 : RI.search, "__experiment_variant");
              sI && WI && (II._logInfo(`previewing web experiments ${sI} && ${WI}`), this.getWebExperiments((II => {
                this._showPreviewWebExperiment(parseInt(sI), WI, II)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(II, RI, sI) {
            if (this._config.disable_web_experiments && !sI) return II([]);
            const WI = this._instance.get_property("$web_experiments");
            if (WI && !RI) return II(WI);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: RI => II(200 === RI.statusCode && RI.json && RI.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(RI, sI, WI) {
            const QI = WI.filter((II => II.id === RI));
            QI && QI.length > 0 && (II._logInfo(`Previewing web experiment [${QI[0].name}] with variant [${sI}]`), this._applyTransforms(QI[0].name, sI, QI[0].variants[sI].transforms))
          }
          static _matchesTestVariant(RI, sI) {
            return !ds(RI.conditions) && II._matchUrlConditions(RI, sI) && II._matchUTMConditions(RI)
          }
          static _matchUrlConditions(RI, sI) {
            var WI;
            if (ds(RI.conditions) || ds(null === (WI = RI.conditions) || void 0 === WI ? void 0 : WI.url)) return !0;
            const QI = II.getWindowLocation();
            if (QI) {
              var TI, eI, gI;
              const II = rg(sI, QI.href);
              return !(null === (TI = RI.conditions) || void 0 === TI ? void 0 : TI.url) || Iz[null !== (eI = null === (gI = RI.conditions) || void 0 === gI ? void 0 : gI.urlMatchType) && void 0 !== eI ? eI : "icontains"](RI.conditions.url, II)
            }
            return !1
          }
          static getWindowLocation() {
            return null == oR ? void 0 : oR.location
          }
          static _matchUTMConditions(II) {
            var RI;
            if (ds(II.conditions) || ds(null === (RI = II.conditions) || void 0 === RI ? void 0 : RI.utm)) return !0;
            const sI = NM();
            if (sI.utm_source) {
              var WI, QI, TI, eI, gI, MI, OI, lI;
              const RI = !(null === (WI = II.conditions) || void 0 === WI || null === (WI = WI.utm) || void 0 === WI ? void 0 : WI.utm_campaign) || (null === (QI = II.conditions) || void 0 === QI || null === (QI = QI.utm) || void 0 === QI ? void 0 : QI.utm_campaign) == sI.utm_campaign,
                AI = !(null === (TI = II.conditions) || void 0 === TI || null === (TI = TI.utm) || void 0 === TI ? void 0 : TI.utm_source) || (null === (eI = II.conditions) || void 0 === eI || null === (eI = eI.utm) || void 0 === eI ? void 0 : eI.utm_source) == sI.utm_source,
                cI = !(null === (gI = II.conditions) || void 0 === gI || null === (gI = gI.utm) || void 0 === gI ? void 0 : gI.utm_medium) || (null === (MI = II.conditions) || void 0 === MI || null === (MI = MI.utm) || void 0 === MI ? void 0 : MI.utm_medium) == sI.utm_medium,
                zI = !(null === (OI = II.conditions) || void 0 === OI || null === (OI = OI.utm) || void 0 === OI ? void 0 : OI.utm_term) || (null === (lI = II.conditions) || void 0 === lI || null === (lI = lI.utm) || void 0 === lI ? void 0 : lI.utm_term) == sI.utm_term;
              return RI && cI && zI && AI
            }
            return !1
          }
          static _logInfo(II) {
            for (var RI = arguments.length, sI = new Array(RI > 1 ? RI - 1 : 0), WI = 1; WI < RI; WI++) sI[WI - 1] = arguments[WI];
            Ve.info(`[WebExperiments] ${II}`, sI)
          }
          _applyTransforms(RI, sI, WI) {
            this._is_bot() ? II._logInfo(hc) : "control" !== sI ? WI.forEach((WI => {
              if (WI.selector) {
                var QI;
                II._logInfo(`applying transform of variant ${sI} for experiment ${RI} `, WI);
                const TI = null === (QI = document) || void 0 === QI ? void 0 : QI.querySelectorAll(WI.selector);
                null == TI || TI.forEach((II => {
                  const RI = II;
                  WI.html && (RI.innerHTML = WI.html), WI.css && RI.setAttribute("style", WI.css)
                }))
              }
            })) : II._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return yR && this._instance ? Pl(yR, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, dz),
      Dz = {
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
            const RI = II.config.conversations;
            ds(RI) || (Ls(RI) ? this._isConversationsEnabled = RI : (this._isConversationsEnabled = RI.enabled, this._remoteConfig = RI), this.loadIfEnabled())
          }
          reset() {
            var II;
            null === (II = this._conversationsManager) || void 0 === II || II.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (Pe(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const II = null == gs ? void 0 : gs.__PosthogExtensions__;
            if (II && !ps(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const RI = II.initConversations;
                  if (RI) return this._completeInitialization(RI), void(this._isInitializing = !1);
                  const sI = II.loadExternalDependency;
                  if (!sI) return void this._handleLoadError(BR);
                  sI(this._instance, "conversations", (RI => {
                    RI || !II.initConversations ? this._handleLoadError("Could not load conversations script", RI) : this._completeInitialization(II.initConversations), this._isInitializing = !1
                  }))
                } catch (II) {
                  this._handleLoadError("Error initializing conversations", II), this._isInitializing = !1
                }
              } else Rz.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(II) {
            if (this._remoteConfig) try {
              this._conversationsManager = II(this._remoteConfig, this._instance), this._loadFailed = !1, Rz.info("Conversations loaded successfully")
            } catch (II) {
              this._handleLoadError("Error completing conversations initialization", II)
            } else Rz.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(II, RI) {
            Rz.error(II, RI), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : Rz.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !rs(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : Pe(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : ps(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? ds(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == gs ? void 0 : gs.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var II, RI;
            return null !== (II = null === (RI = this._conversationsManager) || void 0 === RI ? void 0 : RI.isVisible()) && void 0 !== II && II
          }
          sendMessage(II, RI, sI) {
            var WI = this;
            return Gs((function*() {
              return WI._conversationsManager ? WI._conversationsManager.sendMessage(II, RI, sI) : (Rz.warn(sz), null)
            }))()
          }
          getMessages(II, RI) {
            var sI = this;
            return Gs((function*() {
              return sI._conversationsManager ? sI._conversationsManager.getMessages(II, RI) : (Rz.warn(sz), null)
            }))()
          }
          markAsRead(II) {
            var RI = this;
            return Gs((function*() {
              return RI._conversationsManager ? RI._conversationsManager.markAsRead(II) : (Rz.warn(sz), null)
            }))()
          }
          getTickets(II) {
            var RI = this;
            return Gs((function*() {
              return RI._conversationsManager ? RI._conversationsManager.getTickets(II) : (Rz.warn(sz), null)
            }))()
          }
          requestRestoreLink(II) {
            var RI = this;
            return Gs((function*() {
              return RI._conversationsManager ? RI._conversationsManager.requestRestoreLink(II) : (Rz.warn(sz), null)
            }))()
          }
          restoreFromToken(II) {
            var RI = this;
            return Gs((function*() {
              return RI._conversationsManager ? RI._conversationsManager.restoreFromToken(II) : (Rz.warn(sz), null)
            }))()
          }
          restoreFromUrlToken() {
            var II = this;
            return Gs((function*() {
              return II._conversationsManager ? II._conversationsManager.restoreFromUrlToken() : (Rz.warn(sz), null)
            }))()
          }
          getCurrentTicketId() {
            var II, RI;
            return null !== (II = null === (RI = this._conversationsManager) || void 0 === RI ? void 0 : RI.getCurrentTicketId()) && void 0 !== II ? II : null
          }
          getWidgetSessionId() {
            var II, RI;
            return null !== (II = null === (RI = this._conversationsManager) || void 0 === RI ? void 0 : RI.getWidgetSessionId()) && void 0 !== II ? II : null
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
      Bz = {
        logs: class extends lz {
          constructor(II) {
            super({
              get() {
                var RI;
                return null == II || null === (RI = II.config) || void 0 === RI ? void 0 : RI.logs
              },
              captureHintKey: fI,
              get remoteConfigWillArrive() {
                var RI, sI;
                return !(null === (RI = II._shouldDisableFlags) || void 0 === RI ? void 0 : RI.call(II)) || !!(null === (sI = gs._POSTHOG_REMOTE_CONFIG) || void 0 === sI || null === (sI = sI[II.config.token]) || void 0 === sI ? void 0 : sI.config)
              }
            }, (() => function(II) {
              var RI;
              const sI = {};
              if (sI.distinctId = II.get_distinct_id(), II.sessionManager) {
                const {
                  sessionId: RI,
                  windowId: WI,
                  sessionStartTimestamp: QI,
                  lastActivityTimestamp: TI
                } = II.sessionManager.checkAndGetSessionAndWindowId(!0);
                sI.sessionId = RI, sI.windowId = WI, ds(QI) || (sI.sessionStartTimestamp = QI), ds(TI) || (sI.lastActivityTimestamp = TI)
              }
              if ((null == gs || null === (RI = gs.location) || void 0 === RI ? void 0 : RI.href) && (sI.currentUrl = II.config.disable_capture_url_hashes ? cQ(gs.location.href) : gs.location.href), II.featureFlags) {
                const RI = II.featureFlags.getFlags();
                RI && RI.length > 0 && (sI.activeFeatureFlags = RI)
              }
              return sI
            }(II))), this._instance = II, this.name = bA, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const II = De("[logs]"),
              RI = null == gs ? void 0 : gs.__PosthogExtensions__;
            if (!RI) return void II.error("PostHog Extensions not found.");
            const sI = RI.loadExternalDependency;
            if (sI) return II => {
              sI(this._instance, "logs", (sI => {
                const WI = RI.logs;
                II(sI, (null == WI ? void 0 : WI.initializeLogs) ? {
                  initialize: II => WI.initializeLogs(II),
                  replay(II, RI) {
                    var sI;
                    return null === (sI = WI.replayConsoleBuffer) || void 0 === sI ? void 0 : sI.call(WI, II, RI)
                  }
                } : void 0)
              }))
            };
            II.error(BR)
          }
        }
      },
      tz = {
        metrics: class {
          constructor(II) {
            this._instance = II, this._logger = De("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var II;
            if (this._disposed) return;
            const RI = !!(null === (II = this._instance.config.metrics) || void 0 === II ? void 0 : II.network);
            RI && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (II => {
              let RI = !0;
              const sI = () => RI ? (II => {
                  var RI;
                  const sI = null === (RI = II.config.metrics) || void 0 === RI ? void 0 : RI.network;
                  return !0 === sI ? {} : sI || void 0
                })(II) : void 0,
                WI = Ez(II, sI),
                QI = kz(II, sI);
              return () => {
                RI = !1, WI(), QI()
              }
            })(this._instance) : !RI && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var II;
            const RI = null === (II = this._instance) || void 0 === II || null === (II = II.config) || void 0 === II ? void 0 : II.metrics;
            var sI;
            return this._core && this._resolvedFrom === RI || (null === (sI = this._core) || void 0 === sI || sI.reset(), this._resolvedFrom = RI, this._core = new ie(this._createHost(), function(II) {
              var RI, sI, WI, QI, TI;
              const eI = null == II ? void 0 : II.resourceAttributes;
              return {
                serviceName: null !== (RI = null == eI ? void 0 : eI["service.name"]) && void 0 !== RI ? RI : null == II ? void 0 : II.serviceName,
                serviceVersion: null !== (sI = null == eI ? void 0 : eI["service.version"]) && void 0 !== sI ? sI : null == II ? void 0 : II.serviceVersion,
                environment: null !== (WI = null == eI ? void 0 : eI["deployment.environment"]) && void 0 !== WI ? WI : null == II ? void 0 : II.environment,
                resourceAttributes: eI,
                beforeSend: null == II ? void 0 : II.beforeSend,
                flushIntervalMs: null !== (QI = null == II ? void 0 : II.flushIntervalMs) && void 0 !== QI ? QI : 1e4,
                maxSeriesPerFlush: null !== (TI = null == II ? void 0 : II.maxSeriesPerFlush) && void 0 !== TI ? TI : 1e3
              }
            }(RI), this._logger)), this._core
          }
          count(II) {
            let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              sI = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(II, RI, sI)
          }
          gauge(II, RI, sI) {
            this._getCore().gauge(II, RI, sI)
          }
          histogram(II, RI, sI) {
            this._getCore().histogram(II, RI, sI)
          }
          flush(II) {
            if (!this._core) return Promise.resolve();
            if (II) {
              const RI = this._core.drainWindow();
              return RI && this._sendMetricsBatch(RI, II), Promise.resolve()
            }
            return this._core.flush().catch((II => this._logger.error("PostHog metrics flush failed:", II)))
          }
          reset() {
            var II;
            null === (II = this._core) || void 0 === II || II.reset()
          }
          dispose() {
            var II, RI;
            this._disposed = !0, null === (II = this._stopNetworkMetrics) || void 0 === II || II.call(this), this._stopNetworkMetrics = void 0, null === (RI = this._core) || void 0 === RI || RI.reset()
          }
          _createHost() {
            const II = this._instance,
              RI = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !II.is_capturing()
              },
              _sendMetricsBatch: II => RI._sendMetricsBatch(II),
              getLibraryId: () => TI.LIB_NAME,
              getLibraryVersion: () => TI.LIB_VERSION
            }
          }
          _sendMetricsBatch(II, RI) {
            return new Promise((sI => {
              let WI = !1;
              const QI = II => {
                  WI || (WI = !0, clearTimeout(TI), sI(II))
                },
                TI = setTimeout((() => QI({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(bQ(bQ({
                method: "POST",
                url: this._metricsUrl(),
                data: II,
                compression: "best-available",
                batchKey: "metrics"
              }, RI && {
                transport: RI
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(II) {
                  const RI = II.statusCode;
                  if (RI >= 200 && 300 > RI) QI({
                    kind: "ok"
                  });
                  else if (413 === RI) QI({
                    kind: "too-large"
                  });
                  else if (0 !== RI && 408 !== RI && 429 !== RI && 500 > RI) QI({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${RI}`)
                  });
                  else {
                    var sI;
                    QI({
                      kind: "retry-later",
                      error: null !== (sI = II.error) && void 0 !== sI ? sI : new Error(`metrics request failed with status ${RI}`)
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
      fz = {
        webMCP: class {
          constructor(II) {
            this._instance = II, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const II = null == hR ? void 0 : hR.modelContext;
            if (!II || !xs(II.registerTool)) return;
            const RI = bz.get(II);
            if (RI) return RI.instances.add(this._instance), void(this._isPatched = !0);
            const sI = {
                instances: new Set([this._instance])
              },
              WI = II.registerTool,
              QI = this;
            Wc(II, "registerTool", (II => {
              const RI = II;
              return function(II) {
                let WI = II;
                for (var TI = arguments.length, eI = new Array(TI > 1 ? TI - 1 : 0), gI = 1; gI < TI; gI++) eI[gI - 1] = arguments[gI];
                try {
                  WI = QI._wrapTool(II, sI)
                } catch (sI) {
                  return RI.call(this, II, ...eI)
                }
                return RI.call(this, WI, ...eI)
              }
            })), II.registerTool !== WI && (bz.set(II, sI), this._isPatched = !0)
          }
          _wrapTool(II, RI) {
            if (!II || !xs(II.execute)) return II;
            const sI = II.execute,
              WI = this,
              {
                tool: QI,
                injected: TI
              } = function(II, RI) {
                const sI = {
                    intent: !1,
                    model: !1
                  },
                  WI = II.inputSchema;
                if (! function(II) {
                    return !!ps(II) || Ss(II) && Object.keys(II).every((II => xz.has(II) || II.startsWith("x-"))) && !0 !== II.additionalProperties && !Ss(II.additionalProperties) && (!II.type || "object" === II.type) && (!II.properties || Ss(II.properties)) && (!II.required || bs(II.required))
                  }(WI)) return {
                  tool: vz(II),
                  injected: sI
                };
                const QI = (null == WI ? void 0 : WI.properties) || {},
                  TI = II => pz(QI, II) || bs(null == WI ? void 0 : WI.required) && WI.required.includes(II);
                if (sI.intent = RI.intent && !TI("context"), sI.model = RI.model && !TI("llm_model"), !sI.intent && !sI.model) return {
                  tool: vz(II),
                  injected: sI
                };
                const eI = bQ({}, QI),
                  gI = bs(null == WI ? void 0 : WI.required) ? [...WI.required] : [];
                return sI.intent && (eI.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, gI.includes("context") || gI.push("context")), sI.model && (eI.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, gI.includes("llm_model") || gI.push("llm_model")), {
                  tool: vz(II, bQ(bQ({}, WI), {}, {
                    type: (null == WI ? void 0 : WI.type) || "object",
                    properties: eI,
                    required: gI
                  })),
                  injected: sI
                }
              }(II, function(II) {
                const RI = {
                  intent: !1,
                  model: !1
                };
                for (const sI of II.instances) {
                  const II = Hz(sI.config.capture_webmcp);
                  RI.intent || (RI.intent = !0 === (null == II ? void 0 : II.intent)), RI.model || (RI.model = !0 === (null == II ? void 0 : II.model))
                }
                return RI
              }(RI));
            return Object.defineProperty(QI, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var eI = arguments.length, gI = new Array(eI), MI = 0; MI < eI; MI++) gI[MI] = arguments[MI];
                const OI = new Date,
                  lI = function(II, RI) {
                    if (!Ss(II)) return {};
                    try {
                      const sI = RI.intent ? Kz(II.context, 2048, !0) : void 0,
                        WI = RI.model ? Kz(II.llm_model, 256) : void 0;
                      return bQ(bQ({}, sI && "{}" !== sI ? {
                        intent: sI
                      } : {}), WI && "unknown" !== WI.toLowerCase() ? {
                        model: WI
                      } : {})
                    } catch (II) {
                      return {}
                    }
                  }(gI[0], TI),
                  AI = function(II, RI) {
                    const sI = II[0];
                    if (!Ss(sI)) return II;
                    try {
                      const WI = RI.intent && pz(sI, "context"),
                        QI = RI.model && pz(sI, "llm_model");
                      if (!WI && !QI) return II;
                      const TI = bQ({}, sI);
                      return WI && delete TI.context, QI && delete TI.llm_model, [TI, ...II.slice(1)]
                    } catch (RI) {
                      return II
                    }
                  }(gI, TI);
                let cI;
                try {
                  cI = sI.apply(this === QI ? II : this, AI)
                } catch (II) {
                  throw WI._captureToolCall(RI, QI, OI, !0, lI), II
                }
                return (zI = cI) && "function" == typeof zI.then ? Promise.resolve(cI).then((II => (WI._captureToolCall(RI, QI, OI, rz(II), lI), II)), (II => {
                  throw WI._captureToolCall(RI, QI, OI, !0, lI), II
                })) : (WI._captureToolCall(RI, QI, OI, rz(cI), lI), cI);
                var zI
              }
            }), QI
          }
          _captureToolCall(II, RI, sI, WI, QI) {
            const TI = Date.now() - sI.getTime();
            for (const eI of II.instances) {
              const gI = Hz(eI.config.capture_webmcp);
              if (gI) try {
                eI.capture("$mcp_tool_call", bQ(bQ({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: RI.name,
                  $mcp_resource_name: RI.name,
                  $mcp_tool_description: RI.description,
                  $mcp_server_name: null == Is ? void 0 : Is.hostname,
                  $mcp_duration_ms: TI,
                  $mcp_is_error: WI
                }, gI.intent && QI.intent ? {
                  $mcp_intent: QI.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), gI.model && QI.model ? {
                  $mcp_llm_model: QI.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: sI
                })
              } catch (II) {
                continue
              }
            }
          }
        }
      };
    GA.__defaultExtensionClasses = bQ({}, bQ(bQ(bQ(bQ(bQ(bQ(bQ(bQ(bQ(bQ(bQ(bQ(bQ(bQ({}, dz), jz), nz), Zz), Lz), Cz), iz), Fz), mz), Vz), Dz), Bz), tz), fz));
    const Yz = function() {
      TI.SDK_DIST_CHANNEL = "npm";
      const II = pA[DA] = new GA;
      return function() {
        function II() {
          II.done || (II.done = !0, Vl = !1, te(pA, (function(II) {
            II._dom_loaded()
          })))
        }(null == hR ? void 0 : hR.addEventListener) ? "complete" === hR.readyState ? II() : oe(hR, "DOMContentLoaded", II, {
          capture: !1
        }): oR && Ve.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), II
    }()
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);