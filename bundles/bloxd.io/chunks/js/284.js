export const id = 284;
export const ids = [284];
export const modules = {
  41502: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => IF,
      e: () => fR
    });
    const eJ = "0.9.4",
      sJ = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: eJ
      };
    var nJ = sJ;
    const WJ = "$early_access_features",
      PJ = "$active_feature_flags",
      xJ = "$feature_flag_details",
      FJ = "$feature_flag_errors",
      iJ = "$feature_flag_evaluated_at",
      hJ = "$feature_flag_request_id",
      SJ = "$minimal_flag_called_events",
      RJ = "$enabled_feature_flags",
      CJ = "$stored_group_properties",
      tJ = "$stored_person_properties",
      gJ = "$flag_call_reported",
      pJ = "$flag_call_reported_session_id",
      qJ = "$feature_flag_payloads",
      jJ = "$override_feature_flags",
      IJ = "$override_feature_flag_payloads",
      wJ = "visibilitychange",
      LJ = "$people_distinct_id",
      AJ = "distinct_id",
      bJ = "$device_id",
      EJ = "$device_model",
      HJ = "__alias",
      aJ = "__cmpns",
      vJ = "$fbc",
      zJ = "$fbc_persistence",
      QJ = "$fbp",
      VJ = "$fbp_persistence",
      GJ = "__timers",
      kJ = "$autocapture_disabled_server_side",
      dJ = "$heatmaps_enabled_server_side",
      MJ = "$exception_capture_enabled_server_side",
      YJ = "$error_tracking_suppression_rules",
      uJ = "$error_tracking_capture_extension_exceptions",
      OJ = "$web_vitals_enabled_server_side",
      KJ = "$dead_clicks_enabled_server_side",
      lJ = "$product_tours_enabled_server_side",
      NJ = "$logs_capture_enabled_server_side",
      yJ = "$web_vitals_allowed_metrics",
      DJ = "$session_recording_remote_config",
      BJ = "$session_recording_enabled_server_side",
      rJ = "$replay_sample_rate",
      mJ = "$replay_override_sampling",
      fJ = "$replay_override_linked_flag",
      XJ = "$replay_override_url_trigger",
      UJ = "$replay_override_event_trigger",
      TJ = "$sesid",
      oJ = "$session_is_sampled",
      JZ = "$session_past_minimum_duration",
      ZZ = "$session_recording_url_trigger_activated_session",
      cZ = "$session_recording_event_trigger_activated_session",
      eZ = "$debug_first_full_snapshot_timestamp",
      sZ = "$sess_rec_flush_size",
      nZ = "$groups",
      WZ = "$surveys",
      PZ = "$surveys_loaded_at",
      xZ = "$surveys_activated",
      FZ = "$surveys_activated_session",
      iZ = "$surveys_activated_timestamps",
      hZ = "ph_product_tours",
      SZ = "$product_tours_activated",
      RZ = "$product_tours_activated_session",
      CZ = "$conversations_widget_session_id",
      tZ = "$conversations_ticket_id",
      gZ = "$conversations_widget_state",
      pZ = "$conversations_user_traits",
      qZ = "$user_state",
      jZ = "$client_session_props",
      IZ = "$capture_rate_limit",
      wZ = "$initial_campaign_params",
      LZ = "$initial_referrer_info",
      AZ = "$initial_person_info",
      bZ = "$epp",
      EZ = "$posthog_cookieless",
      HZ = "$cookieless_mode",
      aZ = "$sdk_debug_extensions_init_method",
      vZ = "$sdk_debug_extensions_init_time_ms",
      zZ = "$sdk_debug_recording_script_not_loaded",
      QZ = "$sdk_debug_replay_stale_config",
      VZ = "$sdk_debug_replay_event_trigger_status",
      GZ = "$sdk_debug_replay_linked_flag_trigger_status",
      kZ = "$sdk_debug_replay_matched_recording_trigger_groups",
      dZ = "$sdk_debug_replay_pending_trigger_conditions",
      MZ = "$sdk_debug_replay_remote_trigger_matching_config",
      YZ = "$sdk_debug_replay_trigger_groups_count",
      uZ = "$sdk_debug_replay_url_trigger_status",
      OZ = "$session_recording_start_reason",
      KZ = "PostHog loadExternalDependency extension not found.",
      lZ = "anonymous",
      NZ = "identified",
      yZ = "identified_only",
      DZ = "beforeunload",
      BZ = "$pageview",
      rZ = "$pageleave",
      mZ = "$identify",
      fZ = "$groupidentify",
      XZ = "u" > typeof window ? window : void 0,
      UZ = "u" > typeof globalThis ? globalThis : XZ,
      TZ = null == UZ ? void 0 : UZ.navigator,
      oZ = null == UZ ? void 0 : UZ.document,
      Jc = null == UZ ? void 0 : UZ.location,
      Zc = null == UZ ? void 0 : UZ.fetch,
      cc = (null == UZ ? void 0 : UZ.XMLHttpRequest) && "withCredentials" in new UZ.XMLHttpRequest ? UZ.XMLHttpRequest : void 0,
      ec = null == UZ ? void 0 : UZ.AbortController,
      sc = null == UZ ? void 0 : UZ.CompressionStream,
      nc = null == TZ ? void 0 : TZ.userAgent,
      Wc = "undefined" != typeof globalThis ? globalThis : XZ;
    Wc && "undefined" == typeof self && (Wc.self = Wc), Wc && "undefined" == typeof File && (Wc.File = function() {});
    const Pc = null != XZ ? XZ : {};
    var xc = function(JJ) {
        return JJ.AnonymousId = "anonymous_id", JJ.DistinctId = "distinct_id", JJ.Props = "props", JJ.EnablePersonProcessing = "enable_person_processing", JJ.PersonMode = "person_mode", JJ.FeatureFlagDetails = "feature_flag_details", JJ.FeatureFlags = "feature_flags", JJ.FeatureFlagPayloads = "feature_flag_payloads", JJ.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", JJ.BootstrapFeatureFlags = "bootstrap_feature_flags", JJ.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", JJ.OverrideFeatureFlags = "override_feature_flags", JJ.Queue = "queue", JJ.AiQueue = "ai_queue", JJ.AiCaptureQueue = "ai_capture_queue", JJ.LogsQueue = "logs_queue", JJ.OptedOut = "opted_out", JJ.SessionId = "session_id", JJ.SessionStartTimestamp = "session_start_timestamp", JJ.SessionLastTimestamp = "session_timestamp", JJ.PersonProperties = "person_properties", JJ.GroupProperties = "group_properties", JJ.InstalledAppBuild = "installed_app_build", JJ.InstalledAppVersion = "installed_app_version", JJ.SessionReplay = "session_replay", JJ.PushRegistered = "push_registered", JJ.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", JJ.SurveyLastSeenDate = "survey_last_seen_date", JJ.SurveysInProgress = "surveys_in_progress", JJ.SurveysSeen = "surveys_seen", JJ.Surveys = "surveys", JJ.RemoteConfig = "remote_config", JJ.FlagsEndpointWasHit = "flags_endpoint_was_hit", JJ.DeviceId = "device_id", JJ
      }({}),
      Fc = function(JJ) {
        return JJ.GZipJS = "gzip-js", JJ.Base64 = "base64", JJ
      }({});
    const ic = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      hc = ["token"];

    function Sc(JJ, ZJ) {
      return -1 !== JJ.indexOf(ZJ)
    }
    const Rc = function(JJ) {
        return JJ.trim()
      },
      Cc = function(JJ) {
        return JJ.replace(/^\$/, "")
      };

    function tc(JJ) {
      var ZJ;
      const cJ = [];
      return null !== (ZJ = JSON.stringify(JJ, (function(JJ, ZJ) {
        if ("bigint" == typeof ZJ) return ZJ.toString();
        if ("function" != typeof ZJ && "symbol" != typeof ZJ) {
          if (ZJ instanceof Error) return {
            name: ZJ.name,
            message: ZJ.message,
            stack: ZJ.stack
          };
          if (ZJ && "object" == typeof ZJ) {
            for (; cJ.length > 0 && cJ[cJ.length - 1] !== this;) cJ.pop();
            if (cJ.includes(ZJ)) return "[Circular]";
            cJ.push(ZJ)
          }
          return ZJ
        }
      }))) && void 0 !== ZJ ? ZJ : "null"
    }
    const gc = Object.prototype,
      pc = gc.hasOwnProperty,
      qc = gc.toString,
      jc = Array.isArray || function(JJ) {
        return "[object Array]" === qc.call(JJ)
      },
      Ic = JJ => "function" == typeof JJ,
      wc = JJ => JJ === Object(JJ) && !jc(JJ),
      Lc = JJ => {
        if (wc(JJ)) {
          for (const ZJ in JJ)
            if (pc.call(JJ, ZJ)) return !1;
          return !0
        }
        return !1
      },
      Ac = JJ => void 0 === JJ,
      bc = JJ => "[object String]" == qc.call(JJ),
      Ec = JJ => bc(JJ) && 0 === JJ.trim().length,
      Hc = JJ => null === JJ,
      ac = JJ => Ac(JJ) || Hc(JJ),
      vc = JJ => "[object Number]" == qc.call(JJ) && JJ == JJ,
      zc = JJ => vc(JJ) && JJ > 0,
      Qc = JJ => "[object Boolean]" === qc.call(JJ),
      Vc = JJ => Sc(ic, JJ),
      Gc = JJ => Sc(hc, JJ);

    function kc(JJ) {
      return null === JJ || "object" != typeof JJ
    }

    function dc(JJ, ZJ) {
      return {}.toString.call(JJ) === `[object ${ZJ}]`
    }

    function Mc(JJ) {
      switch ({}.toString.call(JJ)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return uc(JJ, Error)
      }
    }

    function Yc(JJ) {
      return "u" > typeof Event && uc(JJ, Event)
    }

    function uc(JJ, ZJ) {
      try {
        return JJ instanceof ZJ
      } catch (JJ) {
        return !1
      }
    }
    const Oc = [!0, "true", 1, "1", "yes"],
      Kc = JJ => Sc(Oc, JJ),
      lc = [!1, "false", 0, "0", "no"];

    function Nc(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
      try {
        var PJ = JJ[nJ](WJ),
          xJ = PJ.value
      } catch (JJ) {
        return void cJ(JJ)
      }
      PJ.done ? ZJ(xJ) : Promise.resolve(xJ).then(eJ, sJ)
    }

    function yc(JJ) {
      return function() {
        var ZJ = this,
          cJ = arguments;
        return new Promise((function(eJ, sJ) {
          var nJ = JJ.apply(ZJ, cJ);

          function WJ(JJ) {
            Nc(nJ, eJ, sJ, WJ, PJ, "next", JJ)
          }

          function PJ(JJ) {
            Nc(nJ, eJ, sJ, WJ, PJ, "throw", JJ)
          }
          WJ(void 0)
        }))
      }
    }
    const Dc = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      Bc = new Map,
      rc = function(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!JJ) return !1;
        const cJ = function(JJ, ZJ) {
            let cJ = "";
            for (let eJ = 0; ZJ.length > eJ; eJ++) {
              const JJ = ZJ[eJ];
              cJ += JJ.length + ":" + JJ
            }
            return JJ.length + ":" + JJ + "|" + ZJ.length + ":" + cJ
          }(JJ, ZJ),
          eJ = Bc.get(cJ);
        if (void 0 !== eJ) return eJ;
        const sJ = JJ.toLowerCase(),
          nJ = Dc.concat(ZJ).some((JJ => -1 !== sJ.indexOf(JJ.toLowerCase())));
        return 256 > Bc.size || Bc.clear(), Bc.set(cJ, nJ), nJ
      };

    function mc(JJ, ZJ, cJ, eJ, sJ) {
      return ZJ > cJ && (eJ.warn("min cannot be greater than max."), ZJ = cJ), vc(JJ) ? JJ > cJ ? (eJ.warn(" cannot be  greater than max: " + cJ + ". Using max value instead."), cJ) : ZJ > JJ ? (eJ.warn(" cannot be less than min: " + ZJ + ". Using min value instead."), ZJ) : JJ : (eJ.warn(" must be a number. using max or fallback. max: " + cJ + ", fallback: " + sJ), mc(null != sJ ? sJ : cJ, ZJ, cJ, eJ))
    }
    var fc = class {
      constructor(JJ) {
        this._buckets = {}, this._onBucketRateLimited = JJ._onBucketRateLimited, this._bucketSize = mc(JJ.bucketSize, 0, 100, JJ._logger), this._refillRate = mc(JJ.refillRate, 0, this._bucketSize, JJ._logger), this._refillInterval = mc(JJ.refillInterval, 0, 864e5, JJ._logger)
      }
      _applyRefill(JJ, ZJ) {
        const cJ = Math.floor((ZJ - JJ.lastAccess) / this._refillInterval);
        cJ > 0 && (JJ.tokens = Math.min(JJ.tokens + cJ * this._refillRate, this._bucketSize), JJ.lastAccess = JJ.lastAccess + cJ * this._refillInterval)
      }
      consumeRateLimit(JJ) {
        var ZJ;
        const cJ = Date.now(),
          eJ = String(JJ);
        let sJ = this._buckets[eJ];
        return sJ ? this._applyRefill(sJ, cJ) : (sJ = {
          tokens: this._bucketSize,
          lastAccess: cJ
        }, this._buckets[eJ] = sJ), 0 === sJ.tokens || (sJ.tokens--, 0 === sJ.tokens && (null === (ZJ = this._onBucketRateLimited) || void 0 === ZJ || ZJ.call(this, JJ)), 0 === sJ.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const Xc = "Mobile",
      Uc = "Android",
      Tc = "Tablet",
      oc = "Android Tablet",
      Je = "iPad",
      Ze = "Apple Watch",
      ce = "Safari",
      ee = "BlackBerry",
      se = "Samsung Internet",
      ne = "Chrome",
      We = "Chrome iOS",
      Pe = "Internet Explorer",
      xe = "Internet Explorer Mobile",
      Fe = "Opera",
      ie = "Microsoft Edge",
      he = "Firefox",
      Se = "Firefox iOS",
      Re = "Nintendo",
      Ce = "PlayStation",
      te = "Xbox",
      ge = "Android Mobile",
      pe = "Mobile Safari",
      qe = "Windows",
      je = "Windows Phone",
      Ie = "Nokia",
      we = "Ouya",
      Le = "Generic " + Xc.toLowerCase(),
      Ae = "Generic " + Tc.toLowerCase(),
      be = "Konqueror",
      Ee = "Oculus Browser",
      He = "Vivaldi",
      ae = "Yandex",
      ve = "Whale",
      ze = "DuckDuckGo",
      Qe = "Pale Moon",
      Ve = "Waterfox",
      Ge = "Brave",
      ke = "Claude",
      de = "Codex",
      Me = "ChatGPT",
      Ye = "Google Search App",
      ue = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      Oe = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      Ke = new RegExp(te, "i"),
      le = new RegExp("PlayStation \\w+", "i"),
      Ne = new RegExp("Nintendo \\w+", "i"),
      ye = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      De = {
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
      Be = function(JJ, ZJ, cJ, eJ) {
        ZJ = ZJ || "";
        const sJ = function(JJ) {
          return (null == JJ ? void 0 : JJ.brave) ? Ge : null
        }(cJ);
        return sJ || ((null == eJ ? void 0 : eJ.detectGoogleSearchApp) && Sc(JJ, "GSA/") ? Ye : Sc(JJ, " OPR/") && Sc(JJ, "Mini") ? "Opera Mini" : Sc(JJ, " OPR/") ? Fe : ye.test(JJ) ? ee : Sc(JJ, "IEMobile") || Sc(JJ, "WPDesktop") ? xe : Sc(JJ, "OculusBrowser") ? Ee : Sc(JJ, "SamsungBrowser") ? se : Sc(JJ, "Edge") || Sc(JJ, "Edg/") ? ie : Sc(JJ, "Vivaldi/") ? He : Sc(JJ, "YaBrowser/") ? ae : Sc(JJ, "Whale/") ? ve : Sc(JJ, "DuckDuckGo/") || Sc(JJ, "Ddg/") ? ze : Sc(JJ, "Claude/") ? ke : Sc(JJ, "Codex/") ? de : Sc(JJ, "ChatGPT/") ? Me : Sc(JJ, "FBIOS") ? "Facebook Mobile" : Sc(JJ, "UCWEB") || Sc(JJ, "UCBrowser") ? "UC Browser" : Sc(JJ, "CriOS") ? We : Sc(JJ, "CrMo") || Sc(JJ, ne) ? ne : Sc(JJ, Uc) && Sc(JJ, ce) ? ge : Sc(JJ, "FxiOS") ? Se : Sc(JJ.toLowerCase(), be.toLowerCase()) ? be : Sc(JJ, "Brave/") ? Ge : ((JJ, ZJ) => ZJ && Sc(ZJ, "Apple") || function(JJ) {
          return Sc(JJ, ce) && !Sc(JJ, ne) && !Sc(JJ, Uc)
        }(JJ))(JJ, ZJ) ? Sc(JJ, Xc) ? pe : ce : Sc(JJ, "PaleMoon/") ? Qe : Sc(JJ, "Waterfox/") ? Ve : Sc(JJ, he) ? he : Sc(JJ, "MSIE") || Sc(JJ, "Trident/") ? Pe : Sc(JJ, "Gecko") ? he : "")
      },
      re = {
        [xe]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [ie]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [ne]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [We]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [ce]: [ue],
        [pe]: [ue],
        [Fe]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [he]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [Se]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [be]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [ee]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), ue],
        [ge]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [se]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [Ee]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [He]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [ae]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [ve]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [Ge]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [ke]: [Oe],
        [de]: [Oe],
        [Me]: [Oe],
        [ze]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [Qe]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [Ve]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [Ye]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [Pe]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      me = function(JJ, ZJ, cJ, eJ) {
        const sJ = Be(JJ, ZJ, cJ, eJ),
          nJ = re[sJ];
        if (Ac(nJ)) return null;
        for (let WJ = 0; nJ.length > WJ; WJ++) {
          const ZJ = JJ.match(nJ[WJ]);
          if (ZJ) return parseFloat(ZJ[ZJ.length - 2])
        }
        return null
      },
      fe = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), JJ => [te, JJ && JJ[1] || ""]],
        [new RegExp(Re, "i"), [Re, ""]],
        [new RegExp(Ce, "i"), [Ce, ""]],
        [ye, [ee, ""]],
        [new RegExp(qe, "i"), (JJ, ZJ) => {
          if (/Phone/.test(ZJ) || /WPDesktop/.test(ZJ)) return [je, ""];
          if (new RegExp(Xc).test(ZJ) && !/IEMobile\b/.test(ZJ)) return ["Windows Mobile", ""];
          const cJ = /Windows NT ([0-9.]+)/i.exec(ZJ);
          if (cJ && cJ[1]) {
            let JJ = De[cJ[1]] || "";
            return /arm/i.test(ZJ) && (JJ = "RT"), [qe, JJ]
          }
          return [qe, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, JJ => JJ && JJ[3] ? ["iOS", [JJ[3], JJ[4], JJ[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, JJ => {
          let ZJ = "";
          return JJ && JJ.length >= 3 && (ZJ = Ac(JJ[2]) ? JJ[3] : JJ[2]), ["watchOS", ZJ]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), JJ => JJ && JJ[2] ? [Uc, [JJ[2], JJ[3], JJ[4] || "0"].join(".")] : [Uc, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, JJ => {
          const ZJ = ["Mac OS X", ""];
          return JJ && JJ[1] && (ZJ[1] = [JJ[1], JJ[2], JJ[3] || "0"].join(".")), ZJ
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      Xe = function(JJ) {
        for (let ZJ = 0; fe.length > ZJ; ZJ++) {
          const [cJ, eJ] = fe[ZJ], sJ = cJ.exec(JJ), nJ = sJ && (Ic(eJ) ? eJ(sJ, JJ) : eJ);
          if (nJ) return nJ
        }
        return ["", ""]
      },
      Ue = function(JJ) {
        return Ne.test(JJ) ? Re : le.test(JJ) ? Ce : Ke.test(JJ) ? te : new RegExp(we, "i").test(JJ) ? we : new RegExp("(Windows Phone|WPDesktop)", "i").test(JJ) ? je : /iPad/.test(JJ) ? Je : /iPod/.test(JJ) ? "iPod Touch" : /iPhone/.test(JJ) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(JJ) ? Ze : ye.test(JJ) ? ee : /(kobo)\s(ereader|touch)/i.test(JJ) ? "Kobo" : new RegExp(Ie, "i").test(JJ) ? Ie : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(JJ) || /(kf[a-z]+)( bui|\)).+silk\//i.test(JJ) ? "Kindle Fire" : /(Android|ZTE)/i.test(JJ) ? new RegExp(Xc).test(JJ) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(JJ) || /pixel[\daxl ]{1,6}/i.test(JJ) && !/pixel c/i.test(JJ) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(JJ) || /lmy47v/i.test(JJ) && !/QTAQZ3/i.test(JJ) ? Uc : oc : new RegExp("(pda|Mobile)", "i").test(JJ) ? Le : new RegExp(Tc, "i").test(JJ) && !new RegExp("Tablet pc", "i").test(JJ) ? Ae : ""
      },
      Te = function(JJ, ZJ) {
        var cJ;
        const eJ = Ue(JJ);
        return eJ === Je || eJ === oc || "Kobo" === eJ || "Kindle Fire" === eJ || eJ === Ae ? Tc : eJ === Re || eJ === te || eJ === Ce || eJ === we ? "Console" : eJ === Ze ? "Wearable" : eJ ? Xc : "Android" === (null == ZJ ? void 0 : ZJ.userAgentDataPlatform) && (null !== (cJ = null == ZJ ? void 0 : ZJ.maxTouchPoints) && void 0 !== cJ ? cJ : 0) > 0 ? 600 > Math.min(null !== (sJ = null == ZJ ? void 0 : ZJ.screenWidth) && void 0 !== sJ ? sJ : 0, null !== (nJ = null == ZJ ? void 0 : ZJ.screenHeight) && void 0 !== nJ ? nJ : 0) / (null !== (WJ = null == ZJ ? void 0 : ZJ.devicePixelRatio) && void 0 !== WJ ? WJ : 1) ? Xc : Tc : "Desktop";
        var sJ, nJ, WJ
      },
      oe = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      Zs = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", oe],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", oe],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", oe],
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
      cs = "[Truncated]",
      es = "[Unserializable]";

    function ss(JJ) {
      let ZJ = "";
      for (let cJ = 0; JJ.length > cJ; cJ++) {
        const eJ = JJ.charCodeAt(cJ);
        if (55296 > eJ || eJ > 56319) ZJ += 56320 > eJ || eJ > 57343 ? JJ[cJ] : "\ufffd";
        else {
          const eJ = JJ.charCodeAt(cJ + 1);
          56320 > eJ || eJ > 57343 ? ZJ += "\ufffd" : (ZJ += JJ[cJ] + JJ[cJ + 1], cJ++)
        }
      }
      return ZJ
    }

    function ns(JJ, ZJ) {
      if (!ZJ) return JJ;
      let cJ = [];
      try {
        cJ = Object.keys(ZJ)
      } catch (JJ) {
        cJ = []
      }
      for (const eJ of cJ) {
        let cJ;
        try {
          cJ = ZJ[eJ]
        } catch (JJ) {
          cJ = es
        }
        Object.defineProperty(JJ, eJ, {
          value: cJ,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return JJ
    }
    Date, Date;
    const Ws = 3e5;
    var Ps = class {
      record(JJ) {
        if ("too-large" === JJ.kind) return;
        if ("retry-later" !== JJ.kind) return void this.reset();
        if (!JJ.retryAfterMs) return;
        const ZJ = this.isOpen(),
          cJ = Date.now(),
          eJ = Math.min(JJ.retryAfterMs, Ws);
        if (!ZJ) return this._installedAt = cJ, void(this._until = cJ + eJ);
        this._until = Math.max(this._until, Math.min(cJ + eJ, this._installedAt + Ws))
      }
      remainingMs() {
        const JJ = Date.now();
        if (this._installedAt - 5e3 > JJ) return this.reset(), 0;
        const ZJ = Math.min(Ws, Math.max(0, this._until - JJ));
        return 0 === ZJ && this.reset(), ZJ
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
    const xs = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function Fs(JJ, ZJ) {
      return "string" == typeof(cJ = JJ) && xs.test(cJ) ? JJ : ZJ();
      var cJ
    }

    function is(JJ, ZJ) {
      const cJ = new Error(ZJ);
      try {
        Object.defineProperty(cJ, "name", {
          value: JJ,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (JJ) {}
      return cJ
    }

    function hs(JJ) {
      return JJ ? JJ.split("#")[0] : JJ
    }

    function Ss(JJ) {
      try {
        return JJ()
      } catch (JJ) {
        return
      }
    }

    function Rs(JJ, ZJ) {
      const cJ = setTimeout(JJ, ZJ);
      return null != cJ && cJ.unref && (null == cJ || cJ.unref()), cJ
    }

    function Cs(JJ, ZJ, cJ) {
      return ts.apply(this, arguments)
    }

    function ts() {
      return (ts = yc((function*(JJ, ZJ, cJ) {
        let eJ;
        try {
          return yield Promise.race([JJ, new Promise(((JJ, sJ) => {
            eJ = Rs((() => {
              try {
                null == cJ || cJ(), JJ()
              } catch (JJ) {
                sJ(JJ)
              }
            }), ZJ)
          }))])
        } finally {
          clearTimeout(eJ)
        }
      }))).apply(this, arguments)
    }

    function gs(JJ) {
      return gs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(JJ) {
        return typeof JJ
      } : function(JJ) {
        return JJ && "function" == typeof Symbol && JJ.constructor === Symbol && JJ !== Symbol.prototype ? "symbol" : typeof JJ
      }, gs(JJ)
    }

    function ps(JJ, ZJ, cJ) {
      return (ZJ = function(JJ) {
        var ZJ = function(JJ) {
          if ("object" != gs(JJ) || !JJ) return JJ;
          var ZJ = JJ[Symbol.toPrimitive];
          if (void 0 !== ZJ) {
            var cJ = ZJ.call(JJ, "string");
            if ("object" != gs(cJ)) return cJ;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(JJ)
        }(JJ);
        return "symbol" == gs(ZJ) ? ZJ : ZJ + ""
      }(ZJ)) in JJ ? Object.defineProperty(JJ, ZJ, {
        value: cJ,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : JJ[ZJ] = cJ, JJ
    }

    function qs(JJ, ZJ) {
      var cJ = Object.keys(JJ);
      if (Object.getOwnPropertySymbols) {
        var eJ = Object.getOwnPropertySymbols(JJ);
        ZJ && (eJ = eJ.filter((function(ZJ) {
          return Object.getOwnPropertyDescriptor(JJ, ZJ).enumerable
        }))), cJ.push.apply(cJ, eJ)
      }
      return cJ
    }

    function Is(JJ) {
      for (var ZJ = 1; arguments.length > ZJ; ZJ++) {
        var cJ = null != arguments[ZJ] ? arguments[ZJ] : {};
        ZJ % 2 ? qs(Object(cJ), !0).forEach((function(ZJ) {
          ps(JJ, ZJ, cJ[ZJ])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(JJ, Object.getOwnPropertyDescriptors(cJ)) : qs(Object(cJ)).forEach((function(ZJ) {
          Object.defineProperty(JJ, ZJ, Object.getOwnPropertyDescriptor(cJ, ZJ))
        }))
      }
      return JJ
    }
    let ws, Ls, As, bs;

    function Es(JJ) {
      var ZJ;
      const cJ = globalThis._posthogChunkIds,
        eJ = globalThis._debugIds;
      if (!cJ && !eJ) return;
      const sJ = cJ ? Object.keys(cJ) : [],
        nJ = eJ ? Object.keys(eJ) : [];
      if (bs && Hs(cJ, sJ, Ls) && Hs(eJ, nJ, As)) return bs;
      Ls = cJ ? Is({}, cJ) : void 0, As = eJ ? Is({}, eJ) : void 0, bs = {}, null !== (ZJ = ws) && void 0 !== ZJ || (ws = {});
      const WJ = (ZJ, cJ) => {
        for (const sJ of ZJ) {
          const ZJ = cJ[sJ];
          if (!ZJ) continue;
          const nJ = null == ws ? void 0 : ws[sJ];
          if (nJ) {
            bs[nJ] = ZJ;
            continue
          }
          const WJ = JJ(sJ);
          for (let JJ = WJ.length - 1; JJ >= 0; JJ--) {
            var eJ;
            const cJ = null === (eJ = WJ[JJ]) || void 0 === eJ ? void 0 : eJ.filename;
            if (cJ) {
              bs[cJ] = ZJ, ws[sJ] = cJ;
              break
            }
          }
        }
      };
      return eJ && WJ(nJ, eJ), cJ && WJ(sJ, cJ), bs
    }

    function Hs(JJ, ZJ, cJ) {
      return JJ && cJ ? ZJ.length === Object.keys(cJ).length && ZJ.every((ZJ => JJ[ZJ] === cJ[ZJ])) : JJ === cJ
    }
    var as = class {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = JJ, this.stackParser = ZJ, this.modifiers = cJ
      }
      buildFromUnknown(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const cJ = ZJ && ZJ.mechanism || {
            handled: !0,
            type: "generic"
          },
          eJ = this.buildCoercingContext(cJ, ZJ, 0).apply(JJ),
          sJ = this.buildParsingContext(ZJ),
          nJ = this.parseStacktrace(eJ, sJ);
        return {
          $exception_list: this.convertToExceptionList(nJ, cJ),
          $exception_level: "error"
        }
      }
      modifyFrames(JJ) {
        var ZJ = this;
        return yc((function*() {
          for (const cJ of JJ) cJ.stacktrace && cJ.stacktrace.frames && jc(cJ.stacktrace.frames) && (cJ.stacktrace.frames = yield ZJ.applyModifiers(cJ.stacktrace.frames));
          return JJ
        }))()
      }
      coerceFallback(JJ) {
        var ZJ;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (ZJ = JJ.syntheticException) || void 0 === ZJ ? void 0 : ZJ.stack,
          synthetic: !0
        }
      }
      parseStacktrace(JJ, ZJ) {
        var cJ;
        let eJ, sJ;
        if (null != JJ.cause && (eJ = this.parseStacktrace(JJ.cause, ZJ)), "" != JJ.stack && null != JJ.stack) try {
          sJ = this.applyChunkIds(this.stackParser(JJ.stack, JJ.synthetic ? ZJ.skipFirstLines : 0), ZJ.chunkIdMap)
        } catch (JJ) {}
        return Is(Is({}, JJ), {}, {
          cause: eJ,
          stack: sJ,
          errors: null === (cJ = JJ.errors) || void 0 === cJ ? void 0 : cJ.map((JJ => this.parseStacktrace(JJ, ZJ)))
        })
      }
      applyChunkIds(JJ, ZJ) {
        return JJ.map((JJ => (JJ.filename && ZJ && (JJ.chunk_id = ZJ[JJ.filename]), JJ)))
      }
      applyCoercers(JJ, ZJ) {
        for (const cJ of this.coercers)
          if (cJ.match(JJ)) return cJ.coerce(JJ, ZJ);
        return this.coerceFallback(ZJ)
      }
      applyModifiers(JJ) {
        var ZJ = this;
        return yc((function*() {
          let cJ = JJ;
          for (const JJ of ZJ.modifiers) cJ = yield JJ(cJ);
          return cJ
        }))()
      }
      convertToExceptionList(JJ, ZJ) {
        const cJ = [],
          eJ = (JJ, sJ, nJ) => {
            var WJ;
            const PJ = cJ.length,
              xJ = void 0 === sJ ? Is(Is({
                type: "string" == typeof ZJ.type && ZJ.type.length > 0 ? ZJ.type : "generic"
              }, "boolean" == typeof ZJ.handled ? {
                handled: ZJ.handled
              } : void 0 === ZJ.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof ZJ.synthetic ? ZJ.synthetic : JJ.synthetic,
                exception_id: PJ
              }) : {
                type: "chained",
                source: nJ,
                synthetic: JJ.synthetic,
                exception_id: PJ,
                parent_id: sJ
              },
              FJ = {
                type: JJ.type,
                value: JJ.value,
                mechanism: xJ
              };
            JJ.stack && (FJ.stacktrace = {
              type: "raw",
              frames: JJ.stack
            }), cJ.push(FJ), JJ.cause && eJ(JJ.cause, PJ, "cause");
            for (const ZJ of null !== (WJ = JJ.errors) && void 0 !== WJ ? WJ : []) eJ(ZJ, PJ, "member")
          };
        return eJ(JJ), cJ
      }
      buildParsingContext(JJ) {
        var ZJ;
        return {
          chunkIdMap: Es(this.stackParser),
          skipFirstLines: null !== (ZJ = JJ.skipFirstLines) && void 0 !== ZJ ? ZJ : 1
        }
      }
      getAggregateErrors(JJ) {
        try {
          if (Mc(JJ)) {
            let cJ = Object.getPrototypeOf(JJ);
            for (let eJ = 0; cJ && 100 > eJ; eJ++) {
              var ZJ;
              const eJ = null === (ZJ = Object.getOwnPropertyDescriptor(cJ, "constructor")) || void 0 === ZJ ? void 0 : ZJ.value;
              if ("function" == typeof eJ && "AggregateError" === eJ.name) {
                const ZJ = JJ.errors;
                return jc(ZJ) ? ZJ : void 0
              }
              cJ = Object.getPrototypeOf(cJ)
            }
          }
        } catch (JJ) {}
      }
      buildCoercingContext(JJ, ZJ) {
        var cJ = this;
        let eJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          sJ = 0,
          nJ = 0,
          WJ = !1;
        const PJ = new Set,
          xJ = [],
          FJ = {},
          iJ = function(JJ, ZJ) {
            let eJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const iJ = hJ(ZJ, eJ),
              SJ = iJ.apply;
            if (iJ.apply = ZJ => {
                xJ.push(JJ);
                try {
                  return SJ(ZJ)
                } finally {
                  xJ.pop()
                }
              }, eJ > 4 || eJ > 0 && -1 !== xJ.indexOf(JJ)) return cJ.coerceFallback(iJ);
            const RJ = "object" == typeof JJ && null !== JJ || "function" == typeof JJ;
            if (0 === eJ && sJ >= 50 || RJ && PJ.has(JJ)) return;
            RJ && PJ.add(JJ), 0 === eJ && sJ++;
            const CJ = cJ.getAggregateErrors(JJ);
            let tJ, gJ;
            WJ || (WJ = !!CJ);
            try {
              if (tJ = cJ.applyCoercers(JJ, iJ), !tJ) throw FJ
            } catch (JJ) {
              if (JJ === FJ) return void(0 === eJ && sJ--);
              if (!WJ) throw JJ;
              tJ = cJ.coerceFallback(iJ)
            }
            if (!CJ || sJ >= 50) return tJ;
            try {
              gJ = CJ.length
            } catch (JJ) {
              return tJ
            }
            if (!Number.isInteger(gJ) || 0 > gJ || gJ > 4294967295) return tJ;
            const pJ = [];
            for (let WJ = 0; 50 > sJ && 1e3 > nJ && gJ > WJ; WJ++) {
              let eJ;
              nJ++;
              try {
                eJ = iJ.next(CJ[WJ])
              } catch (JJ) {
                sJ++, eJ = cJ.coerceFallback(hJ(ZJ + 1))
              }
              eJ && pJ.push(eJ)
            }
            return Is(Is({}, tJ), {}, {
              errors: pJ
            })
          },
          hJ = function(cJ) {
            let eJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return Is(Is({}, ZJ), {}, {
              syntheticException: 0 == cJ ? ZJ.syntheticException : void 0,
              mechanism: 0 == cJ ? JJ : {},
              apply(JJ) {
                const ZJ = iJ(JJ, cJ, eJ + 1);
                if (!ZJ) throw FJ;
                return ZJ
              },
              next: JJ => iJ(JJ, cJ + 1)
            })
          },
          SJ = hJ(eJ);
        return Is(Is({}, SJ), {}, {
          apply: JJ => {
            var ZJ;
            return null !== (ZJ = iJ(JJ, eJ)) && void 0 !== ZJ ? ZJ : this.coerceFallback(SJ)
          }
        })
      }
    };
    const vs = /^([a-z][a-z0-9.+-]+):/i,
      zs = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function Qs(JJ) {
      if (!JJ || "<anonymous>" === JJ) return !1;
      const ZJ = vs.exec(JJ);
      return !ZJ || zs.includes(ZJ[1].toLowerCase())
    }

    function Vs(JJ, ZJ, cJ, eJ, sJ) {
      const nJ = {
        platform: JJ,
        filename: ZJ,
        function: "<anonymous>" === cJ ? "?" : cJ,
        in_app: Qs(ZJ)
      };
      return Ac(eJ) || (nJ.lineno = eJ), Ac(sJ) || (nJ.colno = sJ), nJ
    }
    const Gs = (JJ, ZJ) => {
        const cJ = -1 !== JJ.indexOf("safari-extension"),
          eJ = -1 !== JJ.indexOf("safari-web-extension");
        return cJ || eJ ? [-1 !== JJ.indexOf("@") ? JJ.split("@")[0] : "?", cJ ? `safari-extension:${ZJ}` : `safari-web-extension:${ZJ}`] : [JJ, ZJ]
      },
      ks = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      ds = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Ms = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      Ys = (JJ, ZJ) => {
        const cJ = ks.exec(JJ);
        if (cJ) {
          const [, JJ, eJ, sJ] = cJ;
          return Vs(ZJ, JJ, "?", +eJ, +sJ)
        }
        const eJ = ds.exec(JJ);
        if (eJ) {
          if (eJ[2] && 0 === eJ[2].indexOf("eval")) {
            const JJ = Ms.exec(eJ[2]);
            JJ && (eJ[2] = JJ[1], eJ[3] = JJ[2], eJ[4] = JJ[3])
          }
          const [JJ, cJ] = Gs(eJ[1] || "?", eJ[2]);
          return Vs(ZJ, cJ, JJ, eJ[3] ? +eJ[3] : void 0, eJ[4] ? +eJ[4] : void 0)
        }
      },
      us = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      Os = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      Ks = (JJ, ZJ) => {
        const cJ = us.exec(JJ);
        if (cJ) {
          if (cJ[3] && cJ[3].indexOf(" > eval") > -1) {
            const JJ = Os.exec(cJ[3]);
            JJ && (cJ[1] = cJ[1] || "eval", cJ[3] = JJ[1], cJ[4] = JJ[2], cJ[5] = "")
          }
          let JJ = cJ[3],
            eJ = cJ[1] || "?";
          return [eJ, JJ] = Gs(eJ, JJ), Vs(ZJ, JJ, eJ, cJ[4] ? +cJ[4] : void 0, cJ[5] ? +cJ[5] : void 0)
        }
      },
      ls = /\(error: (.*)\)/;

    function Ns(JJ, ZJ) {
      return JJ.filename === ZJ.filename && JJ.function === ZJ.function && JJ.module === ZJ.module && JJ.lineno === ZJ.lineno && JJ.colno === ZJ.colno
    }

    function ys(JJ) {
      for (let ZJ = 1; 10 >= ZJ; ZJ++) {
        const cJ = JJ.length - 2 * ZJ;
        if (0 > cJ) break;
        let eJ = !0;
        for (let sJ = 0; ZJ > sJ; sJ++)
          if (!Ns(JJ[cJ + sJ], JJ[cJ + ZJ + sJ])) {
            eJ = !1;
            break
          } if (eJ) {
          for (let eJ = 0; ZJ > eJ; eJ++) JJ[cJ + eJ] = JJ[cJ + ZJ + eJ];
          return JJ.length = cJ + ZJ, {
            start: cJ,
            length: ZJ
          }
        }
      }
    }

    function Ds(JJ, ZJ) {
      const cJ = ZJ.start + ZJ.length,
        eJ = rs(JJ, ZJ);
      eJ && JJ.splice(cJ + eJ === JJ.length ? cJ : ZJ.start, eJ)
    }

    function Bs(JJ, ZJ) {
      let cJ = ZJ.start;
      for (; cJ > 0 && Ns(JJ[cJ - 1], JJ[cJ - 1 + ZJ.length]);) cJ--;
      return ZJ.start - cJ
    }

    function rs(JJ, ZJ) {
      const cJ = ZJ.start + ZJ.length;
      let eJ = cJ;
      for (; JJ.length > eJ && Ns(JJ[eJ], JJ[eJ - ZJ.length]);) eJ++;
      return eJ - cJ
    }

    function ms(JJ, ZJ) {
      const cJ = ZJ[0];
      let eJ = JJ.length - (cJ ? Bs(JJ, cJ) : 0);
      for (const sJ of ZJ) eJ -= rs(JJ, sJ);
      return eJ
    }

    function fs(JJ, ZJ, cJ) {
      for (let eJ = 0; JJ.length > eJ; eJ++) {
        const sJ = JJ[(ZJ + eJ) % JJ.length],
          nJ = JJ[(cJ + eJ) % JJ.length];
        if (sJ !== nJ) return nJ > sJ
      }
      return !1
    }
    var Xs = class {
        match(JJ) {
          return this.isDOMException(JJ) || this.isDOMError(JJ)
        }
        coerce(JJ, ZJ) {
          const cJ = bc(JJ.stack);
          return {
            type: this.getType(JJ),
            value: this.getValue(JJ),
            stack: cJ ? JJ.stack : void 0,
            cause: JJ.cause ? ZJ.next(JJ.cause) : void 0,
            synthetic: !1
          }
        }
        getType(JJ) {
          return this.isDOMError(JJ) ? "DOMError" : "DOMException"
        }
        getValue(JJ) {
          const ZJ = JJ.name || (this.isDOMError(JJ) ? "DOMError" : "DOMException");
          return JJ.message ? `${ZJ}: ${JJ.message}` : ZJ
        }
        isDOMException(JJ) {
          return dc(JJ, "DOMException")
        }
        isDOMError(JJ) {
          return dc(JJ, "DOMError")
        }
      },
      Us = class {
        match(JJ) {
          return Mc(JJ)
        }
        coerce(JJ, ZJ) {
          var cJ;
          const eJ = this.getStack(JJ),
            sJ = void 0 === eJ ? null === (cJ = ZJ.syntheticException) || void 0 === cJ ? void 0 : cJ.stack : void 0,
            nJ = !!sJ;
          return {
            type: this.getType(JJ),
            value: this.getMessage(JJ, ZJ),
            stack: null != eJ ? eJ : sJ,
            cause: JJ.cause ? ZJ.next(JJ.cause) : void 0,
            synthetic: nJ
          }
        }
        getType(JJ) {
          return JJ.name || JJ.constructor.name
        }
        getMessage(JJ, ZJ) {
          const cJ = JJ.message;
          return String(cJ.error && "string" == typeof cJ.error.message ? cJ.error.message : cJ)
        }
        getStack(JJ) {
          try {
            const ZJ = JJ.stacktrace;
            if ("string" == typeof ZJ && ZJ.length > 0) return ZJ;
            const cJ = JJ.stack;
            return "string" == typeof cJ && cJ.length > 0 ? cJ : void 0
          } catch (JJ) {
            return
          }
        }
      },
      Ts = class {
        match(JJ) {
          return !!dc(JJ, "ErrorEvent") && (null != JJ.error || this._hasUsableMessage(JJ))
        }
        coerce(JJ, ZJ) {
          var cJ;
          if (null != JJ.error) return ZJ.apply(JJ.error);
          const eJ = ZJ.apply(JJ.message);
          return Is(Is({}, eJ), {}, {
            stack: null !== (cJ = this._buildLocationStack(JJ)) && void 0 !== cJ ? cJ : eJ.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(JJ) {
          return bc(JJ.message) && JJ.message.length > 0
        }
        _buildLocationStack(JJ) {
          var ZJ, cJ;
          const eJ = JJ,
            sJ = null !== (ZJ = eJ.lineno) && void 0 !== ZJ ? ZJ : 0,
            nJ = null !== (cJ = eJ.colno) && void 0 !== cJ ? cJ : 0;
          if (bc(eJ.filename) && 0 !== eJ.filename.length && 0 !== sJ) return `Error\n    at ${eJ.filename}:${sJ}:${nJ}`
        }
      };
    const os = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var Jn = class {
      match(JJ) {
        return "string" == typeof JJ
      }
      coerce(JJ, ZJ) {
        var cJ;
        const [eJ, sJ] = this.getInfos(JJ);
        return {
          type: null != eJ ? eJ : "Error",
          value: null != sJ ? sJ : JJ,
          stack: null === (cJ = ZJ.syntheticException) || void 0 === cJ ? void 0 : cJ.stack,
          synthetic: !0
        }
      }
      getInfos(JJ) {
        let ZJ = "Error",
          cJ = JJ;
        const eJ = JJ.match(os);
        return eJ && (ZJ = eJ[1], cJ = eJ[2]), [ZJ, cJ]
      }
    };
    const Zn = ["fatal", "error", "warning", "log", "info", "debug"];

    function cn(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const cJ = Object.keys(JJ);
      if (cJ.sort(), !cJ.length) return "[object has no keys]";
      for (let eJ = cJ.length; eJ > 0; eJ--) {
        const JJ = cJ.slice(0, eJ).join(", ");
        if (ZJ >= JJ.length) return eJ === cJ.length ? JJ : JJ.length > ZJ ? `${JJ.slice(0,ZJ)}...` : JJ
      }
      return ""
    }
    var en = class {
        match(JJ) {
          return "object" == typeof JJ && null !== JJ
        }
        coerce(JJ, ZJ) {
          var cJ, eJ;
          const sJ = this.getErrorPropertyFromObject(JJ);
          return sJ ? ZJ.apply(sJ) : {
            type: this.getType(JJ),
            value: this.getValue(JJ),
            stack: null !== (cJ = this.getStack(JJ)) && void 0 !== cJ ? cJ : null === (eJ = ZJ.syntheticException) || void 0 === eJ ? void 0 : eJ.stack,
            level: this.isSeverityLevel(JJ.level) ? JJ.level : "error",
            synthetic: !0
          }
        }
        getType(JJ) {
          if (Yc(JJ)) return JJ.constructor.name;
          const ZJ = "name" in JJ ? JJ.name : void 0;
          return bc(ZJ) && !Ec(ZJ) ? ZJ : "Error"
        }
        getValue(JJ) {
          if ("name" in JJ && "string" == typeof JJ.name) {
            let ZJ = `'${JJ.name}' captured as exception`;
            return "message" in JJ && "string" == typeof JJ.message && (ZJ += ` with message: '${JJ.message}'`), ZJ
          }
          if ("message" in JJ && "string" == typeof JJ.message) return JJ.message;
          const ZJ = this.getObjectClassName(JJ);
          return `${ZJ&&"Object"!==ZJ?`'${ZJ}'`:"Object"} captured as exception with keys: ${cn(JJ)}`
        }
        isSeverityLevel(JJ) {
          return bc(JJ) && !Ec(JJ) && Zn.indexOf(JJ) >= 0
        }
        getStack(JJ) {
          try {
            return bc(JJ.stacktrace) && JJ.stacktrace.length > 0 ? JJ.stacktrace : bc(JJ.stack) && JJ.stack.length > 0 ? JJ.stack : void 0
          } catch (JJ) {
            return
          }
        }
        getErrorPropertyFromObject(JJ) {
          for (const ZJ in JJ)
            if ({}.hasOwnProperty.call(JJ, ZJ)) {
              const cJ = JJ[ZJ];
              if (Mc(cJ)) return cJ
            }
        }
        getObjectClassName(JJ) {
          try {
            const ZJ = Object.getPrototypeOf(JJ);
            return ZJ ? ZJ.constructor.name : void 0
          } catch (JJ) {
            return
          }
        }
      },
      sn = class {
        match(JJ) {
          return Yc(JJ)
        }
        coerce(JJ, ZJ) {
          var cJ;
          const eJ = JJ.constructor.name;
          return {
            type: eJ,
            value: `${eJ} captured as exception with keys: ${cn(JJ)}`,
            stack: null === (cJ = ZJ.syntheticException) || void 0 === cJ ? void 0 : cJ.stack,
            synthetic: !0
          }
        }
      },
      nn = class {
        match(JJ) {
          return kc(JJ)
        }
        coerce(JJ, ZJ) {
          var cJ;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(JJ)}`,
            stack: null === (cJ = ZJ.syntheticException) || void 0 === cJ ? void 0 : cJ.stack,
            synthetic: !0
          }
        }
      },
      Wn = class {
        match(JJ) {
          return dc(JJ, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(JJ)
        }
        isCustomEventWrappingRejection(JJ) {
          if (!Yc(JJ)) return !1;
          try {
            const ZJ = JJ.detail;
            return null != ZJ && "object" == typeof ZJ && "reason" in ZJ
          } catch (JJ) {
            return !1
          }
        }
        coerce(JJ, ZJ) {
          var cJ;
          const eJ = this.getUnhandledRejectionReason(JJ);
          return kc(eJ) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(eJ)}`,
            stack: null === (cJ = ZJ.syntheticException) || void 0 === cJ ? void 0 : cJ.stack,
            synthetic: !0
          } : ZJ.apply(eJ)
        }
        getUnhandledRejectionReason(JJ) {
          try {
            if ("reason" in JJ) return JJ.reason;
            if ("detail" in JJ && null != JJ.detail && "object" == typeof JJ.detail && "reason" in JJ.detail) return JJ.detail.reason
          } catch (JJ) {}
          return JJ
        }
      };
    const Pn = "$message",
      xn = "$timestamp",
      Fn = new Set([Pn, xn]),
      hn = {
        enabled: !0,
        max_bytes: 32768
      };

    function Sn(JJ) {
      var ZJ;
      return JJ ? {
        enabled: null !== (ZJ = JJ.enabled) && void 0 !== ZJ ? ZJ : hn.enabled,
        max_bytes: Cn(JJ.max_bytes, hn.max_bytes)
      } : Is({}, hn)
    }
    var Rn = class {
      constructor(JJ) {
        this._entries = [], this._totalBytes = 0, this._config = Sn(JJ)
      }
      setConfig(JJ) {
        this._config = Sn(JJ), this._trimToMaxBytes()
      }
      add(JJ) {
        const ZJ = function(JJ) {
          let ZJ;
          try {
            ZJ = tc(JJ)
          } catch (JJ) {
            return
          }
          try {
            const JJ = JSON.parse(ZJ);
            if (!wc(JJ)) return;
            const cJ = JJ,
              eJ = cJ[Pn],
              sJ = cJ[xn];
            if (!bc(eJ) || 0 === eJ.trim().length) return;
            if (!bc(sJ) && !vc(sJ)) return;
            return {
              step: cJ,
              json: ZJ
            }
          } catch (JJ) {
            return
          }
        }(JJ);
        if (!ZJ) return;
        const cJ = function(JJ) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(JJ).length;
          const ZJ = encodeURIComponent(JJ);
          let cJ = 0;
          for (let eJ = 0; ZJ.length > eJ; eJ++) "%" === ZJ[eJ] ? (cJ += 1, eJ += 2) : cJ += 1;
          return cJ
        }(ZJ.json);
        cJ > this._config.max_bytes || (this._entries.push({
          step: ZJ.step,
          bytes: cJ
        }), this._totalBytes += cJ, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((JJ => JJ.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const JJ = this._entries.shift();
          JJ && (this._totalBytes -= JJ.bytes)
        }
      }
    };

    function Cn(JJ, ZJ) {
      if (!vc(JJ) || 1 / 0 === JJ || -1 / 0 === JJ) return ZJ;
      const cJ = Math.floor(JJ);
      return 0 > cJ ? ZJ : cJ
    }
    const tn = JJ => {
      if ("string" != typeof JJ) return JJ;
      try {
        return JSON.parse(JJ)
      } catch (sJ) {
        return JJ
      }
    };

    function gn(JJ) {
      return "string" == typeof JJ || JJ
    }

    function pn(JJ) {
      return "string" == typeof JJ ? JJ : void 0
    }
    const qn = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      jn = "NativeGzipValidationError",
      In = JJ => JJ.length >= 2 && 31 === JJ[0] && 139 === JJ[1],
      wn = (JJ, ZJ) => JJ === Fc.GZipJS || ZJ === Fc.GZipJS || "gzip" === ZJ,
      Ln = JJ => !(!JJ || "object" != typeof JJ) && "NotReadableError" === ("name" in JJ ? String(JJ.name) : "");
    let An;
    const bn = JJ => {
        throw is(jn, `Native gzip produced invalid output: ${JJ}`)
      },
      En = (Hn = yc((function*(JJ, ZJ) {
        18 > JJ.size && bn("too-short");
        const cJ = new Uint8Array(yield JJ.slice(0, 10).arrayBuffer());
        In(cJ) && 8 === cJ[2] || bn("invalid-header");
        const eJ = new DataView(yield JJ.slice(JJ.size - 8).arrayBuffer());
        eJ.getUint32(0, !0) !== (JJ => {
          const ZJ = (() => {
            if (An) return An;
            An = [];
            for (let JJ = 0; 256 > JJ; JJ++) {
              let ZJ = JJ;
              for (let JJ = 0; 8 > JJ; JJ++) ZJ = 1 & ZJ ? 3988292384 ^ ZJ >>> 1 : ZJ >>> 1;
              An[JJ] = ZJ >>> 0
            }
            return An
          })();
          let cJ = 4294967295;
          for (let eJ = 0; JJ.length > eJ; eJ++) cJ = ZJ[255 & (cJ ^ JJ[eJ])] ^ cJ >>> 8;
          return (4294967295 ^ cJ) >>> 0
        })(ZJ) && bn("invalid-crc");
        const sJ = ZJ.length >>> 0;
        eJ.getUint32(4, !0) !== sJ && bn("invalid-size")
      })), function(JJ, ZJ) {
        return Hn.apply(this, arguments)
      });
    var Hn;

    function an() {
      return an = yc((function*(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const ZJ = (new TextEncoder).encode(JJ),
            cJ = new globalThis.CompressionStream("gzip"),
            sJ = cJ.writable.getWriter(),
            nJ = sJ.write(ZJ).then((() => sJ.close())).catch((eJ = yc((function*(JJ) {
              try {
                yield sJ.abort(JJ)
              } catch (JJ) {}
              throw JJ
            })), function(JJ) {
              return eJ.apply(this, arguments)
            })),
            WJ = new Response(cJ.readable).blob(),
            [PJ] = yield Promise.all([WJ, nJ]);
          return yield En(PJ, ZJ), PJ
        } catch (JJ) {
          if (null == cJ ? void 0 : cJ.rethrow) throw JJ;
          return ZJ && console.error("Failed to gzip compress data", JJ), null
        }
        var eJ
      })), an.apply(this, arguments)
    }

    function vn(JJ, ZJ) {
      if (null == JJ) return {};
      var cJ, eJ, sJ = function(JJ, ZJ) {
        if (null == JJ) return {};
        var cJ = {};
        for (var eJ in JJ)
          if ({}.hasOwnProperty.call(JJ, eJ)) {
            if (ZJ.includes(eJ)) continue;
            cJ[eJ] = JJ[eJ]
          } return cJ
      }(JJ, ZJ);
      if (Object.getOwnPropertySymbols) {
        var nJ = Object.getOwnPropertySymbols(JJ);
        for (eJ = 0; nJ.length > eJ; eJ++) ZJ.includes(cJ = nJ[eJ]) || {}.propertyIsEnumerable.call(JJ, cJ) && (sJ[cJ] = JJ[cJ])
      }
      return sJ
    }
    const zn = "[redacted]",
      Qn = /^[A-Za-z0-9+/\n\r]+=*$/,
      Vn = /^[A-Za-z0-9_-]+={0,2}$/,
      Gn = /[-_]/,
      kn = /^data:[^,\s]*;base64,/i,
      dn = /^[A-Za-z0-9+/_-]+={0,2}$/,
      Mn = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      Yn = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      un = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      On = /[\s<>"]/,
      Kn = new RegExp(un.source, "i"),
      Nn = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      yn = new RegExp(`^${Nn.source}`, "i"),
      Dn = new RegExp(Nn.source, "gi"),
      Bn = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      rn = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      mn = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      fn = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      Xn = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      Un = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      Tn = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      JW = /\b\d(?:[ ./-]?\d){12,}\b/g,
      ZW = /\d+/g,
      cW = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      eW = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function sW(JJ) {
      return function(JJ) {
        return Yn.test(JJ)
      }(JJ) || Bn.test(JJ) || rn.test(JJ)
    }

    function nW(JJ) {
      return JJ.split("&", 129).length > 128
    }

    function WW(JJ, ZJ, cJ) {
      return sW(JJ) || ZJ.includes(";") && function(JJ) {
        return JJ.split(";").some((JJ => sW(JJ.split("=", 1)[0])))
      }(ZJ) ? zn : Kn.test(ZJ) ? cJ ? SW(ZJ, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : zn : ZJ
    }

    function PW(JJ, ZJ) {
      const cJ = new URLSearchParams;
      let eJ = !1,
        sJ = !1;
      for (const [nJ, WJ] of new URLSearchParams(JJ)) {
        const JJ = RW(nJ),
          PJ = RW(WJ);
        eJ || (eJ = JJ !== nJ || PJ !== WJ);
        const xJ = WW(JJ, PJ, ZJ);
        eJ || (eJ = xJ !== PJ), sJ = sW(JJ) || xJ !== PJ, cJ.append(JJ, xJ)
      }
      return {
        changed: eJ,
        lastFieldSensitive: sJ,
        serialized: cJ.toString()
      }
    }

    function xW(JJ, ZJ) {
      if (!JJ.includes("=")) return {
        value: FW(JJ, ZJ),
        lastFieldSensitive: !1
      };
      const cJ = PW(JJ, ZJ);
      return {
        value: cJ.changed ? cJ.serialized : JJ,
        lastFieldSensitive: cJ.lastFieldSensitive
      }
    }

    function FW(JJ, ZJ) {
      return ZJ ? SW(JJ, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : Kn.test(JJ) ? zn : JJ
    }

    function iW(JJ, ZJ, cJ) {
      return "#" === JJ ? !ZJ.fragment && (ZJ.fragment = !0) : "?" === JJ && (ZJ.fragment ? "=" !== cJ && !ZJ.fragmentQuery && (ZJ.fragmentQuery = !0) : !ZJ.query && (ZJ.query = !0))
    }

    function hW(JJ, ZJ) {
      var cJ;
      if (JJ.length > 8192 && yn.test(JJ)) return zn;
      const {
        address: eJ,
        suffix: sJ
      } = ZJ.stripPunctuation ? function(JJ) {
        let ZJ = JJ.length;
        for (; ZJ > 0 && ".,;:!?)]}'".includes(JJ[ZJ - 1]);) ZJ--;
        return {
          address: JJ.slice(0, ZJ),
          suffix: JJ.slice(ZJ)
        }
      }(JJ) : {
        address: JJ,
        suffix: ""
      };
      let nJ;
      try {
        nJ = new URL(eJ)
      } catch (JJ) {
        return zn + sJ
      }
      const WJ = nJ.search.slice(1),
        PJ = "" !== nJ.hash,
        xJ = function(JJ) {
          const ZJ = JJ.slice(1),
            cJ = ZJ.indexOf("?");
          return 0 > cJ ? {
            head: ZJ,
            tail: null
          } : {
            head: ZJ.slice(0, cJ),
            tail: ZJ.slice(cJ + 1)
          }
        }(nJ.hash);
      if (nW(WJ) || nW(xJ.head) || nW(null !== (cJ = xJ.tail) && void 0 !== cJ ? cJ : "")) return zn + sJ;
      let FJ = !1;
      (nJ.username || nJ.password) && (nJ.username = zn, nJ.password = "", FJ = !0);
      const iJ = PW(WJ, ZJ.allowNestedUrls);
      iJ.changed && (nJ.search = iJ.serialized, FJ = !0);
      const hJ = xW(xJ.head, ZJ.allowNestedUrls),
        SJ = null === xJ.tail ? null : (RJ = xJ.tail, hJ.lastFieldSensitive ? {
          value: "" === RJ ? "" : zn,
          lastFieldSensitive: !0
        } : xW(RJ, ZJ.allowNestedUrls));
      var RJ;
      const CJ = null === SJ ? hJ.value : `${hJ.value}?${SJ.value}`;
      CJ !== nJ.hash.slice(1) && (nJ.hash = CJ, FJ = !0);
      const tJ = PJ ? null != SJ ? SJ : hJ : iJ;
      return (FJ ? RW(nJ.toString()) : eJ) + (tJ.lastFieldSensitive ? "" : sJ)
    }

    function SW(JJ, ZJ) {
      return JJ.replace(un, (cJ => function(JJ, ZJ) {
        const cJ = function(JJ) {
          if (!JJ.includes("://")) return [];
          const ZJ = [...JJ.matchAll(Dn)].map((JJ => JJ.index)),
            cJ = [],
            eJ = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let sJ = 0,
            nJ = !1,
            WJ = "";
          for (let PJ = 0; JJ.length > PJ && ZJ.length > sJ; PJ++) {
            ZJ[sJ] === PJ && (PJ > 0 && "=" !== WJ && cJ.push(PJ), sJ++);
            const xJ = JJ[PJ];
            iW(xJ, eJ, WJ) ? (WJ = xJ, nJ = !0) : nJ && "=&".includes(xJ) && (WJ = xJ)
          }
          return cJ
        }(JJ);
        if (0 === cJ.length) return hW(JJ, ZJ);
        let eJ = "",
          sJ = 0;
        for (const nJ of cJ) eJ += hW(JJ.slice(sJ, nJ), Is(Is({}, ZJ), {}, {
          stripPunctuation: !1
        })), sJ = nJ;
        return eJ + hW(JJ.slice(sJ), ZJ)
      }(cJ, Is(Is({}, ZJ), {}, {
        stripPunctuation: ZJ.stripPunctuation && cJ.length !== JJ.length
      }))))
    }

    function RW(JJ) {
      return JJ.replace(Mn, zn)
    }

    function CW(JJ) {
      let ZJ = 0,
        cJ = !1;
      for (let eJ = JJ.length - 1; eJ >= 0; eJ--) {
        let sJ = JJ.charCodeAt(eJ) - 48;
        if (0 > sJ || sJ > 9) return !1;
        cJ && (sJ *= 2, sJ > 9 && (sJ -= 9)), ZJ += sJ, cJ = !cJ
      }
      return ZJ % 10 == 0
    }

    function tW(JJ) {
      const ZJ = [];
      for (let nJ = ZW.exec(JJ); null !== nJ; nJ = ZW.exec(JJ)) ZJ.push({
        digits: nJ[0],
        start: nJ.index,
        end: nJ.index + nJ[0].length
      });
      let cJ = "",
        eJ = 0,
        sJ = 0;
      for (; ZJ.length > sJ;) {
        let nJ = "",
          WJ = -1;
        for (let JJ = sJ; ZJ.length > JJ && (nJ += ZJ[JJ].digits, 19 >= nJ.length); JJ++) nJ.length >= 13 && CW(nJ) && (WJ = JJ);
        0 > WJ ? sJ++ : (cJ += JJ.slice(eJ, ZJ[sJ].start) + zn, eJ = ZJ[WJ].end, sJ = WJ + 1)
      }
      return cJ + JJ.slice(eJ)
    }
    const gW = {}.propertyIsEnumerable;

    function pW(JJ, ZJ) {
      try {
        return IW(JJ, ZJ, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (JJ) {
        return []
      }
    }

    function qW(JJ, ZJ, cJ, eJ) {
      if (0 >= cJ.remainingNodes) return {
        stringValue: cs
      };
      if (cJ.remainingNodes--, Qc(JJ)) return {
        boolValue: JJ
      };
      if ("bigint" == typeof JJ) return function(JJ, ZJ) {
        const cJ = JJ.toString(),
          eJ = BigInt("9223372036854775808");
        return JJ >= eJ || -eJ > JJ ? (null == ZJ || ZJ.debug(`Attribute ${cJ} is outside the int64 range; encoding it as a string`), {
          stringValue: cJ
        }) : {
          intValue: cJ
        }
      }(JJ, ZJ);
      if ("number" == typeof JJ) {
        if (!Number.isFinite(JJ)) return {
          stringValue: String(JJ)
        };
        if (Number.isInteger(JJ)) {
          if (Number.isSafeInteger(JJ)) return {
            intValue: String(JJ)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(JJ)
          };
          const cJ = BigInt(JJ).toString();
          return JJ >= 0x8000000000000000 || -0x8000000000000000 > JJ ? (null == ZJ || ZJ.debug(`Attribute ${cJ} is outside the int64 range; encoding it as a string`), {
            stringValue: cJ
          }) : {
            intValue: cJ
          }
        }
        return {
          doubleValue: JJ
        }
      }
      if ("string" == typeof JJ) return {
        stringValue: ss(JJ)
      };
      if ("function" == typeof JJ) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof JJ) return {
        stringValue: String(JJ)
      };
      if ("object" == typeof JJ && null !== JJ) {
        if (cJ.ancestors.has(JJ)) return {
          stringValue: "[Circular]"
        };
        if (eJ >= 20) return {
          stringValue: cs
        };
        if (JJ instanceof Date) {
          const ZJ = JJ.getTime(),
            cJ = Number.isFinite(ZJ) ? JJ.toISOString() : String(JJ);
          return {
            stringValue: "string" == typeof cJ ? ss(cJ) : String(cJ)
          }
        }
        cJ.ancestors.add(JJ);
        try {
          try {
            const sJ = JJ.toJSON;
            if ("function" == typeof sJ) return qW(sJ.call(JJ), ZJ, cJ, eJ + 1)
          } catch (JJ) {}
          return jc(JJ) ? {
            arrayValue: {
              values: jW(JJ, ZJ, cJ, eJ + 1)
            }
          } : {
            kvlistValue: {
              values: IW(JJ, ZJ, cJ, eJ + 1)
            }
          }
        } finally {
          cJ.ancestors.delete(JJ)
        }
      }
      return {
        stringValue: ss(String(JJ))
      }
    }

    function jW(JJ, ZJ, cJ, eJ) {
      const sJ = [],
        nJ = Math.min(JJ.length, 1e3);
      let WJ = 0;
      for (; nJ > WJ && cJ.remainingNodes > 0; WJ++) try {
        const nJ = WJ in JJ ? JJ[WJ] : void 0;
        if (ac(nJ)) continue;
        sJ.push(qW(nJ, ZJ, cJ, eJ))
      } catch (JJ) {
        sJ.push({
          stringValue: es
        })
      }
      return JJ.length > WJ && sJ.push({
        stringValue: cs
      }), sJ
    }

    function IW(JJ, ZJ, cJ, eJ) {
      const sJ = [];
      for (const nJ in JJ)
        if (gW.call(JJ, nJ)) {
          if (!nJ) {
            null == ZJ || ZJ.debug("Dropping an attribute with an empty key");
            continue
          }
          if (sJ.length >= 1e3 || 0 >= cJ.remainingNodes) {
            null == ZJ || ZJ.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const WJ = JJ[nJ];
            if (Hc(WJ) || Ac(WJ)) continue;
            sJ.push({
              key: ss(nJ),
              value: qW(WJ, ZJ, cJ, eJ)
            })
          } catch (JJ) {
            sJ.push({
              key: ss(nJ),
              value: {
                stringValue: es
              }
            })
          }
        } return sJ
    }

    function wW(JJ, ZJ, cJ) {
      return Is(Is(Is(Is({}, ns({}, JJ.resourceAttributes)), {}, {
        "service.name": JJ.serviceName || "unknown_service"
      }, JJ.environment && {
        "deployment.environment": JJ.environment
      }), JJ.serviceVersion && {
        "service.version": JJ.serviceVersion
      }), {}, {
        "telemetry.sdk.name": ZJ,
        "telemetry.sdk.version": cJ
      })
    }
    const LW = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function AW(JJ, ZJ) {
      const cJ = ns({}, JJ),
        eJ = {};
      for (const sJ of LW)({}).hasOwnProperty.call(cJ, sJ) && (eJ[sJ] = cJ[sJ], delete cJ[sJ]);
      return [...pW(cJ, ZJ), ...pW(eJ, ZJ)]
    }
    const bW = {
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
      EW = {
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
      HW = EW.info;

    function aW(JJ) {
      try {
        return ss(String(JJ))
      } catch (JJ) {
        return es
      }
    }

    function vW(JJ, ZJ, cJ, eJ) {
      const sJ = JJ.level || "info",
        {
          text: nJ,
          number: WJ
        } = EW[sJ] || HW,
        PJ = function() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(JJ) + "000000"
        }(vc(eJ) ? eJ : void 0),
        xJ = {};
      ZJ.distinctId && (xJ.posthogDistinctId = ZJ.distinctId), ZJ.sessionId && (xJ.sessionId = ZJ.sessionId), ZJ.windowId && (xJ["window.id"] = ZJ.windowId), ac(ZJ.sessionStartTimestamp) || (xJ.sessionStartTimestamp = String(ZJ.sessionStartTimestamp)), ac(ZJ.lastActivityTimestamp) || (xJ.lastActivityTimestamp = String(ZJ.lastActivityTimestamp)), ZJ.currentUrl && (xJ["url.full"] = ZJ.currentUrl), ZJ.screenName && (xJ["screen.name"] = ZJ.screenName), ZJ.appState && (xJ["app.state"] = ZJ.appState), ZJ.activeFeatureFlags && ZJ.activeFeatureFlags.length > 0 && (xJ.feature_flags = ZJ.activeFeatureFlags);
      const FJ = Is({}, xJ),
        iJ = JJ.attributes;
      if (iJ) {
        let JJ = [];
        try {
          JJ = Object.keys(iJ)
        } catch (ZJ) {
          JJ = []
        }
        for (const cJ of JJ) {
          let JJ;
          try {
            JJ = iJ[cJ]
          } catch (ZJ) {
            JJ = es
          }
          Object.defineProperty(FJ, cJ, {
            value: JJ,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const hJ = {
        timeUnixNano: PJ,
        observedTimeUnixNano: PJ,
        severityNumber: WJ,
        severityText: nJ,
        body: {
          stringValue: aW(JJ.body)
        },
        attributes: pW(FJ, cJ)
      };
      return JJ.trace_id && (hJ.traceId = JJ.trace_id), JJ.span_id && (hJ.spanId = JJ.span_id), Ac(JJ.trace_flags) || (hJ.flags = JJ.trace_flags), hJ
    }

    function zW(JJ, ZJ, cJ) {
      return wW(JJ, ZJ, cJ)
    }

    function QW(JJ, ZJ, cJ, eJ) {
      return {
        resourceLogs: [{
          resource: {
            attributes: AW(ZJ)
          },
          scopeLogs: [{
            scope: {
              name: cJ,
              version: eJ
            },
            logRecords: JJ
          }]
        }]
      }
    }
    var VW = class {
      constructor(JJ) {
        this._onFire = JJ, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(JJ) {
        this.clear(), this._firesAt = Date.now() + JJ, this._timer = Rs((() => {
          this._timer = void 0, this._onFire()
        }), JJ)
      }
      armNoEarlierThan(JJ) {
        this._timer && Date.now() + JJ <= this._firesAt || this.arm(JJ)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function GW() {
      return .75 + .5 * Math.random()
    }

    function kW(JJ, ZJ, cJ, eJ) {
      const sJ = Math.min(Math.max(0, ZJ - 1), 6),
        nJ = JJ * Math.pow(2, sJ);
      return Math.round((void 0 === eJ ? nJ : Math.min(nJ, Math.max(eJ, JJ))) * cJ)
    }
    var dW = class {
      constructor(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          WJ = arguments.length > 6 ? arguments[6] : void 0;
        var PJ;
        this._instance = JJ, this._config = ZJ, this._logger = cJ, this._getContext = eJ, this._onReady = sJ, this._waitForStoragePersist = nJ, this._scopeName = WJ, this._flushTimer = new VW((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new Ps, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = ZJ.maxBufferSize, this._maxQueueSize = Math.max(null !== (PJ = ZJ.maxQueueSize) && void 0 !== PJ ? PJ : ZJ.maxBufferSize, ZJ.maxBufferSize), this._flushIntervalMs = ZJ.flushIntervalMs, this._maxBatchRecordsPerPost = ZJ.maxBatchRecordsPerPost, this._rateCapWindowMs = ZJ.rateCapWindowMs, this._maxLogsPerInterval = ZJ.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(xc.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(JJ, ZJ) {
        var cJ;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == JJ ? void 0 : JJ.body)) return;
        const eJ = this._runBeforeSend(JJ);
        if (null === eJ) return;
        if (!eJ.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const sJ = {
          record: vW(eJ, null !== (cJ = null == ZJ ? void 0 : ZJ.context) && void 0 !== cJ ? cJ : this._getContext(), this._logger, null == ZJ ? void 0 : ZJ.occurredAtMs)
        };
        this._onReady((() => this._enqueue(sJ)))
      }
      _runBeforeSend(JJ) {
        const ZJ = this._config.beforeSend;
        if (!ZJ) return JJ;
        const cJ = jc(ZJ) ? ZJ : [ZJ];
        let eJ = JJ;
        for (const sJ of cJ) try {
          const JJ = sJ(eJ);
          if (!JJ) return this._logger.info("Log was rejected in beforeSend function"), null;
          eJ = JJ
        } catch (JJ) {
          return this._logger.error("Error in beforeSend function for log:", JJ), null
        }
        return eJ
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const JJ = Date.now(),
          ZJ = JJ - this._intervalWindowStart;
        return this._rateCapWindowMs > ZJ && ZJ >= 0 || (this._intervalWindowStart = JJ, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var JJ = this;
        return yc((function*() {
          if (!JJ._instance.isDisabled) return JJ._flushPromise || (JJ._flushPromise = JJ._flushInner().finally((() => {
            JJ._flushPromise = null
          }))), JJ._flushPromise
        }))()
      }
      _flushInner() {
        var JJ = this;
        return yc((function*() {
          var ZJ;
          JJ._flushTimer.clear();
          let cJ = null !== (ZJ = JJ._instance.getPersistedProperty(xc.LogsQueue)) && void 0 !== ZJ ? ZJ : [];
          if (0 === cJ.length) return;
          const eJ = cJ.length;
          let sJ = 0;
          for (; cJ.length > 0 && eJ > sJ;) {
            var nJ, WJ;
            const ZJ = JJ._queueGeneration;
            JJ._evictedSinceAdvance = 0;
            const eJ = Math.min(cJ.length, JJ._maxBatchRecordsPerPost),
              PJ = cJ.slice(0, eJ),
              xJ = QW(PJ.map((JJ => JJ.record)), JJ._buildResourceAttributes(), null !== (nJ = JJ._scopeName) && void 0 !== nJ ? nJ : JJ._instance.getLibraryId(), JJ._instance.getLibraryVersion()),
              FJ = yield JJ._instance._sendLogsBatch(xJ);
            if (JJ._queueGeneration !== ZJ) return;
            if ("too-large" === FJ.kind && PJ.length > 1) JJ._maxBatchRecordsPerPost = Math.max(1, Math.floor(PJ.length / 2)), JJ._logger.warn(`Logs batch of size ${PJ.length} was too large for the ingestion endpoint, reducing batch size to ${JJ._maxBatchRecordsPerPost}`);
            else {
              if (JJ._retryAfter.record(FJ), JJ._flushTimer.pending && JJ._flushTimer.arm(Math.max(JJ._flushIntervalMs, JJ._retryAfter.remainingMs())), "retry-later" === FJ.kind) throw FJ.error;
              if ("too-large" === FJ.kind ? JJ._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === FJ.kind && JJ._config.maxBatchRecordsPerPost > JJ._maxBatchRecordsPerPost && (JJ._maxBatchRecordsPerPost = Math.min(JJ._config.maxBatchRecordsPerPost, JJ._maxBatchRecordsPerPost + 1)), yield JJ._persistQueueAdvance(PJ.length), cJ = null !== (WJ = JJ._instance.getPersistedProperty(xc.LogsQueue)) && void 0 !== WJ ? WJ : [], sJ += PJ.length, "fatal" === FJ.kind) throw FJ.error
            }
          }
        }))()
      }
      _persistQueueAdvance(JJ) {
        var ZJ = this;
        return yc((function*() {
          var cJ;
          const eJ = Math.max(0, JJ - ZJ._evictedSinceAdvance),
            sJ = null !== (cJ = ZJ._instance.getPersistedProperty(xc.LogsQueue)) && void 0 !== cJ ? cJ : [];
          ZJ._instance.setPersistedProperty(xc.LogsQueue, sJ.slice(eJ)), yield ZJ._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return zW(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(JJ) {
        var ZJ;
        if (this._instance.optedOut) return;
        const cJ = null !== (ZJ = this._instance.getPersistedProperty(xc.LogsQueue)) && void 0 !== ZJ ? ZJ : [];
        this._maxQueueSize > cJ.length || (cJ.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), cJ.push(JJ), this._instance.setPersistedProperty(xc.LogsQueue, cJ), this._maxBufferSize > cJ.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(kW(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const JJ = this._instance.getPersistedProperty(xc.LogsQueue);
        return !!JJ && JJ.length > 0
      }
      shutdown(JJ) {
        var ZJ = this;
        return yc((function*() {
          ZJ._flushTimer.clear();
          const cJ = ZJ.flush().catch((() => {}));
          void 0 !== JJ ? yield Cs(cJ, JJ): yield cJ
        }))()
      }
      flushWithTimeout(JJ) {
        var ZJ = this;
        return yc((function*() {
          const cJ = ZJ.flush();
          yield Cs(cJ, JJ, (() => {
            cJ.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (JJ => {
          this._consecutiveFlushFailures++, this._flushJitter = GW(), this._logger.error("PostHog logs flush failed:", JJ)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const MW = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function YW(JJ) {
      return String(JJ) + "000000"
    }

    function uW(JJ, ZJ, cJ, eJ) {
      let sJ = "";
      return eJ && (sJ = Object.keys(eJ).sort().map((JJ => `${JSON.stringify(JJ)}:${JSON.stringify(eJ[JJ])}`)).join(",")), `${JJ}\0${ZJ}\0${null!=cJ?cJ:""}\0${sJ}`
    }
    var OW = class {
      constructor(JJ, ZJ, cJ) {
        this._instance = JJ, this._config = ZJ, this._logger = cJ, this._series = new Map, this._flushTimer = new VW((() => this.flush().catch((JJ => {
          this._logger.error("Metrics flush failed:", JJ)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new Ps, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: JJ,
          type: "count",
          value: ZJ,
          unit: null == cJ ? void 0 : cJ.unit,
          attributes: null == cJ ? void 0 : cJ.attributes
        })
      }
      gauge(JJ, ZJ, cJ) {
        this._capture({
          name: JJ,
          type: "gauge",
          value: ZJ,
          unit: null == cJ ? void 0 : cJ.unit,
          attributes: null == cJ ? void 0 : cJ.attributes
        })
      }
      histogram(JJ, ZJ, cJ) {
        this._capture({
          name: JJ,
          type: "histogram",
          value: ZJ,
          unit: null == cJ ? void 0 : cJ.unit,
          attributes: null == cJ ? void 0 : cJ.attributes
        })
      }
      flush() {
        var JJ = this;
        const ZJ = this._flushPromise,
          cJ = function() {
            var cJ = yc((function*() {
              ZJ && (yield ZJ.catch((() => {}))), yield JJ._doFlush()
            }));
            return function() {
              return cJ.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === cJ && (this._flushPromise = null)
          }));
        return this._flushPromise = cJ, cJ
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const JJ = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(JJ)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(JJ) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const ZJ = this._runBeforeSend(JJ);
        if (null === ZJ) return;
        if (!ZJ.name || "string" != typeof ZJ.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof ZJ.value || !Number.isFinite(ZJ.value)) return void this._logger.warn(`Dropping metric '${ZJ.name}': value must be a finite number`);
        if ("count" === ZJ.type && 0 > ZJ.value) return void this._logger.warn(`Dropping count '${ZJ.name}': counters are monotonic, value must be >= 0`);
        let cJ, eJ;
        try {
          cJ = ZJ.attributes ? Is({}, ZJ.attributes) : void 0, eJ = uW(ZJ.type, ZJ.name, ZJ.unit, cJ)
        } catch (JJ) {
          return void this._logger.warn(`Dropping metric '${ZJ.name}': attributes could not be serialized`, JJ)
        }
        let sJ = this._series.get(eJ);
        if (!sJ) {
          if (!this._admitNewSeries()) return;
          sJ = {
            name: ZJ.name,
            type: ZJ.type,
            unit: ZJ.unit,
            attributes: cJ,
            windowStartMs: Date.now()
          }, this._series.set(eJ, sJ)
        }
        const nJ = this._typeByName.get(ZJ.name);
        void 0 === nJ ? this._typeByName.set(ZJ.name, ZJ.type) : nJ === ZJ.type || this._typeCollisionWarned.has(ZJ.name) || (this._typeCollisionWarned.add(ZJ.name), this._logger.warn(`Metric name '${ZJ.name}' is already used as a ${nJ}; recording it as a ${ZJ.type} too will blend both series in charts. Use a distinct name.`)), this._fold(sJ, ZJ.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(JJ, ZJ) {
        switch (JJ.type) {
          case "count":
            var cJ;
            JJ.total = (null !== (cJ = JJ.total) && void 0 !== cJ ? cJ : 0) + ZJ;
            break;
          case "gauge":
            JJ.last = ZJ;
            break;
          case "histogram": {
            JJ.hist || (JJ.hist = {
              count: 0,
              sum: 0,
              min: ZJ,
              max: ZJ,
              bucketCounts: new Array(MW.length + 1).fill(0)
            });
            const cJ = JJ.hist;
            cJ.count += 1, cJ.sum += ZJ, cJ.min = Math.min(cJ.min, ZJ), cJ.max = Math.max(cJ.max, ZJ), cJ.bucketCounts[function(JJ, ZJ) {
              for (let cJ = 0; ZJ.length > cJ; cJ++)
                if (ZJ[cJ] >= JJ) return cJ;
              return ZJ.length
            }(ZJ, MW)] += 1;
            break
          }
        }
      }
      _runBeforeSend(JJ) {
        const ZJ = this._config.beforeSend;
        if (!ZJ) return JJ;
        const cJ = jc(ZJ) ? ZJ : [ZJ];
        let eJ = JJ;
        for (const sJ of cJ) try {
          const JJ = sJ(eJ);
          if (!JJ) return this._logger.info("Metric was rejected in beforeSend function"), null;
          eJ = JJ
        } catch (JJ) {
          return this._logger.error("Error in beforeSend function for metric:", JJ), null
        }
        return eJ
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(kW(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var JJ = this;
        return yc((function*() {
          if (JJ._flushTimer.clear(), 0 === JJ._series.size) return;
          const ZJ = JJ._series;
          JJ._series = new Map, JJ._seriesCapWarned = !1, JJ._typeByName = new Map, JJ._typeCollisionWarned = new Set;
          const cJ = JJ._generation,
            eJ = yield JJ._instance._sendMetricsBatch(JJ._buildPayload(ZJ));
          if (cJ === JJ._generation) switch (JJ._retryAfter.record(eJ), "retry-later" === eJ.kind ? (JJ._consecutiveFlushFailures++, JJ._flushJitter = GW()) : (JJ._consecutiveFlushFailures = 0, JJ._flushJitter = 1), JJ._flushTimer.pending && JJ._flushTimer.arm(JJ._nextFlushDelay()), eJ.kind) {
            case "ok":
              return;
            case "retry-later":
              return JJ._mergeWindowBack(ZJ), void JJ._flushTimer.armNoEarlierThan(JJ._nextFlushDelay());
            case "too-large":
              return void JJ._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void JJ._logger.error("Failed to send metrics batch:", eJ.error)
          }
        }))()
      }
      _buildPayload(JJ) {
        return ZJ = this._buildMetrics(JJ), cJ = function(JJ, ZJ, cJ) {
          return wW(JJ, ZJ, cJ)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), eJ = this._instance.getLibraryId(), sJ = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: AW(cJ)
            },
            scopeMetrics: [{
              scope: {
                name: eJ,
                version: sJ
              },
              metrics: ZJ
            }]
          }]
        };
        var ZJ, cJ, eJ, sJ
      }
      _buildMetrics(JJ) {
        const ZJ = YW(Date.now()),
          cJ = new Map;
        for (const WJ of JJ.values()) {
          var eJ;
          const JJ = uW(WJ.type, WJ.name, WJ.unit, void 0);
          let PJ = cJ.get(JJ);
          PJ || (PJ = Is({
            name: WJ.name
          }, WJ.unit && {
            unit: WJ.unit
          }), "count" === WJ.type ? PJ.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === WJ.type ? PJ.gauge = {
            dataPoints: []
          } : PJ.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, cJ.set(JJ, PJ));
          const xJ = pW(null !== (eJ = WJ.attributes) && void 0 !== eJ ? eJ : {}, this._logger),
            FJ = YW(WJ.windowStartMs);
          if ("count" === WJ.type) {
            var sJ;
            const JJ = {
              attributes: xJ,
              startTimeUnixNano: FJ,
              timeUnixNano: ZJ,
              asDouble: null !== (sJ = WJ.total) && void 0 !== sJ ? sJ : 0
            };
            PJ.sum.dataPoints.push(JJ)
          } else if ("gauge" === WJ.type) {
            var nJ;
            const JJ = {
              attributes: xJ,
              timeUnixNano: ZJ,
              asDouble: null !== (nJ = WJ.last) && void 0 !== nJ ? nJ : 0
            };
            PJ.gauge.dataPoints.push(JJ)
          } else WJ.hist && PJ.histogram.dataPoints.push({
            attributes: xJ,
            startTimeUnixNano: FJ,
            timeUnixNano: ZJ,
            count: WJ.hist.count,
            sum: WJ.hist.sum,
            min: WJ.hist.min,
            max: WJ.hist.max,
            bucketCounts: WJ.hist.bucketCounts,
            explicitBounds: MW
          })
        }
        return Array.from(cJ.values())
      }
      _mergeWindowBack(JJ) {
        for (const [eJ, sJ] of JJ) {
          const JJ = this._series.get(eJ);
          if (JJ) switch (JJ.windowStartMs = Math.min(JJ.windowStartMs, sJ.windowStartMs), JJ.type) {
            case "count":
              var ZJ, cJ;
              JJ.total = (null !== (ZJ = JJ.total) && void 0 !== ZJ ? ZJ : 0) + (null !== (cJ = sJ.total) && void 0 !== cJ ? cJ : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (sJ.hist)
                if (JJ.hist) {
                  JJ.hist.count += sJ.hist.count, JJ.hist.sum += sJ.hist.sum, JJ.hist.min = Math.min(JJ.hist.min, sJ.hist.min), JJ.hist.max = Math.max(JJ.hist.max, sJ.hist.max);
                  for (let ZJ = 0; JJ.hist.bucketCounts.length > ZJ; ZJ++) JJ.hist.bucketCounts[ZJ] += sJ.hist.bucketCounts[ZJ]
                } else JJ.hist = sJ.hist
          } else this._admitNewSeries() && this._series.set(eJ, sJ)
        }
      }
    };
    const KW = function(JJ) {
        let {
          debugEnabled: ZJ
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const cJ = {
          _log(cJ) {
            let eJ;
            try {
              eJ = typeof window > "u" ? void 0 : window
            } catch (JJ) {
              return
            }
            for (var nJ = arguments.length, WJ = new Array(nJ > 1 ? nJ - 1 : 0), PJ = 1; PJ < nJ; PJ++) WJ[PJ - 1] = arguments[PJ];
            eJ && (sJ.DEBUG || eJ.POSTHOG_DEBUG || ZJ) && !Ac(eJ.console) && eJ.console && ("__rrweb_original__" in eJ.console[cJ] ? eJ.console[cJ].__rrweb_original__ : eJ.console[cJ])(JJ, ...WJ)
          },
          debug() {
            for (var JJ = arguments.length, ZJ = new Array(JJ), eJ = 0; eJ < JJ; eJ++) ZJ[eJ] = arguments[eJ];
            cJ._log("debug", ...ZJ)
          },
          info() {
            for (var JJ = arguments.length, ZJ = new Array(JJ), eJ = 0; eJ < JJ; eJ++) ZJ[eJ] = arguments[eJ];
            cJ._log("log", ...ZJ)
          },
          warn() {
            for (var JJ = arguments.length, ZJ = new Array(JJ), eJ = 0; eJ < JJ; eJ++) ZJ[eJ] = arguments[eJ];
            cJ._log("warn", ...ZJ)
          },
          error() {
            for (var JJ = arguments.length, ZJ = new Array(JJ), eJ = 0; eJ < JJ; eJ++) ZJ[eJ] = arguments[eJ];
            cJ._log("error", ...ZJ)
          },
          critical() {
            for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
            console.error(JJ, ...cJ)
          },
          uninitializedWarning(JJ) {
            cJ.error(`You must initialize PostHog before calling ${JJ}`)
          },
          createLogger: (ZJ, cJ) => KW(`${JJ} ${ZJ}`, cJ)
        };
        return cJ
      },
      lW = KW("[PostHog.js]"),
      NW = lW.createLogger;

    function yW(JJ, ZJ) {
      jc(JJ) && JJ.forEach(ZJ)
    }

    function DW(JJ, ZJ) {
      if (!ac(JJ))
        if (jc(JJ)) JJ.forEach(ZJ);
        else if ((JJ => JJ instanceof FormData)(JJ)) JJ.forEach(((JJ, cJ) => ZJ(JJ, cJ)));
      else
        for (const cJ in JJ) pc.call(JJ, cJ) && ZJ(JJ[cJ], cJ)
    }
    const BW = function(JJ) {
      for (var ZJ = arguments.length, cJ = new Array(ZJ > 1 ? ZJ - 1 : 0), eJ = 1; eJ < ZJ; eJ++) cJ[eJ - 1] = arguments[eJ];
      for (const sJ of cJ)
        for (const ZJ in sJ) void 0 !== sJ[ZJ] && (JJ[ZJ] = sJ[ZJ]);
      return JJ
    };

    function rW(JJ) {
      const ZJ = Object.keys(JJ);
      let cJ = ZJ.length;
      const eJ = new Array(cJ);
      for (; cJ--;) eJ[cJ] = [ZJ[cJ], JJ[ZJ[cJ]]];
      return eJ
    }
    const mW = function(JJ) {
        return function() {
          try {
            for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
            return JJ.apply(this, cJ)
          } catch (JJ) {
            lW.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), lW.critical(JJ)
          }
        }
      },
      fW = function(JJ) {
        const ZJ = {};
        return DW(JJ, (function(JJ, cJ) {
          (bc(JJ) && JJ.length > 0 || vc(JJ)) && (ZJ[cJ] = JJ)
        })), ZJ
      };

    function XW(JJ) {
      const ZJ = Is({}, JJ);
      for (const cJ of ["name", "message", "stack", "cause", "errors"]) try {
        cJ in JJ && (ZJ[cJ] = JJ[cJ])
      } catch (JJ) {}
      return ZJ
    }
    const UW = ["herokuapp.com", "vercel.app", "netlify.app"];

    function TW(JJ) {
      const ZJ = null == JJ ? void 0 : JJ.hostname;
      if (!bc(ZJ)) return !1;
      const cJ = ZJ.split(".").slice(-2).join(".");
      for (const eJ of UW)
        if (cJ === eJ) return !1;
      return !0
    }

    function oW(JJ, ZJ, cJ, eJ) {
      const {
        capture: sJ = !1,
        passive: nJ = !0
      } = null != eJ ? eJ : {};
      null == JJ || JJ.addEventListener(ZJ, cJ, {
        capture: sJ,
        passive: nJ
      })
    }

    function JP(JJ) {
      return "ph_toolbar_internal" === JJ.name
    }
    const ZP = JJ => {
      if (oZ) {
        try {
          const ZJ = JJ + "=",
            cJ = oZ.cookie.split(";").filter((JJ => JJ.length));
          for (let JJ = 0; cJ.length > JJ; JJ++) {
            let eJ = cJ[JJ];
            for (;
              " " == eJ.charAt(0);) eJ = eJ.substring(1, eJ.length);
            if (0 === eJ.indexOf(ZJ)) return decodeURIComponent(eJ.substring(ZJ.length, eJ.length))
          }
        } catch (JJ) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(JJ) {
      return 0 > JJ ? Math.ceil(JJ) : Math.floor(JJ)
    }), Number.isInteger || (Number.isInteger = function(JJ) {
      return vc(JJ) && isFinite(JJ) && Math.floor(JJ) === JJ
    });
    var cP = class JJ {
        constructor(JJ) {
          if (this.bytes = JJ, 16 !== JJ.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(ZJ, cJ, eJ, sJ) {
          if (!Number.isInteger(ZJ) || !Number.isInteger(cJ) || !Number.isInteger(eJ) || !Number.isInteger(sJ) || 0 > ZJ || 0 > cJ || 0 > eJ || 0 > sJ || ZJ > 0xffffffffffff || cJ > 4095 || eJ > 1073741823 || sJ > 4294967295) throw new RangeError("invalid field value");
          const nJ = new Uint8Array(16);
          return nJ[0] = ZJ / Math.pow(2, 40), nJ[1] = ZJ / Math.pow(2, 32), nJ[2] = ZJ / Math.pow(2, 24), nJ[3] = ZJ / Math.pow(2, 16), nJ[4] = ZJ / 256, nJ[5] = ZJ, nJ[6] = 112 | cJ >>> 8, nJ[7] = cJ, nJ[8] = 128 | eJ >>> 24, nJ[9] = eJ >>> 16, nJ[10] = eJ >>> 8, nJ[11] = eJ, nJ[12] = sJ >>> 24, nJ[13] = sJ >>> 16, nJ[14] = sJ >>> 8, nJ[15] = sJ, new JJ(nJ)
        }
        toString() {
          let JJ = "";
          for (let ZJ = 0; this.bytes.length > ZJ; ZJ++) JJ = JJ + (this.bytes[ZJ] >>> 4).toString(16) + (15 & this.bytes[ZJ]).toString(16), 3 !== ZJ && 5 !== ZJ && 7 !== ZJ && 9 !== ZJ || (JJ += "-");
          if (36 !== JJ.length) throw new Error("Invalid UUIDv7 was generated");
          return JJ
        }
        clone() {
          return new JJ(this.bytes.slice(0))
        }
        equals(JJ) {
          return 0 === this.compareTo(JJ)
        }
        compareTo(JJ) {
          for (let ZJ = 0; 16 > ZJ; ZJ++) {
            const cJ = this.bytes[ZJ] - JJ.bytes[ZJ];
            if (0 !== cJ) return Math.sign(cJ)
          }
          return 0
        }
      },
      eP = class {
        generate() {
          const JJ = this.generateOrAbort();
          if (!Ac(JJ)) return JJ;
          {
            this._timestamp = 0;
            const JJ = this.generateOrAbort();
            if (Ac(JJ)) throw new Error("Could not generate UUID after timestamp reset");
            return JJ
          }
        }
        generateOrAbort() {
          const JJ = (() => {
            const JJ = Date.now();
            return vc(JJ) && isFinite(JJ) ? Math.min(Math.max(Math.floor(JJ), 0), 0xffffffffffff) : 0
          })();
          if (JJ > this._timestamp) this._timestamp = JJ, this._resetCounter();
          else {
            if (this._timestamp >= JJ + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return cP.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new nP
        }
      };
    let sP = JJ => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let ZJ = 0; JJ.length > ZJ; ZJ++) JJ[ZJ] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return JJ
    };
    XZ && !Ac(XZ.crypto) && crypto.getRandomValues && (sP = JJ => crypto.getRandomValues(JJ));
    var nP = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (sP(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let WP;
    const PP = () => xP().toString(),
      xP = () => (WP || (WP = new eP)).generate();
    let FP = "";
    const iP = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let hP = null;
    const SP = {
      _is_supported() {
        if (!Hc(hP)) return hP;
        if (hP = !1, oZ) try {
          const JJ = `__ph_cookie_support_${PP()}`;
          SP._set(JJ, "xyz"), hP = '"xyz"' === ZP(JJ), SP._remove(JJ)
        } catch (eJ) {
          hP = !1
        }
        return hP
      },
      _error(JJ) {
        lW.error("cookieStore error: " + JJ)
      },
      _get: ZP,
      _parse(JJ) {
        let ZJ;
        try {
          ZJ = JSON.parse(SP._get(JJ)) || {}
        } catch (JJ) {}
        return ZJ
      },
      _set(JJ, ZJ, cJ, eJ, sJ) {
        if (!oZ) return !1;
        try {
          let nJ = "",
            WJ = "";
          const PJ = function(JJ, ZJ) {
            if (ZJ) {
              let ZJ = function(JJ) {
                let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oZ;
                if (FP) return FP;
                if (!ZJ) return "";
                if (["localhost", "127.0.0.1"].includes(JJ)) return "";
                const cJ = JJ.split(".");
                let eJ = Math.min(cJ.length, 8);
                const sJ = "dmn_chk_" + PP();
                for (; !FP && eJ--;) {
                  const JJ = cJ.slice(eJ).join("."),
                    nJ = sJ + "=1;domain=." + JJ + ";path=/";
                  ZJ.cookie = nJ + ";max-age=3", ZJ.cookie.includes(sJ) && (ZJ.cookie = nJ + ";max-age=0", FP = JJ)
                }
                return FP
              }(JJ);
              if (!ZJ) {
                const cJ = (JJ => {
                  const ZJ = JJ.match(iP);
                  return ZJ ? ZJ[0] : ""
                })(JJ);
                cJ !== ZJ && lW.info("Warning: cookie subdomain discovery mismatch", cJ, ZJ), ZJ = cJ
              }
              return ZJ ? "; domain=." + ZJ : ""
            }
            return ""
          }(oZ.location.hostname, eJ);
          if (cJ) {
            const JJ = new Date;
            JJ.setTime(JJ.getTime() + 864e5 * cJ), nJ = "; expires=" + JJ.toUTCString()
          }
          sJ && (WJ = "; secure");
          const xJ = JJ + "=" + encodeURIComponent(JSON.stringify(ZJ)) + nJ + "; SameSite=Lax; path=/" + PJ + WJ;
          return xJ.length > 3686.4 && lW.warn("cookieStore warning: large cookie, len=" + xJ.length), oZ.cookie = xJ, !0
        } catch (JJ) {
          return !1
        }
      },
      _remove(JJ, ZJ) {
        if ((null == oZ ? void 0 : oZ.cookie) && (!ZJ || !Hc(ZP(JJ)))) try {
          SP._set(JJ, "", -1, ZJ)
        } catch (JJ) {
          return
        }
      }
    };
    let RP = null;
    const CP = {
        _is_supported() {
          if (!Hc(RP)) return RP;
          let JJ = !0;
          if (Ac(XZ)) JJ = !1;
          else try {
            const ZJ = "__mplssupport__";
            CP._set(ZJ, "xyz"), '"xyz"' !== CP._get(ZJ) && (JJ = !1), CP._remove(ZJ)
          } catch (sJ) {
            JJ = !1
          }
          return JJ || lW.error("localStorage unsupported; falling back to cookie store"), RP = JJ, JJ
        },
        _error(JJ) {
          lW.error("localStorage error: " + JJ)
        },
        _get(JJ) {
          try {
            return null == XZ ? void 0 : XZ.localStorage.getItem(JJ)
          } catch (JJ) {
            CP._error(JJ)
          }
          return null
        },
        _parse(JJ) {
          try {
            return JSON.parse(CP._get(JJ)) || {}
          } catch (JJ) {}
          return null
        },
        _set(JJ, ZJ) {
          try {
            return null == XZ || XZ.localStorage.setItem(JJ, JSON.stringify(ZJ)), !0
          } catch (JJ) {
            CP._error(JJ)
          }
          return !1
        },
        _remove(JJ) {
          try {
            null == XZ || XZ.localStorage.removeItem(JJ)
          } catch (JJ) {
            CP._error(JJ)
          }
        }
      },
      tP = [tJ, PJ, RJ, xJ, qJ, hJ, iJ, FJ, gJ],
      gP = [bJ, AJ, TJ, oJ, bZ, AZ, zJ, qZ],
      pP = JJ => JJ + "_cpm",
      qP = ["__proto__", "constructor", "prototype"],
      jP = JJ => {
        if (!wc(JJ)) return {};
        const ZJ = {};
        return Object.keys(JJ).forEach((cJ => {
          -1 === qP.indexOf(cJ) && (ZJ[cJ] = JJ[cJ])
        })), ZJ
      },
      IP = function(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const cJ = {};
        return [...gP, ...ZJ].forEach((ZJ => {
          const eJ = JJ[ZJ];
          Ac(eJ) || Hc(eJ) || "" === eJ || (cJ[ZJ] = eJ)
        })), cJ
      },
      wP = JJ => {
        let ZJ = 5381,
          cJ = 2166136261;
        for (let eJ = 0; JJ.length > eJ; eJ++) {
          const sJ = JJ.charCodeAt(eJ);
          ZJ = 33 * ZJ ^ sJ, cJ = Math.imul(cJ ^ sJ, 16777619)
        }
        return JJ.length.toString(36) + "." + (ZJ >>> 0).toString(36) + "." + (cJ >>> 0).toString(36)
      },
      LP = (JJ, ZJ) => ({
        p: ZJ,
        f: wP(JSON.stringify(JJ))
      }),
      AP = (JJ, ZJ) => {
        if (!ZJ) return {
          properties: [],
          isValid: !1
        };
        try {
          const cJ = SP._parse(pP(JJ)),
            eJ = (null == cJ ? void 0 : cJ.f) === wP(ZJ) && jc(cJ.p);
          return {
            properties: eJ ? cJ.p : [],
            isValid: eJ
          }
        } catch (JJ) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      bP = (JJ, ZJ) => ZJ + "|" + (SP._get(pP(JJ)) || ""),
      EP = {},
      HP = {
        _is_supported: () => !0,
        _error(JJ) {
          lW.error("memoryStorage error: " + JJ)
        },
        _get: JJ => JJ in EP ? EP[JJ] : null,
        _parse: JJ => JJ in EP ? EP[JJ] : null,
        _set: (JJ, ZJ) => (EP[JJ] = ZJ, !0),
        _remove(JJ) {
          delete EP[JJ]
        }
      };
    let aP = null;
    const vP = {
      _is_supported() {
        if (!Hc(aP)) return aP;
        if (aP = !0, Ac(XZ)) aP = !1;
        else try {
          const JJ = "__support__";
          vP._set(JJ, "xyz"), '"xyz"' !== vP._get(JJ) && (aP = !1), vP._remove(JJ)
        } catch (eJ) {
          aP = !1
        }
        return aP
      },
      _error(JJ) {
        lW.error("sessionStorage error: ", JJ)
      },
      _get(JJ) {
        try {
          return null == XZ ? void 0 : XZ.sessionStorage.getItem(JJ)
        } catch (JJ) {
          vP._error(JJ)
        }
        return null
      },
      _parse(JJ) {
        try {
          return JSON.parse(vP._get(JJ)) || null
        } catch (JJ) {}
        return null
      },
      _set(JJ, ZJ) {
        try {
          return null == XZ || XZ.sessionStorage.setItem(JJ, JSON.stringify(ZJ)), !0
        } catch (JJ) {
          vP._error(JJ)
        }
        return !1
      },
      _remove(JJ) {
        try {
          null == XZ || XZ.sessionStorage.removeItem(JJ)
        } catch (JJ) {
          vP._error(JJ)
        }
      }
    };
    var zP = class {
      constructor(JJ) {
        this._instance = JJ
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
      optInOut(JJ) {
        this.Nt._set(this._storageKey, JJ ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.Nt._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: JJ,
          opt_out_capturing_cookie_prefix: ZJ,
          consent_persistence_name: cJ
        } = this._instance.config;
        return cJ || (ZJ ? ZJ + JJ : "__ph_opt_in_out_" + JJ)
      }
      get _storedConsent() {
        const JJ = this.Nt._get(this._storageKey);
        return Kc(JJ) ? 1 : Sc(lc, JJ) ? 0 : -1
      }
      get Nt() {
        const JJ = this._config.opt_out_capturing_persistence_type,
          ZJ = "localStorage" === JJ ? CP : SP,
          cJ = ZJ._is_supported() ? ZJ : HP;
        if (!this._persistentStore || this._persistentStore !== cJ) {
          this._persistentStore = cJ;
          const ZJ = "localStorage" === JJ ? SP : CP;
          ZJ._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(Kc(ZJ._get(this._storageKey))), ZJ._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == TZ ? void 0 : TZ.doNotTrack, null == TZ ? void 0 : TZ.msDoNotTrack, Pc.doNotTrack, null == TZ ? void 0 : TZ.globalPrivacyControl].some((JJ => Kc(JJ)))
      }
    };

    function QP(JJ, ZJ) {
      var cJ;
      const eJ = null == JJ || null === (cJ = JJ.config) || void 0 === cJ ? void 0 : cJ.get_current_url;
      if (!Ic(eJ)) return ZJ;
      try {
        const JJ = eJ(ZJ);
        return bc(JJ) && JJ ? JJ : ZJ
      } catch (JJ) {
        return lW.error("Error in get_current_url, falling back to window.location.href", JJ), ZJ
      }
    }

    function VP(JJ) {
      var ZJ;
      return JJ instanceof Element && ("__POSTHOG_TOOLBAR__" === JJ.id || !!(null === (ZJ = JJ.closest) || void 0 === ZJ ? void 0 : ZJ.call(JJ, ".toolbar-global-fade-container")))
    }

    function GP(JJ) {
      return !!JJ && 1 === JJ.nodeType
    }

    function kP(JJ, ZJ) {
      return !!JJ && !!JJ.tagName && JJ.tagName.toLowerCase() === ZJ.toLowerCase()
    }

    function dP(JJ) {
      return !!JJ && 3 === JJ.nodeType
    }

    function MP(JJ) {
      return !!JJ && 11 === JJ.nodeType && GP(JJ.host)
    }

    function YP(JJ) {
      return JJ ? Rc(JJ).split(/\s+/) : []
    }

    function uP(JJ, ZJ) {
      const cJ = function(JJ) {
        var ZJ;
        const cJ = null == XZ || null === (ZJ = XZ.location) || void 0 === ZJ ? void 0 : ZJ.href;
        return Ac(cJ) ? void 0 : QP(JJ, cJ)
      }(ZJ);
      return !!(cJ && JJ && JJ.some((JJ => cJ.match(JJ))))
    }

    function OP(JJ) {
      let ZJ = "";
      switch (typeof JJ.className) {
        case "string":
          ZJ = JJ.className;
          break;
        case "object":
          ZJ = (JJ.className && "baseVal" in JJ.className ? JJ.className.baseVal : null) || JJ.getAttribute("class") || "";
          break;
        default:
          ZJ = ""
      }
      return YP(ZJ)
    }

    function KP(JJ) {
      return ac(JJ) ? null : Rc(JJ).split(/(\s+)/).filter((JJ => px(JJ))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function lP(JJ) {
      let ZJ = "";
      return xx(JJ) && !Fx(JJ) && JJ.childNodes && JJ.childNodes.length && DW(JJ.childNodes, (function(JJ) {
        var cJ;
        dP(JJ) && JJ.textContent && (ZJ += null !== (cJ = KP(JJ.textContent)) && void 0 !== cJ ? cJ : "")
      })), Rc(ZJ)
    }

    function NP(JJ) {
      var ZJ;
      return Ac(JJ.target) ? JJ.srcElement || null : (null === (ZJ = JJ.target) || void 0 === ZJ ? void 0 : ZJ.shadowRoot) ? JJ.composedPath()[0] || null : JJ.target || null
    }
    const yP = ["a", "button", "form", "input", "select", "textarea", "label"];

    function DP(JJ, ZJ) {
      const cJ = JJ.matches || JJ.matchesSelector || JJ.msMatchesSelector || JJ.mozMatchesSelector || JJ.webkitMatchesSelector || JJ.oMatchesSelector;
      try {
        return !!cJ && cJ.call(JJ, ZJ)
      } catch (JJ) {
        return !1
      }
    }

    function BP(JJ, ZJ) {
      if (Ac(ZJ)) return !0;
      for (const cJ of JJ)
        if (ZJ.some((JJ => DP(cJ, JJ)))) return !0;
      return !1
    }

    function rP(JJ) {
      const ZJ = JJ.parentNode;
      return !(!ZJ || !GP(ZJ)) && ZJ
    }
    const mP = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      fP = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      XP = [...fP, "+", "-", "\u2212", "\u2013"],
      UP = XP.length + 10,
      TP = ["button", "a", "input", "select", "textarea", "label"],
      oP = ["button", "link", "tab", "menuitem", "option"],
      Jx = (JJ, ZJ) => /[a-z0-9]/i.test(ZJ) ? Sc(XP, ZJ) ? new RegExp(`\\b${ZJ}\\b`).test(JJ) : JJ.includes(ZJ) : JJ === ZJ,
      Zx = JJ => Sc(TP, JJ.tagName.toLowerCase()) || Sc(oP, (JJ.getAttribute("role") || "").toLowerCase());

    function cx(JJ) {
      let ZJ = "",
        cJ = "";
      const eJ = JJ => {
        GP(JJ) && xx(JJ) && !Fx(JJ) && (ZJ += ` ${lP(JJ)}`, cJ = cJ || JJ.getAttribute("aria-label") || "", DW(JJ.childNodes, eJ))
      };
      eJ(JJ), ZJ = Rc(ZJ.replace(/\s+/g, " "));
      const sJ = (px(ZJ) ? ZJ : "").toLowerCase(),
        nJ = JJ.getAttribute("aria-label") || (sJ ? "" : cJ);
      return {
        safeText: sJ,
        ariaLabel: Rc(nJ).toLowerCase()
      }
    }
    const ex = [".ph-no-rageclick", ".ph-no-capture"],
      sx = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function nx(JJ, ZJ) {
      if (!XZ || Wx(JJ)) return !1;
      let cJ, eJ, sJ;
      var nJ, WJ;
      if (Qc(ZJ) ? (cJ = !!ZJ && ex, eJ = void 0, sJ = !1) : (cJ = null !== (nJ = null == ZJ ? void 0 : ZJ.css_selector_ignorelist) && void 0 !== nJ ? nJ : ex, eJ = null == ZJ ? void 0 : ZJ.content_ignorelist, sJ = null !== (WJ = null == ZJ ? void 0 : ZJ.ignore_text_selection) && void 0 !== WJ && WJ), !1 === cJ) return !1;
      if (sJ && function(JJ) {
          return !(!JJ || !GP(JJ)) && (!!kP(JJ, "textarea") || (kP(JJ, "input") ? Sc(sx, (JJ.getAttribute("type") || "").toLowerCase()) : function(JJ) {
            var ZJ;
            if (JJ.isContentEditable) return !0;
            const cJ = null === (ZJ = JJ.getAttribute) || void 0 === ZJ ? void 0 : ZJ.call(JJ, "contenteditable");
            return "true" === cJ || "" === cJ
          }(JJ)))
        }(JJ)) return !1;
      const {
        targetElementList: PJ
      } = Px(JJ, !1);
      return !(eJ && function(JJ, ZJ) {
        let cJ, {
          safeText: eJ,
          ariaLabel: sJ
        } = ZJ;
        if (!0 === JJ) cJ = fP;
        else {
          if (!jc(JJ)) return !1;
          if (JJ.length > UP) return lW.error(`[PostHog] content_ignorelist array cannot exceed ${UP} items. Use css_selector_ignorelist for more complex matching.`), !1;
          cJ = JJ.map((JJ => JJ.toLowerCase()))
        }
        return cJ.some((JJ => Jx(eJ, JJ) || Jx(sJ, JJ)))
      }(eJ, function(JJ, ZJ) {
        for (const cJ of ZJ)
          if (Zx(cJ)) return cx(cJ);
        for (const cJ of ZJ) {
          try {
            if ("pointer" !== (null == XZ ? void 0 : XZ.getComputedStyle(cJ).getPropertyValue("cursor"))) break
          } catch (JJ) {
            break
          }
          const ZJ = cx(cJ);
          if (ZJ.safeText || ZJ.ariaLabel) return ZJ
        }
        return cx(JJ)
      }(JJ, PJ)) || BP(PJ, cJ))
    }
    const Wx = JJ => !JJ || kP(JJ, "html") || !GP(JJ),
      Px = (JJ, ZJ) => {
        if (!XZ || Wx(JJ)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let cJ = !1;
        const eJ = [JJ];
        let sJ = JJ;
        for (; sJ.parentNode && !kP(sJ, "body");) {
          if (MP(sJ.parentNode)) {
            eJ.push(sJ.parentNode.host), sJ = sJ.parentNode.host;
            continue
          }
          const nJ = rP(sJ);
          if (!nJ) break;
          if (ZJ || yP.indexOf(nJ.tagName.toLowerCase()) > -1) cJ = !0;
          else try {
            const JJ = XZ.getComputedStyle(nJ);
            JJ && "pointer" === JJ.getPropertyValue("cursor") && (cJ = !0)
          } catch (JJ) {}
          eJ.push(nJ), sJ = nJ
        }
        return {
          parentIsUsefulElement: cJ,
          targetElementList: eJ
        }
      };

    function xx(JJ) {
      const ZJ = new Set;
      let cJ = 0;
      for (let nJ = JJ; nJ.parentNode && !kP(nJ, "body"); nJ = nJ.parentNode) {
        if (cJ++ >= 1e3 || ZJ.has(nJ)) return !1;
        ZJ.add(nJ);
        const JJ = OP(nJ);
        if (Sc(JJ, "ph-sensitive") || Sc(JJ, "ph-no-capture")) return !1
      }
      if (Sc(OP(JJ), "ph-include")) return !0;
      const eJ = JJ.type || "";
      if (bc(eJ)) switch (eJ.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const sJ = JJ.name || JJ.id || "";
      return !bc(sJ) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(sJ.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function Fx(JJ) {
      return !!(kP(JJ, "input") && !["button", "checkbox", "submit", "reset"].includes(JJ.type) || kP(JJ, "select") || kP(JJ, "textarea") || "true" === JJ.getAttribute("contenteditable"))
    }
    const ix = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      hx = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      Sx = [16, 15, 14, 13],
      Rx = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      Cx = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      tx = /[0-9A-Za-z_]/;

    function gx(JJ) {
      let ZJ = 0,
        cJ = !1;
      for (let eJ = JJ.length - 1; eJ >= 0; eJ--) {
        let sJ = JJ.charCodeAt(eJ) - 48;
        cJ && (sJ *= 2, sJ > 9 && (sJ -= 9)), ZJ += sJ, cJ = !cJ
      }
      return ZJ % 10 == 0
    }

    function px(JJ) {
      let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (ac(JJ)) return !1;
      if (bc(JJ)) {
        if (JJ = Rc(JJ), ZJ ? ix.test((JJ || "").replace(/[- ]/g, "")) : function(JJ) {
            let ZJ;
            for (hx.lastIndex = 0; ZJ = hx.exec(JJ);) {
              const JJ = ZJ[2];
              if (!JJ) continue;
              const cJ = JJ.replace(/[- ]/g, "");
              for (let ZJ = 0; cJ.length > ZJ; ZJ++)
                for (const JJ of Sx) {
                  const eJ = ZJ + JJ;
                  if (cJ.length >= eJ) {
                    const JJ = cJ.slice(ZJ, eJ);
                    if (ix.test(JJ) && gx(JJ)) return !0
                  }
                }
            }
            return !1
          }(JJ)) return !1;
        if (ZJ ? Rx.test(JJ) : function(JJ) {
            let ZJ;
            for (Cx.lastIndex = 0; ZJ = Cx.exec(JJ);) {
              const JJ = ZJ[1],
                cJ = ZJ[3];
              if (!(JJ && cJ && tx.test(JJ) && tx.test(cJ))) return !0
            }
            return !1
          }(JJ)) return !1
      }
      return !0
    }

    function qx(JJ) {
      let ZJ = lP(JJ);
      return ZJ = `${ZJ} ${jx(JJ)}`.trim(), px(ZJ) ? ZJ : ""
    }

    function jx(JJ) {
      let ZJ = "";
      return JJ && JJ.childNodes && JJ.childNodes.length && DW(JJ.childNodes, (function(JJ) {
        var cJ;
        if (JJ && "span" === (null === (cJ = JJ.tagName) || void 0 === cJ ? void 0 : cJ.toLowerCase())) try {
          const cJ = lP(JJ);
          ZJ = `${ZJ} ${cJ}`.trim(), JJ.childNodes && JJ.childNodes.length && (ZJ = `${ZJ} ${jx(JJ)}`.trim())
        } catch (JJ) {
          lW.error("[AutoCapture]", JJ)
        }
      })), ZJ
    }

    function Ix(JJ) {
      return JJ.replace(/"|\\"/g, '\\"')
    }

    function wx(JJ) {
      const ZJ = JJ.attr__class;
      if (ZJ) return jc(ZJ) ? ZJ : YP(ZJ)
    }
    const Lx = NW("[Dead Clicks]"),
      Ax = () => !0,
      bx = JJ => {
        var ZJ;
        const cJ = !!(null === (ZJ = JJ.instance.persistence) || void 0 === ZJ ? void 0 : ZJ.get_property(KJ)),
          eJ = JJ.instance.config.capture_dead_clicks;
        return Qc(eJ) ? eJ : !!wc(eJ) || cJ
      };
    var Ex = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(JJ, ZJ, cJ) {
        this.instance = JJ, this.isEnabled = ZJ, this.onCapture = cJ, this.startIfEnabledOrStop()
      }
      onRemoteConfig(JJ) {
        if (!JJ.ok) return;
        const ZJ = JJ.config;
        "captureDeadClicks" in ZJ && (this.instance.persistence && this.instance.persistence.register({
          [KJ]: ZJ.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(JJ) {
        var ZJ, cJ, eJ;
        (null === (ZJ = Pc.__PosthogExtensions__) || void 0 === ZJ ? void 0 : ZJ.initDeadClicksAutocapture) ? JJ(): null === (cJ = Pc.__PosthogExtensions__) || void 0 === cJ || null === (eJ = cJ.loadExternalDependency) || void 0 === eJ || eJ.call(cJ, this.instance, "dead-clicks-autocapture", (ZJ => {
          ZJ ? Lx.error("failed to load script", ZJ) : JJ()
        }))
      }
      _start() {
        var JJ;
        if (oZ) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (JJ = Pc.__PosthogExtensions__) || void 0 === JJ ? void 0 : JJ.initDeadClicksAutocapture)) {
            const JJ = wc(this.instance.config.capture_dead_clicks) ? Is({}, this.instance.config.capture_dead_clicks) : {};
            JJ.__onCapture = this.onCapture, this.onCapture && (JJ.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = Pc.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, JJ), this._lazyLoadedDeadClicksAutocapture.start(oZ), Lx.info("starting...")
          }
        } else Lx.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, Lx.info("stopping..."))
      }
    };
    const Hx = NW("[SegmentIntegration]");

    function ax(JJ, ZJ) {
      let cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const eJ = JJ.config.segment;
      if (!eJ) return ZJ();
      const {
        analytics: sJ,
        filterProperties: nJ
      } = (JJ => Ic(JJ.register))(WJ = eJ) ? {
        analytics: WJ
      } : WJ;
      var WJ;
      ! function(JJ, ZJ, cJ, eJ) {
        const sJ = ZJ => {
            const sJ = () => ZJ.anonymousId() || PP();
            JJ.config.get_device_id = sJ, eJ && ZJ.id() && (JJ.register({
              distinct_id: ZJ.id(),
              $device_id: sJ()
            }), JJ.persistence.set_property(qZ, NZ)), cJ(eJ ? void 0 : ZJ.anonymousId() || void 0)
          },
          nJ = ZJ.user();
        "then" in nJ && Ic(nJ.then) ? nJ.then(sJ) : sJ(nJ)
      }(JJ, sJ, (cJ => {
        sJ.register(function(JJ, ZJ) {
          let {
            filterProperties: cJ
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || Hx.warn("This browser does not have Promise support, and can not use the segment integration");
          const eJ = (eJ, sJ) => {
            if (!sJ) return eJ;
            const nJ = !!ZJ && eJ.event.anonymousId === ZJ && !eJ.event.userId;
            nJ || eJ.event.userId || eJ.event.anonymousId === JJ.get_distinct_id() || (Hx.info("No userId set, resetting PostHog"), JJ.reset()), nJ || (ZJ = void 0), eJ.event.userId && eJ.event.userId !== JJ.get_distinct_id() && (Hx.info("UserId set, identifying with PostHog"), JJ.identify(eJ.event.userId));
            let WJ = JJ.calculateEventProperties(sJ, eJ.event.properties);
            if (!ac(cJ)) {
              const JJ = eJ.event.properties || {},
                ZJ = {};
              for (const cJ of Object.keys(WJ)) pc.call(JJ, cJ) || (ZJ[cJ] = WJ[cJ]);
              const sJ = ((JJ, ZJ) => {
                const cJ = jc(JJ) ? JJ : [JJ];
                let eJ = Is({}, ZJ);
                for (const sJ of cJ) try {
                  if (eJ = sJ(eJ), ac(eJ)) return null
                } catch (JJ) {
                  return Hx.error("Error in Segment filterProperties:", JJ), null
                }
                return eJ
              })(cJ, ZJ);
              if (ac(sJ)) return eJ;
              WJ = sJ
            }
            return eJ.event.properties = Object.assign({}, WJ, eJ.event.properties), eJ
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: JJ => eJ(JJ, JJ.event.event),
            page: JJ => eJ(JJ, BZ),
            identify: JJ => eJ(JJ, mZ),
            screen: JJ => eJ(JJ, "$screen")
          }
        }(JJ, cJ, {
          filterProperties: nJ
        })).then((() => {
          ZJ()
        }), (JJ => {
          Hx.error("Failed to register the Segment integration", JJ), ZJ()
        }))
      }), cJ)
    }
    const vx = "posthog-js";

    function zx(JJ) {
      let {
        organization: ZJ,
        projectId: cJ,
        prefix: eJ,
        severityAllowList: sJ = ["error"],
        sendExceptionsToPostHog: nJ = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return WJ => {
        var PJ, xJ, FJ, iJ, hJ;
        if ("*" !== sJ && !sJ.includes(WJ.level) || !JJ.__loaded) return WJ;
        WJ.tags || (WJ.tags = {});
        const SJ = JJ.requestRouter.endpointFor("ui", `/project/${JJ.config.token}/person/${JJ.get_distinct_id()}`);
        WJ.tags["PostHog Person URL"] = SJ, JJ.sessionRecordingStarted() && (WJ.tags["PostHog Recording URL"] = JJ.get_session_replay_url({
          withTimestamp: !0
        }));
        const RJ = (null === (PJ = WJ.exception) || void 0 === PJ ? void 0 : PJ.values) || [],
          CJ = RJ.map((JJ => Is(Is({}, JJ), {}, {
            stacktrace: JJ.stacktrace ? Is(Is({}, JJ.stacktrace), {}, {
              type: "raw",
              frames: (JJ.stacktrace.frames || []).map((JJ => Is(Is({}, JJ), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          tJ = {
            $exception_message: (null === (xJ = RJ[0]) || void 0 === xJ ? void 0 : xJ.value) || WJ.message,
            $exception_type: null === (FJ = RJ[0]) || void 0 === FJ ? void 0 : FJ.type,
            $exception_level: WJ.level,
            $exception_list: CJ,
            $sentry_event_id: WJ.event_id,
            $sentry_exception: WJ.exception,
            $sentry_exception_message: (null === (iJ = RJ[0]) || void 0 === iJ ? void 0 : iJ.value) || WJ.message,
            $sentry_exception_type: null === (hJ = RJ[0]) || void 0 === hJ ? void 0 : hJ.type,
            $sentry_tags: WJ.tags
          };
        var gJ;
        return ZJ && cJ && (tJ.$sentry_url = (eJ || "https://sentry.io/organizations/") + ZJ + "/issues/?project=" + cJ + "&query=" + WJ.event_id), nJ && (null === (gJ = JJ.exceptions) || void 0 === gJ || gJ.sendExceptionEvent(tJ)), WJ
      }
    }
    var Qx = class {
        constructor(JJ, ZJ, cJ, eJ, sJ, nJ) {
          this.name = vx, this.setupOnce = function(WJ) {
            WJ(zx(JJ, {
              organization: ZJ,
              projectId: cJ,
              prefix: eJ,
              severityAllowList: sJ,
              sendExceptionsToPostHog: null == nJ || nJ
            }))
          }
        }
      },
      Vx = class {
        constructor(JJ) {
          this._onSessionIdChange = (JJ, ZJ, cJ) => {
            cJ && (cJ.noSessionId || cJ.activityTimeout || cJ.sessionPastMaximumLength || cJ.crossTabAdoption) && (lW.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: JJ,
              changeReason: cJ
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = JJ, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var JJ;
          this._unsubscribeSessionId = null === (JJ = this._instance.sessionManager) || void 0 === JJ ? void 0 : JJ.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var JJ;
          null === (JJ = this._unsubscribeSessionId) || void 0 === JJ || JJ.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(JJ, ZJ) {
          var cJ;
          const eJ = this._previousPageViewProperties(JJ, ZJ);
          return this._currentPageview = {
            pathname: null !== (cJ = null == XZ ? void 0 : XZ.location.pathname) && void 0 !== cJ ? cJ : "",
            pageViewId: ZJ,
            timestamp: JJ
          }, this._instance.scrollManager.resetContext(), eJ
        }
        doPageLeave(JJ) {
          var ZJ;
          return this._previousPageViewProperties(JJ, null === (ZJ = this._currentPageview) || void 0 === ZJ ? void 0 : ZJ.pageViewId)
        }
        doEvent() {
          var JJ;
          return {
            $pageview_id: null === (JJ = this._currentPageview) || void 0 === JJ ? void 0 : JJ.pageViewId
          }
        }
        _previousPageViewProperties(JJ, ZJ) {
          const cJ = this._currentPageview;
          if (!cJ) return {
            $pageview_id: ZJ
          };
          let eJ = {
            $pageview_id: ZJ,
            $prev_pageview_id: cJ.pageViewId
          };
          const sJ = this._instance.scrollManager.getContext();
          if (sJ && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: JJ,
              lastScrollY: ZJ,
              maxScrollY: cJ,
              maxContentHeight: nJ,
              lastContentY: WJ,
              maxContentY: PJ
            } = sJ;
            if (!(Ac(JJ) || Ac(ZJ) || Ac(cJ) || Ac(nJ) || Ac(WJ) || Ac(PJ))) {
              JJ = Math.ceil(JJ), ZJ = Math.ceil(ZJ), cJ = Math.ceil(cJ), nJ = Math.ceil(nJ), WJ = Math.ceil(WJ), PJ = Math.ceil(PJ);
              const sJ = JJ > 1 ? mc(ZJ / JJ, 0, 1, lW) : 1,
                xJ = JJ > 1 ? mc(cJ / JJ, 0, 1, lW) : 1,
                FJ = nJ > 1 ? mc(WJ / nJ, 0, 1, lW) : 1,
                iJ = nJ > 1 ? mc(PJ / nJ, 0, 1, lW) : 1;
              eJ = BW(eJ, {
                $prev_pageview_last_scroll: ZJ,
                $prev_pageview_last_scroll_percentage: sJ,
                $prev_pageview_max_scroll: cJ,
                $prev_pageview_max_scroll_percentage: xJ,
                $prev_pageview_last_content: WJ,
                $prev_pageview_last_content_percentage: FJ,
                $prev_pageview_max_content: PJ,
                $prev_pageview_max_content_percentage: iJ
              })
            }
          }
          return cJ.pathname && (eJ.$prev_pageview_pathname = cJ.pathname), cJ.timestamp && (eJ.$prev_pageview_duration = (JJ.getTime() - cJ.timestamp.getTime()) / 1e3), eJ
        }
      };
    const Gx = ["flags", "surveys"],
      kx = {
        [LJ]: {
          exposure: "hidden"
        },
        [HJ]: {
          exposure: "hidden"
        },
        [aJ]: {
          exposure: "hidden"
        },
        [GJ]: {
          exposure: "hidden"
        },
        [zJ]: {
          exposure: "hidden"
        },
        [VJ]: {
          exposure: "hidden"
        },
        [kJ]: {
          exposure: "event"
        },
        [dJ]: {
          exposure: "hidden"
        },
        [NJ]: {
          exposure: "hidden"
        },
        [MJ]: {
          exposure: "event"
        },
        [YJ]: {
          exposure: "hidden"
        },
        [uJ]: {
          exposure: "event"
        },
        [OJ]: {
          exposure: "event"
        },
        [KJ]: {
          exposure: "event"
        },
        [lJ]: {
          exposure: "hidden"
        },
        [yJ]: {
          exposure: "event"
        },
        [DJ]: {
          exposure: "hidden"
        },
        [BJ]: {
          exposure: "hidden"
        },
        [TJ]: {
          exposure: "hidden"
        },
        [oJ]: {
          exposure: "event"
        },
        [rJ]: {
          exposure: "event",
          shouldSkipFromEventProperties: JJ => Hc(JJ)
        },
        [JZ]: {
          exposure: "event"
        },
        [ZZ]: {
          exposure: "event"
        },
        [cZ]: {
          exposure: "event"
        },
        [eZ]: {
          exposure: "event"
        },
        [sZ]: {
          exposure: "hidden"
        },
        [RJ]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [PJ]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [WJ]: {
          exposure: "hidden"
        },
        [xJ]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [qJ]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [hJ]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [SJ]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [jJ]: {
          exposure: "hidden"
        },
        [IJ]: {
          exposure: "hidden"
        },
        [tJ]: {
          exposure: "hidden"
        },
        [CJ]: {
          exposure: "hidden"
        },
        [WZ]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [PZ]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [xZ]: {
          exposure: "event"
        },
        [FZ]: {
          exposure: "hidden"
        },
        [iZ]: {
          exposure: "hidden"
        },
        [hZ]: {
          exposure: "hidden"
        },
        [SZ]: {
          exposure: "hidden"
        },
        [RZ]: {
          exposure: "hidden"
        },
        [CZ]: {
          exposure: "event"
        },
        [tZ]: {
          exposure: "event"
        },
        [gZ]: {
          exposure: "event"
        },
        [pZ]: {
          exposure: "event"
        },
        [gJ]: {
          exposure: "hidden"
        },
        [pJ]: {
          exposure: "hidden"
        },
        [nZ]: {
          exposure: "event"
        },
        [FJ]: {
          exposure: "hidden"
        },
        [iJ]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [qZ]: {
          exposure: "hidden"
        },
        [jZ]: {
          exposure: "hidden"
        },
        [IZ]: {
          exposure: "hidden"
        },
        [wZ]: {
          exposure: "hidden"
        },
        [LZ]: {
          exposure: "hidden"
        },
        [AZ]: {
          exposure: "hidden"
        },
        [bZ]: {
          exposure: "hidden"
        },
        [mJ]: {
          exposure: "event"
        },
        [fJ]: {
          exposure: "event"
        },
        [XJ]: {
          exposure: "event"
        },
        [UJ]: {
          exposure: "event"
        },
        [aZ]: {
          exposure: "event"
        },
        [vZ]: {
          exposure: "event"
        },
        [zZ]: {
          exposure: "hidden"
        },
        [QZ]: {
          exposure: "hidden"
        },
        [VZ]: {
          exposure: "hidden"
        },
        [GZ]: {
          exposure: "hidden"
        },
        [kZ]: {
          exposure: "hidden"
        },
        [dZ]: {
          exposure: "hidden"
        },
        [MZ]: {
          exposure: "hidden"
        },
        [YZ]: {
          exposure: "hidden"
        },
        [uZ]: {
          exposure: "hidden"
        },
        [OZ]: {
          exposure: "event"
        }
      },
      dx = [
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
      Mx = JJ => {
        const ZJ = kx[JJ];
        if (ZJ) return ZJ;
        for (const [cJ, eJ] of dx)
          if (0 === JJ.indexOf(cJ)) return eJ
      };

    function Yx() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (eJ) {
        return
      }
    }
    const ux = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (eJ) {
          return !1
        }
      },
      Ox = (JJ, ZJ) => JJ >= ZJ && ux(),
      Kx = (JJ, ZJ, cJ, eJ) => {
        if (0 === JJ) {
          if (ux()) {
            const JJ = ZJ + 1;
            return JJ === cJ && eJ(), JJ
          }
          return ZJ
        }
        return 0
      },
      lx = (JJ, ZJ) => {
        try {
          let cJ;
          return JSON.stringify(JJ, ((JJ, ZJ) => {
            var eJ;
            return Mc(ZJ) ? (null !== (eJ = cJ) && void 0 !== eJ || (cJ = new WeakMap), cJ.has(ZJ) || cJ.set(ZJ, XW(ZJ)), cJ.get(ZJ)) : "bigint" == typeof ZJ ? ZJ.toString() : ZJ
          }), ZJ)
        } catch (ZJ) {
          return tc(JJ)
        }
      },
      Nx = JJ => {
        const ZJ = null == oZ ? void 0 : oZ.createElement("a");
        return Ac(ZJ) ? null : (ZJ.href = JJ, ZJ)
      },
      yx = function(JJ, ZJ) {
        const cJ = ((JJ.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let eJ;
        for (let sJ = 0; cJ.length > sJ; sJ++) {
          const JJ = cJ[sJ].split("=");
          if (JJ[0] === ZJ) {
            eJ = JJ;
            break
          }
        }
        if (!jc(eJ) || 2 > eJ.length) return "";
        {
          let JJ = eJ[1];
          try {
            JJ = decodeURIComponent(JJ)
          } catch (ZJ) {
            lW.error("Skipping decoding for malformed query param: " + JJ)
          }
          return JJ.replace(/\+/g, " ")
        }
      },
      Dx = function(JJ, ZJ, cJ) {
        if (!JJ || !ZJ || !ZJ.length) return JJ;
        const eJ = JJ.split("#"),
          sJ = eJ[1],
          nJ = (eJ[0] || "").split("?"),
          WJ = nJ[1],
          PJ = nJ[0],
          xJ = (WJ || "").split("&"),
          FJ = [];
        for (let hJ = 0; xJ.length > hJ; hJ++) {
          const JJ = xJ[hJ].split("=");
          jc(JJ) && (ZJ.includes(JJ[0]) ? FJ.push(JJ[0] + "=" + cJ) : FJ.push(xJ[hJ]))
        }
        let iJ = PJ;
        return null != WJ && (iJ += "?" + FJ.join("&")), null != sJ && (iJ += "#" + sJ), iJ
      },
      Bx = function(JJ, ZJ) {
        const cJ = JJ.match(new RegExp(ZJ + "=([^&]*)"));
        return cJ ? cJ[1] : null
      },
      rx = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      mx = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...rx],
      fx = "<masked>",
      Xx = ["li_fat_id"];

    function Ux(JJ, ZJ, cJ) {
      if (!oZ) return {};
      const eJ = ZJ ? [...rx, ...cJ || []] : [],
        sJ = Tx(Dx(oZ.URL, eJ, fx), JJ),
        nJ = function() {
          const JJ = {};
          return DW(Xx, (function(ZJ) {
            const cJ = ZP(ZJ);
            JJ[ZJ] = cJ || null
          })), JJ
        }();
      return BW(nJ, sJ)
    }

    function Tx(JJ, ZJ) {
      const cJ = mx.concat(ZJ || []),
        eJ = {};
      return DW(cJ, (function(ZJ) {
        const cJ = yx(JJ, ZJ);
        eJ[ZJ] = cJ || null
      })), eJ
    }

    function ox(JJ) {
      const ZJ = function(JJ) {
          return JJ ? 0 === JJ.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === JJ.search("https?://(.*)bing.com") ? "bing" : 0 === JJ.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === JJ.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(JJ),
        cJ = "yahoo" != ZJ ? "q" : "p",
        eJ = {};
      if (!Hc(ZJ)) {
        eJ.$search_engine = ZJ;
        const JJ = oZ ? yx(oZ.referrer, cJ) : "";
        JJ.length && (eJ.ph_keyword = JJ)
      }
      return eJ
    }

    function JF() {
      return navigator.language || navigator.userLanguage
    }

    function ZF() {
      const JJ = JF();
      return "string" == typeof JJ ? JJ.split("-")[0] : void 0
    }
    const cF = "$direct";

    function eF() {
      return (null == oZ ? void 0 : oZ.referrer) || cF
    }

    function sF(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const eJ = JJ ? [...rx, ...ZJ || []] : [],
        sJ = cJ ? hs(null == Jc ? void 0 : Jc.href) : null == Jc ? void 0 : Jc.href,
        nJ = null == sJ ? void 0 : sJ.substring(0, 1e3);
      return {
        r: eF().substring(0, 1e3),
        u: nJ ? Dx(nJ, eJ, fx) : void 0
      }
    }

    function nF(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var cJ;
      const {
        r: eJ,
        u: sJ
      } = JJ, nJ = ZJ ? hs(sJ) : sJ, WJ = {
        $referrer: eJ,
        $referring_domain: null == eJ ? void 0 : eJ == cF ? cF : null === (cJ = Nx(eJ)) || void 0 === cJ ? void 0 : cJ.host
      };
      if (nJ) {
        WJ.$current_url = nJ;
        const JJ = Nx(nJ);
        WJ.$host = null == JJ ? void 0 : JJ.host, WJ.$pathname = null == JJ ? void 0 : JJ.pathname;
        const ZJ = Tx(nJ);
        BW(WJ, ZJ)
      }
      if (eJ) {
        const JJ = ox(eJ);
        BW(WJ, JJ)
      }
      return WJ
    }

    function WF() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (eJ) {
        return
      }
    }
    const PF = {
        flags: iJ,
        surveys: PZ
      },
      xF = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      FF = JJ => `${JJ}_cookie_identity_change_pending`,
      iF = JJ => {
        let ZJ = "",
          cJ = 0;
        for (const eJ of JJ) {
          const JJ = encodeURIComponent(JSON.stringify(eJ).slice(1, -1)).length;
          if (cJ + JJ > 1e3) break;
          ZJ += eJ, cJ += JJ
        }
        return ZJ
      },
      hF = "main",
      SF = [RJ, PJ, xJ, qJ, hJ, iJ, SJ, tJ],
      RF = JJ => -1 !== SF.indexOf(JJ),
      CF = [zJ, VJ],
      tF = JJ => -1 !== CF.indexOf(JJ),
      gF = (JJ, ZJ) => {
        try {
          return JSON.stringify(JJ) === JSON.stringify(ZJ)
        } catch (nJ) {
          return JJ === ZJ
        }
      },
      pF = JJ => {
        if (!JJ) return {};
        const ZJ = JSON.parse(JJ);
        return wc(ZJ) ? ZJ : {}
      },
      qF = (JJ, ZJ) => {
        DW(JJ, ((cJ, eJ) => {
          const sJ = Mx(eJ);
          sJ && "event" !== sJ.exposure || {}.hasOwnProperty.call(ZJ, eJ) || delete JJ[eJ]
        }))
      };
    var jF = class {
      constructor(JJ, ZJ) {
        let cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !JJ.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = JJ, this._ownsSplitStorage = cJ, this.props = {}, this._campaign_params_url = void 0, this._name = (JJ => {
            let ZJ = "";
            return JJ.token && (ZJ = JJ.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), JJ.persistence_name ? "ph_" + JJ.persistence_name : "ph_" + ZJ + "_posthog"
          })(JJ), this._disabled = JJ.disable_persistence || !!ZJ, this.Nt = this._buildStorage(JJ), this._splitStorage = this._resolveSplitStorage(JJ), this.load(eJ), this._markLoadedCrossTabFeatureFlagChangesPending(), JJ.debug && lW.info("Persistence loaded", JJ.persistence, Is({}, this.props)), this.update_config(JJ, JJ, ZJ), this.save(), XZ) {
          const JJ = () => this.flush();
          oW(XZ, "beforeunload", JJ, {
            capture: !1
          }), oW(XZ, "pagehide", JJ, {
            capture: !1
          }), this._onStorage = JJ => {
            if (this._splitStorageEligible && (!JJ.storageArea || JJ.storageArea === (null == XZ ? void 0 : XZ.localStorage)) && JJ.key)
              if (JJ.key !== this._name) {
                if (this._splitStorage) {
                  const ZJ = Gx.find((ZJ => JJ.key === this._groupEntryName(ZJ)));
                  ZJ && this._syncCrossTabFeatureFlagProperties(JJ.key, ZJ)
                }
              } else this._syncCrossTabFeatureFlagProperties(JJ.key, hF)
          }, oW(XZ, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(JJ) {
        Object.entries(JJ).forEach((JJ => {
          let [ZJ, cJ] = JJ;
          const eJ = this._pendingCrossTabFeatureFlagChanges.get(ZJ);
          if (!RF(ZJ) || !0 === eJ) return;
          if (!0 === cJ) return void this._setCrossTabFeatureFlagChangesPending(ZJ, !0);
          const sJ = new Set(eJ || []);
          cJ.forEach((JJ => sJ.add(JJ))), sJ.size && this._setCrossTabFeatureFlagChangesPending(ZJ, sJ)
        }))
      }
      onCrossTabFeatureFlagChange(JJ) {
        return this._crossTabFeatureFlagHandlers.add(JJ), () => this._crossTabFeatureFlagHandlers.delete(JJ)
      }
      destroy() {
        this._onStorage && XZ && (XZ.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(JJ, ZJ) {
        let cJ, eJ, sJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (eJ = CP._get(JJ), Hc(eJ)) {
            const JJ = this._slotWriteState(ZJ);
            return JJ.storageValue = null, ZJ !== hF && (JJ.persisted = !1), !1
          }
          cJ = pF(eJ)
        } catch (JJ) {
          return !1
        }
        const nJ = ZJ === hF ? cJ : CP._parse(this._name);
        if (nJ && this._hasCrossTabFeatureFlagIdentityMismatch(nJ)) return !1;
        const WJ = this._mergeCrossTabFeatureFlagProperties(cJ, ZJ, sJ);
        return ZJ === hF && this._splitStorage && !gF(this._partitionProps().main, cJ) || this._rememberCrossTabStorageFingerprint(cJ, ZJ, !0, eJ), WJ
      }
      _hasCrossTabFeatureFlagIdentityMismatch(JJ) {
        const ZJ = this.props[AJ],
          cJ = JJ[AJ];
        return !Ac(ZJ) && !Ac(cJ) && ZJ !== cJ
      }
      _rememberCrossTabStorageFingerprint(JJ, ZJ, cJ, eJ) {
        const sJ = this._slotWriteState(ZJ);
        sJ.storageValue = eJ, ZJ !== hF && (sJ.persisted = cJ);
        try {
          sJ.fingerprint = this._entryFingerprint(JJ, ZJ)
        } catch (JJ) {
          sJ.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(JJ, ZJ, cJ) {
        let eJ = !1;
        return SF.forEach((cJ => {
          var sJ;
          const nJ = null === (sJ = Mx(cJ)) || void 0 === sJ ? void 0 : sJ.storageGroup;
          if (ZJ === hF && this._splitStorage && nJ || ZJ !== hF && nJ !== ZJ) return;
          const WJ = cJ in JJ,
            PJ = this._mergePendingCrossTabFeatureFlagChanges(cJ, WJ ? JJ[cJ] : void 0),
            xJ = this._pendingCrossTabFeatureFlagChanges.has(cJ) ? cJ in this.props : WJ;
          xJ === cJ in this.props && gF(PJ, this.props[cJ]) || (xJ ? this._setProp(cJ, PJ, !1) : this._deleteProp(cJ, !1), eJ = !0)
        })), eJ && cJ && this._crossTabFeatureFlagHandlers.forEach((JJ => JJ())), eJ
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const JJ = CP._get(this._name),
            ZJ = this._slotWriteState(hF);
          let cJ, eJ = !1,
            sJ = !1;
          if (JJ !== ZJ.storageValue)
            if (Hc(JJ)) ZJ.storageValue = null;
            else {
              if (cJ = pF(JJ), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(cJ), this._crossTabFeatureFlagIdentityMismatch) return !1;
              sJ = this._mergeCrossTabFeatureFlagProperties(cJ, hF, !1), !this._splitStorage || gF(this._partitionProps().main, cJ) ? this._rememberCrossTabStorageFingerprint(cJ, hF, !0, JJ) : ZJ.storageValue = JJ, eJ = !0
            } return this._splitStorage && Gx.forEach((JJ => {
            const ZJ = CP._get(this._groupEntryName(JJ)),
              nJ = this._slotWriteState(JJ),
              WJ = cJ || {},
              PJ = eJ && SF.some((ZJ => {
                var cJ;
                return (null === (cJ = Mx(ZJ)) || void 0 === cJ ? void 0 : cJ.storageGroup) === JJ && ZJ in WJ
              }));
            if (ZJ === nJ.storageValue && !PJ) return;
            if (Hc(ZJ)) return nJ.storageValue = null, nJ.persisted = !1, void(PJ && (sJ = this._mergeCrossTabFeatureFlagProperties(WJ, JJ, !1) || sJ));
            const xJ = pF(ZJ);
            sJ = this._mergeCrossTabFeatureFlagProperties(xJ, JJ, !1) || sJ, this._rememberCrossTabStorageFingerprint(xJ, JJ, !0, ZJ)
          })), sJ
        } catch (eJ) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(JJ, ZJ) {
        this._pendingCrossTabFeatureFlagChanges.set(JJ, ZJ);
        const cJ = Mx(JJ);
        (null == cJ ? void 0 : cJ.volatile) || (this._slotWriteState((this._splitStorage ? null == cJ ? void 0 : cJ.storageGroup : void 0) || hF).fingerprint = void 0, this._markGroupDirty(JJ))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        SF.forEach((JJ => this._pendingCrossTabFeatureFlagChanges.set(JJ, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const JJ = CP._get(this._name),
            ZJ = pF(JJ);
          this._slotWriteState(hF).storageValue = JJ, SF.forEach((JJ => {
            var cJ;
            const eJ = this._splitStorage ? null === (cJ = Mx(JJ)) || void 0 === cJ ? void 0 : cJ.storageGroup : void 0,
              sJ = eJ ? CP._get(this._groupEntryName(eJ)) : null;
            if (eJ) {
              const JJ = this._slotWriteState(eJ);
              JJ.storageValue = sJ, JJ.persisted = !Hc(sJ)
            }
            const nJ = eJ && !Hc(sJ) ? pF(sJ) : ZJ;
            JJ in this.props ? this._markPendingCrossTabFeatureFlagChanges(JJ, nJ[JJ], this.props[JJ]) : JJ in nJ && this._setCrossTabFeatureFlagChangesPending(JJ, !0)
          }))
        } catch (eJ) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(JJ, ZJ) {
        const cJ = this._pendingCrossTabFeatureFlagChanges.get(JJ);
        if (!cJ) return ZJ;
        if (!0 === cJ) return this.props[JJ];
        if ("$active_feature_flags" === JJ) {
          const eJ = new Set(jc(ZJ) ? ZJ : []),
            sJ = new Set(jc(this.props[JJ]) ? this.props[JJ] : []);
          return cJ.forEach((JJ => sJ.has(JJ) ? eJ.add(JJ) : eJ.delete(JJ))), Array.from(eJ)
        }
        const eJ = wc(ZJ) ? Is({}, ZJ) : {},
          sJ = wc(this.props[JJ]) ? this.props[JJ] : {};
        return cJ.forEach((JJ => {
          JJ in sJ ? eJ[JJ] = sJ[JJ] : delete eJ[JJ]
        })), eJ
      }
      _markPendingCrossTabFeatureFlagChanges(JJ, ZJ, cJ) {
        if (!RF(JJ)) return;
        const eJ = this._pendingCrossTabFeatureFlagChanges.get(JJ);
        if (!0 === eJ) return;
        let sJ = ZJ;
        if (this._splitStorageEligible) try {
          var nJ;
          const ZJ = this._splitStorage ? null === (nJ = Mx(JJ)) || void 0 === nJ ? void 0 : nJ.storageGroup : void 0,
            cJ = ZJ ? this._groupEntryName(ZJ) : this._name;
          sJ = pF(CP._get(cJ))[JJ]
        } catch (JJ) {}
        const WJ = new Set(eJ || []);
        if ("$active_feature_flags" === JJ) {
          if (!Ac(ZJ) && !jc(ZJ) || !Ac(sJ) && !jc(sJ) || !jc(cJ)) return void this._setCrossTabFeatureFlagChangesPending(JJ, !0);
          const eJ = new Set(ZJ || []),
            nJ = new Set(sJ || []),
            PJ = new Set(cJ);
          new Set([...eJ, ...PJ]).forEach((JJ => {
            eJ.has(JJ) !== PJ.has(JJ) && WJ.add(JJ)
          })), WJ.forEach((JJ => {
            nJ.has(JJ) === PJ.has(JJ) && WJ.delete(JJ)
          }))
        } else {
          if (!wc(cJ)) return void(gF(sJ, cJ) ? this._pendingCrossTabFeatureFlagChanges.delete(JJ) : this._setCrossTabFeatureFlagChangesPending(JJ, !0));
          {
            if (!Ac(ZJ) && !wc(ZJ) || Ac(ZJ) && Lc(cJ) && Ac(sJ)) return void this._setCrossTabFeatureFlagChangesPending(JJ, !0);
            const eJ = wc(ZJ) ? ZJ : {},
              nJ = wc(sJ) ? sJ : {};
            new Set([...Object.keys(eJ), ...Object.keys(cJ)]).forEach((JJ => {
              JJ in eJ == JJ in cJ && gF(eJ[JJ], cJ[JJ]) || WJ.add(JJ)
            })), WJ.forEach((JJ => {
              JJ in nJ == JJ in cJ && gF(nJ[JJ], cJ[JJ]) && WJ.delete(JJ)
            }))
          }
        }
        WJ.size ? this._setCrossTabFeatureFlagChangesPending(JJ, WJ) : this._pendingCrossTabFeatureFlagChanges.delete(JJ)
      }
      _saveDebounceMs() {
        var JJ;
        const ZJ = null === (JJ = this._config) || void 0 === JJ ? void 0 : JJ.persistence_save_debounce_ms;
        return vc(ZJ) && ZJ > 0 ? ZJ : 0
      }
      _rememberCurrentCookieProperties(JJ) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (JJ) try {
            const ZJ = IP(JJ, this._config.cookie_persisted_properties || []),
              cJ = LP(ZJ, this._config.cookie_persisted_properties || []),
              eJ = JSON.stringify(ZJ) + "|" + JSON.stringify(cJ),
              sJ = SP._get(this._name) || void 0;
            sJ && bP(this._name, sJ) === eJ && (this._lastSeenCookiePropertiesFingerprint = eJ, this._lastSeenMainCookieValue = sJ)
          } catch (JJ) {} else try {
            const JJ = SP._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = JJ ? bP(this._name, JJ) : void 0, this._lastSeenMainCookieValue = JJ
          } catch (JJ) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(JJ) {
        let ZJ, cJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !cJ || this._cookieSyncSuppressed || !JJ.cookieWinsOnConflict || "localstorage+cookie" !== JJ.persistence.toLowerCase()) return !1;
        try {
          ZJ = SP._get(this._name) || void 0
        } catch (JJ) {}
        if (!ZJ || ZJ === this._lastSeenMainCookieValue) return !1;
        const eJ = bP(this._name, ZJ);
        let sJ;
        try {
          sJ = jP(JSON.parse(ZJ))
        } catch (JJ) {
          return !1
        }
        if ((SP._get(this._name) || void 0) !== ZJ) return !1;
        this._lastSeenCookiePropertiesFingerprint = eJ, this._lastSeenMainCookieValue = ZJ;
        const nJ = AP(this._name, ZJ),
          WJ = [...gP, ...nJ.properties],
          SJ = {};
        if (Object.keys(sJ).forEach((JJ => {
            const ZJ = sJ[JJ];
            (Ac(ZJ) || Hc(ZJ) || "" === ZJ || "$user_state" === JJ && "anonymous" !== ZJ && "identified" !== ZJ) && (SJ[JJ] = !0, delete sJ[JJ])
          })), Lc(sJ)) return !1;
        const pJ = "distinct_id" in sJ || "anonymous" === sJ.$user_state || "identified" === sJ.$user_state,
          jJ = this.props,
          IJ = jJ[AJ],
          wJ = jJ[qZ],
          LJ = BW({}, jJ);
        [...gP, ...JJ.cookie_persisted_properties || []].forEach((JJ => {
          if (-1 !== WJ.indexOf(JJ) && !(JJ in sJ) && !SJ[JJ] && (pJ || "distinct_id" !== JJ && "$user_state" !== JJ)) {
            const ZJ = LJ[JJ];
            (nJ.isValid || -1 === gP.indexOf(JJ) || !1 !== ZJ && 0 !== ZJ) && delete LJ[JJ]
          }
        })), this.props = BW(LJ, sJ), SF.forEach((JJ => {
          const ZJ = JJ in this.props;
          JJ in jJ === ZJ && gF(jJ[JJ], this.props[JJ]) || (ZJ ? this._markPendingCrossTabFeatureFlagChanges(JJ, jJ[JJ], this.props[JJ]) : this._setCrossTabFeatureFlagChangesPending(JJ, !0))
        })), !pJ || "$user_state" in sJ || "$user_state" in this.props || this._setProp(qZ, lZ);
        const bJ = this.props[AJ],
          EJ = this.props[qZ];
        return !pJ || bJ === IJ && EJ === wJ || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, vP._set(FF(this._name), !0), this._deleteProp(tJ), this._deleteProp(PJ), this._deleteProp(RJ), this._deleteProp(xJ), this._deleteProp(qJ), this._deleteProp(hJ), this._deleteProp(iJ), this._deleteProp(FJ), this._deleteProp(gJ), "anonymous" !== EJ || "identified" !== wJ && "anonymous" !== sJ.$user_state && (Ac(IJ) || bJ === IJ) || (qF(this.props, sJ), this._deleteProp(CJ)), "identified" === EJ ? this.props.$user_id = bJ : delete this.props.$user_id, this._deleteProp(HJ)), !0
      }
      consumeCookieIdentityChange() {
        const JJ = FF(this._name),
          ZJ = this._cookieIdentityChangePending || !!vP._get(JJ);
        return this._cookieIdentityChangePending = !1, ZJ && vP._remove(JJ), ZJ
      }
      _beginCookieSyncSuppression() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !JJ || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (Ac(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[hF], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          JJ ? this._publishSuppressedCookieSnapshot() : Ac(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(JJ) {
        -1 === xF.indexOf(JJ.persistence.toLowerCase()) && (lW.critical("Unknown persistence type " + JJ.persistence + "; falling back to localStorage+cookie"), JJ.persistence = "localStorage+cookie");
        const ZJ = function() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const eJ = [...gP, ...JJ];
          return Is(Is({}, CP), {}, {
            _parse(JJ) {
              try {
                let nJ, WJ = {};
                try {
                  nJ = SP._get(JJ) || void 0, WJ = nJ ? jP(JSON.parse(nJ)) : {}
                } catch (JJ) {}
                const PJ = JSON.parse(CP._get(JJ) || "{}");
                let xJ;
                if (ZJ) {
                  const ZJ = AP(JJ, nJ),
                    cJ = [...gP, ...ZJ.properties],
                    FJ = {};
                  Object.keys(WJ).forEach((JJ => {
                    const ZJ = WJ[JJ];
                    Hc(ZJ) || "" === ZJ || "$user_state" === JJ && "anonymous" !== ZJ && "identified" !== ZJ || (FJ[JJ] = ZJ)
                  }));
                  const iJ = "distinct_id" in FJ || "anonymous" === FJ.$user_state || "identified" === FJ.$user_state;
                  if (Object.keys(FJ).length > 0) {
                    var sJ;
                    const JJ = PJ[AJ],
                      nJ = null !== (sJ = PJ.$user_state) && void 0 !== sJ ? sJ : lZ;
                    eJ.forEach((JJ => {
                      if (-1 !== cJ.indexOf(JJ) && !(JJ in WJ) && (iJ || "distinct_id" !== JJ && "$user_state" !== JJ)) {
                        const cJ = PJ[JJ];
                        (ZJ.isValid || -1 === gP.indexOf(JJ) || !1 !== cJ && 0 !== cJ) && delete PJ[JJ]
                      }
                    })), !iJ || "$user_state" in WJ || "$user_state" in PJ || (PJ[qZ] = lZ), !iJ || ("distinct_id" in FJ ? FJ[AJ] : PJ[AJ]) === JJ && ("$user_state" in FJ ? FJ[qZ] : PJ[qZ]) === nJ || (tP.forEach((JJ => delete PJ[JJ])), "identified" === FJ.$user_state && "distinct_id" in FJ ? PJ.$user_id = FJ[AJ] : delete PJ.$user_id, "identified" !== FJ.$user_state && (delete PJ[nZ], delete PJ[CJ]), delete PJ.__alias)
                  }
                  xJ = BW(PJ, FJ)
                } else xJ = BW(WJ, PJ);
                return cJ() || CP._set(JJ, xJ), xJ
              } catch (JJ) {}
              return null
            },
            _set(cJ, eJ, sJ, nJ, WJ, PJ) {
              const xJ = CP._set(cJ, eJ, void 0, void 0, PJ);
              try {
                const FJ = IP(eJ, JJ);
                if (Object.keys(FJ).length) {
                  if (ZJ) {
                    const ZJ = pP(cJ),
                      iJ = LP(FJ, JJ);
                    if (SP._set(ZJ, iJ, sJ, nJ, WJ, PJ), SP._get(ZJ) !== JSON.stringify(iJ)) {
                      SP._remove(ZJ, nJ);
                      const JJ = IP(eJ);
                      return SP._set(cJ, JJ, sJ, nJ, WJ, PJ), xJ
                    }
                  }
                  SP._set(cJ, FJ, sJ, nJ, WJ, PJ)
                }
              } catch (JJ) {
                CP._error(JJ)
              }
              return xJ
            },
            _remove(JJ, ZJ) {
              try {
                null == XZ || XZ.localStorage.removeItem(JJ), SP._remove(JJ, ZJ), SP._remove(pP(JJ), ZJ)
              } catch (JJ) {
                CP._error(JJ)
              }
            }
          })
        }(JJ.cookie_persisted_properties || [], JJ.cookieWinsOnConflict, (() => !!this._disabled));
        let cJ, eJ = !1,
          sJ = !1;
        const nJ = JJ.persistence.toLowerCase();
        return "localstorage" === nJ && CP._is_supported() ? (cJ = CP, sJ = !0) : "localstorage+cookie" === nJ && ZJ._is_supported() ? (cJ = ZJ, sJ = !0, eJ = !0) : "sessionstorage" === nJ && vP._is_supported() ? cJ = vP : "memory" === nJ ? cJ = HP : "cookie" === nJ && SP._is_supported() ? (cJ = SP, eJ = !0) : ZJ._is_supported() ? (cJ = ZJ, sJ = !0, eJ = !0) : SP._is_supported() ? (cJ = SP, eJ = !0) : cJ = HP, this._splitStorageEligible = sJ, this._storesIdentityInCookie = eJ, cJ
      }
      _groupEntryName(JJ) {
        return `${this._name}__${JJ}`
      }
      _resolveSplitStorage(JJ) {
        return this._splitStorageEligible && !!JJ.split_storage
      }
      properties() {
        const JJ = {};
        return DW(this.props, ((ZJ, cJ) => {
          const eJ = Mx(cJ);
          if (!eJ || "event" === eJ.exposure) {
            var sJ;
            if (null == eJ || null === (sJ = eJ.shouldSkipFromEventProperties) || void 0 === sJ ? void 0 : sJ.call(eJ, ZJ)) return;
            JJ[cJ] = ZJ
          }
        })), JJ
      }
      load() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !JJ) return;
        const ZJ = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          cJ = ZJ ? CP._parse(this._name) : null;
        let eJ = {};
        if (ZJ) try {
          eJ = jP(SP._parse(this._name)), DW(eJ, ((JJ, ZJ) => {
            (Ac(JJ) || Hc(JJ) || "" === JJ) && delete eJ[ZJ]
          }))
        } catch (JJ) {}
        const sJ = this.Nt._parse(this._name);
        if (sJ && (this.props = BW({}, sJ)), this._splitStorage && this._loadGroupEntries(), ZJ && sJ) {
          var nJ, WJ;
          const JJ = null == cJ ? void 0 : cJ[AJ],
            ZJ = null !== (nJ = null == cJ ? void 0 : cJ.$user_state) && void 0 !== nJ ? nJ : lZ,
            PJ = sJ[AJ],
            xJ = null !== (WJ = sJ.$user_state) && void 0 !== WJ ? WJ : lZ;
          if (PJ !== JJ || xJ !== ZJ) {
            this._cookieIdentityChangePending = !0, this._disabled || vP._set(FF(this._name), !0);
            const cJ = BW({}, this.props);
            tP.forEach((JJ => delete cJ[JJ])), "anonymous" !== xJ || "identified" !== ZJ && "anonymous" !== eJ.$user_state && (Ac(JJ) || PJ === JJ) || (qF(cJ, eJ), delete cJ[CJ]), this.props = cJ;
            const sJ = new Set;
            tP.forEach((JJ => {
              var ZJ;
              const cJ = null === (ZJ = Mx(JJ)) || void 0 === ZJ ? void 0 : ZJ.storageGroup;
              cJ && sJ.add(cJ)
            })), sJ.forEach((JJ => {
              if (this._disabled) return;
              const ZJ = {};
              DW(this.props, ((cJ, eJ) => {
                var sJ;
                (null === (sJ = Mx(eJ)) || void 0 === sJ ? void 0 : sJ.storageGroup) === JJ && (ZJ[eJ] = cJ)
              })), Lc(ZJ) ? (CP._remove(this._groupEntryName(JJ)), this._slotState[JJ] = {}) : CP._set(this._groupEntryName(JJ), ZJ) && (this._slotState[JJ] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(ZJ, JJ)
              })
            }))
          }
        }
        vP._get(FF(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const JJ of Gx) {
          const ZJ = CP._parse(this._groupEntryName(JJ));
          if (ZJ && !Lc(ZJ)) {
            const cJ = this._slotWriteState(JJ);
            cJ.persisted = !0, this._mainCarriesGroupKey(JJ) || (cJ.fingerprint = this._entryFingerprint(ZJ, JJ)), this._groupEntryIsStale(JJ, ZJ) || BW(this.props, ZJ)
          }
        }
      }
      _mainCarriesGroupKey(JJ) {
        return Object.keys(this.props).some((ZJ => {
          var cJ;
          return (null === (cJ = Mx(ZJ)) || void 0 === cJ ? void 0 : cJ.storageGroup) === JJ
        }))
      }
      _groupEntryIsStale(JJ, ZJ) {
        const cJ = PF[JJ];
        if (!cJ) return !1;
        const eJ = ZJ[cJ],
          sJ = this.props[cJ];
        return vc(eJ) && vc(sJ) && sJ > eJ
      }
      refreshKey(JJ) {
        var ZJ;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(JJ)) return;
        const cJ = this._splitStorage ? null === (ZJ = Mx(JJ)) || void 0 === ZJ ? void 0 : ZJ.storageGroup : void 0,
          eJ = cJ ? CP._parse(this._groupEntryName(cJ)) : this.Nt._parse(this._name);
        if (eJ && JJ in eJ) this._setProp(JJ, eJ[JJ], !1);
        else {
          if (cJ) {
            const ZJ = this.Nt._parse(this._name);
            if (ZJ && JJ in ZJ) return void this._setProp(JJ, ZJ[JJ], !1)
          }
          this._deleteProp(JJ, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const JJ = this._saveDebounceMs();
        JJ > 0 ? Ac(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), JJ)) : this._writeNow()
      }
      flush() {
        Ac(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !JJ) return;
        JJ || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || CF.forEach((JJ => this.refreshKey(JJ))));
        const ZJ = !JJ && !this._storageMigrationInProgress;
        ZJ || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const cJ = !!ZJ && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && lW.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(cJ && this._crossTabFeatureFlagHandlers.forEach((JJ => JJ())));
        const eJ = this._writeEntry(this.Nt, this._name, this.props, hF);
        "written" === eJ && this._rememberCurrentCookieProperties(this.props), "failed" !== eJ && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), cJ && this._crossTabFeatureFlagHandlers.forEach((JJ => JJ()))
      }
      _writeNowSplit() {
        const {
          main: JJ,
          groups: ZJ
        } = this._partitionProps(), cJ = this._writeEntry(this.Nt, this._name, JJ, hF);
        "written" === cJ && this._rememberCurrentCookieProperties(JJ), "failed" !== cJ && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), SF.forEach((JJ => {
          var ZJ;
          (null === (ZJ = Mx(JJ)) || void 0 === ZJ ? void 0 : ZJ.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(JJ)
        })));
        for (const sJ of Gx) {
          var eJ;
          const JJ = ZJ[sJ];
          if (Lc(JJ) && !(null === (eJ = this._slotState[sJ]) || void 0 === eJ ? void 0 : eJ.persisted)) {
            SF.forEach((JJ => {
              var ZJ;
              (null === (ZJ = Mx(JJ)) || void 0 === ZJ ? void 0 : ZJ.storageGroup) === sJ && this._pendingCrossTabFeatureFlagChanges.delete(JJ)
            }));
            continue
          }
          const cJ = this._writeEntry(CP, this._groupEntryName(sJ), JJ, sJ);
          "failed" !== cJ && SF.forEach((JJ => {
            const ZJ = Mx(JJ);
            (null == ZJ ? void 0 : ZJ.storageGroup) !== sJ || "written" !== cJ && ZJ.volatile || this._pendingCrossTabFeatureFlagChanges.delete(JJ)
          }))
        }
      }
      _partitionProps() {
        const JJ = {},
          ZJ = {
            flags: {},
            surveys: {}
          };
        return DW(this.props, ((cJ, eJ) => {
          var sJ;
          const nJ = null === (sJ = Mx(eJ)) || void 0 === sJ ? void 0 : sJ.storageGroup;
          nJ ? ZJ[nJ][eJ] = cJ : JJ[eJ] = cJ
        })), {
          main: JJ,
          groups: ZJ
        }
      }
      _entryFingerprint(JJ, ZJ) {
        if (ZJ === hF) return JSON.stringify(JJ) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const cJ = {};
        return DW(JJ, ((JJ, ZJ) => {
          var eJ;
          cJ[ZJ] = (null === (eJ = Mx(ZJ)) || void 0 === eJ ? void 0 : eJ.volatile) ? "__volatile__" : JJ
        })), JSON.stringify(cJ)
      }
      _writeEntry(JJ, ZJ, cJ, eJ) {
        const sJ = this._slotWriteState(eJ);
        if (eJ !== hF && !sJ.Wt && !Ac(sJ.fingerprint)) return "skipped";
        let nJ;
        try {
          if (nJ = this._entryFingerprint(cJ, eJ), nJ === sJ.fingerprint) return sJ.Wt = !1, "skipped"
        } catch (JJ) {
          nJ = void 0
        }
        return JJ._set(ZJ, cJ, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (sJ.Wt = !1, eJ !== hF && (sJ.persisted = !0), Ac(nJ) || (sJ.fingerprint = nJ), this._splitStorageEligible && (sJ.storageValue = CP._get(ZJ)), "written") : (this._config.debug && lW.warn(`failed to persist storage entry "${ZJ}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: JJ = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), Ac(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.Nt._remove(this._name, !1), this.Nt._remove(this._name, !0), !JJ && this._ownsSplitStorage)
          for (const ZJ of Gx) CP._remove(this._groupEntryName(ZJ));
        JJ ? delete this._slotState[hF] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(JJ, ZJ, cJ) {
        if (wc(JJ)) {
          this.syncCookieProperties(), Ac(ZJ) && (ZJ = "None"), this._expire_days = Ac(cJ) ? this._default_expiry : cJ;
          let eJ = !1;
          if (DW(JJ, ((JJ, cJ) => {
              this.props.hasOwnProperty(cJ) && this.props[cJ] !== ZJ || (this._setProp(cJ, JJ), eJ = !0)
            })), eJ) return this.save(), !0
        }
        return !1
      }
      register(JJ, ZJ) {
        if (wc(JJ)) {
          this.syncCookieProperties(), this._expire_days = Ac(ZJ) ? this._default_expiry : ZJ;
          let cJ = !1;
          if (DW(JJ, ((ZJ, eJ) => {
              JJ.hasOwnProperty(eJ) && (this.props[eJ] !== ZJ || wc(ZJ) || jc(ZJ)) && (this._setProp(eJ, ZJ), cJ = !0)
            })), cJ) return this.save(), !0
        }
        return !1
      }
      unregister(JJ) {
        this.syncCookieProperties();
        const ZJ = "string" == typeof JJ ? [JJ] : JJ;
        let cJ = !1;
        for (const eJ of ZJ) eJ in this.props && (this._deleteProp(eJ), cJ = !0);
        cJ && this.save()
      }
      update_campaign_params() {
        const JJ = null == oZ ? void 0 : oZ.URL;
        if (JJ === this._campaign_params_url) return;
        const ZJ = Ux(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          cJ = !Lc(fW(ZJ));
        return cJ && this.register(ZJ), this._campaign_params_url = JJ, cJ ? ZJ : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const JJ = null == oZ ? void 0 : oZ.referrer;
          return JJ ? ox(JJ) : {}
        }())
      }
      update_referrer_info() {
        var JJ;
        this.register_once({
          $referrer: eF(),
          $referring_domain: (null == oZ ? void 0 : oZ.referrer) && (null === (JJ = Nx(oZ.referrer)) || void 0 === JJ ? void 0 : JJ.host) || cF
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const JJ = sF(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [AZ]: this._storesIdentityInCookie ? {
            r: iF(JJ.r),
            u: JJ.u ? iF(JJ.u) : void 0
          } : JJ
        }, void 0)
      }
      get_initial_props() {
        const JJ = {};
        DW([LZ, wZ], (ZJ => {
          const cJ = this.props[ZJ];
          cJ && DW(cJ, (function(ZJ, cJ) {
            JJ["$initial_" + Cc(cJ)] = ZJ
          }))
        }));
        const ZJ = this.props[AZ];
        if (ZJ) {
          const cJ = function(JJ) {
            const ZJ = nF(JJ, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              cJ = {};
            return DW(ZJ, (function(JJ, ZJ) {
              cJ[`$initial_${Cc(ZJ)}`] = JJ
            })), cJ
          }(ZJ, this._config.disable_capture_url_hashes);
          BW(JJ, cJ)
        }
        return JJ
      }
      safe_merge(JJ) {
        return DW(this.props, (function(ZJ, cJ) {
          cJ in JJ || (JJ[cJ] = ZJ)
        })), JJ
      }
      update_config(JJ, ZJ, cJ) {
        const eJ = JJ.persistence !== ZJ.persistence,
          sJ = !((JJ, ZJ) => {
            if (JJ.length !== ZJ.length) return !1;
            const cJ = [...JJ].sort(),
              eJ = [...ZJ].sort();
            return cJ.every(((JJ, ZJ) => JJ === eJ[ZJ]))
          })(JJ.cookie_persisted_properties || [], ZJ.cookie_persisted_properties || []),
          nJ = eJ || sJ,
          WJ = JJ.cookieWinsOnConflict !== ZJ.cookieWinsOnConflict,
          PJ = JJ.disable_persistence || !!cJ,
          xJ = !!this._disabled && !PJ;
        PJ || this._syncCookieProperties(ZJ, xJ), this._config = JJ, !PJ && (eJ || sJ || WJ) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(Is(Is({}, JJ), {}, {
          cookie_persisted_properties: ZJ.cookie_persisted_properties
        }), xJ));
        const FJ = nJ || WJ ? this._buildStorage(JJ) : this.Nt;
        this._truncateExistingPersonInfoForCookie();
        const iJ = this._resolveSplitStorage(JJ),
          hJ = nJ || iJ !== this._splitStorage,
          SJ = !PJ && (hJ || JJ.cross_subdomain_cookie !== this._cross_subdomain || JJ.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(xJ);
        this._storageMigrationInProgress = hJ;
        try {
          if (this._default_expiry = this._expire_days = JJ.cookie_expiration, this.set_disabled(PJ), this.set_cross_subdomain(JJ.cross_subdomain_cookie), this.set_secure(JJ.secure_cookie), hJ) {
            const JJ = this.props;
            this.clear(), this.Nt = FJ, this._splitStorage = iJ, this.props = JJ, this.save()
          } else WJ && (this.Nt = FJ, PJ || (delete this._slotState[hF], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, SJ && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const JJ = this.props[AZ];
        if (!this._storesIdentityInCookie || !wc(JJ) || "string" != typeof JJ.r) return;
        const ZJ = iF(JJ.r),
          cJ = "string" == typeof JJ.u ? iF(JJ.u) : JJ.u;
        ZJ === JJ.r && cJ === JJ.u || this._setProp(AZ, Is(Is({}, JJ), {}, {
          r: ZJ,
          u: cJ
        }))
      }
      set_disabled(JJ) {
        this._disabled = JJ, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(JJ) {
        JJ !== this._cross_subdomain && (this._cross_subdomain = JJ, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(JJ) {
        JJ !== this._secure && (this._secure = JJ, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(JJ, ZJ) {
        const cJ = this.props.__timers || {};
        cJ[JJ] = ZJ, this._setProp(GJ, cJ), this.save()
      }
      remove_event_timer(JJ) {
        const ZJ = this.props.__timers || {},
          cJ = ZJ[JJ];
        return Ac(cJ) || (delete ZJ[JJ], this._setProp(GJ, ZJ), this.save()), cJ
      }
      get_property(JJ) {
        return this.props[JJ]
      }
      set_property(JJ, ZJ) {
        this._setProp(JJ, ZJ), this.save()
      }
      _setProp(JJ, ZJ) {
        let cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var eJ;
        const sJ = this.props[JJ];
        this.props[JJ] = ZJ, cJ && ("distinct_id" !== JJ && "$user_state" !== JJ || sJ === ZJ || (this._localIdentityChangePending = !0), tF(JJ) && !gF(sJ, ZJ) && this._metaIdentifierChangePending.add(JJ), this._markPendingCrossTabFeatureFlagChanges(JJ, sJ, ZJ), (null === (eJ = Mx(JJ)) || void 0 === eJ ? void 0 : eJ.volatile) || this._markGroupDirty(JJ))
      }
      _deleteProp(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[JJ], ZJ && (RF(JJ) && this._setCrossTabFeatureFlagChangesPending(JJ, !0), tF(JJ) && this._metaIdentifierChangePending.add(JJ), this._markGroupDirty(JJ))
      }
      _markGroupDirty(JJ) {
        var ZJ;
        const cJ = null === (ZJ = Mx(JJ)) || void 0 === ZJ ? void 0 : ZJ.storageGroup;
        cJ && (this._slotWriteState(cJ).Wt = !0)
      }
      _slotWriteState(JJ) {
        return this._slotState[JJ] || (this._slotState[JJ] = {})
      }
    };
    const IF = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      wF = "events",
      LF = "cancelEvents",
      AF = "popover",
      bF = "api",
      EF = "widget",
      HF = "survey shown",
      aF = "survey dismissed",
      vF = "survey sent",
      zF = "$survey_id",
      QF = "$survey_iteration",
      VF = "$survey_last_seen_date",
      GF = "popover",
      kF = "inline";

    function dF(JJ) {
      let ZJ = !0;
      return {
        dispose() {
          if (ZJ) {
            ZJ = !1;
            const cJ = JJ();
            cJ && Ic(cJ.then) && cJ.then(void 0, (() => {}))
          }
        }
      }
    }
    const MF = "product tour shown",
      YF = "$product_tour_last_seen_date",
      uF = "$product_tour_type",
      OF = NW("[RateLimiter]");
    var KF = class {
      constructor(JJ) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = JJ => {
          const ZJ = JJ.text;
          if (ZJ && ZJ.length) try {
            (JSON.parse(ZJ).quota_limited || []).forEach((JJ => {
              OF.info(`${JJ||"events"} is quota limited.`), this.serverLimits[JJ] = (new Date).getTime() + 6e4
            }))
          } catch (JJ) {
            return void OF.warn(`could not rate limit - continuing. Error: "${null==JJ?void 0:JJ.message}"`, {
              text: ZJ
            })
          }
        }, this.instance = JJ, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var JJ;
        return (null === (JJ = this.instance.config.rate_limiting) || void 0 === JJ ? void 0 : JJ.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var JJ;
        return Math.max((null === (JJ = this.instance.config.rate_limiting) || void 0 === JJ ? void 0 : JJ.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var ZJ, cJ, eJ;
        const {
          captureEventsBurstLimit: sJ,
          captureEventsPerSecond: nJ
        } = this, WJ = (new Date).getTime(), PJ = null !== (ZJ = null === (cJ = this.instance.persistence) || void 0 === cJ ? void 0 : cJ.get_property("$capture_rate_limit")) && void 0 !== ZJ ? ZJ : {
          tokens: sJ,
          last: WJ
        };
        PJ.tokens += (WJ - PJ.last) / 1e3 * nJ, PJ.last = WJ, PJ.tokens > sJ && (PJ.tokens = sJ);
        const xJ = 1 > PJ.tokens;
        if (xJ || JJ || (PJ.tokens = Math.max(0, PJ.tokens - 1)), xJ && !JJ) {
          const JJ = (vc(PJ.dropped) ? PJ.dropped : 0) + 1;
          PJ.dropped = JJ, !this.lastEventRateLimited && this._captureWarning(JJ) && (PJ.dropped = 0)
        }
        return this.lastEventRateLimited = xJ, null === (eJ = this.instance.persistence) || void 0 === eJ || eJ.set_property("$capture_rate_limit", PJ), {
          isRateLimited: xJ,
          remainingTokens: PJ.tokens
        }
      }
      _isPropertyAllowed(JJ) {
        const ZJ = this.instance.config.property_denylist;
        return !jc(ZJ) || !ZJ.includes(JJ)
      }
      _triggeringPage() {
        var JJ;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == Jc ? void 0 : Jc.pathname)) return `${null!==(JJ=Jc.origin)&&void 0!==JJ?JJ:""}${Jc.pathname}`
      }
      _captureWarning(JJ) {
        var ZJ, cJ;
        const {
          captureEventsBurstLimit: eJ,
          captureEventsPerSecond: sJ
        } = this, nJ = this._triggeringPage(), WJ = this._isPropertyAllowed("$session_id") ? null === (ZJ = (cJ = this.instance).get_session_id) || void 0 === ZJ ? void 0 : ZJ.call(cJ) : void 0, PJ = [`${JJ} event(s) dropped since the last warning`, nJ ? `triggered on ${nJ}` : void 0, WJ ? `session ${WJ}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${PJ}. Config is set to ${sJ} events per second and ${eJ} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(JJ) {
        const ZJ = this.serverLimits[JJ || "events"] || !1;
        return !1 !== ZJ && (new Date).getTime() < ZJ
      }
    };
    const lF = NW("[RemoteConfig]");
    var NF = class {
      constructor(JJ) {
        this._instance = JJ
      }
      get remoteConfig() {
        var JJ;
        return null === (JJ = Pc._POSTHOG_REMOTE_CONFIG) || void 0 === JJ || null === (JJ = JJ[this._instance.config.token]) || void 0 === JJ ? void 0 : JJ.config
      }
      _loadRemoteConfigJs(JJ) {
        var ZJ, cJ, eJ;
        (null === (ZJ = Pc.__PosthogExtensions__) || void 0 === ZJ ? void 0 : ZJ.loadExternalDependency) ? null === (cJ = Pc.__PosthogExtensions__) || void 0 === cJ || null === (eJ = cJ.loadExternalDependency) || void 0 === eJ || eJ.call(cJ, this._instance, "remote-config", (() => JJ(this.remoteConfig))): JJ()
      }
      _loadRemoteConfigJSON(JJ) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: JJ
        })
      }
      load() {
        try {
          if (this.remoteConfig) return lF.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void lF.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((JJ => {
            if (!JJ) return lF.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((JJ => {
              this._onRemoteConfig(JJ.json, JJ)
            }));
            this._onRemoteConfig(JJ)
          }))
        } catch (eJ) {
          lF.error("Error loading remote config", eJ), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(JJ, ZJ) {
        !JJ && ZJ && (0 === ZJ.statusCode ? ZJ.error || lF.warn("Failed to fetch remote config from PostHog.") : lF.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(JJ ? {
            ok: !0,
            config: JJ
          } : {
            ok: !1
          })
        } catch (JJ) {
          lF.error("Error applying remote config", JJ)
        }
        if (!1 !== (null == JJ ? void 0 : JJ.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var cJ;
          null === (cJ = this._instance.featureFlags) || void 0 === cJ || cJ.ensureFlagsLoaded()
        } catch (JJ) {
          lF.error("Error loading feature flags", JJ)
        }
      }
    };
    var yF = Uint8Array,
      DF = Uint16Array,
      BF = Uint32Array,
      rF = new yF([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      mF = new yF([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      fF = new yF([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      XF = function(JJ, ZJ) {
        for (var cJ = new DF(31), eJ = 0; 31 > eJ; ++eJ) cJ[eJ] = ZJ += 1 << JJ[eJ - 1];
        var sJ = new BF(cJ[30]);
        for (eJ = 1; 30 > eJ; ++eJ)
          for (var nJ = cJ[eJ]; cJ[eJ + 1] > nJ; ++nJ) sJ[nJ] = nJ - cJ[eJ] << 5 | eJ;
        return [cJ, sJ]
      },
      UF = XF(rF, 2),
      TF = UF[1];
    UF[0][28] = 258, TF[258] = 28;
    for (var oF = XF(mF, 0)[1], Ji = new DF(32768), Zi = 0; 32768 > Zi; ++Zi) {
      var ci = (43690 & Zi) >>> 1 | (21845 & Zi) << 1;
      Ji[Zi] = ((65280 & (ci = (61680 & (ci = (52428 & ci) >>> 2 | (13107 & ci) << 2)) >>> 4 | (3855 & ci) << 4)) >>> 8 | (255 & ci) << 8) >>> 1
    }
    var ei = function(JJ, ZJ, cJ) {
        for (var eJ = JJ.length, sJ = 0, nJ = new DF(ZJ); eJ > sJ; ++sJ) ++nJ[JJ[sJ] - 1];
        var WJ, PJ = new DF(ZJ);
        for (sJ = 0; ZJ > sJ; ++sJ) PJ[sJ] = PJ[sJ - 1] + nJ[sJ - 1] << 1;
        if (cJ) {
          WJ = new DF(1 << ZJ);
          var xJ = 15 - ZJ;
          for (sJ = 0; eJ > sJ; ++sJ)
            if (JJ[sJ])
              for (var FJ = sJ << 4 | JJ[sJ], iJ = ZJ - JJ[sJ], hJ = PJ[JJ[sJ] - 1]++ << iJ, SJ = hJ | (1 << iJ) - 1; SJ >= hJ; ++hJ) WJ[Ji[hJ] >>> xJ] = FJ
        } else
          for (WJ = new DF(eJ), sJ = 0; eJ > sJ; ++sJ) WJ[sJ] = Ji[PJ[JJ[sJ] - 1]++] >>> 15 - JJ[sJ];
        return WJ
      },
      si = new yF(288);
    for (Zi = 0; 144 > Zi; ++Zi) si[Zi] = 8;
    for (Zi = 144; 256 > Zi; ++Zi) si[Zi] = 9;
    for (Zi = 256; 280 > Zi; ++Zi) si[Zi] = 7;
    for (Zi = 280; 288 > Zi; ++Zi) si[Zi] = 8;
    var ni = new yF(32);
    for (Zi = 0; 32 > Zi; ++Zi) ni[Zi] = 5;
    var Wi = ei(si, 9, 0),
      Pi = ei(ni, 5, 0),
      xi = function(JJ) {
        return (JJ / 8 | 0) + (7 & JJ && 1)
      },
      Fi = function(JJ, ZJ, cJ) {
        (null == ZJ || 0 > ZJ) && (ZJ = 0), (null == cJ || cJ > JJ.length) && (cJ = JJ.length);
        var eJ = new(JJ instanceof DF ? DF : JJ instanceof BF ? BF : yF)(cJ - ZJ);
        return eJ.set(JJ.subarray(ZJ, cJ)), eJ
      },
      ii = function(JJ, ZJ, cJ) {
        var eJ = ZJ / 8 | 0;
        JJ[eJ] |= cJ <<= 7 & ZJ, JJ[eJ + 1] |= cJ >>> 8
      },
      Si = function(JJ, ZJ, cJ) {
        var eJ = ZJ / 8 | 0;
        JJ[eJ] |= cJ <<= 7 & ZJ, JJ[eJ + 1] |= cJ >>> 8, JJ[eJ + 2] |= cJ >>> 16
      },
      Ri = function(JJ, ZJ) {
        for (var cJ = [], eJ = 0; JJ.length > eJ; ++eJ) JJ[eJ] && cJ.push({
          s: eJ,
          f: JJ[eJ]
        });
        var sJ = cJ.length,
          nJ = cJ.slice();
        if (!sJ) return [new yF(0), 0];
        if (1 == sJ) {
          var WJ = new yF(cJ[0].s + 1);
          return WJ[cJ[0].s] = 1, [WJ, 1]
        }
        cJ.sort((function(JJ, ZJ) {
          return JJ.f - ZJ.f
        })), cJ.push({
          s: -1,
          f: 25001
        });
        var PJ = cJ[0],
          xJ = cJ[1],
          FJ = 0,
          iJ = 1,
          hJ = 2;
        for (cJ[0] = {
            s: -1,
            f: PJ.f + xJ.f,
            l: PJ,
            r: xJ
          }; iJ != sJ - 1;) PJ = cJ[cJ[hJ].f > cJ[FJ].f ? FJ++ : hJ++], xJ = cJ[FJ != iJ && cJ[hJ].f > cJ[FJ].f ? FJ++ : hJ++], cJ[iJ++] = {
          s: -1,
          f: PJ.f + xJ.f,
          l: PJ,
          r: xJ
        };
        var SJ = nJ[0].s;
        for (eJ = 1; sJ > eJ; ++eJ) nJ[eJ].s > SJ && (SJ = nJ[eJ].s);
        var RJ = new DF(SJ + 1),
          CJ = Ci(cJ[iJ - 1], RJ, 0);
        if (CJ > ZJ) {
          eJ = 0;
          var tJ = 0,
            gJ = CJ - ZJ,
            pJ = 1 << gJ;
          for (nJ.sort((function(JJ, ZJ) {
              return RJ[ZJ.s] - RJ[JJ.s] || JJ.f - ZJ.f
            })); sJ > eJ; ++eJ) {
            var qJ = nJ[eJ].s;
            if (ZJ >= RJ[qJ]) break;
            tJ += pJ - (1 << CJ - RJ[qJ]), RJ[qJ] = ZJ
          }
          for (tJ >>>= gJ; tJ > 0;) {
            var jJ = nJ[eJ].s;
            ZJ > RJ[jJ] ? tJ -= 1 << ZJ - RJ[jJ]++ - 1 : ++eJ
          }
          for (; eJ >= 0 && tJ; --eJ) {
            var IJ = nJ[eJ].s;
            RJ[IJ] == ZJ && (--RJ[IJ], ++tJ)
          }
          CJ = ZJ
        }
        return [new yF(RJ), CJ]
      },
      Ci = function(JJ, ZJ, cJ) {
        return -1 == JJ.s ? Math.max(Ci(JJ.l, ZJ, cJ + 1), Ci(JJ.r, ZJ, cJ + 1)) : ZJ[JJ.s] = cJ
      },
      ti = function(JJ) {
        for (var ZJ = JJ.length; ZJ && !JJ[--ZJ];);
        for (var cJ = new DF(++ZJ), eJ = 0, sJ = JJ[0], nJ = 1, WJ = function(JJ) {
            cJ[eJ++] = JJ
          }, PJ = 1; ZJ >= PJ; ++PJ)
          if (JJ[PJ] == sJ && PJ != ZJ) ++nJ;
          else {
            if (!sJ && nJ > 2) {
              for (; nJ > 138; nJ -= 138) WJ(32754);
              nJ > 2 && (WJ(nJ > 10 ? nJ - 11 << 5 | 28690 : nJ - 3 << 5 | 12305), nJ = 0)
            } else if (nJ > 3) {
              for (WJ(sJ), --nJ; nJ > 6; nJ -= 6) WJ(8304);
              nJ > 2 && (WJ(nJ - 3 << 5 | 8208), nJ = 0)
            }
            for (; nJ--;) WJ(sJ);
            nJ = 1, sJ = JJ[PJ]
          } return [cJ.subarray(0, eJ), ZJ]
      },
      gi = function(JJ, ZJ) {
        for (var cJ = 0, eJ = 0; ZJ.length > eJ; ++eJ) cJ += JJ[eJ] * ZJ[eJ];
        return cJ
      },
      qi = function(JJ, ZJ, cJ) {
        var eJ = cJ.length,
          sJ = xi(ZJ + 2);
        JJ[sJ] = 255 & eJ, JJ[sJ + 1] = eJ >>> 8, JJ[sJ + 2] = 255 ^ JJ[sJ], JJ[sJ + 3] = 255 ^ JJ[sJ + 1];
        for (var nJ = 0; eJ > nJ; ++nJ) JJ[sJ + nJ + 4] = cJ[nJ];
        return 8 * (sJ + 4 + eJ)
      },
      ji = function(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ) {
        ii(ZJ, iJ++, cJ), ++sJ[256];
        for (var hJ = Ri(sJ, 15), SJ = hJ[0], RJ = hJ[1], CJ = Ri(nJ, 15), tJ = CJ[0], gJ = CJ[1], pJ = ti(SJ), qJ = pJ[0], jJ = pJ[1], IJ = ti(tJ), wJ = IJ[0], LJ = IJ[1], AJ = new DF(19), bJ = 0; qJ.length > bJ; ++bJ) AJ[31 & qJ[bJ]]++;
        for (bJ = 0; wJ.length > bJ; ++bJ) AJ[31 & wJ[bJ]]++;
        for (var EJ = Ri(AJ, 7), HJ = EJ[0], aJ = EJ[1], vJ = 19; vJ > 4 && !HJ[fF[vJ - 1]]; --vJ);
        var zJ, QJ, VJ, GJ, kJ = FJ + 5 << 3,
          dJ = gi(sJ, si) + gi(nJ, ni) + WJ,
          MJ = gi(sJ, SJ) + gi(nJ, tJ) + WJ + 14 + 3 * vJ + gi(AJ, HJ) + (2 * AJ[16] + 3 * AJ[17] + 7 * AJ[18]);
        if (dJ >= kJ && MJ >= kJ) return qi(ZJ, iJ, JJ.subarray(xJ, xJ + FJ));
        if (ii(ZJ, iJ, 1 + (dJ > MJ)), iJ += 2, dJ > MJ) {
          zJ = ei(SJ, RJ, 0), QJ = SJ, VJ = ei(tJ, gJ, 0), GJ = tJ;
          var YJ = ei(HJ, aJ, 0);
          for (ii(ZJ, iJ, jJ - 257), ii(ZJ, iJ + 5, LJ - 1), ii(ZJ, iJ + 10, vJ - 4), iJ += 14, bJ = 0; vJ > bJ; ++bJ) ii(ZJ, iJ + 3 * bJ, HJ[fF[bJ]]);
          iJ += 3 * vJ;
          for (var uJ = [qJ, wJ], OJ = 0; 2 > OJ; ++OJ) {
            var KJ = uJ[OJ];
            for (bJ = 0; KJ.length > bJ; ++bJ) ii(ZJ, iJ, YJ[lJ = 31 & KJ[bJ]]), iJ += HJ[lJ], lJ > 15 && (ii(ZJ, iJ, KJ[bJ] >>> 5 & 127), iJ += KJ[bJ] >>> 12)
          }
        } else zJ = Wi, QJ = si, VJ = Pi, GJ = ni;
        for (bJ = 0; PJ > bJ; ++bJ)
          if (eJ[bJ] > 255) {
            var lJ;
            Si(ZJ, iJ, zJ[257 + (lJ = eJ[bJ] >>> 18 & 31)]), iJ += QJ[lJ + 257], lJ > 7 && (ii(ZJ, iJ, eJ[bJ] >>> 23 & 31), iJ += rF[lJ]);
            var NJ = 31 & eJ[bJ];
            Si(ZJ, iJ, VJ[NJ]), iJ += GJ[NJ], NJ > 3 && (Si(ZJ, iJ, eJ[bJ] >>> 5 & 8191), iJ += mF[NJ])
          } else Si(ZJ, iJ, zJ[eJ[bJ]]), iJ += QJ[eJ[bJ]];
        return Si(ZJ, iJ, zJ[256]), iJ + QJ[256]
      },
      Ii = new BF([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      wi = (new yF(0), function() {
        for (var JJ = new BF(256), ZJ = 0; 256 > ZJ; ++ZJ) {
          for (var cJ = ZJ, eJ = 9; --eJ;) cJ = (1 & cJ && 3988292384) ^ cJ >>> 1;
          JJ[ZJ] = cJ
        }
        return JJ
      }()),
      Li = function(JJ, ZJ, cJ) {
        for (; cJ; ++ZJ) JJ[ZJ] = cJ, cJ >>>= 8
      };
    const Ai = !!cc || !!Zc,
      bi = new WeakMap,
      Ei = "text/plain";
    let Hi = 0,
      ai = !1;
    const vi = (JJ, ZJ) => {
        const [cJ, eJ] = JJ.split("#"), [sJ, nJ] = cJ.split("?");
        if (!nJ) return JJ;
        const WJ = nJ.split("&").filter((JJ => JJ.split("=")[0] !== ZJ)).join("&");
        return `${sJ}${WJ?`?${WJ}`:""}${eJ?`#${eJ}`:""}`
      },
      zi = function(JJ, ZJ) {
        let cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var eJ;
        const [sJ, nJ] = JJ.split("?"), WJ = Is({}, ZJ), PJ = null !== (eJ = null == nJ ? void 0 : nJ.split("&").map((JJ => {
          var ZJ;
          const [eJ, sJ] = JJ.split("="), nJ = cJ && null !== (ZJ = WJ[eJ]) && void 0 !== ZJ ? ZJ : sJ;
          return delete WJ[eJ], `${eJ}=${nJ}`
        }))) && void 0 !== eJ ? eJ : [], xJ = function(JJ) {
          let ZJ, cJ, eJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const sJ = [];
          return DW(JJ, (function(JJ, eJ) {
            Ac(JJ) || Ac(eJ) || "undefined" === eJ || (ZJ = encodeURIComponent((JJ => JJ instanceof File)(JJ) ? JJ.name : JJ.toString()), cJ = encodeURIComponent(eJ), sJ[sJ.length] = cJ + "=" + ZJ)
          })), sJ.join(eJ)
        }(WJ);
        return xJ && PJ.push(xJ), PJ.length > 0 ? `${sJ}?${PJ.join("&")}` : sJ
      },
      Qi = JJ => {
        if (JJ._encodedBody) return JJ._encodedBody;
        const {
          data: ZJ,
          compression: cJ
        } = JJ;
        if (!ZJ) return;
        if (cJ === IF.GZipJS) {
          const JJ = function(JJ, ZJ) {
            void 0 === ZJ && (ZJ = {});
            var cJ = function() {
                var JJ = 4294967295;
                return {
                  p(ZJ) {
                    for (var cJ = JJ, eJ = 0; ZJ.length > eJ; ++eJ) cJ = wi[255 & cJ ^ ZJ[eJ]] ^ cJ >>> 8;
                    JJ = cJ
                  },
                  d: () => 4294967295 ^ JJ
                }
              }(),
              eJ = JJ.length;
            cJ.p(JJ);
            var sJ, nJ, WJ, PJ, xJ = (PJ = 10 + ((sJ = ZJ).filename && sJ.filename.length + 1 || 0), function(JJ, ZJ, cJ, eJ, sJ, nJ) {
                var WJ = JJ.length,
                  PJ = new yF(eJ + WJ + 5 * (1 + Math.floor(WJ / 7e3)) + 8),
                  xJ = PJ.subarray(eJ, PJ.length - 8),
                  FJ = 0;
                if (!ZJ || 8 > WJ)
                  for (var iJ = 0; WJ >= iJ; iJ += 65535) {
                    var hJ = iJ + 65535;
                    WJ > hJ ? FJ = qi(xJ, FJ, JJ.subarray(iJ, hJ)) : (xJ[iJ] = nJ, FJ = qi(xJ, FJ, JJ.subarray(iJ, WJ)))
                  } else {
                    for (var SJ = Ii[ZJ - 1], RJ = SJ >>> 13, CJ = 8191 & SJ, tJ = (1 << cJ) - 1, gJ = new DF(32768), pJ = new DF(tJ + 1), qJ = Math.ceil(cJ / 3), jJ = 2 * qJ, IJ = function(ZJ) {
                        return (JJ[ZJ] ^ JJ[ZJ + 1] << qJ ^ JJ[ZJ + 2] << jJ) & tJ
                      }, wJ = new BF(25e3), LJ = new DF(288), AJ = new DF(32), bJ = 0, EJ = 0, HJ = (iJ = 0, 0), aJ = 0, vJ = 0; WJ > iJ; ++iJ) {
                      var zJ = IJ(iJ),
                        QJ = 32767 & iJ,
                        VJ = pJ[zJ];
                      if (gJ[QJ] = VJ, pJ[zJ] = QJ, iJ >= aJ) {
                        var GJ = WJ - iJ;
                        if ((bJ > 7e3 || HJ > 24576) && GJ > 423) {
                          FJ = ji(JJ, xJ, 0, wJ, LJ, AJ, EJ, HJ, vJ, iJ - vJ, FJ), HJ = bJ = EJ = 0, vJ = iJ;
                          for (var kJ = 0; 286 > kJ; ++kJ) LJ[kJ] = 0;
                          for (kJ = 0; 30 > kJ; ++kJ) AJ[kJ] = 0
                        }
                        var dJ = 2,
                          MJ = 0,
                          YJ = CJ,
                          uJ = QJ - VJ & 32767;
                        if (GJ > 2 && zJ == IJ(iJ - uJ))
                          for (var OJ = Math.min(RJ, GJ) - 1, KJ = Math.min(32767, iJ), lJ = Math.min(258, GJ); KJ >= uJ && --YJ && QJ != VJ;) {
                            if (JJ[iJ + dJ] == JJ[iJ + dJ - uJ]) {
                              for (var NJ = 0; lJ > NJ && JJ[iJ + NJ] == JJ[iJ + NJ - uJ]; ++NJ);
                              if (NJ > dJ) {
                                if (dJ = NJ, MJ = uJ, NJ > OJ) break;
                                var yJ = Math.min(uJ, NJ - 2),
                                  DJ = 0;
                                for (kJ = 0; yJ > kJ; ++kJ) {
                                  var BJ = iJ - uJ + kJ + 32768 & 32767,
                                    rJ = BJ - gJ[BJ] + 32768 & 32767;
                                  rJ > DJ && (DJ = rJ, VJ = BJ)
                                }
                              }
                            }
                            uJ += (QJ = VJ) - (VJ = gJ[QJ]) + 32768 & 32767
                          }
                        if (MJ) {
                          wJ[HJ++] = 268435456 | TF[dJ] << 18 | oF[MJ];
                          var mJ = 31 & TF[dJ],
                            fJ = 31 & oF[MJ];
                          EJ += rF[mJ] + mF[fJ], ++LJ[257 + mJ], ++AJ[fJ], aJ = iJ + dJ, ++bJ
                        } else wJ[HJ++] = JJ[iJ], ++LJ[JJ[iJ]]
                      }
                    }
                    FJ = ji(JJ, xJ, nJ, wJ, LJ, AJ, EJ, HJ, vJ, iJ - vJ, FJ)
                  }
                return Fi(PJ, 0, eJ + xi(FJ) + 8)
              }(nJ = JJ, null == (WJ = ZJ).level ? 6 : WJ.level, null == WJ.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(nJ.length)))) : 12 + WJ.mem, PJ, 0, !0)),
              FJ = xJ.length;
            return function(JJ, ZJ) {
              var cJ = ZJ.filename;
              if (JJ[0] = 31, JJ[1] = 139, JJ[2] = 8, JJ[8] = 2 > ZJ.level ? 4 : 9 == ZJ.level ? 2 : 0, JJ[9] = 3, 0 != ZJ.mtime && Li(JJ, 4, Math.floor(new Date(ZJ.mtime || Date.now()) / 1e3)), cJ) {
                JJ[3] = 8;
                for (var eJ = 0; cJ.length >= eJ; ++eJ) JJ[eJ + 10] = cJ.charCodeAt(eJ)
              }
            }(xJ, ZJ), Li(xJ, FJ - 8, cJ.d()), Li(xJ, FJ - 4, eJ), xJ
          }(function(JJ) {
            var ZJ = JJ.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(JJ);
            for (var cJ = new yF(JJ.length + (JJ.length >>> 1)), eJ = 0, sJ = function(JJ) {
                cJ[eJ++] = JJ
              }, nJ = 0; ZJ > nJ; ++nJ) {
              if (eJ + 5 > cJ.length) {
                var WJ = new yF(eJ + 8 + (ZJ - nJ << 1));
                WJ.set(cJ), cJ = WJ
              }
              var PJ = JJ.charCodeAt(nJ);
              128 > PJ ? sJ(PJ) : 2048 > PJ ? (sJ(192 | PJ >>> 6), sJ(128 | 63 & PJ)) : PJ > 55295 && 57344 > PJ ? (sJ(240 | (PJ = 65536 + (1047552 & PJ) | 1023 & JJ.charCodeAt(++nJ)) >>> 18), sJ(128 | PJ >>> 12 & 63), sJ(128 | PJ >>> 6 & 63), sJ(128 | 63 & PJ)) : (sJ(224 | PJ >>> 12), sJ(128 | PJ >>> 6 & 63), sJ(128 | 63 & PJ))
            }
            return Fi(cJ, 0, eJ)
          }(lx(ZJ)), {
            mtime: 0
          });
          return {
            contentType: Ei,
            body: JJ.buffer.slice(JJ.byteOffset, JJ.byteOffset + JJ.byteLength),
            estimatedSize: JJ.byteLength
          }
        }
        if (cJ === IF.Base64) {
          const JJ = function(JJ) {
              return JJ ? btoa(encodeURIComponent(JJ).replace(/%([0-9A-F]{2})/g, ((JJ, ZJ) => String.fromCharCode(parseInt(ZJ, 16))))) : JJ
            }(lx(ZJ)),
            cJ = (JJ => "data=" + encodeURIComponent("string" == typeof JJ ? JJ : lx(JJ)))(JJ);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: cJ,
            estimatedSize: new Blob([cJ]).size
          }
        }
        const eJ = lx(ZJ);
        return {
          contentType: "application/json",
          body: eJ,
          estimatedSize: new Blob([eJ]).size
        }
      },
      Vi = JJ => {
        const ZJ = () => "sendBeacon" === JJ.transport ? {
          url: zi(JJ.url, {
            compression: IF.Base64
          }),
          encodedBody: Qi(Is(Is({}, JJ), {}, {
            compression: IF.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: vi(JJ.url, "compression"),
          encodedBody: Qi(Is(Is({}, JJ), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let cJ;
        try {
          cJ = Qi(JJ)
        } catch (cJ) {
          if (wn(JJ.compression, yx(JJ.url, "compression"))) return lW.error("Failed to gzip request body, sending uncompressed payload", cJ), ZJ();
          throw cJ
        }
        return cJ && wn(JJ.compression, yx(JJ.url, "compression")) && !((eJ = cJ.body) instanceof ArrayBuffer ? In(new Uint8Array(eJ)) : ArrayBuffer.isView(eJ) && In(new Uint8Array(eJ.buffer, eJ.byteOffset, eJ.byteLength))) ? (ai = !0, ZJ()) : {
          url: JJ.url,
          encodedBody: cJ
        };
        var eJ
      },
      Gi = JJ => {
        try {
          return Vi(JJ)
        } catch (nJ) {
          var ZJ;
          return lW.error(nJ), void(null === (ZJ = JJ.callback) || void 0 === ZJ || ZJ.call(JJ, {
            statusCode: 0,
            error: nJ
          }))
        }
      },
      ki = function() {
        var JJ = yc((function*(JJ) {
          const ZJ = yield function(JJ) {
            return an.apply(this, arguments)
          }(lx(JJ.data), nJ.DEBUG, {
            rethrow: !0
          });
          if (!ZJ) return JJ;
          const cJ = yield ZJ.arrayBuffer();
          return Is(Is({}, JJ), {}, {
            _encodedBody: {
              contentType: Ei,
              body: cJ,
              estimatedSize: cJ.byteLength
            }
          })
        }));
        return function(ZJ) {
          return JJ.apply(this, arguments)
        }
      }(),
      di = /Failed to fetch|NetworkError|Load failed/i,
      Mi = JJ => "TypeError" === (null == JJ ? void 0 : JJ.name) && di.test((null == JJ ? void 0 : JJ.message) || ""),
      Yi = JJ => {
        try {
          const ZJ = function(JJ) {
            let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof JJ || !JJ) return;
            const cJ = JJ.trim(),
              eJ = /^\d+\s*,/.test(cJ) ? cJ.slice(0, cJ.indexOf(",")).trim() : cJ;
            if (/^\d+$/.test(eJ)) {
              const JJ = 1e3 * Math.min(Number(eJ), 300);
              return JJ > 0 ? JJ : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(eJ)) return;
            const sJ = /^\w{3} \w{3} /.test(eJ) ? eJ + " GMT" : eJ,
              nJ = Date.parse(sJ) - ZJ;
            return Number.isFinite(nJ) && nJ > 0 ? Math.min(nJ, Ws) : void 0
          }(JJ());
          return Ac(ZJ) ? void 0 : Math.min(ZJ, 3e4)
        } catch (JJ) {
          return
        }
      },
      ui = JJ => {
        const ZJ = Gi(JJ);
        if (!ZJ) return;
        const cJ = new cc;
        bi.set(cJ, !0);
        const {
          url: eJ,
          encodedBody: sJ
        } = ZJ;
        cJ.open(JJ.method || "GET", eJ, !0);
        const {
          contentType: nJ,
          body: WJ
        } = null != sJ ? sJ : {};
        DW(JJ.headers, (function(JJ, ZJ) {
          cJ.setRequestHeader(ZJ, JJ)
        })), nJ && cJ.setRequestHeader("Content-Type", nJ), JJ.timeout && (cJ.timeout = JJ.timeout), cJ.onreadystatechange = () => {
          if (4 === cJ.readyState) {
            var ZJ;
            const eJ = {
              statusCode: cJ.status,
              text: cJ.responseText
            };
            if (200 === cJ.status) try {
              eJ.json = JSON.parse(cJ.responseText)
            } catch (JJ) {}
            null === (ZJ = JJ.callback) || void 0 === ZJ || ZJ.call(JJ, eJ, Yi((() => cJ.getResponseHeader("Retry-After"))))
          }
        }, cJ.send(WJ)
      },
      Oi = JJ => {
        const ZJ = Gi(JJ);
        if (!ZJ) return;
        const {
          url: cJ,
          encodedBody: eJ
        } = ZJ, {
          contentType: sJ,
          body: nJ,
          estimatedSize: WJ
        } = null != eJ ? eJ : {}, PJ = new Headers;
        DW(JJ.headers, (function(JJ, ZJ) {
          PJ.append(ZJ, JJ)
        })), sJ && PJ.append("Content-Type", sJ);
        let xJ = null,
          FJ = !1;
        if (ec) {
          const ZJ = new ec;
          xJ = {
            signal: ZJ.signal,
            timeout: setTimeout((() => {
              FJ = !0;
              try {
                ZJ.abort(is("AbortError", "PostHog request timed out" + ((cJ = JJ.timeout) ? ` after ${cJ}ms` : "")))
              } catch (JJ) {
                hJ(JJ)
              }
              var cJ
            }), JJ.timeout)
          }
        }
        let iJ = !1;
        const hJ = ZJ => {
          var cJ;
          iJ || (iJ = !0, FJ && "AbortError" === (null == ZJ ? void 0 : ZJ.name) || Mi(ZJ) ? lW.warn(ZJ) : lW.error(ZJ), null === (cJ = JJ.callback) || void 0 === cJ || cJ.call(JJ, {
            statusCode: 0,
            error: ZJ
          }))
        };
        let SJ = 0;
        const RJ = () => {
          Hi -= SJ, SJ = 0, xJ && clearTimeout(xJ.timeout)
        };
        try {
          const ZJ = Is({
              method: (null == JJ ? void 0 : JJ.method) || "GET",
              headers: PJ,
              referrerPolicy: "strict-origin",
              body: nJ,
              signal: null == xJ ? void 0 : xJ.signal
            }, JJ.fetchOptions),
            eJ = null != WJ ? WJ : Ac(nJ) ? 0 : void 0;
          ZJ.keepalive = "POST" === ZJ.method && !JJ._keepaliveDisabled && !1 !== ZJ.keepalive && ZJ.body === nJ && !Ac(eJ) && eJ >= 0 && 52428.8 > Hi + eJ, ZJ.keepalive && (SJ = eJ, Hi += SJ), Zc(cJ, ZJ).then((ZJ => ZJ.text().then((cJ => {
            var eJ;
            if (iJ) return;
            const sJ = {
              statusCode: ZJ.status,
              text: cJ
            };
            if (200 === ZJ.status) try {
              sJ.json = JSON.parse(cJ)
            } catch (JJ) {
              lW.error(JJ)
            }
            iJ = !0, RJ(), null === (eJ = JJ.callback) || void 0 === eJ || eJ.call(JJ, sJ, Yi((() => ZJ.headers.get("Retry-After"))))
          })))).catch((JJ => {
            RJ(), hJ(JJ)
          })).finally(RJ)
        } catch (JJ) {
          RJ(), hJ(JJ)
        }
      },
      Ki = JJ => {
        try {
          var ZJ;
          const {
            url: cJ,
            encodedBody: eJ
          } = Vi(JJ), {
            contentType: sJ,
            body: nJ,
            estimatedSize: WJ
          } = null != eJ ? eJ : {};
          if (!nJ) return;
          const PJ = nJ instanceof Blob ? nJ : new Blob([nJ], {
            type: sJ
          });
          if (TZ.sendBeacon(cJ, PJ)) return;
          const xJ = jc(JJ.data) ? JJ.data : null === (ZJ = JJ.data) || void 0 === ZJ ? void 0 : ZJ.batch;
          if (jc(xJ) && xJ.length > 1 && (null != WJ ? WJ : 0) > 16384) {
            const ZJ = Math.ceil(xJ.length / 2),
              cJ = ZJ => jc(JJ.data) ? ZJ : Is(Is({}, JJ.data), {}, {
                batch: ZJ
              });
            return Ki(Is(Is({}, JJ), {}, {
              data: cJ(xJ.slice(0, ZJ))
            })), void Ki(Is(Is({}, JJ), {}, {
              data: cJ(xJ.slice(ZJ))
            }))
          }
          lW.warn(`Beacon of ~${null!=WJ?WJ:0} bytes was rejected by the browser, falling back to ${Zc?"fetch":"XHR"}`), Zc ? Oi(Is(Is({}, JJ), {}, {
            _keepaliveDisabled: !0
          })) : ui(JJ)
        } catch (JJ) {
          lW.warn("Beacon send failed", JJ)
        }
      },
      li = (JJ, ZJ, cJ, eJ) => {
        const sJ = "query" === eJ ? "POST" === ZJ ? "sent_at" : "_" : void 0;
        return zi(cJ === IF.GZipJS ? vi(JJ, "compression") : JJ, Is(Is({}, sJ ? {
          [sJ]: Date.now().toString()
        } : {}), cJ === IF.GZipJS ? {} : {
          compression: cJ
        }))
      },
      Ni = (() => {
        const JJ = [];
        return Zc && JJ.push({
          transport: "fetch",
          method: Oi
        }), cc && JJ.push({
          transport: "XHR",
          method: ui
        }), (null == TZ ? void 0 : TZ.sendBeacon) && JJ.push({
          transport: "sendBeacon",
          method: Ki
        }), JJ
      })();
    let yi = !Ai && -1 === (null == nc ? void 0 : nc.indexOf("MSIE")) && -1 === (null == nc ? void 0 : nc.indexOf("Mozilla"));

    function Di(JJ, ZJ, cJ) {
      var eJ, sJ, nJ;
      cJ && (ZJ = Is(Is({}, ZJ), {}, {
        callback: JJ => cJ(JJ)
      })), JJ.__loaded ? yi ? JJ.__request_queue.push(ZJ) : JJ.rateLimiter.isServerRateLimited(ZJ.batchKey) ? ZJ.fireCallbackOnDrop && (null === (sJ = ZJ.callback) || void 0 === sJ || sJ.call(ZJ, {
        statusCode: 429
      })) : (ZJ.transport = ZJ.transport || JJ.config.api_transport, ZJ.headers = Is(Is({}, JJ.config.request_headers), ZJ.headers), ZJ.compression = "best-available" === ZJ.compression ? null !== (eJ = JJ.compression) && void 0 !== eJ ? eJ : ZJ.compressionFallback : ZJ.compression, (Ac(JJ.config.disable_beacon) ? JJ.config.__preview_disable_beacon : JJ.config.disable_beacon) && (ZJ.disableTransport = ["sendBeacon"]), ZJ.fetchOptions = ZJ.fetchOptions || JJ.config.fetch_options, ((JJ, ZJ) => {
        var cJ, eJ, sJ;
        const nJ = Is(Is({}, JJ), {}, {
          callback: null != ZJ ? ZJ : ZJ => {
            var cJ;
            return null === (cJ = JJ.callback) || void 0 === cJ ? void 0 : cJ.call(JJ, ZJ)
          }
        });
        nJ.timeout = nJ.timeout || 6e4;
        const WJ = null !== (cJ = nJ.transport) && void 0 !== cJ ? cJ : "fetch";
        "sendBeacon" === WJ && Ac(nJ.compression) && nJ.data && (nJ.compression = IF.Base64), "POST" === nJ.method && nJ.data && ("capture-body" === nJ.timestampMode ? nJ.data = (JJ => {
          var ZJ, cJ;
          const eJ = (jc(JJ) ? JJ : [JJ]).map((JJ => Is(Is({}, JJ), JJ.timestamp instanceof Date && !isNaN(JJ.timestamp.getTime()) ? {
              timestamp: JJ.timestamp.toISOString()
            } : {}))),
            sJ = eJ[0];
          return {
            api_key: null !== (ZJ = null == sJ || null === (cJ = sJ.properties) || void 0 === cJ ? void 0 : cJ.token) && void 0 !== ZJ ? ZJ : null == sJ ? void 0 : sJ.token,
            batch: eJ,
            sent_at: (new Date).toISOString()
          }
        })(nJ.data) : "body" === nJ.timestampMode && (nJ.data = function(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return jc(JJ) ? JJ.map((JJ => Is(Is({}, JJ), {}, {
            sent_at: ZJ
          }))) : Is(Is({}, JJ), {}, {
            sent_at: ZJ
          })
        }(nJ.data))), nJ.url = li(nJ.url, nJ.method, nJ.compression, nJ.timestampMode);
        const PJ = Ni.filter((JJ => !nJ.disableTransport || !JJ.transport || !nJ.disableTransport.includes(JJ.transport))),
          xJ = null !== (eJ = null === (sJ = function(JJ, ZJ) {
            for (let cJ = 0; JJ.length > cJ; cJ++)
              if (ZJ(JJ[cJ])) return JJ[cJ]
          }(PJ, (JJ => JJ.transport === WJ))) || void 0 === sJ ? void 0 : sJ.method) && void 0 !== eJ ? eJ : PJ[0].method;
        if (!xJ) throw new Error("No available transport method");
        const FJ = JJ => {
          try {
            xJ(JJ)
          } catch (JJ) {
            var ZJ;
            Mi(JJ) ? lW.warn(JJ) : lW.error(JJ), null === (ZJ = nJ.callback) || void 0 === ZJ || ZJ.call(nJ, {
              statusCode: 0,
              error: JJ
            })
          }
        };
        "sendBeacon" !== WJ && !nJ.preferSyncCompression && nJ.data && nJ.compression === IF.GZipJS && sc && "undefined" != typeof Promise && !ai ? ki(nJ).then((JJ => {
          FJ(JJ)
        })).catch((ZJ => {
          if (Ln(ZJ)) return ai = !0, void FJ(Is(Is({}, nJ), {}, {
            compression: void 0,
            url: li(JJ.url, JJ.method, void 0, JJ.timestampMode)
          }));
          (JJ => {
            if (!JJ || "object" != typeof JJ) return !1;
            const ZJ = "name" in JJ ? String(JJ.name) : "";
            return Ln(JJ) || ZJ === jn
          })(ZJ) && (ai = !0), FJ(nJ)
        })) : FJ(nJ)
      })(ZJ, ((eJ, sJ) => {
        var nJ, WJ, PJ;
        JJ.rateLimiter.checkForLimiting(eJ), 400 > eJ.statusCode || null === (nJ = (WJ = JJ.config).on_request_error) || void 0 === nJ || nJ.call(WJ, eJ), cJ ? cJ(eJ, sJ) : null === (PJ = ZJ.callback) || void 0 === PJ || PJ.call(ZJ, eJ)
      }))) : ZJ.fireCallbackOnDrop && (null === (nJ = ZJ.callback) || void 0 === nJ || nJ.call(ZJ, {
        statusCode: 0
      }))
    }
    var Bi = class {
      constructor(JJ, ZJ) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = mc((null == ZJ ? void 0 : ZJ.flush_interval_ms) || 3e3, 250, 5e3, lW.createLogger("flush interval"), 3e3), this._sendRequest = JJ
      }
      enqueue(JJ) {
        this._queue.push(JJ), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const JJ = this._queue.length > 0 ? this._formatQueue() : {},
          ZJ = Object.values(JJ);
        [...ZJ.filter((JJ => 0 === JJ.url.indexOf("/e"))), ...ZJ.filter((JJ => 0 !== JJ.url.indexOf("/e")))].map((JJ => {
          this._sendRequestSafely(Is(Is({}, JJ), {}, {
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
          const JJ = this._formatQueue();
          for (const ZJ in JJ) this._sendRequestSafely(JJ[ZJ])
        }
      }
      _sendRequestSafely(JJ, ZJ) {
        try {
          this._sendRequest(JJ, ZJ)
        } catch (JJ) {
          lW.error(JJ)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const JJ = {},
          ZJ = {};
        DW(this._queue, (cJ => {
          var eJ;
          const sJ = cJ,
            nJ = ((sJ ? sJ.batchKey : null) || sJ.url) + (sJ.batchGroup ? `:${sJ.batchGroup}` : "");
          Ac(JJ[nJ]) && (JJ[nJ] = Is(Is({}, sJ), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), ZJ[nJ] = []), null === (eJ = JJ[nJ].data) || void 0 === eJ || eJ.push(sJ.data), sJ.callback && ZJ[nJ].push(sJ.callback)
        }));
        for (const cJ in ZJ) {
          const eJ = ZJ[cJ];
          eJ.length && (JJ[cJ].callback = JJ => {
            for (const ZJ of eJ) ZJ(JJ)
          })
        }
        return this._queue = [], JJ
      }
    };
    const ri = ["retriesPerformedSoFar"];
    var mi = class {
        constructor(JJ) {
          this._instance = JJ, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!Ac(XZ) && "onLine" in XZ.navigator) {
            if (this._areWeOnline = XZ.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, oW(XZ, "online", this._onlineListener), oW(XZ, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(JJ, ZJ) {
          let {
            retriesPerformedSoFar: cJ
          } = JJ, eJ = vn(JJ, ri);
          zc(cJ) && (eJ.url = zi(eJ.url, {
            retry_count: cJ
          })), Di(this._instance, ZJ ? Is(Is({}, eJ), {}, {
            transport: ZJ
          }) : eJ, ((JJ, ZJ) => {
            var sJ;
            if (200 !== JJ.statusCode && (400 > JJ.statusCode || JJ.statusCode >= 500)) {
              if ((0 === JJ.statusCode ? 3 : 10) > (null != cJ ? cJ : 0)) return void this._enqueue(Is({
                retriesPerformedSoFar: cJ
              }, eJ), ZJ);
              0 === JJ.statusCode && lW.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=cJ?cJ:0} retries.`)
            }
            null === (sJ = eJ.callback) || void 0 === sJ || sJ.call(eJ, JJ)
          }))
        }
        _enqueue(JJ, ZJ) {
          const cJ = JJ.retriesPerformedSoFar || 0;
          JJ.retriesPerformedSoFar = cJ + 1;
          const eJ = Math.max(function(JJ) {
              const ZJ = 3e3 * Math.pow(2, JJ),
                cJ = ZJ / 2,
                eJ = Math.min(18e5, ZJ),
                sJ = (Math.random() - .5) * (eJ - cJ);
              return Math.ceil(eJ + sJ)
            }(cJ), null != ZJ ? ZJ : 0),
            sJ = Date.now() + eJ;
          this._queue.push({
            retryAt: sJ,
            requestOptions: JJ
          });
          let nJ = `Enqueued failed request for retry in ${eJ}`;
          navigator.onLine || (nJ += " (Browser is offline)"), lW.warn(nJ), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const JJ = Date.now(),
            ZJ = [],
            cJ = this._queue.filter((cJ => JJ > cJ.retryAt || (ZJ.push(cJ), !1)));
          if (this._queue = ZJ, cJ.length > 0)
            for (const {
                requestOptions: eJ
              }
              of cJ) this.retriableRequest(eJ)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, Ac(XZ) || (this._onlineListener && (XZ.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (XZ.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: JJ
            }
            of this._queue) try {
            this._instance._send_request(Is(Is({}, JJ), {}, {
              callback: jc(JJ.data) ? void 0 : JJ.callback,
              transport: "sendBeacon"
            }))
          } catch (eJ) {
            lW.error(eJ)
          }
          this._queue = []
        }
      },
      fi = class {
        constructor(JJ) {
          this._instance = JJ, this._updateScrollData = () => {
            var JJ, ZJ, cJ, eJ;
            this._context || (this._context = {});
            const sJ = this.scrollElement(),
              nJ = this.scrollY(),
              WJ = sJ ? Math.max(0, sJ.scrollHeight - sJ.clientHeight) : 0,
              PJ = nJ + ((null == sJ ? void 0 : sJ.clientHeight) || 0),
              xJ = (null == sJ ? void 0 : sJ.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(nJ), this._context.maxScrollY = Math.max(nJ, null !== (JJ = this._context.maxScrollY) && void 0 !== JJ ? JJ : 0), this._context.maxScrollHeight = Math.max(WJ, null !== (ZJ = this._context.maxScrollHeight) && void 0 !== ZJ ? ZJ : 0), this._context.lastContentY = PJ, this._context.maxContentY = Math.max(PJ, null !== (cJ = this._context.maxContentY) && void 0 !== cJ ? cJ : 0), this._context.maxContentHeight = Math.max(xJ, null !== (eJ = this._context.maxContentHeight) && void 0 !== eJ ? eJ : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const JJ = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), JJ
        }
        startMeasuringScrollPosition() {
          oW(XZ, "scroll", this._updateScrollData, {
            capture: !0
          }), oW(XZ, "scrollend", this._updateScrollData, {
            capture: !0
          }), oW(XZ, "resize", this._updateScrollData)
        }
        scrollElement() {
          var JJ;
          if (!this._scrollRoot) return null == XZ || null === (JJ = XZ.document) || void 0 === JJ ? void 0 : JJ.documentElement;
          {
            const JJ = jc(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const cJ of JJ) {
              var ZJ;
              const JJ = null == XZ || null === (ZJ = XZ.document) || void 0 === ZJ ? void 0 : ZJ.querySelector(cJ);
              if (JJ) return JJ
            }
          }
        }
        _scrollPosition(JJ) {
          var ZJ, cJ;
          const eJ = "y" === JJ ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const JJ = this.scrollElement();
            return JJ && JJ[eJ] || 0
          }
          return XZ ? "y" === JJ ? XZ.scrollY || XZ.pageYOffset || (null === (ZJ = XZ.document) || void 0 === ZJ || null === (ZJ = ZJ.documentElement) || void 0 === ZJ ? void 0 : ZJ.scrollTop) || 0 : XZ.scrollX || XZ.pageXOffset || (null === (cJ = XZ.document) || void 0 === cJ || null === (cJ = cJ.documentElement) || void 0 === cJ ? void 0 : cJ.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const Xi = JJ => sF(null == JJ ? void 0 : JJ.config.mask_personal_data_properties, null == JJ ? void 0 : JJ.config.custom_personal_data_properties, null == JJ ? void 0 : JJ.config.disable_capture_url_hashes);
    var Ui = class {
        constructor(JJ, ZJ, cJ, eJ) {
          this._onSessionIdCallback = JJ => {
            const ZJ = this._getStored();
            if (ZJ && ZJ.sessionId === JJ) return;
            const cJ = {
              sessionId: JJ,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [jZ]: cJ
            })
          }, this._instance = JJ, this._sessionIdManager = ZJ, this._persistence = cJ, this._sessionSourceParamGenerator = eJ || Xi, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[jZ]
        }
        getSetOnceProps() {
          var JJ;
          const ZJ = null === (JJ = this._getStored()) || void 0 === JJ ? void 0 : JJ.props;
          return ZJ ? "r" in ZJ ? nF(ZJ, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: ZJ.referringDomain,
            $pathname: ZJ.initialPathName,
            utm_source: ZJ.utm_source,
            utm_campaign: ZJ.utm_campaign,
            utm_medium: ZJ.utm_medium,
            utm_content: ZJ.utm_content,
            utm_term: ZJ.utm_term
          } : {}
        }
        getSessionProps() {
          const JJ = {};
          return DW(fW(this.getSetOnceProps()), ((ZJ, cJ) => {
            "$current_url" === cJ && (cJ = "url"), JJ[`$session_entry_${Cc(cJ)}`] = ZJ
          })), JJ
        }
      },
      Ti = class {
        on(JJ, ZJ) {
          return this._events[JJ] || (this._events[JJ] = []), this._events[JJ].push(ZJ), () => {
            this._events[JJ] = this._events[JJ].filter((JJ => JJ !== ZJ))
          }
        }
        emit(JJ, ZJ) {
          for (const cJ of this._events[JJ] || []) cJ(ZJ);
          for (const cJ of this._events["*"] || []) cJ(JJ, ZJ)
        }
        constructor() {
          this._events = {}
        }
      };
    const oi = NW("[SessionId]"),
      Jh = 864e5;
    var Zh = class {
      on(JJ, ZJ) {
        return this._eventEmitter.on(JJ, ZJ)
      }
      constructor(JJ, ZJ, cJ) {
        var eJ;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new Ti, this._sessionHasBeenIdleTooLong = (JJ, ZJ) => !(!zc(JJ) || !zc(ZJ)) && Math.abs(JJ - ZJ) > this.sessionTimeoutMs, !JJ.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === JJ.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = JJ.config, this._persistence = JJ.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = ZJ || PP, this._windowIdGenerator = cJ || PP;
        const sJ = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * mc(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, oi.createLogger("session_idle_timeout_seconds"), 1800), JJ.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + sJ + "_window_id", this._primary_window_exists_storage_key = "ph_" + sJ + "_primary_window_exists", this._canUseSessionStorage()) {
          const JJ = vP._parse(this._window_id_storage_key),
            ZJ = vP._parse(this._primary_window_exists_storage_key);
          JJ && !ZJ ? this._windowId = JJ : vP._remove(this._window_id_storage_key), vP._set(this._primary_window_exists_storage_key, !0)
        }(null === (eJ = this._config.bootstrap) || void 0 === eJ ? void 0 : eJ.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(JJ) {
        return Ac(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(JJ), this._sessionId && JJ(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((ZJ => ZJ !== JJ))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && vP._is_supported()
      }
      _setWindowId(JJ) {
        JJ !== this._windowId && (this._windowId = JJ, this._canUseSessionStorage() && vP._set(this._window_id_storage_key, JJ))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? vP._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(JJ) {
        const ZJ = this._lastPersistedActivityTimestamp;
        return !Hc(ZJ) && !Hc(JJ) && 5e3 > Math.abs(JJ - ZJ)
      }
      _setSessionId(JJ, ZJ, cJ) {
        const eJ = ZJ !== this._sessionActivityTimestamp,
          sJ = !(JJ !== this._sessionId || cJ !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = cJ, this._sessionActivityTimestamp = ZJ, this._sessionId = JJ, sJ && !eJ || sJ && this._isActivityChangeBelowGranularity(ZJ) || (this._lastPersistedActivityTimestamp = ZJ, this._persistence.register({
          [TJ]: [ZJ, JJ, cJ]
        }))
      }
      _useCrossTabRefreshHardening() {
        var JJ;
        const ZJ = null === (JJ = this._config) || void 0 === JJ ? void 0 : JJ.persistence_save_debounce_ms;
        return zc(ZJ) && ZJ > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(TJ) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var JJ;
        if (Hc(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, ZJ, cJ] = this._getSessionId();
        ZJ === this._sessionId && cJ === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [TJ]: [this._sessionActivityTimestamp, null !== (JJ = this._sessionId) && void 0 !== JJ ? JJ : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [JJ] = this._getSessionId(), ZJ = zc(JJ) ? JJ : 0, cJ = zc(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(ZJ, cJ)
      }
      _isSessionIdleAfterCrossTabRefresh(JJ) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(JJ, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const JJ = this._persistence.props[TJ];
        return jc(JJ) && 2 === JJ.length && JJ.push(JJ[0]), JJ || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const cJ = function(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const cJ = (JJ => {
              const ZJ = JJ.replace(/-/g, "");
              if (32 !== ZJ.length) throw new Error("Not a valid UUID");
              if ("7" !== ZJ[12]) throw new Error("Not a UUIDv7");
              return parseInt(ZJ.substring(0, 12), 16)
            })(JJ);
            return cJ > ZJ + 6e4 ? void oi.error("Bootstrap sessionID cannot be in the future") : cJ
          } catch (JJ) {
            return void oi.error("Invalid sessionID in bootstrap", JJ)
          }
        }(JJ);
        return !Ac(cJ) && (ZJ ? this._pendingBootstrapSession = {
          sessionId: JJ,
          sessionStartTimestamp: cJ
        } : this._setSessionId(JJ, (new Date).getTime(), cJ), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && XZ && (XZ.removeEventListener(DZ, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && vP._remove(this._primary_window_exists_storage_key)
        }, oW(XZ, DZ, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const eJ = ZJ || (new Date).getTime(),
          sJ = this._sessionId;
        if (cJ) this._lastCookieSyncTimestamp = eJ;
        else if (Hc(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > eJ || eJ - this._lastCookieSyncTimestamp >= 1e3) {
          var nJ, WJ;
          null === (nJ = (WJ = this._persistence).syncCookieProperties) || void 0 === nJ || nJ.call(WJ), this._lastCookieSyncTimestamp = eJ
        }
        let [, PJ, xJ] = this._getSessionId();
        const FJ = !Ac(sJ) && PJ !== sJ,
          iJ = this._freshestActivityTimestamp();
        let hJ = this._getWindowId();
        const SJ = this._pendingBootstrapSession,
          RJ = !!SJ && (SJ.sessionStartTimestamp > eJ + 6e4 || eJ - SJ.sessionStartTimestamp > Jh),
          CJ = SJ ? RJ : zc(xJ) && Math.abs(eJ - xJ) > Jh;
        let tJ = !1,
          gJ = FJ,
          pJ = !PJ || !!SJ;
        const qJ = PJ;
        let jJ = !pJ && !JJ && this._sessionHasBeenIdleTooLong(eJ, iJ);
        if (jJ && (jJ = this._isSessionIdleAfterCrossTabRefresh(eJ), jJ || oi.info("cross-tab refresh kept the session alive", {
            sessionId: PJ
          }), [, PJ, xJ] = this._getSessionId(), jJ || (pJ = !PJ || !!SJ)), pJ || jJ || CJ) {
          gJ = !1;
          const JJ = SJ && !RJ;
          PJ = JJ ? SJ.sessionId : this._sessionIdGenerator(), hJ = this._windowIdGenerator(), oi.info("new session ID assigned", {
            sessionId: PJ,
            windowId: hJ,
            bootstrapped: !!JJ,
            changeReason: {
              noSessionId: pJ,
              activityTimeout: jJ,
              sessionPastMaximumLength: CJ
            }
          }), xJ = JJ ? SJ.sessionStartTimestamp : eJ, this._pendingBootstrapSession = void 0, tJ = !0
        } else hJ || (hJ = this._windowIdGenerator(), tJ = !0), gJ = gJ || PJ !== qJ, gJ && (oi.info("adopted cross-tab session id", {
          sessionId: PJ,
          windowId: hJ
        }), tJ = !0);
        const IJ = zc(iJ) && JJ && !CJ ? iJ : eJ,
          wJ = zc(xJ) ? xJ : (new Date).getTime();
        this._setWindowId(hJ), this._setSessionId(PJ, IJ, wJ), JJ || this._resetIdleTimer();
        const LJ = {
          noSessionId: pJ,
          activityTimeout: jJ,
          sessionPastMaximumLength: CJ,
          crossTabAdoption: gJ
        };
        return tJ && this._sessionIdChangedHandlers.forEach((JJ => JJ(PJ, hJ, LJ))), {
          sessionId: PJ,
          windowId: hJ,
          sessionStartTimestamp: wJ,
          changeReason: tJ ? LJ : void 0,
          lastActivityTimestamp: iJ
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const JJ = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: JJ
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const ch = function(JJ, ZJ) {
      if (!JJ) return !1;
      const cJ = JJ.userAgent;
      if (cJ && rc(cJ, ZJ)) return !0;
      try {
        const cJ = null == JJ ? void 0 : JJ.userAgentData;
        if ((null == cJ ? void 0 : cJ.brands) && cJ.brands.some((JJ => rc(null == JJ ? void 0 : JJ.brand, ZJ)))) return !0
      } catch (JJ) {}
      return !!JJ.webdriver
    };

    function eh() {
      return (eh = yc((function*() {
        const JJ = null == TZ ? void 0 : TZ.userAgentData;
        if (null == JJ ? void 0 : JJ.getHighEntropyValues) try {
          const ZJ = yield JJ.getHighEntropyValues(["model"]), cJ = null == ZJ ? void 0 : ZJ.model;
          return bc(cJ) && cJ.length > 0 ? cJ : void 0
        } catch (JJ) {
          return void lW.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", JJ)
        }
      }))).apply(this, arguments)
    }

    function sh(JJ, ZJ) {
      let cJ = `$survey_${ZJ}/${JJ.id}`;
      return JJ.current_iteration && JJ.current_iteration > 0 && (cJ = `$survey_${ZJ}/${JJ.id}/${JJ.current_iteration}`), cJ
    }

    function nh(JJ) {
      var ZJ;
      return !!(null === (ZJ = JJ.conditions) || void 0 === ZJ || null === (ZJ = ZJ.events) || void 0 === ZJ || null === (ZJ = ZJ.values) || void 0 === ZJ ? void 0 : ZJ.length)
    }
    const Wh = (JJ, ZJ) => {
        if (!(JJ => {
            try {
              new RegExp(JJ)
            } catch (JJ) {
              return !1
            }
            return !0
          })(ZJ)) return !1;
        try {
          return new RegExp(ZJ).test(JJ)
        } catch (JJ) {
          return !1
        }
      },
      Ph = JJ => JJ.toLowerCase(),
      xh = {
        exact: (JJ, ZJ) => ZJ.some((ZJ => JJ.some((JJ => ZJ === JJ)))),
        is_not: (JJ, ZJ) => ZJ.every((ZJ => JJ.every((JJ => ZJ !== JJ)))),
        regex: (JJ, ZJ) => ZJ.some((ZJ => JJ.some((JJ => Wh(ZJ, JJ))))),
        not_regex: (JJ, ZJ) => ZJ.every((ZJ => JJ.every((JJ => !Wh(ZJ, JJ))))),
        icontains: (JJ, ZJ) => ZJ.map(Ph).some((ZJ => JJ.map(Ph).some((JJ => ZJ.includes(JJ))))),
        not_icontains: (JJ, ZJ) => ZJ.map(Ph).every((ZJ => JJ.map(Ph).every((JJ => !ZJ.includes(JJ))))),
        gt: (JJ, ZJ) => ZJ.some((ZJ => {
          const cJ = parseFloat(ZJ);
          return !isNaN(cJ) && JJ.some((JJ => cJ > parseFloat(JJ)))
        })),
        lt: (JJ, ZJ) => ZJ.some((ZJ => {
          const cJ = parseFloat(ZJ);
          return !isNaN(cJ) && JJ.some((JJ => cJ < parseFloat(JJ)))
        }))
      };

    function Fh(JJ, ZJ) {
      return !JJ || Object.entries(JJ).every((JJ => {
        let [cJ, eJ] = JJ;
        const sJ = null == ZJ ? void 0 : ZJ[cJ];
        if (null == sJ) return !1;
        const nJ = xh[eJ.operator];
        return !!nJ && nJ(eJ.values.map(String), [String(sJ)])
      }))
    }

    function ih(JJ, ZJ, cJ) {
      return lx({
        distinct_id: JJ,
        userPropertiesToSet: ZJ,
        userPropertiesToSetOnce: cJ
      })
    }
    const hh = "custom",
      Sh = "i.posthog.com",
      Rh = /^\/static\//,
      Ch = ["/s/", "/e/", "/i/"];
    var th = class {
      constructor(JJ) {
        this._regionCache = {}, this.instance = JJ
      }
      get apiHost() {
        const JJ = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === JJ ? "https://us.i.posthog.com" : JJ
      }
      get flagsApiHost() {
        const JJ = this.instance.config.flags_api_host;
        return JJ ? JJ.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var JJ;
        let ZJ = null === (JJ = this.instance.config.ui_host) || void 0 === JJ ? void 0 : JJ.replace(/\/$/, "");
        return ZJ || (ZJ = this.apiHost.replace(`.${Sh}`, ".posthog.com")), "https://app.posthog.com" === ZJ ? "https://us.posthog.com" : ZJ
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : hh), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(JJ) {
        if (!Rh.test(JJ)) return;
        const ZJ = this.instance.config.asset_host;
        return "string" == typeof ZJ && ZJ.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(JJ) {
        const ZJ = Nx(JJ);
        return ZJ ? ZJ.protocol + "//" + ZJ.host + ZJ.pathname : void 0
      }
      _prepareEndpoint(JJ, ZJ, cJ) {
        if ("ui" === JJ) return cJ;
        let eJ = cJ;
        const sJ = this.instance.config.rewriteRequestPath;
        if (sJ) {
          var nJ;
          const JJ = (null === (nJ = Nx(cJ)) || void 0 === nJ ? void 0 : nJ.href) || cJ;
          eJ = sJ(new URL(JJ)).toString()
        }
        if (sJ && "api" === JJ && Ch.some((JJ => 0 === ZJ.indexOf(JJ)))) {
          const JJ = this._urlKey(eJ);
          if (JJ) {
            const ZJ = this.apiHost;
            let cJ = this._ingestionEndpoints;
            (null == cJ ? void 0 : cJ.apiHost) === ZJ && cJ.rewriteRequestPath === sJ || (cJ = {
              apiHost: ZJ,
              rewriteRequestPath: sJ,
              urls: new Set
            }, this._ingestionEndpoints = cJ), cJ.urls.add(JJ)
          }
        }
        return eJ
      }
      isIngestionEndpoint(JJ) {
        const ZJ = this._ingestionEndpoints,
          cJ = this._urlKey(JJ);
        return (null == ZJ ? void 0 : ZJ.apiHost) === this.apiHost && ZJ.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!cJ && ZJ.urls.has(cJ)
      }
      endpointFor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (ZJ && (ZJ = "/" === ZJ[0] ? ZJ : `/${ZJ}`), "ui" === JJ) return this._prepareEndpoint(JJ, ZJ, this.uiHost + ZJ);
        if ("flags" === JJ) return this._prepareEndpoint(JJ, ZJ, this.flagsApiHost + ZJ);
        if ("assets" === JJ) {
          const cJ = this._staticAssetHostOverride(ZJ);
          if (cJ) return this._prepareEndpoint(JJ, ZJ, `${cJ}${ZJ}`)
        }
        if (this.region === hh) return this._prepareEndpoint(JJ, ZJ, this.apiHost + ZJ);
        const cJ = Sh + ZJ;
        switch (JJ) {
          case "assets":
            return this._prepareEndpoint(JJ, ZJ, `https://${this.region}-assets.${cJ}`);
          case "api":
            return this._prepareEndpoint(JJ, ZJ, `https://${this.region}.${cJ}`)
        }
      }
    };
    const gh = NW("[Surveys]"),
      ph = JJ => {
        try {
          const ZJ = (JJ => ((JJ, ZJ) => `seenSurvey_${function(JJ){return JJ.current_iteration&&JJ.current_iteration>0?`${JJ.id}_${JJ.current_iteration}`:JJ.id}(ZJ)}`)(0, JJ))(JJ);
          if (localStorage.getItem(ZJ)) return;
          localStorage.setItem(ZJ, "true")
        } catch (JJ) {
          gh.error("Failed to persist survey seen state", JJ)
        }
      },
      qh = [AF, EF, bF],
      jh = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: GF
      },
      Ih = NW("[PostHog ExternalIntegrations]"),
      wh = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var Lh = class {
      constructor(JJ) {
        this._instance = JJ
      }
      _loadScript(JJ, ZJ) {
        var cJ, eJ;
        null === (cJ = Pc.__PosthogExtensions__) || void 0 === cJ || null === (eJ = cJ.loadExternalDependency) || void 0 === eJ || eJ.call(cJ, this._instance, JJ, (JJ => {
          if (JJ) return Ih.error("failed to load script", JJ);
          ZJ()
        }))
      }
      startIfEnabledOrStop() {
        var JJ;
        for (const [sJ, nJ] of Object.entries(null !== (JJ = this._instance.config.integrations) && void 0 !== JJ ? JJ : {})) {
          var ZJ, cJ, eJ;
          nJ && !(null === (ZJ = Pc.__PosthogExtensions__) || void 0 === ZJ || null === (ZJ = ZJ.integrations) || void 0 === ZJ ? void 0 : ZJ[sJ]) && this._loadScript(wh[sJ], (() => {
            var JJ;
            null === (JJ = Pc.__PosthogExtensions__) || void 0 === JJ || null === (JJ = JJ.integrations) || void 0 === JJ || null === (JJ = JJ[sJ]) || void 0 === JJ || JJ.start(this._instance)
          })), !nJ && (null === (cJ = Pc.__PosthogExtensions__) || void 0 === cJ || null === (cJ = cJ.integrations) || void 0 === cJ ? void 0 : cJ[sJ]) && (null === (eJ = Pc.__PosthogExtensions__) || void 0 === eJ || null === (eJ = eJ.integrations) || void 0 === eJ || null === (eJ = eJ[sJ]) || void 0 === eJ || eJ.stop())
        }
      }
    };
    const Ah = "autocapture",
      bh = "featureFlags",
      Eh = "logs",
      Hh = "surveys";
    var ah = class {
        constructor(JJ) {
          this._instance = JJ
        }
        initialize() {}
        get(JJ) {
          const ZJ = this._instance.persistence;
          if ("string" == typeof JJ) return null == ZJ ? void 0 : ZJ.get_property(JJ);
          const cJ = {};
          for (const eJ of JJ) {
            const JJ = null == ZJ ? void 0 : ZJ.get_property(eJ);
            Ac(JJ) || (cJ[eJ] = JJ)
          }
          return cJ
        }
        set(JJ, ZJ) {
          var cJ;
          null === (cJ = this._instance.persistence) || void 0 === cJ || cJ.register("string" == typeof JJ ? {
            [JJ]: ZJ
          } : JJ)
        }
        remove(JJ) {
          var ZJ;
          null === (ZJ = this._instance.persistence) || void 0 === ZJ || ZJ.unregister(JJ)
        }
      },
      vh = class {
        constructor(JJ) {
          this.instance = JJ, this._logger = lW, this.kv = new ah(JJ), this.onEvent = JJ => dF(this.instance._addCaptureHook(((ZJ, cJ) => {
            if (cJ) try {
              JJ({
                event: ZJ,
                properties: cJ.properties
              })
            } catch (JJ) {
              this._logger.error("Browser extension event listener failed", JJ)
            }
          }))), this.onRemoteConfig = JJ => {
            const ZJ = ZJ => {
                try {
                  JJ(ZJ)
                } catch (JJ) {
                  this._logger.error("Browser extension remote config listener failed", JJ)
                }
              },
              cJ = this.instance._internalEventEmitter.on("extensionsRemoteConfig", ZJ);
            return this.instance._lastRemoteConfig && ZJ(this.instance._lastRemoteConfig), dF(cJ)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var JJ;
          return null !== (JJ = this.instance.get_property("$device_id")) && void 0 !== JJ ? JJ : this.distinctId
        }
        get deviceId() {
          const JJ = this.instance.get_property(bJ);
          return "string" == typeof JJ ? JJ : void 0
        }
        get library() {
          return {
            name: nJ.LIB_NAME,
            version: nJ.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var JJ, ZJ;
          return null !== (JJ = null === (ZJ = this.instance.persistence) || void 0 === ZJ ? void 0 : ZJ.get_initial_props()) && void 0 !== JJ ? JJ : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var JJ, ZJ, cJ, eJ, sJ;
            const nJ = null === (JJ = this.instance.sessionManager) || void 0 === JJ ? void 0 : JJ.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (ZJ = null == nJ ? void 0 : nJ.sessionId) && void 0 !== ZJ ? ZJ : "",
              windowId: null !== (cJ = null == nJ ? void 0 : nJ.windowId) && void 0 !== cJ ? cJ : "",
              sessionStartTimestamp: null !== (eJ = null == nJ ? void 0 : nJ.sessionStartTimestamp) && void 0 !== eJ ? eJ : 0,
              lastActivityTimestamp: null !== (sJ = null == nJ ? void 0 : nJ.lastActivityTimestamp) && void 0 !== sJ ? sJ : 0
            }
          } catch (JJ) {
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
          return Ic(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(JJ) {
          let ZJ;
          switch (JJ) {
            case bh:
            case "featureFlagsCommon":
              ZJ = this.instance.featureFlags;
              break;
            case Eh:
              ZJ = this.instance.logs;
              break;
            case Hh:
              ZJ = this.instance.surveys;
              break;
            case Ah:
              ZJ = this.instance.autocapture
          }
          return ZJ
        }
        capture(JJ, ZJ, cJ) {
          cJ ? this.instance.capture(JJ, ZJ, {
            timestamp: cJ.timestamp,
            uuid: cJ.uuid,
            $set: cJ.set,
            $set_once: cJ.setOnce
          }) : this.instance.capture(JJ, ZJ)
        }
        registerDynamicEventProperties(JJ) {
          return dF(this.instance._registerExtensionEventProperties(JJ))
        }
        sendRequest(JJ) {
          var ZJ = this;
          return yc((function*(JJ) {
            let cJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var eJ;
            const sJ = null !== (eJ = cJ.target) && void 0 !== eJ ? eJ : "api",
              nJ = ZJ.instance.requestRouter.endpointFor(sJ, JJ),
              WJ = "api" === sJ && "/i/v1/logs" === JJ,
              PJ = {
                method: cJ.method,
                url: cJ.query ? zi(nJ, cJ.query) : nJ,
                data: cJ.body,
                headers: cJ.headers,
                timeout: cJ.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: cJ.transport,
                compression: cJ.compression,
                compressionFallback: "flags" === cJ.target && "best-available" === cJ.compression ? Fc.Base64 : void 0,
                timestampMode: cJ.sentAt
              };
            return WJ && (PJ.batchKey = "logs"), "sendBeacon" === cJ.transport ? (ZJ.instance._send_request(PJ), {
              statusCode: 202
            }) : new Promise((JJ => {
              PJ.callback = JJ, ZJ.instance._send_request(PJ)
            }))
          })).apply(this, arguments)
        }
      };
    const zh = {};
    let Qh = 0;
    const Vh = () => {},
      Gh = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      kh = "Surveys module not available",
      dh = "sanitize_properties is deprecated. Use before_send instead",
      Mh = "Invalid value for property_denylist config: ",
      Yh = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      uh = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      Oh = JJ => "$" === JJ.charAt(0) && !Sc(uh, JJ),
      Kh = /^[A-Za-z0-9_-]{1,400}$/,
      lh = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      Nh = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      yh = ["token", "distinct_id", HZ],
      Dh = "posthog",
      Bh = JJ => {
        const ZJ = {};
        return JJ && "unset" !== JJ ? ("2025-11-30" > JJ || (ZJ.strictMinimumDuration = !0), "2026-05-30" > JJ || (ZJ.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > JJ || (ZJ.streamNetworkBody = !0), "2026-08-30" > JJ || (ZJ.captureJsonLd = !0), ZJ) : ZJ
      },
      rh = JJ => {
        var ZJ;
        return Is({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: TW(null == oZ ? void 0 : oZ.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: Vh,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != JJ ? JJ : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: Jc && bc(null == Jc ? void 0 : Jc.search) && -1 !== Jc.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == XZ || null === (ZJ = XZ.location) || void 0 === ZJ ? void 0 : ZJ.protocol),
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
          on_request_error(JJ) {
            lW.error("Bad HTTP status: " + JJ.statusCode + " " + JJ.text)
          },
          get_device_id: JJ => JJ,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: yZ,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: Vh
        }, (JJ => ({
          rageclick: JJ && JJ >= "2026-05-30" ? {
            content_ignorelist: XP,
            ignore_text_selection: !0
          } : !JJ || "2025-11-30" > JJ || {
            content_ignorelist: !0
          },
          capture_pageview: !JJ || "2025-05-24" > JJ || "history_change",
          session_recording: Bh(JJ),
          external_scripts_inject_target: JJ && JJ >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: JJ && JJ >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: JJ && JJ >= "2026-05-30" ? 250 : 0,
          split_storage: !(!JJ || "2026-05-30" > JJ),
          detect_google_search_app: !(!JJ || "2026-05-30" > JJ),
          disable_capture_url_hashes: !(!JJ || "2026-06-25" > JJ),
          cookieWinsOnConflict: !(!JJ || "unset" === JJ || "2026-08-29" > JJ)
        }))(JJ))
      },
      mh = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      fh = JJ => {
        const ZJ = {};
        for (const [sJ, nJ] of mh) Ac(JJ[sJ]) || (ZJ[nJ] = JJ[sJ]);
        const cJ = BW({}, ZJ, JJ),
          eJ = JJ.__preview_external_dependency_versioned_paths;
        return Ac(eJ) || (Ac(JJ.strict_script_versioning) && (cJ.strict_script_versioning = !!eJ), bc(eJ) && Ac(JJ.asset_host) && (cJ.asset_host = eJ)), jc(JJ.property_blacklist) && (Ac(JJ.property_denylist) ? cJ.property_denylist = JJ.property_blacklist : jc(JJ.property_denylist) ? cJ.property_denylist = [...JJ.property_blacklist, ...JJ.property_denylist] : lW.error(Mh + JJ.property_denylist)), cJ
      };
    var Xh = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(JJ) {
          lW.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = JJ
        }
      },
      Uh = class JJ {
        _removeExtension(JJ) {
          if (!JJ) return;
          const ZJ = this._extensions.indexOf(JJ); - 1 !== ZJ && this._extensions.splice(ZJ, 1)
        }
        _replaceExtension(JJ, ZJ) {
          var cJ;
          return this._removeExtension(JJ), this._extensions.push(ZJ), null === (cJ = ZJ.initialize) || void 0 === cJ || cJ.call(ZJ), ZJ
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const JJ = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!JJ && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let ZJ, cJ, eJ;
          JJ ? (ZJ = `persistence is set to '${this.config.persistence}'`, cJ = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", eJ = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (ZJ = "persistence is disabled (disable_persistence is true)", cJ = "on every page load", eJ = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${ZJ} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${cJ}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${eJ}`)
        }
        _syncCookielessIdentity() {
          const JJ = this.persistence;
          if (!JJ || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || JJ.load(!0);
          const ZJ = this.get_distinct_id();
          if (!ZJ || "$posthog_cookieless" === ZJ) {
            const ZJ = this.config.get_device_id(PP());
            this.register({
              distinct_id: ZJ,
              $device_id: ZJ
            }), JJ.set_property(qZ, lZ)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var JJ, ZJ;
          return null !== (JJ = null === (ZJ = this.featureFlags) || void 0 === ZJ ? void 0 : ZJ.hasLoadedFlags) && void 0 !== JJ && JJ
        }
        get flagsEndpointWasHit() {
          var JJ, ZJ;
          return null !== (JJ = null === (ZJ = this.featureFlags) || void 0 === ZJ ? void 0 : ZJ.hasLoadedFlags) && void 0 !== JJ && JJ
        }
        constructor() {
          var ZJ;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new Xh, this._personProcessingSetOncePropertiesSent = !1, this.version = nJ.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new Ti, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = rh(), this.SentryIntegration = Qx, this.sentryIntegration = JJ => function(JJ, ZJ) {
            const cJ = zx(JJ, ZJ);
            return {
              name: vx,
              processEvent: JJ => cJ(JJ)
            }
          }(this, JJ), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new fi(this), this.pageViewManager = new Vx(this), this.rateLimiter = new KF(this), this.requestRouter = new th(this), this.consent = new zP(this), this.externalIntegrations = new Lh(this);
          const cJ = null !== (ZJ = JJ.__defaultExtensionClasses) && void 0 !== ZJ ? ZJ : {};
          this.featureFlags = cJ.featureFlags && new cJ.featureFlags(this), this.toolbar = cJ.toolbar && new cJ.toolbar(this), this.surveys = cJ.surveys && new cJ.surveys(this), this.conversations = cJ.conversations && new cJ.conversations(this), this.logs = cJ.logs && new cJ.logs(this), this.metrics = cJ.metrics && new cJ.metrics(this), this.experiments = cJ.experiments && new cJ.experiments(this), this.exceptions = cJ.exceptions && new cJ.exceptions(this), this.people = {
            set: (JJ, ZJ, cJ) => {
              const eJ = bc(JJ) ? {
                [JJ]: ZJ
              } : JJ;
              this.setPersonProperties(eJ), null == cJ || cJ({})
            },
            set_once: (JJ, ZJ, cJ) => {
              const eJ = bc(JJ) ? {
                [JJ]: ZJ
              } : JJ;
              this.setPersonProperties(void 0, eJ), null == cJ || cJ({})
            }
          }, this.on("eventCaptured", (JJ => lW.info(`send "${null==JJ?void 0:JJ.event}"`, JJ)))
        }
        init(ZJ, cJ, eJ) {
          if (eJ && eJ !== Dh) {
            var sJ;
            const nJ = null !== (sJ = zh[eJ]) && void 0 !== sJ ? sJ : new JJ;
            return nJ._init(ZJ, cJ, eJ), zh[eJ] = nJ, zh[Dh][eJ] = nJ, nJ
          }
          return this._init(ZJ, cJ, eJ)
        }
        _init(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            cJ = arguments.length > 2 ? arguments[2] : void 0;
          var eJ, sJ, WJ;
          const PJ = bc(JJ) ? JJ.trim() : "";
          if (!PJ) return lW.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var xJ;
          if (this.__loaded) return PJ !== (null === (xJ = this.config) || void 0 === xJ ? void 0 : xJ.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${PJ}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = rh(ZJ.defaults), ZJ.debug = this._checkLocalStorageForDebug(ZJ.debug), this._originalUserConfig = ZJ, this._triggered_notifs = [], ZJ.person_profiles ? this._initialPersonProfilesConfig = ZJ.person_profiles : ZJ.process_person && (this._initialPersonProfilesConfig = ZJ.process_person);
          const FJ = rh(ZJ.defaults),
            iJ = fh(ZJ),
            hJ = BW({}, FJ, iJ, {
              name: cJ,
              token: PJ
            });
          wc(FJ.rageclick) && wc(iJ.rageclick) && (hJ.rageclick = BW({}, FJ.rageclick, iJ.rageclick)), wc(FJ.session_recording) && wc(iJ.session_recording) && (hJ.session_recording = BW({}, FJ.session_recording, iJ.session_recording)), this.set_config(hJ), this.config.on_xhr_error && lW.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = ZJ.disable_compression ? void 0 : IF.GZipJS;
          const SJ = this._is_persistence_disabled(),
            RJ = !this._inCookielessMode();
          if (this.persistence = new jF(this.config, SJ, !0, RJ), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new jF(Is(Is({}, this.config), {}, {
              persistence: "sessionStorage"
            }), SJ, !1, RJ), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !SJ && vP._is_supported()) {
            const JJ = vP._parse(this._sessionRegisteredPropertiesStorageKey);
            jc(JJ) && JJ.forEach((JJ => {
              bc(JJ) && this._sessionRegisteredPropKeys.add(JJ)
            }))
          } else vP._remove(this._sessionRegisteredPropertiesStorageKey);
          const CJ = Is({}, this.persistence.props),
            tJ = Is({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new Bi(((JJ, ZJ) => this._send_retriable_request(JJ, ZJ)), this.config.request_queue_config), this._retryQueue = new mi(this), this.__request_queue = [];
          const gJ = this._inCookielessMode();
          gJ || (this.sessionManager = new Zh(this), this.sessionPropsManager = new Ui(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((JJ, ZJ, cJ) => {
            ((null == cJ ? void 0 : cJ.activityTimeout) || (null == cJ ? void 0 : cJ.sessionPastMaximumLength) || (null == cJ ? void 0 : cJ.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (lW.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(gJ)
          }), 0)) : (lW.info("Initializing extensions synchronously"), this._initExtensions(gJ)), nJ.DEBUG = nJ.DEBUG || this.config.debug, nJ.DEBUG && lW.info("Starting in debug mode", {
            this: this,
            config: ZJ,
            thisC: Is({}, this.config),
            p: CJ,
            s: tJ
          }), this.config.identity_distinct_id && !(null === (eJ = ZJ.bootstrap) || void 0 === eJ ? void 0 : eJ.distinctID) && (ZJ.bootstrap = Is(Is({}, ZJ.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const pJ = null === (sJ = ZJ.bootstrap) || void 0 === sJ ? void 0 : sJ.distinctID;
          if (this._hasStableInitialDistinctId = !!pJ && !Ec(pJ), null === (WJ = ZJ.bootstrap) || void 0 === WJ ? void 0 : WJ.distinctID) {
            const JJ = ZJ.bootstrap.distinctID,
              cJ = this.get_distinct_id(),
              eJ = this.persistence.get_property(qZ);
            if (ZJ.bootstrap.isIdentifiedID && null != cJ && cJ !== JJ && "anonymous" === eJ) this.identify(JJ);
            else if (ZJ.bootstrap.isIdentifiedID && null != cJ && cJ !== JJ && "identified" === eJ) lW.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const cJ = this.config.get_device_id(PP()),
                eJ = ZJ.bootstrap.isIdentifiedID ? cJ : JJ;
              this.persistence.set_property(qZ, ZJ.bootstrap.isIdentifiedID ? NZ : lZ), this.register({
                distinct_id: JJ,
                $device_id: eJ
              })
            }
          }
          if (gJ) this.register_once({
            distinct_id: EZ,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const JJ = this.config.get_device_id(PP());
            this.register_once({
              distinct_id: JJ,
              $device_id: JJ
            }, ""), this.persistence.set_property(qZ, lZ)
          }
          return oW(XZ, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), oW(XZ, "pageshow", (() => {
            var JJ;
            this._isPageUnloading = !1, this._isShutdown || null === (JJ = this._retryQueue) || void 0 === JJ || JJ.resume()
          })), ZJ.segment ? ax(this, (() => this._loaded())) : this._loaded(), Ic(this.config._onCapture) && this.config._onCapture !== Vh && (lW.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (JJ => this.config._onCapture(JJ.event, JJ)))), this.config.ip && lW.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return eh.apply(this, arguments)
          }().then((JJ => {
            JJ && this.register({
              [EJ]: JJ
            })
          })).catch(Vh), this
        }
        _isSharedExtension(JJ) {
          const ZJ = JJ;
          return bc(ZJ.name) && Ic(ZJ.setup)
        }
        _enrollExtension(JJ, ZJ) {
          var cJ = this;
          this._isSharedExtension(JJ) ? ZJ.push(yc((function*() {
            try {
              yield JJ.setup(cJ._getBrowserClientAdapter())
            } catch (cJ) {
              lW.error(`Failed to set up extension "${JJ.name}"`, cJ);
              try {
                var ZJ;
                yield null === (ZJ = JJ.dispose) || void 0 === ZJ ? void 0 : ZJ.call(JJ)
              } catch (ZJ) {
                lW.error(`Failed to dispose extension "${JJ.name}"`, ZJ)
              }
            }
          }))) : this._extensions.push(JJ)
        }
        _enrollFeatureFlags() {
          var ZJ, cJ, eJ, sJ = this;
          const nJ = null !== (ZJ = null === (cJ = this.config.__extensionClasses) || void 0 === cJ ? void 0 : cJ.featureFlags) && void 0 !== ZJ ? ZJ : null === (eJ = JJ.__defaultExtensionClasses) || void 0 === eJ ? void 0 : eJ.featureFlags;
          var WJ, PJ, xJ;
          if (nJ)
            if (this.featureFlags && this.featureFlags instanceof nJ || (null === (WJ = this._featureFlagsReloadingUnsubscribe) || void 0 === WJ || WJ.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new nJ(this)), Ic(this.featureFlags.onReloading) && Ic(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const JJ = this.featureFlags;
                yc((function*() {
                  try {
                    yield JJ.setup(sJ._getBrowserClientAdapter())
                  } catch (ZJ) {
                    lW.error("Failed to set up feature flags", ZJ);
                    const eJ = sJ._featureFlagsReloadingUnsubscribe;
                    sJ._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == eJ || eJ()
                    } catch (JJ) {
                      lW.error("Failed to unsubscribe feature flag reloading", JJ)
                    }
                    try {
                      yield JJ.dispose()
                    } catch (JJ) {
                      lW.error("Failed to dispose feature flags", JJ)
                    }
                  }
                }))()
              }
            } else null === (PJ = (xJ = this.featureFlags).initialize) || void 0 === PJ || PJ.call(xJ)
        }
        _initExtensions(ZJ) {
          const cJ = performance.now(),
            eJ = Is(Is({}, JJ.__defaultExtensionClasses), this.config.__extensionClasses),
            sJ = [];
          var nJ, WJ, PJ, xJ, FJ, iJ, hJ, SJ;
          eJ.exceptions && this._extensions.push(this.exceptions = null !== (nJ = this.exceptions) && void 0 !== nJ ? nJ : new eJ.exceptions(this)), eJ.historyAutocapture && this._extensions.push(this.historyAutocapture = new eJ.historyAutocapture(this)), eJ.tracingHeaders && this._extensions.push(this.tracingHeaders = new eJ.tracingHeaders(this)), eJ.siteApps && this._extensions.push(this.siteApps = new eJ.siteApps(this)), eJ.sessionRecording && !ZJ && this._extensions.push(this.sessionRecording = new eJ.sessionRecording(this)), this.config.disable_scroll_properties || sJ.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), eJ.autocapture && this._enrollExtension(this.autocapture = new eJ.autocapture(this), sJ), eJ.surveys && this._enrollExtension(this.surveys = null !== (WJ = this.surveys) && void 0 !== WJ ? WJ : new eJ.surveys(this), sJ), eJ.logs && this._enrollExtension(this.logs = null !== (PJ = this.logs) && void 0 !== PJ ? PJ : new eJ.logs(this), sJ), eJ.metrics && this._extensions.push(this.metrics = null !== (xJ = this.metrics) && void 0 !== xJ ? xJ : new eJ.metrics(this)), eJ.conversations && this._extensions.push(this.conversations = null !== (FJ = this.conversations) && void 0 !== FJ ? FJ : new eJ.conversations(this)), eJ.productTours && this._extensions.push(this.productTours = new eJ.productTours(this)), eJ.heatmaps && this._extensions.push(this.heatmaps = new eJ.heatmaps(this)), eJ.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new eJ.webVitalsAutocapture(this)), eJ.exceptionObserver && this._extensions.push(this.exceptionObserver = new eJ.exceptionObserver(this)), eJ.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new eJ.deadClicksAutocapture(this, bx)), eJ.toolbar && this._extensions.push(this.toolbar = null !== (iJ = this.toolbar) && void 0 !== iJ ? iJ : new eJ.toolbar(this)), eJ.experiments && this._extensions.push(this.experiments = null !== (hJ = this.experiments) && void 0 !== hJ ? hJ : new eJ.experiments(this)), eJ.webMCP && this._extensions.push(this.webMCP = null !== (SJ = this.webMCP) && void 0 !== SJ ? SJ : new eJ.webMCP(this)), this._extensions.forEach((JJ => {
            JJ.initialize && sJ.push((() => {
              var ZJ;
              null === (ZJ = JJ.initialize) || void 0 === ZJ || ZJ.call(JJ)
            }))
          })), sJ.push((() => {
            if (this._pendingRemoteConfig) {
              const JJ = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((ZJ => {
                var cJ;
                return null === (cJ = ZJ.onRemoteConfig) || void 0 === cJ ? void 0 : cJ.call(ZJ, JJ)
              }))
            }
          })), this._processInitTaskQueue(sJ, cJ)
        }
        _processInitTaskQueue(JJ, ZJ) {
          for (; JJ.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - ZJ >= 30 && JJ.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(JJ, ZJ)
            }), 0));
            const cJ = JJ.shift();
            if (cJ) try {
              cJ()
            } catch (JJ) {
              lW.error("Error initializing extension:", JJ)
            }
          }
          const cJ = Math.round(performance.now() - ZJ);
          this.register_for_session({
            [aZ]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [vZ]: cJ
          }), this.config.__preview_deferred_init_extensions && lW.info(`PostHog extensions initialized (${cJ}ms)`)
        }
        _onRemoteConfig(JJ) {
          if (!oZ || !oZ.body) return lW.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(JJ)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = JJ), this._lastRemoteConfig = JJ, this.compression = void 0, JJ.ok) {
            var ZJ;
            const cJ = JJ.config;
            cJ.supportedCompression && !this.config.disable_compression && (this.compression = Sc(cJ.supportedCompression, IF.GZipJS) ? IF.GZipJS : Sc(cJ.supportedCompression, IF.Base64) ? IF.Base64 : void 0), (null === (ZJ = cJ.analytics) || void 0 === ZJ ? void 0 : ZJ.endpoint) && (this.analyticsDefaultEndpoint = cJ.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : yZ
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", JJ), this._extensions.forEach((ZJ => {
            var cJ;
            return null === (cJ = ZJ.onRemoteConfig) || void 0 === cJ ? void 0 : cJ.call(ZJ, JJ)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (JJ) {
            lW.critical("`loaded` function failed", JJ)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == Jc ? void 0 : Jc.hostname)) {
            const JJ = Jc.hostname,
              ZJ = this.config.internal_or_test_user_hostname;
            ("string" == typeof ZJ ? JJ === ZJ : ZJ.test(JJ)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new NF(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var JJ;
          this.is_capturing() && this.config.request_batching && (null === (JJ = this._requestQueue) || void 0 === JJ || JJ.enable())
        }
        _dom_loaded() {
          this.is_capturing() && yW(this.__request_queue, (JJ => this._send_retriable_request(JJ))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var JJ, ZJ, cJ, eJ, sJ, nJ;
          this._isPageUnloading = !0, null === (JJ = this.surveys) || void 0 === JJ || null === (ZJ = JJ.handlePageUnload) || void 0 === ZJ || ZJ.call(JJ), null === (cJ = this.metrics) || void 0 === cJ || cJ.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(rZ), null === (eJ = this.logs) || void 0 === eJ || eJ.flushLogs("sendBeacon"), null === (sJ = this._requestQueue) || void 0 === sJ || sJ.unload(), null === (nJ = this._retryQueue) || void 0 === nJ || nJ.unload()) : this._shouldCapturePageleave() && this.capture(rZ, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(JJ) {
          Di(this, JJ)
        }
        _send_retriable_request(JJ, ZJ) {
          this._retryQueue ? this._retryQueue.retriableRequest(JJ, ZJ) : this._send_request(ZJ ? Is(Is({}, JJ), {}, {
            transport: ZJ
          }) : JJ)
        }
        _execute_array(JJ) {
          Qh++;
          try {
            let ZJ;
            const cJ = [],
              eJ = [],
              sJ = [];
            yW(JJ, (JJ => {
              if (JJ)
                if (ZJ = JJ[0], jc(ZJ)) sJ.push(JJ);
                else if (Ic(JJ)) try {
                JJ.call(this)
              } catch (ZJ) {
                lW.error("Error executing queued PostHog call", JJ, ZJ)
              } else jc(JJ) && "alias" === ZJ ? cJ.push(JJ) : jc(JJ) && -1 !== ZJ.indexOf("capture") && Ic(this[ZJ]) ? sJ.push(JJ) : eJ.push(JJ)
            }));
            const nJ = function(JJ, ZJ) {
              yW(JJ, (function(JJ) {
                try {
                  if (jc(JJ[0])) {
                    let cJ = ZJ;
                    DW(JJ, (function(JJ) {
                      cJ = cJ[JJ[0]].apply(cJ, JJ.slice(1))
                    }))
                  } else ZJ[JJ[0]].apply(ZJ, JJ.slice(1))
                } catch (ZJ) {
                  lW.error("Error executing queued PostHog call", JJ, ZJ)
                }
              }))
            };
            nJ(cJ, this), nJ(eJ, this), nJ(sJ, this)
          } finally {
            Qh--
          }
        }
        push(ZJ) {
          if (Qh > 0 && jc(ZJ) && bc(ZJ[0])) {
            const cJ = JJ.prototype[ZJ[0]];
            Ic(cJ) && cJ.apply(this, ZJ.slice(1))
          } else this._execute_array([ZJ])
        }
        get _facebookClickIdChannel() {
          return {
            property: vJ,
            persistenceKey: zJ,
            cookieName: "_fbc",
            pattern: lh,
            register: (JJ, ZJ) => {
              var cJ;
              return null === (cJ = this.persistence) || void 0 === cJ ? void 0 : cJ.register({
                [zJ]: {
                  value: JJ,
                  delivered: ZJ
                }
              })
            },
            unregister: () => {
              var JJ;
              return null === (JJ = this.persistence) || void 0 === JJ ? void 0 : JJ.unregister(zJ)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: QJ,
            persistenceKey: VJ,
            cookieName: "_fbp",
            pattern: Nh,
            register: (JJ, ZJ) => {
              var cJ;
              return null === (cJ = this.persistence) || void 0 === cJ ? void 0 : cJ.register({
                [VJ]: {
                  value: JJ,
                  delivered: ZJ
                }
              })
            },
            unregister: () => {
              var JJ;
              return null === (JJ = this.persistence) || void 0 === JJ ? void 0 : JJ.unregister(VJ)
            }
          }
        }
        _getPersistedMetaIdentifier(JJ) {
          var ZJ;
          const cJ = null === (ZJ = this.persistence) || void 0 === ZJ ? void 0 : ZJ.get_property(JJ.persistenceKey);
          return bc(cJ) && JJ.pattern.test(cJ) ? {
            value: cJ,
            delivered: !1
          } : wc(cJ) && bc(cJ.value) && JJ.pattern.test(cJ.value) ? {
            value: cJ.value,
            delivered: !0 === cJ.delivered
          } : void 0
        }
        _storeMetaIdentifier(JJ, ZJ, cJ) {
          return ZJ === (null == cJ ? void 0 : cJ.value) ? {
            value: ZJ,
            pending: !cJ.delivered
          } : (JJ.register(ZJ, !1), {
            value: ZJ,
            pending: !0
          })
        }
        _readMetaCookie(JJ) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const ZJ = ZP(JJ.cookieName);
          return bc(ZJ) && JJ.pattern.test(ZJ) ? ZJ : void 0
        }
        _updateFacebookClickId(JJ, ZJ, cJ, eJ) {
          if (!this.persistence) return;
          const sJ = this._facebookClickIdChannel;
          this.persistence.refreshKey(sJ.persistenceKey);
          const nJ = this._getPersistedMetaIdentifier(sJ);
          if (eJ) return void sJ.unregister();
          if (cJ) return bc(ZJ) && lh.test(ZJ) ? this._storeMetaIdentifier(sJ, ZJ, nJ) : void sJ.unregister();
          const WJ = bc(JJ) && Kh.test(JJ) ? JJ : void 0,
            PJ = this._readMetaCookie(sJ);
          return PJ && ((JJ, ZJ, cJ) => {
            const eJ = JJ.split(".");
            if (ZJ) return eJ[3] === ZJ;
            if (!cJ) return !0;
            const sJ = cJ.value.split(".");
            return eJ[3] === sJ[3] || Number(eJ[2]) > Number(sJ[2])
          })(PJ, WJ, nJ) ? this._storeMetaIdentifier(sJ, PJ, nJ) : WJ ? (null == nJ ? void 0 : nJ.value.split(".")[3]) === WJ ? {
            value: nJ.value,
            pending: !nJ.delivered
          } : this._storeMetaIdentifier(sJ, `fb.1.${Date.now()}.${WJ}`, nJ) : nJ ? {
            value: nJ.value,
            pending: !nJ.delivered
          } : void 0
        }
        _updateFacebookBrowserId(JJ, ZJ, cJ) {
          if (!this.persistence) return;
          const eJ = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(eJ.persistenceKey);
          const sJ = this._getPersistedMetaIdentifier(eJ);
          if (cJ) return void eJ.unregister();
          if (ZJ) return bc(JJ) && Nh.test(JJ) ? this._storeMetaIdentifier(eJ, JJ, sJ) : void eJ.unregister();
          const nJ = this._readMetaCookie(eJ);
          return nJ ? this._storeMetaIdentifier(eJ, nJ, sJ) : sJ ? {
            value: sJ.value,
            pending: !sJ.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(JJ, ZJ) {
          if (!this.persistence) return;
          this.persistence.refreshKey(JJ.persistenceKey);
          const cJ = this._getPersistedMetaIdentifier(JJ);
          (null == cJ ? void 0 : cJ.value) !== ZJ || cJ.delivered || JJ.register(ZJ, !0)
        }
        capture(JJ, ZJ, cJ) {
          var eJ, sJ;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void lW.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (Ac(JJ) || !bc(JJ)) return void lW.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === JJ && this._inCookielessMode()) return;
          const nJ = !this.config.opt_out_useragent_filter && this._is_bot();
          if (nJ && !this.config.__preview_capture_bot_pageviews) return;
          const WJ = (null == cJ ? void 0 : cJ.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == WJ ? void 0 : WJ.isRateLimited) return void lW.critical("This capture call is ignored due to client rate limiting.");
          let PJ;
          (null == ZJ ? void 0 : ZJ.$current_url) && !bc(null == ZJ ? void 0 : ZJ.$current_url) && (lW.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == ZJ || delete ZJ.$current_url), "$exception" !== JJ || (null == cJ ? void 0 : cJ._originatedFromCaptureException) || lW.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (PJ = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const xJ = new Date,
            FJ = (null == cJ ? void 0 : cJ.timestamp) || xJ,
            iJ = Fs(null == cJ ? void 0 : cJ.uuid, PP);
          let hJ = {
            uuid: iJ,
            event: JJ,
            properties: this.calculateEventProperties(JJ, ZJ || {}, FJ, iJ)
          };
          "$pageview" === JJ && this.config.__preview_capture_bot_pageviews && nJ && (hJ.event = "$bot_pageview", hJ.properties.$browser_type = "bot"), WJ && (hJ.properties.$lib_rate_limit_remaining_tokens = WJ.remainingTokens);
          const SJ = "$feature_flag_called" === JJ && !1 === hJ.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == cJ ? void 0 : cJ.$set) && !SJ && (hJ.$set = null == cJ ? void 0 : cJ.$set);
          const RJ = wc(null == ZJ ? void 0 : ZJ.$set) ? ZJ.$set : void 0,
            CJ = jc(null == ZJ ? void 0 : ZJ.$unset) ? ZJ.$unset : [],
            tJ = (null == cJ ? void 0 : cJ.$unset) || [],
            gJ = JJ => {
              var ZJ;
              const eJ = !!(null == cJ ? void 0 : cJ.$set) && JJ in cJ.$set;
              return {
                hasProvided: eJ || !!RJ && JJ in RJ,
                provided: eJ ? null == cJ || null === (ZJ = cJ.$set) || void 0 === ZJ ? void 0 : ZJ[JJ] : null == RJ ? void 0 : RJ[JJ],
                unset: -1 !== CJ.indexOf(JJ) || -1 !== tJ.indexOf(JJ)
              }
            },
            pJ = gJ(vJ),
            qJ = gJ(QJ),
            jJ = [{
              channel: this._facebookClickIdChannel,
              hasProvided: pJ.hasProvided,
              update: this._updateFacebookClickId(null == PJ ? void 0 : PJ.fbclid, pJ.provided, pJ.hasProvided, pJ.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: qJ.hasProvided,
              update: this._updateFacebookBrowserId(qJ.provided, qJ.hasProvided, qJ.unset)
            }];
          for (const {
              channel: vJ,
              hasProvided: QJ,
              update: VJ
            }
            of jJ) VJ && !0 === hJ.properties.$process_person_profile && VJ.pending && !QJ && !SJ && (hJ.$set = Is({
            [vJ.property]: VJ.value
          }, hJ.$set));
          const IJ = null == cJ ? void 0 : cJ.$unset;
          IJ && (hJ.$unset = IJ);
          const wJ = SJ ? void 0 : this._calculate_set_once_properties(null == cJ ? void 0 : cJ.$set_once, JJ !== fZ, JJ === mZ);
          if (wJ && (hJ.$set_once = wJ), (null == cJ ? void 0 : cJ._noTruncate) || (LJ = this.config.properties_string_max_length, hJ = function(JJ, ZJ) {
              const cJ = new Set;
              return function JJ(eJ, sJ) {
                if (eJ !== Object(eJ)) return ZJ ? ZJ(eJ) : eJ;
                if (cJ.has(eJ)) return;
                let nJ;
                if (cJ.add(eJ), jc(eJ)) nJ = [], yW(eJ, (ZJ => {
                  nJ.push(JJ(ZJ))
                }));
                else {
                  const ZJ = {};
                  DW(Mc(eJ) ? XW(eJ) : eJ, ((eJ, sJ) => {
                    cJ.has(eJ) || (ZJ[sJ] = JJ(eJ, sJ))
                  })), nJ = ZJ
                }
                return nJ
              }(JJ)
            }(hJ, (JJ => bc(JJ) ? JJ.slice(0, LJ) : JJ))), hJ.timestamp = FJ, Ac(null == cJ ? void 0 : cJ.timestamp) || (hJ.properties.$event_time_override_provided = !0, hJ.properties.$event_time_override_system_time = xJ), SJ && (hJ.properties = function(JJ) {
              let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const cJ = {},
                eJ = ZJ => {
                  void 0 !== JJ[ZJ] && (cJ[ZJ] = JJ[ZJ])
                };
              return qn.forEach(eJ), ZJ.forEach(eJ), cJ
            }(hJ.properties, yh)), JJ === aF || JJ === vF) {
            const cJ = null == ZJ ? void 0 : ZJ[zF],
              eJ = null == ZJ ? void 0 : ZJ[QF];
            ph({
              id: cJ,
              current_iteration: eJ
            }), hJ.$set = Is(Is({}, hJ.$set), {}, {
              [sh({
                id: cJ,
                current_iteration: eJ
              }, JJ === vF ? "responded" : "dismissed")]: !0
            })
          } else JJ === HF && (hJ.$set = Is(Is({}, hJ.$set), {}, {
            [VF]: (new Date).toISOString()
          }));
          var LJ;
          if (JJ === MF) {
            const JJ = null == ZJ ? void 0 : ZJ[uF];
            JJ && (hJ.$set = Is(Is({}, hJ.$set), {}, {
              [`${YF}/${JJ}`]: (new Date).toISOString()
            }))
          }
          const AJ = Is(Is({}, hJ.properties.$set), hJ.$set);
          if (Lc(AJ) || this.setPersonPropertiesForFlags(AJ), !ac(this.config.before_send)) {
            const JJ = this._runBeforeSend(hJ);
            if (!JJ) return;
            hJ = JJ, hJ.uuid = Fs(hJ.uuid, PP)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && Oh(JJ) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const bJ = jJ.filter((JJ => {
            let {
              channel: ZJ,
              update: cJ
            } = JJ;
            var eJ, sJ, nJ;
            const WJ = null !== (eJ = null === (sJ = hJ.$set) || void 0 === sJ ? void 0 : sJ[ZJ.property]) && void 0 !== eJ ? eJ : wc(null === (nJ = hJ.properties) || void 0 === nJ ? void 0 : nJ.$set) ? hJ.properties.$set[ZJ.property] : void 0;
            return (null == cJ ? void 0 : cJ.pending) && WJ === cJ.value
          }));
          this._internalEventEmitter.emit("eventCaptured", hJ);
          const EJ = null !== (eJ = null == cJ ? void 0 : cJ._url) && void 0 !== eJ ? eJ : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            HJ = "recordings" === (null == cJ ? void 0 : cJ._batchKey) || /\/s\/(?:\?|$)/.test(EJ),
            aJ = Is(Is(Is({
              method: "POST",
              url: EJ,
              data: hJ,
              compression: "best-available",
              preferSyncCompression: null == cJ ? void 0 : cJ.send_instantly,
              timestampMode: HJ ? "body" : "capture-body",
              batchKey: null == cJ ? void 0 : cJ._batchKey
            }, HJ && (null === (sJ = hJ.properties) || void 0 === sJ ? void 0 : sJ.$session_id) ? {
              batchGroup: hJ.properties.$session_id + (hJ.properties.$window_id ? `-${hJ.properties.$window_id}` : "")
            } : {}), (null == cJ ? void 0 : cJ.transport) ? {
              transport: cJ.transport
            } : {}), bJ.length ? {
              fireCallbackOnDrop: !0,
              callback: JJ => {
                if (JJ.statusCode >= 200 && 300 > JJ.statusCode)
                  for (const {
                      channel: ZJ,
                      update: cJ
                    }
                    of bJ) this._markMetaIdentifierDelivered(ZJ, cJ.value)
              }
            } : {});
          if (!this.config.request_batching || cJ && !(null == cJ ? void 0 : cJ._batchKey) || (null == cJ ? void 0 : cJ.send_instantly)) {
            var zJ;
            let JJ;
            !aJ.transport && !aJ.callback && Lc(null !== (zJ = this.config.request_headers) && void 0 !== zJ ? zJ : {}) && this._isPageUnloading && (JJ = "sendBeacon"), this._send_retriable_request(aJ, JJ)
          } else this._requestQueue.enqueue(aJ);
          return hJ
        }
        _addCaptureHook(JJ) {
          return this.on("eventCaptured", (ZJ => JJ(ZJ.event, ZJ)))
        }
        getExtension(JJ) {
          var ZJ;
          return null === (ZJ = this._browserClientAdapter) || void 0 === ZJ ? void 0 : ZJ.getExtension(JJ)
        }
        _getBrowserClientAdapter() {
          var JJ;
          return null !== (JJ = this._browserClientAdapter) && void 0 !== JJ ? JJ : this._browserClientAdapter = new vh(this)
        }
        _registerExtensionEventProperties(JJ) {
          this._extensionEventPropertyProducers.push(JJ);
          let ZJ = !0;
          return () => {
            if (!ZJ) return;
            ZJ = !1;
            const cJ = this._extensionEventPropertyProducers.indexOf(JJ); - 1 !== cJ && this._extensionEventPropertyProducers.splice(cJ, 1)
          }
        }
        _processCookieIdentityChange() {
          let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var ZJ, cJ, eJ;
          return !!(null === (ZJ = this.persistence) || void 0 === ZJ ? void 0 : ZJ.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (eJ = this.sessionPersistence) || void 0 === eJ || eJ.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (cJ = this.featureFlags) || void 0 === cJ || cJ.reset(), JJ && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(JJ, ZJ, cJ, eJ, nJ) {
          if (cJ = cJ || new Date, !this.persistence || !this.sessionPersistence) return ZJ;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const WJ = nJ ? void 0 : this.persistence.remove_event_timer(JJ);
          let PJ = Is({}, ZJ);
          if (PJ.token = this.config.token, PJ.$config_defaults = this.config.defaults, this._inCookielessMode() && (PJ[HZ] = !0), "$snapshot" === JJ) {
            const JJ = Is(Is({}, this.persistence.properties()), this.sessionPersistence.properties());
            return PJ.distinct_id = JJ.distinct_id, (!bc(PJ.distinct_id) && !vc(PJ.distinct_id) || Ec(PJ.distinct_id)) && lW.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), PJ
          }
          const xJ = function(JJ, ZJ, cJ) {
            let eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var nJ, WJ, PJ, xJ;
            if (!nc) return {};
            const FJ = JJ ? [...rx, ...ZJ || []] : [],
              [iJ, hJ] = Xe(nc),
              [SJ, RJ] = function(JJ) {
                for (let ZJ = 0; Zs.length > ZJ; ZJ++) {
                  const [cJ, eJ, sJ] = Zs[ZJ], nJ = JJ.match(cJ);
                  if (nJ) {
                    const ZJ = sJ && JJ.match(sJ) || nJ;
                    return [eJ, (null == ZJ ? void 0 : ZJ[1]) || ""]
                  }
                }
                return ["", ""]
              }(nc),
              CJ = function() {
                const JJ = "u" > typeof navigator ? navigator : void 0;
                return (null == JJ ? void 0 : JJ.brave) ? {
                  brave: !0
                } : {}
              }(),
              tJ = {};
            Ac(cJ) || (tJ.detectGoogleSearchApp = cJ);
            const gJ = {},
              pJ = null === (nJ = navigator) || void 0 === nJ || null === (nJ = nJ.userAgentData) || void 0 === nJ ? void 0 : nJ.platform,
              qJ = null === (WJ = navigator) || void 0 === WJ ? void 0 : WJ.maxTouchPoints,
              jJ = null == XZ || null === (PJ = XZ.screen) || void 0 === PJ ? void 0 : PJ.width,
              IJ = null == XZ || null === (xJ = XZ.screen) || void 0 === xJ ? void 0 : xJ.height,
              wJ = null == XZ ? void 0 : XZ.devicePixelRatio;
            Ac(pJ) || (gJ.userAgentDataPlatform = pJ), Ac(qJ) || (gJ.maxTouchPoints = qJ), Ac(jJ) || (gJ.screenWidth = jJ), Ac(IJ) || (gJ.screenHeight = IJ), Ac(wJ) || (gJ.devicePixelRatio = wJ);
            const LJ = BW(fW({
              $os: iJ,
              $os_version: hJ,
              $browser: Be(nc, navigator.vendor, CJ, tJ),
              $webview_app: SJ,
              $webview_app_version: RJ,
              $device: Ue(nc),
              $device_type: Te(nc, gJ),
              $timezone: Yx(),
              $timezone_offset: WF()
            }), {
              $current_url: Dx(eJ ? hs(null == Jc ? void 0 : Jc.href) : null == Jc ? void 0 : Jc.href, FJ, fx),
              $host: null == Jc ? void 0 : Jc.host,
              $pathname: null == Jc ? void 0 : Jc.pathname,
              $raw_user_agent: nc.length > 1e3 ? nc.substring(0, 997) + "..." : nc,
              $browser_version: me(nc, navigator.vendor, CJ, tJ),
              $browser_language: JF(),
              $browser_language_prefix: ZF(),
              $screen_height: null == XZ ? void 0 : XZ.screen.height,
              $screen_width: null == XZ ? void 0 : XZ.screen.width,
              $viewport_height: null == XZ ? void 0 : XZ.innerHeight,
              $viewport_width: null == XZ ? void 0 : XZ.innerWidth,
              $lib: sJ.LIB_NAME,
              $lib_version: sJ.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return sJ.SDK_DIST_CHANNEL && (LJ.$sdk_dist_channel = sJ.SDK_DIST_CHANNEL), LJ
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: JJ,
              windowId: ZJ
            } = this.sessionManager.checkAndGetSessionAndWindowId(nJ, cJ.getTime(), !0);
            PJ.$session_id = JJ, PJ.$window_id = ZJ
          }
          this.sessionPropsManager && BW(PJ, this.sessionPropsManager.getSessionProps());
          try {
            var FJ;
            if (this.sessionRecording) {
              const ZJ = this.sessionRecording.sdkDebugProperties,
                cJ = !this._replayDebugPropertiesPaused && Oh(JJ);
              for (const JJ in ZJ)(cJ || Sc(Yh, JJ)) && (PJ[JJ] = ZJ[JJ])
            }
            PJ.$sdk_debug_retry_queue_size = null === (FJ = this._retryQueue) || void 0 === FJ ? void 0 : FJ.length
          } catch (JJ) {
            PJ.$sdk_debug_error_capturing_properties = String(JJ)
          }
          let iJ;
          if (this.requestRouter.region === hh && (PJ.$lib_custom_api_host = this.config.api_host), iJ = "$pageview" !== JJ || nJ ? "$pageleave" !== JJ || nJ ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(cJ) : this.pageViewManager.doPageView(cJ, eJ), PJ = BW(PJ, iJ), "$pageview" === JJ && oZ && (PJ.title = oZ.title), !Ac(WJ)) {
            const JJ = cJ.getTime() - WJ;
            PJ.$duration = parseFloat((JJ / 1e3).toFixed(3))
          }
          nc && this.config.opt_out_useragent_filter && (PJ.$browser_type = this._is_bot() ? "bot" : "browser");
          const hJ = this.persistence.properties(),
            SJ = this.sessionPersistence.properties(),
            RJ = PJ.$groups,
            CJ = hJ.$groups;
          wc(RJ) && !Lc(RJ) && (PJ.$groups = Is(Is({}, wc(CJ) ? CJ : {}), RJ)), DW(["$referrer", "$referring_domain"], (JJ => {
            JJ in hJ && delete SJ[JJ]
          }));
          const tJ = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const sJ of this._extensionEventPropertyProducers.slice()) try {
              BW(tJ, sJ())
            } catch (JJ) {
              lW.error("Failed to produce browser extension event properties", JJ)
            }
          PJ = BW({}, xJ, hJ, SJ, Is(Is({}, tJ), PJ)), PJ.$is_identified = this._isIdentified(), jc(this.config.property_denylist) ? DW(this.config.property_denylist, (function(JJ) {
            delete PJ[JJ]
          })) : lW.error(Mh + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const gJ = this.config.sanitize_properties;
          gJ && (lW.error(dh), PJ = gJ(PJ, JJ));
          const pJ = this._hasPersonProcessing();
          return PJ.$process_person_profile = pJ, pJ && !nJ && this._requirePersonProcessing("_calculate_event_properties"), PJ
        }
        _calculate_set_once_properties(JJ) {
          let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var eJ;
          if (!this.persistence || !this._hasPersonProcessing()) return JJ;
          if (this._personProcessingSetOncePropertiesSent && !cJ) return JJ;
          const sJ = this.persistence.get_initial_props(),
            nJ = null === (eJ = this.sessionPropsManager) || void 0 === eJ ? void 0 : eJ.getSetOnceProps();
          let WJ = BW({}, sJ, nJ || {}, JJ || {});
          const PJ = this.config.sanitize_properties;
          return PJ && (lW.error(dh), WJ = PJ(WJ, "$set_once")), ZJ && (this._personProcessingSetOncePropertiesSent = !0), Lc(WJ) ? void 0 : WJ
        }
        register(JJ, ZJ) {
          var cJ;
          null === (cJ = this.persistence) || void 0 === cJ || cJ.register(JJ, ZJ)
        }
        register_once(JJ, ZJ, cJ) {
          var eJ;
          null === (eJ = this.persistence) || void 0 === eJ || eJ.register_once(JJ, ZJ, cJ)
        }
        register_for_session(JJ) {
          var ZJ, cJ;
          null === (ZJ = this.persistence) || void 0 === ZJ || ZJ.syncCookieProperties(), this._processCookieIdentityChange(), null === (cJ = this.sessionPersistence) || void 0 === cJ || cJ.register(JJ), Object.keys(JJ).forEach((JJ => this._sessionRegisteredPropKeys.add(JJ))), this._persistSessionRegisteredPropKeys()
        }
        unregister(JJ) {
          var ZJ;
          null === (ZJ = this.persistence) || void 0 === ZJ || ZJ.unregister(JJ)
        }
        unregister_for_session(JJ) {
          var ZJ;
          null === (ZJ = this.sessionPersistence) || void 0 === ZJ || ZJ.unregister(JJ), this._sessionRegisteredPropKeys.delete(JJ), this._persistSessionRegisteredPropKeys()
        }
        _register_single(JJ, ZJ) {
          this.register({
            [JJ]: ZJ
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((JJ => {
            var ZJ;
            null === (ZJ = this.sessionPersistence) || void 0 === ZJ || ZJ.unregister(JJ)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var JJ;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (JJ = this.sessionPersistence) || void 0 === JJ ? void 0 : JJ._disabled) || !vP._is_supported()) return void vP._remove(this._sessionRegisteredPropertiesStorageKey);
          const ZJ = [];
          this._sessionRegisteredPropKeys.forEach((JJ => ZJ.push(JJ))), ZJ.length > 0 ? vP._set(this._sessionRegisteredPropertiesStorageKey, ZJ) : vP._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(JJ, ZJ) {
          var cJ;
          return null === (cJ = this.featureFlags) || void 0 === cJ ? void 0 : cJ.getFeatureFlag(JJ, ZJ)
        }
        getFeatureFlagPayload(JJ) {
          var ZJ;
          return null === (ZJ = this.featureFlags) || void 0 === ZJ ? void 0 : ZJ.getFeatureFlagPayload(JJ)
        }
        getFeatureFlagResult(JJ, ZJ) {
          var cJ;
          return null === (cJ = this.featureFlags) || void 0 === cJ ? void 0 : cJ.getFeatureFlagResult(JJ, ZJ)
        }
        getAllFeatureFlags() {
          var JJ, ZJ;
          return null !== (JJ = null === (ZJ = this.featureFlags) || void 0 === ZJ ? void 0 : ZJ.getAllFeatureFlags()) && void 0 !== JJ ? JJ : []
        }
        isFeatureEnabled(JJ, ZJ) {
          var cJ, eJ;
          return null !== (cJ = null === (eJ = this.featureFlags) || void 0 === eJ ? void 0 : eJ.isFeatureEnabled(JJ, ZJ)) && void 0 !== cJ ? cJ : null == ZJ ? void 0 : ZJ.defaultValue
        }
        reloadFeatureFlags() {
          var JJ;
          null === (JJ = this.featureFlags) || void 0 === JJ || JJ.reloadFeatureFlags()
        }
        updateFlags(JJ, ZJ, cJ) {
          var eJ;
          null === (eJ = this.featureFlags) || void 0 === eJ || eJ.updateFlags(JJ, ZJ, cJ)
        }
        updateEarlyAccessFeatureEnrollment(JJ, ZJ, cJ) {
          var eJ;
          null === (eJ = this.featureFlags) || void 0 === eJ || eJ.updateEarlyAccessFeatureEnrollment(JJ, ZJ, cJ)
        }
        getEarlyAccessFeatures(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            cJ = arguments.length > 2 ? arguments[2] : void 0;
          var eJ;
          return null === (eJ = this.featureFlags) || void 0 === eJ ? void 0 : eJ.getEarlyAccessFeatures(JJ, ZJ, cJ)
        }
        on(JJ, ZJ) {
          return this._internalEventEmitter.on(JJ, ZJ)
        }
        onFeatureFlags(JJ) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(JJ) : (JJ([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(JJ) {
          return this.surveys ? this.surveys.onSurveysLoaded(JJ) : (JJ([], {
            isLoaded: !1,
            error: kh
          }), () => {})
        }
        onSessionId(JJ) {
          var ZJ, cJ;
          return null !== (ZJ = null === (cJ = this.sessionManager) || void 0 === cJ ? void 0 : cJ.onSessionId(JJ)) && void 0 !== ZJ ? ZJ : () => {}
        }
        getSurveys(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(JJ, ZJ) : JJ([], {
            isLoaded: !1,
            error: kh
          })
        }
        getActiveMatchingSurveys(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(JJ, ZJ) : JJ([], {
            isLoaded: !1,
            error: kh
          })
        }
        onActiveMatchingSurveysChanged(JJ) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(JJ) : (JJ([], {
            isLoaded: !1,
            error: kh
          }), () => {})
        }
        renderSurvey(JJ, ZJ) {
          var cJ;
          null === (cJ = this.surveys) || void 0 === cJ || cJ.renderSurvey(JJ, ZJ)
        }
        displaySurvey(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jh;
          var cJ;
          null === (cJ = this.surveys) || void 0 === cJ || cJ.displaySurvey(JJ, ZJ)
        }
        cancelPendingSurvey(JJ) {
          var ZJ;
          null === (ZJ = this.surveys) || void 0 === ZJ || ZJ.cancelPendingSurvey(JJ)
        }
        canRenderSurvey(JJ) {
          var ZJ, cJ;
          return null !== (ZJ = null === (cJ = this.surveys) || void 0 === cJ ? void 0 : cJ.canRenderSurvey(JJ)) && void 0 !== ZJ ? ZJ : {
            visible: !1,
            disabledReason: kh
          }
        }
        canRenderSurveyAsync(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var cJ, eJ;
          return null !== (cJ = null === (eJ = this.surveys) || void 0 === eJ ? void 0 : eJ.canRenderSurveyAsync(JJ, ZJ)) && void 0 !== cJ ? cJ : Promise.resolve({
            visible: !1,
            disabledReason: kh
          })
        }
        _validateIdentifyId(JJ) {
          return !JJ || Ec(JJ) ? (lW.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === JJ ? (lW.critical(`The string "${JJ}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(JJ.toLowerCase()) && !["undefined", "null"].includes(JJ.toLowerCase()) || (lW.critical(`The string "${JJ}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(JJ, ZJ, cJ) {
          if (!this.__loaded || !this.persistence) return lW.uninitializedWarning("posthog.identify");
          if (vc(JJ) && (JJ = JJ.toString(), lW.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(JJ)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const eJ = this.get_distinct_id(),
            sJ = this.persistence.syncCookieProperties() && this.get_distinct_id() !== eJ,
            nJ = this._processCookieIdentityChange(!1),
            WJ = this.persistence._beginCookieSyncSuppression();
          let PJ = !1;
          try {
            const eJ = this.get_distinct_id();
            this.register({
              $user_id: JJ
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: eJ
            }, ""), JJ !== eJ && JJ !== this.get_property("__alias") && (this.unregister(HJ), this.register({
              distinct_id: JJ
            }));
            const WJ = (this.persistence.get_property("$user_state") || "anonymous") === lZ,
              FJ = JJ !== eJ,
              iJ = !FJ && WJ;
            if (FJ && WJ) {
              var xJ;
              const sJ = this.config.reuseAnonymousId ? {
                distinct_id: JJ
              } : {
                distinct_id: JJ,
                $anon_distinct_id: eJ
              };
              this.persistence.set_property(qZ, NZ), this.setPersonPropertiesForFlags({
                $set: ZJ || {},
                $set_once: cJ || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", sJ, {
                $set: ZJ || {},
                $set_once: cJ || {}
              }) && (this._cachedPersonProperties = ih(JJ, ZJ, cJ)), null === (xJ = this.featureFlags) || void 0 === xJ || xJ.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : eJ)
            } else if (iJ) {
              this.persistence.set_property(qZ, NZ);
              const eJ = ZJ || {},
                sJ = cJ || {};
              this.setPersonPropertiesForFlags({
                $set: eJ,
                $set_once: sJ
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: eJ,
                $set_once: sJ
              }) && (this._cachedPersonProperties = ih(JJ, ZJ, cJ))
            } else(ZJ || cJ) && this.setPersonProperties(ZJ, cJ);
            FJ || sJ || nJ ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(gJ)) : iJ && (ZJ || cJ) && this.reloadFeatureFlags(), PJ = !0
          } finally {
            WJ && this.persistence._endCookieSyncSuppression(PJ)
          }
        }
        setPersonProperties(JJ, ZJ) {
          if (!JJ && !ZJ) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const cJ = ih(this.get_distinct_id(), JJ, ZJ);
          this._cachedPersonProperties !== cJ ? (this.setPersonPropertiesForFlags({
            $set: JJ || {},
            $set_once: ZJ || {}
          }, !0), this.capture("$set", {
            $set: JJ || {},
            $set_once: ZJ || {}
          }) && (this._cachedPersonProperties = cJ)) : lW.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(JJ) {
          var ZJ;
          const cJ = (jc(JJ) ? JJ : [JJ]).filter((JJ => bc(JJ) && JJ.length > 0));
          0 !== cJ.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (ZJ = this.featureFlags) || void 0 === ZJ || ZJ.unsetPersonPropertiesForFlags(cJ, !0), this.capture("$set", {
            $unset: cJ
          }), this._cachedPersonProperties = null)
        }
        group(JJ, ZJ, cJ) {
          var eJ;
          if (!JJ || !ZJ) return void lW.error("posthog.group requires a group type and group key");
          null === (eJ = this.persistence) || void 0 === eJ || eJ.syncCookieProperties(), this._processCookieIdentityChange();
          const sJ = this.getGroups(),
            nJ = sJ[JJ] !== ZJ;
          if (nJ && this.resetGroupPropertiesForFlags(JJ), this.register({
              $groups: Is(Is({}, sJ), {}, {
                [JJ]: ZJ
              })
            }), (nJ || cJ) && this._hasPersonProcessing()) {
            const eJ = {
              $group_type: JJ,
              $group_key: ZJ
            };
            cJ && (eJ.$group_set = cJ), this.capture(fZ, eJ)
          }
          cJ && this.setGroupPropertiesForFlags({
            [JJ]: cJ
          }), nJ && !cJ && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(JJ) {
          let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var cJ;
          null === (cJ = this.featureFlags) || void 0 === cJ || cJ.setPersonPropertiesForFlags(JJ, ZJ)
        }
        resetPersonPropertiesForFlags() {
          let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var ZJ;
          null === (ZJ = this.featureFlags) || void 0 === ZJ || ZJ.resetPersonPropertiesForFlags(JJ)
        }
        setGroupPropertiesForFlags(JJ) {
          let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var cJ;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (cJ = this.featureFlags) || void 0 === cJ || cJ.setGroupPropertiesForFlags(JJ, ZJ))
        }
        resetGroupPropertiesForFlags(JJ) {
          var ZJ;
          null === (ZJ = this.featureFlags) || void 0 === ZJ || ZJ.resetGroupPropertiesForFlags(JJ)
        }
        reset(JJ) {
          const ZJ = Qc(JJ) ? JJ : null == JJ ? void 0 : JJ.resetDeviceID,
            cJ = Qc(JJ) || null == JJ ? void 0 : JJ.bootstrap;
          this._reset(ZJ, !1, cJ)
        }
        _reset(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            cJ = arguments.length > 2 ? arguments[2] : void 0;
          var eJ, sJ, nJ, WJ, PJ, xJ;
          if (lW.info("reset"), !this.__loaded) return lW.uninitializedWarning("posthog.reset");
          const FJ = null == cJ ? void 0 : cJ.sessionID;
          this.config.bootstrap = cJ || (null === (eJ = this._originalUserConfig) || void 0 === eJ ? void 0 : eJ.bootstrap) || {}, null === (sJ = this.featureFlags) || void 0 === sJ || null === (nJ = sJ.updateConfig) || void 0 === nJ || nJ.call(sJ, this.config, this._shouldDisableFlags());
          const iJ = this.get_property(bJ),
            hJ = this.get_property(EJ),
            SJ = this.get_property(DJ);
          null === (WJ = this.sessionRecording) || void 0 === WJ || WJ.flushBeforeIdentityReset();
          const RJ = this.is_capturing();
          ZJ || this.consent.reset(), ZJ || !RJ || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const CJ = null === (PJ = this.persistence) || void 0 === PJ || null === (xJ = PJ._beginCookieSyncSuppression) || void 0 === xJ ? void 0 : xJ.call(PJ),
            tJ = this._isConsentTransition;
          this._isConsentTransition = tJ || ZJ;
          let gJ = !1;
          try {
            var pJ, qJ, jJ, IJ, wJ, LJ, AJ, HJ, aJ, vJ, zJ, QJ, VJ;
            if (null === (pJ = this.persistence) || void 0 === pJ || pJ.clear(), null === (qJ = this.sessionPersistence) || void 0 === qJ || qJ.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), Ac(SJ) || null === (vJ = this.persistence) || void 0 === vJ || vJ.register({
                $session_recording_remote_config: SJ
              }), null === (jJ = this.surveys) || void 0 === jJ || jJ.reset(), null === (IJ = this.featureFlags) || void 0 === IJ || IJ.reset(), null === (wJ = this.conversations) || void 0 === wJ || wJ.reset(), null === (LJ = this.logs) || void 0 === LJ || LJ.reset(), null === (AJ = this.metrics) || void 0 === AJ || AJ.reset(), null === (HJ = this.persistence) || void 0 === HJ || HJ.set_property("$user_state", "anonymous"), null === (aJ = this.sessionManager) || void 0 === aJ || aJ.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: EZ,
              $device_id: null
            }, "");
            else {
              const ZJ = this.config.get_device_id(PP());
              this.register_once({
                distinct_id: ZJ,
                $device_id: JJ ? ZJ : iJ
              }, ""), JJ || Ac(hJ) || this.register({
                [EJ]: hJ
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), cJ && (cJ.distinctID && !this._inCookielessMode() && (null === (VJ = this.persistence) || void 0 === VJ || VJ.set_property("$user_state", cJ.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: cJ.distinctID
              })), null === (zJ = this.featureFlags) || void 0 === zJ || zJ.initialize(), !ac(FJ) && !(null === (QJ = this.sessionManager) || void 0 === QJ ? void 0 : QJ.setBootstrapSessionId(FJ, !0)))) {
              const JJ = Is({}, cJ);
              delete JJ.sessionID, this.config.bootstrap = JJ
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, gJ = !0
          } finally {
            var GJ, kJ;
            this._isConsentTransition = tJ, CJ && (null === (GJ = this.persistence) || void 0 === GJ || null === (kJ = GJ._endCookieSyncSuppression) || void 0 === kJ || kJ.call(GJ, gJ))
          }
          this.reloadFeatureFlags()
        }
        shutdown(JJ) {
          var ZJ = this;
          return yc((function*() {
            if (!ZJ.__loaded) return void lW.uninitializedWarning("posthog.shutdown");
            ZJ._isShutdown = !0, clearTimeout(ZJ._extensionInitTimeout), ZJ._extensionInitTimeout = void 0;
            const JJ = ZJ._featureFlagsReloadingUnsubscribe;
            ZJ._featureFlagsReloadingUnsubscribe = void 0;
            for (const cJ of [() => {
                var JJ;
                return null === (JJ = ZJ.sessionRecording) || void 0 === JJ ? void 0 : JJ.dispose()
              }, () => {
                var JJ;
                return null === (JJ = ZJ.logs) || void 0 === JJ ? void 0 : JJ.flushLogs("sendBeacon")
              }, () => {
                var JJ;
                return null === (JJ = ZJ.metrics) || void 0 === JJ ? void 0 : JJ.flush("sendBeacon")
              }, () => {
                var JJ;
                return null === (JJ = ZJ.metrics) || void 0 === JJ ? void 0 : JJ.dispose()
              }, () => {
                var JJ;
                return null === (JJ = ZJ.logs) || void 0 === JJ ? void 0 : JJ.dispose()
              }, () => {
                var JJ;
                return null === (JJ = ZJ.surveys) || void 0 === JJ ? void 0 : JJ.dispose()
              }, () => {
                var JJ;
                return null === (JJ = ZJ.autocapture) || void 0 === JJ ? void 0 : JJ.dispose()
              }, () => null == JJ ? void 0 : JJ(), () => {
                var JJ;
                return null === (JJ = ZJ._requestQueue) || void 0 === JJ ? void 0 : JJ.unload()
              }, () => {
                var JJ;
                return null === (JJ = ZJ._retryQueue) || void 0 === JJ ? void 0 : JJ.unload()
              }, () => {
                var JJ;
                return null === (JJ = ZJ.featureFlags) || void 0 === JJ ? void 0 : JJ.destroy()
              }, () => {
                var JJ;
                return null === (JJ = ZJ.persistence) || void 0 === JJ ? void 0 : JJ.destroy()
              }, () => {
                var JJ;
                return null === (JJ = ZJ.sessionPersistence) || void 0 === JJ ? void 0 : JJ.destroy()
              }]) try {
              const JJ = cJ();
              JJ && Ic(JJ.then) && JJ.then(void 0, (JJ => {
                lW.error("Error during shutdown", JJ)
              }))
            } catch (JJ) {
              lW.error("Error during shutdown", JJ)
            }
          }))()
        }
        setIdentity(JJ, ZJ) {
          var cJ;
          delete this.config.identity_claims, this.config.identity_distinct_id = JJ, this.config.identity_hash = ZJ, this.alias(JJ), null === (cJ = this.conversations) || void 0 === cJ || cJ._onIdentityChanged()
        }
        clearIdentity() {
          var JJ;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (JJ = this.conversations) || void 0 === JJ || JJ._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var JJ, ZJ;
          return null !== (JJ = null === (ZJ = this.sessionManager) || void 0 === ZJ ? void 0 : ZJ.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== JJ ? JJ : ""
        }
        get_session_replay_url(JJ) {
          if (!this.sessionManager) return "";
          const {
            sessionId: ZJ,
            sessionStartTimestamp: cJ
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let eJ = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${ZJ}`);
          if ((null == JJ ? void 0 : JJ.withTimestamp) && cJ) {
            var sJ;
            const ZJ = null !== (sJ = JJ.timestampLookBack) && void 0 !== sJ ? sJ : 10;
            if (!cJ) return eJ;
            eJ += `?t=${Math.max(Math.floor(((new Date).getTime()-cJ)/1e3)-ZJ,0)}`
          }
          return eJ
        }
        alias(JJ, ZJ) {
          return JJ === this.get_property("$people_distinct_id") ? (lW.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (Ac(ZJ) && (ZJ = this.get_distinct_id()), JJ !== ZJ ? (this._register_single(HJ, JJ), this.capture("$create_alias", {
            alias: JJ,
            distinct_id: ZJ
          })) : (lW.warn("alias matches current distinct_id - skipping api call."), this.identify(JJ), -1)) : void 0
        }
        set_config(JJ) {
          const ZJ = Is({}, this.config);
          if (wc(JJ)) {
            var cJ, eJ, sJ, WJ, PJ, xJ, FJ, iJ, hJ, SJ, RJ, CJ, tJ, gJ;
            BW(this.config, fh(JJ));
            const wJ = this._is_persistence_disabled();
            if (this.persistence) {
              const JJ = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var pJ, qJ;
              if (JJ && this.sessionPersistence !== this.persistence && (null === (pJ = this.sessionPersistence) || void 0 === pJ || pJ.remove(), null === (qJ = this.sessionPersistence) || void 0 === qJ || qJ.destroy()), this.persistence.update_config(this.config, ZJ, wJ), JJ) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new jF(Is(Is({}, this.config), {}, {
                persistence: "sessionStorage"
              }), wJ, !1);
              else {
                var jJ;
                null === (jJ = this.sessionPersistence) || void 0 === jJ || jJ.update_config(Is(Is({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), Is(Is({}, ZJ), {}, {
                  persistence: "sessionStorage"
                }), wJ)
              }
            }
            const LJ = this._checkLocalStorageForDebug(this.config.debug);
            var IJ;
            Qc(LJ) && (this.config.debug = LJ), Qc(this.config.debug) && (this.config.debug ? (nJ.DEBUG = !0, CP._is_supported() && CP._set("ph_debug", !0), lW.info("set_config", {
              config: JJ,
              oldConfig: ZJ,
              newConfig: Is({}, this.config)
            })) : (nJ.DEBUG = !1, CP._is_supported() && CP._remove("ph_debug"))), null === (cJ = this.featureFlags) || void 0 === cJ || null === (eJ = cJ.updateConfig) || void 0 === eJ || eJ.call(cJ, this.config, this._shouldDisableFlags()), null === (sJ = this.exceptionObserver) || void 0 === sJ || sJ.onConfigChange(), null === (WJ = this.exceptions) || void 0 === WJ || WJ.onConfigChange(), null === (PJ = this.metrics) || void 0 === PJ || PJ.onConfigChange(), null === (xJ = this.webMCP) || void 0 === xJ || xJ.startIfEnabled(), null === (FJ = this.sessionRecording) || void 0 === FJ || FJ.startIfEnabledOrStop(), null === (iJ = this.tracingHeaders) || void 0 === iJ || iJ.startIfEnabledOrStop(), null === (hJ = this.autocapture) || void 0 === hJ || hJ.startIfEnabled(), null === (SJ = this.heatmaps) || void 0 === SJ || SJ.startIfEnabled(), ("capture_pageview" in JJ || "disable_capture_url_hashes" in JJ) && (null === (IJ = this.historyAutocapture) || void 0 === IJ || IJ.startIfEnabledOrStop()), null === (RJ = this.exceptionObserver) || void 0 === RJ || RJ.startIfEnabledOrStop(), null === (CJ = this.deadClicksAutocapture) || void 0 === CJ || CJ.startIfEnabledOrStop(), null === (tJ = this.surveys) || void 0 === tJ || tJ.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (gJ = this.externalIntegrations) || void 0 === gJ || gJ.startIfEnabledOrStop(), !ZJ.segment && this.config.segment && this.persistence && ax(this, Vh, !1)
          }
        }
        _overrideSDKInfo(JJ, ZJ) {
          nJ.LIB_NAME = JJ, nJ.LIB_VERSION = ZJ
        }
        startSessionRecording(JJ) {
          const ZJ = !0 === JJ,
            cJ = {
              sampling: ZJ || !!(null == JJ ? void 0 : JJ.sampling),
              linked_flag: ZJ || !!(null == JJ ? void 0 : JJ.linked_flag),
              url_trigger: ZJ || !!(null == JJ ? void 0 : JJ.url_trigger),
              event_trigger: ZJ || !!(null == JJ ? void 0 : JJ.event_trigger)
            };
          var eJ, sJ, nJ, WJ, PJ;
          Object.values(cJ).some(Boolean) && (null === (eJ = this.sessionManager) || void 0 === eJ || eJ.checkAndGetSessionAndWindowId(), cJ.sampling && (null === (sJ = this.sessionRecording) || void 0 === sJ || sJ.overrideSampling()), cJ.linked_flag && (null === (nJ = this.sessionRecording) || void 0 === nJ || nJ.overrideLinkedFlag()), cJ.url_trigger && (null === (WJ = this.sessionRecording) || void 0 === WJ || WJ.overrideTrigger("url")), cJ.event_trigger && (null === (PJ = this.sessionRecording) || void 0 === PJ || PJ.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var JJ;
          return !!(null === (JJ = this.sessionRecording) || void 0 === JJ ? void 0 : JJ.started)
        }
        captureException(JJ, ZJ) {
          try {
            if (!this.exceptions) return;
            const cJ = this.exceptions.buildProperties(JJ, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(Is(Is({}, cJ), ZJ))
          } catch (JJ) {
            return
          }
        }
        addExceptionStep(JJ, ZJ) {
          var cJ;
          null === (cJ = this.exceptions) || void 0 === cJ || cJ.addExceptionStep(JJ, ZJ)
        }
        captureLog(JJ) {
          var ZJ;
          null === (ZJ = this.logs) || void 0 === ZJ || ZJ.captureLog(JJ)
        }
        get logger() {
          var ZJ, cJ;
          return null !== (ZJ = null === (cJ = this.logs) || void 0 === cJ ? void 0 : cJ.logger) && void 0 !== ZJ ? ZJ : JJ._noopLogger
        }
        startExceptionAutocapture(JJ) {
          this.set_config({
            capture_exceptions: null == JJ || JJ
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(JJ) {
          var ZJ, cJ;
          return null !== (ZJ = null === (cJ = this.toolbar) || void 0 === cJ ? void 0 : cJ.loadToolbar(JJ)) && void 0 !== ZJ && ZJ
        }
        get_property(JJ) {
          var ZJ;
          return null === (ZJ = this.persistence) || void 0 === ZJ ? void 0 : ZJ.props[JJ]
        }
        getSessionProperty(JJ) {
          var ZJ;
          return null === (ZJ = this.sessionPersistence) || void 0 === ZJ ? void 0 : ZJ.props[JJ]
        }
        toString() {
          var JJ;
          let ZJ = null !== (JJ = this.config.name) && void 0 !== JJ ? JJ : Dh;
          return ZJ !== Dh && (ZJ = "posthog." + ZJ), ZJ
        }
        _isIdentified() {
          var JJ, ZJ;
          return "identified" === (null === (JJ = this.persistence) || void 0 === JJ ? void 0 : JJ.get_property("$user_state")) || "identified" === (null === (ZJ = this.sessionPersistence) || void 0 === ZJ ? void 0 : ZJ.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var JJ, ZJ;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && Lc(this.getGroups()) && !(null === (JJ = this.persistence) || void 0 === JJ || null === (JJ = JJ.props) || void 0 === JJ ? void 0 : JJ.__alias) && !(null === (ZJ = this.persistence) || void 0 === ZJ || null === (ZJ = ZJ.props) || void 0 === ZJ ? void 0 : ZJ.$epp))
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
        _requirePersonProcessing(JJ) {
          return "never" === this.config.person_profiles ? (lW.error(JJ + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(bZ, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const JJ = this.consent.isOptedOut();
          return this.config.disable_persistence || JJ && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var JJ, ZJ;
          const cJ = this._is_persistence_disabled();
          var eJ, sJ, nJ;
          return this.is_capturing() || null === (eJ = this.logs) || void 0 === eJ || eJ._onOptOut(), (null === (JJ = this.persistence) || void 0 === JJ ? void 0 : JJ._disabled) !== cJ && (null === (sJ = this.persistence) || void 0 === sJ || sJ.set_disabled(cJ)), (null === (ZJ = this.sessionPersistence) || void 0 === ZJ ? void 0 : ZJ._disabled) !== cJ && (null === (nJ = this.sessionPersistence) || void 0 === nJ || nJ.set_disabled(cJ)), this._persistSessionRegisteredPropKeys(), cJ
        }
        opt_in_capturing(ZJ) {
          var cJ;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var eJ, sJ, nJ, WJ, PJ, xJ;
              null === (eJ = this.sessionRecording) || void 0 === eJ || eJ.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (sJ = this.sessionManager) || void 0 === sJ || sJ.destroy(), null === (nJ = this.pageViewManager) || void 0 === nJ || nJ.destroy(), this.sessionManager = new Zh(this), this.pageViewManager = new Vx(this), this.persistence && (this.sessionPropsManager = new Ui(this, this.sessionManager, this.persistence));
              const ZJ = null !== (WJ = null === (PJ = this.config.__extensionClasses) || void 0 === PJ ? void 0 : PJ.sessionRecording) && void 0 !== WJ ? WJ : null === (xJ = JJ.__defaultExtensionClasses) || void 0 === xJ ? void 0 : xJ.sessionRecording;
              var FJ, iJ;
              ZJ && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new ZJ(this)), this._lastRemoteConfig && (null === (FJ = this.sessionRecording) || void 0 === FJ || null === (iJ = FJ.onRemoteConfig) || void 0 === iJ || iJ.call(FJ, this._lastRemoteConfig)))
            }
            var hJ, SJ;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (cJ = this.sessionRecording) || void 0 === cJ || cJ.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (hJ = this.surveys) || void 0 === hJ || hJ.loadIfEnabled()), (Ac(null == ZJ ? void 0 : ZJ.captureEventName) || (null == ZJ ? void 0 : ZJ.captureEventName)) && this.capture(null !== (SJ = null == ZJ ? void 0 : ZJ.captureEventName) && void 0 !== SJ ? SJ : "$opt_in", null == ZJ ? void 0 : ZJ.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else lW.warn(Gh)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : lW.warn(Gh)
        }
        _enterCookielessMode() {
          var JJ, ZJ;
          const cJ = this.sessionRecording;
          null == cJ || cJ.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: EZ,
            $device_id: null
          }), this._removeExtension(cJ), this.sessionRecording = void 0, null === (JJ = this.sessionManager) || void 0 === JJ || JJ.destroy(), null === (ZJ = this.pageViewManager) || void 0 === ZJ || ZJ.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const JJ = this.consent.consent;
          return 1 === JJ ? "granted" : 0 === JJ ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return TZ ? ch(TZ, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          oZ && ("visible" === oZ.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(BZ, {
            title: oZ.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (oZ.removeEventListener(wJ, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), oW(oZ, wJ, this._visibilityStateListener)))
        }
        debug(JJ) {
          !1 === JJ ? (null == XZ || XZ.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == XZ || XZ.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const JJ = this._originalUserConfig || {};
          return "advanced_disable_flags" in JJ ? !!JJ.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (lW.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(JJ, ZJ, cJ, eJ, sJ) {
            const nJ = ZJ in JJ && !ac(JJ[ZJ]),
              WJ = cJ in JJ && !ac(JJ[cJ]);
            return nJ ? JJ[ZJ] : !!WJ && (sJ && sJ.warn(`Config field '${cJ}' is deprecated. Please use '${ZJ}' instead. The old field will be removed in a future major version.`), JJ[cJ])
          }(JJ, "advanced_disable_flags", "advanced_disable_decide", 0, lW)
        }
        _runBeforeSend(JJ) {
          var ZJ;
          if (ac(this.config.before_send)) return JJ;
          const cJ = Object.keys(null !== (ZJ = JJ.properties) && void 0 !== ZJ ? ZJ : {}).filter(Gc),
            eJ = jc(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let sJ = JJ;
          for (const nJ of eJ) try {
            if (sJ = nJ(sJ), ac(sJ)) {
              const ZJ = `Event '${JJ.event}' was rejected in beforeSend function`;
              return Vc(JJ.event) ? lW.warn(`${ZJ}. This can cause unexpected behavior.`) : lW.info(ZJ), null
            }
            sJ.properties && !Lc(sJ.properties) || lW.warn(`Event '${JJ.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (ZJ) {
            return lW.error(`Error in beforeSend function for event '${JJ.event}':`, ZJ), null
          }
          for (const nJ of cJ)
            if (sJ.properties && ac(sJ.properties[nJ])) return lW.warn(`Event '${JJ.event}' had its '${nJ}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return sJ
        }
        getPageViewId() {
          var JJ;
          return null === (JJ = this.pageViewManager._currentPageview) || void 0 === JJ ? void 0 : JJ.pageViewId
        }
        captureTraceFeedback(JJ, ZJ) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(JJ),
            $ai_feedback_text: ZJ
          })
        }
        captureTraceMetric(JJ, ZJ, cJ) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(JJ),
            $ai_metric_name: ZJ,
            $ai_metric_value: String(cJ)
          })
        }
        _checkLocalStorageForDebug(JJ) {
          const ZJ = Qc(JJ) && !JJ,
            cJ = CP._is_supported() && "true" === CP._get("ph_debug");
          return !ZJ && (!!cJ || JJ)
        }
      };
    Uh.__defaultExtensionClasses = {}, Uh._noopLogger = (() => {
        const JJ = () => {};
        return {
          trace: JJ,
          debug: JJ,
          info: JJ,
          warn: JJ,
          error: JJ,
          fatal: JJ
        }
      })(),
      function(JJ, ZJ) {
        for (let cJ = 0; ZJ.length > cJ; cJ++) JJ.prototype[ZJ[cJ]] = mW(JJ.prototype[ZJ[cJ]])
      }(Uh, ["identify"]);
    var Th = class {
      constructor(JJ) {
        this.disabled = !1 === JJ;
        const ZJ = wc(JJ) ? JJ : {};
        this.thresholdPx = ZJ.threshold_px || 30, this.timeoutMs = ZJ.timeout_ms || 1e3, this.clickCount = ZJ.click_count || 3, this.clicks = []
      }
      isRageClick(JJ, ZJ, cJ) {
        if (this.disabled) return !1;
        const eJ = this.clicks[this.clicks.length - 1];
        if (eJ && Math.abs(JJ - eJ.x) + Math.abs(ZJ - eJ.y) < this.thresholdPx && this.timeoutMs > cJ - eJ.timestamp) {
          if (this.clicks.push({
              x: JJ,
              y: ZJ,
              timestamp: cJ
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: JJ,
          y: ZJ,
          timestamp: cJ
        }];
        return !1
      }
    };
    const oh = "$copy_autocapture",
      JS = NW("[AutoCapture]");

    function ZS(JJ, ZJ) {
      return ZJ.length > JJ ? ZJ.slice(0, JJ) + "..." : ZJ
    }

    function cS(JJ) {
      if (JJ.previousElementSibling) return JJ.previousElementSibling;
      let ZJ = JJ;
      do {
        ZJ = ZJ.previousSibling
      } while (ZJ && !GP(ZJ));
      return ZJ
    }
    var eS = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(JJ) {
          var ZJ;
          if (!xx(JJ)) return !0;
          const cJ = null !== (ZJ = this._refreshConfig().css_selector_ignorelist) && void 0 !== ZJ ? ZJ : mP,
            eJ = new Set;
          let sJ = JJ;
          for (; sJ;) {
            if (eJ.size >= 1e3 || eJ.has(sJ)) return !0;
            eJ.add(sJ);
            const JJ = sJ,
              ZJ = OP(JJ);
            if (Sc(ZJ, "ph-no-capture") || Sc(ZJ, "ph-sensitive") || Fx(JJ) || cJ.some((ZJ => DP(JJ, ZJ)))) return !0;
            const nJ = sJ.parentNode;
            sJ = MP(nJ) ? nJ.host : nJ && GP(nJ) ? nJ : null
          }
          return !1
        }
        _trackPointer(JJ) {
          if (!this.isEnabled || "pointercancel" === JJ.type) return void this._clearPointer();
          if ("pointerdown" === JJ.type) {
            this._clearPointer();
            const cJ = NP(JJ);
            var ZJ;
            return void(JJ.isPrimary && 0 === JJ.button && !JJ.ctrlKey && cJ && GP(cJ) && (this._pointerDown = {
              target: cJ,
              excluded: this._isExcludedPointerTarget(cJ),
              id: JJ.pointerId,
              x: JJ.clientX,
              y: JJ.clientY,
              released: !1,
              distinctId: null === (ZJ = this._client) || void 0 === ZJ ? void 0 : ZJ.distinctId
            }))
          }
          const cJ = this._pointerDown;
          cJ && (JJ.pointerId !== cJ.id || Math.abs(JJ.clientX - cJ.x) > 5 || Math.abs(JJ.clientY - cJ.y) > 5 ? this._clearPointer() : "pointerup" === JJ.type && (cJ.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(JJ) {
          var ZJ;
          const cJ = this._pointerDown;
          this._clearPointer();
          const eJ = NP(JJ);
          if ((null == cJ ? void 0 : cJ.released) && cJ.target.isConnected && cJ.distinctId === (null === (ZJ = this._client) || void 0 === ZJ ? void 0 : ZJ.distinctId) && JJ.pointerId === cJ.id && (JJ.detail > 0 || "touch" === JJ.pointerType || "pen" === JJ.pointerType) && 0 === JJ.button && 5 >= Math.abs(JJ.clientX - cJ.x) && 5 >= Math.abs(JJ.clientY - cJ.y) && eJ && (kP(eJ, "html") || kP(eJ, "body"))) {
            var sJ;
            if (cJ.excluded) return null;
            const JJ = null !== (sJ = this._refreshConfig().css_selector_ignorelist) && void 0 !== sJ ? sJ : mP;
            return [eJ, null == oZ ? void 0 : oZ.documentElement, null == oZ ? void 0 : oZ.body].some((ZJ => {
              if (!ZJ) return !1;
              const cJ = OP(ZJ);
              return Sc(cJ, "ph-no-capture") || Sc(cJ, "ph-sensitive") || !xx(ZJ) || Fx(ZJ) || JJ.some((JJ => DP(ZJ, JJ)))
            })) ? null : cJ.target
          }
        }
        constructor(JJ) {
          this._configSource = JJ, this.name = Ah, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new Th(this._config.rageclick), this._elementSelectors = null
        }
        setup(JJ) {
          this._compileUrlPatterns(), this._client = JJ;
          const ZJ = JJ.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? ZJ.dispose() : (this._remoteConfigSubscription = ZJ, this.startIfEnabled())
        }
        dispose() {
          var JJ;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (JJ = this._remoteConfigSubscription) || void 0 === JJ || JJ.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var JJ, ZJ;
          return this._refreshConfig(), this._config.url_allowlist = null === (JJ = this._config.url_allowlist) || void 0 === JJ ? void 0 : JJ.map((JJ => new RegExp(JJ))), this._config.url_ignorelist = null === (ZJ = this._config.url_ignorelist) || void 0 === ZJ ? void 0 : ZJ.map((JJ => new RegExp(JJ))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void JS.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!XZ || !oZ) return;
          const JJ = this._domEventHandler = JJ => {
            JJ = JJ || (null == XZ ? void 0 : XZ.event);
            try {
              if ("blur" === JJ.type) return void this._clearPointer();
              if (0 === JJ.type.indexOf("pointer")) return void this._trackPointer(JJ);
              const ZJ = "click" === JJ.type ? this._recoverClickTarget(JJ) : void 0;
              if (Hc(ZJ)) return;
              this._captureEvent(JJ, "$autocapture", ZJ)
            } catch (JJ) {
              JS.error("Failed to capture event", JJ)
            }
          };
          if (oW(XZ, "blur", JJ), oW(oZ, "submit", JJ, {
              capture: !0
            }), oW(oZ, "change", JJ, {
              capture: !0
            }), oW(oZ, "click", JJ, {
              capture: !0
            }), DW(["pointerdown", "pointermove", "pointerup", "pointercancel"], (ZJ => {
              oW(oZ, ZJ, JJ, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const JJ = this._copiedTextHandler = JJ => {
              JJ = JJ || (null == XZ ? void 0 : XZ.event);
              try {
                this._captureEvent(JJ, oh)
              } catch (JJ) {
                JS.error("Failed to capture clipboard event", JJ)
              }
            };
            oW(oZ, "copy", JJ, {
              capture: !0
            }), oW(oZ, "cut", JJ, {
              capture: !0
            }), oW(oZ, "paste", JJ, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == XZ || XZ.removeEventListener("blur", this._domEventHandler), DW(["pointerdown", "pointermove", "pointerup", "pointercancel"], (JJ => {
            null == oZ || oZ.removeEventListener(JJ, this._domEventHandler, !0)
          })), null == oZ || oZ.removeEventListener("submit", this._domEventHandler, !0), null == oZ || oZ.removeEventListener("change", this._domEventHandler, !0), null == oZ || oZ.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == oZ || oZ.removeEventListener("copy", this._copiedTextHandler, !0), null == oZ || oZ.removeEventListener("cut", this._copiedTextHandler, !0), null == oZ || oZ.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(JJ) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !JJ.ok) return void this.startIfEnabled();
          const ZJ = JJ.config;
          ZJ.elementsChainAsString && (this._elementsChainAsString = ZJ.elementsChainAsString);
          const cJ = ZJ.autocapture_opt_out;
          var eJ;
          Qc(cJ) && (null === (eJ = this._client) || void 0 === eJ || eJ.kv.set("$autocapture_disabled_server_side", cJ), this._isDisabledServerSide = cJ), this.startIfEnabled()
        }
        setElementSelectors(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          JJ.size ? this._elementSelectorsByOwner.set(ZJ, new Set(JJ)) : this._elementSelectorsByOwner.delete(ZJ);
          const cJ = new Set;
          this._elementSelectorsByOwner.forEach((JJ => {
            JJ.forEach((JJ => cJ.add(JJ)))
          })), this._elementSelectors = cJ
        }
        getElementSelectors(JJ, ZJ) {
          var cJ;
          const eJ = [];
          return null === (cJ = this._elementSelectors) || void 0 === cJ || cJ.forEach((cJ => {
            const sJ = null == oZ ? void 0 : oZ.querySelectorAll(cJ);
            null == sJ || sJ.forEach((sJ => {
              JJ !== sJ && ZJ !== sJ || Sc(eJ, cJ) || eJ.push(cJ)
            }))
          })), eJ
        }
        get isEnabled() {
          var JJ, ZJ;
          if (this._disposed) return !1;
          const cJ = null === (JJ = this._client) || void 0 === JJ ? void 0 : JJ.kv.get(kJ),
            eJ = this._isDisabledServerSide,
            sJ = this._refreshConfig();
          if (!sJ.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const nJ = sJ.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (Hc(eJ) && !Qc(cJ) && !nJ) return !1;
          const WJ = null !== (ZJ = this._isDisabledServerSide) && void 0 !== ZJ ? ZJ : !!cJ;
          return !!sJ.enabled && !WJ
        }
        _captureEvent(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            cJ = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let eJ = cJ || NP(JJ);
          dP(eJ) && (eJ = eJ.parentNode || null);
          const sJ = this._compileUrlPatterns();
          var nJ;
          "$autocapture" === ZJ && "click" === JJ.type && JJ instanceof MouseEvent && sJ.rageclick && (null === (nJ = this.rageclicks) || void 0 === nJ ? void 0 : nJ.isRageClick(JJ.clientX, JJ.clientY, JJ.timeStamp || (new Date).getTime())) && nx(eJ, sJ.rageclick) && this._captureEvent(JJ, "$rageclick", cJ);
          const WJ = ZJ === oh,
            PJ = WJ ? Is(Is({}, sJ), {}, {
              dom_event_allowlist: void 0
            }) : sJ;
          if (eJ && function(JJ, ZJ, cJ, eJ, sJ, nJ) {
              var WJ;
              if (!XZ || Wx(JJ)) return !1;
              if ((null == cJ ? void 0 : cJ.url_allowlist) && !uP(cJ.url_allowlist, nJ)) return !1;
              if ((null == cJ ? void 0 : cJ.url_ignorelist) && uP(cJ.url_ignorelist, nJ)) return !1;
              if (null == cJ ? void 0 : cJ.dom_event_allowlist) {
                const JJ = cJ.dom_event_allowlist;
                if (JJ && !JJ.some((JJ => ZJ.type === JJ))) return !1
              }
              const {
                parentIsUsefulElement: PJ,
                targetElementList: xJ
              } = Px(JJ, eJ);
              if (! function(JJ, ZJ) {
                  const cJ = null == ZJ ? void 0 : ZJ.element_allowlist;
                  if (Ac(cJ)) return !0;
                  for (const eJ of JJ)
                    if (cJ.some((JJ => eJ.tagName.toLowerCase() === JJ))) return !0;
                  return !1
                }(xJ, cJ)) return !1;
              if (!BP(xJ, null == cJ ? void 0 : cJ.css_selector_allowlist)) return !1;
              if (BP(xJ, null !== (WJ = null == cJ ? void 0 : cJ.css_selector_ignorelist) && void 0 !== WJ ? WJ : mP)) return !1;
              try {
                const cJ = XZ.getComputedStyle(JJ);
                if (cJ && "pointer" === cJ.getPropertyValue("cursor") && "click" === ZJ.type) return !0
              } catch (JJ) {}
              const FJ = JJ.tagName.toLowerCase();
              switch (FJ) {
                case "html":
                  return !1;
                case "form":
                  return (sJ || ["submit"]).indexOf(ZJ.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (sJ || ["change", "click"]).indexOf(ZJ.type) >= 0;
                default:
                  return PJ ? (sJ || ["click"]).indexOf(ZJ.type) >= 0 : (sJ || ["click"]).indexOf(ZJ.type) >= 0 && (yP.indexOf(FJ) > -1 || "true" === JJ.getAttribute("contenteditable"))
              }
            }(eJ, JJ, PJ, WJ, WJ ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: sJ.getCurrentUrl
              }
            })) {
            var xJ;
            const {
              props: cJ,
              explicitNoCapture: nJ,
              target: WJ
            } = function(JJ, ZJ) {
              let {
                e: cJ,
                maskAllElementAttributes: eJ,
                maskAllText: sJ,
                elementAttributeIgnoreList: nJ,
                elementsChainAsString: WJ,
                disableCaptureUrlHashes: PJ
              } = ZJ;
              var xJ, FJ;
              if (!GP(JJ)) return {
                props: {}
              };
              const iJ = [JJ],
                hJ = new Set([JJ]);
              let SJ = JJ;
              for (; SJ.parentNode && !kP(SJ, "body") && 1e3 > iJ.length;)
                if (MP(SJ.parentNode)) {
                  const JJ = SJ.parentNode.host;
                  if (hJ.has(JJ)) break;
                  hJ.add(JJ), iJ.push(JJ), SJ = JJ
                } else {
                  if (!GP(SJ.parentNode)) break;
                  if (hJ.has(SJ.parentNode)) break;
                  hJ.add(SJ.parentNode), iJ.push(SJ.parentNode), SJ = SJ.parentNode
                } const RJ = "click" === cJ.type && "http://www.w3.org/2000/svg" === JJ.namespaceURI ? iJ.findIndex((JJ => kP(JJ, "button") || kP(JJ, "a"))) : -1;
              RJ > 0 && (sJ = sJ || iJ.slice(0, RJ + 1).some((JJ => !xx(JJ) || Fx(JJ))));
              const CJ = [],
                tJ = {};
              let gJ, pJ = !1,
                qJ = !1;
              if (DW(iJ, (JJ => {
                  const ZJ = xx(JJ);
                  if (kP(JJ, "a") && !eJ && !(null == nJ ? void 0 : nJ.includes("href"))) {
                    const cJ = JJ.getAttribute("href");
                    pJ = !!(ZJ && cJ && px(cJ)) && (PJ ? hs(cJ) : cJ)
                  }
                  Sc(OP(JJ), "ph-no-capture") && (qJ = !0), CJ.push(function(JJ, ZJ, cJ, eJ) {
                    let sJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const nJ = JJ.tagName.toLowerCase(),
                      WJ = {
                        tag_name: nJ
                      };
                    yP.indexOf(nJ) > -1 && !cJ && (WJ.$el_text = "a" === nJ.toLowerCase() || "button" === nJ.toLowerCase() ? ZS(1024, qx(JJ)) : ZS(1024, lP(JJ)));
                    const PJ = OP(JJ);
                    ZJ || (null == eJ ? void 0 : eJ.includes("class")) || 0 >= PJ.length || (WJ.classes = PJ.filter((function(JJ) {
                      return "" !== JJ
                    }))), DW(JJ.attributes, (function(cJ) {
                      var nJ;
                      if ((!Fx(JJ) || -1 !== ["name", "id", "class", "aria-label"].indexOf(cJ.name)) && !(null == eJ ? void 0 : eJ.includes(cJ.name)) && !ZJ && px(cJ.value) && (!bc(nJ = cJ.name) || "_ngcontent" !== nJ.substring(0, 10) && "_nghost" !== nJ.substring(0, 7))) {
                        let JJ = cJ.value;
                        "class" === cJ.name && (JJ = YP(JJ).join(" ")), WJ["attr__" + cJ.name] = ZS(1024, "href" === cJ.name && sJ ? hs(JJ) : JJ)
                      }
                    }));
                    let xJ = 1,
                      FJ = 1,
                      iJ = JJ;
                    for (; iJ = cS(iJ);) xJ++, iJ.tagName === JJ.tagName && FJ++;
                    return WJ.nth_child = xJ, WJ.nth_of_type = FJ, WJ
                  }(JJ, eJ, sJ, nJ, PJ)), DW(function(JJ) {
                    if (!xx(JJ)) return {};
                    const ZJ = {};
                    return DW(JJ.attributes, (function(JJ) {
                      if (JJ.name && 0 === JJ.name.indexOf("data-ph-capture-attribute")) {
                        const cJ = JJ.name.replace("data-ph-capture-attribute-", ""),
                          eJ = JJ.value;
                        cJ && eJ && px(eJ) && (ZJ[cJ] = eJ)
                      }
                    })), ZJ
                  }(JJ), ((JJ, ZJ) => {
                    ({}).hasOwnProperty.call(tJ, ZJ) || (tJ[ZJ] = JJ)
                  }))
                })), qJ) return {
                props: {},
                explicitNoCapture: qJ
              };
              if (RJ > 0 && (JJ = iJ[RJ], CJ.splice(0, RJ)), sJ || (CJ[0].$el_text = kP(JJ, "a") || kP(JJ, "button") ? qx(JJ) : lP(JJ)), pJ) {
                var jJ, IJ;
                CJ[0].attr__href = pJ;
                const JJ = null === (jJ = Nx(pJ)) || void 0 === jJ ? void 0 : jJ.host,
                  ZJ = null == XZ || null === (IJ = XZ.location) || void 0 === IJ ? void 0 : IJ.host;
                JJ && ZJ && JJ !== ZJ && (gJ = pJ)
              }
              return {
                props: BW((LJ = cJ.type, {
                  $event_type: LJ,
                  $ce_version: 1
                }), WJ ? {} : {
                  $elements: CJ
                }, {
                  $elements_chain: (wJ = CJ, jc(wJ) ? function(JJ) {
                    return JJ.map((JJ => {
                      var ZJ, cJ;
                      let eJ = "";
                      if (JJ.tag_name && (eJ += JJ.tag_name), JJ.attr_class) {
                        JJ.attr_class.sort();
                        for (const ZJ of JJ.attr_class) eJ += `.${ZJ.replace(/"/g,"")}`
                      }
                      const sJ = Is(Is(Is(Is({}, JJ.text ? {
                          text: JJ.text
                        } : {}), {}, {
                          "nth-child": null !== (ZJ = JJ.nth_child) && void 0 !== ZJ ? ZJ : 0,
                          "nth-of-type": null !== (cJ = JJ.nth_of_type) && void 0 !== cJ ? cJ : 0
                        }, JJ.href ? {
                          href: JJ.href
                        } : {}), JJ.attr_id ? {
                          attr_id: JJ.attr_id
                        } : {}), JJ.attributes),
                        nJ = {};
                      return rW(sJ).sort(((JJ, ZJ) => {
                        let [cJ] = JJ, [eJ] = ZJ;
                        return function(JJ, ZJ) {
                          return ZJ > JJ ? -1 : JJ > ZJ ? 1 : 0
                        }(cJ, eJ)
                      })).forEach((JJ => {
                        let [ZJ, cJ] = JJ;
                        return nJ[Ix(ZJ.toString())] = Ix(cJ.toString())
                      })), eJ += ":", eJ += rW(nJ).map((JJ => {
                        let [ZJ, cJ] = JJ;
                        return `${ZJ}="${cJ}"`
                      })).join(""), eJ
                    })).join(";")
                  }(function(JJ) {
                    return JJ.map((JJ => {
                      var ZJ, cJ;
                      const eJ = {
                        text: null === (ZJ = JJ.$el_text) || void 0 === ZJ ? void 0 : ZJ.slice(0, 400),
                        tag_name: JJ.tag_name,
                        href: null === (cJ = JJ.attr__href) || void 0 === cJ ? void 0 : cJ.slice(0, 2048),
                        attr_class: wx(JJ),
                        attr_id: JJ.attr__id,
                        nth_child: JJ.nth_child,
                        nth_of_type: JJ.nth_of_type,
                        attributes: {}
                      };
                      return rW(JJ).filter((JJ => {
                        let [ZJ] = JJ;
                        return 0 === ZJ.indexOf("attr__")
                      })).forEach((JJ => {
                        let [ZJ, cJ] = JJ;
                        return eJ.attributes[ZJ] = cJ
                      })), eJ
                    }))
                  }(wJ)) : "")
                }, (null === (xJ = CJ[0]) || void 0 === xJ ? void 0 : xJ.$el_text) ? {
                  $el_text: null === (FJ = CJ[0]) || void 0 === FJ ? void 0 : FJ.$el_text
                } : {}, gJ && "click" === cJ.type ? {
                  $external_click_url: gJ
                } : {}, tJ),
                target: JJ
              };
              var wJ, LJ
            }(eJ, {
              e: JJ,
              maskAllElementAttributes: sJ.maskAllElementAttributes,
              maskAllText: sJ.maskAllText,
              elementAttributeIgnoreList: sJ.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: sJ.disableCaptureUrlHashes
            });
            if (nJ) return !1;
            const PJ = this.getElementSelectors(eJ, WJ);
            if (PJ && PJ.length > 0 && (cJ.$element_selectors = PJ), ZJ === oh) {
              const ZJ = JJ.type || "clipboard";
              if ("paste" !== ZJ) {
                var FJ, iJ;
                const JJ = null == XZ || null === (FJ = XZ.getSelection()) || void 0 === FJ ? void 0 : FJ.toString(),
                  ZJ = KP(JJ);
                if (!ZJ) return !1;
                cJ.$selected_content = ZJ, cJ.$clipboard_text_length = null !== (iJ = null == JJ ? void 0 : JJ.length) && void 0 !== iJ ? iJ : 0
              }
              cJ.$copy_type = ZJ
            }
            return null === (xJ = this._client) || void 0 === xJ || xJ.capture(ZJ, cJ), !0
          }
        }
        isBrowserSupported() {
          return Ic(null == oZ ? void 0 : oZ.querySelectorAll)
        }
      },
      sS = class {
        constructor(JJ) {
          this._instance = JJ
        }
        refresh(JJ) {
          const ZJ = this._instance.config,
            cJ = wc(ZJ.autocapture) ? ZJ.autocapture : void 0;
          JJ.enabled = !!ZJ.autocapture, JJ.rageclick = ZJ.rageclick, JJ.maskAllElementAttributes = ZJ.mask_all_element_attributes, JJ.maskAllText = ZJ.mask_all_text, JJ.disableCaptureUrlHashes = ZJ.disable_capture_url_hashes, JJ.getCurrentUrl = ZJ.get_current_url, JJ.remoteRequestsDisabled = this._instance._shouldDisableFlags(), JJ.url_allowlist = null == cJ ? void 0 : cJ.url_allowlist, JJ.url_ignorelist = null == cJ ? void 0 : cJ.url_ignorelist, JJ.dom_event_allowlist = null == cJ ? void 0 : cJ.dom_event_allowlist, JJ.element_allowlist = null == cJ ? void 0 : cJ.element_allowlist, JJ.css_selector_allowlist = null == cJ ? void 0 : cJ.css_selector_allowlist, JJ.css_selector_ignorelist = null == cJ ? void 0 : cJ.css_selector_ignorelist, JJ.element_attribute_ignorelist = null == cJ ? void 0 : cJ.element_attribute_ignorelist, JJ.capture_copied_text = null == cJ ? void 0 : cJ.capture_copied_text
        }
      };
    const nS = NW("[ExceptionAutocapture]"),
      WS = () => {},
      PS = JJ => {
        var ZJ;
        if (Ic(JJ)) return null !== (ZJ = JJ.__posthog_layer__) && void 0 !== ZJ ? ZJ : JJ.__rrweb_layer__
      };

    function xS(JJ, ZJ, cJ) {
      try {
        if (!(ZJ in JJ)) return WS;
        const eJ = {
            next: JJ[ZJ]
          },
          sJ = cJ((function() {
            for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
            return eJ.next.apply(this, ZJ)
          }));
        return Ic(sJ) && (sJ.prototype = sJ.prototype || {}, Object.defineProperties(sJ, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: eJ
          }
        })), JJ[ZJ] = sJ, () => {
          if (JJ[ZJ] === sJ) return void(JJ[ZJ] = eJ.next);
          let cJ = JJ[ZJ],
            nJ = PS(cJ);
          for (; nJ;) {
            if (nJ.next === sJ) return void(nJ.next = eJ.next);
            cJ = nJ.next, nJ = PS(cJ)
          }
        }
      } catch (JJ) {
        return WS
      }
    }
    const FS = NW("[TracingHeaders]"),
      iS = NW("[Web Vitals]"),
      hS = 9e5,
      SS = ["CLS", "FCP", "INP", "LCP"],
      RS = ["INP", "LCP"],
      CS = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      tS = "disabled",
      gS = "lazy_loading",
      pS = NW("[SessionRecording]"),
      qS = [zZ, QZ, VZ, GZ, kZ, dZ, MZ, YZ, uZ],
      jS = NW("[Heatmaps]");

    function IS(JJ) {
      return wc(JJ) && "clientX" in JJ && "clientY" in JJ && vc(JJ.clientX) && vc(JJ.clientY)
    }
    const wS = NW("[Product Tours]"),
      LS = JJ => {
        var ZJ;
        return !JJ.config.disable_product_tours && !!(null === (ZJ = JJ.persistence) || void 0 === ZJ ? void 0 : ZJ.get_property(lJ))
      },
      AS = ["$set_once", "$set"],
      bS = NW("[SiteApps]"),
      ES = "Error while initializing PostHog app with config id ",
      HS = (JJ, ZJ) => (null == JJ ? void 0 : JJ.then) ? JJ.then(ZJ) : ZJ(JJ),
      aS = "SDK is not enabled or survey functionality is not yet loaded",
      vS = "Disabled. Not loading surveys.";
    var zS = class {
      constructor(JJ, ZJ) {
        this._configSource = JJ, this._initialClientState = ZJ, this.name = Hh, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = JJ => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!JJ.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), gh.warn("Remote config unavailable. Not loading surveys.");
          const ZJ = JJ.config.surveys;
          if (ac(ZJ)) return gh.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = Qc(ZJ) ? ZJ : ZJ.length > 0, gh.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = JJ => {
          this._activeMatchingSurveyCallbacks.slice().forEach((ZJ => this._notifyActiveMatchingSurveyCallback(ZJ, JJ)))
        }
      }
      setup(JJ) {
        if (!this._disposed) return this._initializingClient = JJ, HS(JJ.kv.initialize(), (() => {
          if (this._initializingClient !== JJ || this._disposed) return;
          this._initializingClient = void 0, this._client = JJ;
          const ZJ = JJ.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? ZJ.dispose() : (this._remoteConfigSubscription = ZJ, this.loadIfEnabled())
        }))
      }
      dispose() {
        var JJ, ZJ, cJ, eJ, sJ;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (JJ = this._remoteConfigSubscription) || void 0 === JJ || JJ.dispose(), this._remoteConfigSubscription = void 0, null === (ZJ = this._surveyEventReceiver) || void 0 === ZJ || ZJ.dispose(), this._surveyEventReceiver = null, null === (cJ = this._surveyManager) || void 0 === cJ || null === (eJ = cJ.dispose) || void 0 === eJ || eJ.call(cJ), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((JJ => {
          JJ.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (sJ = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === sJ || sJ.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((JJ => clearTimeout(JJ))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var JJ, ZJ;
        null === (JJ = this._surveyManager) || void 0 === JJ || null === (ZJ = JJ.clearInMemoryInProgressSurveyState) || void 0 === ZJ || ZJ.call(JJ);
        try {
          var cJ;
          null === (cJ = this._surveyEventReceiver) || void 0 === cJ || cJ.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const JJ = [];
          for (let ZJ = 0; ZJ < localStorage.length; ZJ++) {
            const cJ = localStorage.key(ZJ);
            ((null == cJ ? void 0 : cJ.startsWith("seenSurvey_")) || (null == cJ ? void 0 : cJ.startsWith("inProgressSurvey_"))) && JJ.push(cJ)
          }
          JJ.forEach((JJ => localStorage.removeItem(JJ)))
        } catch (JJ) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const JJ = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void gh.info("Already initializing surveys, skipping...");
        if (JJ.disableSurveys) return void gh.info(vS);
        if (JJ.cookielessMode && this._configSource.isOptedOut()) return void gh.info("Not loading surveys in cookieless mode without consent.");
        const ZJ = this._configSource.getExtensions();
        if (!ZJ) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (Ac(this._isSurveysEnabled) && !JJ.advancedEnableSurveys) return;
        const cJ = this._isSurveysEnabled || JJ.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const JJ = ZJ.generateSurveys;
          if (JJ) return this._completeSurveyInitialization(JJ, cJ), void(this._isInitializingSurveys = !1);
          const eJ = ZJ.loadExternalDependency;
          if (!eJ) return this._handleSurveyLoadError(KZ), void(this._isInitializingSurveys = !1);
          eJ((JJ => {
            try {
              if (this._disposed) return;
              const ZJ = this._configSource.getExtensions();
              JJ || !(null == ZJ ? void 0 : ZJ.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", JJ) : this._completeSurveyInitialization(ZJ.generateSurveys, cJ)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (JJ) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", JJ), JJ
        }
      }
      _completeSurveyInitialization(JJ, ZJ) {
        var cJ, eJ;
        if (this._disposed) return;
        this._surveyManager = JJ(ZJ), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const sJ = null === (cJ = null !== (eJ = this._client) && void 0 !== eJ ? eJ : this._initialClientState) || void 0 === cJ ? void 0 : cJ.kv.get(WZ);
        sJ && this._registerEventOrActionBasedSurveys(sJ), gh.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(JJ, ZJ) {
        this._surveyInitializationFailed = !0, gh.error(JJ, ZJ), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: JJ
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: JJ
        })
      }
      onSurveysLoaded(JJ) {
        return this._surveyCallbacks.push(JJ), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((ZJ => ZJ !== JJ))
        }
      }
      getSurveys(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var cJ;
        const eJ = null !== (cJ = this._client) && void 0 !== cJ ? cJ : this._initialClientState;
        if (!eJ || this._disposed) return;
        if (this._config.disableSurveys) return gh.info(vS), JJ([]);
        const sJ = eJ.kv.get(WZ);
        if (sJ && !ZJ) return JJ(sJ, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((ZJ => {
          let {
            surveys: cJ,
            context: eJ
          } = ZJ;
          this._disposed || JJ(cJ, eJ)
        })).catch((JJ => gh.error("Error in survey callback", JJ)));
        const nJ = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: eJ.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((JJ => {
          try {
            return this._handleSurveyResponse(eJ, JJ)
          } catch (JJ) {
            return gh.error("Error processing surveys response", JJ), this._handleSurveyResponse(eJ, {
              statusCode: 0,
              error: JJ
            })
          }
        }), (JJ => this._handleSurveyResponse(eJ, {
          statusCode: 0,
          error: JJ
        })));
        this._getSurveysInFlightPromise = nJ;
        const WJ = () => {
          this._getSurveysInFlightPromise === nJ && (this._getSurveysInFlightPromise = null)
        };
        nJ.then((ZJ => {
          WJ(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(ZJ.context), JJ(ZJ.surveys, ZJ.context))
        }), WJ).catch((JJ => gh.error("Error in survey callback", JJ)))
      }
      _sendSurveysRequest(JJ, ZJ) {
        const cJ = this._client;
        return cJ ? cJ.sendRequest(JJ, ZJ) : new Promise((JJ => JJ({
          statusCode: 0,
          error: new Error(aS)
        })))
      }
      _handleSurveyResponse(JJ, ZJ) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: aS
          }
        };
        const cJ = ZJ.statusCode;
        if (200 !== cJ || !ZJ.json) {
          const JJ = `Surveys API could not be loaded, status: ${cJ}`;
          return 0 !== cJ ? gh.error(JJ) : ZJ.error || gh.warn(JJ), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: JJ
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const eJ = ZJ.json.surveys || [];
        return JJ.kv.set({
          [WZ]: eJ,
          [PZ]: Date.now()
        }), this._registerEventOrActionBasedSurveys(eJ), {
          surveys: eJ,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(JJ) {
        var ZJ;
        const cJ = JJ.filter((JJ => function(JJ) {
          return !(!JJ.start_date || JJ.end_date)
        }(JJ) && (nh(JJ) || function(JJ) {
          var ZJ;
          return !!(null === (ZJ = JJ.conditions) || void 0 === ZJ || null === (ZJ = ZJ.actions) || void 0 === ZJ || null === (ZJ = ZJ.values) || void 0 === ZJ ? void 0 : ZJ.length)
        }(JJ))));
        null === (ZJ = this._surveyEventReceiver) || void 0 === ZJ || ZJ.replace(cJ)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var JJ, ZJ;
        const cJ = null === (JJ = null !== (ZJ = this._client) && void 0 !== ZJ ? ZJ : this._initialClientState) || void 0 === JJ ? void 0 : JJ.kv.get(PZ);
        return vc(cJ) && Date.now() - cJ > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return vc(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(JJ, ZJ) {
        var cJ;
        const eJ = {
          id: JJ,
          current_iteration: null !== (cJ = null == ZJ ? void 0 : ZJ.iteration) && void 0 !== cJ ? cJ : null
        };
        ph(eJ);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (JJ) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(JJ) {
        for (const ZJ of this._surveyCallbacks) try {
          if (!JJ.isLoaded) return ZJ([], JJ);
          this.getSurveys(ZJ)
        } catch (JJ) {
          gh.error("Error in survey callback", JJ)
        }
      }
      getActiveMatchingSurveys(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!ac(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(JJ, ZJ);
        gh.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(JJ) {
        var ZJ, cJ;
        if (this._disposed) return () => {};
        const eJ = {
          callback: JJ,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(eJ), this._startActiveMatchingSurveyConditions();
        const sJ = null === (ZJ = null !== (cJ = this._client) && void 0 !== cJ ? cJ : this._initialClientState) || void 0 === ZJ ? void 0 : ZJ.kv.get(WZ);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !sJ && !ac(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(eJ, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(eJ), () => {
          var JJ;
          eJ.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((JJ => JJ !== eJ)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (JJ = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === JJ || JJ.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var JJ, ZJ, cJ;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (JJ = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== JJ || (this._activeMatchingSurveyConditionsUnsubscribe = null === (ZJ = (cJ = this._configSource).onMatchingConditionsChanged) || void 0 === ZJ ? void 0 : ZJ.call(cJ, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(JJ, ZJ) {
        if (this._disposed || !JJ.active) return;
        const cJ = ++JJ.revision,
          eJ = eJ => {
            if (!this._disposed && JJ.active && cJ === JJ.revision) try {
              const cJ = null != ZJ ? ZJ : {
                  isLoaded: !0
                },
                sJ = JSON.stringify([eJ, cJ]);
              if (sJ === JJ.lastResult) return;
              JJ.lastResult = sJ, JJ.callback(eJ, cJ)
            } catch (JJ) {
              gh.error("Error in active matching surveys callback", JJ)
            }
          };
        try {
          ZJ && !ZJ.isLoaded ? eJ([]) : this.getActiveMatchingSurveys(eJ)
        } catch (JJ) {
          gh.error("Error in active matching surveys callback", JJ)
        }
      }
      _getSurveyById(JJ) {
        let ZJ = null;
        return this.getSurveys((cJ => {
          var eJ;
          ZJ = null !== (eJ = cJ.find((ZJ => ZJ.id === JJ))) && void 0 !== eJ ? eJ : null
        })), ZJ
      }
      _checkSurveyEligibility(JJ) {
        if (ac(this._surveyManager)) return {
          eligible: !1,
          reason: aS
        };
        const ZJ = "string" == typeof JJ ? this._getSurveyById(JJ) : JJ;
        return ZJ ? this._surveyManager.checkSurveyEligibility(ZJ) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(JJ) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (ac(this._surveyManager)) return {
          eligible: !1,
          reason: aS
        };
        const ZJ = "string" == typeof JJ ? this._getSurveyById(JJ) : JJ;
        return ZJ ? this._surveyManager.checkSurveyRenderability(ZJ) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(JJ) {
        if (ac(this._surveyManager)) return gh.warn("init was not called"), {
          visible: !1,
          disabledReason: aS
        };
        const ZJ = this._checkSurveyRenderability(JJ);
        return {
          visible: ZJ.eligible,
          disabledReason: ZJ.reason
        }
      }
      canRenderSurveyAsync(JJ, ZJ) {
        return ac(this._surveyManager) ? (gh.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: aS
        })) : new Promise((cJ => {
          this.getSurveys((ZJ => {
            var eJ;
            const sJ = null !== (eJ = ZJ.find((ZJ => ZJ.id === JJ))) && void 0 !== eJ ? eJ : null;
            if (sJ) {
              const JJ = this._checkSurveyRenderability(sJ);
              cJ({
                visible: JJ.eligible,
                disabledReason: JJ.reason
              })
            } else cJ({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), ZJ)
        }))
      }
      renderSurvey(JJ, ZJ, cJ) {
        var eJ;
        if (!this._configSource.isCapturing()) return;
        if (ac(this._surveyManager)) return void gh.warn("init was not called");
        const sJ = "string" == typeof JJ ? this._getSurveyById(JJ) : JJ;
        if (!(null == sJ ? void 0 : sJ.id)) return void gh.warn("Survey not found");
        if (!qh.includes(sJ.type)) return void gh.warn(`Surveys of type ${sJ.type} cannot be rendered in the app`);
        const nJ = null == oZ ? void 0 : oZ.querySelector(ZJ);
        if (nJ) {
          if (null === (eJ = sJ.appearance) || void 0 === eJ ? void 0 : eJ.surveyPopupDelaySeconds) {
            gh.info(`Rendering survey ${sJ.id} with delay of ${sJ.appearance.surveyPopupDelaySeconds} seconds`);
            const JJ = setTimeout((() => {
              var ZJ, eJ;
              this._renderTimeouts.delete(JJ), !this._disposed && this._configSource.isCapturing() && (gh.info(`Rendering survey ${sJ.id} with delay of ${null===(ZJ=sJ.appearance)||void 0===ZJ?void 0:ZJ.surveyPopupDelaySeconds} seconds`), null === (eJ = this._surveyManager) || void 0 === eJ || eJ.renderSurvey(sJ, nJ, cJ), gh.info(`Survey ${sJ.id} rendered`))
            }), 1e3 * sJ.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(JJ)
          }
          this._surveyManager.renderSurvey(sJ, nJ, cJ)
        } else gh.warn("Survey element not found")
      }
      displaySurvey(JJ, ZJ) {
        var cJ;
        if (!this._configSource.isCapturing()) return;
        if (ac(this._surveyManager)) return void gh.warn("init was not called");
        const eJ = this._getSurveyById(JJ);
        if (!eJ) return void gh.warn("Survey not found");
        let sJ = eJ;
        if ((null === (cJ = eJ.appearance) || void 0 === cJ ? void 0 : cJ.surveyPopupDelaySeconds) && ZJ.ignoreDelay && (sJ = Is(Is({}, eJ), {}, {
            appearance: Is(Is({}, eJ.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), ZJ.displayType !== GF && ZJ.initialResponses && gh.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === ZJ.ignoreConditions) {
          const JJ = this._checkSurveyEligibility(eJ);
          if (!JJ.eligible) return void gh.warn("Survey is not eligible to be displayed: ", JJ.reason)
        }
        ZJ.displayType !== kF ? this._surveyManager.handlePopoverSurvey(sJ, ZJ) : this.renderSurvey(sJ, ZJ.selector, ZJ.properties)
      }
      cancelPendingSurvey(JJ) {
        ac(this._surveyManager) ? gh.warn("init was not called") : this._surveyManager.cancelSurvey(JJ)
      }
      handlePageUnload() {
        var JJ, ZJ;
        null === (JJ = this._surveyManager) || void 0 === JJ || null === (ZJ = JJ.handlePageUnload) || void 0 === ZJ || ZJ.call(JJ)
      }
    };

    function QS(JJ, ZJ, cJ) {
      if (ac(JJ)) return !1;
      switch (cJ) {
        case "exact":
          return JJ === ZJ;
        case "contains": {
          const cJ = ZJ.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(cJ, "i").test(JJ)
        }
        case "regex":
          try {
            return new RegExp(ZJ).test(JJ)
          } catch (JJ) {
            return !1
          }
        default:
          return !1
      }
    }
    var VS = class {
        constructor(JJ) {
          this._instance = JJ, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new Ti, this._checkStep = (JJ, ZJ) => this._checkStepEvent(JJ, ZJ) && this._checkStepUrl(JJ, ZJ) && this._checkStepElement(JJ, ZJ) && this._checkStepProperties(JJ, ZJ), this._checkStepEvent = (JJ, ZJ) => !(null == ZJ ? void 0 : ZJ.event) || (null == JJ ? void 0 : JJ.event) === (null == ZJ ? void 0 : ZJ.event)
        }
        init() {
          var JJ, ZJ;
          Ac(null === (JJ = this._instance) || void 0 === JJ ? void 0 : JJ._addCaptureHook) || (this._captureHookUnsubscribe = null === (ZJ = this._instance) || void 0 === ZJ ? void 0 : ZJ._addCaptureHook(((JJ, ZJ) => {
            this.on(JJ, ZJ)
          })))
        }
        dispose() {
          var JJ, ZJ;
          null === (JJ = this._captureHookUnsubscribe) || void 0 === JJ || JJ.call(this), this._captureHookUnsubscribe = void 0, null === (ZJ = this._instance) || void 0 === ZJ || null === (ZJ = ZJ.autocapture) || void 0 === ZJ || ZJ.setElementSelectors(new Set, this), this._debugEventEmitter = new Ti
        }
        register(JJ) {
          var ZJ, cJ;
          if (!Ac(null === (ZJ = this._instance) || void 0 === ZJ ? void 0 : ZJ._addCaptureHook) && (JJ.forEach((JJ => {
              var ZJ;
              this._actionRegistry.add(JJ), null === (ZJ = JJ.steps) || void 0 === ZJ || ZJ.forEach((JJ => {
                this._actionEvents.add((null == JJ ? void 0 : JJ.event) || "")
              }))
            })), null === (cJ = this._instance) || void 0 === cJ ? void 0 : cJ.autocapture)) {
            const JJ = new Set;
            this._actionRegistry.forEach((ZJ => {
              var cJ;
              null === (cJ = ZJ.steps) || void 0 === cJ || cJ.forEach((ZJ => {
                (null == ZJ ? void 0 : ZJ.selector) && JJ.add(ZJ.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(JJ, this)
          }
        }
        replace(JJ) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(JJ)
        }
        on(JJ, ZJ) {
          null != ZJ && 0 != JJ.length && (this._actionEvents.has(JJ) || this._actionEvents.has(ZJ.event)) && this._actionRegistry.forEach((JJ => {
            this._checkAction(ZJ, JJ) && this._debugEventEmitter.emit("actionCaptured", JJ.name)
          }))
        }
        _addActionHook(JJ) {
          this.onAction("actionCaptured", (ZJ => JJ(ZJ)))
        }
        _checkAction(JJ, ZJ) {
          if (null == (null == ZJ ? void 0 : ZJ.steps)) return !1;
          for (const cJ of ZJ.steps)
            if (this._checkStep(JJ, cJ)) return !0;
          return !1
        }
        onAction(JJ, ZJ) {
          return this._debugEventEmitter.on(JJ, ZJ)
        }
        _checkStepUrl(JJ, ZJ) {
          if (null == ZJ ? void 0 : ZJ.url) {
            var cJ;
            const eJ = null == JJ || null === (cJ = JJ.properties) || void 0 === cJ ? void 0 : cJ.$current_url;
            if (!eJ || "string" != typeof eJ) return !1;
            if (!QS(eJ, ZJ.url, ZJ.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(JJ, ZJ) {
          return !!this._checkStepHref(JJ, ZJ) && !!this._checkStepText(JJ, ZJ) && !!this._checkStepSelector(JJ, ZJ)
        }
        _checkStepHref(JJ, ZJ) {
          var cJ;
          if (!(null == ZJ ? void 0 : ZJ.href)) return !0;
          const eJ = this._getElementsList(JJ);
          if (eJ.length > 0) return eJ.some((JJ => QS(JJ.href, ZJ.href, ZJ.href_matching || "exact")));
          const sJ = (null == JJ || null === (cJ = JJ.properties) || void 0 === cJ ? void 0 : cJ.$elements_chain) || "";
          return !!sJ && QS(function(JJ) {
            const ZJ = JJ.match(/(?::|")href="(.*?)"/);
            return ZJ ? ZJ[1] : ""
          }(sJ), ZJ.href, ZJ.href_matching || "exact")
        }
        _checkStepText(JJ, ZJ) {
          var cJ;
          if (!(null == ZJ ? void 0 : ZJ.text)) return !0;
          const eJ = this._getElementsList(JJ);
          if (eJ.length > 0) return eJ.some((JJ => QS(JJ.text, ZJ.text, ZJ.text_matching || "exact") || QS(JJ.$el_text, ZJ.text, ZJ.text_matching || "exact")));
          const sJ = (null == JJ || null === (cJ = JJ.properties) || void 0 === cJ ? void 0 : cJ.$elements_chain) || "";
          return !!sJ && (nJ = function(JJ) {
            const ZJ = [],
              cJ = /(?::|")text="(.*?)"/g;
            let eJ;
            for (; !ac(eJ = cJ.exec(JJ));) ZJ.includes(eJ[1]) || ZJ.push(eJ[1]);
            return ZJ
          }(sJ), WJ = ZJ.text, PJ = ZJ.text_matching || "exact", nJ.some((JJ => QS(JJ, WJ, PJ))));
          var nJ, WJ, PJ
        }
        _checkStepSelector(JJ, ZJ) {
          var cJ, eJ;
          if (!(null == ZJ ? void 0 : ZJ.selector)) return !0;
          const sJ = null == JJ || null === (cJ = JJ.properties) || void 0 === cJ ? void 0 : cJ.$element_selectors;
          if (null == sJ ? void 0 : sJ.includes(ZJ.selector)) return !0;
          const nJ = (null == JJ || null === (eJ = JJ.properties) || void 0 === eJ ? void 0 : eJ.$elements_chain) || "";
          if (ZJ.selector_regex && nJ) try {
            return new RegExp(ZJ.selector_regex).test(nJ)
          } catch (JJ) {
            return !1
          }
          return !1
        }
        _getElementsList(JJ) {
          var ZJ;
          return null == (null == JJ || null === (ZJ = JJ.properties) || void 0 === ZJ ? void 0 : ZJ.$elements) ? [] : null == JJ ? void 0 : JJ.properties.$elements
        }
        _checkStepProperties(JJ, ZJ) {
          return !(null == ZJ ? void 0 : ZJ.properties) || 0 === ZJ.properties.length || Fh(ZJ.properties.reduce(((JJ, ZJ) => {
            const cJ = jc(ZJ.value) ? ZJ.value.map(String) : null != ZJ.value ? [String(ZJ.value)] : [];
            return JJ[ZJ.key] = {
              values: cJ,
              operator: ZJ.operator || "exact"
            }, JJ
          }), {}), null == JJ ? void 0 : JJ.properties)
        }
      },
      GS = class {
        constructor(JJ, ZJ) {
          var cJ, eJ;
          this._pendingActivatedItems = [], this._instance = JJ, this._onActivationChanged = ZJ, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (cJ = this._instance) || void 0 === cJ || null === (eJ = cJ.onSessionId) || void 0 === eJ ? void 0 : eJ.call(cJ, (JJ => this._onSessionIdChanged(JJ)))
        }
        _shouldPersistArmedActivation(JJ) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(JJ) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(JJ, ZJ) {
          return !!JJ && Fh(JJ.propertyFilters, null == ZJ ? void 0 : ZJ.properties)
        }
        _buildEventToItemMap(JJ, ZJ) {
          const cJ = new Map;
          return JJ.forEach((JJ => {
            var eJ;
            null === (eJ = JJ.conditions) || void 0 === eJ || null === (eJ = eJ[ZJ]) || void 0 === eJ || null === (eJ = eJ.values) || void 0 === eJ || eJ.forEach((ZJ => {
              if (null == ZJ ? void 0 : ZJ.name) {
                const eJ = cJ.get(ZJ.name) || [];
                eJ.push(JJ.id), cJ.set(ZJ.name, eJ)
              }
            }))
          })), cJ
        }
        _getMatchingItems(JJ, ZJ, cJ) {
          const eJ = (cJ === wF ? this._eventToItems : this._cancelEventToItems).get(JJ);
          let sJ = [];
          return this._getItems((JJ => {
            sJ = JJ.filter((JJ => null == eJ ? void 0 : eJ.includes(JJ.id)))
          })), sJ.filter((eJ => {
            var sJ;
            const nJ = null === (sJ = eJ.conditions) || void 0 === sJ || null === (sJ = sJ[cJ]) || void 0 === sJ || null === (sJ = sJ.values) || void 0 === sJ ? void 0 : sJ.find((ZJ => ZJ.name === JJ));
            return this._doesEventMatchFilter(nJ, ZJ)
          }))
        }
        register(JJ) {
          this._register(JJ, !1)
        }
        replace(JJ) {
          this._register(JJ, !0)
        }
        _register(JJ, ZJ) {
          var cJ;
          Ac(null === (cJ = this._instance) || void 0 === cJ ? void 0 : cJ._addCaptureHook) || (this._setupEventBasedItems(JJ, ZJ), this._setupActionBasedItems(JJ, ZJ))
        }
        _setupActionBasedItems(JJ, ZJ) {
          const cJ = JJ.filter((JJ => {
            var ZJ;
            return null === (ZJ = JJ.conditions) || void 0 === ZJ || null === (ZJ = ZJ.actions) || void 0 === ZJ || null === (ZJ = ZJ.values) || void 0 === ZJ ? void 0 : ZJ.length
          }));
          var eJ;
          if (ZJ && this._actionToItems.clear(), 0 === cJ.length) return void(ZJ && (null === (eJ = this._actionMatcher) || void 0 === eJ || eJ.replace([])));
          this._actionMatcher || (this._actionMatcher = new VS(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((JJ => this.onAction(JJ))));
          const sJ = [];
          cJ.forEach((JJ => {
            var ZJ;
            null === (ZJ = JJ.conditions) || void 0 === ZJ || null === (ZJ = ZJ.actions) || void 0 === ZJ || ZJ.values.forEach((ZJ => {
              if (sJ.push(ZJ), ZJ.name) {
                var cJ;
                const eJ = null !== (cJ = this._actionToItems.get(ZJ.name)) && void 0 !== cJ ? cJ : [];
                eJ.includes(JJ.id) || eJ.push(JJ.id), this._actionToItems.set(ZJ.name, eJ)
              }
            }))
          })), ZJ ? this._actionMatcher.replace(sJ) : this._actionMatcher.register(sJ)
        }
        _mergeItemMaps(JJ, ZJ) {
          ZJ.forEach(((ZJ, cJ) => {
            var eJ;
            const sJ = null !== (eJ = JJ.get(cJ)) && void 0 !== eJ ? eJ : [];
            ZJ.forEach((JJ => {
              sJ.includes(JJ) || sJ.push(JJ)
            })), JJ.set(cJ, sJ)
          }))
        }
        _setupEventBasedItems(JJ, ZJ) {
          var cJ, eJ;
          const sJ = JJ.filter((JJ => {
              var ZJ, cJ;
              return (null === (ZJ = JJ.conditions) || void 0 === ZJ ? void 0 : ZJ.events) && (null === (cJ = JJ.conditions) || void 0 === cJ || null === (cJ = cJ.events) || void 0 === cJ || null === (cJ = cJ.values) || void 0 === cJ ? void 0 : cJ.length) > 0
            })),
            nJ = JJ.filter((JJ => {
              var ZJ, cJ;
              return (null === (ZJ = JJ.conditions) || void 0 === ZJ ? void 0 : ZJ.cancelEvents) && (null === (cJ = JJ.conditions) || void 0 === cJ || null === (cJ = cJ.cancelEvents) || void 0 === cJ || null === (cJ = cJ.values) || void 0 === cJ ? void 0 : cJ.length) > 0
            })),
            WJ = this._buildEventToItemMap(JJ, wF),
            PJ = this._buildEventToItemMap(JJ, LF);
          ZJ ? (this._eventToItems = WJ, this._cancelEventToItems = PJ) : (this._mergeItemMaps(this._eventToItems, WJ), this._mergeItemMaps(this._cancelEventToItems, PJ)), (0 !== sJ.length || 0 !== nJ.length || JJ.some((JJ => {
            var ZJ;
            return null === (ZJ = JJ.conditions) || void 0 === ZJ || null === (ZJ = ZJ.actions) || void 0 === ZJ || null === (ZJ = ZJ.values) || void 0 === ZJ ? void 0 : ZJ.length
          }))) && (null !== (cJ = this._captureHookUnsubscribe) && void 0 !== cJ || (this._captureHookUnsubscribe = null === (eJ = this._instance) || void 0 === eJ ? void 0 : eJ._addCaptureHook(((JJ, ZJ) => {
            this.onEvent(JJ, ZJ)
          }))))
        }
        onEvent(JJ, ZJ) {
          var cJ, eJ;
          const sJ = this._getLogger(),
            nJ = (null == ZJ || null === (cJ = ZJ.properties) || void 0 === cJ ? void 0 : cJ.$survey_id) || (null == ZJ || null === (eJ = ZJ.properties) || void 0 === eJ ? void 0 : eJ.$product_tour_id);
          if (nJ && this.getActivatedIds().includes(nJ)) {
            const cJ = this._activationOutcome(JJ, nJ, ZJ);
            if ("consume" === cJ) return sJ.info("event consumed activated item, removing it", {
              event: JJ,
              itemId: nJ
            }), void this._deactivateItems([nJ]);
            if ("persist" === cJ) return sJ.info("shown item promoted to persisted activation", {
              event: JJ,
              itemId: nJ
            }), this._persistActivation(nJ), void this._clearActivationTimestamps([nJ])
          }
          if (this._cancelEventToItems.has(JJ)) {
            const cJ = this._getMatchingItems(JJ, ZJ, LF);
            cJ.length > 0 && (sJ.info("cancel event matched, cancelling items", {
              event: JJ,
              itemsToCancel: cJ.map((JJ => JJ.id))
            }), this._deactivateItems(cJ.map((JJ => JJ.id))), cJ.forEach((JJ => this._cancelPendingItem(JJ.id))))
          }
          if (!this._eventToItems.has(JJ)) return;
          sJ.info("event name matched", {
            event: JJ,
            eventPayload: ZJ,
            items: this._eventToItems.get(JJ)
          });
          const WJ = this._getMatchingItems(JJ, ZJ, wF);
          this._activateItems(WJ.map((JJ => JJ.id)))
        }
        onAction(JJ) {
          this._actionToItems.has(JJ) && this._activateItems(this._actionToItems.get(JJ) || [])
        }
        _activateItems(JJ) {
          var ZJ, cJ;
          if (0 === JJ.length) return;
          const eJ = !!(null === (ZJ = this._instance) || void 0 === ZJ || null === (cJ = ZJ.get_session_id) || void 0 === cJ ? void 0 : cJ.call(ZJ)),
            sJ = [];
          for (const nJ of JJ) eJ && this._shouldPersistArmedActivation(nJ) ? this._persistActivation(nJ) && this._recordActivationTimestamp(nJ) : sJ.push(nJ);
          sJ.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...sJ])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(JJ) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((ZJ => ZJ !== JJ));
          const ZJ = this._getPersistedActivatedIds();
          return !ZJ.includes(JJ) && (this._setActivatedItems([...ZJ, JJ]), this._stampActivationSession(), !0)
        }
        _deactivateItems(JJ) {
          const ZJ = new Set(JJ);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((JJ => !ZJ.has(JJ)));
          const cJ = this._getRawPersistedActivatedIds(),
            eJ = cJ.filter((JJ => !ZJ.has(JJ)));
          eJ.length !== cJ.length && (this._setActivatedItems(eJ), 0 === eJ.length && this._clearActivationSession()), this._clearActivationTimestamps(JJ), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var JJ;
            null === (JJ = this._onActivationChanged) || void 0 === JJ || JJ.call(this)
          } catch (JJ) {
            this._getLogger().error("Error while handling activated items change", JJ)
          }
        }
        _getRawActivationTimestamps() {
          var JJ;
          const ZJ = this._getActivationTimestampsKey();
          if (!ZJ) return {};
          const cJ = null === (JJ = this._instance) || void 0 === JJ || null === (JJ = JJ.persistence) || void 0 === JJ ? void 0 : JJ.props[ZJ];
          return cJ && "object" == typeof cJ ? cJ : {}
        }
        _recordActivationTimestamp(JJ) {
          if (!this._getActivationTimestampsKey()) return;
          const ZJ = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(Is(Is({}, ZJ), {}, {
            [JJ]: Date.now()
          }))
        }
        _clearActivationTimestamps(JJ) {
          if (!this._getActivationTimestampsKey()) return;
          const ZJ = this._getRawActivationTimestamps(),
            cJ = {};
          let eJ = !1;
          for (const [sJ, nJ] of Object.entries(ZJ)) JJ.includes(sJ) ? eJ = !0 : cJ[sJ] = nJ;
          eJ && (Lc(cJ) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(cJ))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(JJ) {
          if (!this._getPersistedActivatedIds().includes(JJ)) return;
          const ZJ = this._getRawActivationTimestamps()[JJ];
          return vc(ZJ) ? ZJ : void 0
        }
        _getRawPersistedActivatedIds() {
          var JJ;
          const ZJ = this._getActivatedKey();
          return (null === (JJ = this._instance) || void 0 === JJ || null === (JJ = JJ.persistence) || void 0 === JJ ? void 0 : JJ.props[ZJ]) || []
        }
        _getPersistedActivatedIds() {
          var JJ, ZJ, cJ;
          const eJ = this._getRawPersistedActivatedIds();
          if (0 === eJ.length) return [];
          const sJ = null === (JJ = this._instance) || void 0 === JJ || null === (JJ = JJ.persistence) || void 0 === JJ ? void 0 : JJ.props[this._getActivatedSessionKey()],
            nJ = null === (ZJ = this._instance) || void 0 === ZJ || null === (cJ = ZJ.get_session_id) || void 0 === cJ ? void 0 : cJ.call(ZJ);
          return nJ && sJ === nJ ? eJ : []
        }
        _stampActivationSession() {
          var JJ, ZJ;
          const cJ = null === (JJ = this._instance) || void 0 === JJ || null === (ZJ = JJ.get_session_id) || void 0 === ZJ ? void 0 : ZJ.call(JJ);
          cJ && this._setActivatedSession(cJ)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(JJ) {
          var ZJ;
          const cJ = null === (ZJ = this._instance) || void 0 === ZJ || null === (ZJ = ZJ.persistence) || void 0 === ZJ ? void 0 : ZJ.props[this._getActivatedSessionKey()];
          if (cJ && cJ !== JJ) {
            const JJ = this._getRawPersistedActivatedIds(),
              ZJ = this._getRawActivationTimestamps();
            JJ.length > 0 && (this._setActivatedItems([]), JJ.filter((JJ => vc(ZJ[JJ]))).forEach((JJ => this._cancelPendingItem(JJ)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), JJ.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((JJ => !this._isItemPermanentlyIneligible(JJ)))
        }
        dispose() {
          var JJ, ZJ, cJ;
          null === (JJ = this._sessionIdUnsubscribe) || void 0 === JJ || JJ.call(this), this._sessionIdUnsubscribe = void 0, null === (ZJ = this._captureHookUnsubscribe) || void 0 === ZJ || ZJ.call(this), this._captureHookUnsubscribe = void 0, null === (cJ = this._actionMatcher) || void 0 === cJ || cJ.dispose(), this._actionMatcher = void 0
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
      kS = class extends GS {
        constructor(JJ, ZJ) {
          super(JJ, ZJ)
        }
        _getActivatedKey() {
          return xZ
        }
        _getActivatedSessionKey() {
          return FZ
        }
        _getActivationTimestampsKey() {
          return iZ
        }
        _writeActivationTimestamps(JJ) {
          var ZJ;
          null === (ZJ = this._instance) || void 0 === ZJ || null === (ZJ = ZJ.persistence) || void 0 === ZJ || ZJ.register({
            $surveys_activated_timestamps: JJ
          })
        }
        _clearActivationTimestampsStore() {
          var JJ;
          null === (JJ = this._instance) || void 0 === JJ || null === (JJ = JJ.persistence) || void 0 === JJ || JJ.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(JJ) {
          var ZJ;
          let cJ;
          this._getItems((ZJ => {
            cJ = ZJ.find((ZJ => ZJ.id === JJ))
          }));
          const eJ = null == cJ || null === (ZJ = cJ.appearance) || void 0 === ZJ ? void 0 : ZJ.surveyPopupDelaySeconds;
          return vc(eJ) && eJ > 0
        }
        _getShownEventName() {
          return HF
        }
        _getItems(JJ) {
          var ZJ;
          null === (ZJ = this._instance) || void 0 === ZJ || ZJ.getSurveys(JJ)
        }
        _cancelPendingItem(JJ) {
          var ZJ;
          null === (ZJ = this._instance) || void 0 === ZJ || ZJ.cancelPendingSurvey(JJ)
        }
        _getLogger() {
          return gh
        }
        _setActivatedItems(JJ) {
          var ZJ;
          null === (ZJ = this._instance) || void 0 === ZJ || null === (ZJ = ZJ.persistence) || void 0 === ZJ || ZJ.register({
            $surveys_activated: JJ
          })
        }
        _setActivatedSession(JJ) {
          var ZJ;
          null === (ZJ = this._instance) || void 0 === ZJ || null === (ZJ = ZJ.persistence) || void 0 === ZJ || ZJ.register({
            $surveys_activated_session: JJ
          })
        }
        _clearActivatedSession() {
          var JJ;
          null === (JJ = this._instance) || void 0 === JJ || null === (JJ = JJ.persistence) || void 0 === JJ || JJ.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(JJ, ZJ, cJ) {
          var eJ;
          if (JJ === vF && !1 === (null == cJ || null === (eJ = cJ.properties) || void 0 === eJ ? void 0 : eJ.$survey_completed)) return "ignore";
          let sJ;
          return this._getItems((JJ => {
            sJ = JJ.find((JJ => JJ.id === ZJ))
          })), !sJ || function(JJ) {
            var ZJ;
            return nh(JJ) && !!(null === (ZJ = JJ.conditions) || void 0 === ZJ || null === (ZJ = ZJ.events) || void 0 === ZJ ? void 0 : ZJ.repeatedActivation) || "always" === JJ.schedule
          }(sJ) ? JJ === HF ? "consume" : "ignore" : JJ === HF ? "persist" : JJ === aF || JJ === vF ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      dS = class {
        constructor(JJ) {
          this._instance = JJ
        }
        initialize() {}
        get(JJ) {
          if ("string" == typeof JJ) return this._instance.get_property(JJ);
          const ZJ = {};
          for (const cJ of JJ) {
            const JJ = this._instance.get_property(cJ);
            Ac(JJ) || (ZJ[cJ] = JJ)
          }
          return ZJ
        }
        set(JJ, ZJ) {
          this._instance.register("string" == typeof JJ ? {
            [JJ]: ZJ
          } : JJ)
        }
        remove(JJ) {
          "string" != typeof JJ ? JJ.forEach((JJ => this._instance.unregister(JJ))) : this._instance.unregister(JJ)
        }
      },
      MS = class {
        constructor(JJ) {
          this._instance = JJ
        }
        get() {
          const JJ = this._instance.config;
          return {
            disableSurveys: JJ.disable_surveys,
            cookielessMode: !!JJ.cookieless_mode,
            advancedEnableSurveys: JJ.advanced_enable_surveys,
            requestTimeoutMs: JJ.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const JJ = null == Pc ? void 0 : Pc.__PosthogExtensions__;
          if (!JJ) return;
          const {
            generateSurveys: ZJ,
            loadExternalDependency: cJ
          } = JJ;
          return {
            generateSurveys: ZJ ? JJ => ZJ(this._instance, JJ) : void 0,
            loadExternalDependency: cJ ? JJ => cJ(this._instance, "surveys", JJ) : void 0
          }
        }
        createEventReceiver(JJ) {
          return new kS(this._instance, JJ)
        }
        onMatchingConditionsChanged(JJ) {
          const ZJ = this._instance._addCaptureHook((ZJ => {
              "$pageview" !== ZJ && ZJ !== HF && ZJ !== aF && ZJ !== vF || JJ()
            })),
            cJ = () => JJ();
          oW(XZ, "PHSurveyShown", cJ);
          let eJ = !1;
          const sJ = this._instance.onFeatureFlags((() => {
            eJ && JJ()
          }));
          return eJ = !0, () => {
            eJ = !1, ZJ(), sJ(), null == XZ || XZ.removeEventListener("PHSurveyShown", cJ)
          }
        }
      };
    const YS = (null == XZ ? void 0 : XZ.location) ? Bx(XZ.location.hash, "__posthog") || Bx(location.hash, "state") : null,
      uS = "_postHogToolbarParams",
      OS = NW("[Toolbar]"),
      KS = NW("[FeatureFlags]"),
      lS = NW("[FeatureFlags]", {
        debugEnabled: !0
      }),
      NS = "\" failed. Feature flags didn't load in time.",
      yS = [502, 504],
      DS = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      BS = "connection_error",
      rS = JJ => {
        const ZJ = {};
        for (let cJ = 0; JJ.length > cJ; cJ++) ZJ[JJ[cJ]] = !0;
        return ZJ
      },
      mS = JJ => {
        const ZJ = {};
        for (const [cJ, eJ] of rW(JJ || {})) eJ && (ZJ[cJ] = eJ);
        return ZJ
      };
    var fS = class {
      constructor(JJ) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = KS, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const JJ = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, JJ && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var JJ, ZJ;
          const cJ = this._refreshIntervalMs,
            eJ = null !== (JJ = this._dueRefreshIntervalMs) && void 0 !== JJ ? JJ : cJ;
          Ac(cJ) || Ac(eJ) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (ZJ = this._lastRefreshAt) && void 0 !== ZJ ? ZJ : 0) < eJ || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? cJ : Math.min(2 * eJ, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var JJ;
          "visible" === (null === (JJ = this._document) || void 0 === JJ ? void 0 : JJ.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = JJ
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(JJ) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (JJ) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = JJ, this._logger = JJ.logger.createLogger("[FeatureFlags]"), HS(JJ.kv.initialize(), (() => {
          this._initializingClient === JJ && (this._initializingClient = void 0, this._client = JJ, this._finishSetup(JJ))
        }))
      }
      _finishSetup(JJ) {
        var ZJ;
        if (this._client === JJ) return this._window && oW(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = JJ.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (ZJ = this._crossTabPersistence) || void 0 === ZJ ? void 0 : ZJ.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var JJ;
        const ZJ = this._config.refreshIntervalMs,
          cJ = !this._config.remoteRequestsDisabled && this._document && !Ac(ZJ) && ZJ > 0 ? ZJ : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = cJ), cJ !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), Ac(cJ) || (this._refreshIntervalMs = cJ, this._dueRefreshIntervalMs = cJ, this._scheduleNextRefresh(), (null === (JJ = this._document) || void 0 === JJ ? void 0 : JJ.addEventListener) && (oW(this._document, wJ, this._onVisibilityChange), yW(DS, (JJ => {
          oW(this._document, JJ, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        Ac(this._refreshIntervalMs) || (Ac(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var JJ, ZJ;
        Ac(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (JJ = this._document) || void 0 === JJ || null === (ZJ = JJ.removeEventListener) || void 0 === ZJ || ZJ.call(JJ, "visibilitychange", this._onVisibilityChange), yW(DS, (JJ => {
          var ZJ, cJ;
          null === (ZJ = this._document) || void 0 === ZJ || null === (cJ = ZJ.removeEventListener) || void 0 === cJ || cJ.call(ZJ, JJ, this._onUserInteraction, {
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
        var JJ, ZJ, cJ;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "QJ"), this._settleReloads(this._activeReloads, "QJ"), this._client && (this._clearDebouncer(), null === (JJ = this._dynamicProperties) || void 0 === JJ || JJ.dispose(), this._dynamicProperties = void 0, null === (ZJ = this._crossTabPersistenceUnsubscribe) || void 0 === ZJ || ZJ.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (cJ = this._window) || void 0 === cJ || cJ.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(JJ) {
        var ZJ;
        return this._bootstrapState && JJ in this._bootstrapState ? this._bootstrapState[JJ] : null === (ZJ = this._client) || void 0 === ZJ ? void 0 : ZJ.kv.get(JJ)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var JJ;
        return !Ac(null === (JJ = this._client) || void 0 === JJ ? void 0 : JJ.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(JJ) {
        this._persist((() => {
          var ZJ;
          return null === (ZJ = this._client) || void 0 === ZJ ? void 0 : ZJ.kv.set(JJ)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(JJ, ZJ, cJ) {
        if (!this._crossTabPersistence || !JJ.$enabled_feature_flags) return;
        const eJ = this._prop("$enabled_feature_flags") || {},
          sJ = JJ.$enabled_feature_flags || {},
          nJ = ZJ.flags || ZJ.featureFlags,
          WJ = ZJ.flags ? Object.entries(ZJ.flags).filter((JJ => {
            let [, ZJ] = JJ;
            return !(null == ZJ ? void 0 : ZJ.failed)
          })).map((JJ => {
            let [ZJ] = JJ;
            return ZJ
          })) : [],
          FJ = !!ZJ.errorsWhileComputingFlags && !!ZJ.flags,
          CJ = FJ ? WJ : cJ && !jc(nJ) ? Object.keys(nJ || {}) : Array.from(new Set([...Object.keys(eJ), ...Object.keys(sJ)])),
          tJ = this._prop("$feature_flag_payloads") || {},
          gJ = JJ.$feature_flag_payloads || {},
          pJ = FJ || cJ ? CJ : Array.from(new Set([...Object.keys(tJ), ...Object.keys(gJ)])),
          jJ = !FJ && !cJ,
          IJ = !!jJ || CJ,
          wJ = !!jJ || pJ,
          LJ = {
            [PJ]: IJ,
            [RJ]: IJ,
            [qJ]: wJ
          };
        JJ.$feature_flag_details && (LJ[xJ] = IJ);
        for (const PJ of [hJ, iJ, SJ]) Ac(JJ[PJ]) || (LJ[PJ] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(LJ)
      }
      _remove(JJ) {
        this._persist((() => {
          var ZJ;
          return null === (ZJ = this._client) || void 0 === ZJ ? void 0 : ZJ.kv.remove(JJ)
        }))
      }
      _persist(JJ) {
        try {
          JJ()
        } catch (JJ) {
          this._logger.error("Failed to update feature flag persistence", JJ)
        }
      }
      _rebuildEventProperties() {
        const JJ = {};
        for (const eJ of [PJ, qJ, hJ, jJ]) {
          const ZJ = this._prop(eJ);
          Ac(ZJ) || (JJ[eJ] = ZJ)
        }
        this._baseEventProperties = JJ;
        const ZJ = Is({}, JJ),
          cJ = this._prop(RJ);
        if (cJ)
          for (const [eJ, sJ] of Object.entries(cJ)) ZJ[`$feature/${eJ}`] = sJ;
        this._eventPropertiesWithFlagValues = ZJ
      }
      _isCacheStale() {
        const JJ = this._config.cacheTtlMs;
        if (!JJ || 0 >= JJ) return !1;
        const ZJ = this._prop(iJ);
        return "number" != typeof ZJ || Date.now() - ZJ > JJ
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const JJ = this._config.evaluationContexts;
        return (null == JJ ? void 0 : JJ.length) ? JJ.filter((JJ => {
          const ZJ = JJ && "string" == typeof JJ && JJ.trim().length > 0;
          return ZJ || this._logger.error("Invalid evaluation context found:", JJ, "Expected non-empty string"), ZJ
        })) : []
      }
      _getValidFlagKeys() {
        const JJ = this._config.flagKeys;
        if (!Ac(JJ)) return JJ.filter((JJ => {
          const ZJ = JJ && "string" == typeof JJ && JJ.trim().length > 0;
          return ZJ || this._logger.error("Invalid flag key found:", JJ, "Expected non-empty string"), ZJ
        }))
      }
      initialize() {
        var JJ, ZJ;
        const cJ = this._config,
          eJ = null !== (JJ = null === (ZJ = cJ.bootstrap) || void 0 === ZJ ? void 0 : ZJ.featureFlags) && void 0 !== JJ ? JJ : {};
        if (Object.keys(eJ).length) {
          var sJ, nJ;
          const JJ = null !== (sJ = null === (nJ = cJ.bootstrap) || void 0 === nJ ? void 0 : nJ.featureFlagPayloads) && void 0 !== sJ ? sJ : {},
            ZJ = Object.keys(eJ).filter((JJ => !Ac(eJ[JJ]))).reduce(((JJ, ZJ) => (JJ[ZJ] = eJ[ZJ], JJ)), {}),
            WJ = Object.keys(JJ).filter((JJ => ZJ[JJ])).reduce(((ZJ, cJ) => (ZJ[cJ] = JJ[cJ], ZJ)), {});
          return this._receivedFeatureFlags({
            featureFlags: ZJ,
            featureFlagPayloads: WJ
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(JJ, ZJ, cJ) {
        var eJ, sJ;
        const nJ = (null == cJ ? void 0 : cJ.merge) && null !== (eJ = this._prop("$enabled_feature_flags")) && void 0 !== eJ ? eJ : {},
          WJ = (null == cJ ? void 0 : cJ.merge) && null !== (sJ = this._prop("$feature_flag_payloads")) && void 0 !== sJ ? sJ : {},
          PJ = Is(Is({}, nJ), JJ),
          xJ = Is(Is({}, WJ), ZJ),
          FJ = {};
        for (const [iJ, hJ] of Object.entries(PJ)) FJ[iJ] = {
          key: iJ,
          enabled: gn(hJ),
          variant: pn(hJ),
          reason: void 0,
          metadata: Ac(null == xJ ? void 0 : xJ[iJ]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: xJ[iJ]
          }
        };
        this._receivedFeatureFlags({
          flags: FJ
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const JJ = this._prop(xJ),
          ZJ = this._prop(jJ),
          cJ = this._prop(IJ);
        if (!cJ && !ZJ) return JJ || {};
        const eJ = BW({}, JJ || {}),
          sJ = [...new Set([...Object.keys(cJ || {}), ...Object.keys(ZJ || {})])];
        for (const PJ of sJ) {
          var nJ, WJ;
          const JJ = eJ[PJ],
            sJ = null == ZJ ? void 0 : ZJ[PJ],
            xJ = Ac(sJ) ? null !== (nJ = null == JJ ? void 0 : JJ.enabled) && void 0 !== nJ && nJ : !!sJ,
            FJ = Ac(sJ) ? null == JJ ? void 0 : JJ.variant : "string" == typeof sJ ? sJ : void 0,
            iJ = null == cJ ? void 0 : cJ[PJ],
            hJ = Is(Is({}, JJ), {}, {
              enabled: xJ,
              variant: xJ ? null != FJ ? FJ : null == JJ ? void 0 : JJ.variant : void 0
            });
          xJ !== (null == JJ ? void 0 : JJ.enabled) && (hJ.original_enabled = null == JJ ? void 0 : JJ.enabled), FJ !== (null == JJ ? void 0 : JJ.variant) && (hJ.original_variant = null == JJ ? void 0 : JJ.variant), iJ && (hJ.metadata = Is(Is({}, null == JJ ? void 0 : JJ.metadata), {}, {
            payload: iJ,
            original_payload: null == JJ || null === (WJ = JJ.metadata) || void 0 === WJ ? void 0 : WJ.payload
          })), eJ[PJ] = hJ
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: JJ,
          overriddenPayloads: cJ,
          finalDetails: eJ
        }), this._override_warning = !0), eJ
      }
      getAllFeatureFlags() {
        const JJ = this.getFlagVariants(),
          ZJ = this.getFlagPayloads();
        return Object.keys(JJ).map((cJ => {
          const eJ = JJ[cJ];
          return {
            key: cJ,
            enabled: gn(eJ),
            variant: pn(eJ),
            payload: tn(ZJ[cJ])
          }
        }))
      }
      getFlagVariants() {
        const JJ = this._prop(RJ),
          ZJ = this._prop(jJ);
        if (!ZJ) return JJ || {};
        const cJ = BW({}, JJ || {}),
          eJ = Object.keys(ZJ);
        for (let sJ = 0; eJ.length > sJ; sJ++) cJ[eJ[sJ]] = ZJ[eJ[sJ]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: JJ,
          overriddenFlags: ZJ,
          finalFlags: cJ
        }), this._override_warning = !0), cJ
      }
      getFlagPayloads() {
        const JJ = this._prop(qJ),
          ZJ = this._prop(IJ);
        if (!ZJ) return JJ || {};
        const cJ = BW({}, JJ || {}),
          eJ = Object.keys(ZJ);
        for (let sJ = 0; eJ.length > sJ; sJ++) cJ[eJ[sJ]] = ZJ[eJ[sJ]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: JJ,
          overriddenPayloads: ZJ,
          finalPayloads: cJ
        }), this._override_warning = !0), cJ
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((JJ => {
          try {
            JJ()
          } catch (JJ) {
            this._logger.error("Error while running feature flags reloading callback", JJ)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((JJ => {
          this._pendingReloads.add(JJ), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(JJ, ZJ) {
        JJ.forEach((JJ => JJ({
          status: ZJ
        }))), JJ.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(JJ) {
        return this._reloadingHandlers.push(JJ), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((ZJ => ZJ !== JJ))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(JJ) {
        this.$anon_distinct_id = JJ
      }
      setReloadingPaused(JJ) {
        this._reloadingDisabled = JJ
      }
      resetFlagCallReported() {
        this._remove(gJ)
      }
      _callFlagsEndpoint(JJ) {
        var ZJ;
        this._clearDebouncer();
        const cJ = this._client;
        if (!cJ || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const eJ = {
          token: cJ.projectToken,
          distinct_id: cJ.distinctId,
          groups: cJ.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: Is(Is(Is({}, cJ.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: cJ.library.name,
            $lib_version: cJ.library.version
          }),
          group_properties: this._prop(CJ),
          timezone: Yx()
        };
        Ac(cJ.deviceId) || (eJ.$device_id = cJ.deviceId), ((null == JJ ? void 0 : JJ.disableFlags) || this._config.featureFlagsDisabled) && (eJ.disable_flags = !0);
        const sJ = this._getValidEvaluationEnvironments();
        sJ.length && (eJ.evaluation_contexts = sJ);
        const nJ = this._getValidFlagKeys();
        Ac(nJ) || (eJ.flag_keys = nJ);
        const WJ = this._config.onlyEvaluateSurveyFeatureFlags,
          PJ = "/flags/?v=2" + (WJ ? "&only_evaluate_survey_feature_flags=true" : ""),
          xJ = this._requestGeneration,
          iJ = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = iJ, this._requestInFlight = !0;
        const hJ = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          SJ = JJ => {
            var ZJ, cJ;
            const sJ = null !== (ZJ = JJ.json) && void 0 !== ZJ ? ZJ : {},
              nJ = 200 !== JJ.statusCode;
            if (this._requestInFlight = !1, xJ !== this._requestGeneration) return void hJ();
            if (this._trackStatusZeroReachability(JJ.statusCode), nJ || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), eJ.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(iJ, "skipped");
            this._flagsLoadedFromRemote = !nJ;
            const PJ = [];
            JJ.error ? PJ.push(JJ.error instanceof Error && "AbortError" === JJ.error.name ? "timeout" : JJ.error instanceof Error ? BS : "unknown_error") : 200 !== JJ.statusCode && PJ.push(`api_error_${JJ.statusCode}`), sJ.errorsWhileComputingFlags && PJ.push("errors_while_computing_flags");
            const SJ = !!(null === (cJ = sJ.quotaLimited) || void 0 === cJ ? void 0 : cJ.includes("feature_flags"));
            SJ && PJ.push("quota_limited"), this._set({
              [FJ]: PJ
            }), SJ ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : eJ.disable_flags || this._receivedFeatureFlags(sJ, nJ, {
              partialResponse: WJ
            }), this._settleReloads(iJ, eJ.disable_flags ? "skipped" : PJ.length || !sJ.flags && !sJ.featureFlags ? "error" : "loaded"), hJ()
          },
          RJ = JJ => {
            this._requestInFlight = !1, xJ === this._requestGeneration ? (this._set({
              [FJ]: [BS]
            }), this._logger.error("Feature flag request failed", JJ), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(iJ, "error"), hJ()) : hJ()
          };
        let tJ = null !== (ZJ = this._config.requestMaxRetries) && void 0 !== ZJ ? ZJ : 1;
        const gJ = () => tJ > 0 && xJ === this._requestGeneration,
          pJ = () => {
            if (xJ !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(iJ, "skipped"), void hJ();
            try {
              cJ.sendRequest(PJ, {
                target: "flags",
                method: "POST",
                body: eJ,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((JJ => {
                if ((JJ => yS.includes(JJ.statusCode) || (JJ => 0 === JJ.statusCode && JJ.error instanceof Error && "AbortError" === JJ.error.name)(JJ))(JJ) && gJ()) return tJ--, void setTimeout(pJ, 500);
                SJ(JJ)
              })).catch(RJ)
            } catch (JJ) {
              RJ(JJ)
            }
          };
        pJ()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return Ox(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(JJ) {
        this._consecutiveStatusZeroFailures = Kx(JJ, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var cJ;
        if (ZJ.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + JJ + NS);
        if (this._checkAndTriggerStaleRefresh()) return;
        const eJ = this.getFeatureFlagResult(JJ, ZJ);
        return null !== (cJ = null == eJ ? void 0 : eJ.variant) && void 0 !== cJ ? cJ : null == eJ ? void 0 : eJ.enabled
      }
      getFeatureFlagDetails(JJ) {
        return this.getFlagsWithDetails()[JJ]
      }
      getFeatureFlagPayload(JJ) {
        const ZJ = this.getFeatureFlagResult(JJ, {
          send_event: !1
        });
        return null == ZJ ? void 0 : ZJ.payload
      }
      getFeatureFlagResult(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (ZJ.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + JJ + NS);
        if (this._checkAndTriggerStaleRefresh()) return;
        const cJ = this.getFlagVariants(),
          eJ = JJ in cJ,
          sJ = cJ[JJ],
          nJ = this.getFlagPayloads()[JJ],
          WJ = String(sJ),
          PJ = this._prop("$feature_flag_request_id") || void 0,
          xJ = this._prop("$feature_flag_evaluated_at") || void 0;
        let FJ, iJ = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var hJ;
          const JJ = null === (hJ = this._client) || void 0 === hJ || null === (hJ = hJ.session) || void 0 === hJ ? void 0 : hJ.sessionId,
            ZJ = this._prop(pJ);
          JJ && JJ !== ZJ && (iJ = {}, FJ = JJ)
        }
        if (!ZJ.send_event && "send_event" in ZJ) FJ && this._set({
          [gJ]: iJ,
          [pJ]: FJ
        });
        else if (JJ in iJ && iJ[JJ].includes(WJ)) FJ && this._set({
          [gJ]: iJ,
          [pJ]: FJ
        });
        else {
          var SJ, RJ, CJ, tJ, qJ, jJ, IJ, wJ, LJ, AJ, bJ, EJ, HJ;
          jc(iJ[JJ]) ? iJ[JJ].push(WJ) : iJ[JJ] = [WJ], this._set(Is({
            [gJ]: iJ
          }, FJ ? {
            [pJ]: FJ
          } : {}));
          const ZJ = this.getFeatureFlagDetails(JJ),
            cJ = [...null !== (SJ = this._prop("$feature_flag_errors")) && void 0 !== SJ ? SJ : []];
          Ac(sJ) && cJ.push("flag_missing");
          const eJ = {
            $feature_flag: JJ,
            $feature_flag_response: sJ,
            $feature_flag_payload: null != nJ ? nJ : null,
            $feature_flag_request_id: PJ,
            $feature_flag_evaluated_at: xJ,
            $feature_flag_bootstrapped_response: null !== (RJ = null === (CJ = this._config.bootstrap) || void 0 === CJ || null === (CJ = CJ.featureFlags) || void 0 === CJ ? void 0 : CJ[JJ]) && void 0 !== RJ ? RJ : null,
            $feature_flag_bootstrapped_payload: null !== (tJ = null === (qJ = this._config.bootstrap) || void 0 === qJ || null === (qJ = qJ.featureFlagPayloads) || void 0 === qJ ? void 0 : qJ[JJ]) && void 0 !== tJ ? tJ : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          Ac(null == ZJ || null === (jJ = ZJ.metadata) || void 0 === jJ ? void 0 : jJ.has_experiment) || (eJ.$feature_flag_has_experiment = ZJ.metadata.has_experiment), Ac(null == ZJ || null === (IJ = ZJ.metadata) || void 0 === IJ ? void 0 : IJ.version) || (eJ.$feature_flag_version = ZJ.metadata.version);
          const hJ = null !== (wJ = null == ZJ || null === (LJ = ZJ.reason) || void 0 === LJ ? void 0 : LJ.description) && void 0 !== wJ ? wJ : null == ZJ || null === (AJ = ZJ.reason) || void 0 === AJ ? void 0 : AJ.code;
          hJ && (eJ.$feature_flag_reason = hJ), (null == ZJ || null === (bJ = ZJ.metadata) || void 0 === bJ ? void 0 : bJ.id) && (eJ.$feature_flag_id = ZJ.metadata.id), Ac(null == ZJ ? void 0 : ZJ.original_variant) && Ac(null == ZJ ? void 0 : ZJ.original_enabled) || (eJ.$feature_flag_original_response = Ac(ZJ.original_variant) ? ZJ.original_enabled : ZJ.original_variant), (null == ZJ || null === (EJ = ZJ.metadata) || void 0 === EJ ? void 0 : EJ.original_payload) && (eJ.$feature_flag_original_payload = null == ZJ || null === (HJ = ZJ.metadata) || void 0 === HJ ? void 0 : HJ.original_payload), cJ.length && (eJ.$feature_flag_error = cJ.join(",")), this._captureFeatureFlagCalled(eJ)
        }
        return eJ ? {
          key: JJ,
          enabled: !!sJ,
          variant: "string" == typeof sJ ? sJ : void 0,
          payload: tn(nJ)
        } : void 0
      }
      _captureFeatureFlagCalled(JJ) {
        try {
          var ZJ;
          null === (ZJ = this._client) || void 0 === ZJ || ZJ.capture("$feature_flag_called", JJ)
        } catch (JJ) {
          this._logger.error("Failed to capture feature flag call", JJ)
        }
      }
      getRemoteConfigPayload(JJ, ZJ) {
        this._getRemoteConfigPayload(JJ, ZJ)
      }
      _getRemoteConfigPayload(JJ, ZJ) {
        var cJ = this;
        return yc((function*() {
          const eJ = cJ._client;
          if (!eJ) return;
          const sJ = {
              distinct_id: eJ.distinctId,
              token: eJ.projectToken,
              person_properties: {
                $lib: eJ.library.name,
                $lib_version: eJ.library.version
              }
            },
            nJ = cJ._getValidEvaluationEnvironments();
          nJ.length && (sJ.evaluation_contexts = nJ);
          const WJ = cJ._getValidFlagKeys();
          let PJ;
          Ac(WJ) || (sJ.flag_keys = WJ);
          try {
            var xJ;
            const ZJ = null === (xJ = (yield eJ.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: sJ,
              compression: cJ._config.compression,
              sentAt: "body",
              timeoutMs: cJ._config.requestTimeoutMs
            })).json) || void 0 === xJ ? void 0 : xJ.featureFlagPayloads;
            PJ = (null == ZJ ? void 0 : ZJ[JJ]) || void 0
          } catch (JJ) {
            return void cJ._logger.error("Remote config feature flag request failed", JJ)
          }
          try {
            ZJ(PJ)
          } catch (JJ) {
            cJ._logger.error("Remote config feature flag callback failed", JJ)
          }
        }))()
      }
      isFeatureEnabled(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (ZJ.fresh && !this._flagsLoadedFromRemote) return ZJ.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + JJ + NS), ZJ.defaultValue;
        const cJ = this.getFeatureFlag(JJ, ZJ);
        return Ac(cJ) ? ZJ.defaultValue : !!cJ
      }
      addFeatureFlagsHandler(JJ) {
        this.featureFlagEventHandlers.push(JJ)
      }
      removeFeatureFlagsHandler(JJ) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((ZJ => ZJ !== JJ))
      }
      receivedFeatureFlags(JJ, ZJ, cJ) {
        this._receivedFeatureFlags(JJ, ZJ, cJ)
      }
      _receivedFeatureFlags(JJ, ZJ, cJ) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const eJ = function(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            sJ = arguments.length > 4 ? arguments[4] : void 0,
            nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : KS;
          const WJ = ((JJ, ZJ) => {
              const cJ = JJ.flags;
              if (cJ) {
                const ZJ = Object.fromEntries(Object.keys(cJ).map((JJ => {
                    var ZJ;
                    return [JJ, null !== (ZJ = cJ[JJ].variant) && void 0 !== ZJ ? ZJ : cJ[JJ].enabled]
                  }))),
                  eJ = Object.fromEntries(Object.keys(cJ).filter((JJ => cJ[JJ].enabled)).filter((JJ => {
                    var ZJ;
                    return !Ac(null === (ZJ = cJ[JJ].metadata) || void 0 === ZJ ? void 0 : ZJ.payload)
                  })).map((JJ => {
                    var ZJ;
                    return [JJ, null === (ZJ = cJ[JJ].metadata) || void 0 === ZJ ? void 0 : ZJ.payload]
                  })));
                return Is(Is({}, JJ), {}, {
                  featureFlags: ZJ,
                  featureFlagPayloads: eJ
                })
              }
              return JJ.featureFlags && ZJ.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), JJ
            })(JJ, nJ),
            FJ = WJ.flags,
            CJ = WJ.featureFlags,
            tJ = WJ.featureFlagPayloads;
          if (!CJ) return;
          const gJ = JJ.requestId,
            pJ = JJ.evaluatedAt;
          if (jc(CJ)) {
            nJ.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const JJ = {};
            if (CJ)
              for (let ZJ = 0; CJ.length > ZJ; ZJ++) JJ[CJ[ZJ]] = !0;
            return {
              [PJ]: CJ,
              [RJ]: JJ,
              [SJ]: !1
            }
          }
          let jJ = CJ,
            IJ = tJ,
            wJ = FJ;
          if (null == sJ ? void 0 : sJ.partialResponse) {
            const JJ = Object.keys(jJ),
              sJ = IJ || {};
            jJ = Is(Is({}, ZJ), jJ), IJ = Is(Is({}, cJ), sJ), JJ.forEach((JJ => {
              JJ in sJ || null == IJ || delete IJ[JJ]
            })), wJ = Is(Is({}, eJ), wJ)
          } else if (JJ.errorsWhileComputingFlags)
            if (FJ) {
              const JJ = new Set(Object.keys(FJ).filter((JJ => {
                var ZJ;
                return !(null === (ZJ = FJ[JJ]) || void 0 === ZJ ? void 0 : ZJ.failed)
              })));
              jJ = Is(Is({}, ZJ), Object.fromEntries(Object.entries(jJ).filter((ZJ => {
                let [cJ] = ZJ;
                return JJ.has(cJ)
              }))));
              const sJ = Object.fromEntries(Object.entries(IJ || {}).filter((ZJ => {
                let [cJ] = ZJ;
                return JJ.has(cJ)
              })));
              IJ = Is(Is({}, cJ), sJ), JJ.forEach((JJ => {
                JJ in sJ || null == IJ || delete IJ[JJ]
              })), wJ = Is(Is({}, eJ), Object.fromEntries(Object.entries(wJ || {}).filter((ZJ => {
                let [cJ] = ZJ;
                return JJ.has(cJ)
              }))))
            } else jJ = Is(Is({}, ZJ), jJ), IJ = Is(Is({}, cJ), IJ), wJ = Is(Is({}, eJ), wJ);
          return Is(Is({
            [PJ]: Object.keys(mS(jJ)),
            [RJ]: jJ || {},
            [qJ]: IJ || {},
            [xJ]: wJ || {},
            [SJ]: !0 === JJ.minimalFlagCalledEvents
          }, gJ ? {
            [hJ]: gJ
          } : {}), pJ ? {
            [iJ]: pJ
          } : {})
        }(JJ, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), cJ, this._logger);
        if (eJ)
          if (!1 === (null == cJ ? void 0 : cJ.persist)) {
            const JJ = !Ac(this._client.kv.get(RJ));
            this._bootstrapState = eJ, JJ || this._set(eJ)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(eJ, JJ, !!(null == cJ ? void 0 : cJ.partialResponse)), this._set(eJ);
        else ZJ && this._fallBackToPersistedFlags();
        ZJ || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(ZJ)
      }
      override(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: JJ,
          suppressWarning: ZJ
        })
      }
      overrideFeatureFlags(JJ) {
        this._overrideFeatureFlags(JJ)
      }
      _overrideFeatureFlags(JJ) {
        if (this._client) {
          if (!1 === JJ) return this._remove([jJ, IJ]), this._fireFeatureFlagsCallbacks(), void lS.info("All overrides cleared");
          if (jc(JJ)) return this._set({
            [jJ]: rS(JJ)
          }), this._fireFeatureFlagsCallbacks(), void lS.info("Flag overrides set", {
            flags: JJ
          });
          if (JJ && "object" == typeof JJ && ("flags" in JJ || "payloads" in JJ)) {
            var ZJ;
            const cJ = JJ;
            this._override_warning = Boolean(null !== (ZJ = cJ.suppressWarning) && void 0 !== ZJ && ZJ);
            const eJ = {},
              sJ = cJ.flags,
              nJ = cJ.payloads;
            return sJ && (eJ[jJ] = jc(sJ) ? rS(sJ) : sJ), nJ && (eJ[IJ] = nJ), Object.keys(eJ).length && this._set(eJ), !1 === sJ && !1 === nJ ? this._remove([jJ, IJ]) : !1 === sJ ? this._remove(jJ) : !1 === nJ && this._remove(IJ), this._fireFeatureFlagsCallbacks(), !1 === sJ ? lS.info("Flag overrides cleared") : sJ && lS.info("Flag overrides set", {
              flags: sJ
            }), void(!1 === nJ ? lS.info("Payload overrides cleared") : nJ && lS.info("Payload overrides set", {
              payloads: nJ
            }))
          }
          if (JJ && "object" == typeof JJ) return this._set({
            [jJ]: JJ
          }), this._fireFeatureFlagsCallbacks(), void lS.info("Flag overrides set", {
            flags: JJ
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: JJ
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(JJ) {
        if (this.addFeatureFlagsHandler(JJ), this._hasLoadedFlags) {
          const {
            flags: ZJ,
            flagVariants: cJ
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            JJ(ZJ, cJ)
          } catch (JJ) {
            this._logger.error("Error while running feature flags callback", JJ)
          }
        }
        return () => this.removeFeatureFlagsHandler(JJ)
      }
      updateEarlyAccessFeatureEnrollment(JJ, ZJ, cJ) {
        var eJ;
        const sJ = (this._prop("$early_access_features") || []).find((ZJ => ZJ.flagKey === JJ)),
          nJ = {
            [`$feature_enrollment/${JJ}`]: ZJ
          },
          WJ = {
            $feature_flag: JJ,
            $feature_enrollment: ZJ,
            $set: nJ
          };
        sJ && (WJ.$early_access_feature_name = sJ.name), cJ && (WJ.$feature_enrollment_stage = cJ);
        const xJ = Is(Is({}, this.getFlagVariants()), {}, {
          [JJ]: ZJ
        });
        null === (eJ = this._crossTabPersistence) || void 0 === eJ || eJ.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [JJ],
          $enabled_feature_flags: [JJ],
          $stored_person_properties: Object.keys(nJ)
        }), this._set({
          [PJ]: Object.keys(mS(xJ)),
          [RJ]: xJ,
          [tJ]: Is(Is({}, this._prop("$stored_person_properties") || {}), nJ)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var FJ;
          null === (FJ = this._client) || void 0 === FJ || FJ.capture("$feature_enrollment_update", WJ)
        } catch (JJ) {
          this._logger.error("Failed to capture early access feature enrollment", JJ)
        }
      }
      getEarlyAccessFeatures(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        const eJ = this._prop(WJ);
        !eJ || ZJ ? this._getEarlyAccessFeatures(JJ, cJ) : JJ(eJ)
      }
      _getEarlyAccessFeatures(JJ, ZJ) {
        var cJ = this;
        return yc((function*() {
          const eJ = cJ._client;
          if (!eJ) return;
          const sJ = ZJ ? `&${ZJ.map((JJ=>`stage=${JJ}`)).join("&")}` : "";
          let nJ;
          try {
            const JJ = yield eJ.sendRequest(`/api/early_access_features/?token=${eJ.projectToken}${sJ}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!JJ.json) return;
            nJ = JJ.json.earlyAccessFeatures, cJ._set({
              [WJ]: nJ
            })
          } catch (JJ) {
            return void cJ._logger.error("Early access feature request failed", JJ)
          }
          try {
            JJ(nJ)
          } catch (JJ) {
            cJ._logger.error("Early access feature callback failed", JJ)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const JJ = this.getFlags(),
          ZJ = this.getFlagVariants();
        return {
          flags: JJ.filter((JJ => ZJ[JJ])),
          flagVariants: Object.keys(ZJ).filter((JJ => ZJ[JJ])).reduce(((JJ, cJ) => (JJ[cJ] = ZJ[cJ], JJ)), {})
        }
      }
      _fireFeatureFlagsCallbacks(JJ) {
        this._rebuildEventProperties();
        const {
          flags: ZJ,
          flagVariants: cJ
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((eJ => {
          try {
            eJ(ZJ, cJ, {
              errorsLoading: JJ
            })
          } catch (JJ) {
            this._logger.error("Error while running feature flags callback", JJ)
          }
        }))
      }
      setPersonPropertiesForFlags(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(JJ, ZJ)
      }
      _setPersonPropertiesForFlags(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const cJ = this._prop("$stored_person_properties") || {},
          eJ = (null == JJ ? void 0 : JJ.$set) || ((null == JJ ? void 0 : JJ.$set_once) ? {} : JJ),
          sJ = null == JJ ? void 0 : JJ.$set_once,
          nJ = {};
        if (sJ)
          for (const WJ in sJ)({}).hasOwnProperty.call(sJ, WJ) && (WJ in cJ || (nJ[WJ] = sJ[WJ]));
        this._set({
          [tJ]: Is(Is(Is({}, cJ), nJ), eJ)
        }), ZJ && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const cJ = Is({}, this._prop("$stored_person_properties") || {});
        JJ.forEach((JJ => {
          delete cJ[JJ]
        })), this._set({
          [tJ]: cJ
        }), ZJ && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(tJ), JJ && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const cJ = this._prop("$stored_group_properties") || {},
          eJ = Is({}, cJ);
        for (const sJ of Object.keys(JJ)) eJ[sJ] = Is(Is({}, cJ[sJ]), JJ[sJ]);
        this._set({
          [CJ]: eJ
        }), ZJ && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(JJ) {
        if (JJ) {
          const ZJ = this._prop("$stored_group_properties") || {};
          this._set({
            [CJ]: Is(Is({}, ZJ), {}, {
              [JJ]: {}
            })
          })
        } else this._remove(CJ)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "QJ"), this._settleReloads(this._activeReloads, "QJ"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const XS = NW("[FeatureFlags]");
    var US = class {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(JJ, ZJ)
      }
      update(JJ, ZJ) {
        this._snapshot = ((JJ, ZJ) => {
          var cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ;
          return {
            bootstrap: {
              featureFlags: null !== (cJ = null === (eJ = JJ.bootstrap) || void 0 === eJ ? void 0 : eJ.featureFlags) && void 0 !== cJ ? cJ : void 0,
              featureFlagPayloads: null !== (sJ = null === (nJ = JJ.bootstrap) || void 0 === nJ ? void 0 : nJ.featureFlagPayloads) && void 0 !== sJ ? sJ : void 0
            },
            remoteRequestsDisabled: ZJ,
            featureFlagsDisabled: !!JJ.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!JJ.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!JJ.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: JJ.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (WJ = JJ.remote_config_refresh_interval_ms) && void 0 !== WJ ? WJ : 3e5,
            idleRefreshBackoff: Ac(JJ.remote_config_refresh_interval_ms),
            requestTimeoutMs: JJ.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (PJ = JJ.feature_flag_request_max_retries) && void 0 !== PJ ? PJ : 1),
            compression: JJ.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (xJ = null !== (FJ = JJ.evaluation_contexts) && void 0 !== FJ ? FJ : JJ.evaluation_environments) && void 0 !== xJ ? xJ : [],
            flagKeys: jc(JJ.flag_keys) ? JJ.flag_keys : void 0
          }
        })(JJ, ZJ), !JJ.evaluation_environments || JJ.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (XS.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), Ac(JJ.flag_keys) || jc(JJ.flag_keys) || XS.error("Invalid flag_keys found:", JJ.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const TS = JJ => Mc(JJ) && ("RangeError" === JJ.name && 0 === JJ.message.indexOf("Maximum call stack size exceeded") || "InternalError" === JJ.name && "too much recursion" === JJ.message),
      oS = NW("[Error tracking]"),
      JR = "webkit-masked-url:",
      ZR = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      cR = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", JR],
      eR = ["__firefox__", "__gCrWeb"],
      sR = "Refusing to render web experiment since the viewer is a likely bot",
      nR = {
        icontains: (JJ, ZJ) => ZJ.toLowerCase().indexOf(JJ.toLowerCase()) > -1,
        not_icontains: (JJ, ZJ) => -1 === ZJ.toLowerCase().indexOf(JJ.toLowerCase()),
        regex: (JJ, ZJ) => Wh(ZJ, JJ),
        not_regex: (JJ, ZJ) => !Wh(ZJ, JJ),
        exact: (JJ, ZJ) => ZJ === JJ,
        is_not: (JJ, ZJ) => ZJ !== JJ
      },
      WR = NW("[Conversations]"),
      PR = "Conversations not available yet.";

    function xR(JJ, ZJ) {
      var cJ, eJ, sJ, nJ, WJ, PJ, xJ;
      const FJ = null !== (cJ = null == JJ ? void 0 : JJ.flushIntervalMs) && void 0 !== cJ ? cJ : 3e3,
        iJ = null !== (eJ = null == JJ ? void 0 : JJ.maxBufferSize) && void 0 !== eJ ? eJ : 100,
        hJ = (null == ZJ ? void 0 : ZJ.consoleCapture) ? void 0 : null !== (sJ = null == JJ ? void 0 : JJ.maxLogsPerInterval) && void 0 !== sJ ? sJ : 1e3,
        SJ = Ac(hJ) ? Math.max(iJ, 2048) : Math.max(iJ, hJ),
        RJ = Is(Is({}, function() {
          let JJ = "",
            ZJ = "";
          try {
            var cJ;
            const eJ = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              sJ = null == eJ || null === (cJ = eJ.navigator) || void 0 === cJ ? void 0 : cJ.userAgent;
            sJ && ([JJ, ZJ] = Xe(sJ))
          } catch (JJ) {}
          return function(JJ, ZJ) {
            const cJ = function(JJ) {
              if (JJ) return {}.hasOwnProperty.call(bW, JJ) ? bW[JJ] : JJ
            }(JJ);
            return Is(Is({}, cJ ? {
              "os.name": cJ
            } : {}), ZJ ? {
              "os.version": ZJ
            } : {})
          }(JJ, ZJ)
        }()), null == JJ ? void 0 : JJ.resourceAttributes);
      return {
        serviceName: null !== (nJ = null !== (WJ = null == RJ ? void 0 : RJ["service.name"]) && void 0 !== WJ ? WJ : null == JJ ? void 0 : JJ.serviceName) && void 0 !== nJ ? nJ : null == ZJ ? void 0 : ZJ.serviceNameDefault,
        serviceVersion: null !== (PJ = null == RJ ? void 0 : RJ["service.version"]) && void 0 !== PJ ? PJ : null == JJ ? void 0 : JJ.serviceVersion,
        environment: null !== (xJ = null == RJ ? void 0 : RJ["deployment.environment"]) && void 0 !== xJ ? xJ : null == JJ ? void 0 : JJ.environment,
        resourceAttributes: RJ,
        beforeSend: null == JJ ? void 0 : JJ.beforeSend,
        flushIntervalMs: FJ,
        maxBufferSize: iJ,
        maxQueueSize: SJ,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: FJ,
        maxLogsPerInterval: hJ,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const FR = ["debug", "log", "warn", "error", "info"],
      iR = JJ => {
        for (; null == JJ ? void 0 : JJ.__rrweb_original__;) JJ = JJ.__rrweb_original__;
        return JJ
      },
      hR = "console",
      SR = "__posthogHandledLogsRequestError",
      RR = (JJ, ZJ) => {
        const cJ = JJ instanceof Error ? JJ : new Error(ZJ);
        return cJ[SR] = !0, cJ
      },
      CR = JJ => !!JJ && "object" == typeof JJ && !0 === JJ[SR];
    var tR = class {
      get _coreLogger() {
        var JJ = this;
        return Is(Is({}, this._logger), {}, {
          error: function() {
            for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
            cJ.some(CR) || JJ._logger.error(...cJ)
          }
        })
      }
      constructor(JJ, ZJ) {
        var cJ;
        this._configSource = JJ, this._getSdkContext = ZJ, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = NW("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var JJ, ZJ;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (JJ = this._core) || void 0 === JJ || JJ.onReconnect(), null === (ZJ = this._consoleCore) || void 0 === ZJ || ZJ.onReconnect())
        }, this._isLogsEnabled = !!(null === (cJ = JJ.get()) || void 0 === cJ ? void 0 : cJ.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (eJ) {
            this._window = void 0
          }
          this._window && (oW(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(JJ, ZJ, cJ, eJ) {
        this._listenForReconnect();
        const sJ = xR(this._configSource.get(), cJ);
        return [new dW(this._createHost(JJ, ZJ), sJ, this._coreLogger, (() => this._getSdkContext()), (JJ => JJ()), void 0, eJ), sJ]
      }
      _getCore() {
        const JJ = this._configSource.get();
        var ZJ;
        return this._core && this._resolvedFrom === JJ || (null === (ZJ = this._core) || void 0 === ZJ || ZJ.reset(), this._resolvedFrom = JJ, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (JJ => {
          this._queue = JJ
        }))), this._core
      }
      _getConsoleCore() {
        const JJ = this._configSource.get();
        var ZJ;
        return this._consoleCore && this._consoleResolvedFrom === JJ || (null === (ZJ = this._consoleCore) || void 0 === ZJ || ZJ.reset(), this._consoleResolvedFrom = JJ, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (JJ => {
          this._consoleQueue = JJ
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, hR)), this._consoleCore
      }
      setup(JJ) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = JJ, this._logger = JJ.logger.createLogger("[logs]"), HS(JJ.kv.initialize(), (() => {
          this._disposed || this._finishSetup(JJ)
        }))
      }
      _finishSetup(JJ) {
        var ZJ;
        this._listenForReconnect(), (null === (ZJ = this._configSource.get()) || void 0 === ZJ ? void 0 : ZJ.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && JJ.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let cJ = !1;
        const eJ = JJ.onRemoteConfig((JJ => {
          var ZJ;
          cJ = JJ.ok && !0 === (null === (ZJ = JJ.config.logs) || void 0 === ZJ ? void 0 : ZJ.captureConsoleLogs), this.onRemoteConfig(JJ)
        }));
        this._disposed ? eJ.dispose() : (this._remoteConfigSubscription = eJ, cJ || this.loadIfEnabled())
      }
      dispose() {
        var JJ, ZJ, cJ, eJ, sJ, nJ, WJ;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (JJ = this._remoteConfigSubscription) || void 0 === JJ || JJ.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (ZJ = this._window) || void 0 === ZJ || ZJ.removeEventListener("online", this._onReconnect), null === (cJ = this._consoleLogsDispose) || void 0 === cJ || cJ.call(this), this._consoleLogsDispose = void 0, null === (eJ = this._core) || void 0 === eJ || eJ.clearQueue(), null === (sJ = this._consoleCore) || void 0 === sJ || sJ.clearQueue(), null === (nJ = this._core) || void 0 === nJ || nJ.reset(), null === (WJ = this._consoleCore) || void 0 === WJ || WJ.reset())
      }
      onRemoteConfig(JJ) {
        var ZJ, cJ;
        if (this._disposed) return;
        const eJ = JJ.ok ? null === (ZJ = JJ.config.logs) || void 0 === ZJ ? void 0 : ZJ.captureConsoleLogs : void 0;
        ac(eJ) ? this._stopRecorderStartedByPersistedHint() : (null === (cJ = this._client) || void 0 === cJ || cJ.kv.set(this._configSource.captureHintKey, !!eJ), eJ ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var JJ, ZJ, cJ, eJ;
        this._stopConsoleRecorder(), null === (JJ = this._core) || void 0 === JJ || JJ.clearQueue(), this._queue = [], null === (ZJ = this._core) || void 0 === ZJ || ZJ.reset(), null === (cJ = this._consoleCore) || void 0 === cJ || cJ.clearQueue(), this._consoleQueue = [], null === (eJ = this._consoleCore) || void 0 === eJ || eJ.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(JJ) {
        !this._disposed && this._client && this._getCore().captureLog(JJ)
      }
      captureConsoleLog(JJ) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(JJ)
      }
      captureBufferedConsoleLog(JJ, ZJ, cJ) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(JJ, {
          context: ZJ,
          occurredAtMs: cJ
        })
      }
      _onOptOut() {
        var JJ;
        this._stopConsoleRecorder(), null === (JJ = this._consoleCore) || void 0 === JJ || JJ.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var JJ, ZJ = this;
        if (this._isRecordingConsole || !(null === (JJ = this._window) || void 0 === JJ ? void 0 : JJ.console)) return;
        const cJ = xR(this._configSource.get()).maxBufferSize;
        let eJ = !0;
        this._consoleRecorderUnpatchers.push((() => {
          eJ = !1
        }));
        for (const sJ of FR) {
          let nJ;
          try {
            nJ = iR(this._window.console[sJ])
          } catch (JJ) {
            continue
          }
          nJ && this._consoleRecorderUnpatchers.push(xS(this._window.console, sJ, (JJ => {
            const WJ = function() {
              for (var nJ = arguments.length, WJ = new Array(nJ), PJ = 0; PJ < nJ; PJ++) WJ[PJ] = arguments[PJ];
              try {
                eJ && ZJ._recordConsoleEntry(sJ, WJ, cJ)
              } catch (sJ) {}
              return JJ.apply(ZJ._window.console, WJ)
            };
            return WJ.__rrweb_original__ = nJ, WJ
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(JJ, ZJ, cJ) {
        var eJ;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== ZJ.length)
          if (null === (eJ = this._client) || void 0 === eJ ? void 0 : eJ.canCapture) {
            if (cJ > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: JJ,
                  args: ZJ,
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
          for (const JJ of this._consoleRecorderUnpatchers) JJ();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const JJ = this._consoleBuffer;
        return this._stopConsoleRecorder(), JJ
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (JJ, ZJ) => this.captureLog({
            body: JJ,
            level: "trace",
            attributes: ZJ
          }),
          debug: (JJ, ZJ) => this.captureLog({
            body: JJ,
            level: "debug",
            attributes: ZJ
          }),
          info: (JJ, ZJ) => this.captureLog({
            body: JJ,
            level: "info",
            attributes: ZJ
          }),
          warn: (JJ, ZJ) => this.captureLog({
            body: JJ,
            level: "warn",
            attributes: ZJ
          }),
          error: (JJ, ZJ) => this.captureLog({
            body: JJ,
            level: "error",
            attributes: ZJ
          }),
          fatal: (JJ, ZJ) => this.captureLog({
            body: JJ,
            level: "fatal",
            attributes: ZJ
          })
        }), this._capture_logger
      }
      flushLogs(JJ) {
        this._client && (JJ ? this._flushViaTransport(JJ) : (this._core && this._core.flush().catch((JJ => this._logFlushError(JJ))), this._consoleCore && this._consoleCore.flush().catch((JJ => this._logFlushError(JJ)))))
      }
      flush() {
        var JJ = this;
        return yc((function*() {
          var ZJ, cJ;
          const eJ = null === (ZJ = JJ._core) || void 0 === ZJ ? void 0 : ZJ.flush().catch((ZJ => JJ._logFlushError(ZJ))),
            sJ = null === (cJ = JJ._consoleCore) || void 0 === cJ ? void 0 : cJ.flush().catch((ZJ => JJ._logFlushError(ZJ)));
          yield eJ, yield sJ
        }))()
      }
      _logFlushError(JJ) {
        CR(JJ) || this._logger.error("PostHog logs flush failed:", JJ)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const JJ = this._getConsoleLoader();
        if (JJ) {
          this._isLoading = !0;
          try {
            JJ(((JJ, ZJ) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (JJ || !ZJ) this._logger.error("Could not load logs script", JJ), this._stopConsoleRecorder();
                else {
                  const JJ = this._takeConsoleBuffer();
                  this._consoleLogsDispose = ZJ.initialize(this._client), this._isLoaded = !0, JJ.length > 0 && ZJ.replay(this._client, JJ)
                }
            }))
          } catch (JJ) {
            throw this._isLoading = !1, JJ
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(JJ, ZJ) {
        const cJ = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !cJ.canCapture
          },
          getPersistedProperty: ZJ => ZJ === xc.LogsQueue ? JJ() : void 0,
          setPersistedProperty(JJ, cJ) {
            JJ === xc.LogsQueue && ZJ(null != cJ ? cJ : [])
          },
          _sendLogsBatch: JJ => this._sendLogsBatch(JJ),
          getLibraryId: () => cJ.library.name,
          getLibraryVersion: () => cJ.library.version
        }
      }
      _sendLogsBatch(JJ) {
        return new Promise((ZJ => {
          if (Ox(this._consecutiveStatusZeroFailures, 3)) return void ZJ({
            kind: "fatal",
            error: RR(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let cJ = !1;
          const eJ = JJ => {
              cJ || (cJ = !0, clearTimeout(sJ), ZJ(JJ))
            },
            sJ = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), eJ({
                kind: "retry-later",
                error: RR(void 0, "logs request timed out")
              })
            }), 9e4),
            nJ = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: JJ,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((JJ => {
            var ZJ;
            const cJ = JJ.statusCode;
            this._trackEndpointReachability(cJ, nJ), cJ >= 200 && 300 > cJ ? eJ({
              kind: "ok"
            }) : 413 === cJ ? eJ({
              kind: "too-large"
            }) : 0 !== cJ && 408 !== cJ && 429 !== cJ && 500 > cJ ? eJ({
              kind: "fatal",
              error: new Error(`logs request failed with status ${cJ}`)
            }) : 0 === cJ ? (JJ.error || this._logger.warn("Logs request failed before receiving an HTTP response"), eJ({
              kind: "retry-later",
              error: RR(JJ.error, "logs request failed before receiving an HTTP response")
            })) : eJ({
              kind: "retry-later",
              error: null !== (ZJ = JJ.error) && void 0 !== ZJ ? ZJ : new Error(`logs request failed with status ${cJ}`)
            })
          }), (JJ => {
            eJ({
              kind: "retry-later",
              error: JJ
            })
          }))
        }))
      }
      _trackEndpointReachability(JJ, ZJ) {
        (0 !== JJ || ZJ) && (this._consecutiveStatusZeroFailures = Kx(JJ, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(JJ) {
        this._queue.length > 0 && this._drainQueueViaTransport(JJ, this._queue, this._resolvedConfig, this._client.library.name, (JJ => {
          this._queue = JJ
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(JJ, this._consoleQueue, this._consoleResolvedConfig, hR, (JJ => {
          this._consoleQueue = JJ
        }))
      }
      _drainQueueViaTransport(JJ, ZJ, cJ, eJ, sJ) {
        if (0 === ZJ.length) return;
        const nJ = ZJ.map((JJ => JJ.record));
        sJ([]);
        const WJ = QW(nJ, zW(cJ, this._client.library.name, this._client.library.version), eJ, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: WJ,
          compression: "best-available",
          transport: JJ,
          timeoutMs: 6e4
        }).catch((JJ => this._logFlushError(JJ)))
      }
    };
    const gR = NW("[NetworkMetrics]"),
      pR = () => {
        var JJ;
        return (null == XZ || null === (JJ = XZ.performance) || void 0 === JJ ? void 0 : JJ.now) ? XZ.performance.now() : Date.now()
      },
      qR = {
        "http:": 80,
        "https:": 443
      },
      jR = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      IR = (JJ, ZJ) => {
        var cJ;
        const eJ = String(ZJ);
        return {
          method: String(JJ).toUpperCase(),
          url: (null === (cJ = Nx(eJ)) || void 0 === cJ ? void 0 : cJ.href) || eJ
        }
      },
      wR = function(JJ, ZJ, cJ, eJ, sJ, nJ) {
        let WJ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var PJ, xJ;
          const FJ = sJ();
          if (!FJ) return;
          const iJ = cJ || void 0,
            hJ = pR() - eJ,
            SJ = Nx(ZJ.url);
          if (SJ && "http:" !== SJ.protocol && "https:" !== SJ.protocol) return;
          const RJ = {
              url: (null == SJ ? void 0 : SJ.href) || ZJ.url,
              method: ZJ.method
            },
            CJ = Ic(FJ.name) ? FJ.name(RJ) : bc(FJ.name) ? FJ.name : "http.client.request.duration";
          if (!CJ) return;
          const tJ = WJ && !iJ ? void 0 : ((JJ, ZJ) => JJ ? 400 > JJ ? void 0 : String(JJ) : (null == ZJ ? void 0 : ZJ.name) || "_OTHER")(iJ, nJ),
            gJ = Is(Is(Is(Is(Is({}, (JJ => {
              const ZJ = jR.has(JJ) ? JJ : "_OTHER";
              return Is({
                "http.request.method": ZJ
              }, "_OTHER" === ZJ && JJ !== ZJ ? {
                "http.request.method_original": JJ
              } : {})
            })(RJ.method)), SJ ? (JJ => {
              return {
                "server.address": JJ.hostname.startsWith("[") && JJ.hostname.endsWith("]") ? JJ.hostname.slice(1, -1) : JJ.hostname,
                "server.port": Number(JJ.port) || qR[JJ.protocol],
                "url.scheme": JJ.protocol.slice(0, -1),
                "url.template": (ZJ = JJ.pathname, ZJ.split("/").map((JJ => (JJ => /^\d+$/.test(JJ) || JJ.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(JJ))(JJ) ? ":id" : JJ)).join("/"))
              };
              var ZJ
            })(SJ) : {}), iJ ? {
              "http.response.status_code": iJ
            } : {}), tJ ? {
              "error.type": tJ
            } : {}), null === (PJ = FJ.attributes) || void 0 === PJ ? void 0 : PJ.call(FJ, RJ, {
              status: iJ,
              durationMs: hJ
            }));
          null === (xJ = JJ.metrics) || void 0 === xJ || xJ.histogram(CJ, hJ, {
            unit: "ms",
            attributes: gJ
          })
        } catch (JJ) {
          gR.error("Failed to record network metric", JJ)
        }
      },
      LR = () => {},
      AR = (JJ, ZJ) => Ic(null == XZ ? void 0 : XZ.fetch) ? xS(XZ, "fetch", (cJ => function() {
        for (var eJ = arguments.length, sJ = new Array(eJ), nJ = 0; nJ < eJ; nJ++) sJ[nJ] = arguments[nJ];
        const WJ = pR(),
          PJ = cJ.apply(this, sJ);
        if (!ZJ()) return PJ;
        try {
          var xJ, FJ, iJ;
          const [cJ, eJ] = sJ, nJ = IR(null !== (xJ = null !== (FJ = null == eJ ? void 0 : eJ.method) && void 0 !== FJ ? FJ : null == cJ ? void 0 : cJ.method) && void 0 !== xJ ? xJ : "GET", null !== (iJ = null == cJ ? void 0 : cJ.url) && void 0 !== iJ ? iJ : cJ);
          return PJ.then((cJ => (wR(JJ, nJ, null == cJ ? void 0 : cJ.status, WJ, ZJ, void 0, !0), cJ)), (cJ => {
            throw wR(JJ, nJ, void 0, WJ, ZJ, cJ), cJ
          }))
        } catch (JJ) {
          return gR.error("Failed to observe fetch", JJ), PJ
        }
      })) : LR,
      bR = (JJ, ZJ) => {
        var cJ;
        const eJ = null == XZ || null === (cJ = XZ.XMLHttpRequest) || void 0 === cJ ? void 0 : cJ.prototype;
        if (!eJ) return LR;
        const sJ = new WeakMap,
          nJ = xS(eJ, "open", (JJ => function() {
            for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
            try {
              (() => bi.has(this))() || sJ.set(this, IR(cJ[0], cJ[1]))
            } catch (JJ) {
              gR.error("Failed to observe XHR open", JJ)
            }
            return JJ.apply(this, cJ)
          })),
          WJ = xS(eJ, "send", (cJ => function() {
            let eJ;
            try {
              const cJ = sJ.get(this);
              if (cJ && ZJ()) {
                const sJ = pR();
                eJ = () => {
                  this.removeEventListener("loadend", eJ), wR(JJ, cJ, this.status, sJ, ZJ)
                }, oW(this, "loadend", eJ)
              }
            } catch (JJ) {
              gR.error("Failed to observe XHR send", JJ)
            }
            try {
              for (var nJ = arguments.length, WJ = new Array(nJ), PJ = 0; PJ < nJ; PJ++) WJ[PJ] = arguments[PJ];
              return cJ.apply(this, WJ)
            } catch (JJ) {
              throw eJ && this.removeEventListener("loadend", eJ), JJ
            }
          }));
        return () => {
          nJ(), WJ()
        }
      },
      ER = new WeakMap,
      HR = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      aR = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function vR(JJ) {
      if (JJ) return !0 === JJ ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== JJ.intent,
        model: !1 !== JJ.model
      }
    }

    function zR(JJ, ZJ) {
      return {}.hasOwnProperty.call(JJ, ZJ)
    }

    function QR(JJ, ZJ) {
      const cJ = Object.create(JJ);
      return ZJ && Object.defineProperty(cJ, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: ZJ
      }), cJ
    }

    function VR(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!bc(JJ)) return;
      const eJ = JJ.trim();
      return eJ ? (cJ ? function(JJ, ZJ) {
        return function(JJ) {
          return JJ.length >= 10240 && (Qn.test(JJ) || function(JJ) {
            const ZJ = kn.exec(JJ);
            if (!ZJ) return !1;
            let cJ;
            try {
              cJ = decodeURIComponent(JJ.slice(ZJ[0].length))
            } catch (JJ) {
              return !1
            }
            return dn.test(cJ.replace(/[\r\n]/g, ""))
          }(JJ) || Gn.test(JJ) && Vn.test(JJ))
        }(JJ) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(JJ, ZJ, cJ) {
          const eJ = 4 * cJ.maxStringLength;
          if (JJ.length > eJ) {
            const sJ = ZJ(JJ.slice(0, function(JJ, ZJ) {
              let cJ = ZJ;
              for (; cJ > 0 && !On.test(JJ[cJ - 1]);) cJ--;
              return cJ
            }(JJ, eJ)));
            if (sJ.length >= 2 * cJ.maxStringLength) return sJ + cJ.truncationSuffix
          }
          return ZJ(JJ)
        }(JJ, (JJ => function(JJ) {
          return SW(JJ, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(JJ) {
          let ZJ = JJ.replace(mn, " ");
          return ZJ = ZJ.replace(fn, zn), ZJ = ZJ.replace(Xn, zn), ZJ = ZJ.replace(Un, `$1${zn}`), ZJ = ZJ.replace(JW, tW), ZJ = ZJ.replace(Tn, zn), ZJ = ZJ.replace(cW, `$1${zn}`), ZJ = ZJ.replace(eW, `$1${zn}`), ZJ
        }(RW(JJ)))), ZJ)
      }(eJ, aR) : eJ).slice(0, ZJ) : void 0
    }

    function GR(JJ) {
      try {
        return wc(JJ) && !0 === JJ.isError
      } catch (JJ) {
        return !1
      }
    }
    const kR = {
        featureFlags: class extends fS {
          constructor(JJ) {
            const ZJ = new US(JJ.config, JJ._shouldDisableFlags());
            super(ZJ), this.name = bh, this._instance = JJ, this._mutableConfigSource = ZJ
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(JJ, ZJ) {
            this._mutableConfigSource.update(JJ, ZJ), this._onConfigUpdated()
          }
        }
      },
      dR = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var JJ;
            return !!(null === (JJ = this._lazyLoadedSessionRecording) || void 0 === JJ ? void 0 : JJ.isStarted)
          }
          get status() {
            var JJ, ZJ;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (JJ = null === (ZJ = this._lazyLoadedSessionRecording) || void 0 === ZJ ? void 0 : ZJ.status) && void 0 !== JJ ? JJ : this._recordingStatus
          }
          constructor(JJ) {
            if (this._instance = JJ, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = tS, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var JJ, ZJ;
                if (!(null == oZ ? void 0 : oZ.visibilityState) || "visible" === oZ.visibilityState) return !0;
                const cJ = null == XZ || null === (JJ = XZ.performance) || void 0 === JJ || null === (ZJ = JJ.getEntriesByType) || void 0 === ZJ ? void 0 : ZJ.call(JJ, "visibility-state");
                return !(null == cJ ? void 0 : cJ.length) || cJ.some((JJ => "visible" === JJ.name))
              })(), this._onVisibilityChange = () => {
                var JJ, ZJ;
                "visible" === (null == oZ ? void 0 : oZ.visibilityState) && (this._documentWasEverVisible = !0, null === (JJ = this._lazyLoadedSessionRecording) || void 0 === JJ || null === (ZJ = JJ.setDocumentWasEverVisible) || void 0 === ZJ || ZJ.call(JJ, !0))
              }, !this._instance.sessionManager) throw pS.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == oZ ? void 0 : oZ.addEventListener) && oW(oZ, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: JJ = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var ZJ;
            this._sessionRecordingDisposed = !0, null == oZ || null === (ZJ = oZ.removeEventListener) || void 0 === ZJ || ZJ.call(oZ, "visibilitychange", this._onVisibilityChange), JJ ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var JJ;
            const ZJ = !!(null === (JJ = this._instance.get_property("$session_recording_remote_config")) || void 0 === JJ ? void 0 : JJ.enabled),
              cJ = !this._config.disable_session_recording,
              eJ = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return XZ && ZJ && cJ && !eJ
          }
          startIfEnabledOrStop(JJ) {
            var ZJ;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (ZJ = this._lazyLoadedSessionRecording) || void 0 === ZJ ? void 0 : ZJ.isStarted)) return;
            const cJ = !Ac(Object.assign) && !Ac(Array.from);
            this._isRecordingEnabled && cJ ? (this._lazyLoadAndStart(JJ), pS.info("starting")) : (this._recordingStatus = tS, this.stopRecording())
          }
          _lazyLoadAndStart(JJ) {
            var ZJ, cJ;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = gS), (null == Pc || null === (ZJ = Pc.__PosthogExtensions__) || void 0 === ZJ || null === (ZJ = ZJ.rrweb) || void 0 === ZJ ? void 0 : ZJ.record) && (null === (cJ = Pc.__PosthogExtensions__) || void 0 === cJ ? void 0 : cJ.initSessionRecording)) this._onScriptLoaded(JJ);
              else {
                var eJ, sJ;
                const ZJ = this._instance.sessionManager;
                null === (eJ = Pc.__PosthogExtensions__) || void 0 === eJ || null === (sJ = eJ.loadExternalDependency) || void 0 === sJ || sJ.call(eJ, this._instance, this._scriptName, (cJ => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === ZJ) return cJ ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), pS.error("could not load recorder", cJ)) : void this._onScriptLoaded(JJ);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var JJ, ZJ;
            null === (JJ = this._persistFlagsOnSessionListener) || void 0 === JJ || JJ.call(this), this._persistFlagsOnSessionListener = void 0, null === (ZJ = this._lazyLoadedSessionRecording) || void 0 === ZJ || ZJ.stop()
          }
          _discardRecording() {
            let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var ZJ, cJ;
            null === (ZJ = this._persistFlagsOnSessionListener) || void 0 === ZJ || ZJ.call(this), this._persistFlagsOnSessionListener = void 0, null === (cJ = this._lazyLoadedSessionRecording) || void 0 === cJ || cJ.discard({
              discardProducerEvents: JJ
            })
          }
          _resetSampling() {
            var JJ, ZJ;
            null === (JJ = this._persistence) || void 0 === JJ || JJ.unregister("$session_is_sampled"), null === (ZJ = this._persistence) || void 0 === ZJ || ZJ.unregister("$replay_sample_rate")
          }
          _validateSampleRate(JJ, ZJ) {
            if (ac(JJ)) return null;
            const cJ = vc(JJ) ? JJ : parseFloat(JJ);
            return "number" != typeof(eJ = cJ) || !Number.isFinite(eJ) || 0 > eJ || eJ > 1 ? (pS.warn(`${ZJ} must be between 0 and 1. Ignoring invalid value:`, JJ), null) : cJ;
            var eJ
          }
          _persistRemoteConfig(JJ) {
            if (this._persistence) {
              var ZJ, cJ;
              const eJ = this._persistence,
                sJ = () => {
                  var ZJ;
                  const cJ = !1 === JJ.sessionRecording ? void 0 : JJ.sessionRecording,
                    sJ = this._validateSampleRate(null === (ZJ = this._config.session_recording) || void 0 === ZJ ? void 0 : ZJ.sampleRate, "session_recording.sampleRate"),
                    nJ = this._validateSampleRate(null == cJ ? void 0 : cJ.sampleRate, "remote config sampleRate"),
                    WJ = null != sJ ? sJ : nJ;
                  ac(WJ) && this._resetSampling();
                  const PJ = null == cJ ? void 0 : cJ.minimumDurationMilliseconds;
                  eJ.register({
                    [DJ]: Is(Is({
                      cache_timestamp: Date.now(),
                      enabled: !!cJ
                    }, cJ), {}, {
                      networkPayloadCapture: Is({
                        capturePerformance: JJ.capturePerformance
                      }, null == cJ ? void 0 : cJ.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == cJ ? void 0 : cJ.recordCanvas,
                        fps: null == cJ ? void 0 : cJ.canvasFps,
                        quality: null == cJ ? void 0 : cJ.canvasQuality
                      },
                      sampleRate: WJ,
                      minimumDurationMilliseconds: Ac(PJ) ? null : PJ,
                      endpoint: null == cJ ? void 0 : cJ.endpoint,
                      triggerMatchType: null == cJ ? void 0 : cJ.triggerMatchType,
                      masking: null == cJ ? void 0 : cJ.masking,
                      urlTriggers: null == cJ ? void 0 : cJ.urlTriggers,
                      version: null == cJ ? void 0 : cJ.version,
                      triggerGroups: null == cJ ? void 0 : cJ.triggerGroups
                    })
                  })
                };
              sJ(), null === (ZJ = this._persistFlagsOnSessionListener) || void 0 === ZJ || ZJ.call(this), this._persistFlagsOnSessionListener = null === (cJ = this._instance.sessionManager) || void 0 === cJ ? void 0 : cJ.onSessionId(sJ)
            }
          }
          onRemoteConfig(JJ) {
            const ZJ = JJ.ok ? JJ.config : void 0;
            return ZJ && "sessionRecording" in ZJ ? !1 === ZJ.sessionRecording ? (this._persistRemoteConfig(ZJ), void this._discardRecording()) : (this._persistRemoteConfig(ZJ), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [QZ]: !0
            }), pS.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(JJ) {
            let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var cJ;
            (null === (cJ = this._lazyLoadedSessionRecording) || void 0 === cJ ? void 0 : cJ.log) ? this._lazyLoadedSessionRecording.log(JJ, ZJ): pS.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var JJ, ZJ;
            const cJ = null === (JJ = this._instance) || void 0 === JJ || null === (JJ = JJ.persistence) || void 0 === JJ ? void 0 : JJ.get_property(DJ);
            return (null == cJ || null === (ZJ = cJ.scriptConfig) || void 0 === ZJ ? void 0 : ZJ.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const JJ = this._instance.get_property(DJ);
            if (!JJ) return !1;
            let ZJ;
            try {
              ZJ = "object" == typeof JJ ? JJ : JSON.parse(JJ)
            } catch (JJ) {
              return pS.warn("persisted remote config for session recording is invalid and will be ignored", JJ), !1
            }
            return !ac(ZJ.cache_timestamp) && 36e5 >= Date.now() - ZJ.cache_timestamp
          }
          _onScriptLoaded(JJ) {
            var ZJ, cJ, eJ;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (ZJ = Pc.__PosthogExtensions__) || void 0 === ZJ ? void 0 : ZJ.initSessionRecording)) return pS.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [zZ]: !0
              });
              var sJ;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (sJ = Pc.__PosthogExtensions__) || void 0 === sJ ? void 0 : sJ.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", pS.info("persisted remote config is stale, requesting fresh config before starting"), void new NF(this._instance).load()
              }
              this._recordingStatus = gS, null === (cJ = (eJ = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === cJ || cJ.call(eJ, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(JJ)
            } else this._recordingStatus = tS
          }
          onRRwebEmit(JJ) {
            var ZJ, cJ;
            null === (ZJ = this._lazyLoadedSessionRecording) || void 0 === ZJ || null === (cJ = ZJ.onRRwebEmit) || void 0 === cJ || cJ.call(ZJ, JJ)
          }
          overrideLinkedFlag() {
            var JJ, ZJ;
            this._lazyLoadedSessionRecording || null === (ZJ = this._persistence) || void 0 === ZJ || ZJ.register({
              $replay_override_linked_flag: !0
            }), null === (JJ = this._lazyLoadedSessionRecording) || void 0 === JJ || JJ.overrideLinkedFlag()
          }
          overrideSampling() {
            var JJ, ZJ;
            this._lazyLoadedSessionRecording || null === (ZJ = this._persistence) || void 0 === ZJ || ZJ.register({
              $replay_override_sampling: !0
            }), null === (JJ = this._lazyLoadedSessionRecording) || void 0 === JJ || JJ.overrideSampling()
          }
          overrideTrigger(JJ) {
            var ZJ, cJ;
            this._lazyLoadedSessionRecording || null === (cJ = this._persistence) || void 0 === cJ || cJ.register({
              ["url" === JJ ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (ZJ = this._lazyLoadedSessionRecording) || void 0 === ZJ || ZJ.overrideTrigger(JJ)
          }
          get sdkDebugProperties() {
            var JJ;
            const ZJ = {};
            for (const eJ of qS) {
              var cJ;
              const JJ = null === (cJ = this._instance.sessionPersistence) || void 0 === cJ ? void 0 : cJ.get_property(eJ);
              Ac(JJ) || (ZJ[eJ] = JJ)
            }
            return Is(Is({}, ZJ), (null === (JJ = this._lazyLoadedSessionRecording) || void 0 === JJ ? void 0 : JJ.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(JJ, ZJ) {
            var cJ;
            return !!(null === (cJ = this._lazyLoadedSessionRecording) || void 0 === cJ ? void 0 : cJ.tryAddCustomEvent(JJ, ZJ))
          }
          flushBeforeIdentityReset() {
            var JJ, ZJ;
            null === (JJ = this._lazyLoadedSessionRecording) || void 0 === JJ || null === (ZJ = JJ.flushBeforeIdentityReset) || void 0 === ZJ || ZJ.call(JJ)
          }
        }
      },
      MR = {
        autocapture: class extends eS {
          constructor(JJ) {
            super(new sS(JJ)), this.instance = JJ
          }
        },
        historyAutocapture: class {
          constructor(JJ) {
            this._isFlushingPageview = !1, this._instance = JJ, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const JJ = this._getCaptureOptions();
            return !!(JJ.path || JJ.search || this._shouldCaptureHashChanges(JJ))
          }
          startIfEnabled() {
            this.isEnabled && (lW.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, lW.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            XZ && XZ.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(JJ) {
            var ZJ;
            if (!XZ || (null === (ZJ = XZ.history[JJ]) || void 0 === ZJ ? void 0 : ZJ.__posthog_wrapped__)) return;
            const cJ = this;
            xS(XZ.history, JJ, (ZJ => function(eJ, sJ, nJ) {
              var WJ;
              cJ._isUrlChanging(nJ) && cJ._flushPendingPageview(), ZJ.call(this, eJ, sJ, nJ), cJ._capturePageview(JJ, !cJ._isFlushingPageview && "popstate" !== (null == XZ || null === (WJ = XZ.event) || void 0 === WJ ? void 0 : WJ.type))
            }))
          }
          _getCurrentLocation() {
            const JJ = null == XZ ? void 0 : XZ.location;
            if (null == JJ ? void 0 : JJ.pathname) return {
              pathname: JJ.pathname,
              search: JJ.search,
              hash: JJ.hash
            }
          }
          _getCaptureOptions() {
            const JJ = this._instance.config.capture_pageview;
            return "history_change" === JJ ? {
              path: !0
            } : wc(JJ) ? JJ : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(JJ) {
            const ZJ = this._getCaptureOptions(),
              cJ = this._lastLocation;
            return !(!cJ || !(ZJ.path && JJ.pathname !== cJ.pathname || ZJ.search && JJ.search !== cJ.search || this._shouldCaptureHashChanges(ZJ) && JJ.hash !== cJ.hash))
          }
          _capturePageview(JJ) {
            let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              ZJ || this._flushPendingPageview();
              const cJ = this._getCurrentLocation();
              if (!cJ) return;
              if (this._hasLocationChanged(cJ)) {
                const cJ = () => this._instance.capture(BZ, {
                  navigation_type: JJ
                });
                ZJ ? (this._pendingPageview = cJ, Promise.resolve().then((() => this._flushPendingPageview()))) : cJ()
              }
              this._lastLocation = cJ
            } catch (ZJ) {
              lW.error(`Error capturing ${JJ} pageview`, ZJ)
            }
          }
          _isUrlChanging(JJ) {
            var ZJ, cJ;
            return !(ac(JJ) || !XZ) && (null === (ZJ = Nx(String(JJ))) || void 0 === ZJ ? void 0 : ZJ.href) !== (null === (cJ = XZ.location) || void 0 === cJ ? void 0 : cJ.href)
          }
          _flushPendingPageview() {
            const JJ = this._pendingPageview;
            if (JJ) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                JJ()
              } catch (JJ) {
                lW.error("Error capturing deferred pageview", JJ)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const JJ = () => {
              this._capturePageview("popstate")
            };
            oW(XZ, "popstate", JJ), this._popstateListener = () => {
              XZ && XZ.removeEventListener("popstate", JJ)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const JJ = () => {
              this._capturePageview("hashchange")
            };
            oW(XZ, "hashchange", JJ), this._hashchangeListener = () => {
              XZ && XZ.removeEventListener("hashchange", JJ)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(JJ) {
            var ZJ;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = JJ, this._enabledServerSide = !!(null === (ZJ = this.instance.persistence) || void 0 === ZJ ? void 0 : ZJ.props[dJ]), this.rageclicks = new Th(JJ.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let JJ = 5e3;
            return wc(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (JJ = this._config.capture_heatmaps.flush_interval_milliseconds), JJ
          }
          get isEnabled() {
            return ac(this._config.capture_heatmaps) ? ac(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              jS.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var JJ;
              clearInterval(null !== (JJ = this._flushInterval) && void 0 !== JJ ? JJ : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(JJ) {
            if (!JJ.ok) return;
            const ZJ = JJ.config;
            if (!("heatmaps" in ZJ)) return;
            const cJ = !!ZJ.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [dJ]: cJ
            }), this._enabledServerSide = cJ, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const JJ = this._buffer;
            return this._buffer = void 0, JJ
          }
          _onDeadClick(JJ) {
            IS(JJ.originalEvent) && this._onClick(JJ.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == oZ ? void 0 : oZ.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            XZ && oZ && (this._flushHandler = this._flush.bind(this), oW(XZ, DZ, this._flushHandler), this._onClickHandler = JJ => this._onClick(JJ || (null == XZ ? void 0 : XZ.event)), oW(oZ, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = JJ => this._onMouseMove(JJ || (null == XZ ? void 0 : XZ.event)), oW(oZ, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new Ex(this.instance, Ax, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), oW(oZ, wJ, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var JJ;
            XZ && oZ && (this._flushHandler && XZ.removeEventListener(DZ, this._flushHandler), this._onClickHandler && oZ.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && oZ.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && oZ.removeEventListener(wJ, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (JJ = this._deadClicksCapture) || void 0 === JJ || JJ.stop(), this._initialized = !1)
          }
          _getProperties(JJ, ZJ) {
            const cJ = this.instance.scrollManager.scrollY(),
              eJ = this.instance.scrollManager.scrollX(),
              sJ = this.instance.scrollManager.scrollElement(),
              nJ = function(JJ, ZJ, cJ) {
                let eJ = JJ;
                for (; eJ && GP(eJ) && !kP(eJ, "body");) {
                  if (eJ === cJ) return !1;
                  let PJ;
                  try {
                    var sJ, nJ, WJ;
                    PJ = null === (sJ = null !== (nJ = null === (WJ = eJ.ownerDocument) || void 0 === WJ ? void 0 : WJ.defaultView) && void 0 !== nJ ? nJ : XZ) || void 0 === sJ ? void 0 : sJ.getComputedStyle(eJ).position
                  } catch (JJ) {
                    return !1
                  }
                  if (Sc(ZJ, PJ)) return !0;
                  eJ = rP(eJ)
                }
                return !1
              }(NP(JJ), ["fixed", "sticky"], sJ);
            return {
              x: JJ.clientX + (nJ ? 0 : eJ),
              y: JJ.clientY + (nJ ? 0 : cJ),
              target_fixed: nJ,
              type: ZJ
            }
          }
          _onClick(JJ) {
            let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var cJ;
            if (VP(JJ.target) || !IS(JJ)) return;
            const eJ = this._getProperties(JJ, ZJ);
            (null === (cJ = this.rageclicks) || void 0 === cJ ? void 0 : cJ.isRageClick(JJ.clientX, JJ.clientY, (new Date).getTime())) && nx(NP(JJ), this.instance.config.rageclick) && this._capture(Is(Is({}, eJ), {}, {
              type: "rageclick"
            })), this._capture(eJ)
          }
          _onMouseMove(JJ) {
            !VP(JJ.target) && IS(JJ) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(JJ, "mousemove"))
            }), 500))
          }
          _capture(JJ) {
            if (!XZ) return;
            const ZJ = this._config.disable_capture_url_hashes ? hs(XZ.location.href) : XZ.location.href,
              cJ = this._config.custom_personal_data_properties,
              eJ = this._config.mask_personal_data_properties ? [...rx, ...cJ || []] : [],
              sJ = Dx(ZJ, eJ, fx);
            this._buffer = this._buffer || {}, this._buffer[sJ] || (this._buffer[sJ] = []), this._buffer[sJ].push(JJ)
          }
          _flush() {
            this._buffer && !Lc(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: Ex,
        webVitalsAutocapture: class {
          constructor(JJ) {
            var ZJ;
            this._instance = JJ, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", Is({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((JJ, ZJ) => Is(Is({}, JJ), {}, {
                [`$web_vitals_${ZJ.name}_event`]: Is({}, ZJ),
                [`$web_vitals_${ZJ.name}_value`]: ZJ.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = JJ => {
              var ZJ;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, ac(null == JJ ? void 0 : JJ.name) || ac(null == JJ ? void 0 : JJ.value)) return void iS.error("Invalid metric received", JJ);
              const cJ = "string" == typeof JJ.navigationURL ? JJ.navigationURL : void 0,
                eJ = this._maskedURL(cJ);
              if (Ac(eJ)) return;
              const sJ = vc(JJ.navigationId) || "string" == typeof JJ.navigationId ? `navigation:${JJ.navigationId}` : `url:${eJ}`;
              if (this._maxAllowedValue && JJ.value >= this._maxAllowedValue) return void iS.error("Ignoring metric with value >= " + this._maxAllowedValue, JJ);
              this._buffer.navigationKey !== sJ && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), Ac(this._buffer.navigationKey) && (this._buffer.navigationKey = sJ, this._buffer.url = eJ), this._buffer.firstMetricTimestamp = Ac(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const nJ = null === (ZJ = this._instance.sessionManager) || void 0 === ZJ ? void 0 : ZJ.checkAndGetSessionAndWindowId(!0),
                WJ = Is(Is(Is({}, JJ), cJ ? {
                  navigationURL: eJ
                } : {}), {}, {
                  $current_url: eJ,
                  timestamp: Date.now()
                });
              if (delete WJ.entries, wc(JJ.attribution) && this.attributionMetrics.indexOf(JJ.name) > -1) {
                const ZJ = {};
                for (const cJ of CS) {
                  const eJ = "url" === cJ && "string" == typeof JJ.attribution[cJ] ? this._maskedURL(JJ.attribution[cJ]) : JJ.attribution[cJ];
                  Ac(eJ) || (ZJ[cJ] = eJ)
                }
                WJ.attribution = ZJ
              } else delete WJ.attribution;
              Ac(nJ) || (WJ.$session_id = nJ.sessionId, WJ.$window_id = nJ.windowId), this._buffer.metrics.push(WJ), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let JJ, ZJ, cJ, eJ, sJ = !1;
              const nJ = Pc.__PosthogExtensions__,
                WJ = null == nJ ? void 0 : nJ.postHogWebVitalsCallbacksByFlavor,
                PJ = (null == WJ ? void 0 : WJ[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && Ac(WJ) ? null == nJ ? void 0 : nJ.postHogWebVitalsCallbacks : void 0);
              if (!Ac(PJ)) {
                const nJ = PJ.withoutAttribution,
                  WJ = this.attributionMetrics;
                sJ = !Ac(nJ), JJ = WJ.indexOf("LCP") > -1 ? PJ.onLCP : (null == nJ ? void 0 : nJ.onLCP) || PJ.onLCP, ZJ = WJ.indexOf("CLS") > -1 ? PJ.onCLS : (null == nJ ? void 0 : nJ.onCLS) || PJ.onCLS, cJ = WJ.indexOf("FCP") > -1 ? PJ.onFCP : (null == nJ ? void 0 : nJ.onFCP) || PJ.onFCP, eJ = WJ.indexOf("INP") > -1 ? PJ.onINP : (null == nJ ? void 0 : nJ.onINP) || PJ.onINP
              }
              if (!(JJ && ZJ && cJ && eJ)) return void iS.error("web vitals callbacks not loaded - not starting");
              const xJ = {
                  reportSoftNavs: this.useSoftNavs
                },
                FJ = sJ && this.attributionMetrics.indexOf("INP") > -1 ? Is(Is({}, xJ), {}, {
                  includeProcessedEventEntries: !1
                }) : xJ;
              this.allowedMetrics.indexOf("LCP") > -1 && JJ(this._addToBuffer.bind(this), xJ), this.allowedMetrics.indexOf("CLS") > -1 && ZJ(this._addToBuffer.bind(this), xJ), this.allowedMetrics.indexOf("FCP") > -1 && cJ(this._addToBuffer.bind(this), xJ), this.allowedMetrics.indexOf("INP") > -1 && eJ(this._addToBuffer.bind(this), FJ), this._initialized = !0
            }, this._enabledServerSide = !!(null === (ZJ = this._instance.persistence) || void 0 === ZJ ? void 0 : ZJ.props[OJ]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var JJ, ZJ;
            const cJ = wc(this._perfConfig) ? null === (JJ = this._perfConfig) || void 0 === JJ ? void 0 : JJ.web_vitals_allowed_metrics : void 0;
            return ac(cJ) ? (null === (ZJ = this._instance.persistence) || void 0 === ZJ ? void 0 : ZJ.props.$web_vitals_allowed_metrics) || SS : cJ
          }
          get flushToCaptureTimeoutMs() {
            return (wc(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const JJ = wc(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return Qc(JJ) ? JJ ? SS : [] : jc(JJ) ? JJ : RS
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const JJ = wc(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != JJ && JJ
          }
          get _maxAllowedValue() {
            const JJ = wc(this._perfConfig) && vc(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : hS;
            return JJ > 0 && 6e4 >= JJ ? hS : JJ
          }
          get isEnabled() {
            const JJ = null == Jc ? void 0 : Jc.protocol;
            if ("http:" !== JJ && "https:" !== JJ) return iS.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const ZJ = wc(this._perfConfig) ? this._perfConfig.web_vitals : Qc(this._perfConfig) ? this._perfConfig : void 0;
            return Qc(ZJ) ? ZJ : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (iS.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(JJ) {
            if (!JJ.ok) return;
            const ZJ = JJ.config;
            if (!("capturePerformance" in ZJ)) return;
            const cJ = wc(ZJ.capturePerformance) && !!ZJ.capturePerformance.web_vitals,
              eJ = wc(ZJ.capturePerformance) ? ZJ.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [OJ]: cJ
            }), this._instance.persistence.register({
              [yJ]: eJ
            })), this._enabledServerSide = cJ, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(JJ) {
            var ZJ;
            const cJ = Pc.__PosthogExtensions__,
              eJ = this._callbackFlavor,
              sJ = null == cJ ? void 0 : cJ.postHogWebVitalsCallbacksByFlavor;
            (null == sJ ? void 0 : sJ[eJ]) || "web-vitals" === eJ && Ac(sJ) && (null == cJ ? void 0 : cJ.postHogWebVitalsCallbacks) ? JJ() : null == cJ || null === (ZJ = cJ.loadExternalDependency) || void 0 === ZJ || ZJ.call(cJ, this._instance, eJ, (ZJ => {
              ZJ ? iS.error("failed to load script", ZJ) : JJ()
            }))
          }
          _maskedURL(JJ) {
            const ZJ = JJ || (null == XZ ? void 0 : XZ.location.href);
            if (!ZJ) return void iS.error("Could not determine current URL");
            const cJ = this._instance.config.disable_capture_url_hashes ? hs(ZJ) : ZJ,
              eJ = this._instance.config.custom_personal_data_properties,
              sJ = this._instance.config.mask_personal_data_properties ? [...rx, ...eJ || []] : [];
            return Dx(cJ, sJ, fx)
          }
        }
      },
      YR = {
        exceptionObserver: class {
          constructor(JJ) {
            var ZJ;
            this._startCapturing = () => {
              var JJ;
              if (!XZ || !this.isEnabled || !(null === (JJ = Pc.__PosthogExtensions__) || void 0 === JJ ? void 0 : JJ.errorWrappingFunctions)) return;
              const ZJ = Pc.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                cJ = Pc.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                eJ = Pc.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = ZJ(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = cJ(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = eJ(this.captureException.bind(this)))
              } catch (JJ) {
                nS.error("failed to start", JJ), this._stopCapturing()
              }
            }, this._instance = JJ, this._remoteEnabled = !!(null === (ZJ = this._instance.persistence) || void 0 === ZJ ? void 0 : ZJ.props[MJ]), this._rateLimiter = new fc(Is(Is({}, function() {
              let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var ZJ, cJ, eJ, sJ;
              return {
                refillRate: null !== (ZJ = null !== (cJ = JJ.exceptionRateLimiterRefillRate) && void 0 !== cJ ? cJ : JJ.__exceptionRateLimiterRefillRate) && void 0 !== ZJ ? ZJ : 1,
                bucketSize: null !== (eJ = null !== (sJ = JJ.exceptionRateLimiterBucketSize) && void 0 !== sJ ? sJ : JJ.__exceptionRateLimiterBucketSize) && void 0 !== eJ ? eJ : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: nS
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const JJ = this._instance.config.capture_exceptions;
            let ZJ = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return wc(JJ) ? ZJ = Is(Is({}, ZJ), JJ) : (Ac(JJ) ? this._remoteEnabled : JJ) && (ZJ = Is(Is({}, ZJ), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), ZJ
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (nS.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(JJ) {
            var ZJ, cJ, eJ;
            (null === (ZJ = Pc.__PosthogExtensions__) || void 0 === ZJ ? void 0 : ZJ.errorWrappingFunctions) ? JJ(): null === (cJ = Pc.__PosthogExtensions__) || void 0 === cJ || null === (eJ = cJ.loadExternalDependency) || void 0 === eJ || eJ.call(cJ, this._instance, "exception-autocapture", (ZJ => {
              if (ZJ) return nS.error("failed to load script", ZJ);
              JJ()
            }))
          }
          _stopCapturing() {
            var JJ, ZJ, cJ;
            null === (JJ = this._unwrapOnError) || void 0 === JJ || JJ.call(this), this._unwrapOnError = void 0, null === (ZJ = this._unwrapUnhandledRejection) || void 0 === ZJ || ZJ.call(this), this._unwrapUnhandledRejection = void 0, null === (cJ = this._unwrapConsoleError) || void 0 === cJ || cJ.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(JJ) {
            if (!JJ.ok) return;
            const ZJ = JJ.config;
            "autocaptureExceptions" in ZJ && (this._remoteEnabled = !!ZJ.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [MJ]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(JJ) {
            try {
              var ZJ, cJ, eJ;
              const sJ = null !== (ZJ = null == JJ || null === (cJ = JJ.$exception_list) || void 0 === cJ || null === (cJ = cJ[0]) || void 0 === cJ ? void 0 : cJ.type) && void 0 !== ZJ ? ZJ : "Exception";
              if (this._rateLimiter.consumeRateLimit(sJ)) return void nS.info("Skipping exception capture because of client rate limiting.", {
                exception: sJ
              });
              null === (eJ = this._instance.exceptions) || void 0 === eJ || eJ.sendExceptionEvent(JJ)
            } catch (JJ) {}
          }
        },
        exceptions: class {
          constructor(JJ) {
            var ZJ, cJ;
            this._suppressionRules = [], this._errorPropertiesBuilder = new as([new Xs, new Wn, new Ts, new Us, new sn, new en, new Jn, new nn], function(JJ) {
              for (var ZJ = arguments.length, cJ = new Array(ZJ > 1 ? ZJ - 1 : 0), eJ = 1; eJ < ZJ; eJ++) cJ[eJ - 1] = arguments[eJ];
              return function(ZJ) {
                let eJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const sJ = [],
                  nJ = ZJ.split("\n"),
                  WJ = Math.min(nJ.length, eJ + 1e3),
                  PJ = [];
                for (let iJ = eJ; WJ > iJ; iJ++) {
                  const ZJ = nJ[iJ];
                  if (ZJ.length > 1024) continue;
                  const eJ = ls.test(ZJ) ? ZJ.replace(ls, "$1") : ZJ;
                  if (!eJ.match(/\S*Error: /)) {
                    for (const ZJ of cJ) {
                      const cJ = ZJ(eJ, JJ);
                      if (cJ) {
                        sJ.push(cJ);
                        const JJ = ys(sJ);
                        if (JJ) {
                          for (let ZJ = PJ.length - 1; ZJ >= 0; ZJ--) {
                            const cJ = PJ[ZJ];
                            if (JJ.start >= cJ.start + cJ.length) break;
                            PJ.pop()
                          }
                          PJ.push(JJ)
                        }
                        break
                      }
                    }
                    if (ms(sJ, PJ) >= 50) break
                  }
                }
                const xJ = [...PJ].sort(((JJ, ZJ) => ZJ.start - JJ.start)),
                  FJ = xJ[xJ.length - 1];
                if (FJ) {
                  const JJ = Bs(sJ, FJ);
                  sJ.splice(FJ.start - JJ, JJ);
                  for (const ZJ of xJ) ZJ.start -= JJ
                }
                for (const JJ of xJ) Ds(sJ, JJ);
                return PJ.some((JJ => 0 === JJ.start && sJ.length === JJ.length)) && function(JJ) {
                    const ZJ = JJ.map((JJ => `${JJ.function}|${JJ.filename}|${JJ.lineno}|${JJ.colno}|${JJ.module}`));
                    let cJ = 0;
                    for (let eJ = 1; ZJ.length > eJ; eJ++) fs(ZJ, eJ, cJ) && (cJ = eJ);
                    JJ.push(...JJ.splice(0, cJ))
                  }(sJ),
                  function(JJ) {
                    if (!JJ.length) return [];
                    const ZJ = Array.from(JJ);
                    return ZJ.reverse(), ZJ.slice(0, 50).map((JJ => {
                      return Is(Is({}, JJ), {}, {
                        filename: JJ.filename || (cJ = ZJ, cJ[cJ.length - 1] || {}).filename,
                        function: JJ.function || "?"
                      });
                      var cJ
                    }))
                  }(sJ)
              }
            }("web:javascript", Ys, Ks)), this._instance = JJ, this._suppressionRules = null !== (ZJ = null === (cJ = this._instance.persistence) || void 0 === cJ ? void 0 : cJ.get_property("$error_tracking_suppression_rules")) && void 0 !== ZJ ? ZJ : [], this._exceptionStepsConfig = Sn(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new Rn(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = Sn(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(JJ) {
            var ZJ, cJ, eJ;
            if (!JJ.ok) return;
            const sJ = JJ.config;
            if (!("errorTracking" in sJ)) return;
            const nJ = null !== (ZJ = null === (cJ = sJ.errorTracking) || void 0 === cJ ? void 0 : cJ.suppressionRules) && void 0 !== ZJ ? ZJ : [],
              WJ = null === (eJ = sJ.errorTracking) || void 0 === eJ ? void 0 : eJ.captureExtensionExceptions;
            this._suppressionRules = nJ, this._instance.persistence && this._instance.persistence.register({
              [YJ]: this._suppressionRules,
              [uJ]: WJ
            })
          }
          get _captureExtensionExceptions() {
            var JJ;
            const ZJ = !!this._instance.get_property(uJ),
              cJ = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (JJ = null != cJ ? cJ : ZJ) && void 0 !== JJ && JJ
          }
          buildProperties(JJ, ZJ) {
            return this._errorPropertiesBuilder.buildFromUnknown(JJ, {
              syntheticException: null == ZJ ? void 0 : ZJ.syntheticException,
              mechanism: {
                handled: null == ZJ ? void 0 : ZJ.handled
              }
            })
          }
          addExceptionStep(JJ, ZJ) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!bc(JJ) || 0 === JJ.trim().length) return void oS.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: cJ,
                droppedKeys: eJ
              } = function(JJ) {
                if (!JJ) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const ZJ = [];
                return {
                  sanitizedProperties: Object.keys(JJ).reduce(((cJ, eJ) => Fn.has(eJ) ? (ZJ.push(eJ), cJ) : (cJ[eJ] = JJ[eJ], cJ)), {}),
                  droppedKeys: ZJ
                }
              }(this._coerceExceptionStepProperties(ZJ));
              eJ.length > 0 && oS.warn("Ignoring reserved exception step fields", {
                droppedKeys: eJ
              }), this._exceptionStepsBuffer.add(Is({
                [Pn]: JJ,
                [xn]: (new Date).toISOString()
              }, cJ))
            } catch (JJ) {
              oS.error("Failed to add exception step. Ignoring breadcrumb.", JJ)
            }
          }
          sendExceptionEvent(JJ) {
            try {
              const ZJ = JJ.$exception_list;
              if (this._isExceptionList(ZJ)) {
                if (this._matchesSuppressionRule(ZJ)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void oS.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(ZJ)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void oS.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(ZJ)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void oS.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(ZJ)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void oS.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const cJ = this._exceptionStepsConfig.enabled && ac(JJ.$exception_steps) ? this._addBufferedExceptionSteps(JJ) : JJ,
                eJ = function() {
                  if ("u" > typeof process) {
                    var JJ;
                    const ZJ = null === (JJ = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === JJ ? void 0 : JJ.trim();
                    if (ZJ) return ZJ
                  }
                  const ZJ = globalThis._posthogReleaseId;
                  return "string" == typeof ZJ && ZJ.length > 0 ? ZJ : void 0
                }();
              eJ && (cJ.$release_id = eJ);
              try {
                const JJ = this._instance.capture("$exception", cJ, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return JJ && this._exceptionStepsBuffer.clear(), JJ
              } catch (JJ) {
                return TS(JJ) || oS.error("Failed to capture exception event. Dropping this exception.", JJ), void this._exceptionStepsBuffer.clear()
              }
            } catch (JJ) {
              return void(TS(JJ) || oS.error("Failed to process exception event. Ignoring this exception.", JJ))
            }
          }
          _addBufferedExceptionSteps(JJ) {
            try {
              const ZJ = this._exceptionStepsBuffer.getAttachable();
              return 0 === ZJ.length ? JJ : Is(Is({}, JJ), {}, {
                $exception_steps: ZJ
              })
            } catch (sJ) {
              return oS.error("Failed to read buffered exception steps. Capturing exception without steps.", sJ), JJ
            }
          }
          _addDroppedExceptionStep(JJ) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [Pn]: JJ,
              [xn]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(JJ) {
            return wc(JJ) ? Is({}, JJ) : {}
          }
          _getExceptionStepsConfig() {
            var JJ, ZJ;
            return null !== (JJ = null === (ZJ = this._instance.config.error_tracking) || void 0 === ZJ ? void 0 : ZJ.exception_steps) && void 0 !== JJ ? JJ : {}
          }
          _matchesSuppressionRule(JJ) {
            if (0 === JJ.length) return !1;
            try {
              const ZJ = JJ.reduce(((JJ, ZJ) => {
                let {
                  type: cJ,
                  value: eJ
                } = ZJ;
                return bc(cJ) && cJ.length > 0 && JJ.$exception_types.push(cJ), bc(eJ) && eJ.length > 0 && JJ.$exception_values.push(eJ), JJ
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((JJ => {
                const cJ = JJ.values.map((JJ => {
                  const cJ = xh[JJ.operator],
                    eJ = ZJ[JJ.key];
                  if (!cJ || !eJ) return !1;
                  const sJ = jc(JJ.value) ? JJ.value : [JJ.value];
                  return sJ.length > 0 && cJ(sJ, eJ)
                }));
                return "OR" === JJ.type ? cJ.some(Boolean) : cJ.every(Boolean)
              }))
            } catch (JJ) {
              return oS.warn("Failed to evaluate suppression rules. Capturing the exception.", JJ), !1
            }
          }
          _isExtensionException(JJ) {
            const ZJ = JJ.flatMap((JJ => {
                var ZJ, cJ;
                return null !== (ZJ = null === (cJ = JJ.stacktrace) || void 0 === cJ ? void 0 : cJ.frames) && void 0 !== ZJ ? ZJ : []
              })),
              cJ = ZJ.filter((JJ => {
                let {
                  filename: ZJ
                } = JJ;
                return !!ZJ && cR.some((JJ => ZJ.startsWith(JJ)))
              }));
            return 0 !== cJ.length && (!cJ.every((JJ => {
              let {
                filename: ZJ
              } = JJ;
              return !!ZJ && ZJ.startsWith(JR)
            })) || JJ.some((JJ => {
              let {
                type: ZJ,
                value: cJ
              } = JJ;
              return "NoResponse" === ZJ || bc(cJ) && ZR.some((JJ => {
                let {
                  value: ZJ,
                  exact: eJ
                } = JJ;
                return eJ ? cJ === ZJ : cJ.includes(ZJ)
              }))
            })) && !ZJ.some((JJ => {
              let {
                in_app: ZJ,
                filename: cJ
              } = JJ;
              return ZJ && !(null == cJ ? void 0 : cJ.startsWith(JR))
            })))
          }
          _isInjectedBrowserScriptException(JJ) {
            return JJ.some((JJ => {
              let {
                value: ZJ
              } = JJ;
              return bc(ZJ) && eR.some((JJ => ZJ.includes(JJ)))
            }))
          }
          _isPostHogException(JJ) {
            if (JJ.length > 0) {
              var ZJ, cJ, eJ, sJ;
              const nJ = null !== (ZJ = null === (cJ = JJ[0].stacktrace) || void 0 === cJ ? void 0 : cJ.frames) && void 0 !== ZJ ? ZJ : [],
                WJ = nJ[nJ.length - 1];
              return null !== (eJ = null == WJ || null === (sJ = WJ.filename) || void 0 === sJ ? void 0 : sJ.includes("posthog.com/static")) && void 0 !== eJ && eJ
            }
            return !1
          }
          _isExceptionList(JJ) {
            return !ac(JJ) && jc(JJ)
          }
        }
      },
      uR = Is({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(JJ) {
            this._productTourManager = null, this._cachedTours = null, this._instance = JJ
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(JJ) {
            if (!JJ.ok) return;
            const ZJ = JJ.config;
            if ("productTours" in ZJ) {
              var cJ, eJ;
              if (this._persistence && this._persistence.register({
                  [lJ]: !!ZJ.productTours
                }), !LS(this._instance)) return !this._productTourManager && ac(null === (cJ = this._persistence) || void 0 === cJ ? void 0 : cJ.props.ph_product_tours) || wS.info("product tours disabled; stopping and clearing cached tours"), null === (eJ = this._productTourManager) || void 0 === eJ || eJ.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && LS(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(JJ) {
            var ZJ, cJ, eJ;
            (null === (ZJ = Pc.__PosthogExtensions__) || void 0 === ZJ ? void 0 : ZJ.generateProductTours) ? JJ(): null === (cJ = Pc.__PosthogExtensions__) || void 0 === cJ || null === (eJ = cJ.loadExternalDependency) || void 0 === eJ || eJ.call(cJ, this._instance, "product-tours", (ZJ => {
              ZJ ? wS.error("Could not load product tours script", ZJ) : JJ()
            }))
          }
          _startProductTours() {
            var JJ;
            !this._productTourManager && (null === (JJ = Pc.__PosthogExtensions__) || void 0 === JJ ? void 0 : JJ.generateProductTours) && (this._productTourManager = Pc.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(JJ) {
            let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (jc(this._cachedTours) && !ZJ) return void JJ(this._cachedTours, {
              isLoaded: !0
            });
            const cJ = this._persistence;
            if (cJ) {
              const eJ = cJ.props[hZ];
              if (jc(eJ) && !ZJ) return this._cachedTours = eJ, void JJ(eJ, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: ZJ => {
                if (!LS(this._instance)) return void JJ([], {
                  isLoaded: !0
                });
                const eJ = ZJ.statusCode;
                if (200 !== eJ || !ZJ.json) {
                  const cJ = `Product Tours API could not be loaded, status: ${eJ}`;
                  return 0 === eJ ? ZJ.error || wS.warn(cJ) : wS.error(cJ), void JJ([], {
                    isLoaded: !1,
                    error: cJ
                  })
                }
                const sJ = jc(ZJ.json.product_tours) ? ZJ.json.product_tours : [];
                this._cachedTours = sJ, cJ && cJ.register({
                  [hZ]: sJ
                }), JJ(sJ, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(JJ) {
            ac(this._productTourManager) ? JJ([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(JJ)
          }
          showProductTour(JJ) {
            var ZJ;
            null === (ZJ = this._productTourManager) || void 0 === ZJ || ZJ.showTourById(JJ)
          }
          previewTour(JJ) {
            this._productTourManager ? this._productTourManager.previewTour(JJ) : this._loadScript((() => {
              var ZJ;
              this._startProductTours(), null === (ZJ = this._productTourManager) || void 0 === ZJ || ZJ.previewTour(JJ)
            }))
          }
          dismissProductTour() {
            var JJ;
            null === (JJ = this._productTourManager) || void 0 === JJ || JJ.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var JJ;
            null === (JJ = this._productTourManager) || void 0 === JJ || JJ.nextStep()
          }
          previousStep() {
            var JJ;
            null === (JJ = this._productTourManager) || void 0 === JJ || JJ.previousStep()
          }
          clearCache() {
            var JJ;
            this._cachedTours = null, null === (JJ = this._persistence) || void 0 === JJ || JJ.unregister("ph_product_tours")
          }
          resetTour(JJ) {
            var ZJ;
            null === (ZJ = this._productTourManager) || void 0 === ZJ || ZJ.resetTour(JJ)
          }
          resetAllTours() {
            var JJ;
            null === (JJ = this._productTourManager) || void 0 === JJ || JJ.resetAllTours()
          }
          cancelPendingTour(JJ) {
            var ZJ;
            null === (ZJ = this._productTourManager) || void 0 === ZJ || ZJ.cancelPendingTour(JJ)
          }
        }
      }, kR),
      OR = {
        siteApps: class {
          constructor(JJ) {
            this._instance = JJ, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(JJ, ZJ) {
            if (!ZJ) return;
            const cJ = this.globalsForEvent(ZJ);
            this._bufferedInvocations.push(cJ), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var JJ;
            return null === (JJ = Pc._POSTHOG_REMOTE_CONFIG) || void 0 === JJ || null === (JJ = JJ[this._instance.config.token]) || void 0 === JJ ? void 0 : JJ.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const JJ = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                JJ(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(JJ) {
            var ZJ, cJ, eJ, sJ, nJ, WJ, PJ;
            if (!JJ) throw new Error("Event payload is required");
            const xJ = {},
              FJ = this._instance.get_property("$groups") || [],
              iJ = this._instance.get_property("$stored_group_properties") || {};
            for (const [RJ, CJ] of Object.entries(iJ)) xJ[RJ] = {
              id: FJ[RJ],
              type: RJ,
              properties: CJ
            };
            const {
              $set_once: hJ,
              $set: SJ
            } = JJ;
            return {
              event: Is(Is({}, vn(JJ, AS)), {}, {
                properties: Is(Is(Is({}, JJ.properties), SJ ? {
                  $set: Is(Is({}, null !== (ZJ = null === (cJ = JJ.properties) || void 0 === cJ ? void 0 : cJ.$set) && void 0 !== ZJ ? ZJ : {}), SJ)
                } : {}), hJ ? {
                  $set_once: Is(Is({}, null !== (eJ = null === (sJ = JJ.properties) || void 0 === sJ ? void 0 : sJ.$set_once) && void 0 !== eJ ? eJ : {}), hJ)
                } : {}),
                elements_chain: null !== (nJ = null === (WJ = JJ.properties) || void 0 === WJ ? void 0 : WJ.$elements_chain) && void 0 !== nJ ? nJ : "",
                distinct_id: null === (PJ = JJ.properties) || void 0 === PJ ? void 0 : PJ.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: xJ
            }
          }
          _prepareElementForSiteApp(JJ) {
            var ZJ;
            const cJ = null === (ZJ = JJ.tagName) || void 0 === ZJ ? void 0 : ZJ.toLowerCase();
            return "style" === cJ && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(JJ) || (bS.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === cJ && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(JJ) || (bS.error("prepare_external_dependency_script returned null"), null) : JJ
          }
          _patchSiteAppElementInsertionMethods() {
            var JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const xJ = null == oZ ? void 0 : oZ.defaultView,
              FJ = null == xJ || null === (JJ = xJ.Node) || void 0 === JJ ? void 0 : JJ.prototype;
            if (!xJ || !FJ) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const iJ = [],
              hJ = this,
              SJ = new WeakSet,
              RJ = (JJ, ZJ, cJ) => {
                if (!(null == JJ ? void 0 : JJ[ZJ])) return;
                const eJ = JJ[ZJ];
                JJ[ZJ] = cJ(eJ), iJ.push((() => {
                  JJ[ZJ] = eJ
                }))
              },
              CJ = JJ => {
                if (SJ.has(JJ)) return JJ;
                const ZJ = hJ._prepareElementForSiteApp(JJ);
                return ZJ && SJ.add(ZJ), ZJ
              },
              tJ = JJ => JJ.map((JJ => "string" == typeof JJ ? JJ : CJ(JJ))).filter((JJ => !Hc(JJ)));
            return RJ(FJ, "appendChild", (JJ => function(ZJ) {
              const cJ = CJ(ZJ);
              return cJ ? JJ.call(this, cJ) : ZJ
            })), RJ(FJ, "insertBefore", (JJ => function(ZJ, cJ) {
              const eJ = CJ(ZJ);
              return eJ ? JJ.call(this, eJ, cJ) : ZJ
            })), RJ(FJ, "replaceChild", (JJ => function(ZJ, cJ) {
              const eJ = CJ(ZJ);
              return eJ ? JJ.call(this, eJ, cJ) : cJ
            })), [null === (ZJ = xJ.Element) || void 0 === ZJ ? void 0 : ZJ.prototype, null === (cJ = xJ.Document) || void 0 === cJ ? void 0 : cJ.prototype, null === (eJ = xJ.DocumentFragment) || void 0 === eJ ? void 0 : eJ.prototype].forEach((JJ => {
              RJ(JJ, "append", (JJ => function() {
                for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
                return JJ.apply(this, tJ(cJ))
              })), RJ(JJ, "prepend", (JJ => function() {
                for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
                return JJ.apply(this, tJ(cJ))
              }))
            })), [null === (sJ = xJ.Element) || void 0 === sJ ? void 0 : sJ.prototype, null === (nJ = xJ.CharacterData) || void 0 === nJ ? void 0 : nJ.prototype, null === (WJ = xJ.DocumentType) || void 0 === WJ ? void 0 : WJ.prototype].forEach((JJ => {
              RJ(JJ, "before", (JJ => function() {
                for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
                return JJ.apply(this, tJ(cJ))
              })), RJ(JJ, "after", (JJ => function() {
                for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
                return JJ.apply(this, tJ(cJ))
              })), RJ(JJ, "replaceWith", (JJ => function() {
                for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
                const sJ = tJ(cJ);
                return cJ.length && !sJ.length ? void 0 : JJ.apply(this, sJ)
              }))
            })), RJ(null === (PJ = xJ.Element) || void 0 === PJ ? void 0 : PJ.prototype, "insertAdjacentElement", (JJ => function(ZJ, cJ) {
              const eJ = CJ(cJ);
              return eJ ? JJ.call(this, ZJ, eJ) : null
            })), this._restoreSiteAppElementPatches = () => {
              iJ.forEach((JJ => JJ())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let JJ = !1;
            return () => {
              var ZJ;
              JJ || (JJ = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (ZJ = this._restoreSiteAppElementPatches) || void 0 === ZJ || ZJ.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(JJ) {
            let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const cJ = this._patchSiteAppElementInsertionMethods();
            try {
              const eJ = JJ(cJ);
              return ZJ && cJ(), eJ
            } catch (JJ) {
              throw cJ(), JJ
            }
          }
          setupSiteApp(JJ) {
            const ZJ = this.apps[JJ.id],
              cJ = () => {
                var cJ;
                !ZJ.errored && this._bufferedInvocations.length && (bS.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${JJ.id}`), this._bufferedInvocations.forEach((JJ => this._runWithPreparedSiteAppElements((() => {
                  var cJ;
                  return null === (cJ = ZJ.processEvent) || void 0 === cJ ? void 0 : cJ.call(ZJ, JJ)
                })))), ZJ.processedBuffer = !0), Object.values(this.apps).every((JJ => JJ.processedBuffer || JJ.errored)) && (null === (cJ = this._stopBuffering) || void 0 === cJ || cJ.call(this))
              };
            let eJ = !1;
            const sJ = sJ => {
              ZJ.errored = !sJ, ZJ.loaded = !0, bS.info(`Site app with id ${JJ.id} ${sJ?"loaded":"errored"}`), eJ && cJ()
            };
            try {
              const {
                processEvent: cJ
              } = this._runWithPreparedSiteAppElements((ZJ => JJ.init({
                posthog: this._instance,
                callback(JJ) {
                  ZJ(), sJ(JJ)
                }
              })), !1);
              cJ && (ZJ.processEvent = cJ), eJ = !0
            } catch (ZJ) {
              bS.error(ES + JJ.id, ZJ), sJ(!1)
            }
            if (eJ && ZJ.loaded) try {
              cJ()
            } catch (cJ) {
              bS.error(`Error while processing buffered events PostHog app with config id ${JJ.id}`, cJ), ZJ.errored = !0
            }
          }
          _setupSiteApps() {
            const JJ = this.siteAppLoaders || [];
            for (const ZJ of JJ) this.apps[ZJ.id] = {
              id: ZJ.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const ZJ of JJ) this.setupSiteApp(ZJ)
          }
          _onCapturedEvent(JJ) {
            if (0 === Object.keys(this.apps).length) return;
            const ZJ = this.globalsForEvent(JJ);
            for (const cJ of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var JJ;
                return null === (JJ = cJ.processEvent) || void 0 === JJ ? void 0 : JJ.call(cJ, ZJ)
              }))
            } catch (ZJ) {
              bS.error(`Error while processing event ${JJ.event} for site app ${cJ.id}`, ZJ)
            }
          }
          onRemoteConfig(JJ) {
            var ZJ, cJ, eJ;
            if (null === (ZJ = this.siteAppLoaders) || void 0 === ZJ ? void 0 : ZJ.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (JJ => this._onCapturedEvent(JJ)))) : void bS.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (cJ = this._stopBuffering) || void 0 === cJ || cJ.call(this), !JJ.ok) return;
            const sJ = JJ.config;
            if (null === (eJ = sJ.siteApps) || void 0 === eJ ? void 0 : eJ.length)
              if (this.isEnabled)
                for (const {
                    id: PJ,
                    url: xJ
                  }
                  of sJ.siteApps) {
                  var nJ, WJ;
                  Pc[`__$$ph_site_app_${PJ}`] = this._instance, null === (nJ = Pc.__PosthogExtensions__) || void 0 === nJ || null === (WJ = nJ.loadSiteApp) || void 0 === WJ || WJ.call(nJ, this._instance, xJ, (JJ => {
                    if (JJ) return bS.error(ES + PJ, JJ)
                  }))
                } else bS.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      KR = {
        tracingHeaders: class {
          constructor(JJ) {
            this._instance = JJ, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const JJ = this._syncHostnamesForPatch();
              var ZJ, cJ;
              JJ ? (Ac(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (ZJ = Pc.__PosthogExtensions__) || void 0 === ZJ || null === (ZJ = ZJ.tracingHeadersPatchFns) || void 0 === ZJ ? void 0 : ZJ._patchXHR(JJ, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), Ac(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (cJ = Pc.__PosthogExtensions__) || void 0 === cJ || null === (cJ = cJ.tracingHeadersPatchFns) || void 0 === cJ ? void 0 : cJ._patchFetch(JJ, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(JJ) {
            var ZJ, cJ, eJ;
            (null === (ZJ = Pc.__PosthogExtensions__) || void 0 === ZJ ? void 0 : ZJ.tracingHeadersPatchFns) ? JJ(): null === (cJ = Pc.__PosthogExtensions__) || void 0 === cJ || null === (eJ = cJ.loadExternalDependency) || void 0 === eJ || eJ.call(cJ, this._instance, "tracing-headers", (ZJ => {
              if (ZJ) return FS.error("failed to load script", ZJ);
              JJ()
            }))
          }
          _getConfiguredHostnames() {
            var JJ, ZJ;
            return null !== (JJ = null !== (ZJ = this._instance.config.tracing_headers) && void 0 !== ZJ ? ZJ : this._instance.config.addTracingHeaders) && void 0 !== JJ ? JJ : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const JJ = this._getConfiguredHostnames();
            return jc(JJ) ? (jc(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...JJ) : this._hostnamesForPatch = [...JJ], JJ.length > 0 ? this._hostnamesForPatch : void 0) : (jc(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = JJ || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var JJ, ZJ;
            null === (JJ = this._restoreXHRPatch) || void 0 === JJ || JJ.call(this), null === (ZJ = this._restoreFetchPatch) || void 0 === ZJ || ZJ.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      lR = Is({
        surveys: class extends zS {
          constructor(JJ) {
            var ZJ;
            super(new MS(JJ), (ZJ = JJ, {
              get projectToken() {
                return ZJ.config.token
              },
              kv: new dS(ZJ)
            })), this._instance = JJ
          }
          _sendSurveysRequest(JJ, ZJ) {
            const cJ = ZJ.query ? zi(JJ, ZJ.query) : JJ;
            return new Promise((JJ => {
              var eJ;
              this._instance._send_request({
                method: ZJ.method,
                url: this._instance.requestRouter.endpointFor(null !== (eJ = ZJ.target) && void 0 !== eJ ? eJ : "api", cJ),
                data: ZJ.body,
                headers: ZJ.headers,
                timeout: ZJ.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: ZJ.transport,
                compression: ZJ.compression,
                timestampMode: ZJ.sentAt,
                callback: JJ
              })
            }))
          }
        }
      }, kR),
      NR = {
        toolbar: class {
          constructor(JJ) {
            this.instance = JJ
          }
          _setToolbarState(JJ) {
            Pc.ph_toolbar_state = JJ
          }
          _getToolbarState() {
            var JJ;
            return null !== (JJ = Pc.ph_toolbar_state) && void 0 !== JJ ? JJ : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var eJ, sJ;
            if (JP(this.instance.config)) return !1;
            if (!XZ || !oZ) return !1;
            JJ = null !== (eJ = JJ) && void 0 !== eJ ? eJ : XZ.location, cJ = null !== (sJ = cJ) && void 0 !== sJ ? sJ : XZ.history;
            try {
              if (!ZJ) {
                try {
                  XZ.localStorage.setItem("test", "test"), XZ.localStorage.removeItem("test")
                } catch (JJ) {
                  return !1
                }
                ZJ = null == XZ ? void 0 : XZ.localStorage
              }
              const eJ = YS || Bx(JJ.hash, "__posthog") || Bx(JJ.hash, "state");
              let sJ;
              const nJ = eJ ? Ss((() => JSON.parse(atob(decodeURIComponent(eJ))))) || Ss((() => JSON.parse(decodeURIComponent(eJ)))) : null;
              return nJ && "ph_authorize" === nJ.action ? (sJ = nJ, sJ.source = "url", sJ && Object.keys(sJ).length > 0 && (nJ.desiredHash ? JJ.hash = nJ.desiredHash : cJ ? cJ.replaceState(cJ.state, "", JJ.pathname + JJ.search) : JJ.hash = "")) : (sJ = JSON.parse(ZJ.getItem(uS) || "{}"), sJ.source = "localstorage", delete sJ.userIntent), !(!sJ.token || this.instance.config.token !== sJ.token || (this.loadToolbar(sJ), 0))
            } catch (JJ) {
              return !1
            }
          }
          _callLoadToolbar(JJ) {
            const ZJ = Pc.ph_load_toolbar || Pc.ph_load_editor;
            !ac(ZJ) && Ic(ZJ) ? ZJ(JJ, this.instance) : OS.warn("No toolbar load function found")
          }
          loadToolbar(JJ) {
            const ZJ = !!(null == oZ ? void 0 : oZ.getElementById("__POSTHOG_TOOLBAR__"));
            if (!XZ || ZJ) return !1;
            const cJ = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              eJ = Is(Is({
                token: this.instance.config.token
              }, JJ), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, cJ ? {
                instrument: !1
              } : {});
            if (XZ.localStorage.setItem(uS, JSON.stringify(Is(Is({}, eJ), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(eJ);
            else if (0 === this._getToolbarState()) {
              var sJ, nJ;
              this._setToolbarState(1), null === (sJ = Pc.__PosthogExtensions__) || void 0 === sJ || null === (nJ = sJ.loadExternalDependency) || void 0 === nJ || nJ.call(sJ, this.instance, "toolbar", (JJ => {
                if (JJ) return OS.error("[Toolbar] Failed to load", JJ), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(eJ)
              })), oW(XZ, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(eJ)
              }))
            }
            return !0
          }
          _loadEditor(JJ) {
            return this.loadToolbar(JJ)
          }
          maybeLoadEditor() {
            let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(JJ, ZJ, cJ)
          }
        }
      },
      yR = Is({
        experiments: class JJ {
          get _config() {
            return this._instance.config
          }
          constructor(ZJ) {
            var cJ = this;
            this._instance = ZJ, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let ZJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              cJ.getWebExperiments((ZJ => {
                JJ._logInfo("retrieved web experiments from the server"), cJ._flagToExperiments = new Map, ZJ.forEach((ZJ => {
                  if (ZJ.feature_flag_key) {
                    var eJ;
                    cJ._flagToExperiments && (JJ._logInfo("setting flag key ", ZJ.feature_flag_key, " to web experiment ", ZJ), null === (eJ = cJ._flagToExperiments) || void 0 === eJ || eJ.set(ZJ.feature_flag_key, ZJ));
                    const sJ = cJ._instance.getFeatureFlag(ZJ.feature_flag_key);
                    bc(sJ) && ZJ.variants[sJ] && cJ._applyTransforms(ZJ.name, sJ, ZJ.variants[sJ].transforms)
                  } else if (ZJ.variants)
                    for (const sJ in ZJ.variants) {
                      const eJ = ZJ.variants[sJ];
                      JJ._matchesTestVariant(eJ, cJ._instance) && cJ._applyTransforms(ZJ.name, sJ, eJ.transforms)
                    }
                }))
              }), ZJ)
            }, this._instance.onFeatureFlags((JJ => {
              this.onFeatureFlags(JJ)
            }))
          }
          initialize() {}
          onFeatureFlags(ZJ) {
            if (this._is_bot()) JJ._logInfo(sR);
            else if (!this._config.disable_web_experiments) {
              if (ac(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              JJ._logInfo("applying feature flags", ZJ), ZJ.forEach((JJ => {
                var ZJ;
                if (this._flagToExperiments && (null === (ZJ = this._flagToExperiments) || void 0 === ZJ ? void 0 : ZJ.has(JJ))) {
                  var cJ;
                  const ZJ = this._instance.getFeatureFlag(JJ),
                    eJ = null === (cJ = this._flagToExperiments) || void 0 === cJ ? void 0 : cJ.get(JJ);
                  ZJ && (null == eJ ? void 0 : eJ.variants[ZJ]) && this._applyTransforms(eJ.name, ZJ, eJ.variants[ZJ].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const ZJ = JJ.getWindowLocation();
            if (null == ZJ ? void 0 : ZJ.search) {
              const cJ = yx(null == ZJ ? void 0 : ZJ.search, "__experiment_id"),
                eJ = yx(null == ZJ ? void 0 : ZJ.search, "__experiment_variant");
              cJ && eJ && (JJ._logInfo(`previewing web experiments ${cJ} && ${eJ}`), this.getWebExperiments((JJ => {
                this._showPreviewWebExperiment(parseInt(cJ), eJ, JJ)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(JJ, ZJ, cJ) {
            if (this._config.disable_web_experiments && !cJ) return JJ([]);
            const eJ = this._instance.get_property("$web_experiments");
            if (eJ && !ZJ) return JJ(eJ);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: ZJ => JJ(200 === ZJ.statusCode && ZJ.json && ZJ.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(ZJ, cJ, eJ) {
            const sJ = eJ.filter((JJ => JJ.id === ZJ));
            sJ && sJ.length > 0 && (JJ._logInfo(`Previewing web experiment [${sJ[0].name}] with variant [${cJ}]`), this._applyTransforms(sJ[0].name, cJ, sJ[0].variants[cJ].transforms))
          }
          static _matchesTestVariant(ZJ, cJ) {
            return !ac(ZJ.conditions) && JJ._matchUrlConditions(ZJ, cJ) && JJ._matchUTMConditions(ZJ)
          }
          static _matchUrlConditions(ZJ, cJ) {
            var eJ;
            if (ac(ZJ.conditions) || ac(null === (eJ = ZJ.conditions) || void 0 === eJ ? void 0 : eJ.url)) return !0;
            const sJ = JJ.getWindowLocation();
            if (sJ) {
              var nJ, WJ, PJ;
              const JJ = QP(cJ, sJ.href);
              return !(null === (nJ = ZJ.conditions) || void 0 === nJ ? void 0 : nJ.url) || nR[null !== (WJ = null === (PJ = ZJ.conditions) || void 0 === PJ ? void 0 : PJ.urlMatchType) && void 0 !== WJ ? WJ : "icontains"](ZJ.conditions.url, JJ)
            }
            return !1
          }
          static getWindowLocation() {
            return null == XZ ? void 0 : XZ.location
          }
          static _matchUTMConditions(JJ) {
            var ZJ;
            if (ac(JJ.conditions) || ac(null === (ZJ = JJ.conditions) || void 0 === ZJ ? void 0 : ZJ.utm)) return !0;
            const cJ = Ux();
            if (cJ.utm_source) {
              var eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ;
              const ZJ = !(null === (eJ = JJ.conditions) || void 0 === eJ || null === (eJ = eJ.utm) || void 0 === eJ ? void 0 : eJ.utm_campaign) || (null === (sJ = JJ.conditions) || void 0 === sJ || null === (sJ = sJ.utm) || void 0 === sJ ? void 0 : sJ.utm_campaign) == cJ.utm_campaign,
                hJ = !(null === (nJ = JJ.conditions) || void 0 === nJ || null === (nJ = nJ.utm) || void 0 === nJ ? void 0 : nJ.utm_source) || (null === (WJ = JJ.conditions) || void 0 === WJ || null === (WJ = WJ.utm) || void 0 === WJ ? void 0 : WJ.utm_source) == cJ.utm_source,
                SJ = !(null === (PJ = JJ.conditions) || void 0 === PJ || null === (PJ = PJ.utm) || void 0 === PJ ? void 0 : PJ.utm_medium) || (null === (xJ = JJ.conditions) || void 0 === xJ || null === (xJ = xJ.utm) || void 0 === xJ ? void 0 : xJ.utm_medium) == cJ.utm_medium,
                RJ = !(null === (FJ = JJ.conditions) || void 0 === FJ || null === (FJ = FJ.utm) || void 0 === FJ ? void 0 : FJ.utm_term) || (null === (iJ = JJ.conditions) || void 0 === iJ || null === (iJ = iJ.utm) || void 0 === iJ ? void 0 : iJ.utm_term) == cJ.utm_term;
              return ZJ && SJ && RJ && hJ
            }
            return !1
          }
          static _logInfo(JJ) {
            for (var ZJ = arguments.length, cJ = new Array(ZJ > 1 ? ZJ - 1 : 0), eJ = 1; eJ < ZJ; eJ++) cJ[eJ - 1] = arguments[eJ];
            lW.info(`[WebExperiments] ${JJ}`, cJ)
          }
          _applyTransforms(ZJ, cJ, eJ) {
            this._is_bot() ? JJ._logInfo(sR) : "control" !== cJ ? eJ.forEach((eJ => {
              if (eJ.selector) {
                var sJ;
                JJ._logInfo(`applying transform of variant ${cJ} for experiment ${ZJ} `, eJ);
                const nJ = null === (sJ = document) || void 0 === sJ ? void 0 : sJ.querySelectorAll(eJ.selector);
                null == nJ || nJ.forEach((JJ => {
                  const ZJ = JJ;
                  eJ.html && (ZJ.innerHTML = eJ.html), eJ.css && ZJ.setAttribute("style", eJ.css)
                }))
              }
            })) : JJ._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return TZ && this._instance ? ch(TZ, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, kR),
      DR = {
        conversations: class {
          constructor(JJ) {
            this._instance = JJ, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(JJ) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = JJ.ok, !JJ.ok) return;
            const ZJ = JJ.config.conversations;
            ac(ZJ) || (Qc(ZJ) ? this._isConversationsEnabled = ZJ : (this._isConversationsEnabled = ZJ.enabled, this._remoteConfig = ZJ), this.loadIfEnabled())
          }
          reset() {
            var JJ;
            null === (JJ = this._conversationsManager) || void 0 === JJ || JJ.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (JP(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const JJ = null == Pc ? void 0 : Pc.__PosthogExtensions__;
            if (JJ && !Ac(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const ZJ = JJ.initConversations;
                  if (ZJ) return this._completeInitialization(ZJ), void(this._isInitializing = !1);
                  const cJ = JJ.loadExternalDependency;
                  if (!cJ) return void this._handleLoadError(KZ);
                  cJ(this._instance, "conversations", (ZJ => {
                    ZJ || !JJ.initConversations ? this._handleLoadError("Could not load conversations script", ZJ) : this._completeInitialization(JJ.initConversations), this._isInitializing = !1
                  }))
                } catch (JJ) {
                  this._handleLoadError("Error initializing conversations", JJ), this._isInitializing = !1
                }
              } else WR.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(JJ) {
            if (this._remoteConfig) try {
              this._conversationsManager = JJ(this._remoteConfig, this._instance), this._loadFailed = !1, WR.info("Conversations loaded successfully")
            } catch (JJ) {
              this._handleLoadError("Error completing conversations initialization", JJ)
            } else WR.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(JJ, ZJ) {
            WR.error(JJ, ZJ), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : WR.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !Hc(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : JP(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : Ac(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? ac(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == Pc ? void 0 : Pc.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var JJ, ZJ;
            return null !== (JJ = null === (ZJ = this._conversationsManager) || void 0 === ZJ ? void 0 : ZJ.isVisible()) && void 0 !== JJ && JJ
          }
          sendMessage(JJ, ZJ, cJ) {
            var eJ = this;
            return yc((function*() {
              return eJ._conversationsManager ? eJ._conversationsManager.sendMessage(JJ, ZJ, cJ) : (WR.warn(PR), null)
            }))()
          }
          getMessages(JJ, ZJ) {
            var cJ = this;
            return yc((function*() {
              return cJ._conversationsManager ? cJ._conversationsManager.getMessages(JJ, ZJ) : (WR.warn(PR), null)
            }))()
          }
          markAsRead(JJ) {
            var ZJ = this;
            return yc((function*() {
              return ZJ._conversationsManager ? ZJ._conversationsManager.markAsRead(JJ) : (WR.warn(PR), null)
            }))()
          }
          getTickets(JJ) {
            var ZJ = this;
            return yc((function*() {
              return ZJ._conversationsManager ? ZJ._conversationsManager.getTickets(JJ) : (WR.warn(PR), null)
            }))()
          }
          requestRestoreLink(JJ) {
            var ZJ = this;
            return yc((function*() {
              return ZJ._conversationsManager ? ZJ._conversationsManager.requestRestoreLink(JJ) : (WR.warn(PR), null)
            }))()
          }
          restoreFromToken(JJ) {
            var ZJ = this;
            return yc((function*() {
              return ZJ._conversationsManager ? ZJ._conversationsManager.restoreFromToken(JJ) : (WR.warn(PR), null)
            }))()
          }
          restoreFromUrlToken() {
            var JJ = this;
            return yc((function*() {
              return JJ._conversationsManager ? JJ._conversationsManager.restoreFromUrlToken() : (WR.warn(PR), null)
            }))()
          }
          getCurrentTicketId() {
            var JJ, ZJ;
            return null !== (JJ = null === (ZJ = this._conversationsManager) || void 0 === ZJ ? void 0 : ZJ.getCurrentTicketId()) && void 0 !== JJ ? JJ : null
          }
          getWidgetSessionId() {
            var JJ, ZJ;
            return null !== (JJ = null === (ZJ = this._conversationsManager) || void 0 === ZJ ? void 0 : ZJ.getWidgetSessionId()) && void 0 !== JJ ? JJ : null
          }
          _onIdentityChanged() {
            var JJ;
            null === (JJ = this._conversationsManager) || void 0 === JJ || JJ.setIdentity()
          }
          _onIdentityCleared() {
            var JJ;
            null === (JJ = this._conversationsManager) || void 0 === JJ || JJ.clearIdentity()
          }
        }
      },
      BR = {
        logs: class extends tR {
          constructor(JJ) {
            super({
              get() {
                var ZJ;
                return null == JJ || null === (ZJ = JJ.config) || void 0 === ZJ ? void 0 : ZJ.logs
              },
              captureHintKey: NJ,
              get remoteConfigWillArrive() {
                var ZJ, cJ;
                return !(null === (ZJ = JJ._shouldDisableFlags) || void 0 === ZJ ? void 0 : ZJ.call(JJ)) || !!(null === (cJ = Pc._POSTHOG_REMOTE_CONFIG) || void 0 === cJ || null === (cJ = cJ[JJ.config.token]) || void 0 === cJ ? void 0 : cJ.config)
              }
            }, (() => function(JJ) {
              var ZJ;
              const cJ = {};
              if (cJ.distinctId = JJ.get_distinct_id(), JJ.sessionManager) {
                const {
                  sessionId: ZJ,
                  windowId: eJ,
                  sessionStartTimestamp: sJ,
                  lastActivityTimestamp: nJ
                } = JJ.sessionManager.checkAndGetSessionAndWindowId(!0);
                cJ.sessionId = ZJ, cJ.windowId = eJ, ac(sJ) || (cJ.sessionStartTimestamp = sJ), ac(nJ) || (cJ.lastActivityTimestamp = nJ)
              }
              if ((null == Pc || null === (ZJ = Pc.location) || void 0 === ZJ ? void 0 : ZJ.href) && (cJ.currentUrl = JJ.config.disable_capture_url_hashes ? hs(Pc.location.href) : Pc.location.href), JJ.featureFlags) {
                const ZJ = JJ.featureFlags.getFlags();
                ZJ && ZJ.length > 0 && (cJ.activeFeatureFlags = ZJ)
              }
              return cJ
            }(JJ))), this._instance = JJ, this.name = Eh, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const JJ = NW("[logs]"),
              ZJ = null == Pc ? void 0 : Pc.__PosthogExtensions__;
            if (!ZJ) return void JJ.error("PostHog Extensions not found.");
            const cJ = ZJ.loadExternalDependency;
            if (cJ) return JJ => {
              cJ(this._instance, "logs", (cJ => {
                const eJ = ZJ.logs;
                JJ(cJ, (null == eJ ? void 0 : eJ.initializeLogs) ? {
                  initialize: JJ => eJ.initializeLogs(JJ),
                  replay(JJ, ZJ) {
                    var cJ;
                    return null === (cJ = eJ.replayConsoleBuffer) || void 0 === cJ ? void 0 : cJ.call(eJ, JJ, ZJ)
                  }
                } : void 0)
              }))
            };
            JJ.error(KZ)
          }
        }
      },
      rR = {
        metrics: class {
          constructor(JJ) {
            this._instance = JJ, this._logger = NW("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var JJ;
            if (this._disposed) return;
            const ZJ = !!(null === (JJ = this._instance.config.metrics) || void 0 === JJ ? void 0 : JJ.network);
            ZJ && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (JJ => {
              let ZJ = !0;
              const cJ = () => ZJ ? (JJ => {
                  var ZJ;
                  const cJ = null === (ZJ = JJ.config.metrics) || void 0 === ZJ ? void 0 : ZJ.network;
                  return !0 === cJ ? {} : cJ || void 0
                })(JJ) : void 0,
                eJ = AR(JJ, cJ),
                sJ = bR(JJ, cJ);
              return () => {
                ZJ = !1, eJ(), sJ()
              }
            })(this._instance) : !ZJ && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var JJ;
            const ZJ = null === (JJ = this._instance) || void 0 === JJ || null === (JJ = JJ.config) || void 0 === JJ ? void 0 : JJ.metrics;
            var cJ;
            return this._core && this._resolvedFrom === ZJ || (null === (cJ = this._core) || void 0 === cJ || cJ.reset(), this._resolvedFrom = ZJ, this._core = new OW(this._createHost(), function(JJ) {
              var ZJ, cJ, eJ, sJ, nJ;
              const WJ = null == JJ ? void 0 : JJ.resourceAttributes;
              return {
                serviceName: null !== (ZJ = null == WJ ? void 0 : WJ["service.name"]) && void 0 !== ZJ ? ZJ : null == JJ ? void 0 : JJ.serviceName,
                serviceVersion: null !== (cJ = null == WJ ? void 0 : WJ["service.version"]) && void 0 !== cJ ? cJ : null == JJ ? void 0 : JJ.serviceVersion,
                environment: null !== (eJ = null == WJ ? void 0 : WJ["deployment.environment"]) && void 0 !== eJ ? eJ : null == JJ ? void 0 : JJ.environment,
                resourceAttributes: WJ,
                beforeSend: null == JJ ? void 0 : JJ.beforeSend,
                flushIntervalMs: null !== (sJ = null == JJ ? void 0 : JJ.flushIntervalMs) && void 0 !== sJ ? sJ : 1e4,
                maxSeriesPerFlush: null !== (nJ = null == JJ ? void 0 : JJ.maxSeriesPerFlush) && void 0 !== nJ ? nJ : 1e3
              }
            }(ZJ), this._logger)), this._core
          }
          count(JJ) {
            let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              cJ = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(JJ, ZJ, cJ)
          }
          gauge(JJ, ZJ, cJ) {
            this._getCore().gauge(JJ, ZJ, cJ)
          }
          histogram(JJ, ZJ, cJ) {
            this._getCore().histogram(JJ, ZJ, cJ)
          }
          flush(JJ) {
            if (!this._core) return Promise.resolve();
            if (JJ) {
              const ZJ = this._core.drainWindow();
              return ZJ && this._sendMetricsBatch(ZJ, JJ), Promise.resolve()
            }
            return this._core.flush().catch((JJ => this._logger.error("PostHog metrics flush failed:", JJ)))
          }
          reset() {
            var JJ;
            null === (JJ = this._core) || void 0 === JJ || JJ.reset()
          }
          dispose() {
            var JJ, ZJ;
            this._disposed = !0, null === (JJ = this._stopNetworkMetrics) || void 0 === JJ || JJ.call(this), this._stopNetworkMetrics = void 0, null === (ZJ = this._core) || void 0 === ZJ || ZJ.reset()
          }
          _createHost() {
            const JJ = this._instance,
              ZJ = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !JJ.is_capturing()
              },
              _sendMetricsBatch: JJ => ZJ._sendMetricsBatch(JJ),
              getLibraryId: () => nJ.LIB_NAME,
              getLibraryVersion: () => nJ.LIB_VERSION
            }
          }
          _sendMetricsBatch(JJ, ZJ) {
            return new Promise((cJ => {
              let eJ = !1;
              const sJ = JJ => {
                  eJ || (eJ = !0, clearTimeout(nJ), cJ(JJ))
                },
                nJ = setTimeout((() => sJ({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(Is(Is({
                method: "POST",
                url: this._metricsUrl(),
                data: JJ,
                compression: "best-available",
                batchKey: "metrics"
              }, ZJ && {
                transport: ZJ
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(JJ) {
                  const ZJ = JJ.statusCode;
                  if (ZJ >= 200 && 300 > ZJ) sJ({
                    kind: "ok"
                  });
                  else if (413 === ZJ) sJ({
                    kind: "too-large"
                  });
                  else if (0 !== ZJ && 408 !== ZJ && 429 !== ZJ && 500 > ZJ) sJ({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${ZJ}`)
                  });
                  else {
                    var cJ;
                    sJ({
                      kind: "retry-later",
                      error: null !== (cJ = JJ.error) && void 0 !== cJ ? cJ : new Error(`metrics request failed with status ${ZJ}`)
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
      mR = {
        webMCP: class {
          constructor(JJ) {
            this._instance = JJ, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const JJ = null == oZ ? void 0 : oZ.modelContext;
            if (!JJ || !Ic(JJ.registerTool)) return;
            const ZJ = ER.get(JJ);
            if (ZJ) return ZJ.instances.add(this._instance), void(this._isPatched = !0);
            const cJ = {
                instances: new Set([this._instance])
              },
              eJ = JJ.registerTool,
              sJ = this;
            xS(JJ, "registerTool", (JJ => {
              const ZJ = JJ;
              return function(JJ) {
                let eJ = JJ;
                for (var nJ = arguments.length, WJ = new Array(nJ > 1 ? nJ - 1 : 0), PJ = 1; PJ < nJ; PJ++) WJ[PJ - 1] = arguments[PJ];
                try {
                  eJ = sJ._wrapTool(JJ, cJ)
                } catch (cJ) {
                  return ZJ.call(this, JJ, ...WJ)
                }
                return ZJ.call(this, eJ, ...WJ)
              }
            })), JJ.registerTool !== eJ && (ER.set(JJ, cJ), this._isPatched = !0)
          }
          _wrapTool(JJ, ZJ) {
            if (!JJ || !Ic(JJ.execute)) return JJ;
            const cJ = JJ.execute,
              eJ = this,
              {
                tool: sJ,
                injected: nJ
              } = function(JJ, ZJ) {
                const cJ = {
                    intent: !1,
                    model: !1
                  },
                  eJ = JJ.inputSchema;
                if (! function(JJ) {
                    return !!Ac(JJ) || wc(JJ) && Object.keys(JJ).every((JJ => HR.has(JJ) || JJ.startsWith("x-"))) && !0 !== JJ.additionalProperties && !wc(JJ.additionalProperties) && (!JJ.type || "object" === JJ.type) && (!JJ.properties || wc(JJ.properties)) && (!JJ.required || jc(JJ.required))
                  }(eJ)) return {
                  tool: QR(JJ),
                  injected: cJ
                };
                const sJ = (null == eJ ? void 0 : eJ.properties) || {},
                  nJ = JJ => zR(sJ, JJ) || jc(null == eJ ? void 0 : eJ.required) && eJ.required.includes(JJ);
                if (cJ.intent = ZJ.intent && !nJ("context"), cJ.model = ZJ.model && !nJ("llm_model"), !cJ.intent && !cJ.model) return {
                  tool: QR(JJ),
                  injected: cJ
                };
                const WJ = Is({}, sJ),
                  PJ = jc(null == eJ ? void 0 : eJ.required) ? [...eJ.required] : [];
                return cJ.intent && (WJ.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, PJ.includes("context") || PJ.push("context")), cJ.model && (WJ.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, PJ.includes("llm_model") || PJ.push("llm_model")), {
                  tool: QR(JJ, Is(Is({}, eJ), {}, {
                    type: (null == eJ ? void 0 : eJ.type) || "object",
                    properties: WJ,
                    required: PJ
                  })),
                  injected: cJ
                }
              }(JJ, function(JJ) {
                const ZJ = {
                  intent: !1,
                  model: !1
                };
                for (const cJ of JJ.instances) {
                  const JJ = vR(cJ.config.capture_webmcp);
                  ZJ.intent || (ZJ.intent = !0 === (null == JJ ? void 0 : JJ.intent)), ZJ.model || (ZJ.model = !0 === (null == JJ ? void 0 : JJ.model))
                }
                return ZJ
              }(ZJ));
            return Object.defineProperty(sJ, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var WJ = arguments.length, PJ = new Array(WJ), xJ = 0; xJ < WJ; xJ++) PJ[xJ] = arguments[xJ];
                const FJ = new Date,
                  iJ = function(JJ, ZJ) {
                    if (!wc(JJ)) return {};
                    try {
                      const cJ = ZJ.intent ? VR(JJ.context, 2048, !0) : void 0,
                        eJ = ZJ.model ? VR(JJ.llm_model, 256) : void 0;
                      return Is(Is({}, cJ && "{}" !== cJ ? {
                        intent: cJ
                      } : {}), eJ && "unknown" !== eJ.toLowerCase() ? {
                        model: eJ
                      } : {})
                    } catch (JJ) {
                      return {}
                    }
                  }(PJ[0], nJ),
                  hJ = function(JJ, ZJ) {
                    const cJ = JJ[0];
                    if (!wc(cJ)) return JJ;
                    try {
                      const eJ = ZJ.intent && zR(cJ, "context"),
                        sJ = ZJ.model && zR(cJ, "llm_model");
                      if (!eJ && !sJ) return JJ;
                      const nJ = Is({}, cJ);
                      return eJ && delete nJ.context, sJ && delete nJ.llm_model, [nJ, ...JJ.slice(1)]
                    } catch (ZJ) {
                      return JJ
                    }
                  }(PJ, nJ);
                let SJ;
                try {
                  SJ = cJ.apply(this === sJ ? JJ : this, hJ)
                } catch (JJ) {
                  throw eJ._captureToolCall(ZJ, sJ, FJ, !0, iJ), JJ
                }
                return (RJ = SJ) && "function" == typeof RJ.then ? Promise.resolve(SJ).then((JJ => (eJ._captureToolCall(ZJ, sJ, FJ, GR(JJ), iJ), JJ)), (JJ => {
                  throw eJ._captureToolCall(ZJ, sJ, FJ, !0, iJ), JJ
                })) : (eJ._captureToolCall(ZJ, sJ, FJ, GR(SJ), iJ), SJ);
                var RJ
              }
            }), sJ
          }
          _captureToolCall(JJ, ZJ, cJ, eJ, sJ) {
            const nJ = Date.now() - cJ.getTime();
            for (const WJ of JJ.instances) {
              const PJ = vR(WJ.config.capture_webmcp);
              if (PJ) try {
                WJ.capture("$mcp_tool_call", Is(Is({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: ZJ.name,
                  $mcp_resource_name: ZJ.name,
                  $mcp_tool_description: ZJ.description,
                  $mcp_server_name: null == Jc ? void 0 : Jc.hostname,
                  $mcp_duration_ms: nJ,
                  $mcp_is_error: eJ
                }, PJ.intent && sJ.intent ? {
                  $mcp_intent: sJ.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), PJ.model && sJ.model ? {
                  $mcp_llm_model: sJ.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: cJ
                })
              } catch (JJ) {
                continue
              }
            }
          }
        }
      };
    Uh.__defaultExtensionClasses = Is({}, Is(Is(Is(Is(Is(Is(Is(Is(Is(Is(Is(Is(Is(Is({}, kR), dR), MR), YR), uR), OR), lR), KR), NR), yR), DR), BR), rR), mR));
    const fR = function() {
      nJ.SDK_DIST_CHANNEL = "npm";
      const JJ = zh[Dh] = new Uh;
      return function() {
        function JJ() {
          JJ.done || (JJ.done = !0, yi = !1, DW(zh, (function(JJ) {
            JJ._dom_loaded()
          })))
        }(null == oZ ? void 0 : oZ.addEventListener) ? "complete" === oZ.readyState ? JJ() : oW(oZ, "DOMContentLoaded", JJ, {
          capture: !1
        }): XZ && lW.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), JJ
    }()
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);