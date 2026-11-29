export const id = 284;
export const ids = [284];
export const modules = {
  41503: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => WL,
      e: () => rP
    });
    const fX = "0.9.4",
      aX = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: fX
      };
    var nX = aX;
    const AX = "$early_access_features",
      oX = "$active_feature_flags",
      iX = "$feature_flag_details",
      LX = "$feature_flag_errors",
      cX = "$feature_flag_evaluated_at",
      dX = "$feature_flag_request_id",
      hX = "$minimal_flag_called_events",
      PX = "$enabled_feature_flags",
      GX = "$stored_group_properties",
      NX = "$stored_person_properties",
      eX = "$flag_call_reported",
      bX = "$flag_call_reported_session_id",
      QX = "$feature_flag_payloads",
      TX = "$override_feature_flags",
      uX = "$override_feature_flag_payloads",
      jX = "visibilitychange",
      SX = "$people_distinct_id",
      zX = "distinct_id",
      WX = "$device_id",
      ZX = "$device_model",
      JX = "__alias",
      pX = "__cmpns",
      BX = "$fbc",
      VX = "$fbc_persistence",
      MX = "$fbp",
      UX = "$fbp_persistence",
      FX = "__timers",
      xX = "$autocapture_disabled_server_side",
      yX = "$heatmaps_enabled_server_side",
      kX = "$exception_capture_enabled_server_side",
      mX = "$error_tracking_suppression_rules",
      vX = "$error_tracking_capture_extension_exceptions",
      KX = "$web_vitals_enabled_server_side",
      qX = "$dead_clicks_enabled_server_side",
      lX = "$product_tours_enabled_server_side",
      YX = "$logs_capture_enabled_server_side",
      DX = "$web_vitals_allowed_metrics",
      IX = "$session_recording_remote_config",
      wX = "$session_recording_enabled_server_side",
      HX = "$replay_sample_rate",
      sX = "$replay_override_sampling",
      OX = "$replay_override_linked_flag",
      gX = "$replay_override_url_trigger",
      EX = "$replay_override_event_trigger",
      tX = "$sesid",
      rX = "$session_is_sampled",
      XR = "$session_past_minimum_duration",
      RR = "$session_recording_url_trigger_activated_session",
      CR = "$session_recording_event_trigger_activated_session",
      fR = "$debug_first_full_snapshot_timestamp",
      aR = "$sess_rec_flush_size",
      nR = "$groups",
      AR = "$surveys",
      oR = "$surveys_loaded_at",
      iR = "$surveys_activated",
      LR = "$surveys_activated_session",
      cR = "$surveys_activated_timestamps",
      dR = "ph_product_tours",
      hR = "$product_tours_activated",
      PR = "$product_tours_activated_session",
      GR = "$conversations_widget_session_id",
      NR = "$conversations_ticket_id",
      eR = "$conversations_widget_state",
      bR = "$conversations_user_traits",
      QR = "$user_state",
      TR = "$client_session_props",
      uR = "$capture_rate_limit",
      jR = "$initial_campaign_params",
      SR = "$initial_referrer_info",
      zR = "$initial_person_info",
      WR = "$epp",
      ZR = "$posthog_cookieless",
      JR = "$cookieless_mode",
      pR = "$sdk_debug_extensions_init_method",
      BR = "$sdk_debug_extensions_init_time_ms",
      VR = "$sdk_debug_recording_script_not_loaded",
      MR = "$sdk_debug_replay_stale_config",
      UR = "$sdk_debug_replay_event_trigger_status",
      FR = "$sdk_debug_replay_linked_flag_trigger_status",
      xR = "$sdk_debug_replay_matched_recording_trigger_groups",
      yR = "$sdk_debug_replay_pending_trigger_conditions",
      kR = "$sdk_debug_replay_remote_trigger_matching_config",
      mR = "$sdk_debug_replay_trigger_groups_count",
      vR = "$sdk_debug_replay_url_trigger_status",
      KR = "$session_recording_start_reason",
      qR = "PostHog loadExternalDependency extension not found.",
      lR = "anonymous",
      YR = "identified",
      DR = "identified_only",
      IR = "beforeunload",
      wR = "$pageview",
      HR = "$pageleave",
      sR = "$identify",
      OR = "$groupidentify",
      gR = "u" > typeof window ? window : void 0,
      ER = "u" > typeof globalThis ? globalThis : gR,
      tR = null == ER ? void 0 : ER.navigator,
      rR = null == ER ? void 0 : ER.document,
      XC = null == ER ? void 0 : ER.location,
      RC = null == ER ? void 0 : ER.fetch,
      CC = (null == ER ? void 0 : ER.XMLHttpRequest) && "withCredentials" in new ER.XMLHttpRequest ? ER.XMLHttpRequest : void 0,
      fC = null == ER ? void 0 : ER.AbortController,
      aC = null == ER ? void 0 : ER.CompressionStream,
      nC = null == tR ? void 0 : tR.userAgent,
      AC = "undefined" != typeof globalThis ? globalThis : gR;
    AC && "undefined" == typeof self && (AC.self = AC), AC && "undefined" == typeof File && (AC.File = function() {});
    const oC = null != gR ? gR : {};
    var iC = function(XX) {
        return XX.AnonymousId = "anonymous_id", XX.DistinctId = "distinct_id", XX.Props = "props", XX.EnablePersonProcessing = "enable_person_processing", XX.PersonMode = "person_mode", XX.FeatureFlagDetails = "feature_flag_details", XX.FeatureFlags = "feature_flags", XX.FeatureFlagPayloads = "feature_flag_payloads", XX.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", XX.BootstrapFeatureFlags = "bootstrap_feature_flags", XX.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", XX.OverrideFeatureFlags = "override_feature_flags", XX.Queue = "queue", XX.AiQueue = "ai_queue", XX.AiCaptureQueue = "ai_capture_queue", XX.LogsQueue = "logs_queue", XX.OptedOut = "opted_out", XX.SessionId = "session_id", XX.SessionStartTimestamp = "session_start_timestamp", XX.SessionLastTimestamp = "session_timestamp", XX.PersonProperties = "person_properties", XX.GroupProperties = "group_properties", XX.InstalledAppBuild = "installed_app_build", XX.InstalledAppVersion = "installed_app_version", XX.SessionReplay = "session_replay", XX.PushRegistered = "push_registered", XX.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", XX.SurveyLastSeenDate = "survey_last_seen_date", XX.SurveysInProgress = "surveys_in_progress", XX.SurveysSeen = "surveys_seen", XX.Surveys = "surveys", XX.RemoteConfig = "remote_config", XX.FlagsEndpointWasHit = "flags_endpoint_was_hit", XX.DeviceId = "device_id", XX
      }({}),
      LC = function(XX) {
        return XX.GZipJS = "gzip-js", XX.Base64 = "base64", XX
      }({});
    const cC = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      dC = ["token"];

    function hC(XX, RX) {
      return -1 !== XX.indexOf(RX)
    }
    const PC = function(XX) {
        return XX.trim()
      },
      GC = function(XX) {
        return XX.replace(/^\$/, "")
      };

    function NC(XX) {
      var RX;
      const CX = [];
      return null !== (RX = JSON.stringify(XX, (function(XX, RX) {
        if ("bigint" == typeof RX) return RX.toString();
        if ("function" != typeof RX && "symbol" != typeof RX) {
          if (RX instanceof Error) return {
            name: RX.name,
            message: RX.message,
            stack: RX.stack
          };
          if (RX && "object" == typeof RX) {
            for (; CX.length > 0 && CX[CX.length - 1] !== this;) CX.pop();
            if (CX.includes(RX)) return "[Circular]";
            CX.push(RX)
          }
          return RX
        }
      }))) && void 0 !== RX ? RX : "null"
    }
    const eC = Object.prototype,
      bC = eC.hasOwnProperty,
      QC = eC.toString,
      TC = Array.isArray || function(XX) {
        return "[object Array]" === QC.call(XX)
      },
      uC = XX => "function" == typeof XX,
      jC = XX => XX === Object(XX) && !TC(XX),
      SC = XX => {
        if (jC(XX)) {
          for (const RX in XX)
            if (bC.call(XX, RX)) return !1;
          return !0
        }
        return !1
      },
      zC = XX => void 0 === XX,
      WC = XX => "[object String]" == QC.call(XX),
      ZC = XX => WC(XX) && 0 === XX.trim().length,
      JC = XX => null === XX,
      pC = XX => zC(XX) || JC(XX),
      BC = XX => "[object Number]" == QC.call(XX) && XX == XX,
      VC = XX => BC(XX) && XX > 0,
      MC = XX => "[object Boolean]" === QC.call(XX),
      UC = XX => hC(cC, XX),
      FC = XX => hC(dC, XX);

    function xC(XX) {
      return null === XX || "object" != typeof XX
    }

    function yC(XX, RX) {
      return {}.toString.call(XX) === `[object ${RX}]`
    }

    function kC(XX) {
      switch ({}.toString.call(XX)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return vC(XX, Error)
      }
    }

    function mC(XX) {
      return "u" > typeof Event && vC(XX, Event)
    }

    function vC(XX, RX) {
      try {
        return XX instanceof RX
      } catch (XX) {
        return !1
      }
    }
    const KC = [!0, "true", 1, "1", "yes"],
      qC = XX => hC(KC, XX),
      lC = [!1, "false", 0, "0", "no"];

    function YC(XX, RX, CX, fX, aX, nX, AX) {
      try {
        var oX = XX[nX](AX),
          iX = oX.value
      } catch (XX) {
        return void CX(XX)
      }
      oX.done ? RX(iX) : Promise.resolve(iX).then(fX, aX)
    }

    function DC(XX) {
      return function() {
        var RX = this,
          CX = arguments;
        return new Promise((function(fX, aX) {
          var nX = XX.apply(RX, CX);

          function AX(XX) {
            YC(nX, fX, aX, AX, oX, "next", XX)
          }

          function oX(XX) {
            YC(nX, fX, aX, AX, oX, "throw", XX)
          }
          AX(void 0)
        }))
      }
    }
    const IC = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      wC = new Map,
      HC = function(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!XX) return !1;
        const CX = function(XX, RX) {
            let CX = "";
            for (let fX = 0; RX.length > fX; fX++) {
              const XX = RX[fX];
              CX += XX.length + ":" + XX
            }
            return XX.length + ":" + XX + "|" + RX.length + ":" + CX
          }(XX, RX),
          fX = wC.get(CX);
        if (void 0 !== fX) return fX;
        const aX = XX.toLowerCase(),
          nX = IC.concat(RX).some((XX => -1 !== aX.indexOf(XX.toLowerCase())));
        return 256 > wC.size || wC.clear(), wC.set(CX, nX), nX
      };

    function sC(XX, RX, CX, fX, aX) {
      return RX > CX && (fX.warn("min cannot be greater than max."), RX = CX), BC(XX) ? XX > CX ? (fX.warn(" cannot be  greater than max: " + CX + ". Using max value instead."), CX) : RX > XX ? (fX.warn(" cannot be less than min: " + RX + ". Using min value instead."), RX) : XX : (fX.warn(" must be a number. using max or fallback. max: " + CX + ", fallback: " + aX), sC(null != aX ? aX : CX, RX, CX, fX))
    }
    var OC = class {
      constructor(XX) {
        this._buckets = {}, this._onBucketRateLimited = XX._onBucketRateLimited, this._bucketSize = sC(XX.bucketSize, 0, 100, XX._logger), this._refillRate = sC(XX.refillRate, 0, this._bucketSize, XX._logger), this._refillInterval = sC(XX.refillInterval, 0, 864e5, XX._logger)
      }
      _applyRefill(XX, RX) {
        const CX = Math.floor((RX - XX.lastAccess) / this._refillInterval);
        CX > 0 && (XX.tokens = Math.min(XX.tokens + CX * this._refillRate, this._bucketSize), XX.lastAccess = XX.lastAccess + CX * this._refillInterval)
      }
      consumeRateLimit(XX) {
        var RX;
        const CX = Date.now(),
          fX = String(XX);
        let aX = this._buckets[fX];
        return aX ? this._applyRefill(aX, CX) : (aX = {
          tokens: this._bucketSize,
          lastAccess: CX
        }, this._buckets[fX] = aX), 0 === aX.tokens || (aX.tokens--, 0 === aX.tokens && (null === (RX = this._onBucketRateLimited) || void 0 === RX || RX.call(this, XX)), 0 === aX.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const gC = "Mobile",
      EC = "Android",
      tC = "Tablet",
      rC = "Android Tablet",
      Xf = "iPad",
      Rf = "Apple Watch",
      Cf = "Safari",
      ff = "BlackBerry",
      af = "Samsung Internet",
      nf = "Chrome",
      Af = "Chrome iOS",
      of = "Internet Explorer",
      Lf = "Internet Explorer Mobile",
      df = "Opera",
      hf = "Microsoft Edge",
      Pf = "Firefox",
      Gf = "Firefox iOS",
      Nf = "Nintendo",
      ef = "PlayStation",
      bf = "Xbox",
      Qf = "Android Mobile",
      Tf = "Mobile Safari",
      uf = "Windows",
      jf = "Windows Phone",
      Sf = "Nokia",
      zf = "Ouya",
      Wf = "Generic " + gC.toLowerCase(),
      Zf = "Generic " + tC.toLowerCase(),
      Jf = "Konqueror",
      pf = "Oculus Browser",
      Bf = "Vivaldi",
      Vf = "Yandex",
      Mf = "Whale",
      Uf = "DuckDuckGo",
      Ff = "Pale Moon",
      xf = "Waterfox",
      yf = "Brave",
      kf = "Claude",
      mf = "Codex",
      vf = "ChatGPT",
      Kf = "Google Search App",
      qf = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      lf = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      Yf = new RegExp(bf, "i"),
      Df = new RegExp("PlayStation \\w+", "i"),
      If = new RegExp("Nintendo \\w+", "i"),
      wf = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      Hf = {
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
      sf = function(XX, RX, CX, fX) {
        RX = RX || "";
        const aX = function(XX) {
          return (null == XX ? void 0 : XX.brave) ? yf : null
        }(CX);
        return aX || ((null == fX ? void 0 : fX.detectGoogleSearchApp) && hC(XX, "GSA/") ? Kf : hC(XX, " OPR/") && hC(XX, "Mini") ? "Opera Mini" : hC(XX, " OPR/") ? df : wf.test(XX) ? ff : hC(XX, "IEMobile") || hC(XX, "WPDesktop") ? Lf : hC(XX, "OculusBrowser") ? pf : hC(XX, "SamsungBrowser") ? af : hC(XX, "Edge") || hC(XX, "Edg/") ? hf : hC(XX, "Vivaldi/") ? Bf : hC(XX, "YaBrowser/") ? Vf : hC(XX, "Whale/") ? Mf : hC(XX, "DuckDuckGo/") || hC(XX, "Ddg/") ? Uf : hC(XX, "Claude/") ? kf : hC(XX, "Codex/") ? mf : hC(XX, "ChatGPT/") ? vf : hC(XX, "FBIOS") ? "Facebook Mobile" : hC(XX, "UCWEB") || hC(XX, "UCBrowser") ? "UC Browser" : hC(XX, "CriOS") ? Af : hC(XX, "CrMo") || hC(XX, nf) ? nf : hC(XX, EC) && hC(XX, Cf) ? Qf : hC(XX, "FxiOS") ? Gf : hC(XX.toLowerCase(), Jf.toLowerCase()) ? Jf : hC(XX, "Brave/") ? yf : ((XX, RX) => RX && hC(RX, "Apple") || function(XX) {
          return hC(XX, Cf) && !hC(XX, nf) && !hC(XX, EC)
        }(XX))(XX, RX) ? hC(XX, gC) ? Tf : Cf : hC(XX, "PaleMoon/") ? Ff : hC(XX, "Waterfox/") ? xf : hC(XX, Pf) ? Pf : hC(XX, "MSIE") || hC(XX, "Trident/") ? of : hC(XX, "Gecko") ? Pf : "")
      },
      Of = {
        [Lf]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [hf]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [nf]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [Af]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [Cf]: [qf],
        [Tf]: [qf],
        [df]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [Pf]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [Gf]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [Jf]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [ff]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), qf],
        [Qf]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [af]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [pf]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [Bf]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [Vf]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [Mf]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [yf]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [kf]: [lf],
        [mf]: [lf],
        [vf]: [lf],
        [Uf]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [Ff]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [xf]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [Kf]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [of]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      gf = function(XX, RX, CX, fX) {
        const aX = sf(XX, RX, CX, fX),
          nX = Of[aX];
        if (zC(nX)) return null;
        for (let AX = 0; nX.length > AX; AX++) {
          const RX = XX.match(nX[AX]);
          if (RX) return parseFloat(RX[RX.length - 2])
        }
        return null
      },
      Ef = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), XX => [bf, XX && XX[1] || ""]],
        [new RegExp(Nf, "i"), [Nf, ""]],
        [new RegExp(ef, "i"), [ef, ""]],
        [wf, [ff, ""]],
        [new RegExp(uf, "i"), (XX, RX) => {
          if (/Phone/.test(RX) || /WPDesktop/.test(RX)) return [jf, ""];
          if (new RegExp(gC).test(RX) && !/IEMobile\b/.test(RX)) return ["Windows Mobile", ""];
          const CX = /Windows NT ([0-9.]+)/i.exec(RX);
          if (CX && CX[1]) {
            let XX = Hf[CX[1]] || "";
            return /arm/i.test(RX) && (XX = "RT"), [uf, XX]
          }
          return [uf, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, XX => XX && XX[3] ? ["iOS", [XX[3], XX[4], XX[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, XX => {
          let RX = "";
          return XX && XX.length >= 3 && (RX = zC(XX[2]) ? XX[3] : XX[2]), ["watchOS", RX]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), XX => XX && XX[2] ? [EC, [XX[2], XX[3], XX[4] || "0"].join(".")] : [EC, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, XX => {
          const RX = ["Mac OS X", ""];
          return XX && XX[1] && (RX[1] = [XX[1], XX[2], XX[3] || "0"].join(".")), RX
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      tf = function(XX) {
        for (let RX = 0; Ef.length > RX; RX++) {
          const [CX, fX] = Ef[RX], aX = CX.exec(XX), nX = aX && (uC(fX) ? fX(aX, XX) : fX);
          if (nX) return nX
        }
        return ["", ""]
      },
      rf = function(XX) {
        return If.test(XX) ? Nf : Df.test(XX) ? ef : Yf.test(XX) ? bf : new RegExp(zf, "i").test(XX) ? zf : new RegExp("(Windows Phone|WPDesktop)", "i").test(XX) ? jf : /iPad/.test(XX) ? Xf : /iPod/.test(XX) ? "iPod Touch" : /iPhone/.test(XX) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(XX) ? Rf : wf.test(XX) ? ff : /(kobo)\s(ereader|touch)/i.test(XX) ? "Kobo" : new RegExp(Sf, "i").test(XX) ? Sf : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(XX) || /(kf[a-z]+)( bui|\)).+silk\//i.test(XX) ? "Kindle Fire" : /(Android|ZTE)/i.test(XX) ? new RegExp(gC).test(XX) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(XX) || /pixel[\daxl ]{1,6}/i.test(XX) && !/pixel c/i.test(XX) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(XX) || /lmy47v/i.test(XX) && !/QTAQZ3/i.test(XX) ? EC : rC : new RegExp("(pda|Mobile)", "i").test(XX) ? Wf : new RegExp(tC, "i").test(XX) && !new RegExp("Tablet pc", "i").test(XX) ? Zf : ""
      },
      Xa = function(XX, RX) {
        var CX;
        const fX = rf(XX);
        return fX === Xf || fX === rC || "Kobo" === fX || "Kindle Fire" === fX || fX === Zf ? tC : fX === Nf || fX === bf || fX === ef || fX === zf ? "Console" : fX === Rf ? "Wearable" : fX ? gC : "Android" === (null == RX ? void 0 : RX.userAgentDataPlatform) && (null !== (CX = null == RX ? void 0 : RX.maxTouchPoints) && void 0 !== CX ? CX : 0) > 0 ? 600 > Math.min(null !== (aX = null == RX ? void 0 : RX.screenWidth) && void 0 !== aX ? aX : 0, null !== (nX = null == RX ? void 0 : RX.screenHeight) && void 0 !== nX ? nX : 0) / (null !== (AX = null == RX ? void 0 : RX.devicePixelRatio) && void 0 !== AX ? AX : 1) ? gC : tC : "Desktop";
        var aX, nX, AX
      },
      Ra = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      Ca = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", Ra],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", Ra],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", Ra],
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
      fa = "[Truncated]",
      aa = "[Unserializable]";

    function na(XX) {
      let RX = "";
      for (let CX = 0; XX.length > CX; CX++) {
        const fX = XX.charCodeAt(CX);
        if (55296 > fX || fX > 56319) RX += 56320 > fX || fX > 57343 ? XX[CX] : "\ufffd";
        else {
          const fX = XX.charCodeAt(CX + 1);
          56320 > fX || fX > 57343 ? RX += "\ufffd" : (RX += XX[CX] + XX[CX + 1], CX++)
        }
      }
      return RX
    }

    function Aa(XX, RX) {
      if (!RX) return XX;
      let CX = [];
      try {
        CX = Object.keys(RX)
      } catch (XX) {
        CX = []
      }
      for (const fX of CX) {
        let CX;
        try {
          CX = RX[fX]
        } catch (XX) {
          CX = aa
        }
        Object.defineProperty(XX, fX, {
          value: CX,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return XX
    }
    Date, Date;
    const oa = 3e5;
    var ia = class {
      record(XX) {
        if ("too-large" === XX.kind) return;
        if ("retry-later" !== XX.kind) return void this.reset();
        if (!XX.retryAfterMs) return;
        const RX = this.isOpen(),
          CX = Date.now(),
          fX = Math.min(XX.retryAfterMs, oa);
        if (!RX) return this._installedAt = CX, void(this._until = CX + fX);
        this._until = Math.max(this._until, Math.min(CX + fX, this._installedAt + oa))
      }
      remainingMs() {
        const XX = Date.now();
        if (this._installedAt - 5e3 > XX) return this.reset(), 0;
        const RX = Math.min(oa, Math.max(0, this._until - XX));
        return 0 === RX && this.reset(), RX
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
    const La = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function ca(XX, RX) {
      return "string" == typeof(CX = XX) && La.test(CX) ? XX : RX();
      var CX
    }

    function da(XX, RX) {
      const CX = new Error(RX);
      try {
        Object.defineProperty(CX, "name", {
          value: XX,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (XX) {}
      return CX
    }

    function ha(XX) {
      return XX ? XX.split("#")[0] : XX
    }

    function Pa(XX) {
      try {
        return XX()
      } catch (XX) {
        return
      }
    }

    function Ga(XX, RX) {
      const CX = setTimeout(XX, RX);
      return null != CX && CX.unref && (null == CX || CX.unref()), CX
    }

    function Na(XX, RX, CX) {
      return ea.apply(this, arguments)
    }

    function ea() {
      return (ea = DC((function*(XX, RX, CX) {
        let fX;
        try {
          return yield Promise.race([XX, new Promise(((XX, aX) => {
            fX = Ga((() => {
              try {
                null == CX || CX(), XX()
              } catch (XX) {
                aX(XX)
              }
            }), RX)
          }))])
        } finally {
          clearTimeout(fX)
        }
      }))).apply(this, arguments)
    }

    function ba(XX) {
      return ba = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, ba(XX)
    }

    function Qa(XX, RX, CX) {
      return (RX = function(XX) {
        var RX = function(XX) {
          if ("object" != ba(XX) || !XX) return XX;
          var RX = XX[Symbol.toPrimitive];
          if (void 0 !== RX) {
            var CX = RX.call(XX, "string");
            if ("object" != ba(CX)) return CX;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(XX)
        }(XX);
        return "symbol" == ba(RX) ? RX : RX + ""
      }(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function Ta(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function ua(XX) {
      for (var RX = 1; arguments.length > RX; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? Ta(Object(CX), !0).forEach((function(RX) {
          Qa(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : Ta(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }
    let ja, Sa, za, Wa;

    function Za(XX) {
      var RX;
      const CX = globalThis._posthogChunkIds,
        fX = globalThis._debugIds;
      if (!CX && !fX) return;
      const aX = CX ? Object.keys(CX) : [],
        nX = fX ? Object.keys(fX) : [];
      if (Wa && Ja(CX, aX, Sa) && Ja(fX, nX, za)) return Wa;
      Sa = CX ? ua({}, CX) : void 0, za = fX ? ua({}, fX) : void 0, Wa = {}, null !== (RX = ja) && void 0 !== RX || (ja = {});
      const AX = (RX, CX) => {
        for (const aX of RX) {
          const RX = CX[aX];
          if (!RX) continue;
          const nX = null == ja ? void 0 : ja[aX];
          if (nX) {
            Wa[nX] = RX;
            continue
          }
          const AX = XX(aX);
          for (let XX = AX.length - 1; XX >= 0; XX--) {
            var fX;
            const CX = null === (fX = AX[XX]) || void 0 === fX ? void 0 : fX.filename;
            if (CX) {
              Wa[CX] = RX, ja[aX] = CX;
              break
            }
          }
        }
      };
      return fX && AX(nX, fX), CX && AX(aX, CX), Wa
    }

    function Ja(XX, RX, CX) {
      return XX && CX ? RX.length === Object.keys(CX).length && RX.every((RX => XX[RX] === CX[RX])) : XX === CX
    }
    var pa = class {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = XX, this.stackParser = RX, this.modifiers = CX
      }
      buildFromUnknown(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const CX = RX && RX.mechanism || {
            handled: !0,
            type: "generic"
          },
          fX = this.buildCoercingContext(CX, RX, 0).apply(XX),
          aX = this.buildParsingContext(RX),
          nX = this.parseStacktrace(fX, aX);
        return {
          $exception_list: this.convertToExceptionList(nX, CX),
          $exception_level: "error"
        }
      }
      modifyFrames(XX) {
        var RX = this;
        return DC((function*() {
          for (const CX of XX) CX.stacktrace && CX.stacktrace.frames && TC(CX.stacktrace.frames) && (CX.stacktrace.frames = yield RX.applyModifiers(CX.stacktrace.frames));
          return XX
        }))()
      }
      coerceFallback(XX) {
        var RX;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (RX = XX.syntheticException) || void 0 === RX ? void 0 : RX.stack,
          synthetic: !0
        }
      }
      parseStacktrace(XX, RX) {
        var CX;
        let fX, aX;
        if (null != XX.cause && (fX = this.parseStacktrace(XX.cause, RX)), "" != XX.stack && null != XX.stack) try {
          aX = this.applyChunkIds(this.stackParser(XX.stack, XX.synthetic ? RX.skipFirstLines : 0), RX.chunkIdMap)
        } catch (XX) {}
        return ua(ua({}, XX), {}, {
          cause: fX,
          stack: aX,
          errors: null === (CX = XX.errors) || void 0 === CX ? void 0 : CX.map((XX => this.parseStacktrace(XX, RX)))
        })
      }
      applyChunkIds(XX, RX) {
        return XX.map((XX => (XX.filename && RX && (XX.chunk_id = RX[XX.filename]), XX)))
      }
      applyCoercers(XX, RX) {
        for (const CX of this.coercers)
          if (CX.match(XX)) return CX.coerce(XX, RX);
        return this.coerceFallback(RX)
      }
      applyModifiers(XX) {
        var RX = this;
        return DC((function*() {
          let CX = XX;
          for (const XX of RX.modifiers) CX = yield XX(CX);
          return CX
        }))()
      }
      convertToExceptionList(XX, RX) {
        const CX = [],
          fX = (XX, aX, nX) => {
            var AX;
            const oX = CX.length,
              iX = void 0 === aX ? ua(ua({
                type: "string" == typeof RX.type && RX.type.length > 0 ? RX.type : "generic"
              }, "boolean" == typeof RX.handled ? {
                handled: RX.handled
              } : void 0 === RX.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof RX.synthetic ? RX.synthetic : XX.synthetic,
                exception_id: oX
              }) : {
                type: "chained",
                source: nX,
                synthetic: XX.synthetic,
                exception_id: oX,
                parent_id: aX
              },
              LX = {
                type: XX.type,
                value: XX.value,
                mechanism: iX
              };
            XX.stack && (LX.stacktrace = {
              type: "raw",
              frames: XX.stack
            }), CX.push(LX), XX.cause && fX(XX.cause, oX, "cause");
            for (const RX of null !== (AX = XX.errors) && void 0 !== AX ? AX : []) fX(RX, oX, "member")
          };
        return fX(XX), CX
      }
      buildParsingContext(XX) {
        var RX;
        return {
          chunkIdMap: Za(this.stackParser),
          skipFirstLines: null !== (RX = XX.skipFirstLines) && void 0 !== RX ? RX : 1
        }
      }
      getAggregateErrors(XX) {
        try {
          if (kC(XX)) {
            let CX = Object.getPrototypeOf(XX);
            for (let fX = 0; CX && 100 > fX; fX++) {
              var RX;
              const fX = null === (RX = Object.getOwnPropertyDescriptor(CX, "constructor")) || void 0 === RX ? void 0 : RX.value;
              if ("function" == typeof fX && "AggregateError" === fX.name) {
                const RX = XX.errors;
                return TC(RX) ? RX : void 0
              }
              CX = Object.getPrototypeOf(CX)
            }
          }
        } catch (XX) {}
      }
      buildCoercingContext(XX, RX) {
        var CX = this;
        let fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          aX = 0,
          nX = 0,
          AX = !1;
        const oX = new Set,
          iX = [],
          LX = {},
          cX = function(XX, RX) {
            let fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const cX = dX(RX, fX),
              hX = cX.apply;
            if (cX.apply = RX => {
                iX.push(XX);
                try {
                  return hX(RX)
                } finally {
                  iX.pop()
                }
              }, fX > 4 || fX > 0 && -1 !== iX.indexOf(XX)) return CX.coerceFallback(cX);
            const PX = "object" == typeof XX && null !== XX || "function" == typeof XX;
            if (0 === fX && aX >= 50 || PX && oX.has(XX)) return;
            PX && oX.add(XX), 0 === fX && aX++;
            const GX = CX.getAggregateErrors(XX);
            let NX, eX;
            AX || (AX = !!GX);
            try {
              if (NX = CX.applyCoercers(XX, cX), !NX) throw LX
            } catch (XX) {
              if (XX === LX) return void(0 === fX && aX--);
              if (!AX) throw XX;
              NX = CX.coerceFallback(cX)
            }
            if (!GX || aX >= 50) return NX;
            try {
              eX = GX.length
            } catch (XX) {
              return NX
            }
            if (!Number.isInteger(eX) || 0 > eX || eX > 4294967295) return NX;
            const bX = [];
            for (let AX = 0; 50 > aX && 1e3 > nX && eX > AX; AX++) {
              let fX;
              nX++;
              try {
                fX = cX.next(GX[AX])
              } catch (XX) {
                aX++, fX = CX.coerceFallback(dX(RX + 1))
              }
              fX && bX.push(fX)
            }
            return ua(ua({}, NX), {}, {
              errors: bX
            })
          },
          dX = function(CX) {
            let fX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return ua(ua({}, RX), {}, {
              syntheticException: 0 == CX ? RX.syntheticException : void 0,
              mechanism: 0 == CX ? XX : {},
              apply(XX) {
                const RX = cX(XX, CX, fX + 1);
                if (!RX) throw LX;
                return RX
              },
              next: XX => cX(XX, CX + 1)
            })
          },
          hX = dX(fX);
        return ua(ua({}, hX), {}, {
          apply: XX => {
            var RX;
            return null !== (RX = cX(XX, fX)) && void 0 !== RX ? RX : this.coerceFallback(hX)
          }
        })
      }
    };
    const Ba = /^([a-z][a-z0-9.+-]+):/i,
      Va = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function Ma(XX) {
      if (!XX || "<anonymous>" === XX) return !1;
      const RX = Ba.exec(XX);
      return !RX || Va.includes(RX[1].toLowerCase())
    }

    function Ua(XX, RX, CX, fX, aX) {
      const nX = {
        platform: XX,
        filename: RX,
        function: "<anonymous>" === CX ? "?" : CX,
        in_app: Ma(RX)
      };
      return zC(fX) || (nX.lineno = fX), zC(aX) || (nX.colno = aX), nX
    }
    const Fa = (XX, RX) => {
        const CX = -1 !== XX.indexOf("safari-extension"),
          fX = -1 !== XX.indexOf("safari-web-extension");
        return CX || fX ? [-1 !== XX.indexOf("@") ? XX.split("@")[0] : "?", CX ? `safari-extension:${RX}` : `safari-web-extension:${RX}`] : [XX, RX]
      },
      xa = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      ya = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      ka = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      ma = (XX, RX) => {
        const CX = xa.exec(XX);
        if (CX) {
          const [, XX, fX, aX] = CX;
          return Ua(RX, XX, "?", +fX, +aX)
        }
        const fX = ya.exec(XX);
        if (fX) {
          if (fX[2] && 0 === fX[2].indexOf("eval")) {
            const XX = ka.exec(fX[2]);
            XX && (fX[2] = XX[1], fX[3] = XX[2], fX[4] = XX[3])
          }
          const [XX, CX] = Fa(fX[1] || "?", fX[2]);
          return Ua(RX, CX, XX, fX[3] ? +fX[3] : void 0, fX[4] ? +fX[4] : void 0)
        }
      },
      va = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      Ka = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      qa = (XX, RX) => {
        const CX = va.exec(XX);
        if (CX) {
          if (CX[3] && CX[3].indexOf(" > eval") > -1) {
            const XX = Ka.exec(CX[3]);
            XX && (CX[1] = CX[1] || "eval", CX[3] = XX[1], CX[4] = XX[2], CX[5] = "")
          }
          let XX = CX[3],
            fX = CX[1] || "?";
          return [fX, XX] = Fa(fX, XX), Ua(RX, XX, fX, CX[4] ? +CX[4] : void 0, CX[5] ? +CX[5] : void 0)
        }
      },
      la = /\(error: (.*)\)/;

    function Ya(XX, RX) {
      return XX.filename === RX.filename && XX.function === RX.function && XX.module === RX.module && XX.lineno === RX.lineno && XX.colno === RX.colno
    }

    function Da(XX) {
      for (let RX = 1; 10 >= RX; RX++) {
        const CX = XX.length - 2 * RX;
        if (0 > CX) break;
        let fX = !0;
        for (let aX = 0; RX > aX; aX++)
          if (!Ya(XX[CX + aX], XX[CX + RX + aX])) {
            fX = !1;
            break
          } if (fX) {
          for (let fX = 0; RX > fX; fX++) XX[CX + fX] = XX[CX + RX + fX];
          return XX.length = CX + RX, {
            start: CX,
            length: RX
          }
        }
      }
    }

    function Ia(XX, RX) {
      const CX = RX.start + RX.length,
        fX = Ha(XX, RX);
      fX && XX.splice(CX + fX === XX.length ? CX : RX.start, fX)
    }

    function wa(XX, RX) {
      let CX = RX.start;
      for (; CX > 0 && Ya(XX[CX - 1], XX[CX - 1 + RX.length]);) CX--;
      return RX.start - CX
    }

    function Ha(XX, RX) {
      const CX = RX.start + RX.length;
      let fX = CX;
      for (; XX.length > fX && Ya(XX[fX], XX[fX - RX.length]);) fX++;
      return fX - CX
    }

    function sa(XX, RX) {
      const CX = RX[0];
      let fX = XX.length - (CX ? wa(XX, CX) : 0);
      for (const aX of RX) fX -= Ha(XX, aX);
      return fX
    }

    function Oa(XX, RX, CX) {
      for (let fX = 0; XX.length > fX; fX++) {
        const aX = XX[(RX + fX) % XX.length],
          nX = XX[(CX + fX) % XX.length];
        if (aX !== nX) return nX > aX
      }
      return !1
    }
    var ga = class {
        match(XX) {
          return this.isDOMException(XX) || this.isDOMError(XX)
        }
        coerce(XX, RX) {
          const CX = WC(XX.stack);
          return {
            type: this.getType(XX),
            value: this.getValue(XX),
            stack: CX ? XX.stack : void 0,
            cause: XX.cause ? RX.next(XX.cause) : void 0,
            synthetic: !1
          }
        }
        getType(XX) {
          return this.isDOMError(XX) ? "DOMError" : "DOMException"
        }
        getValue(XX) {
          const RX = XX.name || (this.isDOMError(XX) ? "DOMError" : "DOMException");
          return XX.message ? `${RX}: ${XX.message}` : RX
        }
        isDOMException(XX) {
          return yC(XX, "DOMException")
        }
        isDOMError(XX) {
          return yC(XX, "DOMError")
        }
      },
      Ea = class {
        match(XX) {
          return kC(XX)
        }
        coerce(XX, RX) {
          var CX;
          const fX = this.getStack(XX),
            aX = void 0 === fX ? null === (CX = RX.syntheticException) || void 0 === CX ? void 0 : CX.stack : void 0,
            nX = !!aX;
          return {
            type: this.getType(XX),
            value: this.getMessage(XX, RX),
            stack: null != fX ? fX : aX,
            cause: XX.cause ? RX.next(XX.cause) : void 0,
            synthetic: nX
          }
        }
        getType(XX) {
          return XX.name || XX.constructor.name
        }
        getMessage(XX, RX) {
          const CX = XX.message;
          return String(CX.error && "string" == typeof CX.error.message ? CX.error.message : CX)
        }
        getStack(XX) {
          try {
            const RX = XX.stacktrace;
            if ("string" == typeof RX && RX.length > 0) return RX;
            const CX = XX.stack;
            return "string" == typeof CX && CX.length > 0 ? CX : void 0
          } catch (XX) {
            return
          }
        }
      },
      ta = class {
        match(XX) {
          return !!yC(XX, "ErrorEvent") && (null != XX.error || this._hasUsableMessage(XX))
        }
        coerce(XX, RX) {
          var CX;
          if (null != XX.error) return RX.apply(XX.error);
          const fX = RX.apply(XX.message);
          return ua(ua({}, fX), {}, {
            stack: null !== (CX = this._buildLocationStack(XX)) && void 0 !== CX ? CX : fX.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(XX) {
          return WC(XX.message) && XX.message.length > 0
        }
        _buildLocationStack(XX) {
          var RX, CX;
          const fX = XX,
            aX = null !== (RX = fX.lineno) && void 0 !== RX ? RX : 0,
            nX = null !== (CX = fX.colno) && void 0 !== CX ? CX : 0;
          if (WC(fX.filename) && 0 !== fX.filename.length && 0 !== aX) return `Error\n    at ${fX.filename}:${aX}:${nX}`
        }
      };
    const ra = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var Xn = class {
      match(XX) {
        return "string" == typeof XX
      }
      coerce(XX, RX) {
        var CX;
        const [fX, aX] = this.getInfos(XX);
        return {
          type: null != fX ? fX : "Error",
          value: null != aX ? aX : XX,
          stack: null === (CX = RX.syntheticException) || void 0 === CX ? void 0 : CX.stack,
          synthetic: !0
        }
      }
      getInfos(XX) {
        let RX = "Error",
          CX = XX;
        const fX = XX.match(ra);
        return fX && (RX = fX[1], CX = fX[2]), [RX, CX]
      }
    };
    const Rn = ["fatal", "error", "warning", "log", "info", "debug"];

    function Cn(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const CX = Object.keys(XX);
      if (CX.sort(), !CX.length) return "[object has no keys]";
      for (let fX = CX.length; fX > 0; fX--) {
        const XX = CX.slice(0, fX).join(", ");
        if (RX >= XX.length) return fX === CX.length ? XX : XX.length > RX ? `${XX.slice(0,RX)}...` : XX
      }
      return ""
    }
    var fn = class {
        match(XX) {
          return "object" == typeof XX && null !== XX
        }
        coerce(XX, RX) {
          var CX, fX;
          const aX = this.getErrorPropertyFromObject(XX);
          return aX ? RX.apply(aX) : {
            type: this.getType(XX),
            value: this.getValue(XX),
            stack: null !== (CX = this.getStack(XX)) && void 0 !== CX ? CX : null === (fX = RX.syntheticException) || void 0 === fX ? void 0 : fX.stack,
            level: this.isSeverityLevel(XX.level) ? XX.level : "error",
            synthetic: !0
          }
        }
        getType(XX) {
          if (mC(XX)) return XX.constructor.name;
          const RX = "name" in XX ? XX.name : void 0;
          return WC(RX) && !ZC(RX) ? RX : "Error"
        }
        getValue(XX) {
          if ("name" in XX && "string" == typeof XX.name) {
            let RX = `'${XX.name}' captured as exception`;
            return "message" in XX && "string" == typeof XX.message && (RX += ` with message: '${XX.message}'`), RX
          }
          if ("message" in XX && "string" == typeof XX.message) return XX.message;
          const RX = this.getObjectClassName(XX);
          return `${RX&&"Object"!==RX?`'${RX}'`:"Object"} captured as exception with keys: ${Cn(XX)}`
        }
        isSeverityLevel(XX) {
          return WC(XX) && !ZC(XX) && Rn.indexOf(XX) >= 0
        }
        getStack(XX) {
          try {
            return WC(XX.stacktrace) && XX.stacktrace.length > 0 ? XX.stacktrace : WC(XX.stack) && XX.stack.length > 0 ? XX.stack : void 0
          } catch (XX) {
            return
          }
        }
        getErrorPropertyFromObject(XX) {
          for (const RX in XX)
            if ({}.hasOwnProperty.call(XX, RX)) {
              const CX = XX[RX];
              if (kC(CX)) return CX
            }
        }
        getObjectClassName(XX) {
          try {
            const RX = Object.getPrototypeOf(XX);
            return RX ? RX.constructor.name : void 0
          } catch (XX) {
            return
          }
        }
      },
      an = class {
        match(XX) {
          return mC(XX)
        }
        coerce(XX, RX) {
          var CX;
          const fX = XX.constructor.name;
          return {
            type: fX,
            value: `${fX} captured as exception with keys: ${Cn(XX)}`,
            stack: null === (CX = RX.syntheticException) || void 0 === CX ? void 0 : CX.stack,
            synthetic: !0
          }
        }
      },
      nn = class {
        match(XX) {
          return xC(XX)
        }
        coerce(XX, RX) {
          var CX;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(XX)}`,
            stack: null === (CX = RX.syntheticException) || void 0 === CX ? void 0 : CX.stack,
            synthetic: !0
          }
        }
      },
      An = class {
        match(XX) {
          return yC(XX, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(XX)
        }
        isCustomEventWrappingRejection(XX) {
          if (!mC(XX)) return !1;
          try {
            const RX = XX.detail;
            return null != RX && "object" == typeof RX && "reason" in RX
          } catch (XX) {
            return !1
          }
        }
        coerce(XX, RX) {
          var CX;
          const fX = this.getUnhandledRejectionReason(XX);
          return xC(fX) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(fX)}`,
            stack: null === (CX = RX.syntheticException) || void 0 === CX ? void 0 : CX.stack,
            synthetic: !0
          } : RX.apply(fX)
        }
        getUnhandledRejectionReason(XX) {
          try {
            if ("reason" in XX) return XX.reason;
            if ("detail" in XX && null != XX.detail && "object" == typeof XX.detail && "reason" in XX.detail) return XX.detail.reason
          } catch (XX) {}
          return XX
        }
      };
    const Ln = "$message",
      cn = "$timestamp",
      dn = new Set([Ln, cn]),
      hn = {
        enabled: !0,
        max_bytes: 32768
      };

    function Pn(XX) {
      var RX;
      return XX ? {
        enabled: null !== (RX = XX.enabled) && void 0 !== RX ? RX : hn.enabled,
        max_bytes: Nn(XX.max_bytes, hn.max_bytes)
      } : ua({}, hn)
    }
    var Gn = class {
      constructor(XX) {
        this._entries = [], this._totalBytes = 0, this._config = Pn(XX)
      }
      setConfig(XX) {
        this._config = Pn(XX), this._trimToMaxBytes()
      }
      add(XX) {
        const RX = function(XX) {
          let RX;
          try {
            RX = NC(XX)
          } catch (XX) {
            return
          }
          try {
            const XX = JSON.parse(RX);
            if (!jC(XX)) return;
            const CX = XX,
              fX = CX[Ln],
              aX = CX[cn];
            if (!WC(fX) || 0 === fX.trim().length) return;
            if (!WC(aX) && !BC(aX)) return;
            return {
              step: CX,
              json: RX
            }
          } catch (XX) {
            return
          }
        }(XX);
        if (!RX) return;
        const CX = function(XX) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(XX).length;
          const RX = encodeURIComponent(XX);
          let CX = 0;
          for (let fX = 0; RX.length > fX; fX++) "%" === RX[fX] ? (CX += 1, fX += 2) : CX += 1;
          return CX
        }(RX.json);
        CX > this._config.max_bytes || (this._entries.push({
          step: RX.step,
          bytes: CX
        }), this._totalBytes += CX, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((XX => XX.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const XX = this._entries.shift();
          XX && (this._totalBytes -= XX.bytes)
        }
      }
    };

    function Nn(XX, RX) {
      if (!BC(XX) || 1 / 0 === XX || -1 / 0 === XX) return RX;
      const CX = Math.floor(XX);
      return 0 > CX ? RX : CX
    }
    const en = XX => {
      if ("string" != typeof XX) return XX;
      try {
        return JSON.parse(XX)
      } catch (aX) {
        return XX
      }
    };

    function bn(XX) {
      return "string" == typeof XX || XX
    }

    function Qn(XX) {
      return "string" == typeof XX ? XX : void 0
    }
    const Tn = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      un = "NativeGzipValidationError",
      jn = XX => XX.length >= 2 && 31 === XX[0] && 139 === XX[1],
      Sn = (XX, RX) => XX === LC.GZipJS || RX === LC.GZipJS || "gzip" === RX,
      zn = XX => !(!XX || "object" != typeof XX) && "NotReadableError" === ("name" in XX ? String(XX.name) : "");
    let Wn;
    const Zn = XX => {
        throw da(un, `Native gzip produced invalid output: ${XX}`)
      },
      Jn = (pn = DC((function*(XX, RX) {
        18 > XX.size && Zn("too-short");
        const CX = new Uint8Array(yield XX.slice(0, 10).arrayBuffer());
        jn(CX) && 8 === CX[2] || Zn("invalid-header");
        const fX = new DataView(yield XX.slice(XX.size - 8).arrayBuffer());
        fX.getUint32(0, !0) !== (XX => {
          const RX = (() => {
            if (Wn) return Wn;
            Wn = [];
            for (let XX = 0; 256 > XX; XX++) {
              let RX = XX;
              for (let XX = 0; 8 > XX; XX++) RX = 1 & RX ? 3988292384 ^ RX >>> 1 : RX >>> 1;
              Wn[XX] = RX >>> 0
            }
            return Wn
          })();
          let CX = 4294967295;
          for (let fX = 0; XX.length > fX; fX++) CX = RX[255 & (CX ^ XX[fX])] ^ CX >>> 8;
          return (4294967295 ^ CX) >>> 0
        })(RX) && Zn("invalid-crc");
        const aX = RX.length >>> 0;
        fX.getUint32(4, !0) !== aX && Zn("invalid-size")
      })), function(XX, RX) {
        return pn.apply(this, arguments)
      });
    var pn;

    function Bn() {
      return Bn = DC((function*(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          CX = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const RX = (new TextEncoder).encode(XX),
            CX = new globalThis.CompressionStream("gzip"),
            aX = CX.writable.getWriter(),
            nX = aX.write(RX).then((() => aX.close())).catch((fX = DC((function*(XX) {
              try {
                yield aX.abort(XX)
              } catch (XX) {}
              throw XX
            })), function(XX) {
              return fX.apply(this, arguments)
            })),
            AX = new Response(CX.readable).blob(),
            [oX] = yield Promise.all([AX, nX]);
          return yield Jn(oX, RX), oX
        } catch (XX) {
          if (null == CX ? void 0 : CX.rethrow) throw XX;
          return RX && console.error("Failed to gzip compress data", XX), null
        }
        var fX
      })), Bn.apply(this, arguments)
    }

    function Vn(XX, RX) {
      if (null == XX) return {};
      var CX, fX, aX = function(XX, RX) {
        if (null == XX) return {};
        var CX = {};
        for (var fX in XX)
          if ({}.hasOwnProperty.call(XX, fX)) {
            if (RX.includes(fX)) continue;
            CX[fX] = XX[fX]
          } return CX
      }(XX, RX);
      if (Object.getOwnPropertySymbols) {
        var nX = Object.getOwnPropertySymbols(XX);
        for (fX = 0; nX.length > fX; fX++) RX.includes(CX = nX[fX]) || {}.propertyIsEnumerable.call(XX, CX) && (aX[CX] = XX[CX])
      }
      return aX
    }
    const Mn = "[redacted]",
      Un = /^[A-Za-z0-9+/\n\r]+=*$/,
      Fn = /^[A-Za-z0-9_-]+={0,2}$/,
      xn = /[-_]/,
      yn = /^data:[^,\s]*;base64,/i,
      kn = /^[A-Za-z0-9+/_-]+={0,2}$/,
      mn = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      vn = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      Kn = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      qn = /[\s<>"]/,
      Yn = new RegExp(Kn.source, "i"),
      Dn = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      In = new RegExp(`^${Dn.source}`, "i"),
      wn = new RegExp(Dn.source, "gi"),
      Hn = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      sn = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      On = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      gn = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      En = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      tn = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      rn = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      XA = /\b\d(?:[ ./-]?\d){12,}\b/g,
      RA = /\d+/g,
      CA = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      fA = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function aA(XX) {
      return function(XX) {
        return vn.test(XX)
      }(XX) || Hn.test(XX) || sn.test(XX)
    }

    function nA(XX) {
      return XX.split("&", 129).length > 128
    }

    function AA(XX, RX, CX) {
      return aA(XX) || RX.includes(";") && function(XX) {
        return XX.split(";").some((XX => aA(XX.split("=", 1)[0])))
      }(RX) ? Mn : Yn.test(RX) ? CX ? hA(RX, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : Mn : RX
    }

    function oA(XX, RX) {
      const CX = new URLSearchParams;
      let fX = !1,
        aX = !1;
      for (const [nX, AX] of new URLSearchParams(XX)) {
        const XX = PA(nX),
          oX = PA(AX);
        fX || (fX = XX !== nX || oX !== AX);
        const iX = AA(XX, oX, RX);
        fX || (fX = iX !== oX), aX = aA(XX) || iX !== oX, CX.append(XX, iX)
      }
      return {
        changed: fX,
        lastFieldSensitive: aX,
        serialized: CX.toString()
      }
    }

    function iA(XX, RX) {
      if (!XX.includes("=")) return {
        value: LA(XX, RX),
        lastFieldSensitive: !1
      };
      const CX = oA(XX, RX);
      return {
        value: CX.changed ? CX.serialized : XX,
        lastFieldSensitive: CX.lastFieldSensitive
      }
    }

    function LA(XX, RX) {
      return RX ? hA(XX, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : Yn.test(XX) ? Mn : XX
    }

    function cA(XX, RX, CX) {
      return "#" === XX ? !RX.fragment && (RX.fragment = !0) : "?" === XX && (RX.fragment ? "=" !== CX && !RX.fragmentQuery && (RX.fragmentQuery = !0) : !RX.query && (RX.query = !0))
    }

    function dA(XX, RX) {
      var CX;
      if (XX.length > 8192 && In.test(XX)) return Mn;
      const {
        address: fX,
        suffix: aX
      } = RX.stripPunctuation ? function(XX) {
        let RX = XX.length;
        for (; RX > 0 && ".,;:!?)]}'".includes(XX[RX - 1]);) RX--;
        return {
          address: XX.slice(0, RX),
          suffix: XX.slice(RX)
        }
      }(XX) : {
        address: XX,
        suffix: ""
      };
      let nX;
      try {
        nX = new URL(fX)
      } catch (XX) {
        return Mn + aX
      }
      const AX = nX.search.slice(1),
        oX = "" !== nX.hash,
        iX = function(XX) {
          const RX = XX.slice(1),
            CX = RX.indexOf("?");
          return 0 > CX ? {
            head: RX,
            tail: null
          } : {
            head: RX.slice(0, CX),
            tail: RX.slice(CX + 1)
          }
        }(nX.hash);
      if (nA(AX) || nA(iX.head) || nA(null !== (CX = iX.tail) && void 0 !== CX ? CX : "")) return Mn + aX;
      let LX = !1;
      (nX.username || nX.password) && (nX.username = Mn, nX.password = "", LX = !0);
      const cX = oA(AX, RX.allowNestedUrls);
      cX.changed && (nX.search = cX.serialized, LX = !0);
      const dX = iA(iX.head, RX.allowNestedUrls),
        hX = null === iX.tail ? null : (PX = iX.tail, dX.lastFieldSensitive ? {
          value: "" === PX ? "" : Mn,
          lastFieldSensitive: !0
        } : iA(PX, RX.allowNestedUrls));
      var PX;
      const GX = null === hX ? dX.value : `${dX.value}?${hX.value}`;
      GX !== nX.hash.slice(1) && (nX.hash = GX, LX = !0);
      const NX = oX ? null != hX ? hX : dX : cX;
      return (LX ? PA(nX.toString()) : fX) + (NX.lastFieldSensitive ? "" : aX)
    }

    function hA(XX, RX) {
      return XX.replace(Kn, (CX => function(XX, RX) {
        const CX = function(XX) {
          if (!XX.includes("://")) return [];
          const RX = [...XX.matchAll(wn)].map((XX => XX.index)),
            CX = [],
            fX = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let aX = 0,
            nX = !1,
            AX = "";
          for (let oX = 0; XX.length > oX && RX.length > aX; oX++) {
            RX[aX] === oX && (oX > 0 && "=" !== AX && CX.push(oX), aX++);
            const iX = XX[oX];
            cA(iX, fX, AX) ? (AX = iX, nX = !0) : nX && "=&".includes(iX) && (AX = iX)
          }
          return CX
        }(XX);
        if (0 === CX.length) return dA(XX, RX);
        let fX = "",
          aX = 0;
        for (const nX of CX) fX += dA(XX.slice(aX, nX), ua(ua({}, RX), {}, {
          stripPunctuation: !1
        })), aX = nX;
        return fX + dA(XX.slice(aX), RX)
      }(CX, ua(ua({}, RX), {}, {
        stripPunctuation: RX.stripPunctuation && CX.length !== XX.length
      }))))
    }

    function PA(XX) {
      return XX.replace(mn, Mn)
    }

    function GA(XX) {
      let RX = 0,
        CX = !1;
      for (let fX = XX.length - 1; fX >= 0; fX--) {
        let aX = XX.charCodeAt(fX) - 48;
        if (0 > aX || aX > 9) return !1;
        CX && (aX *= 2, aX > 9 && (aX -= 9)), RX += aX, CX = !CX
      }
      return RX % 10 == 0
    }

    function NA(XX) {
      const RX = [];
      for (let nX = RA.exec(XX); null !== nX; nX = RA.exec(XX)) RX.push({
        digits: nX[0],
        start: nX.index,
        end: nX.index + nX[0].length
      });
      let CX = "",
        fX = 0,
        aX = 0;
      for (; RX.length > aX;) {
        let nX = "",
          AX = -1;
        for (let XX = aX; RX.length > XX && (nX += RX[XX].digits, 19 >= nX.length); XX++) nX.length >= 13 && GA(nX) && (AX = XX);
        0 > AX ? aX++ : (CX += XX.slice(fX, RX[aX].start) + Mn, fX = RX[AX].end, aX = AX + 1)
      }
      return CX + XX.slice(fX)
    }
    const eA = {}.propertyIsEnumerable;

    function bA(XX, RX) {
      try {
        return uA(XX, RX, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (XX) {
        return []
      }
    }

    function QA(XX, RX, CX, fX) {
      if (0 >= CX.remainingNodes) return {
        stringValue: fa
      };
      if (CX.remainingNodes--, MC(XX)) return {
        boolValue: XX
      };
      if ("bigint" == typeof XX) return function(XX, RX) {
        const CX = XX.toString(),
          fX = BigInt("9223372036854775808");
        return XX >= fX || -fX > XX ? (null == RX || RX.debug(`Attribute ${CX} is outside the int64 range; encoding it as a string`), {
          stringValue: CX
        }) : {
          intValue: CX
        }
      }(XX, RX);
      if ("number" == typeof XX) {
        if (!Number.isFinite(XX)) return {
          stringValue: String(XX)
        };
        if (Number.isInteger(XX)) {
          if (Number.isSafeInteger(XX)) return {
            intValue: String(XX)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(XX)
          };
          const CX = BigInt(XX).toString();
          return XX >= 0x8000000000000000 || -0x8000000000000000 > XX ? (null == RX || RX.debug(`Attribute ${CX} is outside the int64 range; encoding it as a string`), {
            stringValue: CX
          }) : {
            intValue: CX
          }
        }
        return {
          doubleValue: XX
        }
      }
      if ("string" == typeof XX) return {
        stringValue: na(XX)
      };
      if ("function" == typeof XX) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof XX) return {
        stringValue: String(XX)
      };
      if ("object" == typeof XX && null !== XX) {
        if (CX.ancestors.has(XX)) return {
          stringValue: "[Circular]"
        };
        if (fX >= 20) return {
          stringValue: fa
        };
        if (XX instanceof Date) {
          const RX = XX.getTime(),
            CX = Number.isFinite(RX) ? XX.toISOString() : String(XX);
          return {
            stringValue: "string" == typeof CX ? na(CX) : String(CX)
          }
        }
        CX.ancestors.add(XX);
        try {
          try {
            const aX = XX.toJSON;
            if ("function" == typeof aX) return QA(aX.call(XX), RX, CX, fX + 1)
          } catch (XX) {}
          return TC(XX) ? {
            arrayValue: {
              values: TA(XX, RX, CX, fX + 1)
            }
          } : {
            kvlistValue: {
              values: uA(XX, RX, CX, fX + 1)
            }
          }
        } finally {
          CX.ancestors.delete(XX)
        }
      }
      return {
        stringValue: na(String(XX))
      }
    }

    function TA(XX, RX, CX, fX) {
      const aX = [],
        nX = Math.min(XX.length, 1e3);
      let AX = 0;
      for (; nX > AX && CX.remainingNodes > 0; AX++) try {
        const nX = AX in XX ? XX[AX] : void 0;
        if (pC(nX)) continue;
        aX.push(QA(nX, RX, CX, fX))
      } catch (XX) {
        aX.push({
          stringValue: aa
        })
      }
      return XX.length > AX && aX.push({
        stringValue: fa
      }), aX
    }

    function uA(XX, RX, CX, fX) {
      const aX = [];
      for (const nX in XX)
        if (eA.call(XX, nX)) {
          if (!nX) {
            null == RX || RX.debug("Dropping an attribute with an empty key");
            continue
          }
          if (aX.length >= 1e3 || 0 >= CX.remainingNodes) {
            null == RX || RX.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const AX = XX[nX];
            if (JC(AX) || zC(AX)) continue;
            aX.push({
              key: na(nX),
              value: QA(AX, RX, CX, fX)
            })
          } catch (XX) {
            aX.push({
              key: na(nX),
              value: {
                stringValue: aa
              }
            })
          }
        } return aX
    }

    function jA(XX, RX, CX) {
      return ua(ua(ua(ua({}, Aa({}, XX.resourceAttributes)), {}, {
        "service.name": XX.serviceName || "unknown_service"
      }, XX.environment && {
        "deployment.environment": XX.environment
      }), XX.serviceVersion && {
        "service.version": XX.serviceVersion
      }), {}, {
        "telemetry.sdk.name": RX,
        "telemetry.sdk.version": CX
      })
    }
    const SA = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function zA(XX, RX) {
      const CX = Aa({}, XX),
        fX = {};
      for (const aX of SA)({}).hasOwnProperty.call(CX, aX) && (fX[aX] = CX[aX], delete CX[aX]);
      return [...bA(CX, RX), ...bA(fX, RX)]
    }
    const WA = {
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
      ZA = {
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
      JA = ZA.info;

    function pA(XX) {
      try {
        return na(String(XX))
      } catch (XX) {
        return aa
      }
    }

    function BA(XX, RX, CX, fX) {
      const aX = XX.level || "info",
        {
          text: nX,
          number: AX
        } = ZA[aX] || JA,
        oX = function() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(XX) + "000000"
        }(BC(fX) ? fX : void 0),
        iX = {};
      RX.distinctId && (iX.posthogDistinctId = RX.distinctId), RX.sessionId && (iX.sessionId = RX.sessionId), RX.windowId && (iX["window.id"] = RX.windowId), pC(RX.sessionStartTimestamp) || (iX.sessionStartTimestamp = String(RX.sessionStartTimestamp)), pC(RX.lastActivityTimestamp) || (iX.lastActivityTimestamp = String(RX.lastActivityTimestamp)), RX.currentUrl && (iX["url.full"] = RX.currentUrl), RX.screenName && (iX["screen.name"] = RX.screenName), RX.appState && (iX["app.state"] = RX.appState), RX.activeFeatureFlags && RX.activeFeatureFlags.length > 0 && (iX.feature_flags = RX.activeFeatureFlags);
      const LX = ua({}, iX),
        cX = XX.attributes;
      if (cX) {
        let XX = [];
        try {
          XX = Object.keys(cX)
        } catch (RX) {
          XX = []
        }
        for (const CX of XX) {
          let XX;
          try {
            XX = cX[CX]
          } catch (RX) {
            XX = aa
          }
          Object.defineProperty(LX, CX, {
            value: XX,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const dX = {
        timeUnixNano: oX,
        observedTimeUnixNano: oX,
        severityNumber: AX,
        severityText: nX,
        body: {
          stringValue: pA(XX.body)
        },
        attributes: bA(LX, CX)
      };
      return XX.trace_id && (dX.traceId = XX.trace_id), XX.span_id && (dX.spanId = XX.span_id), zC(XX.trace_flags) || (dX.flags = XX.trace_flags), dX
    }

    function VA(XX, RX, CX) {
      return jA(XX, RX, CX)
    }

    function MA(XX, RX, CX, fX) {
      return {
        resourceLogs: [{
          resource: {
            attributes: zA(RX)
          },
          scopeLogs: [{
            scope: {
              name: CX,
              version: fX
            },
            logRecords: XX
          }]
        }]
      }
    }
    var UA = class {
      constructor(XX) {
        this._onFire = XX, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(XX) {
        this.clear(), this._firesAt = Date.now() + XX, this._timer = Ga((() => {
          this._timer = void 0, this._onFire()
        }), XX)
      }
      armNoEarlierThan(XX) {
        this._timer && Date.now() + XX <= this._firesAt || this.arm(XX)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function FA() {
      return .75 + .5 * Math.random()
    }

    function xA(XX, RX, CX, fX) {
      const aX = Math.min(Math.max(0, RX - 1), 6),
        nX = XX * Math.pow(2, aX);
      return Math.round((void 0 === fX ? nX : Math.min(nX, Math.max(fX, XX))) * CX)
    }
    var yA = class {
      constructor(XX, RX, CX, fX, aX) {
        let nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          AX = arguments.length > 6 ? arguments[6] : void 0;
        var oX;
        this._instance = XX, this._config = RX, this._logger = CX, this._getContext = fX, this._onReady = aX, this._waitForStoragePersist = nX, this._scopeName = AX, this._flushTimer = new UA((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new ia, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = RX.maxBufferSize, this._maxQueueSize = Math.max(null !== (oX = RX.maxQueueSize) && void 0 !== oX ? oX : RX.maxBufferSize, RX.maxBufferSize), this._flushIntervalMs = RX.flushIntervalMs, this._maxBatchRecordsPerPost = RX.maxBatchRecordsPerPost, this._rateCapWindowMs = RX.rateCapWindowMs, this._maxLogsPerInterval = RX.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(iC.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(XX, RX) {
        var CX;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == XX ? void 0 : XX.body)) return;
        const fX = this._runBeforeSend(XX);
        if (null === fX) return;
        if (!fX.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const aX = {
          record: BA(fX, null !== (CX = null == RX ? void 0 : RX.context) && void 0 !== CX ? CX : this._getContext(), this._logger, null == RX ? void 0 : RX.occurredAtMs)
        };
        this._onReady((() => this._enqueue(aX)))
      }
      _runBeforeSend(XX) {
        const RX = this._config.beforeSend;
        if (!RX) return XX;
        const CX = TC(RX) ? RX : [RX];
        let fX = XX;
        for (const aX of CX) try {
          const XX = aX(fX);
          if (!XX) return this._logger.info("Log was rejected in beforeSend function"), null;
          fX = XX
        } catch (XX) {
          return this._logger.error("Error in beforeSend function for log:", XX), null
        }
        return fX
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const XX = Date.now(),
          RX = XX - this._intervalWindowStart;
        return this._rateCapWindowMs > RX && RX >= 0 || (this._intervalWindowStart = XX, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var XX = this;
        return DC((function*() {
          if (!XX._instance.isDisabled) return XX._flushPromise || (XX._flushPromise = XX._flushInner().finally((() => {
            XX._flushPromise = null
          }))), XX._flushPromise
        }))()
      }
      _flushInner() {
        var XX = this;
        return DC((function*() {
          var RX;
          XX._flushTimer.clear();
          let CX = null !== (RX = XX._instance.getPersistedProperty(iC.LogsQueue)) && void 0 !== RX ? RX : [];
          if (0 === CX.length) return;
          const fX = CX.length;
          let aX = 0;
          for (; CX.length > 0 && fX > aX;) {
            var nX, AX;
            const RX = XX._queueGeneration;
            XX._evictedSinceAdvance = 0;
            const fX = Math.min(CX.length, XX._maxBatchRecordsPerPost),
              oX = CX.slice(0, fX),
              iX = MA(oX.map((XX => XX.record)), XX._buildResourceAttributes(), null !== (nX = XX._scopeName) && void 0 !== nX ? nX : XX._instance.getLibraryId(), XX._instance.getLibraryVersion()),
              LX = yield XX._instance._sendLogsBatch(iX);
            if (XX._queueGeneration !== RX) return;
            if ("too-large" === LX.kind && oX.length > 1) XX._maxBatchRecordsPerPost = Math.max(1, Math.floor(oX.length / 2)), XX._logger.warn(`Logs batch of size ${oX.length} was too large for the ingestion endpoint, reducing batch size to ${XX._maxBatchRecordsPerPost}`);
            else {
              if (XX._retryAfter.record(LX), XX._flushTimer.pending && XX._flushTimer.arm(Math.max(XX._flushIntervalMs, XX._retryAfter.remainingMs())), "retry-later" === LX.kind) throw LX.error;
              if ("too-large" === LX.kind ? XX._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === LX.kind && XX._config.maxBatchRecordsPerPost > XX._maxBatchRecordsPerPost && (XX._maxBatchRecordsPerPost = Math.min(XX._config.maxBatchRecordsPerPost, XX._maxBatchRecordsPerPost + 1)), yield XX._persistQueueAdvance(oX.length), CX = null !== (AX = XX._instance.getPersistedProperty(iC.LogsQueue)) && void 0 !== AX ? AX : [], aX += oX.length, "fatal" === LX.kind) throw LX.error
            }
          }
        }))()
      }
      _persistQueueAdvance(XX) {
        var RX = this;
        return DC((function*() {
          var CX;
          const fX = Math.max(0, XX - RX._evictedSinceAdvance),
            aX = null !== (CX = RX._instance.getPersistedProperty(iC.LogsQueue)) && void 0 !== CX ? CX : [];
          RX._instance.setPersistedProperty(iC.LogsQueue, aX.slice(fX)), yield RX._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return VA(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(XX) {
        var RX;
        if (this._instance.optedOut) return;
        const CX = null !== (RX = this._instance.getPersistedProperty(iC.LogsQueue)) && void 0 !== RX ? RX : [];
        this._maxQueueSize > CX.length || (CX.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), CX.push(XX), this._instance.setPersistedProperty(iC.LogsQueue, CX), this._maxBufferSize > CX.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(xA(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const XX = this._instance.getPersistedProperty(iC.LogsQueue);
        return !!XX && XX.length > 0
      }
      shutdown(XX) {
        var RX = this;
        return DC((function*() {
          RX._flushTimer.clear();
          const CX = RX.flush().catch((() => {}));
          void 0 !== XX ? yield Na(CX, XX): yield CX
        }))()
      }
      flushWithTimeout(XX) {
        var RX = this;
        return DC((function*() {
          const CX = RX.flush();
          yield Na(CX, XX, (() => {
            CX.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (XX => {
          this._consecutiveFlushFailures++, this._flushJitter = FA(), this._logger.error("PostHog logs flush failed:", XX)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const kA = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function mA(XX) {
      return String(XX) + "000000"
    }

    function vA(XX, RX, CX, fX) {
      let aX = "";
      return fX && (aX = Object.keys(fX).sort().map((XX => `${JSON.stringify(XX)}:${JSON.stringify(fX[XX])}`)).join(",")), `${XX}\0${RX}\0${null!=CX?CX:""}\0${aX}`
    }
    var KA = class {
      constructor(XX, RX, CX) {
        this._instance = XX, this._config = RX, this._logger = CX, this._series = new Map, this._flushTimer = new UA((() => this.flush().catch((XX => {
          this._logger.error("Metrics flush failed:", XX)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new ia, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: XX,
          type: "count",
          value: RX,
          unit: null == CX ? void 0 : CX.unit,
          attributes: null == CX ? void 0 : CX.attributes
        })
      }
      gauge(XX, RX, CX) {
        this._capture({
          name: XX,
          type: "gauge",
          value: RX,
          unit: null == CX ? void 0 : CX.unit,
          attributes: null == CX ? void 0 : CX.attributes
        })
      }
      histogram(XX, RX, CX) {
        this._capture({
          name: XX,
          type: "histogram",
          value: RX,
          unit: null == CX ? void 0 : CX.unit,
          attributes: null == CX ? void 0 : CX.attributes
        })
      }
      flush() {
        var XX = this;
        const RX = this._flushPromise,
          CX = function() {
            var CX = DC((function*() {
              RX && (yield RX.catch((() => {}))), yield XX._doFlush()
            }));
            return function() {
              return CX.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === CX && (this._flushPromise = null)
          }));
        return this._flushPromise = CX, CX
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const XX = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(XX)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(XX) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const RX = this._runBeforeSend(XX);
        if (null === RX) return;
        if (!RX.name || "string" != typeof RX.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof RX.value || !Number.isFinite(RX.value)) return void this._logger.warn(`Dropping metric '${RX.name}': value must be a finite number`);
        if ("count" === RX.type && 0 > RX.value) return void this._logger.warn(`Dropping count '${RX.name}': counters are monotonic, value must be >= 0`);
        let CX, fX;
        try {
          CX = RX.attributes ? ua({}, RX.attributes) : void 0, fX = vA(RX.type, RX.name, RX.unit, CX)
        } catch (XX) {
          return void this._logger.warn(`Dropping metric '${RX.name}': attributes could not be serialized`, XX)
        }
        let aX = this._series.get(fX);
        if (!aX) {
          if (!this._admitNewSeries()) return;
          aX = {
            name: RX.name,
            type: RX.type,
            unit: RX.unit,
            attributes: CX,
            windowStartMs: Date.now()
          }, this._series.set(fX, aX)
        }
        const nX = this._typeByName.get(RX.name);
        void 0 === nX ? this._typeByName.set(RX.name, RX.type) : nX === RX.type || this._typeCollisionWarned.has(RX.name) || (this._typeCollisionWarned.add(RX.name), this._logger.warn(`Metric name '${RX.name}' is already used as a ${nX}; recording it as a ${RX.type} too will blend both series in charts. Use a distinct name.`)), this._fold(aX, RX.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(XX, RX) {
        switch (XX.type) {
          case "count":
            var CX;
            XX.total = (null !== (CX = XX.total) && void 0 !== CX ? CX : 0) + RX;
            break;
          case "gauge":
            XX.last = RX;
            break;
          case "histogram": {
            XX.hist || (XX.hist = {
              count: 0,
              sum: 0,
              min: RX,
              max: RX,
              bucketCounts: new Array(kA.length + 1).fill(0)
            });
            const CX = XX.hist;
            CX.count += 1, CX.sum += RX, CX.min = Math.min(CX.min, RX), CX.max = Math.max(CX.max, RX), CX.bucketCounts[function(XX, RX) {
              for (let CX = 0; RX.length > CX; CX++)
                if (RX[CX] >= XX) return CX;
              return RX.length
            }(RX, kA)] += 1;
            break
          }
        }
      }
      _runBeforeSend(XX) {
        const RX = this._config.beforeSend;
        if (!RX) return XX;
        const CX = TC(RX) ? RX : [RX];
        let fX = XX;
        for (const aX of CX) try {
          const XX = aX(fX);
          if (!XX) return this._logger.info("Metric was rejected in beforeSend function"), null;
          fX = XX
        } catch (XX) {
          return this._logger.error("Error in beforeSend function for metric:", XX), null
        }
        return fX
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(xA(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var XX = this;
        return DC((function*() {
          if (XX._flushTimer.clear(), 0 === XX._series.size) return;
          const RX = XX._series;
          XX._series = new Map, XX._seriesCapWarned = !1, XX._typeByName = new Map, XX._typeCollisionWarned = new Set;
          const CX = XX._generation,
            fX = yield XX._instance._sendMetricsBatch(XX._buildPayload(RX));
          if (CX === XX._generation) switch (XX._retryAfter.record(fX), "retry-later" === fX.kind ? (XX._consecutiveFlushFailures++, XX._flushJitter = FA()) : (XX._consecutiveFlushFailures = 0, XX._flushJitter = 1), XX._flushTimer.pending && XX._flushTimer.arm(XX._nextFlushDelay()), fX.kind) {
            case "ok":
              return;
            case "retry-later":
              return XX._mergeWindowBack(RX), void XX._flushTimer.armNoEarlierThan(XX._nextFlushDelay());
            case "too-large":
              return void XX._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void XX._logger.error("Failed to send metrics batch:", fX.error)
          }
        }))()
      }
      _buildPayload(XX) {
        return RX = this._buildMetrics(XX), CX = function(XX, RX, CX) {
          return jA(XX, RX, CX)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), fX = this._instance.getLibraryId(), aX = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: zA(CX)
            },
            scopeMetrics: [{
              scope: {
                name: fX,
                version: aX
              },
              metrics: RX
            }]
          }]
        };
        var RX, CX, fX, aX
      }
      _buildMetrics(XX) {
        const RX = mA(Date.now()),
          CX = new Map;
        for (const AX of XX.values()) {
          var fX;
          const XX = vA(AX.type, AX.name, AX.unit, void 0);
          let oX = CX.get(XX);
          oX || (oX = ua({
            name: AX.name
          }, AX.unit && {
            unit: AX.unit
          }), "count" === AX.type ? oX.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === AX.type ? oX.gauge = {
            dataPoints: []
          } : oX.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, CX.set(XX, oX));
          const iX = bA(null !== (fX = AX.attributes) && void 0 !== fX ? fX : {}, this._logger),
            LX = mA(AX.windowStartMs);
          if ("count" === AX.type) {
            var aX;
            const XX = {
              attributes: iX,
              startTimeUnixNano: LX,
              timeUnixNano: RX,
              asDouble: null !== (aX = AX.total) && void 0 !== aX ? aX : 0
            };
            oX.sum.dataPoints.push(XX)
          } else if ("gauge" === AX.type) {
            var nX;
            const XX = {
              attributes: iX,
              timeUnixNano: RX,
              asDouble: null !== (nX = AX.last) && void 0 !== nX ? nX : 0
            };
            oX.gauge.dataPoints.push(XX)
          } else AX.hist && oX.histogram.dataPoints.push({
            attributes: iX,
            startTimeUnixNano: LX,
            timeUnixNano: RX,
            count: AX.hist.count,
            sum: AX.hist.sum,
            min: AX.hist.min,
            max: AX.hist.max,
            bucketCounts: AX.hist.bucketCounts,
            explicitBounds: kA
          })
        }
        return Array.from(CX.values())
      }
      _mergeWindowBack(XX) {
        for (const [fX, aX] of XX) {
          const XX = this._series.get(fX);
          if (XX) switch (XX.windowStartMs = Math.min(XX.windowStartMs, aX.windowStartMs), XX.type) {
            case "count":
              var RX, CX;
              XX.total = (null !== (RX = XX.total) && void 0 !== RX ? RX : 0) + (null !== (CX = aX.total) && void 0 !== CX ? CX : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (aX.hist)
                if (XX.hist) {
                  XX.hist.count += aX.hist.count, XX.hist.sum += aX.hist.sum, XX.hist.min = Math.min(XX.hist.min, aX.hist.min), XX.hist.max = Math.max(XX.hist.max, aX.hist.max);
                  for (let RX = 0; XX.hist.bucketCounts.length > RX; RX++) XX.hist.bucketCounts[RX] += aX.hist.bucketCounts[RX]
                } else XX.hist = aX.hist
          } else this._admitNewSeries() && this._series.set(fX, aX)
        }
      }
    };
    const qA = function(XX) {
        let {
          debugEnabled: RX
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const CX = {
          _log(CX) {
            let fX;
            try {
              fX = typeof window > "u" ? void 0 : window
            } catch (XX) {
              return
            }
            for (var nX = arguments.length, AX = new Array(nX > 1 ? nX - 1 : 0), oX = 1; oX < nX; oX++) AX[oX - 1] = arguments[oX];
            fX && (aX.DEBUG || fX.POSTHOG_DEBUG || RX) && !zC(fX.console) && fX.console && ("__rrweb_original__" in fX.console[CX] ? fX.console[CX].__rrweb_original__ : fX.console[CX])(XX, ...AX)
          },
          debug() {
            for (var XX = arguments.length, RX = new Array(XX), fX = 0; fX < XX; fX++) RX[fX] = arguments[fX];
            CX._log("debug", ...RX)
          },
          info() {
            for (var XX = arguments.length, RX = new Array(XX), fX = 0; fX < XX; fX++) RX[fX] = arguments[fX];
            CX._log("log", ...RX)
          },
          warn() {
            for (var XX = arguments.length, RX = new Array(XX), fX = 0; fX < XX; fX++) RX[fX] = arguments[fX];
            CX._log("warn", ...RX)
          },
          error() {
            for (var XX = arguments.length, RX = new Array(XX), fX = 0; fX < XX; fX++) RX[fX] = arguments[fX];
            CX._log("error", ...RX)
          },
          critical() {
            for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
            console.error(XX, ...CX)
          },
          uninitializedWarning(XX) {
            CX.error(`You must initialize PostHog before calling ${XX}`)
          },
          createLogger: (RX, CX) => qA(`${XX} ${RX}`, CX)
        };
        return CX
      },
      lA = qA("[PostHog.js]"),
      YA = lA.createLogger;

    function DA(XX, RX) {
      TC(XX) && XX.forEach(RX)
    }

    function IA(XX, RX) {
      if (!pC(XX))
        if (TC(XX)) XX.forEach(RX);
        else if ((XX => XX instanceof FormData)(XX)) XX.forEach(((XX, CX) => RX(XX, CX)));
      else
        for (const CX in XX) bC.call(XX, CX) && RX(XX[CX], CX)
    }
    const wA = function(XX) {
      for (var RX = arguments.length, CX = new Array(RX > 1 ? RX - 1 : 0), fX = 1; fX < RX; fX++) CX[fX - 1] = arguments[fX];
      for (const aX of CX)
        for (const RX in aX) void 0 !== aX[RX] && (XX[RX] = aX[RX]);
      return XX
    };

    function HA(XX) {
      const RX = Object.keys(XX);
      let CX = RX.length;
      const fX = new Array(CX);
      for (; CX--;) fX[CX] = [RX[CX], XX[RX[CX]]];
      return fX
    }
    const sA = function(XX) {
        return function() {
          try {
            for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
            return XX.apply(this, CX)
          } catch (XX) {
            lA.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), lA.critical(XX)
          }
        }
      },
      OA = function(XX) {
        const RX = {};
        return IA(XX, (function(XX, CX) {
          (WC(XX) && XX.length > 0 || BC(XX)) && (RX[CX] = XX)
        })), RX
      };

    function gA(XX) {
      const RX = ua({}, XX);
      for (const CX of ["name", "message", "stack", "cause", "errors"]) try {
        CX in XX && (RX[CX] = XX[CX])
      } catch (XX) {}
      return RX
    }
    const EA = ["herokuapp.com", "vercel.app", "netlify.app"];

    function tA(XX) {
      const RX = null == XX ? void 0 : XX.hostname;
      if (!WC(RX)) return !1;
      const CX = RX.split(".").slice(-2).join(".");
      for (const fX of EA)
        if (CX === fX) return !1;
      return !0
    }

    function rA(XX, RX, CX, fX) {
      const {
        capture: aX = !1,
        passive: nX = !0
      } = null != fX ? fX : {};
      null == XX || XX.addEventListener(RX, CX, {
        capture: aX,
        passive: nX
      })
    }

    function Xo(XX) {
      return "ph_toolbar_internal" === XX.name
    }
    const Ro = XX => {
      if (rR) {
        try {
          const RX = XX + "=",
            CX = rR.cookie.split(";").filter((XX => XX.length));
          for (let XX = 0; CX.length > XX; XX++) {
            let fX = CX[XX];
            for (;
              " " == fX.charAt(0);) fX = fX.substring(1, fX.length);
            if (0 === fX.indexOf(RX)) return decodeURIComponent(fX.substring(RX.length, fX.length))
          }
        } catch (XX) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(XX) {
      return 0 > XX ? Math.ceil(XX) : Math.floor(XX)
    }), Number.isInteger || (Number.isInteger = function(XX) {
      return BC(XX) && isFinite(XX) && Math.floor(XX) === XX
    });
    var Co = class XX {
        constructor(XX) {
          if (this.bytes = XX, 16 !== XX.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(RX, CX, fX, aX) {
          if (!Number.isInteger(RX) || !Number.isInteger(CX) || !Number.isInteger(fX) || !Number.isInteger(aX) || 0 > RX || 0 > CX || 0 > fX || 0 > aX || RX > 0xffffffffffff || CX > 4095 || fX > 1073741823 || aX > 4294967295) throw new RangeError("invalid field value");
          const nX = new Uint8Array(16);
          return nX[0] = RX / Math.pow(2, 40), nX[1] = RX / Math.pow(2, 32), nX[2] = RX / Math.pow(2, 24), nX[3] = RX / Math.pow(2, 16), nX[4] = RX / 256, nX[5] = RX, nX[6] = 112 | CX >>> 8, nX[7] = CX, nX[8] = 128 | fX >>> 24, nX[9] = fX >>> 16, nX[10] = fX >>> 8, nX[11] = fX, nX[12] = aX >>> 24, nX[13] = aX >>> 16, nX[14] = aX >>> 8, nX[15] = aX, new XX(nX)
        }
        toString() {
          let XX = "";
          for (let RX = 0; this.bytes.length > RX; RX++) XX = XX + (this.bytes[RX] >>> 4).toString(16) + (15 & this.bytes[RX]).toString(16), 3 !== RX && 5 !== RX && 7 !== RX && 9 !== RX || (XX += "-");
          if (36 !== XX.length) throw new Error("Invalid UUIDv7 was generated");
          return XX
        }
        clone() {
          return new XX(this.bytes.slice(0))
        }
        equals(XX) {
          return 0 === this.compareTo(XX)
        }
        compareTo(XX) {
          for (let RX = 0; 16 > RX; RX++) {
            const CX = this.bytes[RX] - XX.bytes[RX];
            if (0 !== CX) return Math.sign(CX)
          }
          return 0
        }
      },
      fo = class {
        generate() {
          const XX = this.generateOrAbort();
          if (!zC(XX)) return XX;
          {
            this._timestamp = 0;
            const XX = this.generateOrAbort();
            if (zC(XX)) throw new Error("Could not generate UUID after timestamp reset");
            return XX
          }
        }
        generateOrAbort() {
          const XX = (() => {
            const XX = Date.now();
            return BC(XX) && isFinite(XX) ? Math.min(Math.max(Math.floor(XX), 0), 0xffffffffffff) : 0
          })();
          if (XX > this._timestamp) this._timestamp = XX, this._resetCounter();
          else {
            if (this._timestamp >= XX + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return Co.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new no
        }
      };
    let ao = XX => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let RX = 0; XX.length > RX; RX++) XX[RX] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return XX
    };
    gR && !zC(gR.crypto) && crypto.getRandomValues && (ao = XX => crypto.getRandomValues(XX));
    var no = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (ao(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let Ao;
    const oo = () => io().toString(),
      io = () => (Ao || (Ao = new fo)).generate();
    let Lo = "";
    const co = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let ho = null;
    const Po = {
      _is_supported() {
        if (!JC(ho)) return ho;
        if (ho = !1, rR) try {
          const XX = `__ph_cookie_support_${oo()}`;
          Po._set(XX, "xyz"), ho = '"xyz"' === Ro(XX), Po._remove(XX)
        } catch (fX) {
          ho = !1
        }
        return ho
      },
      _error(XX) {
        lA.error("cookieStore error: " + XX)
      },
      _get: Ro,
      _parse(XX) {
        let RX;
        try {
          RX = JSON.parse(Po._get(XX)) || {}
        } catch (XX) {}
        return RX
      },
      _set(XX, RX, CX, fX, aX) {
        if (!rR) return !1;
        try {
          let nX = "",
            AX = "";
          const oX = function(XX, RX) {
            if (RX) {
              let RX = function(XX) {
                let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rR;
                if (Lo) return Lo;
                if (!RX) return "";
                if (["localhost", "127.0.0.1"].includes(XX)) return "";
                const CX = XX.split(".");
                let fX = Math.min(CX.length, 8);
                const aX = "dmn_chk_" + oo();
                for (; !Lo && fX--;) {
                  const XX = CX.slice(fX).join("."),
                    nX = aX + "=1;domain=." + XX + ";path=/";
                  RX.cookie = nX + ";max-age=3", RX.cookie.includes(aX) && (RX.cookie = nX + ";max-age=0", Lo = XX)
                }
                return Lo
              }(XX);
              if (!RX) {
                const CX = (XX => {
                  const RX = XX.match(co);
                  return RX ? RX[0] : ""
                })(XX);
                CX !== RX && lA.info("Warning: cookie subdomain discovery mismatch", CX, RX), RX = CX
              }
              return RX ? "; domain=." + RX : ""
            }
            return ""
          }(rR.location.hostname, fX);
          if (CX) {
            const XX = new Date;
            XX.setTime(XX.getTime() + 864e5 * CX), nX = "; expires=" + XX.toUTCString()
          }
          aX && (AX = "; secure");
          const iX = XX + "=" + encodeURIComponent(JSON.stringify(RX)) + nX + "; SameSite=Lax; path=/" + oX + AX;
          return iX.length > 3686.4 && lA.warn("cookieStore warning: large cookie, len=" + iX.length), rR.cookie = iX, !0
        } catch (XX) {
          return !1
        }
      },
      _remove(XX, RX) {
        if ((null == rR ? void 0 : rR.cookie) && (!RX || !JC(Ro(XX)))) try {
          Po._set(XX, "", -1, RX)
        } catch (XX) {
          return
        }
      }
    };
    let Go = null;
    const No = {
        _is_supported() {
          if (!JC(Go)) return Go;
          let XX = !0;
          if (zC(gR)) XX = !1;
          else try {
            const RX = "__mplssupport__";
            No._set(RX, "xyz"), '"xyz"' !== No._get(RX) && (XX = !1), No._remove(RX)
          } catch (aX) {
            XX = !1
          }
          return XX || lA.error("localStorage unsupported; falling back to cookie store"), Go = XX, XX
        },
        _error(XX) {
          lA.error("localStorage error: " + XX)
        },
        _get(XX) {
          try {
            return null == gR ? void 0 : gR.localStorage.getItem(XX)
          } catch (XX) {
            No._error(XX)
          }
          return null
        },
        _parse(XX) {
          try {
            return JSON.parse(No._get(XX)) || {}
          } catch (XX) {}
          return null
        },
        _set(XX, RX) {
          try {
            return null == gR || gR.localStorage.setItem(XX, JSON.stringify(RX)), !0
          } catch (XX) {
            No._error(XX)
          }
          return !1
        },
        _remove(XX) {
          try {
            null == gR || gR.localStorage.removeItem(XX)
          } catch (XX) {
            No._error(XX)
          }
        }
      },
      eo = [NX, oX, PX, iX, QX, dX, cX, LX, eX],
      bo = [WX, zX, tX, rX, WR, zR, VX, QR],
      Qo = XX => XX + "_cpm",
      To = ["__proto__", "constructor", "prototype"],
      uo = XX => {
        if (!jC(XX)) return {};
        const RX = {};
        return Object.keys(XX).forEach((CX => {
          -1 === To.indexOf(CX) && (RX[CX] = XX[CX])
        })), RX
      },
      jo = function(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const CX = {};
        return [...bo, ...RX].forEach((RX => {
          const fX = XX[RX];
          zC(fX) || JC(fX) || "" === fX || (CX[RX] = fX)
        })), CX
      },
      So = XX => {
        let RX = 5381,
          CX = 2166136261;
        for (let fX = 0; XX.length > fX; fX++) {
          const aX = XX.charCodeAt(fX);
          RX = 33 * RX ^ aX, CX = Math.imul(CX ^ aX, 16777619)
        }
        return XX.length.toString(36) + "." + (RX >>> 0).toString(36) + "." + (CX >>> 0).toString(36)
      },
      zo = (XX, RX) => ({
        p: RX,
        f: So(JSON.stringify(XX))
      }),
      Wo = (XX, RX) => {
        if (!RX) return {
          properties: [],
          isValid: !1
        };
        try {
          const CX = Po._parse(Qo(XX)),
            fX = (null == CX ? void 0 : CX.f) === So(RX) && TC(CX.p);
          return {
            properties: fX ? CX.p : [],
            isValid: fX
          }
        } catch (XX) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      Zo = (XX, RX) => RX + "|" + (Po._get(Qo(XX)) || ""),
      Jo = {},
      po = {
        _is_supported: () => !0,
        _error(XX) {
          lA.error("memoryStorage error: " + XX)
        },
        _get: XX => XX in Jo ? Jo[XX] : null,
        _parse: XX => XX in Jo ? Jo[XX] : null,
        _set: (XX, RX) => (Jo[XX] = RX, !0),
        _remove(XX) {
          delete Jo[XX]
        }
      };
    let Bo = null;
    const Vo = {
      _is_supported() {
        if (!JC(Bo)) return Bo;
        if (Bo = !0, zC(gR)) Bo = !1;
        else try {
          const XX = "__support__";
          Vo._set(XX, "xyz"), '"xyz"' !== Vo._get(XX) && (Bo = !1), Vo._remove(XX)
        } catch (fX) {
          Bo = !1
        }
        return Bo
      },
      _error(XX) {
        lA.error("sessionStorage error: ", XX)
      },
      _get(XX) {
        try {
          return null == gR ? void 0 : gR.sessionStorage.getItem(XX)
        } catch (XX) {
          Vo._error(XX)
        }
        return null
      },
      _parse(XX) {
        try {
          return JSON.parse(Vo._get(XX)) || null
        } catch (XX) {}
        return null
      },
      _set(XX, RX) {
        try {
          return null == gR || gR.sessionStorage.setItem(XX, JSON.stringify(RX)), !0
        } catch (XX) {
          Vo._error(XX)
        }
        return !1
      },
      _remove(XX) {
        try {
          null == gR || gR.sessionStorage.removeItem(XX)
        } catch (XX) {
          Vo._error(XX)
        }
      }
    };
    var Mo = class {
      constructor(XX) {
        this._instance = XX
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
      optInOut(XX) {
        this.xN._set(this._storageKey, XX ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.xN._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: XX,
          opt_out_capturing_cookie_prefix: RX,
          consent_persistence_name: CX
        } = this._instance.config;
        return CX || (RX ? RX + XX : "__ph_opt_in_out_" + XX)
      }
      get _storedConsent() {
        const XX = this.xN._get(this._storageKey);
        return qC(XX) ? 1 : hC(lC, XX) ? 0 : -1
      }
      get xN() {
        const XX = this._config.opt_out_capturing_persistence_type,
          RX = "localStorage" === XX ? No : Po,
          CX = RX._is_supported() ? RX : po;
        if (!this._persistentStore || this._persistentStore !== CX) {
          this._persistentStore = CX;
          const RX = "localStorage" === XX ? Po : No;
          RX._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(qC(RX._get(this._storageKey))), RX._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == tR ? void 0 : tR.doNotTrack, null == tR ? void 0 : tR.msDoNotTrack, oC.doNotTrack, null == tR ? void 0 : tR.globalPrivacyControl].some((XX => qC(XX)))
      }
    };

    function Uo(XX, RX) {
      var CX;
      const fX = null == XX || null === (CX = XX.config) || void 0 === CX ? void 0 : CX.get_current_url;
      if (!uC(fX)) return RX;
      try {
        const XX = fX(RX);
        return WC(XX) && XX ? XX : RX
      } catch (XX) {
        return lA.error("Error in get_current_url, falling back to window.location.href", XX), RX
      }
    }

    function Fo(XX) {
      var RX;
      return XX instanceof Element && ("__POSTHOG_TOOLBAR__" === XX.id || !!(null === (RX = XX.closest) || void 0 === RX ? void 0 : RX.call(XX, ".toolbar-global-fade-container")))
    }

    function xo(XX) {
      return !!XX && 1 === XX.nodeType
    }

    function yo(XX, RX) {
      return !!XX && !!XX.tagName && XX.tagName.toLowerCase() === RX.toLowerCase()
    }

    function ko(XX) {
      return !!XX && 3 === XX.nodeType
    }

    function mo(XX) {
      return !!XX && 11 === XX.nodeType && xo(XX.host)
    }

    function vo(XX) {
      return XX ? PC(XX).split(/\s+/) : []
    }

    function Ko(XX, RX) {
      const CX = function(XX) {
        var RX;
        const CX = null == gR || null === (RX = gR.location) || void 0 === RX ? void 0 : RX.href;
        return zC(CX) ? void 0 : Uo(XX, CX)
      }(RX);
      return !!(CX && XX && XX.some((XX => CX.match(XX))))
    }

    function qo(XX) {
      let RX = "";
      switch (typeof XX.className) {
        case "string":
          RX = XX.className;
          break;
        case "object":
          RX = (XX.className && "baseVal" in XX.className ? XX.className.baseVal : null) || XX.getAttribute("class") || "";
          break;
        default:
          RX = ""
      }
      return vo(RX)
    }

    function Yo(XX) {
      return pC(XX) ? null : PC(XX).split(/(\s+)/).filter((XX => ui(XX))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function Do(XX) {
      let RX = "";
      return ci(XX) && !di(XX) && XX.childNodes && XX.childNodes.length && IA(XX.childNodes, (function(XX) {
        var CX;
        ko(XX) && XX.textContent && (RX += null !== (CX = Yo(XX.textContent)) && void 0 !== CX ? CX : "")
      })), PC(RX)
    }

    function Io(XX) {
      var RX;
      return zC(XX.target) ? XX.srcElement || null : (null === (RX = XX.target) || void 0 === RX ? void 0 : RX.shadowRoot) ? XX.composedPath()[0] || null : XX.target || null
    }
    const wo = ["a", "button", "form", "input", "select", "textarea", "label"];

    function Ho(XX, RX) {
      const CX = XX.matches || XX.matchesSelector || XX.msMatchesSelector || XX.mozMatchesSelector || XX.webkitMatchesSelector || XX.oMatchesSelector;
      try {
        return !!CX && CX.call(XX, RX)
      } catch (XX) {
        return !1
      }
    }

    function so(XX, RX) {
      if (zC(RX)) return !0;
      for (const CX of XX)
        if (RX.some((XX => Ho(CX, XX)))) return !0;
      return !1
    }

    function Oo(XX) {
      const RX = XX.parentNode;
      return !(!RX || !xo(RX)) && RX
    }
    const go = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      Eo = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      to = [...Eo, "+", "-", "\u2212", "\u2013"],
      ro = to.length + 10,
      Xi = ["button", "a", "input", "select", "textarea", "label"],
      Ri = ["button", "link", "tab", "menuitem", "option"],
      Ci = (XX, RX) => /[a-z0-9]/i.test(RX) ? hC(to, RX) ? new RegExp(`\\b${RX}\\b`).test(XX) : XX.includes(RX) : XX === RX,
      fi = XX => hC(Xi, XX.tagName.toLowerCase()) || hC(Ri, (XX.getAttribute("role") || "").toLowerCase());

    function ai(XX) {
      let RX = "",
        CX = "";
      const fX = XX => {
        xo(XX) && ci(XX) && !di(XX) && (RX += ` ${Do(XX)}`, CX = CX || XX.getAttribute("aria-label") || "", IA(XX.childNodes, fX))
      };
      fX(XX), RX = PC(RX.replace(/\s+/g, " "));
      const aX = (ui(RX) ? RX : "").toLowerCase(),
        nX = XX.getAttribute("aria-label") || (aX ? "" : CX);
      return {
        safeText: aX,
        ariaLabel: PC(nX).toLowerCase()
      }
    }
    const ni = [".ph-no-rageclick", ".ph-no-capture"],
      Ai = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function oi(XX, RX) {
      if (!gR || ii(XX)) return !1;
      let CX, fX, aX;
      var nX, AX;
      if (MC(RX) ? (CX = !!RX && ni, fX = void 0, aX = !1) : (CX = null !== (nX = null == RX ? void 0 : RX.css_selector_ignorelist) && void 0 !== nX ? nX : ni, fX = null == RX ? void 0 : RX.content_ignorelist, aX = null !== (AX = null == RX ? void 0 : RX.ignore_text_selection) && void 0 !== AX && AX), !1 === CX) return !1;
      if (aX && function(XX) {
          return !(!XX || !xo(XX)) && (!!yo(XX, "textarea") || (yo(XX, "input") ? hC(Ai, (XX.getAttribute("type") || "").toLowerCase()) : function(XX) {
            var RX;
            if (XX.isContentEditable) return !0;
            const CX = null === (RX = XX.getAttribute) || void 0 === RX ? void 0 : RX.call(XX, "contenteditable");
            return "true" === CX || "" === CX
          }(XX)))
        }(XX)) return !1;
      const {
        targetElementList: oX
      } = Li(XX, !1);
      return !(fX && function(XX, RX) {
        let CX, {
          safeText: fX,
          ariaLabel: aX
        } = RX;
        if (!0 === XX) CX = Eo;
        else {
          if (!TC(XX)) return !1;
          if (XX.length > ro) return lA.error(`[PostHog] content_ignorelist array cannot exceed ${ro} items. Use css_selector_ignorelist for more complex matching.`), !1;
          CX = XX.map((XX => XX.toLowerCase()))
        }
        return CX.some((XX => Ci(fX, XX) || Ci(aX, XX)))
      }(fX, function(XX, RX) {
        for (const CX of RX)
          if (fi(CX)) return ai(CX);
        for (const CX of RX) {
          try {
            if ("pointer" !== (null == gR ? void 0 : gR.getComputedStyle(CX).getPropertyValue("cursor"))) break
          } catch (XX) {
            break
          }
          const RX = ai(CX);
          if (RX.safeText || RX.ariaLabel) return RX
        }
        return ai(XX)
      }(XX, oX)) || so(oX, CX))
    }
    const ii = XX => !XX || yo(XX, "html") || !xo(XX),
      Li = (XX, RX) => {
        if (!gR || ii(XX)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let CX = !1;
        const fX = [XX];
        let aX = XX;
        for (; aX.parentNode && !yo(aX, "body");) {
          if (mo(aX.parentNode)) {
            fX.push(aX.parentNode.host), aX = aX.parentNode.host;
            continue
          }
          const nX = Oo(aX);
          if (!nX) break;
          if (RX || wo.indexOf(nX.tagName.toLowerCase()) > -1) CX = !0;
          else try {
            const XX = gR.getComputedStyle(nX);
            XX && "pointer" === XX.getPropertyValue("cursor") && (CX = !0)
          } catch (XX) {}
          fX.push(nX), aX = nX
        }
        return {
          parentIsUsefulElement: CX,
          targetElementList: fX
        }
      };

    function ci(XX) {
      const RX = new Set;
      let CX = 0;
      for (let nX = XX; nX.parentNode && !yo(nX, "body"); nX = nX.parentNode) {
        if (CX++ >= 1e3 || RX.has(nX)) return !1;
        RX.add(nX);
        const XX = qo(nX);
        if (hC(XX, "ph-sensitive") || hC(XX, "ph-no-capture")) return !1
      }
      if (hC(qo(XX), "ph-include")) return !0;
      const fX = XX.type || "";
      if (WC(fX)) switch (fX.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const aX = XX.name || XX.id || "";
      return !WC(aX) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(aX.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function di(XX) {
      return !!(yo(XX, "input") && !["button", "checkbox", "submit", "reset"].includes(XX.type) || yo(XX, "select") || yo(XX, "textarea") || "true" === XX.getAttribute("contenteditable"))
    }
    const Pi = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      Gi = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      Ni = [16, 15, 14, 13],
      ei = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      bi = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      Qi = /[0-9A-Za-z_]/;

    function Ti(XX) {
      let RX = 0,
        CX = !1;
      for (let fX = XX.length - 1; fX >= 0; fX--) {
        let aX = XX.charCodeAt(fX) - 48;
        CX && (aX *= 2, aX > 9 && (aX -= 9)), RX += aX, CX = !CX
      }
      return RX % 10 == 0
    }

    function ui(XX) {
      let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (pC(XX)) return !1;
      if (WC(XX)) {
        if (XX = PC(XX), RX ? Pi.test((XX || "").replace(/[- ]/g, "")) : function(XX) {
            let RX;
            for (Gi.lastIndex = 0; RX = Gi.exec(XX);) {
              const XX = RX[2];
              if (!XX) continue;
              const CX = XX.replace(/[- ]/g, "");
              for (let RX = 0; CX.length > RX; RX++)
                for (const XX of Ni) {
                  const fX = RX + XX;
                  if (CX.length >= fX) {
                    const XX = CX.slice(RX, fX);
                    if (Pi.test(XX) && Ti(XX)) return !0
                  }
                }
            }
            return !1
          }(XX)) return !1;
        if (RX ? ei.test(XX) : function(XX) {
            let RX;
            for (bi.lastIndex = 0; RX = bi.exec(XX);) {
              const XX = RX[1],
                CX = RX[3];
              if (!(XX && CX && Qi.test(XX) && Qi.test(CX))) return !0
            }
            return !1
          }(XX)) return !1
      }
      return !0
    }

    function ji(XX) {
      let RX = Do(XX);
      return RX = `${RX} ${Si(XX)}`.trim(), ui(RX) ? RX : ""
    }

    function Si(XX) {
      let RX = "";
      return XX && XX.childNodes && XX.childNodes.length && IA(XX.childNodes, (function(XX) {
        var CX;
        if (XX && "span" === (null === (CX = XX.tagName) || void 0 === CX ? void 0 : CX.toLowerCase())) try {
          const CX = Do(XX);
          RX = `${RX} ${CX}`.trim(), XX.childNodes && XX.childNodes.length && (RX = `${RX} ${Si(XX)}`.trim())
        } catch (XX) {
          lA.error("[AutoCapture]", XX)
        }
      })), RX
    }

    function zi(XX) {
      return XX.replace(/"|\\"/g, '\\"')
    }

    function Wi(XX) {
      const RX = XX.attr__class;
      if (RX) return TC(RX) ? RX : vo(RX)
    }
    const Zi = YA("[Dead Clicks]"),
      Ji = () => !0,
      Bi = XX => {
        var RX;
        const CX = !!(null === (RX = XX.instance.persistence) || void 0 === RX ? void 0 : RX.get_property(qX)),
          fX = XX.instance.config.capture_dead_clicks;
        return MC(fX) ? fX : !!jC(fX) || CX
      };
    var Vi = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(XX, RX, CX) {
        this.instance = XX, this.isEnabled = RX, this.onCapture = CX, this.startIfEnabledOrStop()
      }
      onRemoteConfig(XX) {
        if (!XX.ok) return;
        const RX = XX.config;
        "captureDeadClicks" in RX && (this.instance.persistence && this.instance.persistence.register({
          [qX]: RX.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(XX) {
        var RX, CX, fX;
        (null === (RX = oC.__PosthogExtensions__) || void 0 === RX ? void 0 : RX.initDeadClicksAutocapture) ? XX(): null === (CX = oC.__PosthogExtensions__) || void 0 === CX || null === (fX = CX.loadExternalDependency) || void 0 === fX || fX.call(CX, this.instance, "dead-clicks-autocapture", (RX => {
          RX ? Zi.error("failed to load script", RX) : XX()
        }))
      }
      _start() {
        var XX;
        if (rR) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (XX = oC.__PosthogExtensions__) || void 0 === XX ? void 0 : XX.initDeadClicksAutocapture)) {
            const XX = jC(this.instance.config.capture_dead_clicks) ? ua({}, this.instance.config.capture_dead_clicks) : {};
            XX.__onCapture = this.onCapture, this.onCapture && (XX.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = oC.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, XX), this._lazyLoadedDeadClicksAutocapture.start(rR), Zi.info("starting...")
          }
        } else Zi.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, Zi.info("stopping..."))
      }
    };
    const Mi = YA("[SegmentIntegration]");

    function Ui(XX, RX) {
      let CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const fX = XX.config.segment;
      if (!fX) return RX();
      const {
        analytics: aX,
        filterProperties: nX
      } = (XX => uC(XX.register))(AX = fX) ? {
        analytics: AX
      } : AX;
      var AX;
      ! function(XX, RX, CX, fX) {
        const aX = RX => {
            const aX = () => RX.anonymousId() || oo();
            XX.config.get_device_id = aX, fX && RX.id() && (XX.register({
              distinct_id: RX.id(),
              $device_id: aX()
            }), XX.persistence.set_property(QR, YR)), CX(fX ? void 0 : RX.anonymousId() || void 0)
          },
          nX = RX.user();
        "then" in nX && uC(nX.then) ? nX.then(aX) : aX(nX)
      }(XX, aX, (CX => {
        aX.register(function(XX, RX) {
          let {
            filterProperties: CX
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || Mi.warn("This browser does not have Promise support, and can not use the segment integration");
          const fX = (fX, aX) => {
            if (!aX) return fX;
            const nX = !!RX && fX.event.anonymousId === RX && !fX.event.userId;
            nX || fX.event.userId || fX.event.anonymousId === XX.get_distinct_id() || (Mi.info("No userId set, resetting PostHog"), XX.reset()), nX || (RX = void 0), fX.event.userId && fX.event.userId !== XX.get_distinct_id() && (Mi.info("UserId set, identifying with PostHog"), XX.identify(fX.event.userId));
            let AX = XX.calculateEventProperties(aX, fX.event.properties);
            if (!pC(CX)) {
              const XX = fX.event.properties || {},
                RX = {};
              for (const CX of Object.keys(AX)) bC.call(XX, CX) || (RX[CX] = AX[CX]);
              const aX = ((XX, RX) => {
                const CX = TC(XX) ? XX : [XX];
                let fX = ua({}, RX);
                for (const aX of CX) try {
                  if (fX = aX(fX), pC(fX)) return null
                } catch (XX) {
                  return Mi.error("Error in Segment filterProperties:", XX), null
                }
                return fX
              })(CX, RX);
              if (pC(aX)) return fX;
              AX = aX
            }
            return fX.event.properties = Object.assign({}, AX, fX.event.properties), fX
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: XX => fX(XX, XX.event.event),
            page: XX => fX(XX, wR),
            identify: XX => fX(XX, sR),
            screen: XX => fX(XX, "$screen")
          }
        }(XX, CX, {
          filterProperties: nX
        })).then((() => {
          RX()
        }), (XX => {
          Mi.error("Failed to register the Segment integration", XX), RX()
        }))
      }), CX)
    }
    const Fi = "posthog-js";

    function xi(XX) {
      let {
        organization: RX,
        projectId: CX,
        prefix: fX,
        severityAllowList: aX = ["error"],
        sendExceptionsToPostHog: nX = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return AX => {
        var oX, iX, LX, cX, dX;
        if ("*" !== aX && !aX.includes(AX.level) || !XX.__loaded) return AX;
        AX.tags || (AX.tags = {});
        const hX = XX.requestRouter.endpointFor("ui", `/project/${XX.config.token}/person/${XX.get_distinct_id()}`);
        AX.tags["PostHog Person URL"] = hX, XX.sessionRecordingStarted() && (AX.tags["PostHog Recording URL"] = XX.get_session_replay_url({
          withTimestamp: !0
        }));
        const PX = (null === (oX = AX.exception) || void 0 === oX ? void 0 : oX.values) || [],
          GX = PX.map((XX => ua(ua({}, XX), {}, {
            stacktrace: XX.stacktrace ? ua(ua({}, XX.stacktrace), {}, {
              type: "raw",
              frames: (XX.stacktrace.frames || []).map((XX => ua(ua({}, XX), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          NX = {
            $exception_message: (null === (iX = PX[0]) || void 0 === iX ? void 0 : iX.value) || AX.message,
            $exception_type: null === (LX = PX[0]) || void 0 === LX ? void 0 : LX.type,
            $exception_level: AX.level,
            $exception_list: GX,
            $sentry_event_id: AX.event_id,
            $sentry_exception: AX.exception,
            $sentry_exception_message: (null === (cX = PX[0]) || void 0 === cX ? void 0 : cX.value) || AX.message,
            $sentry_exception_type: null === (dX = PX[0]) || void 0 === dX ? void 0 : dX.type,
            $sentry_tags: AX.tags
          };
        var eX;
        return RX && CX && (NX.$sentry_url = (fX || "https://sentry.io/organizations/") + RX + "/issues/?project=" + CX + "&query=" + AX.event_id), nX && (null === (eX = XX.exceptions) || void 0 === eX || eX.sendExceptionEvent(NX)), AX
      }
    }
    var yi = class {
        constructor(XX, RX, CX, fX, aX, nX) {
          this.name = Fi, this.setupOnce = function(AX) {
            AX(xi(XX, {
              organization: RX,
              projectId: CX,
              prefix: fX,
              severityAllowList: aX,
              sendExceptionsToPostHog: null == nX || nX
            }))
          }
        }
      },
      ki = class {
        constructor(XX) {
          this._onSessionIdChange = (XX, RX, CX) => {
            CX && (CX.noSessionId || CX.activityTimeout || CX.sessionPastMaximumLength || CX.crossTabAdoption) && (lA.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: XX,
              changeReason: CX
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = XX, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var XX;
          this._unsubscribeSessionId = null === (XX = this._instance.sessionManager) || void 0 === XX ? void 0 : XX.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var XX;
          null === (XX = this._unsubscribeSessionId) || void 0 === XX || XX.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(XX, RX) {
          var CX;
          const fX = this._previousPageViewProperties(XX, RX);
          return this._currentPageview = {
            pathname: null !== (CX = null == gR ? void 0 : gR.location.pathname) && void 0 !== CX ? CX : "",
            pageViewId: RX,
            timestamp: XX
          }, this._instance.scrollManager.resetContext(), fX
        }
        doPageLeave(XX) {
          var RX;
          return this._previousPageViewProperties(XX, null === (RX = this._currentPageview) || void 0 === RX ? void 0 : RX.pageViewId)
        }
        doEvent() {
          var XX;
          return {
            $pageview_id: null === (XX = this._currentPageview) || void 0 === XX ? void 0 : XX.pageViewId
          }
        }
        _previousPageViewProperties(XX, RX) {
          const CX = this._currentPageview;
          if (!CX) return {
            $pageview_id: RX
          };
          let fX = {
            $pageview_id: RX,
            $prev_pageview_id: CX.pageViewId
          };
          const aX = this._instance.scrollManager.getContext();
          if (aX && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: XX,
              lastScrollY: RX,
              maxScrollY: CX,
              maxContentHeight: nX,
              lastContentY: AX,
              maxContentY: oX
            } = aX;
            if (!(zC(XX) || zC(RX) || zC(CX) || zC(nX) || zC(AX) || zC(oX))) {
              XX = Math.ceil(XX), RX = Math.ceil(RX), CX = Math.ceil(CX), nX = Math.ceil(nX), AX = Math.ceil(AX), oX = Math.ceil(oX);
              const aX = XX > 1 ? sC(RX / XX, 0, 1, lA) : 1,
                iX = XX > 1 ? sC(CX / XX, 0, 1, lA) : 1,
                LX = nX > 1 ? sC(AX / nX, 0, 1, lA) : 1,
                cX = nX > 1 ? sC(oX / nX, 0, 1, lA) : 1;
              fX = wA(fX, {
                $prev_pageview_last_scroll: RX,
                $prev_pageview_last_scroll_percentage: aX,
                $prev_pageview_max_scroll: CX,
                $prev_pageview_max_scroll_percentage: iX,
                $prev_pageview_last_content: AX,
                $prev_pageview_last_content_percentage: LX,
                $prev_pageview_max_content: oX,
                $prev_pageview_max_content_percentage: cX
              })
            }
          }
          return CX.pathname && (fX.$prev_pageview_pathname = CX.pathname), CX.timestamp && (fX.$prev_pageview_duration = (XX.getTime() - CX.timestamp.getTime()) / 1e3), fX
        }
      };
    const mi = ["flags", "surveys"],
      vi = {
        [SX]: {
          exposure: "hidden"
        },
        [JX]: {
          exposure: "hidden"
        },
        [pX]: {
          exposure: "hidden"
        },
        [FX]: {
          exposure: "hidden"
        },
        [VX]: {
          exposure: "hidden"
        },
        [UX]: {
          exposure: "hidden"
        },
        [xX]: {
          exposure: "event"
        },
        [yX]: {
          exposure: "hidden"
        },
        [YX]: {
          exposure: "hidden"
        },
        [kX]: {
          exposure: "event"
        },
        [mX]: {
          exposure: "hidden"
        },
        [vX]: {
          exposure: "event"
        },
        [KX]: {
          exposure: "event"
        },
        [qX]: {
          exposure: "event"
        },
        [lX]: {
          exposure: "hidden"
        },
        [DX]: {
          exposure: "event"
        },
        [IX]: {
          exposure: "hidden"
        },
        [wX]: {
          exposure: "hidden"
        },
        [tX]: {
          exposure: "hidden"
        },
        [rX]: {
          exposure: "event"
        },
        [HX]: {
          exposure: "event",
          shouldSkipFromEventProperties: XX => JC(XX)
        },
        [XR]: {
          exposure: "event"
        },
        [RR]: {
          exposure: "event"
        },
        [CR]: {
          exposure: "event"
        },
        [fR]: {
          exposure: "event"
        },
        [aR]: {
          exposure: "hidden"
        },
        [PX]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [oX]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [AX]: {
          exposure: "hidden"
        },
        [iX]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [QX]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [dX]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [hX]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [TX]: {
          exposure: "hidden"
        },
        [uX]: {
          exposure: "hidden"
        },
        [NX]: {
          exposure: "hidden"
        },
        [GX]: {
          exposure: "hidden"
        },
        [AR]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [oR]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [iR]: {
          exposure: "event"
        },
        [LR]: {
          exposure: "hidden"
        },
        [cR]: {
          exposure: "hidden"
        },
        [dR]: {
          exposure: "hidden"
        },
        [hR]: {
          exposure: "hidden"
        },
        [PR]: {
          exposure: "hidden"
        },
        [GR]: {
          exposure: "event"
        },
        [NR]: {
          exposure: "event"
        },
        [eR]: {
          exposure: "event"
        },
        [bR]: {
          exposure: "event"
        },
        [eX]: {
          exposure: "hidden"
        },
        [bX]: {
          exposure: "hidden"
        },
        [nR]: {
          exposure: "event"
        },
        [LX]: {
          exposure: "hidden"
        },
        [cX]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [QR]: {
          exposure: "hidden"
        },
        [TR]: {
          exposure: "hidden"
        },
        [uR]: {
          exposure: "hidden"
        },
        [jR]: {
          exposure: "hidden"
        },
        [SR]: {
          exposure: "hidden"
        },
        [zR]: {
          exposure: "hidden"
        },
        [WR]: {
          exposure: "hidden"
        },
        [sX]: {
          exposure: "event"
        },
        [OX]: {
          exposure: "event"
        },
        [gX]: {
          exposure: "event"
        },
        [EX]: {
          exposure: "event"
        },
        [pR]: {
          exposure: "event"
        },
        [BR]: {
          exposure: "event"
        },
        [VR]: {
          exposure: "hidden"
        },
        [MR]: {
          exposure: "hidden"
        },
        [UR]: {
          exposure: "hidden"
        },
        [FR]: {
          exposure: "hidden"
        },
        [xR]: {
          exposure: "hidden"
        },
        [yR]: {
          exposure: "hidden"
        },
        [kR]: {
          exposure: "hidden"
        },
        [mR]: {
          exposure: "hidden"
        },
        [vR]: {
          exposure: "hidden"
        },
        [KR]: {
          exposure: "event"
        }
      },
      Ki = [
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
      qi = XX => {
        const RX = vi[XX];
        if (RX) return RX;
        for (const [CX, fX] of Ki)
          if (0 === XX.indexOf(CX)) return fX
      };

    function li() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (fX) {
        return
      }
    }
    const Yi = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (fX) {
          return !1
        }
      },
      Di = (XX, RX) => XX >= RX && Yi(),
      Ii = (XX, RX, CX, fX) => {
        if (0 === XX) {
          if (Yi()) {
            const XX = RX + 1;
            return XX === CX && fX(), XX
          }
          return RX
        }
        return 0
      },
      wi = (XX, RX) => {
        try {
          let CX;
          return JSON.stringify(XX, ((XX, RX) => {
            var fX;
            return kC(RX) ? (null !== (fX = CX) && void 0 !== fX || (CX = new WeakMap), CX.has(RX) || CX.set(RX, gA(RX)), CX.get(RX)) : "bigint" == typeof RX ? RX.toString() : RX
          }), RX)
        } catch (RX) {
          return NC(XX)
        }
      },
      Hi = XX => {
        const RX = null == rR ? void 0 : rR.createElement("a");
        return zC(RX) ? null : (RX.href = XX, RX)
      },
      si = function(XX, RX) {
        const CX = ((XX.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let fX;
        for (let aX = 0; CX.length > aX; aX++) {
          const XX = CX[aX].split("=");
          if (XX[0] === RX) {
            fX = XX;
            break
          }
        }
        if (!TC(fX) || 2 > fX.length) return "";
        {
          let XX = fX[1];
          try {
            XX = decodeURIComponent(XX)
          } catch (RX) {
            lA.error("Skipping decoding for malformed query param: " + XX)
          }
          return XX.replace(/\+/g, " ")
        }
      },
      Oi = function(XX, RX, CX) {
        if (!XX || !RX || !RX.length) return XX;
        const fX = XX.split("#"),
          aX = fX[1],
          nX = (fX[0] || "").split("?"),
          AX = nX[1],
          oX = nX[0],
          iX = (AX || "").split("&"),
          LX = [];
        for (let dX = 0; iX.length > dX; dX++) {
          const XX = iX[dX].split("=");
          TC(XX) && (RX.includes(XX[0]) ? LX.push(XX[0] + "=" + CX) : LX.push(iX[dX]))
        }
        let cX = oX;
        return null != AX && (cX += "?" + LX.join("&")), null != aX && (cX += "#" + aX), cX
      },
      gi = function(XX, RX) {
        const CX = XX.match(new RegExp(RX + "=([^&]*)"));
        return CX ? CX[1] : null
      },
      Ei = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      ti = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...Ei],
      ri = "<masked>",
      XL = ["li_fat_id"];

    function RL(XX, RX, CX) {
      if (!rR) return {};
      const fX = RX ? [...Ei, ...CX || []] : [],
        aX = CL(Oi(rR.URL, fX, ri), XX),
        nX = function() {
          const XX = {};
          return IA(XL, (function(RX) {
            const CX = Ro(RX);
            XX[RX] = CX || null
          })), XX
        }();
      return wA(nX, aX)
    }

    function CL(XX, RX) {
      const CX = ti.concat(RX || []),
        fX = {};
      return IA(CX, (function(RX) {
        const CX = si(XX, RX);
        fX[RX] = CX || null
      })), fX
    }

    function fL(XX) {
      const RX = function(XX) {
          return XX ? 0 === XX.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === XX.search("https?://(.*)bing.com") ? "bing" : 0 === XX.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === XX.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(XX),
        CX = "yahoo" != RX ? "q" : "p",
        fX = {};
      if (!JC(RX)) {
        fX.$search_engine = RX;
        const XX = rR ? si(rR.referrer, CX) : "";
        XX.length && (fX.ph_keyword = XX)
      }
      return fX
    }

    function aL() {
      return navigator.language || navigator.userLanguage
    }

    function nL() {
      const XX = aL();
      return "string" == typeof XX ? XX.split("-")[0] : void 0
    }
    const AL = "$direct";

    function oL() {
      return (null == rR ? void 0 : rR.referrer) || AL
    }

    function iL(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const fX = XX ? [...Ei, ...RX || []] : [],
        aX = CX ? ha(null == XC ? void 0 : XC.href) : null == XC ? void 0 : XC.href,
        nX = null == aX ? void 0 : aX.substring(0, 1e3);
      return {
        r: oL().substring(0, 1e3),
        u: nX ? Oi(nX, fX, ri) : void 0
      }
    }

    function LL(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var CX;
      const {
        r: fX,
        u: aX
      } = XX, nX = RX ? ha(aX) : aX, AX = {
        $referrer: fX,
        $referring_domain: null == fX ? void 0 : fX == AL ? AL : null === (CX = Hi(fX)) || void 0 === CX ? void 0 : CX.host
      };
      if (nX) {
        AX.$current_url = nX;
        const XX = Hi(nX);
        AX.$host = null == XX ? void 0 : XX.host, AX.$pathname = null == XX ? void 0 : XX.pathname;
        const RX = CL(nX);
        wA(AX, RX)
      }
      if (fX) {
        const XX = fL(fX);
        wA(AX, XX)
      }
      return AX
    }

    function cL() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (fX) {
        return
      }
    }
    const dL = {
        flags: cX,
        surveys: oR
      },
      hL = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      PL = XX => `${XX}_cookie_identity_change_pending`,
      GL = XX => {
        let RX = "",
          CX = 0;
        for (const fX of XX) {
          const XX = encodeURIComponent(JSON.stringify(fX).slice(1, -1)).length;
          if (CX + XX > 1e3) break;
          RX += fX, CX += XX
        }
        return RX
      },
      NL = "main",
      eL = [PX, oX, iX, QX, dX, cX, hX, NX],
      bL = XX => -1 !== eL.indexOf(XX),
      QL = [VX, UX],
      TL = XX => -1 !== QL.indexOf(XX),
      uL = (XX, RX) => {
        try {
          return JSON.stringify(XX) === JSON.stringify(RX)
        } catch (nX) {
          return XX === RX
        }
      },
      jL = XX => {
        if (!XX) return {};
        const RX = JSON.parse(XX);
        return jC(RX) ? RX : {}
      },
      SL = (XX, RX) => {
        IA(XX, ((CX, fX) => {
          const aX = qi(fX);
          aX && "event" !== aX.exposure || {}.hasOwnProperty.call(RX, fX) || delete XX[fX]
        }))
      };
    var zL = class {
      constructor(XX, RX) {
        let CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !XX.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = XX, this._ownsSplitStorage = CX, this.props = {}, this._campaign_params_url = void 0, this._name = (XX => {
            let RX = "";
            return XX.token && (RX = XX.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), XX.persistence_name ? "ph_" + XX.persistence_name : "ph_" + RX + "_posthog"
          })(XX), this._disabled = XX.disable_persistence || !!RX, this.xN = this._buildStorage(XX), this._splitStorage = this._resolveSplitStorage(XX), this.load(fX), this._markLoadedCrossTabFeatureFlagChangesPending(), XX.debug && lA.info("Persistence loaded", XX.persistence, ua({}, this.props)), this.update_config(XX, XX, RX), this.save(), gR) {
          const XX = () => this.flush();
          rA(gR, "beforeunload", XX, {
            capture: !1
          }), rA(gR, "pagehide", XX, {
            capture: !1
          }), this._onStorage = XX => {
            if (this._splitStorageEligible && (!XX.storageArea || XX.storageArea === (null == gR ? void 0 : gR.localStorage)) && XX.key)
              if (XX.key !== this._name) {
                if (this._splitStorage) {
                  const RX = mi.find((RX => XX.key === this._groupEntryName(RX)));
                  RX && this._syncCrossTabFeatureFlagProperties(XX.key, RX)
                }
              } else this._syncCrossTabFeatureFlagProperties(XX.key, NL)
          }, rA(gR, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(XX) {
        Object.entries(XX).forEach((XX => {
          let [RX, CX] = XX;
          const fX = this._pendingCrossTabFeatureFlagChanges.get(RX);
          if (!bL(RX) || !0 === fX) return;
          if (!0 === CX) return void this._setCrossTabFeatureFlagChangesPending(RX, !0);
          const aX = new Set(fX || []);
          CX.forEach((XX => aX.add(XX))), aX.size && this._setCrossTabFeatureFlagChangesPending(RX, aX)
        }))
      }
      onCrossTabFeatureFlagChange(XX) {
        return this._crossTabFeatureFlagHandlers.add(XX), () => this._crossTabFeatureFlagHandlers.delete(XX)
      }
      destroy() {
        this._onStorage && gR && (gR.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(XX, RX) {
        let CX, fX, aX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (fX = No._get(XX), JC(fX)) {
            const XX = this._slotWriteState(RX);
            return XX.storageValue = null, RX !== NL && (XX.persisted = !1), !1
          }
          CX = jL(fX)
        } catch (XX) {
          return !1
        }
        const nX = RX === NL ? CX : No._parse(this._name);
        if (nX && this._hasCrossTabFeatureFlagIdentityMismatch(nX)) return !1;
        const AX = this._mergeCrossTabFeatureFlagProperties(CX, RX, aX);
        return RX === NL && this._splitStorage && !uL(this._partitionProps().main, CX) || this._rememberCrossTabStorageFingerprint(CX, RX, !0, fX), AX
      }
      _hasCrossTabFeatureFlagIdentityMismatch(XX) {
        const RX = this.props[zX],
          CX = XX[zX];
        return !zC(RX) && !zC(CX) && RX !== CX
      }
      _rememberCrossTabStorageFingerprint(XX, RX, CX, fX) {
        const aX = this._slotWriteState(RX);
        aX.storageValue = fX, RX !== NL && (aX.persisted = CX);
        try {
          aX.fingerprint = this._entryFingerprint(XX, RX)
        } catch (XX) {
          aX.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(XX, RX, CX) {
        let fX = !1;
        return eL.forEach((CX => {
          var aX;
          const nX = null === (aX = qi(CX)) || void 0 === aX ? void 0 : aX.storageGroup;
          if (RX === NL && this._splitStorage && nX || RX !== NL && nX !== RX) return;
          const AX = CX in XX,
            oX = this._mergePendingCrossTabFeatureFlagChanges(CX, AX ? XX[CX] : void 0),
            iX = this._pendingCrossTabFeatureFlagChanges.has(CX) ? CX in this.props : AX;
          iX === CX in this.props && uL(oX, this.props[CX]) || (iX ? this._setProp(CX, oX, !1) : this._deleteProp(CX, !1), fX = !0)
        })), fX && CX && this._crossTabFeatureFlagHandlers.forEach((XX => XX())), fX
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const XX = No._get(this._name),
            RX = this._slotWriteState(NL);
          let CX, fX = !1,
            aX = !1;
          if (XX !== RX.storageValue)
            if (JC(XX)) RX.storageValue = null;
            else {
              if (CX = jL(XX), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(CX), this._crossTabFeatureFlagIdentityMismatch) return !1;
              aX = this._mergeCrossTabFeatureFlagProperties(CX, NL, !1), !this._splitStorage || uL(this._partitionProps().main, CX) ? this._rememberCrossTabStorageFingerprint(CX, NL, !0, XX) : RX.storageValue = XX, fX = !0
            } return this._splitStorage && mi.forEach((XX => {
            const RX = No._get(this._groupEntryName(XX)),
              nX = this._slotWriteState(XX),
              AX = CX || {},
              oX = fX && eL.some((RX => {
                var CX;
                return (null === (CX = qi(RX)) || void 0 === CX ? void 0 : CX.storageGroup) === XX && RX in AX
              }));
            if (RX === nX.storageValue && !oX) return;
            if (JC(RX)) return nX.storageValue = null, nX.persisted = !1, void(oX && (aX = this._mergeCrossTabFeatureFlagProperties(AX, XX, !1) || aX));
            const iX = jL(RX);
            aX = this._mergeCrossTabFeatureFlagProperties(iX, XX, !1) || aX, this._rememberCrossTabStorageFingerprint(iX, XX, !0, RX)
          })), aX
        } catch (fX) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(XX, RX) {
        this._pendingCrossTabFeatureFlagChanges.set(XX, RX);
        const CX = qi(XX);
        (null == CX ? void 0 : CX.volatile) || (this._slotWriteState((this._splitStorage ? null == CX ? void 0 : CX.storageGroup : void 0) || NL).fingerprint = void 0, this._markGroupDirty(XX))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        eL.forEach((XX => this._pendingCrossTabFeatureFlagChanges.set(XX, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const XX = No._get(this._name),
            RX = jL(XX);
          this._slotWriteState(NL).storageValue = XX, eL.forEach((XX => {
            var CX;
            const fX = this._splitStorage ? null === (CX = qi(XX)) || void 0 === CX ? void 0 : CX.storageGroup : void 0,
              aX = fX ? No._get(this._groupEntryName(fX)) : null;
            if (fX) {
              const XX = this._slotWriteState(fX);
              XX.storageValue = aX, XX.persisted = !JC(aX)
            }
            const nX = fX && !JC(aX) ? jL(aX) : RX;
            XX in this.props ? this._markPendingCrossTabFeatureFlagChanges(XX, nX[XX], this.props[XX]) : XX in nX && this._setCrossTabFeatureFlagChangesPending(XX, !0)
          }))
        } catch (fX) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(XX, RX) {
        const CX = this._pendingCrossTabFeatureFlagChanges.get(XX);
        if (!CX) return RX;
        if (!0 === CX) return this.props[XX];
        if ("$active_feature_flags" === XX) {
          const fX = new Set(TC(RX) ? RX : []),
            aX = new Set(TC(this.props[XX]) ? this.props[XX] : []);
          return CX.forEach((XX => aX.has(XX) ? fX.add(XX) : fX.delete(XX))), Array.from(fX)
        }
        const fX = jC(RX) ? ua({}, RX) : {},
          aX = jC(this.props[XX]) ? this.props[XX] : {};
        return CX.forEach((XX => {
          XX in aX ? fX[XX] = aX[XX] : delete fX[XX]
        })), fX
      }
      _markPendingCrossTabFeatureFlagChanges(XX, RX, CX) {
        if (!bL(XX)) return;
        const fX = this._pendingCrossTabFeatureFlagChanges.get(XX);
        if (!0 === fX) return;
        let aX = RX;
        if (this._splitStorageEligible) try {
          var nX;
          const RX = this._splitStorage ? null === (nX = qi(XX)) || void 0 === nX ? void 0 : nX.storageGroup : void 0,
            CX = RX ? this._groupEntryName(RX) : this._name;
          aX = jL(No._get(CX))[XX]
        } catch (XX) {}
        const AX = new Set(fX || []);
        if ("$active_feature_flags" === XX) {
          if (!zC(RX) && !TC(RX) || !zC(aX) && !TC(aX) || !TC(CX)) return void this._setCrossTabFeatureFlagChangesPending(XX, !0);
          const fX = new Set(RX || []),
            nX = new Set(aX || []),
            oX = new Set(CX);
          new Set([...fX, ...oX]).forEach((XX => {
            fX.has(XX) !== oX.has(XX) && AX.add(XX)
          })), AX.forEach((XX => {
            nX.has(XX) === oX.has(XX) && AX.delete(XX)
          }))
        } else {
          if (!jC(CX)) return void(uL(aX, CX) ? this._pendingCrossTabFeatureFlagChanges.delete(XX) : this._setCrossTabFeatureFlagChangesPending(XX, !0));
          {
            if (!zC(RX) && !jC(RX) || zC(RX) && SC(CX) && zC(aX)) return void this._setCrossTabFeatureFlagChangesPending(XX, !0);
            const fX = jC(RX) ? RX : {},
              nX = jC(aX) ? aX : {};
            new Set([...Object.keys(fX), ...Object.keys(CX)]).forEach((XX => {
              XX in fX == XX in CX && uL(fX[XX], CX[XX]) || AX.add(XX)
            })), AX.forEach((XX => {
              XX in nX == XX in CX && uL(nX[XX], CX[XX]) && AX.delete(XX)
            }))
          }
        }
        AX.size ? this._setCrossTabFeatureFlagChangesPending(XX, AX) : this._pendingCrossTabFeatureFlagChanges.delete(XX)
      }
      _saveDebounceMs() {
        var XX;
        const RX = null === (XX = this._config) || void 0 === XX ? void 0 : XX.persistence_save_debounce_ms;
        return BC(RX) && RX > 0 ? RX : 0
      }
      _rememberCurrentCookieProperties(XX) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (XX) try {
            const RX = jo(XX, this._config.cookie_persisted_properties || []),
              CX = zo(RX, this._config.cookie_persisted_properties || []),
              fX = JSON.stringify(RX) + "|" + JSON.stringify(CX),
              aX = Po._get(this._name) || void 0;
            aX && Zo(this._name, aX) === fX && (this._lastSeenCookiePropertiesFingerprint = fX, this._lastSeenMainCookieValue = aX)
          } catch (XX) {} else try {
            const XX = Po._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = XX ? Zo(this._name, XX) : void 0, this._lastSeenMainCookieValue = XX
          } catch (XX) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(XX) {
        let RX, CX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !CX || this._cookieSyncSuppressed || !XX.cookieWinsOnConflict || "localstorage+cookie" !== XX.persistence.toLowerCase()) return !1;
        try {
          RX = Po._get(this._name) || void 0
        } catch (XX) {}
        if (!RX || RX === this._lastSeenMainCookieValue) return !1;
        const fX = Zo(this._name, RX);
        let aX;
        try {
          aX = uo(JSON.parse(RX))
        } catch (XX) {
          return !1
        }
        if ((Po._get(this._name) || void 0) !== RX) return !1;
        this._lastSeenCookiePropertiesFingerprint = fX, this._lastSeenMainCookieValue = RX;
        const nX = Wo(this._name, RX),
          AX = [...bo, ...nX.properties],
          hX = {};
        if (Object.keys(aX).forEach((XX => {
            const RX = aX[XX];
            (zC(RX) || JC(RX) || "" === RX || "$user_state" === XX && "anonymous" !== RX && "identified" !== RX) && (hX[XX] = !0, delete aX[XX])
          })), SC(aX)) return !1;
        const bX = "distinct_id" in aX || "anonymous" === aX.$user_state || "identified" === aX.$user_state,
          TX = this.props,
          uX = TX[zX],
          jX = TX[QR],
          SX = wA({}, TX);
        [...bo, ...XX.cookie_persisted_properties || []].forEach((XX => {
          if (-1 !== AX.indexOf(XX) && !(XX in aX) && !hX[XX] && (bX || "distinct_id" !== XX && "$user_state" !== XX)) {
            const RX = SX[XX];
            (nX.isValid || -1 === bo.indexOf(XX) || !1 !== RX && 0 !== RX) && delete SX[XX]
          }
        })), this.props = wA(SX, aX), eL.forEach((XX => {
          const RX = XX in this.props;
          XX in TX === RX && uL(TX[XX], this.props[XX]) || (RX ? this._markPendingCrossTabFeatureFlagChanges(XX, TX[XX], this.props[XX]) : this._setCrossTabFeatureFlagChangesPending(XX, !0))
        })), !bX || "$user_state" in aX || "$user_state" in this.props || this._setProp(QR, lR);
        const WX = this.props[zX],
          ZX = this.props[QR];
        return !bX || WX === uX && ZX === jX || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, Vo._set(PL(this._name), !0), this._deleteProp(NX), this._deleteProp(oX), this._deleteProp(PX), this._deleteProp(iX), this._deleteProp(QX), this._deleteProp(dX), this._deleteProp(cX), this._deleteProp(LX), this._deleteProp(eX), "anonymous" !== ZX || "identified" !== jX && "anonymous" !== aX.$user_state && (zC(uX) || WX === uX) || (SL(this.props, aX), this._deleteProp(GX)), "identified" === ZX ? this.props.$user_id = WX : delete this.props.$user_id, this._deleteProp(JX)), !0
      }
      consumeCookieIdentityChange() {
        const XX = PL(this._name),
          RX = this._cookieIdentityChangePending || !!Vo._get(XX);
        return this._cookieIdentityChangePending = !1, RX && Vo._remove(XX), RX
      }
      _beginCookieSyncSuppression() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !XX || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (zC(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[NL], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          XX ? this._publishSuppressedCookieSnapshot() : zC(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(XX) {
        -1 === hL.indexOf(XX.persistence.toLowerCase()) && (lA.critical("Unknown persistence type " + XX.persistence + "; falling back to localStorage+cookie"), XX.persistence = "localStorage+cookie");
        const RX = function() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const fX = [...bo, ...XX];
          return ua(ua({}, No), {}, {
            _parse(XX) {
              try {
                let nX, AX = {};
                try {
                  nX = Po._get(XX) || void 0, AX = nX ? uo(JSON.parse(nX)) : {}
                } catch (XX) {}
                const oX = JSON.parse(No._get(XX) || "{}");
                let iX;
                if (RX) {
                  const RX = Wo(XX, nX),
                    CX = [...bo, ...RX.properties],
                    LX = {};
                  Object.keys(AX).forEach((XX => {
                    const RX = AX[XX];
                    JC(RX) || "" === RX || "$user_state" === XX && "anonymous" !== RX && "identified" !== RX || (LX[XX] = RX)
                  }));
                  const cX = "distinct_id" in LX || "anonymous" === LX.$user_state || "identified" === LX.$user_state;
                  if (Object.keys(LX).length > 0) {
                    var aX;
                    const XX = oX[zX],
                      nX = null !== (aX = oX.$user_state) && void 0 !== aX ? aX : lR;
                    fX.forEach((XX => {
                      if (-1 !== CX.indexOf(XX) && !(XX in AX) && (cX || "distinct_id" !== XX && "$user_state" !== XX)) {
                        const CX = oX[XX];
                        (RX.isValid || -1 === bo.indexOf(XX) || !1 !== CX && 0 !== CX) && delete oX[XX]
                      }
                    })), !cX || "$user_state" in AX || "$user_state" in oX || (oX[QR] = lR), !cX || ("distinct_id" in LX ? LX[zX] : oX[zX]) === XX && ("$user_state" in LX ? LX[QR] : oX[QR]) === nX || (eo.forEach((XX => delete oX[XX])), "identified" === LX.$user_state && "distinct_id" in LX ? oX.$user_id = LX[zX] : delete oX.$user_id, "identified" !== LX.$user_state && (delete oX[nR], delete oX[GX]), delete oX.__alias)
                  }
                  iX = wA(oX, LX)
                } else iX = wA(AX, oX);
                return CX() || No._set(XX, iX), iX
              } catch (XX) {}
              return null
            },
            _set(CX, fX, aX, nX, AX, oX) {
              const iX = No._set(CX, fX, void 0, void 0, oX);
              try {
                const LX = jo(fX, XX);
                if (Object.keys(LX).length) {
                  if (RX) {
                    const RX = Qo(CX),
                      cX = zo(LX, XX);
                    if (Po._set(RX, cX, aX, nX, AX, oX), Po._get(RX) !== JSON.stringify(cX)) {
                      Po._remove(RX, nX);
                      const XX = jo(fX);
                      return Po._set(CX, XX, aX, nX, AX, oX), iX
                    }
                  }
                  Po._set(CX, LX, aX, nX, AX, oX)
                }
              } catch (XX) {
                No._error(XX)
              }
              return iX
            },
            _remove(XX, RX) {
              try {
                null == gR || gR.localStorage.removeItem(XX), Po._remove(XX, RX), Po._remove(Qo(XX), RX)
              } catch (XX) {
                No._error(XX)
              }
            }
          })
        }(XX.cookie_persisted_properties || [], XX.cookieWinsOnConflict, (() => !!this._disabled));
        let CX, fX = !1,
          aX = !1;
        const nX = XX.persistence.toLowerCase();
        return "localstorage" === nX && No._is_supported() ? (CX = No, aX = !0) : "localstorage+cookie" === nX && RX._is_supported() ? (CX = RX, aX = !0, fX = !0) : "sessionstorage" === nX && Vo._is_supported() ? CX = Vo : "memory" === nX ? CX = po : "cookie" === nX && Po._is_supported() ? (CX = Po, fX = !0) : RX._is_supported() ? (CX = RX, aX = !0, fX = !0) : Po._is_supported() ? (CX = Po, fX = !0) : CX = po, this._splitStorageEligible = aX, this._storesIdentityInCookie = fX, CX
      }
      _groupEntryName(XX) {
        return `${this._name}__${XX}`
      }
      _resolveSplitStorage(XX) {
        return this._splitStorageEligible && !!XX.split_storage
      }
      properties() {
        const XX = {};
        return IA(this.props, ((RX, CX) => {
          const fX = qi(CX);
          if (!fX || "event" === fX.exposure) {
            var aX;
            if (null == fX || null === (aX = fX.shouldSkipFromEventProperties) || void 0 === aX ? void 0 : aX.call(fX, RX)) return;
            XX[CX] = RX
          }
        })), XX
      }
      load() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !XX) return;
        const RX = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          CX = RX ? No._parse(this._name) : null;
        let fX = {};
        if (RX) try {
          fX = uo(Po._parse(this._name)), IA(fX, ((XX, RX) => {
            (zC(XX) || JC(XX) || "" === XX) && delete fX[RX]
          }))
        } catch (XX) {}
        const aX = this.xN._parse(this._name);
        if (aX && (this.props = wA({}, aX)), this._splitStorage && this._loadGroupEntries(), RX && aX) {
          var nX, AX;
          const XX = null == CX ? void 0 : CX[zX],
            RX = null !== (nX = null == CX ? void 0 : CX.$user_state) && void 0 !== nX ? nX : lR,
            oX = aX[zX],
            iX = null !== (AX = aX.$user_state) && void 0 !== AX ? AX : lR;
          if (oX !== XX || iX !== RX) {
            this._cookieIdentityChangePending = !0, this._disabled || Vo._set(PL(this._name), !0);
            const CX = wA({}, this.props);
            eo.forEach((XX => delete CX[XX])), "anonymous" !== iX || "identified" !== RX && "anonymous" !== fX.$user_state && (zC(XX) || oX === XX) || (SL(CX, fX), delete CX[GX]), this.props = CX;
            const aX = new Set;
            eo.forEach((XX => {
              var RX;
              const CX = null === (RX = qi(XX)) || void 0 === RX ? void 0 : RX.storageGroup;
              CX && aX.add(CX)
            })), aX.forEach((XX => {
              if (this._disabled) return;
              const RX = {};
              IA(this.props, ((CX, fX) => {
                var aX;
                (null === (aX = qi(fX)) || void 0 === aX ? void 0 : aX.storageGroup) === XX && (RX[fX] = CX)
              })), SC(RX) ? (No._remove(this._groupEntryName(XX)), this._slotState[XX] = {}) : No._set(this._groupEntryName(XX), RX) && (this._slotState[XX] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(RX, XX)
              })
            }))
          }
        }
        Vo._get(PL(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const XX of mi) {
          const RX = No._parse(this._groupEntryName(XX));
          if (RX && !SC(RX)) {
            const CX = this._slotWriteState(XX);
            CX.persisted = !0, this._mainCarriesGroupKey(XX) || (CX.fingerprint = this._entryFingerprint(RX, XX)), this._groupEntryIsStale(XX, RX) || wA(this.props, RX)
          }
        }
      }
      _mainCarriesGroupKey(XX) {
        return Object.keys(this.props).some((RX => {
          var CX;
          return (null === (CX = qi(RX)) || void 0 === CX ? void 0 : CX.storageGroup) === XX
        }))
      }
      _groupEntryIsStale(XX, RX) {
        const CX = dL[XX];
        if (!CX) return !1;
        const fX = RX[CX],
          aX = this.props[CX];
        return BC(fX) && BC(aX) && aX > fX
      }
      refreshKey(XX) {
        var RX;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(XX)) return;
        const CX = this._splitStorage ? null === (RX = qi(XX)) || void 0 === RX ? void 0 : RX.storageGroup : void 0,
          fX = CX ? No._parse(this._groupEntryName(CX)) : this.xN._parse(this._name);
        if (fX && XX in fX) this._setProp(XX, fX[XX], !1);
        else {
          if (CX) {
            const RX = this.xN._parse(this._name);
            if (RX && XX in RX) return void this._setProp(XX, RX[XX], !1)
          }
          this._deleteProp(XX, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const XX = this._saveDebounceMs();
        XX > 0 ? zC(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), XX)) : this._writeNow()
      }
      flush() {
        zC(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !XX) return;
        XX || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || QL.forEach((XX => this.refreshKey(XX))));
        const RX = !XX && !this._storageMigrationInProgress;
        RX || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const CX = !!RX && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && lA.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(CX && this._crossTabFeatureFlagHandlers.forEach((XX => XX())));
        const fX = this._writeEntry(this.xN, this._name, this.props, NL);
        "written" === fX && this._rememberCurrentCookieProperties(this.props), "failed" !== fX && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), CX && this._crossTabFeatureFlagHandlers.forEach((XX => XX()))
      }
      _writeNowSplit() {
        const {
          main: XX,
          groups: RX
        } = this._partitionProps(), CX = this._writeEntry(this.xN, this._name, XX, NL);
        "written" === CX && this._rememberCurrentCookieProperties(XX), "failed" !== CX && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), eL.forEach((XX => {
          var RX;
          (null === (RX = qi(XX)) || void 0 === RX ? void 0 : RX.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(XX)
        })));
        for (const aX of mi) {
          var fX;
          const XX = RX[aX];
          if (SC(XX) && !(null === (fX = this._slotState[aX]) || void 0 === fX ? void 0 : fX.persisted)) {
            eL.forEach((XX => {
              var RX;
              (null === (RX = qi(XX)) || void 0 === RX ? void 0 : RX.storageGroup) === aX && this._pendingCrossTabFeatureFlagChanges.delete(XX)
            }));
            continue
          }
          const CX = this._writeEntry(No, this._groupEntryName(aX), XX, aX);
          "failed" !== CX && eL.forEach((XX => {
            const RX = qi(XX);
            (null == RX ? void 0 : RX.storageGroup) !== aX || "written" !== CX && RX.volatile || this._pendingCrossTabFeatureFlagChanges.delete(XX)
          }))
        }
      }
      _partitionProps() {
        const XX = {},
          RX = {
            flags: {},
            surveys: {}
          };
        return IA(this.props, ((CX, fX) => {
          var aX;
          const nX = null === (aX = qi(fX)) || void 0 === aX ? void 0 : aX.storageGroup;
          nX ? RX[nX][fX] = CX : XX[fX] = CX
        })), {
          main: XX,
          groups: RX
        }
      }
      _entryFingerprint(XX, RX) {
        if (RX === NL) return JSON.stringify(XX) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const CX = {};
        return IA(XX, ((XX, RX) => {
          var fX;
          CX[RX] = (null === (fX = qi(RX)) || void 0 === fX ? void 0 : fX.volatile) ? "__volatile__" : XX
        })), JSON.stringify(CX)
      }
      _writeEntry(XX, RX, CX, fX) {
        const aX = this._slotWriteState(fX);
        if (fX !== NL && !aX.fN && !zC(aX.fingerprint)) return "skipped";
        let nX;
        try {
          if (nX = this._entryFingerprint(CX, fX), nX === aX.fingerprint) return aX.fN = !1, "skipped"
        } catch (XX) {
          nX = void 0
        }
        return XX._set(RX, CX, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (aX.fN = !1, fX !== NL && (aX.persisted = !0), zC(nX) || (aX.fingerprint = nX), this._splitStorageEligible && (aX.storageValue = No._get(RX)), "written") : (this._config.debug && lA.warn(`failed to persist storage entry "${RX}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: XX = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), zC(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.xN._remove(this._name, !1), this.xN._remove(this._name, !0), !XX && this._ownsSplitStorage)
          for (const RX of mi) No._remove(this._groupEntryName(RX));
        XX ? delete this._slotState[NL] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(XX, RX, CX) {
        if (jC(XX)) {
          this.syncCookieProperties(), zC(RX) && (RX = "None"), this._expire_days = zC(CX) ? this._default_expiry : CX;
          let fX = !1;
          if (IA(XX, ((XX, CX) => {
              this.props.hasOwnProperty(CX) && this.props[CX] !== RX || (this._setProp(CX, XX), fX = !0)
            })), fX) return this.save(), !0
        }
        return !1
      }
      register(XX, RX) {
        if (jC(XX)) {
          this.syncCookieProperties(), this._expire_days = zC(RX) ? this._default_expiry : RX;
          let CX = !1;
          if (IA(XX, ((RX, fX) => {
              XX.hasOwnProperty(fX) && (this.props[fX] !== RX || jC(RX) || TC(RX)) && (this._setProp(fX, RX), CX = !0)
            })), CX) return this.save(), !0
        }
        return !1
      }
      unregister(XX) {
        this.syncCookieProperties();
        const RX = "string" == typeof XX ? [XX] : XX;
        let CX = !1;
        for (const fX of RX) fX in this.props && (this._deleteProp(fX), CX = !0);
        CX && this.save()
      }
      update_campaign_params() {
        const XX = null == rR ? void 0 : rR.URL;
        if (XX === this._campaign_params_url) return;
        const RX = RL(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          CX = !SC(OA(RX));
        return CX && this.register(RX), this._campaign_params_url = XX, CX ? RX : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const XX = null == rR ? void 0 : rR.referrer;
          return XX ? fL(XX) : {}
        }())
      }
      update_referrer_info() {
        var XX;
        this.register_once({
          $referrer: oL(),
          $referring_domain: (null == rR ? void 0 : rR.referrer) && (null === (XX = Hi(rR.referrer)) || void 0 === XX ? void 0 : XX.host) || AL
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const XX = iL(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [zR]: this._storesIdentityInCookie ? {
            r: GL(XX.r),
            u: XX.u ? GL(XX.u) : void 0
          } : XX
        }, void 0)
      }
      get_initial_props() {
        const XX = {};
        IA([SR, jR], (RX => {
          const CX = this.props[RX];
          CX && IA(CX, (function(RX, CX) {
            XX["$initial_" + GC(CX)] = RX
          }))
        }));
        const RX = this.props[zR];
        if (RX) {
          const CX = function(XX) {
            const RX = LL(XX, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              CX = {};
            return IA(RX, (function(XX, RX) {
              CX[`$initial_${GC(RX)}`] = XX
            })), CX
          }(RX, this._config.disable_capture_url_hashes);
          wA(XX, CX)
        }
        return XX
      }
      safe_merge(XX) {
        return IA(this.props, (function(RX, CX) {
          CX in XX || (XX[CX] = RX)
        })), XX
      }
      update_config(XX, RX, CX) {
        const fX = XX.persistence !== RX.persistence,
          aX = !((XX, RX) => {
            if (XX.length !== RX.length) return !1;
            const CX = [...XX].sort(),
              fX = [...RX].sort();
            return CX.every(((XX, RX) => XX === fX[RX]))
          })(XX.cookie_persisted_properties || [], RX.cookie_persisted_properties || []),
          nX = fX || aX,
          AX = XX.cookieWinsOnConflict !== RX.cookieWinsOnConflict,
          oX = XX.disable_persistence || !!CX,
          iX = !!this._disabled && !oX;
        oX || this._syncCookieProperties(RX, iX), this._config = XX, !oX && (fX || aX || AX) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(ua(ua({}, XX), {}, {
          cookie_persisted_properties: RX.cookie_persisted_properties
        }), iX));
        const LX = nX || AX ? this._buildStorage(XX) : this.xN;
        this._truncateExistingPersonInfoForCookie();
        const cX = this._resolveSplitStorage(XX),
          dX = nX || cX !== this._splitStorage,
          hX = !oX && (dX || XX.cross_subdomain_cookie !== this._cross_subdomain || XX.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(iX);
        this._storageMigrationInProgress = dX;
        try {
          if (this._default_expiry = this._expire_days = XX.cookie_expiration, this.set_disabled(oX), this.set_cross_subdomain(XX.cross_subdomain_cookie), this.set_secure(XX.secure_cookie), dX) {
            const XX = this.props;
            this.clear(), this.xN = LX, this._splitStorage = cX, this.props = XX, this.save()
          } else AX && (this.xN = LX, oX || (delete this._slotState[NL], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, hX && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const XX = this.props[zR];
        if (!this._storesIdentityInCookie || !jC(XX) || "string" != typeof XX.r) return;
        const RX = GL(XX.r),
          CX = "string" == typeof XX.u ? GL(XX.u) : XX.u;
        RX === XX.r && CX === XX.u || this._setProp(zR, ua(ua({}, XX), {}, {
          r: RX,
          u: CX
        }))
      }
      set_disabled(XX) {
        this._disabled = XX, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(XX) {
        XX !== this._cross_subdomain && (this._cross_subdomain = XX, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(XX) {
        XX !== this._secure && (this._secure = XX, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(XX, RX) {
        const CX = this.props.__timers || {};
        CX[XX] = RX, this._setProp(FX, CX), this.save()
      }
      remove_event_timer(XX) {
        const RX = this.props.__timers || {},
          CX = RX[XX];
        return zC(CX) || (delete RX[XX], this._setProp(FX, RX), this.save()), CX
      }
      get_property(XX) {
        return this.props[XX]
      }
      set_property(XX, RX) {
        this._setProp(XX, RX), this.save()
      }
      _setProp(XX, RX) {
        let CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var fX;
        const aX = this.props[XX];
        this.props[XX] = RX, CX && ("distinct_id" !== XX && "$user_state" !== XX || aX === RX || (this._localIdentityChangePending = !0), TL(XX) && !uL(aX, RX) && this._metaIdentifierChangePending.add(XX), this._markPendingCrossTabFeatureFlagChanges(XX, aX, RX), (null === (fX = qi(XX)) || void 0 === fX ? void 0 : fX.volatile) || this._markGroupDirty(XX))
      }
      _deleteProp(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[XX], RX && (bL(XX) && this._setCrossTabFeatureFlagChangesPending(XX, !0), TL(XX) && this._metaIdentifierChangePending.add(XX), this._markGroupDirty(XX))
      }
      _markGroupDirty(XX) {
        var RX;
        const CX = null === (RX = qi(XX)) || void 0 === RX ? void 0 : RX.storageGroup;
        CX && (this._slotWriteState(CX).fN = !0)
      }
      _slotWriteState(XX) {
        return this._slotState[XX] || (this._slotState[XX] = {})
      }
    };
    const WL = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      ZL = "events",
      JL = "cancelEvents",
      pL = "popover",
      BL = "api",
      VL = "widget",
      ML = "survey shown",
      UL = "survey dismissed",
      FL = "survey sent",
      xL = "$survey_id",
      yL = "$survey_iteration",
      kL = "$survey_last_seen_date",
      mL = "popover",
      vL = "inline";

    function KL(XX) {
      let RX = !0;
      return {
        dispose() {
          if (RX) {
            RX = !1;
            const CX = XX();
            CX && uC(CX.then) && CX.then(void 0, (() => {}))
          }
        }
      }
    }
    const qL = "product tour shown",
      lL = "$product_tour_last_seen_date",
      YL = "$product_tour_type",
      DL = YA("[RateLimiter]");
    var IL = class {
      constructor(XX) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = XX => {
          const RX = XX.text;
          if (RX && RX.length) try {
            (JSON.parse(RX).quota_limited || []).forEach((XX => {
              DL.info(`${XX||"events"} is quota limited.`), this.serverLimits[XX] = (new Date).getTime() + 6e4
            }))
          } catch (XX) {
            return void DL.warn(`could not rate limit - continuing. Error: "${null==XX?void 0:XX.message}"`, {
              text: RX
            })
          }
        }, this.instance = XX, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var XX;
        return (null === (XX = this.instance.config.rate_limiting) || void 0 === XX ? void 0 : XX.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var XX;
        return Math.max((null === (XX = this.instance.config.rate_limiting) || void 0 === XX ? void 0 : XX.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var RX, CX, fX;
        const {
          captureEventsBurstLimit: aX,
          captureEventsPerSecond: nX
        } = this, AX = (new Date).getTime(), oX = null !== (RX = null === (CX = this.instance.persistence) || void 0 === CX ? void 0 : CX.get_property("$capture_rate_limit")) && void 0 !== RX ? RX : {
          tokens: aX,
          last: AX
        };
        oX.tokens += (AX - oX.last) / 1e3 * nX, oX.last = AX, oX.tokens > aX && (oX.tokens = aX);
        const iX = 1 > oX.tokens;
        if (iX || XX || (oX.tokens = Math.max(0, oX.tokens - 1)), iX && !XX) {
          const XX = (BC(oX.dropped) ? oX.dropped : 0) + 1;
          oX.dropped = XX, !this.lastEventRateLimited && this._captureWarning(XX) && (oX.dropped = 0)
        }
        return this.lastEventRateLimited = iX, null === (fX = this.instance.persistence) || void 0 === fX || fX.set_property("$capture_rate_limit", oX), {
          isRateLimited: iX,
          remainingTokens: oX.tokens
        }
      }
      _isPropertyAllowed(XX) {
        const RX = this.instance.config.property_denylist;
        return !TC(RX) || !RX.includes(XX)
      }
      _triggeringPage() {
        var XX;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == XC ? void 0 : XC.pathname)) return `${null!==(XX=XC.origin)&&void 0!==XX?XX:""}${XC.pathname}`
      }
      _captureWarning(XX) {
        var RX, CX;
        const {
          captureEventsBurstLimit: fX,
          captureEventsPerSecond: aX
        } = this, nX = this._triggeringPage(), AX = this._isPropertyAllowed("$session_id") ? null === (RX = (CX = this.instance).get_session_id) || void 0 === RX ? void 0 : RX.call(CX) : void 0, oX = [`${XX} event(s) dropped since the last warning`, nX ? `triggered on ${nX}` : void 0, AX ? `session ${AX}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${oX}. Config is set to ${aX} events per second and ${fX} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(XX) {
        const RX = this.serverLimits[XX || "events"] || !1;
        return !1 !== RX && (new Date).getTime() < RX
      }
    };
    const wL = YA("[RemoteConfig]");
    var HL = class {
      constructor(XX) {
        this._instance = XX
      }
      get remoteConfig() {
        var XX;
        return null === (XX = oC._POSTHOG_REMOTE_CONFIG) || void 0 === XX || null === (XX = XX[this._instance.config.token]) || void 0 === XX ? void 0 : XX.config
      }
      _loadRemoteConfigJs(XX) {
        var RX, CX, fX;
        (null === (RX = oC.__PosthogExtensions__) || void 0 === RX ? void 0 : RX.loadExternalDependency) ? null === (CX = oC.__PosthogExtensions__) || void 0 === CX || null === (fX = CX.loadExternalDependency) || void 0 === fX || fX.call(CX, this._instance, "remote-config", (() => XX(this.remoteConfig))): XX()
      }
      _loadRemoteConfigJSON(XX) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: XX
        })
      }
      load() {
        try {
          if (this.remoteConfig) return wL.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void wL.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((XX => {
            if (!XX) return wL.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((XX => {
              this._onRemoteConfig(XX.json, XX)
            }));
            this._onRemoteConfig(XX)
          }))
        } catch (fX) {
          wL.error("Error loading remote config", fX), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(XX, RX) {
        !XX && RX && (0 === RX.statusCode ? RX.error || wL.warn("Failed to fetch remote config from PostHog.") : wL.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(XX ? {
            ok: !0,
            config: XX
          } : {
            ok: !1
          })
        } catch (XX) {
          wL.error("Error applying remote config", XX)
        }
        if (!1 !== (null == XX ? void 0 : XX.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var CX;
          null === (CX = this._instance.featureFlags) || void 0 === CX || CX.ensureFlagsLoaded()
        } catch (XX) {
          wL.error("Error loading feature flags", XX)
        }
      }
    };
    var sL = Uint8Array,
      OL = Uint16Array,
      gL = Uint32Array,
      EL = new sL([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      tL = new sL([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      rL = new sL([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      Xc = function(XX, RX) {
        for (var CX = new OL(31), fX = 0; 31 > fX; ++fX) CX[fX] = RX += 1 << XX[fX - 1];
        var aX = new gL(CX[30]);
        for (fX = 1; 30 > fX; ++fX)
          for (var nX = CX[fX]; CX[fX + 1] > nX; ++nX) aX[nX] = nX - CX[fX] << 5 | fX;
        return [CX, aX]
      },
      Rc = Xc(EL, 2),
      Cc = Rc[1];
    Rc[0][28] = 258, Cc[258] = 28;
    for (var fc = Xc(tL, 0)[1], ac = new OL(32768), nc = 0; 32768 > nc; ++nc) {
      var Ac = (43690 & nc) >>> 1 | (21845 & nc) << 1;
      ac[nc] = ((65280 & (Ac = (61680 & (Ac = (52428 & Ac) >>> 2 | (13107 & Ac) << 2)) >>> 4 | (3855 & Ac) << 4)) >>> 8 | (255 & Ac) << 8) >>> 1
    }
    var oc = function(XX, RX, CX) {
        for (var fX = XX.length, aX = 0, nX = new OL(RX); fX > aX; ++aX) ++nX[XX[aX] - 1];
        var AX, oX = new OL(RX);
        for (aX = 0; RX > aX; ++aX) oX[aX] = oX[aX - 1] + nX[aX - 1] << 1;
        if (CX) {
          AX = new OL(1 << RX);
          var iX = 15 - RX;
          for (aX = 0; fX > aX; ++aX)
            if (XX[aX])
              for (var LX = aX << 4 | XX[aX], cX = RX - XX[aX], dX = oX[XX[aX] - 1]++ << cX, hX = dX | (1 << cX) - 1; hX >= dX; ++dX) AX[ac[dX] >>> iX] = LX
        } else
          for (AX = new OL(fX), aX = 0; fX > aX; ++aX) AX[aX] = ac[oX[XX[aX] - 1]++] >>> 15 - XX[aX];
        return AX
      },
      ic = new sL(288);
    for (nc = 0; 144 > nc; ++nc) ic[nc] = 8;
    for (nc = 144; 256 > nc; ++nc) ic[nc] = 9;
    for (nc = 256; 280 > nc; ++nc) ic[nc] = 7;
    for (nc = 280; 288 > nc; ++nc) ic[nc] = 8;
    var Lc = new sL(32);
    for (nc = 0; 32 > nc; ++nc) Lc[nc] = 5;
    var cc = oc(ic, 9, 0),
      dc = oc(Lc, 5, 0),
      hc = function(XX) {
        return (XX / 8 | 0) + (7 & XX && 1)
      },
      Pc = function(XX, RX, CX) {
        (null == RX || 0 > RX) && (RX = 0), (null == CX || CX > XX.length) && (CX = XX.length);
        var fX = new(XX instanceof OL ? OL : XX instanceof gL ? gL : sL)(CX - RX);
        return fX.set(XX.subarray(RX, CX)), fX
      },
      Gc = function(XX, RX, CX) {
        var fX = RX / 8 | 0;
        XX[fX] |= CX <<= 7 & RX, XX[fX + 1] |= CX >>> 8
      },
      Nc = function(XX, RX, CX) {
        var fX = RX / 8 | 0;
        XX[fX] |= CX <<= 7 & RX, XX[fX + 1] |= CX >>> 8, XX[fX + 2] |= CX >>> 16
      },
      ec = function(XX, RX) {
        for (var CX = [], fX = 0; XX.length > fX; ++fX) XX[fX] && CX.push({
          s: fX,
          f: XX[fX]
        });
        var aX = CX.length,
          nX = CX.slice();
        if (!aX) return [new sL(0), 0];
        if (1 == aX) {
          var AX = new sL(CX[0].s + 1);
          return AX[CX[0].s] = 1, [AX, 1]
        }
        CX.sort((function(XX, RX) {
          return XX.f - RX.f
        })), CX.push({
          s: -1,
          f: 25001
        });
        var oX = CX[0],
          iX = CX[1],
          LX = 0,
          cX = 1,
          dX = 2;
        for (CX[0] = {
            s: -1,
            f: oX.f + iX.f,
            l: oX,
            r: iX
          }; cX != aX - 1;) oX = CX[CX[dX].f > CX[LX].f ? LX++ : dX++], iX = CX[LX != cX && CX[dX].f > CX[LX].f ? LX++ : dX++], CX[cX++] = {
          s: -1,
          f: oX.f + iX.f,
          l: oX,
          r: iX
        };
        var hX = nX[0].s;
        for (fX = 1; aX > fX; ++fX) nX[fX].s > hX && (hX = nX[fX].s);
        var PX = new OL(hX + 1),
          GX = bc(CX[cX - 1], PX, 0);
        if (GX > RX) {
          fX = 0;
          var NX = 0,
            eX = GX - RX,
            bX = 1 << eX;
          for (nX.sort((function(XX, RX) {
              return PX[RX.s] - PX[XX.s] || XX.f - RX.f
            })); aX > fX; ++fX) {
            var QX = nX[fX].s;
            if (RX >= PX[QX]) break;
            NX += bX - (1 << GX - PX[QX]), PX[QX] = RX
          }
          for (NX >>>= eX; NX > 0;) {
            var TX = nX[fX].s;
            RX > PX[TX] ? NX -= 1 << RX - PX[TX]++ - 1 : ++fX
          }
          for (; fX >= 0 && NX; --fX) {
            var uX = nX[fX].s;
            PX[uX] == RX && (--PX[uX], ++NX)
          }
          GX = RX
        }
        return [new sL(PX), GX]
      },
      bc = function(XX, RX, CX) {
        return -1 == XX.s ? Math.max(bc(XX.l, RX, CX + 1), bc(XX.r, RX, CX + 1)) : RX[XX.s] = CX
      },
      Qc = function(XX) {
        for (var RX = XX.length; RX && !XX[--RX];);
        for (var CX = new OL(++RX), fX = 0, aX = XX[0], nX = 1, AX = function(XX) {
            CX[fX++] = XX
          }, oX = 1; RX >= oX; ++oX)
          if (XX[oX] == aX && oX != RX) ++nX;
          else {
            if (!aX && nX > 2) {
              for (; nX > 138; nX -= 138) AX(32754);
              nX > 2 && (AX(nX > 10 ? nX - 11 << 5 | 28690 : nX - 3 << 5 | 12305), nX = 0)
            } else if (nX > 3) {
              for (AX(aX), --nX; nX > 6; nX -= 6) AX(8304);
              nX > 2 && (AX(nX - 3 << 5 | 8208), nX = 0)
            }
            for (; nX--;) AX(aX);
            nX = 1, aX = XX[oX]
          } return [CX.subarray(0, fX), RX]
      },
      Tc = function(XX, RX) {
        for (var CX = 0, fX = 0; RX.length > fX; ++fX) CX += XX[fX] * RX[fX];
        return CX
      },
      uc = function(XX, RX, CX) {
        var fX = CX.length,
          aX = hc(RX + 2);
        XX[aX] = 255 & fX, XX[aX + 1] = fX >>> 8, XX[aX + 2] = 255 ^ XX[aX], XX[aX + 3] = 255 ^ XX[aX + 1];
        for (var nX = 0; fX > nX; ++nX) XX[aX + nX + 4] = CX[nX];
        return 8 * (aX + 4 + fX)
      },
      jc = function(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX, cX) {
        Gc(RX, cX++, CX), ++aX[256];
        for (var dX = ec(aX, 15), hX = dX[0], PX = dX[1], GX = ec(nX, 15), NX = GX[0], eX = GX[1], bX = Qc(hX), QX = bX[0], TX = bX[1], uX = Qc(NX), jX = uX[0], SX = uX[1], zX = new OL(19), WX = 0; QX.length > WX; ++WX) zX[31 & QX[WX]]++;
        for (WX = 0; jX.length > WX; ++WX) zX[31 & jX[WX]]++;
        for (var ZX = ec(zX, 7), JX = ZX[0], pX = ZX[1], BX = 19; BX > 4 && !JX[rL[BX - 1]]; --BX);
        var VX, MX, UX, FX, xX = LX + 5 << 3,
          yX = Tc(aX, ic) + Tc(nX, Lc) + AX,
          kX = Tc(aX, hX) + Tc(nX, NX) + AX + 14 + 3 * BX + Tc(zX, JX) + (2 * zX[16] + 3 * zX[17] + 7 * zX[18]);
        if (yX >= xX && kX >= xX) return uc(RX, cX, XX.subarray(iX, iX + LX));
        if (Gc(RX, cX, 1 + (yX > kX)), cX += 2, yX > kX) {
          VX = oc(hX, PX, 0), MX = hX, UX = oc(NX, eX, 0), FX = NX;
          var mX = oc(JX, pX, 0);
          for (Gc(RX, cX, TX - 257), Gc(RX, cX + 5, SX - 1), Gc(RX, cX + 10, BX - 4), cX += 14, WX = 0; BX > WX; ++WX) Gc(RX, cX + 3 * WX, JX[rL[WX]]);
          cX += 3 * BX;
          for (var vX = [QX, jX], KX = 0; 2 > KX; ++KX) {
            var qX = vX[KX];
            for (WX = 0; qX.length > WX; ++WX) Gc(RX, cX, mX[lX = 31 & qX[WX]]), cX += JX[lX], lX > 15 && (Gc(RX, cX, qX[WX] >>> 5 & 127), cX += qX[WX] >>> 12)
          }
        } else VX = cc, MX = ic, UX = dc, FX = Lc;
        for (WX = 0; oX > WX; ++WX)
          if (fX[WX] > 255) {
            var lX;
            Nc(RX, cX, VX[257 + (lX = fX[WX] >>> 18 & 31)]), cX += MX[lX + 257], lX > 7 && (Gc(RX, cX, fX[WX] >>> 23 & 31), cX += EL[lX]);
            var YX = 31 & fX[WX];
            Nc(RX, cX, UX[YX]), cX += FX[YX], YX > 3 && (Nc(RX, cX, fX[WX] >>> 5 & 8191), cX += tL[YX])
          } else Nc(RX, cX, VX[fX[WX]]), cX += MX[fX[WX]];
        return Nc(RX, cX, VX[256]), cX + MX[256]
      },
      Sc = new gL([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      zc = (new sL(0), function() {
        for (var XX = new gL(256), RX = 0; 256 > RX; ++RX) {
          for (var CX = RX, fX = 9; --fX;) CX = (1 & CX && 3988292384) ^ CX >>> 1;
          XX[RX] = CX
        }
        return XX
      }()),
      Wc = function(XX, RX, CX) {
        for (; CX; ++RX) XX[RX] = CX, CX >>>= 8
      };
    const Zc = !!CC || !!RC,
      Jc = new WeakMap,
      pc = "text/plain";
    let Bc = 0,
      Vc = !1;
    const Mc = (XX, RX) => {
        const [CX, fX] = XX.split("#"), [aX, nX] = CX.split("?");
        if (!nX) return XX;
        const AX = nX.split("&").filter((XX => XX.split("=")[0] !== RX)).join("&");
        return `${aX}${AX?`?${AX}`:""}${fX?`#${fX}`:""}`
      },
      Uc = function(XX, RX) {
        let CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var fX;
        const [aX, nX] = XX.split("?"), AX = ua({}, RX), oX = null !== (fX = null == nX ? void 0 : nX.split("&").map((XX => {
          var RX;
          const [fX, aX] = XX.split("="), nX = CX && null !== (RX = AX[fX]) && void 0 !== RX ? RX : aX;
          return delete AX[fX], `${fX}=${nX}`
        }))) && void 0 !== fX ? fX : [], iX = function(XX) {
          let RX, CX, fX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const aX = [];
          return IA(XX, (function(XX, fX) {
            zC(XX) || zC(fX) || "undefined" === fX || (RX = encodeURIComponent((XX => XX instanceof File)(XX) ? XX.name : XX.toString()), CX = encodeURIComponent(fX), aX[aX.length] = CX + "=" + RX)
          })), aX.join(fX)
        }(AX);
        return iX && oX.push(iX), oX.length > 0 ? `${aX}?${oX.join("&")}` : aX
      },
      Fc = XX => {
        if (XX._encodedBody) return XX._encodedBody;
        const {
          data: RX,
          compression: CX
        } = XX;
        if (!RX) return;
        if (CX === WL.GZipJS) {
          const XX = function(XX, RX) {
            void 0 === RX && (RX = {});
            var CX = function() {
                var XX = 4294967295;
                return {
                  p(RX) {
                    for (var CX = XX, fX = 0; RX.length > fX; ++fX) CX = zc[255 & CX ^ RX[fX]] ^ CX >>> 8;
                    XX = CX
                  },
                  d: () => 4294967295 ^ XX
                }
              }(),
              fX = XX.length;
            CX.p(XX);
            var aX, nX, AX, oX, iX = (oX = 10 + ((aX = RX).filename && aX.filename.length + 1 || 0), function(XX, RX, CX, fX, aX, nX) {
                var AX = XX.length,
                  oX = new sL(fX + AX + 5 * (1 + Math.floor(AX / 7e3)) + 8),
                  iX = oX.subarray(fX, oX.length - 8),
                  LX = 0;
                if (!RX || 8 > AX)
                  for (var cX = 0; AX >= cX; cX += 65535) {
                    var dX = cX + 65535;
                    AX > dX ? LX = uc(iX, LX, XX.subarray(cX, dX)) : (iX[cX] = nX, LX = uc(iX, LX, XX.subarray(cX, AX)))
                  } else {
                    for (var hX = Sc[RX - 1], PX = hX >>> 13, GX = 8191 & hX, NX = (1 << CX) - 1, eX = new OL(32768), bX = new OL(NX + 1), QX = Math.ceil(CX / 3), TX = 2 * QX, uX = function(RX) {
                        return (XX[RX] ^ XX[RX + 1] << QX ^ XX[RX + 2] << TX) & NX
                      }, jX = new gL(25e3), SX = new OL(288), zX = new OL(32), WX = 0, ZX = 0, JX = (cX = 0, 0), pX = 0, BX = 0; AX > cX; ++cX) {
                      var VX = uX(cX),
                        MX = 32767 & cX,
                        UX = bX[VX];
                      if (eX[MX] = UX, bX[VX] = MX, cX >= pX) {
                        var FX = AX - cX;
                        if ((WX > 7e3 || JX > 24576) && FX > 423) {
                          LX = jc(XX, iX, 0, jX, SX, zX, ZX, JX, BX, cX - BX, LX), JX = WX = ZX = 0, BX = cX;
                          for (var xX = 0; 286 > xX; ++xX) SX[xX] = 0;
                          for (xX = 0; 30 > xX; ++xX) zX[xX] = 0
                        }
                        var yX = 2,
                          kX = 0,
                          mX = GX,
                          vX = MX - UX & 32767;
                        if (FX > 2 && VX == uX(cX - vX))
                          for (var KX = Math.min(PX, FX) - 1, qX = Math.min(32767, cX), lX = Math.min(258, FX); qX >= vX && --mX && MX != UX;) {
                            if (XX[cX + yX] == XX[cX + yX - vX]) {
                              for (var YX = 0; lX > YX && XX[cX + YX] == XX[cX + YX - vX]; ++YX);
                              if (YX > yX) {
                                if (yX = YX, kX = vX, YX > KX) break;
                                var DX = Math.min(vX, YX - 2),
                                  IX = 0;
                                for (xX = 0; DX > xX; ++xX) {
                                  var wX = cX - vX + xX + 32768 & 32767,
                                    HX = wX - eX[wX] + 32768 & 32767;
                                  HX > IX && (IX = HX, UX = wX)
                                }
                              }
                            }
                            vX += (MX = UX) - (UX = eX[MX]) + 32768 & 32767
                          }
                        if (kX) {
                          jX[JX++] = 268435456 | Cc[yX] << 18 | fc[kX];
                          var sX = 31 & Cc[yX],
                            OX = 31 & fc[kX];
                          ZX += EL[sX] + tL[OX], ++SX[257 + sX], ++zX[OX], pX = cX + yX, ++WX
                        } else jX[JX++] = XX[cX], ++SX[XX[cX]]
                      }
                    }
                    LX = jc(XX, iX, nX, jX, SX, zX, ZX, JX, BX, cX - BX, LX)
                  }
                return Pc(oX, 0, fX + hc(LX) + 8)
              }(nX = XX, null == (AX = RX).level ? 6 : AX.level, null == AX.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(nX.length)))) : 12 + AX.mem, oX, 0, !0)),
              LX = iX.length;
            return function(XX, RX) {
              var CX = RX.filename;
              if (XX[0] = 31, XX[1] = 139, XX[2] = 8, XX[8] = 2 > RX.level ? 4 : 9 == RX.level ? 2 : 0, XX[9] = 3, 0 != RX.mtime && Wc(XX, 4, Math.floor(new Date(RX.mtime || Date.now()) / 1e3)), CX) {
                XX[3] = 8;
                for (var fX = 0; CX.length >= fX; ++fX) XX[fX + 10] = CX.charCodeAt(fX)
              }
            }(iX, RX), Wc(iX, LX - 8, CX.d()), Wc(iX, LX - 4, fX), iX
          }(function(XX) {
            var RX = XX.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(XX);
            for (var CX = new sL(XX.length + (XX.length >>> 1)), fX = 0, aX = function(XX) {
                CX[fX++] = XX
              }, nX = 0; RX > nX; ++nX) {
              if (fX + 5 > CX.length) {
                var AX = new sL(fX + 8 + (RX - nX << 1));
                AX.set(CX), CX = AX
              }
              var oX = XX.charCodeAt(nX);
              128 > oX ? aX(oX) : 2048 > oX ? (aX(192 | oX >>> 6), aX(128 | 63 & oX)) : oX > 55295 && 57344 > oX ? (aX(240 | (oX = 65536 + (1047552 & oX) | 1023 & XX.charCodeAt(++nX)) >>> 18), aX(128 | oX >>> 12 & 63), aX(128 | oX >>> 6 & 63), aX(128 | 63 & oX)) : (aX(224 | oX >>> 12), aX(128 | oX >>> 6 & 63), aX(128 | 63 & oX))
            }
            return Pc(CX, 0, fX)
          }(wi(RX)), {
            mtime: 0
          });
          return {
            contentType: pc,
            body: XX.buffer.slice(XX.byteOffset, XX.byteOffset + XX.byteLength),
            estimatedSize: XX.byteLength
          }
        }
        if (CX === WL.Base64) {
          const XX = function(XX) {
              return XX ? btoa(encodeURIComponent(XX).replace(/%([0-9A-F]{2})/g, ((XX, RX) => String.fromCharCode(parseInt(RX, 16))))) : XX
            }(wi(RX)),
            CX = (XX => "data=" + encodeURIComponent("string" == typeof XX ? XX : wi(XX)))(XX);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: CX,
            estimatedSize: new Blob([CX]).size
          }
        }
        const fX = wi(RX);
        return {
          contentType: "application/json",
          body: fX,
          estimatedSize: new Blob([fX]).size
        }
      },
      xc = XX => {
        const RX = () => "sendBeacon" === XX.transport ? {
          url: Uc(XX.url, {
            compression: WL.Base64
          }),
          encodedBody: Fc(ua(ua({}, XX), {}, {
            compression: WL.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: Mc(XX.url, "compression"),
          encodedBody: Fc(ua(ua({}, XX), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let CX;
        try {
          CX = Fc(XX)
        } catch (CX) {
          if (Sn(XX.compression, si(XX.url, "compression"))) return lA.error("Failed to gzip request body, sending uncompressed payload", CX), RX();
          throw CX
        }
        return CX && Sn(XX.compression, si(XX.url, "compression")) && !((fX = CX.body) instanceof ArrayBuffer ? jn(new Uint8Array(fX)) : ArrayBuffer.isView(fX) && jn(new Uint8Array(fX.buffer, fX.byteOffset, fX.byteLength))) ? (Vc = !0, RX()) : {
          url: XX.url,
          encodedBody: CX
        };
        var fX
      },
      yc = XX => {
        try {
          return xc(XX)
        } catch (nX) {
          var RX;
          return lA.error(nX), void(null === (RX = XX.callback) || void 0 === RX || RX.call(XX, {
            statusCode: 0,
            error: nX
          }))
        }
      },
      kc = function() {
        var XX = DC((function*(XX) {
          const RX = yield function(XX) {
            return Bn.apply(this, arguments)
          }(wi(XX.data), nX.DEBUG, {
            rethrow: !0
          });
          if (!RX) return XX;
          const CX = yield RX.arrayBuffer();
          return ua(ua({}, XX), {}, {
            _encodedBody: {
              contentType: pc,
              body: CX,
              estimatedSize: CX.byteLength
            }
          })
        }));
        return function(RX) {
          return XX.apply(this, arguments)
        }
      }(),
      mc = /Failed to fetch|NetworkError|Load failed/i,
      vc = XX => "TypeError" === (null == XX ? void 0 : XX.name) && mc.test((null == XX ? void 0 : XX.message) || ""),
      Kc = XX => {
        try {
          const RX = function(XX) {
            let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof XX || !XX) return;
            const CX = XX.trim(),
              fX = /^\d+\s*,/.test(CX) ? CX.slice(0, CX.indexOf(",")).trim() : CX;
            if (/^\d+$/.test(fX)) {
              const XX = 1e3 * Math.min(Number(fX), 300);
              return XX > 0 ? XX : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(fX)) return;
            const aX = /^\w{3} \w{3} /.test(fX) ? fX + " GMT" : fX,
              nX = Date.parse(aX) - RX;
            return Number.isFinite(nX) && nX > 0 ? Math.min(nX, oa) : void 0
          }(XX());
          return zC(RX) ? void 0 : Math.min(RX, 3e4)
        } catch (XX) {
          return
        }
      },
      qc = XX => {
        const RX = yc(XX);
        if (!RX) return;
        const CX = new CC;
        Jc.set(CX, !0);
        const {
          url: fX,
          encodedBody: aX
        } = RX;
        CX.open(XX.method || "GET", fX, !0);
        const {
          contentType: nX,
          body: AX
        } = null != aX ? aX : {};
        IA(XX.headers, (function(XX, RX) {
          CX.setRequestHeader(RX, XX)
        })), nX && CX.setRequestHeader("Content-Type", nX), XX.timeout && (CX.timeout = XX.timeout), CX.onreadystatechange = () => {
          if (4 === CX.readyState) {
            var RX;
            const fX = {
              statusCode: CX.status,
              text: CX.responseText
            };
            if (200 === CX.status) try {
              fX.json = JSON.parse(CX.responseText)
            } catch (XX) {}
            null === (RX = XX.callback) || void 0 === RX || RX.call(XX, fX, Kc((() => CX.getResponseHeader("Retry-After"))))
          }
        }, CX.send(AX)
      },
      lc = XX => {
        const RX = yc(XX);
        if (!RX) return;
        const {
          url: CX,
          encodedBody: fX
        } = RX, {
          contentType: aX,
          body: nX,
          estimatedSize: AX
        } = null != fX ? fX : {}, oX = new Headers;
        IA(XX.headers, (function(XX, RX) {
          oX.append(RX, XX)
        })), aX && oX.append("Content-Type", aX);
        let iX = null,
          LX = !1;
        if (fC) {
          const RX = new fC;
          iX = {
            signal: RX.signal,
            timeout: setTimeout((() => {
              LX = !0;
              try {
                RX.abort(da("AbortError", "PostHog request timed out" + ((CX = XX.timeout) ? ` after ${CX}ms` : "")))
              } catch (XX) {
                dX(XX)
              }
              var CX
            }), XX.timeout)
          }
        }
        let cX = !1;
        const dX = RX => {
          var CX;
          cX || (cX = !0, LX && "AbortError" === (null == RX ? void 0 : RX.name) || vc(RX) ? lA.warn(RX) : lA.error(RX), null === (CX = XX.callback) || void 0 === CX || CX.call(XX, {
            statusCode: 0,
            error: RX
          }))
        };
        let hX = 0;
        const PX = () => {
          Bc -= hX, hX = 0, iX && clearTimeout(iX.timeout)
        };
        try {
          const RX = ua({
              method: (null == XX ? void 0 : XX.method) || "GET",
              headers: oX,
              referrerPolicy: "strict-origin",
              body: nX,
              signal: null == iX ? void 0 : iX.signal
            }, XX.fetchOptions),
            fX = null != AX ? AX : zC(nX) ? 0 : void 0;
          RX.keepalive = "POST" === RX.method && !XX._keepaliveDisabled && !1 !== RX.keepalive && RX.body === nX && !zC(fX) && fX >= 0 && 52428.8 > Bc + fX, RX.keepalive && (hX = fX, Bc += hX), RC(CX, RX).then((RX => RX.text().then((CX => {
            var fX;
            if (cX) return;
            const aX = {
              statusCode: RX.status,
              text: CX
            };
            if (200 === RX.status) try {
              aX.json = JSON.parse(CX)
            } catch (XX) {
              lA.error(XX)
            }
            cX = !0, PX(), null === (fX = XX.callback) || void 0 === fX || fX.call(XX, aX, Kc((() => RX.headers.get("Retry-After"))))
          })))).catch((XX => {
            PX(), dX(XX)
          })).finally(PX)
        } catch (XX) {
          PX(), dX(XX)
        }
      },
      Yc = XX => {
        try {
          var RX;
          const {
            url: CX,
            encodedBody: fX
          } = xc(XX), {
            contentType: aX,
            body: nX,
            estimatedSize: AX
          } = null != fX ? fX : {};
          if (!nX) return;
          const oX = nX instanceof Blob ? nX : new Blob([nX], {
            type: aX
          });
          if (tR.sendBeacon(CX, oX)) return;
          const iX = TC(XX.data) ? XX.data : null === (RX = XX.data) || void 0 === RX ? void 0 : RX.batch;
          if (TC(iX) && iX.length > 1 && (null != AX ? AX : 0) > 16384) {
            const RX = Math.ceil(iX.length / 2),
              CX = RX => TC(XX.data) ? RX : ua(ua({}, XX.data), {}, {
                batch: RX
              });
            return Yc(ua(ua({}, XX), {}, {
              data: CX(iX.slice(0, RX))
            })), void Yc(ua(ua({}, XX), {}, {
              data: CX(iX.slice(RX))
            }))
          }
          lA.warn(`Beacon of ~${null!=AX?AX:0} bytes was rejected by the browser, falling back to ${RC?"fetch":"XHR"}`), RC ? lc(ua(ua({}, XX), {}, {
            _keepaliveDisabled: !0
          })) : qc(XX)
        } catch (XX) {
          lA.warn("Beacon send failed", XX)
        }
      },
      Dc = (XX, RX, CX, fX) => {
        const aX = "query" === fX ? "POST" === RX ? "sent_at" : "_" : void 0;
        return Uc(CX === WL.GZipJS ? Mc(XX, "compression") : XX, ua(ua({}, aX ? {
          [aX]: Date.now().toString()
        } : {}), CX === WL.GZipJS ? {} : {
          compression: CX
        }))
      },
      Ic = (() => {
        const XX = [];
        return RC && XX.push({
          transport: "fetch",
          method: lc
        }), CC && XX.push({
          transport: "XHR",
          method: qc
        }), (null == tR ? void 0 : tR.sendBeacon) && XX.push({
          transport: "sendBeacon",
          method: Yc
        }), XX
      })();
    let wc = !Zc && -1 === (null == nC ? void 0 : nC.indexOf("MSIE")) && -1 === (null == nC ? void 0 : nC.indexOf("Mozilla"));

    function Hc(XX, RX, CX) {
      var fX, aX, nX;
      CX && (RX = ua(ua({}, RX), {}, {
        callback: XX => CX(XX)
      })), XX.__loaded ? wc ? XX.__request_queue.push(RX) : XX.rateLimiter.isServerRateLimited(RX.batchKey) ? RX.fireCallbackOnDrop && (null === (aX = RX.callback) || void 0 === aX || aX.call(RX, {
        statusCode: 429
      })) : (RX.transport = RX.transport || XX.config.api_transport, RX.headers = ua(ua({}, XX.config.request_headers), RX.headers), RX.compression = "best-available" === RX.compression ? null !== (fX = XX.compression) && void 0 !== fX ? fX : RX.compressionFallback : RX.compression, (zC(XX.config.disable_beacon) ? XX.config.__preview_disable_beacon : XX.config.disable_beacon) && (RX.disableTransport = ["sendBeacon"]), RX.fetchOptions = RX.fetchOptions || XX.config.fetch_options, ((XX, RX) => {
        var CX, fX, aX;
        const nX = ua(ua({}, XX), {}, {
          callback: null != RX ? RX : RX => {
            var CX;
            return null === (CX = XX.callback) || void 0 === CX ? void 0 : CX.call(XX, RX)
          }
        });
        nX.timeout = nX.timeout || 6e4;
        const AX = null !== (CX = nX.transport) && void 0 !== CX ? CX : "fetch";
        "sendBeacon" === AX && zC(nX.compression) && nX.data && (nX.compression = WL.Base64), "POST" === nX.method && nX.data && ("capture-body" === nX.timestampMode ? nX.data = (XX => {
          var RX, CX;
          const fX = (TC(XX) ? XX : [XX]).map((XX => ua(ua({}, XX), XX.timestamp instanceof Date && !isNaN(XX.timestamp.getTime()) ? {
              timestamp: XX.timestamp.toISOString()
            } : {}))),
            aX = fX[0];
          return {
            api_key: null !== (RX = null == aX || null === (CX = aX.properties) || void 0 === CX ? void 0 : CX.token) && void 0 !== RX ? RX : null == aX ? void 0 : aX.token,
            batch: fX,
            sent_at: (new Date).toISOString()
          }
        })(nX.data) : "body" === nX.timestampMode && (nX.data = function(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return TC(XX) ? XX.map((XX => ua(ua({}, XX), {}, {
            sent_at: RX
          }))) : ua(ua({}, XX), {}, {
            sent_at: RX
          })
        }(nX.data))), nX.url = Dc(nX.url, nX.method, nX.compression, nX.timestampMode);
        const oX = Ic.filter((XX => !nX.disableTransport || !XX.transport || !nX.disableTransport.includes(XX.transport))),
          iX = null !== (fX = null === (aX = function(XX, RX) {
            for (let CX = 0; XX.length > CX; CX++)
              if (RX(XX[CX])) return XX[CX]
          }(oX, (XX => XX.transport === AX))) || void 0 === aX ? void 0 : aX.method) && void 0 !== fX ? fX : oX[0].method;
        if (!iX) throw new Error("No available transport method");
        const LX = XX => {
          try {
            iX(XX)
          } catch (XX) {
            var RX;
            vc(XX) ? lA.warn(XX) : lA.error(XX), null === (RX = nX.callback) || void 0 === RX || RX.call(nX, {
              statusCode: 0,
              error: XX
            })
          }
        };
        "sendBeacon" !== AX && !nX.preferSyncCompression && nX.data && nX.compression === WL.GZipJS && aC && "undefined" != typeof Promise && !Vc ? kc(nX).then((XX => {
          LX(XX)
        })).catch((RX => {
          if (zn(RX)) return Vc = !0, void LX(ua(ua({}, nX), {}, {
            compression: void 0,
            url: Dc(XX.url, XX.method, void 0, XX.timestampMode)
          }));
          (XX => {
            if (!XX || "object" != typeof XX) return !1;
            const RX = "name" in XX ? String(XX.name) : "";
            return zn(XX) || RX === un
          })(RX) && (Vc = !0), LX(nX)
        })) : LX(nX)
      })(RX, ((fX, aX) => {
        var nX, AX, oX;
        XX.rateLimiter.checkForLimiting(fX), 400 > fX.statusCode || null === (nX = (AX = XX.config).on_request_error) || void 0 === nX || nX.call(AX, fX), CX ? CX(fX, aX) : null === (oX = RX.callback) || void 0 === oX || oX.call(RX, fX)
      }))) : RX.fireCallbackOnDrop && (null === (nX = RX.callback) || void 0 === nX || nX.call(RX, {
        statusCode: 0
      }))
    }
    var sc = class {
      constructor(XX, RX) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = sC((null == RX ? void 0 : RX.flush_interval_ms) || 3e3, 250, 5e3, lA.createLogger("flush interval"), 3e3), this._sendRequest = XX
      }
      enqueue(XX) {
        this._queue.push(XX), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const XX = this._queue.length > 0 ? this._formatQueue() : {},
          RX = Object.values(XX);
        [...RX.filter((XX => 0 === XX.url.indexOf("/e"))), ...RX.filter((XX => 0 !== XX.url.indexOf("/e")))].map((XX => {
          this._sendRequestSafely(ua(ua({}, XX), {}, {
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
          const XX = this._formatQueue();
          for (const RX in XX) this._sendRequestSafely(XX[RX])
        }
      }
      _sendRequestSafely(XX, RX) {
        try {
          this._sendRequest(XX, RX)
        } catch (XX) {
          lA.error(XX)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const XX = {},
          RX = {};
        IA(this._queue, (CX => {
          var fX;
          const aX = CX,
            nX = ((aX ? aX.batchKey : null) || aX.url) + (aX.batchGroup ? `:${aX.batchGroup}` : "");
          zC(XX[nX]) && (XX[nX] = ua(ua({}, aX), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), RX[nX] = []), null === (fX = XX[nX].data) || void 0 === fX || fX.push(aX.data), aX.callback && RX[nX].push(aX.callback)
        }));
        for (const CX in RX) {
          const fX = RX[CX];
          fX.length && (XX[CX].callback = XX => {
            for (const RX of fX) RX(XX)
          })
        }
        return this._queue = [], XX
      }
    };
    const Oc = ["retriesPerformedSoFar"];
    var gc = class {
        constructor(XX) {
          this._instance = XX, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!zC(gR) && "onLine" in gR.navigator) {
            if (this._areWeOnline = gR.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, rA(gR, "online", this._onlineListener), rA(gR, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(XX, RX) {
          let {
            retriesPerformedSoFar: CX
          } = XX, fX = Vn(XX, Oc);
          VC(CX) && (fX.url = Uc(fX.url, {
            retry_count: CX
          })), Hc(this._instance, RX ? ua(ua({}, fX), {}, {
            transport: RX
          }) : fX, ((XX, RX) => {
            var aX;
            if (200 !== XX.statusCode && (400 > XX.statusCode || XX.statusCode >= 500)) {
              if ((0 === XX.statusCode ? 3 : 10) > (null != CX ? CX : 0)) return void this._enqueue(ua({
                retriesPerformedSoFar: CX
              }, fX), RX);
              0 === XX.statusCode && lA.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=CX?CX:0} retries.`)
            }
            null === (aX = fX.callback) || void 0 === aX || aX.call(fX, XX)
          }))
        }
        _enqueue(XX, RX) {
          const CX = XX.retriesPerformedSoFar || 0;
          XX.retriesPerformedSoFar = CX + 1;
          const fX = Math.max(function(XX) {
              const RX = 3e3 * Math.pow(2, XX),
                CX = RX / 2,
                fX = Math.min(18e5, RX),
                aX = (Math.random() - .5) * (fX - CX);
              return Math.ceil(fX + aX)
            }(CX), null != RX ? RX : 0),
            aX = Date.now() + fX;
          this._queue.push({
            retryAt: aX,
            requestOptions: XX
          });
          let nX = `Enqueued failed request for retry in ${fX}`;
          navigator.onLine || (nX += " (Browser is offline)"), lA.warn(nX), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const XX = Date.now(),
            RX = [],
            CX = this._queue.filter((CX => XX > CX.retryAt || (RX.push(CX), !1)));
          if (this._queue = RX, CX.length > 0)
            for (const {
                requestOptions: fX
              }
              of CX) this.retriableRequest(fX)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, zC(gR) || (this._onlineListener && (gR.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (gR.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: XX
            }
            of this._queue) try {
            this._instance._send_request(ua(ua({}, XX), {}, {
              callback: TC(XX.data) ? void 0 : XX.callback,
              transport: "sendBeacon"
            }))
          } catch (fX) {
            lA.error(fX)
          }
          this._queue = []
        }
      },
      Ec = class {
        constructor(XX) {
          this._instance = XX, this._updateScrollData = () => {
            var XX, RX, CX, fX;
            this._context || (this._context = {});
            const aX = this.scrollElement(),
              nX = this.scrollY(),
              AX = aX ? Math.max(0, aX.scrollHeight - aX.clientHeight) : 0,
              oX = nX + ((null == aX ? void 0 : aX.clientHeight) || 0),
              iX = (null == aX ? void 0 : aX.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(nX), this._context.maxScrollY = Math.max(nX, null !== (XX = this._context.maxScrollY) && void 0 !== XX ? XX : 0), this._context.maxScrollHeight = Math.max(AX, null !== (RX = this._context.maxScrollHeight) && void 0 !== RX ? RX : 0), this._context.lastContentY = oX, this._context.maxContentY = Math.max(oX, null !== (CX = this._context.maxContentY) && void 0 !== CX ? CX : 0), this._context.maxContentHeight = Math.max(iX, null !== (fX = this._context.maxContentHeight) && void 0 !== fX ? fX : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const XX = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), XX
        }
        startMeasuringScrollPosition() {
          rA(gR, "scroll", this._updateScrollData, {
            capture: !0
          }), rA(gR, "scrollend", this._updateScrollData, {
            capture: !0
          }), rA(gR, "resize", this._updateScrollData)
        }
        scrollElement() {
          var XX;
          if (!this._scrollRoot) return null == gR || null === (XX = gR.document) || void 0 === XX ? void 0 : XX.documentElement;
          {
            const XX = TC(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const CX of XX) {
              var RX;
              const XX = null == gR || null === (RX = gR.document) || void 0 === RX ? void 0 : RX.querySelector(CX);
              if (XX) return XX
            }
          }
        }
        _scrollPosition(XX) {
          var RX, CX;
          const fX = "y" === XX ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const XX = this.scrollElement();
            return XX && XX[fX] || 0
          }
          return gR ? "y" === XX ? gR.scrollY || gR.pageYOffset || (null === (RX = gR.document) || void 0 === RX || null === (RX = RX.documentElement) || void 0 === RX ? void 0 : RX.scrollTop) || 0 : gR.scrollX || gR.pageXOffset || (null === (CX = gR.document) || void 0 === CX || null === (CX = CX.documentElement) || void 0 === CX ? void 0 : CX.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const tc = XX => iL(null == XX ? void 0 : XX.config.mask_personal_data_properties, null == XX ? void 0 : XX.config.custom_personal_data_properties, null == XX ? void 0 : XX.config.disable_capture_url_hashes);
    var rc = class {
        constructor(XX, RX, CX, fX) {
          this._onSessionIdCallback = XX => {
            const RX = this._getStored();
            if (RX && RX.sessionId === XX) return;
            const CX = {
              sessionId: XX,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [TR]: CX
            })
          }, this._instance = XX, this._sessionIdManager = RX, this._persistence = CX, this._sessionSourceParamGenerator = fX || tc, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[TR]
        }
        getSetOnceProps() {
          var XX;
          const RX = null === (XX = this._getStored()) || void 0 === XX ? void 0 : XX.props;
          return RX ? "r" in RX ? LL(RX, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: RX.referringDomain,
            $pathname: RX.initialPathName,
            utm_source: RX.utm_source,
            utm_campaign: RX.utm_campaign,
            utm_medium: RX.utm_medium,
            utm_content: RX.utm_content,
            utm_term: RX.utm_term
          } : {}
        }
        getSessionProps() {
          const XX = {};
          return IA(OA(this.getSetOnceProps()), ((RX, CX) => {
            "$current_url" === CX && (CX = "url"), XX[`$session_entry_${GC(CX)}`] = RX
          })), XX
        }
      },
      Xd = class {
        on(XX, RX) {
          return this._events[XX] || (this._events[XX] = []), this._events[XX].push(RX), () => {
            this._events[XX] = this._events[XX].filter((XX => XX !== RX))
          }
        }
        emit(XX, RX) {
          for (const CX of this._events[XX] || []) CX(RX);
          for (const CX of this._events["*"] || []) CX(XX, RX)
        }
        constructor() {
          this._events = {}
        }
      };
    const Rd = YA("[SessionId]"),
      Cd = 864e5;
    var fd = class {
      on(XX, RX) {
        return this._eventEmitter.on(XX, RX)
      }
      constructor(XX, RX, CX) {
        var fX;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new Xd, this._sessionHasBeenIdleTooLong = (XX, RX) => !(!VC(XX) || !VC(RX)) && Math.abs(XX - RX) > this.sessionTimeoutMs, !XX.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === XX.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = XX.config, this._persistence = XX.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = RX || oo, this._windowIdGenerator = CX || oo;
        const aX = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * sC(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, Rd.createLogger("session_idle_timeout_seconds"), 1800), XX.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + aX + "_window_id", this._primary_window_exists_storage_key = "ph_" + aX + "_primary_window_exists", this._canUseSessionStorage()) {
          const XX = Vo._parse(this._window_id_storage_key),
            RX = Vo._parse(this._primary_window_exists_storage_key);
          XX && !RX ? this._windowId = XX : Vo._remove(this._window_id_storage_key), Vo._set(this._primary_window_exists_storage_key, !0)
        }(null === (fX = this._config.bootstrap) || void 0 === fX ? void 0 : fX.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(XX) {
        return zC(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(XX), this._sessionId && XX(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((RX => RX !== XX))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && Vo._is_supported()
      }
      _setWindowId(XX) {
        XX !== this._windowId && (this._windowId = XX, this._canUseSessionStorage() && Vo._set(this._window_id_storage_key, XX))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? Vo._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(XX) {
        const RX = this._lastPersistedActivityTimestamp;
        return !JC(RX) && !JC(XX) && 5e3 > Math.abs(XX - RX)
      }
      _setSessionId(XX, RX, CX) {
        const fX = RX !== this._sessionActivityTimestamp,
          aX = !(XX !== this._sessionId || CX !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = CX, this._sessionActivityTimestamp = RX, this._sessionId = XX, aX && !fX || aX && this._isActivityChangeBelowGranularity(RX) || (this._lastPersistedActivityTimestamp = RX, this._persistence.register({
          [tX]: [RX, XX, CX]
        }))
      }
      _useCrossTabRefreshHardening() {
        var XX;
        const RX = null === (XX = this._config) || void 0 === XX ? void 0 : XX.persistence_save_debounce_ms;
        return VC(RX) && RX > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(tX) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var XX;
        if (JC(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, RX, CX] = this._getSessionId();
        RX === this._sessionId && CX === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [tX]: [this._sessionActivityTimestamp, null !== (XX = this._sessionId) && void 0 !== XX ? XX : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [XX] = this._getSessionId(), RX = VC(XX) ? XX : 0, CX = VC(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(RX, CX)
      }
      _isSessionIdleAfterCrossTabRefresh(XX) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(XX, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const XX = this._persistence.props[tX];
        return TC(XX) && 2 === XX.length && XX.push(XX[0]), XX || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const CX = function(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const CX = (XX => {
              const RX = XX.replace(/-/g, "");
              if (32 !== RX.length) throw new Error("Not a valid UUID");
              if ("7" !== RX[12]) throw new Error("Not a UUIDv7");
              return parseInt(RX.substring(0, 12), 16)
            })(XX);
            return CX > RX + 6e4 ? void Rd.error("Bootstrap sessionID cannot be in the future") : CX
          } catch (XX) {
            return void Rd.error("Invalid sessionID in bootstrap", XX)
          }
        }(XX);
        return !zC(CX) && (RX ? this._pendingBootstrapSession = {
          sessionId: XX,
          sessionStartTimestamp: CX
        } : this._setSessionId(XX, (new Date).getTime(), CX), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && gR && (gR.removeEventListener(IR, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && Vo._remove(this._primary_window_exists_storage_key)
        }, rA(gR, IR, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const fX = RX || (new Date).getTime(),
          aX = this._sessionId;
        if (CX) this._lastCookieSyncTimestamp = fX;
        else if (JC(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > fX || fX - this._lastCookieSyncTimestamp >= 1e3) {
          var nX, AX;
          null === (nX = (AX = this._persistence).syncCookieProperties) || void 0 === nX || nX.call(AX), this._lastCookieSyncTimestamp = fX
        }
        let [, oX, iX] = this._getSessionId();
        const LX = !zC(aX) && oX !== aX,
          cX = this._freshestActivityTimestamp();
        let dX = this._getWindowId();
        const hX = this._pendingBootstrapSession,
          PX = !!hX && (hX.sessionStartTimestamp > fX + 6e4 || fX - hX.sessionStartTimestamp > Cd),
          GX = hX ? PX : VC(iX) && Math.abs(fX - iX) > Cd;
        let NX = !1,
          eX = LX,
          bX = !oX || !!hX;
        const QX = oX;
        let TX = !bX && !XX && this._sessionHasBeenIdleTooLong(fX, cX);
        if (TX && (TX = this._isSessionIdleAfterCrossTabRefresh(fX), TX || Rd.info("cross-tab refresh kept the session alive", {
            sessionId: oX
          }), [, oX, iX] = this._getSessionId(), TX || (bX = !oX || !!hX)), bX || TX || GX) {
          eX = !1;
          const XX = hX && !PX;
          oX = XX ? hX.sessionId : this._sessionIdGenerator(), dX = this._windowIdGenerator(), Rd.info("new session ID assigned", {
            sessionId: oX,
            windowId: dX,
            bootstrapped: !!XX,
            changeReason: {
              noSessionId: bX,
              activityTimeout: TX,
              sessionPastMaximumLength: GX
            }
          }), iX = XX ? hX.sessionStartTimestamp : fX, this._pendingBootstrapSession = void 0, NX = !0
        } else dX || (dX = this._windowIdGenerator(), NX = !0), eX = eX || oX !== QX, eX && (Rd.info("adopted cross-tab session id", {
          sessionId: oX,
          windowId: dX
        }), NX = !0);
        const uX = VC(cX) && XX && !GX ? cX : fX,
          jX = VC(iX) ? iX : (new Date).getTime();
        this._setWindowId(dX), this._setSessionId(oX, uX, jX), XX || this._resetIdleTimer();
        const SX = {
          noSessionId: bX,
          activityTimeout: TX,
          sessionPastMaximumLength: GX,
          crossTabAdoption: eX
        };
        return NX && this._sessionIdChangedHandlers.forEach((XX => XX(oX, dX, SX))), {
          sessionId: oX,
          windowId: dX,
          sessionStartTimestamp: jX,
          changeReason: NX ? SX : void 0,
          lastActivityTimestamp: cX
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const XX = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: XX
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const nd = function(XX, RX) {
      if (!XX) return !1;
      const CX = XX.userAgent;
      if (CX && HC(CX, RX)) return !0;
      try {
        const CX = null == XX ? void 0 : XX.userAgentData;
        if ((null == CX ? void 0 : CX.brands) && CX.brands.some((XX => HC(null == XX ? void 0 : XX.brand, RX)))) return !0
      } catch (XX) {}
      return !!XX.webdriver
    };

    function Ad() {
      return (Ad = DC((function*() {
        const XX = null == tR ? void 0 : tR.userAgentData;
        if (null == XX ? void 0 : XX.getHighEntropyValues) try {
          const RX = yield XX.getHighEntropyValues(["model"]), CX = null == RX ? void 0 : RX.model;
          return WC(CX) && CX.length > 0 ? CX : void 0
        } catch (XX) {
          return void lA.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", XX)
        }
      }))).apply(this, arguments)
    }

    function od(XX, RX) {
      let CX = `$survey_${RX}/${XX.id}`;
      return XX.current_iteration && XX.current_iteration > 0 && (CX = `$survey_${RX}/${XX.id}/${XX.current_iteration}`), CX
    }

    function Ld(XX) {
      var RX;
      return !!(null === (RX = XX.conditions) || void 0 === RX || null === (RX = RX.events) || void 0 === RX || null === (RX = RX.values) || void 0 === RX ? void 0 : RX.length)
    }
    const cd = (XX, RX) => {
        if (!(XX => {
            try {
              new RegExp(XX)
            } catch (XX) {
              return !1
            }
            return !0
          })(RX)) return !1;
        try {
          return new RegExp(RX).test(XX)
        } catch (XX) {
          return !1
        }
      },
      dd = XX => XX.toLowerCase(),
      hd = {
        exact: (XX, RX) => RX.some((RX => XX.some((XX => RX === XX)))),
        is_not: (XX, RX) => RX.every((RX => XX.every((XX => RX !== XX)))),
        regex: (XX, RX) => RX.some((RX => XX.some((XX => cd(RX, XX))))),
        not_regex: (XX, RX) => RX.every((RX => XX.every((XX => !cd(RX, XX))))),
        icontains: (XX, RX) => RX.map(dd).some((RX => XX.map(dd).some((XX => RX.includes(XX))))),
        not_icontains: (XX, RX) => RX.map(dd).every((RX => XX.map(dd).every((XX => !RX.includes(XX))))),
        gt: (XX, RX) => RX.some((RX => {
          const CX = parseFloat(RX);
          return !isNaN(CX) && XX.some((XX => CX > parseFloat(XX)))
        })),
        lt: (XX, RX) => RX.some((RX => {
          const CX = parseFloat(RX);
          return !isNaN(CX) && XX.some((XX => CX < parseFloat(XX)))
        }))
      };

    function Pd(XX, RX) {
      return !XX || Object.entries(XX).every((XX => {
        let [CX, fX] = XX;
        const aX = null == RX ? void 0 : RX[CX];
        if (null == aX) return !1;
        const nX = hd[fX.operator];
        return !!nX && nX(fX.values.map(String), [String(aX)])
      }))
    }

    function Gd(XX, RX, CX) {
      return wi({
        distinct_id: XX,
        userPropertiesToSet: RX,
        userPropertiesToSetOnce: CX
      })
    }
    const Nd = "custom",
      ed = "i.posthog.com",
      bd = /^\/static\//,
      Qd = ["/s/", "/e/", "/i/"];
    var Td = class {
      constructor(XX) {
        this._regionCache = {}, this.instance = XX
      }
      get apiHost() {
        const XX = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === XX ? "https://us.i.posthog.com" : XX
      }
      get flagsApiHost() {
        const XX = this.instance.config.flags_api_host;
        return XX ? XX.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var XX;
        let RX = null === (XX = this.instance.config.ui_host) || void 0 === XX ? void 0 : XX.replace(/\/$/, "");
        return RX || (RX = this.apiHost.replace(`.${ed}`, ".posthog.com")), "https://app.posthog.com" === RX ? "https://us.posthog.com" : RX
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : Nd), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(XX) {
        if (!bd.test(XX)) return;
        const RX = this.instance.config.asset_host;
        return "string" == typeof RX && RX.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(XX) {
        const RX = Hi(XX);
        return RX ? RX.protocol + "//" + RX.host + RX.pathname : void 0
      }
      _prepareEndpoint(XX, RX, CX) {
        if ("ui" === XX) return CX;
        let fX = CX;
        const aX = this.instance.config.rewriteRequestPath;
        if (aX) {
          var nX;
          const XX = (null === (nX = Hi(CX)) || void 0 === nX ? void 0 : nX.href) || CX;
          fX = aX(new URL(XX)).toString()
        }
        if (aX && "api" === XX && Qd.some((XX => 0 === RX.indexOf(XX)))) {
          const XX = this._urlKey(fX);
          if (XX) {
            const RX = this.apiHost;
            let CX = this._ingestionEndpoints;
            (null == CX ? void 0 : CX.apiHost) === RX && CX.rewriteRequestPath === aX || (CX = {
              apiHost: RX,
              rewriteRequestPath: aX,
              urls: new Set
            }, this._ingestionEndpoints = CX), CX.urls.add(XX)
          }
        }
        return fX
      }
      isIngestionEndpoint(XX) {
        const RX = this._ingestionEndpoints,
          CX = this._urlKey(XX);
        return (null == RX ? void 0 : RX.apiHost) === this.apiHost && RX.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!CX && RX.urls.has(CX)
      }
      endpointFor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (RX && (RX = "/" === RX[0] ? RX : `/${RX}`), "ui" === XX) return this._prepareEndpoint(XX, RX, this.uiHost + RX);
        if ("flags" === XX) return this._prepareEndpoint(XX, RX, this.flagsApiHost + RX);
        if ("assets" === XX) {
          const CX = this._staticAssetHostOverride(RX);
          if (CX) return this._prepareEndpoint(XX, RX, `${CX}${RX}`)
        }
        if (this.region === Nd) return this._prepareEndpoint(XX, RX, this.apiHost + RX);
        const CX = ed + RX;
        switch (XX) {
          case "assets":
            return this._prepareEndpoint(XX, RX, `https://${this.region}-assets.${CX}`);
          case "api":
            return this._prepareEndpoint(XX, RX, `https://${this.region}.${CX}`)
        }
      }
    };
    const ud = YA("[Surveys]"),
      jd = XX => {
        try {
          const RX = (XX => ((XX, RX) => `seenSurvey_${function(XX){return XX.current_iteration&&XX.current_iteration>0?`${XX.id}_${XX.current_iteration}`:XX.id}(RX)}`)(0, XX))(XX);
          if (localStorage.getItem(RX)) return;
          localStorage.setItem(RX, "true")
        } catch (XX) {
          ud.error("Failed to persist survey seen state", XX)
        }
      },
      Sd = [pL, VL, BL],
      zd = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: mL
      },
      Wd = YA("[PostHog ExternalIntegrations]"),
      Zd = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var Jd = class {
      constructor(XX) {
        this._instance = XX
      }
      _loadScript(XX, RX) {
        var CX, fX;
        null === (CX = oC.__PosthogExtensions__) || void 0 === CX || null === (fX = CX.loadExternalDependency) || void 0 === fX || fX.call(CX, this._instance, XX, (XX => {
          if (XX) return Wd.error("failed to load script", XX);
          RX()
        }))
      }
      startIfEnabledOrStop() {
        var XX;
        for (const [aX, nX] of Object.entries(null !== (XX = this._instance.config.integrations) && void 0 !== XX ? XX : {})) {
          var RX, CX, fX;
          nX && !(null === (RX = oC.__PosthogExtensions__) || void 0 === RX || null === (RX = RX.integrations) || void 0 === RX ? void 0 : RX[aX]) && this._loadScript(Zd[aX], (() => {
            var XX;
            null === (XX = oC.__PosthogExtensions__) || void 0 === XX || null === (XX = XX.integrations) || void 0 === XX || null === (XX = XX[aX]) || void 0 === XX || XX.start(this._instance)
          })), !nX && (null === (CX = oC.__PosthogExtensions__) || void 0 === CX || null === (CX = CX.integrations) || void 0 === CX ? void 0 : CX[aX]) && (null === (fX = oC.__PosthogExtensions__) || void 0 === fX || null === (fX = fX.integrations) || void 0 === fX || null === (fX = fX[aX]) || void 0 === fX || fX.stop())
        }
      }
    };
    const pd = "autocapture",
      Bd = "featureFlags",
      Vd = "logs",
      Md = "surveys";
    var Ud = class {
        constructor(XX) {
          this._instance = XX
        }
        initialize() {}
        get(XX) {
          const RX = this._instance.persistence;
          if ("string" == typeof XX) return null == RX ? void 0 : RX.get_property(XX);
          const CX = {};
          for (const fX of XX) {
            const XX = null == RX ? void 0 : RX.get_property(fX);
            zC(XX) || (CX[fX] = XX)
          }
          return CX
        }
        set(XX, RX) {
          var CX;
          null === (CX = this._instance.persistence) || void 0 === CX || CX.register("string" == typeof XX ? {
            [XX]: RX
          } : XX)
        }
        remove(XX) {
          var RX;
          null === (RX = this._instance.persistence) || void 0 === RX || RX.unregister(XX)
        }
      },
      Fd = class {
        constructor(XX) {
          this.instance = XX, this._logger = lA, this.kv = new Ud(XX), this.onEvent = XX => KL(this.instance._addCaptureHook(((RX, CX) => {
            if (CX) try {
              XX({
                event: RX,
                properties: CX.properties
              })
            } catch (XX) {
              this._logger.error("Browser extension event listener failed", XX)
            }
          }))), this.onRemoteConfig = XX => {
            const RX = RX => {
                try {
                  XX(RX)
                } catch (XX) {
                  this._logger.error("Browser extension remote config listener failed", XX)
                }
              },
              CX = this.instance._internalEventEmitter.on("extensionsRemoteConfig", RX);
            return this.instance._lastRemoteConfig && RX(this.instance._lastRemoteConfig), KL(CX)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var XX;
          return null !== (XX = this.instance.get_property("$device_id")) && void 0 !== XX ? XX : this.distinctId
        }
        get deviceId() {
          const XX = this.instance.get_property(WX);
          return "string" == typeof XX ? XX : void 0
        }
        get library() {
          return {
            name: nX.LIB_NAME,
            version: nX.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var XX, RX;
          return null !== (XX = null === (RX = this.instance.persistence) || void 0 === RX ? void 0 : RX.get_initial_props()) && void 0 !== XX ? XX : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var XX, RX, CX, fX, aX;
            const nX = null === (XX = this.instance.sessionManager) || void 0 === XX ? void 0 : XX.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (RX = null == nX ? void 0 : nX.sessionId) && void 0 !== RX ? RX : "",
              windowId: null !== (CX = null == nX ? void 0 : nX.windowId) && void 0 !== CX ? CX : "",
              sessionStartTimestamp: null !== (fX = null == nX ? void 0 : nX.sessionStartTimestamp) && void 0 !== fX ? fX : 0,
              lastActivityTimestamp: null !== (aX = null == nX ? void 0 : nX.lastActivityTimestamp) && void 0 !== aX ? aX : 0
            }
          } catch (XX) {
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
          return uC(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(XX) {
          let RX;
          switch (XX) {
            case Bd:
            case "featureFlagsCommon":
              RX = this.instance.featureFlags;
              break;
            case Vd:
              RX = this.instance.logs;
              break;
            case Md:
              RX = this.instance.surveys;
              break;
            case pd:
              RX = this.instance.autocapture
          }
          return RX
        }
        capture(XX, RX, CX) {
          CX ? this.instance.capture(XX, RX, {
            timestamp: CX.timestamp,
            uuid: CX.uuid,
            $set: CX.set,
            $set_once: CX.setOnce
          }) : this.instance.capture(XX, RX)
        }
        registerDynamicEventProperties(XX) {
          return KL(this.instance._registerExtensionEventProperties(XX))
        }
        sendRequest(XX) {
          var RX = this;
          return DC((function*(XX) {
            let CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var fX;
            const aX = null !== (fX = CX.target) && void 0 !== fX ? fX : "api",
              nX = RX.instance.requestRouter.endpointFor(aX, XX),
              AX = "api" === aX && "/i/v1/logs" === XX,
              oX = {
                method: CX.method,
                url: CX.query ? Uc(nX, CX.query) : nX,
                data: CX.body,
                headers: CX.headers,
                timeout: CX.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: CX.transport,
                compression: CX.compression,
                compressionFallback: "flags" === CX.target && "best-available" === CX.compression ? LC.Base64 : void 0,
                timestampMode: CX.sentAt
              };
            return AX && (oX.batchKey = "logs"), "sendBeacon" === CX.transport ? (RX.instance._send_request(oX), {
              statusCode: 202
            }) : new Promise((XX => {
              oX.callback = XX, RX.instance._send_request(oX)
            }))
          })).apply(this, arguments)
        }
      };
    const xd = {};
    let yd = 0;
    const kd = () => {},
      md = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      vd = "Surveys module not available",
      Kd = "sanitize_properties is deprecated. Use before_send instead",
      qd = "Invalid value for property_denylist config: ",
      ld = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      Yd = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      Dd = XX => "$" === XX.charAt(0) && !hC(Yd, XX),
      Id = /^[A-Za-z0-9_-]{1,400}$/,
      wd = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      Hd = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      sd = ["token", "distinct_id", JR],
      Od = "posthog",
      gd = XX => {
        const RX = {};
        return XX && "unset" !== XX ? ("2025-11-30" > XX || (RX.strictMinimumDuration = !0), "2026-05-30" > XX || (RX.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > XX || (RX.streamNetworkBody = !0), "2026-08-30" > XX || (RX.captureJsonLd = !0), RX) : RX
      },
      Ed = XX => {
        var RX;
        return ua({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: tA(null == rR ? void 0 : rR.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: kd,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != XX ? XX : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: XC && WC(null == XC ? void 0 : XC.search) && -1 !== XC.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == gR || null === (RX = gR.location) || void 0 === RX ? void 0 : RX.protocol),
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
          on_request_error(XX) {
            lA.error("Bad HTTP status: " + XX.statusCode + " " + XX.text)
          },
          get_device_id: XX => XX,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: DR,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: kd
        }, (XX => ({
          rageclick: XX && XX >= "2026-05-30" ? {
            content_ignorelist: to,
            ignore_text_selection: !0
          } : !XX || "2025-11-30" > XX || {
            content_ignorelist: !0
          },
          capture_pageview: !XX || "2025-05-24" > XX || "history_change",
          session_recording: gd(XX),
          external_scripts_inject_target: XX && XX >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: XX && XX >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: XX && XX >= "2026-05-30" ? 250 : 0,
          split_storage: !(!XX || "2026-05-30" > XX),
          detect_google_search_app: !(!XX || "2026-05-30" > XX),
          disable_capture_url_hashes: !(!XX || "2026-06-25" > XX),
          cookieWinsOnConflict: !(!XX || "unset" === XX || "2026-08-29" > XX)
        }))(XX))
      },
      td = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      rd = XX => {
        const RX = {};
        for (const [aX, nX] of td) zC(XX[aX]) || (RX[nX] = XX[aX]);
        const CX = wA({}, RX, XX),
          fX = XX.__preview_external_dependency_versioned_paths;
        return zC(fX) || (zC(XX.strict_script_versioning) && (CX.strict_script_versioning = !!fX), WC(fX) && zC(XX.asset_host) && (CX.asset_host = fX)), TC(XX.property_blacklist) && (zC(XX.property_denylist) ? CX.property_denylist = XX.property_blacklist : TC(XX.property_denylist) ? CX.property_denylist = [...XX.property_blacklist, ...XX.property_denylist] : lA.error(qd + XX.property_denylist)), CX
      };
    var Xh = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(XX) {
          lA.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = XX
        }
      },
      Rh = class XX {
        _removeExtension(XX) {
          if (!XX) return;
          const RX = this._extensions.indexOf(XX); - 1 !== RX && this._extensions.splice(RX, 1)
        }
        _replaceExtension(XX, RX) {
          var CX;
          return this._removeExtension(XX), this._extensions.push(RX), null === (CX = RX.initialize) || void 0 === CX || CX.call(RX), RX
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const XX = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!XX && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let RX, CX, fX;
          XX ? (RX = `persistence is set to '${this.config.persistence}'`, CX = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", fX = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (RX = "persistence is disabled (disable_persistence is true)", CX = "on every page load", fX = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${RX} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${CX}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${fX}`)
        }
        _syncCookielessIdentity() {
          const XX = this.persistence;
          if (!XX || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || XX.load(!0);
          const RX = this.get_distinct_id();
          if (!RX || "$posthog_cookieless" === RX) {
            const RX = this.config.get_device_id(oo());
            this.register({
              distinct_id: RX,
              $device_id: RX
            }), XX.set_property(QR, lR)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var XX, RX;
          return null !== (XX = null === (RX = this.featureFlags) || void 0 === RX ? void 0 : RX.hasLoadedFlags) && void 0 !== XX && XX
        }
        get flagsEndpointWasHit() {
          var XX, RX;
          return null !== (XX = null === (RX = this.featureFlags) || void 0 === RX ? void 0 : RX.hasLoadedFlags) && void 0 !== XX && XX
        }
        constructor() {
          var RX;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new Xh, this._personProcessingSetOncePropertiesSent = !1, this.version = nX.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new Xd, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = Ed(), this.SentryIntegration = yi, this.sentryIntegration = XX => function(XX, RX) {
            const CX = xi(XX, RX);
            return {
              name: Fi,
              processEvent: XX => CX(XX)
            }
          }(this, XX), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new Ec(this), this.pageViewManager = new ki(this), this.rateLimiter = new IL(this), this.requestRouter = new Td(this), this.consent = new Mo(this), this.externalIntegrations = new Jd(this);
          const CX = null !== (RX = XX.__defaultExtensionClasses) && void 0 !== RX ? RX : {};
          this.featureFlags = CX.featureFlags && new CX.featureFlags(this), this.toolbar = CX.toolbar && new CX.toolbar(this), this.surveys = CX.surveys && new CX.surveys(this), this.conversations = CX.conversations && new CX.conversations(this), this.logs = CX.logs && new CX.logs(this), this.metrics = CX.metrics && new CX.metrics(this), this.experiments = CX.experiments && new CX.experiments(this), this.exceptions = CX.exceptions && new CX.exceptions(this), this.people = {
            set: (XX, RX, CX) => {
              const fX = WC(XX) ? {
                [XX]: RX
              } : XX;
              this.setPersonProperties(fX), null == CX || CX({})
            },
            set_once: (XX, RX, CX) => {
              const fX = WC(XX) ? {
                [XX]: RX
              } : XX;
              this.setPersonProperties(void 0, fX), null == CX || CX({})
            }
          }, this.on("eventCaptured", (XX => lA.info(`send "${null==XX?void 0:XX.event}"`, XX)))
        }
        init(RX, CX, fX) {
          if (fX && fX !== Od) {
            var aX;
            const nX = null !== (aX = xd[fX]) && void 0 !== aX ? aX : new XX;
            return nX._init(RX, CX, fX), xd[fX] = nX, xd[Od][fX] = nX, nX
          }
          return this._init(RX, CX, fX)
        }
        _init(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            CX = arguments.length > 2 ? arguments[2] : void 0;
          var fX, aX, AX;
          const oX = WC(XX) ? XX.trim() : "";
          if (!oX) return lA.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var iX;
          if (this.__loaded) return oX !== (null === (iX = this.config) || void 0 === iX ? void 0 : iX.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${oX}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = Ed(RX.defaults), RX.debug = this._checkLocalStorageForDebug(RX.debug), this._originalUserConfig = RX, this._triggered_notifs = [], RX.person_profiles ? this._initialPersonProfilesConfig = RX.person_profiles : RX.process_person && (this._initialPersonProfilesConfig = RX.process_person);
          const LX = Ed(RX.defaults),
            cX = rd(RX),
            dX = wA({}, LX, cX, {
              name: CX,
              token: oX
            });
          jC(LX.rageclick) && jC(cX.rageclick) && (dX.rageclick = wA({}, LX.rageclick, cX.rageclick)), jC(LX.session_recording) && jC(cX.session_recording) && (dX.session_recording = wA({}, LX.session_recording, cX.session_recording)), this.set_config(dX), this.config.on_xhr_error && lA.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = RX.disable_compression ? void 0 : WL.GZipJS;
          const hX = this._is_persistence_disabled(),
            PX = !this._inCookielessMode();
          if (this.persistence = new zL(this.config, hX, !0, PX), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new zL(ua(ua({}, this.config), {}, {
              persistence: "sessionStorage"
            }), hX, !1, PX), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !hX && Vo._is_supported()) {
            const XX = Vo._parse(this._sessionRegisteredPropertiesStorageKey);
            TC(XX) && XX.forEach((XX => {
              WC(XX) && this._sessionRegisteredPropKeys.add(XX)
            }))
          } else Vo._remove(this._sessionRegisteredPropertiesStorageKey);
          const GX = ua({}, this.persistence.props),
            NX = ua({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new sc(((XX, RX) => this._send_retriable_request(XX, RX)), this.config.request_queue_config), this._retryQueue = new gc(this), this.__request_queue = [];
          const eX = this._inCookielessMode();
          eX || (this.sessionManager = new fd(this), this.sessionPropsManager = new rc(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((XX, RX, CX) => {
            ((null == CX ? void 0 : CX.activityTimeout) || (null == CX ? void 0 : CX.sessionPastMaximumLength) || (null == CX ? void 0 : CX.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (lA.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(eX)
          }), 0)) : (lA.info("Initializing extensions synchronously"), this._initExtensions(eX)), nX.DEBUG = nX.DEBUG || this.config.debug, nX.DEBUG && lA.info("Starting in debug mode", {
            this: this,
            config: RX,
            thisC: ua({}, this.config),
            p: GX,
            s: NX
          }), this.config.identity_distinct_id && !(null === (fX = RX.bootstrap) || void 0 === fX ? void 0 : fX.distinctID) && (RX.bootstrap = ua(ua({}, RX.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const bX = null === (aX = RX.bootstrap) || void 0 === aX ? void 0 : aX.distinctID;
          if (this._hasStableInitialDistinctId = !!bX && !ZC(bX), null === (AX = RX.bootstrap) || void 0 === AX ? void 0 : AX.distinctID) {
            const XX = RX.bootstrap.distinctID,
              CX = this.get_distinct_id(),
              fX = this.persistence.get_property(QR);
            if (RX.bootstrap.isIdentifiedID && null != CX && CX !== XX && "anonymous" === fX) this.identify(XX);
            else if (RX.bootstrap.isIdentifiedID && null != CX && CX !== XX && "identified" === fX) lA.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const CX = this.config.get_device_id(oo()),
                fX = RX.bootstrap.isIdentifiedID ? CX : XX;
              this.persistence.set_property(QR, RX.bootstrap.isIdentifiedID ? YR : lR), this.register({
                distinct_id: XX,
                $device_id: fX
              })
            }
          }
          if (eX) this.register_once({
            distinct_id: ZR,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const XX = this.config.get_device_id(oo());
            this.register_once({
              distinct_id: XX,
              $device_id: XX
            }, ""), this.persistence.set_property(QR, lR)
          }
          return rA(gR, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), rA(gR, "pageshow", (() => {
            var XX;
            this._isPageUnloading = !1, this._isShutdown || null === (XX = this._retryQueue) || void 0 === XX || XX.resume()
          })), RX.segment ? Ui(this, (() => this._loaded())) : this._loaded(), uC(this.config._onCapture) && this.config._onCapture !== kd && (lA.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (XX => this.config._onCapture(XX.event, XX)))), this.config.ip && lA.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return Ad.apply(this, arguments)
          }().then((XX => {
            XX && this.register({
              [ZX]: XX
            })
          })).catch(kd), this
        }
        _isSharedExtension(XX) {
          const RX = XX;
          return WC(RX.name) && uC(RX.setup)
        }
        _enrollExtension(XX, RX) {
          var CX = this;
          this._isSharedExtension(XX) ? RX.push(DC((function*() {
            try {
              yield XX.setup(CX._getBrowserClientAdapter())
            } catch (CX) {
              lA.error(`Failed to set up extension "${XX.name}"`, CX);
              try {
                var RX;
                yield null === (RX = XX.dispose) || void 0 === RX ? void 0 : RX.call(XX)
              } catch (RX) {
                lA.error(`Failed to dispose extension "${XX.name}"`, RX)
              }
            }
          }))) : this._extensions.push(XX)
        }
        _enrollFeatureFlags() {
          var RX, CX, fX, aX = this;
          const nX = null !== (RX = null === (CX = this.config.__extensionClasses) || void 0 === CX ? void 0 : CX.featureFlags) && void 0 !== RX ? RX : null === (fX = XX.__defaultExtensionClasses) || void 0 === fX ? void 0 : fX.featureFlags;
          var AX, oX, iX;
          if (nX)
            if (this.featureFlags && this.featureFlags instanceof nX || (null === (AX = this._featureFlagsReloadingUnsubscribe) || void 0 === AX || AX.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new nX(this)), uC(this.featureFlags.onReloading) && uC(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const XX = this.featureFlags;
                DC((function*() {
                  try {
                    yield XX.setup(aX._getBrowserClientAdapter())
                  } catch (RX) {
                    lA.error("Failed to set up feature flags", RX);
                    const fX = aX._featureFlagsReloadingUnsubscribe;
                    aX._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == fX || fX()
                    } catch (XX) {
                      lA.error("Failed to unsubscribe feature flag reloading", XX)
                    }
                    try {
                      yield XX.dispose()
                    } catch (XX) {
                      lA.error("Failed to dispose feature flags", XX)
                    }
                  }
                }))()
              }
            } else null === (oX = (iX = this.featureFlags).initialize) || void 0 === oX || oX.call(iX)
        }
        _initExtensions(RX) {
          const CX = performance.now(),
            fX = ua(ua({}, XX.__defaultExtensionClasses), this.config.__extensionClasses),
            aX = [];
          var nX, AX, oX, iX, LX, cX, dX, hX;
          fX.exceptions && this._extensions.push(this.exceptions = null !== (nX = this.exceptions) && void 0 !== nX ? nX : new fX.exceptions(this)), fX.historyAutocapture && this._extensions.push(this.historyAutocapture = new fX.historyAutocapture(this)), fX.tracingHeaders && this._extensions.push(this.tracingHeaders = new fX.tracingHeaders(this)), fX.siteApps && this._extensions.push(this.siteApps = new fX.siteApps(this)), fX.sessionRecording && !RX && this._extensions.push(this.sessionRecording = new fX.sessionRecording(this)), this.config.disable_scroll_properties || aX.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), fX.autocapture && this._enrollExtension(this.autocapture = new fX.autocapture(this), aX), fX.surveys && this._enrollExtension(this.surveys = null !== (AX = this.surveys) && void 0 !== AX ? AX : new fX.surveys(this), aX), fX.logs && this._enrollExtension(this.logs = null !== (oX = this.logs) && void 0 !== oX ? oX : new fX.logs(this), aX), fX.metrics && this._extensions.push(this.metrics = null !== (iX = this.metrics) && void 0 !== iX ? iX : new fX.metrics(this)), fX.conversations && this._extensions.push(this.conversations = null !== (LX = this.conversations) && void 0 !== LX ? LX : new fX.conversations(this)), fX.productTours && this._extensions.push(this.productTours = new fX.productTours(this)), fX.heatmaps && this._extensions.push(this.heatmaps = new fX.heatmaps(this)), fX.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new fX.webVitalsAutocapture(this)), fX.exceptionObserver && this._extensions.push(this.exceptionObserver = new fX.exceptionObserver(this)), fX.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new fX.deadClicksAutocapture(this, Bi)), fX.toolbar && this._extensions.push(this.toolbar = null !== (cX = this.toolbar) && void 0 !== cX ? cX : new fX.toolbar(this)), fX.experiments && this._extensions.push(this.experiments = null !== (dX = this.experiments) && void 0 !== dX ? dX : new fX.experiments(this)), fX.webMCP && this._extensions.push(this.webMCP = null !== (hX = this.webMCP) && void 0 !== hX ? hX : new fX.webMCP(this)), this._extensions.forEach((XX => {
            XX.initialize && aX.push((() => {
              var RX;
              null === (RX = XX.initialize) || void 0 === RX || RX.call(XX)
            }))
          })), aX.push((() => {
            if (this._pendingRemoteConfig) {
              const XX = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((RX => {
                var CX;
                return null === (CX = RX.onRemoteConfig) || void 0 === CX ? void 0 : CX.call(RX, XX)
              }))
            }
          })), this._processInitTaskQueue(aX, CX)
        }
        _processInitTaskQueue(XX, RX) {
          for (; XX.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - RX >= 30 && XX.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(XX, RX)
            }), 0));
            const CX = XX.shift();
            if (CX) try {
              CX()
            } catch (XX) {
              lA.error("Error initializing extension:", XX)
            }
          }
          const CX = Math.round(performance.now() - RX);
          this.register_for_session({
            [pR]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [BR]: CX
          }), this.config.__preview_deferred_init_extensions && lA.info(`PostHog extensions initialized (${CX}ms)`)
        }
        _onRemoteConfig(XX) {
          if (!rR || !rR.body) return lA.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(XX)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = XX), this._lastRemoteConfig = XX, this.compression = void 0, XX.ok) {
            var RX;
            const CX = XX.config;
            CX.supportedCompression && !this.config.disable_compression && (this.compression = hC(CX.supportedCompression, WL.GZipJS) ? WL.GZipJS : hC(CX.supportedCompression, WL.Base64) ? WL.Base64 : void 0), (null === (RX = CX.analytics) || void 0 === RX ? void 0 : RX.endpoint) && (this.analyticsDefaultEndpoint = CX.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : DR
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", XX), this._extensions.forEach((RX => {
            var CX;
            return null === (CX = RX.onRemoteConfig) || void 0 === CX ? void 0 : CX.call(RX, XX)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (XX) {
            lA.critical("`loaded` function failed", XX)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == XC ? void 0 : XC.hostname)) {
            const XX = XC.hostname,
              RX = this.config.internal_or_test_user_hostname;
            ("string" == typeof RX ? XX === RX : RX.test(XX)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new HL(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var XX;
          this.is_capturing() && this.config.request_batching && (null === (XX = this._requestQueue) || void 0 === XX || XX.enable())
        }
        _dom_loaded() {
          this.is_capturing() && DA(this.__request_queue, (XX => this._send_retriable_request(XX))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var XX, RX, CX, fX, aX, nX;
          this._isPageUnloading = !0, null === (XX = this.surveys) || void 0 === XX || null === (RX = XX.handlePageUnload) || void 0 === RX || RX.call(XX), null === (CX = this.metrics) || void 0 === CX || CX.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(HR), null === (fX = this.logs) || void 0 === fX || fX.flushLogs("sendBeacon"), null === (aX = this._requestQueue) || void 0 === aX || aX.unload(), null === (nX = this._retryQueue) || void 0 === nX || nX.unload()) : this._shouldCapturePageleave() && this.capture(HR, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(XX) {
          Hc(this, XX)
        }
        _send_retriable_request(XX, RX) {
          this._retryQueue ? this._retryQueue.retriableRequest(XX, RX) : this._send_request(RX ? ua(ua({}, XX), {}, {
            transport: RX
          }) : XX)
        }
        _execute_array(XX) {
          yd++;
          try {
            let RX;
            const CX = [],
              fX = [],
              aX = [];
            DA(XX, (XX => {
              if (XX)
                if (RX = XX[0], TC(RX)) aX.push(XX);
                else if (uC(XX)) try {
                XX.call(this)
              } catch (RX) {
                lA.error("Error executing queued PostHog call", XX, RX)
              } else TC(XX) && "alias" === RX ? CX.push(XX) : TC(XX) && -1 !== RX.indexOf("capture") && uC(this[RX]) ? aX.push(XX) : fX.push(XX)
            }));
            const nX = function(XX, RX) {
              DA(XX, (function(XX) {
                try {
                  if (TC(XX[0])) {
                    let CX = RX;
                    IA(XX, (function(XX) {
                      CX = CX[XX[0]].apply(CX, XX.slice(1))
                    }))
                  } else RX[XX[0]].apply(RX, XX.slice(1))
                } catch (RX) {
                  lA.error("Error executing queued PostHog call", XX, RX)
                }
              }))
            };
            nX(CX, this), nX(fX, this), nX(aX, this)
          } finally {
            yd--
          }
        }
        push(RX) {
          if (yd > 0 && TC(RX) && WC(RX[0])) {
            const CX = XX.prototype[RX[0]];
            uC(CX) && CX.apply(this, RX.slice(1))
          } else this._execute_array([RX])
        }
        get _facebookClickIdChannel() {
          return {
            property: BX,
            persistenceKey: VX,
            cookieName: "_fbc",
            pattern: wd,
            register: (XX, RX) => {
              var CX;
              return null === (CX = this.persistence) || void 0 === CX ? void 0 : CX.register({
                [VX]: {
                  value: XX,
                  delivered: RX
                }
              })
            },
            unregister: () => {
              var XX;
              return null === (XX = this.persistence) || void 0 === XX ? void 0 : XX.unregister(VX)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: MX,
            persistenceKey: UX,
            cookieName: "_fbp",
            pattern: Hd,
            register: (XX, RX) => {
              var CX;
              return null === (CX = this.persistence) || void 0 === CX ? void 0 : CX.register({
                [UX]: {
                  value: XX,
                  delivered: RX
                }
              })
            },
            unregister: () => {
              var XX;
              return null === (XX = this.persistence) || void 0 === XX ? void 0 : XX.unregister(UX)
            }
          }
        }
        _getPersistedMetaIdentifier(XX) {
          var RX;
          const CX = null === (RX = this.persistence) || void 0 === RX ? void 0 : RX.get_property(XX.persistenceKey);
          return WC(CX) && XX.pattern.test(CX) ? {
            value: CX,
            delivered: !1
          } : jC(CX) && WC(CX.value) && XX.pattern.test(CX.value) ? {
            value: CX.value,
            delivered: !0 === CX.delivered
          } : void 0
        }
        _storeMetaIdentifier(XX, RX, CX) {
          return RX === (null == CX ? void 0 : CX.value) ? {
            value: RX,
            pending: !CX.delivered
          } : (XX.register(RX, !1), {
            value: RX,
            pending: !0
          })
        }
        _readMetaCookie(XX) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const RX = Ro(XX.cookieName);
          return WC(RX) && XX.pattern.test(RX) ? RX : void 0
        }
        _updateFacebookClickId(XX, RX, CX, fX) {
          if (!this.persistence) return;
          const aX = this._facebookClickIdChannel;
          this.persistence.refreshKey(aX.persistenceKey);
          const nX = this._getPersistedMetaIdentifier(aX);
          if (fX) return void aX.unregister();
          if (CX) return WC(RX) && wd.test(RX) ? this._storeMetaIdentifier(aX, RX, nX) : void aX.unregister();
          const AX = WC(XX) && Id.test(XX) ? XX : void 0,
            oX = this._readMetaCookie(aX);
          return oX && ((XX, RX, CX) => {
            const fX = XX.split(".");
            if (RX) return fX[3] === RX;
            if (!CX) return !0;
            const aX = CX.value.split(".");
            return fX[3] === aX[3] || Number(fX[2]) > Number(aX[2])
          })(oX, AX, nX) ? this._storeMetaIdentifier(aX, oX, nX) : AX ? (null == nX ? void 0 : nX.value.split(".")[3]) === AX ? {
            value: nX.value,
            pending: !nX.delivered
          } : this._storeMetaIdentifier(aX, `fb.1.${Date.now()}.${AX}`, nX) : nX ? {
            value: nX.value,
            pending: !nX.delivered
          } : void 0
        }
        _updateFacebookBrowserId(XX, RX, CX) {
          if (!this.persistence) return;
          const fX = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(fX.persistenceKey);
          const aX = this._getPersistedMetaIdentifier(fX);
          if (CX) return void fX.unregister();
          if (RX) return WC(XX) && Hd.test(XX) ? this._storeMetaIdentifier(fX, XX, aX) : void fX.unregister();
          const nX = this._readMetaCookie(fX);
          return nX ? this._storeMetaIdentifier(fX, nX, aX) : aX ? {
            value: aX.value,
            pending: !aX.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(XX, RX) {
          if (!this.persistence) return;
          this.persistence.refreshKey(XX.persistenceKey);
          const CX = this._getPersistedMetaIdentifier(XX);
          (null == CX ? void 0 : CX.value) !== RX || CX.delivered || XX.register(RX, !0)
        }
        capture(XX, RX, CX) {
          var fX, aX;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void lA.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (zC(XX) || !WC(XX)) return void lA.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === XX && this._inCookielessMode()) return;
          const nX = !this.config.opt_out_useragent_filter && this._is_bot();
          if (nX && !this.config.__preview_capture_bot_pageviews) return;
          const AX = (null == CX ? void 0 : CX.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == AX ? void 0 : AX.isRateLimited) return void lA.critical("This capture call is ignored due to client rate limiting.");
          let oX;
          (null == RX ? void 0 : RX.$current_url) && !WC(null == RX ? void 0 : RX.$current_url) && (lA.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == RX || delete RX.$current_url), "$exception" !== XX || (null == CX ? void 0 : CX._originatedFromCaptureException) || lA.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (oX = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const iX = new Date,
            LX = (null == CX ? void 0 : CX.timestamp) || iX,
            cX = ca(null == CX ? void 0 : CX.uuid, oo);
          let dX = {
            uuid: cX,
            event: XX,
            properties: this.calculateEventProperties(XX, RX || {}, LX, cX)
          };
          "$pageview" === XX && this.config.__preview_capture_bot_pageviews && nX && (dX.event = "$bot_pageview", dX.properties.$browser_type = "bot"), AX && (dX.properties.$lib_rate_limit_remaining_tokens = AX.remainingTokens);
          const hX = "$feature_flag_called" === XX && !1 === dX.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == CX ? void 0 : CX.$set) && !hX && (dX.$set = null == CX ? void 0 : CX.$set);
          const PX = jC(null == RX ? void 0 : RX.$set) ? RX.$set : void 0,
            GX = TC(null == RX ? void 0 : RX.$unset) ? RX.$unset : [],
            NX = (null == CX ? void 0 : CX.$unset) || [],
            eX = XX => {
              var RX;
              const fX = !!(null == CX ? void 0 : CX.$set) && XX in CX.$set;
              return {
                hasProvided: fX || !!PX && XX in PX,
                provided: fX ? null == CX || null === (RX = CX.$set) || void 0 === RX ? void 0 : RX[XX] : null == PX ? void 0 : PX[XX],
                unset: -1 !== GX.indexOf(XX) || -1 !== NX.indexOf(XX)
              }
            },
            bX = eX(BX),
            QX = eX(MX),
            TX = [{
              channel: this._facebookClickIdChannel,
              hasProvided: bX.hasProvided,
              update: this._updateFacebookClickId(null == oX ? void 0 : oX.fbclid, bX.provided, bX.hasProvided, bX.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: QX.hasProvided,
              update: this._updateFacebookBrowserId(QX.provided, QX.hasProvided, QX.unset)
            }];
          for (const {
              channel: BX,
              hasProvided: MX,
              update: UX
            }
            of TX) UX && !0 === dX.properties.$process_person_profile && UX.pending && !MX && !hX && (dX.$set = ua({
            [BX.property]: UX.value
          }, dX.$set));
          const uX = null == CX ? void 0 : CX.$unset;
          uX && (dX.$unset = uX);
          const jX = hX ? void 0 : this._calculate_set_once_properties(null == CX ? void 0 : CX.$set_once, XX !== OR, XX === sR);
          if (jX && (dX.$set_once = jX), (null == CX ? void 0 : CX._noTruncate) || (SX = this.config.properties_string_max_length, dX = function(XX, RX) {
              const CX = new Set;
              return function XX(fX, aX) {
                if (fX !== Object(fX)) return RX ? RX(fX) : fX;
                if (CX.has(fX)) return;
                let nX;
                if (CX.add(fX), TC(fX)) nX = [], DA(fX, (RX => {
                  nX.push(XX(RX))
                }));
                else {
                  const RX = {};
                  IA(kC(fX) ? gA(fX) : fX, ((fX, aX) => {
                    CX.has(fX) || (RX[aX] = XX(fX, aX))
                  })), nX = RX
                }
                return nX
              }(XX)
            }(dX, (XX => WC(XX) ? XX.slice(0, SX) : XX))), dX.timestamp = LX, zC(null == CX ? void 0 : CX.timestamp) || (dX.properties.$event_time_override_provided = !0, dX.properties.$event_time_override_system_time = iX), hX && (dX.properties = function(XX) {
              let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const CX = {},
                fX = RX => {
                  void 0 !== XX[RX] && (CX[RX] = XX[RX])
                };
              return Tn.forEach(fX), RX.forEach(fX), CX
            }(dX.properties, sd)), XX === UL || XX === FL) {
            const CX = null == RX ? void 0 : RX[xL],
              fX = null == RX ? void 0 : RX[yL];
            jd({
              id: CX,
              current_iteration: fX
            }), dX.$set = ua(ua({}, dX.$set), {}, {
              [od({
                id: CX,
                current_iteration: fX
              }, XX === FL ? "responded" : "dismissed")]: !0
            })
          } else XX === ML && (dX.$set = ua(ua({}, dX.$set), {}, {
            [kL]: (new Date).toISOString()
          }));
          var SX;
          if (XX === qL) {
            const XX = null == RX ? void 0 : RX[YL];
            XX && (dX.$set = ua(ua({}, dX.$set), {}, {
              [`${lL}/${XX}`]: (new Date).toISOString()
            }))
          }
          const zX = ua(ua({}, dX.properties.$set), dX.$set);
          if (SC(zX) || this.setPersonPropertiesForFlags(zX), !pC(this.config.before_send)) {
            const XX = this._runBeforeSend(dX);
            if (!XX) return;
            dX = XX, dX.uuid = ca(dX.uuid, oo)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && Dd(XX) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const WX = TX.filter((XX => {
            let {
              channel: RX,
              update: CX
            } = XX;
            var fX, aX, nX;
            const AX = null !== (fX = null === (aX = dX.$set) || void 0 === aX ? void 0 : aX[RX.property]) && void 0 !== fX ? fX : jC(null === (nX = dX.properties) || void 0 === nX ? void 0 : nX.$set) ? dX.properties.$set[RX.property] : void 0;
            return (null == CX ? void 0 : CX.pending) && AX === CX.value
          }));
          this._internalEventEmitter.emit("eventCaptured", dX);
          const ZX = null !== (fX = null == CX ? void 0 : CX._url) && void 0 !== fX ? fX : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            JX = "recordings" === (null == CX ? void 0 : CX._batchKey) || /\/s\/(?:\?|$)/.test(ZX),
            pX = ua(ua(ua({
              method: "POST",
              url: ZX,
              data: dX,
              compression: "best-available",
              preferSyncCompression: null == CX ? void 0 : CX.send_instantly,
              timestampMode: JX ? "body" : "capture-body",
              batchKey: null == CX ? void 0 : CX._batchKey
            }, JX && (null === (aX = dX.properties) || void 0 === aX ? void 0 : aX.$session_id) ? {
              batchGroup: dX.properties.$session_id + (dX.properties.$window_id ? `-${dX.properties.$window_id}` : "")
            } : {}), (null == CX ? void 0 : CX.transport) ? {
              transport: CX.transport
            } : {}), WX.length ? {
              fireCallbackOnDrop: !0,
              callback: XX => {
                if (XX.statusCode >= 200 && 300 > XX.statusCode)
                  for (const {
                      channel: RX,
                      update: CX
                    }
                    of WX) this._markMetaIdentifierDelivered(RX, CX.value)
              }
            } : {});
          if (!this.config.request_batching || CX && !(null == CX ? void 0 : CX._batchKey) || (null == CX ? void 0 : CX.send_instantly)) {
            var VX;
            let XX;
            !pX.transport && !pX.callback && SC(null !== (VX = this.config.request_headers) && void 0 !== VX ? VX : {}) && this._isPageUnloading && (XX = "sendBeacon"), this._send_retriable_request(pX, XX)
          } else this._requestQueue.enqueue(pX);
          return dX
        }
        _addCaptureHook(XX) {
          return this.on("eventCaptured", (RX => XX(RX.event, RX)))
        }
        getExtension(XX) {
          var RX;
          return null === (RX = this._browserClientAdapter) || void 0 === RX ? void 0 : RX.getExtension(XX)
        }
        _getBrowserClientAdapter() {
          var XX;
          return null !== (XX = this._browserClientAdapter) && void 0 !== XX ? XX : this._browserClientAdapter = new Fd(this)
        }
        _registerExtensionEventProperties(XX) {
          this._extensionEventPropertyProducers.push(XX);
          let RX = !0;
          return () => {
            if (!RX) return;
            RX = !1;
            const CX = this._extensionEventPropertyProducers.indexOf(XX); - 1 !== CX && this._extensionEventPropertyProducers.splice(CX, 1)
          }
        }
        _processCookieIdentityChange() {
          let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var RX, CX, fX;
          return !!(null === (RX = this.persistence) || void 0 === RX ? void 0 : RX.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (fX = this.sessionPersistence) || void 0 === fX || fX.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (CX = this.featureFlags) || void 0 === CX || CX.reset(), XX && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(XX, RX, CX, fX, nX) {
          if (CX = CX || new Date, !this.persistence || !this.sessionPersistence) return RX;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const AX = nX ? void 0 : this.persistence.remove_event_timer(XX);
          let oX = ua({}, RX);
          if (oX.token = this.config.token, oX.$config_defaults = this.config.defaults, this._inCookielessMode() && (oX[JR] = !0), "$snapshot" === XX) {
            const XX = ua(ua({}, this.persistence.properties()), this.sessionPersistence.properties());
            return oX.distinct_id = XX.distinct_id, (!WC(oX.distinct_id) && !BC(oX.distinct_id) || ZC(oX.distinct_id)) && lA.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), oX
          }
          const iX = function(XX, RX, CX) {
            let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var nX, AX, oX, iX;
            if (!nC) return {};
            const LX = XX ? [...Ei, ...RX || []] : [],
              [cX, dX] = tf(nC),
              [hX, PX] = function(XX) {
                for (let RX = 0; Ca.length > RX; RX++) {
                  const [CX, fX, aX] = Ca[RX], nX = XX.match(CX);
                  if (nX) {
                    const RX = aX && XX.match(aX) || nX;
                    return [fX, (null == RX ? void 0 : RX[1]) || ""]
                  }
                }
                return ["", ""]
              }(nC),
              GX = function() {
                const XX = "u" > typeof navigator ? navigator : void 0;
                return (null == XX ? void 0 : XX.brave) ? {
                  brave: !0
                } : {}
              }(),
              NX = {};
            zC(CX) || (NX.detectGoogleSearchApp = CX);
            const eX = {},
              bX = null === (nX = navigator) || void 0 === nX || null === (nX = nX.userAgentData) || void 0 === nX ? void 0 : nX.platform,
              QX = null === (AX = navigator) || void 0 === AX ? void 0 : AX.maxTouchPoints,
              TX = null == gR || null === (oX = gR.screen) || void 0 === oX ? void 0 : oX.width,
              uX = null == gR || null === (iX = gR.screen) || void 0 === iX ? void 0 : iX.height,
              jX = null == gR ? void 0 : gR.devicePixelRatio;
            zC(bX) || (eX.userAgentDataPlatform = bX), zC(QX) || (eX.maxTouchPoints = QX), zC(TX) || (eX.screenWidth = TX), zC(uX) || (eX.screenHeight = uX), zC(jX) || (eX.devicePixelRatio = jX);
            const SX = wA(OA({
              $os: cX,
              $os_version: dX,
              $browser: sf(nC, navigator.vendor, GX, NX),
              $webview_app: hX,
              $webview_app_version: PX,
              $device: rf(nC),
              $device_type: Xa(nC, eX),
              $timezone: li(),
              $timezone_offset: cL()
            }), {
              $current_url: Oi(fX ? ha(null == XC ? void 0 : XC.href) : null == XC ? void 0 : XC.href, LX, ri),
              $host: null == XC ? void 0 : XC.host,
              $pathname: null == XC ? void 0 : XC.pathname,
              $raw_user_agent: nC.length > 1e3 ? nC.substring(0, 997) + "..." : nC,
              $browser_version: gf(nC, navigator.vendor, GX, NX),
              $browser_language: aL(),
              $browser_language_prefix: nL(),
              $screen_height: null == gR ? void 0 : gR.screen.height,
              $screen_width: null == gR ? void 0 : gR.screen.width,
              $viewport_height: null == gR ? void 0 : gR.innerHeight,
              $viewport_width: null == gR ? void 0 : gR.innerWidth,
              $lib: aX.LIB_NAME,
              $lib_version: aX.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return aX.SDK_DIST_CHANNEL && (SX.$sdk_dist_channel = aX.SDK_DIST_CHANNEL), SX
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: XX,
              windowId: RX
            } = this.sessionManager.checkAndGetSessionAndWindowId(nX, CX.getTime(), !0);
            oX.$session_id = XX, oX.$window_id = RX
          }
          this.sessionPropsManager && wA(oX, this.sessionPropsManager.getSessionProps());
          try {
            var LX;
            if (this.sessionRecording) {
              const RX = this.sessionRecording.sdkDebugProperties,
                CX = !this._replayDebugPropertiesPaused && Dd(XX);
              for (const XX in RX)(CX || hC(ld, XX)) && (oX[XX] = RX[XX])
            }
            oX.$sdk_debug_retry_queue_size = null === (LX = this._retryQueue) || void 0 === LX ? void 0 : LX.length
          } catch (XX) {
            oX.$sdk_debug_error_capturing_properties = String(XX)
          }
          let cX;
          if (this.requestRouter.region === Nd && (oX.$lib_custom_api_host = this.config.api_host), cX = "$pageview" !== XX || nX ? "$pageleave" !== XX || nX ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(CX) : this.pageViewManager.doPageView(CX, fX), oX = wA(oX, cX), "$pageview" === XX && rR && (oX.title = rR.title), !zC(AX)) {
            const XX = CX.getTime() - AX;
            oX.$duration = parseFloat((XX / 1e3).toFixed(3))
          }
          nC && this.config.opt_out_useragent_filter && (oX.$browser_type = this._is_bot() ? "bot" : "browser");
          const dX = this.persistence.properties(),
            hX = this.sessionPersistence.properties(),
            PX = oX.$groups,
            GX = dX.$groups;
          jC(PX) && !SC(PX) && (oX.$groups = ua(ua({}, jC(GX) ? GX : {}), PX)), IA(["$referrer", "$referring_domain"], (XX => {
            XX in dX && delete hX[XX]
          }));
          const NX = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const aX of this._extensionEventPropertyProducers.slice()) try {
              wA(NX, aX())
            } catch (XX) {
              lA.error("Failed to produce browser extension event properties", XX)
            }
          oX = wA({}, iX, dX, hX, ua(ua({}, NX), oX)), oX.$is_identified = this._isIdentified(), TC(this.config.property_denylist) ? IA(this.config.property_denylist, (function(XX) {
            delete oX[XX]
          })) : lA.error(qd + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const eX = this.config.sanitize_properties;
          eX && (lA.error(Kd), oX = eX(oX, XX));
          const bX = this._hasPersonProcessing();
          return oX.$process_person_profile = bX, bX && !nX && this._requirePersonProcessing("_calculate_event_properties"), oX
        }
        _calculate_set_once_properties(XX) {
          let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var fX;
          if (!this.persistence || !this._hasPersonProcessing()) return XX;
          if (this._personProcessingSetOncePropertiesSent && !CX) return XX;
          const aX = this.persistence.get_initial_props(),
            nX = null === (fX = this.sessionPropsManager) || void 0 === fX ? void 0 : fX.getSetOnceProps();
          let AX = wA({}, aX, nX || {}, XX || {});
          const oX = this.config.sanitize_properties;
          return oX && (lA.error(Kd), AX = oX(AX, "$set_once")), RX && (this._personProcessingSetOncePropertiesSent = !0), SC(AX) ? void 0 : AX
        }
        register(XX, RX) {
          var CX;
          null === (CX = this.persistence) || void 0 === CX || CX.register(XX, RX)
        }
        register_once(XX, RX, CX) {
          var fX;
          null === (fX = this.persistence) || void 0 === fX || fX.register_once(XX, RX, CX)
        }
        register_for_session(XX) {
          var RX, CX;
          null === (RX = this.persistence) || void 0 === RX || RX.syncCookieProperties(), this._processCookieIdentityChange(), null === (CX = this.sessionPersistence) || void 0 === CX || CX.register(XX), Object.keys(XX).forEach((XX => this._sessionRegisteredPropKeys.add(XX))), this._persistSessionRegisteredPropKeys()
        }
        unregister(XX) {
          var RX;
          null === (RX = this.persistence) || void 0 === RX || RX.unregister(XX)
        }
        unregister_for_session(XX) {
          var RX;
          null === (RX = this.sessionPersistence) || void 0 === RX || RX.unregister(XX), this._sessionRegisteredPropKeys.delete(XX), this._persistSessionRegisteredPropKeys()
        }
        _register_single(XX, RX) {
          this.register({
            [XX]: RX
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((XX => {
            var RX;
            null === (RX = this.sessionPersistence) || void 0 === RX || RX.unregister(XX)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var XX;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (XX = this.sessionPersistence) || void 0 === XX ? void 0 : XX._disabled) || !Vo._is_supported()) return void Vo._remove(this._sessionRegisteredPropertiesStorageKey);
          const RX = [];
          this._sessionRegisteredPropKeys.forEach((XX => RX.push(XX))), RX.length > 0 ? Vo._set(this._sessionRegisteredPropertiesStorageKey, RX) : Vo._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(XX, RX) {
          var CX;
          return null === (CX = this.featureFlags) || void 0 === CX ? void 0 : CX.getFeatureFlag(XX, RX)
        }
        getFeatureFlagPayload(XX) {
          var RX;
          return null === (RX = this.featureFlags) || void 0 === RX ? void 0 : RX.getFeatureFlagPayload(XX)
        }
        getFeatureFlagResult(XX, RX) {
          var CX;
          return null === (CX = this.featureFlags) || void 0 === CX ? void 0 : CX.getFeatureFlagResult(XX, RX)
        }
        getAllFeatureFlags() {
          var XX, RX;
          return null !== (XX = null === (RX = this.featureFlags) || void 0 === RX ? void 0 : RX.getAllFeatureFlags()) && void 0 !== XX ? XX : []
        }
        isFeatureEnabled(XX, RX) {
          var CX, fX;
          return null !== (CX = null === (fX = this.featureFlags) || void 0 === fX ? void 0 : fX.isFeatureEnabled(XX, RX)) && void 0 !== CX ? CX : null == RX ? void 0 : RX.defaultValue
        }
        reloadFeatureFlags() {
          var XX;
          null === (XX = this.featureFlags) || void 0 === XX || XX.reloadFeatureFlags()
        }
        updateFlags(XX, RX, CX) {
          var fX;
          null === (fX = this.featureFlags) || void 0 === fX || fX.updateFlags(XX, RX, CX)
        }
        updateEarlyAccessFeatureEnrollment(XX, RX, CX) {
          var fX;
          null === (fX = this.featureFlags) || void 0 === fX || fX.updateEarlyAccessFeatureEnrollment(XX, RX, CX)
        }
        getEarlyAccessFeatures(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            CX = arguments.length > 2 ? arguments[2] : void 0;
          var fX;
          return null === (fX = this.featureFlags) || void 0 === fX ? void 0 : fX.getEarlyAccessFeatures(XX, RX, CX)
        }
        on(XX, RX) {
          return this._internalEventEmitter.on(XX, RX)
        }
        onFeatureFlags(XX) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(XX) : (XX([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(XX) {
          return this.surveys ? this.surveys.onSurveysLoaded(XX) : (XX([], {
            isLoaded: !1,
            error: vd
          }), () => {})
        }
        onSessionId(XX) {
          var RX, CX;
          return null !== (RX = null === (CX = this.sessionManager) || void 0 === CX ? void 0 : CX.onSessionId(XX)) && void 0 !== RX ? RX : () => {}
        }
        getSurveys(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(XX, RX) : XX([], {
            isLoaded: !1,
            error: vd
          })
        }
        getActiveMatchingSurveys(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(XX, RX) : XX([], {
            isLoaded: !1,
            error: vd
          })
        }
        onActiveMatchingSurveysChanged(XX) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(XX) : (XX([], {
            isLoaded: !1,
            error: vd
          }), () => {})
        }
        renderSurvey(XX, RX) {
          var CX;
          null === (CX = this.surveys) || void 0 === CX || CX.renderSurvey(XX, RX)
        }
        displaySurvey(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zd;
          var CX;
          null === (CX = this.surveys) || void 0 === CX || CX.displaySurvey(XX, RX)
        }
        cancelPendingSurvey(XX) {
          var RX;
          null === (RX = this.surveys) || void 0 === RX || RX.cancelPendingSurvey(XX)
        }
        canRenderSurvey(XX) {
          var RX, CX;
          return null !== (RX = null === (CX = this.surveys) || void 0 === CX ? void 0 : CX.canRenderSurvey(XX)) && void 0 !== RX ? RX : {
            visible: !1,
            disabledReason: vd
          }
        }
        canRenderSurveyAsync(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var CX, fX;
          return null !== (CX = null === (fX = this.surveys) || void 0 === fX ? void 0 : fX.canRenderSurveyAsync(XX, RX)) && void 0 !== CX ? CX : Promise.resolve({
            visible: !1,
            disabledReason: vd
          })
        }
        _validateIdentifyId(XX) {
          return !XX || ZC(XX) ? (lA.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === XX ? (lA.critical(`The string "${XX}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(XX.toLowerCase()) && !["undefined", "null"].includes(XX.toLowerCase()) || (lA.critical(`The string "${XX}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(XX, RX, CX) {
          if (!this.__loaded || !this.persistence) return lA.uninitializedWarning("posthog.identify");
          if (BC(XX) && (XX = XX.toString(), lA.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(XX)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const fX = this.get_distinct_id(),
            aX = this.persistence.syncCookieProperties() && this.get_distinct_id() !== fX,
            nX = this._processCookieIdentityChange(!1),
            AX = this.persistence._beginCookieSyncSuppression();
          let oX = !1;
          try {
            const fX = this.get_distinct_id();
            this.register({
              $user_id: XX
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: fX
            }, ""), XX !== fX && XX !== this.get_property("__alias") && (this.unregister(JX), this.register({
              distinct_id: XX
            }));
            const AX = (this.persistence.get_property("$user_state") || "anonymous") === lR,
              LX = XX !== fX,
              cX = !LX && AX;
            if (LX && AX) {
              var iX;
              const aX = this.config.reuseAnonymousId ? {
                distinct_id: XX
              } : {
                distinct_id: XX,
                $anon_distinct_id: fX
              };
              this.persistence.set_property(QR, YR), this.setPersonPropertiesForFlags({
                $set: RX || {},
                $set_once: CX || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", aX, {
                $set: RX || {},
                $set_once: CX || {}
              }) && (this._cachedPersonProperties = Gd(XX, RX, CX)), null === (iX = this.featureFlags) || void 0 === iX || iX.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : fX)
            } else if (cX) {
              this.persistence.set_property(QR, YR);
              const fX = RX || {},
                aX = CX || {};
              this.setPersonPropertiesForFlags({
                $set: fX,
                $set_once: aX
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: fX,
                $set_once: aX
              }) && (this._cachedPersonProperties = Gd(XX, RX, CX))
            } else(RX || CX) && this.setPersonProperties(RX, CX);
            LX || aX || nX ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(eX)) : cX && (RX || CX) && this.reloadFeatureFlags(), oX = !0
          } finally {
            AX && this.persistence._endCookieSyncSuppression(oX)
          }
        }
        setPersonProperties(XX, RX) {
          if (!XX && !RX) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const CX = Gd(this.get_distinct_id(), XX, RX);
          this._cachedPersonProperties !== CX ? (this.setPersonPropertiesForFlags({
            $set: XX || {},
            $set_once: RX || {}
          }, !0), this.capture("$set", {
            $set: XX || {},
            $set_once: RX || {}
          }) && (this._cachedPersonProperties = CX)) : lA.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(XX) {
          var RX;
          const CX = (TC(XX) ? XX : [XX]).filter((XX => WC(XX) && XX.length > 0));
          0 !== CX.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (RX = this.featureFlags) || void 0 === RX || RX.unsetPersonPropertiesForFlags(CX, !0), this.capture("$set", {
            $unset: CX
          }), this._cachedPersonProperties = null)
        }
        group(XX, RX, CX) {
          var fX;
          if (!XX || !RX) return void lA.error("posthog.group requires a group type and group key");
          null === (fX = this.persistence) || void 0 === fX || fX.syncCookieProperties(), this._processCookieIdentityChange();
          const aX = this.getGroups(),
            nX = aX[XX] !== RX;
          if (nX && this.resetGroupPropertiesForFlags(XX), this.register({
              $groups: ua(ua({}, aX), {}, {
                [XX]: RX
              })
            }), (nX || CX) && this._hasPersonProcessing()) {
            const fX = {
              $group_type: XX,
              $group_key: RX
            };
            CX && (fX.$group_set = CX), this.capture(OR, fX)
          }
          CX && this.setGroupPropertiesForFlags({
            [XX]: CX
          }), nX && !CX && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(XX) {
          let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var CX;
          null === (CX = this.featureFlags) || void 0 === CX || CX.setPersonPropertiesForFlags(XX, RX)
        }
        resetPersonPropertiesForFlags() {
          let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var RX;
          null === (RX = this.featureFlags) || void 0 === RX || RX.resetPersonPropertiesForFlags(XX)
        }
        setGroupPropertiesForFlags(XX) {
          let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var CX;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (CX = this.featureFlags) || void 0 === CX || CX.setGroupPropertiesForFlags(XX, RX))
        }
        resetGroupPropertiesForFlags(XX) {
          var RX;
          null === (RX = this.featureFlags) || void 0 === RX || RX.resetGroupPropertiesForFlags(XX)
        }
        reset(XX) {
          const RX = MC(XX) ? XX : null == XX ? void 0 : XX.resetDeviceID,
            CX = MC(XX) || null == XX ? void 0 : XX.bootstrap;
          this._reset(RX, !1, CX)
        }
        _reset(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            CX = arguments.length > 2 ? arguments[2] : void 0;
          var fX, aX, nX, AX, oX, iX;
          if (lA.info("reset"), !this.__loaded) return lA.uninitializedWarning("posthog.reset");
          const LX = null == CX ? void 0 : CX.sessionID;
          this.config.bootstrap = CX || (null === (fX = this._originalUserConfig) || void 0 === fX ? void 0 : fX.bootstrap) || {}, null === (aX = this.featureFlags) || void 0 === aX || null === (nX = aX.updateConfig) || void 0 === nX || nX.call(aX, this.config, this._shouldDisableFlags());
          const cX = this.get_property(WX),
            dX = this.get_property(ZX),
            hX = this.get_property(IX);
          null === (AX = this.sessionRecording) || void 0 === AX || AX.flushBeforeIdentityReset();
          const PX = this.is_capturing();
          RX || this.consent.reset(), RX || !PX || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const GX = null === (oX = this.persistence) || void 0 === oX || null === (iX = oX._beginCookieSyncSuppression) || void 0 === iX ? void 0 : iX.call(oX),
            NX = this._isConsentTransition;
          this._isConsentTransition = NX || RX;
          let eX = !1;
          try {
            var bX, QX, TX, uX, jX, SX, zX, JX, pX, BX, VX, MX, UX;
            if (null === (bX = this.persistence) || void 0 === bX || bX.clear(), null === (QX = this.sessionPersistence) || void 0 === QX || QX.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), zC(hX) || null === (BX = this.persistence) || void 0 === BX || BX.register({
                $session_recording_remote_config: hX
              }), null === (TX = this.surveys) || void 0 === TX || TX.reset(), null === (uX = this.featureFlags) || void 0 === uX || uX.reset(), null === (jX = this.conversations) || void 0 === jX || jX.reset(), null === (SX = this.logs) || void 0 === SX || SX.reset(), null === (zX = this.metrics) || void 0 === zX || zX.reset(), null === (JX = this.persistence) || void 0 === JX || JX.set_property("$user_state", "anonymous"), null === (pX = this.sessionManager) || void 0 === pX || pX.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: ZR,
              $device_id: null
            }, "");
            else {
              const RX = this.config.get_device_id(oo());
              this.register_once({
                distinct_id: RX,
                $device_id: XX ? RX : cX
              }, ""), XX || zC(dX) || this.register({
                [ZX]: dX
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), CX && (CX.distinctID && !this._inCookielessMode() && (null === (UX = this.persistence) || void 0 === UX || UX.set_property("$user_state", CX.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: CX.distinctID
              })), null === (VX = this.featureFlags) || void 0 === VX || VX.initialize(), !pC(LX) && !(null === (MX = this.sessionManager) || void 0 === MX ? void 0 : MX.setBootstrapSessionId(LX, !0)))) {
              const XX = ua({}, CX);
              delete XX.sessionID, this.config.bootstrap = XX
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, eX = !0
          } finally {
            var FX, xX;
            this._isConsentTransition = NX, GX && (null === (FX = this.persistence) || void 0 === FX || null === (xX = FX._endCookieSyncSuppression) || void 0 === xX || xX.call(FX, eX))
          }
          this.reloadFeatureFlags()
        }
        shutdown(XX) {
          var RX = this;
          return DC((function*() {
            if (!RX.__loaded) return void lA.uninitializedWarning("posthog.shutdown");
            RX._isShutdown = !0, clearTimeout(RX._extensionInitTimeout), RX._extensionInitTimeout = void 0;
            const XX = RX._featureFlagsReloadingUnsubscribe;
            RX._featureFlagsReloadingUnsubscribe = void 0;
            for (const CX of [() => {
                var XX;
                return null === (XX = RX.sessionRecording) || void 0 === XX ? void 0 : XX.dispose()
              }, () => {
                var XX;
                return null === (XX = RX.logs) || void 0 === XX ? void 0 : XX.flushLogs("sendBeacon")
              }, () => {
                var XX;
                return null === (XX = RX.metrics) || void 0 === XX ? void 0 : XX.flush("sendBeacon")
              }, () => {
                var XX;
                return null === (XX = RX.metrics) || void 0 === XX ? void 0 : XX.dispose()
              }, () => {
                var XX;
                return null === (XX = RX.logs) || void 0 === XX ? void 0 : XX.dispose()
              }, () => {
                var XX;
                return null === (XX = RX.surveys) || void 0 === XX ? void 0 : XX.dispose()
              }, () => {
                var XX;
                return null === (XX = RX.autocapture) || void 0 === XX ? void 0 : XX.dispose()
              }, () => null == XX ? void 0 : XX(), () => {
                var XX;
                return null === (XX = RX._requestQueue) || void 0 === XX ? void 0 : XX.unload()
              }, () => {
                var XX;
                return null === (XX = RX._retryQueue) || void 0 === XX ? void 0 : XX.unload()
              }, () => {
                var XX;
                return null === (XX = RX.featureFlags) || void 0 === XX ? void 0 : XX.destroy()
              }, () => {
                var XX;
                return null === (XX = RX.persistence) || void 0 === XX ? void 0 : XX.destroy()
              }, () => {
                var XX;
                return null === (XX = RX.sessionPersistence) || void 0 === XX ? void 0 : XX.destroy()
              }]) try {
              const XX = CX();
              XX && uC(XX.then) && XX.then(void 0, (XX => {
                lA.error("Error during shutdown", XX)
              }))
            } catch (XX) {
              lA.error("Error during shutdown", XX)
            }
          }))()
        }
        setIdentity(XX, RX) {
          var CX;
          delete this.config.identity_claims, this.config.identity_distinct_id = XX, this.config.identity_hash = RX, this.alias(XX), null === (CX = this.conversations) || void 0 === CX || CX._onIdentityChanged()
        }
        clearIdentity() {
          var XX;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (XX = this.conversations) || void 0 === XX || XX._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var XX, RX;
          return null !== (XX = null === (RX = this.sessionManager) || void 0 === RX ? void 0 : RX.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== XX ? XX : ""
        }
        get_session_replay_url(XX) {
          if (!this.sessionManager) return "";
          const {
            sessionId: RX,
            sessionStartTimestamp: CX
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let fX = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${RX}`);
          if ((null == XX ? void 0 : XX.withTimestamp) && CX) {
            var aX;
            const RX = null !== (aX = XX.timestampLookBack) && void 0 !== aX ? aX : 10;
            if (!CX) return fX;
            fX += `?t=${Math.max(Math.floor(((new Date).getTime()-CX)/1e3)-RX,0)}`
          }
          return fX
        }
        alias(XX, RX) {
          return XX === this.get_property("$people_distinct_id") ? (lA.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (zC(RX) && (RX = this.get_distinct_id()), XX !== RX ? (this._register_single(JX, XX), this.capture("$create_alias", {
            alias: XX,
            distinct_id: RX
          })) : (lA.warn("alias matches current distinct_id - skipping api call."), this.identify(XX), -1)) : void 0
        }
        set_config(XX) {
          const RX = ua({}, this.config);
          if (jC(XX)) {
            var CX, fX, aX, AX, oX, iX, LX, cX, dX, hX, PX, GX, NX, eX;
            wA(this.config, rd(XX));
            const jX = this._is_persistence_disabled();
            if (this.persistence) {
              const XX = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var bX, QX;
              if (XX && this.sessionPersistence !== this.persistence && (null === (bX = this.sessionPersistence) || void 0 === bX || bX.remove(), null === (QX = this.sessionPersistence) || void 0 === QX || QX.destroy()), this.persistence.update_config(this.config, RX, jX), XX) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new zL(ua(ua({}, this.config), {}, {
                persistence: "sessionStorage"
              }), jX, !1);
              else {
                var TX;
                null === (TX = this.sessionPersistence) || void 0 === TX || TX.update_config(ua(ua({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), ua(ua({}, RX), {}, {
                  persistence: "sessionStorage"
                }), jX)
              }
            }
            const SX = this._checkLocalStorageForDebug(this.config.debug);
            var uX;
            MC(SX) && (this.config.debug = SX), MC(this.config.debug) && (this.config.debug ? (nX.DEBUG = !0, No._is_supported() && No._set("ph_debug", !0), lA.info("set_config", {
              config: XX,
              oldConfig: RX,
              newConfig: ua({}, this.config)
            })) : (nX.DEBUG = !1, No._is_supported() && No._remove("ph_debug"))), null === (CX = this.featureFlags) || void 0 === CX || null === (fX = CX.updateConfig) || void 0 === fX || fX.call(CX, this.config, this._shouldDisableFlags()), null === (aX = this.exceptionObserver) || void 0 === aX || aX.onConfigChange(), null === (AX = this.exceptions) || void 0 === AX || AX.onConfigChange(), null === (oX = this.metrics) || void 0 === oX || oX.onConfigChange(), null === (iX = this.webMCP) || void 0 === iX || iX.startIfEnabled(), null === (LX = this.sessionRecording) || void 0 === LX || LX.startIfEnabledOrStop(), null === (cX = this.tracingHeaders) || void 0 === cX || cX.startIfEnabledOrStop(), null === (dX = this.autocapture) || void 0 === dX || dX.startIfEnabled(), null === (hX = this.heatmaps) || void 0 === hX || hX.startIfEnabled(), ("capture_pageview" in XX || "disable_capture_url_hashes" in XX) && (null === (uX = this.historyAutocapture) || void 0 === uX || uX.startIfEnabledOrStop()), null === (PX = this.exceptionObserver) || void 0 === PX || PX.startIfEnabledOrStop(), null === (GX = this.deadClicksAutocapture) || void 0 === GX || GX.startIfEnabledOrStop(), null === (NX = this.surveys) || void 0 === NX || NX.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (eX = this.externalIntegrations) || void 0 === eX || eX.startIfEnabledOrStop(), !RX.segment && this.config.segment && this.persistence && Ui(this, kd, !1)
          }
        }
        _overrideSDKInfo(XX, RX) {
          nX.LIB_NAME = XX, nX.LIB_VERSION = RX
        }
        startSessionRecording(XX) {
          const RX = !0 === XX,
            CX = {
              sampling: RX || !!(null == XX ? void 0 : XX.sampling),
              linked_flag: RX || !!(null == XX ? void 0 : XX.linked_flag),
              url_trigger: RX || !!(null == XX ? void 0 : XX.url_trigger),
              event_trigger: RX || !!(null == XX ? void 0 : XX.event_trigger)
            };
          var fX, aX, nX, AX, oX;
          Object.values(CX).some(Boolean) && (null === (fX = this.sessionManager) || void 0 === fX || fX.checkAndGetSessionAndWindowId(), CX.sampling && (null === (aX = this.sessionRecording) || void 0 === aX || aX.overrideSampling()), CX.linked_flag && (null === (nX = this.sessionRecording) || void 0 === nX || nX.overrideLinkedFlag()), CX.url_trigger && (null === (AX = this.sessionRecording) || void 0 === AX || AX.overrideTrigger("url")), CX.event_trigger && (null === (oX = this.sessionRecording) || void 0 === oX || oX.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var XX;
          return !!(null === (XX = this.sessionRecording) || void 0 === XX ? void 0 : XX.started)
        }
        captureException(XX, RX) {
          try {
            if (!this.exceptions) return;
            const CX = this.exceptions.buildProperties(XX, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(ua(ua({}, CX), RX))
          } catch (XX) {
            return
          }
        }
        addExceptionStep(XX, RX) {
          var CX;
          null === (CX = this.exceptions) || void 0 === CX || CX.addExceptionStep(XX, RX)
        }
        captureLog(XX) {
          var RX;
          null === (RX = this.logs) || void 0 === RX || RX.captureLog(XX)
        }
        get logger() {
          var RX, CX;
          return null !== (RX = null === (CX = this.logs) || void 0 === CX ? void 0 : CX.logger) && void 0 !== RX ? RX : XX._noopLogger
        }
        startExceptionAutocapture(XX) {
          this.set_config({
            capture_exceptions: null == XX || XX
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(XX) {
          var RX, CX;
          return null !== (RX = null === (CX = this.toolbar) || void 0 === CX ? void 0 : CX.loadToolbar(XX)) && void 0 !== RX && RX
        }
        get_property(XX) {
          var RX;
          return null === (RX = this.persistence) || void 0 === RX ? void 0 : RX.props[XX]
        }
        getSessionProperty(XX) {
          var RX;
          return null === (RX = this.sessionPersistence) || void 0 === RX ? void 0 : RX.props[XX]
        }
        toString() {
          var XX;
          let RX = null !== (XX = this.config.name) && void 0 !== XX ? XX : Od;
          return RX !== Od && (RX = "posthog." + RX), RX
        }
        _isIdentified() {
          var XX, RX;
          return "identified" === (null === (XX = this.persistence) || void 0 === XX ? void 0 : XX.get_property("$user_state")) || "identified" === (null === (RX = this.sessionPersistence) || void 0 === RX ? void 0 : RX.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var XX, RX;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && SC(this.getGroups()) && !(null === (XX = this.persistence) || void 0 === XX || null === (XX = XX.props) || void 0 === XX ? void 0 : XX.__alias) && !(null === (RX = this.persistence) || void 0 === RX || null === (RX = RX.props) || void 0 === RX ? void 0 : RX.$epp))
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
        _requirePersonProcessing(XX) {
          return "never" === this.config.person_profiles ? (lA.error(XX + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(WR, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const XX = this.consent.isOptedOut();
          return this.config.disable_persistence || XX && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var XX, RX;
          const CX = this._is_persistence_disabled();
          var fX, aX, nX;
          return this.is_capturing() || null === (fX = this.logs) || void 0 === fX || fX._onOptOut(), (null === (XX = this.persistence) || void 0 === XX ? void 0 : XX._disabled) !== CX && (null === (aX = this.persistence) || void 0 === aX || aX.set_disabled(CX)), (null === (RX = this.sessionPersistence) || void 0 === RX ? void 0 : RX._disabled) !== CX && (null === (nX = this.sessionPersistence) || void 0 === nX || nX.set_disabled(CX)), this._persistSessionRegisteredPropKeys(), CX
        }
        opt_in_capturing(RX) {
          var CX;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var fX, aX, nX, AX, oX, iX;
              null === (fX = this.sessionRecording) || void 0 === fX || fX.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (aX = this.sessionManager) || void 0 === aX || aX.destroy(), null === (nX = this.pageViewManager) || void 0 === nX || nX.destroy(), this.sessionManager = new fd(this), this.pageViewManager = new ki(this), this.persistence && (this.sessionPropsManager = new rc(this, this.sessionManager, this.persistence));
              const RX = null !== (AX = null === (oX = this.config.__extensionClasses) || void 0 === oX ? void 0 : oX.sessionRecording) && void 0 !== AX ? AX : null === (iX = XX.__defaultExtensionClasses) || void 0 === iX ? void 0 : iX.sessionRecording;
              var LX, cX;
              RX && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new RX(this)), this._lastRemoteConfig && (null === (LX = this.sessionRecording) || void 0 === LX || null === (cX = LX.onRemoteConfig) || void 0 === cX || cX.call(LX, this._lastRemoteConfig)))
            }
            var dX, hX;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (CX = this.sessionRecording) || void 0 === CX || CX.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (dX = this.surveys) || void 0 === dX || dX.loadIfEnabled()), (zC(null == RX ? void 0 : RX.captureEventName) || (null == RX ? void 0 : RX.captureEventName)) && this.capture(null !== (hX = null == RX ? void 0 : RX.captureEventName) && void 0 !== hX ? hX : "$opt_in", null == RX ? void 0 : RX.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else lA.warn(md)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : lA.warn(md)
        }
        _enterCookielessMode() {
          var XX, RX;
          const CX = this.sessionRecording;
          null == CX || CX.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: ZR,
            $device_id: null
          }), this._removeExtension(CX), this.sessionRecording = void 0, null === (XX = this.sessionManager) || void 0 === XX || XX.destroy(), null === (RX = this.pageViewManager) || void 0 === RX || RX.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const XX = this.consent.consent;
          return 1 === XX ? "granted" : 0 === XX ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return tR ? nd(tR, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          rR && ("visible" === rR.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(wR, {
            title: rR.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (rR.removeEventListener(jX, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), rA(rR, jX, this._visibilityStateListener)))
        }
        debug(XX) {
          !1 === XX ? (null == gR || gR.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == gR || gR.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const XX = this._originalUserConfig || {};
          return "advanced_disable_flags" in XX ? !!XX.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (lA.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(XX, RX, CX, fX, aX) {
            const nX = RX in XX && !pC(XX[RX]),
              AX = CX in XX && !pC(XX[CX]);
            return nX ? XX[RX] : !!AX && (aX && aX.warn(`Config field '${CX}' is deprecated. Please use '${RX}' instead. The old field will be removed in a future major version.`), XX[CX])
          }(XX, "advanced_disable_flags", "advanced_disable_decide", 0, lA)
        }
        _runBeforeSend(XX) {
          var RX;
          if (pC(this.config.before_send)) return XX;
          const CX = Object.keys(null !== (RX = XX.properties) && void 0 !== RX ? RX : {}).filter(FC),
            fX = TC(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let aX = XX;
          for (const nX of fX) try {
            if (aX = nX(aX), pC(aX)) {
              const RX = `Event '${XX.event}' was rejected in beforeSend function`;
              return UC(XX.event) ? lA.warn(`${RX}. This can cause unexpected behavior.`) : lA.info(RX), null
            }
            aX.properties && !SC(aX.properties) || lA.warn(`Event '${XX.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (RX) {
            return lA.error(`Error in beforeSend function for event '${XX.event}':`, RX), null
          }
          for (const nX of CX)
            if (aX.properties && pC(aX.properties[nX])) return lA.warn(`Event '${XX.event}' had its '${nX}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return aX
        }
        getPageViewId() {
          var XX;
          return null === (XX = this.pageViewManager._currentPageview) || void 0 === XX ? void 0 : XX.pageViewId
        }
        captureTraceFeedback(XX, RX) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(XX),
            $ai_feedback_text: RX
          })
        }
        captureTraceMetric(XX, RX, CX) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(XX),
            $ai_metric_name: RX,
            $ai_metric_value: String(CX)
          })
        }
        _checkLocalStorageForDebug(XX) {
          const RX = MC(XX) && !XX,
            CX = No._is_supported() && "true" === No._get("ph_debug");
          return !RX && (!!CX || XX)
        }
      };
    Rh.__defaultExtensionClasses = {}, Rh._noopLogger = (() => {
        const XX = () => {};
        return {
          trace: XX,
          debug: XX,
          info: XX,
          warn: XX,
          error: XX,
          fatal: XX
        }
      })(),
      function(XX, RX) {
        for (let CX = 0; RX.length > CX; CX++) XX.prototype[RX[CX]] = sA(XX.prototype[RX[CX]])
      }(Rh, ["identify"]);
    var Ch = class {
      constructor(XX) {
        this.disabled = !1 === XX;
        const RX = jC(XX) ? XX : {};
        this.thresholdPx = RX.threshold_px || 30, this.timeoutMs = RX.timeout_ms || 1e3, this.clickCount = RX.click_count || 3, this.clicks = []
      }
      isRageClick(XX, RX, CX) {
        if (this.disabled) return !1;
        const fX = this.clicks[this.clicks.length - 1];
        if (fX && Math.abs(XX - fX.x) + Math.abs(RX - fX.y) < this.thresholdPx && this.timeoutMs > CX - fX.timestamp) {
          if (this.clicks.push({
              x: XX,
              y: RX,
              timestamp: CX
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: XX,
          y: RX,
          timestamp: CX
        }];
        return !1
      }
    };
    const fh = "$copy_autocapture",
      ah = YA("[AutoCapture]");

    function nh(XX, RX) {
      return RX.length > XX ? RX.slice(0, XX) + "..." : RX
    }

    function Ah(XX) {
      if (XX.previousElementSibling) return XX.previousElementSibling;
      let RX = XX;
      do {
        RX = RX.previousSibling
      } while (RX && !xo(RX));
      return RX
    }
    var oh = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(XX) {
          var RX;
          if (!ci(XX)) return !0;
          const CX = null !== (RX = this._refreshConfig().css_selector_ignorelist) && void 0 !== RX ? RX : go,
            fX = new Set;
          let aX = XX;
          for (; aX;) {
            if (fX.size >= 1e3 || fX.has(aX)) return !0;
            fX.add(aX);
            const XX = aX,
              RX = qo(XX);
            if (hC(RX, "ph-no-capture") || hC(RX, "ph-sensitive") || di(XX) || CX.some((RX => Ho(XX, RX)))) return !0;
            const nX = aX.parentNode;
            aX = mo(nX) ? nX.host : nX && xo(nX) ? nX : null
          }
          return !1
        }
        _trackPointer(XX) {
          if (!this.isEnabled || "pointercancel" === XX.type) return void this._clearPointer();
          if ("pointerdown" === XX.type) {
            this._clearPointer();
            const CX = Io(XX);
            var RX;
            return void(XX.isPrimary && 0 === XX.button && !XX.ctrlKey && CX && xo(CX) && (this._pointerDown = {
              target: CX,
              excluded: this._isExcludedPointerTarget(CX),
              id: XX.pointerId,
              x: XX.clientX,
              y: XX.clientY,
              released: !1,
              distinctId: null === (RX = this._client) || void 0 === RX ? void 0 : RX.distinctId
            }))
          }
          const CX = this._pointerDown;
          CX && (XX.pointerId !== CX.id || Math.abs(XX.clientX - CX.x) > 5 || Math.abs(XX.clientY - CX.y) > 5 ? this._clearPointer() : "pointerup" === XX.type && (CX.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(XX) {
          var RX;
          const CX = this._pointerDown;
          this._clearPointer();
          const fX = Io(XX);
          if ((null == CX ? void 0 : CX.released) && CX.target.isConnected && CX.distinctId === (null === (RX = this._client) || void 0 === RX ? void 0 : RX.distinctId) && XX.pointerId === CX.id && (XX.detail > 0 || "touch" === XX.pointerType || "pen" === XX.pointerType) && 0 === XX.button && 5 >= Math.abs(XX.clientX - CX.x) && 5 >= Math.abs(XX.clientY - CX.y) && fX && (yo(fX, "html") || yo(fX, "body"))) {
            var aX;
            if (CX.excluded) return null;
            const XX = null !== (aX = this._refreshConfig().css_selector_ignorelist) && void 0 !== aX ? aX : go;
            return [fX, null == rR ? void 0 : rR.documentElement, null == rR ? void 0 : rR.body].some((RX => {
              if (!RX) return !1;
              const CX = qo(RX);
              return hC(CX, "ph-no-capture") || hC(CX, "ph-sensitive") || !ci(RX) || di(RX) || XX.some((XX => Ho(RX, XX)))
            })) ? null : CX.target
          }
        }
        constructor(XX) {
          this._configSource = XX, this.name = pd, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new Ch(this._config.rageclick), this._elementSelectors = null
        }
        setup(XX) {
          this._compileUrlPatterns(), this._client = XX;
          const RX = XX.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? RX.dispose() : (this._remoteConfigSubscription = RX, this.startIfEnabled())
        }
        dispose() {
          var XX;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (XX = this._remoteConfigSubscription) || void 0 === XX || XX.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var XX, RX;
          return this._refreshConfig(), this._config.url_allowlist = null === (XX = this._config.url_allowlist) || void 0 === XX ? void 0 : XX.map((XX => new RegExp(XX))), this._config.url_ignorelist = null === (RX = this._config.url_ignorelist) || void 0 === RX ? void 0 : RX.map((XX => new RegExp(XX))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void ah.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!gR || !rR) return;
          const XX = this._domEventHandler = XX => {
            XX = XX || (null == gR ? void 0 : gR.event);
            try {
              if ("blur" === XX.type) return void this._clearPointer();
              if (0 === XX.type.indexOf("pointer")) return void this._trackPointer(XX);
              const RX = "click" === XX.type ? this._recoverClickTarget(XX) : void 0;
              if (JC(RX)) return;
              this._captureEvent(XX, "$autocapture", RX)
            } catch (XX) {
              ah.error("Failed to capture event", XX)
            }
          };
          if (rA(gR, "blur", XX), rA(rR, "submit", XX, {
              capture: !0
            }), rA(rR, "change", XX, {
              capture: !0
            }), rA(rR, "click", XX, {
              capture: !0
            }), IA(["pointerdown", "pointermove", "pointerup", "pointercancel"], (RX => {
              rA(rR, RX, XX, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const XX = this._copiedTextHandler = XX => {
              XX = XX || (null == gR ? void 0 : gR.event);
              try {
                this._captureEvent(XX, fh)
              } catch (XX) {
                ah.error("Failed to capture clipboard event", XX)
              }
            };
            rA(rR, "copy", XX, {
              capture: !0
            }), rA(rR, "cut", XX, {
              capture: !0
            }), rA(rR, "paste", XX, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == gR || gR.removeEventListener("blur", this._domEventHandler), IA(["pointerdown", "pointermove", "pointerup", "pointercancel"], (XX => {
            null == rR || rR.removeEventListener(XX, this._domEventHandler, !0)
          })), null == rR || rR.removeEventListener("submit", this._domEventHandler, !0), null == rR || rR.removeEventListener("change", this._domEventHandler, !0), null == rR || rR.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == rR || rR.removeEventListener("copy", this._copiedTextHandler, !0), null == rR || rR.removeEventListener("cut", this._copiedTextHandler, !0), null == rR || rR.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(XX) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !XX.ok) return void this.startIfEnabled();
          const RX = XX.config;
          RX.elementsChainAsString && (this._elementsChainAsString = RX.elementsChainAsString);
          const CX = RX.autocapture_opt_out;
          var fX;
          MC(CX) && (null === (fX = this._client) || void 0 === fX || fX.kv.set("$autocapture_disabled_server_side", CX), this._isDisabledServerSide = CX), this.startIfEnabled()
        }
        setElementSelectors(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          XX.size ? this._elementSelectorsByOwner.set(RX, new Set(XX)) : this._elementSelectorsByOwner.delete(RX);
          const CX = new Set;
          this._elementSelectorsByOwner.forEach((XX => {
            XX.forEach((XX => CX.add(XX)))
          })), this._elementSelectors = CX
        }
        getElementSelectors(XX, RX) {
          var CX;
          const fX = [];
          return null === (CX = this._elementSelectors) || void 0 === CX || CX.forEach((CX => {
            const aX = null == rR ? void 0 : rR.querySelectorAll(CX);
            null == aX || aX.forEach((aX => {
              XX !== aX && RX !== aX || hC(fX, CX) || fX.push(CX)
            }))
          })), fX
        }
        get isEnabled() {
          var XX, RX;
          if (this._disposed) return !1;
          const CX = null === (XX = this._client) || void 0 === XX ? void 0 : XX.kv.get(xX),
            fX = this._isDisabledServerSide,
            aX = this._refreshConfig();
          if (!aX.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const nX = aX.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (JC(fX) && !MC(CX) && !nX) return !1;
          const AX = null !== (RX = this._isDisabledServerSide) && void 0 !== RX ? RX : !!CX;
          return !!aX.enabled && !AX
        }
        _captureEvent(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            CX = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let fX = CX || Io(XX);
          ko(fX) && (fX = fX.parentNode || null);
          const aX = this._compileUrlPatterns();
          var nX;
          "$autocapture" === RX && "click" === XX.type && XX instanceof MouseEvent && aX.rageclick && (null === (nX = this.rageclicks) || void 0 === nX ? void 0 : nX.isRageClick(XX.clientX, XX.clientY, XX.timeStamp || (new Date).getTime())) && oi(fX, aX.rageclick) && this._captureEvent(XX, "$rageclick", CX);
          const AX = RX === fh,
            oX = AX ? ua(ua({}, aX), {}, {
              dom_event_allowlist: void 0
            }) : aX;
          if (fX && function(XX, RX, CX, fX, aX, nX) {
              var AX;
              if (!gR || ii(XX)) return !1;
              if ((null == CX ? void 0 : CX.url_allowlist) && !Ko(CX.url_allowlist, nX)) return !1;
              if ((null == CX ? void 0 : CX.url_ignorelist) && Ko(CX.url_ignorelist, nX)) return !1;
              if (null == CX ? void 0 : CX.dom_event_allowlist) {
                const XX = CX.dom_event_allowlist;
                if (XX && !XX.some((XX => RX.type === XX))) return !1
              }
              const {
                parentIsUsefulElement: oX,
                targetElementList: iX
              } = Li(XX, fX);
              if (! function(XX, RX) {
                  const CX = null == RX ? void 0 : RX.element_allowlist;
                  if (zC(CX)) return !0;
                  for (const fX of XX)
                    if (CX.some((XX => fX.tagName.toLowerCase() === XX))) return !0;
                  return !1
                }(iX, CX)) return !1;
              if (!so(iX, null == CX ? void 0 : CX.css_selector_allowlist)) return !1;
              if (so(iX, null !== (AX = null == CX ? void 0 : CX.css_selector_ignorelist) && void 0 !== AX ? AX : go)) return !1;
              try {
                const CX = gR.getComputedStyle(XX);
                if (CX && "pointer" === CX.getPropertyValue("cursor") && "click" === RX.type) return !0
              } catch (XX) {}
              const LX = XX.tagName.toLowerCase();
              switch (LX) {
                case "html":
                  return !1;
                case "form":
                  return (aX || ["submit"]).indexOf(RX.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (aX || ["change", "click"]).indexOf(RX.type) >= 0;
                default:
                  return oX ? (aX || ["click"]).indexOf(RX.type) >= 0 : (aX || ["click"]).indexOf(RX.type) >= 0 && (wo.indexOf(LX) > -1 || "true" === XX.getAttribute("contenteditable"))
              }
            }(fX, XX, oX, AX, AX ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: aX.getCurrentUrl
              }
            })) {
            var iX;
            const {
              props: CX,
              explicitNoCapture: nX,
              target: AX
            } = function(XX, RX) {
              let {
                e: CX,
                maskAllElementAttributes: fX,
                maskAllText: aX,
                elementAttributeIgnoreList: nX,
                elementsChainAsString: AX,
                disableCaptureUrlHashes: oX
              } = RX;
              var iX, LX;
              if (!xo(XX)) return {
                props: {}
              };
              const cX = [XX],
                dX = new Set([XX]);
              let hX = XX;
              for (; hX.parentNode && !yo(hX, "body") && 1e3 > cX.length;)
                if (mo(hX.parentNode)) {
                  const XX = hX.parentNode.host;
                  if (dX.has(XX)) break;
                  dX.add(XX), cX.push(XX), hX = XX
                } else {
                  if (!xo(hX.parentNode)) break;
                  if (dX.has(hX.parentNode)) break;
                  dX.add(hX.parentNode), cX.push(hX.parentNode), hX = hX.parentNode
                } const PX = "click" === CX.type && "http://www.w3.org/2000/svg" === XX.namespaceURI ? cX.findIndex((XX => yo(XX, "button") || yo(XX, "a"))) : -1;
              PX > 0 && (aX = aX || cX.slice(0, PX + 1).some((XX => !ci(XX) || di(XX))));
              const GX = [],
                NX = {};
              let eX, bX = !1,
                QX = !1;
              if (IA(cX, (XX => {
                  const RX = ci(XX);
                  if (yo(XX, "a") && !fX && !(null == nX ? void 0 : nX.includes("href"))) {
                    const CX = XX.getAttribute("href");
                    bX = !!(RX && CX && ui(CX)) && (oX ? ha(CX) : CX)
                  }
                  hC(qo(XX), "ph-no-capture") && (QX = !0), GX.push(function(XX, RX, CX, fX) {
                    let aX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const nX = XX.tagName.toLowerCase(),
                      AX = {
                        tag_name: nX
                      };
                    wo.indexOf(nX) > -1 && !CX && (AX.$el_text = "a" === nX.toLowerCase() || "button" === nX.toLowerCase() ? nh(1024, ji(XX)) : nh(1024, Do(XX)));
                    const oX = qo(XX);
                    RX || (null == fX ? void 0 : fX.includes("class")) || 0 >= oX.length || (AX.classes = oX.filter((function(XX) {
                      return "" !== XX
                    }))), IA(XX.attributes, (function(CX) {
                      var nX;
                      if ((!di(XX) || -1 !== ["name", "id", "class", "aria-label"].indexOf(CX.name)) && !(null == fX ? void 0 : fX.includes(CX.name)) && !RX && ui(CX.value) && (!WC(nX = CX.name) || "_ngcontent" !== nX.substring(0, 10) && "_nghost" !== nX.substring(0, 7))) {
                        let XX = CX.value;
                        "class" === CX.name && (XX = vo(XX).join(" ")), AX["attr__" + CX.name] = nh(1024, "href" === CX.name && aX ? ha(XX) : XX)
                      }
                    }));
                    let iX = 1,
                      LX = 1,
                      cX = XX;
                    for (; cX = Ah(cX);) iX++, cX.tagName === XX.tagName && LX++;
                    return AX.nth_child = iX, AX.nth_of_type = LX, AX
                  }(XX, fX, aX, nX, oX)), IA(function(XX) {
                    if (!ci(XX)) return {};
                    const RX = {};
                    return IA(XX.attributes, (function(XX) {
                      if (XX.name && 0 === XX.name.indexOf("data-ph-capture-attribute")) {
                        const CX = XX.name.replace("data-ph-capture-attribute-", ""),
                          fX = XX.value;
                        CX && fX && ui(fX) && (RX[CX] = fX)
                      }
                    })), RX
                  }(XX), ((XX, RX) => {
                    ({}).hasOwnProperty.call(NX, RX) || (NX[RX] = XX)
                  }))
                })), QX) return {
                props: {},
                explicitNoCapture: QX
              };
              if (PX > 0 && (XX = cX[PX], GX.splice(0, PX)), aX || (GX[0].$el_text = yo(XX, "a") || yo(XX, "button") ? ji(XX) : Do(XX)), bX) {
                var TX, uX;
                GX[0].attr__href = bX;
                const XX = null === (TX = Hi(bX)) || void 0 === TX ? void 0 : TX.host,
                  RX = null == gR || null === (uX = gR.location) || void 0 === uX ? void 0 : uX.host;
                XX && RX && XX !== RX && (eX = bX)
              }
              return {
                props: wA((SX = CX.type, {
                  $event_type: SX,
                  $ce_version: 1
                }), AX ? {} : {
                  $elements: GX
                }, {
                  $elements_chain: (jX = GX, TC(jX) ? function(XX) {
                    return XX.map((XX => {
                      var RX, CX;
                      let fX = "";
                      if (XX.tag_name && (fX += XX.tag_name), XX.attr_class) {
                        XX.attr_class.sort();
                        for (const RX of XX.attr_class) fX += `.${RX.replace(/"/g,"")}`
                      }
                      const aX = ua(ua(ua(ua({}, XX.text ? {
                          text: XX.text
                        } : {}), {}, {
                          "nth-child": null !== (RX = XX.nth_child) && void 0 !== RX ? RX : 0,
                          "nth-of-type": null !== (CX = XX.nth_of_type) && void 0 !== CX ? CX : 0
                        }, XX.href ? {
                          href: XX.href
                        } : {}), XX.attr_id ? {
                          attr_id: XX.attr_id
                        } : {}), XX.attributes),
                        nX = {};
                      return HA(aX).sort(((XX, RX) => {
                        let [CX] = XX, [fX] = RX;
                        return function(XX, RX) {
                          return RX > XX ? -1 : XX > RX ? 1 : 0
                        }(CX, fX)
                      })).forEach((XX => {
                        let [RX, CX] = XX;
                        return nX[zi(RX.toString())] = zi(CX.toString())
                      })), fX += ":", fX += HA(nX).map((XX => {
                        let [RX, CX] = XX;
                        return `${RX}="${CX}"`
                      })).join(""), fX
                    })).join(";")
                  }(function(XX) {
                    return XX.map((XX => {
                      var RX, CX;
                      const fX = {
                        text: null === (RX = XX.$el_text) || void 0 === RX ? void 0 : RX.slice(0, 400),
                        tag_name: XX.tag_name,
                        href: null === (CX = XX.attr__href) || void 0 === CX ? void 0 : CX.slice(0, 2048),
                        attr_class: Wi(XX),
                        attr_id: XX.attr__id,
                        nth_child: XX.nth_child,
                        nth_of_type: XX.nth_of_type,
                        attributes: {}
                      };
                      return HA(XX).filter((XX => {
                        let [RX] = XX;
                        return 0 === RX.indexOf("attr__")
                      })).forEach((XX => {
                        let [RX, CX] = XX;
                        return fX.attributes[RX] = CX
                      })), fX
                    }))
                  }(jX)) : "")
                }, (null === (iX = GX[0]) || void 0 === iX ? void 0 : iX.$el_text) ? {
                  $el_text: null === (LX = GX[0]) || void 0 === LX ? void 0 : LX.$el_text
                } : {}, eX && "click" === CX.type ? {
                  $external_click_url: eX
                } : {}, NX),
                target: XX
              };
              var jX, SX
            }(fX, {
              e: XX,
              maskAllElementAttributes: aX.maskAllElementAttributes,
              maskAllText: aX.maskAllText,
              elementAttributeIgnoreList: aX.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: aX.disableCaptureUrlHashes
            });
            if (nX) return !1;
            const oX = this.getElementSelectors(fX, AX);
            if (oX && oX.length > 0 && (CX.$element_selectors = oX), RX === fh) {
              const RX = XX.type || "clipboard";
              if ("paste" !== RX) {
                var LX, cX;
                const XX = null == gR || null === (LX = gR.getSelection()) || void 0 === LX ? void 0 : LX.toString(),
                  RX = Yo(XX);
                if (!RX) return !1;
                CX.$selected_content = RX, CX.$clipboard_text_length = null !== (cX = null == XX ? void 0 : XX.length) && void 0 !== cX ? cX : 0
              }
              CX.$copy_type = RX
            }
            return null === (iX = this._client) || void 0 === iX || iX.capture(RX, CX), !0
          }
        }
        isBrowserSupported() {
          return uC(null == rR ? void 0 : rR.querySelectorAll)
        }
      },
      ih = class {
        constructor(XX) {
          this._instance = XX
        }
        refresh(XX) {
          const RX = this._instance.config,
            CX = jC(RX.autocapture) ? RX.autocapture : void 0;
          XX.enabled = !!RX.autocapture, XX.rageclick = RX.rageclick, XX.maskAllElementAttributes = RX.mask_all_element_attributes, XX.maskAllText = RX.mask_all_text, XX.disableCaptureUrlHashes = RX.disable_capture_url_hashes, XX.getCurrentUrl = RX.get_current_url, XX.remoteRequestsDisabled = this._instance._shouldDisableFlags(), XX.url_allowlist = null == CX ? void 0 : CX.url_allowlist, XX.url_ignorelist = null == CX ? void 0 : CX.url_ignorelist, XX.dom_event_allowlist = null == CX ? void 0 : CX.dom_event_allowlist, XX.element_allowlist = null == CX ? void 0 : CX.element_allowlist, XX.css_selector_allowlist = null == CX ? void 0 : CX.css_selector_allowlist, XX.css_selector_ignorelist = null == CX ? void 0 : CX.css_selector_ignorelist, XX.element_attribute_ignorelist = null == CX ? void 0 : CX.element_attribute_ignorelist, XX.capture_copied_text = null == CX ? void 0 : CX.capture_copied_text
        }
      };
    const Lh = YA("[ExceptionAutocapture]"),
      ch = () => {},
      dh = XX => {
        var RX;
        if (uC(XX)) return null !== (RX = XX.__posthog_layer__) && void 0 !== RX ? RX : XX.__rrweb_layer__
      };

    function hh(XX, RX, CX) {
      try {
        if (!(RX in XX)) return ch;
        const fX = {
            next: XX[RX]
          },
          aX = CX((function() {
            for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
            return fX.next.apply(this, RX)
          }));
        return uC(aX) && (aX.prototype = aX.prototype || {}, Object.defineProperties(aX, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: fX
          }
        })), XX[RX] = aX, () => {
          if (XX[RX] === aX) return void(XX[RX] = fX.next);
          let CX = XX[RX],
            nX = dh(CX);
          for (; nX;) {
            if (nX.next === aX) return void(nX.next = fX.next);
            CX = nX.next, nX = dh(CX)
          }
        }
      } catch (XX) {
        return ch
      }
    }
    const Ph = YA("[TracingHeaders]"),
      Gh = YA("[Web Vitals]"),
      Nh = 9e5,
      eh = ["CLS", "FCP", "INP", "LCP"],
      bh = ["INP", "LCP"],
      Qh = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      Th = "disabled",
      uh = "lazy_loading",
      jh = YA("[SessionRecording]"),
      Sh = [VR, MR, UR, FR, xR, yR, kR, mR, vR],
      zh = YA("[Heatmaps]");

    function Wh(XX) {
      return jC(XX) && "clientX" in XX && "clientY" in XX && BC(XX.clientX) && BC(XX.clientY)
    }
    const Zh = YA("[Product Tours]"),
      Jh = XX => {
        var RX;
        return !XX.config.disable_product_tours && !!(null === (RX = XX.persistence) || void 0 === RX ? void 0 : RX.get_property(lX))
      },
      ph = ["$set_once", "$set"],
      Bh = YA("[SiteApps]"),
      Vh = "Error while initializing PostHog app with config id ",
      Mh = (XX, RX) => (null == XX ? void 0 : XX.then) ? XX.then(RX) : RX(XX),
      Uh = "SDK is not enabled or survey functionality is not yet loaded",
      Fh = "Disabled. Not loading surveys.";
    var xh = class {
      constructor(XX, RX) {
        this._configSource = XX, this._initialClientState = RX, this.name = Md, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = XX => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!XX.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), ud.warn("Remote config unavailable. Not loading surveys.");
          const RX = XX.config.surveys;
          if (pC(RX)) return ud.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = MC(RX) ? RX : RX.length > 0, ud.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = XX => {
          this._activeMatchingSurveyCallbacks.slice().forEach((RX => this._notifyActiveMatchingSurveyCallback(RX, XX)))
        }
      }
      setup(XX) {
        if (!this._disposed) return this._initializingClient = XX, Mh(XX.kv.initialize(), (() => {
          if (this._initializingClient !== XX || this._disposed) return;
          this._initializingClient = void 0, this._client = XX;
          const RX = XX.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? RX.dispose() : (this._remoteConfigSubscription = RX, this.loadIfEnabled())
        }))
      }
      dispose() {
        var XX, RX, CX, fX, aX;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (XX = this._remoteConfigSubscription) || void 0 === XX || XX.dispose(), this._remoteConfigSubscription = void 0, null === (RX = this._surveyEventReceiver) || void 0 === RX || RX.dispose(), this._surveyEventReceiver = null, null === (CX = this._surveyManager) || void 0 === CX || null === (fX = CX.dispose) || void 0 === fX || fX.call(CX), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((XX => {
          XX.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (aX = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === aX || aX.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((XX => clearTimeout(XX))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var XX, RX;
        null === (XX = this._surveyManager) || void 0 === XX || null === (RX = XX.clearInMemoryInProgressSurveyState) || void 0 === RX || RX.call(XX);
        try {
          var CX;
          null === (CX = this._surveyEventReceiver) || void 0 === CX || CX.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const XX = [];
          for (let RX = 0; RX < localStorage.length; RX++) {
            const CX = localStorage.key(RX);
            ((null == CX ? void 0 : CX.startsWith("seenSurvey_")) || (null == CX ? void 0 : CX.startsWith("inProgressSurvey_"))) && XX.push(CX)
          }
          XX.forEach((XX => localStorage.removeItem(XX)))
        } catch (XX) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const XX = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void ud.info("Already initializing surveys, skipping...");
        if (XX.disableSurveys) return void ud.info(Fh);
        if (XX.cookielessMode && this._configSource.isOptedOut()) return void ud.info("Not loading surveys in cookieless mode without consent.");
        const RX = this._configSource.getExtensions();
        if (!RX) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (zC(this._isSurveysEnabled) && !XX.advancedEnableSurveys) return;
        const CX = this._isSurveysEnabled || XX.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const XX = RX.generateSurveys;
          if (XX) return this._completeSurveyInitialization(XX, CX), void(this._isInitializingSurveys = !1);
          const fX = RX.loadExternalDependency;
          if (!fX) return this._handleSurveyLoadError(qR), void(this._isInitializingSurveys = !1);
          fX((XX => {
            try {
              if (this._disposed) return;
              const RX = this._configSource.getExtensions();
              XX || !(null == RX ? void 0 : RX.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", XX) : this._completeSurveyInitialization(RX.generateSurveys, CX)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (XX) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", XX), XX
        }
      }
      _completeSurveyInitialization(XX, RX) {
        var CX, fX;
        if (this._disposed) return;
        this._surveyManager = XX(RX), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const aX = null === (CX = null !== (fX = this._client) && void 0 !== fX ? fX : this._initialClientState) || void 0 === CX ? void 0 : CX.kv.get(AR);
        aX && this._registerEventOrActionBasedSurveys(aX), ud.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(XX, RX) {
        this._surveyInitializationFailed = !0, ud.error(XX, RX), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: XX
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: XX
        })
      }
      onSurveysLoaded(XX) {
        return this._surveyCallbacks.push(XX), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((RX => RX !== XX))
        }
      }
      getSurveys(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var CX;
        const fX = null !== (CX = this._client) && void 0 !== CX ? CX : this._initialClientState;
        if (!fX || this._disposed) return;
        if (this._config.disableSurveys) return ud.info(Fh), XX([]);
        const aX = fX.kv.get(AR);
        if (aX && !RX) return XX(aX, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((RX => {
          let {
            surveys: CX,
            context: fX
          } = RX;
          this._disposed || XX(CX, fX)
        })).catch((XX => ud.error("Error in survey callback", XX)));
        const nX = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: fX.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((XX => {
          try {
            return this._handleSurveyResponse(fX, XX)
          } catch (XX) {
            return ud.error("Error processing surveys response", XX), this._handleSurveyResponse(fX, {
              statusCode: 0,
              error: XX
            })
          }
        }), (XX => this._handleSurveyResponse(fX, {
          statusCode: 0,
          error: XX
        })));
        this._getSurveysInFlightPromise = nX;
        const AX = () => {
          this._getSurveysInFlightPromise === nX && (this._getSurveysInFlightPromise = null)
        };
        nX.then((RX => {
          AX(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(RX.context), XX(RX.surveys, RX.context))
        }), AX).catch((XX => ud.error("Error in survey callback", XX)))
      }
      _sendSurveysRequest(XX, RX) {
        const CX = this._client;
        return CX ? CX.sendRequest(XX, RX) : new Promise((XX => XX({
          statusCode: 0,
          error: new Error(Uh)
        })))
      }
      _handleSurveyResponse(XX, RX) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: Uh
          }
        };
        const CX = RX.statusCode;
        if (200 !== CX || !RX.json) {
          const XX = `Surveys API could not be loaded, status: ${CX}`;
          return 0 !== CX ? ud.error(XX) : RX.error || ud.warn(XX), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: XX
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const fX = RX.json.surveys || [];
        return XX.kv.set({
          [AR]: fX,
          [oR]: Date.now()
        }), this._registerEventOrActionBasedSurveys(fX), {
          surveys: fX,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(XX) {
        var RX;
        const CX = XX.filter((XX => function(XX) {
          return !(!XX.start_date || XX.end_date)
        }(XX) && (Ld(XX) || function(XX) {
          var RX;
          return !!(null === (RX = XX.conditions) || void 0 === RX || null === (RX = RX.actions) || void 0 === RX || null === (RX = RX.values) || void 0 === RX ? void 0 : RX.length)
        }(XX))));
        null === (RX = this._surveyEventReceiver) || void 0 === RX || RX.replace(CX)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var XX, RX;
        const CX = null === (XX = null !== (RX = this._client) && void 0 !== RX ? RX : this._initialClientState) || void 0 === XX ? void 0 : XX.kv.get(oR);
        return BC(CX) && Date.now() - CX > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return BC(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(XX, RX) {
        var CX;
        const fX = {
          id: XX,
          current_iteration: null !== (CX = null == RX ? void 0 : RX.iteration) && void 0 !== CX ? CX : null
        };
        jd(fX);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (XX) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(XX) {
        for (const RX of this._surveyCallbacks) try {
          if (!XX.isLoaded) return RX([], XX);
          this.getSurveys(RX)
        } catch (XX) {
          ud.error("Error in survey callback", XX)
        }
      }
      getActiveMatchingSurveys(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!pC(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(XX, RX);
        ud.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(XX) {
        var RX, CX;
        if (this._disposed) return () => {};
        const fX = {
          callback: XX,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(fX), this._startActiveMatchingSurveyConditions();
        const aX = null === (RX = null !== (CX = this._client) && void 0 !== CX ? CX : this._initialClientState) || void 0 === RX ? void 0 : RX.kv.get(AR);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !aX && !pC(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(fX, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(fX), () => {
          var XX;
          fX.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((XX => XX !== fX)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (XX = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === XX || XX.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var XX, RX, CX;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (XX = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== XX || (this._activeMatchingSurveyConditionsUnsubscribe = null === (RX = (CX = this._configSource).onMatchingConditionsChanged) || void 0 === RX ? void 0 : RX.call(CX, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(XX, RX) {
        if (this._disposed || !XX.active) return;
        const CX = ++XX.revision,
          fX = fX => {
            if (!this._disposed && XX.active && CX === XX.revision) try {
              const CX = null != RX ? RX : {
                  isLoaded: !0
                },
                aX = JSON.stringify([fX, CX]);
              if (aX === XX.lastResult) return;
              XX.lastResult = aX, XX.callback(fX, CX)
            } catch (XX) {
              ud.error("Error in active matching surveys callback", XX)
            }
          };
        try {
          RX && !RX.isLoaded ? fX([]) : this.getActiveMatchingSurveys(fX)
        } catch (XX) {
          ud.error("Error in active matching surveys callback", XX)
        }
      }
      _getSurveyById(XX) {
        let RX = null;
        return this.getSurveys((CX => {
          var fX;
          RX = null !== (fX = CX.find((RX => RX.id === XX))) && void 0 !== fX ? fX : null
        })), RX
      }
      _checkSurveyEligibility(XX) {
        if (pC(this._surveyManager)) return {
          eligible: !1,
          reason: Uh
        };
        const RX = "string" == typeof XX ? this._getSurveyById(XX) : XX;
        return RX ? this._surveyManager.checkSurveyEligibility(RX) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(XX) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (pC(this._surveyManager)) return {
          eligible: !1,
          reason: Uh
        };
        const RX = "string" == typeof XX ? this._getSurveyById(XX) : XX;
        return RX ? this._surveyManager.checkSurveyRenderability(RX) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(XX) {
        if (pC(this._surveyManager)) return ud.warn("init was not called"), {
          visible: !1,
          disabledReason: Uh
        };
        const RX = this._checkSurveyRenderability(XX);
        return {
          visible: RX.eligible,
          disabledReason: RX.reason
        }
      }
      canRenderSurveyAsync(XX, RX) {
        return pC(this._surveyManager) ? (ud.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: Uh
        })) : new Promise((CX => {
          this.getSurveys((RX => {
            var fX;
            const aX = null !== (fX = RX.find((RX => RX.id === XX))) && void 0 !== fX ? fX : null;
            if (aX) {
              const XX = this._checkSurveyRenderability(aX);
              CX({
                visible: XX.eligible,
                disabledReason: XX.reason
              })
            } else CX({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), RX)
        }))
      }
      renderSurvey(XX, RX, CX) {
        var fX;
        if (!this._configSource.isCapturing()) return;
        if (pC(this._surveyManager)) return void ud.warn("init was not called");
        const aX = "string" == typeof XX ? this._getSurveyById(XX) : XX;
        if (!(null == aX ? void 0 : aX.id)) return void ud.warn("Survey not found");
        if (!Sd.includes(aX.type)) return void ud.warn(`Surveys of type ${aX.type} cannot be rendered in the app`);
        const nX = null == rR ? void 0 : rR.querySelector(RX);
        if (nX) {
          if (null === (fX = aX.appearance) || void 0 === fX ? void 0 : fX.surveyPopupDelaySeconds) {
            ud.info(`Rendering survey ${aX.id} with delay of ${aX.appearance.surveyPopupDelaySeconds} seconds`);
            const XX = setTimeout((() => {
              var RX, fX;
              this._renderTimeouts.delete(XX), !this._disposed && this._configSource.isCapturing() && (ud.info(`Rendering survey ${aX.id} with delay of ${null===(RX=aX.appearance)||void 0===RX?void 0:RX.surveyPopupDelaySeconds} seconds`), null === (fX = this._surveyManager) || void 0 === fX || fX.renderSurvey(aX, nX, CX), ud.info(`Survey ${aX.id} rendered`))
            }), 1e3 * aX.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(XX)
          }
          this._surveyManager.renderSurvey(aX, nX, CX)
        } else ud.warn("Survey element not found")
      }
      displaySurvey(XX, RX) {
        var CX;
        if (!this._configSource.isCapturing()) return;
        if (pC(this._surveyManager)) return void ud.warn("init was not called");
        const fX = this._getSurveyById(XX);
        if (!fX) return void ud.warn("Survey not found");
        let aX = fX;
        if ((null === (CX = fX.appearance) || void 0 === CX ? void 0 : CX.surveyPopupDelaySeconds) && RX.ignoreDelay && (aX = ua(ua({}, fX), {}, {
            appearance: ua(ua({}, fX.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), RX.displayType !== mL && RX.initialResponses && ud.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === RX.ignoreConditions) {
          const XX = this._checkSurveyEligibility(fX);
          if (!XX.eligible) return void ud.warn("Survey is not eligible to be displayed: ", XX.reason)
        }
        RX.displayType !== vL ? this._surveyManager.handlePopoverSurvey(aX, RX) : this.renderSurvey(aX, RX.selector, RX.properties)
      }
      cancelPendingSurvey(XX) {
        pC(this._surveyManager) ? ud.warn("init was not called") : this._surveyManager.cancelSurvey(XX)
      }
      handlePageUnload() {
        var XX, RX;
        null === (XX = this._surveyManager) || void 0 === XX || null === (RX = XX.handlePageUnload) || void 0 === RX || RX.call(XX)
      }
    };

    function yh(XX, RX, CX) {
      if (pC(XX)) return !1;
      switch (CX) {
        case "exact":
          return XX === RX;
        case "contains": {
          const CX = RX.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(CX, "i").test(XX)
        }
        case "regex":
          try {
            return new RegExp(RX).test(XX)
          } catch (XX) {
            return !1
          }
        default:
          return !1
      }
    }
    var kh = class {
        constructor(XX) {
          this._instance = XX, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new Xd, this._checkStep = (XX, RX) => this._checkStepEvent(XX, RX) && this._checkStepUrl(XX, RX) && this._checkStepElement(XX, RX) && this._checkStepProperties(XX, RX), this._checkStepEvent = (XX, RX) => !(null == RX ? void 0 : RX.event) || (null == XX ? void 0 : XX.event) === (null == RX ? void 0 : RX.event)
        }
        init() {
          var XX, RX;
          zC(null === (XX = this._instance) || void 0 === XX ? void 0 : XX._addCaptureHook) || (this._captureHookUnsubscribe = null === (RX = this._instance) || void 0 === RX ? void 0 : RX._addCaptureHook(((XX, RX) => {
            this.on(XX, RX)
          })))
        }
        dispose() {
          var XX, RX;
          null === (XX = this._captureHookUnsubscribe) || void 0 === XX || XX.call(this), this._captureHookUnsubscribe = void 0, null === (RX = this._instance) || void 0 === RX || null === (RX = RX.autocapture) || void 0 === RX || RX.setElementSelectors(new Set, this), this._debugEventEmitter = new Xd
        }
        register(XX) {
          var RX, CX;
          if (!zC(null === (RX = this._instance) || void 0 === RX ? void 0 : RX._addCaptureHook) && (XX.forEach((XX => {
              var RX;
              this._actionRegistry.add(XX), null === (RX = XX.steps) || void 0 === RX || RX.forEach((XX => {
                this._actionEvents.add((null == XX ? void 0 : XX.event) || "")
              }))
            })), null === (CX = this._instance) || void 0 === CX ? void 0 : CX.autocapture)) {
            const XX = new Set;
            this._actionRegistry.forEach((RX => {
              var CX;
              null === (CX = RX.steps) || void 0 === CX || CX.forEach((RX => {
                (null == RX ? void 0 : RX.selector) && XX.add(RX.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(XX, this)
          }
        }
        replace(XX) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(XX)
        }
        on(XX, RX) {
          null != RX && 0 != XX.length && (this._actionEvents.has(XX) || this._actionEvents.has(RX.event)) && this._actionRegistry.forEach((XX => {
            this._checkAction(RX, XX) && this._debugEventEmitter.emit("actionCaptured", XX.name)
          }))
        }
        _addActionHook(XX) {
          this.onAction("actionCaptured", (RX => XX(RX)))
        }
        _checkAction(XX, RX) {
          if (null == (null == RX ? void 0 : RX.steps)) return !1;
          for (const CX of RX.steps)
            if (this._checkStep(XX, CX)) return !0;
          return !1
        }
        onAction(XX, RX) {
          return this._debugEventEmitter.on(XX, RX)
        }
        _checkStepUrl(XX, RX) {
          if (null == RX ? void 0 : RX.url) {
            var CX;
            const fX = null == XX || null === (CX = XX.properties) || void 0 === CX ? void 0 : CX.$current_url;
            if (!fX || "string" != typeof fX) return !1;
            if (!yh(fX, RX.url, RX.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(XX, RX) {
          return !!this._checkStepHref(XX, RX) && !!this._checkStepText(XX, RX) && !!this._checkStepSelector(XX, RX)
        }
        _checkStepHref(XX, RX) {
          var CX;
          if (!(null == RX ? void 0 : RX.href)) return !0;
          const fX = this._getElementsList(XX);
          if (fX.length > 0) return fX.some((XX => yh(XX.href, RX.href, RX.href_matching || "exact")));
          const aX = (null == XX || null === (CX = XX.properties) || void 0 === CX ? void 0 : CX.$elements_chain) || "";
          return !!aX && yh(function(XX) {
            const RX = XX.match(/(?::|")href="(.*?)"/);
            return RX ? RX[1] : ""
          }(aX), RX.href, RX.href_matching || "exact")
        }
        _checkStepText(XX, RX) {
          var CX;
          if (!(null == RX ? void 0 : RX.text)) return !0;
          const fX = this._getElementsList(XX);
          if (fX.length > 0) return fX.some((XX => yh(XX.text, RX.text, RX.text_matching || "exact") || yh(XX.$el_text, RX.text, RX.text_matching || "exact")));
          const aX = (null == XX || null === (CX = XX.properties) || void 0 === CX ? void 0 : CX.$elements_chain) || "";
          return !!aX && (nX = function(XX) {
            const RX = [],
              CX = /(?::|")text="(.*?)"/g;
            let fX;
            for (; !pC(fX = CX.exec(XX));) RX.includes(fX[1]) || RX.push(fX[1]);
            return RX
          }(aX), AX = RX.text, oX = RX.text_matching || "exact", nX.some((XX => yh(XX, AX, oX))));
          var nX, AX, oX
        }
        _checkStepSelector(XX, RX) {
          var CX, fX;
          if (!(null == RX ? void 0 : RX.selector)) return !0;
          const aX = null == XX || null === (CX = XX.properties) || void 0 === CX ? void 0 : CX.$element_selectors;
          if (null == aX ? void 0 : aX.includes(RX.selector)) return !0;
          const nX = (null == XX || null === (fX = XX.properties) || void 0 === fX ? void 0 : fX.$elements_chain) || "";
          if (RX.selector_regex && nX) try {
            return new RegExp(RX.selector_regex).test(nX)
          } catch (XX) {
            return !1
          }
          return !1
        }
        _getElementsList(XX) {
          var RX;
          return null == (null == XX || null === (RX = XX.properties) || void 0 === RX ? void 0 : RX.$elements) ? [] : null == XX ? void 0 : XX.properties.$elements
        }
        _checkStepProperties(XX, RX) {
          return !(null == RX ? void 0 : RX.properties) || 0 === RX.properties.length || Pd(RX.properties.reduce(((XX, RX) => {
            const CX = TC(RX.value) ? RX.value.map(String) : null != RX.value ? [String(RX.value)] : [];
            return XX[RX.key] = {
              values: CX,
              operator: RX.operator || "exact"
            }, XX
          }), {}), null == XX ? void 0 : XX.properties)
        }
      },
      mh = class {
        constructor(XX, RX) {
          var CX, fX;
          this._pendingActivatedItems = [], this._instance = XX, this._onActivationChanged = RX, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (CX = this._instance) || void 0 === CX || null === (fX = CX.onSessionId) || void 0 === fX ? void 0 : fX.call(CX, (XX => this._onSessionIdChanged(XX)))
        }
        _shouldPersistArmedActivation(XX) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(XX) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(XX, RX) {
          return !!XX && Pd(XX.propertyFilters, null == RX ? void 0 : RX.properties)
        }
        _buildEventToItemMap(XX, RX) {
          const CX = new Map;
          return XX.forEach((XX => {
            var fX;
            null === (fX = XX.conditions) || void 0 === fX || null === (fX = fX[RX]) || void 0 === fX || null === (fX = fX.values) || void 0 === fX || fX.forEach((RX => {
              if (null == RX ? void 0 : RX.name) {
                const fX = CX.get(RX.name) || [];
                fX.push(XX.id), CX.set(RX.name, fX)
              }
            }))
          })), CX
        }
        _getMatchingItems(XX, RX, CX) {
          const fX = (CX === ZL ? this._eventToItems : this._cancelEventToItems).get(XX);
          let aX = [];
          return this._getItems((XX => {
            aX = XX.filter((XX => null == fX ? void 0 : fX.includes(XX.id)))
          })), aX.filter((fX => {
            var aX;
            const nX = null === (aX = fX.conditions) || void 0 === aX || null === (aX = aX[CX]) || void 0 === aX || null === (aX = aX.values) || void 0 === aX ? void 0 : aX.find((RX => RX.name === XX));
            return this._doesEventMatchFilter(nX, RX)
          }))
        }
        register(XX) {
          this._register(XX, !1)
        }
        replace(XX) {
          this._register(XX, !0)
        }
        _register(XX, RX) {
          var CX;
          zC(null === (CX = this._instance) || void 0 === CX ? void 0 : CX._addCaptureHook) || (this._setupEventBasedItems(XX, RX), this._setupActionBasedItems(XX, RX))
        }
        _setupActionBasedItems(XX, RX) {
          const CX = XX.filter((XX => {
            var RX;
            return null === (RX = XX.conditions) || void 0 === RX || null === (RX = RX.actions) || void 0 === RX || null === (RX = RX.values) || void 0 === RX ? void 0 : RX.length
          }));
          var fX;
          if (RX && this._actionToItems.clear(), 0 === CX.length) return void(RX && (null === (fX = this._actionMatcher) || void 0 === fX || fX.replace([])));
          this._actionMatcher || (this._actionMatcher = new kh(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((XX => this.onAction(XX))));
          const aX = [];
          CX.forEach((XX => {
            var RX;
            null === (RX = XX.conditions) || void 0 === RX || null === (RX = RX.actions) || void 0 === RX || RX.values.forEach((RX => {
              if (aX.push(RX), RX.name) {
                var CX;
                const fX = null !== (CX = this._actionToItems.get(RX.name)) && void 0 !== CX ? CX : [];
                fX.includes(XX.id) || fX.push(XX.id), this._actionToItems.set(RX.name, fX)
              }
            }))
          })), RX ? this._actionMatcher.replace(aX) : this._actionMatcher.register(aX)
        }
        _mergeItemMaps(XX, RX) {
          RX.forEach(((RX, CX) => {
            var fX;
            const aX = null !== (fX = XX.get(CX)) && void 0 !== fX ? fX : [];
            RX.forEach((XX => {
              aX.includes(XX) || aX.push(XX)
            })), XX.set(CX, aX)
          }))
        }
        _setupEventBasedItems(XX, RX) {
          var CX, fX;
          const aX = XX.filter((XX => {
              var RX, CX;
              return (null === (RX = XX.conditions) || void 0 === RX ? void 0 : RX.events) && (null === (CX = XX.conditions) || void 0 === CX || null === (CX = CX.events) || void 0 === CX || null === (CX = CX.values) || void 0 === CX ? void 0 : CX.length) > 0
            })),
            nX = XX.filter((XX => {
              var RX, CX;
              return (null === (RX = XX.conditions) || void 0 === RX ? void 0 : RX.cancelEvents) && (null === (CX = XX.conditions) || void 0 === CX || null === (CX = CX.cancelEvents) || void 0 === CX || null === (CX = CX.values) || void 0 === CX ? void 0 : CX.length) > 0
            })),
            AX = this._buildEventToItemMap(XX, ZL),
            oX = this._buildEventToItemMap(XX, JL);
          RX ? (this._eventToItems = AX, this._cancelEventToItems = oX) : (this._mergeItemMaps(this._eventToItems, AX), this._mergeItemMaps(this._cancelEventToItems, oX)), (0 !== aX.length || 0 !== nX.length || XX.some((XX => {
            var RX;
            return null === (RX = XX.conditions) || void 0 === RX || null === (RX = RX.actions) || void 0 === RX || null === (RX = RX.values) || void 0 === RX ? void 0 : RX.length
          }))) && (null !== (CX = this._captureHookUnsubscribe) && void 0 !== CX || (this._captureHookUnsubscribe = null === (fX = this._instance) || void 0 === fX ? void 0 : fX._addCaptureHook(((XX, RX) => {
            this.onEvent(XX, RX)
          }))))
        }
        onEvent(XX, RX) {
          var CX, fX;
          const aX = this._getLogger(),
            nX = (null == RX || null === (CX = RX.properties) || void 0 === CX ? void 0 : CX.$survey_id) || (null == RX || null === (fX = RX.properties) || void 0 === fX ? void 0 : fX.$product_tour_id);
          if (nX && this.getActivatedIds().includes(nX)) {
            const CX = this._activationOutcome(XX, nX, RX);
            if ("consume" === CX) return aX.info("event consumed activated item, removing it", {
              event: XX,
              itemId: nX
            }), void this._deactivateItems([nX]);
            if ("persist" === CX) return aX.info("shown item promoted to persisted activation", {
              event: XX,
              itemId: nX
            }), this._persistActivation(nX), void this._clearActivationTimestamps([nX])
          }
          if (this._cancelEventToItems.has(XX)) {
            const CX = this._getMatchingItems(XX, RX, JL);
            CX.length > 0 && (aX.info("cancel event matched, cancelling items", {
              event: XX,
              itemsToCancel: CX.map((XX => XX.id))
            }), this._deactivateItems(CX.map((XX => XX.id))), CX.forEach((XX => this._cancelPendingItem(XX.id))))
          }
          if (!this._eventToItems.has(XX)) return;
          aX.info("event name matched", {
            event: XX,
            eventPayload: RX,
            items: this._eventToItems.get(XX)
          });
          const AX = this._getMatchingItems(XX, RX, ZL);
          this._activateItems(AX.map((XX => XX.id)))
        }
        onAction(XX) {
          this._actionToItems.has(XX) && this._activateItems(this._actionToItems.get(XX) || [])
        }
        _activateItems(XX) {
          var RX, CX;
          if (0 === XX.length) return;
          const fX = !!(null === (RX = this._instance) || void 0 === RX || null === (CX = RX.get_session_id) || void 0 === CX ? void 0 : CX.call(RX)),
            aX = [];
          for (const nX of XX) fX && this._shouldPersistArmedActivation(nX) ? this._persistActivation(nX) && this._recordActivationTimestamp(nX) : aX.push(nX);
          aX.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...aX])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(XX) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((RX => RX !== XX));
          const RX = this._getPersistedActivatedIds();
          return !RX.includes(XX) && (this._setActivatedItems([...RX, XX]), this._stampActivationSession(), !0)
        }
        _deactivateItems(XX) {
          const RX = new Set(XX);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((XX => !RX.has(XX)));
          const CX = this._getRawPersistedActivatedIds(),
            fX = CX.filter((XX => !RX.has(XX)));
          fX.length !== CX.length && (this._setActivatedItems(fX), 0 === fX.length && this._clearActivationSession()), this._clearActivationTimestamps(XX), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var XX;
            null === (XX = this._onActivationChanged) || void 0 === XX || XX.call(this)
          } catch (XX) {
            this._getLogger().error("Error while handling activated items change", XX)
          }
        }
        _getRawActivationTimestamps() {
          var XX;
          const RX = this._getActivationTimestampsKey();
          if (!RX) return {};
          const CX = null === (XX = this._instance) || void 0 === XX || null === (XX = XX.persistence) || void 0 === XX ? void 0 : XX.props[RX];
          return CX && "object" == typeof CX ? CX : {}
        }
        _recordActivationTimestamp(XX) {
          if (!this._getActivationTimestampsKey()) return;
          const RX = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(ua(ua({}, RX), {}, {
            [XX]: Date.now()
          }))
        }
        _clearActivationTimestamps(XX) {
          if (!this._getActivationTimestampsKey()) return;
          const RX = this._getRawActivationTimestamps(),
            CX = {};
          let fX = !1;
          for (const [aX, nX] of Object.entries(RX)) XX.includes(aX) ? fX = !0 : CX[aX] = nX;
          fX && (SC(CX) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(CX))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(XX) {
          if (!this._getPersistedActivatedIds().includes(XX)) return;
          const RX = this._getRawActivationTimestamps()[XX];
          return BC(RX) ? RX : void 0
        }
        _getRawPersistedActivatedIds() {
          var XX;
          const RX = this._getActivatedKey();
          return (null === (XX = this._instance) || void 0 === XX || null === (XX = XX.persistence) || void 0 === XX ? void 0 : XX.props[RX]) || []
        }
        _getPersistedActivatedIds() {
          var XX, RX, CX;
          const fX = this._getRawPersistedActivatedIds();
          if (0 === fX.length) return [];
          const aX = null === (XX = this._instance) || void 0 === XX || null === (XX = XX.persistence) || void 0 === XX ? void 0 : XX.props[this._getActivatedSessionKey()],
            nX = null === (RX = this._instance) || void 0 === RX || null === (CX = RX.get_session_id) || void 0 === CX ? void 0 : CX.call(RX);
          return nX && aX === nX ? fX : []
        }
        _stampActivationSession() {
          var XX, RX;
          const CX = null === (XX = this._instance) || void 0 === XX || null === (RX = XX.get_session_id) || void 0 === RX ? void 0 : RX.call(XX);
          CX && this._setActivatedSession(CX)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(XX) {
          var RX;
          const CX = null === (RX = this._instance) || void 0 === RX || null === (RX = RX.persistence) || void 0 === RX ? void 0 : RX.props[this._getActivatedSessionKey()];
          if (CX && CX !== XX) {
            const XX = this._getRawPersistedActivatedIds(),
              RX = this._getRawActivationTimestamps();
            XX.length > 0 && (this._setActivatedItems([]), XX.filter((XX => BC(RX[XX]))).forEach((XX => this._cancelPendingItem(XX)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), XX.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((XX => !this._isItemPermanentlyIneligible(XX)))
        }
        dispose() {
          var XX, RX, CX;
          null === (XX = this._sessionIdUnsubscribe) || void 0 === XX || XX.call(this), this._sessionIdUnsubscribe = void 0, null === (RX = this._captureHookUnsubscribe) || void 0 === RX || RX.call(this), this._captureHookUnsubscribe = void 0, null === (CX = this._actionMatcher) || void 0 === CX || CX.dispose(), this._actionMatcher = void 0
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
      vh = class extends mh {
        constructor(XX, RX) {
          super(XX, RX)
        }
        _getActivatedKey() {
          return iR
        }
        _getActivatedSessionKey() {
          return LR
        }
        _getActivationTimestampsKey() {
          return cR
        }
        _writeActivationTimestamps(XX) {
          var RX;
          null === (RX = this._instance) || void 0 === RX || null === (RX = RX.persistence) || void 0 === RX || RX.register({
            $surveys_activated_timestamps: XX
          })
        }
        _clearActivationTimestampsStore() {
          var XX;
          null === (XX = this._instance) || void 0 === XX || null === (XX = XX.persistence) || void 0 === XX || XX.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(XX) {
          var RX;
          let CX;
          this._getItems((RX => {
            CX = RX.find((RX => RX.id === XX))
          }));
          const fX = null == CX || null === (RX = CX.appearance) || void 0 === RX ? void 0 : RX.surveyPopupDelaySeconds;
          return BC(fX) && fX > 0
        }
        _getShownEventName() {
          return ML
        }
        _getItems(XX) {
          var RX;
          null === (RX = this._instance) || void 0 === RX || RX.getSurveys(XX)
        }
        _cancelPendingItem(XX) {
          var RX;
          null === (RX = this._instance) || void 0 === RX || RX.cancelPendingSurvey(XX)
        }
        _getLogger() {
          return ud
        }
        _setActivatedItems(XX) {
          var RX;
          null === (RX = this._instance) || void 0 === RX || null === (RX = RX.persistence) || void 0 === RX || RX.register({
            $surveys_activated: XX
          })
        }
        _setActivatedSession(XX) {
          var RX;
          null === (RX = this._instance) || void 0 === RX || null === (RX = RX.persistence) || void 0 === RX || RX.register({
            $surveys_activated_session: XX
          })
        }
        _clearActivatedSession() {
          var XX;
          null === (XX = this._instance) || void 0 === XX || null === (XX = XX.persistence) || void 0 === XX || XX.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(XX, RX, CX) {
          var fX;
          if (XX === FL && !1 === (null == CX || null === (fX = CX.properties) || void 0 === fX ? void 0 : fX.$survey_completed)) return "ignore";
          let aX;
          return this._getItems((XX => {
            aX = XX.find((XX => XX.id === RX))
          })), !aX || function(XX) {
            var RX;
            return Ld(XX) && !!(null === (RX = XX.conditions) || void 0 === RX || null === (RX = RX.events) || void 0 === RX ? void 0 : RX.repeatedActivation) || "always" === XX.schedule
          }(aX) ? XX === ML ? "consume" : "ignore" : XX === ML ? "persist" : XX === UL || XX === FL ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      Kh = class {
        constructor(XX) {
          this._instance = XX
        }
        initialize() {}
        get(XX) {
          if ("string" == typeof XX) return this._instance.get_property(XX);
          const RX = {};
          for (const CX of XX) {
            const XX = this._instance.get_property(CX);
            zC(XX) || (RX[CX] = XX)
          }
          return RX
        }
        set(XX, RX) {
          this._instance.register("string" == typeof XX ? {
            [XX]: RX
          } : XX)
        }
        remove(XX) {
          "string" != typeof XX ? XX.forEach((XX => this._instance.unregister(XX))) : this._instance.unregister(XX)
        }
      },
      qh = class {
        constructor(XX) {
          this._instance = XX
        }
        get() {
          const XX = this._instance.config;
          return {
            disableSurveys: XX.disable_surveys,
            cookielessMode: !!XX.cookieless_mode,
            advancedEnableSurveys: XX.advanced_enable_surveys,
            requestTimeoutMs: XX.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const XX = null == oC ? void 0 : oC.__PosthogExtensions__;
          if (!XX) return;
          const {
            generateSurveys: RX,
            loadExternalDependency: CX
          } = XX;
          return {
            generateSurveys: RX ? XX => RX(this._instance, XX) : void 0,
            loadExternalDependency: CX ? XX => CX(this._instance, "surveys", XX) : void 0
          }
        }
        createEventReceiver(XX) {
          return new vh(this._instance, XX)
        }
        onMatchingConditionsChanged(XX) {
          const RX = this._instance._addCaptureHook((RX => {
              "$pageview" !== RX && RX !== ML && RX !== UL && RX !== FL || XX()
            })),
            CX = () => XX();
          rA(gR, "PHSurveyShown", CX);
          let fX = !1;
          const aX = this._instance.onFeatureFlags((() => {
            fX && XX()
          }));
          return fX = !0, () => {
            fX = !1, RX(), aX(), null == gR || gR.removeEventListener("PHSurveyShown", CX)
          }
        }
      };
    const lh = (null == gR ? void 0 : gR.location) ? gi(gR.location.hash, "__posthog") || gi(location.hash, "state") : null,
      Yh = "_postHogToolbarParams",
      Dh = YA("[Toolbar]"),
      Ih = YA("[FeatureFlags]"),
      wh = YA("[FeatureFlags]", {
        debugEnabled: !0
      }),
      Hh = "\" failed. Feature flags didn't load in time.",
      sh = [502, 504],
      Oh = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      gh = "connection_error",
      Eh = XX => {
        const RX = {};
        for (let CX = 0; XX.length > CX; CX++) RX[XX[CX]] = !0;
        return RX
      },
      th = XX => {
        const RX = {};
        for (const [CX, fX] of HA(XX || {})) fX && (RX[CX] = fX);
        return RX
      };
    var rh = class {
      constructor(XX) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = Ih, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const XX = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, XX && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var XX, RX;
          const CX = this._refreshIntervalMs,
            fX = null !== (XX = this._dueRefreshIntervalMs) && void 0 !== XX ? XX : CX;
          zC(CX) || zC(fX) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (RX = this._lastRefreshAt) && void 0 !== RX ? RX : 0) < fX || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? CX : Math.min(2 * fX, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var XX;
          "visible" === (null === (XX = this._document) || void 0 === XX ? void 0 : XX.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = XX
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(XX) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (XX) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = XX, this._logger = XX.logger.createLogger("[FeatureFlags]"), Mh(XX.kv.initialize(), (() => {
          this._initializingClient === XX && (this._initializingClient = void 0, this._client = XX, this._finishSetup(XX))
        }))
      }
      _finishSetup(XX) {
        var RX;
        if (this._client === XX) return this._window && rA(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = XX.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (RX = this._crossTabPersistence) || void 0 === RX ? void 0 : RX.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var XX;
        const RX = this._config.refreshIntervalMs,
          CX = !this._config.remoteRequestsDisabled && this._document && !zC(RX) && RX > 0 ? RX : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = CX), CX !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), zC(CX) || (this._refreshIntervalMs = CX, this._dueRefreshIntervalMs = CX, this._scheduleNextRefresh(), (null === (XX = this._document) || void 0 === XX ? void 0 : XX.addEventListener) && (rA(this._document, jX, this._onVisibilityChange), DA(Oh, (XX => {
          rA(this._document, XX, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        zC(this._refreshIntervalMs) || (zC(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var XX, RX;
        zC(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (XX = this._document) || void 0 === XX || null === (RX = XX.removeEventListener) || void 0 === RX || RX.call(XX, "visibilitychange", this._onVisibilityChange), DA(Oh, (XX => {
          var RX, CX;
          null === (RX = this._document) || void 0 === RX || null === (CX = RX.removeEventListener) || void 0 === CX || CX.call(RX, XX, this._onUserInteraction, {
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
        var XX, RX, CX;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "MX"), this._settleReloads(this._activeReloads, "MX"), this._client && (this._clearDebouncer(), null === (XX = this._dynamicProperties) || void 0 === XX || XX.dispose(), this._dynamicProperties = void 0, null === (RX = this._crossTabPersistenceUnsubscribe) || void 0 === RX || RX.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (CX = this._window) || void 0 === CX || CX.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(XX) {
        var RX;
        return this._bootstrapState && XX in this._bootstrapState ? this._bootstrapState[XX] : null === (RX = this._client) || void 0 === RX ? void 0 : RX.kv.get(XX)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var XX;
        return !zC(null === (XX = this._client) || void 0 === XX ? void 0 : XX.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(XX) {
        this._persist((() => {
          var RX;
          return null === (RX = this._client) || void 0 === RX ? void 0 : RX.kv.set(XX)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(XX, RX, CX) {
        if (!this._crossTabPersistence || !XX.$enabled_feature_flags) return;
        const fX = this._prop("$enabled_feature_flags") || {},
          aX = XX.$enabled_feature_flags || {},
          nX = RX.flags || RX.featureFlags,
          AX = RX.flags ? Object.entries(RX.flags).filter((XX => {
            let [, RX] = XX;
            return !(null == RX ? void 0 : RX.failed)
          })).map((XX => {
            let [RX] = XX;
            return RX
          })) : [],
          LX = !!RX.errorsWhileComputingFlags && !!RX.flags,
          GX = LX ? AX : CX && !TC(nX) ? Object.keys(nX || {}) : Array.from(new Set([...Object.keys(fX), ...Object.keys(aX)])),
          NX = this._prop("$feature_flag_payloads") || {},
          eX = XX.$feature_flag_payloads || {},
          bX = LX || CX ? GX : Array.from(new Set([...Object.keys(NX), ...Object.keys(eX)])),
          TX = !LX && !CX,
          uX = !!TX || GX,
          jX = !!TX || bX,
          SX = {
            [oX]: uX,
            [PX]: uX,
            [QX]: jX
          };
        XX.$feature_flag_details && (SX[iX] = uX);
        for (const oX of [dX, cX, hX]) zC(XX[oX]) || (SX[oX] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(SX)
      }
      _remove(XX) {
        this._persist((() => {
          var RX;
          return null === (RX = this._client) || void 0 === RX ? void 0 : RX.kv.remove(XX)
        }))
      }
      _persist(XX) {
        try {
          XX()
        } catch (XX) {
          this._logger.error("Failed to update feature flag persistence", XX)
        }
      }
      _rebuildEventProperties() {
        const XX = {};
        for (const fX of [oX, QX, dX, TX]) {
          const RX = this._prop(fX);
          zC(RX) || (XX[fX] = RX)
        }
        this._baseEventProperties = XX;
        const RX = ua({}, XX),
          CX = this._prop(PX);
        if (CX)
          for (const [fX, aX] of Object.entries(CX)) RX[`$feature/${fX}`] = aX;
        this._eventPropertiesWithFlagValues = RX
      }
      _isCacheStale() {
        const XX = this._config.cacheTtlMs;
        if (!XX || 0 >= XX) return !1;
        const RX = this._prop(cX);
        return "number" != typeof RX || Date.now() - RX > XX
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const XX = this._config.evaluationContexts;
        return (null == XX ? void 0 : XX.length) ? XX.filter((XX => {
          const RX = XX && "string" == typeof XX && XX.trim().length > 0;
          return RX || this._logger.error("Invalid evaluation context found:", XX, "Expected non-empty string"), RX
        })) : []
      }
      _getValidFlagKeys() {
        const XX = this._config.flagKeys;
        if (!zC(XX)) return XX.filter((XX => {
          const RX = XX && "string" == typeof XX && XX.trim().length > 0;
          return RX || this._logger.error("Invalid flag key found:", XX, "Expected non-empty string"), RX
        }))
      }
      initialize() {
        var XX, RX;
        const CX = this._config,
          fX = null !== (XX = null === (RX = CX.bootstrap) || void 0 === RX ? void 0 : RX.featureFlags) && void 0 !== XX ? XX : {};
        if (Object.keys(fX).length) {
          var aX, nX;
          const XX = null !== (aX = null === (nX = CX.bootstrap) || void 0 === nX ? void 0 : nX.featureFlagPayloads) && void 0 !== aX ? aX : {},
            RX = Object.keys(fX).filter((XX => !zC(fX[XX]))).reduce(((XX, RX) => (XX[RX] = fX[RX], XX)), {}),
            AX = Object.keys(XX).filter((XX => RX[XX])).reduce(((RX, CX) => (RX[CX] = XX[CX], RX)), {});
          return this._receivedFeatureFlags({
            featureFlags: RX,
            featureFlagPayloads: AX
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(XX, RX, CX) {
        var fX, aX;
        const nX = (null == CX ? void 0 : CX.merge) && null !== (fX = this._prop("$enabled_feature_flags")) && void 0 !== fX ? fX : {},
          AX = (null == CX ? void 0 : CX.merge) && null !== (aX = this._prop("$feature_flag_payloads")) && void 0 !== aX ? aX : {},
          oX = ua(ua({}, nX), XX),
          iX = ua(ua({}, AX), RX),
          LX = {};
        for (const [cX, dX] of Object.entries(oX)) LX[cX] = {
          key: cX,
          enabled: bn(dX),
          variant: Qn(dX),
          reason: void 0,
          metadata: zC(null == iX ? void 0 : iX[cX]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: iX[cX]
          }
        };
        this._receivedFeatureFlags({
          flags: LX
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const XX = this._prop(iX),
          RX = this._prop(TX),
          CX = this._prop(uX);
        if (!CX && !RX) return XX || {};
        const fX = wA({}, XX || {}),
          aX = [...new Set([...Object.keys(CX || {}), ...Object.keys(RX || {})])];
        for (const oX of aX) {
          var nX, AX;
          const XX = fX[oX],
            aX = null == RX ? void 0 : RX[oX],
            iX = zC(aX) ? null !== (nX = null == XX ? void 0 : XX.enabled) && void 0 !== nX && nX : !!aX,
            LX = zC(aX) ? null == XX ? void 0 : XX.variant : "string" == typeof aX ? aX : void 0,
            cX = null == CX ? void 0 : CX[oX],
            dX = ua(ua({}, XX), {}, {
              enabled: iX,
              variant: iX ? null != LX ? LX : null == XX ? void 0 : XX.variant : void 0
            });
          iX !== (null == XX ? void 0 : XX.enabled) && (dX.original_enabled = null == XX ? void 0 : XX.enabled), LX !== (null == XX ? void 0 : XX.variant) && (dX.original_variant = null == XX ? void 0 : XX.variant), cX && (dX.metadata = ua(ua({}, null == XX ? void 0 : XX.metadata), {}, {
            payload: cX,
            original_payload: null == XX || null === (AX = XX.metadata) || void 0 === AX ? void 0 : AX.payload
          })), fX[oX] = dX
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: XX,
          overriddenPayloads: CX,
          finalDetails: fX
        }), this._override_warning = !0), fX
      }
      getAllFeatureFlags() {
        const XX = this.getFlagVariants(),
          RX = this.getFlagPayloads();
        return Object.keys(XX).map((CX => {
          const fX = XX[CX];
          return {
            key: CX,
            enabled: bn(fX),
            variant: Qn(fX),
            payload: en(RX[CX])
          }
        }))
      }
      getFlagVariants() {
        const XX = this._prop(PX),
          RX = this._prop(TX);
        if (!RX) return XX || {};
        const CX = wA({}, XX || {}),
          fX = Object.keys(RX);
        for (let aX = 0; fX.length > aX; aX++) CX[fX[aX]] = RX[fX[aX]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: XX,
          overriddenFlags: RX,
          finalFlags: CX
        }), this._override_warning = !0), CX
      }
      getFlagPayloads() {
        const XX = this._prop(QX),
          RX = this._prop(uX);
        if (!RX) return XX || {};
        const CX = wA({}, XX || {}),
          fX = Object.keys(RX);
        for (let aX = 0; fX.length > aX; aX++) CX[fX[aX]] = RX[fX[aX]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: XX,
          overriddenPayloads: RX,
          finalPayloads: CX
        }), this._override_warning = !0), CX
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((XX => {
          try {
            XX()
          } catch (XX) {
            this._logger.error("Error while running feature flags reloading callback", XX)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((XX => {
          this._pendingReloads.add(XX), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(XX, RX) {
        XX.forEach((XX => XX({
          status: RX
        }))), XX.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(XX) {
        return this._reloadingHandlers.push(XX), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((RX => RX !== XX))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(XX) {
        this.$anon_distinct_id = XX
      }
      setReloadingPaused(XX) {
        this._reloadingDisabled = XX
      }
      resetFlagCallReported() {
        this._remove(eX)
      }
      _callFlagsEndpoint(XX) {
        var RX;
        this._clearDebouncer();
        const CX = this._client;
        if (!CX || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const fX = {
          token: CX.projectToken,
          distinct_id: CX.distinctId,
          groups: CX.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: ua(ua(ua({}, CX.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: CX.library.name,
            $lib_version: CX.library.version
          }),
          group_properties: this._prop(GX),
          timezone: li()
        };
        zC(CX.deviceId) || (fX.$device_id = CX.deviceId), ((null == XX ? void 0 : XX.disableFlags) || this._config.featureFlagsDisabled) && (fX.disable_flags = !0);
        const aX = this._getValidEvaluationEnvironments();
        aX.length && (fX.evaluation_contexts = aX);
        const nX = this._getValidFlagKeys();
        zC(nX) || (fX.flag_keys = nX);
        const AX = this._config.onlyEvaluateSurveyFeatureFlags,
          oX = "/flags/?v=2" + (AX ? "&only_evaluate_survey_feature_flags=true" : ""),
          iX = this._requestGeneration,
          cX = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = cX, this._requestInFlight = !0;
        const dX = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          hX = XX => {
            var RX, CX;
            const aX = null !== (RX = XX.json) && void 0 !== RX ? RX : {},
              nX = 200 !== XX.statusCode;
            if (this._requestInFlight = !1, iX !== this._requestGeneration) return void dX();
            if (this._trackStatusZeroReachability(XX.statusCode), nX || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), fX.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(cX, "skipped");
            this._flagsLoadedFromRemote = !nX;
            const oX = [];
            XX.error ? oX.push(XX.error instanceof Error && "AbortError" === XX.error.name ? "timeout" : XX.error instanceof Error ? gh : "unknown_error") : 200 !== XX.statusCode && oX.push(`api_error_${XX.statusCode}`), aX.errorsWhileComputingFlags && oX.push("errors_while_computing_flags");
            const hX = !!(null === (CX = aX.quotaLimited) || void 0 === CX ? void 0 : CX.includes("feature_flags"));
            hX && oX.push("quota_limited"), this._set({
              [LX]: oX
            }), hX ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : fX.disable_flags || this._receivedFeatureFlags(aX, nX, {
              partialResponse: AX
            }), this._settleReloads(cX, fX.disable_flags ? "skipped" : oX.length || !aX.flags && !aX.featureFlags ? "error" : "loaded"), dX()
          },
          PX = XX => {
            this._requestInFlight = !1, iX === this._requestGeneration ? (this._set({
              [LX]: [gh]
            }), this._logger.error("Feature flag request failed", XX), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(cX, "error"), dX()) : dX()
          };
        let NX = null !== (RX = this._config.requestMaxRetries) && void 0 !== RX ? RX : 1;
        const eX = () => NX > 0 && iX === this._requestGeneration,
          bX = () => {
            if (iX !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(cX, "skipped"), void dX();
            try {
              CX.sendRequest(oX, {
                target: "flags",
                method: "POST",
                body: fX,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((XX => {
                if ((XX => sh.includes(XX.statusCode) || (XX => 0 === XX.statusCode && XX.error instanceof Error && "AbortError" === XX.error.name)(XX))(XX) && eX()) return NX--, void setTimeout(bX, 500);
                hX(XX)
              })).catch(PX)
            } catch (XX) {
              PX(XX)
            }
          };
        bX()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return Di(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(XX) {
        this._consecutiveStatusZeroFailures = Ii(XX, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var CX;
        if (RX.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + XX + Hh);
        if (this._checkAndTriggerStaleRefresh()) return;
        const fX = this.getFeatureFlagResult(XX, RX);
        return null !== (CX = null == fX ? void 0 : fX.variant) && void 0 !== CX ? CX : null == fX ? void 0 : fX.enabled
      }
      getFeatureFlagDetails(XX) {
        return this.getFlagsWithDetails()[XX]
      }
      getFeatureFlagPayload(XX) {
        const RX = this.getFeatureFlagResult(XX, {
          send_event: !1
        });
        return null == RX ? void 0 : RX.payload
      }
      getFeatureFlagResult(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (RX.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + XX + Hh);
        if (this._checkAndTriggerStaleRefresh()) return;
        const CX = this.getFlagVariants(),
          fX = XX in CX,
          aX = CX[XX],
          nX = this.getFlagPayloads()[XX],
          AX = String(aX),
          oX = this._prop("$feature_flag_request_id") || void 0,
          iX = this._prop("$feature_flag_evaluated_at") || void 0;
        let LX, cX = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var dX;
          const XX = null === (dX = this._client) || void 0 === dX || null === (dX = dX.session) || void 0 === dX ? void 0 : dX.sessionId,
            RX = this._prop(bX);
          XX && XX !== RX && (cX = {}, LX = XX)
        }
        if (!RX.send_event && "send_event" in RX) LX && this._set({
          [eX]: cX,
          [bX]: LX
        });
        else if (XX in cX && cX[XX].includes(AX)) LX && this._set({
          [eX]: cX,
          [bX]: LX
        });
        else {
          var hX, PX, GX, NX, QX, TX, uX, jX, SX, zX, WX, ZX, JX;
          TC(cX[XX]) ? cX[XX].push(AX) : cX[XX] = [AX], this._set(ua({
            [eX]: cX
          }, LX ? {
            [bX]: LX
          } : {}));
          const RX = this.getFeatureFlagDetails(XX),
            CX = [...null !== (hX = this._prop("$feature_flag_errors")) && void 0 !== hX ? hX : []];
          zC(aX) && CX.push("flag_missing");
          const fX = {
            $feature_flag: XX,
            $feature_flag_response: aX,
            $feature_flag_payload: null != nX ? nX : null,
            $feature_flag_request_id: oX,
            $feature_flag_evaluated_at: iX,
            $feature_flag_bootstrapped_response: null !== (PX = null === (GX = this._config.bootstrap) || void 0 === GX || null === (GX = GX.featureFlags) || void 0 === GX ? void 0 : GX[XX]) && void 0 !== PX ? PX : null,
            $feature_flag_bootstrapped_payload: null !== (NX = null === (QX = this._config.bootstrap) || void 0 === QX || null === (QX = QX.featureFlagPayloads) || void 0 === QX ? void 0 : QX[XX]) && void 0 !== NX ? NX : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          zC(null == RX || null === (TX = RX.metadata) || void 0 === TX ? void 0 : TX.has_experiment) || (fX.$feature_flag_has_experiment = RX.metadata.has_experiment), zC(null == RX || null === (uX = RX.metadata) || void 0 === uX ? void 0 : uX.version) || (fX.$feature_flag_version = RX.metadata.version);
          const dX = null !== (jX = null == RX || null === (SX = RX.reason) || void 0 === SX ? void 0 : SX.description) && void 0 !== jX ? jX : null == RX || null === (zX = RX.reason) || void 0 === zX ? void 0 : zX.code;
          dX && (fX.$feature_flag_reason = dX), (null == RX || null === (WX = RX.metadata) || void 0 === WX ? void 0 : WX.id) && (fX.$feature_flag_id = RX.metadata.id), zC(null == RX ? void 0 : RX.original_variant) && zC(null == RX ? void 0 : RX.original_enabled) || (fX.$feature_flag_original_response = zC(RX.original_variant) ? RX.original_enabled : RX.original_variant), (null == RX || null === (ZX = RX.metadata) || void 0 === ZX ? void 0 : ZX.original_payload) && (fX.$feature_flag_original_payload = null == RX || null === (JX = RX.metadata) || void 0 === JX ? void 0 : JX.original_payload), CX.length && (fX.$feature_flag_error = CX.join(",")), this._captureFeatureFlagCalled(fX)
        }
        return fX ? {
          key: XX,
          enabled: !!aX,
          variant: "string" == typeof aX ? aX : void 0,
          payload: en(nX)
        } : void 0
      }
      _captureFeatureFlagCalled(XX) {
        try {
          var RX;
          null === (RX = this._client) || void 0 === RX || RX.capture("$feature_flag_called", XX)
        } catch (XX) {
          this._logger.error("Failed to capture feature flag call", XX)
        }
      }
      getRemoteConfigPayload(XX, RX) {
        this._getRemoteConfigPayload(XX, RX)
      }
      _getRemoteConfigPayload(XX, RX) {
        var CX = this;
        return DC((function*() {
          const fX = CX._client;
          if (!fX) return;
          const aX = {
              distinct_id: fX.distinctId,
              token: fX.projectToken,
              person_properties: {
                $lib: fX.library.name,
                $lib_version: fX.library.version
              }
            },
            nX = CX._getValidEvaluationEnvironments();
          nX.length && (aX.evaluation_contexts = nX);
          const AX = CX._getValidFlagKeys();
          let oX;
          zC(AX) || (aX.flag_keys = AX);
          try {
            var iX;
            const RX = null === (iX = (yield fX.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: aX,
              compression: CX._config.compression,
              sentAt: "body",
              timeoutMs: CX._config.requestTimeoutMs
            })).json) || void 0 === iX ? void 0 : iX.featureFlagPayloads;
            oX = (null == RX ? void 0 : RX[XX]) || void 0
          } catch (XX) {
            return void CX._logger.error("Remote config feature flag request failed", XX)
          }
          try {
            RX(oX)
          } catch (XX) {
            CX._logger.error("Remote config feature flag callback failed", XX)
          }
        }))()
      }
      isFeatureEnabled(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (RX.fresh && !this._flagsLoadedFromRemote) return RX.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + XX + Hh), RX.defaultValue;
        const CX = this.getFeatureFlag(XX, RX);
        return zC(CX) ? RX.defaultValue : !!CX
      }
      addFeatureFlagsHandler(XX) {
        this.featureFlagEventHandlers.push(XX)
      }
      removeFeatureFlagsHandler(XX) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((RX => RX !== XX))
      }
      receivedFeatureFlags(XX, RX, CX) {
        this._receivedFeatureFlags(XX, RX, CX)
      }
      _receivedFeatureFlags(XX, RX, CX) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const fX = function(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            aX = arguments.length > 4 ? arguments[4] : void 0,
            nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Ih;
          const AX = ((XX, RX) => {
              const CX = XX.flags;
              if (CX) {
                const RX = Object.fromEntries(Object.keys(CX).map((XX => {
                    var RX;
                    return [XX, null !== (RX = CX[XX].variant) && void 0 !== RX ? RX : CX[XX].enabled]
                  }))),
                  fX = Object.fromEntries(Object.keys(CX).filter((XX => CX[XX].enabled)).filter((XX => {
                    var RX;
                    return !zC(null === (RX = CX[XX].metadata) || void 0 === RX ? void 0 : RX.payload)
                  })).map((XX => {
                    var RX;
                    return [XX, null === (RX = CX[XX].metadata) || void 0 === RX ? void 0 : RX.payload]
                  })));
                return ua(ua({}, XX), {}, {
                  featureFlags: RX,
                  featureFlagPayloads: fX
                })
              }
              return XX.featureFlags && RX.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), XX
            })(XX, nX),
            LX = AX.flags,
            GX = AX.featureFlags,
            NX = AX.featureFlagPayloads;
          if (!GX) return;
          const eX = XX.requestId,
            bX = XX.evaluatedAt;
          if (TC(GX)) {
            nX.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const XX = {};
            if (GX)
              for (let RX = 0; GX.length > RX; RX++) XX[GX[RX]] = !0;
            return {
              [oX]: GX,
              [PX]: XX,
              [hX]: !1
            }
          }
          let TX = GX,
            uX = NX,
            jX = LX;
          if (null == aX ? void 0 : aX.partialResponse) {
            const XX = Object.keys(TX),
              aX = uX || {};
            TX = ua(ua({}, RX), TX), uX = ua(ua({}, CX), aX), XX.forEach((XX => {
              XX in aX || null == uX || delete uX[XX]
            })), jX = ua(ua({}, fX), jX)
          } else if (XX.errorsWhileComputingFlags)
            if (LX) {
              const XX = new Set(Object.keys(LX).filter((XX => {
                var RX;
                return !(null === (RX = LX[XX]) || void 0 === RX ? void 0 : RX.failed)
              })));
              TX = ua(ua({}, RX), Object.fromEntries(Object.entries(TX).filter((RX => {
                let [CX] = RX;
                return XX.has(CX)
              }))));
              const aX = Object.fromEntries(Object.entries(uX || {}).filter((RX => {
                let [CX] = RX;
                return XX.has(CX)
              })));
              uX = ua(ua({}, CX), aX), XX.forEach((XX => {
                XX in aX || null == uX || delete uX[XX]
              })), jX = ua(ua({}, fX), Object.fromEntries(Object.entries(jX || {}).filter((RX => {
                let [CX] = RX;
                return XX.has(CX)
              }))))
            } else TX = ua(ua({}, RX), TX), uX = ua(ua({}, CX), uX), jX = ua(ua({}, fX), jX);
          return ua(ua({
            [oX]: Object.keys(th(TX)),
            [PX]: TX || {},
            [QX]: uX || {},
            [iX]: jX || {},
            [hX]: !0 === XX.minimalFlagCalledEvents
          }, eX ? {
            [dX]: eX
          } : {}), bX ? {
            [cX]: bX
          } : {})
        }(XX, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), CX, this._logger);
        if (fX)
          if (!1 === (null == CX ? void 0 : CX.persist)) {
            const XX = !zC(this._client.kv.get(PX));
            this._bootstrapState = fX, XX || this._set(fX)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(fX, XX, !!(null == CX ? void 0 : CX.partialResponse)), this._set(fX);
        else RX && this._fallBackToPersistedFlags();
        RX || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(RX)
      }
      override(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: XX,
          suppressWarning: RX
        })
      }
      overrideFeatureFlags(XX) {
        this._overrideFeatureFlags(XX)
      }
      _overrideFeatureFlags(XX) {
        if (this._client) {
          if (!1 === XX) return this._remove([TX, uX]), this._fireFeatureFlagsCallbacks(), void wh.info("All overrides cleared");
          if (TC(XX)) return this._set({
            [TX]: Eh(XX)
          }), this._fireFeatureFlagsCallbacks(), void wh.info("Flag overrides set", {
            flags: XX
          });
          if (XX && "object" == typeof XX && ("flags" in XX || "payloads" in XX)) {
            var RX;
            const CX = XX;
            this._override_warning = Boolean(null !== (RX = CX.suppressWarning) && void 0 !== RX && RX);
            const fX = {},
              aX = CX.flags,
              nX = CX.payloads;
            return aX && (fX[TX] = TC(aX) ? Eh(aX) : aX), nX && (fX[uX] = nX), Object.keys(fX).length && this._set(fX), !1 === aX && !1 === nX ? this._remove([TX, uX]) : !1 === aX ? this._remove(TX) : !1 === nX && this._remove(uX), this._fireFeatureFlagsCallbacks(), !1 === aX ? wh.info("Flag overrides cleared") : aX && wh.info("Flag overrides set", {
              flags: aX
            }), void(!1 === nX ? wh.info("Payload overrides cleared") : nX && wh.info("Payload overrides set", {
              payloads: nX
            }))
          }
          if (XX && "object" == typeof XX) return this._set({
            [TX]: XX
          }), this._fireFeatureFlagsCallbacks(), void wh.info("Flag overrides set", {
            flags: XX
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: XX
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(XX) {
        if (this.addFeatureFlagsHandler(XX), this._hasLoadedFlags) {
          const {
            flags: RX,
            flagVariants: CX
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            XX(RX, CX)
          } catch (XX) {
            this._logger.error("Error while running feature flags callback", XX)
          }
        }
        return () => this.removeFeatureFlagsHandler(XX)
      }
      updateEarlyAccessFeatureEnrollment(XX, RX, CX) {
        var fX;
        const aX = (this._prop("$early_access_features") || []).find((RX => RX.flagKey === XX)),
          nX = {
            [`$feature_enrollment/${XX}`]: RX
          },
          AX = {
            $feature_flag: XX,
            $feature_enrollment: RX,
            $set: nX
          };
        aX && (AX.$early_access_feature_name = aX.name), CX && (AX.$feature_enrollment_stage = CX);
        const iX = ua(ua({}, this.getFlagVariants()), {}, {
          [XX]: RX
        });
        null === (fX = this._crossTabPersistence) || void 0 === fX || fX.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [XX],
          $enabled_feature_flags: [XX],
          $stored_person_properties: Object.keys(nX)
        }), this._set({
          [oX]: Object.keys(th(iX)),
          [PX]: iX,
          [NX]: ua(ua({}, this._prop("$stored_person_properties") || {}), nX)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var LX;
          null === (LX = this._client) || void 0 === LX || LX.capture("$feature_enrollment_update", AX)
        } catch (XX) {
          this._logger.error("Failed to capture early access feature enrollment", XX)
        }
      }
      getEarlyAccessFeatures(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          CX = arguments.length > 2 ? arguments[2] : void 0;
        const fX = this._prop(AX);
        !fX || RX ? this._getEarlyAccessFeatures(XX, CX) : XX(fX)
      }
      _getEarlyAccessFeatures(XX, RX) {
        var CX = this;
        return DC((function*() {
          const fX = CX._client;
          if (!fX) return;
          const aX = RX ? `&${RX.map((XX=>`stage=${XX}`)).join("&")}` : "";
          let nX;
          try {
            const XX = yield fX.sendRequest(`/api/early_access_features/?token=${fX.projectToken}${aX}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!XX.json) return;
            nX = XX.json.earlyAccessFeatures, CX._set({
              [AX]: nX
            })
          } catch (XX) {
            return void CX._logger.error("Early access feature request failed", XX)
          }
          try {
            XX(nX)
          } catch (XX) {
            CX._logger.error("Early access feature callback failed", XX)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const XX = this.getFlags(),
          RX = this.getFlagVariants();
        return {
          flags: XX.filter((XX => RX[XX])),
          flagVariants: Object.keys(RX).filter((XX => RX[XX])).reduce(((XX, CX) => (XX[CX] = RX[CX], XX)), {})
        }
      }
      _fireFeatureFlagsCallbacks(XX) {
        this._rebuildEventProperties();
        const {
          flags: RX,
          flagVariants: CX
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((fX => {
          try {
            fX(RX, CX, {
              errorsLoading: XX
            })
          } catch (XX) {
            this._logger.error("Error while running feature flags callback", XX)
          }
        }))
      }
      setPersonPropertiesForFlags(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(XX, RX)
      }
      _setPersonPropertiesForFlags(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const CX = this._prop("$stored_person_properties") || {},
          fX = (null == XX ? void 0 : XX.$set) || ((null == XX ? void 0 : XX.$set_once) ? {} : XX),
          aX = null == XX ? void 0 : XX.$set_once,
          nX = {};
        if (aX)
          for (const AX in aX)({}).hasOwnProperty.call(aX, AX) && (AX in CX || (nX[AX] = aX[AX]));
        this._set({
          [NX]: ua(ua(ua({}, CX), nX), fX)
        }), RX && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const CX = ua({}, this._prop("$stored_person_properties") || {});
        XX.forEach((XX => {
          delete CX[XX]
        })), this._set({
          [NX]: CX
        }), RX && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(NX), XX && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const CX = this._prop("$stored_group_properties") || {},
          fX = ua({}, CX);
        for (const aX of Object.keys(XX)) fX[aX] = ua(ua({}, CX[aX]), XX[aX]);
        this._set({
          [GX]: fX
        }), RX && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(XX) {
        if (XX) {
          const RX = this._prop("$stored_group_properties") || {};
          this._set({
            [GX]: ua(ua({}, RX), {}, {
              [XX]: {}
            })
          })
        } else this._remove(GX)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "MX"), this._settleReloads(this._activeReloads, "MX"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const XP = YA("[FeatureFlags]");
    var RP = class {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(XX, RX)
      }
      update(XX, RX) {
        this._snapshot = ((XX, RX) => {
          var CX, fX, aX, nX, AX, oX, iX, LX;
          return {
            bootstrap: {
              featureFlags: null !== (CX = null === (fX = XX.bootstrap) || void 0 === fX ? void 0 : fX.featureFlags) && void 0 !== CX ? CX : void 0,
              featureFlagPayloads: null !== (aX = null === (nX = XX.bootstrap) || void 0 === nX ? void 0 : nX.featureFlagPayloads) && void 0 !== aX ? aX : void 0
            },
            remoteRequestsDisabled: RX,
            featureFlagsDisabled: !!XX.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!XX.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!XX.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: XX.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (AX = XX.remote_config_refresh_interval_ms) && void 0 !== AX ? AX : 3e5,
            idleRefreshBackoff: zC(XX.remote_config_refresh_interval_ms),
            requestTimeoutMs: XX.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (oX = XX.feature_flag_request_max_retries) && void 0 !== oX ? oX : 1),
            compression: XX.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (iX = null !== (LX = XX.evaluation_contexts) && void 0 !== LX ? LX : XX.evaluation_environments) && void 0 !== iX ? iX : [],
            flagKeys: TC(XX.flag_keys) ? XX.flag_keys : void 0
          }
        })(XX, RX), !XX.evaluation_environments || XX.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (XP.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), zC(XX.flag_keys) || TC(XX.flag_keys) || XP.error("Invalid flag_keys found:", XX.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const CP = XX => kC(XX) && ("RangeError" === XX.name && 0 === XX.message.indexOf("Maximum call stack size exceeded") || "InternalError" === XX.name && "too much recursion" === XX.message),
      fP = YA("[Error tracking]"),
      aP = "webkit-masked-url:",
      nP = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      AP = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", aP],
      oP = ["__firefox__", "__gCrWeb"],
      iP = "Refusing to render web experiment since the viewer is a likely bot",
      LP = {
        icontains: (XX, RX) => RX.toLowerCase().indexOf(XX.toLowerCase()) > -1,
        not_icontains: (XX, RX) => -1 === RX.toLowerCase().indexOf(XX.toLowerCase()),
        regex: (XX, RX) => cd(RX, XX),
        not_regex: (XX, RX) => !cd(RX, XX),
        exact: (XX, RX) => RX === XX,
        is_not: (XX, RX) => RX !== XX
      },
      cP = YA("[Conversations]"),
      dP = "Conversations not available yet.";

    function hP(XX, RX) {
      var CX, fX, aX, nX, AX, oX, iX;
      const LX = null !== (CX = null == XX ? void 0 : XX.flushIntervalMs) && void 0 !== CX ? CX : 3e3,
        cX = null !== (fX = null == XX ? void 0 : XX.maxBufferSize) && void 0 !== fX ? fX : 100,
        dX = (null == RX ? void 0 : RX.consoleCapture) ? void 0 : null !== (aX = null == XX ? void 0 : XX.maxLogsPerInterval) && void 0 !== aX ? aX : 1e3,
        hX = zC(dX) ? Math.max(cX, 2048) : Math.max(cX, dX),
        PX = ua(ua({}, function() {
          let XX = "",
            RX = "";
          try {
            var CX;
            const fX = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              aX = null == fX || null === (CX = fX.navigator) || void 0 === CX ? void 0 : CX.userAgent;
            aX && ([XX, RX] = tf(aX))
          } catch (XX) {}
          return function(XX, RX) {
            const CX = function(XX) {
              if (XX) return {}.hasOwnProperty.call(WA, XX) ? WA[XX] : XX
            }(XX);
            return ua(ua({}, CX ? {
              "os.name": CX
            } : {}), RX ? {
              "os.version": RX
            } : {})
          }(XX, RX)
        }()), null == XX ? void 0 : XX.resourceAttributes);
      return {
        serviceName: null !== (nX = null !== (AX = null == PX ? void 0 : PX["service.name"]) && void 0 !== AX ? AX : null == XX ? void 0 : XX.serviceName) && void 0 !== nX ? nX : null == RX ? void 0 : RX.serviceNameDefault,
        serviceVersion: null !== (oX = null == PX ? void 0 : PX["service.version"]) && void 0 !== oX ? oX : null == XX ? void 0 : XX.serviceVersion,
        environment: null !== (iX = null == PX ? void 0 : PX["deployment.environment"]) && void 0 !== iX ? iX : null == XX ? void 0 : XX.environment,
        resourceAttributes: PX,
        beforeSend: null == XX ? void 0 : XX.beforeSend,
        flushIntervalMs: LX,
        maxBufferSize: cX,
        maxQueueSize: hX,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: LX,
        maxLogsPerInterval: dX,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const PP = ["debug", "log", "warn", "error", "info"],
      GP = XX => {
        for (; null == XX ? void 0 : XX.__rrweb_original__;) XX = XX.__rrweb_original__;
        return XX
      },
      NP = "console",
      eP = "__posthogHandledLogsRequestError",
      bP = (XX, RX) => {
        const CX = XX instanceof Error ? XX : new Error(RX);
        return CX[eP] = !0, CX
      },
      QP = XX => !!XX && "object" == typeof XX && !0 === XX[eP];
    var TP = class {
      get _coreLogger() {
        var XX = this;
        return ua(ua({}, this._logger), {}, {
          error: function() {
            for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
            CX.some(QP) || XX._logger.error(...CX)
          }
        })
      }
      constructor(XX, RX) {
        var CX;
        this._configSource = XX, this._getSdkContext = RX, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = YA("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var XX, RX;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (XX = this._core) || void 0 === XX || XX.onReconnect(), null === (RX = this._consoleCore) || void 0 === RX || RX.onReconnect())
        }, this._isLogsEnabled = !!(null === (CX = XX.get()) || void 0 === CX ? void 0 : CX.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (fX) {
            this._window = void 0
          }
          this._window && (rA(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(XX, RX, CX, fX) {
        this._listenForReconnect();
        const aX = hP(this._configSource.get(), CX);
        return [new yA(this._createHost(XX, RX), aX, this._coreLogger, (() => this._getSdkContext()), (XX => XX()), void 0, fX), aX]
      }
      _getCore() {
        const XX = this._configSource.get();
        var RX;
        return this._core && this._resolvedFrom === XX || (null === (RX = this._core) || void 0 === RX || RX.reset(), this._resolvedFrom = XX, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (XX => {
          this._queue = XX
        }))), this._core
      }
      _getConsoleCore() {
        const XX = this._configSource.get();
        var RX;
        return this._consoleCore && this._consoleResolvedFrom === XX || (null === (RX = this._consoleCore) || void 0 === RX || RX.reset(), this._consoleResolvedFrom = XX, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (XX => {
          this._consoleQueue = XX
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, NP)), this._consoleCore
      }
      setup(XX) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = XX, this._logger = XX.logger.createLogger("[logs]"), Mh(XX.kv.initialize(), (() => {
          this._disposed || this._finishSetup(XX)
        }))
      }
      _finishSetup(XX) {
        var RX;
        this._listenForReconnect(), (null === (RX = this._configSource.get()) || void 0 === RX ? void 0 : RX.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && XX.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let CX = !1;
        const fX = XX.onRemoteConfig((XX => {
          var RX;
          CX = XX.ok && !0 === (null === (RX = XX.config.logs) || void 0 === RX ? void 0 : RX.captureConsoleLogs), this.onRemoteConfig(XX)
        }));
        this._disposed ? fX.dispose() : (this._remoteConfigSubscription = fX, CX || this.loadIfEnabled())
      }
      dispose() {
        var XX, RX, CX, fX, aX, nX, AX;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (XX = this._remoteConfigSubscription) || void 0 === XX || XX.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (RX = this._window) || void 0 === RX || RX.removeEventListener("online", this._onReconnect), null === (CX = this._consoleLogsDispose) || void 0 === CX || CX.call(this), this._consoleLogsDispose = void 0, null === (fX = this._core) || void 0 === fX || fX.clearQueue(), null === (aX = this._consoleCore) || void 0 === aX || aX.clearQueue(), null === (nX = this._core) || void 0 === nX || nX.reset(), null === (AX = this._consoleCore) || void 0 === AX || AX.reset())
      }
      onRemoteConfig(XX) {
        var RX, CX;
        if (this._disposed) return;
        const fX = XX.ok ? null === (RX = XX.config.logs) || void 0 === RX ? void 0 : RX.captureConsoleLogs : void 0;
        pC(fX) ? this._stopRecorderStartedByPersistedHint() : (null === (CX = this._client) || void 0 === CX || CX.kv.set(this._configSource.captureHintKey, !!fX), fX ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var XX, RX, CX, fX;
        this._stopConsoleRecorder(), null === (XX = this._core) || void 0 === XX || XX.clearQueue(), this._queue = [], null === (RX = this._core) || void 0 === RX || RX.reset(), null === (CX = this._consoleCore) || void 0 === CX || CX.clearQueue(), this._consoleQueue = [], null === (fX = this._consoleCore) || void 0 === fX || fX.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(XX) {
        !this._disposed && this._client && this._getCore().captureLog(XX)
      }
      captureConsoleLog(XX) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(XX)
      }
      captureBufferedConsoleLog(XX, RX, CX) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(XX, {
          context: RX,
          occurredAtMs: CX
        })
      }
      _onOptOut() {
        var XX;
        this._stopConsoleRecorder(), null === (XX = this._consoleCore) || void 0 === XX || XX.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var XX, RX = this;
        if (this._isRecordingConsole || !(null === (XX = this._window) || void 0 === XX ? void 0 : XX.console)) return;
        const CX = hP(this._configSource.get()).maxBufferSize;
        let fX = !0;
        this._consoleRecorderUnpatchers.push((() => {
          fX = !1
        }));
        for (const aX of PP) {
          let nX;
          try {
            nX = GP(this._window.console[aX])
          } catch (XX) {
            continue
          }
          nX && this._consoleRecorderUnpatchers.push(hh(this._window.console, aX, (XX => {
            const AX = function() {
              for (var nX = arguments.length, AX = new Array(nX), oX = 0; oX < nX; oX++) AX[oX] = arguments[oX];
              try {
                fX && RX._recordConsoleEntry(aX, AX, CX)
              } catch (aX) {}
              return XX.apply(RX._window.console, AX)
            };
            return AX.__rrweb_original__ = nX, AX
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(XX, RX, CX) {
        var fX;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== RX.length)
          if (null === (fX = this._client) || void 0 === fX ? void 0 : fX.canCapture) {
            if (CX > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: XX,
                  args: RX,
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
          for (const XX of this._consoleRecorderUnpatchers) XX();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const XX = this._consoleBuffer;
        return this._stopConsoleRecorder(), XX
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (XX, RX) => this.captureLog({
            body: XX,
            level: "trace",
            attributes: RX
          }),
          debug: (XX, RX) => this.captureLog({
            body: XX,
            level: "debug",
            attributes: RX
          }),
          info: (XX, RX) => this.captureLog({
            body: XX,
            level: "info",
            attributes: RX
          }),
          warn: (XX, RX) => this.captureLog({
            body: XX,
            level: "warn",
            attributes: RX
          }),
          error: (XX, RX) => this.captureLog({
            body: XX,
            level: "error",
            attributes: RX
          }),
          fatal: (XX, RX) => this.captureLog({
            body: XX,
            level: "fatal",
            attributes: RX
          })
        }), this._capture_logger
      }
      flushLogs(XX) {
        this._client && (XX ? this._flushViaTransport(XX) : (this._core && this._core.flush().catch((XX => this._logFlushError(XX))), this._consoleCore && this._consoleCore.flush().catch((XX => this._logFlushError(XX)))))
      }
      flush() {
        var XX = this;
        return DC((function*() {
          var RX, CX;
          const fX = null === (RX = XX._core) || void 0 === RX ? void 0 : RX.flush().catch((RX => XX._logFlushError(RX))),
            aX = null === (CX = XX._consoleCore) || void 0 === CX ? void 0 : CX.flush().catch((RX => XX._logFlushError(RX)));
          yield fX, yield aX
        }))()
      }
      _logFlushError(XX) {
        QP(XX) || this._logger.error("PostHog logs flush failed:", XX)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const XX = this._getConsoleLoader();
        if (XX) {
          this._isLoading = !0;
          try {
            XX(((XX, RX) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (XX || !RX) this._logger.error("Could not load logs script", XX), this._stopConsoleRecorder();
                else {
                  const XX = this._takeConsoleBuffer();
                  this._consoleLogsDispose = RX.initialize(this._client), this._isLoaded = !0, XX.length > 0 && RX.replay(this._client, XX)
                }
            }))
          } catch (XX) {
            throw this._isLoading = !1, XX
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(XX, RX) {
        const CX = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !CX.canCapture
          },
          getPersistedProperty: RX => RX === iC.LogsQueue ? XX() : void 0,
          setPersistedProperty(XX, CX) {
            XX === iC.LogsQueue && RX(null != CX ? CX : [])
          },
          _sendLogsBatch: XX => this._sendLogsBatch(XX),
          getLibraryId: () => CX.library.name,
          getLibraryVersion: () => CX.library.version
        }
      }
      _sendLogsBatch(XX) {
        return new Promise((RX => {
          if (Di(this._consecutiveStatusZeroFailures, 3)) return void RX({
            kind: "fatal",
            error: bP(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let CX = !1;
          const fX = XX => {
              CX || (CX = !0, clearTimeout(aX), RX(XX))
            },
            aX = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), fX({
                kind: "retry-later",
                error: bP(void 0, "logs request timed out")
              })
            }), 9e4),
            nX = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: XX,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((XX => {
            var RX;
            const CX = XX.statusCode;
            this._trackEndpointReachability(CX, nX), CX >= 200 && 300 > CX ? fX({
              kind: "ok"
            }) : 413 === CX ? fX({
              kind: "too-large"
            }) : 0 !== CX && 408 !== CX && 429 !== CX && 500 > CX ? fX({
              kind: "fatal",
              error: new Error(`logs request failed with status ${CX}`)
            }) : 0 === CX ? (XX.error || this._logger.warn("Logs request failed before receiving an HTTP response"), fX({
              kind: "retry-later",
              error: bP(XX.error, "logs request failed before receiving an HTTP response")
            })) : fX({
              kind: "retry-later",
              error: null !== (RX = XX.error) && void 0 !== RX ? RX : new Error(`logs request failed with status ${CX}`)
            })
          }), (XX => {
            fX({
              kind: "retry-later",
              error: XX
            })
          }))
        }))
      }
      _trackEndpointReachability(XX, RX) {
        (0 !== XX || RX) && (this._consecutiveStatusZeroFailures = Ii(XX, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(XX) {
        this._queue.length > 0 && this._drainQueueViaTransport(XX, this._queue, this._resolvedConfig, this._client.library.name, (XX => {
          this._queue = XX
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(XX, this._consoleQueue, this._consoleResolvedConfig, NP, (XX => {
          this._consoleQueue = XX
        }))
      }
      _drainQueueViaTransport(XX, RX, CX, fX, aX) {
        if (0 === RX.length) return;
        const nX = RX.map((XX => XX.record));
        aX([]);
        const AX = MA(nX, VA(CX, this._client.library.name, this._client.library.version), fX, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: AX,
          compression: "best-available",
          transport: XX,
          timeoutMs: 6e4
        }).catch((XX => this._logFlushError(XX)))
      }
    };
    const uP = YA("[NetworkMetrics]"),
      jP = () => {
        var XX;
        return (null == gR || null === (XX = gR.performance) || void 0 === XX ? void 0 : XX.now) ? gR.performance.now() : Date.now()
      },
      SP = {
        "http:": 80,
        "https:": 443
      },
      zP = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      WP = (XX, RX) => {
        var CX;
        const fX = String(RX);
        return {
          method: String(XX).toUpperCase(),
          url: (null === (CX = Hi(fX)) || void 0 === CX ? void 0 : CX.href) || fX
        }
      },
      ZP = function(XX, RX, CX, fX, aX, nX) {
        let AX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var oX, iX;
          const LX = aX();
          if (!LX) return;
          const cX = CX || void 0,
            dX = jP() - fX,
            hX = Hi(RX.url);
          if (hX && "http:" !== hX.protocol && "https:" !== hX.protocol) return;
          const PX = {
              url: (null == hX ? void 0 : hX.href) || RX.url,
              method: RX.method
            },
            GX = uC(LX.name) ? LX.name(PX) : WC(LX.name) ? LX.name : "http.client.request.duration";
          if (!GX) return;
          const NX = AX && !cX ? void 0 : ((XX, RX) => XX ? 400 > XX ? void 0 : String(XX) : (null == RX ? void 0 : RX.name) || "_OTHER")(cX, nX),
            eX = ua(ua(ua(ua(ua({}, (XX => {
              const RX = zP.has(XX) ? XX : "_OTHER";
              return ua({
                "http.request.method": RX
              }, "_OTHER" === RX && XX !== RX ? {
                "http.request.method_original": XX
              } : {})
            })(PX.method)), hX ? (XX => {
              return {
                "server.address": XX.hostname.startsWith("[") && XX.hostname.endsWith("]") ? XX.hostname.slice(1, -1) : XX.hostname,
                "server.port": Number(XX.port) || SP[XX.protocol],
                "url.scheme": XX.protocol.slice(0, -1),
                "url.template": (RX = XX.pathname, RX.split("/").map((XX => (XX => /^\d+$/.test(XX) || XX.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(XX))(XX) ? ":id" : XX)).join("/"))
              };
              var RX
            })(hX) : {}), cX ? {
              "http.response.status_code": cX
            } : {}), NX ? {
              "error.type": NX
            } : {}), null === (oX = LX.attributes) || void 0 === oX ? void 0 : oX.call(LX, PX, {
              status: cX,
              durationMs: dX
            }));
          null === (iX = XX.metrics) || void 0 === iX || iX.histogram(GX, dX, {
            unit: "ms",
            attributes: eX
          })
        } catch (XX) {
          uP.error("Failed to record network metric", XX)
        }
      },
      JP = () => {},
      pP = (XX, RX) => uC(null == gR ? void 0 : gR.fetch) ? hh(gR, "fetch", (CX => function() {
        for (var fX = arguments.length, aX = new Array(fX), nX = 0; nX < fX; nX++) aX[nX] = arguments[nX];
        const AX = jP(),
          oX = CX.apply(this, aX);
        if (!RX()) return oX;
        try {
          var iX, LX, cX;
          const [CX, fX] = aX, nX = WP(null !== (iX = null !== (LX = null == fX ? void 0 : fX.method) && void 0 !== LX ? LX : null == CX ? void 0 : CX.method) && void 0 !== iX ? iX : "GET", null !== (cX = null == CX ? void 0 : CX.url) && void 0 !== cX ? cX : CX);
          return oX.then((CX => (ZP(XX, nX, null == CX ? void 0 : CX.status, AX, RX, void 0, !0), CX)), (CX => {
            throw ZP(XX, nX, void 0, AX, RX, CX), CX
          }))
        } catch (XX) {
          return uP.error("Failed to observe fetch", XX), oX
        }
      })) : JP,
      BP = (XX, RX) => {
        var CX;
        const fX = null == gR || null === (CX = gR.XMLHttpRequest) || void 0 === CX ? void 0 : CX.prototype;
        if (!fX) return JP;
        const aX = new WeakMap,
          nX = hh(fX, "open", (XX => function() {
            for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
            try {
              (() => Jc.has(this))() || aX.set(this, WP(CX[0], CX[1]))
            } catch (XX) {
              uP.error("Failed to observe XHR open", XX)
            }
            return XX.apply(this, CX)
          })),
          AX = hh(fX, "send", (CX => function() {
            let fX;
            try {
              const CX = aX.get(this);
              if (CX && RX()) {
                const aX = jP();
                fX = () => {
                  this.removeEventListener("loadend", fX), ZP(XX, CX, this.status, aX, RX)
                }, rA(this, "loadend", fX)
              }
            } catch (XX) {
              uP.error("Failed to observe XHR send", XX)
            }
            try {
              for (var nX = arguments.length, AX = new Array(nX), oX = 0; oX < nX; oX++) AX[oX] = arguments[oX];
              return CX.apply(this, AX)
            } catch (XX) {
              throw fX && this.removeEventListener("loadend", fX), XX
            }
          }));
        return () => {
          nX(), AX()
        }
      },
      VP = new WeakMap,
      MP = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      UP = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function FP(XX) {
      if (XX) return !0 === XX ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== XX.intent,
        model: !1 !== XX.model
      }
    }

    function xP(XX, RX) {
      return {}.hasOwnProperty.call(XX, RX)
    }

    function yP(XX, RX) {
      const CX = Object.create(XX);
      return RX && Object.defineProperty(CX, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: RX
      }), CX
    }

    function kP(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!WC(XX)) return;
      const fX = XX.trim();
      return fX ? (CX ? function(XX, RX) {
        return function(XX) {
          return XX.length >= 10240 && (Un.test(XX) || function(XX) {
            const RX = yn.exec(XX);
            if (!RX) return !1;
            let CX;
            try {
              CX = decodeURIComponent(XX.slice(RX[0].length))
            } catch (XX) {
              return !1
            }
            return kn.test(CX.replace(/[\r\n]/g, ""))
          }(XX) || xn.test(XX) && Fn.test(XX))
        }(XX) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(XX, RX, CX) {
          const fX = 4 * CX.maxStringLength;
          if (XX.length > fX) {
            const aX = RX(XX.slice(0, function(XX, RX) {
              let CX = RX;
              for (; CX > 0 && !qn.test(XX[CX - 1]);) CX--;
              return CX
            }(XX, fX)));
            if (aX.length >= 2 * CX.maxStringLength) return aX + CX.truncationSuffix
          }
          return RX(XX)
        }(XX, (XX => function(XX) {
          return hA(XX, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(XX) {
          let RX = XX.replace(On, " ");
          return RX = RX.replace(gn, Mn), RX = RX.replace(En, Mn), RX = RX.replace(tn, `$1${Mn}`), RX = RX.replace(XA, NA), RX = RX.replace(rn, Mn), RX = RX.replace(CA, `$1${Mn}`), RX = RX.replace(fA, `$1${Mn}`), RX
        }(PA(XX)))), RX)
      }(fX, UP) : fX).slice(0, RX) : void 0
    }

    function mP(XX) {
      try {
        return jC(XX) && !0 === XX.isError
      } catch (XX) {
        return !1
      }
    }
    const vP = {
        featureFlags: class extends rh {
          constructor(XX) {
            const RX = new RP(XX.config, XX._shouldDisableFlags());
            super(RX), this.name = Bd, this._instance = XX, this._mutableConfigSource = RX
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(XX, RX) {
            this._mutableConfigSource.update(XX, RX), this._onConfigUpdated()
          }
        }
      },
      KP = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var XX;
            return !!(null === (XX = this._lazyLoadedSessionRecording) || void 0 === XX ? void 0 : XX.isStarted)
          }
          get status() {
            var XX, RX;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (XX = null === (RX = this._lazyLoadedSessionRecording) || void 0 === RX ? void 0 : RX.status) && void 0 !== XX ? XX : this._recordingStatus
          }
          constructor(XX) {
            if (this._instance = XX, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = Th, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var XX, RX;
                if (!(null == rR ? void 0 : rR.visibilityState) || "visible" === rR.visibilityState) return !0;
                const CX = null == gR || null === (XX = gR.performance) || void 0 === XX || null === (RX = XX.getEntriesByType) || void 0 === RX ? void 0 : RX.call(XX, "visibility-state");
                return !(null == CX ? void 0 : CX.length) || CX.some((XX => "visible" === XX.name))
              })(), this._onVisibilityChange = () => {
                var XX, RX;
                "visible" === (null == rR ? void 0 : rR.visibilityState) && (this._documentWasEverVisible = !0, null === (XX = this._lazyLoadedSessionRecording) || void 0 === XX || null === (RX = XX.setDocumentWasEverVisible) || void 0 === RX || RX.call(XX, !0))
              }, !this._instance.sessionManager) throw jh.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == rR ? void 0 : rR.addEventListener) && rA(rR, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: XX = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var RX;
            this._sessionRecordingDisposed = !0, null == rR || null === (RX = rR.removeEventListener) || void 0 === RX || RX.call(rR, "visibilitychange", this._onVisibilityChange), XX ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var XX;
            const RX = !!(null === (XX = this._instance.get_property("$session_recording_remote_config")) || void 0 === XX ? void 0 : XX.enabled),
              CX = !this._config.disable_session_recording,
              fX = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return gR && RX && CX && !fX
          }
          startIfEnabledOrStop(XX) {
            var RX;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (RX = this._lazyLoadedSessionRecording) || void 0 === RX ? void 0 : RX.isStarted)) return;
            const CX = !zC(Object.assign) && !zC(Array.from);
            this._isRecordingEnabled && CX ? (this._lazyLoadAndStart(XX), jh.info("starting")) : (this._recordingStatus = Th, this.stopRecording())
          }
          _lazyLoadAndStart(XX) {
            var RX, CX;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = uh), (null == oC || null === (RX = oC.__PosthogExtensions__) || void 0 === RX || null === (RX = RX.rrweb) || void 0 === RX ? void 0 : RX.record) && (null === (CX = oC.__PosthogExtensions__) || void 0 === CX ? void 0 : CX.initSessionRecording)) this._onScriptLoaded(XX);
              else {
                var fX, aX;
                const RX = this._instance.sessionManager;
                null === (fX = oC.__PosthogExtensions__) || void 0 === fX || null === (aX = fX.loadExternalDependency) || void 0 === aX || aX.call(fX, this._instance, this._scriptName, (CX => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === RX) return CX ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), jh.error("could not load recorder", CX)) : void this._onScriptLoaded(XX);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var XX, RX;
            null === (XX = this._persistFlagsOnSessionListener) || void 0 === XX || XX.call(this), this._persistFlagsOnSessionListener = void 0, null === (RX = this._lazyLoadedSessionRecording) || void 0 === RX || RX.stop()
          }
          _discardRecording() {
            let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var RX, CX;
            null === (RX = this._persistFlagsOnSessionListener) || void 0 === RX || RX.call(this), this._persistFlagsOnSessionListener = void 0, null === (CX = this._lazyLoadedSessionRecording) || void 0 === CX || CX.discard({
              discardProducerEvents: XX
            })
          }
          _resetSampling() {
            var XX, RX;
            null === (XX = this._persistence) || void 0 === XX || XX.unregister("$session_is_sampled"), null === (RX = this._persistence) || void 0 === RX || RX.unregister("$replay_sample_rate")
          }
          _validateSampleRate(XX, RX) {
            if (pC(XX)) return null;
            const CX = BC(XX) ? XX : parseFloat(XX);
            return "number" != typeof(fX = CX) || !Number.isFinite(fX) || 0 > fX || fX > 1 ? (jh.warn(`${RX} must be between 0 and 1. Ignoring invalid value:`, XX), null) : CX;
            var fX
          }
          _persistRemoteConfig(XX) {
            if (this._persistence) {
              var RX, CX;
              const fX = this._persistence,
                aX = () => {
                  var RX;
                  const CX = !1 === XX.sessionRecording ? void 0 : XX.sessionRecording,
                    aX = this._validateSampleRate(null === (RX = this._config.session_recording) || void 0 === RX ? void 0 : RX.sampleRate, "session_recording.sampleRate"),
                    nX = this._validateSampleRate(null == CX ? void 0 : CX.sampleRate, "remote config sampleRate"),
                    AX = null != aX ? aX : nX;
                  pC(AX) && this._resetSampling();
                  const oX = null == CX ? void 0 : CX.minimumDurationMilliseconds;
                  fX.register({
                    [IX]: ua(ua({
                      cache_timestamp: Date.now(),
                      enabled: !!CX
                    }, CX), {}, {
                      networkPayloadCapture: ua({
                        capturePerformance: XX.capturePerformance
                      }, null == CX ? void 0 : CX.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == CX ? void 0 : CX.recordCanvas,
                        fps: null == CX ? void 0 : CX.canvasFps,
                        quality: null == CX ? void 0 : CX.canvasQuality
                      },
                      sampleRate: AX,
                      minimumDurationMilliseconds: zC(oX) ? null : oX,
                      endpoint: null == CX ? void 0 : CX.endpoint,
                      triggerMatchType: null == CX ? void 0 : CX.triggerMatchType,
                      masking: null == CX ? void 0 : CX.masking,
                      urlTriggers: null == CX ? void 0 : CX.urlTriggers,
                      version: null == CX ? void 0 : CX.version,
                      triggerGroups: null == CX ? void 0 : CX.triggerGroups
                    })
                  })
                };
              aX(), null === (RX = this._persistFlagsOnSessionListener) || void 0 === RX || RX.call(this), this._persistFlagsOnSessionListener = null === (CX = this._instance.sessionManager) || void 0 === CX ? void 0 : CX.onSessionId(aX)
            }
          }
          onRemoteConfig(XX) {
            const RX = XX.ok ? XX.config : void 0;
            return RX && "sessionRecording" in RX ? !1 === RX.sessionRecording ? (this._persistRemoteConfig(RX), void this._discardRecording()) : (this._persistRemoteConfig(RX), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [MR]: !0
            }), jh.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(XX) {
            let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var CX;
            (null === (CX = this._lazyLoadedSessionRecording) || void 0 === CX ? void 0 : CX.log) ? this._lazyLoadedSessionRecording.log(XX, RX): jh.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var XX, RX;
            const CX = null === (XX = this._instance) || void 0 === XX || null === (XX = XX.persistence) || void 0 === XX ? void 0 : XX.get_property(IX);
            return (null == CX || null === (RX = CX.scriptConfig) || void 0 === RX ? void 0 : RX.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const XX = this._instance.get_property(IX);
            if (!XX) return !1;
            let RX;
            try {
              RX = "object" == typeof XX ? XX : JSON.parse(XX)
            } catch (XX) {
              return jh.warn("persisted remote config for session recording is invalid and will be ignored", XX), !1
            }
            return !pC(RX.cache_timestamp) && 36e5 >= Date.now() - RX.cache_timestamp
          }
          _onScriptLoaded(XX) {
            var RX, CX, fX;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (RX = oC.__PosthogExtensions__) || void 0 === RX ? void 0 : RX.initSessionRecording)) return jh.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [VR]: !0
              });
              var aX;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (aX = oC.__PosthogExtensions__) || void 0 === aX ? void 0 : aX.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", jh.info("persisted remote config is stale, requesting fresh config before starting"), void new HL(this._instance).load()
              }
              this._recordingStatus = uh, null === (CX = (fX = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === CX || CX.call(fX, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(XX)
            } else this._recordingStatus = Th
          }
          onRRwebEmit(XX) {
            var RX, CX;
            null === (RX = this._lazyLoadedSessionRecording) || void 0 === RX || null === (CX = RX.onRRwebEmit) || void 0 === CX || CX.call(RX, XX)
          }
          overrideLinkedFlag() {
            var XX, RX;
            this._lazyLoadedSessionRecording || null === (RX = this._persistence) || void 0 === RX || RX.register({
              $replay_override_linked_flag: !0
            }), null === (XX = this._lazyLoadedSessionRecording) || void 0 === XX || XX.overrideLinkedFlag()
          }
          overrideSampling() {
            var XX, RX;
            this._lazyLoadedSessionRecording || null === (RX = this._persistence) || void 0 === RX || RX.register({
              $replay_override_sampling: !0
            }), null === (XX = this._lazyLoadedSessionRecording) || void 0 === XX || XX.overrideSampling()
          }
          overrideTrigger(XX) {
            var RX, CX;
            this._lazyLoadedSessionRecording || null === (CX = this._persistence) || void 0 === CX || CX.register({
              ["url" === XX ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (RX = this._lazyLoadedSessionRecording) || void 0 === RX || RX.overrideTrigger(XX)
          }
          get sdkDebugProperties() {
            var XX;
            const RX = {};
            for (const fX of Sh) {
              var CX;
              const XX = null === (CX = this._instance.sessionPersistence) || void 0 === CX ? void 0 : CX.get_property(fX);
              zC(XX) || (RX[fX] = XX)
            }
            return ua(ua({}, RX), (null === (XX = this._lazyLoadedSessionRecording) || void 0 === XX ? void 0 : XX.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(XX, RX) {
            var CX;
            return !!(null === (CX = this._lazyLoadedSessionRecording) || void 0 === CX ? void 0 : CX.tryAddCustomEvent(XX, RX))
          }
          flushBeforeIdentityReset() {
            var XX, RX;
            null === (XX = this._lazyLoadedSessionRecording) || void 0 === XX || null === (RX = XX.flushBeforeIdentityReset) || void 0 === RX || RX.call(XX)
          }
        }
      },
      qP = {
        autocapture: class extends oh {
          constructor(XX) {
            super(new ih(XX)), this.instance = XX
          }
        },
        historyAutocapture: class {
          constructor(XX) {
            this._isFlushingPageview = !1, this._instance = XX, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const XX = this._getCaptureOptions();
            return !!(XX.path || XX.search || this._shouldCaptureHashChanges(XX))
          }
          startIfEnabled() {
            this.isEnabled && (lA.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, lA.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            gR && gR.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(XX) {
            var RX;
            if (!gR || (null === (RX = gR.history[XX]) || void 0 === RX ? void 0 : RX.__posthog_wrapped__)) return;
            const CX = this;
            hh(gR.history, XX, (RX => function(fX, aX, nX) {
              var AX;
              CX._isUrlChanging(nX) && CX._flushPendingPageview(), RX.call(this, fX, aX, nX), CX._capturePageview(XX, !CX._isFlushingPageview && "popstate" !== (null == gR || null === (AX = gR.event) || void 0 === AX ? void 0 : AX.type))
            }))
          }
          _getCurrentLocation() {
            const XX = null == gR ? void 0 : gR.location;
            if (null == XX ? void 0 : XX.pathname) return {
              pathname: XX.pathname,
              search: XX.search,
              hash: XX.hash
            }
          }
          _getCaptureOptions() {
            const XX = this._instance.config.capture_pageview;
            return "history_change" === XX ? {
              path: !0
            } : jC(XX) ? XX : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(XX) {
            const RX = this._getCaptureOptions(),
              CX = this._lastLocation;
            return !(!CX || !(RX.path && XX.pathname !== CX.pathname || RX.search && XX.search !== CX.search || this._shouldCaptureHashChanges(RX) && XX.hash !== CX.hash))
          }
          _capturePageview(XX) {
            let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              RX || this._flushPendingPageview();
              const CX = this._getCurrentLocation();
              if (!CX) return;
              if (this._hasLocationChanged(CX)) {
                const CX = () => this._instance.capture(wR, {
                  navigation_type: XX
                });
                RX ? (this._pendingPageview = CX, Promise.resolve().then((() => this._flushPendingPageview()))) : CX()
              }
              this._lastLocation = CX
            } catch (RX) {
              lA.error(`Error capturing ${XX} pageview`, RX)
            }
          }
          _isUrlChanging(XX) {
            var RX, CX;
            return !(pC(XX) || !gR) && (null === (RX = Hi(String(XX))) || void 0 === RX ? void 0 : RX.href) !== (null === (CX = gR.location) || void 0 === CX ? void 0 : CX.href)
          }
          _flushPendingPageview() {
            const XX = this._pendingPageview;
            if (XX) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                XX()
              } catch (XX) {
                lA.error("Error capturing deferred pageview", XX)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const XX = () => {
              this._capturePageview("popstate")
            };
            rA(gR, "popstate", XX), this._popstateListener = () => {
              gR && gR.removeEventListener("popstate", XX)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const XX = () => {
              this._capturePageview("hashchange")
            };
            rA(gR, "hashchange", XX), this._hashchangeListener = () => {
              gR && gR.removeEventListener("hashchange", XX)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(XX) {
            var RX;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = XX, this._enabledServerSide = !!(null === (RX = this.instance.persistence) || void 0 === RX ? void 0 : RX.props[yX]), this.rageclicks = new Ch(XX.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let XX = 5e3;
            return jC(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (XX = this._config.capture_heatmaps.flush_interval_milliseconds), XX
          }
          get isEnabled() {
            return pC(this._config.capture_heatmaps) ? pC(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              zh.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var XX;
              clearInterval(null !== (XX = this._flushInterval) && void 0 !== XX ? XX : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(XX) {
            if (!XX.ok) return;
            const RX = XX.config;
            if (!("heatmaps" in RX)) return;
            const CX = !!RX.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [yX]: CX
            }), this._enabledServerSide = CX, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const XX = this._buffer;
            return this._buffer = void 0, XX
          }
          _onDeadClick(XX) {
            Wh(XX.originalEvent) && this._onClick(XX.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == rR ? void 0 : rR.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            gR && rR && (this._flushHandler = this._flush.bind(this), rA(gR, IR, this._flushHandler), this._onClickHandler = XX => this._onClick(XX || (null == gR ? void 0 : gR.event)), rA(rR, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = XX => this._onMouseMove(XX || (null == gR ? void 0 : gR.event)), rA(rR, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new Vi(this.instance, Ji, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), rA(rR, jX, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var XX;
            gR && rR && (this._flushHandler && gR.removeEventListener(IR, this._flushHandler), this._onClickHandler && rR.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && rR.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && rR.removeEventListener(jX, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (XX = this._deadClicksCapture) || void 0 === XX || XX.stop(), this._initialized = !1)
          }
          _getProperties(XX, RX) {
            const CX = this.instance.scrollManager.scrollY(),
              fX = this.instance.scrollManager.scrollX(),
              aX = this.instance.scrollManager.scrollElement(),
              nX = function(XX, RX, CX) {
                let fX = XX;
                for (; fX && xo(fX) && !yo(fX, "body");) {
                  if (fX === CX) return !1;
                  let oX;
                  try {
                    var aX, nX, AX;
                    oX = null === (aX = null !== (nX = null === (AX = fX.ownerDocument) || void 0 === AX ? void 0 : AX.defaultView) && void 0 !== nX ? nX : gR) || void 0 === aX ? void 0 : aX.getComputedStyle(fX).position
                  } catch (XX) {
                    return !1
                  }
                  if (hC(RX, oX)) return !0;
                  fX = Oo(fX)
                }
                return !1
              }(Io(XX), ["fixed", "sticky"], aX);
            return {
              x: XX.clientX + (nX ? 0 : fX),
              y: XX.clientY + (nX ? 0 : CX),
              target_fixed: nX,
              type: RX
            }
          }
          _onClick(XX) {
            let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var CX;
            if (Fo(XX.target) || !Wh(XX)) return;
            const fX = this._getProperties(XX, RX);
            (null === (CX = this.rageclicks) || void 0 === CX ? void 0 : CX.isRageClick(XX.clientX, XX.clientY, (new Date).getTime())) && oi(Io(XX), this.instance.config.rageclick) && this._capture(ua(ua({}, fX), {}, {
              type: "rageclick"
            })), this._capture(fX)
          }
          _onMouseMove(XX) {
            !Fo(XX.target) && Wh(XX) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(XX, "mousemove"))
            }), 500))
          }
          _capture(XX) {
            if (!gR) return;
            const RX = this._config.disable_capture_url_hashes ? ha(gR.location.href) : gR.location.href,
              CX = this._config.custom_personal_data_properties,
              fX = this._config.mask_personal_data_properties ? [...Ei, ...CX || []] : [],
              aX = Oi(RX, fX, ri);
            this._buffer = this._buffer || {}, this._buffer[aX] || (this._buffer[aX] = []), this._buffer[aX].push(XX)
          }
          _flush() {
            this._buffer && !SC(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: Vi,
        webVitalsAutocapture: class {
          constructor(XX) {
            var RX;
            this._instance = XX, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", ua({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((XX, RX) => ua(ua({}, XX), {}, {
                [`$web_vitals_${RX.name}_event`]: ua({}, RX),
                [`$web_vitals_${RX.name}_value`]: RX.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = XX => {
              var RX;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, pC(null == XX ? void 0 : XX.name) || pC(null == XX ? void 0 : XX.value)) return void Gh.error("Invalid metric received", XX);
              const CX = "string" == typeof XX.navigationURL ? XX.navigationURL : void 0,
                fX = this._maskedURL(CX);
              if (zC(fX)) return;
              const aX = BC(XX.navigationId) || "string" == typeof XX.navigationId ? `navigation:${XX.navigationId}` : `url:${fX}`;
              if (this._maxAllowedValue && XX.value >= this._maxAllowedValue) return void Gh.error("Ignoring metric with value >= " + this._maxAllowedValue, XX);
              this._buffer.navigationKey !== aX && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), zC(this._buffer.navigationKey) && (this._buffer.navigationKey = aX, this._buffer.url = fX), this._buffer.firstMetricTimestamp = zC(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const nX = null === (RX = this._instance.sessionManager) || void 0 === RX ? void 0 : RX.checkAndGetSessionAndWindowId(!0),
                AX = ua(ua(ua({}, XX), CX ? {
                  navigationURL: fX
                } : {}), {}, {
                  $current_url: fX,
                  timestamp: Date.now()
                });
              if (delete AX.entries, jC(XX.attribution) && this.attributionMetrics.indexOf(XX.name) > -1) {
                const RX = {};
                for (const CX of Qh) {
                  const fX = "url" === CX && "string" == typeof XX.attribution[CX] ? this._maskedURL(XX.attribution[CX]) : XX.attribution[CX];
                  zC(fX) || (RX[CX] = fX)
                }
                AX.attribution = RX
              } else delete AX.attribution;
              zC(nX) || (AX.$session_id = nX.sessionId, AX.$window_id = nX.windowId), this._buffer.metrics.push(AX), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let XX, RX, CX, fX, aX = !1;
              const nX = oC.__PosthogExtensions__,
                AX = null == nX ? void 0 : nX.postHogWebVitalsCallbacksByFlavor,
                oX = (null == AX ? void 0 : AX[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && zC(AX) ? null == nX ? void 0 : nX.postHogWebVitalsCallbacks : void 0);
              if (!zC(oX)) {
                const nX = oX.withoutAttribution,
                  AX = this.attributionMetrics;
                aX = !zC(nX), XX = AX.indexOf("LCP") > -1 ? oX.onLCP : (null == nX ? void 0 : nX.onLCP) || oX.onLCP, RX = AX.indexOf("CLS") > -1 ? oX.onCLS : (null == nX ? void 0 : nX.onCLS) || oX.onCLS, CX = AX.indexOf("FCP") > -1 ? oX.onFCP : (null == nX ? void 0 : nX.onFCP) || oX.onFCP, fX = AX.indexOf("INP") > -1 ? oX.onINP : (null == nX ? void 0 : nX.onINP) || oX.onINP
              }
              if (!(XX && RX && CX && fX)) return void Gh.error("web vitals callbacks not loaded - not starting");
              const iX = {
                  reportSoftNavs: this.useSoftNavs
                },
                LX = aX && this.attributionMetrics.indexOf("INP") > -1 ? ua(ua({}, iX), {}, {
                  includeProcessedEventEntries: !1
                }) : iX;
              this.allowedMetrics.indexOf("LCP") > -1 && XX(this._addToBuffer.bind(this), iX), this.allowedMetrics.indexOf("CLS") > -1 && RX(this._addToBuffer.bind(this), iX), this.allowedMetrics.indexOf("FCP") > -1 && CX(this._addToBuffer.bind(this), iX), this.allowedMetrics.indexOf("INP") > -1 && fX(this._addToBuffer.bind(this), LX), this._initialized = !0
            }, this._enabledServerSide = !!(null === (RX = this._instance.persistence) || void 0 === RX ? void 0 : RX.props[KX]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var XX, RX;
            const CX = jC(this._perfConfig) ? null === (XX = this._perfConfig) || void 0 === XX ? void 0 : XX.web_vitals_allowed_metrics : void 0;
            return pC(CX) ? (null === (RX = this._instance.persistence) || void 0 === RX ? void 0 : RX.props.$web_vitals_allowed_metrics) || eh : CX
          }
          get flushToCaptureTimeoutMs() {
            return (jC(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const XX = jC(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return MC(XX) ? XX ? eh : [] : TC(XX) ? XX : bh
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const XX = jC(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != XX && XX
          }
          get _maxAllowedValue() {
            const XX = jC(this._perfConfig) && BC(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : Nh;
            return XX > 0 && 6e4 >= XX ? Nh : XX
          }
          get isEnabled() {
            const XX = null == XC ? void 0 : XC.protocol;
            if ("http:" !== XX && "https:" !== XX) return Gh.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const RX = jC(this._perfConfig) ? this._perfConfig.web_vitals : MC(this._perfConfig) ? this._perfConfig : void 0;
            return MC(RX) ? RX : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (Gh.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(XX) {
            if (!XX.ok) return;
            const RX = XX.config;
            if (!("capturePerformance" in RX)) return;
            const CX = jC(RX.capturePerformance) && !!RX.capturePerformance.web_vitals,
              fX = jC(RX.capturePerformance) ? RX.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [KX]: CX
            }), this._instance.persistence.register({
              [DX]: fX
            })), this._enabledServerSide = CX, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(XX) {
            var RX;
            const CX = oC.__PosthogExtensions__,
              fX = this._callbackFlavor,
              aX = null == CX ? void 0 : CX.postHogWebVitalsCallbacksByFlavor;
            (null == aX ? void 0 : aX[fX]) || "web-vitals" === fX && zC(aX) && (null == CX ? void 0 : CX.postHogWebVitalsCallbacks) ? XX() : null == CX || null === (RX = CX.loadExternalDependency) || void 0 === RX || RX.call(CX, this._instance, fX, (RX => {
              RX ? Gh.error("failed to load script", RX) : XX()
            }))
          }
          _maskedURL(XX) {
            const RX = XX || (null == gR ? void 0 : gR.location.href);
            if (!RX) return void Gh.error("Could not determine current URL");
            const CX = this._instance.config.disable_capture_url_hashes ? ha(RX) : RX,
              fX = this._instance.config.custom_personal_data_properties,
              aX = this._instance.config.mask_personal_data_properties ? [...Ei, ...fX || []] : [];
            return Oi(CX, aX, ri)
          }
        }
      },
      lP = {
        exceptionObserver: class {
          constructor(XX) {
            var RX;
            this._startCapturing = () => {
              var XX;
              if (!gR || !this.isEnabled || !(null === (XX = oC.__PosthogExtensions__) || void 0 === XX ? void 0 : XX.errorWrappingFunctions)) return;
              const RX = oC.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                CX = oC.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                fX = oC.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = RX(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = CX(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = fX(this.captureException.bind(this)))
              } catch (XX) {
                Lh.error("failed to start", XX), this._stopCapturing()
              }
            }, this._instance = XX, this._remoteEnabled = !!(null === (RX = this._instance.persistence) || void 0 === RX ? void 0 : RX.props[kX]), this._rateLimiter = new OC(ua(ua({}, function() {
              let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var RX, CX, fX, aX;
              return {
                refillRate: null !== (RX = null !== (CX = XX.exceptionRateLimiterRefillRate) && void 0 !== CX ? CX : XX.__exceptionRateLimiterRefillRate) && void 0 !== RX ? RX : 1,
                bucketSize: null !== (fX = null !== (aX = XX.exceptionRateLimiterBucketSize) && void 0 !== aX ? aX : XX.__exceptionRateLimiterBucketSize) && void 0 !== fX ? fX : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: Lh
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const XX = this._instance.config.capture_exceptions;
            let RX = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return jC(XX) ? RX = ua(ua({}, RX), XX) : (zC(XX) ? this._remoteEnabled : XX) && (RX = ua(ua({}, RX), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), RX
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (Lh.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(XX) {
            var RX, CX, fX;
            (null === (RX = oC.__PosthogExtensions__) || void 0 === RX ? void 0 : RX.errorWrappingFunctions) ? XX(): null === (CX = oC.__PosthogExtensions__) || void 0 === CX || null === (fX = CX.loadExternalDependency) || void 0 === fX || fX.call(CX, this._instance, "exception-autocapture", (RX => {
              if (RX) return Lh.error("failed to load script", RX);
              XX()
            }))
          }
          _stopCapturing() {
            var XX, RX, CX;
            null === (XX = this._unwrapOnError) || void 0 === XX || XX.call(this), this._unwrapOnError = void 0, null === (RX = this._unwrapUnhandledRejection) || void 0 === RX || RX.call(this), this._unwrapUnhandledRejection = void 0, null === (CX = this._unwrapConsoleError) || void 0 === CX || CX.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(XX) {
            if (!XX.ok) return;
            const RX = XX.config;
            "autocaptureExceptions" in RX && (this._remoteEnabled = !!RX.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [kX]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(XX) {
            try {
              var RX, CX, fX;
              const aX = null !== (RX = null == XX || null === (CX = XX.$exception_list) || void 0 === CX || null === (CX = CX[0]) || void 0 === CX ? void 0 : CX.type) && void 0 !== RX ? RX : "Exception";
              if (this._rateLimiter.consumeRateLimit(aX)) return void Lh.info("Skipping exception capture because of client rate limiting.", {
                exception: aX
              });
              null === (fX = this._instance.exceptions) || void 0 === fX || fX.sendExceptionEvent(XX)
            } catch (XX) {}
          }
        },
        exceptions: class {
          constructor(XX) {
            var RX, CX;
            this._suppressionRules = [], this._errorPropertiesBuilder = new pa([new ga, new An, new ta, new Ea, new an, new fn, new Xn, new nn], function(XX) {
              for (var RX = arguments.length, CX = new Array(RX > 1 ? RX - 1 : 0), fX = 1; fX < RX; fX++) CX[fX - 1] = arguments[fX];
              return function(RX) {
                let fX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const aX = [],
                  nX = RX.split("\n"),
                  AX = Math.min(nX.length, fX + 1e3),
                  oX = [];
                for (let cX = fX; AX > cX; cX++) {
                  const RX = nX[cX];
                  if (RX.length > 1024) continue;
                  const fX = la.test(RX) ? RX.replace(la, "$1") : RX;
                  if (!fX.match(/\S*Error: /)) {
                    for (const RX of CX) {
                      const CX = RX(fX, XX);
                      if (CX) {
                        aX.push(CX);
                        const XX = Da(aX);
                        if (XX) {
                          for (let RX = oX.length - 1; RX >= 0; RX--) {
                            const CX = oX[RX];
                            if (XX.start >= CX.start + CX.length) break;
                            oX.pop()
                          }
                          oX.push(XX)
                        }
                        break
                      }
                    }
                    if (sa(aX, oX) >= 50) break
                  }
                }
                const iX = [...oX].sort(((XX, RX) => RX.start - XX.start)),
                  LX = iX[iX.length - 1];
                if (LX) {
                  const XX = wa(aX, LX);
                  aX.splice(LX.start - XX, XX);
                  for (const RX of iX) RX.start -= XX
                }
                for (const XX of iX) Ia(aX, XX);
                return oX.some((XX => 0 === XX.start && aX.length === XX.length)) && function(XX) {
                    const RX = XX.map((XX => `${XX.function}|${XX.filename}|${XX.lineno}|${XX.colno}|${XX.module}`));
                    let CX = 0;
                    for (let fX = 1; RX.length > fX; fX++) Oa(RX, fX, CX) && (CX = fX);
                    XX.push(...XX.splice(0, CX))
                  }(aX),
                  function(XX) {
                    if (!XX.length) return [];
                    const RX = Array.from(XX);
                    return RX.reverse(), RX.slice(0, 50).map((XX => {
                      return ua(ua({}, XX), {}, {
                        filename: XX.filename || (CX = RX, CX[CX.length - 1] || {}).filename,
                        function: XX.function || "?"
                      });
                      var CX
                    }))
                  }(aX)
              }
            }("web:javascript", ma, qa)), this._instance = XX, this._suppressionRules = null !== (RX = null === (CX = this._instance.persistence) || void 0 === CX ? void 0 : CX.get_property("$error_tracking_suppression_rules")) && void 0 !== RX ? RX : [], this._exceptionStepsConfig = Pn(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new Gn(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = Pn(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(XX) {
            var RX, CX, fX;
            if (!XX.ok) return;
            const aX = XX.config;
            if (!("errorTracking" in aX)) return;
            const nX = null !== (RX = null === (CX = aX.errorTracking) || void 0 === CX ? void 0 : CX.suppressionRules) && void 0 !== RX ? RX : [],
              AX = null === (fX = aX.errorTracking) || void 0 === fX ? void 0 : fX.captureExtensionExceptions;
            this._suppressionRules = nX, this._instance.persistence && this._instance.persistence.register({
              [mX]: this._suppressionRules,
              [vX]: AX
            })
          }
          get _captureExtensionExceptions() {
            var XX;
            const RX = !!this._instance.get_property(vX),
              CX = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (XX = null != CX ? CX : RX) && void 0 !== XX && XX
          }
          buildProperties(XX, RX) {
            return this._errorPropertiesBuilder.buildFromUnknown(XX, {
              syntheticException: null == RX ? void 0 : RX.syntheticException,
              mechanism: {
                handled: null == RX ? void 0 : RX.handled
              }
            })
          }
          addExceptionStep(XX, RX) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!WC(XX) || 0 === XX.trim().length) return void fP.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: CX,
                droppedKeys: fX
              } = function(XX) {
                if (!XX) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const RX = [];
                return {
                  sanitizedProperties: Object.keys(XX).reduce(((CX, fX) => dn.has(fX) ? (RX.push(fX), CX) : (CX[fX] = XX[fX], CX)), {}),
                  droppedKeys: RX
                }
              }(this._coerceExceptionStepProperties(RX));
              fX.length > 0 && fP.warn("Ignoring reserved exception step fields", {
                droppedKeys: fX
              }), this._exceptionStepsBuffer.add(ua({
                [Ln]: XX,
                [cn]: (new Date).toISOString()
              }, CX))
            } catch (XX) {
              fP.error("Failed to add exception step. Ignoring breadcrumb.", XX)
            }
          }
          sendExceptionEvent(XX) {
            try {
              const RX = XX.$exception_list;
              if (this._isExceptionList(RX)) {
                if (this._matchesSuppressionRule(RX)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void fP.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(RX)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void fP.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(RX)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void fP.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(RX)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void fP.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const CX = this._exceptionStepsConfig.enabled && pC(XX.$exception_steps) ? this._addBufferedExceptionSteps(XX) : XX,
                fX = function() {
                  if ("u" > typeof process) {
                    var XX;
                    const RX = null === (XX = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === XX ? void 0 : XX.trim();
                    if (RX) return RX
                  }
                  const RX = globalThis._posthogReleaseId;
                  return "string" == typeof RX && RX.length > 0 ? RX : void 0
                }();
              fX && (CX.$release_id = fX);
              try {
                const XX = this._instance.capture("$exception", CX, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return XX && this._exceptionStepsBuffer.clear(), XX
              } catch (XX) {
                return CP(XX) || fP.error("Failed to capture exception event. Dropping this exception.", XX), void this._exceptionStepsBuffer.clear()
              }
            } catch (XX) {
              return void(CP(XX) || fP.error("Failed to process exception event. Ignoring this exception.", XX))
            }
          }
          _addBufferedExceptionSteps(XX) {
            try {
              const RX = this._exceptionStepsBuffer.getAttachable();
              return 0 === RX.length ? XX : ua(ua({}, XX), {}, {
                $exception_steps: RX
              })
            } catch (aX) {
              return fP.error("Failed to read buffered exception steps. Capturing exception without steps.", aX), XX
            }
          }
          _addDroppedExceptionStep(XX) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [Ln]: XX,
              [cn]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(XX) {
            return jC(XX) ? ua({}, XX) : {}
          }
          _getExceptionStepsConfig() {
            var XX, RX;
            return null !== (XX = null === (RX = this._instance.config.error_tracking) || void 0 === RX ? void 0 : RX.exception_steps) && void 0 !== XX ? XX : {}
          }
          _matchesSuppressionRule(XX) {
            if (0 === XX.length) return !1;
            try {
              const RX = XX.reduce(((XX, RX) => {
                let {
                  type: CX,
                  value: fX
                } = RX;
                return WC(CX) && CX.length > 0 && XX.$exception_types.push(CX), WC(fX) && fX.length > 0 && XX.$exception_values.push(fX), XX
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((XX => {
                const CX = XX.values.map((XX => {
                  const CX = hd[XX.operator],
                    fX = RX[XX.key];
                  if (!CX || !fX) return !1;
                  const aX = TC(XX.value) ? XX.value : [XX.value];
                  return aX.length > 0 && CX(aX, fX)
                }));
                return "OR" === XX.type ? CX.some(Boolean) : CX.every(Boolean)
              }))
            } catch (XX) {
              return fP.warn("Failed to evaluate suppression rules. Capturing the exception.", XX), !1
            }
          }
          _isExtensionException(XX) {
            const RX = XX.flatMap((XX => {
                var RX, CX;
                return null !== (RX = null === (CX = XX.stacktrace) || void 0 === CX ? void 0 : CX.frames) && void 0 !== RX ? RX : []
              })),
              CX = RX.filter((XX => {
                let {
                  filename: RX
                } = XX;
                return !!RX && AP.some((XX => RX.startsWith(XX)))
              }));
            return 0 !== CX.length && (!CX.every((XX => {
              let {
                filename: RX
              } = XX;
              return !!RX && RX.startsWith(aP)
            })) || XX.some((XX => {
              let {
                type: RX,
                value: CX
              } = XX;
              return "NoResponse" === RX || WC(CX) && nP.some((XX => {
                let {
                  value: RX,
                  exact: fX
                } = XX;
                return fX ? CX === RX : CX.includes(RX)
              }))
            })) && !RX.some((XX => {
              let {
                in_app: RX,
                filename: CX
              } = XX;
              return RX && !(null == CX ? void 0 : CX.startsWith(aP))
            })))
          }
          _isInjectedBrowserScriptException(XX) {
            return XX.some((XX => {
              let {
                value: RX
              } = XX;
              return WC(RX) && oP.some((XX => RX.includes(XX)))
            }))
          }
          _isPostHogException(XX) {
            if (XX.length > 0) {
              var RX, CX, fX, aX;
              const nX = null !== (RX = null === (CX = XX[0].stacktrace) || void 0 === CX ? void 0 : CX.frames) && void 0 !== RX ? RX : [],
                AX = nX[nX.length - 1];
              return null !== (fX = null == AX || null === (aX = AX.filename) || void 0 === aX ? void 0 : aX.includes("posthog.com/static")) && void 0 !== fX && fX
            }
            return !1
          }
          _isExceptionList(XX) {
            return !pC(XX) && TC(XX)
          }
        }
      },
      YP = ua({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(XX) {
            this._productTourManager = null, this._cachedTours = null, this._instance = XX
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(XX) {
            if (!XX.ok) return;
            const RX = XX.config;
            if ("productTours" in RX) {
              var CX, fX;
              if (this._persistence && this._persistence.register({
                  [lX]: !!RX.productTours
                }), !Jh(this._instance)) return !this._productTourManager && pC(null === (CX = this._persistence) || void 0 === CX ? void 0 : CX.props.ph_product_tours) || Zh.info("product tours disabled; stopping and clearing cached tours"), null === (fX = this._productTourManager) || void 0 === fX || fX.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && Jh(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(XX) {
            var RX, CX, fX;
            (null === (RX = oC.__PosthogExtensions__) || void 0 === RX ? void 0 : RX.generateProductTours) ? XX(): null === (CX = oC.__PosthogExtensions__) || void 0 === CX || null === (fX = CX.loadExternalDependency) || void 0 === fX || fX.call(CX, this._instance, "product-tours", (RX => {
              RX ? Zh.error("Could not load product tours script", RX) : XX()
            }))
          }
          _startProductTours() {
            var XX;
            !this._productTourManager && (null === (XX = oC.__PosthogExtensions__) || void 0 === XX ? void 0 : XX.generateProductTours) && (this._productTourManager = oC.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(XX) {
            let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (TC(this._cachedTours) && !RX) return void XX(this._cachedTours, {
              isLoaded: !0
            });
            const CX = this._persistence;
            if (CX) {
              const fX = CX.props[dR];
              if (TC(fX) && !RX) return this._cachedTours = fX, void XX(fX, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: RX => {
                if (!Jh(this._instance)) return void XX([], {
                  isLoaded: !0
                });
                const fX = RX.statusCode;
                if (200 !== fX || !RX.json) {
                  const CX = `Product Tours API could not be loaded, status: ${fX}`;
                  return 0 === fX ? RX.error || Zh.warn(CX) : Zh.error(CX), void XX([], {
                    isLoaded: !1,
                    error: CX
                  })
                }
                const aX = TC(RX.json.product_tours) ? RX.json.product_tours : [];
                this._cachedTours = aX, CX && CX.register({
                  [dR]: aX
                }), XX(aX, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(XX) {
            pC(this._productTourManager) ? XX([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(XX)
          }
          showProductTour(XX) {
            var RX;
            null === (RX = this._productTourManager) || void 0 === RX || RX.showTourById(XX)
          }
          previewTour(XX) {
            this._productTourManager ? this._productTourManager.previewTour(XX) : this._loadScript((() => {
              var RX;
              this._startProductTours(), null === (RX = this._productTourManager) || void 0 === RX || RX.previewTour(XX)
            }))
          }
          dismissProductTour() {
            var XX;
            null === (XX = this._productTourManager) || void 0 === XX || XX.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var XX;
            null === (XX = this._productTourManager) || void 0 === XX || XX.nextStep()
          }
          previousStep() {
            var XX;
            null === (XX = this._productTourManager) || void 0 === XX || XX.previousStep()
          }
          clearCache() {
            var XX;
            this._cachedTours = null, null === (XX = this._persistence) || void 0 === XX || XX.unregister("ph_product_tours")
          }
          resetTour(XX) {
            var RX;
            null === (RX = this._productTourManager) || void 0 === RX || RX.resetTour(XX)
          }
          resetAllTours() {
            var XX;
            null === (XX = this._productTourManager) || void 0 === XX || XX.resetAllTours()
          }
          cancelPendingTour(XX) {
            var RX;
            null === (RX = this._productTourManager) || void 0 === RX || RX.cancelPendingTour(XX)
          }
        }
      }, vP),
      DP = {
        siteApps: class {
          constructor(XX) {
            this._instance = XX, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(XX, RX) {
            if (!RX) return;
            const CX = this.globalsForEvent(RX);
            this._bufferedInvocations.push(CX), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var XX;
            return null === (XX = oC._POSTHOG_REMOTE_CONFIG) || void 0 === XX || null === (XX = XX[this._instance.config.token]) || void 0 === XX ? void 0 : XX.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const XX = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                XX(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(XX) {
            var RX, CX, fX, aX, nX, AX, oX;
            if (!XX) throw new Error("Event payload is required");
            const iX = {},
              LX = this._instance.get_property("$groups") || [],
              cX = this._instance.get_property("$stored_group_properties") || {};
            for (const [PX, GX] of Object.entries(cX)) iX[PX] = {
              id: LX[PX],
              type: PX,
              properties: GX
            };
            const {
              $set_once: dX,
              $set: hX
            } = XX;
            return {
              event: ua(ua({}, Vn(XX, ph)), {}, {
                properties: ua(ua(ua({}, XX.properties), hX ? {
                  $set: ua(ua({}, null !== (RX = null === (CX = XX.properties) || void 0 === CX ? void 0 : CX.$set) && void 0 !== RX ? RX : {}), hX)
                } : {}), dX ? {
                  $set_once: ua(ua({}, null !== (fX = null === (aX = XX.properties) || void 0 === aX ? void 0 : aX.$set_once) && void 0 !== fX ? fX : {}), dX)
                } : {}),
                elements_chain: null !== (nX = null === (AX = XX.properties) || void 0 === AX ? void 0 : AX.$elements_chain) && void 0 !== nX ? nX : "",
                distinct_id: null === (oX = XX.properties) || void 0 === oX ? void 0 : oX.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: iX
            }
          }
          _prepareElementForSiteApp(XX) {
            var RX;
            const CX = null === (RX = XX.tagName) || void 0 === RX ? void 0 : RX.toLowerCase();
            return "style" === CX && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(XX) || (Bh.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === CX && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(XX) || (Bh.error("prepare_external_dependency_script returned null"), null) : XX
          }
          _patchSiteAppElementInsertionMethods() {
            var XX, RX, CX, fX, aX, nX, AX, oX;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const iX = null == rR ? void 0 : rR.defaultView,
              LX = null == iX || null === (XX = iX.Node) || void 0 === XX ? void 0 : XX.prototype;
            if (!iX || !LX) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const cX = [],
              dX = this,
              hX = new WeakSet,
              PX = (XX, RX, CX) => {
                if (!(null == XX ? void 0 : XX[RX])) return;
                const fX = XX[RX];
                XX[RX] = CX(fX), cX.push((() => {
                  XX[RX] = fX
                }))
              },
              GX = XX => {
                if (hX.has(XX)) return XX;
                const RX = dX._prepareElementForSiteApp(XX);
                return RX && hX.add(RX), RX
              },
              NX = XX => XX.map((XX => "string" == typeof XX ? XX : GX(XX))).filter((XX => !JC(XX)));
            return PX(LX, "appendChild", (XX => function(RX) {
              const CX = GX(RX);
              return CX ? XX.call(this, CX) : RX
            })), PX(LX, "insertBefore", (XX => function(RX, CX) {
              const fX = GX(RX);
              return fX ? XX.call(this, fX, CX) : RX
            })), PX(LX, "replaceChild", (XX => function(RX, CX) {
              const fX = GX(RX);
              return fX ? XX.call(this, fX, CX) : CX
            })), [null === (RX = iX.Element) || void 0 === RX ? void 0 : RX.prototype, null === (CX = iX.Document) || void 0 === CX ? void 0 : CX.prototype, null === (fX = iX.DocumentFragment) || void 0 === fX ? void 0 : fX.prototype].forEach((XX => {
              PX(XX, "append", (XX => function() {
                for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
                return XX.apply(this, NX(CX))
              })), PX(XX, "prepend", (XX => function() {
                for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
                return XX.apply(this, NX(CX))
              }))
            })), [null === (aX = iX.Element) || void 0 === aX ? void 0 : aX.prototype, null === (nX = iX.CharacterData) || void 0 === nX ? void 0 : nX.prototype, null === (AX = iX.DocumentType) || void 0 === AX ? void 0 : AX.prototype].forEach((XX => {
              PX(XX, "before", (XX => function() {
                for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
                return XX.apply(this, NX(CX))
              })), PX(XX, "after", (XX => function() {
                for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
                return XX.apply(this, NX(CX))
              })), PX(XX, "replaceWith", (XX => function() {
                for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
                const aX = NX(CX);
                return CX.length && !aX.length ? void 0 : XX.apply(this, aX)
              }))
            })), PX(null === (oX = iX.Element) || void 0 === oX ? void 0 : oX.prototype, "insertAdjacentElement", (XX => function(RX, CX) {
              const fX = GX(CX);
              return fX ? XX.call(this, RX, fX) : null
            })), this._restoreSiteAppElementPatches = () => {
              cX.forEach((XX => XX())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let XX = !1;
            return () => {
              var RX;
              XX || (XX = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (RX = this._restoreSiteAppElementPatches) || void 0 === RX || RX.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(XX) {
            let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const CX = this._patchSiteAppElementInsertionMethods();
            try {
              const fX = XX(CX);
              return RX && CX(), fX
            } catch (XX) {
              throw CX(), XX
            }
          }
          setupSiteApp(XX) {
            const RX = this.apps[XX.id],
              CX = () => {
                var CX;
                !RX.errored && this._bufferedInvocations.length && (Bh.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${XX.id}`), this._bufferedInvocations.forEach((XX => this._runWithPreparedSiteAppElements((() => {
                  var CX;
                  return null === (CX = RX.processEvent) || void 0 === CX ? void 0 : CX.call(RX, XX)
                })))), RX.processedBuffer = !0), Object.values(this.apps).every((XX => XX.processedBuffer || XX.errored)) && (null === (CX = this._stopBuffering) || void 0 === CX || CX.call(this))
              };
            let fX = !1;
            const aX = aX => {
              RX.errored = !aX, RX.loaded = !0, Bh.info(`Site app with id ${XX.id} ${aX?"loaded":"errored"}`), fX && CX()
            };
            try {
              const {
                processEvent: CX
              } = this._runWithPreparedSiteAppElements((RX => XX.init({
                posthog: this._instance,
                callback(XX) {
                  RX(), aX(XX)
                }
              })), !1);
              CX && (RX.processEvent = CX), fX = !0
            } catch (RX) {
              Bh.error(Vh + XX.id, RX), aX(!1)
            }
            if (fX && RX.loaded) try {
              CX()
            } catch (CX) {
              Bh.error(`Error while processing buffered events PostHog app with config id ${XX.id}`, CX), RX.errored = !0
            }
          }
          _setupSiteApps() {
            const XX = this.siteAppLoaders || [];
            for (const RX of XX) this.apps[RX.id] = {
              id: RX.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const RX of XX) this.setupSiteApp(RX)
          }
          _onCapturedEvent(XX) {
            if (0 === Object.keys(this.apps).length) return;
            const RX = this.globalsForEvent(XX);
            for (const CX of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var XX;
                return null === (XX = CX.processEvent) || void 0 === XX ? void 0 : XX.call(CX, RX)
              }))
            } catch (RX) {
              Bh.error(`Error while processing event ${XX.event} for site app ${CX.id}`, RX)
            }
          }
          onRemoteConfig(XX) {
            var RX, CX, fX;
            if (null === (RX = this.siteAppLoaders) || void 0 === RX ? void 0 : RX.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (XX => this._onCapturedEvent(XX)))) : void Bh.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (CX = this._stopBuffering) || void 0 === CX || CX.call(this), !XX.ok) return;
            const aX = XX.config;
            if (null === (fX = aX.siteApps) || void 0 === fX ? void 0 : fX.length)
              if (this.isEnabled)
                for (const {
                    id: oX,
                    url: iX
                  }
                  of aX.siteApps) {
                  var nX, AX;
                  oC[`__$$ph_site_app_${oX}`] = this._instance, null === (nX = oC.__PosthogExtensions__) || void 0 === nX || null === (AX = nX.loadSiteApp) || void 0 === AX || AX.call(nX, this._instance, iX, (XX => {
                    if (XX) return Bh.error(Vh + oX, XX)
                  }))
                } else Bh.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      IP = {
        tracingHeaders: class {
          constructor(XX) {
            this._instance = XX, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const XX = this._syncHostnamesForPatch();
              var RX, CX;
              XX ? (zC(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (RX = oC.__PosthogExtensions__) || void 0 === RX || null === (RX = RX.tracingHeadersPatchFns) || void 0 === RX ? void 0 : RX._patchXHR(XX, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), zC(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (CX = oC.__PosthogExtensions__) || void 0 === CX || null === (CX = CX.tracingHeadersPatchFns) || void 0 === CX ? void 0 : CX._patchFetch(XX, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(XX) {
            var RX, CX, fX;
            (null === (RX = oC.__PosthogExtensions__) || void 0 === RX ? void 0 : RX.tracingHeadersPatchFns) ? XX(): null === (CX = oC.__PosthogExtensions__) || void 0 === CX || null === (fX = CX.loadExternalDependency) || void 0 === fX || fX.call(CX, this._instance, "tracing-headers", (RX => {
              if (RX) return Ph.error("failed to load script", RX);
              XX()
            }))
          }
          _getConfiguredHostnames() {
            var XX, RX;
            return null !== (XX = null !== (RX = this._instance.config.tracing_headers) && void 0 !== RX ? RX : this._instance.config.addTracingHeaders) && void 0 !== XX ? XX : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const XX = this._getConfiguredHostnames();
            return TC(XX) ? (TC(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...XX) : this._hostnamesForPatch = [...XX], XX.length > 0 ? this._hostnamesForPatch : void 0) : (TC(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = XX || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var XX, RX;
            null === (XX = this._restoreXHRPatch) || void 0 === XX || XX.call(this), null === (RX = this._restoreFetchPatch) || void 0 === RX || RX.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      wP = ua({
        surveys: class extends xh {
          constructor(XX) {
            var RX;
            super(new qh(XX), (RX = XX, {
              get projectToken() {
                return RX.config.token
              },
              kv: new Kh(RX)
            })), this._instance = XX
          }
          _sendSurveysRequest(XX, RX) {
            const CX = RX.query ? Uc(XX, RX.query) : XX;
            return new Promise((XX => {
              var fX;
              this._instance._send_request({
                method: RX.method,
                url: this._instance.requestRouter.endpointFor(null !== (fX = RX.target) && void 0 !== fX ? fX : "api", CX),
                data: RX.body,
                headers: RX.headers,
                timeout: RX.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: RX.transport,
                compression: RX.compression,
                timestampMode: RX.sentAt,
                callback: XX
              })
            }))
          }
        }
      }, vP),
      HP = {
        toolbar: class {
          constructor(XX) {
            this.instance = XX
          }
          _setToolbarState(XX) {
            oC.ph_toolbar_state = XX
          }
          _getToolbarState() {
            var XX;
            return null !== (XX = oC.ph_toolbar_state) && void 0 !== XX ? XX : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var fX, aX;
            if (Xo(this.instance.config)) return !1;
            if (!gR || !rR) return !1;
            XX = null !== (fX = XX) && void 0 !== fX ? fX : gR.location, CX = null !== (aX = CX) && void 0 !== aX ? aX : gR.history;
            try {
              if (!RX) {
                try {
                  gR.localStorage.setItem("test", "test"), gR.localStorage.removeItem("test")
                } catch (XX) {
                  return !1
                }
                RX = null == gR ? void 0 : gR.localStorage
              }
              const fX = lh || gi(XX.hash, "__posthog") || gi(XX.hash, "state");
              let aX;
              const nX = fX ? Pa((() => JSON.parse(atob(decodeURIComponent(fX))))) || Pa((() => JSON.parse(decodeURIComponent(fX)))) : null;
              return nX && "ph_authorize" === nX.action ? (aX = nX, aX.source = "url", aX && Object.keys(aX).length > 0 && (nX.desiredHash ? XX.hash = nX.desiredHash : CX ? CX.replaceState(CX.state, "", XX.pathname + XX.search) : XX.hash = "")) : (aX = JSON.parse(RX.getItem(Yh) || "{}"), aX.source = "localstorage", delete aX.userIntent), !(!aX.token || this.instance.config.token !== aX.token || (this.loadToolbar(aX), 0))
            } catch (XX) {
              return !1
            }
          }
          _callLoadToolbar(XX) {
            const RX = oC.ph_load_toolbar || oC.ph_load_editor;
            !pC(RX) && uC(RX) ? RX(XX, this.instance) : Dh.warn("No toolbar load function found")
          }
          loadToolbar(XX) {
            const RX = !!(null == rR ? void 0 : rR.getElementById("__POSTHOG_TOOLBAR__"));
            if (!gR || RX) return !1;
            const CX = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              fX = ua(ua({
                token: this.instance.config.token
              }, XX), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, CX ? {
                instrument: !1
              } : {});
            if (gR.localStorage.setItem(Yh, JSON.stringify(ua(ua({}, fX), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(fX);
            else if (0 === this._getToolbarState()) {
              var aX, nX;
              this._setToolbarState(1), null === (aX = oC.__PosthogExtensions__) || void 0 === aX || null === (nX = aX.loadExternalDependency) || void 0 === nX || nX.call(aX, this.instance, "toolbar", (XX => {
                if (XX) return Dh.error("[Toolbar] Failed to load", XX), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(fX)
              })), rA(gR, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(fX)
              }))
            }
            return !0
          }
          _loadEditor(XX) {
            return this.loadToolbar(XX)
          }
          maybeLoadEditor() {
            let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(XX, RX, CX)
          }
        }
      },
      sP = ua({
        experiments: class XX {
          get _config() {
            return this._instance.config
          }
          constructor(RX) {
            var CX = this;
            this._instance = RX, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let RX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              CX.getWebExperiments((RX => {
                XX._logInfo("retrieved web experiments from the server"), CX._flagToExperiments = new Map, RX.forEach((RX => {
                  if (RX.feature_flag_key) {
                    var fX;
                    CX._flagToExperiments && (XX._logInfo("setting flag key ", RX.feature_flag_key, " to web experiment ", RX), null === (fX = CX._flagToExperiments) || void 0 === fX || fX.set(RX.feature_flag_key, RX));
                    const aX = CX._instance.getFeatureFlag(RX.feature_flag_key);
                    WC(aX) && RX.variants[aX] && CX._applyTransforms(RX.name, aX, RX.variants[aX].transforms)
                  } else if (RX.variants)
                    for (const aX in RX.variants) {
                      const fX = RX.variants[aX];
                      XX._matchesTestVariant(fX, CX._instance) && CX._applyTransforms(RX.name, aX, fX.transforms)
                    }
                }))
              }), RX)
            }, this._instance.onFeatureFlags((XX => {
              this.onFeatureFlags(XX)
            }))
          }
          initialize() {}
          onFeatureFlags(RX) {
            if (this._is_bot()) XX._logInfo(iP);
            else if (!this._config.disable_web_experiments) {
              if (pC(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              XX._logInfo("applying feature flags", RX), RX.forEach((XX => {
                var RX;
                if (this._flagToExperiments && (null === (RX = this._flagToExperiments) || void 0 === RX ? void 0 : RX.has(XX))) {
                  var CX;
                  const RX = this._instance.getFeatureFlag(XX),
                    fX = null === (CX = this._flagToExperiments) || void 0 === CX ? void 0 : CX.get(XX);
                  RX && (null == fX ? void 0 : fX.variants[RX]) && this._applyTransforms(fX.name, RX, fX.variants[RX].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const RX = XX.getWindowLocation();
            if (null == RX ? void 0 : RX.search) {
              const CX = si(null == RX ? void 0 : RX.search, "__experiment_id"),
                fX = si(null == RX ? void 0 : RX.search, "__experiment_variant");
              CX && fX && (XX._logInfo(`previewing web experiments ${CX} && ${fX}`), this.getWebExperiments((XX => {
                this._showPreviewWebExperiment(parseInt(CX), fX, XX)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(XX, RX, CX) {
            if (this._config.disable_web_experiments && !CX) return XX([]);
            const fX = this._instance.get_property("$web_experiments");
            if (fX && !RX) return XX(fX);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: RX => XX(200 === RX.statusCode && RX.json && RX.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(RX, CX, fX) {
            const aX = fX.filter((XX => XX.id === RX));
            aX && aX.length > 0 && (XX._logInfo(`Previewing web experiment [${aX[0].name}] with variant [${CX}]`), this._applyTransforms(aX[0].name, CX, aX[0].variants[CX].transforms))
          }
          static _matchesTestVariant(RX, CX) {
            return !pC(RX.conditions) && XX._matchUrlConditions(RX, CX) && XX._matchUTMConditions(RX)
          }
          static _matchUrlConditions(RX, CX) {
            var fX;
            if (pC(RX.conditions) || pC(null === (fX = RX.conditions) || void 0 === fX ? void 0 : fX.url)) return !0;
            const aX = XX.getWindowLocation();
            if (aX) {
              var nX, AX, oX;
              const XX = Uo(CX, aX.href);
              return !(null === (nX = RX.conditions) || void 0 === nX ? void 0 : nX.url) || LP[null !== (AX = null === (oX = RX.conditions) || void 0 === oX ? void 0 : oX.urlMatchType) && void 0 !== AX ? AX : "icontains"](RX.conditions.url, XX)
            }
            return !1
          }
          static getWindowLocation() {
            return null == gR ? void 0 : gR.location
          }
          static _matchUTMConditions(XX) {
            var RX;
            if (pC(XX.conditions) || pC(null === (RX = XX.conditions) || void 0 === RX ? void 0 : RX.utm)) return !0;
            const CX = RL();
            if (CX.utm_source) {
              var fX, aX, nX, AX, oX, iX, LX, cX;
              const RX = !(null === (fX = XX.conditions) || void 0 === fX || null === (fX = fX.utm) || void 0 === fX ? void 0 : fX.utm_campaign) || (null === (aX = XX.conditions) || void 0 === aX || null === (aX = aX.utm) || void 0 === aX ? void 0 : aX.utm_campaign) == CX.utm_campaign,
                dX = !(null === (nX = XX.conditions) || void 0 === nX || null === (nX = nX.utm) || void 0 === nX ? void 0 : nX.utm_source) || (null === (AX = XX.conditions) || void 0 === AX || null === (AX = AX.utm) || void 0 === AX ? void 0 : AX.utm_source) == CX.utm_source,
                hX = !(null === (oX = XX.conditions) || void 0 === oX || null === (oX = oX.utm) || void 0 === oX ? void 0 : oX.utm_medium) || (null === (iX = XX.conditions) || void 0 === iX || null === (iX = iX.utm) || void 0 === iX ? void 0 : iX.utm_medium) == CX.utm_medium,
                PX = !(null === (LX = XX.conditions) || void 0 === LX || null === (LX = LX.utm) || void 0 === LX ? void 0 : LX.utm_term) || (null === (cX = XX.conditions) || void 0 === cX || null === (cX = cX.utm) || void 0 === cX ? void 0 : cX.utm_term) == CX.utm_term;
              return RX && hX && PX && dX
            }
            return !1
          }
          static _logInfo(XX) {
            for (var RX = arguments.length, CX = new Array(RX > 1 ? RX - 1 : 0), fX = 1; fX < RX; fX++) CX[fX - 1] = arguments[fX];
            lA.info(`[WebExperiments] ${XX}`, CX)
          }
          _applyTransforms(RX, CX, fX) {
            this._is_bot() ? XX._logInfo(iP) : "control" !== CX ? fX.forEach((fX => {
              if (fX.selector) {
                var aX;
                XX._logInfo(`applying transform of variant ${CX} for experiment ${RX} `, fX);
                const nX = null === (aX = document) || void 0 === aX ? void 0 : aX.querySelectorAll(fX.selector);
                null == nX || nX.forEach((XX => {
                  const RX = XX;
                  fX.html && (RX.innerHTML = fX.html), fX.css && RX.setAttribute("style", fX.css)
                }))
              }
            })) : XX._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return tR && this._instance ? nd(tR, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, vP),
      OP = {
        conversations: class {
          constructor(XX) {
            this._instance = XX, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(XX) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = XX.ok, !XX.ok) return;
            const RX = XX.config.conversations;
            pC(RX) || (MC(RX) ? this._isConversationsEnabled = RX : (this._isConversationsEnabled = RX.enabled, this._remoteConfig = RX), this.loadIfEnabled())
          }
          reset() {
            var XX;
            null === (XX = this._conversationsManager) || void 0 === XX || XX.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (Xo(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const XX = null == oC ? void 0 : oC.__PosthogExtensions__;
            if (XX && !zC(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const RX = XX.initConversations;
                  if (RX) return this._completeInitialization(RX), void(this._isInitializing = !1);
                  const CX = XX.loadExternalDependency;
                  if (!CX) return void this._handleLoadError(qR);
                  CX(this._instance, "conversations", (RX => {
                    RX || !XX.initConversations ? this._handleLoadError("Could not load conversations script", RX) : this._completeInitialization(XX.initConversations), this._isInitializing = !1
                  }))
                } catch (XX) {
                  this._handleLoadError("Error initializing conversations", XX), this._isInitializing = !1
                }
              } else cP.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(XX) {
            if (this._remoteConfig) try {
              this._conversationsManager = XX(this._remoteConfig, this._instance), this._loadFailed = !1, cP.info("Conversations loaded successfully")
            } catch (XX) {
              this._handleLoadError("Error completing conversations initialization", XX)
            } else cP.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(XX, RX) {
            cP.error(XX, RX), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : cP.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !JC(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : Xo(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : zC(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? pC(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == oC ? void 0 : oC.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var XX, RX;
            return null !== (XX = null === (RX = this._conversationsManager) || void 0 === RX ? void 0 : RX.isVisible()) && void 0 !== XX && XX
          }
          sendMessage(XX, RX, CX) {
            var fX = this;
            return DC((function*() {
              return fX._conversationsManager ? fX._conversationsManager.sendMessage(XX, RX, CX) : (cP.warn(dP), null)
            }))()
          }
          getMessages(XX, RX) {
            var CX = this;
            return DC((function*() {
              return CX._conversationsManager ? CX._conversationsManager.getMessages(XX, RX) : (cP.warn(dP), null)
            }))()
          }
          markAsRead(XX) {
            var RX = this;
            return DC((function*() {
              return RX._conversationsManager ? RX._conversationsManager.markAsRead(XX) : (cP.warn(dP), null)
            }))()
          }
          getTickets(XX) {
            var RX = this;
            return DC((function*() {
              return RX._conversationsManager ? RX._conversationsManager.getTickets(XX) : (cP.warn(dP), null)
            }))()
          }
          requestRestoreLink(XX) {
            var RX = this;
            return DC((function*() {
              return RX._conversationsManager ? RX._conversationsManager.requestRestoreLink(XX) : (cP.warn(dP), null)
            }))()
          }
          restoreFromToken(XX) {
            var RX = this;
            return DC((function*() {
              return RX._conversationsManager ? RX._conversationsManager.restoreFromToken(XX) : (cP.warn(dP), null)
            }))()
          }
          restoreFromUrlToken() {
            var XX = this;
            return DC((function*() {
              return XX._conversationsManager ? XX._conversationsManager.restoreFromUrlToken() : (cP.warn(dP), null)
            }))()
          }
          getCurrentTicketId() {
            var XX, RX;
            return null !== (XX = null === (RX = this._conversationsManager) || void 0 === RX ? void 0 : RX.getCurrentTicketId()) && void 0 !== XX ? XX : null
          }
          getWidgetSessionId() {
            var XX, RX;
            return null !== (XX = null === (RX = this._conversationsManager) || void 0 === RX ? void 0 : RX.getWidgetSessionId()) && void 0 !== XX ? XX : null
          }
          _onIdentityChanged() {
            var XX;
            null === (XX = this._conversationsManager) || void 0 === XX || XX.setIdentity()
          }
          _onIdentityCleared() {
            var XX;
            null === (XX = this._conversationsManager) || void 0 === XX || XX.clearIdentity()
          }
        }
      },
      gP = {
        logs: class extends TP {
          constructor(XX) {
            super({
              get() {
                var RX;
                return null == XX || null === (RX = XX.config) || void 0 === RX ? void 0 : RX.logs
              },
              captureHintKey: YX,
              get remoteConfigWillArrive() {
                var RX, CX;
                return !(null === (RX = XX._shouldDisableFlags) || void 0 === RX ? void 0 : RX.call(XX)) || !!(null === (CX = oC._POSTHOG_REMOTE_CONFIG) || void 0 === CX || null === (CX = CX[XX.config.token]) || void 0 === CX ? void 0 : CX.config)
              }
            }, (() => function(XX) {
              var RX;
              const CX = {};
              if (CX.distinctId = XX.get_distinct_id(), XX.sessionManager) {
                const {
                  sessionId: RX,
                  windowId: fX,
                  sessionStartTimestamp: aX,
                  lastActivityTimestamp: nX
                } = XX.sessionManager.checkAndGetSessionAndWindowId(!0);
                CX.sessionId = RX, CX.windowId = fX, pC(aX) || (CX.sessionStartTimestamp = aX), pC(nX) || (CX.lastActivityTimestamp = nX)
              }
              if ((null == oC || null === (RX = oC.location) || void 0 === RX ? void 0 : RX.href) && (CX.currentUrl = XX.config.disable_capture_url_hashes ? ha(oC.location.href) : oC.location.href), XX.featureFlags) {
                const RX = XX.featureFlags.getFlags();
                RX && RX.length > 0 && (CX.activeFeatureFlags = RX)
              }
              return CX
            }(XX))), this._instance = XX, this.name = Vd, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const XX = YA("[logs]"),
              RX = null == oC ? void 0 : oC.__PosthogExtensions__;
            if (!RX) return void XX.error("PostHog Extensions not found.");
            const CX = RX.loadExternalDependency;
            if (CX) return XX => {
              CX(this._instance, "logs", (CX => {
                const fX = RX.logs;
                XX(CX, (null == fX ? void 0 : fX.initializeLogs) ? {
                  initialize: XX => fX.initializeLogs(XX),
                  replay(XX, RX) {
                    var CX;
                    return null === (CX = fX.replayConsoleBuffer) || void 0 === CX ? void 0 : CX.call(fX, XX, RX)
                  }
                } : void 0)
              }))
            };
            XX.error(qR)
          }
        }
      },
      EP = {
        metrics: class {
          constructor(XX) {
            this._instance = XX, this._logger = YA("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var XX;
            if (this._disposed) return;
            const RX = !!(null === (XX = this._instance.config.metrics) || void 0 === XX ? void 0 : XX.network);
            RX && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (XX => {
              let RX = !0;
              const CX = () => RX ? (XX => {
                  var RX;
                  const CX = null === (RX = XX.config.metrics) || void 0 === RX ? void 0 : RX.network;
                  return !0 === CX ? {} : CX || void 0
                })(XX) : void 0,
                fX = pP(XX, CX),
                aX = BP(XX, CX);
              return () => {
                RX = !1, fX(), aX()
              }
            })(this._instance) : !RX && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var XX;
            const RX = null === (XX = this._instance) || void 0 === XX || null === (XX = XX.config) || void 0 === XX ? void 0 : XX.metrics;
            var CX;
            return this._core && this._resolvedFrom === RX || (null === (CX = this._core) || void 0 === CX || CX.reset(), this._resolvedFrom = RX, this._core = new KA(this._createHost(), function(XX) {
              var RX, CX, fX, aX, nX;
              const AX = null == XX ? void 0 : XX.resourceAttributes;
              return {
                serviceName: null !== (RX = null == AX ? void 0 : AX["service.name"]) && void 0 !== RX ? RX : null == XX ? void 0 : XX.serviceName,
                serviceVersion: null !== (CX = null == AX ? void 0 : AX["service.version"]) && void 0 !== CX ? CX : null == XX ? void 0 : XX.serviceVersion,
                environment: null !== (fX = null == AX ? void 0 : AX["deployment.environment"]) && void 0 !== fX ? fX : null == XX ? void 0 : XX.environment,
                resourceAttributes: AX,
                beforeSend: null == XX ? void 0 : XX.beforeSend,
                flushIntervalMs: null !== (aX = null == XX ? void 0 : XX.flushIntervalMs) && void 0 !== aX ? aX : 1e4,
                maxSeriesPerFlush: null !== (nX = null == XX ? void 0 : XX.maxSeriesPerFlush) && void 0 !== nX ? nX : 1e3
              }
            }(RX), this._logger)), this._core
          }
          count(XX) {
            let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              CX = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(XX, RX, CX)
          }
          gauge(XX, RX, CX) {
            this._getCore().gauge(XX, RX, CX)
          }
          histogram(XX, RX, CX) {
            this._getCore().histogram(XX, RX, CX)
          }
          flush(XX) {
            if (!this._core) return Promise.resolve();
            if (XX) {
              const RX = this._core.drainWindow();
              return RX && this._sendMetricsBatch(RX, XX), Promise.resolve()
            }
            return this._core.flush().catch((XX => this._logger.error("PostHog metrics flush failed:", XX)))
          }
          reset() {
            var XX;
            null === (XX = this._core) || void 0 === XX || XX.reset()
          }
          dispose() {
            var XX, RX;
            this._disposed = !0, null === (XX = this._stopNetworkMetrics) || void 0 === XX || XX.call(this), this._stopNetworkMetrics = void 0, null === (RX = this._core) || void 0 === RX || RX.reset()
          }
          _createHost() {
            const XX = this._instance,
              RX = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !XX.is_capturing()
              },
              _sendMetricsBatch: XX => RX._sendMetricsBatch(XX),
              getLibraryId: () => nX.LIB_NAME,
              getLibraryVersion: () => nX.LIB_VERSION
            }
          }
          _sendMetricsBatch(XX, RX) {
            return new Promise((CX => {
              let fX = !1;
              const aX = XX => {
                  fX || (fX = !0, clearTimeout(nX), CX(XX))
                },
                nX = setTimeout((() => aX({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(ua(ua({
                method: "POST",
                url: this._metricsUrl(),
                data: XX,
                compression: "best-available",
                batchKey: "metrics"
              }, RX && {
                transport: RX
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(XX) {
                  const RX = XX.statusCode;
                  if (RX >= 200 && 300 > RX) aX({
                    kind: "ok"
                  });
                  else if (413 === RX) aX({
                    kind: "too-large"
                  });
                  else if (0 !== RX && 408 !== RX && 429 !== RX && 500 > RX) aX({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${RX}`)
                  });
                  else {
                    var CX;
                    aX({
                      kind: "retry-later",
                      error: null !== (CX = XX.error) && void 0 !== CX ? CX : new Error(`metrics request failed with status ${RX}`)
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
      tP = {
        webMCP: class {
          constructor(XX) {
            this._instance = XX, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const XX = null == rR ? void 0 : rR.modelContext;
            if (!XX || !uC(XX.registerTool)) return;
            const RX = VP.get(XX);
            if (RX) return RX.instances.add(this._instance), void(this._isPatched = !0);
            const CX = {
                instances: new Set([this._instance])
              },
              fX = XX.registerTool,
              aX = this;
            hh(XX, "registerTool", (XX => {
              const RX = XX;
              return function(XX) {
                let fX = XX;
                for (var nX = arguments.length, AX = new Array(nX > 1 ? nX - 1 : 0), oX = 1; oX < nX; oX++) AX[oX - 1] = arguments[oX];
                try {
                  fX = aX._wrapTool(XX, CX)
                } catch (CX) {
                  return RX.call(this, XX, ...AX)
                }
                return RX.call(this, fX, ...AX)
              }
            })), XX.registerTool !== fX && (VP.set(XX, CX), this._isPatched = !0)
          }
          _wrapTool(XX, RX) {
            if (!XX || !uC(XX.execute)) return XX;
            const CX = XX.execute,
              fX = this,
              {
                tool: aX,
                injected: nX
              } = function(XX, RX) {
                const CX = {
                    intent: !1,
                    model: !1
                  },
                  fX = XX.inputSchema;
                if (! function(XX) {
                    return !!zC(XX) || jC(XX) && Object.keys(XX).every((XX => MP.has(XX) || XX.startsWith("x-"))) && !0 !== XX.additionalProperties && !jC(XX.additionalProperties) && (!XX.type || "object" === XX.type) && (!XX.properties || jC(XX.properties)) && (!XX.required || TC(XX.required))
                  }(fX)) return {
                  tool: yP(XX),
                  injected: CX
                };
                const aX = (null == fX ? void 0 : fX.properties) || {},
                  nX = XX => xP(aX, XX) || TC(null == fX ? void 0 : fX.required) && fX.required.includes(XX);
                if (CX.intent = RX.intent && !nX("context"), CX.model = RX.model && !nX("llm_model"), !CX.intent && !CX.model) return {
                  tool: yP(XX),
                  injected: CX
                };
                const AX = ua({}, aX),
                  oX = TC(null == fX ? void 0 : fX.required) ? [...fX.required] : [];
                return CX.intent && (AX.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, oX.includes("context") || oX.push("context")), CX.model && (AX.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, oX.includes("llm_model") || oX.push("llm_model")), {
                  tool: yP(XX, ua(ua({}, fX), {}, {
                    type: (null == fX ? void 0 : fX.type) || "object",
                    properties: AX,
                    required: oX
                  })),
                  injected: CX
                }
              }(XX, function(XX) {
                const RX = {
                  intent: !1,
                  model: !1
                };
                for (const CX of XX.instances) {
                  const XX = FP(CX.config.capture_webmcp);
                  RX.intent || (RX.intent = !0 === (null == XX ? void 0 : XX.intent)), RX.model || (RX.model = !0 === (null == XX ? void 0 : XX.model))
                }
                return RX
              }(RX));
            return Object.defineProperty(aX, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var AX = arguments.length, oX = new Array(AX), iX = 0; iX < AX; iX++) oX[iX] = arguments[iX];
                const LX = new Date,
                  cX = function(XX, RX) {
                    if (!jC(XX)) return {};
                    try {
                      const CX = RX.intent ? kP(XX.context, 2048, !0) : void 0,
                        fX = RX.model ? kP(XX.llm_model, 256) : void 0;
                      return ua(ua({}, CX && "{}" !== CX ? {
                        intent: CX
                      } : {}), fX && "unknown" !== fX.toLowerCase() ? {
                        model: fX
                      } : {})
                    } catch (XX) {
                      return {}
                    }
                  }(oX[0], nX),
                  dX = function(XX, RX) {
                    const CX = XX[0];
                    if (!jC(CX)) return XX;
                    try {
                      const fX = RX.intent && xP(CX, "context"),
                        aX = RX.model && xP(CX, "llm_model");
                      if (!fX && !aX) return XX;
                      const nX = ua({}, CX);
                      return fX && delete nX.context, aX && delete nX.llm_model, [nX, ...XX.slice(1)]
                    } catch (RX) {
                      return XX
                    }
                  }(oX, nX);
                let hX;
                try {
                  hX = CX.apply(this === aX ? XX : this, dX)
                } catch (XX) {
                  throw fX._captureToolCall(RX, aX, LX, !0, cX), XX
                }
                return (PX = hX) && "function" == typeof PX.then ? Promise.resolve(hX).then((XX => (fX._captureToolCall(RX, aX, LX, mP(XX), cX), XX)), (XX => {
                  throw fX._captureToolCall(RX, aX, LX, !0, cX), XX
                })) : (fX._captureToolCall(RX, aX, LX, mP(hX), cX), hX);
                var PX
              }
            }), aX
          }
          _captureToolCall(XX, RX, CX, fX, aX) {
            const nX = Date.now() - CX.getTime();
            for (const AX of XX.instances) {
              const oX = FP(AX.config.capture_webmcp);
              if (oX) try {
                AX.capture("$mcp_tool_call", ua(ua({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: RX.name,
                  $mcp_resource_name: RX.name,
                  $mcp_tool_description: RX.description,
                  $mcp_server_name: null == XC ? void 0 : XC.hostname,
                  $mcp_duration_ms: nX,
                  $mcp_is_error: fX
                }, oX.intent && aX.intent ? {
                  $mcp_intent: aX.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), oX.model && aX.model ? {
                  $mcp_llm_model: aX.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: CX
                })
              } catch (XX) {
                continue
              }
            }
          }
        }
      };
    Rh.__defaultExtensionClasses = ua({}, ua(ua(ua(ua(ua(ua(ua(ua(ua(ua(ua(ua(ua(ua({}, vP), KP), qP), lP), YP), DP), wP), IP), HP), sP), OP), gP), EP), tP));
    const rP = function() {
      nX.SDK_DIST_CHANNEL = "npm";
      const XX = xd[Od] = new Rh;
      return function() {
        function XX() {
          XX.done || (XX.done = !0, wc = !1, IA(xd, (function(XX) {
            XX._dom_loaded()
          })))
        }(null == rR ? void 0 : rR.addEventListener) ? "complete" === rR.readyState ? XX() : rA(rR, "DOMContentLoaded", XX, {
          capture: !1
        }): gR && lA.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), XX
    }()
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);