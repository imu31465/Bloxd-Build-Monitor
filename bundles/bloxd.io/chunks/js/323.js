export const id = 323;
export const ids = [323];
export const modules = {
  44336: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => XF,
      i: () => WL
    });
    const tN = "0.9.4",
      ON = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: tN
      };
    var VN = ON;
    const uN = "$early_access_features",
      KN = "$active_feature_flags",
      HN = "$feature_flag_details",
      FN = "$feature_flag_errors",
      fN = "$feature_flag_evaluated_at",
      rN = "$feature_flag_request_id",
      dN = "$minimal_flag_called_events",
      LN = "$enabled_feature_flags",
      BN = "$stored_group_properties",
      jN = "$stored_person_properties",
      TN = "$flag_call_reported",
      hN = "$flag_call_reported_session_id",
      RN = "$feature_flag_payloads",
      XN = "$override_feature_flags",
      YN = "$override_feature_flag_payloads",
      gN = "visibilitychange",
      JN = "$people_distinct_id",
      iN = "distinct_id",
      wN = "$device_id",
      ZN = "$device_model",
      bN = "__alias",
      GN = "__cmpns",
      sN = "$fbc",
      cN = "$fbc_persistence",
      oN = "$fbp",
      yN = "$fbp_persistence",
      CN = "__timers",
      MN = "$autocapture_disabled_server_side",
      DN = "$heatmaps_enabled_server_side",
      pN = "$exception_capture_enabled_server_side",
      vN = "$error_tracking_suppression_rules",
      IN = "$error_tracking_capture_extension_exceptions",
      SN = "$web_vitals_enabled_server_side",
      kN = "$dead_clicks_enabled_server_side",
      UN = "$product_tours_enabled_server_side",
      QN = "$logs_capture_enabled_server_side",
      lN = "$web_vitals_allowed_metrics",
      xN = "$session_recording_remote_config",
      aN = "$session_recording_enabled_server_side",
      PN = "$replay_sample_rate",
      EN = "$replay_override_sampling",
      mN = "$replay_override_linked_flag",
      WN = "$replay_override_url_trigger",
      zN = "$replay_override_event_trigger",
      qN = "$sesid",
      AN = "$session_is_sampled",
      Nn = "$session_past_minimum_duration",
      nn = "$session_recording_url_trigger_activated_session",
      en = "$session_recording_event_trigger_activated_session",
      tn = "$debug_first_full_snapshot_timestamp",
      On = "$sess_rec_flush_size",
      Vn = "$groups",
      un = "$surveys",
      Kn = "$surveys_loaded_at",
      Hn = "$surveys_activated",
      Fn = "$surveys_activated_session",
      fn = "$surveys_activated_timestamps",
      rn = "ph_product_tours",
      dn = "$product_tours_activated",
      Ln = "$product_tours_activated_session",
      Bn = "$conversations_widget_session_id",
      jn = "$conversations_ticket_id",
      Tn = "$conversations_widget_state",
      hn = "$conversations_user_traits",
      Rn = "$user_state",
      Xn = "$client_session_props",
      Yn = "$capture_rate_limit",
      gn = "$initial_campaign_params",
      Jn = "$initial_referrer_info",
      wn = "$initial_person_info",
      Zn = "$epp",
      bn = "$posthog_cookieless",
      Gn = "$cookieless_mode",
      sn = "$sdk_debug_extensions_init_method",
      cn = "$sdk_debug_extensions_init_time_ms",
      yn = "$sdk_debug_recording_script_not_loaded",
      Cn = "$sdk_debug_replay_stale_config",
      Mn = "$sdk_debug_replay_event_trigger_status",
      Dn = "$sdk_debug_replay_linked_flag_trigger_status",
      pn = "$sdk_debug_replay_matched_recording_trigger_groups",
      vn = "$sdk_debug_replay_pending_trigger_conditions",
      In = "$sdk_debug_replay_remote_trigger_matching_config",
      Sn = "$sdk_debug_replay_trigger_groups_count",
      kn = "$sdk_debug_replay_url_trigger_status",
      Un = "$session_recording_start_reason",
      Qn = "PostHog loadExternalDependency extension not found.",
      xn = "anonymous",
      an = "identified",
      Pn = "identified_only",
      En = "beforeunload",
      mn = "$pageview",
      Wn = "$pageleave",
      zn = "$identify",
      qn = "$groupidentify",
      An = "u" > typeof window ? window : void 0,
      Ne = "u" > typeof globalThis ? globalThis : An,
      ne = null == Ne ? void 0 : Ne.navigator,
      ee = null == Ne ? void 0 : Ne.document,
      te = null == Ne ? void 0 : Ne.location,
      Oe = null == Ne ? void 0 : Ne.fetch,
      Ve = (null == Ne ? void 0 : Ne.XMLHttpRequest) && "withCredentials" in new Ne.XMLHttpRequest ? Ne.XMLHttpRequest : void 0,
      ue = null == Ne ? void 0 : Ne.AbortController,
      Ke = null == Ne ? void 0 : Ne.CompressionStream,
      He = null == ne ? void 0 : ne.userAgent,
      Fe = "undefined" != typeof globalThis ? globalThis : An;
    Fe && "undefined" == typeof self && (Fe.self = Fe), Fe && "undefined" == typeof File && (Fe.File = function() {});
    const fe = null != An ? An : {};
    var re = function(NN) {
        return NN.AnonymousId = "anonymous_id", NN.DistinctId = "distinct_id", NN.Props = "props", NN.EnablePersonProcessing = "enable_person_processing", NN.PersonMode = "person_mode", NN.FeatureFlagDetails = "feature_flag_details", NN.FeatureFlags = "feature_flags", NN.FeatureFlagPayloads = "feature_flag_payloads", NN.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", NN.BootstrapFeatureFlags = "bootstrap_feature_flags", NN.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", NN.OverrideFeatureFlags = "override_feature_flags", NN.Queue = "queue", NN.AiQueue = "ai_queue", NN.AiCaptureQueue = "ai_capture_queue", NN.LogsQueue = "logs_queue", NN.OptedOut = "opted_out", NN.SessionId = "session_id", NN.SessionStartTimestamp = "session_start_timestamp", NN.SessionLastTimestamp = "session_timestamp", NN.PersonProperties = "person_properties", NN.GroupProperties = "group_properties", NN.InstalledAppBuild = "installed_app_build", NN.InstalledAppVersion = "installed_app_version", NN.SessionReplay = "session_replay", NN.PushRegistered = "push_registered", NN.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", NN.SurveyLastSeenDate = "survey_last_seen_date", NN.SurveysInProgress = "surveys_in_progress", NN.SurveysSeen = "surveys_seen", NN.Surveys = "surveys", NN.RemoteConfig = "remote_config", NN.FlagsEndpointWasHit = "flags_endpoint_was_hit", NN.DeviceId = "device_id", NN
      }({}),
      de = function(NN) {
        return NN.GZipJS = "gzip-js", NN.Base64 = "base64", NN
      }({});
    const Le = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      Be = ["token"];

    function je(NN, nN) {
      return -1 !== NN.indexOf(nN)
    }
    const Te = function(NN) {
        return NN.trim()
      },
      he = function(NN) {
        return NN.replace(/^\$/, "")
      };

    function Re(NN) {
      var nN;
      const eN = [];
      return null !== (nN = JSON.stringify(NN, (function(NN, nN) {
        if ("bigint" == typeof nN) return nN.toString();
        if ("function" != typeof nN && "symbol" != typeof nN) {
          if (nN instanceof Error) return {
            name: nN.name,
            message: nN.message,
            stack: nN.stack
          };
          if (nN && "object" == typeof nN) {
            for (; eN.length > 0 && eN[eN.length - 1] !== this;) eN.pop();
            if (eN.includes(nN)) return "[Circular]";
            eN.push(nN)
          }
          return nN
        }
      }))) && void 0 !== nN ? nN : "null"
    }
    const Xe = Object.prototype,
      Ye = Xe.hasOwnProperty,
      ge = Xe.toString,
      Je = Array.isArray || function(NN) {
        return "[object Array]" === ge.call(NN)
      },
      ie = NN => "function" == typeof NN,
      we = NN => NN === Object(NN) && !Je(NN),
      Ze = NN => {
        if (we(NN)) {
          for (const nN in NN)
            if (Ye.call(NN, nN)) return !1;
          return !0
        }
        return !1
      },
      be = NN => void 0 === NN,
      Ge = NN => "[object String]" == ge.call(NN),
      se = NN => Ge(NN) && 0 === NN.trim().length,
      ce = NN => null === NN,
      oe = NN => be(NN) || ce(NN),
      ye = NN => "[object Number]" == ge.call(NN) && NN == NN,
      Ce = NN => ye(NN) && NN > 0,
      Me = NN => "[object Boolean]" === ge.call(NN),
      De = NN => je(Le, NN),
      pe = NN => je(Be, NN);

    function ve(NN) {
      return null === NN || "object" != typeof NN
    }

    function Ie(NN, nN) {
      return {}.toString.call(NN) === `[object ${nN}]`
    }

    function Se(NN) {
      switch ({}.toString.call(NN)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return Ue(NN, Error)
      }
    }

    function ke(NN) {
      return "u" > typeof Event && Ue(NN, Event)
    }

    function Ue(NN, nN) {
      try {
        return NN instanceof nN
      } catch (NN) {
        return !1
      }
    }
    const Qe = [!0, "true", 1, "1", "yes"],
      le = NN => je(Qe, NN),
      xe = [!1, "false", 0, "0", "no"];

    function ae(NN, nN, eN, tN, ON, VN, uN) {
      try {
        var KN = NN[VN](uN),
          HN = KN.value
      } catch (NN) {
        return void eN(NN)
      }
      KN.done ? nN(HN) : Promise.resolve(HN).then(tN, ON)
    }

    function Pe(NN) {
      return function() {
        var nN = this,
          eN = arguments;
        return new Promise((function(tN, ON) {
          var VN = NN.apply(nN, eN);

          function uN(NN) {
            ae(VN, tN, ON, uN, KN, "next", NN)
          }

          function KN(NN) {
            ae(VN, tN, ON, uN, KN, "throw", NN)
          }
          uN(void 0)
        }))
      }
    }
    const Ee = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      me = new Map,
      We = function(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!NN) return !1;
        const eN = function(NN, nN) {
            let eN = "";
            for (let tN = 0; nN.length > tN; tN++) {
              const NN = nN[tN];
              eN += NN.length + ":" + NN
            }
            return NN.length + ":" + NN + "|" + nN.length + ":" + eN
          }(NN, nN),
          tN = me.get(eN);
        if (void 0 !== tN) return tN;
        const ON = NN.toLowerCase(),
          VN = Ee.concat(nN).some((NN => -1 !== ON.indexOf(NN.toLowerCase())));
        return 256 > me.size || me.clear(), me.set(eN, VN), VN
      };

    function ze(NN, nN, eN, tN, ON) {
      return nN > eN && (tN.warn("min cannot be greater than max."), nN = eN), ye(NN) ? NN > eN ? (tN.warn(" cannot be  greater than max: " + eN + ". Using max value instead."), eN) : nN > NN ? (tN.warn(" cannot be less than min: " + nN + ". Using min value instead."), nN) : NN : (tN.warn(" must be a number. using max or fallback. max: " + eN + ", fallback: " + ON), ze(null != ON ? ON : eN, nN, eN, tN))
    }
    var qe = class {
      constructor(NN) {
        this._buckets = {}, this._onBucketRateLimited = NN._onBucketRateLimited, this._bucketSize = ze(NN.bucketSize, 0, 100, NN._logger), this._refillRate = ze(NN.refillRate, 0, this._bucketSize, NN._logger), this._refillInterval = ze(NN.refillInterval, 0, 864e5, NN._logger)
      }
      _applyRefill(NN, nN) {
        const eN = Math.floor((nN - NN.lastAccess) / this._refillInterval);
        eN > 0 && (NN.tokens = Math.min(NN.tokens + eN * this._refillRate, this._bucketSize), NN.lastAccess = NN.lastAccess + eN * this._refillInterval)
      }
      consumeRateLimit(NN) {
        var nN;
        const eN = Date.now(),
          tN = String(NN);
        let ON = this._buckets[tN];
        return ON ? this._applyRefill(ON, eN) : (ON = {
          tokens: this._bucketSize,
          lastAccess: eN
        }, this._buckets[tN] = ON), 0 === ON.tokens || (ON.tokens--, 0 === ON.tokens && (null === (nN = this._onBucketRateLimited) || void 0 === nN || nN.call(this, NN)), 0 === ON.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const Ae = "Mobile",
      Nt = "Android",
      nt = "Tablet",
      et = "Android Tablet",
      tt = "iPad",
      Ot = "Apple Watch",
      Vt = "Safari",
      ut = "BlackBerry",
      Kt = "Samsung Internet",
      Ht = "Chrome",
      Ft = "Chrome iOS",
      ft = "Internet Explorer",
      rt = "Internet Explorer Mobile",
      dt = "Opera",
      Lt = "Microsoft Edge",
      Bt = "Firefox",
      jt = "Firefox iOS",
      Tt = "Nintendo",
      ht = "PlayStation",
      Rt = "Xbox",
      Xt = "Android Mobile",
      Yt = "Mobile Safari",
      gt = "Windows",
      Jt = "Windows Phone",
      it = "Nokia",
      wt = "Ouya",
      Zt = "Generic " + Ae.toLowerCase(),
      bt = "Generic " + nt.toLowerCase(),
      Gt = "Konqueror",
      st = "Oculus Browser",
      ct = "Vivaldi",
      ot = "Yandex",
      yt = "Whale",
      Ct = "DuckDuckGo",
      Mt = "Pale Moon",
      Dt = "Waterfox",
      pt = "Brave",
      vt = "Claude",
      It = "Codex",
      St = "ChatGPT",
      kt = "Google Search App",
      Ut = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      Qt = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      lt = new RegExp(Rt, "i"),
      xt = new RegExp("PlayStation \\w+", "i"),
      Pt = new RegExp("Nintendo \\w+", "i"),
      Et = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      mt = {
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
      Wt = function(NN, nN, eN, tN) {
        nN = nN || "";
        const ON = function(NN) {
          return (null == NN ? void 0 : NN.brave) ? pt : null
        }(eN);
        return ON || ((null == tN ? void 0 : tN.detectGoogleSearchApp) && je(NN, "GSA/") ? kt : je(NN, " OPR/") && je(NN, "Mini") ? "Opera Mini" : je(NN, " OPR/") ? dt : Et.test(NN) ? ut : je(NN, "IEMobile") || je(NN, "WPDesktop") ? rt : je(NN, "OculusBrowser") ? st : je(NN, "SamsungBrowser") ? Kt : je(NN, "Edge") || je(NN, "Edg/") ? Lt : je(NN, "Vivaldi/") ? ct : je(NN, "YaBrowser/") ? ot : je(NN, "Whale/") ? yt : je(NN, "DuckDuckGo/") || je(NN, "Ddg/") ? Ct : je(NN, "Claude/") ? vt : je(NN, "Codex/") ? It : je(NN, "ChatGPT/") ? St : je(NN, "FBIOS") ? "Facebook Mobile" : je(NN, "UCWEB") || je(NN, "UCBrowser") ? "UC Browser" : je(NN, "CriOS") ? Ft : je(NN, "CrMo") || je(NN, Ht) ? Ht : je(NN, Nt) && je(NN, Vt) ? Xt : je(NN, "FxiOS") ? jt : je(NN.toLowerCase(), Gt.toLowerCase()) ? Gt : je(NN, "Brave/") ? pt : ((NN, nN) => nN && je(nN, "Apple") || function(NN) {
          return je(NN, Vt) && !je(NN, Ht) && !je(NN, Nt)
        }(NN))(NN, nN) ? je(NN, Ae) ? Yt : Vt : je(NN, "PaleMoon/") ? Mt : je(NN, "Waterfox/") ? Dt : je(NN, Bt) ? Bt : je(NN, "MSIE") || je(NN, "Trident/") ? ft : je(NN, "Gecko") ? Bt : "")
      },
      zt = {
        [rt]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [Lt]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [Ht]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [Ft]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [Vt]: [Ut],
        [Yt]: [Ut],
        [dt]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [Bt]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [jt]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [Gt]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [ut]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), Ut],
        [Xt]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [Kt]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [st]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [ct]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [ot]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [yt]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [pt]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [vt]: [Qt],
        [It]: [Qt],
        [St]: [Qt],
        [Ct]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [Mt]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [Dt]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [kt]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [ft]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      qt = function(NN, nN, eN, tN) {
        const ON = Wt(NN, nN, eN, tN),
          VN = zt[ON];
        if (be(VN)) return null;
        for (let uN = 0; VN.length > uN; uN++) {
          const nN = NN.match(VN[uN]);
          if (nN) return parseFloat(nN[nN.length - 2])
        }
        return null
      },
      At = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), NN => [Rt, NN && NN[1] || ""]],
        [new RegExp(Tt, "i"), [Tt, ""]],
        [new RegExp(ht, "i"), [ht, ""]],
        [Et, [ut, ""]],
        [new RegExp(gt, "i"), (NN, nN) => {
          if (/Phone/.test(nN) || /WPDesktop/.test(nN)) return [Jt, ""];
          if (new RegExp(Ae).test(nN) && !/IEMobile\b/.test(nN)) return ["Windows Mobile", ""];
          const eN = /Windows NT ([0-9.]+)/i.exec(nN);
          if (eN && eN[1]) {
            let NN = mt[eN[1]] || "";
            return /arm/i.test(nN) && (NN = "RT"), [gt, NN]
          }
          return [gt, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, NN => NN && NN[3] ? ["iOS", [NN[3], NN[4], NN[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, NN => {
          let nN = "";
          return NN && NN.length >= 3 && (nN = be(NN[2]) ? NN[3] : NN[2]), ["watchOS", nN]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), NN => NN && NN[2] ? [Nt, [NN[2], NN[3], NN[4] || "0"].join(".")] : [Nt, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, NN => {
          const nN = ["Mac OS X", ""];
          return NN && NN[1] && (nN[1] = [NN[1], NN[2], NN[3] || "0"].join(".")), nN
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      NO = function(NN) {
        for (let nN = 0; At.length > nN; nN++) {
          const [eN, tN] = At[nN], ON = eN.exec(NN), VN = ON && (ie(tN) ? tN(ON, NN) : tN);
          if (VN) return VN
        }
        return ["", ""]
      },
      nO = function(NN) {
        return Pt.test(NN) ? Tt : xt.test(NN) ? ht : lt.test(NN) ? Rt : new RegExp(wt, "i").test(NN) ? wt : new RegExp("(Windows Phone|WPDesktop)", "i").test(NN) ? Jt : /iPad/.test(NN) ? tt : /iPod/.test(NN) ? "iPod Touch" : /iPhone/.test(NN) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(NN) ? Ot : Et.test(NN) ? ut : /(kobo)\s(ereader|touch)/i.test(NN) ? "Kobo" : new RegExp(it, "i").test(NN) ? it : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(NN) || /(kf[a-z]+)( bui|\)).+silk\//i.test(NN) ? "Kindle Fire" : /(Android|ZTE)/i.test(NN) ? new RegExp(Ae).test(NN) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(NN) || /pixel[\daxl ]{1,6}/i.test(NN) && !/pixel c/i.test(NN) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(NN) || /lmy47v/i.test(NN) && !/QTAQZ3/i.test(NN) ? Nt : et : new RegExp("(pda|Mobile)", "i").test(NN) ? Zt : new RegExp(nt, "i").test(NN) && !new RegExp("Tablet pc", "i").test(NN) ? bt : ""
      },
      eO = function(NN, nN) {
        var eN;
        const tN = nO(NN);
        return tN === tt || tN === et || "Kobo" === tN || "Kindle Fire" === tN || tN === bt ? nt : tN === Tt || tN === Rt || tN === ht || tN === wt ? "Console" : tN === Ot ? "Wearable" : tN ? Ae : "Android" === (null == nN ? void 0 : nN.userAgentDataPlatform) && (null !== (eN = null == nN ? void 0 : nN.maxTouchPoints) && void 0 !== eN ? eN : 0) > 0 ? 600 > Math.min(null !== (ON = null == nN ? void 0 : nN.screenWidth) && void 0 !== ON ? ON : 0, null !== (VN = null == nN ? void 0 : nN.screenHeight) && void 0 !== VN ? VN : 0) / (null !== (uN = null == nN ? void 0 : nN.devicePixelRatio) && void 0 !== uN ? uN : 1) ? Ae : nt : "Desktop";
        var ON, VN, uN
      },
      tO = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      OO = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", tO],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", tO],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", tO],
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
      VO = "[Truncated]",
      uO = "[Unserializable]";

    function KO(NN) {
      let nN = "";
      for (let eN = 0; NN.length > eN; eN++) {
        const tN = NN.charCodeAt(eN);
        if (55296 > tN || tN > 56319) nN += 56320 > tN || tN > 57343 ? NN[eN] : "\ufffd";
        else {
          const tN = NN.charCodeAt(eN + 1);
          56320 > tN || tN > 57343 ? nN += "\ufffd" : (nN += NN[eN] + NN[eN + 1], eN++)
        }
      }
      return nN
    }

    function HO(NN, nN) {
      if (!nN) return NN;
      let eN = [];
      try {
        eN = Object.keys(nN)
      } catch (NN) {
        eN = []
      }
      for (const tN of eN) {
        let eN;
        try {
          eN = nN[tN]
        } catch (NN) {
          eN = uO
        }
        Object.defineProperty(NN, tN, {
          value: eN,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return NN
    }
    Date, Date;
    const FO = 3e5;
    var fO = class {
      record(NN) {
        if ("too-large" === NN.kind) return;
        if ("retry-later" !== NN.kind) return void this.reset();
        if (!NN.retryAfterMs) return;
        const nN = this.isOpen(),
          eN = Date.now(),
          tN = Math.min(NN.retryAfterMs, FO);
        if (!nN) return this._installedAt = eN, void(this._until = eN + tN);
        this._until = Math.max(this._until, Math.min(eN + tN, this._installedAt + FO))
      }
      remainingMs() {
        const NN = Date.now();
        if (this._installedAt - 5e3 > NN) return this.reset(), 0;
        const nN = Math.min(FO, Math.max(0, this._until - NN));
        return 0 === nN && this.reset(), nN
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
    const rO = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function dO(NN, nN) {
      return "string" == typeof(eN = NN) && rO.test(eN) ? NN : nN();
      var eN
    }

    function LO(NN, nN) {
      const eN = new Error(nN);
      try {
        Object.defineProperty(eN, "name", {
          value: NN,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (NN) {}
      return eN
    }

    function BO(NN) {
      return NN ? NN.split("#")[0] : NN
    }

    function jO(NN) {
      try {
        return NN()
      } catch (NN) {
        return
      }
    }

    function TO(NN, nN) {
      const eN = setTimeout(NN, nN);
      return null != eN && eN.unref && (null == eN || eN.unref()), eN
    }

    function hO(NN, nN, eN) {
      return RO.apply(this, arguments)
    }

    function RO() {
      return (RO = Pe((function*(NN, nN, eN) {
        let tN;
        try {
          return yield Promise.race([NN, new Promise(((NN, ON) => {
            tN = TO((() => {
              try {
                null == eN || eN(), NN()
              } catch (NN) {
                ON(NN)
              }
            }), nN)
          }))])
        } finally {
          clearTimeout(tN)
        }
      }))).apply(this, arguments)
    }

    function XO(NN) {
      return XO = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, XO(NN)
    }

    function YO(NN, nN, eN) {
      return (nN = function(NN) {
        var nN = function(NN) {
          if ("object" != XO(NN) || !NN) return NN;
          var nN = NN[Symbol.toPrimitive];
          if (void 0 !== nN) {
            var eN = nN.call(NN, "string");
            if ("object" != XO(eN)) return eN;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(NN)
        }(NN);
        return "symbol" == XO(nN) ? nN : nN + ""
      }(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function gO(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function JO(NN) {
      for (var nN = 1; arguments.length > nN; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? gO(Object(eN), !0).forEach((function(nN) {
          YO(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : gO(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }
    let iO, wO, ZO, bO;

    function GO(NN) {
      var nN;
      const eN = globalThis._posthogChunkIds,
        tN = globalThis._debugIds;
      if (!eN && !tN) return;
      const ON = eN ? Object.keys(eN) : [],
        VN = tN ? Object.keys(tN) : [];
      if (bO && sO(eN, ON, wO) && sO(tN, VN, ZO)) return bO;
      wO = eN ? JO({}, eN) : void 0, ZO = tN ? JO({}, tN) : void 0, bO = {}, null !== (nN = iO) && void 0 !== nN || (iO = {});
      const uN = (nN, eN) => {
        for (const ON of nN) {
          const nN = eN[ON];
          if (!nN) continue;
          const VN = null == iO ? void 0 : iO[ON];
          if (VN) {
            bO[VN] = nN;
            continue
          }
          const uN = NN(ON);
          for (let NN = uN.length - 1; NN >= 0; NN--) {
            var tN;
            const eN = null === (tN = uN[NN]) || void 0 === tN ? void 0 : tN.filename;
            if (eN) {
              bO[eN] = nN, iO[ON] = eN;
              break
            }
          }
        }
      };
      return tN && uN(VN, tN), eN && uN(ON, eN), bO
    }

    function sO(NN, nN, eN) {
      return NN && eN ? nN.length === Object.keys(eN).length && nN.every((nN => NN[nN] === eN[nN])) : NN === eN
    }
    var cO = class {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = NN, this.stackParser = nN, this.modifiers = eN
      }
      buildFromUnknown(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const eN = nN && nN.mechanism || {
            handled: !0,
            type: "generic"
          },
          tN = this.buildCoercingContext(eN, nN, 0).apply(NN),
          ON = this.buildParsingContext(nN),
          VN = this.parseStacktrace(tN, ON);
        return {
          $exception_list: this.convertToExceptionList(VN, eN),
          $exception_level: "error"
        }
      }
      modifyFrames(NN) {
        var nN = this;
        return Pe((function*() {
          for (const eN of NN) eN.stacktrace && eN.stacktrace.frames && Je(eN.stacktrace.frames) && (eN.stacktrace.frames = yield nN.applyModifiers(eN.stacktrace.frames));
          return NN
        }))()
      }
      coerceFallback(NN) {
        var nN;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (nN = NN.syntheticException) || void 0 === nN ? void 0 : nN.stack,
          synthetic: !0
        }
      }
      parseStacktrace(NN, nN) {
        var eN;
        let tN, ON;
        if (null != NN.cause && (tN = this.parseStacktrace(NN.cause, nN)), "" != NN.stack && null != NN.stack) try {
          ON = this.applyChunkIds(this.stackParser(NN.stack, NN.synthetic ? nN.skipFirstLines : 0), nN.chunkIdMap)
        } catch (NN) {}
        return JO(JO({}, NN), {}, {
          cause: tN,
          stack: ON,
          errors: null === (eN = NN.errors) || void 0 === eN ? void 0 : eN.map((NN => this.parseStacktrace(NN, nN)))
        })
      }
      applyChunkIds(NN, nN) {
        return NN.map((NN => (NN.filename && nN && (NN.chunk_id = nN[NN.filename]), NN)))
      }
      applyCoercers(NN, nN) {
        for (const eN of this.coercers)
          if (eN.match(NN)) return eN.coerce(NN, nN);
        return this.coerceFallback(nN)
      }
      applyModifiers(NN) {
        var nN = this;
        return Pe((function*() {
          let eN = NN;
          for (const NN of nN.modifiers) eN = yield NN(eN);
          return eN
        }))()
      }
      convertToExceptionList(NN, nN) {
        const eN = [],
          tN = (NN, ON, VN) => {
            var uN;
            const KN = eN.length,
              HN = void 0 === ON ? JO(JO({
                type: "string" == typeof nN.type && nN.type.length > 0 ? nN.type : "generic"
              }, "boolean" == typeof nN.handled ? {
                handled: nN.handled
              } : void 0 === nN.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof nN.synthetic ? nN.synthetic : NN.synthetic,
                exception_id: KN
              }) : {
                type: "chained",
                source: VN,
                synthetic: NN.synthetic,
                exception_id: KN,
                parent_id: ON
              },
              FN = {
                type: NN.type,
                value: NN.value,
                mechanism: HN
              };
            NN.stack && (FN.stacktrace = {
              type: "raw",
              frames: NN.stack
            }), eN.push(FN), NN.cause && tN(NN.cause, KN, "cause");
            for (const nN of null !== (uN = NN.errors) && void 0 !== uN ? uN : []) tN(nN, KN, "member")
          };
        return tN(NN), eN
      }
      buildParsingContext(NN) {
        var nN;
        return {
          chunkIdMap: GO(this.stackParser),
          skipFirstLines: null !== (nN = NN.skipFirstLines) && void 0 !== nN ? nN : 1
        }
      }
      getAggregateErrors(NN) {
        try {
          if (Se(NN)) {
            let eN = Object.getPrototypeOf(NN);
            for (let tN = 0; eN && 100 > tN; tN++) {
              var nN;
              const tN = null === (nN = Object.getOwnPropertyDescriptor(eN, "constructor")) || void 0 === nN ? void 0 : nN.value;
              if ("function" == typeof tN && "AggregateError" === tN.name) {
                const nN = NN.errors;
                return Je(nN) ? nN : void 0
              }
              eN = Object.getPrototypeOf(eN)
            }
          }
        } catch (NN) {}
      }
      buildCoercingContext(NN, nN) {
        var eN = this;
        let tN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          ON = 0,
          VN = 0,
          uN = !1;
        const KN = new Set,
          HN = [],
          FN = {},
          fN = function(NN, nN) {
            let tN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const fN = rN(nN, tN),
              dN = fN.apply;
            if (fN.apply = nN => {
                HN.push(NN);
                try {
                  return dN(nN)
                } finally {
                  HN.pop()
                }
              }, tN > 4 || tN > 0 && -1 !== HN.indexOf(NN)) return eN.coerceFallback(fN);
            const LN = "object" == typeof NN && null !== NN || "function" == typeof NN;
            if (0 === tN && ON >= 50 || LN && KN.has(NN)) return;
            LN && KN.add(NN), 0 === tN && ON++;
            const BN = eN.getAggregateErrors(NN);
            let jN, TN;
            uN || (uN = !!BN);
            try {
              if (jN = eN.applyCoercers(NN, fN), !jN) throw FN
            } catch (NN) {
              if (NN === FN) return void(0 === tN && ON--);
              if (!uN) throw NN;
              jN = eN.coerceFallback(fN)
            }
            if (!BN || ON >= 50) return jN;
            try {
              TN = BN.length
            } catch (NN) {
              return jN
            }
            if (!Number.isInteger(TN) || 0 > TN || TN > 4294967295) return jN;
            const hN = [];
            for (let uN = 0; 50 > ON && 1e3 > VN && TN > uN; uN++) {
              let tN;
              VN++;
              try {
                tN = fN.next(BN[uN])
              } catch (NN) {
                ON++, tN = eN.coerceFallback(rN(nN + 1))
              }
              tN && hN.push(tN)
            }
            return JO(JO({}, jN), {}, {
              errors: hN
            })
          },
          rN = function(eN) {
            let tN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return JO(JO({}, nN), {}, {
              syntheticException: 0 == eN ? nN.syntheticException : void 0,
              mechanism: 0 == eN ? NN : {},
              apply(NN) {
                const nN = fN(NN, eN, tN + 1);
                if (!nN) throw FN;
                return nN
              },
              next: NN => fN(NN, eN + 1)
            })
          },
          dN = rN(tN);
        return JO(JO({}, dN), {}, {
          apply: NN => {
            var nN;
            return null !== (nN = fN(NN, tN)) && void 0 !== nN ? nN : this.coerceFallback(dN)
          }
        })
      }
    };
    const oO = /^([a-z][a-z0-9.+-]+):/i,
      yO = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function CO(NN) {
      if (!NN || "<anonymous>" === NN) return !1;
      const nN = oO.exec(NN);
      return !nN || yO.includes(nN[1].toLowerCase())
    }

    function MO(NN, nN, eN, tN, ON) {
      const VN = {
        platform: NN,
        filename: nN,
        function: "<anonymous>" === eN ? "?" : eN,
        in_app: CO(nN)
      };
      return be(tN) || (VN.lineno = tN), be(ON) || (VN.colno = ON), VN
    }
    const DO = (NN, nN) => {
        const eN = -1 !== NN.indexOf("safari-extension"),
          tN = -1 !== NN.indexOf("safari-web-extension");
        return eN || tN ? [-1 !== NN.indexOf("@") ? NN.split("@")[0] : "?", eN ? `safari-extension:${nN}` : `safari-web-extension:${nN}`] : [NN, nN]
      },
      pO = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      vO = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      IO = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      SO = (NN, nN) => {
        const eN = pO.exec(NN);
        if (eN) {
          const [, NN, tN, ON] = eN;
          return MO(nN, NN, "?", +tN, +ON)
        }
        const tN = vO.exec(NN);
        if (tN) {
          if (tN[2] && 0 === tN[2].indexOf("eval")) {
            const NN = IO.exec(tN[2]);
            NN && (tN[2] = NN[1], tN[3] = NN[2], tN[4] = NN[3])
          }
          const [NN, eN] = DO(tN[1] || "?", tN[2]);
          return MO(nN, eN, NN, tN[3] ? +tN[3] : void 0, tN[4] ? +tN[4] : void 0)
        }
      },
      kO = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      UO = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      QO = (NN, nN) => {
        const eN = kO.exec(NN);
        if (eN) {
          if (eN[3] && eN[3].indexOf(" > eval") > -1) {
            const NN = UO.exec(eN[3]);
            NN && (eN[1] = eN[1] || "eval", eN[3] = NN[1], eN[4] = NN[2], eN[5] = "")
          }
          let NN = eN[3],
            tN = eN[1] || "?";
          return [tN, NN] = DO(tN, NN), MO(nN, NN, tN, eN[4] ? +eN[4] : void 0, eN[5] ? +eN[5] : void 0)
        }
      },
      lO = /\(error: (.*)\)/;

    function xO(NN, nN) {
      return NN.filename === nN.filename && NN.function === nN.function && NN.module === nN.module && NN.lineno === nN.lineno && NN.colno === nN.colno
    }

    function aO(NN) {
      for (let nN = 1; 10 >= nN; nN++) {
        const eN = NN.length - 2 * nN;
        if (0 > eN) break;
        let tN = !0;
        for (let ON = 0; nN > ON; ON++)
          if (!xO(NN[eN + ON], NN[eN + nN + ON])) {
            tN = !1;
            break
          } if (tN) {
          for (let tN = 0; nN > tN; tN++) NN[eN + tN] = NN[eN + nN + tN];
          return NN.length = eN + nN, {
            start: eN,
            length: nN
          }
        }
      }
    }

    function PO(NN, nN) {
      const eN = nN.start + nN.length,
        tN = mO(NN, nN);
      tN && NN.splice(eN + tN === NN.length ? eN : nN.start, tN)
    }

    function EO(NN, nN) {
      let eN = nN.start;
      for (; eN > 0 && xO(NN[eN - 1], NN[eN - 1 + nN.length]);) eN--;
      return nN.start - eN
    }

    function mO(NN, nN) {
      const eN = nN.start + nN.length;
      let tN = eN;
      for (; NN.length > tN && xO(NN[tN], NN[tN - nN.length]);) tN++;
      return tN - eN
    }

    function WO(NN, nN) {
      const eN = nN[0];
      let tN = NN.length - (eN ? EO(NN, eN) : 0);
      for (const ON of nN) tN -= mO(NN, ON);
      return tN
    }

    function zO(NN, nN, eN) {
      for (let tN = 0; NN.length > tN; tN++) {
        const ON = NN[(nN + tN) % NN.length],
          VN = NN[(eN + tN) % NN.length];
        if (ON !== VN) return VN > ON
      }
      return !1
    }
    var qO = class {
        match(NN) {
          return this.isDOMException(NN) || this.isDOMError(NN)
        }
        coerce(NN, nN) {
          const eN = Ge(NN.stack);
          return {
            type: this.getType(NN),
            value: this.getValue(NN),
            stack: eN ? NN.stack : void 0,
            cause: NN.cause ? nN.next(NN.cause) : void 0,
            synthetic: !1
          }
        }
        getType(NN) {
          return this.isDOMError(NN) ? "DOMError" : "DOMException"
        }
        getValue(NN) {
          const nN = NN.name || (this.isDOMError(NN) ? "DOMError" : "DOMException");
          return NN.message ? `${nN}: ${NN.message}` : nN
        }
        isDOMException(NN) {
          return Ie(NN, "DOMException")
        }
        isDOMError(NN) {
          return Ie(NN, "DOMError")
        }
      },
      AO = class {
        match(NN) {
          return Se(NN)
        }
        coerce(NN, nN) {
          var eN;
          const tN = this.getStack(NN),
            ON = void 0 === tN ? null === (eN = nN.syntheticException) || void 0 === eN ? void 0 : eN.stack : void 0,
            VN = !!ON;
          return {
            type: this.getType(NN),
            value: this.getMessage(NN, nN),
            stack: null != tN ? tN : ON,
            cause: NN.cause ? nN.next(NN.cause) : void 0,
            synthetic: VN
          }
        }
        getType(NN) {
          return NN.name || NN.constructor.name
        }
        getMessage(NN, nN) {
          const eN = NN.message;
          return String(eN.error && "string" == typeof eN.error.message ? eN.error.message : eN)
        }
        getStack(NN) {
          try {
            const nN = NN.stacktrace;
            if ("string" == typeof nN && nN.length > 0) return nN;
            const eN = NN.stack;
            return "string" == typeof eN && eN.length > 0 ? eN : void 0
          } catch (NN) {
            return
          }
        }
      },
      NV = class {
        match(NN) {
          return !!Ie(NN, "ErrorEvent") && (null != NN.error || this._hasUsableMessage(NN))
        }
        coerce(NN, nN) {
          var eN;
          if (null != NN.error) return nN.apply(NN.error);
          const tN = nN.apply(NN.message);
          return JO(JO({}, tN), {}, {
            stack: null !== (eN = this._buildLocationStack(NN)) && void 0 !== eN ? eN : tN.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(NN) {
          return Ge(NN.message) && NN.message.length > 0
        }
        _buildLocationStack(NN) {
          var nN, eN;
          const tN = NN,
            ON = null !== (nN = tN.lineno) && void 0 !== nN ? nN : 0,
            VN = null !== (eN = tN.colno) && void 0 !== eN ? eN : 0;
          if (Ge(tN.filename) && 0 !== tN.filename.length && 0 !== ON) return `Error\n    at ${tN.filename}:${ON}:${VN}`
        }
      };
    const nV = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var eV = class {
      match(NN) {
        return "string" == typeof NN
      }
      coerce(NN, nN) {
        var eN;
        const [tN, ON] = this.getInfos(NN);
        return {
          type: null != tN ? tN : "Error",
          value: null != ON ? ON : NN,
          stack: null === (eN = nN.syntheticException) || void 0 === eN ? void 0 : eN.stack,
          synthetic: !0
        }
      }
      getInfos(NN) {
        let nN = "Error",
          eN = NN;
        const tN = NN.match(nV);
        return tN && (nN = tN[1], eN = tN[2]), [nN, eN]
      }
    };
    const tV = ["fatal", "error", "warning", "log", "info", "debug"];

    function OV(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const eN = Object.keys(NN);
      if (eN.sort(), !eN.length) return "[object has no keys]";
      for (let tN = eN.length; tN > 0; tN--) {
        const NN = eN.slice(0, tN).join(", ");
        if (nN >= NN.length) return tN === eN.length ? NN : NN.length > nN ? `${NN.slice(0,nN)}...` : NN
      }
      return ""
    }
    var VV = class {
        match(NN) {
          return "object" == typeof NN && null !== NN
        }
        coerce(NN, nN) {
          var eN, tN;
          const ON = this.getErrorPropertyFromObject(NN);
          return ON ? nN.apply(ON) : {
            type: this.getType(NN),
            value: this.getValue(NN),
            stack: null !== (eN = this.getStack(NN)) && void 0 !== eN ? eN : null === (tN = nN.syntheticException) || void 0 === tN ? void 0 : tN.stack,
            level: this.isSeverityLevel(NN.level) ? NN.level : "error",
            synthetic: !0
          }
        }
        getType(NN) {
          if (ke(NN)) return NN.constructor.name;
          const nN = "name" in NN ? NN.name : void 0;
          return Ge(nN) && !se(nN) ? nN : "Error"
        }
        getValue(NN) {
          if ("name" in NN && "string" == typeof NN.name) {
            let nN = `'${NN.name}' captured as exception`;
            return "message" in NN && "string" == typeof NN.message && (nN += ` with message: '${NN.message}'`), nN
          }
          if ("message" in NN && "string" == typeof NN.message) return NN.message;
          const nN = this.getObjectClassName(NN);
          return `${nN&&"Object"!==nN?`'${nN}'`:"Object"} captured as exception with keys: ${OV(NN)}`
        }
        isSeverityLevel(NN) {
          return Ge(NN) && !se(NN) && tV.indexOf(NN) >= 0
        }
        getStack(NN) {
          try {
            return Ge(NN.stacktrace) && NN.stacktrace.length > 0 ? NN.stacktrace : Ge(NN.stack) && NN.stack.length > 0 ? NN.stack : void 0
          } catch (NN) {
            return
          }
        }
        getErrorPropertyFromObject(NN) {
          for (const nN in NN)
            if ({}.hasOwnProperty.call(NN, nN)) {
              const eN = NN[nN];
              if (Se(eN)) return eN
            }
        }
        getObjectClassName(NN) {
          try {
            const nN = Object.getPrototypeOf(NN);
            return nN ? nN.constructor.name : void 0
          } catch (NN) {
            return
          }
        }
      },
      uV = class {
        match(NN) {
          return ke(NN)
        }
        coerce(NN, nN) {
          var eN;
          const tN = NN.constructor.name;
          return {
            type: tN,
            value: `${tN} captured as exception with keys: ${OV(NN)}`,
            stack: null === (eN = nN.syntheticException) || void 0 === eN ? void 0 : eN.stack,
            synthetic: !0
          }
        }
      },
      KV = class {
        match(NN) {
          return ve(NN)
        }
        coerce(NN, nN) {
          var eN;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(NN)}`,
            stack: null === (eN = nN.syntheticException) || void 0 === eN ? void 0 : eN.stack,
            synthetic: !0
          }
        }
      },
      HV = class {
        match(NN) {
          return Ie(NN, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(NN)
        }
        isCustomEventWrappingRejection(NN) {
          if (!ke(NN)) return !1;
          try {
            const nN = NN.detail;
            return null != nN && "object" == typeof nN && "reason" in nN
          } catch (NN) {
            return !1
          }
        }
        coerce(NN, nN) {
          var eN;
          const tN = this.getUnhandledRejectionReason(NN);
          return ve(tN) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(tN)}`,
            stack: null === (eN = nN.syntheticException) || void 0 === eN ? void 0 : eN.stack,
            synthetic: !0
          } : nN.apply(tN)
        }
        getUnhandledRejectionReason(NN) {
          try {
            if ("reason" in NN) return NN.reason;
            if ("detail" in NN && null != NN.detail && "object" == typeof NN.detail && "reason" in NN.detail) return NN.detail.reason
          } catch (NN) {}
          return NN
        }
      };
    const FV = "$message",
      fV = "$timestamp",
      rV = new Set([FV, fV]),
      dV = {
        enabled: !0,
        max_bytes: 32768
      };

    function LV(NN) {
      var nN;
      return NN ? {
        enabled: null !== (nN = NN.enabled) && void 0 !== nN ? nN : dV.enabled,
        max_bytes: jV(NN.max_bytes, dV.max_bytes)
      } : JO({}, dV)
    }
    var BV = class {
      constructor(NN) {
        this._entries = [], this._totalBytes = 0, this._config = LV(NN)
      }
      setConfig(NN) {
        this._config = LV(NN), this._trimToMaxBytes()
      }
      add(NN) {
        const nN = function(NN) {
          let nN;
          try {
            nN = Re(NN)
          } catch (NN) {
            return
          }
          try {
            const NN = JSON.parse(nN);
            if (!we(NN)) return;
            const eN = NN,
              tN = eN[FV],
              ON = eN[fV];
            if (!Ge(tN) || 0 === tN.trim().length) return;
            if (!Ge(ON) && !ye(ON)) return;
            return {
              step: eN,
              json: nN
            }
          } catch (NN) {
            return
          }
        }(NN);
        if (!nN) return;
        const eN = function(NN) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(NN).length;
          const nN = encodeURIComponent(NN);
          let eN = 0;
          for (let tN = 0; nN.length > tN; tN++) "%" === nN[tN] ? (eN += 1, tN += 2) : eN += 1;
          return eN
        }(nN.json);
        eN > this._config.max_bytes || (this._entries.push({
          step: nN.step,
          bytes: eN
        }), this._totalBytes += eN, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((NN => NN.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const NN = this._entries.shift();
          NN && (this._totalBytes -= NN.bytes)
        }
      }
    };

    function jV(NN, nN) {
      if (!ye(NN) || 1 / 0 === NN || -1 / 0 === NN) return nN;
      const eN = Math.floor(NN);
      return 0 > eN ? nN : eN
    }
    const TV = NN => {
      if ("string" != typeof NN) return NN;
      try {
        return JSON.parse(NN)
      } catch (ON) {
        return NN
      }
    };

    function hV(NN) {
      return "string" == typeof NN || NN
    }

    function RV(NN) {
      return "string" == typeof NN ? NN : void 0
    }
    const XV = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      YV = "NativeGzipValidationError",
      gV = NN => NN.length >= 2 && 31 === NN[0] && 139 === NN[1],
      JV = (NN, nN) => NN === de.GZipJS || nN === de.GZipJS || "gzip" === nN,
      iV = NN => !(!NN || "object" != typeof NN) && "NotReadableError" === ("name" in NN ? String(NN.name) : "");
    let wV;
    const ZV = NN => {
        throw LO(YV, `Native gzip produced invalid output: ${NN}`)
      },
      bV = (GV = Pe((function*(NN, nN) {
        18 > NN.size && ZV("too-short");
        const eN = new Uint8Array(yield NN.slice(0, 10).arrayBuffer());
        gV(eN) && 8 === eN[2] || ZV("invalid-header");
        const tN = new DataView(yield NN.slice(NN.size - 8).arrayBuffer());
        tN.getUint32(0, !0) !== (NN => {
          const nN = (() => {
            if (wV) return wV;
            wV = [];
            for (let NN = 0; 256 > NN; NN++) {
              let nN = NN;
              for (let NN = 0; 8 > NN; NN++) nN = 1 & nN ? 3988292384 ^ nN >>> 1 : nN >>> 1;
              wV[NN] = nN >>> 0
            }
            return wV
          })();
          let eN = 4294967295;
          for (let tN = 0; NN.length > tN; tN++) eN = nN[255 & (eN ^ NN[tN])] ^ eN >>> 8;
          return (4294967295 ^ eN) >>> 0
        })(nN) && ZV("invalid-crc");
        const ON = nN.length >>> 0;
        tN.getUint32(4, !0) !== ON && ZV("invalid-size")
      })), function(NN, nN) {
        return GV.apply(this, arguments)
      });
    var GV;

    function sV() {
      return sV = Pe((function*(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          eN = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const nN = (new TextEncoder).encode(NN),
            eN = new globalThis.CompressionStream("gzip"),
            ON = eN.writable.getWriter(),
            VN = ON.write(nN).then((() => ON.close())).catch((tN = Pe((function*(NN) {
              try {
                yield ON.abort(NN)
              } catch (NN) {}
              throw NN
            })), function(NN) {
              return tN.apply(this, arguments)
            })),
            uN = new Response(eN.readable).blob(),
            [KN] = yield Promise.all([uN, VN]);
          return yield bV(KN, nN), KN
        } catch (NN) {
          if (null == eN ? void 0 : eN.rethrow) throw NN;
          return nN && console.error("Failed to gzip compress data", NN), null
        }
        var tN
      })), sV.apply(this, arguments)
    }

    function cV(NN, nN) {
      if (null == NN) return {};
      var eN, tN, ON = function(NN, nN) {
        if (null == NN) return {};
        var eN = {};
        for (var tN in NN)
          if ({}.hasOwnProperty.call(NN, tN)) {
            if (nN.includes(tN)) continue;
            eN[tN] = NN[tN]
          } return eN
      }(NN, nN);
      if (Object.getOwnPropertySymbols) {
        var VN = Object.getOwnPropertySymbols(NN);
        for (tN = 0; VN.length > tN; tN++) nN.includes(eN = VN[tN]) || {}.propertyIsEnumerable.call(NN, eN) && (ON[eN] = NN[eN])
      }
      return ON
    }
    const oV = "[redacted]",
      yV = /^[A-Za-z0-9+/\n\r]+=*$/,
      CV = /^[A-Za-z0-9_-]+={0,2}$/,
      MV = /[-_]/,
      DV = /^data:[^,\s]*;base64,/i,
      pV = /^[A-Za-z0-9+/_-]+={0,2}$/,
      vV = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      IV = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      SV = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      kV = /[\s<>"]/,
      UV = new RegExp(SV.source, "i"),
      QV = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      lV = new RegExp(`^${QV.source}`, "i"),
      xV = new RegExp(QV.source, "gi"),
      aV = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      PV = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      EV = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      mV = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      WV = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      zV = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      qV = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      AV = /\b\d(?:[ ./-]?\d){12,}\b/g,
      Nu = /\d+/g,
      nu = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      eu = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function tu(NN) {
      return function(NN) {
        return IV.test(NN)
      }(NN) || aV.test(NN) || PV.test(NN)
    }

    function Ou(NN) {
      return NN.split("&", 129).length > 128
    }

    function Vu(NN, nN, eN) {
      return tu(NN) || nN.includes(";") && function(NN) {
        return NN.split(";").some((NN => tu(NN.split("=", 1)[0])))
      }(nN) ? oV : UV.test(nN) ? eN ? ru(nN, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : oV : nN
    }

    function uu(NN, nN) {
      const eN = new URLSearchParams;
      let tN = !1,
        ON = !1;
      for (const [VN, uN] of new URLSearchParams(NN)) {
        const NN = du(VN),
          KN = du(uN);
        tN || (tN = NN !== VN || KN !== uN);
        const HN = Vu(NN, KN, nN);
        tN || (tN = HN !== KN), ON = tu(NN) || HN !== KN, eN.append(NN, HN)
      }
      return {
        changed: tN,
        lastFieldSensitive: ON,
        serialized: eN.toString()
      }
    }

    function Ku(NN, nN) {
      if (!NN.includes("=")) return {
        value: Hu(NN, nN),
        lastFieldSensitive: !1
      };
      const eN = uu(NN, nN);
      return {
        value: eN.changed ? eN.serialized : NN,
        lastFieldSensitive: eN.lastFieldSensitive
      }
    }

    function Hu(NN, nN) {
      return nN ? ru(NN, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : UV.test(NN) ? oV : NN
    }

    function Fu(NN, nN, eN) {
      return "#" === NN ? !nN.fragment && (nN.fragment = !0) : "?" === NN && (nN.fragment ? "=" !== eN && !nN.fragmentQuery && (nN.fragmentQuery = !0) : !nN.query && (nN.query = !0))
    }

    function fu(NN, nN) {
      var eN;
      if (NN.length > 8192 && lV.test(NN)) return oV;
      const {
        address: tN,
        suffix: ON
      } = nN.stripPunctuation ? function(NN) {
        let nN = NN.length;
        for (; nN > 0 && ".,;:!?)]}'".includes(NN[nN - 1]);) nN--;
        return {
          address: NN.slice(0, nN),
          suffix: NN.slice(nN)
        }
      }(NN) : {
        address: NN,
        suffix: ""
      };
      let VN;
      try {
        VN = new URL(tN)
      } catch (NN) {
        return oV + ON
      }
      const uN = VN.search.slice(1),
        KN = "" !== VN.hash,
        HN = function(NN) {
          const nN = NN.slice(1),
            eN = nN.indexOf("?");
          return 0 > eN ? {
            head: nN,
            tail: null
          } : {
            head: nN.slice(0, eN),
            tail: nN.slice(eN + 1)
          }
        }(VN.hash);
      if (Ou(uN) || Ou(HN.head) || Ou(null !== (eN = HN.tail) && void 0 !== eN ? eN : "")) return oV + ON;
      let FN = !1;
      (VN.username || VN.password) && (VN.username = oV, VN.password = "", FN = !0);
      const fN = uu(uN, nN.allowNestedUrls);
      fN.changed && (VN.search = fN.serialized, FN = !0);
      const rN = Ku(HN.head, nN.allowNestedUrls),
        dN = null === HN.tail ? null : (LN = HN.tail, rN.lastFieldSensitive ? {
          value: "" === LN ? "" : oV,
          lastFieldSensitive: !0
        } : Ku(LN, nN.allowNestedUrls));
      var LN;
      const BN = null === dN ? rN.value : `${rN.value}?${dN.value}`;
      BN !== VN.hash.slice(1) && (VN.hash = BN, FN = !0);
      const jN = KN ? null != dN ? dN : rN : fN;
      return (FN ? du(VN.toString()) : tN) + (jN.lastFieldSensitive ? "" : ON)
    }

    function ru(NN, nN) {
      return NN.replace(SV, (eN => function(NN, nN) {
        const eN = function(NN) {
          if (!NN.includes("://")) return [];
          const nN = [...NN.matchAll(xV)].map((NN => NN.index)),
            eN = [],
            tN = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let ON = 0,
            VN = !1,
            uN = "";
          for (let KN = 0; NN.length > KN && nN.length > ON; KN++) {
            nN[ON] === KN && (KN > 0 && "=" !== uN && eN.push(KN), ON++);
            const HN = NN[KN];
            Fu(HN, tN, uN) ? (uN = HN, VN = !0) : VN && "=&".includes(HN) && (uN = HN)
          }
          return eN
        }(NN);
        if (0 === eN.length) return fu(NN, nN);
        let tN = "",
          ON = 0;
        for (const VN of eN) tN += fu(NN.slice(ON, VN), JO(JO({}, nN), {}, {
          stripPunctuation: !1
        })), ON = VN;
        return tN + fu(NN.slice(ON), nN)
      }(eN, JO(JO({}, nN), {}, {
        stripPunctuation: nN.stripPunctuation && eN.length !== NN.length
      }))))
    }

    function du(NN) {
      return NN.replace(vV, oV)
    }

    function Lu(NN) {
      let nN = 0,
        eN = !1;
      for (let tN = NN.length - 1; tN >= 0; tN--) {
        let ON = NN.charCodeAt(tN) - 48;
        if (0 > ON || ON > 9) return !1;
        eN && (ON *= 2, ON > 9 && (ON -= 9)), nN += ON, eN = !eN
      }
      return nN % 10 == 0
    }

    function Bu(NN) {
      const nN = [];
      for (let VN = Nu.exec(NN); null !== VN; VN = Nu.exec(NN)) nN.push({
        digits: VN[0],
        start: VN.index,
        end: VN.index + VN[0].length
      });
      let eN = "",
        tN = 0,
        ON = 0;
      for (; nN.length > ON;) {
        let VN = "",
          uN = -1;
        for (let NN = ON; nN.length > NN && (VN += nN[NN].digits, 19 >= VN.length); NN++) VN.length >= 13 && Lu(VN) && (uN = NN);
        0 > uN ? ON++ : (eN += NN.slice(tN, nN[ON].start) + oV, tN = nN[uN].end, ON = uN + 1)
      }
      return eN + NN.slice(tN)
    }
    const ju = {}.propertyIsEnumerable;

    function Tu(NN, nN) {
      try {
        return Xu(NN, nN, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (NN) {
        return []
      }
    }

    function hu(NN, nN, eN, tN) {
      if (0 >= eN.remainingNodes) return {
        stringValue: VO
      };
      if (eN.remainingNodes--, Me(NN)) return {
        boolValue: NN
      };
      if ("bigint" == typeof NN) return function(NN, nN) {
        const eN = NN.toString(),
          tN = BigInt("9223372036854775808");
        return NN >= tN || -tN > NN ? (null == nN || nN.debug(`Attribute ${eN} is outside the int64 range; encoding it as a string`), {
          stringValue: eN
        }) : {
          intValue: eN
        }
      }(NN, nN);
      if ("number" == typeof NN) {
        if (!Number.isFinite(NN)) return {
          stringValue: String(NN)
        };
        if (Number.isInteger(NN)) {
          if (Number.isSafeInteger(NN)) return {
            intValue: String(NN)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(NN)
          };
          const eN = BigInt(NN).toString();
          return NN >= 0x8000000000000000 || -0x8000000000000000 > NN ? (null == nN || nN.debug(`Attribute ${eN} is outside the int64 range; encoding it as a string`), {
            stringValue: eN
          }) : {
            intValue: eN
          }
        }
        return {
          doubleValue: NN
        }
      }
      if ("string" == typeof NN) return {
        stringValue: KO(NN)
      };
      if ("function" == typeof NN) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof NN) return {
        stringValue: String(NN)
      };
      if ("object" == typeof NN && null !== NN) {
        if (eN.ancestors.has(NN)) return {
          stringValue: "[Circular]"
        };
        if (tN >= 20) return {
          stringValue: VO
        };
        if (NN instanceof Date) {
          const nN = NN.getTime(),
            eN = Number.isFinite(nN) ? NN.toISOString() : String(NN);
          return {
            stringValue: "string" == typeof eN ? KO(eN) : String(eN)
          }
        }
        eN.ancestors.add(NN);
        try {
          try {
            const ON = NN.toJSON;
            if ("function" == typeof ON) return hu(ON.call(NN), nN, eN, tN + 1)
          } catch (NN) {}
          return Je(NN) ? {
            arrayValue: {
              values: Ru(NN, nN, eN, tN + 1)
            }
          } : {
            kvlistValue: {
              values: Xu(NN, nN, eN, tN + 1)
            }
          }
        } finally {
          eN.ancestors.delete(NN)
        }
      }
      return {
        stringValue: KO(String(NN))
      }
    }

    function Ru(NN, nN, eN, tN) {
      const ON = [],
        VN = Math.min(NN.length, 1e3);
      let uN = 0;
      for (; VN > uN && eN.remainingNodes > 0; uN++) try {
        const VN = uN in NN ? NN[uN] : void 0;
        if (oe(VN)) continue;
        ON.push(hu(VN, nN, eN, tN))
      } catch (NN) {
        ON.push({
          stringValue: uO
        })
      }
      return NN.length > uN && ON.push({
        stringValue: VO
      }), ON
    }

    function Xu(NN, nN, eN, tN) {
      const ON = [];
      for (const VN in NN)
        if (ju.call(NN, VN)) {
          if (!VN) {
            null == nN || nN.debug("Dropping an attribute with an empty key");
            continue
          }
          if (ON.length >= 1e3 || 0 >= eN.remainingNodes) {
            null == nN || nN.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const uN = NN[VN];
            if (ce(uN) || be(uN)) continue;
            ON.push({
              key: KO(VN),
              value: hu(uN, nN, eN, tN)
            })
          } catch (NN) {
            ON.push({
              key: KO(VN),
              value: {
                stringValue: uO
              }
            })
          }
        } return ON
    }

    function Yu(NN, nN, eN) {
      return JO(JO(JO(JO({}, HO({}, NN.resourceAttributes)), {}, {
        "service.name": NN.serviceName || "unknown_service"
      }, NN.environment && {
        "deployment.environment": NN.environment
      }), NN.serviceVersion && {
        "service.version": NN.serviceVersion
      }), {}, {
        "telemetry.sdk.name": nN,
        "telemetry.sdk.version": eN
      })
    }
    const gu = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function Ju(NN, nN) {
      const eN = HO({}, NN),
        tN = {};
      for (const ON of gu)({}).hasOwnProperty.call(eN, ON) && (tN[ON] = eN[ON], delete eN[ON]);
      return [...Tu(eN, nN), ...Tu(tN, nN)]
    }
    const iu = {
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
      wu = {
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
      Zu = wu.info;

    function bu(NN) {
      try {
        return KO(String(NN))
      } catch (NN) {
        return uO
      }
    }

    function Gu(NN, nN, eN, tN) {
      const ON = NN.level || "info",
        {
          text: VN,
          number: uN
        } = wu[ON] || Zu,
        KN = function() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(NN) + "000000"
        }(ye(tN) ? tN : void 0),
        HN = {};
      nN.distinctId && (HN.posthogDistinctId = nN.distinctId), nN.sessionId && (HN.sessionId = nN.sessionId), nN.windowId && (HN["window.id"] = nN.windowId), oe(nN.sessionStartTimestamp) || (HN.sessionStartTimestamp = String(nN.sessionStartTimestamp)), oe(nN.lastActivityTimestamp) || (HN.lastActivityTimestamp = String(nN.lastActivityTimestamp)), nN.currentUrl && (HN["url.full"] = nN.currentUrl), nN.screenName && (HN["screen.name"] = nN.screenName), nN.appState && (HN["app.state"] = nN.appState), nN.activeFeatureFlags && nN.activeFeatureFlags.length > 0 && (HN.feature_flags = nN.activeFeatureFlags);
      const FN = JO({}, HN),
        fN = NN.attributes;
      if (fN) {
        let NN = [];
        try {
          NN = Object.keys(fN)
        } catch (nN) {
          NN = []
        }
        for (const eN of NN) {
          let NN;
          try {
            NN = fN[eN]
          } catch (nN) {
            NN = uO
          }
          Object.defineProperty(FN, eN, {
            value: NN,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const rN = {
        timeUnixNano: KN,
        observedTimeUnixNano: KN,
        severityNumber: uN,
        severityText: VN,
        body: {
          stringValue: bu(NN.body)
        },
        attributes: Tu(FN, eN)
      };
      return NN.trace_id && (rN.traceId = NN.trace_id), NN.span_id && (rN.spanId = NN.span_id), be(NN.trace_flags) || (rN.flags = NN.trace_flags), rN
    }

    function su(NN, nN, eN) {
      return Yu(NN, nN, eN)
    }

    function cu(NN, nN, eN, tN) {
      return {
        resourceLogs: [{
          resource: {
            attributes: Ju(nN)
          },
          scopeLogs: [{
            scope: {
              name: eN,
              version: tN
            },
            logRecords: NN
          }]
        }]
      }
    }
    var ou = class {
      constructor(NN) {
        this._onFire = NN, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(NN) {
        this.clear(), this._firesAt = Date.now() + NN, this._timer = TO((() => {
          this._timer = void 0, this._onFire()
        }), NN)
      }
      armNoEarlierThan(NN) {
        this._timer && Date.now() + NN <= this._firesAt || this.arm(NN)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function yu() {
      return .75 + .5 * Math.random()
    }

    function Cu(NN, nN, eN, tN) {
      const ON = Math.min(Math.max(0, nN - 1), 6),
        VN = NN * Math.pow(2, ON);
      return Math.round((void 0 === tN ? VN : Math.min(VN, Math.max(tN, NN))) * eN)
    }
    var Mu = class {
      constructor(NN, nN, eN, tN, ON) {
        let VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          uN = arguments.length > 6 ? arguments[6] : void 0;
        var KN;
        this._instance = NN, this._config = nN, this._logger = eN, this._getContext = tN, this._onReady = ON, this._waitForStoragePersist = VN, this._scopeName = uN, this._flushTimer = new ou((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new fO, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = nN.maxBufferSize, this._maxQueueSize = Math.max(null !== (KN = nN.maxQueueSize) && void 0 !== KN ? KN : nN.maxBufferSize, nN.maxBufferSize), this._flushIntervalMs = nN.flushIntervalMs, this._maxBatchRecordsPerPost = nN.maxBatchRecordsPerPost, this._rateCapWindowMs = nN.rateCapWindowMs, this._maxLogsPerInterval = nN.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(re.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(NN, nN) {
        var eN;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == NN ? void 0 : NN.body)) return;
        const tN = this._runBeforeSend(NN);
        if (null === tN) return;
        if (!tN.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const ON = {
          record: Gu(tN, null !== (eN = null == nN ? void 0 : nN.context) && void 0 !== eN ? eN : this._getContext(), this._logger, null == nN ? void 0 : nN.occurredAtMs)
        };
        this._onReady((() => this._enqueue(ON)))
      }
      _runBeforeSend(NN) {
        const nN = this._config.beforeSend;
        if (!nN) return NN;
        const eN = Je(nN) ? nN : [nN];
        let tN = NN;
        for (const ON of eN) try {
          const NN = ON(tN);
          if (!NN) return this._logger.info("Log was rejected in beforeSend function"), null;
          tN = NN
        } catch (NN) {
          return this._logger.error("Error in beforeSend function for log:", NN), null
        }
        return tN
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const NN = Date.now(),
          nN = NN - this._intervalWindowStart;
        return this._rateCapWindowMs > nN && nN >= 0 || (this._intervalWindowStart = NN, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var NN = this;
        return Pe((function*() {
          if (!NN._instance.isDisabled) return NN._flushPromise || (NN._flushPromise = NN._flushInner().finally((() => {
            NN._flushPromise = null
          }))), NN._flushPromise
        }))()
      }
      _flushInner() {
        var NN = this;
        return Pe((function*() {
          var nN;
          NN._flushTimer.clear();
          let eN = null !== (nN = NN._instance.getPersistedProperty(re.LogsQueue)) && void 0 !== nN ? nN : [];
          if (0 === eN.length) return;
          const tN = eN.length;
          let ON = 0;
          for (; eN.length > 0 && tN > ON;) {
            var VN, uN;
            const nN = NN._queueGeneration;
            NN._evictedSinceAdvance = 0;
            const tN = Math.min(eN.length, NN._maxBatchRecordsPerPost),
              KN = eN.slice(0, tN),
              HN = cu(KN.map((NN => NN.record)), NN._buildResourceAttributes(), null !== (VN = NN._scopeName) && void 0 !== VN ? VN : NN._instance.getLibraryId(), NN._instance.getLibraryVersion()),
              FN = yield NN._instance._sendLogsBatch(HN);
            if (NN._queueGeneration !== nN) return;
            if ("too-large" === FN.kind && KN.length > 1) NN._maxBatchRecordsPerPost = Math.max(1, Math.floor(KN.length / 2)), NN._logger.warn(`Logs batch of size ${KN.length} was too large for the ingestion endpoint, reducing batch size to ${NN._maxBatchRecordsPerPost}`);
            else {
              if (NN._retryAfter.record(FN), NN._flushTimer.pending && NN._flushTimer.arm(Math.max(NN._flushIntervalMs, NN._retryAfter.remainingMs())), "retry-later" === FN.kind) throw FN.error;
              if ("too-large" === FN.kind ? NN._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === FN.kind && NN._config.maxBatchRecordsPerPost > NN._maxBatchRecordsPerPost && (NN._maxBatchRecordsPerPost = Math.min(NN._config.maxBatchRecordsPerPost, NN._maxBatchRecordsPerPost + 1)), yield NN._persistQueueAdvance(KN.length), eN = null !== (uN = NN._instance.getPersistedProperty(re.LogsQueue)) && void 0 !== uN ? uN : [], ON += KN.length, "fatal" === FN.kind) throw FN.error
            }
          }
        }))()
      }
      _persistQueueAdvance(NN) {
        var nN = this;
        return Pe((function*() {
          var eN;
          const tN = Math.max(0, NN - nN._evictedSinceAdvance),
            ON = null !== (eN = nN._instance.getPersistedProperty(re.LogsQueue)) && void 0 !== eN ? eN : [];
          nN._instance.setPersistedProperty(re.LogsQueue, ON.slice(tN)), yield nN._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return su(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(NN) {
        var nN;
        if (this._instance.optedOut) return;
        const eN = null !== (nN = this._instance.getPersistedProperty(re.LogsQueue)) && void 0 !== nN ? nN : [];
        this._maxQueueSize > eN.length || (eN.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), eN.push(NN), this._instance.setPersistedProperty(re.LogsQueue, eN), this._maxBufferSize > eN.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(Cu(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const NN = this._instance.getPersistedProperty(re.LogsQueue);
        return !!NN && NN.length > 0
      }
      shutdown(NN) {
        var nN = this;
        return Pe((function*() {
          nN._flushTimer.clear();
          const eN = nN.flush().catch((() => {}));
          void 0 !== NN ? yield hO(eN, NN): yield eN
        }))()
      }
      flushWithTimeout(NN) {
        var nN = this;
        return Pe((function*() {
          const eN = nN.flush();
          yield hO(eN, NN, (() => {
            eN.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (NN => {
          this._consecutiveFlushFailures++, this._flushJitter = yu(), this._logger.error("PostHog logs flush failed:", NN)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const Du = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function pu(NN) {
      return String(NN) + "000000"
    }

    function vu(NN, nN, eN, tN) {
      let ON = "";
      return tN && (ON = Object.keys(tN).sort().map((NN => `${JSON.stringify(NN)}:${JSON.stringify(tN[NN])}`)).join(",")), `${NN}\0${nN}\0${null!=eN?eN:""}\0${ON}`
    }
    var Iu = class {
      constructor(NN, nN, eN) {
        this._instance = NN, this._config = nN, this._logger = eN, this._series = new Map, this._flushTimer = new ou((() => this.flush().catch((NN => {
          this._logger.error("Metrics flush failed:", NN)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new fO, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: NN,
          type: "count",
          value: nN,
          unit: null == eN ? void 0 : eN.unit,
          attributes: null == eN ? void 0 : eN.attributes
        })
      }
      gauge(NN, nN, eN) {
        this._capture({
          name: NN,
          type: "gauge",
          value: nN,
          unit: null == eN ? void 0 : eN.unit,
          attributes: null == eN ? void 0 : eN.attributes
        })
      }
      histogram(NN, nN, eN) {
        this._capture({
          name: NN,
          type: "histogram",
          value: nN,
          unit: null == eN ? void 0 : eN.unit,
          attributes: null == eN ? void 0 : eN.attributes
        })
      }
      flush() {
        var NN = this;
        const nN = this._flushPromise,
          eN = function() {
            var eN = Pe((function*() {
              nN && (yield nN.catch((() => {}))), yield NN._doFlush()
            }));
            return function() {
              return eN.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === eN && (this._flushPromise = null)
          }));
        return this._flushPromise = eN, eN
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const NN = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(NN)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(NN) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const nN = this._runBeforeSend(NN);
        if (null === nN) return;
        if (!nN.name || "string" != typeof nN.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof nN.value || !Number.isFinite(nN.value)) return void this._logger.warn(`Dropping metric '${nN.name}': value must be a finite number`);
        if ("count" === nN.type && 0 > nN.value) return void this._logger.warn(`Dropping count '${nN.name}': counters are monotonic, value must be >= 0`);
        let eN, tN;
        try {
          eN = nN.attributes ? JO({}, nN.attributes) : void 0, tN = vu(nN.type, nN.name, nN.unit, eN)
        } catch (NN) {
          return void this._logger.warn(`Dropping metric '${nN.name}': attributes could not be serialized`, NN)
        }
        let ON = this._series.get(tN);
        if (!ON) {
          if (!this._admitNewSeries()) return;
          ON = {
            name: nN.name,
            type: nN.type,
            unit: nN.unit,
            attributes: eN,
            windowStartMs: Date.now()
          }, this._series.set(tN, ON)
        }
        const VN = this._typeByName.get(nN.name);
        void 0 === VN ? this._typeByName.set(nN.name, nN.type) : VN === nN.type || this._typeCollisionWarned.has(nN.name) || (this._typeCollisionWarned.add(nN.name), this._logger.warn(`Metric name '${nN.name}' is already used as a ${VN}; recording it as a ${nN.type} too will blend both series in charts. Use a distinct name.`)), this._fold(ON, nN.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(NN, nN) {
        switch (NN.type) {
          case "count":
            var eN;
            NN.total = (null !== (eN = NN.total) && void 0 !== eN ? eN : 0) + nN;
            break;
          case "gauge":
            NN.last = nN;
            break;
          case "histogram": {
            NN.hist || (NN.hist = {
              count: 0,
              sum: 0,
              min: nN,
              max: nN,
              bucketCounts: new Array(Du.length + 1).fill(0)
            });
            const eN = NN.hist;
            eN.count += 1, eN.sum += nN, eN.min = Math.min(eN.min, nN), eN.max = Math.max(eN.max, nN), eN.bucketCounts[function(NN, nN) {
              for (let eN = 0; nN.length > eN; eN++)
                if (nN[eN] >= NN) return eN;
              return nN.length
            }(nN, Du)] += 1;
            break
          }
        }
      }
      _runBeforeSend(NN) {
        const nN = this._config.beforeSend;
        if (!nN) return NN;
        const eN = Je(nN) ? nN : [nN];
        let tN = NN;
        for (const ON of eN) try {
          const NN = ON(tN);
          if (!NN) return this._logger.info("Metric was rejected in beforeSend function"), null;
          tN = NN
        } catch (NN) {
          return this._logger.error("Error in beforeSend function for metric:", NN), null
        }
        return tN
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(Cu(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var NN = this;
        return Pe((function*() {
          if (NN._flushTimer.clear(), 0 === NN._series.size) return;
          const nN = NN._series;
          NN._series = new Map, NN._seriesCapWarned = !1, NN._typeByName = new Map, NN._typeCollisionWarned = new Set;
          const eN = NN._generation,
            tN = yield NN._instance._sendMetricsBatch(NN._buildPayload(nN));
          if (eN === NN._generation) switch (NN._retryAfter.record(tN), "retry-later" === tN.kind ? (NN._consecutiveFlushFailures++, NN._flushJitter = yu()) : (NN._consecutiveFlushFailures = 0, NN._flushJitter = 1), NN._flushTimer.pending && NN._flushTimer.arm(NN._nextFlushDelay()), tN.kind) {
            case "ok":
              return;
            case "retry-later":
              return NN._mergeWindowBack(nN), void NN._flushTimer.armNoEarlierThan(NN._nextFlushDelay());
            case "too-large":
              return void NN._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void NN._logger.error("Failed to send metrics batch:", tN.error)
          }
        }))()
      }
      _buildPayload(NN) {
        return nN = this._buildMetrics(NN), eN = function(NN, nN, eN) {
          return Yu(NN, nN, eN)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), tN = this._instance.getLibraryId(), ON = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: Ju(eN)
            },
            scopeMetrics: [{
              scope: {
                name: tN,
                version: ON
              },
              metrics: nN
            }]
          }]
        };
        var nN, eN, tN, ON
      }
      _buildMetrics(NN) {
        const nN = pu(Date.now()),
          eN = new Map;
        for (const uN of NN.values()) {
          var tN;
          const NN = vu(uN.type, uN.name, uN.unit, void 0);
          let KN = eN.get(NN);
          KN || (KN = JO({
            name: uN.name
          }, uN.unit && {
            unit: uN.unit
          }), "count" === uN.type ? KN.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === uN.type ? KN.gauge = {
            dataPoints: []
          } : KN.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, eN.set(NN, KN));
          const HN = Tu(null !== (tN = uN.attributes) && void 0 !== tN ? tN : {}, this._logger),
            FN = pu(uN.windowStartMs);
          if ("count" === uN.type) {
            var ON;
            const NN = {
              attributes: HN,
              startTimeUnixNano: FN,
              timeUnixNano: nN,
              asDouble: null !== (ON = uN.total) && void 0 !== ON ? ON : 0
            };
            KN.sum.dataPoints.push(NN)
          } else if ("gauge" === uN.type) {
            var VN;
            const NN = {
              attributes: HN,
              timeUnixNano: nN,
              asDouble: null !== (VN = uN.last) && void 0 !== VN ? VN : 0
            };
            KN.gauge.dataPoints.push(NN)
          } else uN.hist && KN.histogram.dataPoints.push({
            attributes: HN,
            startTimeUnixNano: FN,
            timeUnixNano: nN,
            count: uN.hist.count,
            sum: uN.hist.sum,
            min: uN.hist.min,
            max: uN.hist.max,
            bucketCounts: uN.hist.bucketCounts,
            explicitBounds: Du
          })
        }
        return Array.from(eN.values())
      }
      _mergeWindowBack(NN) {
        for (const [tN, ON] of NN) {
          const NN = this._series.get(tN);
          if (NN) switch (NN.windowStartMs = Math.min(NN.windowStartMs, ON.windowStartMs), NN.type) {
            case "count":
              var nN, eN;
              NN.total = (null !== (nN = NN.total) && void 0 !== nN ? nN : 0) + (null !== (eN = ON.total) && void 0 !== eN ? eN : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (ON.hist)
                if (NN.hist) {
                  NN.hist.count += ON.hist.count, NN.hist.sum += ON.hist.sum, NN.hist.min = Math.min(NN.hist.min, ON.hist.min), NN.hist.max = Math.max(NN.hist.max, ON.hist.max);
                  for (let nN = 0; NN.hist.bucketCounts.length > nN; nN++) NN.hist.bucketCounts[nN] += ON.hist.bucketCounts[nN]
                } else NN.hist = ON.hist
          } else this._admitNewSeries() && this._series.set(tN, ON)
        }
      }
    };
    const Su = function(NN) {
        let {
          debugEnabled: nN
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const eN = {
          _log(eN) {
            let tN;
            try {
              tN = typeof window > "u" ? void 0 : window
            } catch (NN) {
              return
            }
            for (var VN = arguments.length, uN = new Array(VN > 1 ? VN - 1 : 0), KN = 1; KN < VN; KN++) uN[KN - 1] = arguments[KN];
            tN && (ON.DEBUG || tN.POSTHOG_DEBUG || nN) && !be(tN.console) && tN.console && ("__rrweb_original__" in tN.console[eN] ? tN.console[eN].__rrweb_original__ : tN.console[eN])(NN, ...uN)
          },
          debug() {
            for (var NN = arguments.length, nN = new Array(NN), tN = 0; tN < NN; tN++) nN[tN] = arguments[tN];
            eN._log("debug", ...nN)
          },
          info() {
            for (var NN = arguments.length, nN = new Array(NN), tN = 0; tN < NN; tN++) nN[tN] = arguments[tN];
            eN._log("log", ...nN)
          },
          warn() {
            for (var NN = arguments.length, nN = new Array(NN), tN = 0; tN < NN; tN++) nN[tN] = arguments[tN];
            eN._log("warn", ...nN)
          },
          error() {
            for (var NN = arguments.length, nN = new Array(NN), tN = 0; tN < NN; tN++) nN[tN] = arguments[tN];
            eN._log("error", ...nN)
          },
          critical() {
            for (var nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
            console.error(NN, ...eN)
          },
          uninitializedWarning(NN) {
            eN.error(`You must initialize PostHog before calling ${NN}`)
          },
          createLogger: (nN, eN) => Su(`${NN} ${nN}`, eN)
        };
        return eN
      },
      ku = Su("[PostHog.js]"),
      Uu = ku.createLogger;

    function Qu(NN, nN) {
      Je(NN) && NN.forEach(nN)
    }

    function lu(NN, nN) {
      if (!oe(NN))
        if (Je(NN)) NN.forEach(nN);
        else if ((NN => NN instanceof FormData)(NN)) NN.forEach(((NN, eN) => nN(NN, eN)));
      else
        for (const eN in NN) Ye.call(NN, eN) && nN(NN[eN], eN)
    }
    const xu = function(NN) {
      for (var nN = arguments.length, eN = new Array(nN > 1 ? nN - 1 : 0), tN = 1; tN < nN; tN++) eN[tN - 1] = arguments[tN];
      for (const ON of eN)
        for (const nN in ON) void 0 !== ON[nN] && (NN[nN] = ON[nN]);
      return NN
    };

    function au(NN) {
      const nN = Object.keys(NN);
      let eN = nN.length;
      const tN = new Array(eN);
      for (; eN--;) tN[eN] = [nN[eN], NN[nN[eN]]];
      return tN
    }
    const Pu = function(NN) {
        return function() {
          try {
            for (var nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
            return NN.apply(this, eN)
          } catch (NN) {
            ku.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), ku.critical(NN)
          }
        }
      },
      Eu = function(NN) {
        const nN = {};
        return lu(NN, (function(NN, eN) {
          (Ge(NN) && NN.length > 0 || ye(NN)) && (nN[eN] = NN)
        })), nN
      };

    function mu(NN) {
      const nN = JO({}, NN);
      for (const eN of ["name", "message", "stack", "cause", "errors"]) try {
        eN in NN && (nN[eN] = NN[eN])
      } catch (NN) {}
      return nN
    }
    const Wu = ["herokuapp.com", "vercel.app", "netlify.app"];

    function zu(NN) {
      const nN = null == NN ? void 0 : NN.hostname;
      if (!Ge(nN)) return !1;
      const eN = nN.split(".").slice(-2).join(".");
      for (const tN of Wu)
        if (eN === tN) return !1;
      return !0
    }

    function qu(NN, nN, eN, tN) {
      const {
        capture: ON = !1,
        passive: VN = !0
      } = null != tN ? tN : {};
      null == NN || NN.addEventListener(nN, eN, {
        capture: ON,
        passive: VN
      })
    }

    function Au(NN) {
      return "ph_toolbar_internal" === NN.name
    }
    const NK = NN => {
      if (ee) {
        try {
          const nN = NN + "=",
            eN = ee.cookie.split(";").filter((NN => NN.length));
          for (let NN = 0; eN.length > NN; NN++) {
            let tN = eN[NN];
            for (;
              " " == tN.charAt(0);) tN = tN.substring(1, tN.length);
            if (0 === tN.indexOf(nN)) return decodeURIComponent(tN.substring(nN.length, tN.length))
          }
        } catch (NN) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(NN) {
      return 0 > NN ? Math.ceil(NN) : Math.floor(NN)
    }), Number.isInteger || (Number.isInteger = function(NN) {
      return ye(NN) && isFinite(NN) && Math.floor(NN) === NN
    });
    var nK = class NN {
        constructor(NN) {
          if (this.bytes = NN, 16 !== NN.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(nN, eN, tN, ON) {
          if (!Number.isInteger(nN) || !Number.isInteger(eN) || !Number.isInteger(tN) || !Number.isInteger(ON) || 0 > nN || 0 > eN || 0 > tN || 0 > ON || nN > 0xffffffffffff || eN > 4095 || tN > 1073741823 || ON > 4294967295) throw new RangeError("invalid field value");
          const VN = new Uint8Array(16);
          return VN[0] = nN / Math.pow(2, 40), VN[1] = nN / Math.pow(2, 32), VN[2] = nN / Math.pow(2, 24), VN[3] = nN / Math.pow(2, 16), VN[4] = nN / 256, VN[5] = nN, VN[6] = 112 | eN >>> 8, VN[7] = eN, VN[8] = 128 | tN >>> 24, VN[9] = tN >>> 16, VN[10] = tN >>> 8, VN[11] = tN, VN[12] = ON >>> 24, VN[13] = ON >>> 16, VN[14] = ON >>> 8, VN[15] = ON, new NN(VN)
        }
        toString() {
          let NN = "";
          for (let nN = 0; this.bytes.length > nN; nN++) NN = NN + (this.bytes[nN] >>> 4).toString(16) + (15 & this.bytes[nN]).toString(16), 3 !== nN && 5 !== nN && 7 !== nN && 9 !== nN || (NN += "-");
          if (36 !== NN.length) throw new Error("Invalid UUIDv7 was generated");
          return NN
        }
        clone() {
          return new NN(this.bytes.slice(0))
        }
        equals(NN) {
          return 0 === this.compareTo(NN)
        }
        compareTo(NN) {
          for (let nN = 0; 16 > nN; nN++) {
            const eN = this.bytes[nN] - NN.bytes[nN];
            if (0 !== eN) return Math.sign(eN)
          }
          return 0
        }
      },
      eK = class {
        generate() {
          const NN = this.generateOrAbort();
          if (!be(NN)) return NN;
          {
            this._timestamp = 0;
            const NN = this.generateOrAbort();
            if (be(NN)) throw new Error("Could not generate UUID after timestamp reset");
            return NN
          }
        }
        generateOrAbort() {
          const NN = (() => {
            const NN = Date.now();
            return ye(NN) && isFinite(NN) ? Math.min(Math.max(Math.floor(NN), 0), 0xffffffffffff) : 0
          })();
          if (NN > this._timestamp) this._timestamp = NN, this._resetCounter();
          else {
            if (this._timestamp >= NN + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return nK.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new OK
        }
      };
    let tK = NN => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let nN = 0; NN.length > nN; nN++) NN[nN] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return NN
    };
    An && !be(An.crypto) && crypto.getRandomValues && (tK = NN => crypto.getRandomValues(NN));
    var OK = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (tK(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let VK;
    const uK = () => KK().toString(),
      KK = () => (VK || (VK = new eK)).generate();
    let HK = "";
    const FK = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let fK = null;
    const rK = {
      _is_supported() {
        if (!ce(fK)) return fK;
        if (fK = !1, ee) try {
          const NN = `__ph_cookie_support_${uK()}`;
          rK._set(NN, "xyz"), fK = '"xyz"' === NK(NN), rK._remove(NN)
        } catch (tN) {
          fK = !1
        }
        return fK
      },
      _error(NN) {
        ku.error("cookieStore error: " + NN)
      },
      _get: NK,
      _parse(NN) {
        let nN;
        try {
          nN = JSON.parse(rK._get(NN)) || {}
        } catch (NN) {}
        return nN
      },
      _set(NN, nN, eN, tN, ON) {
        if (!ee) return !1;
        try {
          let VN = "",
            uN = "";
          const KN = function(NN, nN) {
            if (nN) {
              let nN = function(NN) {
                let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
                if (HK) return HK;
                if (!nN) return "";
                if (["localhost", "127.0.0.1"].includes(NN)) return "";
                const eN = NN.split(".");
                let tN = Math.min(eN.length, 8);
                const ON = "dmn_chk_" + uK();
                for (; !HK && tN--;) {
                  const NN = eN.slice(tN).join("."),
                    VN = ON + "=1;domain=." + NN + ";path=/";
                  nN.cookie = VN + ";max-age=3", nN.cookie.includes(ON) && (nN.cookie = VN + ";max-age=0", HK = NN)
                }
                return HK
              }(NN);
              if (!nN) {
                const eN = (NN => {
                  const nN = NN.match(FK);
                  return nN ? nN[0] : ""
                })(NN);
                eN !== nN && ku.info("Warning: cookie subdomain discovery mismatch", eN, nN), nN = eN
              }
              return nN ? "; domain=." + nN : ""
            }
            return ""
          }(ee.location.hostname, tN);
          if (eN) {
            const NN = new Date;
            NN.setTime(NN.getTime() + 864e5 * eN), VN = "; expires=" + NN.toUTCString()
          }
          ON && (uN = "; secure");
          const HN = NN + "=" + encodeURIComponent(JSON.stringify(nN)) + VN + "; SameSite=Lax; path=/" + KN + uN;
          return HN.length > 3686.4 && ku.warn("cookieStore warning: large cookie, len=" + HN.length), ee.cookie = HN, !0
        } catch (NN) {
          return !1
        }
      },
      _remove(NN, nN) {
        if ((null == ee ? void 0 : ee.cookie) && (!nN || !ce(NK(NN)))) try {
          rK._set(NN, "", -1, nN)
        } catch (NN) {
          return
        }
      }
    };
    let dK = null;
    const LK = {
        _is_supported() {
          if (!ce(dK)) return dK;
          let NN = !0;
          if (be(An)) NN = !1;
          else try {
            const nN = "__mplssupport__";
            LK._set(nN, "xyz"), '"xyz"' !== LK._get(nN) && (NN = !1), LK._remove(nN)
          } catch (ON) {
            NN = !1
          }
          return NN || ku.error("localStorage unsupported; falling back to cookie store"), dK = NN, NN
        },
        _error(NN) {
          ku.error("localStorage error: " + NN)
        },
        _get(NN) {
          try {
            return null == An ? void 0 : An.localStorage.getItem(NN)
          } catch (NN) {
            LK._error(NN)
          }
          return null
        },
        _parse(NN) {
          try {
            return JSON.parse(LK._get(NN)) || {}
          } catch (NN) {}
          return null
        },
        _set(NN, nN) {
          try {
            return null == An || An.localStorage.setItem(NN, JSON.stringify(nN)), !0
          } catch (NN) {
            LK._error(NN)
          }
          return !1
        },
        _remove(NN) {
          try {
            null == An || An.localStorage.removeItem(NN)
          } catch (NN) {
            LK._error(NN)
          }
        }
      },
      BK = [jN, KN, LN, HN, RN, rN, fN, FN, TN],
      jK = [wN, iN, qN, AN, Zn, wn, cN, Rn],
      TK = NN => NN + "_cpm",
      hK = ["__proto__", "constructor", "prototype"],
      RK = NN => {
        if (!we(NN)) return {};
        const nN = {};
        return Object.keys(NN).forEach((eN => {
          -1 === hK.indexOf(eN) && (nN[eN] = NN[eN])
        })), nN
      },
      XK = function(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const eN = {};
        return [...jK, ...nN].forEach((nN => {
          const tN = NN[nN];
          be(tN) || ce(tN) || "" === tN || (eN[nN] = tN)
        })), eN
      },
      YK = NN => {
        let nN = 5381,
          eN = 2166136261;
        for (let tN = 0; NN.length > tN; tN++) {
          const ON = NN.charCodeAt(tN);
          nN = 33 * nN ^ ON, eN = Math.imul(eN ^ ON, 16777619)
        }
        return NN.length.toString(36) + "." + (nN >>> 0).toString(36) + "." + (eN >>> 0).toString(36)
      },
      gK = (NN, nN) => ({
        p: nN,
        f: YK(JSON.stringify(NN))
      }),
      JK = (NN, nN) => {
        if (!nN) return {
          properties: [],
          isValid: !1
        };
        try {
          const eN = rK._parse(TK(NN)),
            tN = (null == eN ? void 0 : eN.f) === YK(nN) && Je(eN.p);
          return {
            properties: tN ? eN.p : [],
            isValid: tN
          }
        } catch (NN) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      iK = (NN, nN) => nN + "|" + (rK._get(TK(NN)) || ""),
      wK = {},
      ZK = {
        _is_supported: () => !0,
        _error(NN) {
          ku.error("memoryStorage error: " + NN)
        },
        _get: NN => NN in wK ? wK[NN] : null,
        _parse: NN => NN in wK ? wK[NN] : null,
        _set: (NN, nN) => (wK[NN] = nN, !0),
        _remove(NN) {
          delete wK[NN]
        }
      };
    let bK = null;
    const GK = {
      _is_supported() {
        if (!ce(bK)) return bK;
        if (bK = !0, be(An)) bK = !1;
        else try {
          const NN = "__support__";
          GK._set(NN, "xyz"), '"xyz"' !== GK._get(NN) && (bK = !1), GK._remove(NN)
        } catch (tN) {
          bK = !1
        }
        return bK
      },
      _error(NN) {
        ku.error("sessionStorage error: ", NN)
      },
      _get(NN) {
        try {
          return null == An ? void 0 : An.sessionStorage.getItem(NN)
        } catch (NN) {
          GK._error(NN)
        }
        return null
      },
      _parse(NN) {
        try {
          return JSON.parse(GK._get(NN)) || null
        } catch (NN) {}
        return null
      },
      _set(NN, nN) {
        try {
          return null == An || An.sessionStorage.setItem(NN, JSON.stringify(nN)), !0
        } catch (NN) {
          GK._error(NN)
        }
        return !1
      },
      _remove(NN) {
        try {
          null == An || An.sessionStorage.removeItem(NN)
        } catch (NN) {
          GK._error(NN)
        }
      }
    };
    var sK = class {
      constructor(NN) {
        this._instance = NN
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
      optInOut(NN) {
        this.vj._set(this._storageKey, NN ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.vj._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: NN,
          opt_out_capturing_cookie_prefix: nN,
          consent_persistence_name: eN
        } = this._instance.config;
        return eN || (nN ? nN + NN : "__ph_opt_in_out_" + NN)
      }
      get _storedConsent() {
        const NN = this.vj._get(this._storageKey);
        return le(NN) ? 1 : je(xe, NN) ? 0 : -1
      }
      get vj() {
        const NN = this._config.opt_out_capturing_persistence_type,
          nN = "localStorage" === NN ? LK : rK,
          eN = nN._is_supported() ? nN : ZK;
        if (!this._persistentStore || this._persistentStore !== eN) {
          this._persistentStore = eN;
          const nN = "localStorage" === NN ? rK : LK;
          nN._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(le(nN._get(this._storageKey))), nN._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == ne ? void 0 : ne.doNotTrack, null == ne ? void 0 : ne.msDoNotTrack, fe.doNotTrack, null == ne ? void 0 : ne.globalPrivacyControl].some((NN => le(NN)))
      }
    };

    function cK(NN, nN) {
      var eN;
      const tN = null == NN || null === (eN = NN.config) || void 0 === eN ? void 0 : eN.get_current_url;
      if (!ie(tN)) return nN;
      try {
        const NN = tN(nN);
        return Ge(NN) && NN ? NN : nN
      } catch (NN) {
        return ku.error("Error in get_current_url, falling back to window.location.href", NN), nN
      }
    }

    function oK(NN) {
      var nN;
      return NN instanceof Element && ("__POSTHOG_TOOLBAR__" === NN.id || !!(null === (nN = NN.closest) || void 0 === nN ? void 0 : nN.call(NN, ".toolbar-global-fade-container")))
    }

    function yK(NN) {
      return !!NN && 1 === NN.nodeType
    }

    function CK(NN, nN) {
      return !!NN && !!NN.tagName && NN.tagName.toLowerCase() === nN.toLowerCase()
    }

    function MK(NN) {
      return !!NN && 3 === NN.nodeType
    }

    function DK(NN) {
      return !!NN && 11 === NN.nodeType && yK(NN.host)
    }

    function pK(NN) {
      return NN ? Te(NN).split(/\s+/) : []
    }

    function vK(NN, nN) {
      const eN = function(NN) {
        var nN;
        const eN = null == An || null === (nN = An.location) || void 0 === nN ? void 0 : nN.href;
        return be(eN) ? void 0 : cK(NN, eN)
      }(nN);
      return !!(eN && NN && NN.some((NN => eN.match(NN))))
    }

    function IK(NN) {
      let nN = "";
      switch (typeof NN.className) {
        case "string":
          nN = NN.className;
          break;
        case "object":
          nN = (NN.className && "baseVal" in NN.className ? NN.className.baseVal : null) || NN.getAttribute("class") || "";
          break;
        default:
          nN = ""
      }
      return pK(nN)
    }

    function SK(NN) {
      return oe(NN) ? null : Te(NN).split(/(\s+)/).filter((NN => TH(NN))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function kK(NN) {
      let nN = "";
      return KH(NN) && !HH(NN) && NN.childNodes && NN.childNodes.length && lu(NN.childNodes, (function(NN) {
        var eN;
        MK(NN) && NN.textContent && (nN += null !== (eN = SK(NN.textContent)) && void 0 !== eN ? eN : "")
      })), Te(nN)
    }

    function UK(NN) {
      var nN;
      return be(NN.target) ? NN.srcElement || null : (null === (nN = NN.target) || void 0 === nN ? void 0 : nN.shadowRoot) ? NN.composedPath()[0] || null : NN.target || null
    }
    const QK = ["a", "button", "form", "input", "select", "textarea", "label"];

    function lK(NN, nN) {
      const eN = NN.matches || NN.matchesSelector || NN.msMatchesSelector || NN.mozMatchesSelector || NN.webkitMatchesSelector || NN.oMatchesSelector;
      try {
        return !!eN && eN.call(NN, nN)
      } catch (NN) {
        return !1
      }
    }

    function xK(NN, nN) {
      if (be(nN)) return !0;
      for (const eN of NN)
        if (nN.some((NN => lK(eN, NN)))) return !0;
      return !1
    }

    function aK(NN) {
      const nN = NN.parentNode;
      return !(!nN || !yK(nN)) && nN
    }
    const PK = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      EK = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      mK = [...EK, "+", "-", "\u2212", "\u2013"],
      WK = mK.length + 10,
      zK = ["button", "a", "input", "select", "textarea", "label"],
      qK = ["button", "link", "tab", "menuitem", "option"],
      AK = (NN, nN) => /[a-z0-9]/i.test(nN) ? je(mK, nN) ? new RegExp(`\\b${nN}\\b`).test(NN) : NN.includes(nN) : NN === nN,
      NH = NN => je(zK, NN.tagName.toLowerCase()) || je(qK, (NN.getAttribute("role") || "").toLowerCase());

    function nH(NN) {
      let nN = "",
        eN = "";
      const tN = NN => {
        yK(NN) && KH(NN) && !HH(NN) && (nN += ` ${kK(NN)}`, eN = eN || NN.getAttribute("aria-label") || "", lu(NN.childNodes, tN))
      };
      tN(NN), nN = Te(nN.replace(/\s+/g, " "));
      const ON = (TH(nN) ? nN : "").toLowerCase(),
        VN = NN.getAttribute("aria-label") || (ON ? "" : eN);
      return {
        safeText: ON,
        ariaLabel: Te(VN).toLowerCase()
      }
    }
    const eH = [".ph-no-rageclick", ".ph-no-capture"],
      tH = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function OH(NN, nN) {
      if (!An || VH(NN)) return !1;
      let eN, tN, ON;
      var VN, uN;
      if (Me(nN) ? (eN = !!nN && eH, tN = void 0, ON = !1) : (eN = null !== (VN = null == nN ? void 0 : nN.css_selector_ignorelist) && void 0 !== VN ? VN : eH, tN = null == nN ? void 0 : nN.content_ignorelist, ON = null !== (uN = null == nN ? void 0 : nN.ignore_text_selection) && void 0 !== uN && uN), !1 === eN) return !1;
      if (ON && function(NN) {
          return !(!NN || !yK(NN)) && (!!CK(NN, "textarea") || (CK(NN, "input") ? je(tH, (NN.getAttribute("type") || "").toLowerCase()) : function(NN) {
            var nN;
            if (NN.isContentEditable) return !0;
            const eN = null === (nN = NN.getAttribute) || void 0 === nN ? void 0 : nN.call(NN, "contenteditable");
            return "true" === eN || "" === eN
          }(NN)))
        }(NN)) return !1;
      const {
        targetElementList: KN
      } = uH(NN, !1);
      return !(tN && function(NN, nN) {
        let eN, {
          safeText: tN,
          ariaLabel: ON
        } = nN;
        if (!0 === NN) eN = EK;
        else {
          if (!Je(NN)) return !1;
          if (NN.length > WK) return ku.error(`[PostHog] content_ignorelist array cannot exceed ${WK} items. Use css_selector_ignorelist for more complex matching.`), !1;
          eN = NN.map((NN => NN.toLowerCase()))
        }
        return eN.some((NN => AK(tN, NN) || AK(ON, NN)))
      }(tN, function(NN, nN) {
        for (const eN of nN)
          if (NH(eN)) return nH(eN);
        for (const eN of nN) {
          try {
            if ("pointer" !== (null == An ? void 0 : An.getComputedStyle(eN).getPropertyValue("cursor"))) break
          } catch (NN) {
            break
          }
          const nN = nH(eN);
          if (nN.safeText || nN.ariaLabel) return nN
        }
        return nH(NN)
      }(NN, KN)) || xK(KN, eN))
    }
    const VH = NN => !NN || CK(NN, "html") || !yK(NN),
      uH = (NN, nN) => {
        if (!An || VH(NN)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let eN = !1;
        const tN = [NN];
        let ON = NN;
        for (; ON.parentNode && !CK(ON, "body");) {
          if (DK(ON.parentNode)) {
            tN.push(ON.parentNode.host), ON = ON.parentNode.host;
            continue
          }
          const VN = aK(ON);
          if (!VN) break;
          if (nN || QK.indexOf(VN.tagName.toLowerCase()) > -1) eN = !0;
          else try {
            const NN = An.getComputedStyle(VN);
            NN && "pointer" === NN.getPropertyValue("cursor") && (eN = !0)
          } catch (NN) {}
          tN.push(VN), ON = VN
        }
        return {
          parentIsUsefulElement: eN,
          targetElementList: tN
        }
      };

    function KH(NN) {
      const nN = new Set;
      let eN = 0;
      for (let VN = NN; VN.parentNode && !CK(VN, "body"); VN = VN.parentNode) {
        if (eN++ >= 1e3 || nN.has(VN)) return !1;
        nN.add(VN);
        const NN = IK(VN);
        if (je(NN, "ph-sensitive") || je(NN, "ph-no-capture")) return !1
      }
      if (je(IK(NN), "ph-include")) return !0;
      const tN = NN.type || "";
      if (Ge(tN)) switch (tN.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const ON = NN.name || NN.id || "";
      return !Ge(ON) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(ON.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function HH(NN) {
      return !!(CK(NN, "input") && !["button", "checkbox", "submit", "reset"].includes(NN.type) || CK(NN, "select") || CK(NN, "textarea") || "true" === NN.getAttribute("contenteditable"))
    }
    const FH = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      fH = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      rH = [16, 15, 14, 13],
      dH = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      LH = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      BH = /[0-9A-Za-z_]/;

    function jH(NN) {
      let nN = 0,
        eN = !1;
      for (let tN = NN.length - 1; tN >= 0; tN--) {
        let ON = NN.charCodeAt(tN) - 48;
        eN && (ON *= 2, ON > 9 && (ON -= 9)), nN += ON, eN = !eN
      }
      return nN % 10 == 0
    }

    function TH(NN) {
      let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (oe(NN)) return !1;
      if (Ge(NN)) {
        if (NN = Te(NN), nN ? FH.test((NN || "").replace(/[- ]/g, "")) : function(NN) {
            let nN;
            for (fH.lastIndex = 0; nN = fH.exec(NN);) {
              const NN = nN[2];
              if (!NN) continue;
              const eN = NN.replace(/[- ]/g, "");
              for (let nN = 0; eN.length > nN; nN++)
                for (const NN of rH) {
                  const tN = nN + NN;
                  if (eN.length >= tN) {
                    const NN = eN.slice(nN, tN);
                    if (FH.test(NN) && jH(NN)) return !0
                  }
                }
            }
            return !1
          }(NN)) return !1;
        if (nN ? dH.test(NN) : function(NN) {
            let nN;
            for (LH.lastIndex = 0; nN = LH.exec(NN);) {
              const NN = nN[1],
                eN = nN[3];
              if (!(NN && eN && BH.test(NN) && BH.test(eN))) return !0
            }
            return !1
          }(NN)) return !1
      }
      return !0
    }

    function hH(NN) {
      let nN = kK(NN);
      return nN = `${nN} ${RH(NN)}`.trim(), TH(nN) ? nN : ""
    }

    function RH(NN) {
      let nN = "";
      return NN && NN.childNodes && NN.childNodes.length && lu(NN.childNodes, (function(NN) {
        var eN;
        if (NN && "span" === (null === (eN = NN.tagName) || void 0 === eN ? void 0 : eN.toLowerCase())) try {
          const eN = kK(NN);
          nN = `${nN} ${eN}`.trim(), NN.childNodes && NN.childNodes.length && (nN = `${nN} ${RH(NN)}`.trim())
        } catch (NN) {
          ku.error("[AutoCapture]", NN)
        }
      })), nN
    }

    function XH(NN) {
      return NN.replace(/"|\\"/g, '\\"')
    }

    function YH(NN) {
      const nN = NN.attr__class;
      if (nN) return Je(nN) ? nN : pK(nN)
    }
    const gH = Uu("[Dead Clicks]"),
      JH = () => !0,
      iH = NN => {
        var nN;
        const eN = !!(null === (nN = NN.instance.persistence) || void 0 === nN ? void 0 : nN.get_property(kN)),
          tN = NN.instance.config.capture_dead_clicks;
        return Me(tN) ? tN : !!we(tN) || eN
      };
    var wH = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(NN, nN, eN) {
        this.instance = NN, this.isEnabled = nN, this.onCapture = eN, this.startIfEnabledOrStop()
      }
      onRemoteConfig(NN) {
        if (!NN.ok) return;
        const nN = NN.config;
        "captureDeadClicks" in nN && (this.instance.persistence && this.instance.persistence.register({
          [kN]: nN.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(NN) {
        var nN, eN, tN;
        (null === (nN = fe.__PosthogExtensions__) || void 0 === nN ? void 0 : nN.initDeadClicksAutocapture) ? NN(): null === (eN = fe.__PosthogExtensions__) || void 0 === eN || null === (tN = eN.loadExternalDependency) || void 0 === tN || tN.call(eN, this.instance, "dead-clicks-autocapture", (nN => {
          nN ? gH.error("failed to load script", nN) : NN()
        }))
      }
      _start() {
        var NN;
        if (ee) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (NN = fe.__PosthogExtensions__) || void 0 === NN ? void 0 : NN.initDeadClicksAutocapture)) {
            const NN = we(this.instance.config.capture_dead_clicks) ? JO({}, this.instance.config.capture_dead_clicks) : {};
            NN.__onCapture = this.onCapture, this.onCapture && (NN.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = fe.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, NN), this._lazyLoadedDeadClicksAutocapture.start(ee), gH.info("starting...")
          }
        } else gH.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, gH.info("stopping..."))
      }
    };
    const ZH = Uu("[SegmentIntegration]");

    function bH(NN, nN) {
      let eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const tN = NN.config.segment;
      if (!tN) return nN();
      const {
        analytics: ON,
        filterProperties: VN
      } = (NN => ie(NN.register))(uN = tN) ? {
        analytics: uN
      } : uN;
      var uN;
      ! function(NN, nN, eN, tN) {
        const ON = nN => {
            const ON = () => nN.anonymousId() || uK();
            NN.config.get_device_id = ON, tN && nN.id() && (NN.register({
              distinct_id: nN.id(),
              $device_id: ON()
            }), NN.persistence.set_property(Rn, an)), eN(tN ? void 0 : nN.anonymousId() || void 0)
          },
          VN = nN.user();
        "then" in VN && ie(VN.then) ? VN.then(ON) : ON(VN)
      }(NN, ON, (eN => {
        ON.register(function(NN, nN) {
          let {
            filterProperties: eN
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || ZH.warn("This browser does not have Promise support, and can not use the segment integration");
          const tN = (tN, ON) => {
            if (!ON) return tN;
            const VN = !!nN && tN.event.anonymousId === nN && !tN.event.userId;
            VN || tN.event.userId || tN.event.anonymousId === NN.get_distinct_id() || (ZH.info("No userId set, resetting PostHog"), NN.reset()), VN || (nN = void 0), tN.event.userId && tN.event.userId !== NN.get_distinct_id() && (ZH.info("UserId set, identifying with PostHog"), NN.identify(tN.event.userId));
            let uN = NN.calculateEventProperties(ON, tN.event.properties);
            if (!oe(eN)) {
              const NN = tN.event.properties || {},
                nN = {};
              for (const eN of Object.keys(uN)) Ye.call(NN, eN) || (nN[eN] = uN[eN]);
              const ON = ((NN, nN) => {
                const eN = Je(NN) ? NN : [NN];
                let tN = JO({}, nN);
                for (const ON of eN) try {
                  if (tN = ON(tN), oe(tN)) return null
                } catch (NN) {
                  return ZH.error("Error in Segment filterProperties:", NN), null
                }
                return tN
              })(eN, nN);
              if (oe(ON)) return tN;
              uN = ON
            }
            return tN.event.properties = Object.assign({}, uN, tN.event.properties), tN
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: NN => tN(NN, NN.event.event),
            page: NN => tN(NN, mn),
            identify: NN => tN(NN, zn),
            screen: NN => tN(NN, "$screen")
          }
        }(NN, eN, {
          filterProperties: VN
        })).then((() => {
          nN()
        }), (NN => {
          ZH.error("Failed to register the Segment integration", NN), nN()
        }))
      }), eN)
    }
    const GH = "posthog-js";

    function sH(NN) {
      let {
        organization: nN,
        projectId: eN,
        prefix: tN,
        severityAllowList: ON = ["error"],
        sendExceptionsToPostHog: VN = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return uN => {
        var KN, HN, FN, fN, rN;
        if ("*" !== ON && !ON.includes(uN.level) || !NN.__loaded) return uN;
        uN.tags || (uN.tags = {});
        const dN = NN.requestRouter.endpointFor("ui", `/project/${NN.config.token}/person/${NN.get_distinct_id()}`);
        uN.tags["PostHog Person URL"] = dN, NN.sessionRecordingStarted() && (uN.tags["PostHog Recording URL"] = NN.get_session_replay_url({
          withTimestamp: !0
        }));
        const LN = (null === (KN = uN.exception) || void 0 === KN ? void 0 : KN.values) || [],
          BN = LN.map((NN => JO(JO({}, NN), {}, {
            stacktrace: NN.stacktrace ? JO(JO({}, NN.stacktrace), {}, {
              type: "raw",
              frames: (NN.stacktrace.frames || []).map((NN => JO(JO({}, NN), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          jN = {
            $exception_message: (null === (HN = LN[0]) || void 0 === HN ? void 0 : HN.value) || uN.message,
            $exception_type: null === (FN = LN[0]) || void 0 === FN ? void 0 : FN.type,
            $exception_level: uN.level,
            $exception_list: BN,
            $sentry_event_id: uN.event_id,
            $sentry_exception: uN.exception,
            $sentry_exception_message: (null === (fN = LN[0]) || void 0 === fN ? void 0 : fN.value) || uN.message,
            $sentry_exception_type: null === (rN = LN[0]) || void 0 === rN ? void 0 : rN.type,
            $sentry_tags: uN.tags
          };
        var TN;
        return nN && eN && (jN.$sentry_url = (tN || "https://sentry.io/organizations/") + nN + "/issues/?project=" + eN + "&query=" + uN.event_id), VN && (null === (TN = NN.exceptions) || void 0 === TN || TN.sendExceptionEvent(jN)), uN
      }
    }
    var cH = class {
        constructor(NN, nN, eN, tN, ON, VN) {
          this.name = GH, this.setupOnce = function(uN) {
            uN(sH(NN, {
              organization: nN,
              projectId: eN,
              prefix: tN,
              severityAllowList: ON,
              sendExceptionsToPostHog: null == VN || VN
            }))
          }
        }
      },
      oH = class {
        constructor(NN) {
          this._onSessionIdChange = (NN, nN, eN) => {
            eN && (eN.noSessionId || eN.activityTimeout || eN.sessionPastMaximumLength || eN.crossTabAdoption) && (ku.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: NN,
              changeReason: eN
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = NN, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var NN;
          this._unsubscribeSessionId = null === (NN = this._instance.sessionManager) || void 0 === NN ? void 0 : NN.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var NN;
          null === (NN = this._unsubscribeSessionId) || void 0 === NN || NN.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(NN, nN) {
          var eN;
          const tN = this._previousPageViewProperties(NN, nN);
          return this._currentPageview = {
            pathname: null !== (eN = null == An ? void 0 : An.location.pathname) && void 0 !== eN ? eN : "",
            pageViewId: nN,
            timestamp: NN
          }, this._instance.scrollManager.resetContext(), tN
        }
        doPageLeave(NN) {
          var nN;
          return this._previousPageViewProperties(NN, null === (nN = this._currentPageview) || void 0 === nN ? void 0 : nN.pageViewId)
        }
        doEvent() {
          var NN;
          return {
            $pageview_id: null === (NN = this._currentPageview) || void 0 === NN ? void 0 : NN.pageViewId
          }
        }
        _previousPageViewProperties(NN, nN) {
          const eN = this._currentPageview;
          if (!eN) return {
            $pageview_id: nN
          };
          let tN = {
            $pageview_id: nN,
            $prev_pageview_id: eN.pageViewId
          };
          const ON = this._instance.scrollManager.getContext();
          if (ON && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: NN,
              lastScrollY: nN,
              maxScrollY: eN,
              maxContentHeight: VN,
              lastContentY: uN,
              maxContentY: KN
            } = ON;
            if (!(be(NN) || be(nN) || be(eN) || be(VN) || be(uN) || be(KN))) {
              NN = Math.ceil(NN), nN = Math.ceil(nN), eN = Math.ceil(eN), VN = Math.ceil(VN), uN = Math.ceil(uN), KN = Math.ceil(KN);
              const ON = NN > 1 ? ze(nN / NN, 0, 1, ku) : 1,
                HN = NN > 1 ? ze(eN / NN, 0, 1, ku) : 1,
                FN = VN > 1 ? ze(uN / VN, 0, 1, ku) : 1,
                fN = VN > 1 ? ze(KN / VN, 0, 1, ku) : 1;
              tN = xu(tN, {
                $prev_pageview_last_scroll: nN,
                $prev_pageview_last_scroll_percentage: ON,
                $prev_pageview_max_scroll: eN,
                $prev_pageview_max_scroll_percentage: HN,
                $prev_pageview_last_content: uN,
                $prev_pageview_last_content_percentage: FN,
                $prev_pageview_max_content: KN,
                $prev_pageview_max_content_percentage: fN
              })
            }
          }
          return eN.pathname && (tN.$prev_pageview_pathname = eN.pathname), eN.timestamp && (tN.$prev_pageview_duration = (NN.getTime() - eN.timestamp.getTime()) / 1e3), tN
        }
      };
    const yH = ["flags", "surveys"],
      CH = {
        [JN]: {
          exposure: "hidden"
        },
        [bN]: {
          exposure: "hidden"
        },
        [GN]: {
          exposure: "hidden"
        },
        [CN]: {
          exposure: "hidden"
        },
        [cN]: {
          exposure: "hidden"
        },
        [yN]: {
          exposure: "hidden"
        },
        [MN]: {
          exposure: "event"
        },
        [DN]: {
          exposure: "hidden"
        },
        [QN]: {
          exposure: "hidden"
        },
        [pN]: {
          exposure: "event"
        },
        [vN]: {
          exposure: "hidden"
        },
        [IN]: {
          exposure: "event"
        },
        [SN]: {
          exposure: "event"
        },
        [kN]: {
          exposure: "event"
        },
        [UN]: {
          exposure: "hidden"
        },
        [lN]: {
          exposure: "event"
        },
        [xN]: {
          exposure: "hidden"
        },
        [aN]: {
          exposure: "hidden"
        },
        [qN]: {
          exposure: "hidden"
        },
        [AN]: {
          exposure: "event"
        },
        [PN]: {
          exposure: "event",
          shouldSkipFromEventProperties: NN => ce(NN)
        },
        [Nn]: {
          exposure: "event"
        },
        [nn]: {
          exposure: "event"
        },
        [en]: {
          exposure: "event"
        },
        [tn]: {
          exposure: "event"
        },
        [On]: {
          exposure: "hidden"
        },
        [LN]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [KN]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [uN]: {
          exposure: "hidden"
        },
        [HN]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [RN]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [rN]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [dN]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [XN]: {
          exposure: "hidden"
        },
        [YN]: {
          exposure: "hidden"
        },
        [jN]: {
          exposure: "hidden"
        },
        [BN]: {
          exposure: "hidden"
        },
        [un]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [Kn]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [Hn]: {
          exposure: "event"
        },
        [Fn]: {
          exposure: "hidden"
        },
        [fn]: {
          exposure: "hidden"
        },
        [rn]: {
          exposure: "hidden"
        },
        [dn]: {
          exposure: "hidden"
        },
        [Ln]: {
          exposure: "hidden"
        },
        [Bn]: {
          exposure: "event"
        },
        [jn]: {
          exposure: "event"
        },
        [Tn]: {
          exposure: "event"
        },
        [hn]: {
          exposure: "event"
        },
        [TN]: {
          exposure: "hidden"
        },
        [hN]: {
          exposure: "hidden"
        },
        [Vn]: {
          exposure: "event"
        },
        [FN]: {
          exposure: "hidden"
        },
        [fN]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [Rn]: {
          exposure: "hidden"
        },
        [Xn]: {
          exposure: "hidden"
        },
        [Yn]: {
          exposure: "hidden"
        },
        [gn]: {
          exposure: "hidden"
        },
        [Jn]: {
          exposure: "hidden"
        },
        [wn]: {
          exposure: "hidden"
        },
        [Zn]: {
          exposure: "hidden"
        },
        [EN]: {
          exposure: "event"
        },
        [mN]: {
          exposure: "event"
        },
        [WN]: {
          exposure: "event"
        },
        [zN]: {
          exposure: "event"
        },
        [sn]: {
          exposure: "event"
        },
        [cn]: {
          exposure: "event"
        },
        [yn]: {
          exposure: "hidden"
        },
        [Cn]: {
          exposure: "hidden"
        },
        [Mn]: {
          exposure: "hidden"
        },
        [Dn]: {
          exposure: "hidden"
        },
        [pn]: {
          exposure: "hidden"
        },
        [vn]: {
          exposure: "hidden"
        },
        [In]: {
          exposure: "hidden"
        },
        [Sn]: {
          exposure: "hidden"
        },
        [kn]: {
          exposure: "hidden"
        },
        [Un]: {
          exposure: "event"
        }
      },
      MH = [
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
      DH = NN => {
        const nN = CH[NN];
        if (nN) return nN;
        for (const [eN, tN] of MH)
          if (0 === NN.indexOf(eN)) return tN
      };

    function pH() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (tN) {
        return
      }
    }
    const vH = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (tN) {
          return !1
        }
      },
      IH = (NN, nN) => NN >= nN && vH(),
      SH = (NN, nN, eN, tN) => {
        if (0 === NN) {
          if (vH()) {
            const NN = nN + 1;
            return NN === eN && tN(), NN
          }
          return nN
        }
        return 0
      },
      kH = (NN, nN) => {
        try {
          let eN;
          return JSON.stringify(NN, ((NN, nN) => {
            var tN;
            return Se(nN) ? (null !== (tN = eN) && void 0 !== tN || (eN = new WeakMap), eN.has(nN) || eN.set(nN, mu(nN)), eN.get(nN)) : "bigint" == typeof nN ? nN.toString() : nN
          }), nN)
        } catch (nN) {
          return Re(NN)
        }
      },
      UH = NN => {
        const nN = null == ee ? void 0 : ee.createElement("a");
        return be(nN) ? null : (nN.href = NN, nN)
      },
      QH = function(NN, nN) {
        const eN = ((NN.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let tN;
        for (let ON = 0; eN.length > ON; ON++) {
          const NN = eN[ON].split("=");
          if (NN[0] === nN) {
            tN = NN;
            break
          }
        }
        if (!Je(tN) || 2 > tN.length) return "";
        {
          let NN = tN[1];
          try {
            NN = decodeURIComponent(NN)
          } catch (nN) {
            ku.error("Skipping decoding for malformed query param: " + NN)
          }
          return NN.replace(/\+/g, " ")
        }
      },
      lH = function(NN, nN, eN) {
        if (!NN || !nN || !nN.length) return NN;
        const tN = NN.split("#"),
          ON = tN[1],
          VN = (tN[0] || "").split("?"),
          uN = VN[1],
          KN = VN[0],
          HN = (uN || "").split("&"),
          FN = [];
        for (let rN = 0; HN.length > rN; rN++) {
          const NN = HN[rN].split("=");
          Je(NN) && (nN.includes(NN[0]) ? FN.push(NN[0] + "=" + eN) : FN.push(HN[rN]))
        }
        let fN = KN;
        return null != uN && (fN += "?" + FN.join("&")), null != ON && (fN += "#" + ON), fN
      },
      xH = function(NN, nN) {
        const eN = NN.match(new RegExp(nN + "=([^&]*)"));
        return eN ? eN[1] : null
      },
      aH = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      PH = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...aH],
      EH = "<masked>",
      mH = ["li_fat_id"];

    function WH(NN, nN, eN) {
      if (!ee) return {};
      const tN = nN ? [...aH, ...eN || []] : [],
        ON = zH(lH(ee.URL, tN, EH), NN),
        VN = function() {
          const NN = {};
          return lu(mH, (function(nN) {
            const eN = NK(nN);
            NN[nN] = eN || null
          })), NN
        }();
      return xu(VN, ON)
    }

    function zH(NN, nN) {
      const eN = PH.concat(nN || []),
        tN = {};
      return lu(eN, (function(nN) {
        const eN = QH(NN, nN);
        tN[nN] = eN || null
      })), tN
    }

    function qH(NN) {
      const nN = function(NN) {
          return NN ? 0 === NN.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === NN.search("https?://(.*)bing.com") ? "bing" : 0 === NN.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === NN.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(NN),
        eN = "yahoo" != nN ? "q" : "p",
        tN = {};
      if (!ce(nN)) {
        tN.$search_engine = nN;
        const NN = ee ? QH(ee.referrer, eN) : "";
        NN.length && (tN.ph_keyword = NN)
      }
      return tN
    }

    function AH() {
      return navigator.language || navigator.userLanguage
    }

    function NF() {
      const NN = AH();
      return "string" == typeof NN ? NN.split("-")[0] : void 0
    }
    const nF = "$direct";

    function eF() {
      return (null == ee ? void 0 : ee.referrer) || nF
    }

    function tF(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const tN = NN ? [...aH, ...nN || []] : [],
        ON = eN ? BO(null == te ? void 0 : te.href) : null == te ? void 0 : te.href,
        VN = null == ON ? void 0 : ON.substring(0, 1e3);
      return {
        r: eF().substring(0, 1e3),
        u: VN ? lH(VN, tN, EH) : void 0
      }
    }

    function OF(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var eN;
      const {
        r: tN,
        u: ON
      } = NN, VN = nN ? BO(ON) : ON, uN = {
        $referrer: tN,
        $referring_domain: null == tN ? void 0 : tN == nF ? nF : null === (eN = UH(tN)) || void 0 === eN ? void 0 : eN.host
      };
      if (VN) {
        uN.$current_url = VN;
        const NN = UH(VN);
        uN.$host = null == NN ? void 0 : NN.host, uN.$pathname = null == NN ? void 0 : NN.pathname;
        const nN = zH(VN);
        xu(uN, nN)
      }
      if (tN) {
        const NN = qH(tN);
        xu(uN, NN)
      }
      return uN
    }

    function VF() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (tN) {
        return
      }
    }
    const uF = {
        flags: fN,
        surveys: Kn
      },
      KF = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      HF = NN => `${NN}_cookie_identity_change_pending`,
      FF = NN => {
        let nN = "",
          eN = 0;
        for (const tN of NN) {
          const NN = encodeURIComponent(JSON.stringify(tN).slice(1, -1)).length;
          if (eN + NN > 1e3) break;
          nN += tN, eN += NN
        }
        return nN
      },
      fF = "main",
      rF = [LN, KN, HN, RN, rN, fN, dN, jN],
      dF = NN => -1 !== rF.indexOf(NN),
      LF = [cN, yN],
      BF = NN => -1 !== LF.indexOf(NN),
      jF = (NN, nN) => {
        try {
          return JSON.stringify(NN) === JSON.stringify(nN)
        } catch (VN) {
          return NN === nN
        }
      },
      TF = NN => {
        if (!NN) return {};
        const nN = JSON.parse(NN);
        return we(nN) ? nN : {}
      },
      hF = (NN, nN) => {
        lu(NN, ((eN, tN) => {
          const ON = DH(tN);
          ON && "event" !== ON.exposure || {}.hasOwnProperty.call(nN, tN) || delete NN[tN]
        }))
      };
    var RF = class {
      constructor(NN, nN) {
        let eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !NN.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = NN, this._ownsSplitStorage = eN, this.props = {}, this._campaign_params_url = void 0, this._name = (NN => {
            let nN = "";
            return NN.token && (nN = NN.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), NN.persistence_name ? "ph_" + NN.persistence_name : "ph_" + nN + "_posthog"
          })(NN), this._disabled = NN.disable_persistence || !!nN, this.vj = this._buildStorage(NN), this._splitStorage = this._resolveSplitStorage(NN), this.load(tN), this._markLoadedCrossTabFeatureFlagChangesPending(), NN.debug && ku.info("Persistence loaded", NN.persistence, JO({}, this.props)), this.update_config(NN, NN, nN), this.save(), An) {
          const NN = () => this.flush();
          qu(An, "beforeunload", NN, {
            capture: !1
          }), qu(An, "pagehide", NN, {
            capture: !1
          }), this._onStorage = NN => {
            if (this._splitStorageEligible && (!NN.storageArea || NN.storageArea === (null == An ? void 0 : An.localStorage)) && NN.key)
              if (NN.key !== this._name) {
                if (this._splitStorage) {
                  const nN = yH.find((nN => NN.key === this._groupEntryName(nN)));
                  nN && this._syncCrossTabFeatureFlagProperties(NN.key, nN)
                }
              } else this._syncCrossTabFeatureFlagProperties(NN.key, fF)
          }, qu(An, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(NN) {
        Object.entries(NN).forEach((NN => {
          let [nN, eN] = NN;
          const tN = this._pendingCrossTabFeatureFlagChanges.get(nN);
          if (!dF(nN) || !0 === tN) return;
          if (!0 === eN) return void this._setCrossTabFeatureFlagChangesPending(nN, !0);
          const ON = new Set(tN || []);
          eN.forEach((NN => ON.add(NN))), ON.size && this._setCrossTabFeatureFlagChangesPending(nN, ON)
        }))
      }
      onCrossTabFeatureFlagChange(NN) {
        return this._crossTabFeatureFlagHandlers.add(NN), () => this._crossTabFeatureFlagHandlers.delete(NN)
      }
      destroy() {
        this._onStorage && An && (An.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(NN, nN) {
        let eN, tN, ON = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (tN = LK._get(NN), ce(tN)) {
            const NN = this._slotWriteState(nN);
            return NN.storageValue = null, nN !== fF && (NN.persisted = !1), !1
          }
          eN = TF(tN)
        } catch (NN) {
          return !1
        }
        const VN = nN === fF ? eN : LK._parse(this._name);
        if (VN && this._hasCrossTabFeatureFlagIdentityMismatch(VN)) return !1;
        const uN = this._mergeCrossTabFeatureFlagProperties(eN, nN, ON);
        return nN === fF && this._splitStorage && !jF(this._partitionProps().main, eN) || this._rememberCrossTabStorageFingerprint(eN, nN, !0, tN), uN
      }
      _hasCrossTabFeatureFlagIdentityMismatch(NN) {
        const nN = this.props[iN],
          eN = NN[iN];
        return !be(nN) && !be(eN) && nN !== eN
      }
      _rememberCrossTabStorageFingerprint(NN, nN, eN, tN) {
        const ON = this._slotWriteState(nN);
        ON.storageValue = tN, nN !== fF && (ON.persisted = eN);
        try {
          ON.fingerprint = this._entryFingerprint(NN, nN)
        } catch (NN) {
          ON.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(NN, nN, eN) {
        let tN = !1;
        return rF.forEach((eN => {
          var ON;
          const VN = null === (ON = DH(eN)) || void 0 === ON ? void 0 : ON.storageGroup;
          if (nN === fF && this._splitStorage && VN || nN !== fF && VN !== nN) return;
          const uN = eN in NN,
            KN = this._mergePendingCrossTabFeatureFlagChanges(eN, uN ? NN[eN] : void 0),
            HN = this._pendingCrossTabFeatureFlagChanges.has(eN) ? eN in this.props : uN;
          HN === eN in this.props && jF(KN, this.props[eN]) || (HN ? this._setProp(eN, KN, !1) : this._deleteProp(eN, !1), tN = !0)
        })), tN && eN && this._crossTabFeatureFlagHandlers.forEach((NN => NN())), tN
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const NN = LK._get(this._name),
            nN = this._slotWriteState(fF);
          let eN, tN = !1,
            ON = !1;
          if (NN !== nN.storageValue)
            if (ce(NN)) nN.storageValue = null;
            else {
              if (eN = TF(NN), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(eN), this._crossTabFeatureFlagIdentityMismatch) return !1;
              ON = this._mergeCrossTabFeatureFlagProperties(eN, fF, !1), !this._splitStorage || jF(this._partitionProps().main, eN) ? this._rememberCrossTabStorageFingerprint(eN, fF, !0, NN) : nN.storageValue = NN, tN = !0
            } return this._splitStorage && yH.forEach((NN => {
            const nN = LK._get(this._groupEntryName(NN)),
              VN = this._slotWriteState(NN),
              uN = eN || {},
              KN = tN && rF.some((nN => {
                var eN;
                return (null === (eN = DH(nN)) || void 0 === eN ? void 0 : eN.storageGroup) === NN && nN in uN
              }));
            if (nN === VN.storageValue && !KN) return;
            if (ce(nN)) return VN.storageValue = null, VN.persisted = !1, void(KN && (ON = this._mergeCrossTabFeatureFlagProperties(uN, NN, !1) || ON));
            const HN = TF(nN);
            ON = this._mergeCrossTabFeatureFlagProperties(HN, NN, !1) || ON, this._rememberCrossTabStorageFingerprint(HN, NN, !0, nN)
          })), ON
        } catch (tN) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(NN, nN) {
        this._pendingCrossTabFeatureFlagChanges.set(NN, nN);
        const eN = DH(NN);
        (null == eN ? void 0 : eN.volatile) || (this._slotWriteState((this._splitStorage ? null == eN ? void 0 : eN.storageGroup : void 0) || fF).fingerprint = void 0, this._markGroupDirty(NN))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        rF.forEach((NN => this._pendingCrossTabFeatureFlagChanges.set(NN, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const NN = LK._get(this._name),
            nN = TF(NN);
          this._slotWriteState(fF).storageValue = NN, rF.forEach((NN => {
            var eN;
            const tN = this._splitStorage ? null === (eN = DH(NN)) || void 0 === eN ? void 0 : eN.storageGroup : void 0,
              ON = tN ? LK._get(this._groupEntryName(tN)) : null;
            if (tN) {
              const NN = this._slotWriteState(tN);
              NN.storageValue = ON, NN.persisted = !ce(ON)
            }
            const VN = tN && !ce(ON) ? TF(ON) : nN;
            NN in this.props ? this._markPendingCrossTabFeatureFlagChanges(NN, VN[NN], this.props[NN]) : NN in VN && this._setCrossTabFeatureFlagChangesPending(NN, !0)
          }))
        } catch (tN) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(NN, nN) {
        const eN = this._pendingCrossTabFeatureFlagChanges.get(NN);
        if (!eN) return nN;
        if (!0 === eN) return this.props[NN];
        if ("$active_feature_flags" === NN) {
          const tN = new Set(Je(nN) ? nN : []),
            ON = new Set(Je(this.props[NN]) ? this.props[NN] : []);
          return eN.forEach((NN => ON.has(NN) ? tN.add(NN) : tN.delete(NN))), Array.from(tN)
        }
        const tN = we(nN) ? JO({}, nN) : {},
          ON = we(this.props[NN]) ? this.props[NN] : {};
        return eN.forEach((NN => {
          NN in ON ? tN[NN] = ON[NN] : delete tN[NN]
        })), tN
      }
      _markPendingCrossTabFeatureFlagChanges(NN, nN, eN) {
        if (!dF(NN)) return;
        const tN = this._pendingCrossTabFeatureFlagChanges.get(NN);
        if (!0 === tN) return;
        let ON = nN;
        if (this._splitStorageEligible) try {
          var VN;
          const nN = this._splitStorage ? null === (VN = DH(NN)) || void 0 === VN ? void 0 : VN.storageGroup : void 0,
            eN = nN ? this._groupEntryName(nN) : this._name;
          ON = TF(LK._get(eN))[NN]
        } catch (NN) {}
        const uN = new Set(tN || []);
        if ("$active_feature_flags" === NN) {
          if (!be(nN) && !Je(nN) || !be(ON) && !Je(ON) || !Je(eN)) return void this._setCrossTabFeatureFlagChangesPending(NN, !0);
          const tN = new Set(nN || []),
            VN = new Set(ON || []),
            KN = new Set(eN);
          new Set([...tN, ...KN]).forEach((NN => {
            tN.has(NN) !== KN.has(NN) && uN.add(NN)
          })), uN.forEach((NN => {
            VN.has(NN) === KN.has(NN) && uN.delete(NN)
          }))
        } else {
          if (!we(eN)) return void(jF(ON, eN) ? this._pendingCrossTabFeatureFlagChanges.delete(NN) : this._setCrossTabFeatureFlagChangesPending(NN, !0));
          {
            if (!be(nN) && !we(nN) || be(nN) && Ze(eN) && be(ON)) return void this._setCrossTabFeatureFlagChangesPending(NN, !0);
            const tN = we(nN) ? nN : {},
              VN = we(ON) ? ON : {};
            new Set([...Object.keys(tN), ...Object.keys(eN)]).forEach((NN => {
              NN in tN == NN in eN && jF(tN[NN], eN[NN]) || uN.add(NN)
            })), uN.forEach((NN => {
              NN in VN == NN in eN && jF(VN[NN], eN[NN]) && uN.delete(NN)
            }))
          }
        }
        uN.size ? this._setCrossTabFeatureFlagChangesPending(NN, uN) : this._pendingCrossTabFeatureFlagChanges.delete(NN)
      }
      _saveDebounceMs() {
        var NN;
        const nN = null === (NN = this._config) || void 0 === NN ? void 0 : NN.persistence_save_debounce_ms;
        return ye(nN) && nN > 0 ? nN : 0
      }
      _rememberCurrentCookieProperties(NN) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (NN) try {
            const nN = XK(NN, this._config.cookie_persisted_properties || []),
              eN = gK(nN, this._config.cookie_persisted_properties || []),
              tN = JSON.stringify(nN) + "|" + JSON.stringify(eN),
              ON = rK._get(this._name) || void 0;
            ON && iK(this._name, ON) === tN && (this._lastSeenCookiePropertiesFingerprint = tN, this._lastSeenMainCookieValue = ON)
          } catch (NN) {} else try {
            const NN = rK._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = NN ? iK(this._name, NN) : void 0, this._lastSeenMainCookieValue = NN
          } catch (NN) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(NN) {
        let nN, eN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !eN || this._cookieSyncSuppressed || !NN.cookieWinsOnConflict || "localstorage+cookie" !== NN.persistence.toLowerCase()) return !1;
        try {
          nN = rK._get(this._name) || void 0
        } catch (NN) {}
        if (!nN || nN === this._lastSeenMainCookieValue) return !1;
        const tN = iK(this._name, nN);
        let ON;
        try {
          ON = RK(JSON.parse(nN))
        } catch (NN) {
          return !1
        }
        if ((rK._get(this._name) || void 0) !== nN) return !1;
        this._lastSeenCookiePropertiesFingerprint = tN, this._lastSeenMainCookieValue = nN;
        const VN = JK(this._name, nN),
          uN = [...jK, ...VN.properties],
          dN = {};
        if (Object.keys(ON).forEach((NN => {
            const nN = ON[NN];
            (be(nN) || ce(nN) || "" === nN || "$user_state" === NN && "anonymous" !== nN && "identified" !== nN) && (dN[NN] = !0, delete ON[NN])
          })), Ze(ON)) return !1;
        const hN = "distinct_id" in ON || "anonymous" === ON.$user_state || "identified" === ON.$user_state,
          XN = this.props,
          YN = XN[iN],
          gN = XN[Rn],
          JN = xu({}, XN);
        [...jK, ...NN.cookie_persisted_properties || []].forEach((NN => {
          if (-1 !== uN.indexOf(NN) && !(NN in ON) && !dN[NN] && (hN || "distinct_id" !== NN && "$user_state" !== NN)) {
            const nN = JN[NN];
            (VN.isValid || -1 === jK.indexOf(NN) || !1 !== nN && 0 !== nN) && delete JN[NN]
          }
        })), this.props = xu(JN, ON), rF.forEach((NN => {
          const nN = NN in this.props;
          NN in XN === nN && jF(XN[NN], this.props[NN]) || (nN ? this._markPendingCrossTabFeatureFlagChanges(NN, XN[NN], this.props[NN]) : this._setCrossTabFeatureFlagChangesPending(NN, !0))
        })), !hN || "$user_state" in ON || "$user_state" in this.props || this._setProp(Rn, xn);
        const wN = this.props[iN],
          ZN = this.props[Rn];
        return !hN || wN === YN && ZN === gN || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, GK._set(HF(this._name), !0), this._deleteProp(jN), this._deleteProp(KN), this._deleteProp(LN), this._deleteProp(HN), this._deleteProp(RN), this._deleteProp(rN), this._deleteProp(fN), this._deleteProp(FN), this._deleteProp(TN), "anonymous" !== ZN || "identified" !== gN && "anonymous" !== ON.$user_state && (be(YN) || wN === YN) || (hF(this.props, ON), this._deleteProp(BN)), "identified" === ZN ? this.props.$user_id = wN : delete this.props.$user_id, this._deleteProp(bN)), !0
      }
      consumeCookieIdentityChange() {
        const NN = HF(this._name),
          nN = this._cookieIdentityChangePending || !!GK._get(NN);
        return this._cookieIdentityChangePending = !1, nN && GK._remove(NN), nN
      }
      _beginCookieSyncSuppression() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !NN || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (be(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[fF], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          NN ? this._publishSuppressedCookieSnapshot() : be(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(NN) {
        -1 === KF.indexOf(NN.persistence.toLowerCase()) && (ku.critical("Unknown persistence type " + NN.persistence + "; falling back to localStorage+cookie"), NN.persistence = "localStorage+cookie");
        const nN = function() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const tN = [...jK, ...NN];
          return JO(JO({}, LK), {}, {
            _parse(NN) {
              try {
                let VN, uN = {};
                try {
                  VN = rK._get(NN) || void 0, uN = VN ? RK(JSON.parse(VN)) : {}
                } catch (NN) {}
                const KN = JSON.parse(LK._get(NN) || "{}");
                let HN;
                if (nN) {
                  const nN = JK(NN, VN),
                    eN = [...jK, ...nN.properties],
                    FN = {};
                  Object.keys(uN).forEach((NN => {
                    const nN = uN[NN];
                    ce(nN) || "" === nN || "$user_state" === NN && "anonymous" !== nN && "identified" !== nN || (FN[NN] = nN)
                  }));
                  const fN = "distinct_id" in FN || "anonymous" === FN.$user_state || "identified" === FN.$user_state;
                  if (Object.keys(FN).length > 0) {
                    var ON;
                    const NN = KN[iN],
                      VN = null !== (ON = KN.$user_state) && void 0 !== ON ? ON : xn;
                    tN.forEach((NN => {
                      if (-1 !== eN.indexOf(NN) && !(NN in uN) && (fN || "distinct_id" !== NN && "$user_state" !== NN)) {
                        const eN = KN[NN];
                        (nN.isValid || -1 === jK.indexOf(NN) || !1 !== eN && 0 !== eN) && delete KN[NN]
                      }
                    })), !fN || "$user_state" in uN || "$user_state" in KN || (KN[Rn] = xn), !fN || ("distinct_id" in FN ? FN[iN] : KN[iN]) === NN && ("$user_state" in FN ? FN[Rn] : KN[Rn]) === VN || (BK.forEach((NN => delete KN[NN])), "identified" === FN.$user_state && "distinct_id" in FN ? KN.$user_id = FN[iN] : delete KN.$user_id, "identified" !== FN.$user_state && (delete KN[Vn], delete KN[BN]), delete KN.__alias)
                  }
                  HN = xu(KN, FN)
                } else HN = xu(uN, KN);
                return eN() || LK._set(NN, HN), HN
              } catch (NN) {}
              return null
            },
            _set(eN, tN, ON, VN, uN, KN) {
              const HN = LK._set(eN, tN, void 0, void 0, KN);
              try {
                const FN = XK(tN, NN);
                if (Object.keys(FN).length) {
                  if (nN) {
                    const nN = TK(eN),
                      fN = gK(FN, NN);
                    if (rK._set(nN, fN, ON, VN, uN, KN), rK._get(nN) !== JSON.stringify(fN)) {
                      rK._remove(nN, VN);
                      const NN = XK(tN);
                      return rK._set(eN, NN, ON, VN, uN, KN), HN
                    }
                  }
                  rK._set(eN, FN, ON, VN, uN, KN)
                }
              } catch (NN) {
                LK._error(NN)
              }
              return HN
            },
            _remove(NN, nN) {
              try {
                null == An || An.localStorage.removeItem(NN), rK._remove(NN, nN), rK._remove(TK(NN), nN)
              } catch (NN) {
                LK._error(NN)
              }
            }
          })
        }(NN.cookie_persisted_properties || [], NN.cookieWinsOnConflict, (() => !!this._disabled));
        let eN, tN = !1,
          ON = !1;
        const VN = NN.persistence.toLowerCase();
        return "localstorage" === VN && LK._is_supported() ? (eN = LK, ON = !0) : "localstorage+cookie" === VN && nN._is_supported() ? (eN = nN, ON = !0, tN = !0) : "sessionstorage" === VN && GK._is_supported() ? eN = GK : "memory" === VN ? eN = ZK : "cookie" === VN && rK._is_supported() ? (eN = rK, tN = !0) : nN._is_supported() ? (eN = nN, ON = !0, tN = !0) : rK._is_supported() ? (eN = rK, tN = !0) : eN = ZK, this._splitStorageEligible = ON, this._storesIdentityInCookie = tN, eN
      }
      _groupEntryName(NN) {
        return `${this._name}__${NN}`
      }
      _resolveSplitStorage(NN) {
        return this._splitStorageEligible && !!NN.split_storage
      }
      properties() {
        const NN = {};
        return lu(this.props, ((nN, eN) => {
          const tN = DH(eN);
          if (!tN || "event" === tN.exposure) {
            var ON;
            if (null == tN || null === (ON = tN.shouldSkipFromEventProperties) || void 0 === ON ? void 0 : ON.call(tN, nN)) return;
            NN[eN] = nN
          }
        })), NN
      }
      load() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !NN) return;
        const nN = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          eN = nN ? LK._parse(this._name) : null;
        let tN = {};
        if (nN) try {
          tN = RK(rK._parse(this._name)), lu(tN, ((NN, nN) => {
            (be(NN) || ce(NN) || "" === NN) && delete tN[nN]
          }))
        } catch (NN) {}
        const ON = this.vj._parse(this._name);
        if (ON && (this.props = xu({}, ON)), this._splitStorage && this._loadGroupEntries(), nN && ON) {
          var VN, uN;
          const NN = null == eN ? void 0 : eN[iN],
            nN = null !== (VN = null == eN ? void 0 : eN.$user_state) && void 0 !== VN ? VN : xn,
            KN = ON[iN],
            HN = null !== (uN = ON.$user_state) && void 0 !== uN ? uN : xn;
          if (KN !== NN || HN !== nN) {
            this._cookieIdentityChangePending = !0, this._disabled || GK._set(HF(this._name), !0);
            const eN = xu({}, this.props);
            BK.forEach((NN => delete eN[NN])), "anonymous" !== HN || "identified" !== nN && "anonymous" !== tN.$user_state && (be(NN) || KN === NN) || (hF(eN, tN), delete eN[BN]), this.props = eN;
            const ON = new Set;
            BK.forEach((NN => {
              var nN;
              const eN = null === (nN = DH(NN)) || void 0 === nN ? void 0 : nN.storageGroup;
              eN && ON.add(eN)
            })), ON.forEach((NN => {
              if (this._disabled) return;
              const nN = {};
              lu(this.props, ((eN, tN) => {
                var ON;
                (null === (ON = DH(tN)) || void 0 === ON ? void 0 : ON.storageGroup) === NN && (nN[tN] = eN)
              })), Ze(nN) ? (LK._remove(this._groupEntryName(NN)), this._slotState[NN] = {}) : LK._set(this._groupEntryName(NN), nN) && (this._slotState[NN] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(nN, NN)
              })
            }))
          }
        }
        GK._get(HF(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const NN of yH) {
          const nN = LK._parse(this._groupEntryName(NN));
          if (nN && !Ze(nN)) {
            const eN = this._slotWriteState(NN);
            eN.persisted = !0, this._mainCarriesGroupKey(NN) || (eN.fingerprint = this._entryFingerprint(nN, NN)), this._groupEntryIsStale(NN, nN) || xu(this.props, nN)
          }
        }
      }
      _mainCarriesGroupKey(NN) {
        return Object.keys(this.props).some((nN => {
          var eN;
          return (null === (eN = DH(nN)) || void 0 === eN ? void 0 : eN.storageGroup) === NN
        }))
      }
      _groupEntryIsStale(NN, nN) {
        const eN = uF[NN];
        if (!eN) return !1;
        const tN = nN[eN],
          ON = this.props[eN];
        return ye(tN) && ye(ON) && ON > tN
      }
      refreshKey(NN) {
        var nN;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(NN)) return;
        const eN = this._splitStorage ? null === (nN = DH(NN)) || void 0 === nN ? void 0 : nN.storageGroup : void 0,
          tN = eN ? LK._parse(this._groupEntryName(eN)) : this.vj._parse(this._name);
        if (tN && NN in tN) this._setProp(NN, tN[NN], !1);
        else {
          if (eN) {
            const nN = this.vj._parse(this._name);
            if (nN && NN in nN) return void this._setProp(NN, nN[NN], !1)
          }
          this._deleteProp(NN, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const NN = this._saveDebounceMs();
        NN > 0 ? be(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), NN)) : this._writeNow()
      }
      flush() {
        be(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !NN) return;
        NN || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || LF.forEach((NN => this.refreshKey(NN))));
        const nN = !NN && !this._storageMigrationInProgress;
        nN || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const eN = !!nN && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && ku.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(eN && this._crossTabFeatureFlagHandlers.forEach((NN => NN())));
        const tN = this._writeEntry(this.vj, this._name, this.props, fF);
        "written" === tN && this._rememberCurrentCookieProperties(this.props), "failed" !== tN && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), eN && this._crossTabFeatureFlagHandlers.forEach((NN => NN()))
      }
      _writeNowSplit() {
        const {
          main: NN,
          groups: nN
        } = this._partitionProps(), eN = this._writeEntry(this.vj, this._name, NN, fF);
        "written" === eN && this._rememberCurrentCookieProperties(NN), "failed" !== eN && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), rF.forEach((NN => {
          var nN;
          (null === (nN = DH(NN)) || void 0 === nN ? void 0 : nN.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(NN)
        })));
        for (const ON of yH) {
          var tN;
          const NN = nN[ON];
          if (Ze(NN) && !(null === (tN = this._slotState[ON]) || void 0 === tN ? void 0 : tN.persisted)) {
            rF.forEach((NN => {
              var nN;
              (null === (nN = DH(NN)) || void 0 === nN ? void 0 : nN.storageGroup) === ON && this._pendingCrossTabFeatureFlagChanges.delete(NN)
            }));
            continue
          }
          const eN = this._writeEntry(LK, this._groupEntryName(ON), NN, ON);
          "failed" !== eN && rF.forEach((NN => {
            const nN = DH(NN);
            (null == nN ? void 0 : nN.storageGroup) !== ON || "written" !== eN && nN.volatile || this._pendingCrossTabFeatureFlagChanges.delete(NN)
          }))
        }
      }
      _partitionProps() {
        const NN = {},
          nN = {
            flags: {},
            surveys: {}
          };
        return lu(this.props, ((eN, tN) => {
          var ON;
          const VN = null === (ON = DH(tN)) || void 0 === ON ? void 0 : ON.storageGroup;
          VN ? nN[VN][tN] = eN : NN[tN] = eN
        })), {
          main: NN,
          groups: nN
        }
      }
      _entryFingerprint(NN, nN) {
        if (nN === fF) return JSON.stringify(NN) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const eN = {};
        return lu(NN, ((NN, nN) => {
          var tN;
          eN[nN] = (null === (tN = DH(nN)) || void 0 === tN ? void 0 : tN.volatile) ? "__volatile__" : NN
        })), JSON.stringify(eN)
      }
      _writeEntry(NN, nN, eN, tN) {
        const ON = this._slotWriteState(tN);
        if (tN !== fF && !ON.Oj && !be(ON.fingerprint)) return "skipped";
        let VN;
        try {
          if (VN = this._entryFingerprint(eN, tN), VN === ON.fingerprint) return ON.Oj = !1, "skipped"
        } catch (NN) {
          VN = void 0
        }
        return NN._set(nN, eN, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (ON.Oj = !1, tN !== fF && (ON.persisted = !0), be(VN) || (ON.fingerprint = VN), this._splitStorageEligible && (ON.storageValue = LK._get(nN)), "written") : (this._config.debug && ku.warn(`failed to persist storage entry "${nN}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: NN = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), be(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.vj._remove(this._name, !1), this.vj._remove(this._name, !0), !NN && this._ownsSplitStorage)
          for (const nN of yH) LK._remove(this._groupEntryName(nN));
        NN ? delete this._slotState[fF] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(NN, nN, eN) {
        if (we(NN)) {
          this.syncCookieProperties(), be(nN) && (nN = "None"), this._expire_days = be(eN) ? this._default_expiry : eN;
          let tN = !1;
          if (lu(NN, ((NN, eN) => {
              this.props.hasOwnProperty(eN) && this.props[eN] !== nN || (this._setProp(eN, NN), tN = !0)
            })), tN) return this.save(), !0
        }
        return !1
      }
      register(NN, nN) {
        if (we(NN)) {
          this.syncCookieProperties(), this._expire_days = be(nN) ? this._default_expiry : nN;
          let eN = !1;
          if (lu(NN, ((nN, tN) => {
              NN.hasOwnProperty(tN) && (this.props[tN] !== nN || we(nN) || Je(nN)) && (this._setProp(tN, nN), eN = !0)
            })), eN) return this.save(), !0
        }
        return !1
      }
      unregister(NN) {
        this.syncCookieProperties();
        const nN = "string" == typeof NN ? [NN] : NN;
        let eN = !1;
        for (const tN of nN) tN in this.props && (this._deleteProp(tN), eN = !0);
        eN && this.save()
      }
      update_campaign_params() {
        const NN = null == ee ? void 0 : ee.URL;
        if (NN === this._campaign_params_url) return;
        const nN = WH(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          eN = !Ze(Eu(nN));
        return eN && this.register(nN), this._campaign_params_url = NN, eN ? nN : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const NN = null == ee ? void 0 : ee.referrer;
          return NN ? qH(NN) : {}
        }())
      }
      update_referrer_info() {
        var NN;
        this.register_once({
          $referrer: eF(),
          $referring_domain: (null == ee ? void 0 : ee.referrer) && (null === (NN = UH(ee.referrer)) || void 0 === NN ? void 0 : NN.host) || nF
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const NN = tF(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [wn]: this._storesIdentityInCookie ? {
            r: FF(NN.r),
            u: NN.u ? FF(NN.u) : void 0
          } : NN
        }, void 0)
      }
      get_initial_props() {
        const NN = {};
        lu([Jn, gn], (nN => {
          const eN = this.props[nN];
          eN && lu(eN, (function(nN, eN) {
            NN["$initial_" + he(eN)] = nN
          }))
        }));
        const nN = this.props[wn];
        if (nN) {
          const eN = function(NN) {
            const nN = OF(NN, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              eN = {};
            return lu(nN, (function(NN, nN) {
              eN[`$initial_${he(nN)}`] = NN
            })), eN
          }(nN, this._config.disable_capture_url_hashes);
          xu(NN, eN)
        }
        return NN
      }
      safe_merge(NN) {
        return lu(this.props, (function(nN, eN) {
          eN in NN || (NN[eN] = nN)
        })), NN
      }
      update_config(NN, nN, eN) {
        const tN = NN.persistence !== nN.persistence,
          ON = !((NN, nN) => {
            if (NN.length !== nN.length) return !1;
            const eN = [...NN].sort(),
              tN = [...nN].sort();
            return eN.every(((NN, nN) => NN === tN[nN]))
          })(NN.cookie_persisted_properties || [], nN.cookie_persisted_properties || []),
          VN = tN || ON,
          uN = NN.cookieWinsOnConflict !== nN.cookieWinsOnConflict,
          KN = NN.disable_persistence || !!eN,
          HN = !!this._disabled && !KN;
        KN || this._syncCookieProperties(nN, HN), this._config = NN, !KN && (tN || ON || uN) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(JO(JO({}, NN), {}, {
          cookie_persisted_properties: nN.cookie_persisted_properties
        }), HN));
        const FN = VN || uN ? this._buildStorage(NN) : this.vj;
        this._truncateExistingPersonInfoForCookie();
        const fN = this._resolveSplitStorage(NN),
          rN = VN || fN !== this._splitStorage,
          dN = !KN && (rN || NN.cross_subdomain_cookie !== this._cross_subdomain || NN.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(HN);
        this._storageMigrationInProgress = rN;
        try {
          if (this._default_expiry = this._expire_days = NN.cookie_expiration, this.set_disabled(KN), this.set_cross_subdomain(NN.cross_subdomain_cookie), this.set_secure(NN.secure_cookie), rN) {
            const NN = this.props;
            this.clear(), this.vj = FN, this._splitStorage = fN, this.props = NN, this.save()
          } else uN && (this.vj = FN, KN || (delete this._slotState[fF], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, dN && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const NN = this.props[wn];
        if (!this._storesIdentityInCookie || !we(NN) || "string" != typeof NN.r) return;
        const nN = FF(NN.r),
          eN = "string" == typeof NN.u ? FF(NN.u) : NN.u;
        nN === NN.r && eN === NN.u || this._setProp(wn, JO(JO({}, NN), {}, {
          r: nN,
          u: eN
        }))
      }
      set_disabled(NN) {
        this._disabled = NN, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(NN) {
        NN !== this._cross_subdomain && (this._cross_subdomain = NN, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(NN) {
        NN !== this._secure && (this._secure = NN, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(NN, nN) {
        const eN = this.props.__timers || {};
        eN[NN] = nN, this._setProp(CN, eN), this.save()
      }
      remove_event_timer(NN) {
        const nN = this.props.__timers || {},
          eN = nN[NN];
        return be(eN) || (delete nN[NN], this._setProp(CN, nN), this.save()), eN
      }
      get_property(NN) {
        return this.props[NN]
      }
      set_property(NN, nN) {
        this._setProp(NN, nN), this.save()
      }
      _setProp(NN, nN) {
        let eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var tN;
        const ON = this.props[NN];
        this.props[NN] = nN, eN && ("distinct_id" !== NN && "$user_state" !== NN || ON === nN || (this._localIdentityChangePending = !0), BF(NN) && !jF(ON, nN) && this._metaIdentifierChangePending.add(NN), this._markPendingCrossTabFeatureFlagChanges(NN, ON, nN), (null === (tN = DH(NN)) || void 0 === tN ? void 0 : tN.volatile) || this._markGroupDirty(NN))
      }
      _deleteProp(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[NN], nN && (dF(NN) && this._setCrossTabFeatureFlagChangesPending(NN, !0), BF(NN) && this._metaIdentifierChangePending.add(NN), this._markGroupDirty(NN))
      }
      _markGroupDirty(NN) {
        var nN;
        const eN = null === (nN = DH(NN)) || void 0 === nN ? void 0 : nN.storageGroup;
        eN && (this._slotWriteState(eN).Oj = !0)
      }
      _slotWriteState(NN) {
        return this._slotState[NN] || (this._slotState[NN] = {})
      }
    };
    const XF = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      YF = "events",
      gF = "cancelEvents",
      JF = "popover",
      iF = "api",
      wF = "widget",
      ZF = "survey shown",
      bF = "survey dismissed",
      GF = "survey sent",
      sF = "$survey_id",
      cF = "$survey_iteration",
      oF = "$survey_last_seen_date",
      yF = "popover",
      CF = "inline";

    function MF(NN) {
      let nN = !0;
      return {
        dispose() {
          if (nN) {
            nN = !1;
            const eN = NN();
            eN && ie(eN.then) && eN.then(void 0, (() => {}))
          }
        }
      }
    }
    const DF = "product tour shown",
      pF = "$product_tour_last_seen_date",
      vF = "$product_tour_type",
      IF = Uu("[RateLimiter]");
    var SF = class {
      constructor(NN) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = NN => {
          const nN = NN.text;
          if (nN && nN.length) try {
            (JSON.parse(nN).quota_limited || []).forEach((NN => {
              IF.info(`${NN||"events"} is quota limited.`), this.serverLimits[NN] = (new Date).getTime() + 6e4
            }))
          } catch (NN) {
            return void IF.warn(`could not rate limit - continuing. Error: "${null==NN?void 0:NN.message}"`, {
              text: nN
            })
          }
        }, this.instance = NN, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var NN;
        return (null === (NN = this.instance.config.rate_limiting) || void 0 === NN ? void 0 : NN.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var NN;
        return Math.max((null === (NN = this.instance.config.rate_limiting) || void 0 === NN ? void 0 : NN.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var nN, eN, tN;
        const {
          captureEventsBurstLimit: ON,
          captureEventsPerSecond: VN
        } = this, uN = (new Date).getTime(), KN = null !== (nN = null === (eN = this.instance.persistence) || void 0 === eN ? void 0 : eN.get_property("$capture_rate_limit")) && void 0 !== nN ? nN : {
          tokens: ON,
          last: uN
        };
        KN.tokens += (uN - KN.last) / 1e3 * VN, KN.last = uN, KN.tokens > ON && (KN.tokens = ON);
        const HN = 1 > KN.tokens;
        if (HN || NN || (KN.tokens = Math.max(0, KN.tokens - 1)), HN && !NN) {
          const NN = (ye(KN.dropped) ? KN.dropped : 0) + 1;
          KN.dropped = NN, !this.lastEventRateLimited && this._captureWarning(NN) && (KN.dropped = 0)
        }
        return this.lastEventRateLimited = HN, null === (tN = this.instance.persistence) || void 0 === tN || tN.set_property("$capture_rate_limit", KN), {
          isRateLimited: HN,
          remainingTokens: KN.tokens
        }
      }
      _isPropertyAllowed(NN) {
        const nN = this.instance.config.property_denylist;
        return !Je(nN) || !nN.includes(NN)
      }
      _triggeringPage() {
        var NN;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == te ? void 0 : te.pathname)) return `${null!==(NN=te.origin)&&void 0!==NN?NN:""}${te.pathname}`
      }
      _captureWarning(NN) {
        var nN, eN;
        const {
          captureEventsBurstLimit: tN,
          captureEventsPerSecond: ON
        } = this, VN = this._triggeringPage(), uN = this._isPropertyAllowed("$session_id") ? null === (nN = (eN = this.instance).get_session_id) || void 0 === nN ? void 0 : nN.call(eN) : void 0, KN = [`${NN} event(s) dropped since the last warning`, VN ? `triggered on ${VN}` : void 0, uN ? `session ${uN}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${KN}. Config is set to ${ON} events per second and ${tN} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(NN) {
        const nN = this.serverLimits[NN || "events"] || !1;
        return !1 !== nN && (new Date).getTime() < nN
      }
    };
    const kF = Uu("[RemoteConfig]");
    var UF = class {
      constructor(NN) {
        this._instance = NN
      }
      get remoteConfig() {
        var NN;
        return null === (NN = fe._POSTHOG_REMOTE_CONFIG) || void 0 === NN || null === (NN = NN[this._instance.config.token]) || void 0 === NN ? void 0 : NN.config
      }
      _loadRemoteConfigJs(NN) {
        var nN, eN, tN;
        (null === (nN = fe.__PosthogExtensions__) || void 0 === nN ? void 0 : nN.loadExternalDependency) ? null === (eN = fe.__PosthogExtensions__) || void 0 === eN || null === (tN = eN.loadExternalDependency) || void 0 === tN || tN.call(eN, this._instance, "remote-config", (() => NN(this.remoteConfig))): NN()
      }
      _loadRemoteConfigJSON(NN) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: NN
        })
      }
      load() {
        try {
          if (this.remoteConfig) return kF.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void kF.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((NN => {
            if (!NN) return kF.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((NN => {
              this._onRemoteConfig(NN.json, NN)
            }));
            this._onRemoteConfig(NN)
          }))
        } catch (tN) {
          kF.error("Error loading remote config", tN), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(NN, nN) {
        !NN && nN && (0 === nN.statusCode ? nN.error || kF.warn("Failed to fetch remote config from PostHog.") : kF.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(NN ? {
            ok: !0,
            config: NN
          } : {
            ok: !1
          })
        } catch (NN) {
          kF.error("Error applying remote config", NN)
        }
        if (!1 !== (null == NN ? void 0 : NN.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var eN;
          null === (eN = this._instance.featureFlags) || void 0 === eN || eN.ensureFlagsLoaded()
        } catch (NN) {
          kF.error("Error loading feature flags", NN)
        }
      }
    };
    var QF = Uint8Array,
      lF = Uint16Array,
      xF = Uint32Array,
      aF = new QF([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      PF = new QF([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      EF = new QF([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      mF = function(NN, nN) {
        for (var eN = new lF(31), tN = 0; 31 > tN; ++tN) eN[tN] = nN += 1 << NN[tN - 1];
        var ON = new xF(eN[30]);
        for (tN = 1; 30 > tN; ++tN)
          for (var VN = eN[tN]; eN[tN + 1] > VN; ++VN) ON[VN] = VN - eN[tN] << 5 | tN;
        return [eN, ON]
      },
      WF = mF(aF, 2),
      zF = WF[1];
    WF[0][28] = 258, zF[258] = 28;
    for (var qF = mF(PF, 0)[1], AF = new lF(32768), Nf = 0; 32768 > Nf; ++Nf) {
      var nf = (43690 & Nf) >>> 1 | (21845 & Nf) << 1;
      AF[Nf] = ((65280 & (nf = (61680 & (nf = (52428 & nf) >>> 2 | (13107 & nf) << 2)) >>> 4 | (3855 & nf) << 4)) >>> 8 | (255 & nf) << 8) >>> 1
    }
    var ef = function(NN, nN, eN) {
        for (var tN = NN.length, ON = 0, VN = new lF(nN); tN > ON; ++ON) ++VN[NN[ON] - 1];
        var uN, KN = new lF(nN);
        for (ON = 0; nN > ON; ++ON) KN[ON] = KN[ON - 1] + VN[ON - 1] << 1;
        if (eN) {
          uN = new lF(1 << nN);
          var HN = 15 - nN;
          for (ON = 0; tN > ON; ++ON)
            if (NN[ON])
              for (var FN = ON << 4 | NN[ON], fN = nN - NN[ON], rN = KN[NN[ON] - 1]++ << fN, dN = rN | (1 << fN) - 1; dN >= rN; ++rN) uN[AF[rN] >>> HN] = FN
        } else
          for (uN = new lF(tN), ON = 0; tN > ON; ++ON) uN[ON] = AF[KN[NN[ON] - 1]++] >>> 15 - NN[ON];
        return uN
      },
      tf = new QF(288);
    for (Nf = 0; 144 > Nf; ++Nf) tf[Nf] = 8;
    for (Nf = 144; 256 > Nf; ++Nf) tf[Nf] = 9;
    for (Nf = 256; 280 > Nf; ++Nf) tf[Nf] = 7;
    for (Nf = 280; 288 > Nf; ++Nf) tf[Nf] = 8;
    var Of = new QF(32);
    for (Nf = 0; 32 > Nf; ++Nf) Of[Nf] = 5;
    var Vf = ef(tf, 9, 0),
      uf = ef(Of, 5, 0),
      Kf = function(NN) {
        return (NN / 8 | 0) + (7 & NN && 1)
      },
      Hf = function(NN, nN, eN) {
        (null == nN || 0 > nN) && (nN = 0), (null == eN || eN > NN.length) && (eN = NN.length);
        var tN = new(NN instanceof lF ? lF : NN instanceof xF ? xF : QF)(eN - nN);
        return tN.set(NN.subarray(nN, eN)), tN
      },
      Ff = function(NN, nN, eN) {
        var tN = nN / 8 | 0;
        NN[tN] |= eN <<= 7 & nN, NN[tN + 1] |= eN >>> 8
      },
      ff = function(NN, nN, eN) {
        var tN = nN / 8 | 0;
        NN[tN] |= eN <<= 7 & nN, NN[tN + 1] |= eN >>> 8, NN[tN + 2] |= eN >>> 16
      },
      rf = function(NN, nN) {
        for (var eN = [], tN = 0; NN.length > tN; ++tN) NN[tN] && eN.push({
          s: tN,
          f: NN[tN]
        });
        var ON = eN.length,
          VN = eN.slice();
        if (!ON) return [new QF(0), 0];
        if (1 == ON) {
          var uN = new QF(eN[0].s + 1);
          return uN[eN[0].s] = 1, [uN, 1]
        }
        eN.sort((function(NN, nN) {
          return NN.f - nN.f
        })), eN.push({
          s: -1,
          f: 25001
        });
        var KN = eN[0],
          HN = eN[1],
          FN = 0,
          fN = 1,
          rN = 2;
        for (eN[0] = {
            s: -1,
            f: KN.f + HN.f,
            l: KN,
            r: HN
          }; fN != ON - 1;) KN = eN[eN[rN].f > eN[FN].f ? FN++ : rN++], HN = eN[FN != fN && eN[rN].f > eN[FN].f ? FN++ : rN++], eN[fN++] = {
          s: -1,
          f: KN.f + HN.f,
          l: KN,
          r: HN
        };
        var dN = VN[0].s;
        for (tN = 1; ON > tN; ++tN) VN[tN].s > dN && (dN = VN[tN].s);
        var LN = new lF(dN + 1),
          BN = df(eN[fN - 1], LN, 0);
        if (BN > nN) {
          tN = 0;
          var jN = 0,
            TN = BN - nN,
            hN = 1 << TN;
          for (VN.sort((function(NN, nN) {
              return LN[nN.s] - LN[NN.s] || NN.f - nN.f
            })); ON > tN; ++tN) {
            var RN = VN[tN].s;
            if (nN >= LN[RN]) break;
            jN += hN - (1 << BN - LN[RN]), LN[RN] = nN
          }
          for (jN >>>= TN; jN > 0;) {
            var XN = VN[tN].s;
            nN > LN[XN] ? jN -= 1 << nN - LN[XN]++ - 1 : ++tN
          }
          for (; tN >= 0 && jN; --tN) {
            var YN = VN[tN].s;
            LN[YN] == nN && (--LN[YN], ++jN)
          }
          BN = nN
        }
        return [new QF(LN), BN]
      },
      df = function(NN, nN, eN) {
        return -1 == NN.s ? Math.max(df(NN.l, nN, eN + 1), df(NN.r, nN, eN + 1)) : nN[NN.s] = eN
      },
      Lf = function(NN) {
        for (var nN = NN.length; nN && !NN[--nN];);
        for (var eN = new lF(++nN), tN = 0, ON = NN[0], VN = 1, uN = function(NN) {
            eN[tN++] = NN
          }, KN = 1; nN >= KN; ++KN)
          if (NN[KN] == ON && KN != nN) ++VN;
          else {
            if (!ON && VN > 2) {
              for (; VN > 138; VN -= 138) uN(32754);
              VN > 2 && (uN(VN > 10 ? VN - 11 << 5 | 28690 : VN - 3 << 5 | 12305), VN = 0)
            } else if (VN > 3) {
              for (uN(ON), --VN; VN > 6; VN -= 6) uN(8304);
              VN > 2 && (uN(VN - 3 << 5 | 8208), VN = 0)
            }
            for (; VN--;) uN(ON);
            VN = 1, ON = NN[KN]
          } return [eN.subarray(0, tN), nN]
      },
      Bf = function(NN, nN) {
        for (var eN = 0, tN = 0; nN.length > tN; ++tN) eN += NN[tN] * nN[tN];
        return eN
      },
      jf = function(NN, nN, eN) {
        var tN = eN.length,
          ON = Kf(nN + 2);
        NN[ON] = 255 & tN, NN[ON + 1] = tN >>> 8, NN[ON + 2] = 255 ^ NN[ON], NN[ON + 3] = 255 ^ NN[ON + 1];
        for (var VN = 0; tN > VN; ++VN) NN[ON + VN + 4] = eN[VN];
        return 8 * (ON + 4 + tN)
      },
      Tf = function(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN, fN) {
        Ff(nN, fN++, eN), ++ON[256];
        for (var rN = rf(ON, 15), dN = rN[0], LN = rN[1], BN = rf(VN, 15), jN = BN[0], TN = BN[1], hN = Lf(dN), RN = hN[0], XN = hN[1], YN = Lf(jN), gN = YN[0], JN = YN[1], iN = new lF(19), wN = 0; RN.length > wN; ++wN) iN[31 & RN[wN]]++;
        for (wN = 0; gN.length > wN; ++wN) iN[31 & gN[wN]]++;
        for (var ZN = rf(iN, 7), bN = ZN[0], GN = ZN[1], sN = 19; sN > 4 && !bN[EF[sN - 1]]; --sN);
        var cN, oN, yN, CN, MN = FN + 5 << 3,
          DN = Bf(ON, tf) + Bf(VN, Of) + uN,
          pN = Bf(ON, dN) + Bf(VN, jN) + uN + 14 + 3 * sN + Bf(iN, bN) + (2 * iN[16] + 3 * iN[17] + 7 * iN[18]);
        if (DN >= MN && pN >= MN) return jf(nN, fN, NN.subarray(HN, HN + FN));
        if (Ff(nN, fN, 1 + (DN > pN)), fN += 2, DN > pN) {
          cN = ef(dN, LN, 0), oN = dN, yN = ef(jN, TN, 0), CN = jN;
          var vN = ef(bN, GN, 0);
          for (Ff(nN, fN, XN - 257), Ff(nN, fN + 5, JN - 1), Ff(nN, fN + 10, sN - 4), fN += 14, wN = 0; sN > wN; ++wN) Ff(nN, fN + 3 * wN, bN[EF[wN]]);
          fN += 3 * sN;
          for (var IN = [RN, gN], SN = 0; 2 > SN; ++SN) {
            var kN = IN[SN];
            for (wN = 0; kN.length > wN; ++wN) Ff(nN, fN, vN[UN = 31 & kN[wN]]), fN += bN[UN], UN > 15 && (Ff(nN, fN, kN[wN] >>> 5 & 127), fN += kN[wN] >>> 12)
          }
        } else cN = Vf, oN = tf, yN = uf, CN = Of;
        for (wN = 0; KN > wN; ++wN)
          if (tN[wN] > 255) {
            var UN;
            ff(nN, fN, cN[257 + (UN = tN[wN] >>> 18 & 31)]), fN += oN[UN + 257], UN > 7 && (Ff(nN, fN, tN[wN] >>> 23 & 31), fN += aF[UN]);
            var QN = 31 & tN[wN];
            ff(nN, fN, yN[QN]), fN += CN[QN], QN > 3 && (ff(nN, fN, tN[wN] >>> 5 & 8191), fN += PF[QN])
          } else ff(nN, fN, cN[tN[wN]]), fN += oN[tN[wN]];
        return ff(nN, fN, cN[256]), fN + oN[256]
      },
      hf = new xF([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      Rf = (new QF(0), function() {
        for (var NN = new xF(256), nN = 0; 256 > nN; ++nN) {
          for (var eN = nN, tN = 9; --tN;) eN = (1 & eN && 3988292384) ^ eN >>> 1;
          NN[nN] = eN
        }
        return NN
      }()),
      Xf = function(NN, nN, eN) {
        for (; eN; ++nN) NN[nN] = eN, eN >>>= 8
      };
    const Yf = !!Ve || !!Oe,
      gf = new WeakMap,
      Jf = "text/plain";
    let wf = 0,
      Zf = !1;
    const bf = (NN, nN) => {
        const [eN, tN] = NN.split("#"), [ON, VN] = eN.split("?");
        if (!VN) return NN;
        const uN = VN.split("&").filter((NN => NN.split("=")[0] !== nN)).join("&");
        return `${ON}${uN?`?${uN}`:""}${tN?`#${tN}`:""}`
      },
      Gf = function(NN, nN) {
        let eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var tN;
        const [ON, VN] = NN.split("?"), uN = JO({}, nN), KN = null !== (tN = null == VN ? void 0 : VN.split("&").map((NN => {
          var nN;
          const [tN, ON] = NN.split("="), VN = eN && null !== (nN = uN[tN]) && void 0 !== nN ? nN : ON;
          return delete uN[tN], `${tN}=${VN}`
        }))) && void 0 !== tN ? tN : [], HN = function(NN) {
          let nN, eN, tN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const ON = [];
          return lu(NN, (function(NN, tN) {
            be(NN) || be(tN) || "undefined" === tN || (nN = encodeURIComponent((NN => NN instanceof File)(NN) ? NN.name : NN.toString()), eN = encodeURIComponent(tN), ON[ON.length] = eN + "=" + nN)
          })), ON.join(tN)
        }(uN);
        return HN && KN.push(HN), KN.length > 0 ? `${ON}?${KN.join("&")}` : ON
      },
      sf = NN => {
        if (NN._encodedBody) return NN._encodedBody;
        const {
          data: nN,
          compression: eN
        } = NN;
        if (!nN) return;
        if (eN === XF.GZipJS) {
          const NN = function(NN, nN) {
            void 0 === nN && (nN = {});
            var eN = function() {
                var NN = 4294967295;
                return {
                  p(nN) {
                    for (var eN = NN, tN = 0; nN.length > tN; ++tN) eN = Rf[255 & eN ^ nN[tN]] ^ eN >>> 8;
                    NN = eN
                  },
                  d: () => 4294967295 ^ NN
                }
              }(),
              tN = NN.length;
            eN.p(NN);
            var ON, VN, uN, KN, HN = (KN = 10 + ((ON = nN).filename && ON.filename.length + 1 || 0), function(NN, nN, eN, tN, ON, VN) {
                var uN = NN.length,
                  KN = new QF(tN + uN + 5 * (1 + Math.floor(uN / 7e3)) + 8),
                  HN = KN.subarray(tN, KN.length - 8),
                  FN = 0;
                if (!nN || 8 > uN)
                  for (var fN = 0; uN >= fN; fN += 65535) {
                    var rN = fN + 65535;
                    uN > rN ? FN = jf(HN, FN, NN.subarray(fN, rN)) : (HN[fN] = VN, FN = jf(HN, FN, NN.subarray(fN, uN)))
                  } else {
                    for (var dN = hf[nN - 1], LN = dN >>> 13, BN = 8191 & dN, jN = (1 << eN) - 1, TN = new lF(32768), hN = new lF(jN + 1), RN = Math.ceil(eN / 3), XN = 2 * RN, YN = function(nN) {
                        return (NN[nN] ^ NN[nN + 1] << RN ^ NN[nN + 2] << XN) & jN
                      }, gN = new xF(25e3), JN = new lF(288), iN = new lF(32), wN = 0, ZN = 0, bN = (fN = 0, 0), GN = 0, sN = 0; uN > fN; ++fN) {
                      var cN = YN(fN),
                        oN = 32767 & fN,
                        yN = hN[cN];
                      if (TN[oN] = yN, hN[cN] = oN, fN >= GN) {
                        var CN = uN - fN;
                        if ((wN > 7e3 || bN > 24576) && CN > 423) {
                          FN = Tf(NN, HN, 0, gN, JN, iN, ZN, bN, sN, fN - sN, FN), bN = wN = ZN = 0, sN = fN;
                          for (var MN = 0; 286 > MN; ++MN) JN[MN] = 0;
                          for (MN = 0; 30 > MN; ++MN) iN[MN] = 0
                        }
                        var DN = 2,
                          pN = 0,
                          vN = BN,
                          IN = oN - yN & 32767;
                        if (CN > 2 && cN == YN(fN - IN))
                          for (var SN = Math.min(LN, CN) - 1, kN = Math.min(32767, fN), UN = Math.min(258, CN); kN >= IN && --vN && oN != yN;) {
                            if (NN[fN + DN] == NN[fN + DN - IN]) {
                              for (var QN = 0; UN > QN && NN[fN + QN] == NN[fN + QN - IN]; ++QN);
                              if (QN > DN) {
                                if (DN = QN, pN = IN, QN > SN) break;
                                var lN = Math.min(IN, QN - 2),
                                  xN = 0;
                                for (MN = 0; lN > MN; ++MN) {
                                  var aN = fN - IN + MN + 32768 & 32767,
                                    PN = aN - TN[aN] + 32768 & 32767;
                                  PN > xN && (xN = PN, yN = aN)
                                }
                              }
                            }
                            IN += (oN = yN) - (yN = TN[oN]) + 32768 & 32767
                          }
                        if (pN) {
                          gN[bN++] = 268435456 | zF[DN] << 18 | qF[pN];
                          var EN = 31 & zF[DN],
                            mN = 31 & qF[pN];
                          ZN += aF[EN] + PF[mN], ++JN[257 + EN], ++iN[mN], GN = fN + DN, ++wN
                        } else gN[bN++] = NN[fN], ++JN[NN[fN]]
                      }
                    }
                    FN = Tf(NN, HN, VN, gN, JN, iN, ZN, bN, sN, fN - sN, FN)
                  }
                return Hf(KN, 0, tN + Kf(FN) + 8)
              }(VN = NN, null == (uN = nN).level ? 6 : uN.level, null == uN.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(VN.length)))) : 12 + uN.mem, KN, 0, !0)),
              FN = HN.length;
            return function(NN, nN) {
              var eN = nN.filename;
              if (NN[0] = 31, NN[1] = 139, NN[2] = 8, NN[8] = 2 > nN.level ? 4 : 9 == nN.level ? 2 : 0, NN[9] = 3, 0 != nN.mtime && Xf(NN, 4, Math.floor(new Date(nN.mtime || Date.now()) / 1e3)), eN) {
                NN[3] = 8;
                for (var tN = 0; eN.length >= tN; ++tN) NN[tN + 10] = eN.charCodeAt(tN)
              }
            }(HN, nN), Xf(HN, FN - 8, eN.d()), Xf(HN, FN - 4, tN), HN
          }(function(NN) {
            var nN = NN.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(NN);
            for (var eN = new QF(NN.length + (NN.length >>> 1)), tN = 0, ON = function(NN) {
                eN[tN++] = NN
              }, VN = 0; nN > VN; ++VN) {
              if (tN + 5 > eN.length) {
                var uN = new QF(tN + 8 + (nN - VN << 1));
                uN.set(eN), eN = uN
              }
              var KN = NN.charCodeAt(VN);
              128 > KN ? ON(KN) : 2048 > KN ? (ON(192 | KN >>> 6), ON(128 | 63 & KN)) : KN > 55295 && 57344 > KN ? (ON(240 | (KN = 65536 + (1047552 & KN) | 1023 & NN.charCodeAt(++VN)) >>> 18), ON(128 | KN >>> 12 & 63), ON(128 | KN >>> 6 & 63), ON(128 | 63 & KN)) : (ON(224 | KN >>> 12), ON(128 | KN >>> 6 & 63), ON(128 | 63 & KN))
            }
            return Hf(eN, 0, tN)
          }(kH(nN)), {
            mtime: 0
          });
          return {
            contentType: Jf,
            body: NN.buffer.slice(NN.byteOffset, NN.byteOffset + NN.byteLength),
            estimatedSize: NN.byteLength
          }
        }
        if (eN === XF.Base64) {
          const NN = function(NN) {
              return NN ? btoa(encodeURIComponent(NN).replace(/%([0-9A-F]{2})/g, ((NN, nN) => String.fromCharCode(parseInt(nN, 16))))) : NN
            }(kH(nN)),
            eN = (NN => "data=" + encodeURIComponent("string" == typeof NN ? NN : kH(NN)))(NN);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: eN,
            estimatedSize: new Blob([eN]).size
          }
        }
        const tN = kH(nN);
        return {
          contentType: "application/json",
          body: tN,
          estimatedSize: new Blob([tN]).size
        }
      },
      of = NN => {
        const nN = () => "sendBeacon" === NN.transport ? {
          url: Gf(NN.url, {
            compression: XF.Base64
          }),
          encodedBody: sf(JO(JO({}, NN), {}, {
            compression: XF.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: bf(NN.url, "compression"),
          encodedBody: sf(JO(JO({}, NN), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let eN;
        try {
          eN = sf(NN)
        } catch (eN) {
          if (JV(NN.compression, QH(NN.url, "compression"))) return ku.error("Failed to gzip request body, sending uncompressed payload", eN), nN();
          throw eN
        }
        return eN && JV(NN.compression, QH(NN.url, "compression")) && !((tN = eN.body) instanceof ArrayBuffer ? gV(new Uint8Array(tN)) : ArrayBuffer.isView(tN) && gV(new Uint8Array(tN.buffer, tN.byteOffset, tN.byteLength))) ? (Zf = !0, nN()) : {
          url: NN.url,
          encodedBody: eN
        };
        var tN
      },
      yf = NN => {
        try {
          return of(NN)
        } catch (VN) {
          var nN;
          return ku.error(VN), void(null === (nN = NN.callback) || void 0 === nN || nN.call(NN, {
            statusCode: 0,
            error: VN
          }))
        }
      },
      Cf = function() {
        var NN = Pe((function*(NN) {
          const nN = yield function(NN) {
            return sV.apply(this, arguments)
          }(kH(NN.data), VN.DEBUG, {
            rethrow: !0
          });
          if (!nN) return NN;
          const eN = yield nN.arrayBuffer();
          return JO(JO({}, NN), {}, {
            _encodedBody: {
              contentType: Jf,
              body: eN,
              estimatedSize: eN.byteLength
            }
          })
        }));
        return function(nN) {
          return NN.apply(this, arguments)
        }
      }(),
      Mf = /Failed to fetch|NetworkError|Load failed/i,
      Df = NN => "TypeError" === (null == NN ? void 0 : NN.name) && Mf.test((null == NN ? void 0 : NN.message) || ""),
      pf = NN => {
        try {
          const nN = function(NN) {
            let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof NN || !NN) return;
            const eN = NN.trim(),
              tN = /^\d+\s*,/.test(eN) ? eN.slice(0, eN.indexOf(",")).trim() : eN;
            if (/^\d+$/.test(tN)) {
              const NN = 1e3 * Math.min(Number(tN), 300);
              return NN > 0 ? NN : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(tN)) return;
            const ON = /^\w{3} \w{3} /.test(tN) ? tN + " GMT" : tN,
              VN = Date.parse(ON) - nN;
            return Number.isFinite(VN) && VN > 0 ? Math.min(VN, FO) : void 0
          }(NN());
          return be(nN) ? void 0 : Math.min(nN, 3e4)
        } catch (NN) {
          return
        }
      },
      vf = NN => {
        const nN = yf(NN);
        if (!nN) return;
        const eN = new Ve;
        gf.set(eN, !0);
        const {
          url: tN,
          encodedBody: ON
        } = nN;
        eN.open(NN.method || "GET", tN, !0);
        const {
          contentType: VN,
          body: uN
        } = null != ON ? ON : {};
        lu(NN.headers, (function(NN, nN) {
          eN.setRequestHeader(nN, NN)
        })), VN && eN.setRequestHeader("Content-Type", VN), NN.timeout && (eN.timeout = NN.timeout), eN.onreadystatechange = () => {
          if (4 === eN.readyState) {
            var nN;
            const tN = {
              statusCode: eN.status,
              text: eN.responseText
            };
            if (200 === eN.status) try {
              tN.json = JSON.parse(eN.responseText)
            } catch (NN) {}
            null === (nN = NN.callback) || void 0 === nN || nN.call(NN, tN, pf((() => eN.getResponseHeader("Retry-After"))))
          }
        }, eN.send(uN)
      },
      If = NN => {
        const nN = yf(NN);
        if (!nN) return;
        const {
          url: eN,
          encodedBody: tN
        } = nN, {
          contentType: ON,
          body: VN,
          estimatedSize: uN
        } = null != tN ? tN : {}, KN = new Headers;
        lu(NN.headers, (function(NN, nN) {
          KN.append(nN, NN)
        })), ON && KN.append("Content-Type", ON);
        let HN = null,
          FN = !1;
        if (ue) {
          const nN = new ue;
          HN = {
            signal: nN.signal,
            timeout: setTimeout((() => {
              FN = !0;
              try {
                nN.abort(LO("AbortError", "PostHog request timed out" + ((eN = NN.timeout) ? ` after ${eN}ms` : "")))
              } catch (NN) {
                rN(NN)
              }
              var eN
            }), NN.timeout)
          }
        }
        let fN = !1;
        const rN = nN => {
          var eN;
          fN || (fN = !0, FN && "AbortError" === (null == nN ? void 0 : nN.name) || Df(nN) ? ku.warn(nN) : ku.error(nN), null === (eN = NN.callback) || void 0 === eN || eN.call(NN, {
            statusCode: 0,
            error: nN
          }))
        };
        let dN = 0;
        const LN = () => {
          wf -= dN, dN = 0, HN && clearTimeout(HN.timeout)
        };
        try {
          const nN = JO({
              method: (null == NN ? void 0 : NN.method) || "GET",
              headers: KN,
              referrerPolicy: "strict-origin",
              body: VN,
              signal: null == HN ? void 0 : HN.signal
            }, NN.fetchOptions),
            tN = null != uN ? uN : be(VN) ? 0 : void 0;
          nN.keepalive = "POST" === nN.method && !NN._keepaliveDisabled && !1 !== nN.keepalive && nN.body === VN && !be(tN) && tN >= 0 && 52428.8 > wf + tN, nN.keepalive && (dN = tN, wf += dN), Oe(eN, nN).then((nN => nN.text().then((eN => {
            var tN;
            if (fN) return;
            const ON = {
              statusCode: nN.status,
              text: eN
            };
            if (200 === nN.status) try {
              ON.json = JSON.parse(eN)
            } catch (NN) {
              ku.error(NN)
            }
            fN = !0, LN(), null === (tN = NN.callback) || void 0 === tN || tN.call(NN, ON, pf((() => nN.headers.get("Retry-After"))))
          })))).catch((NN => {
            LN(), rN(NN)
          })).finally(LN)
        } catch (NN) {
          LN(), rN(NN)
        }
      },
      Sf = NN => {
        try {
          var nN;
          const {
            url: eN,
            encodedBody: tN
          } = of(NN), {
            contentType: ON,
            body: VN,
            estimatedSize: uN
          } = null != tN ? tN : {};
          if (!VN) return;
          const KN = VN instanceof Blob ? VN : new Blob([VN], {
            type: ON
          });
          if (ne.sendBeacon(eN, KN)) return;
          const HN = Je(NN.data) ? NN.data : null === (nN = NN.data) || void 0 === nN ? void 0 : nN.batch;
          if (Je(HN) && HN.length > 1 && (null != uN ? uN : 0) > 16384) {
            const nN = Math.ceil(HN.length / 2),
              eN = nN => Je(NN.data) ? nN : JO(JO({}, NN.data), {}, {
                batch: nN
              });
            return Sf(JO(JO({}, NN), {}, {
              data: eN(HN.slice(0, nN))
            })), void Sf(JO(JO({}, NN), {}, {
              data: eN(HN.slice(nN))
            }))
          }
          ku.warn(`Beacon of ~${null!=uN?uN:0} bytes was rejected by the browser, falling back to ${Oe?"fetch":"XHR"}`), Oe ? If(JO(JO({}, NN), {}, {
            _keepaliveDisabled: !0
          })) : vf(NN)
        } catch (NN) {
          ku.warn("Beacon send failed", NN)
        }
      },
      kf = (NN, nN, eN, tN) => {
        const ON = "query" === tN ? "POST" === nN ? "sent_at" : "_" : void 0;
        return Gf(eN === XF.GZipJS ? bf(NN, "compression") : NN, JO(JO({}, ON ? {
          [ON]: Date.now().toString()
        } : {}), eN === XF.GZipJS ? {} : {
          compression: eN
        }))
      },
      Uf = (() => {
        const NN = [];
        return Oe && NN.push({
          transport: "fetch",
          method: If
        }), Ve && NN.push({
          transport: "XHR",
          method: vf
        }), (null == ne ? void 0 : ne.sendBeacon) && NN.push({
          transport: "sendBeacon",
          method: Sf
        }), NN
      })();
    let Qf = !Yf && -1 === (null == He ? void 0 : He.indexOf("MSIE")) && -1 === (null == He ? void 0 : He.indexOf("Mozilla"));

    function lf(NN, nN, eN) {
      var tN, ON, VN;
      eN && (nN = JO(JO({}, nN), {}, {
        callback: NN => eN(NN)
      })), NN.__loaded ? Qf ? NN.__request_queue.push(nN) : NN.rateLimiter.isServerRateLimited(nN.batchKey) ? nN.fireCallbackOnDrop && (null === (ON = nN.callback) || void 0 === ON || ON.call(nN, {
        statusCode: 429
      })) : (nN.transport = nN.transport || NN.config.api_transport, nN.headers = JO(JO({}, NN.config.request_headers), nN.headers), nN.compression = "best-available" === nN.compression ? null !== (tN = NN.compression) && void 0 !== tN ? tN : nN.compressionFallback : nN.compression, (be(NN.config.disable_beacon) ? NN.config.__preview_disable_beacon : NN.config.disable_beacon) && (nN.disableTransport = ["sendBeacon"]), nN.fetchOptions = nN.fetchOptions || NN.config.fetch_options, ((NN, nN) => {
        var eN, tN, ON;
        const VN = JO(JO({}, NN), {}, {
          callback: null != nN ? nN : nN => {
            var eN;
            return null === (eN = NN.callback) || void 0 === eN ? void 0 : eN.call(NN, nN)
          }
        });
        VN.timeout = VN.timeout || 6e4;
        const uN = null !== (eN = VN.transport) && void 0 !== eN ? eN : "fetch";
        "sendBeacon" === uN && be(VN.compression) && VN.data && (VN.compression = XF.Base64), "POST" === VN.method && VN.data && ("capture-body" === VN.timestampMode ? VN.data = (NN => {
          var nN, eN;
          const tN = (Je(NN) ? NN : [NN]).map((NN => JO(JO({}, NN), NN.timestamp instanceof Date && !isNaN(NN.timestamp.getTime()) ? {
              timestamp: NN.timestamp.toISOString()
            } : {}))),
            ON = tN[0];
          return {
            api_key: null !== (nN = null == ON || null === (eN = ON.properties) || void 0 === eN ? void 0 : eN.token) && void 0 !== nN ? nN : null == ON ? void 0 : ON.token,
            batch: tN,
            sent_at: (new Date).toISOString()
          }
        })(VN.data) : "body" === VN.timestampMode && (VN.data = function(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return Je(NN) ? NN.map((NN => JO(JO({}, NN), {}, {
            sent_at: nN
          }))) : JO(JO({}, NN), {}, {
            sent_at: nN
          })
        }(VN.data))), VN.url = kf(VN.url, VN.method, VN.compression, VN.timestampMode);
        const KN = Uf.filter((NN => !VN.disableTransport || !NN.transport || !VN.disableTransport.includes(NN.transport))),
          HN = null !== (tN = null === (ON = function(NN, nN) {
            for (let eN = 0; NN.length > eN; eN++)
              if (nN(NN[eN])) return NN[eN]
          }(KN, (NN => NN.transport === uN))) || void 0 === ON ? void 0 : ON.method) && void 0 !== tN ? tN : KN[0].method;
        if (!HN) throw new Error("No available transport method");
        const FN = NN => {
          try {
            HN(NN)
          } catch (NN) {
            var nN;
            Df(NN) ? ku.warn(NN) : ku.error(NN), null === (nN = VN.callback) || void 0 === nN || nN.call(VN, {
              statusCode: 0,
              error: NN
            })
          }
        };
        "sendBeacon" !== uN && !VN.preferSyncCompression && VN.data && VN.compression === XF.GZipJS && Ke && "undefined" != typeof Promise && !Zf ? Cf(VN).then((NN => {
          FN(NN)
        })).catch((nN => {
          if (iV(nN)) return Zf = !0, void FN(JO(JO({}, VN), {}, {
            compression: void 0,
            url: kf(NN.url, NN.method, void 0, NN.timestampMode)
          }));
          (NN => {
            if (!NN || "object" != typeof NN) return !1;
            const nN = "name" in NN ? String(NN.name) : "";
            return iV(NN) || nN === YV
          })(nN) && (Zf = !0), FN(VN)
        })) : FN(VN)
      })(nN, ((tN, ON) => {
        var VN, uN, KN;
        NN.rateLimiter.checkForLimiting(tN), 400 > tN.statusCode || null === (VN = (uN = NN.config).on_request_error) || void 0 === VN || VN.call(uN, tN), eN ? eN(tN, ON) : null === (KN = nN.callback) || void 0 === KN || KN.call(nN, tN)
      }))) : nN.fireCallbackOnDrop && (null === (VN = nN.callback) || void 0 === VN || VN.call(nN, {
        statusCode: 0
      }))
    }
    var xf = class {
      constructor(NN, nN) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = ze((null == nN ? void 0 : nN.flush_interval_ms) || 3e3, 250, 5e3, ku.createLogger("flush interval"), 3e3), this._sendRequest = NN
      }
      enqueue(NN) {
        this._queue.push(NN), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const NN = this._queue.length > 0 ? this._formatQueue() : {},
          nN = Object.values(NN);
        [...nN.filter((NN => 0 === NN.url.indexOf("/e"))), ...nN.filter((NN => 0 !== NN.url.indexOf("/e")))].map((NN => {
          this._sendRequestSafely(JO(JO({}, NN), {}, {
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
          const NN = this._formatQueue();
          for (const nN in NN) this._sendRequestSafely(NN[nN])
        }
      }
      _sendRequestSafely(NN, nN) {
        try {
          this._sendRequest(NN, nN)
        } catch (NN) {
          ku.error(NN)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const NN = {},
          nN = {};
        lu(this._queue, (eN => {
          var tN;
          const ON = eN,
            VN = ((ON ? ON.batchKey : null) || ON.url) + (ON.batchGroup ? `:${ON.batchGroup}` : "");
          be(NN[VN]) && (NN[VN] = JO(JO({}, ON), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), nN[VN] = []), null === (tN = NN[VN].data) || void 0 === tN || tN.push(ON.data), ON.callback && nN[VN].push(ON.callback)
        }));
        for (const eN in nN) {
          const tN = nN[eN];
          tN.length && (NN[eN].callback = NN => {
            for (const nN of tN) nN(NN)
          })
        }
        return this._queue = [], NN
      }
    };
    const af = ["retriesPerformedSoFar"];
    var Pf = class {
        constructor(NN) {
          this._instance = NN, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!be(An) && "onLine" in An.navigator) {
            if (this._areWeOnline = An.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, qu(An, "online", this._onlineListener), qu(An, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(NN, nN) {
          let {
            retriesPerformedSoFar: eN
          } = NN, tN = cV(NN, af);
          Ce(eN) && (tN.url = Gf(tN.url, {
            retry_count: eN
          })), lf(this._instance, nN ? JO(JO({}, tN), {}, {
            transport: nN
          }) : tN, ((NN, nN) => {
            var ON;
            if (200 !== NN.statusCode && (400 > NN.statusCode || NN.statusCode >= 500)) {
              if ((0 === NN.statusCode ? 3 : 10) > (null != eN ? eN : 0)) return void this._enqueue(JO({
                retriesPerformedSoFar: eN
              }, tN), nN);
              0 === NN.statusCode && ku.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=eN?eN:0} retries.`)
            }
            null === (ON = tN.callback) || void 0 === ON || ON.call(tN, NN)
          }))
        }
        _enqueue(NN, nN) {
          const eN = NN.retriesPerformedSoFar || 0;
          NN.retriesPerformedSoFar = eN + 1;
          const tN = Math.max(function(NN) {
              const nN = 3e3 * Math.pow(2, NN),
                eN = nN / 2,
                tN = Math.min(18e5, nN),
                ON = (Math.random() - .5) * (tN - eN);
              return Math.ceil(tN + ON)
            }(eN), null != nN ? nN : 0),
            ON = Date.now() + tN;
          this._queue.push({
            retryAt: ON,
            requestOptions: NN
          });
          let VN = `Enqueued failed request for retry in ${tN}`;
          navigator.onLine || (VN += " (Browser is offline)"), ku.warn(VN), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const NN = Date.now(),
            nN = [],
            eN = this._queue.filter((eN => NN > eN.retryAt || (nN.push(eN), !1)));
          if (this._queue = nN, eN.length > 0)
            for (const {
                requestOptions: tN
              }
              of eN) this.retriableRequest(tN)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, be(An) || (this._onlineListener && (An.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (An.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: NN
            }
            of this._queue) try {
            this._instance._send_request(JO(JO({}, NN), {}, {
              callback: Je(NN.data) ? void 0 : NN.callback,
              transport: "sendBeacon"
            }))
          } catch (tN) {
            ku.error(tN)
          }
          this._queue = []
        }
      },
      Ef = class {
        constructor(NN) {
          this._instance = NN, this._updateScrollData = () => {
            var NN, nN, eN, tN;
            this._context || (this._context = {});
            const ON = this.scrollElement(),
              VN = this.scrollY(),
              uN = ON ? Math.max(0, ON.scrollHeight - ON.clientHeight) : 0,
              KN = VN + ((null == ON ? void 0 : ON.clientHeight) || 0),
              HN = (null == ON ? void 0 : ON.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(VN), this._context.maxScrollY = Math.max(VN, null !== (NN = this._context.maxScrollY) && void 0 !== NN ? NN : 0), this._context.maxScrollHeight = Math.max(uN, null !== (nN = this._context.maxScrollHeight) && void 0 !== nN ? nN : 0), this._context.lastContentY = KN, this._context.maxContentY = Math.max(KN, null !== (eN = this._context.maxContentY) && void 0 !== eN ? eN : 0), this._context.maxContentHeight = Math.max(HN, null !== (tN = this._context.maxContentHeight) && void 0 !== tN ? tN : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const NN = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), NN
        }
        startMeasuringScrollPosition() {
          qu(An, "scroll", this._updateScrollData, {
            capture: !0
          }), qu(An, "scrollend", this._updateScrollData, {
            capture: !0
          }), qu(An, "resize", this._updateScrollData)
        }
        scrollElement() {
          var NN;
          if (!this._scrollRoot) return null == An || null === (NN = An.document) || void 0 === NN ? void 0 : NN.documentElement;
          {
            const NN = Je(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const eN of NN) {
              var nN;
              const NN = null == An || null === (nN = An.document) || void 0 === nN ? void 0 : nN.querySelector(eN);
              if (NN) return NN
            }
          }
        }
        _scrollPosition(NN) {
          var nN, eN;
          const tN = "y" === NN ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const NN = this.scrollElement();
            return NN && NN[tN] || 0
          }
          return An ? "y" === NN ? An.scrollY || An.pageYOffset || (null === (nN = An.document) || void 0 === nN || null === (nN = nN.documentElement) || void 0 === nN ? void 0 : nN.scrollTop) || 0 : An.scrollX || An.pageXOffset || (null === (eN = An.document) || void 0 === eN || null === (eN = eN.documentElement) || void 0 === eN ? void 0 : eN.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const mf = NN => tF(null == NN ? void 0 : NN.config.mask_personal_data_properties, null == NN ? void 0 : NN.config.custom_personal_data_properties, null == NN ? void 0 : NN.config.disable_capture_url_hashes);
    var Wf = class {
        constructor(NN, nN, eN, tN) {
          this._onSessionIdCallback = NN => {
            const nN = this._getStored();
            if (nN && nN.sessionId === NN) return;
            const eN = {
              sessionId: NN,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [Xn]: eN
            })
          }, this._instance = NN, this._sessionIdManager = nN, this._persistence = eN, this._sessionSourceParamGenerator = tN || mf, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[Xn]
        }
        getSetOnceProps() {
          var NN;
          const nN = null === (NN = this._getStored()) || void 0 === NN ? void 0 : NN.props;
          return nN ? "r" in nN ? OF(nN, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: nN.referringDomain,
            $pathname: nN.initialPathName,
            utm_source: nN.utm_source,
            utm_campaign: nN.utm_campaign,
            utm_medium: nN.utm_medium,
            utm_content: nN.utm_content,
            utm_term: nN.utm_term
          } : {}
        }
        getSessionProps() {
          const NN = {};
          return lu(Eu(this.getSetOnceProps()), ((nN, eN) => {
            "$current_url" === eN && (eN = "url"), NN[`$session_entry_${he(eN)}`] = nN
          })), NN
        }
      },
      zf = class {
        on(NN, nN) {
          return this._events[NN] || (this._events[NN] = []), this._events[NN].push(nN), () => {
            this._events[NN] = this._events[NN].filter((NN => NN !== nN))
          }
        }
        emit(NN, nN) {
          for (const eN of this._events[NN] || []) eN(nN);
          for (const eN of this._events["*"] || []) eN(NN, nN)
        }
        constructor() {
          this._events = {}
        }
      };
    const qf = Uu("[SessionId]"),
      Af = 864e5;
    var Nr = class {
      on(NN, nN) {
        return this._eventEmitter.on(NN, nN)
      }
      constructor(NN, nN, eN) {
        var tN;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new zf, this._sessionHasBeenIdleTooLong = (NN, nN) => !(!Ce(NN) || !Ce(nN)) && Math.abs(NN - nN) > this.sessionTimeoutMs, !NN.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === NN.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = NN.config, this._persistence = NN.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = nN || uK, this._windowIdGenerator = eN || uK;
        const ON = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * ze(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, qf.createLogger("session_idle_timeout_seconds"), 1800), NN.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + ON + "_window_id", this._primary_window_exists_storage_key = "ph_" + ON + "_primary_window_exists", this._canUseSessionStorage()) {
          const NN = GK._parse(this._window_id_storage_key),
            nN = GK._parse(this._primary_window_exists_storage_key);
          NN && !nN ? this._windowId = NN : GK._remove(this._window_id_storage_key), GK._set(this._primary_window_exists_storage_key, !0)
        }(null === (tN = this._config.bootstrap) || void 0 === tN ? void 0 : tN.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(NN) {
        return be(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(NN), this._sessionId && NN(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((nN => nN !== NN))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && GK._is_supported()
      }
      _setWindowId(NN) {
        NN !== this._windowId && (this._windowId = NN, this._canUseSessionStorage() && GK._set(this._window_id_storage_key, NN))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? GK._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(NN) {
        const nN = this._lastPersistedActivityTimestamp;
        return !ce(nN) && !ce(NN) && 5e3 > Math.abs(NN - nN)
      }
      _setSessionId(NN, nN, eN) {
        const tN = nN !== this._sessionActivityTimestamp,
          ON = !(NN !== this._sessionId || eN !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = eN, this._sessionActivityTimestamp = nN, this._sessionId = NN, ON && !tN || ON && this._isActivityChangeBelowGranularity(nN) || (this._lastPersistedActivityTimestamp = nN, this._persistence.register({
          [qN]: [nN, NN, eN]
        }))
      }
      _useCrossTabRefreshHardening() {
        var NN;
        const nN = null === (NN = this._config) || void 0 === NN ? void 0 : NN.persistence_save_debounce_ms;
        return Ce(nN) && nN > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(qN) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var NN;
        if (ce(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, nN, eN] = this._getSessionId();
        nN === this._sessionId && eN === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [qN]: [this._sessionActivityTimestamp, null !== (NN = this._sessionId) && void 0 !== NN ? NN : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [NN] = this._getSessionId(), nN = Ce(NN) ? NN : 0, eN = Ce(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(nN, eN)
      }
      _isSessionIdleAfterCrossTabRefresh(NN) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(NN, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const NN = this._persistence.props[qN];
        return Je(NN) && 2 === NN.length && NN.push(NN[0]), NN || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eN = function(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const eN = (NN => {
              const nN = NN.replace(/-/g, "");
              if (32 !== nN.length) throw new Error("Not a valid UUID");
              if ("7" !== nN[12]) throw new Error("Not a UUIDv7");
              return parseInt(nN.substring(0, 12), 16)
            })(NN);
            return eN > nN + 6e4 ? void qf.error("Bootstrap sessionID cannot be in the future") : eN
          } catch (NN) {
            return void qf.error("Invalid sessionID in bootstrap", NN)
          }
        }(NN);
        return !be(eN) && (nN ? this._pendingBootstrapSession = {
          sessionId: NN,
          sessionStartTimestamp: eN
        } : this._setSessionId(NN, (new Date).getTime(), eN), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && An && (An.removeEventListener(En, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && GK._remove(this._primary_window_exists_storage_key)
        }, qu(An, En, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const tN = nN || (new Date).getTime(),
          ON = this._sessionId;
        if (eN) this._lastCookieSyncTimestamp = tN;
        else if (ce(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > tN || tN - this._lastCookieSyncTimestamp >= 1e3) {
          var VN, uN;
          null === (VN = (uN = this._persistence).syncCookieProperties) || void 0 === VN || VN.call(uN), this._lastCookieSyncTimestamp = tN
        }
        let [, KN, HN] = this._getSessionId();
        const FN = !be(ON) && KN !== ON,
          fN = this._freshestActivityTimestamp();
        let rN = this._getWindowId();
        const dN = this._pendingBootstrapSession,
          LN = !!dN && (dN.sessionStartTimestamp > tN + 6e4 || tN - dN.sessionStartTimestamp > Af),
          BN = dN ? LN : Ce(HN) && Math.abs(tN - HN) > Af;
        let jN = !1,
          TN = FN,
          hN = !KN || !!dN;
        const RN = KN;
        let XN = !hN && !NN && this._sessionHasBeenIdleTooLong(tN, fN);
        if (XN && (XN = this._isSessionIdleAfterCrossTabRefresh(tN), XN || qf.info("cross-tab refresh kept the session alive", {
            sessionId: KN
          }), [, KN, HN] = this._getSessionId(), XN || (hN = !KN || !!dN)), hN || XN || BN) {
          TN = !1;
          const NN = dN && !LN;
          KN = NN ? dN.sessionId : this._sessionIdGenerator(), rN = this._windowIdGenerator(), qf.info("new session ID assigned", {
            sessionId: KN,
            windowId: rN,
            bootstrapped: !!NN,
            changeReason: {
              noSessionId: hN,
              activityTimeout: XN,
              sessionPastMaximumLength: BN
            }
          }), HN = NN ? dN.sessionStartTimestamp : tN, this._pendingBootstrapSession = void 0, jN = !0
        } else rN || (rN = this._windowIdGenerator(), jN = !0), TN = TN || KN !== RN, TN && (qf.info("adopted cross-tab session id", {
          sessionId: KN,
          windowId: rN
        }), jN = !0);
        const YN = Ce(fN) && NN && !BN ? fN : tN,
          gN = Ce(HN) ? HN : (new Date).getTime();
        this._setWindowId(rN), this._setSessionId(KN, YN, gN), NN || this._resetIdleTimer();
        const JN = {
          noSessionId: hN,
          activityTimeout: XN,
          sessionPastMaximumLength: BN,
          crossTabAdoption: TN
        };
        return jN && this._sessionIdChangedHandlers.forEach((NN => NN(KN, rN, JN))), {
          sessionId: KN,
          windowId: rN,
          sessionStartTimestamp: gN,
          changeReason: jN ? JN : void 0,
          lastActivityTimestamp: fN
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const NN = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: NN
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const nr = function(NN, nN) {
      if (!NN) return !1;
      const eN = NN.userAgent;
      if (eN && We(eN, nN)) return !0;
      try {
        const eN = null == NN ? void 0 : NN.userAgentData;
        if ((null == eN ? void 0 : eN.brands) && eN.brands.some((NN => We(null == NN ? void 0 : NN.brand, nN)))) return !0
      } catch (NN) {}
      return !!NN.webdriver
    };

    function er() {
      return (er = Pe((function*() {
        const NN = null == ne ? void 0 : ne.userAgentData;
        if (null == NN ? void 0 : NN.getHighEntropyValues) try {
          const nN = yield NN.getHighEntropyValues(["model"]), eN = null == nN ? void 0 : nN.model;
          return Ge(eN) && eN.length > 0 ? eN : void 0
        } catch (NN) {
          return void ku.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", NN)
        }
      }))).apply(this, arguments)
    }

    function tr(NN, nN) {
      let eN = `$survey_${nN}/${NN.id}`;
      return NN.current_iteration && NN.current_iteration > 0 && (eN = `$survey_${nN}/${NN.id}/${NN.current_iteration}`), eN
    }

    function Or(NN) {
      var nN;
      return !!(null === (nN = NN.conditions) || void 0 === nN || null === (nN = nN.events) || void 0 === nN || null === (nN = nN.values) || void 0 === nN ? void 0 : nN.length)
    }
    const Vr = (NN, nN) => {
        if (!(NN => {
            try {
              new RegExp(NN)
            } catch (NN) {
              return !1
            }
            return !0
          })(nN)) return !1;
        try {
          return new RegExp(nN).test(NN)
        } catch (NN) {
          return !1
        }
      },
      ur = NN => NN.toLowerCase(),
      Kr = {
        exact: (NN, nN) => nN.some((nN => NN.some((NN => nN === NN)))),
        is_not: (NN, nN) => nN.every((nN => NN.every((NN => nN !== NN)))),
        regex: (NN, nN) => nN.some((nN => NN.some((NN => Vr(nN, NN))))),
        not_regex: (NN, nN) => nN.every((nN => NN.every((NN => !Vr(nN, NN))))),
        icontains: (NN, nN) => nN.map(ur).some((nN => NN.map(ur).some((NN => nN.includes(NN))))),
        not_icontains: (NN, nN) => nN.map(ur).every((nN => NN.map(ur).every((NN => !nN.includes(NN))))),
        gt: (NN, nN) => nN.some((nN => {
          const eN = parseFloat(nN);
          return !isNaN(eN) && NN.some((NN => eN > parseFloat(NN)))
        })),
        lt: (NN, nN) => nN.some((nN => {
          const eN = parseFloat(nN);
          return !isNaN(eN) && NN.some((NN => eN < parseFloat(NN)))
        }))
      };

    function Hr(NN, nN) {
      return !NN || Object.entries(NN).every((NN => {
        let [eN, tN] = NN;
        const ON = null == nN ? void 0 : nN[eN];
        if (null == ON) return !1;
        const VN = Kr[tN.operator];
        return !!VN && VN(tN.values.map(String), [String(ON)])
      }))
    }

    function Fr(NN, nN, eN) {
      return kH({
        distinct_id: NN,
        userPropertiesToSet: nN,
        userPropertiesToSetOnce: eN
      })
    }
    const fr = "custom",
      rr = "i.posthog.com",
      dr = /^\/static\//,
      Lr = ["/s/", "/e/", "/i/"];
    var Br = class {
      constructor(NN) {
        this._regionCache = {}, this.instance = NN
      }
      get apiHost() {
        const NN = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === NN ? "https://us.i.posthog.com" : NN
      }
      get flagsApiHost() {
        const NN = this.instance.config.flags_api_host;
        return NN ? NN.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var NN;
        let nN = null === (NN = this.instance.config.ui_host) || void 0 === NN ? void 0 : NN.replace(/\/$/, "");
        return nN || (nN = this.apiHost.replace(`.${rr}`, ".posthog.com")), "https://app.posthog.com" === nN ? "https://us.posthog.com" : nN
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : fr), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(NN) {
        if (!dr.test(NN)) return;
        const nN = this.instance.config.asset_host;
        return "string" == typeof nN && nN.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(NN) {
        const nN = UH(NN);
        return nN ? nN.protocol + "//" + nN.host + nN.pathname : void 0
      }
      _prepareEndpoint(NN, nN, eN) {
        if ("ui" === NN) return eN;
        let tN = eN;
        const ON = this.instance.config.rewriteRequestPath;
        if (ON) {
          var VN;
          const NN = (null === (VN = UH(eN)) || void 0 === VN ? void 0 : VN.href) || eN;
          tN = ON(new URL(NN)).toString()
        }
        if (ON && "api" === NN && Lr.some((NN => 0 === nN.indexOf(NN)))) {
          const NN = this._urlKey(tN);
          if (NN) {
            const nN = this.apiHost;
            let eN = this._ingestionEndpoints;
            (null == eN ? void 0 : eN.apiHost) === nN && eN.rewriteRequestPath === ON || (eN = {
              apiHost: nN,
              rewriteRequestPath: ON,
              urls: new Set
            }, this._ingestionEndpoints = eN), eN.urls.add(NN)
          }
        }
        return tN
      }
      isIngestionEndpoint(NN) {
        const nN = this._ingestionEndpoints,
          eN = this._urlKey(NN);
        return (null == nN ? void 0 : nN.apiHost) === this.apiHost && nN.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!eN && nN.urls.has(eN)
      }
      endpointFor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (nN && (nN = "/" === nN[0] ? nN : `/${nN}`), "ui" === NN) return this._prepareEndpoint(NN, nN, this.uiHost + nN);
        if ("flags" === NN) return this._prepareEndpoint(NN, nN, this.flagsApiHost + nN);
        if ("assets" === NN) {
          const eN = this._staticAssetHostOverride(nN);
          if (eN) return this._prepareEndpoint(NN, nN, `${eN}${nN}`)
        }
        if (this.region === fr) return this._prepareEndpoint(NN, nN, this.apiHost + nN);
        const eN = rr + nN;
        switch (NN) {
          case "assets":
            return this._prepareEndpoint(NN, nN, `https://${this.region}-assets.${eN}`);
          case "api":
            return this._prepareEndpoint(NN, nN, `https://${this.region}.${eN}`)
        }
      }
    };
    const jr = Uu("[Surveys]"),
      Tr = NN => {
        try {
          const nN = (NN => ((NN, nN) => `seenSurvey_${function(NN){return NN.current_iteration&&NN.current_iteration>0?`${NN.id}_${NN.current_iteration}`:NN.id}(nN)}`)(0, NN))(NN);
          if (localStorage.getItem(nN)) return;
          localStorage.setItem(nN, "true")
        } catch (NN) {
          jr.error("Failed to persist survey seen state", NN)
        }
      },
      hr = [JF, wF, iF],
      Rr = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: yF
      },
      Xr = Uu("[PostHog ExternalIntegrations]"),
      Yr = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var gr = class {
      constructor(NN) {
        this._instance = NN
      }
      _loadScript(NN, nN) {
        var eN, tN;
        null === (eN = fe.__PosthogExtensions__) || void 0 === eN || null === (tN = eN.loadExternalDependency) || void 0 === tN || tN.call(eN, this._instance, NN, (NN => {
          if (NN) return Xr.error("failed to load script", NN);
          nN()
        }))
      }
      startIfEnabledOrStop() {
        var NN;
        for (const [ON, VN] of Object.entries(null !== (NN = this._instance.config.integrations) && void 0 !== NN ? NN : {})) {
          var nN, eN, tN;
          VN && !(null === (nN = fe.__PosthogExtensions__) || void 0 === nN || null === (nN = nN.integrations) || void 0 === nN ? void 0 : nN[ON]) && this._loadScript(Yr[ON], (() => {
            var NN;
            null === (NN = fe.__PosthogExtensions__) || void 0 === NN || null === (NN = NN.integrations) || void 0 === NN || null === (NN = NN[ON]) || void 0 === NN || NN.start(this._instance)
          })), !VN && (null === (eN = fe.__PosthogExtensions__) || void 0 === eN || null === (eN = eN.integrations) || void 0 === eN ? void 0 : eN[ON]) && (null === (tN = fe.__PosthogExtensions__) || void 0 === tN || null === (tN = tN.integrations) || void 0 === tN || null === (tN = tN[ON]) || void 0 === tN || tN.stop())
        }
      }
    };
    const Jr = "autocapture",
      ir = "featureFlags",
      wr = "logs",
      Zr = "surveys";
    var br = class {
        constructor(NN) {
          this._instance = NN
        }
        initialize() {}
        get(NN) {
          const nN = this._instance.persistence;
          if ("string" == typeof NN) return null == nN ? void 0 : nN.get_property(NN);
          const eN = {};
          for (const tN of NN) {
            const NN = null == nN ? void 0 : nN.get_property(tN);
            be(NN) || (eN[tN] = NN)
          }
          return eN
        }
        set(NN, nN) {
          var eN;
          null === (eN = this._instance.persistence) || void 0 === eN || eN.register("string" == typeof NN ? {
            [NN]: nN
          } : NN)
        }
        remove(NN) {
          var nN;
          null === (nN = this._instance.persistence) || void 0 === nN || nN.unregister(NN)
        }
      },
      Gr = class {
        constructor(NN) {
          this.instance = NN, this._logger = ku, this.kv = new br(NN), this.onEvent = NN => MF(this.instance._addCaptureHook(((nN, eN) => {
            if (eN) try {
              NN({
                event: nN,
                properties: eN.properties
              })
            } catch (NN) {
              this._logger.error("Browser extension event listener failed", NN)
            }
          }))), this.onRemoteConfig = NN => {
            const nN = nN => {
                try {
                  NN(nN)
                } catch (NN) {
                  this._logger.error("Browser extension remote config listener failed", NN)
                }
              },
              eN = this.instance._internalEventEmitter.on("extensionsRemoteConfig", nN);
            return this.instance._lastRemoteConfig && nN(this.instance._lastRemoteConfig), MF(eN)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var NN;
          return null !== (NN = this.instance.get_property("$device_id")) && void 0 !== NN ? NN : this.distinctId
        }
        get deviceId() {
          const NN = this.instance.get_property(wN);
          return "string" == typeof NN ? NN : void 0
        }
        get library() {
          return {
            name: VN.LIB_NAME,
            version: VN.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var NN, nN;
          return null !== (NN = null === (nN = this.instance.persistence) || void 0 === nN ? void 0 : nN.get_initial_props()) && void 0 !== NN ? NN : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var NN, nN, eN, tN, ON;
            const VN = null === (NN = this.instance.sessionManager) || void 0 === NN ? void 0 : NN.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (nN = null == VN ? void 0 : VN.sessionId) && void 0 !== nN ? nN : "",
              windowId: null !== (eN = null == VN ? void 0 : VN.windowId) && void 0 !== eN ? eN : "",
              sessionStartTimestamp: null !== (tN = null == VN ? void 0 : VN.sessionStartTimestamp) && void 0 !== tN ? tN : 0,
              lastActivityTimestamp: null !== (ON = null == VN ? void 0 : VN.lastActivityTimestamp) && void 0 !== ON ? ON : 0
            }
          } catch (NN) {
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
          return ie(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(NN) {
          let nN;
          switch (NN) {
            case ir:
            case "featureFlagsCommon":
              nN = this.instance.featureFlags;
              break;
            case wr:
              nN = this.instance.logs;
              break;
            case Zr:
              nN = this.instance.surveys;
              break;
            case Jr:
              nN = this.instance.autocapture
          }
          return nN
        }
        capture(NN, nN, eN) {
          eN ? this.instance.capture(NN, nN, {
            timestamp: eN.timestamp,
            uuid: eN.uuid,
            $set: eN.set,
            $set_once: eN.setOnce
          }) : this.instance.capture(NN, nN)
        }
        registerDynamicEventProperties(NN) {
          return MF(this.instance._registerExtensionEventProperties(NN))
        }
        sendRequest(NN) {
          var nN = this;
          return Pe((function*(NN) {
            let eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var tN;
            const ON = null !== (tN = eN.target) && void 0 !== tN ? tN : "api",
              VN = nN.instance.requestRouter.endpointFor(ON, NN),
              uN = "api" === ON && "/i/v1/logs" === NN,
              KN = {
                method: eN.method,
                url: eN.query ? Gf(VN, eN.query) : VN,
                data: eN.body,
                headers: eN.headers,
                timeout: eN.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: eN.transport,
                compression: eN.compression,
                compressionFallback: "flags" === eN.target && "best-available" === eN.compression ? de.Base64 : void 0,
                timestampMode: eN.sentAt
              };
            return uN && (KN.batchKey = "logs"), "sendBeacon" === eN.transport ? (nN.instance._send_request(KN), {
              statusCode: 202
            }) : new Promise((NN => {
              KN.callback = NN, nN.instance._send_request(KN)
            }))
          })).apply(this, arguments)
        }
      };
    const sr = {};
    let cr = 0;
    const or = () => {},
      yr = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      Cr = "Surveys module not available",
      Mr = "sanitize_properties is deprecated. Use before_send instead",
      Dr = "Invalid value for property_denylist config: ",
      pr = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      vr = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      Ir = NN => "$" === NN.charAt(0) && !je(vr, NN),
      Sr = /^[A-Za-z0-9_-]{1,400}$/,
      kr = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      Ur = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      Qr = ["token", "distinct_id", Gn],
      lr = "posthog",
      xr = NN => {
        const nN = {};
        return NN && "unset" !== NN ? ("2025-11-30" > NN || (nN.strictMinimumDuration = !0), "2026-05-30" > NN || (nN.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > NN || (nN.streamNetworkBody = !0), "2026-08-30" > NN || (nN.captureJsonLd = !0), nN) : nN
      },
      ar = NN => {
        var nN;
        return JO({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: zu(null == ee ? void 0 : ee.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: or,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != NN ? NN : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: te && Ge(null == te ? void 0 : te.search) && -1 !== te.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == An || null === (nN = An.location) || void 0 === nN ? void 0 : nN.protocol),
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
          on_request_error(NN) {
            ku.error("Bad HTTP status: " + NN.statusCode + " " + NN.text)
          },
          get_device_id: NN => NN,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: Pn,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: or
        }, (NN => ({
          rageclick: NN && NN >= "2026-05-30" ? {
            content_ignorelist: mK,
            ignore_text_selection: !0
          } : !NN || "2025-11-30" > NN || {
            content_ignorelist: !0
          },
          capture_pageview: !NN || "2025-05-24" > NN || "history_change",
          session_recording: xr(NN),
          external_scripts_inject_target: NN && NN >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: NN && NN >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: NN && NN >= "2026-05-30" ? 250 : 0,
          split_storage: !(!NN || "2026-05-30" > NN),
          detect_google_search_app: !(!NN || "2026-05-30" > NN),
          disable_capture_url_hashes: !(!NN || "2026-06-25" > NN),
          cookieWinsOnConflict: !(!NN || "unset" === NN || "2026-08-29" > NN)
        }))(NN))
      },
      Pr = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      Er = NN => {
        const nN = {};
        for (const [ON, VN] of Pr) be(NN[ON]) || (nN[VN] = NN[ON]);
        const eN = xu({}, nN, NN),
          tN = NN.__preview_external_dependency_versioned_paths;
        return be(tN) || (be(NN.strict_script_versioning) && (eN.strict_script_versioning = !!tN), Ge(tN) && be(NN.asset_host) && (eN.asset_host = tN)), Je(NN.property_blacklist) && (be(NN.property_denylist) ? eN.property_denylist = NN.property_blacklist : Je(NN.property_denylist) ? eN.property_denylist = [...NN.property_blacklist, ...NN.property_denylist] : ku.error(Dr + NN.property_denylist)), eN
      };
    var mr = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(NN) {
          ku.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = NN
        }
      },
      Wr = class NN {
        _removeExtension(NN) {
          if (!NN) return;
          const nN = this._extensions.indexOf(NN); - 1 !== nN && this._extensions.splice(nN, 1)
        }
        _replaceExtension(NN, nN) {
          var eN;
          return this._removeExtension(NN), this._extensions.push(nN), null === (eN = nN.initialize) || void 0 === eN || eN.call(nN), nN
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const NN = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!NN && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let nN, eN, tN;
          NN ? (nN = `persistence is set to '${this.config.persistence}'`, eN = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", tN = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (nN = "persistence is disabled (disable_persistence is true)", eN = "on every page load", tN = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${nN} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${eN}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${tN}`)
        }
        _syncCookielessIdentity() {
          const NN = this.persistence;
          if (!NN || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || NN.load(!0);
          const nN = this.get_distinct_id();
          if (!nN || "$posthog_cookieless" === nN) {
            const nN = this.config.get_device_id(uK());
            this.register({
              distinct_id: nN,
              $device_id: nN
            }), NN.set_property(Rn, xn)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var NN, nN;
          return null !== (NN = null === (nN = this.featureFlags) || void 0 === nN ? void 0 : nN.hasLoadedFlags) && void 0 !== NN && NN
        }
        get flagsEndpointWasHit() {
          var NN, nN;
          return null !== (NN = null === (nN = this.featureFlags) || void 0 === nN ? void 0 : nN.hasLoadedFlags) && void 0 !== NN && NN
        }
        constructor() {
          var nN;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new mr, this._personProcessingSetOncePropertiesSent = !1, this.version = VN.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new zf, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = ar(), this.SentryIntegration = cH, this.sentryIntegration = NN => function(NN, nN) {
            const eN = sH(NN, nN);
            return {
              name: GH,
              processEvent: NN => eN(NN)
            }
          }(this, NN), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new Ef(this), this.pageViewManager = new oH(this), this.rateLimiter = new SF(this), this.requestRouter = new Br(this), this.consent = new sK(this), this.externalIntegrations = new gr(this);
          const eN = null !== (nN = NN.__defaultExtensionClasses) && void 0 !== nN ? nN : {};
          this.featureFlags = eN.featureFlags && new eN.featureFlags(this), this.toolbar = eN.toolbar && new eN.toolbar(this), this.surveys = eN.surveys && new eN.surveys(this), this.conversations = eN.conversations && new eN.conversations(this), this.logs = eN.logs && new eN.logs(this), this.metrics = eN.metrics && new eN.metrics(this), this.experiments = eN.experiments && new eN.experiments(this), this.exceptions = eN.exceptions && new eN.exceptions(this), this.people = {
            set: (NN, nN, eN) => {
              const tN = Ge(NN) ? {
                [NN]: nN
              } : NN;
              this.setPersonProperties(tN), null == eN || eN({})
            },
            set_once: (NN, nN, eN) => {
              const tN = Ge(NN) ? {
                [NN]: nN
              } : NN;
              this.setPersonProperties(void 0, tN), null == eN || eN({})
            }
          }, this.on("eventCaptured", (NN => ku.info(`send "${null==NN?void 0:NN.event}"`, NN)))
        }
        init(nN, eN, tN) {
          if (tN && tN !== lr) {
            var ON;
            const VN = null !== (ON = sr[tN]) && void 0 !== ON ? ON : new NN;
            return VN._init(nN, eN, tN), sr[tN] = VN, sr[lr][tN] = VN, VN
          }
          return this._init(nN, eN, tN)
        }
        _init(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            eN = arguments.length > 2 ? arguments[2] : void 0;
          var tN, ON, uN;
          const KN = Ge(NN) ? NN.trim() : "";
          if (!KN) return ku.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var HN;
          if (this.__loaded) return KN !== (null === (HN = this.config) || void 0 === HN ? void 0 : HN.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${KN}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = ar(nN.defaults), nN.debug = this._checkLocalStorageForDebug(nN.debug), this._originalUserConfig = nN, this._triggered_notifs = [], nN.person_profiles ? this._initialPersonProfilesConfig = nN.person_profiles : nN.process_person && (this._initialPersonProfilesConfig = nN.process_person);
          const FN = ar(nN.defaults),
            fN = Er(nN),
            rN = xu({}, FN, fN, {
              name: eN,
              token: KN
            });
          we(FN.rageclick) && we(fN.rageclick) && (rN.rageclick = xu({}, FN.rageclick, fN.rageclick)), we(FN.session_recording) && we(fN.session_recording) && (rN.session_recording = xu({}, FN.session_recording, fN.session_recording)), this.set_config(rN), this.config.on_xhr_error && ku.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = nN.disable_compression ? void 0 : XF.GZipJS;
          const dN = this._is_persistence_disabled(),
            LN = !this._inCookielessMode();
          if (this.persistence = new RF(this.config, dN, !0, LN), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new RF(JO(JO({}, this.config), {}, {
              persistence: "sessionStorage"
            }), dN, !1, LN), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !dN && GK._is_supported()) {
            const NN = GK._parse(this._sessionRegisteredPropertiesStorageKey);
            Je(NN) && NN.forEach((NN => {
              Ge(NN) && this._sessionRegisteredPropKeys.add(NN)
            }))
          } else GK._remove(this._sessionRegisteredPropertiesStorageKey);
          const BN = JO({}, this.persistence.props),
            jN = JO({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new xf(((NN, nN) => this._send_retriable_request(NN, nN)), this.config.request_queue_config), this._retryQueue = new Pf(this), this.__request_queue = [];
          const TN = this._inCookielessMode();
          TN || (this.sessionManager = new Nr(this), this.sessionPropsManager = new Wf(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((NN, nN, eN) => {
            ((null == eN ? void 0 : eN.activityTimeout) || (null == eN ? void 0 : eN.sessionPastMaximumLength) || (null == eN ? void 0 : eN.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (ku.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(TN)
          }), 0)) : (ku.info("Initializing extensions synchronously"), this._initExtensions(TN)), VN.DEBUG = VN.DEBUG || this.config.debug, VN.DEBUG && ku.info("Starting in debug mode", {
            this: this,
            config: nN,
            thisC: JO({}, this.config),
            p: BN,
            s: jN
          }), this.config.identity_distinct_id && !(null === (tN = nN.bootstrap) || void 0 === tN ? void 0 : tN.distinctID) && (nN.bootstrap = JO(JO({}, nN.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const hN = null === (ON = nN.bootstrap) || void 0 === ON ? void 0 : ON.distinctID;
          if (this._hasStableInitialDistinctId = !!hN && !se(hN), null === (uN = nN.bootstrap) || void 0 === uN ? void 0 : uN.distinctID) {
            const NN = nN.bootstrap.distinctID,
              eN = this.get_distinct_id(),
              tN = this.persistence.get_property(Rn);
            if (nN.bootstrap.isIdentifiedID && null != eN && eN !== NN && "anonymous" === tN) this.identify(NN);
            else if (nN.bootstrap.isIdentifiedID && null != eN && eN !== NN && "identified" === tN) ku.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const eN = this.config.get_device_id(uK()),
                tN = nN.bootstrap.isIdentifiedID ? eN : NN;
              this.persistence.set_property(Rn, nN.bootstrap.isIdentifiedID ? an : xn), this.register({
                distinct_id: NN,
                $device_id: tN
              })
            }
          }
          if (TN) this.register_once({
            distinct_id: bn,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const NN = this.config.get_device_id(uK());
            this.register_once({
              distinct_id: NN,
              $device_id: NN
            }, ""), this.persistence.set_property(Rn, xn)
          }
          return qu(An, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), qu(An, "pageshow", (() => {
            var NN;
            this._isPageUnloading = !1, this._isShutdown || null === (NN = this._retryQueue) || void 0 === NN || NN.resume()
          })), nN.segment ? bH(this, (() => this._loaded())) : this._loaded(), ie(this.config._onCapture) && this.config._onCapture !== or && (ku.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (NN => this.config._onCapture(NN.event, NN)))), this.config.ip && ku.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return er.apply(this, arguments)
          }().then((NN => {
            NN && this.register({
              [ZN]: NN
            })
          })).catch(or), this
        }
        _isSharedExtension(NN) {
          const nN = NN;
          return Ge(nN.name) && ie(nN.setup)
        }
        _enrollExtension(NN, nN) {
          var eN = this;
          this._isSharedExtension(NN) ? nN.push(Pe((function*() {
            try {
              yield NN.setup(eN._getBrowserClientAdapter())
            } catch (eN) {
              ku.error(`Failed to set up extension "${NN.name}"`, eN);
              try {
                var nN;
                yield null === (nN = NN.dispose) || void 0 === nN ? void 0 : nN.call(NN)
              } catch (nN) {
                ku.error(`Failed to dispose extension "${NN.name}"`, nN)
              }
            }
          }))) : this._extensions.push(NN)
        }
        _enrollFeatureFlags() {
          var nN, eN, tN, ON = this;
          const VN = null !== (nN = null === (eN = this.config.__extensionClasses) || void 0 === eN ? void 0 : eN.featureFlags) && void 0 !== nN ? nN : null === (tN = NN.__defaultExtensionClasses) || void 0 === tN ? void 0 : tN.featureFlags;
          var uN, KN, HN;
          if (VN)
            if (this.featureFlags && this.featureFlags instanceof VN || (null === (uN = this._featureFlagsReloadingUnsubscribe) || void 0 === uN || uN.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new VN(this)), ie(this.featureFlags.onReloading) && ie(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const NN = this.featureFlags;
                Pe((function*() {
                  try {
                    yield NN.setup(ON._getBrowserClientAdapter())
                  } catch (nN) {
                    ku.error("Failed to set up feature flags", nN);
                    const tN = ON._featureFlagsReloadingUnsubscribe;
                    ON._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == tN || tN()
                    } catch (NN) {
                      ku.error("Failed to unsubscribe feature flag reloading", NN)
                    }
                    try {
                      yield NN.dispose()
                    } catch (NN) {
                      ku.error("Failed to dispose feature flags", NN)
                    }
                  }
                }))()
              }
            } else null === (KN = (HN = this.featureFlags).initialize) || void 0 === KN || KN.call(HN)
        }
        _initExtensions(nN) {
          const eN = performance.now(),
            tN = JO(JO({}, NN.__defaultExtensionClasses), this.config.__extensionClasses),
            ON = [];
          var VN, uN, KN, HN, FN, fN, rN, dN;
          tN.exceptions && this._extensions.push(this.exceptions = null !== (VN = this.exceptions) && void 0 !== VN ? VN : new tN.exceptions(this)), tN.historyAutocapture && this._extensions.push(this.historyAutocapture = new tN.historyAutocapture(this)), tN.tracingHeaders && this._extensions.push(this.tracingHeaders = new tN.tracingHeaders(this)), tN.siteApps && this._extensions.push(this.siteApps = new tN.siteApps(this)), tN.sessionRecording && !nN && this._extensions.push(this.sessionRecording = new tN.sessionRecording(this)), this.config.disable_scroll_properties || ON.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), tN.autocapture && this._enrollExtension(this.autocapture = new tN.autocapture(this), ON), tN.surveys && this._enrollExtension(this.surveys = null !== (uN = this.surveys) && void 0 !== uN ? uN : new tN.surveys(this), ON), tN.logs && this._enrollExtension(this.logs = null !== (KN = this.logs) && void 0 !== KN ? KN : new tN.logs(this), ON), tN.metrics && this._extensions.push(this.metrics = null !== (HN = this.metrics) && void 0 !== HN ? HN : new tN.metrics(this)), tN.conversations && this._extensions.push(this.conversations = null !== (FN = this.conversations) && void 0 !== FN ? FN : new tN.conversations(this)), tN.productTours && this._extensions.push(this.productTours = new tN.productTours(this)), tN.heatmaps && this._extensions.push(this.heatmaps = new tN.heatmaps(this)), tN.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new tN.webVitalsAutocapture(this)), tN.exceptionObserver && this._extensions.push(this.exceptionObserver = new tN.exceptionObserver(this)), tN.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new tN.deadClicksAutocapture(this, iH)), tN.toolbar && this._extensions.push(this.toolbar = null !== (fN = this.toolbar) && void 0 !== fN ? fN : new tN.toolbar(this)), tN.experiments && this._extensions.push(this.experiments = null !== (rN = this.experiments) && void 0 !== rN ? rN : new tN.experiments(this)), tN.webMCP && this._extensions.push(this.webMCP = null !== (dN = this.webMCP) && void 0 !== dN ? dN : new tN.webMCP(this)), this._extensions.forEach((NN => {
            NN.initialize && ON.push((() => {
              var nN;
              null === (nN = NN.initialize) || void 0 === nN || nN.call(NN)
            }))
          })), ON.push((() => {
            if (this._pendingRemoteConfig) {
              const NN = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((nN => {
                var eN;
                return null === (eN = nN.onRemoteConfig) || void 0 === eN ? void 0 : eN.call(nN, NN)
              }))
            }
          })), this._processInitTaskQueue(ON, eN)
        }
        _processInitTaskQueue(NN, nN) {
          for (; NN.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - nN >= 30 && NN.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(NN, nN)
            }), 0));
            const eN = NN.shift();
            if (eN) try {
              eN()
            } catch (NN) {
              ku.error("Error initializing extension:", NN)
            }
          }
          const eN = Math.round(performance.now() - nN);
          this.register_for_session({
            [sn]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [cn]: eN
          }), this.config.__preview_deferred_init_extensions && ku.info(`PostHog extensions initialized (${eN}ms)`)
        }
        _onRemoteConfig(NN) {
          if (!ee || !ee.body) return ku.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(NN)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = NN), this._lastRemoteConfig = NN, this.compression = void 0, NN.ok) {
            var nN;
            const eN = NN.config;
            eN.supportedCompression && !this.config.disable_compression && (this.compression = je(eN.supportedCompression, XF.GZipJS) ? XF.GZipJS : je(eN.supportedCompression, XF.Base64) ? XF.Base64 : void 0), (null === (nN = eN.analytics) || void 0 === nN ? void 0 : nN.endpoint) && (this.analyticsDefaultEndpoint = eN.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : Pn
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", NN), this._extensions.forEach((nN => {
            var eN;
            return null === (eN = nN.onRemoteConfig) || void 0 === eN ? void 0 : eN.call(nN, NN)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (NN) {
            ku.critical("`loaded` function failed", NN)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == te ? void 0 : te.hostname)) {
            const NN = te.hostname,
              nN = this.config.internal_or_test_user_hostname;
            ("string" == typeof nN ? NN === nN : nN.test(NN)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new UF(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var NN;
          this.is_capturing() && this.config.request_batching && (null === (NN = this._requestQueue) || void 0 === NN || NN.enable())
        }
        _dom_loaded() {
          this.is_capturing() && Qu(this.__request_queue, (NN => this._send_retriable_request(NN))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var NN, nN, eN, tN, ON, VN;
          this._isPageUnloading = !0, null === (NN = this.surveys) || void 0 === NN || null === (nN = NN.handlePageUnload) || void 0 === nN || nN.call(NN), null === (eN = this.metrics) || void 0 === eN || eN.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(Wn), null === (tN = this.logs) || void 0 === tN || tN.flushLogs("sendBeacon"), null === (ON = this._requestQueue) || void 0 === ON || ON.unload(), null === (VN = this._retryQueue) || void 0 === VN || VN.unload()) : this._shouldCapturePageleave() && this.capture(Wn, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(NN) {
          lf(this, NN)
        }
        _send_retriable_request(NN, nN) {
          this._retryQueue ? this._retryQueue.retriableRequest(NN, nN) : this._send_request(nN ? JO(JO({}, NN), {}, {
            transport: nN
          }) : NN)
        }
        _execute_array(NN) {
          cr++;
          try {
            let nN;
            const eN = [],
              tN = [],
              ON = [];
            Qu(NN, (NN => {
              if (NN)
                if (nN = NN[0], Je(nN)) ON.push(NN);
                else if (ie(NN)) try {
                NN.call(this)
              } catch (nN) {
                ku.error("Error executing queued PostHog call", NN, nN)
              } else Je(NN) && "alias" === nN ? eN.push(NN) : Je(NN) && -1 !== nN.indexOf("capture") && ie(this[nN]) ? ON.push(NN) : tN.push(NN)
            }));
            const VN = function(NN, nN) {
              Qu(NN, (function(NN) {
                try {
                  if (Je(NN[0])) {
                    let eN = nN;
                    lu(NN, (function(NN) {
                      eN = eN[NN[0]].apply(eN, NN.slice(1))
                    }))
                  } else nN[NN[0]].apply(nN, NN.slice(1))
                } catch (nN) {
                  ku.error("Error executing queued PostHog call", NN, nN)
                }
              }))
            };
            VN(eN, this), VN(tN, this), VN(ON, this)
          } finally {
            cr--
          }
        }
        push(nN) {
          if (cr > 0 && Je(nN) && Ge(nN[0])) {
            const eN = NN.prototype[nN[0]];
            ie(eN) && eN.apply(this, nN.slice(1))
          } else this._execute_array([nN])
        }
        get _facebookClickIdChannel() {
          return {
            property: sN,
            persistenceKey: cN,
            cookieName: "_fbc",
            pattern: kr,
            register: (NN, nN) => {
              var eN;
              return null === (eN = this.persistence) || void 0 === eN ? void 0 : eN.register({
                [cN]: {
                  value: NN,
                  delivered: nN
                }
              })
            },
            unregister: () => {
              var NN;
              return null === (NN = this.persistence) || void 0 === NN ? void 0 : NN.unregister(cN)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: oN,
            persistenceKey: yN,
            cookieName: "_fbp",
            pattern: Ur,
            register: (NN, nN) => {
              var eN;
              return null === (eN = this.persistence) || void 0 === eN ? void 0 : eN.register({
                [yN]: {
                  value: NN,
                  delivered: nN
                }
              })
            },
            unregister: () => {
              var NN;
              return null === (NN = this.persistence) || void 0 === NN ? void 0 : NN.unregister(yN)
            }
          }
        }
        _getPersistedMetaIdentifier(NN) {
          var nN;
          const eN = null === (nN = this.persistence) || void 0 === nN ? void 0 : nN.get_property(NN.persistenceKey);
          return Ge(eN) && NN.pattern.test(eN) ? {
            value: eN,
            delivered: !1
          } : we(eN) && Ge(eN.value) && NN.pattern.test(eN.value) ? {
            value: eN.value,
            delivered: !0 === eN.delivered
          } : void 0
        }
        _storeMetaIdentifier(NN, nN, eN) {
          return nN === (null == eN ? void 0 : eN.value) ? {
            value: nN,
            pending: !eN.delivered
          } : (NN.register(nN, !1), {
            value: nN,
            pending: !0
          })
        }
        _readMetaCookie(NN) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const nN = NK(NN.cookieName);
          return Ge(nN) && NN.pattern.test(nN) ? nN : void 0
        }
        _updateFacebookClickId(NN, nN, eN, tN) {
          if (!this.persistence) return;
          const ON = this._facebookClickIdChannel;
          this.persistence.refreshKey(ON.persistenceKey);
          const VN = this._getPersistedMetaIdentifier(ON);
          if (tN) return void ON.unregister();
          if (eN) return Ge(nN) && kr.test(nN) ? this._storeMetaIdentifier(ON, nN, VN) : void ON.unregister();
          const uN = Ge(NN) && Sr.test(NN) ? NN : void 0,
            KN = this._readMetaCookie(ON);
          return KN && ((NN, nN, eN) => {
            const tN = NN.split(".");
            if (nN) return tN[3] === nN;
            if (!eN) return !0;
            const ON = eN.value.split(".");
            return tN[3] === ON[3] || Number(tN[2]) > Number(ON[2])
          })(KN, uN, VN) ? this._storeMetaIdentifier(ON, KN, VN) : uN ? (null == VN ? void 0 : VN.value.split(".")[3]) === uN ? {
            value: VN.value,
            pending: !VN.delivered
          } : this._storeMetaIdentifier(ON, `fb.1.${Date.now()}.${uN}`, VN) : VN ? {
            value: VN.value,
            pending: !VN.delivered
          } : void 0
        }
        _updateFacebookBrowserId(NN, nN, eN) {
          if (!this.persistence) return;
          const tN = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(tN.persistenceKey);
          const ON = this._getPersistedMetaIdentifier(tN);
          if (eN) return void tN.unregister();
          if (nN) return Ge(NN) && Ur.test(NN) ? this._storeMetaIdentifier(tN, NN, ON) : void tN.unregister();
          const VN = this._readMetaCookie(tN);
          return VN ? this._storeMetaIdentifier(tN, VN, ON) : ON ? {
            value: ON.value,
            pending: !ON.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(NN, nN) {
          if (!this.persistence) return;
          this.persistence.refreshKey(NN.persistenceKey);
          const eN = this._getPersistedMetaIdentifier(NN);
          (null == eN ? void 0 : eN.value) !== nN || eN.delivered || NN.register(nN, !0)
        }
        capture(NN, nN, eN) {
          var tN, ON;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void ku.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (be(NN) || !Ge(NN)) return void ku.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === NN && this._inCookielessMode()) return;
          const VN = !this.config.opt_out_useragent_filter && this._is_bot();
          if (VN && !this.config.__preview_capture_bot_pageviews) return;
          const uN = (null == eN ? void 0 : eN.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == uN ? void 0 : uN.isRateLimited) return void ku.critical("This capture call is ignored due to client rate limiting.");
          let KN;
          (null == nN ? void 0 : nN.$current_url) && !Ge(null == nN ? void 0 : nN.$current_url) && (ku.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == nN || delete nN.$current_url), "$exception" !== NN || (null == eN ? void 0 : eN._originatedFromCaptureException) || ku.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (KN = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const HN = new Date,
            FN = (null == eN ? void 0 : eN.timestamp) || HN,
            fN = dO(null == eN ? void 0 : eN.uuid, uK);
          let rN = {
            uuid: fN,
            event: NN,
            properties: this.calculateEventProperties(NN, nN || {}, FN, fN)
          };
          "$pageview" === NN && this.config.__preview_capture_bot_pageviews && VN && (rN.event = "$bot_pageview", rN.properties.$browser_type = "bot"), uN && (rN.properties.$lib_rate_limit_remaining_tokens = uN.remainingTokens);
          const dN = "$feature_flag_called" === NN && !1 === rN.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == eN ? void 0 : eN.$set) && !dN && (rN.$set = null == eN ? void 0 : eN.$set);
          const LN = we(null == nN ? void 0 : nN.$set) ? nN.$set : void 0,
            BN = Je(null == nN ? void 0 : nN.$unset) ? nN.$unset : [],
            jN = (null == eN ? void 0 : eN.$unset) || [],
            TN = NN => {
              var nN;
              const tN = !!(null == eN ? void 0 : eN.$set) && NN in eN.$set;
              return {
                hasProvided: tN || !!LN && NN in LN,
                provided: tN ? null == eN || null === (nN = eN.$set) || void 0 === nN ? void 0 : nN[NN] : null == LN ? void 0 : LN[NN],
                unset: -1 !== BN.indexOf(NN) || -1 !== jN.indexOf(NN)
              }
            },
            hN = TN(sN),
            RN = TN(oN),
            XN = [{
              channel: this._facebookClickIdChannel,
              hasProvided: hN.hasProvided,
              update: this._updateFacebookClickId(null == KN ? void 0 : KN.fbclid, hN.provided, hN.hasProvided, hN.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: RN.hasProvided,
              update: this._updateFacebookBrowserId(RN.provided, RN.hasProvided, RN.unset)
            }];
          for (const {
              channel: sN,
              hasProvided: oN,
              update: yN
            }
            of XN) yN && !0 === rN.properties.$process_person_profile && yN.pending && !oN && !dN && (rN.$set = JO({
            [sN.property]: yN.value
          }, rN.$set));
          const YN = null == eN ? void 0 : eN.$unset;
          YN && (rN.$unset = YN);
          const gN = dN ? void 0 : this._calculate_set_once_properties(null == eN ? void 0 : eN.$set_once, NN !== qn, NN === zn);
          if (gN && (rN.$set_once = gN), (null == eN ? void 0 : eN._noTruncate) || (JN = this.config.properties_string_max_length, rN = function(NN, nN) {
              const eN = new Set;
              return function NN(tN, ON) {
                if (tN !== Object(tN)) return nN ? nN(tN) : tN;
                if (eN.has(tN)) return;
                let VN;
                if (eN.add(tN), Je(tN)) VN = [], Qu(tN, (nN => {
                  VN.push(NN(nN))
                }));
                else {
                  const nN = {};
                  lu(Se(tN) ? mu(tN) : tN, ((tN, ON) => {
                    eN.has(tN) || (nN[ON] = NN(tN, ON))
                  })), VN = nN
                }
                return VN
              }(NN)
            }(rN, (NN => Ge(NN) ? NN.slice(0, JN) : NN))), rN.timestamp = FN, be(null == eN ? void 0 : eN.timestamp) || (rN.properties.$event_time_override_provided = !0, rN.properties.$event_time_override_system_time = HN), dN && (rN.properties = function(NN) {
              let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const eN = {},
                tN = nN => {
                  void 0 !== NN[nN] && (eN[nN] = NN[nN])
                };
              return XV.forEach(tN), nN.forEach(tN), eN
            }(rN.properties, Qr)), NN === bF || NN === GF) {
            const eN = null == nN ? void 0 : nN[sF],
              tN = null == nN ? void 0 : nN[cF];
            Tr({
              id: eN,
              current_iteration: tN
            }), rN.$set = JO(JO({}, rN.$set), {}, {
              [tr({
                id: eN,
                current_iteration: tN
              }, NN === GF ? "responded" : "dismissed")]: !0
            })
          } else NN === ZF && (rN.$set = JO(JO({}, rN.$set), {}, {
            [oF]: (new Date).toISOString()
          }));
          var JN;
          if (NN === DF) {
            const NN = null == nN ? void 0 : nN[vF];
            NN && (rN.$set = JO(JO({}, rN.$set), {}, {
              [`${pF}/${NN}`]: (new Date).toISOString()
            }))
          }
          const iN = JO(JO({}, rN.properties.$set), rN.$set);
          if (Ze(iN) || this.setPersonPropertiesForFlags(iN), !oe(this.config.before_send)) {
            const NN = this._runBeforeSend(rN);
            if (!NN) return;
            rN = NN, rN.uuid = dO(rN.uuid, uK)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && Ir(NN) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const wN = XN.filter((NN => {
            let {
              channel: nN,
              update: eN
            } = NN;
            var tN, ON, VN;
            const uN = null !== (tN = null === (ON = rN.$set) || void 0 === ON ? void 0 : ON[nN.property]) && void 0 !== tN ? tN : we(null === (VN = rN.properties) || void 0 === VN ? void 0 : VN.$set) ? rN.properties.$set[nN.property] : void 0;
            return (null == eN ? void 0 : eN.pending) && uN === eN.value
          }));
          this._internalEventEmitter.emit("eventCaptured", rN);
          const ZN = null !== (tN = null == eN ? void 0 : eN._url) && void 0 !== tN ? tN : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            bN = "recordings" === (null == eN ? void 0 : eN._batchKey) || /\/s\/(?:\?|$)/.test(ZN),
            GN = JO(JO(JO({
              method: "POST",
              url: ZN,
              data: rN,
              compression: "best-available",
              preferSyncCompression: null == eN ? void 0 : eN.send_instantly,
              timestampMode: bN ? "body" : "capture-body",
              batchKey: null == eN ? void 0 : eN._batchKey
            }, bN && (null === (ON = rN.properties) || void 0 === ON ? void 0 : ON.$session_id) ? {
              batchGroup: rN.properties.$session_id + (rN.properties.$window_id ? `-${rN.properties.$window_id}` : "")
            } : {}), (null == eN ? void 0 : eN.transport) ? {
              transport: eN.transport
            } : {}), wN.length ? {
              fireCallbackOnDrop: !0,
              callback: NN => {
                if (NN.statusCode >= 200 && 300 > NN.statusCode)
                  for (const {
                      channel: nN,
                      update: eN
                    }
                    of wN) this._markMetaIdentifierDelivered(nN, eN.value)
              }
            } : {});
          if (!this.config.request_batching || eN && !(null == eN ? void 0 : eN._batchKey) || (null == eN ? void 0 : eN.send_instantly)) {
            var cN;
            let NN;
            !GN.transport && !GN.callback && Ze(null !== (cN = this.config.request_headers) && void 0 !== cN ? cN : {}) && this._isPageUnloading && (NN = "sendBeacon"), this._send_retriable_request(GN, NN)
          } else this._requestQueue.enqueue(GN);
          return rN
        }
        _addCaptureHook(NN) {
          return this.on("eventCaptured", (nN => NN(nN.event, nN)))
        }
        getExtension(NN) {
          var nN;
          return null === (nN = this._browserClientAdapter) || void 0 === nN ? void 0 : nN.getExtension(NN)
        }
        _getBrowserClientAdapter() {
          var NN;
          return null !== (NN = this._browserClientAdapter) && void 0 !== NN ? NN : this._browserClientAdapter = new Gr(this)
        }
        _registerExtensionEventProperties(NN) {
          this._extensionEventPropertyProducers.push(NN);
          let nN = !0;
          return () => {
            if (!nN) return;
            nN = !1;
            const eN = this._extensionEventPropertyProducers.indexOf(NN); - 1 !== eN && this._extensionEventPropertyProducers.splice(eN, 1)
          }
        }
        _processCookieIdentityChange() {
          let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var nN, eN, tN;
          return !!(null === (nN = this.persistence) || void 0 === nN ? void 0 : nN.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (tN = this.sessionPersistence) || void 0 === tN || tN.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (eN = this.featureFlags) || void 0 === eN || eN.reset(), NN && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(NN, nN, eN, tN, VN) {
          if (eN = eN || new Date, !this.persistence || !this.sessionPersistence) return nN;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const uN = VN ? void 0 : this.persistence.remove_event_timer(NN);
          let KN = JO({}, nN);
          if (KN.token = this.config.token, KN.$config_defaults = this.config.defaults, this._inCookielessMode() && (KN[Gn] = !0), "$snapshot" === NN) {
            const NN = JO(JO({}, this.persistence.properties()), this.sessionPersistence.properties());
            return KN.distinct_id = NN.distinct_id, (!Ge(KN.distinct_id) && !ye(KN.distinct_id) || se(KN.distinct_id)) && ku.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), KN
          }
          const HN = function(NN, nN, eN) {
            let tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var VN, uN, KN, HN;
            if (!He) return {};
            const FN = NN ? [...aH, ...nN || []] : [],
              [fN, rN] = NO(He),
              [dN, LN] = function(NN) {
                for (let nN = 0; OO.length > nN; nN++) {
                  const [eN, tN, ON] = OO[nN], VN = NN.match(eN);
                  if (VN) {
                    const nN = ON && NN.match(ON) || VN;
                    return [tN, (null == nN ? void 0 : nN[1]) || ""]
                  }
                }
                return ["", ""]
              }(He),
              BN = function() {
                const NN = "u" > typeof navigator ? navigator : void 0;
                return (null == NN ? void 0 : NN.brave) ? {
                  brave: !0
                } : {}
              }(),
              jN = {};
            be(eN) || (jN.detectGoogleSearchApp = eN);
            const TN = {},
              hN = null === (VN = navigator) || void 0 === VN || null === (VN = VN.userAgentData) || void 0 === VN ? void 0 : VN.platform,
              RN = null === (uN = navigator) || void 0 === uN ? void 0 : uN.maxTouchPoints,
              XN = null == An || null === (KN = An.screen) || void 0 === KN ? void 0 : KN.width,
              YN = null == An || null === (HN = An.screen) || void 0 === HN ? void 0 : HN.height,
              gN = null == An ? void 0 : An.devicePixelRatio;
            be(hN) || (TN.userAgentDataPlatform = hN), be(RN) || (TN.maxTouchPoints = RN), be(XN) || (TN.screenWidth = XN), be(YN) || (TN.screenHeight = YN), be(gN) || (TN.devicePixelRatio = gN);
            const JN = xu(Eu({
              $os: fN,
              $os_version: rN,
              $browser: Wt(He, navigator.vendor, BN, jN),
              $webview_app: dN,
              $webview_app_version: LN,
              $device: nO(He),
              $device_type: eO(He, TN),
              $timezone: pH(),
              $timezone_offset: VF()
            }), {
              $current_url: lH(tN ? BO(null == te ? void 0 : te.href) : null == te ? void 0 : te.href, FN, EH),
              $host: null == te ? void 0 : te.host,
              $pathname: null == te ? void 0 : te.pathname,
              $raw_user_agent: He.length > 1e3 ? He.substring(0, 997) + "..." : He,
              $browser_version: qt(He, navigator.vendor, BN, jN),
              $browser_language: AH(),
              $browser_language_prefix: NF(),
              $screen_height: null == An ? void 0 : An.screen.height,
              $screen_width: null == An ? void 0 : An.screen.width,
              $viewport_height: null == An ? void 0 : An.innerHeight,
              $viewport_width: null == An ? void 0 : An.innerWidth,
              $lib: ON.LIB_NAME,
              $lib_version: ON.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return ON.SDK_DIST_CHANNEL && (JN.$sdk_dist_channel = ON.SDK_DIST_CHANNEL), JN
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: NN,
              windowId: nN
            } = this.sessionManager.checkAndGetSessionAndWindowId(VN, eN.getTime(), !0);
            KN.$session_id = NN, KN.$window_id = nN
          }
          this.sessionPropsManager && xu(KN, this.sessionPropsManager.getSessionProps());
          try {
            var FN;
            if (this.sessionRecording) {
              const nN = this.sessionRecording.sdkDebugProperties,
                eN = !this._replayDebugPropertiesPaused && Ir(NN);
              for (const NN in nN)(eN || je(pr, NN)) && (KN[NN] = nN[NN])
            }
            KN.$sdk_debug_retry_queue_size = null === (FN = this._retryQueue) || void 0 === FN ? void 0 : FN.length
          } catch (NN) {
            KN.$sdk_debug_error_capturing_properties = String(NN)
          }
          let fN;
          if (this.requestRouter.region === fr && (KN.$lib_custom_api_host = this.config.api_host), fN = "$pageview" !== NN || VN ? "$pageleave" !== NN || VN ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(eN) : this.pageViewManager.doPageView(eN, tN), KN = xu(KN, fN), "$pageview" === NN && ee && (KN.title = ee.title), !be(uN)) {
            const NN = eN.getTime() - uN;
            KN.$duration = parseFloat((NN / 1e3).toFixed(3))
          }
          He && this.config.opt_out_useragent_filter && (KN.$browser_type = this._is_bot() ? "bot" : "browser");
          const rN = this.persistence.properties(),
            dN = this.sessionPersistence.properties(),
            LN = KN.$groups,
            BN = rN.$groups;
          we(LN) && !Ze(LN) && (KN.$groups = JO(JO({}, we(BN) ? BN : {}), LN)), lu(["$referrer", "$referring_domain"], (NN => {
            NN in rN && delete dN[NN]
          }));
          const jN = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const ON of this._extensionEventPropertyProducers.slice()) try {
              xu(jN, ON())
            } catch (NN) {
              ku.error("Failed to produce browser extension event properties", NN)
            }
          KN = xu({}, HN, rN, dN, JO(JO({}, jN), KN)), KN.$is_identified = this._isIdentified(), Je(this.config.property_denylist) ? lu(this.config.property_denylist, (function(NN) {
            delete KN[NN]
          })) : ku.error(Dr + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const TN = this.config.sanitize_properties;
          TN && (ku.error(Mr), KN = TN(KN, NN));
          const hN = this._hasPersonProcessing();
          return KN.$process_person_profile = hN, hN && !VN && this._requirePersonProcessing("_calculate_event_properties"), KN
        }
        _calculate_set_once_properties(NN) {
          let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var tN;
          if (!this.persistence || !this._hasPersonProcessing()) return NN;
          if (this._personProcessingSetOncePropertiesSent && !eN) return NN;
          const ON = this.persistence.get_initial_props(),
            VN = null === (tN = this.sessionPropsManager) || void 0 === tN ? void 0 : tN.getSetOnceProps();
          let uN = xu({}, ON, VN || {}, NN || {});
          const KN = this.config.sanitize_properties;
          return KN && (ku.error(Mr), uN = KN(uN, "$set_once")), nN && (this._personProcessingSetOncePropertiesSent = !0), Ze(uN) ? void 0 : uN
        }
        register(NN, nN) {
          var eN;
          null === (eN = this.persistence) || void 0 === eN || eN.register(NN, nN)
        }
        register_once(NN, nN, eN) {
          var tN;
          null === (tN = this.persistence) || void 0 === tN || tN.register_once(NN, nN, eN)
        }
        register_for_session(NN) {
          var nN, eN;
          null === (nN = this.persistence) || void 0 === nN || nN.syncCookieProperties(), this._processCookieIdentityChange(), null === (eN = this.sessionPersistence) || void 0 === eN || eN.register(NN), Object.keys(NN).forEach((NN => this._sessionRegisteredPropKeys.add(NN))), this._persistSessionRegisteredPropKeys()
        }
        unregister(NN) {
          var nN;
          null === (nN = this.persistence) || void 0 === nN || nN.unregister(NN)
        }
        unregister_for_session(NN) {
          var nN;
          null === (nN = this.sessionPersistence) || void 0 === nN || nN.unregister(NN), this._sessionRegisteredPropKeys.delete(NN), this._persistSessionRegisteredPropKeys()
        }
        _register_single(NN, nN) {
          this.register({
            [NN]: nN
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((NN => {
            var nN;
            null === (nN = this.sessionPersistence) || void 0 === nN || nN.unregister(NN)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var NN;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (NN = this.sessionPersistence) || void 0 === NN ? void 0 : NN._disabled) || !GK._is_supported()) return void GK._remove(this._sessionRegisteredPropertiesStorageKey);
          const nN = [];
          this._sessionRegisteredPropKeys.forEach((NN => nN.push(NN))), nN.length > 0 ? GK._set(this._sessionRegisteredPropertiesStorageKey, nN) : GK._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(NN, nN) {
          var eN;
          return null === (eN = this.featureFlags) || void 0 === eN ? void 0 : eN.getFeatureFlag(NN, nN)
        }
        getFeatureFlagPayload(NN) {
          var nN;
          return null === (nN = this.featureFlags) || void 0 === nN ? void 0 : nN.getFeatureFlagPayload(NN)
        }
        getFeatureFlagResult(NN, nN) {
          var eN;
          return null === (eN = this.featureFlags) || void 0 === eN ? void 0 : eN.getFeatureFlagResult(NN, nN)
        }
        getAllFeatureFlags() {
          var NN, nN;
          return null !== (NN = null === (nN = this.featureFlags) || void 0 === nN ? void 0 : nN.getAllFeatureFlags()) && void 0 !== NN ? NN : []
        }
        isFeatureEnabled(NN, nN) {
          var eN, tN;
          return null !== (eN = null === (tN = this.featureFlags) || void 0 === tN ? void 0 : tN.isFeatureEnabled(NN, nN)) && void 0 !== eN ? eN : null == nN ? void 0 : nN.defaultValue
        }
        reloadFeatureFlags() {
          var NN;
          null === (NN = this.featureFlags) || void 0 === NN || NN.reloadFeatureFlags()
        }
        updateFlags(NN, nN, eN) {
          var tN;
          null === (tN = this.featureFlags) || void 0 === tN || tN.updateFlags(NN, nN, eN)
        }
        updateEarlyAccessFeatureEnrollment(NN, nN, eN) {
          var tN;
          null === (tN = this.featureFlags) || void 0 === tN || tN.updateEarlyAccessFeatureEnrollment(NN, nN, eN)
        }
        getEarlyAccessFeatures(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            eN = arguments.length > 2 ? arguments[2] : void 0;
          var tN;
          return null === (tN = this.featureFlags) || void 0 === tN ? void 0 : tN.getEarlyAccessFeatures(NN, nN, eN)
        }
        on(NN, nN) {
          return this._internalEventEmitter.on(NN, nN)
        }
        onFeatureFlags(NN) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(NN) : (NN([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(NN) {
          return this.surveys ? this.surveys.onSurveysLoaded(NN) : (NN([], {
            isLoaded: !1,
            error: Cr
          }), () => {})
        }
        onSessionId(NN) {
          var nN, eN;
          return null !== (nN = null === (eN = this.sessionManager) || void 0 === eN ? void 0 : eN.onSessionId(NN)) && void 0 !== nN ? nN : () => {}
        }
        getSurveys(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(NN, nN) : NN([], {
            isLoaded: !1,
            error: Cr
          })
        }
        getActiveMatchingSurveys(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(NN, nN) : NN([], {
            isLoaded: !1,
            error: Cr
          })
        }
        onActiveMatchingSurveysChanged(NN) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(NN) : (NN([], {
            isLoaded: !1,
            error: Cr
          }), () => {})
        }
        renderSurvey(NN, nN) {
          var eN;
          null === (eN = this.surveys) || void 0 === eN || eN.renderSurvey(NN, nN)
        }
        displaySurvey(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rr;
          var eN;
          null === (eN = this.surveys) || void 0 === eN || eN.displaySurvey(NN, nN)
        }
        cancelPendingSurvey(NN) {
          var nN;
          null === (nN = this.surveys) || void 0 === nN || nN.cancelPendingSurvey(NN)
        }
        canRenderSurvey(NN) {
          var nN, eN;
          return null !== (nN = null === (eN = this.surveys) || void 0 === eN ? void 0 : eN.canRenderSurvey(NN)) && void 0 !== nN ? nN : {
            visible: !1,
            disabledReason: Cr
          }
        }
        canRenderSurveyAsync(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var eN, tN;
          return null !== (eN = null === (tN = this.surveys) || void 0 === tN ? void 0 : tN.canRenderSurveyAsync(NN, nN)) && void 0 !== eN ? eN : Promise.resolve({
            visible: !1,
            disabledReason: Cr
          })
        }
        _validateIdentifyId(NN) {
          return !NN || se(NN) ? (ku.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === NN ? (ku.critical(`The string "${NN}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(NN.toLowerCase()) && !["undefined", "null"].includes(NN.toLowerCase()) || (ku.critical(`The string "${NN}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(NN, nN, eN) {
          if (!this.__loaded || !this.persistence) return ku.uninitializedWarning("posthog.identify");
          if (ye(NN) && (NN = NN.toString(), ku.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(NN)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const tN = this.get_distinct_id(),
            ON = this.persistence.syncCookieProperties() && this.get_distinct_id() !== tN,
            VN = this._processCookieIdentityChange(!1),
            uN = this.persistence._beginCookieSyncSuppression();
          let KN = !1;
          try {
            const tN = this.get_distinct_id();
            this.register({
              $user_id: NN
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: tN
            }, ""), NN !== tN && NN !== this.get_property("__alias") && (this.unregister(bN), this.register({
              distinct_id: NN
            }));
            const uN = (this.persistence.get_property("$user_state") || "anonymous") === xn,
              FN = NN !== tN,
              fN = !FN && uN;
            if (FN && uN) {
              var HN;
              const ON = this.config.reuseAnonymousId ? {
                distinct_id: NN
              } : {
                distinct_id: NN,
                $anon_distinct_id: tN
              };
              this.persistence.set_property(Rn, an), this.setPersonPropertiesForFlags({
                $set: nN || {},
                $set_once: eN || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", ON, {
                $set: nN || {},
                $set_once: eN || {}
              }) && (this._cachedPersonProperties = Fr(NN, nN, eN)), null === (HN = this.featureFlags) || void 0 === HN || HN.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : tN)
            } else if (fN) {
              this.persistence.set_property(Rn, an);
              const tN = nN || {},
                ON = eN || {};
              this.setPersonPropertiesForFlags({
                $set: tN,
                $set_once: ON
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: tN,
                $set_once: ON
              }) && (this._cachedPersonProperties = Fr(NN, nN, eN))
            } else(nN || eN) && this.setPersonProperties(nN, eN);
            FN || ON || VN ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(TN)) : fN && (nN || eN) && this.reloadFeatureFlags(), KN = !0
          } finally {
            uN && this.persistence._endCookieSyncSuppression(KN)
          }
        }
        setPersonProperties(NN, nN) {
          if (!NN && !nN) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const eN = Fr(this.get_distinct_id(), NN, nN);
          this._cachedPersonProperties !== eN ? (this.setPersonPropertiesForFlags({
            $set: NN || {},
            $set_once: nN || {}
          }, !0), this.capture("$set", {
            $set: NN || {},
            $set_once: nN || {}
          }) && (this._cachedPersonProperties = eN)) : ku.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(NN) {
          var nN;
          const eN = (Je(NN) ? NN : [NN]).filter((NN => Ge(NN) && NN.length > 0));
          0 !== eN.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (nN = this.featureFlags) || void 0 === nN || nN.unsetPersonPropertiesForFlags(eN, !0), this.capture("$set", {
            $unset: eN
          }), this._cachedPersonProperties = null)
        }
        group(NN, nN, eN) {
          var tN;
          if (!NN || !nN) return void ku.error("posthog.group requires a group type and group key");
          null === (tN = this.persistence) || void 0 === tN || tN.syncCookieProperties(), this._processCookieIdentityChange();
          const ON = this.getGroups(),
            VN = ON[NN] !== nN;
          if (VN && this.resetGroupPropertiesForFlags(NN), this.register({
              $groups: JO(JO({}, ON), {}, {
                [NN]: nN
              })
            }), (VN || eN) && this._hasPersonProcessing()) {
            const tN = {
              $group_type: NN,
              $group_key: nN
            };
            eN && (tN.$group_set = eN), this.capture(qn, tN)
          }
          eN && this.setGroupPropertiesForFlags({
            [NN]: eN
          }), VN && !eN && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(NN) {
          let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var eN;
          null === (eN = this.featureFlags) || void 0 === eN || eN.setPersonPropertiesForFlags(NN, nN)
        }
        resetPersonPropertiesForFlags() {
          let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var nN;
          null === (nN = this.featureFlags) || void 0 === nN || nN.resetPersonPropertiesForFlags(NN)
        }
        setGroupPropertiesForFlags(NN) {
          let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var eN;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (eN = this.featureFlags) || void 0 === eN || eN.setGroupPropertiesForFlags(NN, nN))
        }
        resetGroupPropertiesForFlags(NN) {
          var nN;
          null === (nN = this.featureFlags) || void 0 === nN || nN.resetGroupPropertiesForFlags(NN)
        }
        reset(NN) {
          const nN = Me(NN) ? NN : null == NN ? void 0 : NN.resetDeviceID,
            eN = Me(NN) || null == NN ? void 0 : NN.bootstrap;
          this._reset(nN, !1, eN)
        }
        _reset(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            eN = arguments.length > 2 ? arguments[2] : void 0;
          var tN, ON, VN, uN, KN, HN;
          if (ku.info("reset"), !this.__loaded) return ku.uninitializedWarning("posthog.reset");
          const FN = null == eN ? void 0 : eN.sessionID;
          this.config.bootstrap = eN || (null === (tN = this._originalUserConfig) || void 0 === tN ? void 0 : tN.bootstrap) || {}, null === (ON = this.featureFlags) || void 0 === ON || null === (VN = ON.updateConfig) || void 0 === VN || VN.call(ON, this.config, this._shouldDisableFlags());
          const fN = this.get_property(wN),
            rN = this.get_property(ZN),
            dN = this.get_property(xN);
          null === (uN = this.sessionRecording) || void 0 === uN || uN.flushBeforeIdentityReset();
          const LN = this.is_capturing();
          nN || this.consent.reset(), nN || !LN || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const BN = null === (KN = this.persistence) || void 0 === KN || null === (HN = KN._beginCookieSyncSuppression) || void 0 === HN ? void 0 : HN.call(KN),
            jN = this._isConsentTransition;
          this._isConsentTransition = jN || nN;
          let TN = !1;
          try {
            var hN, RN, XN, YN, gN, JN, iN, bN, GN, sN, cN, oN, yN;
            if (null === (hN = this.persistence) || void 0 === hN || hN.clear(), null === (RN = this.sessionPersistence) || void 0 === RN || RN.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), be(dN) || null === (sN = this.persistence) || void 0 === sN || sN.register({
                $session_recording_remote_config: dN
              }), null === (XN = this.surveys) || void 0 === XN || XN.reset(), null === (YN = this.featureFlags) || void 0 === YN || YN.reset(), null === (gN = this.conversations) || void 0 === gN || gN.reset(), null === (JN = this.logs) || void 0 === JN || JN.reset(), null === (iN = this.metrics) || void 0 === iN || iN.reset(), null === (bN = this.persistence) || void 0 === bN || bN.set_property("$user_state", "anonymous"), null === (GN = this.sessionManager) || void 0 === GN || GN.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: bn,
              $device_id: null
            }, "");
            else {
              const nN = this.config.get_device_id(uK());
              this.register_once({
                distinct_id: nN,
                $device_id: NN ? nN : fN
              }, ""), NN || be(rN) || this.register({
                [ZN]: rN
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), eN && (eN.distinctID && !this._inCookielessMode() && (null === (yN = this.persistence) || void 0 === yN || yN.set_property("$user_state", eN.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: eN.distinctID
              })), null === (cN = this.featureFlags) || void 0 === cN || cN.initialize(), !oe(FN) && !(null === (oN = this.sessionManager) || void 0 === oN ? void 0 : oN.setBootstrapSessionId(FN, !0)))) {
              const NN = JO({}, eN);
              delete NN.sessionID, this.config.bootstrap = NN
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, TN = !0
          } finally {
            var CN, MN;
            this._isConsentTransition = jN, BN && (null === (CN = this.persistence) || void 0 === CN || null === (MN = CN._endCookieSyncSuppression) || void 0 === MN || MN.call(CN, TN))
          }
          this.reloadFeatureFlags()
        }
        shutdown(NN) {
          var nN = this;
          return Pe((function*() {
            if (!nN.__loaded) return void ku.uninitializedWarning("posthog.shutdown");
            nN._isShutdown = !0, clearTimeout(nN._extensionInitTimeout), nN._extensionInitTimeout = void 0;
            const NN = nN._featureFlagsReloadingUnsubscribe;
            nN._featureFlagsReloadingUnsubscribe = void 0;
            for (const eN of [() => {
                var NN;
                return null === (NN = nN.sessionRecording) || void 0 === NN ? void 0 : NN.dispose()
              }, () => {
                var NN;
                return null === (NN = nN.logs) || void 0 === NN ? void 0 : NN.flushLogs("sendBeacon")
              }, () => {
                var NN;
                return null === (NN = nN.metrics) || void 0 === NN ? void 0 : NN.flush("sendBeacon")
              }, () => {
                var NN;
                return null === (NN = nN.metrics) || void 0 === NN ? void 0 : NN.dispose()
              }, () => {
                var NN;
                return null === (NN = nN.logs) || void 0 === NN ? void 0 : NN.dispose()
              }, () => {
                var NN;
                return null === (NN = nN.surveys) || void 0 === NN ? void 0 : NN.dispose()
              }, () => {
                var NN;
                return null === (NN = nN.autocapture) || void 0 === NN ? void 0 : NN.dispose()
              }, () => null == NN ? void 0 : NN(), () => {
                var NN;
                return null === (NN = nN._requestQueue) || void 0 === NN ? void 0 : NN.unload()
              }, () => {
                var NN;
                return null === (NN = nN._retryQueue) || void 0 === NN ? void 0 : NN.unload()
              }, () => {
                var NN;
                return null === (NN = nN.featureFlags) || void 0 === NN ? void 0 : NN.destroy()
              }, () => {
                var NN;
                return null === (NN = nN.persistence) || void 0 === NN ? void 0 : NN.destroy()
              }, () => {
                var NN;
                return null === (NN = nN.sessionPersistence) || void 0 === NN ? void 0 : NN.destroy()
              }]) try {
              const NN = eN();
              NN && ie(NN.then) && NN.then(void 0, (NN => {
                ku.error("Error during shutdown", NN)
              }))
            } catch (NN) {
              ku.error("Error during shutdown", NN)
            }
          }))()
        }
        setIdentity(NN, nN) {
          var eN;
          delete this.config.identity_claims, this.config.identity_distinct_id = NN, this.config.identity_hash = nN, this.alias(NN), null === (eN = this.conversations) || void 0 === eN || eN._onIdentityChanged()
        }
        clearIdentity() {
          var NN;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (NN = this.conversations) || void 0 === NN || NN._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var NN, nN;
          return null !== (NN = null === (nN = this.sessionManager) || void 0 === nN ? void 0 : nN.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== NN ? NN : ""
        }
        get_session_replay_url(NN) {
          if (!this.sessionManager) return "";
          const {
            sessionId: nN,
            sessionStartTimestamp: eN
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let tN = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${nN}`);
          if ((null == NN ? void 0 : NN.withTimestamp) && eN) {
            var ON;
            const nN = null !== (ON = NN.timestampLookBack) && void 0 !== ON ? ON : 10;
            if (!eN) return tN;
            tN += `?t=${Math.max(Math.floor(((new Date).getTime()-eN)/1e3)-nN,0)}`
          }
          return tN
        }
        alias(NN, nN) {
          return NN === this.get_property("$people_distinct_id") ? (ku.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (be(nN) && (nN = this.get_distinct_id()), NN !== nN ? (this._register_single(bN, NN), this.capture("$create_alias", {
            alias: NN,
            distinct_id: nN
          })) : (ku.warn("alias matches current distinct_id - skipping api call."), this.identify(NN), -1)) : void 0
        }
        set_config(NN) {
          const nN = JO({}, this.config);
          if (we(NN)) {
            var eN, tN, ON, uN, KN, HN, FN, fN, rN, dN, LN, BN, jN, TN;
            xu(this.config, Er(NN));
            const gN = this._is_persistence_disabled();
            if (this.persistence) {
              const NN = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var hN, RN;
              if (NN && this.sessionPersistence !== this.persistence && (null === (hN = this.sessionPersistence) || void 0 === hN || hN.remove(), null === (RN = this.sessionPersistence) || void 0 === RN || RN.destroy()), this.persistence.update_config(this.config, nN, gN), NN) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new RF(JO(JO({}, this.config), {}, {
                persistence: "sessionStorage"
              }), gN, !1);
              else {
                var XN;
                null === (XN = this.sessionPersistence) || void 0 === XN || XN.update_config(JO(JO({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), JO(JO({}, nN), {}, {
                  persistence: "sessionStorage"
                }), gN)
              }
            }
            const JN = this._checkLocalStorageForDebug(this.config.debug);
            var YN;
            Me(JN) && (this.config.debug = JN), Me(this.config.debug) && (this.config.debug ? (VN.DEBUG = !0, LK._is_supported() && LK._set("ph_debug", !0), ku.info("set_config", {
              config: NN,
              oldConfig: nN,
              newConfig: JO({}, this.config)
            })) : (VN.DEBUG = !1, LK._is_supported() && LK._remove("ph_debug"))), null === (eN = this.featureFlags) || void 0 === eN || null === (tN = eN.updateConfig) || void 0 === tN || tN.call(eN, this.config, this._shouldDisableFlags()), null === (ON = this.exceptionObserver) || void 0 === ON || ON.onConfigChange(), null === (uN = this.exceptions) || void 0 === uN || uN.onConfigChange(), null === (KN = this.metrics) || void 0 === KN || KN.onConfigChange(), null === (HN = this.webMCP) || void 0 === HN || HN.startIfEnabled(), null === (FN = this.sessionRecording) || void 0 === FN || FN.startIfEnabledOrStop(), null === (fN = this.tracingHeaders) || void 0 === fN || fN.startIfEnabledOrStop(), null === (rN = this.autocapture) || void 0 === rN || rN.startIfEnabled(), null === (dN = this.heatmaps) || void 0 === dN || dN.startIfEnabled(), ("capture_pageview" in NN || "disable_capture_url_hashes" in NN) && (null === (YN = this.historyAutocapture) || void 0 === YN || YN.startIfEnabledOrStop()), null === (LN = this.exceptionObserver) || void 0 === LN || LN.startIfEnabledOrStop(), null === (BN = this.deadClicksAutocapture) || void 0 === BN || BN.startIfEnabledOrStop(), null === (jN = this.surveys) || void 0 === jN || jN.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (TN = this.externalIntegrations) || void 0 === TN || TN.startIfEnabledOrStop(), !nN.segment && this.config.segment && this.persistence && bH(this, or, !1)
          }
        }
        _overrideSDKInfo(NN, nN) {
          VN.LIB_NAME = NN, VN.LIB_VERSION = nN
        }
        startSessionRecording(NN) {
          const nN = !0 === NN,
            eN = {
              sampling: nN || !!(null == NN ? void 0 : NN.sampling),
              linked_flag: nN || !!(null == NN ? void 0 : NN.linked_flag),
              url_trigger: nN || !!(null == NN ? void 0 : NN.url_trigger),
              event_trigger: nN || !!(null == NN ? void 0 : NN.event_trigger)
            };
          var tN, ON, VN, uN, KN;
          Object.values(eN).some(Boolean) && (null === (tN = this.sessionManager) || void 0 === tN || tN.checkAndGetSessionAndWindowId(), eN.sampling && (null === (ON = this.sessionRecording) || void 0 === ON || ON.overrideSampling()), eN.linked_flag && (null === (VN = this.sessionRecording) || void 0 === VN || VN.overrideLinkedFlag()), eN.url_trigger && (null === (uN = this.sessionRecording) || void 0 === uN || uN.overrideTrigger("url")), eN.event_trigger && (null === (KN = this.sessionRecording) || void 0 === KN || KN.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var NN;
          return !!(null === (NN = this.sessionRecording) || void 0 === NN ? void 0 : NN.started)
        }
        captureException(NN, nN) {
          try {
            if (!this.exceptions) return;
            const eN = this.exceptions.buildProperties(NN, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(JO(JO({}, eN), nN))
          } catch (NN) {
            return
          }
        }
        addExceptionStep(NN, nN) {
          var eN;
          null === (eN = this.exceptions) || void 0 === eN || eN.addExceptionStep(NN, nN)
        }
        captureLog(NN) {
          var nN;
          null === (nN = this.logs) || void 0 === nN || nN.captureLog(NN)
        }
        get logger() {
          var nN, eN;
          return null !== (nN = null === (eN = this.logs) || void 0 === eN ? void 0 : eN.logger) && void 0 !== nN ? nN : NN._noopLogger
        }
        startExceptionAutocapture(NN) {
          this.set_config({
            capture_exceptions: null == NN || NN
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(NN) {
          var nN, eN;
          return null !== (nN = null === (eN = this.toolbar) || void 0 === eN ? void 0 : eN.loadToolbar(NN)) && void 0 !== nN && nN
        }
        get_property(NN) {
          var nN;
          return null === (nN = this.persistence) || void 0 === nN ? void 0 : nN.props[NN]
        }
        getSessionProperty(NN) {
          var nN;
          return null === (nN = this.sessionPersistence) || void 0 === nN ? void 0 : nN.props[NN]
        }
        toString() {
          var NN;
          let nN = null !== (NN = this.config.name) && void 0 !== NN ? NN : lr;
          return nN !== lr && (nN = "posthog." + nN), nN
        }
        _isIdentified() {
          var NN, nN;
          return "identified" === (null === (NN = this.persistence) || void 0 === NN ? void 0 : NN.get_property("$user_state")) || "identified" === (null === (nN = this.sessionPersistence) || void 0 === nN ? void 0 : nN.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var NN, nN;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && Ze(this.getGroups()) && !(null === (NN = this.persistence) || void 0 === NN || null === (NN = NN.props) || void 0 === NN ? void 0 : NN.__alias) && !(null === (nN = this.persistence) || void 0 === nN || null === (nN = nN.props) || void 0 === nN ? void 0 : nN.$epp))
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
        _requirePersonProcessing(NN) {
          return "never" === this.config.person_profiles ? (ku.error(NN + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(Zn, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const NN = this.consent.isOptedOut();
          return this.config.disable_persistence || NN && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var NN, nN;
          const eN = this._is_persistence_disabled();
          var tN, ON, VN;
          return this.is_capturing() || null === (tN = this.logs) || void 0 === tN || tN._onOptOut(), (null === (NN = this.persistence) || void 0 === NN ? void 0 : NN._disabled) !== eN && (null === (ON = this.persistence) || void 0 === ON || ON.set_disabled(eN)), (null === (nN = this.sessionPersistence) || void 0 === nN ? void 0 : nN._disabled) !== eN && (null === (VN = this.sessionPersistence) || void 0 === VN || VN.set_disabled(eN)), this._persistSessionRegisteredPropKeys(), eN
        }
        opt_in_capturing(nN) {
          var eN;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var tN, ON, VN, uN, KN, HN;
              null === (tN = this.sessionRecording) || void 0 === tN || tN.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (ON = this.sessionManager) || void 0 === ON || ON.destroy(), null === (VN = this.pageViewManager) || void 0 === VN || VN.destroy(), this.sessionManager = new Nr(this), this.pageViewManager = new oH(this), this.persistence && (this.sessionPropsManager = new Wf(this, this.sessionManager, this.persistence));
              const nN = null !== (uN = null === (KN = this.config.__extensionClasses) || void 0 === KN ? void 0 : KN.sessionRecording) && void 0 !== uN ? uN : null === (HN = NN.__defaultExtensionClasses) || void 0 === HN ? void 0 : HN.sessionRecording;
              var FN, fN;
              nN && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new nN(this)), this._lastRemoteConfig && (null === (FN = this.sessionRecording) || void 0 === FN || null === (fN = FN.onRemoteConfig) || void 0 === fN || fN.call(FN, this._lastRemoteConfig)))
            }
            var rN, dN;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (eN = this.sessionRecording) || void 0 === eN || eN.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (rN = this.surveys) || void 0 === rN || rN.loadIfEnabled()), (be(null == nN ? void 0 : nN.captureEventName) || (null == nN ? void 0 : nN.captureEventName)) && this.capture(null !== (dN = null == nN ? void 0 : nN.captureEventName) && void 0 !== dN ? dN : "$opt_in", null == nN ? void 0 : nN.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else ku.warn(yr)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : ku.warn(yr)
        }
        _enterCookielessMode() {
          var NN, nN;
          const eN = this.sessionRecording;
          null == eN || eN.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: bn,
            $device_id: null
          }), this._removeExtension(eN), this.sessionRecording = void 0, null === (NN = this.sessionManager) || void 0 === NN || NN.destroy(), null === (nN = this.pageViewManager) || void 0 === nN || nN.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const NN = this.consent.consent;
          return 1 === NN ? "granted" : 0 === NN ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return ne ? nr(ne, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          ee && ("visible" === ee.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(mn, {
            title: ee.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (ee.removeEventListener(gN, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), qu(ee, gN, this._visibilityStateListener)))
        }
        debug(NN) {
          !1 === NN ? (null == An || An.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == An || An.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const NN = this._originalUserConfig || {};
          return "advanced_disable_flags" in NN ? !!NN.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (ku.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(NN, nN, eN, tN, ON) {
            const VN = nN in NN && !oe(NN[nN]),
              uN = eN in NN && !oe(NN[eN]);
            return VN ? NN[nN] : !!uN && (ON && ON.warn(`Config field '${eN}' is deprecated. Please use '${nN}' instead. The old field will be removed in a future major version.`), NN[eN])
          }(NN, "advanced_disable_flags", "advanced_disable_decide", 0, ku)
        }
        _runBeforeSend(NN) {
          var nN;
          if (oe(this.config.before_send)) return NN;
          const eN = Object.keys(null !== (nN = NN.properties) && void 0 !== nN ? nN : {}).filter(pe),
            tN = Je(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let ON = NN;
          for (const VN of tN) try {
            if (ON = VN(ON), oe(ON)) {
              const nN = `Event '${NN.event}' was rejected in beforeSend function`;
              return De(NN.event) ? ku.warn(`${nN}. This can cause unexpected behavior.`) : ku.info(nN), null
            }
            ON.properties && !Ze(ON.properties) || ku.warn(`Event '${NN.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (nN) {
            return ku.error(`Error in beforeSend function for event '${NN.event}':`, nN), null
          }
          for (const VN of eN)
            if (ON.properties && oe(ON.properties[VN])) return ku.warn(`Event '${NN.event}' had its '${VN}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return ON
        }
        getPageViewId() {
          var NN;
          return null === (NN = this.pageViewManager._currentPageview) || void 0 === NN ? void 0 : NN.pageViewId
        }
        captureTraceFeedback(NN, nN) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(NN),
            $ai_feedback_text: nN
          })
        }
        captureTraceMetric(NN, nN, eN) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(NN),
            $ai_metric_name: nN,
            $ai_metric_value: String(eN)
          })
        }
        _checkLocalStorageForDebug(NN) {
          const nN = Me(NN) && !NN,
            eN = LK._is_supported() && "true" === LK._get("ph_debug");
          return !nN && (!!eN || NN)
        }
      };
    Wr.__defaultExtensionClasses = {}, Wr._noopLogger = (() => {
        const NN = () => {};
        return {
          trace: NN,
          debug: NN,
          info: NN,
          warn: NN,
          error: NN,
          fatal: NN
        }
      })(),
      function(NN, nN) {
        for (let eN = 0; nN.length > eN; eN++) NN.prototype[nN[eN]] = Pu(NN.prototype[nN[eN]])
      }(Wr, ["identify"]);
    var zr = class {
      constructor(NN) {
        this.disabled = !1 === NN;
        const nN = we(NN) ? NN : {};
        this.thresholdPx = nN.threshold_px || 30, this.timeoutMs = nN.timeout_ms || 1e3, this.clickCount = nN.click_count || 3, this.clicks = []
      }
      isRageClick(NN, nN, eN) {
        if (this.disabled) return !1;
        const tN = this.clicks[this.clicks.length - 1];
        if (tN && Math.abs(NN - tN.x) + Math.abs(nN - tN.y) < this.thresholdPx && this.timeoutMs > eN - tN.timestamp) {
          if (this.clicks.push({
              x: NN,
              y: nN,
              timestamp: eN
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: NN,
          y: nN,
          timestamp: eN
        }];
        return !1
      }
    };
    const qr = "$copy_autocapture",
      Ar = Uu("[AutoCapture]");

    function Nd(NN, nN) {
      return nN.length > NN ? nN.slice(0, NN) + "..." : nN
    }

    function nd(NN) {
      if (NN.previousElementSibling) return NN.previousElementSibling;
      let nN = NN;
      do {
        nN = nN.previousSibling
      } while (nN && !yK(nN));
      return nN
    }
    var ed = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(NN) {
          var nN;
          if (!KH(NN)) return !0;
          const eN = null !== (nN = this._refreshConfig().css_selector_ignorelist) && void 0 !== nN ? nN : PK,
            tN = new Set;
          let ON = NN;
          for (; ON;) {
            if (tN.size >= 1e3 || tN.has(ON)) return !0;
            tN.add(ON);
            const NN = ON,
              nN = IK(NN);
            if (je(nN, "ph-no-capture") || je(nN, "ph-sensitive") || HH(NN) || eN.some((nN => lK(NN, nN)))) return !0;
            const VN = ON.parentNode;
            ON = DK(VN) ? VN.host : VN && yK(VN) ? VN : null
          }
          return !1
        }
        _trackPointer(NN) {
          if (!this.isEnabled || "pointercancel" === NN.type) return void this._clearPointer();
          if ("pointerdown" === NN.type) {
            this._clearPointer();
            const eN = UK(NN);
            var nN;
            return void(NN.isPrimary && 0 === NN.button && !NN.ctrlKey && eN && yK(eN) && (this._pointerDown = {
              target: eN,
              excluded: this._isExcludedPointerTarget(eN),
              id: NN.pointerId,
              x: NN.clientX,
              y: NN.clientY,
              released: !1,
              distinctId: null === (nN = this._client) || void 0 === nN ? void 0 : nN.distinctId
            }))
          }
          const eN = this._pointerDown;
          eN && (NN.pointerId !== eN.id || Math.abs(NN.clientX - eN.x) > 5 || Math.abs(NN.clientY - eN.y) > 5 ? this._clearPointer() : "pointerup" === NN.type && (eN.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(NN) {
          var nN;
          const eN = this._pointerDown;
          this._clearPointer();
          const tN = UK(NN);
          if ((null == eN ? void 0 : eN.released) && eN.target.isConnected && eN.distinctId === (null === (nN = this._client) || void 0 === nN ? void 0 : nN.distinctId) && NN.pointerId === eN.id && (NN.detail > 0 || "touch" === NN.pointerType || "pen" === NN.pointerType) && 0 === NN.button && 5 >= Math.abs(NN.clientX - eN.x) && 5 >= Math.abs(NN.clientY - eN.y) && tN && (CK(tN, "html") || CK(tN, "body"))) {
            var ON;
            if (eN.excluded) return null;
            const NN = null !== (ON = this._refreshConfig().css_selector_ignorelist) && void 0 !== ON ? ON : PK;
            return [tN, null == ee ? void 0 : ee.documentElement, null == ee ? void 0 : ee.body].some((nN => {
              if (!nN) return !1;
              const eN = IK(nN);
              return je(eN, "ph-no-capture") || je(eN, "ph-sensitive") || !KH(nN) || HH(nN) || NN.some((NN => lK(nN, NN)))
            })) ? null : eN.target
          }
        }
        constructor(NN) {
          this._configSource = NN, this.name = Jr, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new zr(this._config.rageclick), this._elementSelectors = null
        }
        setup(NN) {
          this._compileUrlPatterns(), this._client = NN;
          const nN = NN.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? nN.dispose() : (this._remoteConfigSubscription = nN, this.startIfEnabled())
        }
        dispose() {
          var NN;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (NN = this._remoteConfigSubscription) || void 0 === NN || NN.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var NN, nN;
          return this._refreshConfig(), this._config.url_allowlist = null === (NN = this._config.url_allowlist) || void 0 === NN ? void 0 : NN.map((NN => new RegExp(NN))), this._config.url_ignorelist = null === (nN = this._config.url_ignorelist) || void 0 === nN ? void 0 : nN.map((NN => new RegExp(NN))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void Ar.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!An || !ee) return;
          const NN = this._domEventHandler = NN => {
            NN = NN || (null == An ? void 0 : An.event);
            try {
              if ("blur" === NN.type) return void this._clearPointer();
              if (0 === NN.type.indexOf("pointer")) return void this._trackPointer(NN);
              const nN = "click" === NN.type ? this._recoverClickTarget(NN) : void 0;
              if (ce(nN)) return;
              this._captureEvent(NN, "$autocapture", nN)
            } catch (NN) {
              Ar.error("Failed to capture event", NN)
            }
          };
          if (qu(An, "blur", NN), qu(ee, "submit", NN, {
              capture: !0
            }), qu(ee, "change", NN, {
              capture: !0
            }), qu(ee, "click", NN, {
              capture: !0
            }), lu(["pointerdown", "pointermove", "pointerup", "pointercancel"], (nN => {
              qu(ee, nN, NN, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const NN = this._copiedTextHandler = NN => {
              NN = NN || (null == An ? void 0 : An.event);
              try {
                this._captureEvent(NN, qr)
              } catch (NN) {
                Ar.error("Failed to capture clipboard event", NN)
              }
            };
            qu(ee, "copy", NN, {
              capture: !0
            }), qu(ee, "cut", NN, {
              capture: !0
            }), qu(ee, "paste", NN, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == An || An.removeEventListener("blur", this._domEventHandler), lu(["pointerdown", "pointermove", "pointerup", "pointercancel"], (NN => {
            null == ee || ee.removeEventListener(NN, this._domEventHandler, !0)
          })), null == ee || ee.removeEventListener("submit", this._domEventHandler, !0), null == ee || ee.removeEventListener("change", this._domEventHandler, !0), null == ee || ee.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == ee || ee.removeEventListener("copy", this._copiedTextHandler, !0), null == ee || ee.removeEventListener("cut", this._copiedTextHandler, !0), null == ee || ee.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(NN) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !NN.ok) return void this.startIfEnabled();
          const nN = NN.config;
          nN.elementsChainAsString && (this._elementsChainAsString = nN.elementsChainAsString);
          const eN = nN.autocapture_opt_out;
          var tN;
          Me(eN) && (null === (tN = this._client) || void 0 === tN || tN.kv.set("$autocapture_disabled_server_side", eN), this._isDisabledServerSide = eN), this.startIfEnabled()
        }
        setElementSelectors(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          NN.size ? this._elementSelectorsByOwner.set(nN, new Set(NN)) : this._elementSelectorsByOwner.delete(nN);
          const eN = new Set;
          this._elementSelectorsByOwner.forEach((NN => {
            NN.forEach((NN => eN.add(NN)))
          })), this._elementSelectors = eN
        }
        getElementSelectors(NN, nN) {
          var eN;
          const tN = [];
          return null === (eN = this._elementSelectors) || void 0 === eN || eN.forEach((eN => {
            const ON = null == ee ? void 0 : ee.querySelectorAll(eN);
            null == ON || ON.forEach((ON => {
              NN !== ON && nN !== ON || je(tN, eN) || tN.push(eN)
            }))
          })), tN
        }
        get isEnabled() {
          var NN, nN;
          if (this._disposed) return !1;
          const eN = null === (NN = this._client) || void 0 === NN ? void 0 : NN.kv.get(MN),
            tN = this._isDisabledServerSide,
            ON = this._refreshConfig();
          if (!ON.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const VN = ON.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (ce(tN) && !Me(eN) && !VN) return !1;
          const uN = null !== (nN = this._isDisabledServerSide) && void 0 !== nN ? nN : !!eN;
          return !!ON.enabled && !uN
        }
        _captureEvent(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            eN = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let tN = eN || UK(NN);
          MK(tN) && (tN = tN.parentNode || null);
          const ON = this._compileUrlPatterns();
          var VN;
          "$autocapture" === nN && "click" === NN.type && NN instanceof MouseEvent && ON.rageclick && (null === (VN = this.rageclicks) || void 0 === VN ? void 0 : VN.isRageClick(NN.clientX, NN.clientY, NN.timeStamp || (new Date).getTime())) && OH(tN, ON.rageclick) && this._captureEvent(NN, "$rageclick", eN);
          const uN = nN === qr,
            KN = uN ? JO(JO({}, ON), {}, {
              dom_event_allowlist: void 0
            }) : ON;
          if (tN && function(NN, nN, eN, tN, ON, VN) {
              var uN;
              if (!An || VH(NN)) return !1;
              if ((null == eN ? void 0 : eN.url_allowlist) && !vK(eN.url_allowlist, VN)) return !1;
              if ((null == eN ? void 0 : eN.url_ignorelist) && vK(eN.url_ignorelist, VN)) return !1;
              if (null == eN ? void 0 : eN.dom_event_allowlist) {
                const NN = eN.dom_event_allowlist;
                if (NN && !NN.some((NN => nN.type === NN))) return !1
              }
              const {
                parentIsUsefulElement: KN,
                targetElementList: HN
              } = uH(NN, tN);
              if (! function(NN, nN) {
                  const eN = null == nN ? void 0 : nN.element_allowlist;
                  if (be(eN)) return !0;
                  for (const tN of NN)
                    if (eN.some((NN => tN.tagName.toLowerCase() === NN))) return !0;
                  return !1
                }(HN, eN)) return !1;
              if (!xK(HN, null == eN ? void 0 : eN.css_selector_allowlist)) return !1;
              if (xK(HN, null !== (uN = null == eN ? void 0 : eN.css_selector_ignorelist) && void 0 !== uN ? uN : PK)) return !1;
              try {
                const eN = An.getComputedStyle(NN);
                if (eN && "pointer" === eN.getPropertyValue("cursor") && "click" === nN.type) return !0
              } catch (NN) {}
              const FN = NN.tagName.toLowerCase();
              switch (FN) {
                case "html":
                  return !1;
                case "form":
                  return (ON || ["submit"]).indexOf(nN.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (ON || ["change", "click"]).indexOf(nN.type) >= 0;
                default:
                  return KN ? (ON || ["click"]).indexOf(nN.type) >= 0 : (ON || ["click"]).indexOf(nN.type) >= 0 && (QK.indexOf(FN) > -1 || "true" === NN.getAttribute("contenteditable"))
              }
            }(tN, NN, KN, uN, uN ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: ON.getCurrentUrl
              }
            })) {
            var HN;
            const {
              props: eN,
              explicitNoCapture: VN,
              target: uN
            } = function(NN, nN) {
              let {
                e: eN,
                maskAllElementAttributes: tN,
                maskAllText: ON,
                elementAttributeIgnoreList: VN,
                elementsChainAsString: uN,
                disableCaptureUrlHashes: KN
              } = nN;
              var HN, FN;
              if (!yK(NN)) return {
                props: {}
              };
              const fN = [NN],
                rN = new Set([NN]);
              let dN = NN;
              for (; dN.parentNode && !CK(dN, "body") && 1e3 > fN.length;)
                if (DK(dN.parentNode)) {
                  const NN = dN.parentNode.host;
                  if (rN.has(NN)) break;
                  rN.add(NN), fN.push(NN), dN = NN
                } else {
                  if (!yK(dN.parentNode)) break;
                  if (rN.has(dN.parentNode)) break;
                  rN.add(dN.parentNode), fN.push(dN.parentNode), dN = dN.parentNode
                } const LN = "click" === eN.type && "http://www.w3.org/2000/svg" === NN.namespaceURI ? fN.findIndex((NN => CK(NN, "button") || CK(NN, "a"))) : -1;
              LN > 0 && (ON = ON || fN.slice(0, LN + 1).some((NN => !KH(NN) || HH(NN))));
              const BN = [],
                jN = {};
              let TN, hN = !1,
                RN = !1;
              if (lu(fN, (NN => {
                  const nN = KH(NN);
                  if (CK(NN, "a") && !tN && !(null == VN ? void 0 : VN.includes("href"))) {
                    const eN = NN.getAttribute("href");
                    hN = !!(nN && eN && TH(eN)) && (KN ? BO(eN) : eN)
                  }
                  je(IK(NN), "ph-no-capture") && (RN = !0), BN.push(function(NN, nN, eN, tN) {
                    let ON = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const VN = NN.tagName.toLowerCase(),
                      uN = {
                        tag_name: VN
                      };
                    QK.indexOf(VN) > -1 && !eN && (uN.$el_text = "a" === VN.toLowerCase() || "button" === VN.toLowerCase() ? Nd(1024, hH(NN)) : Nd(1024, kK(NN)));
                    const KN = IK(NN);
                    nN || (null == tN ? void 0 : tN.includes("class")) || 0 >= KN.length || (uN.classes = KN.filter((function(NN) {
                      return "" !== NN
                    }))), lu(NN.attributes, (function(eN) {
                      var VN;
                      if ((!HH(NN) || -1 !== ["name", "id", "class", "aria-label"].indexOf(eN.name)) && !(null == tN ? void 0 : tN.includes(eN.name)) && !nN && TH(eN.value) && (!Ge(VN = eN.name) || "_ngcontent" !== VN.substring(0, 10) && "_nghost" !== VN.substring(0, 7))) {
                        let NN = eN.value;
                        "class" === eN.name && (NN = pK(NN).join(" ")), uN["attr__" + eN.name] = Nd(1024, "href" === eN.name && ON ? BO(NN) : NN)
                      }
                    }));
                    let HN = 1,
                      FN = 1,
                      fN = NN;
                    for (; fN = nd(fN);) HN++, fN.tagName === NN.tagName && FN++;
                    return uN.nth_child = HN, uN.nth_of_type = FN, uN
                  }(NN, tN, ON, VN, KN)), lu(function(NN) {
                    if (!KH(NN)) return {};
                    const nN = {};
                    return lu(NN.attributes, (function(NN) {
                      if (NN.name && 0 === NN.name.indexOf("data-ph-capture-attribute")) {
                        const eN = NN.name.replace("data-ph-capture-attribute-", ""),
                          tN = NN.value;
                        eN && tN && TH(tN) && (nN[eN] = tN)
                      }
                    })), nN
                  }(NN), ((NN, nN) => {
                    ({}).hasOwnProperty.call(jN, nN) || (jN[nN] = NN)
                  }))
                })), RN) return {
                props: {},
                explicitNoCapture: RN
              };
              if (LN > 0 && (NN = fN[LN], BN.splice(0, LN)), ON || (BN[0].$el_text = CK(NN, "a") || CK(NN, "button") ? hH(NN) : kK(NN)), hN) {
                var XN, YN;
                BN[0].attr__href = hN;
                const NN = null === (XN = UH(hN)) || void 0 === XN ? void 0 : XN.host,
                  nN = null == An || null === (YN = An.location) || void 0 === YN ? void 0 : YN.host;
                NN && nN && NN !== nN && (TN = hN)
              }
              return {
                props: xu((JN = eN.type, {
                  $event_type: JN,
                  $ce_version: 1
                }), uN ? {} : {
                  $elements: BN
                }, {
                  $elements_chain: (gN = BN, Je(gN) ? function(NN) {
                    return NN.map((NN => {
                      var nN, eN;
                      let tN = "";
                      if (NN.tag_name && (tN += NN.tag_name), NN.attr_class) {
                        NN.attr_class.sort();
                        for (const nN of NN.attr_class) tN += `.${nN.replace(/"/g,"")}`
                      }
                      const ON = JO(JO(JO(JO({}, NN.text ? {
                          text: NN.text
                        } : {}), {}, {
                          "nth-child": null !== (nN = NN.nth_child) && void 0 !== nN ? nN : 0,
                          "nth-of-type": null !== (eN = NN.nth_of_type) && void 0 !== eN ? eN : 0
                        }, NN.href ? {
                          href: NN.href
                        } : {}), NN.attr_id ? {
                          attr_id: NN.attr_id
                        } : {}), NN.attributes),
                        VN = {};
                      return au(ON).sort(((NN, nN) => {
                        let [eN] = NN, [tN] = nN;
                        return function(NN, nN) {
                          return nN > NN ? -1 : NN > nN ? 1 : 0
                        }(eN, tN)
                      })).forEach((NN => {
                        let [nN, eN] = NN;
                        return VN[XH(nN.toString())] = XH(eN.toString())
                      })), tN += ":", tN += au(VN).map((NN => {
                        let [nN, eN] = NN;
                        return `${nN}="${eN}"`
                      })).join(""), tN
                    })).join(";")
                  }(function(NN) {
                    return NN.map((NN => {
                      var nN, eN;
                      const tN = {
                        text: null === (nN = NN.$el_text) || void 0 === nN ? void 0 : nN.slice(0, 400),
                        tag_name: NN.tag_name,
                        href: null === (eN = NN.attr__href) || void 0 === eN ? void 0 : eN.slice(0, 2048),
                        attr_class: YH(NN),
                        attr_id: NN.attr__id,
                        nth_child: NN.nth_child,
                        nth_of_type: NN.nth_of_type,
                        attributes: {}
                      };
                      return au(NN).filter((NN => {
                        let [nN] = NN;
                        return 0 === nN.indexOf("attr__")
                      })).forEach((NN => {
                        let [nN, eN] = NN;
                        return tN.attributes[nN] = eN
                      })), tN
                    }))
                  }(gN)) : "")
                }, (null === (HN = BN[0]) || void 0 === HN ? void 0 : HN.$el_text) ? {
                  $el_text: null === (FN = BN[0]) || void 0 === FN ? void 0 : FN.$el_text
                } : {}, TN && "click" === eN.type ? {
                  $external_click_url: TN
                } : {}, jN),
                target: NN
              };
              var gN, JN
            }(tN, {
              e: NN,
              maskAllElementAttributes: ON.maskAllElementAttributes,
              maskAllText: ON.maskAllText,
              elementAttributeIgnoreList: ON.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: ON.disableCaptureUrlHashes
            });
            if (VN) return !1;
            const KN = this.getElementSelectors(tN, uN);
            if (KN && KN.length > 0 && (eN.$element_selectors = KN), nN === qr) {
              const nN = NN.type || "clipboard";
              if ("paste" !== nN) {
                var FN, fN;
                const NN = null == An || null === (FN = An.getSelection()) || void 0 === FN ? void 0 : FN.toString(),
                  nN = SK(NN);
                if (!nN) return !1;
                eN.$selected_content = nN, eN.$clipboard_text_length = null !== (fN = null == NN ? void 0 : NN.length) && void 0 !== fN ? fN : 0
              }
              eN.$copy_type = nN
            }
            return null === (HN = this._client) || void 0 === HN || HN.capture(nN, eN), !0
          }
        }
        isBrowserSupported() {
          return ie(null == ee ? void 0 : ee.querySelectorAll)
        }
      },
      td = class {
        constructor(NN) {
          this._instance = NN
        }
        refresh(NN) {
          const nN = this._instance.config,
            eN = we(nN.autocapture) ? nN.autocapture : void 0;
          NN.enabled = !!nN.autocapture, NN.rageclick = nN.rageclick, NN.maskAllElementAttributes = nN.mask_all_element_attributes, NN.maskAllText = nN.mask_all_text, NN.disableCaptureUrlHashes = nN.disable_capture_url_hashes, NN.getCurrentUrl = nN.get_current_url, NN.remoteRequestsDisabled = this._instance._shouldDisableFlags(), NN.url_allowlist = null == eN ? void 0 : eN.url_allowlist, NN.url_ignorelist = null == eN ? void 0 : eN.url_ignorelist, NN.dom_event_allowlist = null == eN ? void 0 : eN.dom_event_allowlist, NN.element_allowlist = null == eN ? void 0 : eN.element_allowlist, NN.css_selector_allowlist = null == eN ? void 0 : eN.css_selector_allowlist, NN.css_selector_ignorelist = null == eN ? void 0 : eN.css_selector_ignorelist, NN.element_attribute_ignorelist = null == eN ? void 0 : eN.element_attribute_ignorelist, NN.capture_copied_text = null == eN ? void 0 : eN.capture_copied_text
        }
      };
    const Od = Uu("[ExceptionAutocapture]"),
      Vd = () => {},
      ud = NN => {
        var nN;
        if (ie(NN)) return null !== (nN = NN.__posthog_layer__) && void 0 !== nN ? nN : NN.__rrweb_layer__
      };

    function Kd(NN, nN, eN) {
      try {
        if (!(nN in NN)) return Vd;
        const tN = {
            next: NN[nN]
          },
          ON = eN((function() {
            for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
            return tN.next.apply(this, nN)
          }));
        return ie(ON) && (ON.prototype = ON.prototype || {}, Object.defineProperties(ON, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: tN
          }
        })), NN[nN] = ON, () => {
          if (NN[nN] === ON) return void(NN[nN] = tN.next);
          let eN = NN[nN],
            VN = ud(eN);
          for (; VN;) {
            if (VN.next === ON) return void(VN.next = tN.next);
            eN = VN.next, VN = ud(eN)
          }
        }
      } catch (NN) {
        return Vd
      }
    }
    const Hd = Uu("[TracingHeaders]"),
      Fd = Uu("[Web Vitals]"),
      fd = 9e5,
      rd = ["CLS", "FCP", "INP", "LCP"],
      dd = ["INP", "LCP"],
      Ld = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      Bd = "disabled",
      jd = "lazy_loading",
      Td = Uu("[SessionRecording]"),
      hd = [yn, Cn, Mn, Dn, pn, vn, In, Sn, kn],
      Rd = Uu("[Heatmaps]");

    function Xd(NN) {
      return we(NN) && "clientX" in NN && "clientY" in NN && ye(NN.clientX) && ye(NN.clientY)
    }
    const Yd = Uu("[Product Tours]"),
      gd = NN => {
        var nN;
        return !NN.config.disable_product_tours && !!(null === (nN = NN.persistence) || void 0 === nN ? void 0 : nN.get_property(UN))
      },
      Jd = ["$set_once", "$set"],
      wd = Uu("[SiteApps]"),
      Zd = "Error while initializing PostHog app with config id ",
      bd = (NN, nN) => (null == NN ? void 0 : NN.then) ? NN.then(nN) : nN(NN),
      Gd = "SDK is not enabled or survey functionality is not yet loaded",
      sd = "Disabled. Not loading surveys.";
    var cd = class {
      constructor(NN, nN) {
        this._configSource = NN, this._initialClientState = nN, this.name = Zr, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = NN => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!NN.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), jr.warn("Remote config unavailable. Not loading surveys.");
          const nN = NN.config.surveys;
          if (oe(nN)) return jr.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = Me(nN) ? nN : nN.length > 0, jr.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = NN => {
          this._activeMatchingSurveyCallbacks.slice().forEach((nN => this._notifyActiveMatchingSurveyCallback(nN, NN)))
        }
      }
      setup(NN) {
        if (!this._disposed) return this._initializingClient = NN, bd(NN.kv.initialize(), (() => {
          if (this._initializingClient !== NN || this._disposed) return;
          this._initializingClient = void 0, this._client = NN;
          const nN = NN.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? nN.dispose() : (this._remoteConfigSubscription = nN, this.loadIfEnabled())
        }))
      }
      dispose() {
        var NN, nN, eN, tN, ON;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (NN = this._remoteConfigSubscription) || void 0 === NN || NN.dispose(), this._remoteConfigSubscription = void 0, null === (nN = this._surveyEventReceiver) || void 0 === nN || nN.dispose(), this._surveyEventReceiver = null, null === (eN = this._surveyManager) || void 0 === eN || null === (tN = eN.dispose) || void 0 === tN || tN.call(eN), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((NN => {
          NN.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (ON = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === ON || ON.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((NN => clearTimeout(NN))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var NN, nN;
        null === (NN = this._surveyManager) || void 0 === NN || null === (nN = NN.clearInMemoryInProgressSurveyState) || void 0 === nN || nN.call(NN);
        try {
          var eN;
          null === (eN = this._surveyEventReceiver) || void 0 === eN || eN.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const NN = [];
          for (let nN = 0; nN < localStorage.length; nN++) {
            const eN = localStorage.key(nN);
            ((null == eN ? void 0 : eN.startsWith("seenSurvey_")) || (null == eN ? void 0 : eN.startsWith("inProgressSurvey_"))) && NN.push(eN)
          }
          NN.forEach((NN => localStorage.removeItem(NN)))
        } catch (NN) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const NN = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void jr.info("Already initializing surveys, skipping...");
        if (NN.disableSurveys) return void jr.info(sd);
        if (NN.cookielessMode && this._configSource.isOptedOut()) return void jr.info("Not loading surveys in cookieless mode without consent.");
        const nN = this._configSource.getExtensions();
        if (!nN) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (be(this._isSurveysEnabled) && !NN.advancedEnableSurveys) return;
        const eN = this._isSurveysEnabled || NN.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const NN = nN.generateSurveys;
          if (NN) return this._completeSurveyInitialization(NN, eN), void(this._isInitializingSurveys = !1);
          const tN = nN.loadExternalDependency;
          if (!tN) return this._handleSurveyLoadError(Qn), void(this._isInitializingSurveys = !1);
          tN((NN => {
            try {
              if (this._disposed) return;
              const nN = this._configSource.getExtensions();
              NN || !(null == nN ? void 0 : nN.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", NN) : this._completeSurveyInitialization(nN.generateSurveys, eN)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (NN) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", NN), NN
        }
      }
      _completeSurveyInitialization(NN, nN) {
        var eN, tN;
        if (this._disposed) return;
        this._surveyManager = NN(nN), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const ON = null === (eN = null !== (tN = this._client) && void 0 !== tN ? tN : this._initialClientState) || void 0 === eN ? void 0 : eN.kv.get(un);
        ON && this._registerEventOrActionBasedSurveys(ON), jr.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(NN, nN) {
        this._surveyInitializationFailed = !0, jr.error(NN, nN), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: NN
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: NN
        })
      }
      onSurveysLoaded(NN) {
        return this._surveyCallbacks.push(NN), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((nN => nN !== NN))
        }
      }
      getSurveys(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var eN;
        const tN = null !== (eN = this._client) && void 0 !== eN ? eN : this._initialClientState;
        if (!tN || this._disposed) return;
        if (this._config.disableSurveys) return jr.info(sd), NN([]);
        const ON = tN.kv.get(un);
        if (ON && !nN) return NN(ON, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((nN => {
          let {
            surveys: eN,
            context: tN
          } = nN;
          this._disposed || NN(eN, tN)
        })).catch((NN => jr.error("Error in survey callback", NN)));
        const VN = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: tN.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((NN => {
          try {
            return this._handleSurveyResponse(tN, NN)
          } catch (NN) {
            return jr.error("Error processing surveys response", NN), this._handleSurveyResponse(tN, {
              statusCode: 0,
              error: NN
            })
          }
        }), (NN => this._handleSurveyResponse(tN, {
          statusCode: 0,
          error: NN
        })));
        this._getSurveysInFlightPromise = VN;
        const uN = () => {
          this._getSurveysInFlightPromise === VN && (this._getSurveysInFlightPromise = null)
        };
        VN.then((nN => {
          uN(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(nN.context), NN(nN.surveys, nN.context))
        }), uN).catch((NN => jr.error("Error in survey callback", NN)))
      }
      _sendSurveysRequest(NN, nN) {
        const eN = this._client;
        return eN ? eN.sendRequest(NN, nN) : new Promise((NN => NN({
          statusCode: 0,
          error: new Error(Gd)
        })))
      }
      _handleSurveyResponse(NN, nN) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: Gd
          }
        };
        const eN = nN.statusCode;
        if (200 !== eN || !nN.json) {
          const NN = `Surveys API could not be loaded, status: ${eN}`;
          return 0 !== eN ? jr.error(NN) : nN.error || jr.warn(NN), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: NN
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const tN = nN.json.surveys || [];
        return NN.kv.set({
          [un]: tN,
          [Kn]: Date.now()
        }), this._registerEventOrActionBasedSurveys(tN), {
          surveys: tN,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(NN) {
        var nN;
        const eN = NN.filter((NN => function(NN) {
          return !(!NN.start_date || NN.end_date)
        }(NN) && (Or(NN) || function(NN) {
          var nN;
          return !!(null === (nN = NN.conditions) || void 0 === nN || null === (nN = nN.actions) || void 0 === nN || null === (nN = nN.values) || void 0 === nN ? void 0 : nN.length)
        }(NN))));
        null === (nN = this._surveyEventReceiver) || void 0 === nN || nN.replace(eN)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var NN, nN;
        const eN = null === (NN = null !== (nN = this._client) && void 0 !== nN ? nN : this._initialClientState) || void 0 === NN ? void 0 : NN.kv.get(Kn);
        return ye(eN) && Date.now() - eN > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return ye(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(NN, nN) {
        var eN;
        const tN = {
          id: NN,
          current_iteration: null !== (eN = null == nN ? void 0 : nN.iteration) && void 0 !== eN ? eN : null
        };
        Tr(tN);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (NN) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(NN) {
        for (const nN of this._surveyCallbacks) try {
          if (!NN.isLoaded) return nN([], NN);
          this.getSurveys(nN)
        } catch (NN) {
          jr.error("Error in survey callback", NN)
        }
      }
      getActiveMatchingSurveys(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!oe(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(NN, nN);
        jr.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(NN) {
        var nN, eN;
        if (this._disposed) return () => {};
        const tN = {
          callback: NN,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(tN), this._startActiveMatchingSurveyConditions();
        const ON = null === (nN = null !== (eN = this._client) && void 0 !== eN ? eN : this._initialClientState) || void 0 === nN ? void 0 : nN.kv.get(un);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !ON && !oe(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(tN, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(tN), () => {
          var NN;
          tN.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((NN => NN !== tN)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (NN = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === NN || NN.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var NN, nN, eN;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (NN = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== NN || (this._activeMatchingSurveyConditionsUnsubscribe = null === (nN = (eN = this._configSource).onMatchingConditionsChanged) || void 0 === nN ? void 0 : nN.call(eN, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(NN, nN) {
        if (this._disposed || !NN.active) return;
        const eN = ++NN.revision,
          tN = tN => {
            if (!this._disposed && NN.active && eN === NN.revision) try {
              const eN = null != nN ? nN : {
                  isLoaded: !0
                },
                ON = JSON.stringify([tN, eN]);
              if (ON === NN.lastResult) return;
              NN.lastResult = ON, NN.callback(tN, eN)
            } catch (NN) {
              jr.error("Error in active matching surveys callback", NN)
            }
          };
        try {
          nN && !nN.isLoaded ? tN([]) : this.getActiveMatchingSurveys(tN)
        } catch (NN) {
          jr.error("Error in active matching surveys callback", NN)
        }
      }
      _getSurveyById(NN) {
        let nN = null;
        return this.getSurveys((eN => {
          var tN;
          nN = null !== (tN = eN.find((nN => nN.id === NN))) && void 0 !== tN ? tN : null
        })), nN
      }
      _checkSurveyEligibility(NN) {
        if (oe(this._surveyManager)) return {
          eligible: !1,
          reason: Gd
        };
        const nN = "string" == typeof NN ? this._getSurveyById(NN) : NN;
        return nN ? this._surveyManager.checkSurveyEligibility(nN) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(NN) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (oe(this._surveyManager)) return {
          eligible: !1,
          reason: Gd
        };
        const nN = "string" == typeof NN ? this._getSurveyById(NN) : NN;
        return nN ? this._surveyManager.checkSurveyRenderability(nN) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(NN) {
        if (oe(this._surveyManager)) return jr.warn("init was not called"), {
          visible: !1,
          disabledReason: Gd
        };
        const nN = this._checkSurveyRenderability(NN);
        return {
          visible: nN.eligible,
          disabledReason: nN.reason
        }
      }
      canRenderSurveyAsync(NN, nN) {
        return oe(this._surveyManager) ? (jr.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: Gd
        })) : new Promise((eN => {
          this.getSurveys((nN => {
            var tN;
            const ON = null !== (tN = nN.find((nN => nN.id === NN))) && void 0 !== tN ? tN : null;
            if (ON) {
              const NN = this._checkSurveyRenderability(ON);
              eN({
                visible: NN.eligible,
                disabledReason: NN.reason
              })
            } else eN({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), nN)
        }))
      }
      renderSurvey(NN, nN, eN) {
        var tN;
        if (!this._configSource.isCapturing()) return;
        if (oe(this._surveyManager)) return void jr.warn("init was not called");
        const ON = "string" == typeof NN ? this._getSurveyById(NN) : NN;
        if (!(null == ON ? void 0 : ON.id)) return void jr.warn("Survey not found");
        if (!hr.includes(ON.type)) return void jr.warn(`Surveys of type ${ON.type} cannot be rendered in the app`);
        const VN = null == ee ? void 0 : ee.querySelector(nN);
        if (VN) {
          if (null === (tN = ON.appearance) || void 0 === tN ? void 0 : tN.surveyPopupDelaySeconds) {
            jr.info(`Rendering survey ${ON.id} with delay of ${ON.appearance.surveyPopupDelaySeconds} seconds`);
            const NN = setTimeout((() => {
              var nN, tN;
              this._renderTimeouts.delete(NN), !this._disposed && this._configSource.isCapturing() && (jr.info(`Rendering survey ${ON.id} with delay of ${null===(nN=ON.appearance)||void 0===nN?void 0:nN.surveyPopupDelaySeconds} seconds`), null === (tN = this._surveyManager) || void 0 === tN || tN.renderSurvey(ON, VN, eN), jr.info(`Survey ${ON.id} rendered`))
            }), 1e3 * ON.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(NN)
          }
          this._surveyManager.renderSurvey(ON, VN, eN)
        } else jr.warn("Survey element not found")
      }
      displaySurvey(NN, nN) {
        var eN;
        if (!this._configSource.isCapturing()) return;
        if (oe(this._surveyManager)) return void jr.warn("init was not called");
        const tN = this._getSurveyById(NN);
        if (!tN) return void jr.warn("Survey not found");
        let ON = tN;
        if ((null === (eN = tN.appearance) || void 0 === eN ? void 0 : eN.surveyPopupDelaySeconds) && nN.ignoreDelay && (ON = JO(JO({}, tN), {}, {
            appearance: JO(JO({}, tN.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), nN.displayType !== yF && nN.initialResponses && jr.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === nN.ignoreConditions) {
          const NN = this._checkSurveyEligibility(tN);
          if (!NN.eligible) return void jr.warn("Survey is not eligible to be displayed: ", NN.reason)
        }
        nN.displayType !== CF ? this._surveyManager.handlePopoverSurvey(ON, nN) : this.renderSurvey(ON, nN.selector, nN.properties)
      }
      cancelPendingSurvey(NN) {
        oe(this._surveyManager) ? jr.warn("init was not called") : this._surveyManager.cancelSurvey(NN)
      }
      handlePageUnload() {
        var NN, nN;
        null === (NN = this._surveyManager) || void 0 === NN || null === (nN = NN.handlePageUnload) || void 0 === nN || nN.call(NN)
      }
    };

    function od(NN, nN, eN) {
      if (oe(NN)) return !1;
      switch (eN) {
        case "exact":
          return NN === nN;
        case "contains": {
          const eN = nN.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(eN, "i").test(NN)
        }
        case "regex":
          try {
            return new RegExp(nN).test(NN)
          } catch (NN) {
            return !1
          }
        default:
          return !1
      }
    }
    var yd = class {
        constructor(NN) {
          this._instance = NN, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new zf, this._checkStep = (NN, nN) => this._checkStepEvent(NN, nN) && this._checkStepUrl(NN, nN) && this._checkStepElement(NN, nN) && this._checkStepProperties(NN, nN), this._checkStepEvent = (NN, nN) => !(null == nN ? void 0 : nN.event) || (null == NN ? void 0 : NN.event) === (null == nN ? void 0 : nN.event)
        }
        init() {
          var NN, nN;
          be(null === (NN = this._instance) || void 0 === NN ? void 0 : NN._addCaptureHook) || (this._captureHookUnsubscribe = null === (nN = this._instance) || void 0 === nN ? void 0 : nN._addCaptureHook(((NN, nN) => {
            this.on(NN, nN)
          })))
        }
        dispose() {
          var NN, nN;
          null === (NN = this._captureHookUnsubscribe) || void 0 === NN || NN.call(this), this._captureHookUnsubscribe = void 0, null === (nN = this._instance) || void 0 === nN || null === (nN = nN.autocapture) || void 0 === nN || nN.setElementSelectors(new Set, this), this._debugEventEmitter = new zf
        }
        register(NN) {
          var nN, eN;
          if (!be(null === (nN = this._instance) || void 0 === nN ? void 0 : nN._addCaptureHook) && (NN.forEach((NN => {
              var nN;
              this._actionRegistry.add(NN), null === (nN = NN.steps) || void 0 === nN || nN.forEach((NN => {
                this._actionEvents.add((null == NN ? void 0 : NN.event) || "")
              }))
            })), null === (eN = this._instance) || void 0 === eN ? void 0 : eN.autocapture)) {
            const NN = new Set;
            this._actionRegistry.forEach((nN => {
              var eN;
              null === (eN = nN.steps) || void 0 === eN || eN.forEach((nN => {
                (null == nN ? void 0 : nN.selector) && NN.add(nN.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(NN, this)
          }
        }
        replace(NN) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(NN)
        }
        on(NN, nN) {
          null != nN && 0 != NN.length && (this._actionEvents.has(NN) || this._actionEvents.has(nN.event)) && this._actionRegistry.forEach((NN => {
            this._checkAction(nN, NN) && this._debugEventEmitter.emit("actionCaptured", NN.name)
          }))
        }
        _addActionHook(NN) {
          this.onAction("actionCaptured", (nN => NN(nN)))
        }
        _checkAction(NN, nN) {
          if (null == (null == nN ? void 0 : nN.steps)) return !1;
          for (const eN of nN.steps)
            if (this._checkStep(NN, eN)) return !0;
          return !1
        }
        onAction(NN, nN) {
          return this._debugEventEmitter.on(NN, nN)
        }
        _checkStepUrl(NN, nN) {
          if (null == nN ? void 0 : nN.url) {
            var eN;
            const tN = null == NN || null === (eN = NN.properties) || void 0 === eN ? void 0 : eN.$current_url;
            if (!tN || "string" != typeof tN) return !1;
            if (!od(tN, nN.url, nN.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(NN, nN) {
          return !!this._checkStepHref(NN, nN) && !!this._checkStepText(NN, nN) && !!this._checkStepSelector(NN, nN)
        }
        _checkStepHref(NN, nN) {
          var eN;
          if (!(null == nN ? void 0 : nN.href)) return !0;
          const tN = this._getElementsList(NN);
          if (tN.length > 0) return tN.some((NN => od(NN.href, nN.href, nN.href_matching || "exact")));
          const ON = (null == NN || null === (eN = NN.properties) || void 0 === eN ? void 0 : eN.$elements_chain) || "";
          return !!ON && od(function(NN) {
            const nN = NN.match(/(?::|")href="(.*?)"/);
            return nN ? nN[1] : ""
          }(ON), nN.href, nN.href_matching || "exact")
        }
        _checkStepText(NN, nN) {
          var eN;
          if (!(null == nN ? void 0 : nN.text)) return !0;
          const tN = this._getElementsList(NN);
          if (tN.length > 0) return tN.some((NN => od(NN.text, nN.text, nN.text_matching || "exact") || od(NN.$el_text, nN.text, nN.text_matching || "exact")));
          const ON = (null == NN || null === (eN = NN.properties) || void 0 === eN ? void 0 : eN.$elements_chain) || "";
          return !!ON && (VN = function(NN) {
            const nN = [],
              eN = /(?::|")text="(.*?)"/g;
            let tN;
            for (; !oe(tN = eN.exec(NN));) nN.includes(tN[1]) || nN.push(tN[1]);
            return nN
          }(ON), uN = nN.text, KN = nN.text_matching || "exact", VN.some((NN => od(NN, uN, KN))));
          var VN, uN, KN
        }
        _checkStepSelector(NN, nN) {
          var eN, tN;
          if (!(null == nN ? void 0 : nN.selector)) return !0;
          const ON = null == NN || null === (eN = NN.properties) || void 0 === eN ? void 0 : eN.$element_selectors;
          if (null == ON ? void 0 : ON.includes(nN.selector)) return !0;
          const VN = (null == NN || null === (tN = NN.properties) || void 0 === tN ? void 0 : tN.$elements_chain) || "";
          if (nN.selector_regex && VN) try {
            return new RegExp(nN.selector_regex).test(VN)
          } catch (NN) {
            return !1
          }
          return !1
        }
        _getElementsList(NN) {
          var nN;
          return null == (null == NN || null === (nN = NN.properties) || void 0 === nN ? void 0 : nN.$elements) ? [] : null == NN ? void 0 : NN.properties.$elements
        }
        _checkStepProperties(NN, nN) {
          return !(null == nN ? void 0 : nN.properties) || 0 === nN.properties.length || Hr(nN.properties.reduce(((NN, nN) => {
            const eN = Je(nN.value) ? nN.value.map(String) : null != nN.value ? [String(nN.value)] : [];
            return NN[nN.key] = {
              values: eN,
              operator: nN.operator || "exact"
            }, NN
          }), {}), null == NN ? void 0 : NN.properties)
        }
      },
      Cd = class {
        constructor(NN, nN) {
          var eN, tN;
          this._pendingActivatedItems = [], this._instance = NN, this._onActivationChanged = nN, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (eN = this._instance) || void 0 === eN || null === (tN = eN.onSessionId) || void 0 === tN ? void 0 : tN.call(eN, (NN => this._onSessionIdChanged(NN)))
        }
        _shouldPersistArmedActivation(NN) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(NN) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(NN, nN) {
          return !!NN && Hr(NN.propertyFilters, null == nN ? void 0 : nN.properties)
        }
        _buildEventToItemMap(NN, nN) {
          const eN = new Map;
          return NN.forEach((NN => {
            var tN;
            null === (tN = NN.conditions) || void 0 === tN || null === (tN = tN[nN]) || void 0 === tN || null === (tN = tN.values) || void 0 === tN || tN.forEach((nN => {
              if (null == nN ? void 0 : nN.name) {
                const tN = eN.get(nN.name) || [];
                tN.push(NN.id), eN.set(nN.name, tN)
              }
            }))
          })), eN
        }
        _getMatchingItems(NN, nN, eN) {
          const tN = (eN === YF ? this._eventToItems : this._cancelEventToItems).get(NN);
          let ON = [];
          return this._getItems((NN => {
            ON = NN.filter((NN => null == tN ? void 0 : tN.includes(NN.id)))
          })), ON.filter((tN => {
            var ON;
            const VN = null === (ON = tN.conditions) || void 0 === ON || null === (ON = ON[eN]) || void 0 === ON || null === (ON = ON.values) || void 0 === ON ? void 0 : ON.find((nN => nN.name === NN));
            return this._doesEventMatchFilter(VN, nN)
          }))
        }
        register(NN) {
          this._register(NN, !1)
        }
        replace(NN) {
          this._register(NN, !0)
        }
        _register(NN, nN) {
          var eN;
          be(null === (eN = this._instance) || void 0 === eN ? void 0 : eN._addCaptureHook) || (this._setupEventBasedItems(NN, nN), this._setupActionBasedItems(NN, nN))
        }
        _setupActionBasedItems(NN, nN) {
          const eN = NN.filter((NN => {
            var nN;
            return null === (nN = NN.conditions) || void 0 === nN || null === (nN = nN.actions) || void 0 === nN || null === (nN = nN.values) || void 0 === nN ? void 0 : nN.length
          }));
          var tN;
          if (nN && this._actionToItems.clear(), 0 === eN.length) return void(nN && (null === (tN = this._actionMatcher) || void 0 === tN || tN.replace([])));
          this._actionMatcher || (this._actionMatcher = new yd(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((NN => this.onAction(NN))));
          const ON = [];
          eN.forEach((NN => {
            var nN;
            null === (nN = NN.conditions) || void 0 === nN || null === (nN = nN.actions) || void 0 === nN || nN.values.forEach((nN => {
              if (ON.push(nN), nN.name) {
                var eN;
                const tN = null !== (eN = this._actionToItems.get(nN.name)) && void 0 !== eN ? eN : [];
                tN.includes(NN.id) || tN.push(NN.id), this._actionToItems.set(nN.name, tN)
              }
            }))
          })), nN ? this._actionMatcher.replace(ON) : this._actionMatcher.register(ON)
        }
        _mergeItemMaps(NN, nN) {
          nN.forEach(((nN, eN) => {
            var tN;
            const ON = null !== (tN = NN.get(eN)) && void 0 !== tN ? tN : [];
            nN.forEach((NN => {
              ON.includes(NN) || ON.push(NN)
            })), NN.set(eN, ON)
          }))
        }
        _setupEventBasedItems(NN, nN) {
          var eN, tN;
          const ON = NN.filter((NN => {
              var nN, eN;
              return (null === (nN = NN.conditions) || void 0 === nN ? void 0 : nN.events) && (null === (eN = NN.conditions) || void 0 === eN || null === (eN = eN.events) || void 0 === eN || null === (eN = eN.values) || void 0 === eN ? void 0 : eN.length) > 0
            })),
            VN = NN.filter((NN => {
              var nN, eN;
              return (null === (nN = NN.conditions) || void 0 === nN ? void 0 : nN.cancelEvents) && (null === (eN = NN.conditions) || void 0 === eN || null === (eN = eN.cancelEvents) || void 0 === eN || null === (eN = eN.values) || void 0 === eN ? void 0 : eN.length) > 0
            })),
            uN = this._buildEventToItemMap(NN, YF),
            KN = this._buildEventToItemMap(NN, gF);
          nN ? (this._eventToItems = uN, this._cancelEventToItems = KN) : (this._mergeItemMaps(this._eventToItems, uN), this._mergeItemMaps(this._cancelEventToItems, KN)), (0 !== ON.length || 0 !== VN.length || NN.some((NN => {
            var nN;
            return null === (nN = NN.conditions) || void 0 === nN || null === (nN = nN.actions) || void 0 === nN || null === (nN = nN.values) || void 0 === nN ? void 0 : nN.length
          }))) && (null !== (eN = this._captureHookUnsubscribe) && void 0 !== eN || (this._captureHookUnsubscribe = null === (tN = this._instance) || void 0 === tN ? void 0 : tN._addCaptureHook(((NN, nN) => {
            this.onEvent(NN, nN)
          }))))
        }
        onEvent(NN, nN) {
          var eN, tN;
          const ON = this._getLogger(),
            VN = (null == nN || null === (eN = nN.properties) || void 0 === eN ? void 0 : eN.$survey_id) || (null == nN || null === (tN = nN.properties) || void 0 === tN ? void 0 : tN.$product_tour_id);
          if (VN && this.getActivatedIds().includes(VN)) {
            const eN = this._activationOutcome(NN, VN, nN);
            if ("consume" === eN) return ON.info("event consumed activated item, removing it", {
              event: NN,
              itemId: VN
            }), void this._deactivateItems([VN]);
            if ("persist" === eN) return ON.info("shown item promoted to persisted activation", {
              event: NN,
              itemId: VN
            }), this._persistActivation(VN), void this._clearActivationTimestamps([VN])
          }
          if (this._cancelEventToItems.has(NN)) {
            const eN = this._getMatchingItems(NN, nN, gF);
            eN.length > 0 && (ON.info("cancel event matched, cancelling items", {
              event: NN,
              itemsToCancel: eN.map((NN => NN.id))
            }), this._deactivateItems(eN.map((NN => NN.id))), eN.forEach((NN => this._cancelPendingItem(NN.id))))
          }
          if (!this._eventToItems.has(NN)) return;
          ON.info("event name matched", {
            event: NN,
            eventPayload: nN,
            items: this._eventToItems.get(NN)
          });
          const uN = this._getMatchingItems(NN, nN, YF);
          this._activateItems(uN.map((NN => NN.id)))
        }
        onAction(NN) {
          this._actionToItems.has(NN) && this._activateItems(this._actionToItems.get(NN) || [])
        }
        _activateItems(NN) {
          var nN, eN;
          if (0 === NN.length) return;
          const tN = !!(null === (nN = this._instance) || void 0 === nN || null === (eN = nN.get_session_id) || void 0 === eN ? void 0 : eN.call(nN)),
            ON = [];
          for (const VN of NN) tN && this._shouldPersistArmedActivation(VN) ? this._persistActivation(VN) && this._recordActivationTimestamp(VN) : ON.push(VN);
          ON.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...ON])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(NN) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((nN => nN !== NN));
          const nN = this._getPersistedActivatedIds();
          return !nN.includes(NN) && (this._setActivatedItems([...nN, NN]), this._stampActivationSession(), !0)
        }
        _deactivateItems(NN) {
          const nN = new Set(NN);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((NN => !nN.has(NN)));
          const eN = this._getRawPersistedActivatedIds(),
            tN = eN.filter((NN => !nN.has(NN)));
          tN.length !== eN.length && (this._setActivatedItems(tN), 0 === tN.length && this._clearActivationSession()), this._clearActivationTimestamps(NN), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var NN;
            null === (NN = this._onActivationChanged) || void 0 === NN || NN.call(this)
          } catch (NN) {
            this._getLogger().error("Error while handling activated items change", NN)
          }
        }
        _getRawActivationTimestamps() {
          var NN;
          const nN = this._getActivationTimestampsKey();
          if (!nN) return {};
          const eN = null === (NN = this._instance) || void 0 === NN || null === (NN = NN.persistence) || void 0 === NN ? void 0 : NN.props[nN];
          return eN && "object" == typeof eN ? eN : {}
        }
        _recordActivationTimestamp(NN) {
          if (!this._getActivationTimestampsKey()) return;
          const nN = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(JO(JO({}, nN), {}, {
            [NN]: Date.now()
          }))
        }
        _clearActivationTimestamps(NN) {
          if (!this._getActivationTimestampsKey()) return;
          const nN = this._getRawActivationTimestamps(),
            eN = {};
          let tN = !1;
          for (const [ON, VN] of Object.entries(nN)) NN.includes(ON) ? tN = !0 : eN[ON] = VN;
          tN && (Ze(eN) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(eN))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(NN) {
          if (!this._getPersistedActivatedIds().includes(NN)) return;
          const nN = this._getRawActivationTimestamps()[NN];
          return ye(nN) ? nN : void 0
        }
        _getRawPersistedActivatedIds() {
          var NN;
          const nN = this._getActivatedKey();
          return (null === (NN = this._instance) || void 0 === NN || null === (NN = NN.persistence) || void 0 === NN ? void 0 : NN.props[nN]) || []
        }
        _getPersistedActivatedIds() {
          var NN, nN, eN;
          const tN = this._getRawPersistedActivatedIds();
          if (0 === tN.length) return [];
          const ON = null === (NN = this._instance) || void 0 === NN || null === (NN = NN.persistence) || void 0 === NN ? void 0 : NN.props[this._getActivatedSessionKey()],
            VN = null === (nN = this._instance) || void 0 === nN || null === (eN = nN.get_session_id) || void 0 === eN ? void 0 : eN.call(nN);
          return VN && ON === VN ? tN : []
        }
        _stampActivationSession() {
          var NN, nN;
          const eN = null === (NN = this._instance) || void 0 === NN || null === (nN = NN.get_session_id) || void 0 === nN ? void 0 : nN.call(NN);
          eN && this._setActivatedSession(eN)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(NN) {
          var nN;
          const eN = null === (nN = this._instance) || void 0 === nN || null === (nN = nN.persistence) || void 0 === nN ? void 0 : nN.props[this._getActivatedSessionKey()];
          if (eN && eN !== NN) {
            const NN = this._getRawPersistedActivatedIds(),
              nN = this._getRawActivationTimestamps();
            NN.length > 0 && (this._setActivatedItems([]), NN.filter((NN => ye(nN[NN]))).forEach((NN => this._cancelPendingItem(NN)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), NN.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((NN => !this._isItemPermanentlyIneligible(NN)))
        }
        dispose() {
          var NN, nN, eN;
          null === (NN = this._sessionIdUnsubscribe) || void 0 === NN || NN.call(this), this._sessionIdUnsubscribe = void 0, null === (nN = this._captureHookUnsubscribe) || void 0 === nN || nN.call(this), this._captureHookUnsubscribe = void 0, null === (eN = this._actionMatcher) || void 0 === eN || eN.dispose(), this._actionMatcher = void 0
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
      Md = class extends Cd {
        constructor(NN, nN) {
          super(NN, nN)
        }
        _getActivatedKey() {
          return Hn
        }
        _getActivatedSessionKey() {
          return Fn
        }
        _getActivationTimestampsKey() {
          return fn
        }
        _writeActivationTimestamps(NN) {
          var nN;
          null === (nN = this._instance) || void 0 === nN || null === (nN = nN.persistence) || void 0 === nN || nN.register({
            $surveys_activated_timestamps: NN
          })
        }
        _clearActivationTimestampsStore() {
          var NN;
          null === (NN = this._instance) || void 0 === NN || null === (NN = NN.persistence) || void 0 === NN || NN.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(NN) {
          var nN;
          let eN;
          this._getItems((nN => {
            eN = nN.find((nN => nN.id === NN))
          }));
          const tN = null == eN || null === (nN = eN.appearance) || void 0 === nN ? void 0 : nN.surveyPopupDelaySeconds;
          return ye(tN) && tN > 0
        }
        _getShownEventName() {
          return ZF
        }
        _getItems(NN) {
          var nN;
          null === (nN = this._instance) || void 0 === nN || nN.getSurveys(NN)
        }
        _cancelPendingItem(NN) {
          var nN;
          null === (nN = this._instance) || void 0 === nN || nN.cancelPendingSurvey(NN)
        }
        _getLogger() {
          return jr
        }
        _setActivatedItems(NN) {
          var nN;
          null === (nN = this._instance) || void 0 === nN || null === (nN = nN.persistence) || void 0 === nN || nN.register({
            $surveys_activated: NN
          })
        }
        _setActivatedSession(NN) {
          var nN;
          null === (nN = this._instance) || void 0 === nN || null === (nN = nN.persistence) || void 0 === nN || nN.register({
            $surveys_activated_session: NN
          })
        }
        _clearActivatedSession() {
          var NN;
          null === (NN = this._instance) || void 0 === NN || null === (NN = NN.persistence) || void 0 === NN || NN.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(NN, nN, eN) {
          var tN;
          if (NN === GF && !1 === (null == eN || null === (tN = eN.properties) || void 0 === tN ? void 0 : tN.$survey_completed)) return "ignore";
          let ON;
          return this._getItems((NN => {
            ON = NN.find((NN => NN.id === nN))
          })), !ON || function(NN) {
            var nN;
            return Or(NN) && !!(null === (nN = NN.conditions) || void 0 === nN || null === (nN = nN.events) || void 0 === nN ? void 0 : nN.repeatedActivation) || "always" === NN.schedule
          }(ON) ? NN === ZF ? "consume" : "ignore" : NN === ZF ? "persist" : NN === bF || NN === GF ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      Dd = class {
        constructor(NN) {
          this._instance = NN
        }
        initialize() {}
        get(NN) {
          if ("string" == typeof NN) return this._instance.get_property(NN);
          const nN = {};
          for (const eN of NN) {
            const NN = this._instance.get_property(eN);
            be(NN) || (nN[eN] = NN)
          }
          return nN
        }
        set(NN, nN) {
          this._instance.register("string" == typeof NN ? {
            [NN]: nN
          } : NN)
        }
        remove(NN) {
          "string" != typeof NN ? NN.forEach((NN => this._instance.unregister(NN))) : this._instance.unregister(NN)
        }
      },
      pd = class {
        constructor(NN) {
          this._instance = NN
        }
        get() {
          const NN = this._instance.config;
          return {
            disableSurveys: NN.disable_surveys,
            cookielessMode: !!NN.cookieless_mode,
            advancedEnableSurveys: NN.advanced_enable_surveys,
            requestTimeoutMs: NN.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const NN = null == fe ? void 0 : fe.__PosthogExtensions__;
          if (!NN) return;
          const {
            generateSurveys: nN,
            loadExternalDependency: eN
          } = NN;
          return {
            generateSurveys: nN ? NN => nN(this._instance, NN) : void 0,
            loadExternalDependency: eN ? NN => eN(this._instance, "surveys", NN) : void 0
          }
        }
        createEventReceiver(NN) {
          return new Md(this._instance, NN)
        }
        onMatchingConditionsChanged(NN) {
          const nN = this._instance._addCaptureHook((nN => {
              "$pageview" !== nN && nN !== ZF && nN !== bF && nN !== GF || NN()
            })),
            eN = () => NN();
          qu(An, "PHSurveyShown", eN);
          let tN = !1;
          const ON = this._instance.onFeatureFlags((() => {
            tN && NN()
          }));
          return tN = !0, () => {
            tN = !1, nN(), ON(), null == An || An.removeEventListener("PHSurveyShown", eN)
          }
        }
      };
    const vd = (null == An ? void 0 : An.location) ? xH(An.location.hash, "__posthog") || xH(location.hash, "state") : null,
      Id = "_postHogToolbarParams",
      Sd = Uu("[Toolbar]"),
      kd = Uu("[FeatureFlags]"),
      Ud = Uu("[FeatureFlags]", {
        debugEnabled: !0
      }),
      Qd = "\" failed. Feature flags didn't load in time.",
      ld = [502, 504],
      xd = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      Pd = "connection_error",
      Ed = NN => {
        const nN = {};
        for (let eN = 0; NN.length > eN; eN++) nN[NN[eN]] = !0;
        return nN
      },
      md = NN => {
        const nN = {};
        for (const [eN, tN] of au(NN || {})) tN && (nN[eN] = tN);
        return nN
      };
    var Wd = class {
      constructor(NN) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = kd, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const NN = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, NN && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var NN, nN;
          const eN = this._refreshIntervalMs,
            tN = null !== (NN = this._dueRefreshIntervalMs) && void 0 !== NN ? NN : eN;
          be(eN) || be(tN) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (nN = this._lastRefreshAt) && void 0 !== nN ? nN : 0) < tN || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? eN : Math.min(2 * tN, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var NN;
          "visible" === (null === (NN = this._document) || void 0 === NN ? void 0 : NN.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = NN
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(NN) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (NN) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = NN, this._logger = NN.logger.createLogger("[FeatureFlags]"), bd(NN.kv.initialize(), (() => {
          this._initializingClient === NN && (this._initializingClient = void 0, this._client = NN, this._finishSetup(NN))
        }))
      }
      _finishSetup(NN) {
        var nN;
        if (this._client === NN) return this._window && qu(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = NN.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (nN = this._crossTabPersistence) || void 0 === nN ? void 0 : nN.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var NN;
        const nN = this._config.refreshIntervalMs,
          eN = !this._config.remoteRequestsDisabled && this._document && !be(nN) && nN > 0 ? nN : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = eN), eN !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), be(eN) || (this._refreshIntervalMs = eN, this._dueRefreshIntervalMs = eN, this._scheduleNextRefresh(), (null === (NN = this._document) || void 0 === NN ? void 0 : NN.addEventListener) && (qu(this._document, gN, this._onVisibilityChange), Qu(xd, (NN => {
          qu(this._document, NN, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        be(this._refreshIntervalMs) || (be(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var NN, nN;
        be(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (NN = this._document) || void 0 === NN || null === (nN = NN.removeEventListener) || void 0 === nN || nN.call(NN, "visibilitychange", this._onVisibilityChange), Qu(xd, (NN => {
          var nN, eN;
          null === (nN = this._document) || void 0 === nN || null === (eN = nN.removeEventListener) || void 0 === eN || eN.call(nN, NN, this._onUserInteraction, {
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
        var NN, nN, eN;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "HV"), this._settleReloads(this._activeReloads, "HV"), this._client && (this._clearDebouncer(), null === (NN = this._dynamicProperties) || void 0 === NN || NN.dispose(), this._dynamicProperties = void 0, null === (nN = this._crossTabPersistenceUnsubscribe) || void 0 === nN || nN.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (eN = this._window) || void 0 === eN || eN.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(NN) {
        var nN;
        return this._bootstrapState && NN in this._bootstrapState ? this._bootstrapState[NN] : null === (nN = this._client) || void 0 === nN ? void 0 : nN.kv.get(NN)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var NN;
        return !be(null === (NN = this._client) || void 0 === NN ? void 0 : NN.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(NN) {
        this._persist((() => {
          var nN;
          return null === (nN = this._client) || void 0 === nN ? void 0 : nN.kv.set(NN)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(NN, nN, eN) {
        if (!this._crossTabPersistence || !NN.$enabled_feature_flags) return;
        const tN = this._prop("$enabled_feature_flags") || {},
          ON = NN.$enabled_feature_flags || {},
          VN = nN.flags || nN.featureFlags,
          uN = nN.flags ? Object.entries(nN.flags).filter((NN => {
            let [, nN] = NN;
            return !(null == nN ? void 0 : nN.failed)
          })).map((NN => {
            let [nN] = NN;
            return nN
          })) : [],
          FN = !!nN.errorsWhileComputingFlags && !!nN.flags,
          BN = FN ? uN : eN && !Je(VN) ? Object.keys(VN || {}) : Array.from(new Set([...Object.keys(tN), ...Object.keys(ON)])),
          jN = this._prop("$feature_flag_payloads") || {},
          TN = NN.$feature_flag_payloads || {},
          hN = FN || eN ? BN : Array.from(new Set([...Object.keys(jN), ...Object.keys(TN)])),
          XN = !FN && !eN,
          YN = !!XN || BN,
          gN = !!XN || hN,
          JN = {
            [KN]: YN,
            [LN]: YN,
            [RN]: gN
          };
        NN.$feature_flag_details && (JN[HN] = YN);
        for (const KN of [rN, fN, dN]) be(NN[KN]) || (JN[KN] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(JN)
      }
      _remove(NN) {
        this._persist((() => {
          var nN;
          return null === (nN = this._client) || void 0 === nN ? void 0 : nN.kv.remove(NN)
        }))
      }
      _persist(NN) {
        try {
          NN()
        } catch (NN) {
          this._logger.error("Failed to update feature flag persistence", NN)
        }
      }
      _rebuildEventProperties() {
        const NN = {};
        for (const tN of [KN, RN, rN, XN]) {
          const nN = this._prop(tN);
          be(nN) || (NN[tN] = nN)
        }
        this._baseEventProperties = NN;
        const nN = JO({}, NN),
          eN = this._prop(LN);
        if (eN)
          for (const [tN, ON] of Object.entries(eN)) nN[`$feature/${tN}`] = ON;
        this._eventPropertiesWithFlagValues = nN
      }
      _isCacheStale() {
        const NN = this._config.cacheTtlMs;
        if (!NN || 0 >= NN) return !1;
        const nN = this._prop(fN);
        return "number" != typeof nN || Date.now() - nN > NN
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const NN = this._config.evaluationContexts;
        return (null == NN ? void 0 : NN.length) ? NN.filter((NN => {
          const nN = NN && "string" == typeof NN && NN.trim().length > 0;
          return nN || this._logger.error("Invalid evaluation context found:", NN, "Expected non-empty string"), nN
        })) : []
      }
      _getValidFlagKeys() {
        const NN = this._config.flagKeys;
        if (!be(NN)) return NN.filter((NN => {
          const nN = NN && "string" == typeof NN && NN.trim().length > 0;
          return nN || this._logger.error("Invalid flag key found:", NN, "Expected non-empty string"), nN
        }))
      }
      initialize() {
        var NN, nN;
        const eN = this._config,
          tN = null !== (NN = null === (nN = eN.bootstrap) || void 0 === nN ? void 0 : nN.featureFlags) && void 0 !== NN ? NN : {};
        if (Object.keys(tN).length) {
          var ON, VN;
          const NN = null !== (ON = null === (VN = eN.bootstrap) || void 0 === VN ? void 0 : VN.featureFlagPayloads) && void 0 !== ON ? ON : {},
            nN = Object.keys(tN).filter((NN => !be(tN[NN]))).reduce(((NN, nN) => (NN[nN] = tN[nN], NN)), {}),
            uN = Object.keys(NN).filter((NN => nN[NN])).reduce(((nN, eN) => (nN[eN] = NN[eN], nN)), {});
          return this._receivedFeatureFlags({
            featureFlags: nN,
            featureFlagPayloads: uN
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(NN, nN, eN) {
        var tN, ON;
        const VN = (null == eN ? void 0 : eN.merge) && null !== (tN = this._prop("$enabled_feature_flags")) && void 0 !== tN ? tN : {},
          uN = (null == eN ? void 0 : eN.merge) && null !== (ON = this._prop("$feature_flag_payloads")) && void 0 !== ON ? ON : {},
          KN = JO(JO({}, VN), NN),
          HN = JO(JO({}, uN), nN),
          FN = {};
        for (const [fN, rN] of Object.entries(KN)) FN[fN] = {
          key: fN,
          enabled: hV(rN),
          variant: RV(rN),
          reason: void 0,
          metadata: be(null == HN ? void 0 : HN[fN]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: HN[fN]
          }
        };
        this._receivedFeatureFlags({
          flags: FN
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const NN = this._prop(HN),
          nN = this._prop(XN),
          eN = this._prop(YN);
        if (!eN && !nN) return NN || {};
        const tN = xu({}, NN || {}),
          ON = [...new Set([...Object.keys(eN || {}), ...Object.keys(nN || {})])];
        for (const KN of ON) {
          var VN, uN;
          const NN = tN[KN],
            ON = null == nN ? void 0 : nN[KN],
            HN = be(ON) ? null !== (VN = null == NN ? void 0 : NN.enabled) && void 0 !== VN && VN : !!ON,
            FN = be(ON) ? null == NN ? void 0 : NN.variant : "string" == typeof ON ? ON : void 0,
            fN = null == eN ? void 0 : eN[KN],
            rN = JO(JO({}, NN), {}, {
              enabled: HN,
              variant: HN ? null != FN ? FN : null == NN ? void 0 : NN.variant : void 0
            });
          HN !== (null == NN ? void 0 : NN.enabled) && (rN.original_enabled = null == NN ? void 0 : NN.enabled), FN !== (null == NN ? void 0 : NN.variant) && (rN.original_variant = null == NN ? void 0 : NN.variant), fN && (rN.metadata = JO(JO({}, null == NN ? void 0 : NN.metadata), {}, {
            payload: fN,
            original_payload: null == NN || null === (uN = NN.metadata) || void 0 === uN ? void 0 : uN.payload
          })), tN[KN] = rN
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: NN,
          overriddenPayloads: eN,
          finalDetails: tN
        }), this._override_warning = !0), tN
      }
      getAllFeatureFlags() {
        const NN = this.getFlagVariants(),
          nN = this.getFlagPayloads();
        return Object.keys(NN).map((eN => {
          const tN = NN[eN];
          return {
            key: eN,
            enabled: hV(tN),
            variant: RV(tN),
            payload: TV(nN[eN])
          }
        }))
      }
      getFlagVariants() {
        const NN = this._prop(LN),
          nN = this._prop(XN);
        if (!nN) return NN || {};
        const eN = xu({}, NN || {}),
          tN = Object.keys(nN);
        for (let ON = 0; tN.length > ON; ON++) eN[tN[ON]] = nN[tN[ON]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: NN,
          overriddenFlags: nN,
          finalFlags: eN
        }), this._override_warning = !0), eN
      }
      getFlagPayloads() {
        const NN = this._prop(RN),
          nN = this._prop(YN);
        if (!nN) return NN || {};
        const eN = xu({}, NN || {}),
          tN = Object.keys(nN);
        for (let ON = 0; tN.length > ON; ON++) eN[tN[ON]] = nN[tN[ON]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: NN,
          overriddenPayloads: nN,
          finalPayloads: eN
        }), this._override_warning = !0), eN
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((NN => {
          try {
            NN()
          } catch (NN) {
            this._logger.error("Error while running feature flags reloading callback", NN)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((NN => {
          this._pendingReloads.add(NN), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(NN, nN) {
        NN.forEach((NN => NN({
          status: nN
        }))), NN.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(NN) {
        return this._reloadingHandlers.push(NN), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((nN => nN !== NN))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(NN) {
        this.$anon_distinct_id = NN
      }
      setReloadingPaused(NN) {
        this._reloadingDisabled = NN
      }
      resetFlagCallReported() {
        this._remove(TN)
      }
      _callFlagsEndpoint(NN) {
        var nN;
        this._clearDebouncer();
        const eN = this._client;
        if (!eN || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const tN = {
          token: eN.projectToken,
          distinct_id: eN.distinctId,
          groups: eN.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: JO(JO(JO({}, eN.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: eN.library.name,
            $lib_version: eN.library.version
          }),
          group_properties: this._prop(BN),
          timezone: pH()
        };
        be(eN.deviceId) || (tN.$device_id = eN.deviceId), ((null == NN ? void 0 : NN.disableFlags) || this._config.featureFlagsDisabled) && (tN.disable_flags = !0);
        const ON = this._getValidEvaluationEnvironments();
        ON.length && (tN.evaluation_contexts = ON);
        const VN = this._getValidFlagKeys();
        be(VN) || (tN.flag_keys = VN);
        const uN = this._config.onlyEvaluateSurveyFeatureFlags,
          KN = "/flags/?v=2" + (uN ? "&only_evaluate_survey_feature_flags=true" : ""),
          HN = this._requestGeneration,
          fN = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = fN, this._requestInFlight = !0;
        const rN = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          dN = NN => {
            var nN, eN;
            const ON = null !== (nN = NN.json) && void 0 !== nN ? nN : {},
              VN = 200 !== NN.statusCode;
            if (this._requestInFlight = !1, HN !== this._requestGeneration) return void rN();
            if (this._trackStatusZeroReachability(NN.statusCode), VN || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), tN.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(fN, "skipped");
            this._flagsLoadedFromRemote = !VN;
            const KN = [];
            NN.error ? KN.push(NN.error instanceof Error && "AbortError" === NN.error.name ? "timeout" : NN.error instanceof Error ? Pd : "unknown_error") : 200 !== NN.statusCode && KN.push(`api_error_${NN.statusCode}`), ON.errorsWhileComputingFlags && KN.push("errors_while_computing_flags");
            const dN = !!(null === (eN = ON.quotaLimited) || void 0 === eN ? void 0 : eN.includes("feature_flags"));
            dN && KN.push("quota_limited"), this._set({
              [FN]: KN
            }), dN ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : tN.disable_flags || this._receivedFeatureFlags(ON, VN, {
              partialResponse: uN
            }), this._settleReloads(fN, tN.disable_flags ? "skipped" : KN.length || !ON.flags && !ON.featureFlags ? "error" : "loaded"), rN()
          },
          LN = NN => {
            this._requestInFlight = !1, HN === this._requestGeneration ? (this._set({
              [FN]: [Pd]
            }), this._logger.error("Feature flag request failed", NN), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(fN, "error"), rN()) : rN()
          };
        let jN = null !== (nN = this._config.requestMaxRetries) && void 0 !== nN ? nN : 1;
        const TN = () => jN > 0 && HN === this._requestGeneration,
          hN = () => {
            if (HN !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(fN, "skipped"), void rN();
            try {
              eN.sendRequest(KN, {
                target: "flags",
                method: "POST",
                body: tN,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((NN => {
                if ((NN => ld.includes(NN.statusCode) || (NN => 0 === NN.statusCode && NN.error instanceof Error && "AbortError" === NN.error.name)(NN))(NN) && TN()) return jN--, void setTimeout(hN, 500);
                dN(NN)
              })).catch(LN)
            } catch (NN) {
              LN(NN)
            }
          };
        hN()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return IH(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(NN) {
        this._consecutiveStatusZeroFailures = SH(NN, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var eN;
        if (nN.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + NN + Qd);
        if (this._checkAndTriggerStaleRefresh()) return;
        const tN = this.getFeatureFlagResult(NN, nN);
        return null !== (eN = null == tN ? void 0 : tN.variant) && void 0 !== eN ? eN : null == tN ? void 0 : tN.enabled
      }
      getFeatureFlagDetails(NN) {
        return this.getFlagsWithDetails()[NN]
      }
      getFeatureFlagPayload(NN) {
        const nN = this.getFeatureFlagResult(NN, {
          send_event: !1
        });
        return null == nN ? void 0 : nN.payload
      }
      getFeatureFlagResult(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (nN.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + NN + Qd);
        if (this._checkAndTriggerStaleRefresh()) return;
        const eN = this.getFlagVariants(),
          tN = NN in eN,
          ON = eN[NN],
          VN = this.getFlagPayloads()[NN],
          uN = String(ON),
          KN = this._prop("$feature_flag_request_id") || void 0,
          HN = this._prop("$feature_flag_evaluated_at") || void 0;
        let FN, fN = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var rN;
          const NN = null === (rN = this._client) || void 0 === rN || null === (rN = rN.session) || void 0 === rN ? void 0 : rN.sessionId,
            nN = this._prop(hN);
          NN && NN !== nN && (fN = {}, FN = NN)
        }
        if (!nN.send_event && "send_event" in nN) FN && this._set({
          [TN]: fN,
          [hN]: FN
        });
        else if (NN in fN && fN[NN].includes(uN)) FN && this._set({
          [TN]: fN,
          [hN]: FN
        });
        else {
          var dN, LN, BN, jN, RN, XN, YN, gN, JN, iN, wN, ZN, bN;
          Je(fN[NN]) ? fN[NN].push(uN) : fN[NN] = [uN], this._set(JO({
            [TN]: fN
          }, FN ? {
            [hN]: FN
          } : {}));
          const nN = this.getFeatureFlagDetails(NN),
            eN = [...null !== (dN = this._prop("$feature_flag_errors")) && void 0 !== dN ? dN : []];
          be(ON) && eN.push("flag_missing");
          const tN = {
            $feature_flag: NN,
            $feature_flag_response: ON,
            $feature_flag_payload: null != VN ? VN : null,
            $feature_flag_request_id: KN,
            $feature_flag_evaluated_at: HN,
            $feature_flag_bootstrapped_response: null !== (LN = null === (BN = this._config.bootstrap) || void 0 === BN || null === (BN = BN.featureFlags) || void 0 === BN ? void 0 : BN[NN]) && void 0 !== LN ? LN : null,
            $feature_flag_bootstrapped_payload: null !== (jN = null === (RN = this._config.bootstrap) || void 0 === RN || null === (RN = RN.featureFlagPayloads) || void 0 === RN ? void 0 : RN[NN]) && void 0 !== jN ? jN : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          be(null == nN || null === (XN = nN.metadata) || void 0 === XN ? void 0 : XN.has_experiment) || (tN.$feature_flag_has_experiment = nN.metadata.has_experiment), be(null == nN || null === (YN = nN.metadata) || void 0 === YN ? void 0 : YN.version) || (tN.$feature_flag_version = nN.metadata.version);
          const rN = null !== (gN = null == nN || null === (JN = nN.reason) || void 0 === JN ? void 0 : JN.description) && void 0 !== gN ? gN : null == nN || null === (iN = nN.reason) || void 0 === iN ? void 0 : iN.code;
          rN && (tN.$feature_flag_reason = rN), (null == nN || null === (wN = nN.metadata) || void 0 === wN ? void 0 : wN.id) && (tN.$feature_flag_id = nN.metadata.id), be(null == nN ? void 0 : nN.original_variant) && be(null == nN ? void 0 : nN.original_enabled) || (tN.$feature_flag_original_response = be(nN.original_variant) ? nN.original_enabled : nN.original_variant), (null == nN || null === (ZN = nN.metadata) || void 0 === ZN ? void 0 : ZN.original_payload) && (tN.$feature_flag_original_payload = null == nN || null === (bN = nN.metadata) || void 0 === bN ? void 0 : bN.original_payload), eN.length && (tN.$feature_flag_error = eN.join(",")), this._captureFeatureFlagCalled(tN)
        }
        return tN ? {
          key: NN,
          enabled: !!ON,
          variant: "string" == typeof ON ? ON : void 0,
          payload: TV(VN)
        } : void 0
      }
      _captureFeatureFlagCalled(NN) {
        try {
          var nN;
          null === (nN = this._client) || void 0 === nN || nN.capture("$feature_flag_called", NN)
        } catch (NN) {
          this._logger.error("Failed to capture feature flag call", NN)
        }
      }
      getRemoteConfigPayload(NN, nN) {
        this._getRemoteConfigPayload(NN, nN)
      }
      _getRemoteConfigPayload(NN, nN) {
        var eN = this;
        return Pe((function*() {
          const tN = eN._client;
          if (!tN) return;
          const ON = {
              distinct_id: tN.distinctId,
              token: tN.projectToken,
              person_properties: {
                $lib: tN.library.name,
                $lib_version: tN.library.version
              }
            },
            VN = eN._getValidEvaluationEnvironments();
          VN.length && (ON.evaluation_contexts = VN);
          const uN = eN._getValidFlagKeys();
          let KN;
          be(uN) || (ON.flag_keys = uN);
          try {
            var HN;
            const nN = null === (HN = (yield tN.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: ON,
              compression: eN._config.compression,
              sentAt: "body",
              timeoutMs: eN._config.requestTimeoutMs
            })).json) || void 0 === HN ? void 0 : HN.featureFlagPayloads;
            KN = (null == nN ? void 0 : nN[NN]) || void 0
          } catch (NN) {
            return void eN._logger.error("Remote config feature flag request failed", NN)
          }
          try {
            nN(KN)
          } catch (NN) {
            eN._logger.error("Remote config feature flag callback failed", NN)
          }
        }))()
      }
      isFeatureEnabled(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (nN.fresh && !this._flagsLoadedFromRemote) return nN.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + NN + Qd), nN.defaultValue;
        const eN = this.getFeatureFlag(NN, nN);
        return be(eN) ? nN.defaultValue : !!eN
      }
      addFeatureFlagsHandler(NN) {
        this.featureFlagEventHandlers.push(NN)
      }
      removeFeatureFlagsHandler(NN) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((nN => nN !== NN))
      }
      receivedFeatureFlags(NN, nN, eN) {
        this._receivedFeatureFlags(NN, nN, eN)
      }
      _receivedFeatureFlags(NN, nN, eN) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const tN = function(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            ON = arguments.length > 4 ? arguments[4] : void 0,
            VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : kd;
          const uN = ((NN, nN) => {
              const eN = NN.flags;
              if (eN) {
                const nN = Object.fromEntries(Object.keys(eN).map((NN => {
                    var nN;
                    return [NN, null !== (nN = eN[NN].variant) && void 0 !== nN ? nN : eN[NN].enabled]
                  }))),
                  tN = Object.fromEntries(Object.keys(eN).filter((NN => eN[NN].enabled)).filter((NN => {
                    var nN;
                    return !be(null === (nN = eN[NN].metadata) || void 0 === nN ? void 0 : nN.payload)
                  })).map((NN => {
                    var nN;
                    return [NN, null === (nN = eN[NN].metadata) || void 0 === nN ? void 0 : nN.payload]
                  })));
                return JO(JO({}, NN), {}, {
                  featureFlags: nN,
                  featureFlagPayloads: tN
                })
              }
              return NN.featureFlags && nN.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), NN
            })(NN, VN),
            FN = uN.flags,
            BN = uN.featureFlags,
            jN = uN.featureFlagPayloads;
          if (!BN) return;
          const TN = NN.requestId,
            hN = NN.evaluatedAt;
          if (Je(BN)) {
            VN.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const NN = {};
            if (BN)
              for (let nN = 0; BN.length > nN; nN++) NN[BN[nN]] = !0;
            return {
              [KN]: BN,
              [LN]: NN,
              [dN]: !1
            }
          }
          let XN = BN,
            YN = jN,
            gN = FN;
          if (null == ON ? void 0 : ON.partialResponse) {
            const NN = Object.keys(XN),
              ON = YN || {};
            XN = JO(JO({}, nN), XN), YN = JO(JO({}, eN), ON), NN.forEach((NN => {
              NN in ON || null == YN || delete YN[NN]
            })), gN = JO(JO({}, tN), gN)
          } else if (NN.errorsWhileComputingFlags)
            if (FN) {
              const NN = new Set(Object.keys(FN).filter((NN => {
                var nN;
                return !(null === (nN = FN[NN]) || void 0 === nN ? void 0 : nN.failed)
              })));
              XN = JO(JO({}, nN), Object.fromEntries(Object.entries(XN).filter((nN => {
                let [eN] = nN;
                return NN.has(eN)
              }))));
              const ON = Object.fromEntries(Object.entries(YN || {}).filter((nN => {
                let [eN] = nN;
                return NN.has(eN)
              })));
              YN = JO(JO({}, eN), ON), NN.forEach((NN => {
                NN in ON || null == YN || delete YN[NN]
              })), gN = JO(JO({}, tN), Object.fromEntries(Object.entries(gN || {}).filter((nN => {
                let [eN] = nN;
                return NN.has(eN)
              }))))
            } else XN = JO(JO({}, nN), XN), YN = JO(JO({}, eN), YN), gN = JO(JO({}, tN), gN);
          return JO(JO({
            [KN]: Object.keys(md(XN)),
            [LN]: XN || {},
            [RN]: YN || {},
            [HN]: gN || {},
            [dN]: !0 === NN.minimalFlagCalledEvents
          }, TN ? {
            [rN]: TN
          } : {}), hN ? {
            [fN]: hN
          } : {})
        }(NN, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), eN, this._logger);
        if (tN)
          if (!1 === (null == eN ? void 0 : eN.persist)) {
            const NN = !be(this._client.kv.get(LN));
            this._bootstrapState = tN, NN || this._set(tN)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(tN, NN, !!(null == eN ? void 0 : eN.partialResponse)), this._set(tN);
        else nN && this._fallBackToPersistedFlags();
        nN || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(nN)
      }
      override(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: NN,
          suppressWarning: nN
        })
      }
      overrideFeatureFlags(NN) {
        this._overrideFeatureFlags(NN)
      }
      _overrideFeatureFlags(NN) {
        if (this._client) {
          if (!1 === NN) return this._remove([XN, YN]), this._fireFeatureFlagsCallbacks(), void Ud.info("All overrides cleared");
          if (Je(NN)) return this._set({
            [XN]: Ed(NN)
          }), this._fireFeatureFlagsCallbacks(), void Ud.info("Flag overrides set", {
            flags: NN
          });
          if (NN && "object" == typeof NN && ("flags" in NN || "payloads" in NN)) {
            var nN;
            const eN = NN;
            this._override_warning = Boolean(null !== (nN = eN.suppressWarning) && void 0 !== nN && nN);
            const tN = {},
              ON = eN.flags,
              VN = eN.payloads;
            return ON && (tN[XN] = Je(ON) ? Ed(ON) : ON), VN && (tN[YN] = VN), Object.keys(tN).length && this._set(tN), !1 === ON && !1 === VN ? this._remove([XN, YN]) : !1 === ON ? this._remove(XN) : !1 === VN && this._remove(YN), this._fireFeatureFlagsCallbacks(), !1 === ON ? Ud.info("Flag overrides cleared") : ON && Ud.info("Flag overrides set", {
              flags: ON
            }), void(!1 === VN ? Ud.info("Payload overrides cleared") : VN && Ud.info("Payload overrides set", {
              payloads: VN
            }))
          }
          if (NN && "object" == typeof NN) return this._set({
            [XN]: NN
          }), this._fireFeatureFlagsCallbacks(), void Ud.info("Flag overrides set", {
            flags: NN
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: NN
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(NN) {
        if (this.addFeatureFlagsHandler(NN), this._hasLoadedFlags) {
          const {
            flags: nN,
            flagVariants: eN
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            NN(nN, eN)
          } catch (NN) {
            this._logger.error("Error while running feature flags callback", NN)
          }
        }
        return () => this.removeFeatureFlagsHandler(NN)
      }
      updateEarlyAccessFeatureEnrollment(NN, nN, eN) {
        var tN;
        const ON = (this._prop("$early_access_features") || []).find((nN => nN.flagKey === NN)),
          VN = {
            [`$feature_enrollment/${NN}`]: nN
          },
          uN = {
            $feature_flag: NN,
            $feature_enrollment: nN,
            $set: VN
          };
        ON && (uN.$early_access_feature_name = ON.name), eN && (uN.$feature_enrollment_stage = eN);
        const HN = JO(JO({}, this.getFlagVariants()), {}, {
          [NN]: nN
        });
        null === (tN = this._crossTabPersistence) || void 0 === tN || tN.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [NN],
          $enabled_feature_flags: [NN],
          $stored_person_properties: Object.keys(VN)
        }), this._set({
          [KN]: Object.keys(md(HN)),
          [LN]: HN,
          [jN]: JO(JO({}, this._prop("$stored_person_properties") || {}), VN)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var FN;
          null === (FN = this._client) || void 0 === FN || FN.capture("$feature_enrollment_update", uN)
        } catch (NN) {
          this._logger.error("Failed to capture early access feature enrollment", NN)
        }
      }
      getEarlyAccessFeatures(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eN = arguments.length > 2 ? arguments[2] : void 0;
        const tN = this._prop(uN);
        !tN || nN ? this._getEarlyAccessFeatures(NN, eN) : NN(tN)
      }
      _getEarlyAccessFeatures(NN, nN) {
        var eN = this;
        return Pe((function*() {
          const tN = eN._client;
          if (!tN) return;
          const ON = nN ? `&${nN.map((NN=>`stage=${NN}`)).join("&")}` : "";
          let VN;
          try {
            const NN = yield tN.sendRequest(`/api/early_access_features/?token=${tN.projectToken}${ON}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!NN.json) return;
            VN = NN.json.earlyAccessFeatures, eN._set({
              [uN]: VN
            })
          } catch (NN) {
            return void eN._logger.error("Early access feature request failed", NN)
          }
          try {
            NN(VN)
          } catch (NN) {
            eN._logger.error("Early access feature callback failed", NN)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const NN = this.getFlags(),
          nN = this.getFlagVariants();
        return {
          flags: NN.filter((NN => nN[NN])),
          flagVariants: Object.keys(nN).filter((NN => nN[NN])).reduce(((NN, eN) => (NN[eN] = nN[eN], NN)), {})
        }
      }
      _fireFeatureFlagsCallbacks(NN) {
        this._rebuildEventProperties();
        const {
          flags: nN,
          flagVariants: eN
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((tN => {
          try {
            tN(nN, eN, {
              errorsLoading: NN
            })
          } catch (NN) {
            this._logger.error("Error while running feature flags callback", NN)
          }
        }))
      }
      setPersonPropertiesForFlags(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(NN, nN)
      }
      _setPersonPropertiesForFlags(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const eN = this._prop("$stored_person_properties") || {},
          tN = (null == NN ? void 0 : NN.$set) || ((null == NN ? void 0 : NN.$set_once) ? {} : NN),
          ON = null == NN ? void 0 : NN.$set_once,
          VN = {};
        if (ON)
          for (const uN in ON)({}).hasOwnProperty.call(ON, uN) && (uN in eN || (VN[uN] = ON[uN]));
        this._set({
          [jN]: JO(JO(JO({}, eN), VN), tN)
        }), nN && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const eN = JO({}, this._prop("$stored_person_properties") || {});
        NN.forEach((NN => {
          delete eN[NN]
        })), this._set({
          [jN]: eN
        }), nN && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(jN), NN && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const eN = this._prop("$stored_group_properties") || {},
          tN = JO({}, eN);
        for (const ON of Object.keys(NN)) tN[ON] = JO(JO({}, eN[ON]), NN[ON]);
        this._set({
          [BN]: tN
        }), nN && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(NN) {
        if (NN) {
          const nN = this._prop("$stored_group_properties") || {};
          this._set({
            [BN]: JO(JO({}, nN), {}, {
              [NN]: {}
            })
          })
        } else this._remove(BN)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "HV"), this._settleReloads(this._activeReloads, "HV"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const zd = Uu("[FeatureFlags]");
    var qd = class {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(NN, nN)
      }
      update(NN, nN) {
        this._snapshot = ((NN, nN) => {
          var eN, tN, ON, VN, uN, KN, HN, FN;
          return {
            bootstrap: {
              featureFlags: null !== (eN = null === (tN = NN.bootstrap) || void 0 === tN ? void 0 : tN.featureFlags) && void 0 !== eN ? eN : void 0,
              featureFlagPayloads: null !== (ON = null === (VN = NN.bootstrap) || void 0 === VN ? void 0 : VN.featureFlagPayloads) && void 0 !== ON ? ON : void 0
            },
            remoteRequestsDisabled: nN,
            featureFlagsDisabled: !!NN.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!NN.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!NN.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: NN.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (uN = NN.remote_config_refresh_interval_ms) && void 0 !== uN ? uN : 3e5,
            idleRefreshBackoff: be(NN.remote_config_refresh_interval_ms),
            requestTimeoutMs: NN.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (KN = NN.feature_flag_request_max_retries) && void 0 !== KN ? KN : 1),
            compression: NN.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (HN = null !== (FN = NN.evaluation_contexts) && void 0 !== FN ? FN : NN.evaluation_environments) && void 0 !== HN ? HN : [],
            flagKeys: Je(NN.flag_keys) ? NN.flag_keys : void 0
          }
        })(NN, nN), !NN.evaluation_environments || NN.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (zd.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), be(NN.flag_keys) || Je(NN.flag_keys) || zd.error("Invalid flag_keys found:", NN.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const Ad = NN => Se(NN) && ("RangeError" === NN.name && 0 === NN.message.indexOf("Maximum call stack size exceeded") || "InternalError" === NN.name && "too much recursion" === NN.message),
      NL = Uu("[Error tracking]"),
      nL = "webkit-masked-url:",
      eL = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      tL = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", nL],
      OL = ["__firefox__", "__gCrWeb"],
      VL = "Refusing to render web experiment since the viewer is a likely bot",
      uL = {
        icontains: (NN, nN) => nN.toLowerCase().indexOf(NN.toLowerCase()) > -1,
        not_icontains: (NN, nN) => -1 === nN.toLowerCase().indexOf(NN.toLowerCase()),
        regex: (NN, nN) => Vr(nN, NN),
        not_regex: (NN, nN) => !Vr(nN, NN),
        exact: (NN, nN) => nN === NN,
        is_not: (NN, nN) => nN !== NN
      },
      KL = Uu("[Conversations]"),
      HL = "Conversations not available yet.";

    function FL(NN, nN) {
      var eN, tN, ON, VN, uN, KN, HN;
      const FN = null !== (eN = null == NN ? void 0 : NN.flushIntervalMs) && void 0 !== eN ? eN : 3e3,
        fN = null !== (tN = null == NN ? void 0 : NN.maxBufferSize) && void 0 !== tN ? tN : 100,
        rN = (null == nN ? void 0 : nN.consoleCapture) ? void 0 : null !== (ON = null == NN ? void 0 : NN.maxLogsPerInterval) && void 0 !== ON ? ON : 1e3,
        dN = be(rN) ? Math.max(fN, 2048) : Math.max(fN, rN),
        LN = JO(JO({}, function() {
          let NN = "",
            nN = "";
          try {
            var eN;
            const tN = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              ON = null == tN || null === (eN = tN.navigator) || void 0 === eN ? void 0 : eN.userAgent;
            ON && ([NN, nN] = NO(ON))
          } catch (NN) {}
          return function(NN, nN) {
            const eN = function(NN) {
              if (NN) return {}.hasOwnProperty.call(iu, NN) ? iu[NN] : NN
            }(NN);
            return JO(JO({}, eN ? {
              "os.name": eN
            } : {}), nN ? {
              "os.version": nN
            } : {})
          }(NN, nN)
        }()), null == NN ? void 0 : NN.resourceAttributes);
      return {
        serviceName: null !== (VN = null !== (uN = null == LN ? void 0 : LN["service.name"]) && void 0 !== uN ? uN : null == NN ? void 0 : NN.serviceName) && void 0 !== VN ? VN : null == nN ? void 0 : nN.serviceNameDefault,
        serviceVersion: null !== (KN = null == LN ? void 0 : LN["service.version"]) && void 0 !== KN ? KN : null == NN ? void 0 : NN.serviceVersion,
        environment: null !== (HN = null == LN ? void 0 : LN["deployment.environment"]) && void 0 !== HN ? HN : null == NN ? void 0 : NN.environment,
        resourceAttributes: LN,
        beforeSend: null == NN ? void 0 : NN.beforeSend,
        flushIntervalMs: FN,
        maxBufferSize: fN,
        maxQueueSize: dN,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: FN,
        maxLogsPerInterval: rN,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const fL = ["debug", "log", "warn", "error", "info"],
      rL = NN => {
        for (; null == NN ? void 0 : NN.__rrweb_original__;) NN = NN.__rrweb_original__;
        return NN
      },
      dL = "console",
      LL = "__posthogHandledLogsRequestError",
      BL = (NN, nN) => {
        const eN = NN instanceof Error ? NN : new Error(nN);
        return eN[LL] = !0, eN
      },
      jL = NN => !!NN && "object" == typeof NN && !0 === NN[LL];
    var TL = class {
      get _coreLogger() {
        var NN = this;
        return JO(JO({}, this._logger), {}, {
          error: function() {
            for (var nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
            eN.some(jL) || NN._logger.error(...eN)
          }
        })
      }
      constructor(NN, nN) {
        var eN;
        this._configSource = NN, this._getSdkContext = nN, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = Uu("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var NN, nN;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (NN = this._core) || void 0 === NN || NN.onReconnect(), null === (nN = this._consoleCore) || void 0 === nN || nN.onReconnect())
        }, this._isLogsEnabled = !!(null === (eN = NN.get()) || void 0 === eN ? void 0 : eN.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (tN) {
            this._window = void 0
          }
          this._window && (qu(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(NN, nN, eN, tN) {
        this._listenForReconnect();
        const ON = FL(this._configSource.get(), eN);
        return [new Mu(this._createHost(NN, nN), ON, this._coreLogger, (() => this._getSdkContext()), (NN => NN()), void 0, tN), ON]
      }
      _getCore() {
        const NN = this._configSource.get();
        var nN;
        return this._core && this._resolvedFrom === NN || (null === (nN = this._core) || void 0 === nN || nN.reset(), this._resolvedFrom = NN, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (NN => {
          this._queue = NN
        }))), this._core
      }
      _getConsoleCore() {
        const NN = this._configSource.get();
        var nN;
        return this._consoleCore && this._consoleResolvedFrom === NN || (null === (nN = this._consoleCore) || void 0 === nN || nN.reset(), this._consoleResolvedFrom = NN, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (NN => {
          this._consoleQueue = NN
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, dL)), this._consoleCore
      }
      setup(NN) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = NN, this._logger = NN.logger.createLogger("[logs]"), bd(NN.kv.initialize(), (() => {
          this._disposed || this._finishSetup(NN)
        }))
      }
      _finishSetup(NN) {
        var nN;
        this._listenForReconnect(), (null === (nN = this._configSource.get()) || void 0 === nN ? void 0 : nN.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && NN.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let eN = !1;
        const tN = NN.onRemoteConfig((NN => {
          var nN;
          eN = NN.ok && !0 === (null === (nN = NN.config.logs) || void 0 === nN ? void 0 : nN.captureConsoleLogs), this.onRemoteConfig(NN)
        }));
        this._disposed ? tN.dispose() : (this._remoteConfigSubscription = tN, eN || this.loadIfEnabled())
      }
      dispose() {
        var NN, nN, eN, tN, ON, VN, uN;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (NN = this._remoteConfigSubscription) || void 0 === NN || NN.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (nN = this._window) || void 0 === nN || nN.removeEventListener("online", this._onReconnect), null === (eN = this._consoleLogsDispose) || void 0 === eN || eN.call(this), this._consoleLogsDispose = void 0, null === (tN = this._core) || void 0 === tN || tN.clearQueue(), null === (ON = this._consoleCore) || void 0 === ON || ON.clearQueue(), null === (VN = this._core) || void 0 === VN || VN.reset(), null === (uN = this._consoleCore) || void 0 === uN || uN.reset())
      }
      onRemoteConfig(NN) {
        var nN, eN;
        if (this._disposed) return;
        const tN = NN.ok ? null === (nN = NN.config.logs) || void 0 === nN ? void 0 : nN.captureConsoleLogs : void 0;
        oe(tN) ? this._stopRecorderStartedByPersistedHint() : (null === (eN = this._client) || void 0 === eN || eN.kv.set(this._configSource.captureHintKey, !!tN), tN ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var NN, nN, eN, tN;
        this._stopConsoleRecorder(), null === (NN = this._core) || void 0 === NN || NN.clearQueue(), this._queue = [], null === (nN = this._core) || void 0 === nN || nN.reset(), null === (eN = this._consoleCore) || void 0 === eN || eN.clearQueue(), this._consoleQueue = [], null === (tN = this._consoleCore) || void 0 === tN || tN.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(NN) {
        !this._disposed && this._client && this._getCore().captureLog(NN)
      }
      captureConsoleLog(NN) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(NN)
      }
      captureBufferedConsoleLog(NN, nN, eN) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(NN, {
          context: nN,
          occurredAtMs: eN
        })
      }
      _onOptOut() {
        var NN;
        this._stopConsoleRecorder(), null === (NN = this._consoleCore) || void 0 === NN || NN.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var NN, nN = this;
        if (this._isRecordingConsole || !(null === (NN = this._window) || void 0 === NN ? void 0 : NN.console)) return;
        const eN = FL(this._configSource.get()).maxBufferSize;
        let tN = !0;
        this._consoleRecorderUnpatchers.push((() => {
          tN = !1
        }));
        for (const ON of fL) {
          let VN;
          try {
            VN = rL(this._window.console[ON])
          } catch (NN) {
            continue
          }
          VN && this._consoleRecorderUnpatchers.push(Kd(this._window.console, ON, (NN => {
            const uN = function() {
              for (var VN = arguments.length, uN = new Array(VN), KN = 0; KN < VN; KN++) uN[KN] = arguments[KN];
              try {
                tN && nN._recordConsoleEntry(ON, uN, eN)
              } catch (ON) {}
              return NN.apply(nN._window.console, uN)
            };
            return uN.__rrweb_original__ = VN, uN
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(NN, nN, eN) {
        var tN;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== nN.length)
          if (null === (tN = this._client) || void 0 === tN ? void 0 : tN.canCapture) {
            if (eN > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: NN,
                  args: nN,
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
          for (const NN of this._consoleRecorderUnpatchers) NN();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const NN = this._consoleBuffer;
        return this._stopConsoleRecorder(), NN
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (NN, nN) => this.captureLog({
            body: NN,
            level: "trace",
            attributes: nN
          }),
          debug: (NN, nN) => this.captureLog({
            body: NN,
            level: "debug",
            attributes: nN
          }),
          info: (NN, nN) => this.captureLog({
            body: NN,
            level: "info",
            attributes: nN
          }),
          warn: (NN, nN) => this.captureLog({
            body: NN,
            level: "warn",
            attributes: nN
          }),
          error: (NN, nN) => this.captureLog({
            body: NN,
            level: "error",
            attributes: nN
          }),
          fatal: (NN, nN) => this.captureLog({
            body: NN,
            level: "fatal",
            attributes: nN
          })
        }), this._capture_logger
      }
      flushLogs(NN) {
        this._client && (NN ? this._flushViaTransport(NN) : (this._core && this._core.flush().catch((NN => this._logFlushError(NN))), this._consoleCore && this._consoleCore.flush().catch((NN => this._logFlushError(NN)))))
      }
      flush() {
        var NN = this;
        return Pe((function*() {
          var nN, eN;
          const tN = null === (nN = NN._core) || void 0 === nN ? void 0 : nN.flush().catch((nN => NN._logFlushError(nN))),
            ON = null === (eN = NN._consoleCore) || void 0 === eN ? void 0 : eN.flush().catch((nN => NN._logFlushError(nN)));
          yield tN, yield ON
        }))()
      }
      _logFlushError(NN) {
        jL(NN) || this._logger.error("PostHog logs flush failed:", NN)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const NN = this._getConsoleLoader();
        if (NN) {
          this._isLoading = !0;
          try {
            NN(((NN, nN) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (NN || !nN) this._logger.error("Could not load logs script", NN), this._stopConsoleRecorder();
                else {
                  const NN = this._takeConsoleBuffer();
                  this._consoleLogsDispose = nN.initialize(this._client), this._isLoaded = !0, NN.length > 0 && nN.replay(this._client, NN)
                }
            }))
          } catch (NN) {
            throw this._isLoading = !1, NN
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(NN, nN) {
        const eN = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !eN.canCapture
          },
          getPersistedProperty: nN => nN === re.LogsQueue ? NN() : void 0,
          setPersistedProperty(NN, eN) {
            NN === re.LogsQueue && nN(null != eN ? eN : [])
          },
          _sendLogsBatch: NN => this._sendLogsBatch(NN),
          getLibraryId: () => eN.library.name,
          getLibraryVersion: () => eN.library.version
        }
      }
      _sendLogsBatch(NN) {
        return new Promise((nN => {
          if (IH(this._consecutiveStatusZeroFailures, 3)) return void nN({
            kind: "fatal",
            error: BL(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let eN = !1;
          const tN = NN => {
              eN || (eN = !0, clearTimeout(ON), nN(NN))
            },
            ON = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), tN({
                kind: "retry-later",
                error: BL(void 0, "logs request timed out")
              })
            }), 9e4),
            VN = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: NN,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((NN => {
            var nN;
            const eN = NN.statusCode;
            this._trackEndpointReachability(eN, VN), eN >= 200 && 300 > eN ? tN({
              kind: "ok"
            }) : 413 === eN ? tN({
              kind: "too-large"
            }) : 0 !== eN && 408 !== eN && 429 !== eN && 500 > eN ? tN({
              kind: "fatal",
              error: new Error(`logs request failed with status ${eN}`)
            }) : 0 === eN ? (NN.error || this._logger.warn("Logs request failed before receiving an HTTP response"), tN({
              kind: "retry-later",
              error: BL(NN.error, "logs request failed before receiving an HTTP response")
            })) : tN({
              kind: "retry-later",
              error: null !== (nN = NN.error) && void 0 !== nN ? nN : new Error(`logs request failed with status ${eN}`)
            })
          }), (NN => {
            tN({
              kind: "retry-later",
              error: NN
            })
          }))
        }))
      }
      _trackEndpointReachability(NN, nN) {
        (0 !== NN || nN) && (this._consecutiveStatusZeroFailures = SH(NN, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(NN) {
        this._queue.length > 0 && this._drainQueueViaTransport(NN, this._queue, this._resolvedConfig, this._client.library.name, (NN => {
          this._queue = NN
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(NN, this._consoleQueue, this._consoleResolvedConfig, dL, (NN => {
          this._consoleQueue = NN
        }))
      }
      _drainQueueViaTransport(NN, nN, eN, tN, ON) {
        if (0 === nN.length) return;
        const VN = nN.map((NN => NN.record));
        ON([]);
        const uN = cu(VN, su(eN, this._client.library.name, this._client.library.version), tN, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: uN,
          compression: "best-available",
          transport: NN,
          timeoutMs: 6e4
        }).catch((NN => this._logFlushError(NN)))
      }
    };
    const hL = Uu("[NetworkMetrics]"),
      RL = () => {
        var NN;
        return (null == An || null === (NN = An.performance) || void 0 === NN ? void 0 : NN.now) ? An.performance.now() : Date.now()
      },
      XL = {
        "http:": 80,
        "https:": 443
      },
      YL = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      gL = (NN, nN) => {
        var eN;
        const tN = String(nN);
        return {
          method: String(NN).toUpperCase(),
          url: (null === (eN = UH(tN)) || void 0 === eN ? void 0 : eN.href) || tN
        }
      },
      JL = function(NN, nN, eN, tN, ON, VN) {
        let uN = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var KN, HN;
          const FN = ON();
          if (!FN) return;
          const fN = eN || void 0,
            rN = RL() - tN,
            dN = UH(nN.url);
          if (dN && "http:" !== dN.protocol && "https:" !== dN.protocol) return;
          const LN = {
              url: (null == dN ? void 0 : dN.href) || nN.url,
              method: nN.method
            },
            BN = ie(FN.name) ? FN.name(LN) : Ge(FN.name) ? FN.name : "http.client.request.duration";
          if (!BN) return;
          const jN = uN && !fN ? void 0 : ((NN, nN) => NN ? 400 > NN ? void 0 : String(NN) : (null == nN ? void 0 : nN.name) || "_OTHER")(fN, VN),
            TN = JO(JO(JO(JO(JO({}, (NN => {
              const nN = YL.has(NN) ? NN : "_OTHER";
              return JO({
                "http.request.method": nN
              }, "_OTHER" === nN && NN !== nN ? {
                "http.request.method_original": NN
              } : {})
            })(LN.method)), dN ? (NN => {
              return {
                "server.address": NN.hostname.startsWith("[") && NN.hostname.endsWith("]") ? NN.hostname.slice(1, -1) : NN.hostname,
                "server.port": Number(NN.port) || XL[NN.protocol],
                "url.scheme": NN.protocol.slice(0, -1),
                "url.template": (nN = NN.pathname, nN.split("/").map((NN => (NN => /^\d+$/.test(NN) || NN.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(NN))(NN) ? ":id" : NN)).join("/"))
              };
              var nN
            })(dN) : {}), fN ? {
              "http.response.status_code": fN
            } : {}), jN ? {
              "error.type": jN
            } : {}), null === (KN = FN.attributes) || void 0 === KN ? void 0 : KN.call(FN, LN, {
              status: fN,
              durationMs: rN
            }));
          null === (HN = NN.metrics) || void 0 === HN || HN.histogram(BN, rN, {
            unit: "ms",
            attributes: TN
          })
        } catch (NN) {
          hL.error("Failed to record network metric", NN)
        }
      },
      iL = () => {},
      wL = (NN, nN) => ie(null == An ? void 0 : An.fetch) ? Kd(An, "fetch", (eN => function() {
        for (var tN = arguments.length, ON = new Array(tN), VN = 0; VN < tN; VN++) ON[VN] = arguments[VN];
        const uN = RL(),
          KN = eN.apply(this, ON);
        if (!nN()) return KN;
        try {
          var HN, FN, fN;
          const [eN, tN] = ON, VN = gL(null !== (HN = null !== (FN = null == tN ? void 0 : tN.method) && void 0 !== FN ? FN : null == eN ? void 0 : eN.method) && void 0 !== HN ? HN : "GET", null !== (fN = null == eN ? void 0 : eN.url) && void 0 !== fN ? fN : eN);
          return KN.then((eN => (JL(NN, VN, null == eN ? void 0 : eN.status, uN, nN, void 0, !0), eN)), (eN => {
            throw JL(NN, VN, void 0, uN, nN, eN), eN
          }))
        } catch (NN) {
          return hL.error("Failed to observe fetch", NN), KN
        }
      })) : iL,
      ZL = (NN, nN) => {
        var eN;
        const tN = null == An || null === (eN = An.XMLHttpRequest) || void 0 === eN ? void 0 : eN.prototype;
        if (!tN) return iL;
        const ON = new WeakMap,
          VN = Kd(tN, "open", (NN => function() {
            for (var nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
            try {
              (() => gf.has(this))() || ON.set(this, gL(eN[0], eN[1]))
            } catch (NN) {
              hL.error("Failed to observe XHR open", NN)
            }
            return NN.apply(this, eN)
          })),
          uN = Kd(tN, "send", (eN => function() {
            let tN;
            try {
              const eN = ON.get(this);
              if (eN && nN()) {
                const ON = RL();
                tN = () => {
                  this.removeEventListener("loadend", tN), JL(NN, eN, this.status, ON, nN)
                }, qu(this, "loadend", tN)
              }
            } catch (NN) {
              hL.error("Failed to observe XHR send", NN)
            }
            try {
              for (var VN = arguments.length, uN = new Array(VN), KN = 0; KN < VN; KN++) uN[KN] = arguments[KN];
              return eN.apply(this, uN)
            } catch (NN) {
              throw tN && this.removeEventListener("loadend", tN), NN
            }
          }));
        return () => {
          VN(), uN()
        }
      },
      bL = new WeakMap,
      GL = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      sL = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function cL(NN) {
      if (NN) return !0 === NN ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== NN.intent,
        model: !1 !== NN.model
      }
    }

    function oL(NN, nN) {
      return {}.hasOwnProperty.call(NN, nN)
    }

    function yL(NN, nN) {
      const eN = Object.create(NN);
      return nN && Object.defineProperty(eN, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: nN
      }), eN
    }

    function CL(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!Ge(NN)) return;
      const tN = NN.trim();
      return tN ? (eN ? function(NN, nN) {
        return function(NN) {
          return NN.length >= 10240 && (yV.test(NN) || function(NN) {
            const nN = DV.exec(NN);
            if (!nN) return !1;
            let eN;
            try {
              eN = decodeURIComponent(NN.slice(nN[0].length))
            } catch (NN) {
              return !1
            }
            return pV.test(eN.replace(/[\r\n]/g, ""))
          }(NN) || MV.test(NN) && CV.test(NN))
        }(NN) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(NN, nN, eN) {
          const tN = 4 * eN.maxStringLength;
          if (NN.length > tN) {
            const ON = nN(NN.slice(0, function(NN, nN) {
              let eN = nN;
              for (; eN > 0 && !kV.test(NN[eN - 1]);) eN--;
              return eN
            }(NN, tN)));
            if (ON.length >= 2 * eN.maxStringLength) return ON + eN.truncationSuffix
          }
          return nN(NN)
        }(NN, (NN => function(NN) {
          return ru(NN, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(NN) {
          let nN = NN.replace(EV, " ");
          return nN = nN.replace(mV, oV), nN = nN.replace(WV, oV), nN = nN.replace(zV, `$1${oV}`), nN = nN.replace(AV, Bu), nN = nN.replace(qV, oV), nN = nN.replace(nu, `$1${oV}`), nN = nN.replace(eu, `$1${oV}`), nN
        }(du(NN)))), nN)
      }(tN, sL) : tN).slice(0, nN) : void 0
    }

    function ML(NN) {
      try {
        return we(NN) && !0 === NN.isError
      } catch (NN) {
        return !1
      }
    }
    const DL = {
        featureFlags: class extends Wd {
          constructor(NN) {
            const nN = new qd(NN.config, NN._shouldDisableFlags());
            super(nN), this.name = ir, this._instance = NN, this._mutableConfigSource = nN
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(NN, nN) {
            this._mutableConfigSource.update(NN, nN), this._onConfigUpdated()
          }
        }
      },
      pL = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var NN;
            return !!(null === (NN = this._lazyLoadedSessionRecording) || void 0 === NN ? void 0 : NN.isStarted)
          }
          get status() {
            var NN, nN;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (NN = null === (nN = this._lazyLoadedSessionRecording) || void 0 === nN ? void 0 : nN.status) && void 0 !== NN ? NN : this._recordingStatus
          }
          constructor(NN) {
            if (this._instance = NN, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = Bd, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var NN, nN;
                if (!(null == ee ? void 0 : ee.visibilityState) || "visible" === ee.visibilityState) return !0;
                const eN = null == An || null === (NN = An.performance) || void 0 === NN || null === (nN = NN.getEntriesByType) || void 0 === nN ? void 0 : nN.call(NN, "visibility-state");
                return !(null == eN ? void 0 : eN.length) || eN.some((NN => "visible" === NN.name))
              })(), this._onVisibilityChange = () => {
                var NN, nN;
                "visible" === (null == ee ? void 0 : ee.visibilityState) && (this._documentWasEverVisible = !0, null === (NN = this._lazyLoadedSessionRecording) || void 0 === NN || null === (nN = NN.setDocumentWasEverVisible) || void 0 === nN || nN.call(NN, !0))
              }, !this._instance.sessionManager) throw Td.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == ee ? void 0 : ee.addEventListener) && qu(ee, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: NN = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var nN;
            this._sessionRecordingDisposed = !0, null == ee || null === (nN = ee.removeEventListener) || void 0 === nN || nN.call(ee, "visibilitychange", this._onVisibilityChange), NN ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var NN;
            const nN = !!(null === (NN = this._instance.get_property("$session_recording_remote_config")) || void 0 === NN ? void 0 : NN.enabled),
              eN = !this._config.disable_session_recording,
              tN = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return An && nN && eN && !tN
          }
          startIfEnabledOrStop(NN) {
            var nN;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (nN = this._lazyLoadedSessionRecording) || void 0 === nN ? void 0 : nN.isStarted)) return;
            const eN = !be(Object.assign) && !be(Array.from);
            this._isRecordingEnabled && eN ? (this._lazyLoadAndStart(NN), Td.info("starting")) : (this._recordingStatus = Bd, this.stopRecording())
          }
          _lazyLoadAndStart(NN) {
            var nN, eN;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = jd), (null == fe || null === (nN = fe.__PosthogExtensions__) || void 0 === nN || null === (nN = nN.rrweb) || void 0 === nN ? void 0 : nN.record) && (null === (eN = fe.__PosthogExtensions__) || void 0 === eN ? void 0 : eN.initSessionRecording)) this._onScriptLoaded(NN);
              else {
                var tN, ON;
                const nN = this._instance.sessionManager;
                null === (tN = fe.__PosthogExtensions__) || void 0 === tN || null === (ON = tN.loadExternalDependency) || void 0 === ON || ON.call(tN, this._instance, this._scriptName, (eN => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === nN) return eN ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), Td.error("could not load recorder", eN)) : void this._onScriptLoaded(NN);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var NN, nN;
            null === (NN = this._persistFlagsOnSessionListener) || void 0 === NN || NN.call(this), this._persistFlagsOnSessionListener = void 0, null === (nN = this._lazyLoadedSessionRecording) || void 0 === nN || nN.stop()
          }
          _discardRecording() {
            let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var nN, eN;
            null === (nN = this._persistFlagsOnSessionListener) || void 0 === nN || nN.call(this), this._persistFlagsOnSessionListener = void 0, null === (eN = this._lazyLoadedSessionRecording) || void 0 === eN || eN.discard({
              discardProducerEvents: NN
            })
          }
          _resetSampling() {
            var NN, nN;
            null === (NN = this._persistence) || void 0 === NN || NN.unregister("$session_is_sampled"), null === (nN = this._persistence) || void 0 === nN || nN.unregister("$replay_sample_rate")
          }
          _validateSampleRate(NN, nN) {
            if (oe(NN)) return null;
            const eN = ye(NN) ? NN : parseFloat(NN);
            return "number" != typeof(tN = eN) || !Number.isFinite(tN) || 0 > tN || tN > 1 ? (Td.warn(`${nN} must be between 0 and 1. Ignoring invalid value:`, NN), null) : eN;
            var tN
          }
          _persistRemoteConfig(NN) {
            if (this._persistence) {
              var nN, eN;
              const tN = this._persistence,
                ON = () => {
                  var nN;
                  const eN = !1 === NN.sessionRecording ? void 0 : NN.sessionRecording,
                    ON = this._validateSampleRate(null === (nN = this._config.session_recording) || void 0 === nN ? void 0 : nN.sampleRate, "session_recording.sampleRate"),
                    VN = this._validateSampleRate(null == eN ? void 0 : eN.sampleRate, "remote config sampleRate"),
                    uN = null != ON ? ON : VN;
                  oe(uN) && this._resetSampling();
                  const KN = null == eN ? void 0 : eN.minimumDurationMilliseconds;
                  tN.register({
                    [xN]: JO(JO({
                      cache_timestamp: Date.now(),
                      enabled: !!eN
                    }, eN), {}, {
                      networkPayloadCapture: JO({
                        capturePerformance: NN.capturePerformance
                      }, null == eN ? void 0 : eN.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == eN ? void 0 : eN.recordCanvas,
                        fps: null == eN ? void 0 : eN.canvasFps,
                        quality: null == eN ? void 0 : eN.canvasQuality
                      },
                      sampleRate: uN,
                      minimumDurationMilliseconds: be(KN) ? null : KN,
                      endpoint: null == eN ? void 0 : eN.endpoint,
                      triggerMatchType: null == eN ? void 0 : eN.triggerMatchType,
                      masking: null == eN ? void 0 : eN.masking,
                      urlTriggers: null == eN ? void 0 : eN.urlTriggers,
                      version: null == eN ? void 0 : eN.version,
                      triggerGroups: null == eN ? void 0 : eN.triggerGroups
                    })
                  })
                };
              ON(), null === (nN = this._persistFlagsOnSessionListener) || void 0 === nN || nN.call(this), this._persistFlagsOnSessionListener = null === (eN = this._instance.sessionManager) || void 0 === eN ? void 0 : eN.onSessionId(ON)
            }
          }
          onRemoteConfig(NN) {
            const nN = NN.ok ? NN.config : void 0;
            return nN && "sessionRecording" in nN ? !1 === nN.sessionRecording ? (this._persistRemoteConfig(nN), void this._discardRecording()) : (this._persistRemoteConfig(nN), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [Cn]: !0
            }), Td.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(NN) {
            let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var eN;
            (null === (eN = this._lazyLoadedSessionRecording) || void 0 === eN ? void 0 : eN.log) ? this._lazyLoadedSessionRecording.log(NN, nN): Td.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var NN, nN;
            const eN = null === (NN = this._instance) || void 0 === NN || null === (NN = NN.persistence) || void 0 === NN ? void 0 : NN.get_property(xN);
            return (null == eN || null === (nN = eN.scriptConfig) || void 0 === nN ? void 0 : nN.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const NN = this._instance.get_property(xN);
            if (!NN) return !1;
            let nN;
            try {
              nN = "object" == typeof NN ? NN : JSON.parse(NN)
            } catch (NN) {
              return Td.warn("persisted remote config for session recording is invalid and will be ignored", NN), !1
            }
            return !oe(nN.cache_timestamp) && 36e5 >= Date.now() - nN.cache_timestamp
          }
          _onScriptLoaded(NN) {
            var nN, eN, tN;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (nN = fe.__PosthogExtensions__) || void 0 === nN ? void 0 : nN.initSessionRecording)) return Td.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [yn]: !0
              });
              var ON;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (ON = fe.__PosthogExtensions__) || void 0 === ON ? void 0 : ON.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", Td.info("persisted remote config is stale, requesting fresh config before starting"), void new UF(this._instance).load()
              }
              this._recordingStatus = jd, null === (eN = (tN = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === eN || eN.call(tN, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(NN)
            } else this._recordingStatus = Bd
          }
          onRRwebEmit(NN) {
            var nN, eN;
            null === (nN = this._lazyLoadedSessionRecording) || void 0 === nN || null === (eN = nN.onRRwebEmit) || void 0 === eN || eN.call(nN, NN)
          }
          overrideLinkedFlag() {
            var NN, nN;
            this._lazyLoadedSessionRecording || null === (nN = this._persistence) || void 0 === nN || nN.register({
              $replay_override_linked_flag: !0
            }), null === (NN = this._lazyLoadedSessionRecording) || void 0 === NN || NN.overrideLinkedFlag()
          }
          overrideSampling() {
            var NN, nN;
            this._lazyLoadedSessionRecording || null === (nN = this._persistence) || void 0 === nN || nN.register({
              $replay_override_sampling: !0
            }), null === (NN = this._lazyLoadedSessionRecording) || void 0 === NN || NN.overrideSampling()
          }
          overrideTrigger(NN) {
            var nN, eN;
            this._lazyLoadedSessionRecording || null === (eN = this._persistence) || void 0 === eN || eN.register({
              ["url" === NN ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (nN = this._lazyLoadedSessionRecording) || void 0 === nN || nN.overrideTrigger(NN)
          }
          get sdkDebugProperties() {
            var NN;
            const nN = {};
            for (const tN of hd) {
              var eN;
              const NN = null === (eN = this._instance.sessionPersistence) || void 0 === eN ? void 0 : eN.get_property(tN);
              be(NN) || (nN[tN] = NN)
            }
            return JO(JO({}, nN), (null === (NN = this._lazyLoadedSessionRecording) || void 0 === NN ? void 0 : NN.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(NN, nN) {
            var eN;
            return !!(null === (eN = this._lazyLoadedSessionRecording) || void 0 === eN ? void 0 : eN.tryAddCustomEvent(NN, nN))
          }
          flushBeforeIdentityReset() {
            var NN, nN;
            null === (NN = this._lazyLoadedSessionRecording) || void 0 === NN || null === (nN = NN.flushBeforeIdentityReset) || void 0 === nN || nN.call(NN)
          }
        }
      },
      vL = {
        autocapture: class extends ed {
          constructor(NN) {
            super(new td(NN)), this.instance = NN
          }
        },
        historyAutocapture: class {
          constructor(NN) {
            this._isFlushingPageview = !1, this._instance = NN, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const NN = this._getCaptureOptions();
            return !!(NN.path || NN.search || this._shouldCaptureHashChanges(NN))
          }
          startIfEnabled() {
            this.isEnabled && (ku.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, ku.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            An && An.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(NN) {
            var nN;
            if (!An || (null === (nN = An.history[NN]) || void 0 === nN ? void 0 : nN.__posthog_wrapped__)) return;
            const eN = this;
            Kd(An.history, NN, (nN => function(tN, ON, VN) {
              var uN;
              eN._isUrlChanging(VN) && eN._flushPendingPageview(), nN.call(this, tN, ON, VN), eN._capturePageview(NN, !eN._isFlushingPageview && "popstate" !== (null == An || null === (uN = An.event) || void 0 === uN ? void 0 : uN.type))
            }))
          }
          _getCurrentLocation() {
            const NN = null == An ? void 0 : An.location;
            if (null == NN ? void 0 : NN.pathname) return {
              pathname: NN.pathname,
              search: NN.search,
              hash: NN.hash
            }
          }
          _getCaptureOptions() {
            const NN = this._instance.config.capture_pageview;
            return "history_change" === NN ? {
              path: !0
            } : we(NN) ? NN : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(NN) {
            const nN = this._getCaptureOptions(),
              eN = this._lastLocation;
            return !(!eN || !(nN.path && NN.pathname !== eN.pathname || nN.search && NN.search !== eN.search || this._shouldCaptureHashChanges(nN) && NN.hash !== eN.hash))
          }
          _capturePageview(NN) {
            let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              nN || this._flushPendingPageview();
              const eN = this._getCurrentLocation();
              if (!eN) return;
              if (this._hasLocationChanged(eN)) {
                const eN = () => this._instance.capture(mn, {
                  navigation_type: NN
                });
                nN ? (this._pendingPageview = eN, Promise.resolve().then((() => this._flushPendingPageview()))) : eN()
              }
              this._lastLocation = eN
            } catch (nN) {
              ku.error(`Error capturing ${NN} pageview`, nN)
            }
          }
          _isUrlChanging(NN) {
            var nN, eN;
            return !(oe(NN) || !An) && (null === (nN = UH(String(NN))) || void 0 === nN ? void 0 : nN.href) !== (null === (eN = An.location) || void 0 === eN ? void 0 : eN.href)
          }
          _flushPendingPageview() {
            const NN = this._pendingPageview;
            if (NN) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                NN()
              } catch (NN) {
                ku.error("Error capturing deferred pageview", NN)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const NN = () => {
              this._capturePageview("popstate")
            };
            qu(An, "popstate", NN), this._popstateListener = () => {
              An && An.removeEventListener("popstate", NN)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const NN = () => {
              this._capturePageview("hashchange")
            };
            qu(An, "hashchange", NN), this._hashchangeListener = () => {
              An && An.removeEventListener("hashchange", NN)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(NN) {
            var nN;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = NN, this._enabledServerSide = !!(null === (nN = this.instance.persistence) || void 0 === nN ? void 0 : nN.props[DN]), this.rageclicks = new zr(NN.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let NN = 5e3;
            return we(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (NN = this._config.capture_heatmaps.flush_interval_milliseconds), NN
          }
          get isEnabled() {
            return oe(this._config.capture_heatmaps) ? oe(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              Rd.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var NN;
              clearInterval(null !== (NN = this._flushInterval) && void 0 !== NN ? NN : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(NN) {
            if (!NN.ok) return;
            const nN = NN.config;
            if (!("heatmaps" in nN)) return;
            const eN = !!nN.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [DN]: eN
            }), this._enabledServerSide = eN, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const NN = this._buffer;
            return this._buffer = void 0, NN
          }
          _onDeadClick(NN) {
            Xd(NN.originalEvent) && this._onClick(NN.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == ee ? void 0 : ee.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            An && ee && (this._flushHandler = this._flush.bind(this), qu(An, En, this._flushHandler), this._onClickHandler = NN => this._onClick(NN || (null == An ? void 0 : An.event)), qu(ee, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = NN => this._onMouseMove(NN || (null == An ? void 0 : An.event)), qu(ee, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new wH(this.instance, JH, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), qu(ee, gN, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var NN;
            An && ee && (this._flushHandler && An.removeEventListener(En, this._flushHandler), this._onClickHandler && ee.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && ee.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && ee.removeEventListener(gN, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (NN = this._deadClicksCapture) || void 0 === NN || NN.stop(), this._initialized = !1)
          }
          _getProperties(NN, nN) {
            const eN = this.instance.scrollManager.scrollY(),
              tN = this.instance.scrollManager.scrollX(),
              ON = this.instance.scrollManager.scrollElement(),
              VN = function(NN, nN, eN) {
                let tN = NN;
                for (; tN && yK(tN) && !CK(tN, "body");) {
                  if (tN === eN) return !1;
                  let KN;
                  try {
                    var ON, VN, uN;
                    KN = null === (ON = null !== (VN = null === (uN = tN.ownerDocument) || void 0 === uN ? void 0 : uN.defaultView) && void 0 !== VN ? VN : An) || void 0 === ON ? void 0 : ON.getComputedStyle(tN).position
                  } catch (NN) {
                    return !1
                  }
                  if (je(nN, KN)) return !0;
                  tN = aK(tN)
                }
                return !1
              }(UK(NN), ["fixed", "sticky"], ON);
            return {
              x: NN.clientX + (VN ? 0 : tN),
              y: NN.clientY + (VN ? 0 : eN),
              target_fixed: VN,
              type: nN
            }
          }
          _onClick(NN) {
            let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var eN;
            if (oK(NN.target) || !Xd(NN)) return;
            const tN = this._getProperties(NN, nN);
            (null === (eN = this.rageclicks) || void 0 === eN ? void 0 : eN.isRageClick(NN.clientX, NN.clientY, (new Date).getTime())) && OH(UK(NN), this.instance.config.rageclick) && this._capture(JO(JO({}, tN), {}, {
              type: "rageclick"
            })), this._capture(tN)
          }
          _onMouseMove(NN) {
            !oK(NN.target) && Xd(NN) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(NN, "mousemove"))
            }), 500))
          }
          _capture(NN) {
            if (!An) return;
            const nN = this._config.disable_capture_url_hashes ? BO(An.location.href) : An.location.href,
              eN = this._config.custom_personal_data_properties,
              tN = this._config.mask_personal_data_properties ? [...aH, ...eN || []] : [],
              ON = lH(nN, tN, EH);
            this._buffer = this._buffer || {}, this._buffer[ON] || (this._buffer[ON] = []), this._buffer[ON].push(NN)
          }
          _flush() {
            this._buffer && !Ze(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: wH,
        webVitalsAutocapture: class {
          constructor(NN) {
            var nN;
            this._instance = NN, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", JO({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((NN, nN) => JO(JO({}, NN), {}, {
                [`$web_vitals_${nN.name}_event`]: JO({}, nN),
                [`$web_vitals_${nN.name}_value`]: nN.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = NN => {
              var nN;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, oe(null == NN ? void 0 : NN.name) || oe(null == NN ? void 0 : NN.value)) return void Fd.error("Invalid metric received", NN);
              const eN = "string" == typeof NN.navigationURL ? NN.navigationURL : void 0,
                tN = this._maskedURL(eN);
              if (be(tN)) return;
              const ON = ye(NN.navigationId) || "string" == typeof NN.navigationId ? `navigation:${NN.navigationId}` : `url:${tN}`;
              if (this._maxAllowedValue && NN.value >= this._maxAllowedValue) return void Fd.error("Ignoring metric with value >= " + this._maxAllowedValue, NN);
              this._buffer.navigationKey !== ON && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), be(this._buffer.navigationKey) && (this._buffer.navigationKey = ON, this._buffer.url = tN), this._buffer.firstMetricTimestamp = be(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const VN = null === (nN = this._instance.sessionManager) || void 0 === nN ? void 0 : nN.checkAndGetSessionAndWindowId(!0),
                uN = JO(JO(JO({}, NN), eN ? {
                  navigationURL: tN
                } : {}), {}, {
                  $current_url: tN,
                  timestamp: Date.now()
                });
              if (delete uN.entries, we(NN.attribution) && this.attributionMetrics.indexOf(NN.name) > -1) {
                const nN = {};
                for (const eN of Ld) {
                  const tN = "url" === eN && "string" == typeof NN.attribution[eN] ? this._maskedURL(NN.attribution[eN]) : NN.attribution[eN];
                  be(tN) || (nN[eN] = tN)
                }
                uN.attribution = nN
              } else delete uN.attribution;
              be(VN) || (uN.$session_id = VN.sessionId, uN.$window_id = VN.windowId), this._buffer.metrics.push(uN), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let NN, nN, eN, tN, ON = !1;
              const VN = fe.__PosthogExtensions__,
                uN = null == VN ? void 0 : VN.postHogWebVitalsCallbacksByFlavor,
                KN = (null == uN ? void 0 : uN[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && be(uN) ? null == VN ? void 0 : VN.postHogWebVitalsCallbacks : void 0);
              if (!be(KN)) {
                const VN = KN.withoutAttribution,
                  uN = this.attributionMetrics;
                ON = !be(VN), NN = uN.indexOf("LCP") > -1 ? KN.onLCP : (null == VN ? void 0 : VN.onLCP) || KN.onLCP, nN = uN.indexOf("CLS") > -1 ? KN.onCLS : (null == VN ? void 0 : VN.onCLS) || KN.onCLS, eN = uN.indexOf("FCP") > -1 ? KN.onFCP : (null == VN ? void 0 : VN.onFCP) || KN.onFCP, tN = uN.indexOf("INP") > -1 ? KN.onINP : (null == VN ? void 0 : VN.onINP) || KN.onINP
              }
              if (!(NN && nN && eN && tN)) return void Fd.error("web vitals callbacks not loaded - not starting");
              const HN = {
                  reportSoftNavs: this.useSoftNavs
                },
                FN = ON && this.attributionMetrics.indexOf("INP") > -1 ? JO(JO({}, HN), {}, {
                  includeProcessedEventEntries: !1
                }) : HN;
              this.allowedMetrics.indexOf("LCP") > -1 && NN(this._addToBuffer.bind(this), HN), this.allowedMetrics.indexOf("CLS") > -1 && nN(this._addToBuffer.bind(this), HN), this.allowedMetrics.indexOf("FCP") > -1 && eN(this._addToBuffer.bind(this), HN), this.allowedMetrics.indexOf("INP") > -1 && tN(this._addToBuffer.bind(this), FN), this._initialized = !0
            }, this._enabledServerSide = !!(null === (nN = this._instance.persistence) || void 0 === nN ? void 0 : nN.props[SN]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var NN, nN;
            const eN = we(this._perfConfig) ? null === (NN = this._perfConfig) || void 0 === NN ? void 0 : NN.web_vitals_allowed_metrics : void 0;
            return oe(eN) ? (null === (nN = this._instance.persistence) || void 0 === nN ? void 0 : nN.props.$web_vitals_allowed_metrics) || rd : eN
          }
          get flushToCaptureTimeoutMs() {
            return (we(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const NN = we(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return Me(NN) ? NN ? rd : [] : Je(NN) ? NN : dd
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const NN = we(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != NN && NN
          }
          get _maxAllowedValue() {
            const NN = we(this._perfConfig) && ye(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : fd;
            return NN > 0 && 6e4 >= NN ? fd : NN
          }
          get isEnabled() {
            const NN = null == te ? void 0 : te.protocol;
            if ("http:" !== NN && "https:" !== NN) return Fd.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const nN = we(this._perfConfig) ? this._perfConfig.web_vitals : Me(this._perfConfig) ? this._perfConfig : void 0;
            return Me(nN) ? nN : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (Fd.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(NN) {
            if (!NN.ok) return;
            const nN = NN.config;
            if (!("capturePerformance" in nN)) return;
            const eN = we(nN.capturePerformance) && !!nN.capturePerformance.web_vitals,
              tN = we(nN.capturePerformance) ? nN.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [SN]: eN
            }), this._instance.persistence.register({
              [lN]: tN
            })), this._enabledServerSide = eN, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(NN) {
            var nN;
            const eN = fe.__PosthogExtensions__,
              tN = this._callbackFlavor,
              ON = null == eN ? void 0 : eN.postHogWebVitalsCallbacksByFlavor;
            (null == ON ? void 0 : ON[tN]) || "web-vitals" === tN && be(ON) && (null == eN ? void 0 : eN.postHogWebVitalsCallbacks) ? NN() : null == eN || null === (nN = eN.loadExternalDependency) || void 0 === nN || nN.call(eN, this._instance, tN, (nN => {
              nN ? Fd.error("failed to load script", nN) : NN()
            }))
          }
          _maskedURL(NN) {
            const nN = NN || (null == An ? void 0 : An.location.href);
            if (!nN) return void Fd.error("Could not determine current URL");
            const eN = this._instance.config.disable_capture_url_hashes ? BO(nN) : nN,
              tN = this._instance.config.custom_personal_data_properties,
              ON = this._instance.config.mask_personal_data_properties ? [...aH, ...tN || []] : [];
            return lH(eN, ON, EH)
          }
        }
      },
      IL = {
        exceptionObserver: class {
          constructor(NN) {
            var nN;
            this._startCapturing = () => {
              var NN;
              if (!An || !this.isEnabled || !(null === (NN = fe.__PosthogExtensions__) || void 0 === NN ? void 0 : NN.errorWrappingFunctions)) return;
              const nN = fe.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                eN = fe.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                tN = fe.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = nN(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = eN(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = tN(this.captureException.bind(this)))
              } catch (NN) {
                Od.error("failed to start", NN), this._stopCapturing()
              }
            }, this._instance = NN, this._remoteEnabled = !!(null === (nN = this._instance.persistence) || void 0 === nN ? void 0 : nN.props[pN]), this._rateLimiter = new qe(JO(JO({}, function() {
              let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var nN, eN, tN, ON;
              return {
                refillRate: null !== (nN = null !== (eN = NN.exceptionRateLimiterRefillRate) && void 0 !== eN ? eN : NN.__exceptionRateLimiterRefillRate) && void 0 !== nN ? nN : 1,
                bucketSize: null !== (tN = null !== (ON = NN.exceptionRateLimiterBucketSize) && void 0 !== ON ? ON : NN.__exceptionRateLimiterBucketSize) && void 0 !== tN ? tN : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: Od
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const NN = this._instance.config.capture_exceptions;
            let nN = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return we(NN) ? nN = JO(JO({}, nN), NN) : (be(NN) ? this._remoteEnabled : NN) && (nN = JO(JO({}, nN), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), nN
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (Od.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(NN) {
            var nN, eN, tN;
            (null === (nN = fe.__PosthogExtensions__) || void 0 === nN ? void 0 : nN.errorWrappingFunctions) ? NN(): null === (eN = fe.__PosthogExtensions__) || void 0 === eN || null === (tN = eN.loadExternalDependency) || void 0 === tN || tN.call(eN, this._instance, "exception-autocapture", (nN => {
              if (nN) return Od.error("failed to load script", nN);
              NN()
            }))
          }
          _stopCapturing() {
            var NN, nN, eN;
            null === (NN = this._unwrapOnError) || void 0 === NN || NN.call(this), this._unwrapOnError = void 0, null === (nN = this._unwrapUnhandledRejection) || void 0 === nN || nN.call(this), this._unwrapUnhandledRejection = void 0, null === (eN = this._unwrapConsoleError) || void 0 === eN || eN.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(NN) {
            if (!NN.ok) return;
            const nN = NN.config;
            "autocaptureExceptions" in nN && (this._remoteEnabled = !!nN.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [pN]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(NN) {
            try {
              var nN, eN, tN;
              const ON = null !== (nN = null == NN || null === (eN = NN.$exception_list) || void 0 === eN || null === (eN = eN[0]) || void 0 === eN ? void 0 : eN.type) && void 0 !== nN ? nN : "Exception";
              if (this._rateLimiter.consumeRateLimit(ON)) return void Od.info("Skipping exception capture because of client rate limiting.", {
                exception: ON
              });
              null === (tN = this._instance.exceptions) || void 0 === tN || tN.sendExceptionEvent(NN)
            } catch (NN) {}
          }
        },
        exceptions: class {
          constructor(NN) {
            var nN, eN;
            this._suppressionRules = [], this._errorPropertiesBuilder = new cO([new qO, new HV, new NV, new AO, new uV, new VV, new eV, new KV], function(NN) {
              for (var nN = arguments.length, eN = new Array(nN > 1 ? nN - 1 : 0), tN = 1; tN < nN; tN++) eN[tN - 1] = arguments[tN];
              return function(nN) {
                let tN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const ON = [],
                  VN = nN.split("\n"),
                  uN = Math.min(VN.length, tN + 1e3),
                  KN = [];
                for (let fN = tN; uN > fN; fN++) {
                  const nN = VN[fN];
                  if (nN.length > 1024) continue;
                  const tN = lO.test(nN) ? nN.replace(lO, "$1") : nN;
                  if (!tN.match(/\S*Error: /)) {
                    for (const nN of eN) {
                      const eN = nN(tN, NN);
                      if (eN) {
                        ON.push(eN);
                        const NN = aO(ON);
                        if (NN) {
                          for (let nN = KN.length - 1; nN >= 0; nN--) {
                            const eN = KN[nN];
                            if (NN.start >= eN.start + eN.length) break;
                            KN.pop()
                          }
                          KN.push(NN)
                        }
                        break
                      }
                    }
                    if (WO(ON, KN) >= 50) break
                  }
                }
                const HN = [...KN].sort(((NN, nN) => nN.start - NN.start)),
                  FN = HN[HN.length - 1];
                if (FN) {
                  const NN = EO(ON, FN);
                  ON.splice(FN.start - NN, NN);
                  for (const nN of HN) nN.start -= NN
                }
                for (const NN of HN) PO(ON, NN);
                return KN.some((NN => 0 === NN.start && ON.length === NN.length)) && function(NN) {
                    const nN = NN.map((NN => `${NN.function}|${NN.filename}|${NN.lineno}|${NN.colno}|${NN.module}`));
                    let eN = 0;
                    for (let tN = 1; nN.length > tN; tN++) zO(nN, tN, eN) && (eN = tN);
                    NN.push(...NN.splice(0, eN))
                  }(ON),
                  function(NN) {
                    if (!NN.length) return [];
                    const nN = Array.from(NN);
                    return nN.reverse(), nN.slice(0, 50).map((NN => {
                      return JO(JO({}, NN), {}, {
                        filename: NN.filename || (eN = nN, eN[eN.length - 1] || {}).filename,
                        function: NN.function || "?"
                      });
                      var eN
                    }))
                  }(ON)
              }
            }("web:javascript", SO, QO)), this._instance = NN, this._suppressionRules = null !== (nN = null === (eN = this._instance.persistence) || void 0 === eN ? void 0 : eN.get_property("$error_tracking_suppression_rules")) && void 0 !== nN ? nN : [], this._exceptionStepsConfig = LV(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new BV(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = LV(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(NN) {
            var nN, eN, tN;
            if (!NN.ok) return;
            const ON = NN.config;
            if (!("errorTracking" in ON)) return;
            const VN = null !== (nN = null === (eN = ON.errorTracking) || void 0 === eN ? void 0 : eN.suppressionRules) && void 0 !== nN ? nN : [],
              uN = null === (tN = ON.errorTracking) || void 0 === tN ? void 0 : tN.captureExtensionExceptions;
            this._suppressionRules = VN, this._instance.persistence && this._instance.persistence.register({
              [vN]: this._suppressionRules,
              [IN]: uN
            })
          }
          get _captureExtensionExceptions() {
            var NN;
            const nN = !!this._instance.get_property(IN),
              eN = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (NN = null != eN ? eN : nN) && void 0 !== NN && NN
          }
          buildProperties(NN, nN) {
            return this._errorPropertiesBuilder.buildFromUnknown(NN, {
              syntheticException: null == nN ? void 0 : nN.syntheticException,
              mechanism: {
                handled: null == nN ? void 0 : nN.handled
              }
            })
          }
          addExceptionStep(NN, nN) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!Ge(NN) || 0 === NN.trim().length) return void NL.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: eN,
                droppedKeys: tN
              } = function(NN) {
                if (!NN) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const nN = [];
                return {
                  sanitizedProperties: Object.keys(NN).reduce(((eN, tN) => rV.has(tN) ? (nN.push(tN), eN) : (eN[tN] = NN[tN], eN)), {}),
                  droppedKeys: nN
                }
              }(this._coerceExceptionStepProperties(nN));
              tN.length > 0 && NL.warn("Ignoring reserved exception step fields", {
                droppedKeys: tN
              }), this._exceptionStepsBuffer.add(JO({
                [FV]: NN,
                [fV]: (new Date).toISOString()
              }, eN))
            } catch (NN) {
              NL.error("Failed to add exception step. Ignoring breadcrumb.", NN)
            }
          }
          sendExceptionEvent(NN) {
            try {
              const nN = NN.$exception_list;
              if (this._isExceptionList(nN)) {
                if (this._matchesSuppressionRule(nN)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void NL.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(nN)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void NL.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(nN)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void NL.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(nN)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void NL.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const eN = this._exceptionStepsConfig.enabled && oe(NN.$exception_steps) ? this._addBufferedExceptionSteps(NN) : NN,
                tN = function() {
                  if ("u" > typeof process) {
                    var NN;
                    const nN = null === (NN = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === NN ? void 0 : NN.trim();
                    if (nN) return nN
                  }
                  const nN = globalThis._posthogReleaseId;
                  return "string" == typeof nN && nN.length > 0 ? nN : void 0
                }();
              tN && (eN.$release_id = tN);
              try {
                const NN = this._instance.capture("$exception", eN, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return NN && this._exceptionStepsBuffer.clear(), NN
              } catch (NN) {
                return Ad(NN) || NL.error("Failed to capture exception event. Dropping this exception.", NN), void this._exceptionStepsBuffer.clear()
              }
            } catch (NN) {
              return void(Ad(NN) || NL.error("Failed to process exception event. Ignoring this exception.", NN))
            }
          }
          _addBufferedExceptionSteps(NN) {
            try {
              const nN = this._exceptionStepsBuffer.getAttachable();
              return 0 === nN.length ? NN : JO(JO({}, NN), {}, {
                $exception_steps: nN
              })
            } catch (ON) {
              return NL.error("Failed to read buffered exception steps. Capturing exception without steps.", ON), NN
            }
          }
          _addDroppedExceptionStep(NN) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [FV]: NN,
              [fV]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(NN) {
            return we(NN) ? JO({}, NN) : {}
          }
          _getExceptionStepsConfig() {
            var NN, nN;
            return null !== (NN = null === (nN = this._instance.config.error_tracking) || void 0 === nN ? void 0 : nN.exception_steps) && void 0 !== NN ? NN : {}
          }
          _matchesSuppressionRule(NN) {
            if (0 === NN.length) return !1;
            try {
              const nN = NN.reduce(((NN, nN) => {
                let {
                  type: eN,
                  value: tN
                } = nN;
                return Ge(eN) && eN.length > 0 && NN.$exception_types.push(eN), Ge(tN) && tN.length > 0 && NN.$exception_values.push(tN), NN
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((NN => {
                const eN = NN.values.map((NN => {
                  const eN = Kr[NN.operator],
                    tN = nN[NN.key];
                  if (!eN || !tN) return !1;
                  const ON = Je(NN.value) ? NN.value : [NN.value];
                  return ON.length > 0 && eN(ON, tN)
                }));
                return "OR" === NN.type ? eN.some(Boolean) : eN.every(Boolean)
              }))
            } catch (NN) {
              return NL.warn("Failed to evaluate suppression rules. Capturing the exception.", NN), !1
            }
          }
          _isExtensionException(NN) {
            const nN = NN.flatMap((NN => {
                var nN, eN;
                return null !== (nN = null === (eN = NN.stacktrace) || void 0 === eN ? void 0 : eN.frames) && void 0 !== nN ? nN : []
              })),
              eN = nN.filter((NN => {
                let {
                  filename: nN
                } = NN;
                return !!nN && tL.some((NN => nN.startsWith(NN)))
              }));
            return 0 !== eN.length && (!eN.every((NN => {
              let {
                filename: nN
              } = NN;
              return !!nN && nN.startsWith(nL)
            })) || NN.some((NN => {
              let {
                type: nN,
                value: eN
              } = NN;
              return "NoResponse" === nN || Ge(eN) && eL.some((NN => {
                let {
                  value: nN,
                  exact: tN
                } = NN;
                return tN ? eN === nN : eN.includes(nN)
              }))
            })) && !nN.some((NN => {
              let {
                in_app: nN,
                filename: eN
              } = NN;
              return nN && !(null == eN ? void 0 : eN.startsWith(nL))
            })))
          }
          _isInjectedBrowserScriptException(NN) {
            return NN.some((NN => {
              let {
                value: nN
              } = NN;
              return Ge(nN) && OL.some((NN => nN.includes(NN)))
            }))
          }
          _isPostHogException(NN) {
            if (NN.length > 0) {
              var nN, eN, tN, ON;
              const VN = null !== (nN = null === (eN = NN[0].stacktrace) || void 0 === eN ? void 0 : eN.frames) && void 0 !== nN ? nN : [],
                uN = VN[VN.length - 1];
              return null !== (tN = null == uN || null === (ON = uN.filename) || void 0 === ON ? void 0 : ON.includes("posthog.com/static")) && void 0 !== tN && tN
            }
            return !1
          }
          _isExceptionList(NN) {
            return !oe(NN) && Je(NN)
          }
        }
      },
      SL = JO({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(NN) {
            this._productTourManager = null, this._cachedTours = null, this._instance = NN
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(NN) {
            if (!NN.ok) return;
            const nN = NN.config;
            if ("productTours" in nN) {
              var eN, tN;
              if (this._persistence && this._persistence.register({
                  [UN]: !!nN.productTours
                }), !gd(this._instance)) return !this._productTourManager && oe(null === (eN = this._persistence) || void 0 === eN ? void 0 : eN.props.ph_product_tours) || Yd.info("product tours disabled; stopping and clearing cached tours"), null === (tN = this._productTourManager) || void 0 === tN || tN.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && gd(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(NN) {
            var nN, eN, tN;
            (null === (nN = fe.__PosthogExtensions__) || void 0 === nN ? void 0 : nN.generateProductTours) ? NN(): null === (eN = fe.__PosthogExtensions__) || void 0 === eN || null === (tN = eN.loadExternalDependency) || void 0 === tN || tN.call(eN, this._instance, "product-tours", (nN => {
              nN ? Yd.error("Could not load product tours script", nN) : NN()
            }))
          }
          _startProductTours() {
            var NN;
            !this._productTourManager && (null === (NN = fe.__PosthogExtensions__) || void 0 === NN ? void 0 : NN.generateProductTours) && (this._productTourManager = fe.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(NN) {
            let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (Je(this._cachedTours) && !nN) return void NN(this._cachedTours, {
              isLoaded: !0
            });
            const eN = this._persistence;
            if (eN) {
              const tN = eN.props[rn];
              if (Je(tN) && !nN) return this._cachedTours = tN, void NN(tN, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: nN => {
                if (!gd(this._instance)) return void NN([], {
                  isLoaded: !0
                });
                const tN = nN.statusCode;
                if (200 !== tN || !nN.json) {
                  const eN = `Product Tours API could not be loaded, status: ${tN}`;
                  return 0 === tN ? nN.error || Yd.warn(eN) : Yd.error(eN), void NN([], {
                    isLoaded: !1,
                    error: eN
                  })
                }
                const ON = Je(nN.json.product_tours) ? nN.json.product_tours : [];
                this._cachedTours = ON, eN && eN.register({
                  [rn]: ON
                }), NN(ON, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(NN) {
            oe(this._productTourManager) ? NN([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(NN)
          }
          showProductTour(NN) {
            var nN;
            null === (nN = this._productTourManager) || void 0 === nN || nN.showTourById(NN)
          }
          previewTour(NN) {
            this._productTourManager ? this._productTourManager.previewTour(NN) : this._loadScript((() => {
              var nN;
              this._startProductTours(), null === (nN = this._productTourManager) || void 0 === nN || nN.previewTour(NN)
            }))
          }
          dismissProductTour() {
            var NN;
            null === (NN = this._productTourManager) || void 0 === NN || NN.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var NN;
            null === (NN = this._productTourManager) || void 0 === NN || NN.nextStep()
          }
          previousStep() {
            var NN;
            null === (NN = this._productTourManager) || void 0 === NN || NN.previousStep()
          }
          clearCache() {
            var NN;
            this._cachedTours = null, null === (NN = this._persistence) || void 0 === NN || NN.unregister("ph_product_tours")
          }
          resetTour(NN) {
            var nN;
            null === (nN = this._productTourManager) || void 0 === nN || nN.resetTour(NN)
          }
          resetAllTours() {
            var NN;
            null === (NN = this._productTourManager) || void 0 === NN || NN.resetAllTours()
          }
          cancelPendingTour(NN) {
            var nN;
            null === (nN = this._productTourManager) || void 0 === nN || nN.cancelPendingTour(NN)
          }
        }
      }, DL),
      kL = {
        siteApps: class {
          constructor(NN) {
            this._instance = NN, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(NN, nN) {
            if (!nN) return;
            const eN = this.globalsForEvent(nN);
            this._bufferedInvocations.push(eN), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var NN;
            return null === (NN = fe._POSTHOG_REMOTE_CONFIG) || void 0 === NN || null === (NN = NN[this._instance.config.token]) || void 0 === NN ? void 0 : NN.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const NN = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                NN(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(NN) {
            var nN, eN, tN, ON, VN, uN, KN;
            if (!NN) throw new Error("Event payload is required");
            const HN = {},
              FN = this._instance.get_property("$groups") || [],
              fN = this._instance.get_property("$stored_group_properties") || {};
            for (const [LN, BN] of Object.entries(fN)) HN[LN] = {
              id: FN[LN],
              type: LN,
              properties: BN
            };
            const {
              $set_once: rN,
              $set: dN
            } = NN;
            return {
              event: JO(JO({}, cV(NN, Jd)), {}, {
                properties: JO(JO(JO({}, NN.properties), dN ? {
                  $set: JO(JO({}, null !== (nN = null === (eN = NN.properties) || void 0 === eN ? void 0 : eN.$set) && void 0 !== nN ? nN : {}), dN)
                } : {}), rN ? {
                  $set_once: JO(JO({}, null !== (tN = null === (ON = NN.properties) || void 0 === ON ? void 0 : ON.$set_once) && void 0 !== tN ? tN : {}), rN)
                } : {}),
                elements_chain: null !== (VN = null === (uN = NN.properties) || void 0 === uN ? void 0 : uN.$elements_chain) && void 0 !== VN ? VN : "",
                distinct_id: null === (KN = NN.properties) || void 0 === KN ? void 0 : KN.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: HN
            }
          }
          _prepareElementForSiteApp(NN) {
            var nN;
            const eN = null === (nN = NN.tagName) || void 0 === nN ? void 0 : nN.toLowerCase();
            return "style" === eN && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(NN) || (wd.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === eN && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(NN) || (wd.error("prepare_external_dependency_script returned null"), null) : NN
          }
          _patchSiteAppElementInsertionMethods() {
            var NN, nN, eN, tN, ON, VN, uN, KN;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const HN = null == ee ? void 0 : ee.defaultView,
              FN = null == HN || null === (NN = HN.Node) || void 0 === NN ? void 0 : NN.prototype;
            if (!HN || !FN) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const fN = [],
              rN = this,
              dN = new WeakSet,
              LN = (NN, nN, eN) => {
                if (!(null == NN ? void 0 : NN[nN])) return;
                const tN = NN[nN];
                NN[nN] = eN(tN), fN.push((() => {
                  NN[nN] = tN
                }))
              },
              BN = NN => {
                if (dN.has(NN)) return NN;
                const nN = rN._prepareElementForSiteApp(NN);
                return nN && dN.add(nN), nN
              },
              jN = NN => NN.map((NN => "string" == typeof NN ? NN : BN(NN))).filter((NN => !ce(NN)));
            return LN(FN, "appendChild", (NN => function(nN) {
              const eN = BN(nN);
              return eN ? NN.call(this, eN) : nN
            })), LN(FN, "insertBefore", (NN => function(nN, eN) {
              const tN = BN(nN);
              return tN ? NN.call(this, tN, eN) : nN
            })), LN(FN, "replaceChild", (NN => function(nN, eN) {
              const tN = BN(nN);
              return tN ? NN.call(this, tN, eN) : eN
            })), [null === (nN = HN.Element) || void 0 === nN ? void 0 : nN.prototype, null === (eN = HN.Document) || void 0 === eN ? void 0 : eN.prototype, null === (tN = HN.DocumentFragment) || void 0 === tN ? void 0 : tN.prototype].forEach((NN => {
              LN(NN, "append", (NN => function() {
                for (var nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
                return NN.apply(this, jN(eN))
              })), LN(NN, "prepend", (NN => function() {
                for (var nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
                return NN.apply(this, jN(eN))
              }))
            })), [null === (ON = HN.Element) || void 0 === ON ? void 0 : ON.prototype, null === (VN = HN.CharacterData) || void 0 === VN ? void 0 : VN.prototype, null === (uN = HN.DocumentType) || void 0 === uN ? void 0 : uN.prototype].forEach((NN => {
              LN(NN, "before", (NN => function() {
                for (var nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
                return NN.apply(this, jN(eN))
              })), LN(NN, "after", (NN => function() {
                for (var nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
                return NN.apply(this, jN(eN))
              })), LN(NN, "replaceWith", (NN => function() {
                for (var nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
                const ON = jN(eN);
                return eN.length && !ON.length ? void 0 : NN.apply(this, ON)
              }))
            })), LN(null === (KN = HN.Element) || void 0 === KN ? void 0 : KN.prototype, "insertAdjacentElement", (NN => function(nN, eN) {
              const tN = BN(eN);
              return tN ? NN.call(this, nN, tN) : null
            })), this._restoreSiteAppElementPatches = () => {
              fN.forEach((NN => NN())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let NN = !1;
            return () => {
              var nN;
              NN || (NN = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (nN = this._restoreSiteAppElementPatches) || void 0 === nN || nN.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(NN) {
            let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const eN = this._patchSiteAppElementInsertionMethods();
            try {
              const tN = NN(eN);
              return nN && eN(), tN
            } catch (NN) {
              throw eN(), NN
            }
          }
          setupSiteApp(NN) {
            const nN = this.apps[NN.id],
              eN = () => {
                var eN;
                !nN.errored && this._bufferedInvocations.length && (wd.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${NN.id}`), this._bufferedInvocations.forEach((NN => this._runWithPreparedSiteAppElements((() => {
                  var eN;
                  return null === (eN = nN.processEvent) || void 0 === eN ? void 0 : eN.call(nN, NN)
                })))), nN.processedBuffer = !0), Object.values(this.apps).every((NN => NN.processedBuffer || NN.errored)) && (null === (eN = this._stopBuffering) || void 0 === eN || eN.call(this))
              };
            let tN = !1;
            const ON = ON => {
              nN.errored = !ON, nN.loaded = !0, wd.info(`Site app with id ${NN.id} ${ON?"loaded":"errored"}`), tN && eN()
            };
            try {
              const {
                processEvent: eN
              } = this._runWithPreparedSiteAppElements((nN => NN.init({
                posthog: this._instance,
                callback(NN) {
                  nN(), ON(NN)
                }
              })), !1);
              eN && (nN.processEvent = eN), tN = !0
            } catch (nN) {
              wd.error(Zd + NN.id, nN), ON(!1)
            }
            if (tN && nN.loaded) try {
              eN()
            } catch (eN) {
              wd.error(`Error while processing buffered events PostHog app with config id ${NN.id}`, eN), nN.errored = !0
            }
          }
          _setupSiteApps() {
            const NN = this.siteAppLoaders || [];
            for (const nN of NN) this.apps[nN.id] = {
              id: nN.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const nN of NN) this.setupSiteApp(nN)
          }
          _onCapturedEvent(NN) {
            if (0 === Object.keys(this.apps).length) return;
            const nN = this.globalsForEvent(NN);
            for (const eN of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var NN;
                return null === (NN = eN.processEvent) || void 0 === NN ? void 0 : NN.call(eN, nN)
              }))
            } catch (nN) {
              wd.error(`Error while processing event ${NN.event} for site app ${eN.id}`, nN)
            }
          }
          onRemoteConfig(NN) {
            var nN, eN, tN;
            if (null === (nN = this.siteAppLoaders) || void 0 === nN ? void 0 : nN.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (NN => this._onCapturedEvent(NN)))) : void wd.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (eN = this._stopBuffering) || void 0 === eN || eN.call(this), !NN.ok) return;
            const ON = NN.config;
            if (null === (tN = ON.siteApps) || void 0 === tN ? void 0 : tN.length)
              if (this.isEnabled)
                for (const {
                    id: KN,
                    url: HN
                  }
                  of ON.siteApps) {
                  var VN, uN;
                  fe[`__$$ph_site_app_${KN}`] = this._instance, null === (VN = fe.__PosthogExtensions__) || void 0 === VN || null === (uN = VN.loadSiteApp) || void 0 === uN || uN.call(VN, this._instance, HN, (NN => {
                    if (NN) return wd.error(Zd + KN, NN)
                  }))
                } else wd.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      UL = {
        tracingHeaders: class {
          constructor(NN) {
            this._instance = NN, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const NN = this._syncHostnamesForPatch();
              var nN, eN;
              NN ? (be(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (nN = fe.__PosthogExtensions__) || void 0 === nN || null === (nN = nN.tracingHeadersPatchFns) || void 0 === nN ? void 0 : nN._patchXHR(NN, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), be(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (eN = fe.__PosthogExtensions__) || void 0 === eN || null === (eN = eN.tracingHeadersPatchFns) || void 0 === eN ? void 0 : eN._patchFetch(NN, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(NN) {
            var nN, eN, tN;
            (null === (nN = fe.__PosthogExtensions__) || void 0 === nN ? void 0 : nN.tracingHeadersPatchFns) ? NN(): null === (eN = fe.__PosthogExtensions__) || void 0 === eN || null === (tN = eN.loadExternalDependency) || void 0 === tN || tN.call(eN, this._instance, "tracing-headers", (nN => {
              if (nN) return Hd.error("failed to load script", nN);
              NN()
            }))
          }
          _getConfiguredHostnames() {
            var NN, nN;
            return null !== (NN = null !== (nN = this._instance.config.tracing_headers) && void 0 !== nN ? nN : this._instance.config.addTracingHeaders) && void 0 !== NN ? NN : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const NN = this._getConfiguredHostnames();
            return Je(NN) ? (Je(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...NN) : this._hostnamesForPatch = [...NN], NN.length > 0 ? this._hostnamesForPatch : void 0) : (Je(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = NN || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var NN, nN;
            null === (NN = this._restoreXHRPatch) || void 0 === NN || NN.call(this), null === (nN = this._restoreFetchPatch) || void 0 === nN || nN.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      QL = JO({
        surveys: class extends cd {
          constructor(NN) {
            var nN;
            super(new pd(NN), (nN = NN, {
              get projectToken() {
                return nN.config.token
              },
              kv: new Dd(nN)
            })), this._instance = NN
          }
          _sendSurveysRequest(NN, nN) {
            const eN = nN.query ? Gf(NN, nN.query) : NN;
            return new Promise((NN => {
              var tN;
              this._instance._send_request({
                method: nN.method,
                url: this._instance.requestRouter.endpointFor(null !== (tN = nN.target) && void 0 !== tN ? tN : "api", eN),
                data: nN.body,
                headers: nN.headers,
                timeout: nN.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: nN.transport,
                compression: nN.compression,
                timestampMode: nN.sentAt,
                callback: NN
              })
            }))
          }
        }
      }, DL),
      lL = {
        toolbar: class {
          constructor(NN) {
            this.instance = NN
          }
          _setToolbarState(NN) {
            fe.ph_toolbar_state = NN
          }
          _getToolbarState() {
            var NN;
            return null !== (NN = fe.ph_toolbar_state) && void 0 !== NN ? NN : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var tN, ON;
            if (Au(this.instance.config)) return !1;
            if (!An || !ee) return !1;
            NN = null !== (tN = NN) && void 0 !== tN ? tN : An.location, eN = null !== (ON = eN) && void 0 !== ON ? ON : An.history;
            try {
              if (!nN) {
                try {
                  An.localStorage.setItem("test", "test"), An.localStorage.removeItem("test")
                } catch (NN) {
                  return !1
                }
                nN = null == An ? void 0 : An.localStorage
              }
              const tN = vd || xH(NN.hash, "__posthog") || xH(NN.hash, "state");
              let ON;
              const VN = tN ? jO((() => JSON.parse(atob(decodeURIComponent(tN))))) || jO((() => JSON.parse(decodeURIComponent(tN)))) : null;
              return VN && "ph_authorize" === VN.action ? (ON = VN, ON.source = "url", ON && Object.keys(ON).length > 0 && (VN.desiredHash ? NN.hash = VN.desiredHash : eN ? eN.replaceState(eN.state, "", NN.pathname + NN.search) : NN.hash = "")) : (ON = JSON.parse(nN.getItem(Id) || "{}"), ON.source = "localstorage", delete ON.userIntent), !(!ON.token || this.instance.config.token !== ON.token || (this.loadToolbar(ON), 0))
            } catch (NN) {
              return !1
            }
          }
          _callLoadToolbar(NN) {
            const nN = fe.ph_load_toolbar || fe.ph_load_editor;
            !oe(nN) && ie(nN) ? nN(NN, this.instance) : Sd.warn("No toolbar load function found")
          }
          loadToolbar(NN) {
            const nN = !!(null == ee ? void 0 : ee.getElementById("__POSTHOG_TOOLBAR__"));
            if (!An || nN) return !1;
            const eN = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              tN = JO(JO({
                token: this.instance.config.token
              }, NN), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, eN ? {
                instrument: !1
              } : {});
            if (An.localStorage.setItem(Id, JSON.stringify(JO(JO({}, tN), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(tN);
            else if (0 === this._getToolbarState()) {
              var ON, VN;
              this._setToolbarState(1), null === (ON = fe.__PosthogExtensions__) || void 0 === ON || null === (VN = ON.loadExternalDependency) || void 0 === VN || VN.call(ON, this.instance, "toolbar", (NN => {
                if (NN) return Sd.error("[Toolbar] Failed to load", NN), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(tN)
              })), qu(An, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(tN)
              }))
            }
            return !0
          }
          _loadEditor(NN) {
            return this.loadToolbar(NN)
          }
          maybeLoadEditor() {
            let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(NN, nN, eN)
          }
        }
      },
      xL = JO({
        experiments: class NN {
          get _config() {
            return this._instance.config
          }
          constructor(nN) {
            var eN = this;
            this._instance = nN, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let nN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              eN.getWebExperiments((nN => {
                NN._logInfo("retrieved web experiments from the server"), eN._flagToExperiments = new Map, nN.forEach((nN => {
                  if (nN.feature_flag_key) {
                    var tN;
                    eN._flagToExperiments && (NN._logInfo("setting flag key ", nN.feature_flag_key, " to web experiment ", nN), null === (tN = eN._flagToExperiments) || void 0 === tN || tN.set(nN.feature_flag_key, nN));
                    const ON = eN._instance.getFeatureFlag(nN.feature_flag_key);
                    Ge(ON) && nN.variants[ON] && eN._applyTransforms(nN.name, ON, nN.variants[ON].transforms)
                  } else if (nN.variants)
                    for (const ON in nN.variants) {
                      const tN = nN.variants[ON];
                      NN._matchesTestVariant(tN, eN._instance) && eN._applyTransforms(nN.name, ON, tN.transforms)
                    }
                }))
              }), nN)
            }, this._instance.onFeatureFlags((NN => {
              this.onFeatureFlags(NN)
            }))
          }
          initialize() {}
          onFeatureFlags(nN) {
            if (this._is_bot()) NN._logInfo(VL);
            else if (!this._config.disable_web_experiments) {
              if (oe(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              NN._logInfo("applying feature flags", nN), nN.forEach((NN => {
                var nN;
                if (this._flagToExperiments && (null === (nN = this._flagToExperiments) || void 0 === nN ? void 0 : nN.has(NN))) {
                  var eN;
                  const nN = this._instance.getFeatureFlag(NN),
                    tN = null === (eN = this._flagToExperiments) || void 0 === eN ? void 0 : eN.get(NN);
                  nN && (null == tN ? void 0 : tN.variants[nN]) && this._applyTransforms(tN.name, nN, tN.variants[nN].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const nN = NN.getWindowLocation();
            if (null == nN ? void 0 : nN.search) {
              const eN = QH(null == nN ? void 0 : nN.search, "__experiment_id"),
                tN = QH(null == nN ? void 0 : nN.search, "__experiment_variant");
              eN && tN && (NN._logInfo(`previewing web experiments ${eN} && ${tN}`), this.getWebExperiments((NN => {
                this._showPreviewWebExperiment(parseInt(eN), tN, NN)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(NN, nN, eN) {
            if (this._config.disable_web_experiments && !eN) return NN([]);
            const tN = this._instance.get_property("$web_experiments");
            if (tN && !nN) return NN(tN);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: nN => NN(200 === nN.statusCode && nN.json && nN.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(nN, eN, tN) {
            const ON = tN.filter((NN => NN.id === nN));
            ON && ON.length > 0 && (NN._logInfo(`Previewing web experiment [${ON[0].name}] with variant [${eN}]`), this._applyTransforms(ON[0].name, eN, ON[0].variants[eN].transforms))
          }
          static _matchesTestVariant(nN, eN) {
            return !oe(nN.conditions) && NN._matchUrlConditions(nN, eN) && NN._matchUTMConditions(nN)
          }
          static _matchUrlConditions(nN, eN) {
            var tN;
            if (oe(nN.conditions) || oe(null === (tN = nN.conditions) || void 0 === tN ? void 0 : tN.url)) return !0;
            const ON = NN.getWindowLocation();
            if (ON) {
              var VN, uN, KN;
              const NN = cK(eN, ON.href);
              return !(null === (VN = nN.conditions) || void 0 === VN ? void 0 : VN.url) || uL[null !== (uN = null === (KN = nN.conditions) || void 0 === KN ? void 0 : KN.urlMatchType) && void 0 !== uN ? uN : "icontains"](nN.conditions.url, NN)
            }
            return !1
          }
          static getWindowLocation() {
            return null == An ? void 0 : An.location
          }
          static _matchUTMConditions(NN) {
            var nN;
            if (oe(NN.conditions) || oe(null === (nN = NN.conditions) || void 0 === nN ? void 0 : nN.utm)) return !0;
            const eN = WH();
            if (eN.utm_source) {
              var tN, ON, VN, uN, KN, HN, FN, fN;
              const nN = !(null === (tN = NN.conditions) || void 0 === tN || null === (tN = tN.utm) || void 0 === tN ? void 0 : tN.utm_campaign) || (null === (ON = NN.conditions) || void 0 === ON || null === (ON = ON.utm) || void 0 === ON ? void 0 : ON.utm_campaign) == eN.utm_campaign,
                rN = !(null === (VN = NN.conditions) || void 0 === VN || null === (VN = VN.utm) || void 0 === VN ? void 0 : VN.utm_source) || (null === (uN = NN.conditions) || void 0 === uN || null === (uN = uN.utm) || void 0 === uN ? void 0 : uN.utm_source) == eN.utm_source,
                dN = !(null === (KN = NN.conditions) || void 0 === KN || null === (KN = KN.utm) || void 0 === KN ? void 0 : KN.utm_medium) || (null === (HN = NN.conditions) || void 0 === HN || null === (HN = HN.utm) || void 0 === HN ? void 0 : HN.utm_medium) == eN.utm_medium,
                LN = !(null === (FN = NN.conditions) || void 0 === FN || null === (FN = FN.utm) || void 0 === FN ? void 0 : FN.utm_term) || (null === (fN = NN.conditions) || void 0 === fN || null === (fN = fN.utm) || void 0 === fN ? void 0 : fN.utm_term) == eN.utm_term;
              return nN && dN && LN && rN
            }
            return !1
          }
          static _logInfo(NN) {
            for (var nN = arguments.length, eN = new Array(nN > 1 ? nN - 1 : 0), tN = 1; tN < nN; tN++) eN[tN - 1] = arguments[tN];
            ku.info(`[WebExperiments] ${NN}`, eN)
          }
          _applyTransforms(nN, eN, tN) {
            this._is_bot() ? NN._logInfo(VL) : "control" !== eN ? tN.forEach((tN => {
              if (tN.selector) {
                var ON;
                NN._logInfo(`applying transform of variant ${eN} for experiment ${nN} `, tN);
                const VN = null === (ON = document) || void 0 === ON ? void 0 : ON.querySelectorAll(tN.selector);
                null == VN || VN.forEach((NN => {
                  const nN = NN;
                  tN.html && (nN.innerHTML = tN.html), tN.css && nN.setAttribute("style", tN.css)
                }))
              }
            })) : NN._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return ne && this._instance ? nr(ne, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, DL),
      aL = {
        conversations: class {
          constructor(NN) {
            this._instance = NN, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(NN) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = NN.ok, !NN.ok) return;
            const nN = NN.config.conversations;
            oe(nN) || (Me(nN) ? this._isConversationsEnabled = nN : (this._isConversationsEnabled = nN.enabled, this._remoteConfig = nN), this.loadIfEnabled())
          }
          reset() {
            var NN;
            null === (NN = this._conversationsManager) || void 0 === NN || NN.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (Au(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const NN = null == fe ? void 0 : fe.__PosthogExtensions__;
            if (NN && !be(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const nN = NN.initConversations;
                  if (nN) return this._completeInitialization(nN), void(this._isInitializing = !1);
                  const eN = NN.loadExternalDependency;
                  if (!eN) return void this._handleLoadError(Qn);
                  eN(this._instance, "conversations", (nN => {
                    nN || !NN.initConversations ? this._handleLoadError("Could not load conversations script", nN) : this._completeInitialization(NN.initConversations), this._isInitializing = !1
                  }))
                } catch (NN) {
                  this._handleLoadError("Error initializing conversations", NN), this._isInitializing = !1
                }
              } else KL.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(NN) {
            if (this._remoteConfig) try {
              this._conversationsManager = NN(this._remoteConfig, this._instance), this._loadFailed = !1, KL.info("Conversations loaded successfully")
            } catch (NN) {
              this._handleLoadError("Error completing conversations initialization", NN)
            } else KL.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(NN, nN) {
            KL.error(NN, nN), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : KL.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !ce(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : Au(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : be(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? oe(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == fe ? void 0 : fe.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var NN, nN;
            return null !== (NN = null === (nN = this._conversationsManager) || void 0 === nN ? void 0 : nN.isVisible()) && void 0 !== NN && NN
          }
          sendMessage(NN, nN, eN) {
            var tN = this;
            return Pe((function*() {
              return tN._conversationsManager ? tN._conversationsManager.sendMessage(NN, nN, eN) : (KL.warn(HL), null)
            }))()
          }
          getMessages(NN, nN) {
            var eN = this;
            return Pe((function*() {
              return eN._conversationsManager ? eN._conversationsManager.getMessages(NN, nN) : (KL.warn(HL), null)
            }))()
          }
          markAsRead(NN) {
            var nN = this;
            return Pe((function*() {
              return nN._conversationsManager ? nN._conversationsManager.markAsRead(NN) : (KL.warn(HL), null)
            }))()
          }
          getTickets(NN) {
            var nN = this;
            return Pe((function*() {
              return nN._conversationsManager ? nN._conversationsManager.getTickets(NN) : (KL.warn(HL), null)
            }))()
          }
          requestRestoreLink(NN) {
            var nN = this;
            return Pe((function*() {
              return nN._conversationsManager ? nN._conversationsManager.requestRestoreLink(NN) : (KL.warn(HL), null)
            }))()
          }
          restoreFromToken(NN) {
            var nN = this;
            return Pe((function*() {
              return nN._conversationsManager ? nN._conversationsManager.restoreFromToken(NN) : (KL.warn(HL), null)
            }))()
          }
          restoreFromUrlToken() {
            var NN = this;
            return Pe((function*() {
              return NN._conversationsManager ? NN._conversationsManager.restoreFromUrlToken() : (KL.warn(HL), null)
            }))()
          }
          getCurrentTicketId() {
            var NN, nN;
            return null !== (NN = null === (nN = this._conversationsManager) || void 0 === nN ? void 0 : nN.getCurrentTicketId()) && void 0 !== NN ? NN : null
          }
          getWidgetSessionId() {
            var NN, nN;
            return null !== (NN = null === (nN = this._conversationsManager) || void 0 === nN ? void 0 : nN.getWidgetSessionId()) && void 0 !== NN ? NN : null
          }
          _onIdentityChanged() {
            var NN;
            null === (NN = this._conversationsManager) || void 0 === NN || NN.setIdentity()
          }
          _onIdentityCleared() {
            var NN;
            null === (NN = this._conversationsManager) || void 0 === NN || NN.clearIdentity()
          }
        }
      },
      PL = {
        logs: class extends TL {
          constructor(NN) {
            super({
              get() {
                var nN;
                return null == NN || null === (nN = NN.config) || void 0 === nN ? void 0 : nN.logs
              },
              captureHintKey: QN,
              get remoteConfigWillArrive() {
                var nN, eN;
                return !(null === (nN = NN._shouldDisableFlags) || void 0 === nN ? void 0 : nN.call(NN)) || !!(null === (eN = fe._POSTHOG_REMOTE_CONFIG) || void 0 === eN || null === (eN = eN[NN.config.token]) || void 0 === eN ? void 0 : eN.config)
              }
            }, (() => function(NN) {
              var nN;
              const eN = {};
              if (eN.distinctId = NN.get_distinct_id(), NN.sessionManager) {
                const {
                  sessionId: nN,
                  windowId: tN,
                  sessionStartTimestamp: ON,
                  lastActivityTimestamp: VN
                } = NN.sessionManager.checkAndGetSessionAndWindowId(!0);
                eN.sessionId = nN, eN.windowId = tN, oe(ON) || (eN.sessionStartTimestamp = ON), oe(VN) || (eN.lastActivityTimestamp = VN)
              }
              if ((null == fe || null === (nN = fe.location) || void 0 === nN ? void 0 : nN.href) && (eN.currentUrl = NN.config.disable_capture_url_hashes ? BO(fe.location.href) : fe.location.href), NN.featureFlags) {
                const nN = NN.featureFlags.getFlags();
                nN && nN.length > 0 && (eN.activeFeatureFlags = nN)
              }
              return eN
            }(NN))), this._instance = NN, this.name = wr, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const NN = Uu("[logs]"),
              nN = null == fe ? void 0 : fe.__PosthogExtensions__;
            if (!nN) return void NN.error("PostHog Extensions not found.");
            const eN = nN.loadExternalDependency;
            if (eN) return NN => {
              eN(this._instance, "logs", (eN => {
                const tN = nN.logs;
                NN(eN, (null == tN ? void 0 : tN.initializeLogs) ? {
                  initialize: NN => tN.initializeLogs(NN),
                  replay(NN, nN) {
                    var eN;
                    return null === (eN = tN.replayConsoleBuffer) || void 0 === eN ? void 0 : eN.call(tN, NN, nN)
                  }
                } : void 0)
              }))
            };
            NN.error(Qn)
          }
        }
      },
      EL = {
        metrics: class {
          constructor(NN) {
            this._instance = NN, this._logger = Uu("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var NN;
            if (this._disposed) return;
            const nN = !!(null === (NN = this._instance.config.metrics) || void 0 === NN ? void 0 : NN.network);
            nN && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (NN => {
              let nN = !0;
              const eN = () => nN ? (NN => {
                  var nN;
                  const eN = null === (nN = NN.config.metrics) || void 0 === nN ? void 0 : nN.network;
                  return !0 === eN ? {} : eN || void 0
                })(NN) : void 0,
                tN = wL(NN, eN),
                ON = ZL(NN, eN);
              return () => {
                nN = !1, tN(), ON()
              }
            })(this._instance) : !nN && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var NN;
            const nN = null === (NN = this._instance) || void 0 === NN || null === (NN = NN.config) || void 0 === NN ? void 0 : NN.metrics;
            var eN;
            return this._core && this._resolvedFrom === nN || (null === (eN = this._core) || void 0 === eN || eN.reset(), this._resolvedFrom = nN, this._core = new Iu(this._createHost(), function(NN) {
              var nN, eN, tN, ON, VN;
              const uN = null == NN ? void 0 : NN.resourceAttributes;
              return {
                serviceName: null !== (nN = null == uN ? void 0 : uN["service.name"]) && void 0 !== nN ? nN : null == NN ? void 0 : NN.serviceName,
                serviceVersion: null !== (eN = null == uN ? void 0 : uN["service.version"]) && void 0 !== eN ? eN : null == NN ? void 0 : NN.serviceVersion,
                environment: null !== (tN = null == uN ? void 0 : uN["deployment.environment"]) && void 0 !== tN ? tN : null == NN ? void 0 : NN.environment,
                resourceAttributes: uN,
                beforeSend: null == NN ? void 0 : NN.beforeSend,
                flushIntervalMs: null !== (ON = null == NN ? void 0 : NN.flushIntervalMs) && void 0 !== ON ? ON : 1e4,
                maxSeriesPerFlush: null !== (VN = null == NN ? void 0 : NN.maxSeriesPerFlush) && void 0 !== VN ? VN : 1e3
              }
            }(nN), this._logger)), this._core
          }
          count(NN) {
            let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              eN = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(NN, nN, eN)
          }
          gauge(NN, nN, eN) {
            this._getCore().gauge(NN, nN, eN)
          }
          histogram(NN, nN, eN) {
            this._getCore().histogram(NN, nN, eN)
          }
          flush(NN) {
            if (!this._core) return Promise.resolve();
            if (NN) {
              const nN = this._core.drainWindow();
              return nN && this._sendMetricsBatch(nN, NN), Promise.resolve()
            }
            return this._core.flush().catch((NN => this._logger.error("PostHog metrics flush failed:", NN)))
          }
          reset() {
            var NN;
            null === (NN = this._core) || void 0 === NN || NN.reset()
          }
          dispose() {
            var NN, nN;
            this._disposed = !0, null === (NN = this._stopNetworkMetrics) || void 0 === NN || NN.call(this), this._stopNetworkMetrics = void 0, null === (nN = this._core) || void 0 === nN || nN.reset()
          }
          _createHost() {
            const NN = this._instance,
              nN = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !NN.is_capturing()
              },
              _sendMetricsBatch: NN => nN._sendMetricsBatch(NN),
              getLibraryId: () => VN.LIB_NAME,
              getLibraryVersion: () => VN.LIB_VERSION
            }
          }
          _sendMetricsBatch(NN, nN) {
            return new Promise((eN => {
              let tN = !1;
              const ON = NN => {
                  tN || (tN = !0, clearTimeout(VN), eN(NN))
                },
                VN = setTimeout((() => ON({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(JO(JO({
                method: "POST",
                url: this._metricsUrl(),
                data: NN,
                compression: "best-available",
                batchKey: "metrics"
              }, nN && {
                transport: nN
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(NN) {
                  const nN = NN.statusCode;
                  if (nN >= 200 && 300 > nN) ON({
                    kind: "ok"
                  });
                  else if (413 === nN) ON({
                    kind: "too-large"
                  });
                  else if (0 !== nN && 408 !== nN && 429 !== nN && 500 > nN) ON({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${nN}`)
                  });
                  else {
                    var eN;
                    ON({
                      kind: "retry-later",
                      error: null !== (eN = NN.error) && void 0 !== eN ? eN : new Error(`metrics request failed with status ${nN}`)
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
      mL = {
        webMCP: class {
          constructor(NN) {
            this._instance = NN, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const NN = null == ee ? void 0 : ee.modelContext;
            if (!NN || !ie(NN.registerTool)) return;
            const nN = bL.get(NN);
            if (nN) return nN.instances.add(this._instance), void(this._isPatched = !0);
            const eN = {
                instances: new Set([this._instance])
              },
              tN = NN.registerTool,
              ON = this;
            Kd(NN, "registerTool", (NN => {
              const nN = NN;
              return function(NN) {
                let tN = NN;
                for (var VN = arguments.length, uN = new Array(VN > 1 ? VN - 1 : 0), KN = 1; KN < VN; KN++) uN[KN - 1] = arguments[KN];
                try {
                  tN = ON._wrapTool(NN, eN)
                } catch (eN) {
                  return nN.call(this, NN, ...uN)
                }
                return nN.call(this, tN, ...uN)
              }
            })), NN.registerTool !== tN && (bL.set(NN, eN), this._isPatched = !0)
          }
          _wrapTool(NN, nN) {
            if (!NN || !ie(NN.execute)) return NN;
            const eN = NN.execute,
              tN = this,
              {
                tool: ON,
                injected: VN
              } = function(NN, nN) {
                const eN = {
                    intent: !1,
                    model: !1
                  },
                  tN = NN.inputSchema;
                if (! function(NN) {
                    return !!be(NN) || we(NN) && Object.keys(NN).every((NN => GL.has(NN) || NN.startsWith("x-"))) && !0 !== NN.additionalProperties && !we(NN.additionalProperties) && (!NN.type || "object" === NN.type) && (!NN.properties || we(NN.properties)) && (!NN.required || Je(NN.required))
                  }(tN)) return {
                  tool: yL(NN),
                  injected: eN
                };
                const ON = (null == tN ? void 0 : tN.properties) || {},
                  VN = NN => oL(ON, NN) || Je(null == tN ? void 0 : tN.required) && tN.required.includes(NN);
                if (eN.intent = nN.intent && !VN("context"), eN.model = nN.model && !VN("llm_model"), !eN.intent && !eN.model) return {
                  tool: yL(NN),
                  injected: eN
                };
                const uN = JO({}, ON),
                  KN = Je(null == tN ? void 0 : tN.required) ? [...tN.required] : [];
                return eN.intent && (uN.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, KN.includes("context") || KN.push("context")), eN.model && (uN.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, KN.includes("llm_model") || KN.push("llm_model")), {
                  tool: yL(NN, JO(JO({}, tN), {}, {
                    type: (null == tN ? void 0 : tN.type) || "object",
                    properties: uN,
                    required: KN
                  })),
                  injected: eN
                }
              }(NN, function(NN) {
                const nN = {
                  intent: !1,
                  model: !1
                };
                for (const eN of NN.instances) {
                  const NN = cL(eN.config.capture_webmcp);
                  nN.intent || (nN.intent = !0 === (null == NN ? void 0 : NN.intent)), nN.model || (nN.model = !0 === (null == NN ? void 0 : NN.model))
                }
                return nN
              }(nN));
            return Object.defineProperty(ON, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var uN = arguments.length, KN = new Array(uN), HN = 0; HN < uN; HN++) KN[HN] = arguments[HN];
                const FN = new Date,
                  fN = function(NN, nN) {
                    if (!we(NN)) return {};
                    try {
                      const eN = nN.intent ? CL(NN.context, 2048, !0) : void 0,
                        tN = nN.model ? CL(NN.llm_model, 256) : void 0;
                      return JO(JO({}, eN && "{}" !== eN ? {
                        intent: eN
                      } : {}), tN && "unknown" !== tN.toLowerCase() ? {
                        model: tN
                      } : {})
                    } catch (NN) {
                      return {}
                    }
                  }(KN[0], VN),
                  rN = function(NN, nN) {
                    const eN = NN[0];
                    if (!we(eN)) return NN;
                    try {
                      const tN = nN.intent && oL(eN, "context"),
                        ON = nN.model && oL(eN, "llm_model");
                      if (!tN && !ON) return NN;
                      const VN = JO({}, eN);
                      return tN && delete VN.context, ON && delete VN.llm_model, [VN, ...NN.slice(1)]
                    } catch (nN) {
                      return NN
                    }
                  }(KN, VN);
                let dN;
                try {
                  dN = eN.apply(this === ON ? NN : this, rN)
                } catch (NN) {
                  throw tN._captureToolCall(nN, ON, FN, !0, fN), NN
                }
                return (LN = dN) && "function" == typeof LN.then ? Promise.resolve(dN).then((NN => (tN._captureToolCall(nN, ON, FN, ML(NN), fN), NN)), (NN => {
                  throw tN._captureToolCall(nN, ON, FN, !0, fN), NN
                })) : (tN._captureToolCall(nN, ON, FN, ML(dN), fN), dN);
                var LN
              }
            }), ON
          }
          _captureToolCall(NN, nN, eN, tN, ON) {
            const VN = Date.now() - eN.getTime();
            for (const uN of NN.instances) {
              const KN = cL(uN.config.capture_webmcp);
              if (KN) try {
                uN.capture("$mcp_tool_call", JO(JO({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: nN.name,
                  $mcp_resource_name: nN.name,
                  $mcp_tool_description: nN.description,
                  $mcp_server_name: null == te ? void 0 : te.hostname,
                  $mcp_duration_ms: VN,
                  $mcp_is_error: tN
                }, KN.intent && ON.intent ? {
                  $mcp_intent: ON.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), KN.model && ON.model ? {
                  $mcp_llm_model: ON.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: eN
                })
              } catch (NN) {
                continue
              }
            }
          }
        }
      };
    Wr.__defaultExtensionClasses = JO({}, JO(JO(JO(JO(JO(JO(JO(JO(JO(JO(JO(JO(JO(JO({}, DL), pL), vL), IL), SL), kL), QL), UL), lL), xL), aL), PL), EL), mL));
    const WL = function() {
      VN.SDK_DIST_CHANNEL = "npm";
      const NN = sr[lr] = new Wr;
      return function() {
        function NN() {
          NN.done || (NN.done = !0, Qf = !1, lu(sr, (function(NN) {
            NN._dom_loaded()
          })))
        }(null == ee ? void 0 : ee.addEventListener) ? "complete" === ee.readyState ? NN() : qu(ee, "DOMContentLoaded", NN, {
          capture: !1
        }): An && ku.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), NN
    }()
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);