export const id = 338;
export const ids = [338];
export const modules = {
  42934: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => tw,
      i: () => sl
    });
    const nU = "0.9.4",
      FU = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: nU
      };
    var OU = FU;
    const pU = "$early_access_features",
      KU = "$active_feature_flags",
      TU = "$feature_flag_details",
      wU = "$feature_flag_errors",
      qU = "$feature_flag_evaluated_at",
      uU = "$feature_flag_request_id",
      AU = "$minimal_flag_called_events",
      lU = "$enabled_feature_flags",
      JU = "$stored_group_properties",
      WU = "$stored_person_properties",
      aU = "$flag_call_reported",
      zU = "$flag_call_reported_session_id",
      fU = "$feature_flag_payloads",
      tU = "$override_feature_flags",
      HU = "$override_feature_flag_payloads",
      DU = "visibilitychange",
      RU = "$people_distinct_id",
      LU = "distinct_id",
      SU = "$device_id",
      cU = "$device_model",
      NU = "__alias",
      XU = "__cmpns",
      oU = "$fbc",
      EU = "$fbc_persistence",
      BU = "$fbp",
      ZU = "$fbp_persistence",
      rU = "__timers",
      YU = "$autocapture_disabled_server_side",
      IU = "$heatmaps_enabled_server_side",
      GU = "$exception_capture_enabled_server_side",
      hU = "$error_tracking_suppression_rules",
      VU = "$error_tracking_capture_extension_exceptions",
      yU = "$web_vitals_enabled_server_side",
      iU = "$dead_clicks_enabled_server_side",
      gU = "$product_tours_enabled_server_side",
      QU = "$logs_capture_enabled_server_side",
      CU = "$web_vitals_allowed_metrics",
      mU = "$session_recording_remote_config",
      kU = "$session_recording_enabled_server_side",
      sU = "$replay_sample_rate",
      bU = "$replay_override_sampling",
      MU = "$replay_override_linked_flag",
      xU = "$replay_override_url_trigger",
      vU = "$replay_override_event_trigger",
      PU = "$sesid",
      dU = "$session_is_sampled",
      Uj = "$session_past_minimum_duration",
      jj = "$session_recording_url_trigger_activated_session",
      ej = "$session_recording_event_trigger_activated_session",
      nj = "$debug_first_full_snapshot_timestamp",
      Fj = "$sess_rec_flush_size",
      Oj = "$groups",
      pj = "$surveys",
      Kj = "$surveys_loaded_at",
      Tj = "$surveys_activated",
      wj = "$surveys_activated_session",
      qj = "$surveys_activated_timestamps",
      uj = "ph_product_tours",
      Aj = "$product_tours_activated",
      lj = "$product_tours_activated_session",
      Jj = "$conversations_widget_session_id",
      Wj = "$conversations_ticket_id",
      aj = "$conversations_widget_state",
      zj = "$conversations_user_traits",
      fj = "$user_state",
      tj = "$client_session_props",
      Hj = "$capture_rate_limit",
      Dj = "$initial_campaign_params",
      Rj = "$initial_referrer_info",
      Lj = "$initial_person_info",
      Sj = "$epp",
      cj = "$posthog_cookieless",
      Nj = "$cookieless_mode",
      Xj = "$sdk_debug_extensions_init_method",
      oj = "$sdk_debug_extensions_init_time_ms",
      Ej = "$sdk_debug_recording_script_not_loaded",
      Bj = "$sdk_debug_replay_stale_config",
      Zj = "$sdk_debug_replay_event_trigger_status",
      rj = "$sdk_debug_replay_linked_flag_trigger_status",
      Yj = "$sdk_debug_replay_matched_recording_trigger_groups",
      Ij = "$sdk_debug_replay_pending_trigger_conditions",
      Gj = "$sdk_debug_replay_remote_trigger_matching_config",
      hj = "$sdk_debug_replay_trigger_groups_count",
      Vj = "$sdk_debug_replay_url_trigger_status",
      yj = "$session_recording_start_reason",
      ij = "PostHog loadExternalDependency extension not found.",
      gj = "anonymous",
      Qj = "identified",
      Cj = "identified_only",
      mj = "beforeunload",
      kj = "$pageview",
      sj = "$pageleave",
      bj = "$identify",
      Mj = "$groupidentify",
      xj = "u" > typeof window ? window : void 0,
      vj = "u" > typeof globalThis ? globalThis : xj,
      Pj = null == vj ? void 0 : vj.navigator,
      dj = null == vj ? void 0 : vj.document,
      Ue = null == vj ? void 0 : vj.location,
      je = null == vj ? void 0 : vj.fetch,
      ee = (null == vj ? void 0 : vj.XMLHttpRequest) && "withCredentials" in new vj.XMLHttpRequest ? vj.XMLHttpRequest : void 0,
      ne = null == vj ? void 0 : vj.AbortController,
      Fe = null == vj ? void 0 : vj.CompressionStream,
      Oe = null == Pj ? void 0 : Pj.userAgent,
      pe = "undefined" != typeof globalThis ? globalThis : xj;
    pe && "undefined" == typeof self && (pe.self = pe), pe && "undefined" == typeof File && (pe.File = function() {});
    const Ke = null != xj ? xj : {};
    var Te = function(UU) {
        return UU.AnonymousId = "anonymous_id", UU.DistinctId = "distinct_id", UU.Props = "props", UU.EnablePersonProcessing = "enable_person_processing", UU.PersonMode = "person_mode", UU.FeatureFlagDetails = "feature_flag_details", UU.FeatureFlags = "feature_flags", UU.FeatureFlagPayloads = "feature_flag_payloads", UU.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", UU.BootstrapFeatureFlags = "bootstrap_feature_flags", UU.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", UU.OverrideFeatureFlags = "override_feature_flags", UU.Queue = "queue", UU.AiQueue = "ai_queue", UU.AiCaptureQueue = "ai_capture_queue", UU.LogsQueue = "logs_queue", UU.OptedOut = "opted_out", UU.SessionId = "session_id", UU.SessionStartTimestamp = "session_start_timestamp", UU.SessionLastTimestamp = "session_timestamp", UU.PersonProperties = "person_properties", UU.GroupProperties = "group_properties", UU.InstalledAppBuild = "installed_app_build", UU.InstalledAppVersion = "installed_app_version", UU.SessionReplay = "session_replay", UU.PushRegistered = "push_registered", UU.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", UU.SurveyLastSeenDate = "survey_last_seen_date", UU.SurveysInProgress = "surveys_in_progress", UU.SurveysSeen = "surveys_seen", UU.Surveys = "surveys", UU.RemoteConfig = "remote_config", UU.FlagsEndpointWasHit = "flags_endpoint_was_hit", UU.DeviceId = "device_id", UU
      }({}),
      we = function(UU) {
        return UU.GZipJS = "gzip-js", UU.Base64 = "base64", UU
      }({});
    const qe = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      ue = ["token"];

    function Ae(UU, jU) {
      return -1 !== UU.indexOf(jU)
    }
    const le = function(UU) {
        return UU.trim()
      },
      Je = function(UU) {
        return UU.replace(/^\$/, "")
      };

    function We(UU) {
      var jU;
      const eU = [];
      return null !== (jU = JSON.stringify(UU, (function(UU, jU) {
        if ("bigint" == typeof jU) return jU.toString();
        if ("function" != typeof jU && "symbol" != typeof jU) {
          if (jU instanceof Error) return {
            name: jU.name,
            message: jU.message,
            stack: jU.stack
          };
          if (jU && "object" == typeof jU) {
            for (; eU.length > 0 && eU[eU.length - 1] !== this;) eU.pop();
            if (eU.includes(jU)) return "[Circular]";
            eU.push(jU)
          }
          return jU
        }
      }))) && void 0 !== jU ? jU : "null"
    }
    const ae = Object.prototype,
      ze = ae.hasOwnProperty,
      fe = ae.toString,
      te = Array.isArray || function(UU) {
        return "[object Array]" === fe.call(UU)
      },
      He = UU => "function" == typeof UU,
      De = UU => UU === Object(UU) && !te(UU),
      Re = UU => {
        if (De(UU)) {
          for (const jU in UU)
            if (ze.call(UU, jU)) return !1;
          return !0
        }
        return !1
      },
      Le = UU => void 0 === UU,
      Se = UU => "[object String]" == fe.call(UU),
      ce = UU => Se(UU) && 0 === UU.trim().length,
      Ne = UU => null === UU,
      Xe = UU => Le(UU) || Ne(UU),
      oe = UU => "[object Number]" == fe.call(UU) && UU == UU,
      Ee = UU => oe(UU) && UU > 0,
      Be = UU => "[object Boolean]" === fe.call(UU),
      Ze = UU => Ae(qe, UU),
      re = UU => Ae(ue, UU);

    function Ye(UU) {
      return null === UU || "object" != typeof UU
    }

    function Ie(UU, jU) {
      return {}.toString.call(UU) === `[object ${jU}]`
    }

    function Ge(UU) {
      switch ({}.toString.call(UU)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return Ve(UU, Error)
      }
    }

    function he(UU) {
      return "u" > typeof Event && Ve(UU, Event)
    }

    function Ve(UU, jU) {
      try {
        return UU instanceof jU
      } catch (UU) {
        return !1
      }
    }
    const ye = [!0, "true", 1, "1", "yes"],
      ie = UU => Ae(ye, UU),
      ge = [!1, "false", 0, "0", "no"];

    function Qe(UU, jU, eU, nU, FU, OU, pU) {
      try {
        var KU = UU[OU](pU),
          TU = KU.value
      } catch (UU) {
        return void eU(UU)
      }
      KU.done ? jU(TU) : Promise.resolve(TU).then(nU, FU)
    }

    function Ce(UU) {
      return function() {
        var jU = this,
          eU = arguments;
        return new Promise((function(nU, FU) {
          var OU = UU.apply(jU, eU);

          function pU(UU) {
            Qe(OU, nU, FU, pU, KU, "next", UU)
          }

          function KU(UU) {
            Qe(OU, nU, FU, pU, KU, "throw", UU)
          }
          pU(void 0)
        }))
      }
    }
    const me = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      ke = new Map,
      se = function(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!UU) return !1;
        const eU = function(UU, jU) {
            let eU = "";
            for (let nU = 0; jU.length > nU; nU++) {
              const UU = jU[nU];
              eU += UU.length + ":" + UU
            }
            return UU.length + ":" + UU + "|" + jU.length + ":" + eU
          }(UU, jU),
          nU = ke.get(eU);
        if (void 0 !== nU) return nU;
        const FU = UU.toLowerCase(),
          OU = me.concat(jU).some((UU => -1 !== FU.indexOf(UU.toLowerCase())));
        return 256 > ke.size || ke.clear(), ke.set(eU, OU), OU
      };

    function be(UU, jU, eU, nU, FU) {
      return jU > eU && (nU.warn("min cannot be greater than max."), jU = eU), oe(UU) ? UU > eU ? (nU.warn(" cannot be  greater than max: " + eU + ". Using max value instead."), eU) : jU > UU ? (nU.warn(" cannot be less than min: " + jU + ". Using min value instead."), jU) : UU : (nU.warn(" must be a number. using max or fallback. max: " + eU + ", fallback: " + FU), be(null != FU ? FU : eU, jU, eU, nU))
    }
    var Me = class {
      constructor(UU) {
        this._buckets = {}, this._onBucketRateLimited = UU._onBucketRateLimited, this._bucketSize = be(UU.bucketSize, 0, 100, UU._logger), this._refillRate = be(UU.refillRate, 0, this._bucketSize, UU._logger), this._refillInterval = be(UU.refillInterval, 0, 864e5, UU._logger)
      }
      _applyRefill(UU, jU) {
        const eU = Math.floor((jU - UU.lastAccess) / this._refillInterval);
        eU > 0 && (UU.tokens = Math.min(UU.tokens + eU * this._refillRate, this._bucketSize), UU.lastAccess = UU.lastAccess + eU * this._refillInterval)
      }
      consumeRateLimit(UU) {
        var jU;
        const eU = Date.now(),
          nU = String(UU);
        let FU = this._buckets[nU];
        return FU ? this._applyRefill(FU, eU) : (FU = {
          tokens: this._bucketSize,
          lastAccess: eU
        }, this._buckets[nU] = FU), 0 === FU.tokens || (FU.tokens--, 0 === FU.tokens && (null === (jU = this._onBucketRateLimited) || void 0 === jU || jU.call(this, UU)), 0 === FU.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const xe = "Mobile",
      ve = "Android",
      Pe = "Tablet",
      de = "Android Tablet",
      Un = "iPad",
      jn = "Apple Watch",
      en = "Safari",
      nn = "BlackBerry",
      Fn = "Samsung Internet",
      On = "Chrome",
      pn = "Chrome iOS",
      Kn = "Internet Explorer",
      Tn = "Internet Explorer Mobile",
      wn = "Opera",
      qn = "Microsoft Edge",
      un = "Firefox",
      An = "Firefox iOS",
      Jn = "Nintendo",
      Wn = "PlayStation",
      an = "Xbox",
      zn = "Android Mobile",
      fn = "Mobile Safari",
      tn = "Windows",
      Hn = "Windows Phone",
      Dn = "Nokia",
      Rn = "Ouya",
      Ln = "Generic " + xe.toLowerCase(),
      Sn = "Generic " + Pe.toLowerCase(),
      cn = "Konqueror",
      Nn = "Oculus Browser",
      Xn = "Vivaldi",
      En = "Yandex",
      Bn = "Whale",
      Zn = "DuckDuckGo",
      rn = "Pale Moon",
      Yn = "Waterfox",
      In = "Brave",
      Gn = "Claude",
      hn = "Codex",
      Vn = "ChatGPT",
      yn = "Google Search App",
      gn = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      Qn = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      Cn = new RegExp(an, "i"),
      mn = new RegExp("PlayStation \\w+", "i"),
      kn = new RegExp("Nintendo \\w+", "i"),
      sn = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      bn = {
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
      Mn = function(UU, jU, eU, nU) {
        jU = jU || "";
        const FU = function(UU) {
          return (null == UU ? void 0 : UU.brave) ? In : null
        }(eU);
        return FU || ((null == nU ? void 0 : nU.detectGoogleSearchApp) && Ae(UU, "GSA/") ? yn : Ae(UU, " OPR/") && Ae(UU, "Mini") ? "Opera Mini" : Ae(UU, " OPR/") ? wn : sn.test(UU) ? nn : Ae(UU, "IEMobile") || Ae(UU, "WPDesktop") ? Tn : Ae(UU, "OculusBrowser") ? Nn : Ae(UU, "SamsungBrowser") ? Fn : Ae(UU, "Edge") || Ae(UU, "Edg/") ? qn : Ae(UU, "Vivaldi/") ? Xn : Ae(UU, "YaBrowser/") ? En : Ae(UU, "Whale/") ? Bn : Ae(UU, "DuckDuckGo/") || Ae(UU, "Ddg/") ? Zn : Ae(UU, "Claude/") ? Gn : Ae(UU, "Codex/") ? hn : Ae(UU, "ChatGPT/") ? Vn : Ae(UU, "FBIOS") ? "Facebook Mobile" : Ae(UU, "UCWEB") || Ae(UU, "UCBrowser") ? "UC Browser" : Ae(UU, "CriOS") ? pn : Ae(UU, "CrMo") || Ae(UU, On) ? On : Ae(UU, ve) && Ae(UU, en) ? zn : Ae(UU, "FxiOS") ? An : Ae(UU.toLowerCase(), cn.toLowerCase()) ? cn : Ae(UU, "Brave/") ? In : ((UU, jU) => jU && Ae(jU, "Apple") || function(UU) {
          return Ae(UU, en) && !Ae(UU, On) && !Ae(UU, ve)
        }(UU))(UU, jU) ? Ae(UU, xe) ? fn : en : Ae(UU, "PaleMoon/") ? rn : Ae(UU, "Waterfox/") ? Yn : Ae(UU, un) ? un : Ae(UU, "MSIE") || Ae(UU, "Trident/") ? Kn : Ae(UU, "Gecko") ? un : "")
      },
      xn = {
        [Tn]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [qn]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [On]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [pn]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [en]: [gn],
        [fn]: [gn],
        [wn]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [un]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [An]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [cn]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [nn]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), gn],
        [zn]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [Fn]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [Nn]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [Xn]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [En]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [Bn]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [In]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [Gn]: [Qn],
        [hn]: [Qn],
        [Vn]: [Qn],
        [Zn]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [rn]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [Yn]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [yn]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [Kn]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      vn = function(UU, jU, eU, nU) {
        const FU = Mn(UU, jU, eU, nU),
          OU = xn[FU];
        if (Le(OU)) return null;
        for (let pU = 0; OU.length > pU; pU++) {
          const jU = UU.match(OU[pU]);
          if (jU) return parseFloat(jU[jU.length - 2])
        }
        return null
      },
      Pn = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), UU => [an, UU && UU[1] || ""]],
        [new RegExp(Jn, "i"), [Jn, ""]],
        [new RegExp(Wn, "i"), [Wn, ""]],
        [sn, [nn, ""]],
        [new RegExp(tn, "i"), (UU, jU) => {
          if (/Phone/.test(jU) || /WPDesktop/.test(jU)) return [Hn, ""];
          if (new RegExp(xe).test(jU) && !/IEMobile\b/.test(jU)) return ["Windows Mobile", ""];
          const eU = /Windows NT ([0-9.]+)/i.exec(jU);
          if (eU && eU[1]) {
            let UU = bn[eU[1]] || "";
            return /arm/i.test(jU) && (UU = "RT"), [tn, UU]
          }
          return [tn, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, UU => UU && UU[3] ? ["iOS", [UU[3], UU[4], UU[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, UU => {
          let jU = "";
          return UU && UU.length >= 3 && (jU = Le(UU[2]) ? UU[3] : UU[2]), ["watchOS", jU]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), UU => UU && UU[2] ? [ve, [UU[2], UU[3], UU[4] || "0"].join(".")] : [ve, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, UU => {
          const jU = ["Mac OS X", ""];
          return UU && UU[1] && (jU[1] = [UU[1], UU[2], UU[3] || "0"].join(".")), jU
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      dn = function(UU) {
        for (let jU = 0; Pn.length > jU; jU++) {
          const [eU, nU] = Pn[jU], FU = eU.exec(UU), OU = FU && (He(nU) ? nU(FU, UU) : nU);
          if (OU) return OU
        }
        return ["", ""]
      },
      UF = function(UU) {
        return kn.test(UU) ? Jn : mn.test(UU) ? Wn : Cn.test(UU) ? an : new RegExp(Rn, "i").test(UU) ? Rn : new RegExp("(Windows Phone|WPDesktop)", "i").test(UU) ? Hn : /iPad/.test(UU) ? Un : /iPod/.test(UU) ? "iPod Touch" : /iPhone/.test(UU) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(UU) ? jn : sn.test(UU) ? nn : /(kobo)\s(ereader|touch)/i.test(UU) ? "Kobo" : new RegExp(Dn, "i").test(UU) ? Dn : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(UU) || /(kf[a-z]+)( bui|\)).+silk\//i.test(UU) ? "Kindle Fire" : /(Android|ZTE)/i.test(UU) ? new RegExp(xe).test(UU) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(UU) || /pixel[\daxl ]{1,6}/i.test(UU) && !/pixel c/i.test(UU) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(UU) || /lmy47v/i.test(UU) && !/QTAQZ3/i.test(UU) ? ve : de : new RegExp("(pda|Mobile)", "i").test(UU) ? Ln : new RegExp(Pe, "i").test(UU) && !new RegExp("Tablet pc", "i").test(UU) ? Sn : ""
      },
      jF = function(UU, jU) {
        var eU;
        const nU = UF(UU);
        return nU === Un || nU === de || "Kobo" === nU || "Kindle Fire" === nU || nU === Sn ? Pe : nU === Jn || nU === an || nU === Wn || nU === Rn ? "Console" : nU === jn ? "Wearable" : nU ? xe : "Android" === (null == jU ? void 0 : jU.userAgentDataPlatform) && (null !== (eU = null == jU ? void 0 : jU.maxTouchPoints) && void 0 !== eU ? eU : 0) > 0 ? 600 > Math.min(null !== (FU = null == jU ? void 0 : jU.screenWidth) && void 0 !== FU ? FU : 0, null !== (OU = null == jU ? void 0 : jU.screenHeight) && void 0 !== OU ? OU : 0) / (null !== (pU = null == jU ? void 0 : jU.devicePixelRatio) && void 0 !== pU ? pU : 1) ? xe : Pe : "Desktop";
        var FU, OU, pU
      },
      eF = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      nF = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", eF],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", eF],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", eF],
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
      FF = "[Truncated]",
      OF = "[Unserializable]";

    function pF(UU) {
      let jU = "";
      for (let eU = 0; UU.length > eU; eU++) {
        const nU = UU.charCodeAt(eU);
        if (55296 > nU || nU > 56319) jU += 56320 > nU || nU > 57343 ? UU[eU] : "\ufffd";
        else {
          const nU = UU.charCodeAt(eU + 1);
          56320 > nU || nU > 57343 ? jU += "\ufffd" : (jU += UU[eU] + UU[eU + 1], eU++)
        }
      }
      return jU
    }

    function KF(UU, jU) {
      if (!jU) return UU;
      let eU = [];
      try {
        eU = Object.keys(jU)
      } catch (UU) {
        eU = []
      }
      for (const nU of eU) {
        let eU;
        try {
          eU = jU[nU]
        } catch (UU) {
          eU = OF
        }
        Object.defineProperty(UU, nU, {
          value: eU,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return UU
    }
    Date, Date;
    const TF = 3e5;
    var wF = class {
      record(UU) {
        if ("too-large" === UU.kind) return;
        if ("retry-later" !== UU.kind) return void this.reset();
        if (!UU.retryAfterMs) return;
        const jU = this.isOpen(),
          eU = Date.now(),
          nU = Math.min(UU.retryAfterMs, TF);
        if (!jU) return this._installedAt = eU, void(this._until = eU + nU);
        this._until = Math.max(this._until, Math.min(eU + nU, this._installedAt + TF))
      }
      remainingMs() {
        const UU = Date.now();
        if (this._installedAt - 5e3 > UU) return this.reset(), 0;
        const jU = Math.min(TF, Math.max(0, this._until - UU));
        return 0 === jU && this.reset(), jU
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
    const qF = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function uF(UU, jU) {
      return "string" == typeof(eU = UU) && qF.test(eU) ? UU : jU();
      var eU
    }

    function AF(UU, jU) {
      const eU = new Error(jU);
      try {
        Object.defineProperty(eU, "name", {
          value: UU,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (UU) {}
      return eU
    }

    function lF(UU) {
      return UU ? UU.split("#")[0] : UU
    }

    function JF(UU) {
      try {
        return UU()
      } catch (UU) {
        return
      }
    }

    function WF(UU, jU) {
      const eU = setTimeout(UU, jU);
      return null != eU && eU.unref && (null == eU || eU.unref()), eU
    }

    function aF(UU, jU, eU) {
      return zF.apply(this, arguments)
    }

    function zF() {
      return (zF = Ce((function*(UU, jU, eU) {
        let nU;
        try {
          return yield Promise.race([UU, new Promise(((UU, FU) => {
            nU = WF((() => {
              try {
                null == eU || eU(), UU()
              } catch (UU) {
                FU(UU)
              }
            }), jU)
          }))])
        } finally {
          clearTimeout(nU)
        }
      }))).apply(this, arguments)
    }

    function fF(UU) {
      return fF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, fF(UU)
    }

    function tF(UU, jU, eU) {
      return (jU = function(UU) {
        var jU = function(UU) {
          if ("object" != fF(UU) || !UU) return UU;
          var jU = UU[Symbol.toPrimitive];
          if (void 0 !== jU) {
            var eU = jU.call(UU, "string");
            if ("object" != fF(eU)) return eU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(UU)
        }(UU);
        return "symbol" == fF(jU) ? jU : jU + ""
      }(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function HF(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function DF(UU) {
      for (var jU = 1; arguments.length > jU; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? HF(Object(eU), !0).forEach((function(jU) {
          tF(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : HF(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }
    let RF, LF, SF, cF;

    function NF(UU) {
      var jU;
      const eU = globalThis._posthogChunkIds,
        nU = globalThis._debugIds;
      if (!eU && !nU) return;
      const FU = eU ? Object.keys(eU) : [],
        OU = nU ? Object.keys(nU) : [];
      if (cF && XF(eU, FU, LF) && XF(nU, OU, SF)) return cF;
      LF = eU ? DF({}, eU) : void 0, SF = nU ? DF({}, nU) : void 0, cF = {}, null !== (jU = RF) && void 0 !== jU || (RF = {});
      const pU = (jU, eU) => {
        for (const FU of jU) {
          const jU = eU[FU];
          if (!jU) continue;
          const OU = null == RF ? void 0 : RF[FU];
          if (OU) {
            cF[OU] = jU;
            continue
          }
          const pU = UU(FU);
          for (let UU = pU.length - 1; UU >= 0; UU--) {
            var nU;
            const eU = null === (nU = pU[UU]) || void 0 === nU ? void 0 : nU.filename;
            if (eU) {
              cF[eU] = jU, RF[FU] = eU;
              break
            }
          }
        }
      };
      return nU && pU(OU, nU), eU && pU(FU, eU), cF
    }

    function XF(UU, jU, eU) {
      return UU && eU ? jU.length === Object.keys(eU).length && jU.every((jU => UU[jU] === eU[jU])) : UU === eU
    }
    var oF = class {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = UU, this.stackParser = jU, this.modifiers = eU
      }
      buildFromUnknown(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const eU = jU && jU.mechanism || {
            handled: !0,
            type: "generic"
          },
          nU = this.buildCoercingContext(eU, jU, 0).apply(UU),
          FU = this.buildParsingContext(jU),
          OU = this.parseStacktrace(nU, FU);
        return {
          $exception_list: this.convertToExceptionList(OU, eU),
          $exception_level: "error"
        }
      }
      modifyFrames(UU) {
        var jU = this;
        return Ce((function*() {
          for (const eU of UU) eU.stacktrace && eU.stacktrace.frames && te(eU.stacktrace.frames) && (eU.stacktrace.frames = yield jU.applyModifiers(eU.stacktrace.frames));
          return UU
        }))()
      }
      coerceFallback(UU) {
        var jU;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (jU = UU.syntheticException) || void 0 === jU ? void 0 : jU.stack,
          synthetic: !0
        }
      }
      parseStacktrace(UU, jU) {
        var eU;
        let nU, FU;
        if (null != UU.cause && (nU = this.parseStacktrace(UU.cause, jU)), "" != UU.stack && null != UU.stack) try {
          FU = this.applyChunkIds(this.stackParser(UU.stack, UU.synthetic ? jU.skipFirstLines : 0), jU.chunkIdMap)
        } catch (UU) {}
        return DF(DF({}, UU), {}, {
          cause: nU,
          stack: FU,
          errors: null === (eU = UU.errors) || void 0 === eU ? void 0 : eU.map((UU => this.parseStacktrace(UU, jU)))
        })
      }
      applyChunkIds(UU, jU) {
        return UU.map((UU => (UU.filename && jU && (UU.chunk_id = jU[UU.filename]), UU)))
      }
      applyCoercers(UU, jU) {
        for (const eU of this.coercers)
          if (eU.match(UU)) return eU.coerce(UU, jU);
        return this.coerceFallback(jU)
      }
      applyModifiers(UU) {
        var jU = this;
        return Ce((function*() {
          let eU = UU;
          for (const UU of jU.modifiers) eU = yield UU(eU);
          return eU
        }))()
      }
      convertToExceptionList(UU, jU) {
        const eU = [],
          nU = (UU, FU, OU) => {
            var pU;
            const KU = eU.length,
              TU = void 0 === FU ? DF(DF({
                type: "string" == typeof jU.type && jU.type.length > 0 ? jU.type : "generic"
              }, "boolean" == typeof jU.handled ? {
                handled: jU.handled
              } : void 0 === jU.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof jU.synthetic ? jU.synthetic : UU.synthetic,
                exception_id: KU
              }) : {
                type: "chained",
                source: OU,
                synthetic: UU.synthetic,
                exception_id: KU,
                parent_id: FU
              },
              wU = {
                type: UU.type,
                value: UU.value,
                mechanism: TU
              };
            UU.stack && (wU.stacktrace = {
              type: "raw",
              frames: UU.stack
            }), eU.push(wU), UU.cause && nU(UU.cause, KU, "cause");
            for (const jU of null !== (pU = UU.errors) && void 0 !== pU ? pU : []) nU(jU, KU, "member")
          };
        return nU(UU), eU
      }
      buildParsingContext(UU) {
        var jU;
        return {
          chunkIdMap: NF(this.stackParser),
          skipFirstLines: null !== (jU = UU.skipFirstLines) && void 0 !== jU ? jU : 1
        }
      }
      getAggregateErrors(UU) {
        try {
          if (Ge(UU)) {
            let eU = Object.getPrototypeOf(UU);
            for (let nU = 0; eU && 100 > nU; nU++) {
              var jU;
              const nU = null === (jU = Object.getOwnPropertyDescriptor(eU, "constructor")) || void 0 === jU ? void 0 : jU.value;
              if ("function" == typeof nU && "AggregateError" === nU.name) {
                const jU = UU.errors;
                return te(jU) ? jU : void 0
              }
              eU = Object.getPrototypeOf(eU)
            }
          }
        } catch (UU) {}
      }
      buildCoercingContext(UU, jU) {
        var eU = this;
        let nU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          FU = 0,
          OU = 0,
          pU = !1;
        const KU = new Set,
          TU = [],
          wU = {},
          qU = function(UU, jU) {
            let nU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const qU = uU(jU, nU),
              AU = qU.apply;
            if (qU.apply = jU => {
                TU.push(UU);
                try {
                  return AU(jU)
                } finally {
                  TU.pop()
                }
              }, nU > 4 || nU > 0 && -1 !== TU.indexOf(UU)) return eU.coerceFallback(qU);
            const lU = "object" == typeof UU && null !== UU || "function" == typeof UU;
            if (0 === nU && FU >= 50 || lU && KU.has(UU)) return;
            lU && KU.add(UU), 0 === nU && FU++;
            const JU = eU.getAggregateErrors(UU);
            let WU, aU;
            pU || (pU = !!JU);
            try {
              if (WU = eU.applyCoercers(UU, qU), !WU) throw wU
            } catch (UU) {
              if (UU === wU) return void(0 === nU && FU--);
              if (!pU) throw UU;
              WU = eU.coerceFallback(qU)
            }
            if (!JU || FU >= 50) return WU;
            try {
              aU = JU.length
            } catch (UU) {
              return WU
            }
            if (!Number.isInteger(aU) || 0 > aU || aU > 4294967295) return WU;
            const zU = [];
            for (let pU = 0; 50 > FU && 1e3 > OU && aU > pU; pU++) {
              let nU;
              OU++;
              try {
                nU = qU.next(JU[pU])
              } catch (UU) {
                FU++, nU = eU.coerceFallback(uU(jU + 1))
              }
              nU && zU.push(nU)
            }
            return DF(DF({}, WU), {}, {
              errors: zU
            })
          },
          uU = function(eU) {
            let nU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return DF(DF({}, jU), {}, {
              syntheticException: 0 == eU ? jU.syntheticException : void 0,
              mechanism: 0 == eU ? UU : {},
              apply(UU) {
                const jU = qU(UU, eU, nU + 1);
                if (!jU) throw wU;
                return jU
              },
              next: UU => qU(UU, eU + 1)
            })
          },
          AU = uU(nU);
        return DF(DF({}, AU), {}, {
          apply: UU => {
            var jU;
            return null !== (jU = qU(UU, nU)) && void 0 !== jU ? jU : this.coerceFallback(AU)
          }
        })
      }
    };
    const EF = /^([a-z][a-z0-9.+-]+):/i,
      BF = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function ZF(UU) {
      if (!UU || "<anonymous>" === UU) return !1;
      const jU = EF.exec(UU);
      return !jU || BF.includes(jU[1].toLowerCase())
    }

    function rF(UU, jU, eU, nU, FU) {
      const OU = {
        platform: UU,
        filename: jU,
        function: "<anonymous>" === eU ? "?" : eU,
        in_app: ZF(jU)
      };
      return Le(nU) || (OU.lineno = nU), Le(FU) || (OU.colno = FU), OU
    }
    const YF = (UU, jU) => {
        const eU = -1 !== UU.indexOf("safari-extension"),
          nU = -1 !== UU.indexOf("safari-web-extension");
        return eU || nU ? [-1 !== UU.indexOf("@") ? UU.split("@")[0] : "?", eU ? `safari-extension:${jU}` : `safari-web-extension:${jU}`] : [UU, jU]
      },
      IF = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      GF = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      hF = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      VF = (UU, jU) => {
        const eU = IF.exec(UU);
        if (eU) {
          const [, UU, nU, FU] = eU;
          return rF(jU, UU, "?", +nU, +FU)
        }
        const nU = GF.exec(UU);
        if (nU) {
          if (nU[2] && 0 === nU[2].indexOf("eval")) {
            const UU = hF.exec(nU[2]);
            UU && (nU[2] = UU[1], nU[3] = UU[2], nU[4] = UU[3])
          }
          const [UU, eU] = YF(nU[1] || "?", nU[2]);
          return rF(jU, eU, UU, nU[3] ? +nU[3] : void 0, nU[4] ? +nU[4] : void 0)
        }
      },
      yF = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      iF = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      gF = (UU, jU) => {
        const eU = yF.exec(UU);
        if (eU) {
          if (eU[3] && eU[3].indexOf(" > eval") > -1) {
            const UU = iF.exec(eU[3]);
            UU && (eU[1] = eU[1] || "eval", eU[3] = UU[1], eU[4] = UU[2], eU[5] = "")
          }
          let UU = eU[3],
            nU = eU[1] || "?";
          return [nU, UU] = YF(nU, UU), rF(jU, UU, nU, eU[4] ? +eU[4] : void 0, eU[5] ? +eU[5] : void 0)
        }
      },
      QF = /\(error: (.*)\)/;

    function CF(UU, jU) {
      return UU.filename === jU.filename && UU.function === jU.function && UU.module === jU.module && UU.lineno === jU.lineno && UU.colno === jU.colno
    }

    function mF(UU) {
      for (let jU = 1; 10 >= jU; jU++) {
        const eU = UU.length - 2 * jU;
        if (0 > eU) break;
        let nU = !0;
        for (let FU = 0; jU > FU; FU++)
          if (!CF(UU[eU + FU], UU[eU + jU + FU])) {
            nU = !1;
            break
          } if (nU) {
          for (let nU = 0; jU > nU; nU++) UU[eU + nU] = UU[eU + jU + nU];
          return UU.length = eU + jU, {
            start: eU,
            length: jU
          }
        }
      }
    }

    function kF(UU, jU) {
      const eU = jU.start + jU.length,
        nU = bF(UU, jU);
      nU && UU.splice(eU + nU === UU.length ? eU : jU.start, nU)
    }

    function sF(UU, jU) {
      let eU = jU.start;
      for (; eU > 0 && CF(UU[eU - 1], UU[eU - 1 + jU.length]);) eU--;
      return jU.start - eU
    }

    function bF(UU, jU) {
      const eU = jU.start + jU.length;
      let nU = eU;
      for (; UU.length > nU && CF(UU[nU], UU[nU - jU.length]);) nU++;
      return nU - eU
    }

    function MF(UU, jU) {
      const eU = jU[0];
      let nU = UU.length - (eU ? sF(UU, eU) : 0);
      for (const FU of jU) nU -= bF(UU, FU);
      return nU
    }

    function xF(UU, jU, eU) {
      for (let nU = 0; UU.length > nU; nU++) {
        const FU = UU[(jU + nU) % UU.length],
          OU = UU[(eU + nU) % UU.length];
        if (FU !== OU) return OU > FU
      }
      return !1
    }
    var vF = class {
        match(UU) {
          return this.isDOMException(UU) || this.isDOMError(UU)
        }
        coerce(UU, jU) {
          const eU = Se(UU.stack);
          return {
            type: this.getType(UU),
            value: this.getValue(UU),
            stack: eU ? UU.stack : void 0,
            cause: UU.cause ? jU.next(UU.cause) : void 0,
            synthetic: !1
          }
        }
        getType(UU) {
          return this.isDOMError(UU) ? "DOMError" : "DOMException"
        }
        getValue(UU) {
          const jU = UU.name || (this.isDOMError(UU) ? "DOMError" : "DOMException");
          return UU.message ? `${jU}: ${UU.message}` : jU
        }
        isDOMException(UU) {
          return Ie(UU, "DOMException")
        }
        isDOMError(UU) {
          return Ie(UU, "DOMError")
        }
      },
      PF = class {
        match(UU) {
          return Ge(UU)
        }
        coerce(UU, jU) {
          var eU;
          const nU = this.getStack(UU),
            FU = void 0 === nU ? null === (eU = jU.syntheticException) || void 0 === eU ? void 0 : eU.stack : void 0,
            OU = !!FU;
          return {
            type: this.getType(UU),
            value: this.getMessage(UU, jU),
            stack: null != nU ? nU : FU,
            cause: UU.cause ? jU.next(UU.cause) : void 0,
            synthetic: OU
          }
        }
        getType(UU) {
          return UU.name || UU.constructor.name
        }
        getMessage(UU, jU) {
          const eU = UU.message;
          return String(eU.error && "string" == typeof eU.error.message ? eU.error.message : eU)
        }
        getStack(UU) {
          try {
            const jU = UU.stacktrace;
            if ("string" == typeof jU && jU.length > 0) return jU;
            const eU = UU.stack;
            return "string" == typeof eU && eU.length > 0 ? eU : void 0
          } catch (UU) {
            return
          }
        }
      },
      dF = class {
        match(UU) {
          return !!Ie(UU, "ErrorEvent") && (null != UU.error || this._hasUsableMessage(UU))
        }
        coerce(UU, jU) {
          var eU;
          if (null != UU.error) return jU.apply(UU.error);
          const nU = jU.apply(UU.message);
          return DF(DF({}, nU), {}, {
            stack: null !== (eU = this._buildLocationStack(UU)) && void 0 !== eU ? eU : nU.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(UU) {
          return Se(UU.message) && UU.message.length > 0
        }
        _buildLocationStack(UU) {
          var jU, eU;
          const nU = UU,
            FU = null !== (jU = nU.lineno) && void 0 !== jU ? jU : 0,
            OU = null !== (eU = nU.colno) && void 0 !== eU ? eU : 0;
          if (Se(nU.filename) && 0 !== nU.filename.length && 0 !== FU) return `Error\n    at ${nU.filename}:${FU}:${OU}`
        }
      };
    const UO = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var jO = class {
      match(UU) {
        return "string" == typeof UU
      }
      coerce(UU, jU) {
        var eU;
        const [nU, FU] = this.getInfos(UU);
        return {
          type: null != nU ? nU : "Error",
          value: null != FU ? FU : UU,
          stack: null === (eU = jU.syntheticException) || void 0 === eU ? void 0 : eU.stack,
          synthetic: !0
        }
      }
      getInfos(UU) {
        let jU = "Error",
          eU = UU;
        const nU = UU.match(UO);
        return nU && (jU = nU[1], eU = nU[2]), [jU, eU]
      }
    };
    const eO = ["fatal", "error", "warning", "log", "info", "debug"];

    function nO(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const eU = Object.keys(UU);
      if (eU.sort(), !eU.length) return "[object has no keys]";
      for (let nU = eU.length; nU > 0; nU--) {
        const UU = eU.slice(0, nU).join(", ");
        if (jU >= UU.length) return nU === eU.length ? UU : UU.length > jU ? `${UU.slice(0,jU)}...` : UU
      }
      return ""
    }
    var FO = class {
        match(UU) {
          return "object" == typeof UU && null !== UU
        }
        coerce(UU, jU) {
          var eU, nU;
          const FU = this.getErrorPropertyFromObject(UU);
          return FU ? jU.apply(FU) : {
            type: this.getType(UU),
            value: this.getValue(UU),
            stack: null !== (eU = this.getStack(UU)) && void 0 !== eU ? eU : null === (nU = jU.syntheticException) || void 0 === nU ? void 0 : nU.stack,
            level: this.isSeverityLevel(UU.level) ? UU.level : "error",
            synthetic: !0
          }
        }
        getType(UU) {
          if (he(UU)) return UU.constructor.name;
          const jU = "name" in UU ? UU.name : void 0;
          return Se(jU) && !ce(jU) ? jU : "Error"
        }
        getValue(UU) {
          if ("name" in UU && "string" == typeof UU.name) {
            let jU = `'${UU.name}' captured as exception`;
            return "message" in UU && "string" == typeof UU.message && (jU += ` with message: '${UU.message}'`), jU
          }
          if ("message" in UU && "string" == typeof UU.message) return UU.message;
          const jU = this.getObjectClassName(UU);
          return `${jU&&"Object"!==jU?`'${jU}'`:"Object"} captured as exception with keys: ${nO(UU)}`
        }
        isSeverityLevel(UU) {
          return Se(UU) && !ce(UU) && eO.indexOf(UU) >= 0
        }
        getStack(UU) {
          try {
            return Se(UU.stacktrace) && UU.stacktrace.length > 0 ? UU.stacktrace : Se(UU.stack) && UU.stack.length > 0 ? UU.stack : void 0
          } catch (UU) {
            return
          }
        }
        getErrorPropertyFromObject(UU) {
          for (const jU in UU)
            if ({}.hasOwnProperty.call(UU, jU)) {
              const eU = UU[jU];
              if (Ge(eU)) return eU
            }
        }
        getObjectClassName(UU) {
          try {
            const jU = Object.getPrototypeOf(UU);
            return jU ? jU.constructor.name : void 0
          } catch (UU) {
            return
          }
        }
      },
      OO = class {
        match(UU) {
          return he(UU)
        }
        coerce(UU, jU) {
          var eU;
          const nU = UU.constructor.name;
          return {
            type: nU,
            value: `${nU} captured as exception with keys: ${nO(UU)}`,
            stack: null === (eU = jU.syntheticException) || void 0 === eU ? void 0 : eU.stack,
            synthetic: !0
          }
        }
      },
      pO = class {
        match(UU) {
          return Ye(UU)
        }
        coerce(UU, jU) {
          var eU;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(UU)}`,
            stack: null === (eU = jU.syntheticException) || void 0 === eU ? void 0 : eU.stack,
            synthetic: !0
          }
        }
      },
      KO = class {
        match(UU) {
          return Ie(UU, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(UU)
        }
        isCustomEventWrappingRejection(UU) {
          if (!he(UU)) return !1;
          try {
            const jU = UU.detail;
            return null != jU && "object" == typeof jU && "reason" in jU
          } catch (UU) {
            return !1
          }
        }
        coerce(UU, jU) {
          var eU;
          const nU = this.getUnhandledRejectionReason(UU);
          return Ye(nU) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(nU)}`,
            stack: null === (eU = jU.syntheticException) || void 0 === eU ? void 0 : eU.stack,
            synthetic: !0
          } : jU.apply(nU)
        }
        getUnhandledRejectionReason(UU) {
          try {
            if ("reason" in UU) return UU.reason;
            if ("detail" in UU && null != UU.detail && "object" == typeof UU.detail && "reason" in UU.detail) return UU.detail.reason
          } catch (UU) {}
          return UU
        }
      };
    const TO = "$message",
      wO = "$timestamp",
      qO = new Set([TO, wO]),
      uO = {
        enabled: !0,
        max_bytes: 32768
      };

    function AO(UU) {
      var jU;
      return UU ? {
        enabled: null !== (jU = UU.enabled) && void 0 !== jU ? jU : uO.enabled,
        max_bytes: JO(UU.max_bytes, uO.max_bytes)
      } : DF({}, uO)
    }
    var lO = class {
      constructor(UU) {
        this._entries = [], this._totalBytes = 0, this._config = AO(UU)
      }
      setConfig(UU) {
        this._config = AO(UU), this._trimToMaxBytes()
      }
      add(UU) {
        const jU = function(UU) {
          let jU;
          try {
            jU = We(UU)
          } catch (UU) {
            return
          }
          try {
            const UU = JSON.parse(jU);
            if (!De(UU)) return;
            const eU = UU,
              nU = eU[TO],
              FU = eU[wO];
            if (!Se(nU) || 0 === nU.trim().length) return;
            if (!Se(FU) && !oe(FU)) return;
            return {
              step: eU,
              json: jU
            }
          } catch (UU) {
            return
          }
        }(UU);
        if (!jU) return;
        const eU = function(UU) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(UU).length;
          const jU = encodeURIComponent(UU);
          let eU = 0;
          for (let nU = 0; jU.length > nU; nU++) "%" === jU[nU] ? (eU += 1, nU += 2) : eU += 1;
          return eU
        }(jU.json);
        eU > this._config.max_bytes || (this._entries.push({
          step: jU.step,
          bytes: eU
        }), this._totalBytes += eU, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((UU => UU.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const UU = this._entries.shift();
          UU && (this._totalBytes -= UU.bytes)
        }
      }
    };

    function JO(UU, jU) {
      if (!oe(UU) || 1 / 0 === UU || -1 / 0 === UU) return jU;
      const eU = Math.floor(UU);
      return 0 > eU ? jU : eU
    }
    const WO = UU => {
      if ("string" != typeof UU) return UU;
      try {
        return JSON.parse(UU)
      } catch (FU) {
        return UU
      }
    };

    function aO(UU) {
      return "string" == typeof UU || UU
    }

    function zO(UU) {
      return "string" == typeof UU ? UU : void 0
    }
    const fO = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      tO = "NativeGzipValidationError",
      HO = UU => UU.length >= 2 && 31 === UU[0] && 139 === UU[1],
      DO = (UU, jU) => UU === we.GZipJS || jU === we.GZipJS || "gzip" === jU,
      RO = UU => !(!UU || "object" != typeof UU) && "NotReadableError" === ("name" in UU ? String(UU.name) : "");
    let LO;
    const SO = UU => {
        throw AF(tO, `Native gzip produced invalid output: ${UU}`)
      },
      cO = (NO = Ce((function*(UU, jU) {
        18 > UU.size && SO("too-short");
        const eU = new Uint8Array(yield UU.slice(0, 10).arrayBuffer());
        HO(eU) && 8 === eU[2] || SO("invalid-header");
        const nU = new DataView(yield UU.slice(UU.size - 8).arrayBuffer());
        nU.getUint32(0, !0) !== (UU => {
          const jU = (() => {
            if (LO) return LO;
            LO = [];
            for (let UU = 0; 256 > UU; UU++) {
              let jU = UU;
              for (let UU = 0; 8 > UU; UU++) jU = 1 & jU ? 3988292384 ^ jU >>> 1 : jU >>> 1;
              LO[UU] = jU >>> 0
            }
            return LO
          })();
          let eU = 4294967295;
          for (let nU = 0; UU.length > nU; nU++) eU = jU[255 & (eU ^ UU[nU])] ^ eU >>> 8;
          return (4294967295 ^ eU) >>> 0
        })(jU) && SO("invalid-crc");
        const FU = jU.length >>> 0;
        nU.getUint32(4, !0) !== FU && SO("invalid-size")
      })), function(UU, jU) {
        return NO.apply(this, arguments)
      });
    var NO;

    function XO() {
      return XO = Ce((function*(UU) {
        let jU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          eU = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const jU = (new TextEncoder).encode(UU),
            eU = new globalThis.CompressionStream("gzip"),
            FU = eU.writable.getWriter(),
            OU = FU.write(jU).then((() => FU.close())).catch((nU = Ce((function*(UU) {
              try {
                yield FU.abort(UU)
              } catch (UU) {}
              throw UU
            })), function(UU) {
              return nU.apply(this, arguments)
            })),
            pU = new Response(eU.readable).blob(),
            [KU] = yield Promise.all([pU, OU]);
          return yield cO(KU, jU), KU
        } catch (UU) {
          if (null == eU ? void 0 : eU.rethrow) throw UU;
          return jU && console.error("Failed to gzip compress data", UU), null
        }
        var nU
      })), XO.apply(this, arguments)
    }

    function oO(UU, jU) {
      if (null == UU) return {};
      var eU, nU, FU = function(UU, jU) {
        if (null == UU) return {};
        var eU = {};
        for (var nU in UU)
          if ({}.hasOwnProperty.call(UU, nU)) {
            if (jU.includes(nU)) continue;
            eU[nU] = UU[nU]
          } return eU
      }(UU, jU);
      if (Object.getOwnPropertySymbols) {
        var OU = Object.getOwnPropertySymbols(UU);
        for (nU = 0; OU.length > nU; nU++) jU.includes(eU = OU[nU]) || {}.propertyIsEnumerable.call(UU, eU) && (FU[eU] = UU[eU])
      }
      return FU
    }
    const EO = "[redacted]",
      BO = /^[A-Za-z0-9+/\n\r]+=*$/,
      ZO = /^[A-Za-z0-9_-]+={0,2}$/,
      rO = /[-_]/,
      YO = /^data:[^,\s]*;base64,/i,
      IO = /^[A-Za-z0-9+/_-]+={0,2}$/,
      GO = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      hO = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      VO = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      yO = /[\s<>"]/,
      iO = new RegExp(VO.source, "i"),
      gO = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      QO = new RegExp(`^${gO.source}`, "i"),
      CO = new RegExp(gO.source, "gi"),
      mO = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      kO = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      sO = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      bO = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      MO = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      xO = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      vO = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      PO = /\b\d(?:[ ./-]?\d){12,}\b/g,
      dO = /\d+/g,
      Up = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      jp = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function ep(UU) {
      return function(UU) {
        return hO.test(UU)
      }(UU) || mO.test(UU) || kO.test(UU)
    }

    function np(UU) {
      return UU.split("&", 129).length > 128
    }

    function Fp(UU, jU, eU) {
      return ep(UU) || jU.includes(";") && function(UU) {
        return UU.split(";").some((UU => ep(UU.split("=", 1)[0])))
      }(jU) ? EO : iO.test(jU) ? eU ? qp(jU, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : EO : jU
    }

    function Op(UU, jU) {
      const eU = new URLSearchParams;
      let nU = !1,
        FU = !1;
      for (const [OU, pU] of new URLSearchParams(UU)) {
        const UU = Ap(OU),
          KU = Ap(pU);
        nU || (nU = UU !== OU || KU !== pU);
        const TU = Fp(UU, KU, jU);
        nU || (nU = TU !== KU), FU = ep(UU) || TU !== KU, eU.append(UU, TU)
      }
      return {
        changed: nU,
        lastFieldSensitive: FU,
        serialized: eU.toString()
      }
    }

    function pp(UU, jU) {
      if (!UU.includes("=")) return {
        value: Kp(UU, jU),
        lastFieldSensitive: !1
      };
      const eU = Op(UU, jU);
      return {
        value: eU.changed ? eU.serialized : UU,
        lastFieldSensitive: eU.lastFieldSensitive
      }
    }

    function Kp(UU, jU) {
      return jU ? qp(UU, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : iO.test(UU) ? EO : UU
    }

    function Tp(UU, jU, eU) {
      return "#" === UU ? !jU.fragment && (jU.fragment = !0) : "?" === UU && (jU.fragment ? "=" !== eU && !jU.fragmentQuery && (jU.fragmentQuery = !0) : !jU.query && (jU.query = !0))
    }

    function wp(UU, jU) {
      var eU;
      if (UU.length > 8192 && QO.test(UU)) return EO;
      const {
        address: nU,
        suffix: FU
      } = jU.stripPunctuation ? function(UU) {
        let jU = UU.length;
        for (; jU > 0 && ".,;:!?)]}'".includes(UU[jU - 1]);) jU--;
        return {
          address: UU.slice(0, jU),
          suffix: UU.slice(jU)
        }
      }(UU) : {
        address: UU,
        suffix: ""
      };
      let OU;
      try {
        OU = new URL(nU)
      } catch (UU) {
        return EO + FU
      }
      const pU = OU.search.slice(1),
        KU = "" !== OU.hash,
        TU = function(UU) {
          const jU = UU.slice(1),
            eU = jU.indexOf("?");
          return 0 > eU ? {
            head: jU,
            tail: null
          } : {
            head: jU.slice(0, eU),
            tail: jU.slice(eU + 1)
          }
        }(OU.hash);
      if (np(pU) || np(TU.head) || np(null !== (eU = TU.tail) && void 0 !== eU ? eU : "")) return EO + FU;
      let wU = !1;
      (OU.username || OU.password) && (OU.username = EO, OU.password = "", wU = !0);
      const qU = Op(pU, jU.allowNestedUrls);
      qU.changed && (OU.search = qU.serialized, wU = !0);
      const uU = pp(TU.head, jU.allowNestedUrls),
        AU = null === TU.tail ? null : (lU = TU.tail, uU.lastFieldSensitive ? {
          value: "" === lU ? "" : EO,
          lastFieldSensitive: !0
        } : pp(lU, jU.allowNestedUrls));
      var lU;
      const JU = null === AU ? uU.value : `${uU.value}?${AU.value}`;
      JU !== OU.hash.slice(1) && (OU.hash = JU, wU = !0);
      const WU = KU ? null != AU ? AU : uU : qU;
      return (wU ? Ap(OU.toString()) : nU) + (WU.lastFieldSensitive ? "" : FU)
    }

    function qp(UU, jU) {
      return UU.replace(VO, (eU => function(UU, jU) {
        const eU = function(UU) {
          if (!UU.includes("://")) return [];
          const jU = [...UU.matchAll(CO)].map((UU => UU.index)),
            eU = [],
            nU = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let FU = 0,
            OU = !1,
            pU = "";
          for (let KU = 0; UU.length > KU && jU.length > FU; KU++) {
            jU[FU] === KU && (KU > 0 && "=" !== pU && eU.push(KU), FU++);
            const TU = UU[KU];
            Tp(TU, nU, pU) ? (pU = TU, OU = !0) : OU && "=&".includes(TU) && (pU = TU)
          }
          return eU
        }(UU);
        if (0 === eU.length) return wp(UU, jU);
        let nU = "",
          FU = 0;
        for (const OU of eU) nU += wp(UU.slice(FU, OU), DF(DF({}, jU), {}, {
          stripPunctuation: !1
        })), FU = OU;
        return nU + wp(UU.slice(FU), jU)
      }(eU, DF(DF({}, jU), {}, {
        stripPunctuation: jU.stripPunctuation && eU.length !== UU.length
      }))))
    }

    function Ap(UU) {
      return UU.replace(GO, EO)
    }

    function lp(UU) {
      let jU = 0,
        eU = !1;
      for (let nU = UU.length - 1; nU >= 0; nU--) {
        let FU = UU.charCodeAt(nU) - 48;
        if (0 > FU || FU > 9) return !1;
        eU && (FU *= 2, FU > 9 && (FU -= 9)), jU += FU, eU = !eU
      }
      return jU % 10 == 0
    }

    function Jp(UU) {
      const jU = [];
      for (let OU = dO.exec(UU); null !== OU; OU = dO.exec(UU)) jU.push({
        digits: OU[0],
        start: OU.index,
        end: OU.index + OU[0].length
      });
      let eU = "",
        nU = 0,
        FU = 0;
      for (; jU.length > FU;) {
        let OU = "",
          pU = -1;
        for (let UU = FU; jU.length > UU && (OU += jU[UU].digits, 19 >= OU.length); UU++) OU.length >= 13 && lp(OU) && (pU = UU);
        0 > pU ? FU++ : (eU += UU.slice(nU, jU[FU].start) + EO, nU = jU[pU].end, FU = pU + 1)
      }
      return eU + UU.slice(nU)
    }
    const Wp = {}.propertyIsEnumerable;

    function ap(UU, jU) {
      try {
        return tp(UU, jU, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (UU) {
        return []
      }
    }

    function zp(UU, jU, eU, nU) {
      if (0 >= eU.remainingNodes) return {
        stringValue: FF
      };
      if (eU.remainingNodes--, Be(UU)) return {
        boolValue: UU
      };
      if ("bigint" == typeof UU) return function(UU, jU) {
        const eU = UU.toString(),
          nU = BigInt("9223372036854775808");
        return UU >= nU || -nU > UU ? (null == jU || jU.debug(`Attribute ${eU} is outside the int64 range; encoding it as a string`), {
          stringValue: eU
        }) : {
          intValue: eU
        }
      }(UU, jU);
      if ("number" == typeof UU) {
        if (!Number.isFinite(UU)) return {
          stringValue: String(UU)
        };
        if (Number.isInteger(UU)) {
          if (Number.isSafeInteger(UU)) return {
            intValue: String(UU)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(UU)
          };
          const eU = BigInt(UU).toString();
          return UU >= 0x8000000000000000 || -0x8000000000000000 > UU ? (null == jU || jU.debug(`Attribute ${eU} is outside the int64 range; encoding it as a string`), {
            stringValue: eU
          }) : {
            intValue: eU
          }
        }
        return {
          doubleValue: UU
        }
      }
      if ("string" == typeof UU) return {
        stringValue: pF(UU)
      };
      if ("function" == typeof UU) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof UU) return {
        stringValue: String(UU)
      };
      if ("object" == typeof UU && null !== UU) {
        if (eU.ancestors.has(UU)) return {
          stringValue: "[Circular]"
        };
        if (nU >= 20) return {
          stringValue: FF
        };
        if (UU instanceof Date) {
          const jU = UU.getTime(),
            eU = Number.isFinite(jU) ? UU.toISOString() : String(UU);
          return {
            stringValue: "string" == typeof eU ? pF(eU) : String(eU)
          }
        }
        eU.ancestors.add(UU);
        try {
          try {
            const FU = UU.toJSON;
            if ("function" == typeof FU) return zp(FU.call(UU), jU, eU, nU + 1)
          } catch (UU) {}
          return te(UU) ? {
            arrayValue: {
              values: fp(UU, jU, eU, nU + 1)
            }
          } : {
            kvlistValue: {
              values: tp(UU, jU, eU, nU + 1)
            }
          }
        } finally {
          eU.ancestors.delete(UU)
        }
      }
      return {
        stringValue: pF(String(UU))
      }
    }

    function fp(UU, jU, eU, nU) {
      const FU = [],
        OU = Math.min(UU.length, 1e3);
      let pU = 0;
      for (; OU > pU && eU.remainingNodes > 0; pU++) try {
        const OU = pU in UU ? UU[pU] : void 0;
        if (Xe(OU)) continue;
        FU.push(zp(OU, jU, eU, nU))
      } catch (UU) {
        FU.push({
          stringValue: OF
        })
      }
      return UU.length > pU && FU.push({
        stringValue: FF
      }), FU
    }

    function tp(UU, jU, eU, nU) {
      const FU = [];
      for (const OU in UU)
        if (Wp.call(UU, OU)) {
          if (!OU) {
            null == jU || jU.debug("Dropping an attribute with an empty key");
            continue
          }
          if (FU.length >= 1e3 || 0 >= eU.remainingNodes) {
            null == jU || jU.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const pU = UU[OU];
            if (Ne(pU) || Le(pU)) continue;
            FU.push({
              key: pF(OU),
              value: zp(pU, jU, eU, nU)
            })
          } catch (UU) {
            FU.push({
              key: pF(OU),
              value: {
                stringValue: OF
              }
            })
          }
        } return FU
    }

    function Hp(UU, jU, eU) {
      return DF(DF(DF(DF({}, KF({}, UU.resourceAttributes)), {}, {
        "service.name": UU.serviceName || "unknown_service"
      }, UU.environment && {
        "deployment.environment": UU.environment
      }), UU.serviceVersion && {
        "service.version": UU.serviceVersion
      }), {}, {
        "telemetry.sdk.name": jU,
        "telemetry.sdk.version": eU
      })
    }
    const Dp = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function Rp(UU, jU) {
      const eU = KF({}, UU),
        nU = {};
      for (const FU of Dp)({}).hasOwnProperty.call(eU, FU) && (nU[FU] = eU[FU], delete eU[FU]);
      return [...ap(eU, jU), ...ap(nU, jU)]
    }
    const Lp = {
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
      Sp = {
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
      cp = Sp.info;

    function Np(UU) {
      try {
        return pF(String(UU))
      } catch (UU) {
        return OF
      }
    }

    function Xp(UU, jU, eU, nU) {
      const FU = UU.level || "info",
        {
          text: OU,
          number: pU
        } = Sp[FU] || cp,
        KU = function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(UU) + "000000"
        }(oe(nU) ? nU : void 0),
        TU = {};
      jU.distinctId && (TU.posthogDistinctId = jU.distinctId), jU.sessionId && (TU.sessionId = jU.sessionId), jU.windowId && (TU["window.id"] = jU.windowId), Xe(jU.sessionStartTimestamp) || (TU.sessionStartTimestamp = String(jU.sessionStartTimestamp)), Xe(jU.lastActivityTimestamp) || (TU.lastActivityTimestamp = String(jU.lastActivityTimestamp)), jU.currentUrl && (TU["url.full"] = jU.currentUrl), jU.screenName && (TU["screen.name"] = jU.screenName), jU.appState && (TU["app.state"] = jU.appState), jU.activeFeatureFlags && jU.activeFeatureFlags.length > 0 && (TU.feature_flags = jU.activeFeatureFlags);
      const wU = DF({}, TU),
        qU = UU.attributes;
      if (qU) {
        let UU = [];
        try {
          UU = Object.keys(qU)
        } catch (jU) {
          UU = []
        }
        for (const eU of UU) {
          let UU;
          try {
            UU = qU[eU]
          } catch (jU) {
            UU = OF
          }
          Object.defineProperty(wU, eU, {
            value: UU,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const uU = {
        timeUnixNano: KU,
        observedTimeUnixNano: KU,
        severityNumber: pU,
        severityText: OU,
        body: {
          stringValue: Np(UU.body)
        },
        attributes: ap(wU, eU)
      };
      return UU.trace_id && (uU.traceId = UU.trace_id), UU.span_id && (uU.spanId = UU.span_id), Le(UU.trace_flags) || (uU.flags = UU.trace_flags), uU
    }

    function op(UU, jU, eU) {
      return Hp(UU, jU, eU)
    }

    function Ep(UU, jU, eU, nU) {
      return {
        resourceLogs: [{
          resource: {
            attributes: Rp(jU)
          },
          scopeLogs: [{
            scope: {
              name: eU,
              version: nU
            },
            logRecords: UU
          }]
        }]
      }
    }
    var Bp = class {
      constructor(UU) {
        this._onFire = UU, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(UU) {
        this.clear(), this._firesAt = Date.now() + UU, this._timer = WF((() => {
          this._timer = void 0, this._onFire()
        }), UU)
      }
      armNoEarlierThan(UU) {
        this._timer && Date.now() + UU <= this._firesAt || this.arm(UU)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function Zp() {
      return .75 + .5 * Math.random()
    }

    function rp(UU, jU, eU, nU) {
      const FU = Math.min(Math.max(0, jU - 1), 6),
        OU = UU * Math.pow(2, FU);
      return Math.round((void 0 === nU ? OU : Math.min(OU, Math.max(nU, UU))) * eU)
    }
    var Yp = class {
      constructor(UU, jU, eU, nU, FU) {
        let OU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          pU = arguments.length > 6 ? arguments[6] : void 0;
        var KU;
        this._instance = UU, this._config = jU, this._logger = eU, this._getContext = nU, this._onReady = FU, this._waitForStoragePersist = OU, this._scopeName = pU, this._flushTimer = new Bp((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new wF, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = jU.maxBufferSize, this._maxQueueSize = Math.max(null !== (KU = jU.maxQueueSize) && void 0 !== KU ? KU : jU.maxBufferSize, jU.maxBufferSize), this._flushIntervalMs = jU.flushIntervalMs, this._maxBatchRecordsPerPost = jU.maxBatchRecordsPerPost, this._rateCapWindowMs = jU.rateCapWindowMs, this._maxLogsPerInterval = jU.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(Te.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(UU, jU) {
        var eU;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == UU ? void 0 : UU.body)) return;
        const nU = this._runBeforeSend(UU);
        if (null === nU) return;
        if (!nU.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const FU = {
          record: Xp(nU, null !== (eU = null == jU ? void 0 : jU.context) && void 0 !== eU ? eU : this._getContext(), this._logger, null == jU ? void 0 : jU.occurredAtMs)
        };
        this._onReady((() => this._enqueue(FU)))
      }
      _runBeforeSend(UU) {
        const jU = this._config.beforeSend;
        if (!jU) return UU;
        const eU = te(jU) ? jU : [jU];
        let nU = UU;
        for (const FU of eU) try {
          const UU = FU(nU);
          if (!UU) return this._logger.info("Log was rejected in beforeSend function"), null;
          nU = UU
        } catch (UU) {
          return this._logger.error("Error in beforeSend function for log:", UU), null
        }
        return nU
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const UU = Date.now(),
          jU = UU - this._intervalWindowStart;
        return this._rateCapWindowMs > jU && jU >= 0 || (this._intervalWindowStart = UU, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var UU = this;
        return Ce((function*() {
          if (!UU._instance.isDisabled) return UU._flushPromise || (UU._flushPromise = UU._flushInner().finally((() => {
            UU._flushPromise = null
          }))), UU._flushPromise
        }))()
      }
      _flushInner() {
        var UU = this;
        return Ce((function*() {
          var jU;
          UU._flushTimer.clear();
          let eU = null !== (jU = UU._instance.getPersistedProperty(Te.LogsQueue)) && void 0 !== jU ? jU : [];
          if (0 === eU.length) return;
          const nU = eU.length;
          let FU = 0;
          for (; eU.length > 0 && nU > FU;) {
            var OU, pU;
            const jU = UU._queueGeneration;
            UU._evictedSinceAdvance = 0;
            const nU = Math.min(eU.length, UU._maxBatchRecordsPerPost),
              KU = eU.slice(0, nU),
              TU = Ep(KU.map((UU => UU.record)), UU._buildResourceAttributes(), null !== (OU = UU._scopeName) && void 0 !== OU ? OU : UU._instance.getLibraryId(), UU._instance.getLibraryVersion()),
              wU = yield UU._instance._sendLogsBatch(TU);
            if (UU._queueGeneration !== jU) return;
            if ("too-large" === wU.kind && KU.length > 1) UU._maxBatchRecordsPerPost = Math.max(1, Math.floor(KU.length / 2)), UU._logger.warn(`Logs batch of size ${KU.length} was too large for the ingestion endpoint, reducing batch size to ${UU._maxBatchRecordsPerPost}`);
            else {
              if (UU._retryAfter.record(wU), UU._flushTimer.pending && UU._flushTimer.arm(Math.max(UU._flushIntervalMs, UU._retryAfter.remainingMs())), "retry-later" === wU.kind) throw wU.error;
              if ("too-large" === wU.kind ? UU._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === wU.kind && UU._config.maxBatchRecordsPerPost > UU._maxBatchRecordsPerPost && (UU._maxBatchRecordsPerPost = Math.min(UU._config.maxBatchRecordsPerPost, UU._maxBatchRecordsPerPost + 1)), yield UU._persistQueueAdvance(KU.length), eU = null !== (pU = UU._instance.getPersistedProperty(Te.LogsQueue)) && void 0 !== pU ? pU : [], FU += KU.length, "fatal" === wU.kind) throw wU.error
            }
          }
        }))()
      }
      _persistQueueAdvance(UU) {
        var jU = this;
        return Ce((function*() {
          var eU;
          const nU = Math.max(0, UU - jU._evictedSinceAdvance),
            FU = null !== (eU = jU._instance.getPersistedProperty(Te.LogsQueue)) && void 0 !== eU ? eU : [];
          jU._instance.setPersistedProperty(Te.LogsQueue, FU.slice(nU)), yield jU._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return op(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(UU) {
        var jU;
        if (this._instance.optedOut) return;
        const eU = null !== (jU = this._instance.getPersistedProperty(Te.LogsQueue)) && void 0 !== jU ? jU : [];
        this._maxQueueSize > eU.length || (eU.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), eU.push(UU), this._instance.setPersistedProperty(Te.LogsQueue, eU), this._maxBufferSize > eU.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(rp(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const UU = this._instance.getPersistedProperty(Te.LogsQueue);
        return !!UU && UU.length > 0
      }
      shutdown(UU) {
        var jU = this;
        return Ce((function*() {
          jU._flushTimer.clear();
          const eU = jU.flush().catch((() => {}));
          void 0 !== UU ? yield aF(eU, UU): yield eU
        }))()
      }
      flushWithTimeout(UU) {
        var jU = this;
        return Ce((function*() {
          const eU = jU.flush();
          yield aF(eU, UU, (() => {
            eU.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (UU => {
          this._consecutiveFlushFailures++, this._flushJitter = Zp(), this._logger.error("PostHog logs flush failed:", UU)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const Ip = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function Gp(UU) {
      return String(UU) + "000000"
    }

    function hp(UU, jU, eU, nU) {
      let FU = "";
      return nU && (FU = Object.keys(nU).sort().map((UU => `${JSON.stringify(UU)}:${JSON.stringify(nU[UU])}`)).join(",")), `${UU}\0${jU}\0${null!=eU?eU:""}\0${FU}`
    }
    var Vp = class {
      constructor(UU, jU, eU) {
        this._instance = UU, this._config = jU, this._logger = eU, this._series = new Map, this._flushTimer = new Bp((() => this.flush().catch((UU => {
          this._logger.error("Metrics flush failed:", UU)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new wF, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          eU = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: UU,
          type: "count",
          value: jU,
          unit: null == eU ? void 0 : eU.unit,
          attributes: null == eU ? void 0 : eU.attributes
        })
      }
      gauge(UU, jU, eU) {
        this._capture({
          name: UU,
          type: "gauge",
          value: jU,
          unit: null == eU ? void 0 : eU.unit,
          attributes: null == eU ? void 0 : eU.attributes
        })
      }
      histogram(UU, jU, eU) {
        this._capture({
          name: UU,
          type: "histogram",
          value: jU,
          unit: null == eU ? void 0 : eU.unit,
          attributes: null == eU ? void 0 : eU.attributes
        })
      }
      flush() {
        var UU = this;
        const jU = this._flushPromise,
          eU = function() {
            var eU = Ce((function*() {
              jU && (yield jU.catch((() => {}))), yield UU._doFlush()
            }));
            return function() {
              return eU.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === eU && (this._flushPromise = null)
          }));
        return this._flushPromise = eU, eU
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const UU = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(UU)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(UU) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const jU = this._runBeforeSend(UU);
        if (null === jU) return;
        if (!jU.name || "string" != typeof jU.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof jU.value || !Number.isFinite(jU.value)) return void this._logger.warn(`Dropping metric '${jU.name}': value must be a finite number`);
        if ("count" === jU.type && 0 > jU.value) return void this._logger.warn(`Dropping count '${jU.name}': counters are monotonic, value must be >= 0`);
        let eU, nU;
        try {
          eU = jU.attributes ? DF({}, jU.attributes) : void 0, nU = hp(jU.type, jU.name, jU.unit, eU)
        } catch (UU) {
          return void this._logger.warn(`Dropping metric '${jU.name}': attributes could not be serialized`, UU)
        }
        let FU = this._series.get(nU);
        if (!FU) {
          if (!this._admitNewSeries()) return;
          FU = {
            name: jU.name,
            type: jU.type,
            unit: jU.unit,
            attributes: eU,
            windowStartMs: Date.now()
          }, this._series.set(nU, FU)
        }
        const OU = this._typeByName.get(jU.name);
        void 0 === OU ? this._typeByName.set(jU.name, jU.type) : OU === jU.type || this._typeCollisionWarned.has(jU.name) || (this._typeCollisionWarned.add(jU.name), this._logger.warn(`Metric name '${jU.name}' is already used as a ${OU}; recording it as a ${jU.type} too will blend both series in charts. Use a distinct name.`)), this._fold(FU, jU.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(UU, jU) {
        switch (UU.type) {
          case "count":
            var eU;
            UU.total = (null !== (eU = UU.total) && void 0 !== eU ? eU : 0) + jU;
            break;
          case "gauge":
            UU.last = jU;
            break;
          case "histogram": {
            UU.hist || (UU.hist = {
              count: 0,
              sum: 0,
              min: jU,
              max: jU,
              bucketCounts: new Array(Ip.length + 1).fill(0)
            });
            const eU = UU.hist;
            eU.count += 1, eU.sum += jU, eU.min = Math.min(eU.min, jU), eU.max = Math.max(eU.max, jU), eU.bucketCounts[function(UU, jU) {
              for (let eU = 0; jU.length > eU; eU++)
                if (jU[eU] >= UU) return eU;
              return jU.length
            }(jU, Ip)] += 1;
            break
          }
        }
      }
      _runBeforeSend(UU) {
        const jU = this._config.beforeSend;
        if (!jU) return UU;
        const eU = te(jU) ? jU : [jU];
        let nU = UU;
        for (const FU of eU) try {
          const UU = FU(nU);
          if (!UU) return this._logger.info("Metric was rejected in beforeSend function"), null;
          nU = UU
        } catch (UU) {
          return this._logger.error("Error in beforeSend function for metric:", UU), null
        }
        return nU
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(rp(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var UU = this;
        return Ce((function*() {
          if (UU._flushTimer.clear(), 0 === UU._series.size) return;
          const jU = UU._series;
          UU._series = new Map, UU._seriesCapWarned = !1, UU._typeByName = new Map, UU._typeCollisionWarned = new Set;
          const eU = UU._generation,
            nU = yield UU._instance._sendMetricsBatch(UU._buildPayload(jU));
          if (eU === UU._generation) switch (UU._retryAfter.record(nU), "retry-later" === nU.kind ? (UU._consecutiveFlushFailures++, UU._flushJitter = Zp()) : (UU._consecutiveFlushFailures = 0, UU._flushJitter = 1), UU._flushTimer.pending && UU._flushTimer.arm(UU._nextFlushDelay()), nU.kind) {
            case "ok":
              return;
            case "retry-later":
              return UU._mergeWindowBack(jU), void UU._flushTimer.armNoEarlierThan(UU._nextFlushDelay());
            case "too-large":
              return void UU._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void UU._logger.error("Failed to send metrics batch:", nU.error)
          }
        }))()
      }
      _buildPayload(UU) {
        return jU = this._buildMetrics(UU), eU = function(UU, jU, eU) {
          return Hp(UU, jU, eU)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), nU = this._instance.getLibraryId(), FU = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: Rp(eU)
            },
            scopeMetrics: [{
              scope: {
                name: nU,
                version: FU
              },
              metrics: jU
            }]
          }]
        };
        var jU, eU, nU, FU
      }
      _buildMetrics(UU) {
        const jU = Gp(Date.now()),
          eU = new Map;
        for (const pU of UU.values()) {
          var nU;
          const UU = hp(pU.type, pU.name, pU.unit, void 0);
          let KU = eU.get(UU);
          KU || (KU = DF({
            name: pU.name
          }, pU.unit && {
            unit: pU.unit
          }), "count" === pU.type ? KU.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === pU.type ? KU.gauge = {
            dataPoints: []
          } : KU.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, eU.set(UU, KU));
          const TU = ap(null !== (nU = pU.attributes) && void 0 !== nU ? nU : {}, this._logger),
            wU = Gp(pU.windowStartMs);
          if ("count" === pU.type) {
            var FU;
            const UU = {
              attributes: TU,
              startTimeUnixNano: wU,
              timeUnixNano: jU,
              asDouble: null !== (FU = pU.total) && void 0 !== FU ? FU : 0
            };
            KU.sum.dataPoints.push(UU)
          } else if ("gauge" === pU.type) {
            var OU;
            const UU = {
              attributes: TU,
              timeUnixNano: jU,
              asDouble: null !== (OU = pU.last) && void 0 !== OU ? OU : 0
            };
            KU.gauge.dataPoints.push(UU)
          } else pU.hist && KU.histogram.dataPoints.push({
            attributes: TU,
            startTimeUnixNano: wU,
            timeUnixNano: jU,
            count: pU.hist.count,
            sum: pU.hist.sum,
            min: pU.hist.min,
            max: pU.hist.max,
            bucketCounts: pU.hist.bucketCounts,
            explicitBounds: Ip
          })
        }
        return Array.from(eU.values())
      }
      _mergeWindowBack(UU) {
        for (const [nU, FU] of UU) {
          const UU = this._series.get(nU);
          if (UU) switch (UU.windowStartMs = Math.min(UU.windowStartMs, FU.windowStartMs), UU.type) {
            case "count":
              var jU, eU;
              UU.total = (null !== (jU = UU.total) && void 0 !== jU ? jU : 0) + (null !== (eU = FU.total) && void 0 !== eU ? eU : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (FU.hist)
                if (UU.hist) {
                  UU.hist.count += FU.hist.count, UU.hist.sum += FU.hist.sum, UU.hist.min = Math.min(UU.hist.min, FU.hist.min), UU.hist.max = Math.max(UU.hist.max, FU.hist.max);
                  for (let jU = 0; UU.hist.bucketCounts.length > jU; jU++) UU.hist.bucketCounts[jU] += FU.hist.bucketCounts[jU]
                } else UU.hist = FU.hist
          } else this._admitNewSeries() && this._series.set(nU, FU)
        }
      }
    };
    const yp = function(UU) {
        let {
          debugEnabled: jU
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const eU = {
          _log(eU) {
            let nU;
            try {
              nU = typeof window > "u" ? void 0 : window
            } catch (UU) {
              return
            }
            for (var OU = arguments.length, pU = new Array(OU > 1 ? OU - 1 : 0), KU = 1; KU < OU; KU++) pU[KU - 1] = arguments[KU];
            nU && (FU.DEBUG || nU.POSTHOG_DEBUG || jU) && !Le(nU.console) && nU.console && ("__rrweb_original__" in nU.console[eU] ? nU.console[eU].__rrweb_original__ : nU.console[eU])(UU, ...pU)
          },
          debug() {
            for (var UU = arguments.length, jU = new Array(UU), nU = 0; nU < UU; nU++) jU[nU] = arguments[nU];
            eU._log("debug", ...jU)
          },
          info() {
            for (var UU = arguments.length, jU = new Array(UU), nU = 0; nU < UU; nU++) jU[nU] = arguments[nU];
            eU._log("log", ...jU)
          },
          warn() {
            for (var UU = arguments.length, jU = new Array(UU), nU = 0; nU < UU; nU++) jU[nU] = arguments[nU];
            eU._log("warn", ...jU)
          },
          error() {
            for (var UU = arguments.length, jU = new Array(UU), nU = 0; nU < UU; nU++) jU[nU] = arguments[nU];
            eU._log("error", ...jU)
          },
          critical() {
            for (var jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
            console.error(UU, ...eU)
          },
          uninitializedWarning(UU) {
            eU.error(`You must initialize PostHog before calling ${UU}`)
          },
          createLogger: (jU, eU) => yp(`${UU} ${jU}`, eU)
        };
        return eU
      },
      ip = yp("[PostHog.js]"),
      gp = ip.createLogger;

    function Qp(UU, jU) {
      te(UU) && UU.forEach(jU)
    }

    function Cp(UU, jU) {
      if (!Xe(UU))
        if (te(UU)) UU.forEach(jU);
        else if ((UU => UU instanceof FormData)(UU)) UU.forEach(((UU, eU) => jU(UU, eU)));
      else
        for (const eU in UU) ze.call(UU, eU) && jU(UU[eU], eU)
    }
    const mp = function(UU) {
      for (var jU = arguments.length, eU = new Array(jU > 1 ? jU - 1 : 0), nU = 1; nU < jU; nU++) eU[nU - 1] = arguments[nU];
      for (const FU of eU)
        for (const jU in FU) void 0 !== FU[jU] && (UU[jU] = FU[jU]);
      return UU
    };

    function kp(UU) {
      const jU = Object.keys(UU);
      let eU = jU.length;
      const nU = new Array(eU);
      for (; eU--;) nU[eU] = [jU[eU], UU[jU[eU]]];
      return nU
    }
    const sp = function(UU) {
        return function() {
          try {
            for (var jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
            return UU.apply(this, eU)
          } catch (UU) {
            ip.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), ip.critical(UU)
          }
        }
      },
      bp = function(UU) {
        const jU = {};
        return Cp(UU, (function(UU, eU) {
          (Se(UU) && UU.length > 0 || oe(UU)) && (jU[eU] = UU)
        })), jU
      };

    function Mp(UU) {
      const jU = DF({}, UU);
      for (const eU of ["name", "message", "stack", "cause", "errors"]) try {
        eU in UU && (jU[eU] = UU[eU])
      } catch (UU) {}
      return jU
    }
    const xp = ["herokuapp.com", "vercel.app", "netlify.app"];

    function vp(UU) {
      const jU = null == UU ? void 0 : UU.hostname;
      if (!Se(jU)) return !1;
      const eU = jU.split(".").slice(-2).join(".");
      for (const nU of xp)
        if (eU === nU) return !1;
      return !0
    }

    function Pp(UU, jU, eU, nU) {
      const {
        capture: FU = !1,
        passive: OU = !0
      } = null != nU ? nU : {};
      null == UU || UU.addEventListener(jU, eU, {
        capture: FU,
        passive: OU
      })
    }

    function dp(UU) {
      return "ph_toolbar_internal" === UU.name
    }
    const UK = UU => {
      if (dj) {
        try {
          const jU = UU + "=",
            eU = dj.cookie.split(";").filter((UU => UU.length));
          for (let UU = 0; eU.length > UU; UU++) {
            let nU = eU[UU];
            for (;
              " " == nU.charAt(0);) nU = nU.substring(1, nU.length);
            if (0 === nU.indexOf(jU)) return decodeURIComponent(nU.substring(jU.length, nU.length))
          }
        } catch (UU) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(UU) {
      return 0 > UU ? Math.ceil(UU) : Math.floor(UU)
    }), Number.isInteger || (Number.isInteger = function(UU) {
      return oe(UU) && isFinite(UU) && Math.floor(UU) === UU
    });
    var jK = class UU {
        constructor(UU) {
          if (this.bytes = UU, 16 !== UU.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(jU, eU, nU, FU) {
          if (!Number.isInteger(jU) || !Number.isInteger(eU) || !Number.isInteger(nU) || !Number.isInteger(FU) || 0 > jU || 0 > eU || 0 > nU || 0 > FU || jU > 0xffffffffffff || eU > 4095 || nU > 1073741823 || FU > 4294967295) throw new RangeError("invalid field value");
          const OU = new Uint8Array(16);
          return OU[0] = jU / Math.pow(2, 40), OU[1] = jU / Math.pow(2, 32), OU[2] = jU / Math.pow(2, 24), OU[3] = jU / Math.pow(2, 16), OU[4] = jU / 256, OU[5] = jU, OU[6] = 112 | eU >>> 8, OU[7] = eU, OU[8] = 128 | nU >>> 24, OU[9] = nU >>> 16, OU[10] = nU >>> 8, OU[11] = nU, OU[12] = FU >>> 24, OU[13] = FU >>> 16, OU[14] = FU >>> 8, OU[15] = FU, new UU(OU)
        }
        toString() {
          let UU = "";
          for (let jU = 0; this.bytes.length > jU; jU++) UU = UU + (this.bytes[jU] >>> 4).toString(16) + (15 & this.bytes[jU]).toString(16), 3 !== jU && 5 !== jU && 7 !== jU && 9 !== jU || (UU += "-");
          if (36 !== UU.length) throw new Error("Invalid UUIDv7 was generated");
          return UU
        }
        clone() {
          return new UU(this.bytes.slice(0))
        }
        equals(UU) {
          return 0 === this.compareTo(UU)
        }
        compareTo(UU) {
          for (let jU = 0; 16 > jU; jU++) {
            const eU = this.bytes[jU] - UU.bytes[jU];
            if (0 !== eU) return Math.sign(eU)
          }
          return 0
        }
      },
      eK = class {
        generate() {
          const UU = this.generateOrAbort();
          if (!Le(UU)) return UU;
          {
            this._timestamp = 0;
            const UU = this.generateOrAbort();
            if (Le(UU)) throw new Error("Could not generate UUID after timestamp reset");
            return UU
          }
        }
        generateOrAbort() {
          const UU = (() => {
            const UU = Date.now();
            return oe(UU) && isFinite(UU) ? Math.min(Math.max(Math.floor(UU), 0), 0xffffffffffff) : 0
          })();
          if (UU > this._timestamp) this._timestamp = UU, this._resetCounter();
          else {
            if (this._timestamp >= UU + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return jK.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new FK
        }
      };
    let nK = UU => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let jU = 0; UU.length > jU; jU++) UU[jU] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return UU
    };
    xj && !Le(xj.crypto) && crypto.getRandomValues && (nK = UU => crypto.getRandomValues(UU));
    var FK = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (nK(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let OK;
    const pK = () => KK().toString(),
      KK = () => (OK || (OK = new eK)).generate();
    let TK = "";
    const wK = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let qK = null;
    const uK = {
      _is_supported() {
        if (!Ne(qK)) return qK;
        if (qK = !1, dj) try {
          const UU = `__ph_cookie_support_${pK()}`;
          uK._set(UU, "xyz"), qK = '"xyz"' === UK(UU), uK._remove(UU)
        } catch (nU) {
          qK = !1
        }
        return qK
      },
      _error(UU) {
        ip.error("cookieStore error: " + UU)
      },
      _get: UK,
      _parse(UU) {
        let jU;
        try {
          jU = JSON.parse(uK._get(UU)) || {}
        } catch (UU) {}
        return jU
      },
      _set(UU, jU, eU, nU, FU) {
        if (!dj) return !1;
        try {
          let OU = "",
            pU = "";
          const KU = function(UU, jU) {
            if (jU) {
              let jU = function(UU) {
                let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dj;
                if (TK) return TK;
                if (!jU) return "";
                if (["localhost", "127.0.0.1"].includes(UU)) return "";
                const eU = UU.split(".");
                let nU = Math.min(eU.length, 8);
                const FU = "dmn_chk_" + pK();
                for (; !TK && nU--;) {
                  const UU = eU.slice(nU).join("."),
                    OU = FU + "=1;domain=." + UU + ";path=/";
                  jU.cookie = OU + ";max-age=3", jU.cookie.includes(FU) && (jU.cookie = OU + ";max-age=0", TK = UU)
                }
                return TK
              }(UU);
              if (!jU) {
                const eU = (UU => {
                  const jU = UU.match(wK);
                  return jU ? jU[0] : ""
                })(UU);
                eU !== jU && ip.info("Warning: cookie subdomain discovery mismatch", eU, jU), jU = eU
              }
              return jU ? "; domain=." + jU : ""
            }
            return ""
          }(dj.location.hostname, nU);
          if (eU) {
            const UU = new Date;
            UU.setTime(UU.getTime() + 864e5 * eU), OU = "; expires=" + UU.toUTCString()
          }
          FU && (pU = "; secure");
          const TU = UU + "=" + encodeURIComponent(JSON.stringify(jU)) + OU + "; SameSite=Lax; path=/" + KU + pU;
          return TU.length > 3686.4 && ip.warn("cookieStore warning: large cookie, len=" + TU.length), dj.cookie = TU, !0
        } catch (UU) {
          return !1
        }
      },
      _remove(UU, jU) {
        if ((null == dj ? void 0 : dj.cookie) && (!jU || !Ne(UK(UU)))) try {
          uK._set(UU, "", -1, jU)
        } catch (UU) {
          return
        }
      }
    };
    let AK = null;
    const lK = {
        _is_supported() {
          if (!Ne(AK)) return AK;
          let UU = !0;
          if (Le(xj)) UU = !1;
          else try {
            const jU = "__mplssupport__";
            lK._set(jU, "xyz"), '"xyz"' !== lK._get(jU) && (UU = !1), lK._remove(jU)
          } catch (FU) {
            UU = !1
          }
          return UU || ip.error("localStorage unsupported; falling back to cookie store"), AK = UU, UU
        },
        _error(UU) {
          ip.error("localStorage error: " + UU)
        },
        _get(UU) {
          try {
            return null == xj ? void 0 : xj.localStorage.getItem(UU)
          } catch (UU) {
            lK._error(UU)
          }
          return null
        },
        _parse(UU) {
          try {
            return JSON.parse(lK._get(UU)) || {}
          } catch (UU) {}
          return null
        },
        _set(UU, jU) {
          try {
            return null == xj || xj.localStorage.setItem(UU, JSON.stringify(jU)), !0
          } catch (UU) {
            lK._error(UU)
          }
          return !1
        },
        _remove(UU) {
          try {
            null == xj || xj.localStorage.removeItem(UU)
          } catch (UU) {
            lK._error(UU)
          }
        }
      },
      JK = [WU, KU, lU, TU, fU, uU, qU, wU, aU],
      WK = [SU, LU, PU, dU, Sj, Lj, EU, fj],
      aK = UU => UU + "_cpm",
      zK = ["__proto__", "constructor", "prototype"],
      fK = UU => {
        if (!De(UU)) return {};
        const jU = {};
        return Object.keys(UU).forEach((eU => {
          -1 === zK.indexOf(eU) && (jU[eU] = UU[eU])
        })), jU
      },
      tK = function(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const eU = {};
        return [...WK, ...jU].forEach((jU => {
          const nU = UU[jU];
          Le(nU) || Ne(nU) || "" === nU || (eU[jU] = nU)
        })), eU
      },
      HK = UU => {
        let jU = 5381,
          eU = 2166136261;
        for (let nU = 0; UU.length > nU; nU++) {
          const FU = UU.charCodeAt(nU);
          jU = 33 * jU ^ FU, eU = Math.imul(eU ^ FU, 16777619)
        }
        return UU.length.toString(36) + "." + (jU >>> 0).toString(36) + "." + (eU >>> 0).toString(36)
      },
      DK = (UU, jU) => ({
        p: jU,
        f: HK(JSON.stringify(UU))
      }),
      RK = (UU, jU) => {
        if (!jU) return {
          properties: [],
          isValid: !1
        };
        try {
          const eU = uK._parse(aK(UU)),
            nU = (null == eU ? void 0 : eU.f) === HK(jU) && te(eU.p);
          return {
            properties: nU ? eU.p : [],
            isValid: nU
          }
        } catch (UU) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      LK = (UU, jU) => jU + "|" + (uK._get(aK(UU)) || ""),
      SK = {},
      cK = {
        _is_supported: () => !0,
        _error(UU) {
          ip.error("memoryStorage error: " + UU)
        },
        _get: UU => UU in SK ? SK[UU] : null,
        _parse: UU => UU in SK ? SK[UU] : null,
        _set: (UU, jU) => (SK[UU] = jU, !0),
        _remove(UU) {
          delete SK[UU]
        }
      };
    let NK = null;
    const XK = {
      _is_supported() {
        if (!Ne(NK)) return NK;
        if (NK = !0, Le(xj)) NK = !1;
        else try {
          const UU = "__support__";
          XK._set(UU, "xyz"), '"xyz"' !== XK._get(UU) && (NK = !1), XK._remove(UU)
        } catch (nU) {
          NK = !1
        }
        return NK
      },
      _error(UU) {
        ip.error("sessionStorage error: ", UU)
      },
      _get(UU) {
        try {
          return null == xj ? void 0 : xj.sessionStorage.getItem(UU)
        } catch (UU) {
          XK._error(UU)
        }
        return null
      },
      _parse(UU) {
        try {
          return JSON.parse(XK._get(UU)) || null
        } catch (UU) {}
        return null
      },
      _set(UU, jU) {
        try {
          return null == xj || xj.sessionStorage.setItem(UU, JSON.stringify(jU)), !0
        } catch (UU) {
          XK._error(UU)
        }
        return !1
      },
      _remove(UU) {
        try {
          null == xj || xj.sessionStorage.removeItem(UU)
        } catch (UU) {
          XK._error(UU)
        }
      }
    };
    var oK = class {
      constructor(UU) {
        this._instance = UU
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
      optInOut(UU) {
        this.qFU._set(this._storageKey, UU ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.qFU._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: UU,
          opt_out_capturing_cookie_prefix: jU,
          consent_persistence_name: eU
        } = this._instance.config;
        return eU || (jU ? jU + UU : "__ph_opt_in_out_" + UU)
      }
      get _storedConsent() {
        const UU = this.qFU._get(this._storageKey);
        return ie(UU) ? 1 : Ae(ge, UU) ? 0 : -1
      }
      get qFU() {
        const UU = this._config.opt_out_capturing_persistence_type,
          jU = "localStorage" === UU ? lK : uK,
          eU = jU._is_supported() ? jU : cK;
        if (!this._persistentStore || this._persistentStore !== eU) {
          this._persistentStore = eU;
          const jU = "localStorage" === UU ? uK : lK;
          jU._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(ie(jU._get(this._storageKey))), jU._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == Pj ? void 0 : Pj.doNotTrack, null == Pj ? void 0 : Pj.msDoNotTrack, Ke.doNotTrack, null == Pj ? void 0 : Pj.globalPrivacyControl].some((UU => ie(UU)))
      }
    };

    function EK(UU, jU) {
      var eU;
      const nU = null == UU || null === (eU = UU.config) || void 0 === eU ? void 0 : eU.get_current_url;
      if (!He(nU)) return jU;
      try {
        const UU = nU(jU);
        return Se(UU) && UU ? UU : jU
      } catch (UU) {
        return ip.error("Error in get_current_url, falling back to window.location.href", UU), jU
      }
    }

    function BK(UU) {
      var jU;
      return UU instanceof Element && ("__POSTHOG_TOOLBAR__" === UU.id || !!(null === (jU = UU.closest) || void 0 === jU ? void 0 : jU.call(UU, ".toolbar-global-fade-container")))
    }

    function ZK(UU) {
      return !!UU && 1 === UU.nodeType
    }

    function rK(UU, jU) {
      return !!UU && !!UU.tagName && UU.tagName.toLowerCase() === jU.toLowerCase()
    }

    function YK(UU) {
      return !!UU && 3 === UU.nodeType
    }

    function IK(UU) {
      return !!UU && 11 === UU.nodeType && ZK(UU.host)
    }

    function GK(UU) {
      return UU ? le(UU).split(/\s+/) : []
    }

    function hK(UU, jU) {
      const eU = function(UU) {
        var jU;
        const eU = null == xj || null === (jU = xj.location) || void 0 === jU ? void 0 : jU.href;
        return Le(eU) ? void 0 : EK(UU, eU)
      }(jU);
      return !!(eU && UU && UU.some((UU => eU.match(UU))))
    }

    function VK(UU) {
      let jU = "";
      switch (typeof UU.className) {
        case "string":
          jU = UU.className;
          break;
        case "object":
          jU = (UU.className && "baseVal" in UU.className ? UU.className.baseVal : null) || UU.getAttribute("class") || "";
          break;
        default:
          jU = ""
      }
      return GK(jU)
    }

    function yK(UU) {
      return Xe(UU) ? null : le(UU).split(/(\s+)/).filter((UU => aT(UU))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function iK(UU) {
      let jU = "";
      return KT(UU) && !TT(UU) && UU.childNodes && UU.childNodes.length && Cp(UU.childNodes, (function(UU) {
        var eU;
        YK(UU) && UU.textContent && (jU += null !== (eU = yK(UU.textContent)) && void 0 !== eU ? eU : "")
      })), le(jU)
    }

    function gK(UU) {
      var jU;
      return Le(UU.target) ? UU.srcElement || null : (null === (jU = UU.target) || void 0 === jU ? void 0 : jU.shadowRoot) ? UU.composedPath()[0] || null : UU.target || null
    }
    const QK = ["a", "button", "form", "input", "select", "textarea", "label"];

    function CK(UU, jU) {
      const eU = UU.matches || UU.matchesSelector || UU.msMatchesSelector || UU.mozMatchesSelector || UU.webkitMatchesSelector || UU.oMatchesSelector;
      try {
        return !!eU && eU.call(UU, jU)
      } catch (UU) {
        return !1
      }
    }

    function mK(UU, jU) {
      if (Le(jU)) return !0;
      for (const eU of UU)
        if (jU.some((UU => CK(eU, UU)))) return !0;
      return !1
    }

    function kK(UU) {
      const jU = UU.parentNode;
      return !(!jU || !ZK(jU)) && jU
    }
    const sK = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      bK = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      MK = [...bK, "+", "-", "\u2212", "\u2013"],
      xK = MK.length + 10,
      vK = ["button", "a", "input", "select", "textarea", "label"],
      PK = ["button", "link", "tab", "menuitem", "option"],
      dK = (UU, jU) => /[a-z0-9]/i.test(jU) ? Ae(MK, jU) ? new RegExp(`\\b${jU}\\b`).test(UU) : UU.includes(jU) : UU === jU,
      UT = UU => Ae(vK, UU.tagName.toLowerCase()) || Ae(PK, (UU.getAttribute("role") || "").toLowerCase());

    function jT(UU) {
      let jU = "",
        eU = "";
      const nU = UU => {
        ZK(UU) && KT(UU) && !TT(UU) && (jU += ` ${iK(UU)}`, eU = eU || UU.getAttribute("aria-label") || "", Cp(UU.childNodes, nU))
      };
      nU(UU), jU = le(jU.replace(/\s+/g, " "));
      const FU = (aT(jU) ? jU : "").toLowerCase(),
        OU = UU.getAttribute("aria-label") || (FU ? "" : eU);
      return {
        safeText: FU,
        ariaLabel: le(OU).toLowerCase()
      }
    }
    const eT = [".ph-no-rageclick", ".ph-no-capture"],
      nT = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function FT(UU, jU) {
      if (!xj || OT(UU)) return !1;
      let eU, nU, FU;
      var OU, pU;
      if (Be(jU) ? (eU = !!jU && eT, nU = void 0, FU = !1) : (eU = null !== (OU = null == jU ? void 0 : jU.css_selector_ignorelist) && void 0 !== OU ? OU : eT, nU = null == jU ? void 0 : jU.content_ignorelist, FU = null !== (pU = null == jU ? void 0 : jU.ignore_text_selection) && void 0 !== pU && pU), !1 === eU) return !1;
      if (FU && function(UU) {
          return !(!UU || !ZK(UU)) && (!!rK(UU, "textarea") || (rK(UU, "input") ? Ae(nT, (UU.getAttribute("type") || "").toLowerCase()) : function(UU) {
            var jU;
            if (UU.isContentEditable) return !0;
            const eU = null === (jU = UU.getAttribute) || void 0 === jU ? void 0 : jU.call(UU, "contenteditable");
            return "true" === eU || "" === eU
          }(UU)))
        }(UU)) return !1;
      const {
        targetElementList: KU
      } = pT(UU, !1);
      return !(nU && function(UU, jU) {
        let eU, {
          safeText: nU,
          ariaLabel: FU
        } = jU;
        if (!0 === UU) eU = bK;
        else {
          if (!te(UU)) return !1;
          if (UU.length > xK) return ip.error(`[PostHog] content_ignorelist array cannot exceed ${xK} items. Use css_selector_ignorelist for more complex matching.`), !1;
          eU = UU.map((UU => UU.toLowerCase()))
        }
        return eU.some((UU => dK(nU, UU) || dK(FU, UU)))
      }(nU, function(UU, jU) {
        for (const eU of jU)
          if (UT(eU)) return jT(eU);
        for (const eU of jU) {
          try {
            if ("pointer" !== (null == xj ? void 0 : xj.getComputedStyle(eU).getPropertyValue("cursor"))) break
          } catch (UU) {
            break
          }
          const jU = jT(eU);
          if (jU.safeText || jU.ariaLabel) return jU
        }
        return jT(UU)
      }(UU, KU)) || mK(KU, eU))
    }
    const OT = UU => !UU || rK(UU, "html") || !ZK(UU),
      pT = (UU, jU) => {
        if (!xj || OT(UU)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let eU = !1;
        const nU = [UU];
        let FU = UU;
        for (; FU.parentNode && !rK(FU, "body");) {
          if (IK(FU.parentNode)) {
            nU.push(FU.parentNode.host), FU = FU.parentNode.host;
            continue
          }
          const OU = kK(FU);
          if (!OU) break;
          if (jU || QK.indexOf(OU.tagName.toLowerCase()) > -1) eU = !0;
          else try {
            const UU = xj.getComputedStyle(OU);
            UU && "pointer" === UU.getPropertyValue("cursor") && (eU = !0)
          } catch (UU) {}
          nU.push(OU), FU = OU
        }
        return {
          parentIsUsefulElement: eU,
          targetElementList: nU
        }
      };

    function KT(UU) {
      const jU = new Set;
      let eU = 0;
      for (let OU = UU; OU.parentNode && !rK(OU, "body"); OU = OU.parentNode) {
        if (eU++ >= 1e3 || jU.has(OU)) return !1;
        jU.add(OU);
        const UU = VK(OU);
        if (Ae(UU, "ph-sensitive") || Ae(UU, "ph-no-capture")) return !1
      }
      if (Ae(VK(UU), "ph-include")) return !0;
      const nU = UU.type || "";
      if (Se(nU)) switch (nU.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const FU = UU.name || UU.id || "";
      return !Se(FU) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(FU.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function TT(UU) {
      return !!(rK(UU, "input") && !["button", "checkbox", "submit", "reset"].includes(UU.type) || rK(UU, "select") || rK(UU, "textarea") || "true" === UU.getAttribute("contenteditable"))
    }
    const wT = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      qT = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      uT = [16, 15, 14, 13],
      AT = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      lT = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      JT = /[0-9A-Za-z_]/;

    function WT(UU) {
      let jU = 0,
        eU = !1;
      for (let nU = UU.length - 1; nU >= 0; nU--) {
        let FU = UU.charCodeAt(nU) - 48;
        eU && (FU *= 2, FU > 9 && (FU -= 9)), jU += FU, eU = !eU
      }
      return jU % 10 == 0
    }

    function aT(UU) {
      let jU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (Xe(UU)) return !1;
      if (Se(UU)) {
        if (UU = le(UU), jU ? wT.test((UU || "").replace(/[- ]/g, "")) : function(UU) {
            let jU;
            for (qT.lastIndex = 0; jU = qT.exec(UU);) {
              const UU = jU[2];
              if (!UU) continue;
              const eU = UU.replace(/[- ]/g, "");
              for (let jU = 0; eU.length > jU; jU++)
                for (const UU of uT) {
                  const nU = jU + UU;
                  if (eU.length >= nU) {
                    const UU = eU.slice(jU, nU);
                    if (wT.test(UU) && WT(UU)) return !0
                  }
                }
            }
            return !1
          }(UU)) return !1;
        if (jU ? AT.test(UU) : function(UU) {
            let jU;
            for (lT.lastIndex = 0; jU = lT.exec(UU);) {
              const UU = jU[1],
                eU = jU[3];
              if (!(UU && eU && JT.test(UU) && JT.test(eU))) return !0
            }
            return !1
          }(UU)) return !1
      }
      return !0
    }

    function zT(UU) {
      let jU = iK(UU);
      return jU = `${jU} ${fT(UU)}`.trim(), aT(jU) ? jU : ""
    }

    function fT(UU) {
      let jU = "";
      return UU && UU.childNodes && UU.childNodes.length && Cp(UU.childNodes, (function(UU) {
        var eU;
        if (UU && "span" === (null === (eU = UU.tagName) || void 0 === eU ? void 0 : eU.toLowerCase())) try {
          const eU = iK(UU);
          jU = `${jU} ${eU}`.trim(), UU.childNodes && UU.childNodes.length && (jU = `${jU} ${fT(UU)}`.trim())
        } catch (UU) {
          ip.error("[AutoCapture]", UU)
        }
      })), jU
    }

    function tT(UU) {
      return UU.replace(/"|\\"/g, '\\"')
    }

    function HT(UU) {
      const jU = UU.attr__class;
      if (jU) return te(jU) ? jU : GK(jU)
    }
    const DT = gp("[Dead Clicks]"),
      RT = () => !0,
      LT = UU => {
        var jU;
        const eU = !!(null === (jU = UU.instance.persistence) || void 0 === jU ? void 0 : jU.get_property(iU)),
          nU = UU.instance.config.capture_dead_clicks;
        return Be(nU) ? nU : !!De(nU) || eU
      };
    var ST = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(UU, jU, eU) {
        this.instance = UU, this.isEnabled = jU, this.onCapture = eU, this.startIfEnabledOrStop()
      }
      onRemoteConfig(UU) {
        if (!UU.ok) return;
        const jU = UU.config;
        "captureDeadClicks" in jU && (this.instance.persistence && this.instance.persistence.register({
          [iU]: jU.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(UU) {
        var jU, eU, nU;
        (null === (jU = Ke.__PosthogExtensions__) || void 0 === jU ? void 0 : jU.initDeadClicksAutocapture) ? UU(): null === (eU = Ke.__PosthogExtensions__) || void 0 === eU || null === (nU = eU.loadExternalDependency) || void 0 === nU || nU.call(eU, this.instance, "dead-clicks-autocapture", (jU => {
          jU ? DT.error("failed to load script", jU) : UU()
        }))
      }
      _start() {
        var UU;
        if (dj) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (UU = Ke.__PosthogExtensions__) || void 0 === UU ? void 0 : UU.initDeadClicksAutocapture)) {
            const UU = De(this.instance.config.capture_dead_clicks) ? DF({}, this.instance.config.capture_dead_clicks) : {};
            UU.__onCapture = this.onCapture, this.onCapture && (UU.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = Ke.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, UU), this._lazyLoadedDeadClicksAutocapture.start(dj), DT.info("starting...")
          }
        } else DT.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, DT.info("stopping..."))
      }
    };
    const cT = gp("[SegmentIntegration]");

    function NT(UU, jU) {
      let eU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const nU = UU.config.segment;
      if (!nU) return jU();
      const {
        analytics: FU,
        filterProperties: OU
      } = (UU => He(UU.register))(pU = nU) ? {
        analytics: pU
      } : pU;
      var pU;
      ! function(UU, jU, eU, nU) {
        const FU = jU => {
            const FU = () => jU.anonymousId() || pK();
            UU.config.get_device_id = FU, nU && jU.id() && (UU.register({
              distinct_id: jU.id(),
              $device_id: FU()
            }), UU.persistence.set_property(fj, Qj)), eU(nU ? void 0 : jU.anonymousId() || void 0)
          },
          OU = jU.user();
        "then" in OU && He(OU.then) ? OU.then(FU) : FU(OU)
      }(UU, FU, (eU => {
        FU.register(function(UU, jU) {
          let {
            filterProperties: eU
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || cT.warn("This browser does not have Promise support, and can not use the segment integration");
          const nU = (nU, FU) => {
            if (!FU) return nU;
            const OU = !!jU && nU.event.anonymousId === jU && !nU.event.userId;
            OU || nU.event.userId || nU.event.anonymousId === UU.get_distinct_id() || (cT.info("No userId set, resetting PostHog"), UU.reset()), OU || (jU = void 0), nU.event.userId && nU.event.userId !== UU.get_distinct_id() && (cT.info("UserId set, identifying with PostHog"), UU.identify(nU.event.userId));
            let pU = UU.calculateEventProperties(FU, nU.event.properties);
            if (!Xe(eU)) {
              const UU = nU.event.properties || {},
                jU = {};
              for (const eU of Object.keys(pU)) ze.call(UU, eU) || (jU[eU] = pU[eU]);
              const FU = ((UU, jU) => {
                const eU = te(UU) ? UU : [UU];
                let nU = DF({}, jU);
                for (const FU of eU) try {
                  if (nU = FU(nU), Xe(nU)) return null
                } catch (UU) {
                  return cT.error("Error in Segment filterProperties:", UU), null
                }
                return nU
              })(eU, jU);
              if (Xe(FU)) return nU;
              pU = FU
            }
            return nU.event.properties = Object.assign({}, pU, nU.event.properties), nU
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: UU => nU(UU, UU.event.event),
            page: UU => nU(UU, kj),
            identify: UU => nU(UU, bj),
            screen: UU => nU(UU, "$screen")
          }
        }(UU, eU, {
          filterProperties: OU
        })).then((() => {
          jU()
        }), (UU => {
          cT.error("Failed to register the Segment integration", UU), jU()
        }))
      }), eU)
    }
    const XT = "posthog-js";

    function oT(UU) {
      let {
        organization: jU,
        projectId: eU,
        prefix: nU,
        severityAllowList: FU = ["error"],
        sendExceptionsToPostHog: OU = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return pU => {
        var KU, TU, wU, qU, uU;
        if ("*" !== FU && !FU.includes(pU.level) || !UU.__loaded) return pU;
        pU.tags || (pU.tags = {});
        const AU = UU.requestRouter.endpointFor("ui", `/project/${UU.config.token}/person/${UU.get_distinct_id()}`);
        pU.tags["PostHog Person URL"] = AU, UU.sessionRecordingStarted() && (pU.tags["PostHog Recording URL"] = UU.get_session_replay_url({
          withTimestamp: !0
        }));
        const lU = (null === (KU = pU.exception) || void 0 === KU ? void 0 : KU.values) || [],
          JU = lU.map((UU => DF(DF({}, UU), {}, {
            stacktrace: UU.stacktrace ? DF(DF({}, UU.stacktrace), {}, {
              type: "raw",
              frames: (UU.stacktrace.frames || []).map((UU => DF(DF({}, UU), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          WU = {
            $exception_message: (null === (TU = lU[0]) || void 0 === TU ? void 0 : TU.value) || pU.message,
            $exception_type: null === (wU = lU[0]) || void 0 === wU ? void 0 : wU.type,
            $exception_level: pU.level,
            $exception_list: JU,
            $sentry_event_id: pU.event_id,
            $sentry_exception: pU.exception,
            $sentry_exception_message: (null === (qU = lU[0]) || void 0 === qU ? void 0 : qU.value) || pU.message,
            $sentry_exception_type: null === (uU = lU[0]) || void 0 === uU ? void 0 : uU.type,
            $sentry_tags: pU.tags
          };
        var aU;
        return jU && eU && (WU.$sentry_url = (nU || "https://sentry.io/organizations/") + jU + "/issues/?project=" + eU + "&query=" + pU.event_id), OU && (null === (aU = UU.exceptions) || void 0 === aU || aU.sendExceptionEvent(WU)), pU
      }
    }
    var ET = class {
        constructor(UU, jU, eU, nU, FU, OU) {
          this.name = XT, this.setupOnce = function(pU) {
            pU(oT(UU, {
              organization: jU,
              projectId: eU,
              prefix: nU,
              severityAllowList: FU,
              sendExceptionsToPostHog: null == OU || OU
            }))
          }
        }
      },
      BT = class {
        constructor(UU) {
          this._onSessionIdChange = (UU, jU, eU) => {
            eU && (eU.noSessionId || eU.activityTimeout || eU.sessionPastMaximumLength || eU.crossTabAdoption) && (ip.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: UU,
              changeReason: eU
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = UU, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var UU;
          this._unsubscribeSessionId = null === (UU = this._instance.sessionManager) || void 0 === UU ? void 0 : UU.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var UU;
          null === (UU = this._unsubscribeSessionId) || void 0 === UU || UU.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(UU, jU) {
          var eU;
          const nU = this._previousPageViewProperties(UU, jU);
          return this._currentPageview = {
            pathname: null !== (eU = null == xj ? void 0 : xj.location.pathname) && void 0 !== eU ? eU : "",
            pageViewId: jU,
            timestamp: UU
          }, this._instance.scrollManager.resetContext(), nU
        }
        doPageLeave(UU) {
          var jU;
          return this._previousPageViewProperties(UU, null === (jU = this._currentPageview) || void 0 === jU ? void 0 : jU.pageViewId)
        }
        doEvent() {
          var UU;
          return {
            $pageview_id: null === (UU = this._currentPageview) || void 0 === UU ? void 0 : UU.pageViewId
          }
        }
        _previousPageViewProperties(UU, jU) {
          const eU = this._currentPageview;
          if (!eU) return {
            $pageview_id: jU
          };
          let nU = {
            $pageview_id: jU,
            $prev_pageview_id: eU.pageViewId
          };
          const FU = this._instance.scrollManager.getContext();
          if (FU && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: UU,
              lastScrollY: jU,
              maxScrollY: eU,
              maxContentHeight: OU,
              lastContentY: pU,
              maxContentY: KU
            } = FU;
            if (!(Le(UU) || Le(jU) || Le(eU) || Le(OU) || Le(pU) || Le(KU))) {
              UU = Math.ceil(UU), jU = Math.ceil(jU), eU = Math.ceil(eU), OU = Math.ceil(OU), pU = Math.ceil(pU), KU = Math.ceil(KU);
              const FU = UU > 1 ? be(jU / UU, 0, 1, ip) : 1,
                TU = UU > 1 ? be(eU / UU, 0, 1, ip) : 1,
                wU = OU > 1 ? be(pU / OU, 0, 1, ip) : 1,
                qU = OU > 1 ? be(KU / OU, 0, 1, ip) : 1;
              nU = mp(nU, {
                $prev_pageview_last_scroll: jU,
                $prev_pageview_last_scroll_percentage: FU,
                $prev_pageview_max_scroll: eU,
                $prev_pageview_max_scroll_percentage: TU,
                $prev_pageview_last_content: pU,
                $prev_pageview_last_content_percentage: wU,
                $prev_pageview_max_content: KU,
                $prev_pageview_max_content_percentage: qU
              })
            }
          }
          return eU.pathname && (nU.$prev_pageview_pathname = eU.pathname), eU.timestamp && (nU.$prev_pageview_duration = (UU.getTime() - eU.timestamp.getTime()) / 1e3), nU
        }
      };
    const ZT = ["flags", "surveys"],
      rT = {
        [RU]: {
          exposure: "hidden"
        },
        [NU]: {
          exposure: "hidden"
        },
        [XU]: {
          exposure: "hidden"
        },
        [rU]: {
          exposure: "hidden"
        },
        [EU]: {
          exposure: "hidden"
        },
        [ZU]: {
          exposure: "hidden"
        },
        [YU]: {
          exposure: "event"
        },
        [IU]: {
          exposure: "hidden"
        },
        [QU]: {
          exposure: "hidden"
        },
        [GU]: {
          exposure: "event"
        },
        [hU]: {
          exposure: "hidden"
        },
        [VU]: {
          exposure: "event"
        },
        [yU]: {
          exposure: "event"
        },
        [iU]: {
          exposure: "event"
        },
        [gU]: {
          exposure: "hidden"
        },
        [CU]: {
          exposure: "event"
        },
        [mU]: {
          exposure: "hidden"
        },
        [kU]: {
          exposure: "hidden"
        },
        [PU]: {
          exposure: "hidden"
        },
        [dU]: {
          exposure: "event"
        },
        [sU]: {
          exposure: "event",
          shouldSkipFromEventProperties: UU => Ne(UU)
        },
        [Uj]: {
          exposure: "event"
        },
        [jj]: {
          exposure: "event"
        },
        [ej]: {
          exposure: "event"
        },
        [nj]: {
          exposure: "event"
        },
        [Fj]: {
          exposure: "hidden"
        },
        [lU]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [KU]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [pU]: {
          exposure: "hidden"
        },
        [TU]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [fU]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [uU]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [AU]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [tU]: {
          exposure: "hidden"
        },
        [HU]: {
          exposure: "hidden"
        },
        [WU]: {
          exposure: "hidden"
        },
        [JU]: {
          exposure: "hidden"
        },
        [pj]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [Kj]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [Tj]: {
          exposure: "event"
        },
        [wj]: {
          exposure: "hidden"
        },
        [qj]: {
          exposure: "hidden"
        },
        [uj]: {
          exposure: "hidden"
        },
        [Aj]: {
          exposure: "hidden"
        },
        [lj]: {
          exposure: "hidden"
        },
        [Jj]: {
          exposure: "event"
        },
        [Wj]: {
          exposure: "event"
        },
        [aj]: {
          exposure: "event"
        },
        [zj]: {
          exposure: "event"
        },
        [aU]: {
          exposure: "hidden"
        },
        [zU]: {
          exposure: "hidden"
        },
        [Oj]: {
          exposure: "event"
        },
        [wU]: {
          exposure: "hidden"
        },
        [qU]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [fj]: {
          exposure: "hidden"
        },
        [tj]: {
          exposure: "hidden"
        },
        [Hj]: {
          exposure: "hidden"
        },
        [Dj]: {
          exposure: "hidden"
        },
        [Rj]: {
          exposure: "hidden"
        },
        [Lj]: {
          exposure: "hidden"
        },
        [Sj]: {
          exposure: "hidden"
        },
        [bU]: {
          exposure: "event"
        },
        [MU]: {
          exposure: "event"
        },
        [xU]: {
          exposure: "event"
        },
        [vU]: {
          exposure: "event"
        },
        [Xj]: {
          exposure: "event"
        },
        [oj]: {
          exposure: "event"
        },
        [Ej]: {
          exposure: "hidden"
        },
        [Bj]: {
          exposure: "hidden"
        },
        [Zj]: {
          exposure: "hidden"
        },
        [rj]: {
          exposure: "hidden"
        },
        [Yj]: {
          exposure: "hidden"
        },
        [Ij]: {
          exposure: "hidden"
        },
        [Gj]: {
          exposure: "hidden"
        },
        [hj]: {
          exposure: "hidden"
        },
        [Vj]: {
          exposure: "hidden"
        },
        [yj]: {
          exposure: "event"
        }
      },
      YT = [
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
      IT = UU => {
        const jU = rT[UU];
        if (jU) return jU;
        for (const [eU, nU] of YT)
          if (0 === UU.indexOf(eU)) return nU
      };

    function GT() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (nU) {
        return
      }
    }
    const hT = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (nU) {
          return !1
        }
      },
      VT = (UU, jU) => UU >= jU && hT(),
      yT = (UU, jU, eU, nU) => {
        if (0 === UU) {
          if (hT()) {
            const UU = jU + 1;
            return UU === eU && nU(), UU
          }
          return jU
        }
        return 0
      },
      iT = (UU, jU) => {
        try {
          let eU;
          return JSON.stringify(UU, ((UU, jU) => {
            var nU;
            return Ge(jU) ? (null !== (nU = eU) && void 0 !== nU || (eU = new WeakMap), eU.has(jU) || eU.set(jU, Mp(jU)), eU.get(jU)) : "bigint" == typeof jU ? jU.toString() : jU
          }), jU)
        } catch (jU) {
          return We(UU)
        }
      },
      gT = UU => {
        const jU = null == dj ? void 0 : dj.createElement("a");
        return Le(jU) ? null : (jU.href = UU, jU)
      },
      QT = function(UU, jU) {
        const eU = ((UU.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let nU;
        for (let FU = 0; eU.length > FU; FU++) {
          const UU = eU[FU].split("=");
          if (UU[0] === jU) {
            nU = UU;
            break
          }
        }
        if (!te(nU) || 2 > nU.length) return "";
        {
          let UU = nU[1];
          try {
            UU = decodeURIComponent(UU)
          } catch (jU) {
            ip.error("Skipping decoding for malformed query param: " + UU)
          }
          return UU.replace(/\+/g, " ")
        }
      },
      CT = function(UU, jU, eU) {
        if (!UU || !jU || !jU.length) return UU;
        const nU = UU.split("#"),
          FU = nU[1],
          OU = (nU[0] || "").split("?"),
          pU = OU[1],
          KU = OU[0],
          TU = (pU || "").split("&"),
          wU = [];
        for (let uU = 0; TU.length > uU; uU++) {
          const UU = TU[uU].split("=");
          te(UU) && (jU.includes(UU[0]) ? wU.push(UU[0] + "=" + eU) : wU.push(TU[uU]))
        }
        let qU = KU;
        return null != pU && (qU += "?" + wU.join("&")), null != FU && (qU += "#" + FU), qU
      },
      mT = function(UU, jU) {
        const eU = UU.match(new RegExp(jU + "=([^&]*)"));
        return eU ? eU[1] : null
      },
      kT = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      sT = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...kT],
      bT = "<masked>",
      MT = ["li_fat_id"];

    function xT(UU, jU, eU) {
      if (!dj) return {};
      const nU = jU ? [...kT, ...eU || []] : [],
        FU = vT(CT(dj.URL, nU, bT), UU),
        OU = function() {
          const UU = {};
          return Cp(MT, (function(jU) {
            const eU = UK(jU);
            UU[jU] = eU || null
          })), UU
        }();
      return mp(OU, FU)
    }

    function vT(UU, jU) {
      const eU = sT.concat(jU || []),
        nU = {};
      return Cp(eU, (function(jU) {
        const eU = QT(UU, jU);
        nU[jU] = eU || null
      })), nU
    }

    function PT(UU) {
      const jU = function(UU) {
          return UU ? 0 === UU.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === UU.search("https?://(.*)bing.com") ? "bing" : 0 === UU.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === UU.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(UU),
        eU = "yahoo" != jU ? "q" : "p",
        nU = {};
      if (!Ne(jU)) {
        nU.$search_engine = jU;
        const UU = dj ? QT(dj.referrer, eU) : "";
        UU.length && (nU.ph_keyword = UU)
      }
      return nU
    }

    function dT() {
      return navigator.language || navigator.userLanguage
    }

    function Uw() {
      const UU = dT();
      return "string" == typeof UU ? UU.split("-")[0] : void 0
    }
    const jw = "$direct";

    function ew() {
      return (null == dj ? void 0 : dj.referrer) || jw
    }

    function nw(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const nU = UU ? [...kT, ...jU || []] : [],
        FU = eU ? lF(null == Ue ? void 0 : Ue.href) : null == Ue ? void 0 : Ue.href,
        OU = null == FU ? void 0 : FU.substring(0, 1e3);
      return {
        r: ew().substring(0, 1e3),
        u: OU ? CT(OU, nU, bT) : void 0
      }
    }

    function Fw(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var eU;
      const {
        r: nU,
        u: FU
      } = UU, OU = jU ? lF(FU) : FU, pU = {
        $referrer: nU,
        $referring_domain: null == nU ? void 0 : nU == jw ? jw : null === (eU = gT(nU)) || void 0 === eU ? void 0 : eU.host
      };
      if (OU) {
        pU.$current_url = OU;
        const UU = gT(OU);
        pU.$host = null == UU ? void 0 : UU.host, pU.$pathname = null == UU ? void 0 : UU.pathname;
        const jU = vT(OU);
        mp(pU, jU)
      }
      if (nU) {
        const UU = PT(nU);
        mp(pU, UU)
      }
      return pU
    }

    function Ow() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (nU) {
        return
      }
    }
    const pw = {
        flags: qU,
        surveys: Kj
      },
      Kw = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      Tw = UU => `${UU}_cookie_identity_change_pending`,
      ww = UU => {
        let jU = "",
          eU = 0;
        for (const nU of UU) {
          const UU = encodeURIComponent(JSON.stringify(nU).slice(1, -1)).length;
          if (eU + UU > 1e3) break;
          jU += nU, eU += UU
        }
        return jU
      },
      qw = "main",
      uw = [lU, KU, TU, fU, uU, qU, AU, WU],
      Aw = UU => -1 !== uw.indexOf(UU),
      lw = [EU, ZU],
      Jw = UU => -1 !== lw.indexOf(UU),
      Ww = (UU, jU) => {
        try {
          return JSON.stringify(UU) === JSON.stringify(jU)
        } catch (OU) {
          return UU === jU
        }
      },
      aw = UU => {
        if (!UU) return {};
        const jU = JSON.parse(UU);
        return De(jU) ? jU : {}
      },
      zw = (UU, jU) => {
        Cp(UU, ((eU, nU) => {
          const FU = IT(nU);
          FU && "event" !== FU.exposure || {}.hasOwnProperty.call(jU, nU) || delete UU[nU]
        }))
      };
    var fw = class {
      constructor(UU, jU) {
        let eU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !UU.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = UU, this._ownsSplitStorage = eU, this.props = {}, this._campaign_params_url = void 0, this._name = (UU => {
            let jU = "";
            return UU.token && (jU = UU.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), UU.persistence_name ? "ph_" + UU.persistence_name : "ph_" + jU + "_posthog"
          })(UU), this._disabled = UU.disable_persistence || !!jU, this.qFU = this._buildStorage(UU), this._splitStorage = this._resolveSplitStorage(UU), this.load(nU), this._markLoadedCrossTabFeatureFlagChangesPending(), UU.debug && ip.info("Persistence loaded", UU.persistence, DF({}, this.props)), this.update_config(UU, UU, jU), this.save(), xj) {
          const UU = () => this.flush();
          Pp(xj, "beforeunload", UU, {
            capture: !1
          }), Pp(xj, "pagehide", UU, {
            capture: !1
          }), this._onStorage = UU => {
            if (this._splitStorageEligible && (!UU.storageArea || UU.storageArea === (null == xj ? void 0 : xj.localStorage)) && UU.key)
              if (UU.key !== this._name) {
                if (this._splitStorage) {
                  const jU = ZT.find((jU => UU.key === this._groupEntryName(jU)));
                  jU && this._syncCrossTabFeatureFlagProperties(UU.key, jU)
                }
              } else this._syncCrossTabFeatureFlagProperties(UU.key, qw)
          }, Pp(xj, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(UU) {
        Object.entries(UU).forEach((UU => {
          let [jU, eU] = UU;
          const nU = this._pendingCrossTabFeatureFlagChanges.get(jU);
          if (!Aw(jU) || !0 === nU) return;
          if (!0 === eU) return void this._setCrossTabFeatureFlagChangesPending(jU, !0);
          const FU = new Set(nU || []);
          eU.forEach((UU => FU.add(UU))), FU.size && this._setCrossTabFeatureFlagChangesPending(jU, FU)
        }))
      }
      onCrossTabFeatureFlagChange(UU) {
        return this._crossTabFeatureFlagHandlers.add(UU), () => this._crossTabFeatureFlagHandlers.delete(UU)
      }
      destroy() {
        this._onStorage && xj && (xj.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(UU, jU) {
        let eU, nU, FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (nU = lK._get(UU), Ne(nU)) {
            const UU = this._slotWriteState(jU);
            return UU.storageValue = null, jU !== qw && (UU.persisted = !1), !1
          }
          eU = aw(nU)
        } catch (UU) {
          return !1
        }
        const OU = jU === qw ? eU : lK._parse(this._name);
        if (OU && this._hasCrossTabFeatureFlagIdentityMismatch(OU)) return !1;
        const pU = this._mergeCrossTabFeatureFlagProperties(eU, jU, FU);
        return jU === qw && this._splitStorage && !Ww(this._partitionProps().main, eU) || this._rememberCrossTabStorageFingerprint(eU, jU, !0, nU), pU
      }
      _hasCrossTabFeatureFlagIdentityMismatch(UU) {
        const jU = this.props[LU],
          eU = UU[LU];
        return !Le(jU) && !Le(eU) && jU !== eU
      }
      _rememberCrossTabStorageFingerprint(UU, jU, eU, nU) {
        const FU = this._slotWriteState(jU);
        FU.storageValue = nU, jU !== qw && (FU.persisted = eU);
        try {
          FU.fingerprint = this._entryFingerprint(UU, jU)
        } catch (UU) {
          FU.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(UU, jU, eU) {
        let nU = !1;
        return uw.forEach((eU => {
          var FU;
          const OU = null === (FU = IT(eU)) || void 0 === FU ? void 0 : FU.storageGroup;
          if (jU === qw && this._splitStorage && OU || jU !== qw && OU !== jU) return;
          const pU = eU in UU,
            KU = this._mergePendingCrossTabFeatureFlagChanges(eU, pU ? UU[eU] : void 0),
            TU = this._pendingCrossTabFeatureFlagChanges.has(eU) ? eU in this.props : pU;
          TU === eU in this.props && Ww(KU, this.props[eU]) || (TU ? this._setProp(eU, KU, !1) : this._deleteProp(eU, !1), nU = !0)
        })), nU && eU && this._crossTabFeatureFlagHandlers.forEach((UU => UU())), nU
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const UU = lK._get(this._name),
            jU = this._slotWriteState(qw);
          let eU, nU = !1,
            FU = !1;
          if (UU !== jU.storageValue)
            if (Ne(UU)) jU.storageValue = null;
            else {
              if (eU = aw(UU), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(eU), this._crossTabFeatureFlagIdentityMismatch) return !1;
              FU = this._mergeCrossTabFeatureFlagProperties(eU, qw, !1), !this._splitStorage || Ww(this._partitionProps().main, eU) ? this._rememberCrossTabStorageFingerprint(eU, qw, !0, UU) : jU.storageValue = UU, nU = !0
            } return this._splitStorage && ZT.forEach((UU => {
            const jU = lK._get(this._groupEntryName(UU)),
              OU = this._slotWriteState(UU),
              pU = eU || {},
              KU = nU && uw.some((jU => {
                var eU;
                return (null === (eU = IT(jU)) || void 0 === eU ? void 0 : eU.storageGroup) === UU && jU in pU
              }));
            if (jU === OU.storageValue && !KU) return;
            if (Ne(jU)) return OU.storageValue = null, OU.persisted = !1, void(KU && (FU = this._mergeCrossTabFeatureFlagProperties(pU, UU, !1) || FU));
            const TU = aw(jU);
            FU = this._mergeCrossTabFeatureFlagProperties(TU, UU, !1) || FU, this._rememberCrossTabStorageFingerprint(TU, UU, !0, jU)
          })), FU
        } catch (nU) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(UU, jU) {
        this._pendingCrossTabFeatureFlagChanges.set(UU, jU);
        const eU = IT(UU);
        (null == eU ? void 0 : eU.volatile) || (this._slotWriteState((this._splitStorage ? null == eU ? void 0 : eU.storageGroup : void 0) || qw).fingerprint = void 0, this._markGroupDirty(UU))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        uw.forEach((UU => this._pendingCrossTabFeatureFlagChanges.set(UU, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const UU = lK._get(this._name),
            jU = aw(UU);
          this._slotWriteState(qw).storageValue = UU, uw.forEach((UU => {
            var eU;
            const nU = this._splitStorage ? null === (eU = IT(UU)) || void 0 === eU ? void 0 : eU.storageGroup : void 0,
              FU = nU ? lK._get(this._groupEntryName(nU)) : null;
            if (nU) {
              const UU = this._slotWriteState(nU);
              UU.storageValue = FU, UU.persisted = !Ne(FU)
            }
            const OU = nU && !Ne(FU) ? aw(FU) : jU;
            UU in this.props ? this._markPendingCrossTabFeatureFlagChanges(UU, OU[UU], this.props[UU]) : UU in OU && this._setCrossTabFeatureFlagChangesPending(UU, !0)
          }))
        } catch (nU) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(UU, jU) {
        const eU = this._pendingCrossTabFeatureFlagChanges.get(UU);
        if (!eU) return jU;
        if (!0 === eU) return this.props[UU];
        if ("$active_feature_flags" === UU) {
          const nU = new Set(te(jU) ? jU : []),
            FU = new Set(te(this.props[UU]) ? this.props[UU] : []);
          return eU.forEach((UU => FU.has(UU) ? nU.add(UU) : nU.delete(UU))), Array.from(nU)
        }
        const nU = De(jU) ? DF({}, jU) : {},
          FU = De(this.props[UU]) ? this.props[UU] : {};
        return eU.forEach((UU => {
          UU in FU ? nU[UU] = FU[UU] : delete nU[UU]
        })), nU
      }
      _markPendingCrossTabFeatureFlagChanges(UU, jU, eU) {
        if (!Aw(UU)) return;
        const nU = this._pendingCrossTabFeatureFlagChanges.get(UU);
        if (!0 === nU) return;
        let FU = jU;
        if (this._splitStorageEligible) try {
          var OU;
          const jU = this._splitStorage ? null === (OU = IT(UU)) || void 0 === OU ? void 0 : OU.storageGroup : void 0,
            eU = jU ? this._groupEntryName(jU) : this._name;
          FU = aw(lK._get(eU))[UU]
        } catch (UU) {}
        const pU = new Set(nU || []);
        if ("$active_feature_flags" === UU) {
          if (!Le(jU) && !te(jU) || !Le(FU) && !te(FU) || !te(eU)) return void this._setCrossTabFeatureFlagChangesPending(UU, !0);
          const nU = new Set(jU || []),
            OU = new Set(FU || []),
            KU = new Set(eU);
          new Set([...nU, ...KU]).forEach((UU => {
            nU.has(UU) !== KU.has(UU) && pU.add(UU)
          })), pU.forEach((UU => {
            OU.has(UU) === KU.has(UU) && pU.delete(UU)
          }))
        } else {
          if (!De(eU)) return void(Ww(FU, eU) ? this._pendingCrossTabFeatureFlagChanges.delete(UU) : this._setCrossTabFeatureFlagChangesPending(UU, !0));
          {
            if (!Le(jU) && !De(jU) || Le(jU) && Re(eU) && Le(FU)) return void this._setCrossTabFeatureFlagChangesPending(UU, !0);
            const nU = De(jU) ? jU : {},
              OU = De(FU) ? FU : {};
            new Set([...Object.keys(nU), ...Object.keys(eU)]).forEach((UU => {
              UU in nU == UU in eU && Ww(nU[UU], eU[UU]) || pU.add(UU)
            })), pU.forEach((UU => {
              UU in OU == UU in eU && Ww(OU[UU], eU[UU]) && pU.delete(UU)
            }))
          }
        }
        pU.size ? this._setCrossTabFeatureFlagChangesPending(UU, pU) : this._pendingCrossTabFeatureFlagChanges.delete(UU)
      }
      _saveDebounceMs() {
        var UU;
        const jU = null === (UU = this._config) || void 0 === UU ? void 0 : UU.persistence_save_debounce_ms;
        return oe(jU) && jU > 0 ? jU : 0
      }
      _rememberCurrentCookieProperties(UU) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (UU) try {
            const jU = tK(UU, this._config.cookie_persisted_properties || []),
              eU = DK(jU, this._config.cookie_persisted_properties || []),
              nU = JSON.stringify(jU) + "|" + JSON.stringify(eU),
              FU = uK._get(this._name) || void 0;
            FU && LK(this._name, FU) === nU && (this._lastSeenCookiePropertiesFingerprint = nU, this._lastSeenMainCookieValue = FU)
          } catch (UU) {} else try {
            const UU = uK._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = UU ? LK(this._name, UU) : void 0, this._lastSeenMainCookieValue = UU
          } catch (UU) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(UU) {
        let jU, eU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !eU || this._cookieSyncSuppressed || !UU.cookieWinsOnConflict || "localstorage+cookie" !== UU.persistence.toLowerCase()) return !1;
        try {
          jU = uK._get(this._name) || void 0
        } catch (UU) {}
        if (!jU || jU === this._lastSeenMainCookieValue) return !1;
        const nU = LK(this._name, jU);
        let FU;
        try {
          FU = fK(JSON.parse(jU))
        } catch (UU) {
          return !1
        }
        if ((uK._get(this._name) || void 0) !== jU) return !1;
        this._lastSeenCookiePropertiesFingerprint = nU, this._lastSeenMainCookieValue = jU;
        const OU = RK(this._name, jU),
          pU = [...WK, ...OU.properties],
          AU = {};
        if (Object.keys(FU).forEach((UU => {
            const jU = FU[UU];
            (Le(jU) || Ne(jU) || "" === jU || "$user_state" === UU && "anonymous" !== jU && "identified" !== jU) && (AU[UU] = !0, delete FU[UU])
          })), Re(FU)) return !1;
        const zU = "distinct_id" in FU || "anonymous" === FU.$user_state || "identified" === FU.$user_state,
          tU = this.props,
          HU = tU[LU],
          DU = tU[fj],
          RU = mp({}, tU);
        [...WK, ...UU.cookie_persisted_properties || []].forEach((UU => {
          if (-1 !== pU.indexOf(UU) && !(UU in FU) && !AU[UU] && (zU || "distinct_id" !== UU && "$user_state" !== UU)) {
            const jU = RU[UU];
            (OU.isValid || -1 === WK.indexOf(UU) || !1 !== jU && 0 !== jU) && delete RU[UU]
          }
        })), this.props = mp(RU, FU), uw.forEach((UU => {
          const jU = UU in this.props;
          UU in tU === jU && Ww(tU[UU], this.props[UU]) || (jU ? this._markPendingCrossTabFeatureFlagChanges(UU, tU[UU], this.props[UU]) : this._setCrossTabFeatureFlagChangesPending(UU, !0))
        })), !zU || "$user_state" in FU || "$user_state" in this.props || this._setProp(fj, gj);
        const SU = this.props[LU],
          cU = this.props[fj];
        return !zU || SU === HU && cU === DU || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, XK._set(Tw(this._name), !0), this._deleteProp(WU), this._deleteProp(KU), this._deleteProp(lU), this._deleteProp(TU), this._deleteProp(fU), this._deleteProp(uU), this._deleteProp(qU), this._deleteProp(wU), this._deleteProp(aU), "anonymous" !== cU || "identified" !== DU && "anonymous" !== FU.$user_state && (Le(HU) || SU === HU) || (zw(this.props, FU), this._deleteProp(JU)), "identified" === cU ? this.props.$user_id = SU : delete this.props.$user_id, this._deleteProp(NU)), !0
      }
      consumeCookieIdentityChange() {
        const UU = Tw(this._name),
          jU = this._cookieIdentityChangePending || !!XK._get(UU);
        return this._cookieIdentityChangePending = !1, jU && XK._remove(UU), jU
      }
      _beginCookieSyncSuppression() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !UU || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (Le(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[qw], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          UU ? this._publishSuppressedCookieSnapshot() : Le(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(UU) {
        -1 === Kw.indexOf(UU.persistence.toLowerCase()) && (ip.critical("Unknown persistence type " + UU.persistence + "; falling back to localStorage+cookie"), UU.persistence = "localStorage+cookie");
        const jU = function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const nU = [...WK, ...UU];
          return DF(DF({}, lK), {}, {
            _parse(UU) {
              try {
                let OU, pU = {};
                try {
                  OU = uK._get(UU) || void 0, pU = OU ? fK(JSON.parse(OU)) : {}
                } catch (UU) {}
                const KU = JSON.parse(lK._get(UU) || "{}");
                let TU;
                if (jU) {
                  const jU = RK(UU, OU),
                    eU = [...WK, ...jU.properties],
                    wU = {};
                  Object.keys(pU).forEach((UU => {
                    const jU = pU[UU];
                    Ne(jU) || "" === jU || "$user_state" === UU && "anonymous" !== jU && "identified" !== jU || (wU[UU] = jU)
                  }));
                  const qU = "distinct_id" in wU || "anonymous" === wU.$user_state || "identified" === wU.$user_state;
                  if (Object.keys(wU).length > 0) {
                    var FU;
                    const UU = KU[LU],
                      OU = null !== (FU = KU.$user_state) && void 0 !== FU ? FU : gj;
                    nU.forEach((UU => {
                      if (-1 !== eU.indexOf(UU) && !(UU in pU) && (qU || "distinct_id" !== UU && "$user_state" !== UU)) {
                        const eU = KU[UU];
                        (jU.isValid || -1 === WK.indexOf(UU) || !1 !== eU && 0 !== eU) && delete KU[UU]
                      }
                    })), !qU || "$user_state" in pU || "$user_state" in KU || (KU[fj] = gj), !qU || ("distinct_id" in wU ? wU[LU] : KU[LU]) === UU && ("$user_state" in wU ? wU[fj] : KU[fj]) === OU || (JK.forEach((UU => delete KU[UU])), "identified" === wU.$user_state && "distinct_id" in wU ? KU.$user_id = wU[LU] : delete KU.$user_id, "identified" !== wU.$user_state && (delete KU[Oj], delete KU[JU]), delete KU.__alias)
                  }
                  TU = mp(KU, wU)
                } else TU = mp(pU, KU);
                return eU() || lK._set(UU, TU), TU
              } catch (UU) {}
              return null
            },
            _set(eU, nU, FU, OU, pU, KU) {
              const TU = lK._set(eU, nU, void 0, void 0, KU);
              try {
                const wU = tK(nU, UU);
                if (Object.keys(wU).length) {
                  if (jU) {
                    const jU = aK(eU),
                      qU = DK(wU, UU);
                    if (uK._set(jU, qU, FU, OU, pU, KU), uK._get(jU) !== JSON.stringify(qU)) {
                      uK._remove(jU, OU);
                      const UU = tK(nU);
                      return uK._set(eU, UU, FU, OU, pU, KU), TU
                    }
                  }
                  uK._set(eU, wU, FU, OU, pU, KU)
                }
              } catch (UU) {
                lK._error(UU)
              }
              return TU
            },
            _remove(UU, jU) {
              try {
                null == xj || xj.localStorage.removeItem(UU), uK._remove(UU, jU), uK._remove(aK(UU), jU)
              } catch (UU) {
                lK._error(UU)
              }
            }
          })
        }(UU.cookie_persisted_properties || [], UU.cookieWinsOnConflict, (() => !!this._disabled));
        let eU, nU = !1,
          FU = !1;
        const OU = UU.persistence.toLowerCase();
        return "localstorage" === OU && lK._is_supported() ? (eU = lK, FU = !0) : "localstorage+cookie" === OU && jU._is_supported() ? (eU = jU, FU = !0, nU = !0) : "sessionstorage" === OU && XK._is_supported() ? eU = XK : "memory" === OU ? eU = cK : "cookie" === OU && uK._is_supported() ? (eU = uK, nU = !0) : jU._is_supported() ? (eU = jU, FU = !0, nU = !0) : uK._is_supported() ? (eU = uK, nU = !0) : eU = cK, this._splitStorageEligible = FU, this._storesIdentityInCookie = nU, eU
      }
      _groupEntryName(UU) {
        return `${this._name}__${UU}`
      }
      _resolveSplitStorage(UU) {
        return this._splitStorageEligible && !!UU.split_storage
      }
      properties() {
        const UU = {};
        return Cp(this.props, ((jU, eU) => {
          const nU = IT(eU);
          if (!nU || "event" === nU.exposure) {
            var FU;
            if (null == nU || null === (FU = nU.shouldSkipFromEventProperties) || void 0 === FU ? void 0 : FU.call(nU, jU)) return;
            UU[eU] = jU
          }
        })), UU
      }
      load() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !UU) return;
        const jU = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          eU = jU ? lK._parse(this._name) : null;
        let nU = {};
        if (jU) try {
          nU = fK(uK._parse(this._name)), Cp(nU, ((UU, jU) => {
            (Le(UU) || Ne(UU) || "" === UU) && delete nU[jU]
          }))
        } catch (UU) {}
        const FU = this.qFU._parse(this._name);
        if (FU && (this.props = mp({}, FU)), this._splitStorage && this._loadGroupEntries(), jU && FU) {
          var OU, pU;
          const UU = null == eU ? void 0 : eU[LU],
            jU = null !== (OU = null == eU ? void 0 : eU.$user_state) && void 0 !== OU ? OU : gj,
            KU = FU[LU],
            TU = null !== (pU = FU.$user_state) && void 0 !== pU ? pU : gj;
          if (KU !== UU || TU !== jU) {
            this._cookieIdentityChangePending = !0, this._disabled || XK._set(Tw(this._name), !0);
            const eU = mp({}, this.props);
            JK.forEach((UU => delete eU[UU])), "anonymous" !== TU || "identified" !== jU && "anonymous" !== nU.$user_state && (Le(UU) || KU === UU) || (zw(eU, nU), delete eU[JU]), this.props = eU;
            const FU = new Set;
            JK.forEach((UU => {
              var jU;
              const eU = null === (jU = IT(UU)) || void 0 === jU ? void 0 : jU.storageGroup;
              eU && FU.add(eU)
            })), FU.forEach((UU => {
              if (this._disabled) return;
              const jU = {};
              Cp(this.props, ((eU, nU) => {
                var FU;
                (null === (FU = IT(nU)) || void 0 === FU ? void 0 : FU.storageGroup) === UU && (jU[nU] = eU)
              })), Re(jU) ? (lK._remove(this._groupEntryName(UU)), this._slotState[UU] = {}) : lK._set(this._groupEntryName(UU), jU) && (this._slotState[UU] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(jU, UU)
              })
            }))
          }
        }
        XK._get(Tw(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const UU of ZT) {
          const jU = lK._parse(this._groupEntryName(UU));
          if (jU && !Re(jU)) {
            const eU = this._slotWriteState(UU);
            eU.persisted = !0, this._mainCarriesGroupKey(UU) || (eU.fingerprint = this._entryFingerprint(jU, UU)), this._groupEntryIsStale(UU, jU) || mp(this.props, jU)
          }
        }
      }
      _mainCarriesGroupKey(UU) {
        return Object.keys(this.props).some((jU => {
          var eU;
          return (null === (eU = IT(jU)) || void 0 === eU ? void 0 : eU.storageGroup) === UU
        }))
      }
      _groupEntryIsStale(UU, jU) {
        const eU = pw[UU];
        if (!eU) return !1;
        const nU = jU[eU],
          FU = this.props[eU];
        return oe(nU) && oe(FU) && FU > nU
      }
      refreshKey(UU) {
        var jU;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(UU)) return;
        const eU = this._splitStorage ? null === (jU = IT(UU)) || void 0 === jU ? void 0 : jU.storageGroup : void 0,
          nU = eU ? lK._parse(this._groupEntryName(eU)) : this.qFU._parse(this._name);
        if (nU && UU in nU) this._setProp(UU, nU[UU], !1);
        else {
          if (eU) {
            const jU = this.qFU._parse(this._name);
            if (jU && UU in jU) return void this._setProp(UU, jU[UU], !1)
          }
          this._deleteProp(UU, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const UU = this._saveDebounceMs();
        UU > 0 ? Le(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), UU)) : this._writeNow()
      }
      flush() {
        Le(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !UU) return;
        UU || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || lw.forEach((UU => this.refreshKey(UU))));
        const jU = !UU && !this._storageMigrationInProgress;
        jU || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const eU = !!jU && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && ip.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(eU && this._crossTabFeatureFlagHandlers.forEach((UU => UU())));
        const nU = this._writeEntry(this.qFU, this._name, this.props, qw);
        "written" === nU && this._rememberCurrentCookieProperties(this.props), "failed" !== nU && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), eU && this._crossTabFeatureFlagHandlers.forEach((UU => UU()))
      }
      _writeNowSplit() {
        const {
          main: UU,
          groups: jU
        } = this._partitionProps(), eU = this._writeEntry(this.qFU, this._name, UU, qw);
        "written" === eU && this._rememberCurrentCookieProperties(UU), "failed" !== eU && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), uw.forEach((UU => {
          var jU;
          (null === (jU = IT(UU)) || void 0 === jU ? void 0 : jU.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(UU)
        })));
        for (const FU of ZT) {
          var nU;
          const UU = jU[FU];
          if (Re(UU) && !(null === (nU = this._slotState[FU]) || void 0 === nU ? void 0 : nU.persisted)) {
            uw.forEach((UU => {
              var jU;
              (null === (jU = IT(UU)) || void 0 === jU ? void 0 : jU.storageGroup) === FU && this._pendingCrossTabFeatureFlagChanges.delete(UU)
            }));
            continue
          }
          const eU = this._writeEntry(lK, this._groupEntryName(FU), UU, FU);
          "failed" !== eU && uw.forEach((UU => {
            const jU = IT(UU);
            (null == jU ? void 0 : jU.storageGroup) !== FU || "written" !== eU && jU.volatile || this._pendingCrossTabFeatureFlagChanges.delete(UU)
          }))
        }
      }
      _partitionProps() {
        const UU = {},
          jU = {
            flags: {},
            surveys: {}
          };
        return Cp(this.props, ((eU, nU) => {
          var FU;
          const OU = null === (FU = IT(nU)) || void 0 === FU ? void 0 : FU.storageGroup;
          OU ? jU[OU][nU] = eU : UU[nU] = eU
        })), {
          main: UU,
          groups: jU
        }
      }
      _entryFingerprint(UU, jU) {
        if (jU === qw) return JSON.stringify(UU) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const eU = {};
        return Cp(UU, ((UU, jU) => {
          var nU;
          eU[jU] = (null === (nU = IT(jU)) || void 0 === nU ? void 0 : nU.volatile) ? "__volatile__" : UU
        })), JSON.stringify(eU)
      }
      _writeEntry(UU, jU, eU, nU) {
        const FU = this._slotWriteState(nU);
        if (nU !== qw && !FU.aY && !Le(FU.fingerprint)) return "skipped";
        let OU;
        try {
          if (OU = this._entryFingerprint(eU, nU), OU === FU.fingerprint) return FU.aY = !1, "skipped"
        } catch (UU) {
          OU = void 0
        }
        return UU._set(jU, eU, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (FU.aY = !1, nU !== qw && (FU.persisted = !0), Le(OU) || (FU.fingerprint = OU), this._splitStorageEligible && (FU.storageValue = lK._get(jU)), "written") : (this._config.debug && ip.warn(`failed to persist storage entry "${jU}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: UU = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), Le(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.qFU._remove(this._name, !1), this.qFU._remove(this._name, !0), !UU && this._ownsSplitStorage)
          for (const jU of ZT) lK._remove(this._groupEntryName(jU));
        UU ? delete this._slotState[qw] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(UU, jU, eU) {
        if (De(UU)) {
          this.syncCookieProperties(), Le(jU) && (jU = "None"), this._expire_days = Le(eU) ? this._default_expiry : eU;
          let nU = !1;
          if (Cp(UU, ((UU, eU) => {
              this.props.hasOwnProperty(eU) && this.props[eU] !== jU || (this._setProp(eU, UU), nU = !0)
            })), nU) return this.save(), !0
        }
        return !1
      }
      register(UU, jU) {
        if (De(UU)) {
          this.syncCookieProperties(), this._expire_days = Le(jU) ? this._default_expiry : jU;
          let eU = !1;
          if (Cp(UU, ((jU, nU) => {
              UU.hasOwnProperty(nU) && (this.props[nU] !== jU || De(jU) || te(jU)) && (this._setProp(nU, jU), eU = !0)
            })), eU) return this.save(), !0
        }
        return !1
      }
      unregister(UU) {
        this.syncCookieProperties();
        const jU = "string" == typeof UU ? [UU] : UU;
        let eU = !1;
        for (const nU of jU) nU in this.props && (this._deleteProp(nU), eU = !0);
        eU && this.save()
      }
      update_campaign_params() {
        const UU = null == dj ? void 0 : dj.URL;
        if (UU === this._campaign_params_url) return;
        const jU = xT(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          eU = !Re(bp(jU));
        return eU && this.register(jU), this._campaign_params_url = UU, eU ? jU : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const UU = null == dj ? void 0 : dj.referrer;
          return UU ? PT(UU) : {}
        }())
      }
      update_referrer_info() {
        var UU;
        this.register_once({
          $referrer: ew(),
          $referring_domain: (null == dj ? void 0 : dj.referrer) && (null === (UU = gT(dj.referrer)) || void 0 === UU ? void 0 : UU.host) || jw
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const UU = nw(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [Lj]: this._storesIdentityInCookie ? {
            r: ww(UU.r),
            u: UU.u ? ww(UU.u) : void 0
          } : UU
        }, void 0)
      }
      get_initial_props() {
        const UU = {};
        Cp([Rj, Dj], (jU => {
          const eU = this.props[jU];
          eU && Cp(eU, (function(jU, eU) {
            UU["$initial_" + Je(eU)] = jU
          }))
        }));
        const jU = this.props[Lj];
        if (jU) {
          const eU = function(UU) {
            const jU = Fw(UU, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              eU = {};
            return Cp(jU, (function(UU, jU) {
              eU[`$initial_${Je(jU)}`] = UU
            })), eU
          }(jU, this._config.disable_capture_url_hashes);
          mp(UU, eU)
        }
        return UU
      }
      safe_merge(UU) {
        return Cp(this.props, (function(jU, eU) {
          eU in UU || (UU[eU] = jU)
        })), UU
      }
      update_config(UU, jU, eU) {
        const nU = UU.persistence !== jU.persistence,
          FU = !((UU, jU) => {
            if (UU.length !== jU.length) return !1;
            const eU = [...UU].sort(),
              nU = [...jU].sort();
            return eU.every(((UU, jU) => UU === nU[jU]))
          })(UU.cookie_persisted_properties || [], jU.cookie_persisted_properties || []),
          OU = nU || FU,
          pU = UU.cookieWinsOnConflict !== jU.cookieWinsOnConflict,
          KU = UU.disable_persistence || !!eU,
          TU = !!this._disabled && !KU;
        KU || this._syncCookieProperties(jU, TU), this._config = UU, !KU && (nU || FU || pU) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(DF(DF({}, UU), {}, {
          cookie_persisted_properties: jU.cookie_persisted_properties
        }), TU));
        const wU = OU || pU ? this._buildStorage(UU) : this.qFU;
        this._truncateExistingPersonInfoForCookie();
        const qU = this._resolveSplitStorage(UU),
          uU = OU || qU !== this._splitStorage,
          AU = !KU && (uU || UU.cross_subdomain_cookie !== this._cross_subdomain || UU.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(TU);
        this._storageMigrationInProgress = uU;
        try {
          if (this._default_expiry = this._expire_days = UU.cookie_expiration, this.set_disabled(KU), this.set_cross_subdomain(UU.cross_subdomain_cookie), this.set_secure(UU.secure_cookie), uU) {
            const UU = this.props;
            this.clear(), this.qFU = wU, this._splitStorage = qU, this.props = UU, this.save()
          } else pU && (this.qFU = wU, KU || (delete this._slotState[qw], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, AU && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const UU = this.props[Lj];
        if (!this._storesIdentityInCookie || !De(UU) || "string" != typeof UU.r) return;
        const jU = ww(UU.r),
          eU = "string" == typeof UU.u ? ww(UU.u) : UU.u;
        jU === UU.r && eU === UU.u || this._setProp(Lj, DF(DF({}, UU), {}, {
          r: jU,
          u: eU
        }))
      }
      set_disabled(UU) {
        this._disabled = UU, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(UU) {
        UU !== this._cross_subdomain && (this._cross_subdomain = UU, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(UU) {
        UU !== this._secure && (this._secure = UU, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(UU, jU) {
        const eU = this.props.__timers || {};
        eU[UU] = jU, this._setProp(rU, eU), this.save()
      }
      remove_event_timer(UU) {
        const jU = this.props.__timers || {},
          eU = jU[UU];
        return Le(eU) || (delete jU[UU], this._setProp(rU, jU), this.save()), eU
      }
      get_property(UU) {
        return this.props[UU]
      }
      set_property(UU, jU) {
        this._setProp(UU, jU), this.save()
      }
      _setProp(UU, jU) {
        let eU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var nU;
        const FU = this.props[UU];
        this.props[UU] = jU, eU && ("distinct_id" !== UU && "$user_state" !== UU || FU === jU || (this._localIdentityChangePending = !0), Jw(UU) && !Ww(FU, jU) && this._metaIdentifierChangePending.add(UU), this._markPendingCrossTabFeatureFlagChanges(UU, FU, jU), (null === (nU = IT(UU)) || void 0 === nU ? void 0 : nU.volatile) || this._markGroupDirty(UU))
      }
      _deleteProp(UU) {
        let jU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[UU], jU && (Aw(UU) && this._setCrossTabFeatureFlagChangesPending(UU, !0), Jw(UU) && this._metaIdentifierChangePending.add(UU), this._markGroupDirty(UU))
      }
      _markGroupDirty(UU) {
        var jU;
        const eU = null === (jU = IT(UU)) || void 0 === jU ? void 0 : jU.storageGroup;
        eU && (this._slotWriteState(eU).aY = !0)
      }
      _slotWriteState(UU) {
        return this._slotState[UU] || (this._slotState[UU] = {})
      }
    };
    const tw = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      Hw = "events",
      Dw = "cancelEvents",
      Rw = "popover",
      Lw = "api",
      Sw = "widget",
      Nw = "survey shown",
      Xw = "survey dismissed",
      ow = "survey sent",
      Ew = "$survey_id",
      Bw = "$survey_iteration",
      Zw = "$survey_last_seen_date",
      rw = "popover",
      Yw = "inline";

    function Iw(UU) {
      let jU = !0;
      return {
        dispose() {
          if (jU) {
            jU = !1;
            const eU = UU();
            eU && He(eU.then) && eU.then(void 0, (() => {}))
          }
        }
      }
    }
    const Gw = "product tour shown",
      hw = "$product_tour_last_seen_date",
      Vw = "$product_tour_type",
      yw = gp("[RateLimiter]");
    var iw = class {
      constructor(UU) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = UU => {
          const jU = UU.text;
          if (jU && jU.length) try {
            (JSON.parse(jU).quota_limited || []).forEach((UU => {
              yw.info(`${UU||"events"} is quota limited.`), this.serverLimits[UU] = (new Date).getTime() + 6e4
            }))
          } catch (UU) {
            return void yw.warn(`could not rate limit - continuing. Error: "${null==UU?void 0:UU.message}"`, {
              text: jU
            })
          }
        }, this.instance = UU, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var UU;
        return (null === (UU = this.instance.config.rate_limiting) || void 0 === UU ? void 0 : UU.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var UU;
        return Math.max((null === (UU = this.instance.config.rate_limiting) || void 0 === UU ? void 0 : UU.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var jU, eU, nU;
        const {
          captureEventsBurstLimit: FU,
          captureEventsPerSecond: OU
        } = this, pU = (new Date).getTime(), KU = null !== (jU = null === (eU = this.instance.persistence) || void 0 === eU ? void 0 : eU.get_property("$capture_rate_limit")) && void 0 !== jU ? jU : {
          tokens: FU,
          last: pU
        };
        KU.tokens += (pU - KU.last) / 1e3 * OU, KU.last = pU, KU.tokens > FU && (KU.tokens = FU);
        const TU = 1 > KU.tokens;
        if (TU || UU || (KU.tokens = Math.max(0, KU.tokens - 1)), TU && !UU) {
          const UU = (oe(KU.dropped) ? KU.dropped : 0) + 1;
          KU.dropped = UU, !this.lastEventRateLimited && this._captureWarning(UU) && (KU.dropped = 0)
        }
        return this.lastEventRateLimited = TU, null === (nU = this.instance.persistence) || void 0 === nU || nU.set_property("$capture_rate_limit", KU), {
          isRateLimited: TU,
          remainingTokens: KU.tokens
        }
      }
      _isPropertyAllowed(UU) {
        const jU = this.instance.config.property_denylist;
        return !te(jU) || !jU.includes(UU)
      }
      _triggeringPage() {
        var UU;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == Ue ? void 0 : Ue.pathname)) return `${null!==(UU=Ue.origin)&&void 0!==UU?UU:""}${Ue.pathname}`
      }
      _captureWarning(UU) {
        var jU, eU;
        const {
          captureEventsBurstLimit: nU,
          captureEventsPerSecond: FU
        } = this, OU = this._triggeringPage(), pU = this._isPropertyAllowed("$session_id") ? null === (jU = (eU = this.instance).get_session_id) || void 0 === jU ? void 0 : jU.call(eU) : void 0, KU = [`${UU} event(s) dropped since the last warning`, OU ? `triggered on ${OU}` : void 0, pU ? `session ${pU}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${KU}. Config is set to ${FU} events per second and ${nU} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(UU) {
        const jU = this.serverLimits[UU || "events"] || !1;
        return !1 !== jU && (new Date).getTime() < jU
      }
    };
    const gw = gp("[RemoteConfig]");
    var Qw = class {
      constructor(UU) {
        this._instance = UU
      }
      get remoteConfig() {
        var UU;
        return null === (UU = Ke._POSTHOG_REMOTE_CONFIG) || void 0 === UU || null === (UU = UU[this._instance.config.token]) || void 0 === UU ? void 0 : UU.config
      }
      _loadRemoteConfigJs(UU) {
        var jU, eU, nU;
        (null === (jU = Ke.__PosthogExtensions__) || void 0 === jU ? void 0 : jU.loadExternalDependency) ? null === (eU = Ke.__PosthogExtensions__) || void 0 === eU || null === (nU = eU.loadExternalDependency) || void 0 === nU || nU.call(eU, this._instance, "remote-config", (() => UU(this.remoteConfig))): UU()
      }
      _loadRemoteConfigJSON(UU) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: UU
        })
      }
      load() {
        try {
          if (this.remoteConfig) return gw.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void gw.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((UU => {
            if (!UU) return gw.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((UU => {
              this._onRemoteConfig(UU.json, UU)
            }));
            this._onRemoteConfig(UU)
          }))
        } catch (nU) {
          gw.error("Error loading remote config", nU), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(UU, jU) {
        !UU && jU && (0 === jU.statusCode ? jU.error || gw.warn("Failed to fetch remote config from PostHog.") : gw.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(UU ? {
            ok: !0,
            config: UU
          } : {
            ok: !1
          })
        } catch (UU) {
          gw.error("Error applying remote config", UU)
        }
        if (!1 !== (null == UU ? void 0 : UU.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var eU;
          null === (eU = this._instance.featureFlags) || void 0 === eU || eU.ensureFlagsLoaded()
        } catch (UU) {
          gw.error("Error loading feature flags", UU)
        }
      }
    };
    var Cw = Uint8Array,
      mw = Uint16Array,
      kw = Uint32Array,
      sw = new Cw([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      bw = new Cw([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      Mw = new Cw([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      xw = function(UU, jU) {
        for (var eU = new mw(31), nU = 0; 31 > nU; ++nU) eU[nU] = jU += 1 << UU[nU - 1];
        var FU = new kw(eU[30]);
        for (nU = 1; 30 > nU; ++nU)
          for (var OU = eU[nU]; eU[nU + 1] > OU; ++OU) FU[OU] = OU - eU[nU] << 5 | nU;
        return [eU, FU]
      },
      vw = xw(sw, 2),
      Pw = vw[1];
    vw[0][28] = 258, Pw[258] = 28;
    for (var dw = xw(bw, 0)[1], Uq = new mw(32768), jq = 0; 32768 > jq; ++jq) {
      var eq = (43690 & jq) >>> 1 | (21845 & jq) << 1;
      Uq[jq] = ((65280 & (eq = (61680 & (eq = (52428 & eq) >>> 2 | (13107 & eq) << 2)) >>> 4 | (3855 & eq) << 4)) >>> 8 | (255 & eq) << 8) >>> 1
    }
    var nq = function(UU, jU, eU) {
        for (var nU = UU.length, FU = 0, OU = new mw(jU); nU > FU; ++FU) ++OU[UU[FU] - 1];
        var pU, KU = new mw(jU);
        for (FU = 0; jU > FU; ++FU) KU[FU] = KU[FU - 1] + OU[FU - 1] << 1;
        if (eU) {
          pU = new mw(1 << jU);
          var TU = 15 - jU;
          for (FU = 0; nU > FU; ++FU)
            if (UU[FU])
              for (var wU = FU << 4 | UU[FU], qU = jU - UU[FU], uU = KU[UU[FU] - 1]++ << qU, AU = uU | (1 << qU) - 1; AU >= uU; ++uU) pU[Uq[uU] >>> TU] = wU
        } else
          for (pU = new mw(nU), FU = 0; nU > FU; ++FU) pU[FU] = Uq[KU[UU[FU] - 1]++] >>> 15 - UU[FU];
        return pU
      },
      Fq = new Cw(288);
    for (jq = 0; 144 > jq; ++jq) Fq[jq] = 8;
    for (jq = 144; 256 > jq; ++jq) Fq[jq] = 9;
    for (jq = 256; 280 > jq; ++jq) Fq[jq] = 7;
    for (jq = 280; 288 > jq; ++jq) Fq[jq] = 8;
    var Oq = new Cw(32);
    for (jq = 0; 32 > jq; ++jq) Oq[jq] = 5;
    var pq = nq(Fq, 9, 0),
      Kq = nq(Oq, 5, 0),
      Tq = function(UU) {
        return (UU / 8 | 0) + (7 & UU && 1)
      },
      wq = function(UU, jU, eU) {
        (null == jU || 0 > jU) && (jU = 0), (null == eU || eU > UU.length) && (eU = UU.length);
        var nU = new(UU instanceof mw ? mw : UU instanceof kw ? kw : Cw)(eU - jU);
        return nU.set(UU.subarray(jU, eU)), nU
      },
      qq = function(UU, jU, eU) {
        var nU = jU / 8 | 0;
        UU[nU] |= eU <<= 7 & jU, UU[nU + 1] |= eU >>> 8
      },
      uq = function(UU, jU, eU) {
        var nU = jU / 8 | 0;
        UU[nU] |= eU <<= 7 & jU, UU[nU + 1] |= eU >>> 8, UU[nU + 2] |= eU >>> 16
      },
      Aq = function(UU, jU) {
        for (var eU = [], nU = 0; UU.length > nU; ++nU) UU[nU] && eU.push({
          s: nU,
          f: UU[nU]
        });
        var FU = eU.length,
          OU = eU.slice();
        if (!FU) return [new Cw(0), 0];
        if (1 == FU) {
          var pU = new Cw(eU[0].s + 1);
          return pU[eU[0].s] = 1, [pU, 1]
        }
        eU.sort((function(UU, jU) {
          return UU.f - jU.f
        })), eU.push({
          s: -1,
          f: 25001
        });
        var KU = eU[0],
          TU = eU[1],
          wU = 0,
          qU = 1,
          uU = 2;
        for (eU[0] = {
            s: -1,
            f: KU.f + TU.f,
            l: KU,
            r: TU
          }; qU != FU - 1;) KU = eU[eU[uU].f > eU[wU].f ? wU++ : uU++], TU = eU[wU != qU && eU[uU].f > eU[wU].f ? wU++ : uU++], eU[qU++] = {
          s: -1,
          f: KU.f + TU.f,
          l: KU,
          r: TU
        };
        var AU = OU[0].s;
        for (nU = 1; FU > nU; ++nU) OU[nU].s > AU && (AU = OU[nU].s);
        var lU = new mw(AU + 1),
          JU = lq(eU[qU - 1], lU, 0);
        if (JU > jU) {
          nU = 0;
          var WU = 0,
            aU = JU - jU,
            zU = 1 << aU;
          for (OU.sort((function(UU, jU) {
              return lU[jU.s] - lU[UU.s] || UU.f - jU.f
            })); FU > nU; ++nU) {
            var fU = OU[nU].s;
            if (jU >= lU[fU]) break;
            WU += zU - (1 << JU - lU[fU]), lU[fU] = jU
          }
          for (WU >>>= aU; WU > 0;) {
            var tU = OU[nU].s;
            jU > lU[tU] ? WU -= 1 << jU - lU[tU]++ - 1 : ++nU
          }
          for (; nU >= 0 && WU; --nU) {
            var HU = OU[nU].s;
            lU[HU] == jU && (--lU[HU], ++WU)
          }
          JU = jU
        }
        return [new Cw(lU), JU]
      },
      lq = function(UU, jU, eU) {
        return -1 == UU.s ? Math.max(lq(UU.l, jU, eU + 1), lq(UU.r, jU, eU + 1)) : jU[UU.s] = eU
      },
      Jq = function(UU) {
        for (var jU = UU.length; jU && !UU[--jU];);
        for (var eU = new mw(++jU), nU = 0, FU = UU[0], OU = 1, pU = function(UU) {
            eU[nU++] = UU
          }, KU = 1; jU >= KU; ++KU)
          if (UU[KU] == FU && KU != jU) ++OU;
          else {
            if (!FU && OU > 2) {
              for (; OU > 138; OU -= 138) pU(32754);
              OU > 2 && (pU(OU > 10 ? OU - 11 << 5 | 28690 : OU - 3 << 5 | 12305), OU = 0)
            } else if (OU > 3) {
              for (pU(FU), --OU; OU > 6; OU -= 6) pU(8304);
              OU > 2 && (pU(OU - 3 << 5 | 8208), OU = 0)
            }
            for (; OU--;) pU(FU);
            OU = 1, FU = UU[KU]
          } return [eU.subarray(0, nU), jU]
      },
      Wq = function(UU, jU) {
        for (var eU = 0, nU = 0; jU.length > nU; ++nU) eU += UU[nU] * jU[nU];
        return eU
      },
      aq = function(UU, jU, eU) {
        var nU = eU.length,
          FU = Tq(jU + 2);
        UU[FU] = 255 & nU, UU[FU + 1] = nU >>> 8, UU[FU + 2] = 255 ^ UU[FU], UU[FU + 3] = 255 ^ UU[FU + 1];
        for (var OU = 0; nU > OU; ++OU) UU[FU + OU + 4] = eU[OU];
        return 8 * (FU + 4 + nU)
      },
      zq = function(UU, jU, eU, nU, FU, OU, pU, KU, TU, wU, qU) {
        qq(jU, qU++, eU), ++FU[256];
        for (var uU = Aq(FU, 15), AU = uU[0], lU = uU[1], JU = Aq(OU, 15), WU = JU[0], aU = JU[1], zU = Jq(AU), fU = zU[0], tU = zU[1], HU = Jq(WU), DU = HU[0], RU = HU[1], LU = new mw(19), SU = 0; fU.length > SU; ++SU) LU[31 & fU[SU]]++;
        for (SU = 0; DU.length > SU; ++SU) LU[31 & DU[SU]]++;
        for (var cU = Aq(LU, 7), NU = cU[0], XU = cU[1], oU = 19; oU > 4 && !NU[Mw[oU - 1]]; --oU);
        var EU, BU, ZU, rU, YU = wU + 5 << 3,
          IU = Wq(FU, Fq) + Wq(OU, Oq) + pU,
          GU = Wq(FU, AU) + Wq(OU, WU) + pU + 14 + 3 * oU + Wq(LU, NU) + (2 * LU[16] + 3 * LU[17] + 7 * LU[18]);
        if (IU >= YU && GU >= YU) return aq(jU, qU, UU.subarray(TU, TU + wU));
        if (qq(jU, qU, 1 + (IU > GU)), qU += 2, IU > GU) {
          EU = nq(AU, lU, 0), BU = AU, ZU = nq(WU, aU, 0), rU = WU;
          var hU = nq(NU, XU, 0);
          for (qq(jU, qU, tU - 257), qq(jU, qU + 5, RU - 1), qq(jU, qU + 10, oU - 4), qU += 14, SU = 0; oU > SU; ++SU) qq(jU, qU + 3 * SU, NU[Mw[SU]]);
          qU += 3 * oU;
          for (var VU = [fU, DU], yU = 0; 2 > yU; ++yU) {
            var iU = VU[yU];
            for (SU = 0; iU.length > SU; ++SU) qq(jU, qU, hU[gU = 31 & iU[SU]]), qU += NU[gU], gU > 15 && (qq(jU, qU, iU[SU] >>> 5 & 127), qU += iU[SU] >>> 12)
          }
        } else EU = pq, BU = Fq, ZU = Kq, rU = Oq;
        for (SU = 0; KU > SU; ++SU)
          if (nU[SU] > 255) {
            var gU;
            uq(jU, qU, EU[257 + (gU = nU[SU] >>> 18 & 31)]), qU += BU[gU + 257], gU > 7 && (qq(jU, qU, nU[SU] >>> 23 & 31), qU += sw[gU]);
            var QU = 31 & nU[SU];
            uq(jU, qU, ZU[QU]), qU += rU[QU], QU > 3 && (uq(jU, qU, nU[SU] >>> 5 & 8191), qU += bw[QU])
          } else uq(jU, qU, EU[nU[SU]]), qU += BU[nU[SU]];
        return uq(jU, qU, EU[256]), qU + BU[256]
      },
      fq = new kw([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      tq = (new Cw(0), function() {
        for (var UU = new kw(256), jU = 0; 256 > jU; ++jU) {
          for (var eU = jU, nU = 9; --nU;) eU = (1 & eU && 3988292384) ^ eU >>> 1;
          UU[jU] = eU
        }
        return UU
      }()),
      Hq = function(UU, jU, eU) {
        for (; eU; ++jU) UU[jU] = eU, eU >>>= 8
      };
    const Dq = !!ee || !!je,
      Rq = new WeakMap,
      Lq = "text/plain";
    let Sq = 0,
      cq = !1;
    const Nq = (UU, jU) => {
        const [eU, nU] = UU.split("#"), [FU, OU] = eU.split("?");
        if (!OU) return UU;
        const pU = OU.split("&").filter((UU => UU.split("=")[0] !== jU)).join("&");
        return `${FU}${pU?`?${pU}`:""}${nU?`#${nU}`:""}`
      },
      Xq = function(UU, jU) {
        let eU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var nU;
        const [FU, OU] = UU.split("?"), pU = DF({}, jU), KU = null !== (nU = null == OU ? void 0 : OU.split("&").map((UU => {
          var jU;
          const [nU, FU] = UU.split("="), OU = eU && null !== (jU = pU[nU]) && void 0 !== jU ? jU : FU;
          return delete pU[nU], `${nU}=${OU}`
        }))) && void 0 !== nU ? nU : [], TU = function(UU) {
          let jU, eU, nU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const FU = [];
          return Cp(UU, (function(UU, nU) {
            Le(UU) || Le(nU) || "undefined" === nU || (jU = encodeURIComponent((UU => UU instanceof File)(UU) ? UU.name : UU.toString()), eU = encodeURIComponent(nU), FU[FU.length] = eU + "=" + jU)
          })), FU.join(nU)
        }(pU);
        return TU && KU.push(TU), KU.length > 0 ? `${FU}?${KU.join("&")}` : FU
      },
      oq = UU => {
        if (UU._encodedBody) return UU._encodedBody;
        const {
          data: jU,
          compression: eU
        } = UU;
        if (!jU) return;
        if (eU === tw.GZipJS) {
          const UU = function(UU, jU) {
            void 0 === jU && (jU = {});
            var eU = function() {
                var UU = 4294967295;
                return {
                  p(jU) {
                    for (var eU = UU, nU = 0; jU.length > nU; ++nU) eU = tq[255 & eU ^ jU[nU]] ^ eU >>> 8;
                    UU = eU
                  },
                  d: () => 4294967295 ^ UU
                }
              }(),
              nU = UU.length;
            eU.p(UU);
            var FU, OU, pU, KU, TU = (KU = 10 + ((FU = jU).filename && FU.filename.length + 1 || 0), function(UU, jU, eU, nU, FU, OU) {
                var pU = UU.length,
                  KU = new Cw(nU + pU + 5 * (1 + Math.floor(pU / 7e3)) + 8),
                  TU = KU.subarray(nU, KU.length - 8),
                  wU = 0;
                if (!jU || 8 > pU)
                  for (var qU = 0; pU >= qU; qU += 65535) {
                    var uU = qU + 65535;
                    pU > uU ? wU = aq(TU, wU, UU.subarray(qU, uU)) : (TU[qU] = OU, wU = aq(TU, wU, UU.subarray(qU, pU)))
                  } else {
                    for (var AU = fq[jU - 1], lU = AU >>> 13, JU = 8191 & AU, WU = (1 << eU) - 1, aU = new mw(32768), zU = new mw(WU + 1), fU = Math.ceil(eU / 3), tU = 2 * fU, HU = function(jU) {
                        return (UU[jU] ^ UU[jU + 1] << fU ^ UU[jU + 2] << tU) & WU
                      }, DU = new kw(25e3), RU = new mw(288), LU = new mw(32), SU = 0, cU = 0, NU = (qU = 0, 0), XU = 0, oU = 0; pU > qU; ++qU) {
                      var EU = HU(qU),
                        BU = 32767 & qU,
                        ZU = zU[EU];
                      if (aU[BU] = ZU, zU[EU] = BU, qU >= XU) {
                        var rU = pU - qU;
                        if ((SU > 7e3 || NU > 24576) && rU > 423) {
                          wU = zq(UU, TU, 0, DU, RU, LU, cU, NU, oU, qU - oU, wU), NU = SU = cU = 0, oU = qU;
                          for (var YU = 0; 286 > YU; ++YU) RU[YU] = 0;
                          for (YU = 0; 30 > YU; ++YU) LU[YU] = 0
                        }
                        var IU = 2,
                          GU = 0,
                          hU = JU,
                          VU = BU - ZU & 32767;
                        if (rU > 2 && EU == HU(qU - VU))
                          for (var yU = Math.min(lU, rU) - 1, iU = Math.min(32767, qU), gU = Math.min(258, rU); iU >= VU && --hU && BU != ZU;) {
                            if (UU[qU + IU] == UU[qU + IU - VU]) {
                              for (var QU = 0; gU > QU && UU[qU + QU] == UU[qU + QU - VU]; ++QU);
                              if (QU > IU) {
                                if (IU = QU, GU = VU, QU > yU) break;
                                var CU = Math.min(VU, QU - 2),
                                  mU = 0;
                                for (YU = 0; CU > YU; ++YU) {
                                  var kU = qU - VU + YU + 32768 & 32767,
                                    sU = kU - aU[kU] + 32768 & 32767;
                                  sU > mU && (mU = sU, ZU = kU)
                                }
                              }
                            }
                            VU += (BU = ZU) - (ZU = aU[BU]) + 32768 & 32767
                          }
                        if (GU) {
                          DU[NU++] = 268435456 | Pw[IU] << 18 | dw[GU];
                          var bU = 31 & Pw[IU],
                            MU = 31 & dw[GU];
                          cU += sw[bU] + bw[MU], ++RU[257 + bU], ++LU[MU], XU = qU + IU, ++SU
                        } else DU[NU++] = UU[qU], ++RU[UU[qU]]
                      }
                    }
                    wU = zq(UU, TU, OU, DU, RU, LU, cU, NU, oU, qU - oU, wU)
                  }
                return wq(KU, 0, nU + Tq(wU) + 8)
              }(OU = UU, null == (pU = jU).level ? 6 : pU.level, null == pU.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(OU.length)))) : 12 + pU.mem, KU, 0, !0)),
              wU = TU.length;
            return function(UU, jU) {
              var eU = jU.filename;
              if (UU[0] = 31, UU[1] = 139, UU[2] = 8, UU[8] = 2 > jU.level ? 4 : 9 == jU.level ? 2 : 0, UU[9] = 3, 0 != jU.mtime && Hq(UU, 4, Math.floor(new Date(jU.mtime || Date.now()) / 1e3)), eU) {
                UU[3] = 8;
                for (var nU = 0; eU.length >= nU; ++nU) UU[nU + 10] = eU.charCodeAt(nU)
              }
            }(TU, jU), Hq(TU, wU - 8, eU.d()), Hq(TU, wU - 4, nU), TU
          }(function(UU) {
            var jU = UU.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(UU);
            for (var eU = new Cw(UU.length + (UU.length >>> 1)), nU = 0, FU = function(UU) {
                eU[nU++] = UU
              }, OU = 0; jU > OU; ++OU) {
              if (nU + 5 > eU.length) {
                var pU = new Cw(nU + 8 + (jU - OU << 1));
                pU.set(eU), eU = pU
              }
              var KU = UU.charCodeAt(OU);
              128 > KU ? FU(KU) : 2048 > KU ? (FU(192 | KU >>> 6), FU(128 | 63 & KU)) : KU > 55295 && 57344 > KU ? (FU(240 | (KU = 65536 + (1047552 & KU) | 1023 & UU.charCodeAt(++OU)) >>> 18), FU(128 | KU >>> 12 & 63), FU(128 | KU >>> 6 & 63), FU(128 | 63 & KU)) : (FU(224 | KU >>> 12), FU(128 | KU >>> 6 & 63), FU(128 | 63 & KU))
            }
            return wq(eU, 0, nU)
          }(iT(jU)), {
            mtime: 0
          });
          return {
            contentType: Lq,
            body: UU.buffer.slice(UU.byteOffset, UU.byteOffset + UU.byteLength),
            estimatedSize: UU.byteLength
          }
        }
        if (eU === tw.Base64) {
          const UU = function(UU) {
              return UU ? btoa(encodeURIComponent(UU).replace(/%([0-9A-F]{2})/g, ((UU, jU) => String.fromCharCode(parseInt(jU, 16))))) : UU
            }(iT(jU)),
            eU = (UU => "data=" + encodeURIComponent("string" == typeof UU ? UU : iT(UU)))(UU);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: eU,
            estimatedSize: new Blob([eU]).size
          }
        }
        const nU = iT(jU);
        return {
          contentType: "application/json",
          body: nU,
          estimatedSize: new Blob([nU]).size
        }
      },
      Eq = UU => {
        const jU = () => "sendBeacon" === UU.transport ? {
          url: Xq(UU.url, {
            compression: tw.Base64
          }),
          encodedBody: oq(DF(DF({}, UU), {}, {
            compression: tw.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: Nq(UU.url, "compression"),
          encodedBody: oq(DF(DF({}, UU), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let eU;
        try {
          eU = oq(UU)
        } catch (eU) {
          if (DO(UU.compression, QT(UU.url, "compression"))) return ip.error("Failed to gzip request body, sending uncompressed payload", eU), jU();
          throw eU
        }
        return eU && DO(UU.compression, QT(UU.url, "compression")) && !((nU = eU.body) instanceof ArrayBuffer ? HO(new Uint8Array(nU)) : ArrayBuffer.isView(nU) && HO(new Uint8Array(nU.buffer, nU.byteOffset, nU.byteLength))) ? (cq = !0, jU()) : {
          url: UU.url,
          encodedBody: eU
        };
        var nU
      },
      Bq = UU => {
        try {
          return Eq(UU)
        } catch (OU) {
          var jU;
          return ip.error(OU), void(null === (jU = UU.callback) || void 0 === jU || jU.call(UU, {
            statusCode: 0,
            error: OU
          }))
        }
      },
      Zq = function() {
        var UU = Ce((function*(UU) {
          const jU = yield function(UU) {
            return XO.apply(this, arguments)
          }(iT(UU.data), OU.DEBUG, {
            rethrow: !0
          });
          if (!jU) return UU;
          const eU = yield jU.arrayBuffer();
          return DF(DF({}, UU), {}, {
            _encodedBody: {
              contentType: Lq,
              body: eU,
              estimatedSize: eU.byteLength
            }
          })
        }));
        return function(jU) {
          return UU.apply(this, arguments)
        }
      }(),
      rq = /Failed to fetch|NetworkError|Load failed/i,
      Yq = UU => "TypeError" === (null == UU ? void 0 : UU.name) && rq.test((null == UU ? void 0 : UU.message) || ""),
      Iq = UU => {
        try {
          const jU = function(UU) {
            let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof UU || !UU) return;
            const eU = UU.trim(),
              nU = /^\d+\s*,/.test(eU) ? eU.slice(0, eU.indexOf(",")).trim() : eU;
            if (/^\d+$/.test(nU)) {
              const UU = 1e3 * Math.min(Number(nU), 300);
              return UU > 0 ? UU : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(nU)) return;
            const FU = /^\w{3} \w{3} /.test(nU) ? nU + " GMT" : nU,
              OU = Date.parse(FU) - jU;
            return Number.isFinite(OU) && OU > 0 ? Math.min(OU, TF) : void 0
          }(UU());
          return Le(jU) ? void 0 : Math.min(jU, 3e4)
        } catch (UU) {
          return
        }
      },
      Gq = UU => {
        const jU = Bq(UU);
        if (!jU) return;
        const eU = new ee;
        Rq.set(eU, !0);
        const {
          url: nU,
          encodedBody: FU
        } = jU;
        eU.open(UU.method || "GET", nU, !0);
        const {
          contentType: OU,
          body: pU
        } = null != FU ? FU : {};
        Cp(UU.headers, (function(UU, jU) {
          eU.setRequestHeader(jU, UU)
        })), OU && eU.setRequestHeader("Content-Type", OU), UU.timeout && (eU.timeout = UU.timeout), eU.onreadystatechange = () => {
          if (4 === eU.readyState) {
            var jU;
            const nU = {
              statusCode: eU.status,
              text: eU.responseText
            };
            if (200 === eU.status) try {
              nU.json = JSON.parse(eU.responseText)
            } catch (UU) {}
            null === (jU = UU.callback) || void 0 === jU || jU.call(UU, nU, Iq((() => eU.getResponseHeader("Retry-After"))))
          }
        }, eU.send(pU)
      },
      hq = UU => {
        const jU = Bq(UU);
        if (!jU) return;
        const {
          url: eU,
          encodedBody: nU
        } = jU, {
          contentType: FU,
          body: OU,
          estimatedSize: pU
        } = null != nU ? nU : {}, KU = new Headers;
        Cp(UU.headers, (function(UU, jU) {
          KU.append(jU, UU)
        })), FU && KU.append("Content-Type", FU);
        let TU = null,
          wU = !1;
        if (ne) {
          const jU = new ne;
          TU = {
            signal: jU.signal,
            timeout: setTimeout((() => {
              wU = !0;
              try {
                jU.abort(AF("AbortError", "PostHog request timed out" + ((eU = UU.timeout) ? ` after ${eU}ms` : "")))
              } catch (UU) {
                uU(UU)
              }
              var eU
            }), UU.timeout)
          }
        }
        let qU = !1;
        const uU = jU => {
          var eU;
          qU || (qU = !0, wU && "AbortError" === (null == jU ? void 0 : jU.name) || Yq(jU) ? ip.warn(jU) : ip.error(jU), null === (eU = UU.callback) || void 0 === eU || eU.call(UU, {
            statusCode: 0,
            error: jU
          }))
        };
        let AU = 0;
        const lU = () => {
          Sq -= AU, AU = 0, TU && clearTimeout(TU.timeout)
        };
        try {
          const jU = DF({
              method: (null == UU ? void 0 : UU.method) || "GET",
              headers: KU,
              referrerPolicy: "strict-origin",
              body: OU,
              signal: null == TU ? void 0 : TU.signal
            }, UU.fetchOptions),
            nU = null != pU ? pU : Le(OU) ? 0 : void 0;
          jU.keepalive = "POST" === jU.method && !UU._keepaliveDisabled && !1 !== jU.keepalive && jU.body === OU && !Le(nU) && nU >= 0 && 52428.8 > Sq + nU, jU.keepalive && (AU = nU, Sq += AU), je(eU, jU).then((jU => jU.text().then((eU => {
            var nU;
            if (qU) return;
            const FU = {
              statusCode: jU.status,
              text: eU
            };
            if (200 === jU.status) try {
              FU.json = JSON.parse(eU)
            } catch (UU) {
              ip.error(UU)
            }
            qU = !0, lU(), null === (nU = UU.callback) || void 0 === nU || nU.call(UU, FU, Iq((() => jU.headers.get("Retry-After"))))
          })))).catch((UU => {
            lU(), uU(UU)
          })).finally(lU)
        } catch (UU) {
          lU(), uU(UU)
        }
      },
      Vq = UU => {
        try {
          var jU;
          const {
            url: eU,
            encodedBody: nU
          } = Eq(UU), {
            contentType: FU,
            body: OU,
            estimatedSize: pU
          } = null != nU ? nU : {};
          if (!OU) return;
          const KU = OU instanceof Blob ? OU : new Blob([OU], {
            type: FU
          });
          if (Pj.sendBeacon(eU, KU)) return;
          const TU = te(UU.data) ? UU.data : null === (jU = UU.data) || void 0 === jU ? void 0 : jU.batch;
          if (te(TU) && TU.length > 1 && (null != pU ? pU : 0) > 16384) {
            const jU = Math.ceil(TU.length / 2),
              eU = jU => te(UU.data) ? jU : DF(DF({}, UU.data), {}, {
                batch: jU
              });
            return Vq(DF(DF({}, UU), {}, {
              data: eU(TU.slice(0, jU))
            })), void Vq(DF(DF({}, UU), {}, {
              data: eU(TU.slice(jU))
            }))
          }
          ip.warn(`Beacon of ~${null!=pU?pU:0} bytes was rejected by the browser, falling back to ${je?"fetch":"XHR"}`), je ? hq(DF(DF({}, UU), {}, {
            _keepaliveDisabled: !0
          })) : Gq(UU)
        } catch (UU) {
          ip.warn("Beacon send failed", UU)
        }
      },
      yq = (UU, jU, eU, nU) => {
        const FU = "query" === nU ? "POST" === jU ? "sent_at" : "_" : void 0;
        return Xq(eU === tw.GZipJS ? Nq(UU, "compression") : UU, DF(DF({}, FU ? {
          [FU]: Date.now().toString()
        } : {}), eU === tw.GZipJS ? {} : {
          compression: eU
        }))
      },
      iq = (() => {
        const UU = [];
        return je && UU.push({
          transport: "fetch",
          method: hq
        }), ee && UU.push({
          transport: "XHR",
          method: Gq
        }), (null == Pj ? void 0 : Pj.sendBeacon) && UU.push({
          transport: "sendBeacon",
          method: Vq
        }), UU
      })();
    let gq = !Dq && -1 === (null == Oe ? void 0 : Oe.indexOf("MSIE")) && -1 === (null == Oe ? void 0 : Oe.indexOf("Mozilla"));

    function Qq(UU, jU, eU) {
      var nU, FU, OU;
      eU && (jU = DF(DF({}, jU), {}, {
        callback: UU => eU(UU)
      })), UU.__loaded ? gq ? UU.__request_queue.push(jU) : UU.rateLimiter.isServerRateLimited(jU.batchKey) ? jU.fireCallbackOnDrop && (null === (FU = jU.callback) || void 0 === FU || FU.call(jU, {
        statusCode: 429
      })) : (jU.transport = jU.transport || UU.config.api_transport, jU.headers = DF(DF({}, UU.config.request_headers), jU.headers), jU.compression = "best-available" === jU.compression ? null !== (nU = UU.compression) && void 0 !== nU ? nU : jU.compressionFallback : jU.compression, (Le(UU.config.disable_beacon) ? UU.config.__preview_disable_beacon : UU.config.disable_beacon) && (jU.disableTransport = ["sendBeacon"]), jU.fetchOptions = jU.fetchOptions || UU.config.fetch_options, ((UU, jU) => {
        var eU, nU, FU;
        const OU = DF(DF({}, UU), {}, {
          callback: null != jU ? jU : jU => {
            var eU;
            return null === (eU = UU.callback) || void 0 === eU ? void 0 : eU.call(UU, jU)
          }
        });
        OU.timeout = OU.timeout || 6e4;
        const pU = null !== (eU = OU.transport) && void 0 !== eU ? eU : "fetch";
        "sendBeacon" === pU && Le(OU.compression) && OU.data && (OU.compression = tw.Base64), "POST" === OU.method && OU.data && ("capture-body" === OU.timestampMode ? OU.data = (UU => {
          var jU, eU;
          const nU = (te(UU) ? UU : [UU]).map((UU => DF(DF({}, UU), UU.timestamp instanceof Date && !isNaN(UU.timestamp.getTime()) ? {
              timestamp: UU.timestamp.toISOString()
            } : {}))),
            FU = nU[0];
          return {
            api_key: null !== (jU = null == FU || null === (eU = FU.properties) || void 0 === eU ? void 0 : eU.token) && void 0 !== jU ? jU : null == FU ? void 0 : FU.token,
            batch: nU,
            sent_at: (new Date).toISOString()
          }
        })(OU.data) : "body" === OU.timestampMode && (OU.data = function(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return te(UU) ? UU.map((UU => DF(DF({}, UU), {}, {
            sent_at: jU
          }))) : DF(DF({}, UU), {}, {
            sent_at: jU
          })
        }(OU.data))), OU.url = yq(OU.url, OU.method, OU.compression, OU.timestampMode);
        const KU = iq.filter((UU => !OU.disableTransport || !UU.transport || !OU.disableTransport.includes(UU.transport))),
          TU = null !== (nU = null === (FU = function(UU, jU) {
            for (let eU = 0; UU.length > eU; eU++)
              if (jU(UU[eU])) return UU[eU]
          }(KU, (UU => UU.transport === pU))) || void 0 === FU ? void 0 : FU.method) && void 0 !== nU ? nU : KU[0].method;
        if (!TU) throw new Error("No available transport method");
        const wU = UU => {
          try {
            TU(UU)
          } catch (UU) {
            var jU;
            Yq(UU) ? ip.warn(UU) : ip.error(UU), null === (jU = OU.callback) || void 0 === jU || jU.call(OU, {
              statusCode: 0,
              error: UU
            })
          }
        };
        "sendBeacon" !== pU && !OU.preferSyncCompression && OU.data && OU.compression === tw.GZipJS && Fe && "undefined" != typeof Promise && !cq ? Zq(OU).then((UU => {
          wU(UU)
        })).catch((jU => {
          if (RO(jU)) return cq = !0, void wU(DF(DF({}, OU), {}, {
            compression: void 0,
            url: yq(UU.url, UU.method, void 0, UU.timestampMode)
          }));
          (UU => {
            if (!UU || "object" != typeof UU) return !1;
            const jU = "name" in UU ? String(UU.name) : "";
            return RO(UU) || jU === tO
          })(jU) && (cq = !0), wU(OU)
        })) : wU(OU)
      })(jU, ((nU, FU) => {
        var OU, pU, KU;
        UU.rateLimiter.checkForLimiting(nU), 400 > nU.statusCode || null === (OU = (pU = UU.config).on_request_error) || void 0 === OU || OU.call(pU, nU), eU ? eU(nU, FU) : null === (KU = jU.callback) || void 0 === KU || KU.call(jU, nU)
      }))) : jU.fireCallbackOnDrop && (null === (OU = jU.callback) || void 0 === OU || OU.call(jU, {
        statusCode: 0
      }))
    }
    var Cq = class {
      constructor(UU, jU) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = be((null == jU ? void 0 : jU.flush_interval_ms) || 3e3, 250, 5e3, ip.createLogger("flush interval"), 3e3), this._sendRequest = UU
      }
      enqueue(UU) {
        this._queue.push(UU), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const UU = this._queue.length > 0 ? this._formatQueue() : {},
          jU = Object.values(UU);
        [...jU.filter((UU => 0 === UU.url.indexOf("/e"))), ...jU.filter((UU => 0 !== UU.url.indexOf("/e")))].map((UU => {
          this._sendRequestSafely(DF(DF({}, UU), {}, {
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
          const UU = this._formatQueue();
          for (const jU in UU) this._sendRequestSafely(UU[jU])
        }
      }
      _sendRequestSafely(UU, jU) {
        try {
          this._sendRequest(UU, jU)
        } catch (UU) {
          ip.error(UU)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const UU = {},
          jU = {};
        Cp(this._queue, (eU => {
          var nU;
          const FU = eU,
            OU = ((FU ? FU.batchKey : null) || FU.url) + (FU.batchGroup ? `:${FU.batchGroup}` : "");
          Le(UU[OU]) && (UU[OU] = DF(DF({}, FU), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), jU[OU] = []), null === (nU = UU[OU].data) || void 0 === nU || nU.push(FU.data), FU.callback && jU[OU].push(FU.callback)
        }));
        for (const eU in jU) {
          const nU = jU[eU];
          nU.length && (UU[eU].callback = UU => {
            for (const jU of nU) jU(UU)
          })
        }
        return this._queue = [], UU
      }
    };
    const mq = ["retriesPerformedSoFar"];
    var kq = class {
        constructor(UU) {
          this._instance = UU, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!Le(xj) && "onLine" in xj.navigator) {
            if (this._areWeOnline = xj.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, Pp(xj, "online", this._onlineListener), Pp(xj, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(UU, jU) {
          let {
            retriesPerformedSoFar: eU
          } = UU, nU = oO(UU, mq);
          Ee(eU) && (nU.url = Xq(nU.url, {
            retry_count: eU
          })), Qq(this._instance, jU ? DF(DF({}, nU), {}, {
            transport: jU
          }) : nU, ((UU, jU) => {
            var FU;
            if (200 !== UU.statusCode && (400 > UU.statusCode || UU.statusCode >= 500)) {
              if ((0 === UU.statusCode ? 3 : 10) > (null != eU ? eU : 0)) return void this._enqueue(DF({
                retriesPerformedSoFar: eU
              }, nU), jU);
              0 === UU.statusCode && ip.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=eU?eU:0} retries.`)
            }
            null === (FU = nU.callback) || void 0 === FU || FU.call(nU, UU)
          }))
        }
        _enqueue(UU, jU) {
          const eU = UU.retriesPerformedSoFar || 0;
          UU.retriesPerformedSoFar = eU + 1;
          const nU = Math.max(function(UU) {
              const jU = 3e3 * Math.pow(2, UU),
                eU = jU / 2,
                nU = Math.min(18e5, jU),
                FU = (Math.random() - .5) * (nU - eU);
              return Math.ceil(nU + FU)
            }(eU), null != jU ? jU : 0),
            FU = Date.now() + nU;
          this._queue.push({
            retryAt: FU,
            requestOptions: UU
          });
          let OU = `Enqueued failed request for retry in ${nU}`;
          navigator.onLine || (OU += " (Browser is offline)"), ip.warn(OU), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const UU = Date.now(),
            jU = [],
            eU = this._queue.filter((eU => UU > eU.retryAt || (jU.push(eU), !1)));
          if (this._queue = jU, eU.length > 0)
            for (const {
                requestOptions: nU
              }
              of eU) this.retriableRequest(nU)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, Le(xj) || (this._onlineListener && (xj.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (xj.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: UU
            }
            of this._queue) try {
            this._instance._send_request(DF(DF({}, UU), {}, {
              callback: te(UU.data) ? void 0 : UU.callback,
              transport: "sendBeacon"
            }))
          } catch (nU) {
            ip.error(nU)
          }
          this._queue = []
        }
      },
      sq = class {
        constructor(UU) {
          this._instance = UU, this._updateScrollData = () => {
            var UU, jU, eU, nU;
            this._context || (this._context = {});
            const FU = this.scrollElement(),
              OU = this.scrollY(),
              pU = FU ? Math.max(0, FU.scrollHeight - FU.clientHeight) : 0,
              KU = OU + ((null == FU ? void 0 : FU.clientHeight) || 0),
              TU = (null == FU ? void 0 : FU.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(OU), this._context.maxScrollY = Math.max(OU, null !== (UU = this._context.maxScrollY) && void 0 !== UU ? UU : 0), this._context.maxScrollHeight = Math.max(pU, null !== (jU = this._context.maxScrollHeight) && void 0 !== jU ? jU : 0), this._context.lastContentY = KU, this._context.maxContentY = Math.max(KU, null !== (eU = this._context.maxContentY) && void 0 !== eU ? eU : 0), this._context.maxContentHeight = Math.max(TU, null !== (nU = this._context.maxContentHeight) && void 0 !== nU ? nU : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const UU = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), UU
        }
        startMeasuringScrollPosition() {
          Pp(xj, "scroll", this._updateScrollData, {
            capture: !0
          }), Pp(xj, "scrollend", this._updateScrollData, {
            capture: !0
          }), Pp(xj, "resize", this._updateScrollData)
        }
        scrollElement() {
          var UU;
          if (!this._scrollRoot) return null == xj || null === (UU = xj.document) || void 0 === UU ? void 0 : UU.documentElement;
          {
            const UU = te(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const eU of UU) {
              var jU;
              const UU = null == xj || null === (jU = xj.document) || void 0 === jU ? void 0 : jU.querySelector(eU);
              if (UU) return UU
            }
          }
        }
        _scrollPosition(UU) {
          var jU, eU;
          const nU = "y" === UU ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const UU = this.scrollElement();
            return UU && UU[nU] || 0
          }
          return xj ? "y" === UU ? xj.scrollY || xj.pageYOffset || (null === (jU = xj.document) || void 0 === jU || null === (jU = jU.documentElement) || void 0 === jU ? void 0 : jU.scrollTop) || 0 : xj.scrollX || xj.pageXOffset || (null === (eU = xj.document) || void 0 === eU || null === (eU = eU.documentElement) || void 0 === eU ? void 0 : eU.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const bq = UU => nw(null == UU ? void 0 : UU.config.mask_personal_data_properties, null == UU ? void 0 : UU.config.custom_personal_data_properties, null == UU ? void 0 : UU.config.disable_capture_url_hashes);
    var Mq = class {
        constructor(UU, jU, eU, nU) {
          this._onSessionIdCallback = UU => {
            const jU = this._getStored();
            if (jU && jU.sessionId === UU) return;
            const eU = {
              sessionId: UU,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [tj]: eU
            })
          }, this._instance = UU, this._sessionIdManager = jU, this._persistence = eU, this._sessionSourceParamGenerator = nU || bq, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[tj]
        }
        getSetOnceProps() {
          var UU;
          const jU = null === (UU = this._getStored()) || void 0 === UU ? void 0 : UU.props;
          return jU ? "r" in jU ? Fw(jU, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: jU.referringDomain,
            $pathname: jU.initialPathName,
            utm_source: jU.utm_source,
            utm_campaign: jU.utm_campaign,
            utm_medium: jU.utm_medium,
            utm_content: jU.utm_content,
            utm_term: jU.utm_term
          } : {}
        }
        getSessionProps() {
          const UU = {};
          return Cp(bp(this.getSetOnceProps()), ((jU, eU) => {
            "$current_url" === eU && (eU = "url"), UU[`$session_entry_${Je(eU)}`] = jU
          })), UU
        }
      },
      xq = class {
        on(UU, jU) {
          return this._events[UU] || (this._events[UU] = []), this._events[UU].push(jU), () => {
            this._events[UU] = this._events[UU].filter((UU => UU !== jU))
          }
        }
        emit(UU, jU) {
          for (const eU of this._events[UU] || []) eU(jU);
          for (const eU of this._events["*"] || []) eU(UU, jU)
        }
        constructor() {
          this._events = {}
        }
      };
    const vq = gp("[SessionId]"),
      Pq = 864e5;
    var dq = class {
      on(UU, jU) {
        return this._eventEmitter.on(UU, jU)
      }
      constructor(UU, jU, eU) {
        var nU;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new xq, this._sessionHasBeenIdleTooLong = (UU, jU) => !(!Ee(UU) || !Ee(jU)) && Math.abs(UU - jU) > this.sessionTimeoutMs, !UU.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === UU.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = UU.config, this._persistence = UU.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = jU || pK, this._windowIdGenerator = eU || pK;
        const FU = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * be(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, vq.createLogger("session_idle_timeout_seconds"), 1800), UU.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + FU + "_window_id", this._primary_window_exists_storage_key = "ph_" + FU + "_primary_window_exists", this._canUseSessionStorage()) {
          const UU = XK._parse(this._window_id_storage_key),
            jU = XK._parse(this._primary_window_exists_storage_key);
          UU && !jU ? this._windowId = UU : XK._remove(this._window_id_storage_key), XK._set(this._primary_window_exists_storage_key, !0)
        }(null === (nU = this._config.bootstrap) || void 0 === nU ? void 0 : nU.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(UU) {
        return Le(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(UU), this._sessionId && UU(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((jU => jU !== UU))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && XK._is_supported()
      }
      _setWindowId(UU) {
        UU !== this._windowId && (this._windowId = UU, this._canUseSessionStorage() && XK._set(this._window_id_storage_key, UU))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? XK._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(UU) {
        const jU = this._lastPersistedActivityTimestamp;
        return !Ne(jU) && !Ne(UU) && 5e3 > Math.abs(UU - jU)
      }
      _setSessionId(UU, jU, eU) {
        const nU = jU !== this._sessionActivityTimestamp,
          FU = !(UU !== this._sessionId || eU !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = eU, this._sessionActivityTimestamp = jU, this._sessionId = UU, FU && !nU || FU && this._isActivityChangeBelowGranularity(jU) || (this._lastPersistedActivityTimestamp = jU, this._persistence.register({
          [PU]: [jU, UU, eU]
        }))
      }
      _useCrossTabRefreshHardening() {
        var UU;
        const jU = null === (UU = this._config) || void 0 === UU ? void 0 : UU.persistence_save_debounce_ms;
        return Ee(jU) && jU > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(PU) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var UU;
        if (Ne(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, jU, eU] = this._getSessionId();
        jU === this._sessionId && eU === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [PU]: [this._sessionActivityTimestamp, null !== (UU = this._sessionId) && void 0 !== UU ? UU : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [UU] = this._getSessionId(), jU = Ee(UU) ? UU : 0, eU = Ee(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(jU, eU)
      }
      _isSessionIdleAfterCrossTabRefresh(UU) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(UU, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const UU = this._persistence.props[PU];
        return te(UU) && 2 === UU.length && UU.push(UU[0]), UU || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eU = function(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const eU = (UU => {
              const jU = UU.replace(/-/g, "");
              if (32 !== jU.length) throw new Error("Not a valid UUID");
              if ("7" !== jU[12]) throw new Error("Not a UUIDv7");
              return parseInt(jU.substring(0, 12), 16)
            })(UU);
            return eU > jU + 6e4 ? void vq.error("Bootstrap sessionID cannot be in the future") : eU
          } catch (UU) {
            return void vq.error("Invalid sessionID in bootstrap", UU)
          }
        }(UU);
        return !Le(eU) && (jU ? this._pendingBootstrapSession = {
          sessionId: UU,
          sessionStartTimestamp: eU
        } : this._setSessionId(UU, (new Date).getTime(), eU), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && xj && (xj.removeEventListener(mj, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && XK._remove(this._primary_window_exists_storage_key)
        }, Pp(xj, mj, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const nU = jU || (new Date).getTime(),
          FU = this._sessionId;
        if (eU) this._lastCookieSyncTimestamp = nU;
        else if (Ne(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > nU || nU - this._lastCookieSyncTimestamp >= 1e3) {
          var OU, pU;
          null === (OU = (pU = this._persistence).syncCookieProperties) || void 0 === OU || OU.call(pU), this._lastCookieSyncTimestamp = nU
        }
        let [, KU, TU] = this._getSessionId();
        const wU = !Le(FU) && KU !== FU,
          qU = this._freshestActivityTimestamp();
        let uU = this._getWindowId();
        const AU = this._pendingBootstrapSession,
          lU = !!AU && (AU.sessionStartTimestamp > nU + 6e4 || nU - AU.sessionStartTimestamp > Pq),
          JU = AU ? lU : Ee(TU) && Math.abs(nU - TU) > Pq;
        let WU = !1,
          aU = wU,
          zU = !KU || !!AU;
        const fU = KU;
        let tU = !zU && !UU && this._sessionHasBeenIdleTooLong(nU, qU);
        if (tU && (tU = this._isSessionIdleAfterCrossTabRefresh(nU), tU || vq.info("cross-tab refresh kept the session alive", {
            sessionId: KU
          }), [, KU, TU] = this._getSessionId(), tU || (zU = !KU || !!AU)), zU || tU || JU) {
          aU = !1;
          const UU = AU && !lU;
          KU = UU ? AU.sessionId : this._sessionIdGenerator(), uU = this._windowIdGenerator(), vq.info("new session ID assigned", {
            sessionId: KU,
            windowId: uU,
            bootstrapped: !!UU,
            changeReason: {
              noSessionId: zU,
              activityTimeout: tU,
              sessionPastMaximumLength: JU
            }
          }), TU = UU ? AU.sessionStartTimestamp : nU, this._pendingBootstrapSession = void 0, WU = !0
        } else uU || (uU = this._windowIdGenerator(), WU = !0), aU = aU || KU !== fU, aU && (vq.info("adopted cross-tab session id", {
          sessionId: KU,
          windowId: uU
        }), WU = !0);
        const HU = Ee(qU) && UU && !JU ? qU : nU,
          DU = Ee(TU) ? TU : (new Date).getTime();
        this._setWindowId(uU), this._setSessionId(KU, HU, DU), UU || this._resetIdleTimer();
        const RU = {
          noSessionId: zU,
          activityTimeout: tU,
          sessionPastMaximumLength: JU,
          crossTabAdoption: aU
        };
        return WU && this._sessionIdChangedHandlers.forEach((UU => UU(KU, uU, RU))), {
          sessionId: KU,
          windowId: uU,
          sessionStartTimestamp: DU,
          changeReason: WU ? RU : void 0,
          lastActivityTimestamp: qU
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const UU = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: UU
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const Uu = function(UU, jU) {
      if (!UU) return !1;
      const eU = UU.userAgent;
      if (eU && se(eU, jU)) return !0;
      try {
        const eU = null == UU ? void 0 : UU.userAgentData;
        if ((null == eU ? void 0 : eU.brands) && eU.brands.some((UU => se(null == UU ? void 0 : UU.brand, jU)))) return !0
      } catch (UU) {}
      return !!UU.webdriver
    };

    function ju() {
      return (ju = Ce((function*() {
        const UU = null == Pj ? void 0 : Pj.userAgentData;
        if (null == UU ? void 0 : UU.getHighEntropyValues) try {
          const jU = yield UU.getHighEntropyValues(["model"]), eU = null == jU ? void 0 : jU.model;
          return Se(eU) && eU.length > 0 ? eU : void 0
        } catch (UU) {
          return void ip.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", UU)
        }
      }))).apply(this, arguments)
    }

    function eu(UU, jU) {
      let eU = `$survey_${jU}/${UU.id}`;
      return UU.current_iteration && UU.current_iteration > 0 && (eU = `$survey_${jU}/${UU.id}/${UU.current_iteration}`), eU
    }

    function nu(UU) {
      var jU;
      return !!(null === (jU = UU.conditions) || void 0 === jU || null === (jU = jU.events) || void 0 === jU || null === (jU = jU.values) || void 0 === jU ? void 0 : jU.length)
    }
    const Fu = (UU, jU) => {
        if (!(UU => {
            try {
              new RegExp(UU)
            } catch (UU) {
              return !1
            }
            return !0
          })(jU)) return !1;
        try {
          return new RegExp(jU).test(UU)
        } catch (UU) {
          return !1
        }
      },
      Ou = UU => UU.toLowerCase(),
      pu = {
        exact: (UU, jU) => jU.some((jU => UU.some((UU => jU === UU)))),
        is_not: (UU, jU) => jU.every((jU => UU.every((UU => jU !== UU)))),
        regex: (UU, jU) => jU.some((jU => UU.some((UU => Fu(jU, UU))))),
        not_regex: (UU, jU) => jU.every((jU => UU.every((UU => !Fu(jU, UU))))),
        icontains: (UU, jU) => jU.map(Ou).some((jU => UU.map(Ou).some((UU => jU.includes(UU))))),
        not_icontains: (UU, jU) => jU.map(Ou).every((jU => UU.map(Ou).every((UU => !jU.includes(UU))))),
        gt: (UU, jU) => jU.some((jU => {
          const eU = parseFloat(jU);
          return !isNaN(eU) && UU.some((UU => eU > parseFloat(UU)))
        })),
        lt: (UU, jU) => jU.some((jU => {
          const eU = parseFloat(jU);
          return !isNaN(eU) && UU.some((UU => eU < parseFloat(UU)))
        }))
      };

    function Ku(UU, jU) {
      return !UU || Object.entries(UU).every((UU => {
        let [eU, nU] = UU;
        const FU = null == jU ? void 0 : jU[eU];
        if (null == FU) return !1;
        const OU = pu[nU.operator];
        return !!OU && OU(nU.values.map(String), [String(FU)])
      }))
    }

    function Tu(UU, jU, eU) {
      return iT({
        distinct_id: UU,
        userPropertiesToSet: jU,
        userPropertiesToSetOnce: eU
      })
    }
    const wu = "custom",
      qu = "i.posthog.com",
      uu = /^\/static\//,
      Au = ["/s/", "/e/", "/i/"];
    var lu = class {
      constructor(UU) {
        this._regionCache = {}, this.instance = UU
      }
      get apiHost() {
        const UU = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === UU ? "https://us.i.posthog.com" : UU
      }
      get flagsApiHost() {
        const UU = this.instance.config.flags_api_host;
        return UU ? UU.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var UU;
        let jU = null === (UU = this.instance.config.ui_host) || void 0 === UU ? void 0 : UU.replace(/\/$/, "");
        return jU || (jU = this.apiHost.replace(`.${qu}`, ".posthog.com")), "https://app.posthog.com" === jU ? "https://us.posthog.com" : jU
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : wu), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(UU) {
        if (!uu.test(UU)) return;
        const jU = this.instance.config.asset_host;
        return "string" == typeof jU && jU.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(UU) {
        const jU = gT(UU);
        return jU ? jU.protocol + "//" + jU.host + jU.pathname : void 0
      }
      _prepareEndpoint(UU, jU, eU) {
        if ("ui" === UU) return eU;
        let nU = eU;
        const FU = this.instance.config.rewriteRequestPath;
        if (FU) {
          var OU;
          const UU = (null === (OU = gT(eU)) || void 0 === OU ? void 0 : OU.href) || eU;
          nU = FU(new URL(UU)).toString()
        }
        if (FU && "api" === UU && Au.some((UU => 0 === jU.indexOf(UU)))) {
          const UU = this._urlKey(nU);
          if (UU) {
            const jU = this.apiHost;
            let eU = this._ingestionEndpoints;
            (null == eU ? void 0 : eU.apiHost) === jU && eU.rewriteRequestPath === FU || (eU = {
              apiHost: jU,
              rewriteRequestPath: FU,
              urls: new Set
            }, this._ingestionEndpoints = eU), eU.urls.add(UU)
          }
        }
        return nU
      }
      isIngestionEndpoint(UU) {
        const jU = this._ingestionEndpoints,
          eU = this._urlKey(UU);
        return (null == jU ? void 0 : jU.apiHost) === this.apiHost && jU.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!eU && jU.urls.has(eU)
      }
      endpointFor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (jU && (jU = "/" === jU[0] ? jU : `/${jU}`), "ui" === UU) return this._prepareEndpoint(UU, jU, this.uiHost + jU);
        if ("flags" === UU) return this._prepareEndpoint(UU, jU, this.flagsApiHost + jU);
        if ("assets" === UU) {
          const eU = this._staticAssetHostOverride(jU);
          if (eU) return this._prepareEndpoint(UU, jU, `${eU}${jU}`)
        }
        if (this.region === wu) return this._prepareEndpoint(UU, jU, this.apiHost + jU);
        const eU = qu + jU;
        switch (UU) {
          case "assets":
            return this._prepareEndpoint(UU, jU, `https://${this.region}-assets.${eU}`);
          case "api":
            return this._prepareEndpoint(UU, jU, `https://${this.region}.${eU}`)
        }
      }
    };
    const Ju = gp("[Surveys]"),
      Wu = UU => {
        try {
          const jU = (UU => ((UU, jU) => `seenSurvey_${function(UU){return UU.current_iteration&&UU.current_iteration>0?`${UU.id}_${UU.current_iteration}`:UU.id}(jU)}`)(0, UU))(UU);
          if (localStorage.getItem(jU)) return;
          localStorage.setItem(jU, "true")
        } catch (UU) {
          Ju.error("Failed to persist survey seen state", UU)
        }
      },
      au = [Rw, Sw, Lw],
      zu = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: rw
      },
      fu = gp("[PostHog ExternalIntegrations]"),
      tu = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var Hu = class {
      constructor(UU) {
        this._instance = UU
      }
      _loadScript(UU, jU) {
        var eU, nU;
        null === (eU = Ke.__PosthogExtensions__) || void 0 === eU || null === (nU = eU.loadExternalDependency) || void 0 === nU || nU.call(eU, this._instance, UU, (UU => {
          if (UU) return fu.error("failed to load script", UU);
          jU()
        }))
      }
      startIfEnabledOrStop() {
        var UU;
        for (const [FU, OU] of Object.entries(null !== (UU = this._instance.config.integrations) && void 0 !== UU ? UU : {})) {
          var jU, eU, nU;
          OU && !(null === (jU = Ke.__PosthogExtensions__) || void 0 === jU || null === (jU = jU.integrations) || void 0 === jU ? void 0 : jU[FU]) && this._loadScript(tu[FU], (() => {
            var UU;
            null === (UU = Ke.__PosthogExtensions__) || void 0 === UU || null === (UU = UU.integrations) || void 0 === UU || null === (UU = UU[FU]) || void 0 === UU || UU.start(this._instance)
          })), !OU && (null === (eU = Ke.__PosthogExtensions__) || void 0 === eU || null === (eU = eU.integrations) || void 0 === eU ? void 0 : eU[FU]) && (null === (nU = Ke.__PosthogExtensions__) || void 0 === nU || null === (nU = nU.integrations) || void 0 === nU || null === (nU = nU[FU]) || void 0 === nU || nU.stop())
        }
      }
    };
    const Du = "autocapture",
      Ru = "featureFlags",
      Lu = "logs",
      Su = "surveys";
    var cu = class {
        constructor(UU) {
          this._instance = UU
        }
        initialize() {}
        get(UU) {
          const jU = this._instance.persistence;
          if ("string" == typeof UU) return null == jU ? void 0 : jU.get_property(UU);
          const eU = {};
          for (const nU of UU) {
            const UU = null == jU ? void 0 : jU.get_property(nU);
            Le(UU) || (eU[nU] = UU)
          }
          return eU
        }
        set(UU, jU) {
          var eU;
          null === (eU = this._instance.persistence) || void 0 === eU || eU.register("string" == typeof UU ? {
            [UU]: jU
          } : UU)
        }
        remove(UU) {
          var jU;
          null === (jU = this._instance.persistence) || void 0 === jU || jU.unregister(UU)
        }
      },
      Nu = class {
        constructor(UU) {
          this.instance = UU, this._logger = ip, this.kv = new cu(UU), this.onEvent = UU => Iw(this.instance._addCaptureHook(((jU, eU) => {
            if (eU) try {
              UU({
                event: jU,
                properties: eU.properties
              })
            } catch (UU) {
              this._logger.error("Browser extension event listener failed", UU)
            }
          }))), this.onRemoteConfig = UU => {
            const jU = jU => {
                try {
                  UU(jU)
                } catch (UU) {
                  this._logger.error("Browser extension remote config listener failed", UU)
                }
              },
              eU = this.instance._internalEventEmitter.on("extensionsRemoteConfig", jU);
            return this.instance._lastRemoteConfig && jU(this.instance._lastRemoteConfig), Iw(eU)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var UU;
          return null !== (UU = this.instance.get_property("$device_id")) && void 0 !== UU ? UU : this.distinctId
        }
        get deviceId() {
          const UU = this.instance.get_property(SU);
          return "string" == typeof UU ? UU : void 0
        }
        get library() {
          return {
            name: OU.LIB_NAME,
            version: OU.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var UU, jU;
          return null !== (UU = null === (jU = this.instance.persistence) || void 0 === jU ? void 0 : jU.get_initial_props()) && void 0 !== UU ? UU : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var UU, jU, eU, nU, FU;
            const OU = null === (UU = this.instance.sessionManager) || void 0 === UU ? void 0 : UU.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (jU = null == OU ? void 0 : OU.sessionId) && void 0 !== jU ? jU : "",
              windowId: null !== (eU = null == OU ? void 0 : OU.windowId) && void 0 !== eU ? eU : "",
              sessionStartTimestamp: null !== (nU = null == OU ? void 0 : OU.sessionStartTimestamp) && void 0 !== nU ? nU : 0,
              lastActivityTimestamp: null !== (FU = null == OU ? void 0 : OU.lastActivityTimestamp) && void 0 !== FU ? FU : 0
            }
          } catch (UU) {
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
          return He(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(UU) {
          let jU;
          switch (UU) {
            case Ru:
            case "featureFlagsCommon":
              jU = this.instance.featureFlags;
              break;
            case Lu:
              jU = this.instance.logs;
              break;
            case Su:
              jU = this.instance.surveys;
              break;
            case Du:
              jU = this.instance.autocapture
          }
          return jU
        }
        capture(UU, jU, eU) {
          eU ? this.instance.capture(UU, jU, {
            timestamp: eU.timestamp,
            uuid: eU.uuid,
            $set: eU.set,
            $set_once: eU.setOnce
          }) : this.instance.capture(UU, jU)
        }
        registerDynamicEventProperties(UU) {
          return Iw(this.instance._registerExtensionEventProperties(UU))
        }
        sendRequest(UU) {
          var jU = this;
          return Ce((function*(UU) {
            let eU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var nU;
            const FU = null !== (nU = eU.target) && void 0 !== nU ? nU : "api",
              OU = jU.instance.requestRouter.endpointFor(FU, UU),
              pU = "api" === FU && "/i/v1/logs" === UU,
              KU = {
                method: eU.method,
                url: eU.query ? Xq(OU, eU.query) : OU,
                data: eU.body,
                headers: eU.headers,
                timeout: eU.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: eU.transport,
                compression: eU.compression,
                compressionFallback: "flags" === eU.target && "best-available" === eU.compression ? we.Base64 : void 0,
                timestampMode: eU.sentAt
              };
            return pU && (KU.batchKey = "logs"), "sendBeacon" === eU.transport ? (jU.instance._send_request(KU), {
              statusCode: 202
            }) : new Promise((UU => {
              KU.callback = UU, jU.instance._send_request(KU)
            }))
          })).apply(this, arguments)
        }
      };
    const Xu = {};
    let ou = 0;
    const Eu = () => {},
      Bu = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      Zu = "Surveys module not available",
      ru = "sanitize_properties is deprecated. Use before_send instead",
      Yu = "Invalid value for property_denylist config: ",
      Iu = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      Gu = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      hu = UU => "$" === UU.charAt(0) && !Ae(Gu, UU),
      Vu = /^[A-Za-z0-9_-]{1,400}$/,
      yu = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      iu = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      gu = ["token", "distinct_id", Nj],
      Qu = "posthog",
      Cu = UU => {
        const jU = {};
        return UU && "unset" !== UU ? ("2025-11-30" > UU || (jU.strictMinimumDuration = !0), "2026-05-30" > UU || (jU.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > UU || (jU.streamNetworkBody = !0), "2026-08-30" > UU || (jU.captureJsonLd = !0), jU) : jU
      },
      mu = UU => {
        var jU;
        return DF({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: vp(null == dj ? void 0 : dj.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: Eu,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != UU ? UU : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: Ue && Se(null == Ue ? void 0 : Ue.search) && -1 !== Ue.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == xj || null === (jU = xj.location) || void 0 === jU ? void 0 : jU.protocol),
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
          on_request_error(UU) {
            ip.error("Bad HTTP status: " + UU.statusCode + " " + UU.text)
          },
          get_device_id: UU => UU,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: Cj,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: Eu
        }, (UU => ({
          rageclick: UU && UU >= "2026-05-30" ? {
            content_ignorelist: MK,
            ignore_text_selection: !0
          } : !UU || "2025-11-30" > UU || {
            content_ignorelist: !0
          },
          capture_pageview: !UU || "2025-05-24" > UU || "history_change",
          session_recording: Cu(UU),
          external_scripts_inject_target: UU && UU >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: UU && UU >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: UU && UU >= "2026-05-30" ? 250 : 0,
          split_storage: !(!UU || "2026-05-30" > UU),
          detect_google_search_app: !(!UU || "2026-05-30" > UU),
          disable_capture_url_hashes: !(!UU || "2026-06-25" > UU),
          cookieWinsOnConflict: !(!UU || "unset" === UU || "2026-08-29" > UU)
        }))(UU))
      },
      ku = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      su = UU => {
        const jU = {};
        for (const [FU, OU] of ku) Le(UU[FU]) || (jU[OU] = UU[FU]);
        const eU = mp({}, jU, UU),
          nU = UU.__preview_external_dependency_versioned_paths;
        return Le(nU) || (Le(UU.strict_script_versioning) && (eU.strict_script_versioning = !!nU), Se(nU) && Le(UU.asset_host) && (eU.asset_host = nU)), te(UU.property_blacklist) && (Le(UU.property_denylist) ? eU.property_denylist = UU.property_blacklist : te(UU.property_denylist) ? eU.property_denylist = [...UU.property_blacklist, ...UU.property_denylist] : ip.error(Yu + UU.property_denylist)), eU
      };
    var bu = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(UU) {
          ip.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = UU
        }
      },
      Mu = class UU {
        _removeExtension(UU) {
          if (!UU) return;
          const jU = this._extensions.indexOf(UU); - 1 !== jU && this._extensions.splice(jU, 1)
        }
        _replaceExtension(UU, jU) {
          var eU;
          return this._removeExtension(UU), this._extensions.push(jU), null === (eU = jU.initialize) || void 0 === eU || eU.call(jU), jU
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const UU = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!UU && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let jU, eU, nU;
          UU ? (jU = `persistence is set to '${this.config.persistence}'`, eU = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", nU = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (jU = "persistence is disabled (disable_persistence is true)", eU = "on every page load", nU = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${jU} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${eU}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${nU}`)
        }
        _syncCookielessIdentity() {
          const UU = this.persistence;
          if (!UU || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || UU.load(!0);
          const jU = this.get_distinct_id();
          if (!jU || "$posthog_cookieless" === jU) {
            const jU = this.config.get_device_id(pK());
            this.register({
              distinct_id: jU,
              $device_id: jU
            }), UU.set_property(fj, gj)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var UU, jU;
          return null !== (UU = null === (jU = this.featureFlags) || void 0 === jU ? void 0 : jU.hasLoadedFlags) && void 0 !== UU && UU
        }
        get flagsEndpointWasHit() {
          var UU, jU;
          return null !== (UU = null === (jU = this.featureFlags) || void 0 === jU ? void 0 : jU.hasLoadedFlags) && void 0 !== UU && UU
        }
        constructor() {
          var jU;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new bu, this._personProcessingSetOncePropertiesSent = !1, this.version = OU.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new xq, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = mu(), this.SentryIntegration = ET, this.sentryIntegration = UU => function(UU, jU) {
            const eU = oT(UU, jU);
            return {
              name: XT,
              processEvent: UU => eU(UU)
            }
          }(this, UU), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new sq(this), this.pageViewManager = new BT(this), this.rateLimiter = new iw(this), this.requestRouter = new lu(this), this.consent = new oK(this), this.externalIntegrations = new Hu(this);
          const eU = null !== (jU = UU.__defaultExtensionClasses) && void 0 !== jU ? jU : {};
          this.featureFlags = eU.featureFlags && new eU.featureFlags(this), this.toolbar = eU.toolbar && new eU.toolbar(this), this.surveys = eU.surveys && new eU.surveys(this), this.conversations = eU.conversations && new eU.conversations(this), this.logs = eU.logs && new eU.logs(this), this.metrics = eU.metrics && new eU.metrics(this), this.experiments = eU.experiments && new eU.experiments(this), this.exceptions = eU.exceptions && new eU.exceptions(this), this.people = {
            set: (UU, jU, eU) => {
              const nU = Se(UU) ? {
                [UU]: jU
              } : UU;
              this.setPersonProperties(nU), null == eU || eU({})
            },
            set_once: (UU, jU, eU) => {
              const nU = Se(UU) ? {
                [UU]: jU
              } : UU;
              this.setPersonProperties(void 0, nU), null == eU || eU({})
            }
          }, this.on("eventCaptured", (UU => ip.info(`send "${null==UU?void 0:UU.event}"`, UU)))
        }
        init(jU, eU, nU) {
          if (nU && nU !== Qu) {
            var FU;
            const OU = null !== (FU = Xu[nU]) && void 0 !== FU ? FU : new UU;
            return OU._init(jU, eU, nU), Xu[nU] = OU, Xu[Qu][nU] = OU, OU
          }
          return this._init(jU, eU, nU)
        }
        _init(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            eU = arguments.length > 2 ? arguments[2] : void 0;
          var nU, FU, pU;
          const KU = Se(UU) ? UU.trim() : "";
          if (!KU) return ip.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var TU;
          if (this.__loaded) return KU !== (null === (TU = this.config) || void 0 === TU ? void 0 : TU.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${KU}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = mu(jU.defaults), jU.debug = this._checkLocalStorageForDebug(jU.debug), this._originalUserConfig = jU, this._triggered_notifs = [], jU.person_profiles ? this._initialPersonProfilesConfig = jU.person_profiles : jU.process_person && (this._initialPersonProfilesConfig = jU.process_person);
          const wU = mu(jU.defaults),
            qU = su(jU),
            uU = mp({}, wU, qU, {
              name: eU,
              token: KU
            });
          De(wU.rageclick) && De(qU.rageclick) && (uU.rageclick = mp({}, wU.rageclick, qU.rageclick)), De(wU.session_recording) && De(qU.session_recording) && (uU.session_recording = mp({}, wU.session_recording, qU.session_recording)), this.set_config(uU), this.config.on_xhr_error && ip.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = jU.disable_compression ? void 0 : tw.GZipJS;
          const AU = this._is_persistence_disabled(),
            lU = !this._inCookielessMode();
          if (this.persistence = new fw(this.config, AU, !0, lU), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new fw(DF(DF({}, this.config), {}, {
              persistence: "sessionStorage"
            }), AU, !1, lU), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !AU && XK._is_supported()) {
            const UU = XK._parse(this._sessionRegisteredPropertiesStorageKey);
            te(UU) && UU.forEach((UU => {
              Se(UU) && this._sessionRegisteredPropKeys.add(UU)
            }))
          } else XK._remove(this._sessionRegisteredPropertiesStorageKey);
          const JU = DF({}, this.persistence.props),
            WU = DF({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new Cq(((UU, jU) => this._send_retriable_request(UU, jU)), this.config.request_queue_config), this._retryQueue = new kq(this), this.__request_queue = [];
          const aU = this._inCookielessMode();
          aU || (this.sessionManager = new dq(this), this.sessionPropsManager = new Mq(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((UU, jU, eU) => {
            ((null == eU ? void 0 : eU.activityTimeout) || (null == eU ? void 0 : eU.sessionPastMaximumLength) || (null == eU ? void 0 : eU.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (ip.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(aU)
          }), 0)) : (ip.info("Initializing extensions synchronously"), this._initExtensions(aU)), OU.DEBUG = OU.DEBUG || this.config.debug, OU.DEBUG && ip.info("Starting in debug mode", {
            this: this,
            config: jU,
            thisC: DF({}, this.config),
            p: JU,
            s: WU
          }), this.config.identity_distinct_id && !(null === (nU = jU.bootstrap) || void 0 === nU ? void 0 : nU.distinctID) && (jU.bootstrap = DF(DF({}, jU.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const zU = null === (FU = jU.bootstrap) || void 0 === FU ? void 0 : FU.distinctID;
          if (this._hasStableInitialDistinctId = !!zU && !ce(zU), null === (pU = jU.bootstrap) || void 0 === pU ? void 0 : pU.distinctID) {
            const UU = jU.bootstrap.distinctID,
              eU = this.get_distinct_id(),
              nU = this.persistence.get_property(fj);
            if (jU.bootstrap.isIdentifiedID && null != eU && eU !== UU && "anonymous" === nU) this.identify(UU);
            else if (jU.bootstrap.isIdentifiedID && null != eU && eU !== UU && "identified" === nU) ip.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const eU = this.config.get_device_id(pK()),
                nU = jU.bootstrap.isIdentifiedID ? eU : UU;
              this.persistence.set_property(fj, jU.bootstrap.isIdentifiedID ? Qj : gj), this.register({
                distinct_id: UU,
                $device_id: nU
              })
            }
          }
          if (aU) this.register_once({
            distinct_id: cj,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const UU = this.config.get_device_id(pK());
            this.register_once({
              distinct_id: UU,
              $device_id: UU
            }, ""), this.persistence.set_property(fj, gj)
          }
          return Pp(xj, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), Pp(xj, "pageshow", (() => {
            var UU;
            this._isPageUnloading = !1, this._isShutdown || null === (UU = this._retryQueue) || void 0 === UU || UU.resume()
          })), jU.segment ? NT(this, (() => this._loaded())) : this._loaded(), He(this.config._onCapture) && this.config._onCapture !== Eu && (ip.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (UU => this.config._onCapture(UU.event, UU)))), this.config.ip && ip.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return ju.apply(this, arguments)
          }().then((UU => {
            UU && this.register({
              [cU]: UU
            })
          })).catch(Eu), this
        }
        _isSharedExtension(UU) {
          const jU = UU;
          return Se(jU.name) && He(jU.setup)
        }
        _enrollExtension(UU, jU) {
          var eU = this;
          this._isSharedExtension(UU) ? jU.push(Ce((function*() {
            try {
              yield UU.setup(eU._getBrowserClientAdapter())
            } catch (eU) {
              ip.error(`Failed to set up extension "${UU.name}"`, eU);
              try {
                var jU;
                yield null === (jU = UU.dispose) || void 0 === jU ? void 0 : jU.call(UU)
              } catch (jU) {
                ip.error(`Failed to dispose extension "${UU.name}"`, jU)
              }
            }
          }))) : this._extensions.push(UU)
        }
        _enrollFeatureFlags() {
          var jU, eU, nU, FU = this;
          const OU = null !== (jU = null === (eU = this.config.__extensionClasses) || void 0 === eU ? void 0 : eU.featureFlags) && void 0 !== jU ? jU : null === (nU = UU.__defaultExtensionClasses) || void 0 === nU ? void 0 : nU.featureFlags;
          var pU, KU, TU;
          if (OU)
            if (this.featureFlags && this.featureFlags instanceof OU || (null === (pU = this._featureFlagsReloadingUnsubscribe) || void 0 === pU || pU.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new OU(this)), He(this.featureFlags.onReloading) && He(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const UU = this.featureFlags;
                Ce((function*() {
                  try {
                    yield UU.setup(FU._getBrowserClientAdapter())
                  } catch (jU) {
                    ip.error("Failed to set up feature flags", jU);
                    const nU = FU._featureFlagsReloadingUnsubscribe;
                    FU._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == nU || nU()
                    } catch (UU) {
                      ip.error("Failed to unsubscribe feature flag reloading", UU)
                    }
                    try {
                      yield UU.dispose()
                    } catch (UU) {
                      ip.error("Failed to dispose feature flags", UU)
                    }
                  }
                }))()
              }
            } else null === (KU = (TU = this.featureFlags).initialize) || void 0 === KU || KU.call(TU)
        }
        _initExtensions(jU) {
          const eU = performance.now(),
            nU = DF(DF({}, UU.__defaultExtensionClasses), this.config.__extensionClasses),
            FU = [];
          var OU, pU, KU, TU, wU, qU, uU, AU;
          nU.exceptions && this._extensions.push(this.exceptions = null !== (OU = this.exceptions) && void 0 !== OU ? OU : new nU.exceptions(this)), nU.historyAutocapture && this._extensions.push(this.historyAutocapture = new nU.historyAutocapture(this)), nU.tracingHeaders && this._extensions.push(this.tracingHeaders = new nU.tracingHeaders(this)), nU.siteApps && this._extensions.push(this.siteApps = new nU.siteApps(this)), nU.sessionRecording && !jU && this._extensions.push(this.sessionRecording = new nU.sessionRecording(this)), this.config.disable_scroll_properties || FU.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), nU.autocapture && this._enrollExtension(this.autocapture = new nU.autocapture(this), FU), nU.surveys && this._enrollExtension(this.surveys = null !== (pU = this.surveys) && void 0 !== pU ? pU : new nU.surveys(this), FU), nU.logs && this._enrollExtension(this.logs = null !== (KU = this.logs) && void 0 !== KU ? KU : new nU.logs(this), FU), nU.metrics && this._extensions.push(this.metrics = null !== (TU = this.metrics) && void 0 !== TU ? TU : new nU.metrics(this)), nU.conversations && this._extensions.push(this.conversations = null !== (wU = this.conversations) && void 0 !== wU ? wU : new nU.conversations(this)), nU.productTours && this._extensions.push(this.productTours = new nU.productTours(this)), nU.heatmaps && this._extensions.push(this.heatmaps = new nU.heatmaps(this)), nU.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new nU.webVitalsAutocapture(this)), nU.exceptionObserver && this._extensions.push(this.exceptionObserver = new nU.exceptionObserver(this)), nU.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new nU.deadClicksAutocapture(this, LT)), nU.toolbar && this._extensions.push(this.toolbar = null !== (qU = this.toolbar) && void 0 !== qU ? qU : new nU.toolbar(this)), nU.experiments && this._extensions.push(this.experiments = null !== (uU = this.experiments) && void 0 !== uU ? uU : new nU.experiments(this)), nU.webMCP && this._extensions.push(this.webMCP = null !== (AU = this.webMCP) && void 0 !== AU ? AU : new nU.webMCP(this)), this._extensions.forEach((UU => {
            UU.initialize && FU.push((() => {
              var jU;
              null === (jU = UU.initialize) || void 0 === jU || jU.call(UU)
            }))
          })), FU.push((() => {
            if (this._pendingRemoteConfig) {
              const UU = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((jU => {
                var eU;
                return null === (eU = jU.onRemoteConfig) || void 0 === eU ? void 0 : eU.call(jU, UU)
              }))
            }
          })), this._processInitTaskQueue(FU, eU)
        }
        _processInitTaskQueue(UU, jU) {
          for (; UU.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - jU >= 30 && UU.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(UU, jU)
            }), 0));
            const eU = UU.shift();
            if (eU) try {
              eU()
            } catch (UU) {
              ip.error("Error initializing extension:", UU)
            }
          }
          const eU = Math.round(performance.now() - jU);
          this.register_for_session({
            [Xj]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [oj]: eU
          }), this.config.__preview_deferred_init_extensions && ip.info(`PostHog extensions initialized (${eU}ms)`)
        }
        _onRemoteConfig(UU) {
          if (!dj || !dj.body) return ip.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(UU)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = UU), this._lastRemoteConfig = UU, this.compression = void 0, UU.ok) {
            var jU;
            const eU = UU.config;
            eU.supportedCompression && !this.config.disable_compression && (this.compression = Ae(eU.supportedCompression, tw.GZipJS) ? tw.GZipJS : Ae(eU.supportedCompression, tw.Base64) ? tw.Base64 : void 0), (null === (jU = eU.analytics) || void 0 === jU ? void 0 : jU.endpoint) && (this.analyticsDefaultEndpoint = eU.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : Cj
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", UU), this._extensions.forEach((jU => {
            var eU;
            return null === (eU = jU.onRemoteConfig) || void 0 === eU ? void 0 : eU.call(jU, UU)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (UU) {
            ip.critical("`loaded` function failed", UU)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == Ue ? void 0 : Ue.hostname)) {
            const UU = Ue.hostname,
              jU = this.config.internal_or_test_user_hostname;
            ("string" == typeof jU ? UU === jU : jU.test(UU)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new Qw(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var UU;
          this.is_capturing() && this.config.request_batching && (null === (UU = this._requestQueue) || void 0 === UU || UU.enable())
        }
        _dom_loaded() {
          this.is_capturing() && Qp(this.__request_queue, (UU => this._send_retriable_request(UU))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var UU, jU, eU, nU, FU, OU;
          this._isPageUnloading = !0, null === (UU = this.surveys) || void 0 === UU || null === (jU = UU.handlePageUnload) || void 0 === jU || jU.call(UU), null === (eU = this.metrics) || void 0 === eU || eU.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(sj), null === (nU = this.logs) || void 0 === nU || nU.flushLogs("sendBeacon"), null === (FU = this._requestQueue) || void 0 === FU || FU.unload(), null === (OU = this._retryQueue) || void 0 === OU || OU.unload()) : this._shouldCapturePageleave() && this.capture(sj, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(UU) {
          Qq(this, UU)
        }
        _send_retriable_request(UU, jU) {
          this._retryQueue ? this._retryQueue.retriableRequest(UU, jU) : this._send_request(jU ? DF(DF({}, UU), {}, {
            transport: jU
          }) : UU)
        }
        _execute_array(UU) {
          ou++;
          try {
            let jU;
            const eU = [],
              nU = [],
              FU = [];
            Qp(UU, (UU => {
              if (UU)
                if (jU = UU[0], te(jU)) FU.push(UU);
                else if (He(UU)) try {
                UU.call(this)
              } catch (jU) {
                ip.error("Error executing queued PostHog call", UU, jU)
              } else te(UU) && "alias" === jU ? eU.push(UU) : te(UU) && -1 !== jU.indexOf("capture") && He(this[jU]) ? FU.push(UU) : nU.push(UU)
            }));
            const OU = function(UU, jU) {
              Qp(UU, (function(UU) {
                try {
                  if (te(UU[0])) {
                    let eU = jU;
                    Cp(UU, (function(UU) {
                      eU = eU[UU[0]].apply(eU, UU.slice(1))
                    }))
                  } else jU[UU[0]].apply(jU, UU.slice(1))
                } catch (jU) {
                  ip.error("Error executing queued PostHog call", UU, jU)
                }
              }))
            };
            OU(eU, this), OU(nU, this), OU(FU, this)
          } finally {
            ou--
          }
        }
        push(jU) {
          if (ou > 0 && te(jU) && Se(jU[0])) {
            const eU = UU.prototype[jU[0]];
            He(eU) && eU.apply(this, jU.slice(1))
          } else this._execute_array([jU])
        }
        get _facebookClickIdChannel() {
          return {
            property: oU,
            persistenceKey: EU,
            cookieName: "_fbc",
            pattern: yu,
            register: (UU, jU) => {
              var eU;
              return null === (eU = this.persistence) || void 0 === eU ? void 0 : eU.register({
                [EU]: {
                  value: UU,
                  delivered: jU
                }
              })
            },
            unregister: () => {
              var UU;
              return null === (UU = this.persistence) || void 0 === UU ? void 0 : UU.unregister(EU)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: BU,
            persistenceKey: ZU,
            cookieName: "_fbp",
            pattern: iu,
            register: (UU, jU) => {
              var eU;
              return null === (eU = this.persistence) || void 0 === eU ? void 0 : eU.register({
                [ZU]: {
                  value: UU,
                  delivered: jU
                }
              })
            },
            unregister: () => {
              var UU;
              return null === (UU = this.persistence) || void 0 === UU ? void 0 : UU.unregister(ZU)
            }
          }
        }
        _getPersistedMetaIdentifier(UU) {
          var jU;
          const eU = null === (jU = this.persistence) || void 0 === jU ? void 0 : jU.get_property(UU.persistenceKey);
          return Se(eU) && UU.pattern.test(eU) ? {
            value: eU,
            delivered: !1
          } : De(eU) && Se(eU.value) && UU.pattern.test(eU.value) ? {
            value: eU.value,
            delivered: !0 === eU.delivered
          } : void 0
        }
        _storeMetaIdentifier(UU, jU, eU) {
          return jU === (null == eU ? void 0 : eU.value) ? {
            value: jU,
            pending: !eU.delivered
          } : (UU.register(jU, !1), {
            value: jU,
            pending: !0
          })
        }
        _readMetaCookie(UU) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const jU = UK(UU.cookieName);
          return Se(jU) && UU.pattern.test(jU) ? jU : void 0
        }
        _updateFacebookClickId(UU, jU, eU, nU) {
          if (!this.persistence) return;
          const FU = this._facebookClickIdChannel;
          this.persistence.refreshKey(FU.persistenceKey);
          const OU = this._getPersistedMetaIdentifier(FU);
          if (nU) return void FU.unregister();
          if (eU) return Se(jU) && yu.test(jU) ? this._storeMetaIdentifier(FU, jU, OU) : void FU.unregister();
          const pU = Se(UU) && Vu.test(UU) ? UU : void 0,
            KU = this._readMetaCookie(FU);
          return KU && ((UU, jU, eU) => {
            const nU = UU.split(".");
            if (jU) return nU[3] === jU;
            if (!eU) return !0;
            const FU = eU.value.split(".");
            return nU[3] === FU[3] || Number(nU[2]) > Number(FU[2])
          })(KU, pU, OU) ? this._storeMetaIdentifier(FU, KU, OU) : pU ? (null == OU ? void 0 : OU.value.split(".")[3]) === pU ? {
            value: OU.value,
            pending: !OU.delivered
          } : this._storeMetaIdentifier(FU, `fb.1.${Date.now()}.${pU}`, OU) : OU ? {
            value: OU.value,
            pending: !OU.delivered
          } : void 0
        }
        _updateFacebookBrowserId(UU, jU, eU) {
          if (!this.persistence) return;
          const nU = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(nU.persistenceKey);
          const FU = this._getPersistedMetaIdentifier(nU);
          if (eU) return void nU.unregister();
          if (jU) return Se(UU) && iu.test(UU) ? this._storeMetaIdentifier(nU, UU, FU) : void nU.unregister();
          const OU = this._readMetaCookie(nU);
          return OU ? this._storeMetaIdentifier(nU, OU, FU) : FU ? {
            value: FU.value,
            pending: !FU.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(UU, jU) {
          if (!this.persistence) return;
          this.persistence.refreshKey(UU.persistenceKey);
          const eU = this._getPersistedMetaIdentifier(UU);
          (null == eU ? void 0 : eU.value) !== jU || eU.delivered || UU.register(jU, !0)
        }
        capture(UU, jU, eU) {
          var nU, FU;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void ip.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (Le(UU) || !Se(UU)) return void ip.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === UU && this._inCookielessMode()) return;
          const OU = !this.config.opt_out_useragent_filter && this._is_bot();
          if (OU && !this.config.__preview_capture_bot_pageviews) return;
          const pU = (null == eU ? void 0 : eU.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == pU ? void 0 : pU.isRateLimited) return void ip.critical("This capture call is ignored due to client rate limiting.");
          let KU;
          (null == jU ? void 0 : jU.$current_url) && !Se(null == jU ? void 0 : jU.$current_url) && (ip.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == jU || delete jU.$current_url), "$exception" !== UU || (null == eU ? void 0 : eU._originatedFromCaptureException) || ip.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (KU = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const TU = new Date,
            wU = (null == eU ? void 0 : eU.timestamp) || TU,
            qU = uF(null == eU ? void 0 : eU.uuid, pK);
          let uU = {
            uuid: qU,
            event: UU,
            properties: this.calculateEventProperties(UU, jU || {}, wU, qU)
          };
          "$pageview" === UU && this.config.__preview_capture_bot_pageviews && OU && (uU.event = "$bot_pageview", uU.properties.$browser_type = "bot"), pU && (uU.properties.$lib_rate_limit_remaining_tokens = pU.remainingTokens);
          const AU = "$feature_flag_called" === UU && !1 === uU.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == eU ? void 0 : eU.$set) && !AU && (uU.$set = null == eU ? void 0 : eU.$set);
          const lU = De(null == jU ? void 0 : jU.$set) ? jU.$set : void 0,
            JU = te(null == jU ? void 0 : jU.$unset) ? jU.$unset : [],
            WU = (null == eU ? void 0 : eU.$unset) || [],
            aU = UU => {
              var jU;
              const nU = !!(null == eU ? void 0 : eU.$set) && UU in eU.$set;
              return {
                hasProvided: nU || !!lU && UU in lU,
                provided: nU ? null == eU || null === (jU = eU.$set) || void 0 === jU ? void 0 : jU[UU] : null == lU ? void 0 : lU[UU],
                unset: -1 !== JU.indexOf(UU) || -1 !== WU.indexOf(UU)
              }
            },
            zU = aU(oU),
            fU = aU(BU),
            tU = [{
              channel: this._facebookClickIdChannel,
              hasProvided: zU.hasProvided,
              update: this._updateFacebookClickId(null == KU ? void 0 : KU.fbclid, zU.provided, zU.hasProvided, zU.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: fU.hasProvided,
              update: this._updateFacebookBrowserId(fU.provided, fU.hasProvided, fU.unset)
            }];
          for (const {
              channel: oU,
              hasProvided: BU,
              update: ZU
            }
            of tU) ZU && !0 === uU.properties.$process_person_profile && ZU.pending && !BU && !AU && (uU.$set = DF({
            [oU.property]: ZU.value
          }, uU.$set));
          const HU = null == eU ? void 0 : eU.$unset;
          HU && (uU.$unset = HU);
          const DU = AU ? void 0 : this._calculate_set_once_properties(null == eU ? void 0 : eU.$set_once, UU !== Mj, UU === bj);
          if (DU && (uU.$set_once = DU), (null == eU ? void 0 : eU._noTruncate) || (RU = this.config.properties_string_max_length, uU = function(UU, jU) {
              const eU = new Set;
              return function UU(nU, FU) {
                if (nU !== Object(nU)) return jU ? jU(nU) : nU;
                if (eU.has(nU)) return;
                let OU;
                if (eU.add(nU), te(nU)) OU = [], Qp(nU, (jU => {
                  OU.push(UU(jU))
                }));
                else {
                  const jU = {};
                  Cp(Ge(nU) ? Mp(nU) : nU, ((nU, FU) => {
                    eU.has(nU) || (jU[FU] = UU(nU, FU))
                  })), OU = jU
                }
                return OU
              }(UU)
            }(uU, (UU => Se(UU) ? UU.slice(0, RU) : UU))), uU.timestamp = wU, Le(null == eU ? void 0 : eU.timestamp) || (uU.properties.$event_time_override_provided = !0, uU.properties.$event_time_override_system_time = TU), AU && (uU.properties = function(UU) {
              let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const eU = {},
                nU = jU => {
                  void 0 !== UU[jU] && (eU[jU] = UU[jU])
                };
              return fO.forEach(nU), jU.forEach(nU), eU
            }(uU.properties, gu)), UU === Xw || UU === ow) {
            const eU = null == jU ? void 0 : jU[Ew],
              nU = null == jU ? void 0 : jU[Bw];
            Wu({
              id: eU,
              current_iteration: nU
            }), uU.$set = DF(DF({}, uU.$set), {}, {
              [eu({
                id: eU,
                current_iteration: nU
              }, UU === ow ? "responded" : "dismissed")]: !0
            })
          } else UU === Nw && (uU.$set = DF(DF({}, uU.$set), {}, {
            [Zw]: (new Date).toISOString()
          }));
          var RU;
          if (UU === Gw) {
            const UU = null == jU ? void 0 : jU[Vw];
            UU && (uU.$set = DF(DF({}, uU.$set), {}, {
              [`${hw}/${UU}`]: (new Date).toISOString()
            }))
          }
          const LU = DF(DF({}, uU.properties.$set), uU.$set);
          if (Re(LU) || this.setPersonPropertiesForFlags(LU), !Xe(this.config.before_send)) {
            const UU = this._runBeforeSend(uU);
            if (!UU) return;
            uU = UU, uU.uuid = uF(uU.uuid, pK)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && hu(UU) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const SU = tU.filter((UU => {
            let {
              channel: jU,
              update: eU
            } = UU;
            var nU, FU, OU;
            const pU = null !== (nU = null === (FU = uU.$set) || void 0 === FU ? void 0 : FU[jU.property]) && void 0 !== nU ? nU : De(null === (OU = uU.properties) || void 0 === OU ? void 0 : OU.$set) ? uU.properties.$set[jU.property] : void 0;
            return (null == eU ? void 0 : eU.pending) && pU === eU.value
          }));
          this._internalEventEmitter.emit("eventCaptured", uU);
          const cU = null !== (nU = null == eU ? void 0 : eU._url) && void 0 !== nU ? nU : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            NU = "recordings" === (null == eU ? void 0 : eU._batchKey) || /\/s\/(?:\?|$)/.test(cU),
            XU = DF(DF(DF({
              method: "POST",
              url: cU,
              data: uU,
              compression: "best-available",
              preferSyncCompression: null == eU ? void 0 : eU.send_instantly,
              timestampMode: NU ? "body" : "capture-body",
              batchKey: null == eU ? void 0 : eU._batchKey
            }, NU && (null === (FU = uU.properties) || void 0 === FU ? void 0 : FU.$session_id) ? {
              batchGroup: uU.properties.$session_id + (uU.properties.$window_id ? `-${uU.properties.$window_id}` : "")
            } : {}), (null == eU ? void 0 : eU.transport) ? {
              transport: eU.transport
            } : {}), SU.length ? {
              fireCallbackOnDrop: !0,
              callback: UU => {
                if (UU.statusCode >= 200 && 300 > UU.statusCode)
                  for (const {
                      channel: jU,
                      update: eU
                    }
                    of SU) this._markMetaIdentifierDelivered(jU, eU.value)
              }
            } : {});
          if (!this.config.request_batching || eU && !(null == eU ? void 0 : eU._batchKey) || (null == eU ? void 0 : eU.send_instantly)) {
            var EU;
            let UU;
            !XU.transport && !XU.callback && Re(null !== (EU = this.config.request_headers) && void 0 !== EU ? EU : {}) && this._isPageUnloading && (UU = "sendBeacon"), this._send_retriable_request(XU, UU)
          } else this._requestQueue.enqueue(XU);
          return uU
        }
        _addCaptureHook(UU) {
          return this.on("eventCaptured", (jU => UU(jU.event, jU)))
        }
        getExtension(UU) {
          var jU;
          return null === (jU = this._browserClientAdapter) || void 0 === jU ? void 0 : jU.getExtension(UU)
        }
        _getBrowserClientAdapter() {
          var UU;
          return null !== (UU = this._browserClientAdapter) && void 0 !== UU ? UU : this._browserClientAdapter = new Nu(this)
        }
        _registerExtensionEventProperties(UU) {
          this._extensionEventPropertyProducers.push(UU);
          let jU = !0;
          return () => {
            if (!jU) return;
            jU = !1;
            const eU = this._extensionEventPropertyProducers.indexOf(UU); - 1 !== eU && this._extensionEventPropertyProducers.splice(eU, 1)
          }
        }
        _processCookieIdentityChange() {
          let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var jU, eU, nU;
          return !!(null === (jU = this.persistence) || void 0 === jU ? void 0 : jU.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (nU = this.sessionPersistence) || void 0 === nU || nU.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (eU = this.featureFlags) || void 0 === eU || eU.reset(), UU && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(UU, jU, eU, nU, OU) {
          if (eU = eU || new Date, !this.persistence || !this.sessionPersistence) return jU;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const pU = OU ? void 0 : this.persistence.remove_event_timer(UU);
          let KU = DF({}, jU);
          if (KU.token = this.config.token, KU.$config_defaults = this.config.defaults, this._inCookielessMode() && (KU[Nj] = !0), "$snapshot" === UU) {
            const UU = DF(DF({}, this.persistence.properties()), this.sessionPersistence.properties());
            return KU.distinct_id = UU.distinct_id, (!Se(KU.distinct_id) && !oe(KU.distinct_id) || ce(KU.distinct_id)) && ip.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), KU
          }
          const TU = function(UU, jU, eU) {
            let nU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var OU, pU, KU, TU;
            if (!Oe) return {};
            const wU = UU ? [...kT, ...jU || []] : [],
              [qU, uU] = dn(Oe),
              [AU, lU] = function(UU) {
                for (let jU = 0; nF.length > jU; jU++) {
                  const [eU, nU, FU] = nF[jU], OU = UU.match(eU);
                  if (OU) {
                    const jU = FU && UU.match(FU) || OU;
                    return [nU, (null == jU ? void 0 : jU[1]) || ""]
                  }
                }
                return ["", ""]
              }(Oe),
              JU = function() {
                const UU = "u" > typeof navigator ? navigator : void 0;
                return (null == UU ? void 0 : UU.brave) ? {
                  brave: !0
                } : {}
              }(),
              WU = {};
            Le(eU) || (WU.detectGoogleSearchApp = eU);
            const aU = {},
              zU = null === (OU = navigator) || void 0 === OU || null === (OU = OU.userAgentData) || void 0 === OU ? void 0 : OU.platform,
              fU = null === (pU = navigator) || void 0 === pU ? void 0 : pU.maxTouchPoints,
              tU = null == xj || null === (KU = xj.screen) || void 0 === KU ? void 0 : KU.width,
              HU = null == xj || null === (TU = xj.screen) || void 0 === TU ? void 0 : TU.height,
              DU = null == xj ? void 0 : xj.devicePixelRatio;
            Le(zU) || (aU.userAgentDataPlatform = zU), Le(fU) || (aU.maxTouchPoints = fU), Le(tU) || (aU.screenWidth = tU), Le(HU) || (aU.screenHeight = HU), Le(DU) || (aU.devicePixelRatio = DU);
            const RU = mp(bp({
              $os: qU,
              $os_version: uU,
              $browser: Mn(Oe, navigator.vendor, JU, WU),
              $webview_app: AU,
              $webview_app_version: lU,
              $device: UF(Oe),
              $device_type: jF(Oe, aU),
              $timezone: GT(),
              $timezone_offset: Ow()
            }), {
              $current_url: CT(nU ? lF(null == Ue ? void 0 : Ue.href) : null == Ue ? void 0 : Ue.href, wU, bT),
              $host: null == Ue ? void 0 : Ue.host,
              $pathname: null == Ue ? void 0 : Ue.pathname,
              $raw_user_agent: Oe.length > 1e3 ? Oe.substring(0, 997) + "..." : Oe,
              $browser_version: vn(Oe, navigator.vendor, JU, WU),
              $browser_language: dT(),
              $browser_language_prefix: Uw(),
              $screen_height: null == xj ? void 0 : xj.screen.height,
              $screen_width: null == xj ? void 0 : xj.screen.width,
              $viewport_height: null == xj ? void 0 : xj.innerHeight,
              $viewport_width: null == xj ? void 0 : xj.innerWidth,
              $lib: FU.LIB_NAME,
              $lib_version: FU.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return FU.SDK_DIST_CHANNEL && (RU.$sdk_dist_channel = FU.SDK_DIST_CHANNEL), RU
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: UU,
              windowId: jU
            } = this.sessionManager.checkAndGetSessionAndWindowId(OU, eU.getTime(), !0);
            KU.$session_id = UU, KU.$window_id = jU
          }
          this.sessionPropsManager && mp(KU, this.sessionPropsManager.getSessionProps());
          try {
            var wU;
            if (this.sessionRecording) {
              const jU = this.sessionRecording.sdkDebugProperties,
                eU = !this._replayDebugPropertiesPaused && hu(UU);
              for (const UU in jU)(eU || Ae(Iu, UU)) && (KU[UU] = jU[UU])
            }
            KU.$sdk_debug_retry_queue_size = null === (wU = this._retryQueue) || void 0 === wU ? void 0 : wU.length
          } catch (UU) {
            KU.$sdk_debug_error_capturing_properties = String(UU)
          }
          let qU;
          if (this.requestRouter.region === wu && (KU.$lib_custom_api_host = this.config.api_host), qU = "$pageview" !== UU || OU ? "$pageleave" !== UU || OU ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(eU) : this.pageViewManager.doPageView(eU, nU), KU = mp(KU, qU), "$pageview" === UU && dj && (KU.title = dj.title), !Le(pU)) {
            const UU = eU.getTime() - pU;
            KU.$duration = parseFloat((UU / 1e3).toFixed(3))
          }
          Oe && this.config.opt_out_useragent_filter && (KU.$browser_type = this._is_bot() ? "bot" : "browser");
          const uU = this.persistence.properties(),
            AU = this.sessionPersistence.properties(),
            lU = KU.$groups,
            JU = uU.$groups;
          De(lU) && !Re(lU) && (KU.$groups = DF(DF({}, De(JU) ? JU : {}), lU)), Cp(["$referrer", "$referring_domain"], (UU => {
            UU in uU && delete AU[UU]
          }));
          const WU = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const FU of this._extensionEventPropertyProducers.slice()) try {
              mp(WU, FU())
            } catch (UU) {
              ip.error("Failed to produce browser extension event properties", UU)
            }
          KU = mp({}, TU, uU, AU, DF(DF({}, WU), KU)), KU.$is_identified = this._isIdentified(), te(this.config.property_denylist) ? Cp(this.config.property_denylist, (function(UU) {
            delete KU[UU]
          })) : ip.error(Yu + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const aU = this.config.sanitize_properties;
          aU && (ip.error(ru), KU = aU(KU, UU));
          const zU = this._hasPersonProcessing();
          return KU.$process_person_profile = zU, zU && !OU && this._requirePersonProcessing("_calculate_event_properties"), KU
        }
        _calculate_set_once_properties(UU) {
          let jU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var nU;
          if (!this.persistence || !this._hasPersonProcessing()) return UU;
          if (this._personProcessingSetOncePropertiesSent && !eU) return UU;
          const FU = this.persistence.get_initial_props(),
            OU = null === (nU = this.sessionPropsManager) || void 0 === nU ? void 0 : nU.getSetOnceProps();
          let pU = mp({}, FU, OU || {}, UU || {});
          const KU = this.config.sanitize_properties;
          return KU && (ip.error(ru), pU = KU(pU, "$set_once")), jU && (this._personProcessingSetOncePropertiesSent = !0), Re(pU) ? void 0 : pU
        }
        register(UU, jU) {
          var eU;
          null === (eU = this.persistence) || void 0 === eU || eU.register(UU, jU)
        }
        register_once(UU, jU, eU) {
          var nU;
          null === (nU = this.persistence) || void 0 === nU || nU.register_once(UU, jU, eU)
        }
        register_for_session(UU) {
          var jU, eU;
          null === (jU = this.persistence) || void 0 === jU || jU.syncCookieProperties(), this._processCookieIdentityChange(), null === (eU = this.sessionPersistence) || void 0 === eU || eU.register(UU), Object.keys(UU).forEach((UU => this._sessionRegisteredPropKeys.add(UU))), this._persistSessionRegisteredPropKeys()
        }
        unregister(UU) {
          var jU;
          null === (jU = this.persistence) || void 0 === jU || jU.unregister(UU)
        }
        unregister_for_session(UU) {
          var jU;
          null === (jU = this.sessionPersistence) || void 0 === jU || jU.unregister(UU), this._sessionRegisteredPropKeys.delete(UU), this._persistSessionRegisteredPropKeys()
        }
        _register_single(UU, jU) {
          this.register({
            [UU]: jU
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((UU => {
            var jU;
            null === (jU = this.sessionPersistence) || void 0 === jU || jU.unregister(UU)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var UU;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (UU = this.sessionPersistence) || void 0 === UU ? void 0 : UU._disabled) || !XK._is_supported()) return void XK._remove(this._sessionRegisteredPropertiesStorageKey);
          const jU = [];
          this._sessionRegisteredPropKeys.forEach((UU => jU.push(UU))), jU.length > 0 ? XK._set(this._sessionRegisteredPropertiesStorageKey, jU) : XK._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(UU, jU) {
          var eU;
          return null === (eU = this.featureFlags) || void 0 === eU ? void 0 : eU.getFeatureFlag(UU, jU)
        }
        getFeatureFlagPayload(UU) {
          var jU;
          return null === (jU = this.featureFlags) || void 0 === jU ? void 0 : jU.getFeatureFlagPayload(UU)
        }
        getFeatureFlagResult(UU, jU) {
          var eU;
          return null === (eU = this.featureFlags) || void 0 === eU ? void 0 : eU.getFeatureFlagResult(UU, jU)
        }
        getAllFeatureFlags() {
          var UU, jU;
          return null !== (UU = null === (jU = this.featureFlags) || void 0 === jU ? void 0 : jU.getAllFeatureFlags()) && void 0 !== UU ? UU : []
        }
        isFeatureEnabled(UU, jU) {
          var eU, nU;
          return null !== (eU = null === (nU = this.featureFlags) || void 0 === nU ? void 0 : nU.isFeatureEnabled(UU, jU)) && void 0 !== eU ? eU : null == jU ? void 0 : jU.defaultValue
        }
        reloadFeatureFlags() {
          var UU;
          null === (UU = this.featureFlags) || void 0 === UU || UU.reloadFeatureFlags()
        }
        updateFlags(UU, jU, eU) {
          var nU;
          null === (nU = this.featureFlags) || void 0 === nU || nU.updateFlags(UU, jU, eU)
        }
        updateEarlyAccessFeatureEnrollment(UU, jU, eU) {
          var nU;
          null === (nU = this.featureFlags) || void 0 === nU || nU.updateEarlyAccessFeatureEnrollment(UU, jU, eU)
        }
        getEarlyAccessFeatures(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            eU = arguments.length > 2 ? arguments[2] : void 0;
          var nU;
          return null === (nU = this.featureFlags) || void 0 === nU ? void 0 : nU.getEarlyAccessFeatures(UU, jU, eU)
        }
        on(UU, jU) {
          return this._internalEventEmitter.on(UU, jU)
        }
        onFeatureFlags(UU) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(UU) : (UU([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(UU) {
          return this.surveys ? this.surveys.onSurveysLoaded(UU) : (UU([], {
            isLoaded: !1,
            error: Zu
          }), () => {})
        }
        onSessionId(UU) {
          var jU, eU;
          return null !== (jU = null === (eU = this.sessionManager) || void 0 === eU ? void 0 : eU.onSessionId(UU)) && void 0 !== jU ? jU : () => {}
        }
        getSurveys(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(UU, jU) : UU([], {
            isLoaded: !1,
            error: Zu
          })
        }
        getActiveMatchingSurveys(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(UU, jU) : UU([], {
            isLoaded: !1,
            error: Zu
          })
        }
        onActiveMatchingSurveysChanged(UU) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(UU) : (UU([], {
            isLoaded: !1,
            error: Zu
          }), () => {})
        }
        renderSurvey(UU, jU) {
          var eU;
          null === (eU = this.surveys) || void 0 === eU || eU.renderSurvey(UU, jU)
        }
        displaySurvey(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zu;
          var eU;
          null === (eU = this.surveys) || void 0 === eU || eU.displaySurvey(UU, jU)
        }
        cancelPendingSurvey(UU) {
          var jU;
          null === (jU = this.surveys) || void 0 === jU || jU.cancelPendingSurvey(UU)
        }
        canRenderSurvey(UU) {
          var jU, eU;
          return null !== (jU = null === (eU = this.surveys) || void 0 === eU ? void 0 : eU.canRenderSurvey(UU)) && void 0 !== jU ? jU : {
            visible: !1,
            disabledReason: Zu
          }
        }
        canRenderSurveyAsync(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var eU, nU;
          return null !== (eU = null === (nU = this.surveys) || void 0 === nU ? void 0 : nU.canRenderSurveyAsync(UU, jU)) && void 0 !== eU ? eU : Promise.resolve({
            visible: !1,
            disabledReason: Zu
          })
        }
        _validateIdentifyId(UU) {
          return !UU || ce(UU) ? (ip.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === UU ? (ip.critical(`The string "${UU}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(UU.toLowerCase()) && !["undefined", "null"].includes(UU.toLowerCase()) || (ip.critical(`The string "${UU}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(UU, jU, eU) {
          if (!this.__loaded || !this.persistence) return ip.uninitializedWarning("posthog.identify");
          if (oe(UU) && (UU = UU.toString(), ip.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(UU)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const nU = this.get_distinct_id(),
            FU = this.persistence.syncCookieProperties() && this.get_distinct_id() !== nU,
            OU = this._processCookieIdentityChange(!1),
            pU = this.persistence._beginCookieSyncSuppression();
          let KU = !1;
          try {
            const nU = this.get_distinct_id();
            this.register({
              $user_id: UU
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: nU
            }, ""), UU !== nU && UU !== this.get_property("__alias") && (this.unregister(NU), this.register({
              distinct_id: UU
            }));
            const pU = (this.persistence.get_property("$user_state") || "anonymous") === gj,
              wU = UU !== nU,
              qU = !wU && pU;
            if (wU && pU) {
              var TU;
              const FU = this.config.reuseAnonymousId ? {
                distinct_id: UU
              } : {
                distinct_id: UU,
                $anon_distinct_id: nU
              };
              this.persistence.set_property(fj, Qj), this.setPersonPropertiesForFlags({
                $set: jU || {},
                $set_once: eU || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", FU, {
                $set: jU || {},
                $set_once: eU || {}
              }) && (this._cachedPersonProperties = Tu(UU, jU, eU)), null === (TU = this.featureFlags) || void 0 === TU || TU.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : nU)
            } else if (qU) {
              this.persistence.set_property(fj, Qj);
              const nU = jU || {},
                FU = eU || {};
              this.setPersonPropertiesForFlags({
                $set: nU,
                $set_once: FU
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: nU,
                $set_once: FU
              }) && (this._cachedPersonProperties = Tu(UU, jU, eU))
            } else(jU || eU) && this.setPersonProperties(jU, eU);
            wU || FU || OU ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(aU)) : qU && (jU || eU) && this.reloadFeatureFlags(), KU = !0
          } finally {
            pU && this.persistence._endCookieSyncSuppression(KU)
          }
        }
        setPersonProperties(UU, jU) {
          if (!UU && !jU) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const eU = Tu(this.get_distinct_id(), UU, jU);
          this._cachedPersonProperties !== eU ? (this.setPersonPropertiesForFlags({
            $set: UU || {},
            $set_once: jU || {}
          }, !0), this.capture("$set", {
            $set: UU || {},
            $set_once: jU || {}
          }) && (this._cachedPersonProperties = eU)) : ip.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(UU) {
          var jU;
          const eU = (te(UU) ? UU : [UU]).filter((UU => Se(UU) && UU.length > 0));
          0 !== eU.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (jU = this.featureFlags) || void 0 === jU || jU.unsetPersonPropertiesForFlags(eU, !0), this.capture("$set", {
            $unset: eU
          }), this._cachedPersonProperties = null)
        }
        group(UU, jU, eU) {
          var nU;
          if (!UU || !jU) return void ip.error("posthog.group requires a group type and group key");
          null === (nU = this.persistence) || void 0 === nU || nU.syncCookieProperties(), this._processCookieIdentityChange();
          const FU = this.getGroups(),
            OU = FU[UU] !== jU;
          if (OU && this.resetGroupPropertiesForFlags(UU), this.register({
              $groups: DF(DF({}, FU), {}, {
                [UU]: jU
              })
            }), (OU || eU) && this._hasPersonProcessing()) {
            const nU = {
              $group_type: UU,
              $group_key: jU
            };
            eU && (nU.$group_set = eU), this.capture(Mj, nU)
          }
          eU && this.setGroupPropertiesForFlags({
            [UU]: eU
          }), OU && !eU && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(UU) {
          let jU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var eU;
          null === (eU = this.featureFlags) || void 0 === eU || eU.setPersonPropertiesForFlags(UU, jU)
        }
        resetPersonPropertiesForFlags() {
          let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var jU;
          null === (jU = this.featureFlags) || void 0 === jU || jU.resetPersonPropertiesForFlags(UU)
        }
        setGroupPropertiesForFlags(UU) {
          let jU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var eU;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (eU = this.featureFlags) || void 0 === eU || eU.setGroupPropertiesForFlags(UU, jU))
        }
        resetGroupPropertiesForFlags(UU) {
          var jU;
          null === (jU = this.featureFlags) || void 0 === jU || jU.resetGroupPropertiesForFlags(UU)
        }
        reset(UU) {
          const jU = Be(UU) ? UU : null == UU ? void 0 : UU.resetDeviceID,
            eU = Be(UU) || null == UU ? void 0 : UU.bootstrap;
          this._reset(jU, !1, eU)
        }
        _reset(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            eU = arguments.length > 2 ? arguments[2] : void 0;
          var nU, FU, OU, pU, KU, TU;
          if (ip.info("reset"), !this.__loaded) return ip.uninitializedWarning("posthog.reset");
          const wU = null == eU ? void 0 : eU.sessionID;
          this.config.bootstrap = eU || (null === (nU = this._originalUserConfig) || void 0 === nU ? void 0 : nU.bootstrap) || {}, null === (FU = this.featureFlags) || void 0 === FU || null === (OU = FU.updateConfig) || void 0 === OU || OU.call(FU, this.config, this._shouldDisableFlags());
          const qU = this.get_property(SU),
            uU = this.get_property(cU),
            AU = this.get_property(mU);
          null === (pU = this.sessionRecording) || void 0 === pU || pU.flushBeforeIdentityReset();
          const lU = this.is_capturing();
          jU || this.consent.reset(), jU || !lU || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const JU = null === (KU = this.persistence) || void 0 === KU || null === (TU = KU._beginCookieSyncSuppression) || void 0 === TU ? void 0 : TU.call(KU),
            WU = this._isConsentTransition;
          this._isConsentTransition = WU || jU;
          let aU = !1;
          try {
            var zU, fU, tU, HU, DU, RU, LU, NU, XU, oU, EU, BU, ZU;
            if (null === (zU = this.persistence) || void 0 === zU || zU.clear(), null === (fU = this.sessionPersistence) || void 0 === fU || fU.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), Le(AU) || null === (oU = this.persistence) || void 0 === oU || oU.register({
                $session_recording_remote_config: AU
              }), null === (tU = this.surveys) || void 0 === tU || tU.reset(), null === (HU = this.featureFlags) || void 0 === HU || HU.reset(), null === (DU = this.conversations) || void 0 === DU || DU.reset(), null === (RU = this.logs) || void 0 === RU || RU.reset(), null === (LU = this.metrics) || void 0 === LU || LU.reset(), null === (NU = this.persistence) || void 0 === NU || NU.set_property("$user_state", "anonymous"), null === (XU = this.sessionManager) || void 0 === XU || XU.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: cj,
              $device_id: null
            }, "");
            else {
              const jU = this.config.get_device_id(pK());
              this.register_once({
                distinct_id: jU,
                $device_id: UU ? jU : qU
              }, ""), UU || Le(uU) || this.register({
                [cU]: uU
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), eU && (eU.distinctID && !this._inCookielessMode() && (null === (ZU = this.persistence) || void 0 === ZU || ZU.set_property("$user_state", eU.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: eU.distinctID
              })), null === (EU = this.featureFlags) || void 0 === EU || EU.initialize(), !Xe(wU) && !(null === (BU = this.sessionManager) || void 0 === BU ? void 0 : BU.setBootstrapSessionId(wU, !0)))) {
              const UU = DF({}, eU);
              delete UU.sessionID, this.config.bootstrap = UU
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, aU = !0
          } finally {
            var rU, YU;
            this._isConsentTransition = WU, JU && (null === (rU = this.persistence) || void 0 === rU || null === (YU = rU._endCookieSyncSuppression) || void 0 === YU || YU.call(rU, aU))
          }
          this.reloadFeatureFlags()
        }
        shutdown(UU) {
          var jU = this;
          return Ce((function*() {
            if (!jU.__loaded) return void ip.uninitializedWarning("posthog.shutdown");
            jU._isShutdown = !0, clearTimeout(jU._extensionInitTimeout), jU._extensionInitTimeout = void 0;
            const UU = jU._featureFlagsReloadingUnsubscribe;
            jU._featureFlagsReloadingUnsubscribe = void 0;
            for (const eU of [() => {
                var UU;
                return null === (UU = jU.sessionRecording) || void 0 === UU ? void 0 : UU.dispose()
              }, () => {
                var UU;
                return null === (UU = jU.logs) || void 0 === UU ? void 0 : UU.flushLogs("sendBeacon")
              }, () => {
                var UU;
                return null === (UU = jU.metrics) || void 0 === UU ? void 0 : UU.flush("sendBeacon")
              }, () => {
                var UU;
                return null === (UU = jU.metrics) || void 0 === UU ? void 0 : UU.dispose()
              }, () => {
                var UU;
                return null === (UU = jU.logs) || void 0 === UU ? void 0 : UU.dispose()
              }, () => {
                var UU;
                return null === (UU = jU.surveys) || void 0 === UU ? void 0 : UU.dispose()
              }, () => {
                var UU;
                return null === (UU = jU.autocapture) || void 0 === UU ? void 0 : UU.dispose()
              }, () => null == UU ? void 0 : UU(), () => {
                var UU;
                return null === (UU = jU._requestQueue) || void 0 === UU ? void 0 : UU.unload()
              }, () => {
                var UU;
                return null === (UU = jU._retryQueue) || void 0 === UU ? void 0 : UU.unload()
              }, () => {
                var UU;
                return null === (UU = jU.featureFlags) || void 0 === UU ? void 0 : UU.destroy()
              }, () => {
                var UU;
                return null === (UU = jU.persistence) || void 0 === UU ? void 0 : UU.destroy()
              }, () => {
                var UU;
                return null === (UU = jU.sessionPersistence) || void 0 === UU ? void 0 : UU.destroy()
              }]) try {
              const UU = eU();
              UU && He(UU.then) && UU.then(void 0, (UU => {
                ip.error("Error during shutdown", UU)
              }))
            } catch (UU) {
              ip.error("Error during shutdown", UU)
            }
          }))()
        }
        setIdentity(UU, jU) {
          var eU;
          delete this.config.identity_claims, this.config.identity_distinct_id = UU, this.config.identity_hash = jU, this.alias(UU), null === (eU = this.conversations) || void 0 === eU || eU._onIdentityChanged()
        }
        clearIdentity() {
          var UU;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (UU = this.conversations) || void 0 === UU || UU._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var UU, jU;
          return null !== (UU = null === (jU = this.sessionManager) || void 0 === jU ? void 0 : jU.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== UU ? UU : ""
        }
        get_session_replay_url(UU) {
          if (!this.sessionManager) return "";
          const {
            sessionId: jU,
            sessionStartTimestamp: eU
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let nU = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${jU}`);
          if ((null == UU ? void 0 : UU.withTimestamp) && eU) {
            var FU;
            const jU = null !== (FU = UU.timestampLookBack) && void 0 !== FU ? FU : 10;
            if (!eU) return nU;
            nU += `?t=${Math.max(Math.floor(((new Date).getTime()-eU)/1e3)-jU,0)}`
          }
          return nU
        }
        alias(UU, jU) {
          return UU === this.get_property("$people_distinct_id") ? (ip.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (Le(jU) && (jU = this.get_distinct_id()), UU !== jU ? (this._register_single(NU, UU), this.capture("$create_alias", {
            alias: UU,
            distinct_id: jU
          })) : (ip.warn("alias matches current distinct_id - skipping api call."), this.identify(UU), -1)) : void 0
        }
        set_config(UU) {
          const jU = DF({}, this.config);
          if (De(UU)) {
            var eU, nU, FU, pU, KU, TU, wU, qU, uU, AU, lU, JU, WU, aU;
            mp(this.config, su(UU));
            const DU = this._is_persistence_disabled();
            if (this.persistence) {
              const UU = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var zU, fU;
              if (UU && this.sessionPersistence !== this.persistence && (null === (zU = this.sessionPersistence) || void 0 === zU || zU.remove(), null === (fU = this.sessionPersistence) || void 0 === fU || fU.destroy()), this.persistence.update_config(this.config, jU, DU), UU) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new fw(DF(DF({}, this.config), {}, {
                persistence: "sessionStorage"
              }), DU, !1);
              else {
                var tU;
                null === (tU = this.sessionPersistence) || void 0 === tU || tU.update_config(DF(DF({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), DF(DF({}, jU), {}, {
                  persistence: "sessionStorage"
                }), DU)
              }
            }
            const RU = this._checkLocalStorageForDebug(this.config.debug);
            var HU;
            Be(RU) && (this.config.debug = RU), Be(this.config.debug) && (this.config.debug ? (OU.DEBUG = !0, lK._is_supported() && lK._set("ph_debug", !0), ip.info("set_config", {
              config: UU,
              oldConfig: jU,
              newConfig: DF({}, this.config)
            })) : (OU.DEBUG = !1, lK._is_supported() && lK._remove("ph_debug"))), null === (eU = this.featureFlags) || void 0 === eU || null === (nU = eU.updateConfig) || void 0 === nU || nU.call(eU, this.config, this._shouldDisableFlags()), null === (FU = this.exceptionObserver) || void 0 === FU || FU.onConfigChange(), null === (pU = this.exceptions) || void 0 === pU || pU.onConfigChange(), null === (KU = this.metrics) || void 0 === KU || KU.onConfigChange(), null === (TU = this.webMCP) || void 0 === TU || TU.startIfEnabled(), null === (wU = this.sessionRecording) || void 0 === wU || wU.startIfEnabledOrStop(), null === (qU = this.tracingHeaders) || void 0 === qU || qU.startIfEnabledOrStop(), null === (uU = this.autocapture) || void 0 === uU || uU.startIfEnabled(), null === (AU = this.heatmaps) || void 0 === AU || AU.startIfEnabled(), ("capture_pageview" in UU || "disable_capture_url_hashes" in UU) && (null === (HU = this.historyAutocapture) || void 0 === HU || HU.startIfEnabledOrStop()), null === (lU = this.exceptionObserver) || void 0 === lU || lU.startIfEnabledOrStop(), null === (JU = this.deadClicksAutocapture) || void 0 === JU || JU.startIfEnabledOrStop(), null === (WU = this.surveys) || void 0 === WU || WU.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (aU = this.externalIntegrations) || void 0 === aU || aU.startIfEnabledOrStop(), !jU.segment && this.config.segment && this.persistence && NT(this, Eu, !1)
          }
        }
        _overrideSDKInfo(UU, jU) {
          OU.LIB_NAME = UU, OU.LIB_VERSION = jU
        }
        startSessionRecording(UU) {
          const jU = !0 === UU,
            eU = {
              sampling: jU || !!(null == UU ? void 0 : UU.sampling),
              linked_flag: jU || !!(null == UU ? void 0 : UU.linked_flag),
              url_trigger: jU || !!(null == UU ? void 0 : UU.url_trigger),
              event_trigger: jU || !!(null == UU ? void 0 : UU.event_trigger)
            };
          var nU, FU, OU, pU, KU;
          Object.values(eU).some(Boolean) && (null === (nU = this.sessionManager) || void 0 === nU || nU.checkAndGetSessionAndWindowId(), eU.sampling && (null === (FU = this.sessionRecording) || void 0 === FU || FU.overrideSampling()), eU.linked_flag && (null === (OU = this.sessionRecording) || void 0 === OU || OU.overrideLinkedFlag()), eU.url_trigger && (null === (pU = this.sessionRecording) || void 0 === pU || pU.overrideTrigger("url")), eU.event_trigger && (null === (KU = this.sessionRecording) || void 0 === KU || KU.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var UU;
          return !!(null === (UU = this.sessionRecording) || void 0 === UU ? void 0 : UU.started)
        }
        captureException(UU, jU) {
          try {
            if (!this.exceptions) return;
            const eU = this.exceptions.buildProperties(UU, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(DF(DF({}, eU), jU))
          } catch (UU) {
            return
          }
        }
        addExceptionStep(UU, jU) {
          var eU;
          null === (eU = this.exceptions) || void 0 === eU || eU.addExceptionStep(UU, jU)
        }
        captureLog(UU) {
          var jU;
          null === (jU = this.logs) || void 0 === jU || jU.captureLog(UU)
        }
        get logger() {
          var jU, eU;
          return null !== (jU = null === (eU = this.logs) || void 0 === eU ? void 0 : eU.logger) && void 0 !== jU ? jU : UU._noopLogger
        }
        startExceptionAutocapture(UU) {
          this.set_config({
            capture_exceptions: null == UU || UU
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(UU) {
          var jU, eU;
          return null !== (jU = null === (eU = this.toolbar) || void 0 === eU ? void 0 : eU.loadToolbar(UU)) && void 0 !== jU && jU
        }
        get_property(UU) {
          var jU;
          return null === (jU = this.persistence) || void 0 === jU ? void 0 : jU.props[UU]
        }
        getSessionProperty(UU) {
          var jU;
          return null === (jU = this.sessionPersistence) || void 0 === jU ? void 0 : jU.props[UU]
        }
        toString() {
          var UU;
          let jU = null !== (UU = this.config.name) && void 0 !== UU ? UU : Qu;
          return jU !== Qu && (jU = "posthog." + jU), jU
        }
        _isIdentified() {
          var UU, jU;
          return "identified" === (null === (UU = this.persistence) || void 0 === UU ? void 0 : UU.get_property("$user_state")) || "identified" === (null === (jU = this.sessionPersistence) || void 0 === jU ? void 0 : jU.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var UU, jU;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && Re(this.getGroups()) && !(null === (UU = this.persistence) || void 0 === UU || null === (UU = UU.props) || void 0 === UU ? void 0 : UU.__alias) && !(null === (jU = this.persistence) || void 0 === jU || null === (jU = jU.props) || void 0 === jU ? void 0 : jU.$epp))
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
        _requirePersonProcessing(UU) {
          return "never" === this.config.person_profiles ? (ip.error(UU + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(Sj, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const UU = this.consent.isOptedOut();
          return this.config.disable_persistence || UU && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var UU, jU;
          const eU = this._is_persistence_disabled();
          var nU, FU, OU;
          return this.is_capturing() || null === (nU = this.logs) || void 0 === nU || nU._onOptOut(), (null === (UU = this.persistence) || void 0 === UU ? void 0 : UU._disabled) !== eU && (null === (FU = this.persistence) || void 0 === FU || FU.set_disabled(eU)), (null === (jU = this.sessionPersistence) || void 0 === jU ? void 0 : jU._disabled) !== eU && (null === (OU = this.sessionPersistence) || void 0 === OU || OU.set_disabled(eU)), this._persistSessionRegisteredPropKeys(), eU
        }
        opt_in_capturing(jU) {
          var eU;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var nU, FU, OU, pU, KU, TU;
              null === (nU = this.sessionRecording) || void 0 === nU || nU.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (FU = this.sessionManager) || void 0 === FU || FU.destroy(), null === (OU = this.pageViewManager) || void 0 === OU || OU.destroy(), this.sessionManager = new dq(this), this.pageViewManager = new BT(this), this.persistence && (this.sessionPropsManager = new Mq(this, this.sessionManager, this.persistence));
              const jU = null !== (pU = null === (KU = this.config.__extensionClasses) || void 0 === KU ? void 0 : KU.sessionRecording) && void 0 !== pU ? pU : null === (TU = UU.__defaultExtensionClasses) || void 0 === TU ? void 0 : TU.sessionRecording;
              var wU, qU;
              jU && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new jU(this)), this._lastRemoteConfig && (null === (wU = this.sessionRecording) || void 0 === wU || null === (qU = wU.onRemoteConfig) || void 0 === qU || qU.call(wU, this._lastRemoteConfig)))
            }
            var uU, AU;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (eU = this.sessionRecording) || void 0 === eU || eU.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (uU = this.surveys) || void 0 === uU || uU.loadIfEnabled()), (Le(null == jU ? void 0 : jU.captureEventName) || (null == jU ? void 0 : jU.captureEventName)) && this.capture(null !== (AU = null == jU ? void 0 : jU.captureEventName) && void 0 !== AU ? AU : "$opt_in", null == jU ? void 0 : jU.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else ip.warn(Bu)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : ip.warn(Bu)
        }
        _enterCookielessMode() {
          var UU, jU;
          const eU = this.sessionRecording;
          null == eU || eU.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: cj,
            $device_id: null
          }), this._removeExtension(eU), this.sessionRecording = void 0, null === (UU = this.sessionManager) || void 0 === UU || UU.destroy(), null === (jU = this.pageViewManager) || void 0 === jU || jU.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const UU = this.consent.consent;
          return 1 === UU ? "granted" : 0 === UU ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return Pj ? Uu(Pj, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          dj && ("visible" === dj.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(kj, {
            title: dj.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (dj.removeEventListener(DU, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), Pp(dj, DU, this._visibilityStateListener)))
        }
        debug(UU) {
          !1 === UU ? (null == xj || xj.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == xj || xj.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const UU = this._originalUserConfig || {};
          return "advanced_disable_flags" in UU ? !!UU.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (ip.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(UU, jU, eU, nU, FU) {
            const OU = jU in UU && !Xe(UU[jU]),
              pU = eU in UU && !Xe(UU[eU]);
            return OU ? UU[jU] : !!pU && (FU && FU.warn(`Config field '${eU}' is deprecated. Please use '${jU}' instead. The old field will be removed in a future major version.`), UU[eU])
          }(UU, "advanced_disable_flags", "advanced_disable_decide", 0, ip)
        }
        _runBeforeSend(UU) {
          var jU;
          if (Xe(this.config.before_send)) return UU;
          const eU = Object.keys(null !== (jU = UU.properties) && void 0 !== jU ? jU : {}).filter(re),
            nU = te(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let FU = UU;
          for (const OU of nU) try {
            if (FU = OU(FU), Xe(FU)) {
              const jU = `Event '${UU.event}' was rejected in beforeSend function`;
              return Ze(UU.event) ? ip.warn(`${jU}. This can cause unexpected behavior.`) : ip.info(jU), null
            }
            FU.properties && !Re(FU.properties) || ip.warn(`Event '${UU.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (jU) {
            return ip.error(`Error in beforeSend function for event '${UU.event}':`, jU), null
          }
          for (const OU of eU)
            if (FU.properties && Xe(FU.properties[OU])) return ip.warn(`Event '${UU.event}' had its '${OU}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return FU
        }
        getPageViewId() {
          var UU;
          return null === (UU = this.pageViewManager._currentPageview) || void 0 === UU ? void 0 : UU.pageViewId
        }
        captureTraceFeedback(UU, jU) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(UU),
            $ai_feedback_text: jU
          })
        }
        captureTraceMetric(UU, jU, eU) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(UU),
            $ai_metric_name: jU,
            $ai_metric_value: String(eU)
          })
        }
        _checkLocalStorageForDebug(UU) {
          const jU = Be(UU) && !UU,
            eU = lK._is_supported() && "true" === lK._get("ph_debug");
          return !jU && (!!eU || UU)
        }
      };
    Mu.__defaultExtensionClasses = {}, Mu._noopLogger = (() => {
        const UU = () => {};
        return {
          trace: UU,
          debug: UU,
          info: UU,
          warn: UU,
          error: UU,
          fatal: UU
        }
      })(),
      function(UU, jU) {
        for (let eU = 0; jU.length > eU; eU++) UU.prototype[jU[eU]] = sp(UU.prototype[jU[eU]])
      }(Mu, ["identify"]);
    var xu = class {
      constructor(UU) {
        this.disabled = !1 === UU;
        const jU = De(UU) ? UU : {};
        this.thresholdPx = jU.threshold_px || 30, this.timeoutMs = jU.timeout_ms || 1e3, this.clickCount = jU.click_count || 3, this.clicks = []
      }
      isRageClick(UU, jU, eU) {
        if (this.disabled) return !1;
        const nU = this.clicks[this.clicks.length - 1];
        if (nU && Math.abs(UU - nU.x) + Math.abs(jU - nU.y) < this.thresholdPx && this.timeoutMs > eU - nU.timestamp) {
          if (this.clicks.push({
              x: UU,
              y: jU,
              timestamp: eU
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: UU,
          y: jU,
          timestamp: eU
        }];
        return !1
      }
    };
    const vu = "$copy_autocapture",
      Pu = gp("[AutoCapture]");

    function du(UU, jU) {
      return jU.length > UU ? jU.slice(0, UU) + "..." : jU
    }

    function UA(UU) {
      if (UU.previousElementSibling) return UU.previousElementSibling;
      let jU = UU;
      do {
        jU = jU.previousSibling
      } while (jU && !ZK(jU));
      return jU
    }
    var jA = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(UU) {
          var jU;
          if (!KT(UU)) return !0;
          const eU = null !== (jU = this._refreshConfig().css_selector_ignorelist) && void 0 !== jU ? jU : sK,
            nU = new Set;
          let FU = UU;
          for (; FU;) {
            if (nU.size >= 1e3 || nU.has(FU)) return !0;
            nU.add(FU);
            const UU = FU,
              jU = VK(UU);
            if (Ae(jU, "ph-no-capture") || Ae(jU, "ph-sensitive") || TT(UU) || eU.some((jU => CK(UU, jU)))) return !0;
            const OU = FU.parentNode;
            FU = IK(OU) ? OU.host : OU && ZK(OU) ? OU : null
          }
          return !1
        }
        _trackPointer(UU) {
          if (!this.isEnabled || "pointercancel" === UU.type) return void this._clearPointer();
          if ("pointerdown" === UU.type) {
            this._clearPointer();
            const eU = gK(UU);
            var jU;
            return void(UU.isPrimary && 0 === UU.button && !UU.ctrlKey && eU && ZK(eU) && (this._pointerDown = {
              target: eU,
              excluded: this._isExcludedPointerTarget(eU),
              id: UU.pointerId,
              x: UU.clientX,
              y: UU.clientY,
              released: !1,
              distinctId: null === (jU = this._client) || void 0 === jU ? void 0 : jU.distinctId
            }))
          }
          const eU = this._pointerDown;
          eU && (UU.pointerId !== eU.id || Math.abs(UU.clientX - eU.x) > 5 || Math.abs(UU.clientY - eU.y) > 5 ? this._clearPointer() : "pointerup" === UU.type && (eU.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(UU) {
          var jU;
          const eU = this._pointerDown;
          this._clearPointer();
          const nU = gK(UU);
          if ((null == eU ? void 0 : eU.released) && eU.target.isConnected && eU.distinctId === (null === (jU = this._client) || void 0 === jU ? void 0 : jU.distinctId) && UU.pointerId === eU.id && (UU.detail > 0 || "touch" === UU.pointerType || "pen" === UU.pointerType) && 0 === UU.button && 5 >= Math.abs(UU.clientX - eU.x) && 5 >= Math.abs(UU.clientY - eU.y) && nU && (rK(nU, "html") || rK(nU, "body"))) {
            var FU;
            if (eU.excluded) return null;
            const UU = null !== (FU = this._refreshConfig().css_selector_ignorelist) && void 0 !== FU ? FU : sK;
            return [nU, null == dj ? void 0 : dj.documentElement, null == dj ? void 0 : dj.body].some((jU => {
              if (!jU) return !1;
              const eU = VK(jU);
              return Ae(eU, "ph-no-capture") || Ae(eU, "ph-sensitive") || !KT(jU) || TT(jU) || UU.some((UU => CK(jU, UU)))
            })) ? null : eU.target
          }
        }
        constructor(UU) {
          this._configSource = UU, this.name = Du, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new xu(this._config.rageclick), this._elementSelectors = null
        }
        setup(UU) {
          this._compileUrlPatterns(), this._client = UU;
          const jU = UU.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? jU.dispose() : (this._remoteConfigSubscription = jU, this.startIfEnabled())
        }
        dispose() {
          var UU;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (UU = this._remoteConfigSubscription) || void 0 === UU || UU.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var UU, jU;
          return this._refreshConfig(), this._config.url_allowlist = null === (UU = this._config.url_allowlist) || void 0 === UU ? void 0 : UU.map((UU => new RegExp(UU))), this._config.url_ignorelist = null === (jU = this._config.url_ignorelist) || void 0 === jU ? void 0 : jU.map((UU => new RegExp(UU))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void Pu.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!xj || !dj) return;
          const UU = this._domEventHandler = UU => {
            UU = UU || (null == xj ? void 0 : xj.event);
            try {
              if ("blur" === UU.type) return void this._clearPointer();
              if (0 === UU.type.indexOf("pointer")) return void this._trackPointer(UU);
              const jU = "click" === UU.type ? this._recoverClickTarget(UU) : void 0;
              if (Ne(jU)) return;
              this._captureEvent(UU, "$autocapture", jU)
            } catch (UU) {
              Pu.error("Failed to capture event", UU)
            }
          };
          if (Pp(xj, "blur", UU), Pp(dj, "submit", UU, {
              capture: !0
            }), Pp(dj, "change", UU, {
              capture: !0
            }), Pp(dj, "click", UU, {
              capture: !0
            }), Cp(["pointerdown", "pointermove", "pointerup", "pointercancel"], (jU => {
              Pp(dj, jU, UU, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const UU = this._copiedTextHandler = UU => {
              UU = UU || (null == xj ? void 0 : xj.event);
              try {
                this._captureEvent(UU, vu)
              } catch (UU) {
                Pu.error("Failed to capture clipboard event", UU)
              }
            };
            Pp(dj, "copy", UU, {
              capture: !0
            }), Pp(dj, "cut", UU, {
              capture: !0
            }), Pp(dj, "paste", UU, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == xj || xj.removeEventListener("blur", this._domEventHandler), Cp(["pointerdown", "pointermove", "pointerup", "pointercancel"], (UU => {
            null == dj || dj.removeEventListener(UU, this._domEventHandler, !0)
          })), null == dj || dj.removeEventListener("submit", this._domEventHandler, !0), null == dj || dj.removeEventListener("change", this._domEventHandler, !0), null == dj || dj.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == dj || dj.removeEventListener("copy", this._copiedTextHandler, !0), null == dj || dj.removeEventListener("cut", this._copiedTextHandler, !0), null == dj || dj.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(UU) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !UU.ok) return void this.startIfEnabled();
          const jU = UU.config;
          jU.elementsChainAsString && (this._elementsChainAsString = jU.elementsChainAsString);
          const eU = jU.autocapture_opt_out;
          var nU;
          Be(eU) && (null === (nU = this._client) || void 0 === nU || nU.kv.set("$autocapture_disabled_server_side", eU), this._isDisabledServerSide = eU), this.startIfEnabled()
        }
        setElementSelectors(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          UU.size ? this._elementSelectorsByOwner.set(jU, new Set(UU)) : this._elementSelectorsByOwner.delete(jU);
          const eU = new Set;
          this._elementSelectorsByOwner.forEach((UU => {
            UU.forEach((UU => eU.add(UU)))
          })), this._elementSelectors = eU
        }
        getElementSelectors(UU, jU) {
          var eU;
          const nU = [];
          return null === (eU = this._elementSelectors) || void 0 === eU || eU.forEach((eU => {
            const FU = null == dj ? void 0 : dj.querySelectorAll(eU);
            null == FU || FU.forEach((FU => {
              UU !== FU && jU !== FU || Ae(nU, eU) || nU.push(eU)
            }))
          })), nU
        }
        get isEnabled() {
          var UU, jU;
          if (this._disposed) return !1;
          const eU = null === (UU = this._client) || void 0 === UU ? void 0 : UU.kv.get(YU),
            nU = this._isDisabledServerSide,
            FU = this._refreshConfig();
          if (!FU.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const OU = FU.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (Ne(nU) && !Be(eU) && !OU) return !1;
          const pU = null !== (jU = this._isDisabledServerSide) && void 0 !== jU ? jU : !!eU;
          return !!FU.enabled && !pU
        }
        _captureEvent(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            eU = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let nU = eU || gK(UU);
          YK(nU) && (nU = nU.parentNode || null);
          const FU = this._compileUrlPatterns();
          var OU;
          "$autocapture" === jU && "click" === UU.type && UU instanceof MouseEvent && FU.rageclick && (null === (OU = this.rageclicks) || void 0 === OU ? void 0 : OU.isRageClick(UU.clientX, UU.clientY, UU.timeStamp || (new Date).getTime())) && FT(nU, FU.rageclick) && this._captureEvent(UU, "$rageclick", eU);
          const pU = jU === vu,
            KU = pU ? DF(DF({}, FU), {}, {
              dom_event_allowlist: void 0
            }) : FU;
          if (nU && function(UU, jU, eU, nU, FU, OU) {
              var pU;
              if (!xj || OT(UU)) return !1;
              if ((null == eU ? void 0 : eU.url_allowlist) && !hK(eU.url_allowlist, OU)) return !1;
              if ((null == eU ? void 0 : eU.url_ignorelist) && hK(eU.url_ignorelist, OU)) return !1;
              if (null == eU ? void 0 : eU.dom_event_allowlist) {
                const UU = eU.dom_event_allowlist;
                if (UU && !UU.some((UU => jU.type === UU))) return !1
              }
              const {
                parentIsUsefulElement: KU,
                targetElementList: TU
              } = pT(UU, nU);
              if (! function(UU, jU) {
                  const eU = null == jU ? void 0 : jU.element_allowlist;
                  if (Le(eU)) return !0;
                  for (const nU of UU)
                    if (eU.some((UU => nU.tagName.toLowerCase() === UU))) return !0;
                  return !1
                }(TU, eU)) return !1;
              if (!mK(TU, null == eU ? void 0 : eU.css_selector_allowlist)) return !1;
              if (mK(TU, null !== (pU = null == eU ? void 0 : eU.css_selector_ignorelist) && void 0 !== pU ? pU : sK)) return !1;
              try {
                const eU = xj.getComputedStyle(UU);
                if (eU && "pointer" === eU.getPropertyValue("cursor") && "click" === jU.type) return !0
              } catch (UU) {}
              const wU = UU.tagName.toLowerCase();
              switch (wU) {
                case "html":
                  return !1;
                case "form":
                  return (FU || ["submit"]).indexOf(jU.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (FU || ["change", "click"]).indexOf(jU.type) >= 0;
                default:
                  return KU ? (FU || ["click"]).indexOf(jU.type) >= 0 : (FU || ["click"]).indexOf(jU.type) >= 0 && (QK.indexOf(wU) > -1 || "true" === UU.getAttribute("contenteditable"))
              }
            }(nU, UU, KU, pU, pU ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: FU.getCurrentUrl
              }
            })) {
            var TU;
            const {
              props: eU,
              explicitNoCapture: OU,
              target: pU
            } = function(UU, jU) {
              let {
                e: eU,
                maskAllElementAttributes: nU,
                maskAllText: FU,
                elementAttributeIgnoreList: OU,
                elementsChainAsString: pU,
                disableCaptureUrlHashes: KU
              } = jU;
              var TU, wU;
              if (!ZK(UU)) return {
                props: {}
              };
              const qU = [UU],
                uU = new Set([UU]);
              let AU = UU;
              for (; AU.parentNode && !rK(AU, "body") && 1e3 > qU.length;)
                if (IK(AU.parentNode)) {
                  const UU = AU.parentNode.host;
                  if (uU.has(UU)) break;
                  uU.add(UU), qU.push(UU), AU = UU
                } else {
                  if (!ZK(AU.parentNode)) break;
                  if (uU.has(AU.parentNode)) break;
                  uU.add(AU.parentNode), qU.push(AU.parentNode), AU = AU.parentNode
                } const lU = "click" === eU.type && "http://www.w3.org/2000/svg" === UU.namespaceURI ? qU.findIndex((UU => rK(UU, "button") || rK(UU, "a"))) : -1;
              lU > 0 && (FU = FU || qU.slice(0, lU + 1).some((UU => !KT(UU) || TT(UU))));
              const JU = [],
                WU = {};
              let aU, zU = !1,
                fU = !1;
              if (Cp(qU, (UU => {
                  const jU = KT(UU);
                  if (rK(UU, "a") && !nU && !(null == OU ? void 0 : OU.includes("href"))) {
                    const eU = UU.getAttribute("href");
                    zU = !!(jU && eU && aT(eU)) && (KU ? lF(eU) : eU)
                  }
                  Ae(VK(UU), "ph-no-capture") && (fU = !0), JU.push(function(UU, jU, eU, nU) {
                    let FU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const OU = UU.tagName.toLowerCase(),
                      pU = {
                        tag_name: OU
                      };
                    QK.indexOf(OU) > -1 && !eU && (pU.$el_text = "a" === OU.toLowerCase() || "button" === OU.toLowerCase() ? du(1024, zT(UU)) : du(1024, iK(UU)));
                    const KU = VK(UU);
                    jU || (null == nU ? void 0 : nU.includes("class")) || 0 >= KU.length || (pU.classes = KU.filter((function(UU) {
                      return "" !== UU
                    }))), Cp(UU.attributes, (function(eU) {
                      var OU;
                      if ((!TT(UU) || -1 !== ["name", "id", "class", "aria-label"].indexOf(eU.name)) && !(null == nU ? void 0 : nU.includes(eU.name)) && !jU && aT(eU.value) && (!Se(OU = eU.name) || "_ngcontent" !== OU.substring(0, 10) && "_nghost" !== OU.substring(0, 7))) {
                        let UU = eU.value;
                        "class" === eU.name && (UU = GK(UU).join(" ")), pU["attr__" + eU.name] = du(1024, "href" === eU.name && FU ? lF(UU) : UU)
                      }
                    }));
                    let TU = 1,
                      wU = 1,
                      qU = UU;
                    for (; qU = UA(qU);) TU++, qU.tagName === UU.tagName && wU++;
                    return pU.nth_child = TU, pU.nth_of_type = wU, pU
                  }(UU, nU, FU, OU, KU)), Cp(function(UU) {
                    if (!KT(UU)) return {};
                    const jU = {};
                    return Cp(UU.attributes, (function(UU) {
                      if (UU.name && 0 === UU.name.indexOf("data-ph-capture-attribute")) {
                        const eU = UU.name.replace("data-ph-capture-attribute-", ""),
                          nU = UU.value;
                        eU && nU && aT(nU) && (jU[eU] = nU)
                      }
                    })), jU
                  }(UU), ((UU, jU) => {
                    ({}).hasOwnProperty.call(WU, jU) || (WU[jU] = UU)
                  }))
                })), fU) return {
                props: {},
                explicitNoCapture: fU
              };
              if (lU > 0 && (UU = qU[lU], JU.splice(0, lU)), FU || (JU[0].$el_text = rK(UU, "a") || rK(UU, "button") ? zT(UU) : iK(UU)), zU) {
                var tU, HU;
                JU[0].attr__href = zU;
                const UU = null === (tU = gT(zU)) || void 0 === tU ? void 0 : tU.host,
                  jU = null == xj || null === (HU = xj.location) || void 0 === HU ? void 0 : HU.host;
                UU && jU && UU !== jU && (aU = zU)
              }
              return {
                props: mp((RU = eU.type, {
                  $event_type: RU,
                  $ce_version: 1
                }), pU ? {} : {
                  $elements: JU
                }, {
                  $elements_chain: (DU = JU, te(DU) ? function(UU) {
                    return UU.map((UU => {
                      var jU, eU;
                      let nU = "";
                      if (UU.tag_name && (nU += UU.tag_name), UU.attr_class) {
                        UU.attr_class.sort();
                        for (const jU of UU.attr_class) nU += `.${jU.replace(/"/g,"")}`
                      }
                      const FU = DF(DF(DF(DF({}, UU.text ? {
                          text: UU.text
                        } : {}), {}, {
                          "nth-child": null !== (jU = UU.nth_child) && void 0 !== jU ? jU : 0,
                          "nth-of-type": null !== (eU = UU.nth_of_type) && void 0 !== eU ? eU : 0
                        }, UU.href ? {
                          href: UU.href
                        } : {}), UU.attr_id ? {
                          attr_id: UU.attr_id
                        } : {}), UU.attributes),
                        OU = {};
                      return kp(FU).sort(((UU, jU) => {
                        let [eU] = UU, [nU] = jU;
                        return function(UU, jU) {
                          return jU > UU ? -1 : UU > jU ? 1 : 0
                        }(eU, nU)
                      })).forEach((UU => {
                        let [jU, eU] = UU;
                        return OU[tT(jU.toString())] = tT(eU.toString())
                      })), nU += ":", nU += kp(OU).map((UU => {
                        let [jU, eU] = UU;
                        return `${jU}="${eU}"`
                      })).join(""), nU
                    })).join(";")
                  }(function(UU) {
                    return UU.map((UU => {
                      var jU, eU;
                      const nU = {
                        text: null === (jU = UU.$el_text) || void 0 === jU ? void 0 : jU.slice(0, 400),
                        tag_name: UU.tag_name,
                        href: null === (eU = UU.attr__href) || void 0 === eU ? void 0 : eU.slice(0, 2048),
                        attr_class: HT(UU),
                        attr_id: UU.attr__id,
                        nth_child: UU.nth_child,
                        nth_of_type: UU.nth_of_type,
                        attributes: {}
                      };
                      return kp(UU).filter((UU => {
                        let [jU] = UU;
                        return 0 === jU.indexOf("attr__")
                      })).forEach((UU => {
                        let [jU, eU] = UU;
                        return nU.attributes[jU] = eU
                      })), nU
                    }))
                  }(DU)) : "")
                }, (null === (TU = JU[0]) || void 0 === TU ? void 0 : TU.$el_text) ? {
                  $el_text: null === (wU = JU[0]) || void 0 === wU ? void 0 : wU.$el_text
                } : {}, aU && "click" === eU.type ? {
                  $external_click_url: aU
                } : {}, WU),
                target: UU
              };
              var DU, RU
            }(nU, {
              e: UU,
              maskAllElementAttributes: FU.maskAllElementAttributes,
              maskAllText: FU.maskAllText,
              elementAttributeIgnoreList: FU.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: FU.disableCaptureUrlHashes
            });
            if (OU) return !1;
            const KU = this.getElementSelectors(nU, pU);
            if (KU && KU.length > 0 && (eU.$element_selectors = KU), jU === vu) {
              const jU = UU.type || "clipboard";
              if ("paste" !== jU) {
                var wU, qU;
                const UU = null == xj || null === (wU = xj.getSelection()) || void 0 === wU ? void 0 : wU.toString(),
                  jU = yK(UU);
                if (!jU) return !1;
                eU.$selected_content = jU, eU.$clipboard_text_length = null !== (qU = null == UU ? void 0 : UU.length) && void 0 !== qU ? qU : 0
              }
              eU.$copy_type = jU
            }
            return null === (TU = this._client) || void 0 === TU || TU.capture(jU, eU), !0
          }
        }
        isBrowserSupported() {
          return He(null == dj ? void 0 : dj.querySelectorAll)
        }
      },
      eA = class {
        constructor(UU) {
          this._instance = UU
        }
        refresh(UU) {
          const jU = this._instance.config,
            eU = De(jU.autocapture) ? jU.autocapture : void 0;
          UU.enabled = !!jU.autocapture, UU.rageclick = jU.rageclick, UU.maskAllElementAttributes = jU.mask_all_element_attributes, UU.maskAllText = jU.mask_all_text, UU.disableCaptureUrlHashes = jU.disable_capture_url_hashes, UU.getCurrentUrl = jU.get_current_url, UU.remoteRequestsDisabled = this._instance._shouldDisableFlags(), UU.url_allowlist = null == eU ? void 0 : eU.url_allowlist, UU.url_ignorelist = null == eU ? void 0 : eU.url_ignorelist, UU.dom_event_allowlist = null == eU ? void 0 : eU.dom_event_allowlist, UU.element_allowlist = null == eU ? void 0 : eU.element_allowlist, UU.css_selector_allowlist = null == eU ? void 0 : eU.css_selector_allowlist, UU.css_selector_ignorelist = null == eU ? void 0 : eU.css_selector_ignorelist, UU.element_attribute_ignorelist = null == eU ? void 0 : eU.element_attribute_ignorelist, UU.capture_copied_text = null == eU ? void 0 : eU.capture_copied_text
        }
      };
    const nA = gp("[ExceptionAutocapture]"),
      FA = () => {},
      OA = UU => {
        var jU;
        if (He(UU)) return null !== (jU = UU.__posthog_layer__) && void 0 !== jU ? jU : UU.__rrweb_layer__
      };

    function pA(UU, jU, eU) {
      try {
        if (!(jU in UU)) return FA;
        const nU = {
            next: UU[jU]
          },
          FU = eU((function() {
            for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
            return nU.next.apply(this, jU)
          }));
        return He(FU) && (FU.prototype = FU.prototype || {}, Object.defineProperties(FU, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: nU
          }
        })), UU[jU] = FU, () => {
          if (UU[jU] === FU) return void(UU[jU] = nU.next);
          let eU = UU[jU],
            OU = OA(eU);
          for (; OU;) {
            if (OU.next === FU) return void(OU.next = nU.next);
            eU = OU.next, OU = OA(eU)
          }
        }
      } catch (UU) {
        return FA
      }
    }
    const KA = gp("[TracingHeaders]"),
      TA = gp("[Web Vitals]"),
      wA = 9e5,
      qA = ["CLS", "FCP", "INP", "LCP"],
      uA = ["INP", "LCP"],
      AA = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      lA = "disabled",
      JA = "lazy_loading",
      WA = gp("[SessionRecording]"),
      aA = [Ej, Bj, Zj, rj, Yj, Ij, Gj, hj, Vj],
      zA = gp("[Heatmaps]");

    function fA(UU) {
      return De(UU) && "clientX" in UU && "clientY" in UU && oe(UU.clientX) && oe(UU.clientY)
    }
    const tA = gp("[Product Tours]"),
      HA = UU => {
        var jU;
        return !UU.config.disable_product_tours && !!(null === (jU = UU.persistence) || void 0 === jU ? void 0 : jU.get_property(gU))
      },
      DA = ["$set_once", "$set"],
      RA = gp("[SiteApps]"),
      LA = "Error while initializing PostHog app with config id ",
      SA = (UU, jU) => (null == UU ? void 0 : UU.then) ? UU.then(jU) : jU(UU),
      cA = "SDK is not enabled or survey functionality is not yet loaded",
      NA = "Disabled. Not loading surveys.";
    var XA = class {
      constructor(UU, jU) {
        this._configSource = UU, this._initialClientState = jU, this.name = Su, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = UU => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!UU.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), Ju.warn("Remote config unavailable. Not loading surveys.");
          const jU = UU.config.surveys;
          if (Xe(jU)) return Ju.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = Be(jU) ? jU : jU.length > 0, Ju.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = UU => {
          this._activeMatchingSurveyCallbacks.slice().forEach((jU => this._notifyActiveMatchingSurveyCallback(jU, UU)))
        }
      }
      setup(UU) {
        if (!this._disposed) return this._initializingClient = UU, SA(UU.kv.initialize(), (() => {
          if (this._initializingClient !== UU || this._disposed) return;
          this._initializingClient = void 0, this._client = UU;
          const jU = UU.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? jU.dispose() : (this._remoteConfigSubscription = jU, this.loadIfEnabled())
        }))
      }
      dispose() {
        var UU, jU, eU, nU, FU;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (UU = this._remoteConfigSubscription) || void 0 === UU || UU.dispose(), this._remoteConfigSubscription = void 0, null === (jU = this._surveyEventReceiver) || void 0 === jU || jU.dispose(), this._surveyEventReceiver = null, null === (eU = this._surveyManager) || void 0 === eU || null === (nU = eU.dispose) || void 0 === nU || nU.call(eU), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((UU => {
          UU.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (FU = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === FU || FU.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((UU => clearTimeout(UU))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var UU, jU;
        null === (UU = this._surveyManager) || void 0 === UU || null === (jU = UU.clearInMemoryInProgressSurveyState) || void 0 === jU || jU.call(UU);
        try {
          var eU;
          null === (eU = this._surveyEventReceiver) || void 0 === eU || eU.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const UU = [];
          for (let jU = 0; jU < localStorage.length; jU++) {
            const eU = localStorage.key(jU);
            ((null == eU ? void 0 : eU.startsWith("seenSurvey_")) || (null == eU ? void 0 : eU.startsWith("inProgressSurvey_"))) && UU.push(eU)
          }
          UU.forEach((UU => localStorage.removeItem(UU)))
        } catch (UU) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const UU = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void Ju.info("Already initializing surveys, skipping...");
        if (UU.disableSurveys) return void Ju.info(NA);
        if (UU.cookielessMode && this._configSource.isOptedOut()) return void Ju.info("Not loading surveys in cookieless mode without consent.");
        const jU = this._configSource.getExtensions();
        if (!jU) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (Le(this._isSurveysEnabled) && !UU.advancedEnableSurveys) return;
        const eU = this._isSurveysEnabled || UU.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const UU = jU.generateSurveys;
          if (UU) return this._completeSurveyInitialization(UU, eU), void(this._isInitializingSurveys = !1);
          const nU = jU.loadExternalDependency;
          if (!nU) return this._handleSurveyLoadError(ij), void(this._isInitializingSurveys = !1);
          nU((UU => {
            try {
              if (this._disposed) return;
              const jU = this._configSource.getExtensions();
              UU || !(null == jU ? void 0 : jU.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", UU) : this._completeSurveyInitialization(jU.generateSurveys, eU)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (UU) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", UU), UU
        }
      }
      _completeSurveyInitialization(UU, jU) {
        var eU, nU;
        if (this._disposed) return;
        this._surveyManager = UU(jU), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const FU = null === (eU = null !== (nU = this._client) && void 0 !== nU ? nU : this._initialClientState) || void 0 === eU ? void 0 : eU.kv.get(pj);
        FU && this._registerEventOrActionBasedSurveys(FU), Ju.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(UU, jU) {
        this._surveyInitializationFailed = !0, Ju.error(UU, jU), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: UU
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: UU
        })
      }
      onSurveysLoaded(UU) {
        return this._surveyCallbacks.push(UU), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((jU => jU !== UU))
        }
      }
      getSurveys(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var eU;
        const nU = null !== (eU = this._client) && void 0 !== eU ? eU : this._initialClientState;
        if (!nU || this._disposed) return;
        if (this._config.disableSurveys) return Ju.info(NA), UU([]);
        const FU = nU.kv.get(pj);
        if (FU && !jU) return UU(FU, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((jU => {
          let {
            surveys: eU,
            context: nU
          } = jU;
          this._disposed || UU(eU, nU)
        })).catch((UU => Ju.error("Error in survey callback", UU)));
        const OU = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: nU.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((UU => {
          try {
            return this._handleSurveyResponse(nU, UU)
          } catch (UU) {
            return Ju.error("Error processing surveys response", UU), this._handleSurveyResponse(nU, {
              statusCode: 0,
              error: UU
            })
          }
        }), (UU => this._handleSurveyResponse(nU, {
          statusCode: 0,
          error: UU
        })));
        this._getSurveysInFlightPromise = OU;
        const pU = () => {
          this._getSurveysInFlightPromise === OU && (this._getSurveysInFlightPromise = null)
        };
        OU.then((jU => {
          pU(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(jU.context), UU(jU.surveys, jU.context))
        }), pU).catch((UU => Ju.error("Error in survey callback", UU)))
      }
      _sendSurveysRequest(UU, jU) {
        const eU = this._client;
        return eU ? eU.sendRequest(UU, jU) : new Promise((UU => UU({
          statusCode: 0,
          error: new Error(cA)
        })))
      }
      _handleSurveyResponse(UU, jU) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: cA
          }
        };
        const eU = jU.statusCode;
        if (200 !== eU || !jU.json) {
          const UU = `Surveys API could not be loaded, status: ${eU}`;
          return 0 !== eU ? Ju.error(UU) : jU.error || Ju.warn(UU), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: UU
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const nU = jU.json.surveys || [];
        return UU.kv.set({
          [pj]: nU,
          [Kj]: Date.now()
        }), this._registerEventOrActionBasedSurveys(nU), {
          surveys: nU,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(UU) {
        var jU;
        const eU = UU.filter((UU => function(UU) {
          return !(!UU.start_date || UU.end_date)
        }(UU) && (nu(UU) || function(UU) {
          var jU;
          return !!(null === (jU = UU.conditions) || void 0 === jU || null === (jU = jU.actions) || void 0 === jU || null === (jU = jU.values) || void 0 === jU ? void 0 : jU.length)
        }(UU))));
        null === (jU = this._surveyEventReceiver) || void 0 === jU || jU.replace(eU)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var UU, jU;
        const eU = null === (UU = null !== (jU = this._client) && void 0 !== jU ? jU : this._initialClientState) || void 0 === UU ? void 0 : UU.kv.get(Kj);
        return oe(eU) && Date.now() - eU > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return oe(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(UU, jU) {
        var eU;
        const nU = {
          id: UU,
          current_iteration: null !== (eU = null == jU ? void 0 : jU.iteration) && void 0 !== eU ? eU : null
        };
        Wu(nU);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (UU) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(UU) {
        for (const jU of this._surveyCallbacks) try {
          if (!UU.isLoaded) return jU([], UU);
          this.getSurveys(jU)
        } catch (UU) {
          Ju.error("Error in survey callback", UU)
        }
      }
      getActiveMatchingSurveys(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!Xe(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(UU, jU);
        Ju.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(UU) {
        var jU, eU;
        if (this._disposed) return () => {};
        const nU = {
          callback: UU,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(nU), this._startActiveMatchingSurveyConditions();
        const FU = null === (jU = null !== (eU = this._client) && void 0 !== eU ? eU : this._initialClientState) || void 0 === jU ? void 0 : jU.kv.get(pj);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !FU && !Xe(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(nU, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(nU), () => {
          var UU;
          nU.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((UU => UU !== nU)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (UU = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === UU || UU.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var UU, jU, eU;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (UU = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== UU || (this._activeMatchingSurveyConditionsUnsubscribe = null === (jU = (eU = this._configSource).onMatchingConditionsChanged) || void 0 === jU ? void 0 : jU.call(eU, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(UU, jU) {
        if (this._disposed || !UU.active) return;
        const eU = ++UU.revision,
          nU = nU => {
            if (!this._disposed && UU.active && eU === UU.revision) try {
              const eU = null != jU ? jU : {
                  isLoaded: !0
                },
                FU = JSON.stringify([nU, eU]);
              if (FU === UU.lastResult) return;
              UU.lastResult = FU, UU.callback(nU, eU)
            } catch (UU) {
              Ju.error("Error in active matching surveys callback", UU)
            }
          };
        try {
          jU && !jU.isLoaded ? nU([]) : this.getActiveMatchingSurveys(nU)
        } catch (UU) {
          Ju.error("Error in active matching surveys callback", UU)
        }
      }
      _getSurveyById(UU) {
        let jU = null;
        return this.getSurveys((eU => {
          var nU;
          jU = null !== (nU = eU.find((jU => jU.id === UU))) && void 0 !== nU ? nU : null
        })), jU
      }
      _checkSurveyEligibility(UU) {
        if (Xe(this._surveyManager)) return {
          eligible: !1,
          reason: cA
        };
        const jU = "string" == typeof UU ? this._getSurveyById(UU) : UU;
        return jU ? this._surveyManager.checkSurveyEligibility(jU) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(UU) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (Xe(this._surveyManager)) return {
          eligible: !1,
          reason: cA
        };
        const jU = "string" == typeof UU ? this._getSurveyById(UU) : UU;
        return jU ? this._surveyManager.checkSurveyRenderability(jU) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(UU) {
        if (Xe(this._surveyManager)) return Ju.warn("init was not called"), {
          visible: !1,
          disabledReason: cA
        };
        const jU = this._checkSurveyRenderability(UU);
        return {
          visible: jU.eligible,
          disabledReason: jU.reason
        }
      }
      canRenderSurveyAsync(UU, jU) {
        return Xe(this._surveyManager) ? (Ju.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: cA
        })) : new Promise((eU => {
          this.getSurveys((jU => {
            var nU;
            const FU = null !== (nU = jU.find((jU => jU.id === UU))) && void 0 !== nU ? nU : null;
            if (FU) {
              const UU = this._checkSurveyRenderability(FU);
              eU({
                visible: UU.eligible,
                disabledReason: UU.reason
              })
            } else eU({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), jU)
        }))
      }
      renderSurvey(UU, jU, eU) {
        var nU;
        if (!this._configSource.isCapturing()) return;
        if (Xe(this._surveyManager)) return void Ju.warn("init was not called");
        const FU = "string" == typeof UU ? this._getSurveyById(UU) : UU;
        if (!(null == FU ? void 0 : FU.id)) return void Ju.warn("Survey not found");
        if (!au.includes(FU.type)) return void Ju.warn(`Surveys of type ${FU.type} cannot be rendered in the app`);
        const OU = null == dj ? void 0 : dj.querySelector(jU);
        if (OU) {
          if (null === (nU = FU.appearance) || void 0 === nU ? void 0 : nU.surveyPopupDelaySeconds) {
            Ju.info(`Rendering survey ${FU.id} with delay of ${FU.appearance.surveyPopupDelaySeconds} seconds`);
            const UU = setTimeout((() => {
              var jU, nU;
              this._renderTimeouts.delete(UU), !this._disposed && this._configSource.isCapturing() && (Ju.info(`Rendering survey ${FU.id} with delay of ${null===(jU=FU.appearance)||void 0===jU?void 0:jU.surveyPopupDelaySeconds} seconds`), null === (nU = this._surveyManager) || void 0 === nU || nU.renderSurvey(FU, OU, eU), Ju.info(`Survey ${FU.id} rendered`))
            }), 1e3 * FU.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(UU)
          }
          this._surveyManager.renderSurvey(FU, OU, eU)
        } else Ju.warn("Survey element not found")
      }
      displaySurvey(UU, jU) {
        var eU;
        if (!this._configSource.isCapturing()) return;
        if (Xe(this._surveyManager)) return void Ju.warn("init was not called");
        const nU = this._getSurveyById(UU);
        if (!nU) return void Ju.warn("Survey not found");
        let FU = nU;
        if ((null === (eU = nU.appearance) || void 0 === eU ? void 0 : eU.surveyPopupDelaySeconds) && jU.ignoreDelay && (FU = DF(DF({}, nU), {}, {
            appearance: DF(DF({}, nU.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), jU.displayType !== rw && jU.initialResponses && Ju.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === jU.ignoreConditions) {
          const UU = this._checkSurveyEligibility(nU);
          if (!UU.eligible) return void Ju.warn("Survey is not eligible to be displayed: ", UU.reason)
        }
        jU.displayType !== Yw ? this._surveyManager.handlePopoverSurvey(FU, jU) : this.renderSurvey(FU, jU.selector, jU.properties)
      }
      cancelPendingSurvey(UU) {
        Xe(this._surveyManager) ? Ju.warn("init was not called") : this._surveyManager.cancelSurvey(UU)
      }
      handlePageUnload() {
        var UU, jU;
        null === (UU = this._surveyManager) || void 0 === UU || null === (jU = UU.handlePageUnload) || void 0 === jU || jU.call(UU)
      }
    };

    function oA(UU, jU, eU) {
      if (Xe(UU)) return !1;
      switch (eU) {
        case "exact":
          return UU === jU;
        case "contains": {
          const eU = jU.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(eU, "i").test(UU)
        }
        case "regex":
          try {
            return new RegExp(jU).test(UU)
          } catch (UU) {
            return !1
          }
        default:
          return !1
      }
    }
    var EA = class {
        constructor(UU) {
          this._instance = UU, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new xq, this._checkStep = (UU, jU) => this._checkStepEvent(UU, jU) && this._checkStepUrl(UU, jU) && this._checkStepElement(UU, jU) && this._checkStepProperties(UU, jU), this._checkStepEvent = (UU, jU) => !(null == jU ? void 0 : jU.event) || (null == UU ? void 0 : UU.event) === (null == jU ? void 0 : jU.event)
        }
        init() {
          var UU, jU;
          Le(null === (UU = this._instance) || void 0 === UU ? void 0 : UU._addCaptureHook) || (this._captureHookUnsubscribe = null === (jU = this._instance) || void 0 === jU ? void 0 : jU._addCaptureHook(((UU, jU) => {
            this.on(UU, jU)
          })))
        }
        dispose() {
          var UU, jU;
          null === (UU = this._captureHookUnsubscribe) || void 0 === UU || UU.call(this), this._captureHookUnsubscribe = void 0, null === (jU = this._instance) || void 0 === jU || null === (jU = jU.autocapture) || void 0 === jU || jU.setElementSelectors(new Set, this), this._debugEventEmitter = new xq
        }
        register(UU) {
          var jU, eU;
          if (!Le(null === (jU = this._instance) || void 0 === jU ? void 0 : jU._addCaptureHook) && (UU.forEach((UU => {
              var jU;
              this._actionRegistry.add(UU), null === (jU = UU.steps) || void 0 === jU || jU.forEach((UU => {
                this._actionEvents.add((null == UU ? void 0 : UU.event) || "")
              }))
            })), null === (eU = this._instance) || void 0 === eU ? void 0 : eU.autocapture)) {
            const UU = new Set;
            this._actionRegistry.forEach((jU => {
              var eU;
              null === (eU = jU.steps) || void 0 === eU || eU.forEach((jU => {
                (null == jU ? void 0 : jU.selector) && UU.add(jU.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(UU, this)
          }
        }
        replace(UU) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(UU)
        }
        on(UU, jU) {
          null != jU && 0 != UU.length && (this._actionEvents.has(UU) || this._actionEvents.has(jU.event)) && this._actionRegistry.forEach((UU => {
            this._checkAction(jU, UU) && this._debugEventEmitter.emit("actionCaptured", UU.name)
          }))
        }
        _addActionHook(UU) {
          this.onAction("actionCaptured", (jU => UU(jU)))
        }
        _checkAction(UU, jU) {
          if (null == (null == jU ? void 0 : jU.steps)) return !1;
          for (const eU of jU.steps)
            if (this._checkStep(UU, eU)) return !0;
          return !1
        }
        onAction(UU, jU) {
          return this._debugEventEmitter.on(UU, jU)
        }
        _checkStepUrl(UU, jU) {
          if (null == jU ? void 0 : jU.url) {
            var eU;
            const nU = null == UU || null === (eU = UU.properties) || void 0 === eU ? void 0 : eU.$current_url;
            if (!nU || "string" != typeof nU) return !1;
            if (!oA(nU, jU.url, jU.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(UU, jU) {
          return !!this._checkStepHref(UU, jU) && !!this._checkStepText(UU, jU) && !!this._checkStepSelector(UU, jU)
        }
        _checkStepHref(UU, jU) {
          var eU;
          if (!(null == jU ? void 0 : jU.href)) return !0;
          const nU = this._getElementsList(UU);
          if (nU.length > 0) return nU.some((UU => oA(UU.href, jU.href, jU.href_matching || "exact")));
          const FU = (null == UU || null === (eU = UU.properties) || void 0 === eU ? void 0 : eU.$elements_chain) || "";
          return !!FU && oA(function(UU) {
            const jU = UU.match(/(?::|")href="(.*?)"/);
            return jU ? jU[1] : ""
          }(FU), jU.href, jU.href_matching || "exact")
        }
        _checkStepText(UU, jU) {
          var eU;
          if (!(null == jU ? void 0 : jU.text)) return !0;
          const nU = this._getElementsList(UU);
          if (nU.length > 0) return nU.some((UU => oA(UU.text, jU.text, jU.text_matching || "exact") || oA(UU.$el_text, jU.text, jU.text_matching || "exact")));
          const FU = (null == UU || null === (eU = UU.properties) || void 0 === eU ? void 0 : eU.$elements_chain) || "";
          return !!FU && (OU = function(UU) {
            const jU = [],
              eU = /(?::|")text="(.*?)"/g;
            let nU;
            for (; !Xe(nU = eU.exec(UU));) jU.includes(nU[1]) || jU.push(nU[1]);
            return jU
          }(FU), pU = jU.text, KU = jU.text_matching || "exact", OU.some((UU => oA(UU, pU, KU))));
          var OU, pU, KU
        }
        _checkStepSelector(UU, jU) {
          var eU, nU;
          if (!(null == jU ? void 0 : jU.selector)) return !0;
          const FU = null == UU || null === (eU = UU.properties) || void 0 === eU ? void 0 : eU.$element_selectors;
          if (null == FU ? void 0 : FU.includes(jU.selector)) return !0;
          const OU = (null == UU || null === (nU = UU.properties) || void 0 === nU ? void 0 : nU.$elements_chain) || "";
          if (jU.selector_regex && OU) try {
            return new RegExp(jU.selector_regex).test(OU)
          } catch (UU) {
            return !1
          }
          return !1
        }
        _getElementsList(UU) {
          var jU;
          return null == (null == UU || null === (jU = UU.properties) || void 0 === jU ? void 0 : jU.$elements) ? [] : null == UU ? void 0 : UU.properties.$elements
        }
        _checkStepProperties(UU, jU) {
          return !(null == jU ? void 0 : jU.properties) || 0 === jU.properties.length || Ku(jU.properties.reduce(((UU, jU) => {
            const eU = te(jU.value) ? jU.value.map(String) : null != jU.value ? [String(jU.value)] : [];
            return UU[jU.key] = {
              values: eU,
              operator: jU.operator || "exact"
            }, UU
          }), {}), null == UU ? void 0 : UU.properties)
        }
      },
      BA = class {
        constructor(UU, jU) {
          var eU, nU;
          this._pendingActivatedItems = [], this._instance = UU, this._onActivationChanged = jU, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (eU = this._instance) || void 0 === eU || null === (nU = eU.onSessionId) || void 0 === nU ? void 0 : nU.call(eU, (UU => this._onSessionIdChanged(UU)))
        }
        _shouldPersistArmedActivation(UU) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(UU) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(UU, jU) {
          return !!UU && Ku(UU.propertyFilters, null == jU ? void 0 : jU.properties)
        }
        _buildEventToItemMap(UU, jU) {
          const eU = new Map;
          return UU.forEach((UU => {
            var nU;
            null === (nU = UU.conditions) || void 0 === nU || null === (nU = nU[jU]) || void 0 === nU || null === (nU = nU.values) || void 0 === nU || nU.forEach((jU => {
              if (null == jU ? void 0 : jU.name) {
                const nU = eU.get(jU.name) || [];
                nU.push(UU.id), eU.set(jU.name, nU)
              }
            }))
          })), eU
        }
        _getMatchingItems(UU, jU, eU) {
          const nU = (eU === Hw ? this._eventToItems : this._cancelEventToItems).get(UU);
          let FU = [];
          return this._getItems((UU => {
            FU = UU.filter((UU => null == nU ? void 0 : nU.includes(UU.id)))
          })), FU.filter((nU => {
            var FU;
            const OU = null === (FU = nU.conditions) || void 0 === FU || null === (FU = FU[eU]) || void 0 === FU || null === (FU = FU.values) || void 0 === FU ? void 0 : FU.find((jU => jU.name === UU));
            return this._doesEventMatchFilter(OU, jU)
          }))
        }
        register(UU) {
          this._register(UU, !1)
        }
        replace(UU) {
          this._register(UU, !0)
        }
        _register(UU, jU) {
          var eU;
          Le(null === (eU = this._instance) || void 0 === eU ? void 0 : eU._addCaptureHook) || (this._setupEventBasedItems(UU, jU), this._setupActionBasedItems(UU, jU))
        }
        _setupActionBasedItems(UU, jU) {
          const eU = UU.filter((UU => {
            var jU;
            return null === (jU = UU.conditions) || void 0 === jU || null === (jU = jU.actions) || void 0 === jU || null === (jU = jU.values) || void 0 === jU ? void 0 : jU.length
          }));
          var nU;
          if (jU && this._actionToItems.clear(), 0 === eU.length) return void(jU && (null === (nU = this._actionMatcher) || void 0 === nU || nU.replace([])));
          this._actionMatcher || (this._actionMatcher = new EA(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((UU => this.onAction(UU))));
          const FU = [];
          eU.forEach((UU => {
            var jU;
            null === (jU = UU.conditions) || void 0 === jU || null === (jU = jU.actions) || void 0 === jU || jU.values.forEach((jU => {
              if (FU.push(jU), jU.name) {
                var eU;
                const nU = null !== (eU = this._actionToItems.get(jU.name)) && void 0 !== eU ? eU : [];
                nU.includes(UU.id) || nU.push(UU.id), this._actionToItems.set(jU.name, nU)
              }
            }))
          })), jU ? this._actionMatcher.replace(FU) : this._actionMatcher.register(FU)
        }
        _mergeItemMaps(UU, jU) {
          jU.forEach(((jU, eU) => {
            var nU;
            const FU = null !== (nU = UU.get(eU)) && void 0 !== nU ? nU : [];
            jU.forEach((UU => {
              FU.includes(UU) || FU.push(UU)
            })), UU.set(eU, FU)
          }))
        }
        _setupEventBasedItems(UU, jU) {
          var eU, nU;
          const FU = UU.filter((UU => {
              var jU, eU;
              return (null === (jU = UU.conditions) || void 0 === jU ? void 0 : jU.events) && (null === (eU = UU.conditions) || void 0 === eU || null === (eU = eU.events) || void 0 === eU || null === (eU = eU.values) || void 0 === eU ? void 0 : eU.length) > 0
            })),
            OU = UU.filter((UU => {
              var jU, eU;
              return (null === (jU = UU.conditions) || void 0 === jU ? void 0 : jU.cancelEvents) && (null === (eU = UU.conditions) || void 0 === eU || null === (eU = eU.cancelEvents) || void 0 === eU || null === (eU = eU.values) || void 0 === eU ? void 0 : eU.length) > 0
            })),
            pU = this._buildEventToItemMap(UU, Hw),
            KU = this._buildEventToItemMap(UU, Dw);
          jU ? (this._eventToItems = pU, this._cancelEventToItems = KU) : (this._mergeItemMaps(this._eventToItems, pU), this._mergeItemMaps(this._cancelEventToItems, KU)), (0 !== FU.length || 0 !== OU.length || UU.some((UU => {
            var jU;
            return null === (jU = UU.conditions) || void 0 === jU || null === (jU = jU.actions) || void 0 === jU || null === (jU = jU.values) || void 0 === jU ? void 0 : jU.length
          }))) && (null !== (eU = this._captureHookUnsubscribe) && void 0 !== eU || (this._captureHookUnsubscribe = null === (nU = this._instance) || void 0 === nU ? void 0 : nU._addCaptureHook(((UU, jU) => {
            this.onEvent(UU, jU)
          }))))
        }
        onEvent(UU, jU) {
          var eU, nU;
          const FU = this._getLogger(),
            OU = (null == jU || null === (eU = jU.properties) || void 0 === eU ? void 0 : eU.$survey_id) || (null == jU || null === (nU = jU.properties) || void 0 === nU ? void 0 : nU.$product_tour_id);
          if (OU && this.getActivatedIds().includes(OU)) {
            const eU = this._activationOutcome(UU, OU, jU);
            if ("consume" === eU) return FU.info("event consumed activated item, removing it", {
              event: UU,
              itemId: OU
            }), void this._deactivateItems([OU]);
            if ("persist" === eU) return FU.info("shown item promoted to persisted activation", {
              event: UU,
              itemId: OU
            }), this._persistActivation(OU), void this._clearActivationTimestamps([OU])
          }
          if (this._cancelEventToItems.has(UU)) {
            const eU = this._getMatchingItems(UU, jU, Dw);
            eU.length > 0 && (FU.info("cancel event matched, cancelling items", {
              event: UU,
              itemsToCancel: eU.map((UU => UU.id))
            }), this._deactivateItems(eU.map((UU => UU.id))), eU.forEach((UU => this._cancelPendingItem(UU.id))))
          }
          if (!this._eventToItems.has(UU)) return;
          FU.info("event name matched", {
            event: UU,
            eventPayload: jU,
            items: this._eventToItems.get(UU)
          });
          const pU = this._getMatchingItems(UU, jU, Hw);
          this._activateItems(pU.map((UU => UU.id)))
        }
        onAction(UU) {
          this._actionToItems.has(UU) && this._activateItems(this._actionToItems.get(UU) || [])
        }
        _activateItems(UU) {
          var jU, eU;
          if (0 === UU.length) return;
          const nU = !!(null === (jU = this._instance) || void 0 === jU || null === (eU = jU.get_session_id) || void 0 === eU ? void 0 : eU.call(jU)),
            FU = [];
          for (const OU of UU) nU && this._shouldPersistArmedActivation(OU) ? this._persistActivation(OU) && this._recordActivationTimestamp(OU) : FU.push(OU);
          FU.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...FU])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(UU) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((jU => jU !== UU));
          const jU = this._getPersistedActivatedIds();
          return !jU.includes(UU) && (this._setActivatedItems([...jU, UU]), this._stampActivationSession(), !0)
        }
        _deactivateItems(UU) {
          const jU = new Set(UU);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((UU => !jU.has(UU)));
          const eU = this._getRawPersistedActivatedIds(),
            nU = eU.filter((UU => !jU.has(UU)));
          nU.length !== eU.length && (this._setActivatedItems(nU), 0 === nU.length && this._clearActivationSession()), this._clearActivationTimestamps(UU), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var UU;
            null === (UU = this._onActivationChanged) || void 0 === UU || UU.call(this)
          } catch (UU) {
            this._getLogger().error("Error while handling activated items change", UU)
          }
        }
        _getRawActivationTimestamps() {
          var UU;
          const jU = this._getActivationTimestampsKey();
          if (!jU) return {};
          const eU = null === (UU = this._instance) || void 0 === UU || null === (UU = UU.persistence) || void 0 === UU ? void 0 : UU.props[jU];
          return eU && "object" == typeof eU ? eU : {}
        }
        _recordActivationTimestamp(UU) {
          if (!this._getActivationTimestampsKey()) return;
          const jU = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(DF(DF({}, jU), {}, {
            [UU]: Date.now()
          }))
        }
        _clearActivationTimestamps(UU) {
          if (!this._getActivationTimestampsKey()) return;
          const jU = this._getRawActivationTimestamps(),
            eU = {};
          let nU = !1;
          for (const [FU, OU] of Object.entries(jU)) UU.includes(FU) ? nU = !0 : eU[FU] = OU;
          nU && (Re(eU) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(eU))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(UU) {
          if (!this._getPersistedActivatedIds().includes(UU)) return;
          const jU = this._getRawActivationTimestamps()[UU];
          return oe(jU) ? jU : void 0
        }
        _getRawPersistedActivatedIds() {
          var UU;
          const jU = this._getActivatedKey();
          return (null === (UU = this._instance) || void 0 === UU || null === (UU = UU.persistence) || void 0 === UU ? void 0 : UU.props[jU]) || []
        }
        _getPersistedActivatedIds() {
          var UU, jU, eU;
          const nU = this._getRawPersistedActivatedIds();
          if (0 === nU.length) return [];
          const FU = null === (UU = this._instance) || void 0 === UU || null === (UU = UU.persistence) || void 0 === UU ? void 0 : UU.props[this._getActivatedSessionKey()],
            OU = null === (jU = this._instance) || void 0 === jU || null === (eU = jU.get_session_id) || void 0 === eU ? void 0 : eU.call(jU);
          return OU && FU === OU ? nU : []
        }
        _stampActivationSession() {
          var UU, jU;
          const eU = null === (UU = this._instance) || void 0 === UU || null === (jU = UU.get_session_id) || void 0 === jU ? void 0 : jU.call(UU);
          eU && this._setActivatedSession(eU)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(UU) {
          var jU;
          const eU = null === (jU = this._instance) || void 0 === jU || null === (jU = jU.persistence) || void 0 === jU ? void 0 : jU.props[this._getActivatedSessionKey()];
          if (eU && eU !== UU) {
            const UU = this._getRawPersistedActivatedIds(),
              jU = this._getRawActivationTimestamps();
            UU.length > 0 && (this._setActivatedItems([]), UU.filter((UU => oe(jU[UU]))).forEach((UU => this._cancelPendingItem(UU)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), UU.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((UU => !this._isItemPermanentlyIneligible(UU)))
        }
        dispose() {
          var UU, jU, eU;
          null === (UU = this._sessionIdUnsubscribe) || void 0 === UU || UU.call(this), this._sessionIdUnsubscribe = void 0, null === (jU = this._captureHookUnsubscribe) || void 0 === jU || jU.call(this), this._captureHookUnsubscribe = void 0, null === (eU = this._actionMatcher) || void 0 === eU || eU.dispose(), this._actionMatcher = void 0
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
      ZA = class extends BA {
        constructor(UU, jU) {
          super(UU, jU)
        }
        _getActivatedKey() {
          return Tj
        }
        _getActivatedSessionKey() {
          return wj
        }
        _getActivationTimestampsKey() {
          return qj
        }
        _writeActivationTimestamps(UU) {
          var jU;
          null === (jU = this._instance) || void 0 === jU || null === (jU = jU.persistence) || void 0 === jU || jU.register({
            $surveys_activated_timestamps: UU
          })
        }
        _clearActivationTimestampsStore() {
          var UU;
          null === (UU = this._instance) || void 0 === UU || null === (UU = UU.persistence) || void 0 === UU || UU.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(UU) {
          var jU;
          let eU;
          this._getItems((jU => {
            eU = jU.find((jU => jU.id === UU))
          }));
          const nU = null == eU || null === (jU = eU.appearance) || void 0 === jU ? void 0 : jU.surveyPopupDelaySeconds;
          return oe(nU) && nU > 0
        }
        _getShownEventName() {
          return Nw
        }
        _getItems(UU) {
          var jU;
          null === (jU = this._instance) || void 0 === jU || jU.getSurveys(UU)
        }
        _cancelPendingItem(UU) {
          var jU;
          null === (jU = this._instance) || void 0 === jU || jU.cancelPendingSurvey(UU)
        }
        _getLogger() {
          return Ju
        }
        _setActivatedItems(UU) {
          var jU;
          null === (jU = this._instance) || void 0 === jU || null === (jU = jU.persistence) || void 0 === jU || jU.register({
            $surveys_activated: UU
          })
        }
        _setActivatedSession(UU) {
          var jU;
          null === (jU = this._instance) || void 0 === jU || null === (jU = jU.persistence) || void 0 === jU || jU.register({
            $surveys_activated_session: UU
          })
        }
        _clearActivatedSession() {
          var UU;
          null === (UU = this._instance) || void 0 === UU || null === (UU = UU.persistence) || void 0 === UU || UU.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(UU, jU, eU) {
          var nU;
          if (UU === ow && !1 === (null == eU || null === (nU = eU.properties) || void 0 === nU ? void 0 : nU.$survey_completed)) return "ignore";
          let FU;
          return this._getItems((UU => {
            FU = UU.find((UU => UU.id === jU))
          })), !FU || function(UU) {
            var jU;
            return nu(UU) && !!(null === (jU = UU.conditions) || void 0 === jU || null === (jU = jU.events) || void 0 === jU ? void 0 : jU.repeatedActivation) || "always" === UU.schedule
          }(FU) ? UU === Nw ? "consume" : "ignore" : UU === Nw ? "persist" : UU === Xw || UU === ow ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      rA = class {
        constructor(UU) {
          this._instance = UU
        }
        initialize() {}
        get(UU) {
          if ("string" == typeof UU) return this._instance.get_property(UU);
          const jU = {};
          for (const eU of UU) {
            const UU = this._instance.get_property(eU);
            Le(UU) || (jU[eU] = UU)
          }
          return jU
        }
        set(UU, jU) {
          this._instance.register("string" == typeof UU ? {
            [UU]: jU
          } : UU)
        }
        remove(UU) {
          "string" != typeof UU ? UU.forEach((UU => this._instance.unregister(UU))) : this._instance.unregister(UU)
        }
      },
      YA = class {
        constructor(UU) {
          this._instance = UU
        }
        get() {
          const UU = this._instance.config;
          return {
            disableSurveys: UU.disable_surveys,
            cookielessMode: !!UU.cookieless_mode,
            advancedEnableSurveys: UU.advanced_enable_surveys,
            requestTimeoutMs: UU.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const UU = null == Ke ? void 0 : Ke.__PosthogExtensions__;
          if (!UU) return;
          const {
            generateSurveys: jU,
            loadExternalDependency: eU
          } = UU;
          return {
            generateSurveys: jU ? UU => jU(this._instance, UU) : void 0,
            loadExternalDependency: eU ? UU => eU(this._instance, "surveys", UU) : void 0
          }
        }
        createEventReceiver(UU) {
          return new ZA(this._instance, UU)
        }
        onMatchingConditionsChanged(UU) {
          const jU = this._instance._addCaptureHook((jU => {
              "$pageview" !== jU && jU !== Nw && jU !== Xw && jU !== ow || UU()
            })),
            eU = () => UU();
          Pp(xj, "PHSurveyShown", eU);
          let nU = !1;
          const FU = this._instance.onFeatureFlags((() => {
            nU && UU()
          }));
          return nU = !0, () => {
            nU = !1, jU(), FU(), null == xj || xj.removeEventListener("PHSurveyShown", eU)
          }
        }
      };
    const IA = (null == xj ? void 0 : xj.location) ? mT(xj.location.hash, "__posthog") || mT(location.hash, "state") : null,
      GA = "_postHogToolbarParams",
      hA = gp("[Toolbar]"),
      VA = gp("[FeatureFlags]"),
      yA = gp("[FeatureFlags]", {
        debugEnabled: !0
      }),
      iA = "\" failed. Feature flags didn't load in time.",
      gA = [502, 504],
      QA = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      CA = "connection_error",
      mA = UU => {
        const jU = {};
        for (let eU = 0; UU.length > eU; eU++) jU[UU[eU]] = !0;
        return jU
      },
      kA = UU => {
        const jU = {};
        for (const [eU, nU] of kp(UU || {})) nU && (jU[eU] = nU);
        return jU
      };
    var sA = class {
      constructor(UU) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = VA, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const UU = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, UU && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var UU, jU;
          const eU = this._refreshIntervalMs,
            nU = null !== (UU = this._dueRefreshIntervalMs) && void 0 !== UU ? UU : eU;
          Le(eU) || Le(nU) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (jU = this._lastRefreshAt) && void 0 !== jU ? jU : 0) < nU || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? eU : Math.min(2 * nU, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var UU;
          "visible" === (null === (UU = this._document) || void 0 === UU ? void 0 : UU.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = UU
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(UU) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (UU) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = UU, this._logger = UU.logger.createLogger("[FeatureFlags]"), SA(UU.kv.initialize(), (() => {
          this._initializingClient === UU && (this._initializingClient = void 0, this._client = UU, this._finishSetup(UU))
        }))
      }
      _finishSetup(UU) {
        var jU;
        if (this._client === UU) return this._window && Pp(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = UU.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (jU = this._crossTabPersistence) || void 0 === jU ? void 0 : jU.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var UU;
        const jU = this._config.refreshIntervalMs,
          eU = !this._config.remoteRequestsDisabled && this._document && !Le(jU) && jU > 0 ? jU : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = eU), eU !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), Le(eU) || (this._refreshIntervalMs = eU, this._dueRefreshIntervalMs = eU, this._scheduleNextRefresh(), (null === (UU = this._document) || void 0 === UU ? void 0 : UU.addEventListener) && (Pp(this._document, DU, this._onVisibilityChange), Qp(QA, (UU => {
          Pp(this._document, UU, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        Le(this._refreshIntervalMs) || (Le(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var UU, jU;
        Le(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (UU = this._document) || void 0 === UU || null === (jU = UU.removeEventListener) || void 0 === jU || jU.call(UU, "visibilitychange", this._onVisibilityChange), Qp(QA, (UU => {
          var jU, eU;
          null === (jU = this._document) || void 0 === jU || null === (eU = jU.removeEventListener) || void 0 === eU || eU.call(jU, UU, this._onUserInteraction, {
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
        var UU, jU, eU;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "ZU"), this._settleReloads(this._activeReloads, "ZU"), this._client && (this._clearDebouncer(), null === (UU = this._dynamicProperties) || void 0 === UU || UU.dispose(), this._dynamicProperties = void 0, null === (jU = this._crossTabPersistenceUnsubscribe) || void 0 === jU || jU.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (eU = this._window) || void 0 === eU || eU.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(UU) {
        var jU;
        return this._bootstrapState && UU in this._bootstrapState ? this._bootstrapState[UU] : null === (jU = this._client) || void 0 === jU ? void 0 : jU.kv.get(UU)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var UU;
        return !Le(null === (UU = this._client) || void 0 === UU ? void 0 : UU.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(UU) {
        this._persist((() => {
          var jU;
          return null === (jU = this._client) || void 0 === jU ? void 0 : jU.kv.set(UU)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(UU, jU, eU) {
        if (!this._crossTabPersistence || !UU.$enabled_feature_flags) return;
        const nU = this._prop("$enabled_feature_flags") || {},
          FU = UU.$enabled_feature_flags || {},
          OU = jU.flags || jU.featureFlags,
          pU = jU.flags ? Object.entries(jU.flags).filter((UU => {
            let [, jU] = UU;
            return !(null == jU ? void 0 : jU.failed)
          })).map((UU => {
            let [jU] = UU;
            return jU
          })) : [],
          wU = !!jU.errorsWhileComputingFlags && !!jU.flags,
          JU = wU ? pU : eU && !te(OU) ? Object.keys(OU || {}) : Array.from(new Set([...Object.keys(nU), ...Object.keys(FU)])),
          WU = this._prop("$feature_flag_payloads") || {},
          aU = UU.$feature_flag_payloads || {},
          zU = wU || eU ? JU : Array.from(new Set([...Object.keys(WU), ...Object.keys(aU)])),
          tU = !wU && !eU,
          HU = !!tU || JU,
          DU = !!tU || zU,
          RU = {
            [KU]: HU,
            [lU]: HU,
            [fU]: DU
          };
        UU.$feature_flag_details && (RU[TU] = HU);
        for (const KU of [uU, qU, AU]) Le(UU[KU]) || (RU[KU] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(RU)
      }
      _remove(UU) {
        this._persist((() => {
          var jU;
          return null === (jU = this._client) || void 0 === jU ? void 0 : jU.kv.remove(UU)
        }))
      }
      _persist(UU) {
        try {
          UU()
        } catch (UU) {
          this._logger.error("Failed to update feature flag persistence", UU)
        }
      }
      _rebuildEventProperties() {
        const UU = {};
        for (const nU of [KU, fU, uU, tU]) {
          const jU = this._prop(nU);
          Le(jU) || (UU[nU] = jU)
        }
        this._baseEventProperties = UU;
        const jU = DF({}, UU),
          eU = this._prop(lU);
        if (eU)
          for (const [nU, FU] of Object.entries(eU)) jU[`$feature/${nU}`] = FU;
        this._eventPropertiesWithFlagValues = jU
      }
      _isCacheStale() {
        const UU = this._config.cacheTtlMs;
        if (!UU || 0 >= UU) return !1;
        const jU = this._prop(qU);
        return "number" != typeof jU || Date.now() - jU > UU
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const UU = this._config.evaluationContexts;
        return (null == UU ? void 0 : UU.length) ? UU.filter((UU => {
          const jU = UU && "string" == typeof UU && UU.trim().length > 0;
          return jU || this._logger.error("Invalid evaluation context found:", UU, "Expected non-empty string"), jU
        })) : []
      }
      _getValidFlagKeys() {
        const UU = this._config.flagKeys;
        if (!Le(UU)) return UU.filter((UU => {
          const jU = UU && "string" == typeof UU && UU.trim().length > 0;
          return jU || this._logger.error("Invalid flag key found:", UU, "Expected non-empty string"), jU
        }))
      }
      initialize() {
        var UU, jU;
        const eU = this._config,
          nU = null !== (UU = null === (jU = eU.bootstrap) || void 0 === jU ? void 0 : jU.featureFlags) && void 0 !== UU ? UU : {};
        if (Object.keys(nU).length) {
          var FU, OU;
          const UU = null !== (FU = null === (OU = eU.bootstrap) || void 0 === OU ? void 0 : OU.featureFlagPayloads) && void 0 !== FU ? FU : {},
            jU = Object.keys(nU).filter((UU => !Le(nU[UU]))).reduce(((UU, jU) => (UU[jU] = nU[jU], UU)), {}),
            pU = Object.keys(UU).filter((UU => jU[UU])).reduce(((jU, eU) => (jU[eU] = UU[eU], jU)), {});
          return this._receivedFeatureFlags({
            featureFlags: jU,
            featureFlagPayloads: pU
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(UU, jU, eU) {
        var nU, FU;
        const OU = (null == eU ? void 0 : eU.merge) && null !== (nU = this._prop("$enabled_feature_flags")) && void 0 !== nU ? nU : {},
          pU = (null == eU ? void 0 : eU.merge) && null !== (FU = this._prop("$feature_flag_payloads")) && void 0 !== FU ? FU : {},
          KU = DF(DF({}, OU), UU),
          TU = DF(DF({}, pU), jU),
          wU = {};
        for (const [qU, uU] of Object.entries(KU)) wU[qU] = {
          key: qU,
          enabled: aO(uU),
          variant: zO(uU),
          reason: void 0,
          metadata: Le(null == TU ? void 0 : TU[qU]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: TU[qU]
          }
        };
        this._receivedFeatureFlags({
          flags: wU
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const UU = this._prop(TU),
          jU = this._prop(tU),
          eU = this._prop(HU);
        if (!eU && !jU) return UU || {};
        const nU = mp({}, UU || {}),
          FU = [...new Set([...Object.keys(eU || {}), ...Object.keys(jU || {})])];
        for (const KU of FU) {
          var OU, pU;
          const UU = nU[KU],
            FU = null == jU ? void 0 : jU[KU],
            TU = Le(FU) ? null !== (OU = null == UU ? void 0 : UU.enabled) && void 0 !== OU && OU : !!FU,
            wU = Le(FU) ? null == UU ? void 0 : UU.variant : "string" == typeof FU ? FU : void 0,
            qU = null == eU ? void 0 : eU[KU],
            uU = DF(DF({}, UU), {}, {
              enabled: TU,
              variant: TU ? null != wU ? wU : null == UU ? void 0 : UU.variant : void 0
            });
          TU !== (null == UU ? void 0 : UU.enabled) && (uU.original_enabled = null == UU ? void 0 : UU.enabled), wU !== (null == UU ? void 0 : UU.variant) && (uU.original_variant = null == UU ? void 0 : UU.variant), qU && (uU.metadata = DF(DF({}, null == UU ? void 0 : UU.metadata), {}, {
            payload: qU,
            original_payload: null == UU || null === (pU = UU.metadata) || void 0 === pU ? void 0 : pU.payload
          })), nU[KU] = uU
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: UU,
          overriddenPayloads: eU,
          finalDetails: nU
        }), this._override_warning = !0), nU
      }
      getAllFeatureFlags() {
        const UU = this.getFlagVariants(),
          jU = this.getFlagPayloads();
        return Object.keys(UU).map((eU => {
          const nU = UU[eU];
          return {
            key: eU,
            enabled: aO(nU),
            variant: zO(nU),
            payload: WO(jU[eU])
          }
        }))
      }
      getFlagVariants() {
        const UU = this._prop(lU),
          jU = this._prop(tU);
        if (!jU) return UU || {};
        const eU = mp({}, UU || {}),
          nU = Object.keys(jU);
        for (let FU = 0; nU.length > FU; FU++) eU[nU[FU]] = jU[nU[FU]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: UU,
          overriddenFlags: jU,
          finalFlags: eU
        }), this._override_warning = !0), eU
      }
      getFlagPayloads() {
        const UU = this._prop(fU),
          jU = this._prop(HU);
        if (!jU) return UU || {};
        const eU = mp({}, UU || {}),
          nU = Object.keys(jU);
        for (let FU = 0; nU.length > FU; FU++) eU[nU[FU]] = jU[nU[FU]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: UU,
          overriddenPayloads: jU,
          finalPayloads: eU
        }), this._override_warning = !0), eU
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((UU => {
          try {
            UU()
          } catch (UU) {
            this._logger.error("Error while running feature flags reloading callback", UU)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((UU => {
          this._pendingReloads.add(UU), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(UU, jU) {
        UU.forEach((UU => UU({
          status: jU
        }))), UU.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(UU) {
        return this._reloadingHandlers.push(UU), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((jU => jU !== UU))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(UU) {
        this.$anon_distinct_id = UU
      }
      setReloadingPaused(UU) {
        this._reloadingDisabled = UU
      }
      resetFlagCallReported() {
        this._remove(aU)
      }
      _callFlagsEndpoint(UU) {
        var jU;
        this._clearDebouncer();
        const eU = this._client;
        if (!eU || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const nU = {
          token: eU.projectToken,
          distinct_id: eU.distinctId,
          groups: eU.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: DF(DF(DF({}, eU.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: eU.library.name,
            $lib_version: eU.library.version
          }),
          group_properties: this._prop(JU),
          timezone: GT()
        };
        Le(eU.deviceId) || (nU.$device_id = eU.deviceId), ((null == UU ? void 0 : UU.disableFlags) || this._config.featureFlagsDisabled) && (nU.disable_flags = !0);
        const FU = this._getValidEvaluationEnvironments();
        FU.length && (nU.evaluation_contexts = FU);
        const OU = this._getValidFlagKeys();
        Le(OU) || (nU.flag_keys = OU);
        const pU = this._config.onlyEvaluateSurveyFeatureFlags,
          KU = "/flags/?v=2" + (pU ? "&only_evaluate_survey_feature_flags=true" : ""),
          TU = this._requestGeneration,
          qU = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = qU, this._requestInFlight = !0;
        const uU = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          AU = UU => {
            var jU, eU;
            const FU = null !== (jU = UU.json) && void 0 !== jU ? jU : {},
              OU = 200 !== UU.statusCode;
            if (this._requestInFlight = !1, TU !== this._requestGeneration) return void uU();
            if (this._trackStatusZeroReachability(UU.statusCode), OU || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), nU.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(qU, "skipped");
            this._flagsLoadedFromRemote = !OU;
            const KU = [];
            UU.error ? KU.push(UU.error instanceof Error && "AbortError" === UU.error.name ? "timeout" : UU.error instanceof Error ? CA : "unknown_error") : 200 !== UU.statusCode && KU.push(`api_error_${UU.statusCode}`), FU.errorsWhileComputingFlags && KU.push("errors_while_computing_flags");
            const AU = !!(null === (eU = FU.quotaLimited) || void 0 === eU ? void 0 : eU.includes("feature_flags"));
            AU && KU.push("quota_limited"), this._set({
              [wU]: KU
            }), AU ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : nU.disable_flags || this._receivedFeatureFlags(FU, OU, {
              partialResponse: pU
            }), this._settleReloads(qU, nU.disable_flags ? "skipped" : KU.length || !FU.flags && !FU.featureFlags ? "error" : "loaded"), uU()
          },
          lU = UU => {
            this._requestInFlight = !1, TU === this._requestGeneration ? (this._set({
              [wU]: [CA]
            }), this._logger.error("Feature flag request failed", UU), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(qU, "error"), uU()) : uU()
          };
        let WU = null !== (jU = this._config.requestMaxRetries) && void 0 !== jU ? jU : 1;
        const aU = () => WU > 0 && TU === this._requestGeneration,
          zU = () => {
            if (TU !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(qU, "skipped"), void uU();
            try {
              eU.sendRequest(KU, {
                target: "flags",
                method: "POST",
                body: nU,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((UU => {
                if ((UU => gA.includes(UU.statusCode) || (UU => 0 === UU.statusCode && UU.error instanceof Error && "AbortError" === UU.error.name)(UU))(UU) && aU()) return WU--, void setTimeout(zU, 500);
                AU(UU)
              })).catch(lU)
            } catch (UU) {
              lU(UU)
            }
          };
        zU()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return VT(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(UU) {
        this._consecutiveStatusZeroFailures = yT(UU, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var eU;
        if (jU.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + UU + iA);
        if (this._checkAndTriggerStaleRefresh()) return;
        const nU = this.getFeatureFlagResult(UU, jU);
        return null !== (eU = null == nU ? void 0 : nU.variant) && void 0 !== eU ? eU : null == nU ? void 0 : nU.enabled
      }
      getFeatureFlagDetails(UU) {
        return this.getFlagsWithDetails()[UU]
      }
      getFeatureFlagPayload(UU) {
        const jU = this.getFeatureFlagResult(UU, {
          send_event: !1
        });
        return null == jU ? void 0 : jU.payload
      }
      getFeatureFlagResult(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (jU.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + UU + iA);
        if (this._checkAndTriggerStaleRefresh()) return;
        const eU = this.getFlagVariants(),
          nU = UU in eU,
          FU = eU[UU],
          OU = this.getFlagPayloads()[UU],
          pU = String(FU),
          KU = this._prop("$feature_flag_request_id") || void 0,
          TU = this._prop("$feature_flag_evaluated_at") || void 0;
        let wU, qU = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var uU;
          const UU = null === (uU = this._client) || void 0 === uU || null === (uU = uU.session) || void 0 === uU ? void 0 : uU.sessionId,
            jU = this._prop(zU);
          UU && UU !== jU && (qU = {}, wU = UU)
        }
        if (!jU.send_event && "send_event" in jU) wU && this._set({
          [aU]: qU,
          [zU]: wU
        });
        else if (UU in qU && qU[UU].includes(pU)) wU && this._set({
          [aU]: qU,
          [zU]: wU
        });
        else {
          var AU, lU, JU, WU, fU, tU, HU, DU, RU, LU, SU, cU, NU;
          te(qU[UU]) ? qU[UU].push(pU) : qU[UU] = [pU], this._set(DF({
            [aU]: qU
          }, wU ? {
            [zU]: wU
          } : {}));
          const jU = this.getFeatureFlagDetails(UU),
            eU = [...null !== (AU = this._prop("$feature_flag_errors")) && void 0 !== AU ? AU : []];
          Le(FU) && eU.push("flag_missing");
          const nU = {
            $feature_flag: UU,
            $feature_flag_response: FU,
            $feature_flag_payload: null != OU ? OU : null,
            $feature_flag_request_id: KU,
            $feature_flag_evaluated_at: TU,
            $feature_flag_bootstrapped_response: null !== (lU = null === (JU = this._config.bootstrap) || void 0 === JU || null === (JU = JU.featureFlags) || void 0 === JU ? void 0 : JU[UU]) && void 0 !== lU ? lU : null,
            $feature_flag_bootstrapped_payload: null !== (WU = null === (fU = this._config.bootstrap) || void 0 === fU || null === (fU = fU.featureFlagPayloads) || void 0 === fU ? void 0 : fU[UU]) && void 0 !== WU ? WU : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          Le(null == jU || null === (tU = jU.metadata) || void 0 === tU ? void 0 : tU.has_experiment) || (nU.$feature_flag_has_experiment = jU.metadata.has_experiment), Le(null == jU || null === (HU = jU.metadata) || void 0 === HU ? void 0 : HU.version) || (nU.$feature_flag_version = jU.metadata.version);
          const uU = null !== (DU = null == jU || null === (RU = jU.reason) || void 0 === RU ? void 0 : RU.description) && void 0 !== DU ? DU : null == jU || null === (LU = jU.reason) || void 0 === LU ? void 0 : LU.code;
          uU && (nU.$feature_flag_reason = uU), (null == jU || null === (SU = jU.metadata) || void 0 === SU ? void 0 : SU.id) && (nU.$feature_flag_id = jU.metadata.id), Le(null == jU ? void 0 : jU.original_variant) && Le(null == jU ? void 0 : jU.original_enabled) || (nU.$feature_flag_original_response = Le(jU.original_variant) ? jU.original_enabled : jU.original_variant), (null == jU || null === (cU = jU.metadata) || void 0 === cU ? void 0 : cU.original_payload) && (nU.$feature_flag_original_payload = null == jU || null === (NU = jU.metadata) || void 0 === NU ? void 0 : NU.original_payload), eU.length && (nU.$feature_flag_error = eU.join(",")), this._captureFeatureFlagCalled(nU)
        }
        return nU ? {
          key: UU,
          enabled: !!FU,
          variant: "string" == typeof FU ? FU : void 0,
          payload: WO(OU)
        } : void 0
      }
      _captureFeatureFlagCalled(UU) {
        try {
          var jU;
          null === (jU = this._client) || void 0 === jU || jU.capture("$feature_flag_called", UU)
        } catch (UU) {
          this._logger.error("Failed to capture feature flag call", UU)
        }
      }
      getRemoteConfigPayload(UU, jU) {
        this._getRemoteConfigPayload(UU, jU)
      }
      _getRemoteConfigPayload(UU, jU) {
        var eU = this;
        return Ce((function*() {
          const nU = eU._client;
          if (!nU) return;
          const FU = {
              distinct_id: nU.distinctId,
              token: nU.projectToken,
              person_properties: {
                $lib: nU.library.name,
                $lib_version: nU.library.version
              }
            },
            OU = eU._getValidEvaluationEnvironments();
          OU.length && (FU.evaluation_contexts = OU);
          const pU = eU._getValidFlagKeys();
          let KU;
          Le(pU) || (FU.flag_keys = pU);
          try {
            var TU;
            const jU = null === (TU = (yield nU.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: FU,
              compression: eU._config.compression,
              sentAt: "body",
              timeoutMs: eU._config.requestTimeoutMs
            })).json) || void 0 === TU ? void 0 : TU.featureFlagPayloads;
            KU = (null == jU ? void 0 : jU[UU]) || void 0
          } catch (UU) {
            return void eU._logger.error("Remote config feature flag request failed", UU)
          }
          try {
            jU(KU)
          } catch (UU) {
            eU._logger.error("Remote config feature flag callback failed", UU)
          }
        }))()
      }
      isFeatureEnabled(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (jU.fresh && !this._flagsLoadedFromRemote) return jU.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + UU + iA), jU.defaultValue;
        const eU = this.getFeatureFlag(UU, jU);
        return Le(eU) ? jU.defaultValue : !!eU
      }
      addFeatureFlagsHandler(UU) {
        this.featureFlagEventHandlers.push(UU)
      }
      removeFeatureFlagsHandler(UU) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((jU => jU !== UU))
      }
      receivedFeatureFlags(UU, jU, eU) {
        this._receivedFeatureFlags(UU, jU, eU)
      }
      _receivedFeatureFlags(UU, jU, eU) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const nU = function(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            FU = arguments.length > 4 ? arguments[4] : void 0,
            OU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : VA;
          const pU = ((UU, jU) => {
              const eU = UU.flags;
              if (eU) {
                const jU = Object.fromEntries(Object.keys(eU).map((UU => {
                    var jU;
                    return [UU, null !== (jU = eU[UU].variant) && void 0 !== jU ? jU : eU[UU].enabled]
                  }))),
                  nU = Object.fromEntries(Object.keys(eU).filter((UU => eU[UU].enabled)).filter((UU => {
                    var jU;
                    return !Le(null === (jU = eU[UU].metadata) || void 0 === jU ? void 0 : jU.payload)
                  })).map((UU => {
                    var jU;
                    return [UU, null === (jU = eU[UU].metadata) || void 0 === jU ? void 0 : jU.payload]
                  })));
                return DF(DF({}, UU), {}, {
                  featureFlags: jU,
                  featureFlagPayloads: nU
                })
              }
              return UU.featureFlags && jU.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), UU
            })(UU, OU),
            wU = pU.flags,
            JU = pU.featureFlags,
            WU = pU.featureFlagPayloads;
          if (!JU) return;
          const aU = UU.requestId,
            zU = UU.evaluatedAt;
          if (te(JU)) {
            OU.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const UU = {};
            if (JU)
              for (let jU = 0; JU.length > jU; jU++) UU[JU[jU]] = !0;
            return {
              [KU]: JU,
              [lU]: UU,
              [AU]: !1
            }
          }
          let tU = JU,
            HU = WU,
            DU = wU;
          if (null == FU ? void 0 : FU.partialResponse) {
            const UU = Object.keys(tU),
              FU = HU || {};
            tU = DF(DF({}, jU), tU), HU = DF(DF({}, eU), FU), UU.forEach((UU => {
              UU in FU || null == HU || delete HU[UU]
            })), DU = DF(DF({}, nU), DU)
          } else if (UU.errorsWhileComputingFlags)
            if (wU) {
              const UU = new Set(Object.keys(wU).filter((UU => {
                var jU;
                return !(null === (jU = wU[UU]) || void 0 === jU ? void 0 : jU.failed)
              })));
              tU = DF(DF({}, jU), Object.fromEntries(Object.entries(tU).filter((jU => {
                let [eU] = jU;
                return UU.has(eU)
              }))));
              const FU = Object.fromEntries(Object.entries(HU || {}).filter((jU => {
                let [eU] = jU;
                return UU.has(eU)
              })));
              HU = DF(DF({}, eU), FU), UU.forEach((UU => {
                UU in FU || null == HU || delete HU[UU]
              })), DU = DF(DF({}, nU), Object.fromEntries(Object.entries(DU || {}).filter((jU => {
                let [eU] = jU;
                return UU.has(eU)
              }))))
            } else tU = DF(DF({}, jU), tU), HU = DF(DF({}, eU), HU), DU = DF(DF({}, nU), DU);
          return DF(DF({
            [KU]: Object.keys(kA(tU)),
            [lU]: tU || {},
            [fU]: HU || {},
            [TU]: DU || {},
            [AU]: !0 === UU.minimalFlagCalledEvents
          }, aU ? {
            [uU]: aU
          } : {}), zU ? {
            [qU]: zU
          } : {})
        }(UU, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), eU, this._logger);
        if (nU)
          if (!1 === (null == eU ? void 0 : eU.persist)) {
            const UU = !Le(this._client.kv.get(lU));
            this._bootstrapState = nU, UU || this._set(nU)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(nU, UU, !!(null == eU ? void 0 : eU.partialResponse)), this._set(nU);
        else jU && this._fallBackToPersistedFlags();
        jU || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(jU)
      }
      override(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: UU,
          suppressWarning: jU
        })
      }
      overrideFeatureFlags(UU) {
        this._overrideFeatureFlags(UU)
      }
      _overrideFeatureFlags(UU) {
        if (this._client) {
          if (!1 === UU) return this._remove([tU, HU]), this._fireFeatureFlagsCallbacks(), void yA.info("All overrides cleared");
          if (te(UU)) return this._set({
            [tU]: mA(UU)
          }), this._fireFeatureFlagsCallbacks(), void yA.info("Flag overrides set", {
            flags: UU
          });
          if (UU && "object" == typeof UU && ("flags" in UU || "payloads" in UU)) {
            var jU;
            const eU = UU;
            this._override_warning = Boolean(null !== (jU = eU.suppressWarning) && void 0 !== jU && jU);
            const nU = {},
              FU = eU.flags,
              OU = eU.payloads;
            return FU && (nU[tU] = te(FU) ? mA(FU) : FU), OU && (nU[HU] = OU), Object.keys(nU).length && this._set(nU), !1 === FU && !1 === OU ? this._remove([tU, HU]) : !1 === FU ? this._remove(tU) : !1 === OU && this._remove(HU), this._fireFeatureFlagsCallbacks(), !1 === FU ? yA.info("Flag overrides cleared") : FU && yA.info("Flag overrides set", {
              flags: FU
            }), void(!1 === OU ? yA.info("Payload overrides cleared") : OU && yA.info("Payload overrides set", {
              payloads: OU
            }))
          }
          if (UU && "object" == typeof UU) return this._set({
            [tU]: UU
          }), this._fireFeatureFlagsCallbacks(), void yA.info("Flag overrides set", {
            flags: UU
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: UU
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(UU) {
        if (this.addFeatureFlagsHandler(UU), this._hasLoadedFlags) {
          const {
            flags: jU,
            flagVariants: eU
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            UU(jU, eU)
          } catch (UU) {
            this._logger.error("Error while running feature flags callback", UU)
          }
        }
        return () => this.removeFeatureFlagsHandler(UU)
      }
      updateEarlyAccessFeatureEnrollment(UU, jU, eU) {
        var nU;
        const FU = (this._prop("$early_access_features") || []).find((jU => jU.flagKey === UU)),
          OU = {
            [`$feature_enrollment/${UU}`]: jU
          },
          pU = {
            $feature_flag: UU,
            $feature_enrollment: jU,
            $set: OU
          };
        FU && (pU.$early_access_feature_name = FU.name), eU && (pU.$feature_enrollment_stage = eU);
        const TU = DF(DF({}, this.getFlagVariants()), {}, {
          [UU]: jU
        });
        null === (nU = this._crossTabPersistence) || void 0 === nU || nU.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [UU],
          $enabled_feature_flags: [UU],
          $stored_person_properties: Object.keys(OU)
        }), this._set({
          [KU]: Object.keys(kA(TU)),
          [lU]: TU,
          [WU]: DF(DF({}, this._prop("$stored_person_properties") || {}), OU)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var wU;
          null === (wU = this._client) || void 0 === wU || wU.capture("$feature_enrollment_update", pU)
        } catch (UU) {
          this._logger.error("Failed to capture early access feature enrollment", UU)
        }
      }
      getEarlyAccessFeatures(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eU = arguments.length > 2 ? arguments[2] : void 0;
        const nU = this._prop(pU);
        !nU || jU ? this._getEarlyAccessFeatures(UU, eU) : UU(nU)
      }
      _getEarlyAccessFeatures(UU, jU) {
        var eU = this;
        return Ce((function*() {
          const nU = eU._client;
          if (!nU) return;
          const FU = jU ? `&${jU.map((UU=>`stage=${UU}`)).join("&")}` : "";
          let OU;
          try {
            const UU = yield nU.sendRequest(`/api/early_access_features/?token=${nU.projectToken}${FU}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!UU.json) return;
            OU = UU.json.earlyAccessFeatures, eU._set({
              [pU]: OU
            })
          } catch (UU) {
            return void eU._logger.error("Early access feature request failed", UU)
          }
          try {
            UU(OU)
          } catch (UU) {
            eU._logger.error("Early access feature callback failed", UU)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const UU = this.getFlags(),
          jU = this.getFlagVariants();
        return {
          flags: UU.filter((UU => jU[UU])),
          flagVariants: Object.keys(jU).filter((UU => jU[UU])).reduce(((UU, eU) => (UU[eU] = jU[eU], UU)), {})
        }
      }
      _fireFeatureFlagsCallbacks(UU) {
        this._rebuildEventProperties();
        const {
          flags: jU,
          flagVariants: eU
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((nU => {
          try {
            nU(jU, eU, {
              errorsLoading: UU
            })
          } catch (UU) {
            this._logger.error("Error while running feature flags callback", UU)
          }
        }))
      }
      setPersonPropertiesForFlags(UU) {
        let jU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(UU, jU)
      }
      _setPersonPropertiesForFlags(UU) {
        let jU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const eU = this._prop("$stored_person_properties") || {},
          nU = (null == UU ? void 0 : UU.$set) || ((null == UU ? void 0 : UU.$set_once) ? {} : UU),
          FU = null == UU ? void 0 : UU.$set_once,
          OU = {};
        if (FU)
          for (const pU in FU)({}).hasOwnProperty.call(FU, pU) && (pU in eU || (OU[pU] = FU[pU]));
        this._set({
          [WU]: DF(DF(DF({}, eU), OU), nU)
        }), jU && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(UU) {
        let jU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const eU = DF({}, this._prop("$stored_person_properties") || {});
        UU.forEach((UU => {
          delete eU[UU]
        })), this._set({
          [WU]: eU
        }), jU && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(WU), UU && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(UU) {
        let jU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const eU = this._prop("$stored_group_properties") || {},
          nU = DF({}, eU);
        for (const FU of Object.keys(UU)) nU[FU] = DF(DF({}, eU[FU]), UU[FU]);
        this._set({
          [JU]: nU
        }), jU && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(UU) {
        if (UU) {
          const jU = this._prop("$stored_group_properties") || {};
          this._set({
            [JU]: DF(DF({}, jU), {}, {
              [UU]: {}
            })
          })
        } else this._remove(JU)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "ZU"), this._settleReloads(this._activeReloads, "ZU"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const bA = gp("[FeatureFlags]");
    var MA = class {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(UU, jU)
      }
      update(UU, jU) {
        this._snapshot = ((UU, jU) => {
          var eU, nU, FU, OU, pU, KU, TU, wU;
          return {
            bootstrap: {
              featureFlags: null !== (eU = null === (nU = UU.bootstrap) || void 0 === nU ? void 0 : nU.featureFlags) && void 0 !== eU ? eU : void 0,
              featureFlagPayloads: null !== (FU = null === (OU = UU.bootstrap) || void 0 === OU ? void 0 : OU.featureFlagPayloads) && void 0 !== FU ? FU : void 0
            },
            remoteRequestsDisabled: jU,
            featureFlagsDisabled: !!UU.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!UU.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!UU.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: UU.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (pU = UU.remote_config_refresh_interval_ms) && void 0 !== pU ? pU : 3e5,
            idleRefreshBackoff: Le(UU.remote_config_refresh_interval_ms),
            requestTimeoutMs: UU.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (KU = UU.feature_flag_request_max_retries) && void 0 !== KU ? KU : 1),
            compression: UU.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (TU = null !== (wU = UU.evaluation_contexts) && void 0 !== wU ? wU : UU.evaluation_environments) && void 0 !== TU ? TU : [],
            flagKeys: te(UU.flag_keys) ? UU.flag_keys : void 0
          }
        })(UU, jU), !UU.evaluation_environments || UU.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (bA.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), Le(UU.flag_keys) || te(UU.flag_keys) || bA.error("Invalid flag_keys found:", UU.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const xA = UU => Ge(UU) && ("RangeError" === UU.name && 0 === UU.message.indexOf("Maximum call stack size exceeded") || "InternalError" === UU.name && "too much recursion" === UU.message),
      vA = gp("[Error tracking]"),
      PA = "webkit-masked-url:",
      dA = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      Ul = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", PA],
      jl = ["__firefox__", "__gCrWeb"],
      el = "Refusing to render web experiment since the viewer is a likely bot",
      nl = {
        icontains: (UU, jU) => jU.toLowerCase().indexOf(UU.toLowerCase()) > -1,
        not_icontains: (UU, jU) => -1 === jU.toLowerCase().indexOf(UU.toLowerCase()),
        regex: (UU, jU) => Fu(jU, UU),
        not_regex: (UU, jU) => !Fu(jU, UU),
        exact: (UU, jU) => jU === UU,
        is_not: (UU, jU) => jU !== UU
      },
      Fl = gp("[Conversations]"),
      Ol = "Conversations not available yet.";

    function pl(UU, jU) {
      var eU, nU, FU, OU, pU, KU, TU;
      const wU = null !== (eU = null == UU ? void 0 : UU.flushIntervalMs) && void 0 !== eU ? eU : 3e3,
        qU = null !== (nU = null == UU ? void 0 : UU.maxBufferSize) && void 0 !== nU ? nU : 100,
        uU = (null == jU ? void 0 : jU.consoleCapture) ? void 0 : null !== (FU = null == UU ? void 0 : UU.maxLogsPerInterval) && void 0 !== FU ? FU : 1e3,
        AU = Le(uU) ? Math.max(qU, 2048) : Math.max(qU, uU),
        lU = DF(DF({}, function() {
          let UU = "",
            jU = "";
          try {
            var eU;
            const nU = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              FU = null == nU || null === (eU = nU.navigator) || void 0 === eU ? void 0 : eU.userAgent;
            FU && ([UU, jU] = dn(FU))
          } catch (UU) {}
          return function(UU, jU) {
            const eU = function(UU) {
              if (UU) return {}.hasOwnProperty.call(Lp, UU) ? Lp[UU] : UU
            }(UU);
            return DF(DF({}, eU ? {
              "os.name": eU
            } : {}), jU ? {
              "os.version": jU
            } : {})
          }(UU, jU)
        }()), null == UU ? void 0 : UU.resourceAttributes);
      return {
        serviceName: null !== (OU = null !== (pU = null == lU ? void 0 : lU["service.name"]) && void 0 !== pU ? pU : null == UU ? void 0 : UU.serviceName) && void 0 !== OU ? OU : null == jU ? void 0 : jU.serviceNameDefault,
        serviceVersion: null !== (KU = null == lU ? void 0 : lU["service.version"]) && void 0 !== KU ? KU : null == UU ? void 0 : UU.serviceVersion,
        environment: null !== (TU = null == lU ? void 0 : lU["deployment.environment"]) && void 0 !== TU ? TU : null == UU ? void 0 : UU.environment,
        resourceAttributes: lU,
        beforeSend: null == UU ? void 0 : UU.beforeSend,
        flushIntervalMs: wU,
        maxBufferSize: qU,
        maxQueueSize: AU,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: wU,
        maxLogsPerInterval: uU,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const Kl = ["debug", "log", "warn", "error", "info"],
      Tl = UU => {
        for (; null == UU ? void 0 : UU.__rrweb_original__;) UU = UU.__rrweb_original__;
        return UU
      },
      wl = "console",
      ql = "__posthogHandledLogsRequestError",
      ul = (UU, jU) => {
        const eU = UU instanceof Error ? UU : new Error(jU);
        return eU[ql] = !0, eU
      },
      Al = UU => !!UU && "object" == typeof UU && !0 === UU[ql];
    var ll = class {
      get _coreLogger() {
        var UU = this;
        return DF(DF({}, this._logger), {}, {
          error: function() {
            for (var jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
            eU.some(Al) || UU._logger.error(...eU)
          }
        })
      }
      constructor(UU, jU) {
        var eU;
        this._configSource = UU, this._getSdkContext = jU, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = gp("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var UU, jU;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (UU = this._core) || void 0 === UU || UU.onReconnect(), null === (jU = this._consoleCore) || void 0 === jU || jU.onReconnect())
        }, this._isLogsEnabled = !!(null === (eU = UU.get()) || void 0 === eU ? void 0 : eU.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (nU) {
            this._window = void 0
          }
          this._window && (Pp(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(UU, jU, eU, nU) {
        this._listenForReconnect();
        const FU = pl(this._configSource.get(), eU);
        return [new Yp(this._createHost(UU, jU), FU, this._coreLogger, (() => this._getSdkContext()), (UU => UU()), void 0, nU), FU]
      }
      _getCore() {
        const UU = this._configSource.get();
        var jU;
        return this._core && this._resolvedFrom === UU || (null === (jU = this._core) || void 0 === jU || jU.reset(), this._resolvedFrom = UU, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (UU => {
          this._queue = UU
        }))), this._core
      }
      _getConsoleCore() {
        const UU = this._configSource.get();
        var jU;
        return this._consoleCore && this._consoleResolvedFrom === UU || (null === (jU = this._consoleCore) || void 0 === jU || jU.reset(), this._consoleResolvedFrom = UU, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (UU => {
          this._consoleQueue = UU
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, wl)), this._consoleCore
      }
      setup(UU) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = UU, this._logger = UU.logger.createLogger("[logs]"), SA(UU.kv.initialize(), (() => {
          this._disposed || this._finishSetup(UU)
        }))
      }
      _finishSetup(UU) {
        var jU;
        this._listenForReconnect(), (null === (jU = this._configSource.get()) || void 0 === jU ? void 0 : jU.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && UU.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let eU = !1;
        const nU = UU.onRemoteConfig((UU => {
          var jU;
          eU = UU.ok && !0 === (null === (jU = UU.config.logs) || void 0 === jU ? void 0 : jU.captureConsoleLogs), this.onRemoteConfig(UU)
        }));
        this._disposed ? nU.dispose() : (this._remoteConfigSubscription = nU, eU || this.loadIfEnabled())
      }
      dispose() {
        var UU, jU, eU, nU, FU, OU, pU;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (UU = this._remoteConfigSubscription) || void 0 === UU || UU.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (jU = this._window) || void 0 === jU || jU.removeEventListener("online", this._onReconnect), null === (eU = this._consoleLogsDispose) || void 0 === eU || eU.call(this), this._consoleLogsDispose = void 0, null === (nU = this._core) || void 0 === nU || nU.clearQueue(), null === (FU = this._consoleCore) || void 0 === FU || FU.clearQueue(), null === (OU = this._core) || void 0 === OU || OU.reset(), null === (pU = this._consoleCore) || void 0 === pU || pU.reset())
      }
      onRemoteConfig(UU) {
        var jU, eU;
        if (this._disposed) return;
        const nU = UU.ok ? null === (jU = UU.config.logs) || void 0 === jU ? void 0 : jU.captureConsoleLogs : void 0;
        Xe(nU) ? this._stopRecorderStartedByPersistedHint() : (null === (eU = this._client) || void 0 === eU || eU.kv.set(this._configSource.captureHintKey, !!nU), nU ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var UU, jU, eU, nU;
        this._stopConsoleRecorder(), null === (UU = this._core) || void 0 === UU || UU.clearQueue(), this._queue = [], null === (jU = this._core) || void 0 === jU || jU.reset(), null === (eU = this._consoleCore) || void 0 === eU || eU.clearQueue(), this._consoleQueue = [], null === (nU = this._consoleCore) || void 0 === nU || nU.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(UU) {
        !this._disposed && this._client && this._getCore().captureLog(UU)
      }
      captureConsoleLog(UU) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(UU)
      }
      captureBufferedConsoleLog(UU, jU, eU) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(UU, {
          context: jU,
          occurredAtMs: eU
        })
      }
      _onOptOut() {
        var UU;
        this._stopConsoleRecorder(), null === (UU = this._consoleCore) || void 0 === UU || UU.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var UU, jU = this;
        if (this._isRecordingConsole || !(null === (UU = this._window) || void 0 === UU ? void 0 : UU.console)) return;
        const eU = pl(this._configSource.get()).maxBufferSize;
        let nU = !0;
        this._consoleRecorderUnpatchers.push((() => {
          nU = !1
        }));
        for (const FU of Kl) {
          let OU;
          try {
            OU = Tl(this._window.console[FU])
          } catch (UU) {
            continue
          }
          OU && this._consoleRecorderUnpatchers.push(pA(this._window.console, FU, (UU => {
            const pU = function() {
              for (var OU = arguments.length, pU = new Array(OU), KU = 0; KU < OU; KU++) pU[KU] = arguments[KU];
              try {
                nU && jU._recordConsoleEntry(FU, pU, eU)
              } catch (FU) {}
              return UU.apply(jU._window.console, pU)
            };
            return pU.__rrweb_original__ = OU, pU
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(UU, jU, eU) {
        var nU;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== jU.length)
          if (null === (nU = this._client) || void 0 === nU ? void 0 : nU.canCapture) {
            if (eU > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: UU,
                  args: jU,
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
          for (const UU of this._consoleRecorderUnpatchers) UU();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const UU = this._consoleBuffer;
        return this._stopConsoleRecorder(), UU
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (UU, jU) => this.captureLog({
            body: UU,
            level: "trace",
            attributes: jU
          }),
          debug: (UU, jU) => this.captureLog({
            body: UU,
            level: "debug",
            attributes: jU
          }),
          info: (UU, jU) => this.captureLog({
            body: UU,
            level: "info",
            attributes: jU
          }),
          warn: (UU, jU) => this.captureLog({
            body: UU,
            level: "warn",
            attributes: jU
          }),
          error: (UU, jU) => this.captureLog({
            body: UU,
            level: "error",
            attributes: jU
          }),
          fatal: (UU, jU) => this.captureLog({
            body: UU,
            level: "fatal",
            attributes: jU
          })
        }), this._capture_logger
      }
      flushLogs(UU) {
        this._client && (UU ? this._flushViaTransport(UU) : (this._core && this._core.flush().catch((UU => this._logFlushError(UU))), this._consoleCore && this._consoleCore.flush().catch((UU => this._logFlushError(UU)))))
      }
      flush() {
        var UU = this;
        return Ce((function*() {
          var jU, eU;
          const nU = null === (jU = UU._core) || void 0 === jU ? void 0 : jU.flush().catch((jU => UU._logFlushError(jU))),
            FU = null === (eU = UU._consoleCore) || void 0 === eU ? void 0 : eU.flush().catch((jU => UU._logFlushError(jU)));
          yield nU, yield FU
        }))()
      }
      _logFlushError(UU) {
        Al(UU) || this._logger.error("PostHog logs flush failed:", UU)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const UU = this._getConsoleLoader();
        if (UU) {
          this._isLoading = !0;
          try {
            UU(((UU, jU) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (UU || !jU) this._logger.error("Could not load logs script", UU), this._stopConsoleRecorder();
                else {
                  const UU = this._takeConsoleBuffer();
                  this._consoleLogsDispose = jU.initialize(this._client), this._isLoaded = !0, UU.length > 0 && jU.replay(this._client, UU)
                }
            }))
          } catch (UU) {
            throw this._isLoading = !1, UU
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(UU, jU) {
        const eU = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !eU.canCapture
          },
          getPersistedProperty: jU => jU === Te.LogsQueue ? UU() : void 0,
          setPersistedProperty(UU, eU) {
            UU === Te.LogsQueue && jU(null != eU ? eU : [])
          },
          _sendLogsBatch: UU => this._sendLogsBatch(UU),
          getLibraryId: () => eU.library.name,
          getLibraryVersion: () => eU.library.version
        }
      }
      _sendLogsBatch(UU) {
        return new Promise((jU => {
          if (VT(this._consecutiveStatusZeroFailures, 3)) return void jU({
            kind: "fatal",
            error: ul(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let eU = !1;
          const nU = UU => {
              eU || (eU = !0, clearTimeout(FU), jU(UU))
            },
            FU = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), nU({
                kind: "retry-later",
                error: ul(void 0, "logs request timed out")
              })
            }), 9e4),
            OU = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: UU,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((UU => {
            var jU;
            const eU = UU.statusCode;
            this._trackEndpointReachability(eU, OU), eU >= 200 && 300 > eU ? nU({
              kind: "ok"
            }) : 413 === eU ? nU({
              kind: "too-large"
            }) : 0 !== eU && 408 !== eU && 429 !== eU && 500 > eU ? nU({
              kind: "fatal",
              error: new Error(`logs request failed with status ${eU}`)
            }) : 0 === eU ? (UU.error || this._logger.warn("Logs request failed before receiving an HTTP response"), nU({
              kind: "retry-later",
              error: ul(UU.error, "logs request failed before receiving an HTTP response")
            })) : nU({
              kind: "retry-later",
              error: null !== (jU = UU.error) && void 0 !== jU ? jU : new Error(`logs request failed with status ${eU}`)
            })
          }), (UU => {
            nU({
              kind: "retry-later",
              error: UU
            })
          }))
        }))
      }
      _trackEndpointReachability(UU, jU) {
        (0 !== UU || jU) && (this._consecutiveStatusZeroFailures = yT(UU, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(UU) {
        this._queue.length > 0 && this._drainQueueViaTransport(UU, this._queue, this._resolvedConfig, this._client.library.name, (UU => {
          this._queue = UU
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(UU, this._consoleQueue, this._consoleResolvedConfig, wl, (UU => {
          this._consoleQueue = UU
        }))
      }
      _drainQueueViaTransport(UU, jU, eU, nU, FU) {
        if (0 === jU.length) return;
        const OU = jU.map((UU => UU.record));
        FU([]);
        const pU = Ep(OU, op(eU, this._client.library.name, this._client.library.version), nU, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: pU,
          compression: "best-available",
          transport: UU,
          timeoutMs: 6e4
        }).catch((UU => this._logFlushError(UU)))
      }
    };
    const Jl = gp("[NetworkMetrics]"),
      Wl = () => {
        var UU;
        return (null == xj || null === (UU = xj.performance) || void 0 === UU ? void 0 : UU.now) ? xj.performance.now() : Date.now()
      },
      al = {
        "http:": 80,
        "https:": 443
      },
      zl = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      fl = (UU, jU) => {
        var eU;
        const nU = String(jU);
        return {
          method: String(UU).toUpperCase(),
          url: (null === (eU = gT(nU)) || void 0 === eU ? void 0 : eU.href) || nU
        }
      },
      tl = function(UU, jU, eU, nU, FU, OU) {
        let pU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var KU, TU;
          const wU = FU();
          if (!wU) return;
          const qU = eU || void 0,
            uU = Wl() - nU,
            AU = gT(jU.url);
          if (AU && "http:" !== AU.protocol && "https:" !== AU.protocol) return;
          const lU = {
              url: (null == AU ? void 0 : AU.href) || jU.url,
              method: jU.method
            },
            JU = He(wU.name) ? wU.name(lU) : Se(wU.name) ? wU.name : "http.client.request.duration";
          if (!JU) return;
          const WU = pU && !qU ? void 0 : ((UU, jU) => UU ? 400 > UU ? void 0 : String(UU) : (null == jU ? void 0 : jU.name) || "_OTHER")(qU, OU),
            aU = DF(DF(DF(DF(DF({}, (UU => {
              const jU = zl.has(UU) ? UU : "_OTHER";
              return DF({
                "http.request.method": jU
              }, "_OTHER" === jU && UU !== jU ? {
                "http.request.method_original": UU
              } : {})
            })(lU.method)), AU ? (UU => {
              return {
                "server.address": UU.hostname.startsWith("[") && UU.hostname.endsWith("]") ? UU.hostname.slice(1, -1) : UU.hostname,
                "server.port": Number(UU.port) || al[UU.protocol],
                "url.scheme": UU.protocol.slice(0, -1),
                "url.template": (jU = UU.pathname, jU.split("/").map((UU => (UU => /^\d+$/.test(UU) || UU.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(UU))(UU) ? ":id" : UU)).join("/"))
              };
              var jU
            })(AU) : {}), qU ? {
              "http.response.status_code": qU
            } : {}), WU ? {
              "error.type": WU
            } : {}), null === (KU = wU.attributes) || void 0 === KU ? void 0 : KU.call(wU, lU, {
              status: qU,
              durationMs: uU
            }));
          null === (TU = UU.metrics) || void 0 === TU || TU.histogram(JU, uU, {
            unit: "ms",
            attributes: aU
          })
        } catch (UU) {
          Jl.error("Failed to record network metric", UU)
        }
      },
      Hl = () => {},
      Dl = (UU, jU) => He(null == xj ? void 0 : xj.fetch) ? pA(xj, "fetch", (eU => function() {
        for (var nU = arguments.length, FU = new Array(nU), OU = 0; OU < nU; OU++) FU[OU] = arguments[OU];
        const pU = Wl(),
          KU = eU.apply(this, FU);
        if (!jU()) return KU;
        try {
          var TU, wU, qU;
          const [eU, nU] = FU, OU = fl(null !== (TU = null !== (wU = null == nU ? void 0 : nU.method) && void 0 !== wU ? wU : null == eU ? void 0 : eU.method) && void 0 !== TU ? TU : "GET", null !== (qU = null == eU ? void 0 : eU.url) && void 0 !== qU ? qU : eU);
          return KU.then((eU => (tl(UU, OU, null == eU ? void 0 : eU.status, pU, jU, void 0, !0), eU)), (eU => {
            throw tl(UU, OU, void 0, pU, jU, eU), eU
          }))
        } catch (UU) {
          return Jl.error("Failed to observe fetch", UU), KU
        }
      })) : Hl,
      Rl = (UU, jU) => {
        var eU;
        const nU = null == xj || null === (eU = xj.XMLHttpRequest) || void 0 === eU ? void 0 : eU.prototype;
        if (!nU) return Hl;
        const FU = new WeakMap,
          OU = pA(nU, "open", (UU => function() {
            for (var jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
            try {
              (() => Rq.has(this))() || FU.set(this, fl(eU[0], eU[1]))
            } catch (UU) {
              Jl.error("Failed to observe XHR open", UU)
            }
            return UU.apply(this, eU)
          })),
          pU = pA(nU, "send", (eU => function() {
            let nU;
            try {
              const eU = FU.get(this);
              if (eU && jU()) {
                const FU = Wl();
                nU = () => {
                  this.removeEventListener("loadend", nU), tl(UU, eU, this.status, FU, jU)
                }, Pp(this, "loadend", nU)
              }
            } catch (UU) {
              Jl.error("Failed to observe XHR send", UU)
            }
            try {
              for (var OU = arguments.length, pU = new Array(OU), KU = 0; KU < OU; KU++) pU[KU] = arguments[KU];
              return eU.apply(this, pU)
            } catch (UU) {
              throw nU && this.removeEventListener("loadend", nU), UU
            }
          }));
        return () => {
          OU(), pU()
        }
      },
      Ll = new WeakMap,
      Sl = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      cl = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function Nl(UU) {
      if (UU) return !0 === UU ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== UU.intent,
        model: !1 !== UU.model
      }
    }

    function Xl(UU, jU) {
      return {}.hasOwnProperty.call(UU, jU)
    }

    function ol(UU, jU) {
      const eU = Object.create(UU);
      return jU && Object.defineProperty(eU, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: jU
      }), eU
    }

    function El(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!Se(UU)) return;
      const nU = UU.trim();
      return nU ? (eU ? function(UU, jU) {
        return function(UU) {
          return UU.length >= 10240 && (BO.test(UU) || function(UU) {
            const jU = YO.exec(UU);
            if (!jU) return !1;
            let eU;
            try {
              eU = decodeURIComponent(UU.slice(jU[0].length))
            } catch (UU) {
              return !1
            }
            return IO.test(eU.replace(/[\r\n]/g, ""))
          }(UU) || rO.test(UU) && ZO.test(UU))
        }(UU) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(UU, jU, eU) {
          const nU = 4 * eU.maxStringLength;
          if (UU.length > nU) {
            const FU = jU(UU.slice(0, function(UU, jU) {
              let eU = jU;
              for (; eU > 0 && !yO.test(UU[eU - 1]);) eU--;
              return eU
            }(UU, nU)));
            if (FU.length >= 2 * eU.maxStringLength) return FU + eU.truncationSuffix
          }
          return jU(UU)
        }(UU, (UU => function(UU) {
          return qp(UU, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(UU) {
          let jU = UU.replace(sO, " ");
          return jU = jU.replace(bO, EO), jU = jU.replace(MO, EO), jU = jU.replace(xO, `$1${EO}`), jU = jU.replace(PO, Jp), jU = jU.replace(vO, EO), jU = jU.replace(Up, `$1${EO}`), jU = jU.replace(jp, `$1${EO}`), jU
        }(Ap(UU)))), jU)
      }(nU, cl) : nU).slice(0, jU) : void 0
    }

    function Bl(UU) {
      try {
        return De(UU) && !0 === UU.isError
      } catch (UU) {
        return !1
      }
    }
    const Zl = {
        featureFlags: class extends sA {
          constructor(UU) {
            const jU = new MA(UU.config, UU._shouldDisableFlags());
            super(jU), this.name = Ru, this._instance = UU, this._mutableConfigSource = jU
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(UU, jU) {
            this._mutableConfigSource.update(UU, jU), this._onConfigUpdated()
          }
        }
      },
      rl = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var UU;
            return !!(null === (UU = this._lazyLoadedSessionRecording) || void 0 === UU ? void 0 : UU.isStarted)
          }
          get status() {
            var UU, jU;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (UU = null === (jU = this._lazyLoadedSessionRecording) || void 0 === jU ? void 0 : jU.status) && void 0 !== UU ? UU : this._recordingStatus
          }
          constructor(UU) {
            if (this._instance = UU, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = lA, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var UU, jU;
                if (!(null == dj ? void 0 : dj.visibilityState) || "visible" === dj.visibilityState) return !0;
                const eU = null == xj || null === (UU = xj.performance) || void 0 === UU || null === (jU = UU.getEntriesByType) || void 0 === jU ? void 0 : jU.call(UU, "visibility-state");
                return !(null == eU ? void 0 : eU.length) || eU.some((UU => "visible" === UU.name))
              })(), this._onVisibilityChange = () => {
                var UU, jU;
                "visible" === (null == dj ? void 0 : dj.visibilityState) && (this._documentWasEverVisible = !0, null === (UU = this._lazyLoadedSessionRecording) || void 0 === UU || null === (jU = UU.setDocumentWasEverVisible) || void 0 === jU || jU.call(UU, !0))
              }, !this._instance.sessionManager) throw WA.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == dj ? void 0 : dj.addEventListener) && Pp(dj, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: UU = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var jU;
            this._sessionRecordingDisposed = !0, null == dj || null === (jU = dj.removeEventListener) || void 0 === jU || jU.call(dj, "visibilitychange", this._onVisibilityChange), UU ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var UU;
            const jU = !!(null === (UU = this._instance.get_property("$session_recording_remote_config")) || void 0 === UU ? void 0 : UU.enabled),
              eU = !this._config.disable_session_recording,
              nU = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return xj && jU && eU && !nU
          }
          startIfEnabledOrStop(UU) {
            var jU;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (jU = this._lazyLoadedSessionRecording) || void 0 === jU ? void 0 : jU.isStarted)) return;
            const eU = !Le(Object.assign) && !Le(Array.from);
            this._isRecordingEnabled && eU ? (this._lazyLoadAndStart(UU), WA.info("starting")) : (this._recordingStatus = lA, this.stopRecording())
          }
          _lazyLoadAndStart(UU) {
            var jU, eU;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = JA), (null == Ke || null === (jU = Ke.__PosthogExtensions__) || void 0 === jU || null === (jU = jU.rrweb) || void 0 === jU ? void 0 : jU.record) && (null === (eU = Ke.__PosthogExtensions__) || void 0 === eU ? void 0 : eU.initSessionRecording)) this._onScriptLoaded(UU);
              else {
                var nU, FU;
                const jU = this._instance.sessionManager;
                null === (nU = Ke.__PosthogExtensions__) || void 0 === nU || null === (FU = nU.loadExternalDependency) || void 0 === FU || FU.call(nU, this._instance, this._scriptName, (eU => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === jU) return eU ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), WA.error("could not load recorder", eU)) : void this._onScriptLoaded(UU);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var UU, jU;
            null === (UU = this._persistFlagsOnSessionListener) || void 0 === UU || UU.call(this), this._persistFlagsOnSessionListener = void 0, null === (jU = this._lazyLoadedSessionRecording) || void 0 === jU || jU.stop()
          }
          _discardRecording() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var jU, eU;
            null === (jU = this._persistFlagsOnSessionListener) || void 0 === jU || jU.call(this), this._persistFlagsOnSessionListener = void 0, null === (eU = this._lazyLoadedSessionRecording) || void 0 === eU || eU.discard({
              discardProducerEvents: UU
            })
          }
          _resetSampling() {
            var UU, jU;
            null === (UU = this._persistence) || void 0 === UU || UU.unregister("$session_is_sampled"), null === (jU = this._persistence) || void 0 === jU || jU.unregister("$replay_sample_rate")
          }
          _validateSampleRate(UU, jU) {
            if (Xe(UU)) return null;
            const eU = oe(UU) ? UU : parseFloat(UU);
            return "number" != typeof(nU = eU) || !Number.isFinite(nU) || 0 > nU || nU > 1 ? (WA.warn(`${jU} must be between 0 and 1. Ignoring invalid value:`, UU), null) : eU;
            var nU
          }
          _persistRemoteConfig(UU) {
            if (this._persistence) {
              var jU, eU;
              const nU = this._persistence,
                FU = () => {
                  var jU;
                  const eU = !1 === UU.sessionRecording ? void 0 : UU.sessionRecording,
                    FU = this._validateSampleRate(null === (jU = this._config.session_recording) || void 0 === jU ? void 0 : jU.sampleRate, "session_recording.sampleRate"),
                    OU = this._validateSampleRate(null == eU ? void 0 : eU.sampleRate, "remote config sampleRate"),
                    pU = null != FU ? FU : OU;
                  Xe(pU) && this._resetSampling();
                  const KU = null == eU ? void 0 : eU.minimumDurationMilliseconds;
                  nU.register({
                    [mU]: DF(DF({
                      cache_timestamp: Date.now(),
                      enabled: !!eU
                    }, eU), {}, {
                      networkPayloadCapture: DF({
                        capturePerformance: UU.capturePerformance
                      }, null == eU ? void 0 : eU.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == eU ? void 0 : eU.recordCanvas,
                        fps: null == eU ? void 0 : eU.canvasFps,
                        quality: null == eU ? void 0 : eU.canvasQuality
                      },
                      sampleRate: pU,
                      minimumDurationMilliseconds: Le(KU) ? null : KU,
                      endpoint: null == eU ? void 0 : eU.endpoint,
                      triggerMatchType: null == eU ? void 0 : eU.triggerMatchType,
                      masking: null == eU ? void 0 : eU.masking,
                      urlTriggers: null == eU ? void 0 : eU.urlTriggers,
                      version: null == eU ? void 0 : eU.version,
                      triggerGroups: null == eU ? void 0 : eU.triggerGroups
                    })
                  })
                };
              FU(), null === (jU = this._persistFlagsOnSessionListener) || void 0 === jU || jU.call(this), this._persistFlagsOnSessionListener = null === (eU = this._instance.sessionManager) || void 0 === eU ? void 0 : eU.onSessionId(FU)
            }
          }
          onRemoteConfig(UU) {
            const jU = UU.ok ? UU.config : void 0;
            return jU && "sessionRecording" in jU ? !1 === jU.sessionRecording ? (this._persistRemoteConfig(jU), void this._discardRecording()) : (this._persistRemoteConfig(jU), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [Bj]: !0
            }), WA.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(UU) {
            let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var eU;
            (null === (eU = this._lazyLoadedSessionRecording) || void 0 === eU ? void 0 : eU.log) ? this._lazyLoadedSessionRecording.log(UU, jU): WA.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var UU, jU;
            const eU = null === (UU = this._instance) || void 0 === UU || null === (UU = UU.persistence) || void 0 === UU ? void 0 : UU.get_property(mU);
            return (null == eU || null === (jU = eU.scriptConfig) || void 0 === jU ? void 0 : jU.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const UU = this._instance.get_property(mU);
            if (!UU) return !1;
            let jU;
            try {
              jU = "object" == typeof UU ? UU : JSON.parse(UU)
            } catch (UU) {
              return WA.warn("persisted remote config for session recording is invalid and will be ignored", UU), !1
            }
            return !Xe(jU.cache_timestamp) && 36e5 >= Date.now() - jU.cache_timestamp
          }
          _onScriptLoaded(UU) {
            var jU, eU, nU;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (jU = Ke.__PosthogExtensions__) || void 0 === jU ? void 0 : jU.initSessionRecording)) return WA.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [Ej]: !0
              });
              var FU;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (FU = Ke.__PosthogExtensions__) || void 0 === FU ? void 0 : FU.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", WA.info("persisted remote config is stale, requesting fresh config before starting"), void new Qw(this._instance).load()
              }
              this._recordingStatus = JA, null === (eU = (nU = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === eU || eU.call(nU, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(UU)
            } else this._recordingStatus = lA
          }
          onRRwebEmit(UU) {
            var jU, eU;
            null === (jU = this._lazyLoadedSessionRecording) || void 0 === jU || null === (eU = jU.onRRwebEmit) || void 0 === eU || eU.call(jU, UU)
          }
          overrideLinkedFlag() {
            var UU, jU;
            this._lazyLoadedSessionRecording || null === (jU = this._persistence) || void 0 === jU || jU.register({
              $replay_override_linked_flag: !0
            }), null === (UU = this._lazyLoadedSessionRecording) || void 0 === UU || UU.overrideLinkedFlag()
          }
          overrideSampling() {
            var UU, jU;
            this._lazyLoadedSessionRecording || null === (jU = this._persistence) || void 0 === jU || jU.register({
              $replay_override_sampling: !0
            }), null === (UU = this._lazyLoadedSessionRecording) || void 0 === UU || UU.overrideSampling()
          }
          overrideTrigger(UU) {
            var jU, eU;
            this._lazyLoadedSessionRecording || null === (eU = this._persistence) || void 0 === eU || eU.register({
              ["url" === UU ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (jU = this._lazyLoadedSessionRecording) || void 0 === jU || jU.overrideTrigger(UU)
          }
          get sdkDebugProperties() {
            var UU;
            const jU = {};
            for (const nU of aA) {
              var eU;
              const UU = null === (eU = this._instance.sessionPersistence) || void 0 === eU ? void 0 : eU.get_property(nU);
              Le(UU) || (jU[nU] = UU)
            }
            return DF(DF({}, jU), (null === (UU = this._lazyLoadedSessionRecording) || void 0 === UU ? void 0 : UU.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(UU, jU) {
            var eU;
            return !!(null === (eU = this._lazyLoadedSessionRecording) || void 0 === eU ? void 0 : eU.tryAddCustomEvent(UU, jU))
          }
          flushBeforeIdentityReset() {
            var UU, jU;
            null === (UU = this._lazyLoadedSessionRecording) || void 0 === UU || null === (jU = UU.flushBeforeIdentityReset) || void 0 === jU || jU.call(UU)
          }
        }
      },
      Yl = {
        autocapture: class extends jA {
          constructor(UU) {
            super(new eA(UU)), this.instance = UU
          }
        },
        historyAutocapture: class {
          constructor(UU) {
            this._isFlushingPageview = !1, this._instance = UU, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const UU = this._getCaptureOptions();
            return !!(UU.path || UU.search || this._shouldCaptureHashChanges(UU))
          }
          startIfEnabled() {
            this.isEnabled && (ip.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, ip.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            xj && xj.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(UU) {
            var jU;
            if (!xj || (null === (jU = xj.history[UU]) || void 0 === jU ? void 0 : jU.__posthog_wrapped__)) return;
            const eU = this;
            pA(xj.history, UU, (jU => function(nU, FU, OU) {
              var pU;
              eU._isUrlChanging(OU) && eU._flushPendingPageview(), jU.call(this, nU, FU, OU), eU._capturePageview(UU, !eU._isFlushingPageview && "popstate" !== (null == xj || null === (pU = xj.event) || void 0 === pU ? void 0 : pU.type))
            }))
          }
          _getCurrentLocation() {
            const UU = null == xj ? void 0 : xj.location;
            if (null == UU ? void 0 : UU.pathname) return {
              pathname: UU.pathname,
              search: UU.search,
              hash: UU.hash
            }
          }
          _getCaptureOptions() {
            const UU = this._instance.config.capture_pageview;
            return "history_change" === UU ? {
              path: !0
            } : De(UU) ? UU : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(UU) {
            const jU = this._getCaptureOptions(),
              eU = this._lastLocation;
            return !(!eU || !(jU.path && UU.pathname !== eU.pathname || jU.search && UU.search !== eU.search || this._shouldCaptureHashChanges(jU) && UU.hash !== eU.hash))
          }
          _capturePageview(UU) {
            let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              jU || this._flushPendingPageview();
              const eU = this._getCurrentLocation();
              if (!eU) return;
              if (this._hasLocationChanged(eU)) {
                const eU = () => this._instance.capture(kj, {
                  navigation_type: UU
                });
                jU ? (this._pendingPageview = eU, Promise.resolve().then((() => this._flushPendingPageview()))) : eU()
              }
              this._lastLocation = eU
            } catch (jU) {
              ip.error(`Error capturing ${UU} pageview`, jU)
            }
          }
          _isUrlChanging(UU) {
            var jU, eU;
            return !(Xe(UU) || !xj) && (null === (jU = gT(String(UU))) || void 0 === jU ? void 0 : jU.href) !== (null === (eU = xj.location) || void 0 === eU ? void 0 : eU.href)
          }
          _flushPendingPageview() {
            const UU = this._pendingPageview;
            if (UU) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                UU()
              } catch (UU) {
                ip.error("Error capturing deferred pageview", UU)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const UU = () => {
              this._capturePageview("popstate")
            };
            Pp(xj, "popstate", UU), this._popstateListener = () => {
              xj && xj.removeEventListener("popstate", UU)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const UU = () => {
              this._capturePageview("hashchange")
            };
            Pp(xj, "hashchange", UU), this._hashchangeListener = () => {
              xj && xj.removeEventListener("hashchange", UU)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(UU) {
            var jU;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = UU, this._enabledServerSide = !!(null === (jU = this.instance.persistence) || void 0 === jU ? void 0 : jU.props[IU]), this.rageclicks = new xu(UU.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let UU = 5e3;
            return De(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (UU = this._config.capture_heatmaps.flush_interval_milliseconds), UU
          }
          get isEnabled() {
            return Xe(this._config.capture_heatmaps) ? Xe(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              zA.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var UU;
              clearInterval(null !== (UU = this._flushInterval) && void 0 !== UU ? UU : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(UU) {
            if (!UU.ok) return;
            const jU = UU.config;
            if (!("heatmaps" in jU)) return;
            const eU = !!jU.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [IU]: eU
            }), this._enabledServerSide = eU, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const UU = this._buffer;
            return this._buffer = void 0, UU
          }
          _onDeadClick(UU) {
            fA(UU.originalEvent) && this._onClick(UU.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == dj ? void 0 : dj.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            xj && dj && (this._flushHandler = this._flush.bind(this), Pp(xj, mj, this._flushHandler), this._onClickHandler = UU => this._onClick(UU || (null == xj ? void 0 : xj.event)), Pp(dj, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = UU => this._onMouseMove(UU || (null == xj ? void 0 : xj.event)), Pp(dj, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new ST(this.instance, RT, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), Pp(dj, DU, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var UU;
            xj && dj && (this._flushHandler && xj.removeEventListener(mj, this._flushHandler), this._onClickHandler && dj.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && dj.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && dj.removeEventListener(DU, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (UU = this._deadClicksCapture) || void 0 === UU || UU.stop(), this._initialized = !1)
          }
          _getProperties(UU, jU) {
            const eU = this.instance.scrollManager.scrollY(),
              nU = this.instance.scrollManager.scrollX(),
              FU = this.instance.scrollManager.scrollElement(),
              OU = function(UU, jU, eU) {
                let nU = UU;
                for (; nU && ZK(nU) && !rK(nU, "body");) {
                  if (nU === eU) return !1;
                  let KU;
                  try {
                    var FU, OU, pU;
                    KU = null === (FU = null !== (OU = null === (pU = nU.ownerDocument) || void 0 === pU ? void 0 : pU.defaultView) && void 0 !== OU ? OU : xj) || void 0 === FU ? void 0 : FU.getComputedStyle(nU).position
                  } catch (UU) {
                    return !1
                  }
                  if (Ae(jU, KU)) return !0;
                  nU = kK(nU)
                }
                return !1
              }(gK(UU), ["fixed", "sticky"], FU);
            return {
              x: UU.clientX + (OU ? 0 : nU),
              y: UU.clientY + (OU ? 0 : eU),
              target_fixed: OU,
              type: jU
            }
          }
          _onClick(UU) {
            let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var eU;
            if (BK(UU.target) || !fA(UU)) return;
            const nU = this._getProperties(UU, jU);
            (null === (eU = this.rageclicks) || void 0 === eU ? void 0 : eU.isRageClick(UU.clientX, UU.clientY, (new Date).getTime())) && FT(gK(UU), this.instance.config.rageclick) && this._capture(DF(DF({}, nU), {}, {
              type: "rageclick"
            })), this._capture(nU)
          }
          _onMouseMove(UU) {
            !BK(UU.target) && fA(UU) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(UU, "mousemove"))
            }), 500))
          }
          _capture(UU) {
            if (!xj) return;
            const jU = this._config.disable_capture_url_hashes ? lF(xj.location.href) : xj.location.href,
              eU = this._config.custom_personal_data_properties,
              nU = this._config.mask_personal_data_properties ? [...kT, ...eU || []] : [],
              FU = CT(jU, nU, bT);
            this._buffer = this._buffer || {}, this._buffer[FU] || (this._buffer[FU] = []), this._buffer[FU].push(UU)
          }
          _flush() {
            this._buffer && !Re(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: ST,
        webVitalsAutocapture: class {
          constructor(UU) {
            var jU;
            this._instance = UU, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", DF({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((UU, jU) => DF(DF({}, UU), {}, {
                [`$web_vitals_${jU.name}_event`]: DF({}, jU),
                [`$web_vitals_${jU.name}_value`]: jU.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = UU => {
              var jU;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, Xe(null == UU ? void 0 : UU.name) || Xe(null == UU ? void 0 : UU.value)) return void TA.error("Invalid metric received", UU);
              const eU = "string" == typeof UU.navigationURL ? UU.navigationURL : void 0,
                nU = this._maskedURL(eU);
              if (Le(nU)) return;
              const FU = oe(UU.navigationId) || "string" == typeof UU.navigationId ? `navigation:${UU.navigationId}` : `url:${nU}`;
              if (this._maxAllowedValue && UU.value >= this._maxAllowedValue) return void TA.error("Ignoring metric with value >= " + this._maxAllowedValue, UU);
              this._buffer.navigationKey !== FU && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), Le(this._buffer.navigationKey) && (this._buffer.navigationKey = FU, this._buffer.url = nU), this._buffer.firstMetricTimestamp = Le(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const OU = null === (jU = this._instance.sessionManager) || void 0 === jU ? void 0 : jU.checkAndGetSessionAndWindowId(!0),
                pU = DF(DF(DF({}, UU), eU ? {
                  navigationURL: nU
                } : {}), {}, {
                  $current_url: nU,
                  timestamp: Date.now()
                });
              if (delete pU.entries, De(UU.attribution) && this.attributionMetrics.indexOf(UU.name) > -1) {
                const jU = {};
                for (const eU of AA) {
                  const nU = "url" === eU && "string" == typeof UU.attribution[eU] ? this._maskedURL(UU.attribution[eU]) : UU.attribution[eU];
                  Le(nU) || (jU[eU] = nU)
                }
                pU.attribution = jU
              } else delete pU.attribution;
              Le(OU) || (pU.$session_id = OU.sessionId, pU.$window_id = OU.windowId), this._buffer.metrics.push(pU), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let UU, jU, eU, nU, FU = !1;
              const OU = Ke.__PosthogExtensions__,
                pU = null == OU ? void 0 : OU.postHogWebVitalsCallbacksByFlavor,
                KU = (null == pU ? void 0 : pU[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && Le(pU) ? null == OU ? void 0 : OU.postHogWebVitalsCallbacks : void 0);
              if (!Le(KU)) {
                const OU = KU.withoutAttribution,
                  pU = this.attributionMetrics;
                FU = !Le(OU), UU = pU.indexOf("LCP") > -1 ? KU.onLCP : (null == OU ? void 0 : OU.onLCP) || KU.onLCP, jU = pU.indexOf("CLS") > -1 ? KU.onCLS : (null == OU ? void 0 : OU.onCLS) || KU.onCLS, eU = pU.indexOf("FCP") > -1 ? KU.onFCP : (null == OU ? void 0 : OU.onFCP) || KU.onFCP, nU = pU.indexOf("INP") > -1 ? KU.onINP : (null == OU ? void 0 : OU.onINP) || KU.onINP
              }
              if (!(UU && jU && eU && nU)) return void TA.error("web vitals callbacks not loaded - not starting");
              const TU = {
                  reportSoftNavs: this.useSoftNavs
                },
                wU = FU && this.attributionMetrics.indexOf("INP") > -1 ? DF(DF({}, TU), {}, {
                  includeProcessedEventEntries: !1
                }) : TU;
              this.allowedMetrics.indexOf("LCP") > -1 && UU(this._addToBuffer.bind(this), TU), this.allowedMetrics.indexOf("CLS") > -1 && jU(this._addToBuffer.bind(this), TU), this.allowedMetrics.indexOf("FCP") > -1 && eU(this._addToBuffer.bind(this), TU), this.allowedMetrics.indexOf("INP") > -1 && nU(this._addToBuffer.bind(this), wU), this._initialized = !0
            }, this._enabledServerSide = !!(null === (jU = this._instance.persistence) || void 0 === jU ? void 0 : jU.props[yU]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var UU, jU;
            const eU = De(this._perfConfig) ? null === (UU = this._perfConfig) || void 0 === UU ? void 0 : UU.web_vitals_allowed_metrics : void 0;
            return Xe(eU) ? (null === (jU = this._instance.persistence) || void 0 === jU ? void 0 : jU.props.$web_vitals_allowed_metrics) || qA : eU
          }
          get flushToCaptureTimeoutMs() {
            return (De(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const UU = De(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return Be(UU) ? UU ? qA : [] : te(UU) ? UU : uA
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const UU = De(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != UU && UU
          }
          get _maxAllowedValue() {
            const UU = De(this._perfConfig) && oe(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : wA;
            return UU > 0 && 6e4 >= UU ? wA : UU
          }
          get isEnabled() {
            const UU = null == Ue ? void 0 : Ue.protocol;
            if ("http:" !== UU && "https:" !== UU) return TA.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const jU = De(this._perfConfig) ? this._perfConfig.web_vitals : Be(this._perfConfig) ? this._perfConfig : void 0;
            return Be(jU) ? jU : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (TA.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(UU) {
            if (!UU.ok) return;
            const jU = UU.config;
            if (!("capturePerformance" in jU)) return;
            const eU = De(jU.capturePerformance) && !!jU.capturePerformance.web_vitals,
              nU = De(jU.capturePerformance) ? jU.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [yU]: eU
            }), this._instance.persistence.register({
              [CU]: nU
            })), this._enabledServerSide = eU, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(UU) {
            var jU;
            const eU = Ke.__PosthogExtensions__,
              nU = this._callbackFlavor,
              FU = null == eU ? void 0 : eU.postHogWebVitalsCallbacksByFlavor;
            (null == FU ? void 0 : FU[nU]) || "web-vitals" === nU && Le(FU) && (null == eU ? void 0 : eU.postHogWebVitalsCallbacks) ? UU() : null == eU || null === (jU = eU.loadExternalDependency) || void 0 === jU || jU.call(eU, this._instance, nU, (jU => {
              jU ? TA.error("failed to load script", jU) : UU()
            }))
          }
          _maskedURL(UU) {
            const jU = UU || (null == xj ? void 0 : xj.location.href);
            if (!jU) return void TA.error("Could not determine current URL");
            const eU = this._instance.config.disable_capture_url_hashes ? lF(jU) : jU,
              nU = this._instance.config.custom_personal_data_properties,
              FU = this._instance.config.mask_personal_data_properties ? [...kT, ...nU || []] : [];
            return CT(eU, FU, bT)
          }
        }
      },
      Il = {
        exceptionObserver: class {
          constructor(UU) {
            var jU;
            this._startCapturing = () => {
              var UU;
              if (!xj || !this.isEnabled || !(null === (UU = Ke.__PosthogExtensions__) || void 0 === UU ? void 0 : UU.errorWrappingFunctions)) return;
              const jU = Ke.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                eU = Ke.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                nU = Ke.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = jU(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = eU(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = nU(this.captureException.bind(this)))
              } catch (UU) {
                nA.error("failed to start", UU), this._stopCapturing()
              }
            }, this._instance = UU, this._remoteEnabled = !!(null === (jU = this._instance.persistence) || void 0 === jU ? void 0 : jU.props[GU]), this._rateLimiter = new Me(DF(DF({}, function() {
              let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var jU, eU, nU, FU;
              return {
                refillRate: null !== (jU = null !== (eU = UU.exceptionRateLimiterRefillRate) && void 0 !== eU ? eU : UU.__exceptionRateLimiterRefillRate) && void 0 !== jU ? jU : 1,
                bucketSize: null !== (nU = null !== (FU = UU.exceptionRateLimiterBucketSize) && void 0 !== FU ? FU : UU.__exceptionRateLimiterBucketSize) && void 0 !== nU ? nU : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: nA
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const UU = this._instance.config.capture_exceptions;
            let jU = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return De(UU) ? jU = DF(DF({}, jU), UU) : (Le(UU) ? this._remoteEnabled : UU) && (jU = DF(DF({}, jU), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), jU
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (nA.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(UU) {
            var jU, eU, nU;
            (null === (jU = Ke.__PosthogExtensions__) || void 0 === jU ? void 0 : jU.errorWrappingFunctions) ? UU(): null === (eU = Ke.__PosthogExtensions__) || void 0 === eU || null === (nU = eU.loadExternalDependency) || void 0 === nU || nU.call(eU, this._instance, "exception-autocapture", (jU => {
              if (jU) return nA.error("failed to load script", jU);
              UU()
            }))
          }
          _stopCapturing() {
            var UU, jU, eU;
            null === (UU = this._unwrapOnError) || void 0 === UU || UU.call(this), this._unwrapOnError = void 0, null === (jU = this._unwrapUnhandledRejection) || void 0 === jU || jU.call(this), this._unwrapUnhandledRejection = void 0, null === (eU = this._unwrapConsoleError) || void 0 === eU || eU.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(UU) {
            if (!UU.ok) return;
            const jU = UU.config;
            "autocaptureExceptions" in jU && (this._remoteEnabled = !!jU.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [GU]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(UU) {
            try {
              var jU, eU, nU;
              const FU = null !== (jU = null == UU || null === (eU = UU.$exception_list) || void 0 === eU || null === (eU = eU[0]) || void 0 === eU ? void 0 : eU.type) && void 0 !== jU ? jU : "Exception";
              if (this._rateLimiter.consumeRateLimit(FU)) return void nA.info("Skipping exception capture because of client rate limiting.", {
                exception: FU
              });
              null === (nU = this._instance.exceptions) || void 0 === nU || nU.sendExceptionEvent(UU)
            } catch (UU) {}
          }
        },
        exceptions: class {
          constructor(UU) {
            var jU, eU;
            this._suppressionRules = [], this._errorPropertiesBuilder = new oF([new vF, new KO, new dF, new PF, new OO, new FO, new jO, new pO], function(UU) {
              for (var jU = arguments.length, eU = new Array(jU > 1 ? jU - 1 : 0), nU = 1; nU < jU; nU++) eU[nU - 1] = arguments[nU];
              return function(jU) {
                let nU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const FU = [],
                  OU = jU.split("\n"),
                  pU = Math.min(OU.length, nU + 1e3),
                  KU = [];
                for (let qU = nU; pU > qU; qU++) {
                  const jU = OU[qU];
                  if (jU.length > 1024) continue;
                  const nU = QF.test(jU) ? jU.replace(QF, "$1") : jU;
                  if (!nU.match(/\S*Error: /)) {
                    for (const jU of eU) {
                      const eU = jU(nU, UU);
                      if (eU) {
                        FU.push(eU);
                        const UU = mF(FU);
                        if (UU) {
                          for (let jU = KU.length - 1; jU >= 0; jU--) {
                            const eU = KU[jU];
                            if (UU.start >= eU.start + eU.length) break;
                            KU.pop()
                          }
                          KU.push(UU)
                        }
                        break
                      }
                    }
                    if (MF(FU, KU) >= 50) break
                  }
                }
                const TU = [...KU].sort(((UU, jU) => jU.start - UU.start)),
                  wU = TU[TU.length - 1];
                if (wU) {
                  const UU = sF(FU, wU);
                  FU.splice(wU.start - UU, UU);
                  for (const jU of TU) jU.start -= UU
                }
                for (const UU of TU) kF(FU, UU);
                return KU.some((UU => 0 === UU.start && FU.length === UU.length)) && function(UU) {
                    const jU = UU.map((UU => `${UU.function}|${UU.filename}|${UU.lineno}|${UU.colno}|${UU.module}`));
                    let eU = 0;
                    for (let nU = 1; jU.length > nU; nU++) xF(jU, nU, eU) && (eU = nU);
                    UU.push(...UU.splice(0, eU))
                  }(FU),
                  function(UU) {
                    if (!UU.length) return [];
                    const jU = Array.from(UU);
                    return jU.reverse(), jU.slice(0, 50).map((UU => {
                      return DF(DF({}, UU), {}, {
                        filename: UU.filename || (eU = jU, eU[eU.length - 1] || {}).filename,
                        function: UU.function || "?"
                      });
                      var eU
                    }))
                  }(FU)
              }
            }("web:javascript", VF, gF)), this._instance = UU, this._suppressionRules = null !== (jU = null === (eU = this._instance.persistence) || void 0 === eU ? void 0 : eU.get_property("$error_tracking_suppression_rules")) && void 0 !== jU ? jU : [], this._exceptionStepsConfig = AO(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new lO(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = AO(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(UU) {
            var jU, eU, nU;
            if (!UU.ok) return;
            const FU = UU.config;
            if (!("errorTracking" in FU)) return;
            const OU = null !== (jU = null === (eU = FU.errorTracking) || void 0 === eU ? void 0 : eU.suppressionRules) && void 0 !== jU ? jU : [],
              pU = null === (nU = FU.errorTracking) || void 0 === nU ? void 0 : nU.captureExtensionExceptions;
            this._suppressionRules = OU, this._instance.persistence && this._instance.persistence.register({
              [hU]: this._suppressionRules,
              [VU]: pU
            })
          }
          get _captureExtensionExceptions() {
            var UU;
            const jU = !!this._instance.get_property(VU),
              eU = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (UU = null != eU ? eU : jU) && void 0 !== UU && UU
          }
          buildProperties(UU, jU) {
            return this._errorPropertiesBuilder.buildFromUnknown(UU, {
              syntheticException: null == jU ? void 0 : jU.syntheticException,
              mechanism: {
                handled: null == jU ? void 0 : jU.handled
              }
            })
          }
          addExceptionStep(UU, jU) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!Se(UU) || 0 === UU.trim().length) return void vA.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: eU,
                droppedKeys: nU
              } = function(UU) {
                if (!UU) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const jU = [];
                return {
                  sanitizedProperties: Object.keys(UU).reduce(((eU, nU) => qO.has(nU) ? (jU.push(nU), eU) : (eU[nU] = UU[nU], eU)), {}),
                  droppedKeys: jU
                }
              }(this._coerceExceptionStepProperties(jU));
              nU.length > 0 && vA.warn("Ignoring reserved exception step fields", {
                droppedKeys: nU
              }), this._exceptionStepsBuffer.add(DF({
                [TO]: UU,
                [wO]: (new Date).toISOString()
              }, eU))
            } catch (UU) {
              vA.error("Failed to add exception step. Ignoring breadcrumb.", UU)
            }
          }
          sendExceptionEvent(UU) {
            try {
              const jU = UU.$exception_list;
              if (this._isExceptionList(jU)) {
                if (this._matchesSuppressionRule(jU)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void vA.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(jU)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void vA.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(jU)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void vA.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(jU)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void vA.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const eU = this._exceptionStepsConfig.enabled && Xe(UU.$exception_steps) ? this._addBufferedExceptionSteps(UU) : UU,
                nU = function() {
                  if ("u" > typeof process) {
                    var UU;
                    const jU = null === (UU = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === UU ? void 0 : UU.trim();
                    if (jU) return jU
                  }
                  const jU = globalThis._posthogReleaseId;
                  return "string" == typeof jU && jU.length > 0 ? jU : void 0
                }();
              nU && (eU.$release_id = nU);
              try {
                const UU = this._instance.capture("$exception", eU, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return UU && this._exceptionStepsBuffer.clear(), UU
              } catch (UU) {
                return xA(UU) || vA.error("Failed to capture exception event. Dropping this exception.", UU), void this._exceptionStepsBuffer.clear()
              }
            } catch (UU) {
              return void(xA(UU) || vA.error("Failed to process exception event. Ignoring this exception.", UU))
            }
          }
          _addBufferedExceptionSteps(UU) {
            try {
              const jU = this._exceptionStepsBuffer.getAttachable();
              return 0 === jU.length ? UU : DF(DF({}, UU), {}, {
                $exception_steps: jU
              })
            } catch (FU) {
              return vA.error("Failed to read buffered exception steps. Capturing exception without steps.", FU), UU
            }
          }
          _addDroppedExceptionStep(UU) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [TO]: UU,
              [wO]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(UU) {
            return De(UU) ? DF({}, UU) : {}
          }
          _getExceptionStepsConfig() {
            var UU, jU;
            return null !== (UU = null === (jU = this._instance.config.error_tracking) || void 0 === jU ? void 0 : jU.exception_steps) && void 0 !== UU ? UU : {}
          }
          _matchesSuppressionRule(UU) {
            if (0 === UU.length) return !1;
            try {
              const jU = UU.reduce(((UU, jU) => {
                let {
                  type: eU,
                  value: nU
                } = jU;
                return Se(eU) && eU.length > 0 && UU.$exception_types.push(eU), Se(nU) && nU.length > 0 && UU.$exception_values.push(nU), UU
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((UU => {
                const eU = UU.values.map((UU => {
                  const eU = pu[UU.operator],
                    nU = jU[UU.key];
                  if (!eU || !nU) return !1;
                  const FU = te(UU.value) ? UU.value : [UU.value];
                  return FU.length > 0 && eU(FU, nU)
                }));
                return "OR" === UU.type ? eU.some(Boolean) : eU.every(Boolean)
              }))
            } catch (UU) {
              return vA.warn("Failed to evaluate suppression rules. Capturing the exception.", UU), !1
            }
          }
          _isExtensionException(UU) {
            const jU = UU.flatMap((UU => {
                var jU, eU;
                return null !== (jU = null === (eU = UU.stacktrace) || void 0 === eU ? void 0 : eU.frames) && void 0 !== jU ? jU : []
              })),
              eU = jU.filter((UU => {
                let {
                  filename: jU
                } = UU;
                return !!jU && Ul.some((UU => jU.startsWith(UU)))
              }));
            return 0 !== eU.length && (!eU.every((UU => {
              let {
                filename: jU
              } = UU;
              return !!jU && jU.startsWith(PA)
            })) || UU.some((UU => {
              let {
                type: jU,
                value: eU
              } = UU;
              return "NoResponse" === jU || Se(eU) && dA.some((UU => {
                let {
                  value: jU,
                  exact: nU
                } = UU;
                return nU ? eU === jU : eU.includes(jU)
              }))
            })) && !jU.some((UU => {
              let {
                in_app: jU,
                filename: eU
              } = UU;
              return jU && !(null == eU ? void 0 : eU.startsWith(PA))
            })))
          }
          _isInjectedBrowserScriptException(UU) {
            return UU.some((UU => {
              let {
                value: jU
              } = UU;
              return Se(jU) && jl.some((UU => jU.includes(UU)))
            }))
          }
          _isPostHogException(UU) {
            if (UU.length > 0) {
              var jU, eU, nU, FU;
              const OU = null !== (jU = null === (eU = UU[0].stacktrace) || void 0 === eU ? void 0 : eU.frames) && void 0 !== jU ? jU : [],
                pU = OU[OU.length - 1];
              return null !== (nU = null == pU || null === (FU = pU.filename) || void 0 === FU ? void 0 : FU.includes("posthog.com/static")) && void 0 !== nU && nU
            }
            return !1
          }
          _isExceptionList(UU) {
            return !Xe(UU) && te(UU)
          }
        }
      },
      Gl = DF({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(UU) {
            this._productTourManager = null, this._cachedTours = null, this._instance = UU
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(UU) {
            if (!UU.ok) return;
            const jU = UU.config;
            if ("productTours" in jU) {
              var eU, nU;
              if (this._persistence && this._persistence.register({
                  [gU]: !!jU.productTours
                }), !HA(this._instance)) return !this._productTourManager && Xe(null === (eU = this._persistence) || void 0 === eU ? void 0 : eU.props.ph_product_tours) || tA.info("product tours disabled; stopping and clearing cached tours"), null === (nU = this._productTourManager) || void 0 === nU || nU.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && HA(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(UU) {
            var jU, eU, nU;
            (null === (jU = Ke.__PosthogExtensions__) || void 0 === jU ? void 0 : jU.generateProductTours) ? UU(): null === (eU = Ke.__PosthogExtensions__) || void 0 === eU || null === (nU = eU.loadExternalDependency) || void 0 === nU || nU.call(eU, this._instance, "product-tours", (jU => {
              jU ? tA.error("Could not load product tours script", jU) : UU()
            }))
          }
          _startProductTours() {
            var UU;
            !this._productTourManager && (null === (UU = Ke.__PosthogExtensions__) || void 0 === UU ? void 0 : UU.generateProductTours) && (this._productTourManager = Ke.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(UU) {
            let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (te(this._cachedTours) && !jU) return void UU(this._cachedTours, {
              isLoaded: !0
            });
            const eU = this._persistence;
            if (eU) {
              const nU = eU.props[uj];
              if (te(nU) && !jU) return this._cachedTours = nU, void UU(nU, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: jU => {
                if (!HA(this._instance)) return void UU([], {
                  isLoaded: !0
                });
                const nU = jU.statusCode;
                if (200 !== nU || !jU.json) {
                  const eU = `Product Tours API could not be loaded, status: ${nU}`;
                  return 0 === nU ? jU.error || tA.warn(eU) : tA.error(eU), void UU([], {
                    isLoaded: !1,
                    error: eU
                  })
                }
                const FU = te(jU.json.product_tours) ? jU.json.product_tours : [];
                this._cachedTours = FU, eU && eU.register({
                  [uj]: FU
                }), UU(FU, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(UU) {
            Xe(this._productTourManager) ? UU([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(UU)
          }
          showProductTour(UU) {
            var jU;
            null === (jU = this._productTourManager) || void 0 === jU || jU.showTourById(UU)
          }
          previewTour(UU) {
            this._productTourManager ? this._productTourManager.previewTour(UU) : this._loadScript((() => {
              var jU;
              this._startProductTours(), null === (jU = this._productTourManager) || void 0 === jU || jU.previewTour(UU)
            }))
          }
          dismissProductTour() {
            var UU;
            null === (UU = this._productTourManager) || void 0 === UU || UU.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var UU;
            null === (UU = this._productTourManager) || void 0 === UU || UU.nextStep()
          }
          previousStep() {
            var UU;
            null === (UU = this._productTourManager) || void 0 === UU || UU.previousStep()
          }
          clearCache() {
            var UU;
            this._cachedTours = null, null === (UU = this._persistence) || void 0 === UU || UU.unregister("ph_product_tours")
          }
          resetTour(UU) {
            var jU;
            null === (jU = this._productTourManager) || void 0 === jU || jU.resetTour(UU)
          }
          resetAllTours() {
            var UU;
            null === (UU = this._productTourManager) || void 0 === UU || UU.resetAllTours()
          }
          cancelPendingTour(UU) {
            var jU;
            null === (jU = this._productTourManager) || void 0 === jU || jU.cancelPendingTour(UU)
          }
        }
      }, Zl),
      hl = {
        siteApps: class {
          constructor(UU) {
            this._instance = UU, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(UU, jU) {
            if (!jU) return;
            const eU = this.globalsForEvent(jU);
            this._bufferedInvocations.push(eU), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var UU;
            return null === (UU = Ke._POSTHOG_REMOTE_CONFIG) || void 0 === UU || null === (UU = UU[this._instance.config.token]) || void 0 === UU ? void 0 : UU.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const UU = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                UU(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(UU) {
            var jU, eU, nU, FU, OU, pU, KU;
            if (!UU) throw new Error("Event payload is required");
            const TU = {},
              wU = this._instance.get_property("$groups") || [],
              qU = this._instance.get_property("$stored_group_properties") || {};
            for (const [lU, JU] of Object.entries(qU)) TU[lU] = {
              id: wU[lU],
              type: lU,
              properties: JU
            };
            const {
              $set_once: uU,
              $set: AU
            } = UU;
            return {
              event: DF(DF({}, oO(UU, DA)), {}, {
                properties: DF(DF(DF({}, UU.properties), AU ? {
                  $set: DF(DF({}, null !== (jU = null === (eU = UU.properties) || void 0 === eU ? void 0 : eU.$set) && void 0 !== jU ? jU : {}), AU)
                } : {}), uU ? {
                  $set_once: DF(DF({}, null !== (nU = null === (FU = UU.properties) || void 0 === FU ? void 0 : FU.$set_once) && void 0 !== nU ? nU : {}), uU)
                } : {}),
                elements_chain: null !== (OU = null === (pU = UU.properties) || void 0 === pU ? void 0 : pU.$elements_chain) && void 0 !== OU ? OU : "",
                distinct_id: null === (KU = UU.properties) || void 0 === KU ? void 0 : KU.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: TU
            }
          }
          _prepareElementForSiteApp(UU) {
            var jU;
            const eU = null === (jU = UU.tagName) || void 0 === jU ? void 0 : jU.toLowerCase();
            return "style" === eU && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(UU) || (RA.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === eU && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(UU) || (RA.error("prepare_external_dependency_script returned null"), null) : UU
          }
          _patchSiteAppElementInsertionMethods() {
            var UU, jU, eU, nU, FU, OU, pU, KU;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const TU = null == dj ? void 0 : dj.defaultView,
              wU = null == TU || null === (UU = TU.Node) || void 0 === UU ? void 0 : UU.prototype;
            if (!TU || !wU) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const qU = [],
              uU = this,
              AU = new WeakSet,
              lU = (UU, jU, eU) => {
                if (!(null == UU ? void 0 : UU[jU])) return;
                const nU = UU[jU];
                UU[jU] = eU(nU), qU.push((() => {
                  UU[jU] = nU
                }))
              },
              JU = UU => {
                if (AU.has(UU)) return UU;
                const jU = uU._prepareElementForSiteApp(UU);
                return jU && AU.add(jU), jU
              },
              WU = UU => UU.map((UU => "string" == typeof UU ? UU : JU(UU))).filter((UU => !Ne(UU)));
            return lU(wU, "appendChild", (UU => function(jU) {
              const eU = JU(jU);
              return eU ? UU.call(this, eU) : jU
            })), lU(wU, "insertBefore", (UU => function(jU, eU) {
              const nU = JU(jU);
              return nU ? UU.call(this, nU, eU) : jU
            })), lU(wU, "replaceChild", (UU => function(jU, eU) {
              const nU = JU(jU);
              return nU ? UU.call(this, nU, eU) : eU
            })), [null === (jU = TU.Element) || void 0 === jU ? void 0 : jU.prototype, null === (eU = TU.Document) || void 0 === eU ? void 0 : eU.prototype, null === (nU = TU.DocumentFragment) || void 0 === nU ? void 0 : nU.prototype].forEach((UU => {
              lU(UU, "append", (UU => function() {
                for (var jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
                return UU.apply(this, WU(eU))
              })), lU(UU, "prepend", (UU => function() {
                for (var jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
                return UU.apply(this, WU(eU))
              }))
            })), [null === (FU = TU.Element) || void 0 === FU ? void 0 : FU.prototype, null === (OU = TU.CharacterData) || void 0 === OU ? void 0 : OU.prototype, null === (pU = TU.DocumentType) || void 0 === pU ? void 0 : pU.prototype].forEach((UU => {
              lU(UU, "before", (UU => function() {
                for (var jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
                return UU.apply(this, WU(eU))
              })), lU(UU, "after", (UU => function() {
                for (var jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
                return UU.apply(this, WU(eU))
              })), lU(UU, "replaceWith", (UU => function() {
                for (var jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
                const FU = WU(eU);
                return eU.length && !FU.length ? void 0 : UU.apply(this, FU)
              }))
            })), lU(null === (KU = TU.Element) || void 0 === KU ? void 0 : KU.prototype, "insertAdjacentElement", (UU => function(jU, eU) {
              const nU = JU(eU);
              return nU ? UU.call(this, jU, nU) : null
            })), this._restoreSiteAppElementPatches = () => {
              qU.forEach((UU => UU())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let UU = !1;
            return () => {
              var jU;
              UU || (UU = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (jU = this._restoreSiteAppElementPatches) || void 0 === jU || jU.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(UU) {
            let jU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const eU = this._patchSiteAppElementInsertionMethods();
            try {
              const nU = UU(eU);
              return jU && eU(), nU
            } catch (UU) {
              throw eU(), UU
            }
          }
          setupSiteApp(UU) {
            const jU = this.apps[UU.id],
              eU = () => {
                var eU;
                !jU.errored && this._bufferedInvocations.length && (RA.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${UU.id}`), this._bufferedInvocations.forEach((UU => this._runWithPreparedSiteAppElements((() => {
                  var eU;
                  return null === (eU = jU.processEvent) || void 0 === eU ? void 0 : eU.call(jU, UU)
                })))), jU.processedBuffer = !0), Object.values(this.apps).every((UU => UU.processedBuffer || UU.errored)) && (null === (eU = this._stopBuffering) || void 0 === eU || eU.call(this))
              };
            let nU = !1;
            const FU = FU => {
              jU.errored = !FU, jU.loaded = !0, RA.info(`Site app with id ${UU.id} ${FU?"loaded":"errored"}`), nU && eU()
            };
            try {
              const {
                processEvent: eU
              } = this._runWithPreparedSiteAppElements((jU => UU.init({
                posthog: this._instance,
                callback(UU) {
                  jU(), FU(UU)
                }
              })), !1);
              eU && (jU.processEvent = eU), nU = !0
            } catch (jU) {
              RA.error(LA + UU.id, jU), FU(!1)
            }
            if (nU && jU.loaded) try {
              eU()
            } catch (eU) {
              RA.error(`Error while processing buffered events PostHog app with config id ${UU.id}`, eU), jU.errored = !0
            }
          }
          _setupSiteApps() {
            const UU = this.siteAppLoaders || [];
            for (const jU of UU) this.apps[jU.id] = {
              id: jU.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const jU of UU) this.setupSiteApp(jU)
          }
          _onCapturedEvent(UU) {
            if (0 === Object.keys(this.apps).length) return;
            const jU = this.globalsForEvent(UU);
            for (const eU of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var UU;
                return null === (UU = eU.processEvent) || void 0 === UU ? void 0 : UU.call(eU, jU)
              }))
            } catch (jU) {
              RA.error(`Error while processing event ${UU.event} for site app ${eU.id}`, jU)
            }
          }
          onRemoteConfig(UU) {
            var jU, eU, nU;
            if (null === (jU = this.siteAppLoaders) || void 0 === jU ? void 0 : jU.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (UU => this._onCapturedEvent(UU)))) : void RA.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (eU = this._stopBuffering) || void 0 === eU || eU.call(this), !UU.ok) return;
            const FU = UU.config;
            if (null === (nU = FU.siteApps) || void 0 === nU ? void 0 : nU.length)
              if (this.isEnabled)
                for (const {
                    id: KU,
                    url: TU
                  }
                  of FU.siteApps) {
                  var OU, pU;
                  Ke[`__$$ph_site_app_${KU}`] = this._instance, null === (OU = Ke.__PosthogExtensions__) || void 0 === OU || null === (pU = OU.loadSiteApp) || void 0 === pU || pU.call(OU, this._instance, TU, (UU => {
                    if (UU) return RA.error(LA + KU, UU)
                  }))
                } else RA.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      Vl = {
        tracingHeaders: class {
          constructor(UU) {
            this._instance = UU, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const UU = this._syncHostnamesForPatch();
              var jU, eU;
              UU ? (Le(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (jU = Ke.__PosthogExtensions__) || void 0 === jU || null === (jU = jU.tracingHeadersPatchFns) || void 0 === jU ? void 0 : jU._patchXHR(UU, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), Le(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (eU = Ke.__PosthogExtensions__) || void 0 === eU || null === (eU = eU.tracingHeadersPatchFns) || void 0 === eU ? void 0 : eU._patchFetch(UU, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(UU) {
            var jU, eU, nU;
            (null === (jU = Ke.__PosthogExtensions__) || void 0 === jU ? void 0 : jU.tracingHeadersPatchFns) ? UU(): null === (eU = Ke.__PosthogExtensions__) || void 0 === eU || null === (nU = eU.loadExternalDependency) || void 0 === nU || nU.call(eU, this._instance, "tracing-headers", (jU => {
              if (jU) return KA.error("failed to load script", jU);
              UU()
            }))
          }
          _getConfiguredHostnames() {
            var UU, jU;
            return null !== (UU = null !== (jU = this._instance.config.tracing_headers) && void 0 !== jU ? jU : this._instance.config.addTracingHeaders) && void 0 !== UU ? UU : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const UU = this._getConfiguredHostnames();
            return te(UU) ? (te(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...UU) : this._hostnamesForPatch = [...UU], UU.length > 0 ? this._hostnamesForPatch : void 0) : (te(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = UU || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var UU, jU;
            null === (UU = this._restoreXHRPatch) || void 0 === UU || UU.call(this), null === (jU = this._restoreFetchPatch) || void 0 === jU || jU.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      yl = DF({
        surveys: class extends XA {
          constructor(UU) {
            var jU;
            super(new YA(UU), (jU = UU, {
              get projectToken() {
                return jU.config.token
              },
              kv: new rA(jU)
            })), this._instance = UU
          }
          _sendSurveysRequest(UU, jU) {
            const eU = jU.query ? Xq(UU, jU.query) : UU;
            return new Promise((UU => {
              var nU;
              this._instance._send_request({
                method: jU.method,
                url: this._instance.requestRouter.endpointFor(null !== (nU = jU.target) && void 0 !== nU ? nU : "api", eU),
                data: jU.body,
                headers: jU.headers,
                timeout: jU.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: jU.transport,
                compression: jU.compression,
                timestampMode: jU.sentAt,
                callback: UU
              })
            }))
          }
        }
      }, Zl),
      il = {
        toolbar: class {
          constructor(UU) {
            this.instance = UU
          }
          _setToolbarState(UU) {
            Ke.ph_toolbar_state = UU
          }
          _getToolbarState() {
            var UU;
            return null !== (UU = Ke.ph_toolbar_state) && void 0 !== UU ? UU : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var nU, FU;
            if (dp(this.instance.config)) return !1;
            if (!xj || !dj) return !1;
            UU = null !== (nU = UU) && void 0 !== nU ? nU : xj.location, eU = null !== (FU = eU) && void 0 !== FU ? FU : xj.history;
            try {
              if (!jU) {
                try {
                  xj.localStorage.setItem("test", "test"), xj.localStorage.removeItem("test")
                } catch (UU) {
                  return !1
                }
                jU = null == xj ? void 0 : xj.localStorage
              }
              const nU = IA || mT(UU.hash, "__posthog") || mT(UU.hash, "state");
              let FU;
              const OU = nU ? JF((() => JSON.parse(atob(decodeURIComponent(nU))))) || JF((() => JSON.parse(decodeURIComponent(nU)))) : null;
              return OU && "ph_authorize" === OU.action ? (FU = OU, FU.source = "url", FU && Object.keys(FU).length > 0 && (OU.desiredHash ? UU.hash = OU.desiredHash : eU ? eU.replaceState(eU.state, "", UU.pathname + UU.search) : UU.hash = "")) : (FU = JSON.parse(jU.getItem(GA) || "{}"), FU.source = "localstorage", delete FU.userIntent), !(!FU.token || this.instance.config.token !== FU.token || (this.loadToolbar(FU), 0))
            } catch (UU) {
              return !1
            }
          }
          _callLoadToolbar(UU) {
            const jU = Ke.ph_load_toolbar || Ke.ph_load_editor;
            !Xe(jU) && He(jU) ? jU(UU, this.instance) : hA.warn("No toolbar load function found")
          }
          loadToolbar(UU) {
            const jU = !!(null == dj ? void 0 : dj.getElementById("__POSTHOG_TOOLBAR__"));
            if (!xj || jU) return !1;
            const eU = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              nU = DF(DF({
                token: this.instance.config.token
              }, UU), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, eU ? {
                instrument: !1
              } : {});
            if (xj.localStorage.setItem(GA, JSON.stringify(DF(DF({}, nU), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(nU);
            else if (0 === this._getToolbarState()) {
              var FU, OU;
              this._setToolbarState(1), null === (FU = Ke.__PosthogExtensions__) || void 0 === FU || null === (OU = FU.loadExternalDependency) || void 0 === OU || OU.call(FU, this.instance, "toolbar", (UU => {
                if (UU) return hA.error("[Toolbar] Failed to load", UU), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(nU)
              })), Pp(xj, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(nU)
              }))
            }
            return !0
          }
          _loadEditor(UU) {
            return this.loadToolbar(UU)
          }
          maybeLoadEditor() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(UU, jU, eU)
          }
        }
      },
      gl = DF({
        experiments: class UU {
          get _config() {
            return this._instance.config
          }
          constructor(jU) {
            var eU = this;
            this._instance = jU, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let jU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              eU.getWebExperiments((jU => {
                UU._logInfo("retrieved web experiments from the server"), eU._flagToExperiments = new Map, jU.forEach((jU => {
                  if (jU.feature_flag_key) {
                    var nU;
                    eU._flagToExperiments && (UU._logInfo("setting flag key ", jU.feature_flag_key, " to web experiment ", jU), null === (nU = eU._flagToExperiments) || void 0 === nU || nU.set(jU.feature_flag_key, jU));
                    const FU = eU._instance.getFeatureFlag(jU.feature_flag_key);
                    Se(FU) && jU.variants[FU] && eU._applyTransforms(jU.name, FU, jU.variants[FU].transforms)
                  } else if (jU.variants)
                    for (const FU in jU.variants) {
                      const nU = jU.variants[FU];
                      UU._matchesTestVariant(nU, eU._instance) && eU._applyTransforms(jU.name, FU, nU.transforms)
                    }
                }))
              }), jU)
            }, this._instance.onFeatureFlags((UU => {
              this.onFeatureFlags(UU)
            }))
          }
          initialize() {}
          onFeatureFlags(jU) {
            if (this._is_bot()) UU._logInfo(el);
            else if (!this._config.disable_web_experiments) {
              if (Xe(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              UU._logInfo("applying feature flags", jU), jU.forEach((UU => {
                var jU;
                if (this._flagToExperiments && (null === (jU = this._flagToExperiments) || void 0 === jU ? void 0 : jU.has(UU))) {
                  var eU;
                  const jU = this._instance.getFeatureFlag(UU),
                    nU = null === (eU = this._flagToExperiments) || void 0 === eU ? void 0 : eU.get(UU);
                  jU && (null == nU ? void 0 : nU.variants[jU]) && this._applyTransforms(nU.name, jU, nU.variants[jU].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const jU = UU.getWindowLocation();
            if (null == jU ? void 0 : jU.search) {
              const eU = QT(null == jU ? void 0 : jU.search, "__experiment_id"),
                nU = QT(null == jU ? void 0 : jU.search, "__experiment_variant");
              eU && nU && (UU._logInfo(`previewing web experiments ${eU} && ${nU}`), this.getWebExperiments((UU => {
                this._showPreviewWebExperiment(parseInt(eU), nU, UU)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(UU, jU, eU) {
            if (this._config.disable_web_experiments && !eU) return UU([]);
            const nU = this._instance.get_property("$web_experiments");
            if (nU && !jU) return UU(nU);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: jU => UU(200 === jU.statusCode && jU.json && jU.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(jU, eU, nU) {
            const FU = nU.filter((UU => UU.id === jU));
            FU && FU.length > 0 && (UU._logInfo(`Previewing web experiment [${FU[0].name}] with variant [${eU}]`), this._applyTransforms(FU[0].name, eU, FU[0].variants[eU].transforms))
          }
          static _matchesTestVariant(jU, eU) {
            return !Xe(jU.conditions) && UU._matchUrlConditions(jU, eU) && UU._matchUTMConditions(jU)
          }
          static _matchUrlConditions(jU, eU) {
            var nU;
            if (Xe(jU.conditions) || Xe(null === (nU = jU.conditions) || void 0 === nU ? void 0 : nU.url)) return !0;
            const FU = UU.getWindowLocation();
            if (FU) {
              var OU, pU, KU;
              const UU = EK(eU, FU.href);
              return !(null === (OU = jU.conditions) || void 0 === OU ? void 0 : OU.url) || nl[null !== (pU = null === (KU = jU.conditions) || void 0 === KU ? void 0 : KU.urlMatchType) && void 0 !== pU ? pU : "icontains"](jU.conditions.url, UU)
            }
            return !1
          }
          static getWindowLocation() {
            return null == xj ? void 0 : xj.location
          }
          static _matchUTMConditions(UU) {
            var jU;
            if (Xe(UU.conditions) || Xe(null === (jU = UU.conditions) || void 0 === jU ? void 0 : jU.utm)) return !0;
            const eU = xT();
            if (eU.utm_source) {
              var nU, FU, OU, pU, KU, TU, wU, qU;
              const jU = !(null === (nU = UU.conditions) || void 0 === nU || null === (nU = nU.utm) || void 0 === nU ? void 0 : nU.utm_campaign) || (null === (FU = UU.conditions) || void 0 === FU || null === (FU = FU.utm) || void 0 === FU ? void 0 : FU.utm_campaign) == eU.utm_campaign,
                uU = !(null === (OU = UU.conditions) || void 0 === OU || null === (OU = OU.utm) || void 0 === OU ? void 0 : OU.utm_source) || (null === (pU = UU.conditions) || void 0 === pU || null === (pU = pU.utm) || void 0 === pU ? void 0 : pU.utm_source) == eU.utm_source,
                AU = !(null === (KU = UU.conditions) || void 0 === KU || null === (KU = KU.utm) || void 0 === KU ? void 0 : KU.utm_medium) || (null === (TU = UU.conditions) || void 0 === TU || null === (TU = TU.utm) || void 0 === TU ? void 0 : TU.utm_medium) == eU.utm_medium,
                lU = !(null === (wU = UU.conditions) || void 0 === wU || null === (wU = wU.utm) || void 0 === wU ? void 0 : wU.utm_term) || (null === (qU = UU.conditions) || void 0 === qU || null === (qU = qU.utm) || void 0 === qU ? void 0 : qU.utm_term) == eU.utm_term;
              return jU && AU && lU && uU
            }
            return !1
          }
          static _logInfo(UU) {
            for (var jU = arguments.length, eU = new Array(jU > 1 ? jU - 1 : 0), nU = 1; nU < jU; nU++) eU[nU - 1] = arguments[nU];
            ip.info(`[WebExperiments] ${UU}`, eU)
          }
          _applyTransforms(jU, eU, nU) {
            this._is_bot() ? UU._logInfo(el) : "control" !== eU ? nU.forEach((nU => {
              if (nU.selector) {
                var FU;
                UU._logInfo(`applying transform of variant ${eU} for experiment ${jU} `, nU);
                const OU = null === (FU = document) || void 0 === FU ? void 0 : FU.querySelectorAll(nU.selector);
                null == OU || OU.forEach((UU => {
                  const jU = UU;
                  nU.html && (jU.innerHTML = nU.html), nU.css && jU.setAttribute("style", nU.css)
                }))
              }
            })) : UU._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return Pj && this._instance ? Uu(Pj, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, Zl),
      Ql = {
        conversations: class {
          constructor(UU) {
            this._instance = UU, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(UU) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = UU.ok, !UU.ok) return;
            const jU = UU.config.conversations;
            Xe(jU) || (Be(jU) ? this._isConversationsEnabled = jU : (this._isConversationsEnabled = jU.enabled, this._remoteConfig = jU), this.loadIfEnabled())
          }
          reset() {
            var UU;
            null === (UU = this._conversationsManager) || void 0 === UU || UU.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (dp(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const UU = null == Ke ? void 0 : Ke.__PosthogExtensions__;
            if (UU && !Le(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const jU = UU.initConversations;
                  if (jU) return this._completeInitialization(jU), void(this._isInitializing = !1);
                  const eU = UU.loadExternalDependency;
                  if (!eU) return void this._handleLoadError(ij);
                  eU(this._instance, "conversations", (jU => {
                    jU || !UU.initConversations ? this._handleLoadError("Could not load conversations script", jU) : this._completeInitialization(UU.initConversations), this._isInitializing = !1
                  }))
                } catch (UU) {
                  this._handleLoadError("Error initializing conversations", UU), this._isInitializing = !1
                }
              } else Fl.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(UU) {
            if (this._remoteConfig) try {
              this._conversationsManager = UU(this._remoteConfig, this._instance), this._loadFailed = !1, Fl.info("Conversations loaded successfully")
            } catch (UU) {
              this._handleLoadError("Error completing conversations initialization", UU)
            } else Fl.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(UU, jU) {
            Fl.error(UU, jU), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : Fl.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !Ne(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : dp(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : Le(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? Xe(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == Ke ? void 0 : Ke.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var UU, jU;
            return null !== (UU = null === (jU = this._conversationsManager) || void 0 === jU ? void 0 : jU.isVisible()) && void 0 !== UU && UU
          }
          sendMessage(UU, jU, eU) {
            var nU = this;
            return Ce((function*() {
              return nU._conversationsManager ? nU._conversationsManager.sendMessage(UU, jU, eU) : (Fl.warn(Ol), null)
            }))()
          }
          getMessages(UU, jU) {
            var eU = this;
            return Ce((function*() {
              return eU._conversationsManager ? eU._conversationsManager.getMessages(UU, jU) : (Fl.warn(Ol), null)
            }))()
          }
          markAsRead(UU) {
            var jU = this;
            return Ce((function*() {
              return jU._conversationsManager ? jU._conversationsManager.markAsRead(UU) : (Fl.warn(Ol), null)
            }))()
          }
          getTickets(UU) {
            var jU = this;
            return Ce((function*() {
              return jU._conversationsManager ? jU._conversationsManager.getTickets(UU) : (Fl.warn(Ol), null)
            }))()
          }
          requestRestoreLink(UU) {
            var jU = this;
            return Ce((function*() {
              return jU._conversationsManager ? jU._conversationsManager.requestRestoreLink(UU) : (Fl.warn(Ol), null)
            }))()
          }
          restoreFromToken(UU) {
            var jU = this;
            return Ce((function*() {
              return jU._conversationsManager ? jU._conversationsManager.restoreFromToken(UU) : (Fl.warn(Ol), null)
            }))()
          }
          restoreFromUrlToken() {
            var UU = this;
            return Ce((function*() {
              return UU._conversationsManager ? UU._conversationsManager.restoreFromUrlToken() : (Fl.warn(Ol), null)
            }))()
          }
          getCurrentTicketId() {
            var UU, jU;
            return null !== (UU = null === (jU = this._conversationsManager) || void 0 === jU ? void 0 : jU.getCurrentTicketId()) && void 0 !== UU ? UU : null
          }
          getWidgetSessionId() {
            var UU, jU;
            return null !== (UU = null === (jU = this._conversationsManager) || void 0 === jU ? void 0 : jU.getWidgetSessionId()) && void 0 !== UU ? UU : null
          }
          _onIdentityChanged() {
            var UU;
            null === (UU = this._conversationsManager) || void 0 === UU || UU.setIdentity()
          }
          _onIdentityCleared() {
            var UU;
            null === (UU = this._conversationsManager) || void 0 === UU || UU.clearIdentity()
          }
        }
      },
      Cl = {
        logs: class extends ll {
          constructor(UU) {
            super({
              get() {
                var jU;
                return null == UU || null === (jU = UU.config) || void 0 === jU ? void 0 : jU.logs
              },
              captureHintKey: QU,
              get remoteConfigWillArrive() {
                var jU, eU;
                return !(null === (jU = UU._shouldDisableFlags) || void 0 === jU ? void 0 : jU.call(UU)) || !!(null === (eU = Ke._POSTHOG_REMOTE_CONFIG) || void 0 === eU || null === (eU = eU[UU.config.token]) || void 0 === eU ? void 0 : eU.config)
              }
            }, (() => function(UU) {
              var jU;
              const eU = {};
              if (eU.distinctId = UU.get_distinct_id(), UU.sessionManager) {
                const {
                  sessionId: jU,
                  windowId: nU,
                  sessionStartTimestamp: FU,
                  lastActivityTimestamp: OU
                } = UU.sessionManager.checkAndGetSessionAndWindowId(!0);
                eU.sessionId = jU, eU.windowId = nU, Xe(FU) || (eU.sessionStartTimestamp = FU), Xe(OU) || (eU.lastActivityTimestamp = OU)
              }
              if ((null == Ke || null === (jU = Ke.location) || void 0 === jU ? void 0 : jU.href) && (eU.currentUrl = UU.config.disable_capture_url_hashes ? lF(Ke.location.href) : Ke.location.href), UU.featureFlags) {
                const jU = UU.featureFlags.getFlags();
                jU && jU.length > 0 && (eU.activeFeatureFlags = jU)
              }
              return eU
            }(UU))), this._instance = UU, this.name = Lu, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const UU = gp("[logs]"),
              jU = null == Ke ? void 0 : Ke.__PosthogExtensions__;
            if (!jU) return void UU.error("PostHog Extensions not found.");
            const eU = jU.loadExternalDependency;
            if (eU) return UU => {
              eU(this._instance, "logs", (eU => {
                const nU = jU.logs;
                UU(eU, (null == nU ? void 0 : nU.initializeLogs) ? {
                  initialize: UU => nU.initializeLogs(UU),
                  replay(UU, jU) {
                    var eU;
                    return null === (eU = nU.replayConsoleBuffer) || void 0 === eU ? void 0 : eU.call(nU, UU, jU)
                  }
                } : void 0)
              }))
            };
            UU.error(ij)
          }
        }
      },
      ml = {
        metrics: class {
          constructor(UU) {
            this._instance = UU, this._logger = gp("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var UU;
            if (this._disposed) return;
            const jU = !!(null === (UU = this._instance.config.metrics) || void 0 === UU ? void 0 : UU.network);
            jU && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (UU => {
              let jU = !0;
              const eU = () => jU ? (UU => {
                  var jU;
                  const eU = null === (jU = UU.config.metrics) || void 0 === jU ? void 0 : jU.network;
                  return !0 === eU ? {} : eU || void 0
                })(UU) : void 0,
                nU = Dl(UU, eU),
                FU = Rl(UU, eU);
              return () => {
                jU = !1, nU(), FU()
              }
            })(this._instance) : !jU && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var UU;
            const jU = null === (UU = this._instance) || void 0 === UU || null === (UU = UU.config) || void 0 === UU ? void 0 : UU.metrics;
            var eU;
            return this._core && this._resolvedFrom === jU || (null === (eU = this._core) || void 0 === eU || eU.reset(), this._resolvedFrom = jU, this._core = new Vp(this._createHost(), function(UU) {
              var jU, eU, nU, FU, OU;
              const pU = null == UU ? void 0 : UU.resourceAttributes;
              return {
                serviceName: null !== (jU = null == pU ? void 0 : pU["service.name"]) && void 0 !== jU ? jU : null == UU ? void 0 : UU.serviceName,
                serviceVersion: null !== (eU = null == pU ? void 0 : pU["service.version"]) && void 0 !== eU ? eU : null == UU ? void 0 : UU.serviceVersion,
                environment: null !== (nU = null == pU ? void 0 : pU["deployment.environment"]) && void 0 !== nU ? nU : null == UU ? void 0 : UU.environment,
                resourceAttributes: pU,
                beforeSend: null == UU ? void 0 : UU.beforeSend,
                flushIntervalMs: null !== (FU = null == UU ? void 0 : UU.flushIntervalMs) && void 0 !== FU ? FU : 1e4,
                maxSeriesPerFlush: null !== (OU = null == UU ? void 0 : UU.maxSeriesPerFlush) && void 0 !== OU ? OU : 1e3
              }
            }(jU), this._logger)), this._core
          }
          count(UU) {
            let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              eU = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(UU, jU, eU)
          }
          gauge(UU, jU, eU) {
            this._getCore().gauge(UU, jU, eU)
          }
          histogram(UU, jU, eU) {
            this._getCore().histogram(UU, jU, eU)
          }
          flush(UU) {
            if (!this._core) return Promise.resolve();
            if (UU) {
              const jU = this._core.drainWindow();
              return jU && this._sendMetricsBatch(jU, UU), Promise.resolve()
            }
            return this._core.flush().catch((UU => this._logger.error("PostHog metrics flush failed:", UU)))
          }
          reset() {
            var UU;
            null === (UU = this._core) || void 0 === UU || UU.reset()
          }
          dispose() {
            var UU, jU;
            this._disposed = !0, null === (UU = this._stopNetworkMetrics) || void 0 === UU || UU.call(this), this._stopNetworkMetrics = void 0, null === (jU = this._core) || void 0 === jU || jU.reset()
          }
          _createHost() {
            const UU = this._instance,
              jU = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !UU.is_capturing()
              },
              _sendMetricsBatch: UU => jU._sendMetricsBatch(UU),
              getLibraryId: () => OU.LIB_NAME,
              getLibraryVersion: () => OU.LIB_VERSION
            }
          }
          _sendMetricsBatch(UU, jU) {
            return new Promise((eU => {
              let nU = !1;
              const FU = UU => {
                  nU || (nU = !0, clearTimeout(OU), eU(UU))
                },
                OU = setTimeout((() => FU({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(DF(DF({
                method: "POST",
                url: this._metricsUrl(),
                data: UU,
                compression: "best-available",
                batchKey: "metrics"
              }, jU && {
                transport: jU
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(UU) {
                  const jU = UU.statusCode;
                  if (jU >= 200 && 300 > jU) FU({
                    kind: "ok"
                  });
                  else if (413 === jU) FU({
                    kind: "too-large"
                  });
                  else if (0 !== jU && 408 !== jU && 429 !== jU && 500 > jU) FU({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${jU}`)
                  });
                  else {
                    var eU;
                    FU({
                      kind: "retry-later",
                      error: null !== (eU = UU.error) && void 0 !== eU ? eU : new Error(`metrics request failed with status ${jU}`)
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
      kl = {
        webMCP: class {
          constructor(UU) {
            this._instance = UU, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const UU = null == dj ? void 0 : dj.modelContext;
            if (!UU || !He(UU.registerTool)) return;
            const jU = Ll.get(UU);
            if (jU) return jU.instances.add(this._instance), void(this._isPatched = !0);
            const eU = {
                instances: new Set([this._instance])
              },
              nU = UU.registerTool,
              FU = this;
            pA(UU, "registerTool", (UU => {
              const jU = UU;
              return function(UU) {
                let nU = UU;
                for (var OU = arguments.length, pU = new Array(OU > 1 ? OU - 1 : 0), KU = 1; KU < OU; KU++) pU[KU - 1] = arguments[KU];
                try {
                  nU = FU._wrapTool(UU, eU)
                } catch (eU) {
                  return jU.call(this, UU, ...pU)
                }
                return jU.call(this, nU, ...pU)
              }
            })), UU.registerTool !== nU && (Ll.set(UU, eU), this._isPatched = !0)
          }
          _wrapTool(UU, jU) {
            if (!UU || !He(UU.execute)) return UU;
            const eU = UU.execute,
              nU = this,
              {
                tool: FU,
                injected: OU
              } = function(UU, jU) {
                const eU = {
                    intent: !1,
                    model: !1
                  },
                  nU = UU.inputSchema;
                if (! function(UU) {
                    return !!Le(UU) || De(UU) && Object.keys(UU).every((UU => Sl.has(UU) || UU.startsWith("x-"))) && !0 !== UU.additionalProperties && !De(UU.additionalProperties) && (!UU.type || "object" === UU.type) && (!UU.properties || De(UU.properties)) && (!UU.required || te(UU.required))
                  }(nU)) return {
                  tool: ol(UU),
                  injected: eU
                };
                const FU = (null == nU ? void 0 : nU.properties) || {},
                  OU = UU => Xl(FU, UU) || te(null == nU ? void 0 : nU.required) && nU.required.includes(UU);
                if (eU.intent = jU.intent && !OU("context"), eU.model = jU.model && !OU("llm_model"), !eU.intent && !eU.model) return {
                  tool: ol(UU),
                  injected: eU
                };
                const pU = DF({}, FU),
                  KU = te(null == nU ? void 0 : nU.required) ? [...nU.required] : [];
                return eU.intent && (pU.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, KU.includes("context") || KU.push("context")), eU.model && (pU.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, KU.includes("llm_model") || KU.push("llm_model")), {
                  tool: ol(UU, DF(DF({}, nU), {}, {
                    type: (null == nU ? void 0 : nU.type) || "object",
                    properties: pU,
                    required: KU
                  })),
                  injected: eU
                }
              }(UU, function(UU) {
                const jU = {
                  intent: !1,
                  model: !1
                };
                for (const eU of UU.instances) {
                  const UU = Nl(eU.config.capture_webmcp);
                  jU.intent || (jU.intent = !0 === (null == UU ? void 0 : UU.intent)), jU.model || (jU.model = !0 === (null == UU ? void 0 : UU.model))
                }
                return jU
              }(jU));
            return Object.defineProperty(FU, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var pU = arguments.length, KU = new Array(pU), TU = 0; TU < pU; TU++) KU[TU] = arguments[TU];
                const wU = new Date,
                  qU = function(UU, jU) {
                    if (!De(UU)) return {};
                    try {
                      const eU = jU.intent ? El(UU.context, 2048, !0) : void 0,
                        nU = jU.model ? El(UU.llm_model, 256) : void 0;
                      return DF(DF({}, eU && "{}" !== eU ? {
                        intent: eU
                      } : {}), nU && "unknown" !== nU.toLowerCase() ? {
                        model: nU
                      } : {})
                    } catch (UU) {
                      return {}
                    }
                  }(KU[0], OU),
                  uU = function(UU, jU) {
                    const eU = UU[0];
                    if (!De(eU)) return UU;
                    try {
                      const nU = jU.intent && Xl(eU, "context"),
                        FU = jU.model && Xl(eU, "llm_model");
                      if (!nU && !FU) return UU;
                      const OU = DF({}, eU);
                      return nU && delete OU.context, FU && delete OU.llm_model, [OU, ...UU.slice(1)]
                    } catch (jU) {
                      return UU
                    }
                  }(KU, OU);
                let AU;
                try {
                  AU = eU.apply(this === FU ? UU : this, uU)
                } catch (UU) {
                  throw nU._captureToolCall(jU, FU, wU, !0, qU), UU
                }
                return (lU = AU) && "function" == typeof lU.then ? Promise.resolve(AU).then((UU => (nU._captureToolCall(jU, FU, wU, Bl(UU), qU), UU)), (UU => {
                  throw nU._captureToolCall(jU, FU, wU, !0, qU), UU
                })) : (nU._captureToolCall(jU, FU, wU, Bl(AU), qU), AU);
                var lU
              }
            }), FU
          }
          _captureToolCall(UU, jU, eU, nU, FU) {
            const OU = Date.now() - eU.getTime();
            for (const pU of UU.instances) {
              const KU = Nl(pU.config.capture_webmcp);
              if (KU) try {
                pU.capture("$mcp_tool_call", DF(DF({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: jU.name,
                  $mcp_resource_name: jU.name,
                  $mcp_tool_description: jU.description,
                  $mcp_server_name: null == Ue ? void 0 : Ue.hostname,
                  $mcp_duration_ms: OU,
                  $mcp_is_error: nU
                }, KU.intent && FU.intent ? {
                  $mcp_intent: FU.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), KU.model && FU.model ? {
                  $mcp_llm_model: FU.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: eU
                })
              } catch (UU) {
                continue
              }
            }
          }
        }
      };
    Mu.__defaultExtensionClasses = DF({}, DF(DF(DF(DF(DF(DF(DF(DF(DF(DF(DF(DF(DF(DF({}, Zl), rl), Yl), Il), Gl), hl), yl), Vl), il), gl), Ql), Cl), ml), kl));
    const sl = function() {
      OU.SDK_DIST_CHANNEL = "npm";
      const UU = Xu[Qu] = new Mu;
      return function() {
        function UU() {
          UU.done || (UU.done = !0, gq = !1, Cp(Xu, (function(UU) {
            UU._dom_loaded()
          })))
        }(null == dj ? void 0 : dj.addEventListener) ? "complete" === dj.readyState ? UU() : Pp(dj, "DOMContentLoaded", UU, {
          capture: !1
        }): xj && ip.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), UU
    }()
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);