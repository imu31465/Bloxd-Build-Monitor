export const id = 316;
export const ids = [316];
export const modules = {
  41828: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => cH,
      f: () => Wt
    });
    const kO = "0.9.4",
      LO = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: kO
      };
    var zO = LO;
    const nO = "$early_access_features",
      dO = "$active_feature_flags",
      BO = "$feature_flag_details",
      HO = "$feature_flag_errors",
      QO = "$feature_flag_evaluated_at",
      hO = "$feature_flag_request_id",
      VO = "$minimal_flag_called_events",
      tO = "$enabled_feature_flags",
      gO = "$stored_group_properties",
      wO = "$stored_person_properties",
      bO = "$flag_call_reported",
      DO = "$flag_call_reported_session_id",
      UO = "$feature_flag_payloads",
      RO = "$override_feature_flags",
      KO = "$override_feature_flag_payloads",
      cO = "visibilitychange",
      FO = "$people_distinct_id",
      fO = "distinct_id",
      GO = "$device_id",
      ZO = "$device_model",
      vO = "__alias",
      JO = "__cmpns",
      pO = "$fbc",
      mO = "$fbc_persistence",
      jO = "$fbp",
      sO = "$fbp_persistence",
      oO = "__timers",
      iO = "$autocapture_disabled_server_side",
      lO = "$heatmaps_enabled_server_side",
      TO = "$exception_capture_enabled_server_side",
      uO = "$error_tracking_suppression_rules",
      qO = "$error_tracking_capture_extension_exceptions",
      xO = "$web_vitals_enabled_server_side",
      NO = "$dead_clicks_enabled_server_side",
      IO = "$product_tours_enabled_server_side",
      YO = "$logs_capture_enabled_server_side",
      XO = "$web_vitals_allowed_metrics",
      aO = "$session_recording_remote_config",
      CO = "$session_recording_enabled_server_side",
      PO = "$replay_sample_rate",
      rO = "$replay_override_sampling",
      WO = "$replay_override_linked_flag",
      AO = "$replay_override_url_trigger",
      eO = "$replay_override_event_trigger",
      SO = "$sesid",
      MO = "$session_is_sampled",
      Oy = "$session_past_minimum_duration",
      yy = "$session_recording_url_trigger_activated_session",
      Ey = "$session_recording_event_trigger_activated_session",
      ky = "$debug_first_full_snapshot_timestamp",
      Ly = "$sess_rec_flush_size",
      zy = "$groups",
      ny = "$surveys",
      dy = "$surveys_loaded_at",
      By = "$surveys_activated",
      Hy = "$surveys_activated_session",
      Qy = "$surveys_activated_timestamps",
      hy = "ph_product_tours",
      Vy = "$product_tours_activated",
      ty = "$product_tours_activated_session",
      gy = "$conversations_widget_session_id",
      wy = "$conversations_ticket_id",
      by = "$conversations_widget_state",
      Dy = "$conversations_user_traits",
      Uy = "$user_state",
      Ry = "$client_session_props",
      Ky = "$capture_rate_limit",
      cy = "$initial_campaign_params",
      Fy = "$initial_referrer_info",
      fy = "$initial_person_info",
      Gy = "$epp",
      Zy = "$posthog_cookieless",
      vy = "$cookieless_mode",
      Jy = "$sdk_debug_extensions_init_method",
      py = "$sdk_debug_extensions_init_time_ms",
      my = "$sdk_debug_recording_script_not_loaded",
      jy = "$sdk_debug_replay_stale_config",
      sy = "$sdk_debug_replay_event_trigger_status",
      oy = "$sdk_debug_replay_linked_flag_trigger_status",
      iy = "$sdk_debug_replay_matched_recording_trigger_groups",
      ly = "$sdk_debug_replay_pending_trigger_conditions",
      Ty = "$sdk_debug_replay_remote_trigger_matching_config",
      uy = "$sdk_debug_replay_trigger_groups_count",
      qy = "$sdk_debug_replay_url_trigger_status",
      xy = "$session_recording_start_reason",
      Ny = "PostHog loadExternalDependency extension not found.",
      Iy = "anonymous",
      Yy = "identified",
      Xy = "identified_only",
      ay = "beforeunload",
      Cy = "$pageview",
      Py = "$pageleave",
      ry = "$identify",
      Wy = "$groupidentify",
      Ay = "u" > typeof window ? window : void 0,
      ey = "u" > typeof globalThis ? globalThis : Ay,
      Sy = null == ey ? void 0 : ey.navigator,
      My = null == ey ? void 0 : ey.document,
      OE = null == ey ? void 0 : ey.location,
      yE = null == ey ? void 0 : ey.fetch,
      EE = (null == ey ? void 0 : ey.XMLHttpRequest) && "withCredentials" in new ey.XMLHttpRequest ? ey.XMLHttpRequest : void 0,
      kE = null == ey ? void 0 : ey.AbortController,
      LE = null == ey ? void 0 : ey.CompressionStream,
      zE = null == Sy ? void 0 : Sy.userAgent,
      nE = "undefined" != typeof globalThis ? globalThis : Ay;
    nE && "undefined" == typeof self && (nE.self = nE), nE && "undefined" == typeof File && (nE.File = function() {});
    const dE = null != Ay ? Ay : {};
    var BE = function(OO) {
        return OO.AnonymousId = "anonymous_id", OO.DistinctId = "distinct_id", OO.Props = "props", OO.EnablePersonProcessing = "enable_person_processing", OO.PersonMode = "person_mode", OO.FeatureFlagDetails = "feature_flag_details", OO.FeatureFlags = "feature_flags", OO.FeatureFlagPayloads = "feature_flag_payloads", OO.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", OO.BootstrapFeatureFlags = "bootstrap_feature_flags", OO.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", OO.OverrideFeatureFlags = "override_feature_flags", OO.Queue = "queue", OO.AiQueue = "ai_queue", OO.AiCaptureQueue = "ai_capture_queue", OO.LogsQueue = "logs_queue", OO.OptedOut = "opted_out", OO.SessionId = "session_id", OO.SessionStartTimestamp = "session_start_timestamp", OO.SessionLastTimestamp = "session_timestamp", OO.PersonProperties = "person_properties", OO.GroupProperties = "group_properties", OO.InstalledAppBuild = "installed_app_build", OO.InstalledAppVersion = "installed_app_version", OO.SessionReplay = "session_replay", OO.PushRegistered = "push_registered", OO.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", OO.SurveyLastSeenDate = "survey_last_seen_date", OO.SurveysInProgress = "surveys_in_progress", OO.SurveysSeen = "surveys_seen", OO.Surveys = "surveys", OO.RemoteConfig = "remote_config", OO.FlagsEndpointWasHit = "flags_endpoint_was_hit", OO.DeviceId = "device_id", OO
      }({}),
      HE = function(OO) {
        return OO.GZipJS = "gzip-js", OO.Base64 = "base64", OO
      }({});
    const QE = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      hE = ["token"];

    function VE(OO, yO) {
      return -1 !== OO.indexOf(yO)
    }
    const tE = function(OO) {
        return OO.trim()
      },
      gE = function(OO) {
        return OO.replace(/^\$/, "")
      };

    function wE(OO) {
      var yO;
      const EO = [];
      return null !== (yO = JSON.stringify(OO, (function(OO, yO) {
        if ("bigint" == typeof yO) return yO.toString();
        if ("function" != typeof yO && "symbol" != typeof yO) {
          if (yO instanceof Error) return {
            name: yO.name,
            message: yO.message,
            stack: yO.stack
          };
          if (yO && "object" == typeof yO) {
            for (; EO.length > 0 && EO[EO.length - 1] !== this;) EO.pop();
            if (EO.includes(yO)) return "[Circular]";
            EO.push(yO)
          }
          return yO
        }
      }))) && void 0 !== yO ? yO : "null"
    }
    const bE = Object.prototype,
      DE = bE.hasOwnProperty,
      UE = bE.toString,
      RE = Array.isArray || function(OO) {
        return "[object Array]" === UE.call(OO)
      },
      KE = OO => "function" == typeof OO,
      cE = OO => OO === Object(OO) && !RE(OO),
      FE = OO => {
        if (cE(OO)) {
          for (const yO in OO)
            if (DE.call(OO, yO)) return !1;
          return !0
        }
        return !1
      },
      fE = OO => void 0 === OO,
      GE = OO => "[object String]" == UE.call(OO),
      ZE = OO => GE(OO) && 0 === OO.trim().length,
      vE = OO => null === OO,
      JE = OO => fE(OO) || vE(OO),
      pE = OO => "[object Number]" == UE.call(OO) && OO == OO,
      mE = OO => pE(OO) && OO > 0,
      jE = OO => "[object Boolean]" === UE.call(OO),
      sE = OO => VE(QE, OO),
      oE = OO => VE(hE, OO);

    function iE(OO) {
      return null === OO || "object" != typeof OO
    }

    function lE(OO, yO) {
      return {}.toString.call(OO) === `[object ${yO}]`
    }

    function TE(OO) {
      switch ({}.toString.call(OO)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return qE(OO, Error)
      }
    }

    function uE(OO) {
      return "u" > typeof Event && qE(OO, Event)
    }

    function qE(OO, yO) {
      try {
        return OO instanceof yO
      } catch (OO) {
        return !1
      }
    }
    const xE = [!0, "true", 1, "1", "yes"],
      NE = OO => VE(xE, OO),
      IE = [!1, "false", 0, "0", "no"];

    function YE(OO, yO, EO, kO, LO, zO, nO) {
      try {
        var dO = OO[zO](nO),
          BO = dO.value
      } catch (OO) {
        return void EO(OO)
      }
      dO.done ? yO(BO) : Promise.resolve(BO).then(kO, LO)
    }

    function XE(OO) {
      return function() {
        var yO = this,
          EO = arguments;
        return new Promise((function(kO, LO) {
          var zO = OO.apply(yO, EO);

          function nO(OO) {
            YE(zO, kO, LO, nO, dO, "next", OO)
          }

          function dO(OO) {
            YE(zO, kO, LO, nO, dO, "throw", OO)
          }
          nO(void 0)
        }))
      }
    }
    const aE = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      CE = new Map,
      PE = function(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!OO) return !1;
        const EO = function(OO, yO) {
            let EO = "";
            for (let kO = 0; yO.length > kO; kO++) {
              const OO = yO[kO];
              EO += OO.length + ":" + OO
            }
            return OO.length + ":" + OO + "|" + yO.length + ":" + EO
          }(OO, yO),
          kO = CE.get(EO);
        if (void 0 !== kO) return kO;
        const LO = OO.toLowerCase(),
          zO = aE.concat(yO).some((OO => -1 !== LO.indexOf(OO.toLowerCase())));
        return 256 > CE.size || CE.clear(), CE.set(EO, zO), zO
      };

    function rE(OO, yO, EO, kO, LO) {
      return yO > EO && (kO.warn("min cannot be greater than max."), yO = EO), pE(OO) ? OO > EO ? (kO.warn(" cannot be  greater than max: " + EO + ". Using max value instead."), EO) : yO > OO ? (kO.warn(" cannot be less than min: " + yO + ". Using min value instead."), yO) : OO : (kO.warn(" must be a number. using max or fallback. max: " + EO + ", fallback: " + LO), rE(null != LO ? LO : EO, yO, EO, kO))
    }
    var WE = class {
      constructor(OO) {
        this._buckets = {}, this._onBucketRateLimited = OO._onBucketRateLimited, this._bucketSize = rE(OO.bucketSize, 0, 100, OO._logger), this._refillRate = rE(OO.refillRate, 0, this._bucketSize, OO._logger), this._refillInterval = rE(OO.refillInterval, 0, 864e5, OO._logger)
      }
      _applyRefill(OO, yO) {
        const EO = Math.floor((yO - OO.lastAccess) / this._refillInterval);
        EO > 0 && (OO.tokens = Math.min(OO.tokens + EO * this._refillRate, this._bucketSize), OO.lastAccess = OO.lastAccess + EO * this._refillInterval)
      }
      consumeRateLimit(OO) {
        var yO;
        const EO = Date.now(),
          kO = String(OO);
        let LO = this._buckets[kO];
        return LO ? this._applyRefill(LO, EO) : (LO = {
          tokens: this._bucketSize,
          lastAccess: EO
        }, this._buckets[kO] = LO), 0 === LO.tokens || (LO.tokens--, 0 === LO.tokens && (null === (yO = this._onBucketRateLimited) || void 0 === yO || yO.call(this, OO)), 0 === LO.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const AE = "Mobile",
      eE = "Android",
      SE = "Tablet",
      ME = "Android Tablet",
      Ok = "iPad",
      yk = "Apple Watch",
      Ek = "Safari",
      kk = "BlackBerry",
      Lk = "Samsung Internet",
      zk = "Chrome",
      nk = "Chrome iOS",
      dk = "Internet Explorer",
      Bk = "Internet Explorer Mobile",
      Hk = "Opera",
      Qk = "Microsoft Edge",
      hk = "Firefox",
      Vk = "Firefox iOS",
      tk = "Nintendo",
      gk = "PlayStation",
      wk = "Xbox",
      bk = "Android Mobile",
      Dk = "Mobile Safari",
      Uk = "Windows",
      Rk = "Windows Phone",
      Kk = "Nokia",
      ck = "Ouya",
      Fk = "Generic " + AE.toLowerCase(),
      fk = "Generic " + SE.toLowerCase(),
      Gk = "Konqueror",
      Zk = "Oculus Browser",
      vk = "Vivaldi",
      Jk = "Yandex",
      pk = "Whale",
      mk = "DuckDuckGo",
      jk = "Pale Moon",
      sk = "Waterfox",
      ik = "Brave",
      lk = "Claude",
      Tk = "Codex",
      uk = "ChatGPT",
      qk = "Google Search App",
      xk = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      Nk = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      Ik = new RegExp(wk, "i"),
      Yk = new RegExp("PlayStation \\w+", "i"),
      Xk = new RegExp("Nintendo \\w+", "i"),
      ak = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      Ck = {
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
      Pk = function(OO, yO, EO, kO) {
        yO = yO || "";
        const LO = function(OO) {
          return (null == OO ? void 0 : OO.brave) ? ik : null
        }(EO);
        return LO || ((null == kO ? void 0 : kO.detectGoogleSearchApp) && VE(OO, "GSA/") ? qk : VE(OO, " OPR/") && VE(OO, "Mini") ? "Opera Mini" : VE(OO, " OPR/") ? Hk : ak.test(OO) ? kk : VE(OO, "IEMobile") || VE(OO, "WPDesktop") ? Bk : VE(OO, "OculusBrowser") ? Zk : VE(OO, "SamsungBrowser") ? Lk : VE(OO, "Edge") || VE(OO, "Edg/") ? Qk : VE(OO, "Vivaldi/") ? vk : VE(OO, "YaBrowser/") ? Jk : VE(OO, "Whale/") ? pk : VE(OO, "DuckDuckGo/") || VE(OO, "Ddg/") ? mk : VE(OO, "Claude/") ? lk : VE(OO, "Codex/") ? Tk : VE(OO, "ChatGPT/") ? uk : VE(OO, "FBIOS") ? "Facebook Mobile" : VE(OO, "UCWEB") || VE(OO, "UCBrowser") ? "UC Browser" : VE(OO, "CriOS") ? nk : VE(OO, "CrMo") || VE(OO, zk) ? zk : VE(OO, eE) && VE(OO, Ek) ? bk : VE(OO, "FxiOS") ? Vk : VE(OO.toLowerCase(), Gk.toLowerCase()) ? Gk : VE(OO, "Brave/") ? ik : ((OO, yO) => yO && VE(yO, "Apple") || function(OO) {
          return VE(OO, Ek) && !VE(OO, zk) && !VE(OO, eE)
        }(OO))(OO, yO) ? VE(OO, AE) ? Dk : Ek : VE(OO, "PaleMoon/") ? jk : VE(OO, "Waterfox/") ? sk : VE(OO, hk) ? hk : VE(OO, "MSIE") || VE(OO, "Trident/") ? dk : VE(OO, "Gecko") ? hk : "")
      },
      rk = {
        [Bk]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [Qk]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [zk]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [nk]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [Ek]: [xk],
        [Dk]: [xk],
        [Hk]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [hk]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [Vk]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [Gk]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [kk]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), xk],
        [bk]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [Lk]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [Zk]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [vk]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [Jk]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [pk]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [ik]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [lk]: [Nk],
        [Tk]: [Nk],
        [uk]: [Nk],
        [mk]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [jk]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [sk]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [qk]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [dk]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      Wk = function(OO, yO, EO, kO) {
        const LO = Pk(OO, yO, EO, kO),
          zO = rk[LO];
        if (fE(zO)) return null;
        for (let nO = 0; zO.length > nO; nO++) {
          const yO = OO.match(zO[nO]);
          if (yO) return parseFloat(yO[yO.length - 2])
        }
        return null
      },
      Ak = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), OO => [wk, OO && OO[1] || ""]],
        [new RegExp(tk, "i"), [tk, ""]],
        [new RegExp(gk, "i"), [gk, ""]],
        [ak, [kk, ""]],
        [new RegExp(Uk, "i"), (OO, yO) => {
          if (/Phone/.test(yO) || /WPDesktop/.test(yO)) return [Rk, ""];
          if (new RegExp(AE).test(yO) && !/IEMobile\b/.test(yO)) return ["Windows Mobile", ""];
          const EO = /Windows NT ([0-9.]+)/i.exec(yO);
          if (EO && EO[1]) {
            let OO = Ck[EO[1]] || "";
            return /arm/i.test(yO) && (OO = "RT"), [Uk, OO]
          }
          return [Uk, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, OO => OO && OO[3] ? ["iOS", [OO[3], OO[4], OO[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, OO => {
          let yO = "";
          return OO && OO.length >= 3 && (yO = fE(OO[2]) ? OO[3] : OO[2]), ["watchOS", yO]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), OO => OO && OO[2] ? [eE, [OO[2], OO[3], OO[4] || "0"].join(".")] : [eE, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, OO => {
          const yO = ["Mac OS X", ""];
          return OO && OO[1] && (yO[1] = [OO[1], OO[2], OO[3] || "0"].join(".")), yO
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      ek = function(OO) {
        for (let yO = 0; Ak.length > yO; yO++) {
          const [EO, kO] = Ak[yO], LO = EO.exec(OO), zO = LO && (KE(kO) ? kO(LO, OO) : kO);
          if (zO) return zO
        }
        return ["", ""]
      },
      Sk = function(OO) {
        return Xk.test(OO) ? tk : Yk.test(OO) ? gk : Ik.test(OO) ? wk : new RegExp(ck, "i").test(OO) ? ck : new RegExp("(Windows Phone|WPDesktop)", "i").test(OO) ? Rk : /iPad/.test(OO) ? Ok : /iPod/.test(OO) ? "iPod Touch" : /iPhone/.test(OO) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(OO) ? yk : ak.test(OO) ? kk : /(kobo)\s(ereader|touch)/i.test(OO) ? "Kobo" : new RegExp(Kk, "i").test(OO) ? Kk : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(OO) || /(kf[a-z]+)( bui|\)).+silk\//i.test(OO) ? "Kindle Fire" : /(Android|ZTE)/i.test(OO) ? new RegExp(AE).test(OO) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(OO) || /pixel[\daxl ]{1,6}/i.test(OO) && !/pixel c/i.test(OO) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(OO) || /lmy47v/i.test(OO) && !/QTAQZ3/i.test(OO) ? eE : ME : new RegExp("(pda|Mobile)", "i").test(OO) ? Fk : new RegExp(SE, "i").test(OO) && !new RegExp("Tablet pc", "i").test(OO) ? fk : ""
      },
      Mk = function(OO, yO) {
        var EO;
        const kO = Sk(OO);
        return kO === Ok || kO === ME || "Kobo" === kO || "Kindle Fire" === kO || kO === fk ? SE : kO === tk || kO === wk || kO === gk || kO === ck ? "Console" : kO === yk ? "Wearable" : kO ? AE : "Android" === (null == yO ? void 0 : yO.userAgentDataPlatform) && (null !== (EO = null == yO ? void 0 : yO.maxTouchPoints) && void 0 !== EO ? EO : 0) > 0 ? 600 > Math.min(null !== (LO = null == yO ? void 0 : yO.screenWidth) && void 0 !== LO ? LO : 0, null !== (zO = null == yO ? void 0 : yO.screenHeight) && void 0 !== zO ? zO : 0) / (null !== (nO = null == yO ? void 0 : yO.devicePixelRatio) && void 0 !== nO ? nO : 1) ? AE : SE : "Desktop";
        var LO, zO, nO
      },
      OL = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      yL = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", OL],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", OL],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", OL],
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
      EL = "[Truncated]",
      kL = "[Unserializable]";

    function LL(OO) {
      let yO = "";
      for (let EO = 0; OO.length > EO; EO++) {
        const kO = OO.charCodeAt(EO);
        if (55296 > kO || kO > 56319) yO += 56320 > kO || kO > 57343 ? OO[EO] : "\ufffd";
        else {
          const kO = OO.charCodeAt(EO + 1);
          56320 > kO || kO > 57343 ? yO += "\ufffd" : (yO += OO[EO] + OO[EO + 1], EO++)
        }
      }
      return yO
    }

    function zL(OO, yO) {
      if (!yO) return OO;
      let EO = [];
      try {
        EO = Object.keys(yO)
      } catch (OO) {
        EO = []
      }
      for (const kO of EO) {
        let EO;
        try {
          EO = yO[kO]
        } catch (OO) {
          EO = kL
        }
        Object.defineProperty(OO, kO, {
          value: EO,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return OO
    }
    Date, Date;
    const nL = 3e5;
    var dL = class {
      record(OO) {
        if ("too-large" === OO.kind) return;
        if ("retry-later" !== OO.kind) return void this.reset();
        if (!OO.retryAfterMs) return;
        const yO = this.isOpen(),
          EO = Date.now(),
          kO = Math.min(OO.retryAfterMs, nL);
        if (!yO) return this._installedAt = EO, void(this._until = EO + kO);
        this._until = Math.max(this._until, Math.min(EO + kO, this._installedAt + nL))
      }
      remainingMs() {
        const OO = Date.now();
        if (this._installedAt - 5e3 > OO) return this.reset(), 0;
        const yO = Math.min(nL, Math.max(0, this._until - OO));
        return 0 === yO && this.reset(), yO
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
    const BL = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function HL(OO, yO) {
      return "string" == typeof(EO = OO) && BL.test(EO) ? OO : yO();
      var EO
    }

    function QL(OO, yO) {
      const EO = new Error(yO);
      try {
        Object.defineProperty(EO, "name", {
          value: OO,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (OO) {}
      return EO
    }

    function hL(OO) {
      return OO ? OO.split("#")[0] : OO
    }

    function VL(OO) {
      try {
        return OO()
      } catch (OO) {
        return
      }
    }

    function tL(OO, yO) {
      const EO = setTimeout(OO, yO);
      return null != EO && EO.unref && (null == EO || EO.unref()), EO
    }

    function gL(OO, yO, EO) {
      return wL.apply(this, arguments)
    }

    function wL() {
      return (wL = XE((function*(OO, yO, EO) {
        let kO;
        try {
          return yield Promise.race([OO, new Promise(((OO, LO) => {
            kO = tL((() => {
              try {
                null == EO || EO(), OO()
              } catch (OO) {
                LO(OO)
              }
            }), yO)
          }))])
        } finally {
          clearTimeout(kO)
        }
      }))).apply(this, arguments)
    }

    function bL(OO) {
      return bL = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(OO) {
        return typeof OO
      } : function(OO) {
        return OO && "function" == typeof Symbol && OO.constructor === Symbol && OO !== Symbol.prototype ? "symbol" : typeof OO
      }, bL(OO)
    }

    function DL(OO, yO, EO) {
      return (yO = function(OO) {
        var yO = function(OO) {
          if ("object" != bL(OO) || !OO) return OO;
          var yO = OO[Symbol.toPrimitive];
          if (void 0 !== yO) {
            var EO = yO.call(OO, "string");
            if ("object" != bL(EO)) return EO;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(OO)
        }(OO);
        return "symbol" == bL(yO) ? yO : yO + ""
      }(yO)) in OO ? Object.defineProperty(OO, yO, {
        value: EO,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : OO[yO] = EO, OO
    }

    function UL(OO, yO) {
      var EO = Object.keys(OO);
      if (Object.getOwnPropertySymbols) {
        var kO = Object.getOwnPropertySymbols(OO);
        yO && (kO = kO.filter((function(yO) {
          return Object.getOwnPropertyDescriptor(OO, yO).enumerable
        }))), EO.push.apply(EO, kO)
      }
      return EO
    }

    function RL(OO) {
      for (var yO = 1; arguments.length > yO; yO++) {
        var EO = null != arguments[yO] ? arguments[yO] : {};
        yO % 2 ? UL(Object(EO), !0).forEach((function(yO) {
          DL(OO, yO, EO[yO])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(OO, Object.getOwnPropertyDescriptors(EO)) : UL(Object(EO)).forEach((function(yO) {
          Object.defineProperty(OO, yO, Object.getOwnPropertyDescriptor(EO, yO))
        }))
      }
      return OO
    }
    let KL, cL, FL, fL;

    function GL(OO) {
      var yO;
      const EO = globalThis._posthogChunkIds,
        kO = globalThis._debugIds;
      if (!EO && !kO) return;
      const LO = EO ? Object.keys(EO) : [],
        zO = kO ? Object.keys(kO) : [];
      if (fL && ZL(EO, LO, cL) && ZL(kO, zO, FL)) return fL;
      cL = EO ? RL({}, EO) : void 0, FL = kO ? RL({}, kO) : void 0, fL = {}, null !== (yO = KL) && void 0 !== yO || (KL = {});
      const nO = (yO, EO) => {
        for (const LO of yO) {
          const yO = EO[LO];
          if (!yO) continue;
          const zO = null == KL ? void 0 : KL[LO];
          if (zO) {
            fL[zO] = yO;
            continue
          }
          const nO = OO(LO);
          for (let OO = nO.length - 1; OO >= 0; OO--) {
            var kO;
            const EO = null === (kO = nO[OO]) || void 0 === kO ? void 0 : kO.filename;
            if (EO) {
              fL[EO] = yO, KL[LO] = EO;
              break
            }
          }
        }
      };
      return kO && nO(zO, kO), EO && nO(LO, EO), fL
    }

    function ZL(OO, yO, EO) {
      return OO && EO ? yO.length === Object.keys(EO).length && yO.every((yO => OO[yO] === EO[yO])) : OO === EO
    }
    var vL = class {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = OO, this.stackParser = yO, this.modifiers = EO
      }
      buildFromUnknown(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const EO = yO && yO.mechanism || {
            handled: !0,
            type: "generic"
          },
          kO = this.buildCoercingContext(EO, yO, 0).apply(OO),
          LO = this.buildParsingContext(yO),
          zO = this.parseStacktrace(kO, LO);
        return {
          $exception_list: this.convertToExceptionList(zO, EO),
          $exception_level: "error"
        }
      }
      modifyFrames(OO) {
        var yO = this;
        return XE((function*() {
          for (const EO of OO) EO.stacktrace && EO.stacktrace.frames && RE(EO.stacktrace.frames) && (EO.stacktrace.frames = yield yO.applyModifiers(EO.stacktrace.frames));
          return OO
        }))()
      }
      coerceFallback(OO) {
        var yO;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (yO = OO.syntheticException) || void 0 === yO ? void 0 : yO.stack,
          synthetic: !0
        }
      }
      parseStacktrace(OO, yO) {
        var EO;
        let kO, LO;
        if (null != OO.cause && (kO = this.parseStacktrace(OO.cause, yO)), "" != OO.stack && null != OO.stack) try {
          LO = this.applyChunkIds(this.stackParser(OO.stack, OO.synthetic ? yO.skipFirstLines : 0), yO.chunkIdMap)
        } catch (OO) {}
        return RL(RL({}, OO), {}, {
          cause: kO,
          stack: LO,
          errors: null === (EO = OO.errors) || void 0 === EO ? void 0 : EO.map((OO => this.parseStacktrace(OO, yO)))
        })
      }
      applyChunkIds(OO, yO) {
        return OO.map((OO => (OO.filename && yO && (OO.chunk_id = yO[OO.filename]), OO)))
      }
      applyCoercers(OO, yO) {
        for (const EO of this.coercers)
          if (EO.match(OO)) return EO.coerce(OO, yO);
        return this.coerceFallback(yO)
      }
      applyModifiers(OO) {
        var yO = this;
        return XE((function*() {
          let EO = OO;
          for (const OO of yO.modifiers) EO = yield OO(EO);
          return EO
        }))()
      }
      convertToExceptionList(OO, yO) {
        const EO = [],
          kO = (OO, LO, zO) => {
            var nO;
            const dO = EO.length,
              BO = void 0 === LO ? RL(RL({
                type: "string" == typeof yO.type && yO.type.length > 0 ? yO.type : "generic"
              }, "boolean" == typeof yO.handled ? {
                handled: yO.handled
              } : void 0 === yO.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof yO.synthetic ? yO.synthetic : OO.synthetic,
                exception_id: dO
              }) : {
                type: "chained",
                source: zO,
                synthetic: OO.synthetic,
                exception_id: dO,
                parent_id: LO
              },
              HO = {
                type: OO.type,
                value: OO.value,
                mechanism: BO
              };
            OO.stack && (HO.stacktrace = {
              type: "raw",
              frames: OO.stack
            }), EO.push(HO), OO.cause && kO(OO.cause, dO, "cause");
            for (const yO of null !== (nO = OO.errors) && void 0 !== nO ? nO : []) kO(yO, dO, "member")
          };
        return kO(OO), EO
      }
      buildParsingContext(OO) {
        var yO;
        return {
          chunkIdMap: GL(this.stackParser),
          skipFirstLines: null !== (yO = OO.skipFirstLines) && void 0 !== yO ? yO : 1
        }
      }
      getAggregateErrors(OO) {
        try {
          if (TE(OO)) {
            let EO = Object.getPrototypeOf(OO);
            for (let kO = 0; EO && 100 > kO; kO++) {
              var yO;
              const kO = null === (yO = Object.getOwnPropertyDescriptor(EO, "constructor")) || void 0 === yO ? void 0 : yO.value;
              if ("function" == typeof kO && "AggregateError" === kO.name) {
                const yO = OO.errors;
                return RE(yO) ? yO : void 0
              }
              EO = Object.getPrototypeOf(EO)
            }
          }
        } catch (OO) {}
      }
      buildCoercingContext(OO, yO) {
        var EO = this;
        let kO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          LO = 0,
          zO = 0,
          nO = !1;
        const dO = new Set,
          BO = [],
          HO = {},
          QO = function(OO, yO) {
            let kO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const QO = hO(yO, kO),
              VO = QO.apply;
            if (QO.apply = yO => {
                BO.push(OO);
                try {
                  return VO(yO)
                } finally {
                  BO.pop()
                }
              }, kO > 4 || kO > 0 && -1 !== BO.indexOf(OO)) return EO.coerceFallback(QO);
            const tO = "object" == typeof OO && null !== OO || "function" == typeof OO;
            if (0 === kO && LO >= 50 || tO && dO.has(OO)) return;
            tO && dO.add(OO), 0 === kO && LO++;
            const gO = EO.getAggregateErrors(OO);
            let wO, bO;
            nO || (nO = !!gO);
            try {
              if (wO = EO.applyCoercers(OO, QO), !wO) throw HO
            } catch (OO) {
              if (OO === HO) return void(0 === kO && LO--);
              if (!nO) throw OO;
              wO = EO.coerceFallback(QO)
            }
            if (!gO || LO >= 50) return wO;
            try {
              bO = gO.length
            } catch (OO) {
              return wO
            }
            if (!Number.isInteger(bO) || 0 > bO || bO > 4294967295) return wO;
            const DO = [];
            for (let nO = 0; 50 > LO && 1e3 > zO && bO > nO; nO++) {
              let kO;
              zO++;
              try {
                kO = QO.next(gO[nO])
              } catch (OO) {
                LO++, kO = EO.coerceFallback(hO(yO + 1))
              }
              kO && DO.push(kO)
            }
            return RL(RL({}, wO), {}, {
              errors: DO
            })
          },
          hO = function(EO) {
            let kO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return RL(RL({}, yO), {}, {
              syntheticException: 0 == EO ? yO.syntheticException : void 0,
              mechanism: 0 == EO ? OO : {},
              apply(OO) {
                const yO = QO(OO, EO, kO + 1);
                if (!yO) throw HO;
                return yO
              },
              next: OO => QO(OO, EO + 1)
            })
          },
          VO = hO(kO);
        return RL(RL({}, VO), {}, {
          apply: OO => {
            var yO;
            return null !== (yO = QO(OO, kO)) && void 0 !== yO ? yO : this.coerceFallback(VO)
          }
        })
      }
    };
    const JL = /^([a-z][a-z0-9.+-]+):/i,
      pL = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function mL(OO) {
      if (!OO || "<anonymous>" === OO) return !1;
      const yO = JL.exec(OO);
      return !yO || pL.includes(yO[1].toLowerCase())
    }

    function jL(OO, yO, EO, kO, LO) {
      const zO = {
        platform: OO,
        filename: yO,
        function: "<anonymous>" === EO ? "?" : EO,
        in_app: mL(yO)
      };
      return fE(kO) || (zO.lineno = kO), fE(LO) || (zO.colno = LO), zO
    }
    const sL = (OO, yO) => {
        const EO = -1 !== OO.indexOf("safari-extension"),
          kO = -1 !== OO.indexOf("safari-web-extension");
        return EO || kO ? [-1 !== OO.indexOf("@") ? OO.split("@")[0] : "?", EO ? `safari-extension:${yO}` : `safari-web-extension:${yO}`] : [OO, yO]
      },
      oL = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      iL = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      lL = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      TL = (OO, yO) => {
        const EO = oL.exec(OO);
        if (EO) {
          const [, OO, kO, LO] = EO;
          return jL(yO, OO, "?", +kO, +LO)
        }
        const kO = iL.exec(OO);
        if (kO) {
          if (kO[2] && 0 === kO[2].indexOf("eval")) {
            const OO = lL.exec(kO[2]);
            OO && (kO[2] = OO[1], kO[3] = OO[2], kO[4] = OO[3])
          }
          const [OO, EO] = sL(kO[1] || "?", kO[2]);
          return jL(yO, EO, OO, kO[3] ? +kO[3] : void 0, kO[4] ? +kO[4] : void 0)
        }
      },
      uL = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      qL = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      xL = (OO, yO) => {
        const EO = uL.exec(OO);
        if (EO) {
          if (EO[3] && EO[3].indexOf(" > eval") > -1) {
            const OO = qL.exec(EO[3]);
            OO && (EO[1] = EO[1] || "eval", EO[3] = OO[1], EO[4] = OO[2], EO[5] = "")
          }
          let OO = EO[3],
            kO = EO[1] || "?";
          return [kO, OO] = sL(kO, OO), jL(yO, OO, kO, EO[4] ? +EO[4] : void 0, EO[5] ? +EO[5] : void 0)
        }
      },
      NL = /\(error: (.*)\)/;

    function IL(OO, yO) {
      return OO.filename === yO.filename && OO.function === yO.function && OO.module === yO.module && OO.lineno === yO.lineno && OO.colno === yO.colno
    }

    function YL(OO) {
      for (let yO = 1; 10 >= yO; yO++) {
        const EO = OO.length - 2 * yO;
        if (0 > EO) break;
        let kO = !0;
        for (let LO = 0; yO > LO; LO++)
          if (!IL(OO[EO + LO], OO[EO + yO + LO])) {
            kO = !1;
            break
          } if (kO) {
          for (let kO = 0; yO > kO; kO++) OO[EO + kO] = OO[EO + yO + kO];
          return OO.length = EO + yO, {
            start: EO,
            length: yO
          }
        }
      }
    }

    function XL(OO, yO) {
      const EO = yO.start + yO.length,
        kO = CL(OO, yO);
      kO && OO.splice(EO + kO === OO.length ? EO : yO.start, kO)
    }

    function aL(OO, yO) {
      let EO = yO.start;
      for (; EO > 0 && IL(OO[EO - 1], OO[EO - 1 + yO.length]);) EO--;
      return yO.start - EO
    }

    function CL(OO, yO) {
      const EO = yO.start + yO.length;
      let kO = EO;
      for (; OO.length > kO && IL(OO[kO], OO[kO - yO.length]);) kO++;
      return kO - EO
    }

    function PL(OO, yO) {
      const EO = yO[0];
      let kO = OO.length - (EO ? aL(OO, EO) : 0);
      for (const LO of yO) kO -= CL(OO, LO);
      return kO
    }

    function rL(OO, yO, EO) {
      for (let kO = 0; OO.length > kO; kO++) {
        const LO = OO[(yO + kO) % OO.length],
          zO = OO[(EO + kO) % OO.length];
        if (LO !== zO) return zO > LO
      }
      return !1
    }
    var WL = class {
        match(OO) {
          return this.isDOMException(OO) || this.isDOMError(OO)
        }
        coerce(OO, yO) {
          const EO = GE(OO.stack);
          return {
            type: this.getType(OO),
            value: this.getValue(OO),
            stack: EO ? OO.stack : void 0,
            cause: OO.cause ? yO.next(OO.cause) : void 0,
            synthetic: !1
          }
        }
        getType(OO) {
          return this.isDOMError(OO) ? "DOMError" : "DOMException"
        }
        getValue(OO) {
          const yO = OO.name || (this.isDOMError(OO) ? "DOMError" : "DOMException");
          return OO.message ? `${yO}: ${OO.message}` : yO
        }
        isDOMException(OO) {
          return lE(OO, "DOMException")
        }
        isDOMError(OO) {
          return lE(OO, "DOMError")
        }
      },
      AL = class {
        match(OO) {
          return TE(OO)
        }
        coerce(OO, yO) {
          var EO;
          const kO = this.getStack(OO),
            LO = void 0 === kO ? null === (EO = yO.syntheticException) || void 0 === EO ? void 0 : EO.stack : void 0,
            zO = !!LO;
          return {
            type: this.getType(OO),
            value: this.getMessage(OO, yO),
            stack: null != kO ? kO : LO,
            cause: OO.cause ? yO.next(OO.cause) : void 0,
            synthetic: zO
          }
        }
        getType(OO) {
          return OO.name || OO.constructor.name
        }
        getMessage(OO, yO) {
          const EO = OO.message;
          return String(EO.error && "string" == typeof EO.error.message ? EO.error.message : EO)
        }
        getStack(OO) {
          try {
            const yO = OO.stacktrace;
            if ("string" == typeof yO && yO.length > 0) return yO;
            const EO = OO.stack;
            return "string" == typeof EO && EO.length > 0 ? EO : void 0
          } catch (OO) {
            return
          }
        }
      },
      eL = class {
        match(OO) {
          return !!lE(OO, "ErrorEvent") && (null != OO.error || this._hasUsableMessage(OO))
        }
        coerce(OO, yO) {
          var EO;
          if (null != OO.error) return yO.apply(OO.error);
          const kO = yO.apply(OO.message);
          return RL(RL({}, kO), {}, {
            stack: null !== (EO = this._buildLocationStack(OO)) && void 0 !== EO ? EO : kO.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(OO) {
          return GE(OO.message) && OO.message.length > 0
        }
        _buildLocationStack(OO) {
          var yO, EO;
          const kO = OO,
            LO = null !== (yO = kO.lineno) && void 0 !== yO ? yO : 0,
            zO = null !== (EO = kO.colno) && void 0 !== EO ? EO : 0;
          if (GE(kO.filename) && 0 !== kO.filename.length && 0 !== LO) return `Error\n    at ${kO.filename}:${LO}:${zO}`
        }
      };
    const SL = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var ML = class {
      match(OO) {
        return "string" == typeof OO
      }
      coerce(OO, yO) {
        var EO;
        const [kO, LO] = this.getInfos(OO);
        return {
          type: null != kO ? kO : "Error",
          value: null != LO ? LO : OO,
          stack: null === (EO = yO.syntheticException) || void 0 === EO ? void 0 : EO.stack,
          synthetic: !0
        }
      }
      getInfos(OO) {
        let yO = "Error",
          EO = OO;
        const kO = OO.match(SL);
        return kO && (yO = kO[1], EO = kO[2]), [yO, EO]
      }
    };
    const Oz = ["fatal", "error", "warning", "log", "info", "debug"];

    function yz(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const EO = Object.keys(OO);
      if (EO.sort(), !EO.length) return "[object has no keys]";
      for (let kO = EO.length; kO > 0; kO--) {
        const OO = EO.slice(0, kO).join(", ");
        if (yO >= OO.length) return kO === EO.length ? OO : OO.length > yO ? `${OO.slice(0,yO)}...` : OO
      }
      return ""
    }
    var Ez = class {
        match(OO) {
          return "object" == typeof OO && null !== OO
        }
        coerce(OO, yO) {
          var EO, kO;
          const LO = this.getErrorPropertyFromObject(OO);
          return LO ? yO.apply(LO) : {
            type: this.getType(OO),
            value: this.getValue(OO),
            stack: null !== (EO = this.getStack(OO)) && void 0 !== EO ? EO : null === (kO = yO.syntheticException) || void 0 === kO ? void 0 : kO.stack,
            level: this.isSeverityLevel(OO.level) ? OO.level : "error",
            synthetic: !0
          }
        }
        getType(OO) {
          if (uE(OO)) return OO.constructor.name;
          const yO = "name" in OO ? OO.name : void 0;
          return GE(yO) && !ZE(yO) ? yO : "Error"
        }
        getValue(OO) {
          if ("name" in OO && "string" == typeof OO.name) {
            let yO = `'${OO.name}' captured as exception`;
            return "message" in OO && "string" == typeof OO.message && (yO += ` with message: '${OO.message}'`), yO
          }
          if ("message" in OO && "string" == typeof OO.message) return OO.message;
          const yO = this.getObjectClassName(OO);
          return `${yO&&"Object"!==yO?`'${yO}'`:"Object"} captured as exception with keys: ${yz(OO)}`
        }
        isSeverityLevel(OO) {
          return GE(OO) && !ZE(OO) && Oz.indexOf(OO) >= 0
        }
        getStack(OO) {
          try {
            return GE(OO.stacktrace) && OO.stacktrace.length > 0 ? OO.stacktrace : GE(OO.stack) && OO.stack.length > 0 ? OO.stack : void 0
          } catch (OO) {
            return
          }
        }
        getErrorPropertyFromObject(OO) {
          for (const yO in OO)
            if ({}.hasOwnProperty.call(OO, yO)) {
              const EO = OO[yO];
              if (TE(EO)) return EO
            }
        }
        getObjectClassName(OO) {
          try {
            const yO = Object.getPrototypeOf(OO);
            return yO ? yO.constructor.name : void 0
          } catch (OO) {
            return
          }
        }
      },
      kz = class {
        match(OO) {
          return uE(OO)
        }
        coerce(OO, yO) {
          var EO;
          const kO = OO.constructor.name;
          return {
            type: kO,
            value: `${kO} captured as exception with keys: ${yz(OO)}`,
            stack: null === (EO = yO.syntheticException) || void 0 === EO ? void 0 : EO.stack,
            synthetic: !0
          }
        }
      },
      Lz = class {
        match(OO) {
          return iE(OO)
        }
        coerce(OO, yO) {
          var EO;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(OO)}`,
            stack: null === (EO = yO.syntheticException) || void 0 === EO ? void 0 : EO.stack,
            synthetic: !0
          }
        }
      },
      zz = class {
        match(OO) {
          return lE(OO, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(OO)
        }
        isCustomEventWrappingRejection(OO) {
          if (!uE(OO)) return !1;
          try {
            const yO = OO.detail;
            return null != yO && "object" == typeof yO && "reason" in yO
          } catch (OO) {
            return !1
          }
        }
        coerce(OO, yO) {
          var EO;
          const kO = this.getUnhandledRejectionReason(OO);
          return iE(kO) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(kO)}`,
            stack: null === (EO = yO.syntheticException) || void 0 === EO ? void 0 : EO.stack,
            synthetic: !0
          } : yO.apply(kO)
        }
        getUnhandledRejectionReason(OO) {
          try {
            if ("reason" in OO) return OO.reason;
            if ("detail" in OO && null != OO.detail && "object" == typeof OO.detail && "reason" in OO.detail) return OO.detail.reason
          } catch (OO) {}
          return OO
        }
      };
    const nz = "$message",
      dz = "$timestamp",
      Bz = new Set([nz, dz]),
      Hz = {
        enabled: !0,
        max_bytes: 32768
      };

    function Qz(OO) {
      var yO;
      return OO ? {
        enabled: null !== (yO = OO.enabled) && void 0 !== yO ? yO : Hz.enabled,
        max_bytes: Vz(OO.max_bytes, Hz.max_bytes)
      } : RL({}, Hz)
    }
    var hz = class {
      constructor(OO) {
        this._entries = [], this._totalBytes = 0, this._config = Qz(OO)
      }
      setConfig(OO) {
        this._config = Qz(OO), this._trimToMaxBytes()
      }
      add(OO) {
        const yO = function(OO) {
          let yO;
          try {
            yO = wE(OO)
          } catch (OO) {
            return
          }
          try {
            const OO = JSON.parse(yO);
            if (!cE(OO)) return;
            const EO = OO,
              kO = EO[nz],
              LO = EO[dz];
            if (!GE(kO) || 0 === kO.trim().length) return;
            if (!GE(LO) && !pE(LO)) return;
            return {
              step: EO,
              json: yO
            }
          } catch (OO) {
            return
          }
        }(OO);
        if (!yO) return;
        const EO = function(OO) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(OO).length;
          const yO = encodeURIComponent(OO);
          let EO = 0;
          for (let kO = 0; yO.length > kO; kO++) "%" === yO[kO] ? (EO += 1, kO += 2) : EO += 1;
          return EO
        }(yO.json);
        EO > this._config.max_bytes || (this._entries.push({
          step: yO.step,
          bytes: EO
        }), this._totalBytes += EO, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((OO => OO.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const OO = this._entries.shift();
          OO && (this._totalBytes -= OO.bytes)
        }
      }
    };

    function Vz(OO, yO) {
      if (!pE(OO) || 1 / 0 === OO || -1 / 0 === OO) return yO;
      const EO = Math.floor(OO);
      return 0 > EO ? yO : EO
    }
    const tz = OO => {
      if ("string" != typeof OO) return OO;
      try {
        return JSON.parse(OO)
      } catch (LO) {
        return OO
      }
    };

    function gz(OO) {
      return "string" == typeof OO || OO
    }

    function wz(OO) {
      return "string" == typeof OO ? OO : void 0
    }
    const bz = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      Dz = "NativeGzipValidationError",
      Uz = OO => OO.length >= 2 && 31 === OO[0] && 139 === OO[1],
      Rz = (OO, yO) => OO === HE.GZipJS || yO === HE.GZipJS || "gzip" === yO,
      Kz = OO => !(!OO || "object" != typeof OO) && "NotReadableError" === ("name" in OO ? String(OO.name) : "");
    let cz;
    const Fz = OO => {
        throw QL(Dz, `Native gzip produced invalid output: ${OO}`)
      },
      fz = (Gz = XE((function*(OO, yO) {
        18 > OO.size && Fz("too-short");
        const EO = new Uint8Array(yield OO.slice(0, 10).arrayBuffer());
        Uz(EO) && 8 === EO[2] || Fz("invalid-header");
        const kO = new DataView(yield OO.slice(OO.size - 8).arrayBuffer());
        kO.getUint32(0, !0) !== (OO => {
          const yO = (() => {
            if (cz) return cz;
            cz = [];
            for (let OO = 0; 256 > OO; OO++) {
              let yO = OO;
              for (let OO = 0; 8 > OO; OO++) yO = 1 & yO ? 3988292384 ^ yO >>> 1 : yO >>> 1;
              cz[OO] = yO >>> 0
            }
            return cz
          })();
          let EO = 4294967295;
          for (let kO = 0; OO.length > kO; kO++) EO = yO[255 & (EO ^ OO[kO])] ^ EO >>> 8;
          return (4294967295 ^ EO) >>> 0
        })(yO) && Fz("invalid-crc");
        const LO = yO.length >>> 0;
        kO.getUint32(4, !0) !== LO && Fz("invalid-size")
      })), function(OO, yO) {
        return Gz.apply(this, arguments)
      });
    var Gz;

    function Zz() {
      return Zz = XE((function*(OO) {
        let yO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          EO = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const yO = (new TextEncoder).encode(OO),
            EO = new globalThis.CompressionStream("gzip"),
            LO = EO.writable.getWriter(),
            zO = LO.write(yO).then((() => LO.close())).catch((kO = XE((function*(OO) {
              try {
                yield LO.abort(OO)
              } catch (OO) {}
              throw OO
            })), function(OO) {
              return kO.apply(this, arguments)
            })),
            nO = new Response(EO.readable).blob(),
            [dO] = yield Promise.all([nO, zO]);
          return yield fz(dO, yO), dO
        } catch (OO) {
          if (null == EO ? void 0 : EO.rethrow) throw OO;
          return yO && console.error("Failed to gzip compress data", OO), null
        }
        var kO
      })), Zz.apply(this, arguments)
    }

    function vz(OO, yO) {
      if (null == OO) return {};
      var EO, kO, LO = function(OO, yO) {
        if (null == OO) return {};
        var EO = {};
        for (var kO in OO)
          if ({}.hasOwnProperty.call(OO, kO)) {
            if (yO.includes(kO)) continue;
            EO[kO] = OO[kO]
          } return EO
      }(OO, yO);
      if (Object.getOwnPropertySymbols) {
        var zO = Object.getOwnPropertySymbols(OO);
        for (kO = 0; zO.length > kO; kO++) yO.includes(EO = zO[kO]) || {}.propertyIsEnumerable.call(OO, EO) && (LO[EO] = OO[EO])
      }
      return LO
    }
    const Jz = "[redacted]",
      pz = /^[A-Za-z0-9+/\n\r]+=*$/,
      mz = /^[A-Za-z0-9_-]+={0,2}$/,
      jz = /[-_]/,
      sz = /^data:[^,\s]*;base64,/i,
      oz = /^[A-Za-z0-9+/_-]+={0,2}$/,
      iz = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      lz = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      Tz = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      uz = /[\s<>"]/,
      qz = new RegExp(Tz.source, "i"),
      xz = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      Nz = new RegExp(`^${xz.source}`, "i"),
      Iz = new RegExp(xz.source, "gi"),
      Yz = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      Xz = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      az = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      Cz = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      Pz = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      rz = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      Wz = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      Az = /\b\d(?:[ ./-]?\d){12,}\b/g,
      ez = /\d+/g,
      Sz = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      Mz = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function On(OO) {
      return function(OO) {
        return lz.test(OO)
      }(OO) || Yz.test(OO) || Xz.test(OO)
    }

    function yn(OO) {
      return OO.split("&", 129).length > 128
    }

    function En(OO, yO, EO) {
      return On(OO) || yO.includes(";") && function(OO) {
        return OO.split(";").some((OO => On(OO.split("=", 1)[0])))
      }(yO) ? Jz : qz.test(yO) ? EO ? Bn(yO, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : Jz : yO
    }

    function kn(OO, yO) {
      const EO = new URLSearchParams;
      let kO = !1,
        LO = !1;
      for (const [zO, nO] of new URLSearchParams(OO)) {
        const OO = Hn(zO),
          dO = Hn(nO);
        kO || (kO = OO !== zO || dO !== nO);
        const BO = En(OO, dO, yO);
        kO || (kO = BO !== dO), LO = On(OO) || BO !== dO, EO.append(OO, BO)
      }
      return {
        changed: kO,
        lastFieldSensitive: LO,
        serialized: EO.toString()
      }
    }

    function Ln(OO, yO) {
      if (!OO.includes("=")) return {
        value: zn(OO, yO),
        lastFieldSensitive: !1
      };
      const EO = kn(OO, yO);
      return {
        value: EO.changed ? EO.serialized : OO,
        lastFieldSensitive: EO.lastFieldSensitive
      }
    }

    function zn(OO, yO) {
      return yO ? Bn(OO, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : qz.test(OO) ? Jz : OO
    }

    function nn(OO, yO, EO) {
      return "#" === OO ? !yO.fragment && (yO.fragment = !0) : "?" === OO && (yO.fragment ? "=" !== EO && !yO.fragmentQuery && (yO.fragmentQuery = !0) : !yO.query && (yO.query = !0))
    }

    function dn(OO, yO) {
      var EO;
      if (OO.length > 8192 && Nz.test(OO)) return Jz;
      const {
        address: kO,
        suffix: LO
      } = yO.stripPunctuation ? function(OO) {
        let yO = OO.length;
        for (; yO > 0 && ".,;:!?)]}'".includes(OO[yO - 1]);) yO--;
        return {
          address: OO.slice(0, yO),
          suffix: OO.slice(yO)
        }
      }(OO) : {
        address: OO,
        suffix: ""
      };
      let zO;
      try {
        zO = new URL(kO)
      } catch (OO) {
        return Jz + LO
      }
      const nO = zO.search.slice(1),
        dO = "" !== zO.hash,
        BO = function(OO) {
          const yO = OO.slice(1),
            EO = yO.indexOf("?");
          return 0 > EO ? {
            head: yO,
            tail: null
          } : {
            head: yO.slice(0, EO),
            tail: yO.slice(EO + 1)
          }
        }(zO.hash);
      if (yn(nO) || yn(BO.head) || yn(null !== (EO = BO.tail) && void 0 !== EO ? EO : "")) return Jz + LO;
      let HO = !1;
      (zO.username || zO.password) && (zO.username = Jz, zO.password = "", HO = !0);
      const QO = kn(nO, yO.allowNestedUrls);
      QO.changed && (zO.search = QO.serialized, HO = !0);
      const hO = Ln(BO.head, yO.allowNestedUrls),
        VO = null === BO.tail ? null : (tO = BO.tail, hO.lastFieldSensitive ? {
          value: "" === tO ? "" : Jz,
          lastFieldSensitive: !0
        } : Ln(tO, yO.allowNestedUrls));
      var tO;
      const gO = null === VO ? hO.value : `${hO.value}?${VO.value}`;
      gO !== zO.hash.slice(1) && (zO.hash = gO, HO = !0);
      const wO = dO ? null != VO ? VO : hO : QO;
      return (HO ? Hn(zO.toString()) : kO) + (wO.lastFieldSensitive ? "" : LO)
    }

    function Bn(OO, yO) {
      return OO.replace(Tz, (EO => function(OO, yO) {
        const EO = function(OO) {
          if (!OO.includes("://")) return [];
          const yO = [...OO.matchAll(Iz)].map((OO => OO.index)),
            EO = [],
            kO = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let LO = 0,
            zO = !1,
            nO = "";
          for (let dO = 0; OO.length > dO && yO.length > LO; dO++) {
            yO[LO] === dO && (dO > 0 && "=" !== nO && EO.push(dO), LO++);
            const BO = OO[dO];
            nn(BO, kO, nO) ? (nO = BO, zO = !0) : zO && "=&".includes(BO) && (nO = BO)
          }
          return EO
        }(OO);
        if (0 === EO.length) return dn(OO, yO);
        let kO = "",
          LO = 0;
        for (const zO of EO) kO += dn(OO.slice(LO, zO), RL(RL({}, yO), {}, {
          stripPunctuation: !1
        })), LO = zO;
        return kO + dn(OO.slice(LO), yO)
      }(EO, RL(RL({}, yO), {}, {
        stripPunctuation: yO.stripPunctuation && EO.length !== OO.length
      }))))
    }

    function Hn(OO) {
      return OO.replace(iz, Jz)
    }

    function Qn(OO) {
      let yO = 0,
        EO = !1;
      for (let kO = OO.length - 1; kO >= 0; kO--) {
        let LO = OO.charCodeAt(kO) - 48;
        if (0 > LO || LO > 9) return !1;
        EO && (LO *= 2, LO > 9 && (LO -= 9)), yO += LO, EO = !EO
      }
      return yO % 10 == 0
    }

    function hn(OO) {
      const yO = [];
      for (let zO = ez.exec(OO); null !== zO; zO = ez.exec(OO)) yO.push({
        digits: zO[0],
        start: zO.index,
        end: zO.index + zO[0].length
      });
      let EO = "",
        kO = 0,
        LO = 0;
      for (; yO.length > LO;) {
        let zO = "",
          nO = -1;
        for (let OO = LO; yO.length > OO && (zO += yO[OO].digits, 19 >= zO.length); OO++) zO.length >= 13 && Qn(zO) && (nO = OO);
        0 > nO ? LO++ : (EO += OO.slice(kO, yO[LO].start) + Jz, kO = yO[nO].end, LO = nO + 1)
      }
      return EO + OO.slice(kO)
    }
    const Vn = {}.propertyIsEnumerable;

    function tn(OO, yO) {
      try {
        return bn(OO, yO, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (OO) {
        return []
      }
    }

    function gn(OO, yO, EO, kO) {
      if (0 >= EO.remainingNodes) return {
        stringValue: EL
      };
      if (EO.remainingNodes--, jE(OO)) return {
        boolValue: OO
      };
      if ("bigint" == typeof OO) return function(OO, yO) {
        const EO = OO.toString(),
          kO = BigInt("9223372036854775808");
        return OO >= kO || -kO > OO ? (null == yO || yO.debug(`Attribute ${EO} is outside the int64 range; encoding it as a string`), {
          stringValue: EO
        }) : {
          intValue: EO
        }
      }(OO, yO);
      if ("number" == typeof OO) {
        if (!Number.isFinite(OO)) return {
          stringValue: String(OO)
        };
        if (Number.isInteger(OO)) {
          if (Number.isSafeInteger(OO)) return {
            intValue: String(OO)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(OO)
          };
          const EO = BigInt(OO).toString();
          return OO >= 0x8000000000000000 || -0x8000000000000000 > OO ? (null == yO || yO.debug(`Attribute ${EO} is outside the int64 range; encoding it as a string`), {
            stringValue: EO
          }) : {
            intValue: EO
          }
        }
        return {
          doubleValue: OO
        }
      }
      if ("string" == typeof OO) return {
        stringValue: LL(OO)
      };
      if ("function" == typeof OO) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof OO) return {
        stringValue: String(OO)
      };
      if ("object" == typeof OO && null !== OO) {
        if (EO.ancestors.has(OO)) return {
          stringValue: "[Circular]"
        };
        if (kO >= 20) return {
          stringValue: EL
        };
        if (OO instanceof Date) {
          const yO = OO.getTime(),
            EO = Number.isFinite(yO) ? OO.toISOString() : String(OO);
          return {
            stringValue: "string" == typeof EO ? LL(EO) : String(EO)
          }
        }
        EO.ancestors.add(OO);
        try {
          try {
            const LO = OO.toJSON;
            if ("function" == typeof LO) return gn(LO.call(OO), yO, EO, kO + 1)
          } catch (OO) {}
          return RE(OO) ? {
            arrayValue: {
              values: wn(OO, yO, EO, kO + 1)
            }
          } : {
            kvlistValue: {
              values: bn(OO, yO, EO, kO + 1)
            }
          }
        } finally {
          EO.ancestors.delete(OO)
        }
      }
      return {
        stringValue: LL(String(OO))
      }
    }

    function wn(OO, yO, EO, kO) {
      const LO = [],
        zO = Math.min(OO.length, 1e3);
      let nO = 0;
      for (; zO > nO && EO.remainingNodes > 0; nO++) try {
        const zO = nO in OO ? OO[nO] : void 0;
        if (JE(zO)) continue;
        LO.push(gn(zO, yO, EO, kO))
      } catch (OO) {
        LO.push({
          stringValue: kL
        })
      }
      return OO.length > nO && LO.push({
        stringValue: EL
      }), LO
    }

    function bn(OO, yO, EO, kO) {
      const LO = [];
      for (const zO in OO)
        if (Vn.call(OO, zO)) {
          if (!zO) {
            null == yO || yO.debug("Dropping an attribute with an empty key");
            continue
          }
          if (LO.length >= 1e3 || 0 >= EO.remainingNodes) {
            null == yO || yO.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const nO = OO[zO];
            if (vE(nO) || fE(nO)) continue;
            LO.push({
              key: LL(zO),
              value: gn(nO, yO, EO, kO)
            })
          } catch (OO) {
            LO.push({
              key: LL(zO),
              value: {
                stringValue: kL
              }
            })
          }
        } return LO
    }

    function Dn(OO, yO, EO) {
      return RL(RL(RL(RL({}, zL({}, OO.resourceAttributes)), {}, {
        "service.name": OO.serviceName || "unknown_service"
      }, OO.environment && {
        "deployment.environment": OO.environment
      }), OO.serviceVersion && {
        "service.version": OO.serviceVersion
      }), {}, {
        "telemetry.sdk.name": yO,
        "telemetry.sdk.version": EO
      })
    }
    const Un = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function Rn(OO, yO) {
      const EO = zL({}, OO),
        kO = {};
      for (const LO of Un)({}).hasOwnProperty.call(EO, LO) && (kO[LO] = EO[LO], delete EO[LO]);
      return [...tn(EO, yO), ...tn(kO, yO)]
    }
    const Kn = {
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
      cn = {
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
      Fn = cn.info;

    function fn(OO) {
      try {
        return LL(String(OO))
      } catch (OO) {
        return kL
      }
    }

    function Gn(OO, yO, EO, kO) {
      const LO = OO.level || "info",
        {
          text: zO,
          number: nO
        } = cn[LO] || Fn,
        dO = function() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(OO) + "000000"
        }(pE(kO) ? kO : void 0),
        BO = {};
      yO.distinctId && (BO.posthogDistinctId = yO.distinctId), yO.sessionId && (BO.sessionId = yO.sessionId), yO.windowId && (BO["window.id"] = yO.windowId), JE(yO.sessionStartTimestamp) || (BO.sessionStartTimestamp = String(yO.sessionStartTimestamp)), JE(yO.lastActivityTimestamp) || (BO.lastActivityTimestamp = String(yO.lastActivityTimestamp)), yO.currentUrl && (BO["url.full"] = yO.currentUrl), yO.screenName && (BO["screen.name"] = yO.screenName), yO.appState && (BO["app.state"] = yO.appState), yO.activeFeatureFlags && yO.activeFeatureFlags.length > 0 && (BO.feature_flags = yO.activeFeatureFlags);
      const HO = RL({}, BO),
        QO = OO.attributes;
      if (QO) {
        let OO = [];
        try {
          OO = Object.keys(QO)
        } catch (yO) {
          OO = []
        }
        for (const EO of OO) {
          let OO;
          try {
            OO = QO[EO]
          } catch (yO) {
            OO = kL
          }
          Object.defineProperty(HO, EO, {
            value: OO,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const hO = {
        timeUnixNano: dO,
        observedTimeUnixNano: dO,
        severityNumber: nO,
        severityText: zO,
        body: {
          stringValue: fn(OO.body)
        },
        attributes: tn(HO, EO)
      };
      return OO.trace_id && (hO.traceId = OO.trace_id), OO.span_id && (hO.spanId = OO.span_id), fE(OO.trace_flags) || (hO.flags = OO.trace_flags), hO
    }

    function Zn(OO, yO, EO) {
      return Dn(OO, yO, EO)
    }

    function vn(OO, yO, EO, kO) {
      return {
        resourceLogs: [{
          resource: {
            attributes: Rn(yO)
          },
          scopeLogs: [{
            scope: {
              name: EO,
              version: kO
            },
            logRecords: OO
          }]
        }]
      }
    }
    var Jn = class {
      constructor(OO) {
        this._onFire = OO, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(OO) {
        this.clear(), this._firesAt = Date.now() + OO, this._timer = tL((() => {
          this._timer = void 0, this._onFire()
        }), OO)
      }
      armNoEarlierThan(OO) {
        this._timer && Date.now() + OO <= this._firesAt || this.arm(OO)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function pn() {
      return .75 + .5 * Math.random()
    }

    function mn(OO, yO, EO, kO) {
      const LO = Math.min(Math.max(0, yO - 1), 6),
        zO = OO * Math.pow(2, LO);
      return Math.round((void 0 === kO ? zO : Math.min(zO, Math.max(kO, OO))) * EO)
    }
    var jn = class {
      constructor(OO, yO, EO, kO, LO) {
        let zO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          nO = arguments.length > 6 ? arguments[6] : void 0;
        var dO;
        this._instance = OO, this._config = yO, this._logger = EO, this._getContext = kO, this._onReady = LO, this._waitForStoragePersist = zO, this._scopeName = nO, this._flushTimer = new Jn((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new dL, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = yO.maxBufferSize, this._maxQueueSize = Math.max(null !== (dO = yO.maxQueueSize) && void 0 !== dO ? dO : yO.maxBufferSize, yO.maxBufferSize), this._flushIntervalMs = yO.flushIntervalMs, this._maxBatchRecordsPerPost = yO.maxBatchRecordsPerPost, this._rateCapWindowMs = yO.rateCapWindowMs, this._maxLogsPerInterval = yO.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(BE.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(OO, yO) {
        var EO;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == OO ? void 0 : OO.body)) return;
        const kO = this._runBeforeSend(OO);
        if (null === kO) return;
        if (!kO.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const LO = {
          record: Gn(kO, null !== (EO = null == yO ? void 0 : yO.context) && void 0 !== EO ? EO : this._getContext(), this._logger, null == yO ? void 0 : yO.occurredAtMs)
        };
        this._onReady((() => this._enqueue(LO)))
      }
      _runBeforeSend(OO) {
        const yO = this._config.beforeSend;
        if (!yO) return OO;
        const EO = RE(yO) ? yO : [yO];
        let kO = OO;
        for (const LO of EO) try {
          const OO = LO(kO);
          if (!OO) return this._logger.info("Log was rejected in beforeSend function"), null;
          kO = OO
        } catch (OO) {
          return this._logger.error("Error in beforeSend function for log:", OO), null
        }
        return kO
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const OO = Date.now(),
          yO = OO - this._intervalWindowStart;
        return this._rateCapWindowMs > yO && yO >= 0 || (this._intervalWindowStart = OO, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var OO = this;
        return XE((function*() {
          if (!OO._instance.isDisabled) return OO._flushPromise || (OO._flushPromise = OO._flushInner().finally((() => {
            OO._flushPromise = null
          }))), OO._flushPromise
        }))()
      }
      _flushInner() {
        var OO = this;
        return XE((function*() {
          var yO;
          OO._flushTimer.clear();
          let EO = null !== (yO = OO._instance.getPersistedProperty(BE.LogsQueue)) && void 0 !== yO ? yO : [];
          if (0 === EO.length) return;
          const kO = EO.length;
          let LO = 0;
          for (; EO.length > 0 && kO > LO;) {
            var zO, nO;
            const yO = OO._queueGeneration;
            OO._evictedSinceAdvance = 0;
            const kO = Math.min(EO.length, OO._maxBatchRecordsPerPost),
              dO = EO.slice(0, kO),
              BO = vn(dO.map((OO => OO.record)), OO._buildResourceAttributes(), null !== (zO = OO._scopeName) && void 0 !== zO ? zO : OO._instance.getLibraryId(), OO._instance.getLibraryVersion()),
              HO = yield OO._instance._sendLogsBatch(BO);
            if (OO._queueGeneration !== yO) return;
            if ("too-large" === HO.kind && dO.length > 1) OO._maxBatchRecordsPerPost = Math.max(1, Math.floor(dO.length / 2)), OO._logger.warn(`Logs batch of size ${dO.length} was too large for the ingestion endpoint, reducing batch size to ${OO._maxBatchRecordsPerPost}`);
            else {
              if (OO._retryAfter.record(HO), OO._flushTimer.pending && OO._flushTimer.arm(Math.max(OO._flushIntervalMs, OO._retryAfter.remainingMs())), "retry-later" === HO.kind) throw HO.error;
              if ("too-large" === HO.kind ? OO._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === HO.kind && OO._config.maxBatchRecordsPerPost > OO._maxBatchRecordsPerPost && (OO._maxBatchRecordsPerPost = Math.min(OO._config.maxBatchRecordsPerPost, OO._maxBatchRecordsPerPost + 1)), yield OO._persistQueueAdvance(dO.length), EO = null !== (nO = OO._instance.getPersistedProperty(BE.LogsQueue)) && void 0 !== nO ? nO : [], LO += dO.length, "fatal" === HO.kind) throw HO.error
            }
          }
        }))()
      }
      _persistQueueAdvance(OO) {
        var yO = this;
        return XE((function*() {
          var EO;
          const kO = Math.max(0, OO - yO._evictedSinceAdvance),
            LO = null !== (EO = yO._instance.getPersistedProperty(BE.LogsQueue)) && void 0 !== EO ? EO : [];
          yO._instance.setPersistedProperty(BE.LogsQueue, LO.slice(kO)), yield yO._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return Zn(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(OO) {
        var yO;
        if (this._instance.optedOut) return;
        const EO = null !== (yO = this._instance.getPersistedProperty(BE.LogsQueue)) && void 0 !== yO ? yO : [];
        this._maxQueueSize > EO.length || (EO.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), EO.push(OO), this._instance.setPersistedProperty(BE.LogsQueue, EO), this._maxBufferSize > EO.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(mn(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const OO = this._instance.getPersistedProperty(BE.LogsQueue);
        return !!OO && OO.length > 0
      }
      shutdown(OO) {
        var yO = this;
        return XE((function*() {
          yO._flushTimer.clear();
          const EO = yO.flush().catch((() => {}));
          void 0 !== OO ? yield gL(EO, OO): yield EO
        }))()
      }
      flushWithTimeout(OO) {
        var yO = this;
        return XE((function*() {
          const EO = yO.flush();
          yield gL(EO, OO, (() => {
            EO.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (OO => {
          this._consecutiveFlushFailures++, this._flushJitter = pn(), this._logger.error("PostHog logs flush failed:", OO)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const sn = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function Tn(OO) {
      return String(OO) + "000000"
    }

    function un(OO, yO, EO, kO) {
      let LO = "";
      return kO && (LO = Object.keys(kO).sort().map((OO => `${JSON.stringify(OO)}:${JSON.stringify(kO[OO])}`)).join(",")), `${OO}\0${yO}\0${null!=EO?EO:""}\0${LO}`
    }
    var qn = class {
      constructor(OO, yO, EO) {
        this._instance = OO, this._config = yO, this._logger = EO, this._series = new Map, this._flushTimer = new Jn((() => this.flush().catch((OO => {
          this._logger.error("Metrics flush failed:", OO)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new dL, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          EO = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: OO,
          type: "count",
          value: yO,
          unit: null == EO ? void 0 : EO.unit,
          attributes: null == EO ? void 0 : EO.attributes
        })
      }
      gauge(OO, yO, EO) {
        this._capture({
          name: OO,
          type: "gauge",
          value: yO,
          unit: null == EO ? void 0 : EO.unit,
          attributes: null == EO ? void 0 : EO.attributes
        })
      }
      histogram(OO, yO, EO) {
        this._capture({
          name: OO,
          type: "histogram",
          value: yO,
          unit: null == EO ? void 0 : EO.unit,
          attributes: null == EO ? void 0 : EO.attributes
        })
      }
      flush() {
        var OO = this;
        const yO = this._flushPromise,
          EO = function() {
            var EO = XE((function*() {
              yO && (yield yO.catch((() => {}))), yield OO._doFlush()
            }));
            return function() {
              return EO.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === EO && (this._flushPromise = null)
          }));
        return this._flushPromise = EO, EO
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const OO = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(OO)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(OO) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const yO = this._runBeforeSend(OO);
        if (null === yO) return;
        if (!yO.name || "string" != typeof yO.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof yO.value || !Number.isFinite(yO.value)) return void this._logger.warn(`Dropping metric '${yO.name}': value must be a finite number`);
        if ("count" === yO.type && 0 > yO.value) return void this._logger.warn(`Dropping count '${yO.name}': counters are monotonic, value must be >= 0`);
        let EO, kO;
        try {
          EO = yO.attributes ? RL({}, yO.attributes) : void 0, kO = un(yO.type, yO.name, yO.unit, EO)
        } catch (OO) {
          return void this._logger.warn(`Dropping metric '${yO.name}': attributes could not be serialized`, OO)
        }
        let LO = this._series.get(kO);
        if (!LO) {
          if (!this._admitNewSeries()) return;
          LO = {
            name: yO.name,
            type: yO.type,
            unit: yO.unit,
            attributes: EO,
            windowStartMs: Date.now()
          }, this._series.set(kO, LO)
        }
        const zO = this._typeByName.get(yO.name);
        void 0 === zO ? this._typeByName.set(yO.name, yO.type) : zO === yO.type || this._typeCollisionWarned.has(yO.name) || (this._typeCollisionWarned.add(yO.name), this._logger.warn(`Metric name '${yO.name}' is already used as a ${zO}; recording it as a ${yO.type} too will blend both series in charts. Use a distinct name.`)), this._fold(LO, yO.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(OO, yO) {
        switch (OO.type) {
          case "count":
            var EO;
            OO.total = (null !== (EO = OO.total) && void 0 !== EO ? EO : 0) + yO;
            break;
          case "gauge":
            OO.last = yO;
            break;
          case "histogram": {
            OO.hist || (OO.hist = {
              count: 0,
              sum: 0,
              min: yO,
              max: yO,
              bucketCounts: new Array(sn.length + 1).fill(0)
            });
            const EO = OO.hist;
            EO.count += 1, EO.sum += yO, EO.min = Math.min(EO.min, yO), EO.max = Math.max(EO.max, yO), EO.bucketCounts[function(OO, yO) {
              for (let EO = 0; yO.length > EO; EO++)
                if (yO[EO] >= OO) return EO;
              return yO.length
            }(yO, sn)] += 1;
            break
          }
        }
      }
      _runBeforeSend(OO) {
        const yO = this._config.beforeSend;
        if (!yO) return OO;
        const EO = RE(yO) ? yO : [yO];
        let kO = OO;
        for (const LO of EO) try {
          const OO = LO(kO);
          if (!OO) return this._logger.info("Metric was rejected in beforeSend function"), null;
          kO = OO
        } catch (OO) {
          return this._logger.error("Error in beforeSend function for metric:", OO), null
        }
        return kO
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(mn(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var OO = this;
        return XE((function*() {
          if (OO._flushTimer.clear(), 0 === OO._series.size) return;
          const yO = OO._series;
          OO._series = new Map, OO._seriesCapWarned = !1, OO._typeByName = new Map, OO._typeCollisionWarned = new Set;
          const EO = OO._generation,
            kO = yield OO._instance._sendMetricsBatch(OO._buildPayload(yO));
          if (EO === OO._generation) switch (OO._retryAfter.record(kO), "retry-later" === kO.kind ? (OO._consecutiveFlushFailures++, OO._flushJitter = pn()) : (OO._consecutiveFlushFailures = 0, OO._flushJitter = 1), OO._flushTimer.pending && OO._flushTimer.arm(OO._nextFlushDelay()), kO.kind) {
            case "ok":
              return;
            case "retry-later":
              return OO._mergeWindowBack(yO), void OO._flushTimer.armNoEarlierThan(OO._nextFlushDelay());
            case "too-large":
              return void OO._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void OO._logger.error("Failed to send metrics batch:", kO.error)
          }
        }))()
      }
      _buildPayload(OO) {
        return yO = this._buildMetrics(OO), EO = function(OO, yO, EO) {
          return Dn(OO, yO, EO)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), kO = this._instance.getLibraryId(), LO = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: Rn(EO)
            },
            scopeMetrics: [{
              scope: {
                name: kO,
                version: LO
              },
              metrics: yO
            }]
          }]
        };
        var yO, EO, kO, LO
      }
      _buildMetrics(OO) {
        const yO = Tn(Date.now()),
          EO = new Map;
        for (const nO of OO.values()) {
          var kO;
          const OO = un(nO.type, nO.name, nO.unit, void 0);
          let dO = EO.get(OO);
          dO || (dO = RL({
            name: nO.name
          }, nO.unit && {
            unit: nO.unit
          }), "count" === nO.type ? dO.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === nO.type ? dO.gauge = {
            dataPoints: []
          } : dO.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, EO.set(OO, dO));
          const BO = tn(null !== (kO = nO.attributes) && void 0 !== kO ? kO : {}, this._logger),
            HO = Tn(nO.windowStartMs);
          if ("count" === nO.type) {
            var LO;
            const OO = {
              attributes: BO,
              startTimeUnixNano: HO,
              timeUnixNano: yO,
              asDouble: null !== (LO = nO.total) && void 0 !== LO ? LO : 0
            };
            dO.sum.dataPoints.push(OO)
          } else if ("gauge" === nO.type) {
            var zO;
            const OO = {
              attributes: BO,
              timeUnixNano: yO,
              asDouble: null !== (zO = nO.last) && void 0 !== zO ? zO : 0
            };
            dO.gauge.dataPoints.push(OO)
          } else nO.hist && dO.histogram.dataPoints.push({
            attributes: BO,
            startTimeUnixNano: HO,
            timeUnixNano: yO,
            count: nO.hist.count,
            sum: nO.hist.sum,
            min: nO.hist.min,
            max: nO.hist.max,
            bucketCounts: nO.hist.bucketCounts,
            explicitBounds: sn
          })
        }
        return Array.from(EO.values())
      }
      _mergeWindowBack(OO) {
        for (const [kO, LO] of OO) {
          const OO = this._series.get(kO);
          if (OO) switch (OO.windowStartMs = Math.min(OO.windowStartMs, LO.windowStartMs), OO.type) {
            case "count":
              var yO, EO;
              OO.total = (null !== (yO = OO.total) && void 0 !== yO ? yO : 0) + (null !== (EO = LO.total) && void 0 !== EO ? EO : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (LO.hist)
                if (OO.hist) {
                  OO.hist.count += LO.hist.count, OO.hist.sum += LO.hist.sum, OO.hist.min = Math.min(OO.hist.min, LO.hist.min), OO.hist.max = Math.max(OO.hist.max, LO.hist.max);
                  for (let yO = 0; OO.hist.bucketCounts.length > yO; yO++) OO.hist.bucketCounts[yO] += LO.hist.bucketCounts[yO]
                } else OO.hist = LO.hist
          } else this._admitNewSeries() && this._series.set(kO, LO)
        }
      }
    };
    const xn = function(OO) {
        let {
          debugEnabled: yO
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const EO = {
          _log(EO) {
            let kO;
            try {
              kO = typeof window > "u" ? void 0 : window
            } catch (OO) {
              return
            }
            for (var zO = arguments.length, nO = new Array(zO > 1 ? zO - 1 : 0), dO = 1; dO < zO; dO++) nO[dO - 1] = arguments[dO];
            kO && (LO.DEBUG || kO.POSTHOG_DEBUG || yO) && !fE(kO.console) && kO.console && ("__rrweb_original__" in kO.console[EO] ? kO.console[EO].__rrweb_original__ : kO.console[EO])(OO, ...nO)
          },
          debug() {
            for (var OO = arguments.length, yO = new Array(OO), kO = 0; kO < OO; kO++) yO[kO] = arguments[kO];
            EO._log("debug", ...yO)
          },
          info() {
            for (var OO = arguments.length, yO = new Array(OO), kO = 0; kO < OO; kO++) yO[kO] = arguments[kO];
            EO._log("log", ...yO)
          },
          warn() {
            for (var OO = arguments.length, yO = new Array(OO), kO = 0; kO < OO; kO++) yO[kO] = arguments[kO];
            EO._log("warn", ...yO)
          },
          error() {
            for (var OO = arguments.length, yO = new Array(OO), kO = 0; kO < OO; kO++) yO[kO] = arguments[kO];
            EO._log("error", ...yO)
          },
          critical() {
            for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
            console.error(OO, ...EO)
          },
          uninitializedWarning(OO) {
            EO.error(`You must initialize PostHog before calling ${OO}`)
          },
          createLogger: (yO, EO) => xn(`${OO} ${yO}`, EO)
        };
        return EO
      },
      Nn = xn("[PostHog.js]"),
      In = Nn.createLogger;

    function Yn(OO, yO) {
      RE(OO) && OO.forEach(yO)
    }

    function Xn(OO, yO) {
      if (!JE(OO))
        if (RE(OO)) OO.forEach(yO);
        else if ((OO => OO instanceof FormData)(OO)) OO.forEach(((OO, EO) => yO(OO, EO)));
      else
        for (const EO in OO) DE.call(OO, EO) && yO(OO[EO], EO)
    }
    const an = function(OO) {
      for (var yO = arguments.length, EO = new Array(yO > 1 ? yO - 1 : 0), kO = 1; kO < yO; kO++) EO[kO - 1] = arguments[kO];
      for (const LO of EO)
        for (const yO in LO) void 0 !== LO[yO] && (OO[yO] = LO[yO]);
      return OO
    };

    function Cn(OO) {
      const yO = Object.keys(OO);
      let EO = yO.length;
      const kO = new Array(EO);
      for (; EO--;) kO[EO] = [yO[EO], OO[yO[EO]]];
      return kO
    }
    const Pn = function(OO) {
        return function() {
          try {
            for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
            return OO.apply(this, EO)
          } catch (OO) {
            Nn.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), Nn.critical(OO)
          }
        }
      },
      rn = function(OO) {
        const yO = {};
        return Xn(OO, (function(OO, EO) {
          (GE(OO) && OO.length > 0 || pE(OO)) && (yO[EO] = OO)
        })), yO
      };

    function Wn(OO) {
      const yO = RL({}, OO);
      for (const EO of ["name", "message", "stack", "cause", "errors"]) try {
        EO in OO && (yO[EO] = OO[EO])
      } catch (OO) {}
      return yO
    }
    const An = ["herokuapp.com", "vercel.app", "netlify.app"];

    function en(OO) {
      const yO = null == OO ? void 0 : OO.hostname;
      if (!GE(yO)) return !1;
      const EO = yO.split(".").slice(-2).join(".");
      for (const kO of An)
        if (EO === kO) return !1;
      return !0
    }

    function Sn(OO, yO, EO, kO) {
      const {
        capture: LO = !1,
        passive: zO = !0
      } = null != kO ? kO : {};
      null == OO || OO.addEventListener(yO, EO, {
        capture: LO,
        passive: zO
      })
    }

    function Mn(OO) {
      return "ph_toolbar_internal" === OO.name
    }
    const Od = OO => {
      if (My) {
        try {
          const yO = OO + "=",
            EO = My.cookie.split(";").filter((OO => OO.length));
          for (let OO = 0; EO.length > OO; OO++) {
            let kO = EO[OO];
            for (;
              " " == kO.charAt(0);) kO = kO.substring(1, kO.length);
            if (0 === kO.indexOf(yO)) return decodeURIComponent(kO.substring(yO.length, kO.length))
          }
        } catch (OO) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(OO) {
      return 0 > OO ? Math.ceil(OO) : Math.floor(OO)
    }), Number.isInteger || (Number.isInteger = function(OO) {
      return pE(OO) && isFinite(OO) && Math.floor(OO) === OO
    });
    var yd = class OO {
        constructor(OO) {
          if (this.bytes = OO, 16 !== OO.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(yO, EO, kO, LO) {
          if (!Number.isInteger(yO) || !Number.isInteger(EO) || !Number.isInteger(kO) || !Number.isInteger(LO) || 0 > yO || 0 > EO || 0 > kO || 0 > LO || yO > 0xffffffffffff || EO > 4095 || kO > 1073741823 || LO > 4294967295) throw new RangeError("invalid field value");
          const zO = new Uint8Array(16);
          return zO[0] = yO / Math.pow(2, 40), zO[1] = yO / Math.pow(2, 32), zO[2] = yO / Math.pow(2, 24), zO[3] = yO / Math.pow(2, 16), zO[4] = yO / 256, zO[5] = yO, zO[6] = 112 | EO >>> 8, zO[7] = EO, zO[8] = 128 | kO >>> 24, zO[9] = kO >>> 16, zO[10] = kO >>> 8, zO[11] = kO, zO[12] = LO >>> 24, zO[13] = LO >>> 16, zO[14] = LO >>> 8, zO[15] = LO, new OO(zO)
        }
        toString() {
          let OO = "";
          for (let yO = 0; this.bytes.length > yO; yO++) OO = OO + (this.bytes[yO] >>> 4).toString(16) + (15 & this.bytes[yO]).toString(16), 3 !== yO && 5 !== yO && 7 !== yO && 9 !== yO || (OO += "-");
          if (36 !== OO.length) throw new Error("Invalid UUIDv7 was generated");
          return OO
        }
        clone() {
          return new OO(this.bytes.slice(0))
        }
        equals(OO) {
          return 0 === this.compareTo(OO)
        }
        compareTo(OO) {
          for (let yO = 0; 16 > yO; yO++) {
            const EO = this.bytes[yO] - OO.bytes[yO];
            if (0 !== EO) return Math.sign(EO)
          }
          return 0
        }
      },
      Ed = class {
        generate() {
          const OO = this.generateOrAbort();
          if (!fE(OO)) return OO;
          {
            this._timestamp = 0;
            const OO = this.generateOrAbort();
            if (fE(OO)) throw new Error("Could not generate UUID after timestamp reset");
            return OO
          }
        }
        generateOrAbort() {
          const OO = (() => {
            const OO = Date.now();
            return pE(OO) && isFinite(OO) ? Math.min(Math.max(Math.floor(OO), 0), 0xffffffffffff) : 0
          })();
          if (OO > this._timestamp) this._timestamp = OO, this._resetCounter();
          else {
            if (this._timestamp >= OO + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return yd.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new Ld
        }
      };
    let kd = OO => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let yO = 0; OO.length > yO; yO++) OO[yO] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return OO
    };
    Ay && !fE(Ay.crypto) && crypto.getRandomValues && (kd = OO => crypto.getRandomValues(OO));
    var Ld = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (kd(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let zd;
    const nd = () => dd().toString(),
      dd = () => (zd || (zd = new Ed)).generate();
    let Bd = "";
    const Hd = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let Qd = null;
    const hd = {
      _is_supported() {
        if (!vE(Qd)) return Qd;
        if (Qd = !1, My) try {
          const OO = `__ph_cookie_support_${nd()}`;
          hd._set(OO, "xyz"), Qd = '"xyz"' === Od(OO), hd._remove(OO)
        } catch (kO) {
          Qd = !1
        }
        return Qd
      },
      _error(OO) {
        Nn.error("cookieStore error: " + OO)
      },
      _get: Od,
      _parse(OO) {
        let yO;
        try {
          yO = JSON.parse(hd._get(OO)) || {}
        } catch (OO) {}
        return yO
      },
      _set(OO, yO, EO, kO, LO) {
        if (!My) return !1;
        try {
          let zO = "",
            nO = "";
          const dO = function(OO, yO) {
            if (yO) {
              let yO = function(OO) {
                let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : My;
                if (Bd) return Bd;
                if (!yO) return "";
                if (["localhost", "127.0.0.1"].includes(OO)) return "";
                const EO = OO.split(".");
                let kO = Math.min(EO.length, 8);
                const LO = "dmn_chk_" + nd();
                for (; !Bd && kO--;) {
                  const OO = EO.slice(kO).join("."),
                    zO = LO + "=1;domain=." + OO + ";path=/";
                  yO.cookie = zO + ";max-age=3", yO.cookie.includes(LO) && (yO.cookie = zO + ";max-age=0", Bd = OO)
                }
                return Bd
              }(OO);
              if (!yO) {
                const EO = (OO => {
                  const yO = OO.match(Hd);
                  return yO ? yO[0] : ""
                })(OO);
                EO !== yO && Nn.info("Warning: cookie subdomain discovery mismatch", EO, yO), yO = EO
              }
              return yO ? "; domain=." + yO : ""
            }
            return ""
          }(My.location.hostname, kO);
          if (EO) {
            const OO = new Date;
            OO.setTime(OO.getTime() + 864e5 * EO), zO = "; expires=" + OO.toUTCString()
          }
          LO && (nO = "; secure");
          const BO = OO + "=" + encodeURIComponent(JSON.stringify(yO)) + zO + "; SameSite=Lax; path=/" + dO + nO;
          return BO.length > 3686.4 && Nn.warn("cookieStore warning: large cookie, len=" + BO.length), My.cookie = BO, !0
        } catch (OO) {
          return !1
        }
      },
      _remove(OO, yO) {
        if ((null == My ? void 0 : My.cookie) && (!yO || !vE(Od(OO)))) try {
          hd._set(OO, "", -1, yO)
        } catch (OO) {
          return
        }
      }
    };
    let Vd = null;
    const td = {
        _is_supported() {
          if (!vE(Vd)) return Vd;
          let OO = !0;
          if (fE(Ay)) OO = !1;
          else try {
            const yO = "__mplssupport__";
            td._set(yO, "xyz"), '"xyz"' !== td._get(yO) && (OO = !1), td._remove(yO)
          } catch (LO) {
            OO = !1
          }
          return OO || Nn.error("localStorage unsupported; falling back to cookie store"), Vd = OO, OO
        },
        _error(OO) {
          Nn.error("localStorage error: " + OO)
        },
        _get(OO) {
          try {
            return null == Ay ? void 0 : Ay.localStorage.getItem(OO)
          } catch (OO) {
            td._error(OO)
          }
          return null
        },
        _parse(OO) {
          try {
            return JSON.parse(td._get(OO)) || {}
          } catch (OO) {}
          return null
        },
        _set(OO, yO) {
          try {
            return null == Ay || Ay.localStorage.setItem(OO, JSON.stringify(yO)), !0
          } catch (OO) {
            td._error(OO)
          }
          return !1
        },
        _remove(OO) {
          try {
            null == Ay || Ay.localStorage.removeItem(OO)
          } catch (OO) {
            td._error(OO)
          }
        }
      },
      gd = [wO, dO, tO, BO, UO, hO, QO, HO, bO],
      wd = [GO, fO, SO, MO, Gy, fy, mO, Uy],
      bd = OO => OO + "_cpm",
      Dd = ["__proto__", "constructor", "prototype"],
      Ud = OO => {
        if (!cE(OO)) return {};
        const yO = {};
        return Object.keys(OO).forEach((EO => {
          -1 === Dd.indexOf(EO) && (yO[EO] = OO[EO])
        })), yO
      },
      Rd = function(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const EO = {};
        return [...wd, ...yO].forEach((yO => {
          const kO = OO[yO];
          fE(kO) || vE(kO) || "" === kO || (EO[yO] = kO)
        })), EO
      },
      Kd = OO => {
        let yO = 5381,
          EO = 2166136261;
        for (let kO = 0; OO.length > kO; kO++) {
          const LO = OO.charCodeAt(kO);
          yO = 33 * yO ^ LO, EO = Math.imul(EO ^ LO, 16777619)
        }
        return OO.length.toString(36) + "." + (yO >>> 0).toString(36) + "." + (EO >>> 0).toString(36)
      },
      cd = (OO, yO) => ({
        p: yO,
        f: Kd(JSON.stringify(OO))
      }),
      Fd = (OO, yO) => {
        if (!yO) return {
          properties: [],
          isValid: !1
        };
        try {
          const EO = hd._parse(bd(OO)),
            kO = (null == EO ? void 0 : EO.f) === Kd(yO) && RE(EO.p);
          return {
            properties: kO ? EO.p : [],
            isValid: kO
          }
        } catch (OO) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      fd = (OO, yO) => yO + "|" + (hd._get(bd(OO)) || ""),
      Gd = {},
      Zd = {
        _is_supported: () => !0,
        _error(OO) {
          Nn.error("memoryStorage error: " + OO)
        },
        _get: OO => OO in Gd ? Gd[OO] : null,
        _parse: OO => OO in Gd ? Gd[OO] : null,
        _set: (OO, yO) => (Gd[OO] = yO, !0),
        _remove(OO) {
          delete Gd[OO]
        }
      };
    let vd = null;
    const Jd = {
      _is_supported() {
        if (!vE(vd)) return vd;
        if (vd = !0, fE(Ay)) vd = !1;
        else try {
          const OO = "__support__";
          Jd._set(OO, "xyz"), '"xyz"' !== Jd._get(OO) && (vd = !1), Jd._remove(OO)
        } catch (kO) {
          vd = !1
        }
        return vd
      },
      _error(OO) {
        Nn.error("sessionStorage error: ", OO)
      },
      _get(OO) {
        try {
          return null == Ay ? void 0 : Ay.sessionStorage.getItem(OO)
        } catch (OO) {
          Jd._error(OO)
        }
        return null
      },
      _parse(OO) {
        try {
          return JSON.parse(Jd._get(OO)) || null
        } catch (OO) {}
        return null
      },
      _set(OO, yO) {
        try {
          return null == Ay || Ay.sessionStorage.setItem(OO, JSON.stringify(yO)), !0
        } catch (OO) {
          Jd._error(OO)
        }
        return !1
      },
      _remove(OO) {
        try {
          null == Ay || Ay.sessionStorage.removeItem(OO)
        } catch (OO) {
          Jd._error(OO)
        }
      }
    };
    var pd = class {
      constructor(OO) {
        this._instance = OO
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
      optInOut(OO) {
        this.pLO._set(this._storageKey, OO ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.pLO._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: OO,
          opt_out_capturing_cookie_prefix: yO,
          consent_persistence_name: EO
        } = this._instance.config;
        return EO || (yO ? yO + OO : "__ph_opt_in_out_" + OO)
      }
      get _storedConsent() {
        const OO = this.pLO._get(this._storageKey);
        return NE(OO) ? 1 : VE(IE, OO) ? 0 : -1
      }
      get pLO() {
        const OO = this._config.opt_out_capturing_persistence_type,
          yO = "localStorage" === OO ? td : hd,
          EO = yO._is_supported() ? yO : Zd;
        if (!this._persistentStore || this._persistentStore !== EO) {
          this._persistentStore = EO;
          const yO = "localStorage" === OO ? hd : td;
          yO._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(NE(yO._get(this._storageKey))), yO._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == Sy ? void 0 : Sy.doNotTrack, null == Sy ? void 0 : Sy.msDoNotTrack, dE.doNotTrack, null == Sy ? void 0 : Sy.globalPrivacyControl].some((OO => NE(OO)))
      }
    };

    function md(OO, yO) {
      var EO;
      const kO = null == OO || null === (EO = OO.config) || void 0 === EO ? void 0 : EO.get_current_url;
      if (!KE(kO)) return yO;
      try {
        const OO = kO(yO);
        return GE(OO) && OO ? OO : yO
      } catch (OO) {
        return Nn.error("Error in get_current_url, falling back to window.location.href", OO), yO
      }
    }

    function jd(OO) {
      var yO;
      return OO instanceof Element && ("__POSTHOG_TOOLBAR__" === OO.id || !!(null === (yO = OO.closest) || void 0 === yO ? void 0 : yO.call(OO, ".toolbar-global-fade-container")))
    }

    function sd(OO) {
      return !!OO && 1 === OO.nodeType
    }

    function od(OO, yO) {
      return !!OO && !!OO.tagName && OO.tagName.toLowerCase() === yO.toLowerCase()
    }

    function ld(OO) {
      return !!OO && 3 === OO.nodeType
    }

    function Td(OO) {
      return !!OO && 11 === OO.nodeType && sd(OO.host)
    }

    function ud(OO) {
      return OO ? tE(OO).split(/\s+/) : []
    }

    function qd(OO, yO) {
      const EO = function(OO) {
        var yO;
        const EO = null == Ay || null === (yO = Ay.location) || void 0 === yO ? void 0 : yO.href;
        return fE(EO) ? void 0 : md(OO, EO)
      }(yO);
      return !!(EO && OO && OO.some((OO => EO.match(OO))))
    }

    function xd(OO) {
      let yO = "";
      switch (typeof OO.className) {
        case "string":
          yO = OO.className;
          break;
        case "object":
          yO = (OO.className && "baseVal" in OO.className ? OO.className.baseVal : null) || OO.getAttribute("class") || "";
          break;
        default:
          yO = ""
      }
      return ud(yO)
    }

    function Nd(OO) {
      return JE(OO) ? null : tE(OO).split(/(\s+)/).filter((OO => UB(OO))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function Id(OO) {
      let yO = "";
      return HB(OO) && !QB(OO) && OO.childNodes && OO.childNodes.length && Xn(OO.childNodes, (function(OO) {
        var EO;
        ld(OO) && OO.textContent && (yO += null !== (EO = Nd(OO.textContent)) && void 0 !== EO ? EO : "")
      })), tE(yO)
    }

    function Yd(OO) {
      var yO;
      return fE(OO.target) ? OO.srcElement || null : (null === (yO = OO.target) || void 0 === yO ? void 0 : yO.shadowRoot) ? OO.composedPath()[0] || null : OO.target || null
    }
    const Xd = ["a", "button", "form", "input", "select", "textarea", "label"];

    function Cd(OO, yO) {
      const EO = OO.matches || OO.matchesSelector || OO.msMatchesSelector || OO.mozMatchesSelector || OO.webkitMatchesSelector || OO.oMatchesSelector;
      try {
        return !!EO && EO.call(OO, yO)
      } catch (OO) {
        return !1
      }
    }

    function Pd(OO, yO) {
      if (fE(yO)) return !0;
      for (const EO of OO)
        if (yO.some((OO => Cd(EO, OO)))) return !0;
      return !1
    }

    function rd(OO) {
      const yO = OO.parentNode;
      return !(!yO || !sd(yO)) && yO
    }
    const Wd = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      Ad = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      ed = [...Ad, "+", "-", "\u2212", "\u2013"],
      Sd = ed.length + 10,
      Md = ["button", "a", "input", "select", "textarea", "label"],
      OB = ["button", "link", "tab", "menuitem", "option"],
      yB = (OO, yO) => /[a-z0-9]/i.test(yO) ? VE(ed, yO) ? new RegExp(`\\b${yO}\\b`).test(OO) : OO.includes(yO) : OO === yO,
      EB = OO => VE(Md, OO.tagName.toLowerCase()) || VE(OB, (OO.getAttribute("role") || "").toLowerCase());

    function kB(OO) {
      let yO = "",
        EO = "";
      const kO = OO => {
        sd(OO) && HB(OO) && !QB(OO) && (yO += ` ${Id(OO)}`, EO = EO || OO.getAttribute("aria-label") || "", Xn(OO.childNodes, kO))
      };
      kO(OO), yO = tE(yO.replace(/\s+/g, " "));
      const LO = (UB(yO) ? yO : "").toLowerCase(),
        zO = OO.getAttribute("aria-label") || (LO ? "" : EO);
      return {
        safeText: LO,
        ariaLabel: tE(zO).toLowerCase()
      }
    }
    const LB = [".ph-no-rageclick", ".ph-no-capture"],
      zB = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function nB(OO, yO) {
      if (!Ay || dB(OO)) return !1;
      let EO, kO, LO;
      var zO, nO;
      if (jE(yO) ? (EO = !!yO && LB, kO = void 0, LO = !1) : (EO = null !== (zO = null == yO ? void 0 : yO.css_selector_ignorelist) && void 0 !== zO ? zO : LB, kO = null == yO ? void 0 : yO.content_ignorelist, LO = null !== (nO = null == yO ? void 0 : yO.ignore_text_selection) && void 0 !== nO && nO), !1 === EO) return !1;
      if (LO && function(OO) {
          return !(!OO || !sd(OO)) && (!!od(OO, "textarea") || (od(OO, "input") ? VE(zB, (OO.getAttribute("type") || "").toLowerCase()) : function(OO) {
            var yO;
            if (OO.isContentEditable) return !0;
            const EO = null === (yO = OO.getAttribute) || void 0 === yO ? void 0 : yO.call(OO, "contenteditable");
            return "true" === EO || "" === EO
          }(OO)))
        }(OO)) return !1;
      const {
        targetElementList: dO
      } = BB(OO, !1);
      return !(kO && function(OO, yO) {
        let EO, {
          safeText: kO,
          ariaLabel: LO
        } = yO;
        if (!0 === OO) EO = Ad;
        else {
          if (!RE(OO)) return !1;
          if (OO.length > Sd) return Nn.error(`[PostHog] content_ignorelist array cannot exceed ${Sd} items. Use css_selector_ignorelist for more complex matching.`), !1;
          EO = OO.map((OO => OO.toLowerCase()))
        }
        return EO.some((OO => yB(kO, OO) || yB(LO, OO)))
      }(kO, function(OO, yO) {
        for (const EO of yO)
          if (EB(EO)) return kB(EO);
        for (const EO of yO) {
          try {
            if ("pointer" !== (null == Ay ? void 0 : Ay.getComputedStyle(EO).getPropertyValue("cursor"))) break
          } catch (OO) {
            break
          }
          const yO = kB(EO);
          if (yO.safeText || yO.ariaLabel) return yO
        }
        return kB(OO)
      }(OO, dO)) || Pd(dO, EO))
    }
    const dB = OO => !OO || od(OO, "html") || !sd(OO),
      BB = (OO, yO) => {
        if (!Ay || dB(OO)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let EO = !1;
        const kO = [OO];
        let LO = OO;
        for (; LO.parentNode && !od(LO, "body");) {
          if (Td(LO.parentNode)) {
            kO.push(LO.parentNode.host), LO = LO.parentNode.host;
            continue
          }
          const zO = rd(LO);
          if (!zO) break;
          if (yO || Xd.indexOf(zO.tagName.toLowerCase()) > -1) EO = !0;
          else try {
            const OO = Ay.getComputedStyle(zO);
            OO && "pointer" === OO.getPropertyValue("cursor") && (EO = !0)
          } catch (OO) {}
          kO.push(zO), LO = zO
        }
        return {
          parentIsUsefulElement: EO,
          targetElementList: kO
        }
      };

    function HB(OO) {
      const yO = new Set;
      let EO = 0;
      for (let zO = OO; zO.parentNode && !od(zO, "body"); zO = zO.parentNode) {
        if (EO++ >= 1e3 || yO.has(zO)) return !1;
        yO.add(zO);
        const OO = xd(zO);
        if (VE(OO, "ph-sensitive") || VE(OO, "ph-no-capture")) return !1
      }
      if (VE(xd(OO), "ph-include")) return !0;
      const kO = OO.type || "";
      if (GE(kO)) switch (kO.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const LO = OO.name || OO.id || "";
      return !GE(LO) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(LO.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function QB(OO) {
      return !!(od(OO, "input") && !["button", "checkbox", "submit", "reset"].includes(OO.type) || od(OO, "select") || od(OO, "textarea") || "true" === OO.getAttribute("contenteditable"))
    }
    const hB = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      VB = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      tB = [16, 15, 14, 13],
      gB = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      wB = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      bB = /[0-9A-Za-z_]/;

    function DB(OO) {
      let yO = 0,
        EO = !1;
      for (let kO = OO.length - 1; kO >= 0; kO--) {
        let LO = OO.charCodeAt(kO) - 48;
        EO && (LO *= 2, LO > 9 && (LO -= 9)), yO += LO, EO = !EO
      }
      return yO % 10 == 0
    }

    function UB(OO) {
      let yO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (JE(OO)) return !1;
      if (GE(OO)) {
        if (OO = tE(OO), yO ? hB.test((OO || "").replace(/[- ]/g, "")) : function(OO) {
            let yO;
            for (VB.lastIndex = 0; yO = VB.exec(OO);) {
              const OO = yO[2];
              if (!OO) continue;
              const EO = OO.replace(/[- ]/g, "");
              for (let yO = 0; EO.length > yO; yO++)
                for (const OO of tB) {
                  const kO = yO + OO;
                  if (EO.length >= kO) {
                    const OO = EO.slice(yO, kO);
                    if (hB.test(OO) && DB(OO)) return !0
                  }
                }
            }
            return !1
          }(OO)) return !1;
        if (yO ? gB.test(OO) : function(OO) {
            let yO;
            for (wB.lastIndex = 0; yO = wB.exec(OO);) {
              const OO = yO[1],
                EO = yO[3];
              if (!(OO && EO && bB.test(OO) && bB.test(EO))) return !0
            }
            return !1
          }(OO)) return !1
      }
      return !0
    }

    function RB(OO) {
      let yO = Id(OO);
      return yO = `${yO} ${KB(OO)}`.trim(), UB(yO) ? yO : ""
    }

    function KB(OO) {
      let yO = "";
      return OO && OO.childNodes && OO.childNodes.length && Xn(OO.childNodes, (function(OO) {
        var EO;
        if (OO && "span" === (null === (EO = OO.tagName) || void 0 === EO ? void 0 : EO.toLowerCase())) try {
          const EO = Id(OO);
          yO = `${yO} ${EO}`.trim(), OO.childNodes && OO.childNodes.length && (yO = `${yO} ${KB(OO)}`.trim())
        } catch (OO) {
          Nn.error("[AutoCapture]", OO)
        }
      })), yO
    }

    function cB(OO) {
      return OO.replace(/"|\\"/g, '\\"')
    }

    function FB(OO) {
      const yO = OO.attr__class;
      if (yO) return RE(yO) ? yO : ud(yO)
    }
    const fB = In("[Dead Clicks]"),
      GB = () => !0,
      ZB = OO => {
        var yO;
        const EO = !!(null === (yO = OO.instance.persistence) || void 0 === yO ? void 0 : yO.get_property(NO)),
          kO = OO.instance.config.capture_dead_clicks;
        return jE(kO) ? kO : !!cE(kO) || EO
      };
    var vB = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(OO, yO, EO) {
        this.instance = OO, this.isEnabled = yO, this.onCapture = EO, this.startIfEnabledOrStop()
      }
      onRemoteConfig(OO) {
        if (!OO.ok) return;
        const yO = OO.config;
        "captureDeadClicks" in yO && (this.instance.persistence && this.instance.persistence.register({
          [NO]: yO.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(OO) {
        var yO, EO, kO;
        (null === (yO = dE.__PosthogExtensions__) || void 0 === yO ? void 0 : yO.initDeadClicksAutocapture) ? OO(): null === (EO = dE.__PosthogExtensions__) || void 0 === EO || null === (kO = EO.loadExternalDependency) || void 0 === kO || kO.call(EO, this.instance, "dead-clicks-autocapture", (yO => {
          yO ? fB.error("failed to load script", yO) : OO()
        }))
      }
      _start() {
        var OO;
        if (My) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (OO = dE.__PosthogExtensions__) || void 0 === OO ? void 0 : OO.initDeadClicksAutocapture)) {
            const OO = cE(this.instance.config.capture_dead_clicks) ? RL({}, this.instance.config.capture_dead_clicks) : {};
            OO.__onCapture = this.onCapture, this.onCapture && (OO.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = dE.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, OO), this._lazyLoadedDeadClicksAutocapture.start(My), fB.info("starting...")
          }
        } else fB.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, fB.info("stopping..."))
      }
    };
    const JB = In("[SegmentIntegration]");

    function pB(OO, yO) {
      let EO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const kO = OO.config.segment;
      if (!kO) return yO();
      const {
        analytics: LO,
        filterProperties: zO
      } = (OO => KE(OO.register))(nO = kO) ? {
        analytics: nO
      } : nO;
      var nO;
      ! function(OO, yO, EO, kO) {
        const LO = yO => {
            const LO = () => yO.anonymousId() || nd();
            OO.config.get_device_id = LO, kO && yO.id() && (OO.register({
              distinct_id: yO.id(),
              $device_id: LO()
            }), OO.persistence.set_property(Uy, Yy)), EO(kO ? void 0 : yO.anonymousId() || void 0)
          },
          zO = yO.user();
        "then" in zO && KE(zO.then) ? zO.then(LO) : LO(zO)
      }(OO, LO, (EO => {
        LO.register(function(OO, yO) {
          let {
            filterProperties: EO
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || JB.warn("This browser does not have Promise support, and can not use the segment integration");
          const kO = (kO, LO) => {
            if (!LO) return kO;
            const zO = !!yO && kO.event.anonymousId === yO && !kO.event.userId;
            zO || kO.event.userId || kO.event.anonymousId === OO.get_distinct_id() || (JB.info("No userId set, resetting PostHog"), OO.reset()), zO || (yO = void 0), kO.event.userId && kO.event.userId !== OO.get_distinct_id() && (JB.info("UserId set, identifying with PostHog"), OO.identify(kO.event.userId));
            let nO = OO.calculateEventProperties(LO, kO.event.properties);
            if (!JE(EO)) {
              const OO = kO.event.properties || {},
                yO = {};
              for (const EO of Object.keys(nO)) DE.call(OO, EO) || (yO[EO] = nO[EO]);
              const LO = ((OO, yO) => {
                const EO = RE(OO) ? OO : [OO];
                let kO = RL({}, yO);
                for (const LO of EO) try {
                  if (kO = LO(kO), JE(kO)) return null
                } catch (OO) {
                  return JB.error("Error in Segment filterProperties:", OO), null
                }
                return kO
              })(EO, yO);
              if (JE(LO)) return kO;
              nO = LO
            }
            return kO.event.properties = Object.assign({}, nO, kO.event.properties), kO
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: OO => kO(OO, OO.event.event),
            page: OO => kO(OO, Cy),
            identify: OO => kO(OO, ry),
            screen: OO => kO(OO, "$screen")
          }
        }(OO, EO, {
          filterProperties: zO
        })).then((() => {
          yO()
        }), (OO => {
          JB.error("Failed to register the Segment integration", OO), yO()
        }))
      }), EO)
    }
    const mB = "posthog-js";

    function jB(OO) {
      let {
        organization: yO,
        projectId: EO,
        prefix: kO,
        severityAllowList: LO = ["error"],
        sendExceptionsToPostHog: zO = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return nO => {
        var dO, BO, HO, QO, hO;
        if ("*" !== LO && !LO.includes(nO.level) || !OO.__loaded) return nO;
        nO.tags || (nO.tags = {});
        const VO = OO.requestRouter.endpointFor("ui", `/project/${OO.config.token}/person/${OO.get_distinct_id()}`);
        nO.tags["PostHog Person URL"] = VO, OO.sessionRecordingStarted() && (nO.tags["PostHog Recording URL"] = OO.get_session_replay_url({
          withTimestamp: !0
        }));
        const tO = (null === (dO = nO.exception) || void 0 === dO ? void 0 : dO.values) || [],
          gO = tO.map((OO => RL(RL({}, OO), {}, {
            stacktrace: OO.stacktrace ? RL(RL({}, OO.stacktrace), {}, {
              type: "raw",
              frames: (OO.stacktrace.frames || []).map((OO => RL(RL({}, OO), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          wO = {
            $exception_message: (null === (BO = tO[0]) || void 0 === BO ? void 0 : BO.value) || nO.message,
            $exception_type: null === (HO = tO[0]) || void 0 === HO ? void 0 : HO.type,
            $exception_level: nO.level,
            $exception_list: gO,
            $sentry_event_id: nO.event_id,
            $sentry_exception: nO.exception,
            $sentry_exception_message: (null === (QO = tO[0]) || void 0 === QO ? void 0 : QO.value) || nO.message,
            $sentry_exception_type: null === (hO = tO[0]) || void 0 === hO ? void 0 : hO.type,
            $sentry_tags: nO.tags
          };
        var bO;
        return yO && EO && (wO.$sentry_url = (kO || "https://sentry.io/organizations/") + yO + "/issues/?project=" + EO + "&query=" + nO.event_id), zO && (null === (bO = OO.exceptions) || void 0 === bO || bO.sendExceptionEvent(wO)), nO
      }
    }
    var sB = class {
        constructor(OO, yO, EO, kO, LO, zO) {
          this.name = mB, this.setupOnce = function(nO) {
            nO(jB(OO, {
              organization: yO,
              projectId: EO,
              prefix: kO,
              severityAllowList: LO,
              sendExceptionsToPostHog: null == zO || zO
            }))
          }
        }
      },
      oB = class {
        constructor(OO) {
          this._onSessionIdChange = (OO, yO, EO) => {
            EO && (EO.noSessionId || EO.activityTimeout || EO.sessionPastMaximumLength || EO.crossTabAdoption) && (Nn.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: OO,
              changeReason: EO
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = OO, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var OO;
          this._unsubscribeSessionId = null === (OO = this._instance.sessionManager) || void 0 === OO ? void 0 : OO.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var OO;
          null === (OO = this._unsubscribeSessionId) || void 0 === OO || OO.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(OO, yO) {
          var EO;
          const kO = this._previousPageViewProperties(OO, yO);
          return this._currentPageview = {
            pathname: null !== (EO = null == Ay ? void 0 : Ay.location.pathname) && void 0 !== EO ? EO : "",
            pageViewId: yO,
            timestamp: OO
          }, this._instance.scrollManager.resetContext(), kO
        }
        doPageLeave(OO) {
          var yO;
          return this._previousPageViewProperties(OO, null === (yO = this._currentPageview) || void 0 === yO ? void 0 : yO.pageViewId)
        }
        doEvent() {
          var OO;
          return {
            $pageview_id: null === (OO = this._currentPageview) || void 0 === OO ? void 0 : OO.pageViewId
          }
        }
        _previousPageViewProperties(OO, yO) {
          const EO = this._currentPageview;
          if (!EO) return {
            $pageview_id: yO
          };
          let kO = {
            $pageview_id: yO,
            $prev_pageview_id: EO.pageViewId
          };
          const LO = this._instance.scrollManager.getContext();
          if (LO && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: OO,
              lastScrollY: yO,
              maxScrollY: EO,
              maxContentHeight: zO,
              lastContentY: nO,
              maxContentY: dO
            } = LO;
            if (!(fE(OO) || fE(yO) || fE(EO) || fE(zO) || fE(nO) || fE(dO))) {
              OO = Math.ceil(OO), yO = Math.ceil(yO), EO = Math.ceil(EO), zO = Math.ceil(zO), nO = Math.ceil(nO), dO = Math.ceil(dO);
              const LO = OO > 1 ? rE(yO / OO, 0, 1, Nn) : 1,
                BO = OO > 1 ? rE(EO / OO, 0, 1, Nn) : 1,
                HO = zO > 1 ? rE(nO / zO, 0, 1, Nn) : 1,
                QO = zO > 1 ? rE(dO / zO, 0, 1, Nn) : 1;
              kO = an(kO, {
                $prev_pageview_last_scroll: yO,
                $prev_pageview_last_scroll_percentage: LO,
                $prev_pageview_max_scroll: EO,
                $prev_pageview_max_scroll_percentage: BO,
                $prev_pageview_last_content: nO,
                $prev_pageview_last_content_percentage: HO,
                $prev_pageview_max_content: dO,
                $prev_pageview_max_content_percentage: QO
              })
            }
          }
          return EO.pathname && (kO.$prev_pageview_pathname = EO.pathname), EO.timestamp && (kO.$prev_pageview_duration = (OO.getTime() - EO.timestamp.getTime()) / 1e3), kO
        }
      };
    const iB = ["flags", "surveys"],
      lB = {
        [FO]: {
          exposure: "hidden"
        },
        [vO]: {
          exposure: "hidden"
        },
        [JO]: {
          exposure: "hidden"
        },
        [oO]: {
          exposure: "hidden"
        },
        [mO]: {
          exposure: "hidden"
        },
        [sO]: {
          exposure: "hidden"
        },
        [iO]: {
          exposure: "event"
        },
        [lO]: {
          exposure: "hidden"
        },
        [YO]: {
          exposure: "hidden"
        },
        [TO]: {
          exposure: "event"
        },
        [uO]: {
          exposure: "hidden"
        },
        [qO]: {
          exposure: "event"
        },
        [xO]: {
          exposure: "event"
        },
        [NO]: {
          exposure: "event"
        },
        [IO]: {
          exposure: "hidden"
        },
        [XO]: {
          exposure: "event"
        },
        [aO]: {
          exposure: "hidden"
        },
        [CO]: {
          exposure: "hidden"
        },
        [SO]: {
          exposure: "hidden"
        },
        [MO]: {
          exposure: "event"
        },
        [PO]: {
          exposure: "event",
          shouldSkipFromEventProperties: OO => vE(OO)
        },
        [Oy]: {
          exposure: "event"
        },
        [yy]: {
          exposure: "event"
        },
        [Ey]: {
          exposure: "event"
        },
        [ky]: {
          exposure: "event"
        },
        [Ly]: {
          exposure: "hidden"
        },
        [tO]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [dO]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [nO]: {
          exposure: "hidden"
        },
        [BO]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [UO]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [hO]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [VO]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [RO]: {
          exposure: "hidden"
        },
        [KO]: {
          exposure: "hidden"
        },
        [wO]: {
          exposure: "hidden"
        },
        [gO]: {
          exposure: "hidden"
        },
        [ny]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [dy]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [By]: {
          exposure: "event"
        },
        [Hy]: {
          exposure: "hidden"
        },
        [Qy]: {
          exposure: "hidden"
        },
        [hy]: {
          exposure: "hidden"
        },
        [Vy]: {
          exposure: "hidden"
        },
        [ty]: {
          exposure: "hidden"
        },
        [gy]: {
          exposure: "event"
        },
        [wy]: {
          exposure: "event"
        },
        [by]: {
          exposure: "event"
        },
        [Dy]: {
          exposure: "event"
        },
        [bO]: {
          exposure: "hidden"
        },
        [DO]: {
          exposure: "hidden"
        },
        [zy]: {
          exposure: "event"
        },
        [HO]: {
          exposure: "hidden"
        },
        [QO]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [Uy]: {
          exposure: "hidden"
        },
        [Ry]: {
          exposure: "hidden"
        },
        [Ky]: {
          exposure: "hidden"
        },
        [cy]: {
          exposure: "hidden"
        },
        [Fy]: {
          exposure: "hidden"
        },
        [fy]: {
          exposure: "hidden"
        },
        [Gy]: {
          exposure: "hidden"
        },
        [rO]: {
          exposure: "event"
        },
        [WO]: {
          exposure: "event"
        },
        [AO]: {
          exposure: "event"
        },
        [eO]: {
          exposure: "event"
        },
        [Jy]: {
          exposure: "event"
        },
        [py]: {
          exposure: "event"
        },
        [my]: {
          exposure: "hidden"
        },
        [jy]: {
          exposure: "hidden"
        },
        [sy]: {
          exposure: "hidden"
        },
        [oy]: {
          exposure: "hidden"
        },
        [iy]: {
          exposure: "hidden"
        },
        [ly]: {
          exposure: "hidden"
        },
        [Ty]: {
          exposure: "hidden"
        },
        [uy]: {
          exposure: "hidden"
        },
        [qy]: {
          exposure: "hidden"
        },
        [xy]: {
          exposure: "event"
        }
      },
      TB = [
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
      uB = OO => {
        const yO = lB[OO];
        if (yO) return yO;
        for (const [EO, kO] of TB)
          if (0 === OO.indexOf(EO)) return kO
      };

    function qB() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (kO) {
        return
      }
    }
    const xB = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (kO) {
          return !1
        }
      },
      NB = (OO, yO) => OO >= yO && xB(),
      IB = (OO, yO, EO, kO) => {
        if (0 === OO) {
          if (xB()) {
            const OO = yO + 1;
            return OO === EO && kO(), OO
          }
          return yO
        }
        return 0
      },
      YB = (OO, yO) => {
        try {
          let EO;
          return JSON.stringify(OO, ((OO, yO) => {
            var kO;
            return TE(yO) ? (null !== (kO = EO) && void 0 !== kO || (EO = new WeakMap), EO.has(yO) || EO.set(yO, Wn(yO)), EO.get(yO)) : "bigint" == typeof yO ? yO.toString() : yO
          }), yO)
        } catch (yO) {
          return wE(OO)
        }
      },
      XB = OO => {
        const yO = null == My ? void 0 : My.createElement("a");
        return fE(yO) ? null : (yO.href = OO, yO)
      },
      aB = function(OO, yO) {
        const EO = ((OO.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let kO;
        for (let LO = 0; EO.length > LO; LO++) {
          const OO = EO[LO].split("=");
          if (OO[0] === yO) {
            kO = OO;
            break
          }
        }
        if (!RE(kO) || 2 > kO.length) return "";
        {
          let OO = kO[1];
          try {
            OO = decodeURIComponent(OO)
          } catch (yO) {
            Nn.error("Skipping decoding for malformed query param: " + OO)
          }
          return OO.replace(/\+/g, " ")
        }
      },
      CB = function(OO, yO, EO) {
        if (!OO || !yO || !yO.length) return OO;
        const kO = OO.split("#"),
          LO = kO[1],
          zO = (kO[0] || "").split("?"),
          nO = zO[1],
          dO = zO[0],
          BO = (nO || "").split("&"),
          HO = [];
        for (let hO = 0; BO.length > hO; hO++) {
          const OO = BO[hO].split("=");
          RE(OO) && (yO.includes(OO[0]) ? HO.push(OO[0] + "=" + EO) : HO.push(BO[hO]))
        }
        let QO = dO;
        return null != nO && (QO += "?" + HO.join("&")), null != LO && (QO += "#" + LO), QO
      },
      PB = function(OO, yO) {
        const EO = OO.match(new RegExp(yO + "=([^&]*)"));
        return EO ? EO[1] : null
      },
      rB = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      WB = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...rB],
      AB = "<masked>",
      eB = ["li_fat_id"];

    function SB(OO, yO, EO) {
      if (!My) return {};
      const kO = yO ? [...rB, ...EO || []] : [],
        LO = MB(CB(My.URL, kO, AB), OO),
        zO = function() {
          const OO = {};
          return Xn(eB, (function(yO) {
            const EO = Od(yO);
            OO[yO] = EO || null
          })), OO
        }();
      return an(zO, LO)
    }

    function MB(OO, yO) {
      const EO = WB.concat(yO || []),
        kO = {};
      return Xn(EO, (function(yO) {
        const EO = aB(OO, yO);
        kO[yO] = EO || null
      })), kO
    }

    function OH(OO) {
      const yO = function(OO) {
          return OO ? 0 === OO.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === OO.search("https?://(.*)bing.com") ? "bing" : 0 === OO.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === OO.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(OO),
        EO = "yahoo" != yO ? "q" : "p",
        kO = {};
      if (!vE(yO)) {
        kO.$search_engine = yO;
        const OO = My ? aB(My.referrer, EO) : "";
        OO.length && (kO.ph_keyword = OO)
      }
      return kO
    }

    function yH() {
      return navigator.language || navigator.userLanguage
    }

    function EH() {
      const OO = yH();
      return "string" == typeof OO ? OO.split("-")[0] : void 0
    }
    const kH = "$direct";

    function LH() {
      return (null == My ? void 0 : My.referrer) || kH
    }

    function zH(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const kO = OO ? [...rB, ...yO || []] : [],
        LO = EO ? hL(null == OE ? void 0 : OE.href) : null == OE ? void 0 : OE.href,
        zO = null == LO ? void 0 : LO.substring(0, 1e3);
      return {
        r: LH().substring(0, 1e3),
        u: zO ? CB(zO, kO, AB) : void 0
      }
    }

    function nH(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var EO;
      const {
        r: kO,
        u: LO
      } = OO, zO = yO ? hL(LO) : LO, nO = {
        $referrer: kO,
        $referring_domain: null == kO ? void 0 : kO == kH ? kH : null === (EO = XB(kO)) || void 0 === EO ? void 0 : EO.host
      };
      if (zO) {
        nO.$current_url = zO;
        const OO = XB(zO);
        nO.$host = null == OO ? void 0 : OO.host, nO.$pathname = null == OO ? void 0 : OO.pathname;
        const yO = MB(zO);
        an(nO, yO)
      }
      if (kO) {
        const OO = OH(kO);
        an(nO, OO)
      }
      return nO
    }

    function dH() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (kO) {
        return
      }
    }
    const BH = {
        flags: QO,
        surveys: dy
      },
      HH = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      QH = OO => `${OO}_cookie_identity_change_pending`,
      hH = OO => {
        let yO = "",
          EO = 0;
        for (const kO of OO) {
          const OO = encodeURIComponent(JSON.stringify(kO).slice(1, -1)).length;
          if (EO + OO > 1e3) break;
          yO += kO, EO += OO
        }
        return yO
      },
      VH = "main",
      tH = [tO, dO, BO, UO, hO, QO, VO, wO],
      gH = OO => -1 !== tH.indexOf(OO),
      wH = [mO, sO],
      bH = OO => -1 !== wH.indexOf(OO),
      DH = (OO, yO) => {
        try {
          return JSON.stringify(OO) === JSON.stringify(yO)
        } catch (zO) {
          return OO === yO
        }
      },
      UH = OO => {
        if (!OO) return {};
        const yO = JSON.parse(OO);
        return cE(yO) ? yO : {}
      },
      RH = (OO, yO) => {
        Xn(OO, ((EO, kO) => {
          const LO = uB(kO);
          LO && "event" !== LO.exposure || {}.hasOwnProperty.call(yO, kO) || delete OO[kO]
        }))
      };
    var KH = class {
      constructor(OO, yO) {
        let EO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !OO.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = OO, this._ownsSplitStorage = EO, this.props = {}, this._campaign_params_url = void 0, this._name = (OO => {
            let yO = "";
            return OO.token && (yO = OO.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), OO.persistence_name ? "ph_" + OO.persistence_name : "ph_" + yO + "_posthog"
          })(OO), this._disabled = OO.disable_persistence || !!yO, this.pLO = this._buildStorage(OO), this._splitStorage = this._resolveSplitStorage(OO), this.load(kO), this._markLoadedCrossTabFeatureFlagChangesPending(), OO.debug && Nn.info("Persistence loaded", OO.persistence, RL({}, this.props)), this.update_config(OO, OO, yO), this.save(), Ay) {
          const OO = () => this.flush();
          Sn(Ay, "beforeunload", OO, {
            capture: !1
          }), Sn(Ay, "pagehide", OO, {
            capture: !1
          }), this._onStorage = OO => {
            if (this._splitStorageEligible && (!OO.storageArea || OO.storageArea === (null == Ay ? void 0 : Ay.localStorage)) && OO.key)
              if (OO.key !== this._name) {
                if (this._splitStorage) {
                  const yO = iB.find((yO => OO.key === this._groupEntryName(yO)));
                  yO && this._syncCrossTabFeatureFlagProperties(OO.key, yO)
                }
              } else this._syncCrossTabFeatureFlagProperties(OO.key, VH)
          }, Sn(Ay, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(OO) {
        Object.entries(OO).forEach((OO => {
          let [yO, EO] = OO;
          const kO = this._pendingCrossTabFeatureFlagChanges.get(yO);
          if (!gH(yO) || !0 === kO) return;
          if (!0 === EO) return void this._setCrossTabFeatureFlagChangesPending(yO, !0);
          const LO = new Set(kO || []);
          EO.forEach((OO => LO.add(OO))), LO.size && this._setCrossTabFeatureFlagChangesPending(yO, LO)
        }))
      }
      onCrossTabFeatureFlagChange(OO) {
        return this._crossTabFeatureFlagHandlers.add(OO), () => this._crossTabFeatureFlagHandlers.delete(OO)
      }
      destroy() {
        this._onStorage && Ay && (Ay.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(OO, yO) {
        let EO, kO, LO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (kO = td._get(OO), vE(kO)) {
            const OO = this._slotWriteState(yO);
            return OO.storageValue = null, yO !== VH && (OO.persisted = !1), !1
          }
          EO = UH(kO)
        } catch (OO) {
          return !1
        }
        const zO = yO === VH ? EO : td._parse(this._name);
        if (zO && this._hasCrossTabFeatureFlagIdentityMismatch(zO)) return !1;
        const nO = this._mergeCrossTabFeatureFlagProperties(EO, yO, LO);
        return yO === VH && this._splitStorage && !DH(this._partitionProps().main, EO) || this._rememberCrossTabStorageFingerprint(EO, yO, !0, kO), nO
      }
      _hasCrossTabFeatureFlagIdentityMismatch(OO) {
        const yO = this.props[fO],
          EO = OO[fO];
        return !fE(yO) && !fE(EO) && yO !== EO
      }
      _rememberCrossTabStorageFingerprint(OO, yO, EO, kO) {
        const LO = this._slotWriteState(yO);
        LO.storageValue = kO, yO !== VH && (LO.persisted = EO);
        try {
          LO.fingerprint = this._entryFingerprint(OO, yO)
        } catch (OO) {
          LO.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(OO, yO, EO) {
        let kO = !1;
        return tH.forEach((EO => {
          var LO;
          const zO = null === (LO = uB(EO)) || void 0 === LO ? void 0 : LO.storageGroup;
          if (yO === VH && this._splitStorage && zO || yO !== VH && zO !== yO) return;
          const nO = EO in OO,
            dO = this._mergePendingCrossTabFeatureFlagChanges(EO, nO ? OO[EO] : void 0),
            BO = this._pendingCrossTabFeatureFlagChanges.has(EO) ? EO in this.props : nO;
          BO === EO in this.props && DH(dO, this.props[EO]) || (BO ? this._setProp(EO, dO, !1) : this._deleteProp(EO, !1), kO = !0)
        })), kO && EO && this._crossTabFeatureFlagHandlers.forEach((OO => OO())), kO
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const OO = td._get(this._name),
            yO = this._slotWriteState(VH);
          let EO, kO = !1,
            LO = !1;
          if (OO !== yO.storageValue)
            if (vE(OO)) yO.storageValue = null;
            else {
              if (EO = UH(OO), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(EO), this._crossTabFeatureFlagIdentityMismatch) return !1;
              LO = this._mergeCrossTabFeatureFlagProperties(EO, VH, !1), !this._splitStorage || DH(this._partitionProps().main, EO) ? this._rememberCrossTabStorageFingerprint(EO, VH, !0, OO) : yO.storageValue = OO, kO = !0
            } return this._splitStorage && iB.forEach((OO => {
            const yO = td._get(this._groupEntryName(OO)),
              zO = this._slotWriteState(OO),
              nO = EO || {},
              dO = kO && tH.some((yO => {
                var EO;
                return (null === (EO = uB(yO)) || void 0 === EO ? void 0 : EO.storageGroup) === OO && yO in nO
              }));
            if (yO === zO.storageValue && !dO) return;
            if (vE(yO)) return zO.storageValue = null, zO.persisted = !1, void(dO && (LO = this._mergeCrossTabFeatureFlagProperties(nO, OO, !1) || LO));
            const BO = UH(yO);
            LO = this._mergeCrossTabFeatureFlagProperties(BO, OO, !1) || LO, this._rememberCrossTabStorageFingerprint(BO, OO, !0, yO)
          })), LO
        } catch (kO) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(OO, yO) {
        this._pendingCrossTabFeatureFlagChanges.set(OO, yO);
        const EO = uB(OO);
        (null == EO ? void 0 : EO.volatile) || (this._slotWriteState((this._splitStorage ? null == EO ? void 0 : EO.storageGroup : void 0) || VH).fingerprint = void 0, this._markGroupDirty(OO))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        tH.forEach((OO => this._pendingCrossTabFeatureFlagChanges.set(OO, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const OO = td._get(this._name),
            yO = UH(OO);
          this._slotWriteState(VH).storageValue = OO, tH.forEach((OO => {
            var EO;
            const kO = this._splitStorage ? null === (EO = uB(OO)) || void 0 === EO ? void 0 : EO.storageGroup : void 0,
              LO = kO ? td._get(this._groupEntryName(kO)) : null;
            if (kO) {
              const OO = this._slotWriteState(kO);
              OO.storageValue = LO, OO.persisted = !vE(LO)
            }
            const zO = kO && !vE(LO) ? UH(LO) : yO;
            OO in this.props ? this._markPendingCrossTabFeatureFlagChanges(OO, zO[OO], this.props[OO]) : OO in zO && this._setCrossTabFeatureFlagChangesPending(OO, !0)
          }))
        } catch (kO) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(OO, yO) {
        const EO = this._pendingCrossTabFeatureFlagChanges.get(OO);
        if (!EO) return yO;
        if (!0 === EO) return this.props[OO];
        if ("$active_feature_flags" === OO) {
          const kO = new Set(RE(yO) ? yO : []),
            LO = new Set(RE(this.props[OO]) ? this.props[OO] : []);
          return EO.forEach((OO => LO.has(OO) ? kO.add(OO) : kO.delete(OO))), Array.from(kO)
        }
        const kO = cE(yO) ? RL({}, yO) : {},
          LO = cE(this.props[OO]) ? this.props[OO] : {};
        return EO.forEach((OO => {
          OO in LO ? kO[OO] = LO[OO] : delete kO[OO]
        })), kO
      }
      _markPendingCrossTabFeatureFlagChanges(OO, yO, EO) {
        if (!gH(OO)) return;
        const kO = this._pendingCrossTabFeatureFlagChanges.get(OO);
        if (!0 === kO) return;
        let LO = yO;
        if (this._splitStorageEligible) try {
          var zO;
          const yO = this._splitStorage ? null === (zO = uB(OO)) || void 0 === zO ? void 0 : zO.storageGroup : void 0,
            EO = yO ? this._groupEntryName(yO) : this._name;
          LO = UH(td._get(EO))[OO]
        } catch (OO) {}
        const nO = new Set(kO || []);
        if ("$active_feature_flags" === OO) {
          if (!fE(yO) && !RE(yO) || !fE(LO) && !RE(LO) || !RE(EO)) return void this._setCrossTabFeatureFlagChangesPending(OO, !0);
          const kO = new Set(yO || []),
            zO = new Set(LO || []),
            dO = new Set(EO);
          new Set([...kO, ...dO]).forEach((OO => {
            kO.has(OO) !== dO.has(OO) && nO.add(OO)
          })), nO.forEach((OO => {
            zO.has(OO) === dO.has(OO) && nO.delete(OO)
          }))
        } else {
          if (!cE(EO)) return void(DH(LO, EO) ? this._pendingCrossTabFeatureFlagChanges.delete(OO) : this._setCrossTabFeatureFlagChangesPending(OO, !0));
          {
            if (!fE(yO) && !cE(yO) || fE(yO) && FE(EO) && fE(LO)) return void this._setCrossTabFeatureFlagChangesPending(OO, !0);
            const kO = cE(yO) ? yO : {},
              zO = cE(LO) ? LO : {};
            new Set([...Object.keys(kO), ...Object.keys(EO)]).forEach((OO => {
              OO in kO == OO in EO && DH(kO[OO], EO[OO]) || nO.add(OO)
            })), nO.forEach((OO => {
              OO in zO == OO in EO && DH(zO[OO], EO[OO]) && nO.delete(OO)
            }))
          }
        }
        nO.size ? this._setCrossTabFeatureFlagChangesPending(OO, nO) : this._pendingCrossTabFeatureFlagChanges.delete(OO)
      }
      _saveDebounceMs() {
        var OO;
        const yO = null === (OO = this._config) || void 0 === OO ? void 0 : OO.persistence_save_debounce_ms;
        return pE(yO) && yO > 0 ? yO : 0
      }
      _rememberCurrentCookieProperties(OO) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (OO) try {
            const yO = Rd(OO, this._config.cookie_persisted_properties || []),
              EO = cd(yO, this._config.cookie_persisted_properties || []),
              kO = JSON.stringify(yO) + "|" + JSON.stringify(EO),
              LO = hd._get(this._name) || void 0;
            LO && fd(this._name, LO) === kO && (this._lastSeenCookiePropertiesFingerprint = kO, this._lastSeenMainCookieValue = LO)
          } catch (OO) {} else try {
            const OO = hd._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = OO ? fd(this._name, OO) : void 0, this._lastSeenMainCookieValue = OO
          } catch (OO) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(OO) {
        let yO, EO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !EO || this._cookieSyncSuppressed || !OO.cookieWinsOnConflict || "localstorage+cookie" !== OO.persistence.toLowerCase()) return !1;
        try {
          yO = hd._get(this._name) || void 0
        } catch (OO) {}
        if (!yO || yO === this._lastSeenMainCookieValue) return !1;
        const kO = fd(this._name, yO);
        let LO;
        try {
          LO = Ud(JSON.parse(yO))
        } catch (OO) {
          return !1
        }
        if ((hd._get(this._name) || void 0) !== yO) return !1;
        this._lastSeenCookiePropertiesFingerprint = kO, this._lastSeenMainCookieValue = yO;
        const zO = Fd(this._name, yO),
          nO = [...wd, ...zO.properties],
          VO = {};
        if (Object.keys(LO).forEach((OO => {
            const yO = LO[OO];
            (fE(yO) || vE(yO) || "" === yO || "$user_state" === OO && "anonymous" !== yO && "identified" !== yO) && (VO[OO] = !0, delete LO[OO])
          })), FE(LO)) return !1;
        const DO = "distinct_id" in LO || "anonymous" === LO.$user_state || "identified" === LO.$user_state,
          RO = this.props,
          KO = RO[fO],
          cO = RO[Uy],
          FO = an({}, RO);
        [...wd, ...OO.cookie_persisted_properties || []].forEach((OO => {
          if (-1 !== nO.indexOf(OO) && !(OO in LO) && !VO[OO] && (DO || "distinct_id" !== OO && "$user_state" !== OO)) {
            const yO = FO[OO];
            (zO.isValid || -1 === wd.indexOf(OO) || !1 !== yO && 0 !== yO) && delete FO[OO]
          }
        })), this.props = an(FO, LO), tH.forEach((OO => {
          const yO = OO in this.props;
          OO in RO === yO && DH(RO[OO], this.props[OO]) || (yO ? this._markPendingCrossTabFeatureFlagChanges(OO, RO[OO], this.props[OO]) : this._setCrossTabFeatureFlagChangesPending(OO, !0))
        })), !DO || "$user_state" in LO || "$user_state" in this.props || this._setProp(Uy, Iy);
        const GO = this.props[fO],
          ZO = this.props[Uy];
        return !DO || GO === KO && ZO === cO || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, Jd._set(QH(this._name), !0), this._deleteProp(wO), this._deleteProp(dO), this._deleteProp(tO), this._deleteProp(BO), this._deleteProp(UO), this._deleteProp(hO), this._deleteProp(QO), this._deleteProp(HO), this._deleteProp(bO), "anonymous" !== ZO || "identified" !== cO && "anonymous" !== LO.$user_state && (fE(KO) || GO === KO) || (RH(this.props, LO), this._deleteProp(gO)), "identified" === ZO ? this.props.$user_id = GO : delete this.props.$user_id, this._deleteProp(vO)), !0
      }
      consumeCookieIdentityChange() {
        const OO = QH(this._name),
          yO = this._cookieIdentityChangePending || !!Jd._get(OO);
        return this._cookieIdentityChangePending = !1, yO && Jd._remove(OO), yO
      }
      _beginCookieSyncSuppression() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !OO || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (fE(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[VH], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          OO ? this._publishSuppressedCookieSnapshot() : fE(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(OO) {
        -1 === HH.indexOf(OO.persistence.toLowerCase()) && (Nn.critical("Unknown persistence type " + OO.persistence + "; falling back to localStorage+cookie"), OO.persistence = "localStorage+cookie");
        const yO = function() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const kO = [...wd, ...OO];
          return RL(RL({}, td), {}, {
            _parse(OO) {
              try {
                let zO, nO = {};
                try {
                  zO = hd._get(OO) || void 0, nO = zO ? Ud(JSON.parse(zO)) : {}
                } catch (OO) {}
                const dO = JSON.parse(td._get(OO) || "{}");
                let BO;
                if (yO) {
                  const yO = Fd(OO, zO),
                    EO = [...wd, ...yO.properties],
                    HO = {};
                  Object.keys(nO).forEach((OO => {
                    const yO = nO[OO];
                    vE(yO) || "" === yO || "$user_state" === OO && "anonymous" !== yO && "identified" !== yO || (HO[OO] = yO)
                  }));
                  const QO = "distinct_id" in HO || "anonymous" === HO.$user_state || "identified" === HO.$user_state;
                  if (Object.keys(HO).length > 0) {
                    var LO;
                    const OO = dO[fO],
                      zO = null !== (LO = dO.$user_state) && void 0 !== LO ? LO : Iy;
                    kO.forEach((OO => {
                      if (-1 !== EO.indexOf(OO) && !(OO in nO) && (QO || "distinct_id" !== OO && "$user_state" !== OO)) {
                        const EO = dO[OO];
                        (yO.isValid || -1 === wd.indexOf(OO) || !1 !== EO && 0 !== EO) && delete dO[OO]
                      }
                    })), !QO || "$user_state" in nO || "$user_state" in dO || (dO[Uy] = Iy), !QO || ("distinct_id" in HO ? HO[fO] : dO[fO]) === OO && ("$user_state" in HO ? HO[Uy] : dO[Uy]) === zO || (gd.forEach((OO => delete dO[OO])), "identified" === HO.$user_state && "distinct_id" in HO ? dO.$user_id = HO[fO] : delete dO.$user_id, "identified" !== HO.$user_state && (delete dO[zy], delete dO[gO]), delete dO.__alias)
                  }
                  BO = an(dO, HO)
                } else BO = an(nO, dO);
                return EO() || td._set(OO, BO), BO
              } catch (OO) {}
              return null
            },
            _set(EO, kO, LO, zO, nO, dO) {
              const BO = td._set(EO, kO, void 0, void 0, dO);
              try {
                const HO = Rd(kO, OO);
                if (Object.keys(HO).length) {
                  if (yO) {
                    const yO = bd(EO),
                      QO = cd(HO, OO);
                    if (hd._set(yO, QO, LO, zO, nO, dO), hd._get(yO) !== JSON.stringify(QO)) {
                      hd._remove(yO, zO);
                      const OO = Rd(kO);
                      return hd._set(EO, OO, LO, zO, nO, dO), BO
                    }
                  }
                  hd._set(EO, HO, LO, zO, nO, dO)
                }
              } catch (OO) {
                td._error(OO)
              }
              return BO
            },
            _remove(OO, yO) {
              try {
                null == Ay || Ay.localStorage.removeItem(OO), hd._remove(OO, yO), hd._remove(bd(OO), yO)
              } catch (OO) {
                td._error(OO)
              }
            }
          })
        }(OO.cookie_persisted_properties || [], OO.cookieWinsOnConflict, (() => !!this._disabled));
        let EO, kO = !1,
          LO = !1;
        const zO = OO.persistence.toLowerCase();
        return "localstorage" === zO && td._is_supported() ? (EO = td, LO = !0) : "localstorage+cookie" === zO && yO._is_supported() ? (EO = yO, LO = !0, kO = !0) : "sessionstorage" === zO && Jd._is_supported() ? EO = Jd : "memory" === zO ? EO = Zd : "cookie" === zO && hd._is_supported() ? (EO = hd, kO = !0) : yO._is_supported() ? (EO = yO, LO = !0, kO = !0) : hd._is_supported() ? (EO = hd, kO = !0) : EO = Zd, this._splitStorageEligible = LO, this._storesIdentityInCookie = kO, EO
      }
      _groupEntryName(OO) {
        return `${this._name}__${OO}`
      }
      _resolveSplitStorage(OO) {
        return this._splitStorageEligible && !!OO.split_storage
      }
      properties() {
        const OO = {};
        return Xn(this.props, ((yO, EO) => {
          const kO = uB(EO);
          if (!kO || "event" === kO.exposure) {
            var LO;
            if (null == kO || null === (LO = kO.shouldSkipFromEventProperties) || void 0 === LO ? void 0 : LO.call(kO, yO)) return;
            OO[EO] = yO
          }
        })), OO
      }
      load() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !OO) return;
        const yO = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          EO = yO ? td._parse(this._name) : null;
        let kO = {};
        if (yO) try {
          kO = Ud(hd._parse(this._name)), Xn(kO, ((OO, yO) => {
            (fE(OO) || vE(OO) || "" === OO) && delete kO[yO]
          }))
        } catch (OO) {}
        const LO = this.pLO._parse(this._name);
        if (LO && (this.props = an({}, LO)), this._splitStorage && this._loadGroupEntries(), yO && LO) {
          var zO, nO;
          const OO = null == EO ? void 0 : EO[fO],
            yO = null !== (zO = null == EO ? void 0 : EO.$user_state) && void 0 !== zO ? zO : Iy,
            dO = LO[fO],
            BO = null !== (nO = LO.$user_state) && void 0 !== nO ? nO : Iy;
          if (dO !== OO || BO !== yO) {
            this._cookieIdentityChangePending = !0, this._disabled || Jd._set(QH(this._name), !0);
            const EO = an({}, this.props);
            gd.forEach((OO => delete EO[OO])), "anonymous" !== BO || "identified" !== yO && "anonymous" !== kO.$user_state && (fE(OO) || dO === OO) || (RH(EO, kO), delete EO[gO]), this.props = EO;
            const LO = new Set;
            gd.forEach((OO => {
              var yO;
              const EO = null === (yO = uB(OO)) || void 0 === yO ? void 0 : yO.storageGroup;
              EO && LO.add(EO)
            })), LO.forEach((OO => {
              if (this._disabled) return;
              const yO = {};
              Xn(this.props, ((EO, kO) => {
                var LO;
                (null === (LO = uB(kO)) || void 0 === LO ? void 0 : LO.storageGroup) === OO && (yO[kO] = EO)
              })), FE(yO) ? (td._remove(this._groupEntryName(OO)), this._slotState[OO] = {}) : td._set(this._groupEntryName(OO), yO) && (this._slotState[OO] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(yO, OO)
              })
            }))
          }
        }
        Jd._get(QH(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const OO of iB) {
          const yO = td._parse(this._groupEntryName(OO));
          if (yO && !FE(yO)) {
            const EO = this._slotWriteState(OO);
            EO.persisted = !0, this._mainCarriesGroupKey(OO) || (EO.fingerprint = this._entryFingerprint(yO, OO)), this._groupEntryIsStale(OO, yO) || an(this.props, yO)
          }
        }
      }
      _mainCarriesGroupKey(OO) {
        return Object.keys(this.props).some((yO => {
          var EO;
          return (null === (EO = uB(yO)) || void 0 === EO ? void 0 : EO.storageGroup) === OO
        }))
      }
      _groupEntryIsStale(OO, yO) {
        const EO = BH[OO];
        if (!EO) return !1;
        const kO = yO[EO],
          LO = this.props[EO];
        return pE(kO) && pE(LO) && LO > kO
      }
      refreshKey(OO) {
        var yO;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(OO)) return;
        const EO = this._splitStorage ? null === (yO = uB(OO)) || void 0 === yO ? void 0 : yO.storageGroup : void 0,
          kO = EO ? td._parse(this._groupEntryName(EO)) : this.pLO._parse(this._name);
        if (kO && OO in kO) this._setProp(OO, kO[OO], !1);
        else {
          if (EO) {
            const yO = this.pLO._parse(this._name);
            if (yO && OO in yO) return void this._setProp(OO, yO[OO], !1)
          }
          this._deleteProp(OO, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const OO = this._saveDebounceMs();
        OO > 0 ? fE(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), OO)) : this._writeNow()
      }
      flush() {
        fE(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !OO) return;
        OO || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || wH.forEach((OO => this.refreshKey(OO))));
        const yO = !OO && !this._storageMigrationInProgress;
        yO || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const EO = !!yO && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && Nn.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(EO && this._crossTabFeatureFlagHandlers.forEach((OO => OO())));
        const kO = this._writeEntry(this.pLO, this._name, this.props, VH);
        "written" === kO && this._rememberCurrentCookieProperties(this.props), "failed" !== kO && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), EO && this._crossTabFeatureFlagHandlers.forEach((OO => OO()))
      }
      _writeNowSplit() {
        const {
          main: OO,
          groups: yO
        } = this._partitionProps(), EO = this._writeEntry(this.pLO, this._name, OO, VH);
        "written" === EO && this._rememberCurrentCookieProperties(OO), "failed" !== EO && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), tH.forEach((OO => {
          var yO;
          (null === (yO = uB(OO)) || void 0 === yO ? void 0 : yO.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(OO)
        })));
        for (const LO of iB) {
          var kO;
          const OO = yO[LO];
          if (FE(OO) && !(null === (kO = this._slotState[LO]) || void 0 === kO ? void 0 : kO.persisted)) {
            tH.forEach((OO => {
              var yO;
              (null === (yO = uB(OO)) || void 0 === yO ? void 0 : yO.storageGroup) === LO && this._pendingCrossTabFeatureFlagChanges.delete(OO)
            }));
            continue
          }
          const EO = this._writeEntry(td, this._groupEntryName(LO), OO, LO);
          "failed" !== EO && tH.forEach((OO => {
            const yO = uB(OO);
            (null == yO ? void 0 : yO.storageGroup) !== LO || "written" !== EO && yO.volatile || this._pendingCrossTabFeatureFlagChanges.delete(OO)
          }))
        }
      }
      _partitionProps() {
        const OO = {},
          yO = {
            flags: {},
            surveys: {}
          };
        return Xn(this.props, ((EO, kO) => {
          var LO;
          const zO = null === (LO = uB(kO)) || void 0 === LO ? void 0 : LO.storageGroup;
          zO ? yO[zO][kO] = EO : OO[kO] = EO
        })), {
          main: OO,
          groups: yO
        }
      }
      _entryFingerprint(OO, yO) {
        if (yO === VH) return JSON.stringify(OO) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const EO = {};
        return Xn(OO, ((OO, yO) => {
          var kO;
          EO[yO] = (null === (kO = uB(yO)) || void 0 === kO ? void 0 : kO.volatile) ? "__volatile__" : OO
        })), JSON.stringify(EO)
      }
      _writeEntry(OO, yO, EO, kO) {
        const LO = this._slotWriteState(kO);
        if (kO !== VH && !LO.Rm && !fE(LO.fingerprint)) return "skipped";
        let zO;
        try {
          if (zO = this._entryFingerprint(EO, kO), zO === LO.fingerprint) return LO.Rm = !1, "skipped"
        } catch (OO) {
          zO = void 0
        }
        return OO._set(yO, EO, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (LO.Rm = !1, kO !== VH && (LO.persisted = !0), fE(zO) || (LO.fingerprint = zO), this._splitStorageEligible && (LO.storageValue = td._get(yO)), "written") : (this._config.debug && Nn.warn(`failed to persist storage entry "${yO}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: OO = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), fE(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.pLO._remove(this._name, !1), this.pLO._remove(this._name, !0), !OO && this._ownsSplitStorage)
          for (const yO of iB) td._remove(this._groupEntryName(yO));
        OO ? delete this._slotState[VH] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(OO, yO, EO) {
        if (cE(OO)) {
          this.syncCookieProperties(), fE(yO) && (yO = "None"), this._expire_days = fE(EO) ? this._default_expiry : EO;
          let kO = !1;
          if (Xn(OO, ((OO, EO) => {
              this.props.hasOwnProperty(EO) && this.props[EO] !== yO || (this._setProp(EO, OO), kO = !0)
            })), kO) return this.save(), !0
        }
        return !1
      }
      register(OO, yO) {
        if (cE(OO)) {
          this.syncCookieProperties(), this._expire_days = fE(yO) ? this._default_expiry : yO;
          let EO = !1;
          if (Xn(OO, ((yO, kO) => {
              OO.hasOwnProperty(kO) && (this.props[kO] !== yO || cE(yO) || RE(yO)) && (this._setProp(kO, yO), EO = !0)
            })), EO) return this.save(), !0
        }
        return !1
      }
      unregister(OO) {
        this.syncCookieProperties();
        const yO = "string" == typeof OO ? [OO] : OO;
        let EO = !1;
        for (const kO of yO) kO in this.props && (this._deleteProp(kO), EO = !0);
        EO && this.save()
      }
      update_campaign_params() {
        const OO = null == My ? void 0 : My.URL;
        if (OO === this._campaign_params_url) return;
        const yO = SB(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          EO = !FE(rn(yO));
        return EO && this.register(yO), this._campaign_params_url = OO, EO ? yO : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const OO = null == My ? void 0 : My.referrer;
          return OO ? OH(OO) : {}
        }())
      }
      update_referrer_info() {
        var OO;
        this.register_once({
          $referrer: LH(),
          $referring_domain: (null == My ? void 0 : My.referrer) && (null === (OO = XB(My.referrer)) || void 0 === OO ? void 0 : OO.host) || kH
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const OO = zH(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [fy]: this._storesIdentityInCookie ? {
            r: hH(OO.r),
            u: OO.u ? hH(OO.u) : void 0
          } : OO
        }, void 0)
      }
      get_initial_props() {
        const OO = {};
        Xn([Fy, cy], (yO => {
          const EO = this.props[yO];
          EO && Xn(EO, (function(yO, EO) {
            OO["$initial_" + gE(EO)] = yO
          }))
        }));
        const yO = this.props[fy];
        if (yO) {
          const EO = function(OO) {
            const yO = nH(OO, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              EO = {};
            return Xn(yO, (function(OO, yO) {
              EO[`$initial_${gE(yO)}`] = OO
            })), EO
          }(yO, this._config.disable_capture_url_hashes);
          an(OO, EO)
        }
        return OO
      }
      safe_merge(OO) {
        return Xn(this.props, (function(yO, EO) {
          EO in OO || (OO[EO] = yO)
        })), OO
      }
      update_config(OO, yO, EO) {
        const kO = OO.persistence !== yO.persistence,
          LO = !((OO, yO) => {
            if (OO.length !== yO.length) return !1;
            const EO = [...OO].sort(),
              kO = [...yO].sort();
            return EO.every(((OO, yO) => OO === kO[yO]))
          })(OO.cookie_persisted_properties || [], yO.cookie_persisted_properties || []),
          zO = kO || LO,
          nO = OO.cookieWinsOnConflict !== yO.cookieWinsOnConflict,
          dO = OO.disable_persistence || !!EO,
          BO = !!this._disabled && !dO;
        dO || this._syncCookieProperties(yO, BO), this._config = OO, !dO && (kO || LO || nO) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(RL(RL({}, OO), {}, {
          cookie_persisted_properties: yO.cookie_persisted_properties
        }), BO));
        const HO = zO || nO ? this._buildStorage(OO) : this.pLO;
        this._truncateExistingPersonInfoForCookie();
        const QO = this._resolveSplitStorage(OO),
          hO = zO || QO !== this._splitStorage,
          VO = !dO && (hO || OO.cross_subdomain_cookie !== this._cross_subdomain || OO.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(BO);
        this._storageMigrationInProgress = hO;
        try {
          if (this._default_expiry = this._expire_days = OO.cookie_expiration, this.set_disabled(dO), this.set_cross_subdomain(OO.cross_subdomain_cookie), this.set_secure(OO.secure_cookie), hO) {
            const OO = this.props;
            this.clear(), this.pLO = HO, this._splitStorage = QO, this.props = OO, this.save()
          } else nO && (this.pLO = HO, dO || (delete this._slotState[VH], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, VO && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const OO = this.props[fy];
        if (!this._storesIdentityInCookie || !cE(OO) || "string" != typeof OO.r) return;
        const yO = hH(OO.r),
          EO = "string" == typeof OO.u ? hH(OO.u) : OO.u;
        yO === OO.r && EO === OO.u || this._setProp(fy, RL(RL({}, OO), {}, {
          r: yO,
          u: EO
        }))
      }
      set_disabled(OO) {
        this._disabled = OO, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(OO) {
        OO !== this._cross_subdomain && (this._cross_subdomain = OO, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(OO) {
        OO !== this._secure && (this._secure = OO, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(OO, yO) {
        const EO = this.props.__timers || {};
        EO[OO] = yO, this._setProp(oO, EO), this.save()
      }
      remove_event_timer(OO) {
        const yO = this.props.__timers || {},
          EO = yO[OO];
        return fE(EO) || (delete yO[OO], this._setProp(oO, yO), this.save()), EO
      }
      get_property(OO) {
        return this.props[OO]
      }
      set_property(OO, yO) {
        this._setProp(OO, yO), this.save()
      }
      _setProp(OO, yO) {
        let EO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var kO;
        const LO = this.props[OO];
        this.props[OO] = yO, EO && ("distinct_id" !== OO && "$user_state" !== OO || LO === yO || (this._localIdentityChangePending = !0), bH(OO) && !DH(LO, yO) && this._metaIdentifierChangePending.add(OO), this._markPendingCrossTabFeatureFlagChanges(OO, LO, yO), (null === (kO = uB(OO)) || void 0 === kO ? void 0 : kO.volatile) || this._markGroupDirty(OO))
      }
      _deleteProp(OO) {
        let yO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[OO], yO && (gH(OO) && this._setCrossTabFeatureFlagChangesPending(OO, !0), bH(OO) && this._metaIdentifierChangePending.add(OO), this._markGroupDirty(OO))
      }
      _markGroupDirty(OO) {
        var yO;
        const EO = null === (yO = uB(OO)) || void 0 === yO ? void 0 : yO.storageGroup;
        EO && (this._slotWriteState(EO).Rm = !0)
      }
      _slotWriteState(OO) {
        return this._slotState[OO] || (this._slotState[OO] = {})
      }
    };
    const cH = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      FH = "events",
      fH = "cancelEvents",
      GH = "popover",
      ZH = "api",
      vH = "widget",
      JH = "survey shown",
      pH = "survey dismissed",
      mH = "survey sent",
      jH = "$survey_id",
      sH = "$survey_iteration",
      oH = "$survey_last_seen_date",
      iH = "popover",
      lH = "inline";

    function TH(OO) {
      let yO = !0;
      return {
        dispose() {
          if (yO) {
            yO = !1;
            const EO = OO();
            EO && KE(EO.then) && EO.then(void 0, (() => {}))
          }
        }
      }
    }
    const uH = "product tour shown",
      qH = "$product_tour_last_seen_date",
      xH = "$product_tour_type",
      NH = In("[RateLimiter]");
    var IH = class {
      constructor(OO) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = OO => {
          const yO = OO.text;
          if (yO && yO.length) try {
            (JSON.parse(yO).quota_limited || []).forEach((OO => {
              NH.info(`${OO||"events"} is quota limited.`), this.serverLimits[OO] = (new Date).getTime() + 6e4
            }))
          } catch (OO) {
            return void NH.warn(`could not rate limit - continuing. Error: "${null==OO?void 0:OO.message}"`, {
              text: yO
            })
          }
        }, this.instance = OO, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var OO;
        return (null === (OO = this.instance.config.rate_limiting) || void 0 === OO ? void 0 : OO.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var OO;
        return Math.max((null === (OO = this.instance.config.rate_limiting) || void 0 === OO ? void 0 : OO.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var yO, EO, kO;
        const {
          captureEventsBurstLimit: LO,
          captureEventsPerSecond: zO
        } = this, nO = (new Date).getTime(), dO = null !== (yO = null === (EO = this.instance.persistence) || void 0 === EO ? void 0 : EO.get_property("$capture_rate_limit")) && void 0 !== yO ? yO : {
          tokens: LO,
          last: nO
        };
        dO.tokens += (nO - dO.last) / 1e3 * zO, dO.last = nO, dO.tokens > LO && (dO.tokens = LO);
        const BO = 1 > dO.tokens;
        if (BO || OO || (dO.tokens = Math.max(0, dO.tokens - 1)), BO && !OO) {
          const OO = (pE(dO.dropped) ? dO.dropped : 0) + 1;
          dO.dropped = OO, !this.lastEventRateLimited && this._captureWarning(OO) && (dO.dropped = 0)
        }
        return this.lastEventRateLimited = BO, null === (kO = this.instance.persistence) || void 0 === kO || kO.set_property("$capture_rate_limit", dO), {
          isRateLimited: BO,
          remainingTokens: dO.tokens
        }
      }
      _isPropertyAllowed(OO) {
        const yO = this.instance.config.property_denylist;
        return !RE(yO) || !yO.includes(OO)
      }
      _triggeringPage() {
        var OO;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == OE ? void 0 : OE.pathname)) return `${null!==(OO=OE.origin)&&void 0!==OO?OO:""}${OE.pathname}`
      }
      _captureWarning(OO) {
        var yO, EO;
        const {
          captureEventsBurstLimit: kO,
          captureEventsPerSecond: LO
        } = this, zO = this._triggeringPage(), nO = this._isPropertyAllowed("$session_id") ? null === (yO = (EO = this.instance).get_session_id) || void 0 === yO ? void 0 : yO.call(EO) : void 0, dO = [`${OO} event(s) dropped since the last warning`, zO ? `triggered on ${zO}` : void 0, nO ? `session ${nO}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${dO}. Config is set to ${LO} events per second and ${kO} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(OO) {
        const yO = this.serverLimits[OO || "events"] || !1;
        return !1 !== yO && (new Date).getTime() < yO
      }
    };
    const YH = In("[RemoteConfig]");
    var XH = class {
      constructor(OO) {
        this._instance = OO
      }
      get remoteConfig() {
        var OO;
        return null === (OO = dE._POSTHOG_REMOTE_CONFIG) || void 0 === OO || null === (OO = OO[this._instance.config.token]) || void 0 === OO ? void 0 : OO.config
      }
      _loadRemoteConfigJs(OO) {
        var yO, EO, kO;
        (null === (yO = dE.__PosthogExtensions__) || void 0 === yO ? void 0 : yO.loadExternalDependency) ? null === (EO = dE.__PosthogExtensions__) || void 0 === EO || null === (kO = EO.loadExternalDependency) || void 0 === kO || kO.call(EO, this._instance, "remote-config", (() => OO(this.remoteConfig))): OO()
      }
      _loadRemoteConfigJSON(OO) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: OO
        })
      }
      load() {
        try {
          if (this.remoteConfig) return YH.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void YH.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((OO => {
            if (!OO) return YH.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((OO => {
              this._onRemoteConfig(OO.json, OO)
            }));
            this._onRemoteConfig(OO)
          }))
        } catch (kO) {
          YH.error("Error loading remote config", kO), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(OO, yO) {
        !OO && yO && (0 === yO.statusCode ? yO.error || YH.warn("Failed to fetch remote config from PostHog.") : YH.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(OO ? {
            ok: !0,
            config: OO
          } : {
            ok: !1
          })
        } catch (OO) {
          YH.error("Error applying remote config", OO)
        }
        if (!1 !== (null == OO ? void 0 : OO.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var EO;
          null === (EO = this._instance.featureFlags) || void 0 === EO || EO.ensureFlagsLoaded()
        } catch (OO) {
          YH.error("Error loading feature flags", OO)
        }
      }
    };
    var aH = Uint8Array,
      CH = Uint16Array,
      PH = Uint32Array,
      rH = new aH([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      WH = new aH([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      AH = new aH([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      eH = function(OO, yO) {
        for (var EO = new CH(31), kO = 0; 31 > kO; ++kO) EO[kO] = yO += 1 << OO[kO - 1];
        var LO = new PH(EO[30]);
        for (kO = 1; 30 > kO; ++kO)
          for (var zO = EO[kO]; EO[kO + 1] > zO; ++zO) LO[zO] = zO - EO[kO] << 5 | kO;
        return [EO, LO]
      },
      SH = eH(rH, 2),
      MH = SH[1];
    SH[0][28] = 258, MH[258] = 28;
    for (var OQ = eH(WH, 0)[1], yQ = new CH(32768), EQ = 0; 32768 > EQ; ++EQ) {
      var kQ = (43690 & EQ) >>> 1 | (21845 & EQ) << 1;
      yQ[EQ] = ((65280 & (kQ = (61680 & (kQ = (52428 & kQ) >>> 2 | (13107 & kQ) << 2)) >>> 4 | (3855 & kQ) << 4)) >>> 8 | (255 & kQ) << 8) >>> 1
    }
    var LQ = function(OO, yO, EO) {
        for (var kO = OO.length, LO = 0, zO = new CH(yO); kO > LO; ++LO) ++zO[OO[LO] - 1];
        var nO, dO = new CH(yO);
        for (LO = 0; yO > LO; ++LO) dO[LO] = dO[LO - 1] + zO[LO - 1] << 1;
        if (EO) {
          nO = new CH(1 << yO);
          var BO = 15 - yO;
          for (LO = 0; kO > LO; ++LO)
            if (OO[LO])
              for (var HO = LO << 4 | OO[LO], QO = yO - OO[LO], hO = dO[OO[LO] - 1]++ << QO, VO = hO | (1 << QO) - 1; VO >= hO; ++hO) nO[yQ[hO] >>> BO] = HO
        } else
          for (nO = new CH(kO), LO = 0; kO > LO; ++LO) nO[LO] = yQ[dO[OO[LO] - 1]++] >>> 15 - OO[LO];
        return nO
      },
      zQ = new aH(288);
    for (EQ = 0; 144 > EQ; ++EQ) zQ[EQ] = 8;
    for (EQ = 144; 256 > EQ; ++EQ) zQ[EQ] = 9;
    for (EQ = 256; 280 > EQ; ++EQ) zQ[EQ] = 7;
    for (EQ = 280; 288 > EQ; ++EQ) zQ[EQ] = 8;
    var nQ = new aH(32);
    for (EQ = 0; 32 > EQ; ++EQ) nQ[EQ] = 5;
    var dQ = LQ(zQ, 9, 0),
      BQ = LQ(nQ, 5, 0),
      HQ = function(OO) {
        return (OO / 8 | 0) + (7 & OO && 1)
      },
      QQ = function(OO, yO, EO) {
        (null == yO || 0 > yO) && (yO = 0), (null == EO || EO > OO.length) && (EO = OO.length);
        var kO = new(OO instanceof CH ? CH : OO instanceof PH ? PH : aH)(EO - yO);
        return kO.set(OO.subarray(yO, EO)), kO
      },
      hQ = function(OO, yO, EO) {
        var kO = yO / 8 | 0;
        OO[kO] |= EO <<= 7 & yO, OO[kO + 1] |= EO >>> 8
      },
      VQ = function(OO, yO, EO) {
        var kO = yO / 8 | 0;
        OO[kO] |= EO <<= 7 & yO, OO[kO + 1] |= EO >>> 8, OO[kO + 2] |= EO >>> 16
      },
      tQ = function(OO, yO) {
        for (var EO = [], kO = 0; OO.length > kO; ++kO) OO[kO] && EO.push({
          s: kO,
          f: OO[kO]
        });
        var LO = EO.length,
          zO = EO.slice();
        if (!LO) return [new aH(0), 0];
        if (1 == LO) {
          var nO = new aH(EO[0].s + 1);
          return nO[EO[0].s] = 1, [nO, 1]
        }
        EO.sort((function(OO, yO) {
          return OO.f - yO.f
        })), EO.push({
          s: -1,
          f: 25001
        });
        var dO = EO[0],
          BO = EO[1],
          HO = 0,
          QO = 1,
          hO = 2;
        for (EO[0] = {
            s: -1,
            f: dO.f + BO.f,
            l: dO,
            r: BO
          }; QO != LO - 1;) dO = EO[EO[hO].f > EO[HO].f ? HO++ : hO++], BO = EO[HO != QO && EO[hO].f > EO[HO].f ? HO++ : hO++], EO[QO++] = {
          s: -1,
          f: dO.f + BO.f,
          l: dO,
          r: BO
        };
        var VO = zO[0].s;
        for (kO = 1; LO > kO; ++kO) zO[kO].s > VO && (VO = zO[kO].s);
        var tO = new CH(VO + 1),
          gO = gQ(EO[QO - 1], tO, 0);
        if (gO > yO) {
          kO = 0;
          var wO = 0,
            bO = gO - yO,
            DO = 1 << bO;
          for (zO.sort((function(OO, yO) {
              return tO[yO.s] - tO[OO.s] || OO.f - yO.f
            })); LO > kO; ++kO) {
            var UO = zO[kO].s;
            if (yO >= tO[UO]) break;
            wO += DO - (1 << gO - tO[UO]), tO[UO] = yO
          }
          for (wO >>>= bO; wO > 0;) {
            var RO = zO[kO].s;
            yO > tO[RO] ? wO -= 1 << yO - tO[RO]++ - 1 : ++kO
          }
          for (; kO >= 0 && wO; --kO) {
            var KO = zO[kO].s;
            tO[KO] == yO && (--tO[KO], ++wO)
          }
          gO = yO
        }
        return [new aH(tO), gO]
      },
      gQ = function(OO, yO, EO) {
        return -1 == OO.s ? Math.max(gQ(OO.l, yO, EO + 1), gQ(OO.r, yO, EO + 1)) : yO[OO.s] = EO
      },
      wQ = function(OO) {
        for (var yO = OO.length; yO && !OO[--yO];);
        for (var EO = new CH(++yO), kO = 0, LO = OO[0], zO = 1, nO = function(OO) {
            EO[kO++] = OO
          }, dO = 1; yO >= dO; ++dO)
          if (OO[dO] == LO && dO != yO) ++zO;
          else {
            if (!LO && zO > 2) {
              for (; zO > 138; zO -= 138) nO(32754);
              zO > 2 && (nO(zO > 10 ? zO - 11 << 5 | 28690 : zO - 3 << 5 | 12305), zO = 0)
            } else if (zO > 3) {
              for (nO(LO), --zO; zO > 6; zO -= 6) nO(8304);
              zO > 2 && (nO(zO - 3 << 5 | 8208), zO = 0)
            }
            for (; zO--;) nO(LO);
            zO = 1, LO = OO[dO]
          } return [EO.subarray(0, kO), yO]
      },
      bQ = function(OO, yO) {
        for (var EO = 0, kO = 0; yO.length > kO; ++kO) EO += OO[kO] * yO[kO];
        return EO
      },
      DQ = function(OO, yO, EO) {
        var kO = EO.length,
          LO = HQ(yO + 2);
        OO[LO] = 255 & kO, OO[LO + 1] = kO >>> 8, OO[LO + 2] = 255 ^ OO[LO], OO[LO + 3] = 255 ^ OO[LO + 1];
        for (var zO = 0; kO > zO; ++zO) OO[LO + zO + 4] = EO[zO];
        return 8 * (LO + 4 + kO)
      },
      UQ = function(OO, yO, EO, kO, LO, zO, nO, dO, BO, HO, QO) {
        hQ(yO, QO++, EO), ++LO[256];
        for (var hO = tQ(LO, 15), VO = hO[0], tO = hO[1], gO = tQ(zO, 15), wO = gO[0], bO = gO[1], DO = wQ(VO), UO = DO[0], RO = DO[1], KO = wQ(wO), cO = KO[0], FO = KO[1], fO = new CH(19), GO = 0; UO.length > GO; ++GO) fO[31 & UO[GO]]++;
        for (GO = 0; cO.length > GO; ++GO) fO[31 & cO[GO]]++;
        for (var ZO = tQ(fO, 7), vO = ZO[0], JO = ZO[1], pO = 19; pO > 4 && !vO[AH[pO - 1]]; --pO);
        var mO, jO, sO, oO, iO = HO + 5 << 3,
          lO = bQ(LO, zQ) + bQ(zO, nQ) + nO,
          TO = bQ(LO, VO) + bQ(zO, wO) + nO + 14 + 3 * pO + bQ(fO, vO) + (2 * fO[16] + 3 * fO[17] + 7 * fO[18]);
        if (lO >= iO && TO >= iO) return DQ(yO, QO, OO.subarray(BO, BO + HO));
        if (hQ(yO, QO, 1 + (lO > TO)), QO += 2, lO > TO) {
          mO = LQ(VO, tO, 0), jO = VO, sO = LQ(wO, bO, 0), oO = wO;
          var uO = LQ(vO, JO, 0);
          for (hQ(yO, QO, RO - 257), hQ(yO, QO + 5, FO - 1), hQ(yO, QO + 10, pO - 4), QO += 14, GO = 0; pO > GO; ++GO) hQ(yO, QO + 3 * GO, vO[AH[GO]]);
          QO += 3 * pO;
          for (var qO = [UO, cO], xO = 0; 2 > xO; ++xO) {
            var NO = qO[xO];
            for (GO = 0; NO.length > GO; ++GO) hQ(yO, QO, uO[IO = 31 & NO[GO]]), QO += vO[IO], IO > 15 && (hQ(yO, QO, NO[GO] >>> 5 & 127), QO += NO[GO] >>> 12)
          }
        } else mO = dQ, jO = zQ, sO = BQ, oO = nQ;
        for (GO = 0; dO > GO; ++GO)
          if (kO[GO] > 255) {
            var IO;
            VQ(yO, QO, mO[257 + (IO = kO[GO] >>> 18 & 31)]), QO += jO[IO + 257], IO > 7 && (hQ(yO, QO, kO[GO] >>> 23 & 31), QO += rH[IO]);
            var YO = 31 & kO[GO];
            VQ(yO, QO, sO[YO]), QO += oO[YO], YO > 3 && (VQ(yO, QO, kO[GO] >>> 5 & 8191), QO += WH[YO])
          } else VQ(yO, QO, mO[kO[GO]]), QO += jO[kO[GO]];
        return VQ(yO, QO, mO[256]), QO + jO[256]
      },
      RQ = new PH([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      KQ = (new aH(0), function() {
        for (var OO = new PH(256), yO = 0; 256 > yO; ++yO) {
          for (var EO = yO, kO = 9; --kO;) EO = (1 & EO && 3988292384) ^ EO >>> 1;
          OO[yO] = EO
        }
        return OO
      }()),
      cQ = function(OO, yO, EO) {
        for (; EO; ++yO) OO[yO] = EO, EO >>>= 8
      };
    const FQ = !!EE || !!yE,
      fQ = new WeakMap,
      GQ = "text/plain";
    let ZQ = 0,
      vQ = !1;
    const JQ = (OO, yO) => {
        const [EO, kO] = OO.split("#"), [LO, zO] = EO.split("?");
        if (!zO) return OO;
        const nO = zO.split("&").filter((OO => OO.split("=")[0] !== yO)).join("&");
        return `${LO}${nO?`?${nO}`:""}${kO?`#${kO}`:""}`
      },
      pQ = function(OO, yO) {
        let EO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var kO;
        const [LO, zO] = OO.split("?"), nO = RL({}, yO), dO = null !== (kO = null == zO ? void 0 : zO.split("&").map((OO => {
          var yO;
          const [kO, LO] = OO.split("="), zO = EO && null !== (yO = nO[kO]) && void 0 !== yO ? yO : LO;
          return delete nO[kO], `${kO}=${zO}`
        }))) && void 0 !== kO ? kO : [], BO = function(OO) {
          let yO, EO, kO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const LO = [];
          return Xn(OO, (function(OO, kO) {
            fE(OO) || fE(kO) || "undefined" === kO || (yO = encodeURIComponent((OO => OO instanceof File)(OO) ? OO.name : OO.toString()), EO = encodeURIComponent(kO), LO[LO.length] = EO + "=" + yO)
          })), LO.join(kO)
        }(nO);
        return BO && dO.push(BO), dO.length > 0 ? `${LO}?${dO.join("&")}` : LO
      },
      mQ = OO => {
        if (OO._encodedBody) return OO._encodedBody;
        const {
          data: yO,
          compression: EO
        } = OO;
        if (!yO) return;
        if (EO === cH.GZipJS) {
          const OO = function(OO, yO) {
            void 0 === yO && (yO = {});
            var EO = function() {
                var OO = 4294967295;
                return {
                  p(yO) {
                    for (var EO = OO, kO = 0; yO.length > kO; ++kO) EO = KQ[255 & EO ^ yO[kO]] ^ EO >>> 8;
                    OO = EO
                  },
                  d: () => 4294967295 ^ OO
                }
              }(),
              kO = OO.length;
            EO.p(OO);
            var LO, zO, nO, dO, BO = (dO = 10 + ((LO = yO).filename && LO.filename.length + 1 || 0), function(OO, yO, EO, kO, LO, zO) {
                var nO = OO.length,
                  dO = new aH(kO + nO + 5 * (1 + Math.floor(nO / 7e3)) + 8),
                  BO = dO.subarray(kO, dO.length - 8),
                  HO = 0;
                if (!yO || 8 > nO)
                  for (var QO = 0; nO >= QO; QO += 65535) {
                    var hO = QO + 65535;
                    nO > hO ? HO = DQ(BO, HO, OO.subarray(QO, hO)) : (BO[QO] = zO, HO = DQ(BO, HO, OO.subarray(QO, nO)))
                  } else {
                    for (var VO = RQ[yO - 1], tO = VO >>> 13, gO = 8191 & VO, wO = (1 << EO) - 1, bO = new CH(32768), DO = new CH(wO + 1), UO = Math.ceil(EO / 3), RO = 2 * UO, KO = function(yO) {
                        return (OO[yO] ^ OO[yO + 1] << UO ^ OO[yO + 2] << RO) & wO
                      }, cO = new PH(25e3), FO = new CH(288), fO = new CH(32), GO = 0, ZO = 0, vO = (QO = 0, 0), JO = 0, pO = 0; nO > QO; ++QO) {
                      var mO = KO(QO),
                        jO = 32767 & QO,
                        sO = DO[mO];
                      if (bO[jO] = sO, DO[mO] = jO, QO >= JO) {
                        var oO = nO - QO;
                        if ((GO > 7e3 || vO > 24576) && oO > 423) {
                          HO = UQ(OO, BO, 0, cO, FO, fO, ZO, vO, pO, QO - pO, HO), vO = GO = ZO = 0, pO = QO;
                          for (var iO = 0; 286 > iO; ++iO) FO[iO] = 0;
                          for (iO = 0; 30 > iO; ++iO) fO[iO] = 0
                        }
                        var lO = 2,
                          TO = 0,
                          uO = gO,
                          qO = jO - sO & 32767;
                        if (oO > 2 && mO == KO(QO - qO))
                          for (var xO = Math.min(tO, oO) - 1, NO = Math.min(32767, QO), IO = Math.min(258, oO); NO >= qO && --uO && jO != sO;) {
                            if (OO[QO + lO] == OO[QO + lO - qO]) {
                              for (var YO = 0; IO > YO && OO[QO + YO] == OO[QO + YO - qO]; ++YO);
                              if (YO > lO) {
                                if (lO = YO, TO = qO, YO > xO) break;
                                var XO = Math.min(qO, YO - 2),
                                  aO = 0;
                                for (iO = 0; XO > iO; ++iO) {
                                  var CO = QO - qO + iO + 32768 & 32767,
                                    PO = CO - bO[CO] + 32768 & 32767;
                                  PO > aO && (aO = PO, sO = CO)
                                }
                              }
                            }
                            qO += (jO = sO) - (sO = bO[jO]) + 32768 & 32767
                          }
                        if (TO) {
                          cO[vO++] = 268435456 | MH[lO] << 18 | OQ[TO];
                          var rO = 31 & MH[lO],
                            WO = 31 & OQ[TO];
                          ZO += rH[rO] + WH[WO], ++FO[257 + rO], ++fO[WO], JO = QO + lO, ++GO
                        } else cO[vO++] = OO[QO], ++FO[OO[QO]]
                      }
                    }
                    HO = UQ(OO, BO, zO, cO, FO, fO, ZO, vO, pO, QO - pO, HO)
                  }
                return QQ(dO, 0, kO + HQ(HO) + 8)
              }(zO = OO, null == (nO = yO).level ? 6 : nO.level, null == nO.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(zO.length)))) : 12 + nO.mem, dO, 0, !0)),
              HO = BO.length;
            return function(OO, yO) {
              var EO = yO.filename;
              if (OO[0] = 31, OO[1] = 139, OO[2] = 8, OO[8] = 2 > yO.level ? 4 : 9 == yO.level ? 2 : 0, OO[9] = 3, 0 != yO.mtime && cQ(OO, 4, Math.floor(new Date(yO.mtime || Date.now()) / 1e3)), EO) {
                OO[3] = 8;
                for (var kO = 0; EO.length >= kO; ++kO) OO[kO + 10] = EO.charCodeAt(kO)
              }
            }(BO, yO), cQ(BO, HO - 8, EO.d()), cQ(BO, HO - 4, kO), BO
          }(function(OO) {
            var yO = OO.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(OO);
            for (var EO = new aH(OO.length + (OO.length >>> 1)), kO = 0, LO = function(OO) {
                EO[kO++] = OO
              }, zO = 0; yO > zO; ++zO) {
              if (kO + 5 > EO.length) {
                var nO = new aH(kO + 8 + (yO - zO << 1));
                nO.set(EO), EO = nO
              }
              var dO = OO.charCodeAt(zO);
              128 > dO ? LO(dO) : 2048 > dO ? (LO(192 | dO >>> 6), LO(128 | 63 & dO)) : dO > 55295 && 57344 > dO ? (LO(240 | (dO = 65536 + (1047552 & dO) | 1023 & OO.charCodeAt(++zO)) >>> 18), LO(128 | dO >>> 12 & 63), LO(128 | dO >>> 6 & 63), LO(128 | 63 & dO)) : (LO(224 | dO >>> 12), LO(128 | dO >>> 6 & 63), LO(128 | 63 & dO))
            }
            return QQ(EO, 0, kO)
          }(YB(yO)), {
            mtime: 0
          });
          return {
            contentType: GQ,
            body: OO.buffer.slice(OO.byteOffset, OO.byteOffset + OO.byteLength),
            estimatedSize: OO.byteLength
          }
        }
        if (EO === cH.Base64) {
          const OO = function(OO) {
              return OO ? btoa(encodeURIComponent(OO).replace(/%([0-9A-F]{2})/g, ((OO, yO) => String.fromCharCode(parseInt(yO, 16))))) : OO
            }(YB(yO)),
            EO = (OO => "data=" + encodeURIComponent("string" == typeof OO ? OO : YB(OO)))(OO);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: EO,
            estimatedSize: new Blob([EO]).size
          }
        }
        const kO = YB(yO);
        return {
          contentType: "application/json",
          body: kO,
          estimatedSize: new Blob([kO]).size
        }
      },
      jQ = OO => {
        const yO = () => "sendBeacon" === OO.transport ? {
          url: pQ(OO.url, {
            compression: cH.Base64
          }),
          encodedBody: mQ(RL(RL({}, OO), {}, {
            compression: cH.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: JQ(OO.url, "compression"),
          encodedBody: mQ(RL(RL({}, OO), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let EO;
        try {
          EO = mQ(OO)
        } catch (EO) {
          if (Rz(OO.compression, aB(OO.url, "compression"))) return Nn.error("Failed to gzip request body, sending uncompressed payload", EO), yO();
          throw EO
        }
        return EO && Rz(OO.compression, aB(OO.url, "compression")) && !((kO = EO.body) instanceof ArrayBuffer ? Uz(new Uint8Array(kO)) : ArrayBuffer.isView(kO) && Uz(new Uint8Array(kO.buffer, kO.byteOffset, kO.byteLength))) ? (vQ = !0, yO()) : {
          url: OO.url,
          encodedBody: EO
        };
        var kO
      },
      sQ = OO => {
        try {
          return jQ(OO)
        } catch (zO) {
          var yO;
          return Nn.error(zO), void(null === (yO = OO.callback) || void 0 === yO || yO.call(OO, {
            statusCode: 0,
            error: zO
          }))
        }
      },
      oQ = function() {
        var OO = XE((function*(OO) {
          const yO = yield function(OO) {
            return Zz.apply(this, arguments)
          }(YB(OO.data), zO.DEBUG, {
            rethrow: !0
          });
          if (!yO) return OO;
          const EO = yield yO.arrayBuffer();
          return RL(RL({}, OO), {}, {
            _encodedBody: {
              contentType: GQ,
              body: EO,
              estimatedSize: EO.byteLength
            }
          })
        }));
        return function(yO) {
          return OO.apply(this, arguments)
        }
      }(),
      iQ = /Failed to fetch|NetworkError|Load failed/i,
      lQ = OO => "TypeError" === (null == OO ? void 0 : OO.name) && iQ.test((null == OO ? void 0 : OO.message) || ""),
      TQ = OO => {
        try {
          const yO = function(OO) {
            let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof OO || !OO) return;
            const EO = OO.trim(),
              kO = /^\d+\s*,/.test(EO) ? EO.slice(0, EO.indexOf(",")).trim() : EO;
            if (/^\d+$/.test(kO)) {
              const OO = 1e3 * Math.min(Number(kO), 300);
              return OO > 0 ? OO : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(kO)) return;
            const LO = /^\w{3} \w{3} /.test(kO) ? kO + " GMT" : kO,
              zO = Date.parse(LO) - yO;
            return Number.isFinite(zO) && zO > 0 ? Math.min(zO, nL) : void 0
          }(OO());
          return fE(yO) ? void 0 : Math.min(yO, 3e4)
        } catch (OO) {
          return
        }
      },
      uQ = OO => {
        const yO = sQ(OO);
        if (!yO) return;
        const EO = new EE;
        fQ.set(EO, !0);
        const {
          url: kO,
          encodedBody: LO
        } = yO;
        EO.open(OO.method || "GET", kO, !0);
        const {
          contentType: zO,
          body: nO
        } = null != LO ? LO : {};
        Xn(OO.headers, (function(OO, yO) {
          EO.setRequestHeader(yO, OO)
        })), zO && EO.setRequestHeader("Content-Type", zO), OO.timeout && (EO.timeout = OO.timeout), EO.onreadystatechange = () => {
          if (4 === EO.readyState) {
            var yO;
            const kO = {
              statusCode: EO.status,
              text: EO.responseText
            };
            if (200 === EO.status) try {
              kO.json = JSON.parse(EO.responseText)
            } catch (OO) {}
            null === (yO = OO.callback) || void 0 === yO || yO.call(OO, kO, TQ((() => EO.getResponseHeader("Retry-After"))))
          }
        }, EO.send(nO)
      },
      qQ = OO => {
        const yO = sQ(OO);
        if (!yO) return;
        const {
          url: EO,
          encodedBody: kO
        } = yO, {
          contentType: LO,
          body: zO,
          estimatedSize: nO
        } = null != kO ? kO : {}, dO = new Headers;
        Xn(OO.headers, (function(OO, yO) {
          dO.append(yO, OO)
        })), LO && dO.append("Content-Type", LO);
        let BO = null,
          HO = !1;
        if (kE) {
          const yO = new kE;
          BO = {
            signal: yO.signal,
            timeout: setTimeout((() => {
              HO = !0;
              try {
                yO.abort(QL("AbortError", "PostHog request timed out" + ((EO = OO.timeout) ? ` after ${EO}ms` : "")))
              } catch (OO) {
                hO(OO)
              }
              var EO
            }), OO.timeout)
          }
        }
        let QO = !1;
        const hO = yO => {
          var EO;
          QO || (QO = !0, HO && "AbortError" === (null == yO ? void 0 : yO.name) || lQ(yO) ? Nn.warn(yO) : Nn.error(yO), null === (EO = OO.callback) || void 0 === EO || EO.call(OO, {
            statusCode: 0,
            error: yO
          }))
        };
        let VO = 0;
        const tO = () => {
          ZQ -= VO, VO = 0, BO && clearTimeout(BO.timeout)
        };
        try {
          const yO = RL({
              method: (null == OO ? void 0 : OO.method) || "GET",
              headers: dO,
              referrerPolicy: "strict-origin",
              body: zO,
              signal: null == BO ? void 0 : BO.signal
            }, OO.fetchOptions),
            kO = null != nO ? nO : fE(zO) ? 0 : void 0;
          yO.keepalive = "POST" === yO.method && !OO._keepaliveDisabled && !1 !== yO.keepalive && yO.body === zO && !fE(kO) && kO >= 0 && 52428.8 > ZQ + kO, yO.keepalive && (VO = kO, ZQ += VO), yE(EO, yO).then((yO => yO.text().then((EO => {
            var kO;
            if (QO) return;
            const LO = {
              statusCode: yO.status,
              text: EO
            };
            if (200 === yO.status) try {
              LO.json = JSON.parse(EO)
            } catch (OO) {
              Nn.error(OO)
            }
            QO = !0, tO(), null === (kO = OO.callback) || void 0 === kO || kO.call(OO, LO, TQ((() => yO.headers.get("Retry-After"))))
          })))).catch((OO => {
            tO(), hO(OO)
          })).finally(tO)
        } catch (OO) {
          tO(), hO(OO)
        }
      },
      xQ = OO => {
        try {
          var yO;
          const {
            url: EO,
            encodedBody: kO
          } = jQ(OO), {
            contentType: LO,
            body: zO,
            estimatedSize: nO
          } = null != kO ? kO : {};
          if (!zO) return;
          const dO = zO instanceof Blob ? zO : new Blob([zO], {
            type: LO
          });
          if (Sy.sendBeacon(EO, dO)) return;
          const BO = RE(OO.data) ? OO.data : null === (yO = OO.data) || void 0 === yO ? void 0 : yO.batch;
          if (RE(BO) && BO.length > 1 && (null != nO ? nO : 0) > 16384) {
            const yO = Math.ceil(BO.length / 2),
              EO = yO => RE(OO.data) ? yO : RL(RL({}, OO.data), {}, {
                batch: yO
              });
            return xQ(RL(RL({}, OO), {}, {
              data: EO(BO.slice(0, yO))
            })), void xQ(RL(RL({}, OO), {}, {
              data: EO(BO.slice(yO))
            }))
          }
          Nn.warn(`Beacon of ~${null!=nO?nO:0} bytes was rejected by the browser, falling back to ${yE?"fetch":"XHR"}`), yE ? qQ(RL(RL({}, OO), {}, {
            _keepaliveDisabled: !0
          })) : uQ(OO)
        } catch (OO) {
          Nn.warn("Beacon send failed", OO)
        }
      },
      NQ = (OO, yO, EO, kO) => {
        const LO = "query" === kO ? "POST" === yO ? "sent_at" : "_" : void 0;
        return pQ(EO === cH.GZipJS ? JQ(OO, "compression") : OO, RL(RL({}, LO ? {
          [LO]: Date.now().toString()
        } : {}), EO === cH.GZipJS ? {} : {
          compression: EO
        }))
      },
      IQ = (() => {
        const OO = [];
        return yE && OO.push({
          transport: "fetch",
          method: qQ
        }), EE && OO.push({
          transport: "XHR",
          method: uQ
        }), (null == Sy ? void 0 : Sy.sendBeacon) && OO.push({
          transport: "sendBeacon",
          method: xQ
        }), OO
      })();
    let YQ = !FQ && -1 === (null == zE ? void 0 : zE.indexOf("MSIE")) && -1 === (null == zE ? void 0 : zE.indexOf("Mozilla"));

    function XQ(OO, yO, EO) {
      var kO, LO, zO;
      EO && (yO = RL(RL({}, yO), {}, {
        callback: OO => EO(OO)
      })), OO.__loaded ? YQ ? OO.__request_queue.push(yO) : OO.rateLimiter.isServerRateLimited(yO.batchKey) ? yO.fireCallbackOnDrop && (null === (LO = yO.callback) || void 0 === LO || LO.call(yO, {
        statusCode: 429
      })) : (yO.transport = yO.transport || OO.config.api_transport, yO.headers = RL(RL({}, OO.config.request_headers), yO.headers), yO.compression = "best-available" === yO.compression ? null !== (kO = OO.compression) && void 0 !== kO ? kO : yO.compressionFallback : yO.compression, (fE(OO.config.disable_beacon) ? OO.config.__preview_disable_beacon : OO.config.disable_beacon) && (yO.disableTransport = ["sendBeacon"]), yO.fetchOptions = yO.fetchOptions || OO.config.fetch_options, ((OO, yO) => {
        var EO, kO, LO;
        const zO = RL(RL({}, OO), {}, {
          callback: null != yO ? yO : yO => {
            var EO;
            return null === (EO = OO.callback) || void 0 === EO ? void 0 : EO.call(OO, yO)
          }
        });
        zO.timeout = zO.timeout || 6e4;
        const nO = null !== (EO = zO.transport) && void 0 !== EO ? EO : "fetch";
        "sendBeacon" === nO && fE(zO.compression) && zO.data && (zO.compression = cH.Base64), "POST" === zO.method && zO.data && ("capture-body" === zO.timestampMode ? zO.data = (OO => {
          var yO, EO;
          const kO = (RE(OO) ? OO : [OO]).map((OO => RL(RL({}, OO), OO.timestamp instanceof Date && !isNaN(OO.timestamp.getTime()) ? {
              timestamp: OO.timestamp.toISOString()
            } : {}))),
            LO = kO[0];
          return {
            api_key: null !== (yO = null == LO || null === (EO = LO.properties) || void 0 === EO ? void 0 : EO.token) && void 0 !== yO ? yO : null == LO ? void 0 : LO.token,
            batch: kO,
            sent_at: (new Date).toISOString()
          }
        })(zO.data) : "body" === zO.timestampMode && (zO.data = function(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return RE(OO) ? OO.map((OO => RL(RL({}, OO), {}, {
            sent_at: yO
          }))) : RL(RL({}, OO), {}, {
            sent_at: yO
          })
        }(zO.data))), zO.url = NQ(zO.url, zO.method, zO.compression, zO.timestampMode);
        const dO = IQ.filter((OO => !zO.disableTransport || !OO.transport || !zO.disableTransport.includes(OO.transport))),
          BO = null !== (kO = null === (LO = function(OO, yO) {
            for (let EO = 0; OO.length > EO; EO++)
              if (yO(OO[EO])) return OO[EO]
          }(dO, (OO => OO.transport === nO))) || void 0 === LO ? void 0 : LO.method) && void 0 !== kO ? kO : dO[0].method;
        if (!BO) throw new Error("No available transport method");
        const HO = OO => {
          try {
            BO(OO)
          } catch (OO) {
            var yO;
            lQ(OO) ? Nn.warn(OO) : Nn.error(OO), null === (yO = zO.callback) || void 0 === yO || yO.call(zO, {
              statusCode: 0,
              error: OO
            })
          }
        };
        "sendBeacon" !== nO && !zO.preferSyncCompression && zO.data && zO.compression === cH.GZipJS && LE && "undefined" != typeof Promise && !vQ ? oQ(zO).then((OO => {
          HO(OO)
        })).catch((yO => {
          if (Kz(yO)) return vQ = !0, void HO(RL(RL({}, zO), {}, {
            compression: void 0,
            url: NQ(OO.url, OO.method, void 0, OO.timestampMode)
          }));
          (OO => {
            if (!OO || "object" != typeof OO) return !1;
            const yO = "name" in OO ? String(OO.name) : "";
            return Kz(OO) || yO === Dz
          })(yO) && (vQ = !0), HO(zO)
        })) : HO(zO)
      })(yO, ((kO, LO) => {
        var zO, nO, dO;
        OO.rateLimiter.checkForLimiting(kO), 400 > kO.statusCode || null === (zO = (nO = OO.config).on_request_error) || void 0 === zO || zO.call(nO, kO), EO ? EO(kO, LO) : null === (dO = yO.callback) || void 0 === dO || dO.call(yO, kO)
      }))) : yO.fireCallbackOnDrop && (null === (zO = yO.callback) || void 0 === zO || zO.call(yO, {
        statusCode: 0
      }))
    }
    var aQ = class {
      constructor(OO, yO) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = rE((null == yO ? void 0 : yO.flush_interval_ms) || 3e3, 250, 5e3, Nn.createLogger("flush interval"), 3e3), this._sendRequest = OO
      }
      enqueue(OO) {
        this._queue.push(OO), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const OO = this._queue.length > 0 ? this._formatQueue() : {},
          yO = Object.values(OO);
        [...yO.filter((OO => 0 === OO.url.indexOf("/e"))), ...yO.filter((OO => 0 !== OO.url.indexOf("/e")))].map((OO => {
          this._sendRequestSafely(RL(RL({}, OO), {}, {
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
          const OO = this._formatQueue();
          for (const yO in OO) this._sendRequestSafely(OO[yO])
        }
      }
      _sendRequestSafely(OO, yO) {
        try {
          this._sendRequest(OO, yO)
        } catch (OO) {
          Nn.error(OO)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const OO = {},
          yO = {};
        Xn(this._queue, (EO => {
          var kO;
          const LO = EO,
            zO = ((LO ? LO.batchKey : null) || LO.url) + (LO.batchGroup ? `:${LO.batchGroup}` : "");
          fE(OO[zO]) && (OO[zO] = RL(RL({}, LO), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), yO[zO] = []), null === (kO = OO[zO].data) || void 0 === kO || kO.push(LO.data), LO.callback && yO[zO].push(LO.callback)
        }));
        for (const EO in yO) {
          const kO = yO[EO];
          kO.length && (OO[EO].callback = OO => {
            for (const yO of kO) yO(OO)
          })
        }
        return this._queue = [], OO
      }
    };
    const CQ = ["retriesPerformedSoFar"];
    var PQ = class {
        constructor(OO) {
          this._instance = OO, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!fE(Ay) && "onLine" in Ay.navigator) {
            if (this._areWeOnline = Ay.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, Sn(Ay, "online", this._onlineListener), Sn(Ay, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(OO, yO) {
          let {
            retriesPerformedSoFar: EO
          } = OO, kO = vz(OO, CQ);
          mE(EO) && (kO.url = pQ(kO.url, {
            retry_count: EO
          })), XQ(this._instance, yO ? RL(RL({}, kO), {}, {
            transport: yO
          }) : kO, ((OO, yO) => {
            var LO;
            if (200 !== OO.statusCode && (400 > OO.statusCode || OO.statusCode >= 500)) {
              if ((0 === OO.statusCode ? 3 : 10) > (null != EO ? EO : 0)) return void this._enqueue(RL({
                retriesPerformedSoFar: EO
              }, kO), yO);
              0 === OO.statusCode && Nn.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=EO?EO:0} retries.`)
            }
            null === (LO = kO.callback) || void 0 === LO || LO.call(kO, OO)
          }))
        }
        _enqueue(OO, yO) {
          const EO = OO.retriesPerformedSoFar || 0;
          OO.retriesPerformedSoFar = EO + 1;
          const kO = Math.max(function(OO) {
              const yO = 3e3 * Math.pow(2, OO),
                EO = yO / 2,
                kO = Math.min(18e5, yO),
                LO = (Math.random() - .5) * (kO - EO);
              return Math.ceil(kO + LO)
            }(EO), null != yO ? yO : 0),
            LO = Date.now() + kO;
          this._queue.push({
            retryAt: LO,
            requestOptions: OO
          });
          let zO = `Enqueued failed request for retry in ${kO}`;
          navigator.onLine || (zO += " (Browser is offline)"), Nn.warn(zO), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const OO = Date.now(),
            yO = [],
            EO = this._queue.filter((EO => OO > EO.retryAt || (yO.push(EO), !1)));
          if (this._queue = yO, EO.length > 0)
            for (const {
                requestOptions: kO
              }
              of EO) this.retriableRequest(kO)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, fE(Ay) || (this._onlineListener && (Ay.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (Ay.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: OO
            }
            of this._queue) try {
            this._instance._send_request(RL(RL({}, OO), {}, {
              callback: RE(OO.data) ? void 0 : OO.callback,
              transport: "sendBeacon"
            }))
          } catch (kO) {
            Nn.error(kO)
          }
          this._queue = []
        }
      },
      rQ = class {
        constructor(OO) {
          this._instance = OO, this._updateScrollData = () => {
            var OO, yO, EO, kO;
            this._context || (this._context = {});
            const LO = this.scrollElement(),
              zO = this.scrollY(),
              nO = LO ? Math.max(0, LO.scrollHeight - LO.clientHeight) : 0,
              dO = zO + ((null == LO ? void 0 : LO.clientHeight) || 0),
              BO = (null == LO ? void 0 : LO.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(zO), this._context.maxScrollY = Math.max(zO, null !== (OO = this._context.maxScrollY) && void 0 !== OO ? OO : 0), this._context.maxScrollHeight = Math.max(nO, null !== (yO = this._context.maxScrollHeight) && void 0 !== yO ? yO : 0), this._context.lastContentY = dO, this._context.maxContentY = Math.max(dO, null !== (EO = this._context.maxContentY) && void 0 !== EO ? EO : 0), this._context.maxContentHeight = Math.max(BO, null !== (kO = this._context.maxContentHeight) && void 0 !== kO ? kO : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const OO = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), OO
        }
        startMeasuringScrollPosition() {
          Sn(Ay, "scroll", this._updateScrollData, {
            capture: !0
          }), Sn(Ay, "scrollend", this._updateScrollData, {
            capture: !0
          }), Sn(Ay, "resize", this._updateScrollData)
        }
        scrollElement() {
          var OO;
          if (!this._scrollRoot) return null == Ay || null === (OO = Ay.document) || void 0 === OO ? void 0 : OO.documentElement;
          {
            const OO = RE(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const EO of OO) {
              var yO;
              const OO = null == Ay || null === (yO = Ay.document) || void 0 === yO ? void 0 : yO.querySelector(EO);
              if (OO) return OO
            }
          }
        }
        _scrollPosition(OO) {
          var yO, EO;
          const kO = "y" === OO ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const OO = this.scrollElement();
            return OO && OO[kO] || 0
          }
          return Ay ? "y" === OO ? Ay.scrollY || Ay.pageYOffset || (null === (yO = Ay.document) || void 0 === yO || null === (yO = yO.documentElement) || void 0 === yO ? void 0 : yO.scrollTop) || 0 : Ay.scrollX || Ay.pageXOffset || (null === (EO = Ay.document) || void 0 === EO || null === (EO = EO.documentElement) || void 0 === EO ? void 0 : EO.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const WQ = OO => zH(null == OO ? void 0 : OO.config.mask_personal_data_properties, null == OO ? void 0 : OO.config.custom_personal_data_properties, null == OO ? void 0 : OO.config.disable_capture_url_hashes);
    var AQ = class {
        constructor(OO, yO, EO, kO) {
          this._onSessionIdCallback = OO => {
            const yO = this._getStored();
            if (yO && yO.sessionId === OO) return;
            const EO = {
              sessionId: OO,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [Ry]: EO
            })
          }, this._instance = OO, this._sessionIdManager = yO, this._persistence = EO, this._sessionSourceParamGenerator = kO || WQ, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[Ry]
        }
        getSetOnceProps() {
          var OO;
          const yO = null === (OO = this._getStored()) || void 0 === OO ? void 0 : OO.props;
          return yO ? "r" in yO ? nH(yO, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: yO.referringDomain,
            $pathname: yO.initialPathName,
            utm_source: yO.utm_source,
            utm_campaign: yO.utm_campaign,
            utm_medium: yO.utm_medium,
            utm_content: yO.utm_content,
            utm_term: yO.utm_term
          } : {}
        }
        getSessionProps() {
          const OO = {};
          return Xn(rn(this.getSetOnceProps()), ((yO, EO) => {
            "$current_url" === EO && (EO = "url"), OO[`$session_entry_${gE(EO)}`] = yO
          })), OO
        }
      },
      eQ = class {
        on(OO, yO) {
          return this._events[OO] || (this._events[OO] = []), this._events[OO].push(yO), () => {
            this._events[OO] = this._events[OO].filter((OO => OO !== yO))
          }
        }
        emit(OO, yO) {
          for (const EO of this._events[OO] || []) EO(yO);
          for (const EO of this._events["*"] || []) EO(OO, yO)
        }
        constructor() {
          this._events = {}
        }
      };
    const SQ = In("[SessionId]"),
      MQ = 864e5;
    var Oh = class {
      on(OO, yO) {
        return this._eventEmitter.on(OO, yO)
      }
      constructor(OO, yO, EO) {
        var kO;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new eQ, this._sessionHasBeenIdleTooLong = (OO, yO) => !(!mE(OO) || !mE(yO)) && Math.abs(OO - yO) > this.sessionTimeoutMs, !OO.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === OO.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = OO.config, this._persistence = OO.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = yO || nd, this._windowIdGenerator = EO || nd;
        const LO = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * rE(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, SQ.createLogger("session_idle_timeout_seconds"), 1800), OO.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + LO + "_window_id", this._primary_window_exists_storage_key = "ph_" + LO + "_primary_window_exists", this._canUseSessionStorage()) {
          const OO = Jd._parse(this._window_id_storage_key),
            yO = Jd._parse(this._primary_window_exists_storage_key);
          OO && !yO ? this._windowId = OO : Jd._remove(this._window_id_storage_key), Jd._set(this._primary_window_exists_storage_key, !0)
        }(null === (kO = this._config.bootstrap) || void 0 === kO ? void 0 : kO.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(OO) {
        return fE(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(OO), this._sessionId && OO(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((yO => yO !== OO))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && Jd._is_supported()
      }
      _setWindowId(OO) {
        OO !== this._windowId && (this._windowId = OO, this._canUseSessionStorage() && Jd._set(this._window_id_storage_key, OO))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? Jd._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(OO) {
        const yO = this._lastPersistedActivityTimestamp;
        return !vE(yO) && !vE(OO) && 5e3 > Math.abs(OO - yO)
      }
      _setSessionId(OO, yO, EO) {
        const kO = yO !== this._sessionActivityTimestamp,
          LO = !(OO !== this._sessionId || EO !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = EO, this._sessionActivityTimestamp = yO, this._sessionId = OO, LO && !kO || LO && this._isActivityChangeBelowGranularity(yO) || (this._lastPersistedActivityTimestamp = yO, this._persistence.register({
          [SO]: [yO, OO, EO]
        }))
      }
      _useCrossTabRefreshHardening() {
        var OO;
        const yO = null === (OO = this._config) || void 0 === OO ? void 0 : OO.persistence_save_debounce_ms;
        return mE(yO) && yO > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(SO) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var OO;
        if (vE(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, yO, EO] = this._getSessionId();
        yO === this._sessionId && EO === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [SO]: [this._sessionActivityTimestamp, null !== (OO = this._sessionId) && void 0 !== OO ? OO : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [OO] = this._getSessionId(), yO = mE(OO) ? OO : 0, EO = mE(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(yO, EO)
      }
      _isSessionIdleAfterCrossTabRefresh(OO) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(OO, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const OO = this._persistence.props[SO];
        return RE(OO) && 2 === OO.length && OO.push(OO[0]), OO || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const EO = function(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const EO = (OO => {
              const yO = OO.replace(/-/g, "");
              if (32 !== yO.length) throw new Error("Not a valid UUID");
              if ("7" !== yO[12]) throw new Error("Not a UUIDv7");
              return parseInt(yO.substring(0, 12), 16)
            })(OO);
            return EO > yO + 6e4 ? void SQ.error("Bootstrap sessionID cannot be in the future") : EO
          } catch (OO) {
            return void SQ.error("Invalid sessionID in bootstrap", OO)
          }
        }(OO);
        return !fE(EO) && (yO ? this._pendingBootstrapSession = {
          sessionId: OO,
          sessionStartTimestamp: EO
        } : this._setSessionId(OO, (new Date).getTime(), EO), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && Ay && (Ay.removeEventListener(ay, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && Jd._remove(this._primary_window_exists_storage_key)
        }, Sn(Ay, ay, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const kO = yO || (new Date).getTime(),
          LO = this._sessionId;
        if (EO) this._lastCookieSyncTimestamp = kO;
        else if (vE(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > kO || kO - this._lastCookieSyncTimestamp >= 1e3) {
          var zO, nO;
          null === (zO = (nO = this._persistence).syncCookieProperties) || void 0 === zO || zO.call(nO), this._lastCookieSyncTimestamp = kO
        }
        let [, dO, BO] = this._getSessionId();
        const HO = !fE(LO) && dO !== LO,
          QO = this._freshestActivityTimestamp();
        let hO = this._getWindowId();
        const VO = this._pendingBootstrapSession,
          tO = !!VO && (VO.sessionStartTimestamp > kO + 6e4 || kO - VO.sessionStartTimestamp > MQ),
          gO = VO ? tO : mE(BO) && Math.abs(kO - BO) > MQ;
        let wO = !1,
          bO = HO,
          DO = !dO || !!VO;
        const UO = dO;
        let RO = !DO && !OO && this._sessionHasBeenIdleTooLong(kO, QO);
        if (RO && (RO = this._isSessionIdleAfterCrossTabRefresh(kO), RO || SQ.info("cross-tab refresh kept the session alive", {
            sessionId: dO
          }), [, dO, BO] = this._getSessionId(), RO || (DO = !dO || !!VO)), DO || RO || gO) {
          bO = !1;
          const OO = VO && !tO;
          dO = OO ? VO.sessionId : this._sessionIdGenerator(), hO = this._windowIdGenerator(), SQ.info("new session ID assigned", {
            sessionId: dO,
            windowId: hO,
            bootstrapped: !!OO,
            changeReason: {
              noSessionId: DO,
              activityTimeout: RO,
              sessionPastMaximumLength: gO
            }
          }), BO = OO ? VO.sessionStartTimestamp : kO, this._pendingBootstrapSession = void 0, wO = !0
        } else hO || (hO = this._windowIdGenerator(), wO = !0), bO = bO || dO !== UO, bO && (SQ.info("adopted cross-tab session id", {
          sessionId: dO,
          windowId: hO
        }), wO = !0);
        const KO = mE(QO) && OO && !gO ? QO : kO,
          cO = mE(BO) ? BO : (new Date).getTime();
        this._setWindowId(hO), this._setSessionId(dO, KO, cO), OO || this._resetIdleTimer();
        const FO = {
          noSessionId: DO,
          activityTimeout: RO,
          sessionPastMaximumLength: gO,
          crossTabAdoption: bO
        };
        return wO && this._sessionIdChangedHandlers.forEach((OO => OO(dO, hO, FO))), {
          sessionId: dO,
          windowId: hO,
          sessionStartTimestamp: cO,
          changeReason: wO ? FO : void 0,
          lastActivityTimestamp: QO
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const OO = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: OO
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const yh = function(OO, yO) {
      if (!OO) return !1;
      const EO = OO.userAgent;
      if (EO && PE(EO, yO)) return !0;
      try {
        const EO = null == OO ? void 0 : OO.userAgentData;
        if ((null == EO ? void 0 : EO.brands) && EO.brands.some((OO => PE(null == OO ? void 0 : OO.brand, yO)))) return !0
      } catch (OO) {}
      return !!OO.webdriver
    };

    function Eh() {
      return (Eh = XE((function*() {
        const OO = null == Sy ? void 0 : Sy.userAgentData;
        if (null == OO ? void 0 : OO.getHighEntropyValues) try {
          const yO = yield OO.getHighEntropyValues(["model"]), EO = null == yO ? void 0 : yO.model;
          return GE(EO) && EO.length > 0 ? EO : void 0
        } catch (OO) {
          return void Nn.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", OO)
        }
      }))).apply(this, arguments)
    }

    function kh(OO, yO) {
      let EO = `$survey_${yO}/${OO.id}`;
      return OO.current_iteration && OO.current_iteration > 0 && (EO = `$survey_${yO}/${OO.id}/${OO.current_iteration}`), EO
    }

    function Lh(OO) {
      var yO;
      return !!(null === (yO = OO.conditions) || void 0 === yO || null === (yO = yO.events) || void 0 === yO || null === (yO = yO.values) || void 0 === yO ? void 0 : yO.length)
    }
    const zh = (OO, yO) => {
        if (!(OO => {
            try {
              new RegExp(OO)
            } catch (OO) {
              return !1
            }
            return !0
          })(yO)) return !1;
        try {
          return new RegExp(yO).test(OO)
        } catch (OO) {
          return !1
        }
      },
      nh = OO => OO.toLowerCase(),
      dh = {
        exact: (OO, yO) => yO.some((yO => OO.some((OO => yO === OO)))),
        is_not: (OO, yO) => yO.every((yO => OO.every((OO => yO !== OO)))),
        regex: (OO, yO) => yO.some((yO => OO.some((OO => zh(yO, OO))))),
        not_regex: (OO, yO) => yO.every((yO => OO.every((OO => !zh(yO, OO))))),
        icontains: (OO, yO) => yO.map(nh).some((yO => OO.map(nh).some((OO => yO.includes(OO))))),
        not_icontains: (OO, yO) => yO.map(nh).every((yO => OO.map(nh).every((OO => !yO.includes(OO))))),
        gt: (OO, yO) => yO.some((yO => {
          const EO = parseFloat(yO);
          return !isNaN(EO) && OO.some((OO => EO > parseFloat(OO)))
        })),
        lt: (OO, yO) => yO.some((yO => {
          const EO = parseFloat(yO);
          return !isNaN(EO) && OO.some((OO => EO < parseFloat(OO)))
        }))
      };

    function Bh(OO, yO) {
      return !OO || Object.entries(OO).every((OO => {
        let [EO, kO] = OO;
        const LO = null == yO ? void 0 : yO[EO];
        if (null == LO) return !1;
        const zO = dh[kO.operator];
        return !!zO && zO(kO.values.map(String), [String(LO)])
      }))
    }

    function Hh(OO, yO, EO) {
      return YB({
        distinct_id: OO,
        userPropertiesToSet: yO,
        userPropertiesToSetOnce: EO
      })
    }
    const Qh = "custom",
      hh = "i.posthog.com",
      Vh = /^\/static\//,
      th = ["/s/", "/e/", "/i/"];
    var gh = class {
      constructor(OO) {
        this._regionCache = {}, this.instance = OO
      }
      get apiHost() {
        const OO = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === OO ? "https://us.i.posthog.com" : OO
      }
      get flagsApiHost() {
        const OO = this.instance.config.flags_api_host;
        return OO ? OO.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var OO;
        let yO = null === (OO = this.instance.config.ui_host) || void 0 === OO ? void 0 : OO.replace(/\/$/, "");
        return yO || (yO = this.apiHost.replace(`.${hh}`, ".posthog.com")), "https://app.posthog.com" === yO ? "https://us.posthog.com" : yO
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : Qh), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(OO) {
        if (!Vh.test(OO)) return;
        const yO = this.instance.config.asset_host;
        return "string" == typeof yO && yO.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(OO) {
        const yO = XB(OO);
        return yO ? yO.protocol + "//" + yO.host + yO.pathname : void 0
      }
      _prepareEndpoint(OO, yO, EO) {
        if ("ui" === OO) return EO;
        let kO = EO;
        const LO = this.instance.config.rewriteRequestPath;
        if (LO) {
          var zO;
          const OO = (null === (zO = XB(EO)) || void 0 === zO ? void 0 : zO.href) || EO;
          kO = LO(new URL(OO)).toString()
        }
        if (LO && "api" === OO && th.some((OO => 0 === yO.indexOf(OO)))) {
          const OO = this._urlKey(kO);
          if (OO) {
            const yO = this.apiHost;
            let EO = this._ingestionEndpoints;
            (null == EO ? void 0 : EO.apiHost) === yO && EO.rewriteRequestPath === LO || (EO = {
              apiHost: yO,
              rewriteRequestPath: LO,
              urls: new Set
            }, this._ingestionEndpoints = EO), EO.urls.add(OO)
          }
        }
        return kO
      }
      isIngestionEndpoint(OO) {
        const yO = this._ingestionEndpoints,
          EO = this._urlKey(OO);
        return (null == yO ? void 0 : yO.apiHost) === this.apiHost && yO.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!EO && yO.urls.has(EO)
      }
      endpointFor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (yO && (yO = "/" === yO[0] ? yO : `/${yO}`), "ui" === OO) return this._prepareEndpoint(OO, yO, this.uiHost + yO);
        if ("flags" === OO) return this._prepareEndpoint(OO, yO, this.flagsApiHost + yO);
        if ("assets" === OO) {
          const EO = this._staticAssetHostOverride(yO);
          if (EO) return this._prepareEndpoint(OO, yO, `${EO}${yO}`)
        }
        if (this.region === Qh) return this._prepareEndpoint(OO, yO, this.apiHost + yO);
        const EO = hh + yO;
        switch (OO) {
          case "assets":
            return this._prepareEndpoint(OO, yO, `https://${this.region}-assets.${EO}`);
          case "api":
            return this._prepareEndpoint(OO, yO, `https://${this.region}.${EO}`)
        }
      }
    };
    const wh = In("[Surveys]"),
      bh = OO => {
        try {
          const yO = (OO => ((OO, yO) => `seenSurvey_${function(OO){return OO.current_iteration&&OO.current_iteration>0?`${OO.id}_${OO.current_iteration}`:OO.id}(yO)}`)(0, OO))(OO);
          if (localStorage.getItem(yO)) return;
          localStorage.setItem(yO, "true")
        } catch (OO) {
          wh.error("Failed to persist survey seen state", OO)
        }
      },
      Dh = [GH, vH, ZH],
      Uh = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: iH
      },
      Rh = In("[PostHog ExternalIntegrations]"),
      Kh = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var ch = class {
      constructor(OO) {
        this._instance = OO
      }
      _loadScript(OO, yO) {
        var EO, kO;
        null === (EO = dE.__PosthogExtensions__) || void 0 === EO || null === (kO = EO.loadExternalDependency) || void 0 === kO || kO.call(EO, this._instance, OO, (OO => {
          if (OO) return Rh.error("failed to load script", OO);
          yO()
        }))
      }
      startIfEnabledOrStop() {
        var OO;
        for (const [LO, zO] of Object.entries(null !== (OO = this._instance.config.integrations) && void 0 !== OO ? OO : {})) {
          var yO, EO, kO;
          zO && !(null === (yO = dE.__PosthogExtensions__) || void 0 === yO || null === (yO = yO.integrations) || void 0 === yO ? void 0 : yO[LO]) && this._loadScript(Kh[LO], (() => {
            var OO;
            null === (OO = dE.__PosthogExtensions__) || void 0 === OO || null === (OO = OO.integrations) || void 0 === OO || null === (OO = OO[LO]) || void 0 === OO || OO.start(this._instance)
          })), !zO && (null === (EO = dE.__PosthogExtensions__) || void 0 === EO || null === (EO = EO.integrations) || void 0 === EO ? void 0 : EO[LO]) && (null === (kO = dE.__PosthogExtensions__) || void 0 === kO || null === (kO = kO.integrations) || void 0 === kO || null === (kO = kO[LO]) || void 0 === kO || kO.stop())
        }
      }
    };
    const Fh = "autocapture",
      fh = "featureFlags",
      Gh = "logs",
      Zh = "surveys";
    var vh = class {
        constructor(OO) {
          this._instance = OO
        }
        initialize() {}
        get(OO) {
          const yO = this._instance.persistence;
          if ("string" == typeof OO) return null == yO ? void 0 : yO.get_property(OO);
          const EO = {};
          for (const kO of OO) {
            const OO = null == yO ? void 0 : yO.get_property(kO);
            fE(OO) || (EO[kO] = OO)
          }
          return EO
        }
        set(OO, yO) {
          var EO;
          null === (EO = this._instance.persistence) || void 0 === EO || EO.register("string" == typeof OO ? {
            [OO]: yO
          } : OO)
        }
        remove(OO) {
          var yO;
          null === (yO = this._instance.persistence) || void 0 === yO || yO.unregister(OO)
        }
      },
      Jh = class {
        constructor(OO) {
          this.instance = OO, this._logger = Nn, this.kv = new vh(OO), this.onEvent = OO => TH(this.instance._addCaptureHook(((yO, EO) => {
            if (EO) try {
              OO({
                event: yO,
                properties: EO.properties
              })
            } catch (OO) {
              this._logger.error("Browser extension event listener failed", OO)
            }
          }))), this.onRemoteConfig = OO => {
            const yO = yO => {
                try {
                  OO(yO)
                } catch (OO) {
                  this._logger.error("Browser extension remote config listener failed", OO)
                }
              },
              EO = this.instance._internalEventEmitter.on("extensionsRemoteConfig", yO);
            return this.instance._lastRemoteConfig && yO(this.instance._lastRemoteConfig), TH(EO)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var OO;
          return null !== (OO = this.instance.get_property("$device_id")) && void 0 !== OO ? OO : this.distinctId
        }
        get deviceId() {
          const OO = this.instance.get_property(GO);
          return "string" == typeof OO ? OO : void 0
        }
        get library() {
          return {
            name: zO.LIB_NAME,
            version: zO.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var OO, yO;
          return null !== (OO = null === (yO = this.instance.persistence) || void 0 === yO ? void 0 : yO.get_initial_props()) && void 0 !== OO ? OO : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var OO, yO, EO, kO, LO;
            const zO = null === (OO = this.instance.sessionManager) || void 0 === OO ? void 0 : OO.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (yO = null == zO ? void 0 : zO.sessionId) && void 0 !== yO ? yO : "",
              windowId: null !== (EO = null == zO ? void 0 : zO.windowId) && void 0 !== EO ? EO : "",
              sessionStartTimestamp: null !== (kO = null == zO ? void 0 : zO.sessionStartTimestamp) && void 0 !== kO ? kO : 0,
              lastActivityTimestamp: null !== (LO = null == zO ? void 0 : zO.lastActivityTimestamp) && void 0 !== LO ? LO : 0
            }
          } catch (OO) {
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
          return KE(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(OO) {
          let yO;
          switch (OO) {
            case fh:
            case "featureFlagsCommon":
              yO = this.instance.featureFlags;
              break;
            case Gh:
              yO = this.instance.logs;
              break;
            case Zh:
              yO = this.instance.surveys;
              break;
            case Fh:
              yO = this.instance.autocapture
          }
          return yO
        }
        capture(OO, yO, EO) {
          EO ? this.instance.capture(OO, yO, {
            timestamp: EO.timestamp,
            uuid: EO.uuid,
            $set: EO.set,
            $set_once: EO.setOnce
          }) : this.instance.capture(OO, yO)
        }
        registerDynamicEventProperties(OO) {
          return TH(this.instance._registerExtensionEventProperties(OO))
        }
        sendRequest(OO) {
          var yO = this;
          return XE((function*(OO) {
            let EO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var kO;
            const LO = null !== (kO = EO.target) && void 0 !== kO ? kO : "api",
              zO = yO.instance.requestRouter.endpointFor(LO, OO),
              nO = "api" === LO && "/i/v1/logs" === OO,
              dO = {
                method: EO.method,
                url: EO.query ? pQ(zO, EO.query) : zO,
                data: EO.body,
                headers: EO.headers,
                timeout: EO.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: EO.transport,
                compression: EO.compression,
                compressionFallback: "flags" === EO.target && "best-available" === EO.compression ? HE.Base64 : void 0,
                timestampMode: EO.sentAt
              };
            return nO && (dO.batchKey = "logs"), "sendBeacon" === EO.transport ? (yO.instance._send_request(dO), {
              statusCode: 202
            }) : new Promise((OO => {
              dO.callback = OO, yO.instance._send_request(dO)
            }))
          })).apply(this, arguments)
        }
      };
    const ph = {};
    let mh = 0;
    const jh = () => {},
      sh = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      oh = "Surveys module not available",
      ih = "sanitize_properties is deprecated. Use before_send instead",
      lh = "Invalid value for property_denylist config: ",
      Th = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      uh = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      qh = OO => "$" === OO.charAt(0) && !VE(uh, OO),
      xh = /^[A-Za-z0-9_-]{1,400}$/,
      Nh = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      Ih = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      Yh = ["token", "distinct_id", vy],
      Xh = "posthog",
      ah = OO => {
        const yO = {};
        return OO && "unset" !== OO ? ("2025-11-30" > OO || (yO.strictMinimumDuration = !0), "2026-05-30" > OO || (yO.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > OO || (yO.streamNetworkBody = !0), "2026-08-30" > OO || (yO.captureJsonLd = !0), yO) : yO
      },
      Ch = OO => {
        var yO;
        return RL({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: en(null == My ? void 0 : My.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: jh,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != OO ? OO : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: OE && GE(null == OE ? void 0 : OE.search) && -1 !== OE.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == Ay || null === (yO = Ay.location) || void 0 === yO ? void 0 : yO.protocol),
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
          on_request_error(OO) {
            Nn.error("Bad HTTP status: " + OO.statusCode + " " + OO.text)
          },
          get_device_id: OO => OO,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: Xy,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: jh
        }, (OO => ({
          rageclick: OO && OO >= "2026-05-30" ? {
            content_ignorelist: ed,
            ignore_text_selection: !0
          } : !OO || "2025-11-30" > OO || {
            content_ignorelist: !0
          },
          capture_pageview: !OO || "2025-05-24" > OO || "history_change",
          session_recording: ah(OO),
          external_scripts_inject_target: OO && OO >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: OO && OO >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: OO && OO >= "2026-05-30" ? 250 : 0,
          split_storage: !(!OO || "2026-05-30" > OO),
          detect_google_search_app: !(!OO || "2026-05-30" > OO),
          disable_capture_url_hashes: !(!OO || "2026-06-25" > OO),
          cookieWinsOnConflict: !(!OO || "unset" === OO || "2026-08-29" > OO)
        }))(OO))
      },
      Ph = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      rh = OO => {
        const yO = {};
        for (const [LO, zO] of Ph) fE(OO[LO]) || (yO[zO] = OO[LO]);
        const EO = an({}, yO, OO),
          kO = OO.__preview_external_dependency_versioned_paths;
        return fE(kO) || (fE(OO.strict_script_versioning) && (EO.strict_script_versioning = !!kO), GE(kO) && fE(OO.asset_host) && (EO.asset_host = kO)), RE(OO.property_blacklist) && (fE(OO.property_denylist) ? EO.property_denylist = OO.property_blacklist : RE(OO.property_denylist) ? EO.property_denylist = [...OO.property_blacklist, ...OO.property_denylist] : Nn.error(lh + OO.property_denylist)), EO
      };
    var Wh = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(OO) {
          Nn.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = OO
        }
      },
      Ah = class OO {
        _removeExtension(OO) {
          if (!OO) return;
          const yO = this._extensions.indexOf(OO); - 1 !== yO && this._extensions.splice(yO, 1)
        }
        _replaceExtension(OO, yO) {
          var EO;
          return this._removeExtension(OO), this._extensions.push(yO), null === (EO = yO.initialize) || void 0 === EO || EO.call(yO), yO
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const OO = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!OO && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let yO, EO, kO;
          OO ? (yO = `persistence is set to '${this.config.persistence}'`, EO = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", kO = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (yO = "persistence is disabled (disable_persistence is true)", EO = "on every page load", kO = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${yO} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${EO}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${kO}`)
        }
        _syncCookielessIdentity() {
          const OO = this.persistence;
          if (!OO || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || OO.load(!0);
          const yO = this.get_distinct_id();
          if (!yO || "$posthog_cookieless" === yO) {
            const yO = this.config.get_device_id(nd());
            this.register({
              distinct_id: yO,
              $device_id: yO
            }), OO.set_property(Uy, Iy)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var OO, yO;
          return null !== (OO = null === (yO = this.featureFlags) || void 0 === yO ? void 0 : yO.hasLoadedFlags) && void 0 !== OO && OO
        }
        get flagsEndpointWasHit() {
          var OO, yO;
          return null !== (OO = null === (yO = this.featureFlags) || void 0 === yO ? void 0 : yO.hasLoadedFlags) && void 0 !== OO && OO
        }
        constructor() {
          var yO;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new Wh, this._personProcessingSetOncePropertiesSent = !1, this.version = zO.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new eQ, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = Ch(), this.SentryIntegration = sB, this.sentryIntegration = OO => function(OO, yO) {
            const EO = jB(OO, yO);
            return {
              name: mB,
              processEvent: OO => EO(OO)
            }
          }(this, OO), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new rQ(this), this.pageViewManager = new oB(this), this.rateLimiter = new IH(this), this.requestRouter = new gh(this), this.consent = new pd(this), this.externalIntegrations = new ch(this);
          const EO = null !== (yO = OO.__defaultExtensionClasses) && void 0 !== yO ? yO : {};
          this.featureFlags = EO.featureFlags && new EO.featureFlags(this), this.toolbar = EO.toolbar && new EO.toolbar(this), this.surveys = EO.surveys && new EO.surveys(this), this.conversations = EO.conversations && new EO.conversations(this), this.logs = EO.logs && new EO.logs(this), this.metrics = EO.metrics && new EO.metrics(this), this.experiments = EO.experiments && new EO.experiments(this), this.exceptions = EO.exceptions && new EO.exceptions(this), this.people = {
            set: (OO, yO, EO) => {
              const kO = GE(OO) ? {
                [OO]: yO
              } : OO;
              this.setPersonProperties(kO), null == EO || EO({})
            },
            set_once: (OO, yO, EO) => {
              const kO = GE(OO) ? {
                [OO]: yO
              } : OO;
              this.setPersonProperties(void 0, kO), null == EO || EO({})
            }
          }, this.on("eventCaptured", (OO => Nn.info(`send "${null==OO?void 0:OO.event}"`, OO)))
        }
        init(yO, EO, kO) {
          if (kO && kO !== Xh) {
            var LO;
            const zO = null !== (LO = ph[kO]) && void 0 !== LO ? LO : new OO;
            return zO._init(yO, EO, kO), ph[kO] = zO, ph[Xh][kO] = zO, zO
          }
          return this._init(yO, EO, kO)
        }
        _init(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            EO = arguments.length > 2 ? arguments[2] : void 0;
          var kO, LO, nO;
          const dO = GE(OO) ? OO.trim() : "";
          if (!dO) return Nn.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var BO;
          if (this.__loaded) return dO !== (null === (BO = this.config) || void 0 === BO ? void 0 : BO.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${dO}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = Ch(yO.defaults), yO.debug = this._checkLocalStorageForDebug(yO.debug), this._originalUserConfig = yO, this._triggered_notifs = [], yO.person_profiles ? this._initialPersonProfilesConfig = yO.person_profiles : yO.process_person && (this._initialPersonProfilesConfig = yO.process_person);
          const HO = Ch(yO.defaults),
            QO = rh(yO),
            hO = an({}, HO, QO, {
              name: EO,
              token: dO
            });
          cE(HO.rageclick) && cE(QO.rageclick) && (hO.rageclick = an({}, HO.rageclick, QO.rageclick)), cE(HO.session_recording) && cE(QO.session_recording) && (hO.session_recording = an({}, HO.session_recording, QO.session_recording)), this.set_config(hO), this.config.on_xhr_error && Nn.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = yO.disable_compression ? void 0 : cH.GZipJS;
          const VO = this._is_persistence_disabled(),
            tO = !this._inCookielessMode();
          if (this.persistence = new KH(this.config, VO, !0, tO), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new KH(RL(RL({}, this.config), {}, {
              persistence: "sessionStorage"
            }), VO, !1, tO), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !VO && Jd._is_supported()) {
            const OO = Jd._parse(this._sessionRegisteredPropertiesStorageKey);
            RE(OO) && OO.forEach((OO => {
              GE(OO) && this._sessionRegisteredPropKeys.add(OO)
            }))
          } else Jd._remove(this._sessionRegisteredPropertiesStorageKey);
          const gO = RL({}, this.persistence.props),
            wO = RL({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new aQ(((OO, yO) => this._send_retriable_request(OO, yO)), this.config.request_queue_config), this._retryQueue = new PQ(this), this.__request_queue = [];
          const bO = this._inCookielessMode();
          bO || (this.sessionManager = new Oh(this), this.sessionPropsManager = new AQ(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((OO, yO, EO) => {
            ((null == EO ? void 0 : EO.activityTimeout) || (null == EO ? void 0 : EO.sessionPastMaximumLength) || (null == EO ? void 0 : EO.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (Nn.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(bO)
          }), 0)) : (Nn.info("Initializing extensions synchronously"), this._initExtensions(bO)), zO.DEBUG = zO.DEBUG || this.config.debug, zO.DEBUG && Nn.info("Starting in debug mode", {
            this: this,
            config: yO,
            thisC: RL({}, this.config),
            p: gO,
            s: wO
          }), this.config.identity_distinct_id && !(null === (kO = yO.bootstrap) || void 0 === kO ? void 0 : kO.distinctID) && (yO.bootstrap = RL(RL({}, yO.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const DO = null === (LO = yO.bootstrap) || void 0 === LO ? void 0 : LO.distinctID;
          if (this._hasStableInitialDistinctId = !!DO && !ZE(DO), null === (nO = yO.bootstrap) || void 0 === nO ? void 0 : nO.distinctID) {
            const OO = yO.bootstrap.distinctID,
              EO = this.get_distinct_id(),
              kO = this.persistence.get_property(Uy);
            if (yO.bootstrap.isIdentifiedID && null != EO && EO !== OO && "anonymous" === kO) this.identify(OO);
            else if (yO.bootstrap.isIdentifiedID && null != EO && EO !== OO && "identified" === kO) Nn.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const EO = this.config.get_device_id(nd()),
                kO = yO.bootstrap.isIdentifiedID ? EO : OO;
              this.persistence.set_property(Uy, yO.bootstrap.isIdentifiedID ? Yy : Iy), this.register({
                distinct_id: OO,
                $device_id: kO
              })
            }
          }
          if (bO) this.register_once({
            distinct_id: Zy,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const OO = this.config.get_device_id(nd());
            this.register_once({
              distinct_id: OO,
              $device_id: OO
            }, ""), this.persistence.set_property(Uy, Iy)
          }
          return Sn(Ay, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), Sn(Ay, "pageshow", (() => {
            var OO;
            this._isPageUnloading = !1, this._isShutdown || null === (OO = this._retryQueue) || void 0 === OO || OO.resume()
          })), yO.segment ? pB(this, (() => this._loaded())) : this._loaded(), KE(this.config._onCapture) && this.config._onCapture !== jh && (Nn.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (OO => this.config._onCapture(OO.event, OO)))), this.config.ip && Nn.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return Eh.apply(this, arguments)
          }().then((OO => {
            OO && this.register({
              [ZO]: OO
            })
          })).catch(jh), this
        }
        _isSharedExtension(OO) {
          const yO = OO;
          return GE(yO.name) && KE(yO.setup)
        }
        _enrollExtension(OO, yO) {
          var EO = this;
          this._isSharedExtension(OO) ? yO.push(XE((function*() {
            try {
              yield OO.setup(EO._getBrowserClientAdapter())
            } catch (EO) {
              Nn.error(`Failed to set up extension "${OO.name}"`, EO);
              try {
                var yO;
                yield null === (yO = OO.dispose) || void 0 === yO ? void 0 : yO.call(OO)
              } catch (yO) {
                Nn.error(`Failed to dispose extension "${OO.name}"`, yO)
              }
            }
          }))) : this._extensions.push(OO)
        }
        _enrollFeatureFlags() {
          var yO, EO, kO, LO = this;
          const zO = null !== (yO = null === (EO = this.config.__extensionClasses) || void 0 === EO ? void 0 : EO.featureFlags) && void 0 !== yO ? yO : null === (kO = OO.__defaultExtensionClasses) || void 0 === kO ? void 0 : kO.featureFlags;
          var nO, dO, BO;
          if (zO)
            if (this.featureFlags && this.featureFlags instanceof zO || (null === (nO = this._featureFlagsReloadingUnsubscribe) || void 0 === nO || nO.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new zO(this)), KE(this.featureFlags.onReloading) && KE(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const OO = this.featureFlags;
                XE((function*() {
                  try {
                    yield OO.setup(LO._getBrowserClientAdapter())
                  } catch (yO) {
                    Nn.error("Failed to set up feature flags", yO);
                    const kO = LO._featureFlagsReloadingUnsubscribe;
                    LO._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == kO || kO()
                    } catch (OO) {
                      Nn.error("Failed to unsubscribe feature flag reloading", OO)
                    }
                    try {
                      yield OO.dispose()
                    } catch (OO) {
                      Nn.error("Failed to dispose feature flags", OO)
                    }
                  }
                }))()
              }
            } else null === (dO = (BO = this.featureFlags).initialize) || void 0 === dO || dO.call(BO)
        }
        _initExtensions(yO) {
          const EO = performance.now(),
            kO = RL(RL({}, OO.__defaultExtensionClasses), this.config.__extensionClasses),
            LO = [];
          var zO, nO, dO, BO, HO, QO, hO, VO;
          kO.exceptions && this._extensions.push(this.exceptions = null !== (zO = this.exceptions) && void 0 !== zO ? zO : new kO.exceptions(this)), kO.historyAutocapture && this._extensions.push(this.historyAutocapture = new kO.historyAutocapture(this)), kO.tracingHeaders && this._extensions.push(this.tracingHeaders = new kO.tracingHeaders(this)), kO.siteApps && this._extensions.push(this.siteApps = new kO.siteApps(this)), kO.sessionRecording && !yO && this._extensions.push(this.sessionRecording = new kO.sessionRecording(this)), this.config.disable_scroll_properties || LO.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), kO.autocapture && this._enrollExtension(this.autocapture = new kO.autocapture(this), LO), kO.surveys && this._enrollExtension(this.surveys = null !== (nO = this.surveys) && void 0 !== nO ? nO : new kO.surveys(this), LO), kO.logs && this._enrollExtension(this.logs = null !== (dO = this.logs) && void 0 !== dO ? dO : new kO.logs(this), LO), kO.metrics && this._extensions.push(this.metrics = null !== (BO = this.metrics) && void 0 !== BO ? BO : new kO.metrics(this)), kO.conversations && this._extensions.push(this.conversations = null !== (HO = this.conversations) && void 0 !== HO ? HO : new kO.conversations(this)), kO.productTours && this._extensions.push(this.productTours = new kO.productTours(this)), kO.heatmaps && this._extensions.push(this.heatmaps = new kO.heatmaps(this)), kO.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new kO.webVitalsAutocapture(this)), kO.exceptionObserver && this._extensions.push(this.exceptionObserver = new kO.exceptionObserver(this)), kO.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new kO.deadClicksAutocapture(this, ZB)), kO.toolbar && this._extensions.push(this.toolbar = null !== (QO = this.toolbar) && void 0 !== QO ? QO : new kO.toolbar(this)), kO.experiments && this._extensions.push(this.experiments = null !== (hO = this.experiments) && void 0 !== hO ? hO : new kO.experiments(this)), kO.webMCP && this._extensions.push(this.webMCP = null !== (VO = this.webMCP) && void 0 !== VO ? VO : new kO.webMCP(this)), this._extensions.forEach((OO => {
            OO.initialize && LO.push((() => {
              var yO;
              null === (yO = OO.initialize) || void 0 === yO || yO.call(OO)
            }))
          })), LO.push((() => {
            if (this._pendingRemoteConfig) {
              const OO = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((yO => {
                var EO;
                return null === (EO = yO.onRemoteConfig) || void 0 === EO ? void 0 : EO.call(yO, OO)
              }))
            }
          })), this._processInitTaskQueue(LO, EO)
        }
        _processInitTaskQueue(OO, yO) {
          for (; OO.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - yO >= 30 && OO.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(OO, yO)
            }), 0));
            const EO = OO.shift();
            if (EO) try {
              EO()
            } catch (OO) {
              Nn.error("Error initializing extension:", OO)
            }
          }
          const EO = Math.round(performance.now() - yO);
          this.register_for_session({
            [Jy]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [py]: EO
          }), this.config.__preview_deferred_init_extensions && Nn.info(`PostHog extensions initialized (${EO}ms)`)
        }
        _onRemoteConfig(OO) {
          if (!My || !My.body) return Nn.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(OO)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = OO), this._lastRemoteConfig = OO, this.compression = void 0, OO.ok) {
            var yO;
            const EO = OO.config;
            EO.supportedCompression && !this.config.disable_compression && (this.compression = VE(EO.supportedCompression, cH.GZipJS) ? cH.GZipJS : VE(EO.supportedCompression, cH.Base64) ? cH.Base64 : void 0), (null === (yO = EO.analytics) || void 0 === yO ? void 0 : yO.endpoint) && (this.analyticsDefaultEndpoint = EO.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : Xy
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", OO), this._extensions.forEach((yO => {
            var EO;
            return null === (EO = yO.onRemoteConfig) || void 0 === EO ? void 0 : EO.call(yO, OO)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (OO) {
            Nn.critical("`loaded` function failed", OO)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == OE ? void 0 : OE.hostname)) {
            const OO = OE.hostname,
              yO = this.config.internal_or_test_user_hostname;
            ("string" == typeof yO ? OO === yO : yO.test(OO)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new XH(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var OO;
          this.is_capturing() && this.config.request_batching && (null === (OO = this._requestQueue) || void 0 === OO || OO.enable())
        }
        _dom_loaded() {
          this.is_capturing() && Yn(this.__request_queue, (OO => this._send_retriable_request(OO))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var OO, yO, EO, kO, LO, zO;
          this._isPageUnloading = !0, null === (OO = this.surveys) || void 0 === OO || null === (yO = OO.handlePageUnload) || void 0 === yO || yO.call(OO), null === (EO = this.metrics) || void 0 === EO || EO.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(Py), null === (kO = this.logs) || void 0 === kO || kO.flushLogs("sendBeacon"), null === (LO = this._requestQueue) || void 0 === LO || LO.unload(), null === (zO = this._retryQueue) || void 0 === zO || zO.unload()) : this._shouldCapturePageleave() && this.capture(Py, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(OO) {
          XQ(this, OO)
        }
        _send_retriable_request(OO, yO) {
          this._retryQueue ? this._retryQueue.retriableRequest(OO, yO) : this._send_request(yO ? RL(RL({}, OO), {}, {
            transport: yO
          }) : OO)
        }
        _execute_array(OO) {
          mh++;
          try {
            let yO;
            const EO = [],
              kO = [],
              LO = [];
            Yn(OO, (OO => {
              if (OO)
                if (yO = OO[0], RE(yO)) LO.push(OO);
                else if (KE(OO)) try {
                OO.call(this)
              } catch (yO) {
                Nn.error("Error executing queued PostHog call", OO, yO)
              } else RE(OO) && "alias" === yO ? EO.push(OO) : RE(OO) && -1 !== yO.indexOf("capture") && KE(this[yO]) ? LO.push(OO) : kO.push(OO)
            }));
            const zO = function(OO, yO) {
              Yn(OO, (function(OO) {
                try {
                  if (RE(OO[0])) {
                    let EO = yO;
                    Xn(OO, (function(OO) {
                      EO = EO[OO[0]].apply(EO, OO.slice(1))
                    }))
                  } else yO[OO[0]].apply(yO, OO.slice(1))
                } catch (yO) {
                  Nn.error("Error executing queued PostHog call", OO, yO)
                }
              }))
            };
            zO(EO, this), zO(kO, this), zO(LO, this)
          } finally {
            mh--
          }
        }
        push(yO) {
          if (mh > 0 && RE(yO) && GE(yO[0])) {
            const EO = OO.prototype[yO[0]];
            KE(EO) && EO.apply(this, yO.slice(1))
          } else this._execute_array([yO])
        }
        get _facebookClickIdChannel() {
          return {
            property: pO,
            persistenceKey: mO,
            cookieName: "_fbc",
            pattern: Nh,
            register: (OO, yO) => {
              var EO;
              return null === (EO = this.persistence) || void 0 === EO ? void 0 : EO.register({
                [mO]: {
                  value: OO,
                  delivered: yO
                }
              })
            },
            unregister: () => {
              var OO;
              return null === (OO = this.persistence) || void 0 === OO ? void 0 : OO.unregister(mO)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: jO,
            persistenceKey: sO,
            cookieName: "_fbp",
            pattern: Ih,
            register: (OO, yO) => {
              var EO;
              return null === (EO = this.persistence) || void 0 === EO ? void 0 : EO.register({
                [sO]: {
                  value: OO,
                  delivered: yO
                }
              })
            },
            unregister: () => {
              var OO;
              return null === (OO = this.persistence) || void 0 === OO ? void 0 : OO.unregister(sO)
            }
          }
        }
        _getPersistedMetaIdentifier(OO) {
          var yO;
          const EO = null === (yO = this.persistence) || void 0 === yO ? void 0 : yO.get_property(OO.persistenceKey);
          return GE(EO) && OO.pattern.test(EO) ? {
            value: EO,
            delivered: !1
          } : cE(EO) && GE(EO.value) && OO.pattern.test(EO.value) ? {
            value: EO.value,
            delivered: !0 === EO.delivered
          } : void 0
        }
        _storeMetaIdentifier(OO, yO, EO) {
          return yO === (null == EO ? void 0 : EO.value) ? {
            value: yO,
            pending: !EO.delivered
          } : (OO.register(yO, !1), {
            value: yO,
            pending: !0
          })
        }
        _readMetaCookie(OO) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const yO = Od(OO.cookieName);
          return GE(yO) && OO.pattern.test(yO) ? yO : void 0
        }
        _updateFacebookClickId(OO, yO, EO, kO) {
          if (!this.persistence) return;
          const LO = this._facebookClickIdChannel;
          this.persistence.refreshKey(LO.persistenceKey);
          const zO = this._getPersistedMetaIdentifier(LO);
          if (kO) return void LO.unregister();
          if (EO) return GE(yO) && Nh.test(yO) ? this._storeMetaIdentifier(LO, yO, zO) : void LO.unregister();
          const nO = GE(OO) && xh.test(OO) ? OO : void 0,
            dO = this._readMetaCookie(LO);
          return dO && ((OO, yO, EO) => {
            const kO = OO.split(".");
            if (yO) return kO[3] === yO;
            if (!EO) return !0;
            const LO = EO.value.split(".");
            return kO[3] === LO[3] || Number(kO[2]) > Number(LO[2])
          })(dO, nO, zO) ? this._storeMetaIdentifier(LO, dO, zO) : nO ? (null == zO ? void 0 : zO.value.split(".")[3]) === nO ? {
            value: zO.value,
            pending: !zO.delivered
          } : this._storeMetaIdentifier(LO, `fb.1.${Date.now()}.${nO}`, zO) : zO ? {
            value: zO.value,
            pending: !zO.delivered
          } : void 0
        }
        _updateFacebookBrowserId(OO, yO, EO) {
          if (!this.persistence) return;
          const kO = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(kO.persistenceKey);
          const LO = this._getPersistedMetaIdentifier(kO);
          if (EO) return void kO.unregister();
          if (yO) return GE(OO) && Ih.test(OO) ? this._storeMetaIdentifier(kO, OO, LO) : void kO.unregister();
          const zO = this._readMetaCookie(kO);
          return zO ? this._storeMetaIdentifier(kO, zO, LO) : LO ? {
            value: LO.value,
            pending: !LO.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(OO, yO) {
          if (!this.persistence) return;
          this.persistence.refreshKey(OO.persistenceKey);
          const EO = this._getPersistedMetaIdentifier(OO);
          (null == EO ? void 0 : EO.value) !== yO || EO.delivered || OO.register(yO, !0)
        }
        capture(OO, yO, EO) {
          var kO, LO;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void Nn.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (fE(OO) || !GE(OO)) return void Nn.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === OO && this._inCookielessMode()) return;
          const zO = !this.config.opt_out_useragent_filter && this._is_bot();
          if (zO && !this.config.__preview_capture_bot_pageviews) return;
          const nO = (null == EO ? void 0 : EO.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == nO ? void 0 : nO.isRateLimited) return void Nn.critical("This capture call is ignored due to client rate limiting.");
          let dO;
          (null == yO ? void 0 : yO.$current_url) && !GE(null == yO ? void 0 : yO.$current_url) && (Nn.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == yO || delete yO.$current_url), "$exception" !== OO || (null == EO ? void 0 : EO._originatedFromCaptureException) || Nn.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (dO = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const BO = new Date,
            HO = (null == EO ? void 0 : EO.timestamp) || BO,
            QO = HL(null == EO ? void 0 : EO.uuid, nd);
          let hO = {
            uuid: QO,
            event: OO,
            properties: this.calculateEventProperties(OO, yO || {}, HO, QO)
          };
          "$pageview" === OO && this.config.__preview_capture_bot_pageviews && zO && (hO.event = "$bot_pageview", hO.properties.$browser_type = "bot"), nO && (hO.properties.$lib_rate_limit_remaining_tokens = nO.remainingTokens);
          const VO = "$feature_flag_called" === OO && !1 === hO.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == EO ? void 0 : EO.$set) && !VO && (hO.$set = null == EO ? void 0 : EO.$set);
          const tO = cE(null == yO ? void 0 : yO.$set) ? yO.$set : void 0,
            gO = RE(null == yO ? void 0 : yO.$unset) ? yO.$unset : [],
            wO = (null == EO ? void 0 : EO.$unset) || [],
            bO = OO => {
              var yO;
              const kO = !!(null == EO ? void 0 : EO.$set) && OO in EO.$set;
              return {
                hasProvided: kO || !!tO && OO in tO,
                provided: kO ? null == EO || null === (yO = EO.$set) || void 0 === yO ? void 0 : yO[OO] : null == tO ? void 0 : tO[OO],
                unset: -1 !== gO.indexOf(OO) || -1 !== wO.indexOf(OO)
              }
            },
            DO = bO(pO),
            UO = bO(jO),
            RO = [{
              channel: this._facebookClickIdChannel,
              hasProvided: DO.hasProvided,
              update: this._updateFacebookClickId(null == dO ? void 0 : dO.fbclid, DO.provided, DO.hasProvided, DO.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: UO.hasProvided,
              update: this._updateFacebookBrowserId(UO.provided, UO.hasProvided, UO.unset)
            }];
          for (const {
              channel: pO,
              hasProvided: jO,
              update: sO
            }
            of RO) sO && !0 === hO.properties.$process_person_profile && sO.pending && !jO && !VO && (hO.$set = RL({
            [pO.property]: sO.value
          }, hO.$set));
          const KO = null == EO ? void 0 : EO.$unset;
          KO && (hO.$unset = KO);
          const cO = VO ? void 0 : this._calculate_set_once_properties(null == EO ? void 0 : EO.$set_once, OO !== Wy, OO === ry);
          if (cO && (hO.$set_once = cO), (null == EO ? void 0 : EO._noTruncate) || (FO = this.config.properties_string_max_length, hO = function(OO, yO) {
              const EO = new Set;
              return function OO(kO, LO) {
                if (kO !== Object(kO)) return yO ? yO(kO) : kO;
                if (EO.has(kO)) return;
                let zO;
                if (EO.add(kO), RE(kO)) zO = [], Yn(kO, (yO => {
                  zO.push(OO(yO))
                }));
                else {
                  const yO = {};
                  Xn(TE(kO) ? Wn(kO) : kO, ((kO, LO) => {
                    EO.has(kO) || (yO[LO] = OO(kO, LO))
                  })), zO = yO
                }
                return zO
              }(OO)
            }(hO, (OO => GE(OO) ? OO.slice(0, FO) : OO))), hO.timestamp = HO, fE(null == EO ? void 0 : EO.timestamp) || (hO.properties.$event_time_override_provided = !0, hO.properties.$event_time_override_system_time = BO), VO && (hO.properties = function(OO) {
              let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const EO = {},
                kO = yO => {
                  void 0 !== OO[yO] && (EO[yO] = OO[yO])
                };
              return bz.forEach(kO), yO.forEach(kO), EO
            }(hO.properties, Yh)), OO === pH || OO === mH) {
            const EO = null == yO ? void 0 : yO[jH],
              kO = null == yO ? void 0 : yO[sH];
            bh({
              id: EO,
              current_iteration: kO
            }), hO.$set = RL(RL({}, hO.$set), {}, {
              [kh({
                id: EO,
                current_iteration: kO
              }, OO === mH ? "responded" : "dismissed")]: !0
            })
          } else OO === JH && (hO.$set = RL(RL({}, hO.$set), {}, {
            [oH]: (new Date).toISOString()
          }));
          var FO;
          if (OO === uH) {
            const OO = null == yO ? void 0 : yO[xH];
            OO && (hO.$set = RL(RL({}, hO.$set), {}, {
              [`${qH}/${OO}`]: (new Date).toISOString()
            }))
          }
          const fO = RL(RL({}, hO.properties.$set), hO.$set);
          if (FE(fO) || this.setPersonPropertiesForFlags(fO), !JE(this.config.before_send)) {
            const OO = this._runBeforeSend(hO);
            if (!OO) return;
            hO = OO, hO.uuid = HL(hO.uuid, nd)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && qh(OO) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const GO = RO.filter((OO => {
            let {
              channel: yO,
              update: EO
            } = OO;
            var kO, LO, zO;
            const nO = null !== (kO = null === (LO = hO.$set) || void 0 === LO ? void 0 : LO[yO.property]) && void 0 !== kO ? kO : cE(null === (zO = hO.properties) || void 0 === zO ? void 0 : zO.$set) ? hO.properties.$set[yO.property] : void 0;
            return (null == EO ? void 0 : EO.pending) && nO === EO.value
          }));
          this._internalEventEmitter.emit("eventCaptured", hO);
          const ZO = null !== (kO = null == EO ? void 0 : EO._url) && void 0 !== kO ? kO : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            vO = "recordings" === (null == EO ? void 0 : EO._batchKey) || /\/s\/(?:\?|$)/.test(ZO),
            JO = RL(RL(RL({
              method: "POST",
              url: ZO,
              data: hO,
              compression: "best-available",
              preferSyncCompression: null == EO ? void 0 : EO.send_instantly,
              timestampMode: vO ? "body" : "capture-body",
              batchKey: null == EO ? void 0 : EO._batchKey
            }, vO && (null === (LO = hO.properties) || void 0 === LO ? void 0 : LO.$session_id) ? {
              batchGroup: hO.properties.$session_id + (hO.properties.$window_id ? `-${hO.properties.$window_id}` : "")
            } : {}), (null == EO ? void 0 : EO.transport) ? {
              transport: EO.transport
            } : {}), GO.length ? {
              fireCallbackOnDrop: !0,
              callback: OO => {
                if (OO.statusCode >= 200 && 300 > OO.statusCode)
                  for (const {
                      channel: yO,
                      update: EO
                    }
                    of GO) this._markMetaIdentifierDelivered(yO, EO.value)
              }
            } : {});
          if (!this.config.request_batching || EO && !(null == EO ? void 0 : EO._batchKey) || (null == EO ? void 0 : EO.send_instantly)) {
            var mO;
            let OO;
            !JO.transport && !JO.callback && FE(null !== (mO = this.config.request_headers) && void 0 !== mO ? mO : {}) && this._isPageUnloading && (OO = "sendBeacon"), this._send_retriable_request(JO, OO)
          } else this._requestQueue.enqueue(JO);
          return hO
        }
        _addCaptureHook(OO) {
          return this.on("eventCaptured", (yO => OO(yO.event, yO)))
        }
        getExtension(OO) {
          var yO;
          return null === (yO = this._browserClientAdapter) || void 0 === yO ? void 0 : yO.getExtension(OO)
        }
        _getBrowserClientAdapter() {
          var OO;
          return null !== (OO = this._browserClientAdapter) && void 0 !== OO ? OO : this._browserClientAdapter = new Jh(this)
        }
        _registerExtensionEventProperties(OO) {
          this._extensionEventPropertyProducers.push(OO);
          let yO = !0;
          return () => {
            if (!yO) return;
            yO = !1;
            const EO = this._extensionEventPropertyProducers.indexOf(OO); - 1 !== EO && this._extensionEventPropertyProducers.splice(EO, 1)
          }
        }
        _processCookieIdentityChange() {
          let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var yO, EO, kO;
          return !!(null === (yO = this.persistence) || void 0 === yO ? void 0 : yO.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (kO = this.sessionPersistence) || void 0 === kO || kO.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (EO = this.featureFlags) || void 0 === EO || EO.reset(), OO && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(OO, yO, EO, kO, zO) {
          if (EO = EO || new Date, !this.persistence || !this.sessionPersistence) return yO;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const nO = zO ? void 0 : this.persistence.remove_event_timer(OO);
          let dO = RL({}, yO);
          if (dO.token = this.config.token, dO.$config_defaults = this.config.defaults, this._inCookielessMode() && (dO[vy] = !0), "$snapshot" === OO) {
            const OO = RL(RL({}, this.persistence.properties()), this.sessionPersistence.properties());
            return dO.distinct_id = OO.distinct_id, (!GE(dO.distinct_id) && !pE(dO.distinct_id) || ZE(dO.distinct_id)) && Nn.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), dO
          }
          const BO = function(OO, yO, EO) {
            let kO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var zO, nO, dO, BO;
            if (!zE) return {};
            const HO = OO ? [...rB, ...yO || []] : [],
              [QO, hO] = ek(zE),
              [VO, tO] = function(OO) {
                for (let yO = 0; yL.length > yO; yO++) {
                  const [EO, kO, LO] = yL[yO], zO = OO.match(EO);
                  if (zO) {
                    const yO = LO && OO.match(LO) || zO;
                    return [kO, (null == yO ? void 0 : yO[1]) || ""]
                  }
                }
                return ["", ""]
              }(zE),
              gO = function() {
                const OO = "u" > typeof navigator ? navigator : void 0;
                return (null == OO ? void 0 : OO.brave) ? {
                  brave: !0
                } : {}
              }(),
              wO = {};
            fE(EO) || (wO.detectGoogleSearchApp = EO);
            const bO = {},
              DO = null === (zO = navigator) || void 0 === zO || null === (zO = zO.userAgentData) || void 0 === zO ? void 0 : zO.platform,
              UO = null === (nO = navigator) || void 0 === nO ? void 0 : nO.maxTouchPoints,
              RO = null == Ay || null === (dO = Ay.screen) || void 0 === dO ? void 0 : dO.width,
              KO = null == Ay || null === (BO = Ay.screen) || void 0 === BO ? void 0 : BO.height,
              cO = null == Ay ? void 0 : Ay.devicePixelRatio;
            fE(DO) || (bO.userAgentDataPlatform = DO), fE(UO) || (bO.maxTouchPoints = UO), fE(RO) || (bO.screenWidth = RO), fE(KO) || (bO.screenHeight = KO), fE(cO) || (bO.devicePixelRatio = cO);
            const FO = an(rn({
              $os: QO,
              $os_version: hO,
              $browser: Pk(zE, navigator.vendor, gO, wO),
              $webview_app: VO,
              $webview_app_version: tO,
              $device: Sk(zE),
              $device_type: Mk(zE, bO),
              $timezone: qB(),
              $timezone_offset: dH()
            }), {
              $current_url: CB(kO ? hL(null == OE ? void 0 : OE.href) : null == OE ? void 0 : OE.href, HO, AB),
              $host: null == OE ? void 0 : OE.host,
              $pathname: null == OE ? void 0 : OE.pathname,
              $raw_user_agent: zE.length > 1e3 ? zE.substring(0, 997) + "..." : zE,
              $browser_version: Wk(zE, navigator.vendor, gO, wO),
              $browser_language: yH(),
              $browser_language_prefix: EH(),
              $screen_height: null == Ay ? void 0 : Ay.screen.height,
              $screen_width: null == Ay ? void 0 : Ay.screen.width,
              $viewport_height: null == Ay ? void 0 : Ay.innerHeight,
              $viewport_width: null == Ay ? void 0 : Ay.innerWidth,
              $lib: LO.LIB_NAME,
              $lib_version: LO.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return LO.SDK_DIST_CHANNEL && (FO.$sdk_dist_channel = LO.SDK_DIST_CHANNEL), FO
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: OO,
              windowId: yO
            } = this.sessionManager.checkAndGetSessionAndWindowId(zO, EO.getTime(), !0);
            dO.$session_id = OO, dO.$window_id = yO
          }
          this.sessionPropsManager && an(dO, this.sessionPropsManager.getSessionProps());
          try {
            var HO;
            if (this.sessionRecording) {
              const yO = this.sessionRecording.sdkDebugProperties,
                EO = !this._replayDebugPropertiesPaused && qh(OO);
              for (const OO in yO)(EO || VE(Th, OO)) && (dO[OO] = yO[OO])
            }
            dO.$sdk_debug_retry_queue_size = null === (HO = this._retryQueue) || void 0 === HO ? void 0 : HO.length
          } catch (OO) {
            dO.$sdk_debug_error_capturing_properties = String(OO)
          }
          let QO;
          if (this.requestRouter.region === Qh && (dO.$lib_custom_api_host = this.config.api_host), QO = "$pageview" !== OO || zO ? "$pageleave" !== OO || zO ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(EO) : this.pageViewManager.doPageView(EO, kO), dO = an(dO, QO), "$pageview" === OO && My && (dO.title = My.title), !fE(nO)) {
            const OO = EO.getTime() - nO;
            dO.$duration = parseFloat((OO / 1e3).toFixed(3))
          }
          zE && this.config.opt_out_useragent_filter && (dO.$browser_type = this._is_bot() ? "bot" : "browser");
          const hO = this.persistence.properties(),
            VO = this.sessionPersistence.properties(),
            tO = dO.$groups,
            gO = hO.$groups;
          cE(tO) && !FE(tO) && (dO.$groups = RL(RL({}, cE(gO) ? gO : {}), tO)), Xn(["$referrer", "$referring_domain"], (OO => {
            OO in hO && delete VO[OO]
          }));
          const wO = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const LO of this._extensionEventPropertyProducers.slice()) try {
              an(wO, LO())
            } catch (OO) {
              Nn.error("Failed to produce browser extension event properties", OO)
            }
          dO = an({}, BO, hO, VO, RL(RL({}, wO), dO)), dO.$is_identified = this._isIdentified(), RE(this.config.property_denylist) ? Xn(this.config.property_denylist, (function(OO) {
            delete dO[OO]
          })) : Nn.error(lh + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const bO = this.config.sanitize_properties;
          bO && (Nn.error(ih), dO = bO(dO, OO));
          const DO = this._hasPersonProcessing();
          return dO.$process_person_profile = DO, DO && !zO && this._requirePersonProcessing("_calculate_event_properties"), dO
        }
        _calculate_set_once_properties(OO) {
          let yO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var kO;
          if (!this.persistence || !this._hasPersonProcessing()) return OO;
          if (this._personProcessingSetOncePropertiesSent && !EO) return OO;
          const LO = this.persistence.get_initial_props(),
            zO = null === (kO = this.sessionPropsManager) || void 0 === kO ? void 0 : kO.getSetOnceProps();
          let nO = an({}, LO, zO || {}, OO || {});
          const dO = this.config.sanitize_properties;
          return dO && (Nn.error(ih), nO = dO(nO, "$set_once")), yO && (this._personProcessingSetOncePropertiesSent = !0), FE(nO) ? void 0 : nO
        }
        register(OO, yO) {
          var EO;
          null === (EO = this.persistence) || void 0 === EO || EO.register(OO, yO)
        }
        register_once(OO, yO, EO) {
          var kO;
          null === (kO = this.persistence) || void 0 === kO || kO.register_once(OO, yO, EO)
        }
        register_for_session(OO) {
          var yO, EO;
          null === (yO = this.persistence) || void 0 === yO || yO.syncCookieProperties(), this._processCookieIdentityChange(), null === (EO = this.sessionPersistence) || void 0 === EO || EO.register(OO), Object.keys(OO).forEach((OO => this._sessionRegisteredPropKeys.add(OO))), this._persistSessionRegisteredPropKeys()
        }
        unregister(OO) {
          var yO;
          null === (yO = this.persistence) || void 0 === yO || yO.unregister(OO)
        }
        unregister_for_session(OO) {
          var yO;
          null === (yO = this.sessionPersistence) || void 0 === yO || yO.unregister(OO), this._sessionRegisteredPropKeys.delete(OO), this._persistSessionRegisteredPropKeys()
        }
        _register_single(OO, yO) {
          this.register({
            [OO]: yO
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((OO => {
            var yO;
            null === (yO = this.sessionPersistence) || void 0 === yO || yO.unregister(OO)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var OO;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (OO = this.sessionPersistence) || void 0 === OO ? void 0 : OO._disabled) || !Jd._is_supported()) return void Jd._remove(this._sessionRegisteredPropertiesStorageKey);
          const yO = [];
          this._sessionRegisteredPropKeys.forEach((OO => yO.push(OO))), yO.length > 0 ? Jd._set(this._sessionRegisteredPropertiesStorageKey, yO) : Jd._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(OO, yO) {
          var EO;
          return null === (EO = this.featureFlags) || void 0 === EO ? void 0 : EO.getFeatureFlag(OO, yO)
        }
        getFeatureFlagPayload(OO) {
          var yO;
          return null === (yO = this.featureFlags) || void 0 === yO ? void 0 : yO.getFeatureFlagPayload(OO)
        }
        getFeatureFlagResult(OO, yO) {
          var EO;
          return null === (EO = this.featureFlags) || void 0 === EO ? void 0 : EO.getFeatureFlagResult(OO, yO)
        }
        getAllFeatureFlags() {
          var OO, yO;
          return null !== (OO = null === (yO = this.featureFlags) || void 0 === yO ? void 0 : yO.getAllFeatureFlags()) && void 0 !== OO ? OO : []
        }
        isFeatureEnabled(OO, yO) {
          var EO, kO;
          return null !== (EO = null === (kO = this.featureFlags) || void 0 === kO ? void 0 : kO.isFeatureEnabled(OO, yO)) && void 0 !== EO ? EO : null == yO ? void 0 : yO.defaultValue
        }
        reloadFeatureFlags() {
          var OO;
          null === (OO = this.featureFlags) || void 0 === OO || OO.reloadFeatureFlags()
        }
        updateFlags(OO, yO, EO) {
          var kO;
          null === (kO = this.featureFlags) || void 0 === kO || kO.updateFlags(OO, yO, EO)
        }
        updateEarlyAccessFeatureEnrollment(OO, yO, EO) {
          var kO;
          null === (kO = this.featureFlags) || void 0 === kO || kO.updateEarlyAccessFeatureEnrollment(OO, yO, EO)
        }
        getEarlyAccessFeatures(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            EO = arguments.length > 2 ? arguments[2] : void 0;
          var kO;
          return null === (kO = this.featureFlags) || void 0 === kO ? void 0 : kO.getEarlyAccessFeatures(OO, yO, EO)
        }
        on(OO, yO) {
          return this._internalEventEmitter.on(OO, yO)
        }
        onFeatureFlags(OO) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(OO) : (OO([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(OO) {
          return this.surveys ? this.surveys.onSurveysLoaded(OO) : (OO([], {
            isLoaded: !1,
            error: oh
          }), () => {})
        }
        onSessionId(OO) {
          var yO, EO;
          return null !== (yO = null === (EO = this.sessionManager) || void 0 === EO ? void 0 : EO.onSessionId(OO)) && void 0 !== yO ? yO : () => {}
        }
        getSurveys(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(OO, yO) : OO([], {
            isLoaded: !1,
            error: oh
          })
        }
        getActiveMatchingSurveys(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(OO, yO) : OO([], {
            isLoaded: !1,
            error: oh
          })
        }
        onActiveMatchingSurveysChanged(OO) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(OO) : (OO([], {
            isLoaded: !1,
            error: oh
          }), () => {})
        }
        renderSurvey(OO, yO) {
          var EO;
          null === (EO = this.surveys) || void 0 === EO || EO.renderSurvey(OO, yO)
        }
        displaySurvey(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uh;
          var EO;
          null === (EO = this.surveys) || void 0 === EO || EO.displaySurvey(OO, yO)
        }
        cancelPendingSurvey(OO) {
          var yO;
          null === (yO = this.surveys) || void 0 === yO || yO.cancelPendingSurvey(OO)
        }
        canRenderSurvey(OO) {
          var yO, EO;
          return null !== (yO = null === (EO = this.surveys) || void 0 === EO ? void 0 : EO.canRenderSurvey(OO)) && void 0 !== yO ? yO : {
            visible: !1,
            disabledReason: oh
          }
        }
        canRenderSurveyAsync(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var EO, kO;
          return null !== (EO = null === (kO = this.surveys) || void 0 === kO ? void 0 : kO.canRenderSurveyAsync(OO, yO)) && void 0 !== EO ? EO : Promise.resolve({
            visible: !1,
            disabledReason: oh
          })
        }
        _validateIdentifyId(OO) {
          return !OO || ZE(OO) ? (Nn.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === OO ? (Nn.critical(`The string "${OO}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(OO.toLowerCase()) && !["undefined", "null"].includes(OO.toLowerCase()) || (Nn.critical(`The string "${OO}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(OO, yO, EO) {
          if (!this.__loaded || !this.persistence) return Nn.uninitializedWarning("posthog.identify");
          if (pE(OO) && (OO = OO.toString(), Nn.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(OO)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const kO = this.get_distinct_id(),
            LO = this.persistence.syncCookieProperties() && this.get_distinct_id() !== kO,
            zO = this._processCookieIdentityChange(!1),
            nO = this.persistence._beginCookieSyncSuppression();
          let dO = !1;
          try {
            const kO = this.get_distinct_id();
            this.register({
              $user_id: OO
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: kO
            }, ""), OO !== kO && OO !== this.get_property("__alias") && (this.unregister(vO), this.register({
              distinct_id: OO
            }));
            const nO = (this.persistence.get_property("$user_state") || "anonymous") === Iy,
              HO = OO !== kO,
              QO = !HO && nO;
            if (HO && nO) {
              var BO;
              const LO = this.config.reuseAnonymousId ? {
                distinct_id: OO
              } : {
                distinct_id: OO,
                $anon_distinct_id: kO
              };
              this.persistence.set_property(Uy, Yy), this.setPersonPropertiesForFlags({
                $set: yO || {},
                $set_once: EO || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", LO, {
                $set: yO || {},
                $set_once: EO || {}
              }) && (this._cachedPersonProperties = Hh(OO, yO, EO)), null === (BO = this.featureFlags) || void 0 === BO || BO.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : kO)
            } else if (QO) {
              this.persistence.set_property(Uy, Yy);
              const kO = yO || {},
                LO = EO || {};
              this.setPersonPropertiesForFlags({
                $set: kO,
                $set_once: LO
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: kO,
                $set_once: LO
              }) && (this._cachedPersonProperties = Hh(OO, yO, EO))
            } else(yO || EO) && this.setPersonProperties(yO, EO);
            HO || LO || zO ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(bO)) : QO && (yO || EO) && this.reloadFeatureFlags(), dO = !0
          } finally {
            nO && this.persistence._endCookieSyncSuppression(dO)
          }
        }
        setPersonProperties(OO, yO) {
          if (!OO && !yO) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const EO = Hh(this.get_distinct_id(), OO, yO);
          this._cachedPersonProperties !== EO ? (this.setPersonPropertiesForFlags({
            $set: OO || {},
            $set_once: yO || {}
          }, !0), this.capture("$set", {
            $set: OO || {},
            $set_once: yO || {}
          }) && (this._cachedPersonProperties = EO)) : Nn.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(OO) {
          var yO;
          const EO = (RE(OO) ? OO : [OO]).filter((OO => GE(OO) && OO.length > 0));
          0 !== EO.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (yO = this.featureFlags) || void 0 === yO || yO.unsetPersonPropertiesForFlags(EO, !0), this.capture("$set", {
            $unset: EO
          }), this._cachedPersonProperties = null)
        }
        group(OO, yO, EO) {
          var kO;
          if (!OO || !yO) return void Nn.error("posthog.group requires a group type and group key");
          null === (kO = this.persistence) || void 0 === kO || kO.syncCookieProperties(), this._processCookieIdentityChange();
          const LO = this.getGroups(),
            zO = LO[OO] !== yO;
          if (zO && this.resetGroupPropertiesForFlags(OO), this.register({
              $groups: RL(RL({}, LO), {}, {
                [OO]: yO
              })
            }), (zO || EO) && this._hasPersonProcessing()) {
            const kO = {
              $group_type: OO,
              $group_key: yO
            };
            EO && (kO.$group_set = EO), this.capture(Wy, kO)
          }
          EO && this.setGroupPropertiesForFlags({
            [OO]: EO
          }), zO && !EO && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(OO) {
          let yO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var EO;
          null === (EO = this.featureFlags) || void 0 === EO || EO.setPersonPropertiesForFlags(OO, yO)
        }
        resetPersonPropertiesForFlags() {
          let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var yO;
          null === (yO = this.featureFlags) || void 0 === yO || yO.resetPersonPropertiesForFlags(OO)
        }
        setGroupPropertiesForFlags(OO) {
          let yO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var EO;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (EO = this.featureFlags) || void 0 === EO || EO.setGroupPropertiesForFlags(OO, yO))
        }
        resetGroupPropertiesForFlags(OO) {
          var yO;
          null === (yO = this.featureFlags) || void 0 === yO || yO.resetGroupPropertiesForFlags(OO)
        }
        reset(OO) {
          const yO = jE(OO) ? OO : null == OO ? void 0 : OO.resetDeviceID,
            EO = jE(OO) || null == OO ? void 0 : OO.bootstrap;
          this._reset(yO, !1, EO)
        }
        _reset(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            EO = arguments.length > 2 ? arguments[2] : void 0;
          var kO, LO, zO, nO, dO, BO;
          if (Nn.info("reset"), !this.__loaded) return Nn.uninitializedWarning("posthog.reset");
          const HO = null == EO ? void 0 : EO.sessionID;
          this.config.bootstrap = EO || (null === (kO = this._originalUserConfig) || void 0 === kO ? void 0 : kO.bootstrap) || {}, null === (LO = this.featureFlags) || void 0 === LO || null === (zO = LO.updateConfig) || void 0 === zO || zO.call(LO, this.config, this._shouldDisableFlags());
          const QO = this.get_property(GO),
            hO = this.get_property(ZO),
            VO = this.get_property(aO);
          null === (nO = this.sessionRecording) || void 0 === nO || nO.flushBeforeIdentityReset();
          const tO = this.is_capturing();
          yO || this.consent.reset(), yO || !tO || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const gO = null === (dO = this.persistence) || void 0 === dO || null === (BO = dO._beginCookieSyncSuppression) || void 0 === BO ? void 0 : BO.call(dO),
            wO = this._isConsentTransition;
          this._isConsentTransition = wO || yO;
          let bO = !1;
          try {
            var DO, UO, RO, KO, cO, FO, fO, vO, JO, pO, mO, jO, sO;
            if (null === (DO = this.persistence) || void 0 === DO || DO.clear(), null === (UO = this.sessionPersistence) || void 0 === UO || UO.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), fE(VO) || null === (pO = this.persistence) || void 0 === pO || pO.register({
                $session_recording_remote_config: VO
              }), null === (RO = this.surveys) || void 0 === RO || RO.reset(), null === (KO = this.featureFlags) || void 0 === KO || KO.reset(), null === (cO = this.conversations) || void 0 === cO || cO.reset(), null === (FO = this.logs) || void 0 === FO || FO.reset(), null === (fO = this.metrics) || void 0 === fO || fO.reset(), null === (vO = this.persistence) || void 0 === vO || vO.set_property("$user_state", "anonymous"), null === (JO = this.sessionManager) || void 0 === JO || JO.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: Zy,
              $device_id: null
            }, "");
            else {
              const yO = this.config.get_device_id(nd());
              this.register_once({
                distinct_id: yO,
                $device_id: OO ? yO : QO
              }, ""), OO || fE(hO) || this.register({
                [ZO]: hO
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), EO && (EO.distinctID && !this._inCookielessMode() && (null === (sO = this.persistence) || void 0 === sO || sO.set_property("$user_state", EO.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: EO.distinctID
              })), null === (mO = this.featureFlags) || void 0 === mO || mO.initialize(), !JE(HO) && !(null === (jO = this.sessionManager) || void 0 === jO ? void 0 : jO.setBootstrapSessionId(HO, !0)))) {
              const OO = RL({}, EO);
              delete OO.sessionID, this.config.bootstrap = OO
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, bO = !0
          } finally {
            var oO, iO;
            this._isConsentTransition = wO, gO && (null === (oO = this.persistence) || void 0 === oO || null === (iO = oO._endCookieSyncSuppression) || void 0 === iO || iO.call(oO, bO))
          }
          this.reloadFeatureFlags()
        }
        shutdown(OO) {
          var yO = this;
          return XE((function*() {
            if (!yO.__loaded) return void Nn.uninitializedWarning("posthog.shutdown");
            yO._isShutdown = !0, clearTimeout(yO._extensionInitTimeout), yO._extensionInitTimeout = void 0;
            const OO = yO._featureFlagsReloadingUnsubscribe;
            yO._featureFlagsReloadingUnsubscribe = void 0;
            for (const EO of [() => {
                var OO;
                return null === (OO = yO.sessionRecording) || void 0 === OO ? void 0 : OO.dispose()
              }, () => {
                var OO;
                return null === (OO = yO.logs) || void 0 === OO ? void 0 : OO.flushLogs("sendBeacon")
              }, () => {
                var OO;
                return null === (OO = yO.metrics) || void 0 === OO ? void 0 : OO.flush("sendBeacon")
              }, () => {
                var OO;
                return null === (OO = yO.metrics) || void 0 === OO ? void 0 : OO.dispose()
              }, () => {
                var OO;
                return null === (OO = yO.logs) || void 0 === OO ? void 0 : OO.dispose()
              }, () => {
                var OO;
                return null === (OO = yO.surveys) || void 0 === OO ? void 0 : OO.dispose()
              }, () => {
                var OO;
                return null === (OO = yO.autocapture) || void 0 === OO ? void 0 : OO.dispose()
              }, () => null == OO ? void 0 : OO(), () => {
                var OO;
                return null === (OO = yO._requestQueue) || void 0 === OO ? void 0 : OO.unload()
              }, () => {
                var OO;
                return null === (OO = yO._retryQueue) || void 0 === OO ? void 0 : OO.unload()
              }, () => {
                var OO;
                return null === (OO = yO.featureFlags) || void 0 === OO ? void 0 : OO.destroy()
              }, () => {
                var OO;
                return null === (OO = yO.persistence) || void 0 === OO ? void 0 : OO.destroy()
              }, () => {
                var OO;
                return null === (OO = yO.sessionPersistence) || void 0 === OO ? void 0 : OO.destroy()
              }]) try {
              const OO = EO();
              OO && KE(OO.then) && OO.then(void 0, (OO => {
                Nn.error("Error during shutdown", OO)
              }))
            } catch (OO) {
              Nn.error("Error during shutdown", OO)
            }
          }))()
        }
        setIdentity(OO, yO) {
          var EO;
          delete this.config.identity_claims, this.config.identity_distinct_id = OO, this.config.identity_hash = yO, this.alias(OO), null === (EO = this.conversations) || void 0 === EO || EO._onIdentityChanged()
        }
        clearIdentity() {
          var OO;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (OO = this.conversations) || void 0 === OO || OO._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var OO, yO;
          return null !== (OO = null === (yO = this.sessionManager) || void 0 === yO ? void 0 : yO.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== OO ? OO : ""
        }
        get_session_replay_url(OO) {
          if (!this.sessionManager) return "";
          const {
            sessionId: yO,
            sessionStartTimestamp: EO
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let kO = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${yO}`);
          if ((null == OO ? void 0 : OO.withTimestamp) && EO) {
            var LO;
            const yO = null !== (LO = OO.timestampLookBack) && void 0 !== LO ? LO : 10;
            if (!EO) return kO;
            kO += `?t=${Math.max(Math.floor(((new Date).getTime()-EO)/1e3)-yO,0)}`
          }
          return kO
        }
        alias(OO, yO) {
          return OO === this.get_property("$people_distinct_id") ? (Nn.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (fE(yO) && (yO = this.get_distinct_id()), OO !== yO ? (this._register_single(vO, OO), this.capture("$create_alias", {
            alias: OO,
            distinct_id: yO
          })) : (Nn.warn("alias matches current distinct_id - skipping api call."), this.identify(OO), -1)) : void 0
        }
        set_config(OO) {
          const yO = RL({}, this.config);
          if (cE(OO)) {
            var EO, kO, LO, nO, dO, BO, HO, QO, hO, VO, tO, gO, wO, bO;
            an(this.config, rh(OO));
            const cO = this._is_persistence_disabled();
            if (this.persistence) {
              const OO = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var DO, UO;
              if (OO && this.sessionPersistence !== this.persistence && (null === (DO = this.sessionPersistence) || void 0 === DO || DO.remove(), null === (UO = this.sessionPersistence) || void 0 === UO || UO.destroy()), this.persistence.update_config(this.config, yO, cO), OO) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new KH(RL(RL({}, this.config), {}, {
                persistence: "sessionStorage"
              }), cO, !1);
              else {
                var RO;
                null === (RO = this.sessionPersistence) || void 0 === RO || RO.update_config(RL(RL({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), RL(RL({}, yO), {}, {
                  persistence: "sessionStorage"
                }), cO)
              }
            }
            const FO = this._checkLocalStorageForDebug(this.config.debug);
            var KO;
            jE(FO) && (this.config.debug = FO), jE(this.config.debug) && (this.config.debug ? (zO.DEBUG = !0, td._is_supported() && td._set("ph_debug", !0), Nn.info("set_config", {
              config: OO,
              oldConfig: yO,
              newConfig: RL({}, this.config)
            })) : (zO.DEBUG = !1, td._is_supported() && td._remove("ph_debug"))), null === (EO = this.featureFlags) || void 0 === EO || null === (kO = EO.updateConfig) || void 0 === kO || kO.call(EO, this.config, this._shouldDisableFlags()), null === (LO = this.exceptionObserver) || void 0 === LO || LO.onConfigChange(), null === (nO = this.exceptions) || void 0 === nO || nO.onConfigChange(), null === (dO = this.metrics) || void 0 === dO || dO.onConfigChange(), null === (BO = this.webMCP) || void 0 === BO || BO.startIfEnabled(), null === (HO = this.sessionRecording) || void 0 === HO || HO.startIfEnabledOrStop(), null === (QO = this.tracingHeaders) || void 0 === QO || QO.startIfEnabledOrStop(), null === (hO = this.autocapture) || void 0 === hO || hO.startIfEnabled(), null === (VO = this.heatmaps) || void 0 === VO || VO.startIfEnabled(), ("capture_pageview" in OO || "disable_capture_url_hashes" in OO) && (null === (KO = this.historyAutocapture) || void 0 === KO || KO.startIfEnabledOrStop()), null === (tO = this.exceptionObserver) || void 0 === tO || tO.startIfEnabledOrStop(), null === (gO = this.deadClicksAutocapture) || void 0 === gO || gO.startIfEnabledOrStop(), null === (wO = this.surveys) || void 0 === wO || wO.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (bO = this.externalIntegrations) || void 0 === bO || bO.startIfEnabledOrStop(), !yO.segment && this.config.segment && this.persistence && pB(this, jh, !1)
          }
        }
        _overrideSDKInfo(OO, yO) {
          zO.LIB_NAME = OO, zO.LIB_VERSION = yO
        }
        startSessionRecording(OO) {
          const yO = !0 === OO,
            EO = {
              sampling: yO || !!(null == OO ? void 0 : OO.sampling),
              linked_flag: yO || !!(null == OO ? void 0 : OO.linked_flag),
              url_trigger: yO || !!(null == OO ? void 0 : OO.url_trigger),
              event_trigger: yO || !!(null == OO ? void 0 : OO.event_trigger)
            };
          var kO, LO, zO, nO, dO;
          Object.values(EO).some(Boolean) && (null === (kO = this.sessionManager) || void 0 === kO || kO.checkAndGetSessionAndWindowId(), EO.sampling && (null === (LO = this.sessionRecording) || void 0 === LO || LO.overrideSampling()), EO.linked_flag && (null === (zO = this.sessionRecording) || void 0 === zO || zO.overrideLinkedFlag()), EO.url_trigger && (null === (nO = this.sessionRecording) || void 0 === nO || nO.overrideTrigger("url")), EO.event_trigger && (null === (dO = this.sessionRecording) || void 0 === dO || dO.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var OO;
          return !!(null === (OO = this.sessionRecording) || void 0 === OO ? void 0 : OO.started)
        }
        captureException(OO, yO) {
          try {
            if (!this.exceptions) return;
            const EO = this.exceptions.buildProperties(OO, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(RL(RL({}, EO), yO))
          } catch (OO) {
            return
          }
        }
        addExceptionStep(OO, yO) {
          var EO;
          null === (EO = this.exceptions) || void 0 === EO || EO.addExceptionStep(OO, yO)
        }
        captureLog(OO) {
          var yO;
          null === (yO = this.logs) || void 0 === yO || yO.captureLog(OO)
        }
        get logger() {
          var yO, EO;
          return null !== (yO = null === (EO = this.logs) || void 0 === EO ? void 0 : EO.logger) && void 0 !== yO ? yO : OO._noopLogger
        }
        startExceptionAutocapture(OO) {
          this.set_config({
            capture_exceptions: null == OO || OO
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(OO) {
          var yO, EO;
          return null !== (yO = null === (EO = this.toolbar) || void 0 === EO ? void 0 : EO.loadToolbar(OO)) && void 0 !== yO && yO
        }
        get_property(OO) {
          var yO;
          return null === (yO = this.persistence) || void 0 === yO ? void 0 : yO.props[OO]
        }
        getSessionProperty(OO) {
          var yO;
          return null === (yO = this.sessionPersistence) || void 0 === yO ? void 0 : yO.props[OO]
        }
        toString() {
          var OO;
          let yO = null !== (OO = this.config.name) && void 0 !== OO ? OO : Xh;
          return yO !== Xh && (yO = "posthog." + yO), yO
        }
        _isIdentified() {
          var OO, yO;
          return "identified" === (null === (OO = this.persistence) || void 0 === OO ? void 0 : OO.get_property("$user_state")) || "identified" === (null === (yO = this.sessionPersistence) || void 0 === yO ? void 0 : yO.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var OO, yO;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && FE(this.getGroups()) && !(null === (OO = this.persistence) || void 0 === OO || null === (OO = OO.props) || void 0 === OO ? void 0 : OO.__alias) && !(null === (yO = this.persistence) || void 0 === yO || null === (yO = yO.props) || void 0 === yO ? void 0 : yO.$epp))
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
        _requirePersonProcessing(OO) {
          return "never" === this.config.person_profiles ? (Nn.error(OO + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(Gy, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const OO = this.consent.isOptedOut();
          return this.config.disable_persistence || OO && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var OO, yO;
          const EO = this._is_persistence_disabled();
          var kO, LO, zO;
          return this.is_capturing() || null === (kO = this.logs) || void 0 === kO || kO._onOptOut(), (null === (OO = this.persistence) || void 0 === OO ? void 0 : OO._disabled) !== EO && (null === (LO = this.persistence) || void 0 === LO || LO.set_disabled(EO)), (null === (yO = this.sessionPersistence) || void 0 === yO ? void 0 : yO._disabled) !== EO && (null === (zO = this.sessionPersistence) || void 0 === zO || zO.set_disabled(EO)), this._persistSessionRegisteredPropKeys(), EO
        }
        opt_in_capturing(yO) {
          var EO;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var kO, LO, zO, nO, dO, BO;
              null === (kO = this.sessionRecording) || void 0 === kO || kO.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (LO = this.sessionManager) || void 0 === LO || LO.destroy(), null === (zO = this.pageViewManager) || void 0 === zO || zO.destroy(), this.sessionManager = new Oh(this), this.pageViewManager = new oB(this), this.persistence && (this.sessionPropsManager = new AQ(this, this.sessionManager, this.persistence));
              const yO = null !== (nO = null === (dO = this.config.__extensionClasses) || void 0 === dO ? void 0 : dO.sessionRecording) && void 0 !== nO ? nO : null === (BO = OO.__defaultExtensionClasses) || void 0 === BO ? void 0 : BO.sessionRecording;
              var HO, QO;
              yO && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new yO(this)), this._lastRemoteConfig && (null === (HO = this.sessionRecording) || void 0 === HO || null === (QO = HO.onRemoteConfig) || void 0 === QO || QO.call(HO, this._lastRemoteConfig)))
            }
            var hO, VO;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (EO = this.sessionRecording) || void 0 === EO || EO.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (hO = this.surveys) || void 0 === hO || hO.loadIfEnabled()), (fE(null == yO ? void 0 : yO.captureEventName) || (null == yO ? void 0 : yO.captureEventName)) && this.capture(null !== (VO = null == yO ? void 0 : yO.captureEventName) && void 0 !== VO ? VO : "$opt_in", null == yO ? void 0 : yO.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else Nn.warn(sh)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : Nn.warn(sh)
        }
        _enterCookielessMode() {
          var OO, yO;
          const EO = this.sessionRecording;
          null == EO || EO.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: Zy,
            $device_id: null
          }), this._removeExtension(EO), this.sessionRecording = void 0, null === (OO = this.sessionManager) || void 0 === OO || OO.destroy(), null === (yO = this.pageViewManager) || void 0 === yO || yO.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const OO = this.consent.consent;
          return 1 === OO ? "granted" : 0 === OO ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return Sy ? yh(Sy, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          My && ("visible" === My.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(Cy, {
            title: My.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (My.removeEventListener(cO, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), Sn(My, cO, this._visibilityStateListener)))
        }
        debug(OO) {
          !1 === OO ? (null == Ay || Ay.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == Ay || Ay.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const OO = this._originalUserConfig || {};
          return "advanced_disable_flags" in OO ? !!OO.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (Nn.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(OO, yO, EO, kO, LO) {
            const zO = yO in OO && !JE(OO[yO]),
              nO = EO in OO && !JE(OO[EO]);
            return zO ? OO[yO] : !!nO && (LO && LO.warn(`Config field '${EO}' is deprecated. Please use '${yO}' instead. The old field will be removed in a future major version.`), OO[EO])
          }(OO, "advanced_disable_flags", "advanced_disable_decide", 0, Nn)
        }
        _runBeforeSend(OO) {
          var yO;
          if (JE(this.config.before_send)) return OO;
          const EO = Object.keys(null !== (yO = OO.properties) && void 0 !== yO ? yO : {}).filter(oE),
            kO = RE(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let LO = OO;
          for (const zO of kO) try {
            if (LO = zO(LO), JE(LO)) {
              const yO = `Event '${OO.event}' was rejected in beforeSend function`;
              return sE(OO.event) ? Nn.warn(`${yO}. This can cause unexpected behavior.`) : Nn.info(yO), null
            }
            LO.properties && !FE(LO.properties) || Nn.warn(`Event '${OO.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (yO) {
            return Nn.error(`Error in beforeSend function for event '${OO.event}':`, yO), null
          }
          for (const zO of EO)
            if (LO.properties && JE(LO.properties[zO])) return Nn.warn(`Event '${OO.event}' had its '${zO}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return LO
        }
        getPageViewId() {
          var OO;
          return null === (OO = this.pageViewManager._currentPageview) || void 0 === OO ? void 0 : OO.pageViewId
        }
        captureTraceFeedback(OO, yO) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(OO),
            $ai_feedback_text: yO
          })
        }
        captureTraceMetric(OO, yO, EO) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(OO),
            $ai_metric_name: yO,
            $ai_metric_value: String(EO)
          })
        }
        _checkLocalStorageForDebug(OO) {
          const yO = jE(OO) && !OO,
            EO = td._is_supported() && "true" === td._get("ph_debug");
          return !yO && (!!EO || OO)
        }
      };
    Ah.__defaultExtensionClasses = {}, Ah._noopLogger = (() => {
        const OO = () => {};
        return {
          trace: OO,
          debug: OO,
          info: OO,
          warn: OO,
          error: OO,
          fatal: OO
        }
      })(),
      function(OO, yO) {
        for (let EO = 0; yO.length > EO; EO++) OO.prototype[yO[EO]] = Pn(OO.prototype[yO[EO]])
      }(Ah, ["identify"]);
    var eh = class {
      constructor(OO) {
        this.disabled = !1 === OO;
        const yO = cE(OO) ? OO : {};
        this.thresholdPx = yO.threshold_px || 30, this.timeoutMs = yO.timeout_ms || 1e3, this.clickCount = yO.click_count || 3, this.clicks = []
      }
      isRageClick(OO, yO, EO) {
        if (this.disabled) return !1;
        const kO = this.clicks[this.clicks.length - 1];
        if (kO && Math.abs(OO - kO.x) + Math.abs(yO - kO.y) < this.thresholdPx && this.timeoutMs > EO - kO.timestamp) {
          if (this.clicks.push({
              x: OO,
              y: yO,
              timestamp: EO
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: OO,
          y: yO,
          timestamp: EO
        }];
        return !1
      }
    };
    const Sh = "$copy_autocapture",
      Mh = In("[AutoCapture]");

    function OV(OO, yO) {
      return yO.length > OO ? yO.slice(0, OO) + "..." : yO
    }

    function yV(OO) {
      if (OO.previousElementSibling) return OO.previousElementSibling;
      let yO = OO;
      do {
        yO = yO.previousSibling
      } while (yO && !sd(yO));
      return yO
    }
    var EV = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(OO) {
          var yO;
          if (!HB(OO)) return !0;
          const EO = null !== (yO = this._refreshConfig().css_selector_ignorelist) && void 0 !== yO ? yO : Wd,
            kO = new Set;
          let LO = OO;
          for (; LO;) {
            if (kO.size >= 1e3 || kO.has(LO)) return !0;
            kO.add(LO);
            const OO = LO,
              yO = xd(OO);
            if (VE(yO, "ph-no-capture") || VE(yO, "ph-sensitive") || QB(OO) || EO.some((yO => Cd(OO, yO)))) return !0;
            const zO = LO.parentNode;
            LO = Td(zO) ? zO.host : zO && sd(zO) ? zO : null
          }
          return !1
        }
        _trackPointer(OO) {
          if (!this.isEnabled || "pointercancel" === OO.type) return void this._clearPointer();
          if ("pointerdown" === OO.type) {
            this._clearPointer();
            const EO = Yd(OO);
            var yO;
            return void(OO.isPrimary && 0 === OO.button && !OO.ctrlKey && EO && sd(EO) && (this._pointerDown = {
              target: EO,
              excluded: this._isExcludedPointerTarget(EO),
              id: OO.pointerId,
              x: OO.clientX,
              y: OO.clientY,
              released: !1,
              distinctId: null === (yO = this._client) || void 0 === yO ? void 0 : yO.distinctId
            }))
          }
          const EO = this._pointerDown;
          EO && (OO.pointerId !== EO.id || Math.abs(OO.clientX - EO.x) > 5 || Math.abs(OO.clientY - EO.y) > 5 ? this._clearPointer() : "pointerup" === OO.type && (EO.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(OO) {
          var yO;
          const EO = this._pointerDown;
          this._clearPointer();
          const kO = Yd(OO);
          if ((null == EO ? void 0 : EO.released) && EO.target.isConnected && EO.distinctId === (null === (yO = this._client) || void 0 === yO ? void 0 : yO.distinctId) && OO.pointerId === EO.id && (OO.detail > 0 || "touch" === OO.pointerType || "pen" === OO.pointerType) && 0 === OO.button && 5 >= Math.abs(OO.clientX - EO.x) && 5 >= Math.abs(OO.clientY - EO.y) && kO && (od(kO, "html") || od(kO, "body"))) {
            var LO;
            if (EO.excluded) return null;
            const OO = null !== (LO = this._refreshConfig().css_selector_ignorelist) && void 0 !== LO ? LO : Wd;
            return [kO, null == My ? void 0 : My.documentElement, null == My ? void 0 : My.body].some((yO => {
              if (!yO) return !1;
              const EO = xd(yO);
              return VE(EO, "ph-no-capture") || VE(EO, "ph-sensitive") || !HB(yO) || QB(yO) || OO.some((OO => Cd(yO, OO)))
            })) ? null : EO.target
          }
        }
        constructor(OO) {
          this._configSource = OO, this.name = Fh, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new eh(this._config.rageclick), this._elementSelectors = null
        }
        setup(OO) {
          this._compileUrlPatterns(), this._client = OO;
          const yO = OO.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? yO.dispose() : (this._remoteConfigSubscription = yO, this.startIfEnabled())
        }
        dispose() {
          var OO;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (OO = this._remoteConfigSubscription) || void 0 === OO || OO.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var OO, yO;
          return this._refreshConfig(), this._config.url_allowlist = null === (OO = this._config.url_allowlist) || void 0 === OO ? void 0 : OO.map((OO => new RegExp(OO))), this._config.url_ignorelist = null === (yO = this._config.url_ignorelist) || void 0 === yO ? void 0 : yO.map((OO => new RegExp(OO))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void Mh.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!Ay || !My) return;
          const OO = this._domEventHandler = OO => {
            OO = OO || (null == Ay ? void 0 : Ay.event);
            try {
              if ("blur" === OO.type) return void this._clearPointer();
              if (0 === OO.type.indexOf("pointer")) return void this._trackPointer(OO);
              const yO = "click" === OO.type ? this._recoverClickTarget(OO) : void 0;
              if (vE(yO)) return;
              this._captureEvent(OO, "$autocapture", yO)
            } catch (OO) {
              Mh.error("Failed to capture event", OO)
            }
          };
          if (Sn(Ay, "blur", OO), Sn(My, "submit", OO, {
              capture: !0
            }), Sn(My, "change", OO, {
              capture: !0
            }), Sn(My, "click", OO, {
              capture: !0
            }), Xn(["pointerdown", "pointermove", "pointerup", "pointercancel"], (yO => {
              Sn(My, yO, OO, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const OO = this._copiedTextHandler = OO => {
              OO = OO || (null == Ay ? void 0 : Ay.event);
              try {
                this._captureEvent(OO, Sh)
              } catch (OO) {
                Mh.error("Failed to capture clipboard event", OO)
              }
            };
            Sn(My, "copy", OO, {
              capture: !0
            }), Sn(My, "cut", OO, {
              capture: !0
            }), Sn(My, "paste", OO, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == Ay || Ay.removeEventListener("blur", this._domEventHandler), Xn(["pointerdown", "pointermove", "pointerup", "pointercancel"], (OO => {
            null == My || My.removeEventListener(OO, this._domEventHandler, !0)
          })), null == My || My.removeEventListener("submit", this._domEventHandler, !0), null == My || My.removeEventListener("change", this._domEventHandler, !0), null == My || My.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == My || My.removeEventListener("copy", this._copiedTextHandler, !0), null == My || My.removeEventListener("cut", this._copiedTextHandler, !0), null == My || My.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(OO) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !OO.ok) return void this.startIfEnabled();
          const yO = OO.config;
          yO.elementsChainAsString && (this._elementsChainAsString = yO.elementsChainAsString);
          const EO = yO.autocapture_opt_out;
          var kO;
          jE(EO) && (null === (kO = this._client) || void 0 === kO || kO.kv.set("$autocapture_disabled_server_side", EO), this._isDisabledServerSide = EO), this.startIfEnabled()
        }
        setElementSelectors(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          OO.size ? this._elementSelectorsByOwner.set(yO, new Set(OO)) : this._elementSelectorsByOwner.delete(yO);
          const EO = new Set;
          this._elementSelectorsByOwner.forEach((OO => {
            OO.forEach((OO => EO.add(OO)))
          })), this._elementSelectors = EO
        }
        getElementSelectors(OO, yO) {
          var EO;
          const kO = [];
          return null === (EO = this._elementSelectors) || void 0 === EO || EO.forEach((EO => {
            const LO = null == My ? void 0 : My.querySelectorAll(EO);
            null == LO || LO.forEach((LO => {
              OO !== LO && yO !== LO || VE(kO, EO) || kO.push(EO)
            }))
          })), kO
        }
        get isEnabled() {
          var OO, yO;
          if (this._disposed) return !1;
          const EO = null === (OO = this._client) || void 0 === OO ? void 0 : OO.kv.get(iO),
            kO = this._isDisabledServerSide,
            LO = this._refreshConfig();
          if (!LO.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const zO = LO.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (vE(kO) && !jE(EO) && !zO) return !1;
          const nO = null !== (yO = this._isDisabledServerSide) && void 0 !== yO ? yO : !!EO;
          return !!LO.enabled && !nO
        }
        _captureEvent(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            EO = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let kO = EO || Yd(OO);
          ld(kO) && (kO = kO.parentNode || null);
          const LO = this._compileUrlPatterns();
          var zO;
          "$autocapture" === yO && "click" === OO.type && OO instanceof MouseEvent && LO.rageclick && (null === (zO = this.rageclicks) || void 0 === zO ? void 0 : zO.isRageClick(OO.clientX, OO.clientY, OO.timeStamp || (new Date).getTime())) && nB(kO, LO.rageclick) && this._captureEvent(OO, "$rageclick", EO);
          const nO = yO === Sh,
            dO = nO ? RL(RL({}, LO), {}, {
              dom_event_allowlist: void 0
            }) : LO;
          if (kO && function(OO, yO, EO, kO, LO, zO) {
              var nO;
              if (!Ay || dB(OO)) return !1;
              if ((null == EO ? void 0 : EO.url_allowlist) && !qd(EO.url_allowlist, zO)) return !1;
              if ((null == EO ? void 0 : EO.url_ignorelist) && qd(EO.url_ignorelist, zO)) return !1;
              if (null == EO ? void 0 : EO.dom_event_allowlist) {
                const OO = EO.dom_event_allowlist;
                if (OO && !OO.some((OO => yO.type === OO))) return !1
              }
              const {
                parentIsUsefulElement: dO,
                targetElementList: BO
              } = BB(OO, kO);
              if (! function(OO, yO) {
                  const EO = null == yO ? void 0 : yO.element_allowlist;
                  if (fE(EO)) return !0;
                  for (const kO of OO)
                    if (EO.some((OO => kO.tagName.toLowerCase() === OO))) return !0;
                  return !1
                }(BO, EO)) return !1;
              if (!Pd(BO, null == EO ? void 0 : EO.css_selector_allowlist)) return !1;
              if (Pd(BO, null !== (nO = null == EO ? void 0 : EO.css_selector_ignorelist) && void 0 !== nO ? nO : Wd)) return !1;
              try {
                const EO = Ay.getComputedStyle(OO);
                if (EO && "pointer" === EO.getPropertyValue("cursor") && "click" === yO.type) return !0
              } catch (OO) {}
              const HO = OO.tagName.toLowerCase();
              switch (HO) {
                case "html":
                  return !1;
                case "form":
                  return (LO || ["submit"]).indexOf(yO.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (LO || ["change", "click"]).indexOf(yO.type) >= 0;
                default:
                  return dO ? (LO || ["click"]).indexOf(yO.type) >= 0 : (LO || ["click"]).indexOf(yO.type) >= 0 && (Xd.indexOf(HO) > -1 || "true" === OO.getAttribute("contenteditable"))
              }
            }(kO, OO, dO, nO, nO ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: LO.getCurrentUrl
              }
            })) {
            var BO;
            const {
              props: EO,
              explicitNoCapture: zO,
              target: nO
            } = function(OO, yO) {
              let {
                e: EO,
                maskAllElementAttributes: kO,
                maskAllText: LO,
                elementAttributeIgnoreList: zO,
                elementsChainAsString: nO,
                disableCaptureUrlHashes: dO
              } = yO;
              var BO, HO;
              if (!sd(OO)) return {
                props: {}
              };
              const QO = [OO],
                hO = new Set([OO]);
              let VO = OO;
              for (; VO.parentNode && !od(VO, "body") && 1e3 > QO.length;)
                if (Td(VO.parentNode)) {
                  const OO = VO.parentNode.host;
                  if (hO.has(OO)) break;
                  hO.add(OO), QO.push(OO), VO = OO
                } else {
                  if (!sd(VO.parentNode)) break;
                  if (hO.has(VO.parentNode)) break;
                  hO.add(VO.parentNode), QO.push(VO.parentNode), VO = VO.parentNode
                } const tO = "click" === EO.type && "http://www.w3.org/2000/svg" === OO.namespaceURI ? QO.findIndex((OO => od(OO, "button") || od(OO, "a"))) : -1;
              tO > 0 && (LO = LO || QO.slice(0, tO + 1).some((OO => !HB(OO) || QB(OO))));
              const gO = [],
                wO = {};
              let bO, DO = !1,
                UO = !1;
              if (Xn(QO, (OO => {
                  const yO = HB(OO);
                  if (od(OO, "a") && !kO && !(null == zO ? void 0 : zO.includes("href"))) {
                    const EO = OO.getAttribute("href");
                    DO = !!(yO && EO && UB(EO)) && (dO ? hL(EO) : EO)
                  }
                  VE(xd(OO), "ph-no-capture") && (UO = !0), gO.push(function(OO, yO, EO, kO) {
                    let LO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const zO = OO.tagName.toLowerCase(),
                      nO = {
                        tag_name: zO
                      };
                    Xd.indexOf(zO) > -1 && !EO && (nO.$el_text = "a" === zO.toLowerCase() || "button" === zO.toLowerCase() ? OV(1024, RB(OO)) : OV(1024, Id(OO)));
                    const dO = xd(OO);
                    yO || (null == kO ? void 0 : kO.includes("class")) || 0 >= dO.length || (nO.classes = dO.filter((function(OO) {
                      return "" !== OO
                    }))), Xn(OO.attributes, (function(EO) {
                      var zO;
                      if ((!QB(OO) || -1 !== ["name", "id", "class", "aria-label"].indexOf(EO.name)) && !(null == kO ? void 0 : kO.includes(EO.name)) && !yO && UB(EO.value) && (!GE(zO = EO.name) || "_ngcontent" !== zO.substring(0, 10) && "_nghost" !== zO.substring(0, 7))) {
                        let OO = EO.value;
                        "class" === EO.name && (OO = ud(OO).join(" ")), nO["attr__" + EO.name] = OV(1024, "href" === EO.name && LO ? hL(OO) : OO)
                      }
                    }));
                    let BO = 1,
                      HO = 1,
                      QO = OO;
                    for (; QO = yV(QO);) BO++, QO.tagName === OO.tagName && HO++;
                    return nO.nth_child = BO, nO.nth_of_type = HO, nO
                  }(OO, kO, LO, zO, dO)), Xn(function(OO) {
                    if (!HB(OO)) return {};
                    const yO = {};
                    return Xn(OO.attributes, (function(OO) {
                      if (OO.name && 0 === OO.name.indexOf("data-ph-capture-attribute")) {
                        const EO = OO.name.replace("data-ph-capture-attribute-", ""),
                          kO = OO.value;
                        EO && kO && UB(kO) && (yO[EO] = kO)
                      }
                    })), yO
                  }(OO), ((OO, yO) => {
                    ({}).hasOwnProperty.call(wO, yO) || (wO[yO] = OO)
                  }))
                })), UO) return {
                props: {},
                explicitNoCapture: UO
              };
              if (tO > 0 && (OO = QO[tO], gO.splice(0, tO)), LO || (gO[0].$el_text = od(OO, "a") || od(OO, "button") ? RB(OO) : Id(OO)), DO) {
                var RO, KO;
                gO[0].attr__href = DO;
                const OO = null === (RO = XB(DO)) || void 0 === RO ? void 0 : RO.host,
                  yO = null == Ay || null === (KO = Ay.location) || void 0 === KO ? void 0 : KO.host;
                OO && yO && OO !== yO && (bO = DO)
              }
              return {
                props: an((FO = EO.type, {
                  $event_type: FO,
                  $ce_version: 1
                }), nO ? {} : {
                  $elements: gO
                }, {
                  $elements_chain: (cO = gO, RE(cO) ? function(OO) {
                    return OO.map((OO => {
                      var yO, EO;
                      let kO = "";
                      if (OO.tag_name && (kO += OO.tag_name), OO.attr_class) {
                        OO.attr_class.sort();
                        for (const yO of OO.attr_class) kO += `.${yO.replace(/"/g,"")}`
                      }
                      const LO = RL(RL(RL(RL({}, OO.text ? {
                          text: OO.text
                        } : {}), {}, {
                          "nth-child": null !== (yO = OO.nth_child) && void 0 !== yO ? yO : 0,
                          "nth-of-type": null !== (EO = OO.nth_of_type) && void 0 !== EO ? EO : 0
                        }, OO.href ? {
                          href: OO.href
                        } : {}), OO.attr_id ? {
                          attr_id: OO.attr_id
                        } : {}), OO.attributes),
                        zO = {};
                      return Cn(LO).sort(((OO, yO) => {
                        let [EO] = OO, [kO] = yO;
                        return function(OO, yO) {
                          return yO > OO ? -1 : OO > yO ? 1 : 0
                        }(EO, kO)
                      })).forEach((OO => {
                        let [yO, EO] = OO;
                        return zO[cB(yO.toString())] = cB(EO.toString())
                      })), kO += ":", kO += Cn(zO).map((OO => {
                        let [yO, EO] = OO;
                        return `${yO}="${EO}"`
                      })).join(""), kO
                    })).join(";")
                  }(function(OO) {
                    return OO.map((OO => {
                      var yO, EO;
                      const kO = {
                        text: null === (yO = OO.$el_text) || void 0 === yO ? void 0 : yO.slice(0, 400),
                        tag_name: OO.tag_name,
                        href: null === (EO = OO.attr__href) || void 0 === EO ? void 0 : EO.slice(0, 2048),
                        attr_class: FB(OO),
                        attr_id: OO.attr__id,
                        nth_child: OO.nth_child,
                        nth_of_type: OO.nth_of_type,
                        attributes: {}
                      };
                      return Cn(OO).filter((OO => {
                        let [yO] = OO;
                        return 0 === yO.indexOf("attr__")
                      })).forEach((OO => {
                        let [yO, EO] = OO;
                        return kO.attributes[yO] = EO
                      })), kO
                    }))
                  }(cO)) : "")
                }, (null === (BO = gO[0]) || void 0 === BO ? void 0 : BO.$el_text) ? {
                  $el_text: null === (HO = gO[0]) || void 0 === HO ? void 0 : HO.$el_text
                } : {}, bO && "click" === EO.type ? {
                  $external_click_url: bO
                } : {}, wO),
                target: OO
              };
              var cO, FO
            }(kO, {
              e: OO,
              maskAllElementAttributes: LO.maskAllElementAttributes,
              maskAllText: LO.maskAllText,
              elementAttributeIgnoreList: LO.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: LO.disableCaptureUrlHashes
            });
            if (zO) return !1;
            const dO = this.getElementSelectors(kO, nO);
            if (dO && dO.length > 0 && (EO.$element_selectors = dO), yO === Sh) {
              const yO = OO.type || "clipboard";
              if ("paste" !== yO) {
                var HO, QO;
                const OO = null == Ay || null === (HO = Ay.getSelection()) || void 0 === HO ? void 0 : HO.toString(),
                  yO = Nd(OO);
                if (!yO) return !1;
                EO.$selected_content = yO, EO.$clipboard_text_length = null !== (QO = null == OO ? void 0 : OO.length) && void 0 !== QO ? QO : 0
              }
              EO.$copy_type = yO
            }
            return null === (BO = this._client) || void 0 === BO || BO.capture(yO, EO), !0
          }
        }
        isBrowserSupported() {
          return KE(null == My ? void 0 : My.querySelectorAll)
        }
      },
      kV = class {
        constructor(OO) {
          this._instance = OO
        }
        refresh(OO) {
          const yO = this._instance.config,
            EO = cE(yO.autocapture) ? yO.autocapture : void 0;
          OO.enabled = !!yO.autocapture, OO.rageclick = yO.rageclick, OO.maskAllElementAttributes = yO.mask_all_element_attributes, OO.maskAllText = yO.mask_all_text, OO.disableCaptureUrlHashes = yO.disable_capture_url_hashes, OO.getCurrentUrl = yO.get_current_url, OO.remoteRequestsDisabled = this._instance._shouldDisableFlags(), OO.url_allowlist = null == EO ? void 0 : EO.url_allowlist, OO.url_ignorelist = null == EO ? void 0 : EO.url_ignorelist, OO.dom_event_allowlist = null == EO ? void 0 : EO.dom_event_allowlist, OO.element_allowlist = null == EO ? void 0 : EO.element_allowlist, OO.css_selector_allowlist = null == EO ? void 0 : EO.css_selector_allowlist, OO.css_selector_ignorelist = null == EO ? void 0 : EO.css_selector_ignorelist, OO.element_attribute_ignorelist = null == EO ? void 0 : EO.element_attribute_ignorelist, OO.capture_copied_text = null == EO ? void 0 : EO.capture_copied_text
        }
      };
    const LV = In("[ExceptionAutocapture]"),
      zV = () => {},
      nV = OO => {
        var yO;
        if (KE(OO)) return null !== (yO = OO.__posthog_layer__) && void 0 !== yO ? yO : OO.__rrweb_layer__
      };

    function dV(OO, yO, EO) {
      try {
        if (!(yO in OO)) return zV;
        const kO = {
            next: OO[yO]
          },
          LO = EO((function() {
            for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
            return kO.next.apply(this, yO)
          }));
        return KE(LO) && (LO.prototype = LO.prototype || {}, Object.defineProperties(LO, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: kO
          }
        })), OO[yO] = LO, () => {
          if (OO[yO] === LO) return void(OO[yO] = kO.next);
          let EO = OO[yO],
            zO = nV(EO);
          for (; zO;) {
            if (zO.next === LO) return void(zO.next = kO.next);
            EO = zO.next, zO = nV(EO)
          }
        }
      } catch (OO) {
        return zV
      }
    }
    const BV = In("[TracingHeaders]"),
      HV = In("[Web Vitals]"),
      QV = 9e5,
      hV = ["CLS", "FCP", "INP", "LCP"],
      VV = ["INP", "LCP"],
      tV = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      gV = "disabled",
      wV = "lazy_loading",
      bV = In("[SessionRecording]"),
      DV = [my, jy, sy, oy, iy, ly, Ty, uy, qy],
      UV = In("[Heatmaps]");

    function RV(OO) {
      return cE(OO) && "clientX" in OO && "clientY" in OO && pE(OO.clientX) && pE(OO.clientY)
    }
    const KV = In("[Product Tours]"),
      cV = OO => {
        var yO;
        return !OO.config.disable_product_tours && !!(null === (yO = OO.persistence) || void 0 === yO ? void 0 : yO.get_property(IO))
      },
      FV = ["$set_once", "$set"],
      fV = In("[SiteApps]"),
      GV = "Error while initializing PostHog app with config id ",
      ZV = (OO, yO) => (null == OO ? void 0 : OO.then) ? OO.then(yO) : yO(OO),
      vV = "SDK is not enabled or survey functionality is not yet loaded",
      JV = "Disabled. Not loading surveys.";
    var pV = class {
      constructor(OO, yO) {
        this._configSource = OO, this._initialClientState = yO, this.name = Zh, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = OO => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!OO.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), wh.warn("Remote config unavailable. Not loading surveys.");
          const yO = OO.config.surveys;
          if (JE(yO)) return wh.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = jE(yO) ? yO : yO.length > 0, wh.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = OO => {
          this._activeMatchingSurveyCallbacks.slice().forEach((yO => this._notifyActiveMatchingSurveyCallback(yO, OO)))
        }
      }
      setup(OO) {
        if (!this._disposed) return this._initializingClient = OO, ZV(OO.kv.initialize(), (() => {
          if (this._initializingClient !== OO || this._disposed) return;
          this._initializingClient = void 0, this._client = OO;
          const yO = OO.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? yO.dispose() : (this._remoteConfigSubscription = yO, this.loadIfEnabled())
        }))
      }
      dispose() {
        var OO, yO, EO, kO, LO;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (OO = this._remoteConfigSubscription) || void 0 === OO || OO.dispose(), this._remoteConfigSubscription = void 0, null === (yO = this._surveyEventReceiver) || void 0 === yO || yO.dispose(), this._surveyEventReceiver = null, null === (EO = this._surveyManager) || void 0 === EO || null === (kO = EO.dispose) || void 0 === kO || kO.call(EO), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((OO => {
          OO.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (LO = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === LO || LO.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((OO => clearTimeout(OO))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var OO, yO;
        null === (OO = this._surveyManager) || void 0 === OO || null === (yO = OO.clearInMemoryInProgressSurveyState) || void 0 === yO || yO.call(OO);
        try {
          var EO;
          null === (EO = this._surveyEventReceiver) || void 0 === EO || EO.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const OO = [];
          for (let yO = 0; yO < localStorage.length; yO++) {
            const EO = localStorage.key(yO);
            ((null == EO ? void 0 : EO.startsWith("seenSurvey_")) || (null == EO ? void 0 : EO.startsWith("inProgressSurvey_"))) && OO.push(EO)
          }
          OO.forEach((OO => localStorage.removeItem(OO)))
        } catch (OO) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const OO = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void wh.info("Already initializing surveys, skipping...");
        if (OO.disableSurveys) return void wh.info(JV);
        if (OO.cookielessMode && this._configSource.isOptedOut()) return void wh.info("Not loading surveys in cookieless mode without consent.");
        const yO = this._configSource.getExtensions();
        if (!yO) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (fE(this._isSurveysEnabled) && !OO.advancedEnableSurveys) return;
        const EO = this._isSurveysEnabled || OO.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const OO = yO.generateSurveys;
          if (OO) return this._completeSurveyInitialization(OO, EO), void(this._isInitializingSurveys = !1);
          const kO = yO.loadExternalDependency;
          if (!kO) return this._handleSurveyLoadError(Ny), void(this._isInitializingSurveys = !1);
          kO((OO => {
            try {
              if (this._disposed) return;
              const yO = this._configSource.getExtensions();
              OO || !(null == yO ? void 0 : yO.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", OO) : this._completeSurveyInitialization(yO.generateSurveys, EO)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (OO) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", OO), OO
        }
      }
      _completeSurveyInitialization(OO, yO) {
        var EO, kO;
        if (this._disposed) return;
        this._surveyManager = OO(yO), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const LO = null === (EO = null !== (kO = this._client) && void 0 !== kO ? kO : this._initialClientState) || void 0 === EO ? void 0 : EO.kv.get(ny);
        LO && this._registerEventOrActionBasedSurveys(LO), wh.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(OO, yO) {
        this._surveyInitializationFailed = !0, wh.error(OO, yO), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: OO
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: OO
        })
      }
      onSurveysLoaded(OO) {
        return this._surveyCallbacks.push(OO), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((yO => yO !== OO))
        }
      }
      getSurveys(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var EO;
        const kO = null !== (EO = this._client) && void 0 !== EO ? EO : this._initialClientState;
        if (!kO || this._disposed) return;
        if (this._config.disableSurveys) return wh.info(JV), OO([]);
        const LO = kO.kv.get(ny);
        if (LO && !yO) return OO(LO, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((yO => {
          let {
            surveys: EO,
            context: kO
          } = yO;
          this._disposed || OO(EO, kO)
        })).catch((OO => wh.error("Error in survey callback", OO)));
        const zO = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: kO.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((OO => {
          try {
            return this._handleSurveyResponse(kO, OO)
          } catch (OO) {
            return wh.error("Error processing surveys response", OO), this._handleSurveyResponse(kO, {
              statusCode: 0,
              error: OO
            })
          }
        }), (OO => this._handleSurveyResponse(kO, {
          statusCode: 0,
          error: OO
        })));
        this._getSurveysInFlightPromise = zO;
        const nO = () => {
          this._getSurveysInFlightPromise === zO && (this._getSurveysInFlightPromise = null)
        };
        zO.then((yO => {
          nO(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(yO.context), OO(yO.surveys, yO.context))
        }), nO).catch((OO => wh.error("Error in survey callback", OO)))
      }
      _sendSurveysRequest(OO, yO) {
        const EO = this._client;
        return EO ? EO.sendRequest(OO, yO) : new Promise((OO => OO({
          statusCode: 0,
          error: new Error(vV)
        })))
      }
      _handleSurveyResponse(OO, yO) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: vV
          }
        };
        const EO = yO.statusCode;
        if (200 !== EO || !yO.json) {
          const OO = `Surveys API could not be loaded, status: ${EO}`;
          return 0 !== EO ? wh.error(OO) : yO.error || wh.warn(OO), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: OO
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const kO = yO.json.surveys || [];
        return OO.kv.set({
          [ny]: kO,
          [dy]: Date.now()
        }), this._registerEventOrActionBasedSurveys(kO), {
          surveys: kO,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(OO) {
        var yO;
        const EO = OO.filter((OO => function(OO) {
          return !(!OO.start_date || OO.end_date)
        }(OO) && (Lh(OO) || function(OO) {
          var yO;
          return !!(null === (yO = OO.conditions) || void 0 === yO || null === (yO = yO.actions) || void 0 === yO || null === (yO = yO.values) || void 0 === yO ? void 0 : yO.length)
        }(OO))));
        null === (yO = this._surveyEventReceiver) || void 0 === yO || yO.replace(EO)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var OO, yO;
        const EO = null === (OO = null !== (yO = this._client) && void 0 !== yO ? yO : this._initialClientState) || void 0 === OO ? void 0 : OO.kv.get(dy);
        return pE(EO) && Date.now() - EO > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return pE(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(OO, yO) {
        var EO;
        const kO = {
          id: OO,
          current_iteration: null !== (EO = null == yO ? void 0 : yO.iteration) && void 0 !== EO ? EO : null
        };
        bh(kO);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (OO) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(OO) {
        for (const yO of this._surveyCallbacks) try {
          if (!OO.isLoaded) return yO([], OO);
          this.getSurveys(yO)
        } catch (OO) {
          wh.error("Error in survey callback", OO)
        }
      }
      getActiveMatchingSurveys(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!JE(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(OO, yO);
        wh.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(OO) {
        var yO, EO;
        if (this._disposed) return () => {};
        const kO = {
          callback: OO,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(kO), this._startActiveMatchingSurveyConditions();
        const LO = null === (yO = null !== (EO = this._client) && void 0 !== EO ? EO : this._initialClientState) || void 0 === yO ? void 0 : yO.kv.get(ny);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !LO && !JE(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(kO, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(kO), () => {
          var OO;
          kO.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((OO => OO !== kO)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (OO = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === OO || OO.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var OO, yO, EO;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (OO = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== OO || (this._activeMatchingSurveyConditionsUnsubscribe = null === (yO = (EO = this._configSource).onMatchingConditionsChanged) || void 0 === yO ? void 0 : yO.call(EO, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(OO, yO) {
        if (this._disposed || !OO.active) return;
        const EO = ++OO.revision,
          kO = kO => {
            if (!this._disposed && OO.active && EO === OO.revision) try {
              const EO = null != yO ? yO : {
                  isLoaded: !0
                },
                LO = JSON.stringify([kO, EO]);
              if (LO === OO.lastResult) return;
              OO.lastResult = LO, OO.callback(kO, EO)
            } catch (OO) {
              wh.error("Error in active matching surveys callback", OO)
            }
          };
        try {
          yO && !yO.isLoaded ? kO([]) : this.getActiveMatchingSurveys(kO)
        } catch (OO) {
          wh.error("Error in active matching surveys callback", OO)
        }
      }
      _getSurveyById(OO) {
        let yO = null;
        return this.getSurveys((EO => {
          var kO;
          yO = null !== (kO = EO.find((yO => yO.id === OO))) && void 0 !== kO ? kO : null
        })), yO
      }
      _checkSurveyEligibility(OO) {
        if (JE(this._surveyManager)) return {
          eligible: !1,
          reason: vV
        };
        const yO = "string" == typeof OO ? this._getSurveyById(OO) : OO;
        return yO ? this._surveyManager.checkSurveyEligibility(yO) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(OO) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (JE(this._surveyManager)) return {
          eligible: !1,
          reason: vV
        };
        const yO = "string" == typeof OO ? this._getSurveyById(OO) : OO;
        return yO ? this._surveyManager.checkSurveyRenderability(yO) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(OO) {
        if (JE(this._surveyManager)) return wh.warn("init was not called"), {
          visible: !1,
          disabledReason: vV
        };
        const yO = this._checkSurveyRenderability(OO);
        return {
          visible: yO.eligible,
          disabledReason: yO.reason
        }
      }
      canRenderSurveyAsync(OO, yO) {
        return JE(this._surveyManager) ? (wh.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: vV
        })) : new Promise((EO => {
          this.getSurveys((yO => {
            var kO;
            const LO = null !== (kO = yO.find((yO => yO.id === OO))) && void 0 !== kO ? kO : null;
            if (LO) {
              const OO = this._checkSurveyRenderability(LO);
              EO({
                visible: OO.eligible,
                disabledReason: OO.reason
              })
            } else EO({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), yO)
        }))
      }
      renderSurvey(OO, yO, EO) {
        var kO;
        if (!this._configSource.isCapturing()) return;
        if (JE(this._surveyManager)) return void wh.warn("init was not called");
        const LO = "string" == typeof OO ? this._getSurveyById(OO) : OO;
        if (!(null == LO ? void 0 : LO.id)) return void wh.warn("Survey not found");
        if (!Dh.includes(LO.type)) return void wh.warn(`Surveys of type ${LO.type} cannot be rendered in the app`);
        const zO = null == My ? void 0 : My.querySelector(yO);
        if (zO) {
          if (null === (kO = LO.appearance) || void 0 === kO ? void 0 : kO.surveyPopupDelaySeconds) {
            wh.info(`Rendering survey ${LO.id} with delay of ${LO.appearance.surveyPopupDelaySeconds} seconds`);
            const OO = setTimeout((() => {
              var yO, kO;
              this._renderTimeouts.delete(OO), !this._disposed && this._configSource.isCapturing() && (wh.info(`Rendering survey ${LO.id} with delay of ${null===(yO=LO.appearance)||void 0===yO?void 0:yO.surveyPopupDelaySeconds} seconds`), null === (kO = this._surveyManager) || void 0 === kO || kO.renderSurvey(LO, zO, EO), wh.info(`Survey ${LO.id} rendered`))
            }), 1e3 * LO.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(OO)
          }
          this._surveyManager.renderSurvey(LO, zO, EO)
        } else wh.warn("Survey element not found")
      }
      displaySurvey(OO, yO) {
        var EO;
        if (!this._configSource.isCapturing()) return;
        if (JE(this._surveyManager)) return void wh.warn("init was not called");
        const kO = this._getSurveyById(OO);
        if (!kO) return void wh.warn("Survey not found");
        let LO = kO;
        if ((null === (EO = kO.appearance) || void 0 === EO ? void 0 : EO.surveyPopupDelaySeconds) && yO.ignoreDelay && (LO = RL(RL({}, kO), {}, {
            appearance: RL(RL({}, kO.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), yO.displayType !== iH && yO.initialResponses && wh.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === yO.ignoreConditions) {
          const OO = this._checkSurveyEligibility(kO);
          if (!OO.eligible) return void wh.warn("Survey is not eligible to be displayed: ", OO.reason)
        }
        yO.displayType !== lH ? this._surveyManager.handlePopoverSurvey(LO, yO) : this.renderSurvey(LO, yO.selector, yO.properties)
      }
      cancelPendingSurvey(OO) {
        JE(this._surveyManager) ? wh.warn("init was not called") : this._surveyManager.cancelSurvey(OO)
      }
      handlePageUnload() {
        var OO, yO;
        null === (OO = this._surveyManager) || void 0 === OO || null === (yO = OO.handlePageUnload) || void 0 === yO || yO.call(OO)
      }
    };

    function mV(OO, yO, EO) {
      if (JE(OO)) return !1;
      switch (EO) {
        case "exact":
          return OO === yO;
        case "contains": {
          const EO = yO.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(EO, "i").test(OO)
        }
        case "regex":
          try {
            return new RegExp(yO).test(OO)
          } catch (OO) {
            return !1
          }
        default:
          return !1
      }
    }
    var jV = class {
        constructor(OO) {
          this._instance = OO, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new eQ, this._checkStep = (OO, yO) => this._checkStepEvent(OO, yO) && this._checkStepUrl(OO, yO) && this._checkStepElement(OO, yO) && this._checkStepProperties(OO, yO), this._checkStepEvent = (OO, yO) => !(null == yO ? void 0 : yO.event) || (null == OO ? void 0 : OO.event) === (null == yO ? void 0 : yO.event)
        }
        init() {
          var OO, yO;
          fE(null === (OO = this._instance) || void 0 === OO ? void 0 : OO._addCaptureHook) || (this._captureHookUnsubscribe = null === (yO = this._instance) || void 0 === yO ? void 0 : yO._addCaptureHook(((OO, yO) => {
            this.on(OO, yO)
          })))
        }
        dispose() {
          var OO, yO;
          null === (OO = this._captureHookUnsubscribe) || void 0 === OO || OO.call(this), this._captureHookUnsubscribe = void 0, null === (yO = this._instance) || void 0 === yO || null === (yO = yO.autocapture) || void 0 === yO || yO.setElementSelectors(new Set, this), this._debugEventEmitter = new eQ
        }
        register(OO) {
          var yO, EO;
          if (!fE(null === (yO = this._instance) || void 0 === yO ? void 0 : yO._addCaptureHook) && (OO.forEach((OO => {
              var yO;
              this._actionRegistry.add(OO), null === (yO = OO.steps) || void 0 === yO || yO.forEach((OO => {
                this._actionEvents.add((null == OO ? void 0 : OO.event) || "")
              }))
            })), null === (EO = this._instance) || void 0 === EO ? void 0 : EO.autocapture)) {
            const OO = new Set;
            this._actionRegistry.forEach((yO => {
              var EO;
              null === (EO = yO.steps) || void 0 === EO || EO.forEach((yO => {
                (null == yO ? void 0 : yO.selector) && OO.add(yO.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(OO, this)
          }
        }
        replace(OO) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(OO)
        }
        on(OO, yO) {
          null != yO && 0 != OO.length && (this._actionEvents.has(OO) || this._actionEvents.has(yO.event)) && this._actionRegistry.forEach((OO => {
            this._checkAction(yO, OO) && this._debugEventEmitter.emit("actionCaptured", OO.name)
          }))
        }
        _addActionHook(OO) {
          this.onAction("actionCaptured", (yO => OO(yO)))
        }
        _checkAction(OO, yO) {
          if (null == (null == yO ? void 0 : yO.steps)) return !1;
          for (const EO of yO.steps)
            if (this._checkStep(OO, EO)) return !0;
          return !1
        }
        onAction(OO, yO) {
          return this._debugEventEmitter.on(OO, yO)
        }
        _checkStepUrl(OO, yO) {
          if (null == yO ? void 0 : yO.url) {
            var EO;
            const kO = null == OO || null === (EO = OO.properties) || void 0 === EO ? void 0 : EO.$current_url;
            if (!kO || "string" != typeof kO) return !1;
            if (!mV(kO, yO.url, yO.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(OO, yO) {
          return !!this._checkStepHref(OO, yO) && !!this._checkStepText(OO, yO) && !!this._checkStepSelector(OO, yO)
        }
        _checkStepHref(OO, yO) {
          var EO;
          if (!(null == yO ? void 0 : yO.href)) return !0;
          const kO = this._getElementsList(OO);
          if (kO.length > 0) return kO.some((OO => mV(OO.href, yO.href, yO.href_matching || "exact")));
          const LO = (null == OO || null === (EO = OO.properties) || void 0 === EO ? void 0 : EO.$elements_chain) || "";
          return !!LO && mV(function(OO) {
            const yO = OO.match(/(?::|")href="(.*?)"/);
            return yO ? yO[1] : ""
          }(LO), yO.href, yO.href_matching || "exact")
        }
        _checkStepText(OO, yO) {
          var EO;
          if (!(null == yO ? void 0 : yO.text)) return !0;
          const kO = this._getElementsList(OO);
          if (kO.length > 0) return kO.some((OO => mV(OO.text, yO.text, yO.text_matching || "exact") || mV(OO.$el_text, yO.text, yO.text_matching || "exact")));
          const LO = (null == OO || null === (EO = OO.properties) || void 0 === EO ? void 0 : EO.$elements_chain) || "";
          return !!LO && (zO = function(OO) {
            const yO = [],
              EO = /(?::|")text="(.*?)"/g;
            let kO;
            for (; !JE(kO = EO.exec(OO));) yO.includes(kO[1]) || yO.push(kO[1]);
            return yO
          }(LO), nO = yO.text, dO = yO.text_matching || "exact", zO.some((OO => mV(OO, nO, dO))));
          var zO, nO, dO
        }
        _checkStepSelector(OO, yO) {
          var EO, kO;
          if (!(null == yO ? void 0 : yO.selector)) return !0;
          const LO = null == OO || null === (EO = OO.properties) || void 0 === EO ? void 0 : EO.$element_selectors;
          if (null == LO ? void 0 : LO.includes(yO.selector)) return !0;
          const zO = (null == OO || null === (kO = OO.properties) || void 0 === kO ? void 0 : kO.$elements_chain) || "";
          if (yO.selector_regex && zO) try {
            return new RegExp(yO.selector_regex).test(zO)
          } catch (OO) {
            return !1
          }
          return !1
        }
        _getElementsList(OO) {
          var yO;
          return null == (null == OO || null === (yO = OO.properties) || void 0 === yO ? void 0 : yO.$elements) ? [] : null == OO ? void 0 : OO.properties.$elements
        }
        _checkStepProperties(OO, yO) {
          return !(null == yO ? void 0 : yO.properties) || 0 === yO.properties.length || Bh(yO.properties.reduce(((OO, yO) => {
            const EO = RE(yO.value) ? yO.value.map(String) : null != yO.value ? [String(yO.value)] : [];
            return OO[yO.key] = {
              values: EO,
              operator: yO.operator || "exact"
            }, OO
          }), {}), null == OO ? void 0 : OO.properties)
        }
      },
      sV = class {
        constructor(OO, yO) {
          var EO, kO;
          this._pendingActivatedItems = [], this._instance = OO, this._onActivationChanged = yO, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (EO = this._instance) || void 0 === EO || null === (kO = EO.onSessionId) || void 0 === kO ? void 0 : kO.call(EO, (OO => this._onSessionIdChanged(OO)))
        }
        _shouldPersistArmedActivation(OO) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(OO) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(OO, yO) {
          return !!OO && Bh(OO.propertyFilters, null == yO ? void 0 : yO.properties)
        }
        _buildEventToItemMap(OO, yO) {
          const EO = new Map;
          return OO.forEach((OO => {
            var kO;
            null === (kO = OO.conditions) || void 0 === kO || null === (kO = kO[yO]) || void 0 === kO || null === (kO = kO.values) || void 0 === kO || kO.forEach((yO => {
              if (null == yO ? void 0 : yO.name) {
                const kO = EO.get(yO.name) || [];
                kO.push(OO.id), EO.set(yO.name, kO)
              }
            }))
          })), EO
        }
        _getMatchingItems(OO, yO, EO) {
          const kO = (EO === FH ? this._eventToItems : this._cancelEventToItems).get(OO);
          let LO = [];
          return this._getItems((OO => {
            LO = OO.filter((OO => null == kO ? void 0 : kO.includes(OO.id)))
          })), LO.filter((kO => {
            var LO;
            const zO = null === (LO = kO.conditions) || void 0 === LO || null === (LO = LO[EO]) || void 0 === LO || null === (LO = LO.values) || void 0 === LO ? void 0 : LO.find((yO => yO.name === OO));
            return this._doesEventMatchFilter(zO, yO)
          }))
        }
        register(OO) {
          this._register(OO, !1)
        }
        replace(OO) {
          this._register(OO, !0)
        }
        _register(OO, yO) {
          var EO;
          fE(null === (EO = this._instance) || void 0 === EO ? void 0 : EO._addCaptureHook) || (this._setupEventBasedItems(OO, yO), this._setupActionBasedItems(OO, yO))
        }
        _setupActionBasedItems(OO, yO) {
          const EO = OO.filter((OO => {
            var yO;
            return null === (yO = OO.conditions) || void 0 === yO || null === (yO = yO.actions) || void 0 === yO || null === (yO = yO.values) || void 0 === yO ? void 0 : yO.length
          }));
          var kO;
          if (yO && this._actionToItems.clear(), 0 === EO.length) return void(yO && (null === (kO = this._actionMatcher) || void 0 === kO || kO.replace([])));
          this._actionMatcher || (this._actionMatcher = new jV(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((OO => this.onAction(OO))));
          const LO = [];
          EO.forEach((OO => {
            var yO;
            null === (yO = OO.conditions) || void 0 === yO || null === (yO = yO.actions) || void 0 === yO || yO.values.forEach((yO => {
              if (LO.push(yO), yO.name) {
                var EO;
                const kO = null !== (EO = this._actionToItems.get(yO.name)) && void 0 !== EO ? EO : [];
                kO.includes(OO.id) || kO.push(OO.id), this._actionToItems.set(yO.name, kO)
              }
            }))
          })), yO ? this._actionMatcher.replace(LO) : this._actionMatcher.register(LO)
        }
        _mergeItemMaps(OO, yO) {
          yO.forEach(((yO, EO) => {
            var kO;
            const LO = null !== (kO = OO.get(EO)) && void 0 !== kO ? kO : [];
            yO.forEach((OO => {
              LO.includes(OO) || LO.push(OO)
            })), OO.set(EO, LO)
          }))
        }
        _setupEventBasedItems(OO, yO) {
          var EO, kO;
          const LO = OO.filter((OO => {
              var yO, EO;
              return (null === (yO = OO.conditions) || void 0 === yO ? void 0 : yO.events) && (null === (EO = OO.conditions) || void 0 === EO || null === (EO = EO.events) || void 0 === EO || null === (EO = EO.values) || void 0 === EO ? void 0 : EO.length) > 0
            })),
            zO = OO.filter((OO => {
              var yO, EO;
              return (null === (yO = OO.conditions) || void 0 === yO ? void 0 : yO.cancelEvents) && (null === (EO = OO.conditions) || void 0 === EO || null === (EO = EO.cancelEvents) || void 0 === EO || null === (EO = EO.values) || void 0 === EO ? void 0 : EO.length) > 0
            })),
            nO = this._buildEventToItemMap(OO, FH),
            dO = this._buildEventToItemMap(OO, fH);
          yO ? (this._eventToItems = nO, this._cancelEventToItems = dO) : (this._mergeItemMaps(this._eventToItems, nO), this._mergeItemMaps(this._cancelEventToItems, dO)), (0 !== LO.length || 0 !== zO.length || OO.some((OO => {
            var yO;
            return null === (yO = OO.conditions) || void 0 === yO || null === (yO = yO.actions) || void 0 === yO || null === (yO = yO.values) || void 0 === yO ? void 0 : yO.length
          }))) && (null !== (EO = this._captureHookUnsubscribe) && void 0 !== EO || (this._captureHookUnsubscribe = null === (kO = this._instance) || void 0 === kO ? void 0 : kO._addCaptureHook(((OO, yO) => {
            this.onEvent(OO, yO)
          }))))
        }
        onEvent(OO, yO) {
          var EO, kO;
          const LO = this._getLogger(),
            zO = (null == yO || null === (EO = yO.properties) || void 0 === EO ? void 0 : EO.$survey_id) || (null == yO || null === (kO = yO.properties) || void 0 === kO ? void 0 : kO.$product_tour_id);
          if (zO && this.getActivatedIds().includes(zO)) {
            const EO = this._activationOutcome(OO, zO, yO);
            if ("consume" === EO) return LO.info("event consumed activated item, removing it", {
              event: OO,
              itemId: zO
            }), void this._deactivateItems([zO]);
            if ("persist" === EO) return LO.info("shown item promoted to persisted activation", {
              event: OO,
              itemId: zO
            }), this._persistActivation(zO), void this._clearActivationTimestamps([zO])
          }
          if (this._cancelEventToItems.has(OO)) {
            const EO = this._getMatchingItems(OO, yO, fH);
            EO.length > 0 && (LO.info("cancel event matched, cancelling items", {
              event: OO,
              itemsToCancel: EO.map((OO => OO.id))
            }), this._deactivateItems(EO.map((OO => OO.id))), EO.forEach((OO => this._cancelPendingItem(OO.id))))
          }
          if (!this._eventToItems.has(OO)) return;
          LO.info("event name matched", {
            event: OO,
            eventPayload: yO,
            items: this._eventToItems.get(OO)
          });
          const nO = this._getMatchingItems(OO, yO, FH);
          this._activateItems(nO.map((OO => OO.id)))
        }
        onAction(OO) {
          this._actionToItems.has(OO) && this._activateItems(this._actionToItems.get(OO) || [])
        }
        _activateItems(OO) {
          var yO, EO;
          if (0 === OO.length) return;
          const kO = !!(null === (yO = this._instance) || void 0 === yO || null === (EO = yO.get_session_id) || void 0 === EO ? void 0 : EO.call(yO)),
            LO = [];
          for (const zO of OO) kO && this._shouldPersistArmedActivation(zO) ? this._persistActivation(zO) && this._recordActivationTimestamp(zO) : LO.push(zO);
          LO.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...LO])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(OO) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((yO => yO !== OO));
          const yO = this._getPersistedActivatedIds();
          return !yO.includes(OO) && (this._setActivatedItems([...yO, OO]), this._stampActivationSession(), !0)
        }
        _deactivateItems(OO) {
          const yO = new Set(OO);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((OO => !yO.has(OO)));
          const EO = this._getRawPersistedActivatedIds(),
            kO = EO.filter((OO => !yO.has(OO)));
          kO.length !== EO.length && (this._setActivatedItems(kO), 0 === kO.length && this._clearActivationSession()), this._clearActivationTimestamps(OO), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var OO;
            null === (OO = this._onActivationChanged) || void 0 === OO || OO.call(this)
          } catch (OO) {
            this._getLogger().error("Error while handling activated items change", OO)
          }
        }
        _getRawActivationTimestamps() {
          var OO;
          const yO = this._getActivationTimestampsKey();
          if (!yO) return {};
          const EO = null === (OO = this._instance) || void 0 === OO || null === (OO = OO.persistence) || void 0 === OO ? void 0 : OO.props[yO];
          return EO && "object" == typeof EO ? EO : {}
        }
        _recordActivationTimestamp(OO) {
          if (!this._getActivationTimestampsKey()) return;
          const yO = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(RL(RL({}, yO), {}, {
            [OO]: Date.now()
          }))
        }
        _clearActivationTimestamps(OO) {
          if (!this._getActivationTimestampsKey()) return;
          const yO = this._getRawActivationTimestamps(),
            EO = {};
          let kO = !1;
          for (const [LO, zO] of Object.entries(yO)) OO.includes(LO) ? kO = !0 : EO[LO] = zO;
          kO && (FE(EO) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(EO))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(OO) {
          if (!this._getPersistedActivatedIds().includes(OO)) return;
          const yO = this._getRawActivationTimestamps()[OO];
          return pE(yO) ? yO : void 0
        }
        _getRawPersistedActivatedIds() {
          var OO;
          const yO = this._getActivatedKey();
          return (null === (OO = this._instance) || void 0 === OO || null === (OO = OO.persistence) || void 0 === OO ? void 0 : OO.props[yO]) || []
        }
        _getPersistedActivatedIds() {
          var OO, yO, EO;
          const kO = this._getRawPersistedActivatedIds();
          if (0 === kO.length) return [];
          const LO = null === (OO = this._instance) || void 0 === OO || null === (OO = OO.persistence) || void 0 === OO ? void 0 : OO.props[this._getActivatedSessionKey()],
            zO = null === (yO = this._instance) || void 0 === yO || null === (EO = yO.get_session_id) || void 0 === EO ? void 0 : EO.call(yO);
          return zO && LO === zO ? kO : []
        }
        _stampActivationSession() {
          var OO, yO;
          const EO = null === (OO = this._instance) || void 0 === OO || null === (yO = OO.get_session_id) || void 0 === yO ? void 0 : yO.call(OO);
          EO && this._setActivatedSession(EO)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(OO) {
          var yO;
          const EO = null === (yO = this._instance) || void 0 === yO || null === (yO = yO.persistence) || void 0 === yO ? void 0 : yO.props[this._getActivatedSessionKey()];
          if (EO && EO !== OO) {
            const OO = this._getRawPersistedActivatedIds(),
              yO = this._getRawActivationTimestamps();
            OO.length > 0 && (this._setActivatedItems([]), OO.filter((OO => pE(yO[OO]))).forEach((OO => this._cancelPendingItem(OO)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), OO.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((OO => !this._isItemPermanentlyIneligible(OO)))
        }
        dispose() {
          var OO, yO, EO;
          null === (OO = this._sessionIdUnsubscribe) || void 0 === OO || OO.call(this), this._sessionIdUnsubscribe = void 0, null === (yO = this._captureHookUnsubscribe) || void 0 === yO || yO.call(this), this._captureHookUnsubscribe = void 0, null === (EO = this._actionMatcher) || void 0 === EO || EO.dispose(), this._actionMatcher = void 0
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
      oV = class extends sV {
        constructor(OO, yO) {
          super(OO, yO)
        }
        _getActivatedKey() {
          return By
        }
        _getActivatedSessionKey() {
          return Hy
        }
        _getActivationTimestampsKey() {
          return Qy
        }
        _writeActivationTimestamps(OO) {
          var yO;
          null === (yO = this._instance) || void 0 === yO || null === (yO = yO.persistence) || void 0 === yO || yO.register({
            $surveys_activated_timestamps: OO
          })
        }
        _clearActivationTimestampsStore() {
          var OO;
          null === (OO = this._instance) || void 0 === OO || null === (OO = OO.persistence) || void 0 === OO || OO.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(OO) {
          var yO;
          let EO;
          this._getItems((yO => {
            EO = yO.find((yO => yO.id === OO))
          }));
          const kO = null == EO || null === (yO = EO.appearance) || void 0 === yO ? void 0 : yO.surveyPopupDelaySeconds;
          return pE(kO) && kO > 0
        }
        _getShownEventName() {
          return JH
        }
        _getItems(OO) {
          var yO;
          null === (yO = this._instance) || void 0 === yO || yO.getSurveys(OO)
        }
        _cancelPendingItem(OO) {
          var yO;
          null === (yO = this._instance) || void 0 === yO || yO.cancelPendingSurvey(OO)
        }
        _getLogger() {
          return wh
        }
        _setActivatedItems(OO) {
          var yO;
          null === (yO = this._instance) || void 0 === yO || null === (yO = yO.persistence) || void 0 === yO || yO.register({
            $surveys_activated: OO
          })
        }
        _setActivatedSession(OO) {
          var yO;
          null === (yO = this._instance) || void 0 === yO || null === (yO = yO.persistence) || void 0 === yO || yO.register({
            $surveys_activated_session: OO
          })
        }
        _clearActivatedSession() {
          var OO;
          null === (OO = this._instance) || void 0 === OO || null === (OO = OO.persistence) || void 0 === OO || OO.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(OO, yO, EO) {
          var kO;
          if (OO === mH && !1 === (null == EO || null === (kO = EO.properties) || void 0 === kO ? void 0 : kO.$survey_completed)) return "ignore";
          let LO;
          return this._getItems((OO => {
            LO = OO.find((OO => OO.id === yO))
          })), !LO || function(OO) {
            var yO;
            return Lh(OO) && !!(null === (yO = OO.conditions) || void 0 === yO || null === (yO = yO.events) || void 0 === yO ? void 0 : yO.repeatedActivation) || "always" === OO.schedule
          }(LO) ? OO === JH ? "consume" : "ignore" : OO === JH ? "persist" : OO === pH || OO === mH ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      iV = class {
        constructor(OO) {
          this._instance = OO
        }
        initialize() {}
        get(OO) {
          if ("string" == typeof OO) return this._instance.get_property(OO);
          const yO = {};
          for (const EO of OO) {
            const OO = this._instance.get_property(EO);
            fE(OO) || (yO[EO] = OO)
          }
          return yO
        }
        set(OO, yO) {
          this._instance.register("string" == typeof OO ? {
            [OO]: yO
          } : OO)
        }
        remove(OO) {
          "string" != typeof OO ? OO.forEach((OO => this._instance.unregister(OO))) : this._instance.unregister(OO)
        }
      },
      lV = class {
        constructor(OO) {
          this._instance = OO
        }
        get() {
          const OO = this._instance.config;
          return {
            disableSurveys: OO.disable_surveys,
            cookielessMode: !!OO.cookieless_mode,
            advancedEnableSurveys: OO.advanced_enable_surveys,
            requestTimeoutMs: OO.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const OO = null == dE ? void 0 : dE.__PosthogExtensions__;
          if (!OO) return;
          const {
            generateSurveys: yO,
            loadExternalDependency: EO
          } = OO;
          return {
            generateSurveys: yO ? OO => yO(this._instance, OO) : void 0,
            loadExternalDependency: EO ? OO => EO(this._instance, "surveys", OO) : void 0
          }
        }
        createEventReceiver(OO) {
          return new oV(this._instance, OO)
        }
        onMatchingConditionsChanged(OO) {
          const yO = this._instance._addCaptureHook((yO => {
              "$pageview" !== yO && yO !== JH && yO !== pH && yO !== mH || OO()
            })),
            EO = () => OO();
          Sn(Ay, "PHSurveyShown", EO);
          let kO = !1;
          const LO = this._instance.onFeatureFlags((() => {
            kO && OO()
          }));
          return kO = !0, () => {
            kO = !1, yO(), LO(), null == Ay || Ay.removeEventListener("PHSurveyShown", EO)
          }
        }
      };
    const TV = (null == Ay ? void 0 : Ay.location) ? PB(Ay.location.hash, "__posthog") || PB(location.hash, "state") : null,
      uV = "_postHogToolbarParams",
      qV = In("[Toolbar]"),
      xV = In("[FeatureFlags]"),
      NV = In("[FeatureFlags]", {
        debugEnabled: !0
      }),
      IV = "\" failed. Feature flags didn't load in time.",
      YV = [502, 504],
      XV = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      aV = "connection_error",
      CV = OO => {
        const yO = {};
        for (let EO = 0; OO.length > EO; EO++) yO[OO[EO]] = !0;
        return yO
      },
      PV = OO => {
        const yO = {};
        for (const [EO, kO] of Cn(OO || {})) kO && (yO[EO] = kO);
        return yO
      };
    var rV = class {
      constructor(OO) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = xV, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const OO = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, OO && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var OO, yO;
          const EO = this._refreshIntervalMs,
            kO = null !== (OO = this._dueRefreshIntervalMs) && void 0 !== OO ? OO : EO;
          fE(EO) || fE(kO) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (yO = this._lastRefreshAt) && void 0 !== yO ? yO : 0) < kO || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? EO : Math.min(2 * kO, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var OO;
          "visible" === (null === (OO = this._document) || void 0 === OO ? void 0 : OO.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = OO
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(OO) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (OO) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = OO, this._logger = OO.logger.createLogger("[FeatureFlags]"), ZV(OO.kv.initialize(), (() => {
          this._initializingClient === OO && (this._initializingClient = void 0, this._client = OO, this._finishSetup(OO))
        }))
      }
      _finishSetup(OO) {
        var yO;
        if (this._client === OO) return this._window && Sn(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = OO.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (yO = this._crossTabPersistence) || void 0 === yO ? void 0 : yO.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var OO;
        const yO = this._config.refreshIntervalMs,
          EO = !this._config.remoteRequestsDisabled && this._document && !fE(yO) && yO > 0 ? yO : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = EO), EO !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), fE(EO) || (this._refreshIntervalMs = EO, this._dueRefreshIntervalMs = EO, this._scheduleNextRefresh(), (null === (OO = this._document) || void 0 === OO ? void 0 : OO.addEventListener) && (Sn(this._document, cO, this._onVisibilityChange), Yn(XV, (OO => {
          Sn(this._document, OO, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        fE(this._refreshIntervalMs) || (fE(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var OO, yO;
        fE(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (OO = this._document) || void 0 === OO || null === (yO = OO.removeEventListener) || void 0 === yO || yO.call(OO, "visibilitychange", this._onVisibilityChange), Yn(XV, (OO => {
          var yO, EO;
          null === (yO = this._document) || void 0 === yO || null === (EO = yO.removeEventListener) || void 0 === EO || EO.call(yO, OO, this._onUserInteraction, {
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
        var OO, yO, EO;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "xy"), this._settleReloads(this._activeReloads, "xy"), this._client && (this._clearDebouncer(), null === (OO = this._dynamicProperties) || void 0 === OO || OO.dispose(), this._dynamicProperties = void 0, null === (yO = this._crossTabPersistenceUnsubscribe) || void 0 === yO || yO.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (EO = this._window) || void 0 === EO || EO.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(OO) {
        var yO;
        return this._bootstrapState && OO in this._bootstrapState ? this._bootstrapState[OO] : null === (yO = this._client) || void 0 === yO ? void 0 : yO.kv.get(OO)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var OO;
        return !fE(null === (OO = this._client) || void 0 === OO ? void 0 : OO.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(OO) {
        this._persist((() => {
          var yO;
          return null === (yO = this._client) || void 0 === yO ? void 0 : yO.kv.set(OO)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(OO, yO, EO) {
        if (!this._crossTabPersistence || !OO.$enabled_feature_flags) return;
        const kO = this._prop("$enabled_feature_flags") || {},
          LO = OO.$enabled_feature_flags || {},
          zO = yO.flags || yO.featureFlags,
          nO = yO.flags ? Object.entries(yO.flags).filter((OO => {
            let [, yO] = OO;
            return !(null == yO ? void 0 : yO.failed)
          })).map((OO => {
            let [yO] = OO;
            return yO
          })) : [],
          HO = !!yO.errorsWhileComputingFlags && !!yO.flags,
          gO = HO ? nO : EO && !RE(zO) ? Object.keys(zO || {}) : Array.from(new Set([...Object.keys(kO), ...Object.keys(LO)])),
          wO = this._prop("$feature_flag_payloads") || {},
          bO = OO.$feature_flag_payloads || {},
          DO = HO || EO ? gO : Array.from(new Set([...Object.keys(wO), ...Object.keys(bO)])),
          RO = !HO && !EO,
          KO = !!RO || gO,
          cO = !!RO || DO,
          FO = {
            [dO]: KO,
            [tO]: KO,
            [UO]: cO
          };
        OO.$feature_flag_details && (FO[BO] = KO);
        for (const dO of [hO, QO, VO]) fE(OO[dO]) || (FO[dO] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(FO)
      }
      _remove(OO) {
        this._persist((() => {
          var yO;
          return null === (yO = this._client) || void 0 === yO ? void 0 : yO.kv.remove(OO)
        }))
      }
      _persist(OO) {
        try {
          OO()
        } catch (OO) {
          this._logger.error("Failed to update feature flag persistence", OO)
        }
      }
      _rebuildEventProperties() {
        const OO = {};
        for (const kO of [dO, UO, hO, RO]) {
          const yO = this._prop(kO);
          fE(yO) || (OO[kO] = yO)
        }
        this._baseEventProperties = OO;
        const yO = RL({}, OO),
          EO = this._prop(tO);
        if (EO)
          for (const [kO, LO] of Object.entries(EO)) yO[`$feature/${kO}`] = LO;
        this._eventPropertiesWithFlagValues = yO
      }
      _isCacheStale() {
        const OO = this._config.cacheTtlMs;
        if (!OO || 0 >= OO) return !1;
        const yO = this._prop(QO);
        return "number" != typeof yO || Date.now() - yO > OO
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const OO = this._config.evaluationContexts;
        return (null == OO ? void 0 : OO.length) ? OO.filter((OO => {
          const yO = OO && "string" == typeof OO && OO.trim().length > 0;
          return yO || this._logger.error("Invalid evaluation context found:", OO, "Expected non-empty string"), yO
        })) : []
      }
      _getValidFlagKeys() {
        const OO = this._config.flagKeys;
        if (!fE(OO)) return OO.filter((OO => {
          const yO = OO && "string" == typeof OO && OO.trim().length > 0;
          return yO || this._logger.error("Invalid flag key found:", OO, "Expected non-empty string"), yO
        }))
      }
      initialize() {
        var OO, yO;
        const EO = this._config,
          kO = null !== (OO = null === (yO = EO.bootstrap) || void 0 === yO ? void 0 : yO.featureFlags) && void 0 !== OO ? OO : {};
        if (Object.keys(kO).length) {
          var LO, zO;
          const OO = null !== (LO = null === (zO = EO.bootstrap) || void 0 === zO ? void 0 : zO.featureFlagPayloads) && void 0 !== LO ? LO : {},
            yO = Object.keys(kO).filter((OO => !fE(kO[OO]))).reduce(((OO, yO) => (OO[yO] = kO[yO], OO)), {}),
            nO = Object.keys(OO).filter((OO => yO[OO])).reduce(((yO, EO) => (yO[EO] = OO[EO], yO)), {});
          return this._receivedFeatureFlags({
            featureFlags: yO,
            featureFlagPayloads: nO
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(OO, yO, EO) {
        var kO, LO;
        const zO = (null == EO ? void 0 : EO.merge) && null !== (kO = this._prop("$enabled_feature_flags")) && void 0 !== kO ? kO : {},
          nO = (null == EO ? void 0 : EO.merge) && null !== (LO = this._prop("$feature_flag_payloads")) && void 0 !== LO ? LO : {},
          dO = RL(RL({}, zO), OO),
          BO = RL(RL({}, nO), yO),
          HO = {};
        for (const [QO, hO] of Object.entries(dO)) HO[QO] = {
          key: QO,
          enabled: gz(hO),
          variant: wz(hO),
          reason: void 0,
          metadata: fE(null == BO ? void 0 : BO[QO]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: BO[QO]
          }
        };
        this._receivedFeatureFlags({
          flags: HO
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const OO = this._prop(BO),
          yO = this._prop(RO),
          EO = this._prop(KO);
        if (!EO && !yO) return OO || {};
        const kO = an({}, OO || {}),
          LO = [...new Set([...Object.keys(EO || {}), ...Object.keys(yO || {})])];
        for (const dO of LO) {
          var zO, nO;
          const OO = kO[dO],
            LO = null == yO ? void 0 : yO[dO],
            BO = fE(LO) ? null !== (zO = null == OO ? void 0 : OO.enabled) && void 0 !== zO && zO : !!LO,
            HO = fE(LO) ? null == OO ? void 0 : OO.variant : "string" == typeof LO ? LO : void 0,
            QO = null == EO ? void 0 : EO[dO],
            hO = RL(RL({}, OO), {}, {
              enabled: BO,
              variant: BO ? null != HO ? HO : null == OO ? void 0 : OO.variant : void 0
            });
          BO !== (null == OO ? void 0 : OO.enabled) && (hO.original_enabled = null == OO ? void 0 : OO.enabled), HO !== (null == OO ? void 0 : OO.variant) && (hO.original_variant = null == OO ? void 0 : OO.variant), QO && (hO.metadata = RL(RL({}, null == OO ? void 0 : OO.metadata), {}, {
            payload: QO,
            original_payload: null == OO || null === (nO = OO.metadata) || void 0 === nO ? void 0 : nO.payload
          })), kO[dO] = hO
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: OO,
          overriddenPayloads: EO,
          finalDetails: kO
        }), this._override_warning = !0), kO
      }
      getAllFeatureFlags() {
        const OO = this.getFlagVariants(),
          yO = this.getFlagPayloads();
        return Object.keys(OO).map((EO => {
          const kO = OO[EO];
          return {
            key: EO,
            enabled: gz(kO),
            variant: wz(kO),
            payload: tz(yO[EO])
          }
        }))
      }
      getFlagVariants() {
        const OO = this._prop(tO),
          yO = this._prop(RO);
        if (!yO) return OO || {};
        const EO = an({}, OO || {}),
          kO = Object.keys(yO);
        for (let LO = 0; kO.length > LO; LO++) EO[kO[LO]] = yO[kO[LO]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: OO,
          overriddenFlags: yO,
          finalFlags: EO
        }), this._override_warning = !0), EO
      }
      getFlagPayloads() {
        const OO = this._prop(UO),
          yO = this._prop(KO);
        if (!yO) return OO || {};
        const EO = an({}, OO || {}),
          kO = Object.keys(yO);
        for (let LO = 0; kO.length > LO; LO++) EO[kO[LO]] = yO[kO[LO]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: OO,
          overriddenPayloads: yO,
          finalPayloads: EO
        }), this._override_warning = !0), EO
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((OO => {
          try {
            OO()
          } catch (OO) {
            this._logger.error("Error while running feature flags reloading callback", OO)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((OO => {
          this._pendingReloads.add(OO), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(OO, yO) {
        OO.forEach((OO => OO({
          status: yO
        }))), OO.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(OO) {
        return this._reloadingHandlers.push(OO), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((yO => yO !== OO))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(OO) {
        this.$anon_distinct_id = OO
      }
      setReloadingPaused(OO) {
        this._reloadingDisabled = OO
      }
      resetFlagCallReported() {
        this._remove(bO)
      }
      _callFlagsEndpoint(OO) {
        var yO;
        this._clearDebouncer();
        const EO = this._client;
        if (!EO || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const kO = {
          token: EO.projectToken,
          distinct_id: EO.distinctId,
          groups: EO.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: RL(RL(RL({}, EO.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: EO.library.name,
            $lib_version: EO.library.version
          }),
          group_properties: this._prop(gO),
          timezone: qB()
        };
        fE(EO.deviceId) || (kO.$device_id = EO.deviceId), ((null == OO ? void 0 : OO.disableFlags) || this._config.featureFlagsDisabled) && (kO.disable_flags = !0);
        const LO = this._getValidEvaluationEnvironments();
        LO.length && (kO.evaluation_contexts = LO);
        const zO = this._getValidFlagKeys();
        fE(zO) || (kO.flag_keys = zO);
        const nO = this._config.onlyEvaluateSurveyFeatureFlags,
          dO = "/flags/?v=2" + (nO ? "&only_evaluate_survey_feature_flags=true" : ""),
          BO = this._requestGeneration,
          QO = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = QO, this._requestInFlight = !0;
        const hO = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          VO = OO => {
            var yO, EO;
            const LO = null !== (yO = OO.json) && void 0 !== yO ? yO : {},
              zO = 200 !== OO.statusCode;
            if (this._requestInFlight = !1, BO !== this._requestGeneration) return void hO();
            if (this._trackStatusZeroReachability(OO.statusCode), zO || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), kO.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(QO, "skipped");
            this._flagsLoadedFromRemote = !zO;
            const dO = [];
            OO.error ? dO.push(OO.error instanceof Error && "AbortError" === OO.error.name ? "timeout" : OO.error instanceof Error ? aV : "unknown_error") : 200 !== OO.statusCode && dO.push(`api_error_${OO.statusCode}`), LO.errorsWhileComputingFlags && dO.push("errors_while_computing_flags");
            const VO = !!(null === (EO = LO.quotaLimited) || void 0 === EO ? void 0 : EO.includes("feature_flags"));
            VO && dO.push("quota_limited"), this._set({
              [HO]: dO
            }), VO ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : kO.disable_flags || this._receivedFeatureFlags(LO, zO, {
              partialResponse: nO
            }), this._settleReloads(QO, kO.disable_flags ? "skipped" : dO.length || !LO.flags && !LO.featureFlags ? "error" : "loaded"), hO()
          },
          tO = OO => {
            this._requestInFlight = !1, BO === this._requestGeneration ? (this._set({
              [HO]: [aV]
            }), this._logger.error("Feature flag request failed", OO), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(QO, "error"), hO()) : hO()
          };
        let wO = null !== (yO = this._config.requestMaxRetries) && void 0 !== yO ? yO : 1;
        const bO = () => wO > 0 && BO === this._requestGeneration,
          DO = () => {
            if (BO !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(QO, "skipped"), void hO();
            try {
              EO.sendRequest(dO, {
                target: "flags",
                method: "POST",
                body: kO,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((OO => {
                if ((OO => YV.includes(OO.statusCode) || (OO => 0 === OO.statusCode && OO.error instanceof Error && "AbortError" === OO.error.name)(OO))(OO) && bO()) return wO--, void setTimeout(DO, 500);
                VO(OO)
              })).catch(tO)
            } catch (OO) {
              tO(OO)
            }
          };
        DO()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return NB(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(OO) {
        this._consecutiveStatusZeroFailures = IB(OO, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var EO;
        if (yO.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + OO + IV);
        if (this._checkAndTriggerStaleRefresh()) return;
        const kO = this.getFeatureFlagResult(OO, yO);
        return null !== (EO = null == kO ? void 0 : kO.variant) && void 0 !== EO ? EO : null == kO ? void 0 : kO.enabled
      }
      getFeatureFlagDetails(OO) {
        return this.getFlagsWithDetails()[OO]
      }
      getFeatureFlagPayload(OO) {
        const yO = this.getFeatureFlagResult(OO, {
          send_event: !1
        });
        return null == yO ? void 0 : yO.payload
      }
      getFeatureFlagResult(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (yO.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + OO + IV);
        if (this._checkAndTriggerStaleRefresh()) return;
        const EO = this.getFlagVariants(),
          kO = OO in EO,
          LO = EO[OO],
          zO = this.getFlagPayloads()[OO],
          nO = String(LO),
          dO = this._prop("$feature_flag_request_id") || void 0,
          BO = this._prop("$feature_flag_evaluated_at") || void 0;
        let HO, QO = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var hO;
          const OO = null === (hO = this._client) || void 0 === hO || null === (hO = hO.session) || void 0 === hO ? void 0 : hO.sessionId,
            yO = this._prop(DO);
          OO && OO !== yO && (QO = {}, HO = OO)
        }
        if (!yO.send_event && "send_event" in yO) HO && this._set({
          [bO]: QO,
          [DO]: HO
        });
        else if (OO in QO && QO[OO].includes(nO)) HO && this._set({
          [bO]: QO,
          [DO]: HO
        });
        else {
          var VO, tO, gO, wO, UO, RO, KO, cO, FO, fO, GO, ZO, vO;
          RE(QO[OO]) ? QO[OO].push(nO) : QO[OO] = [nO], this._set(RL({
            [bO]: QO
          }, HO ? {
            [DO]: HO
          } : {}));
          const yO = this.getFeatureFlagDetails(OO),
            EO = [...null !== (VO = this._prop("$feature_flag_errors")) && void 0 !== VO ? VO : []];
          fE(LO) && EO.push("flag_missing");
          const kO = {
            $feature_flag: OO,
            $feature_flag_response: LO,
            $feature_flag_payload: null != zO ? zO : null,
            $feature_flag_request_id: dO,
            $feature_flag_evaluated_at: BO,
            $feature_flag_bootstrapped_response: null !== (tO = null === (gO = this._config.bootstrap) || void 0 === gO || null === (gO = gO.featureFlags) || void 0 === gO ? void 0 : gO[OO]) && void 0 !== tO ? tO : null,
            $feature_flag_bootstrapped_payload: null !== (wO = null === (UO = this._config.bootstrap) || void 0 === UO || null === (UO = UO.featureFlagPayloads) || void 0 === UO ? void 0 : UO[OO]) && void 0 !== wO ? wO : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          fE(null == yO || null === (RO = yO.metadata) || void 0 === RO ? void 0 : RO.has_experiment) || (kO.$feature_flag_has_experiment = yO.metadata.has_experiment), fE(null == yO || null === (KO = yO.metadata) || void 0 === KO ? void 0 : KO.version) || (kO.$feature_flag_version = yO.metadata.version);
          const hO = null !== (cO = null == yO || null === (FO = yO.reason) || void 0 === FO ? void 0 : FO.description) && void 0 !== cO ? cO : null == yO || null === (fO = yO.reason) || void 0 === fO ? void 0 : fO.code;
          hO && (kO.$feature_flag_reason = hO), (null == yO || null === (GO = yO.metadata) || void 0 === GO ? void 0 : GO.id) && (kO.$feature_flag_id = yO.metadata.id), fE(null == yO ? void 0 : yO.original_variant) && fE(null == yO ? void 0 : yO.original_enabled) || (kO.$feature_flag_original_response = fE(yO.original_variant) ? yO.original_enabled : yO.original_variant), (null == yO || null === (ZO = yO.metadata) || void 0 === ZO ? void 0 : ZO.original_payload) && (kO.$feature_flag_original_payload = null == yO || null === (vO = yO.metadata) || void 0 === vO ? void 0 : vO.original_payload), EO.length && (kO.$feature_flag_error = EO.join(",")), this._captureFeatureFlagCalled(kO)
        }
        return kO ? {
          key: OO,
          enabled: !!LO,
          variant: "string" == typeof LO ? LO : void 0,
          payload: tz(zO)
        } : void 0
      }
      _captureFeatureFlagCalled(OO) {
        try {
          var yO;
          null === (yO = this._client) || void 0 === yO || yO.capture("$feature_flag_called", OO)
        } catch (OO) {
          this._logger.error("Failed to capture feature flag call", OO)
        }
      }
      getRemoteConfigPayload(OO, yO) {
        this._getRemoteConfigPayload(OO, yO)
      }
      _getRemoteConfigPayload(OO, yO) {
        var EO = this;
        return XE((function*() {
          const kO = EO._client;
          if (!kO) return;
          const LO = {
              distinct_id: kO.distinctId,
              token: kO.projectToken,
              person_properties: {
                $lib: kO.library.name,
                $lib_version: kO.library.version
              }
            },
            zO = EO._getValidEvaluationEnvironments();
          zO.length && (LO.evaluation_contexts = zO);
          const nO = EO._getValidFlagKeys();
          let dO;
          fE(nO) || (LO.flag_keys = nO);
          try {
            var BO;
            const yO = null === (BO = (yield kO.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: LO,
              compression: EO._config.compression,
              sentAt: "body",
              timeoutMs: EO._config.requestTimeoutMs
            })).json) || void 0 === BO ? void 0 : BO.featureFlagPayloads;
            dO = (null == yO ? void 0 : yO[OO]) || void 0
          } catch (OO) {
            return void EO._logger.error("Remote config feature flag request failed", OO)
          }
          try {
            yO(dO)
          } catch (OO) {
            EO._logger.error("Remote config feature flag callback failed", OO)
          }
        }))()
      }
      isFeatureEnabled(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (yO.fresh && !this._flagsLoadedFromRemote) return yO.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + OO + IV), yO.defaultValue;
        const EO = this.getFeatureFlag(OO, yO);
        return fE(EO) ? yO.defaultValue : !!EO
      }
      addFeatureFlagsHandler(OO) {
        this.featureFlagEventHandlers.push(OO)
      }
      removeFeatureFlagsHandler(OO) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((yO => yO !== OO))
      }
      receivedFeatureFlags(OO, yO, EO) {
        this._receivedFeatureFlags(OO, yO, EO)
      }
      _receivedFeatureFlags(OO, yO, EO) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const kO = function(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            LO = arguments.length > 4 ? arguments[4] : void 0,
            zO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : xV;
          const nO = ((OO, yO) => {
              const EO = OO.flags;
              if (EO) {
                const yO = Object.fromEntries(Object.keys(EO).map((OO => {
                    var yO;
                    return [OO, null !== (yO = EO[OO].variant) && void 0 !== yO ? yO : EO[OO].enabled]
                  }))),
                  kO = Object.fromEntries(Object.keys(EO).filter((OO => EO[OO].enabled)).filter((OO => {
                    var yO;
                    return !fE(null === (yO = EO[OO].metadata) || void 0 === yO ? void 0 : yO.payload)
                  })).map((OO => {
                    var yO;
                    return [OO, null === (yO = EO[OO].metadata) || void 0 === yO ? void 0 : yO.payload]
                  })));
                return RL(RL({}, OO), {}, {
                  featureFlags: yO,
                  featureFlagPayloads: kO
                })
              }
              return OO.featureFlags && yO.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), OO
            })(OO, zO),
            HO = nO.flags,
            gO = nO.featureFlags,
            wO = nO.featureFlagPayloads;
          if (!gO) return;
          const bO = OO.requestId,
            DO = OO.evaluatedAt;
          if (RE(gO)) {
            zO.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const OO = {};
            if (gO)
              for (let yO = 0; gO.length > yO; yO++) OO[gO[yO]] = !0;
            return {
              [dO]: gO,
              [tO]: OO,
              [VO]: !1
            }
          }
          let RO = gO,
            KO = wO,
            cO = HO;
          if (null == LO ? void 0 : LO.partialResponse) {
            const OO = Object.keys(RO),
              LO = KO || {};
            RO = RL(RL({}, yO), RO), KO = RL(RL({}, EO), LO), OO.forEach((OO => {
              OO in LO || null == KO || delete KO[OO]
            })), cO = RL(RL({}, kO), cO)
          } else if (OO.errorsWhileComputingFlags)
            if (HO) {
              const OO = new Set(Object.keys(HO).filter((OO => {
                var yO;
                return !(null === (yO = HO[OO]) || void 0 === yO ? void 0 : yO.failed)
              })));
              RO = RL(RL({}, yO), Object.fromEntries(Object.entries(RO).filter((yO => {
                let [EO] = yO;
                return OO.has(EO)
              }))));
              const LO = Object.fromEntries(Object.entries(KO || {}).filter((yO => {
                let [EO] = yO;
                return OO.has(EO)
              })));
              KO = RL(RL({}, EO), LO), OO.forEach((OO => {
                OO in LO || null == KO || delete KO[OO]
              })), cO = RL(RL({}, kO), Object.fromEntries(Object.entries(cO || {}).filter((yO => {
                let [EO] = yO;
                return OO.has(EO)
              }))))
            } else RO = RL(RL({}, yO), RO), KO = RL(RL({}, EO), KO), cO = RL(RL({}, kO), cO);
          return RL(RL({
            [dO]: Object.keys(PV(RO)),
            [tO]: RO || {},
            [UO]: KO || {},
            [BO]: cO || {},
            [VO]: !0 === OO.minimalFlagCalledEvents
          }, bO ? {
            [hO]: bO
          } : {}), DO ? {
            [QO]: DO
          } : {})
        }(OO, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), EO, this._logger);
        if (kO)
          if (!1 === (null == EO ? void 0 : EO.persist)) {
            const OO = !fE(this._client.kv.get(tO));
            this._bootstrapState = kO, OO || this._set(kO)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(kO, OO, !!(null == EO ? void 0 : EO.partialResponse)), this._set(kO);
        else yO && this._fallBackToPersistedFlags();
        yO || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(yO)
      }
      override(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: OO,
          suppressWarning: yO
        })
      }
      overrideFeatureFlags(OO) {
        this._overrideFeatureFlags(OO)
      }
      _overrideFeatureFlags(OO) {
        if (this._client) {
          if (!1 === OO) return this._remove([RO, KO]), this._fireFeatureFlagsCallbacks(), void NV.info("All overrides cleared");
          if (RE(OO)) return this._set({
            [RO]: CV(OO)
          }), this._fireFeatureFlagsCallbacks(), void NV.info("Flag overrides set", {
            flags: OO
          });
          if (OO && "object" == typeof OO && ("flags" in OO || "payloads" in OO)) {
            var yO;
            const EO = OO;
            this._override_warning = Boolean(null !== (yO = EO.suppressWarning) && void 0 !== yO && yO);
            const kO = {},
              LO = EO.flags,
              zO = EO.payloads;
            return LO && (kO[RO] = RE(LO) ? CV(LO) : LO), zO && (kO[KO] = zO), Object.keys(kO).length && this._set(kO), !1 === LO && !1 === zO ? this._remove([RO, KO]) : !1 === LO ? this._remove(RO) : !1 === zO && this._remove(KO), this._fireFeatureFlagsCallbacks(), !1 === LO ? NV.info("Flag overrides cleared") : LO && NV.info("Flag overrides set", {
              flags: LO
            }), void(!1 === zO ? NV.info("Payload overrides cleared") : zO && NV.info("Payload overrides set", {
              payloads: zO
            }))
          }
          if (OO && "object" == typeof OO) return this._set({
            [RO]: OO
          }), this._fireFeatureFlagsCallbacks(), void NV.info("Flag overrides set", {
            flags: OO
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: OO
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(OO) {
        if (this.addFeatureFlagsHandler(OO), this._hasLoadedFlags) {
          const {
            flags: yO,
            flagVariants: EO
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            OO(yO, EO)
          } catch (OO) {
            this._logger.error("Error while running feature flags callback", OO)
          }
        }
        return () => this.removeFeatureFlagsHandler(OO)
      }
      updateEarlyAccessFeatureEnrollment(OO, yO, EO) {
        var kO;
        const LO = (this._prop("$early_access_features") || []).find((yO => yO.flagKey === OO)),
          zO = {
            [`$feature_enrollment/${OO}`]: yO
          },
          nO = {
            $feature_flag: OO,
            $feature_enrollment: yO,
            $set: zO
          };
        LO && (nO.$early_access_feature_name = LO.name), EO && (nO.$feature_enrollment_stage = EO);
        const BO = RL(RL({}, this.getFlagVariants()), {}, {
          [OO]: yO
        });
        null === (kO = this._crossTabPersistence) || void 0 === kO || kO.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [OO],
          $enabled_feature_flags: [OO],
          $stored_person_properties: Object.keys(zO)
        }), this._set({
          [dO]: Object.keys(PV(BO)),
          [tO]: BO,
          [wO]: RL(RL({}, this._prop("$stored_person_properties") || {}), zO)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var HO;
          null === (HO = this._client) || void 0 === HO || HO.capture("$feature_enrollment_update", nO)
        } catch (OO) {
          this._logger.error("Failed to capture early access feature enrollment", OO)
        }
      }
      getEarlyAccessFeatures(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          EO = arguments.length > 2 ? arguments[2] : void 0;
        const kO = this._prop(nO);
        !kO || yO ? this._getEarlyAccessFeatures(OO, EO) : OO(kO)
      }
      _getEarlyAccessFeatures(OO, yO) {
        var EO = this;
        return XE((function*() {
          const kO = EO._client;
          if (!kO) return;
          const LO = yO ? `&${yO.map((OO=>`stage=${OO}`)).join("&")}` : "";
          let zO;
          try {
            const OO = yield kO.sendRequest(`/api/early_access_features/?token=${kO.projectToken}${LO}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!OO.json) return;
            zO = OO.json.earlyAccessFeatures, EO._set({
              [nO]: zO
            })
          } catch (OO) {
            return void EO._logger.error("Early access feature request failed", OO)
          }
          try {
            OO(zO)
          } catch (OO) {
            EO._logger.error("Early access feature callback failed", OO)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const OO = this.getFlags(),
          yO = this.getFlagVariants();
        return {
          flags: OO.filter((OO => yO[OO])),
          flagVariants: Object.keys(yO).filter((OO => yO[OO])).reduce(((OO, EO) => (OO[EO] = yO[EO], OO)), {})
        }
      }
      _fireFeatureFlagsCallbacks(OO) {
        this._rebuildEventProperties();
        const {
          flags: yO,
          flagVariants: EO
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((kO => {
          try {
            kO(yO, EO, {
              errorsLoading: OO
            })
          } catch (OO) {
            this._logger.error("Error while running feature flags callback", OO)
          }
        }))
      }
      setPersonPropertiesForFlags(OO) {
        let yO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(OO, yO)
      }
      _setPersonPropertiesForFlags(OO) {
        let yO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const EO = this._prop("$stored_person_properties") || {},
          kO = (null == OO ? void 0 : OO.$set) || ((null == OO ? void 0 : OO.$set_once) ? {} : OO),
          LO = null == OO ? void 0 : OO.$set_once,
          zO = {};
        if (LO)
          for (const nO in LO)({}).hasOwnProperty.call(LO, nO) && (nO in EO || (zO[nO] = LO[nO]));
        this._set({
          [wO]: RL(RL(RL({}, EO), zO), kO)
        }), yO && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(OO) {
        let yO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const EO = RL({}, this._prop("$stored_person_properties") || {});
        OO.forEach((OO => {
          delete EO[OO]
        })), this._set({
          [wO]: EO
        }), yO && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(wO), OO && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(OO) {
        let yO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const EO = this._prop("$stored_group_properties") || {},
          kO = RL({}, EO);
        for (const LO of Object.keys(OO)) kO[LO] = RL(RL({}, EO[LO]), OO[LO]);
        this._set({
          [gO]: kO
        }), yO && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(OO) {
        if (OO) {
          const yO = this._prop("$stored_group_properties") || {};
          this._set({
            [gO]: RL(RL({}, yO), {}, {
              [OO]: {}
            })
          })
        } else this._remove(gO)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "xy"), this._settleReloads(this._activeReloads, "xy"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const WV = In("[FeatureFlags]");
    var AV = class {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(OO, yO)
      }
      update(OO, yO) {
        this._snapshot = ((OO, yO) => {
          var EO, kO, LO, zO, nO, dO, BO, HO;
          return {
            bootstrap: {
              featureFlags: null !== (EO = null === (kO = OO.bootstrap) || void 0 === kO ? void 0 : kO.featureFlags) && void 0 !== EO ? EO : void 0,
              featureFlagPayloads: null !== (LO = null === (zO = OO.bootstrap) || void 0 === zO ? void 0 : zO.featureFlagPayloads) && void 0 !== LO ? LO : void 0
            },
            remoteRequestsDisabled: yO,
            featureFlagsDisabled: !!OO.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!OO.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!OO.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: OO.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (nO = OO.remote_config_refresh_interval_ms) && void 0 !== nO ? nO : 3e5,
            idleRefreshBackoff: fE(OO.remote_config_refresh_interval_ms),
            requestTimeoutMs: OO.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (dO = OO.feature_flag_request_max_retries) && void 0 !== dO ? dO : 1),
            compression: OO.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (BO = null !== (HO = OO.evaluation_contexts) && void 0 !== HO ? HO : OO.evaluation_environments) && void 0 !== BO ? BO : [],
            flagKeys: RE(OO.flag_keys) ? OO.flag_keys : void 0
          }
        })(OO, yO), !OO.evaluation_environments || OO.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (WV.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), fE(OO.flag_keys) || RE(OO.flag_keys) || WV.error("Invalid flag_keys found:", OO.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const eV = OO => TE(OO) && ("RangeError" === OO.name && 0 === OO.message.indexOf("Maximum call stack size exceeded") || "InternalError" === OO.name && "too much recursion" === OO.message),
      SV = In("[Error tracking]"),
      MV = "webkit-masked-url:",
      Ot = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      yt = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", MV],
      Et = ["__firefox__", "__gCrWeb"],
      kt = "Refusing to render web experiment since the viewer is a likely bot",
      Lt = {
        icontains: (OO, yO) => yO.toLowerCase().indexOf(OO.toLowerCase()) > -1,
        not_icontains: (OO, yO) => -1 === yO.toLowerCase().indexOf(OO.toLowerCase()),
        regex: (OO, yO) => zh(yO, OO),
        not_regex: (OO, yO) => !zh(yO, OO),
        exact: (OO, yO) => yO === OO,
        is_not: (OO, yO) => yO !== OO
      },
      zt = In("[Conversations]"),
      nt = "Conversations not available yet.";

    function dt(OO, yO) {
      var EO, kO, LO, zO, nO, dO, BO;
      const HO = null !== (EO = null == OO ? void 0 : OO.flushIntervalMs) && void 0 !== EO ? EO : 3e3,
        QO = null !== (kO = null == OO ? void 0 : OO.maxBufferSize) && void 0 !== kO ? kO : 100,
        hO = (null == yO ? void 0 : yO.consoleCapture) ? void 0 : null !== (LO = null == OO ? void 0 : OO.maxLogsPerInterval) && void 0 !== LO ? LO : 1e3,
        VO = fE(hO) ? Math.max(QO, 2048) : Math.max(QO, hO),
        tO = RL(RL({}, function() {
          let OO = "",
            yO = "";
          try {
            var EO;
            const kO = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              LO = null == kO || null === (EO = kO.navigator) || void 0 === EO ? void 0 : EO.userAgent;
            LO && ([OO, yO] = ek(LO))
          } catch (OO) {}
          return function(OO, yO) {
            const EO = function(OO) {
              if (OO) return {}.hasOwnProperty.call(Kn, OO) ? Kn[OO] : OO
            }(OO);
            return RL(RL({}, EO ? {
              "os.name": EO
            } : {}), yO ? {
              "os.version": yO
            } : {})
          }(OO, yO)
        }()), null == OO ? void 0 : OO.resourceAttributes);
      return {
        serviceName: null !== (zO = null !== (nO = null == tO ? void 0 : tO["service.name"]) && void 0 !== nO ? nO : null == OO ? void 0 : OO.serviceName) && void 0 !== zO ? zO : null == yO ? void 0 : yO.serviceNameDefault,
        serviceVersion: null !== (dO = null == tO ? void 0 : tO["service.version"]) && void 0 !== dO ? dO : null == OO ? void 0 : OO.serviceVersion,
        environment: null !== (BO = null == tO ? void 0 : tO["deployment.environment"]) && void 0 !== BO ? BO : null == OO ? void 0 : OO.environment,
        resourceAttributes: tO,
        beforeSend: null == OO ? void 0 : OO.beforeSend,
        flushIntervalMs: HO,
        maxBufferSize: QO,
        maxQueueSize: VO,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: HO,
        maxLogsPerInterval: hO,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const Bt = ["debug", "log", "warn", "error", "info"],
      Ht = OO => {
        for (; null == OO ? void 0 : OO.__rrweb_original__;) OO = OO.__rrweb_original__;
        return OO
      },
      Qt = "console",
      ht = "__posthogHandledLogsRequestError",
      Vt = (OO, yO) => {
        const EO = OO instanceof Error ? OO : new Error(yO);
        return EO[ht] = !0, EO
      },
      tt = OO => !!OO && "object" == typeof OO && !0 === OO[ht];
    var gt = class {
      get _coreLogger() {
        var OO = this;
        return RL(RL({}, this._logger), {}, {
          error: function() {
            for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
            EO.some(tt) || OO._logger.error(...EO)
          }
        })
      }
      constructor(OO, yO) {
        var EO;
        this._configSource = OO, this._getSdkContext = yO, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = In("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var OO, yO;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (OO = this._core) || void 0 === OO || OO.onReconnect(), null === (yO = this._consoleCore) || void 0 === yO || yO.onReconnect())
        }, this._isLogsEnabled = !!(null === (EO = OO.get()) || void 0 === EO ? void 0 : EO.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (kO) {
            this._window = void 0
          }
          this._window && (Sn(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(OO, yO, EO, kO) {
        this._listenForReconnect();
        const LO = dt(this._configSource.get(), EO);
        return [new jn(this._createHost(OO, yO), LO, this._coreLogger, (() => this._getSdkContext()), (OO => OO()), void 0, kO), LO]
      }
      _getCore() {
        const OO = this._configSource.get();
        var yO;
        return this._core && this._resolvedFrom === OO || (null === (yO = this._core) || void 0 === yO || yO.reset(), this._resolvedFrom = OO, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (OO => {
          this._queue = OO
        }))), this._core
      }
      _getConsoleCore() {
        const OO = this._configSource.get();
        var yO;
        return this._consoleCore && this._consoleResolvedFrom === OO || (null === (yO = this._consoleCore) || void 0 === yO || yO.reset(), this._consoleResolvedFrom = OO, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (OO => {
          this._consoleQueue = OO
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, Qt)), this._consoleCore
      }
      setup(OO) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = OO, this._logger = OO.logger.createLogger("[logs]"), ZV(OO.kv.initialize(), (() => {
          this._disposed || this._finishSetup(OO)
        }))
      }
      _finishSetup(OO) {
        var yO;
        this._listenForReconnect(), (null === (yO = this._configSource.get()) || void 0 === yO ? void 0 : yO.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && OO.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let EO = !1;
        const kO = OO.onRemoteConfig((OO => {
          var yO;
          EO = OO.ok && !0 === (null === (yO = OO.config.logs) || void 0 === yO ? void 0 : yO.captureConsoleLogs), this.onRemoteConfig(OO)
        }));
        this._disposed ? kO.dispose() : (this._remoteConfigSubscription = kO, EO || this.loadIfEnabled())
      }
      dispose() {
        var OO, yO, EO, kO, LO, zO, nO;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (OO = this._remoteConfigSubscription) || void 0 === OO || OO.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (yO = this._window) || void 0 === yO || yO.removeEventListener("online", this._onReconnect), null === (EO = this._consoleLogsDispose) || void 0 === EO || EO.call(this), this._consoleLogsDispose = void 0, null === (kO = this._core) || void 0 === kO || kO.clearQueue(), null === (LO = this._consoleCore) || void 0 === LO || LO.clearQueue(), null === (zO = this._core) || void 0 === zO || zO.reset(), null === (nO = this._consoleCore) || void 0 === nO || nO.reset())
      }
      onRemoteConfig(OO) {
        var yO, EO;
        if (this._disposed) return;
        const kO = OO.ok ? null === (yO = OO.config.logs) || void 0 === yO ? void 0 : yO.captureConsoleLogs : void 0;
        JE(kO) ? this._stopRecorderStartedByPersistedHint() : (null === (EO = this._client) || void 0 === EO || EO.kv.set(this._configSource.captureHintKey, !!kO), kO ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var OO, yO, EO, kO;
        this._stopConsoleRecorder(), null === (OO = this._core) || void 0 === OO || OO.clearQueue(), this._queue = [], null === (yO = this._core) || void 0 === yO || yO.reset(), null === (EO = this._consoleCore) || void 0 === EO || EO.clearQueue(), this._consoleQueue = [], null === (kO = this._consoleCore) || void 0 === kO || kO.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(OO) {
        !this._disposed && this._client && this._getCore().captureLog(OO)
      }
      captureConsoleLog(OO) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(OO)
      }
      captureBufferedConsoleLog(OO, yO, EO) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(OO, {
          context: yO,
          occurredAtMs: EO
        })
      }
      _onOptOut() {
        var OO;
        this._stopConsoleRecorder(), null === (OO = this._consoleCore) || void 0 === OO || OO.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var OO, yO = this;
        if (this._isRecordingConsole || !(null === (OO = this._window) || void 0 === OO ? void 0 : OO.console)) return;
        const EO = dt(this._configSource.get()).maxBufferSize;
        let kO = !0;
        this._consoleRecorderUnpatchers.push((() => {
          kO = !1
        }));
        for (const LO of Bt) {
          let zO;
          try {
            zO = Ht(this._window.console[LO])
          } catch (OO) {
            continue
          }
          zO && this._consoleRecorderUnpatchers.push(dV(this._window.console, LO, (OO => {
            const nO = function() {
              for (var zO = arguments.length, nO = new Array(zO), dO = 0; dO < zO; dO++) nO[dO] = arguments[dO];
              try {
                kO && yO._recordConsoleEntry(LO, nO, EO)
              } catch (LO) {}
              return OO.apply(yO._window.console, nO)
            };
            return nO.__rrweb_original__ = zO, nO
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(OO, yO, EO) {
        var kO;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== yO.length)
          if (null === (kO = this._client) || void 0 === kO ? void 0 : kO.canCapture) {
            if (EO > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: OO,
                  args: yO,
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
          for (const OO of this._consoleRecorderUnpatchers) OO();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const OO = this._consoleBuffer;
        return this._stopConsoleRecorder(), OO
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (OO, yO) => this.captureLog({
            body: OO,
            level: "trace",
            attributes: yO
          }),
          debug: (OO, yO) => this.captureLog({
            body: OO,
            level: "debug",
            attributes: yO
          }),
          info: (OO, yO) => this.captureLog({
            body: OO,
            level: "info",
            attributes: yO
          }),
          warn: (OO, yO) => this.captureLog({
            body: OO,
            level: "warn",
            attributes: yO
          }),
          error: (OO, yO) => this.captureLog({
            body: OO,
            level: "error",
            attributes: yO
          }),
          fatal: (OO, yO) => this.captureLog({
            body: OO,
            level: "fatal",
            attributes: yO
          })
        }), this._capture_logger
      }
      flushLogs(OO) {
        this._client && (OO ? this._flushViaTransport(OO) : (this._core && this._core.flush().catch((OO => this._logFlushError(OO))), this._consoleCore && this._consoleCore.flush().catch((OO => this._logFlushError(OO)))))
      }
      flush() {
        var OO = this;
        return XE((function*() {
          var yO, EO;
          const kO = null === (yO = OO._core) || void 0 === yO ? void 0 : yO.flush().catch((yO => OO._logFlushError(yO))),
            LO = null === (EO = OO._consoleCore) || void 0 === EO ? void 0 : EO.flush().catch((yO => OO._logFlushError(yO)));
          yield kO, yield LO
        }))()
      }
      _logFlushError(OO) {
        tt(OO) || this._logger.error("PostHog logs flush failed:", OO)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const OO = this._getConsoleLoader();
        if (OO) {
          this._isLoading = !0;
          try {
            OO(((OO, yO) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (OO || !yO) this._logger.error("Could not load logs script", OO), this._stopConsoleRecorder();
                else {
                  const OO = this._takeConsoleBuffer();
                  this._consoleLogsDispose = yO.initialize(this._client), this._isLoaded = !0, OO.length > 0 && yO.replay(this._client, OO)
                }
            }))
          } catch (OO) {
            throw this._isLoading = !1, OO
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(OO, yO) {
        const EO = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !EO.canCapture
          },
          getPersistedProperty: yO => yO === BE.LogsQueue ? OO() : void 0,
          setPersistedProperty(OO, EO) {
            OO === BE.LogsQueue && yO(null != EO ? EO : [])
          },
          _sendLogsBatch: OO => this._sendLogsBatch(OO),
          getLibraryId: () => EO.library.name,
          getLibraryVersion: () => EO.library.version
        }
      }
      _sendLogsBatch(OO) {
        return new Promise((yO => {
          if (NB(this._consecutiveStatusZeroFailures, 3)) return void yO({
            kind: "fatal",
            error: Vt(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let EO = !1;
          const kO = OO => {
              EO || (EO = !0, clearTimeout(LO), yO(OO))
            },
            LO = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), kO({
                kind: "retry-later",
                error: Vt(void 0, "logs request timed out")
              })
            }), 9e4),
            zO = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: OO,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((OO => {
            var yO;
            const EO = OO.statusCode;
            this._trackEndpointReachability(EO, zO), EO >= 200 && 300 > EO ? kO({
              kind: "ok"
            }) : 413 === EO ? kO({
              kind: "too-large"
            }) : 0 !== EO && 408 !== EO && 429 !== EO && 500 > EO ? kO({
              kind: "fatal",
              error: new Error(`logs request failed with status ${EO}`)
            }) : 0 === EO ? (OO.error || this._logger.warn("Logs request failed before receiving an HTTP response"), kO({
              kind: "retry-later",
              error: Vt(OO.error, "logs request failed before receiving an HTTP response")
            })) : kO({
              kind: "retry-later",
              error: null !== (yO = OO.error) && void 0 !== yO ? yO : new Error(`logs request failed with status ${EO}`)
            })
          }), (OO => {
            kO({
              kind: "retry-later",
              error: OO
            })
          }))
        }))
      }
      _trackEndpointReachability(OO, yO) {
        (0 !== OO || yO) && (this._consecutiveStatusZeroFailures = IB(OO, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(OO) {
        this._queue.length > 0 && this._drainQueueViaTransport(OO, this._queue, this._resolvedConfig, this._client.library.name, (OO => {
          this._queue = OO
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(OO, this._consoleQueue, this._consoleResolvedConfig, Qt, (OO => {
          this._consoleQueue = OO
        }))
      }
      _drainQueueViaTransport(OO, yO, EO, kO, LO) {
        if (0 === yO.length) return;
        const zO = yO.map((OO => OO.record));
        LO([]);
        const nO = vn(zO, Zn(EO, this._client.library.name, this._client.library.version), kO, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: nO,
          compression: "best-available",
          transport: OO,
          timeoutMs: 6e4
        }).catch((OO => this._logFlushError(OO)))
      }
    };
    const wt = In("[NetworkMetrics]"),
      bt = () => {
        var OO;
        return (null == Ay || null === (OO = Ay.performance) || void 0 === OO ? void 0 : OO.now) ? Ay.performance.now() : Date.now()
      },
      Dt = {
        "http:": 80,
        "https:": 443
      },
      Ut = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      Rt = (OO, yO) => {
        var EO;
        const kO = String(yO);
        return {
          method: String(OO).toUpperCase(),
          url: (null === (EO = XB(kO)) || void 0 === EO ? void 0 : EO.href) || kO
        }
      },
      Kt = function(OO, yO, EO, kO, LO, zO) {
        let nO = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var dO, BO;
          const HO = LO();
          if (!HO) return;
          const QO = EO || void 0,
            hO = bt() - kO,
            VO = XB(yO.url);
          if (VO && "http:" !== VO.protocol && "https:" !== VO.protocol) return;
          const tO = {
              url: (null == VO ? void 0 : VO.href) || yO.url,
              method: yO.method
            },
            gO = KE(HO.name) ? HO.name(tO) : GE(HO.name) ? HO.name : "http.client.request.duration";
          if (!gO) return;
          const wO = nO && !QO ? void 0 : ((OO, yO) => OO ? 400 > OO ? void 0 : String(OO) : (null == yO ? void 0 : yO.name) || "_OTHER")(QO, zO),
            bO = RL(RL(RL(RL(RL({}, (OO => {
              const yO = Ut.has(OO) ? OO : "_OTHER";
              return RL({
                "http.request.method": yO
              }, "_OTHER" === yO && OO !== yO ? {
                "http.request.method_original": OO
              } : {})
            })(tO.method)), VO ? (OO => {
              return {
                "server.address": OO.hostname.startsWith("[") && OO.hostname.endsWith("]") ? OO.hostname.slice(1, -1) : OO.hostname,
                "server.port": Number(OO.port) || Dt[OO.protocol],
                "url.scheme": OO.protocol.slice(0, -1),
                "url.template": (yO = OO.pathname, yO.split("/").map((OO => (OO => /^\d+$/.test(OO) || OO.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(OO))(OO) ? ":id" : OO)).join("/"))
              };
              var yO
            })(VO) : {}), QO ? {
              "http.response.status_code": QO
            } : {}), wO ? {
              "error.type": wO
            } : {}), null === (dO = HO.attributes) || void 0 === dO ? void 0 : dO.call(HO, tO, {
              status: QO,
              durationMs: hO
            }));
          null === (BO = OO.metrics) || void 0 === BO || BO.histogram(gO, hO, {
            unit: "ms",
            attributes: bO
          })
        } catch (OO) {
          wt.error("Failed to record network metric", OO)
        }
      },
      ct = () => {},
      Ft = (OO, yO) => KE(null == Ay ? void 0 : Ay.fetch) ? dV(Ay, "fetch", (EO => function() {
        for (var kO = arguments.length, LO = new Array(kO), zO = 0; zO < kO; zO++) LO[zO] = arguments[zO];
        const nO = bt(),
          dO = EO.apply(this, LO);
        if (!yO()) return dO;
        try {
          var BO, HO, QO;
          const [EO, kO] = LO, zO = Rt(null !== (BO = null !== (HO = null == kO ? void 0 : kO.method) && void 0 !== HO ? HO : null == EO ? void 0 : EO.method) && void 0 !== BO ? BO : "GET", null !== (QO = null == EO ? void 0 : EO.url) && void 0 !== QO ? QO : EO);
          return dO.then((EO => (Kt(OO, zO, null == EO ? void 0 : EO.status, nO, yO, void 0, !0), EO)), (EO => {
            throw Kt(OO, zO, void 0, nO, yO, EO), EO
          }))
        } catch (OO) {
          return wt.error("Failed to observe fetch", OO), dO
        }
      })) : ct,
      ft = (OO, yO) => {
        var EO;
        const kO = null == Ay || null === (EO = Ay.XMLHttpRequest) || void 0 === EO ? void 0 : EO.prototype;
        if (!kO) return ct;
        const LO = new WeakMap,
          zO = dV(kO, "open", (OO => function() {
            for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
            try {
              (() => fQ.has(this))() || LO.set(this, Rt(EO[0], EO[1]))
            } catch (OO) {
              wt.error("Failed to observe XHR open", OO)
            }
            return OO.apply(this, EO)
          })),
          nO = dV(kO, "send", (EO => function() {
            let kO;
            try {
              const EO = LO.get(this);
              if (EO && yO()) {
                const LO = bt();
                kO = () => {
                  this.removeEventListener("loadend", kO), Kt(OO, EO, this.status, LO, yO)
                }, Sn(this, "loadend", kO)
              }
            } catch (OO) {
              wt.error("Failed to observe XHR send", OO)
            }
            try {
              for (var zO = arguments.length, nO = new Array(zO), dO = 0; dO < zO; dO++) nO[dO] = arguments[dO];
              return EO.apply(this, nO)
            } catch (OO) {
              throw kO && this.removeEventListener("loadend", kO), OO
            }
          }));
        return () => {
          zO(), nO()
        }
      },
      Gt = new WeakMap,
      Zt = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      vt = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function Jt(OO) {
      if (OO) return !0 === OO ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== OO.intent,
        model: !1 !== OO.model
      }
    }

    function pt(OO, yO) {
      return {}.hasOwnProperty.call(OO, yO)
    }

    function mt(OO, yO) {
      const EO = Object.create(OO);
      return yO && Object.defineProperty(EO, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: yO
      }), EO
    }

    function jt(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!GE(OO)) return;
      const kO = OO.trim();
      return kO ? (EO ? function(OO, yO) {
        return function(OO) {
          return OO.length >= 10240 && (pz.test(OO) || function(OO) {
            const yO = sz.exec(OO);
            if (!yO) return !1;
            let EO;
            try {
              EO = decodeURIComponent(OO.slice(yO[0].length))
            } catch (OO) {
              return !1
            }
            return oz.test(EO.replace(/[\r\n]/g, ""))
          }(OO) || jz.test(OO) && mz.test(OO))
        }(OO) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(OO, yO, EO) {
          const kO = 4 * EO.maxStringLength;
          if (OO.length > kO) {
            const LO = yO(OO.slice(0, function(OO, yO) {
              let EO = yO;
              for (; EO > 0 && !uz.test(OO[EO - 1]);) EO--;
              return EO
            }(OO, kO)));
            if (LO.length >= 2 * EO.maxStringLength) return LO + EO.truncationSuffix
          }
          return yO(OO)
        }(OO, (OO => function(OO) {
          return Bn(OO, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(OO) {
          let yO = OO.replace(az, " ");
          return yO = yO.replace(Cz, Jz), yO = yO.replace(Pz, Jz), yO = yO.replace(rz, `$1${Jz}`), yO = yO.replace(Az, hn), yO = yO.replace(Wz, Jz), yO = yO.replace(Sz, `$1${Jz}`), yO = yO.replace(Mz, `$1${Jz}`), yO
        }(Hn(OO)))), yO)
      }(kO, vt) : kO).slice(0, yO) : void 0
    }

    function st(OO) {
      try {
        return cE(OO) && !0 === OO.isError
      } catch (OO) {
        return !1
      }
    }
    const ot = {
        featureFlags: class extends rV {
          constructor(OO) {
            const yO = new AV(OO.config, OO._shouldDisableFlags());
            super(yO), this.name = fh, this._instance = OO, this._mutableConfigSource = yO
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(OO, yO) {
            this._mutableConfigSource.update(OO, yO), this._onConfigUpdated()
          }
        }
      },
      it = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var OO;
            return !!(null === (OO = this._lazyLoadedSessionRecording) || void 0 === OO ? void 0 : OO.isStarted)
          }
          get status() {
            var OO, yO;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (OO = null === (yO = this._lazyLoadedSessionRecording) || void 0 === yO ? void 0 : yO.status) && void 0 !== OO ? OO : this._recordingStatus
          }
          constructor(OO) {
            if (this._instance = OO, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = gV, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var OO, yO;
                if (!(null == My ? void 0 : My.visibilityState) || "visible" === My.visibilityState) return !0;
                const EO = null == Ay || null === (OO = Ay.performance) || void 0 === OO || null === (yO = OO.getEntriesByType) || void 0 === yO ? void 0 : yO.call(OO, "visibility-state");
                return !(null == EO ? void 0 : EO.length) || EO.some((OO => "visible" === OO.name))
              })(), this._onVisibilityChange = () => {
                var OO, yO;
                "visible" === (null == My ? void 0 : My.visibilityState) && (this._documentWasEverVisible = !0, null === (OO = this._lazyLoadedSessionRecording) || void 0 === OO || null === (yO = OO.setDocumentWasEverVisible) || void 0 === yO || yO.call(OO, !0))
              }, !this._instance.sessionManager) throw bV.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == My ? void 0 : My.addEventListener) && Sn(My, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: OO = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var yO;
            this._sessionRecordingDisposed = !0, null == My || null === (yO = My.removeEventListener) || void 0 === yO || yO.call(My, "visibilitychange", this._onVisibilityChange), OO ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var OO;
            const yO = !!(null === (OO = this._instance.get_property("$session_recording_remote_config")) || void 0 === OO ? void 0 : OO.enabled),
              EO = !this._config.disable_session_recording,
              kO = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return Ay && yO && EO && !kO
          }
          startIfEnabledOrStop(OO) {
            var yO;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (yO = this._lazyLoadedSessionRecording) || void 0 === yO ? void 0 : yO.isStarted)) return;
            const EO = !fE(Object.assign) && !fE(Array.from);
            this._isRecordingEnabled && EO ? (this._lazyLoadAndStart(OO), bV.info("starting")) : (this._recordingStatus = gV, this.stopRecording())
          }
          _lazyLoadAndStart(OO) {
            var yO, EO;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = wV), (null == dE || null === (yO = dE.__PosthogExtensions__) || void 0 === yO || null === (yO = yO.rrweb) || void 0 === yO ? void 0 : yO.record) && (null === (EO = dE.__PosthogExtensions__) || void 0 === EO ? void 0 : EO.initSessionRecording)) this._onScriptLoaded(OO);
              else {
                var kO, LO;
                const yO = this._instance.sessionManager;
                null === (kO = dE.__PosthogExtensions__) || void 0 === kO || null === (LO = kO.loadExternalDependency) || void 0 === LO || LO.call(kO, this._instance, this._scriptName, (EO => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === yO) return EO ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), bV.error("could not load recorder", EO)) : void this._onScriptLoaded(OO);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var OO, yO;
            null === (OO = this._persistFlagsOnSessionListener) || void 0 === OO || OO.call(this), this._persistFlagsOnSessionListener = void 0, null === (yO = this._lazyLoadedSessionRecording) || void 0 === yO || yO.stop()
          }
          _discardRecording() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var yO, EO;
            null === (yO = this._persistFlagsOnSessionListener) || void 0 === yO || yO.call(this), this._persistFlagsOnSessionListener = void 0, null === (EO = this._lazyLoadedSessionRecording) || void 0 === EO || EO.discard({
              discardProducerEvents: OO
            })
          }
          _resetSampling() {
            var OO, yO;
            null === (OO = this._persistence) || void 0 === OO || OO.unregister("$session_is_sampled"), null === (yO = this._persistence) || void 0 === yO || yO.unregister("$replay_sample_rate")
          }
          _validateSampleRate(OO, yO) {
            if (JE(OO)) return null;
            const EO = pE(OO) ? OO : parseFloat(OO);
            return "number" != typeof(kO = EO) || !Number.isFinite(kO) || 0 > kO || kO > 1 ? (bV.warn(`${yO} must be between 0 and 1. Ignoring invalid value:`, OO), null) : EO;
            var kO
          }
          _persistRemoteConfig(OO) {
            if (this._persistence) {
              var yO, EO;
              const kO = this._persistence,
                LO = () => {
                  var yO;
                  const EO = !1 === OO.sessionRecording ? void 0 : OO.sessionRecording,
                    LO = this._validateSampleRate(null === (yO = this._config.session_recording) || void 0 === yO ? void 0 : yO.sampleRate, "session_recording.sampleRate"),
                    zO = this._validateSampleRate(null == EO ? void 0 : EO.sampleRate, "remote config sampleRate"),
                    nO = null != LO ? LO : zO;
                  JE(nO) && this._resetSampling();
                  const dO = null == EO ? void 0 : EO.minimumDurationMilliseconds;
                  kO.register({
                    [aO]: RL(RL({
                      cache_timestamp: Date.now(),
                      enabled: !!EO
                    }, EO), {}, {
                      networkPayloadCapture: RL({
                        capturePerformance: OO.capturePerformance
                      }, null == EO ? void 0 : EO.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == EO ? void 0 : EO.recordCanvas,
                        fps: null == EO ? void 0 : EO.canvasFps,
                        quality: null == EO ? void 0 : EO.canvasQuality
                      },
                      sampleRate: nO,
                      minimumDurationMilliseconds: fE(dO) ? null : dO,
                      endpoint: null == EO ? void 0 : EO.endpoint,
                      triggerMatchType: null == EO ? void 0 : EO.triggerMatchType,
                      masking: null == EO ? void 0 : EO.masking,
                      urlTriggers: null == EO ? void 0 : EO.urlTriggers,
                      version: null == EO ? void 0 : EO.version,
                      triggerGroups: null == EO ? void 0 : EO.triggerGroups
                    })
                  })
                };
              LO(), null === (yO = this._persistFlagsOnSessionListener) || void 0 === yO || yO.call(this), this._persistFlagsOnSessionListener = null === (EO = this._instance.sessionManager) || void 0 === EO ? void 0 : EO.onSessionId(LO)
            }
          }
          onRemoteConfig(OO) {
            const yO = OO.ok ? OO.config : void 0;
            return yO && "sessionRecording" in yO ? !1 === yO.sessionRecording ? (this._persistRemoteConfig(yO), void this._discardRecording()) : (this._persistRemoteConfig(yO), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [jy]: !0
            }), bV.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(OO) {
            let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var EO;
            (null === (EO = this._lazyLoadedSessionRecording) || void 0 === EO ? void 0 : EO.log) ? this._lazyLoadedSessionRecording.log(OO, yO): bV.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var OO, yO;
            const EO = null === (OO = this._instance) || void 0 === OO || null === (OO = OO.persistence) || void 0 === OO ? void 0 : OO.get_property(aO);
            return (null == EO || null === (yO = EO.scriptConfig) || void 0 === yO ? void 0 : yO.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const OO = this._instance.get_property(aO);
            if (!OO) return !1;
            let yO;
            try {
              yO = "object" == typeof OO ? OO : JSON.parse(OO)
            } catch (OO) {
              return bV.warn("persisted remote config for session recording is invalid and will be ignored", OO), !1
            }
            return !JE(yO.cache_timestamp) && 36e5 >= Date.now() - yO.cache_timestamp
          }
          _onScriptLoaded(OO) {
            var yO, EO, kO;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (yO = dE.__PosthogExtensions__) || void 0 === yO ? void 0 : yO.initSessionRecording)) return bV.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [my]: !0
              });
              var LO;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (LO = dE.__PosthogExtensions__) || void 0 === LO ? void 0 : LO.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", bV.info("persisted remote config is stale, requesting fresh config before starting"), void new XH(this._instance).load()
              }
              this._recordingStatus = wV, null === (EO = (kO = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === EO || EO.call(kO, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(OO)
            } else this._recordingStatus = gV
          }
          onRRwebEmit(OO) {
            var yO, EO;
            null === (yO = this._lazyLoadedSessionRecording) || void 0 === yO || null === (EO = yO.onRRwebEmit) || void 0 === EO || EO.call(yO, OO)
          }
          overrideLinkedFlag() {
            var OO, yO;
            this._lazyLoadedSessionRecording || null === (yO = this._persistence) || void 0 === yO || yO.register({
              $replay_override_linked_flag: !0
            }), null === (OO = this._lazyLoadedSessionRecording) || void 0 === OO || OO.overrideLinkedFlag()
          }
          overrideSampling() {
            var OO, yO;
            this._lazyLoadedSessionRecording || null === (yO = this._persistence) || void 0 === yO || yO.register({
              $replay_override_sampling: !0
            }), null === (OO = this._lazyLoadedSessionRecording) || void 0 === OO || OO.overrideSampling()
          }
          overrideTrigger(OO) {
            var yO, EO;
            this._lazyLoadedSessionRecording || null === (EO = this._persistence) || void 0 === EO || EO.register({
              ["url" === OO ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (yO = this._lazyLoadedSessionRecording) || void 0 === yO || yO.overrideTrigger(OO)
          }
          get sdkDebugProperties() {
            var OO;
            const yO = {};
            for (const kO of DV) {
              var EO;
              const OO = null === (EO = this._instance.sessionPersistence) || void 0 === EO ? void 0 : EO.get_property(kO);
              fE(OO) || (yO[kO] = OO)
            }
            return RL(RL({}, yO), (null === (OO = this._lazyLoadedSessionRecording) || void 0 === OO ? void 0 : OO.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(OO, yO) {
            var EO;
            return !!(null === (EO = this._lazyLoadedSessionRecording) || void 0 === EO ? void 0 : EO.tryAddCustomEvent(OO, yO))
          }
          flushBeforeIdentityReset() {
            var OO, yO;
            null === (OO = this._lazyLoadedSessionRecording) || void 0 === OO || null === (yO = OO.flushBeforeIdentityReset) || void 0 === yO || yO.call(OO)
          }
        }
      },
      lt = {
        autocapture: class extends EV {
          constructor(OO) {
            super(new kV(OO)), this.instance = OO
          }
        },
        historyAutocapture: class {
          constructor(OO) {
            this._isFlushingPageview = !1, this._instance = OO, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const OO = this._getCaptureOptions();
            return !!(OO.path || OO.search || this._shouldCaptureHashChanges(OO))
          }
          startIfEnabled() {
            this.isEnabled && (Nn.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, Nn.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            Ay && Ay.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(OO) {
            var yO;
            if (!Ay || (null === (yO = Ay.history[OO]) || void 0 === yO ? void 0 : yO.__posthog_wrapped__)) return;
            const EO = this;
            dV(Ay.history, OO, (yO => function(kO, LO, zO) {
              var nO;
              EO._isUrlChanging(zO) && EO._flushPendingPageview(), yO.call(this, kO, LO, zO), EO._capturePageview(OO, !EO._isFlushingPageview && "popstate" !== (null == Ay || null === (nO = Ay.event) || void 0 === nO ? void 0 : nO.type))
            }))
          }
          _getCurrentLocation() {
            const OO = null == Ay ? void 0 : Ay.location;
            if (null == OO ? void 0 : OO.pathname) return {
              pathname: OO.pathname,
              search: OO.search,
              hash: OO.hash
            }
          }
          _getCaptureOptions() {
            const OO = this._instance.config.capture_pageview;
            return "history_change" === OO ? {
              path: !0
            } : cE(OO) ? OO : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(OO) {
            const yO = this._getCaptureOptions(),
              EO = this._lastLocation;
            return !(!EO || !(yO.path && OO.pathname !== EO.pathname || yO.search && OO.search !== EO.search || this._shouldCaptureHashChanges(yO) && OO.hash !== EO.hash))
          }
          _capturePageview(OO) {
            let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              yO || this._flushPendingPageview();
              const EO = this._getCurrentLocation();
              if (!EO) return;
              if (this._hasLocationChanged(EO)) {
                const EO = () => this._instance.capture(Cy, {
                  navigation_type: OO
                });
                yO ? (this._pendingPageview = EO, Promise.resolve().then((() => this._flushPendingPageview()))) : EO()
              }
              this._lastLocation = EO
            } catch (yO) {
              Nn.error(`Error capturing ${OO} pageview`, yO)
            }
          }
          _isUrlChanging(OO) {
            var yO, EO;
            return !(JE(OO) || !Ay) && (null === (yO = XB(String(OO))) || void 0 === yO ? void 0 : yO.href) !== (null === (EO = Ay.location) || void 0 === EO ? void 0 : EO.href)
          }
          _flushPendingPageview() {
            const OO = this._pendingPageview;
            if (OO) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                OO()
              } catch (OO) {
                Nn.error("Error capturing deferred pageview", OO)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const OO = () => {
              this._capturePageview("popstate")
            };
            Sn(Ay, "popstate", OO), this._popstateListener = () => {
              Ay && Ay.removeEventListener("popstate", OO)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const OO = () => {
              this._capturePageview("hashchange")
            };
            Sn(Ay, "hashchange", OO), this._hashchangeListener = () => {
              Ay && Ay.removeEventListener("hashchange", OO)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(OO) {
            var yO;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = OO, this._enabledServerSide = !!(null === (yO = this.instance.persistence) || void 0 === yO ? void 0 : yO.props[lO]), this.rageclicks = new eh(OO.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let OO = 5e3;
            return cE(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (OO = this._config.capture_heatmaps.flush_interval_milliseconds), OO
          }
          get isEnabled() {
            return JE(this._config.capture_heatmaps) ? JE(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              UV.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var OO;
              clearInterval(null !== (OO = this._flushInterval) && void 0 !== OO ? OO : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(OO) {
            if (!OO.ok) return;
            const yO = OO.config;
            if (!("heatmaps" in yO)) return;
            const EO = !!yO.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [lO]: EO
            }), this._enabledServerSide = EO, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const OO = this._buffer;
            return this._buffer = void 0, OO
          }
          _onDeadClick(OO) {
            RV(OO.originalEvent) && this._onClick(OO.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == My ? void 0 : My.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            Ay && My && (this._flushHandler = this._flush.bind(this), Sn(Ay, ay, this._flushHandler), this._onClickHandler = OO => this._onClick(OO || (null == Ay ? void 0 : Ay.event)), Sn(My, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = OO => this._onMouseMove(OO || (null == Ay ? void 0 : Ay.event)), Sn(My, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new vB(this.instance, GB, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), Sn(My, cO, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var OO;
            Ay && My && (this._flushHandler && Ay.removeEventListener(ay, this._flushHandler), this._onClickHandler && My.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && My.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && My.removeEventListener(cO, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (OO = this._deadClicksCapture) || void 0 === OO || OO.stop(), this._initialized = !1)
          }
          _getProperties(OO, yO) {
            const EO = this.instance.scrollManager.scrollY(),
              kO = this.instance.scrollManager.scrollX(),
              LO = this.instance.scrollManager.scrollElement(),
              zO = function(OO, yO, EO) {
                let kO = OO;
                for (; kO && sd(kO) && !od(kO, "body");) {
                  if (kO === EO) return !1;
                  let dO;
                  try {
                    var LO, zO, nO;
                    dO = null === (LO = null !== (zO = null === (nO = kO.ownerDocument) || void 0 === nO ? void 0 : nO.defaultView) && void 0 !== zO ? zO : Ay) || void 0 === LO ? void 0 : LO.getComputedStyle(kO).position
                  } catch (OO) {
                    return !1
                  }
                  if (VE(yO, dO)) return !0;
                  kO = rd(kO)
                }
                return !1
              }(Yd(OO), ["fixed", "sticky"], LO);
            return {
              x: OO.clientX + (zO ? 0 : kO),
              y: OO.clientY + (zO ? 0 : EO),
              target_fixed: zO,
              type: yO
            }
          }
          _onClick(OO) {
            let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var EO;
            if (jd(OO.target) || !RV(OO)) return;
            const kO = this._getProperties(OO, yO);
            (null === (EO = this.rageclicks) || void 0 === EO ? void 0 : EO.isRageClick(OO.clientX, OO.clientY, (new Date).getTime())) && nB(Yd(OO), this.instance.config.rageclick) && this._capture(RL(RL({}, kO), {}, {
              type: "rageclick"
            })), this._capture(kO)
          }
          _onMouseMove(OO) {
            !jd(OO.target) && RV(OO) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(OO, "mousemove"))
            }), 500))
          }
          _capture(OO) {
            if (!Ay) return;
            const yO = this._config.disable_capture_url_hashes ? hL(Ay.location.href) : Ay.location.href,
              EO = this._config.custom_personal_data_properties,
              kO = this._config.mask_personal_data_properties ? [...rB, ...EO || []] : [],
              LO = CB(yO, kO, AB);
            this._buffer = this._buffer || {}, this._buffer[LO] || (this._buffer[LO] = []), this._buffer[LO].push(OO)
          }
          _flush() {
            this._buffer && !FE(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: vB,
        webVitalsAutocapture: class {
          constructor(OO) {
            var yO;
            this._instance = OO, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", RL({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((OO, yO) => RL(RL({}, OO), {}, {
                [`$web_vitals_${yO.name}_event`]: RL({}, yO),
                [`$web_vitals_${yO.name}_value`]: yO.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = OO => {
              var yO;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, JE(null == OO ? void 0 : OO.name) || JE(null == OO ? void 0 : OO.value)) return void HV.error("Invalid metric received", OO);
              const EO = "string" == typeof OO.navigationURL ? OO.navigationURL : void 0,
                kO = this._maskedURL(EO);
              if (fE(kO)) return;
              const LO = pE(OO.navigationId) || "string" == typeof OO.navigationId ? `navigation:${OO.navigationId}` : `url:${kO}`;
              if (this._maxAllowedValue && OO.value >= this._maxAllowedValue) return void HV.error("Ignoring metric with value >= " + this._maxAllowedValue, OO);
              this._buffer.navigationKey !== LO && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), fE(this._buffer.navigationKey) && (this._buffer.navigationKey = LO, this._buffer.url = kO), this._buffer.firstMetricTimestamp = fE(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const zO = null === (yO = this._instance.sessionManager) || void 0 === yO ? void 0 : yO.checkAndGetSessionAndWindowId(!0),
                nO = RL(RL(RL({}, OO), EO ? {
                  navigationURL: kO
                } : {}), {}, {
                  $current_url: kO,
                  timestamp: Date.now()
                });
              if (delete nO.entries, cE(OO.attribution) && this.attributionMetrics.indexOf(OO.name) > -1) {
                const yO = {};
                for (const EO of tV) {
                  const kO = "url" === EO && "string" == typeof OO.attribution[EO] ? this._maskedURL(OO.attribution[EO]) : OO.attribution[EO];
                  fE(kO) || (yO[EO] = kO)
                }
                nO.attribution = yO
              } else delete nO.attribution;
              fE(zO) || (nO.$session_id = zO.sessionId, nO.$window_id = zO.windowId), this._buffer.metrics.push(nO), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let OO, yO, EO, kO, LO = !1;
              const zO = dE.__PosthogExtensions__,
                nO = null == zO ? void 0 : zO.postHogWebVitalsCallbacksByFlavor,
                dO = (null == nO ? void 0 : nO[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && fE(nO) ? null == zO ? void 0 : zO.postHogWebVitalsCallbacks : void 0);
              if (!fE(dO)) {
                const zO = dO.withoutAttribution,
                  nO = this.attributionMetrics;
                LO = !fE(zO), OO = nO.indexOf("LCP") > -1 ? dO.onLCP : (null == zO ? void 0 : zO.onLCP) || dO.onLCP, yO = nO.indexOf("CLS") > -1 ? dO.onCLS : (null == zO ? void 0 : zO.onCLS) || dO.onCLS, EO = nO.indexOf("FCP") > -1 ? dO.onFCP : (null == zO ? void 0 : zO.onFCP) || dO.onFCP, kO = nO.indexOf("INP") > -1 ? dO.onINP : (null == zO ? void 0 : zO.onINP) || dO.onINP
              }
              if (!(OO && yO && EO && kO)) return void HV.error("web vitals callbacks not loaded - not starting");
              const BO = {
                  reportSoftNavs: this.useSoftNavs
                },
                HO = LO && this.attributionMetrics.indexOf("INP") > -1 ? RL(RL({}, BO), {}, {
                  includeProcessedEventEntries: !1
                }) : BO;
              this.allowedMetrics.indexOf("LCP") > -1 && OO(this._addToBuffer.bind(this), BO), this.allowedMetrics.indexOf("CLS") > -1 && yO(this._addToBuffer.bind(this), BO), this.allowedMetrics.indexOf("FCP") > -1 && EO(this._addToBuffer.bind(this), BO), this.allowedMetrics.indexOf("INP") > -1 && kO(this._addToBuffer.bind(this), HO), this._initialized = !0
            }, this._enabledServerSide = !!(null === (yO = this._instance.persistence) || void 0 === yO ? void 0 : yO.props[xO]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var OO, yO;
            const EO = cE(this._perfConfig) ? null === (OO = this._perfConfig) || void 0 === OO ? void 0 : OO.web_vitals_allowed_metrics : void 0;
            return JE(EO) ? (null === (yO = this._instance.persistence) || void 0 === yO ? void 0 : yO.props.$web_vitals_allowed_metrics) || hV : EO
          }
          get flushToCaptureTimeoutMs() {
            return (cE(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const OO = cE(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return jE(OO) ? OO ? hV : [] : RE(OO) ? OO : VV
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const OO = cE(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != OO && OO
          }
          get _maxAllowedValue() {
            const OO = cE(this._perfConfig) && pE(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : QV;
            return OO > 0 && 6e4 >= OO ? QV : OO
          }
          get isEnabled() {
            const OO = null == OE ? void 0 : OE.protocol;
            if ("http:" !== OO && "https:" !== OO) return HV.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const yO = cE(this._perfConfig) ? this._perfConfig.web_vitals : jE(this._perfConfig) ? this._perfConfig : void 0;
            return jE(yO) ? yO : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (HV.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(OO) {
            if (!OO.ok) return;
            const yO = OO.config;
            if (!("capturePerformance" in yO)) return;
            const EO = cE(yO.capturePerformance) && !!yO.capturePerformance.web_vitals,
              kO = cE(yO.capturePerformance) ? yO.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [xO]: EO
            }), this._instance.persistence.register({
              [XO]: kO
            })), this._enabledServerSide = EO, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(OO) {
            var yO;
            const EO = dE.__PosthogExtensions__,
              kO = this._callbackFlavor,
              LO = null == EO ? void 0 : EO.postHogWebVitalsCallbacksByFlavor;
            (null == LO ? void 0 : LO[kO]) || "web-vitals" === kO && fE(LO) && (null == EO ? void 0 : EO.postHogWebVitalsCallbacks) ? OO() : null == EO || null === (yO = EO.loadExternalDependency) || void 0 === yO || yO.call(EO, this._instance, kO, (yO => {
              yO ? HV.error("failed to load script", yO) : OO()
            }))
          }
          _maskedURL(OO) {
            const yO = OO || (null == Ay ? void 0 : Ay.location.href);
            if (!yO) return void HV.error("Could not determine current URL");
            const EO = this._instance.config.disable_capture_url_hashes ? hL(yO) : yO,
              kO = this._instance.config.custom_personal_data_properties,
              LO = this._instance.config.mask_personal_data_properties ? [...rB, ...kO || []] : [];
            return CB(EO, LO, AB)
          }
        }
      },
      Tt = {
        exceptionObserver: class {
          constructor(OO) {
            var yO;
            this._startCapturing = () => {
              var OO;
              if (!Ay || !this.isEnabled || !(null === (OO = dE.__PosthogExtensions__) || void 0 === OO ? void 0 : OO.errorWrappingFunctions)) return;
              const yO = dE.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                EO = dE.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                kO = dE.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = yO(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = EO(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = kO(this.captureException.bind(this)))
              } catch (OO) {
                LV.error("failed to start", OO), this._stopCapturing()
              }
            }, this._instance = OO, this._remoteEnabled = !!(null === (yO = this._instance.persistence) || void 0 === yO ? void 0 : yO.props[TO]), this._rateLimiter = new WE(RL(RL({}, function() {
              let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var yO, EO, kO, LO;
              return {
                refillRate: null !== (yO = null !== (EO = OO.exceptionRateLimiterRefillRate) && void 0 !== EO ? EO : OO.__exceptionRateLimiterRefillRate) && void 0 !== yO ? yO : 1,
                bucketSize: null !== (kO = null !== (LO = OO.exceptionRateLimiterBucketSize) && void 0 !== LO ? LO : OO.__exceptionRateLimiterBucketSize) && void 0 !== kO ? kO : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: LV
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const OO = this._instance.config.capture_exceptions;
            let yO = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return cE(OO) ? yO = RL(RL({}, yO), OO) : (fE(OO) ? this._remoteEnabled : OO) && (yO = RL(RL({}, yO), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), yO
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (LV.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(OO) {
            var yO, EO, kO;
            (null === (yO = dE.__PosthogExtensions__) || void 0 === yO ? void 0 : yO.errorWrappingFunctions) ? OO(): null === (EO = dE.__PosthogExtensions__) || void 0 === EO || null === (kO = EO.loadExternalDependency) || void 0 === kO || kO.call(EO, this._instance, "exception-autocapture", (yO => {
              if (yO) return LV.error("failed to load script", yO);
              OO()
            }))
          }
          _stopCapturing() {
            var OO, yO, EO;
            null === (OO = this._unwrapOnError) || void 0 === OO || OO.call(this), this._unwrapOnError = void 0, null === (yO = this._unwrapUnhandledRejection) || void 0 === yO || yO.call(this), this._unwrapUnhandledRejection = void 0, null === (EO = this._unwrapConsoleError) || void 0 === EO || EO.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(OO) {
            if (!OO.ok) return;
            const yO = OO.config;
            "autocaptureExceptions" in yO && (this._remoteEnabled = !!yO.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [TO]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(OO) {
            try {
              var yO, EO, kO;
              const LO = null !== (yO = null == OO || null === (EO = OO.$exception_list) || void 0 === EO || null === (EO = EO[0]) || void 0 === EO ? void 0 : EO.type) && void 0 !== yO ? yO : "Exception";
              if (this._rateLimiter.consumeRateLimit(LO)) return void LV.info("Skipping exception capture because of client rate limiting.", {
                exception: LO
              });
              null === (kO = this._instance.exceptions) || void 0 === kO || kO.sendExceptionEvent(OO)
            } catch (OO) {}
          }
        },
        exceptions: class {
          constructor(OO) {
            var yO, EO;
            this._suppressionRules = [], this._errorPropertiesBuilder = new vL([new WL, new zz, new eL, new AL, new kz, new Ez, new ML, new Lz], function(OO) {
              for (var yO = arguments.length, EO = new Array(yO > 1 ? yO - 1 : 0), kO = 1; kO < yO; kO++) EO[kO - 1] = arguments[kO];
              return function(yO) {
                let kO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const LO = [],
                  zO = yO.split("\n"),
                  nO = Math.min(zO.length, kO + 1e3),
                  dO = [];
                for (let QO = kO; nO > QO; QO++) {
                  const yO = zO[QO];
                  if (yO.length > 1024) continue;
                  const kO = NL.test(yO) ? yO.replace(NL, "$1") : yO;
                  if (!kO.match(/\S*Error: /)) {
                    for (const yO of EO) {
                      const EO = yO(kO, OO);
                      if (EO) {
                        LO.push(EO);
                        const OO = YL(LO);
                        if (OO) {
                          for (let yO = dO.length - 1; yO >= 0; yO--) {
                            const EO = dO[yO];
                            if (OO.start >= EO.start + EO.length) break;
                            dO.pop()
                          }
                          dO.push(OO)
                        }
                        break
                      }
                    }
                    if (PL(LO, dO) >= 50) break
                  }
                }
                const BO = [...dO].sort(((OO, yO) => yO.start - OO.start)),
                  HO = BO[BO.length - 1];
                if (HO) {
                  const OO = aL(LO, HO);
                  LO.splice(HO.start - OO, OO);
                  for (const yO of BO) yO.start -= OO
                }
                for (const OO of BO) XL(LO, OO);
                return dO.some((OO => 0 === OO.start && LO.length === OO.length)) && function(OO) {
                    const yO = OO.map((OO => `${OO.function}|${OO.filename}|${OO.lineno}|${OO.colno}|${OO.module}`));
                    let EO = 0;
                    for (let kO = 1; yO.length > kO; kO++) rL(yO, kO, EO) && (EO = kO);
                    OO.push(...OO.splice(0, EO))
                  }(LO),
                  function(OO) {
                    if (!OO.length) return [];
                    const yO = Array.from(OO);
                    return yO.reverse(), yO.slice(0, 50).map((OO => {
                      return RL(RL({}, OO), {}, {
                        filename: OO.filename || (EO = yO, EO[EO.length - 1] || {}).filename,
                        function: OO.function || "?"
                      });
                      var EO
                    }))
                  }(LO)
              }
            }("web:javascript", TL, xL)), this._instance = OO, this._suppressionRules = null !== (yO = null === (EO = this._instance.persistence) || void 0 === EO ? void 0 : EO.get_property("$error_tracking_suppression_rules")) && void 0 !== yO ? yO : [], this._exceptionStepsConfig = Qz(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new hz(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = Qz(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(OO) {
            var yO, EO, kO;
            if (!OO.ok) return;
            const LO = OO.config;
            if (!("errorTracking" in LO)) return;
            const zO = null !== (yO = null === (EO = LO.errorTracking) || void 0 === EO ? void 0 : EO.suppressionRules) && void 0 !== yO ? yO : [],
              nO = null === (kO = LO.errorTracking) || void 0 === kO ? void 0 : kO.captureExtensionExceptions;
            this._suppressionRules = zO, this._instance.persistence && this._instance.persistence.register({
              [uO]: this._suppressionRules,
              [qO]: nO
            })
          }
          get _captureExtensionExceptions() {
            var OO;
            const yO = !!this._instance.get_property(qO),
              EO = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (OO = null != EO ? EO : yO) && void 0 !== OO && OO
          }
          buildProperties(OO, yO) {
            return this._errorPropertiesBuilder.buildFromUnknown(OO, {
              syntheticException: null == yO ? void 0 : yO.syntheticException,
              mechanism: {
                handled: null == yO ? void 0 : yO.handled
              }
            })
          }
          addExceptionStep(OO, yO) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!GE(OO) || 0 === OO.trim().length) return void SV.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: EO,
                droppedKeys: kO
              } = function(OO) {
                if (!OO) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const yO = [];
                return {
                  sanitizedProperties: Object.keys(OO).reduce(((EO, kO) => Bz.has(kO) ? (yO.push(kO), EO) : (EO[kO] = OO[kO], EO)), {}),
                  droppedKeys: yO
                }
              }(this._coerceExceptionStepProperties(yO));
              kO.length > 0 && SV.warn("Ignoring reserved exception step fields", {
                droppedKeys: kO
              }), this._exceptionStepsBuffer.add(RL({
                [nz]: OO,
                [dz]: (new Date).toISOString()
              }, EO))
            } catch (OO) {
              SV.error("Failed to add exception step. Ignoring breadcrumb.", OO)
            }
          }
          sendExceptionEvent(OO) {
            try {
              const yO = OO.$exception_list;
              if (this._isExceptionList(yO)) {
                if (this._matchesSuppressionRule(yO)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void SV.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(yO)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void SV.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(yO)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void SV.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(yO)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void SV.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const EO = this._exceptionStepsConfig.enabled && JE(OO.$exception_steps) ? this._addBufferedExceptionSteps(OO) : OO,
                kO = function() {
                  if ("u" > typeof process) {
                    var OO;
                    const yO = null === (OO = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === OO ? void 0 : OO.trim();
                    if (yO) return yO
                  }
                  const yO = globalThis._posthogReleaseId;
                  return "string" == typeof yO && yO.length > 0 ? yO : void 0
                }();
              kO && (EO.$release_id = kO);
              try {
                const OO = this._instance.capture("$exception", EO, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return OO && this._exceptionStepsBuffer.clear(), OO
              } catch (OO) {
                return eV(OO) || SV.error("Failed to capture exception event. Dropping this exception.", OO), void this._exceptionStepsBuffer.clear()
              }
            } catch (OO) {
              return void(eV(OO) || SV.error("Failed to process exception event. Ignoring this exception.", OO))
            }
          }
          _addBufferedExceptionSteps(OO) {
            try {
              const yO = this._exceptionStepsBuffer.getAttachable();
              return 0 === yO.length ? OO : RL(RL({}, OO), {}, {
                $exception_steps: yO
              })
            } catch (LO) {
              return SV.error("Failed to read buffered exception steps. Capturing exception without steps.", LO), OO
            }
          }
          _addDroppedExceptionStep(OO) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [nz]: OO,
              [dz]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(OO) {
            return cE(OO) ? RL({}, OO) : {}
          }
          _getExceptionStepsConfig() {
            var OO, yO;
            return null !== (OO = null === (yO = this._instance.config.error_tracking) || void 0 === yO ? void 0 : yO.exception_steps) && void 0 !== OO ? OO : {}
          }
          _matchesSuppressionRule(OO) {
            if (0 === OO.length) return !1;
            try {
              const yO = OO.reduce(((OO, yO) => {
                let {
                  type: EO,
                  value: kO
                } = yO;
                return GE(EO) && EO.length > 0 && OO.$exception_types.push(EO), GE(kO) && kO.length > 0 && OO.$exception_values.push(kO), OO
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((OO => {
                const EO = OO.values.map((OO => {
                  const EO = dh[OO.operator],
                    kO = yO[OO.key];
                  if (!EO || !kO) return !1;
                  const LO = RE(OO.value) ? OO.value : [OO.value];
                  return LO.length > 0 && EO(LO, kO)
                }));
                return "OR" === OO.type ? EO.some(Boolean) : EO.every(Boolean)
              }))
            } catch (OO) {
              return SV.warn("Failed to evaluate suppression rules. Capturing the exception.", OO), !1
            }
          }
          _isExtensionException(OO) {
            const yO = OO.flatMap((OO => {
                var yO, EO;
                return null !== (yO = null === (EO = OO.stacktrace) || void 0 === EO ? void 0 : EO.frames) && void 0 !== yO ? yO : []
              })),
              EO = yO.filter((OO => {
                let {
                  filename: yO
                } = OO;
                return !!yO && yt.some((OO => yO.startsWith(OO)))
              }));
            return 0 !== EO.length && (!EO.every((OO => {
              let {
                filename: yO
              } = OO;
              return !!yO && yO.startsWith(MV)
            })) || OO.some((OO => {
              let {
                type: yO,
                value: EO
              } = OO;
              return "NoResponse" === yO || GE(EO) && Ot.some((OO => {
                let {
                  value: yO,
                  exact: kO
                } = OO;
                return kO ? EO === yO : EO.includes(yO)
              }))
            })) && !yO.some((OO => {
              let {
                in_app: yO,
                filename: EO
              } = OO;
              return yO && !(null == EO ? void 0 : EO.startsWith(MV))
            })))
          }
          _isInjectedBrowserScriptException(OO) {
            return OO.some((OO => {
              let {
                value: yO
              } = OO;
              return GE(yO) && Et.some((OO => yO.includes(OO)))
            }))
          }
          _isPostHogException(OO) {
            if (OO.length > 0) {
              var yO, EO, kO, LO;
              const zO = null !== (yO = null === (EO = OO[0].stacktrace) || void 0 === EO ? void 0 : EO.frames) && void 0 !== yO ? yO : [],
                nO = zO[zO.length - 1];
              return null !== (kO = null == nO || null === (LO = nO.filename) || void 0 === LO ? void 0 : LO.includes("posthog.com/static")) && void 0 !== kO && kO
            }
            return !1
          }
          _isExceptionList(OO) {
            return !JE(OO) && RE(OO)
          }
        }
      },
      ut = RL({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(OO) {
            this._productTourManager = null, this._cachedTours = null, this._instance = OO
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(OO) {
            if (!OO.ok) return;
            const yO = OO.config;
            if ("productTours" in yO) {
              var EO, kO;
              if (this._persistence && this._persistence.register({
                  [IO]: !!yO.productTours
                }), !cV(this._instance)) return !this._productTourManager && JE(null === (EO = this._persistence) || void 0 === EO ? void 0 : EO.props.ph_product_tours) || KV.info("product tours disabled; stopping and clearing cached tours"), null === (kO = this._productTourManager) || void 0 === kO || kO.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && cV(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(OO) {
            var yO, EO, kO;
            (null === (yO = dE.__PosthogExtensions__) || void 0 === yO ? void 0 : yO.generateProductTours) ? OO(): null === (EO = dE.__PosthogExtensions__) || void 0 === EO || null === (kO = EO.loadExternalDependency) || void 0 === kO || kO.call(EO, this._instance, "product-tours", (yO => {
              yO ? KV.error("Could not load product tours script", yO) : OO()
            }))
          }
          _startProductTours() {
            var OO;
            !this._productTourManager && (null === (OO = dE.__PosthogExtensions__) || void 0 === OO ? void 0 : OO.generateProductTours) && (this._productTourManager = dE.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(OO) {
            let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (RE(this._cachedTours) && !yO) return void OO(this._cachedTours, {
              isLoaded: !0
            });
            const EO = this._persistence;
            if (EO) {
              const kO = EO.props[hy];
              if (RE(kO) && !yO) return this._cachedTours = kO, void OO(kO, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: yO => {
                if (!cV(this._instance)) return void OO([], {
                  isLoaded: !0
                });
                const kO = yO.statusCode;
                if (200 !== kO || !yO.json) {
                  const EO = `Product Tours API could not be loaded, status: ${kO}`;
                  return 0 === kO ? yO.error || KV.warn(EO) : KV.error(EO), void OO([], {
                    isLoaded: !1,
                    error: EO
                  })
                }
                const LO = RE(yO.json.product_tours) ? yO.json.product_tours : [];
                this._cachedTours = LO, EO && EO.register({
                  [hy]: LO
                }), OO(LO, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(OO) {
            JE(this._productTourManager) ? OO([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(OO)
          }
          showProductTour(OO) {
            var yO;
            null === (yO = this._productTourManager) || void 0 === yO || yO.showTourById(OO)
          }
          previewTour(OO) {
            this._productTourManager ? this._productTourManager.previewTour(OO) : this._loadScript((() => {
              var yO;
              this._startProductTours(), null === (yO = this._productTourManager) || void 0 === yO || yO.previewTour(OO)
            }))
          }
          dismissProductTour() {
            var OO;
            null === (OO = this._productTourManager) || void 0 === OO || OO.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var OO;
            null === (OO = this._productTourManager) || void 0 === OO || OO.nextStep()
          }
          previousStep() {
            var OO;
            null === (OO = this._productTourManager) || void 0 === OO || OO.previousStep()
          }
          clearCache() {
            var OO;
            this._cachedTours = null, null === (OO = this._persistence) || void 0 === OO || OO.unregister("ph_product_tours")
          }
          resetTour(OO) {
            var yO;
            null === (yO = this._productTourManager) || void 0 === yO || yO.resetTour(OO)
          }
          resetAllTours() {
            var OO;
            null === (OO = this._productTourManager) || void 0 === OO || OO.resetAllTours()
          }
          cancelPendingTour(OO) {
            var yO;
            null === (yO = this._productTourManager) || void 0 === yO || yO.cancelPendingTour(OO)
          }
        }
      }, ot),
      qt = {
        siteApps: class {
          constructor(OO) {
            this._instance = OO, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(OO, yO) {
            if (!yO) return;
            const EO = this.globalsForEvent(yO);
            this._bufferedInvocations.push(EO), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var OO;
            return null === (OO = dE._POSTHOG_REMOTE_CONFIG) || void 0 === OO || null === (OO = OO[this._instance.config.token]) || void 0 === OO ? void 0 : OO.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const OO = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                OO(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(OO) {
            var yO, EO, kO, LO, zO, nO, dO;
            if (!OO) throw new Error("Event payload is required");
            const BO = {},
              HO = this._instance.get_property("$groups") || [],
              QO = this._instance.get_property("$stored_group_properties") || {};
            for (const [tO, gO] of Object.entries(QO)) BO[tO] = {
              id: HO[tO],
              type: tO,
              properties: gO
            };
            const {
              $set_once: hO,
              $set: VO
            } = OO;
            return {
              event: RL(RL({}, vz(OO, FV)), {}, {
                properties: RL(RL(RL({}, OO.properties), VO ? {
                  $set: RL(RL({}, null !== (yO = null === (EO = OO.properties) || void 0 === EO ? void 0 : EO.$set) && void 0 !== yO ? yO : {}), VO)
                } : {}), hO ? {
                  $set_once: RL(RL({}, null !== (kO = null === (LO = OO.properties) || void 0 === LO ? void 0 : LO.$set_once) && void 0 !== kO ? kO : {}), hO)
                } : {}),
                elements_chain: null !== (zO = null === (nO = OO.properties) || void 0 === nO ? void 0 : nO.$elements_chain) && void 0 !== zO ? zO : "",
                distinct_id: null === (dO = OO.properties) || void 0 === dO ? void 0 : dO.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: BO
            }
          }
          _prepareElementForSiteApp(OO) {
            var yO;
            const EO = null === (yO = OO.tagName) || void 0 === yO ? void 0 : yO.toLowerCase();
            return "style" === EO && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(OO) || (fV.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === EO && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(OO) || (fV.error("prepare_external_dependency_script returned null"), null) : OO
          }
          _patchSiteAppElementInsertionMethods() {
            var OO, yO, EO, kO, LO, zO, nO, dO;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const BO = null == My ? void 0 : My.defaultView,
              HO = null == BO || null === (OO = BO.Node) || void 0 === OO ? void 0 : OO.prototype;
            if (!BO || !HO) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const QO = [],
              hO = this,
              VO = new WeakSet,
              tO = (OO, yO, EO) => {
                if (!(null == OO ? void 0 : OO[yO])) return;
                const kO = OO[yO];
                OO[yO] = EO(kO), QO.push((() => {
                  OO[yO] = kO
                }))
              },
              gO = OO => {
                if (VO.has(OO)) return OO;
                const yO = hO._prepareElementForSiteApp(OO);
                return yO && VO.add(yO), yO
              },
              wO = OO => OO.map((OO => "string" == typeof OO ? OO : gO(OO))).filter((OO => !vE(OO)));
            return tO(HO, "appendChild", (OO => function(yO) {
              const EO = gO(yO);
              return EO ? OO.call(this, EO) : yO
            })), tO(HO, "insertBefore", (OO => function(yO, EO) {
              const kO = gO(yO);
              return kO ? OO.call(this, kO, EO) : yO
            })), tO(HO, "replaceChild", (OO => function(yO, EO) {
              const kO = gO(yO);
              return kO ? OO.call(this, kO, EO) : EO
            })), [null === (yO = BO.Element) || void 0 === yO ? void 0 : yO.prototype, null === (EO = BO.Document) || void 0 === EO ? void 0 : EO.prototype, null === (kO = BO.DocumentFragment) || void 0 === kO ? void 0 : kO.prototype].forEach((OO => {
              tO(OO, "append", (OO => function() {
                for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
                return OO.apply(this, wO(EO))
              })), tO(OO, "prepend", (OO => function() {
                for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
                return OO.apply(this, wO(EO))
              }))
            })), [null === (LO = BO.Element) || void 0 === LO ? void 0 : LO.prototype, null === (zO = BO.CharacterData) || void 0 === zO ? void 0 : zO.prototype, null === (nO = BO.DocumentType) || void 0 === nO ? void 0 : nO.prototype].forEach((OO => {
              tO(OO, "before", (OO => function() {
                for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
                return OO.apply(this, wO(EO))
              })), tO(OO, "after", (OO => function() {
                for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
                return OO.apply(this, wO(EO))
              })), tO(OO, "replaceWith", (OO => function() {
                for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
                const LO = wO(EO);
                return EO.length && !LO.length ? void 0 : OO.apply(this, LO)
              }))
            })), tO(null === (dO = BO.Element) || void 0 === dO ? void 0 : dO.prototype, "insertAdjacentElement", (OO => function(yO, EO) {
              const kO = gO(EO);
              return kO ? OO.call(this, yO, kO) : null
            })), this._restoreSiteAppElementPatches = () => {
              QO.forEach((OO => OO())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let OO = !1;
            return () => {
              var yO;
              OO || (OO = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (yO = this._restoreSiteAppElementPatches) || void 0 === yO || yO.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(OO) {
            let yO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const EO = this._patchSiteAppElementInsertionMethods();
            try {
              const kO = OO(EO);
              return yO && EO(), kO
            } catch (OO) {
              throw EO(), OO
            }
          }
          setupSiteApp(OO) {
            const yO = this.apps[OO.id],
              EO = () => {
                var EO;
                !yO.errored && this._bufferedInvocations.length && (fV.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${OO.id}`), this._bufferedInvocations.forEach((OO => this._runWithPreparedSiteAppElements((() => {
                  var EO;
                  return null === (EO = yO.processEvent) || void 0 === EO ? void 0 : EO.call(yO, OO)
                })))), yO.processedBuffer = !0), Object.values(this.apps).every((OO => OO.processedBuffer || OO.errored)) && (null === (EO = this._stopBuffering) || void 0 === EO || EO.call(this))
              };
            let kO = !1;
            const LO = LO => {
              yO.errored = !LO, yO.loaded = !0, fV.info(`Site app with id ${OO.id} ${LO?"loaded":"errored"}`), kO && EO()
            };
            try {
              const {
                processEvent: EO
              } = this._runWithPreparedSiteAppElements((yO => OO.init({
                posthog: this._instance,
                callback(OO) {
                  yO(), LO(OO)
                }
              })), !1);
              EO && (yO.processEvent = EO), kO = !0
            } catch (yO) {
              fV.error(GV + OO.id, yO), LO(!1)
            }
            if (kO && yO.loaded) try {
              EO()
            } catch (EO) {
              fV.error(`Error while processing buffered events PostHog app with config id ${OO.id}`, EO), yO.errored = !0
            }
          }
          _setupSiteApps() {
            const OO = this.siteAppLoaders || [];
            for (const yO of OO) this.apps[yO.id] = {
              id: yO.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const yO of OO) this.setupSiteApp(yO)
          }
          _onCapturedEvent(OO) {
            if (0 === Object.keys(this.apps).length) return;
            const yO = this.globalsForEvent(OO);
            for (const EO of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var OO;
                return null === (OO = EO.processEvent) || void 0 === OO ? void 0 : OO.call(EO, yO)
              }))
            } catch (yO) {
              fV.error(`Error while processing event ${OO.event} for site app ${EO.id}`, yO)
            }
          }
          onRemoteConfig(OO) {
            var yO, EO, kO;
            if (null === (yO = this.siteAppLoaders) || void 0 === yO ? void 0 : yO.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (OO => this._onCapturedEvent(OO)))) : void fV.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (EO = this._stopBuffering) || void 0 === EO || EO.call(this), !OO.ok) return;
            const LO = OO.config;
            if (null === (kO = LO.siteApps) || void 0 === kO ? void 0 : kO.length)
              if (this.isEnabled)
                for (const {
                    id: dO,
                    url: BO
                  }
                  of LO.siteApps) {
                  var zO, nO;
                  dE[`__$$ph_site_app_${dO}`] = this._instance, null === (zO = dE.__PosthogExtensions__) || void 0 === zO || null === (nO = zO.loadSiteApp) || void 0 === nO || nO.call(zO, this._instance, BO, (OO => {
                    if (OO) return fV.error(GV + dO, OO)
                  }))
                } else fV.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      xt = {
        tracingHeaders: class {
          constructor(OO) {
            this._instance = OO, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const OO = this._syncHostnamesForPatch();
              var yO, EO;
              OO ? (fE(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (yO = dE.__PosthogExtensions__) || void 0 === yO || null === (yO = yO.tracingHeadersPatchFns) || void 0 === yO ? void 0 : yO._patchXHR(OO, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), fE(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (EO = dE.__PosthogExtensions__) || void 0 === EO || null === (EO = EO.tracingHeadersPatchFns) || void 0 === EO ? void 0 : EO._patchFetch(OO, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(OO) {
            var yO, EO, kO;
            (null === (yO = dE.__PosthogExtensions__) || void 0 === yO ? void 0 : yO.tracingHeadersPatchFns) ? OO(): null === (EO = dE.__PosthogExtensions__) || void 0 === EO || null === (kO = EO.loadExternalDependency) || void 0 === kO || kO.call(EO, this._instance, "tracing-headers", (yO => {
              if (yO) return BV.error("failed to load script", yO);
              OO()
            }))
          }
          _getConfiguredHostnames() {
            var OO, yO;
            return null !== (OO = null !== (yO = this._instance.config.tracing_headers) && void 0 !== yO ? yO : this._instance.config.addTracingHeaders) && void 0 !== OO ? OO : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const OO = this._getConfiguredHostnames();
            return RE(OO) ? (RE(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...OO) : this._hostnamesForPatch = [...OO], OO.length > 0 ? this._hostnamesForPatch : void 0) : (RE(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = OO || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var OO, yO;
            null === (OO = this._restoreXHRPatch) || void 0 === OO || OO.call(this), null === (yO = this._restoreFetchPatch) || void 0 === yO || yO.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      Nt = RL({
        surveys: class extends pV {
          constructor(OO) {
            var yO;
            super(new lV(OO), (yO = OO, {
              get projectToken() {
                return yO.config.token
              },
              kv: new iV(yO)
            })), this._instance = OO
          }
          _sendSurveysRequest(OO, yO) {
            const EO = yO.query ? pQ(OO, yO.query) : OO;
            return new Promise((OO => {
              var kO;
              this._instance._send_request({
                method: yO.method,
                url: this._instance.requestRouter.endpointFor(null !== (kO = yO.target) && void 0 !== kO ? kO : "api", EO),
                data: yO.body,
                headers: yO.headers,
                timeout: yO.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: yO.transport,
                compression: yO.compression,
                timestampMode: yO.sentAt,
                callback: OO
              })
            }))
          }
        }
      }, ot),
      It = {
        toolbar: class {
          constructor(OO) {
            this.instance = OO
          }
          _setToolbarState(OO) {
            dE.ph_toolbar_state = OO
          }
          _getToolbarState() {
            var OO;
            return null !== (OO = dE.ph_toolbar_state) && void 0 !== OO ? OO : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var kO, LO;
            if (Mn(this.instance.config)) return !1;
            if (!Ay || !My) return !1;
            OO = null !== (kO = OO) && void 0 !== kO ? kO : Ay.location, EO = null !== (LO = EO) && void 0 !== LO ? LO : Ay.history;
            try {
              if (!yO) {
                try {
                  Ay.localStorage.setItem("test", "test"), Ay.localStorage.removeItem("test")
                } catch (OO) {
                  return !1
                }
                yO = null == Ay ? void 0 : Ay.localStorage
              }
              const kO = TV || PB(OO.hash, "__posthog") || PB(OO.hash, "state");
              let LO;
              const zO = kO ? VL((() => JSON.parse(atob(decodeURIComponent(kO))))) || VL((() => JSON.parse(decodeURIComponent(kO)))) : null;
              return zO && "ph_authorize" === zO.action ? (LO = zO, LO.source = "url", LO && Object.keys(LO).length > 0 && (zO.desiredHash ? OO.hash = zO.desiredHash : EO ? EO.replaceState(EO.state, "", OO.pathname + OO.search) : OO.hash = "")) : (LO = JSON.parse(yO.getItem(uV) || "{}"), LO.source = "localstorage", delete LO.userIntent), !(!LO.token || this.instance.config.token !== LO.token || (this.loadToolbar(LO), 0))
            } catch (OO) {
              return !1
            }
          }
          _callLoadToolbar(OO) {
            const yO = dE.ph_load_toolbar || dE.ph_load_editor;
            !JE(yO) && KE(yO) ? yO(OO, this.instance) : qV.warn("No toolbar load function found")
          }
          loadToolbar(OO) {
            const yO = !!(null == My ? void 0 : My.getElementById("__POSTHOG_TOOLBAR__"));
            if (!Ay || yO) return !1;
            const EO = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              kO = RL(RL({
                token: this.instance.config.token
              }, OO), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, EO ? {
                instrument: !1
              } : {});
            if (Ay.localStorage.setItem(uV, JSON.stringify(RL(RL({}, kO), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(kO);
            else if (0 === this._getToolbarState()) {
              var LO, zO;
              this._setToolbarState(1), null === (LO = dE.__PosthogExtensions__) || void 0 === LO || null === (zO = LO.loadExternalDependency) || void 0 === zO || zO.call(LO, this.instance, "toolbar", (OO => {
                if (OO) return qV.error("[Toolbar] Failed to load", OO), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(kO)
              })), Sn(Ay, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(kO)
              }))
            }
            return !0
          }
          _loadEditor(OO) {
            return this.loadToolbar(OO)
          }
          maybeLoadEditor() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(OO, yO, EO)
          }
        }
      },
      Yt = RL({
        experiments: class OO {
          get _config() {
            return this._instance.config
          }
          constructor(yO) {
            var EO = this;
            this._instance = yO, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let yO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              EO.getWebExperiments((yO => {
                OO._logInfo("retrieved web experiments from the server"), EO._flagToExperiments = new Map, yO.forEach((yO => {
                  if (yO.feature_flag_key) {
                    var kO;
                    EO._flagToExperiments && (OO._logInfo("setting flag key ", yO.feature_flag_key, " to web experiment ", yO), null === (kO = EO._flagToExperiments) || void 0 === kO || kO.set(yO.feature_flag_key, yO));
                    const LO = EO._instance.getFeatureFlag(yO.feature_flag_key);
                    GE(LO) && yO.variants[LO] && EO._applyTransforms(yO.name, LO, yO.variants[LO].transforms)
                  } else if (yO.variants)
                    for (const LO in yO.variants) {
                      const kO = yO.variants[LO];
                      OO._matchesTestVariant(kO, EO._instance) && EO._applyTransforms(yO.name, LO, kO.transforms)
                    }
                }))
              }), yO)
            }, this._instance.onFeatureFlags((OO => {
              this.onFeatureFlags(OO)
            }))
          }
          initialize() {}
          onFeatureFlags(yO) {
            if (this._is_bot()) OO._logInfo(kt);
            else if (!this._config.disable_web_experiments) {
              if (JE(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              OO._logInfo("applying feature flags", yO), yO.forEach((OO => {
                var yO;
                if (this._flagToExperiments && (null === (yO = this._flagToExperiments) || void 0 === yO ? void 0 : yO.has(OO))) {
                  var EO;
                  const yO = this._instance.getFeatureFlag(OO),
                    kO = null === (EO = this._flagToExperiments) || void 0 === EO ? void 0 : EO.get(OO);
                  yO && (null == kO ? void 0 : kO.variants[yO]) && this._applyTransforms(kO.name, yO, kO.variants[yO].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const yO = OO.getWindowLocation();
            if (null == yO ? void 0 : yO.search) {
              const EO = aB(null == yO ? void 0 : yO.search, "__experiment_id"),
                kO = aB(null == yO ? void 0 : yO.search, "__experiment_variant");
              EO && kO && (OO._logInfo(`previewing web experiments ${EO} && ${kO}`), this.getWebExperiments((OO => {
                this._showPreviewWebExperiment(parseInt(EO), kO, OO)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(OO, yO, EO) {
            if (this._config.disable_web_experiments && !EO) return OO([]);
            const kO = this._instance.get_property("$web_experiments");
            if (kO && !yO) return OO(kO);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: yO => OO(200 === yO.statusCode && yO.json && yO.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(yO, EO, kO) {
            const LO = kO.filter((OO => OO.id === yO));
            LO && LO.length > 0 && (OO._logInfo(`Previewing web experiment [${LO[0].name}] with variant [${EO}]`), this._applyTransforms(LO[0].name, EO, LO[0].variants[EO].transforms))
          }
          static _matchesTestVariant(yO, EO) {
            return !JE(yO.conditions) && OO._matchUrlConditions(yO, EO) && OO._matchUTMConditions(yO)
          }
          static _matchUrlConditions(yO, EO) {
            var kO;
            if (JE(yO.conditions) || JE(null === (kO = yO.conditions) || void 0 === kO ? void 0 : kO.url)) return !0;
            const LO = OO.getWindowLocation();
            if (LO) {
              var zO, nO, dO;
              const OO = md(EO, LO.href);
              return !(null === (zO = yO.conditions) || void 0 === zO ? void 0 : zO.url) || Lt[null !== (nO = null === (dO = yO.conditions) || void 0 === dO ? void 0 : dO.urlMatchType) && void 0 !== nO ? nO : "icontains"](yO.conditions.url, OO)
            }
            return !1
          }
          static getWindowLocation() {
            return null == Ay ? void 0 : Ay.location
          }
          static _matchUTMConditions(OO) {
            var yO;
            if (JE(OO.conditions) || JE(null === (yO = OO.conditions) || void 0 === yO ? void 0 : yO.utm)) return !0;
            const EO = SB();
            if (EO.utm_source) {
              var kO, LO, zO, nO, dO, BO, HO, QO;
              const yO = !(null === (kO = OO.conditions) || void 0 === kO || null === (kO = kO.utm) || void 0 === kO ? void 0 : kO.utm_campaign) || (null === (LO = OO.conditions) || void 0 === LO || null === (LO = LO.utm) || void 0 === LO ? void 0 : LO.utm_campaign) == EO.utm_campaign,
                hO = !(null === (zO = OO.conditions) || void 0 === zO || null === (zO = zO.utm) || void 0 === zO ? void 0 : zO.utm_source) || (null === (nO = OO.conditions) || void 0 === nO || null === (nO = nO.utm) || void 0 === nO ? void 0 : nO.utm_source) == EO.utm_source,
                VO = !(null === (dO = OO.conditions) || void 0 === dO || null === (dO = dO.utm) || void 0 === dO ? void 0 : dO.utm_medium) || (null === (BO = OO.conditions) || void 0 === BO || null === (BO = BO.utm) || void 0 === BO ? void 0 : BO.utm_medium) == EO.utm_medium,
                tO = !(null === (HO = OO.conditions) || void 0 === HO || null === (HO = HO.utm) || void 0 === HO ? void 0 : HO.utm_term) || (null === (QO = OO.conditions) || void 0 === QO || null === (QO = QO.utm) || void 0 === QO ? void 0 : QO.utm_term) == EO.utm_term;
              return yO && VO && tO && hO
            }
            return !1
          }
          static _logInfo(OO) {
            for (var yO = arguments.length, EO = new Array(yO > 1 ? yO - 1 : 0), kO = 1; kO < yO; kO++) EO[kO - 1] = arguments[kO];
            Nn.info(`[WebExperiments] ${OO}`, EO)
          }
          _applyTransforms(yO, EO, kO) {
            this._is_bot() ? OO._logInfo(kt) : "control" !== EO ? kO.forEach((kO => {
              if (kO.selector) {
                var LO;
                OO._logInfo(`applying transform of variant ${EO} for experiment ${yO} `, kO);
                const zO = null === (LO = document) || void 0 === LO ? void 0 : LO.querySelectorAll(kO.selector);
                null == zO || zO.forEach((OO => {
                  const yO = OO;
                  kO.html && (yO.innerHTML = kO.html), kO.css && yO.setAttribute("style", kO.css)
                }))
              }
            })) : OO._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return Sy && this._instance ? yh(Sy, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, ot),
      Xt = {
        conversations: class {
          constructor(OO) {
            this._instance = OO, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(OO) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = OO.ok, !OO.ok) return;
            const yO = OO.config.conversations;
            JE(yO) || (jE(yO) ? this._isConversationsEnabled = yO : (this._isConversationsEnabled = yO.enabled, this._remoteConfig = yO), this.loadIfEnabled())
          }
          reset() {
            var OO;
            null === (OO = this._conversationsManager) || void 0 === OO || OO.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (Mn(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const OO = null == dE ? void 0 : dE.__PosthogExtensions__;
            if (OO && !fE(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const yO = OO.initConversations;
                  if (yO) return this._completeInitialization(yO), void(this._isInitializing = !1);
                  const EO = OO.loadExternalDependency;
                  if (!EO) return void this._handleLoadError(Ny);
                  EO(this._instance, "conversations", (yO => {
                    yO || !OO.initConversations ? this._handleLoadError("Could not load conversations script", yO) : this._completeInitialization(OO.initConversations), this._isInitializing = !1
                  }))
                } catch (OO) {
                  this._handleLoadError("Error initializing conversations", OO), this._isInitializing = !1
                }
              } else zt.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(OO) {
            if (this._remoteConfig) try {
              this._conversationsManager = OO(this._remoteConfig, this._instance), this._loadFailed = !1, zt.info("Conversations loaded successfully")
            } catch (OO) {
              this._handleLoadError("Error completing conversations initialization", OO)
            } else zt.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(OO, yO) {
            zt.error(OO, yO), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : zt.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !vE(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : Mn(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : fE(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? JE(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == dE ? void 0 : dE.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var OO, yO;
            return null !== (OO = null === (yO = this._conversationsManager) || void 0 === yO ? void 0 : yO.isVisible()) && void 0 !== OO && OO
          }
          sendMessage(OO, yO, EO) {
            var kO = this;
            return XE((function*() {
              return kO._conversationsManager ? kO._conversationsManager.sendMessage(OO, yO, EO) : (zt.warn(nt), null)
            }))()
          }
          getMessages(OO, yO) {
            var EO = this;
            return XE((function*() {
              return EO._conversationsManager ? EO._conversationsManager.getMessages(OO, yO) : (zt.warn(nt), null)
            }))()
          }
          markAsRead(OO) {
            var yO = this;
            return XE((function*() {
              return yO._conversationsManager ? yO._conversationsManager.markAsRead(OO) : (zt.warn(nt), null)
            }))()
          }
          getTickets(OO) {
            var yO = this;
            return XE((function*() {
              return yO._conversationsManager ? yO._conversationsManager.getTickets(OO) : (zt.warn(nt), null)
            }))()
          }
          requestRestoreLink(OO) {
            var yO = this;
            return XE((function*() {
              return yO._conversationsManager ? yO._conversationsManager.requestRestoreLink(OO) : (zt.warn(nt), null)
            }))()
          }
          restoreFromToken(OO) {
            var yO = this;
            return XE((function*() {
              return yO._conversationsManager ? yO._conversationsManager.restoreFromToken(OO) : (zt.warn(nt), null)
            }))()
          }
          restoreFromUrlToken() {
            var OO = this;
            return XE((function*() {
              return OO._conversationsManager ? OO._conversationsManager.restoreFromUrlToken() : (zt.warn(nt), null)
            }))()
          }
          getCurrentTicketId() {
            var OO, yO;
            return null !== (OO = null === (yO = this._conversationsManager) || void 0 === yO ? void 0 : yO.getCurrentTicketId()) && void 0 !== OO ? OO : null
          }
          getWidgetSessionId() {
            var OO, yO;
            return null !== (OO = null === (yO = this._conversationsManager) || void 0 === yO ? void 0 : yO.getWidgetSessionId()) && void 0 !== OO ? OO : null
          }
          _onIdentityChanged() {
            var OO;
            null === (OO = this._conversationsManager) || void 0 === OO || OO.setIdentity()
          }
          _onIdentityCleared() {
            var OO;
            null === (OO = this._conversationsManager) || void 0 === OO || OO.clearIdentity()
          }
        }
      },
      Ct = {
        logs: class extends gt {
          constructor(OO) {
            super({
              get() {
                var yO;
                return null == OO || null === (yO = OO.config) || void 0 === yO ? void 0 : yO.logs
              },
              captureHintKey: YO,
              get remoteConfigWillArrive() {
                var yO, EO;
                return !(null === (yO = OO._shouldDisableFlags) || void 0 === yO ? void 0 : yO.call(OO)) || !!(null === (EO = dE._POSTHOG_REMOTE_CONFIG) || void 0 === EO || null === (EO = EO[OO.config.token]) || void 0 === EO ? void 0 : EO.config)
              }
            }, (() => function(OO) {
              var yO;
              const EO = {};
              if (EO.distinctId = OO.get_distinct_id(), OO.sessionManager) {
                const {
                  sessionId: yO,
                  windowId: kO,
                  sessionStartTimestamp: LO,
                  lastActivityTimestamp: zO
                } = OO.sessionManager.checkAndGetSessionAndWindowId(!0);
                EO.sessionId = yO, EO.windowId = kO, JE(LO) || (EO.sessionStartTimestamp = LO), JE(zO) || (EO.lastActivityTimestamp = zO)
              }
              if ((null == dE || null === (yO = dE.location) || void 0 === yO ? void 0 : yO.href) && (EO.currentUrl = OO.config.disable_capture_url_hashes ? hL(dE.location.href) : dE.location.href), OO.featureFlags) {
                const yO = OO.featureFlags.getFlags();
                yO && yO.length > 0 && (EO.activeFeatureFlags = yO)
              }
              return EO
            }(OO))), this._instance = OO, this.name = Gh, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const OO = In("[logs]"),
              yO = null == dE ? void 0 : dE.__PosthogExtensions__;
            if (!yO) return void OO.error("PostHog Extensions not found.");
            const EO = yO.loadExternalDependency;
            if (EO) return OO => {
              EO(this._instance, "logs", (EO => {
                const kO = yO.logs;
                OO(EO, (null == kO ? void 0 : kO.initializeLogs) ? {
                  initialize: OO => kO.initializeLogs(OO),
                  replay(OO, yO) {
                    var EO;
                    return null === (EO = kO.replayConsoleBuffer) || void 0 === EO ? void 0 : EO.call(kO, OO, yO)
                  }
                } : void 0)
              }))
            };
            OO.error(Ny)
          }
        }
      },
      Pt = {
        metrics: class {
          constructor(OO) {
            this._instance = OO, this._logger = In("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var OO;
            if (this._disposed) return;
            const yO = !!(null === (OO = this._instance.config.metrics) || void 0 === OO ? void 0 : OO.network);
            yO && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (OO => {
              let yO = !0;
              const EO = () => yO ? (OO => {
                  var yO;
                  const EO = null === (yO = OO.config.metrics) || void 0 === yO ? void 0 : yO.network;
                  return !0 === EO ? {} : EO || void 0
                })(OO) : void 0,
                kO = Ft(OO, EO),
                LO = ft(OO, EO);
              return () => {
                yO = !1, kO(), LO()
              }
            })(this._instance) : !yO && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var OO;
            const yO = null === (OO = this._instance) || void 0 === OO || null === (OO = OO.config) || void 0 === OO ? void 0 : OO.metrics;
            var EO;
            return this._core && this._resolvedFrom === yO || (null === (EO = this._core) || void 0 === EO || EO.reset(), this._resolvedFrom = yO, this._core = new qn(this._createHost(), function(OO) {
              var yO, EO, kO, LO, zO;
              const nO = null == OO ? void 0 : OO.resourceAttributes;
              return {
                serviceName: null !== (yO = null == nO ? void 0 : nO["service.name"]) && void 0 !== yO ? yO : null == OO ? void 0 : OO.serviceName,
                serviceVersion: null !== (EO = null == nO ? void 0 : nO["service.version"]) && void 0 !== EO ? EO : null == OO ? void 0 : OO.serviceVersion,
                environment: null !== (kO = null == nO ? void 0 : nO["deployment.environment"]) && void 0 !== kO ? kO : null == OO ? void 0 : OO.environment,
                resourceAttributes: nO,
                beforeSend: null == OO ? void 0 : OO.beforeSend,
                flushIntervalMs: null !== (LO = null == OO ? void 0 : OO.flushIntervalMs) && void 0 !== LO ? LO : 1e4,
                maxSeriesPerFlush: null !== (zO = null == OO ? void 0 : OO.maxSeriesPerFlush) && void 0 !== zO ? zO : 1e3
              }
            }(yO), this._logger)), this._core
          }
          count(OO) {
            let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              EO = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(OO, yO, EO)
          }
          gauge(OO, yO, EO) {
            this._getCore().gauge(OO, yO, EO)
          }
          histogram(OO, yO, EO) {
            this._getCore().histogram(OO, yO, EO)
          }
          flush(OO) {
            if (!this._core) return Promise.resolve();
            if (OO) {
              const yO = this._core.drainWindow();
              return yO && this._sendMetricsBatch(yO, OO), Promise.resolve()
            }
            return this._core.flush().catch((OO => this._logger.error("PostHog metrics flush failed:", OO)))
          }
          reset() {
            var OO;
            null === (OO = this._core) || void 0 === OO || OO.reset()
          }
          dispose() {
            var OO, yO;
            this._disposed = !0, null === (OO = this._stopNetworkMetrics) || void 0 === OO || OO.call(this), this._stopNetworkMetrics = void 0, null === (yO = this._core) || void 0 === yO || yO.reset()
          }
          _createHost() {
            const OO = this._instance,
              yO = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !OO.is_capturing()
              },
              _sendMetricsBatch: OO => yO._sendMetricsBatch(OO),
              getLibraryId: () => zO.LIB_NAME,
              getLibraryVersion: () => zO.LIB_VERSION
            }
          }
          _sendMetricsBatch(OO, yO) {
            return new Promise((EO => {
              let kO = !1;
              const LO = OO => {
                  kO || (kO = !0, clearTimeout(zO), EO(OO))
                },
                zO = setTimeout((() => LO({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(RL(RL({
                method: "POST",
                url: this._metricsUrl(),
                data: OO,
                compression: "best-available",
                batchKey: "metrics"
              }, yO && {
                transport: yO
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(OO) {
                  const yO = OO.statusCode;
                  if (yO >= 200 && 300 > yO) LO({
                    kind: "ok"
                  });
                  else if (413 === yO) LO({
                    kind: "too-large"
                  });
                  else if (0 !== yO && 408 !== yO && 429 !== yO && 500 > yO) LO({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${yO}`)
                  });
                  else {
                    var EO;
                    LO({
                      kind: "retry-later",
                      error: null !== (EO = OO.error) && void 0 !== EO ? EO : new Error(`metrics request failed with status ${yO}`)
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
      rt = {
        webMCP: class {
          constructor(OO) {
            this._instance = OO, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const OO = null == My ? void 0 : My.modelContext;
            if (!OO || !KE(OO.registerTool)) return;
            const yO = Gt.get(OO);
            if (yO) return yO.instances.add(this._instance), void(this._isPatched = !0);
            const EO = {
                instances: new Set([this._instance])
              },
              kO = OO.registerTool,
              LO = this;
            dV(OO, "registerTool", (OO => {
              const yO = OO;
              return function(OO) {
                let kO = OO;
                for (var zO = arguments.length, nO = new Array(zO > 1 ? zO - 1 : 0), dO = 1; dO < zO; dO++) nO[dO - 1] = arguments[dO];
                try {
                  kO = LO._wrapTool(OO, EO)
                } catch (EO) {
                  return yO.call(this, OO, ...nO)
                }
                return yO.call(this, kO, ...nO)
              }
            })), OO.registerTool !== kO && (Gt.set(OO, EO), this._isPatched = !0)
          }
          _wrapTool(OO, yO) {
            if (!OO || !KE(OO.execute)) return OO;
            const EO = OO.execute,
              kO = this,
              {
                tool: LO,
                injected: zO
              } = function(OO, yO) {
                const EO = {
                    intent: !1,
                    model: !1
                  },
                  kO = OO.inputSchema;
                if (! function(OO) {
                    return !!fE(OO) || cE(OO) && Object.keys(OO).every((OO => Zt.has(OO) || OO.startsWith("x-"))) && !0 !== OO.additionalProperties && !cE(OO.additionalProperties) && (!OO.type || "object" === OO.type) && (!OO.properties || cE(OO.properties)) && (!OO.required || RE(OO.required))
                  }(kO)) return {
                  tool: mt(OO),
                  injected: EO
                };
                const LO = (null == kO ? void 0 : kO.properties) || {},
                  zO = OO => pt(LO, OO) || RE(null == kO ? void 0 : kO.required) && kO.required.includes(OO);
                if (EO.intent = yO.intent && !zO("context"), EO.model = yO.model && !zO("llm_model"), !EO.intent && !EO.model) return {
                  tool: mt(OO),
                  injected: EO
                };
                const nO = RL({}, LO),
                  dO = RE(null == kO ? void 0 : kO.required) ? [...kO.required] : [];
                return EO.intent && (nO.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, dO.includes("context") || dO.push("context")), EO.model && (nO.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, dO.includes("llm_model") || dO.push("llm_model")), {
                  tool: mt(OO, RL(RL({}, kO), {}, {
                    type: (null == kO ? void 0 : kO.type) || "object",
                    properties: nO,
                    required: dO
                  })),
                  injected: EO
                }
              }(OO, function(OO) {
                const yO = {
                  intent: !1,
                  model: !1
                };
                for (const EO of OO.instances) {
                  const OO = Jt(EO.config.capture_webmcp);
                  yO.intent || (yO.intent = !0 === (null == OO ? void 0 : OO.intent)), yO.model || (yO.model = !0 === (null == OO ? void 0 : OO.model))
                }
                return yO
              }(yO));
            return Object.defineProperty(LO, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var nO = arguments.length, dO = new Array(nO), BO = 0; BO < nO; BO++) dO[BO] = arguments[BO];
                const HO = new Date,
                  QO = function(OO, yO) {
                    if (!cE(OO)) return {};
                    try {
                      const EO = yO.intent ? jt(OO.context, 2048, !0) : void 0,
                        kO = yO.model ? jt(OO.llm_model, 256) : void 0;
                      return RL(RL({}, EO && "{}" !== EO ? {
                        intent: EO
                      } : {}), kO && "unknown" !== kO.toLowerCase() ? {
                        model: kO
                      } : {})
                    } catch (OO) {
                      return {}
                    }
                  }(dO[0], zO),
                  hO = function(OO, yO) {
                    const EO = OO[0];
                    if (!cE(EO)) return OO;
                    try {
                      const kO = yO.intent && pt(EO, "context"),
                        LO = yO.model && pt(EO, "llm_model");
                      if (!kO && !LO) return OO;
                      const zO = RL({}, EO);
                      return kO && delete zO.context, LO && delete zO.llm_model, [zO, ...OO.slice(1)]
                    } catch (yO) {
                      return OO
                    }
                  }(dO, zO);
                let VO;
                try {
                  VO = EO.apply(this === LO ? OO : this, hO)
                } catch (OO) {
                  throw kO._captureToolCall(yO, LO, HO, !0, QO), OO
                }
                return (tO = VO) && "function" == typeof tO.then ? Promise.resolve(VO).then((OO => (kO._captureToolCall(yO, LO, HO, st(OO), QO), OO)), (OO => {
                  throw kO._captureToolCall(yO, LO, HO, !0, QO), OO
                })) : (kO._captureToolCall(yO, LO, HO, st(VO), QO), VO);
                var tO
              }
            }), LO
          }
          _captureToolCall(OO, yO, EO, kO, LO) {
            const zO = Date.now() - EO.getTime();
            for (const nO of OO.instances) {
              const dO = Jt(nO.config.capture_webmcp);
              if (dO) try {
                nO.capture("$mcp_tool_call", RL(RL({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: yO.name,
                  $mcp_resource_name: yO.name,
                  $mcp_tool_description: yO.description,
                  $mcp_server_name: null == OE ? void 0 : OE.hostname,
                  $mcp_duration_ms: zO,
                  $mcp_is_error: kO
                }, dO.intent && LO.intent ? {
                  $mcp_intent: LO.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), dO.model && LO.model ? {
                  $mcp_llm_model: LO.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: EO
                })
              } catch (OO) {
                continue
              }
            }
          }
        }
      };
    Ah.__defaultExtensionClasses = RL({}, RL(RL(RL(RL(RL(RL(RL(RL(RL(RL(RL(RL(RL(RL({}, ot), it), lt), Tt), ut), qt), Nt), xt), It), Yt), Xt), Ct), Pt), rt));
    const Wt = function() {
      zO.SDK_DIST_CHANNEL = "npm";
      const OO = ph[Xh] = new Ah;
      return function() {
        function OO() {
          OO.done || (OO.done = !0, YQ = !1, Xn(ph, (function(OO) {
            OO._dom_loaded()
          })))
        }(null == My ? void 0 : My.addEventListener) ? "complete" === My.readyState ? OO() : Sn(My, "DOMContentLoaded", OO, {
          capture: !1
        }): Ay && Nn.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), OO
    }()
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);