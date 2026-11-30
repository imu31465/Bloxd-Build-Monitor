export const id = 290;
export const ids = [290];
export const modules = {
  42055: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => iv,
      f: () => Wk
    });
    const oC = "0.9.4",
      aC = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: oC
      };
    var PC = aC;
    const AC = "$early_access_features",
      KC = "$active_feature_flags",
      LC = "$feature_flag_details",
      vC = "$feature_flag_errors",
      bC = "$feature_flag_evaluated_at",
      cC = "$feature_flag_request_id",
      hC = "$minimal_flag_called_events",
      kC = "$enabled_feature_flags",
      QC = "$stored_group_properties",
      rC = "$stored_person_properties",
      yC = "$flag_call_reported",
      iC = "$flag_call_reported_session_id",
      XC = "$feature_flag_payloads",
      RC = "$override_feature_flags",
      EC = "$override_feature_flag_payloads",
      xC = "visibilitychange",
      nC = "$people_distinct_id",
      wC = "distinct_id",
      uC = "$device_id",
      jC = "$device_model",
      SC = "__alias",
      BC = "__cmpns",
      sC = "$fbc",
      ZC = "$fbc_persistence",
      UC = "$fbp",
      TC = "$fbp_persistence",
      dC = "__timers",
      MC = "$autocapture_disabled_server_side",
      IC = "$heatmaps_enabled_server_side",
      eC = "$exception_capture_enabled_server_side",
      qC = "$error_tracking_suppression_rules",
      tC = "$error_tracking_capture_extension_exceptions",
      FC = "$web_vitals_enabled_server_side",
      JC = "$dead_clicks_enabled_server_side",
      OC = "$product_tours_enabled_server_side",
      VC = "$logs_capture_enabled_server_side",
      HC = "$web_vitals_allowed_metrics",
      WC = "$session_recording_remote_config",
      mC = "$session_recording_enabled_server_side",
      fC = "$replay_sample_rate",
      GC = "$replay_override_sampling",
      gC = "$replay_override_linked_flag",
      zC = "$replay_override_url_trigger",
      YC = "$replay_override_event_trigger",
      NC = "$sesid",
      pC = "$session_is_sampled",
      CD = "$session_past_minimum_duration",
      DD = "$session_recording_url_trigger_activated_session",
      lD = "$session_recording_event_trigger_activated_session",
      oD = "$debug_first_full_snapshot_timestamp",
      aD = "$sess_rec_flush_size",
      PD = "$groups",
      AD = "$surveys",
      KD = "$surveys_loaded_at",
      LD = "$surveys_activated",
      vD = "$surveys_activated_session",
      bD = "$surveys_activated_timestamps",
      cD = "ph_product_tours",
      hD = "$product_tours_activated",
      kD = "$product_tours_activated_session",
      QD = "$conversations_widget_session_id",
      rD = "$conversations_ticket_id",
      yD = "$conversations_widget_state",
      iD = "$conversations_user_traits",
      XD = "$user_state",
      RD = "$client_session_props",
      ED = "$capture_rate_limit",
      xD = "$initial_campaign_params",
      nD = "$initial_referrer_info",
      wD = "$initial_person_info",
      uD = "$epp",
      jD = "$posthog_cookieless",
      SD = "$cookieless_mode",
      BD = "$sdk_debug_extensions_init_method",
      sD = "$sdk_debug_extensions_init_time_ms",
      ZD = "$sdk_debug_recording_script_not_loaded",
      UD = "$sdk_debug_replay_stale_config",
      TD = "$sdk_debug_replay_event_trigger_status",
      dD = "$sdk_debug_replay_linked_flag_trigger_status",
      MD = "$sdk_debug_replay_matched_recording_trigger_groups",
      ID = "$sdk_debug_replay_pending_trigger_conditions",
      eD = "$sdk_debug_replay_remote_trigger_matching_config",
      qD = "$sdk_debug_replay_trigger_groups_count",
      tD = "$sdk_debug_replay_url_trigger_status",
      FD = "$session_recording_start_reason",
      JD = "PostHog loadExternalDependency extension not found.",
      OD = "anonymous",
      VD = "identified",
      HD = "identified_only",
      WD = "beforeunload",
      mD = "$pageview",
      fD = "$pageleave",
      GD = "$identify",
      gD = "$groupidentify",
      zD = "u" > typeof window ? window : void 0,
      YD = "u" > typeof globalThis ? globalThis : zD,
      ND = null == YD ? void 0 : YD.navigator,
      pD = null == YD ? void 0 : YD.document,
      Cl = null == YD ? void 0 : YD.location,
      Dl = null == YD ? void 0 : YD.fetch,
      ll = (null == YD ? void 0 : YD.XMLHttpRequest) && "withCredentials" in new YD.XMLHttpRequest ? YD.XMLHttpRequest : void 0,
      ol = null == YD ? void 0 : YD.AbortController,
      al = null == YD ? void 0 : YD.CompressionStream,
      Pl = null == ND ? void 0 : ND.userAgent,
      Al = "undefined" != typeof globalThis ? globalThis : zD;
    Al && "undefined" == typeof self && (Al.self = Al), Al && "undefined" == typeof File && (Al.File = function() {});
    const Kl = null != zD ? zD : {};
    var Ll = function(CC) {
        return CC.AnonymousId = "anonymous_id", CC.DistinctId = "distinct_id", CC.Props = "props", CC.EnablePersonProcessing = "enable_person_processing", CC.PersonMode = "person_mode", CC.FeatureFlagDetails = "feature_flag_details", CC.FeatureFlags = "feature_flags", CC.FeatureFlagPayloads = "feature_flag_payloads", CC.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", CC.BootstrapFeatureFlags = "bootstrap_feature_flags", CC.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", CC.OverrideFeatureFlags = "override_feature_flags", CC.Queue = "queue", CC.AiQueue = "ai_queue", CC.AiCaptureQueue = "ai_capture_queue", CC.LogsQueue = "logs_queue", CC.OptedOut = "opted_out", CC.SessionId = "session_id", CC.SessionStartTimestamp = "session_start_timestamp", CC.SessionLastTimestamp = "session_timestamp", CC.PersonProperties = "person_properties", CC.GroupProperties = "group_properties", CC.InstalledAppBuild = "installed_app_build", CC.InstalledAppVersion = "installed_app_version", CC.SessionReplay = "session_replay", CC.PushRegistered = "push_registered", CC.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", CC.SurveyLastSeenDate = "survey_last_seen_date", CC.SurveysInProgress = "surveys_in_progress", CC.SurveysSeen = "surveys_seen", CC.Surveys = "surveys", CC.RemoteConfig = "remote_config", CC.FlagsEndpointWasHit = "flags_endpoint_was_hit", CC.DeviceId = "device_id", CC
      }({}),
      vl = function(CC) {
        return CC.GZipJS = "gzip-js", CC.Base64 = "base64", CC
      }({});
    const bl = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      cl = ["token"];

    function hl(CC, DC) {
      return -1 !== CC.indexOf(DC)
    }
    const kl = function(CC) {
        return CC.trim()
      },
      Ql = function(CC) {
        return CC.replace(/^\$/, "")
      };

    function rl(CC) {
      var DC;
      const lC = [];
      return null !== (DC = JSON.stringify(CC, (function(CC, DC) {
        if ("bigint" == typeof DC) return DC.toString();
        if ("function" != typeof DC && "symbol" != typeof DC) {
          if (DC instanceof Error) return {
            name: DC.name,
            message: DC.message,
            stack: DC.stack
          };
          if (DC && "object" == typeof DC) {
            for (; lC.length > 0 && lC[lC.length - 1] !== this;) lC.pop();
            if (lC.includes(DC)) return "[Circular]";
            lC.push(DC)
          }
          return DC
        }
      }))) && void 0 !== DC ? DC : "null"
    }
    const yl = Object.prototype,
      il = yl.hasOwnProperty,
      Xl = yl.toString,
      Rl = Array.isArray || function(CC) {
        return "[object Array]" === Xl.call(CC)
      },
      El = CC => "function" == typeof CC,
      xl = CC => CC === Object(CC) && !Rl(CC),
      nl = CC => {
        if (xl(CC)) {
          for (const DC in CC)
            if (il.call(CC, DC)) return !1;
          return !0
        }
        return !1
      },
      wl = CC => void 0 === CC,
      ul = CC => "[object String]" == Xl.call(CC),
      jl = CC => ul(CC) && 0 === CC.trim().length,
      Sl = CC => null === CC,
      Bl = CC => wl(CC) || Sl(CC),
      sl = CC => "[object Number]" == Xl.call(CC) && CC == CC,
      Zl = CC => sl(CC) && CC > 0,
      Ul = CC => "[object Boolean]" === Xl.call(CC),
      Tl = CC => hl(bl, CC),
      dl = CC => hl(cl, CC);

    function Ml(CC) {
      return null === CC || "object" != typeof CC
    }

    function Il(CC, DC) {
      return {}.toString.call(CC) === `[object ${DC}]`
    }

    function el(CC) {
      switch ({}.toString.call(CC)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return tl(CC, Error)
      }
    }

    function ql(CC) {
      return "u" > typeof Event && tl(CC, Event)
    }

    function tl(CC, DC) {
      try {
        return CC instanceof DC
      } catch (CC) {
        return !1
      }
    }
    const Fl = [!0, "true", 1, "1", "yes"],
      Jl = CC => hl(Fl, CC),
      Ol = [!1, "false", 0, "0", "no"];

    function Vl(CC, DC, lC, oC, aC, PC, AC) {
      try {
        var KC = CC[PC](AC),
          LC = KC.value
      } catch (CC) {
        return void lC(CC)
      }
      KC.done ? DC(LC) : Promise.resolve(LC).then(oC, aC)
    }

    function Hl(CC) {
      return function() {
        var DC = this,
          lC = arguments;
        return new Promise((function(oC, aC) {
          var PC = CC.apply(DC, lC);

          function AC(CC) {
            Vl(PC, oC, aC, AC, KC, "next", CC)
          }

          function KC(CC) {
            Vl(PC, oC, aC, AC, KC, "throw", CC)
          }
          AC(void 0)
        }))
      }
    }
    const Wl = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      ml = new Map,
      fl = function(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!CC) return !1;
        const lC = function(CC, DC) {
            let lC = "";
            for (let oC = 0; DC.length > oC; oC++) {
              const CC = DC[oC];
              lC += CC.length + ":" + CC
            }
            return CC.length + ":" + CC + "|" + DC.length + ":" + lC
          }(CC, DC),
          oC = ml.get(lC);
        if (void 0 !== oC) return oC;
        const aC = CC.toLowerCase(),
          PC = Wl.concat(DC).some((CC => -1 !== aC.indexOf(CC.toLowerCase())));
        return 256 > ml.size || ml.clear(), ml.set(lC, PC), PC
      };

    function Gl(CC, DC, lC, oC, aC) {
      return DC > lC && (oC.warn("min cannot be greater than max."), DC = lC), sl(CC) ? CC > lC ? (oC.warn(" cannot be  greater than max: " + lC + ". Using max value instead."), lC) : DC > CC ? (oC.warn(" cannot be less than min: " + DC + ". Using min value instead."), DC) : CC : (oC.warn(" must be a number. using max or fallback. max: " + lC + ", fallback: " + aC), Gl(null != aC ? aC : lC, DC, lC, oC))
    }
    var gl = class {
      constructor(CC) {
        this._buckets = {}, this._onBucketRateLimited = CC._onBucketRateLimited, this._bucketSize = Gl(CC.bucketSize, 0, 100, CC._logger), this._refillRate = Gl(CC.refillRate, 0, this._bucketSize, CC._logger), this._refillInterval = Gl(CC.refillInterval, 0, 864e5, CC._logger)
      }
      _applyRefill(CC, DC) {
        const lC = Math.floor((DC - CC.lastAccess) / this._refillInterval);
        lC > 0 && (CC.tokens = Math.min(CC.tokens + lC * this._refillRate, this._bucketSize), CC.lastAccess = CC.lastAccess + lC * this._refillInterval)
      }
      consumeRateLimit(CC) {
        var DC;
        const lC = Date.now(),
          oC = String(CC);
        let aC = this._buckets[oC];
        return aC ? this._applyRefill(aC, lC) : (aC = {
          tokens: this._bucketSize,
          lastAccess: lC
        }, this._buckets[oC] = aC), 0 === aC.tokens || (aC.tokens--, 0 === aC.tokens && (null === (DC = this._onBucketRateLimited) || void 0 === DC || DC.call(this, CC)), 0 === aC.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const zl = "Mobile",
      Yl = "Android",
      Nl = "Tablet",
      pl = "Android Tablet",
      Co = "iPad",
      Do = "Apple Watch",
      oo = "Safari",
      ao = "BlackBerry",
      Po = "Samsung Internet",
      Ao = "Chrome",
      Ko = "Chrome iOS",
      Lo = "Internet Explorer",
      vo = "Internet Explorer Mobile",
      bo = "Opera",
      co = "Microsoft Edge",
      ho = "Firefox",
      ko = "Firefox iOS",
      Qo = "Nintendo",
      ro = "PlayStation",
      yo = "Xbox",
      io = "Android Mobile",
      Xo = "Mobile Safari",
      Ro = "Windows",
      Eo = "Windows Phone",
      xo = "Nokia",
      no = "Ouya",
      wo = "Generic " + zl.toLowerCase(),
      uo = "Generic " + Nl.toLowerCase(),
      jo = "Konqueror",
      So = "Oculus Browser",
      Bo = "Vivaldi",
      so = "Yandex",
      Zo = "Whale",
      Uo = "DuckDuckGo",
      To = "Pale Moon",
      Mo = "Waterfox",
      Io = "Brave",
      eo = "Claude",
      qo = "Codex",
      to = "ChatGPT",
      Fo = "Google Search App",
      Jo = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      Oo = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      Vo = new RegExp(yo, "i"),
      Ho = new RegExp("PlayStation \\w+", "i"),
      Wo = new RegExp("Nintendo \\w+", "i"),
      mo = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      fo = {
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
      Go = function(CC, DC, lC, oC) {
        DC = DC || "";
        const aC = function(CC) {
          return (null == CC ? void 0 : CC.brave) ? Io : null
        }(lC);
        return aC || ((null == oC ? void 0 : oC.detectGoogleSearchApp) && hl(CC, "GSA/") ? Fo : hl(CC, " OPR/") && hl(CC, "Mini") ? "Opera Mini" : hl(CC, " OPR/") ? bo : mo.test(CC) ? ao : hl(CC, "IEMobile") || hl(CC, "WPDesktop") ? vo : hl(CC, "OculusBrowser") ? So : hl(CC, "SamsungBrowser") ? Po : hl(CC, "Edge") || hl(CC, "Edg/") ? co : hl(CC, "Vivaldi/") ? Bo : hl(CC, "YaBrowser/") ? so : hl(CC, "Whale/") ? Zo : hl(CC, "DuckDuckGo/") || hl(CC, "Ddg/") ? Uo : hl(CC, "Claude/") ? eo : hl(CC, "Codex/") ? qo : hl(CC, "ChatGPT/") ? to : hl(CC, "FBIOS") ? "Facebook Mobile" : hl(CC, "UCWEB") || hl(CC, "UCBrowser") ? "UC Browser" : hl(CC, "CriOS") ? Ko : hl(CC, "CrMo") || hl(CC, Ao) ? Ao : hl(CC, Yl) && hl(CC, oo) ? io : hl(CC, "FxiOS") ? ko : hl(CC.toLowerCase(), jo.toLowerCase()) ? jo : hl(CC, "Brave/") ? Io : ((CC, DC) => DC && hl(DC, "Apple") || function(CC) {
          return hl(CC, oo) && !hl(CC, Ao) && !hl(CC, Yl)
        }(CC))(CC, DC) ? hl(CC, zl) ? Xo : oo : hl(CC, "PaleMoon/") ? To : hl(CC, "Waterfox/") ? Mo : hl(CC, ho) ? ho : hl(CC, "MSIE") || hl(CC, "Trident/") ? Lo : hl(CC, "Gecko") ? ho : "")
      },
      go = {
        [vo]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [co]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [Ao]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [Ko]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [oo]: [Jo],
        [Xo]: [Jo],
        [bo]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [ho]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [ko]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [jo]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [ao]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), Jo],
        [io]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [Po]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [So]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [Bo]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [so]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [Zo]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [Io]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [eo]: [Oo],
        [qo]: [Oo],
        [to]: [Oo],
        [Uo]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [To]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [Mo]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [Fo]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [Lo]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      zo = function(CC, DC, lC, oC) {
        const aC = Go(CC, DC, lC, oC),
          PC = go[aC];
        if (wl(PC)) return null;
        for (let AC = 0; PC.length > AC; AC++) {
          const DC = CC.match(PC[AC]);
          if (DC) return parseFloat(DC[DC.length - 2])
        }
        return null
      },
      Yo = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), CC => [yo, CC && CC[1] || ""]],
        [new RegExp(Qo, "i"), [Qo, ""]],
        [new RegExp(ro, "i"), [ro, ""]],
        [mo, [ao, ""]],
        [new RegExp(Ro, "i"), (CC, DC) => {
          if (/Phone/.test(DC) || /WPDesktop/.test(DC)) return [Eo, ""];
          if (new RegExp(zl).test(DC) && !/IEMobile\b/.test(DC)) return ["Windows Mobile", ""];
          const lC = /Windows NT ([0-9.]+)/i.exec(DC);
          if (lC && lC[1]) {
            let CC = fo[lC[1]] || "";
            return /arm/i.test(DC) && (CC = "RT"), [Ro, CC]
          }
          return [Ro, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, CC => CC && CC[3] ? ["iOS", [CC[3], CC[4], CC[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, CC => {
          let DC = "";
          return CC && CC.length >= 3 && (DC = wl(CC[2]) ? CC[3] : CC[2]), ["watchOS", DC]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), CC => CC && CC[2] ? [Yl, [CC[2], CC[3], CC[4] || "0"].join(".")] : [Yl, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, CC => {
          const DC = ["Mac OS X", ""];
          return CC && CC[1] && (DC[1] = [CC[1], CC[2], CC[3] || "0"].join(".")), DC
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      No = function(CC) {
        for (let DC = 0; Yo.length > DC; DC++) {
          const [lC, oC] = Yo[DC], aC = lC.exec(CC), PC = aC && (El(oC) ? oC(aC, CC) : oC);
          if (PC) return PC
        }
        return ["", ""]
      },
      po = function(CC) {
        return Wo.test(CC) ? Qo : Ho.test(CC) ? ro : Vo.test(CC) ? yo : new RegExp(no, "i").test(CC) ? no : new RegExp("(Windows Phone|WPDesktop)", "i").test(CC) ? Eo : /iPad/.test(CC) ? Co : /iPod/.test(CC) ? "iPod Touch" : /iPhone/.test(CC) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(CC) ? Do : mo.test(CC) ? ao : /(kobo)\s(ereader|touch)/i.test(CC) ? "Kobo" : new RegExp(xo, "i").test(CC) ? xo : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(CC) || /(kf[a-z]+)( bui|\)).+silk\//i.test(CC) ? "Kindle Fire" : /(Android|ZTE)/i.test(CC) ? new RegExp(zl).test(CC) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(CC) || /pixel[\daxl ]{1,6}/i.test(CC) && !/pixel c/i.test(CC) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(CC) || /lmy47v/i.test(CC) && !/QTAQZ3/i.test(CC) ? Yl : pl : new RegExp("(pda|Mobile)", "i").test(CC) ? wo : new RegExp(Nl, "i").test(CC) && !new RegExp("Tablet pc", "i").test(CC) ? uo : ""
      },
      Ca = function(CC, DC) {
        var lC;
        const oC = po(CC);
        return oC === Co || oC === pl || "Kobo" === oC || "Kindle Fire" === oC || oC === uo ? Nl : oC === Qo || oC === yo || oC === ro || oC === no ? "Console" : oC === Do ? "Wearable" : oC ? zl : "Android" === (null == DC ? void 0 : DC.userAgentDataPlatform) && (null !== (lC = null == DC ? void 0 : DC.maxTouchPoints) && void 0 !== lC ? lC : 0) > 0 ? 600 > Math.min(null !== (aC = null == DC ? void 0 : DC.screenWidth) && void 0 !== aC ? aC : 0, null !== (PC = null == DC ? void 0 : DC.screenHeight) && void 0 !== PC ? PC : 0) / (null !== (AC = null == DC ? void 0 : DC.devicePixelRatio) && void 0 !== AC ? AC : 1) ? zl : Nl : "Desktop";
        var aC, PC, AC
      },
      Da = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      la = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", Da],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", Da],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", Da],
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
      oa = "[Truncated]",
      aa = "[Unserializable]";

    function Pa(CC) {
      let DC = "";
      for (let lC = 0; CC.length > lC; lC++) {
        const oC = CC.charCodeAt(lC);
        if (55296 > oC || oC > 56319) DC += 56320 > oC || oC > 57343 ? CC[lC] : "\ufffd";
        else {
          const oC = CC.charCodeAt(lC + 1);
          56320 > oC || oC > 57343 ? DC += "\ufffd" : (DC += CC[lC] + CC[lC + 1], lC++)
        }
      }
      return DC
    }

    function Aa(CC, DC) {
      if (!DC) return CC;
      let lC = [];
      try {
        lC = Object.keys(DC)
      } catch (CC) {
        lC = []
      }
      for (const oC of lC) {
        let lC;
        try {
          lC = DC[oC]
        } catch (CC) {
          lC = aa
        }
        Object.defineProperty(CC, oC, {
          value: lC,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return CC
    }
    Date, Date;
    const Ka = 3e5;
    var La = class {
      record(CC) {
        if ("too-large" === CC.kind) return;
        if ("retry-later" !== CC.kind) return void this.reset();
        if (!CC.retryAfterMs) return;
        const DC = this.isOpen(),
          lC = Date.now(),
          oC = Math.min(CC.retryAfterMs, Ka);
        if (!DC) return this._installedAt = lC, void(this._until = lC + oC);
        this._until = Math.max(this._until, Math.min(lC + oC, this._installedAt + Ka))
      }
      remainingMs() {
        const CC = Date.now();
        if (this._installedAt - 5e3 > CC) return this.reset(), 0;
        const DC = Math.min(Ka, Math.max(0, this._until - CC));
        return 0 === DC && this.reset(), DC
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
    const va = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function ba(CC, DC) {
      return "string" == typeof(lC = CC) && va.test(lC) ? CC : DC();
      var lC
    }

    function ca(CC, DC) {
      const lC = new Error(DC);
      try {
        Object.defineProperty(lC, "name", {
          value: CC,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (CC) {}
      return lC
    }

    function ha(CC) {
      return CC ? CC.split("#")[0] : CC
    }

    function ka(CC) {
      try {
        return CC()
      } catch (CC) {
        return
      }
    }

    function Qa(CC, DC) {
      const lC = setTimeout(CC, DC);
      return null != lC && lC.unref && (null == lC || lC.unref()), lC
    }

    function ra(CC, DC, lC) {
      return ya.apply(this, arguments)
    }

    function ya() {
      return (ya = Hl((function*(CC, DC, lC) {
        let oC;
        try {
          return yield Promise.race([CC, new Promise(((CC, aC) => {
            oC = Qa((() => {
              try {
                null == lC || lC(), CC()
              } catch (CC) {
                aC(CC)
              }
            }), DC)
          }))])
        } finally {
          clearTimeout(oC)
        }
      }))).apply(this, arguments)
    }

    function ia(CC) {
      return ia = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(CC) {
        return typeof CC
      } : function(CC) {
        return CC && "function" == typeof Symbol && CC.constructor === Symbol && CC !== Symbol.prototype ? "symbol" : typeof CC
      }, ia(CC)
    }

    function Xa(CC, DC, lC) {
      return (DC = function(CC) {
        var DC = function(CC) {
          if ("object" != ia(CC) || !CC) return CC;
          var DC = CC[Symbol.toPrimitive];
          if (void 0 !== DC) {
            var lC = DC.call(CC, "string");
            if ("object" != ia(lC)) return lC;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(CC)
        }(CC);
        return "symbol" == ia(DC) ? DC : DC + ""
      }(DC)) in CC ? Object.defineProperty(CC, DC, {
        value: lC,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : CC[DC] = lC, CC
    }

    function Ra(CC, DC) {
      var lC = Object.keys(CC);
      if (Object.getOwnPropertySymbols) {
        var oC = Object.getOwnPropertySymbols(CC);
        DC && (oC = oC.filter((function(DC) {
          return Object.getOwnPropertyDescriptor(CC, DC).enumerable
        }))), lC.push.apply(lC, oC)
      }
      return lC
    }

    function Ea(CC) {
      for (var DC = 1; arguments.length > DC; DC++) {
        var lC = null != arguments[DC] ? arguments[DC] : {};
        DC % 2 ? Ra(Object(lC), !0).forEach((function(DC) {
          Xa(CC, DC, lC[DC])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(CC, Object.getOwnPropertyDescriptors(lC)) : Ra(Object(lC)).forEach((function(DC) {
          Object.defineProperty(CC, DC, Object.getOwnPropertyDescriptor(lC, DC))
        }))
      }
      return CC
    }
    let xa, na, wa, ua;

    function ja(CC) {
      var DC;
      const lC = globalThis._posthogChunkIds,
        oC = globalThis._debugIds;
      if (!lC && !oC) return;
      const aC = lC ? Object.keys(lC) : [],
        PC = oC ? Object.keys(oC) : [];
      if (ua && Sa(lC, aC, na) && Sa(oC, PC, wa)) return ua;
      na = lC ? Ea({}, lC) : void 0, wa = oC ? Ea({}, oC) : void 0, ua = {}, null !== (DC = xa) && void 0 !== DC || (xa = {});
      const AC = (DC, lC) => {
        for (const aC of DC) {
          const DC = lC[aC];
          if (!DC) continue;
          const PC = null == xa ? void 0 : xa[aC];
          if (PC) {
            ua[PC] = DC;
            continue
          }
          const AC = CC(aC);
          for (let CC = AC.length - 1; CC >= 0; CC--) {
            var oC;
            const lC = null === (oC = AC[CC]) || void 0 === oC ? void 0 : oC.filename;
            if (lC) {
              ua[lC] = DC, xa[aC] = lC;
              break
            }
          }
        }
      };
      return oC && AC(PC, oC), lC && AC(aC, lC), ua
    }

    function Sa(CC, DC, lC) {
      return CC && lC ? DC.length === Object.keys(lC).length && DC.every((DC => CC[DC] === lC[DC])) : CC === lC
    }
    var Ba = class {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = CC, this.stackParser = DC, this.modifiers = lC
      }
      buildFromUnknown(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const lC = DC && DC.mechanism || {
            handled: !0,
            type: "generic"
          },
          oC = this.buildCoercingContext(lC, DC, 0).apply(CC),
          aC = this.buildParsingContext(DC),
          PC = this.parseStacktrace(oC, aC);
        return {
          $exception_list: this.convertToExceptionList(PC, lC),
          $exception_level: "error"
        }
      }
      modifyFrames(CC) {
        var DC = this;
        return Hl((function*() {
          for (const lC of CC) lC.stacktrace && lC.stacktrace.frames && Rl(lC.stacktrace.frames) && (lC.stacktrace.frames = yield DC.applyModifiers(lC.stacktrace.frames));
          return CC
        }))()
      }
      coerceFallback(CC) {
        var DC;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (DC = CC.syntheticException) || void 0 === DC ? void 0 : DC.stack,
          synthetic: !0
        }
      }
      parseStacktrace(CC, DC) {
        var lC;
        let oC, aC;
        if (null != CC.cause && (oC = this.parseStacktrace(CC.cause, DC)), "" != CC.stack && null != CC.stack) try {
          aC = this.applyChunkIds(this.stackParser(CC.stack, CC.synthetic ? DC.skipFirstLines : 0), DC.chunkIdMap)
        } catch (CC) {}
        return Ea(Ea({}, CC), {}, {
          cause: oC,
          stack: aC,
          errors: null === (lC = CC.errors) || void 0 === lC ? void 0 : lC.map((CC => this.parseStacktrace(CC, DC)))
        })
      }
      applyChunkIds(CC, DC) {
        return CC.map((CC => (CC.filename && DC && (CC.chunk_id = DC[CC.filename]), CC)))
      }
      applyCoercers(CC, DC) {
        for (const lC of this.coercers)
          if (lC.match(CC)) return lC.coerce(CC, DC);
        return this.coerceFallback(DC)
      }
      applyModifiers(CC) {
        var DC = this;
        return Hl((function*() {
          let lC = CC;
          for (const CC of DC.modifiers) lC = yield CC(lC);
          return lC
        }))()
      }
      convertToExceptionList(CC, DC) {
        const lC = [],
          oC = (CC, aC, PC) => {
            var AC;
            const KC = lC.length,
              LC = void 0 === aC ? Ea(Ea({
                type: "string" == typeof DC.type && DC.type.length > 0 ? DC.type : "generic"
              }, "boolean" == typeof DC.handled ? {
                handled: DC.handled
              } : void 0 === DC.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof DC.synthetic ? DC.synthetic : CC.synthetic,
                exception_id: KC
              }) : {
                type: "chained",
                source: PC,
                synthetic: CC.synthetic,
                exception_id: KC,
                parent_id: aC
              },
              vC = {
                type: CC.type,
                value: CC.value,
                mechanism: LC
              };
            CC.stack && (vC.stacktrace = {
              type: "raw",
              frames: CC.stack
            }), lC.push(vC), CC.cause && oC(CC.cause, KC, "cause");
            for (const DC of null !== (AC = CC.errors) && void 0 !== AC ? AC : []) oC(DC, KC, "member")
          };
        return oC(CC), lC
      }
      buildParsingContext(CC) {
        var DC;
        return {
          chunkIdMap: ja(this.stackParser),
          skipFirstLines: null !== (DC = CC.skipFirstLines) && void 0 !== DC ? DC : 1
        }
      }
      getAggregateErrors(CC) {
        try {
          if (el(CC)) {
            let lC = Object.getPrototypeOf(CC);
            for (let oC = 0; lC && 100 > oC; oC++) {
              var DC;
              const oC = null === (DC = Object.getOwnPropertyDescriptor(lC, "constructor")) || void 0 === DC ? void 0 : DC.value;
              if ("function" == typeof oC && "AggregateError" === oC.name) {
                const DC = CC.errors;
                return Rl(DC) ? DC : void 0
              }
              lC = Object.getPrototypeOf(lC)
            }
          }
        } catch (CC) {}
      }
      buildCoercingContext(CC, DC) {
        var lC = this;
        let oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          aC = 0,
          PC = 0,
          AC = !1;
        const KC = new Set,
          LC = [],
          vC = {},
          bC = function(CC, DC) {
            let oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const bC = cC(DC, oC),
              hC = bC.apply;
            if (bC.apply = DC => {
                LC.push(CC);
                try {
                  return hC(DC)
                } finally {
                  LC.pop()
                }
              }, oC > 4 || oC > 0 && -1 !== LC.indexOf(CC)) return lC.coerceFallback(bC);
            const kC = "object" == typeof CC && null !== CC || "function" == typeof CC;
            if (0 === oC && aC >= 50 || kC && KC.has(CC)) return;
            kC && KC.add(CC), 0 === oC && aC++;
            const QC = lC.getAggregateErrors(CC);
            let rC, yC;
            AC || (AC = !!QC);
            try {
              if (rC = lC.applyCoercers(CC, bC), !rC) throw vC
            } catch (CC) {
              if (CC === vC) return void(0 === oC && aC--);
              if (!AC) throw CC;
              rC = lC.coerceFallback(bC)
            }
            if (!QC || aC >= 50) return rC;
            try {
              yC = QC.length
            } catch (CC) {
              return rC
            }
            if (!Number.isInteger(yC) || 0 > yC || yC > 4294967295) return rC;
            const iC = [];
            for (let AC = 0; 50 > aC && 1e3 > PC && yC > AC; AC++) {
              let oC;
              PC++;
              try {
                oC = bC.next(QC[AC])
              } catch (CC) {
                aC++, oC = lC.coerceFallback(cC(DC + 1))
              }
              oC && iC.push(oC)
            }
            return Ea(Ea({}, rC), {}, {
              errors: iC
            })
          },
          cC = function(lC) {
            let oC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return Ea(Ea({}, DC), {}, {
              syntheticException: 0 == lC ? DC.syntheticException : void 0,
              mechanism: 0 == lC ? CC : {},
              apply(CC) {
                const DC = bC(CC, lC, oC + 1);
                if (!DC) throw vC;
                return DC
              },
              next: CC => bC(CC, lC + 1)
            })
          },
          hC = cC(oC);
        return Ea(Ea({}, hC), {}, {
          apply: CC => {
            var DC;
            return null !== (DC = bC(CC, oC)) && void 0 !== DC ? DC : this.coerceFallback(hC)
          }
        })
      }
    };
    const sa = /^([a-z][a-z0-9.+-]+):/i,
      Za = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function Ua(CC) {
      if (!CC || "<anonymous>" === CC) return !1;
      const DC = sa.exec(CC);
      return !DC || Za.includes(DC[1].toLowerCase())
    }

    function Ta(CC, DC, lC, oC, aC) {
      const PC = {
        platform: CC,
        filename: DC,
        function: "<anonymous>" === lC ? "?" : lC,
        in_app: Ua(DC)
      };
      return wl(oC) || (PC.lineno = oC), wl(aC) || (PC.colno = aC), PC
    }
    const da = (CC, DC) => {
        const lC = -1 !== CC.indexOf("safari-extension"),
          oC = -1 !== CC.indexOf("safari-web-extension");
        return lC || oC ? [-1 !== CC.indexOf("@") ? CC.split("@")[0] : "?", lC ? `safari-extension:${DC}` : `safari-web-extension:${DC}`] : [CC, DC]
      },
      Ma = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      Ia = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      ea = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      qa = (CC, DC) => {
        const lC = Ma.exec(CC);
        if (lC) {
          const [, CC, oC, aC] = lC;
          return Ta(DC, CC, "?", +oC, +aC)
        }
        const oC = Ia.exec(CC);
        if (oC) {
          if (oC[2] && 0 === oC[2].indexOf("eval")) {
            const CC = ea.exec(oC[2]);
            CC && (oC[2] = CC[1], oC[3] = CC[2], oC[4] = CC[3])
          }
          const [CC, lC] = da(oC[1] || "?", oC[2]);
          return Ta(DC, lC, CC, oC[3] ? +oC[3] : void 0, oC[4] ? +oC[4] : void 0)
        }
      },
      ta = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      Fa = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      Ja = (CC, DC) => {
        const lC = ta.exec(CC);
        if (lC) {
          if (lC[3] && lC[3].indexOf(" > eval") > -1) {
            const CC = Fa.exec(lC[3]);
            CC && (lC[1] = lC[1] || "eval", lC[3] = CC[1], lC[4] = CC[2], lC[5] = "")
          }
          let CC = lC[3],
            oC = lC[1] || "?";
          return [oC, CC] = da(oC, CC), Ta(DC, CC, oC, lC[4] ? +lC[4] : void 0, lC[5] ? +lC[5] : void 0)
        }
      },
      Oa = /\(error: (.*)\)/;

    function Va(CC, DC) {
      return CC.filename === DC.filename && CC.function === DC.function && CC.module === DC.module && CC.lineno === DC.lineno && CC.colno === DC.colno
    }

    function Ha(CC) {
      for (let DC = 1; 10 >= DC; DC++) {
        const lC = CC.length - 2 * DC;
        if (0 > lC) break;
        let oC = !0;
        for (let aC = 0; DC > aC; aC++)
          if (!Va(CC[lC + aC], CC[lC + DC + aC])) {
            oC = !1;
            break
          } if (oC) {
          for (let oC = 0; DC > oC; oC++) CC[lC + oC] = CC[lC + DC + oC];
          return CC.length = lC + DC, {
            start: lC,
            length: DC
          }
        }
      }
    }

    function Wa(CC, DC) {
      const lC = DC.start + DC.length,
        oC = fa(CC, DC);
      oC && CC.splice(lC + oC === CC.length ? lC : DC.start, oC)
    }

    function ma(CC, DC) {
      let lC = DC.start;
      for (; lC > 0 && Va(CC[lC - 1], CC[lC - 1 + DC.length]);) lC--;
      return DC.start - lC
    }

    function fa(CC, DC) {
      const lC = DC.start + DC.length;
      let oC = lC;
      for (; CC.length > oC && Va(CC[oC], CC[oC - DC.length]);) oC++;
      return oC - lC
    }

    function Ga(CC, DC) {
      const lC = DC[0];
      let oC = CC.length - (lC ? ma(CC, lC) : 0);
      for (const aC of DC) oC -= fa(CC, aC);
      return oC
    }

    function ga(CC, DC, lC) {
      for (let oC = 0; CC.length > oC; oC++) {
        const aC = CC[(DC + oC) % CC.length],
          PC = CC[(lC + oC) % CC.length];
        if (aC !== PC) return PC > aC
      }
      return !1
    }
    var za = class {
        match(CC) {
          return this.isDOMException(CC) || this.isDOMError(CC)
        }
        coerce(CC, DC) {
          const lC = ul(CC.stack);
          return {
            type: this.getType(CC),
            value: this.getValue(CC),
            stack: lC ? CC.stack : void 0,
            cause: CC.cause ? DC.next(CC.cause) : void 0,
            synthetic: !1
          }
        }
        getType(CC) {
          return this.isDOMError(CC) ? "DOMError" : "DOMException"
        }
        getValue(CC) {
          const DC = CC.name || (this.isDOMError(CC) ? "DOMError" : "DOMException");
          return CC.message ? `${DC}: ${CC.message}` : DC
        }
        isDOMException(CC) {
          return Il(CC, "DOMException")
        }
        isDOMError(CC) {
          return Il(CC, "DOMError")
        }
      },
      Ya = class {
        match(CC) {
          return el(CC)
        }
        coerce(CC, DC) {
          var lC;
          const oC = this.getStack(CC),
            aC = void 0 === oC ? null === (lC = DC.syntheticException) || void 0 === lC ? void 0 : lC.stack : void 0,
            PC = !!aC;
          return {
            type: this.getType(CC),
            value: this.getMessage(CC, DC),
            stack: null != oC ? oC : aC,
            cause: CC.cause ? DC.next(CC.cause) : void 0,
            synthetic: PC
          }
        }
        getType(CC) {
          return CC.name || CC.constructor.name
        }
        getMessage(CC, DC) {
          const lC = CC.message;
          return String(lC.error && "string" == typeof lC.error.message ? lC.error.message : lC)
        }
        getStack(CC) {
          try {
            const DC = CC.stacktrace;
            if ("string" == typeof DC && DC.length > 0) return DC;
            const lC = CC.stack;
            return "string" == typeof lC && lC.length > 0 ? lC : void 0
          } catch (CC) {
            return
          }
        }
      },
      Na = class {
        match(CC) {
          return !!Il(CC, "ErrorEvent") && (null != CC.error || this._hasUsableMessage(CC))
        }
        coerce(CC, DC) {
          var lC;
          if (null != CC.error) return DC.apply(CC.error);
          const oC = DC.apply(CC.message);
          return Ea(Ea({}, oC), {}, {
            stack: null !== (lC = this._buildLocationStack(CC)) && void 0 !== lC ? lC : oC.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(CC) {
          return ul(CC.message) && CC.message.length > 0
        }
        _buildLocationStack(CC) {
          var DC, lC;
          const oC = CC,
            aC = null !== (DC = oC.lineno) && void 0 !== DC ? DC : 0,
            PC = null !== (lC = oC.colno) && void 0 !== lC ? lC : 0;
          if (ul(oC.filename) && 0 !== oC.filename.length && 0 !== aC) return `Error\n    at ${oC.filename}:${aC}:${PC}`
        }
      };
    const pa = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var CP = class {
      match(CC) {
        return "string" == typeof CC
      }
      coerce(CC, DC) {
        var lC;
        const [oC, aC] = this.getInfos(CC);
        return {
          type: null != oC ? oC : "Error",
          value: null != aC ? aC : CC,
          stack: null === (lC = DC.syntheticException) || void 0 === lC ? void 0 : lC.stack,
          synthetic: !0
        }
      }
      getInfos(CC) {
        let DC = "Error",
          lC = CC;
        const oC = CC.match(pa);
        return oC && (DC = oC[1], lC = oC[2]), [DC, lC]
      }
    };
    const DP = ["fatal", "error", "warning", "log", "info", "debug"];

    function lP(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const lC = Object.keys(CC);
      if (lC.sort(), !lC.length) return "[object has no keys]";
      for (let oC = lC.length; oC > 0; oC--) {
        const CC = lC.slice(0, oC).join(", ");
        if (DC >= CC.length) return oC === lC.length ? CC : CC.length > DC ? `${CC.slice(0,DC)}...` : CC
      }
      return ""
    }
    var oP = class {
        match(CC) {
          return "object" == typeof CC && null !== CC
        }
        coerce(CC, DC) {
          var lC, oC;
          const aC = this.getErrorPropertyFromObject(CC);
          return aC ? DC.apply(aC) : {
            type: this.getType(CC),
            value: this.getValue(CC),
            stack: null !== (lC = this.getStack(CC)) && void 0 !== lC ? lC : null === (oC = DC.syntheticException) || void 0 === oC ? void 0 : oC.stack,
            level: this.isSeverityLevel(CC.level) ? CC.level : "error",
            synthetic: !0
          }
        }
        getType(CC) {
          if (ql(CC)) return CC.constructor.name;
          const DC = "name" in CC ? CC.name : void 0;
          return ul(DC) && !jl(DC) ? DC : "Error"
        }
        getValue(CC) {
          if ("name" in CC && "string" == typeof CC.name) {
            let DC = `'${CC.name}' captured as exception`;
            return "message" in CC && "string" == typeof CC.message && (DC += ` with message: '${CC.message}'`), DC
          }
          if ("message" in CC && "string" == typeof CC.message) return CC.message;
          const DC = this.getObjectClassName(CC);
          return `${DC&&"Object"!==DC?`'${DC}'`:"Object"} captured as exception with keys: ${lP(CC)}`
        }
        isSeverityLevel(CC) {
          return ul(CC) && !jl(CC) && DP.indexOf(CC) >= 0
        }
        getStack(CC) {
          try {
            return ul(CC.stacktrace) && CC.stacktrace.length > 0 ? CC.stacktrace : ul(CC.stack) && CC.stack.length > 0 ? CC.stack : void 0
          } catch (CC) {
            return
          }
        }
        getErrorPropertyFromObject(CC) {
          for (const DC in CC)
            if ({}.hasOwnProperty.call(CC, DC)) {
              const lC = CC[DC];
              if (el(lC)) return lC
            }
        }
        getObjectClassName(CC) {
          try {
            const DC = Object.getPrototypeOf(CC);
            return DC ? DC.constructor.name : void 0
          } catch (CC) {
            return
          }
        }
      },
      aP = class {
        match(CC) {
          return ql(CC)
        }
        coerce(CC, DC) {
          var lC;
          const oC = CC.constructor.name;
          return {
            type: oC,
            value: `${oC} captured as exception with keys: ${lP(CC)}`,
            stack: null === (lC = DC.syntheticException) || void 0 === lC ? void 0 : lC.stack,
            synthetic: !0
          }
        }
      },
      PP = class {
        match(CC) {
          return Ml(CC)
        }
        coerce(CC, DC) {
          var lC;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(CC)}`,
            stack: null === (lC = DC.syntheticException) || void 0 === lC ? void 0 : lC.stack,
            synthetic: !0
          }
        }
      },
      AP = class {
        match(CC) {
          return Il(CC, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(CC)
        }
        isCustomEventWrappingRejection(CC) {
          if (!ql(CC)) return !1;
          try {
            const DC = CC.detail;
            return null != DC && "object" == typeof DC && "reason" in DC
          } catch (CC) {
            return !1
          }
        }
        coerce(CC, DC) {
          var lC;
          const oC = this.getUnhandledRejectionReason(CC);
          return Ml(oC) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(oC)}`,
            stack: null === (lC = DC.syntheticException) || void 0 === lC ? void 0 : lC.stack,
            synthetic: !0
          } : DC.apply(oC)
        }
        getUnhandledRejectionReason(CC) {
          try {
            if ("reason" in CC) return CC.reason;
            if ("detail" in CC && null != CC.detail && "object" == typeof CC.detail && "reason" in CC.detail) return CC.detail.reason
          } catch (CC) {}
          return CC
        }
      };
    const KP = "$message",
      LP = "$timestamp",
      vP = new Set([KP, LP]),
      bP = {
        enabled: !0,
        max_bytes: 32768
      };

    function cP(CC) {
      var DC;
      return CC ? {
        enabled: null !== (DC = CC.enabled) && void 0 !== DC ? DC : bP.enabled,
        max_bytes: kP(CC.max_bytes, bP.max_bytes)
      } : Ea({}, bP)
    }
    var hP = class {
      constructor(CC) {
        this._entries = [], this._totalBytes = 0, this._config = cP(CC)
      }
      setConfig(CC) {
        this._config = cP(CC), this._trimToMaxBytes()
      }
      add(CC) {
        const DC = function(CC) {
          let DC;
          try {
            DC = rl(CC)
          } catch (CC) {
            return
          }
          try {
            const CC = JSON.parse(DC);
            if (!xl(CC)) return;
            const lC = CC,
              oC = lC[KP],
              aC = lC[LP];
            if (!ul(oC) || 0 === oC.trim().length) return;
            if (!ul(aC) && !sl(aC)) return;
            return {
              step: lC,
              json: DC
            }
          } catch (CC) {
            return
          }
        }(CC);
        if (!DC) return;
        const lC = function(CC) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(CC).length;
          const DC = encodeURIComponent(CC);
          let lC = 0;
          for (let oC = 0; DC.length > oC; oC++) "%" === DC[oC] ? (lC += 1, oC += 2) : lC += 1;
          return lC
        }(DC.json);
        lC > this._config.max_bytes || (this._entries.push({
          step: DC.step,
          bytes: lC
        }), this._totalBytes += lC, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((CC => CC.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const CC = this._entries.shift();
          CC && (this._totalBytes -= CC.bytes)
        }
      }
    };

    function kP(CC, DC) {
      if (!sl(CC) || 1 / 0 === CC || -1 / 0 === CC) return DC;
      const lC = Math.floor(CC);
      return 0 > lC ? DC : lC
    }
    const QP = CC => {
      if ("string" != typeof CC) return CC;
      try {
        return JSON.parse(CC)
      } catch (aC) {
        return CC
      }
    };

    function rP(CC) {
      return "string" == typeof CC || CC
    }

    function yP(CC) {
      return "string" == typeof CC ? CC : void 0
    }
    const iP = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      XP = "NativeGzipValidationError",
      RP = CC => CC.length >= 2 && 31 === CC[0] && 139 === CC[1],
      EP = (CC, DC) => CC === vl.GZipJS || DC === vl.GZipJS || "gzip" === DC,
      xP = CC => !(!CC || "object" != typeof CC) && "NotReadableError" === ("name" in CC ? String(CC.name) : "");
    let nP;
    const wP = CC => {
        throw ca(XP, `Native gzip produced invalid output: ${CC}`)
      },
      uP = (jP = Hl((function*(CC, DC) {
        18 > CC.size && wP("too-short");
        const lC = new Uint8Array(yield CC.slice(0, 10).arrayBuffer());
        RP(lC) && 8 === lC[2] || wP("invalid-header");
        const oC = new DataView(yield CC.slice(CC.size - 8).arrayBuffer());
        oC.getUint32(0, !0) !== (CC => {
          const DC = (() => {
            if (nP) return nP;
            nP = [];
            for (let CC = 0; 256 > CC; CC++) {
              let DC = CC;
              for (let CC = 0; 8 > CC; CC++) DC = 1 & DC ? 3988292384 ^ DC >>> 1 : DC >>> 1;
              nP[CC] = DC >>> 0
            }
            return nP
          })();
          let lC = 4294967295;
          for (let oC = 0; CC.length > oC; oC++) lC = DC[255 & (lC ^ CC[oC])] ^ lC >>> 8;
          return (4294967295 ^ lC) >>> 0
        })(DC) && wP("invalid-crc");
        const aC = DC.length >>> 0;
        oC.getUint32(4, !0) !== aC && wP("invalid-size")
      })), function(CC, DC) {
        return jP.apply(this, arguments)
      });
    var jP;

    function SP() {
      return SP = Hl((function*(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          lC = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const DC = (new TextEncoder).encode(CC),
            lC = new globalThis.CompressionStream("gzip"),
            aC = lC.writable.getWriter(),
            PC = aC.write(DC).then((() => aC.close())).catch((oC = Hl((function*(CC) {
              try {
                yield aC.abort(CC)
              } catch (CC) {}
              throw CC
            })), function(CC) {
              return oC.apply(this, arguments)
            })),
            AC = new Response(lC.readable).blob(),
            [KC] = yield Promise.all([AC, PC]);
          return yield uP(KC, DC), KC
        } catch (CC) {
          if (null == lC ? void 0 : lC.rethrow) throw CC;
          return DC && console.error("Failed to gzip compress data", CC), null
        }
        var oC
      })), SP.apply(this, arguments)
    }

    function BP(CC, DC) {
      if (null == CC) return {};
      var lC, oC, aC = function(CC, DC) {
        if (null == CC) return {};
        var lC = {};
        for (var oC in CC)
          if ({}.hasOwnProperty.call(CC, oC)) {
            if (DC.includes(oC)) continue;
            lC[oC] = CC[oC]
          } return lC
      }(CC, DC);
      if (Object.getOwnPropertySymbols) {
        var PC = Object.getOwnPropertySymbols(CC);
        for (oC = 0; PC.length > oC; oC++) DC.includes(lC = PC[oC]) || {}.propertyIsEnumerable.call(CC, lC) && (aC[lC] = CC[lC])
      }
      return aC
    }
    const sP = "[redacted]",
      ZP = /^[A-Za-z0-9+/\n\r]+=*$/,
      UP = /^[A-Za-z0-9_-]+={0,2}$/,
      TP = /[-_]/,
      dP = /^data:[^,\s]*;base64,/i,
      MP = /^[A-Za-z0-9+/_-]+={0,2}$/,
      IP = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      eP = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      qP = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      tP = /[\s<>"]/,
      FP = new RegExp(qP.source, "i"),
      JP = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      OP = new RegExp(`^${JP.source}`, "i"),
      VP = new RegExp(JP.source, "gi"),
      HP = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      WP = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      mP = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      fP = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      GP = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      gP = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      zP = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      YP = /\b\d(?:[ ./-]?\d){12,}\b/g,
      NP = /\d+/g,
      pP = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      CA = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function DA(CC) {
      return function(CC) {
        return eP.test(CC)
      }(CC) || HP.test(CC) || WP.test(CC)
    }

    function lA(CC) {
      return CC.split("&", 129).length > 128
    }

    function oA(CC, DC, lC) {
      return DA(CC) || DC.includes(";") && function(CC) {
        return CC.split(";").some((CC => DA(CC.split("=", 1)[0])))
      }(DC) ? sP : FP.test(DC) ? lC ? vA(DC, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : sP : DC
    }

    function aA(CC, DC) {
      const lC = new URLSearchParams;
      let oC = !1,
        aC = !1;
      for (const [PC, AC] of new URLSearchParams(CC)) {
        const CC = bA(PC),
          KC = bA(AC);
        oC || (oC = CC !== PC || KC !== AC);
        const LC = oA(CC, KC, DC);
        oC || (oC = LC !== KC), aC = DA(CC) || LC !== KC, lC.append(CC, LC)
      }
      return {
        changed: oC,
        lastFieldSensitive: aC,
        serialized: lC.toString()
      }
    }

    function PA(CC, DC) {
      if (!CC.includes("=")) return {
        value: AA(CC, DC),
        lastFieldSensitive: !1
      };
      const lC = aA(CC, DC);
      return {
        value: lC.changed ? lC.serialized : CC,
        lastFieldSensitive: lC.lastFieldSensitive
      }
    }

    function AA(CC, DC) {
      return DC ? vA(CC, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : FP.test(CC) ? sP : CC
    }

    function KA(CC, DC, lC) {
      return "#" === CC ? !DC.fragment && (DC.fragment = !0) : "?" === CC && (DC.fragment ? "=" !== lC && !DC.fragmentQuery && (DC.fragmentQuery = !0) : !DC.query && (DC.query = !0))
    }

    function LA(CC, DC) {
      var lC;
      if (CC.length > 8192 && OP.test(CC)) return sP;
      const {
        address: oC,
        suffix: aC
      } = DC.stripPunctuation ? function(CC) {
        let DC = CC.length;
        for (; DC > 0 && ".,;:!?)]}'".includes(CC[DC - 1]);) DC--;
        return {
          address: CC.slice(0, DC),
          suffix: CC.slice(DC)
        }
      }(CC) : {
        address: CC,
        suffix: ""
      };
      let PC;
      try {
        PC = new URL(oC)
      } catch (CC) {
        return sP + aC
      }
      const AC = PC.search.slice(1),
        KC = "" !== PC.hash,
        LC = function(CC) {
          const DC = CC.slice(1),
            lC = DC.indexOf("?");
          return 0 > lC ? {
            head: DC,
            tail: null
          } : {
            head: DC.slice(0, lC),
            tail: DC.slice(lC + 1)
          }
        }(PC.hash);
      if (lA(AC) || lA(LC.head) || lA(null !== (lC = LC.tail) && void 0 !== lC ? lC : "")) return sP + aC;
      let vC = !1;
      (PC.username || PC.password) && (PC.username = sP, PC.password = "", vC = !0);
      const bC = aA(AC, DC.allowNestedUrls);
      bC.changed && (PC.search = bC.serialized, vC = !0);
      const cC = PA(LC.head, DC.allowNestedUrls),
        hC = null === LC.tail ? null : (kC = LC.tail, cC.lastFieldSensitive ? {
          value: "" === kC ? "" : sP,
          lastFieldSensitive: !0
        } : PA(kC, DC.allowNestedUrls));
      var kC;
      const QC = null === hC ? cC.value : `${cC.value}?${hC.value}`;
      QC !== PC.hash.slice(1) && (PC.hash = QC, vC = !0);
      const rC = KC ? null != hC ? hC : cC : bC;
      return (vC ? bA(PC.toString()) : oC) + (rC.lastFieldSensitive ? "" : aC)
    }

    function vA(CC, DC) {
      return CC.replace(qP, (lC => function(CC, DC) {
        const lC = function(CC) {
          if (!CC.includes("://")) return [];
          const DC = [...CC.matchAll(VP)].map((CC => CC.index)),
            lC = [],
            oC = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let aC = 0,
            PC = !1,
            AC = "";
          for (let KC = 0; CC.length > KC && DC.length > aC; KC++) {
            DC[aC] === KC && (KC > 0 && "=" !== AC && lC.push(KC), aC++);
            const LC = CC[KC];
            KA(LC, oC, AC) ? (AC = LC, PC = !0) : PC && "=&".includes(LC) && (AC = LC)
          }
          return lC
        }(CC);
        if (0 === lC.length) return LA(CC, DC);
        let oC = "",
          aC = 0;
        for (const PC of lC) oC += LA(CC.slice(aC, PC), Ea(Ea({}, DC), {}, {
          stripPunctuation: !1
        })), aC = PC;
        return oC + LA(CC.slice(aC), DC)
      }(lC, Ea(Ea({}, DC), {}, {
        stripPunctuation: DC.stripPunctuation && lC.length !== CC.length
      }))))
    }

    function bA(CC) {
      return CC.replace(IP, sP)
    }

    function cA(CC) {
      let DC = 0,
        lC = !1;
      for (let oC = CC.length - 1; oC >= 0; oC--) {
        let aC = CC.charCodeAt(oC) - 48;
        if (0 > aC || aC > 9) return !1;
        lC && (aC *= 2, aC > 9 && (aC -= 9)), DC += aC, lC = !lC
      }
      return DC % 10 == 0
    }

    function hA(CC) {
      const DC = [];
      for (let PC = NP.exec(CC); null !== PC; PC = NP.exec(CC)) DC.push({
        digits: PC[0],
        start: PC.index,
        end: PC.index + PC[0].length
      });
      let lC = "",
        oC = 0,
        aC = 0;
      for (; DC.length > aC;) {
        let PC = "",
          AC = -1;
        for (let CC = aC; DC.length > CC && (PC += DC[CC].digits, 19 >= PC.length); CC++) PC.length >= 13 && cA(PC) && (AC = CC);
        0 > AC ? aC++ : (lC += CC.slice(oC, DC[aC].start) + sP, oC = DC[AC].end, aC = AC + 1)
      }
      return lC + CC.slice(oC)
    }
    const kA = {}.propertyIsEnumerable;

    function QA(CC, DC) {
      try {
        return iA(CC, DC, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (CC) {
        return []
      }
    }

    function rA(CC, DC, lC, oC) {
      if (0 >= lC.remainingNodes) return {
        stringValue: oa
      };
      if (lC.remainingNodes--, Ul(CC)) return {
        boolValue: CC
      };
      if ("bigint" == typeof CC) return function(CC, DC) {
        const lC = CC.toString(),
          oC = BigInt("9223372036854775808");
        return CC >= oC || -oC > CC ? (null == DC || DC.debug(`Attribute ${lC} is outside the int64 range; encoding it as a string`), {
          stringValue: lC
        }) : {
          intValue: lC
        }
      }(CC, DC);
      if ("number" == typeof CC) {
        if (!Number.isFinite(CC)) return {
          stringValue: String(CC)
        };
        if (Number.isInteger(CC)) {
          if (Number.isSafeInteger(CC)) return {
            intValue: String(CC)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(CC)
          };
          const lC = BigInt(CC).toString();
          return CC >= 0x8000000000000000 || -0x8000000000000000 > CC ? (null == DC || DC.debug(`Attribute ${lC} is outside the int64 range; encoding it as a string`), {
            stringValue: lC
          }) : {
            intValue: lC
          }
        }
        return {
          doubleValue: CC
        }
      }
      if ("string" == typeof CC) return {
        stringValue: Pa(CC)
      };
      if ("function" == typeof CC) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof CC) return {
        stringValue: String(CC)
      };
      if ("object" == typeof CC && null !== CC) {
        if (lC.ancestors.has(CC)) return {
          stringValue: "[Circular]"
        };
        if (oC >= 20) return {
          stringValue: oa
        };
        if (CC instanceof Date) {
          const DC = CC.getTime(),
            lC = Number.isFinite(DC) ? CC.toISOString() : String(CC);
          return {
            stringValue: "string" == typeof lC ? Pa(lC) : String(lC)
          }
        }
        lC.ancestors.add(CC);
        try {
          try {
            const aC = CC.toJSON;
            if ("function" == typeof aC) return rA(aC.call(CC), DC, lC, oC + 1)
          } catch (CC) {}
          return Rl(CC) ? {
            arrayValue: {
              values: yA(CC, DC, lC, oC + 1)
            }
          } : {
            kvlistValue: {
              values: iA(CC, DC, lC, oC + 1)
            }
          }
        } finally {
          lC.ancestors.delete(CC)
        }
      }
      return {
        stringValue: Pa(String(CC))
      }
    }

    function yA(CC, DC, lC, oC) {
      const aC = [],
        PC = Math.min(CC.length, 1e3);
      let AC = 0;
      for (; PC > AC && lC.remainingNodes > 0; AC++) try {
        const PC = AC in CC ? CC[AC] : void 0;
        if (Bl(PC)) continue;
        aC.push(rA(PC, DC, lC, oC))
      } catch (CC) {
        aC.push({
          stringValue: aa
        })
      }
      return CC.length > AC && aC.push({
        stringValue: oa
      }), aC
    }

    function iA(CC, DC, lC, oC) {
      const aC = [];
      for (const PC in CC)
        if (kA.call(CC, PC)) {
          if (!PC) {
            null == DC || DC.debug("Dropping an attribute with an empty key");
            continue
          }
          if (aC.length >= 1e3 || 0 >= lC.remainingNodes) {
            null == DC || DC.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const AC = CC[PC];
            if (Sl(AC) || wl(AC)) continue;
            aC.push({
              key: Pa(PC),
              value: rA(AC, DC, lC, oC)
            })
          } catch (CC) {
            aC.push({
              key: Pa(PC),
              value: {
                stringValue: aa
              }
            })
          }
        } return aC
    }

    function XA(CC, DC, lC) {
      return Ea(Ea(Ea(Ea({}, Aa({}, CC.resourceAttributes)), {}, {
        "service.name": CC.serviceName || "unknown_service"
      }, CC.environment && {
        "deployment.environment": CC.environment
      }), CC.serviceVersion && {
        "service.version": CC.serviceVersion
      }), {}, {
        "telemetry.sdk.name": DC,
        "telemetry.sdk.version": lC
      })
    }
    const RA = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function EA(CC, DC) {
      const lC = Aa({}, CC),
        oC = {};
      for (const aC of RA)({}).hasOwnProperty.call(lC, aC) && (oC[aC] = lC[aC], delete lC[aC]);
      return [...QA(lC, DC), ...QA(oC, DC)]
    }
    const xA = {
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
      nA = {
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
      wA = nA.info;

    function uA(CC) {
      try {
        return Pa(String(CC))
      } catch (CC) {
        return aa
      }
    }

    function jA(CC, DC, lC, oC) {
      const aC = CC.level || "info",
        {
          text: PC,
          number: AC
        } = nA[aC] || wA,
        KC = function() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(CC) + "000000"
        }(sl(oC) ? oC : void 0),
        LC = {};
      DC.distinctId && (LC.posthogDistinctId = DC.distinctId), DC.sessionId && (LC.sessionId = DC.sessionId), DC.windowId && (LC["window.id"] = DC.windowId), Bl(DC.sessionStartTimestamp) || (LC.sessionStartTimestamp = String(DC.sessionStartTimestamp)), Bl(DC.lastActivityTimestamp) || (LC.lastActivityTimestamp = String(DC.lastActivityTimestamp)), DC.currentUrl && (LC["url.full"] = DC.currentUrl), DC.screenName && (LC["screen.name"] = DC.screenName), DC.appState && (LC["app.state"] = DC.appState), DC.activeFeatureFlags && DC.activeFeatureFlags.length > 0 && (LC.feature_flags = DC.activeFeatureFlags);
      const vC = Ea({}, LC),
        bC = CC.attributes;
      if (bC) {
        let CC = [];
        try {
          CC = Object.keys(bC)
        } catch (DC) {
          CC = []
        }
        for (const lC of CC) {
          let CC;
          try {
            CC = bC[lC]
          } catch (DC) {
            CC = aa
          }
          Object.defineProperty(vC, lC, {
            value: CC,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const cC = {
        timeUnixNano: KC,
        observedTimeUnixNano: KC,
        severityNumber: AC,
        severityText: PC,
        body: {
          stringValue: uA(CC.body)
        },
        attributes: QA(vC, lC)
      };
      return CC.trace_id && (cC.traceId = CC.trace_id), CC.span_id && (cC.spanId = CC.span_id), wl(CC.trace_flags) || (cC.flags = CC.trace_flags), cC
    }

    function SA(CC, DC, lC) {
      return XA(CC, DC, lC)
    }

    function BA(CC, DC, lC, oC) {
      return {
        resourceLogs: [{
          resource: {
            attributes: EA(DC)
          },
          scopeLogs: [{
            scope: {
              name: lC,
              version: oC
            },
            logRecords: CC
          }]
        }]
      }
    }
    var sA = class {
      constructor(CC) {
        this._onFire = CC, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(CC) {
        this.clear(), this._firesAt = Date.now() + CC, this._timer = Qa((() => {
          this._timer = void 0, this._onFire()
        }), CC)
      }
      armNoEarlierThan(CC) {
        this._timer && Date.now() + CC <= this._firesAt || this.arm(CC)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function ZA() {
      return .75 + .5 * Math.random()
    }

    function UA(CC, DC, lC, oC) {
      const aC = Math.min(Math.max(0, DC - 1), 6),
        PC = CC * Math.pow(2, aC);
      return Math.round((void 0 === oC ? PC : Math.min(PC, Math.max(oC, CC))) * lC)
    }
    var TA = class {
      constructor(CC, DC, lC, oC, aC) {
        let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          AC = arguments.length > 6 ? arguments[6] : void 0;
        var KC;
        this._instance = CC, this._config = DC, this._logger = lC, this._getContext = oC, this._onReady = aC, this._waitForStoragePersist = PC, this._scopeName = AC, this._flushTimer = new sA((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new La, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = DC.maxBufferSize, this._maxQueueSize = Math.max(null !== (KC = DC.maxQueueSize) && void 0 !== KC ? KC : DC.maxBufferSize, DC.maxBufferSize), this._flushIntervalMs = DC.flushIntervalMs, this._maxBatchRecordsPerPost = DC.maxBatchRecordsPerPost, this._rateCapWindowMs = DC.rateCapWindowMs, this._maxLogsPerInterval = DC.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(Ll.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(CC, DC) {
        var lC;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == CC ? void 0 : CC.body)) return;
        const oC = this._runBeforeSend(CC);
        if (null === oC) return;
        if (!oC.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const aC = {
          record: jA(oC, null !== (lC = null == DC ? void 0 : DC.context) && void 0 !== lC ? lC : this._getContext(), this._logger, null == DC ? void 0 : DC.occurredAtMs)
        };
        this._onReady((() => this._enqueue(aC)))
      }
      _runBeforeSend(CC) {
        const DC = this._config.beforeSend;
        if (!DC) return CC;
        const lC = Rl(DC) ? DC : [DC];
        let oC = CC;
        for (const aC of lC) try {
          const CC = aC(oC);
          if (!CC) return this._logger.info("Log was rejected in beforeSend function"), null;
          oC = CC
        } catch (CC) {
          return this._logger.error("Error in beforeSend function for log:", CC), null
        }
        return oC
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const CC = Date.now(),
          DC = CC - this._intervalWindowStart;
        return this._rateCapWindowMs > DC && DC >= 0 || (this._intervalWindowStart = CC, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var CC = this;
        return Hl((function*() {
          if (!CC._instance.isDisabled) return CC._flushPromise || (CC._flushPromise = CC._flushInner().finally((() => {
            CC._flushPromise = null
          }))), CC._flushPromise
        }))()
      }
      _flushInner() {
        var CC = this;
        return Hl((function*() {
          var DC;
          CC._flushTimer.clear();
          let lC = null !== (DC = CC._instance.getPersistedProperty(Ll.LogsQueue)) && void 0 !== DC ? DC : [];
          if (0 === lC.length) return;
          const oC = lC.length;
          let aC = 0;
          for (; lC.length > 0 && oC > aC;) {
            var PC, AC;
            const DC = CC._queueGeneration;
            CC._evictedSinceAdvance = 0;
            const oC = Math.min(lC.length, CC._maxBatchRecordsPerPost),
              KC = lC.slice(0, oC),
              LC = BA(KC.map((CC => CC.record)), CC._buildResourceAttributes(), null !== (PC = CC._scopeName) && void 0 !== PC ? PC : CC._instance.getLibraryId(), CC._instance.getLibraryVersion()),
              vC = yield CC._instance._sendLogsBatch(LC);
            if (CC._queueGeneration !== DC) return;
            if ("too-large" === vC.kind && KC.length > 1) CC._maxBatchRecordsPerPost = Math.max(1, Math.floor(KC.length / 2)), CC._logger.warn(`Logs batch of size ${KC.length} was too large for the ingestion endpoint, reducing batch size to ${CC._maxBatchRecordsPerPost}`);
            else {
              if (CC._retryAfter.record(vC), CC._flushTimer.pending && CC._flushTimer.arm(Math.max(CC._flushIntervalMs, CC._retryAfter.remainingMs())), "retry-later" === vC.kind) throw vC.error;
              if ("too-large" === vC.kind ? CC._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === vC.kind && CC._config.maxBatchRecordsPerPost > CC._maxBatchRecordsPerPost && (CC._maxBatchRecordsPerPost = Math.min(CC._config.maxBatchRecordsPerPost, CC._maxBatchRecordsPerPost + 1)), yield CC._persistQueueAdvance(KC.length), lC = null !== (AC = CC._instance.getPersistedProperty(Ll.LogsQueue)) && void 0 !== AC ? AC : [], aC += KC.length, "fatal" === vC.kind) throw vC.error
            }
          }
        }))()
      }
      _persistQueueAdvance(CC) {
        var DC = this;
        return Hl((function*() {
          var lC;
          const oC = Math.max(0, CC - DC._evictedSinceAdvance),
            aC = null !== (lC = DC._instance.getPersistedProperty(Ll.LogsQueue)) && void 0 !== lC ? lC : [];
          DC._instance.setPersistedProperty(Ll.LogsQueue, aC.slice(oC)), yield DC._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return SA(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(CC) {
        var DC;
        if (this._instance.optedOut) return;
        const lC = null !== (DC = this._instance.getPersistedProperty(Ll.LogsQueue)) && void 0 !== DC ? DC : [];
        this._maxQueueSize > lC.length || (lC.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), lC.push(CC), this._instance.setPersistedProperty(Ll.LogsQueue, lC), this._maxBufferSize > lC.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(UA(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const CC = this._instance.getPersistedProperty(Ll.LogsQueue);
        return !!CC && CC.length > 0
      }
      shutdown(CC) {
        var DC = this;
        return Hl((function*() {
          DC._flushTimer.clear();
          const lC = DC.flush().catch((() => {}));
          void 0 !== CC ? yield ra(lC, CC): yield lC
        }))()
      }
      flushWithTimeout(CC) {
        var DC = this;
        return Hl((function*() {
          const lC = DC.flush();
          yield ra(lC, CC, (() => {
            lC.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (CC => {
          this._consecutiveFlushFailures++, this._flushJitter = ZA(), this._logger.error("PostHog logs flush failed:", CC)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const dA = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function MA(CC) {
      return String(CC) + "000000"
    }

    function IA(CC, DC, lC, oC) {
      let aC = "";
      return oC && (aC = Object.keys(oC).sort().map((CC => `${JSON.stringify(CC)}:${JSON.stringify(oC[CC])}`)).join(",")), `${CC}\0${DC}\0${null!=lC?lC:""}\0${aC}`
    }
    var eA = class {
      constructor(CC, DC, lC) {
        this._instance = CC, this._config = DC, this._logger = lC, this._series = new Map, this._flushTimer = new sA((() => this.flush().catch((CC => {
          this._logger.error("Metrics flush failed:", CC)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new La, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: CC,
          type: "count",
          value: DC,
          unit: null == lC ? void 0 : lC.unit,
          attributes: null == lC ? void 0 : lC.attributes
        })
      }
      gauge(CC, DC, lC) {
        this._capture({
          name: CC,
          type: "gauge",
          value: DC,
          unit: null == lC ? void 0 : lC.unit,
          attributes: null == lC ? void 0 : lC.attributes
        })
      }
      histogram(CC, DC, lC) {
        this._capture({
          name: CC,
          type: "histogram",
          value: DC,
          unit: null == lC ? void 0 : lC.unit,
          attributes: null == lC ? void 0 : lC.attributes
        })
      }
      flush() {
        var CC = this;
        const DC = this._flushPromise,
          lC = function() {
            var lC = Hl((function*() {
              DC && (yield DC.catch((() => {}))), yield CC._doFlush()
            }));
            return function() {
              return lC.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === lC && (this._flushPromise = null)
          }));
        return this._flushPromise = lC, lC
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const CC = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(CC)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(CC) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const DC = this._runBeforeSend(CC);
        if (null === DC) return;
        if (!DC.name || "string" != typeof DC.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof DC.value || !Number.isFinite(DC.value)) return void this._logger.warn(`Dropping metric '${DC.name}': value must be a finite number`);
        if ("count" === DC.type && 0 > DC.value) return void this._logger.warn(`Dropping count '${DC.name}': counters are monotonic, value must be >= 0`);
        let lC, oC;
        try {
          lC = DC.attributes ? Ea({}, DC.attributes) : void 0, oC = IA(DC.type, DC.name, DC.unit, lC)
        } catch (CC) {
          return void this._logger.warn(`Dropping metric '${DC.name}': attributes could not be serialized`, CC)
        }
        let aC = this._series.get(oC);
        if (!aC) {
          if (!this._admitNewSeries()) return;
          aC = {
            name: DC.name,
            type: DC.type,
            unit: DC.unit,
            attributes: lC,
            windowStartMs: Date.now()
          }, this._series.set(oC, aC)
        }
        const PC = this._typeByName.get(DC.name);
        void 0 === PC ? this._typeByName.set(DC.name, DC.type) : PC === DC.type || this._typeCollisionWarned.has(DC.name) || (this._typeCollisionWarned.add(DC.name), this._logger.warn(`Metric name '${DC.name}' is already used as a ${PC}; recording it as a ${DC.type} too will blend both series in charts. Use a distinct name.`)), this._fold(aC, DC.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(CC, DC) {
        switch (CC.type) {
          case "count":
            var lC;
            CC.total = (null !== (lC = CC.total) && void 0 !== lC ? lC : 0) + DC;
            break;
          case "gauge":
            CC.last = DC;
            break;
          case "histogram": {
            CC.hist || (CC.hist = {
              count: 0,
              sum: 0,
              min: DC,
              max: DC,
              bucketCounts: new Array(dA.length + 1).fill(0)
            });
            const lC = CC.hist;
            lC.count += 1, lC.sum += DC, lC.min = Math.min(lC.min, DC), lC.max = Math.max(lC.max, DC), lC.bucketCounts[function(CC, DC) {
              for (let lC = 0; DC.length > lC; lC++)
                if (DC[lC] >= CC) return lC;
              return DC.length
            }(DC, dA)] += 1;
            break
          }
        }
      }
      _runBeforeSend(CC) {
        const DC = this._config.beforeSend;
        if (!DC) return CC;
        const lC = Rl(DC) ? DC : [DC];
        let oC = CC;
        for (const aC of lC) try {
          const CC = aC(oC);
          if (!CC) return this._logger.info("Metric was rejected in beforeSend function"), null;
          oC = CC
        } catch (CC) {
          return this._logger.error("Error in beforeSend function for metric:", CC), null
        }
        return oC
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(UA(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var CC = this;
        return Hl((function*() {
          if (CC._flushTimer.clear(), 0 === CC._series.size) return;
          const DC = CC._series;
          CC._series = new Map, CC._seriesCapWarned = !1, CC._typeByName = new Map, CC._typeCollisionWarned = new Set;
          const lC = CC._generation,
            oC = yield CC._instance._sendMetricsBatch(CC._buildPayload(DC));
          if (lC === CC._generation) switch (CC._retryAfter.record(oC), "retry-later" === oC.kind ? (CC._consecutiveFlushFailures++, CC._flushJitter = ZA()) : (CC._consecutiveFlushFailures = 0, CC._flushJitter = 1), CC._flushTimer.pending && CC._flushTimer.arm(CC._nextFlushDelay()), oC.kind) {
            case "ok":
              return;
            case "retry-later":
              return CC._mergeWindowBack(DC), void CC._flushTimer.armNoEarlierThan(CC._nextFlushDelay());
            case "too-large":
              return void CC._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void CC._logger.error("Failed to send metrics batch:", oC.error)
          }
        }))()
      }
      _buildPayload(CC) {
        return DC = this._buildMetrics(CC), lC = function(CC, DC, lC) {
          return XA(CC, DC, lC)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), oC = this._instance.getLibraryId(), aC = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: EA(lC)
            },
            scopeMetrics: [{
              scope: {
                name: oC,
                version: aC
              },
              metrics: DC
            }]
          }]
        };
        var DC, lC, oC, aC
      }
      _buildMetrics(CC) {
        const DC = MA(Date.now()),
          lC = new Map;
        for (const AC of CC.values()) {
          var oC;
          const CC = IA(AC.type, AC.name, AC.unit, void 0);
          let KC = lC.get(CC);
          KC || (KC = Ea({
            name: AC.name
          }, AC.unit && {
            unit: AC.unit
          }), "count" === AC.type ? KC.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === AC.type ? KC.gauge = {
            dataPoints: []
          } : KC.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, lC.set(CC, KC));
          const LC = QA(null !== (oC = AC.attributes) && void 0 !== oC ? oC : {}, this._logger),
            vC = MA(AC.windowStartMs);
          if ("count" === AC.type) {
            var aC;
            const CC = {
              attributes: LC,
              startTimeUnixNano: vC,
              timeUnixNano: DC,
              asDouble: null !== (aC = AC.total) && void 0 !== aC ? aC : 0
            };
            KC.sum.dataPoints.push(CC)
          } else if ("gauge" === AC.type) {
            var PC;
            const CC = {
              attributes: LC,
              timeUnixNano: DC,
              asDouble: null !== (PC = AC.last) && void 0 !== PC ? PC : 0
            };
            KC.gauge.dataPoints.push(CC)
          } else AC.hist && KC.histogram.dataPoints.push({
            attributes: LC,
            startTimeUnixNano: vC,
            timeUnixNano: DC,
            count: AC.hist.count,
            sum: AC.hist.sum,
            min: AC.hist.min,
            max: AC.hist.max,
            bucketCounts: AC.hist.bucketCounts,
            explicitBounds: dA
          })
        }
        return Array.from(lC.values())
      }
      _mergeWindowBack(CC) {
        for (const [oC, aC] of CC) {
          const CC = this._series.get(oC);
          if (CC) switch (CC.windowStartMs = Math.min(CC.windowStartMs, aC.windowStartMs), CC.type) {
            case "count":
              var DC, lC;
              CC.total = (null !== (DC = CC.total) && void 0 !== DC ? DC : 0) + (null !== (lC = aC.total) && void 0 !== lC ? lC : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (aC.hist)
                if (CC.hist) {
                  CC.hist.count += aC.hist.count, CC.hist.sum += aC.hist.sum, CC.hist.min = Math.min(CC.hist.min, aC.hist.min), CC.hist.max = Math.max(CC.hist.max, aC.hist.max);
                  for (let DC = 0; CC.hist.bucketCounts.length > DC; DC++) CC.hist.bucketCounts[DC] += aC.hist.bucketCounts[DC]
                } else CC.hist = aC.hist
          } else this._admitNewSeries() && this._series.set(oC, aC)
        }
      }
    };
    const qA = function(CC) {
        let {
          debugEnabled: DC
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const lC = {
          _log(lC) {
            let oC;
            try {
              oC = typeof window > "u" ? void 0 : window
            } catch (CC) {
              return
            }
            for (var PC = arguments.length, AC = new Array(PC > 1 ? PC - 1 : 0), KC = 1; KC < PC; KC++) AC[KC - 1] = arguments[KC];
            oC && (aC.DEBUG || oC.POSTHOG_DEBUG || DC) && !wl(oC.console) && oC.console && ("__rrweb_original__" in oC.console[lC] ? oC.console[lC].__rrweb_original__ : oC.console[lC])(CC, ...AC)
          },
          debug() {
            for (var CC = arguments.length, DC = new Array(CC), oC = 0; oC < CC; oC++) DC[oC] = arguments[oC];
            lC._log("debug", ...DC)
          },
          info() {
            for (var CC = arguments.length, DC = new Array(CC), oC = 0; oC < CC; oC++) DC[oC] = arguments[oC];
            lC._log("log", ...DC)
          },
          warn() {
            for (var CC = arguments.length, DC = new Array(CC), oC = 0; oC < CC; oC++) DC[oC] = arguments[oC];
            lC._log("warn", ...DC)
          },
          error() {
            for (var CC = arguments.length, DC = new Array(CC), oC = 0; oC < CC; oC++) DC[oC] = arguments[oC];
            lC._log("error", ...DC)
          },
          critical() {
            for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
            console.error(CC, ...lC)
          },
          uninitializedWarning(CC) {
            lC.error(`You must initialize PostHog before calling ${CC}`)
          },
          createLogger: (DC, lC) => qA(`${CC} ${DC}`, lC)
        };
        return lC
      },
      tA = qA("[PostHog.js]"),
      FA = tA.createLogger;

    function JA(CC, DC) {
      Rl(CC) && CC.forEach(DC)
    }

    function OA(CC, DC) {
      if (!Bl(CC))
        if (Rl(CC)) CC.forEach(DC);
        else if ((CC => CC instanceof FormData)(CC)) CC.forEach(((CC, lC) => DC(CC, lC)));
      else
        for (const lC in CC) il.call(CC, lC) && DC(CC[lC], lC)
    }
    const VA = function(CC) {
      for (var DC = arguments.length, lC = new Array(DC > 1 ? DC - 1 : 0), oC = 1; oC < DC; oC++) lC[oC - 1] = arguments[oC];
      for (const aC of lC)
        for (const DC in aC) void 0 !== aC[DC] && (CC[DC] = aC[DC]);
      return CC
    };

    function HA(CC) {
      const DC = Object.keys(CC);
      let lC = DC.length;
      const oC = new Array(lC);
      for (; lC--;) oC[lC] = [DC[lC], CC[DC[lC]]];
      return oC
    }
    const WA = function(CC) {
        return function() {
          try {
            for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
            return CC.apply(this, lC)
          } catch (CC) {
            tA.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), tA.critical(CC)
          }
        }
      },
      mA = function(CC) {
        const DC = {};
        return OA(CC, (function(CC, lC) {
          (ul(CC) && CC.length > 0 || sl(CC)) && (DC[lC] = CC)
        })), DC
      };

    function fA(CC) {
      const DC = Ea({}, CC);
      for (const lC of ["name", "message", "stack", "cause", "errors"]) try {
        lC in CC && (DC[lC] = CC[lC])
      } catch (CC) {}
      return DC
    }
    const GA = ["herokuapp.com", "vercel.app", "netlify.app"];

    function gA(CC) {
      const DC = null == CC ? void 0 : CC.hostname;
      if (!ul(DC)) return !1;
      const lC = DC.split(".").slice(-2).join(".");
      for (const oC of GA)
        if (lC === oC) return !1;
      return !0
    }

    function zA(CC, DC, lC, oC) {
      const {
        capture: aC = !1,
        passive: PC = !0
      } = null != oC ? oC : {};
      null == CC || CC.addEventListener(DC, lC, {
        capture: aC,
        passive: PC
      })
    }

    function YA(CC) {
      return "ph_toolbar_internal" === CC.name
    }
    const NA = CC => {
      if (pD) {
        try {
          const DC = CC + "=",
            lC = pD.cookie.split(";").filter((CC => CC.length));
          for (let CC = 0; lC.length > CC; CC++) {
            let oC = lC[CC];
            for (;
              " " == oC.charAt(0);) oC = oC.substring(1, oC.length);
            if (0 === oC.indexOf(DC)) return decodeURIComponent(oC.substring(DC.length, oC.length))
          }
        } catch (CC) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(CC) {
      return 0 > CC ? Math.ceil(CC) : Math.floor(CC)
    }), Number.isInteger || (Number.isInteger = function(CC) {
      return sl(CC) && isFinite(CC) && Math.floor(CC) === CC
    });
    var pA = class CC {
        constructor(CC) {
          if (this.bytes = CC, 16 !== CC.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(DC, lC, oC, aC) {
          if (!Number.isInteger(DC) || !Number.isInteger(lC) || !Number.isInteger(oC) || !Number.isInteger(aC) || 0 > DC || 0 > lC || 0 > oC || 0 > aC || DC > 0xffffffffffff || lC > 4095 || oC > 1073741823 || aC > 4294967295) throw new RangeError("invalid field value");
          const PC = new Uint8Array(16);
          return PC[0] = DC / Math.pow(2, 40), PC[1] = DC / Math.pow(2, 32), PC[2] = DC / Math.pow(2, 24), PC[3] = DC / Math.pow(2, 16), PC[4] = DC / 256, PC[5] = DC, PC[6] = 112 | lC >>> 8, PC[7] = lC, PC[8] = 128 | oC >>> 24, PC[9] = oC >>> 16, PC[10] = oC >>> 8, PC[11] = oC, PC[12] = aC >>> 24, PC[13] = aC >>> 16, PC[14] = aC >>> 8, PC[15] = aC, new CC(PC)
        }
        toString() {
          let CC = "";
          for (let DC = 0; this.bytes.length > DC; DC++) CC = CC + (this.bytes[DC] >>> 4).toString(16) + (15 & this.bytes[DC]).toString(16), 3 !== DC && 5 !== DC && 7 !== DC && 9 !== DC || (CC += "-");
          if (36 !== CC.length) throw new Error("Invalid UUIDv7 was generated");
          return CC
        }
        clone() {
          return new CC(this.bytes.slice(0))
        }
        equals(CC) {
          return 0 === this.compareTo(CC)
        }
        compareTo(CC) {
          for (let DC = 0; 16 > DC; DC++) {
            const lC = this.bytes[DC] - CC.bytes[DC];
            if (0 !== lC) return Math.sign(lC)
          }
          return 0
        }
      },
      CK = class {
        generate() {
          const CC = this.generateOrAbort();
          if (!wl(CC)) return CC;
          {
            this._timestamp = 0;
            const CC = this.generateOrAbort();
            if (wl(CC)) throw new Error("Could not generate UUID after timestamp reset");
            return CC
          }
        }
        generateOrAbort() {
          const CC = (() => {
            const CC = Date.now();
            return sl(CC) && isFinite(CC) ? Math.min(Math.max(Math.floor(CC), 0), 0xffffffffffff) : 0
          })();
          if (CC > this._timestamp) this._timestamp = CC, this._resetCounter();
          else {
            if (this._timestamp >= CC + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return pA.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new lK
        }
      };
    let DK = CC => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let DC = 0; CC.length > DC; DC++) CC[DC] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return CC
    };
    zD && !wl(zD.crypto) && crypto.getRandomValues && (DK = CC => crypto.getRandomValues(CC));
    var lK = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (DK(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let oK;
    const aK = () => PK().toString(),
      PK = () => (oK || (oK = new CK)).generate();
    let AK = "";
    const KK = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let LK = null;
    const vK = {
      _is_supported() {
        if (!Sl(LK)) return LK;
        if (LK = !1, pD) try {
          const CC = `__ph_cookie_support_${aK()}`;
          vK._set(CC, "xyz"), LK = '"xyz"' === NA(CC), vK._remove(CC)
        } catch (oC) {
          LK = !1
        }
        return LK
      },
      _error(CC) {
        tA.error("cookieStore error: " + CC)
      },
      _get: NA,
      _parse(CC) {
        let DC;
        try {
          DC = JSON.parse(vK._get(CC)) || {}
        } catch (CC) {}
        return DC
      },
      _set(CC, DC, lC, oC, aC) {
        if (!pD) return !1;
        try {
          let PC = "",
            AC = "";
          const KC = function(CC, DC) {
            if (DC) {
              let DC = function(CC) {
                let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pD;
                if (AK) return AK;
                if (!DC) return "";
                if (["localhost", "127.0.0.1"].includes(CC)) return "";
                const lC = CC.split(".");
                let oC = Math.min(lC.length, 8);
                const aC = "dmn_chk_" + aK();
                for (; !AK && oC--;) {
                  const CC = lC.slice(oC).join("."),
                    PC = aC + "=1;domain=." + CC + ";path=/";
                  DC.cookie = PC + ";max-age=3", DC.cookie.includes(aC) && (DC.cookie = PC + ";max-age=0", AK = CC)
                }
                return AK
              }(CC);
              if (!DC) {
                const lC = (CC => {
                  const DC = CC.match(KK);
                  return DC ? DC[0] : ""
                })(CC);
                lC !== DC && tA.info("Warning: cookie subdomain discovery mismatch", lC, DC), DC = lC
              }
              return DC ? "; domain=." + DC : ""
            }
            return ""
          }(pD.location.hostname, oC);
          if (lC) {
            const CC = new Date;
            CC.setTime(CC.getTime() + 864e5 * lC), PC = "; expires=" + CC.toUTCString()
          }
          aC && (AC = "; secure");
          const LC = CC + "=" + encodeURIComponent(JSON.stringify(DC)) + PC + "; SameSite=Lax; path=/" + KC + AC;
          return LC.length > 3686.4 && tA.warn("cookieStore warning: large cookie, len=" + LC.length), pD.cookie = LC, !0
        } catch (CC) {
          return !1
        }
      },
      _remove(CC, DC) {
        if ((null == pD ? void 0 : pD.cookie) && (!DC || !Sl(NA(CC)))) try {
          vK._set(CC, "", -1, DC)
        } catch (CC) {
          return
        }
      }
    };
    let bK = null;
    const cK = {
        _is_supported() {
          if (!Sl(bK)) return bK;
          let CC = !0;
          if (wl(zD)) CC = !1;
          else try {
            const DC = "__mplssupport__";
            cK._set(DC, "xyz"), '"xyz"' !== cK._get(DC) && (CC = !1), cK._remove(DC)
          } catch (aC) {
            CC = !1
          }
          return CC || tA.error("localStorage unsupported; falling back to cookie store"), bK = CC, CC
        },
        _error(CC) {
          tA.error("localStorage error: " + CC)
        },
        _get(CC) {
          try {
            return null == zD ? void 0 : zD.localStorage.getItem(CC)
          } catch (CC) {
            cK._error(CC)
          }
          return null
        },
        _parse(CC) {
          try {
            return JSON.parse(cK._get(CC)) || {}
          } catch (CC) {}
          return null
        },
        _set(CC, DC) {
          try {
            return null == zD || zD.localStorage.setItem(CC, JSON.stringify(DC)), !0
          } catch (CC) {
            cK._error(CC)
          }
          return !1
        },
        _remove(CC) {
          try {
            null == zD || zD.localStorage.removeItem(CC)
          } catch (CC) {
            cK._error(CC)
          }
        }
      },
      hK = [rC, KC, kC, LC, XC, cC, bC, vC, yC],
      kK = [uC, wC, NC, pC, uD, wD, ZC, XD],
      QK = CC => CC + "_cpm",
      rK = ["__proto__", "constructor", "prototype"],
      yK = CC => {
        if (!xl(CC)) return {};
        const DC = {};
        return Object.keys(CC).forEach((lC => {
          -1 === rK.indexOf(lC) && (DC[lC] = CC[lC])
        })), DC
      },
      iK = function(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const lC = {};
        return [...kK, ...DC].forEach((DC => {
          const oC = CC[DC];
          wl(oC) || Sl(oC) || "" === oC || (lC[DC] = oC)
        })), lC
      },
      XK = CC => {
        let DC = 5381,
          lC = 2166136261;
        for (let oC = 0; CC.length > oC; oC++) {
          const aC = CC.charCodeAt(oC);
          DC = 33 * DC ^ aC, lC = Math.imul(lC ^ aC, 16777619)
        }
        return CC.length.toString(36) + "." + (DC >>> 0).toString(36) + "." + (lC >>> 0).toString(36)
      },
      RK = (CC, DC) => ({
        p: DC,
        f: XK(JSON.stringify(CC))
      }),
      EK = (CC, DC) => {
        if (!DC) return {
          properties: [],
          isValid: !1
        };
        try {
          const lC = vK._parse(QK(CC)),
            oC = (null == lC ? void 0 : lC.f) === XK(DC) && Rl(lC.p);
          return {
            properties: oC ? lC.p : [],
            isValid: oC
          }
        } catch (CC) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      xK = (CC, DC) => DC + "|" + (vK._get(QK(CC)) || ""),
      nK = {},
      wK = {
        _is_supported: () => !0,
        _error(CC) {
          tA.error("memoryStorage error: " + CC)
        },
        _get: CC => CC in nK ? nK[CC] : null,
        _parse: CC => CC in nK ? nK[CC] : null,
        _set: (CC, DC) => (nK[CC] = DC, !0),
        _remove(CC) {
          delete nK[CC]
        }
      };
    let uK = null;
    const jK = {
      _is_supported() {
        if (!Sl(uK)) return uK;
        if (uK = !0, wl(zD)) uK = !1;
        else try {
          const CC = "__support__";
          jK._set(CC, "xyz"), '"xyz"' !== jK._get(CC) && (uK = !1), jK._remove(CC)
        } catch (oC) {
          uK = !1
        }
        return uK
      },
      _error(CC) {
        tA.error("sessionStorage error: ", CC)
      },
      _get(CC) {
        try {
          return null == zD ? void 0 : zD.sessionStorage.getItem(CC)
        } catch (CC) {
          jK._error(CC)
        }
        return null
      },
      _parse(CC) {
        try {
          return JSON.parse(jK._get(CC)) || null
        } catch (CC) {}
        return null
      },
      _set(CC, DC) {
        try {
          return null == zD || zD.sessionStorage.setItem(CC, JSON.stringify(DC)), !0
        } catch (CC) {
          jK._error(CC)
        }
        return !1
      },
      _remove(CC) {
        try {
          null == zD || zD.sessionStorage.removeItem(CC)
        } catch (CC) {
          jK._error(CC)
        }
      }
    };
    var SK = class {
      constructor(CC) {
        this._instance = CC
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
      optInOut(CC) {
        this.wr._set(this._storageKey, CC ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.wr._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: CC,
          opt_out_capturing_cookie_prefix: DC,
          consent_persistence_name: lC
        } = this._instance.config;
        return lC || (DC ? DC + CC : "__ph_opt_in_out_" + CC)
      }
      get _storedConsent() {
        const CC = this.wr._get(this._storageKey);
        return Jl(CC) ? 1 : hl(Ol, CC) ? 0 : -1
      }
      get wr() {
        const CC = this._config.opt_out_capturing_persistence_type,
          DC = "localStorage" === CC ? cK : vK,
          lC = DC._is_supported() ? DC : wK;
        if (!this._persistentStore || this._persistentStore !== lC) {
          this._persistentStore = lC;
          const DC = "localStorage" === CC ? vK : cK;
          DC._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(Jl(DC._get(this._storageKey))), DC._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == ND ? void 0 : ND.doNotTrack, null == ND ? void 0 : ND.msDoNotTrack, Kl.doNotTrack, null == ND ? void 0 : ND.globalPrivacyControl].some((CC => Jl(CC)))
      }
    };

    function BK(CC, DC) {
      var lC;
      const oC = null == CC || null === (lC = CC.config) || void 0 === lC ? void 0 : lC.get_current_url;
      if (!El(oC)) return DC;
      try {
        const CC = oC(DC);
        return ul(CC) && CC ? CC : DC
      } catch (CC) {
        return tA.error("Error in get_current_url, falling back to window.location.href", CC), DC
      }
    }

    function sK(CC) {
      var DC;
      return CC instanceof Element && ("__POSTHOG_TOOLBAR__" === CC.id || !!(null === (DC = CC.closest) || void 0 === DC ? void 0 : DC.call(CC, ".toolbar-global-fade-container")))
    }

    function ZK(CC) {
      return !!CC && 1 === CC.nodeType
    }

    function UK(CC, DC) {
      return !!CC && !!CC.tagName && CC.tagName.toLowerCase() === DC.toLowerCase()
    }

    function TK(CC) {
      return !!CC && 3 === CC.nodeType
    }

    function dK(CC) {
      return !!CC && 11 === CC.nodeType && ZK(CC.host)
    }

    function MK(CC) {
      return CC ? kl(CC).split(/\s+/) : []
    }

    function IK(CC, DC) {
      const lC = function(CC) {
        var DC;
        const lC = null == zD || null === (DC = zD.location) || void 0 === DC ? void 0 : DC.href;
        return wl(lC) ? void 0 : BK(CC, lC)
      }(DC);
      return !!(lC && CC && CC.some((CC => lC.match(CC))))
    }

    function eK(CC) {
      let DC = "";
      switch (typeof CC.className) {
        case "string":
          DC = CC.className;
          break;
        case "object":
          DC = (CC.className && "baseVal" in CC.className ? CC.className.baseVal : null) || CC.getAttribute("class") || "";
          break;
        default:
          DC = ""
      }
      return MK(DC)
    }

    function qK(CC) {
      return Bl(CC) ? null : kl(CC).split(/(\s+)/).filter((CC => QL(CC))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function tK(CC) {
      let DC = "";
      return PL(CC) && !AL(CC) && CC.childNodes && CC.childNodes.length && OA(CC.childNodes, (function(CC) {
        var lC;
        TK(CC) && CC.textContent && (DC += null !== (lC = qK(CC.textContent)) && void 0 !== lC ? lC : "")
      })), kl(DC)
    }

    function FK(CC) {
      var DC;
      return wl(CC.target) ? CC.srcElement || null : (null === (DC = CC.target) || void 0 === DC ? void 0 : DC.shadowRoot) ? CC.composedPath()[0] || null : CC.target || null
    }
    const JK = ["a", "button", "form", "input", "select", "textarea", "label"];

    function OK(CC, DC) {
      const lC = CC.matches || CC.matchesSelector || CC.msMatchesSelector || CC.mozMatchesSelector || CC.webkitMatchesSelector || CC.oMatchesSelector;
      try {
        return !!lC && lC.call(CC, DC)
      } catch (CC) {
        return !1
      }
    }

    function VK(CC, DC) {
      if (wl(DC)) return !0;
      for (const lC of CC)
        if (DC.some((CC => OK(lC, CC)))) return !0;
      return !1
    }

    function HK(CC) {
      const DC = CC.parentNode;
      return !(!DC || !ZK(DC)) && DC
    }
    const WK = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      mK = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      fK = [...mK, "+", "-", "\u2212", "\u2013"],
      GK = fK.length + 10,
      gK = ["button", "a", "input", "select", "textarea", "label"],
      zK = ["button", "link", "tab", "menuitem", "option"],
      YK = (CC, DC) => /[a-z0-9]/i.test(DC) ? hl(fK, DC) ? new RegExp(`\\b${DC}\\b`).test(CC) : CC.includes(DC) : CC === DC,
      NK = CC => hl(gK, CC.tagName.toLowerCase()) || hl(zK, (CC.getAttribute("role") || "").toLowerCase());

    function pK(CC) {
      let DC = "",
        lC = "";
      const oC = CC => {
        ZK(CC) && PL(CC) && !AL(CC) && (DC += ` ${tK(CC)}`, lC = lC || CC.getAttribute("aria-label") || "", OA(CC.childNodes, oC))
      };
      oC(CC), DC = kl(DC.replace(/\s+/g, " "));
      const aC = (QL(DC) ? DC : "").toLowerCase(),
        PC = CC.getAttribute("aria-label") || (aC ? "" : lC);
      return {
        safeText: aC,
        ariaLabel: kl(PC).toLowerCase()
      }
    }
    const CL = [".ph-no-rageclick", ".ph-no-capture"],
      DL = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function lL(CC, DC) {
      if (!zD || oL(CC)) return !1;
      let lC, oC, aC;
      var PC, AC;
      if (Ul(DC) ? (lC = !!DC && CL, oC = void 0, aC = !1) : (lC = null !== (PC = null == DC ? void 0 : DC.css_selector_ignorelist) && void 0 !== PC ? PC : CL, oC = null == DC ? void 0 : DC.content_ignorelist, aC = null !== (AC = null == DC ? void 0 : DC.ignore_text_selection) && void 0 !== AC && AC), !1 === lC) return !1;
      if (aC && function(CC) {
          return !(!CC || !ZK(CC)) && (!!UK(CC, "textarea") || (UK(CC, "input") ? hl(DL, (CC.getAttribute("type") || "").toLowerCase()) : function(CC) {
            var DC;
            if (CC.isContentEditable) return !0;
            const lC = null === (DC = CC.getAttribute) || void 0 === DC ? void 0 : DC.call(CC, "contenteditable");
            return "true" === lC || "" === lC
          }(CC)))
        }(CC)) return !1;
      const {
        targetElementList: KC
      } = aL(CC, !1);
      return !(oC && function(CC, DC) {
        let lC, {
          safeText: oC,
          ariaLabel: aC
        } = DC;
        if (!0 === CC) lC = mK;
        else {
          if (!Rl(CC)) return !1;
          if (CC.length > GK) return tA.error(`[PostHog] content_ignorelist array cannot exceed ${GK} items. Use css_selector_ignorelist for more complex matching.`), !1;
          lC = CC.map((CC => CC.toLowerCase()))
        }
        return lC.some((CC => YK(oC, CC) || YK(aC, CC)))
      }(oC, function(CC, DC) {
        for (const lC of DC)
          if (NK(lC)) return pK(lC);
        for (const lC of DC) {
          try {
            if ("pointer" !== (null == zD ? void 0 : zD.getComputedStyle(lC).getPropertyValue("cursor"))) break
          } catch (CC) {
            break
          }
          const DC = pK(lC);
          if (DC.safeText || DC.ariaLabel) return DC
        }
        return pK(CC)
      }(CC, KC)) || VK(KC, lC))
    }
    const oL = CC => !CC || UK(CC, "html") || !ZK(CC),
      aL = (CC, DC) => {
        if (!zD || oL(CC)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let lC = !1;
        const oC = [CC];
        let aC = CC;
        for (; aC.parentNode && !UK(aC, "body");) {
          if (dK(aC.parentNode)) {
            oC.push(aC.parentNode.host), aC = aC.parentNode.host;
            continue
          }
          const PC = HK(aC);
          if (!PC) break;
          if (DC || JK.indexOf(PC.tagName.toLowerCase()) > -1) lC = !0;
          else try {
            const CC = zD.getComputedStyle(PC);
            CC && "pointer" === CC.getPropertyValue("cursor") && (lC = !0)
          } catch (CC) {}
          oC.push(PC), aC = PC
        }
        return {
          parentIsUsefulElement: lC,
          targetElementList: oC
        }
      };

    function PL(CC) {
      const DC = new Set;
      let lC = 0;
      for (let PC = CC; PC.parentNode && !UK(PC, "body"); PC = PC.parentNode) {
        if (lC++ >= 1e3 || DC.has(PC)) return !1;
        DC.add(PC);
        const CC = eK(PC);
        if (hl(CC, "ph-sensitive") || hl(CC, "ph-no-capture")) return !1
      }
      if (hl(eK(CC), "ph-include")) return !0;
      const oC = CC.type || "";
      if (ul(oC)) switch (oC.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const aC = CC.name || CC.id || "";
      return !ul(aC) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(aC.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function AL(CC) {
      return !!(UK(CC, "input") && !["button", "checkbox", "submit", "reset"].includes(CC.type) || UK(CC, "select") || UK(CC, "textarea") || "true" === CC.getAttribute("contenteditable"))
    }
    const KL = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      LL = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      vL = [16, 15, 14, 13],
      bL = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      cL = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      hL = /[0-9A-Za-z_]/;

    function kL(CC) {
      let DC = 0,
        lC = !1;
      for (let oC = CC.length - 1; oC >= 0; oC--) {
        let aC = CC.charCodeAt(oC) - 48;
        lC && (aC *= 2, aC > 9 && (aC -= 9)), DC += aC, lC = !lC
      }
      return DC % 10 == 0
    }

    function QL(CC) {
      let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (Bl(CC)) return !1;
      if (ul(CC)) {
        if (CC = kl(CC), DC ? KL.test((CC || "").replace(/[- ]/g, "")) : function(CC) {
            let DC;
            for (LL.lastIndex = 0; DC = LL.exec(CC);) {
              const CC = DC[2];
              if (!CC) continue;
              const lC = CC.replace(/[- ]/g, "");
              for (let DC = 0; lC.length > DC; DC++)
                for (const CC of vL) {
                  const oC = DC + CC;
                  if (lC.length >= oC) {
                    const CC = lC.slice(DC, oC);
                    if (KL.test(CC) && kL(CC)) return !0
                  }
                }
            }
            return !1
          }(CC)) return !1;
        if (DC ? bL.test(CC) : function(CC) {
            let DC;
            for (cL.lastIndex = 0; DC = cL.exec(CC);) {
              const CC = DC[1],
                lC = DC[3];
              if (!(CC && lC && hL.test(CC) && hL.test(lC))) return !0
            }
            return !1
          }(CC)) return !1
      }
      return !0
    }

    function rL(CC) {
      let DC = tK(CC);
      return DC = `${DC} ${yL(CC)}`.trim(), QL(DC) ? DC : ""
    }

    function yL(CC) {
      let DC = "";
      return CC && CC.childNodes && CC.childNodes.length && OA(CC.childNodes, (function(CC) {
        var lC;
        if (CC && "span" === (null === (lC = CC.tagName) || void 0 === lC ? void 0 : lC.toLowerCase())) try {
          const lC = tK(CC);
          DC = `${DC} ${lC}`.trim(), CC.childNodes && CC.childNodes.length && (DC = `${DC} ${yL(CC)}`.trim())
        } catch (CC) {
          tA.error("[AutoCapture]", CC)
        }
      })), DC
    }

    function iL(CC) {
      return CC.replace(/"|\\"/g, '\\"')
    }

    function XL(CC) {
      const DC = CC.attr__class;
      if (DC) return Rl(DC) ? DC : MK(DC)
    }
    const RL = FA("[Dead Clicks]"),
      EL = () => !0,
      xL = CC => {
        var DC;
        const lC = !!(null === (DC = CC.instance.persistence) || void 0 === DC ? void 0 : DC.get_property(JC)),
          oC = CC.instance.config.capture_dead_clicks;
        return Ul(oC) ? oC : !!xl(oC) || lC
      };
    var nL = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(CC, DC, lC) {
        this.instance = CC, this.isEnabled = DC, this.onCapture = lC, this.startIfEnabledOrStop()
      }
      onRemoteConfig(CC) {
        if (!CC.ok) return;
        const DC = CC.config;
        "captureDeadClicks" in DC && (this.instance.persistence && this.instance.persistence.register({
          [JC]: DC.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(CC) {
        var DC, lC, oC;
        (null === (DC = Kl.__PosthogExtensions__) || void 0 === DC ? void 0 : DC.initDeadClicksAutocapture) ? CC(): null === (lC = Kl.__PosthogExtensions__) || void 0 === lC || null === (oC = lC.loadExternalDependency) || void 0 === oC || oC.call(lC, this.instance, "dead-clicks-autocapture", (DC => {
          DC ? RL.error("failed to load script", DC) : CC()
        }))
      }
      _start() {
        var CC;
        if (pD) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (CC = Kl.__PosthogExtensions__) || void 0 === CC ? void 0 : CC.initDeadClicksAutocapture)) {
            const CC = xl(this.instance.config.capture_dead_clicks) ? Ea({}, this.instance.config.capture_dead_clicks) : {};
            CC.__onCapture = this.onCapture, this.onCapture && (CC.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = Kl.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, CC), this._lazyLoadedDeadClicksAutocapture.start(pD), RL.info("starting...")
          }
        } else RL.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, RL.info("stopping..."))
      }
    };
    const wL = FA("[SegmentIntegration]");

    function uL(CC, DC) {
      let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const oC = CC.config.segment;
      if (!oC) return DC();
      const {
        analytics: aC,
        filterProperties: PC
      } = (CC => El(CC.register))(AC = oC) ? {
        analytics: AC
      } : AC;
      var AC;
      ! function(CC, DC, lC, oC) {
        const aC = DC => {
            const aC = () => DC.anonymousId() || aK();
            CC.config.get_device_id = aC, oC && DC.id() && (CC.register({
              distinct_id: DC.id(),
              $device_id: aC()
            }), CC.persistence.set_property(XD, VD)), lC(oC ? void 0 : DC.anonymousId() || void 0)
          },
          PC = DC.user();
        "then" in PC && El(PC.then) ? PC.then(aC) : aC(PC)
      }(CC, aC, (lC => {
        aC.register(function(CC, DC) {
          let {
            filterProperties: lC
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || wL.warn("This browser does not have Promise support, and can not use the segment integration");
          const oC = (oC, aC) => {
            if (!aC) return oC;
            const PC = !!DC && oC.event.anonymousId === DC && !oC.event.userId;
            PC || oC.event.userId || oC.event.anonymousId === CC.get_distinct_id() || (wL.info("No userId set, resetting PostHog"), CC.reset()), PC || (DC = void 0), oC.event.userId && oC.event.userId !== CC.get_distinct_id() && (wL.info("UserId set, identifying with PostHog"), CC.identify(oC.event.userId));
            let AC = CC.calculateEventProperties(aC, oC.event.properties);
            if (!Bl(lC)) {
              const CC = oC.event.properties || {},
                DC = {};
              for (const lC of Object.keys(AC)) il.call(CC, lC) || (DC[lC] = AC[lC]);
              const aC = ((CC, DC) => {
                const lC = Rl(CC) ? CC : [CC];
                let oC = Ea({}, DC);
                for (const aC of lC) try {
                  if (oC = aC(oC), Bl(oC)) return null
                } catch (CC) {
                  return wL.error("Error in Segment filterProperties:", CC), null
                }
                return oC
              })(lC, DC);
              if (Bl(aC)) return oC;
              AC = aC
            }
            return oC.event.properties = Object.assign({}, AC, oC.event.properties), oC
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: CC => oC(CC, CC.event.event),
            page: CC => oC(CC, mD),
            identify: CC => oC(CC, GD),
            screen: CC => oC(CC, "$screen")
          }
        }(CC, lC, {
          filterProperties: PC
        })).then((() => {
          DC()
        }), (CC => {
          wL.error("Failed to register the Segment integration", CC), DC()
        }))
      }), lC)
    }
    const jL = "posthog-js";

    function SL(CC) {
      let {
        organization: DC,
        projectId: lC,
        prefix: oC,
        severityAllowList: aC = ["error"],
        sendExceptionsToPostHog: PC = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return AC => {
        var KC, LC, vC, bC, cC;
        if ("*" !== aC && !aC.includes(AC.level) || !CC.__loaded) return AC;
        AC.tags || (AC.tags = {});
        const hC = CC.requestRouter.endpointFor("ui", `/project/${CC.config.token}/person/${CC.get_distinct_id()}`);
        AC.tags["PostHog Person URL"] = hC, CC.sessionRecordingStarted() && (AC.tags["PostHog Recording URL"] = CC.get_session_replay_url({
          withTimestamp: !0
        }));
        const kC = (null === (KC = AC.exception) || void 0 === KC ? void 0 : KC.values) || [],
          QC = kC.map((CC => Ea(Ea({}, CC), {}, {
            stacktrace: CC.stacktrace ? Ea(Ea({}, CC.stacktrace), {}, {
              type: "raw",
              frames: (CC.stacktrace.frames || []).map((CC => Ea(Ea({}, CC), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          rC = {
            $exception_message: (null === (LC = kC[0]) || void 0 === LC ? void 0 : LC.value) || AC.message,
            $exception_type: null === (vC = kC[0]) || void 0 === vC ? void 0 : vC.type,
            $exception_level: AC.level,
            $exception_list: QC,
            $sentry_event_id: AC.event_id,
            $sentry_exception: AC.exception,
            $sentry_exception_message: (null === (bC = kC[0]) || void 0 === bC ? void 0 : bC.value) || AC.message,
            $sentry_exception_type: null === (cC = kC[0]) || void 0 === cC ? void 0 : cC.type,
            $sentry_tags: AC.tags
          };
        var yC;
        return DC && lC && (rC.$sentry_url = (oC || "https://sentry.io/organizations/") + DC + "/issues/?project=" + lC + "&query=" + AC.event_id), PC && (null === (yC = CC.exceptions) || void 0 === yC || yC.sendExceptionEvent(rC)), AC
      }
    }
    var BL = class {
        constructor(CC, DC, lC, oC, aC, PC) {
          this.name = jL, this.setupOnce = function(AC) {
            AC(SL(CC, {
              organization: DC,
              projectId: lC,
              prefix: oC,
              severityAllowList: aC,
              sendExceptionsToPostHog: null == PC || PC
            }))
          }
        }
      },
      sL = class {
        constructor(CC) {
          this._onSessionIdChange = (CC, DC, lC) => {
            lC && (lC.noSessionId || lC.activityTimeout || lC.sessionPastMaximumLength || lC.crossTabAdoption) && (tA.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: CC,
              changeReason: lC
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = CC, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var CC;
          this._unsubscribeSessionId = null === (CC = this._instance.sessionManager) || void 0 === CC ? void 0 : CC.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var CC;
          null === (CC = this._unsubscribeSessionId) || void 0 === CC || CC.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(CC, DC) {
          var lC;
          const oC = this._previousPageViewProperties(CC, DC);
          return this._currentPageview = {
            pathname: null !== (lC = null == zD ? void 0 : zD.location.pathname) && void 0 !== lC ? lC : "",
            pageViewId: DC,
            timestamp: CC
          }, this._instance.scrollManager.resetContext(), oC
        }
        doPageLeave(CC) {
          var DC;
          return this._previousPageViewProperties(CC, null === (DC = this._currentPageview) || void 0 === DC ? void 0 : DC.pageViewId)
        }
        doEvent() {
          var CC;
          return {
            $pageview_id: null === (CC = this._currentPageview) || void 0 === CC ? void 0 : CC.pageViewId
          }
        }
        _previousPageViewProperties(CC, DC) {
          const lC = this._currentPageview;
          if (!lC) return {
            $pageview_id: DC
          };
          let oC = {
            $pageview_id: DC,
            $prev_pageview_id: lC.pageViewId
          };
          const aC = this._instance.scrollManager.getContext();
          if (aC && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: CC,
              lastScrollY: DC,
              maxScrollY: lC,
              maxContentHeight: PC,
              lastContentY: AC,
              maxContentY: KC
            } = aC;
            if (!(wl(CC) || wl(DC) || wl(lC) || wl(PC) || wl(AC) || wl(KC))) {
              CC = Math.ceil(CC), DC = Math.ceil(DC), lC = Math.ceil(lC), PC = Math.ceil(PC), AC = Math.ceil(AC), KC = Math.ceil(KC);
              const aC = CC > 1 ? Gl(DC / CC, 0, 1, tA) : 1,
                LC = CC > 1 ? Gl(lC / CC, 0, 1, tA) : 1,
                vC = PC > 1 ? Gl(AC / PC, 0, 1, tA) : 1,
                bC = PC > 1 ? Gl(KC / PC, 0, 1, tA) : 1;
              oC = VA(oC, {
                $prev_pageview_last_scroll: DC,
                $prev_pageview_last_scroll_percentage: aC,
                $prev_pageview_max_scroll: lC,
                $prev_pageview_max_scroll_percentage: LC,
                $prev_pageview_last_content: AC,
                $prev_pageview_last_content_percentage: vC,
                $prev_pageview_max_content: KC,
                $prev_pageview_max_content_percentage: bC
              })
            }
          }
          return lC.pathname && (oC.$prev_pageview_pathname = lC.pathname), lC.timestamp && (oC.$prev_pageview_duration = (CC.getTime() - lC.timestamp.getTime()) / 1e3), oC
        }
      };
    const ZL = ["flags", "surveys"],
      UL = {
        [nC]: {
          exposure: "hidden"
        },
        [SC]: {
          exposure: "hidden"
        },
        [BC]: {
          exposure: "hidden"
        },
        [dC]: {
          exposure: "hidden"
        },
        [ZC]: {
          exposure: "hidden"
        },
        [TC]: {
          exposure: "hidden"
        },
        [MC]: {
          exposure: "event"
        },
        [IC]: {
          exposure: "hidden"
        },
        [VC]: {
          exposure: "hidden"
        },
        [eC]: {
          exposure: "event"
        },
        [qC]: {
          exposure: "hidden"
        },
        [tC]: {
          exposure: "event"
        },
        [FC]: {
          exposure: "event"
        },
        [JC]: {
          exposure: "event"
        },
        [OC]: {
          exposure: "hidden"
        },
        [HC]: {
          exposure: "event"
        },
        [WC]: {
          exposure: "hidden"
        },
        [mC]: {
          exposure: "hidden"
        },
        [NC]: {
          exposure: "hidden"
        },
        [pC]: {
          exposure: "event"
        },
        [fC]: {
          exposure: "event",
          shouldSkipFromEventProperties: CC => Sl(CC)
        },
        [CD]: {
          exposure: "event"
        },
        [DD]: {
          exposure: "event"
        },
        [lD]: {
          exposure: "event"
        },
        [oD]: {
          exposure: "event"
        },
        [aD]: {
          exposure: "hidden"
        },
        [kC]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [KC]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [AC]: {
          exposure: "hidden"
        },
        [LC]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [XC]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [cC]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [hC]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [RC]: {
          exposure: "hidden"
        },
        [EC]: {
          exposure: "hidden"
        },
        [rC]: {
          exposure: "hidden"
        },
        [QC]: {
          exposure: "hidden"
        },
        [AD]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [KD]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [LD]: {
          exposure: "event"
        },
        [vD]: {
          exposure: "hidden"
        },
        [bD]: {
          exposure: "hidden"
        },
        [cD]: {
          exposure: "hidden"
        },
        [hD]: {
          exposure: "hidden"
        },
        [kD]: {
          exposure: "hidden"
        },
        [QD]: {
          exposure: "event"
        },
        [rD]: {
          exposure: "event"
        },
        [yD]: {
          exposure: "event"
        },
        [iD]: {
          exposure: "event"
        },
        [yC]: {
          exposure: "hidden"
        },
        [iC]: {
          exposure: "hidden"
        },
        [PD]: {
          exposure: "event"
        },
        [vC]: {
          exposure: "hidden"
        },
        [bC]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [XD]: {
          exposure: "hidden"
        },
        [RD]: {
          exposure: "hidden"
        },
        [ED]: {
          exposure: "hidden"
        },
        [xD]: {
          exposure: "hidden"
        },
        [nD]: {
          exposure: "hidden"
        },
        [wD]: {
          exposure: "hidden"
        },
        [uD]: {
          exposure: "hidden"
        },
        [GC]: {
          exposure: "event"
        },
        [gC]: {
          exposure: "event"
        },
        [zC]: {
          exposure: "event"
        },
        [YC]: {
          exposure: "event"
        },
        [BD]: {
          exposure: "event"
        },
        [sD]: {
          exposure: "event"
        },
        [ZD]: {
          exposure: "hidden"
        },
        [UD]: {
          exposure: "hidden"
        },
        [TD]: {
          exposure: "hidden"
        },
        [dD]: {
          exposure: "hidden"
        },
        [MD]: {
          exposure: "hidden"
        },
        [ID]: {
          exposure: "hidden"
        },
        [eD]: {
          exposure: "hidden"
        },
        [qD]: {
          exposure: "hidden"
        },
        [tD]: {
          exposure: "hidden"
        },
        [FD]: {
          exposure: "event"
        }
      },
      TL = [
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
      dL = CC => {
        const DC = UL[CC];
        if (DC) return DC;
        for (const [lC, oC] of TL)
          if (0 === CC.indexOf(lC)) return oC
      };

    function ML() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (oC) {
        return
      }
    }
    const IL = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (oC) {
          return !1
        }
      },
      eL = (CC, DC) => CC >= DC && IL(),
      qL = (CC, DC, lC, oC) => {
        if (0 === CC) {
          if (IL()) {
            const CC = DC + 1;
            return CC === lC && oC(), CC
          }
          return DC
        }
        return 0
      },
      tL = (CC, DC) => {
        try {
          let lC;
          return JSON.stringify(CC, ((CC, DC) => {
            var oC;
            return el(DC) ? (null !== (oC = lC) && void 0 !== oC || (lC = new WeakMap), lC.has(DC) || lC.set(DC, fA(DC)), lC.get(DC)) : "bigint" == typeof DC ? DC.toString() : DC
          }), DC)
        } catch (DC) {
          return rl(CC)
        }
      },
      FL = CC => {
        const DC = null == pD ? void 0 : pD.createElement("a");
        return wl(DC) ? null : (DC.href = CC, DC)
      },
      JL = function(CC, DC) {
        const lC = ((CC.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let oC;
        for (let aC = 0; lC.length > aC; aC++) {
          const CC = lC[aC].split("=");
          if (CC[0] === DC) {
            oC = CC;
            break
          }
        }
        if (!Rl(oC) || 2 > oC.length) return "";
        {
          let CC = oC[1];
          try {
            CC = decodeURIComponent(CC)
          } catch (DC) {
            tA.error("Skipping decoding for malformed query param: " + CC)
          }
          return CC.replace(/\+/g, " ")
        }
      },
      OL = function(CC, DC, lC) {
        if (!CC || !DC || !DC.length) return CC;
        const oC = CC.split("#"),
          aC = oC[1],
          PC = (oC[0] || "").split("?"),
          AC = PC[1],
          KC = PC[0],
          LC = (AC || "").split("&"),
          vC = [];
        for (let cC = 0; LC.length > cC; cC++) {
          const CC = LC[cC].split("=");
          Rl(CC) && (DC.includes(CC[0]) ? vC.push(CC[0] + "=" + lC) : vC.push(LC[cC]))
        }
        let bC = KC;
        return null != AC && (bC += "?" + vC.join("&")), null != aC && (bC += "#" + aC), bC
      },
      VL = function(CC, DC) {
        const lC = CC.match(new RegExp(DC + "=([^&]*)"));
        return lC ? lC[1] : null
      },
      HL = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      WL = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...HL],
      mL = "<masked>",
      fL = ["li_fat_id"];

    function GL(CC, DC, lC) {
      if (!pD) return {};
      const oC = DC ? [...HL, ...lC || []] : [],
        aC = gL(OL(pD.URL, oC, mL), CC),
        PC = function() {
          const CC = {};
          return OA(fL, (function(DC) {
            const lC = NA(DC);
            CC[DC] = lC || null
          })), CC
        }();
      return VA(PC, aC)
    }

    function gL(CC, DC) {
      const lC = WL.concat(DC || []),
        oC = {};
      return OA(lC, (function(DC) {
        const lC = JL(CC, DC);
        oC[DC] = lC || null
      })), oC
    }

    function zL(CC) {
      const DC = function(CC) {
          return CC ? 0 === CC.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === CC.search("https?://(.*)bing.com") ? "bing" : 0 === CC.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === CC.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(CC),
        lC = "yahoo" != DC ? "q" : "p",
        oC = {};
      if (!Sl(DC)) {
        oC.$search_engine = DC;
        const CC = pD ? JL(pD.referrer, lC) : "";
        CC.length && (oC.ph_keyword = CC)
      }
      return oC
    }

    function YL() {
      return navigator.language || navigator.userLanguage
    }

    function NL() {
      const CC = YL();
      return "string" == typeof CC ? CC.split("-")[0] : void 0
    }
    const pL = "$direct";

    function Cv() {
      return (null == pD ? void 0 : pD.referrer) || pL
    }

    function Dv(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const oC = CC ? [...HL, ...DC || []] : [],
        aC = lC ? ha(null == Cl ? void 0 : Cl.href) : null == Cl ? void 0 : Cl.href,
        PC = null == aC ? void 0 : aC.substring(0, 1e3);
      return {
        r: Cv().substring(0, 1e3),
        u: PC ? OL(PC, oC, mL) : void 0
      }
    }

    function lv(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var lC;
      const {
        r: oC,
        u: aC
      } = CC, PC = DC ? ha(aC) : aC, AC = {
        $referrer: oC,
        $referring_domain: null == oC ? void 0 : oC == pL ? pL : null === (lC = FL(oC)) || void 0 === lC ? void 0 : lC.host
      };
      if (PC) {
        AC.$current_url = PC;
        const CC = FL(PC);
        AC.$host = null == CC ? void 0 : CC.host, AC.$pathname = null == CC ? void 0 : CC.pathname;
        const DC = gL(PC);
        VA(AC, DC)
      }
      if (oC) {
        const CC = zL(oC);
        VA(AC, CC)
      }
      return AC
    }

    function ov() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (oC) {
        return
      }
    }
    const av = {
        flags: bC,
        surveys: KD
      },
      Pv = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      Av = CC => `${CC}_cookie_identity_change_pending`,
      Kv = CC => {
        let DC = "",
          lC = 0;
        for (const oC of CC) {
          const CC = encodeURIComponent(JSON.stringify(oC).slice(1, -1)).length;
          if (lC + CC > 1e3) break;
          DC += oC, lC += CC
        }
        return DC
      },
      Lv = "main",
      vv = [kC, KC, LC, XC, cC, bC, hC, rC],
      bv = CC => -1 !== vv.indexOf(CC),
      cv = [ZC, TC],
      hv = CC => -1 !== cv.indexOf(CC),
      kv = (CC, DC) => {
        try {
          return JSON.stringify(CC) === JSON.stringify(DC)
        } catch (PC) {
          return CC === DC
        }
      },
      Qv = CC => {
        if (!CC) return {};
        const DC = JSON.parse(CC);
        return xl(DC) ? DC : {}
      },
      rv = (CC, DC) => {
        OA(CC, ((lC, oC) => {
          const aC = dL(oC);
          aC && "event" !== aC.exposure || {}.hasOwnProperty.call(DC, oC) || delete CC[oC]
        }))
      };
    var yv = class {
      constructor(CC, DC) {
        let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !CC.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = CC, this._ownsSplitStorage = lC, this.props = {}, this._campaign_params_url = void 0, this._name = (CC => {
            let DC = "";
            return CC.token && (DC = CC.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), CC.persistence_name ? "ph_" + CC.persistence_name : "ph_" + DC + "_posthog"
          })(CC), this._disabled = CC.disable_persistence || !!DC, this.wr = this._buildStorage(CC), this._splitStorage = this._resolveSplitStorage(CC), this.load(oC), this._markLoadedCrossTabFeatureFlagChangesPending(), CC.debug && tA.info("Persistence loaded", CC.persistence, Ea({}, this.props)), this.update_config(CC, CC, DC), this.save(), zD) {
          const CC = () => this.flush();
          zA(zD, "beforeunload", CC, {
            capture: !1
          }), zA(zD, "pagehide", CC, {
            capture: !1
          }), this._onStorage = CC => {
            if (this._splitStorageEligible && (!CC.storageArea || CC.storageArea === (null == zD ? void 0 : zD.localStorage)) && CC.key)
              if (CC.key !== this._name) {
                if (this._splitStorage) {
                  const DC = ZL.find((DC => CC.key === this._groupEntryName(DC)));
                  DC && this._syncCrossTabFeatureFlagProperties(CC.key, DC)
                }
              } else this._syncCrossTabFeatureFlagProperties(CC.key, Lv)
          }, zA(zD, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(CC) {
        Object.entries(CC).forEach((CC => {
          let [DC, lC] = CC;
          const oC = this._pendingCrossTabFeatureFlagChanges.get(DC);
          if (!bv(DC) || !0 === oC) return;
          if (!0 === lC) return void this._setCrossTabFeatureFlagChangesPending(DC, !0);
          const aC = new Set(oC || []);
          lC.forEach((CC => aC.add(CC))), aC.size && this._setCrossTabFeatureFlagChangesPending(DC, aC)
        }))
      }
      onCrossTabFeatureFlagChange(CC) {
        return this._crossTabFeatureFlagHandlers.add(CC), () => this._crossTabFeatureFlagHandlers.delete(CC)
      }
      destroy() {
        this._onStorage && zD && (zD.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(CC, DC) {
        let lC, oC, aC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (oC = cK._get(CC), Sl(oC)) {
            const CC = this._slotWriteState(DC);
            return CC.storageValue = null, DC !== Lv && (CC.persisted = !1), !1
          }
          lC = Qv(oC)
        } catch (CC) {
          return !1
        }
        const PC = DC === Lv ? lC : cK._parse(this._name);
        if (PC && this._hasCrossTabFeatureFlagIdentityMismatch(PC)) return !1;
        const AC = this._mergeCrossTabFeatureFlagProperties(lC, DC, aC);
        return DC === Lv && this._splitStorage && !kv(this._partitionProps().main, lC) || this._rememberCrossTabStorageFingerprint(lC, DC, !0, oC), AC
      }
      _hasCrossTabFeatureFlagIdentityMismatch(CC) {
        const DC = this.props[wC],
          lC = CC[wC];
        return !wl(DC) && !wl(lC) && DC !== lC
      }
      _rememberCrossTabStorageFingerprint(CC, DC, lC, oC) {
        const aC = this._slotWriteState(DC);
        aC.storageValue = oC, DC !== Lv && (aC.persisted = lC);
        try {
          aC.fingerprint = this._entryFingerprint(CC, DC)
        } catch (CC) {
          aC.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(CC, DC, lC) {
        let oC = !1;
        return vv.forEach((lC => {
          var aC;
          const PC = null === (aC = dL(lC)) || void 0 === aC ? void 0 : aC.storageGroup;
          if (DC === Lv && this._splitStorage && PC || DC !== Lv && PC !== DC) return;
          const AC = lC in CC,
            KC = this._mergePendingCrossTabFeatureFlagChanges(lC, AC ? CC[lC] : void 0),
            LC = this._pendingCrossTabFeatureFlagChanges.has(lC) ? lC in this.props : AC;
          LC === lC in this.props && kv(KC, this.props[lC]) || (LC ? this._setProp(lC, KC, !1) : this._deleteProp(lC, !1), oC = !0)
        })), oC && lC && this._crossTabFeatureFlagHandlers.forEach((CC => CC())), oC
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const CC = cK._get(this._name),
            DC = this._slotWriteState(Lv);
          let lC, oC = !1,
            aC = !1;
          if (CC !== DC.storageValue)
            if (Sl(CC)) DC.storageValue = null;
            else {
              if (lC = Qv(CC), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(lC), this._crossTabFeatureFlagIdentityMismatch) return !1;
              aC = this._mergeCrossTabFeatureFlagProperties(lC, Lv, !1), !this._splitStorage || kv(this._partitionProps().main, lC) ? this._rememberCrossTabStorageFingerprint(lC, Lv, !0, CC) : DC.storageValue = CC, oC = !0
            } return this._splitStorage && ZL.forEach((CC => {
            const DC = cK._get(this._groupEntryName(CC)),
              PC = this._slotWriteState(CC),
              AC = lC || {},
              KC = oC && vv.some((DC => {
                var lC;
                return (null === (lC = dL(DC)) || void 0 === lC ? void 0 : lC.storageGroup) === CC && DC in AC
              }));
            if (DC === PC.storageValue && !KC) return;
            if (Sl(DC)) return PC.storageValue = null, PC.persisted = !1, void(KC && (aC = this._mergeCrossTabFeatureFlagProperties(AC, CC, !1) || aC));
            const LC = Qv(DC);
            aC = this._mergeCrossTabFeatureFlagProperties(LC, CC, !1) || aC, this._rememberCrossTabStorageFingerprint(LC, CC, !0, DC)
          })), aC
        } catch (oC) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(CC, DC) {
        this._pendingCrossTabFeatureFlagChanges.set(CC, DC);
        const lC = dL(CC);
        (null == lC ? void 0 : lC.volatile) || (this._slotWriteState((this._splitStorage ? null == lC ? void 0 : lC.storageGroup : void 0) || Lv).fingerprint = void 0, this._markGroupDirty(CC))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        vv.forEach((CC => this._pendingCrossTabFeatureFlagChanges.set(CC, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const CC = cK._get(this._name),
            DC = Qv(CC);
          this._slotWriteState(Lv).storageValue = CC, vv.forEach((CC => {
            var lC;
            const oC = this._splitStorage ? null === (lC = dL(CC)) || void 0 === lC ? void 0 : lC.storageGroup : void 0,
              aC = oC ? cK._get(this._groupEntryName(oC)) : null;
            if (oC) {
              const CC = this._slotWriteState(oC);
              CC.storageValue = aC, CC.persisted = !Sl(aC)
            }
            const PC = oC && !Sl(aC) ? Qv(aC) : DC;
            CC in this.props ? this._markPendingCrossTabFeatureFlagChanges(CC, PC[CC], this.props[CC]) : CC in PC && this._setCrossTabFeatureFlagChangesPending(CC, !0)
          }))
        } catch (oC) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(CC, DC) {
        const lC = this._pendingCrossTabFeatureFlagChanges.get(CC);
        if (!lC) return DC;
        if (!0 === lC) return this.props[CC];
        if ("$active_feature_flags" === CC) {
          const oC = new Set(Rl(DC) ? DC : []),
            aC = new Set(Rl(this.props[CC]) ? this.props[CC] : []);
          return lC.forEach((CC => aC.has(CC) ? oC.add(CC) : oC.delete(CC))), Array.from(oC)
        }
        const oC = xl(DC) ? Ea({}, DC) : {},
          aC = xl(this.props[CC]) ? this.props[CC] : {};
        return lC.forEach((CC => {
          CC in aC ? oC[CC] = aC[CC] : delete oC[CC]
        })), oC
      }
      _markPendingCrossTabFeatureFlagChanges(CC, DC, lC) {
        if (!bv(CC)) return;
        const oC = this._pendingCrossTabFeatureFlagChanges.get(CC);
        if (!0 === oC) return;
        let aC = DC;
        if (this._splitStorageEligible) try {
          var PC;
          const DC = this._splitStorage ? null === (PC = dL(CC)) || void 0 === PC ? void 0 : PC.storageGroup : void 0,
            lC = DC ? this._groupEntryName(DC) : this._name;
          aC = Qv(cK._get(lC))[CC]
        } catch (CC) {}
        const AC = new Set(oC || []);
        if ("$active_feature_flags" === CC) {
          if (!wl(DC) && !Rl(DC) || !wl(aC) && !Rl(aC) || !Rl(lC)) return void this._setCrossTabFeatureFlagChangesPending(CC, !0);
          const oC = new Set(DC || []),
            PC = new Set(aC || []),
            KC = new Set(lC);
          new Set([...oC, ...KC]).forEach((CC => {
            oC.has(CC) !== KC.has(CC) && AC.add(CC)
          })), AC.forEach((CC => {
            PC.has(CC) === KC.has(CC) && AC.delete(CC)
          }))
        } else {
          if (!xl(lC)) return void(kv(aC, lC) ? this._pendingCrossTabFeatureFlagChanges.delete(CC) : this._setCrossTabFeatureFlagChangesPending(CC, !0));
          {
            if (!wl(DC) && !xl(DC) || wl(DC) && nl(lC) && wl(aC)) return void this._setCrossTabFeatureFlagChangesPending(CC, !0);
            const oC = xl(DC) ? DC : {},
              PC = xl(aC) ? aC : {};
            new Set([...Object.keys(oC), ...Object.keys(lC)]).forEach((CC => {
              CC in oC == CC in lC && kv(oC[CC], lC[CC]) || AC.add(CC)
            })), AC.forEach((CC => {
              CC in PC == CC in lC && kv(PC[CC], lC[CC]) && AC.delete(CC)
            }))
          }
        }
        AC.size ? this._setCrossTabFeatureFlagChangesPending(CC, AC) : this._pendingCrossTabFeatureFlagChanges.delete(CC)
      }
      _saveDebounceMs() {
        var CC;
        const DC = null === (CC = this._config) || void 0 === CC ? void 0 : CC.persistence_save_debounce_ms;
        return sl(DC) && DC > 0 ? DC : 0
      }
      _rememberCurrentCookieProperties(CC) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (CC) try {
            const DC = iK(CC, this._config.cookie_persisted_properties || []),
              lC = RK(DC, this._config.cookie_persisted_properties || []),
              oC = JSON.stringify(DC) + "|" + JSON.stringify(lC),
              aC = vK._get(this._name) || void 0;
            aC && xK(this._name, aC) === oC && (this._lastSeenCookiePropertiesFingerprint = oC, this._lastSeenMainCookieValue = aC)
          } catch (CC) {} else try {
            const CC = vK._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = CC ? xK(this._name, CC) : void 0, this._lastSeenMainCookieValue = CC
          } catch (CC) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(CC) {
        let DC, lC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !lC || this._cookieSyncSuppressed || !CC.cookieWinsOnConflict || "localstorage+cookie" !== CC.persistence.toLowerCase()) return !1;
        try {
          DC = vK._get(this._name) || void 0
        } catch (CC) {}
        if (!DC || DC === this._lastSeenMainCookieValue) return !1;
        const oC = xK(this._name, DC);
        let aC;
        try {
          aC = yK(JSON.parse(DC))
        } catch (CC) {
          return !1
        }
        if ((vK._get(this._name) || void 0) !== DC) return !1;
        this._lastSeenCookiePropertiesFingerprint = oC, this._lastSeenMainCookieValue = DC;
        const PC = EK(this._name, DC),
          AC = [...kK, ...PC.properties],
          hC = {};
        if (Object.keys(aC).forEach((CC => {
            const DC = aC[CC];
            (wl(DC) || Sl(DC) || "" === DC || "$user_state" === CC && "anonymous" !== DC && "identified" !== DC) && (hC[CC] = !0, delete aC[CC])
          })), nl(aC)) return !1;
        const iC = "distinct_id" in aC || "anonymous" === aC.$user_state || "identified" === aC.$user_state,
          RC = this.props,
          EC = RC[wC],
          xC = RC[XD],
          nC = VA({}, RC);
        [...kK, ...CC.cookie_persisted_properties || []].forEach((CC => {
          if (-1 !== AC.indexOf(CC) && !(CC in aC) && !hC[CC] && (iC || "distinct_id" !== CC && "$user_state" !== CC)) {
            const DC = nC[CC];
            (PC.isValid || -1 === kK.indexOf(CC) || !1 !== DC && 0 !== DC) && delete nC[CC]
          }
        })), this.props = VA(nC, aC), vv.forEach((CC => {
          const DC = CC in this.props;
          CC in RC === DC && kv(RC[CC], this.props[CC]) || (DC ? this._markPendingCrossTabFeatureFlagChanges(CC, RC[CC], this.props[CC]) : this._setCrossTabFeatureFlagChangesPending(CC, !0))
        })), !iC || "$user_state" in aC || "$user_state" in this.props || this._setProp(XD, OD);
        const uC = this.props[wC],
          jC = this.props[XD];
        return !iC || uC === EC && jC === xC || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, jK._set(Av(this._name), !0), this._deleteProp(rC), this._deleteProp(KC), this._deleteProp(kC), this._deleteProp(LC), this._deleteProp(XC), this._deleteProp(cC), this._deleteProp(bC), this._deleteProp(vC), this._deleteProp(yC), "anonymous" !== jC || "identified" !== xC && "anonymous" !== aC.$user_state && (wl(EC) || uC === EC) || (rv(this.props, aC), this._deleteProp(QC)), "identified" === jC ? this.props.$user_id = uC : delete this.props.$user_id, this._deleteProp(SC)), !0
      }
      consumeCookieIdentityChange() {
        const CC = Av(this._name),
          DC = this._cookieIdentityChangePending || !!jK._get(CC);
        return this._cookieIdentityChangePending = !1, DC && jK._remove(CC), DC
      }
      _beginCookieSyncSuppression() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !CC || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (wl(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[Lv], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          CC ? this._publishSuppressedCookieSnapshot() : wl(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(CC) {
        -1 === Pv.indexOf(CC.persistence.toLowerCase()) && (tA.critical("Unknown persistence type " + CC.persistence + "; falling back to localStorage+cookie"), CC.persistence = "localStorage+cookie");
        const DC = function() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const oC = [...kK, ...CC];
          return Ea(Ea({}, cK), {}, {
            _parse(CC) {
              try {
                let PC, AC = {};
                try {
                  PC = vK._get(CC) || void 0, AC = PC ? yK(JSON.parse(PC)) : {}
                } catch (CC) {}
                const KC = JSON.parse(cK._get(CC) || "{}");
                let LC;
                if (DC) {
                  const DC = EK(CC, PC),
                    lC = [...kK, ...DC.properties],
                    vC = {};
                  Object.keys(AC).forEach((CC => {
                    const DC = AC[CC];
                    Sl(DC) || "" === DC || "$user_state" === CC && "anonymous" !== DC && "identified" !== DC || (vC[CC] = DC)
                  }));
                  const bC = "distinct_id" in vC || "anonymous" === vC.$user_state || "identified" === vC.$user_state;
                  if (Object.keys(vC).length > 0) {
                    var aC;
                    const CC = KC[wC],
                      PC = null !== (aC = KC.$user_state) && void 0 !== aC ? aC : OD;
                    oC.forEach((CC => {
                      if (-1 !== lC.indexOf(CC) && !(CC in AC) && (bC || "distinct_id" !== CC && "$user_state" !== CC)) {
                        const lC = KC[CC];
                        (DC.isValid || -1 === kK.indexOf(CC) || !1 !== lC && 0 !== lC) && delete KC[CC]
                      }
                    })), !bC || "$user_state" in AC || "$user_state" in KC || (KC[XD] = OD), !bC || ("distinct_id" in vC ? vC[wC] : KC[wC]) === CC && ("$user_state" in vC ? vC[XD] : KC[XD]) === PC || (hK.forEach((CC => delete KC[CC])), "identified" === vC.$user_state && "distinct_id" in vC ? KC.$user_id = vC[wC] : delete KC.$user_id, "identified" !== vC.$user_state && (delete KC[PD], delete KC[QC]), delete KC.__alias)
                  }
                  LC = VA(KC, vC)
                } else LC = VA(AC, KC);
                return lC() || cK._set(CC, LC), LC
              } catch (CC) {}
              return null
            },
            _set(lC, oC, aC, PC, AC, KC) {
              const LC = cK._set(lC, oC, void 0, void 0, KC);
              try {
                const vC = iK(oC, CC);
                if (Object.keys(vC).length) {
                  if (DC) {
                    const DC = QK(lC),
                      bC = RK(vC, CC);
                    if (vK._set(DC, bC, aC, PC, AC, KC), vK._get(DC) !== JSON.stringify(bC)) {
                      vK._remove(DC, PC);
                      const CC = iK(oC);
                      return vK._set(lC, CC, aC, PC, AC, KC), LC
                    }
                  }
                  vK._set(lC, vC, aC, PC, AC, KC)
                }
              } catch (CC) {
                cK._error(CC)
              }
              return LC
            },
            _remove(CC, DC) {
              try {
                null == zD || zD.localStorage.removeItem(CC), vK._remove(CC, DC), vK._remove(QK(CC), DC)
              } catch (CC) {
                cK._error(CC)
              }
            }
          })
        }(CC.cookie_persisted_properties || [], CC.cookieWinsOnConflict, (() => !!this._disabled));
        let lC, oC = !1,
          aC = !1;
        const PC = CC.persistence.toLowerCase();
        return "localstorage" === PC && cK._is_supported() ? (lC = cK, aC = !0) : "localstorage+cookie" === PC && DC._is_supported() ? (lC = DC, aC = !0, oC = !0) : "sessionstorage" === PC && jK._is_supported() ? lC = jK : "memory" === PC ? lC = wK : "cookie" === PC && vK._is_supported() ? (lC = vK, oC = !0) : DC._is_supported() ? (lC = DC, aC = !0, oC = !0) : vK._is_supported() ? (lC = vK, oC = !0) : lC = wK, this._splitStorageEligible = aC, this._storesIdentityInCookie = oC, lC
      }
      _groupEntryName(CC) {
        return `${this._name}__${CC}`
      }
      _resolveSplitStorage(CC) {
        return this._splitStorageEligible && !!CC.split_storage
      }
      properties() {
        const CC = {};
        return OA(this.props, ((DC, lC) => {
          const oC = dL(lC);
          if (!oC || "event" === oC.exposure) {
            var aC;
            if (null == oC || null === (aC = oC.shouldSkipFromEventProperties) || void 0 === aC ? void 0 : aC.call(oC, DC)) return;
            CC[lC] = DC
          }
        })), CC
      }
      load() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !CC) return;
        const DC = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          lC = DC ? cK._parse(this._name) : null;
        let oC = {};
        if (DC) try {
          oC = yK(vK._parse(this._name)), OA(oC, ((CC, DC) => {
            (wl(CC) || Sl(CC) || "" === CC) && delete oC[DC]
          }))
        } catch (CC) {}
        const aC = this.wr._parse(this._name);
        if (aC && (this.props = VA({}, aC)), this._splitStorage && this._loadGroupEntries(), DC && aC) {
          var PC, AC;
          const CC = null == lC ? void 0 : lC[wC],
            DC = null !== (PC = null == lC ? void 0 : lC.$user_state) && void 0 !== PC ? PC : OD,
            KC = aC[wC],
            LC = null !== (AC = aC.$user_state) && void 0 !== AC ? AC : OD;
          if (KC !== CC || LC !== DC) {
            this._cookieIdentityChangePending = !0, this._disabled || jK._set(Av(this._name), !0);
            const lC = VA({}, this.props);
            hK.forEach((CC => delete lC[CC])), "anonymous" !== LC || "identified" !== DC && "anonymous" !== oC.$user_state && (wl(CC) || KC === CC) || (rv(lC, oC), delete lC[QC]), this.props = lC;
            const aC = new Set;
            hK.forEach((CC => {
              var DC;
              const lC = null === (DC = dL(CC)) || void 0 === DC ? void 0 : DC.storageGroup;
              lC && aC.add(lC)
            })), aC.forEach((CC => {
              if (this._disabled) return;
              const DC = {};
              OA(this.props, ((lC, oC) => {
                var aC;
                (null === (aC = dL(oC)) || void 0 === aC ? void 0 : aC.storageGroup) === CC && (DC[oC] = lC)
              })), nl(DC) ? (cK._remove(this._groupEntryName(CC)), this._slotState[CC] = {}) : cK._set(this._groupEntryName(CC), DC) && (this._slotState[CC] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(DC, CC)
              })
            }))
          }
        }
        jK._get(Av(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const CC of ZL) {
          const DC = cK._parse(this._groupEntryName(CC));
          if (DC && !nl(DC)) {
            const lC = this._slotWriteState(CC);
            lC.persisted = !0, this._mainCarriesGroupKey(CC) || (lC.fingerprint = this._entryFingerprint(DC, CC)), this._groupEntryIsStale(CC, DC) || VA(this.props, DC)
          }
        }
      }
      _mainCarriesGroupKey(CC) {
        return Object.keys(this.props).some((DC => {
          var lC;
          return (null === (lC = dL(DC)) || void 0 === lC ? void 0 : lC.storageGroup) === CC
        }))
      }
      _groupEntryIsStale(CC, DC) {
        const lC = av[CC];
        if (!lC) return !1;
        const oC = DC[lC],
          aC = this.props[lC];
        return sl(oC) && sl(aC) && aC > oC
      }
      refreshKey(CC) {
        var DC;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(CC)) return;
        const lC = this._splitStorage ? null === (DC = dL(CC)) || void 0 === DC ? void 0 : DC.storageGroup : void 0,
          oC = lC ? cK._parse(this._groupEntryName(lC)) : this.wr._parse(this._name);
        if (oC && CC in oC) this._setProp(CC, oC[CC], !1);
        else {
          if (lC) {
            const DC = this.wr._parse(this._name);
            if (DC && CC in DC) return void this._setProp(CC, DC[CC], !1)
          }
          this._deleteProp(CC, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const CC = this._saveDebounceMs();
        CC > 0 ? wl(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), CC)) : this._writeNow()
      }
      flush() {
        wl(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !CC) return;
        CC || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || cv.forEach((CC => this.refreshKey(CC))));
        const DC = !CC && !this._storageMigrationInProgress;
        DC || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const lC = !!DC && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && tA.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(lC && this._crossTabFeatureFlagHandlers.forEach((CC => CC())));
        const oC = this._writeEntry(this.wr, this._name, this.props, Lv);
        "written" === oC && this._rememberCurrentCookieProperties(this.props), "failed" !== oC && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), lC && this._crossTabFeatureFlagHandlers.forEach((CC => CC()))
      }
      _writeNowSplit() {
        const {
          main: CC,
          groups: DC
        } = this._partitionProps(), lC = this._writeEntry(this.wr, this._name, CC, Lv);
        "written" === lC && this._rememberCurrentCookieProperties(CC), "failed" !== lC && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), vv.forEach((CC => {
          var DC;
          (null === (DC = dL(CC)) || void 0 === DC ? void 0 : DC.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(CC)
        })));
        for (const aC of ZL) {
          var oC;
          const CC = DC[aC];
          if (nl(CC) && !(null === (oC = this._slotState[aC]) || void 0 === oC ? void 0 : oC.persisted)) {
            vv.forEach((CC => {
              var DC;
              (null === (DC = dL(CC)) || void 0 === DC ? void 0 : DC.storageGroup) === aC && this._pendingCrossTabFeatureFlagChanges.delete(CC)
            }));
            continue
          }
          const lC = this._writeEntry(cK, this._groupEntryName(aC), CC, aC);
          "failed" !== lC && vv.forEach((CC => {
            const DC = dL(CC);
            (null == DC ? void 0 : DC.storageGroup) !== aC || "written" !== lC && DC.volatile || this._pendingCrossTabFeatureFlagChanges.delete(CC)
          }))
        }
      }
      _partitionProps() {
        const CC = {},
          DC = {
            flags: {},
            surveys: {}
          };
        return OA(this.props, ((lC, oC) => {
          var aC;
          const PC = null === (aC = dL(oC)) || void 0 === aC ? void 0 : aC.storageGroup;
          PC ? DC[PC][oC] = lC : CC[oC] = lC
        })), {
          main: CC,
          groups: DC
        }
      }
      _entryFingerprint(CC, DC) {
        if (DC === Lv) return JSON.stringify(CC) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const lC = {};
        return OA(CC, ((CC, DC) => {
          var oC;
          lC[DC] = (null === (oC = dL(DC)) || void 0 === oC ? void 0 : oC.volatile) ? "__volatile__" : CC
        })), JSON.stringify(lC)
      }
      _writeEntry(CC, DC, lC, oC) {
        const aC = this._slotWriteState(oC);
        if (oC !== Lv && !aC.HQ && !wl(aC.fingerprint)) return "skipped";
        let PC;
        try {
          if (PC = this._entryFingerprint(lC, oC), PC === aC.fingerprint) return aC.HQ = !1, "skipped"
        } catch (CC) {
          PC = void 0
        }
        return CC._set(DC, lC, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (aC.HQ = !1, oC !== Lv && (aC.persisted = !0), wl(PC) || (aC.fingerprint = PC), this._splitStorageEligible && (aC.storageValue = cK._get(DC)), "written") : (this._config.debug && tA.warn(`failed to persist storage entry "${DC}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: CC = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), wl(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.wr._remove(this._name, !1), this.wr._remove(this._name, !0), !CC && this._ownsSplitStorage)
          for (const DC of ZL) cK._remove(this._groupEntryName(DC));
        CC ? delete this._slotState[Lv] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(CC, DC, lC) {
        if (xl(CC)) {
          this.syncCookieProperties(), wl(DC) && (DC = "None"), this._expire_days = wl(lC) ? this._default_expiry : lC;
          let oC = !1;
          if (OA(CC, ((CC, lC) => {
              this.props.hasOwnProperty(lC) && this.props[lC] !== DC || (this._setProp(lC, CC), oC = !0)
            })), oC) return this.save(), !0
        }
        return !1
      }
      register(CC, DC) {
        if (xl(CC)) {
          this.syncCookieProperties(), this._expire_days = wl(DC) ? this._default_expiry : DC;
          let lC = !1;
          if (OA(CC, ((DC, oC) => {
              CC.hasOwnProperty(oC) && (this.props[oC] !== DC || xl(DC) || Rl(DC)) && (this._setProp(oC, DC), lC = !0)
            })), lC) return this.save(), !0
        }
        return !1
      }
      unregister(CC) {
        this.syncCookieProperties();
        const DC = "string" == typeof CC ? [CC] : CC;
        let lC = !1;
        for (const oC of DC) oC in this.props && (this._deleteProp(oC), lC = !0);
        lC && this.save()
      }
      update_campaign_params() {
        const CC = null == pD ? void 0 : pD.URL;
        if (CC === this._campaign_params_url) return;
        const DC = GL(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          lC = !nl(mA(DC));
        return lC && this.register(DC), this._campaign_params_url = CC, lC ? DC : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const CC = null == pD ? void 0 : pD.referrer;
          return CC ? zL(CC) : {}
        }())
      }
      update_referrer_info() {
        var CC;
        this.register_once({
          $referrer: Cv(),
          $referring_domain: (null == pD ? void 0 : pD.referrer) && (null === (CC = FL(pD.referrer)) || void 0 === CC ? void 0 : CC.host) || pL
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const CC = Dv(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [wD]: this._storesIdentityInCookie ? {
            r: Kv(CC.r),
            u: CC.u ? Kv(CC.u) : void 0
          } : CC
        }, void 0)
      }
      get_initial_props() {
        const CC = {};
        OA([nD, xD], (DC => {
          const lC = this.props[DC];
          lC && OA(lC, (function(DC, lC) {
            CC["$initial_" + Ql(lC)] = DC
          }))
        }));
        const DC = this.props[wD];
        if (DC) {
          const lC = function(CC) {
            const DC = lv(CC, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              lC = {};
            return OA(DC, (function(CC, DC) {
              lC[`$initial_${Ql(DC)}`] = CC
            })), lC
          }(DC, this._config.disable_capture_url_hashes);
          VA(CC, lC)
        }
        return CC
      }
      safe_merge(CC) {
        return OA(this.props, (function(DC, lC) {
          lC in CC || (CC[lC] = DC)
        })), CC
      }
      update_config(CC, DC, lC) {
        const oC = CC.persistence !== DC.persistence,
          aC = !((CC, DC) => {
            if (CC.length !== DC.length) return !1;
            const lC = [...CC].sort(),
              oC = [...DC].sort();
            return lC.every(((CC, DC) => CC === oC[DC]))
          })(CC.cookie_persisted_properties || [], DC.cookie_persisted_properties || []),
          PC = oC || aC,
          AC = CC.cookieWinsOnConflict !== DC.cookieWinsOnConflict,
          KC = CC.disable_persistence || !!lC,
          LC = !!this._disabled && !KC;
        KC || this._syncCookieProperties(DC, LC), this._config = CC, !KC && (oC || aC || AC) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(Ea(Ea({}, CC), {}, {
          cookie_persisted_properties: DC.cookie_persisted_properties
        }), LC));
        const vC = PC || AC ? this._buildStorage(CC) : this.wr;
        this._truncateExistingPersonInfoForCookie();
        const bC = this._resolveSplitStorage(CC),
          cC = PC || bC !== this._splitStorage,
          hC = !KC && (cC || CC.cross_subdomain_cookie !== this._cross_subdomain || CC.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(LC);
        this._storageMigrationInProgress = cC;
        try {
          if (this._default_expiry = this._expire_days = CC.cookie_expiration, this.set_disabled(KC), this.set_cross_subdomain(CC.cross_subdomain_cookie), this.set_secure(CC.secure_cookie), cC) {
            const CC = this.props;
            this.clear(), this.wr = vC, this._splitStorage = bC, this.props = CC, this.save()
          } else AC && (this.wr = vC, KC || (delete this._slotState[Lv], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, hC && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const CC = this.props[wD];
        if (!this._storesIdentityInCookie || !xl(CC) || "string" != typeof CC.r) return;
        const DC = Kv(CC.r),
          lC = "string" == typeof CC.u ? Kv(CC.u) : CC.u;
        DC === CC.r && lC === CC.u || this._setProp(wD, Ea(Ea({}, CC), {}, {
          r: DC,
          u: lC
        }))
      }
      set_disabled(CC) {
        this._disabled = CC, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(CC) {
        CC !== this._cross_subdomain && (this._cross_subdomain = CC, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(CC) {
        CC !== this._secure && (this._secure = CC, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(CC, DC) {
        const lC = this.props.__timers || {};
        lC[CC] = DC, this._setProp(dC, lC), this.save()
      }
      remove_event_timer(CC) {
        const DC = this.props.__timers || {},
          lC = DC[CC];
        return wl(lC) || (delete DC[CC], this._setProp(dC, DC), this.save()), lC
      }
      get_property(CC) {
        return this.props[CC]
      }
      set_property(CC, DC) {
        this._setProp(CC, DC), this.save()
      }
      _setProp(CC, DC) {
        let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var oC;
        const aC = this.props[CC];
        this.props[CC] = DC, lC && ("distinct_id" !== CC && "$user_state" !== CC || aC === DC || (this._localIdentityChangePending = !0), hv(CC) && !kv(aC, DC) && this._metaIdentifierChangePending.add(CC), this._markPendingCrossTabFeatureFlagChanges(CC, aC, DC), (null === (oC = dL(CC)) || void 0 === oC ? void 0 : oC.volatile) || this._markGroupDirty(CC))
      }
      _deleteProp(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[CC], DC && (bv(CC) && this._setCrossTabFeatureFlagChangesPending(CC, !0), hv(CC) && this._metaIdentifierChangePending.add(CC), this._markGroupDirty(CC))
      }
      _markGroupDirty(CC) {
        var DC;
        const lC = null === (DC = dL(CC)) || void 0 === DC ? void 0 : DC.storageGroup;
        lC && (this._slotWriteState(lC).HQ = !0)
      }
      _slotWriteState(CC) {
        return this._slotState[CC] || (this._slotState[CC] = {})
      }
    };
    const iv = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      Xv = "events",
      Rv = "cancelEvents",
      Ev = "popover",
      xv = "api",
      nv = "widget",
      wv = "survey shown",
      uv = "survey dismissed",
      jv = "survey sent",
      Sv = "$survey_id",
      Bv = "$survey_iteration",
      sv = "$survey_last_seen_date",
      Zv = "popover",
      Uv = "inline";

    function Tv(CC) {
      let DC = !0;
      return {
        dispose() {
          if (DC) {
            DC = !1;
            const lC = CC();
            lC && El(lC.then) && lC.then(void 0, (() => {}))
          }
        }
      }
    }
    const dv = "product tour shown",
      Mv = "$product_tour_last_seen_date",
      Iv = "$product_tour_type",
      ev = FA("[RateLimiter]");
    var qv = class {
      constructor(CC) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = CC => {
          const DC = CC.text;
          if (DC && DC.length) try {
            (JSON.parse(DC).quota_limited || []).forEach((CC => {
              ev.info(`${CC||"events"} is quota limited.`), this.serverLimits[CC] = (new Date).getTime() + 6e4
            }))
          } catch (CC) {
            return void ev.warn(`could not rate limit - continuing. Error: "${null==CC?void 0:CC.message}"`, {
              text: DC
            })
          }
        }, this.instance = CC, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var CC;
        return (null === (CC = this.instance.config.rate_limiting) || void 0 === CC ? void 0 : CC.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var CC;
        return Math.max((null === (CC = this.instance.config.rate_limiting) || void 0 === CC ? void 0 : CC.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var DC, lC, oC;
        const {
          captureEventsBurstLimit: aC,
          captureEventsPerSecond: PC
        } = this, AC = (new Date).getTime(), KC = null !== (DC = null === (lC = this.instance.persistence) || void 0 === lC ? void 0 : lC.get_property("$capture_rate_limit")) && void 0 !== DC ? DC : {
          tokens: aC,
          last: AC
        };
        KC.tokens += (AC - KC.last) / 1e3 * PC, KC.last = AC, KC.tokens > aC && (KC.tokens = aC);
        const LC = 1 > KC.tokens;
        if (LC || CC || (KC.tokens = Math.max(0, KC.tokens - 1)), LC && !CC) {
          const CC = (sl(KC.dropped) ? KC.dropped : 0) + 1;
          KC.dropped = CC, !this.lastEventRateLimited && this._captureWarning(CC) && (KC.dropped = 0)
        }
        return this.lastEventRateLimited = LC, null === (oC = this.instance.persistence) || void 0 === oC || oC.set_property("$capture_rate_limit", KC), {
          isRateLimited: LC,
          remainingTokens: KC.tokens
        }
      }
      _isPropertyAllowed(CC) {
        const DC = this.instance.config.property_denylist;
        return !Rl(DC) || !DC.includes(CC)
      }
      _triggeringPage() {
        var CC;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == Cl ? void 0 : Cl.pathname)) return `${null!==(CC=Cl.origin)&&void 0!==CC?CC:""}${Cl.pathname}`
      }
      _captureWarning(CC) {
        var DC, lC;
        const {
          captureEventsBurstLimit: oC,
          captureEventsPerSecond: aC
        } = this, PC = this._triggeringPage(), AC = this._isPropertyAllowed("$session_id") ? null === (DC = (lC = this.instance).get_session_id) || void 0 === DC ? void 0 : DC.call(lC) : void 0, KC = [`${CC} event(s) dropped since the last warning`, PC ? `triggered on ${PC}` : void 0, AC ? `session ${AC}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${KC}. Config is set to ${aC} events per second and ${oC} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(CC) {
        const DC = this.serverLimits[CC || "events"] || !1;
        return !1 !== DC && (new Date).getTime() < DC
      }
    };
    const tv = FA("[RemoteConfig]");
    var Fv = class {
      constructor(CC) {
        this._instance = CC
      }
      get remoteConfig() {
        var CC;
        return null === (CC = Kl._POSTHOG_REMOTE_CONFIG) || void 0 === CC || null === (CC = CC[this._instance.config.token]) || void 0 === CC ? void 0 : CC.config
      }
      _loadRemoteConfigJs(CC) {
        var DC, lC, oC;
        (null === (DC = Kl.__PosthogExtensions__) || void 0 === DC ? void 0 : DC.loadExternalDependency) ? null === (lC = Kl.__PosthogExtensions__) || void 0 === lC || null === (oC = lC.loadExternalDependency) || void 0 === oC || oC.call(lC, this._instance, "remote-config", (() => CC(this.remoteConfig))): CC()
      }
      _loadRemoteConfigJSON(CC) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: CC
        })
      }
      load() {
        try {
          if (this.remoteConfig) return tv.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void tv.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((CC => {
            if (!CC) return tv.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((CC => {
              this._onRemoteConfig(CC.json, CC)
            }));
            this._onRemoteConfig(CC)
          }))
        } catch (oC) {
          tv.error("Error loading remote config", oC), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(CC, DC) {
        !CC && DC && (0 === DC.statusCode ? DC.error || tv.warn("Failed to fetch remote config from PostHog.") : tv.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(CC ? {
            ok: !0,
            config: CC
          } : {
            ok: !1
          })
        } catch (CC) {
          tv.error("Error applying remote config", CC)
        }
        if (!1 !== (null == CC ? void 0 : CC.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var lC;
          null === (lC = this._instance.featureFlags) || void 0 === lC || lC.ensureFlagsLoaded()
        } catch (CC) {
          tv.error("Error loading feature flags", CC)
        }
      }
    };
    var Jv = Uint8Array,
      Ov = Uint16Array,
      Vv = Uint32Array,
      Hv = new Jv([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      Wv = new Jv([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      mv = new Jv([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      fv = function(CC, DC) {
        for (var lC = new Ov(31), oC = 0; 31 > oC; ++oC) lC[oC] = DC += 1 << CC[oC - 1];
        var aC = new Vv(lC[30]);
        for (oC = 1; 30 > oC; ++oC)
          for (var PC = lC[oC]; lC[oC + 1] > PC; ++PC) aC[PC] = PC - lC[oC] << 5 | oC;
        return [lC, aC]
      },
      Gv = fv(Hv, 2),
      gv = Gv[1];
    Gv[0][28] = 258, gv[258] = 28;
    for (var zv = fv(Wv, 0)[1], Yv = new Ov(32768), Nv = 0; 32768 > Nv; ++Nv) {
      var pv = (43690 & Nv) >>> 1 | (21845 & Nv) << 1;
      Yv[Nv] = ((65280 & (pv = (61680 & (pv = (52428 & pv) >>> 2 | (13107 & pv) << 2)) >>> 4 | (3855 & pv) << 4)) >>> 8 | (255 & pv) << 8) >>> 1
    }
    var Cb = function(CC, DC, lC) {
        for (var oC = CC.length, aC = 0, PC = new Ov(DC); oC > aC; ++aC) ++PC[CC[aC] - 1];
        var AC, KC = new Ov(DC);
        for (aC = 0; DC > aC; ++aC) KC[aC] = KC[aC - 1] + PC[aC - 1] << 1;
        if (lC) {
          AC = new Ov(1 << DC);
          var LC = 15 - DC;
          for (aC = 0; oC > aC; ++aC)
            if (CC[aC])
              for (var vC = aC << 4 | CC[aC], bC = DC - CC[aC], cC = KC[CC[aC] - 1]++ << bC, hC = cC | (1 << bC) - 1; hC >= cC; ++cC) AC[Yv[cC] >>> LC] = vC
        } else
          for (AC = new Ov(oC), aC = 0; oC > aC; ++aC) AC[aC] = Yv[KC[CC[aC] - 1]++] >>> 15 - CC[aC];
        return AC
      },
      Db = new Jv(288);
    for (Nv = 0; 144 > Nv; ++Nv) Db[Nv] = 8;
    for (Nv = 144; 256 > Nv; ++Nv) Db[Nv] = 9;
    for (Nv = 256; 280 > Nv; ++Nv) Db[Nv] = 7;
    for (Nv = 280; 288 > Nv; ++Nv) Db[Nv] = 8;
    var lb = new Jv(32);
    for (Nv = 0; 32 > Nv; ++Nv) lb[Nv] = 5;
    var ob = Cb(Db, 9, 0),
      ab = Cb(lb, 5, 0),
      Pb = function(CC) {
        return (CC / 8 | 0) + (7 & CC && 1)
      },
      Ab = function(CC, DC, lC) {
        (null == DC || 0 > DC) && (DC = 0), (null == lC || lC > CC.length) && (lC = CC.length);
        var oC = new(CC instanceof Ov ? Ov : CC instanceof Vv ? Vv : Jv)(lC - DC);
        return oC.set(CC.subarray(DC, lC)), oC
      },
      Kb = function(CC, DC, lC) {
        var oC = DC / 8 | 0;
        CC[oC] |= lC <<= 7 & DC, CC[oC + 1] |= lC >>> 8
      },
      Lb = function(CC, DC, lC) {
        var oC = DC / 8 | 0;
        CC[oC] |= lC <<= 7 & DC, CC[oC + 1] |= lC >>> 8, CC[oC + 2] |= lC >>> 16
      },
      vb = function(CC, DC) {
        for (var lC = [], oC = 0; CC.length > oC; ++oC) CC[oC] && lC.push({
          s: oC,
          f: CC[oC]
        });
        var aC = lC.length,
          PC = lC.slice();
        if (!aC) return [new Jv(0), 0];
        if (1 == aC) {
          var AC = new Jv(lC[0].s + 1);
          return AC[lC[0].s] = 1, [AC, 1]
        }
        lC.sort((function(CC, DC) {
          return CC.f - DC.f
        })), lC.push({
          s: -1,
          f: 25001
        });
        var KC = lC[0],
          LC = lC[1],
          vC = 0,
          bC = 1,
          cC = 2;
        for (lC[0] = {
            s: -1,
            f: KC.f + LC.f,
            l: KC,
            r: LC
          }; bC != aC - 1;) KC = lC[lC[cC].f > lC[vC].f ? vC++ : cC++], LC = lC[vC != bC && lC[cC].f > lC[vC].f ? vC++ : cC++], lC[bC++] = {
          s: -1,
          f: KC.f + LC.f,
          l: KC,
          r: LC
        };
        var hC = PC[0].s;
        for (oC = 1; aC > oC; ++oC) PC[oC].s > hC && (hC = PC[oC].s);
        var kC = new Ov(hC + 1),
          QC = bb(lC[bC - 1], kC, 0);
        if (QC > DC) {
          oC = 0;
          var rC = 0,
            yC = QC - DC,
            iC = 1 << yC;
          for (PC.sort((function(CC, DC) {
              return kC[DC.s] - kC[CC.s] || CC.f - DC.f
            })); aC > oC; ++oC) {
            var XC = PC[oC].s;
            if (DC >= kC[XC]) break;
            rC += iC - (1 << QC - kC[XC]), kC[XC] = DC
          }
          for (rC >>>= yC; rC > 0;) {
            var RC = PC[oC].s;
            DC > kC[RC] ? rC -= 1 << DC - kC[RC]++ - 1 : ++oC
          }
          for (; oC >= 0 && rC; --oC) {
            var EC = PC[oC].s;
            kC[EC] == DC && (--kC[EC], ++rC)
          }
          QC = DC
        }
        return [new Jv(kC), QC]
      },
      bb = function(CC, DC, lC) {
        return -1 == CC.s ? Math.max(bb(CC.l, DC, lC + 1), bb(CC.r, DC, lC + 1)) : DC[CC.s] = lC
      },
      cb = function(CC) {
        for (var DC = CC.length; DC && !CC[--DC];);
        for (var lC = new Ov(++DC), oC = 0, aC = CC[0], PC = 1, AC = function(CC) {
            lC[oC++] = CC
          }, KC = 1; DC >= KC; ++KC)
          if (CC[KC] == aC && KC != DC) ++PC;
          else {
            if (!aC && PC > 2) {
              for (; PC > 138; PC -= 138) AC(32754);
              PC > 2 && (AC(PC > 10 ? PC - 11 << 5 | 28690 : PC - 3 << 5 | 12305), PC = 0)
            } else if (PC > 3) {
              for (AC(aC), --PC; PC > 6; PC -= 6) AC(8304);
              PC > 2 && (AC(PC - 3 << 5 | 8208), PC = 0)
            }
            for (; PC--;) AC(aC);
            PC = 1, aC = CC[KC]
          } return [lC.subarray(0, oC), DC]
      },
      hb = function(CC, DC) {
        for (var lC = 0, oC = 0; DC.length > oC; ++oC) lC += CC[oC] * DC[oC];
        return lC
      },
      kb = function(CC, DC, lC) {
        var oC = lC.length,
          aC = Pb(DC + 2);
        CC[aC] = 255 & oC, CC[aC + 1] = oC >>> 8, CC[aC + 2] = 255 ^ CC[aC], CC[aC + 3] = 255 ^ CC[aC + 1];
        for (var PC = 0; oC > PC; ++PC) CC[aC + PC + 4] = lC[PC];
        return 8 * (aC + 4 + oC)
      },
      Qb = function(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC, bC) {
        Kb(DC, bC++, lC), ++aC[256];
        for (var cC = vb(aC, 15), hC = cC[0], kC = cC[1], QC = vb(PC, 15), rC = QC[0], yC = QC[1], iC = cb(hC), XC = iC[0], RC = iC[1], EC = cb(rC), xC = EC[0], nC = EC[1], wC = new Ov(19), uC = 0; XC.length > uC; ++uC) wC[31 & XC[uC]]++;
        for (uC = 0; xC.length > uC; ++uC) wC[31 & xC[uC]]++;
        for (var jC = vb(wC, 7), SC = jC[0], BC = jC[1], sC = 19; sC > 4 && !SC[mv[sC - 1]]; --sC);
        var ZC, UC, TC, dC, MC = vC + 5 << 3,
          IC = hb(aC, Db) + hb(PC, lb) + AC,
          eC = hb(aC, hC) + hb(PC, rC) + AC + 14 + 3 * sC + hb(wC, SC) + (2 * wC[16] + 3 * wC[17] + 7 * wC[18]);
        if (IC >= MC && eC >= MC) return kb(DC, bC, CC.subarray(LC, LC + vC));
        if (Kb(DC, bC, 1 + (IC > eC)), bC += 2, IC > eC) {
          ZC = Cb(hC, kC, 0), UC = hC, TC = Cb(rC, yC, 0), dC = rC;
          var qC = Cb(SC, BC, 0);
          for (Kb(DC, bC, RC - 257), Kb(DC, bC + 5, nC - 1), Kb(DC, bC + 10, sC - 4), bC += 14, uC = 0; sC > uC; ++uC) Kb(DC, bC + 3 * uC, SC[mv[uC]]);
          bC += 3 * sC;
          for (var tC = [XC, xC], FC = 0; 2 > FC; ++FC) {
            var JC = tC[FC];
            for (uC = 0; JC.length > uC; ++uC) Kb(DC, bC, qC[OC = 31 & JC[uC]]), bC += SC[OC], OC > 15 && (Kb(DC, bC, JC[uC] >>> 5 & 127), bC += JC[uC] >>> 12)
          }
        } else ZC = ob, UC = Db, TC = ab, dC = lb;
        for (uC = 0; KC > uC; ++uC)
          if (oC[uC] > 255) {
            var OC;
            Lb(DC, bC, ZC[257 + (OC = oC[uC] >>> 18 & 31)]), bC += UC[OC + 257], OC > 7 && (Kb(DC, bC, oC[uC] >>> 23 & 31), bC += Hv[OC]);
            var VC = 31 & oC[uC];
            Lb(DC, bC, TC[VC]), bC += dC[VC], VC > 3 && (Lb(DC, bC, oC[uC] >>> 5 & 8191), bC += Wv[VC])
          } else Lb(DC, bC, ZC[oC[uC]]), bC += UC[oC[uC]];
        return Lb(DC, bC, ZC[256]), bC + UC[256]
      },
      rb = new Vv([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      yb = (new Jv(0), function() {
        for (var CC = new Vv(256), DC = 0; 256 > DC; ++DC) {
          for (var lC = DC, oC = 9; --oC;) lC = (1 & lC && 3988292384) ^ lC >>> 1;
          CC[DC] = lC
        }
        return CC
      }()),
      ib = function(CC, DC, lC) {
        for (; lC; ++DC) CC[DC] = lC, lC >>>= 8
      };
    const Xb = !!ll || !!Dl,
      Rb = new WeakMap,
      Eb = "text/plain";
    let xb = 0,
      nb = !1;
    const wb = (CC, DC) => {
        const [lC, oC] = CC.split("#"), [aC, PC] = lC.split("?");
        if (!PC) return CC;
        const AC = PC.split("&").filter((CC => CC.split("=")[0] !== DC)).join("&");
        return `${aC}${AC?`?${AC}`:""}${oC?`#${oC}`:""}`
      },
      ub = function(CC, DC) {
        let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var oC;
        const [aC, PC] = CC.split("?"), AC = Ea({}, DC), KC = null !== (oC = null == PC ? void 0 : PC.split("&").map((CC => {
          var DC;
          const [oC, aC] = CC.split("="), PC = lC && null !== (DC = AC[oC]) && void 0 !== DC ? DC : aC;
          return delete AC[oC], `${oC}=${PC}`
        }))) && void 0 !== oC ? oC : [], LC = function(CC) {
          let DC, lC, oC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const aC = [];
          return OA(CC, (function(CC, oC) {
            wl(CC) || wl(oC) || "undefined" === oC || (DC = encodeURIComponent((CC => CC instanceof File)(CC) ? CC.name : CC.toString()), lC = encodeURIComponent(oC), aC[aC.length] = lC + "=" + DC)
          })), aC.join(oC)
        }(AC);
        return LC && KC.push(LC), KC.length > 0 ? `${aC}?${KC.join("&")}` : aC
      },
      jb = CC => {
        if (CC._encodedBody) return CC._encodedBody;
        const {
          data: DC,
          compression: lC
        } = CC;
        if (!DC) return;
        if (lC === iv.GZipJS) {
          const CC = function(CC, DC) {
            void 0 === DC && (DC = {});
            var lC = function() {
                var CC = 4294967295;
                return {
                  p(DC) {
                    for (var lC = CC, oC = 0; DC.length > oC; ++oC) lC = yb[255 & lC ^ DC[oC]] ^ lC >>> 8;
                    CC = lC
                  },
                  d: () => 4294967295 ^ CC
                }
              }(),
              oC = CC.length;
            lC.p(CC);
            var aC, PC, AC, KC, LC = (KC = 10 + ((aC = DC).filename && aC.filename.length + 1 || 0), function(CC, DC, lC, oC, aC, PC) {
                var AC = CC.length,
                  KC = new Jv(oC + AC + 5 * (1 + Math.floor(AC / 7e3)) + 8),
                  LC = KC.subarray(oC, KC.length - 8),
                  vC = 0;
                if (!DC || 8 > AC)
                  for (var bC = 0; AC >= bC; bC += 65535) {
                    var cC = bC + 65535;
                    AC > cC ? vC = kb(LC, vC, CC.subarray(bC, cC)) : (LC[bC] = PC, vC = kb(LC, vC, CC.subarray(bC, AC)))
                  } else {
                    for (var hC = rb[DC - 1], kC = hC >>> 13, QC = 8191 & hC, rC = (1 << lC) - 1, yC = new Ov(32768), iC = new Ov(rC + 1), XC = Math.ceil(lC / 3), RC = 2 * XC, EC = function(DC) {
                        return (CC[DC] ^ CC[DC + 1] << XC ^ CC[DC + 2] << RC) & rC
                      }, xC = new Vv(25e3), nC = new Ov(288), wC = new Ov(32), uC = 0, jC = 0, SC = (bC = 0, 0), BC = 0, sC = 0; AC > bC; ++bC) {
                      var ZC = EC(bC),
                        UC = 32767 & bC,
                        TC = iC[ZC];
                      if (yC[UC] = TC, iC[ZC] = UC, bC >= BC) {
                        var dC = AC - bC;
                        if ((uC > 7e3 || SC > 24576) && dC > 423) {
                          vC = Qb(CC, LC, 0, xC, nC, wC, jC, SC, sC, bC - sC, vC), SC = uC = jC = 0, sC = bC;
                          for (var MC = 0; 286 > MC; ++MC) nC[MC] = 0;
                          for (MC = 0; 30 > MC; ++MC) wC[MC] = 0
                        }
                        var IC = 2,
                          eC = 0,
                          qC = QC,
                          tC = UC - TC & 32767;
                        if (dC > 2 && ZC == EC(bC - tC))
                          for (var FC = Math.min(kC, dC) - 1, JC = Math.min(32767, bC), OC = Math.min(258, dC); JC >= tC && --qC && UC != TC;) {
                            if (CC[bC + IC] == CC[bC + IC - tC]) {
                              for (var VC = 0; OC > VC && CC[bC + VC] == CC[bC + VC - tC]; ++VC);
                              if (VC > IC) {
                                if (IC = VC, eC = tC, VC > FC) break;
                                var HC = Math.min(tC, VC - 2),
                                  WC = 0;
                                for (MC = 0; HC > MC; ++MC) {
                                  var mC = bC - tC + MC + 32768 & 32767,
                                    fC = mC - yC[mC] + 32768 & 32767;
                                  fC > WC && (WC = fC, TC = mC)
                                }
                              }
                            }
                            tC += (UC = TC) - (TC = yC[UC]) + 32768 & 32767
                          }
                        if (eC) {
                          xC[SC++] = 268435456 | gv[IC] << 18 | zv[eC];
                          var GC = 31 & gv[IC],
                            gC = 31 & zv[eC];
                          jC += Hv[GC] + Wv[gC], ++nC[257 + GC], ++wC[gC], BC = bC + IC, ++uC
                        } else xC[SC++] = CC[bC], ++nC[CC[bC]]
                      }
                    }
                    vC = Qb(CC, LC, PC, xC, nC, wC, jC, SC, sC, bC - sC, vC)
                  }
                return Ab(KC, 0, oC + Pb(vC) + 8)
              }(PC = CC, null == (AC = DC).level ? 6 : AC.level, null == AC.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(PC.length)))) : 12 + AC.mem, KC, 0, !0)),
              vC = LC.length;
            return function(CC, DC) {
              var lC = DC.filename;
              if (CC[0] = 31, CC[1] = 139, CC[2] = 8, CC[8] = 2 > DC.level ? 4 : 9 == DC.level ? 2 : 0, CC[9] = 3, 0 != DC.mtime && ib(CC, 4, Math.floor(new Date(DC.mtime || Date.now()) / 1e3)), lC) {
                CC[3] = 8;
                for (var oC = 0; lC.length >= oC; ++oC) CC[oC + 10] = lC.charCodeAt(oC)
              }
            }(LC, DC), ib(LC, vC - 8, lC.d()), ib(LC, vC - 4, oC), LC
          }(function(CC) {
            var DC = CC.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(CC);
            for (var lC = new Jv(CC.length + (CC.length >>> 1)), oC = 0, aC = function(CC) {
                lC[oC++] = CC
              }, PC = 0; DC > PC; ++PC) {
              if (oC + 5 > lC.length) {
                var AC = new Jv(oC + 8 + (DC - PC << 1));
                AC.set(lC), lC = AC
              }
              var KC = CC.charCodeAt(PC);
              128 > KC ? aC(KC) : 2048 > KC ? (aC(192 | KC >>> 6), aC(128 | 63 & KC)) : KC > 55295 && 57344 > KC ? (aC(240 | (KC = 65536 + (1047552 & KC) | 1023 & CC.charCodeAt(++PC)) >>> 18), aC(128 | KC >>> 12 & 63), aC(128 | KC >>> 6 & 63), aC(128 | 63 & KC)) : (aC(224 | KC >>> 12), aC(128 | KC >>> 6 & 63), aC(128 | 63 & KC))
            }
            return Ab(lC, 0, oC)
          }(tL(DC)), {
            mtime: 0
          });
          return {
            contentType: Eb,
            body: CC.buffer.slice(CC.byteOffset, CC.byteOffset + CC.byteLength),
            estimatedSize: CC.byteLength
          }
        }
        if (lC === iv.Base64) {
          const CC = function(CC) {
              return CC ? btoa(encodeURIComponent(CC).replace(/%([0-9A-F]{2})/g, ((CC, DC) => String.fromCharCode(parseInt(DC, 16))))) : CC
            }(tL(DC)),
            lC = (CC => "data=" + encodeURIComponent("string" == typeof CC ? CC : tL(CC)))(CC);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: lC,
            estimatedSize: new Blob([lC]).size
          }
        }
        const oC = tL(DC);
        return {
          contentType: "application/json",
          body: oC,
          estimatedSize: new Blob([oC]).size
        }
      },
      Sb = CC => {
        const DC = () => "sendBeacon" === CC.transport ? {
          url: ub(CC.url, {
            compression: iv.Base64
          }),
          encodedBody: jb(Ea(Ea({}, CC), {}, {
            compression: iv.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: wb(CC.url, "compression"),
          encodedBody: jb(Ea(Ea({}, CC), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let lC;
        try {
          lC = jb(CC)
        } catch (lC) {
          if (EP(CC.compression, JL(CC.url, "compression"))) return tA.error("Failed to gzip request body, sending uncompressed payload", lC), DC();
          throw lC
        }
        return lC && EP(CC.compression, JL(CC.url, "compression")) && !((oC = lC.body) instanceof ArrayBuffer ? RP(new Uint8Array(oC)) : ArrayBuffer.isView(oC) && RP(new Uint8Array(oC.buffer, oC.byteOffset, oC.byteLength))) ? (nb = !0, DC()) : {
          url: CC.url,
          encodedBody: lC
        };
        var oC
      },
      Bb = CC => {
        try {
          return Sb(CC)
        } catch (PC) {
          var DC;
          return tA.error(PC), void(null === (DC = CC.callback) || void 0 === DC || DC.call(CC, {
            statusCode: 0,
            error: PC
          }))
        }
      },
      sb = function() {
        var CC = Hl((function*(CC) {
          const DC = yield function(CC) {
            return SP.apply(this, arguments)
          }(tL(CC.data), PC.DEBUG, {
            rethrow: !0
          });
          if (!DC) return CC;
          const lC = yield DC.arrayBuffer();
          return Ea(Ea({}, CC), {}, {
            _encodedBody: {
              contentType: Eb,
              body: lC,
              estimatedSize: lC.byteLength
            }
          })
        }));
        return function(DC) {
          return CC.apply(this, arguments)
        }
      }(),
      Zb = /Failed to fetch|NetworkError|Load failed/i,
      Ub = CC => "TypeError" === (null == CC ? void 0 : CC.name) && Zb.test((null == CC ? void 0 : CC.message) || ""),
      Tb = CC => {
        try {
          const DC = function(CC) {
            let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof CC || !CC) return;
            const lC = CC.trim(),
              oC = /^\d+\s*,/.test(lC) ? lC.slice(0, lC.indexOf(",")).trim() : lC;
            if (/^\d+$/.test(oC)) {
              const CC = 1e3 * Math.min(Number(oC), 300);
              return CC > 0 ? CC : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(oC)) return;
            const aC = /^\w{3} \w{3} /.test(oC) ? oC + " GMT" : oC,
              PC = Date.parse(aC) - DC;
            return Number.isFinite(PC) && PC > 0 ? Math.min(PC, Ka) : void 0
          }(CC());
          return wl(DC) ? void 0 : Math.min(DC, 3e4)
        } catch (CC) {
          return
        }
      },
      db = CC => {
        const DC = Bb(CC);
        if (!DC) return;
        const lC = new ll;
        Rb.set(lC, !0);
        const {
          url: oC,
          encodedBody: aC
        } = DC;
        lC.open(CC.method || "GET", oC, !0);
        const {
          contentType: PC,
          body: AC
        } = null != aC ? aC : {};
        OA(CC.headers, (function(CC, DC) {
          lC.setRequestHeader(DC, CC)
        })), PC && lC.setRequestHeader("Content-Type", PC), CC.timeout && (lC.timeout = CC.timeout), lC.onreadystatechange = () => {
          if (4 === lC.readyState) {
            var DC;
            const oC = {
              statusCode: lC.status,
              text: lC.responseText
            };
            if (200 === lC.status) try {
              oC.json = JSON.parse(lC.responseText)
            } catch (CC) {}
            null === (DC = CC.callback) || void 0 === DC || DC.call(CC, oC, Tb((() => lC.getResponseHeader("Retry-After"))))
          }
        }, lC.send(AC)
      },
      Mb = CC => {
        const DC = Bb(CC);
        if (!DC) return;
        const {
          url: lC,
          encodedBody: oC
        } = DC, {
          contentType: aC,
          body: PC,
          estimatedSize: AC
        } = null != oC ? oC : {}, KC = new Headers;
        OA(CC.headers, (function(CC, DC) {
          KC.append(DC, CC)
        })), aC && KC.append("Content-Type", aC);
        let LC = null,
          vC = !1;
        if (ol) {
          const DC = new ol;
          LC = {
            signal: DC.signal,
            timeout: setTimeout((() => {
              vC = !0;
              try {
                DC.abort(ca("AbortError", "PostHog request timed out" + ((lC = CC.timeout) ? ` after ${lC}ms` : "")))
              } catch (CC) {
                cC(CC)
              }
              var lC
            }), CC.timeout)
          }
        }
        let bC = !1;
        const cC = DC => {
          var lC;
          bC || (bC = !0, vC && "AbortError" === (null == DC ? void 0 : DC.name) || Ub(DC) ? tA.warn(DC) : tA.error(DC), null === (lC = CC.callback) || void 0 === lC || lC.call(CC, {
            statusCode: 0,
            error: DC
          }))
        };
        let hC = 0;
        const kC = () => {
          xb -= hC, hC = 0, LC && clearTimeout(LC.timeout)
        };
        try {
          const DC = Ea({
              method: (null == CC ? void 0 : CC.method) || "GET",
              headers: KC,
              referrerPolicy: "strict-origin",
              body: PC,
              signal: null == LC ? void 0 : LC.signal
            }, CC.fetchOptions),
            oC = null != AC ? AC : wl(PC) ? 0 : void 0;
          DC.keepalive = "POST" === DC.method && !CC._keepaliveDisabled && !1 !== DC.keepalive && DC.body === PC && !wl(oC) && oC >= 0 && 52428.8 > xb + oC, DC.keepalive && (hC = oC, xb += hC), Dl(lC, DC).then((DC => DC.text().then((lC => {
            var oC;
            if (bC) return;
            const aC = {
              statusCode: DC.status,
              text: lC
            };
            if (200 === DC.status) try {
              aC.json = JSON.parse(lC)
            } catch (CC) {
              tA.error(CC)
            }
            bC = !0, kC(), null === (oC = CC.callback) || void 0 === oC || oC.call(CC, aC, Tb((() => DC.headers.get("Retry-After"))))
          })))).catch((CC => {
            kC(), cC(CC)
          })).finally(kC)
        } catch (CC) {
          kC(), cC(CC)
        }
      },
      Ib = CC => {
        try {
          var DC;
          const {
            url: lC,
            encodedBody: oC
          } = Sb(CC), {
            contentType: aC,
            body: PC,
            estimatedSize: AC
          } = null != oC ? oC : {};
          if (!PC) return;
          const KC = PC instanceof Blob ? PC : new Blob([PC], {
            type: aC
          });
          if (ND.sendBeacon(lC, KC)) return;
          const LC = Rl(CC.data) ? CC.data : null === (DC = CC.data) || void 0 === DC ? void 0 : DC.batch;
          if (Rl(LC) && LC.length > 1 && (null != AC ? AC : 0) > 16384) {
            const DC = Math.ceil(LC.length / 2),
              lC = DC => Rl(CC.data) ? DC : Ea(Ea({}, CC.data), {}, {
                batch: DC
              });
            return Ib(Ea(Ea({}, CC), {}, {
              data: lC(LC.slice(0, DC))
            })), void Ib(Ea(Ea({}, CC), {}, {
              data: lC(LC.slice(DC))
            }))
          }
          tA.warn(`Beacon of ~${null!=AC?AC:0} bytes was rejected by the browser, falling back to ${Dl?"fetch":"XHR"}`), Dl ? Mb(Ea(Ea({}, CC), {}, {
            _keepaliveDisabled: !0
          })) : db(CC)
        } catch (CC) {
          tA.warn("Beacon send failed", CC)
        }
      },
      eb = (CC, DC, lC, oC) => {
        const aC = "query" === oC ? "POST" === DC ? "sent_at" : "_" : void 0;
        return ub(lC === iv.GZipJS ? wb(CC, "compression") : CC, Ea(Ea({}, aC ? {
          [aC]: Date.now().toString()
        } : {}), lC === iv.GZipJS ? {} : {
          compression: lC
        }))
      },
      qb = (() => {
        const CC = [];
        return Dl && CC.push({
          transport: "fetch",
          method: Mb
        }), ll && CC.push({
          transport: "XHR",
          method: db
        }), (null == ND ? void 0 : ND.sendBeacon) && CC.push({
          transport: "sendBeacon",
          method: Ib
        }), CC
      })();
    let tb = !Xb && -1 === (null == Pl ? void 0 : Pl.indexOf("MSIE")) && -1 === (null == Pl ? void 0 : Pl.indexOf("Mozilla"));

    function Fb(CC, DC, lC) {
      var oC, aC, PC;
      lC && (DC = Ea(Ea({}, DC), {}, {
        callback: CC => lC(CC)
      })), CC.__loaded ? tb ? CC.__request_queue.push(DC) : CC.rateLimiter.isServerRateLimited(DC.batchKey) ? DC.fireCallbackOnDrop && (null === (aC = DC.callback) || void 0 === aC || aC.call(DC, {
        statusCode: 429
      })) : (DC.transport = DC.transport || CC.config.api_transport, DC.headers = Ea(Ea({}, CC.config.request_headers), DC.headers), DC.compression = "best-available" === DC.compression ? null !== (oC = CC.compression) && void 0 !== oC ? oC : DC.compressionFallback : DC.compression, (wl(CC.config.disable_beacon) ? CC.config.__preview_disable_beacon : CC.config.disable_beacon) && (DC.disableTransport = ["sendBeacon"]), DC.fetchOptions = DC.fetchOptions || CC.config.fetch_options, ((CC, DC) => {
        var lC, oC, aC;
        const PC = Ea(Ea({}, CC), {}, {
          callback: null != DC ? DC : DC => {
            var lC;
            return null === (lC = CC.callback) || void 0 === lC ? void 0 : lC.call(CC, DC)
          }
        });
        PC.timeout = PC.timeout || 6e4;
        const AC = null !== (lC = PC.transport) && void 0 !== lC ? lC : "fetch";
        "sendBeacon" === AC && wl(PC.compression) && PC.data && (PC.compression = iv.Base64), "POST" === PC.method && PC.data && ("capture-body" === PC.timestampMode ? PC.data = (CC => {
          var DC, lC;
          const oC = (Rl(CC) ? CC : [CC]).map((CC => Ea(Ea({}, CC), CC.timestamp instanceof Date && !isNaN(CC.timestamp.getTime()) ? {
              timestamp: CC.timestamp.toISOString()
            } : {}))),
            aC = oC[0];
          return {
            api_key: null !== (DC = null == aC || null === (lC = aC.properties) || void 0 === lC ? void 0 : lC.token) && void 0 !== DC ? DC : null == aC ? void 0 : aC.token,
            batch: oC,
            sent_at: (new Date).toISOString()
          }
        })(PC.data) : "body" === PC.timestampMode && (PC.data = function(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return Rl(CC) ? CC.map((CC => Ea(Ea({}, CC), {}, {
            sent_at: DC
          }))) : Ea(Ea({}, CC), {}, {
            sent_at: DC
          })
        }(PC.data))), PC.url = eb(PC.url, PC.method, PC.compression, PC.timestampMode);
        const KC = qb.filter((CC => !PC.disableTransport || !CC.transport || !PC.disableTransport.includes(CC.transport))),
          LC = null !== (oC = null === (aC = function(CC, DC) {
            for (let lC = 0; CC.length > lC; lC++)
              if (DC(CC[lC])) return CC[lC]
          }(KC, (CC => CC.transport === AC))) || void 0 === aC ? void 0 : aC.method) && void 0 !== oC ? oC : KC[0].method;
        if (!LC) throw new Error("No available transport method");
        const vC = CC => {
          try {
            LC(CC)
          } catch (CC) {
            var DC;
            Ub(CC) ? tA.warn(CC) : tA.error(CC), null === (DC = PC.callback) || void 0 === DC || DC.call(PC, {
              statusCode: 0,
              error: CC
            })
          }
        };
        "sendBeacon" !== AC && !PC.preferSyncCompression && PC.data && PC.compression === iv.GZipJS && al && "undefined" != typeof Promise && !nb ? sb(PC).then((CC => {
          vC(CC)
        })).catch((DC => {
          if (xP(DC)) return nb = !0, void vC(Ea(Ea({}, PC), {}, {
            compression: void 0,
            url: eb(CC.url, CC.method, void 0, CC.timestampMode)
          }));
          (CC => {
            if (!CC || "object" != typeof CC) return !1;
            const DC = "name" in CC ? String(CC.name) : "";
            return xP(CC) || DC === XP
          })(DC) && (nb = !0), vC(PC)
        })) : vC(PC)
      })(DC, ((oC, aC) => {
        var PC, AC, KC;
        CC.rateLimiter.checkForLimiting(oC), 400 > oC.statusCode || null === (PC = (AC = CC.config).on_request_error) || void 0 === PC || PC.call(AC, oC), lC ? lC(oC, aC) : null === (KC = DC.callback) || void 0 === KC || KC.call(DC, oC)
      }))) : DC.fireCallbackOnDrop && (null === (PC = DC.callback) || void 0 === PC || PC.call(DC, {
        statusCode: 0
      }))
    }
    var Jb = class {
      constructor(CC, DC) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = Gl((null == DC ? void 0 : DC.flush_interval_ms) || 3e3, 250, 5e3, tA.createLogger("flush interval"), 3e3), this._sendRequest = CC
      }
      enqueue(CC) {
        this._queue.push(CC), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const CC = this._queue.length > 0 ? this._formatQueue() : {},
          DC = Object.values(CC);
        [...DC.filter((CC => 0 === CC.url.indexOf("/e"))), ...DC.filter((CC => 0 !== CC.url.indexOf("/e")))].map((CC => {
          this._sendRequestSafely(Ea(Ea({}, CC), {}, {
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
          const CC = this._formatQueue();
          for (const DC in CC) this._sendRequestSafely(CC[DC])
        }
      }
      _sendRequestSafely(CC, DC) {
        try {
          this._sendRequest(CC, DC)
        } catch (CC) {
          tA.error(CC)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const CC = {},
          DC = {};
        OA(this._queue, (lC => {
          var oC;
          const aC = lC,
            PC = ((aC ? aC.batchKey : null) || aC.url) + (aC.batchGroup ? `:${aC.batchGroup}` : "");
          wl(CC[PC]) && (CC[PC] = Ea(Ea({}, aC), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), DC[PC] = []), null === (oC = CC[PC].data) || void 0 === oC || oC.push(aC.data), aC.callback && DC[PC].push(aC.callback)
        }));
        for (const lC in DC) {
          const oC = DC[lC];
          oC.length && (CC[lC].callback = CC => {
            for (const DC of oC) DC(CC)
          })
        }
        return this._queue = [], CC
      }
    };
    const Ob = ["retriesPerformedSoFar"];
    var Vb = class {
        constructor(CC) {
          this._instance = CC, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!wl(zD) && "onLine" in zD.navigator) {
            if (this._areWeOnline = zD.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, zA(zD, "online", this._onlineListener), zA(zD, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(CC, DC) {
          let {
            retriesPerformedSoFar: lC
          } = CC, oC = BP(CC, Ob);
          Zl(lC) && (oC.url = ub(oC.url, {
            retry_count: lC
          })), Fb(this._instance, DC ? Ea(Ea({}, oC), {}, {
            transport: DC
          }) : oC, ((CC, DC) => {
            var aC;
            if (200 !== CC.statusCode && (400 > CC.statusCode || CC.statusCode >= 500)) {
              if ((0 === CC.statusCode ? 3 : 10) > (null != lC ? lC : 0)) return void this._enqueue(Ea({
                retriesPerformedSoFar: lC
              }, oC), DC);
              0 === CC.statusCode && tA.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=lC?lC:0} retries.`)
            }
            null === (aC = oC.callback) || void 0 === aC || aC.call(oC, CC)
          }))
        }
        _enqueue(CC, DC) {
          const lC = CC.retriesPerformedSoFar || 0;
          CC.retriesPerformedSoFar = lC + 1;
          const oC = Math.max(function(CC) {
              const DC = 3e3 * Math.pow(2, CC),
                lC = DC / 2,
                oC = Math.min(18e5, DC),
                aC = (Math.random() - .5) * (oC - lC);
              return Math.ceil(oC + aC)
            }(lC), null != DC ? DC : 0),
            aC = Date.now() + oC;
          this._queue.push({
            retryAt: aC,
            requestOptions: CC
          });
          let PC = `Enqueued failed request for retry in ${oC}`;
          navigator.onLine || (PC += " (Browser is offline)"), tA.warn(PC), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const CC = Date.now(),
            DC = [],
            lC = this._queue.filter((lC => CC > lC.retryAt || (DC.push(lC), !1)));
          if (this._queue = DC, lC.length > 0)
            for (const {
                requestOptions: oC
              }
              of lC) this.retriableRequest(oC)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, wl(zD) || (this._onlineListener && (zD.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (zD.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: CC
            }
            of this._queue) try {
            this._instance._send_request(Ea(Ea({}, CC), {}, {
              callback: Rl(CC.data) ? void 0 : CC.callback,
              transport: "sendBeacon"
            }))
          } catch (oC) {
            tA.error(oC)
          }
          this._queue = []
        }
      },
      Hb = class {
        constructor(CC) {
          this._instance = CC, this._updateScrollData = () => {
            var CC, DC, lC, oC;
            this._context || (this._context = {});
            const aC = this.scrollElement(),
              PC = this.scrollY(),
              AC = aC ? Math.max(0, aC.scrollHeight - aC.clientHeight) : 0,
              KC = PC + ((null == aC ? void 0 : aC.clientHeight) || 0),
              LC = (null == aC ? void 0 : aC.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(PC), this._context.maxScrollY = Math.max(PC, null !== (CC = this._context.maxScrollY) && void 0 !== CC ? CC : 0), this._context.maxScrollHeight = Math.max(AC, null !== (DC = this._context.maxScrollHeight) && void 0 !== DC ? DC : 0), this._context.lastContentY = KC, this._context.maxContentY = Math.max(KC, null !== (lC = this._context.maxContentY) && void 0 !== lC ? lC : 0), this._context.maxContentHeight = Math.max(LC, null !== (oC = this._context.maxContentHeight) && void 0 !== oC ? oC : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const CC = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), CC
        }
        startMeasuringScrollPosition() {
          zA(zD, "scroll", this._updateScrollData, {
            capture: !0
          }), zA(zD, "scrollend", this._updateScrollData, {
            capture: !0
          }), zA(zD, "resize", this._updateScrollData)
        }
        scrollElement() {
          var CC;
          if (!this._scrollRoot) return null == zD || null === (CC = zD.document) || void 0 === CC ? void 0 : CC.documentElement;
          {
            const CC = Rl(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const lC of CC) {
              var DC;
              const CC = null == zD || null === (DC = zD.document) || void 0 === DC ? void 0 : DC.querySelector(lC);
              if (CC) return CC
            }
          }
        }
        _scrollPosition(CC) {
          var DC, lC;
          const oC = "y" === CC ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const CC = this.scrollElement();
            return CC && CC[oC] || 0
          }
          return zD ? "y" === CC ? zD.scrollY || zD.pageYOffset || (null === (DC = zD.document) || void 0 === DC || null === (DC = DC.documentElement) || void 0 === DC ? void 0 : DC.scrollTop) || 0 : zD.scrollX || zD.pageXOffset || (null === (lC = zD.document) || void 0 === lC || null === (lC = lC.documentElement) || void 0 === lC ? void 0 : lC.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const Wb = CC => Dv(null == CC ? void 0 : CC.config.mask_personal_data_properties, null == CC ? void 0 : CC.config.custom_personal_data_properties, null == CC ? void 0 : CC.config.disable_capture_url_hashes);
    var mb = class {
        constructor(CC, DC, lC, oC) {
          this._onSessionIdCallback = CC => {
            const DC = this._getStored();
            if (DC && DC.sessionId === CC) return;
            const lC = {
              sessionId: CC,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [RD]: lC
            })
          }, this._instance = CC, this._sessionIdManager = DC, this._persistence = lC, this._sessionSourceParamGenerator = oC || Wb, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[RD]
        }
        getSetOnceProps() {
          var CC;
          const DC = null === (CC = this._getStored()) || void 0 === CC ? void 0 : CC.props;
          return DC ? "r" in DC ? lv(DC, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: DC.referringDomain,
            $pathname: DC.initialPathName,
            utm_source: DC.utm_source,
            utm_campaign: DC.utm_campaign,
            utm_medium: DC.utm_medium,
            utm_content: DC.utm_content,
            utm_term: DC.utm_term
          } : {}
        }
        getSessionProps() {
          const CC = {};
          return OA(mA(this.getSetOnceProps()), ((DC, lC) => {
            "$current_url" === lC && (lC = "url"), CC[`$session_entry_${Ql(lC)}`] = DC
          })), CC
        }
      },
      fb = class {
        on(CC, DC) {
          return this._events[CC] || (this._events[CC] = []), this._events[CC].push(DC), () => {
            this._events[CC] = this._events[CC].filter((CC => CC !== DC))
          }
        }
        emit(CC, DC) {
          for (const lC of this._events[CC] || []) lC(DC);
          for (const lC of this._events["*"] || []) lC(CC, DC)
        }
        constructor() {
          this._events = {}
        }
      };
    const Gb = FA("[SessionId]"),
      gb = 864e5;
    var zb = class {
      on(CC, DC) {
        return this._eventEmitter.on(CC, DC)
      }
      constructor(CC, DC, lC) {
        var oC;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new fb, this._sessionHasBeenIdleTooLong = (CC, DC) => !(!Zl(CC) || !Zl(DC)) && Math.abs(CC - DC) > this.sessionTimeoutMs, !CC.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === CC.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = CC.config, this._persistence = CC.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = DC || aK, this._windowIdGenerator = lC || aK;
        const aC = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * Gl(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, Gb.createLogger("session_idle_timeout_seconds"), 1800), CC.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + aC + "_window_id", this._primary_window_exists_storage_key = "ph_" + aC + "_primary_window_exists", this._canUseSessionStorage()) {
          const CC = jK._parse(this._window_id_storage_key),
            DC = jK._parse(this._primary_window_exists_storage_key);
          CC && !DC ? this._windowId = CC : jK._remove(this._window_id_storage_key), jK._set(this._primary_window_exists_storage_key, !0)
        }(null === (oC = this._config.bootstrap) || void 0 === oC ? void 0 : oC.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(CC) {
        return wl(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(CC), this._sessionId && CC(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((DC => DC !== CC))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && jK._is_supported()
      }
      _setWindowId(CC) {
        CC !== this._windowId && (this._windowId = CC, this._canUseSessionStorage() && jK._set(this._window_id_storage_key, CC))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? jK._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(CC) {
        const DC = this._lastPersistedActivityTimestamp;
        return !Sl(DC) && !Sl(CC) && 5e3 > Math.abs(CC - DC)
      }
      _setSessionId(CC, DC, lC) {
        const oC = DC !== this._sessionActivityTimestamp,
          aC = !(CC !== this._sessionId || lC !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = lC, this._sessionActivityTimestamp = DC, this._sessionId = CC, aC && !oC || aC && this._isActivityChangeBelowGranularity(DC) || (this._lastPersistedActivityTimestamp = DC, this._persistence.register({
          [NC]: [DC, CC, lC]
        }))
      }
      _useCrossTabRefreshHardening() {
        var CC;
        const DC = null === (CC = this._config) || void 0 === CC ? void 0 : CC.persistence_save_debounce_ms;
        return Zl(DC) && DC > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(NC) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var CC;
        if (Sl(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, DC, lC] = this._getSessionId();
        DC === this._sessionId && lC === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [NC]: [this._sessionActivityTimestamp, null !== (CC = this._sessionId) && void 0 !== CC ? CC : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [CC] = this._getSessionId(), DC = Zl(CC) ? CC : 0, lC = Zl(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(DC, lC)
      }
      _isSessionIdleAfterCrossTabRefresh(CC) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(CC, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const CC = this._persistence.props[NC];
        return Rl(CC) && 2 === CC.length && CC.push(CC[0]), CC || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const lC = function(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const lC = (CC => {
              const DC = CC.replace(/-/g, "");
              if (32 !== DC.length) throw new Error("Not a valid UUID");
              if ("7" !== DC[12]) throw new Error("Not a UUIDv7");
              return parseInt(DC.substring(0, 12), 16)
            })(CC);
            return lC > DC + 6e4 ? void Gb.error("Bootstrap sessionID cannot be in the future") : lC
          } catch (CC) {
            return void Gb.error("Invalid sessionID in bootstrap", CC)
          }
        }(CC);
        return !wl(lC) && (DC ? this._pendingBootstrapSession = {
          sessionId: CC,
          sessionStartTimestamp: lC
        } : this._setSessionId(CC, (new Date).getTime(), lC), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && zD && (zD.removeEventListener(WD, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && jK._remove(this._primary_window_exists_storage_key)
        }, zA(zD, WD, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const oC = DC || (new Date).getTime(),
          aC = this._sessionId;
        if (lC) this._lastCookieSyncTimestamp = oC;
        else if (Sl(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > oC || oC - this._lastCookieSyncTimestamp >= 1e3) {
          var PC, AC;
          null === (PC = (AC = this._persistence).syncCookieProperties) || void 0 === PC || PC.call(AC), this._lastCookieSyncTimestamp = oC
        }
        let [, KC, LC] = this._getSessionId();
        const vC = !wl(aC) && KC !== aC,
          bC = this._freshestActivityTimestamp();
        let cC = this._getWindowId();
        const hC = this._pendingBootstrapSession,
          kC = !!hC && (hC.sessionStartTimestamp > oC + 6e4 || oC - hC.sessionStartTimestamp > gb),
          QC = hC ? kC : Zl(LC) && Math.abs(oC - LC) > gb;
        let rC = !1,
          yC = vC,
          iC = !KC || !!hC;
        const XC = KC;
        let RC = !iC && !CC && this._sessionHasBeenIdleTooLong(oC, bC);
        if (RC && (RC = this._isSessionIdleAfterCrossTabRefresh(oC), RC || Gb.info("cross-tab refresh kept the session alive", {
            sessionId: KC
          }), [, KC, LC] = this._getSessionId(), RC || (iC = !KC || !!hC)), iC || RC || QC) {
          yC = !1;
          const CC = hC && !kC;
          KC = CC ? hC.sessionId : this._sessionIdGenerator(), cC = this._windowIdGenerator(), Gb.info("new session ID assigned", {
            sessionId: KC,
            windowId: cC,
            bootstrapped: !!CC,
            changeReason: {
              noSessionId: iC,
              activityTimeout: RC,
              sessionPastMaximumLength: QC
            }
          }), LC = CC ? hC.sessionStartTimestamp : oC, this._pendingBootstrapSession = void 0, rC = !0
        } else cC || (cC = this._windowIdGenerator(), rC = !0), yC = yC || KC !== XC, yC && (Gb.info("adopted cross-tab session id", {
          sessionId: KC,
          windowId: cC
        }), rC = !0);
        const EC = Zl(bC) && CC && !QC ? bC : oC,
          xC = Zl(LC) ? LC : (new Date).getTime();
        this._setWindowId(cC), this._setSessionId(KC, EC, xC), CC || this._resetIdleTimer();
        const nC = {
          noSessionId: iC,
          activityTimeout: RC,
          sessionPastMaximumLength: QC,
          crossTabAdoption: yC
        };
        return rC && this._sessionIdChangedHandlers.forEach((CC => CC(KC, cC, nC))), {
          sessionId: KC,
          windowId: cC,
          sessionStartTimestamp: xC,
          changeReason: rC ? nC : void 0,
          lastActivityTimestamp: bC
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const CC = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: CC
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const Yb = function(CC, DC) {
      if (!CC) return !1;
      const lC = CC.userAgent;
      if (lC && fl(lC, DC)) return !0;
      try {
        const lC = null == CC ? void 0 : CC.userAgentData;
        if ((null == lC ? void 0 : lC.brands) && lC.brands.some((CC => fl(null == CC ? void 0 : CC.brand, DC)))) return !0
      } catch (CC) {}
      return !!CC.webdriver
    };

    function Nb() {
      return (Nb = Hl((function*() {
        const CC = null == ND ? void 0 : ND.userAgentData;
        if (null == CC ? void 0 : CC.getHighEntropyValues) try {
          const DC = yield CC.getHighEntropyValues(["model"]), lC = null == DC ? void 0 : DC.model;
          return ul(lC) && lC.length > 0 ? lC : void 0
        } catch (CC) {
          return void tA.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", CC)
        }
      }))).apply(this, arguments)
    }

    function pb(CC, DC) {
      let lC = `$survey_${DC}/${CC.id}`;
      return CC.current_iteration && CC.current_iteration > 0 && (lC = `$survey_${DC}/${CC.id}/${CC.current_iteration}`), lC
    }

    function Cc(CC) {
      var DC;
      return !!(null === (DC = CC.conditions) || void 0 === DC || null === (DC = DC.events) || void 0 === DC || null === (DC = DC.values) || void 0 === DC ? void 0 : DC.length)
    }
    const Dc = (CC, DC) => {
        if (!(CC => {
            try {
              new RegExp(CC)
            } catch (CC) {
              return !1
            }
            return !0
          })(DC)) return !1;
        try {
          return new RegExp(DC).test(CC)
        } catch (CC) {
          return !1
        }
      },
      lc = CC => CC.toLowerCase(),
      oc = {
        exact: (CC, DC) => DC.some((DC => CC.some((CC => DC === CC)))),
        is_not: (CC, DC) => DC.every((DC => CC.every((CC => DC !== CC)))),
        regex: (CC, DC) => DC.some((DC => CC.some((CC => Dc(DC, CC))))),
        not_regex: (CC, DC) => DC.every((DC => CC.every((CC => !Dc(DC, CC))))),
        icontains: (CC, DC) => DC.map(lc).some((DC => CC.map(lc).some((CC => DC.includes(CC))))),
        not_icontains: (CC, DC) => DC.map(lc).every((DC => CC.map(lc).every((CC => !DC.includes(CC))))),
        gt: (CC, DC) => DC.some((DC => {
          const lC = parseFloat(DC);
          return !isNaN(lC) && CC.some((CC => lC > parseFloat(CC)))
        })),
        lt: (CC, DC) => DC.some((DC => {
          const lC = parseFloat(DC);
          return !isNaN(lC) && CC.some((CC => lC < parseFloat(CC)))
        }))
      };

    function ac(CC, DC) {
      return !CC || Object.entries(CC).every((CC => {
        let [lC, oC] = CC;
        const aC = null == DC ? void 0 : DC[lC];
        if (null == aC) return !1;
        const PC = oc[oC.operator];
        return !!PC && PC(oC.values.map(String), [String(aC)])
      }))
    }

    function Pc(CC, DC, lC) {
      return tL({
        distinct_id: CC,
        userPropertiesToSet: DC,
        userPropertiesToSetOnce: lC
      })
    }
    const Ac = "custom",
      Kc = "i.posthog.com",
      Lc = /^\/static\//,
      vc = ["/s/", "/e/", "/i/"];
    var bc = class {
      constructor(CC) {
        this._regionCache = {}, this.instance = CC
      }
      get apiHost() {
        const CC = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === CC ? "https://us.i.posthog.com" : CC
      }
      get flagsApiHost() {
        const CC = this.instance.config.flags_api_host;
        return CC ? CC.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var CC;
        let DC = null === (CC = this.instance.config.ui_host) || void 0 === CC ? void 0 : CC.replace(/\/$/, "");
        return DC || (DC = this.apiHost.replace(`.${Kc}`, ".posthog.com")), "https://app.posthog.com" === DC ? "https://us.posthog.com" : DC
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : Ac), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(CC) {
        if (!Lc.test(CC)) return;
        const DC = this.instance.config.asset_host;
        return "string" == typeof DC && DC.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(CC) {
        const DC = FL(CC);
        return DC ? DC.protocol + "//" + DC.host + DC.pathname : void 0
      }
      _prepareEndpoint(CC, DC, lC) {
        if ("ui" === CC) return lC;
        let oC = lC;
        const aC = this.instance.config.rewriteRequestPath;
        if (aC) {
          var PC;
          const CC = (null === (PC = FL(lC)) || void 0 === PC ? void 0 : PC.href) || lC;
          oC = aC(new URL(CC)).toString()
        }
        if (aC && "api" === CC && vc.some((CC => 0 === DC.indexOf(CC)))) {
          const CC = this._urlKey(oC);
          if (CC) {
            const DC = this.apiHost;
            let lC = this._ingestionEndpoints;
            (null == lC ? void 0 : lC.apiHost) === DC && lC.rewriteRequestPath === aC || (lC = {
              apiHost: DC,
              rewriteRequestPath: aC,
              urls: new Set
            }, this._ingestionEndpoints = lC), lC.urls.add(CC)
          }
        }
        return oC
      }
      isIngestionEndpoint(CC) {
        const DC = this._ingestionEndpoints,
          lC = this._urlKey(CC);
        return (null == DC ? void 0 : DC.apiHost) === this.apiHost && DC.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!lC && DC.urls.has(lC)
      }
      endpointFor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (DC && (DC = "/" === DC[0] ? DC : `/${DC}`), "ui" === CC) return this._prepareEndpoint(CC, DC, this.uiHost + DC);
        if ("flags" === CC) return this._prepareEndpoint(CC, DC, this.flagsApiHost + DC);
        if ("assets" === CC) {
          const lC = this._staticAssetHostOverride(DC);
          if (lC) return this._prepareEndpoint(CC, DC, `${lC}${DC}`)
        }
        if (this.region === Ac) return this._prepareEndpoint(CC, DC, this.apiHost + DC);
        const lC = Kc + DC;
        switch (CC) {
          case "assets":
            return this._prepareEndpoint(CC, DC, `https://${this.region}-assets.${lC}`);
          case "api":
            return this._prepareEndpoint(CC, DC, `https://${this.region}.${lC}`)
        }
      }
    };
    const cc = FA("[Surveys]"),
      hc = CC => {
        try {
          const DC = (CC => ((CC, DC) => `seenSurvey_${function(CC){return CC.current_iteration&&CC.current_iteration>0?`${CC.id}_${CC.current_iteration}`:CC.id}(DC)}`)(0, CC))(CC);
          if (localStorage.getItem(DC)) return;
          localStorage.setItem(DC, "true")
        } catch (CC) {
          cc.error("Failed to persist survey seen state", CC)
        }
      },
      kc = [Ev, nv, xv],
      Qc = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: Zv
      },
      rc = FA("[PostHog ExternalIntegrations]"),
      yc = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var ic = class {
      constructor(CC) {
        this._instance = CC
      }
      _loadScript(CC, DC) {
        var lC, oC;
        null === (lC = Kl.__PosthogExtensions__) || void 0 === lC || null === (oC = lC.loadExternalDependency) || void 0 === oC || oC.call(lC, this._instance, CC, (CC => {
          if (CC) return rc.error("failed to load script", CC);
          DC()
        }))
      }
      startIfEnabledOrStop() {
        var CC;
        for (const [aC, PC] of Object.entries(null !== (CC = this._instance.config.integrations) && void 0 !== CC ? CC : {})) {
          var DC, lC, oC;
          PC && !(null === (DC = Kl.__PosthogExtensions__) || void 0 === DC || null === (DC = DC.integrations) || void 0 === DC ? void 0 : DC[aC]) && this._loadScript(yc[aC], (() => {
            var CC;
            null === (CC = Kl.__PosthogExtensions__) || void 0 === CC || null === (CC = CC.integrations) || void 0 === CC || null === (CC = CC[aC]) || void 0 === CC || CC.start(this._instance)
          })), !PC && (null === (lC = Kl.__PosthogExtensions__) || void 0 === lC || null === (lC = lC.integrations) || void 0 === lC ? void 0 : lC[aC]) && (null === (oC = Kl.__PosthogExtensions__) || void 0 === oC || null === (oC = oC.integrations) || void 0 === oC || null === (oC = oC[aC]) || void 0 === oC || oC.stop())
        }
      }
    };
    const Xc = "autocapture",
      Rc = "featureFlags",
      Ec = "logs",
      xc = "surveys";
    var nc = class {
        constructor(CC) {
          this._instance = CC
        }
        initialize() {}
        get(CC) {
          const DC = this._instance.persistence;
          if ("string" == typeof CC) return null == DC ? void 0 : DC.get_property(CC);
          const lC = {};
          for (const oC of CC) {
            const CC = null == DC ? void 0 : DC.get_property(oC);
            wl(CC) || (lC[oC] = CC)
          }
          return lC
        }
        set(CC, DC) {
          var lC;
          null === (lC = this._instance.persistence) || void 0 === lC || lC.register("string" == typeof CC ? {
            [CC]: DC
          } : CC)
        }
        remove(CC) {
          var DC;
          null === (DC = this._instance.persistence) || void 0 === DC || DC.unregister(CC)
        }
      },
      wc = class {
        constructor(CC) {
          this.instance = CC, this._logger = tA, this.kv = new nc(CC), this.onEvent = CC => Tv(this.instance._addCaptureHook(((DC, lC) => {
            if (lC) try {
              CC({
                event: DC,
                properties: lC.properties
              })
            } catch (CC) {
              this._logger.error("Browser extension event listener failed", CC)
            }
          }))), this.onRemoteConfig = CC => {
            const DC = DC => {
                try {
                  CC(DC)
                } catch (CC) {
                  this._logger.error("Browser extension remote config listener failed", CC)
                }
              },
              lC = this.instance._internalEventEmitter.on("extensionsRemoteConfig", DC);
            return this.instance._lastRemoteConfig && DC(this.instance._lastRemoteConfig), Tv(lC)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var CC;
          return null !== (CC = this.instance.get_property("$device_id")) && void 0 !== CC ? CC : this.distinctId
        }
        get deviceId() {
          const CC = this.instance.get_property(uC);
          return "string" == typeof CC ? CC : void 0
        }
        get library() {
          return {
            name: PC.LIB_NAME,
            version: PC.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var CC, DC;
          return null !== (CC = null === (DC = this.instance.persistence) || void 0 === DC ? void 0 : DC.get_initial_props()) && void 0 !== CC ? CC : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var CC, DC, lC, oC, aC;
            const PC = null === (CC = this.instance.sessionManager) || void 0 === CC ? void 0 : CC.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (DC = null == PC ? void 0 : PC.sessionId) && void 0 !== DC ? DC : "",
              windowId: null !== (lC = null == PC ? void 0 : PC.windowId) && void 0 !== lC ? lC : "",
              sessionStartTimestamp: null !== (oC = null == PC ? void 0 : PC.sessionStartTimestamp) && void 0 !== oC ? oC : 0,
              lastActivityTimestamp: null !== (aC = null == PC ? void 0 : PC.lastActivityTimestamp) && void 0 !== aC ? aC : 0
            }
          } catch (CC) {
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
          return El(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(CC) {
          let DC;
          switch (CC) {
            case Rc:
            case "featureFlagsCommon":
              DC = this.instance.featureFlags;
              break;
            case Ec:
              DC = this.instance.logs;
              break;
            case xc:
              DC = this.instance.surveys;
              break;
            case Xc:
              DC = this.instance.autocapture
          }
          return DC
        }
        capture(CC, DC, lC) {
          lC ? this.instance.capture(CC, DC, {
            timestamp: lC.timestamp,
            uuid: lC.uuid,
            $set: lC.set,
            $set_once: lC.setOnce
          }) : this.instance.capture(CC, DC)
        }
        registerDynamicEventProperties(CC) {
          return Tv(this.instance._registerExtensionEventProperties(CC))
        }
        sendRequest(CC) {
          var DC = this;
          return Hl((function*(CC) {
            let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var oC;
            const aC = null !== (oC = lC.target) && void 0 !== oC ? oC : "api",
              PC = DC.instance.requestRouter.endpointFor(aC, CC),
              AC = "api" === aC && "/i/v1/logs" === CC,
              KC = {
                method: lC.method,
                url: lC.query ? ub(PC, lC.query) : PC,
                data: lC.body,
                headers: lC.headers,
                timeout: lC.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: lC.transport,
                compression: lC.compression,
                compressionFallback: "flags" === lC.target && "best-available" === lC.compression ? vl.Base64 : void 0,
                timestampMode: lC.sentAt
              };
            return AC && (KC.batchKey = "logs"), "sendBeacon" === lC.transport ? (DC.instance._send_request(KC), {
              statusCode: 202
            }) : new Promise((CC => {
              KC.callback = CC, DC.instance._send_request(KC)
            }))
          })).apply(this, arguments)
        }
      };
    const uc = {};
    let jc = 0;
    const Sc = () => {},
      Bc = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      sc = "Surveys module not available",
      Zc = "sanitize_properties is deprecated. Use before_send instead",
      Uc = "Invalid value for property_denylist config: ",
      Tc = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      dc = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      Mc = CC => "$" === CC.charAt(0) && !hl(dc, CC),
      Ic = /^[A-Za-z0-9_-]{1,400}$/,
      ec = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      qc = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      tc = ["token", "distinct_id", SD],
      Fc = "posthog",
      Jc = CC => {
        const DC = {};
        return CC && "unset" !== CC ? ("2025-11-30" > CC || (DC.strictMinimumDuration = !0), "2026-05-30" > CC || (DC.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > CC || (DC.streamNetworkBody = !0), "2026-08-30" > CC || (DC.captureJsonLd = !0), DC) : DC
      },
      Oc = CC => {
        var DC;
        return Ea({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: gA(null == pD ? void 0 : pD.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: Sc,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != CC ? CC : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: Cl && ul(null == Cl ? void 0 : Cl.search) && -1 !== Cl.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == zD || null === (DC = zD.location) || void 0 === DC ? void 0 : DC.protocol),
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
          on_request_error(CC) {
            tA.error("Bad HTTP status: " + CC.statusCode + " " + CC.text)
          },
          get_device_id: CC => CC,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: HD,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: Sc
        }, (CC => ({
          rageclick: CC && CC >= "2026-05-30" ? {
            content_ignorelist: fK,
            ignore_text_selection: !0
          } : !CC || "2025-11-30" > CC || {
            content_ignorelist: !0
          },
          capture_pageview: !CC || "2025-05-24" > CC || "history_change",
          session_recording: Jc(CC),
          external_scripts_inject_target: CC && CC >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: CC && CC >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: CC && CC >= "2026-05-30" ? 250 : 0,
          split_storage: !(!CC || "2026-05-30" > CC),
          detect_google_search_app: !(!CC || "2026-05-30" > CC),
          disable_capture_url_hashes: !(!CC || "2026-06-25" > CC),
          cookieWinsOnConflict: !(!CC || "unset" === CC || "2026-08-29" > CC)
        }))(CC))
      },
      Vc = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      Hc = CC => {
        const DC = {};
        for (const [aC, PC] of Vc) wl(CC[aC]) || (DC[PC] = CC[aC]);
        const lC = VA({}, DC, CC),
          oC = CC.__preview_external_dependency_versioned_paths;
        return wl(oC) || (wl(CC.strict_script_versioning) && (lC.strict_script_versioning = !!oC), ul(oC) && wl(CC.asset_host) && (lC.asset_host = oC)), Rl(CC.property_blacklist) && (wl(CC.property_denylist) ? lC.property_denylist = CC.property_blacklist : Rl(CC.property_denylist) ? lC.property_denylist = [...CC.property_blacklist, ...CC.property_denylist] : tA.error(Uc + CC.property_denylist)), lC
      };
    var Wc = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(CC) {
          tA.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = CC
        }
      },
      mc = class CC {
        _removeExtension(CC) {
          if (!CC) return;
          const DC = this._extensions.indexOf(CC); - 1 !== DC && this._extensions.splice(DC, 1)
        }
        _replaceExtension(CC, DC) {
          var lC;
          return this._removeExtension(CC), this._extensions.push(DC), null === (lC = DC.initialize) || void 0 === lC || lC.call(DC), DC
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const CC = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!CC && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let DC, lC, oC;
          CC ? (DC = `persistence is set to '${this.config.persistence}'`, lC = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", oC = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (DC = "persistence is disabled (disable_persistence is true)", lC = "on every page load", oC = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${DC} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${lC}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${oC}`)
        }
        _syncCookielessIdentity() {
          const CC = this.persistence;
          if (!CC || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || CC.load(!0);
          const DC = this.get_distinct_id();
          if (!DC || "$posthog_cookieless" === DC) {
            const DC = this.config.get_device_id(aK());
            this.register({
              distinct_id: DC,
              $device_id: DC
            }), CC.set_property(XD, OD)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var CC, DC;
          return null !== (CC = null === (DC = this.featureFlags) || void 0 === DC ? void 0 : DC.hasLoadedFlags) && void 0 !== CC && CC
        }
        get flagsEndpointWasHit() {
          var CC, DC;
          return null !== (CC = null === (DC = this.featureFlags) || void 0 === DC ? void 0 : DC.hasLoadedFlags) && void 0 !== CC && CC
        }
        constructor() {
          var DC;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new Wc, this._personProcessingSetOncePropertiesSent = !1, this.version = PC.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new fb, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = Oc(), this.SentryIntegration = BL, this.sentryIntegration = CC => function(CC, DC) {
            const lC = SL(CC, DC);
            return {
              name: jL,
              processEvent: CC => lC(CC)
            }
          }(this, CC), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new Hb(this), this.pageViewManager = new sL(this), this.rateLimiter = new qv(this), this.requestRouter = new bc(this), this.consent = new SK(this), this.externalIntegrations = new ic(this);
          const lC = null !== (DC = CC.__defaultExtensionClasses) && void 0 !== DC ? DC : {};
          this.featureFlags = lC.featureFlags && new lC.featureFlags(this), this.toolbar = lC.toolbar && new lC.toolbar(this), this.surveys = lC.surveys && new lC.surveys(this), this.conversations = lC.conversations && new lC.conversations(this), this.logs = lC.logs && new lC.logs(this), this.metrics = lC.metrics && new lC.metrics(this), this.experiments = lC.experiments && new lC.experiments(this), this.exceptions = lC.exceptions && new lC.exceptions(this), this.people = {
            set: (CC, DC, lC) => {
              const oC = ul(CC) ? {
                [CC]: DC
              } : CC;
              this.setPersonProperties(oC), null == lC || lC({})
            },
            set_once: (CC, DC, lC) => {
              const oC = ul(CC) ? {
                [CC]: DC
              } : CC;
              this.setPersonProperties(void 0, oC), null == lC || lC({})
            }
          }, this.on("eventCaptured", (CC => tA.info(`send "${null==CC?void 0:CC.event}"`, CC)))
        }
        init(DC, lC, oC) {
          if (oC && oC !== Fc) {
            var aC;
            const PC = null !== (aC = uc[oC]) && void 0 !== aC ? aC : new CC;
            return PC._init(DC, lC, oC), uc[oC] = PC, uc[Fc][oC] = PC, PC
          }
          return this._init(DC, lC, oC)
        }
        _init(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            lC = arguments.length > 2 ? arguments[2] : void 0;
          var oC, aC, AC;
          const KC = ul(CC) ? CC.trim() : "";
          if (!KC) return tA.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var LC;
          if (this.__loaded) return KC !== (null === (LC = this.config) || void 0 === LC ? void 0 : LC.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${KC}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = Oc(DC.defaults), DC.debug = this._checkLocalStorageForDebug(DC.debug), this._originalUserConfig = DC, this._triggered_notifs = [], DC.person_profiles ? this._initialPersonProfilesConfig = DC.person_profiles : DC.process_person && (this._initialPersonProfilesConfig = DC.process_person);
          const vC = Oc(DC.defaults),
            bC = Hc(DC),
            cC = VA({}, vC, bC, {
              name: lC,
              token: KC
            });
          xl(vC.rageclick) && xl(bC.rageclick) && (cC.rageclick = VA({}, vC.rageclick, bC.rageclick)), xl(vC.session_recording) && xl(bC.session_recording) && (cC.session_recording = VA({}, vC.session_recording, bC.session_recording)), this.set_config(cC), this.config.on_xhr_error && tA.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = DC.disable_compression ? void 0 : iv.GZipJS;
          const hC = this._is_persistence_disabled(),
            kC = !this._inCookielessMode();
          if (this.persistence = new yv(this.config, hC, !0, kC), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new yv(Ea(Ea({}, this.config), {}, {
              persistence: "sessionStorage"
            }), hC, !1, kC), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !hC && jK._is_supported()) {
            const CC = jK._parse(this._sessionRegisteredPropertiesStorageKey);
            Rl(CC) && CC.forEach((CC => {
              ul(CC) && this._sessionRegisteredPropKeys.add(CC)
            }))
          } else jK._remove(this._sessionRegisteredPropertiesStorageKey);
          const QC = Ea({}, this.persistence.props),
            rC = Ea({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new Jb(((CC, DC) => this._send_retriable_request(CC, DC)), this.config.request_queue_config), this._retryQueue = new Vb(this), this.__request_queue = [];
          const yC = this._inCookielessMode();
          yC || (this.sessionManager = new zb(this), this.sessionPropsManager = new mb(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((CC, DC, lC) => {
            ((null == lC ? void 0 : lC.activityTimeout) || (null == lC ? void 0 : lC.sessionPastMaximumLength) || (null == lC ? void 0 : lC.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (tA.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(yC)
          }), 0)) : (tA.info("Initializing extensions synchronously"), this._initExtensions(yC)), PC.DEBUG = PC.DEBUG || this.config.debug, PC.DEBUG && tA.info("Starting in debug mode", {
            this: this,
            config: DC,
            thisC: Ea({}, this.config),
            p: QC,
            s: rC
          }), this.config.identity_distinct_id && !(null === (oC = DC.bootstrap) || void 0 === oC ? void 0 : oC.distinctID) && (DC.bootstrap = Ea(Ea({}, DC.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const iC = null === (aC = DC.bootstrap) || void 0 === aC ? void 0 : aC.distinctID;
          if (this._hasStableInitialDistinctId = !!iC && !jl(iC), null === (AC = DC.bootstrap) || void 0 === AC ? void 0 : AC.distinctID) {
            const CC = DC.bootstrap.distinctID,
              lC = this.get_distinct_id(),
              oC = this.persistence.get_property(XD);
            if (DC.bootstrap.isIdentifiedID && null != lC && lC !== CC && "anonymous" === oC) this.identify(CC);
            else if (DC.bootstrap.isIdentifiedID && null != lC && lC !== CC && "identified" === oC) tA.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const lC = this.config.get_device_id(aK()),
                oC = DC.bootstrap.isIdentifiedID ? lC : CC;
              this.persistence.set_property(XD, DC.bootstrap.isIdentifiedID ? VD : OD), this.register({
                distinct_id: CC,
                $device_id: oC
              })
            }
          }
          if (yC) this.register_once({
            distinct_id: jD,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const CC = this.config.get_device_id(aK());
            this.register_once({
              distinct_id: CC,
              $device_id: CC
            }, ""), this.persistence.set_property(XD, OD)
          }
          return zA(zD, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), zA(zD, "pageshow", (() => {
            var CC;
            this._isPageUnloading = !1, this._isShutdown || null === (CC = this._retryQueue) || void 0 === CC || CC.resume()
          })), DC.segment ? uL(this, (() => this._loaded())) : this._loaded(), El(this.config._onCapture) && this.config._onCapture !== Sc && (tA.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (CC => this.config._onCapture(CC.event, CC)))), this.config.ip && tA.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return Nb.apply(this, arguments)
          }().then((CC => {
            CC && this.register({
              [jC]: CC
            })
          })).catch(Sc), this
        }
        _isSharedExtension(CC) {
          const DC = CC;
          return ul(DC.name) && El(DC.setup)
        }
        _enrollExtension(CC, DC) {
          var lC = this;
          this._isSharedExtension(CC) ? DC.push(Hl((function*() {
            try {
              yield CC.setup(lC._getBrowserClientAdapter())
            } catch (lC) {
              tA.error(`Failed to set up extension "${CC.name}"`, lC);
              try {
                var DC;
                yield null === (DC = CC.dispose) || void 0 === DC ? void 0 : DC.call(CC)
              } catch (DC) {
                tA.error(`Failed to dispose extension "${CC.name}"`, DC)
              }
            }
          }))) : this._extensions.push(CC)
        }
        _enrollFeatureFlags() {
          var DC, lC, oC, aC = this;
          const PC = null !== (DC = null === (lC = this.config.__extensionClasses) || void 0 === lC ? void 0 : lC.featureFlags) && void 0 !== DC ? DC : null === (oC = CC.__defaultExtensionClasses) || void 0 === oC ? void 0 : oC.featureFlags;
          var AC, KC, LC;
          if (PC)
            if (this.featureFlags && this.featureFlags instanceof PC || (null === (AC = this._featureFlagsReloadingUnsubscribe) || void 0 === AC || AC.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new PC(this)), El(this.featureFlags.onReloading) && El(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const CC = this.featureFlags;
                Hl((function*() {
                  try {
                    yield CC.setup(aC._getBrowserClientAdapter())
                  } catch (DC) {
                    tA.error("Failed to set up feature flags", DC);
                    const oC = aC._featureFlagsReloadingUnsubscribe;
                    aC._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == oC || oC()
                    } catch (CC) {
                      tA.error("Failed to unsubscribe feature flag reloading", CC)
                    }
                    try {
                      yield CC.dispose()
                    } catch (CC) {
                      tA.error("Failed to dispose feature flags", CC)
                    }
                  }
                }))()
              }
            } else null === (KC = (LC = this.featureFlags).initialize) || void 0 === KC || KC.call(LC)
        }
        _initExtensions(DC) {
          const lC = performance.now(),
            oC = Ea(Ea({}, CC.__defaultExtensionClasses), this.config.__extensionClasses),
            aC = [];
          var PC, AC, KC, LC, vC, bC, cC, hC;
          oC.exceptions && this._extensions.push(this.exceptions = null !== (PC = this.exceptions) && void 0 !== PC ? PC : new oC.exceptions(this)), oC.historyAutocapture && this._extensions.push(this.historyAutocapture = new oC.historyAutocapture(this)), oC.tracingHeaders && this._extensions.push(this.tracingHeaders = new oC.tracingHeaders(this)), oC.siteApps && this._extensions.push(this.siteApps = new oC.siteApps(this)), oC.sessionRecording && !DC && this._extensions.push(this.sessionRecording = new oC.sessionRecording(this)), this.config.disable_scroll_properties || aC.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), oC.autocapture && this._enrollExtension(this.autocapture = new oC.autocapture(this), aC), oC.surveys && this._enrollExtension(this.surveys = null !== (AC = this.surveys) && void 0 !== AC ? AC : new oC.surveys(this), aC), oC.logs && this._enrollExtension(this.logs = null !== (KC = this.logs) && void 0 !== KC ? KC : new oC.logs(this), aC), oC.metrics && this._extensions.push(this.metrics = null !== (LC = this.metrics) && void 0 !== LC ? LC : new oC.metrics(this)), oC.conversations && this._extensions.push(this.conversations = null !== (vC = this.conversations) && void 0 !== vC ? vC : new oC.conversations(this)), oC.productTours && this._extensions.push(this.productTours = new oC.productTours(this)), oC.heatmaps && this._extensions.push(this.heatmaps = new oC.heatmaps(this)), oC.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new oC.webVitalsAutocapture(this)), oC.exceptionObserver && this._extensions.push(this.exceptionObserver = new oC.exceptionObserver(this)), oC.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new oC.deadClicksAutocapture(this, xL)), oC.toolbar && this._extensions.push(this.toolbar = null !== (bC = this.toolbar) && void 0 !== bC ? bC : new oC.toolbar(this)), oC.experiments && this._extensions.push(this.experiments = null !== (cC = this.experiments) && void 0 !== cC ? cC : new oC.experiments(this)), oC.webMCP && this._extensions.push(this.webMCP = null !== (hC = this.webMCP) && void 0 !== hC ? hC : new oC.webMCP(this)), this._extensions.forEach((CC => {
            CC.initialize && aC.push((() => {
              var DC;
              null === (DC = CC.initialize) || void 0 === DC || DC.call(CC)
            }))
          })), aC.push((() => {
            if (this._pendingRemoteConfig) {
              const CC = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((DC => {
                var lC;
                return null === (lC = DC.onRemoteConfig) || void 0 === lC ? void 0 : lC.call(DC, CC)
              }))
            }
          })), this._processInitTaskQueue(aC, lC)
        }
        _processInitTaskQueue(CC, DC) {
          for (; CC.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - DC >= 30 && CC.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(CC, DC)
            }), 0));
            const lC = CC.shift();
            if (lC) try {
              lC()
            } catch (CC) {
              tA.error("Error initializing extension:", CC)
            }
          }
          const lC = Math.round(performance.now() - DC);
          this.register_for_session({
            [BD]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [sD]: lC
          }), this.config.__preview_deferred_init_extensions && tA.info(`PostHog extensions initialized (${lC}ms)`)
        }
        _onRemoteConfig(CC) {
          if (!pD || !pD.body) return tA.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(CC)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = CC), this._lastRemoteConfig = CC, this.compression = void 0, CC.ok) {
            var DC;
            const lC = CC.config;
            lC.supportedCompression && !this.config.disable_compression && (this.compression = hl(lC.supportedCompression, iv.GZipJS) ? iv.GZipJS : hl(lC.supportedCompression, iv.Base64) ? iv.Base64 : void 0), (null === (DC = lC.analytics) || void 0 === DC ? void 0 : DC.endpoint) && (this.analyticsDefaultEndpoint = lC.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : HD
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", CC), this._extensions.forEach((DC => {
            var lC;
            return null === (lC = DC.onRemoteConfig) || void 0 === lC ? void 0 : lC.call(DC, CC)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (CC) {
            tA.critical("`loaded` function failed", CC)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == Cl ? void 0 : Cl.hostname)) {
            const CC = Cl.hostname,
              DC = this.config.internal_or_test_user_hostname;
            ("string" == typeof DC ? CC === DC : DC.test(CC)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new Fv(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var CC;
          this.is_capturing() && this.config.request_batching && (null === (CC = this._requestQueue) || void 0 === CC || CC.enable())
        }
        _dom_loaded() {
          this.is_capturing() && JA(this.__request_queue, (CC => this._send_retriable_request(CC))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var CC, DC, lC, oC, aC, PC;
          this._isPageUnloading = !0, null === (CC = this.surveys) || void 0 === CC || null === (DC = CC.handlePageUnload) || void 0 === DC || DC.call(CC), null === (lC = this.metrics) || void 0 === lC || lC.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(fD), null === (oC = this.logs) || void 0 === oC || oC.flushLogs("sendBeacon"), null === (aC = this._requestQueue) || void 0 === aC || aC.unload(), null === (PC = this._retryQueue) || void 0 === PC || PC.unload()) : this._shouldCapturePageleave() && this.capture(fD, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(CC) {
          Fb(this, CC)
        }
        _send_retriable_request(CC, DC) {
          this._retryQueue ? this._retryQueue.retriableRequest(CC, DC) : this._send_request(DC ? Ea(Ea({}, CC), {}, {
            transport: DC
          }) : CC)
        }
        _execute_array(CC) {
          jc++;
          try {
            let DC;
            const lC = [],
              oC = [],
              aC = [];
            JA(CC, (CC => {
              if (CC)
                if (DC = CC[0], Rl(DC)) aC.push(CC);
                else if (El(CC)) try {
                CC.call(this)
              } catch (DC) {
                tA.error("Error executing queued PostHog call", CC, DC)
              } else Rl(CC) && "alias" === DC ? lC.push(CC) : Rl(CC) && -1 !== DC.indexOf("capture") && El(this[DC]) ? aC.push(CC) : oC.push(CC)
            }));
            const PC = function(CC, DC) {
              JA(CC, (function(CC) {
                try {
                  if (Rl(CC[0])) {
                    let lC = DC;
                    OA(CC, (function(CC) {
                      lC = lC[CC[0]].apply(lC, CC.slice(1))
                    }))
                  } else DC[CC[0]].apply(DC, CC.slice(1))
                } catch (DC) {
                  tA.error("Error executing queued PostHog call", CC, DC)
                }
              }))
            };
            PC(lC, this), PC(oC, this), PC(aC, this)
          } finally {
            jc--
          }
        }
        push(DC) {
          if (jc > 0 && Rl(DC) && ul(DC[0])) {
            const lC = CC.prototype[DC[0]];
            El(lC) && lC.apply(this, DC.slice(1))
          } else this._execute_array([DC])
        }
        get _facebookClickIdChannel() {
          return {
            property: sC,
            persistenceKey: ZC,
            cookieName: "_fbc",
            pattern: ec,
            register: (CC, DC) => {
              var lC;
              return null === (lC = this.persistence) || void 0 === lC ? void 0 : lC.register({
                [ZC]: {
                  value: CC,
                  delivered: DC
                }
              })
            },
            unregister: () => {
              var CC;
              return null === (CC = this.persistence) || void 0 === CC ? void 0 : CC.unregister(ZC)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: UC,
            persistenceKey: TC,
            cookieName: "_fbp",
            pattern: qc,
            register: (CC, DC) => {
              var lC;
              return null === (lC = this.persistence) || void 0 === lC ? void 0 : lC.register({
                [TC]: {
                  value: CC,
                  delivered: DC
                }
              })
            },
            unregister: () => {
              var CC;
              return null === (CC = this.persistence) || void 0 === CC ? void 0 : CC.unregister(TC)
            }
          }
        }
        _getPersistedMetaIdentifier(CC) {
          var DC;
          const lC = null === (DC = this.persistence) || void 0 === DC ? void 0 : DC.get_property(CC.persistenceKey);
          return ul(lC) && CC.pattern.test(lC) ? {
            value: lC,
            delivered: !1
          } : xl(lC) && ul(lC.value) && CC.pattern.test(lC.value) ? {
            value: lC.value,
            delivered: !0 === lC.delivered
          } : void 0
        }
        _storeMetaIdentifier(CC, DC, lC) {
          return DC === (null == lC ? void 0 : lC.value) ? {
            value: DC,
            pending: !lC.delivered
          } : (CC.register(DC, !1), {
            value: DC,
            pending: !0
          })
        }
        _readMetaCookie(CC) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const DC = NA(CC.cookieName);
          return ul(DC) && CC.pattern.test(DC) ? DC : void 0
        }
        _updateFacebookClickId(CC, DC, lC, oC) {
          if (!this.persistence) return;
          const aC = this._facebookClickIdChannel;
          this.persistence.refreshKey(aC.persistenceKey);
          const PC = this._getPersistedMetaIdentifier(aC);
          if (oC) return void aC.unregister();
          if (lC) return ul(DC) && ec.test(DC) ? this._storeMetaIdentifier(aC, DC, PC) : void aC.unregister();
          const AC = ul(CC) && Ic.test(CC) ? CC : void 0,
            KC = this._readMetaCookie(aC);
          return KC && ((CC, DC, lC) => {
            const oC = CC.split(".");
            if (DC) return oC[3] === DC;
            if (!lC) return !0;
            const aC = lC.value.split(".");
            return oC[3] === aC[3] || Number(oC[2]) > Number(aC[2])
          })(KC, AC, PC) ? this._storeMetaIdentifier(aC, KC, PC) : AC ? (null == PC ? void 0 : PC.value.split(".")[3]) === AC ? {
            value: PC.value,
            pending: !PC.delivered
          } : this._storeMetaIdentifier(aC, `fb.1.${Date.now()}.${AC}`, PC) : PC ? {
            value: PC.value,
            pending: !PC.delivered
          } : void 0
        }
        _updateFacebookBrowserId(CC, DC, lC) {
          if (!this.persistence) return;
          const oC = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(oC.persistenceKey);
          const aC = this._getPersistedMetaIdentifier(oC);
          if (lC) return void oC.unregister();
          if (DC) return ul(CC) && qc.test(CC) ? this._storeMetaIdentifier(oC, CC, aC) : void oC.unregister();
          const PC = this._readMetaCookie(oC);
          return PC ? this._storeMetaIdentifier(oC, PC, aC) : aC ? {
            value: aC.value,
            pending: !aC.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(CC, DC) {
          if (!this.persistence) return;
          this.persistence.refreshKey(CC.persistenceKey);
          const lC = this._getPersistedMetaIdentifier(CC);
          (null == lC ? void 0 : lC.value) !== DC || lC.delivered || CC.register(DC, !0)
        }
        capture(CC, DC, lC) {
          var oC, aC;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void tA.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (wl(CC) || !ul(CC)) return void tA.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === CC && this._inCookielessMode()) return;
          const PC = !this.config.opt_out_useragent_filter && this._is_bot();
          if (PC && !this.config.__preview_capture_bot_pageviews) return;
          const AC = (null == lC ? void 0 : lC.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == AC ? void 0 : AC.isRateLimited) return void tA.critical("This capture call is ignored due to client rate limiting.");
          let KC;
          (null == DC ? void 0 : DC.$current_url) && !ul(null == DC ? void 0 : DC.$current_url) && (tA.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == DC || delete DC.$current_url), "$exception" !== CC || (null == lC ? void 0 : lC._originatedFromCaptureException) || tA.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (KC = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const LC = new Date,
            vC = (null == lC ? void 0 : lC.timestamp) || LC,
            bC = ba(null == lC ? void 0 : lC.uuid, aK);
          let cC = {
            uuid: bC,
            event: CC,
            properties: this.calculateEventProperties(CC, DC || {}, vC, bC)
          };
          "$pageview" === CC && this.config.__preview_capture_bot_pageviews && PC && (cC.event = "$bot_pageview", cC.properties.$browser_type = "bot"), AC && (cC.properties.$lib_rate_limit_remaining_tokens = AC.remainingTokens);
          const hC = "$feature_flag_called" === CC && !1 === cC.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == lC ? void 0 : lC.$set) && !hC && (cC.$set = null == lC ? void 0 : lC.$set);
          const kC = xl(null == DC ? void 0 : DC.$set) ? DC.$set : void 0,
            QC = Rl(null == DC ? void 0 : DC.$unset) ? DC.$unset : [],
            rC = (null == lC ? void 0 : lC.$unset) || [],
            yC = CC => {
              var DC;
              const oC = !!(null == lC ? void 0 : lC.$set) && CC in lC.$set;
              return {
                hasProvided: oC || !!kC && CC in kC,
                provided: oC ? null == lC || null === (DC = lC.$set) || void 0 === DC ? void 0 : DC[CC] : null == kC ? void 0 : kC[CC],
                unset: -1 !== QC.indexOf(CC) || -1 !== rC.indexOf(CC)
              }
            },
            iC = yC(sC),
            XC = yC(UC),
            RC = [{
              channel: this._facebookClickIdChannel,
              hasProvided: iC.hasProvided,
              update: this._updateFacebookClickId(null == KC ? void 0 : KC.fbclid, iC.provided, iC.hasProvided, iC.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: XC.hasProvided,
              update: this._updateFacebookBrowserId(XC.provided, XC.hasProvided, XC.unset)
            }];
          for (const {
              channel: sC,
              hasProvided: UC,
              update: TC
            }
            of RC) TC && !0 === cC.properties.$process_person_profile && TC.pending && !UC && !hC && (cC.$set = Ea({
            [sC.property]: TC.value
          }, cC.$set));
          const EC = null == lC ? void 0 : lC.$unset;
          EC && (cC.$unset = EC);
          const xC = hC ? void 0 : this._calculate_set_once_properties(null == lC ? void 0 : lC.$set_once, CC !== gD, CC === GD);
          if (xC && (cC.$set_once = xC), (null == lC ? void 0 : lC._noTruncate) || (nC = this.config.properties_string_max_length, cC = function(CC, DC) {
              const lC = new Set;
              return function CC(oC, aC) {
                if (oC !== Object(oC)) return DC ? DC(oC) : oC;
                if (lC.has(oC)) return;
                let PC;
                if (lC.add(oC), Rl(oC)) PC = [], JA(oC, (DC => {
                  PC.push(CC(DC))
                }));
                else {
                  const DC = {};
                  OA(el(oC) ? fA(oC) : oC, ((oC, aC) => {
                    lC.has(oC) || (DC[aC] = CC(oC, aC))
                  })), PC = DC
                }
                return PC
              }(CC)
            }(cC, (CC => ul(CC) ? CC.slice(0, nC) : CC))), cC.timestamp = vC, wl(null == lC ? void 0 : lC.timestamp) || (cC.properties.$event_time_override_provided = !0, cC.properties.$event_time_override_system_time = LC), hC && (cC.properties = function(CC) {
              let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const lC = {},
                oC = DC => {
                  void 0 !== CC[DC] && (lC[DC] = CC[DC])
                };
              return iP.forEach(oC), DC.forEach(oC), lC
            }(cC.properties, tc)), CC === uv || CC === jv) {
            const lC = null == DC ? void 0 : DC[Sv],
              oC = null == DC ? void 0 : DC[Bv];
            hc({
              id: lC,
              current_iteration: oC
            }), cC.$set = Ea(Ea({}, cC.$set), {}, {
              [pb({
                id: lC,
                current_iteration: oC
              }, CC === jv ? "responded" : "dismissed")]: !0
            })
          } else CC === wv && (cC.$set = Ea(Ea({}, cC.$set), {}, {
            [sv]: (new Date).toISOString()
          }));
          var nC;
          if (CC === dv) {
            const CC = null == DC ? void 0 : DC[Iv];
            CC && (cC.$set = Ea(Ea({}, cC.$set), {}, {
              [`${Mv}/${CC}`]: (new Date).toISOString()
            }))
          }
          const wC = Ea(Ea({}, cC.properties.$set), cC.$set);
          if (nl(wC) || this.setPersonPropertiesForFlags(wC), !Bl(this.config.before_send)) {
            const CC = this._runBeforeSend(cC);
            if (!CC) return;
            cC = CC, cC.uuid = ba(cC.uuid, aK)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && Mc(CC) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const uC = RC.filter((CC => {
            let {
              channel: DC,
              update: lC
            } = CC;
            var oC, aC, PC;
            const AC = null !== (oC = null === (aC = cC.$set) || void 0 === aC ? void 0 : aC[DC.property]) && void 0 !== oC ? oC : xl(null === (PC = cC.properties) || void 0 === PC ? void 0 : PC.$set) ? cC.properties.$set[DC.property] : void 0;
            return (null == lC ? void 0 : lC.pending) && AC === lC.value
          }));
          this._internalEventEmitter.emit("eventCaptured", cC);
          const jC = null !== (oC = null == lC ? void 0 : lC._url) && void 0 !== oC ? oC : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            SC = "recordings" === (null == lC ? void 0 : lC._batchKey) || /\/s\/(?:\?|$)/.test(jC),
            BC = Ea(Ea(Ea({
              method: "POST",
              url: jC,
              data: cC,
              compression: "best-available",
              preferSyncCompression: null == lC ? void 0 : lC.send_instantly,
              timestampMode: SC ? "body" : "capture-body",
              batchKey: null == lC ? void 0 : lC._batchKey
            }, SC && (null === (aC = cC.properties) || void 0 === aC ? void 0 : aC.$session_id) ? {
              batchGroup: cC.properties.$session_id + (cC.properties.$window_id ? `-${cC.properties.$window_id}` : "")
            } : {}), (null == lC ? void 0 : lC.transport) ? {
              transport: lC.transport
            } : {}), uC.length ? {
              fireCallbackOnDrop: !0,
              callback: CC => {
                if (CC.statusCode >= 200 && 300 > CC.statusCode)
                  for (const {
                      channel: DC,
                      update: lC
                    }
                    of uC) this._markMetaIdentifierDelivered(DC, lC.value)
              }
            } : {});
          if (!this.config.request_batching || lC && !(null == lC ? void 0 : lC._batchKey) || (null == lC ? void 0 : lC.send_instantly)) {
            var ZC;
            let CC;
            !BC.transport && !BC.callback && nl(null !== (ZC = this.config.request_headers) && void 0 !== ZC ? ZC : {}) && this._isPageUnloading && (CC = "sendBeacon"), this._send_retriable_request(BC, CC)
          } else this._requestQueue.enqueue(BC);
          return cC
        }
        _addCaptureHook(CC) {
          return this.on("eventCaptured", (DC => CC(DC.event, DC)))
        }
        getExtension(CC) {
          var DC;
          return null === (DC = this._browserClientAdapter) || void 0 === DC ? void 0 : DC.getExtension(CC)
        }
        _getBrowserClientAdapter() {
          var CC;
          return null !== (CC = this._browserClientAdapter) && void 0 !== CC ? CC : this._browserClientAdapter = new wc(this)
        }
        _registerExtensionEventProperties(CC) {
          this._extensionEventPropertyProducers.push(CC);
          let DC = !0;
          return () => {
            if (!DC) return;
            DC = !1;
            const lC = this._extensionEventPropertyProducers.indexOf(CC); - 1 !== lC && this._extensionEventPropertyProducers.splice(lC, 1)
          }
        }
        _processCookieIdentityChange() {
          let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var DC, lC, oC;
          return !!(null === (DC = this.persistence) || void 0 === DC ? void 0 : DC.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (oC = this.sessionPersistence) || void 0 === oC || oC.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (lC = this.featureFlags) || void 0 === lC || lC.reset(), CC && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(CC, DC, lC, oC, PC) {
          if (lC = lC || new Date, !this.persistence || !this.sessionPersistence) return DC;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const AC = PC ? void 0 : this.persistence.remove_event_timer(CC);
          let KC = Ea({}, DC);
          if (KC.token = this.config.token, KC.$config_defaults = this.config.defaults, this._inCookielessMode() && (KC[SD] = !0), "$snapshot" === CC) {
            const CC = Ea(Ea({}, this.persistence.properties()), this.sessionPersistence.properties());
            return KC.distinct_id = CC.distinct_id, (!ul(KC.distinct_id) && !sl(KC.distinct_id) || jl(KC.distinct_id)) && tA.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), KC
          }
          const LC = function(CC, DC, lC) {
            let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var PC, AC, KC, LC;
            if (!Pl) return {};
            const vC = CC ? [...HL, ...DC || []] : [],
              [bC, cC] = No(Pl),
              [hC, kC] = function(CC) {
                for (let DC = 0; la.length > DC; DC++) {
                  const [lC, oC, aC] = la[DC], PC = CC.match(lC);
                  if (PC) {
                    const DC = aC && CC.match(aC) || PC;
                    return [oC, (null == DC ? void 0 : DC[1]) || ""]
                  }
                }
                return ["", ""]
              }(Pl),
              QC = function() {
                const CC = "u" > typeof navigator ? navigator : void 0;
                return (null == CC ? void 0 : CC.brave) ? {
                  brave: !0
                } : {}
              }(),
              rC = {};
            wl(lC) || (rC.detectGoogleSearchApp = lC);
            const yC = {},
              iC = null === (PC = navigator) || void 0 === PC || null === (PC = PC.userAgentData) || void 0 === PC ? void 0 : PC.platform,
              XC = null === (AC = navigator) || void 0 === AC ? void 0 : AC.maxTouchPoints,
              RC = null == zD || null === (KC = zD.screen) || void 0 === KC ? void 0 : KC.width,
              EC = null == zD || null === (LC = zD.screen) || void 0 === LC ? void 0 : LC.height,
              xC = null == zD ? void 0 : zD.devicePixelRatio;
            wl(iC) || (yC.userAgentDataPlatform = iC), wl(XC) || (yC.maxTouchPoints = XC), wl(RC) || (yC.screenWidth = RC), wl(EC) || (yC.screenHeight = EC), wl(xC) || (yC.devicePixelRatio = xC);
            const nC = VA(mA({
              $os: bC,
              $os_version: cC,
              $browser: Go(Pl, navigator.vendor, QC, rC),
              $webview_app: hC,
              $webview_app_version: kC,
              $device: po(Pl),
              $device_type: Ca(Pl, yC),
              $timezone: ML(),
              $timezone_offset: ov()
            }), {
              $current_url: OL(oC ? ha(null == Cl ? void 0 : Cl.href) : null == Cl ? void 0 : Cl.href, vC, mL),
              $host: null == Cl ? void 0 : Cl.host,
              $pathname: null == Cl ? void 0 : Cl.pathname,
              $raw_user_agent: Pl.length > 1e3 ? Pl.substring(0, 997) + "..." : Pl,
              $browser_version: zo(Pl, navigator.vendor, QC, rC),
              $browser_language: YL(),
              $browser_language_prefix: NL(),
              $screen_height: null == zD ? void 0 : zD.screen.height,
              $screen_width: null == zD ? void 0 : zD.screen.width,
              $viewport_height: null == zD ? void 0 : zD.innerHeight,
              $viewport_width: null == zD ? void 0 : zD.innerWidth,
              $lib: aC.LIB_NAME,
              $lib_version: aC.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return aC.SDK_DIST_CHANNEL && (nC.$sdk_dist_channel = aC.SDK_DIST_CHANNEL), nC
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: CC,
              windowId: DC
            } = this.sessionManager.checkAndGetSessionAndWindowId(PC, lC.getTime(), !0);
            KC.$session_id = CC, KC.$window_id = DC
          }
          this.sessionPropsManager && VA(KC, this.sessionPropsManager.getSessionProps());
          try {
            var vC;
            if (this.sessionRecording) {
              const DC = this.sessionRecording.sdkDebugProperties,
                lC = !this._replayDebugPropertiesPaused && Mc(CC);
              for (const CC in DC)(lC || hl(Tc, CC)) && (KC[CC] = DC[CC])
            }
            KC.$sdk_debug_retry_queue_size = null === (vC = this._retryQueue) || void 0 === vC ? void 0 : vC.length
          } catch (CC) {
            KC.$sdk_debug_error_capturing_properties = String(CC)
          }
          let bC;
          if (this.requestRouter.region === Ac && (KC.$lib_custom_api_host = this.config.api_host), bC = "$pageview" !== CC || PC ? "$pageleave" !== CC || PC ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(lC) : this.pageViewManager.doPageView(lC, oC), KC = VA(KC, bC), "$pageview" === CC && pD && (KC.title = pD.title), !wl(AC)) {
            const CC = lC.getTime() - AC;
            KC.$duration = parseFloat((CC / 1e3).toFixed(3))
          }
          Pl && this.config.opt_out_useragent_filter && (KC.$browser_type = this._is_bot() ? "bot" : "browser");
          const cC = this.persistence.properties(),
            hC = this.sessionPersistence.properties(),
            kC = KC.$groups,
            QC = cC.$groups;
          xl(kC) && !nl(kC) && (KC.$groups = Ea(Ea({}, xl(QC) ? QC : {}), kC)), OA(["$referrer", "$referring_domain"], (CC => {
            CC in cC && delete hC[CC]
          }));
          const rC = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const aC of this._extensionEventPropertyProducers.slice()) try {
              VA(rC, aC())
            } catch (CC) {
              tA.error("Failed to produce browser extension event properties", CC)
            }
          KC = VA({}, LC, cC, hC, Ea(Ea({}, rC), KC)), KC.$is_identified = this._isIdentified(), Rl(this.config.property_denylist) ? OA(this.config.property_denylist, (function(CC) {
            delete KC[CC]
          })) : tA.error(Uc + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const yC = this.config.sanitize_properties;
          yC && (tA.error(Zc), KC = yC(KC, CC));
          const iC = this._hasPersonProcessing();
          return KC.$process_person_profile = iC, iC && !PC && this._requirePersonProcessing("_calculate_event_properties"), KC
        }
        _calculate_set_once_properties(CC) {
          let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var oC;
          if (!this.persistence || !this._hasPersonProcessing()) return CC;
          if (this._personProcessingSetOncePropertiesSent && !lC) return CC;
          const aC = this.persistence.get_initial_props(),
            PC = null === (oC = this.sessionPropsManager) || void 0 === oC ? void 0 : oC.getSetOnceProps();
          let AC = VA({}, aC, PC || {}, CC || {});
          const KC = this.config.sanitize_properties;
          return KC && (tA.error(Zc), AC = KC(AC, "$set_once")), DC && (this._personProcessingSetOncePropertiesSent = !0), nl(AC) ? void 0 : AC
        }
        register(CC, DC) {
          var lC;
          null === (lC = this.persistence) || void 0 === lC || lC.register(CC, DC)
        }
        register_once(CC, DC, lC) {
          var oC;
          null === (oC = this.persistence) || void 0 === oC || oC.register_once(CC, DC, lC)
        }
        register_for_session(CC) {
          var DC, lC;
          null === (DC = this.persistence) || void 0 === DC || DC.syncCookieProperties(), this._processCookieIdentityChange(), null === (lC = this.sessionPersistence) || void 0 === lC || lC.register(CC), Object.keys(CC).forEach((CC => this._sessionRegisteredPropKeys.add(CC))), this._persistSessionRegisteredPropKeys()
        }
        unregister(CC) {
          var DC;
          null === (DC = this.persistence) || void 0 === DC || DC.unregister(CC)
        }
        unregister_for_session(CC) {
          var DC;
          null === (DC = this.sessionPersistence) || void 0 === DC || DC.unregister(CC), this._sessionRegisteredPropKeys.delete(CC), this._persistSessionRegisteredPropKeys()
        }
        _register_single(CC, DC) {
          this.register({
            [CC]: DC
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((CC => {
            var DC;
            null === (DC = this.sessionPersistence) || void 0 === DC || DC.unregister(CC)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var CC;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (CC = this.sessionPersistence) || void 0 === CC ? void 0 : CC._disabled) || !jK._is_supported()) return void jK._remove(this._sessionRegisteredPropertiesStorageKey);
          const DC = [];
          this._sessionRegisteredPropKeys.forEach((CC => DC.push(CC))), DC.length > 0 ? jK._set(this._sessionRegisteredPropertiesStorageKey, DC) : jK._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(CC, DC) {
          var lC;
          return null === (lC = this.featureFlags) || void 0 === lC ? void 0 : lC.getFeatureFlag(CC, DC)
        }
        getFeatureFlagPayload(CC) {
          var DC;
          return null === (DC = this.featureFlags) || void 0 === DC ? void 0 : DC.getFeatureFlagPayload(CC)
        }
        getFeatureFlagResult(CC, DC) {
          var lC;
          return null === (lC = this.featureFlags) || void 0 === lC ? void 0 : lC.getFeatureFlagResult(CC, DC)
        }
        getAllFeatureFlags() {
          var CC, DC;
          return null !== (CC = null === (DC = this.featureFlags) || void 0 === DC ? void 0 : DC.getAllFeatureFlags()) && void 0 !== CC ? CC : []
        }
        isFeatureEnabled(CC, DC) {
          var lC, oC;
          return null !== (lC = null === (oC = this.featureFlags) || void 0 === oC ? void 0 : oC.isFeatureEnabled(CC, DC)) && void 0 !== lC ? lC : null == DC ? void 0 : DC.defaultValue
        }
        reloadFeatureFlags() {
          var CC;
          null === (CC = this.featureFlags) || void 0 === CC || CC.reloadFeatureFlags()
        }
        updateFlags(CC, DC, lC) {
          var oC;
          null === (oC = this.featureFlags) || void 0 === oC || oC.updateFlags(CC, DC, lC)
        }
        updateEarlyAccessFeatureEnrollment(CC, DC, lC) {
          var oC;
          null === (oC = this.featureFlags) || void 0 === oC || oC.updateEarlyAccessFeatureEnrollment(CC, DC, lC)
        }
        getEarlyAccessFeatures(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            lC = arguments.length > 2 ? arguments[2] : void 0;
          var oC;
          return null === (oC = this.featureFlags) || void 0 === oC ? void 0 : oC.getEarlyAccessFeatures(CC, DC, lC)
        }
        on(CC, DC) {
          return this._internalEventEmitter.on(CC, DC)
        }
        onFeatureFlags(CC) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(CC) : (CC([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(CC) {
          return this.surveys ? this.surveys.onSurveysLoaded(CC) : (CC([], {
            isLoaded: !1,
            error: sc
          }), () => {})
        }
        onSessionId(CC) {
          var DC, lC;
          return null !== (DC = null === (lC = this.sessionManager) || void 0 === lC ? void 0 : lC.onSessionId(CC)) && void 0 !== DC ? DC : () => {}
        }
        getSurveys(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(CC, DC) : CC([], {
            isLoaded: !1,
            error: sc
          })
        }
        getActiveMatchingSurveys(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(CC, DC) : CC([], {
            isLoaded: !1,
            error: sc
          })
        }
        onActiveMatchingSurveysChanged(CC) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(CC) : (CC([], {
            isLoaded: !1,
            error: sc
          }), () => {})
        }
        renderSurvey(CC, DC) {
          var lC;
          null === (lC = this.surveys) || void 0 === lC || lC.renderSurvey(CC, DC)
        }
        displaySurvey(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qc;
          var lC;
          null === (lC = this.surveys) || void 0 === lC || lC.displaySurvey(CC, DC)
        }
        cancelPendingSurvey(CC) {
          var DC;
          null === (DC = this.surveys) || void 0 === DC || DC.cancelPendingSurvey(CC)
        }
        canRenderSurvey(CC) {
          var DC, lC;
          return null !== (DC = null === (lC = this.surveys) || void 0 === lC ? void 0 : lC.canRenderSurvey(CC)) && void 0 !== DC ? DC : {
            visible: !1,
            disabledReason: sc
          }
        }
        canRenderSurveyAsync(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var lC, oC;
          return null !== (lC = null === (oC = this.surveys) || void 0 === oC ? void 0 : oC.canRenderSurveyAsync(CC, DC)) && void 0 !== lC ? lC : Promise.resolve({
            visible: !1,
            disabledReason: sc
          })
        }
        _validateIdentifyId(CC) {
          return !CC || jl(CC) ? (tA.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === CC ? (tA.critical(`The string "${CC}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(CC.toLowerCase()) && !["undefined", "null"].includes(CC.toLowerCase()) || (tA.critical(`The string "${CC}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(CC, DC, lC) {
          if (!this.__loaded || !this.persistence) return tA.uninitializedWarning("posthog.identify");
          if (sl(CC) && (CC = CC.toString(), tA.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(CC)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const oC = this.get_distinct_id(),
            aC = this.persistence.syncCookieProperties() && this.get_distinct_id() !== oC,
            PC = this._processCookieIdentityChange(!1),
            AC = this.persistence._beginCookieSyncSuppression();
          let KC = !1;
          try {
            const oC = this.get_distinct_id();
            this.register({
              $user_id: CC
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: oC
            }, ""), CC !== oC && CC !== this.get_property("__alias") && (this.unregister(SC), this.register({
              distinct_id: CC
            }));
            const AC = (this.persistence.get_property("$user_state") || "anonymous") === OD,
              vC = CC !== oC,
              bC = !vC && AC;
            if (vC && AC) {
              var LC;
              const aC = this.config.reuseAnonymousId ? {
                distinct_id: CC
              } : {
                distinct_id: CC,
                $anon_distinct_id: oC
              };
              this.persistence.set_property(XD, VD), this.setPersonPropertiesForFlags({
                $set: DC || {},
                $set_once: lC || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", aC, {
                $set: DC || {},
                $set_once: lC || {}
              }) && (this._cachedPersonProperties = Pc(CC, DC, lC)), null === (LC = this.featureFlags) || void 0 === LC || LC.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : oC)
            } else if (bC) {
              this.persistence.set_property(XD, VD);
              const oC = DC || {},
                aC = lC || {};
              this.setPersonPropertiesForFlags({
                $set: oC,
                $set_once: aC
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: oC,
                $set_once: aC
              }) && (this._cachedPersonProperties = Pc(CC, DC, lC))
            } else(DC || lC) && this.setPersonProperties(DC, lC);
            vC || aC || PC ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(yC)) : bC && (DC || lC) && this.reloadFeatureFlags(), KC = !0
          } finally {
            AC && this.persistence._endCookieSyncSuppression(KC)
          }
        }
        setPersonProperties(CC, DC) {
          if (!CC && !DC) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const lC = Pc(this.get_distinct_id(), CC, DC);
          this._cachedPersonProperties !== lC ? (this.setPersonPropertiesForFlags({
            $set: CC || {},
            $set_once: DC || {}
          }, !0), this.capture("$set", {
            $set: CC || {},
            $set_once: DC || {}
          }) && (this._cachedPersonProperties = lC)) : tA.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(CC) {
          var DC;
          const lC = (Rl(CC) ? CC : [CC]).filter((CC => ul(CC) && CC.length > 0));
          0 !== lC.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (DC = this.featureFlags) || void 0 === DC || DC.unsetPersonPropertiesForFlags(lC, !0), this.capture("$set", {
            $unset: lC
          }), this._cachedPersonProperties = null)
        }
        group(CC, DC, lC) {
          var oC;
          if (!CC || !DC) return void tA.error("posthog.group requires a group type and group key");
          null === (oC = this.persistence) || void 0 === oC || oC.syncCookieProperties(), this._processCookieIdentityChange();
          const aC = this.getGroups(),
            PC = aC[CC] !== DC;
          if (PC && this.resetGroupPropertiesForFlags(CC), this.register({
              $groups: Ea(Ea({}, aC), {}, {
                [CC]: DC
              })
            }), (PC || lC) && this._hasPersonProcessing()) {
            const oC = {
              $group_type: CC,
              $group_key: DC
            };
            lC && (oC.$group_set = lC), this.capture(gD, oC)
          }
          lC && this.setGroupPropertiesForFlags({
            [CC]: lC
          }), PC && !lC && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(CC) {
          let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var lC;
          null === (lC = this.featureFlags) || void 0 === lC || lC.setPersonPropertiesForFlags(CC, DC)
        }
        resetPersonPropertiesForFlags() {
          let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var DC;
          null === (DC = this.featureFlags) || void 0 === DC || DC.resetPersonPropertiesForFlags(CC)
        }
        setGroupPropertiesForFlags(CC) {
          let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var lC;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (lC = this.featureFlags) || void 0 === lC || lC.setGroupPropertiesForFlags(CC, DC))
        }
        resetGroupPropertiesForFlags(CC) {
          var DC;
          null === (DC = this.featureFlags) || void 0 === DC || DC.resetGroupPropertiesForFlags(CC)
        }
        reset(CC) {
          const DC = Ul(CC) ? CC : null == CC ? void 0 : CC.resetDeviceID,
            lC = Ul(CC) || null == CC ? void 0 : CC.bootstrap;
          this._reset(DC, !1, lC)
        }
        _reset(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            lC = arguments.length > 2 ? arguments[2] : void 0;
          var oC, aC, PC, AC, KC, LC;
          if (tA.info("reset"), !this.__loaded) return tA.uninitializedWarning("posthog.reset");
          const vC = null == lC ? void 0 : lC.sessionID;
          this.config.bootstrap = lC || (null === (oC = this._originalUserConfig) || void 0 === oC ? void 0 : oC.bootstrap) || {}, null === (aC = this.featureFlags) || void 0 === aC || null === (PC = aC.updateConfig) || void 0 === PC || PC.call(aC, this.config, this._shouldDisableFlags());
          const bC = this.get_property(uC),
            cC = this.get_property(jC),
            hC = this.get_property(WC);
          null === (AC = this.sessionRecording) || void 0 === AC || AC.flushBeforeIdentityReset();
          const kC = this.is_capturing();
          DC || this.consent.reset(), DC || !kC || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const QC = null === (KC = this.persistence) || void 0 === KC || null === (LC = KC._beginCookieSyncSuppression) || void 0 === LC ? void 0 : LC.call(KC),
            rC = this._isConsentTransition;
          this._isConsentTransition = rC || DC;
          let yC = !1;
          try {
            var iC, XC, RC, EC, xC, nC, wC, SC, BC, sC, ZC, UC, TC;
            if (null === (iC = this.persistence) || void 0 === iC || iC.clear(), null === (XC = this.sessionPersistence) || void 0 === XC || XC.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), wl(hC) || null === (sC = this.persistence) || void 0 === sC || sC.register({
                $session_recording_remote_config: hC
              }), null === (RC = this.surveys) || void 0 === RC || RC.reset(), null === (EC = this.featureFlags) || void 0 === EC || EC.reset(), null === (xC = this.conversations) || void 0 === xC || xC.reset(), null === (nC = this.logs) || void 0 === nC || nC.reset(), null === (wC = this.metrics) || void 0 === wC || wC.reset(), null === (SC = this.persistence) || void 0 === SC || SC.set_property("$user_state", "anonymous"), null === (BC = this.sessionManager) || void 0 === BC || BC.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: jD,
              $device_id: null
            }, "");
            else {
              const DC = this.config.get_device_id(aK());
              this.register_once({
                distinct_id: DC,
                $device_id: CC ? DC : bC
              }, ""), CC || wl(cC) || this.register({
                [jC]: cC
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), lC && (lC.distinctID && !this._inCookielessMode() && (null === (TC = this.persistence) || void 0 === TC || TC.set_property("$user_state", lC.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: lC.distinctID
              })), null === (ZC = this.featureFlags) || void 0 === ZC || ZC.initialize(), !Bl(vC) && !(null === (UC = this.sessionManager) || void 0 === UC ? void 0 : UC.setBootstrapSessionId(vC, !0)))) {
              const CC = Ea({}, lC);
              delete CC.sessionID, this.config.bootstrap = CC
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, yC = !0
          } finally {
            var dC, MC;
            this._isConsentTransition = rC, QC && (null === (dC = this.persistence) || void 0 === dC || null === (MC = dC._endCookieSyncSuppression) || void 0 === MC || MC.call(dC, yC))
          }
          this.reloadFeatureFlags()
        }
        shutdown(CC) {
          var DC = this;
          return Hl((function*() {
            if (!DC.__loaded) return void tA.uninitializedWarning("posthog.shutdown");
            DC._isShutdown = !0, clearTimeout(DC._extensionInitTimeout), DC._extensionInitTimeout = void 0;
            const CC = DC._featureFlagsReloadingUnsubscribe;
            DC._featureFlagsReloadingUnsubscribe = void 0;
            for (const lC of [() => {
                var CC;
                return null === (CC = DC.sessionRecording) || void 0 === CC ? void 0 : CC.dispose()
              }, () => {
                var CC;
                return null === (CC = DC.logs) || void 0 === CC ? void 0 : CC.flushLogs("sendBeacon")
              }, () => {
                var CC;
                return null === (CC = DC.metrics) || void 0 === CC ? void 0 : CC.flush("sendBeacon")
              }, () => {
                var CC;
                return null === (CC = DC.metrics) || void 0 === CC ? void 0 : CC.dispose()
              }, () => {
                var CC;
                return null === (CC = DC.logs) || void 0 === CC ? void 0 : CC.dispose()
              }, () => {
                var CC;
                return null === (CC = DC.surveys) || void 0 === CC ? void 0 : CC.dispose()
              }, () => {
                var CC;
                return null === (CC = DC.autocapture) || void 0 === CC ? void 0 : CC.dispose()
              }, () => null == CC ? void 0 : CC(), () => {
                var CC;
                return null === (CC = DC._requestQueue) || void 0 === CC ? void 0 : CC.unload()
              }, () => {
                var CC;
                return null === (CC = DC._retryQueue) || void 0 === CC ? void 0 : CC.unload()
              }, () => {
                var CC;
                return null === (CC = DC.featureFlags) || void 0 === CC ? void 0 : CC.destroy()
              }, () => {
                var CC;
                return null === (CC = DC.persistence) || void 0 === CC ? void 0 : CC.destroy()
              }, () => {
                var CC;
                return null === (CC = DC.sessionPersistence) || void 0 === CC ? void 0 : CC.destroy()
              }]) try {
              const CC = lC();
              CC && El(CC.then) && CC.then(void 0, (CC => {
                tA.error("Error during shutdown", CC)
              }))
            } catch (CC) {
              tA.error("Error during shutdown", CC)
            }
          }))()
        }
        setIdentity(CC, DC) {
          var lC;
          delete this.config.identity_claims, this.config.identity_distinct_id = CC, this.config.identity_hash = DC, this.alias(CC), null === (lC = this.conversations) || void 0 === lC || lC._onIdentityChanged()
        }
        clearIdentity() {
          var CC;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (CC = this.conversations) || void 0 === CC || CC._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var CC, DC;
          return null !== (CC = null === (DC = this.sessionManager) || void 0 === DC ? void 0 : DC.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== CC ? CC : ""
        }
        get_session_replay_url(CC) {
          if (!this.sessionManager) return "";
          const {
            sessionId: DC,
            sessionStartTimestamp: lC
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let oC = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${DC}`);
          if ((null == CC ? void 0 : CC.withTimestamp) && lC) {
            var aC;
            const DC = null !== (aC = CC.timestampLookBack) && void 0 !== aC ? aC : 10;
            if (!lC) return oC;
            oC += `?t=${Math.max(Math.floor(((new Date).getTime()-lC)/1e3)-DC,0)}`
          }
          return oC
        }
        alias(CC, DC) {
          return CC === this.get_property("$people_distinct_id") ? (tA.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (wl(DC) && (DC = this.get_distinct_id()), CC !== DC ? (this._register_single(SC, CC), this.capture("$create_alias", {
            alias: CC,
            distinct_id: DC
          })) : (tA.warn("alias matches current distinct_id - skipping api call."), this.identify(CC), -1)) : void 0
        }
        set_config(CC) {
          const DC = Ea({}, this.config);
          if (xl(CC)) {
            var lC, oC, aC, AC, KC, LC, vC, bC, cC, hC, kC, QC, rC, yC;
            VA(this.config, Hc(CC));
            const xC = this._is_persistence_disabled();
            if (this.persistence) {
              const CC = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var iC, XC;
              if (CC && this.sessionPersistence !== this.persistence && (null === (iC = this.sessionPersistence) || void 0 === iC || iC.remove(), null === (XC = this.sessionPersistence) || void 0 === XC || XC.destroy()), this.persistence.update_config(this.config, DC, xC), CC) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new yv(Ea(Ea({}, this.config), {}, {
                persistence: "sessionStorage"
              }), xC, !1);
              else {
                var RC;
                null === (RC = this.sessionPersistence) || void 0 === RC || RC.update_config(Ea(Ea({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), Ea(Ea({}, DC), {}, {
                  persistence: "sessionStorage"
                }), xC)
              }
            }
            const nC = this._checkLocalStorageForDebug(this.config.debug);
            var EC;
            Ul(nC) && (this.config.debug = nC), Ul(this.config.debug) && (this.config.debug ? (PC.DEBUG = !0, cK._is_supported() && cK._set("ph_debug", !0), tA.info("set_config", {
              config: CC,
              oldConfig: DC,
              newConfig: Ea({}, this.config)
            })) : (PC.DEBUG = !1, cK._is_supported() && cK._remove("ph_debug"))), null === (lC = this.featureFlags) || void 0 === lC || null === (oC = lC.updateConfig) || void 0 === oC || oC.call(lC, this.config, this._shouldDisableFlags()), null === (aC = this.exceptionObserver) || void 0 === aC || aC.onConfigChange(), null === (AC = this.exceptions) || void 0 === AC || AC.onConfigChange(), null === (KC = this.metrics) || void 0 === KC || KC.onConfigChange(), null === (LC = this.webMCP) || void 0 === LC || LC.startIfEnabled(), null === (vC = this.sessionRecording) || void 0 === vC || vC.startIfEnabledOrStop(), null === (bC = this.tracingHeaders) || void 0 === bC || bC.startIfEnabledOrStop(), null === (cC = this.autocapture) || void 0 === cC || cC.startIfEnabled(), null === (hC = this.heatmaps) || void 0 === hC || hC.startIfEnabled(), ("capture_pageview" in CC || "disable_capture_url_hashes" in CC) && (null === (EC = this.historyAutocapture) || void 0 === EC || EC.startIfEnabledOrStop()), null === (kC = this.exceptionObserver) || void 0 === kC || kC.startIfEnabledOrStop(), null === (QC = this.deadClicksAutocapture) || void 0 === QC || QC.startIfEnabledOrStop(), null === (rC = this.surveys) || void 0 === rC || rC.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (yC = this.externalIntegrations) || void 0 === yC || yC.startIfEnabledOrStop(), !DC.segment && this.config.segment && this.persistence && uL(this, Sc, !1)
          }
        }
        _overrideSDKInfo(CC, DC) {
          PC.LIB_NAME = CC, PC.LIB_VERSION = DC
        }
        startSessionRecording(CC) {
          const DC = !0 === CC,
            lC = {
              sampling: DC || !!(null == CC ? void 0 : CC.sampling),
              linked_flag: DC || !!(null == CC ? void 0 : CC.linked_flag),
              url_trigger: DC || !!(null == CC ? void 0 : CC.url_trigger),
              event_trigger: DC || !!(null == CC ? void 0 : CC.event_trigger)
            };
          var oC, aC, PC, AC, KC;
          Object.values(lC).some(Boolean) && (null === (oC = this.sessionManager) || void 0 === oC || oC.checkAndGetSessionAndWindowId(), lC.sampling && (null === (aC = this.sessionRecording) || void 0 === aC || aC.overrideSampling()), lC.linked_flag && (null === (PC = this.sessionRecording) || void 0 === PC || PC.overrideLinkedFlag()), lC.url_trigger && (null === (AC = this.sessionRecording) || void 0 === AC || AC.overrideTrigger("url")), lC.event_trigger && (null === (KC = this.sessionRecording) || void 0 === KC || KC.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var CC;
          return !!(null === (CC = this.sessionRecording) || void 0 === CC ? void 0 : CC.started)
        }
        captureException(CC, DC) {
          try {
            if (!this.exceptions) return;
            const lC = this.exceptions.buildProperties(CC, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(Ea(Ea({}, lC), DC))
          } catch (CC) {
            return
          }
        }
        addExceptionStep(CC, DC) {
          var lC;
          null === (lC = this.exceptions) || void 0 === lC || lC.addExceptionStep(CC, DC)
        }
        captureLog(CC) {
          var DC;
          null === (DC = this.logs) || void 0 === DC || DC.captureLog(CC)
        }
        get logger() {
          var DC, lC;
          return null !== (DC = null === (lC = this.logs) || void 0 === lC ? void 0 : lC.logger) && void 0 !== DC ? DC : CC._noopLogger
        }
        startExceptionAutocapture(CC) {
          this.set_config({
            capture_exceptions: null == CC || CC
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(CC) {
          var DC, lC;
          return null !== (DC = null === (lC = this.toolbar) || void 0 === lC ? void 0 : lC.loadToolbar(CC)) && void 0 !== DC && DC
        }
        get_property(CC) {
          var DC;
          return null === (DC = this.persistence) || void 0 === DC ? void 0 : DC.props[CC]
        }
        getSessionProperty(CC) {
          var DC;
          return null === (DC = this.sessionPersistence) || void 0 === DC ? void 0 : DC.props[CC]
        }
        toString() {
          var CC;
          let DC = null !== (CC = this.config.name) && void 0 !== CC ? CC : Fc;
          return DC !== Fc && (DC = "posthog." + DC), DC
        }
        _isIdentified() {
          var CC, DC;
          return "identified" === (null === (CC = this.persistence) || void 0 === CC ? void 0 : CC.get_property("$user_state")) || "identified" === (null === (DC = this.sessionPersistence) || void 0 === DC ? void 0 : DC.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var CC, DC;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && nl(this.getGroups()) && !(null === (CC = this.persistence) || void 0 === CC || null === (CC = CC.props) || void 0 === CC ? void 0 : CC.__alias) && !(null === (DC = this.persistence) || void 0 === DC || null === (DC = DC.props) || void 0 === DC ? void 0 : DC.$epp))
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
        _requirePersonProcessing(CC) {
          return "never" === this.config.person_profiles ? (tA.error(CC + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(uD, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const CC = this.consent.isOptedOut();
          return this.config.disable_persistence || CC && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var CC, DC;
          const lC = this._is_persistence_disabled();
          var oC, aC, PC;
          return this.is_capturing() || null === (oC = this.logs) || void 0 === oC || oC._onOptOut(), (null === (CC = this.persistence) || void 0 === CC ? void 0 : CC._disabled) !== lC && (null === (aC = this.persistence) || void 0 === aC || aC.set_disabled(lC)), (null === (DC = this.sessionPersistence) || void 0 === DC ? void 0 : DC._disabled) !== lC && (null === (PC = this.sessionPersistence) || void 0 === PC || PC.set_disabled(lC)), this._persistSessionRegisteredPropKeys(), lC
        }
        opt_in_capturing(DC) {
          var lC;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var oC, aC, PC, AC, KC, LC;
              null === (oC = this.sessionRecording) || void 0 === oC || oC.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (aC = this.sessionManager) || void 0 === aC || aC.destroy(), null === (PC = this.pageViewManager) || void 0 === PC || PC.destroy(), this.sessionManager = new zb(this), this.pageViewManager = new sL(this), this.persistence && (this.sessionPropsManager = new mb(this, this.sessionManager, this.persistence));
              const DC = null !== (AC = null === (KC = this.config.__extensionClasses) || void 0 === KC ? void 0 : KC.sessionRecording) && void 0 !== AC ? AC : null === (LC = CC.__defaultExtensionClasses) || void 0 === LC ? void 0 : LC.sessionRecording;
              var vC, bC;
              DC && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new DC(this)), this._lastRemoteConfig && (null === (vC = this.sessionRecording) || void 0 === vC || null === (bC = vC.onRemoteConfig) || void 0 === bC || bC.call(vC, this._lastRemoteConfig)))
            }
            var cC, hC;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (lC = this.sessionRecording) || void 0 === lC || lC.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (cC = this.surveys) || void 0 === cC || cC.loadIfEnabled()), (wl(null == DC ? void 0 : DC.captureEventName) || (null == DC ? void 0 : DC.captureEventName)) && this.capture(null !== (hC = null == DC ? void 0 : DC.captureEventName) && void 0 !== hC ? hC : "$opt_in", null == DC ? void 0 : DC.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else tA.warn(Bc)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : tA.warn(Bc)
        }
        _enterCookielessMode() {
          var CC, DC;
          const lC = this.sessionRecording;
          null == lC || lC.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: jD,
            $device_id: null
          }), this._removeExtension(lC), this.sessionRecording = void 0, null === (CC = this.sessionManager) || void 0 === CC || CC.destroy(), null === (DC = this.pageViewManager) || void 0 === DC || DC.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const CC = this.consent.consent;
          return 1 === CC ? "granted" : 0 === CC ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return ND ? Yb(ND, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          pD && ("visible" === pD.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(mD, {
            title: pD.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (pD.removeEventListener(xC, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), zA(pD, xC, this._visibilityStateListener)))
        }
        debug(CC) {
          !1 === CC ? (null == zD || zD.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == zD || zD.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const CC = this._originalUserConfig || {};
          return "advanced_disable_flags" in CC ? !!CC.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (tA.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(CC, DC, lC, oC, aC) {
            const PC = DC in CC && !Bl(CC[DC]),
              AC = lC in CC && !Bl(CC[lC]);
            return PC ? CC[DC] : !!AC && (aC && aC.warn(`Config field '${lC}' is deprecated. Please use '${DC}' instead. The old field will be removed in a future major version.`), CC[lC])
          }(CC, "advanced_disable_flags", "advanced_disable_decide", 0, tA)
        }
        _runBeforeSend(CC) {
          var DC;
          if (Bl(this.config.before_send)) return CC;
          const lC = Object.keys(null !== (DC = CC.properties) && void 0 !== DC ? DC : {}).filter(dl),
            oC = Rl(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let aC = CC;
          for (const PC of oC) try {
            if (aC = PC(aC), Bl(aC)) {
              const DC = `Event '${CC.event}' was rejected in beforeSend function`;
              return Tl(CC.event) ? tA.warn(`${DC}. This can cause unexpected behavior.`) : tA.info(DC), null
            }
            aC.properties && !nl(aC.properties) || tA.warn(`Event '${CC.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (DC) {
            return tA.error(`Error in beforeSend function for event '${CC.event}':`, DC), null
          }
          for (const PC of lC)
            if (aC.properties && Bl(aC.properties[PC])) return tA.warn(`Event '${CC.event}' had its '${PC}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return aC
        }
        getPageViewId() {
          var CC;
          return null === (CC = this.pageViewManager._currentPageview) || void 0 === CC ? void 0 : CC.pageViewId
        }
        captureTraceFeedback(CC, DC) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(CC),
            $ai_feedback_text: DC
          })
        }
        captureTraceMetric(CC, DC, lC) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(CC),
            $ai_metric_name: DC,
            $ai_metric_value: String(lC)
          })
        }
        _checkLocalStorageForDebug(CC) {
          const DC = Ul(CC) && !CC,
            lC = cK._is_supported() && "true" === cK._get("ph_debug");
          return !DC && (!!lC || CC)
        }
      };
    mc.__defaultExtensionClasses = {}, mc._noopLogger = (() => {
        const CC = () => {};
        return {
          trace: CC,
          debug: CC,
          info: CC,
          warn: CC,
          error: CC,
          fatal: CC
        }
      })(),
      function(CC, DC) {
        for (let lC = 0; DC.length > lC; lC++) CC.prototype[DC[lC]] = WA(CC.prototype[DC[lC]])
      }(mc, ["identify"]);
    var fc = class {
      constructor(CC) {
        this.disabled = !1 === CC;
        const DC = xl(CC) ? CC : {};
        this.thresholdPx = DC.threshold_px || 30, this.timeoutMs = DC.timeout_ms || 1e3, this.clickCount = DC.click_count || 3, this.clicks = []
      }
      isRageClick(CC, DC, lC) {
        if (this.disabled) return !1;
        const oC = this.clicks[this.clicks.length - 1];
        if (oC && Math.abs(CC - oC.x) + Math.abs(DC - oC.y) < this.thresholdPx && this.timeoutMs > lC - oC.timestamp) {
          if (this.clicks.push({
              x: CC,
              y: DC,
              timestamp: lC
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: CC,
          y: DC,
          timestamp: lC
        }];
        return !1
      }
    };
    const Gc = "$copy_autocapture",
      gc = FA("[AutoCapture]");

    function zc(CC, DC) {
      return DC.length > CC ? DC.slice(0, CC) + "..." : DC
    }

    function Yc(CC) {
      if (CC.previousElementSibling) return CC.previousElementSibling;
      let DC = CC;
      do {
        DC = DC.previousSibling
      } while (DC && !ZK(DC));
      return DC
    }
    var Nc = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(CC) {
          var DC;
          if (!PL(CC)) return !0;
          const lC = null !== (DC = this._refreshConfig().css_selector_ignorelist) && void 0 !== DC ? DC : WK,
            oC = new Set;
          let aC = CC;
          for (; aC;) {
            if (oC.size >= 1e3 || oC.has(aC)) return !0;
            oC.add(aC);
            const CC = aC,
              DC = eK(CC);
            if (hl(DC, "ph-no-capture") || hl(DC, "ph-sensitive") || AL(CC) || lC.some((DC => OK(CC, DC)))) return !0;
            const PC = aC.parentNode;
            aC = dK(PC) ? PC.host : PC && ZK(PC) ? PC : null
          }
          return !1
        }
        _trackPointer(CC) {
          if (!this.isEnabled || "pointercancel" === CC.type) return void this._clearPointer();
          if ("pointerdown" === CC.type) {
            this._clearPointer();
            const lC = FK(CC);
            var DC;
            return void(CC.isPrimary && 0 === CC.button && !CC.ctrlKey && lC && ZK(lC) && (this._pointerDown = {
              target: lC,
              excluded: this._isExcludedPointerTarget(lC),
              id: CC.pointerId,
              x: CC.clientX,
              y: CC.clientY,
              released: !1,
              distinctId: null === (DC = this._client) || void 0 === DC ? void 0 : DC.distinctId
            }))
          }
          const lC = this._pointerDown;
          lC && (CC.pointerId !== lC.id || Math.abs(CC.clientX - lC.x) > 5 || Math.abs(CC.clientY - lC.y) > 5 ? this._clearPointer() : "pointerup" === CC.type && (lC.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(CC) {
          var DC;
          const lC = this._pointerDown;
          this._clearPointer();
          const oC = FK(CC);
          if ((null == lC ? void 0 : lC.released) && lC.target.isConnected && lC.distinctId === (null === (DC = this._client) || void 0 === DC ? void 0 : DC.distinctId) && CC.pointerId === lC.id && (CC.detail > 0 || "touch" === CC.pointerType || "pen" === CC.pointerType) && 0 === CC.button && 5 >= Math.abs(CC.clientX - lC.x) && 5 >= Math.abs(CC.clientY - lC.y) && oC && (UK(oC, "html") || UK(oC, "body"))) {
            var aC;
            if (lC.excluded) return null;
            const CC = null !== (aC = this._refreshConfig().css_selector_ignorelist) && void 0 !== aC ? aC : WK;
            return [oC, null == pD ? void 0 : pD.documentElement, null == pD ? void 0 : pD.body].some((DC => {
              if (!DC) return !1;
              const lC = eK(DC);
              return hl(lC, "ph-no-capture") || hl(lC, "ph-sensitive") || !PL(DC) || AL(DC) || CC.some((CC => OK(DC, CC)))
            })) ? null : lC.target
          }
        }
        constructor(CC) {
          this._configSource = CC, this.name = Xc, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new fc(this._config.rageclick), this._elementSelectors = null
        }
        setup(CC) {
          this._compileUrlPatterns(), this._client = CC;
          const DC = CC.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? DC.dispose() : (this._remoteConfigSubscription = DC, this.startIfEnabled())
        }
        dispose() {
          var CC;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (CC = this._remoteConfigSubscription) || void 0 === CC || CC.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var CC, DC;
          return this._refreshConfig(), this._config.url_allowlist = null === (CC = this._config.url_allowlist) || void 0 === CC ? void 0 : CC.map((CC => new RegExp(CC))), this._config.url_ignorelist = null === (DC = this._config.url_ignorelist) || void 0 === DC ? void 0 : DC.map((CC => new RegExp(CC))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void gc.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!zD || !pD) return;
          const CC = this._domEventHandler = CC => {
            CC = CC || (null == zD ? void 0 : zD.event);
            try {
              if ("blur" === CC.type) return void this._clearPointer();
              if (0 === CC.type.indexOf("pointer")) return void this._trackPointer(CC);
              const DC = "click" === CC.type ? this._recoverClickTarget(CC) : void 0;
              if (Sl(DC)) return;
              this._captureEvent(CC, "$autocapture", DC)
            } catch (CC) {
              gc.error("Failed to capture event", CC)
            }
          };
          if (zA(zD, "blur", CC), zA(pD, "submit", CC, {
              capture: !0
            }), zA(pD, "change", CC, {
              capture: !0
            }), zA(pD, "click", CC, {
              capture: !0
            }), OA(["pointerdown", "pointermove", "pointerup", "pointercancel"], (DC => {
              zA(pD, DC, CC, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const CC = this._copiedTextHandler = CC => {
              CC = CC || (null == zD ? void 0 : zD.event);
              try {
                this._captureEvent(CC, Gc)
              } catch (CC) {
                gc.error("Failed to capture clipboard event", CC)
              }
            };
            zA(pD, "copy", CC, {
              capture: !0
            }), zA(pD, "cut", CC, {
              capture: !0
            }), zA(pD, "paste", CC, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == zD || zD.removeEventListener("blur", this._domEventHandler), OA(["pointerdown", "pointermove", "pointerup", "pointercancel"], (CC => {
            null == pD || pD.removeEventListener(CC, this._domEventHandler, !0)
          })), null == pD || pD.removeEventListener("submit", this._domEventHandler, !0), null == pD || pD.removeEventListener("change", this._domEventHandler, !0), null == pD || pD.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == pD || pD.removeEventListener("copy", this._copiedTextHandler, !0), null == pD || pD.removeEventListener("cut", this._copiedTextHandler, !0), null == pD || pD.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(CC) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !CC.ok) return void this.startIfEnabled();
          const DC = CC.config;
          DC.elementsChainAsString && (this._elementsChainAsString = DC.elementsChainAsString);
          const lC = DC.autocapture_opt_out;
          var oC;
          Ul(lC) && (null === (oC = this._client) || void 0 === oC || oC.kv.set("$autocapture_disabled_server_side", lC), this._isDisabledServerSide = lC), this.startIfEnabled()
        }
        setElementSelectors(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          CC.size ? this._elementSelectorsByOwner.set(DC, new Set(CC)) : this._elementSelectorsByOwner.delete(DC);
          const lC = new Set;
          this._elementSelectorsByOwner.forEach((CC => {
            CC.forEach((CC => lC.add(CC)))
          })), this._elementSelectors = lC
        }
        getElementSelectors(CC, DC) {
          var lC;
          const oC = [];
          return null === (lC = this._elementSelectors) || void 0 === lC || lC.forEach((lC => {
            const aC = null == pD ? void 0 : pD.querySelectorAll(lC);
            null == aC || aC.forEach((aC => {
              CC !== aC && DC !== aC || hl(oC, lC) || oC.push(lC)
            }))
          })), oC
        }
        get isEnabled() {
          var CC, DC;
          if (this._disposed) return !1;
          const lC = null === (CC = this._client) || void 0 === CC ? void 0 : CC.kv.get(MC),
            oC = this._isDisabledServerSide,
            aC = this._refreshConfig();
          if (!aC.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const PC = aC.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (Sl(oC) && !Ul(lC) && !PC) return !1;
          const AC = null !== (DC = this._isDisabledServerSide) && void 0 !== DC ? DC : !!lC;
          return !!aC.enabled && !AC
        }
        _captureEvent(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            lC = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let oC = lC || FK(CC);
          TK(oC) && (oC = oC.parentNode || null);
          const aC = this._compileUrlPatterns();
          var PC;
          "$autocapture" === DC && "click" === CC.type && CC instanceof MouseEvent && aC.rageclick && (null === (PC = this.rageclicks) || void 0 === PC ? void 0 : PC.isRageClick(CC.clientX, CC.clientY, CC.timeStamp || (new Date).getTime())) && lL(oC, aC.rageclick) && this._captureEvent(CC, "$rageclick", lC);
          const AC = DC === Gc,
            KC = AC ? Ea(Ea({}, aC), {}, {
              dom_event_allowlist: void 0
            }) : aC;
          if (oC && function(CC, DC, lC, oC, aC, PC) {
              var AC;
              if (!zD || oL(CC)) return !1;
              if ((null == lC ? void 0 : lC.url_allowlist) && !IK(lC.url_allowlist, PC)) return !1;
              if ((null == lC ? void 0 : lC.url_ignorelist) && IK(lC.url_ignorelist, PC)) return !1;
              if (null == lC ? void 0 : lC.dom_event_allowlist) {
                const CC = lC.dom_event_allowlist;
                if (CC && !CC.some((CC => DC.type === CC))) return !1
              }
              const {
                parentIsUsefulElement: KC,
                targetElementList: LC
              } = aL(CC, oC);
              if (! function(CC, DC) {
                  const lC = null == DC ? void 0 : DC.element_allowlist;
                  if (wl(lC)) return !0;
                  for (const oC of CC)
                    if (lC.some((CC => oC.tagName.toLowerCase() === CC))) return !0;
                  return !1
                }(LC, lC)) return !1;
              if (!VK(LC, null == lC ? void 0 : lC.css_selector_allowlist)) return !1;
              if (VK(LC, null !== (AC = null == lC ? void 0 : lC.css_selector_ignorelist) && void 0 !== AC ? AC : WK)) return !1;
              try {
                const lC = zD.getComputedStyle(CC);
                if (lC && "pointer" === lC.getPropertyValue("cursor") && "click" === DC.type) return !0
              } catch (CC) {}
              const vC = CC.tagName.toLowerCase();
              switch (vC) {
                case "html":
                  return !1;
                case "form":
                  return (aC || ["submit"]).indexOf(DC.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (aC || ["change", "click"]).indexOf(DC.type) >= 0;
                default:
                  return KC ? (aC || ["click"]).indexOf(DC.type) >= 0 : (aC || ["click"]).indexOf(DC.type) >= 0 && (JK.indexOf(vC) > -1 || "true" === CC.getAttribute("contenteditable"))
              }
            }(oC, CC, KC, AC, AC ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: aC.getCurrentUrl
              }
            })) {
            var LC;
            const {
              props: lC,
              explicitNoCapture: PC,
              target: AC
            } = function(CC, DC) {
              let {
                e: lC,
                maskAllElementAttributes: oC,
                maskAllText: aC,
                elementAttributeIgnoreList: PC,
                elementsChainAsString: AC,
                disableCaptureUrlHashes: KC
              } = DC;
              var LC, vC;
              if (!ZK(CC)) return {
                props: {}
              };
              const bC = [CC],
                cC = new Set([CC]);
              let hC = CC;
              for (; hC.parentNode && !UK(hC, "body") && 1e3 > bC.length;)
                if (dK(hC.parentNode)) {
                  const CC = hC.parentNode.host;
                  if (cC.has(CC)) break;
                  cC.add(CC), bC.push(CC), hC = CC
                } else {
                  if (!ZK(hC.parentNode)) break;
                  if (cC.has(hC.parentNode)) break;
                  cC.add(hC.parentNode), bC.push(hC.parentNode), hC = hC.parentNode
                } const kC = "click" === lC.type && "http://www.w3.org/2000/svg" === CC.namespaceURI ? bC.findIndex((CC => UK(CC, "button") || UK(CC, "a"))) : -1;
              kC > 0 && (aC = aC || bC.slice(0, kC + 1).some((CC => !PL(CC) || AL(CC))));
              const QC = [],
                rC = {};
              let yC, iC = !1,
                XC = !1;
              if (OA(bC, (CC => {
                  const DC = PL(CC);
                  if (UK(CC, "a") && !oC && !(null == PC ? void 0 : PC.includes("href"))) {
                    const lC = CC.getAttribute("href");
                    iC = !!(DC && lC && QL(lC)) && (KC ? ha(lC) : lC)
                  }
                  hl(eK(CC), "ph-no-capture") && (XC = !0), QC.push(function(CC, DC, lC, oC) {
                    let aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const PC = CC.tagName.toLowerCase(),
                      AC = {
                        tag_name: PC
                      };
                    JK.indexOf(PC) > -1 && !lC && (AC.$el_text = "a" === PC.toLowerCase() || "button" === PC.toLowerCase() ? zc(1024, rL(CC)) : zc(1024, tK(CC)));
                    const KC = eK(CC);
                    DC || (null == oC ? void 0 : oC.includes("class")) || 0 >= KC.length || (AC.classes = KC.filter((function(CC) {
                      return "" !== CC
                    }))), OA(CC.attributes, (function(lC) {
                      var PC;
                      if ((!AL(CC) || -1 !== ["name", "id", "class", "aria-label"].indexOf(lC.name)) && !(null == oC ? void 0 : oC.includes(lC.name)) && !DC && QL(lC.value) && (!ul(PC = lC.name) || "_ngcontent" !== PC.substring(0, 10) && "_nghost" !== PC.substring(0, 7))) {
                        let CC = lC.value;
                        "class" === lC.name && (CC = MK(CC).join(" ")), AC["attr__" + lC.name] = zc(1024, "href" === lC.name && aC ? ha(CC) : CC)
                      }
                    }));
                    let LC = 1,
                      vC = 1,
                      bC = CC;
                    for (; bC = Yc(bC);) LC++, bC.tagName === CC.tagName && vC++;
                    return AC.nth_child = LC, AC.nth_of_type = vC, AC
                  }(CC, oC, aC, PC, KC)), OA(function(CC) {
                    if (!PL(CC)) return {};
                    const DC = {};
                    return OA(CC.attributes, (function(CC) {
                      if (CC.name && 0 === CC.name.indexOf("data-ph-capture-attribute")) {
                        const lC = CC.name.replace("data-ph-capture-attribute-", ""),
                          oC = CC.value;
                        lC && oC && QL(oC) && (DC[lC] = oC)
                      }
                    })), DC
                  }(CC), ((CC, DC) => {
                    ({}).hasOwnProperty.call(rC, DC) || (rC[DC] = CC)
                  }))
                })), XC) return {
                props: {},
                explicitNoCapture: XC
              };
              if (kC > 0 && (CC = bC[kC], QC.splice(0, kC)), aC || (QC[0].$el_text = UK(CC, "a") || UK(CC, "button") ? rL(CC) : tK(CC)), iC) {
                var RC, EC;
                QC[0].attr__href = iC;
                const CC = null === (RC = FL(iC)) || void 0 === RC ? void 0 : RC.host,
                  DC = null == zD || null === (EC = zD.location) || void 0 === EC ? void 0 : EC.host;
                CC && DC && CC !== DC && (yC = iC)
              }
              return {
                props: VA((nC = lC.type, {
                  $event_type: nC,
                  $ce_version: 1
                }), AC ? {} : {
                  $elements: QC
                }, {
                  $elements_chain: (xC = QC, Rl(xC) ? function(CC) {
                    return CC.map((CC => {
                      var DC, lC;
                      let oC = "";
                      if (CC.tag_name && (oC += CC.tag_name), CC.attr_class) {
                        CC.attr_class.sort();
                        for (const DC of CC.attr_class) oC += `.${DC.replace(/"/g,"")}`
                      }
                      const aC = Ea(Ea(Ea(Ea({}, CC.text ? {
                          text: CC.text
                        } : {}), {}, {
                          "nth-child": null !== (DC = CC.nth_child) && void 0 !== DC ? DC : 0,
                          "nth-of-type": null !== (lC = CC.nth_of_type) && void 0 !== lC ? lC : 0
                        }, CC.href ? {
                          href: CC.href
                        } : {}), CC.attr_id ? {
                          attr_id: CC.attr_id
                        } : {}), CC.attributes),
                        PC = {};
                      return HA(aC).sort(((CC, DC) => {
                        let [lC] = CC, [oC] = DC;
                        return function(CC, DC) {
                          return DC > CC ? -1 : CC > DC ? 1 : 0
                        }(lC, oC)
                      })).forEach((CC => {
                        let [DC, lC] = CC;
                        return PC[iL(DC.toString())] = iL(lC.toString())
                      })), oC += ":", oC += HA(PC).map((CC => {
                        let [DC, lC] = CC;
                        return `${DC}="${lC}"`
                      })).join(""), oC
                    })).join(";")
                  }(function(CC) {
                    return CC.map((CC => {
                      var DC, lC;
                      const oC = {
                        text: null === (DC = CC.$el_text) || void 0 === DC ? void 0 : DC.slice(0, 400),
                        tag_name: CC.tag_name,
                        href: null === (lC = CC.attr__href) || void 0 === lC ? void 0 : lC.slice(0, 2048),
                        attr_class: XL(CC),
                        attr_id: CC.attr__id,
                        nth_child: CC.nth_child,
                        nth_of_type: CC.nth_of_type,
                        attributes: {}
                      };
                      return HA(CC).filter((CC => {
                        let [DC] = CC;
                        return 0 === DC.indexOf("attr__")
                      })).forEach((CC => {
                        let [DC, lC] = CC;
                        return oC.attributes[DC] = lC
                      })), oC
                    }))
                  }(xC)) : "")
                }, (null === (LC = QC[0]) || void 0 === LC ? void 0 : LC.$el_text) ? {
                  $el_text: null === (vC = QC[0]) || void 0 === vC ? void 0 : vC.$el_text
                } : {}, yC && "click" === lC.type ? {
                  $external_click_url: yC
                } : {}, rC),
                target: CC
              };
              var xC, nC
            }(oC, {
              e: CC,
              maskAllElementAttributes: aC.maskAllElementAttributes,
              maskAllText: aC.maskAllText,
              elementAttributeIgnoreList: aC.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: aC.disableCaptureUrlHashes
            });
            if (PC) return !1;
            const KC = this.getElementSelectors(oC, AC);
            if (KC && KC.length > 0 && (lC.$element_selectors = KC), DC === Gc) {
              const DC = CC.type || "clipboard";
              if ("paste" !== DC) {
                var vC, bC;
                const CC = null == zD || null === (vC = zD.getSelection()) || void 0 === vC ? void 0 : vC.toString(),
                  DC = qK(CC);
                if (!DC) return !1;
                lC.$selected_content = DC, lC.$clipboard_text_length = null !== (bC = null == CC ? void 0 : CC.length) && void 0 !== bC ? bC : 0
              }
              lC.$copy_type = DC
            }
            return null === (LC = this._client) || void 0 === LC || LC.capture(DC, lC), !0
          }
        }
        isBrowserSupported() {
          return El(null == pD ? void 0 : pD.querySelectorAll)
        }
      },
      pc = class {
        constructor(CC) {
          this._instance = CC
        }
        refresh(CC) {
          const DC = this._instance.config,
            lC = xl(DC.autocapture) ? DC.autocapture : void 0;
          CC.enabled = !!DC.autocapture, CC.rageclick = DC.rageclick, CC.maskAllElementAttributes = DC.mask_all_element_attributes, CC.maskAllText = DC.mask_all_text, CC.disableCaptureUrlHashes = DC.disable_capture_url_hashes, CC.getCurrentUrl = DC.get_current_url, CC.remoteRequestsDisabled = this._instance._shouldDisableFlags(), CC.url_allowlist = null == lC ? void 0 : lC.url_allowlist, CC.url_ignorelist = null == lC ? void 0 : lC.url_ignorelist, CC.dom_event_allowlist = null == lC ? void 0 : lC.dom_event_allowlist, CC.element_allowlist = null == lC ? void 0 : lC.element_allowlist, CC.css_selector_allowlist = null == lC ? void 0 : lC.css_selector_allowlist, CC.css_selector_ignorelist = null == lC ? void 0 : lC.css_selector_ignorelist, CC.element_attribute_ignorelist = null == lC ? void 0 : lC.element_attribute_ignorelist, CC.capture_copied_text = null == lC ? void 0 : lC.capture_copied_text
        }
      };
    const Ch = FA("[ExceptionAutocapture]"),
      Dh = () => {},
      lh = CC => {
        var DC;
        if (El(CC)) return null !== (DC = CC.__posthog_layer__) && void 0 !== DC ? DC : CC.__rrweb_layer__
      };

    function oh(CC, DC, lC) {
      try {
        if (!(DC in CC)) return Dh;
        const oC = {
            next: CC[DC]
          },
          aC = lC((function() {
            for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
            return oC.next.apply(this, DC)
          }));
        return El(aC) && (aC.prototype = aC.prototype || {}, Object.defineProperties(aC, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: oC
          }
        })), CC[DC] = aC, () => {
          if (CC[DC] === aC) return void(CC[DC] = oC.next);
          let lC = CC[DC],
            PC = lh(lC);
          for (; PC;) {
            if (PC.next === aC) return void(PC.next = oC.next);
            lC = PC.next, PC = lh(lC)
          }
        }
      } catch (CC) {
        return Dh
      }
    }
    const ah = FA("[TracingHeaders]"),
      Ph = FA("[Web Vitals]"),
      Ah = 9e5,
      Kh = ["CLS", "FCP", "INP", "LCP"],
      Lh = ["INP", "LCP"],
      vh = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      bh = "disabled",
      ch = "lazy_loading",
      hh = FA("[SessionRecording]"),
      kh = [ZD, UD, TD, dD, MD, ID, eD, qD, tD],
      Qh = FA("[Heatmaps]");

    function rh(CC) {
      return xl(CC) && "clientX" in CC && "clientY" in CC && sl(CC.clientX) && sl(CC.clientY)
    }
    const yh = FA("[Product Tours]"),
      ih = CC => {
        var DC;
        return !CC.config.disable_product_tours && !!(null === (DC = CC.persistence) || void 0 === DC ? void 0 : DC.get_property(OC))
      },
      Xh = ["$set_once", "$set"],
      Rh = FA("[SiteApps]"),
      Eh = "Error while initializing PostHog app with config id ",
      xh = (CC, DC) => (null == CC ? void 0 : CC.then) ? CC.then(DC) : DC(CC),
      nh = "SDK is not enabled or survey functionality is not yet loaded",
      wh = "Disabled. Not loading surveys.";
    var uh = class {
      constructor(CC, DC) {
        this._configSource = CC, this._initialClientState = DC, this.name = xc, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = CC => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!CC.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), cc.warn("Remote config unavailable. Not loading surveys.");
          const DC = CC.config.surveys;
          if (Bl(DC)) return cc.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = Ul(DC) ? DC : DC.length > 0, cc.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = CC => {
          this._activeMatchingSurveyCallbacks.slice().forEach((DC => this._notifyActiveMatchingSurveyCallback(DC, CC)))
        }
      }
      setup(CC) {
        if (!this._disposed) return this._initializingClient = CC, xh(CC.kv.initialize(), (() => {
          if (this._initializingClient !== CC || this._disposed) return;
          this._initializingClient = void 0, this._client = CC;
          const DC = CC.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? DC.dispose() : (this._remoteConfigSubscription = DC, this.loadIfEnabled())
        }))
      }
      dispose() {
        var CC, DC, lC, oC, aC;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (CC = this._remoteConfigSubscription) || void 0 === CC || CC.dispose(), this._remoteConfigSubscription = void 0, null === (DC = this._surveyEventReceiver) || void 0 === DC || DC.dispose(), this._surveyEventReceiver = null, null === (lC = this._surveyManager) || void 0 === lC || null === (oC = lC.dispose) || void 0 === oC || oC.call(lC), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((CC => {
          CC.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (aC = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === aC || aC.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((CC => clearTimeout(CC))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var CC, DC;
        null === (CC = this._surveyManager) || void 0 === CC || null === (DC = CC.clearInMemoryInProgressSurveyState) || void 0 === DC || DC.call(CC);
        try {
          var lC;
          null === (lC = this._surveyEventReceiver) || void 0 === lC || lC.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const CC = [];
          for (let DC = 0; DC < localStorage.length; DC++) {
            const lC = localStorage.key(DC);
            ((null == lC ? void 0 : lC.startsWith("seenSurvey_")) || (null == lC ? void 0 : lC.startsWith("inProgressSurvey_"))) && CC.push(lC)
          }
          CC.forEach((CC => localStorage.removeItem(CC)))
        } catch (CC) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const CC = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void cc.info("Already initializing surveys, skipping...");
        if (CC.disableSurveys) return void cc.info(wh);
        if (CC.cookielessMode && this._configSource.isOptedOut()) return void cc.info("Not loading surveys in cookieless mode without consent.");
        const DC = this._configSource.getExtensions();
        if (!DC) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (wl(this._isSurveysEnabled) && !CC.advancedEnableSurveys) return;
        const lC = this._isSurveysEnabled || CC.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const CC = DC.generateSurveys;
          if (CC) return this._completeSurveyInitialization(CC, lC), void(this._isInitializingSurveys = !1);
          const oC = DC.loadExternalDependency;
          if (!oC) return this._handleSurveyLoadError(JD), void(this._isInitializingSurveys = !1);
          oC((CC => {
            try {
              if (this._disposed) return;
              const DC = this._configSource.getExtensions();
              CC || !(null == DC ? void 0 : DC.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", CC) : this._completeSurveyInitialization(DC.generateSurveys, lC)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (CC) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", CC), CC
        }
      }
      _completeSurveyInitialization(CC, DC) {
        var lC, oC;
        if (this._disposed) return;
        this._surveyManager = CC(DC), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const aC = null === (lC = null !== (oC = this._client) && void 0 !== oC ? oC : this._initialClientState) || void 0 === lC ? void 0 : lC.kv.get(AD);
        aC && this._registerEventOrActionBasedSurveys(aC), cc.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(CC, DC) {
        this._surveyInitializationFailed = !0, cc.error(CC, DC), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: CC
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: CC
        })
      }
      onSurveysLoaded(CC) {
        return this._surveyCallbacks.push(CC), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((DC => DC !== CC))
        }
      }
      getSurveys(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var lC;
        const oC = null !== (lC = this._client) && void 0 !== lC ? lC : this._initialClientState;
        if (!oC || this._disposed) return;
        if (this._config.disableSurveys) return cc.info(wh), CC([]);
        const aC = oC.kv.get(AD);
        if (aC && !DC) return CC(aC, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((DC => {
          let {
            surveys: lC,
            context: oC
          } = DC;
          this._disposed || CC(lC, oC)
        })).catch((CC => cc.error("Error in survey callback", CC)));
        const PC = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: oC.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((CC => {
          try {
            return this._handleSurveyResponse(oC, CC)
          } catch (CC) {
            return cc.error("Error processing surveys response", CC), this._handleSurveyResponse(oC, {
              statusCode: 0,
              error: CC
            })
          }
        }), (CC => this._handleSurveyResponse(oC, {
          statusCode: 0,
          error: CC
        })));
        this._getSurveysInFlightPromise = PC;
        const AC = () => {
          this._getSurveysInFlightPromise === PC && (this._getSurveysInFlightPromise = null)
        };
        PC.then((DC => {
          AC(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(DC.context), CC(DC.surveys, DC.context))
        }), AC).catch((CC => cc.error("Error in survey callback", CC)))
      }
      _sendSurveysRequest(CC, DC) {
        const lC = this._client;
        return lC ? lC.sendRequest(CC, DC) : new Promise((CC => CC({
          statusCode: 0,
          error: new Error(nh)
        })))
      }
      _handleSurveyResponse(CC, DC) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: nh
          }
        };
        const lC = DC.statusCode;
        if (200 !== lC || !DC.json) {
          const CC = `Surveys API could not be loaded, status: ${lC}`;
          return 0 !== lC ? cc.error(CC) : DC.error || cc.warn(CC), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: CC
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const oC = DC.json.surveys || [];
        return CC.kv.set({
          [AD]: oC,
          [KD]: Date.now()
        }), this._registerEventOrActionBasedSurveys(oC), {
          surveys: oC,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(CC) {
        var DC;
        const lC = CC.filter((CC => function(CC) {
          return !(!CC.start_date || CC.end_date)
        }(CC) && (Cc(CC) || function(CC) {
          var DC;
          return !!(null === (DC = CC.conditions) || void 0 === DC || null === (DC = DC.actions) || void 0 === DC || null === (DC = DC.values) || void 0 === DC ? void 0 : DC.length)
        }(CC))));
        null === (DC = this._surveyEventReceiver) || void 0 === DC || DC.replace(lC)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var CC, DC;
        const lC = null === (CC = null !== (DC = this._client) && void 0 !== DC ? DC : this._initialClientState) || void 0 === CC ? void 0 : CC.kv.get(KD);
        return sl(lC) && Date.now() - lC > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return sl(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(CC, DC) {
        var lC;
        const oC = {
          id: CC,
          current_iteration: null !== (lC = null == DC ? void 0 : DC.iteration) && void 0 !== lC ? lC : null
        };
        hc(oC);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (CC) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(CC) {
        for (const DC of this._surveyCallbacks) try {
          if (!CC.isLoaded) return DC([], CC);
          this.getSurveys(DC)
        } catch (CC) {
          cc.error("Error in survey callback", CC)
        }
      }
      getActiveMatchingSurveys(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!Bl(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(CC, DC);
        cc.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(CC) {
        var DC, lC;
        if (this._disposed) return () => {};
        const oC = {
          callback: CC,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(oC), this._startActiveMatchingSurveyConditions();
        const aC = null === (DC = null !== (lC = this._client) && void 0 !== lC ? lC : this._initialClientState) || void 0 === DC ? void 0 : DC.kv.get(AD);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !aC && !Bl(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(oC, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(oC), () => {
          var CC;
          oC.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((CC => CC !== oC)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (CC = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === CC || CC.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var CC, DC, lC;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (CC = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== CC || (this._activeMatchingSurveyConditionsUnsubscribe = null === (DC = (lC = this._configSource).onMatchingConditionsChanged) || void 0 === DC ? void 0 : DC.call(lC, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(CC, DC) {
        if (this._disposed || !CC.active) return;
        const lC = ++CC.revision,
          oC = oC => {
            if (!this._disposed && CC.active && lC === CC.revision) try {
              const lC = null != DC ? DC : {
                  isLoaded: !0
                },
                aC = JSON.stringify([oC, lC]);
              if (aC === CC.lastResult) return;
              CC.lastResult = aC, CC.callback(oC, lC)
            } catch (CC) {
              cc.error("Error in active matching surveys callback", CC)
            }
          };
        try {
          DC && !DC.isLoaded ? oC([]) : this.getActiveMatchingSurveys(oC)
        } catch (CC) {
          cc.error("Error in active matching surveys callback", CC)
        }
      }
      _getSurveyById(CC) {
        let DC = null;
        return this.getSurveys((lC => {
          var oC;
          DC = null !== (oC = lC.find((DC => DC.id === CC))) && void 0 !== oC ? oC : null
        })), DC
      }
      _checkSurveyEligibility(CC) {
        if (Bl(this._surveyManager)) return {
          eligible: !1,
          reason: nh
        };
        const DC = "string" == typeof CC ? this._getSurveyById(CC) : CC;
        return DC ? this._surveyManager.checkSurveyEligibility(DC) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(CC) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (Bl(this._surveyManager)) return {
          eligible: !1,
          reason: nh
        };
        const DC = "string" == typeof CC ? this._getSurveyById(CC) : CC;
        return DC ? this._surveyManager.checkSurveyRenderability(DC) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(CC) {
        if (Bl(this._surveyManager)) return cc.warn("init was not called"), {
          visible: !1,
          disabledReason: nh
        };
        const DC = this._checkSurveyRenderability(CC);
        return {
          visible: DC.eligible,
          disabledReason: DC.reason
        }
      }
      canRenderSurveyAsync(CC, DC) {
        return Bl(this._surveyManager) ? (cc.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: nh
        })) : new Promise((lC => {
          this.getSurveys((DC => {
            var oC;
            const aC = null !== (oC = DC.find((DC => DC.id === CC))) && void 0 !== oC ? oC : null;
            if (aC) {
              const CC = this._checkSurveyRenderability(aC);
              lC({
                visible: CC.eligible,
                disabledReason: CC.reason
              })
            } else lC({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), DC)
        }))
      }
      renderSurvey(CC, DC, lC) {
        var oC;
        if (!this._configSource.isCapturing()) return;
        if (Bl(this._surveyManager)) return void cc.warn("init was not called");
        const aC = "string" == typeof CC ? this._getSurveyById(CC) : CC;
        if (!(null == aC ? void 0 : aC.id)) return void cc.warn("Survey not found");
        if (!kc.includes(aC.type)) return void cc.warn(`Surveys of type ${aC.type} cannot be rendered in the app`);
        const PC = null == pD ? void 0 : pD.querySelector(DC);
        if (PC) {
          if (null === (oC = aC.appearance) || void 0 === oC ? void 0 : oC.surveyPopupDelaySeconds) {
            cc.info(`Rendering survey ${aC.id} with delay of ${aC.appearance.surveyPopupDelaySeconds} seconds`);
            const CC = setTimeout((() => {
              var DC, oC;
              this._renderTimeouts.delete(CC), !this._disposed && this._configSource.isCapturing() && (cc.info(`Rendering survey ${aC.id} with delay of ${null===(DC=aC.appearance)||void 0===DC?void 0:DC.surveyPopupDelaySeconds} seconds`), null === (oC = this._surveyManager) || void 0 === oC || oC.renderSurvey(aC, PC, lC), cc.info(`Survey ${aC.id} rendered`))
            }), 1e3 * aC.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(CC)
          }
          this._surveyManager.renderSurvey(aC, PC, lC)
        } else cc.warn("Survey element not found")
      }
      displaySurvey(CC, DC) {
        var lC;
        if (!this._configSource.isCapturing()) return;
        if (Bl(this._surveyManager)) return void cc.warn("init was not called");
        const oC = this._getSurveyById(CC);
        if (!oC) return void cc.warn("Survey not found");
        let aC = oC;
        if ((null === (lC = oC.appearance) || void 0 === lC ? void 0 : lC.surveyPopupDelaySeconds) && DC.ignoreDelay && (aC = Ea(Ea({}, oC), {}, {
            appearance: Ea(Ea({}, oC.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), DC.displayType !== Zv && DC.initialResponses && cc.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === DC.ignoreConditions) {
          const CC = this._checkSurveyEligibility(oC);
          if (!CC.eligible) return void cc.warn("Survey is not eligible to be displayed: ", CC.reason)
        }
        DC.displayType !== Uv ? this._surveyManager.handlePopoverSurvey(aC, DC) : this.renderSurvey(aC, DC.selector, DC.properties)
      }
      cancelPendingSurvey(CC) {
        Bl(this._surveyManager) ? cc.warn("init was not called") : this._surveyManager.cancelSurvey(CC)
      }
      handlePageUnload() {
        var CC, DC;
        null === (CC = this._surveyManager) || void 0 === CC || null === (DC = CC.handlePageUnload) || void 0 === DC || DC.call(CC)
      }
    };

    function jh(CC, DC, lC) {
      if (Bl(CC)) return !1;
      switch (lC) {
        case "exact":
          return CC === DC;
        case "contains": {
          const lC = DC.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(lC, "i").test(CC)
        }
        case "regex":
          try {
            return new RegExp(DC).test(CC)
          } catch (CC) {
            return !1
          }
        default:
          return !1
      }
    }
    var Sh = class {
        constructor(CC) {
          this._instance = CC, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new fb, this._checkStep = (CC, DC) => this._checkStepEvent(CC, DC) && this._checkStepUrl(CC, DC) && this._checkStepElement(CC, DC) && this._checkStepProperties(CC, DC), this._checkStepEvent = (CC, DC) => !(null == DC ? void 0 : DC.event) || (null == CC ? void 0 : CC.event) === (null == DC ? void 0 : DC.event)
        }
        init() {
          var CC, DC;
          wl(null === (CC = this._instance) || void 0 === CC ? void 0 : CC._addCaptureHook) || (this._captureHookUnsubscribe = null === (DC = this._instance) || void 0 === DC ? void 0 : DC._addCaptureHook(((CC, DC) => {
            this.on(CC, DC)
          })))
        }
        dispose() {
          var CC, DC;
          null === (CC = this._captureHookUnsubscribe) || void 0 === CC || CC.call(this), this._captureHookUnsubscribe = void 0, null === (DC = this._instance) || void 0 === DC || null === (DC = DC.autocapture) || void 0 === DC || DC.setElementSelectors(new Set, this), this._debugEventEmitter = new fb
        }
        register(CC) {
          var DC, lC;
          if (!wl(null === (DC = this._instance) || void 0 === DC ? void 0 : DC._addCaptureHook) && (CC.forEach((CC => {
              var DC;
              this._actionRegistry.add(CC), null === (DC = CC.steps) || void 0 === DC || DC.forEach((CC => {
                this._actionEvents.add((null == CC ? void 0 : CC.event) || "")
              }))
            })), null === (lC = this._instance) || void 0 === lC ? void 0 : lC.autocapture)) {
            const CC = new Set;
            this._actionRegistry.forEach((DC => {
              var lC;
              null === (lC = DC.steps) || void 0 === lC || lC.forEach((DC => {
                (null == DC ? void 0 : DC.selector) && CC.add(DC.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(CC, this)
          }
        }
        replace(CC) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(CC)
        }
        on(CC, DC) {
          null != DC && 0 != CC.length && (this._actionEvents.has(CC) || this._actionEvents.has(DC.event)) && this._actionRegistry.forEach((CC => {
            this._checkAction(DC, CC) && this._debugEventEmitter.emit("actionCaptured", CC.name)
          }))
        }
        _addActionHook(CC) {
          this.onAction("actionCaptured", (DC => CC(DC)))
        }
        _checkAction(CC, DC) {
          if (null == (null == DC ? void 0 : DC.steps)) return !1;
          for (const lC of DC.steps)
            if (this._checkStep(CC, lC)) return !0;
          return !1
        }
        onAction(CC, DC) {
          return this._debugEventEmitter.on(CC, DC)
        }
        _checkStepUrl(CC, DC) {
          if (null == DC ? void 0 : DC.url) {
            var lC;
            const oC = null == CC || null === (lC = CC.properties) || void 0 === lC ? void 0 : lC.$current_url;
            if (!oC || "string" != typeof oC) return !1;
            if (!jh(oC, DC.url, DC.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(CC, DC) {
          return !!this._checkStepHref(CC, DC) && !!this._checkStepText(CC, DC) && !!this._checkStepSelector(CC, DC)
        }
        _checkStepHref(CC, DC) {
          var lC;
          if (!(null == DC ? void 0 : DC.href)) return !0;
          const oC = this._getElementsList(CC);
          if (oC.length > 0) return oC.some((CC => jh(CC.href, DC.href, DC.href_matching || "exact")));
          const aC = (null == CC || null === (lC = CC.properties) || void 0 === lC ? void 0 : lC.$elements_chain) || "";
          return !!aC && jh(function(CC) {
            const DC = CC.match(/(?::|")href="(.*?)"/);
            return DC ? DC[1] : ""
          }(aC), DC.href, DC.href_matching || "exact")
        }
        _checkStepText(CC, DC) {
          var lC;
          if (!(null == DC ? void 0 : DC.text)) return !0;
          const oC = this._getElementsList(CC);
          if (oC.length > 0) return oC.some((CC => jh(CC.text, DC.text, DC.text_matching || "exact") || jh(CC.$el_text, DC.text, DC.text_matching || "exact")));
          const aC = (null == CC || null === (lC = CC.properties) || void 0 === lC ? void 0 : lC.$elements_chain) || "";
          return !!aC && (PC = function(CC) {
            const DC = [],
              lC = /(?::|")text="(.*?)"/g;
            let oC;
            for (; !Bl(oC = lC.exec(CC));) DC.includes(oC[1]) || DC.push(oC[1]);
            return DC
          }(aC), AC = DC.text, KC = DC.text_matching || "exact", PC.some((CC => jh(CC, AC, KC))));
          var PC, AC, KC
        }
        _checkStepSelector(CC, DC) {
          var lC, oC;
          if (!(null == DC ? void 0 : DC.selector)) return !0;
          const aC = null == CC || null === (lC = CC.properties) || void 0 === lC ? void 0 : lC.$element_selectors;
          if (null == aC ? void 0 : aC.includes(DC.selector)) return !0;
          const PC = (null == CC || null === (oC = CC.properties) || void 0 === oC ? void 0 : oC.$elements_chain) || "";
          if (DC.selector_regex && PC) try {
            return new RegExp(DC.selector_regex).test(PC)
          } catch (CC) {
            return !1
          }
          return !1
        }
        _getElementsList(CC) {
          var DC;
          return null == (null == CC || null === (DC = CC.properties) || void 0 === DC ? void 0 : DC.$elements) ? [] : null == CC ? void 0 : CC.properties.$elements
        }
        _checkStepProperties(CC, DC) {
          return !(null == DC ? void 0 : DC.properties) || 0 === DC.properties.length || ac(DC.properties.reduce(((CC, DC) => {
            const lC = Rl(DC.value) ? DC.value.map(String) : null != DC.value ? [String(DC.value)] : [];
            return CC[DC.key] = {
              values: lC,
              operator: DC.operator || "exact"
            }, CC
          }), {}), null == CC ? void 0 : CC.properties)
        }
      },
      Bh = class {
        constructor(CC, DC) {
          var lC, oC;
          this._pendingActivatedItems = [], this._instance = CC, this._onActivationChanged = DC, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (lC = this._instance) || void 0 === lC || null === (oC = lC.onSessionId) || void 0 === oC ? void 0 : oC.call(lC, (CC => this._onSessionIdChanged(CC)))
        }
        _shouldPersistArmedActivation(CC) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(CC) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(CC, DC) {
          return !!CC && ac(CC.propertyFilters, null == DC ? void 0 : DC.properties)
        }
        _buildEventToItemMap(CC, DC) {
          const lC = new Map;
          return CC.forEach((CC => {
            var oC;
            null === (oC = CC.conditions) || void 0 === oC || null === (oC = oC[DC]) || void 0 === oC || null === (oC = oC.values) || void 0 === oC || oC.forEach((DC => {
              if (null == DC ? void 0 : DC.name) {
                const oC = lC.get(DC.name) || [];
                oC.push(CC.id), lC.set(DC.name, oC)
              }
            }))
          })), lC
        }
        _getMatchingItems(CC, DC, lC) {
          const oC = (lC === Xv ? this._eventToItems : this._cancelEventToItems).get(CC);
          let aC = [];
          return this._getItems((CC => {
            aC = CC.filter((CC => null == oC ? void 0 : oC.includes(CC.id)))
          })), aC.filter((oC => {
            var aC;
            const PC = null === (aC = oC.conditions) || void 0 === aC || null === (aC = aC[lC]) || void 0 === aC || null === (aC = aC.values) || void 0 === aC ? void 0 : aC.find((DC => DC.name === CC));
            return this._doesEventMatchFilter(PC, DC)
          }))
        }
        register(CC) {
          this._register(CC, !1)
        }
        replace(CC) {
          this._register(CC, !0)
        }
        _register(CC, DC) {
          var lC;
          wl(null === (lC = this._instance) || void 0 === lC ? void 0 : lC._addCaptureHook) || (this._setupEventBasedItems(CC, DC), this._setupActionBasedItems(CC, DC))
        }
        _setupActionBasedItems(CC, DC) {
          const lC = CC.filter((CC => {
            var DC;
            return null === (DC = CC.conditions) || void 0 === DC || null === (DC = DC.actions) || void 0 === DC || null === (DC = DC.values) || void 0 === DC ? void 0 : DC.length
          }));
          var oC;
          if (DC && this._actionToItems.clear(), 0 === lC.length) return void(DC && (null === (oC = this._actionMatcher) || void 0 === oC || oC.replace([])));
          this._actionMatcher || (this._actionMatcher = new Sh(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((CC => this.onAction(CC))));
          const aC = [];
          lC.forEach((CC => {
            var DC;
            null === (DC = CC.conditions) || void 0 === DC || null === (DC = DC.actions) || void 0 === DC || DC.values.forEach((DC => {
              if (aC.push(DC), DC.name) {
                var lC;
                const oC = null !== (lC = this._actionToItems.get(DC.name)) && void 0 !== lC ? lC : [];
                oC.includes(CC.id) || oC.push(CC.id), this._actionToItems.set(DC.name, oC)
              }
            }))
          })), DC ? this._actionMatcher.replace(aC) : this._actionMatcher.register(aC)
        }
        _mergeItemMaps(CC, DC) {
          DC.forEach(((DC, lC) => {
            var oC;
            const aC = null !== (oC = CC.get(lC)) && void 0 !== oC ? oC : [];
            DC.forEach((CC => {
              aC.includes(CC) || aC.push(CC)
            })), CC.set(lC, aC)
          }))
        }
        _setupEventBasedItems(CC, DC) {
          var lC, oC;
          const aC = CC.filter((CC => {
              var DC, lC;
              return (null === (DC = CC.conditions) || void 0 === DC ? void 0 : DC.events) && (null === (lC = CC.conditions) || void 0 === lC || null === (lC = lC.events) || void 0 === lC || null === (lC = lC.values) || void 0 === lC ? void 0 : lC.length) > 0
            })),
            PC = CC.filter((CC => {
              var DC, lC;
              return (null === (DC = CC.conditions) || void 0 === DC ? void 0 : DC.cancelEvents) && (null === (lC = CC.conditions) || void 0 === lC || null === (lC = lC.cancelEvents) || void 0 === lC || null === (lC = lC.values) || void 0 === lC ? void 0 : lC.length) > 0
            })),
            AC = this._buildEventToItemMap(CC, Xv),
            KC = this._buildEventToItemMap(CC, Rv);
          DC ? (this._eventToItems = AC, this._cancelEventToItems = KC) : (this._mergeItemMaps(this._eventToItems, AC), this._mergeItemMaps(this._cancelEventToItems, KC)), (0 !== aC.length || 0 !== PC.length || CC.some((CC => {
            var DC;
            return null === (DC = CC.conditions) || void 0 === DC || null === (DC = DC.actions) || void 0 === DC || null === (DC = DC.values) || void 0 === DC ? void 0 : DC.length
          }))) && (null !== (lC = this._captureHookUnsubscribe) && void 0 !== lC || (this._captureHookUnsubscribe = null === (oC = this._instance) || void 0 === oC ? void 0 : oC._addCaptureHook(((CC, DC) => {
            this.onEvent(CC, DC)
          }))))
        }
        onEvent(CC, DC) {
          var lC, oC;
          const aC = this._getLogger(),
            PC = (null == DC || null === (lC = DC.properties) || void 0 === lC ? void 0 : lC.$survey_id) || (null == DC || null === (oC = DC.properties) || void 0 === oC ? void 0 : oC.$product_tour_id);
          if (PC && this.getActivatedIds().includes(PC)) {
            const lC = this._activationOutcome(CC, PC, DC);
            if ("consume" === lC) return aC.info("event consumed activated item, removing it", {
              event: CC,
              itemId: PC
            }), void this._deactivateItems([PC]);
            if ("persist" === lC) return aC.info("shown item promoted to persisted activation", {
              event: CC,
              itemId: PC
            }), this._persistActivation(PC), void this._clearActivationTimestamps([PC])
          }
          if (this._cancelEventToItems.has(CC)) {
            const lC = this._getMatchingItems(CC, DC, Rv);
            lC.length > 0 && (aC.info("cancel event matched, cancelling items", {
              event: CC,
              itemsToCancel: lC.map((CC => CC.id))
            }), this._deactivateItems(lC.map((CC => CC.id))), lC.forEach((CC => this._cancelPendingItem(CC.id))))
          }
          if (!this._eventToItems.has(CC)) return;
          aC.info("event name matched", {
            event: CC,
            eventPayload: DC,
            items: this._eventToItems.get(CC)
          });
          const AC = this._getMatchingItems(CC, DC, Xv);
          this._activateItems(AC.map((CC => CC.id)))
        }
        onAction(CC) {
          this._actionToItems.has(CC) && this._activateItems(this._actionToItems.get(CC) || [])
        }
        _activateItems(CC) {
          var DC, lC;
          if (0 === CC.length) return;
          const oC = !!(null === (DC = this._instance) || void 0 === DC || null === (lC = DC.get_session_id) || void 0 === lC ? void 0 : lC.call(DC)),
            aC = [];
          for (const PC of CC) oC && this._shouldPersistArmedActivation(PC) ? this._persistActivation(PC) && this._recordActivationTimestamp(PC) : aC.push(PC);
          aC.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...aC])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(CC) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((DC => DC !== CC));
          const DC = this._getPersistedActivatedIds();
          return !DC.includes(CC) && (this._setActivatedItems([...DC, CC]), this._stampActivationSession(), !0)
        }
        _deactivateItems(CC) {
          const DC = new Set(CC);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((CC => !DC.has(CC)));
          const lC = this._getRawPersistedActivatedIds(),
            oC = lC.filter((CC => !DC.has(CC)));
          oC.length !== lC.length && (this._setActivatedItems(oC), 0 === oC.length && this._clearActivationSession()), this._clearActivationTimestamps(CC), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var CC;
            null === (CC = this._onActivationChanged) || void 0 === CC || CC.call(this)
          } catch (CC) {
            this._getLogger().error("Error while handling activated items change", CC)
          }
        }
        _getRawActivationTimestamps() {
          var CC;
          const DC = this._getActivationTimestampsKey();
          if (!DC) return {};
          const lC = null === (CC = this._instance) || void 0 === CC || null === (CC = CC.persistence) || void 0 === CC ? void 0 : CC.props[DC];
          return lC && "object" == typeof lC ? lC : {}
        }
        _recordActivationTimestamp(CC) {
          if (!this._getActivationTimestampsKey()) return;
          const DC = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(Ea(Ea({}, DC), {}, {
            [CC]: Date.now()
          }))
        }
        _clearActivationTimestamps(CC) {
          if (!this._getActivationTimestampsKey()) return;
          const DC = this._getRawActivationTimestamps(),
            lC = {};
          let oC = !1;
          for (const [aC, PC] of Object.entries(DC)) CC.includes(aC) ? oC = !0 : lC[aC] = PC;
          oC && (nl(lC) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(lC))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(CC) {
          if (!this._getPersistedActivatedIds().includes(CC)) return;
          const DC = this._getRawActivationTimestamps()[CC];
          return sl(DC) ? DC : void 0
        }
        _getRawPersistedActivatedIds() {
          var CC;
          const DC = this._getActivatedKey();
          return (null === (CC = this._instance) || void 0 === CC || null === (CC = CC.persistence) || void 0 === CC ? void 0 : CC.props[DC]) || []
        }
        _getPersistedActivatedIds() {
          var CC, DC, lC;
          const oC = this._getRawPersistedActivatedIds();
          if (0 === oC.length) return [];
          const aC = null === (CC = this._instance) || void 0 === CC || null === (CC = CC.persistence) || void 0 === CC ? void 0 : CC.props[this._getActivatedSessionKey()],
            PC = null === (DC = this._instance) || void 0 === DC || null === (lC = DC.get_session_id) || void 0 === lC ? void 0 : lC.call(DC);
          return PC && aC === PC ? oC : []
        }
        _stampActivationSession() {
          var CC, DC;
          const lC = null === (CC = this._instance) || void 0 === CC || null === (DC = CC.get_session_id) || void 0 === DC ? void 0 : DC.call(CC);
          lC && this._setActivatedSession(lC)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(CC) {
          var DC;
          const lC = null === (DC = this._instance) || void 0 === DC || null === (DC = DC.persistence) || void 0 === DC ? void 0 : DC.props[this._getActivatedSessionKey()];
          if (lC && lC !== CC) {
            const CC = this._getRawPersistedActivatedIds(),
              DC = this._getRawActivationTimestamps();
            CC.length > 0 && (this._setActivatedItems([]), CC.filter((CC => sl(DC[CC]))).forEach((CC => this._cancelPendingItem(CC)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), CC.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((CC => !this._isItemPermanentlyIneligible(CC)))
        }
        dispose() {
          var CC, DC, lC;
          null === (CC = this._sessionIdUnsubscribe) || void 0 === CC || CC.call(this), this._sessionIdUnsubscribe = void 0, null === (DC = this._captureHookUnsubscribe) || void 0 === DC || DC.call(this), this._captureHookUnsubscribe = void 0, null === (lC = this._actionMatcher) || void 0 === lC || lC.dispose(), this._actionMatcher = void 0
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
      sh = class extends Bh {
        constructor(CC, DC) {
          super(CC, DC)
        }
        _getActivatedKey() {
          return LD
        }
        _getActivatedSessionKey() {
          return vD
        }
        _getActivationTimestampsKey() {
          return bD
        }
        _writeActivationTimestamps(CC) {
          var DC;
          null === (DC = this._instance) || void 0 === DC || null === (DC = DC.persistence) || void 0 === DC || DC.register({
            $surveys_activated_timestamps: CC
          })
        }
        _clearActivationTimestampsStore() {
          var CC;
          null === (CC = this._instance) || void 0 === CC || null === (CC = CC.persistence) || void 0 === CC || CC.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(CC) {
          var DC;
          let lC;
          this._getItems((DC => {
            lC = DC.find((DC => DC.id === CC))
          }));
          const oC = null == lC || null === (DC = lC.appearance) || void 0 === DC ? void 0 : DC.surveyPopupDelaySeconds;
          return sl(oC) && oC > 0
        }
        _getShownEventName() {
          return wv
        }
        _getItems(CC) {
          var DC;
          null === (DC = this._instance) || void 0 === DC || DC.getSurveys(CC)
        }
        _cancelPendingItem(CC) {
          var DC;
          null === (DC = this._instance) || void 0 === DC || DC.cancelPendingSurvey(CC)
        }
        _getLogger() {
          return cc
        }
        _setActivatedItems(CC) {
          var DC;
          null === (DC = this._instance) || void 0 === DC || null === (DC = DC.persistence) || void 0 === DC || DC.register({
            $surveys_activated: CC
          })
        }
        _setActivatedSession(CC) {
          var DC;
          null === (DC = this._instance) || void 0 === DC || null === (DC = DC.persistence) || void 0 === DC || DC.register({
            $surveys_activated_session: CC
          })
        }
        _clearActivatedSession() {
          var CC;
          null === (CC = this._instance) || void 0 === CC || null === (CC = CC.persistence) || void 0 === CC || CC.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(CC, DC, lC) {
          var oC;
          if (CC === jv && !1 === (null == lC || null === (oC = lC.properties) || void 0 === oC ? void 0 : oC.$survey_completed)) return "ignore";
          let aC;
          return this._getItems((CC => {
            aC = CC.find((CC => CC.id === DC))
          })), !aC || function(CC) {
            var DC;
            return Cc(CC) && !!(null === (DC = CC.conditions) || void 0 === DC || null === (DC = DC.events) || void 0 === DC ? void 0 : DC.repeatedActivation) || "always" === CC.schedule
          }(aC) ? CC === wv ? "consume" : "ignore" : CC === wv ? "persist" : CC === uv || CC === jv ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      Zh = class {
        constructor(CC) {
          this._instance = CC
        }
        initialize() {}
        get(CC) {
          if ("string" == typeof CC) return this._instance.get_property(CC);
          const DC = {};
          for (const lC of CC) {
            const CC = this._instance.get_property(lC);
            wl(CC) || (DC[lC] = CC)
          }
          return DC
        }
        set(CC, DC) {
          this._instance.register("string" == typeof CC ? {
            [CC]: DC
          } : CC)
        }
        remove(CC) {
          "string" != typeof CC ? CC.forEach((CC => this._instance.unregister(CC))) : this._instance.unregister(CC)
        }
      },
      Uh = class {
        constructor(CC) {
          this._instance = CC
        }
        get() {
          const CC = this._instance.config;
          return {
            disableSurveys: CC.disable_surveys,
            cookielessMode: !!CC.cookieless_mode,
            advancedEnableSurveys: CC.advanced_enable_surveys,
            requestTimeoutMs: CC.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const CC = null == Kl ? void 0 : Kl.__PosthogExtensions__;
          if (!CC) return;
          const {
            generateSurveys: DC,
            loadExternalDependency: lC
          } = CC;
          return {
            generateSurveys: DC ? CC => DC(this._instance, CC) : void 0,
            loadExternalDependency: lC ? CC => lC(this._instance, "surveys", CC) : void 0
          }
        }
        createEventReceiver(CC) {
          return new sh(this._instance, CC)
        }
        onMatchingConditionsChanged(CC) {
          const DC = this._instance._addCaptureHook((DC => {
              "$pageview" !== DC && DC !== wv && DC !== uv && DC !== jv || CC()
            })),
            lC = () => CC();
          zA(zD, "PHSurveyShown", lC);
          let oC = !1;
          const aC = this._instance.onFeatureFlags((() => {
            oC && CC()
          }));
          return oC = !0, () => {
            oC = !1, DC(), aC(), null == zD || zD.removeEventListener("PHSurveyShown", lC)
          }
        }
      };
    const Th = (null == zD ? void 0 : zD.location) ? VL(zD.location.hash, "__posthog") || VL(location.hash, "state") : null,
      dh = "_postHogToolbarParams",
      Mh = FA("[Toolbar]"),
      Ih = FA("[FeatureFlags]"),
      eh = FA("[FeatureFlags]", {
        debugEnabled: !0
      }),
      qh = "\" failed. Feature flags didn't load in time.",
      th = [502, 504],
      Fh = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      Jh = "connection_error",
      Oh = CC => {
        const DC = {};
        for (let lC = 0; CC.length > lC; lC++) DC[CC[lC]] = !0;
        return DC
      },
      Vh = CC => {
        const DC = {};
        for (const [lC, oC] of HA(CC || {})) oC && (DC[lC] = oC);
        return DC
      };
    var Hh = class {
      constructor(CC) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = Ih, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const CC = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, CC && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var CC, DC;
          const lC = this._refreshIntervalMs,
            oC = null !== (CC = this._dueRefreshIntervalMs) && void 0 !== CC ? CC : lC;
          wl(lC) || wl(oC) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (DC = this._lastRefreshAt) && void 0 !== DC ? DC : 0) < oC || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? lC : Math.min(2 * oC, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var CC;
          "visible" === (null === (CC = this._document) || void 0 === CC ? void 0 : CC.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = CC
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(CC) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (CC) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = CC, this._logger = CC.logger.createLogger("[FeatureFlags]"), xh(CC.kv.initialize(), (() => {
          this._initializingClient === CC && (this._initializingClient = void 0, this._client = CC, this._finishSetup(CC))
        }))
      }
      _finishSetup(CC) {
        var DC;
        if (this._client === CC) return this._window && zA(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = CC.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (DC = this._crossTabPersistence) || void 0 === DC ? void 0 : DC.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var CC;
        const DC = this._config.refreshIntervalMs,
          lC = !this._config.remoteRequestsDisabled && this._document && !wl(DC) && DC > 0 ? DC : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = lC), lC !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), wl(lC) || (this._refreshIntervalMs = lC, this._dueRefreshIntervalMs = lC, this._scheduleNextRefresh(), (null === (CC = this._document) || void 0 === CC ? void 0 : CC.addEventListener) && (zA(this._document, xC, this._onVisibilityChange), JA(Fh, (CC => {
          zA(this._document, CC, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        wl(this._refreshIntervalMs) || (wl(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var CC, DC;
        wl(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (CC = this._document) || void 0 === CC || null === (DC = CC.removeEventListener) || void 0 === DC || DC.call(CC, "visibilitychange", this._onVisibilityChange), JA(Fh, (CC => {
          var DC, lC;
          null === (DC = this._document) || void 0 === DC || null === (lC = DC.removeEventListener) || void 0 === lC || lC.call(DC, CC, this._onUserInteraction, {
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
        var CC, DC, lC;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "NC"), this._settleReloads(this._activeReloads, "NC"), this._client && (this._clearDebouncer(), null === (CC = this._dynamicProperties) || void 0 === CC || CC.dispose(), this._dynamicProperties = void 0, null === (DC = this._crossTabPersistenceUnsubscribe) || void 0 === DC || DC.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (lC = this._window) || void 0 === lC || lC.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(CC) {
        var DC;
        return this._bootstrapState && CC in this._bootstrapState ? this._bootstrapState[CC] : null === (DC = this._client) || void 0 === DC ? void 0 : DC.kv.get(CC)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var CC;
        return !wl(null === (CC = this._client) || void 0 === CC ? void 0 : CC.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(CC) {
        this._persist((() => {
          var DC;
          return null === (DC = this._client) || void 0 === DC ? void 0 : DC.kv.set(CC)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(CC, DC, lC) {
        if (!this._crossTabPersistence || !CC.$enabled_feature_flags) return;
        const oC = this._prop("$enabled_feature_flags") || {},
          aC = CC.$enabled_feature_flags || {},
          PC = DC.flags || DC.featureFlags,
          AC = DC.flags ? Object.entries(DC.flags).filter((CC => {
            let [, DC] = CC;
            return !(null == DC ? void 0 : DC.failed)
          })).map((CC => {
            let [DC] = CC;
            return DC
          })) : [],
          vC = !!DC.errorsWhileComputingFlags && !!DC.flags,
          QC = vC ? AC : lC && !Rl(PC) ? Object.keys(PC || {}) : Array.from(new Set([...Object.keys(oC), ...Object.keys(aC)])),
          rC = this._prop("$feature_flag_payloads") || {},
          yC = CC.$feature_flag_payloads || {},
          iC = vC || lC ? QC : Array.from(new Set([...Object.keys(rC), ...Object.keys(yC)])),
          RC = !vC && !lC,
          EC = !!RC || QC,
          xC = !!RC || iC,
          nC = {
            [KC]: EC,
            [kC]: EC,
            [XC]: xC
          };
        CC.$feature_flag_details && (nC[LC] = EC);
        for (const KC of [cC, bC, hC]) wl(CC[KC]) || (nC[KC] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(nC)
      }
      _remove(CC) {
        this._persist((() => {
          var DC;
          return null === (DC = this._client) || void 0 === DC ? void 0 : DC.kv.remove(CC)
        }))
      }
      _persist(CC) {
        try {
          CC()
        } catch (CC) {
          this._logger.error("Failed to update feature flag persistence", CC)
        }
      }
      _rebuildEventProperties() {
        const CC = {};
        for (const oC of [KC, XC, cC, RC]) {
          const DC = this._prop(oC);
          wl(DC) || (CC[oC] = DC)
        }
        this._baseEventProperties = CC;
        const DC = Ea({}, CC),
          lC = this._prop(kC);
        if (lC)
          for (const [oC, aC] of Object.entries(lC)) DC[`$feature/${oC}`] = aC;
        this._eventPropertiesWithFlagValues = DC
      }
      _isCacheStale() {
        const CC = this._config.cacheTtlMs;
        if (!CC || 0 >= CC) return !1;
        const DC = this._prop(bC);
        return "number" != typeof DC || Date.now() - DC > CC
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const CC = this._config.evaluationContexts;
        return (null == CC ? void 0 : CC.length) ? CC.filter((CC => {
          const DC = CC && "string" == typeof CC && CC.trim().length > 0;
          return DC || this._logger.error("Invalid evaluation context found:", CC, "Expected non-empty string"), DC
        })) : []
      }
      _getValidFlagKeys() {
        const CC = this._config.flagKeys;
        if (!wl(CC)) return CC.filter((CC => {
          const DC = CC && "string" == typeof CC && CC.trim().length > 0;
          return DC || this._logger.error("Invalid flag key found:", CC, "Expected non-empty string"), DC
        }))
      }
      initialize() {
        var CC, DC;
        const lC = this._config,
          oC = null !== (CC = null === (DC = lC.bootstrap) || void 0 === DC ? void 0 : DC.featureFlags) && void 0 !== CC ? CC : {};
        if (Object.keys(oC).length) {
          var aC, PC;
          const CC = null !== (aC = null === (PC = lC.bootstrap) || void 0 === PC ? void 0 : PC.featureFlagPayloads) && void 0 !== aC ? aC : {},
            DC = Object.keys(oC).filter((CC => !wl(oC[CC]))).reduce(((CC, DC) => (CC[DC] = oC[DC], CC)), {}),
            AC = Object.keys(CC).filter((CC => DC[CC])).reduce(((DC, lC) => (DC[lC] = CC[lC], DC)), {});
          return this._receivedFeatureFlags({
            featureFlags: DC,
            featureFlagPayloads: AC
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(CC, DC, lC) {
        var oC, aC;
        const PC = (null == lC ? void 0 : lC.merge) && null !== (oC = this._prop("$enabled_feature_flags")) && void 0 !== oC ? oC : {},
          AC = (null == lC ? void 0 : lC.merge) && null !== (aC = this._prop("$feature_flag_payloads")) && void 0 !== aC ? aC : {},
          KC = Ea(Ea({}, PC), CC),
          LC = Ea(Ea({}, AC), DC),
          vC = {};
        for (const [bC, cC] of Object.entries(KC)) vC[bC] = {
          key: bC,
          enabled: rP(cC),
          variant: yP(cC),
          reason: void 0,
          metadata: wl(null == LC ? void 0 : LC[bC]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: LC[bC]
          }
        };
        this._receivedFeatureFlags({
          flags: vC
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const CC = this._prop(LC),
          DC = this._prop(RC),
          lC = this._prop(EC);
        if (!lC && !DC) return CC || {};
        const oC = VA({}, CC || {}),
          aC = [...new Set([...Object.keys(lC || {}), ...Object.keys(DC || {})])];
        for (const KC of aC) {
          var PC, AC;
          const CC = oC[KC],
            aC = null == DC ? void 0 : DC[KC],
            LC = wl(aC) ? null !== (PC = null == CC ? void 0 : CC.enabled) && void 0 !== PC && PC : !!aC,
            vC = wl(aC) ? null == CC ? void 0 : CC.variant : "string" == typeof aC ? aC : void 0,
            bC = null == lC ? void 0 : lC[KC],
            cC = Ea(Ea({}, CC), {}, {
              enabled: LC,
              variant: LC ? null != vC ? vC : null == CC ? void 0 : CC.variant : void 0
            });
          LC !== (null == CC ? void 0 : CC.enabled) && (cC.original_enabled = null == CC ? void 0 : CC.enabled), vC !== (null == CC ? void 0 : CC.variant) && (cC.original_variant = null == CC ? void 0 : CC.variant), bC && (cC.metadata = Ea(Ea({}, null == CC ? void 0 : CC.metadata), {}, {
            payload: bC,
            original_payload: null == CC || null === (AC = CC.metadata) || void 0 === AC ? void 0 : AC.payload
          })), oC[KC] = cC
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: CC,
          overriddenPayloads: lC,
          finalDetails: oC
        }), this._override_warning = !0), oC
      }
      getAllFeatureFlags() {
        const CC = this.getFlagVariants(),
          DC = this.getFlagPayloads();
        return Object.keys(CC).map((lC => {
          const oC = CC[lC];
          return {
            key: lC,
            enabled: rP(oC),
            variant: yP(oC),
            payload: QP(DC[lC])
          }
        }))
      }
      getFlagVariants() {
        const CC = this._prop(kC),
          DC = this._prop(RC);
        if (!DC) return CC || {};
        const lC = VA({}, CC || {}),
          oC = Object.keys(DC);
        for (let aC = 0; oC.length > aC; aC++) lC[oC[aC]] = DC[oC[aC]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: CC,
          overriddenFlags: DC,
          finalFlags: lC
        }), this._override_warning = !0), lC
      }
      getFlagPayloads() {
        const CC = this._prop(XC),
          DC = this._prop(EC);
        if (!DC) return CC || {};
        const lC = VA({}, CC || {}),
          oC = Object.keys(DC);
        for (let aC = 0; oC.length > aC; aC++) lC[oC[aC]] = DC[oC[aC]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: CC,
          overriddenPayloads: DC,
          finalPayloads: lC
        }), this._override_warning = !0), lC
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((CC => {
          try {
            CC()
          } catch (CC) {
            this._logger.error("Error while running feature flags reloading callback", CC)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((CC => {
          this._pendingReloads.add(CC), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(CC, DC) {
        CC.forEach((CC => CC({
          status: DC
        }))), CC.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(CC) {
        return this._reloadingHandlers.push(CC), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((DC => DC !== CC))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(CC) {
        this.$anon_distinct_id = CC
      }
      setReloadingPaused(CC) {
        this._reloadingDisabled = CC
      }
      resetFlagCallReported() {
        this._remove(yC)
      }
      _callFlagsEndpoint(CC) {
        var DC;
        this._clearDebouncer();
        const lC = this._client;
        if (!lC || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const oC = {
          token: lC.projectToken,
          distinct_id: lC.distinctId,
          groups: lC.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: Ea(Ea(Ea({}, lC.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: lC.library.name,
            $lib_version: lC.library.version
          }),
          group_properties: this._prop(QC),
          timezone: ML()
        };
        wl(lC.deviceId) || (oC.$device_id = lC.deviceId), ((null == CC ? void 0 : CC.disableFlags) || this._config.featureFlagsDisabled) && (oC.disable_flags = !0);
        const aC = this._getValidEvaluationEnvironments();
        aC.length && (oC.evaluation_contexts = aC);
        const PC = this._getValidFlagKeys();
        wl(PC) || (oC.flag_keys = PC);
        const AC = this._config.onlyEvaluateSurveyFeatureFlags,
          KC = "/flags/?v=2" + (AC ? "&only_evaluate_survey_feature_flags=true" : ""),
          LC = this._requestGeneration,
          bC = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = bC, this._requestInFlight = !0;
        const cC = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          hC = CC => {
            var DC, lC;
            const aC = null !== (DC = CC.json) && void 0 !== DC ? DC : {},
              PC = 200 !== CC.statusCode;
            if (this._requestInFlight = !1, LC !== this._requestGeneration) return void cC();
            if (this._trackStatusZeroReachability(CC.statusCode), PC || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), oC.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(bC, "skipped");
            this._flagsLoadedFromRemote = !PC;
            const KC = [];
            CC.error ? KC.push(CC.error instanceof Error && "AbortError" === CC.error.name ? "timeout" : CC.error instanceof Error ? Jh : "unknown_error") : 200 !== CC.statusCode && KC.push(`api_error_${CC.statusCode}`), aC.errorsWhileComputingFlags && KC.push("errors_while_computing_flags");
            const hC = !!(null === (lC = aC.quotaLimited) || void 0 === lC ? void 0 : lC.includes("feature_flags"));
            hC && KC.push("quota_limited"), this._set({
              [vC]: KC
            }), hC ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : oC.disable_flags || this._receivedFeatureFlags(aC, PC, {
              partialResponse: AC
            }), this._settleReloads(bC, oC.disable_flags ? "skipped" : KC.length || !aC.flags && !aC.featureFlags ? "error" : "loaded"), cC()
          },
          kC = CC => {
            this._requestInFlight = !1, LC === this._requestGeneration ? (this._set({
              [vC]: [Jh]
            }), this._logger.error("Feature flag request failed", CC), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(bC, "error"), cC()) : cC()
          };
        let rC = null !== (DC = this._config.requestMaxRetries) && void 0 !== DC ? DC : 1;
        const yC = () => rC > 0 && LC === this._requestGeneration,
          iC = () => {
            if (LC !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(bC, "skipped"), void cC();
            try {
              lC.sendRequest(KC, {
                target: "flags",
                method: "POST",
                body: oC,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((CC => {
                if ((CC => th.includes(CC.statusCode) || (CC => 0 === CC.statusCode && CC.error instanceof Error && "AbortError" === CC.error.name)(CC))(CC) && yC()) return rC--, void setTimeout(iC, 500);
                hC(CC)
              })).catch(kC)
            } catch (CC) {
              kC(CC)
            }
          };
        iC()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return eL(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(CC) {
        this._consecutiveStatusZeroFailures = qL(CC, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var lC;
        if (DC.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + CC + qh);
        if (this._checkAndTriggerStaleRefresh()) return;
        const oC = this.getFeatureFlagResult(CC, DC);
        return null !== (lC = null == oC ? void 0 : oC.variant) && void 0 !== lC ? lC : null == oC ? void 0 : oC.enabled
      }
      getFeatureFlagDetails(CC) {
        return this.getFlagsWithDetails()[CC]
      }
      getFeatureFlagPayload(CC) {
        const DC = this.getFeatureFlagResult(CC, {
          send_event: !1
        });
        return null == DC ? void 0 : DC.payload
      }
      getFeatureFlagResult(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (DC.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + CC + qh);
        if (this._checkAndTriggerStaleRefresh()) return;
        const lC = this.getFlagVariants(),
          oC = CC in lC,
          aC = lC[CC],
          PC = this.getFlagPayloads()[CC],
          AC = String(aC),
          KC = this._prop("$feature_flag_request_id") || void 0,
          LC = this._prop("$feature_flag_evaluated_at") || void 0;
        let vC, bC = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var cC;
          const CC = null === (cC = this._client) || void 0 === cC || null === (cC = cC.session) || void 0 === cC ? void 0 : cC.sessionId,
            DC = this._prop(iC);
          CC && CC !== DC && (bC = {}, vC = CC)
        }
        if (!DC.send_event && "send_event" in DC) vC && this._set({
          [yC]: bC,
          [iC]: vC
        });
        else if (CC in bC && bC[CC].includes(AC)) vC && this._set({
          [yC]: bC,
          [iC]: vC
        });
        else {
          var hC, kC, QC, rC, XC, RC, EC, xC, nC, wC, uC, jC, SC;
          Rl(bC[CC]) ? bC[CC].push(AC) : bC[CC] = [AC], this._set(Ea({
            [yC]: bC
          }, vC ? {
            [iC]: vC
          } : {}));
          const DC = this.getFeatureFlagDetails(CC),
            lC = [...null !== (hC = this._prop("$feature_flag_errors")) && void 0 !== hC ? hC : []];
          wl(aC) && lC.push("flag_missing");
          const oC = {
            $feature_flag: CC,
            $feature_flag_response: aC,
            $feature_flag_payload: null != PC ? PC : null,
            $feature_flag_request_id: KC,
            $feature_flag_evaluated_at: LC,
            $feature_flag_bootstrapped_response: null !== (kC = null === (QC = this._config.bootstrap) || void 0 === QC || null === (QC = QC.featureFlags) || void 0 === QC ? void 0 : QC[CC]) && void 0 !== kC ? kC : null,
            $feature_flag_bootstrapped_payload: null !== (rC = null === (XC = this._config.bootstrap) || void 0 === XC || null === (XC = XC.featureFlagPayloads) || void 0 === XC ? void 0 : XC[CC]) && void 0 !== rC ? rC : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          wl(null == DC || null === (RC = DC.metadata) || void 0 === RC ? void 0 : RC.has_experiment) || (oC.$feature_flag_has_experiment = DC.metadata.has_experiment), wl(null == DC || null === (EC = DC.metadata) || void 0 === EC ? void 0 : EC.version) || (oC.$feature_flag_version = DC.metadata.version);
          const cC = null !== (xC = null == DC || null === (nC = DC.reason) || void 0 === nC ? void 0 : nC.description) && void 0 !== xC ? xC : null == DC || null === (wC = DC.reason) || void 0 === wC ? void 0 : wC.code;
          cC && (oC.$feature_flag_reason = cC), (null == DC || null === (uC = DC.metadata) || void 0 === uC ? void 0 : uC.id) && (oC.$feature_flag_id = DC.metadata.id), wl(null == DC ? void 0 : DC.original_variant) && wl(null == DC ? void 0 : DC.original_enabled) || (oC.$feature_flag_original_response = wl(DC.original_variant) ? DC.original_enabled : DC.original_variant), (null == DC || null === (jC = DC.metadata) || void 0 === jC ? void 0 : jC.original_payload) && (oC.$feature_flag_original_payload = null == DC || null === (SC = DC.metadata) || void 0 === SC ? void 0 : SC.original_payload), lC.length && (oC.$feature_flag_error = lC.join(",")), this._captureFeatureFlagCalled(oC)
        }
        return oC ? {
          key: CC,
          enabled: !!aC,
          variant: "string" == typeof aC ? aC : void 0,
          payload: QP(PC)
        } : void 0
      }
      _captureFeatureFlagCalled(CC) {
        try {
          var DC;
          null === (DC = this._client) || void 0 === DC || DC.capture("$feature_flag_called", CC)
        } catch (CC) {
          this._logger.error("Failed to capture feature flag call", CC)
        }
      }
      getRemoteConfigPayload(CC, DC) {
        this._getRemoteConfigPayload(CC, DC)
      }
      _getRemoteConfigPayload(CC, DC) {
        var lC = this;
        return Hl((function*() {
          const oC = lC._client;
          if (!oC) return;
          const aC = {
              distinct_id: oC.distinctId,
              token: oC.projectToken,
              person_properties: {
                $lib: oC.library.name,
                $lib_version: oC.library.version
              }
            },
            PC = lC._getValidEvaluationEnvironments();
          PC.length && (aC.evaluation_contexts = PC);
          const AC = lC._getValidFlagKeys();
          let KC;
          wl(AC) || (aC.flag_keys = AC);
          try {
            var LC;
            const DC = null === (LC = (yield oC.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: aC,
              compression: lC._config.compression,
              sentAt: "body",
              timeoutMs: lC._config.requestTimeoutMs
            })).json) || void 0 === LC ? void 0 : LC.featureFlagPayloads;
            KC = (null == DC ? void 0 : DC[CC]) || void 0
          } catch (CC) {
            return void lC._logger.error("Remote config feature flag request failed", CC)
          }
          try {
            DC(KC)
          } catch (CC) {
            lC._logger.error("Remote config feature flag callback failed", CC)
          }
        }))()
      }
      isFeatureEnabled(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (DC.fresh && !this._flagsLoadedFromRemote) return DC.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + CC + qh), DC.defaultValue;
        const lC = this.getFeatureFlag(CC, DC);
        return wl(lC) ? DC.defaultValue : !!lC
      }
      addFeatureFlagsHandler(CC) {
        this.featureFlagEventHandlers.push(CC)
      }
      removeFeatureFlagsHandler(CC) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((DC => DC !== CC))
      }
      receivedFeatureFlags(CC, DC, lC) {
        this._receivedFeatureFlags(CC, DC, lC)
      }
      _receivedFeatureFlags(CC, DC, lC) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const oC = function(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            aC = arguments.length > 4 ? arguments[4] : void 0,
            PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Ih;
          const AC = ((CC, DC) => {
              const lC = CC.flags;
              if (lC) {
                const DC = Object.fromEntries(Object.keys(lC).map((CC => {
                    var DC;
                    return [CC, null !== (DC = lC[CC].variant) && void 0 !== DC ? DC : lC[CC].enabled]
                  }))),
                  oC = Object.fromEntries(Object.keys(lC).filter((CC => lC[CC].enabled)).filter((CC => {
                    var DC;
                    return !wl(null === (DC = lC[CC].metadata) || void 0 === DC ? void 0 : DC.payload)
                  })).map((CC => {
                    var DC;
                    return [CC, null === (DC = lC[CC].metadata) || void 0 === DC ? void 0 : DC.payload]
                  })));
                return Ea(Ea({}, CC), {}, {
                  featureFlags: DC,
                  featureFlagPayloads: oC
                })
              }
              return CC.featureFlags && DC.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), CC
            })(CC, PC),
            vC = AC.flags,
            QC = AC.featureFlags,
            rC = AC.featureFlagPayloads;
          if (!QC) return;
          const yC = CC.requestId,
            iC = CC.evaluatedAt;
          if (Rl(QC)) {
            PC.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const CC = {};
            if (QC)
              for (let DC = 0; QC.length > DC; DC++) CC[QC[DC]] = !0;
            return {
              [KC]: QC,
              [kC]: CC,
              [hC]: !1
            }
          }
          let RC = QC,
            EC = rC,
            xC = vC;
          if (null == aC ? void 0 : aC.partialResponse) {
            const CC = Object.keys(RC),
              aC = EC || {};
            RC = Ea(Ea({}, DC), RC), EC = Ea(Ea({}, lC), aC), CC.forEach((CC => {
              CC in aC || null == EC || delete EC[CC]
            })), xC = Ea(Ea({}, oC), xC)
          } else if (CC.errorsWhileComputingFlags)
            if (vC) {
              const CC = new Set(Object.keys(vC).filter((CC => {
                var DC;
                return !(null === (DC = vC[CC]) || void 0 === DC ? void 0 : DC.failed)
              })));
              RC = Ea(Ea({}, DC), Object.fromEntries(Object.entries(RC).filter((DC => {
                let [lC] = DC;
                return CC.has(lC)
              }))));
              const aC = Object.fromEntries(Object.entries(EC || {}).filter((DC => {
                let [lC] = DC;
                return CC.has(lC)
              })));
              EC = Ea(Ea({}, lC), aC), CC.forEach((CC => {
                CC in aC || null == EC || delete EC[CC]
              })), xC = Ea(Ea({}, oC), Object.fromEntries(Object.entries(xC || {}).filter((DC => {
                let [lC] = DC;
                return CC.has(lC)
              }))))
            } else RC = Ea(Ea({}, DC), RC), EC = Ea(Ea({}, lC), EC), xC = Ea(Ea({}, oC), xC);
          return Ea(Ea({
            [KC]: Object.keys(Vh(RC)),
            [kC]: RC || {},
            [XC]: EC || {},
            [LC]: xC || {},
            [hC]: !0 === CC.minimalFlagCalledEvents
          }, yC ? {
            [cC]: yC
          } : {}), iC ? {
            [bC]: iC
          } : {})
        }(CC, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), lC, this._logger);
        if (oC)
          if (!1 === (null == lC ? void 0 : lC.persist)) {
            const CC = !wl(this._client.kv.get(kC));
            this._bootstrapState = oC, CC || this._set(oC)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(oC, CC, !!(null == lC ? void 0 : lC.partialResponse)), this._set(oC);
        else DC && this._fallBackToPersistedFlags();
        DC || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(DC)
      }
      override(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: CC,
          suppressWarning: DC
        })
      }
      overrideFeatureFlags(CC) {
        this._overrideFeatureFlags(CC)
      }
      _overrideFeatureFlags(CC) {
        if (this._client) {
          if (!1 === CC) return this._remove([RC, EC]), this._fireFeatureFlagsCallbacks(), void eh.info("All overrides cleared");
          if (Rl(CC)) return this._set({
            [RC]: Oh(CC)
          }), this._fireFeatureFlagsCallbacks(), void eh.info("Flag overrides set", {
            flags: CC
          });
          if (CC && "object" == typeof CC && ("flags" in CC || "payloads" in CC)) {
            var DC;
            const lC = CC;
            this._override_warning = Boolean(null !== (DC = lC.suppressWarning) && void 0 !== DC && DC);
            const oC = {},
              aC = lC.flags,
              PC = lC.payloads;
            return aC && (oC[RC] = Rl(aC) ? Oh(aC) : aC), PC && (oC[EC] = PC), Object.keys(oC).length && this._set(oC), !1 === aC && !1 === PC ? this._remove([RC, EC]) : !1 === aC ? this._remove(RC) : !1 === PC && this._remove(EC), this._fireFeatureFlagsCallbacks(), !1 === aC ? eh.info("Flag overrides cleared") : aC && eh.info("Flag overrides set", {
              flags: aC
            }), void(!1 === PC ? eh.info("Payload overrides cleared") : PC && eh.info("Payload overrides set", {
              payloads: PC
            }))
          }
          if (CC && "object" == typeof CC) return this._set({
            [RC]: CC
          }), this._fireFeatureFlagsCallbacks(), void eh.info("Flag overrides set", {
            flags: CC
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: CC
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(CC) {
        if (this.addFeatureFlagsHandler(CC), this._hasLoadedFlags) {
          const {
            flags: DC,
            flagVariants: lC
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            CC(DC, lC)
          } catch (CC) {
            this._logger.error("Error while running feature flags callback", CC)
          }
        }
        return () => this.removeFeatureFlagsHandler(CC)
      }
      updateEarlyAccessFeatureEnrollment(CC, DC, lC) {
        var oC;
        const aC = (this._prop("$early_access_features") || []).find((DC => DC.flagKey === CC)),
          PC = {
            [`$feature_enrollment/${CC}`]: DC
          },
          AC = {
            $feature_flag: CC,
            $feature_enrollment: DC,
            $set: PC
          };
        aC && (AC.$early_access_feature_name = aC.name), lC && (AC.$feature_enrollment_stage = lC);
        const LC = Ea(Ea({}, this.getFlagVariants()), {}, {
          [CC]: DC
        });
        null === (oC = this._crossTabPersistence) || void 0 === oC || oC.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [CC],
          $enabled_feature_flags: [CC],
          $stored_person_properties: Object.keys(PC)
        }), this._set({
          [KC]: Object.keys(Vh(LC)),
          [kC]: LC,
          [rC]: Ea(Ea({}, this._prop("$stored_person_properties") || {}), PC)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var vC;
          null === (vC = this._client) || void 0 === vC || vC.capture("$feature_enrollment_update", AC)
        } catch (CC) {
          this._logger.error("Failed to capture early access feature enrollment", CC)
        }
      }
      getEarlyAccessFeatures(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          lC = arguments.length > 2 ? arguments[2] : void 0;
        const oC = this._prop(AC);
        !oC || DC ? this._getEarlyAccessFeatures(CC, lC) : CC(oC)
      }
      _getEarlyAccessFeatures(CC, DC) {
        var lC = this;
        return Hl((function*() {
          const oC = lC._client;
          if (!oC) return;
          const aC = DC ? `&${DC.map((CC=>`stage=${CC}`)).join("&")}` : "";
          let PC;
          try {
            const CC = yield oC.sendRequest(`/api/early_access_features/?token=${oC.projectToken}${aC}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!CC.json) return;
            PC = CC.json.earlyAccessFeatures, lC._set({
              [AC]: PC
            })
          } catch (CC) {
            return void lC._logger.error("Early access feature request failed", CC)
          }
          try {
            CC(PC)
          } catch (CC) {
            lC._logger.error("Early access feature callback failed", CC)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const CC = this.getFlags(),
          DC = this.getFlagVariants();
        return {
          flags: CC.filter((CC => DC[CC])),
          flagVariants: Object.keys(DC).filter((CC => DC[CC])).reduce(((CC, lC) => (CC[lC] = DC[lC], CC)), {})
        }
      }
      _fireFeatureFlagsCallbacks(CC) {
        this._rebuildEventProperties();
        const {
          flags: DC,
          flagVariants: lC
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((oC => {
          try {
            oC(DC, lC, {
              errorsLoading: CC
            })
          } catch (CC) {
            this._logger.error("Error while running feature flags callback", CC)
          }
        }))
      }
      setPersonPropertiesForFlags(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(CC, DC)
      }
      _setPersonPropertiesForFlags(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const lC = this._prop("$stored_person_properties") || {},
          oC = (null == CC ? void 0 : CC.$set) || ((null == CC ? void 0 : CC.$set_once) ? {} : CC),
          aC = null == CC ? void 0 : CC.$set_once,
          PC = {};
        if (aC)
          for (const AC in aC)({}).hasOwnProperty.call(aC, AC) && (AC in lC || (PC[AC] = aC[AC]));
        this._set({
          [rC]: Ea(Ea(Ea({}, lC), PC), oC)
        }), DC && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const lC = Ea({}, this._prop("$stored_person_properties") || {});
        CC.forEach((CC => {
          delete lC[CC]
        })), this._set({
          [rC]: lC
        }), DC && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(rC), CC && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const lC = this._prop("$stored_group_properties") || {},
          oC = Ea({}, lC);
        for (const aC of Object.keys(CC)) oC[aC] = Ea(Ea({}, lC[aC]), CC[aC]);
        this._set({
          [QC]: oC
        }), DC && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(CC) {
        if (CC) {
          const DC = this._prop("$stored_group_properties") || {};
          this._set({
            [QC]: Ea(Ea({}, DC), {}, {
              [CC]: {}
            })
          })
        } else this._remove(QC)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "NC"), this._settleReloads(this._activeReloads, "NC"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const Wh = FA("[FeatureFlags]");
    var mh = class {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(CC, DC)
      }
      update(CC, DC) {
        this._snapshot = ((CC, DC) => {
          var lC, oC, aC, PC, AC, KC, LC, vC;
          return {
            bootstrap: {
              featureFlags: null !== (lC = null === (oC = CC.bootstrap) || void 0 === oC ? void 0 : oC.featureFlags) && void 0 !== lC ? lC : void 0,
              featureFlagPayloads: null !== (aC = null === (PC = CC.bootstrap) || void 0 === PC ? void 0 : PC.featureFlagPayloads) && void 0 !== aC ? aC : void 0
            },
            remoteRequestsDisabled: DC,
            featureFlagsDisabled: !!CC.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!CC.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!CC.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: CC.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (AC = CC.remote_config_refresh_interval_ms) && void 0 !== AC ? AC : 3e5,
            idleRefreshBackoff: wl(CC.remote_config_refresh_interval_ms),
            requestTimeoutMs: CC.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (KC = CC.feature_flag_request_max_retries) && void 0 !== KC ? KC : 1),
            compression: CC.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (LC = null !== (vC = CC.evaluation_contexts) && void 0 !== vC ? vC : CC.evaluation_environments) && void 0 !== LC ? LC : [],
            flagKeys: Rl(CC.flag_keys) ? CC.flag_keys : void 0
          }
        })(CC, DC), !CC.evaluation_environments || CC.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (Wh.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), wl(CC.flag_keys) || Rl(CC.flag_keys) || Wh.error("Invalid flag_keys found:", CC.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const fh = CC => el(CC) && ("RangeError" === CC.name && 0 === CC.message.indexOf("Maximum call stack size exceeded") || "InternalError" === CC.name && "too much recursion" === CC.message),
      Gh = FA("[Error tracking]"),
      gh = "webkit-masked-url:",
      zh = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      Yh = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", gh],
      Nh = ["__firefox__", "__gCrWeb"],
      ph = "Refusing to render web experiment since the viewer is a likely bot",
      Ck = {
        icontains: (CC, DC) => DC.toLowerCase().indexOf(CC.toLowerCase()) > -1,
        not_icontains: (CC, DC) => -1 === DC.toLowerCase().indexOf(CC.toLowerCase()),
        regex: (CC, DC) => Dc(DC, CC),
        not_regex: (CC, DC) => !Dc(DC, CC),
        exact: (CC, DC) => DC === CC,
        is_not: (CC, DC) => DC !== CC
      },
      Dk = FA("[Conversations]"),
      lk = "Conversations not available yet.";

    function ak(CC, DC) {
      var lC, oC, aC, PC, AC, KC, LC;
      const vC = null !== (lC = null == CC ? void 0 : CC.flushIntervalMs) && void 0 !== lC ? lC : 3e3,
        bC = null !== (oC = null == CC ? void 0 : CC.maxBufferSize) && void 0 !== oC ? oC : 100,
        cC = (null == DC ? void 0 : DC.consoleCapture) ? void 0 : null !== (aC = null == CC ? void 0 : CC.maxLogsPerInterval) && void 0 !== aC ? aC : 1e3,
        hC = wl(cC) ? Math.max(bC, 2048) : Math.max(bC, cC),
        kC = Ea(Ea({}, function() {
          let CC = "",
            DC = "";
          try {
            var lC;
            const oC = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              aC = null == oC || null === (lC = oC.navigator) || void 0 === lC ? void 0 : lC.userAgent;
            aC && ([CC, DC] = No(aC))
          } catch (CC) {}
          return function(CC, DC) {
            const lC = function(CC) {
              if (CC) return {}.hasOwnProperty.call(xA, CC) ? xA[CC] : CC
            }(CC);
            return Ea(Ea({}, lC ? {
              "os.name": lC
            } : {}), DC ? {
              "os.version": DC
            } : {})
          }(CC, DC)
        }()), null == CC ? void 0 : CC.resourceAttributes);
      return {
        serviceName: null !== (PC = null !== (AC = null == kC ? void 0 : kC["service.name"]) && void 0 !== AC ? AC : null == CC ? void 0 : CC.serviceName) && void 0 !== PC ? PC : null == DC ? void 0 : DC.serviceNameDefault,
        serviceVersion: null !== (KC = null == kC ? void 0 : kC["service.version"]) && void 0 !== KC ? KC : null == CC ? void 0 : CC.serviceVersion,
        environment: null !== (LC = null == kC ? void 0 : kC["deployment.environment"]) && void 0 !== LC ? LC : null == CC ? void 0 : CC.environment,
        resourceAttributes: kC,
        beforeSend: null == CC ? void 0 : CC.beforeSend,
        flushIntervalMs: vC,
        maxBufferSize: bC,
        maxQueueSize: hC,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: vC,
        maxLogsPerInterval: cC,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const Pk = ["debug", "log", "warn", "error", "info"],
      Ak = CC => {
        for (; null == CC ? void 0 : CC.__rrweb_original__;) CC = CC.__rrweb_original__;
        return CC
      },
      Kk = "console",
      Lk = "__posthogHandledLogsRequestError",
      vk = (CC, DC) => {
        const lC = CC instanceof Error ? CC : new Error(DC);
        return lC[Lk] = !0, lC
      },
      bk = CC => !!CC && "object" == typeof CC && !0 === CC[Lk];
    var ck = class {
      get _coreLogger() {
        var CC = this;
        return Ea(Ea({}, this._logger), {}, {
          error: function() {
            for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
            lC.some(bk) || CC._logger.error(...lC)
          }
        })
      }
      constructor(CC, DC) {
        var lC;
        this._configSource = CC, this._getSdkContext = DC, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = FA("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var CC, DC;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (CC = this._core) || void 0 === CC || CC.onReconnect(), null === (DC = this._consoleCore) || void 0 === DC || DC.onReconnect())
        }, this._isLogsEnabled = !!(null === (lC = CC.get()) || void 0 === lC ? void 0 : lC.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (oC) {
            this._window = void 0
          }
          this._window && (zA(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(CC, DC, lC, oC) {
        this._listenForReconnect();
        const aC = ak(this._configSource.get(), lC);
        return [new TA(this._createHost(CC, DC), aC, this._coreLogger, (() => this._getSdkContext()), (CC => CC()), void 0, oC), aC]
      }
      _getCore() {
        const CC = this._configSource.get();
        var DC;
        return this._core && this._resolvedFrom === CC || (null === (DC = this._core) || void 0 === DC || DC.reset(), this._resolvedFrom = CC, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (CC => {
          this._queue = CC
        }))), this._core
      }
      _getConsoleCore() {
        const CC = this._configSource.get();
        var DC;
        return this._consoleCore && this._consoleResolvedFrom === CC || (null === (DC = this._consoleCore) || void 0 === DC || DC.reset(), this._consoleResolvedFrom = CC, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (CC => {
          this._consoleQueue = CC
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, Kk)), this._consoleCore
      }
      setup(CC) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = CC, this._logger = CC.logger.createLogger("[logs]"), xh(CC.kv.initialize(), (() => {
          this._disposed || this._finishSetup(CC)
        }))
      }
      _finishSetup(CC) {
        var DC;
        this._listenForReconnect(), (null === (DC = this._configSource.get()) || void 0 === DC ? void 0 : DC.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && CC.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let lC = !1;
        const oC = CC.onRemoteConfig((CC => {
          var DC;
          lC = CC.ok && !0 === (null === (DC = CC.config.logs) || void 0 === DC ? void 0 : DC.captureConsoleLogs), this.onRemoteConfig(CC)
        }));
        this._disposed ? oC.dispose() : (this._remoteConfigSubscription = oC, lC || this.loadIfEnabled())
      }
      dispose() {
        var CC, DC, lC, oC, aC, PC, AC;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (CC = this._remoteConfigSubscription) || void 0 === CC || CC.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (DC = this._window) || void 0 === DC || DC.removeEventListener("online", this._onReconnect), null === (lC = this._consoleLogsDispose) || void 0 === lC || lC.call(this), this._consoleLogsDispose = void 0, null === (oC = this._core) || void 0 === oC || oC.clearQueue(), null === (aC = this._consoleCore) || void 0 === aC || aC.clearQueue(), null === (PC = this._core) || void 0 === PC || PC.reset(), null === (AC = this._consoleCore) || void 0 === AC || AC.reset())
      }
      onRemoteConfig(CC) {
        var DC, lC;
        if (this._disposed) return;
        const oC = CC.ok ? null === (DC = CC.config.logs) || void 0 === DC ? void 0 : DC.captureConsoleLogs : void 0;
        Bl(oC) ? this._stopRecorderStartedByPersistedHint() : (null === (lC = this._client) || void 0 === lC || lC.kv.set(this._configSource.captureHintKey, !!oC), oC ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var CC, DC, lC, oC;
        this._stopConsoleRecorder(), null === (CC = this._core) || void 0 === CC || CC.clearQueue(), this._queue = [], null === (DC = this._core) || void 0 === DC || DC.reset(), null === (lC = this._consoleCore) || void 0 === lC || lC.clearQueue(), this._consoleQueue = [], null === (oC = this._consoleCore) || void 0 === oC || oC.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(CC) {
        !this._disposed && this._client && this._getCore().captureLog(CC)
      }
      captureConsoleLog(CC) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(CC)
      }
      captureBufferedConsoleLog(CC, DC, lC) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(CC, {
          context: DC,
          occurredAtMs: lC
        })
      }
      _onOptOut() {
        var CC;
        this._stopConsoleRecorder(), null === (CC = this._consoleCore) || void 0 === CC || CC.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var CC, DC = this;
        if (this._isRecordingConsole || !(null === (CC = this._window) || void 0 === CC ? void 0 : CC.console)) return;
        const lC = ak(this._configSource.get()).maxBufferSize;
        let oC = !0;
        this._consoleRecorderUnpatchers.push((() => {
          oC = !1
        }));
        for (const aC of Pk) {
          let PC;
          try {
            PC = Ak(this._window.console[aC])
          } catch (CC) {
            continue
          }
          PC && this._consoleRecorderUnpatchers.push(oh(this._window.console, aC, (CC => {
            const AC = function() {
              for (var PC = arguments.length, AC = new Array(PC), KC = 0; KC < PC; KC++) AC[KC] = arguments[KC];
              try {
                oC && DC._recordConsoleEntry(aC, AC, lC)
              } catch (aC) {}
              return CC.apply(DC._window.console, AC)
            };
            return AC.__rrweb_original__ = PC, AC
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(CC, DC, lC) {
        var oC;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== DC.length)
          if (null === (oC = this._client) || void 0 === oC ? void 0 : oC.canCapture) {
            if (lC > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: CC,
                  args: DC,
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
          for (const CC of this._consoleRecorderUnpatchers) CC();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const CC = this._consoleBuffer;
        return this._stopConsoleRecorder(), CC
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (CC, DC) => this.captureLog({
            body: CC,
            level: "trace",
            attributes: DC
          }),
          debug: (CC, DC) => this.captureLog({
            body: CC,
            level: "debug",
            attributes: DC
          }),
          info: (CC, DC) => this.captureLog({
            body: CC,
            level: "info",
            attributes: DC
          }),
          warn: (CC, DC) => this.captureLog({
            body: CC,
            level: "warn",
            attributes: DC
          }),
          error: (CC, DC) => this.captureLog({
            body: CC,
            level: "error",
            attributes: DC
          }),
          fatal: (CC, DC) => this.captureLog({
            body: CC,
            level: "fatal",
            attributes: DC
          })
        }), this._capture_logger
      }
      flushLogs(CC) {
        this._client && (CC ? this._flushViaTransport(CC) : (this._core && this._core.flush().catch((CC => this._logFlushError(CC))), this._consoleCore && this._consoleCore.flush().catch((CC => this._logFlushError(CC)))))
      }
      flush() {
        var CC = this;
        return Hl((function*() {
          var DC, lC;
          const oC = null === (DC = CC._core) || void 0 === DC ? void 0 : DC.flush().catch((DC => CC._logFlushError(DC))),
            aC = null === (lC = CC._consoleCore) || void 0 === lC ? void 0 : lC.flush().catch((DC => CC._logFlushError(DC)));
          yield oC, yield aC
        }))()
      }
      _logFlushError(CC) {
        bk(CC) || this._logger.error("PostHog logs flush failed:", CC)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const CC = this._getConsoleLoader();
        if (CC) {
          this._isLoading = !0;
          try {
            CC(((CC, DC) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (CC || !DC) this._logger.error("Could not load logs script", CC), this._stopConsoleRecorder();
                else {
                  const CC = this._takeConsoleBuffer();
                  this._consoleLogsDispose = DC.initialize(this._client), this._isLoaded = !0, CC.length > 0 && DC.replay(this._client, CC)
                }
            }))
          } catch (CC) {
            throw this._isLoading = !1, CC
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(CC, DC) {
        const lC = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !lC.canCapture
          },
          getPersistedProperty: DC => DC === Ll.LogsQueue ? CC() : void 0,
          setPersistedProperty(CC, lC) {
            CC === Ll.LogsQueue && DC(null != lC ? lC : [])
          },
          _sendLogsBatch: CC => this._sendLogsBatch(CC),
          getLibraryId: () => lC.library.name,
          getLibraryVersion: () => lC.library.version
        }
      }
      _sendLogsBatch(CC) {
        return new Promise((DC => {
          if (eL(this._consecutiveStatusZeroFailures, 3)) return void DC({
            kind: "fatal",
            error: vk(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let lC = !1;
          const oC = CC => {
              lC || (lC = !0, clearTimeout(aC), DC(CC))
            },
            aC = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), oC({
                kind: "retry-later",
                error: vk(void 0, "logs request timed out")
              })
            }), 9e4),
            PC = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: CC,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((CC => {
            var DC;
            const lC = CC.statusCode;
            this._trackEndpointReachability(lC, PC), lC >= 200 && 300 > lC ? oC({
              kind: "ok"
            }) : 413 === lC ? oC({
              kind: "too-large"
            }) : 0 !== lC && 408 !== lC && 429 !== lC && 500 > lC ? oC({
              kind: "fatal",
              error: new Error(`logs request failed with status ${lC}`)
            }) : 0 === lC ? (CC.error || this._logger.warn("Logs request failed before receiving an HTTP response"), oC({
              kind: "retry-later",
              error: vk(CC.error, "logs request failed before receiving an HTTP response")
            })) : oC({
              kind: "retry-later",
              error: null !== (DC = CC.error) && void 0 !== DC ? DC : new Error(`logs request failed with status ${lC}`)
            })
          }), (CC => {
            oC({
              kind: "retry-later",
              error: CC
            })
          }))
        }))
      }
      _trackEndpointReachability(CC, DC) {
        (0 !== CC || DC) && (this._consecutiveStatusZeroFailures = qL(CC, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(CC) {
        this._queue.length > 0 && this._drainQueueViaTransport(CC, this._queue, this._resolvedConfig, this._client.library.name, (CC => {
          this._queue = CC
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(CC, this._consoleQueue, this._consoleResolvedConfig, Kk, (CC => {
          this._consoleQueue = CC
        }))
      }
      _drainQueueViaTransport(CC, DC, lC, oC, aC) {
        if (0 === DC.length) return;
        const PC = DC.map((CC => CC.record));
        aC([]);
        const AC = BA(PC, SA(lC, this._client.library.name, this._client.library.version), oC, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: AC,
          compression: "best-available",
          transport: CC,
          timeoutMs: 6e4
        }).catch((CC => this._logFlushError(CC)))
      }
    };
    const hk = FA("[NetworkMetrics]"),
      kk = () => {
        var CC;
        return (null == zD || null === (CC = zD.performance) || void 0 === CC ? void 0 : CC.now) ? zD.performance.now() : Date.now()
      },
      Qk = {
        "http:": 80,
        "https:": 443
      },
      rk = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      yk = (CC, DC) => {
        var lC;
        const oC = String(DC);
        return {
          method: String(CC).toUpperCase(),
          url: (null === (lC = FL(oC)) || void 0 === lC ? void 0 : lC.href) || oC
        }
      },
      ik = function(CC, DC, lC, oC, aC, PC) {
        let AC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var KC, LC;
          const vC = aC();
          if (!vC) return;
          const bC = lC || void 0,
            cC = kk() - oC,
            hC = FL(DC.url);
          if (hC && "http:" !== hC.protocol && "https:" !== hC.protocol) return;
          const kC = {
              url: (null == hC ? void 0 : hC.href) || DC.url,
              method: DC.method
            },
            QC = El(vC.name) ? vC.name(kC) : ul(vC.name) ? vC.name : "http.client.request.duration";
          if (!QC) return;
          const rC = AC && !bC ? void 0 : ((CC, DC) => CC ? 400 > CC ? void 0 : String(CC) : (null == DC ? void 0 : DC.name) || "_OTHER")(bC, PC),
            yC = Ea(Ea(Ea(Ea(Ea({}, (CC => {
              const DC = rk.has(CC) ? CC : "_OTHER";
              return Ea({
                "http.request.method": DC
              }, "_OTHER" === DC && CC !== DC ? {
                "http.request.method_original": CC
              } : {})
            })(kC.method)), hC ? (CC => {
              return {
                "server.address": CC.hostname.startsWith("[") && CC.hostname.endsWith("]") ? CC.hostname.slice(1, -1) : CC.hostname,
                "server.port": Number(CC.port) || Qk[CC.protocol],
                "url.scheme": CC.protocol.slice(0, -1),
                "url.template": (DC = CC.pathname, DC.split("/").map((CC => (CC => /^\d+$/.test(CC) || CC.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(CC))(CC) ? ":id" : CC)).join("/"))
              };
              var DC
            })(hC) : {}), bC ? {
              "http.response.status_code": bC
            } : {}), rC ? {
              "error.type": rC
            } : {}), null === (KC = vC.attributes) || void 0 === KC ? void 0 : KC.call(vC, kC, {
              status: bC,
              durationMs: cC
            }));
          null === (LC = CC.metrics) || void 0 === LC || LC.histogram(QC, cC, {
            unit: "ms",
            attributes: yC
          })
        } catch (CC) {
          hk.error("Failed to record network metric", CC)
        }
      },
      Xk = () => {},
      Rk = (CC, DC) => El(null == zD ? void 0 : zD.fetch) ? oh(zD, "fetch", (lC => function() {
        for (var oC = arguments.length, aC = new Array(oC), PC = 0; PC < oC; PC++) aC[PC] = arguments[PC];
        const AC = kk(),
          KC = lC.apply(this, aC);
        if (!DC()) return KC;
        try {
          var LC, vC, bC;
          const [lC, oC] = aC, PC = yk(null !== (LC = null !== (vC = null == oC ? void 0 : oC.method) && void 0 !== vC ? vC : null == lC ? void 0 : lC.method) && void 0 !== LC ? LC : "GET", null !== (bC = null == lC ? void 0 : lC.url) && void 0 !== bC ? bC : lC);
          return KC.then((lC => (ik(CC, PC, null == lC ? void 0 : lC.status, AC, DC, void 0, !0), lC)), (lC => {
            throw ik(CC, PC, void 0, AC, DC, lC), lC
          }))
        } catch (CC) {
          return hk.error("Failed to observe fetch", CC), KC
        }
      })) : Xk,
      Ek = (CC, DC) => {
        var lC;
        const oC = null == zD || null === (lC = zD.XMLHttpRequest) || void 0 === lC ? void 0 : lC.prototype;
        if (!oC) return Xk;
        const aC = new WeakMap,
          PC = oh(oC, "open", (CC => function() {
            for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
            try {
              (() => Rb.has(this))() || aC.set(this, yk(lC[0], lC[1]))
            } catch (CC) {
              hk.error("Failed to observe XHR open", CC)
            }
            return CC.apply(this, lC)
          })),
          AC = oh(oC, "send", (lC => function() {
            let oC;
            try {
              const lC = aC.get(this);
              if (lC && DC()) {
                const aC = kk();
                oC = () => {
                  this.removeEventListener("loadend", oC), ik(CC, lC, this.status, aC, DC)
                }, zA(this, "loadend", oC)
              }
            } catch (CC) {
              hk.error("Failed to observe XHR send", CC)
            }
            try {
              for (var PC = arguments.length, AC = new Array(PC), KC = 0; KC < PC; KC++) AC[KC] = arguments[KC];
              return lC.apply(this, AC)
            } catch (CC) {
              throw oC && this.removeEventListener("loadend", oC), CC
            }
          }));
        return () => {
          PC(), AC()
        }
      },
      xk = new WeakMap,
      nk = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      wk = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function uk(CC) {
      if (CC) return !0 === CC ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== CC.intent,
        model: !1 !== CC.model
      }
    }

    function jk(CC, DC) {
      return {}.hasOwnProperty.call(CC, DC)
    }

    function Sk(CC, DC) {
      const lC = Object.create(CC);
      return DC && Object.defineProperty(lC, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: DC
      }), lC
    }

    function Bk(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!ul(CC)) return;
      const oC = CC.trim();
      return oC ? (lC ? function(CC, DC) {
        return function(CC) {
          return CC.length >= 10240 && (ZP.test(CC) || function(CC) {
            const DC = dP.exec(CC);
            if (!DC) return !1;
            let lC;
            try {
              lC = decodeURIComponent(CC.slice(DC[0].length))
            } catch (CC) {
              return !1
            }
            return MP.test(lC.replace(/[\r\n]/g, ""))
          }(CC) || TP.test(CC) && UP.test(CC))
        }(CC) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(CC, DC, lC) {
          const oC = 4 * lC.maxStringLength;
          if (CC.length > oC) {
            const aC = DC(CC.slice(0, function(CC, DC) {
              let lC = DC;
              for (; lC > 0 && !tP.test(CC[lC - 1]);) lC--;
              return lC
            }(CC, oC)));
            if (aC.length >= 2 * lC.maxStringLength) return aC + lC.truncationSuffix
          }
          return DC(CC)
        }(CC, (CC => function(CC) {
          return vA(CC, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(CC) {
          let DC = CC.replace(mP, " ");
          return DC = DC.replace(fP, sP), DC = DC.replace(GP, sP), DC = DC.replace(gP, `$1${sP}`), DC = DC.replace(YP, hA), DC = DC.replace(zP, sP), DC = DC.replace(pP, `$1${sP}`), DC = DC.replace(CA, `$1${sP}`), DC
        }(bA(CC)))), DC)
      }(oC, wk) : oC).slice(0, DC) : void 0
    }

    function sk(CC) {
      try {
        return xl(CC) && !0 === CC.isError
      } catch (CC) {
        return !1
      }
    }
    const Zk = {
        featureFlags: class extends Hh {
          constructor(CC) {
            const DC = new mh(CC.config, CC._shouldDisableFlags());
            super(DC), this.name = Rc, this._instance = CC, this._mutableConfigSource = DC
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(CC, DC) {
            this._mutableConfigSource.update(CC, DC), this._onConfigUpdated()
          }
        }
      },
      Uk = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var CC;
            return !!(null === (CC = this._lazyLoadedSessionRecording) || void 0 === CC ? void 0 : CC.isStarted)
          }
          get status() {
            var CC, DC;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (CC = null === (DC = this._lazyLoadedSessionRecording) || void 0 === DC ? void 0 : DC.status) && void 0 !== CC ? CC : this._recordingStatus
          }
          constructor(CC) {
            if (this._instance = CC, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = bh, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var CC, DC;
                if (!(null == pD ? void 0 : pD.visibilityState) || "visible" === pD.visibilityState) return !0;
                const lC = null == zD || null === (CC = zD.performance) || void 0 === CC || null === (DC = CC.getEntriesByType) || void 0 === DC ? void 0 : DC.call(CC, "visibility-state");
                return !(null == lC ? void 0 : lC.length) || lC.some((CC => "visible" === CC.name))
              })(), this._onVisibilityChange = () => {
                var CC, DC;
                "visible" === (null == pD ? void 0 : pD.visibilityState) && (this._documentWasEverVisible = !0, null === (CC = this._lazyLoadedSessionRecording) || void 0 === CC || null === (DC = CC.setDocumentWasEverVisible) || void 0 === DC || DC.call(CC, !0))
              }, !this._instance.sessionManager) throw hh.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == pD ? void 0 : pD.addEventListener) && zA(pD, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: CC = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var DC;
            this._sessionRecordingDisposed = !0, null == pD || null === (DC = pD.removeEventListener) || void 0 === DC || DC.call(pD, "visibilitychange", this._onVisibilityChange), CC ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var CC;
            const DC = !!(null === (CC = this._instance.get_property("$session_recording_remote_config")) || void 0 === CC ? void 0 : CC.enabled),
              lC = !this._config.disable_session_recording,
              oC = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return zD && DC && lC && !oC
          }
          startIfEnabledOrStop(CC) {
            var DC;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (DC = this._lazyLoadedSessionRecording) || void 0 === DC ? void 0 : DC.isStarted)) return;
            const lC = !wl(Object.assign) && !wl(Array.from);
            this._isRecordingEnabled && lC ? (this._lazyLoadAndStart(CC), hh.info("starting")) : (this._recordingStatus = bh, this.stopRecording())
          }
          _lazyLoadAndStart(CC) {
            var DC, lC;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = ch), (null == Kl || null === (DC = Kl.__PosthogExtensions__) || void 0 === DC || null === (DC = DC.rrweb) || void 0 === DC ? void 0 : DC.record) && (null === (lC = Kl.__PosthogExtensions__) || void 0 === lC ? void 0 : lC.initSessionRecording)) this._onScriptLoaded(CC);
              else {
                var oC, aC;
                const DC = this._instance.sessionManager;
                null === (oC = Kl.__PosthogExtensions__) || void 0 === oC || null === (aC = oC.loadExternalDependency) || void 0 === aC || aC.call(oC, this._instance, this._scriptName, (lC => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === DC) return lC ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), hh.error("could not load recorder", lC)) : void this._onScriptLoaded(CC);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var CC, DC;
            null === (CC = this._persistFlagsOnSessionListener) || void 0 === CC || CC.call(this), this._persistFlagsOnSessionListener = void 0, null === (DC = this._lazyLoadedSessionRecording) || void 0 === DC || DC.stop()
          }
          _discardRecording() {
            let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var DC, lC;
            null === (DC = this._persistFlagsOnSessionListener) || void 0 === DC || DC.call(this), this._persistFlagsOnSessionListener = void 0, null === (lC = this._lazyLoadedSessionRecording) || void 0 === lC || lC.discard({
              discardProducerEvents: CC
            })
          }
          _resetSampling() {
            var CC, DC;
            null === (CC = this._persistence) || void 0 === CC || CC.unregister("$session_is_sampled"), null === (DC = this._persistence) || void 0 === DC || DC.unregister("$replay_sample_rate")
          }
          _validateSampleRate(CC, DC) {
            if (Bl(CC)) return null;
            const lC = sl(CC) ? CC : parseFloat(CC);
            return "number" != typeof(oC = lC) || !Number.isFinite(oC) || 0 > oC || oC > 1 ? (hh.warn(`${DC} must be between 0 and 1. Ignoring invalid value:`, CC), null) : lC;
            var oC
          }
          _persistRemoteConfig(CC) {
            if (this._persistence) {
              var DC, lC;
              const oC = this._persistence,
                aC = () => {
                  var DC;
                  const lC = !1 === CC.sessionRecording ? void 0 : CC.sessionRecording,
                    aC = this._validateSampleRate(null === (DC = this._config.session_recording) || void 0 === DC ? void 0 : DC.sampleRate, "session_recording.sampleRate"),
                    PC = this._validateSampleRate(null == lC ? void 0 : lC.sampleRate, "remote config sampleRate"),
                    AC = null != aC ? aC : PC;
                  Bl(AC) && this._resetSampling();
                  const KC = null == lC ? void 0 : lC.minimumDurationMilliseconds;
                  oC.register({
                    [WC]: Ea(Ea({
                      cache_timestamp: Date.now(),
                      enabled: !!lC
                    }, lC), {}, {
                      networkPayloadCapture: Ea({
                        capturePerformance: CC.capturePerformance
                      }, null == lC ? void 0 : lC.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == lC ? void 0 : lC.recordCanvas,
                        fps: null == lC ? void 0 : lC.canvasFps,
                        quality: null == lC ? void 0 : lC.canvasQuality
                      },
                      sampleRate: AC,
                      minimumDurationMilliseconds: wl(KC) ? null : KC,
                      endpoint: null == lC ? void 0 : lC.endpoint,
                      triggerMatchType: null == lC ? void 0 : lC.triggerMatchType,
                      masking: null == lC ? void 0 : lC.masking,
                      urlTriggers: null == lC ? void 0 : lC.urlTriggers,
                      version: null == lC ? void 0 : lC.version,
                      triggerGroups: null == lC ? void 0 : lC.triggerGroups
                    })
                  })
                };
              aC(), null === (DC = this._persistFlagsOnSessionListener) || void 0 === DC || DC.call(this), this._persistFlagsOnSessionListener = null === (lC = this._instance.sessionManager) || void 0 === lC ? void 0 : lC.onSessionId(aC)
            }
          }
          onRemoteConfig(CC) {
            const DC = CC.ok ? CC.config : void 0;
            return DC && "sessionRecording" in DC ? !1 === DC.sessionRecording ? (this._persistRemoteConfig(DC), void this._discardRecording()) : (this._persistRemoteConfig(DC), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [UD]: !0
            }), hh.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(CC) {
            let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var lC;
            (null === (lC = this._lazyLoadedSessionRecording) || void 0 === lC ? void 0 : lC.log) ? this._lazyLoadedSessionRecording.log(CC, DC): hh.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var CC, DC;
            const lC = null === (CC = this._instance) || void 0 === CC || null === (CC = CC.persistence) || void 0 === CC ? void 0 : CC.get_property(WC);
            return (null == lC || null === (DC = lC.scriptConfig) || void 0 === DC ? void 0 : DC.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const CC = this._instance.get_property(WC);
            if (!CC) return !1;
            let DC;
            try {
              DC = "object" == typeof CC ? CC : JSON.parse(CC)
            } catch (CC) {
              return hh.warn("persisted remote config for session recording is invalid and will be ignored", CC), !1
            }
            return !Bl(DC.cache_timestamp) && 36e5 >= Date.now() - DC.cache_timestamp
          }
          _onScriptLoaded(CC) {
            var DC, lC, oC;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (DC = Kl.__PosthogExtensions__) || void 0 === DC ? void 0 : DC.initSessionRecording)) return hh.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [ZD]: !0
              });
              var aC;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (aC = Kl.__PosthogExtensions__) || void 0 === aC ? void 0 : aC.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", hh.info("persisted remote config is stale, requesting fresh config before starting"), void new Fv(this._instance).load()
              }
              this._recordingStatus = ch, null === (lC = (oC = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === lC || lC.call(oC, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(CC)
            } else this._recordingStatus = bh
          }
          onRRwebEmit(CC) {
            var DC, lC;
            null === (DC = this._lazyLoadedSessionRecording) || void 0 === DC || null === (lC = DC.onRRwebEmit) || void 0 === lC || lC.call(DC, CC)
          }
          overrideLinkedFlag() {
            var CC, DC;
            this._lazyLoadedSessionRecording || null === (DC = this._persistence) || void 0 === DC || DC.register({
              $replay_override_linked_flag: !0
            }), null === (CC = this._lazyLoadedSessionRecording) || void 0 === CC || CC.overrideLinkedFlag()
          }
          overrideSampling() {
            var CC, DC;
            this._lazyLoadedSessionRecording || null === (DC = this._persistence) || void 0 === DC || DC.register({
              $replay_override_sampling: !0
            }), null === (CC = this._lazyLoadedSessionRecording) || void 0 === CC || CC.overrideSampling()
          }
          overrideTrigger(CC) {
            var DC, lC;
            this._lazyLoadedSessionRecording || null === (lC = this._persistence) || void 0 === lC || lC.register({
              ["url" === CC ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (DC = this._lazyLoadedSessionRecording) || void 0 === DC || DC.overrideTrigger(CC)
          }
          get sdkDebugProperties() {
            var CC;
            const DC = {};
            for (const oC of kh) {
              var lC;
              const CC = null === (lC = this._instance.sessionPersistence) || void 0 === lC ? void 0 : lC.get_property(oC);
              wl(CC) || (DC[oC] = CC)
            }
            return Ea(Ea({}, DC), (null === (CC = this._lazyLoadedSessionRecording) || void 0 === CC ? void 0 : CC.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(CC, DC) {
            var lC;
            return !!(null === (lC = this._lazyLoadedSessionRecording) || void 0 === lC ? void 0 : lC.tryAddCustomEvent(CC, DC))
          }
          flushBeforeIdentityReset() {
            var CC, DC;
            null === (CC = this._lazyLoadedSessionRecording) || void 0 === CC || null === (DC = CC.flushBeforeIdentityReset) || void 0 === DC || DC.call(CC)
          }
        }
      },
      Tk = {
        autocapture: class extends Nc {
          constructor(CC) {
            super(new pc(CC)), this.instance = CC
          }
        },
        historyAutocapture: class {
          constructor(CC) {
            this._isFlushingPageview = !1, this._instance = CC, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const CC = this._getCaptureOptions();
            return !!(CC.path || CC.search || this._shouldCaptureHashChanges(CC))
          }
          startIfEnabled() {
            this.isEnabled && (tA.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, tA.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            zD && zD.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(CC) {
            var DC;
            if (!zD || (null === (DC = zD.history[CC]) || void 0 === DC ? void 0 : DC.__posthog_wrapped__)) return;
            const lC = this;
            oh(zD.history, CC, (DC => function(oC, aC, PC) {
              var AC;
              lC._isUrlChanging(PC) && lC._flushPendingPageview(), DC.call(this, oC, aC, PC), lC._capturePageview(CC, !lC._isFlushingPageview && "popstate" !== (null == zD || null === (AC = zD.event) || void 0 === AC ? void 0 : AC.type))
            }))
          }
          _getCurrentLocation() {
            const CC = null == zD ? void 0 : zD.location;
            if (null == CC ? void 0 : CC.pathname) return {
              pathname: CC.pathname,
              search: CC.search,
              hash: CC.hash
            }
          }
          _getCaptureOptions() {
            const CC = this._instance.config.capture_pageview;
            return "history_change" === CC ? {
              path: !0
            } : xl(CC) ? CC : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(CC) {
            const DC = this._getCaptureOptions(),
              lC = this._lastLocation;
            return !(!lC || !(DC.path && CC.pathname !== lC.pathname || DC.search && CC.search !== lC.search || this._shouldCaptureHashChanges(DC) && CC.hash !== lC.hash))
          }
          _capturePageview(CC) {
            let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              DC || this._flushPendingPageview();
              const lC = this._getCurrentLocation();
              if (!lC) return;
              if (this._hasLocationChanged(lC)) {
                const lC = () => this._instance.capture(mD, {
                  navigation_type: CC
                });
                DC ? (this._pendingPageview = lC, Promise.resolve().then((() => this._flushPendingPageview()))) : lC()
              }
              this._lastLocation = lC
            } catch (DC) {
              tA.error(`Error capturing ${CC} pageview`, DC)
            }
          }
          _isUrlChanging(CC) {
            var DC, lC;
            return !(Bl(CC) || !zD) && (null === (DC = FL(String(CC))) || void 0 === DC ? void 0 : DC.href) !== (null === (lC = zD.location) || void 0 === lC ? void 0 : lC.href)
          }
          _flushPendingPageview() {
            const CC = this._pendingPageview;
            if (CC) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                CC()
              } catch (CC) {
                tA.error("Error capturing deferred pageview", CC)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const CC = () => {
              this._capturePageview("popstate")
            };
            zA(zD, "popstate", CC), this._popstateListener = () => {
              zD && zD.removeEventListener("popstate", CC)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const CC = () => {
              this._capturePageview("hashchange")
            };
            zA(zD, "hashchange", CC), this._hashchangeListener = () => {
              zD && zD.removeEventListener("hashchange", CC)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(CC) {
            var DC;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = CC, this._enabledServerSide = !!(null === (DC = this.instance.persistence) || void 0 === DC ? void 0 : DC.props[IC]), this.rageclicks = new fc(CC.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let CC = 5e3;
            return xl(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (CC = this._config.capture_heatmaps.flush_interval_milliseconds), CC
          }
          get isEnabled() {
            return Bl(this._config.capture_heatmaps) ? Bl(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              Qh.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var CC;
              clearInterval(null !== (CC = this._flushInterval) && void 0 !== CC ? CC : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(CC) {
            if (!CC.ok) return;
            const DC = CC.config;
            if (!("heatmaps" in DC)) return;
            const lC = !!DC.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [IC]: lC
            }), this._enabledServerSide = lC, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const CC = this._buffer;
            return this._buffer = void 0, CC
          }
          _onDeadClick(CC) {
            rh(CC.originalEvent) && this._onClick(CC.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == pD ? void 0 : pD.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            zD && pD && (this._flushHandler = this._flush.bind(this), zA(zD, WD, this._flushHandler), this._onClickHandler = CC => this._onClick(CC || (null == zD ? void 0 : zD.event)), zA(pD, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = CC => this._onMouseMove(CC || (null == zD ? void 0 : zD.event)), zA(pD, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new nL(this.instance, EL, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), zA(pD, xC, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var CC;
            zD && pD && (this._flushHandler && zD.removeEventListener(WD, this._flushHandler), this._onClickHandler && pD.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && pD.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && pD.removeEventListener(xC, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (CC = this._deadClicksCapture) || void 0 === CC || CC.stop(), this._initialized = !1)
          }
          _getProperties(CC, DC) {
            const lC = this.instance.scrollManager.scrollY(),
              oC = this.instance.scrollManager.scrollX(),
              aC = this.instance.scrollManager.scrollElement(),
              PC = function(CC, DC, lC) {
                let oC = CC;
                for (; oC && ZK(oC) && !UK(oC, "body");) {
                  if (oC === lC) return !1;
                  let KC;
                  try {
                    var aC, PC, AC;
                    KC = null === (aC = null !== (PC = null === (AC = oC.ownerDocument) || void 0 === AC ? void 0 : AC.defaultView) && void 0 !== PC ? PC : zD) || void 0 === aC ? void 0 : aC.getComputedStyle(oC).position
                  } catch (CC) {
                    return !1
                  }
                  if (hl(DC, KC)) return !0;
                  oC = HK(oC)
                }
                return !1
              }(FK(CC), ["fixed", "sticky"], aC);
            return {
              x: CC.clientX + (PC ? 0 : oC),
              y: CC.clientY + (PC ? 0 : lC),
              target_fixed: PC,
              type: DC
            }
          }
          _onClick(CC) {
            let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var lC;
            if (sK(CC.target) || !rh(CC)) return;
            const oC = this._getProperties(CC, DC);
            (null === (lC = this.rageclicks) || void 0 === lC ? void 0 : lC.isRageClick(CC.clientX, CC.clientY, (new Date).getTime())) && lL(FK(CC), this.instance.config.rageclick) && this._capture(Ea(Ea({}, oC), {}, {
              type: "rageclick"
            })), this._capture(oC)
          }
          _onMouseMove(CC) {
            !sK(CC.target) && rh(CC) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(CC, "mousemove"))
            }), 500))
          }
          _capture(CC) {
            if (!zD) return;
            const DC = this._config.disable_capture_url_hashes ? ha(zD.location.href) : zD.location.href,
              lC = this._config.custom_personal_data_properties,
              oC = this._config.mask_personal_data_properties ? [...HL, ...lC || []] : [],
              aC = OL(DC, oC, mL);
            this._buffer = this._buffer || {}, this._buffer[aC] || (this._buffer[aC] = []), this._buffer[aC].push(CC)
          }
          _flush() {
            this._buffer && !nl(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: nL,
        webVitalsAutocapture: class {
          constructor(CC) {
            var DC;
            this._instance = CC, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", Ea({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((CC, DC) => Ea(Ea({}, CC), {}, {
                [`$web_vitals_${DC.name}_event`]: Ea({}, DC),
                [`$web_vitals_${DC.name}_value`]: DC.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = CC => {
              var DC;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, Bl(null == CC ? void 0 : CC.name) || Bl(null == CC ? void 0 : CC.value)) return void Ph.error("Invalid metric received", CC);
              const lC = "string" == typeof CC.navigationURL ? CC.navigationURL : void 0,
                oC = this._maskedURL(lC);
              if (wl(oC)) return;
              const aC = sl(CC.navigationId) || "string" == typeof CC.navigationId ? `navigation:${CC.navigationId}` : `url:${oC}`;
              if (this._maxAllowedValue && CC.value >= this._maxAllowedValue) return void Ph.error("Ignoring metric with value >= " + this._maxAllowedValue, CC);
              this._buffer.navigationKey !== aC && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), wl(this._buffer.navigationKey) && (this._buffer.navigationKey = aC, this._buffer.url = oC), this._buffer.firstMetricTimestamp = wl(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const PC = null === (DC = this._instance.sessionManager) || void 0 === DC ? void 0 : DC.checkAndGetSessionAndWindowId(!0),
                AC = Ea(Ea(Ea({}, CC), lC ? {
                  navigationURL: oC
                } : {}), {}, {
                  $current_url: oC,
                  timestamp: Date.now()
                });
              if (delete AC.entries, xl(CC.attribution) && this.attributionMetrics.indexOf(CC.name) > -1) {
                const DC = {};
                for (const lC of vh) {
                  const oC = "url" === lC && "string" == typeof CC.attribution[lC] ? this._maskedURL(CC.attribution[lC]) : CC.attribution[lC];
                  wl(oC) || (DC[lC] = oC)
                }
                AC.attribution = DC
              } else delete AC.attribution;
              wl(PC) || (AC.$session_id = PC.sessionId, AC.$window_id = PC.windowId), this._buffer.metrics.push(AC), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let CC, DC, lC, oC, aC = !1;
              const PC = Kl.__PosthogExtensions__,
                AC = null == PC ? void 0 : PC.postHogWebVitalsCallbacksByFlavor,
                KC = (null == AC ? void 0 : AC[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && wl(AC) ? null == PC ? void 0 : PC.postHogWebVitalsCallbacks : void 0);
              if (!wl(KC)) {
                const PC = KC.withoutAttribution,
                  AC = this.attributionMetrics;
                aC = !wl(PC), CC = AC.indexOf("LCP") > -1 ? KC.onLCP : (null == PC ? void 0 : PC.onLCP) || KC.onLCP, DC = AC.indexOf("CLS") > -1 ? KC.onCLS : (null == PC ? void 0 : PC.onCLS) || KC.onCLS, lC = AC.indexOf("FCP") > -1 ? KC.onFCP : (null == PC ? void 0 : PC.onFCP) || KC.onFCP, oC = AC.indexOf("INP") > -1 ? KC.onINP : (null == PC ? void 0 : PC.onINP) || KC.onINP
              }
              if (!(CC && DC && lC && oC)) return void Ph.error("web vitals callbacks not loaded - not starting");
              const LC = {
                  reportSoftNavs: this.useSoftNavs
                },
                vC = aC && this.attributionMetrics.indexOf("INP") > -1 ? Ea(Ea({}, LC), {}, {
                  includeProcessedEventEntries: !1
                }) : LC;
              this.allowedMetrics.indexOf("LCP") > -1 && CC(this._addToBuffer.bind(this), LC), this.allowedMetrics.indexOf("CLS") > -1 && DC(this._addToBuffer.bind(this), LC), this.allowedMetrics.indexOf("FCP") > -1 && lC(this._addToBuffer.bind(this), LC), this.allowedMetrics.indexOf("INP") > -1 && oC(this._addToBuffer.bind(this), vC), this._initialized = !0
            }, this._enabledServerSide = !!(null === (DC = this._instance.persistence) || void 0 === DC ? void 0 : DC.props[FC]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var CC, DC;
            const lC = xl(this._perfConfig) ? null === (CC = this._perfConfig) || void 0 === CC ? void 0 : CC.web_vitals_allowed_metrics : void 0;
            return Bl(lC) ? (null === (DC = this._instance.persistence) || void 0 === DC ? void 0 : DC.props.$web_vitals_allowed_metrics) || Kh : lC
          }
          get flushToCaptureTimeoutMs() {
            return (xl(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const CC = xl(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return Ul(CC) ? CC ? Kh : [] : Rl(CC) ? CC : Lh
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const CC = xl(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != CC && CC
          }
          get _maxAllowedValue() {
            const CC = xl(this._perfConfig) && sl(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : Ah;
            return CC > 0 && 6e4 >= CC ? Ah : CC
          }
          get isEnabled() {
            const CC = null == Cl ? void 0 : Cl.protocol;
            if ("http:" !== CC && "https:" !== CC) return Ph.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const DC = xl(this._perfConfig) ? this._perfConfig.web_vitals : Ul(this._perfConfig) ? this._perfConfig : void 0;
            return Ul(DC) ? DC : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (Ph.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(CC) {
            if (!CC.ok) return;
            const DC = CC.config;
            if (!("capturePerformance" in DC)) return;
            const lC = xl(DC.capturePerformance) && !!DC.capturePerformance.web_vitals,
              oC = xl(DC.capturePerformance) ? DC.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [FC]: lC
            }), this._instance.persistence.register({
              [HC]: oC
            })), this._enabledServerSide = lC, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(CC) {
            var DC;
            const lC = Kl.__PosthogExtensions__,
              oC = this._callbackFlavor,
              aC = null == lC ? void 0 : lC.postHogWebVitalsCallbacksByFlavor;
            (null == aC ? void 0 : aC[oC]) || "web-vitals" === oC && wl(aC) && (null == lC ? void 0 : lC.postHogWebVitalsCallbacks) ? CC() : null == lC || null === (DC = lC.loadExternalDependency) || void 0 === DC || DC.call(lC, this._instance, oC, (DC => {
              DC ? Ph.error("failed to load script", DC) : CC()
            }))
          }
          _maskedURL(CC) {
            const DC = CC || (null == zD ? void 0 : zD.location.href);
            if (!DC) return void Ph.error("Could not determine current URL");
            const lC = this._instance.config.disable_capture_url_hashes ? ha(DC) : DC,
              oC = this._instance.config.custom_personal_data_properties,
              aC = this._instance.config.mask_personal_data_properties ? [...HL, ...oC || []] : [];
            return OL(lC, aC, mL)
          }
        }
      },
      dk = {
        exceptionObserver: class {
          constructor(CC) {
            var DC;
            this._startCapturing = () => {
              var CC;
              if (!zD || !this.isEnabled || !(null === (CC = Kl.__PosthogExtensions__) || void 0 === CC ? void 0 : CC.errorWrappingFunctions)) return;
              const DC = Kl.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                lC = Kl.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                oC = Kl.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = DC(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = lC(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = oC(this.captureException.bind(this)))
              } catch (CC) {
                Ch.error("failed to start", CC), this._stopCapturing()
              }
            }, this._instance = CC, this._remoteEnabled = !!(null === (DC = this._instance.persistence) || void 0 === DC ? void 0 : DC.props[eC]), this._rateLimiter = new gl(Ea(Ea({}, function() {
              let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var DC, lC, oC, aC;
              return {
                refillRate: null !== (DC = null !== (lC = CC.exceptionRateLimiterRefillRate) && void 0 !== lC ? lC : CC.__exceptionRateLimiterRefillRate) && void 0 !== DC ? DC : 1,
                bucketSize: null !== (oC = null !== (aC = CC.exceptionRateLimiterBucketSize) && void 0 !== aC ? aC : CC.__exceptionRateLimiterBucketSize) && void 0 !== oC ? oC : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: Ch
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const CC = this._instance.config.capture_exceptions;
            let DC = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return xl(CC) ? DC = Ea(Ea({}, DC), CC) : (wl(CC) ? this._remoteEnabled : CC) && (DC = Ea(Ea({}, DC), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), DC
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (Ch.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(CC) {
            var DC, lC, oC;
            (null === (DC = Kl.__PosthogExtensions__) || void 0 === DC ? void 0 : DC.errorWrappingFunctions) ? CC(): null === (lC = Kl.__PosthogExtensions__) || void 0 === lC || null === (oC = lC.loadExternalDependency) || void 0 === oC || oC.call(lC, this._instance, "exception-autocapture", (DC => {
              if (DC) return Ch.error("failed to load script", DC);
              CC()
            }))
          }
          _stopCapturing() {
            var CC, DC, lC;
            null === (CC = this._unwrapOnError) || void 0 === CC || CC.call(this), this._unwrapOnError = void 0, null === (DC = this._unwrapUnhandledRejection) || void 0 === DC || DC.call(this), this._unwrapUnhandledRejection = void 0, null === (lC = this._unwrapConsoleError) || void 0 === lC || lC.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(CC) {
            if (!CC.ok) return;
            const DC = CC.config;
            "autocaptureExceptions" in DC && (this._remoteEnabled = !!DC.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [eC]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(CC) {
            try {
              var DC, lC, oC;
              const aC = null !== (DC = null == CC || null === (lC = CC.$exception_list) || void 0 === lC || null === (lC = lC[0]) || void 0 === lC ? void 0 : lC.type) && void 0 !== DC ? DC : "Exception";
              if (this._rateLimiter.consumeRateLimit(aC)) return void Ch.info("Skipping exception capture because of client rate limiting.", {
                exception: aC
              });
              null === (oC = this._instance.exceptions) || void 0 === oC || oC.sendExceptionEvent(CC)
            } catch (CC) {}
          }
        },
        exceptions: class {
          constructor(CC) {
            var DC, lC;
            this._suppressionRules = [], this._errorPropertiesBuilder = new Ba([new za, new AP, new Na, new Ya, new aP, new oP, new CP, new PP], function(CC) {
              for (var DC = arguments.length, lC = new Array(DC > 1 ? DC - 1 : 0), oC = 1; oC < DC; oC++) lC[oC - 1] = arguments[oC];
              return function(DC) {
                let oC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const aC = [],
                  PC = DC.split("\n"),
                  AC = Math.min(PC.length, oC + 1e3),
                  KC = [];
                for (let bC = oC; AC > bC; bC++) {
                  const DC = PC[bC];
                  if (DC.length > 1024) continue;
                  const oC = Oa.test(DC) ? DC.replace(Oa, "$1") : DC;
                  if (!oC.match(/\S*Error: /)) {
                    for (const DC of lC) {
                      const lC = DC(oC, CC);
                      if (lC) {
                        aC.push(lC);
                        const CC = Ha(aC);
                        if (CC) {
                          for (let DC = KC.length - 1; DC >= 0; DC--) {
                            const lC = KC[DC];
                            if (CC.start >= lC.start + lC.length) break;
                            KC.pop()
                          }
                          KC.push(CC)
                        }
                        break
                      }
                    }
                    if (Ga(aC, KC) >= 50) break
                  }
                }
                const LC = [...KC].sort(((CC, DC) => DC.start - CC.start)),
                  vC = LC[LC.length - 1];
                if (vC) {
                  const CC = ma(aC, vC);
                  aC.splice(vC.start - CC, CC);
                  for (const DC of LC) DC.start -= CC
                }
                for (const CC of LC) Wa(aC, CC);
                return KC.some((CC => 0 === CC.start && aC.length === CC.length)) && function(CC) {
                    const DC = CC.map((CC => `${CC.function}|${CC.filename}|${CC.lineno}|${CC.colno}|${CC.module}`));
                    let lC = 0;
                    for (let oC = 1; DC.length > oC; oC++) ga(DC, oC, lC) && (lC = oC);
                    CC.push(...CC.splice(0, lC))
                  }(aC),
                  function(CC) {
                    if (!CC.length) return [];
                    const DC = Array.from(CC);
                    return DC.reverse(), DC.slice(0, 50).map((CC => {
                      return Ea(Ea({}, CC), {}, {
                        filename: CC.filename || (lC = DC, lC[lC.length - 1] || {}).filename,
                        function: CC.function || "?"
                      });
                      var lC
                    }))
                  }(aC)
              }
            }("web:javascript", qa, Ja)), this._instance = CC, this._suppressionRules = null !== (DC = null === (lC = this._instance.persistence) || void 0 === lC ? void 0 : lC.get_property("$error_tracking_suppression_rules")) && void 0 !== DC ? DC : [], this._exceptionStepsConfig = cP(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new hP(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = cP(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(CC) {
            var DC, lC, oC;
            if (!CC.ok) return;
            const aC = CC.config;
            if (!("errorTracking" in aC)) return;
            const PC = null !== (DC = null === (lC = aC.errorTracking) || void 0 === lC ? void 0 : lC.suppressionRules) && void 0 !== DC ? DC : [],
              AC = null === (oC = aC.errorTracking) || void 0 === oC ? void 0 : oC.captureExtensionExceptions;
            this._suppressionRules = PC, this._instance.persistence && this._instance.persistence.register({
              [qC]: this._suppressionRules,
              [tC]: AC
            })
          }
          get _captureExtensionExceptions() {
            var CC;
            const DC = !!this._instance.get_property(tC),
              lC = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (CC = null != lC ? lC : DC) && void 0 !== CC && CC
          }
          buildProperties(CC, DC) {
            return this._errorPropertiesBuilder.buildFromUnknown(CC, {
              syntheticException: null == DC ? void 0 : DC.syntheticException,
              mechanism: {
                handled: null == DC ? void 0 : DC.handled
              }
            })
          }
          addExceptionStep(CC, DC) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!ul(CC) || 0 === CC.trim().length) return void Gh.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: lC,
                droppedKeys: oC
              } = function(CC) {
                if (!CC) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const DC = [];
                return {
                  sanitizedProperties: Object.keys(CC).reduce(((lC, oC) => vP.has(oC) ? (DC.push(oC), lC) : (lC[oC] = CC[oC], lC)), {}),
                  droppedKeys: DC
                }
              }(this._coerceExceptionStepProperties(DC));
              oC.length > 0 && Gh.warn("Ignoring reserved exception step fields", {
                droppedKeys: oC
              }), this._exceptionStepsBuffer.add(Ea({
                [KP]: CC,
                [LP]: (new Date).toISOString()
              }, lC))
            } catch (CC) {
              Gh.error("Failed to add exception step. Ignoring breadcrumb.", CC)
            }
          }
          sendExceptionEvent(CC) {
            try {
              const DC = CC.$exception_list;
              if (this._isExceptionList(DC)) {
                if (this._matchesSuppressionRule(DC)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void Gh.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(DC)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void Gh.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(DC)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void Gh.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(DC)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void Gh.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const lC = this._exceptionStepsConfig.enabled && Bl(CC.$exception_steps) ? this._addBufferedExceptionSteps(CC) : CC,
                oC = function() {
                  if ("u" > typeof process) {
                    var CC;
                    const DC = null === (CC = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === CC ? void 0 : CC.trim();
                    if (DC) return DC
                  }
                  const DC = globalThis._posthogReleaseId;
                  return "string" == typeof DC && DC.length > 0 ? DC : void 0
                }();
              oC && (lC.$release_id = oC);
              try {
                const CC = this._instance.capture("$exception", lC, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return CC && this._exceptionStepsBuffer.clear(), CC
              } catch (CC) {
                return fh(CC) || Gh.error("Failed to capture exception event. Dropping this exception.", CC), void this._exceptionStepsBuffer.clear()
              }
            } catch (CC) {
              return void(fh(CC) || Gh.error("Failed to process exception event. Ignoring this exception.", CC))
            }
          }
          _addBufferedExceptionSteps(CC) {
            try {
              const DC = this._exceptionStepsBuffer.getAttachable();
              return 0 === DC.length ? CC : Ea(Ea({}, CC), {}, {
                $exception_steps: DC
              })
            } catch (aC) {
              return Gh.error("Failed to read buffered exception steps. Capturing exception without steps.", aC), CC
            }
          }
          _addDroppedExceptionStep(CC) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [KP]: CC,
              [LP]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(CC) {
            return xl(CC) ? Ea({}, CC) : {}
          }
          _getExceptionStepsConfig() {
            var CC, DC;
            return null !== (CC = null === (DC = this._instance.config.error_tracking) || void 0 === DC ? void 0 : DC.exception_steps) && void 0 !== CC ? CC : {}
          }
          _matchesSuppressionRule(CC) {
            if (0 === CC.length) return !1;
            try {
              const DC = CC.reduce(((CC, DC) => {
                let {
                  type: lC,
                  value: oC
                } = DC;
                return ul(lC) && lC.length > 0 && CC.$exception_types.push(lC), ul(oC) && oC.length > 0 && CC.$exception_values.push(oC), CC
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((CC => {
                const lC = CC.values.map((CC => {
                  const lC = oc[CC.operator],
                    oC = DC[CC.key];
                  if (!lC || !oC) return !1;
                  const aC = Rl(CC.value) ? CC.value : [CC.value];
                  return aC.length > 0 && lC(aC, oC)
                }));
                return "OR" === CC.type ? lC.some(Boolean) : lC.every(Boolean)
              }))
            } catch (CC) {
              return Gh.warn("Failed to evaluate suppression rules. Capturing the exception.", CC), !1
            }
          }
          _isExtensionException(CC) {
            const DC = CC.flatMap((CC => {
                var DC, lC;
                return null !== (DC = null === (lC = CC.stacktrace) || void 0 === lC ? void 0 : lC.frames) && void 0 !== DC ? DC : []
              })),
              lC = DC.filter((CC => {
                let {
                  filename: DC
                } = CC;
                return !!DC && Yh.some((CC => DC.startsWith(CC)))
              }));
            return 0 !== lC.length && (!lC.every((CC => {
              let {
                filename: DC
              } = CC;
              return !!DC && DC.startsWith(gh)
            })) || CC.some((CC => {
              let {
                type: DC,
                value: lC
              } = CC;
              return "NoResponse" === DC || ul(lC) && zh.some((CC => {
                let {
                  value: DC,
                  exact: oC
                } = CC;
                return oC ? lC === DC : lC.includes(DC)
              }))
            })) && !DC.some((CC => {
              let {
                in_app: DC,
                filename: lC
              } = CC;
              return DC && !(null == lC ? void 0 : lC.startsWith(gh))
            })))
          }
          _isInjectedBrowserScriptException(CC) {
            return CC.some((CC => {
              let {
                value: DC
              } = CC;
              return ul(DC) && Nh.some((CC => DC.includes(CC)))
            }))
          }
          _isPostHogException(CC) {
            if (CC.length > 0) {
              var DC, lC, oC, aC;
              const PC = null !== (DC = null === (lC = CC[0].stacktrace) || void 0 === lC ? void 0 : lC.frames) && void 0 !== DC ? DC : [],
                AC = PC[PC.length - 1];
              return null !== (oC = null == AC || null === (aC = AC.filename) || void 0 === aC ? void 0 : aC.includes("posthog.com/static")) && void 0 !== oC && oC
            }
            return !1
          }
          _isExceptionList(CC) {
            return !Bl(CC) && Rl(CC)
          }
        }
      },
      Mk = Ea({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(CC) {
            this._productTourManager = null, this._cachedTours = null, this._instance = CC
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(CC) {
            if (!CC.ok) return;
            const DC = CC.config;
            if ("productTours" in DC) {
              var lC, oC;
              if (this._persistence && this._persistence.register({
                  [OC]: !!DC.productTours
                }), !ih(this._instance)) return !this._productTourManager && Bl(null === (lC = this._persistence) || void 0 === lC ? void 0 : lC.props.ph_product_tours) || yh.info("product tours disabled; stopping and clearing cached tours"), null === (oC = this._productTourManager) || void 0 === oC || oC.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && ih(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(CC) {
            var DC, lC, oC;
            (null === (DC = Kl.__PosthogExtensions__) || void 0 === DC ? void 0 : DC.generateProductTours) ? CC(): null === (lC = Kl.__PosthogExtensions__) || void 0 === lC || null === (oC = lC.loadExternalDependency) || void 0 === oC || oC.call(lC, this._instance, "product-tours", (DC => {
              DC ? yh.error("Could not load product tours script", DC) : CC()
            }))
          }
          _startProductTours() {
            var CC;
            !this._productTourManager && (null === (CC = Kl.__PosthogExtensions__) || void 0 === CC ? void 0 : CC.generateProductTours) && (this._productTourManager = Kl.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(CC) {
            let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (Rl(this._cachedTours) && !DC) return void CC(this._cachedTours, {
              isLoaded: !0
            });
            const lC = this._persistence;
            if (lC) {
              const oC = lC.props[cD];
              if (Rl(oC) && !DC) return this._cachedTours = oC, void CC(oC, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: DC => {
                if (!ih(this._instance)) return void CC([], {
                  isLoaded: !0
                });
                const oC = DC.statusCode;
                if (200 !== oC || !DC.json) {
                  const lC = `Product Tours API could not be loaded, status: ${oC}`;
                  return 0 === oC ? DC.error || yh.warn(lC) : yh.error(lC), void CC([], {
                    isLoaded: !1,
                    error: lC
                  })
                }
                const aC = Rl(DC.json.product_tours) ? DC.json.product_tours : [];
                this._cachedTours = aC, lC && lC.register({
                  [cD]: aC
                }), CC(aC, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(CC) {
            Bl(this._productTourManager) ? CC([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(CC)
          }
          showProductTour(CC) {
            var DC;
            null === (DC = this._productTourManager) || void 0 === DC || DC.showTourById(CC)
          }
          previewTour(CC) {
            this._productTourManager ? this._productTourManager.previewTour(CC) : this._loadScript((() => {
              var DC;
              this._startProductTours(), null === (DC = this._productTourManager) || void 0 === DC || DC.previewTour(CC)
            }))
          }
          dismissProductTour() {
            var CC;
            null === (CC = this._productTourManager) || void 0 === CC || CC.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var CC;
            null === (CC = this._productTourManager) || void 0 === CC || CC.nextStep()
          }
          previousStep() {
            var CC;
            null === (CC = this._productTourManager) || void 0 === CC || CC.previousStep()
          }
          clearCache() {
            var CC;
            this._cachedTours = null, null === (CC = this._persistence) || void 0 === CC || CC.unregister("ph_product_tours")
          }
          resetTour(CC) {
            var DC;
            null === (DC = this._productTourManager) || void 0 === DC || DC.resetTour(CC)
          }
          resetAllTours() {
            var CC;
            null === (CC = this._productTourManager) || void 0 === CC || CC.resetAllTours()
          }
          cancelPendingTour(CC) {
            var DC;
            null === (DC = this._productTourManager) || void 0 === DC || DC.cancelPendingTour(CC)
          }
        }
      }, Zk),
      Ik = {
        siteApps: class {
          constructor(CC) {
            this._instance = CC, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(CC, DC) {
            if (!DC) return;
            const lC = this.globalsForEvent(DC);
            this._bufferedInvocations.push(lC), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var CC;
            return null === (CC = Kl._POSTHOG_REMOTE_CONFIG) || void 0 === CC || null === (CC = CC[this._instance.config.token]) || void 0 === CC ? void 0 : CC.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const CC = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                CC(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(CC) {
            var DC, lC, oC, aC, PC, AC, KC;
            if (!CC) throw new Error("Event payload is required");
            const LC = {},
              vC = this._instance.get_property("$groups") || [],
              bC = this._instance.get_property("$stored_group_properties") || {};
            for (const [kC, QC] of Object.entries(bC)) LC[kC] = {
              id: vC[kC],
              type: kC,
              properties: QC
            };
            const {
              $set_once: cC,
              $set: hC
            } = CC;
            return {
              event: Ea(Ea({}, BP(CC, Xh)), {}, {
                properties: Ea(Ea(Ea({}, CC.properties), hC ? {
                  $set: Ea(Ea({}, null !== (DC = null === (lC = CC.properties) || void 0 === lC ? void 0 : lC.$set) && void 0 !== DC ? DC : {}), hC)
                } : {}), cC ? {
                  $set_once: Ea(Ea({}, null !== (oC = null === (aC = CC.properties) || void 0 === aC ? void 0 : aC.$set_once) && void 0 !== oC ? oC : {}), cC)
                } : {}),
                elements_chain: null !== (PC = null === (AC = CC.properties) || void 0 === AC ? void 0 : AC.$elements_chain) && void 0 !== PC ? PC : "",
                distinct_id: null === (KC = CC.properties) || void 0 === KC ? void 0 : KC.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: LC
            }
          }
          _prepareElementForSiteApp(CC) {
            var DC;
            const lC = null === (DC = CC.tagName) || void 0 === DC ? void 0 : DC.toLowerCase();
            return "style" === lC && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(CC) || (Rh.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === lC && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(CC) || (Rh.error("prepare_external_dependency_script returned null"), null) : CC
          }
          _patchSiteAppElementInsertionMethods() {
            var CC, DC, lC, oC, aC, PC, AC, KC;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const LC = null == pD ? void 0 : pD.defaultView,
              vC = null == LC || null === (CC = LC.Node) || void 0 === CC ? void 0 : CC.prototype;
            if (!LC || !vC) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const bC = [],
              cC = this,
              hC = new WeakSet,
              kC = (CC, DC, lC) => {
                if (!(null == CC ? void 0 : CC[DC])) return;
                const oC = CC[DC];
                CC[DC] = lC(oC), bC.push((() => {
                  CC[DC] = oC
                }))
              },
              QC = CC => {
                if (hC.has(CC)) return CC;
                const DC = cC._prepareElementForSiteApp(CC);
                return DC && hC.add(DC), DC
              },
              rC = CC => CC.map((CC => "string" == typeof CC ? CC : QC(CC))).filter((CC => !Sl(CC)));
            return kC(vC, "appendChild", (CC => function(DC) {
              const lC = QC(DC);
              return lC ? CC.call(this, lC) : DC
            })), kC(vC, "insertBefore", (CC => function(DC, lC) {
              const oC = QC(DC);
              return oC ? CC.call(this, oC, lC) : DC
            })), kC(vC, "replaceChild", (CC => function(DC, lC) {
              const oC = QC(DC);
              return oC ? CC.call(this, oC, lC) : lC
            })), [null === (DC = LC.Element) || void 0 === DC ? void 0 : DC.prototype, null === (lC = LC.Document) || void 0 === lC ? void 0 : lC.prototype, null === (oC = LC.DocumentFragment) || void 0 === oC ? void 0 : oC.prototype].forEach((CC => {
              kC(CC, "append", (CC => function() {
                for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
                return CC.apply(this, rC(lC))
              })), kC(CC, "prepend", (CC => function() {
                for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
                return CC.apply(this, rC(lC))
              }))
            })), [null === (aC = LC.Element) || void 0 === aC ? void 0 : aC.prototype, null === (PC = LC.CharacterData) || void 0 === PC ? void 0 : PC.prototype, null === (AC = LC.DocumentType) || void 0 === AC ? void 0 : AC.prototype].forEach((CC => {
              kC(CC, "before", (CC => function() {
                for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
                return CC.apply(this, rC(lC))
              })), kC(CC, "after", (CC => function() {
                for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
                return CC.apply(this, rC(lC))
              })), kC(CC, "replaceWith", (CC => function() {
                for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
                const aC = rC(lC);
                return lC.length && !aC.length ? void 0 : CC.apply(this, aC)
              }))
            })), kC(null === (KC = LC.Element) || void 0 === KC ? void 0 : KC.prototype, "insertAdjacentElement", (CC => function(DC, lC) {
              const oC = QC(lC);
              return oC ? CC.call(this, DC, oC) : null
            })), this._restoreSiteAppElementPatches = () => {
              bC.forEach((CC => CC())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let CC = !1;
            return () => {
              var DC;
              CC || (CC = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (DC = this._restoreSiteAppElementPatches) || void 0 === DC || DC.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(CC) {
            let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const lC = this._patchSiteAppElementInsertionMethods();
            try {
              const oC = CC(lC);
              return DC && lC(), oC
            } catch (CC) {
              throw lC(), CC
            }
          }
          setupSiteApp(CC) {
            const DC = this.apps[CC.id],
              lC = () => {
                var lC;
                !DC.errored && this._bufferedInvocations.length && (Rh.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${CC.id}`), this._bufferedInvocations.forEach((CC => this._runWithPreparedSiteAppElements((() => {
                  var lC;
                  return null === (lC = DC.processEvent) || void 0 === lC ? void 0 : lC.call(DC, CC)
                })))), DC.processedBuffer = !0), Object.values(this.apps).every((CC => CC.processedBuffer || CC.errored)) && (null === (lC = this._stopBuffering) || void 0 === lC || lC.call(this))
              };
            let oC = !1;
            const aC = aC => {
              DC.errored = !aC, DC.loaded = !0, Rh.info(`Site app with id ${CC.id} ${aC?"loaded":"errored"}`), oC && lC()
            };
            try {
              const {
                processEvent: lC
              } = this._runWithPreparedSiteAppElements((DC => CC.init({
                posthog: this._instance,
                callback(CC) {
                  DC(), aC(CC)
                }
              })), !1);
              lC && (DC.processEvent = lC), oC = !0
            } catch (DC) {
              Rh.error(Eh + CC.id, DC), aC(!1)
            }
            if (oC && DC.loaded) try {
              lC()
            } catch (lC) {
              Rh.error(`Error while processing buffered events PostHog app with config id ${CC.id}`, lC), DC.errored = !0
            }
          }
          _setupSiteApps() {
            const CC = this.siteAppLoaders || [];
            for (const DC of CC) this.apps[DC.id] = {
              id: DC.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const DC of CC) this.setupSiteApp(DC)
          }
          _onCapturedEvent(CC) {
            if (0 === Object.keys(this.apps).length) return;
            const DC = this.globalsForEvent(CC);
            for (const lC of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var CC;
                return null === (CC = lC.processEvent) || void 0 === CC ? void 0 : CC.call(lC, DC)
              }))
            } catch (DC) {
              Rh.error(`Error while processing event ${CC.event} for site app ${lC.id}`, DC)
            }
          }
          onRemoteConfig(CC) {
            var DC, lC, oC;
            if (null === (DC = this.siteAppLoaders) || void 0 === DC ? void 0 : DC.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (CC => this._onCapturedEvent(CC)))) : void Rh.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (lC = this._stopBuffering) || void 0 === lC || lC.call(this), !CC.ok) return;
            const aC = CC.config;
            if (null === (oC = aC.siteApps) || void 0 === oC ? void 0 : oC.length)
              if (this.isEnabled)
                for (const {
                    id: KC,
                    url: LC
                  }
                  of aC.siteApps) {
                  var PC, AC;
                  Kl[`__$$ph_site_app_${KC}`] = this._instance, null === (PC = Kl.__PosthogExtensions__) || void 0 === PC || null === (AC = PC.loadSiteApp) || void 0 === AC || AC.call(PC, this._instance, LC, (CC => {
                    if (CC) return Rh.error(Eh + KC, CC)
                  }))
                } else Rh.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      ek = {
        tracingHeaders: class {
          constructor(CC) {
            this._instance = CC, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const CC = this._syncHostnamesForPatch();
              var DC, lC;
              CC ? (wl(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (DC = Kl.__PosthogExtensions__) || void 0 === DC || null === (DC = DC.tracingHeadersPatchFns) || void 0 === DC ? void 0 : DC._patchXHR(CC, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), wl(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (lC = Kl.__PosthogExtensions__) || void 0 === lC || null === (lC = lC.tracingHeadersPatchFns) || void 0 === lC ? void 0 : lC._patchFetch(CC, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(CC) {
            var DC, lC, oC;
            (null === (DC = Kl.__PosthogExtensions__) || void 0 === DC ? void 0 : DC.tracingHeadersPatchFns) ? CC(): null === (lC = Kl.__PosthogExtensions__) || void 0 === lC || null === (oC = lC.loadExternalDependency) || void 0 === oC || oC.call(lC, this._instance, "tracing-headers", (DC => {
              if (DC) return ah.error("failed to load script", DC);
              CC()
            }))
          }
          _getConfiguredHostnames() {
            var CC, DC;
            return null !== (CC = null !== (DC = this._instance.config.tracing_headers) && void 0 !== DC ? DC : this._instance.config.addTracingHeaders) && void 0 !== CC ? CC : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const CC = this._getConfiguredHostnames();
            return Rl(CC) ? (Rl(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...CC) : this._hostnamesForPatch = [...CC], CC.length > 0 ? this._hostnamesForPatch : void 0) : (Rl(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = CC || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var CC, DC;
            null === (CC = this._restoreXHRPatch) || void 0 === CC || CC.call(this), null === (DC = this._restoreFetchPatch) || void 0 === DC || DC.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      qk = Ea({
        surveys: class extends uh {
          constructor(CC) {
            var DC;
            super(new Uh(CC), (DC = CC, {
              get projectToken() {
                return DC.config.token
              },
              kv: new Zh(DC)
            })), this._instance = CC
          }
          _sendSurveysRequest(CC, DC) {
            const lC = DC.query ? ub(CC, DC.query) : CC;
            return new Promise((CC => {
              var oC;
              this._instance._send_request({
                method: DC.method,
                url: this._instance.requestRouter.endpointFor(null !== (oC = DC.target) && void 0 !== oC ? oC : "api", lC),
                data: DC.body,
                headers: DC.headers,
                timeout: DC.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: DC.transport,
                compression: DC.compression,
                timestampMode: DC.sentAt,
                callback: CC
              })
            }))
          }
        }
      }, Zk),
      tk = {
        toolbar: class {
          constructor(CC) {
            this.instance = CC
          }
          _setToolbarState(CC) {
            Kl.ph_toolbar_state = CC
          }
          _getToolbarState() {
            var CC;
            return null !== (CC = Kl.ph_toolbar_state) && void 0 !== CC ? CC : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var oC, aC;
            if (YA(this.instance.config)) return !1;
            if (!zD || !pD) return !1;
            CC = null !== (oC = CC) && void 0 !== oC ? oC : zD.location, lC = null !== (aC = lC) && void 0 !== aC ? aC : zD.history;
            try {
              if (!DC) {
                try {
                  zD.localStorage.setItem("test", "test"), zD.localStorage.removeItem("test")
                } catch (CC) {
                  return !1
                }
                DC = null == zD ? void 0 : zD.localStorage
              }
              const oC = Th || VL(CC.hash, "__posthog") || VL(CC.hash, "state");
              let aC;
              const PC = oC ? ka((() => JSON.parse(atob(decodeURIComponent(oC))))) || ka((() => JSON.parse(decodeURIComponent(oC)))) : null;
              return PC && "ph_authorize" === PC.action ? (aC = PC, aC.source = "url", aC && Object.keys(aC).length > 0 && (PC.desiredHash ? CC.hash = PC.desiredHash : lC ? lC.replaceState(lC.state, "", CC.pathname + CC.search) : CC.hash = "")) : (aC = JSON.parse(DC.getItem(dh) || "{}"), aC.source = "localstorage", delete aC.userIntent), !(!aC.token || this.instance.config.token !== aC.token || (this.loadToolbar(aC), 0))
            } catch (CC) {
              return !1
            }
          }
          _callLoadToolbar(CC) {
            const DC = Kl.ph_load_toolbar || Kl.ph_load_editor;
            !Bl(DC) && El(DC) ? DC(CC, this.instance) : Mh.warn("No toolbar load function found")
          }
          loadToolbar(CC) {
            const DC = !!(null == pD ? void 0 : pD.getElementById("__POSTHOG_TOOLBAR__"));
            if (!zD || DC) return !1;
            const lC = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              oC = Ea(Ea({
                token: this.instance.config.token
              }, CC), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, lC ? {
                instrument: !1
              } : {});
            if (zD.localStorage.setItem(dh, JSON.stringify(Ea(Ea({}, oC), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(oC);
            else if (0 === this._getToolbarState()) {
              var aC, PC;
              this._setToolbarState(1), null === (aC = Kl.__PosthogExtensions__) || void 0 === aC || null === (PC = aC.loadExternalDependency) || void 0 === PC || PC.call(aC, this.instance, "toolbar", (CC => {
                if (CC) return Mh.error("[Toolbar] Failed to load", CC), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(oC)
              })), zA(zD, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(oC)
              }))
            }
            return !0
          }
          _loadEditor(CC) {
            return this.loadToolbar(CC)
          }
          maybeLoadEditor() {
            let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(CC, DC, lC)
          }
        }
      },
      Fk = Ea({
        experiments: class CC {
          get _config() {
            return this._instance.config
          }
          constructor(DC) {
            var lC = this;
            this._instance = DC, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let DC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              lC.getWebExperiments((DC => {
                CC._logInfo("retrieved web experiments from the server"), lC._flagToExperiments = new Map, DC.forEach((DC => {
                  if (DC.feature_flag_key) {
                    var oC;
                    lC._flagToExperiments && (CC._logInfo("setting flag key ", DC.feature_flag_key, " to web experiment ", DC), null === (oC = lC._flagToExperiments) || void 0 === oC || oC.set(DC.feature_flag_key, DC));
                    const aC = lC._instance.getFeatureFlag(DC.feature_flag_key);
                    ul(aC) && DC.variants[aC] && lC._applyTransforms(DC.name, aC, DC.variants[aC].transforms)
                  } else if (DC.variants)
                    for (const aC in DC.variants) {
                      const oC = DC.variants[aC];
                      CC._matchesTestVariant(oC, lC._instance) && lC._applyTransforms(DC.name, aC, oC.transforms)
                    }
                }))
              }), DC)
            }, this._instance.onFeatureFlags((CC => {
              this.onFeatureFlags(CC)
            }))
          }
          initialize() {}
          onFeatureFlags(DC) {
            if (this._is_bot()) CC._logInfo(ph);
            else if (!this._config.disable_web_experiments) {
              if (Bl(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              CC._logInfo("applying feature flags", DC), DC.forEach((CC => {
                var DC;
                if (this._flagToExperiments && (null === (DC = this._flagToExperiments) || void 0 === DC ? void 0 : DC.has(CC))) {
                  var lC;
                  const DC = this._instance.getFeatureFlag(CC),
                    oC = null === (lC = this._flagToExperiments) || void 0 === lC ? void 0 : lC.get(CC);
                  DC && (null == oC ? void 0 : oC.variants[DC]) && this._applyTransforms(oC.name, DC, oC.variants[DC].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const DC = CC.getWindowLocation();
            if (null == DC ? void 0 : DC.search) {
              const lC = JL(null == DC ? void 0 : DC.search, "__experiment_id"),
                oC = JL(null == DC ? void 0 : DC.search, "__experiment_variant");
              lC && oC && (CC._logInfo(`previewing web experiments ${lC} && ${oC}`), this.getWebExperiments((CC => {
                this._showPreviewWebExperiment(parseInt(lC), oC, CC)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(CC, DC, lC) {
            if (this._config.disable_web_experiments && !lC) return CC([]);
            const oC = this._instance.get_property("$web_experiments");
            if (oC && !DC) return CC(oC);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: DC => CC(200 === DC.statusCode && DC.json && DC.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(DC, lC, oC) {
            const aC = oC.filter((CC => CC.id === DC));
            aC && aC.length > 0 && (CC._logInfo(`Previewing web experiment [${aC[0].name}] with variant [${lC}]`), this._applyTransforms(aC[0].name, lC, aC[0].variants[lC].transforms))
          }
          static _matchesTestVariant(DC, lC) {
            return !Bl(DC.conditions) && CC._matchUrlConditions(DC, lC) && CC._matchUTMConditions(DC)
          }
          static _matchUrlConditions(DC, lC) {
            var oC;
            if (Bl(DC.conditions) || Bl(null === (oC = DC.conditions) || void 0 === oC ? void 0 : oC.url)) return !0;
            const aC = CC.getWindowLocation();
            if (aC) {
              var PC, AC, KC;
              const CC = BK(lC, aC.href);
              return !(null === (PC = DC.conditions) || void 0 === PC ? void 0 : PC.url) || Ck[null !== (AC = null === (KC = DC.conditions) || void 0 === KC ? void 0 : KC.urlMatchType) && void 0 !== AC ? AC : "icontains"](DC.conditions.url, CC)
            }
            return !1
          }
          static getWindowLocation() {
            return null == zD ? void 0 : zD.location
          }
          static _matchUTMConditions(CC) {
            var DC;
            if (Bl(CC.conditions) || Bl(null === (DC = CC.conditions) || void 0 === DC ? void 0 : DC.utm)) return !0;
            const lC = GL();
            if (lC.utm_source) {
              var oC, aC, PC, AC, KC, LC, vC, bC;
              const DC = !(null === (oC = CC.conditions) || void 0 === oC || null === (oC = oC.utm) || void 0 === oC ? void 0 : oC.utm_campaign) || (null === (aC = CC.conditions) || void 0 === aC || null === (aC = aC.utm) || void 0 === aC ? void 0 : aC.utm_campaign) == lC.utm_campaign,
                cC = !(null === (PC = CC.conditions) || void 0 === PC || null === (PC = PC.utm) || void 0 === PC ? void 0 : PC.utm_source) || (null === (AC = CC.conditions) || void 0 === AC || null === (AC = AC.utm) || void 0 === AC ? void 0 : AC.utm_source) == lC.utm_source,
                hC = !(null === (KC = CC.conditions) || void 0 === KC || null === (KC = KC.utm) || void 0 === KC ? void 0 : KC.utm_medium) || (null === (LC = CC.conditions) || void 0 === LC || null === (LC = LC.utm) || void 0 === LC ? void 0 : LC.utm_medium) == lC.utm_medium,
                kC = !(null === (vC = CC.conditions) || void 0 === vC || null === (vC = vC.utm) || void 0 === vC ? void 0 : vC.utm_term) || (null === (bC = CC.conditions) || void 0 === bC || null === (bC = bC.utm) || void 0 === bC ? void 0 : bC.utm_term) == lC.utm_term;
              return DC && hC && kC && cC
            }
            return !1
          }
          static _logInfo(CC) {
            for (var DC = arguments.length, lC = new Array(DC > 1 ? DC - 1 : 0), oC = 1; oC < DC; oC++) lC[oC - 1] = arguments[oC];
            tA.info(`[WebExperiments] ${CC}`, lC)
          }
          _applyTransforms(DC, lC, oC) {
            this._is_bot() ? CC._logInfo(ph) : "control" !== lC ? oC.forEach((oC => {
              if (oC.selector) {
                var aC;
                CC._logInfo(`applying transform of variant ${lC} for experiment ${DC} `, oC);
                const PC = null === (aC = document) || void 0 === aC ? void 0 : aC.querySelectorAll(oC.selector);
                null == PC || PC.forEach((CC => {
                  const DC = CC;
                  oC.html && (DC.innerHTML = oC.html), oC.css && DC.setAttribute("style", oC.css)
                }))
              }
            })) : CC._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return ND && this._instance ? Yb(ND, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, Zk),
      Jk = {
        conversations: class {
          constructor(CC) {
            this._instance = CC, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(CC) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = CC.ok, !CC.ok) return;
            const DC = CC.config.conversations;
            Bl(DC) || (Ul(DC) ? this._isConversationsEnabled = DC : (this._isConversationsEnabled = DC.enabled, this._remoteConfig = DC), this.loadIfEnabled())
          }
          reset() {
            var CC;
            null === (CC = this._conversationsManager) || void 0 === CC || CC.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (YA(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const CC = null == Kl ? void 0 : Kl.__PosthogExtensions__;
            if (CC && !wl(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const DC = CC.initConversations;
                  if (DC) return this._completeInitialization(DC), void(this._isInitializing = !1);
                  const lC = CC.loadExternalDependency;
                  if (!lC) return void this._handleLoadError(JD);
                  lC(this._instance, "conversations", (DC => {
                    DC || !CC.initConversations ? this._handleLoadError("Could not load conversations script", DC) : this._completeInitialization(CC.initConversations), this._isInitializing = !1
                  }))
                } catch (CC) {
                  this._handleLoadError("Error initializing conversations", CC), this._isInitializing = !1
                }
              } else Dk.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(CC) {
            if (this._remoteConfig) try {
              this._conversationsManager = CC(this._remoteConfig, this._instance), this._loadFailed = !1, Dk.info("Conversations loaded successfully")
            } catch (CC) {
              this._handleLoadError("Error completing conversations initialization", CC)
            } else Dk.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(CC, DC) {
            Dk.error(CC, DC), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : Dk.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !Sl(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : YA(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : wl(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? Bl(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == Kl ? void 0 : Kl.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var CC, DC;
            return null !== (CC = null === (DC = this._conversationsManager) || void 0 === DC ? void 0 : DC.isVisible()) && void 0 !== CC && CC
          }
          sendMessage(CC, DC, lC) {
            var oC = this;
            return Hl((function*() {
              return oC._conversationsManager ? oC._conversationsManager.sendMessage(CC, DC, lC) : (Dk.warn(lk), null)
            }))()
          }
          getMessages(CC, DC) {
            var lC = this;
            return Hl((function*() {
              return lC._conversationsManager ? lC._conversationsManager.getMessages(CC, DC) : (Dk.warn(lk), null)
            }))()
          }
          markAsRead(CC) {
            var DC = this;
            return Hl((function*() {
              return DC._conversationsManager ? DC._conversationsManager.markAsRead(CC) : (Dk.warn(lk), null)
            }))()
          }
          getTickets(CC) {
            var DC = this;
            return Hl((function*() {
              return DC._conversationsManager ? DC._conversationsManager.getTickets(CC) : (Dk.warn(lk), null)
            }))()
          }
          requestRestoreLink(CC) {
            var DC = this;
            return Hl((function*() {
              return DC._conversationsManager ? DC._conversationsManager.requestRestoreLink(CC) : (Dk.warn(lk), null)
            }))()
          }
          restoreFromToken(CC) {
            var DC = this;
            return Hl((function*() {
              return DC._conversationsManager ? DC._conversationsManager.restoreFromToken(CC) : (Dk.warn(lk), null)
            }))()
          }
          restoreFromUrlToken() {
            var CC = this;
            return Hl((function*() {
              return CC._conversationsManager ? CC._conversationsManager.restoreFromUrlToken() : (Dk.warn(lk), null)
            }))()
          }
          getCurrentTicketId() {
            var CC, DC;
            return null !== (CC = null === (DC = this._conversationsManager) || void 0 === DC ? void 0 : DC.getCurrentTicketId()) && void 0 !== CC ? CC : null
          }
          getWidgetSessionId() {
            var CC, DC;
            return null !== (CC = null === (DC = this._conversationsManager) || void 0 === DC ? void 0 : DC.getWidgetSessionId()) && void 0 !== CC ? CC : null
          }
          _onIdentityChanged() {
            var CC;
            null === (CC = this._conversationsManager) || void 0 === CC || CC.setIdentity()
          }
          _onIdentityCleared() {
            var CC;
            null === (CC = this._conversationsManager) || void 0 === CC || CC.clearIdentity()
          }
        }
      },
      Ok = {
        logs: class extends ck {
          constructor(CC) {
            super({
              get() {
                var DC;
                return null == CC || null === (DC = CC.config) || void 0 === DC ? void 0 : DC.logs
              },
              captureHintKey: VC,
              get remoteConfigWillArrive() {
                var DC, lC;
                return !(null === (DC = CC._shouldDisableFlags) || void 0 === DC ? void 0 : DC.call(CC)) || !!(null === (lC = Kl._POSTHOG_REMOTE_CONFIG) || void 0 === lC || null === (lC = lC[CC.config.token]) || void 0 === lC ? void 0 : lC.config)
              }
            }, (() => function(CC) {
              var DC;
              const lC = {};
              if (lC.distinctId = CC.get_distinct_id(), CC.sessionManager) {
                const {
                  sessionId: DC,
                  windowId: oC,
                  sessionStartTimestamp: aC,
                  lastActivityTimestamp: PC
                } = CC.sessionManager.checkAndGetSessionAndWindowId(!0);
                lC.sessionId = DC, lC.windowId = oC, Bl(aC) || (lC.sessionStartTimestamp = aC), Bl(PC) || (lC.lastActivityTimestamp = PC)
              }
              if ((null == Kl || null === (DC = Kl.location) || void 0 === DC ? void 0 : DC.href) && (lC.currentUrl = CC.config.disable_capture_url_hashes ? ha(Kl.location.href) : Kl.location.href), CC.featureFlags) {
                const DC = CC.featureFlags.getFlags();
                DC && DC.length > 0 && (lC.activeFeatureFlags = DC)
              }
              return lC
            }(CC))), this._instance = CC, this.name = Ec, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const CC = FA("[logs]"),
              DC = null == Kl ? void 0 : Kl.__PosthogExtensions__;
            if (!DC) return void CC.error("PostHog Extensions not found.");
            const lC = DC.loadExternalDependency;
            if (lC) return CC => {
              lC(this._instance, "logs", (lC => {
                const oC = DC.logs;
                CC(lC, (null == oC ? void 0 : oC.initializeLogs) ? {
                  initialize: CC => oC.initializeLogs(CC),
                  replay(CC, DC) {
                    var lC;
                    return null === (lC = oC.replayConsoleBuffer) || void 0 === lC ? void 0 : lC.call(oC, CC, DC)
                  }
                } : void 0)
              }))
            };
            CC.error(JD)
          }
        }
      },
      Vk = {
        metrics: class {
          constructor(CC) {
            this._instance = CC, this._logger = FA("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var CC;
            if (this._disposed) return;
            const DC = !!(null === (CC = this._instance.config.metrics) || void 0 === CC ? void 0 : CC.network);
            DC && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (CC => {
              let DC = !0;
              const lC = () => DC ? (CC => {
                  var DC;
                  const lC = null === (DC = CC.config.metrics) || void 0 === DC ? void 0 : DC.network;
                  return !0 === lC ? {} : lC || void 0
                })(CC) : void 0,
                oC = Rk(CC, lC),
                aC = Ek(CC, lC);
              return () => {
                DC = !1, oC(), aC()
              }
            })(this._instance) : !DC && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var CC;
            const DC = null === (CC = this._instance) || void 0 === CC || null === (CC = CC.config) || void 0 === CC ? void 0 : CC.metrics;
            var lC;
            return this._core && this._resolvedFrom === DC || (null === (lC = this._core) || void 0 === lC || lC.reset(), this._resolvedFrom = DC, this._core = new eA(this._createHost(), function(CC) {
              var DC, lC, oC, aC, PC;
              const AC = null == CC ? void 0 : CC.resourceAttributes;
              return {
                serviceName: null !== (DC = null == AC ? void 0 : AC["service.name"]) && void 0 !== DC ? DC : null == CC ? void 0 : CC.serviceName,
                serviceVersion: null !== (lC = null == AC ? void 0 : AC["service.version"]) && void 0 !== lC ? lC : null == CC ? void 0 : CC.serviceVersion,
                environment: null !== (oC = null == AC ? void 0 : AC["deployment.environment"]) && void 0 !== oC ? oC : null == CC ? void 0 : CC.environment,
                resourceAttributes: AC,
                beforeSend: null == CC ? void 0 : CC.beforeSend,
                flushIntervalMs: null !== (aC = null == CC ? void 0 : CC.flushIntervalMs) && void 0 !== aC ? aC : 1e4,
                maxSeriesPerFlush: null !== (PC = null == CC ? void 0 : CC.maxSeriesPerFlush) && void 0 !== PC ? PC : 1e3
              }
            }(DC), this._logger)), this._core
          }
          count(CC) {
            let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              lC = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(CC, DC, lC)
          }
          gauge(CC, DC, lC) {
            this._getCore().gauge(CC, DC, lC)
          }
          histogram(CC, DC, lC) {
            this._getCore().histogram(CC, DC, lC)
          }
          flush(CC) {
            if (!this._core) return Promise.resolve();
            if (CC) {
              const DC = this._core.drainWindow();
              return DC && this._sendMetricsBatch(DC, CC), Promise.resolve()
            }
            return this._core.flush().catch((CC => this._logger.error("PostHog metrics flush failed:", CC)))
          }
          reset() {
            var CC;
            null === (CC = this._core) || void 0 === CC || CC.reset()
          }
          dispose() {
            var CC, DC;
            this._disposed = !0, null === (CC = this._stopNetworkMetrics) || void 0 === CC || CC.call(this), this._stopNetworkMetrics = void 0, null === (DC = this._core) || void 0 === DC || DC.reset()
          }
          _createHost() {
            const CC = this._instance,
              DC = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !CC.is_capturing()
              },
              _sendMetricsBatch: CC => DC._sendMetricsBatch(CC),
              getLibraryId: () => PC.LIB_NAME,
              getLibraryVersion: () => PC.LIB_VERSION
            }
          }
          _sendMetricsBatch(CC, DC) {
            return new Promise((lC => {
              let oC = !1;
              const aC = CC => {
                  oC || (oC = !0, clearTimeout(PC), lC(CC))
                },
                PC = setTimeout((() => aC({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(Ea(Ea({
                method: "POST",
                url: this._metricsUrl(),
                data: CC,
                compression: "best-available",
                batchKey: "metrics"
              }, DC && {
                transport: DC
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(CC) {
                  const DC = CC.statusCode;
                  if (DC >= 200 && 300 > DC) aC({
                    kind: "ok"
                  });
                  else if (413 === DC) aC({
                    kind: "too-large"
                  });
                  else if (0 !== DC && 408 !== DC && 429 !== DC && 500 > DC) aC({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${DC}`)
                  });
                  else {
                    var lC;
                    aC({
                      kind: "retry-later",
                      error: null !== (lC = CC.error) && void 0 !== lC ? lC : new Error(`metrics request failed with status ${DC}`)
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
      Hk = {
        webMCP: class {
          constructor(CC) {
            this._instance = CC, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const CC = null == pD ? void 0 : pD.modelContext;
            if (!CC || !El(CC.registerTool)) return;
            const DC = xk.get(CC);
            if (DC) return DC.instances.add(this._instance), void(this._isPatched = !0);
            const lC = {
                instances: new Set([this._instance])
              },
              oC = CC.registerTool,
              aC = this;
            oh(CC, "registerTool", (CC => {
              const DC = CC;
              return function(CC) {
                let oC = CC;
                for (var PC = arguments.length, AC = new Array(PC > 1 ? PC - 1 : 0), KC = 1; KC < PC; KC++) AC[KC - 1] = arguments[KC];
                try {
                  oC = aC._wrapTool(CC, lC)
                } catch (lC) {
                  return DC.call(this, CC, ...AC)
                }
                return DC.call(this, oC, ...AC)
              }
            })), CC.registerTool !== oC && (xk.set(CC, lC), this._isPatched = !0)
          }
          _wrapTool(CC, DC) {
            if (!CC || !El(CC.execute)) return CC;
            const lC = CC.execute,
              oC = this,
              {
                tool: aC,
                injected: PC
              } = function(CC, DC) {
                const lC = {
                    intent: !1,
                    model: !1
                  },
                  oC = CC.inputSchema;
                if (! function(CC) {
                    return !!wl(CC) || xl(CC) && Object.keys(CC).every((CC => nk.has(CC) || CC.startsWith("x-"))) && !0 !== CC.additionalProperties && !xl(CC.additionalProperties) && (!CC.type || "object" === CC.type) && (!CC.properties || xl(CC.properties)) && (!CC.required || Rl(CC.required))
                  }(oC)) return {
                  tool: Sk(CC),
                  injected: lC
                };
                const aC = (null == oC ? void 0 : oC.properties) || {},
                  PC = CC => jk(aC, CC) || Rl(null == oC ? void 0 : oC.required) && oC.required.includes(CC);
                if (lC.intent = DC.intent && !PC("context"), lC.model = DC.model && !PC("llm_model"), !lC.intent && !lC.model) return {
                  tool: Sk(CC),
                  injected: lC
                };
                const AC = Ea({}, aC),
                  KC = Rl(null == oC ? void 0 : oC.required) ? [...oC.required] : [];
                return lC.intent && (AC.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, KC.includes("context") || KC.push("context")), lC.model && (AC.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, KC.includes("llm_model") || KC.push("llm_model")), {
                  tool: Sk(CC, Ea(Ea({}, oC), {}, {
                    type: (null == oC ? void 0 : oC.type) || "object",
                    properties: AC,
                    required: KC
                  })),
                  injected: lC
                }
              }(CC, function(CC) {
                const DC = {
                  intent: !1,
                  model: !1
                };
                for (const lC of CC.instances) {
                  const CC = uk(lC.config.capture_webmcp);
                  DC.intent || (DC.intent = !0 === (null == CC ? void 0 : CC.intent)), DC.model || (DC.model = !0 === (null == CC ? void 0 : CC.model))
                }
                return DC
              }(DC));
            return Object.defineProperty(aC, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var AC = arguments.length, KC = new Array(AC), LC = 0; LC < AC; LC++) KC[LC] = arguments[LC];
                const vC = new Date,
                  bC = function(CC, DC) {
                    if (!xl(CC)) return {};
                    try {
                      const lC = DC.intent ? Bk(CC.context, 2048, !0) : void 0,
                        oC = DC.model ? Bk(CC.llm_model, 256) : void 0;
                      return Ea(Ea({}, lC && "{}" !== lC ? {
                        intent: lC
                      } : {}), oC && "unknown" !== oC.toLowerCase() ? {
                        model: oC
                      } : {})
                    } catch (CC) {
                      return {}
                    }
                  }(KC[0], PC),
                  cC = function(CC, DC) {
                    const lC = CC[0];
                    if (!xl(lC)) return CC;
                    try {
                      const oC = DC.intent && jk(lC, "context"),
                        aC = DC.model && jk(lC, "llm_model");
                      if (!oC && !aC) return CC;
                      const PC = Ea({}, lC);
                      return oC && delete PC.context, aC && delete PC.llm_model, [PC, ...CC.slice(1)]
                    } catch (DC) {
                      return CC
                    }
                  }(KC, PC);
                let hC;
                try {
                  hC = lC.apply(this === aC ? CC : this, cC)
                } catch (CC) {
                  throw oC._captureToolCall(DC, aC, vC, !0, bC), CC
                }
                return (kC = hC) && "function" == typeof kC.then ? Promise.resolve(hC).then((CC => (oC._captureToolCall(DC, aC, vC, sk(CC), bC), CC)), (CC => {
                  throw oC._captureToolCall(DC, aC, vC, !0, bC), CC
                })) : (oC._captureToolCall(DC, aC, vC, sk(hC), bC), hC);
                var kC
              }
            }), aC
          }
          _captureToolCall(CC, DC, lC, oC, aC) {
            const PC = Date.now() - lC.getTime();
            for (const AC of CC.instances) {
              const KC = uk(AC.config.capture_webmcp);
              if (KC) try {
                AC.capture("$mcp_tool_call", Ea(Ea({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: DC.name,
                  $mcp_resource_name: DC.name,
                  $mcp_tool_description: DC.description,
                  $mcp_server_name: null == Cl ? void 0 : Cl.hostname,
                  $mcp_duration_ms: PC,
                  $mcp_is_error: oC
                }, KC.intent && aC.intent ? {
                  $mcp_intent: aC.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), KC.model && aC.model ? {
                  $mcp_llm_model: aC.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: lC
                })
              } catch (CC) {
                continue
              }
            }
          }
        }
      };
    mc.__defaultExtensionClasses = Ea({}, Ea(Ea(Ea(Ea(Ea(Ea(Ea(Ea(Ea(Ea(Ea(Ea(Ea(Ea({}, Zk), Uk), Tk), dk), Mk), Ik), qk), ek), tk), Fk), Jk), Ok), Vk), Hk));
    const Wk = function() {
      PC.SDK_DIST_CHANNEL = "npm";
      const CC = uc[Fc] = new mc;
      return function() {
        function CC() {
          CC.done || (CC.done = !0, tb = !1, OA(uc, (function(CC) {
            CC._dom_loaded()
          })))
        }(null == pD ? void 0 : pD.addEventListener) ? "complete" === pD.readyState ? CC() : zA(pD, "DOMContentLoaded", CC, {
          capture: !1
        }): zD && tA.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), CC
    }()
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);